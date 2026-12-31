const TOTAL = 2485;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 136); if (l2) ctx.fillText(l2, 44, 190); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.12)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSKYD = (f, a = '#8fd0f0', b = '#e8f4d8', gr = null) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); if (gr) { box(-300, 1250, 1700, 900, 0, gr, 8); } };
const ZNIGHT = (f, a = '#1f2250', b = '#5a4c8c') => { const g = ctx.createLinearGradient(0, -200, 0, 1500); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 18; i++) { const x = rnd(i + 3) * 1080, y = 120 + rnd(i + 40) * 900; star(x, y, 9 + 5 * Math.sin(f * .15 + i), '#fff1a6', 3); } };
const ZCLD = (x, y, s) => at(x, y, s, () => { for (const [dx, dy, r] of [[-70, 12, 52], [0, -22, 70], [72, 10, 52], [0, 18, 62]]) ell(dx, dy, r, r * .78, '#fff6e6', 7); });
const ZCLDS = (f, y0 = 500, n = 4, sp = .6) => { for (let i = 0; i < n; i++) ZCLD(((i * 360 + 100 - f * sp * (1 + i % 2 * .5)) % 1500 + 1500) % 1500 - 200, y0 + (i % 3) * 190, .9 + (i % 2) * .3); };
const ZSTOVE = (x, y, s, f, lit = 1) => at(x, y, s, () => { box(-150, -210, 300, 210, 16, '#b8683e', 10); for (let i = 0; i < 3; i++) box(-130 + i * 90, -190 + (i % 2) * 40, 80, 34, 6, 'rgba(255,255,255,.25)', 0); box(-70, -150, 140, 110, 22, '#2f2430', 8); if (lit) flames(0, -44, .34, f); ell(0, -226, 112, 38, '#6a6a76', 9); box(-100, -290, 200, 72, 20, '#8a8a96', 9); ell(0, -290, 100, 22, '#a8a8b4', 7); const q = (f * .04) % 1; for (let i = 0; i < 3; i++) { const t = (q + i / 3) % 1; ctx.globalAlpha = (1 - t) * .8; ell(-30 + i * 30 + Math.sin(f * .1 + i) * 8, -330 - t * 90, 24, 18, '#fff6e6', 0); ctx.globalAlpha = 1; } });
const ZGOD = (x, y, s, kind, f = 0, o = {}) => at(x, y + Math.sin(f * .1 + x) * (o.float || 0), s, () => {
  const rob = { ba: '#9a6bb8', cong: '#5f9a4c', tao: '#d6453f' }[kind];
  poly([[-76, 0], [-58, -200], [58, -200], [76, 0]], rob, 9);
  box(-64, -214, 128, 44, 16, '#ffd24a', 8); box(-40, 0 - 70, 80, 46, 10, 'rgba(255,255,255,.22)', 0);
  const sw = o.wave ? Math.sin(f * .25) * 24 : 0;
  limb([[-58, -180], [-96, -110]], rob, 34); limb([[58, -180], [100 + sw * .4, -118 - sw]], rob, 34);
  ell(-98, -102, 17, 17, SKIN, 6); ell(102 + sw * .4, -110 - sw, 17, 17, SKIN, 6);
  ell(0, -270, 50, 52, SKIN, 8);
  if (kind !== 'ba') { poly([[-38, -246], [38, -246], [0, -170]], '#f6f4ee', 7); box(-46, -352, 92, 54, 12, kind === 'cong' ? '#2f2430' : '#a8341f', 8); ell(-74, -326, 30, 11, kind === 'cong' ? '#2f2430' : '#a8341f', 7); ell(74, -326, 30, 11, kind === 'cong' ? '#2f2430' : '#a8341f', 7); }
  else { ell(0, -330, 54, 26, '#d8d8e2', 7); ell(0, -358, 24, 22, '#d8d8e2', 7); box(-44, -310, 88, 16, 8, '#e8484c', 5); }
  const bl = ((f + 50) % 90) < 4;
  for (const d of [-1, 1]) { if (bl) limb([[d * 24 - 9, -272], [d * 24 + 9, -272]], INK, 5); else ell(d * 24, -272, 6, 8, INK, 0); }
  limb([[-14, -246 + (kind === 'ba' ? 0 : 0)], [0, -238], [14, -246]], kind === 'ba' ? '#a8341f' : '#c98a7a', 5);
});
const ZSIL = (x, y, s, f = 0, up = 0) => at(x, y, s, () => {
  poly([[-70, 0], [-52, -200], [52, -200], [70, 0]], '#7a8092', 9); limb([[-52, -180], [-86, -110]], '#7a8092', 32);
  limb([[52, -180], up ? [84, -300] : [90, -112]], '#7a8092', 32); ell(up ? 84 : 92, up ? -312 : -104, 16, 16, '#a8afc0', 6);
  ell(0, -268, 48, 50, '#a8afc0', 8); for (const d of [-1, 1]) ell(d * 22, -270, 17, 17, '#fff6e6', 5); limb([[-5, -270], [5, -270]], INK, 4);
});
const ZCARP = (x, y, s, f = 0, rot = 0, flip = 1) => at(x, y, s, () => {
  const w = Math.sin(f * .3) * 14;
  poly([[-84, 0], [-150, -44 + w], [-134, 0], [-150, 44 + w]], '#e8484c', 8);
  ell(0, 0, 104, 54, '#f26a3c', 9); ell(-4, 24, 66, 22, '#ffd8a8', 0);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(-44 + i * 34 + j * 17, -16 + j * 22, 13, 0, Math.PI); paint(null, 3); }
  poly([[-24, -48], [8, -86 + w * .4], [52, -46]], '#e8484c', 7); poly([[-10, 30], [20, 64 - w * .3], [40, 34]], '#e8484c', 6);
  ell(64, -12, 10, 10, '#fff', 3); ell(66, -12, 4, 4, INK, 0);
  limb([[96, 10], [124, 24], [136, 52]], '#f6c64a', 4); limb([[96, 20], [118, 40], [110, 66]], '#f6c64a', 4);
}, rot, flip);
const ZPAGE = (x, y, s, top, big_, small, col = '#c23b3f', bsize = 190, rot = 0) => at(x, y, s, () => { box(-240, -300, 480, 600, 26, '#fff6e6', 11); box(-240, -300, 480, 110, 26, col, 11); words(top, 0, -244, 54, '#fff6e6'); words(big_, 0, -20, bsize, INK); words(small, 0, 200, 56, col); }, rot);
const ZBOOK = (x, y, s, f, a) => at(x, y, s, () => {
  box(-330, -400, 660, 800, 26, '#8a5233', 11); box(-300, -370, 600, 740, 14, '#fff6e6', 8); limb([[0, -370], [0, 370]], '#c9b08a', 8);
  words('THIỆN', -150, -320, 62, '#1f7a43'); words('ÁC', 150, -320, 62, '#c23b3f');
  for (let i = 0; i < 4; i++) { const p = pop(f, a + i * 8, 8); if (p > 0) { limb([[-250, -210 + i * 120], [-60, -210 + i * 120]], '#b9bfcc', 12); at(-150, -250 + i * 120, p, () => limb([[-40, 0], [-8, 34], [46, -34]], '#1f7a43', 14)); } }
  for (let i = 0; i < 3; i++) { const p = pop(f, a + 36 + i * 8, 8); if (p > 0) { limb([[60, -210 + i * 120], [250, -210 + i * 120]], '#b9bfcc', 12); at(150, -250 + i * 120, p, () => { limb([[-30, -30], [30, 30]], '#c23b3f', 14); limb([[30, -30], [-30, 30]], '#c23b3f', 14); }); } }
});
const ZTRAY = (x, y, s, f = 0, big_ = 0) => at(x, y, s, () => {
  box(-190, -18, 380, 40, 16, '#a8663c', 9);
  box(-150, -80, 56, 60, 10, '#fff6e6', 7); limb([[-94, -62], [-76, -50], [-94, -36]], INK, 5);
  const q = (f * .05) % 1; for (let i = 0; i < 2; i++) { const t = (q + i / 2) % 1; ctx.globalAlpha = (1 - t) * .8; ell(-122 + i * 8, -96 - t * 50, 12, 10, '#fff6e6', 0); ctx.globalAlpha = 1; }
  box(-52, -76, 40, 56, 8, '#6fb0d8', 7); limb([[-32, -76], [-32, -118]], '#4c9a52', 6); ell(-32, -128, 17, 17, '#f4a6b8', 5); ell(-32, -128, 6, 6, '#ffe45e', 0);
  ell(30, -40, 26, 26, '#f6a63a', 7); ell(80, -38, 22, 22, '#bcd96a', 7); poly([[118, -34], [140, -50], [140, -20]], '#e8484c', 5); box(120, -48, 34, 28, 6, '#f7e05a', 5);
  if (big_) for (let k = 0; k < 4; k++) { box(-160 + (k % 2) * 20, -96 - k * 62, 320 - (k % 2) * 40, 54, 14, ['#c9904a', '#e8484c', '#6fb0d8', '#ffd24a'][k], 8); ell(-60, -122 - k * 62, 24, 20, '#fff6e6', 5); ell(70, -122 - k * 62, 22, 18, '#bcd96a', 5); }
});
const ZHEART = (x, y, s, fill = '#e8484c', rot = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 60); ctx.bezierCurveTo(-130, -20, -70, -120, 0, -56); ctx.bezierCurveTo(70, -120, 130, -20, 0, 60); paint(fill, 9); ell(-40, -52, 14, 10, 'rgba(255,255,255,.5)', 0, -.6); }, rot);
const ZPOND = (f, y0 = 900) => { box(-300, y0, 1700, 1100, 0, '#5aa8d8', 0); for (let i = 0; i < 6; i++) { ctx.beginPath(); for (let k = 0; k <= 14; k++) { const xx = -100 + k * 90, yy = y0 + 36 + i * 74 + Math.sin(f * .08 + k * .9 + i) * 8; if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke(); } box(-300, y0 - 14, 1700, 30, 0, '#bfe4f4', 0); };
const ZBOWL2 = (x, y, s, f) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-170, -50); ctx.quadraticCurveTo(-170, 100, 0, 100); ctx.quadraticCurveTo(170, 100, 170, -50); ctx.closePath(); paint('#cfeaff', 9); ell(0, -50, 170, 36, '#6fb0d8', 8); ZCARP(Math.sin(f * .1) * 30, 0, .6, f); });
const ZSPARK = (x, y, s, f, i) => at(x, y, s, () => star(0, 0, 26 * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4));
const ZMOUND = (x, y, s) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-260, 0); ctx.quadraticCurveTo(0, -250, 260, 0); ctx.closePath(); paint('#9a6a3e', 9); for (const [dx, dy] of [[-120, -30], [60, -60], [150, -20], [-30, -90]]) ell(dx, dy, 18, 12, '#7a4f2c', 4); for (const dx of [-170, 190]) { limb([[dx, 0], [dx, -50]], '#4c9a52', 7); ell(dx - 14, -52, 16, 9, '#6cc070', 4, -.4); ell(dx + 14, -56, 16, 9, '#6cc070', 4, .4); } });
const ZBOWLR = (x, y, s) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-60, -20); ctx.quadraticCurveTo(-60, 40, 0, 40); ctx.quadraticCurveTo(60, 40, 60, -20); ctx.closePath(); paint('#fff6e6', 7); ell(0, -20, 60, 14, '#fff', 5); for (const dx of [-24, 0, 24]) ell(dx, -26, 14, 9, '#fff6e6', 3); });
const ZLAP = (x, y, s) => at(x, y, s, () => { box(-110, -70, 220, 140, 14, '#a9b4c4', 8); box(-96, -58, 192, 110, 8, '#cfeaff', 0); box(-130, 70, 260, 22, 10, '#8a94a4', 7); });

// ---------- cảnh ----------
// 1. móc: một bà, hai ông
V(0, f => {
  ZROOM('#f6dcb4', '#b88a5a', 1330);
  ZGOD(190, 1330, 1.45, 'cong', f, { float: 4 });
  ZGOD(540, 1330, 1.45 * (1 + .06 * pop(f, 41, 8)), 'ba', f, { float: 4 });
  ZGOD(890, 1330, 1.45, 'tao', f, { float: 4 });
  big('MỘT BÀ,', 540, 330, 1 + .03 * Math.sin(f * .3), 170, '#fff6e6', -.03);
  const s = pop(f, 55, 8); big('HAI ÔNG?', 540, 520, 1 + .05 * s + .02 * Math.sin(f * .3), 170, '#ffe45e', .02);
});
// 2. gia đình phức tạp
V(85, f => {
  ZROOM('#e6dcf5', '#a899c8', 1330);
  ZGOD(500, 1330, 1.0, 'ba', f); ZGOD(740, 1330, 1.0, 'cong', f); ZGOD(970, 1330, 1.0, 'tao', f);
  const p = prog(f, 90, 125); ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = '#e8484c'; ctx.beginPath(); for (let k = 0; k < 18 * p; k++) { const t = k / 18; ctx.lineTo(430 + t * 540 + Math.sin(k * 2.1) * 20, 960 + Math.sin(k * 1.7 + f * .1) * 60 + (k % 2 ? 40 : -40)); } ctx.stroke(); ctx.restore();
  TI(220, 1330, 1.0, { expr: 'strain', arms: 'shrug', f });
  big('PHỨC TẠP?', 540, 400, K(f, 85, 3), 150, '#ffe45e', -.02);
  for (let i = 0; i < 3; i++) at(520 + i * 210, 760 + Math.sin(f * .15 + i) * 10, pop(f, 100 + i * 5), () => words('?', 0, 0, 120, '#fff6e6', 14));
});
// 3. chuyện của căn bếp nhà bạn
V(134, f => {
  ZROOM('#f6dcb4', '#b88a5a', 1330);
  at(540, 700, 1, () => { box(-210, -150, 420, 280, 18, '#cfeaff', 10); limb([[0, -150], [0, 130]], '#fff6e6', 10); limb([[-210, -10], [210, -10]], '#fff6e6', 10); });
  ZSTOVE(780, 1330, 1.5, f);
  TI(250, 1330, 1.0, { expr: 'happy', arms: 'wave', f });
  G(540, 420, K(f, 134, 4), 'CHUYỆN CỦA CĂN BẾP', '#ffe45e', 62);
  ZHEART(540, 1120 + Math.sin(f * .15) * 10, .5 * pop(f, 170), '#e8484c');
});
// 4. năm nay: 23 tháng Chạp rơi vào thứ Bảy, 30/1/2027
V(211, f => {
  ZSKYD(f, '#bfe3f4', '#fff0c8', '#c8d98a');
  ZCLDS(f, 430, 3, .4);
  ZPAGE(280, 900, .85 * pop(f, 218), 'THÁNG CHẠP', '23', 'THỨ BẢY', '#c23b3f', 220, -.05);
  const b = pop(f, 299, 10); ZPAGE(760, 940, 1.0 * b, 'THÁNG MỘT', '30', '2027', '#3f74b5', 220, .04);
  big('30/1/2027', 540, 400, K(f, 326, 4), 128, '#fff6e6', -.02);
  if (f > 234) big('NĂM NAY', 540, 1300, pop(f, 226), 80, '#ffe45e', 0);
  if (f >= 299) { limb([[480, 900], [560, 900]], '#e8484c', 14 * b); }
});
// 5. ngày ông Công, ông Táo
V(375, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZGOD(230, 1330, 1.55, 'cong', f, { wave: 1 }); ZGOD(850, 1330, 1.55, 'tao', f, { wave: 1 }); ZSTOVE(540, 1330, .8, f);
  big('ÔNG CÔNG', 540, 340, K(f, 377, 3), 150, '#fff6e6', -.03); big('ÔNG TÁO', 540, 520, K(f, 405, 3), 150, '#ffe45e', .02);
});
// 6. theo nhà nghiên cứu, báo Đầu tư
V(436, f => {
  ZROOM('#e8e0d0', '#b9a98a', 1330);
  const s = pop(f, 440); at(700, 880, s, () => { box(-290, -380, 580, 760, 18, '#fff6e6', 11); box(-250, -340, 500, 90, 10, '#3f74b5', 8); words('BÁO ĐẦU TƯ', 0, -296, 56, '#fff6e6'); box(-250, -220, 200, 160, 8, '#cfd6e4', 5); for (let i = 0; i < 7; i++) limb([[-230 + (i < 3 ? 230 : 0), -210 + i * 70], [-230 + (i < 3 ? 230 : 0) + (i % 3 === 2 ? 160 : 260) * prog(f, 460 + i * 4, 480 + i * 4), -210 + i * 70]], '#8a909c', 12); });
  ZSIL(230, 1330, 1.15, f, 1);
  const q = pop(f, 468); if (q > 0) at(260, 640, q, () => { box(-150, -70, 300, 140, 40, '#fff6e6', 9); words('VĂN HÓA', 0, 4, 52, INK); });
  ZSRC(f, 436, 562, 'Nguồn: Báo Đầu tư');
  G(540, 400, K(f, 436, 4), 'NHÀ NGHIÊN CỨU', '#fff6e6', 62);
});
// 7. hai ông và một bà: thần đất, thần nhà, thần bếp
V(562, f => {
  sunburst(f, '#c9a0e8', '#d8b8f0');
  ZGOD(190, 700, .55, 'cong', f, { float: 4 }); ZGOD(540, 700, .55, 'ba', f, { float: 4 }); ZGOD(890, 700, .55, 'tao', f, { float: 4 });
  G(540, 410, K(f, 562, 4), 'HAI ÔNG + MỘT BÀ', '#fff6e6', 62);
  const items = [['ĐẤT', 215, 585], ['NHÀ', 540, 619], ['BẾP', 865, 636]];
  items.forEach(([t, x, a], i) => { const p = pop(f, a); if (p > 0) at(x, 1050, p, () => { box(-150, -170, 300, 380, 26, '#fff6e6', 11); if (i === 0) ZMOUND(0, 50, .45); else if (i === 1) { box(-60, -30, 120, 90, 6, '#f0c898', 8); poly([[-85, -26], [0, -100], [85, -26]], '#b9403f', 8); } else ZSTOVE(0, 70, .6, f); words(t, 0, 150, 70, INK); }); });
});
// 8. ông Công là thổ công, thần đất
V(670, f => {
  ZSKYD(f, '#bfe3f4', '#fff0c8', '#a8c86a');
  ZMOUND(540, 1330, 1.9); ZGOD(540, 1130, 1.25, 'cong', f, { float: 4 });
  big('THỔ CÔNG', 540, 350, K(f, 672, 3), 160, '#fff6e6', -.03);
  G(540, 530, K(f, 699, 4), 'THẦN ĐẤT', '#c9f0c0', 80);
});
// 9. ông Táo, Táo quân, thần bếp
V(729, f => {
  ZROOM('#f6dcb4', '#b88a5a', 1330);
  ZSTOVE(790, 1330, 1.55, f); ZGOD(290, 1330, 1.6, 'tao', f, { wave: 1 });
  G(540, 360, K(f, 729, 4), 'ÔNG TÁO', '#fff6e6', 80);
  big('TÁO QUÂN', 540, 540, K(f, 754, 4), 140, '#ffe45e', .02);
  G(780, 1000, K(f, 779, 4), 'THẦN BẾP', '#fde3e3', 62);
});
// 10a. nấu nướng, ăn uống
V(812, f => {
  ZROOM('#fff0d0', '#c9a06a', 1330);
  ZGOD(260, 1330, 1.5, 'tao', f);
  ZSTOVE(760, 1330, 1.3, f);
  for (let i = 0; i < 3; i++) { const p = pop(f, 834 + i * 6); at(500 + i * 120, 1120 - (i % 2) * 20, p * 1.2, () => ZBOWLR(0, 0, 1)); }
  G(540, 420, K(f, 812, 4), 'NẤU NƯỚNG, ĂN UỐNG', '#ffe45e', 58);
});
// 10b. ghi chép việc thiện, việc ác
V(854, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1330);
  ZBOOK(570, 840, 1.0 * pop(f, 856), f, 880);
  ZGOD(190, 1330, .9, 'tao', f);
  G(540, 410, K(f, 854, 4), 'GHI CHÉP CỦA GIA CHỦ', '#fff6e6', 58);
});
// 11. cuối năm, ông về trời báo cáo
V(972, f => {
  ZNIGHT(f); ZCLDS(f, 420, 5, 1.2);
  const p = prog(f, 990, 1043), y = lerp(1330, 960, p);
  ZGOD(540, y, 1.0, 'tao', f, { float: 6 });
  at(540 + 120, y - 120, 1, () => { box(-50, -60, 100, 120, 10, '#fff6e6', 7); limb([[-30, -20], [30, -20]], '#8a909c', 7); limb([[-30, 10], [30, 10]], '#8a909c', 7); });
  G(540, 380, K(f, 972, 4), 'CUỐI NĂM', '#fff6e6', 80); big('VỀ TRỜI', 540, 560, K(f, 991, 4), 150, '#ffe45e', .02);
});
// 12. họp tổng kết cuối năm
V(1043, f => {
  ZROOM('#dfe8f2', '#a9b4c4', 1330);
  at(540, 700, pop(f, 1044), () => { box(-360, -230, 720, 420, 18, '#fff6e6', 11); words('TỔNG KẾT', 0, -170, 70, INK); for (let i = 0; i < 4; i++) { const h = 60 + (i * 53) % 110 + 20 * prog(f, 1070 + i * 6, 1090 + i * 6); box(-210 + i * 120, 150 - h, 80, h, 8, ['#3f74b5', '#e8484c', '#4c9a52', '#ffd24a'][i], 7); } });
  ZGOD(850, 1330, 1.4, 'tao', f);
  TI(230, 1330, 1.0, { expr: 'smug', arms: 'think', f });
  const q = pop(f, 1113); if (q > 0) at(560, 1110, q, () => words('?', 0, 0, 200, '#ffe45e', 20));
  G(540, 410, K(f, 1043, 4), 'HỌP CUỐI NĂM', '#fff6e6', 62);
});
// 13. nhưng ông đi bằng gì?
V(1139, f => {
  ZSKYD(f, '#8fd0f0', '#e8f4d8', '#b9d98a'); ZCLDS(f, 520, 3, .5);
  ZGOD(540, 1330, 1.5, 'tao', f);
  big('ĐI BẰNG GÌ?', 540, 380, K(f, 1139, 3), 120, '#ffe45e', -.02);
  const a = pop(f, 1148), b = pop(f, 1156), c = pop(f, 1164);
  if (a > 0) at(200, 880, a, () => { limb([[-30, 130], [-30, -130]], '#a8663c', 12); limb([[30, 130], [30, -130]], '#a8663c', 12); for (let i = 0; i < 5; i++) limb([[-30, -100 + i * 55], [30, -100 + i * 55]], '#a8663c', 10); });
  if (b > 0) at(540, 810 + Math.sin(f * .1) * 12, b, () => { ell(0, 0, 70, 84, '#e8484c', 8); limb([[0, 84], [10, 150], [-6, 190]], INK, 5); words('?', 0, -4, 80, '#fff6e6'); });
  if (c > 0) at(880, 880, c, () => { poly([[-34, 120], [-34, -40], [0, -130], [34, -40], [34, 120]], '#cfd6e4', 9); poly([[-34, -40], [0, -130], [34, -40]], '#e8484c', 9); poly([[-34, 70], [-80, 150], [-34, 120]], '#e8484c', 8); poly([[34, 70], [80, 150], [34, 120]], '#e8484c', 8); });
});
// 14. chỗ này là chuyện cá chép
V(1183, f => {
  ZSKYD(f, '#bfe3f4', '#fff0c8'); ZPOND(f, 900);
  const [cx, cy, p] = (() => { const q = prog(f, 1190, 1235); return [lerp(300, 820, q), lerp(960, 960, q) - Math.sin(q * Math.PI) * 480, q]; })();
  ZCARP(cx, cy, 1.9, f, -.5 + p * 1.0, 1);
  if (p > 0.5 && p < 1) for (let i = 0; i < 6; i++) ZSPARK(820 + (i - 3) * 50, 930 + (i % 2) * 30, .8, f, i);
  big('CÁ CHÉP!', 540, 340, K(f, 1185, 3), 190, '#fff6e6', -.03);
});
// 15a. thả cá chép
V(1245, f => {
  ZSKYD(f, '#bfe3f4', '#fff0c8'); box(-300, 1100, 1700, 300, 0, '#b9d98a', 8); ZPOND(f, 1010);
  TI(240, 1030, .9, { expr: 'happy', arms: 'hold', f });
  at(430, 820, 1, () => { box(-60, -40, 120, 80, 14, '#fff6e6', 8); });
  const [px, py, p] = (() => { const q = prog(f, 1275, 1305); return [lerp(430, 740, q), lerp(790, 1130, q) - Math.sin(q * Math.PI) * 140, q]; })();
  if (f > 1262) ZCARP(px, py, 1.1, f, p * 1.2, 1);
  else ZCARP(430, 790, .5, f);
  if (p >= 1) for (let i = 0; i < 6; i++) { const q = prog(f, 1305, 1340), a = i * 1.05; ctx.globalAlpha = 1 - q; ell(740 + Math.cos(a) * q * 120, 1140 + Math.sin(a) * q * 30, 28, 8, '#fff6e6', 0); ctx.globalAlpha = 1; }
  G(540, 400, K(f, 1245, 4), 'THẢ CÁ CHÉP', '#ffe45e', 80);
});
// 15b. làm phương tiện cho ông Táo về trời
V(1319, f => {
  ZNIGHT(f, '#33407a', '#8a7cc0'); ZCLDS(f, 700, 4, 1.4);
  const p = prog(f, 1322, 1376), y = lerp(1150, 760, p), x = lerp(360, 700, p);
  ZCARP(x, y, 1.6, f, -.35, 1); ZGOD(x + 10, y - 40, .55, 'tao', f);
  G(540, 380, K(f, 1319, 4), 'PHƯƠNG TIỆN VỀ TRỜI', '#fff6e6', 58);
});
// 16. cá chép là xe của ông
V(1376, f => {
  ZSKYD(f, '#8fd0f0', '#e8f4d8'); ZCLDS(f, 560, 5, 3);
  const y = 920 + Math.sin(f * .12) * 18;
  for (let i = 0; i < 5; i++) limb([[80 - ((f * 14 + i * 90) % 520), 820 + i * 55], [140 - ((f * 14 + i * 90) % 520) + 100, 820 + i * 55]], '#fff6e6', 10);
  at(560, y, 1, () => { ZCARP(0, 0, 2.2, f, 0, 1); for (const dx of [-90, 110]) { ell(dx, 118, 34, 34, '#3b3b46', 8); ell(dx, 118, 12, 12, '#cfd6e4', 4); limb([[dx, 118], [dx + Math.cos(f * .4) * 24, 118 + Math.sin(f * .4) * 24]], '#cfd6e4', 5); } ZGOD(10, -70, .5, 'tao', f, { wave: 1 }); ell(-150, -70, 12, 12, '#ffe45e', 4); });
  big('XE CỦA ÔNG', 540, 380, K(f, 1380, 3), 140, '#fff6e6', -.02);
});
// 17. không phải phóng sinh
V(1429, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1330);
  const a = pop(f, 1432), b = pop(f, 1500), c = pop(f, 1530);
  if (a > 0) at(270, 880, a, () => { box(-230, -330, 460, 660, 26, '#fff6e6', 11); ZBOWL2(0, -20, 1.0, f); words('THẢ CÁ', 0, 190, 64, INK); words('CHÉP', 0, 260, 64, INK); });
  if (b > 0) at(810, 880, b, () => { box(-230, -330, 460, 660, 26, '#fff6e6', 11); ctx.save(); ctx.lineWidth = 10; ctx.strokeStyle = INK; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 36, -170); ctx.lineTo(i * 36, 60); ctx.stroke(); } ctx.beginPath(); ctx.arc(0, -170, 90, Math.PI, 0); ctx.stroke(); ctx.restore(); box(-100, 50, 200, 24, 8, '#a8663c', 8); words('PHÓNG', 0, 190, 64, INK); words('SINH', 0, 260, 64, INK); });
  if (c > 0) big('≠', 540, 880, c, 260, '#e8484c', 0);
  G(540, 410, K(f, 1429, 4), 'KHÔNG CÙNG Ý NGHĨA', '#ffe45e', 58);
  ZSRC(f, 1429, 1565, 'Nguồn: Báo Đầu tư');
});
// 18. giống hình thức, khác ý nghĩa
V(1565, f => {
  sunburst(f, '#6fb0d8', '#8fc4e4');
  const a = pop(f, 1566);
  ZBOWL2(270, 1000, 1.2 * a, f); ZBOWL2(810, 1000, 1.2 * a, f + 7);
  G(540, 400, K(f, 1566, 4), 'GIỐNG HÌNH THỨC', '#fff6e6', 62);
  const b = pop(f, 1605);
  if (b > 0) { G(540, 1220, b, 'KHÁC Ý NGHĨA', '#ffe45e', 62); at(270, 700, b, () => { ell(0, 0, 140, 100, '#fff6e6', 9); limb([[0, 40], [0, -50]], '#3f74b5', 14); poly([[-30, -30], [0, -70], [30, -30]], '#3f74b5', 8); }); at(810, 700, b, () => { ell(0, 0, 140, 100, '#fde3e3', 9); words('...', 0, 0, 80, INK); }); }
});
// 19. một điều đáng nghe
V(1652, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZSIL(780, 1330, 1.25, f, 1);
  TI(260, 1330, 1.0, { expr: 'happy', arms: 'think', f });
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = '#fff6e6'; ctx.globalAlpha = .9 - i * .2; ctx.beginPath(); ctx.arc(640 - i * 70, 1010, 40 + i * 26, 2.6, 3.7); ctx.stroke(); ctx.restore(); }
  big('ĐÁNG NGHE', 540, 400, K(f, 1654, 3), 150, '#fff6e6', -.02);
});
// 20a. thành tâm, lễ bạc lòng thành
V(1726, f => {
  ZROOM('#fde3e3', '#d8b4a8', 1330);
  big('THÀNH TÂM', 540, 350, K(f, 1727, 3), 150, '#e8484c', -.02);
  ZHEART(540, 820, 1.7 * (1 + .05 * Math.sin(f * .22)), '#e8484c');
  ZTRAY(540, 1230, 1.4, f);
  G(540, 540, K(f, 1792, 4), 'LỄ BẠC, LÒNG THÀNH', '#fff6e6', 58);
  ZSRC(f, 1726, 1822, 'Nguồn: Báo Đầu tư');
});
// 20b. không cần mâm cao cỗ đầy
V(1822, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1330);
  ZTRAY(300, 1300, 1.3, f, 1); cross(f, 1840, 300, 1000, 170);
  const p = pop(f, 1850); ZTRAY(800, 1300, 1.2 * p, f); at(800, 900, p, () => ZHEART(0, 0, .8, '#e8484c'));
  G(540, 410, K(f, 1822, 4), 'KHÔNG CẦN MÂM CAO CỖ ĐẦY', '#ffe45e', 52);
});
// 21. bữa cơm đơn giản, cả nhà trò chuyện bên bếp
V(1878, f => {
  ZROOM('#f6dcb4', '#b88a5a', 1330);
  ZSTOVE(930, 1130, .9, f);
  TI(250, 1330, .95, { expr: 'happy', arms: 'hold', f }); NA(640, 1330, .9, { expr: 'happy', arms: 'wave', f });
  box(80, 1160, 820, 54, 16, '#a8663c', 10); box(150, 1200, 40, 140, 6, '#8a5233', 8); box(790, 1200, 40, 140, 6, '#8a5233', 8);
  for (let i = 0; i < 3; i++) at(260 + i * 190, 1150, pop(f, 1890 + i * 6), () => ZBOWLR(0, 0, 1));
  const q = pop(f, 1940); if (q > 0) { at(320, 760, q, () => { box(-120, -60, 240, 120, 40, '#fff6e6', 9); words('...', 0, 0, 70, INK); }); at(700, 700, pop(f, 1960), () => { box(-120, -60, 240, 120, 40, '#fff6e6', 9); words('...', 0, 0, 70, INK); }); }
  G(540, 410, K(f, 1878, 4), 'BỮA CƠM ĐƠN GIẢN', '#fff6e6', 62);
});
// 22. ý kiến, không phải quy định
V(2011, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZSIL(250, 1330, 1.2, f, 0);
  at(560, 760, pop(f, 2013), () => { ell(0, 0, 230, 120, '#fff6e6', 10); words('Ý KIẾN', 0, 4, 90, INK); });
  at(800, 1120, pop(f, 2060), () => { box(-190, -180, 380, 360, 14, '#fff6e6', 10); words('QUY', 0, -60, 90, INK); words('ĐỊNH', 0, 60, 90, INK); });
  big('✖', 930, 960, pop(f, 2072), 150, '#e8484c', .1);
  G(540, 410, K(f, 2011, 4), 'MỘT NHÀ NGHIÊN CỨU', '#fff6e6', 58);
});
// 23. bếp là văn phòng của ông
V(2106, f => {
  ZROOM('#f6dcb4', '#b88a5a', 1330);
  ZSTOVE(240, 1330, 1.3, f); ZGOD(740, 1330, 1.25, 'tao', f);
  box(450, 1160, 560, 50, 14, '#a8663c', 10); box(480, 1200, 40, 130, 6, '#8a5233', 8); box(940, 1200, 40, 130, 6, '#8a5233', 8);
  ZLAP(720, 1090, .9); box(880, 1110, 50, 50, 8, '#fff6e6', 7);
  G(540, 400, K(f, 2106, 4), 'ĐI BÁO CÁO', '#fff6e6', 80);
  const p = pop(f, 2178); if (p > 0) G(540, 570, p, 'BẾP = VĂN PHÒNG', '#ffe45e', 62);
});
// 24. bản báo cáo đẹp nhất
V(2239, f => {
  sunburst(f, '#6cc070', '#8fd49a');
  at(540, 820, pop(f, 2241), () => { box(-330, -440, 660, 880, 24, '#fff6e6', 12); words('BÁO CÁO', 0, -360, 90, '#c23b3f'); const rows = [['BẾP SẠCH', 2239], ['NHÀ VUI', 2257], ['ĐỦ NGƯỜI', 2278]]; rows.forEach(([t, a], i) => { const p = pop(f, a + 3); words(t, -40, -200 + i * 170, 78 * Math.max(.01, Math.min(1, p)), INK); if (p > 0) at(240, -200 + i * 170, p, () => limb([[-50, 0], [-14, 40], [60, -40]], '#1f7a43', 26)); }); });
  const s = pop(f, 2316); if (s > 0) at(740, 1180, s, () => { ell(0, 0, 160, 80, '#e8484c', 10, -.2); words('ĐẸP NHẤT', 0, 4, 54, '#fff6e6'); });
  for (let i = 0; i < 6; i++) ZSPARK(130 + i * 164, 330 + (i % 2) * 40, 1, f, i);
});
// 25. kết: nhà bạn thờ ông Công, ông Táo bao nhiêu năm, ai lo mâm cúng?
V(2368, f => {
  ZROOM('#f6dcb4', '#b88a5a', 1330);
  box(220, 790, 640, 40, 12, '#8a5233', 10);
  ZGOD(420, 790, .5, 'cong', f); ZGOD(660, 790, .5, 'tao', f);
  TI(210, 1330, 1.0, { expr: 'strain', arms: 'point', f }); NA(870, 1330, .95, { expr: 'smug', arms: 'point', f });
  ZTRAY(540, 1260, 1.2, f);
  big('AI LO MÂM CÚNG?', 540, 360, K(f, 2380, 4), 92, '#fff6e6', -.02);
  for (let i = 0; i < 3; i++) at(300 + i * 240, 1000 + Math.sin(f * .15 + i) * 10, pop(f, 2410 + i * 5), () => words('?', 0, 0, 110, '#ffe45e', 14));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [211, 972, 1139, 1726, 2239]);
