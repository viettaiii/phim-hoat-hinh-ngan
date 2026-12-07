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
