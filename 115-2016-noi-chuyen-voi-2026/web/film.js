const TOTAL = 2626;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZGLASS = () => { for (const d of [-1, 1]) ell(d * 48, -4, 34, 30, null, 6); limb([[-14, -4], [14, -4]], INK, 6); };
Object.assign(LOOK, {
  t16: { shirt: '#4c8ac0', cloth: '#3b4f6c', hat: () => HATS.hair() },
  t26: { shirt: '#f08a3c', cloth: '#3b5f9c', hat: () => HATS.cowlick(), face: () => ZGLASS() },
});
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 76, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 132 : 134); if (l2) ctx.fillText(l2, 44, 196); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZCITY = (f, top = '#2f3560', bot = '#6a5a9c', lit = 1, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * drift) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZRAYS = (f, cx, cy, a = .13, n = 9, sp = .004) => { for (let i = 0; i < n; i++) { const t = i * TAU / n + f * sp, w = .5 * TAU / n; poly([[cx, cy], [cx + Math.cos(t) * 1500, cy + Math.sin(t) * 1500], [cx + Math.cos(t + w) * 1500, cy + Math.sin(t + w) * 1500]], `rgba(255,246,200,${a})`, 0); } };
const ZDOTS = (f, n = 14, col = 'rgba(255,255,255,.28)', top = 120, bot = 1300) => { for (let i = 0; i < n; i++) { const sp = 1.1 + (i % 4) * .5, y = bot - ((f * sp + i * 97) % (bot - top)), x = 60 + (i * 211) % 960 + Math.sin(f * .04 + i) * 24; ell(x, y, 9 + (i % 3) * 5, 9 + (i % 3) * 5, col, 0); } };
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
// ghế nhìn ngang, người ngồi nhìn thẳng; dir=1: lưng ghế bên trái
const ZSIT = (x, fl, s, kind, dir = 1, o = {}) => {
  const y0 = fl - 262 * s, cloth = LOOK[kind].cloth;
  at(x, y0, s, () => { box(-dir * 118 - 22, -330, 44, 360, 14, '#8a6a4a', 9); });
  P(x, y0 + 235 * s, s, kind, { noLegs: true, seed: 4, f: o.f || 0, expr: o.expr || 'flat', arms: o.arms || 'hang', tilt: o.tilt || 0 });
  at(x, y0, s, () => {
    box(-125, 0, 250, 34, 12, '#a8805a', 9);
    for (const d of [-1, 1]) limb([[d * 100, 34], [d * 104, 262]], '#6d4f36', 18);
    for (const d of [-1, 1]) { limb([[d * 38, -8], [d * 62, 24], [d * 52, 250]], cloth, 38); ell(d * 52 + dir * 20, 258, 40, 16, '#3a2a22', 5); }
  });
};
const ZCHAIR = (x, fl, s, dir = 1, a = 1) => { const y0 = fl - 262 * s; ctx.save(); ctx.globalAlpha = a; at(x, y0, s, () => { box(-dir * 118 - 22, -330, 44, 360, 14, '#8a6a4a', 9); box(-125, 0, 250, 34, 12, '#a8805a', 9); for (const d of [-1, 1]) limb([[d * 100, 34], [d * 104, 262]], '#6d4f36', 18); }); ctx.restore(); };
const ZHEART = (x, y, s, col = '#e8484c') => at(x, y, s, () => { ell(-30, -20, 38, 38, col, 7); ell(30, -20, 38, 38, col, 7); poly([[-64, -6], [0, 72], [64, -6]], col, 7); });
const ZCAL = (x, y, s, t, col, rot = 0) => at(x, y, s, () => { box(-150, -170, 300, 340, 20, '#fff6e6', 9); box(-150, -170, 300, 100, 20, col, 9); words(t, 0, -118, 80, '#fff6e6'); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) box(-110 + c * 58, -40 + r * 62, 44, 44, 8, '#efe8f3', 5); }, rot);
const ZHOME = (x, y, s, f = 0) => at(x, y, s, () => { box(-150, -200, 300, 200, 10, '#f0b070', 9); poly([[-200, -190], [0, -330], [200, -190]], '#c23b3f', 9); box(-40, -130, 80, 130, 8, '#6d4226', 8); for (const d of [-1, 1]) box(d * 90 - 25, -150, 50, 50, 6, '#fff1a6', 6); });
const ZBRIEF = (x, y, s) => at(x, y, s, () => { poly([[-34, -70], [-34, -104], [34, -104], [34, -70]], null, 9, true); box(-110, -70, 220, 140, 18, '#8a5a34', 9); box(-110, -8, 220, 14, 0, '#d9a566', 4); box(-14, -22, 28, 30, 6, '#ffd24a', 5); });
const ZPOP = (f, a, d = 0) => pop(f, a + d);
const ZFILE = (x, y, s, rot = 0) => at(x, y, s, () => { box(-90, -120, 180, 240, 14, '#fff6e6', 9); for (let i = 0; i < 5; i++) box(-60, -86 + i * 36, i === 4 ? 70 : 120, 14, 5, '#8a909c', 0); }, rot);
const ZTRI = (x, y, s, f) => { ctx.save(); ctx.translate(x, y); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, 0, 70 + i * 50 + ((f * 2) % 50), -.7, .7); ctx.lineWidth = 12; ctx.strokeStyle = `rgba(255,246,200,${.8 - i * .22})`; ctx.stroke(); } ctx.restore(); };

// ---------- cảnh ----------
// 1. móc: hai bản của bạn ngồi đối diện, điện thoại quay giữa hai ghế
V(0, f => {
  ZROOM('#d8b98c', '#a8805a', 1320); ZRAYS(f, 540, 800, .12, 9, .006); ZDOTS(f, 10);
  const e = easeOut(prog(f, 0, 22));
  ZSIT(270 - (1 - e) * 110, 1320, .8, 't16', 1, { f, expr: 'happy', arms: 'hold', tilt: .06 });
  ZSIT(810 + (1 - e) * 110, 1320, .8, 't26', -1, { f, expr: 'smug', arms: 'hold', tilt: -.06 });
  for (const d of [-1, 0, 1]) limb([[540, 1140], [540 + d * 70, 1320]], '#6d4f36', 12);
  phone(540, 1000, .5, [], 0);
  if (Math.floor(f / 12) % 2 === 0) ell(500, 880, 10, 10, '#e8484c', 0);
  G(270, 690, pop(f, 4), '2016', '#cfe3ef', 70); G(810, 690, pop(f, 10), '2026', '#ffd9a0', 70);
  const s = 1 + .03 * Math.sin(f * .3);
  big('BẠN HỎI BẠN', 540, 360, s, 140, '#fff6e6', -.03);
  at(540, 520, 1, () => words('?', 0, Math.sin(f * .2) * 8, 150, '#ffe45e', 14));
});
// 2. đúng mười năm
V(113, f => {
  const a = 113;
  ZROOM('#bfd0d8', '#8a909c', 1320); ZRAYS(f, 540, 760, .1, 9, .005); ZDOTS(f, 10);
  big('10 NĂM', 540, 380, K(f, a), 170, '#ffe45e', -.03);
  ZCAL(250, 760, K(f, a, 4) * 1.0, '2016', '#6f7f93', -.05); ZCAL(830, 760, K(f, a, 10) * 1.0, '2026', '#c23b3f', .05);
  const t = prog(f, a + 12, a + 36);
  limb([[390, 760], [690, 760]], '#fff6e6', 18); poly([[720, 760], [670, 726], [670, 794]], '#fff6e6', 6);
  ell(390 + 300 * ((f * .03) % 1), 760, 16, 16, '#e8484c', 0);
  P(250, 1320, .62, 't16', { f, expr: 'happy', seed: 4 }); P(830, 1320, .62, 't26', { f, expr: 'smug', seed: 4 });
});
// 3. Tuổi Trẻ nói đây là trend
V(162, f => {
  const a = 162;
  ZCITY(f, '#262a5c', '#5a4c8c', .6, .5);
  ZSRC(f, a, 272, 'Nguồn: báo Tuổi Trẻ');
  big('TREND', 540, 430, K(f, a), 175, '#ffe45e', -.03); big('CUỐI NĂM', 540, 590, K(f, a, 6), 130, '#fff6e6', .02);
  at(480, 980, pop(f, a + 8), () => { box(-300, -260, 600, 520, 20, '#fff6e6', 11); box(-260, -220, 520, 70, 10, '#8a909c', 0); words('2026', 0, -185, 56, '#fff6e6'); for (let i = 0; i < 5; i++) box(-260, -110 + i * 48, i % 2 ? 380 : 480, 22, 6, '#bfc3cc', 0); }, -.04);
  limb([[620, 1180], [720, 1040], [790, 1100], [900, 900]], '#e8484c', 22); poly([[940, 850], [860, 880], [920, 940]], '#e8484c', 6);
  for (let i = 0; i < 6; i++) star(120 + i * 170, 760 + (i % 3) * 40, 16 * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
  P(860, 1320, .66, 't26', { f, expr: 'happy', arms: 'point', seed: 4 });
});
// 4. quay video bản thân 2016 hỏi bản thân 2026
V(272, f => {
  const a = 272;
  ZROOM('#c9d3e8', '#8a909c', 1320); ZRAYS(f, 380, 800, .1, 9, .005);
  const sh = Math.sin(f * .1) * 6;
  phone(320, 880 + sh, 1.55, [], 0);
  ctx.save(); ctx.translate(320, 880 + sh); ctx.scale(1.55, 1.55); ctx.beginPath(); ctx.roundRect(-128, -228, 256, 450, 18); ctx.clip();
  box(-130, -230, 260, 460, 0, '#bcd2d8', 0); P(0, 330, .52, 't16', { f, noLegs: true, expr: 'happy', arms: 'hang', seed: 4 }); ctx.restore();
  if (Math.floor(f / 14) % 2 === 0) ell(250, 580 + sh, 14, 14, '#e8484c', 0);
  G(320, 1260, pop(f, a + 4), '2016', '#cfe3ef', 72);
  const q = easeOut(prog(f, a + 16, a + 34)); limb([[500, 900], [500 + 120 * q, 900]], '#fff6e6', 18); poly([[640, 900], [590, 866], [590, 934]], '#fff6e6', 6);
  P(840, 1320, .85, 't26', { f, expr: 'shock', arms: 'cheek', seed: 4, tilt: -.04 });
  big('2016 ➜ 2026', 540, 380, K(f, a), 135, '#ffe45e', -.02);
  at(700, 700, pop(f, a + 30), () => words('?', 0, Math.sin(f * .2) * 8, 150, '#ffe45e', 14));
});
// 5. ba chủ đề và hai bản
V(443, f => {
  const a = 443;
  ZROOM('#e0cfa8', '#a8805a', 1320); ZRAYS(f, 540, 800, .1, 9, .006); ZDOTS(f, 10);
  const row = (y, s, t, ic) => { if (s > 0) at(540, y, s, () => { box(-390, -92, 780, 184, 36, '#fff6e6', 9); ic(); words(t, 90, 4, 82, INK); }); };
  row(470, pop(f, a), 'TÌNH YÊU', () => ZHEART(-250, 6, 1.0));
  row(720, pop(f, a + 18), 'CÔNG VIỆC', () => ZBRIEF(-250, 4, .85));
  row(970, pop(f, a + 32), 'GIA ĐÌNH', () => ZHOME(-250, 60, .45));
  const s1 = pop(f, 488), s2 = pop(f, 508);
  at(300, 1240, s1, () => { ell(0, 0, 110, 110, '#ffd24a', 9); words('😂', 0, 4, 120); });
  at(780, 1240, s2, () => { ell(0, 0, 110, 110, '#bcd2e8', 9); words('😢', 0, 4, 120); });
});
// 6. hai chiếc ghế đối diện
V(560, f => {
  const a = 560;
  ZROOM('#c8b48c', '#a8805a', 1320); ZRAYS(f, 540, 700, .14, 9, .006);
  for (const [x, d] of [[250, 1], [830, -1]]) { poly([[x - 60, 160], [x + 60, 160], [x + 240, 1320], [x - 240, 1320]], 'rgba(255,246,200,.14)', 0); }
  const e = easeOut(prog(f, a, a + 18));
  ZCHAIR(250 - (1 - e) * 120, 1320, 1.0, 1); ZCHAIR(830 + (1 - e) * 120, 1320, 1.0, -1);
  for (const d of [-1, 0, 1]) limb([[540, 1140], [540 + d * 70, 1320]], '#6d4f36', 12);
  phone(540, 1000, .5, [], 0); if (Math.floor(f / 12) % 2 === 0) ell(500, 880, 10, 10, '#e8484c', 0);
  big('HAI CHIẾC', 540, 340, K(f, a), 150, '#fff6e6', -.03); big('GHẾ', 540, 510, K(f, a, 6), 160, '#ffe45e', .02);
});
// 7. ví dụ mình tự nghĩ
V(669, f => {
  const a = 669;
  ZROOM('#b9d4c4', '#8f9c8a', 1320); ZRAYS(f, 540, 800, .1, 9, .005); ZDOTS(f, 10);
  at(330, 760, pop(f, a), () => { box(-250, -250, 500, 500, 22, '#fff6e6', 11); for (let i = 0; i < 4; i++) box(-200, -150 + i * 66, i % 2 ? 300 : 380, 16, 6, '#bfc3cc', 0); words('VÍ DỤ', 0, -190, 80, '#1f7a43'); }, -.05);
  limb([[280, 1000], [440, 840]], '#c9945a', 18); poly([[440, 840], [470, 810], [450, 880]], '#3b1f3f', 3);
  G(330, 1060, pop(f, a + 8), 'TỰ NGHĨ', '#c9f0c0', 66);
  const q = pop(f, 758);
  at(780, 700, q, () => { box(-210, -150, 420, 300, 60, '#cfd2da', 9); poly([[-40, 150], [-90, 230], [30, 150]], '#cfd2da', 9); words('LỜI AI ĐÓ', 0, -10, 70, '#8a909c'); });
  if (q > 0) at(930, 560, q, () => { words('✖', 0, 0, 150, '#e8484c'); });
  P(780, 1330, .78, 't26', { f, expr: 'smug', arms: 'think', seed: 4 });
});
// 8. ghế bên trái là bạn 2016
V(830, f => {
  const a = 830;
  ZROOM('#b8cde0', '#8a909c', 1320); ZRAYS(f, 540, 800, .1, 9, .005); ZDOTS(f, 10);
  const trem = f > 898 ? Math.sin(f * 1.7) * 5 : 0;
  ZSIT(540 + trem, 1320, 1.0, 't16', 1, { f, expr: f > 898 ? 'shock' : 'happy', arms: 'hold', tilt: .05 });
  if (f > 898) { sweat(420, 780, f); sweat(660, 800, f, 1); }
  G(540, 400, pop(f, a + 2), '2016', '#cfe3ef', 130);
  at(540, 560, pop(f, a + 10), () => poly([[-40, 0], [40, 0], [0, 50]], '#e8484c', 6));
  const q = pop(f, 917); if (q > 0) at(820, 780, q, () => words('?', 0, Math.sin(f * .2) * 8, 190, '#ffe45e', 16));
});
// 9. câu hỏi một: công việc
V(951, f => {
  const a = 951;
  ZROOM('#9fc6c4', '#7f9a98', 1320); ZRAYS(f, 540, 760, .13, 9, .006); ZDOTS(f, 10);
  big('CÂU 1', 540, 430, K(f, a), 190, '#ffe45e', -.03);
  ZBRIEF(540, 900, 2.4 * K(f, a, 6));
  big('CÔNG VIỆC', 540, 1200, K(f, a, 10), 110, '#fff6e6', .02);
});
// 10. bạn 2016 hỏi: làm giám đốc chưa
V(1005, f => {
  const a = 1005;
  ZROOM('#9fc6c4', '#7f9a98', 1320); ZRAYS(f, 300, 800, .1, 9, .005);
  ZSIT(300, 1320, .9, 't16', 1, { f, expr: 'happy', arms: 'think', tilt: .05 });
  ZBUB(660, 520, 560, ['LÀM GIÁM ĐỐC', 'CHƯA?'], '#fff6e6', K(f, a), 70);
  // ghế sếp xoay trong bong bóng ý nghĩ
  at(800, 1000, pop(f, a + 18), () => { box(-70, -330, 140, 220, 40, '#6d4f36', 9); box(-90, -110, 180, 50, 16, '#8a5a34', 9); poly([[0, -60], [0, 90]], null, 14, true); for (const d of [-1, 0, 1]) limb([[0, 90], [d * 90, 130]], '#3f3a46', 12); words('👑', 0, -380, 120); });
});
// 11. chưa
V(1105, f => {
  const a = 1105;
  ZROOM('#c9b8a8', '#8f7f72', 1320); ZRAYS(f, 540, 800, .1, 9, .005); ZDOTS(f, 8);
  ZSIT(540, 1320, .95, 't26', -1, { f, expr: 'flat', arms: 'shrug', tilt: -.03 });
  big('CHƯA.', 540, 440, K(f, a), 230, '#fff6e6', -.03);
});
// 12. giám đốc cũng họp ba cuộc, không hiểu cái file
V(1146, f => {
  const a = 1146;
  ZROOM('#c9b8a8', '#8f7f72', 1320); ZRAYS(f, 540, 800, .1, 9, .005); ZDOTS(f, 8);
  for (let i = 0; i < 3; i++) { const s = pop(f, 1171 + i * 9); if (s > 0) at(300, 520 + i * 170, s, () => { box(-230, -70, 460, 140, 28, '#fff6e6', 9); ell(-160, 0, 40, 40, '#fff6e6', 6); limb([[-160, 0], [-160, -26]], INK, 6); limb([[-160, 0], [-140, 8]], INK, 6); words('HỌP', 60, 4, 76, '#c23b3f'); }); }
  const g = pop(f, 1208); if (g > 0) { ZFILE(780, 700, 1.5 * g, .08); at(780, 700, g, () => words('?', 0, 20, 220, '#c23b3f', 16)); }
  ZSIT(540, 1320, .9, 't26', -1, { f, expr: f > 1208 ? 'shock' : 'smug', arms: f > 1208 ? 'cheek' : 'shrug', tilt: -.03 });
});
// 13. câu hỏi hai: tình yêu
V(1267, f => {
  const a = 1267;
  ZROOM('#e0aab4', '#a87880', 1320); ZRAYS(f, 540, 760, .13, 9, .006); ZDOTS(f, 10, 'rgba(255,230,235,.4)');
  big('CÂU 2', 540, 430, K(f, a), 190, '#fff6e6', -.03);
  ZHEART(540, 900 + Math.sin(f * .25) * 10, 3.0 * K(f, a, 6));
  big('TÌNH YÊU', 540, 1200, K(f, a, 10), 130, '#ffe45e', .02);
});
// 14. bạn 2016 hỏi: yêu đúng người không
V(1324, f => {
  const a = 1324;
  ZROOM('#e0aab4', '#a87880', 1320); ZRAYS(f, 300, 800, .1, 9, .005); ZDOTS(f, 8, 'rgba(255,230,235,.4)');
  ZSIT(300, 1320, .9, 't16', 1, { f, expr: 'happy', arms: 'hold', tilt: .05 });
  ZBUB(660, 540, 560, ['ĐÚNG NGƯỜI', 'KHÔNG?'], '#fff6e6', K(f, a), 70);
  // hai bóng người hình khối nắm tay hỏi
  at(800, 1020, pop(f, a + 16), () => { for (const d of [-1, 1]) { box(d * 70 - 40, -150, 80, 150, 36, '#6f7f93', 8); ell(d * 70, -200, 44, 44, '#6f7f93', 8); } ZHEART(0, -120, .5); words('?', 0, -330, 130, '#ffe45e', 12); });
});
// 15. có người đúng, có người đúng lúc, còn người đúng cả hai
V(1411, f => {
  const a = 1411;
  ZROOM('#e0aab4', '#a87880', 1320); ZRAYS(f, 540, 800, .1, 9, .005); ZDOTS(f, 8, 'rgba(255,230,235,.4)');
  ZSIT(540, 1320, .85, 't26', -1, { f, expr: 'wink', arms: 'think', tilt: -.03 });
  const c1 = pop(f, 1443), c2 = pop(f, 1459), c3 = pop(f, 1516);
  if (c1 > 0) at(280, 400, c1, () => { box(-210, -150, 420, 300, 36, '#fff6e6', 9); ZHEART(0, -40, .9); words('ĐÚNG NGƯỜI', 0, 100, 54, INK); });
  if (c2 > 0) at(800, 400, c2, () => { box(-210, -150, 420, 300, 36, '#fff6e6', 9); at(0, -40, 1, () => { ell(0, 0, 70, 70, '#fff6e6', 9); limb([[0, 0], [0, -48]], INK, 8); limb([[0, 0], [34, 18]], '#c23b3f', 8); }); words('ĐÚNG LÚC', 0, 100, 54, INK); });
  if (c3 > 0) { at(540, 660, c3, () => { box(-290, -90, 580, 180, 36, '#ffe45e', 9); words('ĐÚNG CẢ HAI?', 0, 4, 76, INK); }); at(900, 560, c3, () => { ell(0, 0, 54, 54, null, 12); limb([[38, 38], [90, 90]], '#6d4f36', 20); }); }
});
// 16. câu hỏi ba: gia đình
V(1566, f => {
  const a = 1566;
  ZROOM('#b9a07a', '#8a6a4a', 1320); ZRAYS(f, 540, 760, .13, 9, .006); ZDOTS(f, 10);
  big('CÂU 3', 540, 430, K(f, a), 190, '#ffe45e', -.03);
  ZHOME(540, 1080, 1.5 * K(f, a, 6), f);
  big('GIA ĐÌNH', 540, 1200, K(f, a, 10), 130, '#fff6e6', .02);
});
// 17. về nhà thường xuyên hơn không
V(1622, f => {
  const a = 1622;
  ZROOM('#b9a07a', '#8a6a4a', 1320); ZRAYS(f, 300, 800, .1, 9, .005);
  ZSIT(300, 1320, .9, 't16', 1, { f, expr: 'happy', arms: 'hold', tilt: .05 });
  ZBUB(680, 520, 560, ['VỀ NHÀ', 'THƯỜNG HƠN?'], '#fff6e6', K(f, a), 66);
  ZHOME(800, 1180, .9 * pop(f, a + 16), f);
  for (let i = 0; i < 4; i++) { const s = pop(f, a + 20 + i * 4); if (s > 0) ell(580 + i * 60, 1250 - i * 6, 12 * s, 12 * s, '#fff6e6', 4); }
});
// 18. im một chút
V(1722, f => {
  const a = 1722;
  ZROOM('#7f8aa0', '#5f6a80', 1320); ZRAYS(f, 540, 800, .06, 9, .003);
  ZSIT(540, 1320, .95, 't26', -1, { f, expr: 'sad', arms: 'hang', tilt: -.04 });
  big('...', 540, 420, 1 + .03 * Math.sin(f * .2), 230, '#fff6e6', 0);
});
// 19. ít hơn mình định
V(1769, f => {
  const a = 1769;
  ZROOM('#d8c19a', '#a88a6a', 1320); ZRAYS(f, 800, 700, .12, 9, .005); ZDOTS(f, 8);
  ZHOME(780, 1020, 1.2 * K(f, a), f);
  for (let i = 0; i < 3; i++) { const s = pop(f, 1783 + i * 6); if (s > 0) { ell(300 + i * 140, 1160 - i * 40, 26 * s, 14 * s, '#fff6e6', 5); } }
  limb([[200, 1190], [720, 1000]], 'rgba(255,246,230,.5)', 8);
  P(200, 1320, .75, 't26', { f, expr: 'sad', arms: 'hold', seed: 4, walk: f * .12 });
  big('ÍT HƠN', 540, 360, K(f, 1783), 150, '#fff6e6', -.03); big('MÌNH ĐỊNH', 540, 520, K(f, 1783, 6), 150, '#ffe45e', .02);
});
// 20. gọi video nhiều hơn
V(1808, f => {
  const a = 1808;
  ZROOM('#d8c19a', '#a88a6a', 1320); ZRAYS(f, 540, 800, .12, 9, .005);
  phone(540, 900, 1.6, [], 0);
  ctx.save(); ctx.translate(540, 900); ctx.scale(1.6, 1.6); ctx.beginPath(); ctx.roundRect(-128, -228, 256, 450, 18); ctx.clip();
  box(-130, -230, 260, 460, 0, '#bcd2d8', 0); P(-40, 330, .36, 't26', { f, noLegs: true, expr: 'happy', seed: 4 }); P(60, 330, .36, 't16', { f, noLegs: true, expr: 'happy', seed: 4 }); ctx.restore();
  for (let i = 0; i < 6; i++) { const s = pop(f, a + 6 + i * 6); if (s > 0) at(i % 2 ? 940 : 140, 560 + i * 130 + Math.sin(f * .15 + i) * 8, s, () => { ell(0, 0, 54, 54, '#6fb0d8', 8); words('📞', 0, 4, 60); }); }
  big('NHIỀU HƠN', 540, 280, K(f, a), 130, '#ffe45e', -.02);
});
// 21. câu hỏi cuối do 2016 đặt
V(1870, f => {
  const a = 1870;
  ZROOM('#6d5470', '#4a3a5c', 1320); ZRAYS(f, 540, 400, .16, 7, .004);
  poly([[300, 200], [780, 200], [980, 1320], [100, 1320]], 'rgba(255,246,200,.12)', 0);
  big('CÂU HỎI', 540, 380, K(f, a), 160, '#fff6e6', -.03); big('CUỐI CÙNG', 540, 550, K(f, a, 6), 140, '#ffe45e', .02);
  ZSIT(540, 1320, .9, 't16', 1, { f, expr: 'happy', arms: 'point', tilt: .05 });
});
// 22. mình có hạnh phúc không
V(1974, f => {
  const a = 1974;
  ZROOM('#6d5470', '#4a3a5c', 1320); ZRAYS(f, 540, 600, .14, 9, .005);
  ZSIT(540, 1320, 1.1, 't16', 1, { f, expr: 'sad', arms: 'hold', tilt: .04 });
  at(540, 420, pop(f, a), () => { ell(0, 0, 150, 150, '#ffd24a', 10); for (const d of [-1, 1]) ell(d * 52, -30, 16, 22, INK, 0); ctx.beginPath(); ctx.arc(0, 20, 80, .2, Math.PI - .2); paint(null, 12); });
  at(780, 320, pop(f, a + 10), () => words('?', 0, Math.sin(f * .2) * 8, 230, '#ffe45e', 18));
});
// 23. nhìn lên trần nhà
V(2025, f => {
  const a = 2025;
  ZROOM('#8f94a8', '#6a6f84', 1320); ZRAYS(f, 540, 100, .1, 9, .003);
  limb([[540, -100], [540, 200]], '#3f3a46', 8); poly([[440, 300], [640, 300], [600, 200], [480, 200]], '#ffe9a0', 8); poly([[480, 300], [600, 300], [900, 1200], [180, 1200]], 'rgba(255,240,180,.16)', 0);
  ZSIT(540, 1320, .95, 't26', -1, { f, expr: 'flat', arms: 'hang', tilt: -.22 });
  big('...', 540, 560, 1 + .03 * Math.sin(f * .2), 190, '#fff6e6', 0);
});
// 24. có ngày có, có ngày chưa
V(2081, f => {
  const a = 2081;
  ZROOM('#9fb4c8', '#7f90a0', 1320); ZRAYS(f, 540, 760, .12, 9, .005); ZDOTS(f, 8);
  for (let i = 0; i < 6; i++) { const ok = i % 2 === 0, s = pop(f, 2112 + i * 5); if (s > 0) at(200 + (i % 3) * 340, 560 + Math.floor(i / 3) * 360, s, () => { box(-140, -140, 280, 280, 36, ok ? '#ffe9a0' : '#cfd2da', 9); if (ok) { ell(0, 0, 60, 60, '#ffd24a', 8); for (let k = 0; k < 8; k++) { const t = k * TAU / 8; limb([[Math.cos(t) * 78, Math.sin(t) * 78], [Math.cos(t) * 106, Math.sin(t) * 106]], '#ffb020', 8); } } else { ell(-30, 6, 52, 40, '#fff6e6', 8); ell(30, -10, 62, 46, '#fff6e6', 8); ell(0, 24, 80, 28, '#fff6e6', 8); } }); }
  ZSIT(540, 1320, .8, 't26', -1, { f, expr: 'flat', arms: 'shrug', tilt: -.03 });
});
// 25. vẫn ngồi ở đây, không bỏ cuộc
V(2168, f => {
  const a = 2168;
  ZROOM('#f0c47a', '#c99d78', 1320); ZRAYS(f, 540, 760, .2, 9, .006); ZDOTS(f, 10, 'rgba(255,255,255,.4)');
  ell(540, 1000, 160 + Math.sin(f * .1) * 6, 160 + Math.sin(f * .1) * 6, '#fff1a6', 0);
  ZSIT(540, 1320, 1.0, 't26', -1, { f, expr: 'happy', arms: 'hold', tilt: -.03 });
  const s = pop(f, 2205); if (s > 0) { big('KHÔNG', 540, 400, s, 190, '#fff6e6', -.03); big('BỎ CUỘC', 540, 580, s, 170, '#ffe45e', .02); }
});
// 26. trend này hay: không cần nói điều gì quá lớn
V(2260, f => {
  const a = 2260;
  ZROOM('#9db7a4', '#7f9a88', 1320); ZRAYS(f, 540, 760, .12, 9, .005); ZDOTS(f, 10);
  const big1 = pop(f, a + 2), x = pop(f, 2312), sm = pop(f, 2345);
  at(540, 600, big1, () => { box(-330, -220, 660, 440, 90, '#fff6e6', 11); poly([[-60, 220], [-120, 330], [40, 220]], '#fff6e6', 11); words('QUÁ LỚN', 0, 0, 120, '#c23b3f'); });
  if (x > 0) at(540, 600, x, () => words('✖', 0, 0, 480, '#e8484c'));
  if (sm > 0) at(790, 1030, sm, () => { box(-190, -100, 380, 200, 60, '#c9f0c0', 9); words('♥', 0, 4, 120, '#1f7a43'); });
  ZSIT(300, 1320, .8, 't26', 1, { f, expr: 'happy', arms: 'hold', tilt: .03 });
});
// 27. nói thật với chính mình, người kia ở phía bên kia mười năm nghe
V(2378, f => {
  const a = 2378;
  ZROOM('#9fb4c8', '#7f90a0', 1320); ZRAYS(f, 540, 760, .12, 9, .005);
  ZSIT(230, 1320, .72, 't26', 1, { f, expr: 'happy', arms: 'hold', tilt: .05 }); ZSIT(850, 1320, .72, 't16', -1, { f, expr: 'happy', arms: 'up', tilt: -.05 });
  for (let i = 0; i < 4; i++) { const p = ((f * 2.2 + i * 70) % 280) / 280; at(330 + p * 380, 880, 1, () => { ctx.save(); ctx.globalAlpha = 1 - Math.abs(p - .5) * 1.4; ctx.beginPath(); ctx.arc(0, 0, 60, -.9, .9); ctx.lineWidth = 14; ctx.strokeStyle = '#fff6e6'; ctx.stroke(); ctx.restore(); }); }
  big('10 NĂM', 540, 400, K(f, a), 170, '#ffe45e', -.03);
  limb([[230, 640], [540, 560], [850, 640]], 'rgba(255,246,230,.7)', 10);
});
// 28. kết: ghế trống đối diện, kể điều gì trước
V(2508, f => {
  const a = 2508;
  ZROOM('#d8b98c', '#a8805a', 1320); ZRAYS(f, 540, 800, .14, 9, .006); ZDOTS(f, 10);
  ZCHAIR(250, 1320, 1.0, 1);
  const gl = .35 + .15 * Math.sin(f * .12);
  ctx.save(); ctx.globalAlpha = gl; P(250, 1320 - 262 + 235, 1.0, 't16', { noLegs: true, f, expr: 'happy', arms: 'hang', seed: 4 }); ctx.restore();
  ZSIT(830, 1320, 1.0, 't26', -1, { f, expr: 'happy', arms: 'hold', tilt: -.04 });
  at(250, 620, 1, () => words('?', 0, Math.sin(f * .2) * 8, 200, '#ffe45e', 16));
  big('KỂ GÌ TRƯỚC?', 540, 360, 1 + .02 * Math.sin(f * .2), 135, '#fff6e6', -.02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [113, 443, 951, 1267, 1566, 1870, 2508]);
