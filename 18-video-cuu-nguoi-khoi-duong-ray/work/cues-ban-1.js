// no narration: effects tell the story, a low pulse builds the tension
const bell = (from, to, amp = .28) => { for (let f = from; f < to; f += 9) ting(f, f % 18 ? 880 : 1047, amp); };
const horn = (f, len, amp = .7) => add(sfx, F(f), F(len), (s, u) => [311, 370, 466].reduce((a, q) => a + Math.sin(TAU * q * s) + .45 * Math.sin(TAU * q * 2 * s) + .2 * Math.sin(TAU * q * 3 * s), 0) / 3 * Math.min(1, s * 18) * Math.min(1, (1 - u) * 8) * amp);
const screech = (f, len, amp = .3) => { const n = lp(.8); add(sfx, F(f), F(len), (s, u) => (Math.sin(TAU * (2300 - 500 * u) * s + 6 * Math.sin(s * 90)) * .7 + n() * .5) * Math.min(1, s * 10) * Math.min(1, (1 - u) * 4) * amp); };
const engine = (f, len, amp = .25) => add(sfx, F(f), F(len), (s, u) => { const q = 62 + 8 * Math.sin(s * 3); return (Math.sin(TAU * q * s) + .6 * Math.sin(TAU * q * 3 * s) + .3 * Math.sin(TAU * q * 5 * s)) * (.7 + .3 * Math.sin(s * 150)) * Math.min(1, s * 8) * Math.min(1, (1 - u) * 6) * amp; });
const clack = (from, to, a0, a1) => { for (let f = from; f < to; f += 11) { const a = a0 + (a1 - a0) * (f - from) / (to - from); thunk(f, a); thunk(f + 3, a * .7); } };

// heartbeat and pulse in the music stem: faster as the train gets closer
const beat = (f, amp = 1) => { for (const [d, a] of [[0, 1], [.16, .65]]) { const o = sine(95, 42, .16); add(music, F(f) + d, .16, (s, u) => o(u) * Math.exp(-s * 18) * a * amp * 1.4); } };
for (let f = 0; f < 372; f += 30) beat(f);
for (let f = 372; f < 744; f += 21) beat(f, 1.1);
for (let f = 800; f < 915; f += 14) beat(f, 1.25);
for (let f = 372, i = 0; f < 915; f += 8, i++) { if (f >= 744 && f < 800) continue; const q = [220, 262, 220, 247][i % 4] * (f >= 800 ? 1.335 : 1); add(music, F(f), .22, s => (Math.sin(TAU * q * s) + .4 * Math.sin(TAU * q * 2 * s)) * Math.exp(-s * 14) * .3); }
for (const [f, notes, len] of [[1024, [262, 330, 392], 60], [1062, [294, 392, 494], 78]]) for (const q of notes) add(music, F(f), F(len), (s, u) => (Math.sin(TAU * q * s) + .3 * Math.sin(TAU * 2 * q * s)) * Math.min(1, s * 4) * Math.min(1, (1 - u) * 3) * .55);

horn(2, 30, .6); whoosh(0, .5); clack(0, 75, .25, .45); bell(0, 72);
engine(78, 70); bell(80, 232); thunk(150, 1.3); crunch(150, 1); crunch(155, .7);
whoosh(166, .7); thunk(190, 1.2); crunch(192, .8);
horn(240, 40, .8); clack(232, 292, .3, .55);
engine(292, 78); ting(342, 1976, .6);
whoosh(372, .5); thunk(398, 1);
thunk(430, .8); whoosh(432, .5); for (let f = 446; f < 486; f += 8) crunch(f, .5); engine(426, 60, .18);
engine(486, 120, .2); for (const f of [505, 542, 579]) ting(f, 1319, .55);
whoosh(608, .4); thunk(624, 1.1);
screech(686, 44, .3); for (let f = 688; f < 730; f += 6) crunch(f, .45);
thunk(750, 1); ting(772, 784, .3);
horn(802, 58, .95); screech(804, 110, .28); clack(800, 920, .4, .85);
thunk(878, 1.1); crunch(878, .8);
whoosh(922, .6); rumble(920, 50, .6);
horn(962, 22, 1); whoosh(962, .8, 1.2); rumble(962, 58, .9); screech(962, 36, .35); thunk(978, 1.2); hiss(1000, 40, .35);
ting(1032, 1047, .25); ting(1058, 1319, .25);
