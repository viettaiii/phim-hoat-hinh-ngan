const TOTAL = 2685;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 260, w + 40, l2 ? 150 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 298 : 300); if (l2) ctx.fillText(l2, 44, 364); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSPACE = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 2200); g.addColorStop(0, '#10153a'); g.addColorStop(1, '#2a2a6a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 26; i++) { const x = rnd(i + 1) * 1080, y = 60 + rnd(i + 40) * 1800; star(x, y, 7 + 3 * Math.sin(f * .1 + i), '#fff1a6', 0); } };
const ZTAG = (x, y, s, t, col = '#ffe45e') => at(x, y, s, () => { ctx.font = '900 56px Arial'; const w = ctx.measureText(t).width + 70; box(-w / 2, -48, w, 96, 30, col, 9); words(t, 0, 4, 56, INK); });
const ZSUN = (x, y, r, f) => { const g = ctx.createRadialGradient(x, y, r * .8, x, y, r * 2); g.addColorStop(0, 'rgba(255,200,80,.5)'); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2, 0, TAU); ctx.fill(); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + f * .01, q = 1 + .06 * Math.sin(f * .2 + i); poly([[x + Math.cos(a - .12) * r * 1.02, y + Math.sin(a - .12) * r * 1.02], [x + Math.cos(a) * r * 1.4 * q, y + Math.sin(a) * r * 1.4 * q], [x + Math.cos(a + .12) * r * 1.02, y + Math.sin(a + .12) * r * 1.02]], '#ffb347', 4); } ell(x, y, r, r, '#ffd84a', 9); ell(x - r * .3, y - r * .3, r * .3, r * .22, 'rgba(255,255,255,.4)', 0, -.5); };
// Trái Đất: rot là góc nghiêng trục, f là góc quay
const ZEARTH = (x, y, s, o = {}) => at(x, y, s, () => {
  const f = o.f || 0; ell(0, 0, 110, 110, '#3f8ad8', 9);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 106, 0, TAU); ctx.clip();
  for (const k of [-1, 0, 1]) { const ox = ((f * .5) % 330) + k * 330 - 165; for (const [dx, dy, rx, ry] of [[-40, -40, 52, 36], [30, 20, 44, 58], [-70, 50, 30, 24], [70, -50, 28, 22]]) ell(ox + dx, dy, rx, ry, '#6fbf6a', 0); }
  if (o.north) { ctx.fillStyle = o.north; ctx.fillRect(-120, -120, 240, 120); }
  if (o.south) { ctx.fillStyle = o.south; ctx.fillRect(-120, 0, 240, 120); }
  const g = ctx.createLinearGradient(-110, 0, 110, 0); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(10,10,60,.35)'); ctx.fillStyle = g; ctx.fillRect(-120, -120, 240, 240);
  ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  if (o.axis) limb([[0, -170], [0, 170]], '#fff6e6', 8);
}, o.rot || 0);
// quỹ đạo gần tròn, Mặt Trời lệch nhẹ, Trái Đất ở góc a (0 = bên phải)
const ZORB = (f, a, o = {}) => { const cx = 540, cy = o.cy || 960, rx = 380, ry = 360, sx = 575;
  ctx.save(); ctx.setLineDash([22, 18]); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,246,230,.55)'; ctx.stroke(); ctx.restore();
  ZSUN(sx, cy, o.sr || 95, f);
  ZEARTH(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, o.es || .62, { f: f * 2 }); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };
const ZCAL = (x, y, s, top, num, small, f = 0) => at(x, y, s, () => { box(-300, -330, 600, 660, 30, '#fff6e6', 12); box(-300, -330, 600, 130, 30, '#c23b3f', 12); words(top, 0, -266, 80, '#fff6e6'); words(num, 0, -20, 300, INK, 16); if (small) words(small, 0, 240, 90, '#3f74b5', 10); });
const ZCLOCK = (x, y, s, t, sub) => at(x, y, s, () => { box(-340, -170, 680, 340, 36, '#1b1f4d', 12); box(-310, -140, 620, 280, 24, '#2c3a8a', 0); words(t, 0, -10, 230, '#7df0c8', 12); if (sub) words(sub, 0, 100, 60, '#fff6e6', 0); });
const ZHEATER = (x, y, s, f) => at(x, y, s, () => { box(-120, -250, 240, 250, 20, '#8a5233', 10); for (let i = 0; i < 4; i++) box(-90 + i * 48, -222, 28, 190, 10, '#ff7a45', 6); for (let i = 0; i < 3; i++) { const q = ((f * .7 + i * 20) % 60) / 60; at(-60 + i * 60, -270 - q * 90, 1 - q * .4, () => poly([[-18, 0], [0, -46], [18, 0]], '#ffb347', 4)); } });
const ZSCARF = (x, y, s, f = 0) => at(x, y, s, () => { box(-92, -14, 184, 46, 22, '#c23b3f', 9); box(40, 8, 44, 130, 14, '#c23b3f', 9); for (let i = 0; i < 3; i++) limb([[48, 40 + i * 30], [78, 40 + i * 30]], '#fff6e6', 5); });
const ZFLAKE = (f, n = 22, top = 240, bot = 1340) => { for (let i = 0; i < n; i++) { const x = (rnd(i + 3) * 1200 - 60 + Math.sin(f * .04 + i) * 30), y = top + ((rnd(i + 70) * 1000 + f * (3 + rnd(i) * 3)) % (bot - top)); star(x, y, 10 + rnd(i + 9) * 8, '#ffffff', 0); } };
const ZRAY = (x1, y1, x2, y2, f, col = '#ffe45e') => { const d = Math.hypot(x2 - x1, y2 - y1), n = Math.floor(d / 70); for (let i = 0; i < n; i++) { const t = ((i + (f * .06) % 1) / n); const x = lerp(x1, x2, t), y = lerp(y1, y2, t); ell(x, y, 14, 14, col, 3); } limb([[x1, y1], [x2, y2]], 'rgba(255,228,94,.55)', 8); };
const ZX = (x, y, s) => at(x, y, s, () => { limb([[-70, -70], [70, 70]], '#d83a3f', 30); limb([[70, -70], [-70, 70]], '#d83a3f', 30); });
const ZOK = (x, y, s) => at(x, y, s, () => { limb([[-60, 0], [-15, 50]], '#2fa05a', 30); limb([[-15, 50], [70, -60]], '#2fa05a', 30); });
const ZSHIV = f => Math.sin(f * 1.9) * 5;
// quả địa cầu cảnh: mode 'jan' (Bắc ngả ra xa Mặt Trời) hoặc 'jul'
const ZGLOBE = (f, mode, hl) => { ZSPACE(f); ZSUN(40, 1000, 190, f);
  const rot = mode === 'jan' ? .41 : -.41, ex = 700, ey = 1000, es = 2.1;
  for (let i = -2; i <= 2; i++) ZRAY(250, 1000 + i * 90, 470, 1000 + i * 60, f);
  ZEARTH(ex, ey, es, { f: f * 1.5, rot, axis: true, north: hl === 'N' ? (mode === 'jan' ? 'rgba(200,230,255,.55)' : 'rgba(255,190,90,.45)') : null, south: hl === 'S' ? (mode === 'jan' ? 'rgba(255,190,90,.45)' : 'rgba(200,230,255,.55)') : null });
  const px = Math.sin(rot) * 275 * 1, py = Math.cos(rot) * 275;
  return { n: [ex + px, ey - py], s: [ex - px, ey + py] }; };

// ---------- cảnh ----------
// 1. móc
V(0, f => {
  ZSPACE(f);
  const t = easeOut(prog(f, 0, 70));
  ZSUN(300, 1000, 150, f);
  at(lerp(900, 640, t), 1000, 1, () => ZEARTH(0, 0, 1.2, { f: f * 3 }));
  const s = 1 + .03 * Math.sin(f * .3);
  big('GẦN NHẤT', 540, 330, s, 170, '#fff6e6', -.03);
  big('CẢ NĂM', 540, 530, s, 170, '#ffe45e', .02);
  const a = prog(f, 30, 60); if (a > 0) { limb([[490, 1260], [640, 1260]], '#ffe45e', 14); }
});
// 2. vậy sao bạn vẫn run
V(81, f => {
  ZROOM('#b9d0ea', '#7f98b8', 1300); ZFLAKE(f);
  G(540, 410, K(f, 81, 3), 'VẬY SAO BẠN VẪN RUN?', '#fff6e6', 62);
  const x = 540 + ZSHIV(f); TI(x, 1330, .85, { expr: 'strain', arms: 'cross', f }); ZSCARF(x + 4, 1330 - 466 * .85, 1.0);
  ZSUN(900, 700, 70, f);
});
// 3. Đài thiên văn Hải quân Hoa Kỳ
V(127, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  at(540, 1300, 1.3, () => { box(-260, -330, 520, 330, 8, '#f4ead8', 10); ctx.beginPath(); ctx.arc(0, -330, 170, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#c9d4e4'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); box(-30, -500, 60, 170, 4, '#2c3a8a', 6); for (let i = 0; i < 5; i++) box(-220 + i * 92, -290, 44, 250, 6, '#cfd8e6', 7); box(-60, -150, 120, 150, 8, '#6d4226', 8); });
  limb([[470, 640], [690, 520]], '#2f2430', 26); ell(700, 514, 26, 26, '#2f2430', 0);
  G(540, 560, K(f, 127, 4), 'ĐÀI THIÊN VĂN', '#fff6e6', 70);
  const q = pop(f, 151); if (q > 0) at(540, 720, q, () => ZTAG(0, 0, 1, 'HẢI QUÂN HOA KỲ', '#ffe45e'));
  ZSRC(f, 127, 191, 'Nguồn: Đài thiên văn', 'Hải quân Hoa Kỳ');
});
// 4. sáng Chủ nhật ngày 3 tháng 1
V(191, f => {
  sunburst(f, '#6fa8e8', '#8fbcf0');
  ZCAL(540, 880, pop(f, 196), 'THÁNG 1', '3', 'CHỦ NHẬT');
  G(540, 410, K(f, 191, 4), 'SÁNG CHỦ NHẬT', '#fff6e6', 66);
  ZSUN(960, 1200, 70, f);
});
// 5. 2 giờ 33 phút giờ quốc tế
V(242, f => {
  ZSPACE(f);
  G(540, 410, K(f, 242, 4), 'LÚC 02:33', '#fff6e6', 80);
  ZCLOCK(540, 800, pop(f, 250), '02:33', '');
  const q = pop(f, 280); if (q > 0) at(540, 1040, q, () => ZTAG(0, 0, 1, 'GIỜ QUỐC TẾ', '#ffe45e'));
  ZEARTH(540, 1230, 1.0, { f: f * 2 });
});
// 6. điểm gần Mặt Trời nhất trong năm
V(311, f => {
  ZSPACE(f);
  const a = lerp(2.1, .0, easeOut(prog(f, 311, 355)));
  const p = ZORB(f, a);
  G(540, 410, K(f, 311, 4), 'ĐIỂM GẦN NHẤT', '#fff6e6', 72);
  const q = pop(f, 355); if (q > 0) { at(p[0], p[1] - 110, q, () => { poly([[-40, -60], [40, -60], [0, 0]], '#ffe45e', 6); }); ZTAG(540, 1400, q, 'TRONG NĂM', '#ffe45e'); }
});
// 7. đổi sang giờ Việt Nam
V(392, f => {
  sunburst(f, '#ffb347', '#ffc96a');
  G(540, 410, K(f, 392, 4), 'GIỜ VIỆT NAM', '#fff6e6', 76);
  ZCLOCK(540, 640, 1.0, f < 428 ? '02:33' : '09:33', f < 428 ? '' : 'SÁNG');
  const q = pop(f, 428); if (q > 0) { ZSUN(880, 1130, 80 * q, f); }
  TI(260, 1330, .8, { expr: 'smug', arms: 'point', f });
});
// 8. cận nhật
V(502, f => {
  ZSPACE(f);
  big('CẬN NHẬT', 540, 480, pop(f, 504), 190, '#ffe45e', -.03);
  ZSUN(300, 1000, 120, f); ZEARTH(640, 1000, 1.0, { f: f * 2 });
  ZTAG(540, 1250, pop(f, 520), 'ĐIỂM GẦN NHẤT', '#fff6e6');
});
// 9. nghe như phải nóng rực
V(557, f => {
  sunburst(f, '#f08a3c', '#f6a455');
  G(540, 410, K(f, 557, 4), 'NÓNG RỰC?', '#fff6e6', 92);
  ZSUN(540, 700, 150 * (1 + .03 * Math.sin(f * .3)), f);
  TI(540, 1330, .85, { expr: 'shock', arms: 'flail', f }); sweat(600, 1000, f, 1); sweat(480, 1010, f, 3);
});
// 10. miền Bắc vẫn mặc áo ấm
V(625, f => {
  ZROOM('#b9d0ea', '#7f98b8', 1300); ZFLAKE(f, 30);
  G(540, 410, K(f, 625, 4), f < 666 ? 'Ở MIỀN BẮC' : 'VẪN MẶC ÁO ẤM', '#fff6e6', 72);
  const x = 540 + ZSHIV(f); TI(x, 1330, .85, { expr: 'strain', arms: 'cross', f }); ZSCARF(x + 4, 1330 - 466 * .85, 1.0);
});
// 11. gần lò sưởi mà vẫn lạnh
V(711, f => {
  ZROOM('#c9a98a', '#7a5a46', 1300); ZFLAKE(f, 14, 300, 900);
  G(540, 410, K(f, 711, 4), f < 735 ? 'GẦN LÒ SƯỞI NHẤT' : 'MÀ VẪN LẠNH', '#fff6e6', 70);
  ZHEATER(720, 1300, 1.8, f);
  const x = 330 + ZSHIV(f); TI(x, 1330, .85, { expr: 'strain', arms: 'cross', f }); ZSCARF(x + 4, 1330 - 466 * .85, 1.0);
});
// 12. đời đôi khi như vậy
V(769, f => {
  ZROOM('#c9a98a', '#7a5a46', 1300);
  G(540, 410, K(f, 769, 4), 'ĐỜI ĐÔI KHI NHƯ VẬY', '#fff6e6', 60);
  ZHEATER(760, 1300, 1.5, f);
  NA(360, 1330, .85, { expr: 'smug', arms: 'shrug', f });
});
// 13. khoảng cách không làm ra mùa
V(811, f => {
  ZSPACE(f);
  G(540, 410, K(f, 811, 4), 'KHÔNG PHẢI KHOẢNG CÁCH', '#fff6e6', 62);
  ZSUN(240, 960, 110, f); ZEARTH(840, 960, 1.0, { f: f * 2 });
  limb([[400, 960], [660, 960]], '#fff6e6', 10); poly([[400, 960], [440, 935], [440, 985]], '#fff6e6', 0); poly([[660, 960], [620, 935], [620, 985]], '#fff6e6', 0);
  const q = pop(f, 846); if (q > 0) ZX(540, 960, q * 1.6);
});
// 14. Space.com: khoảng cách đổi trong năm
V(901, f => {
  ZSPACE(f);
  const a = lerp(0, 1.2, prog(f, 901, 1094));
  ZORB(f, a, { cy: 1000 });
  G(540, 410, K(f, 901, 4), 'KHOẢNG CÁCH ĐỔI TRONG NĂM', '#fff6e6', 52);
  const q = pop(f, 911); if (q > 0) at(540, 560, q, () => ZTAG(0, 0, 1, 'SPACE.COM', '#ffe45e'));
  ZSRC(f, 901, 1094, 'Nguồn: Space.com');
});
// 15. chênh lệch khá nhỏ
V(1094, f => {
  ZSPACE(f);
  G(540, 410, K(f, 1094, 4), 'CHÊNH LỆCH KHÁ NHỎ', '#fff6e6', 66);
  ZSUN(240, 960, 110, f);
  ctx.save(); ctx.setLineDash([16, 14]); for (const r of [560, 580]) { ctx.beginPath(); ctx.arc(240, 960, r, -.9, .9); ctx.lineWidth = 7; ctx.strokeStyle = '#fff6e6'; ctx.stroke(); } ctx.restore();
  ZEARTH(240 + 560 * Math.cos(.0), 960, .6, { f: f * 2 });
  const q = pop(f, 1145); if (q > 0) at(780, 960, q, () => { ZTAG(0, 0, 1, 'RẤT NHỎ', '#ffe45e'); });
});
// 16. không đủ làm mùa đông hay hè
V(1221, f => {
  ZROOM('#2a2658', '#4a4486', 1300);
  G(540, 410, K(f, 1221, 4), 'KHÔNG ĐỦ TẠO RA MÙA', '#fff6e6', 62);
  const a = pop(f, 1240), b = pop(f, 1262);
  at(300, 880, a, () => { for (let i = 0; i < 3; i++) limb([[-80, 0], [80, 0]], '#bfe8ff', 14); limb([[-80, 0], [80, 0]], '#bfe8ff', 14); limb([[0, -80], [0, 80]], '#bfe8ff', 14); limb([[-60, -60], [60, 60]], '#bfe8ff', 14); limb([[60, -60], [-60, 60]], '#bfe8ff', 14); });
  at(780, 880, b, () => ZSUN(0, 0, 60, f));
  words('MÙA ĐÔNG', 300, 1060, 56, '#bfe8ff', 10); words('MÙA HÈ', 780, 1060, 56, '#ffd84a', 10);
  const q = pop(f, 1280); if (q > 0) ZX(540, 880, q * .9);
});
// 17. trục quay nghiêng
V(1298, f => {
  ZSPACE(f);
  G(540, 410, K(f, 1298, 4), 'TRỤC QUAY BỊ NGHIÊNG', '#fff6e6', 66);
  const p = pop(f, 1302); ZEARTH(540, 950, 2.1 * p, { f: f * 1.5, rot: .41, axis: true });
});
// 18. tháng 1: Bắc nghiêng ra xa
V(1383, f => {
  const pts = ZGLOBE(f, 'jan', 'N');
  G(540, 410, K(f, 1383, 4), f < 1403 ? 'THÁNG 1' : 'BẮC NGHIÊNG RA XA', '#fff6e6', 66);
  const q = pop(f, 1410); if (q > 0) { at(pts.n[0], pts.n[1] - 70, q, () => ZTAG(0, 0, 1, 'BẮC', '#bfe8ff')); }
  ZFLAKE(f, 8, 500, 800);
});
// 19. nắng chếch, ngày ngắn, lạnh
V(1469, f => {
  ZROOM('#b9d0ea', '#7f98b8', 1300);
  G(540, 410, K(f, 1469, 4), f < 1498 ? 'NẮNG CHIẾU CHẾCH' : f < 1515 ? 'NGÀY NGẮN HƠN' : 'NÊN TRỜI LẠNH', '#fff6e6', 66);
  ZSUN(110, 640, 80, f);
  for (let i = 0; i < 3; i++) ZRAY(170, 700 + i * 20, 620 + i * 160, 1300, f);
  ell(700, 1300, 420, 44, 'rgba(255,228,94,.4)', 0);
  const q = pop(f, 1498); if (q > 0) at(780, 700, q, () => { box(-190, -70, 380, 140, 28, '#fff6e6', 10); box(-170, -30, 120, 60, 12, '#ffd84a', 0); words('NGÀY', 40, -2, 56, INK); });
  const x = 800 + ZSHIV(f) * (f > 1515 ? 1 : 0); TI(x, 1330, .8, { expr: f < 1515 ? 'flat' : 'strain', arms: f < 1515 ? 'hang' : 'cross', f }); if (f > 1515) ZSCARF(x + 4, 1330 - 466 * .8, .95);
  if (f > 1515) ZFLAKE(f, 12, 300, 1100);
});
// 20. nửa cầu Nam: mùa hè
V(1551, f => {
  const pts = ZGLOBE(f, 'jan', 'S');
  G(540, 410, K(f, 1551, 4), f < 1569 ? 'CÙNG LÚC ĐÓ' : f < 1626 ? 'NAM NGHIÊNG VỀ MẶT TRỜI' : 'ĐANG LÀ MÙA HÈ', '#fff6e6', f < 1569 ? 66 : 54);
  const q = pop(f, 1580); if (q > 0) at(pts.s[0], pts.s[1] + 80, q, () => ZTAG(0, 0, 1, 'NAM', '#ffd84a'));
});
// 21. cùng hành tinh: áo len và đồ bơi
V(1679, f => {
  box(-300, -300, 1700, 1125, 0, '#b9d0ea', 0); box(-300, 825, 1700, 1400, 0, '#ffd89a', 0); box(-300, 1130, 1700, 1200, 0, '#f2d49a', 0); ZFLAKE(f, 10, 260, 820);
  const a = pop(f, 1730), b = pop(f, 1773);
  TI(300, 820, .6 * Math.max(.01, a), { expr: 'strain', arms: 'cross', f }); if (a > .9) ZSCARF(304, 820 - 466 * .6, .7);
  at(780, 820, Math.max(.01, a), () => ell(0, -150, 20 * a, 0, '#fff', 0));
  words('ÁO LEN', 300, 340, 70, '#2c3a8a', 12);
  ZSUN(900, 1010, 60, f);
  NA(300, 1340, .6 * Math.max(.01, b), { expr: 'happy', arms: 'up', f }); at(300, 1340 - 160 * .6, Math.max(.01, b), () => { ell(0, 0, 100, 34, 'rgba(0,0,0,0)', 0); ctx.beginPath(); ctx.ellipse(0, 0, 100, 34, 0, 0, TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ff6b8a'; ctx.stroke(); });
  words('ĐỒ BƠI', 300, 880, 70, '#c23b3f', 12);
  at(780, 600, 1 + .04 * Math.sin(f * .2), () => ZEARTH(0, 0, 1.4, { f: f * 3, rot: .41 }));
  G(780, 900, pop(f, 1679), 'CÙNG MỘT HÀNH TINH', '#fff6e6', 44);
});
// 22. tháng 7: ngược lại
V(1824, f => {
  const pts = ZGLOBE(f, 'jul', 'N');
  G(540, 410, K(f, 1824, 4), 'THÁNG 7: NGƯỢC LẠI', '#fff6e6', 62);
  const q = pop(f, 1836); if (q > 0) at(pts.n[0], pts.n[1] - 70, q, () => ZTAG(0, 0, 1, 'BẮC', '#ffd84a'));
});
// 23. 5 tháng 7 năm 2027, điểm xa nhất
V(1873, f => {
  sunburst(f, '#6fa8e8', '#8fbcf0');
  ZCAL(540, 880, pop(f, 1900), 'THÁNG 7', '5', '2027');
  G(540, 410, K(f, 1873, 4), 'NGÀY CÔNG BỐ', '#fff6e6', 66);
  ZSRC(f, 1873, 1999, 'Nguồn: Đài thiên văn', 'Hải quân Hoa Kỳ');
});
// 24. điểm xa nhất
V(1999, f => {
  ZSPACE(f);
  const a = lerp(2.4, Math.PI, easeOut(prog(f, 1999, 2040)));
  const p = ZORB(f, a);
  G(540, 410, K(f, 1999, 4), 'ĐIỂM XA NHẤT', '#fff6e6', 72);
  const q = pop(f, 2040); if (q > 0) { at(p[0], p[1] - 110, q, () => { poly([[-40, -60], [40, -60], [0, 0]], '#bfe8ff', 6); }); ZTAG(540, 1400, q, 'XA MẶT TRỜI NHẤT', '#bfe8ff'); }
});
// 25. giữa mùa hè Bắc
V(2066, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  G(540, 410, K(f, 2066, 4), 'BẮC: GIỮA MÙA HÈ', '#fff6e6', 66);
  ZSUN(540, 800, 150 * (1 + .03 * Math.sin(f * .3)), f);
  TI(540, 1330, .85, { expr: 'happy', arms: 'up', f }); sweat(600, 1000, f, 1);
  at(540, 1330 - 160 * .85, 1, () => { ctx.beginPath(); ctx.ellipse(0, 0, 110, 38, 0, 0, TAU); ctx.lineWidth = 28; ctx.strokeStyle = '#ff6b8a'; ctx.stroke(); });
});
// 26. nghe ai nói thì sửa nhẹ nhàng
V(2133, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  G(540, 410, K(f, 2133, 4), f < 2228 ? 'AI ĐÓ NÓI:' : 'SỬA LẠI NHẸ NHÀNG', '#fff6e6', 66);
  NA(300, 1330, .85, { expr: 'happy', arms: 'up', f });
  const q = pop(f, 2150); if (q > 0) at(380, 680, q, () => { box(-330, -100, 660, 200, 40, '#fff6e6', 10); words('HÈ NÓNG VÌ LẠI GẦN?', 0, 6, 46, INK); });
  TI(790, 1330, .85, { expr: f < 2228 ? 'smug' : 'happy', arms: f < 2228 ? 'think' : 'point', f });
  const r = pop(f, 2236); if (r > 0) ZOK(790, 780, r * 1.1);
});
// 27. nắng chiếu thẳng, không phải lại gần
V(2283, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  G(540, 410, K(f, 2283, 4), f < 2337 ? 'NẮNG CHIẾU THẲNG HƠN' : 'KHÔNG PHẢI LẠI GẦN', '#fff6e6', 58);
  ZSUN(540, 640, 80, f);
  for (let i = -1; i <= 1; i++) ZRAY(540 + i * 50, 740, 540 + i * 70, 1250, f);
  ell(540, 1260, 230, 30, 'rgba(255,228,94,.45)', 0);
  ZOK(900, 640, pop(f, 2290) * 1.1);
  const q = pop(f, 2337); if (q > 0) { ZEARTH(160, 820, .7, { f: f * 2 }); ZX(160, 1000, q * 1.1); }
});
// 28. sáng ngày 3 tháng 1: không có gì để nhìn
V(2391, f => {
  const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#f7c98a'); g.addColorStop(1, '#ffe9c0'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); box(-300, 1300, 1700, 900, 0, '#b89a6a', 8);
  G(540, 410, K(f, 2391, 4), f < 2431 ? 'SÁNG 3 THÁNG 1' : 'CHẲNG CÓ GÌ ĐỂ NHÌN', '#fff6e6', 66);
  ZSUN(860, 760, 70, f);
  TI(380, 1330, .85, { expr: 'flat', arms: 'think', f });
  const q = pop(f, 2431); if (q > 0) at(700, 1000 + Math.sin(f * .2) * 10, q, () => words('?', 0, 0, 220, '#3f74b5', 20));
});
// 29. chỉ nằm trong bảng số
V(2496, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  G(540, 410, K(f, 2496, 4), 'CHỈ NẰM TRONG BẢNG SỐ', '#fff6e6', 58);
  const p = pop(f, 2500); at(540, 760, p * .8, () => { box(-400, -260, 800, 520, 16, '#fff6e6', 10); for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { box(-380 + c * 190, -240 + r * 100, 170, 80, 6, (r + c) % 2 ? '#e8eef8' : '#cfdcf0', 4); for (let k = 0; k < 3; k++) ell(-340 + c * 190 + k * 40, -200 + r * 100, 11, 11, INK, 0); } });
  NA(300, 1340, .6, { expr: 'smug', arms: 'think', f });
});
// 30. kết: câu hỏi
V(2584, f => {
  ZSPACE(f);
  const s = 1 + .03 * Math.sin(f * .3);
  big('MÙA ĐÔNG', 540, 330, K(f, 2584, 3) || 1, 160, '#fff6e6', -.03);
  big('CỦA BẠN?', 540, 520, K(f, 2597, 3) || 1, 170, '#ffe45e', .02);
  ZEARTH(540, 1000, 2.0 * s, { f: f * 1.5, rot: .41, axis: true });
  at(900, 760 + Math.sin(f * .15) * 10, pop(f, 2630), () => words('?', 0, 0, 240, '#ffe45e', 24));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [127, 1298, 1551, 2283, 2584]);
