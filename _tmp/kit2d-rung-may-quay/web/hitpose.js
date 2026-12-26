// Camera punch for the whole frame on a sound hit: a quick shake, a tiny tilt and a zoom that settles in ~0.4 s.
// hits: [[frame, strength]] (written by mk.py from the impact cues, strength 1 normal, 1.8 on the twist). Pure, so it can be tested in node.
const HIT_LEN = 12;
function hitPose(f, hits) {
  let best = null;
  for (const [at, amp = 1] of hits || []) {
    const p = f - at; if (p < 0 || p >= HIT_LEN) continue;
    const k = (1 - p / HIT_LEN) ** 2 * amp;
    if (!best || k > best.k) best = { k, p, at };
  }
  if (!best) return null;
  const { k, p, at } = best;
  return { dx: 16 * k * Math.sin(p * 2.3 + at), dy: 11 * k * Math.cos(p * 3.1), r: .006 * k * Math.sin(p * 1.9), z: 1 + .035 * k };
}
if (typeof module !== 'undefined') module.exports = { hitPose, HIT_LEN };
