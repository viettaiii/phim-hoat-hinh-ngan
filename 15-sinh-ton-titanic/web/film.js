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

film([
  // wake up
  [0, f => { const cam = zoom(f, 0, 75, 1.25, 1.0, 540, 1150); shake(cam, f, 6, 22, 16); cabin(cam, f); view(cam, 1, () => { bed(540, 1420); P(380, 1450, 1.0, 'sleeper', { expr: 'shock', arms: 'cheek', noLegs: true, f, seed: 2 }); blanket(540, 1420); if (f >= 30) sign(540, 560, pop(f, 30), ['TÀU TITANIC'], 100); else big('!!!', 540, 560, pop(f, 6), 220, '#ff6a5a'); }); }],
  // iceberg
  [76, f => { const cam = zoom(f, 76, 118, 1.0, 1.12, 600, 1100); shake(cam, f, 92, 46, 16); view(cam, .3, () => night(f)); view(cam, 1, () => { titanic(lerp(240, 500, easeOut(prog(f, 76, 92))), 1300, .85, f, f >= 92 ? .03 : 0); iceberg(930, 1300, 1.2); ocean(1320, f); if (f >= 92) { burst(870, 1150, 280, prog(f, 92, 108)); big('RẦM!', 540, 560, pop(f, 92, 6), 220, '#ffe45e', -.08); } }); }],
  // countdown
  [119, f => { const cam = zoom(f, 119, 193, 1.0, 1.12); sunburst(f * .4, '#23305a', '#2c3b6a'); view(cam, 1, () => { const sec = 9600 - Math.floor(prog(f, 120, 190) * 7); at(540, 880, pop(f, 120) * (1 + (f % 15 < 3 ? .04 : 0)), () => { box(-430, -190, 860, 380, 50, '#2f2430', 14); words(`2:${String(Math.floor(sec / 60) % 60).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`, 0, 12, 190, '#ff6a5a'); }); big('BẠN CÒN ĐÚNG', 540, 540, pop(f, 122), 100, '#fff0c9'); if (f >= 148) big('2 TIẾNG 40 PHÚT', 540, 1250, pop(f, 148), 100); }); }],
  // corridor: unsinkable
  [194, f => { const cam = zoom(f, 194, 296, 1.0, 1.12); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { P(220, 1450, .85, 'gent', { expr: 'smug', arms: 'cross', f, seed: 4 }); P(850, 1450, .85, 'lady', { expr: 'happy', arms: 'hang', f, seed: 6 }); P(540, 1480, .65, 'sleeper', { expr: 'flat', arms: 'hang', f, seed: 2 }); if (f >= 253) { bubble(540, 700, pop(f, 253), 'Tàu này không chìm đâu!', 56); } else sign(540, 520, pop(f, 198), ['NGOÀI HÀNH LANG...'], 70); }); }],
  // choice 1
  [297, f => { sunburst(f, '#f6b04a', '#f9c66a'); big('CHỌN ĐI!', 540, 460, pop(f, 299, 6), 160); button(f, 322, 760, 'A', 'NGỦ TIẾP', A); button(f, 357, 1030, 'B', 'LÊN BOONG', B); P(540, 1480, .58, 'sleeper', { expr: f < 357 ? 'flat' : 'shock', arms: 'cheek', f, seed: 2 }); }],
  // picked A
  [419, f => { const cam = zoom(f, 419, 449, 1.0, 1.08); sunburst(f * .3, '#8f4f6a', '#a05a74'); view(cam, 1, () => { button(f, 419, 620, 'A', 'NGỦ TIẾP', A, true); bed(540, 1420); P(380, 1450, 1.0, 'sleeper', { expr: 'happy', arms: 'hang', noLegs: true, tilt: -.25, f, seed: 2 }); blanket(540, 1420); big('Zzz', 720, 1000, pop(f, 428), 130, '#cfeaff', .12); }); }],
  // water reaches the bed
  [449, f => { const cam = zoom(f, 449, 522, 1.0, 1.18, 540, 1150); shake(cam, f, 495, 26); cabin(cam, f); view(cam, 1, () => { const lv = lerp(1640, 1230, easeOut(prog(f, 452, 505))); bed(540, 1420); P(380, 1430, 1.0, 'sleeper', { expr: f < 484 ? 'happy' : 'shock', arms: f < 484 ? 'hang' : 'flail', noLegs: true, f, seed: 2 }); blanket(540, 1420); ctx.save(); ctx.globalAlpha = .82; ocean(lv, f, '#3f93a6'); ctx.restore(); at(((f * 5) % 1300) - 100, lv, 1, () => { box(-60, -30, 120, 50, 20, '#6d4226', 7); }, Math.sin(f * .2) * .2); if (f >= 495) big('NGẬP RỒI!', 540, 680, pop(f, 495), 150, '#ff6a5a'); }); }],
  // picked B
  [523, f => { sunburst(f, '#4c9a72', '#5aab80'); button(f, 525, 640, 'B', 'LÊN BOONG', B, true); P(540, 1450, 1.2, 'you', { expr: f < 547 ? 'flat' : 'happy', arms: f < 547 ? 'cross' : 'thumb', f, seed: 2 }); if (f >= 547) { big('TỐT LẮM!', 540, 400, pop(f, 547), 150); confetti(f, 547, 36); } }],
  // first lifeboat
  [566, f => { const cam = zoom(f, 566, 646, 1.15, 1.0); deck(cam, f); view(cam, 1, () => { const y = lerp(930, 1130, prog(f, 585, 646)); for (const x of [560, 1000]) { limb([[x + 40, 1340], [x + 30, 760], [x - 30, 720]], '#8a909c', 26); limb([[x - 30, 720], [x - 30, y - 100]], '#4d535e', 8); } lifeboat(760, y, .85, f, 0); P(190, 1480, .85, 'you', { expr: 'shock', arms: 'hang', f, seed: 2 }); P(420, 1420, .75, 'officer', { expr: 'strain', arms: 'point', f, seed: 5 }); sign(540, 460, pop(f, 590), ['THUYỀN ĐẦU TIÊN'], 84); }); }],
  // 65 seats, fewer than 30 filled
  [647, f => { if (f < 747) { sunburst(f * .3, '#23305a', '#2c3b6a'); const full = Math.floor(prog(f, 697, 735) * 28); for (let i = 0; i < 65; i++) { const k = pop(f, 651 + i * .4, 6), x = 150 + (i % 10) * 87, y = 660 + Math.floor(i / 10) * 94; if (k > 0) { ell(x, y, 34 * k, 34 * k, i < full ? '#ffd24a' : '#55607e', 7); if (i < full) { ell(x - 10, y - 5, 4, 5, INK, 0); ell(x + 10, y - 5, 4, 5, INK, 0); } } } if (f < 697) sign(540, 470, pop(f, 655), ['65 CHỖ NGỒI'], 100); else sign(540, 470, pop(f, 699), ['CHƯA TỚI 30 NGƯỜI!'], 76, RED); lifeboat(540, 1400, .7, f, 0); } else { const cam = zoom(f, 747, 815, 1.0, 1.1); deck(cam, f); view(cam, 1, () => { P(230, 1440, .85, 'gent', { expr: 'smug', arms: 'cross', f, seed: 4 }); P(540, 1480, .85, 'lady', { expr: 'happy', arms: 'hang', f, seed: 6 }); P(860, 1440, .85, 'gent', { expr: 'happy', arms: 'thumb', f, seed: 8 }); bubble(540, 760, pop(f, 752), 'Ở trên tàu an toàn hơn!', 56); }); } }],
  // choice 2
  [816, f => { sunburst(f, '#f6b04a', '#f9c66a'); big('LƯỢT BẠN!', 540, 460, pop(f, 819, 6), 150); button(f, 849, 760, 'A', 'LÊN THUYỀN', B); button(f, 887, 1030, 'B', 'VỀ LẤY TIỀN', A); P(540, 1480, .58, 'you', { expr: 'shock', arms: 'cheek', f, seed: 2 }); if (f >= 901) for (let i = 0; i < 3; i++) moneybag(810 + i * 60, 1460 - i * 70, .45 * pop(f, 901 + i * 5)); }],
  // freezing water
  [934, f => { const cam = zoom(f, 934, 1035, 1.0, 1.15, 540, 1100); view(cam, .3, () => night(f)); view(cam, 1, () => { titanic(300, 1180, .55, f, -.16); ocean(1190, f, '#1d4468'); for (const [x, y, s] of [[880, 1260, .45], [180, 1500, .3], [700, 1620, .25]]) iceberg(x, y + Math.sin(f * .1 + x) * 8, s); const t = prog(f, 962, 1005); if (f >= 962) { at(820, 820, pop(f, 962), () => { box(-46, -260, 92, 440, 46, '#f4f1ea', 10); ell(0, 200, 84, 84, '#f4f1ea', 10); ell(0, 200, 54, 54, '#3b9fe0', 0); const h = lerp(300, 40, t); box(-18, 170 - h, 36, h + 30, 16, '#3b9fe0', 0); limb([[-70, 120], [70, 120]], INK, 8); words('0°', -125, 120, 70, '#fff6e6'); }); if (f >= 1000) big('DƯỚI 0°C!', 400, 700, pop(f, 1000), 130, '#cfeaff'); } else big('NHỚ NHÉ...', 540, 560, pop(f, 940), 120, '#fff0c9'); }); }],
  // you decide
  [1036, f => { const cam = zoom(f, 1036, 1156, 1.0, 1.06); view(cam, .3, () => night(f)); view(cam, 1, () => { titanic(540, 1420, .55, f, -.2); ocean(1430, f, '#1d4468'); big('BẠN CHỌN GÌ?', 540, 480, pop(f, 1040, 6), 120); button(f, 1044, 760, 'A', 'LÊN THUYỀN', B); button(f, 1050, 1030, 'B', 'VỀ LẤY TIỀN', A); if (f >= 1092) sign(540, 1280, pop(f, 1092), ['PHẦN 2: BẠN CÓ SỐNG?'], 62); }); }],
], [76, 297, 449, 566, 816, 1036]);

// Countdown badge, drawn on top of the story shots (time left until the ship goes down).
{ const draw = window.renderFrame;
  window.renderFrame = f => { draw(f); const t = f < 194 ? null : f < 449 ? '2:35' : f < 523 ? '1:00' : f < 647 ? '1:35' : f < 934 ? '1:34' : f < 1036 ? '1:30' : '1:29'; if (t) at(540, 215, pop(f, f < 449 ? 194 : f < 523 ? 449 : 523), () => { box(-190, -62, 380, 124, 62, '#2f2430', 9); words('CÒN ' + t, 0, 5, 68, '#ff6a5a'); }); }; }
