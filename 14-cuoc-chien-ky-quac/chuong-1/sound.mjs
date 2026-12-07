// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 4066, N = Math.round(TOTAL / FPS * SR);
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
const BEAT = 60 / 112, STOP = 4066 / FPS;
const KEY = 1.0;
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

const duck = (a, b, k) => { for (let i = Math.round(F(a) * SR); i < Math.min(N, F(b) * SR); i++) { const t = i / SR, e = Math.max(0, Math.min(1, (t - F(a)) * 4, (F(b) - t) * 4)); music[i] *= 1 - (1 - k) * e; } };
duck(2268, 2565, .12); duck(2618, 2965, .08);
add(music, F(2270), F(300), (s, u) => (Math.sin(TAU * 62 * s) + .4 * Math.sin(TAU * 93 * s)) * (.5 + .5 * Math.sin(TAU * 1.6 * s)) * Math.min(1, s) * .4);
whoosh(20, 1.6, .5); thunk(103, 1); crunch(106, .8); ting(140, 784, .5); thunk(208, .8); ting(212, 1568, .5);
thunk(291, .6); thunk(312, .6); thunk(336, .6); squeak(316, .35, 700); squeak(340, .35, 1300); boing(400);
whoosh(428); thunk(445, .7); whoosh(525); ting(560, 988, .4); whoosh(621); for (let i = 0; i < 6; i++) ting(676 + i * 9, 1568 + i * 110, .25);
whoosh(740); whoosh(810, .5, .7); thunk(826, 1.2); crunch(828, .9); thunk(932, 1); boing(935); thunk(942, .6);
whoosh(982); for (let f = 990; f < 1042; f += 4) crunch(f, .3); thunk(1022, .9);
hiss(1057, 140, .1); for (let i = 0; i < 6; i++) thunk(1092 + i * 17, .22);
whoosh(1197); ting(1241, 784, .5); ting(1309, 1175, .4); ting(1353, 1318, .4); thunk(1379, .7); crunch(1396, 1);
whoosh(1430); thunk(1441, .7); boing(1502); whoosh(1544); hiss(1550, 120, .15); ting(1643, 988, .5);
whoosh(1676); boing(1727); ting(1779, 1318, .4); ting(1786, 1760, .35);
whoosh(1880); thunk(1886, 1); squeak(1991, .3, 800);
whoosh(2040, 1, .6); whoosh(2130, .7, .5); hiss(2160, 18, .5); thunk(2196, .6); thunk(2242, 1);
thunk(2274, .5); squeak(2336, .25, 500); squeak(2380, .2, 1800); ting(2423, 523, .4); thunk(2482, .8);
for (let f = 2568; f < 2602; f += 3) crunch(f, .22);
{ const o = sine(130, 30, 1.1), n = lp(.2); add(sfx, F(2603), 1.1, (s, u) => (o(u) + n() * 1.4) * Math.exp(-s * 3.5) * 1.8); }
whoosh(2612, 2.6, .35); ting(2673, 660, .3); thunk(2719, .5); crunch(2746, 1); thunk(2767, .5); crunch(2793, 1);
whoosh(2820, 1.9, .7); thunk(2877, 1.5); { const o = sine(700, 90, .5); add(sfx, F(2877), .5, (s, u) => o(u) * Math.exp(-s * 7) * .9); } crunch(2878, 1.2); hiss(2880, 36, .6); ting(2879, 440, .7);
boing(2915); squeak(2970, .25, 400); boing(3033); thunk(3086, .8); thunk(3121, .8); ting(3143, 1568, .6); ting(3149, 2093, .5);
whoosh(3178); rumble(3185, 50, .35); thunk(3240, 1.2); for (let f = 3294; f < 3378; f += 11) thunk(f, .45);
whoosh(3377); ting(3457, 988, .45); whoosh(3506); for (let i = 0; i < 6; i++) crunch(3521 + i * 5, .2); for (let i = 0; i < 3; i++) { thunk(3596 + i * 14, .8); ting(3598 + i * 14, 1760, .3); }
whoosh(3639); for (let f = 3650; f < 3730; f += 9) crunch(f, .3); thunk(3737, 1.3); boing(3741);
whoosh(3796); ting(3842, 1047, .5); ting(3848, 1568, .45); whoosh(3907); whoosh(3945, 1.4, .5); boing(4017); thunk(4046, .8);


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
