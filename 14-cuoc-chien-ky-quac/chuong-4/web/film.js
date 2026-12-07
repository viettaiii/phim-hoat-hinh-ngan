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
const big = (t, x, y, s, size, color = '#ffe45e', rot = 0) => { if (s > 0) at(x, y, s, () => words(t, 0, 0, size, color, size * .2), rot); };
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
// Chapter 4: the Emu War. Frames locked to work/phrases.json.
Object.assign(LOOK, {
  soldier: { shirt: '#b59a5a', cloth: '#6d5a34', hat: () => slouchHat(0, -96, .95) },
  major: { shirt: '#9c8248', cloth: '#5b4a2c', hat: () => slouchHat(0, -96, 1.0), face: () => moustache() },
  minister: { shirt: '#4a3a5c', cloth: '#2f2430', hat: () => HATS.hair(), face: () => moustache() },
});
const field = (cam, f, light = 'gold', crop = true) => { outdoors(cam, f, { light, hz: 1050, trees: false }); if (crop) view(cam, 1, () => wheat(1150, 1720, 5, f, { gold: light === 'gold' })); };
// n emus running across; spread scatters them in two directions.
function flock(f, n, { y0 = 1150, dy = 90, speed = 9, s = .55, dir = 1, off = 0 } = {}) { for (let i = 0; i < n; i++) { const x = (((f * speed * (1 + rnd(i) * .3) + rnd(i + 3) * 1500 + off) % 1600) - 260); emu(dir > 0 ? x : 1080 - x, y0 + (i % 5) * dy, s, { run: f * .55 + i * 1.7, f, seed: i, dir }); } }
const herd = (f, n, y0, s = .45, peck = false) => { for (let i = 0; i < n; i++) emu(70 + (i % 6) * 180 + (Math.floor(i / 6) % 2) * 80, y0 + Math.floor(i / 6) * 120, s, { f, seed: i, dir: i % 3 ? 1 : -1, peck: peck && i % 2 ? Math.max(0, Math.sin(f * .25 + i)) * .8 : 0 }); };
function fence(y, from = 0, f = 0) { for (let i = 0; i < 10; i++) { const k = from ? pop(f, from + i * 2) : 1; if (k > 0) { box(40 + i * 115, y - 170 * k, 26, 190 * k, 8, '#8a5233', 7); } } const w = from ? prog(f, from, from + 30) : 1; for (const dy of [-130, -70]) limb([[30, y + dy], [30 + 1060 * w, y + dy]], '#8a5233', 16); }
function truck(x, y, s, f, spin) { at(x, y, s, () => { box(-260, -240, 380, 150, 20, '#7a8a5a', 9); box(120, -330, 170, 240, 30, '#7a8a5a', 9); box(150, -300, 100, 90, 14, '#cfeaff', 7); box(-280, -100, 590, 50, 14, '#5b6c4a', 8); wheel(-160, -50, 70, spin); wheel(190, -50, 70, spin); }); }

film([
  // ---- hook
  [0, f => { const cam = zoom(f, 0, 122, 1.2, 1.0); field(cam, f); view(cam, 1, () => { gun(250, 1480, 1.4, { shake: f > 20 && f < 60 ? (f % 2 ? 7 : -7) : 0 }); P(140, 1500, .65, 'soldier', { expr: f < 62 ? 'strain' : 'shock', arms: f < 62 ? 'hold' : 'cheek', f, seed: 3 }); emu(800, 1460, 1.0, { f, dir: -1, seed: 2 }); if (f < 62) sign(540, 380, pop(f, 2), ['SÚNG MÁY RA TRẬN'], 76); else big('VÀ THUA CHIM!', 540, 380, pop(f, 62), 110); }); }],
  // ---- 1932 western Australia
  [124, f => chapterCard(f, 124, 4, 'TÂY NƯỚC ÚC · 1932', 185, () => emuFront(0, 150, .62, { f }), '#c98b4a', '#d99b5a')],
  [218, f => { const cam = zoom(f, 218, 270, 1.0, 1.1); field(cam, f); view(cam, 1, () => { P(540, 1450, 1.1, 'farmer', { expr: 'sad', arms: 'cheek', f, seed: 2 }); sign(540, 420, pop(f, 222), ['NÔNG DÂN KHỔ SỞ'], 76); }); }],
  // ---- veterans given land
  [271, f => { const cam = zoom(f, 271, 405, 1.1, 1.0); field(cam, f); view(cam, 1, () => { for (let i = 0; i < 3; i++) P(230 + i * 310, 1400, .7, f < 358 ? 'soldier' : 'farmer', { expr: 'happy', arms: f < 358 ? 'hold' : 'thumb', f, seed: i }); sign(540, 380, pop(f, 280), [f < 358 ? 'CỰU LÍNH' : 'ĐƯỢC CẤP ĐẤT'], 100); if (f >= 358) confetti(f, 358, 20); }); }],
  // ---- hard times
  [406, f => { const cam = zoom(f, 406, 590, 1.0, 1.1); field(cam, f, 'gold', false); view(cam, 1, () => { for (let i = 0; i < 12; i++) poly([[60 + i * 95, 1300 + (i % 3) * 130], [100 + i * 95, 1360 + (i % 3) * 130], [80 + i * 95, 1420 + (i % 3) * 130]], null, 8, true); P(540, 1420, .95, 'farmer', { expr: 'sad', arms: f < 514 ? 'cheek' : 'hang', f, seed: 2 }); if (f < 468) { sign(540, 350, pop(f, 412), ['GIÁ LÚA MÌ'], 90); at(540, 640, pop(f, 420), () => { limb([[-260, -120], [-100, -40], [20, -80], [260, 140]], '#e8484c', 40); poly([[200, 150], [290, 170], [270, 80]], '#e8484c', 8); }); } else if (f < 514) sign(540, 400, pop(f, 468), ['ĐẤT KHÔ CẰN'], 100); else big('ĐÃ KHÓ...', 540, 420, pop(f, 516), 140, '#fff0c9'); }); }],
  // ---- 20,000 emus
  [591, f => { const cam = zoom(f, 591, 660, 1.35, 1.0, 540, 1100); shake(cam, f, 600, 26, 30); field(cam, f); view(cam, 1, () => { herd(f, 30, 1000, .42); dust(540, 1500, 4, ((f - 591) % 24) / 24, 2); }); big('20.000', 540, 360, pop(f, 600), 220); big('CHIM EMU!', 540, 560, pop(f, 620), 120, '#fff0c9'); }],
  // ---- what an emu is
  [661, f => { const cam = zoom(f, 661, 795, 1.0, 1.08); field(cam, f); view(cam, 1, () => { if (f < 724) { P(260, 1420, .85, 'farmer', { expr: 'shock', arms: 'hang', f, seed: 2 }); emu(700, 1420, 1.05, { f, dir: -1, seed: 4 }); sign(540, 330, pop(f, 668), ['CAO GẦN BẰNG NGƯỜI'], 66); } else if (f < 758) { emu(lerp(-200, 1200, prog(f, 724, 758)), 1420, 1.05, { f, run: f * .8, seed: 4 }); dust(lerp(-300, 1000, prog(f, 724, 758)), 1400, 2, ((f % 12) / 12), 1); sign(540, 330, pop(f, 726), ['CHẠY CỰC NHANH'], 80); } else { emuFront(540, 1320, 1.2, { f, chew: 1 }); sign(540, 330, pop(f, 760), ['VÀ RẤT ĐÓI'], 100, RED); } }); }],
  // ---- damage
  [796, f => { const cam = zoom(f, 796, 912, 1.0, 1.12); shake(cam, f, 857, 30); field(cam, f); view(cam, 1, () => { herd(f, 10, 1180, .5, true); if (f >= 857) { fence(1520, 0, f); star(560, 1420, 130 * pop(f, 857), '#e9c46a', 8); for (let i = 0; i < 3; i++) { const x = lerp(560, 150 + i * 400, prog(f, 880, 910)); if (f >= 880) at(x, 1600 - Math.abs(Math.sin(f * .4 + i)) * 80, .8, () => { ell(0, -40, 60, 44, '#cfc8bd', 7); ell(50, -80, 32, 30, '#cfc8bd', 7); for (const d of [36, 62]) ell(d, -135, 12, 40, '#cfc8bd', 6); ell(60, -84, 6, 7, INK, 0); }); } } sign(540, 360, pop(f, 800), [f < 828 ? 'GIẪM NÁT RUỘNG' : f < 857 ? 'CHÉN LÚA MÌ' : 'PHÁ TUNG HÀNG RÀO'], 74, RED); }); }],
  // ---- ask for machine guns
  [913, f => { const cam = zoom(f, 913, 1060, 1.0, 1.12); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { for (let i = 0; i < 3; i++) P(150 + i * 190, 1440 + (i % 2) * 40, .7, 'farmer', { expr: 'strain', arms: f < 1036 ? 'cheek' : 'up', f, seed: i }); P(850, 1330, .85, 'minister', { expr: f < 1036 ? 'flat' : 'shock', arms: 'cross', noLegs: true, f, seed: 8 }); box(680, 1280, 360, 220, 14, '#8a5233', 10); if (f < 1036) sign(540, 390, pop(f, 920), [f < 975 ? 'CẦU CỨU!' : 'TỤI TÔI LÀ CỰU LÍNH'], 76); else { big('SÚNG MÁY!', 540, 420, pop(f, 1036, 6), 150, '#ffe45e', -.08); gun(380, 900, 1.1 * pop(f, 1038)); } }); }],
  // ---- government agrees
  [1061, f => { const cam = zoom(f, 1061, 1190, 1.0, 1.1); hall(cam, f, 1340, '#d9c08a'); view(cam, 1, () => { P(540, 1460, 1.2, 'minister', { expr: f < 1108 ? 'happy' : 'smug', arms: f < 1151 ? 'thumb' : 'cheek', f, seed: 8 }); sign(540, 380, pop(f, 1068), [f < 1108 ? 'ĐỒNG Ý!' : f < 1151 ? 'DẸP CHIM DỄ ỢT' : 'ĐƯỢC TIẾNG THƯƠNG DÂN'], 62, GREEN); if (f >= 1151) confetti(f, 1151, 24); }); }],
  // ---- Meredith sets out
  [1191, f => { const cam = zoom(f, 1191, 1320, 1.12, 1.0); field(cam, f, 'day', false); view(cam, 1, () => { P(290, 1380, 1.0, 'major', { expr: 'smug', arms: f < 1245 ? 'point' : 'thumb', f, seed: 5 }); if (f >= 1245) { gun(680, 1260, 1.0 * pop(f, 1245)); gun(800, 1450, 1.0 * pop(f, 1251)); } if (f >= 1275) for (let i = 0; i < 3; i++) crate(220 + i * 300, 1650 - 20, .8 * pop(f, 1275 + i * 4), 'ĐẠN'); sign(540, 330, pop(f, 1198), ['THIẾU TÁ MEREDITH'], 74); if (f >= 1262) sign(540, 490, pop(f, 1262), ['2 SÚNG · 10.000 ĐẠN'], 66, BLUE); }); }],
  // ---- sounds like an army
  [1321, f => { const cam = zoom(f, 1321, 1385, 1.0, 1.2, 540, 1100); sunburst(f, '#8f4f6a', '#a05a74'); view(cam, 1, () => { for (let i = 0; i < 3; i++) P(200 + i * 340, 1500, .8, i === 1 ? 'major' : 'soldier', { expr: 'smug', arms: 'cross', f, seed: i }); big('QUÉT SẠCH!', 540, 560, pop(f, 1330), 130); }); }],
  // ---- first sighting
  [1386, f => { const cam = zoom(f, 1386, 1465, 1.0, 1.1); field(cam, f); view(cam, 1, () => { herd(f, 11, 1130, .38, true); bush(230, 1640, 1.0); P(220, 1500, .6, 'major', { expr: f < 1424 ? 'flat' : 'smug', arms: f < 1424 ? 'hold' : 'point', f, seed: 5 }); sign(540, 380, pop(f, 1392), ['ĐẦU THÁNG 11'], 90); if (f >= 1424) big('KIA RỒI!', 540, 620, pop(f, 1426), 130); }); }],
  // ---- fire, scatter
  [1466, f => { const cam = zoom(f, 1466, 1636, 1.0, 1.1); if (f >= 1493 && f < 1640) { cam.x += (f % 2 ? 6 : -6); } field(cam, f); view(cam, 1, () => { if (f < 1519) herd(f, 11, 1130, .38); else { flock(f, 6, { y0: 1050, speed: 13, s: .42 }); flock(f, 6, { y0: 1100, speed: 14, s: .42, dir: -1, off: 400 }); } gun(300, 1620, 1.3, { rot: -.15, shake: f >= 1493 ? (f % 2 ? 8 : -8) : 0 }); P(150, 1640, .6, 'soldier', { expr: f < 1519 ? 'strain' : 'shock', arms: 'hold', f, seed: 3 }); if (f >= 1493) for (let i = 0; i < 3; i++) { const q = ((f + i * 4) % 12) / 12; star(lerp(640, 1000, q), lerp(1400, 1150, q) - i * 30, 18, '#ffe45e', 4); } if (f >= 1493 && f < 1540) big('TẠCH TẠCH TẠCH!', 540, 520, pop(f, 1493), 96); if (f >= 1540) sign(540, 380, pop(f, 1540), ['CHIA NHỎ, TÁN LOẠN!'], 70); }); }],
  // ---- aim here, they go there
  [1637, f => { const cam = zoom(f, 1637, 1792, 1.0, 1.08); field(cam, f); view(cam, 1, () => { const left = Math.floor((f - 1640) / 20) % 2; if (f < 1712) { emu(left ? 880 : 200, 1230, .6, { f, seed: 4, dir: left ? -1 : 1 }); gun(540, 1560, 1.5, { dir: left ? -1 : 1, rot: -.25 }); P(540, 1700, .55, 'soldier', { expr: 'shock', arms: 'cheek', f, seed: 3 }); big('?!', left ? 220 : 860, 900, 1, 200, '#fff0c9'); sign(540, 380, pop(f, 1642), ['NÒNG BÊN NÀY, CHIM BÊN KIA'], 56); } else { emu(540, 1420, 1.15, { f, seed: 9 }); at(755, 765, 1.0 * pop(f, 1716), () => HATS.tricorn('#2f3f5c')); paper(180, 1000, .55 * pop(f, 1740), 'BINH PHÁP', f, 1742, -.15); sign(540, 330, pop(f, 1720), ['CÓ TƯỚNG CHỈ HUY?'], 76); } }); }],
  // ---- ambush by the water
  [1793, f => { const cam = zoom(f, 1793, 2056, 1.0, 1.28, 540, 1250); field(cam, f, 'day', false); view(cam, 1, () => { ell(640, 1330, 330, 90, '#62aec0', 9); const near = prog(f, 1883, 2045); for (let i = 0; i < 6; i++) emu(lerp(1250 + i * 90, 560 + (i % 3) * 190, easeOut(near)), 1200 + (i % 3) * 80, .48, { f, seed: i, dir: -1, run: f < 2030 && near > 0 ? f * .25 + i : null, peck: f > 1990 && i % 2 ? .8 : 0 }); gun(250, 1520, 1.1, { rot: -.12 }); P(140, 1540, .55, 'major', { expr: 'smug', arms: 'hold', f, seed: 5 }); bush(250, 1650, 1.2); if (f < 1929) sign(540, 480, pop(f, 1800), ['ĐỔI SANG MAI PHỤC'], 70); else if (f < 2041) big(f < 1982 ? 'Gần...' : f < 2014 ? 'Gần nữa...' : 'Gần nữa nữa...', 540, 720, pop(f, f < 1982 ? 1929 : f < 2014 ? 1982 : 2014), 100, '#fff0c9'); else big('BẮN!', 540, 720, pop(f, 2041, 6), 200); }); }],
  // ---- jam
  [2057, f => { const cam = zoom(f, 2057, 2110, 1.2, 1.35, 540, 1150); shake(cam, f, 2060, 20); sunburst(f * .2, '#5b6c9c', '#6a7cac'); view(cam, 1, () => { gun(500, 1350, 2.4); big('KẸT!', 540, 720, pop(f, 2060, 6), 240, '#ff6a5a', -.08); for (let i = 0; i < 4; i++) { const q = ((f + i * 8) % 30) / 30; ell(760 + i * 20, 980 - q * 200, 24 + q * 36, 20 + q * 28, '#cfd6e2', 6); } }); }],
  // ---- emus stroll away
  [2111, f => { const cam = zoom(f, 2111, 2210, 1.0, 1.1); field(cam, f, 'gold'); view(cam, 1, () => { for (let i = 0; i < 4; i++) emu(200 + i * 260 + (f - 2111) * 2.2, 1250 + (i % 2) * 130, .55, { f, seed: i, run: f * .16 + i }); if (f >= 2169) { emuFront(300, 1350, .9, { f, mood: 'smug' }); big('HÍ HÍ', 700, 700, pop(f, 2172), 120, '#fff0c9', .1); } sign(540, 380, pop(f, 2116), ['THONG THẢ BIẾN MẤT'], 66); }); }],
  // ---- gun on a truck
  [2211, f => { const cam = zoom(f, 2211, 2630, 1.05, 1.0); const bumpy = f >= 2393; if (f >= 2252) { cam.x += Math.sin(f * 1.9) * (bumpy ? 18 : 5); cam.y += Math.cos(f * 2.3) * (bumpy ? 22 : 4); } field(cam, f, 'day'); view(cam, 1, () => { if (f < 2252) { P(540, 1450, 1.2, 'major', { expr: 'strain', arms: 'thumb', f, seed: 5 }); sign(540, 400, pop(f, 2216), ['KHÔNG NẢN!'], 110); } else { const bob = Math.abs(Math.sin(f * .5)) * (bumpy ? 70 : 20), far = prog(f, 2535, 2625); for (let i = 0; i < 4; i++) emu(780 + i * 120 + far * 400, 1120 + (i % 2) * 90, .45, { f, seed: i, run: f * .6 + i }); const x = lerp(-200, 380, easeOut(prog(f, 2252, 2300))) - far * 120; truck(x, 1520 - bob, 1.0, f, f * .5); gun(x - 90, 1285 - bob, .8, { rot: bumpy ? Math.sin(f * .7) * .5 : -.1 }); P(x - 200, 1290 - bob, .45, 'soldier', { expr: bumpy ? 'shock' : 'strain', arms: bumpy ? 'flail' : 'hold', noLegs: true, f, seed: 3 }); dust(x - 300, 1500, 3, ((f % 16) / 16), 5); if (f < 2326) sign(540, 380, pop(f, 2258), ['SÚNG LÊN XE TẢI'], 80); else if (f < 2393) big('BRÙM BRÙM!', 540, 420, pop(f, 2328), 130); else if (f < 2535) sign(540, 400, pop(f, 2400), [f < 2449 ? 'ĐẤT GỒ GHỀ' : 'LẮC NHƯ XÍ NGẦU'], 80, RED); else sign(540, 400, pop(f, 2540), ['CHIM BỎ XA!'], 100); } }); }],
  // ---- a week later: bullets spent
  [2631, f => { sunburst(f * .5, '#5b6c9c', '#6a7cac'); sign(540, 330, pop(f, 2636), ['GẦN MỘT TUẦN'], 90); if (f >= 2664) { sign(290, 620, pop(f, 2664), ['ĐẠN BẮN'], 66); big('HÀNG NGHÌN', 540, 800, pop(f, 2668), 130); for (let i = 0; i < 40; i++) { const k = pop(f, 2668 + i); if (k > 0) box(90 + (i % 10) * 95, 900 + Math.floor(i / 10) * 50, 40 * k, 36, 14, '#ffd24a', 6); } } if (f >= 2712) { sign(300, 1200, pop(f, 2712), ['CHIM HẠ ĐƯỢC'], 62); big('ÍT XỊU', 760, 1200, pop(f, 2718), 100, '#fff0c9'); emu(540, 1480, .38, { f }); } }],
  // ---- ridicule and recall
  [2757, f => { const cam = zoom(f, 2757, 2915, 1.0, 1.1); hall(cam, f, 1340, '#c9a9d9'); view(cam, 1, () => { if (f < 2844) { at(540, 820, pop(f, 2762), () => { box(-300, -360, 600, 640, 14, '#fff6e6', 11); words('BÁO MỚI', 0, -290, 80, INK); words('LÍNH THUA CHIM!', 0, -180, 56, '#b9303f'); emu(-30, 220, .5, { f }); }, -.06); if (f < 2809) big('HA HA HA!', 540, 1330, pop(f, 2766), 130); else big('CHẤT VẤN!', 540, 1330, pop(f, 2810), 130, '#fff0c9'); } else { P(540, 1460, 1.2, 'minister', { expr: 'sad', arms: f < 2887 ? 'cheek' : 'point', f, seed: 8 }); sign(540, 390, pop(f, 2848), [f < 2887 ? 'XẤU HỔ QUÁ' : 'RÚT QUÂN!'], 100, f < 2887 ? {} : RED); } }); }],
  // ---- the major praises them
  [2916, f => { const cam = zoom(f, 2916, 3125, 1.0, 1.12); field(cam, f); view(cam, 1, () => { P(300, 1450, 1.0, 'major', { expr: 'happy', arms: 'thumb', f, seed: 5 }); emu(800, 1420, .85, { f, dir: -1 }); if (f < 3006) sign(540, 390, pop(f, 2924), ['KHEN HẾT LỜI'], 90); else { sign(540, 390, pop(f, 3010), ['"LÌ NHƯ XE TĂNG"'], 80); if (f >= 3060) at(800, 780, pop(f, 3060), () => { box(-170, -70, 340, 110, 50, '#7a8a5a', 9); box(-80, -150, 160, 90, 36, '#7a8a5a', 9); limb([[70, -105], [230, -110]], '#5b6c4a', 30); for (let i = 0; i < 4; i++) wheel(-120 + i * 80, 55, 36, f * .3); }); } }); }],
  // ---- second round
  [3126, f => { const cam = zoom(f, 3126, 3335, 1.0, 1.1); field(cam, f); view(cam, 1, () => { if (f < 3240) { for (let i = 0; i < 3; i++) P(((f - 3126) * 4 + i * 220) % 800 - 20, 1500 + (i % 2) * 60, .6, i ? 'soldier' : 'major', { expr: 'strain', arms: 'hold', walk: f * .4 + i, f, seed: i }); emu(900, 1280, .6, { f, dir: -1 }); sign(540, 390, pop(f, 3134), [f < 3200 ? 'RA TRẬN LẦN 2' : 'KHÁ HƠN MỘT CHÚT'], 74); } else { herd(f, 30, 1000, .42); sign(540, 390, pop(f, 3244), ['CẢ ĐÀN HÀNG CHỤC NGHÌN'], 62, RED); } }); }],
  // ---- fences win
  [3336, f => { const cam = zoom(f, 3336, 3482, 1.1, 1.0); field(cam, f); view(cam, 1, () => { for (let i = 0; i < 4; i++) emu(160 + i * 260, 1180, .5, { f, seed: i, dir: i % 2 ? -1 : 1 }); if (f >= 3451) fence(1450, 3451, f); P(540, 1650, .6, 'farmer', { expr: f < 3451 ? 'flat' : 'happy', arms: f < 3451 ? 'cheek' : 'thumb', f, seed: 2 }); if (f < 3425) sign(540, 380, pop(f, 3340), ['AI CỨU RUỘNG LÚA?'], 76); else if (f < 3451) big('MÀ LÀ...', 540, 420, pop(f, 3425), 150, '#fff0c9'); else big('HÀNG RÀO!', 540, 420, pop(f, 3452), 160); }); }],
  // ---- emus today
  [3483, f => { sunburst(f, '#4c9a72', '#5aab80'); if (f < 3572) { emu(500, 1350, 1.2, { f }); sign(540, 380, pop(f, 3490), ['EMU VẪN SỐNG KHỎE'], 70); } else { at(540, 950, pop(f, 3574), () => { ctx.beginPath(); ctx.moveTo(-340, -380); ctx.lineTo(340, -380); ctx.lineTo(340, 80); ctx.quadraticCurveTo(300, 360, 0, 480); ctx.quadraticCurveTo(-300, 360, -340, 80); ctx.closePath(); paint('#ffd24a', 14); emu(-50, 300, .75, { f }); }); sign(540, 360, pop(f, 3578), ['QUỐC HUY NƯỚC ÚC'], 76); confetti(f, 3576, 30); } }],
  // ---- teaser: forgotten war
  [3618, f => { sunburst(f * .4, '#4a3a5c', '#55446a'); if (f < 3664) { emuFront(540, 1200, 1.2, { f, mood: 'smug', medal: 1 }); sign(540, 340, pop(f, 3622), ['THẮNG: ĐỘI CHIM'], 80); } else { paper(540, 850, 1.1 * pop(f, 3668), '???', f, 3672, -.08); sign(540, 330, pop(f, 3668), ['CHUYỆN CUỐI'], 90); if (f >= 3714) big('300 NĂM!', 540, 1320, pop(f, 3716), 170); } }],
], [124, 591, 1386, 2057, 2631, 3483, 3618]);
