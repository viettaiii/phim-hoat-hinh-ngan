// Shared helpers and props. Loaded (when video.json uses the library) after common.js, before film.js.
// Do not redeclare these names in a film.js.
const RED = { fill: '#e8484c', color: '#fff' }, GREEN = { fill: '#c9f0c0' }, BLUE = { fill: '#cfeaff' };
const P = (x, y, s, kind, o = {}) => person(x, y, s, { kind, ...o });
const zoom = (f, a, b, from = 1.0, to = 1.1, x = 540, y = 960) => ({ x, y, z: lerp(from, to, prog(f, a, b)), r: 0 });

// ---------- text ----------
// Card sized to its text.
function sign(x, y, s, lines, size = 80, o = {}) {
  ctx.save(); ctx.font = `900 ${size}px Arial`;
  const w = Math.max(...lines.map(t => ctx.measureText(t).width)) + 100; ctx.restore();
  card(x, y, s, lines, { w, size, ...o });
}
// Big outlined shout. '...' is drawn as round dots (Arial dots look like squares).
const big = (t, x, y, s, size, color = '#ffe45e', rot = 0) => { if (s > 0) at(x, y, s, () => { if (t === '...') for (const i of [-1, 0, 1]) ell(i * size * .36, 0, size * .11, size * .11, color, size * .06); else words(t, 0, 0, size, color, size * .2); }, rot); };
const heading = (f, from, small, title) => { sign(540, 300, pop(f, from), [small], 58, BLUE); sign(540, 440, pop(f, from + 4), [title], 76); };
const cross = (f, from, x, y, r = 220) => { const k = pop(f, from, 6); if (k > 0) at(x, y, k, () => { limb([[-r, -r], [r, r]], '#e8484c', r * .3); limb([[r, -r], [-r, r]], '#e8484c', r * .3); }); };

// ---------- backdrops without scenery ----------
const sunburst = (f, a = '#f6b04a', b = '#f9c66a') => { box(-100, -100, W + 220, H + 180, 0, a, 0); const cx = W / 2, cy = H * .46875, R = Math.max(W, H) - 20; for (let i = 0; i < 14; i++) { const t = i / 14 * TAU + f * .006; poly([[cx, cy], [cx + Math.cos(t) * R, cy + Math.sin(t) * R], [cx + Math.cos(t + .22) * R, cy + Math.sin(t + .22) * R]], b, 0); } };
function chapterCard(f, from, small, title, icon, a = '#7d6bb0', b = '#8f7fc0') {
  sunburst(f, a, b); sign(540, 440, pop(f, from + 2), [small], 120);
  at(540, 1000 + Math.sin(f * .07) * 10, pop(f, from + 12), icon);
  sign(540, 1370, pop(f, from + 20), [title], 66);
}

// ---------- objects ----------
function table(y, x0 = -80, w = 1240) { box(x0, y, w, 70, 20, '#8a3b34', 10); box(x0 + 40, y + 60, w - 80, 800, 10, '#6d2c2a', 10); }
function paper(x, y, s, title, f = 0, from = 0, rot = 0) {
  if (s <= 0) return;
  at(x, y, s, () => { box(-220, -280, 440, 560, 18, '#fff6e6', 11); if (title) words(title, 0, -200, 64, INK); for (let i = 0; i < 6; i++) limb([[-160, -100 + i * 60], [-160 + 320 * prog(f, from + i * 5, from + 12 + i * 5), -100 + i * 60]], '#8a909c', 12); }, rot);
}
function drum(x, y, s, f, hit = -1) {
  const k = hit >= 0 && f >= hit && f < hit + 10 ? 1 - (f - hit) / 10 : 0;
  at(x, y, s * (1 + k * .12), () => {
    for (const d of [-1, 1]) limb([[d * 90, 70], [d * 150, 190]], '#6d4226', 26);
    box(-150, -100, 300, 200, 60, '#b9403f', 10); ell(0, -100, 150, 52, '#f4ead0', 9);
    for (let i = -2; i <= 2; i++) ell(i * 56, 58, 11, 11, '#ffd24a', 5);
    for (const d of [-1, 1]) limb([[d * 230, -250 + k * 130], [d * 70, -130 - (1 - k) * 20]], '#d9b36a', 20);
  });
  if (k > 0) burst(x, y - 130 * s, 260 * s, 1 - k);
}
function flames(x, y, s, f) { at(x, y, s, () => { for (let i = -3; i <= 3; i++) { const h = 90 + Math.sin(f * .6 + i * 2) * 35; poly([[i * 52 - 34, 0], [i * 52 + Math.sin(f * .4 + i) * 12, -h], [i * 52 + 34, 0]], '#ff8a2a', 7); poly([[i * 52 - 16, 0], [i * 52, -h * .55], [i * 52 + 16, 0]], '#ffe45e', 0); } limb([[-200, 18], [200, 18]], '#6d4226', 34); }); }
// kind: 0 fish, 1 drumstick, 2 sweets, 3 greens
function dish(x, y, s, kind) {
  at(x, y, s, () => {
    ell(0, 0, 130, 36, '#eef4ff', 7);
    if (kind === 0) { ell(0, -26, 90, 32, '#e8903c', 7); poly([[80, -26], [130, -58], [128, 6]], '#e8903c', 7); ell(-52, -34, 8, 8, INK, 0); }
    else if (kind === 1) { ell(-8, -42, 70, 50, '#c97b34', 7); limb([[45, -55], [100, -92]], '#fff6e6', 14); }
    else if (kind === 2) { for (let i = 0; i < 6; i++) ell(-60 + (i % 3) * 60, -22 - Math.floor(i / 3) * 40, 32, 28, ['#6cc48a', '#f59ba8', '#ffd24a'][i % 3], 6); }
    else { for (let i = 0; i < 7; i++) ell(-60 + i * 20, -22 - (i % 2) * 20, 28, 18, '#5e9c4a', 5, i); }
  });
}
function house(x, y, s, lit = false) { at(x, y, s, () => { box(-230, -330, 460, 330, 14, '#c98a5a', 9); poly([[-300, -320], [0, -520], [300, -320]], '#8a3b34', 9); box(-70, -210, 140, 210, 10, '#6d4226', 8); for (const d of [-1, 1]) box(d * 150 - 40, -250, 80, 80, 8, lit ? '#fff1a6' : '#4d535e', 7); }); }
function sweat(x, y, f, seed = 0) { const q = ((f + seed * 13) % 26) / 26; at(x, y + q * 90, 1 - q * .4, () => { ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(26, 10, 14, 26, 0, 26); ctx.bezierCurveTo(-14, 26, -26, 10, 0, -30); paint('#8fd0e8', 5); }); }
function coin(x, y, s) { at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); }); }

// ---------- the channel's recurring pair ----------
// Ti: orange shirt and one stubborn cowlick. Na: pink shirt, bob and a bow.
HATS.cowlick = () => { HATS.hair(); limb([[10, -140], [30, -205], [78, -196]], '#2f2430', 22); };
HATS.bob = () => { HATS.hair(); for (const d of [-1, 1]) box(d * 128 - 32, -75, 64, 150, 30, '#2f2430', 7); poly([[40, -138], [112, -176], [104, -108]], '#e8484c', 7); poly([[40, -138], [-32, -176], [-24, -108]], '#e8484c', 7); ell(40, -138, 18, 18, '#ffd24a', 6); };
Object.assign(LOOK, {
  ti: { shirt: '#f08a3c', cloth: '#3b5f9c', hat: () => HATS.cowlick() },
  na: { shirt: '#f06d85', cloth: '#4a3a5c', hat: () => HATS.bob() },
});
const TI = (x, y, s, o = {}) => P(x, y, s, 'ti', { seed: 4, ...o });
const NA = (x, y, s, o = {}) => P(x, y, s, 'na', { seed: 7, ...o });

// ---------- everyday objects ----------
function phone(x, y, s, lines = [], rot = 0) { at(x, y, s, () => { box(-150, -270, 300, 540, 44, '#2f2430', 9); box(-128, -228, 256, 450, 18, '#fff6e6', 0); lines.forEach((t, i) => words(t, 0, -140 + i * 90, 48, INK)); }, rot); }
function alarmClock(x, y, s, time, f = 0, ringing = false) {
  at(x, y, s, () => {
    for (const d of [-1, 1]) { ell(d * 120, -120, 62, 46, '#ffd24a', 8, d * .7); limb([[d * 90, 100], [d * 140, 165]], '#4d535e', 24); }
    ell(0, 0, 160, 150, '#e8484c', 10); ell(0, 0, 124, 116, '#fff6e6', 7); words(time, 0, 4, 72, INK);
    if (ringing) for (const d of [-1, 1]) for (let i = 0; i < 3; i++) limb([[d * (215 + i * 8), -140 + i * 80], [d * (265 + i * 8), -170 + i * 90]], '#ffe45e', 12);
  }, ringing ? Math.sin(f * 2) * .12 : 0);
}
