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
// Video 13: Trang Quynh, three pranks. Frames locked to work/phrases.json.
HATS.vua = () => { box(-104, -178, 208, 100, 30, '#2f2430', 8); box(-122, -112, 244, 34, 12, '#ffd24a', 7); ell(0, -152, 26, 26, '#ffd24a', 6); for (const d of [-1, 1]) { limb([[d * 100, -140], [d * 168, -176]], '#ffd24a', 20); ell(d * 182, -180, 36, 20, '#ffd24a', 6, -d * .4); } };
Object.assign(LOOK, {
  vua: { shirt: '#e8a81c', cloth: '#8f3b55', hat: () => HATS.vua(), face: () => beard() },
  guard: { shirt: '#b9403f', cloth: '#33405c', hat: () => HATS.helmet('#8a909c') },
  quan2: { shirt: '#8f3b8a', cloth: '#33405c', hat: () => HATS.scholar() },
});
const Q = (x, y, s, o) => P(x, y, s, 'quynh', { seed: 3, ...o });
const SU = (x, y, s, o) => P(x, y, s, 'envoy', { seed: 5, ...o });
const VUA = (x, y, s, o) => P(x, y, s, 'vua', { seed: 2, ...o });
const CHUA = (x, y, s, o) => P(x, y, s, 'lord', { seed: 1, ...o });

// ---------- props ----------
function table(y, x0 = -80, w = 1240) { box(x0, y, w, 70, 20, '#8a3b34', 10); box(x0 + 40, y + 60, w - 80, 800, 10, '#6d2c2a', 10); }
function drum(x, y, s, f, hit) {
  const k = hit >= 0 && f >= hit && f < hit + 10 ? 1 - (f - hit) / 10 : 0;
  at(x, y, s * (1 + k * .12), () => {
    for (const d of [-1, 1]) limb([[d * 90, 70], [d * 150, 190]], '#6d4226', 26);
    box(-150, -100, 300, 200, 60, '#b9403f', 10); ell(0, -100, 150, 52, '#f4ead0', 9);
    for (let i = -2; i <= 2; i++) ell(i * 56, 58, 11, 11, '#ffd24a', 5);
    for (const d of [-1, 1]) limb([[d * 230, -250 + k * 130], [d * 70, -130 + (1 - k) * -20]], '#d9b36a', 20);
  });
  if (k > 0) burst(x, y - 130 * s, 260 * s, 1 - k);
}
function sheet(x, y, w, h) { box(x - w / 2 - 36, y - h / 2 - 10, 36, h + 20, 14, '#8a3b34', 8); box(x + w / 2, y - h / 2 - 10, 36, h + 20, 14, '#8a3b34', 8); box(x - w / 2, y - h / 2, w, h, 6, '#fff6e6', 8); }
// Ten inky worms, p = how far the swipe has gone.
function worms(x, y, w, p, f = 0, wiggle = 0) {
  for (let i = 0; i < 10; i++) {
    const y0 = y - 225 + i * 50, n = Math.max(2, Math.floor(26 * clamp(p * 1.15 - rnd(i) * .15)));
    if (p <= 0) return;
    ctx.beginPath();
    for (let k = 0; k <= n; k++) { const xx = x - w / 2 + 40 + (w - 80) * k / 26, yy = y0 + Math.sin(k * .9 + i * 2 + f * .25 * wiggle) * 13; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.strokeStyle = '#2f2430'; ctx.lineWidth = 20; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke();
    if (p >= 1) { const ex = x + w / 2 - 40, ey = y0 + Math.sin(26 * .9 + i * 2 + f * .25 * wiggle) * 13; ell(ex, ey - 4, 15, 15, '#2f2430', 0); ell(ex + 4, ey - 9, 6, 6, '#fff', 0); }
  }
}
function inkHand(x, y, s, d) { at(x, y, s, () => { limb([[d * 80, 330], [0, 60]], '#3f74b5', 90); ell(0, 20, 88, 80, SKIN, 8); for (let i = -2; i <= 2; i++) { const l = 130 - Math.abs(i) * 18; limb([[i * 34, 0], [i * 46, -l]], SKIN, 30); ell(i * 46, -l, 19, 23, '#2f2430', 0); } }); }
function inkStone(x, y, s) { at(x, y, s, () => { box(-120, -40, 240, 80, 24, '#4d535e', 8); ell(0, -30, 90, 26, '#2f2430', 6); }); }
function brush(x, y, rot) { at(x, y, 1, () => { limb([[0, -190], [0, -30]], '#c9a06a', 20); poly([[-18, -34], [0, 30], [18, -34]], '#2f2430', 6); }, rot); }
function dragonHead(x, y, s, f) {
  at(x, y, s, () => {
    for (const d of [-1, 1]) { limb([[d * 40, -80], [d * 90, -170], [d * 150, -175]], '#c9742a', 20); ctx.beginPath(); ctx.moveTo(d * 70, 50); ctx.quadraticCurveTo(d * 200, 40 + Math.sin(f * .2 + d) * 30, d * 230, 150); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke(); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ell(Math.cos(a) * 115, Math.sin(a) * 100, 36, 36, '#ffd24a', 7); }
    ell(0, 0, 112, 100, '#4c9a72', 9); ell(0, 52, 82, 50, '#6cc48a', 7);
    for (const d of [-1, 1]) { ell(d * 46, -24, 28, 30, '#fff', 7); ell(d * 46, -20, 12, 14, INK, 0); ell(d * 28, 40, 9, 12, INK, 0); }
  });
}
function leaf(x, y, s, rot) { at(x, y, s, () => { ell(0, 0, 48, 30, '#5e9c4a', 6); poly([[-44, 0], [44, 0]], null, 4, true); }, rot); }
function sweat(x, y, f, seed) { const q = ((f + seed * 13) % 26) / 26; at(x, y + q * 90, 1 - q * .4, () => { ctx.beginPath(); ctx.moveTo(0, -30); ctx.bezierCurveTo(26, 10, 14, 26, 0, 26); ctx.bezierCurveTo(-14, 26, -26, 10, 0, -30); paint('#8fd0e8', 5); }); }
function collar(x, y, s) { at(x, y, s, () => { for (let i = -4; i <= 4; i++) ell(i * 22, -205 + (16 - i * i) * 2.6, 15, 13, '#ffd24a', 5); ell(0, -140, 22, 22, '#ffd24a', 6); }); }
const KING_CAT = (x, y, s, o) => { cat(x, y, s, { col: 2, goggles: false, seed: 6, ...o }); collar(x, y, s); };
const POOR_CAT = (x, y, s, o) => cat(x, y, s, { col: 2, goggles: false, seed: 6, ...o });
// kind: 'fish' | 'rice'
function feed(x, y, s, kind, eaten = 0) {
  at(x, y, s, () => {
    if (kind === 'fish') { if (eaten < 1) { ell(-20, -80, 84, 34, '#e8903c', 7); poly([[55, -80], [112, -118], [108, -46]], '#e8903c', 7); ell(-68, -88, 8, 8, INK, 0); ell(52, -66, 42, 30, '#c97b34', 7); } }
    else { ell(0, -62, 100, 48 * (1 - eaten * .8), '#fffdf4', 6); for (let i = 0; i < 5; i++) ell(-56 + i * 28, -92 + eaten * 34 + (i % 2) * 14, 26, 14, '#5e9c4a', 5, i); }
    ctx.beginPath(); ctx.moveTo(-122, -60); ctx.bezierCurveTo(-110, 34, 110, 34, 122, -60); ctx.closePath(); paint(kind === 'fish' ? '#ffd24a' : '#c9a06a', 8);
  });
}
function ruler(x, y, rot, s = 1) { at(x, y, s, () => { box(-20, -330, 40, 340, 10, '#c9955a', 8); for (let i = 1; i < 8; i++) poly([[-18, -i * 40], [4, -i * 40]], null, 5, true); }, rot); }
function night(f) { const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#1d2246'); g.addColorStop(1, '#46508a'); ctx.fillStyle = g; ctx.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 50; i++) ell(rnd(i) * 1080, rnd(i + 9) * 800, 3 + rnd(i + 2) * 4, 3 + rnd(i + 2) * 4, '#fff6e6', 0); ell(850, 330, 100, 100, '#fff1c0', 0); ell(895, 300, 88, 88, '#262c56', 0); }
function house(x, y, s, lit = true) { at(x, y, s, () => { box(-230, -330, 460, 330, 14, '#c98a5a', 9); poly([[-300, -320], [0, -520], [300, -320]], '#8a3b34', 9); box(-70, -210, 140, 210, 10, '#6d4226', 8); for (const d of [-1, 1]) box(d * 150 - 40, -250, 80, 80, 8, lit ? '#fff1a6' : '#4d535e', 7); }); }
function flames(x, y, s, f) { at(x, y, s, () => { for (let i = -3; i <= 3; i++) { const h = 90 + Math.sin(f * .6 + i * 2) * 35; poly([[i * 52 - 34, 0], [i * 52 + Math.sin(f * .4 + i) * 12, -h], [i * 52 + 34, 0]], '#ff8a2a', 7); poly([[i * 52 - 16, 0], [i * 52, -h * .55], [i * 52 + 16, 0]], '#ffe45e', 0); } limb([[-200, 18], [200, 18]], '#6d4226', 34); }); }
function stonePot(x, y, s, f, sprout = false) {
  at(x, y, s, () => {
    for (let i = 0; i < 6; i++) stone(-170 + i * 68, -285 - (i % 2) * 28, .8, i);
    if (sprout) { limb([[0, -330], [-6, -390], [-34, -415]], '#5e9c4a', 14); ell(-52, -420, 34, 18, '#7fc45a', 6, .4); }
    ctx.beginPath(); ctx.moveTo(-250, -280); ctx.bezierCurveTo(-300, 20, 300, 20, 250, -280); ctx.closePath(); paint('#4d535e', 10);
    box(-275, -300, 550, 44, 20, '#6c7482', 9);
    for (let i = 0; i < 6; i++) { const q = ((f + i * 9) % 40) / 40; ctx.save(); ctx.globalAlpha = (1 - q) * .75; ell(-160 + i * 64 + Math.sin(q * 6) * 24, -360 - q * 300, 30 + q * 50, 26 + q * 40, '#fff', 0); ctx.restore(); }
  });
}
function dish(x, y, s, kind) {
  at(x, y, s, () => {
    ell(0, 0, 130, 36, '#eef4ff', 7);
    if (kind === 0) { ell(0, -26, 90, 32, '#e8903c', 7); poly([[80, -26], [130, -58], [128, 6]], '#e8903c', 7); ell(-52, -34, 8, 8, INK, 0); }
    else if (kind === 1) { ell(-8, -42, 70, 50, '#c97b34', 7); limb([[45, -55], [100, -92]], '#fff6e6', 14); }
    else if (kind === 2) { for (let i = 0; i < 6; i++) ell(-60 + (i % 3) * 60, -22 - Math.floor(i / 3) * 40, 32, 28, ['#6cc48a', '#f59ba8', '#ffd24a'][i % 3], 6); }
    else { for (let i = 0; i < 7; i++) ell(-60 + i * 20, -22 - (i % 2) * 20, 28, 18, '#5e9c4a', 5, i); }
  });
}
function pagoda(x, y, s, fall) { at(x, y, s, () => { box(-170, -240, 340, 240, 10, '#c98a5a', 9); box(-50, -150, 100, 150, 40, '#6d4226', 8); for (const [yy, w] of [[-240, 260], [-370, 180]]) { poly([[-w, yy], [-w * .6, yy - 90], [w * .6, yy - 90], [w, yy]], '#8a3b34', 9); } box(-90, -370, 180, 44, 6, '#c98a5a', 8); }, fall); }
function statue(x, y, s, f) { at(x, y, s, () => { ell(0, -10, 140, 34, '#c98a3a', 8); box(-100, -170, 200, 160, 70, '#ffd24a', 9); ell(0, -250, 94, 90, '#ffd24a', 9); at(0, -250, .6, () => face('shock', f, 4)); for (let i = 0; i < 2; i++) sweat(i ? 110 : -110, -300, f, i); }); }
const heading = (f, from, n, title) => { sign(540, 300, pop(f, from), ['CHUYỆN ' + n], 58, BLUE); sign(540, 440, pop(f, from + 4), [title], 76); };
const court = (cam, f, wall) => hall(cam, f, 1330, wall);
const room = (f, a, b, wall, fn, z0 = 1.0, z1 = 1.1, y = 1000) => { const cam = zoom(f, a, b, z0, z1, 540, y); court(cam, f, wall); view(cam, 1, fn); };

film([
  // ================= 1. Painting contest =================
  // Hook: ten inky fingers swipe.
  [0, f => { const cam = zoom(f, 0, 129, 1.12, 1.0, 540, 1000); shake(cam, f, 40, 24); court(cam, f); view(cam, 1, () => { const p = easeOut(prog(f, 4, 48)); sheet(540, 930, 800, 560); worms(540, 930, 800, p, f, f > 60 ? 1 : 0); if (f < 66) for (const d of [0, 1]) inkHand(lerp(200, 900, p) + d * 40, 760 + d * 330, .85, d ? 1 : -1); else { Q(250, 1450, .75, { expr: 'smug', arms: 'thumb', f }); SU(850, 1450, .75, { expr: 'shock', arms: 'cheek', f }); } sign(540, 380, pop(f, -8), ['QUỆT 1 CÁI...'], 96); if (f >= 76) big('THẮNG LUÔN!', 540, 540, pop(f, 76), 112); }); }],
  // Meet Quynh.
  [129, f => { sunburst(f, '#6fb7c9', '#8fcad8'); Q(540, 1440, 1.4, { expr: f < 236 ? 'smug' : 'wink', arms: f < 236 ? 'hold' : 'thumb', f }); sign(540, 380, pop(f, 133), ['TRẠNG QUỲNH'], 110); if (f >= 204) sign(300, 580, pop(f, 206), ['HAY CHỮ'], 66, GREEN); if (f >= 236) sign(760, 580, pop(f, 240), ['HAY ĐÙA'], 66, RED); }],
  // The envoy arrives.
  [322, f => { const cam = zoom(f, 322, 465, 1.0, 1.14, 540, 1050); outdoors(cam, f, { hz: 1150 }); view(cam, 1, () => { const x = lerp(-200, 540, easeOut(prog(f, 325, 400))); SU(x, 1440, 1.2, { expr: 'smug', arms: f < 407 ? 'hang' : 'cross', walk: f < 400 ? f * .35 : null, tilt: f < 407 ? 0 : -.22, f }); sign(540, 380, pop(f, 366), ['SỨ TÀU SANG CHƠI'], 72); if (f >= 410) big('HỪ!', 820, 640, pop(f, 410), 130, '#fff0c9', .14); }); }],
  // Boasting.
  [465, f => room(f, 465, 622, '#d99a6a', () => { SU(540, 1450, 1.25, { expr: 'happy', arms: f < 585 ? 'thumb' : 'point', f }); brush(790, 1000 + Math.sin(f * .2) * 20, .5); bubble(540, 620, pop(f, 475), 'Vẽ nhanh nhất thiên hạ!', 54); if (f >= 585) big('THI KHÔNG?', 540, 390, pop(f, 587), 112); })],
  // The rules.
  [622, f => { sunburst(f * .5, '#7d6bb0', '#8f7fc0'); sign(540, 330, pop(f, 626), ['LUẬT THI'], 100); drum(540, 900, 1.15, f, f >= 686 ? 686 + Math.floor(clamp((f - 686) / 11, 0, 2)) * 11 : -1); if (f >= 690) big('3 HỒI TRỐNG', 540, 560, pop(f, 690), 100); if (f >= 728) sign(540, 1300, pop(f, 730), ['AI VẼ NHIỀU CON', 'HƠN THÌ THẮNG'], 66); }],
  // Nobody dares, then Quynh.
  [833, f => room(f, 833, 983, '#c9a9d9', () => { const out = f >= 911; for (const [x, k, s] of [[170, 'vinh', 7], [910, 'quan2', 8], [350, 'quan2', 9], [730, 'vinh', 10]]) P(x, 1230, .62, k, { expr: out ? 'shock' : 'sad', arms: out ? 'cheek' : 'hang', f, seed: s, tilt: out ? 0 : Math.sin(f * .15 + s) * .2 }); if (out) Q(540, lerp(1300, 1450, easeOut(prog(f, 911, 935))), lerp(.7, 1.15, easeOut(prog(f, 911, 935))), { expr: 'happy', arms: 'up', f }); if (!out) sign(540, 420, pop(f, 840), ['AI DÁM NHẬN?'], 90); else bubble(540, 520, pop(f, 920), 'Hì hì, để tôi!', 66); })],
  // Drum 1: the envoy works hard.
  [983, f => { if (f < 1030) { sunburst(f * .4, '#b9403f', '#c9504a'); drum(540, 1000, 1.5, f, f < 1006 ? 988 : 1006); big('TÙNG!', 540, 500, pop(f, 988, 5), 170, '#fff0c9', -.08); } else room(f, 1030, 1108, '#d99a6a', () => { const g = Math.sin(f * 1.1) * 30; SU(540, 1230, 1.15, { expr: 'strain', arms: 'hold', noLegs: true, f: f * 2 }); table(1180); sheet(660, 1330, 460, 220); inkStone(250, 1170, .9); brush(250 + g, 1130, .2); brush(660 + g * 3, 1290, -.4); for (let i = 0; i < 4; i++) sweat(380 + i * 110, 640, f, i); if (f >= 1070) big('VẼ LẤY VẼ ĐỂ!', 540, 440, pop(f, 1072), 96); }); }],
  // Quynh chews betel.
  [1108, f => room(f, 1108, 1186, '#8fae9a', () => { Q(540, 1500, 1.5, { expr: 'happy', arms: 'hold', f, tilt: Math.sin(f * .12) * .08 }); leaf(520, 1215 + Math.sin(f * .5) * 8, 1.3, .3); if (f >= 1141) { big('NHAI TRẦU...', 540, 440, pop(f, 1143), 110, '#fff0c9'); for (let i = 0; i < 3; i++) big('chép', 170 + i * 370, 640 - (i % 2) * 70, pop(f, 1148 + i * 7), 56, '#ffe45e', (i - 1) * .2); } })],
  // Drum 2: a dragon head.
  [1186, f => { if (f < 1218) { sunburst(f * .4, '#b9403f', '#c9504a'); drum(540, 1000, 1.5, f, f < 1202 ? 1190 : 1202); big('TÙNG TÙNG!', 540, 500, pop(f, 1190, 5), 130, '#fff0c9', -.08); } else room(f, 1218, 1336, '#d99a6a', () => { sheet(540, 880, 760, 620); dragonHead(540, 880, 1.45 * pop(f, 1230), f); SU(200, 1460, .62, { expr: 'smug', arms: 'point', f }); sign(540, 360, pop(f, 1224), ['ĐẦU RỒNG'], 96); if (f >= 1302) { big('ĐẸP QUÁ!', 700, 1330, pop(f, 1304), 96); burst(540, 880, 520, prog(f, 1302, 1322)); } }); }],
  // Quynh yawns, mandarins sweat.
  [1336, f => room(f, 1336, 1422, '#8fae9a', () => { const yawn = f >= 1381; Q(540, 1500, 1.5, { expr: yawn ? 'shock' : 'happy', arms: yawn ? 'up' : 'hold', f, tilt: yawn ? -.18 : .06 }); if (!yawn) leaf(520, 1215 + Math.sin(f * .5) * 8, 1.3, .3); big(yawn ? 'OÁP...' : 'vẫn nhai...', 540, 430, pop(f, yawn ? 1384 : 1342), yawn ? 150 : 90, '#fff0c9'); })],
  [1422, f => room(f, 1422, 1536, '#a8708a', () => { for (const [x, k, s] of [[240, 'vinh', 7], [840, 'quan2', 8], [540, 'lord', 9]]) { P(x, 1440, .85, k, { expr: 'shock', arms: 'cheek', f, seed: s }); for (let i = 0; i < 2; i++) sweat(x + (i ? 130 : -130), 940, f, s + i); } sign(540, 380, pop(f, 1430), ['TOÁT MỒ HÔI'], 90); if (f >= 1474) big('MẤT MẶT RỒI!', 540, 580, pop(f, 1476), 110, '#ff6a5a', -.06); })],
  // Drum 3: he stands up.
  [1536, f => { if (f < 1576) { sunburst(f * .4, '#b9403f', '#c9504a'); drum(540, 1000, 1.5, f, f < 1550 ? 1541 : f < 1562 ? 1550 : 1562); big('TÙNG × 3!', 540, 500, pop(f, 1541, 5), 140, '#fff0c9', -.08); } else { const cam = camera([540, 1150, 1.35], [540, 960, 1.0], smooth(prog(f, 1576, 1605))); sunburst(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => { Q(540, 1450, 1.3, { expr: 'smug', arms: 'cross', f }); big('ĐẾN LƯỢT!', 540, 460, pop(f, 1584), 120); }); } }],
  // Dips all ten fingers.
  [1612, f => { const cam = zoom(f, 1612, 1727, 1.0, 1.1); court(cam, f, '#d99a6a'); view(cam, 1, () => { if (f < 1672) { const dip = Math.sin(prog(f, 1625, 1665) * Math.PI) * 190; inkStone(540, 1300, 2.6); for (const d of [-1, 1]) inkHand(540 + d * 190, 750 + dip, 1.2, d); sign(540, 330, pop(f, 1620), ['NHÚNG CẢ 10 NGÓN'], 70); } else { const p = easeOut(prog(f, 1675, 1718)); sheet(540, 930, 800, 560); worms(540, 930, 800, p, f); for (const d of [0, 1]) inkHand(lerp(150, 940, p), 760 + d * 330, .85, d ? 1 : -1); big('QUỆT!!!', 540, 420, pop(f, 1678, 6), 160, '#ffe45e', -.08); } }); }],
  // Done: ten animals.
  [1727, f => room(f, 1727, 1809, '#e9b86a', () => { sheet(540, 920, 800, 560); worms(540, 920, 800, 1, f, f >= 1750 ? 1 : 0); big('XONG!', 540, 400, pop(f, 1731, 5), 170); if (f >= 1752) sign(540, 1330, pop(f, 1754), ['10 CON VẬT'], 96, GREEN); confetti(f, 1777, 30); })],
  // What is it?
  [1809, f => room(f, 1809, 1885, '#a8708a', () => { SU(540, 1500, 1.45, { expr: 'shock', arms: 'cheek', f }); bubble(540, 560, pop(f, 1856), 'Con gì đây?!', 76); big('?', 880, 720, pop(f, 1820), 200, '#fff0c9', Math.sin(f * .2) * .15); })],
  // Earthworms.
  [1885, f => { const punch = 1967, cam = zoom(f, 1885, 1995, 1.0, 1.08); shake(cam, f, punch, 28); court(cam, f, '#8fae9a'); view(cam, 1, () => { if (f < punch) { Q(540, 1450, 1.3, { expr: f < 1929 ? 'flat' : 'smug', arms: 'hold', f }); if (f >= 1929) bubble(540, 560, pop(f, 1931), f < 1947 ? 'Thưa...' : '10 con...', 80); } else { sheet(540, 900, 860, 600); worms(540, 900, 860, 1, f, 2); big('GIUN ĐẤT!', 540, 420, pop(f, punch, 5), 150); Q(850, 1470, .65, { expr: 'wink', arms: 'thumb', f }); } }); }],
  // Envoy gives up; not even the king is spared.
  [1995, f => room(f, 1995, 2095, '#d99a6a', () => { SU(300, 1440, 1.0, { expr: 'sad', arms: 'hang', f, tilt: .25 }); Q(790, 1440, 1.0, { expr: 'wink', arms: 'thumb', f }); if (f < 2045) { sign(540, 420, pop(f, 2004), ['SỨ CHỊU THUA'], 90); confetti(f, 2004, 30); } else sign(540, 420, pop(f, 2048), ['MÀ ĐÂU CHỈ SỨ...'], 76); })],
  [2095, f => room(f, 2095, 2178, '#c06a5a', () => { VUA(540, 1450, 1.2, { expr: f < 2137 ? 'happy' : 'shock', arms: f < 2137 ? 'hang' : 'cheek', f }); const x = lerp(1350, 900, easeOut(prog(f, 2137, 2155))); if (f >= 2137) Q(x, 1500, .75, { expr: 'smug', arms: 'cross', f }); big(f < 2137 ? 'CẢ VUA...' : 'CŨNG KHÔNG THA!', 540, 430, pop(f, f < 2137 ? 2108 : 2139), f < 2137 ? 130 : 88); }, 1.0, 1.15)],

  // ================= 2. The king's cat =================
  [2178, f => room(f, 2178, 2370, '#e9b86a', () => { table(1260, 120, 840); KING_CAT(540, 1265, 1.35 * pop(f, 2186), { f, expr: f < 2311 ? 'smug' : 'happy' }); if (f >= 2311) { feed(220, 1280, .85 * pop(f, 2314), 'fish'); feed(870, 1280, .85 * pop(f, 2320), 'fish'); } heading(f, 2182, 2, 'CON MÈO CỦA VUA'); if (f >= 2266 && f < 2311) { burst(540, 1000, 420, prog(f, 2268, 2290)); big('XÍCH VÀNG!', 540, 650, pop(f, 2268), 96); } if (f >= 2330) big('CÁ THỊT MỖI BỮA', 540, 650, pop(f, 2330), 84); })],
  // Quynh wants it.
  [2370, f => room(f, 2370, 2506, '#c9a9d9', () => { Q(290, 1450, 1.05, { expr: f < 2444 ? 'happy' : 'sad', arms: f < 2444 ? 'cheek' : 'cross', f }); table(1330, 600, 420); KING_CAT(800, 1335, .85, { f, expr: 'smug' }); if (f < 2444) { for (let i = 0; i < 3; i++) at(180 + i * 100, 780 - i * 55 + Math.sin(f * .2 + i) * 12, pop(f, 2430 + i * 4), () => { ell(-18, -8, 24, 24, '#f06d85', 6); ell(18, -8, 24, 24, '#f06d85', 6); poly([[-40, 2], [0, 48], [40, 2]], '#f06d85', 6); }); sign(540, 420, pop(f, 2386), ['THÍCH QUÁ!'], 96); } else { sign(540, 420, pop(f, 2448), ['XIN? VUA KHÔNG CHO'], 66); cross(f, 2470, 540, 640, 90); } })],
  // Night: sneaks home.
  [2506, f => { const cam = zoom(f, 2506, 2632, 1.0, 1.1); night(f); view(cam, 1, () => { ground(1200, true); house(840, 1260, .85); const q = prog(f, 2520, 2625), x = lerp(120, 760, q); Q(x, 1430, .95, { expr: 'smug', arms: 'hold', walk: f * .22, f, tilt: -.08 }); POOR_CAT(x + 90, 1240 - Math.abs(Math.sin(f * .22)) * 16, .42, { f, expr: 'shock' }); big('rón rén...', 300, 640, pop(f, 2560), 80, '#fff0c9', -.1); sign(540, 330, pop(f, 2514), ['MỘT ĐÊM TỐI TRỜI'], 72, BLUE); }); }],
  // A special class.
  [2632, f => room(f, 2632, 2808, '#8fae9a', () => { box(220, 560, 640, 320, 20, '#2f5a4a', 12); words('LỚP HỌC', 540, 660, 76, '#fff6e6'); words('SĨ SỐ: 1 MÈO', 540, 790, 62, '#fff6e6'); Q(220, 1440, .95, { expr: 'smug', arms: 'point', f }); table(1360, 580, 440); POOR_CAT(800, 1365, .9 * pop(f, 2757), { f, expr: f < 2757 ? 'smug' : 'shock' }); sign(540, 370, pop(f, 2640), ['LỚP HỌC ĐẶC BIỆT'], 76); })],
  // Two bowls.
  [2808, f => room(f, 2808, 3000, '#d9c08a', () => { POOR_CAT(540, 1090, 1.0, { f, expr: 'shock' }); table(1180); if (f >= 2866) { feed(250, 1210 - (1 - pop(f, 2870)) * 500, 1.2, 'fish'); feed(830, 1210 - (1 - pop(f, 2882)) * 500, 1.2, 'rice'); } if (f >= 2926) sign(260, 1350, pop(f, 2928), ['CÁ THỊT'], 62, GREEN); if (f >= 2958) sign(820, 1350, pop(f, 2960), ['CƠM RAU'], 62); sign(540, 360, pop(f, 2866), ['2 CÁI BÁT'], 96); })],
  // WHACK.
  [3000, f => { const hit = 3070, cam = zoom(f, 3000, 3136, 1.0, 1.1); shake(cam, f, hit, 46, 14); court(cam, f, f >= hit && f < hit + 12 ? '#e8686a' : '#d9c08a'); view(cam, 1, () => { const q = easeOut(prog(f, 3012, 3062)), fled = f >= hit; table(1180); feed(250, 1210, 1.2, 'fish'); feed(830, 1210, 1.2, 'rice'); POOR_CAT(fled ? lerp(330, 760, easeOut(prog(f, hit, hit + 10))) : lerp(640, 330, q), fled ? 880 - Math.sin(prog(f, hit, hit + 30) * Math.PI) * 220 : 1090, .9, { f, expr: fled ? 'shock' : 'hunt', tilt: fled ? .4 : -.15 }); ruler(180, 1170, f < hit ? -.6 : lerp(-.6, 1.45, prog(f, hit, hit + 4)), 1.3); if (fled) { big('CHÁT!', 340, 440, pop(f, hit, 4), 190, '#ffe45e', -.12); burst(420, 1150, 360, prog(f, hit, hit + 16)); } }); }],
  [3136, f => { const cam = zoom(f, 3136, 3195, 1.0, 1.06); court(cam, f, '#d9c08a'); view(cam, 1, () => { const q = prog(f, 3139, 3190), x = lerp(300, 1300, q); POOR_CAT(x, 1380 - Math.abs(Math.sin(f * .5)) * 90, .9, { f: f * 3, expr: 'shock', tilt: .25 }); for (let i = 0; i < 3; i++) dust(x - 160 - i * 110, 1370, 1.4, prog(f, 3142 + i * 8, 3168 + i * 8), i); ell(200, 1370, 62, 24, '#c97b34', 8); big('VỌT!', 540, 520, pop(f, 3142), 150); }); }],
  // Again and again.
  [3195, f => room(f, 3195, 3306, '#b57a6a', () => { const n = Math.floor((f - 3236) / 20), hit = 3236 + Math.max(0, n) * 20, k = f >= 3236 && f - hit < 8; table(1180); feed(300, 1210, 1.2, 'fish'); POOR_CAT(640, 1090 - (k ? 90 : 0), 1.0, { f, expr: k ? 'shock' : 'hunt' }); ruler(130, 1170, k ? 1.4 : -.6, 1.3); if (k) big('CHÁT!', 760, 560 + (n % 3) * 50, 1, 120, '#ffe45e', (n % 2 ? .15 : -.15)); sign(540, 360, pop(f, 3202), ['LẦN NÀO CŨNG THẾ'], 72); })],
  // Half a month later.
  [3306, f => room(f, 3306, 3443, '#8fae9a', () => { const turn = f >= 3349, eat = prog(f, 3405, 3440); table(1180); feed(250, 1210, 1.2, 'fish'); feed(830, 1210, 1.2, 'rice', eat); POOR_CAT(!turn ? 540 : lerp(540, 700, smooth(prog(f, 3350, 3400))), 1090 + (f >= 3405 ? Math.abs(Math.sin(f * .5)) * 40 : 0), 1.0, { f, expr: f >= 3405 ? 'happy' : 'smug', tilt: turn && f < 3405 ? .35 : 0 }); sign(540, 360, pop(f, 3312), ['NỬA THÁNG SAU'], 90, BLUE); if (turn && f < 3405) big('KHÔNG THÈM!', 400, 580, pop(f, 3352), 90, '#fff0c9'); if (f >= 3405) big('chỉ ăn cơm rau', 540, 580, pop(f, 3407), 80); })],
  // The king searches.
  [3443, f => { const cam = zoom(f, 3443, 3560, 1.0, 1.08); if (f < 3505) { court(cam, f, '#c06a5a'); view(cam, 1, () => { VUA(540, 1450, 1.2, { expr: 'sad', arms: 'cheek', f }); sign(540, 390, pop(f, 3470), ['MẤT MÈO!'], 120, RED); }); } else { outdoors(cam, f, { hz: 1150 }); view(cam, 1, () => { for (let i = 0; i < 3; i++) P(((f - 3505) * 9 + i * 380) % 1300 - 100, 1440, .72, 'guard', { expr: 'strain', arms: 'point', walk: f * .4 + i, f, seed: 12 + i }); sign(540, 390, pop(f, 3510), ['LÙNG KHẮP KINH THÀNH'], 66); }); } }],
  // Found a look-alike.
  [3560, f => { const cam = zoom(f, 3560, 3652, 1.0, 1.14, 540, 1100); court(cam, f, '#d9c08a'); view(cam, 1, () => { table(1240, 480, 560); POOR_CAT(760, 1245, 1.0, { f, expr: 'shock' }); P(250, 1450, .95, 'guard', { expr: 'shock', arms: 'point', f, seed: 12 }); bubble(380, 620, pop(f, 3580), 'Y như đúc!', 72); }); }],
  // Summoned.
  [3652, f => { const cam = zoom(f, 3652, 3768, 1.0, 1.12); shake(cam, f, 3697, 26); court(cam, f, '#c06a5a'); view(cam, 1, () => { VUA(660, 1280, 1.15, { expr: 'strain', arms: f < 3697 ? 'cross' : 'point', noLegs: true, f }); table(1230, 380, 560); Q(190, 1470, .75, { expr: 'flat', arms: 'hold', f }); if (f >= 3697 && f < 3715) big('RẦM!', 660, 1200, pop(f, 3697, 4), 130); if (f >= 3725) bubble(560, 560, pop(f, 3727), 'Mèo của trẫm!', 72); else sign(540, 390, pop(f, 3660), ['VÀO CHẦU'], 96); }); }],
  // Quynh's argument.
  [3768, f => room(f, 3768, 4010, '#d99a6a', () => { Q(540, 1450, 1.15, { expr: f < 3898 ? 'flat' : 'sad', arms: 'hold', f, tilt: Math.sin(f * .08) * .05 }); if (f >= 3812 && f < 3898) { sign(540, 360, pop(f, 3815), ['MÈO CỦA BỆ HẠ'], 70, GREEN); feed(540, 700, 1.3 * pop(f, 3830), 'fish'); } else if (f >= 3898) { sign(540, 360, pop(f, 3900), ['MÈO NHÀ THẦN'], 70); feed(540, 700, 1.3 * pop(f, 3951), 'rice'); } else bubble(540, 600, pop(f, 3775), 'Muôn tâu...', 76); })],
  [4010, f => room(f, 4010, 4105, '#c06a5a', () => { Q(300, 1440, 1.0, { expr: 'smug', arms: 'point', f }); VUA(800, 1440, 1.0, { expr: 'smug', arms: 'cross', f }); bubble(450, 560, pop(f, 4018), 'Xin cho thử!', 76); })],
  // The test.
  [4105, f => room(f, 4105, 4225, '#c9a9d9', () => { for (const [x, k, s] of [[150, 'vinh', 7], [930, 'quan2', 8]]) P(x, 1010, .55, k, { expr: 'shock', arms: 'hang', noLegs: true, f, seed: s }); VUA(540, 940, .72, { expr: 'flat', arms: 'cross', noLegs: true, f }); POOR_CAT(540, 1180, .72, { f, expr: 'shock' }); table(1240); feed(250, 1270 - (1 - pop(f, 4120)) * 600, 1.15, 'fish'); feed(830, 1270 - (1 - pop(f, 4135)) * 600, 1.15, 'rice'); if (f >= 4184) big('NÍN THỞ...', 540, 420, pop(f, 4186), 120, '#fff0c9'); })],
  // Temptation.
  [4225, f => { const memo = 4310, cam = camera([540, 960, 1.0], [540, 1040, 1.25], smooth(prog(f, 4225, 4305))); court(cam, f, f >= memo ? '#7d6bb0' : '#d9c08a'); view(cam, 1, () => { table(1260); feed(250, 1290, 1.15, 'fish'); feed(830, 1290, 1.15, 'rice'); POOR_CAT(430, 1150, 1.05, { f, expr: f < memo ? 'hunt' : 'shock', tilt: -.2 }); if (f >= 4272 && f < memo) { for (let i = 0; i < 3; i++) sweat(330 + i * 80, 900, f * 2, i); big('ực...', 760, 800, pop(f, 4274), 90, '#fff0c9'); } if (f >= memo) { ell(760, 650, 220, 220, '#fff6e6', 10); for (const [x, y, r] of [[620, 860, 34], [575, 925, 20]]) ell(x, y, r, r, '#fff6e6', 7); ruler(760, 800, Math.sin(f * .5) * .5, .85); big('CHÁT!', 760, 520, pop(f, 4330), 76, '#ff6a5a'); } }); }],
  // Eats rice.
  [4365, f => room(f, 4365, 4448, '#8fae9a', () => { const eat = prog(f, 4370, 4440); POOR_CAT(560, 1080 + Math.abs(Math.sin(f * .55)) * 90, 1.25, { f, expr: 'happy' }); table(1240); feed(560, 1290, 1.6, 'rice', eat); big('CƠM RAU!', 540, 420, pop(f, 4378), 140); for (let i = 0; i < 8; i++) { const q = ((f + i * 5) % 20) / 20; ell(560 + (rnd(i) - .5) * 560 * q, 1100 - Math.sin(q * Math.PI) * 240, 10, 15, '#fffdf4', 4, q * 9); } }, 1.0, 1.12)],
  // Quynh takes the cat home.
  [4448, f => { const cry = f >= 4543, cam = cry ? camera([660, 1050, 1.3], [660, 1050, 1.45], prog(f, 4543, 4640)) : zoom(f, 4448, 4543, 1.0, 1.08); court(cam, f, cry ? '#6a7cac' : '#e9b86a'); view(cam, 1, () => { VUA(180, 1440, .8, { expr: 'sad', arms: 'hang', f }); Q(660, 1450, 1.05, { expr: 'wink', arms: 'hold', f }); POOR_CAT(770, 1250, .55, { f, expr: cry ? 'shock' : 'smug' }); if (cry) { for (let i = 0; i < 6; i++) sweat(715 + (i % 2) * 110, 1080 + (i % 3) * 30, f * 2, i); big('hu hu...', 620, 700, pop(f, 4560), 90, '#fff0c9'); } else { sign(540, 390, pop(f, 4456), ['BẾ MÈO VỀ!'], 100); confetti(f, 4456, 36); } }); }],
  // Teaser: the lord has no appetite.
  [4640, f => room(f, 4640, 4845, '#5b6c9c', () => { if (f < 4760) { Q(540, 1450, 1.2, { expr: 'smug', arms: f < 4725 ? 'thumb' : 'point', f }); sign(540, 380, pop(f, 4650), [f < 4725 ? 'XONG VUA ✓' : 'CÒN CHÚA...'], 96, f < 4725 ? GREEN : {}); } else { CHUA(540, 1480, 1.35, { expr: 'sad', arms: 'cheek', f, tilt: .15 }); big(f < 4812 ? 'ĐANG RẤT...' : 'CHÁN ĂN!', 540, 430, pop(f, f < 4812 ? 4765 : 4814), 130, '#fff0c9'); } })],

  // ================= 3. Stone sprouts =================
  [4845, f => room(f, 4845, 4983, '#d99a6a', () => { const no = f >= 4930; CHUA(540, 1230, 1.1, { expr: no ? 'sad' : 'flat', arms: no ? 'cross' : 'cheek', noLegs: true, f, tilt: no ? Math.sin(f * .4) * .2 : .1 }); table(1180); [[180, 1180, 0], [400, 1200, 1], [700, 1195, 2], [910, 1180, 3], [290, 1330, 2], [790, 1340, 0]].forEach(([x, y, k], i) => dish(x, y - (1 - pop(f, 4850 + i * 6)) * 500, .95, k)); heading(f, 4849, 3, 'MÓN MẦM ĐÁ'); if (no) big('NGÁN!', 840, 640, pop(f, 4934), 100); })],
  [4983, f => room(f, 4983, 5100, '#c9a9d9', () => { CHUA(290, 1440, 1.05, { expr: 'sad', arms: 'point', f }); Q(800, 1440, 1.0, { expr: 'flat', arms: 'hold', f }); bubble(470, 580, pop(f, 5047), 'Có gì ngon không?', 62); })],
  // The offer.
  [5100, f => { const cam = zoom(f, 5100, 5270, 1.0, 1.1); shake(cam, f, 5132, 20); court(cam, f, '#8fae9a'); view(cam, 1, () => { Q(300, 1440, 1.1, { expr: 'smug', arms: f < 5132 ? 'hold' : 'point', f }); if (f >= 5132) { at(740, 1000, pop(f, 5134), () => { ell(0, 90, 210, 44, '#ffd24a', 9); stone(0, 0, 2.0, 0); limb([[0, -110], [-10, -180], [-56, -212]], '#5e9c4a', 18); ell(-80, -222, 46, 24, '#7fc45a', 7, .4); }); burst(740, 960, 380, prog(f, 5134, 5156)); sign(540, 380, pop(f, 5136), ['MẦM ĐÁ'], 120); } if (f >= 5172 && f < 5227) big('NHỚ CẢ ĐỜI!', 540, 580, pop(f, 5174), 88); if (f >= 5227) big('...HƠI LÂU', 540, 580, pop(f, 5229), 96, '#fff0c9'); }); }],
  [5270, f => room(f, 5270, 5393, '#e9b86a', () => { CHUA(540, 1450, 1.25, { expr: 'happy', arms: f < 5341 ? 'up' : 'thumb', f }); sign(540, 390, pop(f, 5278), [f < 5341 ? 'NGHE LẠ QUÁ!' : 'MAI TA ĐẾN!'], 96); if (f >= 5307) confetti(f, 5307, 24); })],
  // The pot of stones.
  [5393, f => { const cam = zoom(f, 5393, 5576, 1.0, 1.12, 540, 1100); outdoors(cam, f, { hz: 1150, light: 'day' }); view(cam, 1, () => { if (f < 5457) { house(760, 1260, .9, false); CHUA(lerp(-150, 380, easeOut(prog(f, 5398, 5445))), 1450, 1.0, { expr: 'happy', arms: 'hang', walk: f < 5445 ? f * .35 : null, f }); sign(540, 370, pop(f, 5400), ['SÁNG SỚM'], 90, BLUE); } else { flames(540, 1440, 1.35, f); stonePot(540, 1390, 1.1, f); Q(910, 1450, .65, { expr: 'smug', arms: 'point', f }); if (f >= 5480) sign(540, 370, pop(f, 5482), ['NỒI ĐÁ TO TƯỚNG'], 76); if (f >= 5536) big('PHỪNG PHỪNG!', 540, 560, pop(f, 5538), 88, '#ff8a2a'); } }); }],
  // Waiting: morning, noon.
  [5576, f => { const noon = f >= 5757, cam = zoom(f, noon ? 5757 : 5576, noon ? 5917 : 5757, 1.0, 1.1); outdoors(cam, f, { hz: 1150, light: noon ? 'noon' : 'day' }); view(cam, 1, () => { flames(750, 1420, .85, f); stonePot(750, 1385, .7, f, f >= 5857); CHUA(200, 1440, .8, { expr: f >= 5847 ? 'sad' : 'flat', arms: noon ? 'cheek' : 'cross', f }); Q(500, 1450, .75, { expr: 'smug', arms: 'hold', f }); sign(540, 330, pop(f, noon ? 5762 : 5581), [noon ? 'GIỮA TRƯA' : '1 CANH GIỜ SAU'], 80, BLUE); if (!noon && f >= 5654 && f < 5700) bubble(300, 640, pop(f, 5656), 'Chín chưa?', 68); if (!noon && f >= 5705) bubble(640, 640, pop(f, 5707), 'Đá còn cứng ạ!', 60); if (noon && f >= 5784 && f < 5815) bubble(300, 640, pop(f, 5786), 'Chín chưa?', 68); if (noon && f >= 5847) bubble(620, 640, pop(f, 5849), 'Mầm mới nhú ạ!', 60); }); }],
  // Starving.
  [5917, f => { const cam = zoom(f, 5917, 6135, 1.0, 1.15, 540, 1150); for (let i = 0; i < 4; i++) shake(cam, f, 5930 + i * 16, 20, 8); outdoors(cam, f, { hz: 1150, light: 'gold' }); view(cam, 1, () => { CHUA(540, 1460, 1.35, { expr: f < 5993 ? 'strain' : 'sad', arms: 'hold', f, tilt: .2 + Math.sin(f * .3) * .1 }); if (f < 5993) for (let i = 0; i < 4; i++) big('ỌC ỌC', i % 2 ? 860 : 220, 900 - i * 60, pop(f, 5930 + i * 16), 72, '#ffe45e', i % 2 ? .2 : -.2); else for (let i = 0; i < 4; i++) at(540 + Math.cos(f * .15 + i * 1.57) * 250, 760 + Math.sin(f * .15 + i * 1.57) * 70, 1, () => star(0, 0, 34, '#ffe45e', 5), f * .1); sign(540, 440, pop(f, 5924), ['ĐẾN CHIỀU'], 90, BLUE); if (f >= 6070) bubble(540, 640, pop(f, 6072), 'Ăn tạm cũng được...', 60); }); }],
  // Rice and a jar.
  [6135, f => room(f, 6135, 6280, '#e9b86a', () => { Q(280, 1230, 1.0, { expr: 'happy', arms: 'point', noLegs: true, f }); CHUA(840, 1230, .95, { expr: 'shock', arms: 'up', noLegs: true, f }); table(1220); bowl(350, 1290 - (1 - pop(f, 6150)) * 400, 1.25); if (f >= 6201) jar(730, 1330 - (1 - pop(f, 6203)) * 500, 1.15, 'ĐẠI PHONG', f, 42); sign(540, 380, pop(f, 6142), [f < 6201 ? 'CƠM TRẮNG' : 'LỌ "ĐẠI PHONG"'], 84); })],
  // Delicious.
  [6280, f => { const wow = 6348, cam = zoom(f, 6280, 6466, 1.0, 1.1); shake(cam, f, 6388, 22); court(cam, f); view(cam, 1, () => { const many = f >= 6421; CHUA(430, 1330, 1.35, { expr: f < wow ? 'flat' : 'happy', arms: f >= 6388 && !many ? 'thumb' : 'hold', noLegs: true, f: many ? f * 4 : f, tilt: many ? Math.sin(f * .9) * .09 : 0 }); table(1250); bowl(450, 1340, 1.15, many ? 1 - ((f - 6421) % 12) / 14 : 1); jar(150, 1330, .6, 'ĐP', f, 60); if (f >= wow && f < 6388) { burst(430, 760, 330, prog(f, wow, wow + 18)); big('!', 800, 700, pop(f, wow), 220); } if (f >= 6388 && !many) { big('NGON QUÁ!', 540, 420, pop(f, 6390), 140); confetti(f, 6390, 30); } if (many) { for (let i = 0; i < 5; i++) if (f >= 6423 + i * 7) bowl(900, 1280 - i * 62 - (1 - pop(f, 6423 + i * 7, 6)) * 120, .85, 0); big('LIỀN MẤY BÁT!', 540, 420, pop(f, 6425), 96); } }); }],
  [6466, f => room(f, 6466, 6592, '#c9a9d9', () => { CHUA(300, 1440, 1.1, { expr: 'happy', arms: 'point', f }); Q(820, 1440, .95, { expr: 'smug', arms: 'cross', f }); jar(570, 1440, .8, 'ĐẠI PHONG', f, 42); bubble(500, 540, pop(f, 6497), 'Làm bằng gì thế?', 64); })],
  // The riddle: great wind, pagoda falls, statue worries.
  [6592, f => { const s = f < 6645 ? 0 : f < 6696 ? 1 : 2; const cam = zoom(f, 6592, 6752, 1.0, 1.08); shake(cam, f, 6689, 30); outdoors(cam, f, { hz: 1150, light: 'gold' }); view(cam, 1, () => { if (s < 2) pagoda(620, 1400, 1.1, s === 0 ? Math.sin(f * .6) * .03 : lerp(0, 1.35, Math.pow(prog(f, 6660, 6690), 2))); else statue(540, 1370, 1.5, f); if (s < 2) for (let i = 0; i < 12; i++) { const x = ((rnd(i) * 1400 + f * 34) % 1500) - 200, y = 640 + rnd(i + 3) * 700; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 90, y - 30, x + 200, y); ctx.strokeStyle = '#fff6e6'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke(); } if (s === 1 && f >= 6689) dust(620, 1400, 3, prog(f, 6689, 6696)); sign(540, 350, pop(f, s === 0 ? 6598 : s === 1 ? 6650 : 6701), [['ĐẠI PHONG = GIÓ LỚN', 'GIÓ LỚN → ĐỔ CHÙA', 'ĐỔ CHÙA → TƯỢNG LO'][s]], 66); }); }],
  // Spoonerism reveal.
  [6752, f => { const truth = 6809, cam = zoom(f, 6752, 6872, 1.0, 1.1); shake(cam, f, truth, 30); court(cam, f, f < truth ? '#7d6bb0' : '#e9b86a'); view(cam, 1, () => { if (f < truth) { sign(540, 560, pop(f, 6757), ['TƯỢNG LO'], 130); if (f >= 6777) big('NÓI LÁI...', 540, 860, pop(f, 6779), 110, '#fff0c9', Math.sin(f * .3) * .1); Q(540, 1470, .8, { expr: 'wink', arms: 'point', f }); } else { jar(540, 1420, 1.9, 'TƯƠNG', f, 76); burst(540, 1130, 520, prog(f, truth, truth + 16)); big('LỌ TƯƠNG!', 540, 520, pop(f, truth, 5), 160); } }); }],
  [6872, f => room(f, 6872, 6952, '#a8708a', () => { CHUA(540, 1500, 1.45, { expr: 'shock', arms: 'cheek', f }); if (f >= 6879) big('CHỈ LÀ TƯƠNG?!', 540, 480, pop(f, 6881), 100); })],
  // Moral.
  [6952, f => room(f, 6952, 7105, '#8fae9a', () => { Q(300, 1440, 1.1, { expr: 'happy', arms: 'thumb', f }); CHUA(800, 1440, 1.0, { expr: f < 7012 ? 'shock' : 'happy', arms: 'hang', f }); if (f >= 7012) sign(540, 440, pop(f, 7015), ['BỤNG ĐÓI THÌ', 'GÌ CŨNG NGON!'], 90); else bubble(430, 600, pop(f, 6985), 'Thưa chúa...', 70); })],
  // Ask the audience.
  [7105, f => { sunburst(f, '#f6b04a', '#f9c66a'); sign(540, 360, pop(f, 7108), ['CÚ LỪA NÀO', 'ĐỈNH NHẤT?'], 90); [[220, 'GIUN', () => { sheet(0, -20, 190, 200); at(0, -20, .36, () => worms(0, 0, 520, 1, f, 1)); }], [540, 'MÈO', () => POOR_CAT(0, 100, .45, { f, expr: 'happy' })], [860, 'TƯƠNG', () => jar(0, 100, .6, 'TƯƠNG', f, 62)]].forEach(([x, name, icon], i) => { const k = pop(f, 7112 + i * 7); if (k > 0) at(x, 780, k, () => { box(-145, -190, 290, 400, 34, '#fff6e6', 10); icon(); words(name, 0, 160, 56, INK); }); }); Q(540, 1450, .95, { expr: 'wink', arms: 'up', f }); confetti(f, 7115, 50); }],
], [129, 983, 2178, 3000, 4010, 4845, 5917, 7105]);
