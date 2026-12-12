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

// Video 27: Abraham Wald and the survivorship bias. Frames locked to work/phrases.json (5017 frames).
// Top-down plane, nose to the top. zones: body, wings, tail are shot often; engines and cockpit are not.
const HOLES = [[-30, 30], [20, 60], [-10, 110], [40, 130], [-60, 40], [-170, 40], [-230, 60], [-120, 30], [190, 50], [240, 70], [140, 40], [-25, 190], [25, 200], [0, 235], [-210, 80], [220, 90], [-100, 70], [90, 80], [10, 160], [-45, 140]];
function aircraft(x, y, s, { holes = 0, armor = 0, ghost = 0, rot = 0 } = {}) {
  at(x, y, s, () => {
    if (ghost) ctx.globalAlpha = .4;
    poly([[-60, -20], [-280, 70], [-280, 105], [-60, 70]], '#9aa7b4', 8); poly([[60, -20], [280, 70], [280, 105], [60, 70]], '#9aa7b4', 8);
    poly([[-30, 190], [-110, 250], [-110, 270], [-20, 240]], '#9aa7b4', 8); poly([[30, 190], [110, 250], [110, 270], [20, 240]], '#9aa7b4', 8);
    ell(0, 60, 60, 230, '#c9d2da', 9);
    ell(-130, 20, 26, 40, '#6b7782', 7); ell(130, 20, 26, 40, '#6b7782', 7);
    ell(0, -90, 34, 50, '#cfeaff', 7);
    if (armor) { ctx.globalAlpha = (ghost ? .4 : 1) * armor; ell(-130, 20, 40, 56, '#e8484c', 8); ell(130, 20, 40, 56, '#e8484c', 8); ell(0, -90, 48, 66, '#e8484c', 8); ctx.globalAlpha = ghost ? .4 : 1; }
    for (let i = 0; i < Math.min(holes, HOLES.length); i++) { ell(HOLES[i][0], HOLES[i][1], 11, 11, '#2f2430', 3); }
  }, rot);
  ctx.globalAlpha = 1;
}
const wald = (x, y, s) => at(x, y, s, () => { head(0, -150, 2.1, '#a8997a'); ell(0, 0, 90, 130, '#6b7782', 8); big('∑', 0, 10, 1, 110, '#fff0c9'); });
film([
  sc(0, 328, CP, (f) => { sign(540, 250, pop(f, 4), f < 143 ? ['THẾ CHIẾN THỨ HAI'] : ['BỌC THÉP CHO MÁY BAY'], f < 143 ? 90 : 72); aircraft(540, 800, 1.5 * pop(f, 8), { armor: f > 143 ? prog(f, 143, 200) : 0 }); if (f >= 203) tag(540, 1270, pop(f, 205), 'GIÁP RẤT NẶNG', '#fff6e6', 52, 560); }),
  sc(328, 398, CR, (f) => { sign(540, 300, pop(f, 330), ['BỌC CHỖ NÀO?'], 110); aircraft(540, 900, 1.3, { armor: 0 }); big('?', 540, 900, pop(f, 335), 400, '#ffe45e', Math.sin(f * .2) * .06); }),
  sc(398, 994, CB, (f) => { sign(540, 250, pop(f, 402), f < 522 ? ['MÁY BAY ĐÃ QUAY VỀ'] : f < 670 ? ['LỖ ĐẠN: THÂN, CÁNH, ĐUÔI'] : ['ĐỘNG CƠ, BUỒNG LÁI: ÍT'], f < 522 ? 76 : 62);
    aircraft(540, 800, 1.5, { holes: Math.floor(prog(f, 520, 800) * HOLES.length) }); if (f >= 801) { tag(540, 1290, pop(f, 803), 'BỌC CHỖ NHIỀU LỖ ĐẠN?', '#ffe45e', 46, 700); } }),
  sc(994, 1113, CO, (f) => { sign(540, 250, pop(f, 998), ['BẠN THẤY SAO?'], 100); aircraft(540, 800, 1.3, { holes: 20 }); TI(540, 1400, 1, { expr: 'think', arms: 'think', f }); }),
  sc(1113, 1408, CG, (f) => { sign(540, 250, pop(f, 1117), ['NGHĨ TRONG 3 GIÂY'], 90); const n = f < 1212 ? '1' : f < 1257 ? '2' : '3'; if (f < 1266) big(n, 540, 700, pop(f, n === '1' ? 1171 : n === '2' ? 1212 : 1257, 6), 330, '#ffe45e', .04); else { ring(f, 1275, 1405, 540, 680, 190); big('?', 540, 690, 1, 260, '#fff0c9', Math.sin(f * .2) * .06); } TI(540, 1380, 1, { expr: 'think', arms: 'think', f }); }),
  sc(1408, 1594, CP, (f) => { sign(540, 250, pop(f, 1412), f < 1483 ? ['NHÀ THỐNG KÊ', 'ABRAHAM WALD'] : ['NÓI NGƯỢC LẠI'], 84); wald(540, 900, 1.4 * pop(f, 1416)); }),
  sc(1594, 1720, CR, (f) => { sign(540, 250, pop(f, 1598), ['BỌC CHỖ KHÔNG CÓ LỖ'], 84); aircraft(540, 820, 1.5, { holes: 20, armor: prog(f, 1610, 1680) }); }),
  sc(1720, 1908, CB, (f) => { sign(540, 250, pop(f, 1724), f < 1764 ? ['VÌ SAO?'] : ['TA CHỈ THẤY MÁY BAY', 'BAY VỀ ĐƯỢC'], f < 1764 ? 110 : 76); aircraft(540, 760, 1.2, { holes: 14 }); if (f >= 1790) { aircraft(200, 1200, .6, { ghost: 1, rot: -.4 }); aircraft(880, 1200, .6, { ghost: 1, rot: .4 }); big('✖', 200, 1200, pop(f, 1800), 120, '#e8484c'); big('✖', 880, 1200, pop(f, 1830), 120, '#e8484c'); } }),
  sc(1908, 2093, CR, (f) => { sign(540, 250, pop(f, 1912), ['TRÚNG ĐỘNG CƠ', 'LÀ KHÔNG VỀ ĐƯỢC'], 76); const t = prog(f, 1920, 2080); aircraft(540, 760 + t * 500, 1.2 * (1 - t * .4), { ghost: 1, rot: t * 1.2 }); big('✖', 540, 700, pop(f, 1990), 200, '#e8484c'); tag(540, 1290, pop(f, 2000), 'KHÔNG AI ĐẾM LỖ ĐẠN', '#fff6e6', 46, 700); }),
  sc(2093, 2470, CG, (f) => { sign(540, 250, pop(f, 2097), f < 2227 ? ['LỖ ĐẠN = TRÚNG VẪN VỀ ĐƯỢC'] : ['CHỖ TRỐNG = NGUY HIỂM NHẤT'], 58); aircraft(540, 800, 1.5, { holes: 20, armor: f >= 2227 ? prog(f, 2227, 2290) : 0 }); if (f >= 2238) tag(540, 1290, pop(f, 2240), 'CHỖ TRỐNG!', '#e8484c', 56, 420); }),
  sc(2470, 2601, CP, (f) => { sign(540, 300, pop(f, 2474), ['THIÊN KIẾN', 'NGƯỜI SỐNG SÓT'], 100); crowd(8, 540, 900, 1.2, 190, 4, [1]); for (const i of [0, 2, 3, 5, 6]) { const [x, y] = crowdPos(i, 540, 900, 190, 4); ctx.globalAlpha = .25; ell(x, y + 10, 60, 64, '#000', 0); ctx.globalAlpha = 1; } }),
  sc(2601, 2907, CO, (f) => { sign(540, 250, pop(f, 2605), ['CÂU CHUYỆN HAY', 'ĐƯỢC KỂ'], 76); at(540, 820, 1.4, () => { box(-230, -200, 460, 400, 24, '#f2e9d0', 9); for (let i = 0; i < 5; i++) limb([[-170, -130 + i * 65], [i % 2 ? 130 : 170, -130 + i * 65]], '#a8997a', 8); }); if (f >= 2675) tag(540, 1250, pop(f, 2677), 'CHI TIẾT CÓ THỂ ĐÃ GỌN HƠN', '#fff6e6', 50, 860); if (f >= 2811) big('BÀI HỌC VẪN ĐÚNG', 540, 1380, pop(f, 2813), 80, '#fff0c9', -.03); }),
  sc(2907, 3216, CB, (f) => { sign(540, 250, pop(f, 2911), f < 2987 ? ['WALD KHÔNG', 'CHỈ NHÌN BẰNG MẮT'] : ['TÍNH KHẢ NĂNG VỀ ĐƯỢC', 'THEO TỪNG VỊ TRÍ'], 70); wald(300, 1000, 1.0); const rows = ['ĐỘNG CƠ', 'THÂN', 'CÁNH', 'ĐUÔI']; rows.forEach((t, i) => { bar(780, 760 + i * 110, 380, 50, prog(f, 3000 + i * 25, 3100 + i * 25) * [.35, .8, .9, .85][i], '#4c9a72'); big(t, 780, 760 + i * 110 - 52, 1, 44, '#fff0c9'); }); }),
  sc(3216, 3472, CP, (f) => { sign(540, 250, pop(f, 3220), f < 3272 ? ['CÁCH NGHĨ CỦA ÔNG'] : ['HỎI DỮ LIỆU CÒN THIẾU'], 80); for (let i = 0; i < 6; i++) { const [x, y] = crowdPos(i, 540, 760, 230, 3); box(x - 90, y - 70, 180, 140, 18, i < 4 ? '#fff6e6' : 'rgba(255,255,255,.25)', 8); if (i >= 4) big('?', x, y + 6, 1, 110, '#ffe45e'); } if (f >= 3351) big('THIẾU GÌ?', 540, 1250, pop(f, 3353), 110, '#ffe45e', -.03); }),
  sc(3472, 3968, CG, (f) => { sign(540, 250, pop(f, 3476), f < 3630 ? ['VÍ DỤ: KHÓA HỌC "TUYỆT VỜI"'] : f < 3754 ? ['HỌC VIÊN ĐIỂM CAO'] : ['CÒN NGƯỜI BỎ GIỮA CHỪNG?'], 62);
    for (let i = 0; i < 6; i++) { const [x, y] = crowdPos(i, 540, 760, 230, 3); const done = i < 3; ctx.globalAlpha = done ? 1 : (f >= 3754 ? .25 : 0); head(x, y, 1.1, HAIR[i]); if (done) big('A+', x, y + 90, pop(f, 3640 + i * 8), 50, '#ffe45e'); ctx.globalAlpha = 1; } if (f >= 3878) big('KHÔNG CÓ TRONG SỐ LIỆU', 540, 1250, pop(f, 3880), 66, '#fff0c9', -.03); }),
  sc(3968, 4290, CO, (f) => { sign(540, 250, pop(f, 3972), f < 4076 ? ['ĐỒ NGÀY XƯA BỀN THẬT?'] : ['ĐỒ HỎNG SỚM ĐÃ BỊ VỨT'], 70);
    at(300, 820, 1.4, () => { box(-70, -120, 140, 200, 12, '#a8663c', 9); box(-90, 40, 20, 100, 6, '#a8663c', 8); box(70, 40, 20, 100, 6, '#a8663c', 8); }); big('BỀN', 300, 1090, pop(f, 4011), 70, '#9fe8b0'); at(780, 840, 1, () => { for (let i = 0; i < 5; i++) { ctx.globalAlpha = .45; box(-80 + (i % 3) * 60, 40 - i * 40, 90, 50, 8, '#8a7a6a', 6, ((i * 37) % 10 - 5) / 10); } ctx.globalAlpha = 1; }); if (f >= 4166) big('✖', 780, 780, pop(f, 4168), 200, '#e8484c'); }),
  sc(4290, 4762, CP, (f) => { sign(540, 250, pop(f, 4294), f < 4388 ? ['VÀ NGƯỜI BỎ HỌC', 'THÀNH TỶ PHÚ?'] : f < 4590 ? ['TA NGHE KỂ RẤT NHIỀU'] : ['CÒN SỐ ĐÔNG KHÁC?'], 72);
    crowd(15, 540, 800, .9, 150, 5, [2]); const [x, y] = crowdPos(2, 540, 800, 150, 5); big('$', x, y - 70, pop(f, 4400, 6), 90, '#ffe45e'); if (f >= 4590) for (let i = 0; i < 15; i++) if (i !== 2) { const [a, b] = crowdPos(i, 540, 800, 150, 5); ctx.globalAlpha = .55 * prog(f, 4590 + i * 4, 4660 + i * 4); ell(a, b + 6, 56, 60, '#2f2430', 0); ctx.globalAlpha = 1; } }),
  sc(4762, 4954, CO, (f) => { sign(540, 250, pop(f, 4766), ['LẦN SAU NGHE', 'CÂU CHUYỆN THÀNH CÔNG'], 62); TI(540, 1250, 1.4, { expr: 'think', arms: 'think', f }); big('HỎI THÊM', 540, 700, pop(f, 4879), 130, '#fff0c9', -.03); big('1 CÂU', 540, 880, pop(f, 4900), 130, '#ffe45e', .03); }),
  sc(4954, 5017, CR, (f) => { big('MÌNH ĐANG', 540, 600, pop(f, 4956), 140, '#fff0c9', -.03); big('KHÔNG NHÌN', 540, 800, pop(f, 4970), 140, '#ffe45e', .03); big('THẤY AI?', 540, 1010, pop(f, 4985), 200, '#fff0c9', -.03); }),
], [328, 398, 1408, 1720, 2093, 2470, 3216, 4954]);
