const TOTAL = 2488;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(l1).width; ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, 138); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSKY = (f, a = '#8fd0f0', b = '#e8f4d8', gr = '#b9d98a') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 330, 70, 70, '#fff1a6', 0); for (const [x, y, s] of [[200, 560, 1], [760, 700, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1250, 1700, 900, 0, gr, 8); box(-300, 1250, 1700, 60, 0, 'rgba(0,0,0,.08)', 0); };
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZARC = (f, a, b, x0, y0, x1, y1, h) => { const p = prog(f, a, b); return [lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * h, p]; };
// họ hàng: người lớn cùng kiểu với Tí
HATS.zbun = () => { HATS.hair(); ell(0, -150, 46, 46, '#2f2430', 7); };
Object.assign(LOOK, {
  zbac: { shirt: '#5b8a5e', cloth: '#5a4a3a', hat: () => HATS.hair() },
  zdi: { shirt: '#8a6bb0', cloth: '#3f4a5c', hat: () => HATS.zbun() },
  zcon: { shirt: '#3f74b5', cloth: '#2f3a4c', hat: () => HATS.hair() },
});
const ZREL = (x, y, s, kind, o = {}) => P(x, y, s, kind, { seed: kind.length * 3 + 1, ...o });
const ZCALP = (x, y, s, day, rot = 0) => at(x, y, s, () => { box(-150, -180, 300, 360, 18, '#fff6e6', 9); box(-150, -180, 300, 84, 18, '#c23b3f', 9); words('MÙNG', 0, -138, 52, '#fff6e6'); words(day, 0, 28, 210, INK); }, rot);
const ZCASE = (x, y, s) => at(x, y, s, () => { limb([[-44, -170], [-44, -230], [44, -230], [44, -170]], '#4d535e', 14); box(-110, -170, 220, 170, 18, '#b9403f', 9); box(-110, -110, 220, 22, 0, 'rgba(255,255,255,.25)', 0); ell(-70, 4, 16, 12, INK, 3); ell(70, 4, 16, 12, INK, 3); });
const ZCOINX = (x, y) => coin(x, y, 1);
const ZARROW = (x1, y1, x2, y2, col = '#e8484c', w = 22) => { limb([[x1, y1], [x2, y2]], col, w); const a = Math.atan2(y2 - y1, x2 - x1), L = 70; poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6); };
const ZRINGS = (x, y, s) => at(x, y, s, () => { for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 28, 0, 44, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = '#ffd24a'; ctx.stroke(); } });
const ZHEART = (x, y, s, rot = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-80, -10, -50, -80, 0, -34); ctx.bezierCurveTo(50, -80, 80, -10, 0, 40); paint('#e8484c', 7); }, rot);
const ZBUS = (x, y, s) => at(x, y, s, () => { box(-330, -300, 660, 280, 40, '#e8b43c', 10); for (let i = 0; i < 4; i++) box(-290 + i * 140, -260, 110, 100, 12, '#cfeaff', 7); box(-330, -140, 660, 28, 0, '#b9403f', 0); ell(-190, -20, 56, 56, '#3f3a46', 9); ell(190, -20, 56, 56, '#3f3a46', 9); ell(-190, -20, 22, 22, '#c9ccd4', 5); ell(190, -20, 22, 22, '#c9ccd4', 5); });
const ZTICKET = (x, y, s, rot = 0) => at(x, y, s, () => { box(-90, -48, 180, 96, 14, '#fff6e6', 7); poly([[-20, -48], [-20, 48]], null, 5, true); words('VÉ', 50, 4, 44, INK); }, rot);
const ZBULB = (x, y, s, f) => at(x, y, s, () => { for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + f * .01; limb([[Math.cos(a) * 150, Math.sin(a) * 150 - 20], [Math.cos(a) * (200 + 14 * Math.sin(f * .2 + i)), Math.sin(a) * (200 + 14 * Math.sin(f * .2 + i)) - 20]], '#ffe45e', 12); } ell(0, -20, 105, 105, '#fff1a6', 10); box(-48, 70, 96, 70, 14, '#8a909c', 9); poly([[-26, -10], [-10, 36], [10, -10], [26, 36]], null, 6, true); });
const ZTROPHY = (x, y, s) => at(x, y, s, () => { box(-70, -150, 140, 130, 40, '#ffd24a', 8); box(-30, -20, 60, 60, 6, '#f2b632', 7); box(-70, 40, 140, 36, 10, '#8a5233', 8); star(0, -88, 34, '#fff6e6', 4); });
const ZLAPTOP = (x, y, s) => at(x, y, s, () => { box(-120, -150, 240, 150, 14, '#3a4258', 9); box(-100, -134, 200, 118, 8, '#9fd0f5', 0); words('</>', 0, -76, 56, INK); box(-150, 0, 300, 28, 12, '#8a909c', 8); });
const ZDOTS = (n, cx, cy, cols, gap, r, col, f, a) => { for (let i = 0; i < n; i++) { const x = cx + ((i % cols) - (cols - 1) / 2) * gap, y = cy + Math.floor(i / cols) * gap; const p = pop(f, a + i * 1.3, 6); if (p > 0) ell(x, y, r * p, r * p, col, 4); } };

// ---------- cảnh ----------
// 1. móc: học thuộc bài trước khi về quê
V(0, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCASE(840, 1320, 1.3);
  TI(250, 1330, .85, { expr: 'strain', arms: 'hold', f });
  paper(560, 1010, .62, '', f, 4, -.1 + Math.sin(f * .3) * .02);
  sweat(300, 790, f, 0); sweat(190, 810, f, 2);
  const s = 1 + .03 * Math.sin(f * .3);
  big('HỌC BÀI', 540, 330, s, 190, '#fff6e6', -.03);
  big('TRƯỚC KHI VỀ QUÊ', 540, 530, s, 92, '#ffe45e', .02);
});
// 2. không phải bài thi, là bài trả lời
V(78, f => {
  ZROOM('#e6f0d6', '#a9c488', 1300);
  TI(250, 1330, .85, { expr: f < 112 ? 'flat' : 'smug', arms: f < 112 ? 'shrug' : 'point', f });
  at(640, 760, 1, () => { box(-290, -180, 580, 360, 22, '#fff6e6', 11); G(0, -60, 1, 'BÀI THI', '#cfeaff', 90); });
  cross(f, 92, 640, 700, 150);
  const q = pop(f, 112); if (q > 0) at(640, 1020, q, () => { G(0, 0, 1, 'BÀI TRẢ LỜI', '#c9f0c0', 76); });
});
// 3. theo bài trên báo
V(150, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const s = pop(f, 154);
  at(560, 760, s, () => { box(-300, -330, 600, 660, 18, '#fff6e6', 11); box(-260, -290, 520, 90, 10, '#3f74b5', 8); words('BÁO', 0, -246, 64, '#fff6e6'); for (let i = 0; i < 7; i++) limb([[-240, -140 + i * 64], [-240 + (i % 3 === 2 ? 280 : 470) * prog(f, 166 + i * 4, 182 + i * 4), -140 + i * 64]], '#8a909c', 14); }, -.03);
  TI(230, 1330, .85, { expr: 'happy', arms: 'think', f });
  const q = pop(f, 212); if (q > 0) at(840, 1100, q, () => { box(-190, -150, 380, 300, 26, '#fff6e6', 9); words('KỊCH BẢN', 0, -80, 62, INK); for (let i = 0; i < 3; i++) at(-100 + i * 100, 40, .32, () => { box(-60, -70, 120, 140, 10, '#fff6e6', 7); box(-60, -70, 120, 36, 10, '#c23b3f', 7); words(String(i + 1), 0, 30, 70, INK); }); });
  ZSRC(f, 150, 294, 'Nguồn: báo VnExpress');
});
// 4. mùng một
V(294, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCALP(200, 580, .9 * pop(f, 296), '1', -.05);
  TI(200, 1330, .8, { expr: 'strain', arms: 'hang', f }); sweat(255, 800, f, 1);
  ZREL(830, 1330, .85, 'zbac', { expr: 'smug', arms: 'point', f });
  ZBUB(680, 600, 640, ['LÀM CÔNG TY', 'NÀO RỒI?'], '#c9f0c0', f < 357 ? pop(f, 326) : 0);
  ZBUB(680, 600, 640, ['CÓ TO', 'KHÔNG?'], '#c9f0c0', pop(f, 357));
});
// 5. mùng hai
V(391, f => {
  ZROOM('#ece0f5', '#a899c8', 1300);
  ZCALP(200, 580, .9 * pop(f, 393), '2', .05);
  TI(170, 1330, .8, { expr: 'strain', arms: 'hang', f }); sweat(225, 800, f, 1);
  ZREL(560, 1330, .85, 'zdi', { expr: 'smug', arms: 'point', f });
  if (f >= 459) { ZREL(930, 1330, .7, 'zcon', { expr: 'happy', arms: 'up', f }); ZTROPHY(1010, 1010, 1.0 * pop(f, 462)); ZLAPTOP(850, 1330, .85); }
  ZBUB(660, 600, 700, ['LƯƠNG THÁNG', 'BAO NHIÊU?'], '#f3e0ff', f < 459 ? pop(f, 428) : 0);
  ZBUB(660, 580, 700, ['CON NHÀ', 'NGƯỜI TA'], '#ffe9a0', pop(f, 459));
});
// 6. mùng ba
V(524, f => {
  ZROOM('#fde3e3', '#c89a9a', 1300);
  ZCALP(200, 580, .9 * pop(f, 526), '3', -.04);
  TI(170, 1330, .8, { expr: 'shock', arms: 'cheek', f }); sweat(225, 800, f, 1);
  [['zbac', 470], ['zdi', 650], ['zcon', 830], ['zdi', 1000]].forEach(([k, x], i) => ZREL(x, 1330, .68, k, { expr: i % 2 ? 'smug' : 'happy', arms: 'point', f }));
  ZBUB(660, 560, 640, ['BAO GIỜ', 'CƯỚI?'], '#fff6e6', pop(f, 557), 76);
  ZRINGS(940, 460, 1.4 * pop(f, 563));
});
// 7. ba ngày, ba câu hỏi, ba tờ lịch
V(591, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  [['1', 250, 640, -.1, 591, '#ffe9a0'], ['2', 540, 720, 0, 603, '#f3e0ff'], ['3', 830, 640, .1, 612, '#fde3e3']].forEach(([d, x, y, r, a], i) => {
    const s = pop(f, a, 12), al = f >= 653 ? 1 : 0, rr = al ? r * (1 - prog(f, 653, 668)) : r;
    ZCALP(x, y, 1.0 * s, d, rr);
    if (f > a + 10) at(x + 140, y - 200, pop(f, a + 12), () => words('?', 0, 0, 110, '#ffe45e', 22));
  });
  G(540, 340, 1 + .02 * Math.sin(f * .2), f < 653 ? 'BA NGÀY, BA CÂU' : 'KHÔNG LỆCH NGÀY NÀO', f < 653 ? '#fff6e6' : '#c9f0c0', f < 653 ? 76 : 60);
  TI(540, 1330, .6, { expr: f < 629 ? 'shock' : 'flat', arms: f < 629 ? 'cheek' : 'shrug', f });
});
// 8. như phỏng vấn xin việc
V(696, f => {
  ZROOM('#dfe6f0', '#9aa8bc', 1300);
  [480, 680, 880].forEach((x, i) => ZREL(x, 1130, .7, ['zbac', 'zdi', 'zcon'][i], { expr: 'smug', arms: 'cross', f }));
  box(330, 1090, 640, 120, 20, '#8a5233', 10);
  TI(200, 1330, .85, { expr: 'strain', arms: 'hold', f }); sweat(255, 800, f, 3);
  G(540, 340, K(f, 698, 6), 'PHỎNG VẤN XIN VIỆC', '#fff6e6', 62);
  G(540, 450, K(f, 741, 6), 'ỨNG VIÊN: BẠN', '#cfeaff', 56);
  G(540, 550, K(f, 770, 6), 'HỘI ĐỒNG: CẢ HỌ', '#fde3e3', 56);
  const q = pop(f, 817); if (q > 0) { at(840, 700, q, () => { G(0, 0, 1, 'LƯƠNG', '#ffe9a0', 56); ZCOINX(0, 110); }); cross(f, 826, 840, 810, 80); }
});
// 9. nói cho công bằng
V(871, f => {
  ZROOM('#e6f0d6', '#a9c488', 1300);
  const s = pop(f, 873);
  TI(220, 1330, .85, { expr: 'happy', arms: 'think', f });
  at(640, 760, s, () => { box(-340, -260, 680, 520, 30, '#fff6e6', 11); words('KỊCH BẢN', 0, -170, 72, INK); words('CỦA MỘT NGƯỜI', 0, -90, 62, INK); for (let i = 0; i < 3; i++) at(-190 + i * 190, 80, .4 * pop(f, 933 + i * 6), () => { box(-60, -70, 120, 140, 10, '#fff6e6', 7); box(-60, -70, 120, 36, 10, '#c23b3f', 7); words(String(i + 1), 0, 30, 70, INK); }); });
});
V(978, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  [[200, 3], [540, 1], [880, 0]].forEach(([x, n], i) => { const k = pop(f, 982 + i * 6); at(x, 1250, .55 * k, () => { house(0, 0, 1, true); }); for (let j = 0; j < 3; j++) if (j < n) at(x - 70 + j * 70, 880 + (j % 2) * 60, .95 * pop(f, 1000 + i * 8 + j * 5), () => { box(-52, -42, 104, 84, 30, '#fff6e6', 7); words('?', 0, 4, 60, INK); }); else if (i === 2 && j === 0) at(x, 920, pop(f, 1010), () => ZHEART(0, 0, 1)); });
  G(540, 340, K(f, 980, 6), 'KHÔNG PHẢI NHÀ NÀO', '#fff6e6', 58);
  G(540, 430, K(f, 984, 6), 'HỎI ĐỦ BA CÂU', '#ffe9a0', 58);
});
// 10. vì sao ngại về quê
V(1050, f => {
  ZSKY(f, '#9fb8d8', '#e6eef6', '#b8c0a8');
  ZBUS(680, 1290, 1.1);
  TI(250, 1330, .85, { expr: 'strain', arms: 'hold', f }); ZCASE(430, 1325, 1.0);
  at(250, 650 + Math.sin(f * .15) * 10, pop(f, 1058), () => words('?', 0, 0, 260, '#ffe45e', 26));
  G(540, 380, K(f, 1052, 6), 'VÌ SAO NGẠI VỀ QUÊ?', '#fff6e6', 58);
});
// 11. khảo sát tự nguyện
V(1106, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  at(540, 800, pop(f, 1108), () => { box(-330, -400, 660, 800, 26, '#8a5233', 11); box(-290, -360, 580, 720, 14, '#fff6e6', 8); box(-90, -430, 180, 70, 14, '#8a909c', 8); });
  ZDOTS(48, 540, 560, 8, 62, 22, '#4c9a72', f, 1184);
  G(540, 360, K(f, 1140, 6), 'KHẢO SÁT TỰ NGUYỆN', '#cfeaff', 56);
  const n = Math.round(5000 * prog(f, 1184, 1216)), t = (n >= 5000 ? '5.000' : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')) + (n >= 5000 ? '+' : '');
  if (f >= 1184) big(t, 540, 1040, 1, 150, '#ffe45e', -.02);
  TI(160, 1330, .7, { expr: 'happy', arms: 'wave', f });
  ZSRC(f, 1106, 1235, 'Nguồn: báo VnExpress');
});
// 12. hai lý do
V(1235, f => {
  ZROOM('#fff0d6', '#d9b88a', 1300);
  const a = pop(f, 1240), b = pop(f, 1290);
  at(540, 620, a, () => { box(-440, -170, 880, 340, 30, '#fff6e6', 11); words('ÁP LỰC TIỀN BẠC', 0, -100, 64, INK); for (let i = 0; i < 5; i++) ZCOINX(-200 + i * 100, 10 + (i % 2) * 20); });
  at(540, 1040, b, () => { box(-440, -170, 880, 340, 30, '#fff6e6', 11); words('CÂU HỎI ĐỜI TƯ', 0, -100, 64, INK); for (let i = 0; i < 3; i++) at(-250 + i * 250, 40, 1, () => { box(-90, -60, 180, 120, 36, '#cfeaff', 8); words('?', 0, 6, 90, INK); }); });
});
// 13. khảo sát không đại diện
V(1353, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  at(540, 900, pop(f, 1355), () => { ell(0, 0, 330, 330, '#d9eed0', 11); for (let i = 0; i < 34; i++) { const a = rnd(i) * TAU, r = Math.sqrt(rnd(i + 50)) * 290; ell(Math.cos(a) * r, Math.sin(a) * r, 12, 12, 'rgba(120,130,150,.5)', 0); } for (let i = 0; i < 9; i++) ell(-150 + (i % 3) * 36, -150 + Math.floor(i / 3) * 36, 13, 13, '#4c9a72', 4); });
  G(540, 400, K(f, 1355, 6), f < 1379 ? 'KHẢO SÁT TỰ NGUYỆN' : 'KHÔNG ĐẠI DIỆN', f < 1379 ? '#cfeaff' : '#fde3e3', 60);
  if (f >= 1379) cross(f, 1384, 540, 900, 150);
});
// 14. bạn không phải người duy nhất
V(1423, f => {
  ZROOM('#fff0d6', '#d9b88a', 1300);
  [[130, 'zbac'], [330, 'zdi'], [750, 'zcon'], [950, 'zdi']].forEach(([x, k], i) => { const s = pop(f, 1440 + i * 8); ZREL(x, 1330, .66 * s, k, { expr: 'strain', arms: 'hold', f, seed: i }); if (s > 0) { ZTICKET(x, 1090, .45 * s, .3); sweat(x + 10, 800, f, i); } });
  TI(540, 1330, .8, { expr: 'strain', arms: 'hold', f }); sweat(595, 800, f, 5); ZTICKET(540, 1070, .55, .2);
  G(540, 380, K(f, 1425, 6), 'KHÔNG CHỈ MỘT MÌNH BẠN', '#fff6e6', 56);
  const q = pop(f, 1516); if (q > 0) at(540, 560, q, () => words('LO', 0, 0, 130, '#ffe45e', 26));
});
// 15. quan tâm vụng về
V(1556, f => {
  ZROOM('#fde3e3', '#c89a9a', 1300);
  ZREL(840, 1330, .85, 'zdi', { expr: 'happy', arms: 'up', f });
  const [hx, hy, p] = ZARC(f, 1566, 1606, 790, 780, 250, 800, 160); if (p < 1) ZHEART(hx, hy, 1.4, p * 6);
  const bump = f >= 1606 ? Math.sin((f - 1606) * .7) * 12 * (1 - prog(f, 1606, 1626)) : 0;
  TI(220, 1330, .85, { expr: f >= 1606 ? 'shock' : 'flat', arms: f >= 1606 ? 'flail' : 'hang', f, tilt: bump * .01 });
  if (f >= 1606) { burst(250, 780, 80, prog(f, 1606, 1630), '#fff6a0'); }
  G(540, 400, K(f, 1558, 6), 'QUAN TÂM HƠI VỤNG', '#fff6e6', 62);
});
// 16. bị chấm điểm giữa bàn cỗ
V(1634, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  [[300, 'zbac'], [540, 'zdi'], [780, 'zcon']].forEach(([x, k], i) => { ZREL(x, 1150, .7, k, { expr: 'smug', arms: 'hold', f, seed: i }); const sw = pop(f, 1690 + i * 6); at(x, 700, sw, () => { box(-70, -50, 140, 100, 14, '#fff6e6', 8); words(['?', '✖', '?'][i], 0, 6, 70, INK); }); });
  box(100, 1120, 880, 150, 30, '#a8663c', 10);
  dish(300, 1128, .8, 0); dish(540, 1128, .8, 1); dish(780, 1128, .8, 2);
  TI(540, 1330, .55, { expr: 'strain', arms: 'hang', f }); 
  G(540, 360, K(f, 1636, 6), 'CHẤM ĐIỂM GIỮA BÀN CỖ', '#fff6e6', 56);
});
// 17. một cách đơn giản
V(1731, f => {
  ZROOM('#fff7c9', '#d9c88a', 1300);
  ZBULB(540, 760 + Math.sin(f * .1) * 10, 1.5 * pop(f, 1735), f);
  TI(540, 1330, .8, { expr: 'smug', arms: 'thumb', f });
  G(540, 330, K(f, 1733, 6), 'MỘT CÁCH ĐƠN GIẢN', '#ffe45e', 64);
});
// 18. chuẩn bị một câu trả lời ngắn
V(1807, f => {
  ZROOM('#e6f0d6', '#a9c488', 1300);
  at(430, 760, pop(f, 1809), () => { box(-330, -380, 660, 760, 20, '#ffe9a0', 11); words('CÂU TRẢ LỜI', 0, -300, 64, INK); });
  [['NGẮN', 1812, '✔'], ['THẬT', 1855, '✔'], ['KHÔNG KHOE', 1865, '✖'], ['KHÔNG GIẢI THÍCH', 1896, '✖']].forEach(([t, a, m], i) => { const s = pop(f, a); if (s > 0) at(430, 520 + i * 150, s, () => { words(m, -250, 4, 70, m === '✔' ? '#1f7a43' : '#c23b3f'); ctx.font = '900 56px Arial'; words(t, 30, 6, 56, INK); }); });
  TI(900, 1330, .75, { expr: 'happy', arms: 'think', f });
});
// 19. ví dụ
V(1935, f => {
  ZROOM('#dfe6f0', '#9aa8bc', 1300);
  TI(210, 1330, .85, { expr: 'happy', arms: 'hold', f });
  ZREL(870, 1330, .85, 'zdi', { expr: 'smug', arms: 'cross', f });
  G(540, 330, K(f, 1937, 6), 'VÍ DỤ', '#ffe45e', 70);
  ZBUB(560, 520, 760, ['CÔNG VIỆC VẪN ỔN'], '#c9f0c0', pop(f, 1955));
  ZBUB(600, 720, 900, ['NĂM NAY CON ĐANG', 'HỌC THÊM THỨ MỚI'], '#cfeaff', pop(f, 1983), 50);
});
// 20. rồi cười, chuyển chủ đề
V(2044, f => {
  ZROOM('#fff0d6', '#d9b88a', 1300);
  TI(230, 1330, .85, { expr: 'happy', arms: 'point', f });
  box(560, 1120, 520, 130, 26, '#a8663c', 10); dish(700, 1128, .8, 0); dish(930, 1128, .8, 3);
  ZARROW(470, 960, 640, 1060, '#e8484c', 16);
  G(540, 380, K(f, 2046, 6), 'RỒI CƯỜI', '#ffe45e', 90);
  G(540, 520, K(f, 2056, 6), 'CHUYỂN CHỦ ĐỀ', '#fff6e6', 66);
});
// 21. món này ai nấu vậy ạ
V(2099, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  box(60, 1110, 960, 150, 30, '#a8663c', 10); dish(240, 1118, .85, 0); dish(540, 1118, .85, 1); dish(820, 1118, .85, 2);
  TI(240, 1070, .5, { expr: 'happy', arms: 'point', f });
  ZREL(850, 1050, .55, 'zdi', { expr: f >= 2133 ? 'happy' : 'smug', arms: f >= 2133 ? 'clap' : 'hold', f });
  ZBUB(540, 560, 900, ['MÓN NÀY AI', 'NẤU VẬY Ạ?'], '#fff6e6', f < 2133 ? pop(f, 2099) : 0, 66);
  ZBUB(540, 560, 700, ['NGON QUÁ!'], '#ffe9a0', pop(f, 2133), 80);
  if (f >= 2133) for (let i = 0; i < 5; i++) { const q = ((f - 2133 + i * 9) % 45) / 45; ZHEART(500 + i * 90, 880 - q * 200, .6 * (1 - q * .4)); }
});
// 22. cười trừ là một kỹ năng
V(2167, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  at(540, 600, pop(f, 2169), () => { ell(0, 0, 250, 250, '#c23b3f', 12); ell(0, 0, 200, 200, '#fff6e6', 8); ell(-60, -40, 14, 14, INK, 0); ell(60, -40, 14, 14, INK, 0); limb([[-80, 40], [0, 90], [80, 40]], INK, 12); words('KỸ NĂNG', 0, 150, 56, INK); poly([[-100, 230], [-140, 300], [-70, 280]], '#c23b3f', 8); poly([[100, 230], [140, 300], [70, 280]], '#c23b3f', 8); });
  const q = pop(f, 2175); if (q > 0) big('CƯỜI TRỪ', 540, 990, q, 110, '#fff6e6', -.02);
  for (let i = 0; i < 6; i++) { const a = f * .02 + i * TAU / 6; star(540 + Math.cos(a) * 340, 600 + Math.sin(a) * 340, 22, '#fff1a6', 4); }
  if (f >= 2211) [['zbac', 150], ['zdi', 400], ['zcon', 680], ['zdi', 930]].forEach(([k, x], i) => ZREL(x, 1330, .4 * pop(f, 2214 + i * 5), k, { expr: 'happy', arms: 'thumb', f, seed: i }));
});
// 23. ba tờ lịch rồi cũng qua
V(2276, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a');
  [['1', 200, 2282], ['2', 540, 2294], ['3', 880, 2306]].forEach(([d, x, a], i) => { const p = prog(f, a + 12, a + 40); if (p < 1) ZCALP(x + p * (i - 1) * 60, 640 + p * p * 900, .8 * (1 - .3 * p), d, p * (i - 1) * .8); });
  TI(540, 1330, .85, { expr: 'happy', arms: 'up', f });
  G(540, 380, K(f, 2278, 6), 'RỒI CŨNG QUA', '#fff6e6', 76);
});
// 24. kết: bạn sẽ nhắn cho họ câu gì
V(2334, f => {
  ZROOM('#dfe6f0', '#9aa8bc', 1300);
  TI(190, 1330, .85, { expr: 'strain', arms: 'hold', f }); ZCASE(80, 1325, .9);
  NA(890, 1330, .85, { expr: 'strain', arms: 'hold', f }); ZCASE(1000, 1325, .9);
  phone(190, 560 + Math.sin(f * .1) * 8, .7, [], -.1); phone(890, 560 + Math.sin(f * .1 + 2) * 8, .7, [], .1);
  at(540, 780, pop(f, 2436), () => { box(-250, -150, 500, 300, 60, '#fff6e6', 11); for (let i = 0; i < 3; i++) ell(-90 + i * 90, 0 + Math.sin(f * .3 + i) * 12, 26, 26, '#8a909c', 0); });
  G(540, 310, K(f, 2336, 6), 'GỬI AI CÂU GÌ?', '#ffe45e', 76);
  for (let i = 0; i < 4; i++) { const q = ((f - 2436 + i * 14) % 60) / 60; if (f > 2436) ZHEART(380 + i * 110, 620 - q * 150, .5 * (1 - q * .5)); }
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [294, 591, 696, 1050, 1556, 2276]);
