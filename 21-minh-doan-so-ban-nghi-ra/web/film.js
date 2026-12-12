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

// Video 21: guess your number. Frames locked to work/phrases.json (3613 frames).
const tile = (x, y, s, n, { col = '#fff6e6', ink = INK, a = 1, ring = 0 } = {}) => { ctx.globalAlpha = a; at(x, y, s, () => { box(-70, -70, 140, 140, 24, col, 8); big(String(n), 0, 4, 1, String(n).length > 1 ? 66 : 90, ink); if (ring) { ctx.beginPath(); ctx.arc(0, 0, 96, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = '#ffe45e'; ctx.stroke(); } }); ctx.globalAlpha = 1; };
const row10 = (f, y, s, o = {}) => { for (let i = 1; i <= 10; i++) { const cx = 130 + ((i - 1) % 5) * 205, cy = y + Math.floor((i - 1) / 5) * 190; tile(cx, cy, s, i, o[i] || {}); } };
const crystal = (x, y, s, f) => at(x, y, s, () => { ell(0, 70, 120, 34, '#7a4a2a', 8); ell(0, -30, 110, 110, 'rgba(190,230,255,.85)', 8); ctx.globalAlpha = .6; ell(-36, -66, 26, 14, '#fff', 0, -.6); ctx.globalAlpha = 1; for (let i = 0; i < 4; i++) { const q = ((f + i * 20) % 80) / 80; big('✦', Math.cos(i * 2 + f * .03) * 70, -30 - q * 40, .4 + (1 - q) * .3, 60, '#ffe45e'); } });
const dice = (x, y, s, v, rot = 0) => at(x, y, s, () => { box(-70, -70, 140, 140, 24, '#fff6e6', 8); const P = { 1: [[0, 0]], 2: [[-30, -30], [30, 30]], 3: [[-30, -30], [0, 0], [30, 30]], 4: [[-30, -30], [30, -30], [-30, 30], [30, 30]], 5: [[-30, -30], [30, -30], [0, 0], [-30, 30], [30, 30]], 6: [[-30, -30], [30, -30], [-30, 0], [30, 0], [-30, 30], [30, 30]] }; for (const [dx, dy] of P[v]) ell(dx, dy, 11, 11, INK, 0); }, rot);
const ring = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const stage = (f, c1, c2) => sunburst(f, c1, c2);

film([
  [0, f => { const cam = zoom(f, 0, 107, 1.0, 1.08, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 260, pop(f, 4), ['NGHĨ MỘT SỐ', 'TỪ 1 ĐẾN 10'], 100);
    for (let i = 1; i <= 10; i++) { const p = pop(f, 10 + i * 3); tile(130 + ((i - 1) % 5) * 205, 640 + Math.floor((i - 1) / 5) * 190, p, i); }
    TI(540, 1480, 1.2, { expr: f < 51 ? 'think' : 'smug', arms: 'think', f });
    if (f >= 71) big('ĐỪNG NÓI RA', 540, 1050, pop(f, 73), 90, '#e8484c', -.03);
  }); }],
  [107, f => { const cam = zoom(f, 107, 253, 1.0, 1.08, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 260, pop(f, 110), f < 176 ? ['MÌNH ĐOÁN TRƯỚC'] : ['VÀ ĐOÁN ĐÚNG'], 92);
    crystal(540, 1000, 2.2, f); NA(540, 1500, 1.15, { expr: 'smug', arms: 'point', f });
    if (f >= 214) big('✔', 540, 600, pop(f, 216, 6), 200, '#9fe8b0', .05);
  }); }],
  [253, f => { const cam = zoom(f, 253, 553, 1.0, 1.04, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 260, pop(f, 256), f < 400 ? ['CHỌN ĐI'] : ['ĐANG CHỜ BẠN...'], 110);
    if (f < 395) { const n = f < 339 ? '1' : f < 371 ? '2' : '3'; if (f >= 307) big(n, 540, 700, pop(f, f < 339 ? 307 : f < 371 ? 339 : 371, 6), 330, '#ffe45e', .04); else row10(f, 640, 1); }
    else { ring(f, 400, 553, 540, 640, 200); big('?', 540, 650, 1, 260, '#fff0c9', Math.sin(f * .2) * .06); }
    TI(540, 1560, .8, { expr: 'think', arms: 'think', f });
  }); }],
  [553, f => { const cam = zoom(f, 553, 670, 1.0, 1.12, 540, 900); stage(f, '#e8484c', '#f06a6e'); shake(cam, f, 632, 16); view(cam, 1, () => {
    sign(540, 260, pop(f, 556), f < 583 ? ['XONG RỒI CHỨ?'] : ['SỐ CỦA BẠN LÀ...'], 92);
    if (f >= 632) { tile(540, 880, 4.5 * pop(f, 634, 6), 7, { col: '#ffe45e' }); }
    else big('?', 540, 880, 1, 400, '#fff0c9', Math.sin(f * .3) * .08);
    NA(540, 1700, .85, { expr: f >= 632 ? 'wink' : 'smug', arms: f >= 632 ? 'point' : 'hips', f });
  }); }],
  [670, f => { const cam = zoom(f, 670, 864, 1.0, 1.06, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 260, pop(f, 674), f < 768 ? ['ĐÚNG? ĐỪNG SỢ!'] : ['SAI? BẠN HIẾM!'], 92);
    TI(280, 1400, 1.2, { expr: f < 768 ? 'shock' : 'happy', arms: f < 768 ? 'cheek' : 'wave', f }); NA(800, 1400, 1.2, { expr: f < 768 ? 'flat' : 'smug', arms: 'shrug', f });
    if (f >= 718 && f < 768) bubble(800, 900, pop(f, 720), 'Đâu đọc được!', 56);
  }); }],
  [864, f => { const cam = zoom(f, 864, 1195, 1.0, 1.04, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 868), f < 996 ? ['NHIỀU KHẢO SÁT'] : ['SỐ 7 ĐỨNG ĐẦU'], 100);
    const hs = [.3, .2, .35, .4, .45, .3, 1, .4, .45, .25], g = smooth(prog(f, 913, 1060));
    for (let i = 0; i < 10; i++) { const x = 100 + i * 98, h = hs[i] * 640 * g; box(x - 38, 1280 - h, 76, h, 12, i === 6 ? '#e8484c' : '#fff6e6', 7); big(String(i + 1), x, 1340, 1, 56, i === 6 ? '#e8484c' : '#fff0c9'); }
    if (f >= 1090) sign(540, 1520, pop(f, 1092), ['KHÔNG PHẢI AI CŨNG CHỌN 7'], 60, { fill: '#fff6e6' });
    big('MINH HỌA', 900, 560, 1, 48, '#7a4a2a', .1);
  }); }],
  [1195, f => { const cam = zoom(f, 1195, 1476, 1.0, 1.06, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1198), f < 1256 ? ['THỬ LẦN HAI'] : ['SỐ 2 CHỮ SỐ'], 110);
    if (f >= 1256) sign(540, 480, pop(f, 1258), ['TỪ 10 ĐẾN 50'], 80, { fill: '#fff6e6' });
    if (f >= 1373) { sign(300, 760, pop(f, 1376), ['2 CHỮ SỐ', 'KHÁC NHAU'], 60, { fill: '#9fe8b0' }); sign(790, 760, pop(f, 1410), ['ĐỀU LÀ', 'SỐ LẺ'], 60, { fill: '#ffe45e' }); }
    TI(540, 1620, .9, { expr: 'think', arms: 'think', f });
  }); }],
  [1476, f => { const cam = zoom(f, 1476, 1759, 1.0, 1.04, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 260, pop(f, 1479), f < 1580 ? ['CHỌN SỐ CỦA BẠN'] : ['ĐANG CHỜ BẠN...'], 92);
    if (f < 1580) { const n = f < 1505 ? '1' : f < 1539 ? '2' : '3'; big(n, 540, 700, pop(f, f < 1505 ? 1476 : f < 1539 ? 1505 : 1539, 6), 330, '#ffe45e', .04); }
    else { ring(f, 1560, 1759, 540, 640, 200); big('?', 540, 650, 1, 260, '#fff0c9', Math.sin(f * .2) * .06); }
    TI(540, 1560, .8, { expr: 'think', arms: 'think', f });
  }); }],
  [1759, f => { const cam = zoom(f, 1759, 1991, 1.0, 1.1, 540, 900); stage(f, '#e8484c', '#f06a6e'); shake(cam, f, 1790, 14); view(cam, 1, () => {
    sign(540, 260, pop(f, 1762), f < 1830 ? ['CÓ PHẢI...'] : ['37 CŨNG HAY GẶP'], 100);
    tile(540, 880, 4.2 * pop(f, 1790, 6), 37, { col: '#ffe45e' }); NA(540, 1700, .85, { expr: 'wink', arms: 'point', f });
  }); }],
  [1991, f => { const cam = zoom(f, 1991, 2534, 1.0, 1.04, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1995), f < 2095 ? ['VÌ SAO?'] : f < 2198 ? ['NÃO TRÁNH SỐ CÓ QUY LUẬT'] : ['NÃO TRÁNH...'], f < 2095 ? 120 : 70);
    const o = {};
    if (f >= 2198) o[1] = o[10] = { col: '#ffb5b5', ring: f < 2310 ? 0 : 0 };
    if (f >= 2326) [2, 4, 6, 8].forEach(i => o[i] = { col: '#ffb5b5' });
    if (f >= 2436) o[5] = { col: '#ffb5b5' };
    row10(f, 640, 1, o);
    if (f >= 2198 && f < 2326) big('ĐẦU MÚT', 540, 1190, pop(f, 2200), 80, '#e8484c', -.03);
    if (f >= 2326 && f < 2436) big('SỐ CHẴN', 540, 1190, pop(f, 2328), 80, '#e8484c', -.03);
    if (f >= 2436) big('SỐ GIỮA', 540, 1190, pop(f, 2438), 80, '#e8484c', -.03);
  }); }],
  [2534, f => { const cam = zoom(f, 2534, 2860, 1.0, 1.06, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2538), f < 2695 ? ['CÒN SỐ BẢY?'] : ['NGẪU NHIÊN NHẤT?'], 100);
    const o = {}; for (let i = 1; i <= 10; i++) if (i !== 7) o[i] = { a: .25 }; o[7] = { col: '#ffe45e', ring: 1 };
    row10(f, 640, 1, o);
    if (f >= 2588) big('LẺ', 540, 1150, pop(f, 2590), 60, '#7a4a2a'); if (f >= 2615) big('KHÔNG Ở GIỮA', 540, 1215, pop(f, 2617), 60, '#7a4a2a'); if (f >= 2656) big('KHÔNG Ở ĐẦU', 540, 1280, pop(f, 2658), 60, '#7a4a2a');
    if (f >= 2755) big('DỄ ĐOÁN!', 540, 1400, pop(f, 2757, 6), 130, '#e8484c', -.04);
  }); }],
  [2860, f => { const cam = zoom(f, 2860, 3104, 1.0, 1.06, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2864), f < 2966 ? ['CHỌN NGẪU NHIÊN', 'RẤT TỆ'] : ['TA CHỌN THEO', 'THÓI QUEN'], 84);
    dice(300 + Math.sin(f * .08) * 20, 780, 1.6, 1 + Math.floor(f / 14) % 6, Math.sin(f * .1) * .2); dice(780, 780 + Math.cos(f * .08) * 20, 1.6, 1 + Math.floor(f / 11) % 6, -Math.sin(f * .1) * .2);
    TI(540, 1480, 1.2, { expr: f < 2966 ? 'sad' : 'smug', arms: 'shrug', f });
  }); }],
  [3104, f => { const cam = zoom(f, 3104, 3307, 1.0, 1.06, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 250, pop(f, 3108), ['MÁY TÍNH CÓ', 'CÁCH KHÁC'], 92);
    at(540, 860, 1.6, () => { box(-120, -120, 240, 240, 28, '#2f2430', 9); for (let i = 0; i < 4; i++) { limb([[-120 - 40, -80 + i * 54], [-120, -80 + i * 54]], '#cfcfcf', 10); limb([[120, -80 + i * 54], [160, -80 + i * 54]], '#cfcfcf', 10); } big('CPU', 0, 10, 1, 70, '#9fe8b0'); });
    dice(200, 1260, .9, 1 + Math.floor(f / 9) % 6, .2); dice(880, 1260, .9, 1 + Math.floor(f / 13) % 6, -.2);
    if (f >= 3250) big('KHÁC HẲN', 540, 1260, pop(f, 3252), 90, '#fff0c9', -.03);
  }); }],
  [3307, f => { const cam = zoom(f, 3307, 3462, 1.0, 1.08, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 3310), f < 3386 ? ['ĐẾN LƯỢT BẠN'] : ['BẠN CHỌN SỐ MẤY?'], 92);
    bubble(540, 760, pop(f, 3388), 'Mình chọn số...?', 70); TI(300, 1480, 1.1, { expr: 'wink', arms: 'wave', f }); NA(780, 1480, 1.1, { expr: 'smug', arms: 'point', f });
    big('BÌNH LUẬN', 540, 1000, pop(f, 3392), 100, '#e8484c', .03);
  }); }],
  [3462, f => { const cam = zoom(f, 3462, 3613, 1.0, 1.08, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    big('NGƯỜI CHỌN', 540, 400, pop(f, 3465), 100, '#fff0c9', -.03); big('SỐ KỲ LẠ', 540, 520, pop(f, 3470), 100, '#fff0c9', -.03);
    tile(540, 900, 3.2 * pop(f, 3470), '?', { col: '#ffe45e' }); big('MỚI THẬT SỰ', 540, 1300, pop(f, 3537), 100, '#ffe45e'); big('NGẪU NHIÊN', 540, 1420, pop(f, 3545), 130, '#fff0c9', .03);
  }); }],
], [253, 553, 1195, 1759, 2534, 3307]);
