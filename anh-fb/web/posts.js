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

// Facebook post images, 1080x1080. renderFrame(n) draws image n (0..9).
const panelBox = (x, y, w, h, col = '#fff6e6') => box(x - w / 2, y - h / 2, w, h, 28, col, 9);
const bearHead = (x, y, s) => at(x, y, s, () => { ell(-120, -110, 48, 48, '#fff6e6', 9); ell(120, -110, 48, 48, '#fff6e6', 9); ell(0, 0, 170, 150, '#fff6e6', 10); ell(0, 40, 80, 58, '#e8e0d0', 8); ell(-58, -20, 12, 14, INK, 0); ell(58, -20, 12, 14, INK, 0); ell(0, 22, 26, 18, INK, 0); limb([[0, 38], [0, 56]], INK, 6); limb([[-26, 60], [0, 62], [26, 60]], INK, 6); });
const notes = (cx, cy, r, n, size) => { for (let i = 0; i < n; i++) { const a = i / n * TAU - 1.2; big(i % 2 ? '♫' : '♪', cx + Math.cos(a) * r, cy + Math.sin(a) * r * .8, 1, size, i % 2 ? '#ffe45e' : '#fff0c9', Math.sin(i * 2) * .2); } };
const POSTS = [
  // 0 channel intro
  () => { sunburst(0, CP[0], CP[1]); big('TÍ VÀ NA', 540, 200, 1, 190, '#fff0c9', -.03); tag(540, 360, 1, 'KỂ CHUYỆN LẠ CÓ THẬT', '#ffe45e', 52, 800); TI(300, 960, .85, { expr: 'happy', arms: 'wave', f: 8 }); NA(780, 960, .85, { expr: 'wink', arms: 'hips', f: 8 }); },
  // 1 pick a topic
  () => { sunburst(0, CB[0], CB[1]); big('CHỌN SỐ NÀO?', 540, 140, 1, 120, '#fff0c9', -.02);
    [['1', '🐻', 'KHÔNG NGHĨ', 300, 430], ['2', '🎵', 'BÀI HÁT', 780, 430], ['3', '😎', 'TỰ TIN', 300, 800], ['4', '👂', 'TÊN MÌNH', 780, 800]].forEach(([n, e, t, x, y]) => { panelBox(x, y, 400, 300); big(n, x - 130, y - 70, 1, 130, '#e8484c'); big(e, x + 80, y - 60, 1, 120, '#fff'); big(t, x, y + 95, 1, 56, INK); }); },
  // 2 white bear
  () => { sunburst(0, CP[0], CP[1]); big('ĐỪNG NGHĨ ĐẾN', 540, 170, 1, 105, '#fff0c9', -.02); bearHead(540, 590, 2.0); tag(540, 940, 1, 'CON GẤU TRẮNG', '#ffe45e', 70, 760); },
  // 3 behind the scenes: code
  () => { sunburst(0, CO[0], CO[1]); big('HẬU TRƯỜNG', 540, 150, 1, 130, '#fff0c9', -.02); box(80, 260, 560, 430, 24, '#2f2430', 9); ['ell(x, y, 60, 70)', 'limb(arms)', 'blink(eyes)', 'say("Xin chào")'].forEach((t, i) => { ctx.save(); ctx.font = 'bold 40px monospace'; ctx.fillStyle = ['#9fe8b0', '#ffe45e', '#cfeaff', '#f4a6b8'][i]; ctx.fillText(t, 120, 340 + i * 90); ctx.restore(); }); TI(880, 740, .72, { expr: 'happy', arms: 'wave', f: 8 }); tag(540, 880, 1, 'MỖI KHUNG HÌNH VẼ BẰNG CODE', '#fff6e6', 44, 900); },
  // 4 driving quiz
  () => { sunburst(0, CG[0], CG[1]); big('BẠN LÁI XE', 540, 150, 1, 125, '#fff0c9', -.02); big('GIỎI HƠN TRUNG BÌNH?', 540, 290, 1, 78, '#ffe45e', .02);
    at(540, 610, 1.55, () => { box(-190, -70, 380, 110, 30, '#e8484c', 9); box(-110, -150, 220, 100, 26, '#cfeaff', 9); ell(-110, 50, 50, 50, '#3b1f3f', 8); ell(110, 50, 50, 50, '#3b1f3f', 8); ell(-110, 50, 20, 20, '#cfd6de', 0); ell(110, 50, 20, 20, '#cfd6de', 0); });
    tag(200, 900, 1, 'GIỎI HƠN', '#9fe8b0', 48, 330); tag(540, 900, 1, 'BẰNG', '#fff6e6', 48, 300); tag(880, 900, 1, 'KÉM', '#ffb5b5', 48, 300); },
  // 5 earworm
  () => { sunburst(0, CR[0], CR[1]); big('BÀI HÁT CỨ', 540, 150, 1, 120, '#fff0c9', -.02); big('LẶP MÃI TRONG ĐẦU?', 540, 290, 1, 80, '#ffe45e', .02); head(540, 640, 3.2, '#2f2430'); notes(540, 640, 330, 8, 130); },
  // 6 how a video is made: 6 steps
  () => { sunburst(0, CB[0], CB[1]); big('MỘT VIDEO RA ĐỜI', 540, 130, 1, 100, '#fff0c9', -.02);
    ['Ý TƯỞNG', 'KỊCH BẢN', 'GIỌNG ĐỌC', 'VẼ CẢNH', 'ÂM THANH', 'KIỂM TRA'].forEach((t, i) => { const x = 300 + (i % 2) * 480, y = 330 + Math.floor(i / 2) * 230; panelBox(x, y, 430, 180); ell(x - 150, y, 44, 44, '#e8484c', 8); big(String(i + 1), x - 150, y + 4, 1, 54, '#fff6e6'); big(t, x + 40, y + 4, 1, 50, INK); }); },
  // 7 vote the kind
  () => { sunburst(0, CO[0], CO[1]); big('BẠN THÍCH', 540, 140, 1, 120, '#fff0c9', -.02); big('KIỂU NÀO NHẤT?', 540, 270, 1, 100, '#ffe45e', .02);
    [['A', 'ĐỐ VUI', 200], ['B', 'LỊCH SỬ', 540], ['C', 'KIẾN THỨC', 880]].forEach(([l, t, x]) => { panelBox(x, 680, 300, 420); big(l, x, 560, 1, 190, '#e8484c'); big(t, x, 810, 1, 46, INK); }); },
  // 8 10% brain
  () => { sunburst(0, CP[0], CP[1]); big('ĐÚNG HAY SAI?', 540, 150, 1, 120, '#fff0c9', -.02); at(540, 540, 2.0, () => { ell(0, 0, 200, 150, '#f4a6b8', 10); for (let i = 0; i < 4; i++) limb([[-110 + i * 70, -90], [-90 + i * 70, 0], [-120 + i * 70, 90]], '#d9879c', 6); }); big('10%', 540, 560, 1, 190, '#fff0c9', -.04); tag(540, 920, 1, 'CHỈ DÙNG 10% BỘ NÃO?', '#ffe45e', 52, 840); },
  // 9 weekly recap
  () => { sunburst(0, CG[0], CG[1]); big('TỔNG KẾT TUẦN', 540, 160, 1, 120, '#fff0c9', -.02); [['#e8484c', .9], ['#ffe45e', .65], ['#6fb0d8', .45]].forEach(([c, p], i) => { box(190 + i * 250, 800 - 400 * p, 190, 400 * p, 18, c, 9); }); big('🏆', 540, 330, 1, 150, '#fff'); tag(540, 930, 1, 'CẢM ƠN BẠN ĐÃ XEM', '#fff6e6', 56, 780); },
];
window.renderFrame = n => POSTS[n]();
