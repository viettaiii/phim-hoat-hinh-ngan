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

// Video 28: why yawning is contagious. Frames locked to work/phrases.json (4770 frames).
// A face that can yawn: the mouth opens wide and the eyes close.
function yawner(x, y, s, open = 0, col = INK, skin = SKN) {
  at(x, y, s, () => {
    ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, skin, 7);
    if (open > .1) { limb([[-24, -4], [-10, 2]], INK, 5); limb([[24, -4], [10, 2]], INK, 5); ell(0, 26, 16 + 12 * open, 8 + 26 * open, '#7a2a3a', 6); }
    else { ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-12, 28], [0, 31], [12, 28]], INK, 4); }
  });
}
const dog = (x, y, s) => at(x, y, s, () => { ell(0, 0, 90, 80, '#c98a55', 8); ell(-70, -40, 26, 60, '#8a5a30', 7, .5); ell(70, -40, 26, 60, '#8a5a30', 7, -.5); ell(-28, -8, 7, 8, INK, 0); ell(28, -8, 7, 8, INK, 0); ell(0, 24, 30, 22, '#f2e9d0', 6); ell(0, 14, 12, 8, INK, 0); });
const chimp = (x, y, s) => at(x, y, s, () => { ell(-96, 0, 24, 30, '#a8663c', 7); ell(96, 0, 24, 30, '#a8663c', 7); ell(0, 0, 88, 90, '#5a3a22', 8); ell(0, 14, 56, 56, '#e0b890', 6); ell(-24, -10, 7, 8, INK, 0); ell(24, -10, 7, 8, INK, 0); ell(0, 40, 20, 8, INK, 0); });
const yawnWave = (f, t0) => Math.max(0, Math.sin((f - t0) * .09)) ;
film([
  sc(0, 100, CP, (f) => { sign(540, 260, pop(f, 4), ['MÌNH NGÁP', 'MỘT CÁI NHÉ'], 90); yawner(540, 880, 4.2, Math.min(1, prog(f, 30, 60)), '#2f2430'); if (f >= 42) big('HÀAA...', 540, 1260, pop(f, 44), 120, '#ffe45e', -.03); }),
  sc(100, 453, CG, (f) => { sign(540, 250, pop(f, 104), f < 167 ? ['BẠN VỪA NGÁP THEO?'] : f < 268 ? ['HAY HƠI BUỒN NGÁP?'] : ['KHÔNG ĐƠN ĐỘC'], 76);
    const w = yawnWave(f, 120); yawner(250, 820, 2.2, w, '#2f2430'); yawner(540, 820, 2.2, yawnWave(f, 160), '#7a4a2a'); yawner(830, 820, 2.2, yawnWave(f, 200), '#a8663c'); if (f >= 300) { arrowTo(250, 1000, 440, 1000, '#ffe45e', 14); arrowTo(540, 1100, 730, 1100, '#ffe45e', 14); } if (f >= 358) big('RẤT NHIỀU NGƯỜI', 540, 1250, pop(f, 360), 80, '#fff0c9', -.03); }),
  sc(453, 801, CB, (f) => { sign(540, 250, pop(f, 457), f < 510 ? ['THỬ MỘT CHÚT'] : f < 695 ? ['NGHĨ VỀ MỘT CÁI NGÁP', 'THẬT TO'] : ['MÌNH IM LẶNG 5 GIÂY'], f < 510 ? 100 : 72); yawner(540, 860, 4.6, Math.min(1, prog(f, 520, 640)) * (.8 + .2 * Math.sin(f * .1)), '#2f2430'); }),
  sc(801, 1008, CP, (f) => { sign(540, 250, pop(f, 805), ['NGHĨ VỀ CÁI NGÁP...'], 84); ring(f, 810, 1004, 540, 760, 200); yawner(540, 770, 1.9, .7 + .3 * Math.sin(f * .1), '#2f2430'); TI(540, 1380, 1, { expr: 'flat', arms: 'up', f }); }),
  sc(1008, 1157, CO, (f) => { sign(540, 250, pop(f, 1012), f < 1058 ? ['XONG RỒI'] : ['CỔ HỌNG NHỘN NHẠO?'], f < 1058 ? 120 : 76); TI(540, 1300, 1.4, { expr: f < 1058 ? 'happy' : 'shock', arms: 'cheek', f }); }),
  sc(1157, 1285, CB, (f) => { sign(540, 260, pop(f, 1161), ['CÁC NHÀ KHOA HỌC', 'TÒ MÒ TỪ LÂU'], 84); at(540, 900, 2.4 * pop(f, 1166), () => { ell(0, 0, 110, 110, '#cfeaff', 10); limb([[78, 78], [170, 170]], INK, 26); }); yawner(540, 900, 1.5, .9, '#2f2430'); }),
  sc(1285, 1530, CG, (f) => { sign(540, 250, pop(f, 1289), f < 1416 ? ['KHÔNG CHỈ CÓ Ở NGƯỜI'] : ['CHÓ VÀ TINH TINH CŨNG CÓ'], 72); yawner(200, 800, 1.7, yawnWave(f, 1300), '#2f2430'); dog(540, 800, 1.5); chimp(880, 800, 1.4); if (f >= 1416) { big('CHÓ', 540, 1050, pop(f, 1418), 80, '#fff0c9'); big('TINH TINH', 880, 1050, pop(f, 1440), 70, '#fff0c9'); big('NGƯỜI', 200, 1050, pop(f, 1300), 80, '#fff0c9'); } }),
  sc(1530, 1752, CO, (f) => { sign(540, 250, pop(f, 1534), f < 1643 ? ['TRẺ NHỎ THƯỜNG', 'CHƯA BỊ LÂY'] : ['LỚN HƠN MỚI XUẤT HIỆN'], 66); yawner(300, 900, 2, 0, '#2f2430'); yawner(780, 900, 3, yawnWave(f, 1660), '#7a4a2a'); tag(300, 1130, 1, 'BÉ', '#fff6e6', 50, 260); tag(780, 1130, 1, 'NGƯỜI LỚN', '#fff6e6', 50, 380); }),
  sc(1752, 1968, CP, (f) => { sign(540, 260, pop(f, 1756), f < 1816 ? ['VẬY VÌ SAO?'] : ['VÀI GIẢ THUYẾT', 'CHƯA AI ĐƯỢC CHỐT'], f < 1816 ? 120 : 80); big('?', 540, 1000, pop(f, 1760), 460, '#ffe45e', Math.sin(f * .2) * .06); }),
  sc(1968, 2331, CR, (f) => { sign(540, 250, pop(f, 1972), ['GIẢ THUYẾT 1:', 'ĐỒNG CẢM'], 90); big('♥', 540, 700, pop(f, 1990, 6) * (1 + .08 * Math.sin(f * .2)), 300, '#fff0c9'); if (f >= 2121) { head(250, 1100, 1.3, HAIR[0]); head(540, 1100, 1.3, HAIR[1]); head(830, 1100, 1.3, HAIR[2]); tag(250, 1230, 1, 'NGƯỜI THÂN', '#9fe8b0', 50, 380); tag(830, 1230, 1, 'NGƯỜI LẠ', '#ffb5b5', 50, 380); } }),
  sc(2331, 2480, CB, (f) => { sign(540, 260, pop(f, 2335), ['NHƯNG NGHIÊN CỨU KHÁC', 'KHÔNG THỐNG NHẤT'], 64); at(540, 880, 1.6, () => { limb([[0, -120], [0, 120]], INK, 12); limb([[-200, -80], [200, -110]], INK, 12); box(-260, -60, 140, 40, 8, '#fff6e6', 7); box(130, -90, 140, 40, 8, '#fff6e6', 7); }); big('?', 540, 1250, pop(f, 2350), 200, '#ffe45e'); }),
  sc(2480, 2875, CG, (f) => { sign(540, 250, pop(f, 2484), f < 2539 ? ['GIẢ THUYẾT 2:'] : ['GIÚP TỈNH TÁO HƠN'], 84); at(540, 700, 1.8, () => { ell(0, 0, 130, 110, '#f4a6b8', 9); for (let i = 0; i < 3; i++) limb([[-70 + i * 70, -60], [-50 + i * 70, 0], [-80 + i * 70, 60]], '#d9879c', 6); }); if (f >= 2539) big('💡', 540, 380, pop(f, 2541), 200, '#ffe45e'); if (f >= 2676) { for (let i = 0; i < 4; i++) { yawner(150 + i * 260, 1150 + (i % 2) * 20, 1.2, yawnWave(f, 2680 + i * 12), HAIR[i]); } big('TÍN HIỆU CHUNG CỦA NHÓM', 540, 1320, pop(f, 2781), 56, '#fff0c9', -.03); } }),
  sc(2875, 3038, CO, (f) => { sign(540, 260, pop(f, 2879), f < 2940 ? ['NGHE HỢP LÝ'] : ['NHƯNG CHƯA CHỨNG MINH'], f < 2940 ? 110 : 62); big('✔', 300, 880, pop(f, 2890), 220, '#9fe8b0'); big('?', 780, 880, pop(f, 2945), 260, '#e8484c'); }),
  sc(3038, 3315, CP, (f) => { sign(540, 250, pop(f, 3042), f < 3167 ? ['CÓ NGƯỜI GẦN NHƯ', 'KHÔNG BAO GIỜ BỊ LÂY'] : ['CHƯA GIẢI THÍCH HẾT'], 72); for (let i = 0; i < 4; i++) yawner(170 + i * 250, 850, 1.7, i === 2 ? 0 : yawnWave(f, 3060 + i * 8), HAIR[i]); tag(670, 1050, 1, 'KHÔNG LÂY', '#9fe8b0', 50, 380); }),
  sc(3315, 3725, CB, (f) => { sign(540, 250, pop(f, 3319), f < 3420 ? ['CÒN ĐIỀU KHÁC'] : f < 3514 ? ['NGÁP KHÔNG CHỈ', 'KHI BUỒN NGỦ'] : ['CHÁN, CĂNG THẲNG'], 80); const L = [['BUỒN NGỦ', 'ZZZ'], ['CHÁN', '😒'], ['THI ĐẤU', '😬']]; L.forEach(([t, e], i) => { if (f >= 3420 + i * 94) { yawner(200 + i * 340, 850, 1.5, yawnWave(f, 3430 + i * 94), HAIR[i]); big(e, 200 + i * 340, 1030, 1, 80, '#fff0c9'); tag(200 + i * 340, 1150, pop(f, 3430 + i * 94), t, '#fff6e6', 50, 320); } }); }),
  sc(3725, 3902, CP, (f) => { sign(540, 250, pop(f, 3729), ['THAI NHI CŨNG NGÁP', 'TRONG BỤNG MẸ'], 84); at(540, 860, 2.2, () => { ell(0, 0, 150, 150, '#1f2a3a', 10); ell(0, 10, 70, 80, '#9aa7b4', 6); ell(0, -2, 22, 22, '#cfd6de', 0); ell(0, 34, 10 + 8 * yawnWave(f, 3730), 6 + 18 * yawnWave(f, 3730), '#4a5a6a', 0); }); tag(540, 1260, pop(f, 3833), 'HÌNH SIÊU ÂM', '#fff6e6', 52, 520); }),
  sc(3902, 4015, CR, (f) => { sign(540, 260, pop(f, 3906), ['CÁI NGÁP TỰ NHIÊN', 'KHÔNG PHẢI DO LÂY'], 84); yawner(540, 900, 3.2, yawnWave(f, 3920), '#2f2430'); big('✖ LÂY', 540, 1230, pop(f, 3940), 130, '#fff0c9', -.03); }),
  sc(4015, 4242, CO, (f) => { sign(540, 250, pop(f, 4019), ['NHIỀU NGUYÊN NHÂN', 'NGÁP LÂY LÀ MỘT PHẦN'], 76); for (let i = 0; i < 4; i++) { const a = i * 1.57 + f * .01; ell(540 + Math.cos(a) * 230, 850 + Math.sin(a) * 160, 100, 70, ['#f4a6b8', '#cfeaff', '#e8f6c9', '#ffe9a8'][i], 8); } ell(540, 850, 100, 70, '#e8484c', 8); big('LÂY', 540, 856, 1, 60, '#fff0c9'); }),
  sc(4242, 4514, CB, (f) => { sign(540, 250, pop(f, 4246), f < 4359 ? ['VÌ SAO NGÁP LÂY?'] : ['KHOA HỌC VẪN', 'ĐANG TÌM'], f < 4359 ? 90 : 100); at(540, 880, 2.6, () => { ell(0, 0, 110, 110, '#cfeaff', 10); limb([[78, 78], [170, 170]], INK, 26); }); big('?', 540, 880, 1, 240, '#e8484c', Math.sin(f * .2) * .08); }),
  sc(4514, 4770, CG, (f) => { sign(540, 260, pop(f, 4518), f < 4636 ? ['BÂY GIỜ, NẾU BẠN', 'ĐANG NGÁP...'] : ['ĐỪNG NGẠI!'], 90); TI(540, 1450, 1.4, { expr: 'happy', arms: 'hang', f }); yawner(540, 640, 1.2, yawnWave(f, 4540), '#2f2430'); if (f >= 4636) big('LÂY HAY BUỒN NGỦ?', 540, 430, pop(f, 4640), 78, '#ffe45e', -.03); }),
], [100, 453, 1008, 1285, 1968, 2480, 3038, 4514]);
