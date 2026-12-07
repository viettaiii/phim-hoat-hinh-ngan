// Shared costumes and props for every chapter of video 14.
// ---------- costumes ----------
HATS.wig = () => { ctx.beginPath(); ctx.ellipse(0, -62, 134, 96, 0, Math.PI, TAU); ctx.closePath(); paint('#f4f1ea', 7); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) ell(d * (132 + i * 4), -44 + i * 48, 34, 30, '#f4f1ea', 6); };
HATS.crown = () => { HATS.wig(); poly([[-95, -132], [-110, -235], [-52, -185], [0, -250], [52, -185], [110, -235], [95, -132]], '#ffd24a', 8); for (const x of [-55, 0, 55]) ell(x, -158, 13, 13, '#e8484c', 5); };
HATS.tricorn = col => { poly([[-175, -80], [-60, -190], [60, -190], [175, -80], [0, -112]], col, 8); ell(0, -135, 22, 22, '#ffd24a', 5); };
HATS.bare = () => HATS.hair();
Object.assign(LOOK, {
  emperor: { shirt: '#ffffff', cloth: '#b9303f', hat: () => HATS.crown() },
  dutch: { shirt: '#e8872e', cloth: '#33405c', hat: () => HATS.tricorn('#33405c'), face: () => moustache() },
  dsailor: { shirt: '#e8872e', cloth: '#33405c', hat: () => HATS.band() },
  captain: { shirt: '#b9303f', cloth: '#2f2430', hat: () => HATS.tricorn('#2f2430'), face: () => moustache() },
  sailor: { shirt: '#f4f1ea', cloth: '#3f74b5', hat: () => HATS.band() },
  merchant: { shirt: '#4c9a72', cloth: '#6d4226', hat: () => HATS.straw() },
  french: { shirt: '#3b5f9c', cloth: '#f4f1ea', hat: () => HATS.wig() },
  baker: { shirt: '#f4f1ea', cloth: '#b9303f', hat: () => HATS.envoy(), face: () => moustache() },
});

// ---------- props ----------
function sign(x, y, s, lines, size = 80, o = {}) {
  ctx.save(); ctx.font = `900 ${size}px Arial`;
  const w = Math.max(...lines.map(t => ctx.measureText(t).width)) + 100; ctx.restore();
  card(x, y, s, lines, { w, size, ...o });
}
const big = (t, x, y, s, size, color = '#ffe45e', rot = 0) => { if (s > 0) at(x, y, s, () => { if (t === '...') for (const i of [-1, 0, 1]) ell(i * size * .36, 0, size * .11, size * .11, color, size * .06); else words(t, 0, 0, size, color, size * .2); }, rot); };
function pot(x, y, s, f, { hole = false, tilt = 0 } = {}) {
  at(x, y, s, () => {
    for (let i = 0; i < 4; i++) { const q = ((f + i * 11) % 44) / 44; ctx.save(); ctx.globalAlpha = (1 - q) * .8; ell(-75 + i * 50 + Math.sin(q * 7 + i) * 20, -230 - q * 210, 22 + q * 34, 20 + q * 28, '#fff', 0); ctx.restore(); }
    for (const d of [-1, 1]) ell(d * 178, -140, 34, 24, '#4d535e', 7);
    ctx.beginPath(); ctx.moveTo(-170, -180); ctx.bezierCurveTo(-190, 40, 190, 40, 170, -180); ctx.closePath(); paint('#6c7482', 9);
    ell(0, -180, 175, 40, '#4d535e', 9); ell(0, -178, 140, 26, '#e8a13c', 6);
    for (const [dx, dy] of [[-60, -180], [30, -170], [80, -184]]) ell(dx, dy, 16, 9, '#7fc45a', 4);
    if (hole) { star(30, -80, 62, '#2f2430', 7); ctx.beginPath(); ctx.moveTo(30, -70); ctx.bezierCurveTo(90, -20, 130, 60, 150, 130 + Math.sin(f * .6) * 14); ctx.lineWidth = 40; ctx.strokeStyle = '#e8a13c'; ctx.stroke(); }
  }, tilt);
}
function splash(x, y, p, f, n = 40) {
  if (p <= 0) return;
  for (let i = 0; i < n; i++) { const a = -Math.PI * (.05 + .9 * rnd(i)), v = 380 + rnd(i + 5) * 560, t = p * 1.4;
    const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 520 * t * t;
    if (i % 7 === 0) ell(px, py, 30, 18, '#7fc45a', 5, t * 5); else ell(px, py, 14 + rnd(i + 9) * 22, 18 + rnd(i + 2) * 20, '#e8a13c', 5, t * 3); }
}
const ball = (x, y, r = 44) => { ell(x, y, r, r, '#2f2430', 8); ell(x - r * .3, y - r * .3, r * .25, r * .2, '#8a909c', 0); };
function cannon(x, y, s, dir = 1) { at(x, y, s, () => { limb([[-60, -80], [130, -105]], '#4d535e', 80); ell(132, -105, 18, 46, '#2f2430', 7); ell(-30, -40, 52, 52, '#8a5233', 8); ell(-30, -40, 12, 12, '#2f2430', 0); }, 0, dir); }
function lock(x, y, s, rot = 0, rust = false) { at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, -90, 85, Math.PI, 0); ctx.lineTo(85, -20); ctx.moveTo(-85, -90); ctx.lineTo(-85, -20); ctx.lineWidth = 56; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 36; ctx.strokeStyle = '#c3c9d6'; ctx.stroke(); box(-140, -50, 280, 220, 34, rust ? '#b5773a' : '#ffd24a', 10); ell(0, 30, 30, 30, INK, 0); box(-13, 40, 26, 66, 8, INK, 0); if (rust) for (let i = 0; i < 9; i++) ell(-110 + rnd(i) * 220, -30 + rnd(i + 3) * 180, 10, 8, '#7a4a2c', 0); }, rot); }
function coin(x, y, s) { at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); }); }
function moneybag(x, y, s) { at(x, y, s, () => { ell(0, -90, 110, 105, '#c9a06a', 8); poly([[-50, -180], [-70, -250], [0, -222], [70, -250], [50, -180]], '#c9a06a', 8); limb([[-55, -186], [55, -186]], '#8a5233', 18); words('$', 0, -85, 100, INK); }); }
function jackFlag(x, y, s, f, kind = 'austria') { at(x, y, s, () => { limb([[0, 0], [0, -260]], '#6d4226', 14); ctx.save(); ctx.translate(6, -255); ctx.transform(1, Math.sin(f * .18) * .07, 0, 1, 0, 0);
  if (kind === 'austria') { box(0, 0, 190, 120, 4, '#ffd24a', 7); ell(95, 62, 26, 34, '#2f2430', 0); for (const d of [-1, 1]) poly([[95 + d * 15, 50], [95 + d * 72, 26], [95 + d * 55, 76]], '#2f2430', 0); }
  else if (kind === 'white') box(0, 0, 200, 130, 4, '#ffffff', 7);
  else if (kind === 'france') { box(0, 0, 195, 126, 4, '#ffffff', 7); ctx.fillStyle = '#3b5f9c'; ctx.fillRect(4, 4, 62, 118); ctx.fillStyle = '#e8484c'; ctx.fillRect(129, 4, 62, 118); }
  else { box(0, 0, 190, 126, 4, '#ffffff', 7); ctx.fillStyle = '#e8484c'; ctx.fillRect(4, 4, 182, 40); ctx.fillStyle = '#3b5f9c'; ctx.fillRect(4, 84, 182, 38); }
  ctx.restore(); }); }
// A ship on the water; crew is drawn between mast and hull.
function ship(x, y, s, f, { flagKind = 'austria', sail = '#fff6e6', hull = '#a8663c', dir = 1, crew = null } = {}) {
  at(x, y, s, () => {
    limb([[0, -60], [0, -520]], '#6d4226', 22);
    ctx.beginPath(); ctx.moveTo(-150, -480); ctx.quadraticCurveTo(30 + Math.sin(f * .09) * 20, -440, 150, -480); ctx.lineTo(135, -270); ctx.quadraticCurveTo(20 + Math.sin(f * .09) * 24, -215, -135, -270); ctx.closePath(); paint(sail, 9);
    jackFlag(0, -430, .75, f, flagKind);
    if (crew) crew();
    boat(0, 0, 1, { f, hull });
  }, Math.sin(f * .07 + x) * .015, dir);
}
function sea(cam, f, level, light = 'day', draw = () => {}) {
  view(cam, .25, () => sky(light, f));
  view(cam, .55, () => hills(level - 60, light === 'gold'));
  view(cam, 1, () => { box(-700, level - 70, 2500, 2400, 0, '#62aec0', 0); draw(); river(level + 40, f, .82); });
}
// Bird's-eye map: the river runs from the city (top) to the sea (bottom).
function map(cam, f) {
  view(cam, 1, () => {
    box(-700, -700, 2500, 3300, 0, '#9fce74', 0);
    ctx.beginPath(); ctx.moveTo(-700, 1420); ctx.quadraticCurveTo(540, 1250, 1800, 1420); ctx.lineTo(1800, 2600); ctx.lineTo(-700, 2600); ctx.closePath(); paint('#62aec0', 9);
    ctx.beginPath(); ctx.moveTo(430, -100); ctx.bezierCurveTo(300, 380, 820, 700, 540, 1370); ctx.lineWidth = 190; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 172; ctx.strokeStyle = '#62aec0'; ctx.stroke();
    for (let i = 0; i < 22; i++) { const x = 60 + rnd(i) * 960, y = 300 + rnd(i + 8) * 900; if (Math.abs(x - 540) > 280) canopy && ell(x, y + Math.sin(f * .08 + i) * 4, 34, 30, '#5fa564', 6); }
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 9;
    for (let i = 0; i < 18; i++) { const x = rnd(i + 20) * 1100 + Math.sin(f * .06 + i) * 30, y = 1480 + rnd(i) * 360; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const q = ((f * .008) + i / 6) % 1, u = 1 - q; const px = u*u*u*430 + 3*u*u*q*300 + 3*u*q*q*820 + q*q*q*540, py = u*u*u*-100 + 3*u*u*q*380 + 3*u*q*q*700 + q*q*q*1370; ctx.beginPath(); ctx.moveTo(px - 24, py - 16); ctx.lineTo(px, py); ctx.lineTo(px + 24, py - 16); ctx.stroke(); }
  });
}
function city(x, y, s, label, grey = false) { at(x, y, s, () => { for (let i = 0; i < 4; i++) { const h = [170, 230, 190, 150][i], c = grey ? '#b9b5bd' : ['#e8a15a', '#d9604f', '#e9c46a', '#7fa8c9'][i]; box(-230 + i * 118, -h, 112, h, 6, c, 7); poly([[-236 + i * 118, -h], [-174 + i * 118, -h - 80], [-112 + i * 118, -h]], grey ? '#8a8794' : '#8a3b34', 7); box(-196 + i * 118, -h + 40, 44, 52, 4, grey ? '#5d5a66' : '#fff1a6', 5); } if (label) sign(0, 80, 1, [label], 66); }); }
const P = (x, y, s, kind, o = {}) => person(x, y, s, { kind, ...o });
const sunburst = (f, a = '#f6b04a', b = '#f9c66a') => { box(-100, -100, 1300, 2100, 0, a, 0); for (let i = 0; i < 14; i++) { const t = i / 14 * TAU + f * .006; poly([[540, 900], [540 + Math.cos(t) * 1900, 900 + Math.sin(t) * 1900], [540 + Math.cos(t + .22) * 1900, 900 + Math.sin(t + .22) * 1900]], b, 0); } };
const zoom = (f, a, b, from = 1.0, to = 1.1, x = 540, y = 960) => ({ x, y, z: lerp(from, to, prog(f, a, b)), r: 0 });
const cross = (f, from, x, y, r = 220) => { const k = pop(f, from, 6); if (k > 0) at(x, y, k, () => { limb([[-r, -r], [r, r]], '#e8484c', r * .3); limb([[r, -r], [-r, r]], '#e8484c', r * .3); }); };
const RED = { fill: '#e8484c', color: '#fff' }, GREEN = { fill: '#c9f0c0' }, BLUE = { fill: '#cfeaff' };
function chapterCard(f, from, n, place, placeAt, icon, a = '#7d6bb0', b = '#8f7fc0') {
  sunburst(f, a, b); sign(540, 440, pop(f, from + 2), ['CHUYỆN ' + n], 140);
  at(540, 1000 + Math.sin(f * .07) * 10, pop(f, from + 12), icon);
  if (f >= placeAt) sign(540, 1370, pop(f, placeAt), [place], 66);
}
// A sheet of paper with writing lines.
function paper(x, y, s, title, f = 0, from = 0, rot = 0) {
  if (s <= 0) return;
  at(x, y, s, () => { box(-220, -280, 440, 560, 18, '#fff6e6', 11); if (title) words(title, 0, -200, 64, INK); for (let i = 0; i < 6; i++) limb([[-160, -100 + i * 60], [-160 + 320 * prog(f, from + i * 5, from + 12 + i * 5), -100 + i * 60]], '#8a909c', 12); }, rot);
}
// 15: survive the Titanic. Frames locked to work/phrases.json.
Object.assign(LOOK, {
  sleeper: { shirt: '#8fb0d4', cloth: '#5c78ac', hat: () => HATS.hair() },
  you: { shirt: '#c23b3f', cloth: '#33405c', hat: () => HATS.cap('#2f7a55') },
  gent: { shirt: '#4a3a5c', cloth: '#2f2430', hat: () => HATS.envoy(), face: () => moustache() },
  lady: { shirt: '#c06a8a', cloth: '#6d4226', hat: () => HATS.straw() },
  officer: { shirt: '#2f3f5c', cloth: '#2f3f5c', hat: () => HATS.cap('#2f3f5c'), face: () => moustache() },
});
function night(f, h = 1920) { box(-700, -700, 2500, 700 + h, 0, '#1f2a4d', 0); for (let i = 0; i < 70; i++) ell(rnd(i) * 1080, rnd(i + 9) * 1100, 3 + rnd(i + 2) * 4 * (.7 + .3 * Math.sin(f * .1 + i)), 3 + rnd(i + 2) * 3, '#fff6e6', 0); }
function ocean(y, f, col = '#24527a') { ctx.beginPath(); ctx.moveTo(-600, 2500); for (let x = -600; x <= 1700; x += 40) ctx.lineTo(x, y + Math.sin(x * .015 + f * .12) * 12); ctx.lineTo(1700, 2500); ctx.closePath(); paint(col, 8); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 7; for (let i = 0; i < 16; i++) { const x = ((rnd(i) * 1500 + f * 3) % 1500) - 200, yy = y + 50 + rnd(i + 4) * 420; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + 70, yy); ctx.stroke(); } }
function titanic(x, y, s, f, tilt = 0) { at(x, y, s, () => { for (let i = 0; i < 4; i++) { box(-200 + i * 120, -330, 66, 150, 10, '#e8a13c', 8); box(-200 + i * 120, -330, 66, 36, 8, '#2f2430', 6); } box(-300, -200, 560, 80, 12, '#f4f1ea', 8); poly([[-460, -130], [450, -130], [380, 40], [-420, 40]], '#2f2430', 9); poly([[-428, -5], [400, -5], [380, 40], [-420, 40]], '#b9303f', 7); for (let i = 0; i < 17; i++) ell(-380 + i * 46, -70, 9, 9, '#fff1a6', 0); for (let i = 0; i < 11; i++) box(-270 + i * 48, -178, 24, 30, 4, '#fff1a6', 4); }, tilt); }
function iceberg(x, y, s) { at(x, y, s, () => { poly([[-230, 40], [-150, -190], [-80, -130], [0, -320], [80, -150], [150, -200], [240, 40]], '#dff2fb', 9); poly([[0, -320], [30, -120], [80, -150]], '#b5dcee', 5); }); }
function cabin(cam, f, water = 0) { view(cam, .8, () => { box(-600, -600, 2300, 1900, 0, '#c9a06a', 0); for (let i = 0; i < 14; i++) limb([[-200 + i * 120, -100], [-200 + i * 120, 1300]], '#b58a56', 8); ell(780, 680, 150, 150, '#ffd24a', 10); ell(780, 680, 115, 115, '#1f2a4d', 8); for (let i = 0; i < 6; i++) ell(720 + rnd(i) * 120, 620 + rnd(i + 4) * 110, 5, 5, '#fff', 0); limb([[250, -100], [250 + Math.sin(f * .08) * 40, 430]], '#6d4226', 8); ell(250 + Math.sin(f * .08) * 40, 460, 44, 38, '#fff1a6', 8); }); view(cam, 1, () => box(-600, 1300, 2300, 1400, 0, '#7a4a2c', 9)); }
function bed(x, y) { box(x - 380, y - 330, 50, 360, 16, '#6d4226', 9); box(x - 340, y - 130, 700, 110, 20, '#f4f1ea', 9); box(x - 340, y - 30, 700, 50, 10, '#6d4226', 8); box(x - 320, y - 200, 190, 90, 44, '#fff', 8); }
const blanket = (x, y) => box(x - 120, y - 150, 480, 160, 50, '#b9303f', 9);
function lifeboat(x, y, s, f, n = 0) { at(x, y, s, () => { const kinds = ['lady', 'gent', 'lady', 'gent']; for (let i = 0; i < n; i++) P(-200 + i * 135, -20, .36, kinds[i % 4], { expr: 'shock', arms: 'hang', noLegs: true, f, seed: i }); boat(0, 0, 1, { f, hull: '#f4f1ea' }); }); }
// Two big choice buttons.
function button(f, from, y, letter, label, col, sel = false, off = false) { const k = pop(f, from); if (k <= 0) return; ctx.save(); if (off) ctx.globalAlpha = .35; at(540, y, k * (sel ? 1.08 + Math.sin(f * .5) * .02 : 1), () => { box(-460, -105, 920, 210, 50, col, 12); ell(-340, 0, 78, 78, '#fff6e6', 9); words(letter, -340, 6, 100, INK); words(label, 90, 4, 68, '#ffffff', 14); }); ctx.restore(); }
const A = '#e8484c', B = '#3f74b5';
const deck = (cam, f) => { view(cam, .3, () => night(f)); view(cam, .6, () => { for (const x of [150, 560]) { box(x - 75, 620, 150, 480, 20, '#e8a13c', 10); box(x - 75, 620, 150, 90, 14, '#2f2430', 8); } box(-300, 1000, 1700, 200, 10, '#f4f1ea', 9); }); view(cam, 1, () => { box(-600, 1330, 2300, 1400, 0, '#a8845c', 9); for (let i = 1; i < 7; i++) limb([[-300, 1330 + i * 80], [1400, 1330 + i * 80]], '#8a6a44', 6); }); };

function carpathia(x, y, s) { at(x, y, s, () => { box(-60, -300, 80, 170, 10, '#b9303f', 8); box(-60, -300, 80, 40, 8, '#2f2430', 6); box(-220, -150, 380, 70, 10, '#f4f1ea', 8); poly([[-360, -85], [360, -85], [300, 40], [-320, 40]], '#2f2430', 9); poly([[-338, 0], [318, 0], [300, 40], [-320, 40]], '#b9303f', 7); for (let i = 0; i < 12; i++) ell(-290 + i * 52, -40, 9, 9, '#fff1a6', 0); for (const m of [-260, 220]) limb([[m, -90], [m, -330]], '#6d4226', 12); }); }
const empty = (x, y, s) => at(x, y, s, () => { for (const d of [-170, 170]) { limb([[d + 30, 0], [d + 20, -420], [d - 40, -460]], '#8a909c', 24); limb([[d - 40, -460], [d - 40, -240 + Math.sin(d) * 30]], '#4d535e', 8); } });
// Small rowing boat with you in the first seat and empty benches.
function myBoat(x, y, s, f, expr = 'shock', arms = 'hang') { at(x, y, s, () => { P(-170, -20, .5, 'you', { expr, arms, noLegs: true, f, seed: 2, tilt: Math.sin(f * 1.3) * .03 }); P(0, -20, .42, 'lady', { expr: 'sad', arms: 'hang', noLegs: true, f, seed: 6 }); for (const bx of [130, 230]) box(bx - 35, -105, 70, 22, 8, '#8a5233', 6); boat(0, 0, 1, { f, hull: '#f4f1ea' }); }); }

film([
  // recap
  [0, f => { const cam = zoom(f, 0, 112, 1.1, 1.0); view(cam, .3, () => night(f)); view(cam, 1, () => { titanic(540, 1420, .55, f, -.18); ocean(1430, f, '#1d4468'); sign(540, 420, pop(f, 2), ['TITANIC · PHẦN 2'], 84); button(f, 40, 760, 'A', 'LÊN THUYỀN', B); button(f, 66, 1030, 'B', 'VỀ LẤY TIỀN', A); }); }],
  [113, f => { sunburst(f, '#f6b04a', '#f9c66a'); big('ĐÁP ÁN ĐÂY!', 540, 760, pop(f, 114, 7), 130); P(540, 1450, 1.0, 'you', { expr: 'shock', arms: 'cheek', f, seed: 2 }); }],
  // chose money
  [143, f => { sunburst(f * .4, '#8f4f6a', '#a05a74'); button(f, 144, 620, 'B', 'VỀ LẤY TIỀN', A, true); P(480, 1450, 1.1, 'you', { expr: 'happy', arms: 'hold', f, seed: 2 }); moneybag(760, 1300, 1.1 * pop(f, 158)); }],
  // crowded stairs, water rising
  [193, f => { const cam = zoom(f, 193, 284, 1.0, 1.15, 540, 1100); shake(cam, f, 235, 22); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { for (let i = 0; i < 7; i++) box(520 + i * 90, 1340 - i * 80, 600, 80, 6, '#8a5233', 8); for (let i = 0; i < 6; i++) P(120 + i * 165 + Math.sin(f * .4 + i) * 20, 1360 + (i % 2) * 90, .6, i % 2 ? 'lady' : 'gent', { expr: 'shock', arms: i % 3 ? 'hold' : 'flail', f, seed: i }); P(300, 1520, .6, 'you', { expr: 'strain', arms: 'flail', f, seed: 2 }); if (f >= 235) { ctx.save(); ctx.globalAlpha = .8; ocean(lerp(1660, 1330, easeOut(prog(f, 235, 275))), f, '#3f93a6'); ctx.restore(); } sign(540, 620, pop(f, 198), [f < 235 ? 'HÀNH LANG CHẬT KÍN' : 'NƯỚC DÂNG!'], 74, f < 235 ? {} : RED); }); }],
  // boats are gone
  [285, f => { const cam = zoom(f, 285, 388, 1.0, 1.1); cam.r = .05 * prog(f, 285, 320); deck(cam, f); view(cam, 1, () => { empty(760, 1340, 1.0); P(330, 1450, .95, 'you', { expr: f < 340 ? 'happy' : 'shock', arms: f < 340 ? 'hold' : 'cheek', walk: f < 320 ? f * .45 : null, f, seed: 2 }); moneybag(500, 1360, .6); if (f >= 340) sign(540, 520, pop(f, 342), ['THUYỀN ĐI GẦN HẾT'], 74, RED); }); }],
  // money does not float
  [389, f => { const cam = zoom(f, 389, 504, 1.0, 1.12, 540, 1100); view(cam, .3, () => night(f)); view(cam, 1, () => { ocean(900, f, '#1d4468'); const y = lerp(880, 1330, prog(f, 423, 495)); moneybag(540 + Math.sin(f * .12) * 30, y, 1.2); ctx.save(); ctx.globalAlpha = .5; ocean(930, f, '#1d4468'); ctx.restore(); for (let i = 0; i < 8; i++) { const q = ((f + i * 9) % 40) / 40; if (f >= 423) ell(500 + i * 14 + Math.sin(q * 8 + i) * 20, y - 200 - q * 200, 10 + i % 3 * 5, 10 + i % 3 * 5, '#9fe0ff', 4); } sign(540, 560, pop(f, 394), ['TIỀN VẪN CÒN...'], 80); if (f >= 449) sign(540, 730, pop(f, 449), ['NHƯNG KHÔNG BIẾT NỔI'], 64, RED); }); }],
  // chose the boat
  [504, f => { sunburst(f, '#4c9a72', '#5aab80'); button(f, 505, 620, 'A', 'LÊN THUYỀN', B, true); P(540, 1450, 1.15, 'you', { expr: 'happy', arms: 'thumb', f, seed: 2 }); }],
  // shivering in the dark
  [545, f => { const cam = zoom(f, 545, 601, 1.2, 1.05, 540, 1150); view(cam, .3, () => night(f)); view(cam, 1, () => { myBoat(540 + (f % 2) * 5, 1300, 1.35, f, 'strain', 'cross'); ocean(1330, f, '#1d4468'); big('RUN CẦM CẬP...', 540, 520, pop(f, 548), 100, '#cfeaff'); }); }],
  // 2:20 the ship disappears
  [602, f => { const cam = zoom(f, 602, 714, 1.0, 1.1); view(cam, .3, () => night(f)); view(cam, 1, () => { const q = smooth(prog(f, 620, 700)); titanic(620, 1120 + q * 480, .8, f, -.12 - q * .75); ocean(1150, f, '#1d4468'); myBoat(230, 1390, .55, f); sign(540, 440, pop(f, 604), ['2:20 SÁNG'], 120); if (f >= 692) big('BIẾN MẤT.', 540, 700, pop(f, 692), 130, '#cfeaff'); }); }],
  // cries for help, still empty seats
  [715, f => { const cam = zoom(f, 715, 818, 1.0, 1.14, 540, 1150); view(cam, .3, () => night(f)); view(cam, 1, () => { ocean(1180, f, '#1d4468'); for (const [x, y, from] of [[220, 620, 718], [840, 760, 735], [330, 900, 750]]) { const k = pop(f, from); if (k > 0) { ctx.save(); ctx.globalAlpha = .55 + .25 * Math.sin(f * .2 + x); big('cứu với!', x, y, k, 72, '#fff6e6'); ctx.restore(); } } myBoat(540, 1360, 1.25, f); ocean(1390, f, '#1d4468'); if (f >= 780) sign(540, 440, pop(f, 782), ['THUYỀN CÒN CHỖ'], 80); }); }],
  // go back or row away
  [819, f => { view({ x: 540, y: 960, z: 1 }, 1, () => { night(f); ocean(1300, f, '#1d4468'); }); button(f, 821, 700, 'A', 'QUAY LẠI', B); button(f, 844, 980, 'B', 'CHÈO ĐI', A); myBoat(540, 1370, .7, f); }],
  // history
  [873, f => { const cam = zoom(f, 873, 965, 1.1, 1.0); view(cam, .3, () => night(f)); view(cam, 1, () => { ocean(900, f, '#1d4468'); for (const [x, y, s, v] of [[240, 1010, .35, -1.4], [800, 1120, .42, 1.6], [420, 1330, .55, -2]]) lifeboat(x + (f - 873) * v, y, s, f, 3); sign(540, 420, pop(f, 878), ['NGOÀI ĐỜI THẬT'], 90); if (f >= 902) sign(540, 600, pop(f, 904), ['PHẦN LỚN KHÔNG QUAY LẠI'], 62, RED); }); }],
  // dawn: Carpathia
  [966, f => { const cam = zoom(f, 966, 1036, 1.15, 1.0); view(cam, .3, () => sky('gold', f)); view(cam, 1, () => { carpathia(lerp(1350, 660, easeOut(prog(f, 975, 1020))), 1140, .9); ocean(1160, f, '#3a6a8c'); myBoat(300, 1440, .75, f, f < 1000 ? 'flat' : 'happy', f < 1000 ? 'hang' : 'up'); ocean(1465, f, '#3a6a8c'); sign(540, 420, pop(f, 970), ['KHOẢNG 4 GIỜ SÁNG'], 74); if (f >= 1000) sign(540, 590, pop(f, 1002), ['TÀU CARPATHIA'], 80, BLUE); }); }],
  // you made it
  [1037, f => { sunburst(f, '#f6b04a', '#f9c66a'); P(540, 1440, 1.25, 'you', { expr: 'happy', arms: 'up', f, seed: 2 }); big('BẠN SỐNG RỒI!', 540, 500, pop(f, 1039, 7), 115); }],
  // remembrance: quiet, no jokes
  [1074, f => { const cam = zoom(f, 1074, 1188, 1.0, 1.08); view(cam, .3, () => night(f)); view(cam, 1, () => { ocean(1180, f, '#162f4d'); for (let i = 0; i < 26; i++) { const x = 60 + rnd(i + 40) * 960, y = 1220 + rnd(i + 70) * 380 + Math.sin(f * .07 + i) * 8, k = prog(f, 1078 + i * 3, 1096 + i * 3); if (k > 0) { ctx.save(); ctx.globalAlpha = k * .35; ell(x, y - 18, 34, 34, '#ffd98a', 0); ctx.globalAlpha = k; ell(x, y, 20, 9, '#f4f1ea', 4); ell(x, y - 22, 8, 15 + Math.sin(f * .4 + i) * 3, '#ffd24a', 0); ctx.restore(); } } big('KHOẢNG 1.500 NGƯỜI', 540, 600, prog(f, 1080, 1100), 84, '#fff0c9'); big('ĐÃ KHÔNG TRỞ VỀ', 540, 760, prog(f, 1110, 1130), 84, '#fff0c9'); }); }],
  // your call
  [1188, f => { const cam = zoom(f, 1188, 1261, 1.0, 1.09); view(cam, 1, () => { night(f); ocean(1300, f, '#162f4d'); big('BẠN CÓ QUAY LẠI?', 540, 480, pop(f, 1190) * (1 + Math.sin(f * .22) * .025), 96); button(f, 1215, 760, 'A', 'QUAY LẠI', B); button(f, 1224, 1030, 'B', 'CHÈO ĐI', A); myBoat(540 + Math.sin(f * .09) * 40, 1370 + Math.sin(f * .17) * 14, .6, f); ocean(1385 + Math.sin(f * .17) * 8, f, '#162f4d'); }); }],
], [113, 193, 285, 504, 602, 966, 1074]);

// Time-left badge for the part of the story that happens on board.
{ const draw = window.renderFrame;
  window.renderFrame = f => { draw(f); const t = f >= 193 && f < 285 ? 'CÒN 1:00' : f >= 285 && f < 504 ? 'CÒN 0:20' : null; if (t) at(540, 215, pop(f, f < 285 ? 193 : 285), () => { box(-190, -62, 380, 124, 62, '#2f2430', 9); words(t, 0, 5, 68, '#ff6a5a'); }); }; }
