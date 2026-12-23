// Data the user hands over: research/input/*.json. Each file: { "note": "...", "signals": [{ "title", "url", "metrics": {...}, "collectedAt" }] }.
// Nothing is invented: a signal without a title is dropped.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

export const id = 'user-data';
export const name = 'Dữ liệu người dùng cung cấp';
export async function fetchSignals({ cfg, root, now }) {
  const dir = path.resolve(root, cfg.dir || 'research/input');
  let files = [];
  try { files = (await readdir(dir)).filter(f => f.endsWith('.json')); } catch { /* folder missing = nothing supplied */ }
  const out = [];
  for (const f of files) {
    const j = JSON.parse(await readFile(path.join(dir, f), 'utf8'));
    for (const s of j.signals || []) if (s?.title) out.push({ source: id, kind: s.kind || 'user', title: String(s.title), url: s.url || `file:${f}`, collectedAt: s.collectedAt || now.toISOString(), publishedAt: s.publishedAt || null, metrics: s.metrics || {}, related: [], note: j.note || '' });
  }
  if (!out.length) { const e = new Error('Chưa có file dữ liệu nào trong research/input/.'); e.skip = true; throw e; }
  return out;
}
