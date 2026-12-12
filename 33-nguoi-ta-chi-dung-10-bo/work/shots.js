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

// Video 33: "we only use 10% of the brain" is a myth. Frames locked to work/phrases.json (4802 frames).
const SPOTS = [[-110, -50], [-40, -85], [50, -80], [115, -35], [-95, 45], [-20, 60], [70, 55], [0, -10]];
function brainB(x, y, s, lit = [], col = '#f4a6b8', glow = '#ffe45e') {
  at(x, y, s, () => {
    ell(0, 0, 200, 150, col, 10); ell(-60, 90, 70, 40, col, 8);
    for (let i = 0; i < 4; i++) limb([[-120 + i * 80, -100], [-100 + i * 80, -20], [-130 + i * 80, 40]], '#d9879c', 6);
    limb([[-150, 20], [-60, 70], [40, 40], [140, 70]], '#d9879c', 6);
    for (const i of lit) { ctx.globalAlpha = .9; ell(SPOTS[i][0], SPOTS[i][1], 44, 40, glow, 0); ctx.globalAlpha = 1; }
  });
}
const zapB = (x, y, s, col = '#ffe45e') => at(x, y, s, () => poly([[20, -120], [-50, 10], [-5, 10], [-30, 120], [55, -25], [5, -25]], col, 8));
const panelB = (x, y, w, h, col = '#fff6e6') => box(x - w / 2, y - h / 2, w, h, 26, col, 9);
const sec = n => 30 * n;
film([
  sc(0, 242, CP, (f) => { sign(540, 250, pop(f, 4), f < 84 ? ['CHỈ DÙNG 10%', 'BỘ NÃO?'] : ['ĐÚNG HAY SAI?'], f < 84 ? 90 : 100); brainB(540, 730, 1.45 * pop(f, 8), f > 40 ? [7] : []); big('10%', 540, 520, pop(f, 40, 6), 150, '#fff0c9', -.04); if (f >= 144) TI(540, 1230, .55, { expr: 'think', arms: 'think', f }); }),
  sc(242, 429, CG, (f) => { sign(540, 250, pop(f, 246), ['CHỌN ĐÚNG', 'HOẶC SAI'], 90); panelB(300, 800, 400, 380, '#9fe8b0'); panelB(780, 800, 400, 380, '#ffb5b5'); big('ĐÚNG', 300, 880, pop(f, 330), 90, INK); big('SAI', 780, 880, pop(f, 360), 90, INK); big('✔', 300, 740, pop(f, 330), 170, '#2f7a4a'); big('✖', 780, 740, pop(f, 360), 170, '#e8484c'); }),
  sc(429, 686, CB, (f) => { sign(540, 250, pop(f, 433), f < 536 ? ['MÌNH IM LẶNG', '5 GIÂY'] : ['IM LẶNG', 'NGHĨ ĐI'], 90); ring(f, 536, 686, 540, 700, 190); const n = f < 536 ? 5 : 5 - Math.floor((f - 536) / 30); if (f >= 536 && n >= 1) big(String(n), 540, 715, pop(f, 536 + (5 - n) * 30, 6), 260, '#fff0c9'); else if (f < 536) big('5', 540, 715, 1, 260, '#fff0c9'); panelB(300, 1120, 340, 130, '#9fe8b0'); panelB(780, 1120, 340, 130, '#ffb5b5'); big('ĐÚNG', 300, 1126, 1, 70, INK); big('SAI', 780, 1126, 1, 70, INK); }),
  sc(686, 805, CR, (f) => { sign(540, 250, pop(f, 690), ['ĐÁP ÁN'], 110); big('SAI', 540, 800, pop(f, 746, 6), 330, '#fff0c9', -.04); big('✖', 540, 1090, pop(f, 746, 6), 230, '#e8484c'); if (f >= 686) confetti(f, 686, 40); }),
  sc(805, 938, CO, (f) => { sign(540, 250, pop(f, 809), ['QUAN NIỆM SAI', 'RẤT PHỔ BIẾN'], 90); big('?', 540, 820, pop(f, 881, 6), 430, '#ffe45e', Math.sin(f * .2) * .06); }),
  sc(938, 1233, CB, (f) => { sign(540, 250, pop(f, 942), f < 1032 ? ['ẢNH CHỤP NÃO'] : ['KẾT QUẢ LÀ GÌ?'], 84); at(540, 800, 1, () => { ell(0, 0, 330, 300, '#1f2a3a', 10); ell(0, 0, 290, 260, '#2f3f55', 0); }); const k = Math.floor(prog(f, 1088, 1195) * 8); brainB(540, 800, 1.2, f >= 1088 ? Array.from({ length: Math.max(k, 1) }, (_, i) => i) : [], '#f4a6b8'); if (f >= 1123) big('GẦN NHƯ VÙNG NÀO CŨNG SÁNG', 540, 1190, pop(f, 1125), 56, '#fff0c9', -.02); }),
  sc(1233, 1696, CG, (f) => { sign(540, 250, pop(f, 1237), f < 1415 ? ['NĂNG LƯỢNG'] : f < 1523 ? ['NÃO DÙNG NHIỀU'] : ['PHẦN THỪA?'], 100);
    if (f < 1523) { tag(540, 560, 1, 'CÂN NẶNG ≈ 2%', '#fff6e6', 56, 640); bar(540, 680, 760, 70, prog(f, 1330, 1390) * .1, '#6fb0d8'); if (f >= 1415) { tag(540, 860, 1, 'NĂNG LƯỢNG ≈ 20%', '#fff6e6', 56, 700); bar(540, 980, 760, 70, prog(f, 1425, 1490) * .35, '#e8484c'); } }
    else { brainB(540, 800, 1.5, [], '#f4a6b8'); ctx.globalAlpha = .7; box(160, 700, 760, 260, 30, '#8a8a8a', 0); ctx.globalAlpha = 1; big('90% THỪA?', 540, 820, pop(f, 1540), 110, '#fff0c9', -.03); if (f >= 1606) big('✖', 540, 1110, pop(f, 1608), 200, '#e8484c'); } }),
  sc(1696, 2030, CP, (f) => { sign(540, 250, pop(f, 1700), f < 1788 ? ['TIẾN HÓA'] : ['NÃO NGÀY CÀNG LỚN'], f < 1788 ? 110 : 70); [[170, .5], [490, .72], [820, .9]].forEach(([x, s], i) => { if (f >= 1740 + i * 40) brainB(x, 900, s * pop(f, 1745 + i * 40), [], ['#cfd6de', '#f9c1cc', '#f4a6b8'][i]); }); if (f >= 1788) tag(540, 1190, 1, 'QUA NHIỀU ĐỜI', '#ffe45e', 56, 560); }),
  sc(2030, 2669, CR, (f) => { sign(540, 250, pop(f, 2034), f < 2318 ? ['NẾU CHỈ 10%', 'LÀ QUAN TRỌNG'] : ['MỘT VÙNG NHỎ', 'BỊ TỔN THƯƠNG'], 80); brainB(540, 760, 1.5, f < 2125 ? [] : f < 2386 ? [0, 1, 2, 3, 4, 5, 6] : [], '#f4a6b8', '#ffe45e'); if (f >= 2386) { ctx.globalAlpha = .9; ell(430, 700, 50, 46, '#e8484c', 6); ctx.globalAlpha = 1; } if (f >= 2457) tag(540, 1120, pop(f, 2459), 'ĐỘT QUỴ', '#ffb5b5', 60, 420); if (f >= 2526) { tag(300, 1260, pop(f, 2530), 'KHÓ NÓI', '#fff6e6', 56, 400); tag(780, 1260, pop(f, 2575), 'KHÓ CỬ ĐỘNG', '#fff6e6', 50, 440); } }),
  sc(2669, 3328, CB, (f) => { sign(540, 250, pop(f, 2673), f < 2929 ? ['CẢ NÃO CHẠY', 'HẾT CÔNG SUẤT?'] : f < 3194 ? ['MỌI TẾ BÀO CÙNG BẮN'] : ['LÀM VIỆC THEO NHÓM'], f < 3194 ? 72 : 76);
    const all = [0, 1, 2, 3, 4, 5, 6, 7], g = Math.floor((f - 3194) / 25) % 4;
    brainB(540, 800, 1.5, f < 2929 ? [] : f < 3110 ? (Math.floor(f / 4) % 2 ? all : []) : f < 3194 ? [] : [g * 2, g * 2 + 1], '#f4a6b8', f < 3194 ? '#fff' : '#ffe45e'); if (f >= 2929 && f < 3110) { zapB(300, 560, 1.1); zapB(780, 560, 1.1); } if (f >= 3110 && f < 3194) big('CƠN CO GIẬT', 540, 1190, pop(f, 3112), 90, '#e8484c', -.03); if (f >= 3194) big('TÙY VIỆC ĐANG LÀM', 540, 1190, pop(f, 3196), 70, '#fff0c9', -.03); }),
  sc(3328, 3800, CO, (f) => { sign(540, 250, pop(f, 3332), f < 3541 ? ['CON SỐ 10%', 'TỪ ĐÂU RA?'] : f < 3685 ? ['CẢM GIÁC CÒN KHO BÁU'] : ['PHIM VÀ SÁCH'], f < 3541 ? 80 : 70);
    if (f < 3541) { big('10%', 540, 760, pop(f, 3340), 300, '#fff0c9', -.04); big('?', 760, 540, pop(f, 3400), 200, '#e8484c'); } else if (f < 3685) { at(540, 820, 1.7, () => { box(-150, -60, 300, 140, 20, '#a8663c', 9); box(-150, -110, 300, 70, 30, '#c98a55', 9); box(-20, -20, 40, 50, 8, '#ffe45e', 6); }); big('✨', 400, 560, pop(f, 3545), 150, '#ffe45e'); big('✨', 680, 600, pop(f, 3560), 110, '#ffe45e'); } else { panelB(300, 800, 400, 330); panelB(780, 800, 400, 330); big('PHIM', 300, 790, pop(f, 3690), 90, INK); big('ẢNH', 300, 890, pop(f, 3690), 90, INK); big('SÁCH', 780, 790, pop(f, 3740), 90, INK); big('TỰ LỰC', 780, 890, pop(f, 3740), 80, INK); } }),
  sc(3800, 4253, CG, (f) => { sign(540, 250, pop(f, 3804), f < 3910 ? ['SỰ THẬT ĐÁNG GIÁ'] : ['BẠN ĐANG DÙNG', 'TOÀN BỘ RỒI'], f < 3910 ? 72 : 84); brainB(540, 700, 1.3, f >= 3910 ? [0, 1, 2, 3, 4, 5, 6, 7] : [], '#f4a6b8'); if (f >= 3910) big('✔', 820, 540, pop(f, 3990), 160, '#fff0c9'); if (f >= 4016) { [['NGỦ ĐỦ', 4122], ['VẬN ĐỘNG', 4157], ['HỌC ĐIỀU MỚI', 4193]].forEach(([t, t0], i) => { if (f >= t0) tag(540, 1000 + i * 100, pop(f, t0), t, '#fff6e6', 54, 520); }); } }),
  sc(4253, 4579, CP, (f) => { sign(540, 250, pop(f, 4257), f < 4425 ? ['AI ĐÓ NÓI VỚI BẠN'] : ['HÃY MỈM CƯỜI,', 'HỎI LẠI'], f < 4425 ? 76 : 84); tag(540, 600, pop(f, 4343), '"BẠN MỚI DÙNG 10%"', '#fff6e6', 50, 760); if (f >= 4425) TI(540, 1230, .55, { expr: 'smug', arms: 'hips', f }); if (f >= 4509) big('BẰNG CHỨNG', 540, 720, pop(f, 4511), 110, '#ffe45e', -.03), big('Ở ĐÂU?', 540, 860, pop(f, 4520), 130, '#ffe45e', .03); }),
  sc(4579, 4802, CR, (f) => { sign(540, 250, pop(f, 4583), f < 4716 ? ['ĐÚNG HAY SAI?'] : ['CHỌN SAI', 'LÀ ĐÚNG RỒI'], f < 4716 ? 100 : 90); big('SAI', 540, 760, pop(f, 4590, 6), 320, '#fff0c9', -.04); big('✖', 540, 1040, pop(f, 4590, 6), 220, '#e8484c'); }),
], [242, 429, 686, 938, 1233, 1696, 2030, 2669, 3328, 3800, 4253, 4579]);
