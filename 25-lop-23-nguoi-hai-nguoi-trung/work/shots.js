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

// Video 25: birthday paradox. Frames locked to work/phrases.json (5162 frames).
const ALLP = pairs(23);
film([
  sc(0, 232, CO, (f, a) => { sign(540, 260, pop(f, 4), f < 114 ? ['LỚP BẠN CÓ', '23 NGƯỜI'] : ['CƯỢC KHÔNG?'], 100);
    crowd(23, 540, 640, 1.05 * pop(f, 10), 150, 5); if (f >= 114) { cake(300, 1250, 1.3 * pop(f, 116)); cake(780, 1250, 1.3 * pop(f, 140)); big('=', 540, 1250, pop(f, 150), 150, '#fff0c9'); } }),
  sc(232, 447, CB, (f) => { sign(540, 260, pop(f, 236), f < 341 ? ['1 NĂM = 365 NGÀY'] : ['23 NGƯỜI: ÍT QUÁ?'], 84);
    at(540, 800, 1.6, () => { box(-150, -170, 300, 340, 22, '#fff6e6', 9); box(-150, -170, 300, 70, 22, '#e8484c', 9); big('365', 0, 20, 1, 120, '#e8484c'); }); }),
  sc(447, 580, CP, (f) => { sign(540, 260, pop(f, 450), ['NHIỀU NGƯỜI ĐOÁN'], 90); big('~5%', 540, 800, pop(f, 460, 6), 330, '#ffe45e', -.04); bar(540, 1100, 700, 60, prog(f, 470, 540) * .05, '#e8484c'); }),
  sc(580, 772, CR, (f) => { sign(540, 260, pop(f, 584), ['NHƯNG SỰ THẬT LÀ'], 90); big('> 50%', 540, 800, pop(f, 640, 6), 300, '#ffe45e', .03); bar(540, 1100, 700, 60, prog(f, 650, 724) * .55, '#4c9a72'); }),
  sc(772, 1149, CG, (f) => { sign(540, 260, pop(f, 776), f < 957 ? ['THỬ ĐOÁN NHÉ'] : ['NGHĨ TRONG 3 GIÂY'], 90);
    if (f < 957) big('? NGƯỜI', 540, 560, pop(f, 800), 150, '#fff0c9', -.03);
    else { const n = f < 1053 ? '1' : f < 1095 ? '2' : '3'; big(n, 540, 560, pop(f, n === '1' ? 1013 : n === '2' ? 1053 : 1095, 6), 330, '#ffe45e', .04); }
    TI(540, 1380, 1.05, { expr: 'think', arms: 'think', f }); }),
  sc(1149, 1256, CO, (f) => { sign(540, 260, pop(f, 1152), ['ĐÁP ÁN'], 100); big('23', 540, 800, pop(f, 1154, 6), 480, '#e8484c', -.04); big('NGƯỜI', 540, 1130, pop(f, 1175), 130, '#fff0c9'); }),
  sc(1256, 1632, CB, (f) => { sign(540, 250, pop(f, 1260), f < 1452 ? ['TA HAY NGHĨ:', 'AI TRÙNG VỚI MÌNH?'] : ['CHỈ 22 CẶP'], 76);
    crowd(22, 540, 720, .9, 140, 6); const p0 = crowdPos(0, 540, 520, 140, 6); head(540, 1100, 1.3, '#2f2430', 1);
    for (let i = 0; i < 22; i++) { if (f > 1376 + i * 3) { const [x, y] = crowdPos(i, 540, 720, 140, 6); limb([[540, 1060], [x, y + 40]], 'rgba(232,72,76,.55)', 5); } } }),
  sc(1632, 1913, CG, (f) => { sign(540, 250, pop(f, 1636), f < 1693 ? ['NHƯNG CÂU HỎI THẬT LÀ'] : ['2 NGƯỜI BẤT KỲ?'], 76);
    crowd(23, 540, 640, 1, 150, 5, f > 1693 ? [3, 17] : []); if (f > 1700) { const a = crowdPos(3, 540, 640, 150, 5), b = crowdPos(17, 540, 640, 150, 5); limb([a, b], '#e8484c', 14); } if (f >= 1795) big('MỌI CẶP', 540, 1250, pop(f, 1797), 130, '#fff0c9', -.03); }),
  sc(1913, 2321, CP, (f) => { sign(540, 250, pop(f, 1917), f < 2185 ? ['23 NGƯỜI', '253 CẶP KHÁC NHAU'] : ['253 LẦN QUAY SỐ'], 76);
    crowd(23, 540, 700, .8, 150, 5); const k = Math.floor(prog(f, 1930, 2150) * 253); for (let i = 0; i < k; i++) { const [x, y] = ALLP[i]; const A = crowdPos(x, 540, 700, 150, 5), Bp = crowdPos(y, 540, 700, 150, 5); limb([A, Bp], 'rgba(255,240,200,.35)', 3); }
    big(String(Math.min(253, k)), 540, 1250, 1, 220, '#ffe45e'); }),
  sc(2321, 2884, CO, (f) => { sign(540, 250, pop(f, 2325), f < 2450 ? ['CÁCH DỄ HƠN:'] : ['KHẢ NĂNG', 'KHÔNG AI TRÙNG'], 76);
    const q = f < 2450 ? 1 : lerp(1, .49, smooth(prog(f, 2460, 2650))); bar(540, 800, 760, 90, q, '#4c9a72'); big(Math.round(q * 100) + '%', 540, 1000, 1, 260, '#fff0c9');
    if (f >= 2700) { bar(540, 1180, 760, 90, 1 - .49, '#e8484c'); big('CÓ TRÙNG ≈ 51%', 540, 1290, pop(f, 2702), 90, '#fff0c9', -.03); } }),
  sc(2884, 3193, CR, (f) => { sign(540, 250, pop(f, 2888), ['57 NGƯỜI'], 120); bar(540, 800, 760, 90, lerp(.51, .99, smooth(prog(f, 2900, 3000))), '#4c9a72'); big('> 99%', 540, 1050, pop(f, 2950, 6), 320, '#ffe45e', .03); crowd(12, 540, 1260, .6, 90, 6); }),
  sc(3193, 3404, CP, (f) => { sign(540, 250, pop(f, 3196), f < 3309 ? ['NGHỊCH LÝ'] : ['TRÁI TRỰC GIÁC'], 120); big('NGHỊCH LÝ', 540, 800, pop(f, 3198, 6), 150, '#ffe45e', -.07); big('NGÀY SINH', 540, 1000, pop(f, 3210, 6), 150, '#fff0c9', .04); if (f >= 3309) tag(540, 1250, pop(f, 3311), 'PHÉP TÍNH KHÔNG SAI', '#9fe8b0', 54, 700); }),
  sc(3404, 3747, CB, (f) => { sign(540, 250, pop(f, 3408), f < 3528 ? ['ĐỔI CÂU HỎI'] : ['TRÙNG ĐÚNG NGÀY SINH', 'CỦA RIÊNG BẠN?'], f < 3528 ? 100 : 72);
    head(540, 800, 1.8, '#2f2430', 1); cake(540, 1100, 1.2); if (f >= 3622) big('MỘT NỬA?', 540, 1300, pop(f, 3624), 120, '#fff0c9', -.03); }),
  sc(3747, 4134, CG, (f) => { sign(540, 250, pop(f, 3751), f < 3807 ? ['KHÔNG PHẢI 23'] : ['MÀ LÀ 253'], 110); big('253', 540, 760, pop(f, 3809, 6), 420, '#ffe45e', -.04);
    if (f >= 3927) { head(300, 1180, 1.2, '#2f2430', 1); head(780, 1180, 1.2, '#7a4a2a'); limb([[360, 1180], [720, 1180]], '#e8484c', 14); big('1 CẶP / NGƯỜI', 540, 1300, pop(f, 3929), 80, '#fff0c9'); } }),
  sc(4134, 4346, CO, (f) => { sign(540, 250, pop(f, 4138), ['TRÙNG VỚI AI ĐÓ', '≠ TRÙNG VỚI MÌNH'], 84); crowd(10, 540, 760, .9, 160, 5); head(540, 1150, 1.4, '#2f2430', 1); big('≠', 540, 960, pop(f, 4199), 200, '#e8484c'); }),
  sc(4346, 4667, CB, (f) => { sign(540, 250, pop(f, 4350), f < 4497 ? ['LƯU Ý NHỎ'] : ['THỰC TẾ HƠI LỆCH'], 100);
    for (let i = 0; i < 12; i++) box(150 + i * 70, 1000 - (60 + ((i * 37) % 70)), 50, 60 + ((i * 37) % 70), 8, '#fff6e6', 6); tag(540, 1130, 1, 'PHÂN BỐ ĐỀU (GẦN ĐÚNG)', '#ffe45e', 50, 800); }),
  sc(4667, 5024, CG, (f) => { sign(540, 250, pop(f, 4671), f < 4788 ? ['HỌP LỚP', 'ĐỘI BÓNG'] : ['THỬ HỎI XEM'], 90);
    crowd(8, 540, 760, 1.2, 190, 4); if (f >= 4849) big('CÙNG NGÀY SINH?', 540, 1180, pop(f, 4851), 100, '#fff0c9', -.03); }),
  sc(5024, 5162, CR, (f) => { big('TRỰC GIÁC GIỎI', 540, 560, pop(f, 5026), 110, '#fff0c9', -.03); big('NHƯNG ĐẾM CẶP', 540, 800, pop(f, 5104), 110, '#ffe45e', .03); big('THÌ KHÔNG', 540, 980, pop(f, 5120), 150, '#fff0c9'); crowd(6, 540, 1200, .8, 140, 6); }),
], [232, 580, 1149, 1913, 2884, 3193, 3747, 5024]);
