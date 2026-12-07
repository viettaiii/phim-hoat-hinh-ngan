// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 7206, N = Math.round(TOTAL / FPS * SR);
const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', 'voice.mp3', '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
const voice = new Float32Array(N);
for (let i = 0; i < Math.min(N, raw.length / 4); i++) voice[i] = raw.readFloatLE(i * 4);

let seed = 7;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 1073741823.5) - 1;
const TAU = Math.PI * 2;
const music = new Float32Array(N), sfx = new Float32Array(N);

function add(buf, t, dur, fn) {
  const a = Math.round(t * SR), n = Math.round(dur * SR);
  for (let i = 0; i < n && a + i < N; i++) if (a + i >= 0) buf[a + i] += fn(i / SR, i / n);
}
// one-pole low-passed noise
const lp = k => { let y = 0; return () => (y += (noise() - y) * k); };
const sine = (f0, f1, dur) => { let ph = 0; return u => Math.sin(ph += TAU * (f0 + (f1 - f0) * u) / SR); };

// ---------- music: a small march that stops at the twist ----------
const BEAT = 60 / 112, STOP = 6952 / FPS;
const KEY = 0.94;
const BASS = [98, 146.8, 98, 146.8, 130.8, 196, 146.8, 110];
const CHORDS = [[196, 246.9, 293.7], [196, 246.9, 293.7], [261.6, 329.6, 392], [220, 293.7, 370]];
for (let b = 0; b * BEAT < STOP; b++) {
  const t = b * BEAT;
  const kick = sine(120, 45, .18); add(music, t, .18, (s, u) => kick(u) * Math.exp(-s * 22) * .9);
  const hit = (at, amp) => { const n = lp(.6); add(music, at, .1, s => n() * Math.exp(-s * 45) * amp); };
  if (b % 2) hit(t, .55);
  hit(t + BEAT / 2, .2); if (b % 4 === 3) hit(t + BEAT * .75, .35);
  const f = BASS[b % 8] * KEY; add(music, t, BEAT * .9, s => (Math.sin(TAU * f * s) + .35 * Math.sin(TAU * f * 2 * s)) * Math.exp(-s * 6) * .6);
  if (b % 2 === 0) for (const c of CHORDS[(b >> 1) % 4])
    add(music, t, Math.min(BEAT * 1.8, STOP - t), (s, u) => [1, 2, 3, 4].reduce((a, h) => a + Math.sin(TAU * c * KEY * h * s) / (h * h), 0) * Math.min(1, s * 14) * (1 - u) * .14);
}
add(music, STOP, N / SR - STOP, (s) => (Math.sin(TAU * 55 * s) + .5 * Math.sin(TAU * 82.4 * s)) * Math.min(1, s * 3) * .35);

// ---------- effects, cued in frames ----------
const F = f => f / FPS;
const whoosh = (f, d = .45, amp = .8) => { const n = lp(.12); add(sfx, F(f), d, (s, u) => n() * Math.sin(Math.PI * u) ** 2 * amp * 2.2); };
const thunk = (f, amp = 1) => { const o = sine(150, 50, .22), n = lp(.3); add(sfx, F(f), .22, (s, u) => (o(u) + n() * .6) * Math.exp(-s * 20) * amp); };
const ting = (f, freq = 1568, amp = .6) => add(sfx, F(f), .7, s => (Math.sin(TAU * freq * s) + .5 * Math.sin(TAU * freq * 1.5 * s)) * Math.exp(-s * 7) * amp);
const boing = (f) => { let ph = 0; add(sfx, F(f), .6, (s) => Math.sin(ph += TAU * (260 + 150 * Math.sin(s * 55) * Math.exp(-s * 4) + s * 260) / SR) * Math.exp(-s * 5) * .7); };
const crunch = (f, amp = .8) => { const n = lp(.55); add(sfx, F(f), .12, s => n() * Math.exp(-s * 30) * (Math.sin(s * 520) > -.2 ? 1 : .2) * amp); };
const rumble = (f, len, amp = .7) => { const n = lp(.025); add(sfx, F(f), F(len), (s, u) => n() * Math.min(1, s * 5) * Math.min(1, (1 - u) * 5) * (1 + .6 * Math.sin(s * 38)) * amp * 4); };

const squeak = (f, amp = .45, freq = 2100) => add(sfx, F(f), .11, (s, u) => Math.sin(TAU * (freq * s + 2600 * s * s)) * Math.sin(Math.PI * u) * amp);
const meow = (f, amp = .4, base = 620) => { let ph = 0; add(sfx, F(f), .42, (s, u) => { ph += TAU * base * (1 + .55 * Math.sin(Math.PI * Math.min(1, u * 1.25)) - .25 * u) / SR; return (Math.sin(ph) + .5 * Math.sin(2 * ph) + .25 * Math.sin(3 * ph)) * Math.sin(Math.PI * u) ** 1.5 * amp; }); };
const hiss = (f, len, amp = .5) => { const n = lp(.9), m = lp(.3); add(sfx, F(f), F(len), (s, u) => (n() - m()) * Math.min(1, s * 20) * Math.min(1, (1 - u) * 6) * amp); };
[129,322,465,622,833,1108,1336,1422,1612,1727,1809,1885,1995,2095,2370,2506,2632,2808,3195,3306,3443,3560,3652,3768,4010,4105,4225,4365,4448,4640,4983,5100,5270,5393,5576,5757,5917,6135,6280,6466,6752,6872,6952].forEach(f => whoosh(f - 3));
whoosh(2175, 1.2, .6); whoosh(4842, 1.2, .6); whoosh(7102);
thunk(40, 1.2); crunch(42, .6); thunk(77, 1); ting(135, 988, .4); ting(207, 1175, .35); ting(242, 1318, .35); boing(411); ting(588, 784, .4);
[686,697,708,988,1006,1190,1202,1541,1550,1562].forEach(f => { thunk(f, 1.3); rumble(f, 8, .2); });
squeak(922, .3, 700); for (let f = 1034; f < 1100; f += 7) crunch(f, .2); [1148,1155,1162].forEach(f => squeak(f, .2, 400)); ting(1232, 1568, .45); squeak(1384, .35, 300);
thunk(1476, 1.1); hiss(1625, 36, .15); whoosh(1678, 1.4, .8); thunk(1732, 1.2); ting(1754, 988, .4); boing(1857); thunk(1968, 1.4); squeak(1975, .3, 1200); ting(2005, 784, .4); thunk(2140, 1);
ting(2186, 1318, .4); meow(2200); ting(2270, 1760, .5); ting(2388, 988, .35); thunk(2471, .9); for (let f = 2524; f < 2620; f += 15) squeak(f, .14, 220); meow(2590);
thunk(2758, .6); meow(2765); thunk(2872, .7); thunk(2884, .7); thunk(3070, 1.6); crunch(3071, 1); meow(3076); whoosh(3142, .8, .6);
[3236,3256,3276].forEach(f => { thunk(f, 1.1); crunch(f + 1, .6); }); ting(3313, 784, .4); meow(3408);
thunk(3472, .9); for (let f = 3512; f < 3555; f += 8) thunk(f, .3); meow(3578); boing(3584); thunk(3697, 1.4); ting(3816, 1175, .35); ting(3901, 659, .35); ting(4019, 988, .4);
thunk(4122, .7); thunk(4137, .7); thunk(4187, .5); squeak(4275, .3, 500); thunk(4331, 1); crunch(4332, .6); for (let f = 4372; f < 4435; f += 8) crunch(f, .3); meow(4430);
ting(4457, 1047, .45); meow(4562); ting(4651, 988, .4); squeak(4815, .3, 300);
for (let i = 0; i < 6; i++) thunk(4852 + i * 6, .35); thunk(4936, .8); boing(5049); thunk(5134, 1); ting(5137, 1568, .5); ting(5279, 1318, .4);
hiss(5465, 100, .18); thunk(5483, .7); rumble(5538, 30, .3); ting(5657, 784, .3); squeak(5708, .25, 600); ting(5787, 784, .3); ting(5858, 1568, .4);
[5930,5946,5962,5978].forEach(f => rumble(f, 10, .35)); squeak(6073, .3, 350); thunk(6151, .7); thunk(6204, .9); ting(6350, 1760, .5); thunk(6390, 1); for (let i = 0; i < 5; i++) ting(6423 + i * 7, 1047 + i * 130, .3);
hiss(6598, 80, .3); crunch(6665, .7); thunk(6689, 1.4); rumble(6690, 20, .4); squeak(6702, .35, 800); boing(6780); thunk(6810, 1.5); ting(6813, 1568, .5); squeak(6883, .35, 900); ting(7016, 988, .4);
[7112,7119,7126].forEach((f, i) => { thunk(f, .7); ting(f + 2, 880 + i * 220, .4); });


// ---------- levels ----------
function gatedRms(x) {
  const w = SR / 20, blocks = [];
  for (let a = 0; a + w <= x.length; a += w) { let e = 0; for (let i = a; i < a + w; i++) e += x[i] * x[i]; blocks.push(e / w); }
  const gate = Math.max(...blocks) * 1e-3; // -30 dB below the loudest block
  const on = blocks.filter(e => e > gate);
  return Math.sqrt(on.reduce((a, b) => a + b, 0) / on.length);
}
const peak = x => x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
const scale = (x, g) => { for (let i = 0; i < x.length; i++) x[i] *= g; };
const vRms = gatedRms(voice), vPeak = peak(voice);
scale(music, .5 * vRms / gatedRms(music));
scale(sfx, .5 * vRms / gatedRms(sfx));
const cap = .7 * vPeak;
for (let i = 0; i < N; i++) { // soft knee into the cap; only affects the loudest hits
  const v = Math.abs(sfx[i]), knee = cap * .7;
  if (v > knee) sfx[i] = Math.sign(sfx[i]) * (knee + (cap - knee) * Math.tanh((v - knee) / (cap - knee)));
}
const db = v => (20 * Math.log10(v)).toFixed(1);
console.log(`music vs voice: ${db(gatedRms(music) / vRms)} dB`);
console.log(`sfx   vs voice: ${db(gatedRms(sfx) / vRms)} dB, sfx peak / voice peak: ${(peak(sfx) / vPeak).toFixed(2)}`);

function wav(path, x) {
  const b = Buffer.alloc(44 + x.length * 4);
  b.write('RIFF', 0); b.writeUInt32LE(36 + x.length * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
  b.writeUInt16LE(3, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28);
  b.writeUInt16LE(4, 32); b.writeUInt16LE(32, 34); b.write('data', 36); b.writeUInt32LE(x.length * 4, 40);
  x.forEach((v, i) => b.writeFloatLE(v, 44 + i * 4));
  writeFileSync(path, b);
}
wav('work/music.wav', music);
wav('work/sfx.wav', sfx);
wav('work/mix.wav', voice.map((v, i) => v + music[i] + sfx[i]));
