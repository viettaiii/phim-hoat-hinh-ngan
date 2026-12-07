// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 1156, N = Math.round(TOTAL / FPS * SR);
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
const BEAT = 60 / 112, STOP = 1038 / FPS;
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
thunk(6, 1.2); rumble(8, 40, .45); ting(31, 784, .4); whoosh(73); rumble(80, 30, .4); thunk(92, 1.5); crunch(94, 1.2); rumble(96, 24, .5);
whoosh(116); for (let f = 121; f < 193; f += 15) thunk(f, .55); thunk(149, 1); whoosh(191); ting(254, 660, .3);
whoosh(294); thunk(300, 1.1); boing(323); boing(358); whoosh(416); ting(421, 523, .4); squeak(430, .2, 300);
whoosh(446); hiss(452, 55, .45); rumble(455, 55, .3); thunk(496, 1.1); boing(500); whoosh(520); ting(526, 988, .45); ting(548, 1318, .5); ting(554, 1760, .4);
whoosh(563); for (let f = 590; f < 640; f += 12) squeak(f, .18, 500); ting(591, 784, .35);
whoosh(644); for (let i = 0; i < 16; i++) ting(652 + i * 2, 900 + i * 50, .13); for (let i = 0; i < 14; i++) thunk(698 + i * 3, .2); squeak(701, .25, 600); whoosh(744); ting(753, 784, .35);
whoosh(813); thunk(820, 1); boing(850); boing(888); for (let i = 0; i < 3; i++) ting(902 + i * 5, 1760 + i * 200, .3);
whoosh(931); hiss(940, 90, .15); for (let f = 940; f < 1030; f += 15) thunk(f, .5); { const o = sine(900, 200, 1.3); add(sfx, F(962), 1.3, (s, u) => o(u) * .3 * (1 - u)); } thunk(1001, 1);
whoosh(1033); thunk(1041, 1.2); boing(1045); boing(1051); ting(1093, 1047, .5); ting(1099, 1568, .45);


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
