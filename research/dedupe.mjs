import { similarity, isSame } from './lib/text.mjs';
// Closest thing the channel already has (made or in the idea bank).
export function findClosest(title, existing) {
  let best = null;
  for (const e of existing) { const { sim, shared } = similarity(title, e.title); if (!best || sim > best.sim || (sim === best.sim && shared > best.shared)) best = { ...e, sim, shared }; }
  return best;
}
export const isDuplicate = (title, existing) => existing.find(e => isSame(title, e.title)) || null;
