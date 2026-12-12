const SKN = '#f6c9a0';
const arrowTo = (x1, y1, x2, y2, col = '#e8484c', w = 22) => {
  limb([[x1, y1], [x2, y2]], col, w);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 70;
  poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6);
};
// One big cartoon eye. look/lookY in -1..1, blink 0..1.
function bigEye(x, y, s, { look = 0, lookY = 0, blink = 0, iris = '#7a4a2a', wide = 1 } = {}) {
  at(x, y, s, () => {
    ell(0, 0, 150 * wide, 110 * wide, '#ffffff', 9);
    if (blink > .5) { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(0, 46, 150, 0); paint(null, 12); return; }
    const px = look * 58, py = lookY * 36;
    ell(px, py, 62, 62, iris, 7); ell(px, py, 30, 30, INK, 0); ell(px + 18, py - 20, 13, 13, '#fff', 0);
  });
}
const blinkAt = f => ((f % 110) > 104) ? 1 : 0;

// Video 22: why you cannot tickle yourself. Frames locked to work/phrases.json (4146 frames).
const handP = (x, y, s, rot = 0) => at(x, y, s, () => { for (let i = 0; i < 4; i++) ell(-72 + i * 48, -150 - (i === 1 || i === 2 ? 22 : 0), 26, 74, SKN, 8, (i - 1.5) * .1); ell(0, 0, 130, 120, SKN, 8); ell(-118, 40, 32, 72, SKN, 8, .7); limb([[-50, 10], [10, 20], [50, 0]], '#e8b089', 5); }, rot);
const finger = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 28, 80, SKN, 8); }, rot);
function brain(x, y, s, { glow = 0, f = 0, label = false } = {}) {
  at(x, y, s, () => {
    ell(0, 0, 250, 190, '#f4a6b8', 10); ell(-90, -70, 100, 70, '#f6b9c8', 0); ell(80, -80, 90, 60, '#f6b9c8', 0);
    for (let i = 0; i < 4; i++) limb([[-150 + i * 90, -130], [-120 + i * 90, 0], [-160 + i * 90, 110]], '#d9879c', 7);
    if (glow > 0) { ctx.globalAlpha = .5 * glow; ell(165, 120, 100, 70, '#ffe45e', 0); ctx.globalAlpha = 1; }
    ell(165, 118, 78, 52, '#c07cc0', 8); for (let i = 0; i < 3; i++) limb([[110, 100 + i * 18], [220, 100 + i * 18]], '#9a5a9a', 6);
  });
}
const tag = (x, y, s, t, col = '#fff6e6', size = 64) => { at(x, y, s, () => { box(-260, -50, 520, 100, 20, col, 8); big(t, 0, 4, 1, size, INK); }); };
const ring = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const stage = (f, c1, c2) => sunburst(f, c1, c2);
const robot = (x, y, s, f, dx = 0) => at(x, y, s, () => { box(-90, -30, 180, 60, 14, '#9aa7b4', 8); limb([[-90, 0], [-210 + dx, 20]], '#9aa7b4', 34); ell(-230 + dx, 24, 34, 34, '#dfe6ec', 8); ell(0, -50, 56, 40, '#c9d2da', 8); ell(-18, -52, 10, 10, '#e8484c', 0); ell(18, -52, 10, 10, '#e8484c', 0); });

film([
  [0, f => { const cam = zoom(f, 0, 134, 1.0, 1.08, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 260, pop(f, 6), f < 80 ? ['TỰ CÙ LÒNG', 'BÀN TAY MÌNH'] : ['CÓ BUỒN KHÔNG?'], 90);
    handP(540, 1000, 1.9, .1); const t = f * .25; finger(540 + Math.sin(t) * 130, 1000 + Math.cos(t * .7) * 60, 1.2, 1.2);
    if (f >= 80) big('?', 860, 620, pop(f, 82), 200, '#fff0c9', Math.sin(f * .2) * .08);
  }); }],
  [134, f => { const cam = zoom(f, 134, 401, 1.0, 1.04, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 260, pop(f, 138), f < 230 ? ['THỬ NGAY'] : ['ĐANG CÙ...'], 110);
    if (f < 230) { const n = f < 172 ? '1' : f < 207 ? '2' : '3'; big(n, 540, 700, pop(f, f < 172 ? 134 : f < 207 ? 172 : 207, 6), 330, '#ffe45e', .04); }
    else { ring(f, 230, 401, 540, 640, 200); const t = f * .3; handP(540, 700, .9, .1); finger(540 + Math.sin(t) * 70, 700 + Math.cos(t * .7) * 30, .6, 1.2); }
    TI(540, 1560, .8, { expr: f < 230 ? 'think' : 'flat', arms: 'think', f });
  }); }],
  [401, f => { const cam = zoom(f, 401, 617, 1.0, 1.08, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    sign(540, 260, pop(f, 405), f < 453 ? ['CHẮC LÀ KHÔNG'] : ['NGƯỜI KHÁC CÙ'], 92);
    TI(300, 1400, 1.25, { expr: f >= 541 ? 'happy' : 'smug', arms: 'hang', f }); NA(800, 1400, 1.25, { expr: 'wink', arms: 'point', f });
    if (f >= 541) { for (let i = 0; i < 3; i++) big(['HA', 'HI', 'HA'][i], 160 + i * 120, 880 - Math.abs(Math.sin(f * .3 + i)) * 40, pop(f, 543 + i * 4), 90, '#ffe45e', (i - 1) * .15); }
    handP(300, 1000, .9, -.1); const t = f * .3; finger(300 + Math.sin(t) * 40, 1000 + Math.cos(t) * 20, .6, 1.2);
  }); }],
  [617, f => { const cam = zoom(f, 617, 807, 1.0, 1.1, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 260, pop(f, 620), f < 695 ? ['CÙNG MỘT CHỖ', 'CÙNG MỘT CÁCH'] : ['VÌ SAO?'], f < 695 ? 84 : 130);
    handP(300, 960, 1.3, -.1); handP(780, 960, 1.3, .1); big('=', 540, 960, 1, 160, '#fff0c9');
    if (f >= 695) big('?', 540, 1300, pop(f, 698), 300, '#ffe45e', Math.sin(f * .2) * .08);
  }); }],
  [807, f => { const cam = zoom(f, 807, 1111, 1.0, 1.06, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 260, pop(f, 810), f < 906 ? ['PHÍA SAU NÃO'] : ['TIỂU NÃO'], 110);
    brain(540, 900, 2, { glow: f >= 906 ? .6 + .4 * Math.sin(f * .2) : 0, f }); if (f >= 906) { arrowTo(900, 1200, 760, 1030, '#e8484c', 18); tag(700, 1330, pop(f, 910), 'TIỂU NÃO', '#ffe45e', 72); }
  }); }],
  [1111, f => { const cam = zoom(f, 1111, 1489, 1.0, 1.04, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1115), f < 1243 ? ['NÃO GỬI LỆNH', 'VÀ BẢN SAO'] : ['TIỂU NÃO ĐOÁN TRƯỚC'], 80);
    brain(400, 760, 1.1, { glow: f >= 1137 ? 1 : 0, f });
    if (f >= 986) { const t = smooth(prog(f, 1028, 1100)); arrowTo(540, 960, lerp(540, 300, t), 1260, '#e8484c', 16); tag(300, 1320, 1, 'LỆNH', '#fff6e6', 56); }
    if (f >= 1137) { const t = smooth(prog(f, 1140, 1210)); arrowTo(660, 900, lerp(660, 840, t), lerp(900, 1100, t), '#ffe45e', 16); tag(800, 1170, 1, 'BẢN SAO', '#ffe45e', 56); }
    if (f >= 1353) bubble(800, 520, pop(f, 1355), 'Da sẽ thấy thế này', 56);
  }); }],
  [1489, f => { const cam = zoom(f, 1489, 1798, 1.0, 1.05, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1493), f < 1570 ? ['CẢM GIÁC ĐÚNG', 'NHƯ DỰ ĐOÁN'] : ['NÃO BÌNH TĨNH'], 84);
    handP(540, 980, 1.5, 0); big('✔', 540, 600, pop(f, 1495), 240, '#fff0c9', .05);
    if (f >= 1679) { big('KHÔNG BẤT NGỜ', 540, 1330, pop(f, 1681), 90, '#fff0c9', -.03); }
    TI(540, 1700, .55, { expr: 'smug', arms: 'cross', f });
  }); }],
  [1798, f => { const cam = zoom(f, 1798, 2360, 1.0, 1.04, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1802), f < 1891 ? ['CÒN NGƯỜI KHÁC CÙ?'] : f < 2138 ? ['KHÔNG CÓ BẢN SAO'] : ['BẤT NGỜ = NHỘT'], f < 1891 ? 84 : 84);
    brain(540, 760, 1.2, { f }); if (f >= 1891) { ctx.globalAlpha = .9; big('✖', 700, 900, pop(f, 1893), 200, '#fff0c9'); ctx.globalAlpha = 1; }
    TI(300, 1420, 1.1, { expr: f >= 2138 ? 'happy' : 'shock', arms: 'hang', f }); NA(800, 1420, 1.1, { expr: 'wink', arms: 'point', f });
    if (f >= 2138) for (let i = 0; i < 3; i++) big(['HA', 'HI', 'HÍ'][i], 180 + i * 110, 1050 - Math.abs(Math.sin(f * .3 + i)) * 40, pop(f, 2140 + i * 4), 80, '#ffe45e', (i - 1) * .15);
    if (f >= 2224) big('!', 540, 1100, pop(f, 2226), 260, '#ffe45e', .05);
  }); }],
  [2360, f => { const cam = zoom(f, 2360, 2793, 1.0, 1.04, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2364), f < 2479 ? ['THÍ NGHIỆM', 'CÁNH TAY MÁY'] : f < 2644 ? ['TAY MÁY CÙ NGAY'] : ['TAY MÁY CÙ TRỄ'], 80);
    robot(780, 940, 1.5, f, f < 2644 ? 0 : Math.sin(f * .25) * 30); handP(300, 960, 1.0, .1);
    if (f >= 2479 && f < 2644) { tag(540, 1330, pop(f, 2481), 'NGAY ➜ NHẸ HƠN', '#9fe8b0', 60); }
    if (f >= 2644) { at(540, 1250, 1, () => { box(-300, -60, 600, 120, 20, '#fff6e6', 8); big('TRỄ...', -120, 6, 1, 70, '#e8484c'); ell(120, 0, 36, 36, '#ffe45e', 6); limb([[120, 0], [120, -24]], INK, 6); limb([[120, 0], [140, 8]], INK, 6); }); tag(540, 1400, pop(f, 2711), 'NHỘT HƠN!', '#ffb5b5', 70); }
  }); }],
  [2793, f => { const cam = zoom(f, 2793, 2963, 1.0, 1.08, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2797), f < 2865 ? ['LỆCH MỘT CHÚT'] : ['NÃO ĐOÁN SAI'], 100);
    at(540, 900, 2.2, () => { ell(0, 0, 150, 150, '#fff6e6', 10); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; limb([[Math.cos(a) * 120, Math.sin(a) * 120], [Math.cos(a) * 138, Math.sin(a) * 138]], INK, 6); } const a1 = f * .05; limb([[0, 0], [Math.cos(a1) * 100, Math.sin(a1) * 100]], INK, 10); const a2 = f * .05 - .5; limb([[0, 0], [Math.cos(a2) * 100, Math.sin(a2) * 100]], '#e8484c', 8); });
    if (f >= 2865) big('?', 540, 1380, pop(f, 2868), 220, '#fff0c9', Math.sin(f * .2) * .08);
  }); }],
  [2963, f => { const cam = zoom(f, 2963, 3298, 1.0, 1.05, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2967), f < 3042 ? ['THỬ LẠI NHÉ'] : f < 3112 ? ['NHẮM MẮT', 'ĐƯA TAY RA'] : ['NHỜ AI ĐÓ CÙ NHẸ'], f < 3042 ? 110 : 84);
    TI(540, 1500, 1.4, { expr: f >= 3042 ? 'flat' : 'smug', arms: f >= 3071 ? 'up' : 'point', f });
    if (f >= 3042) { box(450, 1040, 90, 22, 8, INK, 0); box(570, 1040, 90, 22, 8, INK, 0); }
    if (f >= 3112) { NA(900, 1520, .9, { expr: 'wink', arms: 'point', f }); big('KHÔNG BÁO TRƯỚC', 540, 700, pop(f, 3200), 70, '#fff0c9'); }
  }); }],
  [3298, f => { const cam = zoom(f, 3298, 3603, 1.0, 1.04, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 260, pop(f, 3302), f < 3400 ? ['SẴN SÀNG'] : ['ĐANG CÙ...'], 110);
    if (f < 3400) { const n = f < 3336 ? '1' : f < 3373 ? '2' : '3'; big(n, 540, 700, pop(f, f < 3336 ? 3298 : f < 3373 ? 3336 : 3373, 6), 330, '#ffe45e', .04); }
    else { ring(f, 3400, 3603, 540, 640, 200); big('?', 540, 650, 1, 260, '#fff0c9', Math.sin(f * .2) * .06); }
    TI(540, 1560, .8, { expr: 'flat', arms: 'up', f });
  }); }],
  [3603, f => { const cam = zoom(f, 3603, 3672, 1.0, 1.1, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 300, pop(f, 3606), ['THẤY KHÁC HẲN?'], 100); TI(540, 1300, 1.5, { expr: 'shock', arms: 'cheek', f });
  }); }],
  [3672, f => { const cam = zoom(f, 3672, 3957, 1.0, 1.05, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 3676), f < 3749 ? ['KHÔNG PHẢI VÌ'] : f < 3823 ? ['BẠN KHÔNG NHẠY CẢM'] : ['NÃO ĐÃ BIẾT TRƯỚC'], 84);
    brain(540, 850, 1.7, { glow: f >= 3823 ? 1 : 0, f });
    if (f >= 3823) { at(540, 1330, 1, () => { box(-280, -90, 560, 180, 16, '#f2e9d0', 8); for (let i = 0; i < 4; i++) limb([[-220, -50 + i * 34], [i % 2 ? 160 : 220, -50 + i * 34]], '#a8997a', 7); }); big('KỊCH BẢN', 540, 1330, pop(f, 3826), 70, '#e8484c', -.03); }
  }); }],
  [3957, f => { const cam = zoom(f, 3957, 4146, 1.0, 1.08, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    big('MUỐN BỊ CÙ', 540, 460, pop(f, 3960), 120, '#fff0c9', -.03); big('CẦN MỘT THỨ', 540, 600, pop(f, 4001), 100, '#fff0c9');
    if (f >= 4117) big('BẤT NGỜ', 540, 1000, pop(f, 4119, 6), 180, '#ffe45e', -.04);
    handP(540, 1350, 1.0, 0); const t = f * .3; finger(540 + Math.sin(t) * 80, 1350 + Math.cos(t * .7) * 30, .7, 1.2);
  }); }],
], [134, 401, 807, 1489, 1798, 2963, 3603, 3957]);
