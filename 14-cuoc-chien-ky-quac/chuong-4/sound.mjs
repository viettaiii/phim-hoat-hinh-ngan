// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 3784, N = Math.round(TOTAL / FPS * SR);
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
const BEAT = 60 / 112, STOP = 3784 / FPS;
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
for (let f = 20; f < 60; f += 3) crunch(f, .4); boing(63); squeak(68, .35, 600); whoosh(121); thunk(137, .7); whoosh(215); squeak(224, .25, 400);
whoosh(268); ting(281, 784, .4); ting(359, 1318, .45); whoosh(403); { const o = sine(600, 150, .8); add(sfx, F(422), .8, (s, u) => o(u) * .35); } thunk(469, .7); thunk(517, .7);
whoosh(588); rumble(592, 65, .6); thunk(601, 1.4); thunk(621, 1); whoosh(658); whoosh(724, 1.1, .7); thunk(761, .9); for (let f = 766; f < 792; f += 8) crunch(f, .5);
whoosh(793); for (let f = 800; f < 856; f += 7) crunch(f, .35); thunk(858, 1.1); crunch(859, 1.2); for (let f = 882; f < 910; f += 6) boing(f);
whoosh(910); squeak(920, .25, 500); thunk(1037, 1.3); ting(1040, 660, .5); whoosh(1058); ting(1069, 988, .45); ting(1109, 1175, .35); ting(1152, 1318, .45);
whoosh(1188); thunk(1246, .9); thunk(1252, .9); for (let i = 0; i < 3; i++) thunk(1276 + i * 4, .5); whoosh(1318); thunk(1331, 1.2); rumble(1325, 55, .3);
whoosh(1383); hiss(1392, 30, .08); thunk(1427, .8); whoosh(1463); thunk(1470, .5);
for (let f = 1493; f < 1536; f += 3) { thunk(f, .55); crunch(f + 1, .35); } rumble(1520, 70, .4); for (let f = 1550; f < 1630; f += 6) crunch(f, .22);
whoosh(1634); for (let i = 0; i < 4; i++) boing(1642 + i * 20); whoosh(1709); ting(1721, 523, .4); whoosh(1790); ting(1802, 784, .3);
for (const f of [1929, 1982, 2014]) thunk(f, .5); thunk(2041, 1); squeak(2062, .5, 300); crunch(2060, 1.2); thunk(2064, .6); hiss(2068, 36, .2);
whoosh(2108); for (let f = 2118; f < 2206; f += 11) thunk(f, .2); squeak(2172, .35, 1100); squeak(2184, .35, 1300);
whoosh(2208); ting(2217, 988, .5); rumble(2255, 110, .35); rumble(2326, 60, .55); for (let f = 2393; f < 2530; f += 9) { thunk(f, .5); boing(f + 4); } whoosh(2535, 1.8, .5);
whoosh(2628); for (let i = 0; i < 20; i++) ting(2669 + i * 2, 1400 + i * 40, .15); squeak(2719, .3, 500);
whoosh(2754); for (let i = 0; i < 4; i++) squeak(2768 + i * 8, .25, 700 + (i % 2) * 250); thunk(2811, .8); whoosh(2841); thunk(2888, 1.1);
whoosh(2913); ting(2925, 1047, .4); thunk(3011, .7); rumble(3060, 50, .4); whoosh(3123); for (let f = 3136; f < 3234; f += 12) thunk(f, .35); thunk(3245, .9); rumble(3248, 70, .35);
whoosh(3333); ting(3341, 660, .35); thunk(3426, .7); for (let i = 0; i < 10; i++) thunk(3451 + i * 2, .5); ting(3470, 1568, .5);
whoosh(3480); ting(3491, 988, .4); ting(3575, 784, .5); ting(3581, 1175, .5); ting(3587, 1568, .45); whoosh(3615); boing(3623); thunk(3669, .8); thunk(3717, 1.2);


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
