// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 1261, N = Math.round(TOTAL / FPS * SR);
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
const BEAT = 60 / 112, STOP = 1074 / FPS;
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
ting(3, 784, .45); boing(41); boing(67); whoosh(110); thunk(115, 1.2); whoosh(140); ting(145, 523, .4); ting(159, 1760, .35);
whoosh(190); for (let f = 196; f < 232; f += 9) thunk(f, .3); thunk(236, 1); hiss(237, 45, .45); rumble(240, 40, .3);
whoosh(282); for (let f = 290; f < 320; f += 9) thunk(f, .35); squeak(325, .25, 350); thunk(343, .9);
whoosh(386); ting(395, 660, .3); thunk(450, .6); hiss(425, 60, .12); { const o = sine(500, 90, 2); add(sfx, F(423), 2, (s, u) => o(u) * .25 * (1 - u)); }
whoosh(501); ting(506, 988, .45); ting(512, 1318, .4); whoosh(542); hiss(548, 50, .15);
whoosh(599); thunk(605, .8); rumble(620, 75, .5); { const o = sine(110, 40, 2.4); add(sfx, F(625), 2.4, (s, u) => o(u) * .5 * Math.sin(u * Math.PI)); } thunk(693, 1.2);
whoosh(712); hiss(716, 90, .1); thunk(783, .5); whoosh(816); boing(822); boing(845); whoosh(870); thunk(879, .6); thunk(905, .8);
whoosh(963); { const o = sine(147, 146, 1.4); add(sfx, F(977), 1.4, (s, u) => o(u) * .55 * Math.min(1, u * 8, (1 - u) * 5)); } ting(1003, 988, .45);
whoosh(1034); ting(1040, 1047, .5); ting(1046, 1568, .45);
ting(1081, 392, .3); ting(1112, 330, .3); whoosh(1186, .6, .3); ting(1216, 784, .3); ting(1225, 659, .3);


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
