// Channel Profile: config/channel.json + what the channel has actually made (CSV, read-only).
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { parseCsv } from './lib/csv.mjs';
import { tokens } from './lib/text.mjs';

const read = async p => { try { return await readFile(p, 'utf8'); } catch { return ''; } };
const num = v => { const n = Number(String(v ?? '').replace(/[.,\s]/g, '')); return Number.isFinite(n) && String(v ?? '').trim() !== '' ? n : null; };

export async function loadProfile(root, configDir = path.join(root, 'research/config')) {
  const cfg = JSON.parse(await read(path.join(configDir, 'channel.json')) || '{}');
  const f = cfg.files || {};
  const produced = parseCsv(await read(path.join(root, f.produced || 'QUAN-LY.csv')));
  const ideas = parseCsv(await read(path.join(root, f.ideas || 'NGHIEN-CUU-Y-TUONG.csv')));
  const description = await read(path.join(root, f.description || 'mo-ta-kenh.md'));
  const pillars = {};
  for (const r of ideas) for (const p of String(r['Chủ đề'] || '').split(/[;/]/).map(x => x.trim()).filter(Boolean)) { (pillars[p] ??= { name: p, count: 0, tokens: new Set() }).count++; tokens(r['Ý tưởng']).forEach(t => pillars[p].tokens.add(t)); }
  const existing = [
    ...produced.map(r => ({ title: r['Tiêu đề'] || r['Video'], ref: `QUAN-LY.csv video ${r['STT'] || ''}`.trim(), kind: 'đã làm', pillar: r['Chủ đề'] || '' })),
    ...ideas.map(r => ({ title: r['Ý tưởng'], ref: `NGHIEN-CUU-Y-TUONG.csv #${r['ID']}`, kind: r['Trạng thái'] || 'ý tưởng', pillar: r['Chủ đề'] || '' })),
  ].filter(x => x.title);
  const perf = {};
  for (const [plat, col] of [['TikTok', 'Xem TikTok'], ['Facebook', 'Xem Facebook'], ['YouTube', 'Xem YouTube']]) {
    const v = produced.map(r => num(r[col])).filter(x => x != null);
    perf[plat] = v.length ? { videosWithData: v.length, avgViews: Math.round(v.reduce((a, b) => a + b, 0) / v.length) } : null;
  }
  return { ...cfg, descriptionText: description.slice(0, 1500), pillars: Object.values(pillars).map(p => ({ ...p, tokens: [...p.tokens] })), existing, performance: perf, producedCount: produced.length };
}
// Which known pillar a title resembles most (a hint for the idea step, not a score). Needs 2+ shared words.
export function pillarHint(title, profile) {
  const t = new Set(tokens(title));
  let best = null;
  for (const p of profile.pillars) { const n = p.tokens.filter(x => t.has(x)).length; if (n >= 2 && (!best || n > best.shared)) best = { pillar: p.name, shared: n }; }
  return best;
}
