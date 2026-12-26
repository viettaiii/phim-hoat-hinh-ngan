// Run: node --test research/tests/
// Fixtures in tests/fixtures are real downloads from 23/12/2026, trimmed. They exist only to test parsers, never as research results.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, mkdir, writeFile, cp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCsv } from '../lib/csv.mjs';
import { norm, tokens, similarity, isSame, hasPhrase } from '../lib/text.mjs';
import * as gt from '../adapters/google-trends.mjs';
import * as vne from '../adapters/vnexpress-rss.mjs';
import * as wiki from '../adapters/wikipedia-pageviews.mjs';
import * as yt from '../adapters/youtube-rss.mjs';
import * as ud from '../adapters/user-data.mjs';
import { filterSignals } from '../filter.mjs';
import { findClosest } from '../dedupe.mjs';
import { normalizeWeights, autoInterest, autoNovelty, sanitizeInferred, scoreTopic, rankTopics } from '../score.mjs';
import { validateTopic } from '../schema.mjs';
import { collect, rank } from '../core.mjs';
import { listSessions } from '../history.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const fx = f => readFile(path.join(here, 'fixtures', f), 'utf8');
const meta = { url: 'https://example.test/x', fetchedAt: '2026-12-23T10:00:00.000Z' };
const realRoot = path.resolve(here, '../..');

// ---------- helpers
test('csv: BOM, quotes, commas and newlines inside quotes', () => {
  const r = parseCsv('\uFEFFa,b\r\n1,"x, ""y"""\n2,"line1\nline2"\n');
  assert.deepEqual(r, [{ a: '1', b: 'x, "y"' }, { a: '2', b: 'line1\nline2' }]);
});
test('text: accents folded, similarity not fooled by short titles', () => {
  assert.equal(norm('Đông chí 22/12'), 'dong chi 22 12');
  assert.ok(isSame('Đông chí', 'dong chi'));
  assert.ok(!isSame('Hà Nội', 'Hà Nội từng trả tiền để diệt chuột, và cái kết'));
  assert.ok(similarity('mất tiền khi chuyển khoản nhầm', 'chuyển khoản nhầm mất tiền').sim > 0.8);
  assert.ok(hasPhrase('Kết quả XỔ SỐ miền nam', 'xo so'));
  assert.ok(!hasPhrase('Giáo sư', 'xo so'));
  assert.deepEqual(tokens('vì sao và là'), []);
});

// ---------- adapters (parsers on real samples)
test('google-trends: parses keyword, traffic bucket, time, related news', async () => {
  const s = gt.parse(await fx('google-trends.sample.xml'), meta);
  assert.equal(s.length, 10);
  assert.equal(s[0].source, 'google-trends');
  assert.equal(s[0].metrics.approxSearches, 100);
  assert.ok(s[0].publishedAt.startsWith('2026-12-23'));
  assert.ok(s[0].related.length >= 1 && s[0].related[0].url.startsWith('http'));
  assert.equal(s[0].collectedAt, meta.fetchedAt);
  assert.equal(gt.parseTraffic('20K+'), 20000); assert.equal(gt.parseTraffic('2,000+'), 2000); assert.equal(gt.parseTraffic('abc'), null);
});
test('vnexpress: title + link + date, no invented metrics', async () => {
  const s = vne.parse(await fx('vnexpress.sample.xml'), meta);
  assert.equal(s.length, 6);
  assert.ok(s.every(x => x.url.startsWith('https://vnexpress.net') && x.title && x.publishedAt));
  assert.deepEqual(s[0].metrics, {});
});
test('wikipedia: drops namespace pages, keeps views/rank/day', async () => {
  const s = wiki.parse(JSON.parse(await fx('wiki-top.sample.json')), meta);
  assert.ok(s.length > 0 && s.every(x => !x.title.includes(':')));
  assert.ok(s.every(x => x.metrics.views > 0 && x.metrics.rank > 0 && /^2026-12-\d\d$/.test(x.metrics.day)));
  assert.ok(s.some(x => x.url.startsWith('https://vi.wikipedia.org/wiki/')));
  assert.deepEqual(wiki.parse({}, meta), []);
});
test('wikipedia: falls back to an earlier day when the newest is missing', async () => {
  const calls = [];
  const fetchText = async url => { calls.push(url); if (calls.length < 3) throw new Error('HTTP 404'); return { text: await fx('wiki-top.sample.json'), url, fetchedAt: meta.fetchedAt }; };
  const s = await wiki.fetchSignals({ cfg: {}, fetchText, now: new Date('2026-12-23T10:00:00Z') });
  assert.equal(calls.length, 3); assert.ok(s.length > 0);
});
test('youtube-rss: real views parsed; no channels = skip, not error and not fake data', async () => {
  const s = yt.parse(await fx('youtube.sample.xml'), meta);
  assert.equal(s.length, 3); assert.ok(s.every(x => x.metrics.views > 0 && x.url.includes('youtube.com')));
  await assert.rejects(yt.fetchSignals({ cfg: { channels: [] }, fetchText: async () => { throw new Error('no net'); } }), e => e.skip === true);
});
test('user-data: reads only supplied signals, skips when none', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'rs-'));
  await assert.rejects(ud.fetchSignals({ cfg: { dir: 'in' }, root, now: new Date() }), e => e.skip);
  await mkdir(path.join(root, 'in'));
  await writeFile(path.join(root, 'in/a.json'), JSON.stringify({ note: 'n', signals: [{ title: 'Chủ đề A', url: 'https://a.test', metrics: { views: 5 } }, { url: 'no title' }] }));
  const s = await ud.fetchSignals({ cfg: { dir: 'in' }, root, now: new Date('2026-12-23T00:00:00Z') });
  assert.equal(s.length, 1); assert.equal(s[0].metrics.views, 5);
});

// ---------- filter / dedupe
test('filter: lottery, exchange rate, adult, system pages removed with reasons', async () => {
  const junk = JSON.parse(await readFile(path.join(realRoot, 'research/config/junk-keywords.json'), 'utf8'));
  const sig = t => ({ title: t, source: 's' });
  const { kept, dropped } = filterSignals([sig('xổ số miền nam thứ năm'), sig('XSMB thống kê giải đặc biệt'), sig('đô la mỹ'), sig('Trang Chính'), sig('phim XXX 2002'), sig('Đông chí'), sig('giáp')], junk);
  assert.deepEqual(kept.map(k => k.title), ['Đông chí', 'giáp']);
  assert.deepEqual(new Set(dropped.map(d => d.reason)), new Set(['xo-so-ca-cuoc', 'ty-gia-vang-gia-ca', 'trang-he-thong', 'noi-dung-nguoi-lon']));
});
test('dedupe: closest existing topic is found', () => {
  const ex = [{ title: 'Vì sao ngáp lại lây', ref: 'a' }, { title: 'Đông chí 22/12 ngắn nhất năm', ref: 'b' }];
  assert.equal(findClosest('Đông chí là ngày gì', ex).ref, 'b');
});

// ---------- scoring engine
test('weights: normalized, changeable, zero sum rejected', () => {
  const w = normalizeWeights({ interest: 50, engagement: 50 });
  assert.equal(w.interest, 0.5); assert.equal(w.emotion, 0);
  assert.throws(() => normalizeWeights({}), /Trọng số/);
});
test('autoInterest: measured numbers only; news-only gives missing, never a guess', () => {
  const news = [{ source: 'vnexpress-rss', kind: 'news', metrics: {}, url: 'u', collectedAt: 'c' }];
  assert.equal(autoInterest(news).score, null); assert.equal(autoInterest(news).basis, 'missing');
  const trend = [{ source: 'google-trends', kind: 'trend', metrics: { approxSearches: 20000 }, url: 'u', collectedAt: 'c' }];
  const a = autoInterest(trend); assert.equal(a.basis, 'data'); assert.ok(a.score >= 80); assert.equal(a.evidence[0].collectedAt, 'c');
  const both = autoInterest([...trend, { source: 'wikipedia-pageviews', kind: 'pageview', metrics: { views: 100000, day: 'd' }, url: 'u2', collectedAt: 'c' }]);
  assert.ok(both.score >= a.score);
  assert.ok(autoInterest([{ source: 'g', kind: 'trend', metrics: { approxSearches: 100 }, url: 'u', collectedAt: 'c' }]).score < 25);
});
test('autoNovelty: 100 when nothing similar, lower when a close topic exists', () => {
  assert.equal(autoNovelty(null).score, 100);
  assert.ok(autoNovelty({ sim: 0.8, title: 'x', ref: 'r' }).score <= 20);
});
test('sanitizeInferred: model can never claim basis "data"', () => {
  assert.equal(sanitizeInferred({ score: 80, basis: 'data', reason: 'r' }).basis, 'inference');
  assert.equal(sanitizeInferred({ score: 80, basis: 'hypothesis' }).basis, 'hypothesis');
  assert.equal(sanitizeInferred({ score: 999 }).score, 100);
  assert.equal(sanitizeInferred(undefined).basis, 'missing');
});
const full = b => ({ score: 80, basis: b, reason: 'r', evidence: [] });
test('scoreTopic: weighted total, full coverage, confidence follows basis', () => {
  const all = Object.fromEntries(['interest', 'engagement', 'emotion', 'novelty', 'fit', 'production'].map(k => [k, full('data')]));
  const w = { interest: 25, engagement: 20, emotion: 15, novelty: 15, fit: 15, production: 10 };
  const s = scoreTopic(all, w);
  assert.equal(s.total, 80); assert.equal(s.coverage, 1); assert.equal(s.confidence.label, 'cao'); assert.equal(s.caveat, null);
  const inferred = scoreTopic(Object.fromEntries(Object.keys(all).map(k => [k, full('hypothesis')])), w);
  assert.equal(inferred.confidence.label, 'thấp');
  // changing weights is respected: only "interest" counts => total equals the interest score
  const onlyInterest = scoreTopic({ ...all, interest: { ...full('data'), score: 10 } }, { interest: 100, engagement: 0, emotion: 0, novelty: 0, fit: 0, production: 0 });
  assert.equal(onlyInterest.total, 10);
});
test('scoreTopic: missing criteria are said out loud and block ranking under 50% coverage', () => {
  const w = { interest: 25, engagement: 20, emotion: 15, novelty: 15, fit: 15, production: 10 };
  const s = scoreTopic({ interest: full('data'), novelty: full('data') }, w);
  assert.equal(s.coverage, 0.4); assert.equal(s.rankable, false);
  assert.equal(s.total, 32); assert.deepEqual(s.range, { low: 32, high: 92 }); assert.equal(s.onScored, 80);
  assert.deepEqual(s.missing, ['engagement', 'emotion', 'fit', 'production']);
  assert.match(s.caveat, /40%/); assert.match(s.caveat, /32 đến 92/);
  const s2 = scoreTopic({ interest: full('data'), novelty: full('data'), fit: full('inference') }, w);
  assert.equal(s2.rankable, true); assert.ok(s2.confidence.value < 1);
});
test('lacking data never helps: topic with a measured LOW interest is not beaten by an unmeasured one with the same other scores', () => {
  const w = { interest: 25, engagement: 20, emotion: 15, novelty: 15, fit: 15, production: 10 };
  const others = { engagement: full('inference'), emotion: full('inference'), novelty: full('data'), fit: full('inference'), production: full('inference') };
  const measuredLow = scoreTopic({ ...others, interest: { ...full('data'), score: 33 } }, w);
  const unmeasured = scoreTopic(others, w);
  assert.ok(unmeasured.onScored > measuredLow.total); // the old method would have ranked the unmeasured one first
  assert.ok(measuredLow.total > unmeasured.total);
  assert.ok(unmeasured.range.high > unmeasured.total && unmeasured.range.low === unmeasured.total);
  assert.equal(rankTopics([{ name: 'u', score: unmeasured }, { name: 'm', score: measuredLow }]).ranked[0].name, 'm');
});
test('confidence label: "cao" needs almost all weight backed by real data', () => {
  const w = { interest: 25, engagement: 20, emotion: 15, novelty: 15, fit: 15, production: 10 };
  const mixed = scoreTopic({ interest: full('data'), novelty: full('data'), engagement: full('inference'), emotion: full('inference'), fit: full('inference'), production: full('inference') }, w);
  assert.equal(mixed.confidence.label, 'trung bình');
  const allData = scoreTopic(Object.fromEntries(['interest', 'engagement', 'emotion', 'novelty', 'fit', 'production'].map(k => [k, full('data')])), w);
  assert.equal(allData.confidence.label, 'cao');
});
test('rankTopics: sorted by total, unrankable separated', () => {
  const mk = (n, total, rankable) => ({ name: n, score: { total, rankable, confidence: { value: 0.5 } } });
  const r = rankTopics([mk('a', 50, true), mk('b', 90, true), mk('c', 99, false)]);
  assert.deepEqual(r.ranked.map(t => t.name), ['b', 'a']); assert.equal(r.ranked[0].rank, 1); assert.deepEqual(r.unranked.map(t => t.name), ['c']);
});
test('schema: required fields, sources need url + time, criteria need reason', () => {
  assert.ok(validateTopic({}).length >= 10);
  const e = validateTopic({ name: 'n', summary: 's', pillar: 'p', audience: 'a', audienceInsight: 'i', reason: 'r', hook: 'h', angle: 'a', format: 'f', platforms: ['Facebook'], complexity: 'thấp', sources: [{ title: 't' }], criteria: { fit: { score: 50 }, zzz: { score: 1 } } });
  assert.ok(e.some(x => x.includes('thiếu url')) && e.some(x => x.includes('thiếu lý do')) && e.some(x => x.includes('tiêu chí lạ')));
});

// ---------- core end to end with a fake network
async function makeRoot() {
  const root = await mkdtemp(path.join(tmpdir(), 'rcore-'));
  await cp(path.join(realRoot, 'research/config'), path.join(root, 'research/config'), { recursive: true });
  await writeFile(path.join(root, 'QUAN-LY.csv'), '\uFEFFSTT,Video,Tiêu đề,Chủ đề,Xem TikTok\n01,v1,Đông chí 22/12 ngắn nhất năm,Khoa học,1000\n');
  await writeFile(path.join(root, 'NGHIEN-CUU-Y-TUONG.csv'), '\uFEFFID,Ý tưởng,Trạng thái,Chủ đề\n1,Vì sao ngáp lại lây,Đã làm,"Tâm lý, hành vi"\n');
  await writeFile(path.join(root, 'mo-ta-kenh.md'), '# Mô tả kênh\n');
  return root;
}
const fakeFetch = (failing = []) => async url => {
  if (failing.some(f => url.includes(f))) return { ok: false, status: 503, text: async () => '' };
  const f = url.includes('trends.google') ? 'google-trends.sample.xml' : url.includes('vnexpress') ? 'vnexpress.sample.xml' : 'wiki-top.sample.json';
  return { ok: true, status: 200, text: async () => fx(f) };
};
test('collect: parallel sources, one failing source reported, others still work, session saved', async () => {
  const root = await makeRoot();
  const { session, file } = await collect({ root, fetchImpl: fakeFetch(['vnexpress']), now: new Date('2026-12-23T10:00:00Z'), request: 'thử' });
  const st = Object.fromEntries(session.sources.map(s => [s.id, s.status]));
  assert.equal(st['google-trends'], 'ok'); assert.equal(st['vnexpress-rss'], 'error'); assert.equal(st['wikipedia-pageviews'], 'ok'); assert.equal(st['youtube-rss'], 'skipped'); assert.equal(st['user-data'], 'skipped');
  assert.match(session.sources.find(s => s.id === 'vnexpress-rss').message, /503/);
  assert.ok(session.filtered.some(f => f.reason === 'xo-so-ca-cuoc'));
  assert.ok(session.candidates.every(c => c.signals.every(s => s.url && s.collectedAt)));
  assert.ok(!session.candidates.some(c => /xổ số/i.test(c.title)));
  assert.equal((await listSessions(path.join(root, 'research/history')))[0].id, session.id);
  assert.ok(file.endsWith(session.id + '.json'));
});
test('collect: a disabled source is not fetched; --only limits sources', async () => {
  const root = await makeRoot(); let hit = [];
  const f = async u => { hit.push(u); return fakeFetch()(u); };
  const { session } = await collect({ root, fetchImpl: f, only: ['google-trends'], now: new Date() });
  assert.ok(hit.every(u => u.includes('trends.google'))); assert.equal(session.sources.find(s => s.id === 'vnexpress-rss').status, 'disabled');
});
test('collect: ALL sources down => no crash, no candidates, honest statuses', async () => {
  const root = await makeRoot();
  const { session } = await collect({ root, fetchImpl: fakeFetch(['trends', 'vnexpress', 'wikimedia']), now: new Date() });
  assert.equal(session.candidates.length, 0); assert.ok(session.sources.filter(s => s.status === 'error').length === 3);
});
test('rank: code overrides interest/novelty, forces model basis, flags duplicates, saves self-check', async () => {
  const root = await makeRoot();
  const { session } = await collect({ root, fetchImpl: fakeFetch(), now: new Date('2026-12-23T10:00:00Z') });
  const cand = session.candidates.find(c => c.auto.interest.score != null);
  const topic = (name, extra = {}) => ({ name, summary: 's', pillar: 'p', audience: 'a', audienceInsight: 'i', reason: 'r', hook: 'h', angle: 'g', format: 'f', platforms: ['Facebook'], complexity: 'thấp', sources: [], candidateIds: [cand.id],
    criteria: { interest: { score: 1, basis: 'data', reason: 'model tries to lie' }, novelty: { score: 1, basis: 'data', reason: 'x' }, engagement: { score: 70, basis: 'data', reason: 'e' }, emotion: { score: 60, basis: 'inference', reason: 'e' }, fit: { score: 80, basis: 'inference', reason: 'f' }, production: { score: 90, basis: 'inference', reason: 'p' } }, ...extra });
  const enriched = { improvements: ['thiếu TikTok'], topics: [topic('Chủ đề hoàn toàn mới lạ xyz'), topic('Vì sao ngáp lại lây'), topic('Vì sao ngáp lại lây', { newAngle: 'ngáp ở động vật' }), { name: 'thiếu trường' }] };
  const { result, selfCheck } = await rank({ root, sessionId: session.id, enriched, now: new Date('2026-12-23T11:00:00Z') });
  const t1 = result.ranked.find(t => t.name === 'Chủ đề hoàn toàn mới lạ xyz');
  assert.equal(t1.score.detail.interest.score, cand.auto.interest.score);
  assert.equal(t1.score.detail.interest.basis, 'data'); assert.equal(t1.score.detail.novelty.score, 100);
  assert.equal(t1.score.detail.engagement.basis, 'inference');
  assert.ok(t1.sources.length >= 1 && t1.sources[0].collectedAt);
  assert.equal(result.ranked.filter(t => t.name === 'Vì sao ngáp lại lây').length, 1);
  assert.equal(result.notRanked.length, 2);
  assert.ok(result.notRanked.some(t => /Trùng/.test(t.excludedBecause)) && result.notRanked.some(t => /Thiếu/.test(t.excludedBecause)));
  assert.equal(selfCheck.duplicatesFound, 2); assert.deepEqual(selfCheck.improvements, ['thiếu TikTok']);
  assert.ok(selfCheck.dataCompleteness > 0 && selfCheck.dataCompleteness <= 1);
  assert.match(result.disclaimer, /không phải cam kết/);
  const again = await listSessions(path.join(root, 'research/history'));
  assert.equal(again[0].stage, 'ranked'); assert.equal(again[0].ranked, 2);
});
test('rank: custom weights change the ordering', async () => {
  const root = await makeRoot();
  const { session } = await collect({ root, fetchImpl: fakeFetch(), now: new Date() });
  const cand = session.candidates.find(c => c.auto.interest.score != null);
  const mk = (name, eng) => ({ name, summary: 's', pillar: 'p', audience: 'a', audienceInsight: 'i', reason: 'r', hook: 'h', angle: 'g', format: 'f', platforms: ['TikTok'], complexity: 'thấp', sources: [], candidateIds: [cand.id], criteria: { engagement: { score: eng, reason: 'e' }, emotion: { score: 50, reason: 'e' }, fit: { score: 50, reason: 'f' }, production: { score: 50, reason: 'p' } } });
  const enriched = { topics: [mk('Alpha zeta một', 10), mk('Beta omega hai', 100)] };
  const eng = await rank({ root, sessionId: session.id, enriched, weights: { interest: 0, engagement: 100, emotion: 0, novelty: 0, fit: 0, production: 0 } });
  assert.equal(eng.result.ranked[0].name, 'Beta omega hai');
  const flipped = await rank({ root, sessionId: session.id, enriched, weights: { interest: 0, engagement: 0, emotion: 0, novelty: 0, fit: 0, production: 0 } }).catch(e => e);
  assert.match(String(flipped.message), /Trọng số/);
});
test('project files: real config parses and weights sum to 100; project skill exists with version', async () => {
  const w = JSON.parse(await readFile(path.join(realRoot, 'research/config/weights.json'), 'utf8'));
  assert.equal(['interest', 'engagement', 'emotion', 'novelty', 'fit', 'production'].reduce((a, k) => a + w[k], 0), 100);
  const sk = await readFile(path.join(realRoot, '.claude/skills/tim-de-tai-video/SKILL.md'), 'utf8');
  assert.match(sk, /Phiên bản skill: 2\.\d/); assert.match(sk, /^---\nname: tim-de-tai-video/);
});

test('mix.json: valid kinds, unique ids, one suggested, defaults exist, skill has step 0', async () => {
  const mix = JSON.parse(await readFile(path.join(realRoot, 'research/config/mix.json'), 'utf8'));
  const ids = mix.kieu.map(k => k.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(mix.kieu.filter(k => k.deXuat).length, 1);
  assert.ok(mix.macDinh.every(i => ids.includes(i)));
  for (const k of mix.kieu) { assert.ok(k.ten && k.mota && k.giong); assert.ok(Array.isArray(k.nhomUuTien)); }
  const skill = await readFile(path.join(realRoot, '.claude/skills/tim-de-tai-video/SKILL.md'), 'utf8');
  const groups = new Set(mix.nhomDeTai.map(g => g.id)); assert.equal(groups.size, mix.nhomDeTai.length);
  for (const k of mix.kieu) assert.ok(k.nhomUuTien.every(g => groups.has(g)), 'unknown group in kind ' + k.id);
  assert.equal(mix.gioiHanDanhSach.phapLuatLuaDaoToiDa, 2); assert.ok(mix.nhomDeTai.find(g => g.id === 'phap-luat-lua-dao').canNguonGoc);
  assert.ok(!mix.kieu.find(k => k.id === 3).nhomUuTien.includes('phap-luat-lua-dao'), 'default mix must not boost law/scam');
  assert.match(skill, /Phiên bản skill: 2\.2/); assert.match(skill, /CHƯA MỞ NGUỒN GỐC/); assert.match(skill, /10-12 chủ đề/);
  assert.match(skill, /## Bước 0: chọn kiểu mix/);
  assert.match(skill, /research\/config\/mix\.json/);
});
