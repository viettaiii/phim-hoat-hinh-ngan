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
// Chapter 5: the 335 years war. Frames locked to work/phrases.json.
Object.assign(LOOK, {
  royal: { shirt: '#8f3b8a', cloth: '#5b2740', hat: () => HATS.tricorn('#5b2740'), face: () => moustache() },
  king: { shirt: '#ffffff', cloth: '#8f3b8a', hat: () => HATS.crown() },
  round: { shirt: '#c98b4a', cloth: '#6d4226', hat: () => HATS.helmet('#8a909c') },
  tromp: { shirt: '#e8872e', cloth: '#2f3f5c', hat: () => HATS.tricorn('#2f2430'), face: () => moustache() },
  duncan: { shirt: '#4c9a72', cloth: '#4a3a5c', hat: () => HATS.straw(), face: () => moustache() },
  ambass: { shirt: '#2f3f5c', cloth: '#2f2430', hat: () => HATS.envoy() },
  islander: { shirt: '#d9534a', cloth: '#3f74b5', hat: () => HATS.hair() },
});
function waves(f, col = '#62aec0') { box(-700, -700, 2500, 3300, 0, col, 0); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 9; for (let i = 0; i < 34; i++) { const x = rnd(i + 20) * 1100 + Math.sin(f * .06 + i) * 30, y = 60 + rnd(i) * 1800; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y); ctx.stroke(); } }
function isle(x, y, rx) { ell(x, y, rx, rx * .62, '#f4ead0', 8); ell(x, y - rx * .06, rx * .68, rx * .38, '#9fce74', 6); }
const isles = (x, y, s) => at(x, y, s, () => { for (const [dx, dy, r] of [[-190, -90, 150], [120, -170, 105], [200, 90, 130], [-70, 150, 95], [-290, 120, 60], [20, -20, 55]]) isle(dx, dy, r); });
function cake(x, y, s, f = 0) { at(x, y, s, () => { box(-90, -80, 180, 80, 14, '#f59ba8', 7); box(-65, -140, 130, 66, 14, '#fff', 7); ell(0, -160 + Math.sin(f * .2) * 4, 22, 22, '#e8484c', 6); }); }
const beach = (cam, f, light = 'day') => sea(cam, f, 1250, light, () => { box(-400, 1200, 1900, 600, 60, '#f4ead0', 9); });

film([
  // ---- hook: forgot to reply
  [0, f => { sunburst(f, '#6fb7c9', '#8fcad8'); if (f < 88) { at(540, 900, pop(f, 3), () => { box(-250, -420, 500, 840, 60, '#2f2430', 11); box(-218, -360, 436, 710, 26, '#fff6e6', 0); box(-190, -300, 300, 110, 36, '#cfeaff', 6); words('Rảnh không?', -40, -244, 44, INK); words('Đã xem', 120, 280, 40, '#8a909c'); }); sign(540, 300, pop(f, 8), ['QUÊN TRẢ LỜI?'], 90); } else { P(540, 1450, 1.15, 'dutch', { expr: 'wink', arms: 'cheek', f, seed: 3 }); sign(540, 400, pop(f, 90), ['QUÊN KẾT THÚC', 'CHIẾN TRANH'], 80); if (f >= 130) big('300 NĂM!', 540, 660, pop(f, 130), 150); } }],
  // ---- Scilly
  [170, f => chapterCard(f, 170, 5, 'NGOÀI KHƠI NƯỚC ANH', 200, () => isles(0, 0, .8), '#4f8a9c', '#5c9aac')],
  [250, f => { const cam = camera([540, 960, 1.4], [540, 960, 1.0], smooth(prog(f, 250, 320))); view(cam, 1, () => { waves(f); isles(540, 1000, 1.15); sign(540, 420, pop(f, 258), ['QUẦN ĐẢO SCILLY'], 84); }); }],
  // ---- peaceful
  [297, f => { const cam = zoom(f, 297, 445, 1.0, 1.1); beach(cam, f); view(cam, 1, () => { palm(150, 1290, 1.0, f, 2); P(620, 1420, .9, 'islander', { expr: 'happy', arms: f < 382 ? 'hang' : 'cheek', f, seed: 4 }); if (f < 382) { for (const [from, t, y] of [[302, 'BIỂN XANH', 300], [328, 'CÁT TRẮNG', 460], [350, 'DÂN THƯA', 620]]) sign(540, y, pop(f, from), [t], 76, BLUE); } else sign(540, 420, pop(f, 386), ['HIỀN LÀNH VÔ CÙNG'], 70, GREEN); }); }],
  // ---- civil war
  [446, f => { const cam = zoom(f, 446, 600, 1.0, 1.1); shake(cam, f, 540, 26); outdoors(cam, f, { light: 'gold', hz: 1100 }); view(cam, 1, () => { const clash = Math.abs(Math.sin(f * .3)) * 40; P(260 + clash, 1430, .9, 'royal', { expr: 'strain', arms: 'point', f, seed: 5 }); P(830 - clash, 1430, .9, 'round', { expr: 'strain', arms: 'cross', f, seed: 6 }); if (f >= 540) big('CHOANG!', 540, 900, pop(f, 540), 120, '#fff0c9'); sign(540, 330, pop(f, 452), [f < 494 ? 'THẾ KỶ 17' : 'NƯỚC ANH NỘI CHIẾN'], 80); if (f >= 545) { sign(290, 540, pop(f, 545), ['PHE VUA'], 62); sign(790, 540, pop(f, 555), ['NGHỊ VIỆN'], 62); } }); }],
  // ---- royal fleet hides
  [601, f => { const cam = zoom(f, 601, 735, 1.0, 1.1); view(cam, 1, () => { waves(f); isles(660, 900, .9); const q = easeOut(prog(f, 650, 720)); for (let i = 0; i < 3; i++) ship(lerp(-200 - i * 120, 300 + i * 220, q), 1330 + (i % 2) * 130, .42, f + i * 9, { flagKind: 'white', sail: '#e6c8ea', crew: () => P(130, -45, .5, 'royal', { expr: 'shock', arms: 'hang', f, seed: i }) }); sign(540, 340, pop(f, 608), [f < 650 ? 'PHE VUA THUA DẦN' : 'TRỐN RA SCILLY'], 76); }); }],
  // ---- Dutch side with parliament
  [736, f => { sunburst(f, '#c98b4a', '#d99b5a'); P(300, 1430, .95, 'tromp', { expr: 'happy', arms: 'thumb', f, seed: 3 }); P(800, 1430, .95, 'round', { expr: 'happy', arms: 'thumb', f, seed: 6 }); jackFlag(120, 1000, 1.0, f, 'dutch'); sign(540, 360, pop(f, 744), ['HÀ LAN THEO', 'PHE NGHỊ VIỆN'], 80); }],
  // ---- seizing Dutch cargo
  [810, f => { const cam = zoom(f, 810, 958, 1.0, 1.1); shake(cam, f, 871, 24); sea(cam, f, 1280, 'day', () => { ship(lerp(1200, 760, easeOut(prog(f, 820, 871))), 1390, .75, f, { dir: -1, flagKind: 'dutch', hull: '#8a4a2c', crew: () => P(120, -50, .5, 'dsailor', { expr: 'shock', arms: 'cheek', f, seed: 7 }) }); ship(260, 1420, .75, f, { flagKind: 'white', sail: '#e6c8ea', crew: () => P(120, -50, .5, 'royal', { expr: 'smug', arms: f < 871 ? 'hold' : 'point', f, seed: 5 }) }); }); view(cam, 1, () => { if (f >= 905) for (let i = 0; i < 3; i++) { const q = prog(f, 920 + i * 8, 948 + i * 8); if (q > 0) crate(lerp(780, 200 + i * 80, q), 1190 - Math.sin(q * Math.PI) * 300, .55, 'HÀNG'); } sign(540, 340, pop(f, 816), [f < 871 ? 'PHE VUA TÚNG THIẾU' : 'ĐỨNG LẠI!'], 80, f < 871 ? {} : RED); }); }],
  // ---- Dutch are furious
  [959, f => { const cam = zoom(f, 959, 1040, 1.0, 1.25, 540, 1150); shake(cam, f, 1010, 30); sunburst(f * .5, '#b9403f', '#c9504a'); view(cam, 1, () => { P(540, 1550, 1.5, 'tromp', { expr: f < 1010 ? 'sad' : 'strain', arms: f < 1010 ? 'cheek' : 'up', f, seed: 3 }); big(f < 987 ? 'MẤT TÀU!' : f < 1010 ? 'MẤT CỦA!' : 'GIẬN RỒI!', 540, 640, pop(f, f < 987 ? 965 : f < 1010 ? 987 : 1010), 130); }); }],
  // ---- 1651 Tromp arrives
  [1041, f => { const cam = zoom(f, 1041, 1195, 1.1, 1.0); sea(cam, f, 1280, 'gold', () => { box(-400, 1200, 600, 300, 60, '#f4ead0', 9); ship(lerp(1400, 660, easeOut(prog(f, 1070, 1160))), 1400, 1.1, f, { dir: -1, flagKind: 'dutch', hull: '#8a4a2c', crew: () => { P(-150, -55, .5, 'tromp', { expr: 'strain', arms: 'point', f, seed: 3 }); cannon(150, -50, .7); } }); }); view(cam, 1, () => { sign(540, 330, pop(f, 1052), ['MÙA XUÂN 1651'], 90); if (f >= 1106) sign(540, 500, pop(f, 1106), ['ĐÔ ĐỐC TROMP ĐÒI NỢ'], 66, BLUE); }); }],
  // ---- waiting for the answer: no
  [1196, f => { const cam = zoom(f, 1196, 1330, 1.0, 1.15, 540, 1100); sea(cam, f, 1250, 'day', () => {}); view(cam, 1, () => { box(-300, 1380, 1700, 500, 20, '#a8663c', 10); if (f < 1268) { P(540, 1480, 1.2, 'tromp', { expr: 'flat', arms: 'cross', f, seed: 3 }); big('...', 540, 640, pop(f, 1234), 220, '#fff0c9'); } else { P(540, 1480, 1.2, 'royal', { expr: 'smug', arms: 'cross', f, seed: 5 }); big('KHÔNG!', 540, 600, pop(f, 1270, 6), 190, '#ffe45e', -.08); } }); }],
  // ---- declares war on the isles only
  [1331, f => { const cam = zoom(f, 1331, 1520, 1.0, 1.1); view(cam, 1, () => { waves(f); isles(540, 1030, .95); P(170, 1520, .75, 'tromp', { expr: 'strain', arms: 'point', f, seed: 3 }); if (f < 1395) sign(540, 400, pop(f, 1338), ['THEO LỜI TRUYỀN LẠI...'], 62); else if (f < 1441) sign(540, 400, pop(f, 1397), ['TUYÊN CHIẾN!'], 120, RED); else if (f < 1485) { sign(540, 400, pop(f, 1443), ['VỚI CẢ NƯỚC ANH?'], 76); cross(f, 1465, 540, 400, 110); } else { big('CHỈ MẤY ĐẢO NÀY!', 540, 400, pop(f, 1487), 90); at(540, 1030, 1, () => { ctx.beginPath(); ctx.ellipse(0, 0, 440 * pop(f, 1487), 340 * pop(f, 1487), 0, 0, TAU); ctx.strokeStyle = '#e8484c'; ctx.lineWidth = 24; ctx.stroke(); }); } }); }],
  // ---- sea power vs crumbs
  [1521, f => { const cam = zoom(f, 1521, 1652, 1.0, 1.08); view(cam, 1, () => { waves(f); for (let i = 0; i < 4; i++) ship(160 + i * 260, 760 + (i % 2) * 150, .4 * pop(f, 1530 + i * 6), f + i * 7, { flagKind: 'dutch', hull: '#8a4a2c' }); if (f >= 1562) { isles(540, 1300, .3 * pop(f, 1562)); } sign(540, 320, pop(f, 1532), ['CƯỜNG QUỐC BIỂN'], 80); if (f >= 1595) { big('VS', 540, 1040, pop(f, 1595), 150); sign(540, 1480, pop(f, 1600), ['MẤY VỤN BÁNH'], 66); } }); }],
  // ---- nothing happens
  [1653, f => { const cam = zoom(f, 1653, 1755, 1.0, 1.12); beach(cam, f); view(cam, 1, () => { palm(920, 1290, .9, f, 3); P(480, 1450, 1.0, 'islander', { expr: f < 1712 ? 'shock' : 'flat', arms: f < 1712 ? 'cheek' : 'hang', f, seed: 4 }); if (f < 1712) sign(540, 400, pop(f, 1660), ['ĐẠI CHIẾN THẾ NÀO?'], 70); else { big('CHẲNG GÌ CẢ.', 540, 420, pop(f, 1714), 110, '#fff0c9'); for (let i = 0; i < 2; i++) at(((f * 7 + i * 500) % 1300) - 100, 1520 + i * 60, 1, () => { ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU * .8); paint(null, 6); ctx.beginPath(); ctx.arc(4, 0, 16, 1, TAU); paint(null, 5); }, f * .2); } }); }],
  // ---- royalists surrender
  [1756, f => { const cam = zoom(f, 1756, 1895, 1.1, 1.0); sea(cam, f, 1280, 'day', () => { box(-400, 1220, 760, 330, 60, '#f4ead0', 9); for (let i = 0; i < 2; i++) ship(lerp(1400 + i * 300, 640 + i * 300, easeOut(prog(f, 1794 + i * 6, 1845))), 1380 + i * 90, .65, f, { dir: -1, flagKind: 'white', sail: '#d9b27a', crew: () => P(120, -50, .5, 'round', { expr: 'strain', arms: 'point', f, seed: 6 + i }) }); }); view(cam, 1, () => { P(180, 1330, .75, 'royal', { expr: f < 1845 ? 'shock' : 'sad', arms: f < 1845 ? 'cheek' : 'up', f, seed: 5 }); if (f >= 1850) jackFlag(310, 1250, .8, f, 'white'); sign(540, 340, pop(f, 1762), [f < 1845 ? 'VÀI THÁNG SAU...' : 'PHE VUA ĐẦU HÀNG'], 76); }); }],
  // ---- go home
  [1896, f => { const cam = zoom(f, 1896, 2030, 1.0, 1.1); sea(cam, f, 1280, 'gold', () => ship(lerp(450, 1000, prog(f, 1954, 2030)), 1390, .85, f, { flagKind: 'dutch', hull: '#8a4a2c', crew: () => P(-150, -55, .5, 'tromp', { expr: 'happy', arms: f < 1992 ? 'thumb' : 'up', f, seed: 3 }) })); view(cam, 1, () => sign(540, 360, pop(f, 1904), [f < 1954 ? 'HẾT ĐỐI THỦ' : 'VỀ NHÀ THÔI!'], 100)); }],
  // ---- forgot the peace
  [2031, f => { const cam = zoom(f, 2031, 2134, 1.0, 1.18, 540, 1050); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { paper(540, 930, 1.0 * pop(f, 2036), 'HÒA BÌNH', f, 99999); if (f >= 2098) { big('QUÊN KÝ!', 540, 960, pop(f, 2100, 6), 150, '#ff6a5a', -.14); } else big('?', 840, 650, pop(f, 2060), 220, '#fff0c9'); sign(540, 430, pop(f, 2038), ['QUÊN MỘT CHUYỆN NHỎ'], 66); }); }],
  // ---- centuries
  [2135, f => { sunburst(f, '#5b6c9c', '#6a7cac'); const y = f < 2182 ? 0 : f < 2212 ? 100 : f < 2240 ? 200 : 300; for (let i = 0; i < 8; i++) { const q = ((f + i * 8) % 50) / 50; at(540 + (rnd(i) - .5) * 900 * q, 850 + 800 * q * q, 1 - q * .4, () => box(-80, -60, 160, 120, 10, '#fff6e6', 7), q * 3 + i); } at(540, 850, pop(f, 2137), () => { box(-300, -280, 600, 560, 30, '#fff6e6', 11); box(-300, -280, 600, 130, 30, '#e8484c', 11); words(y ? String(y) : '1651', 0, 60, y ? 250 : 200, INK); }); sign(540, 360, pop(f, 2140), ['NĂM THÁNG TRÔI QUA'], 70); if (y) big('NĂM', 540, 1330, 1, 150); }],
  // ---- inventions
  [2270, f => { const stage = f < 2326 ? 0 : f < 2346 ? 1 : f < 2367 ? 2 : 3; if (stage === 3) { box(-100, -100, 1300, 2100, 0, '#252a4a', 0); for (let i = 0; i < 60; i++) ell(rnd(i) * 1080, rnd(i + 9) * 1400, 4 + rnd(i + 2) * 4, 4 + rnd(i + 2) * 4, '#fff6e6', 0); ell(760, 560, 220, 220, '#e9e4d4', 10); for (const [x, y, r] of [[700, 500, 40], [830, 600, 55], [740, 660, 30]]) ell(x, y, r, r, '#cfc8bd', 5); const q = prog(f, 2367, 2400); at(lerp(150, 620, q), lerp(1450, 750, q), .9, () => { box(-60, -170, 120, 260, 55, '#fff6e6', 9); ell(0, -80, 34, 34, '#8fd0e8', 7); for (const d of [-1, 1]) poly([[d * 55, 20], [d * 120, 100], [d * 50, 90]], '#e8484c', 8); poly([[-40, 90], [0, 180 + Math.sin(f) * 20], [40, 90]], '#ffb03a', 7); }, .75); sign(540, 330, pop(f, 2370), ['LÊN MẶT TRĂNG'], 90); } else { sunburst(f, '#6fb7c9', '#8fcad8'); if (stage === 0) { river(1250, f, .9); boat(540, 1220, 1.1, { f, hull: '#4d535e' }); box(470, 850, 90, 260, 14, '#e8484c', 9); for (let i = 0; i < 4; i++) { const q = ((f + i * 10) % 40) / 40; ell(515 - q * 250, 800 - q * 220, 40 + q * 60, 34 + q * 46, '#fff', 7); } sign(540, 380, pop(f, 2276), ['TÀU HƠI NƯỚC'], 90); } else if (stage === 1) { at(540, 1050, pop(f, 2326), () => { box(-220, -60, 440, 260, 60, '#2f2430', 10); ell(0, 70, 90, 90, '#fff6e6', 8); limb([[-250, -150], [250, -150]], '#2f2430', 80); for (const d of [-1, 1]) ell(d * 260, -130, 80, 70, '#2f2430', 8); }, Math.sin(f * 1.5) * .06); sign(540, 380, pop(f, 2328), ['ĐIỆN THOẠI'], 100); } else { plane(540, 1000, 1.5, f); sign(540, 380, pop(f, 2348), ['MÁY BAY'], 100); } } }],
  // ---- still at war on paper
  [2408, f => { const cam = zoom(f, 2408, 2536, 1.0, 1.1); view(cam, 1, () => { waves(f, '#8f4f6a'); paper(540, 900, 1.25, 'TRÊN GIẤY', f, 99999); sign(540, 880, pop(f, 2440), ['HÀ LAN  VS  SCILLY'], 56, RED); if (f >= 2469) big('VẪN ĐÁNH!', 540, 1140, pop(f, 2470), 120); sign(540, 340, pop(f, 2414), ['THEO LỜI TRUYỀN...'], 66); }); }],
  // ---- no shots, nobody
  [2537, f => { sunburst(f * .3, '#4c9a72', '#5aab80'); sign(540, 480, pop(f, 2541), ['SÚNG NỔ: 0'], 100); sign(540, 760, pop(f, 2568), ['BỊ THƯƠNG: 0'], 100); sign(540, 1040, pop(f, 2610), ['NGƯỜI NHỚ: 0'], 100); }],
  // ---- Roy Duncan
  [2636, f => { const cam = zoom(f, 2636, 2782, 1.0, 1.12, 540, 1100); hall(cam, f, 1340, '#c08a5a'); view(cam, 1, () => { box(80, 640, 300, 640, 14, '#8a5233', 10); for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) box(105 + i * 52, 670 + r * 150, 40, 120, 6, ['#e8484c', '#3f74b5', '#4c9a72', '#ffd24a'][(i + r) % 4], 5); P(660, 1440, 1.1, 'duncan', { expr: f < 2738 ? 'flat' : 'smug', arms: f < 2738 ? 'hold' : 'point', f, seed: 8 }); if (f >= 2738) paper(920, 950, .4 * pop(f, 2740), '1651', f, 2742, .1); sign(540, 370, pop(f, 2644), [f < 2700 ? 'NHÀ SỬ HỌC' : 'ÔNG ROY DUNCAN'], 86); }); }],
  // ---- writes the embassy
  [2783, f => { const cam = zoom(f, 2783, 2915, 1.0, 1.1); hall(cam, f, 1340, '#c9a9d9'); view(cam, 1, () => { if (f < 2852) { P(330, 1440, 1.0, 'duncan', { expr: 'happy', arms: 'hold', f, seed: 8 }); paper(750, 1050, .7 * pop(f, 2788), 'KÍNH GỬI', f, 2792, .06); sign(540, 390, pop(f, 2790), ['GỬI ĐẠI SỨ QUÁN'], 76); } else { jackFlag(150, 1250, 1.2, f, 'dutch'); P(620, 1440, 1.1, 'ambass', { expr: f < 2890 ? 'flat' : 'shock', arms: f < 2890 ? 'hold' : 'cheek', f, seed: 9 }); bubble(560, 650, pop(f, 2854), 'Vẫn đang đánh nhau?', 56); } }); }],
  // ---- it gets serious, 1986
  [2916, f => { if (f < 2984) { sunburst(f, '#5b6c9c', '#6a7cac'); P(540, 1500, 1.3, 'ambass', { expr: 'strain', arms: 'cross', f, seed: 9 }); big('NGHIÊM TÚC!', 540, 500, pop(f, 2924), 120, '#fff0c9'); } else { const cam = zoom(f, 2984, 3118, 1.1, 1.0); beach(cam, f); view(cam, 1, () => { const q = easeOut(prog(f, 3060, 3095)), y = lerp(500, 1210, q); at(lerp(900, 640, q), y, 1, () => { ell(0, -110, 170, 90, '#e8872e', 9); box(-120, -170, 150, 90, 40, '#cfeaff', 7); limb([[150, -120], [300, -150]], '#e8872e', 34); limb([[-160, -215 + Math.sin(f * 2) * 4], [160, -215 - Math.sin(f * 2) * 4]], '#4d535e', 16); limb([[-90, 0], [90, 0]], '#4d535e', 16); }); if (f >= 3092) P(250, 1420, .8, 'ambass', { expr: 'happy', arms: 'up', f, seed: 9 }); sign(540, 330, pop(f, 2992), ['17 / 4 / 1986'], 110); if (f >= 3070) sign(540, 500, pop(f, 3070), ['ĐẠI SỨ ĐÁP XUỐNG'], 66, BLUE); }); } }],
  // ---- signing
  [3119, f => { const cam = zoom(f, 3119, 3248, 1.0, 1.1, 540, 1050); hall(cam, f, 1380); view(cam, 1, () => { P(180, 1330, .85, 'ambass', { expr: 'happy', arms: 'cross', noLegs: true, f, seed: 9 }); P(900, 1330, .85, 'duncan', { expr: 'happy', arms: 'cross', noLegs: true, f, seed: 8 }); paper(540, 900, .95 * pop(f, 3122), 'HÒA ƯỚC', f, 3130); box(40, 1300, 1000, 70, 20, '#8a3b34', 10); box(90, 1360, 900, 600, 10, '#6d2c2a', 10); if (f >= 3181) { big('335 NĂM', 540, 380, pop(f, 3182), 160); confetti(f, 3190, 40); } else sign(540, 390, pop(f, 3126), ['KÝ KẾT!'], 110, GREEN); }); }],
  // ---- the joke
  [3249, f => { const cam = zoom(f, 3249, 3425, 1.0, 1.12); beach(cam, f, 'gold'); view(cam, 1, () => { P(300, 1420, .95, 'ambass', { expr: 'wink', arms: 'thumb', f, seed: 9 }); P(800, 1420, .95, 'islander', { expr: f < 3354 ? 'happy' : 'shock', arms: f < 3354 ? 'hang' : 'cheek', f, seed: 4 }); if (f < 3354) { sign(540, 390, pop(f, 3256), ['TƯƠNG TRUYỀN, ÔNG ĐÙA:'], 58); if (f >= 3290) bubble(420, 760, pop(f, 3290), 'Chắc dân đảo sợ lắm!', 52); } else bubble(540, 700, pop(f, 3356), 'Lỡ bị đánh thì sao!', 56); }); }],
  // ---- to be fair
  [3426, f => { sunburst(f * .4, '#5b6c9c', '#6a7cac'); if (f < 3548) { sign(540, 380, pop(f, 3434), ['NÓI CHO CÔNG BẰNG'], 70); paper(540, 880, 1.0 * pop(f, 3440), 'CHIẾN THƯ', f, 3444, -.05); if (f >= 3500) big('HỢP LỆ?', 540, 930, pop(f, 3502), 150, '#ff6a5a', -.14); sign(540, 1340, pop(f, 3465), ['NHIỀU SỬ GIA: CHƯA TỪNG'], 56); } else { for (const [from, t, y] of [[3552, 'LÁ THƯ ✓', 520], [3590, 'CHUYẾN THĂM ✓', 800], [3615, 'HÒA ƯỚC 1986 ✓', 1080]]) sign(540, y, pop(f, from), [t], 90, GREEN); } }],
  // ---- recap of the five
  [3657, f => { sunburst(f, '#f6b04a', '#f9c66a'); const tile = (x, y, from, draw, name) => { const k = pop(f, from); if (k > 0) at(x, y, k, () => { box(-230, -190, 460, 380, 40, '#fff6e6', 10); draw(); words(name, 0, 140, 50, INK); }); }; tile(290, 420, 3662, () => pot(0, 80, .75, f), 'NỒI SÚP'); tile(790, 420, 3690, () => cake(0, 70, 1.2, f), 'TIỆM BÁNH'); tile(290, 850, 3717, () => pig(-20, 90, .65, { f }), 'CON LỢN'); tile(790, 850, 3743, () => emu(-40, 90, .35, { f }), 'ĐÀN CHIM'); tile(540, 1280, 3778, () => at(0, -30, .45, () => paper(0, 0, 1, '335', f, 3600)), 'TỜ GIẤY'); }],
  // ---- moral
  [3821, f => { sunburst(f * .5, '#4a3a5c', '#55446a'); big('CHIẾN TRANH', 540, 600, pop(f, 3826), 130); if (f >= 3879) { sign(540, 900, pop(f, 3880), ['BẮT ĐẦU TỪ', 'CHUYỆN BÉ TÍ'], 90); } }],
  // ---- ask the audience
  [3948, f => { sunburst(f, '#f6b04a', '#f9c66a'); sign(540, 380, pop(f, 3952), ['CUỘC CHIẾN NÀO', 'KỲ QUẶC NHẤT?'], 80); for (let i = 0; i < 5; i++) { const k = pop(f, 4010 + i * 6); if (k > 0) at(140 + i * 200, 780, k, () => { ell(0, 0, 90, 90, '#ffd24a', 10); words(String(i + 1), 0, 6, 100, INK); }); } P(540, 1450, 1.0, 'emperor', { expr: 'happy', arms: 'up', f, seed: 1 }); P(190, 1480, .6, 'baker', { expr: 'happy', arms: 'thumb', f, seed: 9 }); emu(850, 1480, .45, { f, dir: -1 }); confetti(f, 4010, 50); }],
], [170, 446, 1041, 2135, 2636, 3119, 3657]);
