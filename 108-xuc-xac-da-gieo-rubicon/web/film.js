const TOTALX = 2583;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 132 : 136); if (l2) ctx.fillText(l2, 44, 194); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZNIGHT = (f, top = '#23274f', bot = '#4f4a86') => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 26; i++) ZSTAR((i * 211) % 1100, 120 + (i * 97) % 900, 7 + (i % 3) * 3, f, i); box(-300, 1250, 1700, 900, 0, '#3b3665', 8); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 3);
const ZSPARK = (x, y, s, f, i) => at(x, y, s, () => ZSTAR(0, 0, 26, f, i));
const ZPIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
const ZDICE = (x, y, s, n, rot = 0) => at(x, y, s, () => { box(-70, -70, 140, 140, 30, '#fff6e6', 10); if (n === 0) words('?', 0, 6, 130, INK); else for (const [a, b] of ZPIPS[n]) ell(a * 34, b * 34, 12, 12, INK, 0); }, rot);
const ZRING = (x, y, r, col = '#ffd24a') => { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = r * .42; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = r * .26; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); };
const ZRINGS = (x, y, s, rot = 0) => at(x, y, s, () => { ZRING(-42, 0, 66); ZRING(42, 0, 66, '#f2b632'); }, rot);
const ZARC = (f, a, b, x0, y0, x1, y1, h) => { const p = prog(f, a, b); return [lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * h, p]; };
const ZCOIN = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); }, rot);
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
// người hình khối (không mặt): áo choàng đỏ, mũ có chùm lông
const ZFIG = (x, y, s, o = {}) => at(x, y, s, () => {
  const w = o.walk ? Math.sin(o.walk) * 18 : 0, ar = o.arm || 0;
  poly([[-56, -300], [-128, -10], [-30, -14], [20, -300]], '#a8344a', 8);
  for (const d of [-1, 1]) limb([[d * 26, -150], [d * 30 + w * d, -14]], '#4a3d5c', 34);
  box(-60, -330, 120, 200, 44, '#5b4a6e', 9);
  limb([[-56, -296], [-96, -200]], '#5b4a6e', 30);
  if (ar) limb([[56, -296], [130, -330 - ar * 60], [190, -380 - ar * 110]], '#5b4a6e', 30); else limb([[56, -296], [92, -200]], '#5b4a6e', 30);
  ell(0, -392, 48, 52, '#3f3350', 9);
  box(-52, -450, 104, 34, 16, '#c9902f', 7);
  poly([[-10, -450], [10, -450], [44, -510], [-34, -500]], '#b3303a', 7);
});
const ZRIVER = (f, fy = 1100, bank = '#9fc47a', water = '#6fb0d8') => {
  const g = ctx.createLinearGradient(0, -200, 0, fy); g.addColorStop(0, '#9fd6f0'); g.addColorStop(1, '#f2ecd0'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, fy + 300);
  for (const [x, h] of [[120, 260], [420, 360], [760, 300], [1000, 240]]) poly([[x - 220, 760], [x, 760 - h], [x + 220, 760]], '#aab6cc', 8);
  box(-300, 740, 1700, 160, 0, bank, 8);
  box(-300, 900, 1700, 330, 0, water, 8);
  for (let i = 0; i < 5; i++) { const y = 940 + i * 62, o = (f * 2 + i * 70) % 260; for (let k = -1; k < 5; k++) limb([[k * 260 + o, y], [k * 260 + o + 70, y - 12], [k * 260 + o + 140, y]], 'rgba(255,255,255,.55)', 8); }
  box(-300, 1210, 1700, 900, 0, bank, 8);
};
const ZSIGN = (x, y, s, t = 'RUBICON', rot = 0) => at(x, y, s, () => { box(-14, -150, 28, 150, 8, '#8a5233', 8); box(-190, -240, 380, 110, 16, '#f2d9a0', 9); words(t, 0, -182, 62, INK); }, rot);
const ZSCROLL = (x, y, s, t, col = '#f2e2b8', size = 52, w = 520, rot = 0) => at(x, y, s, () => { box(-w / 2, -70, w, 140, 14, col, 9); for (const d of [-1, 1]) { ell(d * w / 2, 0, 24, 82, '#c9a05a', 8); } words(t, 0, 4, size, INK); }, rot);
const ZTABLE = () => { box(40, 1180, 1000, 40, 14, '#a8663c', 10); box(120, 1218, 40, 130, 6, '#8a5233', 8); box(920, 1218, 40, 130, 6, '#8a5233', 8); };
const ZCHIPS = (x, y, n, s = 1) => { for (let i = 0; i < n; i++) ZCOIN(x + (i % 3) * 20 * s, y - i * 14 * s, s * .8); };
const ZCURT = () => { box(-300, -300, 1700, 2600, 0, '#3a1f4a', 0); for (let i = 0; i < 12; i++) box(-60 + i * 110, -300, 60, 1700, 0, i % 2 ? '#8e2a3f' : '#a8344a', 0); poly([[40, 0], [540, 1300], [1040, 0]], 'rgba(255,240,170,.20)', 0); box(-300, 1250, 1700, 900, 0, '#6d4226', 8); };
const ZMAG = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 90, 90, 'rgba(255,255,255,.35)', 12); limb([[64, 64], [150, 150]], '#6d4226', 22); }, rot);
const ZGLOBE = (x, y, s, f) => at(x, y, s, () => { ell(0, 0, 300, 300, '#6fb0d8', 12); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 292, 0, TAU); ctx.clip(); for (let k = 0; k < 6; k++) { const px = ((k * 190 + f * 2.2) % 1140) - 520; ell(px, -120 + (k % 3) * 120, 100 + (k % 2) * 40, 60 + (k % 3) * 20, '#7cc47a', 6); } ctx.restore(); ell(-110, -110, 50, 36, 'rgba(255,255,255,.35)', 0, -.6); });
const ZX = (x, y, s, col = '#c23b3f') => at(x, y, s, () => { limb([[-60, -60], [60, 60]], col, 24); limb([[60, -60], [-60, 60]], col, 24); });
const ZTICK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 70, 70, '#ffe45e', 10); limb([[-34, 2], [-8, 30], [38, -26]], '#1f7a43', 20); });
const ZCARD = (x, y, s, rot, fn, col = '#fff6e6') => at(x, y, s, fn, rot);

// ---------- cảnh ----------
// 1. móc: xúc xắc lăn, nhẫn cưới
V(0, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const bob = f < 60 ? Math.abs(Math.sin(f * .13)) * 200 : Math.abs(Math.sin(60 * .13)) * 200 * Math.max(0, 1 - (f - 60) / 14);
  const n = f < 62 ? (Math.floor(f / 4) % 6) + 1 : 6;
  ZDICE(540, 900 - bob, 2.6, n, f < 62 ? f * .12 : 62 * .12);
  const r = pop(f, 30, 14); if (r > 0) ZRINGS(540, 1170, 1.4 * r, -.1);
  TI(260, 1330, 1.0, { expr: 'shock', arms: 'up', f });
  const s = 1 + .03 * Math.sin(f * .3);
  big('XÚC XẮC', 540, 290, s, 170, '#fff6e6', -.03);
  big('HAY ĐÁM CƯỚI?', 540, 470, s, 110, '#ffe45e', .02);
});
// 2. xúc xắc đã gieo
V(105, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const [px, py, p] = ZARC(f, 112, 146, 1000, 560, 540, 1090, 330);
  if (p < 1) ZDICE(px, py, 2.0, (Math.floor(f / 3) % 6) + 1, f * .3); else { ZDICE(540, 1090, 2.0 * (1 + .04 * Math.max(0, 1 - (f - 146) / 8)), 6, .1); for (let i = 0; i < 6; i++) ZSPARK(540 + Math.cos(i * 1.05) * 260, 1090 + Math.sin(i * 1.05) * 150, .6, f, i); }
  TI(220, 1330, .95, { expr: 'smug', arms: 'point', f });
  G(540, 410, K(f, 105, 4), 'XÚC XẮC ĐÃ GIEO', '#ffe45e', 76);
});
// 3. ai đó quyết định liều
V(173, f => {
  ZNIGHT(f);
  ZTABLE();
  const sl = prog(f, 220, 262); ZCHIPS(760 - sl * 220, 1160, 7); ZCHIPS(820 - sl * 240, 1160, 7); ZCHIPS(880 - sl * 260, 1160, 7);
  NA(900, 1330, .9, { expr: 'smug', arms: 'point', f });
  TI(210, 1330, .9, { expr: 'shock', arms: 'cheek', f });
  G(540, 410, K(f, 173, 4), 'AI ĐÓ QUYẾT ĐỊNH LIỀU', '#fff6e6', 58);
  big('LIỀU!', 540, 760, pop(f, 232), 150, '#ffe45e', -.04);
});
// 4. Caesar, khoảng 10/1 năm 49 TCN
V(273, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const s = pop(f, 276); ZFIG(260, 1330, 1.2 * Math.max(.001, s));
  G(540, 410, K(f, 280, 6), 'CAESAR?', '#fff6e6', 100);
  at(740, 780 + (1 - Math.min(1, pop(f, 336))) * -240, pop(f, 336) > 0 ? 1 : 0, () => { box(-230, -260, 460, 520, 24, '#fff6e6', 11); box(-230, -260, 460, 100, 24, '#c23b3f', 11); words('KHOẢNG', 0, -208, 60, '#fff6e6'); words('10/1', 0, -30, 170, INK); words('49 TCN', 0, 150, 90, '#c23b3f'); }, .05);
  const q = pop(f, 300); words('?', 470, 700, 180 * q, '#ffe45e', 18);
});
// 5. sông Rubicon
V(419, f => {
  ZRIVER(f);
  ZSIGN(820, 1300, 1.25, 'RUBICON', .03);
  ZFIG(270, 1330, 1.1, { arm: pop(f, 440) > 0 ? .8 : 0 });
  G(540, 410, K(f, 419, 6), 'BÊN SÔNG RUBICON', '#fff6e6', 66);
});
// 6. ranh giới của một tỉnh, bên này dãy Alps
V(490, f => {
  ZRIVER(f, 1100, '#b6d68a', '#6fb0d8');
  const dash = prog(f, 494, 520); ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#c23b3f'; ctx.setLineDash([46, 30]); ctx.lineDashOffset = -f * 1.5; ctx.beginPath(); ctx.moveTo(-300, 1065); ctx.lineTo(-300 + 1700 * dash, 1065); ctx.stroke(); ctx.restore();
  G(540, 410, K(f, 496, 4), 'RANH GIỚI', '#fde3e3', 80);
  G(540, 640, pop(f, 530), 'MỘT TỈNH', '#c9f0c0', 64);
  const a = pop(f, 548); if (a > 0) G(260, 830, a, 'DÃY ALPS', '#e3ecff', 54);
  G(800, 1170, pop(f, 556), 'BÊN NÀY', '#fff0c9', 56);
});
// 7. trái lệnh Viện Nguyên lão, nội chiến
V(594, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const a = pop(f, 596), b = pop(f, 633);
  if (f < 633) { ZSCROLL(540, 780, 1.1 * a, 'VIỆN NGUYÊN LÃO', '#f2e2b8', 50, 640, -.03); const st = pop(f, 612); at(740, 900, st, () => { ell(0, 0, 130, 130, 'rgba(194,59,63,.88)', 12); words('CẤM', 0, 6, 90, '#fff6e6'); }, -.2); }
  else {
    for (let i = 0; i < 3; i++) { box(60 + i * 56, 900 - i * 50 * 0, 46, 150 + i * 20, 8, '#5b4a6e', 7); box(970 - i * 56, 900, 46, 150 + i * 20, 8, '#a8344a', 7); }
    const cl = Math.sin(f * .5) * 12; limb([[330, 700], [750, 1000]], '#c9d2dc', 26); limb([[750, 700], [330, 1000]], '#c9d2dc', 26); ell(540, 850, 38 + cl, 38 + cl, '#ffe45e', 8);
    big('NỘI CHIẾN', 540, 650, b, 150, '#fde3e3', -.03);
  }
  G(540, 410, K(f, 596, 4), f < 633 ? 'TRÁI LỆNH' : 'MỞ MÀN', f < 633 ? '#fff6e6' : '#fde3e3', 70);
  TI(220, 1330, .85, { expr: 'shock', arms: 'cheek', f });
});
// 8. chỉ là một con sông, bước qua là hết đường quay đầu
V(696, f => {
  ZRIVER(f, 1100);
  const c = prog(f, 730, 775);
  ZFIG(300 + c * 160, 1330 - c * 80, 1.1 - c * .1, { walk: f > 730 && f < 775 ? f * .5 : null });
  const q = pop(f, 700); G(540, 410, q, 'CHỈ LÀ MỘT CON SÔNG', '#fff6e6', 56);
  const u = pop(f, 775); if (u > 0) { at(760, 1050, u, () => { ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 90, Math.PI * 1.1, Math.PI * 2.4); ctx.stroke(); ctx.restore(); ZX(0, 0, 1.3); }); big('HẾT ĐƯỜNG QUAY ĐẦU', 540, 570, u, 78, '#fde3e3', .02); }
});
// 9. Suetonius, câu iacta alea est
V(794, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  ZSCROLL(540, 560, pop(f, 798), 'SUETONIUS', '#f2e2b8', 64, 640, -.03);
  ZFIG(240, 1330, 1.15);
  const b = pop(f, 868); ZBUB(660, 960, 620, ['IACTA', 'ALEA EST'], '#fff6e6', b, 90);
  G(540, 410, K(f, 794, 4), 'LA MÃ KỂ LẠI', '#c9f0c0', 62);
});
// 10. bài trên Latinitium
V(930, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const s = pop(f, 932); at(640, 840, s, () => { box(-330, -330, 660, 660, 22, '#fff6e6', 11); box(-290, -290, 580, 80, 10, '#3f74b5', 8); words('LATINITIUM', 0, -250, 56, '#fff6e6'); for (let i = 0; i < 6; i++) limb([[-250, -140 + i * 62], [-250 + (i % 3 === 2 ? 300 : 500) * prog(f, 942 + i * 4, 956 + i * 4), -140 + i * 62]], '#8a909c', 14); const h = prog(f, 985, 1010); box(-260, 190, 520 * h, 40, 10, 'rgba(255,228,94,.8)', 0); words('TRƯỚC KHI VƯỢT SÔNG', 0, 210, 38, INK); }, -.02);
  TI(190, 1330, .95, { expr: 'think', arms: 'think', f });
  ZSRC(f, 930, 1043, 'Nguồn: Latinitium', 'Wikipedia');
});
// 11. alea = xúc xắc
V(1043, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const a = pop(f, 1046); at(300, 720, a, () => { box(-190, -100, 380, 200, 26, '#fff6e6', 11); words('ALEA', 0, 6, 130, INK); });
  words('=', 540, 720, 140 * pop(f, 1060), '#fff6e6', 18);
  ZDICE(790, 720, 1.6 * pop(f, 1066), 5, f * .02 - .1);
  const g = pop(f, 1093); for (let i = 0; i < 3; i++) ZDICE(260 + i * 270, 1080 - Math.abs(Math.sin(f * .15 + i)) * 60, 1.1 * g, [2, 4, 3][i], i * .3);
  G(540, 410, K(f, 1043, 4), 'CHỮ LA-TINH', '#fff6e6', 66);
});
// 12. người chơi bài đặt hết vốn, đã lỡ rồi
V(1143, f => {
  ZNIGHT(f, '#2d1f3f', '#5a3f6e'); ZTABLE();
  const sl = prog(f, 1160, 1200); for (let i = 0; i < 4; i++) ZCHIPS(260 + i * 120 + sl * 150, 1160, 6 + i);
  TI(190, 1330, .95, { expr: f < 1204 ? 'smug' : 'strain', arms: 'hold', f });
  if (f > 1204) { sweat(190 + 140, 1330 - 480, f, 1); sweat(190 - 130, 1330 - 470, f, 3); ZBUB(700, 640, 620, ['ĐÃ LỠ RỒI'], '#fff6e6', pop(f, 1206), 76); }
  G(540, 410, K(f, 1145, 4), 'ĐẶT HẾT VỐN', '#ffe45e', 76);
});
// 13. chi tiết ít ai kể
V(1277, f => {
  ZNIGHT(f, '#1f1a3a', '#3a3270');
  const x = 540 + Math.sin(f * .08) * 120; ZMAG(x - 60, 860, 2.2);
  words('?', 540, 780, 330 * pop(f, 1282), '#ffe45e', 26);
  TI(240, 1330, .9, { expr: 'think', arms: 'think', f });
  G(540, 410, K(f, 1277, 4), 'CHI TIẾT ÍT AI KỂ', '#fff6e6', 66);
});
// 14. Plutarch, tiếng Hy Lạp, hãy để xúc xắc được gieo
V(1336, f => {
  ZROOM('#e3f0e6', '#9fc8a8', 1300);
  ZSCROLL(540, 650, pop(f, 1340), 'PLUTARCH', '#f2e2b8', 70, 660, -.03);
  G(540, 410, K(f, 1340, 4), 'TIẾNG HY LẠP', '#e3ecff', 66);
  if (f >= 1430) { const [px, py, p] = ZARC(f, 1432, 1462, 900, 960, 640, 1130, 160); if (p < 1) ZDICE(px, py, 1.8, (Math.floor(f / 3) % 6) + 1, f * .3); else ZDICE(640, 1130, 1.8, 6, .08); }
  else { ZDICE(640, 1030, 1.5 * pop(f, 1380), 0, Math.sin(f * .1) * .1); }
  G(540, 790, pop(f, 1430), 'HÃY ĐỂ XÚC XẮC ĐƯỢC GIEO', '#ffe45e', 50);
  TI(170, 1330, .8, { expr: 'smug', arms: 'point', f });
});
// 15. có thể trích từ vở kịch của Menander
V(1482, f => {
  ZCURT();
  ZSCROLL(540, 640, pop(f, 1520), 'MENANDER', '#f2e2b8', 70, 600, .03);
  box(60, 1150, 960, 60, 14, '#8a5233', 9);
  for (let i = 0; i < 5; i++) ZSPARK(130 + i * 200, 560 + (i % 2) * 70, 1, f, i);
  G(540, 410, K(f, 1486, 4), 'VỞ KỊCH', '#fff0c9', 100);
  G(540, 880, pop(f, 1530), 'CÓ THỂ', '#ffe45e', 90);
  TI(250, 1330, .85, { expr: 'happy', arms: 'wave', f });
});
// 16. hôn nhân đã thỏa thuận xong, chưa làm lễ
V(1573, f => {
  ZCURT();
  G(540, 410, K(f, 1573, 4), 'VỞ KỊCH', '#fff0c9', 60);
  // hai bóng người (không mặt)
  const gp = pop(f, 1590); at(300, 1250, gp, () => { box(-60, -330, 120, 330, 44, '#5b4a6e', 9); ell(0, -390, 48, 52, '#3f3350', 9); });
  at(780, 1250, gp, () => { poly([[-70, -330], [70, -330], [96, 0], [-96, 0]], '#f6ecd6', 9); ell(0, -390, 48, 52, '#3f3350', 9); poly([[-50, -430], [50, -430], [100, -250], [-100, -250]], 'rgba(255,255,255,.45)', 6); });
  const sc = pop(f, 1620); ZSCROLL(540, 610, sc, 'ĐÃ THỎA THUẬN', '#f2e2b8', 52, 640, -.03); if (f > 1640) ZTICK(900, 560, pop(f, 1640));
  const lp = pop(f, 1663); if (lp > 0) { at(540, 1120, lp, () => { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 130, Math.PI, 0); ctx.lineWidth = 36; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 22; ctx.strokeStyle = '#f6ecd6'; ctx.stroke(); ctx.restore(); }); G(540, 800, lp, 'CHƯA LÀM LỄ', '#fde3e3', 62); }
});
// 17. câu đánh cược nổi tiếng nhất, xuất phát từ một đám cưới
V(1704, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const m = prog(f, 1772, 1800);
  ZDICE(640 - 240 * m, 840, 2.2 * (1 - m * .5), 6, f * .02);
  const r = pop(f, 1776, 14); if (r > 0) ZRINGS(700, 840, 2.2 * r, -.1);
  G(540, 410, K(f, 1706, 4), 'ĐÁNH CƯỢC', '#fff6e6', 80);
  if (f >= 1772) G(540, 1100, pop(f, 1776), '→ ĐÁM CƯỚI', '#ffe45e', 90);
  TI(140, 1330, .9, { expr: f < 1772 ? 'smug' : 'shock', arms: f < 1772 ? 'point' : 'cheek', f });
});
// 18. cả thế giới dùng nói chuyện liều, nó từng là chuyện cưới xin
V(1835, f => {
  ZNIGHT(f, '#262a5c', '#5a4c8c');
  ZGLOBE(540, 860, 1.05 + .02 * Math.sin(f * .1), f);
  if (f < 1919) { for (let i = 0; i < 4; i++) { const a = f * .04 + i * TAU / 4; ZDICE(540 + Math.cos(a) * 440, 860 + Math.sin(a) * 280, .8, i + 2, a); } G(540, 410, K(f, 1837, 4), 'CẢ THẾ GIỚI: LIỀU!', '#fff6e6', 62); }
  else { const r = pop(f, 1922, 14); ZRINGS(540, 860, 2.3 * r, -.1); G(540, 410, K(f, 1920, 4), 'NÓ TỪNG LÀ CHUYỆN CƯỚI', '#ffe45e', 56); }
});
// 19. còn một điều nữa
V(1985, f => {
  ZNIGHT(f, '#1f1a3a', '#3a3270');
  big('CÒN NỮA!', 540, 650, pop(f, 1988), 190, '#ffe45e', -.04);
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'point', f });
  for (let i = 0; i < 4; i++) ZSPARK(150 + i * 260, 900 + (i % 2) * 80, 1, f, i);
});
// 20. Caesar không nhắc câu này trong sách của ông
V(2024, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const s = pop(f, 2026); at(540, 800, s, () => { box(-400, -250, 800, 500, 22, '#fff6e6', 11); limb([[0, -250], [0, 250]], '#c9a05a', 10); for (let i = 0; i < 6; i++) { limb([[-340, -170 + i * 70], [-60, -170 + i * 70]], '#8a909c', 14); if (i !== 3) limb([[60, -170 + i * 70], [340, -170 + i * 70]], '#8a909c', 14); } box(60, -30, 280, 36, 8, 'rgba(255,228,94,.25)', 4); words('?', 200, -10, 80 * pop(f, 2056), '#c23b3f', 8); }, -.02);
  ZFIG(180, 1330, 1.0);
  ZMAG(840, 1150, 1.2 * pop(f, 2046));
  G(540, 410, K(f, 2026, 4), 'KHÔNG CÓ TRONG SÁCH', '#fff6e6', 58);
});
// 21. ghi lại về sau, không ai chắc
V(2112, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const p = prog(f, 2116, 2160);
  limb([[150, 700], [150 + 780 * p, 700]], INK, 16); ell(150, 700, 40, 40, '#c23b3f', 8);
  words('SÔNG', 150, 600, 56, INK);
  const s = pop(f, 2160); ZSCROLL(800, 700, s, 'VỀ SAU', '#f2e2b8', 50, 340, -.03);
  words('...', 500, 620, 120 * pop(f, 2126), INK);
  words('?', 540, 930, 220 * pop(f, 2160), '#ffe45e', 20);
  G(540, 410, K(f, 2114, 4), 'GHI LẠI VỀ SAU', '#fff6e6', 66);
  TI(200, 1330, .8, { expr: 'think', arms: 'think', f });
});
// 22. câu chắc nhất lại không ai chắc
V(2213, f => {
  ZNIGHT(f, '#1f1a3a', '#3a3270');
  ZDICE(540, 880, 2.8, 0, Math.sin(f * .08) * .1);
  G(540, 410, K(f, 2215, 4), 'CHẮC NHẤT', '#fff6e6', 80);
  if (f > 2256) { ZX(930, 410, 1.0 * pop(f, 2258)); }
  G(540, 1210, pop(f, 2268), 'KHÔNG AI CHẮC', '#ffe45e', 84);
});
// 23. lần sau nghe ai nói, hỏi một câu
V(2317, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  NA(860, 1330, .9, { expr: 'smug', arms: 'wave', f });
  ZBUB(690, 640, 560, ['LIỀU ĐI,', 'XÚC XẮC ĐÃ GIEO!'], '#fff6e6', pop(f, 2326), 50);
  TI(240, 1330, .95, { expr: 'happy', arms: 'think', f });
  const q = pop(f, 2380); if (q > 0) at(260, 700, q, () => words('?', 0, 0, 220, '#ffe45e', 20));
  G(540, 410, K(f, 2319, 4), 'LẦN SAU NGHE AI NÓI', '#fff6e6', 58);
});
// 24. đánh cược hay đám cưới
V(2425, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZDICE(250, 780, 1.9 * pop(f, 2428), 6, -.1); ZRINGS(810, 780, 1.6 * pop(f, 2455), .1);
  words('?', 540, 780, 150 * (1 + .06 * Math.sin(f * .3)), '#c23b3f', 16);
  G(250, 1010, K(f, 2428, 4), 'ĐÁNH CƯỢC', '#fff6e6', 52); G(810, 1010, K(f, 2455, 4), 'ĐÁM CƯỚI', '#ffe45e', 52);
  TI(540, 1330, .8, { expr: 'think', arms: 'think', f });
});
// 25. kết: bạn nghĩ tới ai, không quay đầu
V(2492, f => {
  ZRIVER(f, 1100, '#9fc47a', '#5e9ec8');
  ZSIGN(860, 1300, 1.1, 'RUBICON', .03);
  TI(300, 1330, 1.0, { expr: 'think', arms: 'think', f });
  const b = pop(f, 2500); at(700, 640, b, () => { ell(0, 0, 250, 170, '#fff6e6', 9); ell(-220, 190, 28, 22, '#fff6e6', 8); ell(-170, 240, 16, 12, '#fff6e6', 7); ZFIG(-20, 120, .52); words('?', 100, -20, 110, '#ffe45e', 14); });
  const d = ZARC(f, 2540, 2570, 560, 780, 540, 1090, 180); if (d[2] < 1) ZDICE(d[0], d[1], 1.3, (Math.floor(f / 3) % 6) + 1, f * .3); else ZDICE(540, 1090, 1.3, 6, .1);
  G(540, 410, K(f, 2494, 4), 'AI KHÔNG QUAY ĐẦU?', '#fff6e6', 62);
});

const SHOTSX = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTALX; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTSX, [419, 794, 1336, 1704, 2024, 2317, 2492]);
