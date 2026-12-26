// Synthesize music + SFX stems and mix them under the (untouched) voice.
// Levels: gated RMS of music and SFX = 50 % of the voice; SFX peaks capped at 0.7 x voice peak.
import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';

const SR = 48000, FPS = 30, TOTAL = 3445, N = Math.round(TOTAL / FPS * SR);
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
const BEAT = 60 / 112, STOP = 3378 / FPS;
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
const whooshSynth = (f, d = .45, amp = .8) => { const n = lp(.12); add(sfx, F(f), d, (s, u) => n() * Math.sin(Math.PI * u) ** 2 * amp * 2.2); };
const thunkSynth = (f, amp = 1) => { const o = sine(150, 50, .22), n = lp(.3); add(sfx, F(f), .22, (s, u) => (o(u) + n() * .6) * Math.exp(-s * 20) * amp); };
const ting = (f, freq = 1568, amp = .6) => add(sfx, F(f), .7, s => (Math.sin(TAU * freq * s) + .5 * Math.sin(TAU * freq * 1.5 * s)) * Math.exp(-s * 7) * amp);
const boing = (f) => { let ph = 0; add(sfx, F(f), .6, (s) => Math.sin(ph += TAU * (260 + 150 * Math.sin(s * 55) * Math.exp(-s * 4) + s * 260) / SR) * Math.exp(-s * 5) * .7); };
const crunch = (f, amp = .8) => { const n = lp(.55); add(sfx, F(f), .12, s => n() * Math.exp(-s * 30) * (Math.sin(s * 520) > -.2 ? 1 : .2) * amp); };
const rumble = (f, len, amp = .7) => { const n = lp(.025); add(sfx, F(f), F(len), (s, u) => n() * Math.min(1, s * 5) * Math.min(1, (1 - u) * 5) * (1 + .6 * Math.sin(s * 38)) * amp * 4); };

// ---------- real SFX (Mixkit, see sfx/NGUON-VA-GIAY-PHEP.md): copied next to the video as sfx-lib/ by mk.py ----------
// Used for whooshes, impacts and the riser + impact on the twist. A missing file or a crowded moment falls back to the synthesized sound.
const LIB = 'sfx-lib/';
const load = f => {
  if (!existsSync(LIB + f)) return null;
  const r = execFileSync('ffmpeg', ['-v', 'error', '-i', LIB + f, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 27 });
  const a = new Float32Array(r.length / 4); for (let i = 0; i < a.length; i++) a[i] = r.readFloatLE(i * 4); return a;
};
const WH = ['whoosh_fast-transition_mixkit-1490.mp3', 'whoosh_fast-air_mixkit-2607.mp3'].map(load), IM = load('impact_big-cinematic_mixkit-788.mp3'), IM2 = load('impact_epic-movie_mixkit-2901.mp3'), RI = load('riser_cinematic-trailer_mixkit-790.mp3');
let vs = 12345; const vr = () => ((vs = (vs * 16807) % 2147483647) / 2147483647);   // seeded: the same video always gets the same sounds
const vary = w => 1 + (vr() * 2 - 1) * w;                                           // +-w, so repeated cues do not sound identical
const sample = (buf, f, amp, maxDur, endAt = false, rate = 1) => { // linear resample by `rate` (pitch and speed), 150 ms fade-out
  const len = Math.min(Math.floor(buf.length / rate), Math.round(maxDur * SR)), t0 = Math.round(F(f) * SR) - (endAt ? len : 0);
  for (let i = 0; i < len; i++) { const j = t0 + i, p = i * rate, k = Math.floor(p), fr = p - k; if (j < 0 || j >= N || k + 1 >= buf.length) continue;
    sfx[j] += (buf[k] * (1 - fr) + buf[k + 1] * fr) * amp * Math.min(1, (len - i) / (.15 * SR)); }
};
let wi = 0, lastImpact = -99;
const whoosh = (f, d, amp) => { // layered: a main whoosh and a lower, quieter one 2 frames later
  if (!(WH[0] && WH[1])) return whooshSynth(f, d, amp);
  const a = Math.floor(vr() * 2); sample(WH[a], f, .8 * vary(.2), 1.2, false, vary(.08)); sample(WH[1 - a], f + 2, .8 * .35, 1.2, false, .8 * vary(.05));
};
const thunk = (f, amp = 1) => { // only isolated hits get the layered real impact (impact + a lower copy + a small ting); rapid clacks (drama-sfx.js) keep the short synthesized thump
  if (IM && F(f) - lastImpact > 1.2) { lastImpact = F(f); const g = .55 * Math.min(1, amp) * vary(.2);
    sample(IM, f, g, 1.6, false, vary(.06)); sample(IM, f, g * .5, 1.1, false, .55); ting(f + 1, 1568 * vary(.05), .12 * amp); } else thunkSynth(f, amp);
};
const squeak = (f, amp = .45, freq = 2100) => add(sfx, F(f), .11, (s, u) => Math.sin(TAU * (freq * s + 2600 * s * s)) * Math.sin(Math.PI * u) * amp);
const meow = (f, amp = .4, base = 620) => { let ph = 0; add(sfx, F(f), .42, (s, u) => { ph += TAU * base * (1 + .55 * Math.sin(Math.PI * Math.min(1, u * 1.25)) - .25 * u) / SR; return (Math.sin(ph) + .5 * Math.sin(2 * ph) + .25 * Math.sin(3 * ph)) * Math.sin(Math.PI * u) ** 1.5 * amp; }); };
const hiss = (f, len, amp = .5) => { const n = lp(.9), m = lp(.3); add(sfx, F(f), F(len), (s, u) => (n() - m()) * Math.min(1, s * 20) * Math.min(1, (1 - u) * 6) * amp); };
for (const f of [1, 58, 163, 216, 368, 466, 587, 730, 785, 1036, 1156, 1417, 1471, 1539, 1634, 1725, 1829, 1890, 2015, 2073, 2157, 2305, 2439, 2513, 2612, 2748, 3077, 3246, 3375]) whoosh(f);
for (const f of [164]) thunk(f, 1.0);
for (const f of [59, 3409]) thunk(f, .6);
for (const f of [132, 148, 1580, 1955, 2030]) ting(f, 1175, .4);
for (const f of [680, 940, 1195, 1858, 1900, 2240]) ting(f, 1568, .35);
for (const f of [1420, 2040, 2615]) boing(f);


if (!SILENT && STOP > 3 && RI && IM2 && IM) { const st = Math.round(STOP * FPS); // twist: riser, then two impacts and a sub tail
  sample(RI, st, .5, 3, true); sample(IM2, st, .6, 2.2); sample(IM, st, .3, 1.6, false, .7); add(sfx, F(st), 1.2, (t, u) => Math.sin(TAU * 48 * t) * Math.exp(-t * 3) * .5);
}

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
// Music level, measured where it is heard: phone speakers drop everything under ~250 Hz, and the voice lives in 250-4000 Hz.
// 1. the 250-4000 Hz part of the music sits MID_GAP under the voice's own 250-4000 Hz part (10 dB was audible on a phone only as a hum; 8 dB is clearly there but still under the words);
// 2. the rest (bass, kick, highs) is turned down so the whole music stays at 50 % of the voice (-6 dB), same total as before. No compressor, no ducking: two linear gains.
const MID_GAP = 10 ** (-8 / 20), TOTAL_RATIO = .5;
function biquad(x, hp, f) { // RBJ 2-pole high/low-pass, Q = 0.7071
  const w = TAU * f / SR, c = Math.cos(w), a = Math.sin(w) / 1.4142, a0 = 1 + a;
  const b0 = (hp ? 1 + c : 1 - c) / 2 / a0, b1 = (hp ? -(1 + c) : 1 - c) / a0, b2 = b0, a1 = -2 * c / a0, a2 = (1 - a) / a0;
  const y = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) { const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = v; y[i] = v; }
  return y;
}
const midBand = x => biquad(biquad(x, true, 250), false, 4000);
const vMid = SILENT ? .12 : gatedRms(midBand(voice));
{
  const mid = midBand(music), rest = music.map((v, i) => v - mid[i]), out = new Float32Array(N);
  const mix = (gm, gr) => { for (let i = 0; i < N; i++) out[i] = mid[i] * gm + rest[i] * gr; };
  const target = TOTAL_RATIO * vRms, midTarget = MID_GAP * vMid;
  let gm = midTarget / gatedRms(mid), gr = 0;
  for (let k = 0; k < 6; k++) { // the bands overlap a little, so settle both gains by measuring the real result
    let lo = 0, hi = 4 * gm; // total level rises with gr: bisect gr until the whole music is at TOTAL_RATIO of the voice
    for (let j = 0; j < 14; j++) { gr = (lo + hi) / 2; mix(gm, gr); if (gatedRms(out) > target) hi = gr; else lo = gr; }
    gr = (lo + hi) / 2; mix(gm, gr); gm *= midTarget / gatedRms(midBand(out));
  }
  mix(gm, gr); music.set(out);
  console.log(`music mid-band vs voice mid-band: ${(20 * Math.log10(gatedRms(midBand(music)) / vMid)).toFixed(1)} dB (bass/kick x${gr.toFixed(2)}, 250-4000 Hz x${gm.toFixed(2)})`);
}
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
