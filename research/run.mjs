#!/usr/bin/env node
// CLI for the Research Agent.  node research/run.mjs <sources|collect|rank|history> [...]
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { collect, rank } from './core.mjs';
import { ADAPTERS } from './adapters/index.mjs';
import { listSessions } from './history.mjs';
import { CRITERIA_VI } from './schema.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [cmd, ...rest] = process.argv.slice(2);
const flag = n => { const i = rest.indexOf('--' + n); return i >= 0 ? rest[i + 1] : undefined; };

if (cmd === 'sources') {
  const cfg = JSON.parse(await readFile(path.join(root, 'research/config/sources.json'), 'utf8'));
  for (const a of ADAPTERS) console.log(`${(cfg[a.id]?.enabled === false ? 'tắt' : 'bật').padEnd(4)} ${a.id.padEnd(20)} ${a.name}`);
} else if (cmd === 'collect') {
  const { session, file } = await collect({ root, request: flag('request') || '', only: flag('only')?.split(',') });
  console.log(`Phiên ${session.id} | kênh ${session.channel} | skill ${session.skill.version} (${session.skill.sha1})\n`);
  console.log('NGUỒN:'); for (const s of session.sources) console.log(`  ${s.status.padEnd(8)} ${s.id.padEnd(20)} ${s.count} tín hiệu${s.message ? ' | ' + s.message : ''}`);
  if (session.filtered.length) console.log(`\nĐÃ LỌC ${session.filtered.length} tín hiệu: ` + Object.entries(session.filtered.reduce((m, f) => (m[f.reason] = (m[f.reason] || 0) + 1, m), {})).map(([k, v]) => `${k} ${v}`).join(', '));
  console.log(`\nỨNG VIÊN (${session.candidates.length}), xếp theo mức quan tâm đo được:`);
  for (const c of session.candidates.slice(0, 40)) console.log(`  ${c.id} [quan tâm ${String(c.auto.interest.score ?? '—').padStart(3)} | khác kho kênh ${String(c.auto.novelty.score).padStart(3)}] ${c.title}${c.duplicateOf ? '  (TRÙNG: ' + c.duplicateOf.title + ')' : ''}${c.pillarHint ? '  ~' + c.pillarHint.pillar : ''}  <${[...new Set(c.signals.map(s => s.source))].join(',')}>`);
  console.log(`\nĐã lưu: ${file}`);
} else if (cmd === 'rank') {
  const enriched = JSON.parse(await readFile(path.resolve(rest[0]), 'utf8'));
  const { result, selfCheck, file } = await rank({ root, sessionId: flag('session'), enriched, weights: flag('weights') ? JSON.parse(await readFile(flag('weights'), 'utf8')) : undefined });
  console.log('XẾP HẠNG:');
  for (const t of result.ranked) { console.log(`  #${t.rank} ${t.score.total}/100${t.score.range.high !== t.score.total ? ` (có thể đến ${t.score.range.high})` : ''} (tin cậy ${t.score.confidence.label}) ${t.name}`); console.log('     ' + Object.entries(t.score.detail).map(([k, d]) => `${CRITERIA_VI[k]}: ${d.score ?? '—'} [${d.basis}]`).join(' | ')); if (t.score.caveat) console.log('     ! ' + t.score.caveat); }
  if (result.notRanked.length) { console.log('\nKHÔNG XẾP HẠNG:'); for (const t of result.notRanked) console.log(`  - ${t.name || t.id}: ${t.excludedBecause}`); }
  console.log('\nTỰ ĐÁNH GIÁ PHIÊN:', JSON.stringify(selfCheck, null, 2)); console.log(`\n${result.disclaimer}\nĐã lưu: ${file}`);
} else if (cmd === 'history') {
  for (const s of await listSessions(path.join(root, 'research/history'))) console.log(`${s.id} ${s.stage.padEnd(9)} skill ${s.skillVersion} | ${s.candidates} ứng viên | ${s.ranked ?? '-'} xếp hạng | ${s.request}`);
} else console.log('Dùng: node research/run.mjs sources | collect [--request "..."] [--only id,id] | rank <enriched.json> [--session id] [--weights file] | history');
