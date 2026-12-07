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
// Chapter 2: the Pastry War. Frames locked to work/phrases.json.
HATS.chef = () => { box(-104, -170, 208, 90, 12, '#ffffff', 8); for (const [x, y, r] of [[-82, -200, 62], [0, -232, 76], [82, -200, 62]]) ell(x, y, r, r * .85, '#ffffff', 8); box(-98, -196, 196, 60, 10, '#ffffff', 0); };
HATS.bicorne = col => { poly([[-190, -70], [-80, -190], [0, -215], [80, -190], [190, -70], [0, -105]], col, 8); ell(0, -150, 24, 24, '#e8484c', 5); };
Object.assign(LOOK, {
  remontel: { shirt: '#ffffff', cloth: '#3b5f9c', hat: () => HATS.chef(), face: () => moustache() },
  mex: { shirt: '#2f7a55', cloth: '#6d2c2a', hat: () => HATS.shako('#2f5a44'), face: () => moustache() },
  mexgov: { shirt: '#6d5b7a', cloth: '#33405c', hat: () => HATS.hair(), face: () => moustache() },
  frsoldier: { shirt: '#3b5f9c', cloth: '#b9303f', hat: () => HATS.shako('#2f3f5c') },
  frboss: { shirt: '#3b5f9c', cloth: '#33405c', hat: () => HATS.bicorne('#2f2430'), face: () => moustache() },
  mum: { shirt: '#c06a8a', cloth: '#6d4226', hat: () => HATS.hair() },
});
function croissant(x, y, s, rot = 0) { at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-90, 30); ctx.quadraticCurveTo(0, -110, 90, 30); ctx.quadraticCurveTo(0, -20, -90, 30); ctx.closePath(); paint('#e29a3f', 7); for (const d of [-34, 0, 34]) limb([[d - 8, -42 + Math.abs(d) * .3], [d + 8, -4]], '#a8662a', 7); }, rot); }
function cake(x, y, s, f = 0) { at(x, y, s, () => { box(-90, -80, 180, 80, 14, '#f59ba8', 7); box(-65, -140, 130, 66, 14, '#fff', 7); ell(0, -160 + Math.sin(f * .2) * 4, 22, 22, '#e8484c', 6); }); }
function mexFlag(x, y, s, f) { at(x, y, s, () => { limb([[0, 0], [0, -330]], '#8a909c', 14); ctx.save(); ctx.translate(8, -320); ctx.transform(1, Math.sin(f * .15) * .06, 0, 1, 0, 0); box(0, 0, 220, 140, 4, '#ffffff', 7); ctx.fillStyle = '#2f7a55'; ctx.fillRect(4, 4, 70, 132); ctx.fillStyle = '#c23b3f'; ctx.fillRect(146, 4, 70, 132); ell(110, 70, 22, 22, '#8a5233', 5); ctx.restore(); }); }
// Front of the bakery with a display counter.
function shop(f, { bread = 6, broken = false, label = 'TIỆM BÁNH' } = {}) {
  box(150, 560, 780, 800, 16, '#f2a7b0', 11); poly([[110, 570], [540, 300], [970, 570]], '#8a3b34', 11);
  for (let i = 0; i < 7; i++) poly([[150 + i * 111.4, 640], [261.4 + i * 111.4, 640], [205 + i * 111.4, 720]], i % 2 ? '#fff' : '#e8484c', 6);
  sign(540, 590, 1, [label], 62);
  box(240, 780, 600, 420, 16, '#fff1a6', 10);
  for (let i = 0; i < bread; i++) { const x = 340 + (i % 3) * 200, y = 920 + Math.floor(i / 3) * 190; ell(x, y + 40, 80, 20, '#fff', 6); if (i % 2) cake(x, y + 40, .6, f + i); else croissant(x, y, .8); }
  limb([[240, 990], [840, 990]], '#a8663c', 20); limb([[240, 1180], [840, 1180]], '#a8663c', 20);
  if (broken) { star(430, 900, 90, '#8fd0e8', 7); star(700, 1090, 70, '#8fd0e8', 7); }
}
const street_ = (cam, f, light = 'day') => { view(cam, .3, () => sky(light, f)); view(cam, .6, () => houses(1300, 1, -200, 7)); view(cam, 1, () => { box(-600, 1300, 2300, 1400, 0, '#c9a06a', 9); }); };
function bakeryRoom(cam, f) { hall(cam, f, 1340, '#f2c79a'); view(cam, 1, () => { box(660, 760, 380, 590, 150, '#a8553c', 10); box(730, 960, 240, 220, 100, '#2f2430', 8); for (let i = 0; i < 5; i++) { const x = 765 + i * 42, h = 70 + Math.sin(f * .5 + i * 2) * 26; poly([[x - 26, 1170], [x, 1170 - h], [x + 26, 1170]], i % 2 ? '#ffd24a' : '#ff8a3a', 5); } }); }

film([
  // ---- hook
  [0, f => { sunburst(f, '#f6b04a', '#f9c66a'); P(540, 1450, 1.35, 'remontel', { expr: f < 103 ? 'happy' : 'smug', arms: f < 103 ? 'cheek' : 'thumb', f, seed: 9 }); croissant(190, 900 + Math.sin(f * .1) * 20, 1.5, -.3); cake(900, 960 + Math.sin(f * .1 + 2) * 20, 1.2, f); if (f < 103) sign(540, 360, pop(f, 2), ['THỢ BÁNH', 'GÂY CHIẾN?'], 100); else { big('ĐƯỢC CHỨ!', 540, 340, pop(f, 103), 160); if (f >= 135) paper(850, 720, .55 * pop(f, 135), 'ĐƠN', f, 140, .15); } }],
  // ---- Mexico
  [196, f => chapterCard(f, 196, 2, 'MEXICO · THẾ KỶ 19', 256, () => { mexFlag(-110, 200, 1.4, f); })],
  // ---- chaos in politics
  [332, f => { const cam = zoom(f, 332, 460, 1.05, 1.15); hall(cam, f, 1340, '#c9a9d9'); view(cam, 1, () => { const turn = Math.floor((f - 332) / 30) % 3; box(380, 740, 320, 560, 50, '#b9303f', 10); const x = 540 + (((f - 332) % 30) < 8 ? (8 - (f - 332) % 30) * 110 : 0); P(x, 1340, 1.0, ['mexgov', 'mex', 'frboss'][turn], { expr: 'smug', arms: 'cross', f, seed: turn + 2 }); if (x > 545) P(540 - (880 - (x - 540)), 1340, .9, ['frboss', 'mexgov', 'mex'][turn], { expr: 'shock', arms: 'flail', f, seed: 5, tilt: -.5 }); sign(540, 390, pop(f, 336), ['CHÍNH TRƯỜNG RỐI REN'], 66); }); }],
  // ---- riots
  [460, f => { const cam = zoom(f, 460, 590, 1.0, 1.1); shake(cam, f, 534, 30); street_(cam, f, 'gold'); view(cam, 1, () => { for (let i = 0; i < 5; i++) { const x = ((f - 460) * (6 + i) + i * 260) % 1300 - 110; P(x, 1400 + (i % 2) * 50, .55, i % 2 ? 'cook' : 'mexgov', { expr: 'strain', arms: 'flail', walk: f * .5 + i, f, seed: i }); } if (f >= 534) { star(300, 1000, 130 * pop(f, 534), '#8fd0e8', 8); star(780, 940, 110 * pop(f, 540), '#8fd0e8', 8); big('XOẢNG!', 540, 700, pop(f, 534), 150, '#fff0c9', -.1); } sign(540, 380, pop(f, 464), ['BẠO LOẠN'], 100, RED); }); }],
  // ---- the shop at Tacubaya
  [592, f => { const cam = zoom(f, 592, 724, 1.15, 1.0); street_(cam, f); view(cam, 1, () => { shop(f); if (f >= 673) P(190, 1440, .7, 'remontel', { expr: 'happy', arms: 'up', f, seed: 9 }); sign(540, 200, pop(f, 596), ['TACUBAYA'], 100); }); }],
  // ---- Remontel
  [725, f => { const cam = zoom(f, 725, 778, 1.0, 1.1); sunburst(f, '#6fb7c9', '#8fcad8'); view(cam, 1, () => { P(540, 1430, 1.5, 'remontel', { expr: 'happy', arms: 'thumb', f, seed: 9 }); sign(540, 340, pop(f, 730), ['ÔNG REMONTEL'], 100); }); }],
  // ---- every morning
  [779, f => { const cam = zoom(f, 779, 905, 1.0, 1.1); bakeryRoom(cam, f); view(cam, 1, () => { const knead = f < 829; P(330, 1390, 1.0, 'remontel', { expr: 'happy', arms: knead ? 'point' : 'thumb', f, seed: 9, tilt: knead ? Math.sin(f * .45) * .08 : 0 }); box(80, 1260, 520, 60, 14, '#a8663c', 9); if (knead) ell(430, 1230, 100 + Math.sin(f * .45) * 25, 55 - Math.sin(f * .45) * 12, '#f4e2b0', 8); else for (let i = 0; i < 3; i++) croissant(180 + i * 160, 1230, .75 * pop(f, 829 + i * 5)); sign(540, 390, pop(f, 782), [f < 829 ? 'NHÀO BỘT' : f < 851 ? 'NƯỚNG BÁNH' : 'YÊN ỔN'], 90); }); }],
  // ---- officers arrive
  [906, f => { const cam = zoom(f, 906, 1000, 1.1, 1.0); street_(cam, f, 'gold'); view(cam, 1, () => { shop(f); for (let i = 0; i < 3; i++) { const x = lerp(1250 + i * 220, 300 + i * 240, easeOut(prog(f, 935 + i * 4, 985 + i * 4))); P(x, 1450, .65, 'mex', { expr: 'smug', arms: 'hold', walk: f < 985 + i * 4 ? f * .45 + i : null, f, seed: i + 3 }); } if (f >= 912) big('CHO ĐẾN MỘT NGÀY...', 540, 200, pop(f, 912), 80, '#fff0c9'); }); }],
  // ---- they ate everything
  [1001, f => { const cam = zoom(f, 1001, 1112, 1.0, 1.12); shake(cam, f, 1046, 34, 14); bakeryRoom(cam, f); view(cam, 1, () => { for (let i = 0; i < 3; i++) P(220 + i * 300, 1400, .75, 'mex', { expr: 'happy', arms: f < 1046 ? 'hold' : i === 1 ? 'up' : 'cheek', f, seed: i + 3, tilt: Math.sin(f * .4 + i) * .08 }); if (f >= 1046) { for (let i = 0; i < 14; i++) { const q = ((f + i * 7) % 34) / 34; croissant(100 + rnd(i) * 880, 700 + q * 600, .6 * (1 - q * .6), q * 6 + i); } big('NHỒM NHOÀM!', 540, 620, pop(f, 1048), 130); } sign(540, 360, pop(f, 1007), ['THEO ÔNG REMONTEL...'], 66); }); }],
  // ---- or forgot to pay
  [1113, f => { const cam = zoom(f, 1113, 1233, 1.12, 1.0); street_(cam, f); view(cam, 1, () => { shop(f, { bread: 2 }); for (let i = 0; i < 3; i++) { const x = 300 + i * 220 + Math.max(0, f - 1160) * 7; P(x, 1450, .65, 'mex', { expr: 'happy', arms: 'hold', walk: f >= 1160 ? f * .35 + i : null, f, seed: i + 3 }); } sign(540, 190, pop(f, 1117), ['CŨNG CÓ LỜI KỂ...'], 66); if (f >= 1200) sign(540, 850, pop(f, 1200), ['QUÊN TRẢ TIỀN'], 90, RED); }); }],
  // ---- empty shelves
  [1234, f => { const cam = zoom(f, 1234, 1370, 1.0, 1.18, 540, 1100); shake(cam, f, 1312, 30); bakeryRoom(cam, f); view(cam, 1, () => { box(60, 700, 480, 460, 20, '#a8663c', 10); for (let i = 0; i < 3; i++) { limb([[80, 830 + i * 150], [520, 830 + i * 150]], '#6d4226', 20); for (let k = 0; k < 4; k++) ell(140 + k * 105, 815 + i * 150, 7, 5, '#c97b34', 0); } P(560, 1480, 1.0, 'remontel', { expr: f < 1312 ? 'shock' : 'strain', arms: f < 1312 ? 'cheek' : 'up', f, seed: 9, tilt: f >= 1312 ? Math.sin(f * .9) * .04 : 0 }); if (f < 1312) sign(540, 520, pop(f, 1244), ['TỦ BÁNH TRỐNG TRƠN'], 66); else { big('TỨC SÔI MÁU!', 540, 520, pop(f, 1312), 120, '#ff6a5a'); for (let i = 0; i < 6; i++) { const q = ((f + i * 9) % 30) / 30; ell(380 + (i % 2) * 360, 900 - q * 240, 30 + q * 44, 24 + q * 34, '#fff', 6); } } }); }],
  // ---- no answer
  [1371, f => { const cam = zoom(f, 1371, 1478, 1.0, 1.1); hall(cam, f, 1340, '#c9a9d9'); view(cam, 1, () => { P(780, 1330, .85, 'mexgov', { expr: 'flat', arms: 'cross', noLegs: true, f, seed: 4 }); box(580, 1260, 440, 240, 14, '#8a5233', 10); P(270, 1450, .9, 'remontel', { expr: f < 1440 ? 'strain' : 'sad', arms: f < 1440 ? 'point' : 'hang', f, seed: 9 }); paper(470, 1150, .32 * pop(f, 1380), 'ĐƠN', f, 1382, -.2); sign(540, 390, pop(f, 1376), ['ĐÒI BỒI THƯỜNG'], 80); if (f >= 1440) big('...', 780, 760, pop(f, 1442), 220, '#fff0c9'); }); }],
  // ---- door to door
  [1479, f => { const cam = zoom(f, 1479, 1558, 1.0, 1.05); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { for (let i = 0; i < 3; i++) { box(90 + i * 320, 760, 260, 560, 20, '#8a5233', 10); ell(310 + i * 320, 1050, 18, 18, '#ffd24a', 5); sign(220 + i * 320, 700, 1, ['PHÒNG ' + (i + 1)], 40); } const x = lerp(220, 860, prog(f, 1500, 1556)); P(x, 1460, .75, 'remontel', { expr: 'strain', arms: 'hold', walk: f * .45, f, seed: 9 }); if (f >= 1520) big('→ → →', 540, 480, pop(f, 1520), 150, '#fff0c9'); if (f < 1520) big('CỘC! CỘC!', 330, 480, pop(f, 1490), 110, '#fff0c9', -.1); }); }],
  // ---- the drawer
  [1559, f => { const cam = zoom(f, 1559, 1635, 1.0, 1.15, 540, 1050); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { box(200, 800, 680, 560, 20, '#a8663c', 11); const open = f < 1600 ? 1 : 1 - easeOut(prog(f, 1600, 1612)); paper(540, 900 + prog(f, 1566, 1598) * 80, .55, 'ĐƠN', f, 1500); box(230, 960 + open * 40, 620, 240, 16, '#8a5233', 10); box(440, 1050 + open * 40, 200, 40, 14, '#ffd24a', 7); if (f >= 1604) { big('ZzZ', 760, 640, pop(f, 1604), 150, '#cfeaff', .1); sign(540, 420, pop(f, 1608), ['NẰM IM'], 100); } }); }],
  // ---- letter to France
  [1636, f => { const cam = zoom(f, 1636, 1708, 1.1, 1.0); sea(cam, f, 1350, 'day', () => { box(-200, 1180, 500, 300, 20, '#c9a06a', 9); }); view(cam, 1, () => { P(170, 1330, .65, 'remontel', { expr: 'strain', arms: 'point', f, seed: 9 }); const q = easeOut(prog(f, 1650, 1700)); at(lerp(260, 860, q), 1000 - Math.sin(q * Math.PI) * 360, 1, () => { box(-110, -75, 220, 150, 12, '#fff6e6', 9); poly([[-110, -75], [0, 15], [110, -75]], null, 8, true); ell(0, 25, 24, 24, '#e8484c', 5); }, Math.sin(f * .2) * .15); jackFlag(940, 1300, 1.0, f, 'france'); sign(540, 300, pop(f, 1642), ['GỬI NƯỚC PHÁP'], 90); }); }],
  // ---- 60,000 pesos
  [1709, f => { sunburst(f, '#4c9a72', '#5aab80'); const n = Math.round(lerp(0, 60000, easeOut(prog(f, 1774, 1800)))); sign(540, 330, pop(f, 1715), ['ÔNG ĐÒI:'], 90); if (f >= 1746) sign(540, 500, pop(f, 1746), ['(theo nhiều nguồn)'], 52); if (f >= 1774) { big(n.toLocaleString('vi-VN'), 540, 720, pop(f, 1774), 220); big('PESO', 540, 920, pop(f, 1780), 130, '#fff0c9'); } for (let i = 0; i < 9; i++) moneybag(110 + i * 108, 1400 - (i % 2) * 90, .62 * pop(f, 1776 + i * 3)); }],
  // ---- shop worth less than 1,000
  [1824, f => { const cam = zoom(f, 1824, 1932, 1.0, 1.08); street_(cam, f); view(cam, 1, () => { at(100, 580, .6, () => shop(f, { bread: 3 })); sign(430, 1320, pop(f, 1840), ['TIỆM: < 1.000'], 62, GREEN); for (let i = 0; i < 12; i++) { const k = pop(f, 1860 + i * 3); if (k > 0) moneybag(850 + (i % 2) * 110, 1430 - Math.floor(i / 2) * 150, .6 * k); } if (f >= 1880) sign(540, 330, pop(f, 1880), ['ĐÒI: 60.000!'], 100, RED); }); }],
  // ---- a whole street of bakeries
  [1933, f => { const cam = zoom(f, 1933, 2044, 1.3, 1.0, 540, 1100); view(cam, .3, () => sky('day', f)); view(cam, 1, () => { box(-600, 1300, 2300, 1400, 0, '#c9a06a', 9); for (let i = 0; i < 4; i++) at(-30 + i * 270, 780, .38 * pop(f, 1950 + i * 10), () => shop(f, { bread: 6, label: 'BÁNH ' + (i + 1) })); P(540, 1520, .65, 'remontel', { expr: 'wink', arms: 'thumb', f, seed: 9 }); sign(540, 420, pop(f, 1972), ['CẢ DÃY PHỐ!'], 110); confetti(f, 1975, 30); }); }],
  // ---- years pass, France remembers
  [2045, f => { if (f < 2108) { sunburst(f, '#5b6c9c', '#6a7cac'); for (let i = 0; i < 18; i++) { const q = ((f + i * 6) % 50) / 50; ell(100 + rnd(i) * 880, 300 + q * 900, 14, 10, '#cfd6e2', 4); } paper(540, 850, 1.1 * pop(f, 2047), 'ĐƠN', f, 2000, -.08); sign(540, 340, pop(f, 2052), ['MẤY NĂM SAU...'], 90); star(760, 1100, 90 * pop(f, 2070), '#e9e4d4', 5); } else { const cam = zoom(f, 2108, 2154, 1.0, 1.25, 540, 1000); hall(cam, f, 1340, '#8fa8d9'); view(cam, 1, () => { P(540, 1550, 1.5, 'frboss', { expr: 'smug', arms: 'cross', f, seed: 6 }); sign(540, 340, pop(f, 2112), ['PHÁP KHÔNG QUÊN'], 80); }); } }],
  // ---- other claims and debts
  [2155, f => { const cam = zoom(f, 2155, 2318, 1.0, 1.08); hall(cam, f, 1340, '#8fa8d9'); view(cam, 1, () => { for (let i = 0; i < 4; i++) { const k = pop(f, 2178 + i * 8); if (k > 0) { P(140 + i * 270, 1420, .55 * k, i % 2 ? 'french' : 'merchant', { expr: 'sad', arms: 'cheek', f, seed: i }); paper(160 + i * 270, 760, .3 * k, 'ĐƠN', f, 2180, (i - 2) * .08); } } sign(540, 380, pop(f, 2162), ['NHIỀU NGƯỜI CŨNG KÊU'], 66); if (f >= 2254) sign(540, 540, pop(f, 2256), ['MEXICO CÒN NỢ TIỀN'], 66, RED); }); }],
  // ---- France adds it all up
  [2319, f => { const cam = zoom(f, 2319, 2452, 1.0, 1.12); hall(cam, f, 1340, '#8fa8d9'); view(cam, 1, () => { P(220, 1430, .9, 'frboss', { expr: 'smug', arms: 'point', f, seed: 6 }); box(500, 1180, 460, 280, 30, '#a8663c', 10); sign(730, 1320, 1, ['HÓA ĐƠN'], 56); for (let i = 0; i < 6; i++) { const from = 2326 + i * 9, q = prog(f, from, from + 22); if (q > 0 && q < 1) paper(lerp(-100, 730, q), 800 - Math.sin(q * Math.PI) * 250 + q * 380, .25, 'ĐƠN', f, 0, q * 5); } const q = prog(f, 2380, 2412); if (q > 0 && q < 1) P(lerp(1150, 730, q), 900 + q * 320 - Math.sin(q * Math.PI) * 300, .4, 'remontel', { expr: 'shock', arms: 'flail', f, seed: 9, tilt: q * 5 }); if (f >= 2420) big('GIÁ:', 730, 900, pop(f, 2420), 170, '#fff0c9'); }); }],
  [2453, f => { const cam = zoom(f, 2453, 2524, 1.0, 1.08); shake(cam, f, 2499, 36); sunburst(f, '#b9403f', '#c9504a'); view(cam, 1, () => { big('600.000', 540, 560, pop(f, 2458), 250); big('PESO', 540, 780, pop(f, 2468), 140, '#fff0c9'); P(540, 1520, 1.0, 'frboss', { expr: 'strain', arms: 'point', f, seed: 6 }); if (f >= 2499) sign(540, 960, pop(f, 2499, 6), ['TRẢ NGAY!'], 120); }); }],
  // ---- Mexico says no
  [2525, f => { const cam = zoom(f, 2525, 2645, 1.0, 1.1); hall(cam, f, 1340, '#7fb59a'); view(cam, 1, () => { mexFlag(130, 1300, 1.2, f); P(560 + Math.sin(f * .6) * 24, 1460, 1.15, 'mexgov', { expr: 'strain', arms: 'cross', f, seed: 4, tilt: Math.sin(f * .6) * .06 }); sign(540, 380, pop(f, 2530), ['KHÔNG TRẢ!'], 120); if (f >= 2570) big('TRÊN TRỜI!', 640, 660, pop(f, 2572), 120, '#fff0c9', .06); }); }],
  // ---- the fleet
  [2646, f => { const cam = zoom(f, 2646, 2716, 1.2, 1.0); shake(cam, f, 2673, 30); sea(cam, f, 1250, 'gold', () => { for (const [x0, x1, y, s] of [[1500, 800, 1300, .6], [1750, 420, 1420, .85], [-400, 150, 1330, .5]]) ship(lerp(x0, x1, easeOut(prog(f, 2656, 2712))), y, s, f, { dir: x0 > 0 ? -1 : 1, flagKind: 'france', hull: '#4d535e', crew: () => cannon(140, -45, .8) }); }); view(cam, 1, () => big('TÀU CHIẾN PHÁP!', 540, 420, pop(f, 2673), 100)); }],
  // ---- blockade
  [2717, f => { const cam = zoom(f, 2717, 2840, 1.0, 1.1); sea(cam, f, 1150, 'day', () => { city(540, 1100, 1.3, null, f >= 2801); box(-300, 1100, 1700, 100, 8, '#a8845c', 8); ship(220, 1380, .6, f, { flagKind: 'france', hull: '#4d535e' }); ship(860, 1380, .6, f, { dir: -1, flagKind: 'france', hull: '#4d535e' }); const x = 540 + Math.sin(f * .05) * 40; ship(x, 1560, .4, f, { flagKind: 'dutch' }); }); view(cam, 1, () => { limb([[40, 1420], [1040, 1420]], '#2f2430', 22); for (let i = 0; i < 12; i++) ell(80 + i * 84, 1420 + Math.sin(f * .1 + i) * 8, 28, 22, '#6c7482', 6); sign(540, 380, pop(f, 2722), ['BAO VÂY CẢNG'], 100, RED); if (f >= 2801) sign(540, 560, pop(f, 2804), ['BUÔN BÁN: 0'], 80); }); }],
  // ---- Veracruz fort
  [2841, f => { const cam = zoom(f, 2841, 3036, 1.0, 1.1); for (let t = 2912; t < 2990; t += 20) shake(cam, f, t, 34, 8); shake(cam, f, 3003, 50, 14); sea(cam, f, 1250, 'gold', () => { const fall = easeOut(prog(f, 3003, 3022)); at(730, 1250, 1, () => { box(-230, -380 + fall * 130, 460, 380 - fall * 130, 12, '#c9b58a', 10); for (let i = 0; i < 4; i++) box(-230 + i * 127, -450 + fall * (200 + i * 30), 80, 80, 8, '#c9b58a', 9); box(-60, -190 + fall * 100, 120, 190 - fall * 100, 50, '#6d4226', 8); }, fall * .05); mexFlag(760, 880 + fall * 300, .8, f); ship(220, 1400, .75, f, { flagKind: 'france', hull: '#4d535e', crew: () => cannon(140, -45, .8) }); }); view(cam, 1, () => { if (f >= 2912 && f < 2998) { const q = ((f - 2912) % 20) / 20; ball(lerp(360, 720, q), 1160 - Math.sin(q * Math.PI) * 330 - q * 160, 34); if (q < .3) burst(360, 1200, 150, q * 3); else if (q > .85) burst(720, 1000, 200, (q - .85) * 6); big('ĐÙNG!', 330, 800, pop(f, 2912), 120, '#ffe45e', -.1); } dust(730, 1200, 4, prog(f, 3003, 3034), 3); sign(540, 330, pop(f, 2848), ['CUỐI NĂM 1838'], 90); if (f >= 2940) sign(540, 500, pop(f, 2942), ['CẢNG VERACRUZ'], 70, BLUE); if (f >= 3004) big('THẤT THỦ!', 540, 700, pop(f, 3004), 150, '#fff0c9'); }); }],
  // ---- Mexico declares war
  [3037, f => { const cam = zoom(f, 3037, 3088, 1.0, 1.18, 540, 1050); hall(cam, f, 1340, '#7fb59a'); view(cam, 1, () => { mexFlag(150, 1300, 1.2, f); P(580, 1500, 1.3, 'mexgov', { expr: 'strain', arms: 'up', f, seed: 4 }); sign(540, 350, pop(f, 3042), ['TUYÊN CHIẾN!'], 120, RED); }); }],
  // ---- vì bánh
  [3089, f => { const cam = zoom(f, 3089, 3315, 1.0, 1.1); hall(cam, f, 1340, '#f2c79a'); view(cam, 1, () => { box(70, 640, 280, 700, 20, '#8a5233', 10); P(330, 1430, .9, 'mum', { expr: f < 3276 ? 'sad' : 'shock', arms: f < 3181 ? 'hold' : f < 3276 ? 'point' : 'cheek', f, seed: 12 }); P(780, 1430, .9, 'mex', { expr: f < 3250 ? 'flat' : 'happy', arms: f < 3276 ? 'hang' : 'thumb', f, seed: 3 }); if (f >= 3092 && f < 3181) sign(540, 370, pop(f, 3094), ['TƯỞNG TƯỢNG...'], 80); if (f >= 3181 && f < 3276) bubble(430, 700, pop(f, 3184), 'Đi đánh vì gì?', 62); if (f >= 3276) { bubble(650, 700, pop(f, 3276), 'Dạ, vì bánh ạ!', 62); croissant(780, 1000, 1.1 * pop(f, 3284), -.2); } }); }],
  // ---- months drag on
  [3316, f => { const cam = zoom(f, 3316, 3490, 1.0, 1.1); sea(cam, f, 1250, 'gold', () => { ship(250, 1340, .65, f, { flagKind: 'france', hull: '#4d535e', crew: () => P(120, -50, .5, 'frboss', { expr: 'sad', arms: 'cheek', f, seed: 6 }) }); box(640, 1140, 600, 260, 12, '#a8845c', 9); P(850, 1150, .7, 'mexgov', { expr: 'sad', arms: f < 3439 ? 'cheek' : 'cross', f, seed: 4 }); }); view(cam, 1, () => { sign(540, 340, pop(f, 3322), ['VÀI THÁNG...'], 100); if (f >= 3378) sign(540, 510, pop(f, 3380), ['CẢNG ĐÓNG'], 70, RED); if (f >= 3406) big('ZzZ...', 540, 780 + Math.sin(f * .1) * 16, pop(f, 3408), 120, '#cfeaff'); }); }],
  // ---- Britain is impatient
  [3491, f => { const cam = zoom(f, 3491, 3612, 1.1, 1.0); sea(cam, f, 1300, 'day', () => ship(660, 1390, .8, f, { dir: -1, flagKind: 'dutch', hull: '#8a4a2c', sail: '#e9dcc3' })); view(cam, 1, () => { box(-100, 1330, 520, 300, 14, '#a8845c', 9); P(210, 1350, .8, 'british', { expr: 'strain', arms: f < 3548 ? 'hold' : 'cheek', f, seed: 7, tilt: f >= 3548 ? Math.sin(f * .7) * .05 : 0 }); flag(60, 1340, .8, 'uk', f); for (let i = 0; i < 3; i++) crate(560 + i * 170, 1300, .7, 'HÀNG'); sign(540, 340, pop(f, 3500), ['NƯỚC ANH'], 100); if (f >= 3552) sign(540, 520, pop(f, 3552), ['HÀNG KẸT HẾT!'], 80, RED); }); }],
  // ---- Britain mediates, peace 1839
  [3613, f => { const cam = zoom(f, 3613, 3822, 1.0, 1.1, 540, 1050); hall(cam, f, 1380); view(cam, 1, () => { P(180, 1330, .8, 'frboss', { expr: f < 3724 ? 'flat' : 'happy', arms: 'cross', noLegs: true, f, seed: 6 }); P(900, 1330, .8, 'mexgov', { expr: f < 3724 ? 'flat' : 'happy', arms: 'cross', noLegs: true, f, seed: 4 }); if (f < 3724) P(540, 1260, .9, 'british', { expr: 'happy', arms: 'up', noLegs: true, f, seed: 7 }); else paper(540, 920, .9 * pop(f, 3726), 'HÒA BÌNH', f, 3740); box(40, 1300, 1000, 70, 20, '#8a3b34', 10); box(90, 1360, 900, 600, 10, '#6d2c2a', 10); if (f < 3724) sign(540, 390, pop(f, 3620), [f < 3676 ? 'ANH LÀM TRUNG GIAN' : 'MỖI BÊN NHỊN MỘT CÂU'], 66); else sign(540, 390, pop(f, 3728), ['THÁNG 3 / 1839'], 90, GREEN); }); }],
  // ---- result: still 600,000
  [3823, f => { sunburst(f, '#4c9a72', '#5aab80'); sign(540, 330, pop(f, 3826), ['MEXICO TRẢ:'], 90); big('600.000', 540, 580, pop(f, 3860), 240); P(260, 1450, .85, 'mexgov', { expr: 'sad', arms: 'point', f, seed: 4 }); P(830, 1450, .85, 'frboss', { expr: 'happy', arms: 'thumb', f, seed: 6 }); for (let i = 0; i < 4; i++) { const q = prog(f, 3865 + i * 12, 3895 + i * 12); if (q > 0) moneybag(lerp(330, 720 + (i % 2) * 110, easeOut(q)), 1180 - Math.sin(q * Math.PI) * 330 - Math.floor(i / 2) * 100, .55); } }],
  // ---- the fleet sails home
  [3932, f => { const cam = zoom(f, 3932, 4032, 1.1, 1.0); sea(cam, f, 1250, 'day', () => { ship(lerp(420, 1000, prog(f, 3932, 4030)), 1360, .8, f, { flagKind: 'france', hull: '#4d535e', crew: () => { P(-150, -55, .45, 'frboss', { expr: 'happy', arms: 'up', f, seed: 6 }); } }); }); view(cam, 1, () => { sign(540, 340, pop(f, 3940), ['TÀU PHÁP VỀ NƯỚC'], 76); if (f >= 3988) paper(300, 760, .55 * pop(f, 3988), 'LỜI HỨA', f, 3990, -.1); }); }],
  // ---- same number
  [4033, f => { sunburst(f * .5, '#5b6c9c', '#6a7cac'); sign(540, 340, pop(f, 4040), ['BAO NHIÊU ĐẠI BÁC...'], 66); cannon(300, 760, 1.3 * pop(f, 4040)); cannon(780, 760, 1.3 * pop(f, 4046), -1); if (f >= 4098) { big('600.000', 540, 1030, pop(f, 4098), 220); big('=', 540, 1200, pop(f, 4104), 130, '#fff0c9'); big('600.000', 540, 1370, pop(f, 4110), 160, '#fff0c9'); } }],
  // ---- the name
  [4164, f => { sunburst(f, '#f6b04a', '#f9c66a'); at(540, 1020, pop(f, 4170), () => { ell(0, 0, 330, 330, '#ffd24a', 12); ell(0, 0, 270, 270, '#fff0c9', 9); cake(0, 140, 1.7, f); }); for (let i = 0; i < 5; i++) { const q = ((f + i * 11) % 44) / 44; ctx.save(); ctx.globalAlpha = (1 - q) * .8; ell(400 + i * 70 + Math.sin(q * 7 + i) * 20, 800 - q * 200, 18 + q * 30, 16 + q * 24, '#fff', 0); ctx.restore(); } if (f >= 4258) { sign(540, 400, pop(f, 4258), ['CHIẾN TRANH', 'BÁNH NGỌT'], 115); confetti(f, 4260, 36); } }],
  // ---- the lesson
  [4298, f => { const cam = zoom(f, 4298, 4396, 1.0, 1.12); street_(cam, f); view(cam, 1, () => { shop(f); P(540, 1500, .9, 'remontel', { expr: 'wink', arms: f < 4347 ? 'cross' : 'point', f, seed: 9 }); if (f < 4347) big('BÀI HỌC?', 540, 220, pop(f, 4304), 120, '#fff0c9'); else sign(540, 220, pop(f, 4347), ['ĂN BÁNH', 'NHỚ TRẢ TIỀN!'], 80, RED); }); }],
  // ---- teaser: the pig
  [4397, f => { const cam = zoom(f, 4397, 4576, 1.2, 1.0, 540, 1150); outdoors(cam, f, { light: 'gold', hz: 1050 }); view(cam, 1, () => { for (let i = 0; i < 8; i++) potato(130 + i * 120, 1420 + (i % 2) * 40, 1.1, i); if (f < 4474) { sign(540, 420, pop(f, 4402), ['CHUYỆN THỨ BA'], 90); if (f >= 4425) big('?', 540, 900 + Math.sin(f * .2) * 20, pop(f, 4425), 420, '#2f2430'); } else { pig(540, 1350, 1.6 * pop(f, 4474), { f, eat: f >= 4534 }); if (f >= 4534) big('KHOAI TÂY!', 540, 420, pop(f, 4534), 130); } }); }],
], [196, 592, 1636, 2646, 3823, 4397]);
