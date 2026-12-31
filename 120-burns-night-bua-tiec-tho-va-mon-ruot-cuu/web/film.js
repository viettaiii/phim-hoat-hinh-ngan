const TOTAL = 2902;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 134 : 138); if (l2) ctx.fillText(l2, 44, 198); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZHALL = (f) => { box(-300, -300, 1700, 2600, 0, '#5a2f2a', 0); for (let i = 0; i < 9; i++) box(-60 + i * 140, -300, 70, 1700, 0, i % 2 ? '#6a3832' : '#5f322d', 0); for (const x of [200, 540, 880]) { ell(x, 330, 26, 26, '#ffe9a0', 6); limb([[x, 300], [x, 250]], INK, 6); } box(-300, 1250, 1700, 900, 0, '#7b5230', 8); box(-300, 1250, 1700, 40, 0, 'rgba(0,0,0,.15)', 0); };
const ZHILLS = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#a9c4e0'); g.addColorStop(1, '#e8eef2'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (const [x, y, s] of [[200, 600, 1], [800, 520, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); poly([[-100, 1250], [250, 800], [560, 1250]], '#7d8f6a', 8); poly([[300, 1250], [760, 720], [1200, 1250]], '#8a9d74', 8); box(-300, 1220, 1700, 900, 0, '#9cb07a', 8); };
const ZPAWN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { const bob = o.bob ? Math.sin(f * .12 + (o.ph || 0)) * 5 : 0; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, o.hair || '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, 6, INK, 0); limb([[-16, -206 + bob], [0, -196 + bob], [16, -206 + bob]], INK, 5); });
const ZTABLE = (x, y, w) => { box(x - w / 2, y, w, 40, 10, '#a8663c', 10); box(x - w / 2 + 40, y + 40, 40, 120, 6, '#6d4226', 8); box(x + w / 2 - 80, y + 40, 40, 120, 6, '#6d4226', 8); };
const ZHAG = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 118, 74, '#8a5a3a', 9); for (const [dx, dy] of [[-50, -20], [10, -34], [56, -10], [-20, 20], [40, 28], [-70, 12]]) ell(dx, dy, 9, 7, '#5a3822', 0); ell(-40, -38, 30, 12, 'rgba(255,255,255,.35)', 0, -.3); }, rot);
const ZDISH = (x, y, s, withHag = true) => at(x, y, s, () => { ell(0, 30, 230, 56, '#c9d0da', 9); ell(0, 14, 190, 40, '#eef1f6', 6); if (withHag) ZHAG(0, -34, 1.1); });
const ZSTEAM = (x, y, f, n = 3) => { for (let i = 0; i < n; i++) { const p = ((f * .02 + i / n) % 1); ctx.globalAlpha = (1 - p) * .6; limb([[x + i * 40 - 40, y - p * 120], [x + i * 40 - 28 + Math.sin(f * .2 + i) * 10, y - p * 120 - 40]], '#fff6e6', 12); ctx.globalAlpha = 1; } };
const ZKNIFE = (x, y, s, rot = 0) => at(x, y, s, () => { poly([[-14, -150], [14, -150], [24, 0], [-24, 0]], '#e8edf4', 7); box(-30, 0, 60, 24, 6, '#c9a64a', 7); box(-16, 24, 32, 90, 8, '#5a2f2a', 7); }, rot);
const ZPAGE = (x, y, s, title, rot = 0, lines = 5) => at(x, y, s, () => { box(-210, -270, 420, 540, 18, '#fff6e6', 10); if (title) { words(title[0], 0, -200, 54, INK); if (title[1]) words(title[1], 0, -140, 54, INK); } for (let i = 0; i < lines; i++) limb([[-150, -60 + i * 62], [150 - (i % 2) * 50, -60 + i * 62]], '#8a909c', 12); }, rot);
const ZCAL = (x, y, s, mo, day, f = 0, ring = 0) => at(x, y, s, () => { box(-230, -260, 460, 520, 24, '#fff6e6', 11); box(-230, -260, 460, 100, 24, '#c23b3f', 11); words(mo, 0, -208, 58, '#fff6e6'); words(day, 0, 40, 220, INK); for (const k of [-1, 1]) ell(k * 120, -270, 14, 14, INK, 4); if (ring > 0) { ctx.lineWidth = 16 * ring; ctx.strokeStyle = '#c23b3f'; ctx.beginPath(); ctx.ellipse(0, 20, 190 * ring, 150 * ring, -.05, 0, TAU); ctx.stroke(); } });
const ZPIPER = (x, y, s, f = 0) => at(x, y, s, () => { const b = Math.sin(f * .3) * 4; box(-56, -190, 112, 190, 40, '#2f5d8a', 9); poly([[-56, -120], [56, -120], [56, -90], [-56, -90]], '#c23b3f', 0); ell(0, -250 + b, 58, 58, SKIN, 9); ell(0, -280 + b, 60, 34, '#a8663c', 7); ell(-6, -172 + b, 70, 46, '#a8663c', 9); limb([[30, -200 + b], [150, -330 + b]], '#3a2a20', 14); limb([[10, -208 + b], [90, -300 + b]], '#3a2a20', 10); limb([[60, -250 + b], [120, -380 + b]], '#3a2a20', 10); for (let i = 0; i < 2; i++) { const p = ((f * .03 + i / 2) % 1); ctx.globalAlpha = 1 - p; words('♪', 150 + p * 70, -400 - p * 90, 56, '#ffe45e'); ctx.globalAlpha = 1; } });
const ZCOT = (x, y, s) => at(x, y, s, () => { box(-230, -230, 460, 230, 8, '#efe6d4', 10); poly([[-290, -220], [0, -420], [290, -220]], '#c8a45a', 10); box(-40, -150, 80, 150, 10, '#6d4226', 8); box(-180, -170, 80, 80, 8, '#cfeaff', 8); box(100, -170, 80, 80, 8, '#cfeaff', 8); box(120, -380, 50, 90, 4, '#8a909c', 7); });
const ZHEART = (x, y, s, col = '#e0484c') => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-120, -20, -70, -100, 0, -40); ctx.bezierCurveTo(70, -100, 120, -20, 0, 60); ctx.closePath(); paint(col, 9); });
const ZPOT = (x, y, s, f = 0) => at(x, y, s, () => { box(-170, -110, 340, 170, 40, '#6e7480', 10); box(-200, -126, 400, 34, 14, '#8a909c', 9); ell(-200, -60, 24, 24, 'rgba(0,0,0,0)', 9); ell(200, -60, 24, 24, 'rgba(0,0,0,0)', 9); ZSTEAM(0, -140, f); });
const ZTAG = (x, y, s, t, col) => { if (s > 0) at(x, y, s, () => { ctx.font = '900 54px Arial'; const w = ctx.measureText(t).width + 70; box(-w / 2, -48, w, 96, 30, col, 8); words(t, 0, 4, 54, INK); }); };
const ZCONF = (f, a, n = 26) => { const p = prog(f, a, a + 60); if (p > 0 && p < 1) for (let i = 0; i < n; i++) { const x = 540 + (rnd(i) - .5) * 1000, y = 200 + p * 1000 * (.6 + rnd(i + 9) * .6) - 200 * (1 - p); box(x, y, 22, 22, 4, ['#ffe45e', '#e0484c', '#3f74b5', '#7fcf6a'][i % 4], 4); } };

// ---------- cảnh ----------
// 1. móc: đọc thơ cho món ăn
V(0, f => {
  ZHALL(f); ZTABLE(540, 1180, 900);
  ZDISH(540, 1130, 1.2); ZSTEAM(540, 1060, f);
  at(260, 760, 1, () => ZPAGE(0, 0, .6, 0, -.1 + Math.sin(f * .1) * .05, 3));
  TI(210, 1330, 1.0, { expr: 'happy', arms: 'hold', f });
  const s = 1 + .03 * Math.sin(f * .3);
  big('ĐỌC THƠ', 540, 330, s, 170, '#fff6e6', -.03);
  big('CHO MÓN ĂN', 540, 520, s, 130, '#ffe45e', .02);
  for (let i = 0; i < 3; i++) { const p = ((f * .03 + i / 3) % 1); ctx.globalAlpha = 1 - p; words('♪', 400 + i * 40 + p * 60, 900 - p * 100, 56, '#ffe45e'); ctx.globalAlpha = 1; }
});
// 2. rồi mới cắt
V(77, f => {
  ZHALL(f); ZTABLE(540, 1180, 900); ZDISH(540, 1130, 1.3);
  const p = prog(f, 86, 100); ZKNIFE(540 + (1 - p) * 120, 700 + p * 320, 1.3, -.4 * (1 - p) + .1);
  const x = pop(f, 100, 6); if (x > 0) at(540, 1000, x, () => { for (let i = 0; i < 6; i++) { const a = i * 1.05; limb([[Math.cos(a) * 40, Math.sin(a) * 40], [Math.cos(a) * 110, Math.sin(a) * 110]], '#ffe45e', 12); } });
  TI(150, 1330, .95, { expr: 'shock', arms: 'up', f });
  big('RỒI MỚI CẮT', 540, 400, K(f, 77, 3), 140, '#ffe45e', .02);
});
// 3. Burns Night, Scotland
V(118, f => {
  ZHILLS(f);
  for (let i = 0; i < 7; i++) { const x = 60 + i * 160; poly([[x, 330 + Math.sin(f * .1 + i) * 6], [x + 70, 330], [x + 35, 410]], i % 2 ? '#e0484c' : '#ffe45e', 6); }
  limb([[0, 330], [1080, 330]], INK, 6);
  big('BURNS NIGHT', 540, 560, K(f, 120, 6), 140, '#fff6e6', -.02);
  G(540, 720, K(f, 150, 6), 'SCOTLAND', '#cfeaff', 80);
  TI(300, 1330, 1.0, { expr: 'happy', arms: 'wave', f });
  ZSTEAM(800, 1230, f);
  ZDISH(800, 1220, .75);
});
// 4. ngày 25 tháng Một
V(175, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZCAL(540, 800, 1.35 * K(f, 177, 8), 'THÁNG MỘT', '25', f, prog(f, 190, 205));
  G(540, 420, K(f, 175, 4), 'MỖI NĂM MỘT LẦN', '#fff6e6', 62);
});
// 5. theo bài viết của Đại học Stirling
V(223, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const s = pop(f, 226); at(540, 800, s, () => { box(-290, -330, 580, 660, 22, '#fff6e6', 11); box(-250, -290, 500, 80, 10, '#3f74b5', 8); words('BÀI VIẾT', 0, -250, 60, '#fff6e6'); for (let i = 0; i < 7; i++) limb([[-230, -150 + i * 62], [-230 + (i % 3 === 2 ? 270 : 460) * prog(f, 232 + i * 4, 246 + i * 4), -150 + i * 62]], '#8a909c', 14); ZHAG(150, 160, .6); }, -.03);
  ZSRC(f, 223, 271, 'Nguồn: Đại học Stirling');
  TI(250, 1330, .85, { expr: 'smug', arms: 'point', f });
});
// 6. ngày sinh nhà thơ
V(271, f => {
  ZROOM('#fde3e3', '#e0b0b0', 1300);
  at(540, 940, K(f, 273, 8), () => { box(-230, -60, 460, 160, 20, '#f6d9b0', 10); box(-190, -140, 380, 90, 20, '#fff6e6', 10); for (const dx of [-100, 0, 100]) { box(dx - 8, -230, 16, 90, 4, '#3f74b5', 6); ell(dx, -250 + Math.sin(f * .3 + dx) * 3, 12, 20, '#ffb347', 5); } });
  G(540, 440, K(f, 271, 4), 'NGÀY SINH', '#ffe45e', 90);
  ZCAL(860, 1130, .45, 'THG 1', '25', f);
  TI(220, 1330, 1.0, { expr: 'wink', arms: 'up', f });
});
// 7. nhà thơ Robert Burns
V(299, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const s = pop(f, 302); at(540, 1330, s, () => { box(-70, -230, 140, 230, 44, '#7a4a2a', 9); ell(0, -300, 62, 62, '#ffffff', 0); ell(0, -300, 62, 62, '#6c6272', 9); ell(0, -330, 64, 34, '#3a2a20', 7); ell(28, -270, 0, 0, INK, 0); limb([[40, -190], [120, -250]], INK, 12); limb([[120, -250], [190, -400]], '#fff6e6', 10); box(-110, -170, 110, 40, 8, '#fff6e6', 7); });
  at(540, 520, K(f, 304, 6), () => { ctx.font = '900 84px Arial'; const w = ctx.measureText('ROBERT BURNS').width + 80; box(-w / 2, -74, w, 148, 28, '#fff6e6', 9); words('ROBERT BURNS', 0, -14, 84, INK); words('NHÀ THƠ', 0, 40, 46, '#6a5a9c'); });
});
// 8. 1759, Ayr
V(338, f => {
  ZHILLS(f);
  ZCOT(540, 1240, 1.1);
  const t = K(f, 341, 6); big('1759', 540, 480, t, 230, '#fff6e6', -.02);
  const q = K(f, 372, 6); G(540, 700, q, 'AYR', '#cfeaff', 90);
  ZSRC(f, 338, 414, 'Nguồn: Đại học Stirling');
});
// 9. 1796 ông mất
V(414, f => {
  ZROOM('#dfe3ea', '#a8b0bc', 1300);
  limb([[140, 900], [940, 900]], INK, 12);
  const p = prog(f, 424, 450);
  for (const [x, t] of [[200, '1759'], [880, '1796']]) { ell(x, 900, 28, 28, '#ffe45e', 8); words(t, x, 800, 90, INK); }
  ell(200 + 680 * p, 900, 22, 22, '#e0484c', 6);
  big('ÔNG MẤT', 540, 480, K(f, 416, 6), 130, '#fff6e6', -.02);
  TI(540, 1330, .9, { expr: 'sad', arms: 'hang', f });
});
// 10. hơn 550 bài thơ và bài hát
V(473, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const n = Math.floor(prog(f, 478, 520) * 9);
  for (let i = 0; i < n; i++) box(240 + (i % 3) * 200 - 40, 1230 - Math.floor(i / 3) * 70, 190, 62, 10, ['#3f74b5', '#c23b3f', '#2f8a5a'][i % 3], 8);
  for (let i = 0; i < 4; i++) { const p = ((f * .02 + i / 4) % 1); ctx.globalAlpha = 1 - p; words(i % 2 ? '♪' : '✎', 300 + i * 150, 850 - p * 200, 70, '#ffe45e'); ctx.globalAlpha = 1; }
  big('550+', 540, 440, K(f, 475, 6), 240, '#ffe45e', -.03);
  big('BÀI THƠ VÀ BÀI HÁT', 540, 640, K(f, 500, 6), 82, '#fff6e6', .01);
  TI(860, 1330, .9, { expr: 'shock', arms: 'up', f });
});
// 11. giờ đến món chính: haggis
V(554, f => {
  ZHALL(f); ZTABLE(540, 1180, 900);
  const lift = prog(f, 598, 614);
  ZDISH(540, 1130, 1.3, lift > 0);
  if (lift < 1) at(540, 1090 - lift * 400, 1, () => { ctx.beginPath(); ctx.arc(0, 0, 220, Math.PI, 0); ctx.closePath(); paint('#d8dde6', 9); box(-230, 0, 460, 30, 8, '#c9d0da', 8); ell(0, -230, 24, 24, '#c9d0da', 8); });
  big('MÓN CHÍNH', 540, 380, K(f, 556, 4), 140, '#fff6e6', -.02);
  const h = pop(f, 602); if (h > 0) { big('HAGGIS', 540, 560, h, 190, '#ffe45e', .02); ZSTEAM(540, 1060, f); }
  TI(160, 1330, .9, { expr: lift > 0 ? 'happy' : 'smug', arms: 'point', f });
});
// 12. nguyên liệu
V(632, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZPOT(540, 1150, 1.2, f);
  const L = [['TIM', 632, 440, '#f6a5a5', 220], ['GAN', 667, 440, '#d9a566', 860], ['PHỔI', 676, 590, '#f7c9cf', 220], ['HÀNH', 697, 590, '#f3e0ff', 860], ['YẾN MẠCH', 725, 740, '#ffe9a0', 330], ['MỠ', 742, 740, '#fff6e6', 800], ['NƯỚC HẦM', 748, 890, '#cfeaff', 300], ['GIA VỊ', 762, 890, '#c9f0c0', 770]];
  for (const [t, a, y, c, x] of L) { const s = pop(f, a, 7); ZTAG(x, y, s, t, c); }
  const q = pop(f, 697); if (q > 0 && q < 1.5) for (let i = 0; i < 6; i++) { const p = ((f * .05 + i / 6) % 1); ZHAG(540 + (rnd(i) - .5) * 200, 1030 - p * 80, .1 * q, i); }
});
// 13. truyền thống: nhồi vào dạ dày
V(793, f => {
  ZROOM('#fff0c9', '#d9b88a', 1300);
  const p = prog(f, 820, 870);
  at(540, 960, K(f, 800, 8), () => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.bezierCurveTo(-190, -200, 190, -200, 170, 0); ctx.bezierCurveTo(190, 200, -190, 200, -170, 0); paint('#f2d2c0', 10); ell(0, 0, 95 * p, 75 * p, '#8a5a3a', 7); limb([[-150, -150], [-60, -230]], '#8a909c', 10); });
  G(540, 460, K(f, 795, 6), 'THEO TRUYỀN THỐNG', '#fff6e6', 70);
  at(540, 1230, 1, () => { ZHAG(-300 + p * 300, 0, .5 * (1 - p * .2)); limb([[-200, 0], [-120, 0]], '#ffe45e', 12); });
  TI(860, 1330, .9, { expr: 'strain', arms: 'hold', f });
});
// 14. neeps và tatties
V(902, f => {
  ZROOM('#e6f2dc', '#a8c88a', 1300);
  for (const [x, y, t, col, a, gl] of [[290, 860, 'NEEPS', '#f4a860', 959, 'củ cải nghiền'], [790, 860, 'TATTIES', '#f6efd8', 991, 'khoai nghiền']]) {
    const s = pop(f, a - 40 + (a === 991 ? 20 : 0), 10);
    at(x, y, s, () => { ell(0, 20, 200, 60, '#eef1f6', 9); ell(0, -10, 150, 70, col, 9); for (let i = 0; i < 4; i++) ell(-60 + i * 40, -40 + (i % 2) * 20, 18, 10, 'rgba(255,255,255,.4)', 0); });
    G(x, 620, K(f, a, 4), t, '#fff6e6', 66); ZTAG(x, 1060, K(f, a + 6, 4), gl, '#ffe45e');
  }
  ZHAG(540, 1230, .7);
  TI(540, 1330, .75, { expr: 'happy', arms: 'thumb', f });
});
// 15. phần hay nhất
V(1057, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  at(540, 720, K(f, 1059, 8) * (1 + .03 * Math.sin(f * .3)), () => star(0, 0, 230, '#ffe45e', 12));
  big('HAY NHẤT', 540, 710, K(f, 1062, 6), 120, INK, 0);
  big('PHẦN', 540, 380, K(f, 1059, 4), 140, '#fff6e6', -.03);
  TI(540, 1330, .8, { expr: 'wink', arms: 'up', f });
});
// 16. bài thơ Address to a Haggis
V(1109, f => {
  ZHALL(f);
  at(540, 800, K(f, 1112, 8), () => ZPAGE(0, 0, 1.35, ['ADDRESS TO', 'A HAGGIS'], -.03, 4));
  ZHAG(860, 1150, .8);
  G(540, 410, K(f, 1205, 4), 'BURNS VIẾT KHEN MÓN ĂN', '#ffe45e', 54);
  TI(200, 1330, .95, { expr: 'happy', arms: 'point', f });
});
// 17. bưng ra trên đĩa bạc, kèn túi
V(1270, f => {
  ZHALL(f); ZTABLE(540, 1280, 1000);
  const p = prog(f, 1272, 1332);
  const x = lerp(1250, 700, p);
  ZDISH(x, 1120, 1.0); ZSTEAM(x, 1060, f);
  const pp = pop(f, 1339, 10); if (pp > 0) ZPIPER(260, 1330, 1.1 * pp, f);
  big('ĐĨA BẠC', 540, 380, K(f, 1272, 4), 130, '#fff6e6', -.02);
  G(540, 560, K(f, 1339, 4), 'KÈN TÚI DẪN VÀO', '#cfeaff', 62);
});
// 18. khách mời đứng lên đọc thơ
V(1396, f => {
  ZHALL(f); ZTABLE(540, 1180, 1000); ZDISH(540, 1130, .9);
  NA(300, 1330, 1.0, { expr: 'happy', arms: 'hold', f });
  at(300, 760, 1, () => ZPAGE(0, 0, .55, 0, -.05, 3));
  for (const x of [760, 920]) ZPAWN(x, 1180, .7, x > 800 ? '#7fcf6a' : '#c23b3f', f, { bob: 1, ph: x });
  G(540, 400, K(f, 1398, 4), 'KHÁCH ĐỨNG LÊN ĐỌC THƠ', '#fff6e6', 54);
});
// 19. dao nghi lễ cắt
V(1454, f => {
  ZHALL(f); ZTABLE(540, 1180, 1000); ZDISH(540, 1130, 1.3);
  const p = prog(f, 1490, 1512), r = pop(f, 1460, 8);
  ZKNIFE(540 + 60 * (1 - p), 560 + p * 450, 1.5 * r, .15 * (1 - p));
  if (p >= 1) { const q = pop(f, 1512, 6); at(540, 1100, q, () => { limb([[-120, -10], [120, 10]], '#ffe45e', 10); }); }
  big('DAO NGHI LỄ', 540, 330, K(f, 1456, 4), 130, '#ffe45e', -.02);
  TI(160, 1330, .9, { expr: 'shock', arms: 'cross', f });
});
// 20. món ăn nghe thơ trước khi bị cắt
V(1532, f => {
  ZROOM('#f3e0ff', '#c8b0e0', 1300);
  const s = pop(f, 1536); at(540, 1020, s, () => { ZDISH(0, 0, 1.25); for (const k of [-1, 1]) ell(k * 150, -110, 36, 54, '#f2d2c0', 8, k * .3); });
  for (let i = 0; i < 3; i++) { const p = ((f * .03 + i / 3) % 1); ctx.globalAlpha = 1 - p; words('♪', 100 + i * 60 + p * 30, 800 - p * 200, 70, '#ffe45e'); words('♪', 940 - i * 60 - p * 30, 800 - p * 200, 70, '#ffe45e'); ctx.globalAlpha = 1; }
  G(540, 400, K(f, 1534, 4), 'NGHE THƠ RỒI BỊ CẮT', '#fff6e6', 58);
  TI(540, 1330, .8, { expr: 'smug', arms: 'shrug', f });
});
// 21. vì sao
V(1607, f => {
  ZROOM('#e6f2dc', '#a8c88a', 1300);
  TI(300, 1330, 1.0, { expr: 'smug', arms: 'think', f });
  for (let i = 0; i < 4; i++) at(560 + (i % 2) * 250, 650 + Math.floor(i / 2) * 250 + Math.sin(f * .12 + i) * 12, 1, () => words('?', 0, 0, 200 - i * 20, '#ffe45e', 18));
  big('VÌ SAO?', 540, 400, K(f, 1609, 4), 170, '#fff6e6', -.03);
});
// 22. không bắt đầu từ ngày sinh
V(1667, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZCAL(540, 820, 1.3, 'THÁNG MỘT', '25', f, 0);
  const p = pop(f, 1690, 10); if (p > 0) at(860, 560, p, () => { ell(0, 0, 90, 90, '#e0484c', 10); limb([[-40, -40], [40, 40]], '#fff6e6', 22); limb([[40, -40], [-40, 40]], '#fff6e6', 22); });
  G(540, 400, K(f, 1669, 4), 'KHÔNG BẮT ĐẦU TỪ ĐÂY', '#fff6e6', 60);
});
// 23. theo Stirling, 1801
V(1733, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCAL(540, 760, 1.15 * K(f, 1763, 8), 'BỮA TIỆC', '1801', f, 0);
  G(540, 400, K(f, 1735, 4), 'BỮA ĐẦU TIÊN', '#ffe45e', 80);
  ZSRC(f, 1733, 1845, 'Nguồn: Đại học Stirling');
  TI(540, 1330, .8, { expr: 'happy', arms: 'point', f });
});
// 24. chín người bạn thân
V(1845, f => {
  ZHALL(f); ZTABLE(540, 1120, 900);
  const cols = ['#c23b3f', '#3f74b5', '#2f8a5a', '#e0a030', '#8e4aa8', '#2fa8a0', '#d66a8a', '#6a7a3a', '#4a4a6a'];
  for (let i = 0; i < 9; i++) { const s = pop(f, 1848 + i * 5, 8); ZPAWN(120 + i * 105, 1130, .5 * s, cols[i], f, { bob: 1, ph: i }); }
  ZHAG(540, 1090, .6);
  big('9', 300, 400, K(f, 1848, 6), 300, '#ffe45e', -.04);
  big('NGƯỜI BẠN', 640, 380, K(f, 1860, 6), 100, '#fff6e6', .01);
  big('THÂN', 640, 500, K(f, 1866, 6), 100, '#fff6e6', .01);
});
// 25. 5 năm ngày mất
V(1894, f => {
  ZROOM('#dfe3ea', '#a8b0bc', 1300);
  limb([[140, 900], [940, 900]], INK, 12);
  for (const [x, t] of [[200, '1796'], [880, '1801']]) { ell(x, 900, 28, 28, '#ffe45e', 8); words(t, x, 800, 90, INK); }
  const p = prog(f, 1900, 1930); for (let i = 0; i < 5; i++) if (p > i / 5) ell(280 + i * 140, 900, 14, 14, '#e0484c', 5);
  big('5 NĂM', 540, 480, K(f, 1896, 6), 190, '#ffe45e', -.03);
  G(540, 1050, K(f, 1920, 6), 'NGÀY ÔNG MẤT', '#fff6e6', 66);
  TI(900, 1330, .6, { expr: 'sad', arms: 'hang', f });
});
// 26. Burns Cottage, Alloway
V(1968, f => {
  ZHILLS(f);
  ZCOT(540, 1260, 1.3 * K(f, 1970, 8));
  G(540, 420, K(f, 1970, 4), 'BURNS COTTAGE', '#fff6e6', 80);
  G(540, 600, K(f, 2007, 4), 'ALLOWAY', '#cfeaff', 80);
});
// 27. bữa tối: haggis, thơ, phát biểu
V(2054, f => {
  ZHALL(f);
  const it = [[300, 650, 2054, 'HAGGIS', () => ZHAG(0, 0, 1.2)], [780, 650, 2093, 'ĐỌC THƠ', () => ZPAGE(0, 0, .55, 0, 0, 3)], [540, 1060, 2139, 'PHÁT BIỂU', () => { box(-60, -60, 120, 200, 10, '#a8663c', 9); box(-90, -80, 180, 30, 8, '#c9904a', 8); ZPAWN(0, -80, .6, '#3f74b5', f); }]];
  it.forEach(([x, y, a, t, fn]) => { const s = pop(f, a, 8) * .8; if (s > 0) { at(x, y, s, () => { box(-210, -190, 420, 380, 30, '#fff6e6', 10); fn(); }); G(x, y + 185 * s / .8, s / .8, t, '#ffe45e', 52); } });
  for (let i = 0; i < 4; i++) { const p = ((f * .025 + i / 4) % 1); ctx.globalAlpha = Math.sin(p * Math.PI); words(i % 2 ? '♪' : '✦', 100 + i * 290, 1330 - p * 200, 64, '#ffe45e'); ctx.globalAlpha = 1; }
});
// 28. thành công
V(2210, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZCONF(f, 2214);
  big('THÀNH CÔNG!', 540, 440, K(f, 2212, 6), 125, '#fff6e6', -.03);
  for (let i = 0; i < 5; i++) ZPAWN(160 + i * 190, 1250, .8, ['#c23b3f', '#3f74b5', '#2f8a5a', '#e0a030', '#8e4aa8'][i], f, { bob: 1, ph: i });
  TI(540, 1330, 1.0, { expr: 'happy', arms: 'up', f });
});
// 29. lần sau, đúng ngày sinh
V(2300, f => {
  ZROOM('#fde3e3', '#e0b0b0', 1300);
  ZCAL(540, 800, 1.3, 'THÁNG MỘT', '25', f, prog(f, 2330, 2350));
  G(540, 410, K(f, 2300, 4), 'LẦN SAU: ĐÚNG NGÀY', '#ffe45e', 62);
  TI(220, 1330, .8, { expr: 'wink', arms: 'point', f });
});
// 30. hơn hai trăm năm
V(2380, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  limb([[100, 900], [980, 900]], INK, 12);
  const p = prog(f, 2384, 2450);
  for (let i = 0; i < 11; i++) { const x = 130 + i * 82; if (p > i / 11) { ell(x, 900, 18, 18, '#ffe45e', 6); if (i % 5 === 0) at(x, 810, 1, () => { ZPAWN(0, 0, .0001, '#fff'); box(-6, -50, 12, 50, 3, '#fff6e6', 5); ell(0, -64, 8, 14, '#ffb347', 4); }); } }
  words('1801', 130, 1000, 70, INK); words('NAY', 950, 1000, 70, INK);
  big('200+', 540, 500, K(f, 2382, 6), 250, '#ffe45e', -.03);
  big('NĂM', 540, 680, K(f, 2416, 6), 120, '#fff6e6', .01);
});
// 31. chín người bạn không muốn quên một người bạn
V(2470, f => {
  ZHALL(f);
  const cols = ['#c23b3f', '#3f74b5', '#2f8a5a', '#e0a030', '#8e4aa8', '#2fa8a0', '#d66a8a', '#6a7a3a', '#4a4a6a'];
  for (let i = 0; i < 9; i++) { const a = -Math.PI * .95 + i * Math.PI * .95 / 4.2 - 0; ZPAWN(540 + Math.cos(i * TAU / 9 - 1.2) * 400, 1130 + Math.sin(i * TAU / 9 - 1.2) * 150, .45, cols[i], f, { bob: 1, ph: i }); }
  const fr = pop(f, 2540, 10); at(540, 760, K(f, 2530, 8), () => { box(-160, -190, 320, 380, 20, '#c9a64a', 11); box(-130, -160, 260, 320, 10, '#e6dcf5', 7); ell(0, -30, 50, 50, '#8a7a9a', 6); box(-80, 40, 160, 100, 40, '#8a7a9a', 6); });
  ZHEART(540, 570, 1.0 + .06 * Math.sin(f * .2));
  G(540, 400, K(f, 2472, 4), 'CHÍN NGƯỜI BẠN', '#fff6e6', 66);
});
// 32. cái cớ để ngồi lại
V(2573, f => {
  ZROOM('#fff0c9', '#d9b88a', 1300);
  ZTABLE(540, 1200, 800); ZDISH(540, 1150, 1.0);
  const cols = ['#c23b3f', '#3f74b5', '#2f8a5a', '#e0a030'];
  ZPAWN(120, 1250, .8, cols[0], f, { bob: 1 }); ZPAWN(960, 1250, .8, cols[1], f, { bob: 1, ph: 2 });
  big('CÁI CỚ', 540, 400, K(f, 2605, 4), 190, '#ffe45e', -.03);
  G(540, 620, K(f, 2575, 4), 'MÓN CHỈ LÀ CỚ', '#fff6e6', 58);
  TI(540, 1330, .6, { expr: 'happy', arms: 'thumb', f });
});
// 33. ba việc dễ làm
V(2661, f => {
  ZROOM('#e6f2dc', '#a8c88a', 1300);
  const it = [[300, 650, 2707, 'CHỌN MỘT NGÀY', () => ZCAL(0, 0, .5, 'THG 1', '25', f, 0)], [780, 650, 2749, 'NẤU MỘT MÓN', () => ZPOT(0, 40, .8, f)], [540, 1060, 2771, 'ĐỌC MỘT BÀI THƠ', () => ZPAGE(0, 0, .5, 0, 0, 3)]];
  it.forEach(([x, y, a, t, fn]) => { const s = pop(f, a, 8) * .8; if (s > 0) { at(x, y, s, () => { box(-210, -190, 420, 380, 30, '#fff6e6', 10); fn(); }); G(x, y + 185 * s / .8, s / .8, t, '#ffe45e', 48); } });
  big('DỄ LÀM THEO', 540, 330, K(f, 2663, 4), 120, '#fff6e6', -.02);
});
// 34. kết: bạn nhớ ai?
V(2809, f => {
  ZHALL(f);
  ZTABLE(540, 1180, 900);
  ZDISH(540, 1120, 1.0); ZSTEAM(540, 1060, f);
  at(210, 900, 1, () => { box(-30, -20, 60, 30, 8, '#fff6e6', 7); box(-12, -90, 24, 80, 4, '#fff6e6', 7); ell(0, -108 + Math.sin(f * .3) * 3, 12, 22, '#ffb347', 4); });
  at(900, 940, 1, () => ZPAGE(0, 0, .4, 0, .05, 3));
  ZCAL(900, 560, .4, 'THG 1', '25', f);
  TI(250, 1330, 1.0, { expr: 'smug', arms: 'think', f });
  big('NHỚ AI?', 540, 330, K(f, 2842, 6), 190, '#ffe45e', -.03);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [118, 175, 554, 793, 1057, 1270, 1607, 1845, 2210, 2470, 2661, 2809]);
