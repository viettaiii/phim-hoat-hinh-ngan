const TOTAL = 2818;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
// thẻ chữ tự co theo độ dài
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { let z = size; ctx.font = `900 ${z}px Arial`; while (ctx.measureText(t).width > 940 && z > 50) { z -= 2; ctx.font = `900 ${z}px Arial`; } const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -z * .85, w, z * 1.7, 28, col, 9); words(t, 0, 4, z, INK); }); };
const ZB = (t, x, y, s, size, col, rot) => big(t, x, y, s, Math.min(size, 950 / (t.length * .62)), col, rot);

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 110, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 148 : 150); if (l2) ctx.fillText(l2, 44, 212); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSKY = (f, a = '#8fd0f0', b = '#e8f4d8', gr = '#b9d98a') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 330, 70, 70, '#fff1a6', 0); for (const [x, y, s] of [[200, 560, 1], [760, 700, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1250, 1700, 900, 0, gr, 8); box(-300, 1250, 1700, 60, 0, 'rgba(0,0,0,.08)', 0); };
const ZSEA = (f, ground = '#f0d9a0') => { ZSKY(f, '#7fd6e8', '#fff0c8', ground); box(-300, 980, 1700, 270, 0, '#4fb0d8', 0); for (let i = 0; i < 6; i++) limb([[-100 + i * 220 + Math.sin(f * .1 + i) * 30, 1040 + (i % 2) * 70], [20 + i * 220 + Math.sin(f * .1 + i) * 30, 1040 + (i % 2) * 70]], 'rgba(255,255,255,.7)', 10); };
const ZNIGHT = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#1b1f4a'); g.addColorStop(1, '#4a3d82'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 14; i++) at(60 + rnd(i) * 960, 80 + rnd(i + 30) * 700, 1, () => star(0, 0, 10 + 5 * Math.sin(f * .15 + i), '#fff1a6', 2)); box(-300, 1250, 1700, 900, 0, '#38306a', 8); };
const ZBAT = (x, y, s, lv, o = {}) => at(x, y, s, () => {
  box(206, -42, 34, 84, 10, '#fff6e6', 9); box(-214, -112, 428, 224, 36, o.body || '#fff6e6', 11);
  const c = lv > .5 ? '#5fc66a' : lv > .25 ? '#ffb020' : '#e8484c';
  if (lv > .02) box(-198, -96, 396 * Math.min(1, lv), 192, 24, o.col || c, 0);
  for (let i = 1; i < 5; i++) limb([[-198 + 396 * i / 5, -96], [-198 + 396 * i / 5, 96]], 'rgba(255,255,255,.55)', 6);
  if (o.bolt) poly([[14, -84], [-54, 10], [-8, 10], [-24, 88], [54, -16], [8, -16]], '#ffe45e', 6);
  if (o.q) words('?', 0, 6, 190, '#3f2d5a', 14);
});
const ZCELL = (x, y, w, h, fill, t, col = INK, size = 70) => { box(x - w / 2, y - h / 2, w, h, 14, fill, 7); words(t, x, y + 4, size, col); };
const ZLANT = (x, y, s) => at(x, y, s, () => { limb([[0, -90], [0, -60]], '#a8663c', 8); ell(0, 0, 50, 62, '#e0484c', 8); box(-24, -66, 48, 14, 5, '#ffd24a', 5); box(-24, 52, 48, 14, 5, '#ffd24a', 5); limb([[0, 66], [0, 120]], '#ffd24a', 6); });
const ZMAI = (x, y, s, rot = 0) => at(x, y, s, () => { for (let i = 0; i < 5; i++) { const a = i * TAU / 5; ell(Math.cos(a) * 26, Math.sin(a) * 26, 22, 22, '#ffd24a', 5); } ell(0, 0, 11, 11, '#c9562a', 3); }, rot);
const ZDEC = (f) => { ZLANT(110 + Math.sin(f * .06) * 6, 300, 1); ZLANT(970 + Math.sin(f * .06 + 1) * 6, 300, 1); };
const ZPAPER = (x, y, s, w, h, f, o = {}) => at(x, y, s, () => { box(-w / 2, -h / 2, w, h, 16, o.col || '#fff6e6', 10); for (let i = 0; i < (o.n || 5); i++) limb([[-w / 2 + 40, -h / 2 + 100 + i * 56], [-w / 2 + 40 + (w - 80) * (i % 3 === 2 ? .55 : .9) * prog(f, (o.a || 0) + i * 5, (o.a || 0) + 14 + i * 5), -h / 2 + 100 + i * 56]], '#8a909c', 14); }, o.rot || 0);
const ZSUN = (x, y, s, f) => at(x, y, s, () => { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + f * .01; limb([[Math.cos(a) * 80, Math.sin(a) * 80], [Math.cos(a) * 118, Math.sin(a) * 118]], '#ffb020', 12); } ell(0, 0, 62, 62, '#ffd24a', 9); });
const ZHEAD = (x, y, s, col = '#2f2430', ghost = 0) => at(x, y, s, () => { ctx.globalAlpha = 1 - ghost * .65; ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, '#f6c9a0', 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4); ctx.globalAlpha = 1; });
const ZSIL = (x, y, s) => at(x, y, s, () => { box(-48, -150, 96, 150, 36, '#5a4c8c', 8); ell(0, -200, 50, 54, '#5a4c8c', 8); });
const ZDICE = (x, y, s, rot = 0) => at(x, y, s, () => { box(-70, -70, 140, 140, 22, '#fff6e6', 9); for (const [dx, dy] of [[-32, -32], [32, -32], [0, 0], [-32, 32], [32, 32]]) ell(dx, dy, 11, 11, INK, 0); }, rot);
const ZX = (x, y, s, r = 120) => at(x, y, s, () => { limb([[-r, -r], [r, r]], '#e8484c', r * .3); limb([[r, -r], [-r, r]], '#e8484c', r * .3); });
const ZBUILD = (x, y, s, n, f) => at(x, y, s, () => { box(-110, -300, 220, 300, 14, '#8a8fb8', 9); for (let i = 0; i < 9; i++) box(-80 + (i % 3) * 56, -270 + Math.floor(i / 3) * 80, 40, 52, 6, i % 4 === 1 ? '#ffe9a0' : '#cfeaff', 5); box(-30, -70, 60, 70, 8, '#6d4226', 6);
  box(-100, -440, 200, 120, 12, '#fff6e6', 8); for (let i = 0; i < 7; i++) box(-86 + i * 26, -400, 22, 60, 4, i < n ? '#ffe45e' : '#ece0cc', 3); });
const ZBEACHUMB = (x, y, s) => at(x, y, s, () => { limb([[0, -150], [0, 40]], '#8a5233', 12); poly([[-170, -150], [0, -250], [170, -150]], '#e0484c', 9); poly([[-60, -150], [0, -250], [60, -150]], '#fff6e6', 0); });
const ZSUIT = (x, y, s, rot = 0) => at(x, y, s, () => { box(-70, -90, 140, 110, 14, '#3f74b5', 9); box(-30, -116, 60, 30, 8, '#2a5588', 7); ell(-40, 28, 12, 12, INK, 0); ell(40, 28, 12, 12, INK, 0); }, rot);
const ZCUP = (x, y, s) => at(x, y, s, () => { box(-30, -50, 60, 60, 10, '#fff6e6', 7); limb([[30, -36], [52, -36], [52, -12], [30, -12]], INK, 6); limb([[-10, -80], [-6, -60]], 'rgba(255,255,255,.8)', 6); limb([[10, -84], [14, -64]], 'rgba(255,255,255,.8)', 6); });
const ZPLUG = (x, y, s, rot = 0) => at(x, y, s, () => { box(-40, -30, 80, 60, 10, '#3a3568', 8); limb([[-16, -30], [-16, -62]], '#cfd0dc', 10); limb([[16, -30], [16, -62]], '#cfd0dc', 10); limb([[0, 30], [0, 120], [-100, 160]], '#3a3568', 12); }, rot);
const ZPHONE = (x, y, s, bat, f, o = {}) => at(x, y, s, () => { box(-120, -210, 240, 420, 36, '#2f2430', 9); box(-100, -178, 200, 356, 14, o.scr || '#fff6e6', 0); ZBAT(0, -100, .3, bat, {}); if (o.live) { box(-80, -20, 160, 62, 16, '#e8484c', 6); words('LIVE', 0, 12, 46, '#fff6e6'); } if (o.zzz) words('z z', 20, 20, 60, '#6a5aa8'); });
const ZSCALE = (x, y, s, tilt, f) => at(x, y, s, () => { limb([[0, -170], [0, 120]], '#8a5233', 16); box(-90, 110, 180, 30, 10, '#8a5233', 8); at(0, -170, 1, () => { limb([[-200, 0], [200, 0]], '#8a5233', 14); limb([[-200, 0], [-200, 50]], '#8a5233', 6); limb([[200, 0], [200, 50]], '#8a5233', 6); }, tilt); });
const ZBOARD = (x, y, w, h, s, title) => { at(x, y, s, () => { box(-w / 2, -h / 2, w, h, 20, '#fff6e6', 10); box(-w / 2, -h / 2, w, 80, 20, '#3f74b5', 10); words(title, 0, -h / 2 + 42, 50, '#fff6e6'); }); };

// ---------- cảnh ----------
// 1. móc: pin vừa đầy bắt đầu tụt
V(0, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a'); ZDEC(f);
  const lv = lerp(1, .5, prog(f, 24, 120));
  ZBAT(660, 800, 1.15 + .02 * Math.sin(f * .4), lv, { bolt: f < 30 });
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + f * .06; ZSTAR2(660 + Math.cos(a) * 330, 800 + Math.sin(a) * 200, 1 + .3 * Math.sin(f * .3 + i), f, i); }
  TI(190, 1330, .9, { expr: f < 30 ? 'happy' : 'shock', arms: 'up', f });
  const s = 1 + .03 * Math.sin(f * .3);
  ZB('NẠP PIN XONG!', 540, 350, s, 150, '#fff6e6', -.03);
  ZB('KỲ NGHỈ TẾT', 540, 530, s, 120, '#ffe45e', .02);
});
function ZSTAR2(x, y, r, f, i) { at(x, y, r, () => star(0, 0, 24 * (1 + .2 * Math.sin(f * .2 + i)), '#fff1a6', 4)); }
// 2. câu hỏi: pin giữ được bao lâu?
V(58, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  ZBAT(660, 820, 1.1, lerp(.9, .3, prog(f, 60, 135)), {});
  for (let i = 0; i < 3; i++) at(430 + i * 230, 600 + Math.sin(f * .15 + i) * 14, 1, () => words('?', 0, 0, 170, '#ffe45e', 22));
  TI(190, 1330, .85, { expr: f > 89 ? 'strain' : 'flat', arms: 'think', f });
  G(540, 410, K(f, 60, 4), 'GIỮ ĐƯỢC BAO LÂU?', '#fff6e6', 70);
});
// 3. báo Lao Động đăng lịch dự kiến
V(136, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const s = pop(f, 140, 12); at(690, 840 + (1 - Math.min(1, s)) * 300, 1, () => { box(-330, -380, 660, 760, 16, '#fff6e6', 11); box(-300, -350, 600, 100, 10, '#3f74b5', 9); words('LAO ĐỘNG', 0, -298, 66, '#fff6e6'); for (let i = 0; i < 6; i++) limb([[-290, -190 + i * 60], [-290 + (i % 3 === 2 ? 340 : 560) * prog(f, 150 + i * 4, 168 + i * 4), -190 + i * 60]], '#8a909c', 14); box(-290, 190, 260, 170, 14, '#ffe45e', 8); words('LỊCH', -160, 250, 56, INK); words('TẾT', -160, 320, 56, INK); }, -.03);
  TI(170, 1330, .85, { expr: 'smug', arms: 'think', f });
  G(540, 410, K(f, 138, 4), 'LỊCH DỰ KIẾN', '#ffe45e', 72);
  ZSRC(f, 136, 385, 'Báo Lao Động, tháng 12');
});
// 4. kỳ nghỉ 4 đến 10, đi làm lại 11
V(213, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300); ZDEC(f);
  at(540, 650, pop(f, 214, 10), () => {
    box(-470, -200, 940, 430, 26, '#fff6e6', 11); box(-470, -200, 940, 100, 26, '#c23b3f', 11); words('THÁNG 2 · 2027', 0, -148, 62, '#fff6e6');
    for (let i = 0; i < 8; i++) { const n = 4 + i, st = i < 7 ? 262 + i * 8 : 331; const q = pop(f, st, 8); const x = -364 + i * 104; ZCELL(x, 60, 96, 150, i < 7 ? (q > .5 ? '#ffe45e' : '#ece0cc') : (q > .5 ? '#e8484c' : '#ece0cc'), String(n), i < 7 || q < .5 ? INK : '#fff6e6', 66); }
  });
  G(440, 960, pop(f, 300), 'NGHỈ', '#ffe45e', 66); G(840, 960, pop(f, 335), 'ĐI LÀM', '#e8484c', 60);
  TI(150, 1330, .7, { expr: f > 331 ? 'sad' : 'happy', arms: f > 331 ? 'hang' : 'thumb', f });
  ZSRC(f, 213, 385, 'Báo Lao Động, tháng 12');
});
// 5. có thể khác theo doanh nghiệp
V(385, f => {
  ZROOM('#dfe9f6', '#9fb0c8', 900);
  [[190, 7], [540, 5], [890, 8]].forEach(([x, n], i) => ZBUILD(x, 900, .8 * pop(f, 390 + i * 8), n, f));
  TI(540, 1330, .75, { expr: 'shrug', arms: 'shrug', f });
  G(540, 410, K(f, 388, 4), 'MỖI NƠI MỘT KHÁC', '#fff6e6', 70);
});
// 6. bài trên Scientific American
V(460, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const s = pop(f, 466, 12);
  at(680, 830, s, () => { box(-330, -380, 660, 760, 16, '#fff6e6', 11); box(-300, -350, 600, 120, 10, '#3d5a80', 9); words('SCIENTIFIC', 0, -318, 56, '#fff6e6'); words('AMERICAN', 0, -262, 56, '#fff6e6'); for (let i = 0; i < 7; i++) limb([[-290, -170 + i * 60], [-290 + (i % 3 === 2 ? 300 : 560) * prog(f, 480 + i * 5, 500 + i * 5), -170 + i * 60]], '#8a909c', 14); box(-290, 190, 200, 160, 12, '#cfeaff', 8); poly([[-270, 330], [-210, 250], [-170, 300], [-130, 240], [-110, 330]], '#9ad08a', 5); }, .03);
  TI(170, 1330, .85, { expr: 'smug', arms: 'point', f });
  G(540, 410, K(f, 462, 4), 'BÀI BÁO ĐỌC ĐƯỢC', '#fff6e6', 66);
  const y = pop(f, 540); if (y > 0) at(720, 1180, y, () => { box(-200, -90, 400, 180, 30, '#ffe45e', 11); words('2013', 0, 6, 120, INK); }, -.05);
  ZSRC(f, 460, 586, 'Scientific American (2013)');
});
// 7. tổng quan nghiên cứu về kỳ nghỉ
V(586, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const p = prog(f, 596, 630);
  for (let i = 0; i < 7; i++) { const a = i / 6 - .5; ZPAPER(lerp(650 + a * 600, 650, p), lerp(760 + (i % 2) * 120, 800, p), .6, 300, 420, f, { n: 3, rot: lerp(a * .5, (i - 3) * .03, p) }); }
  at(650, 800, pop(f, 626), () => { box(-250, -60, 500, 120, 20, '#ffe45e', 10); words('TỔNG QUAN', 0, 6, 70, INK); });
  TI(170, 1330, .85, { expr: 'happy', arms: 'hold', f });
  G(540, 410, K(f, 588, 4), 'GOM NHIỀU NGHIÊN CỨU', '#fff6e6', 62);
  ZSRC(f, 586, 656, 'Scientific American (2013)');
});
// 8. bài khá cũ, dùng như gợi ý
V(656, f => {
  ZROOM('#e2d3a8', '#b79f6c', 1300);
  at(660, 840, 1, () => { box(-300, -360, 600, 720, 16, '#e8d49c', 11); for (let i = 0; i < 6; i++) limb([[-250, -250 + i * 60], [-250 + (i % 3 === 2 ? 260 : 480), -250 + i * 60]], '#9a8a60', 14); poly([[-300, -360], [-190, -360], [-300, -250]], '#b79f6c', 7); }, .04);
  for (let i = 0; i < 6; i++) { const q = ((f * 1.4 + i * 30) % 160) / 160; ell(420 + i * 90 + Math.sin(q * 6 + i) * 20, 600 + q * 560, 8, 8, 'rgba(120,100,60,.7)', 0); }
  const s = pop(f, 660); at(830, 700, s, () => { box(-190, -70, 380, 140, 20, '#e8484c', 10); words('BÀI CŨ', 0, 6, 80, '#fff6e6'); }, .15);
  TI(170, 1330, .85, { expr: 'sad', arms: 'shrug', f });
  const q = pop(f, 683); if (q > 0) { at(860, 1190, q, () => { ell(0, -40, 80, 86, '#ffe45e', 10); box(-36, 40, 72, 50, 12, '#fff6e6', 8); }); G(540, 410, q, 'LÀ MỘT GỢI Ý', '#ffe45e', 72); }
  const k = pop(f, 722); if (k > 0) { G(540, 560, k, 'KHÔNG PHẢI KẾT LUẬN', '#fde3e3', 54); }
});
// 9. de Bloom và các đồng nghiệp
V(762, f => {
  ZROOM('#dfe9f6', '#9fb0c8', 1300);
  for (let i = 0; i < 3; i++) ZSIL(240 + i * 150, 1330, 1.05 * pop(f, 766 + i * 6));
  at(700, 880, pop(f, 770), () => { box(-290, -300, 580, 600, 20, '#fff6e6', 11); words('TỔNG QUAN', 0, -230, 62, INK); for (let i = 0; i < 5; i++) limb([[-230, -130 + i * 60], [-230 + (i % 3 === 2 ? 260 : 440) * prog(f, 790 + i * 4, 810 + i * 4), -130 + i * 60]], '#8a909c', 14); }, .03);
  G(540, 410, K(f, 764, 4), 'DE BLOOM + ĐỒNG NGHIỆP', '#fff6e6', 62);
  const y = pop(f, 841); if (y > 0) at(780, 1160, y, () => { box(-190, -80, 380, 160, 30, '#ffe45e', 11); words('2009', 0, 8, 120, INK); }, -.05);
});
// 10. giảm mệt mỏi
V(896, f => {
  ZSEA(f);
  ZBEACHUMB(170, 1250, 1.1);
  ZBAT(310, 700, .75, lerp(.35, .8, prog(f, 900, 940)), {});
  TI(720, 1330, .9, { expr: 'happy', arms: 'up', f });
  G(540, 410, K(f, 898, 4), 'GIẢM MỆT MỎI', '#c9f0c0', 80);
  for (let i = 0; i < 3; i++) { const q = prog(f, 944 + i * 10, 998 + i * 10); if (q > 0 && q < 1) at(260 + i * 270, 1000 - q * 330, 1 - q * .4, () => { box(-120, -40, 240, 80, 30, '#fde3e3', 8); words(['mỏi vai', 'nhức đầu', 'ê ẩm'][i], 0, 4, 50, INK); }); }
  if (f >= 944) G(540, 560, K(f, 946, 4), 'ÍT PHÀN NÀN VẶT', '#fff6e6', 62);
});
// 11. tác dụng chung khá nhỏ
V(1016, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  ZBAT(660, 830, 1.15, .3 + .04 * prog(f, 1020, 1040), {});
  const s = pop(f, 1022); at(660, 1030, pop(f, 1024), () => { limb([[0, 60], [0, -10]], '#5fc66a', 14); poly([[-30, -10], [0, -50], [30, -10]], '#5fc66a', 6); });
  TI(170, 1330, .85, { expr: 'strain', arms: 'cheek', f });
  G(540, 410, K(f, 1018, 4), 'TÁC DỤNG: NHỎ', '#fff6e6', 80);
});
// 12. mất đi khá nhanh
V(1072, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300);
  ZBAT(660, 830, 1.15, lerp(.7, .1, prog(f, 1076, 1118)), {});
  for (let i = 0; i < 4; i++) { const q = ((f * 2.2 + i * 20) % 80) / 80; at(460 + i * 150, 560 + q * 400, 1 - q * .5, () => { poly([[-26, -20], [0, 26], [26, -20]], '#e8484c', 6); }); }
  TI(170, 1330, .85, { expr: 'shock', arms: 'flail', f });
  G(540, 410, K(f, 1074, 4), 'MẤT KHÁ NHANH', '#fde3e3', 80);
});
// 13. đến lần đo thứ hai, 12 ngày đến một tháng
V(1120, f => {
  ZROOM('#dfe9f6', '#9fb0c8', 1300);
  limb([[130, 760], [950, 760]], '#3d5a80', 14);
  at(160, 760, pop(f, 1122), () => { ell(0, 0, 38, 38, '#ffd24a', 8); });
  at(400, 640, pop(f, 1148), () => { box(-170, -70, 340, 140, 24, '#ffe45e', 10); words('12 NGÀY', 0, 6, 66, INK); });
  at(850, 640, pop(f, 1190), () => { box(-210, -70, 420, 140, 24, '#ffe45e', 10); words('MỘT THÁNG', 0, 6, 62, INK); });
  at(850, 760, pop(f, 1192), () => { ell(0, 0, 38, 38, '#e8484c', 8); });
  at(400, 760, pop(f, 1160), () => { ell(0, 0, 26, 26, '#fff6e6', 8); });
  ZBAT(540, 1070, .9, lerp(.5, .06, prog(f, 1190, 1285)), {});
  G(540, 410, K(f, 1122, 4), 'LẦN ĐO THỨ HAI', '#fff6e6', 76);
  const q = pop(f, 1258); if (q > 0) at(850, 1070, q, () => words('~0', 0, 0, 120, '#e8484c', 14));
  TI(190, 1330, .7, { expr: 'sad', arms: 'hang', f });
});
// 14. sạc qua đêm, livestream sáng
V(1303, f => {
  const night = f < 1349;
  if (night) { ZNIGHT(f); at(900, 300, 1, () => { ell(0, 0, 70, 70, '#fff6e6', 0); ell(26, -10, 62, 62, '#1b1f4a', 0); }); } else { ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a'); }
  if (night) { ZPHONE(400, 820, 1.4, lerp(.1, 1, prog(f, 1306, 1346)), f, { zzz: 1 }); ZPLUG(200, 1080, 1.1, .3); words('z z z', 800, 640 + Math.sin(f * .1) * 14, 80, '#fff6e6', 12); TI(870, 1330, .85, { expr: 'flat', arms: 'hang', f }); G(540, 410, K(f, 1305, 4), 'SẠC QUA ĐÊM', '#cfeaff', 80); }
  else { ZPHONE(680, 800, 1.4, lerp(1, .12, prog(f, 1352, 1392)), f, { live: 1 }); TI(170, 1330, .85, { expr: 'happy', arms: 'wave', f }); G(540, 410, K(f, 1351, 4), 'LIVESTREAM SUỐT SÁNG', '#fff6e6', 66); for (let i = 0; i < 3; i++) at(300, 650 + i * 70, 1, () => { limb([[0, 0], [-60 + Math.sin(f * .3 + i) * 10, -24]], '#e8484c', 10); }); }
});
// 15. cần nói rõ giới hạn
V(1411, f => {
  ZROOM('#fff0c9', '#d9c08a', 1300);
  for (let i = 0; i < 3; i++) at(200 + i * 340, 700, pop(f, 1418 + i * 8), () => { box(-140, -200, 280, 400, 24, '#fff6e6', 11); words('?', 0, 0, 180, '#e8a020', 16); });
  TI(540, 1330, .7, { expr: 'strain', arms: 'hold', f });
  G(540, 410, K(f, 1413, 4), 'CẦN NÓI RÕ GIỚI HẠN', '#ffe45e', 66);
});
// 16. chưa có đối chứng ngẫu nhiên
V(1467, f => {
  ZROOM('#dfe9f6', '#9fb0c8', 1300);
  for (let i = 0; i < 6; i++) { const [x, y] = [160 + (i % 3) * 120, 580 + Math.floor(i / 3) * 120]; ZHEAD(x, y, pop(f, 1470 + i * 3), '#2f2430'); }
  for (let i = 0; i < 6; i++) { const [x, y] = [660 + (i % 3) * 120, 580 + Math.floor(i / 3) * 120]; ZHEAD(x, y, pop(f, 1470 + i * 3), '#7a4a2a'); }
  ZDICE(660, 960, 1.3 * pop(f, 1495), f * .05);
  const q = pop(f, 1500); if (q > 0) ZX(660, 960, q, 150);
  G(540, 410, K(f, 1469, 4), 'CHƯA CÓ ĐỐI CHỨNG', '#fff6e6', 74);
  TI(190, 1330, .7, { expr: 'shrug', arms: 'shrug', f });
});
// 17. nhiều người bỏ cuộc
V(1539, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  box(780, 640, 200, 420, 16, '#a8663c', 10); box(800, 660, 160, 380, 10, '#3a2a22', 6);
  for (let i = 0; i < 8; i++) { const out = i % 3 !== 1, q = out ? prog(f, 1548 + i * 4, 1600) : 0; ZHEAD(lerp(130 + (i % 4) * 150, 880, q), 600 + Math.floor(i / 4) * 150, 1 - q * .3, '#2f2430', q * .8); }
  G(540, 410, K(f, 1541, 4), 'NHIỀU NGƯỜI BỎ CUỘC', '#fde3e3', 70);
  const k = pop(f, 1586); if (k > 0) { at(400, 930, k * .75, () => { box(-330, -80, 660, 160, 24, '#fff6e6', 10); limb([[-290, 0], [290, 0]], '#8a909c', 10); for (let i = -2; i <= 2; i++) limb([[i * 100, -20], [i * 100, 20]], '#8a909c', 8); words('?', 250, -50, 100, '#e8484c', 14); }); }
  TI(560, 1330, .7, { expr: 'sad', arms: 'hang', f });
});
// 18. phần lớn là kỳ nghỉ hè 10-14 ngày
V(1642, f => {
  ZSEA(f); ZBEACHUMB(150, 1250, 1.0); ZSUN(900, 1000, .8, f);
  at(540, 640, pop(f, 1650), () => { box(-470, -150, 940, 300, 22, '#fff6e6', 11); for (let i = 0; i < 5; i++) ZCELL(-360 + i * 180, 0, 160, 200, '#ffe45e', String(10 + i), INK, 80); }, 0);
  G(540, 410, K(f, 1644, 4), 'PHẦN LỚN: KỲ NGHỈ HÈ', '#fff6e6', 66);
  TI(600, 1330, .75, { expr: 'wink', arms: 'thumb', f });
});
// 19. không phải kỳ nghỉ Tết
V(1763, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300); ZDEC(f);
  for (let i = 0; i < 3; i++) ZMAI(150 + i * 390, 1100 - (i % 2) * 80, 2.2);
  at(660, 780, pop(f, 1766), () => { ZBEACHUMB(0, 150, 1.3); ZX(0, -40, 1, 190); });
  G(540, 410, K(f, 1765, 4), 'KHÔNG PHẢI KỲ NGHỈ TẾT', '#ffe45e', 62);
  TI(220, 1330, .8, { expr: 'strain', arms: 'hips', f });
});
// 20. bận về quê
V(1795, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a'); ZDEC(f);
  at(800, 1250, 1, () => { box(-240, -300, 480, 300, 10, '#f0c898', 9); poly([[-290, -300], [0, -470], [290, -300]], '#b9403f', 9); box(-40, -170, 100, 170, 10, '#6d4226', 6); });
  const x = lerp(160, 560, prog(f, 1795, 1832)); TI(x, 1330, 1.0, { expr: 'strain', arms: 'hold', f });
  ZSUIT(x + 150, 1290, 1.2, Math.sin(f * .4) * .04);
  G(540, 410, K(f, 1797, 4), 'BẬN VỀ QUÊ', '#fff6e6', 90);
});
// 21. bận dọn dẹp
V(1842, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  for (let i = 0; i < 8; i++) { const q = ((f * 1.2 + i * 14) % 60) / 60; ell(300 + i * 70 + q * 40, 1260 - q * 140, 12, 12, 'rgba(150,120,80,.6)', 0); }
  TI(420, 1330, 1.05, { expr: 'strain', arms: 'hold', f });
  at(560 + Math.sin(f * .4) * 40, 1230, 1, () => { limb([[0, 0], [-90, -330]], '#8a5233', 14); poly([[-30, 0], [90, 0], [60, 60], [-20, 60]], '#e8c060', 7); }, .0);
  G(540, 410, K(f, 1844, 4), 'BẬN DỌN DẸP', '#fff6e6', 90);
});
// 22. bận tiếp khách
V(1869, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300); ZDEC(f);
  for (let i = 0; i < 4; i++) ZHEAD(160 + i * 250, 640 + (i % 2) * 40, 1.2 * pop(f, 1872 + i * 3), ['#2f2430', '#7a4a2a', '#a8663c', '#2f2430'][i]);
  box(130, 850, 820, 40, 14, '#a8663c', 10); for (let i = 0; i < 4; i++) ZCUP(250 + i * 200, 840, 1.4);
  TI(540, 1330, .7, { expr: 'strain', arms: 'hold', f });
  G(540, 410, K(f, 1871, 4), 'BẬN TIẾP KHÁCH', '#ffe45e', 86);
});
// 23. không nói nghỉ có ích hay không
V(1903, f => {
  ZROOM('#dfe9f6', '#9fb0c8', 1300);
  ZSCALE(660, 900, 1.2, Math.sin(f * .08) * .12, f);
  at(460, 660, 1, () => words('CÓ ÍCH', 0, 0, 56, '#3d8a50')); at(860, 660, 1, () => words('KHÔNG?', 0, 0, 56, '#c23b3f'));
  TI(170, 1330, .85, { expr: 'flat', arms: 'shrug', f });
  G(540, 410, K(f, 1905, 4), 'MÌNH KHÔNG KẾT LUẬN', '#fff6e6', 66);
});
// 24. chỉ một chuyện hẹp
V(1983, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const sp = prog(f, 1985, 2010); ctx.save(); ctx.globalAlpha = .2; box(-300, -300, 1700, 2600, 0, '#1b1f4a', 0); ctx.restore();
  ctx.save(); ctx.globalAlpha = .55; poly([[400, -100], [680, -100], [900, 1300], [180, 1300]], '#fff6e6', 0); ctx.restore();
  ZBAT(660, 860, 1.15, lerp(.8, .15, prog(f, 2029, 2063)), {});
  G(540, 410, K(f, 1985, 4), 'MỘT CHUYỆN HẸP', '#ffe45e', 76);
  const q = pop(f, 2029); if (q > 0) G(540, 600, q, 'TÁC DỤNG CÓ THỂ PHAI', '#fff6e6', 62);
  TI(170, 1330, .85, { expr: 'think', arms: 'think', f });
});
// 25. vài gợi ý từ nghiên cứu lẻ
V(2082, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  for (let i = 0; i < 3; i++) at(200 + i * 340, 680 + Math.sin(f * .1 + i) * 14, pop(f, 2088 + i * 10), () => { ell(0, -40, 80, 86, '#ffe45e', 10); box(-36, 40, 72, 50, 12, '#fff6e6', 8); });
  TI(540, 1330, .75, { expr: 'smug', arms: 'point', f });
  G(540, 410, K(f, 2084, 4), 'VÀI GỢI Ý NHỎ', '#fff6e6', 84);
});
// 26. rời xa công việc
V(2156, f => {
  ZSKY(f, '#7fd6e8', '#fff0c8', '#a8c86a');
  at(900, 1250, 1, () => { box(-120, -90, 240, 90, 10, '#8a8fb8', 9); box(-100, -200, 200, 110, 8, '#2f2430', 9); box(-84, -184, 168, 80, 4, '#cfeaff', 0); });
  for (let i = 0; i < 5; i++) ell(740 - i * 110, 1255, 14, 14, '#fff6e6', 4);
  const x = lerp(420, 260, prog(f, 2160, 2215)); TI(x, 1330, 1.0, { expr: 'happy', arms: 'wave', f });
  G(540, 410, K(f, 2158, 4), 'RỜI XA CÔNG VIỆC', '#c9f0c0', 80);
  ZSRC(f, 2156, 2156);
});
// 27. quá sức ngay khi quay lại
V(2239, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300);
  at(430, 1330, 1, () => { box(-260, -200, 520, 40, 10, '#a8663c', 9); box(-230, -160, 24, 160, 6, '#8a5233', 7); box(206, -160, 24, 160, 6, '#8a5233', 7); });
  for (let i = 0; i < 6; i++) { const q = pop(f, 2243 + i * 6); ZPAPER(430, 600 - i * 50 * q, .35 * q + .001, 420, 300, f, { n: 2, rot: (i % 2 ? .05 : -.05) }); }
  TI(430, 1330, 1.0, { expr: 'strain', arms: 'flail', f });
  ZBAT(840, 800, .9, lerp(.7, .05, prog(f, 2250, 2330)), {});
  G(540, 410, K(f, 2241, 4), 'LAO VÀO VIỆC NGAY', '#fff6e6', 76);
  const q = pop(f, 2289); if (q > 0) G(840, 1010, q, 'XÓA LỢI ÍCH', '#fde3e3', 54);
});
// 28. kỳ nghỉ không vui
V(2358, f => {
  ZROOM('#9a8ab8', '#6d5470', 1300);
  ZBAT(660, 800, 1.1, 0, {}); ZPLUG(660, 1050, 1.3, 0);
  const k = (f % 24) < 6; if (k) star(300, 960, 40, '#fff1a6', 3);
  ZX(660, 800, pop(f, 2392), 120);
  TI(170, 1330, .85, { expr: 'sad', arms: 'hang', f });
  G(540, 410, K(f, 2360, 4), 'KỲ NGHỈ KHÔNG VUI', '#fde3e3', 78);
  const q = pop(f, 2394); if (q > 0) G(540, 590, q, 'KHÔNG NẠP ĐƯỢC GÌ', '#fff6e6', 66);
});
// 29. không khuyên gì to tát
V(2446, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  at(780, 1250, pop(f, 2452), () => { poly([[-260, 0], [-60, -400], [40, -260], [140, -450], [300, 0]], '#8a8fb8', 11); poly([[110, -360], [140, -450], [180, -380]], '#fff6e6', 5); });
  ZX(780, 900, pop(f, 2470), 180);
  TI(300, 1330, 1.0, { expr: 'smug', arms: 'shrug', f });
  G(540, 410, K(f, 2448, 4), 'KHÔNG KHUYÊN GÌ TO TÁT', '#fff6e6', 62);
});
// 30. chỉ một điều nhỏ
V(2507, f => {
  ZROOM('#fff0c9', '#d9c08a', 1300);
  const s = pop(f, 2510); at(540, 880, 1 + prog(f, 2510, 2536) * .3, () => { ell(0, 0, 36 * s, 26 * s, '#9a8a60', 8); });
  TI(250, 1330, .9, { expr: 'wink', arms: 'point', f });
  G(540, 410, K(f, 2509, 4), 'CHỈ MỘT ĐIỀU NHỎ', '#ffe45e', 80);
});
// 31. đừng ngạc nhiên nếu ngày đi làm lại thấy nặng
V(2536, f => {
  ZROOM('#fde3e3', '#d9a8a8', 1300);
  box(160, 1040, 760, 40, 14, '#a8663c', 10); box(300, 780, 260, 230, 16, '#2f2430', 9); box(316, 796, 228, 170, 8, '#cfeaff', 0);
  TI(740, 1330, 1.0, { expr: 'strain', arms: 'cheek', f });
  at(740, 1330 - 345 - 40 * pop(f, 2545), 1, () => { box(-90, -60, 180, 60, 12, '#8a8fb8', 9); words('NẶNG', 0, -28, 50, '#fff6e6'); });
  ZBAT(300, 640, .55, .4, {});
  G(540, 410, K(f, 2538, 4), 'ĐỪNG NGẠC NHIÊN', '#fff6e6', 78);
});
// 32. không phải do bạn kém
V(2610, f => {
  ZROOM('#c9f0c0', '#8fc88f', 1300);
  TI(540, 1330, .7, { expr: 'happy', arms: 'thumb', f });
  at(540, 740, pop(f, 2614), () => { ZBAT(0, 0, 1.0, .25, {}); ZX(0, 0, 1, 120); });
  G(540, 410, K(f, 2612, 4), 'KHÔNG PHẢI DO BẠN KÉM', '#fff6e6', 66);
});
// 33. pin nào cũng tụt
V(2657, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  for (let i = 0; i < 3; i++) ZBAT(540, 580 + i * 160, .6 * pop(f, 2660 + i * 6), lerp([.9, .75, .6][i], [.3, .25, .2][i], prog(f, 2664, 2692)), {});
  for (let i = 0; i < 3; i++) at(180, 580 + i * 160, pop(f, 2664 + i * 6), () => { poly([[-26, -20], [0, 26], [26, -20]], '#e8484c', 6); });
  TI(540, 1330, .6, { expr: 'smug', arms: 'hips', f });
  G(540, 410, K(f, 2659, 4), 'PIN NÀO CŨNG TỤT', '#ffe45e', 84);
});
// 34. sáng ngày 11 tháng Hai
V(2709, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a'); ZSUN(900, 380, 1.1, f); ZDEC(f);
  at(690, 860, pop(f, 2712), () => { box(-300, -300, 600, 600, 26, '#fff6e6', 11); box(-300, -300, 600, 110, 26, '#c23b3f', 11); words('THÁNG HAI', 0, -245, 66, '#fff6e6'); words('11', 0, 40, 300, INK); });
  TI(160, 1330, .85, { expr: 'flat', arms: 'hang', f });
  G(540, 410, K(f, 2711, 4), 'SÁNG ĐI LÀM LẠI', '#fff6e6', 76);
});
// 35. pin của bạn còn bao nhiêu?
V(2756, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  ZBAT(660, 820, 1.15, .5 + .12 * Math.sin(f * .12), { q: 1 });
  for (let i = 0; i < 3; i++) at(400 + i * 250, 560 + Math.sin(f * .15 + i) * 16, 1, () => words('?', 0, 0, 150, '#ffe45e', 20));
  TI(170, 1330, .85, { expr: 'think', arms: 'think', f });
  G(540, 410, K(f, 2758, 4), 'PIN CỦA BẠN?', '#fff6e6', 90);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [136, 460, 1411, 2082, 2709]);
