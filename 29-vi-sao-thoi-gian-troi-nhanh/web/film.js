const SKN = '#f6c9a0';
const arrowTo = (x1, y1, x2, y2, col = '#e8484c', w = 22) => {
  limb([[x1, y1], [x2, y2]], col, w);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 70;
  poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6);
};
const CO = ['#f6b04a', '#f9c66a'], CG = ['#4c9a72', '#5aab80'], CB = ['#6fb0d8', '#82c0e4'], CP = ['#7d6bb0', '#8f7fc0'], CR = ['#e8484c', '#f06a6e'];
const sc = (a, b, c, fn) => [a, f => { const cam = zoom(f, a, b, 1.0, 1.05, 540, 900); sunburst(f, c[0], c[1]); view(cam, 1, () => fn(f, a)); }];
const tag = (x, y, s, t, col = '#fff6e6', size = 64, w = 520) => at(x, y, s, () => { box(-w / 2, -50, w, 100, 20, col, 8); big(t, 0, 4, 1, size, INK); });
const ring = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const head = (x, y, s, col = INK, hl = 0) => at(x, y, s, () => {
  if (hl) { ctx.globalAlpha = .55; ell(0, 0, 78, 82, '#ffe45e', 0); ctx.globalAlpha = 1; }
  ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, SKN, 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4);
});
const bar = (x, y, w, h, p, col = '#e8484c') => { box(x - w / 2, y - h / 2, w, h, h / 2, '#fff6e6', 8); if (p > .02) box(x - w / 2 + 4, y - h / 2 + 4, (w - 8) * Math.min(1, p), h - 8, (h - 8) / 2, col, 0); };
const check = (x, y, s, ok = 1) => big(ok ? '✔' : '✖', x, y, s, 150, ok ? '#fff0c9' : '#e8484c');
const cake = (x, y, s) => at(x, y, s, () => { box(-70, -10, 140, 80, 14, '#f4a6b8', 8); box(-70, -10, 140, 26, 10, '#fff6e6', 6); for (const i of [-40, 0, 40]) { box(i - 5, -50, 10, 40, 3, '#6fb0d8', 4); ell(i, -62, 8, 12, '#ffb020', 3); } });
const crowdPos = (i, cx, cy, gap = 120, cols = 6) => [cx + ((i % cols) - (cols - 1) / 2) * gap, cy + Math.floor(i / cols) * gap];
const HAIR = ['#2f2430', '#7a4a2a', '#a8663c', '#2f2430', '#5a3a22', '#2f2430'];
const crowd = (n, cx, cy, s = 1, gap = 120, cols = 6, hl = []) => { for (let i = 0; i < n; i++) { const [x, y] = crowdPos(i, cx, cy, gap, cols); head(x, y, s, HAIR[i % 6], hl.includes(i)); } };
const pairs = n => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) L.push([i, j]); return L; };

// Video 29: why time feels faster as we grow up. Frames locked to work/phrases.json (5240 frames).
const clockFace = (x, y, s, ang, fast = 1) => at(x, y, s, () => { ell(0, 0, 150, 150, '#fff6e6', 10); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; limb([[Math.cos(a) * 120, Math.sin(a) * 120], [Math.cos(a) * 138, Math.sin(a) * 138]], INK, 6); } limb([[0, 0], [Math.cos(ang) * 100, Math.sin(ang) * 100]], INK, 10); limb([[0, 0], [Math.cos(ang / 12) * 66, Math.sin(ang / 12) * 66]], '#e8484c', 12); });
const sun = (x, y, s, f) => at(x, y, s, () => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + f * .01; limb([[Math.cos(a) * 90, Math.sin(a) * 90], [Math.cos(a) * 130, Math.sin(a) * 130]], '#ffb020', 12); } ell(0, 0, 70, 70, '#ffe45e', 9); });
const lifeBar = (x, y, w, unit, label, col) => { box(x - w / 2, y - 45, w, 90, 22, '#fff6e6', 8); box(x - w / 2 + 4, y - 41, Math.max(18, (w - 8) * unit), 82, 18, col, 0); big(label, x, y + 100, 1, 54, '#fff0c9'); };
const dots = (x, y, n, cols, col, gap = 34) => { for (let i = 0; i < n; i++) ell(x + (i % cols) * gap, y + Math.floor(i / cols) * gap, 11, 11, col, 3); };
film([
  sc(0, 268, CO, (f) => { sign(540, 260, pop(f, 4), f < 136 ? ['HỒI NHỎ,', 'MỘT MÙA HÈ'] : ['DÀI NHƯ VÔ TẬN'], 90); sun(540, 760, 2.2 * pop(f, 8), f); TI(540, 1330, .9, { expr: 'happy', arms: 'wave', f }); if (f >= 136) { for (let i = 0; i < 12; i++) { const p = (f - 136 + i * 7) % 76; box(60 + i * 85, 1060 - p * 2, 60, 80, 8, '#fff6e6', 5); } big('MỘT NĂM... VÈO!', 540, 1200, pop(f, 140), 80, '#e8484c', -.03); } }),
  sc(268, 582, CB, (f) => { sign(540, 260, pop(f, 272), f < 369 ? ['THỜI GIAN CHẠY', 'NHANH HƠN THẬT?'] : f < 461 ? ['ĐỒNG HỒ VẪN NHƯ CŨ'] : ['CẢM GIÁC THAY ĐỔI'], 80); clockFace(540, 850, 2.2, f * .06); big('?', 880, 560, pop(f, 275), 200, '#ffe45e', Math.sin(f * .2) * .08); }),
  sc(582, 838, CG, (f) => { sign(540, 250, pop(f, 586), f < 635 ? ['THỬ MỘT VIỆC'] : f < 753 ? ['NHẮM MẮT, ĐẾM THẦM', '15 GIÂY'] : ['MÌNH SẼ BÁO'], f < 635 ? 100 : 80); TI(540, 1380, 1.3, { expr: f < 635 ? 'smug' : 'flat', arms: f < 635 ? 'point' : 'hang', f }); if (f >= 635) { box(412, 858, 76, 18, 6, INK, 0); box(562, 858, 76, 18, 6, INK, 0); } if (f >= 827) big('BẮT ĐẦU!', 540, 640, pop(f, 829), 150, '#ffe45e', -.03); }),
  sc(838, 1329, CP, (f) => { sign(540, 250, pop(f, 842), ['ĐẾM THẦM 15 GIÂY...'], 84); ring(f, 850, 1325, 540, 740, 210); big('15', 540, 750, 1, 260, '#fff0c9'); TI(540, 1400, .9, { expr: 'flat', arms: 'hang', f }); }),
  sc(1329, 1510, CO, (f) => { sign(540, 260, pop(f, 1333), f < 1396 ? ['ĐỦ 15 GIÂY RỒI!'] : ['NHANH HAY CHẬM', 'HƠN MÌNH?'], f < 1396 ? 100 : 84); clockFace(540, 880, 2.0, f * .3); big('?', 800, 560, pop(f, 1400), 220, '#e8484c', .06); }),
  sc(1510, 1819, CB, (f) => { sign(540, 250, pop(f, 1514), ['CẢM NHẬN THỜI GIAN', 'KHÔNG CHÍNH XÁC', 'NHƯ ĐỒNG HỒ'], 72); clockFace(300, 900, 1.4, 1); at(780, 900, 1.4, () => { ell(0, 0, 150, 150, '#fff6e6', 10); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; limb([[Math.cos(a) * 120, Math.sin(a) * 120], [Math.cos(a) * 138, Math.sin(a) * 138]], INK, 6); } limb([[0, 0], [Math.cos(f * .1) * 100, Math.sin(f * .1) * 100]], INK, 10); }); big('≠', 540, 900, pop(f, 1560), 220, '#e8484c'); }),
  sc(1819, 1991, CR, (f) => { sign(540, 280, pop(f, 1823), ['CHỈ LÀ GIẢ THUYẾT', 'CHƯA CHẮC CHẮN'], 84); big('?', 540, 850, pop(f, 1830), 420, '#ffe45e', Math.sin(f * .2) * .06); tag(540, 1250, pop(f, 1893), 'GIẢ THUYẾT', '#fff6e6', 56, 520); }),
  sc(1991, 2585, CG, (f) => { sign(540, 250, pop(f, 1995), f < 2082 ? ['GIẢ THUYẾT 1:', 'TỈ LỆ'] : ['MỘT NĂM SO VỚI CẢ ĐỜI'], f < 2082 ? 90 : 70);
    if (f >= 2082) { lifeBar(540, 640, 760, .1, '10 TUỔI: 1 / 10 CUỘC ĐỜI', '#e8484c'); } if (f >= 2247) { lifeBar(540, 1000, 760, .02, '50 TUỔI: 1 / 50 CUỘC ĐỜI', '#e8484c'); } if (f >= 2405) big('NGẮN HƠN → THẤY NHANH', 540, 1280, pop(f, 2407), 66, '#fff0c9', -.03); }),
  sc(2585, 3439, CP, (f) => { sign(540, 250, pop(f, 2589), f < 2681 ? ['GIẢ THUYẾT 2:', 'KÝ ỨC'] : f < 3216 ? ['HỒI NHỎ: NHIỀU', 'ĐIỀU LẦN ĐẦU'] : ['LỚN LÊN: NGÀY NÀO', 'CŨNG GIỐNG NHAU'], f < 2681 ? 90 : 72);
    if (f < 3216) { const L = [['🚲', 2805], ['🏫', 2857], ['🍜', 2908]]; L.forEach(([e, t0], i) => { if (f >= t0) { big(e, 250 + i * 290, 760, pop(f, t0), 170, '#fff'); big('LẦN ĐẦU', 250 + i * 290, 940, pop(f, t0 + 4), 46, '#ffe45e'); } }); if (f >= 2990) { dots(160, 1050, 60, 10, '#ffe45e', 80); } }
    else { for (let i = 0; i < 5; i++) { big(i % 2 ? '🏠' : '🏢', 160 + i * 190, 800, 1, 110, '#fff'); big('→', 160 + i * 190 + 95, 800, 1, 50, '#fff0c9'); } big('ĐI LÀM, VỀ NHÀ, LẶP LẠI', 540, 1010, pop(f, 3320), 58, '#fff0c9', -.03); dots(300, 1130, 6, 6, '#ffe45e', 80); } }),
  sc(3439, 3653, CO, (f) => { sign(540, 250, pop(f, 3443), ['ÍT KÝ ỨC MỚI'], 100); dots(140, 640, 60, 10, '#fff6e6', 86); const k = Math.floor((1 - smooth(prog(f, 3470, 3590))) * 60); ctx.globalAlpha = 1; for (let i = 0; i < 60; i++) if (i >= k) { ell(140 + (i % 10) * 86, 640 + Math.floor(i / 10) * 86, 12, 12, '#f6b04a', 3); } big('CẢ NĂM = VÀI KHOẢNH KHẮC', 540, 1230, pop(f, 3523), 62, '#7a4a2a', -.03); }),
  sc(3653, 4121, CB, (f) => { sign(540, 250, pop(f, 3657), f < 3758 ? ['GIẢ THUYẾT 3:', 'SỰ CHÚ Ý'] : f < 3921 ? ['BẬN RỘN: THỜI GIAN', 'TRÔI VÈO'] : ['CHỜ ĐỢI: 1 PHÚT', 'DÀI NHƯ 10 PHÚT'], f < 3758 ? 90 : 72);
    if (f < 3921) { clockFace(540, 860, 1.5, f * .02); for (let i = 0; i < 3; i++) big('📋', 220 + i * 320, 1200 + Math.sin(f * .15 + i) * 20, 1, 120, '#fff'); } else { clockFace(540, 860, 2.2, 1.2); TI(540, 1380, .9, { expr: 'strain', arms: 'hang', f }); } }),
  sc(4121, 4506, CP, (f) => { sign(540, 250, pop(f, 4125), f < 4239 ? ['CÒN CÓ GIẢ THUYẾT:'] : ['CƠ THỂ XỬ LÝ CHẬM DẦN'], 72); TI(300, 1130, 1.3, { expr: 'happy', arms: 'hang', f }); at(780, 1130, 1, () => { head(0, -120, 2.2, '#c9c9c9'); ell(0, 80, 130, 160, '#a8997a', 8); }); big('→', 540, 1130, 1, 100, '#fff0c9'); if (f >= 4403) tag(540, 1300, pop(f, 4405), 'CÒN NHIỀU TRANH CÃI', '#ffb5b5', 50, 640); }),
  sc(4506, 4604, CR, (f) => { sign(540, 300, pop(f, 4510), ['VẬY LÀM GÌ', 'ĐƯỢC KHÔNG?'], 100); big('?', 540, 950, pop(f, 4520), 420, '#ffe45e', Math.sin(f * .2) * .06); }),
  sc(4604, 5127, CG, (f) => { sign(540, 250, pop(f, 4608), f < 4746 ? ['NẾU GIẢ THUYẾT KÝ ỨC ĐÚNG', 'HÃY LÀM ĐIỀU MỚI'] : ['THỬ ĐIỀU MỚI MẺ'], f < 4746 ? 60 : 84);
    const L = [['🛣️', 'CON ĐƯỜNG KHÁC', 4746], ['🍲', 'MÓN LẠ', 4800], ['🗺️', 'NƠI CHƯA ĐẾN', 4852]]; L.forEach(([e, t, t0], i) => { if (f >= t0) { big(e, 200, 520 + i * 270, pop(f, t0), 170, '#fff'); tag(660, 520 + i * 270, pop(f, t0 + 4), t, '#fff6e6', 50, 600); } }); if (f >= 4935) big('NĂM DÀI HƠN MỘT CHÚT?', 540, 1300, pop(f, 4937), 62, '#ffe45e', -.03); }),
  sc(5127, 5240, CO, (f) => { big('MÌNH KHÔNG', 540, 560, pop(f, 5129), 130, '#fff0c9', -.03); big('DÁM HỨA CHẮC', 540, 740, pop(f, 5140), 120, '#fff0c9', .03); big('NHƯNG THỬ', 540, 980, pop(f, 5183), 140, '#ffe45e', -.03); big('CŨNG CHẲNG MẤT GÌ', 540, 1150, pop(f, 5200), 90, '#e8484c', .02); }),
], [268, 582, 838, 1329, 1819, 1991, 2585, 4604]);
