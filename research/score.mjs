// Topic Scoring Engine. Pure code, no LLM, no network. Score is for ranking, not a promise of views.
import { CRITERIA, BASES } from './schema.mjs';

const clamp = (n, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, n));
const round1 = n => Math.round(n * 10) / 10;
export const BASIS_TRUST = { data: 1, inference: 0.5, hypothesis: 0.25 };
export const MIN_COVERAGE = 0.5;

export function normalizeWeights(w = {}) {
  const raw = Object.fromEntries(CRITERIA.map(k => [k, Number(w[k]) > 0 ? Number(w[k]) : 0]));
  const sum = Object.values(raw).reduce((a, b) => a + b, 0);
  if (!sum) throw new Error('Trọng số không hợp lệ: tổng bằng 0');
  return Object.fromEntries(CRITERIA.map(k => [k, raw[k] / sum]));
}
// Criteria that come from measured numbers (computed by code). Both are the only ones allowed basis "data".
export function autoInterest(signals) {
  const parts = []; let best = null;
  for (const s of signals) {
    let v = null, note = '';
    if (s.metrics?.approxSearches > 0) { v = clamp((Math.log10(s.metrics.approxSearches) - 1.5) / 3.5 * 100); note = `Google Trends ~${s.metrics.approxSearches}+ lượt tìm`; }
    else if (s.metrics?.views > 0 && s.kind === 'pageview') { v = clamp((Math.log10(s.metrics.views) - 2.5) / 2.5 * 100); note = `Wikipedia ${s.metrics.views} lượt xem ngày ${s.metrics.day}`; }
    if (v != null) { parts.push({ source: s.source, url: s.url, collectedAt: s.collectedAt, note }); best = Math.max(best ?? 0, v); }
  }
  if (best == null) return { score: null, basis: 'missing', reason: 'Không có số đo mức quan tâm (chỉ có tin hoặc bài viết, không có lượt tìm hoặc lượt xem).', evidence: [] };
  const sources = new Set(signals.map(s => s.source)); const bonus = Math.min(20, (sources.size - 1) * 10);
  return { score: Math.round(clamp(best + bonus)), basis: 'data', reason: `Lấy mức đo cao nhất${bonus ? `, cộng ${bonus} vì có ${sources.size} nguồn cùng nhắc` : ''}.`, evidence: parts };
}
export function autoNovelty(closest) {
  if (!closest) return { score: 100, basis: 'data', reason: 'Kho chủ đề của kênh chưa có gì gần giống.', evidence: [] };
  const score = Math.round(100 * (1 - closest.sim));
  return { score, basis: 'data', reason: `So với kho của kênh (không so với thị trường): giống nhất "${closest.title}" (${closest.ref}), độ giống ${Math.round(closest.sim * 100)}%.`, evidence: [{ source: closest.ref, note: closest.title }] };
}
// LLM-supplied criteria can never claim "data". Anything else is forced down to inference/hypothesis.
export function sanitizeInferred(c) {
  if (!c || c.score == null) return { score: null, basis: 'missing', reason: c?.reason || '', evidence: [] };
  const basis = c.basis === 'hypothesis' ? 'hypothesis' : 'inference';
  return { score: clamp(Number(c.score)), basis, reason: c.reason || '', evidence: c.evidence || [] };
}
export function scoreTopic(criteria, weightsRaw) {
  const w = normalizeWeights(weightsRaw);
  let sum = 0, cov = 0, trust = 0; const detail = {};
  for (const k of CRITERIA) {
    const c = criteria?.[k] && criteria[k].score != null && BASES.includes(criteria[k].basis) ? criteria[k] : null;
    detail[k] = c ? { weight: round1(w[k] * 100), ...c } : { weight: round1(w[k] * 100), score: null, basis: 'missing', reason: criteria?.[k]?.reason || 'Chưa có dữ liệu hoặc chưa chấm.', evidence: [] };
    if (c) { sum += w[k] * c.score; cov += w[k]; trust += w[k] * BASIS_TRUST[c.basis]; }
  }
  const coverage = round1(cov * 100) / 100;
  // Ranking score: a criterion with no evidence counts as 0 ("not proven"), so lacking data never helps a topic.
  const total = cov > 0 ? round1(sum) : null;
  const high = cov > 0 ? round1(sum + (1 - cov) * 100) : null; // best case if every missing criterion were 100
  const onScored = cov > 0 ? round1(sum / cov) : null;      // old method, kept for information only
  const confidence = { value: Math.round(trust * 100) / 100, label: trust >= 0.8 ? 'cao' : trust >= 0.5 ? 'trung bình' : 'thấp' };
  const missing = CRITERIA.filter(k => detail[k].basis === 'missing');
  return { total, range: { low: total, high }, onScored, coverage, confidence, rankable: cov >= MIN_COVERAGE, detail, missing, caveat: cov < 1 ? `Mới chấm ${Math.round(cov * 100)}% trọng số; tiêu chí chưa có dữ liệu tính 0 khi xếp hạng, điểm có thể từ ${total} đến ${high}.` : null };
}
export function rankTopics(scored) {
  const rankable = scored.filter(t => t.score.rankable).sort((a, b) => b.score.total - a.score.total || b.score.confidence.value - a.score.confidence.value);
  return { ranked: rankable.map((t, i) => ({ ...t, rank: i + 1 })), unranked: scored.filter(t => !t.score.rankable) };
}
