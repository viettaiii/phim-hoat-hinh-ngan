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
// Chapter 3: the Pig War. Frames locked to work/phrases.json.
Object.assign(LOOK, {
  soldier: { shirt: '#b59a5a', cloth: '#6d5a34', hat: () => slouchHat(0, -96, .95) },
  cutlar: { shirt: '#d9534a', cloth: '#3f74b5', hat: () => HATS.straw() },
  griffin: { shirt: '#6d5b7a', cloth: '#4a3a5c', hat: () => HATS.envoy(), face: () => moustache() },
  general: { shirt: '#3b5f9c', cloth: '#2f3f5c', hat: () => HATS.tricorn('#2f3f5c'), face: () => moustache() },
  admiral: { shirt: '#2f3f5c', cloth: '#f4f1ea', hat: () => HATS.tricorn('#2f2430'), face: () => moustache() },
  president: { shirt: '#4a3a5c', cloth: '#2f2430', hat: () => HATS.hair() },
  kaiser: { shirt: '#5b6c4a', cloth: '#2f2430', hat: () => HATS.helmet('#ffd24a'), face: () => moustache() },
});
// Bird's-eye island: radius grows with s.
function island(x, y, s) { at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-330, -60); ctx.bezierCurveTo(-300, -300, 20, -240, 90, -170); ctx.bezierCurveTo(330, -220, 400, 20, 270, 110); ctx.bezierCurveTo(300, 300, -80, 300, -150, 190); ctx.bezierCurveTo(-380, 230, -400, 20, -330, -60); ctx.closePath(); paint('#e9d28a', 10); ell(0, 0, 250, 170, '#9fce74', 8); for (let i = 0; i < 9; i++) ell(-180 + rnd(i) * 360, -110 + rnd(i + 7) * 220, 30, 26, '#5fa564', 6); }); }
function waves(f, col = '#62aec0') { box(-700, -700, 2500, 3300, 0, col, 0); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 9; for (let i = 0; i < 34; i++) { const x = rnd(i + 20) * 1100 + Math.sin(f * .06 + i) * 30, y = 60 + rnd(i) * 1800; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y); ctx.stroke(); } }
function fish(x, y, s, f) { at(x, y, s, () => { ell(0, 0, 80, 36, '#9fb8d0', 7); poly([[-70, 0], [-125, -38], [-115, 34]], '#9fb8d0', 7); ell(42, -8, 8, 9, INK, 0); }, Math.sin(f * .2 + x) * .2); }
function patch(f, eaten = 0) { for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const x = 90 + i * 150 + (r % 2) * 70, y = 1250 + r * 110; ell(x, y + 18, 66, 20, '#8a5a34', 6); if (i + r * 7 >= eaten) for (const d of [-1, 0, 1]) ell(x + d * 30, y - 20 - (d ? 0 : 20) + Math.sin(f * .1 + i + d) * 4, 24, 34, '#5fa564', 6, d * .6); else potato(x + 20, y, .6, i); } }
const farm = (cam, f, light = 'day', eaten = 0) => { outdoors(cam, f, { light, hz: 1060 }); view(cam, 1, () => patch(f, eaten)); };
function cabin(x, y, s, col = '#a8663c') { at(x, y, s, () => { box(-170, -240, 340, 240, 10, col, 9); poly([[-200, -240], [0, -390], [200, -240]], '#8a3b34', 9); box(-45, -140, 90, 140, 10, '#6d4226', 8); box(70, -180, 70, 70, 6, '#fff1a6', 7); }); }
function musket(x, y, s, rot = 0) { at(x, y, s, () => { limb([[-140, 20], [-60, 0]], '#8a5233', 46); limb([[-60, 0], [170, -20]], '#4d535e', 24); limb([[-60, 18], [60, 8]], '#8a5233', 18); }, rot); }
function tent(x, y, s, col) { at(x, y, s, () => { poly([[-140, 0], [0, -190], [140, 0]], col, 9); poly([[-45, 0], [0, -90], [45, 0]], '#2f2430', 7); }); }

film([
  // ---- hook
  [0, f => { const cam = zoom(f, 0, 130, 1.2, 1.0); sunburst(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => { flag(120, 1120, 1.1, 'us', f); flag(820, 1120, 1.1, 'uk', f); pig(540, 1360, 1.5, { f }); if (f < 91) sign(540, 400, pop(f, 2), ['ĐÁNH NHAU', 'VÌ MỘT CON LỢN?'], 76); else big('CHUYỆN THẬT!', 540, 400, pop(f, 91), 120); }); }],
  // ---- San Juan 1859
  [132, f => chapterCard(f, 132, 3, 'BẮC MỸ · NĂM 1859', 150, () => pig(0, 190, 1.4, { f }), '#4c9a72', '#5aab80')],
  [230, f => { const cam = camera([540, 960, 1.35], [540, 960, 1.0], smooth(prog(f, 230, 300))); view(cam, 1, () => { waves(f); island(540, 980, 1.25 * pop(f, 232)); sign(540, 440, pop(f, 240), ['ĐẢO SAN JUAN'], 100); }); }],
  // ---- lovely island
  [281, f => { const cam = zoom(f, 281, 356, 1.0, 1.1); view(cam, 1, () => { waves(f); island(540, 1000, 1.25); const items = [[285, 'ĐẢO ĐẸP', 320], [306, 'ĐẤT TỐT', 480], [325, 'CÁ NHIỀU', 640]]; for (const [from, t, y] of items) sign(540, y, pop(f, from), [t], 80, GREEN); if (f >= 325) for (let i = 0; i < 4; i++) { const q = ((f + i * 9) % 30) / 30; fish(150 + i * 260, 1420 - Math.sin(q * Math.PI) * 160, .9, f); } }); }],
  // ---- whose is it
  [356, f => { const cam = zoom(f, 356, 448, 1.0, 1.15, 540, 1000); view(cam, 1, () => { waves(f); island(540, 1000, 1.25); big('?', 540, 960 + Math.sin(f * .2) * 20, pop(f, 360), 420, '#ffe45e'); if (f >= 398) sign(540, 440, pop(f, 398), ['CỦA AI?'], 110); }); }],
  // ---- vague treaty
  [449, f => { const cam = zoom(f, 449, 600, 1.0, 1.08); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { paper(540, 750, .95 * pop(f, 452), 'HIỆP ƯỚC', f, 456); if (f < 522) big('MƠ HỒ?!', 540, 820, pop(f, 480), 150, '#ff6a5a', -.15); P(180, 1460, .8, 'american', { expr: 'strain', arms: f >= 522 ? 'point' : 'cross', f, seed: 5 }); P(900, 1460, .8, 'british', { expr: 'strain', arms: f >= 565 ? 'point' : 'cross', f, seed: 7 }); if (f >= 522) bubble(290, 930, pop(f, 522), 'Của Mỹ!', 66); if (f >= 565) bubble(790, 930, pop(f, 565), 'Của Anh!', 66); }); }],
  // ---- living together
  [598, f => { const cam = zoom(f, 598, 690, 1.0, 1.1); outdoors(cam, f, { hz: 1100 }); view(cam, 1, () => { cabin(220, 1250, .9, '#8fb0d4'); cabin(860, 1250, .9, '#d9877a'); flag(70, 1250, .8, 'us', f); flag(1000, 1250, .8, 'uk', f); P(330, 1460, .75, 'american', { expr: 'flat', arms: 'cross', f, seed: 5 }); P(750, 1460, .75, 'british', { expr: 'flat', arms: 'cross', f, seed: 7 }); if (f >= 650) big('HỨ!', 540, 750, pop(f, 652), 130, '#fff0c9'); sign(540, 420, pop(f, 604), ['SỐNG CHUNG'], 100); }); }],
  // ---- British company / American settlers
  [691, f => { const cam = zoom(f, 691, 822, 1.05, 1.0); outdoors(cam, f, { hz: 1100 }); view(cam, 1, () => { if (f < 755) { box(240, 820, 600, 420, 14, '#d9877a', 10); poly([[200, 820], [540, 600], [880, 820]], '#8a3b34', 10); sign(540, 900, 1, ['CÔNG TY ANH'], 62); box(470, 1060, 140, 180, 12, '#6d4226', 8); for (let i = 0; i < 4; i++) pig(150 + i * 260, 1360 + (i % 2) * 40, .6 * pop(f, 705 + i * 6), { f: f + i * 9 }); flag(920, 1240, .9, 'uk', f); } else { for (let i = 0; i < 4; i++) { const k = pop(f, 758 + i * 12); if (k > 0) { tent(160 + i * 260, 1260 + (i % 2) * 90, k, i % 2 ? '#e9dcc3' : '#c9d6e8'); P(210 + i * 250, 1450 + (i % 2) * 40, .5 * k, i % 2 ? 'cutlar' : 'american', { expr: 'happy', arms: 'up', f, seed: i }); } } flag(540, 1100, 1.0, 'us', f); sign(540, 420, pop(f, 758), ['DÂN MỸ KÉO ĐẾN'], 80); } }); }],
  // ---- Lyman Cutlar
  [823, f => { const cam = zoom(f, 823, 948, 1.15, 1.0); farm(cam, f); view(cam, 1, () => { cabin(860, 1150, .8); P(380, 1330, 1.0, 'cutlar', { expr: 'happy', arms: 'thumb', f, seed: 2 }); sign(540, 380, pop(f, 840), ['LYMAN CUTLAR'], 100); if (f >= 912) sign(540, 540, pop(f, 912), ['VƯỜN KHOAI TÂY'], 70, GREEN); }); }],
  // ---- June morning
  [949, f => { const cam = zoom(f, 949, 1056, 1.0, 1.25, 540, 1100); farm(cam, f, 'day', 5); view(cam, 1, () => { cabin(240, 1180, 1.1); P(290, 1330, .8, 'cutlar', { expr: f < 1015 ? 'happy' : 'shock', arms: f < 1015 ? 'up' : 'hang', f, seed: 2 }); if (f < 1015) sign(660, 560, pop(f, 955), ['SÁNG THÁNG 6'], 70); else big('!!!', 620, 760, pop(f, 1016), 260, '#ff6a5a'); }); }],
  // ---- the pig
  [1057, f => { const cam = zoom(f, 1057, 1150, 1.25, 1.05, 540, 1200); shake(cam, f, 1061, 30); farm(cam, f, 'day', 9 + Math.floor((f - 1057) / 12)); view(cam, 1, () => { pig(520, 1420, 1.7, { f, eat: true }); for (let i = 0; i < 7; i++) { const q = ((f + i * 6) % 30) / 30; potato(780 + q * 220, 1200 - Math.sin(q * Math.PI) * 260 + q * 200, .7, q * 8); } big('NHỒM NHOÀM!', 540, 660, pop(f, 1105), 120); }); }],
  // ---- owner
  [1151, f => { sunburst(f, '#6d5b9c', '#7d6bac'); P(780, 1420, 1.0, 'griffin', { expr: 'smug', arms: 'cross', f, seed: 6 }); pig(300, 1420, .95, { f }); flag(140, 900, .8, 'uk', f); sign(540, 360, pop(f, 1158), ['LỢN CỦA CÔNG TY ANH'], 66); if (f >= 1201) sign(760, 640, pop(f, 1201), ['ÔNG GRIFFIN'], 66); }],
  // ---- grabs the gun
  [1247, f => { const cam = zoom(f, 1247, 1320, 1.0, 1.35, 480, 1100); farm(cam, f, 'gold', 12); view(cam, 1, () => { P(330, 1380, 1.05, 'cutlar', { expr: 'strain', arms: f < 1288 ? 'cross' : 'point', f, seed: 2, tilt: Math.sin(f * .9) * .03 }); if (f >= 1288) musket(560, 1130, 1.1 * pop(f, 1288)); pig(900, 1420, .8, { f, eat: true, dir: -1 }); for (let i = 0; i < 4; i++) { const q = ((f + i * 8) % 26) / 26; ell(230 + (i % 2) * 220, 800 - q * 150, 20 + q * 30, 18 + q * 24, '#fff', 5); } }); }],
  // ---- bang
  [1321, f => { const cam = zoom(f, 1321, 1342, 1.0, 1.1); shake(cam, f, 1322, 60, 14); sunburst(f * 3, '#e8484c', '#ff6a5a'); view(cam, 1, () => { burst(540, 1000, 600, prog(f, 1322, 1340)); big('ĐOÀNG!', 540, 920, pop(f, 1321, 6), 200, '#ffe45e', -.1); }); }],
  // ---- farewell
  [1343, f => { const cam = zoom(f, 1343, 1414, 1.0, 1.1); farm(cam, f, 'gold', 12); view(cam, 1, () => { const y = lerp(1250, 620, easeOut(prog(f, 1346, 1410))); pig(540 + Math.sin(f * .12) * 30, y, 1.1, { f, angel: true }); P(220, 1450, .7, 'cutlar', { expr: 'flat', arms: 'hang', f, seed: 2 }); musket(380, 1440, .6, .5); sign(540, 300, pop(f, 1350), ['TỪ GIÃ VƯỜN KHOAI'], 70); }); }],
  // ---- ten dollars vs a hundred
  [1415, f => { const cam = zoom(f, 1415, 1625, 1.0, 1.08); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { P(250, 1460, .95, 'cutlar', { expr: f < 1557 ? 'sad' : 'shock', arms: f < 1445 ? 'hang' : f < 1595 ? 'point' : 'cheek', f, seed: 2 }); P(830, 1460, .95, 'griffin', { expr: f < 1519 ? 'flat' : 'strain', arms: f < 1519 ? 'hang' : f < 1595 ? 'cross' : 'up', f, seed: 6 }); if (f >= 1445 && f < 1595) { sign(260, 760, pop(f, 1470), ['10 ĐÔ'], 110, GREEN); coin(260, 920, 1.3 * pop(f, 1475)); } if (f >= 1557 && f < 1595) bubble(760, 800, pop(f, 1557), 'Lợn giống quý!', 56); if (f >= 1595) { big('100 ĐÔ!', 640, 640, pop(f, 1595), 190, '#ff6a5a', .08); for (let i = 0; i < 6; i++) coin(560 + i * 80, 860 + (i % 2) * 60, .8 * pop(f, 1598 + i * 2)); } if (f < 1445) sign(540, 380, pop(f, 1420), ['XIN LỖI NHÉ...'], 80); }); }],
  // ---- golden eggs
  [1626, f => { sunburst(f, '#f6b04a', '#f9c66a'); pig(520, 1080, 1.6, { f }); for (let i = 0; i < 5; i++) { const from = 1665 + i * 11, q = prog(f, from, from + 16); if (q > 0) at(180 + i * 180, lerp(900, 1360, q * q), .9, () => { ell(0, -50, 55, 70, '#ffd24a', 8); ell(-18, -75, 12, 18, '#fff6a0', 0); }); } P(900, 1500, .65, 'cutlar', { expr: 'smug', arms: 'cross', f, seed: 2 }); sign(540, 360, pop(f, 1640), ['100 ĐÔ?!'], 100); if (f >= 1680) sign(540, 540, pop(f, 1680), ['PHẢI ĐẺ RA VÀNG CHẮC!'], 60); }],
  // ---- threats
  [1744, f => { const cam = zoom(f, 1744, 1868, 1.0, 1.12); outdoors(cam, f, { light: 'gold', hz: 1100 }); view(cam, 1, () => { P(330, 1420, .85, 'cutlar', { expr: f < 1780 ? 'strain' : 'shock', arms: f < 1822 ? 'cross' : 'up', f, seed: 2 }); P(800 - (f >= 1780 ? 80 * prog(f, 1780, 1810) : 0), 1420, .85, 'griffin', { expr: 'strain', arms: f < 1780 ? 'cross' : 'point', f, seed: 6 }); if (f >= 1780 && f < 1822) sign(540, 400, pop(f, 1780), ['ANH: BẮT NÓ!'], 90, RED); if (f >= 1822) sign(540, 400, pop(f, 1822), ['MỸ: QUÂN ĐỘI ĐÂU?!'], 70, BLUE); if (f < 1780) big('CÃI! CÃI!', 540, 700, pop(f, 1750), 130, '#fff0c9'); }); }],
  // ---- Pickett lands
  [1869, f => { const cam = zoom(f, 1869, 1968, 1.12, 1.0); sea(cam, f, 1500, 'day', () => { box(-300, 1150, 1700, 330, 20, '#e9d28a', 9); }); view(cam, 1, () => { flag(130, 1250, 1.2, 'us', f); for (let i = 0; i < 4; i++) P(((f - 1869) * 4 + i * 220) % 1100 - 20, 1400 + (i % 2) * 50, .55, 'american', { expr: 'strain', arms: 'hold', walk: f * .35 + i, f, seed: i }); P(560, 1220, .75, 'general', { expr: 'smug', arms: 'point', f, seed: 8 }); sign(540, 380, pop(f, 1900), ['ĐẠI ÚY PICKETT'], 90, BLUE); }); }],
  // ---- British warships
  [1969, f => { const cam = zoom(f, 1969, 2084, 1.0, 1.1); shake(cam, f, 2038, 30); sea(cam, f, 1250, 'gold', () => { for (const [x1, y, s, d] of [[300, 1330, .65, 0], [800, 1420, .8, 12]]) ship(lerp(x1 + 900, x1, easeOut(prog(f, 1974 + d, 2030 + d))), y, s, f, { dir: -1, flagKind: 'white', hull: '#4d535e', crew: () => { flag(-30, -380, .7, 'uk', f); cannon(140, -45, .9); } }); }); view(cam, 1, () => { box(-300, 1530, 700, 400, 20, '#e9d28a', 9); P(150, 1560, .6, 'american', { expr: 'shock', arms: 'cheek', f, seed: 5 }); sign(540, 340, pop(f, 1978), ['TÀU CHIẾN ANH!'], 90, RED); if (f >= 2038) big('CHĨA VÀO BỜ', 540, 560, pop(f, 2040), 100, '#fff0c9'); }); }],
  // ---- build-up
  [2085, f => { const cam = zoom(f, 2085, 2296, 1.15, 1.0); outdoors(cam, f, { light: 'gold', hz: 1000 }); view(cam, 1, () => { const n = 4 + Math.floor(prog(f, 2090, 2285) * 14); for (let i = 0; i < n; i++) P(90 + (i % 6) * 180 + (Math.floor(i / 6) % 2) * 60, 1120 + Math.floor(i / 6) * 150, .4, i % 2 ? 'american' : 'british', { expr: 'strain', arms: 'hold', f, seed: i }); if (f >= 2125) { cannon(180, 1520, 1.0 * pop(f, 2125)); cannon(900, 1520, 1.0 * pop(f, 2131), -1); } if (f >= 2140) for (let i = 0; i < 7; i++) ell(90 + i * 150, 1610, 95 * pop(f, 2140 + i * 3), 46, '#c9a06a', 7); sign(540, 340, pop(f, 2090), [f < 2181 ? 'THÊM QUÂN, THÊM PHÁO' : f < 2233 ? 'TUẦN NÀO CŨNG ĐÔNG' : 'ĐẢO CHẬT NÍCH!'], 66); }); }],
  // ---- all for one pig
  [2297, f => { const cam = zoom(f, 2297, 2388, 1.0, 1.2, 540, 1150); sunburst(f * .4, '#8f4f6a', '#a05a74'); view(cam, 1, () => { if (f >= 2352) { pig(540, 1330, 1.5 * pop(f, 2352), { f, angel: true }); big('MỘT CON LỢN!', 540, 520, pop(f, 2354), 110); } else { sign(540, 520, pop(f, 2300), ['TẤT CẢ CHUYỆN NÀY'], 76); big('LÀ VÌ...', 540, 900, pop(f, 2328), 170, '#fff0c9'); } }); }],
  // ---- standoff
  [2389, f => { const cam = zoom(f, 2389, 2586, 1.0, 1.1); outdoors(cam, f, { hz: 1050 }); view(cam, 1, () => { limb([[540, 1150], [540, 1650]], '#fff', 16); flag(90, 1200, .9, 'us', f); flag(900, 1200, .9, 'uk', f); P(250, 1420, .85, 'american', { expr: f < 2486 ? 'strain' : 'smug', arms: f >= 2520 ? 'point' : 'cross', f, seed: 5 }); P(830, 1420, .85, 'british', { expr: f < 2486 ? 'strain' : 'smug', arms: f >= 2555 ? 'point' : 'cross', f, seed: 7 }); if (f < 2486) sign(540, 400, pop(f, 2395), [f < 2435 ? 'LỆNH: PHÒNG THỦ' : 'KHÔNG BẮN TRƯỚC'], 76); if (f >= 2520) bubble(310, 850, pop(f, 2520), 'Bắn đi!', 60); if (f >= 2555) bubble(780, 850, pop(f, 2555), 'Mời trước!', 60); }); }],
  // ---- governor vs admiral
  [2587, f => { const cam = zoom(f, 2587, 2712, 1.0, 1.08); hall(cam, f, 1340, '#d9877a'); view(cam, 1, () => { P(250, 1460, .9, 'griffin', { expr: f < 2691 ? 'strain' : 'shock', arms: f < 2691 ? 'up' : 'cheek', f, seed: 6 }); if (f >= 2635) P(lerp(1200, 790, easeOut(prog(f, 2635, 2660))), 1460, 1.0, 'admiral', { expr: 'flat', arms: f < 2691 ? 'cross' : 'point', f, seed: 4 }); if (f < 2635) sign(540, 390, pop(f, 2592), ['THỐNG ĐỐC: ĐÁNH!'], 76, RED); else sign(540, 390, pop(f, 2640), ['ĐÔ ĐỐC BAYNES'], 84, BLUE); if (f >= 2691) big('KHÔNG!', 640, 650, pop(f, 2692, 6), 170, '#ffe45e', .08); }); }],
  // ---- the famous refusal
  [2713, f => { const cam = zoom(f, 2713, 2866, 1.0, 1.15, 540, 1100); sea(cam, f, 1250, 'gold', () => {}); view(cam, 1, () => { box(-300, 1380, 1700, 500, 20, '#a8663c', 10); P(380, 1480, 1.15, 'admiral', { expr: 'smug', arms: 'cross', f, seed: 4 }); pig(830, 1440, .6, { f, dir: -1 }); if (f >= 2751) sign(540, 480, pop(f, 2751), ['KHÔNG GÂY CHIẾN', 'CHỈ VÌ MỘT CON LỢN'], 66); else sign(540, 480, pop(f, 2720), ['ÔNG NÓI ĐẠI Ý:'], 70); }); }],
  // ---- someone sane
  [2867, f => { sunburst(f, '#f6b04a', '#f9c66a'); P(540, 1450, 1.3, 'admiral', { expr: 'happy', arms: 'thumb', f, seed: 4 }); big('TỈNH TÁO!', 540, 400, pop(f, 2874), 150); confetti(f, 2874, 40); }],
  // ---- Washington
  [2925, f => { const cam = zoom(f, 2925, 3078, 1.0, 1.1); hall(cam, f, 1340, '#8fa8d9'); view(cam, 1, () => { flag(130, 1300, 1.1, 'us', f); P(540, 1460, 1.05, 'president', { expr: f < 2975 ? 'flat' : f < 3008 ? 'shock' : 'strain', arms: f < 2975 ? 'hold' : f < 3008 ? 'cheek' : 'point', f, seed: 9 }); if (f < 2975) paper(800, 900, .45 * pop(f, 2932), 'TIN GẤP', f, 2934, .1); if (f >= 3008) { P(lerp(1250, 880, easeOut(prog(f, 3015, 3045))), 1480, .85, 'general', { expr: 'happy', arms: 'thumb', walk: f < 3045 ? f * .4 : null, f, seed: 8 }); sign(540, 390, pop(f, 3010), ['TƯỚNG SCOTT', 'ĐI DÀN HÒA'], 70); } else sign(540, 390, pop(f, 2930), ['TIN VỀ THỦ ĐÔ'], 80); }); }],
  // ---- share the island
  [3079, f => { const cam = zoom(f, 3079, 3208, 1.12, 1.0); view(cam, 1, () => { waves(f); island(540, 980, 1.35); const q = prog(f, 3085, 3120); for (let i = 0; i < 3; i++) { P(290 - q * i * 40, 900 + i * 90, .3, 'american', { expr: 'happy', arms: 'hang', f, seed: i }); P(800 + q * i * 40, 900 + i * 90, .3, 'british', { expr: 'happy', arms: 'hang', f, seed: i + 3 }); } flag(330, 850, .6, 'us', f); flag(720, 850, .6, 'uk', f); sign(540, 400, pop(f, 3088), [f < 3133 ? 'RÚT BỚT QUÂN' : 'CÙNG TRÔNG ĐẢO'], 90, GREEN); }); }],
  // ---- twelve years
  [3209, f => { sunburst(f, '#5b6c9c', '#6a7cac'); if (f < 3256) { big('BAO LÂU?', 540, 880, pop(f, 3214), 160, '#fff0c9'); } else { const y = Math.min(12, Math.floor(lerp(1, 12.9, prog(f, 3256, 3285)))); at(540, 820, pop(f, 3256), () => { box(-300, -280, 600, 560, 30, '#fff6e6', 11); box(-300, -280, 600, 130, 30, '#e8484c', 11); words(String(y), 0, 60, 300, INK); }); big('NĂM!', 540, 1300, pop(f, 3262), 180); } }],
  // ---- dinners
  [3290, f => { const cam = zoom(f, 3290, 3418, 1.0, 1.1); outdoors(cam, f, { hz: 1050 }); view(cam, 1, () => { tent(140, 1150, 1.1, '#c9d6e8'); tent(940, 1150, 1.1, '#d9877a'); flag(140, 960, .6, 'us', f); flag(940, 960, .6, 'uk', f); P(300, 1360, .8, 'american', { expr: 'happy', arms: f >= 3359 ? 'up' : 'hold', noLegs: true, f, seed: 5 }); P(780, 1360, .8, 'british', { expr: 'happy', arms: f >= 3359 ? 'up' : 'hold', noLegs: true, f, seed: 7 }); box(80, 1330, 920, 70, 20, '#8a5233', 10); for (let i = 0; i < 4; i++) { bowl(220 + i * 215, 1330, .55, 1); } sign(540, 420, pop(f, 3294), [f < 3359 ? '2 TRẠI LÍNH' : 'QUA LẠI ĂN TIỆC'], 84); if (f >= 3359) confetti(f, 3359, 30); }); }],
  // ---- 1872 arbitration
  [3419, f => { const cam = zoom(f, 3419, 3590, 1.0, 1.1, 540, 1050); hall(cam, f, 1340, '#c9a9d9'); view(cam, 1, () => { box(360, 700, 360, 650, 50, '#b9303f', 10); P(540, 1350, 1.05, 'kaiser', { expr: f < 3556 ? 'flat' : 'happy', arms: f < 3535 ? 'cross' : 'point', f, seed: 10 }); sign(540, 370, pop(f, 3425), [f < 3477 ? 'NĂM 1872' : 'TRỌNG TÀI: VUA ĐỨC'], 76); if (f >= 3556) sign(540, 540, pop(f, 3556), ['ĐẢO THUỘC VỀ MỸ!'], 76, BLUE); flag(150, 1400, .9, 'us', f); }); }],
  // ---- British leave
  [3591, f => { const cam = zoom(f, 3591, 3675, 1.0, 1.08); sea(cam, f, 1300, 'gold', () => { box(-300, 1150, 800, 330, 20, '#e9d28a', 9); }); view(cam, 1, () => { flag(130, 1220, 1.0, 'us', f); P(300, 1360, .75, 'american', { expr: 'happy', arms: 'up', f, seed: 5 }); const x = lerp(620, 950, prog(f, 3600, 3670)); P(x, 1380, .75, 'british', { expr: 'happy', arms: 'thumb', walk: f * .3, f, seed: 7 }); sign(540, 380, pop(f, 3598), ['LÍNH ANH VỀ NHÀ'], 80); }); }],
  // ---- casualties
  [3676, f => { sunburst(f * .5, '#4a3a5c', '#55446a'); sign(540, 340, pop(f, 3684), ['THƯƠNG VONG'], 100); if (f >= 3763) { big('1', 540, 650, pop(f, 3763), 380); pig(540, 1330, 1.2 * pop(f, 3766), { f, angel: true }); } else { big('...', 540, 850, pop(f, 3720), 260, '#fff0c9'); } }],
  // ---- bridge to the birds
  [3797, f => { const cam = zoom(f, 3797, 3964, 1.15, 1.0); outdoors(cam, f, { light: 'gold', hz: 1050 }); view(cam, 1, () => { if (f < 3855) { P(540, 1420, 1.1, 'cutlar', { expr: 'smug', arms: 'thumb', f, seed: 2 }); sign(540, 400, pop(f, 3800), ['NGƯỜI 1 - LỢN 0'], 80); } else { P(540, 1450, .95, 'soldier', { expr: f < 3894 ? 'flat' : 'shock', arms: f < 3894 ? 'hang' : 'cheek', f, seed: 3 }); if (f >= 3894) { big('SẼ THUA...', 540, 400, pop(f, 3894), 130, '#fff0c9'); } if (f >= 3925) for (let i = 0; i < 5; i++) emu(lerp(-300 - i * 60, [90, 250, 830, 990, 160][i], easeOut(prog(f, 3925, 3950))), [1200, 1420, 1230, 1440, 1000][i], .6, { f, seed: i, run: f * .5 + i }); } }); }],
], [132, 823, 1321, 1869, 2713, 3209, 3676]);
