import { hasPhrase } from './lib/text.mjs';
// Drops junk signals; returns what was dropped and why so the report can say it.
export function filterSignals(signals, junk) {
  const kept = [], dropped = [];
  for (const s of signals) {
    const hit = Object.entries(junk).find(([k, list]) => !k.startsWith('_') && Array.isArray(list) && list.some(p => hasPhrase(s.title, p)));
    (hit ? dropped.push({ title: s.title, source: s.source, reason: hit[0] }) : kept.push(s));
  }
  return { kept, dropped };
}
