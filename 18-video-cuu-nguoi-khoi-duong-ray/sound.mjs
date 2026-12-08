// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 996, N = Math.round(TOTAL / FPS * SR);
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
const BEAT = 60 / 112, STOP = 0 / FPS;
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
// no narration: effects tell the story; heartbeat speeds up, a riser, silence, then the hit
const bell = (from, to, amp = .22) => { for (let f = from; f < to; f += 9) ting(f, f % 18 ? 880 : 1047, amp); };
const horn = (f, len, amp = .7) => add(sfx, F(f), F(len), (s, u) => [311, 370, 466].reduce((a, q) => a + Math.sin(TAU * q * s) + .45 * Math.sin(TAU * q * 2 * s) + .2 * Math.sin(TAU * q * 3 * s), 0) / 3 * Math.min(1, s * 18) * Math.min(1, (1 - u) * 8) * amp);
const screech = (f, len, amp = .3) => { const n = lp(.8); add(sfx, F(f), F(len), (s, u) => (Math.sin(TAU * (2300 - 500 * u) * s + 6 * Math.sin(s * 90)) * .7 + n() * .5) * Math.min(1, s * 10) * Math.min(1, (1 - u) * 4) * amp); };
const engine = (f, len, amp = .22) => add(sfx, F(f), F(len), (s, u) => { const q = 62 + 8 * Math.sin(s * 3); return (Math.sin(TAU * q * s) + .6 * Math.sin(TAU * q * 3 * s) + .3 * Math.sin(TAU * q * 5 * s)) * (.7 + .3 * Math.sin(s * 150)) * Math.min(1, s * 8) * Math.min(1, (1 - u) * 6) * amp; });
const clack = (from, to, a0, a1) => { for (let f = from; f < to; f += 11) { const a = a0 + (a1 - a0) * (f - from) / (to - from); thunk(f, a); thunk(f + 3, a * .7); } };
const boom = (f, amp = 1.6) => { const o = sine(90, 28, .9), n = lp(.08); add(sfx, F(f), .9, (s, u) => (o(u) + n() * 1.4) * Math.exp(-s * 4.5) * amp); };
const riser = (from, to, amp = .5) => { const n = lp(.25); let ph = 0; add(sfx, F(from), F(to - from), (s, u) => { ph += TAU * (180 + 900 * u * u) / SR; return (Math.sin(ph) * .5 + n() * 1.2) * u * u * amp; }); };
const beat = (f, amp = 1) => { for (const [d, a] of [[0, 1], [.16, .65]]) { const o = sine(95, 42, .16); add(music, F(f) + d, .16, (s, u) => o(u) * Math.exp(-s * 18) * a * amp * 1.5); } };
for (let f = 0; f < 364; f += 30) beat(f, 1);
for (let f = 364; f < 582; f += 21) beat(f, 1.15);
for (let f = 582; f < 672; f += 14) beat(f, 1.3);
for (const f of [676, 694]) beat(f, 1.7);
for (let f = 282, i = 0; f < 666; f += (f < 460 ? 8 : 5), i++) { const q = [220, 262, 220, 247][i % 4] * (f >= 582 ? 1.335 : f >= 460 ? 1.19 : 1); add(music, F(f), .22, s => (Math.sin(TAU * q * s) + .4 * Math.sin(TAU * q * 2 * s)) * Math.exp(-s * 14) * (.22 + .2 * f / 666)); }
for (const [f, notes, len] of [[836, [262, 330, 392], 56], [890, [294, 392, 494], 48], [930, [262, 392, 523], 66]]) for (const q of notes) add(music, F(f), F(len), (s, u) => (Math.sin(TAU * q * s) + .3 * Math.sin(TAU * 2 * q * s)) * Math.min(1, s * 4) * Math.min(1, (1 - u) * 3) * .55);

horn(0, 24, 1); boom(0, 1.1); screech(2, 20, .25); boom(24, .9); clack(24, 66, .3, .45); bell(24, 66);
engine(68, 52); bell(68, 232); riser(86, 122, .3); thunk(122, 1.4); crunch(122, 1.1); boom(122, 1);
whoosh(130, .7); thunk(150, 1.2); crunch(152, .8);
horn(180, 26, .45); riser(166, 196, .25);
horn(200, 34, .85); boom(196, .9); clack(196, 232, .35, .55);
engine(232, 50); ting(260, 1976, .6); boom(262, .6);
boom(282, 1); thunk(298, 1);
thunk(318, .8); whoosh(320, .5); for (let f = 330; f < 352; f += 7) crunch(f, .55);
horn(352, 12, .9); boom(352, .9);
engine(364, 84, .2); for (const f of [392, 418, 442]) { ting(f, 1319, .55); thunk(f, .6); }
horn(448, 12, 1); boom(448, 1.1);
whoosh(462, .4); thunk(474, 1.2);
screech(504, 50, .3); for (let f = 508; f < 548; f += 6) crunch(f, .45);
thunk(560, 1.1); boom(560, .6);
horn(584, 46, .95); screech(586, 84, .28); clack(582, 672, .45, .95); riser(582, 672, .6);
thunk(646, 1.1); crunch(646, .8);
whoosh(674, .8, .5);
boom(708, 2); horn(708, 30, 1.1); whoosh(708, .8, 1.3); rumble(708, 40, 1); screech(708, 34, .35); thunk(724, 1.2);
// the train goes by, then quiet
rumble(742, 92, .9); for (let f = 744; f < 822; f += 8) { const a = .85 * (1 - (f - 744) / 100); thunk(f, a); thunk(f + 3, a * .7); }
whoosh(744, 1.1, 1); horn(752, 36, .4); whoosh(808, .9, .6);
hiss(844, 24, .22); ting(898, 1047, .22); ting(924, 1319, .22);
// held breath: cut everything just before the hit
for (const buf of [music, sfx]) for (let i = Math.round(F(699) * SR); i < Math.round(F(708) * SR); i++) buf[i] = 0;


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
