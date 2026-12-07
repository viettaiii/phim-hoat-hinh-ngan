// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 3964, N = Math.round(TOTAL / FPS * SR);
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
const BEAT = 60 / 112, STOP = 3964 / FPS;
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
thunk(3, .8); squeak(30, .35, 900); boing(92); whoosh(129); thunk(145, .7); squeak(150, .3, 800); whoosh(227); ting(241, 784, .5);
ting(286, 988, .4); ting(307, 1175, .4); ting(326, 1318, .4); whoosh(353); boing(361); thunk(399, .7);
whoosh(446); thunk(455, .5); boing(481); thunk(522, .7); thunk(566, .7); whoosh(595); squeak(652, .3, 500);
whoosh(688); for (let i = 0; i < 4; i++) squeak(708 + i * 6, .25, 700 + i * 90); whoosh(754); for (let i = 0; i < 4; i++) thunk(760 + i * 12, .4);
whoosh(820); ting(842, 784, .45); ting(913, 1175, .35); whoosh(946); hiss(955, 50, .08); thunk(1016, 1);
whoosh(1054); thunk(1061, 1.2); for (let f = 1064; f < 1146; f += 8) crunch(f, .55); squeak(1070, .4, 900); boing(1106);
whoosh(1148); thunk(1202, .6); whoosh(1244); rumble(1250, 60, .25); thunk(1289, .9); ting(1295, 1760, .25);
{ const o = sine(140, 30, .9), n = lp(.2); add(sfx, F(1322), .9, (s, u) => (o(u) + n() * 1.4) * Math.exp(-s * 4) * 1.8); }
whoosh(1345, 1.6, .4); for (let i = 0; i < 4; i++) ting(1352 + i * 12, 784 + i * 196, .3);
whoosh(1412); ting(1473, 1318, .4); squeak(1521, .3, 500); thunk(1558, .5); thunk(1596, 1.3); crunch(1598, .7);
whoosh(1623); for (let i = 0; i < 5; i++) ting(1681 + i * 11, 1568 + i * 120, .4); whoosh(1741); boing(1752); thunk(1781, .9); thunk(1823, .9);
whoosh(1866); for (let f = 1872; f < 1966; f += 11) thunk(f, .35); ting(1901, 988, .45);
whoosh(1966); rumble(1975, 60, .3); thunk(2039, 1.3); whoosh(2082); thunk(2126, .9); thunk(2132, .9); for (let i = 0; i < 7; i++) thunk(2141 + i * 3, .25); for (let f = 2181; f < 2290; f += 13) thunk(f, .3);
whoosh(2294); thunk(2329, .8); squeak(2354, .45, 800); thunk(2353, 1); whoosh(2386); ting(2396, 660, .3); squeak(2521, .3, 600); squeak(2556, .3, 900);
whoosh(2584); thunk(2593, .8); whoosh(2636, .8, .5); thunk(2693, 1.3); whoosh(2710); ting(2752, 784, .35);
whoosh(2864); ting(2875, 1047, .5); ting(2881, 1568, .5); whoosh(2922); ting(2933, 988, .35); thunk(2976, .7); whoosh(3010, .9, .4);
whoosh(3076); ting(3089, 988, .4); ting(3134, 1318, .4); whoosh(3206); boing(3215); for (let i = 0; i < 12; i++) crunch(3256 + i * 2.5, .35); thunk(3263, 1);
whoosh(3287); for (let i = 0; i < 5; i++) ting(3361 + i * 8, 1175 + i * 150, .25); whoosh(3416); ting(3426, 784, .4); thunk(3557, 1.1); ting(3560, 1568, .45);
whoosh(3588); for (let f = 3602; f < 3668; f += 12) thunk(f, .25); whoosh(3673); thunk(3763, 1.3); squeak(3770, .35, 600);
whoosh(3794); boing(3803); whoosh(3852); thunk(3895, .8); for (let i = 0; i < 6; i++) thunk(3928 + i * 4, .5); squeak(3935, .4, 1200);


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
