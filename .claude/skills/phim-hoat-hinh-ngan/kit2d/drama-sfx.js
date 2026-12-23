// Extra effects for true-story videos, prepended to cues.js when video.json has "drama": true.
// beat() writes the heartbeat into the music stem. hush(a, b) silences everything (held breath).
const bell = (from, to, amp = .22) => { for (let f = from; f < to; f += 9) ting(f, f % 18 ? 880 : 1047, amp); };
const horn = (f, len, amp = .7) => add(sfx, F(f), F(len), (s, u) => [311, 370, 466].reduce((a, q) => a + Math.sin(TAU * q * s) + .45 * Math.sin(TAU * q * 2 * s) + .2 * Math.sin(TAU * q * 3 * s), 0) / 3 * Math.min(1, s * 18) * Math.min(1, (1 - u) * 8) * amp);
const screech = (f, len, amp = .3) => { const n = lp(.8); add(sfx, F(f), F(len), (s, u) => (Math.sin(TAU * (2300 - 500 * u) * s + 6 * Math.sin(s * 90)) * .7 + n() * .5) * Math.min(1, s * 10) * Math.min(1, (1 - u) * 4) * amp); };
const engine = (f, len, amp = .22) => add(sfx, F(f), F(len), (s, u) => { const q = 62 + 8 * Math.sin(s * 3); return (Math.sin(TAU * q * s) + .6 * Math.sin(TAU * q * 3 * s) + .3 * Math.sin(TAU * q * 5 * s)) * (.7 + .3 * Math.sin(s * 150)) * Math.min(1, s * 8) * Math.min(1, (1 - u) * 6) * amp; });
const clack = (from, to, a0, a1) => { for (let f = from; f < to; f += 11) { const a = a0 + (a1 - a0) * (f - from) / (to - from); thunk(f, a); thunk(f + 3, a * .7); } };
const boom = (f, amp = 1.6) => { const o = sine(90, 28, .9), n = lp(.08); add(sfx, F(f), .9, (s, u) => (o(u) + n() * 1.4) * Math.exp(-s * 4.5) * amp); };
const riser = (from, to, amp = .5) => { const n = lp(.25); let ph = 0; add(sfx, F(from), F(to - from), (s, u) => { ph += TAU * (180 + 900 * u * u) / SR; return (Math.sin(ph) * .5 + n() * 1.2) * u * u * amp; }); };
const beat = (f, amp = 1) => { for (const [d, a] of [[0, 1], [.16, .65]]) { const o = sine(95, 42, .16); add(music, F(f) + d, .16, (s, u) => o(u) * Math.exp(-s * 18) * a * amp * 1.5); } };
const hush = (a, b) => { for (const buf of [music, sfx]) for (let i = Math.round(F(a) * SR); i < Math.round(F(b) * SR); i++) buf[i] = 0; };
