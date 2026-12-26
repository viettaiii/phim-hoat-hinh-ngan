// Audition-only music sketches (not a tool change): node synth.mjs <kind> <seconds> > out.wav
import { writeFileSync } from 'node:fs';
const SR = 48000, kind = process.argv[2], dur = Number(process.argv[3]), out = process.argv[4], N = Math.round(dur * SR), TAU = Math.PI * 2;
const x = new Float32Array(N); let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 1073741823.5) - 1;
const add = (t, d, fn) => { const a = Math.round(t * SR), n = Math.round(d * SR); for (let i = 0; i < n && a + i < N; i++) x[a + i] += fn(i / SR, i / n); };
const midi = m => 440 * 2 ** ((m - 69) / 12);
const pad = (t, d, notes, amp) => { for (const m of notes) for (const det of [-0.004, 0, 0.004]) { const f = midi(m) * (1 + det); add(t, d, (s, u) => { let v = 0; for (let h = 1; h <= 5; h++) v += Math.sin(TAU * f * h * s) / (h * h); return v * Math.min(1, s * 1.8) * Math.min(1, (1 - u) * 6) * amp; }); } };
const pluck = (t, m, amp, len = .6) => { const f = midi(m); add(t, len, s => (Math.sin(TAU * f * s) + .4 * Math.sin(TAU * f * 2 * s) + .15 * Math.sin(TAU * f * 3 * s)) * Math.exp(-s * 6) * Math.min(1, s * 300) * amp); };
let y = 0; const tick = (t, amp) => add(t, .05, s => { y += (rnd() - y) * .85; return (y - 0) * Math.exp(-s * 90) * amp; });
if (kind === 'kien-thuc') {          // calm, curious: slow pad on Am F C G, soft pluck melody in the 400-1200 Hz range, light tick, 16 beats then a different 16
  const B = 60 / 80, prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
  const mel = [[76, 74, 72, 74, 76, 79, 76, 74], [77, 76, 72, 76, 77, 81, 77, 76], [72, 74, 76, 79, 76, 74, 72, 67], [74, 76, 79, 76, 74, 71, 74, 71]];
  const mel2 = [[81, 79, 76, 79, 81, 84, 81, 79], [77, 79, 81, 77, 76, 74, 72, 74], [76, 79, 84, 79, 76, 72, 76, 79], [79, 77, 74, 71, 74, 77, 79, 74]];
  for (let bar = 0; bar * 4 * B < dur; bar++) { const t = bar * 4 * B, c = bar % 4, alt = Math.floor(bar / 4) % 2; pad(t, 4 * B + .3, prog[c], .09); add(t, B * 1.6, (s, u) => Math.sin(TAU * midi(prog[c][0] - 12) * s) * Math.exp(-s * 2.2) * .3);
    (alt ? mel2 : mel)[c].forEach((m, i) => pluck(t + i * B / 2, m, .22)); for (let i = 0; i < 8; i++) tick(t + i * B / 2 + B / 4, .12); }
} else if (kind === 'canh-bao') {     // tense, serious: D minor drone, 8th-note ostinato 150-600 Hz, ticking clock, slow riser every 8 bars
  const B = 60 / 100;
  for (let bar = 0; bar * 4 * B < dur; bar++) { const t = bar * 4 * B, root = [50, 50, 46, 48][bar % 4]; pad(t, 4 * B + .2, [root, root + 7, root + 12], .08);
    for (let i = 0; i < 8; i++) { const m = root + 12 + [0, 0, 7, 0, 3, 0, 7, 5][i]; pluck(t + i * B / 2, m, i % 2 ? .13 : .2, .3); }
    for (let i = 0; i < 4; i++) tick(t + i * B, .3);
    add(t, .3, (s, u) => Math.sin(TAU * midi(root - 12) * s) * Math.exp(-s * 7) * .5); }
} else throw new Error('kind');
const b = Buffer.alloc(44 + N * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(3, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(32, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40);
x.forEach((v, i) => b.writeFloatLE(v, 44 + i * 4)); writeFileSync(out, b);
