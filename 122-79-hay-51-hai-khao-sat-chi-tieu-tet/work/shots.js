const TOTAL = 2595;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

const ZBLUE = '#4a8fd8', ZORG = '#f08a3a', ZRED = '#d93a3a', ZGRN = '#2f9a5a';
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 150 : 84, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, 138); if (l2) ctx.fillText(l2, 44, 204); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZPN = (x, y, s, col, f = 0, i = 0) => at(x, y, s, () => { const bob = Math.sin(f * .1 + i) * 4; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, 6, INK, 0); limb([[-16, -206 + bob], [0, -196 + bob], [16, -206 + bob]], INK, 5); });
const ZCROWD = (x, y, n, col, s, f) => { for (let i = 0; i < n; i++) ZPN(x + (i % 6) * 74 - 185, y + Math.floor(i / 6) * 70, s, col, f, i); };
const ZCLIP = (x, y, s, letter, col) => at(x, y, s, () => { box(-170, -230, 340, 460, 20, '#c9a06a', 9); box(-140, -190, 280, 400, 10, '#fff6e6', 7); box(-60, -250, 120, 50, 12, '#7a7f8c', 7); words('KHẢO SÁT', 0, -140, 50, INK); words(letter, 0, -40, 130, col, 10); for (let i = 0; i < 3; i++) limb([[-100, 50 + i * 46], [100 - i * 30, 50 + i * 46]], '#8a909c', 12); });
const ZENV = (x, y, s, rot = 0) => at(x, y, s, () => { box(-60, -85, 120, 170, 10, ZRED, 8); poly([[-60, -85], [0, -20], [60, -85]], '#b02a2a', 7); ell(0, -8, 22, 22, '#ffd24a', 6); }, rot);
const ZBARP = (x, base, frac, col, txt, tag, maxH = 560) => { box(x - 210, base - maxH - 120, 420, maxH + 150, 28, 'rgba(255,255,255,.6)', 8); const h = Math.max(4, frac * maxH); box(x - 90, base - h, 180, h, 16, col, 9); words(txt, x, base - h - 56, 100, INK, 14); words(tag, x, base - maxH - 70, 56, INK); };
const ZHB = (x, y, len, col, label, txt, s = 1) => { if (s > 0) at(0, 0, 1, () => { box(x, y - 45, Math.max(8, len * s), 90, 14, col, 9); words(label, 190, y, 50, INK); words(txt, x + len * s + 100, y, 84, INK, 12); }); };
const ZCARDN = (x, y, s, txt, col, size = 90) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(txt).width + 70; box(-w / 2, -size * .75, w, size * 1.5, 24, col, 10); words(txt, 0, 4, size, INK); }); };
const ZHS = (x, y, s, col = '#f0c898') => at(x, y, s, () => { box(-40, -50, 80, 60, 4, col, 6); poly([[-52, -48], [0, -92], [52, -48]], '#b9403f', 6); box(-10, -28, 22, 38, 3, '#8a5a3c', 4); });
const ZMAGN = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 90, 90, 'rgba(255,255,255,.45)', 14); limb([[64, 64], [150, 150]], '#6d4226', 22); }, rot);
const ZSTAMP = (x, y, s, t, size = 84, rot = -.08) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 60; box(-w / 2, -size * .8, w, size * 1.6, 14, 'rgba(255,240,240,.92)', 12); ctx.strokeStyle = ZRED; ctx.lineWidth = 8; ctx.strokeRect(-w / 2 + 8, -size * .8 + 8, w - 16, size * 1.6 - 16); words(t, 0, 4, size, ZRED); }, rot); };
const ZXMARK = (x, y, s, r = 110) => { if (s > 0) at(x, y, s, () => { limb([[-r, -r], [r, r]], ZRED, 28); limb([[r, -r], [-r, r]], ZRED, 28); }); };
const ZTICK = (x, y, s, r = 1) => { if (s > 0) at(x, y, s, () => { ell(0, 0, 70 * r, 70 * r, '#c9f0c0', 10); limb([[-34 * r, 4], [-8 * r, 32 * r], [38 * r, -30 * r]], ZGRN, 22 * r); }); };
const ZUP = (x, y, s, col = ZGRN, dir = -1) => { if (s > 0) at(x, y, s, () => { limb([[0, 90 * -dir], [0, 90 * dir]], col, 34); poly([[-60, 40 * dir], [60, 40 * dir], [0, 130 * dir]], col, 6); }); };

const ZSKY2 = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#ffd48a'); g.addColorStop(1, '#fff0c8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 330, 70, 70, '#fff1a6', 0); box(-300, 1250, 1700, 900, 0, '#a8c86a', 8); };
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZBUB540 = (q) => { if (q > 0) { ZBUB(300, 1030, 520, ['CÁCH HỎI', 'CŨNG KHÁC'], '#fff6e6', q, 56); } };
// ---------- cảnh ----------
// 1. móc: hai con số đối đầu
V(0, f => {
  ZROOM('#fbeed2', '#d9b98a', 1300);
  const g = Math.max(.4, prog(f, 0, 30));
  ZBARP(290, 1250, .79 * g, ZBLUE, '79%', 'A'); ZBARP(790, 1250, .51 * g, ZORG, '51%', 'B');
  const s = 1 + .03 * Math.sin(f * .3);
  big('79% HAY 51%?', 540, 300, s, 140, '#fff6e6', -.03);
  big('AI NÓI ĐÚNG?', 540, 450, s, 100, '#ffe45e', .02);
  TI(540, 1330, .5, { expr: 'shock', arms: 'up', f });
});
// 2. một bên 79%
V(84, f => {
  ZROOM('#dbe9fa', '#a9bfdc', 1300);
  ZCLIP(330, 880, 1.45 * pop(f, 86), 'A', ZBLUE);
  big('79%', 730, 780, pop(f, 100), 230, '#fff6e6', -.04);
  TI(800, 1330, .7, { expr: 'happy', arms: 'point', f });
  G(540, 420, K(f, 84, 4), 'MỘT BÊN RA SỐ', '#fff6e6', 62);
});
// 3. bên kia 51%
V(150, f => {
  ZROOM('#fde6cf', '#dbb48a', 1300);
  ZCLIP(750, 880, 1.45 * pop(f, 152), 'B', ZORG);
  big('51%', 350, 780, pop(f, 166), 230, '#fff6e6', .04);
  NA(260, 1330, .7, { expr: 'happy', arms: 'point', f });
  G(540, 420, K(f, 150, 4), 'BÊN KIA RA SỐ', '#fff6e6', 62);
});
// 4. ai đúng?
V(202, f => {
  ZROOM('#ece4f7', '#b9a9d6', 1300);
  const s = 1 + .03 * Math.sin(f * .3);
  ZCARDN(230, 740, pop(f, 204) * s, '79%', '#cfe3fa', 120); ZCARDN(850, 740, pop(f, 210) * s, '51%', '#fde0c4', 120);
  for (let i = 0; i < 3; i++) words('?', 540 + (i - 1) * 60, 700 + Math.sin(f * .2 + i) * 20 - (i === 1 ? 40 : 0), 150 - (i === 1 ? 0 : 40), '#ffe45e', 16);
  TI(540, 1330, .65, { expr: 'strain', arms: 'think', f });
  big('AI NÓI ĐÚNG?', 540, 420, K(f, 202, 2), 112, '#fff6e6', -.02);
});
// 5. không ai nói dối
V(241, f => {
  sunburst(f, '#b8e0b0', '#cdeec6');
  ZCARDN(230, 760, 1, '79%', '#cfe3fa', 120); ZCARDN(850, 760, 1, '51%', '#fde0c4', 120);
  ZTICK(380, 600, pop(f, 281), 1); ZTICK(980 - 130, 600, pop(f, 289), 1);
  TI(540, 1330, .65, { expr: 'smug', arms: 'thumb', f });
  const q = pop(f, 281); if (q > 0) big('KHÔNG AI NÓI DỐI', 540, 420, q, 104, '#fff6e6', -.02); else big('MÌNH NGHĨ LÀ...', 540, 420, K(f, 241, 2), 100, '#ffe45e', 0);
});
// 6. bài báo
V(321, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  at(540, 860, pop(f, 324), () => { box(-300, -330, 600, 660, 22, '#fff6e6', 11); box(-260, -290, 520, 90, 10, '#3f74b5', 8); words('BÀI BÁO', 0, -245, 64, '#fff6e6'); for (let i = 0; i < 6; i++) limb([[-250, -150 + i * 58], [-250 + (i % 3 === 2 ? 300 : 480) * prog(f, 330 + i * 4, 346 + i * 4), -150 + i * 58]], '#8a909c', 14); }, -.03);
  const a = pop(f, 446); ZCLIP(150, 1040, 1.0 * a, 'A', ZBLUE); ZCLIP(930, 1040, 1.0 * pop(f, 456), 'B', ZORG);
  if (a > 0) G(540, 1180, a, 'HAI KHẢO SÁT', '#ffe45e', 62);
  ZSRC(f, 321, 492, 'Tạp chí Tiếp thị', '& Gia đình 23/12/2026');
});
// 7. khảo sát A: 2.938 người
V(492, f => {
  ZROOM('#dbe9fa', '#a9bfdc', 1300);
  ZCLIP(250, 800, 1.2 * pop(f, 494), 'A', ZBLUE);
  ZCROWD(760, 760, 12, ZBLUE, .6, f);
  ZCARDN(540, 1130, pop(f, 531), '2.938 NGƯỜI', '#fff6e6', 84);
  G(540, 420, K(f, 492, 4), 'KHẢO SÁT A HỎI', '#fff6e6', 62);
});
// 8. 79% tăng chi
V(594, f => {
  ZROOM('#fff0d0', '#dfc08a', 1300);
  ZBARP(380, 1250, .79 * prog(f, 596, 630), ZBLUE, '79%', 'KHẢO SÁT A');
  for (let i = 0; i < 4; i++) { const t = ((f - 620 + i * 14) % 56) / 56; if (f > 620) ZENV(780 + (i % 2) * 90 - 40, 1100 - t * 520, .8, .2 * Math.sin(i + f * .1)); }
  ZUP(730, 740, pop(f, 640), ZGRN);
  TI(850, 1330, .75, { expr: 'happy', arms: 'up', f });
  G(540, 420, K(f, 594, 4), 'DỰ ĐỊNH TĂNG CHI', '#c9f0c0', 62);
});
// 9. 6% cắt giảm, thấp hơn 14% năm trước
V(695, f => {
  ZROOM('#fde1de', '#dbb0a8', 1300);
  const a = pop(f, 700), b = pop(f, 740);
  ZBARP(290, 1250, .30 * a, '#e8a0a0', '6%', 'NĂM NAY'); ZBARP(790, 1250, .70 * b, '#b9a0a0', '14%', 'NĂM TRƯỚC');
  ZUP(540, 940, pop(f, 716), ZRED, 1);
  G(540, 420, K(f, 695, 4), 'DỰ ĐỊNH CẮT GIẢM', '#fde3e3', 62);
  TI(540, 1330, .42, { expr: 'sad', arms: 'shrug', f });
});
// 10. khảo sát B: 1.319 người
V(805, f => {
  ZROOM('#fde6cf', '#dbb48a', 1300);
  ZCLIP(250, 800, 1.2 * pop(f, 807), 'B', ZORG);
  ZCROWD(760, 780, 6, ZORG, .6, f);
  ZCARDN(540, 1130, pop(f, 839), '1.319 NGƯỜI', '#fff6e6', 84);
  G(540, 420, K(f, 805, 4), 'KHẢO SÁT B HỎI', '#fff6e6', 62);
});
// 11. 51 / 33 / 16
V(897, f => {
  ZROOM('#fde6cf', '#dbb48a', 1300);
  G(540, 420, K(f, 897, 4), 'KHẢO SÁT B', '#fff6e6', 62);
  ZHB(430, 640, 7 * 51, ZGRN, 'TĂNG', '51%', prog(f, 899, 930));
  ZHB(430, 860, 7 * 33, '#e8c24a', 'GIỮ', '33%', prog(f, 974, 1004));
  ZHB(430, 1080, 7 * 16, ZRED, 'GIẢM', '16%', prog(f, 1033, 1063));
  TI(880, 1330, .62, { expr: 'happy', arms: 'hold', f });
});
// 12. mâu thuẫn
V(1097, f => {
  ZROOM('#f9d9d5', '#dba9a0', 1300);
  const s = 1 + .04 * Math.sin(f * .35);
  ZCARDN(230, 760, pop(f, 1099), '79%', '#cfe3fa', 130); ZCARDN(850, 760, pop(f, 1105), '51%', '#fde0c4', 130);
  big('≠', 540, 760, pop(f, 1112) * s, 240, ZRED, 0);
  G(540, 420, K(f, 1097, 4), 'BẠN THẤY MÂU THUẪN?', '#fff6e6', 58);
  TI(540, 1330, .65, { expr: 'shock', arms: 'flail', f });
});
// 13. nhìn từ phía người trả lời
V(1187, f => {
  ZROOM('#e6f0e0', '#aec8a2', 1300);
  ZCROWD(250, 880, 6, ZBLUE, .65, f); ZCROWD(830, 880, 6, ZORG, .65, f);
  ZMAGN(560 + Math.sin(f * .1) * 30, 780, 1.6 * pop(f, 1195));
  G(540, 420, K(f, 1187, 4), 'NHÌN TỪ NGƯỜI TRẢ LỜI', '#fff6e6', 56);
  TI(540, 1330, .7, { expr: 'smug', arms: 'point', f });
});
// 14. hai nhóm khác nhau
V(1247, f => {
  ZROOM('#ece4f7', '#b9a9d6', 1300);
  box(525, 560, 30, 740, 6, '#8a7aa8', 8);
  ZCROWD(250, 880, 6, ZBLUE, .65, f); ZCROWD(830, 880, 6, ZORG, .65, f);
  words('A', 270, 640, 130, ZBLUE, 12); words('B', 810, 640, 130, ZORG, 12);
  big('HAI NHÓM', 540, 380, K(f, 1247, 2), 120, '#fff6e6', -.02);
  big('KHÁC NHAU', 540, 500, K(f, 1262, 2), 100, '#ffe45e', .02);
});
// 15. cỡ mẫu và cách hỏi
V(1327, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCARDN(250, 700, pop(f, 1329), '2.938', '#cfe3fa', 110); ZCARDN(830, 700, pop(f, 1335), '1.319', '#fde0c4', 110);
  big('≠', 540, 700, pop(f, 1342), 200, ZRED, 0);
  G(540, 420, K(f, 1327, 4), 'CỠ MẪU KHÁC NHAU', '#fff6e6', 58);
  const q = pop(f, 1359); ZBUB540(q);
  TI(820, 1330, .55, { expr: 'strain', arms: 'think', f });
});
// 16. vài nghìn người, không đại diện
V(1409, f => {
  ZROOM('#dbe9fa', '#a9bfdc', 1300);
  for (let i = 0; i < 28; i++) ZHS(150 + (i % 7) * 130, 640 + Math.floor(i / 7) * 120, 1.05 * pop(f, 1412 + i * 1.2), i < 3 ? '#ffe45e' : '#f0c898');
  G(540, 420, K(f, 1409, 4), 'VÀI NGHÌN NGƯỜI', '#fff6e6', 62);
  words('MỌI GIA ĐÌNH', 540, 1130, 70, INK, 12);
  ZSTAMP(540, 1260, pop(f, 1466), 'KHÔNG ĐẠI DIỆN', 78);
});
// 17. không đặt cạnh nhau
V(1526, f => {
  ZROOM('#fde1de', '#dbb0a8', 1300);
  const p = prog(f, 1530, 1560);
  ZCARDN(lerp(380, 190, p), 760, 1, '79%', '#cfe3fa', 120); ZCARDN(lerp(700, 890, p), 760, 1, '51%', '#fde0c4', 120);
  TI(540, 1330, .55, { expr: 'flat', arms: 'cross', f });
  G(540, 420, K(f, 1526, 4), 'KHÔNG ĐẶT CẠNH NHAU', '#fff6e6', 58);
  ZSTAMP(540, 940, pop(f, 1569), 'KHÔNG SO TRỰC TIẾP', 58, .03);
  const q = pop(f, 1612); if (q > 0) { ZSTAMP(450, 580, q, 'MỘT BÊN SAI', 70, -.03); ZXMARK(830, 580, q, 50); }
});
// 18. chi tiết nữa
V(1649, f => {
  ZROOM('#fde6cf', '#dbb48a', 1300);
  ZCLIP(540, 900, 1.9 * pop(f, 1651), 'B', ZORG);
  ZMAGN(740 + Math.sin(f * .08) * 20, 1080, 1.6 * pop(f, 1660));
  G(540, 420, K(f, 1649, 4), 'CÒN MỘT CHI TIẾT', '#ffe45e', 62);
  const q = pop(f, 1690); if (q > 0) ZCARDN(540, 1180, q, 'NHÓM TRẺ?', '#fff6e6', 70);
});
// 19. 18-29 tuổi, 61%
V(1731, f => {
  ZSKY2(f);
  ZBARP(380, 1250, .61 * prog(f, 1867, 1900), ZORG, '61%', '18-29 TUỔI');
  const q = pop(f, 1739); at(800, 1330, q, () => { }); NA(820, 1330, .95 * Math.max(.001, q), { expr: 'happy', arms: 'up', f });
  const c = pop(f, 1900); if (c > 0) at(380, 520, c, () => star(0, 0, 70, '#ffe45e', 5));
  G(540, 420, K(f, 1731, 4), 'CAO NHẤT', '#ffe45e', 70);
});
// 20. vẫn cân nhắc kỹ
V(1918, f => {
  ZROOM('#e6f0e0', '#aec8a2', 1300);
  at(300, 1000, pop(f, 1920), () => { box(-170, -70, 340, 210, 24, '#c9904a', 10); limb([[-170, -70], [-110, -190], [110, -190], [170, -70]], '#8a5a3c', 14); ZENV(-60, -90, .8, -.2); ZENV(60, -80, .8, .2); });
  ZMAGN(560 + Math.sin(f * .1) * 20, 800, 1.5 * pop(f, 1940));
  TI(820, 1330, .65, { expr: 'strain', arms: 'think', f });
  G(540, 420, K(f, 1918, 4), 'VẪN CÂN NHẮC KỸ', '#fff6e6', 62);
  words('?', 880, 840, 150, '#ffe45e', 16);
});
// 21. tăng chi không phải chi bừa
V(2028, f => {
  ZROOM('#fff0d0', '#dfc08a', 1300);
  ZCARDN(210, 760, pop(f, 2030), 'TĂNG CHI', '#c9f0c0', 66); ZUP(210, 920, pop(f, 2036), ZGRN);
  big('≠', 540, 760, pop(f, 2046), 200, ZRED, 0);
  ZCARDN(870, 760, pop(f, 2052), 'CHI BỪA', '#fde3e3', 66); ZXMARK(1010, 690, pop(f, 2062), 40);
  TI(540, 1330, .55, { expr: 'smug', arms: 'hips', f });
  G(540, 420, K(f, 2028, 4), 'TỨC LÀ', '#fff6e6', 62);
});
// 22. tính Tết năm nay
V(2098, f => {
  ZSKY2(f);
  at(300, 800, pop(f, 2100), () => { box(-210, -250, 420, 500, 24, '#fff6e6', 11); box(-210, -250, 420, 100, 24, ZRED, 11); words('TẾT', 0, -198, 80, '#fff6e6'); for (let i = 0; i < 12; i++) box(-160 + (i % 4) * 85, -100 + Math.floor(i / 4) * 80, 66, 56, 10, i === 6 ? '#ffe45e' : '#ece0cc', 5); });
  TI(780, 1330, .7, { expr: 'happy', arms: 'hold', f });
  ZENV(980, 1000 + Math.sin(f * .1) * 10, .9, .3);
  G(540, 420, K(f, 2098, 4), 'TÍNH TẾT NĂM NAY', '#fff6e6', 62);
  const q = pop(f, 2145); if (q > 0) { at(780, 760, q, () => { ell(0, 0, 70, 70, '#ffe45e', 10); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; limb([[Math.cos(a) * 92, Math.sin(a) * 92], [Math.cos(a) * 128, Math.sin(a) * 128]], '#ffe45e', 10); } }); }
});
// 23. đừng hỏi người ta chi bao nhiêu
V(2191, f => {
  ZROOM('#fde1de', '#dbb0a8', 1300);
  ZCROWD(760, 900, 6, '#b9a0a0', .5, f);
  ZBUB(540, 640, 800, ['NGƯỜI TA', 'CHI BAO NHIÊU?'], '#fff6e6', pop(f, 2209), 62);
  ZXMARK(930, 560, pop(f, 2232), 45);
  TI(240, 1330, .7, { expr: 'flat', arms: 'cross', f });
  big('ĐỪNG HỎI', 540, 420, K(f, 2191, 2), 130, ZRED, -.02);
});
// 24. hãy hỏi nhà mình cần chi bao nhiêu
V(2252, f => {
  ZROOM('#e6f0e0', '#aec8a2', 1300);
  ZHS(820, 1180, 3.0 * pop(f, 2256)); ZENV(820, 1010, 1.0 * pop(f, 2270), .1);
  ZBUB(430, 650, 800, ['NHÀ MÌNH CẦN', 'CHI BAO NHIÊU?'], '#fff6e6', pop(f, 2272), 62);
  ZTICK(930, 650, pop(f, 2307), .9);
  TI(260, 1330, .7, { expr: 'happy', arms: 'point', f });
  big('HÃY HỎI', 540, 420, K(f, 2252, 2), 130, ZGRN, .02);
});
// 25. nhớ: hỏi ai được hỏi
V(2327, f => {
  ZROOM('#ece4f7', '#b9a9d6', 1300);
  ZCARDN(230, 700, 1, '79%', '#cfe3fa', 100); ZCARDN(850, 700, 1, '51%', '#fde0c4', 100);
  ZCROWD(250, 960, 6, ZBLUE, .5, f); ZCROWD(830, 960, 6, ZORG, .5, f);
  ZMAGN(540 + Math.sin(f * .1) * 60, 960, 1.6 * pop(f, 2363));
  const q = pop(f, 2443); G(540, 420, K(f, 2327, 4), 'KHI THẤY HAI CON SỐ', '#fff6e6', 58);
  if (q > 0) big('AI ĐƯỢC HỎI?', 540, 540, q, 120, '#ffe45e', -.02);
  TI(540, 1330, .6, { expr: 'smug', arms: 'point', f });
});
// 26. câu hỏi cuối
V(2487, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const L = [[200, 780, 2512, 'NHIỀU HƠN', '#c9f0c0', 1], [540, 780, 2536, 'BẰNG', '#ffe45e', 0], [880, 780, 2552, 'ÍT HƠN', '#fde3e3', -1]];
  L.forEach(([x, y, a, t, c, d]) => { const s = pop(f, a); if (s > 0) { at(x, y, s, () => { box(-150, -160, 300, 320, 28, '#fff6e6', 10); if (d) ZUP(0, -20, 1, d > 0 ? ZGRN : ZRED, -d); else limb([[-70, -20], [70, -20]], '#c9a000', 30); }); G(x, y + 210 * s, s, t, c, 50); } });
  TI(200, 1330, .5, { expr: 'smug', arms: 'think', f }); NA(880, 1330, .5, { expr: 'happy', arms: 'hold', f });
  G(540, 420, K(f, 2487, 4), 'CHI TẾT NĂM NAY?', '#fff6e6', 62);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [150, 321, 594, 897, 1187, 1409, 1649, 1918, 2191, 2327, 2487]);
