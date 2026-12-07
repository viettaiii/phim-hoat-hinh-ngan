// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 4576, N = Math.round(TOTAL / FPS * SR);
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
const BEAT = 60 / 112, STOP = 4576 / FPS;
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
boing(103); ting(136, 1318, .4); whoosh(193); thunk(209, .7); whoosh(329); for (let i = 0; i < 4; i++) { boing(362 + i * 30); }
whoosh(457); rumble(465, 60, .25); crunch(534, 1.2); crunch(541, 1); whoosh(589); ting(598, 784, .5); ting(673, 1175, .4);
whoosh(722); ting(731, 988, .4); whoosh(776); for (let f = 782; f < 828; f += 9) thunk(f, .3); ting(830, 1568, .4); ting(851, 1175, .3);
whoosh(903); for (let f = 938; f < 995; f += 11) thunk(f, .4); whoosh(998); for (let f = 1048; f < 1106; f += 7) crunch(f, .5); boing(1050);
whoosh(1110); squeak(1202, .35, 700); thunk(1204, .8); whoosh(1231); thunk(1312, 1.2); rumble(1314, 40, .35); hiss(1316, 50, .25);
whoosh(1368); thunk(1380, .5); squeak(1444, .25, 400); whoosh(1476); for (let i = 0; i < 4; i++) thunk(1488 + i * 6, .5); whoosh(1520, .4, .5);
whoosh(1556); thunk(1612, 1); ting(1608, 440, .4); whoosh(1633); whoosh(1652, 1.5, .45);
whoosh(1706); for (let f = 1774; f < 1800; f += 3) ting(f, 1400 + (f - 1774) * 30, .2); for (let i = 0; i < 9; i++) thunk(1778 + i * 3, .25);
whoosh(1821); ting(1842, 988, .4); for (let i = 0; i < 12; i++) thunk(1862 + i * 3, .25); boing(1882);
whoosh(1930); for (let i = 0; i < 4; i++) ting(1952 + i * 10, 784 + i * 190, .35); ting(1975, 1568, .5);
whoosh(2042); hiss(2048, 55, .1); ting(2072, 330, .3); whoosh(2105); thunk(2113, 1);
whoosh(2152); for (let i = 0; i < 4; i++) thunk(2180 + i * 8, .4); thunk(2257, .8);
whoosh(2316); for (let i = 0; i < 6; i++) whoosh(2328 + i * 9, .3, .3); squeak(2382, .4, 900); thunk(2413, .9); ting(2421, 660, .4);
thunk(2459, 1.2); thunk(2469, .8); thunk(2500, 1.4); crunch(2501, 1); whoosh(2522); squeak(2532, .25, 500); boing(2573);
whoosh(2643); rumble(2650, 60, .35); thunk(2673, 1.3); whoosh(2714); thunk(2722, .8); thunk(2804, .7);
whoosh(2838); for (let f = 2912; f < 2990; f += 20) { thunk(f, 1.2); crunch(f + 1, .7); thunk(f + 18, .8); } rumble(3003, 36, .6); crunch(3005, 1.2); thunk(3004, 1.4);
whoosh(3034); thunk(3043, 1.2); whoosh(3086); ting(3185, 784, .35); ting(3278, 1318, .5); boing(3286);
whoosh(3313); thunk(3381, .6); squeak(3410, .2, 300); whoosh(3488); ting(3502, 784, .4); thunk(3553, .8);
whoosh(3610); ting(3622, 988, .4); ting(3678, 1175, .4); thunk(3727, .8); ting(3730, 1568, .5);
whoosh(3820); thunk(3862, 1.1); for (let i = 0; i < 4; i++) { thunk(3895 + i * 12, .7); ting(3897 + i * 12, 1760, .25); }
whoosh(3929); hiss(3940, 80, .15); ting(3990, 988, .35); whoosh(4030); thunk(4041, .7); thunk(4099, 1.1); thunk(4111, .8);
whoosh(4161); ting(4260, 1047, .5); ting(4266, 1568, .45); whoosh(4295); thunk(4348, .9); whoosh(4394); thunk(4427, .7); boing(4475); for (let f = 4536; f < 4572; f += 8) crunch(f, .5); squeak(4538, .4, 800);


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
