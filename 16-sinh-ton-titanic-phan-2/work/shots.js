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
