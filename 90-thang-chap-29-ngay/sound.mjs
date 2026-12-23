// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 15880, N = Math.round(TOTAL / FPS * SR);
const SILENT = !existsSync('voice.mp3'); // no narration: effects lead, music stays 6 dB under them
const raw = SILENT ? Buffer.alloc(0) : execFileSync('ffmpeg', ['-v', 'error', '-i', 'voice.mp3', '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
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
const BEAT = 60 / 112, STOP = 15734 / FPS;
const KEY = 1.1;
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
whoosh(61, .4, .5);
whoosh(92, .4, .5);
whoosh(158, .4, .5);
whoosh(209, .4, .5);
whoosh(244, .4, .5);
whoosh(308, .4, .5);
whoosh(450, .4, .5);
whoosh(482, .4, .5);
whoosh(534, .4, .5);
whoosh(634, .4, .5);
whoosh(696, .4, .5);
whoosh(727, .4, .5);
whoosh(786, .4, .5);
whoosh(865, .4, .5);
whoosh(912, .4, .5);
whoosh(973, .4, .5);
whoosh(1031, .4, .5);
whoosh(1116, .4, .5);
whoosh(1205, .4, .5);
whoosh(1280, .4, .5);
whoosh(1377, .4, .5);
whoosh(1489, .4, .5);
whoosh(1586, .4, .5);
whoosh(1628, .4, .5);
whoosh(1729, .4, .5);
whoosh(1772, .4, .5);
whoosh(1866, .4, .5);
whoosh(1999, .4, .5);
whoosh(2122, .4, .5);
whoosh(2200, .4, .5);
whoosh(2436, .4, .5);
whoosh(2498, .4, .5);
whoosh(2702, .4, .5);
whoosh(2854, .4, .5);
whoosh(3003, .4, .5);
whoosh(3116, .4, .5);
whoosh(3235, .4, .5);
whoosh(3288, .4, .5);
whoosh(3442, .4, .5);
whoosh(3522, .4, .5);
whoosh(3793, .4, .5);
whoosh(3999, .4, .5);
whoosh(4174, .4, .5);
whoosh(4230, .4, .5);
whoosh(4356, .4, .5);
whoosh(4512, .4, .5);
whoosh(4631, .4, .5);
whoosh(4780, .4, .5);
whoosh(4865, .4, .5);
whoosh(4921, .4, .5);
whoosh(5049, .4, .5);
whoosh(5168, .4, .5);
whoosh(5267, .4, .5);
whoosh(5336, .4, .5);
whoosh(5450, .4, .5);
whoosh(5562, .4, .5);
whoosh(5728, .4, .5);
whoosh(5761, .4, .5);
whoosh(5863, .4, .5);
whoosh(5923, .4, .5);
whoosh(6009, .4, .5);
whoosh(6108, .4, .5);
whoosh(6271, .4, .5);
whoosh(6333, .4, .5);
whoosh(6399, .4, .5);
whoosh(6466, .4, .5);
whoosh(6610, .4, .5);
whoosh(6706, .4, .5);
whoosh(6852, .4, .5);
whoosh(6984, .4, .5);
whoosh(7103, .4, .5);
whoosh(7268, .4, .5);
whoosh(7334, .4, .5);
whoosh(7404, .4, .5);
whoosh(7523, .4, .5);
whoosh(7702, .4, .5);
whoosh(7866, .4, .5);
whoosh(8016, .4, .5);
whoosh(8121, .4, .5);
whoosh(8229, .4, .5);
whoosh(8322, .4, .5);
whoosh(8543, .4, .5);
whoosh(8598, .4, .5);
whoosh(8734, .4, .5);
whoosh(8925, .4, .5);
whoosh(9073, .4, .5);
whoosh(9194, .4, .5);
whoosh(9339, .4, .5);
whoosh(9391, .4, .5);
whoosh(9509, .4, .5);
whoosh(9602, .4, .5);
whoosh(9658, .4, .5);
whoosh(9694, .4, .5);
whoosh(9793, .4, .5);
whoosh(10026, .4, .5);
whoosh(10190, .4, .5);
whoosh(10346, .4, .5);
whoosh(10469, .4, .5);
whoosh(10615, .4, .5);
whoosh(10741, .4, .5);
whoosh(10868, .4, .5);
whoosh(11033, .4, .5);
whoosh(11176, .4, .5);
whoosh(11257, .4, .5);
whoosh(11468, .4, .5);
whoosh(11574, .4, .5);
whoosh(11671, .4, .5);
whoosh(11802, .4, .5);
whoosh(11963, .4, .5);
whoosh(12110, .4, .5);
whoosh(12210, .4, .5);
whoosh(12357, .4, .5);
whoosh(12509, .4, .5);
whoosh(12635, .4, .5);
whoosh(12690, .4, .5);
whoosh(12756, .4, .5);
whoosh(12827, .4, .5);
whoosh(12891, .4, .5);
whoosh(13034, .4, .5);
whoosh(13221, .4, .5);
whoosh(13321, .4, .5);
whoosh(13400, .4, .5);
whoosh(13538, .4, .5);
whoosh(13594, .4, .5);
whoosh(13655, .4, .5);
whoosh(13688, .4, .5);
whoosh(13773, .4, .5);
whoosh(13901, .4, .5);
whoosh(13979, .4, .5);
whoosh(14033, .4, .5);
whoosh(14146, .4, .5);
whoosh(14337, .4, .5);
whoosh(14429, .4, .5);
whoosh(14733, .4, .5);
whoosh(14895, .4, .5);
whoosh(15042, .4, .5);
whoosh(15127, .4, .5);
whoosh(15175, .4, .5);
whoosh(15311, .4, .5);
whoosh(15453, .4, .5);
whoosh(15533, .4, .5);
whoosh(15576, .4, .5);
whoosh(15729, .4, .5);
boing(216)
boing(703)
ting(1779, 1568, .45)
boing(4872)
thunk(5735, 1)
thunk(6278, .9)
boing(7275)
ting(8605, 1318, .4)
thunk(8236, .9)
ting(15736, 988, .4)
ting(5175, 1568, .4)
ting(6991, 880, .35)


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
const vRms = SILENT ? .12 : gatedRms(voice), vPeak = SILENT ? .9 : peak(voice);
scale(music, .5 * vRms / gatedRms(music));
scale(sfx, (SILENT ? 1 : .5) * vRms / gatedRms(sfx));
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
