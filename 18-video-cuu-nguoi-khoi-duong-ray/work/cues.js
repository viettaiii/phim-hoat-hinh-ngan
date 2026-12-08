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
