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

// Video 26: Barnum / Forer effect. Frames locked to work/phrases.json (5345 frames).
const sheetP = (x, y, s, lines, col = '#fff6e6', rot = 0) => at(x, y, s, () => { box(-190, -250, 380, 500, 18, col, 8); lines.forEach((t, i) => { limb([[-140, -190 + i * 62], [t === 1 ? 60 : 140, -190 + i * 62]], '#a8997a', 8); }); }, rot);
const star5 = (x, y, s, on) => at(x, y, s, () => { const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 26 : 56, a = -Math.PI / 2 + i * Math.PI / 5; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(pts, on ? '#ffe45e' : '#fff6e6', 7); });
const noteT = (x, y, s, t, col = '#fff6e6', size = 46, w = 560) => tag(x, y, s, t, col, size, w);
const LINES = [[176, 'CẦN NGƯỜI KHÁC YÊU MẾN'], [365, 'HAY TỰ CHÊ MÌNH'], [512, 'ĐIỀM TĨNH NGOÀI, LO TRONG'], [686, 'TỰ HỎI: QUYẾT ĐỊNH ĐÚNG CHƯA?']];
film([
  sc(0, 176, CP, (f) => { sign(540, 260, pop(f, 4), ['ĐỌC THỬ MỘT ĐOẠN', 'TÍNH CÁCH'], 84); sheetP(540, 880, 1.5 * pop(f, 12), [0, 0, 0, 0, 0]); big('✨', 540, 880, 1, 170, '#ffe45e'); }),
  sc(176, 816, CP, (f) => { sign(540, 250, pop(f, 180), ['BẠN XEM CÓ ĐÚNG KHÔNG'], 58); sheetP(540, 820, 1.4, [0, 0, 0, 0, 0]);
    LINES.forEach(([t0, txt], i) => { if (f >= t0) noteT(540, 560 + i * 150, pop(f, t0 + 2), txt, '#fff6e6', 46, 800); }); }),
  sc(816, 928, CG, (f) => { sign(540, 250, pop(f, 820), ['NGHE THẾ NÀO?'], 100); big('ĐÚNG', 540, 520, pop(f, 859, 6), 220, '#ffe45e', -.04); big('QUÁ ĐÚNG?', 540, 740, pop(f, 862, 6), 150, '#fff0c9', .03); TI(540, 1380, 1, { expr: 'happy', arms: 'cheek', f }); }),
  sc(928, 1062, CB, (f) => { sign(540, 250, pop(f, 932), ['NGHĨ MỘT CHÚT'], 100); ring(f, 940, 1060, 540, 640, 190); big('?', 540, 650, 1, 240, '#fff0c9', Math.sin(f * .2) * .06); TI(540, 1450, 1, { expr: 'think', arms: 'think', f }); }),
  sc(1062, 1256, CR, (f) => { sign(540, 250, pop(f, 1066), ['MÌNH NÓI THẬT:'], 100); sheetP(540, 780, 1.2, [0, 0, 0, 0]);
    if (f >= 1111) { for (let i = 0; i < 5; i++) { const x = 130 + i * 205; head(x, 1180, 1.0, HAIR[i]); sheetP(x, 1020, .32 * pop(f, 1115 + i * 6), [0, 0, 0], '#fff6e6', (i - 2) * .06); } big('VIẾT CHO MỌI NGƯỜI', 540, 1330, pop(f, 1150), 70, '#fff0c9', -.03); } }),
  sc(1256, 1667, CO, (f) => { sign(540, 250, pop(f, 1260), f < 1326 ? ['NĂM 1948'] : f < 1510 ? ['BERTRAM FORER', 'BÀI TRẮC NGHIỆM'] : ['"KẾT QUẢ RIÊNG"'], f < 1326 ? 110 : 80);
    big('1948', 540, 640, pop(f, 1262, 6), 200, '#e8484c', -.04); for (let i = 0; i < 6; i++) { const [x, y] = crowdPos(i, 540, 960, 200, 3); head(x, y, 1.1, HAIR[i]); if (f >= 1510 + i * 10) sheetP(x, y + 100, .22 * pop(f, 1510 + i * 10), [0, 0, 0], '#fff6e6'); } }),
  sc(1667, 1809, CR, (f) => { sign(540, 250, pop(f, 1670), ['AI CŨNG NHẬN', 'CÙNG MỘT ĐOẠN'], 90); for (let i = 0; i < 5; i++) { head(130 + i * 205, 960, 1.1, HAIR[i]); sheetP(130 + i * 205, 1140, .3, [0, 0, 0, 0], '#fff6e6'); } big('GIỐNG HỆT', 540, 640, pop(f, 1700, 6), 160, '#ffe45e', -.03); }),
  sc(1809, 1982, CG, (f) => { sign(540, 250, pop(f, 1813), ['ĐỘ CHÍNH XÁC TRUNG BÌNH'], 70); for (let i = 0; i < 5; i++) star5(190 + i * 175, 760, 1.4 * pop(f, 1850 + i * 6), i < 4); big('≈ 4 / 5', 540, 1050, pop(f, 1900, 6), 200, '#fff0c9', -.03); }),
  sc(1982, 2163, CP, (f) => { sign(540, 250, pop(f, 1986), ['HIỆU ỨNG FORER', 'HAY BARNUM'], 90); big('FORER', 540, 760, pop(f, 1990, 6), 200, '#ffe45e', -.04); big('BARNUM', 540, 980, pop(f, 2078, 6), 170, '#fff0c9', .03); }),
  sc(2163, 2292, CB, (f) => { sign(540, 300, pop(f, 2167), ['VÌ SAO', 'NÓ HIỆU QUẢ?'], 100); big('?', 540, 900, pop(f, 2230), 420, '#ffe45e', Math.sin(f * .2) * .06); }),
  sc(2292, 2509, CO, (f) => { sign(540, 250, pop(f, 2296), ['1. CÂU NÀO CŨNG MƠ HỒ'], 62); at(540, 820, 2, () => { for (let i = 0; i < 5; i++) ell(Math.cos(i * 1.3) * 70, Math.sin(i * 1.7) * 50, 90, 60, ['#fff6e6', '#cfeaff', '#f4a6b8', '#e8f6c9', '#ffe9a8'][i], 6); }); ctx.globalAlpha = .85; big('...', 540, 820, 1, 200, INK); ctx.globalAlpha = 1; big('AI CŨNG THẤY HỢP', 540, 1200, pop(f, 2396), 70, '#fff0c9', -.03); }),
  sc(2509, 2743, CP, (f) => { sign(540, 250, pop(f, 2513), ['2. CÓ HAI MẶT'], 100); at(300, 820, 1.5, () => { box(-150, -90, 300, 180, 20, '#9fe8b0', 8); big('ĐÔI KHI', 0, 4, 1, 62, INK); }); at(780, 820, 1.5, () => { box(-150, -90, 300, 180, 20, '#ffb5b5', 8); big('NHƯNG', 0, 4, 1, 62, INK); }); big('+', 540, 820, 1, 150, '#fff0c9'); big('ĐÚNG CẢ HAI', 540, 1150, pop(f, 2660), 90, '#ffe45e', -.03); }),
  sc(2743, 2956, CG, (f) => { sign(540, 250, pop(f, 2747), ['3. KHEN NHIỀU HƠN CHÊ'], 76); for (let i = 0; i < 5; i++) big('♥', 160 + i * 190, 780 - Math.abs(Math.sin(f * .15 + i)) * 40, pop(f, 2760 + i * 8), 150, '#ffe45e'); big('DỄ NGHE', 540, 1100, pop(f, 2782), 130, '#fff0c9', -.03); }),
  sc(2956, 3173, CR, (f) => { sign(540, 250, pop(f, 2960), ['4. TÌM CHỖ KHỚP'], 100); at(540, 820, 1.8, () => { ell(0, 0, 100, 100, '#cfeaff', 10); limb([[70, 70], [150, 150]], INK, 24); }); big('✔', 300, 1180, pop(f, 3000), 150, '#9fe8b0'); big('✖', 780, 1180, pop(f, 3056), 150, '#fff0c9'); tag(300, 1300, 1, 'NHỚ', '#9fe8b0', 64, 300); tag(780, 1300, 1, 'QUÊN', '#ffb5b5', 64, 300); }),
  sc(3173, 3323, CB, (f) => { sign(540, 260, pop(f, 3177), ['ĐỌC TỬ VI CHO VUI', 'RẤT BÌNH THƯỜNG'], 84); TI(300, 1350, 1.3, { expr: 'happy', arms: 'hang', f }); NA(800, 1350, 1.3, { expr: 'wink', arms: 'wave', f }); }),
  sc(3323, 3735, CO, (f) => { sign(540, 250, pop(f, 3327), f < 3378 ? ['BẠN ĐỂ Ý NHÉ'] : ['CÂU NÀO CŨNG ĐÚNG', 'VỚI HẦU HẾT MỌI NGƯỜI'], f < 3378 ? 100 : 72);
    if (f >= 3378) noteT(540, 700, pop(f, 3380), '"CÓ TIỀM NĂNG CHƯA PHÁT HUY"', '#fff6e6', 46, 980); if (f >= 3505) noteT(540, 860, pop(f, 3507), '"ĐANG ĐỨNG TRƯỚC THAY ĐỔI"', '#fff6e6', 46, 980); if (f >= 3613) crowd(12, 540, 1060, .7, 120, 6); }),
  sc(3735, 4232, CG, (f) => { sign(540, 250, pop(f, 3739), f < 3826 ? ['CÓ CÁCH TỰ THỬ'] : ['ĐỌC LÁ SỐ', 'CỦA CUNG KHÁC'], f < 3826 ? 100 : 84); sheetP(300, 800, 1.1, [0, 0, 0, 0], '#fff6e6', -.06); sheetP(780, 800, 1.1, [0, 0, 0, 0], '#cfeaff', .06); big('↔', 540, 800, 1, 120, '#fff0c9');
    if (f >= 3959) big('VẪN THẤY HỢP!', 540, 1180, pop(f, 3961), 100, '#ffe45e', -.03); if (f >= 4070) noteT(540, 1290, pop(f, 4072), 'MỘT SỐ THÍ NGHIỆM', '#fff6e6', 56, 700); }),
  sc(4232, 4683, CP, (f) => { sign(540, 250, pop(f, 4236), f < 4351 ? ['KHÔNG PHẢI NGỐC'] : ['NÃO THÍCH TÌM', 'Ý NGHĨA'], f < 4351 ? 100 : 90);
    at(540, 800, 1.7, () => { ell(0, 0, 200, 150, '#f4a6b8', 9); for (let i = 0; i < 4; i++) limb([[-110 + i * 70, -90], [-90 + i * 70, 0], [-120 + i * 70, 90]], '#d9879c', 6); });
    for (let i = 0; i < 5; i++) big('✨', 300 + i * 120, 560 + Math.sin(f * .1 + i) * 20, 1, 80, '#ffe45e'); if (f >= 4512) tag(540, 1180, pop(f, 4514), 'CÁCH TA HIỂU THẾ GIỚI', '#ffe45e', 56, 840); }),
  sc(4683, 4911, CR, (f) => { sign(540, 250, pop(f, 4687), ['CÂU HỢP VỚI BẠN'], 90); sheetP(540, 780, 1.1, [0, 0, 0, 0]); big('≠', 540, 1180, pop(f, 4753, 6), 200, '#ffe45e'); big('VIẾT RIÊNG', 540, 1330, pop(f, 4760), 90, '#fff0c9', -.03); }),
  sc(4911, 5255, CB, (f) => { sign(540, 250, pop(f, 4915), f < 5062 ? ['LẦN SAU ĐỌC LÁ SỐ'] : ['CÂU NÀY ĐÚNG VỚI AI?'], 76);
    sheetP(540, 700, .8, [0, 0, 0, 0]); head(220, 1100, 1.3, HAIR[0]); head(540, 1100, 1.3, HAIR[2]); head(860, 1100, 1.3, HAIR[4]); tag(220, 1240, 1, 'BẠN THÂN', '#fff6e6', 50, 290); tag(540, 1240, 1, 'HÀNG XÓM', '#fff6e6', 50, 290); tag(860, 1240, 1, 'BẠN', '#fff6e6', 50, 290);
    if (f >= 5137) big('✔', 220, 990, pop(f, 5139), 110, '#9fe8b0'); if (f >= 5199) big('✔', 540, 990, pop(f, 5201), 110, '#9fe8b0'); if (f >= 5230) big('✔', 860, 990, pop(f, 5232), 110, '#9fe8b0'); }),
  sc(5255, 5345, CR, (f) => { big('CÂU AI CŨNG', 540, 640, pop(f, 5257), 120, '#fff0c9', -.03); big('THẤY ĐÚNG', 540, 860, pop(f, 5275), 170, '#ffe45e', .03); crowd(10, 540, 1150, .8, 150, 5); }),
], [176, 928, 1256, 2163, 2956, 3735, 4683, 5255]);
