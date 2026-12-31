const TOTAL = 2751;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(l1).width; ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, 136); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZTAG = (x, y, s, t, col = '#ffe45e', size = 56) => at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 70; box(-w / 2, -48, w, 96, 30, col, 9); words(t, 0, 4, size, INK); });
const ZNUM = (x, y, s, t, col = '#ffe45e', size = 130, rot = 0) => at(x, y, s, () => { ell(0, 0, size * .78, size * .78, col, 10); words(t, 0, 8, size, INK, 10); }, rot);
const ZCAL = (x, y, s, top, day, rot = 0) => at(x, y, s, () => {
  box(-210, -240, 420, 480, 26, '#fff6e6', 11); box(-210, -240, 420, 120, 26, '#c23b3f', 11); box(-210, -190, 420, 70, 0, '#c23b3f', 0);
  for (const d of [-1, 1]) box(d * 110 - 12, -270, 24, 60, 10, '#2f2430', 7);
  words(top, 0, -180, 62, '#fff6e6', 10); words(day, 0, 40, day.length > 1 ? 240 : 300, INK, 16);
}, rot);
const ZCAKE = (x, y, s, f = 0) => at(x, y, s, () => {
  box(-170, -70, 340, 90, 18, '#8a5233', 10); box(-140, -150, 280, 90, 18, '#fff6e6', 10); box(-110, -230, 220, 90, 18, '#f3a6b8', 10);
  for (const d of [-60, 0, 60]) { box(d - 7, -300, 14, 70, 4, '#9fd0f5', 6); poly([[d, -360 + Math.sin(f * .4 + d) * 4], [d + 14, -320], [d - 14, -320]], '#ffb347', 5); }
});
const ZBABY = (x, y, s, f = 0, o = {}) => at(x + (o.sh ? Math.sin(f * 1.6) * 8 : 0), y, s, () => {
  ell(0, -70, 125, 92, '#cfeaff', 10); limb([[-90, -90], [90, -50]], 'rgba(63,116,181,.35)', 14); limb([[-90, -50], [90, -10]], 'rgba(63,116,181,.35)', 14);
  ell(0, -178, 74, 68, SKIN, 9); limb([[-6, -246], [10, -270], [22, -246]], '#2f2430', 7);
  if (o.cry) { limb([[-34, -180], [-14, -176]], INK, 6); limb([[14, -176], [34, -180]], INK, 6); ell(0, -140, 16, 20, '#7a2c3a', 5); } else { ell(-26, -178, 8, 9, INK, 0); ell(26, -178, 8, 9, INK, 0); limb([[-14, -146], [0, -138], [14, -146]], INK, 5); }
});
const ZDOC = (x, y, s, title, rot = 0) => at(x, y, s, () => { box(-190, -250, 380, 500, 14, '#fff6e6', 10); words(title, 0, -190, 56, INK, 10); for (let i = 0; i < 5; i++) limb([[-140, -100 + i * 56], [i % 2 ? 90 : 140, -100 + i * 56]], '#b8b0c8', 10); }, rot);
const ZSTAMP = (x, y, s, t, col = '#c23b3f', rot = -.2) => { if (s > 0) at(x, y, s, () => { ctx.font = '900 64px Arial'; const w = ctx.measureText(t).width + 60; ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -60, w, 120, 18); ctx.stroke(); ctx.restore(); words(t, 0, 6, 64, col, 0); }, rot); };
const ZCHECK = (x, y, s, c = '#3a9a5a') => at(x, y, s, () => { ell(0, 0, 60, 60, c, 8); limb([[-26, 2], [-8, 22], [28, -20]], '#fff6e6', 14); });
const ZICON = (k, f) => {
  if (k === 'pass') { box(-70, -90, 140, 180, 12, '#3f74b5', 9); ell(0, -10, 36, 36, '#ffe45e', 6); limb([[-30, 56], [30, 56]], '#ffe45e', 8); }
  else if (k === 'scale') { limb([[0, -90], [0, 80]], '#8a909c', 12); limb([[-90, -70], [90, -70]], '#8a909c', 12); for (const d of [-1, 1]) { limb([[d * 90, -70], [d * 90, -10]], '#8a909c', 6); poly([[d * 90 - 40, -10], [d * 90 + 40, -10], [d * 90, 30]], '#ffd24a', 7); } box(-50, 74, 100, 20, 6, '#8a909c', 7); }
  else if (k === 'coin') { for (let i = 0; i < 3; i++) { ell(-40 + i * 40, 50 - i * 10, 52, 22, '#ffd24a', 7); } for (let i = 0; i < 3; i++) ell(0, 24 - i * 26, 52, 22, '#f2b632', 7); }
  else if (k === 'plus') { box(-70, -70, 140, 140, 22, '#fff6e6', 9); box(-18, -52, 36, 104, 6, '#e8484c', 0); box(-52, -18, 104, 36, 6, '#e8484c', 0); }
  else if (k === 'book') { box(-80, -64, 160, 128, 8, '#c23b3f', 9); box(-68, -52, 136, 104, 4, '#fff6e6', 0); for (let i = 0; i < 3; i++) limb([[-46, -28 + i * 28], [46, -28 + i * 28]], '#b8b0c8', 8); }
  else if (k === 'star') { star(0, 0, 80, '#ffd24a', 8); ell(0, 0, 30, 30, '#c23b3f', 5); }
  else if (k === 'glass') { poly([[-56, -80], [56, -80], [34, 70], [-34, 70]], '#ffd9a0', 9); box(-30, 70, 60, 14, 6, '#8a909c', 6); for (let i = 0; i < 3; i++) ell(-20 + i * 20, -20 + Math.sin(f * .2 + i) * 6, 7, 7, '#fff6e6', 0); }
  else if (k === 'smoke') { box(-80, 10, 110, 26, 6, '#fff6e6', 8); box(30, 10, 36, 26, 4, '#e8a84c', 7); for (let i = 0; i < 3; i++) limb([[-80, 4], [-90 + i * 10 + Math.sin(f * .2 + i) * 8, -40 - i * 30], [-80 + i * 14, -90 - i * 30]], 'rgba(200,200,215,.8)', 8); }
};
const ZTILE = (x, y, s, label, kind, f, col = '#fff6e6') => { if (s > 0) at(x, y, s, () => { box(-230, -150, 460, 300, 28, col, 11); at(0, -30, 1.15, () => ZICON(kind, f), 0); words(label, 0, 100, 56, INK, 10); }); };
const ZNEWS = (x, y, s, rot = 0) => at(x, y, s, () => { box(-260, -330, 520, 660, 12, '#f4ead8', 10); box(-220, -290, 440, 90, 6, '#2f2430', 0); words('TIN TỨC', 0, -244, 62, '#fff6e6', 0); box(-220, -170, 200, 160, 6, '#b8c8d8', 6); for (let i = 0; i < 4; i++) limb([[0, -150 + i * 44], [220, -150 + i * 44]], '#8a8696', 10); for (let i = 0; i < 6; i++) limb([[-220, 40 + i * 46], [i % 2 ? 150 : 220, 40 + i * 46]], '#8a8696', 10); }, rot);
const ZDESK = (x, y) => { box(x - 170, y - 120, 340, 40, 8, '#c98a5a', 9); box(x - 150, y - 80, 30, 150, 4, '#8a5233', 7); box(x + 120, y - 80, 30, 150, 4, '#8a5233', 7); };
const ZBIN = (x, y, s) => at(x, y, s, () => { poly([[-110, -150], [110, -150], [86, 150], [-86, 150]], '#8a909c', 10); box(-130, -190, 260, 44, 14, '#6a707c', 9); for (const d of [-1, 0, 1]) limb([[d * 44, -110], [d * 36, 110]], '#6a707c', 8); });
const ZNO = (x, y, s, r = 250) => { if (s > 0) at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.lineWidth = 34; ctx.strokeStyle = '#d83a3f'; ctx.stroke(); limb([[-r * .7, -r * .7], [r * .7, r * .7]], '#d83a3f', 34); }); };

// ---------- cảnh ----------
// 1. móc: sáng 1/1, già thêm tuổi
V(0, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const s = 1 + .03 * Math.sin(f * .3);
  big('SÁNG 1/1', 540, 330, s, 190, '#fff6e6', -.03);
  big('GIÀ THÊM TUỔI', 540, 520, s, 112, '#c23b3f', .02);
  ZCAL(780, 900, pop(f, 4, 10), 'THÁNG 1', '1', .06);
  TI(300, 1330, .85, { expr: f < 30 ? 'flat' : 'shock', arms: f < 30 ? 'hang' : 'up', f });
  ZNUM(300, 760, pop(f, 28, 10), '+1', '#ffe45e', 120, -.08);
});
// 2. sinh nhật còn xa
V(60, f => {
  ZROOM('#ffe9c4', '#d9b27a', 1300);
  G(540, 410, K(f, 60, 4), 'SINH NHẬT CÒN XA', '#fff6e6', 72);
  const x = lerp(250, 860, prog(f, 60, 100)); ZCAKE(x, 1040, .7 + .1 * prog(f, 60, 100), f);
  for (let i = 0; i < 5; i++) ell(380 + i * 90, 1050 + Math.sin(f * .2 + i) * 4, 12, 12, '#fff6e6', 0);
  TI(240, 1330, .8, { expr: 'smug', arms: 'shrug', f });
  ZTAG(540, 700, pop(f, 76), 'CÒN RẤT XA', '#ffe45e');
});
// 3. không phải ai cũng vậy, cả nước làm thế
V(113, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  G(540, 410, K(f, 113, 4), f < 156 ? 'KHÔNG PHẢI AI CŨNG VẬY' : 'HÀN QUỐC', '#fff6e6', f < 156 ? 62 : 80);
  const q = pop(f, 189); 
  for (let i = 0; i < 4; i++) { const k = i % 2 ? NA : TI; k(170 + i * 250, 1330, .62, { expr: q > 0 ? 'happy' : 'flat', arms: q > 0 ? 'up' : 'hang', f: f + i * 7 }); if (q > 0) ZNUM(170 + i * 250, 820 + Math.sin(f * .2 + i) * 8, pop(f, 192 + i * 5, 8), '+1', '#ffe45e', 70); }
  const t = pop(f, 189); if (t > 0) ZTAG(540, 600, t, 'CẢ NƯỚC LÀM THẾ', '#ffe45e', 60);
});
// 4. tuổi truyền thống: sinh ra đã 1 tuổi
V(241, f => {
  ZROOM('#ffe9d4', '#e0b890', 1300);
  G(540, 410, K(f, 241, 4), 'TUỔI TRUYỀN THỐNG', '#fff6e6', 66);
  const b = pop(f, 285, 12);
  ZBABY(540, 1200, 1.7 * Math.max(.0, b), f, { cry: f > 297 });
  const q = pop(f, 300, 10); if (q > 0) ZNUM(540, 760, q, '1', '#ffe45e', 190, .05);
  if (q > 0) big('TUỔI', 540, 960, q, 100, '#c23b3f', -.03);
});
// 5. mỗi 1/1 cộng thêm
V(359, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  G(540, 410, K(f, 359, 4), 'MỖI NGÀY 1/1', '#fff6e6', 76);
  ZCAL(540, 800, pop(f, 365), 'THÁNG 1', '1', -.04);
  const q = pop(f, 409);
  TI(250, 1330, .8, { expr: q > 0 ? 'shock' : 'flat', arms: q > 0 ? 'up' : 'hang', f }); NA(830, 1330, .8, { expr: q > 0 ? 'shock' : 'flat', arms: q > 0 ? 'up' : 'hang', f });
  if (q > 0) { ZNUM(250, 1020, q, '+1', '#ffe45e', 90); ZNUM(830, 1020, pop(f, 416), '+1', '#ffe45e', 90); }
});
// 6. bất kể sinh nhật
V(451, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  G(540, 410, K(f, 451, 4), 'BẤT KỂ SINH NHẬT', '#fff6e6', 70);
  ZCAKE(270, 1000, 1.05, f); cross(f, 466, 270, 860, 190);
  ZCAL(790, 860, pop(f, 458), 'THÁNG 1', '1', .05);
  ZNUM(790, 1230, pop(f, 476), '+1', '#ffe45e', 90);
});
// 7. bé sinh 31/12, sáng hôm sau 2 tuổi
V(508, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  G(540, 410, K(f, 508, 4), f < 573 ? 'SINH NGÀY 31/12' : 'SÁNG HÔM SAU', '#fff6e6', 70);
  ZCAL(290, 700, pop(f, 512) * .7, 'THÁNG 12', '31', -.05); ZCAL(790, 700, pop(f, 573) * .7, 'THÁNG 1', '1', .05);
  const a = prog(f, 575, 590); if (a > 0) poly([[470, 670], [560, 670], [560, 640], [620, 700], [560, 760], [560, 730], [470, 730]], '#ffe45e', 8);
  ZBABY(540, 1330, 1.0, f, { sh: f > 573 && f < 590 });
  ZNUM(540, 960, pop(f, f < 573 ? 524 : 573), f < 573 ? '1' : '2', f < 573 ? '#ffe45e' : '#ff9f6b', 110);
  big('TUỔI', 760, 970, 1, 76, '#fff6e6', -.03);
});
// 8. Al Jazeera mô tả
V(623, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  G(540, 410, K(f, 623, 4), 'CÁCH TÍNH TRONG BÀI BÁO', '#fff6e6', 56);
  ZNEWS(560, 840, 1.15 * pop(f, 628), -.04);
  TI(180, 1330, .75, { expr: 'smug', arms: 'point', f });
  ZTAG(540, 1210, pop(f, 640), 'AL JAZEERA', '#ffe45e', 60);
  ZSRC(f, 623, 702, 'Nguồn: Al Jazeera');
});
// 9. cách thứ hai: pha trộn, sinh ra là 0
V(702, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  G(540, 410, K(f, 702, 4), f < 751 ? 'CÁCH THỨ HAI' : 'KIỂU PHA TRỘN', '#fff6e6', 72);
  ZBABY(380, 1310, 1.55 * pop(f, 778, 12), f);
  const n = f < 853 ? '0' : '1';
  if (f >= 780) ZNUM(380, 690, pop(f, f < 853 ? 784 : 853), n, f < 853 ? '#9fd0f5' : '#ffe45e', 130);
  if (f >= 784) big('TUỔI', 380, 830, 1, 76, '#fff6e6', -.03);
  ZCAL(800, 760, pop(f, 825) * .85, 'THÁNG 1', '1', .06);
  const a = prog(f, 853, 870); if (a > 0) ZNUM(800, 1100, pop(f, 856), '+1', '#ffe45e', 90);
});
// 10. ví dụ: sinh tháng 8 năm 2003
V(897, f => {
  ZROOM('#ffe9d4', '#e0b890', 1300);
  G(540, 410, K(f, 897, 4), 'VÍ DỤ TRONG BÀI', '#fff6e6', 70);
  NA(280, 1330, .85, { expr: 'happy', arms: 'hold', f });
  const p = pop(f, 930); at(780, 840, p, () => { box(-250, -300, 500, 600, 30, '#fff6e6', 12); box(-250, -300, 500, 130, 30, '#c23b3f', 12); box(-250, -240, 500, 70, 0, '#c23b3f', 0); words('THÁNG 8', 0, -230, 84, '#fff6e6', 10); words('2003', 0, 40, 190, INK, 14); }, .04);
  ZCAKE(780, 1330, .6 * pop(f, 963), f);
});
// 11. bảng ba cách tính
V(1018, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  G(540, 410, K(f, 1018, 4), 'CÙNG MỘT NGƯỜI', '#fff6e6', 76);
  const rows = [['QUỐC TẾ', '19', 1018, '#cfeaff'], ['PHA TRỘN', '20', 1091, '#ffe9a8'], ['TRUYỀN THỐNG', '21', 1158, '#ffd1a8']];
  rows.forEach(([l, n, a, c], i) => { const p = pop(f, a, 10); if (p > 0) at(540, 620 + i * 200, p, () => { box(-480, -90, 960, 180, 30, c, 11); words(l, -240, 6, l.length > 8 ? 62 : 74, INK, 10); words(n, 330, 8, 170, '#c23b3f', 14); }); });
  NA(110, 1410, .45, { expr: 'shock', arms: 'cheek', f });
});
// 12. ba con số
V(1225, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  big('3 CON SỐ', 540, 380, pop(f, 1246, 12) || 1, 190, '#ffe45e', -.03);
  NA(540, 1330, .85, { expr: 'shock', arms: 'flail', f });
  [['19', '#cfeaff'], ['20', '#ffe9a8'], ['21', '#ffd1a8']].forEach(([n, c], i) => { const an = f * .05 + i * TAU / 3; ZNUM(540 + Math.cos(an) * 280, 690 + Math.sin(an) * 40, pop(f, 1225 + i * 5), n, c, 100); });
});
// 13. 28/6/2023 đạo luật
V(1284, f => {
  sunburst(f, '#6fa8e8', '#8fbcf0');
  G(540, 410, K(f, 1284, 4), 'NGÀY CÓ HIỆU LỰC', '#fff6e6', 66);
  ZCAL(540, 860, pop(f, 1288) * 1.35, 'THÁNG 6', '28', -.03);
  ZTAG(540, 1250, pop(f, 1317), '2023', '#ffe45e', 90);
});
// 14. thông qua tháng 12 năm trước, có hiệu lực
V(1361, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  G(540, 410, K(f, 1361, 4), 'ĐÃ THÔNG QUA THÁNG 12', '#fff6e6', 60);
  ZDOC(540, 840, 1.5 * pop(f, 1366), 'ĐẠO LUẬT', -.03);
  ZSTAMP(560, 960, pop(f, 1417, 8) * 1.2, 'CÓ HIỆU LỰC');
});
// 15. giấy tờ dùng tuổi quốc tế
V(1490, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  G(540, 410, K(f, 1490, 4), 'GIẤY TỜ HÀNH CHÍNH', '#fff6e6', 70);
  ZDOC(300, 860, 1.05 * pop(f, 1494), 'HÀNH CHÍNH', -.06); ZDOC(780, 880, 1.05 * pop(f, 1509), 'DÂN SỰ', .06);
  ZSTAMP(540, 800, pop(f, 1537, 8) * 1.1, 'TUỔI QUỐC TẾ', '#3f74b5', -.12);
  ZTAG(540, 1210, pop(f, 1583), 'NGÀY SINH THẬT', '#ffe45e', 62);
});
// 16. tác động thực tế hạn chế
V(1623, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  G(540, 410, K(f, 1623, 4), 'TÁC ĐỘNG HẠN CHẾ', '#fff6e6', 70);
  at(540, 900, pop(f, 1630), () => {
    ctx.beginPath(); ctx.arc(0, 0, 300, Math.PI, TAU); ctx.lineWidth = 60; ctx.strokeStyle = '#d9cfe8'; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 300, Math.PI, Math.PI * 1.22); ctx.lineWidth = 60; ctx.strokeStyle = '#ff9f6b'; ctx.stroke();
    const an = Math.PI * 1.12 + Math.sin(f * .15) * .03; limb([[0, 0], [Math.cos(an) * 250, Math.sin(an) * 250]], INK, 18); ell(0, 0, 28, 28, INK, 0);
  });
  TI(540, 1330, .8, { expr: 'smug', arms: 'shrug', f });
});
// 17. đã tính theo ngày sinh thật
const ZGR = (f, a0, labels, kinds, times, col) => labels.forEach((l, i) => ZTILE(290 + (i % 2) * 500, 700 + Math.floor(i / 2) * 340, pop(f, times[i], 8), l, kinds[i], f, col));
V(1709, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  G(540, 410, K(f, 1709, 4), 'VỐN ĐÃ TÍNH CHUẨN', '#fff6e6', 66);
  ZGR(f, 1709, ['HỘ CHIẾU', 'HÌNH SỰ', 'LƯƠNG HƯU', 'Y TẾ'], ['pass', 'scale', 'coin', 'plus'], [1709, 1722, 1782, 1812], '#fff6e6');
  const q = pop(f, 1826); if (q > 0) { ZTAG(540, 1300, q, 'NGÀY SINH THẬT', '#ffe45e', 62); for (const [x, y] of [[470, 560], [970, 560], [470, 900], [970, 900]]) ZCHECK(x, y, q * .8); }
});
// 18. vẫn giữ pha trộn
V(1889, f => {
  ZROOM('#ffe9d4', '#e0b890', 1300);
  G(540, 410, K(f, 1889, 4), f < 1991 ? 'KHI ĐÓ VẪN GIỮ' : 'CÁCH PHA TRỘN', '#fff6e6', 70);
  ZGR(f, 1889, ['VÀO HỌC', 'QUÂN SỰ', 'UỐNG RƯỢU', 'HÚT THUỐC'], ['book', 'star', 'glass', 'smoke'], [1889, 1918, 1949, 1975], '#fff6e6');
  const q = pop(f, 1991); if (q > 0) ZTAG(540, 1300, q, 'VẪN PHA TRỘN', '#ffe45e', 62);
});
// 19. cùng khóa, không kính ngữ
V(2059, f => {
  ZROOM('#e8f0d8', '#b8a878', 1300);
  box(80, 480, 920, 300, 14, '#2f5a46', 12); limb([[140, 560], [520, 560]], 'rgba(255,255,255,.6)', 8); limb([[140, 640], [400, 640]], 'rgba(255,255,255,.6)', 8);
  G(540, 410, K(f, 2059, 4), f < 2113 ? 'CÙNG KHÓA HỌC' : 'CÙNG TUỔI', '#fff6e6', 70);
  TI(280, 1330, .8, { expr: 'happy', arms: 'wave', f }); NA(800, 1330, .8, { expr: 'happy', arms: 'wave', f });
  ZDESK(280, 1330); ZDESK(800, 1330);
  const q = pop(f, 2179); if (q > 0) { ZTAG(540, 940, q, 'KÍNH NGỮ', '#fff6e6', 80); cross(f, 2190, 540, 940, 150); }
});
// 20. tuổi ảnh hưởng xưng hô, thứ bậc
V(2249, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  G(540, 410, K(f, 2249, 4), 'Ở HÀN QUỐC', '#fff6e6', 80);
  poly([[60, 1300], [60, 1230], [380, 1230], [380, 1300]], '#c9b08a', 9); poly([[380, 1300], [380, 1090], [700, 1090], [700, 1300]], '#b89a6a', 9); box(700, 950, 340, 350, 0, '#a88a5a', 9);
  NA(210, 1230, .5, { expr: 'flat', arms: 'hang', f }); TI(880, 950, .5, { expr: 'smug', arms: 'hips', f });
  ZTAG(300, 760, pop(f, 2277), 'XƯNG HÔ', '#ffe45e', 62); ZTAG(560, 900, pop(f, 2302), 'THỨ BẬC', '#9fd0f5', 62);
});
// 21. đừng hiểu là bỏ hẳn
V(2351, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  G(540, 410, K(f, 2351, 4), 'ĐỪNG HIỂU LÀ BỎ HẲN', '#fde3e3', 60);
  ZBIN(540, 1100, 1.3); ZTAG(540, 560 + Math.sin(f * .15) * 10, pop(f, 2381), 'TUỔI HÀN', '#ffe45e', 90);
  ZNO(540, 1060, pop(f, 2395, 8), 230);
});
// 22. trong giấy tờ chính thức
V(2435, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  G(540, 410, K(f, 2435, 4), 'GIẤY TỜ CHÍNH THỨC', '#fff6e6', 66);
  ZDOC(540, 860, 1.5 * pop(f, 2440), 'CHÍNH THỨC', -.03);
  ZSTAMP(540, 960, pop(f, 2489, 8) * 1.1, 'TUỔI QUỐC TẾ', '#3f74b5', -.1); ZCHECK(860, 640, pop(f, 2520));
});
// 23. đời sống mỗi người một thói quen
V(2542, f => {
  ZROOM('#ffe9d4', '#e0b890', 1300);
  G(540, 410, K(f, 2542, 4), 'CÒN ĐỜI SỐNG', '#fff6e6', 80);
  TI(270, 1330, .85, { expr: 'happy', arms: 'think', f }); NA(810, 1330, .85, { expr: 'smug', arms: 'shrug', f });
  at(270, 710, pop(f, 2560), () => ZCAL(0, 0, .4, 'THÁNG 1', '1')); at(810, 710, pop(f, 2575), () => { ZCAKE(0, 90, .4, f); });
  ZTAG(540, 540, pop(f, 2593), 'MỖI NGƯỜI MỘT KIỂU', '#ffe45e', 60);
});
// 24. kết: bạn chọn gì
V(2611, f => {
  sunburst(f, '#6fa8e8', '#8fbcf0');
  big('BẠN CHỌN?', 540, 340, K(f, 2611, 3), 140, '#fff6e6', -.03);
  ZCAKE(260, 820, pop(f, 2650) * .9, f); ZTAG(230, 1010, pop(f, 2655), 'SINH NHẬT', '#ffe45e', 56);
  ZCAL(810, 800, pop(f, 2690) * .8, 'THÁNG 1', '1', .05); ZTAG(850, 1010, pop(f, 2694), 'MÙNG 1', '#ffb347', 56);
  TI(540, 1330, .7, { expr: 'smug', arms: 'think', f });
  at(540, 640 + Math.sin(f * .15) * 10, pop(f, 2720), () => words('?', 0, 0, 200, '#fff6e6', 24), .06);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [573, 1284, 2611]);
