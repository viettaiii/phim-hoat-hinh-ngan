// Research Agent Core (the code half): runs sources in parallel, filters, groups signals into candidates,
// measures what can be measured, saves the session. Judgement work (ideas, hooks, inferred scores) is done by the Claude session
// and handed back through rank().
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { ADAPTERS } from './adapters/index.mjs';
import { fetchText } from './lib/http.mjs';
import { isSame } from './lib/text.mjs';
import { filterSignals } from './filter.mjs';
import { loadProfile, pillarHint } from './profile.mjs';
import { findClosest, isDuplicate } from './dedupe.mjs';
import { autoInterest, autoNovelty, sanitizeInferred, scoreTopic, rankTopics } from './score.mjs';
import { validateTopic, CRITERIA } from './schema.mjs';
import { saveSession, loadSession } from './history.mjs';

const readJson = async p => JSON.parse(await readFile(p, 'utf8'));
const stamp = d => d.toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
export const paths = (root, o = {}) => ({ configDir: o.configDir || path.join(root, 'research/config'), historyDir: o.historyDir || path.join(root, 'research/history'), skillFile: o.skillFile || path.join(root, '.claude/skills/tim-de-tai-video/SKILL.md') });

export async function skillInfo(file) {
  try { const t = await readFile(file, 'utf8'); return { file: path.basename(path.dirname(file)) + '/SKILL.md', version: (t.match(/Phiên bản skill:\s*(\S+)/) || [])[1] || 'không ghi', sha1: createHash('sha1').update(t).digest('hex').slice(0, 10) }; }
  catch { return { file: null, version: 'không tìm thấy skill', sha1: null }; }
}

export async function collect({ root, now = new Date(), fetchImpl, only, request = '', ...o }) {
  const P = paths(root, o);
  const [sourcesCfg, junk, profile, skill] = await Promise.all([readJson(path.join(P.configDir, 'sources.json')), readJson(path.join(P.configDir, 'junk-keywords.json')), loadProfile(root, P.configDir), skillInfo(P.skillFile)]);
  const ft = (url, opt) => fetchText(url, { fetchImpl, ...opt });
  const statuses = [], all = [];
  await Promise.all(ADAPTERS.map(async a => {
    const cfg = sourcesCfg[a.id] || {};
    if (cfg.enabled === false || (only && !only.includes(a.id))) return void statuses.push({ id: a.id, name: a.name, status: 'disabled', count: 0 });
    try { const sig = await a.fetchSignals({ cfg, fetchText: ft, now, root }); all.push(...sig); statuses.push({ id: a.id, name: a.name, status: 'ok', count: sig.length }); }
    catch (e) { statuses.push({ id: a.id, name: a.name, status: e.skip ? 'skipped' : 'error', count: 0, message: e.message }); }
  }));
  statuses.sort((x, y) => ADAPTERS.findIndex(a => a.id === x.id) - ADAPTERS.findIndex(a => a.id === y.id));
  const { kept, dropped } = filterSignals(all, junk);
  // group signals that talk about the same thing
  const groups = [];
  for (const s of kept) { const g = groups.find(g => isSame(g.title, s.title)); g ? g.signals.push(s) : groups.push({ title: s.title, signals: [s] }); }
  const cands = groups.map(g => {
    const lead = [...g.signals].sort((a, b) => (b.metrics?.approxSearches || b.metrics?.views || 0) - (a.metrics?.approxSearches || a.metrics?.views || 0))[0];
    const title = lead.title, closest = findClosest(title, profile.existing), dup = isDuplicate(title, profile.existing);
    return { title, signals: g.signals, auto: { interest: autoInterest(g.signals), novelty: autoNovelty(closest) }, duplicateOf: dup ? { title: dup.title, ref: dup.ref } : null, pillarHint: pillarHint(title, profile) };
  }).sort((a, b) => (b.auto.interest.score ?? -1) - (a.auto.interest.score ?? -1)).map((c, i) => ({ id: `C${String(i + 1).padStart(2, '0')}`, ...c }));
  const session = { id: stamp(now), stage: 'collected', request, collectedAt: now.toISOString(), skill, channel: profile.name, sources: statuses, filtered: dropped, profileSummary: { pillars: profile.pillars.map(p => `${p.name} (${p.count})`), existingTopics: profile.existing.length, performance: profile.performance }, candidates: cands };
  const file = await saveSession(P.historyDir, session);
  return { session, file };
}

export async function rank({ root, sessionId, enriched, weights, now = new Date(), ...o }) {
  const P = paths(root, o);
  const session = await loadSession(P.historyDir, sessionId);
  const w = weights || await readJson(path.join(P.configDir, 'weights.json'));
  const profile = await loadProfile(root, P.configDir);
  const byId = new Map(session.candidates.map(c => [c.id, c]));
  const topics = [];
  (enriched.topics || []).forEach((t, i) => {
    const cands = (t.candidateIds || []).map(id => byId.get(id)).filter(Boolean);
    const signals = cands.flatMap(c => c.signals);
    const closest = findClosest(t.name || '', profile.existing);
    const criteria = {};
    for (const k of CRITERIA) criteria[k] = sanitizeInferred(t.criteria?.[k]);
    // measured by code, the model cannot override
    criteria.novelty = autoNovelty(closest);
    if (signals.length) criteria.interest = autoInterest(signals);
    const auto = [...new Map(signals.map(s => [s.url + s.source, { title: s.title, url: s.url, collectedAt: s.collectedAt, source: s.source }])).values()];
    const full = { ...t, id: t.id || `${session.id}-T${String(i + 1).padStart(2, '0')}`, sources: [...auto, ...(t.sources || [])], criteria };
    const errors = validateTopic(full);
    const dup = isDuplicate(full.name || '', profile.existing);
    const reasonOut = errors.length ? `Thiếu dữ liệu: ${errors.join('; ')}` : (dup && !t.newAngle) ? `Trùng "${dup.title}" (${dup.ref}) và chưa nêu góc mới (newAngle).` : null;
    topics.push({ ...full, duplicateOf: dup ? { title: dup.title, ref: dup.ref } : null, score: scoreTopic(criteria, w), excludedBecause: reasonOut });
  });
  const ok = topics.filter(t => !t.excludedBecause), bad = topics.filter(t => t.excludedBecause);
  const { ranked, unranked } = rankTopics(ok);
  const enabled = session.sources.filter(s => s.status !== 'disabled');
  const rankedAll = ranked, notRanked = [...unranked.map(t => ({ ...t, excludedBecause: `Chưa đủ dữ liệu để xếp hạng (mới chấm ${Math.round(t.score.coverage * 100)}% trọng số, cần từ ${50}%).` })), ...bad];
  const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length * 100) / 100 : null;
  const failed = session.sources.filter(s => s.status === 'error');
  const selfCheck = {
    dataCompleteness: enabled.length ? Math.round(enabled.filter(s => s.status === 'ok').length / enabled.length * 100) / 100 : 0,
    sourcesOk: session.sources.filter(s => s.status === 'ok').map(s => s.id), sourcesFailed: failed.map(s => `${s.id}: ${s.message}`), sourcesSkipped: session.sources.filter(s => s.status === 'skipped').map(s => `${s.id}: ${s.message}`),
    notCovered: ['TikTok (không có nguồn công khai)', 'Facebook (không có nguồn công khai)', 'Bình luận khán giả (cần YouTube Data API key)'],
    duplicatesFound: topics.filter(t => t.duplicateOf).length, rankedCount: rankedAll.length, notRankedCount: notRanked.length,
    avgCoverage: avg(topics.map(t => t.score.coverage)), avgConfidence: avg(topics.map(t => t.score.confidence.value)),
    improvements: enriched.improvements || [],
  };
  const result = { rankedAt: now.toISOString(), weights: w, ranked: rankedAll, notRanked, disclaimer: 'Điểm dùng để xếp thứ tự đề xuất, không phải cam kết lượt xem hay viral.' };
  const out = { ...session, stage: 'ranked', request: enriched.request || session.request, result, selfCheck };
  const file = await saveSession(P.historyDir, out);
  return { result, selfCheck, file };
}
