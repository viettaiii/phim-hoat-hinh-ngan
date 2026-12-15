const grad = (x0, y0, x1, y1, stops) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; };
const glow = (x, y, r, col) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
const fill = (c) => { ctx.fillStyle = c; ctx.fillRect(0, 0, 1920, 1080); };
const tag = (x, y, t, col = '#fff6e6', size = 46, w = 460) => { box(x - w / 2, y - 42, w, 84, 18, col, 8); words(t, x, y + 3, size, INK); };
const eye = (x, y, r, look = 0) => { ell(x, y, r, r * 1.15, '#fff', 6); ell(x + look, y + 3, r * .45, r * .55, INK, 0); ell(x + look + 4, y - 3, r * .14, r * .14, '#fff', 0); };

// A: cat detective at a night-time harbour with a clue board
function cat(x, y, s) { at(x, y, s, () => {
  ell(0, 10, 190, 26, 'rgba(0,0,0,.35)', 0);
  poly([[-150, 0], [-95, -300], [95, -300], [150, 0]], '#c99a5b', 10); limb([[0, -290], [0, -10]], '#8a6436', 8); box(-105, -150, 210, 30, 8, '#7a552c', 8);
  for (const d of [-1, 1]) ell(d * 8, -120 + d * 0, 9, 9, '#ffd24a', 4);
  ell(0, -400, 150, 130, '#2b2733', 10);
  for (const d of [-1, 1]) { poly([[d * 60, -500], [d * 135, -560], [d * 138, -440]], '#2b2733', 10); eye(d * 58, -405, 32, 8); limb([[d * 80, -360], [d * 190, -372]], '#f4ecd8', 4); limb([[d * 80, -342], [d * 186, -325]], '#f4ecd8', 4); }
  poly([[-16, -362], [16, -362], [0, -346]], '#f4a6b8', 5); limb([[-30, -322], [0, -334], [30, -322]], '#f4ecd8', 6);
  ctx.beginPath(); ctx.ellipse(0, -505, 150, 62, 0, Math.PI, 0); ctx.closePath(); paint('#8a5a34', 10); box(-175, -512, 350, 34, 17, '#6e4526', 9);
  limb([[95, -250], [220, -250]], '#c99a5b', 44); ctx.beginPath(); ctx.arc(285, -290, 70, 0, TAU); ctx.fillStyle = 'rgba(180,230,255,.55)'; ctx.fill(); ctx.lineWidth = 22; ctx.strokeStyle = '#3a2f2a'; ctx.stroke(); limb([[240, -235], [205, -205]], '#3a2f2a', 26); ell(215, -245, 30, 30, '#2b2733', 8);
}); }
function A() {
  fill(grad(0, 0, 0, 760, ['#0e1633', '#27406b', '#4b6a8f']));
  ell(1640, 170, 90, 90, '#fff1c1', 0); glow(1640, 170, 320, 'rgba(255,241,193,.35)');
  for (let i = 0; i < 60; i++) ell(rnd(i) * 1920, rnd(i + 90) * 420, 2 + rnd(i + 7) * 3, 2 + rnd(i + 7) * 3, '#dfe8ff', 0);
  box(0, 640, 1920, 200, 0, '#1b3355', 0); for (let i = 0; i < 26; i++) limb([[rnd(i + 3) * 1900, 660 + rnd(i + 5) * 150], [rnd(i + 3) * 1900 + 70, 660 + rnd(i + 5) * 150]], '#4f78a8', 6);
  at(1230, 640, 1, () => { poly([[-220, 0], [240, 0], [180, 80], [-170, 80]], '#3a2a24', 8); for (const x of [-100, 40, 150]) { limb([[x, 0], [x, -250]], '#2a1e1a', 10); poly([[x + 6, -240], [x + 6, -70], [x + 90, -90]], '#d9d2c0', 6); } });
  box(0, 830, 1920, 250, 0, '#6b4a33', 8); for (let i = 0; i < 11; i++) limb([[i * 190, 835], [i * 190 - 60, 1075]], '#4a3222', 7);
  box(90, 150, 700, 560, 16, '#b98a54', 12); box(115, 175, 650, 510, 8, '#d6b07a', 0);
  [[150, 215, 'MẤT: 10 NGƯỜI', -.05], [480, 230, 'ĐỒ ĂN: CÒN', .04], [180, 450, 'XUỒNG: MẤT', .05], [490, 465, 'BÃO: ?', -.04]].forEach(([x, y, t, r]) => at(x + 125, y + 80, 1, () => { box(-125, -80, 250, 170, 6, '#fff6e6', 6); words(t, 0, 30, 28, INK); ell(0, -70, 14, 14, '#e8484c', 5); }, r));
  ctx.strokeStyle = '#e8484c'; ctx.lineWidth = 5; ctx.beginPath(); [[275, 220], [605, 240], [305, 455], [615, 470], [275, 220]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  glow(1010, 760, 520, 'rgba(255,200,110,.30)');
  cat(1030, 1010, 1.05);
  ctx.strokeStyle = 'rgba(190,215,255,.4)'; ctx.lineWidth = 3; for (let i = 0; i < 110; i++) { const x = rnd(i + 11) * 1920, y = rnd(i + 31) * 1000; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 46); ctx.stroke(); }
  tag(1400, 815, 'VỤ ÁN SỐ 1', '#e8484c', 54, 420); words('CON TÀU KHÔNG NGƯỜI', 1420, 930, 64, '#fff6e6', 14);
}
// B: the brain as a Vietnamese alley with resident characters
function resident(x, y, s, col, hat, label) { at(x, y, s, () => { ell(0, 6, 120, 18, 'rgba(0,0,0,.25)', 0);
  for (const d of [-1, 1]) limb([[d * 45, -60], [d * 55, 0]], INK, 26);
  box(-105, -300, 210, 250, 100, col, 10); eye(-42, -215, 27); eye(42, -215, 27);
  limb([[-30, -150], [0, -135], [30, -150]], INK, 8); for (const d of [-1, 1]) limb([[d * 100, -170], [d * 165, -110]], col, 24);
  hat(); }); tag(x, y + 62, label, '#fff6e6', 36, 330); }
function B() {
  fill(grad(0, 0, 0, 700, ['#ffb56b', '#ffd9a0', '#ffeecb']));
  ell(960, 230, 130, 130, '#fff2a8', 0); glow(960, 230, 380, 'rgba(255,240,160,.5)');
  [[0, '#e9a05c', 330], [300, '#7fb7a6', 420], [1320, '#d97a7a', 400], [1630, '#8f8fc4', 320]].forEach(([x, c, h], i) => { box(x, 700 - h, 300, h + 40, 10, c, 9); for (let k = 0; k < 2; k++) for (let j = 0; j < 2; j++) box(x + 45 + j * 130, 740 - h + k * 120, 80, 80, 8, '#fff6e6', 7); poly([[x - 15, 700 - h], [x + 150, 620 - h], [x + 315, 700 - h]], '#8a4e3a', 9); });
  limb([[0, 190], [500, 260], [960, 200], [1450, 270], [1920, 190]], '#3a2f2a', 5); [180, 420, 700, 1230, 1500, 1760].forEach((x, i) => { const y = 232 + (i % 3) * 14; ell(x, y + 36, 30, 38, ['#e8484c', '#ffd24a', '#4c9a72'][i % 3], 7); });
  box(690, 420, 540, 300, 14, '#f6e2b8', 10); poly([[660, 420], [960, 300], [1260, 420]], '#c2553f', 10); box(780, 450, 360, 90, 12, '#2f5d4a', 8); words('TẠP HÓA KÝ ỨC', 960, 498, 40, '#fff6e6'); for (let i = 0; i < 6; i++) box(720 + i * 85, 580, 60, 90, 14, ['#bfe4f4', '#ffd24a', '#f4a6b8'][i % 3], 6);
  box(0, 730, 1920, 350, 0, '#b9a79a', 8); for (let i = 0; i < 12; i++) limb([[i * 180, 735], [960 + (i * 180 - 960) * 1.7, 1080]], '#9a887c', 4);
  resident(400, 940, 1, '#e8484c', () => { box(-80, -345, 160, 50, 20, '#3f6b3f', 8); box(-95, -305, 190, 18, 8, '#2f4f2f', 6); }, 'BÁC BẢO VỆ SỢ');
  resident(960, 950, 1, '#6fb0d8', () => { for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 42, -215, 40, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); } ell(0, -320, 52, 42, '#4a3a5a', 8); }, 'CÔ GIỮ TRÍ NHỚ');
  resident(1520, 940, 1, '#f6b04a', () => { poly([[-90, -290], [0, -420], [90, -290]], '#7d6bb0', 8); ell(0, -420, 20, 20, '#ffd24a', 6); }, 'THẰNG BÉ THÈM');
  words('XÓM NÃO', 960, 130, 130, '#fff6e6', 20);
}
// C: shadow-puppet history theatre, lit from behind by a lantern
function C() {
  fill('#1c1017');
  box(150, 90, 1620, 860, 8, '#f3d9a0', 0); glow(960, 420, 900, 'rgba(255,190,90,.65)'); glow(960, 420, 420, 'rgba(255,240,200,.7)');
  const S = '#2a1620';
  const flat = (pts) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = S; ctx.fill(); };
  const disc = (x, y, rx, ry = rx) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = S; ctx.fill(); };
  const rod = (pts, w) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = S; ctx.lineWidth = w; ctx.stroke(); };
  flat([[150, 950], [150, 800], [520, 780], [760, 830], [1770, 815], [1770, 950]]);
  for (const [x, h] of [[240, 380], [1700, 430], [1600, 300]]) { rod([[x, 810], [x + 20, 810 - h]], 18); for (let i = 0; i < 5; i++) rod([[x + 20, 810 - h], [x + 20 + Math.cos(i * 1.4 - 2.9) * 110, 810 - h + Math.sin(i * 1.4 - 2.9) * 70 + 30]], 14); }
  // war elephant with rider
  disc(1250, 600, 220, 150); disc(1005, 520, 112, 118); for (const x of [1120, 1200, 1340, 1410]) rod([[x, 650], [x, 815]], 62); rod([[1455, 570], [1520, 690]], 16);
  rod([[940, 560], [880, 650], [870, 750], [905, 800], [955, 790]], 48); rod([[950, 590], [860, 600], [800, 560]], 20);
  ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = '#d6ad6c'; ctx.beginPath(); ctx.ellipse(1080, 530, 62, 92, -.2, -1.9, 1.9); ctx.stroke(); ctx.restore(); ell(975, 490, 11, 11, '#f3d9a0', 0);
  flat([[1150, 465], [1350, 465], [1330, 395], [1170, 395]]); disc(1250, 270, 46); flat([[1205, 315], [1295, 315], [1320, 400], [1180, 400]]); flat([[1185, 250], [1250, 185], [1315, 250]]); rod([[1285, 340], [1390, 300]], 22); rod([[1400, 430], [1360, 130]], 10); flat([[1360, 130], [1500, 175], [1374, 235]]);
  for (let i = 0; i < 4; i++) { const x = 330 + i * 130; disc(x, 640, 32); flat([[x - 34, 668], [x + 34, 668], [x + 50, 750], [x - 50, 750]]); rod([[x - 20, 745], [x - 34, 815]], 22); rod([[x + 20, 745], [x + 36, 815]], 22); rod([[x + 40, 760], [x + 62, 540]], 9); flat([[x + 50, 545], [x + 63, 505], [x + 76, 545]]); flat([[x - 46, 628], [x, 586], [x + 46, 628]]); }
  box(100, 40, 1720, 60, 12, '#7a2c2c', 8); box(100, 940, 1720, 90, 12, '#7a2c2c', 8); for (const x of [130, 1790]) box(x - 40, 60, 80, 920, 14, '#5a1f22', 8);
  for (const x of [330, 1590]) { rod([[x, 100], [x, 160]], 6); ell(x, 220, 62, 72, '#e8484c', 8); glow(x, 220, 160, 'rgba(255,120,80,.45)'); box(x - 34, 140, 68, 22, 8, '#ffd24a', 6); }
  words('SỬ KỂ BẰNG BÓNG', 800, 190, 88, '#fff6e6', 18);
}
window.renderFrame = f => [A, B, C][Math.round(f) % 3]();
