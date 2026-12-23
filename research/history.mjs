import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
export async function saveSession(dir, s) { await mkdir(dir, { recursive: true }); await writeFile(path.join(dir, `${s.id}.json`), JSON.stringify(s, null, 2) + '\n'); return path.join(dir, `${s.id}.json`); }
export async function loadSession(dir, id) {
  if (!id) { const l = await listSessions(dir); if (!l.length) throw new Error('Chưa có phiên nghiên cứu nào trong lịch sử.'); id = l[l.length - 1].id; }
  return JSON.parse(await readFile(path.join(dir, `${id}.json`), 'utf8'));
}
export async function listSessions(dir) {
  let files = []; try { files = (await readdir(dir)).filter(f => f.endsWith('.json')).sort(); } catch { return []; }
  const out = [];
  for (const f of files) { const s = JSON.parse(await readFile(path.join(dir, f), 'utf8')); out.push({ id: s.id, stage: s.stage, request: s.request, collectedAt: s.collectedAt, skillVersion: s.skill?.version, candidates: s.candidates?.length ?? 0, ranked: s.result?.ranked?.length ?? null }); }
  return out;
}
