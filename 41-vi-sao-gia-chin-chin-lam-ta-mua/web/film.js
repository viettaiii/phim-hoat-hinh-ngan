// Video 41 (landscape). Built from lib.js + head.js + p1..p4.js: run work/assemble.sh after editing parts.
// Video 41 (landscape 1920x1080) helpers (copied from video 40). All names start with L to avoid clashing with kit2d/web/*.js.
const LO = ['#f6b04a', '#f9c66a'], LG = ['#4c9a72', '#5aab80'], LB = ['#6fb0d8', '#82c0e4'], LP = ['#7d6bb0', '#8f7fc0'], LR = ['#e8484c', '#f06a6e'], LY = ['#e9c88a', '#f0d6a2'], LN = ['#2f2f4f', '#3b3b60'];
const LSK = '#f6c9a0', LCX = 960, LCY = 540;
const LBG = (f, c) => sunburst(f, c[0], c[1]);
const LFLOOR = (y0, col = '#c99a64') => { box(-100, y0, W + 200, H, 0, col, 0); limb([[-100, y0], [W + 100, y0]], 'rgba(60,30,50,.25)', 8); };
const LCAM = (f, a, b, from = 1.0, to = 1.06, x = LCX, y = 560) => zoom(f, a, b, from, to, x, y);
const LTOP = (f, from, lines, size = 80, o = {}, y) => sign(LCX, y || (lines.length > 1 ? 170 : 120), pop(f, from), lines, size, o);
const LARROW = (x1, y1, x2, y2, col = '#e8484c', w = 22) => {
  limb([[x1, y1], [x2, y2]], col, w);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 70;
  poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6);
};
// Chapter title card: big number and name.
function LCHAPTER(f, from, n, title, c) {
  LBG(f, c);
  big('CHƯƠNG ' + n, LCX, 380, pop(f, from + 2), 150, '#fff0c9', -.02);
  sign(LCX, 640, pop(f, from + 14), [title], 100);
}
// Brain: left/right lobes, mood 'calm' | 'worry' | 'happy'.
function LBRAIN(x, y, s, f, mood = 'calm') {
  at(x, y, s, () => {
    const b = Math.sin(f * .12) * 5;
    ell(-70, b, 120, 100, '#f4a6b8', 9); ell(70, b, 120, 100, '#f4a6b8', 9);
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 70, b - 70); ctx.bezierCurveTo(d * 20, b - 20, d * 110, b + 20, d * 60, b + 70); ctx.lineWidth = 7; ctx.strokeStyle = '#d4748c'; ctx.stroke(); }
    ell(-45, b - 5, 13, 16, INK, 0); ell(45, b - 5, 13, 16, INK, 0);
    if (mood === 'happy') limb([[-30, b + 40], [0, b + 58], [30, b + 40]], INK, 8);
    else if (mood === 'worry') { limb([[-30, b + 52], [0, b + 38], [30, b + 52]], INK, 8); sweat(95, b - 70, f); }
    else limb([[-24, b + 46], [24, b + 46]], INK, 8);
  });
}
// Mountain with an optional climber marker; climbed 0..1.
function LMOUNTAIN(x, y, s, climbed = 0, f = 0) {
  at(x, y, s, () => {
    poly([[-420, 0], [0, -520], [420, 0]], '#8a8fa8', 10); poly([[-120, -330], [0, -520], [120, -330], [40, -360], [-30, -320]], '#ffffff', 6);
    const px = lerp(-300, -10, climbed), py = lerp(-40, -470, climbed);
    if (climbed > 0) { limb([[-300, -40], [px, py]], '#fff0c9', 10); ell(px, py - 22, 18, 18, '#ff8a3d', 6); }
    limb([[0, -520], [0, -600]], INK, 6); poly([[0, -600], [60, -580], [0, -560]], '#e8484c', 5);
  });
}
// Escalator going down: steps slide; the figure stands still on it.
function LESCALATOR(x, y, s, f) {
  at(x, y, s, () => {
    poly([[-400, -260], [-340, -260], [420, 200], [360, 200]], '#5d5a78', 10);
    for (let i = 0; i < 9; i++) { const t = ((i + f * .03) % 9) / 9, px = lerp(-380, 390, t), py = lerp(-240, 190, t); box(px - 40, py - 14, 80, 24, 6, '#c9c4e0', 5); }
    LARROW(-300, -330, 250, 40, '#e8484c', 16);
  });
}
// Stack/pile of laundry.
function LPILE(x, y, s, n = 5) {
  at(x, y, s, () => {
    const cols = ['#e8484c', '#6fb0d8', '#f6b04a', '#4c9a72', '#7d6bb0', '#f4a6b8'];
    for (let i = 0; i < n; i++) box(-110 + (i % 3) * 70 - 30, -30 - Math.floor(i / 3) * 40 - (i % 2) * 8, 120, 46, 14, cols[i % 6], 7);
  });
}
function LBROOM(x, y, s, rot = 0) { at(x, y, s, () => { limb([[0, -300], [0, 40]], '#a8663c', 16); poly([[-60, 40], [60, 40], [90, 130], [-90, 130]], '#f6b04a', 8); }, rot); }
// Calendar page with a big word.
function LCAL(x, y, s, top, word, col = '#e8484c') {
  at(x, y, s, () => { box(-160, -200, 320, 400, 24, '#fff6e6', 9); box(-160, -200, 320, 90, 24, col, 9); big(top, 0, -150, 1, 52, '#fff'); big(word, 0, 20, 1, 130, INK); });
}
// Coin with label.
function LCOIN(x, y, s, label, f = 0) { at(x, y + Math.sin(f * .1) * 6, s, () => { ell(0, 0, 90, 90, '#ffd24a', 9); ell(0, 0, 66, 66, '#f2b632', 5); words(label, 0, 6, label.length > 3 ? 40 : 54, INK); }); }
// Horizontal timeline with markers; progress 0..1 fills it.
function LTIMELINE(x, y, w, marks, p, col = '#e8484c') {
  box(x - w / 2, y - 14, w, 28, 14, '#fff6e6', 8); box(x - w / 2 + 4, y - 10, Math.max(0, (w - 8) * p), 20, 10, col, 0);
  for (const m of marks) { ell(x - w / 2 + w * m, y, 22, 22, '#ffe45e', 7); }
}
const LBAR = (x, y, w, h, p, col = '#e8484c') => { box(x - w / 2, y - h / 2, w, h, h / 2, '#fff6e6', 8); if (p > .02) box(x - w / 2 + 4, y - h / 2 + 4, (w - 8) * Math.min(1, p), h - 8, (h - 8) / 2, col, 0); };
// Two thought bubbles for "me now" / "me tomorrow".
function LTHINK(x, y, s, text, col = '#fff6e6') { at(x, y, s, () => { ell(0, 0, 240, 100, col, 9); ell(-170, 120, 20, 20, col, 7); ell(-200, 160, 12, 12, col, 6); words(text, 0, 6, 52, INK); }); }
function LSOFA(x, y, s) { at(x, y, s, () => { box(-260, -120, 520, 120, 30, '#7d6bb0', 10); box(-290, -200, 80, 200, 30, '#6a5aa0', 10); box(210, -200, 80, 200, 30, '#6a5aa0', 10); box(-230, -230, 460, 140, 30, '#8f7fc0', 10); }); }
function LTABLE(x, y, s) { at(x, y, s, () => { box(-260, -20, 520, 36, 12, '#a8663c', 9); limb([[-220, 16], [-220, 160]], '#8a4e2a', 22); limb([[220, 16], [220, 160]], '#8a4e2a', 22); }); }
// Shelf of tidy boxes (reveals as p goes 0..1).
function LSHELF(x, y, s, p) {
  at(x, y, s, () => { box(-300, 0, 600, 30, 8, '#a8663c', 9); const cols = ['#e8484c', '#6fb0d8', '#f6b04a', '#4c9a72', '#7d6bb0']; for (let i = 0; i < 5; i++) { if (p > i / 5) box(-270 + i * 110, -90, 90, 90, 12, cols[i], 8); } });
}
// Chat bubble row
function LCHAT(x, y, s, text, mine = false) { at(x, y, s, () => { box(-290, -44, 580, 88, 30, mine ? '#cfeaff' : '#fff6e6', 8); words(text, 0, 4, 36, INK); }); }
const LRING = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const LDK = (t, x, y, s, size, col = INK) => { if (s > 0) at(x, y, s, () => words(t, 0, 0, size, col)); };

const LW = (t, size, w) => { ctx.font = `900 ${size}px Arial`; return Math.max(w, ctx.measureText(t).width + 64); };
const LTAG = (x, y, s, t, col = '#fff6e6', size = 56, w = 420) => at(x, y, s, () => { w = LW(t, size, w); box(-w / 2, -50, w, 100, 20, col, 8); words(t, 0, 4, size, INK); });
const LHEAD = (x, y, s, hair = INK) => at(x, y, s, () => { ell(0, -30, 50, 30, hair, 7); ell(0, 4, 48, 50, LSK, 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4); });
// ---- video 41 props ----
const LT = (f, t, x, y, text, col, size, w) => LTAG(x, y, K(f, t), text, col, size, w);
const LSHIRT = (x, y, s, col = '#6fb0d8', rot = 0) => at(x, y, s, () => poly([[-90, -110], [-40, -130], [-20, -108], [20, -108], [40, -130], [90, -110], [135, -45], [95, -15], [72, -42], [72, 115], [-72, 115], [-72, -42], [-95, -15], [-135, -45]], col, 9), rot);
const LPRICE = (x, y, s, t, col = '#fff6e6', size = 54, w = 300, strike = 0, rot = 0) => at(x, y, s, () => { w = LW(t, size, w); box(-w / 2, -50, w, 100, 18, col, 8); ell(-w / 2 + 24, 0, 8, 8, INK, 0); words(t, 10, 4, size, INK); if (strike > 0) limb([[-w / 2 + 14, 0], [-w / 2 + 14 + (w - 28) * Math.min(1, strike), 0]], '#e8484c', 10); }, rot);
const LWHEEL = (x, y, s, rot, label) => at(x, y, s, () => { const cols = ['#e8484c', '#ffd24a', '#4c9a72', '#6fb0d8']; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 200, rot + i * TAU / 8, rot + (i + 1) * TAU / 8); ctx.closePath(); ctx.fillStyle = cols[i % 4]; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } ell(0, 0, 52, 52, '#fff6e6', 8); words(label, 0, 4, 46, INK); poly([[-24, -232], [24, -232], [0, -178]], '#fff6e6', 6); });
const LMUG = (x, y, s) => at(x, y, s, () => { box(-70, -80, 140, 160, 18, '#fff6e6', 9); limb([[70, -40], [110, -40], [110, 30], [70, 30]], INK, 12); box(-70, -80, 140, 30, 18, '#e8484c', 9); });
const LCART = (x, y, s) => at(x, y, s, () => { limb([[-200, -110], [-150, -110], [-100, 70]], INK, 12); poly([[-150, -80], [190, -80], [150, 70], [-100, 70]], '#fff6e6', 9); ell(-60, 110, 22, 22, INK, 0); ell(100, 110, 22, 22, INK, 0); });
const LCLOCKD = (x, y, s, t) => at(x, y, s, () => { box(-190, -70, 380, 140, 24, '#2f2430', 9); words(t, 0, 6, 96, '#ff5a5a'); });
const LSTEER = (x, y, s) => at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, 0, 130, 0, TAU); ctx.lineWidth = 30; ctx.strokeStyle = '#3a2a2a'; ctx.stroke(); limb([[-130, 0], [130, 0]], '#3a2a2a', 24); limb([[0, 0], [0, 130]], '#3a2a2a', 24); ell(0, 0, 36, 36, '#c8c4d8', 8); });
const LANCHOR = (x, y, s) => at(x, y, s, () => { limb([[0, -130], [0, 130]], INK, 24); limb([[-70, -70], [70, -70]], INK, 22); ctx.beginPath(); ctx.arc(0, 40, 110, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.arc(0, -170, 36, 0, TAU); ctx.lineWidth = 16; ctx.stroke(); });
const LBUCKET = (x, y, s) => at(x, y, s, () => { poly([[-110, -60], [110, -60], [80, 140], [-80, 140]], '#e8484c', 9); for (let i = 0; i < 5; i++) ell(-80 + i * 40, -90 - (i % 2) * 20, 34, 34, '#fff0c9', 6); });
const LPERSON = (x, y, s, col = '#4c9a72') => at(x, y, s, () => { ell(0, -60, 40, 40, LSK, 7); box(-45, -20, 90, 110, 24, col, 8); });
const LCUP = (x, y, s) => at(x, y, s, () => { poly([[-60, -80], [60, -80], [44, 80], [-44, 80]], '#f4e4c8', 8); box(-70, -100, 140, 30, 10, '#a8663c', 7); limb([[20, -150], [20, -100]], '#e8484c', 10); for (const [dx, dy] of [[-18, 20], [10, 40], [-4, -10]]) ell(dx, dy, 12, 12, '#3a2a2a', 0); });
const S = t => Math.round(t * 30);
const K = (f, t) => pop(f, S(t));
const SC = (t0, t1, bg, fn, z = [1.0, 1.05]) => [S(t0), f => { const a = S(t0), b = S(t1); const cam = LCAM(f, a, b, z[0], z[1]); LBG(f, bg); view(cam, 1, () => fn(f, a, b)); }];
const SG = (f, t, lines, size, o, y) => sign(LCX, y || (lines.length > 1 ? 170 : 120), K(f, t), lines, size, o);
// Part 1: hook (0:00) and chapter 1 "con số chín" (42.8). Times in seconds.
const P1 = [
  // ---------- HOOK ----------
  SC(0, 2.4, LY, (f, a) => { LFLOOR(870, '#d9b07a'); LSHIRT(1400, 420, 1.5, '#6fb0d8'); LPRICE(1400, 640, 1.1 * K(f, .6), '99.000đ', '#fff6e6', 60, 300); TI(560, 880, 0.97, { expr: 'smug', arms: 'point', f }); LTOP(f, 3, ['CHIẾC ÁO NÀY GIÁ 99.000đ'], 72); }, [1.1, 1.0]),
  SC(2.4, 4.6, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(700, 880, 0.97, { expr: 'smug', arms: 'hold', f }); LSHIRT(1000, 470, 1.6, '#6fb0d8'); LPRICE(1360, 560, 1.0, '99.000đ', '#fff6e6', 54, 280, 0, .1); }, [1.0, 1.1]),
  SC(4.6, 8.0, LY, (f, a) => { LFLOOR(870, '#d9b07a'); LSHIRT(480, 420, 1.4, '#6fb0d8'); LPRICE(480, 640, 1.0, '99.000đ', '#fff6e6', 54, 280); const k = K(f, 5.2); LSHIRT(1440, 420, 1.4 * k, '#6fb0d8'); LPRICE(1440, 640, 1.0 * K(f, 6.3), '100.000đ', '#fff6e6', 54, 300); TI(960, 880, 0.97, { expr: 'flat', arms: 'think', f }); LTOP(f, 4.8 * 30, ['HAI CHIẾC ÁO GIỐNG HỆT'], 66); }),
  SC(8.0, 9.9, LB, (f, a) => { LFLOOR(870); TI(960, 880, 0.97, { expr: 'sad', arms: 'hang', f }); LTOP(f, a, ['ĐẮT QUÁ!'], 100, RED); at(1500, 480, 1.0, () => LPRICE(0, 0, 1, '100.000đ', '#fff6e6', 54, 300)); cross(f, S(8.4), 1500, 480, 170); }),
  SC(9.9, 12.1, LO, (f, a) => { LPRICE(560, 540, 1.3 * K(f, 10), '99.000đ', '#fff6e6', 60, 300); LPRICE(1360, 540, 1.3 * K(f, 10.4), '100.000đ', '#fff6e6', 60, 300); LARROW(700, 700, 1230, 700, '#e8484c', 14); sign(960, 820, K(f, 10.8), ['CHÊNH ĐÚNG 1.000đ'], 76, RED); SG(f, 9.9, ['HAI GIÁ CHÊNH NHAU'], 66); }),
  SC(12.1, 15.4, LG, (f, a) => { LFLOOR(870, '#7fb890'); TI(700, 880, 0.97, { expr: 'happy', arms: 'up', f }); LSHIRT(1300, 560, 1.4 * K(f, 12.2), '#6fb0d8'); for (let i = 0; i < 7; i++) { const t = (f - a) / 40 + i * .4; LCOIN(300 + i * 220, 160 + ((t * 120) % 500), .6, '', f + i * 7); } SG(f, 13.9, ['TÍ MUA! VUI NHƯ TRÚNG SỐ'], 70, {}, 130); }),
  SC(15.4, 22.4, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); NA(1500, 880, 0.97, { expr: 'flat', arms: 'cross', f }); TI(640, 880, 0.97, { expr: 'happy', arms: 'hold', f }); LSHIRT(1000, 700, .7, '#6fb0d8'); LTAG(1500, 300, K(f, 20.0), 'ÁO THỨ 3 HÔM NAY', '#fff6e6', 46, 520); LTOP(f, S(15.6), ['NA NHÌN TÍ'], 60); }),
  SC(22.4, 24.9, LO, (f, a) => { LFLOOR(870); TI(700, 880, 0.97, { expr: 'happy', arms: 'thumb', f }); LSHIRT(1350, 520, 1.5, '#6fb0d8'); sign(1350, 300, K(f, 23.3), ['NHƯNG NÓ RẺ!'], 72, GREEN); }),
  SC(24.9, 28.8, LR, (f, a) => { for (let i = 0; i < 3; i++) big('?', 460 + i * 500, 520 + Math.sin(f * .1 + i) * 14, K(f, 25 + i * .3), 300, '#ffe45e', (i - 1) * .1); SG(f, 25.0, ['RẺ SO VỚI CÁI GÌ?'], 100, { fill: '#fff0c9' }, 150); }),
  SC(28.8, 34.6, LB, (f, a) => { LPRICE(430, 520, 1.3 * K(f, 28.9), '99.000đ', '#fff6e6', 60, 300, 0, -.06); at(960, 520, 1.3 * K(f, 30.0), () => { box(-200, -90, 400, 180, 28, '#e8484c', 9); words('GIẢM 50%', 0, 6, 70, '#fff'); }); at(1500, 520, 1.3 * K(f, 31.4), () => { box(-210, -90, 420, 180, 28, '#ffd24a', 9); words('MIỄN PHÍ', 0, 6, 70, INK); }); LCOIN(960, 800, 1.2, '$', f); SG(f, 32.7, ['VÌ SAO TA MÓC VÍ NHANH VẬY?'], 70, {}, 150); }),
  SC(34.6, 41.7, LG, (f, a) => { SG(f, 34.8, ['6 CÁI BẪY TRONG BẢNG GIÁ'], 72, {}, 130); for (let i = 0; i < 6; i++) { const k = K(f, 35.2 + i * .25); at(300 + (i % 3) * 660, 330 + Math.floor(i / 3) * 220, k, () => { box(-150, -90, 300, 180, 28, '#fff6e6', 9); big('' + (i + 1), 0, 0, 1, 120, '#e8484c'); }); } sign(960, 780, K(f, 38.5), ['VÀ 5 CÂU HỎI TỰ BẢO VỆ VÍ'], 66, RED); }),
  // ---------- CHAPTER 1 ----------
  [S(42.8), f => LCHAPTER(f, S(42.8), 1, 'CON SỐ CHÍN', LP)],
  SC(45.1, 49.1, LB, (f, a) => { LPRICE(560, 500, 1.5 * K(f, 45.2), '99.000đ', '#fff6e6', 66, 330, 0, -.04); LPRICE(1360, 500, 1.5 * K(f, 46.3), '999.000đ', '#fff6e6', 60, 360, 0, .04); LTOP(f, S(45.1), ['VÌ SAO GIÁ HAY KẾT THÚC BẰNG 9?'], 66); }),
  SC(49.1, 52.5, LY, (f, a) => { LBRAIN(520, 560, 1.4, f, 'calm'); LTAG(1260, 540, 1.3, '99.000', '#fff6e6', 80, 340); const p = prog(f, S(50.4), S(52.2)); LARROW(1080, 680, lerp(1090, 1440, p), 680, '#e8484c', 14); LTOP(f, S(49.1), ['NÃO ĐỌC SỐ TỪ TRÁI SANG PHẢI'], 62); }),
  SC(52.5, 56.9, LP, (f, a) => { LTAG(560, 500, 1.4, '99.000', '#fff6e6', 80, 340); LTAG(1360, 500, 1.4, '100.000', '#fff6e6', 80, 360); if (f >= S(52.5)) big('9', 560, 280, K(f, 52.7), 200, '#e8484c'); if (f >= S(54.8)) big('1', 1360, 280, K(f, 54.9), 200, '#e8484c'); LTAG(560, 740, K(f, 53.2) * 1.0, 'BẮT ĐẦU BẰNG 9', '#c9f0c0', 48, 420); LTAG(1360, 740, K(f, 55.4), 'BẮT ĐẦU BẰNG 1', '#ffd6d6', 48, 420); }),
  SC(56.9, 64.2, LG, (f, a) => { at(560, 560, 1.0 * K(f, 59.2), () => { box(-250, -190, 500, 380, 30, '#fff6e6', 9); words('NGĂN CỦA', 0, -110, 50, INK); big('CHÍN CHỤC', 0, -20, 1, 66, '#4c9a72'); LPRICE(0, 110, 1, '99.000đ', '#cfeaff', 52, 280); }); at(1360, 560, 1.0 * K(f, 62.2), () => { box(-250, -190, 500, 380, 30, '#fff6e6', 9); words('NGĂN CỦA', 0, -110, 50, INK); big('MỘT TRĂM', 0, -20, 1, 66, '#e8484c'); LPRICE(0, 110, 1, '100.000đ', '#ffd6d6', 52, 300); }); SG(f, 56.9, ['CHỈ CÁCH NHAU 1.000đ'], 66, {}, 130); }),
  SC(64.2, 67.2, LR, (f, a) => { SG(f, 64.4, ['HIỆU ỨNG CHỮ SỐ BÊN TRÁI'], 84, { fill: '#fff0c9' }); LTAG(960, 560, K(f, 65.8), '9 9 . 0 0 0', '#fff6e6', 96, 640); }),
  SC(67.2, 74.1, LB, (f, a) => { LTOP(f, S(67.2), ['NĂM 2005'], 90, { fill: '#fff0c9' }); LHEAD(600, 600, 4.2 * K(f, 68.7), '#3a2a2a'); LHEAD(1320, 600, 4.2 * K(f, 69.7), '#6b4a2a'); LTAG(600, 860, K(f, 69.9), 'MANOJ THOMAS', '#fff6e6', 44, 420); LTAG(1320, 860, K(f, 70.3), 'VICKI MORWITZ', '#fff6e6', 44, 440); }),
  SC(74.1, 81.0, LY, (f, a) => { LPRICE(560, 540, 1.4, '99.000đ', '#fff6e6', 60, 300, 0, -.05); LPRICE(1360, 540, 1.4, '100.000đ', '#fff6e6', 60, 320, 0, .05); LARROW(560, 740, 560, 800, '#4c9a72', 14); sign(960, 140, K(f, 74.3), ['GIÁ ĐUÔI 9 NHÌN RẺ HƠN MỨC CHÊNH THẬT'], 58); sign(960, 820, K(f, 78.3), ['NHẤT LÀ KHI SỐ BÊN TRÁI ĐỔI'], 56, GREEN); }),
  SC(81.0, 90.7, LR, (f, a) => { LTOP(f, S(81.0), ['ĐÂY KHÔNG PHẢI PHÉP MÀU'], 80, { fill: '#fff0c9' }); LT(f, 84.3, 960, 360, 'CÁC NGHIÊN CỨU SAU: KHÔNG ĐỒNG ĐỀU', '#fff6e6', 48, 900); at(560, 640, 1.0 * K(f, 86.9), () => { box(-270, -110, 540, 220, 28, '#fff6e6', 9); words('CÓ THÍ NGHIỆM', 0, -40, 44, INK); words('THẤY HIỆU QUẢ', 0, 14, 44, INK); big('✔', 0, 80, 1, 70, '#4c9a72'); }); at(1360, 640, 1.0 * K(f, 88.4), () => { box(-270, -110, 540, 220, 28, '#fff6e6', 9); words('THÍ NGHIỆM LỚN HƠN', 0, -40, 44, INK); words('KHÔNG LẶP LẠI ĐƯỢC', 0, 14, 44, INK); big('✖', 0, 80, 1, 70, '#e8484c'); }); }),
  SC(90.7, 95.7, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); TI(520, 880, 0.97, { expr: 'smug', arms: 'shrug', f }); sign(1250, 400, K(f, 91.0), ['CON SỐ 9 KHÔNG', 'BẮT AI PHẢI MUA'], 56); sign(1250, 640, K(f, 93.3), ['CHỈ LÀM GIÁ NHẸ HƠN'], 52, GREEN); }),
  SC(95.7, 104.2, LB, (f, a) => { LFLOOR(880); at(560, 560, 1.4 * K(f, 97.5), () => { ell(0, 0, 160, 160, '#e9c88a', 10); ell(0, 0, 120, 120, '#fff6e6', 7); limb([[0, 0], [0, -80]], INK, 10); limb([[0, 0], [60, 20]], INK, 10); }); LTOP(f, S(95.7), ['HÀNG SANG: GIÁ TRÒN'], 70); LPRICE(1360, 520, 1.3 * K(f, 99.4), '999.000đ', '#fff6e6', 60, 340); if (f >= S(102.6)) at(1360, 700, K(f, 102.6) * 1.0, () => { box(-190, -50, 380, 100, 14, '#e8484c', 9); words('THANH LÝ?', 0, 4, 56, '#fff'); }, -.08); }),
  SC(104.2, 110.7, LO, (f, a) => { at(520, 540, 1.0 * K(f, 104.4), () => { box(-380, -230, 760, 460, 34, '#fff6e6', 9); big('GIÁ LẺ', 0, -140, 1, 90, '#e8484c'); words('HÀNG BÌNH DÂN', 0, -30, 56, INK); words('MUA NHANH ĐI', 0, 60, 56, INK); LPRICE(0, 170, .8, '99.000đ', '#ffd6d6', 52, 280); }); at(1400, 540, 1.0 * K(f, 107.6), () => { box(-380, -230, 760, 460, 34, '#fff6e6', 9); big('GIÁ TRÒN', 0, -140, 1, 90, '#4c9a72'); words('HÀNG ĐÁNG TIỀN', 0, -30, 56, INK); words('HÃY TIN TÔI', 0, 60, 56, INK); LPRICE(0, 170, .8, '100.000đ', '#c9f0c0', 52, 300); }); }, [1.0, 1.03]),
  SC(110.7, 113.5, LB, (f, a) => { LFLOOR(870); TI(700, 880, 0.97, { expr: 'shock', arms: 'cheek', f }); sign(1350, 400, K(f, 111.5), ['BỊ LỪA', '1.000đ À?'], 70, RED); }),
  SC(113.5, 119.9, LG, (f, a) => { LFLOOR(870, '#7fb890'); NA(620, 880, 0.97, { expr: 'smug', arms: 'point', f }); LCOIN(1250, 460, 1.3 * K(f, 115.2), '1K', f); sign(1250, 700, K(f, 115.8), ['TIẾT KIỆM LÀ THẬT'], 54, GREEN); sign(1250, 160, K(f, 117.1), ['BỊ BÁN: CẢM GIÁC ĐƯỢC LỜI'], 54, RED); }),
];
// Part 2: chapter 2 "giá gạch ngang / neo" (119.9) and chapter 3 "món mồi nhử" (196.7).
const P2 = [
  [S(119.9), f => LCHAPTER(f, S(119.9), 2, 'GIÁ GẠCH NGANG', LR)],
  SC(122.2, 127.8, LY, (f, a) => { LFLOOR(880, '#d9b07a'); LSHIRT(700, 430, 1.7, '#6fb0d8'); LPRICE(1300, 420, 1.4 * K(f, 122.4), '299.000đ', '#fff6e6', 60, 340, prog(f, S(124.8), S(125.5))); if (f >= S(125.8)) LPRICE(1300, 640, 1.5 * K(f, 125.8), '149.000đ', '#c9f0c0', 64, 360); }),
  SC(127.8, 130.4, LG, (f, a) => { for (let i = 0; i < 9; i++) { const t = ((f - a) / 36 + i * .27) % 1; LCOIN(220 + i * 190, lerp(-60, 840, t), .9, '50K', f + i * 5); } SG(f, 127.9, ['NHƯ NHẶT ĐƯỢC 150.000đ NGOÀI ĐƯỜNG'], 62, {}, 130); }),
  SC(130.4, 132.7, LB, (f, a) => { LANCHOR(960, 480, 2.0 * K(f, 130.6)); SG(f, 130.5, ['CÁI GIÁ BỊ GẠCH = CÁI NEO'], 76, {}, 130); }),
  SC(132.7, 139.0, LP, (f, a) => { LTOP(f, S(132.7), ['NĂM 1974'], 90, { fill: '#fff0c9' }); LHEAD(600, 600, 4.2 * K(f, 134.2), '#3a2a2a'); LHEAD(1320, 600, 4.2 * K(f, 136.2), '#6b4a2a'); LTAG(600, 860, K(f, 134.6), 'AMOS TVERSKY', '#fff6e6', 44, 420); LTAG(1320, 860, K(f, 136.6), 'DANIEL KAHNEMAN', '#fff6e6', 44, 460); }),
  SC(139.0, 145.3, LO, (f, a) => { const spin = prog(f, S(139.2), S(143.0)); LWHEEL(960, 560, 1.7, lerp(0, TAU * 3.4, smooth(spin)), f > S(143.2) ? '10' : '?'); sign(960, 130, K(f, 139.1), ['BÁNH XE MAY RỦI ĐÃ BỊ CHỈNH'], 62); if (f >= S(142.9)) { LTAG(430, 560, K(f, 142.9), 'SỐ 10', '#fff6e6', 60, 220); LTAG(1490, 560, K(f, 144.0), 'HOẶC 65', '#fff6e6', 60, 260); } }),
  SC(145.3, 150.8, LB, (f, a) => { LTOP(f, S(145.3), ['MỘT CÂU HỎI KHÔNG LIÊN QUAN'], 66); big('?', 960, 480, K(f, 146.3), 360, '#ffe45e'); sign(960, 800, K(f, 147.9), ['CHÂU PHI CHIẾM BAO NHIÊU %', 'TRONG LIÊN HỢP QUỐC?'], 56); }),
  SC(150.8, 157.2, LG, (f, a) => { LTAG(560, 300, K(f, 150.9), 'THẤY SỐ 10', '#fff6e6', 54, 380); LTAG(1360, 300, K(f, 154.0), 'THẤY SỐ 65', '#fff6e6', 54, 380); const p1 = smooth(prog(f, S(151.4), S(153.4))) * .25, p2 = smooth(prog(f, S(154.6), S(156.6))) * .45; LBAR(560, 560, 440, 70, p1 / .5, '#e8484c'); LBAR(1360, 560, 440, 70, p2 / .5, '#e8484c'); if (f >= S(152.0)) big('25%', 560, 700, K(f, 152.4), 110, '#fff0c9'); if (f >= S(155.2)) big('45%', 1360, 700, K(f, 155.6), 110, '#fff0c9'); }),
  SC(157.2, 164.6, LP, (f, a) => { LWHEEL(520, 560, 1.2, f * .02, '65'); LARROW(760, 560, 1100, 560, '#fff0c9', 18); LTAG(1360, 560, K(f, 157.6), 'CÂU TRẢ LỜI', '#fff6e6', 56, 400); sign(960, 140, K(f, 158.8), ['SỐ NGẪU NHIÊN KÉO CÂU TRẢ LỜI'], 58); sign(960, 820, K(f, 161.1), ['HIỆU ỨNG NEO'], 90, RED); }),
  SC(164.6, 170.2, LB, (f, a) => { LSTEER(700, 540, 1.8 * K(f, 164.8)); LTAG(1360, 400, K(f, 165.0), 'ĐIỂM BẮT ĐẦU', '#fff6e6', 56, 420); sign(1360, 640, K(f, 166.2), ['AI ĐƯA NÓ', 'NGƯỜI ĐÓ CẦM TAY LÁI'], 52, RED); }),
  SC(170.2, 178.4, LY, (f, a) => { LPRICE(560, 520, 1.5, '299.000đ', '#fff6e6', 60, 340, 1); LTOP(f, S(170.2), ['GIÁ GỐC GẠCH NGANG LÀ ĐIỂM BẮT ĐẦU'], 58); sign(1360, 420, K(f, 171.2), ['KHÔNG CHO BIẾT', 'NÓ ĐÁNG GIÁ BAO NHIÊU'], 48); sign(1360, 640, K(f, 172.9), ['CHỈ CHO MỘT CON SỐ', 'ĐỂ SO SÁNH'], 48, GREEN); sign(960, 840, K(f, 175.3), ['SO VỚI NÓ, GIÁ NÀO CŨNG THẤY RẺ'], 52, RED); }),
  SC(178.4, 184.6, LO, (f, a) => { LFLOOR(870); TI(560, 880, 0.97, { expr: 'smug', arms: 'point', f }); LSHIRT(1000, 520, 1.1, '#6fb0d8'); LPRICE(1000, 720, 1.0, '299.000đ', '#fff6e6', 46, 280, 1); NA(1500, 880, 0.97, { expr: 'flat', arms: 'cross', f }); LTAG(1500, 560, K(f, 182.0), 'AI GHI?', '#fff6e6', 66, 280); LTAG(560, 560, K(f, 179.5), 'GHI RÕ RÀNG MÀ!', '#fff6e6', 46, 420); if (f >= S(183.2)) big('...', 560, 380, K(f, 183.2), 120, '#fff0c9'); }),
  SC(184.6, 196.7, LB, (f, a) => { sign(960, 130, K(f, 184.8), ['CHỮ "TỪ": GIÁ TỪ 99.000đ'], 66); LPRICE(560, 480, 1.6 * K(f, 186.9), 'TỪ 99.000đ', '#fff6e6', 56, 400); for (let i = 0; i < 4; i++) { const k = K(f, 190.9 + i * .7); LPRICE(1100 + (i % 2) * 380, 400 + Math.floor(i / 2) * 200, 1.0 * k, ['199.000đ', '249.000đ', '299.000đ', '350.000đ'][i], '#fff6e6', 44, 280); } sign(960, 800, K(f, 193.9), ['SỐ ĐẦU TIÊN ĐÃ BỊ ĐÓNG ĐINH TRONG ĐẦU'], 52, RED); }),
  // ---------- CHAPTER 3 ----------
  [S(196.7), f => LCHAPTER(f, S(196.7), 3, 'MÓN MỒI NHỬ', LO)],
  SC(198.6, 207.4, LY, (f, a) => { LFLOOR(860, '#d9b07a'); LCUP(450, 700, 1.3 * K(f, 201.3)); LCUP(960, 660, 1.6 * K(f, 204.9)); LCUP(1470, 620, 1.9 * K(f, 203.1)); LPRICE(450, 880, K(f, 201.7), '20.000đ', '#fff6e6', 44, 240); LPRICE(960, 880, K(f, 206.1), '33.000đ', '#fff6e6', 44, 240); LPRICE(1470, 880, K(f, 203.4), '35.000đ', '#fff6e6', 44, 240); LTOP(f, S(198.6), ['QUÁN TRÀ SỮA CÓ 3 CỠ LY'], 66); }),
  SC(207.4, 215.4, LP, (f, a) => { LCUP(450, 640, 1.3); LCUP(960, 600, 1.6); LCUP(1470, 560, 1.9); LPRICE(960, 820, 1, '33.000đ', '#d6d2e0', 44, 240); if (f >= S(207.6)) { LTAG(780, 330, K(f, 207.6), 'CỠ VỪA: KHÔNG AI CẦN', '#fff6e6', 38, 460); } LARROW(1060, 330, 1300, 330, '#fff0c9', 14); sign(1560, 330, K(f, 210.6), ['CỠ LỚN: HỜI!'], 50, GREEN); sign(960, 150, K(f, 212.4), ['HƠN 2.000đ = THÊM CẢ ĐOẠN LY'], 54, {}); }),
  SC(215.4, 222.2, LB, (f, a) => { LTOP(f, S(215.4), ['THỬ VỚI MỘT TẠP CHÍ'], 70); LHEAD(520, 560, 4.0 * K(f, 217.8), '#6b4a2a'); LTAG(520, 800, K(f, 218.2), 'DAN ARIELY', '#fff6e6', 46, 360); for (let i = 0; i < 12; i++) LHEAD(1000 + (i % 6) * 150, 520 + Math.floor(i / 6) * 170, 1.4 * K(f, 219.6 + i * .05), i % 2 ? '#3a2a2a' : '#8a4e2a'); LTAG(1300, 860, K(f, 220.0), '~100 SINH VIÊN', '#fff6e6', 44, 400); }),
  SC(222.2, 230.9, LY, (f, a) => { const plan = (x, t, name, price, dim) => at(x, 540, 1.0 * K(f, t), () => { box(-250, -300, 500, 600, 30, dim ? '#e4dcc8' : '#fff6e6', 9); words(name, 0, -180, 38, INK); big(price, 0, 0, 1, 130, dim ? '#a09aa8' : '#e8484c'); }); plan(380, 222.2, 'CHỈ ĐỌC TRÊN MẠNG', '59$', false); plan(960, 224.6, 'CHỈ IN GIẤY', '125$', true); plan(1540, 227.3, 'IN GIẤY + MẠNG', '125$', false); }),
  SC(230.9, 235.3, LR, (f, a) => { const plan = (x, name, price, dim) => at(x, 540, 1.0, () => { box(-250, -300, 500, 600, 30, dim ? '#e4dcc8' : '#fff6e6', 9); words(name, 0, -180, 38, INK); big(price, 0, 0, 1, 130, dim ? '#a09aa8' : '#e8484c'); }); plan(380, 'CHỈ ĐỌC TRÊN MẠNG', '59$', false); plan(960, 'CHỈ IN GIẤY', '125$', true); plan(1540, 'IN GIẤY + MẠNG', '125$', false); cross(f, S(233.0), 960, 540, 250); SG(f, 231.0, ['GÓI IN GIẤY TRÔNG THẬT VÔ LÝ'], 66, { fill: '#fff0c9' }, 130); sign(960, 860, K(f, 233.1), ['KHÔNG MỘT NGƯỜI NÀO CHỌN'], 56); }),
  SC(235.3, 238.5, LG, (f, a) => { const col = (x, name, pct, dim) => { at(x, 780, 1, () => { box(-230, -20, 460, 60, 14, '#fff6e6', 8); words(name, 0, 12, 36, INK); }); const h = 460 * pct; box(x - 120, 740 - h * smooth(prog(f, a, a + 30)), 240, h * smooth(prog(f, a, a + 30)), 16, dim ? '#c9c4e0' : '#e8484c', 9); big(Math.round(pct * 100) + '%', x, 700 - h * smooth(prog(f, a, a + 30)) - 10, 1, 90, '#fff0c9'); }; col(380, 'MẠNG', .16, false); col(960, 'IN GIẤY', 0.01, true); col(1540, 'IN + MẠNG', .84, false); SG(f, 235.4, ['NHỜ MỒI NHỬ: 84% CHỌN GÓI ĐẮT NHẤT'], 62, {}, 120); }),
  SC(238.5, 244.0, LB, (f, a) => { const plan = (x, name, price) => at(x, 540, 1.0, () => { box(-250, -190, 500, 380, 30, '#fff6e6', 9); words(name, 0, -110, 38, INK); big(price, 0, 20, 1, 130, '#e8484c'); }); plan(520, 'CHỈ ĐỌC TRÊN MẠNG', '59$'); plan(1400, 'IN GIẤY + MẠNG', '125$'); at(520, 790, K(f, 241.2), () => big('68%', 0, 0, 1, 120, '#4c9a72')); at(1400, 790, K(f, 241.6), () => big('32%', 0, 0, 1, 120, '#e8484c')); sign(960, 130, K(f, 238.6), ['BỎ GÓI VÔ LÝ ĐI: CHỈ CÒN 2 LỰA CHỌN'], 56); sign(960, 260, K(f, 242.2), ['LẦN NÀY 68% CHỌN GÓI RẺ'], 52, GREEN); }),
  SC(244.0, 246.7, LP, (f, a) => { LTAG(960, 400, 1.2 * K(f, 244.1), 'MÓN MỒI KHÔNG AI MUA', '#fff6e6', 66, 760); LARROW(960, 520, 960, 680, '#fff0c9', 18); LTAG(960, 760, 1.2 * K(f, 245.0), 'ĐỔI QUYẾT ĐỊNH CẢ LỚP', '#c9f0c0', 66, 760); }),
  SC(246.7, 253.7, LO, (f, a) => { LFLOOR(870); NA(500, 880, 0.97, { expr: 'smug', arms: 'point', f }); at(1000, 460, 1.0 * K(f, 247.0), () => { box(-260, -240, 520, 480, 26, '#fff6e6', 9); words('MENU', 0, -190, 56, INK); LCUP(-130, 0, .8); LCUP(0, -10, .9); LCUP(130, -20, 1.0); }); LTAG(1000, 800, K(f, 249.0), 'LY GIỮA LÀ ĐỂ MUA LY BÊN PHẢI', '#fff6e6', 40, 780); TI(1560, 880, 0.97, { expr: 'shock', arms: 'hold', f }); LCUP(1560, 700, 1.2 * K(f, 251.0)); if (f >= S(252.4)) sign(1560, 330, K(f, 252.4), ['CỠ LỚN!'], 60, RED); }),
  SC(253.7, 262.0, LG, (f, a) => { LTOP(f, S(253.7), ['MỒI CŨNG NẤP TRONG COMBO'], 70); LCUP(480, 560, 1.4 * K(f, 256.1)); LBUCKET(960, 520, 1.3 * K(f, 256.7)); at(1440, 540, 1.3 * K(f, 257.5), () => { box(-110, -70, 220, 140, 14, '#ffd24a', 9); words('VÉ', 0, 4, 54, INK); }); if (f >= S(258.5)) { LPRICE(960, 800, 1.3 * K(f, 258.5), 'COMBO 99.000đ', '#fff6e6', 54, 480); } }),
  SC(262.0, 271.8, LY, (f, a) => { LFLOOR(880, '#d9b07a'); sign(960, 130, K(f, 262.1), ['COMBO NÀY CÓ HỜI KHÔNG?'], 68); sign(1240, 270, K(f, 264.5), ['TA SO VỚI CHÍNH GIÁ CỬA HÀNG ĐƯA'], 44, {}); TI(560, 880, 0.97, { expr: 'happy', arms: 'hold', f }); LBUCKET(1300, 700, 1.4 * K(f, 267.9)); LTAG(1300, 480, K(f, 269.1), 'TÚI BẮP KHỔNG LỒ', '#fff6e6', 44, 520); }),
];
// Part 3: chapter 4 "miễn phí" (271.8) and chapter 5 "đồ của mình" (320.1).
const LCHOC = (x, y, s, col, label) => at(x, y, s, () => { box(-70, -50, 140, 100, 16, col, 9); words(label, 0, 4, 28, '#fff'); });
const P3 = [
  [S(271.8), f => LCHAPTER(f, S(271.8), 4, 'MIỄN PHÍ', LG)],
  SC(273.9, 282.1, LB, (f, a) => { LFLOOR(880); at(960, 700, 1, () => { box(-700, -40, 1400, 40, 10, '#a8663c', 9); }); LTOP(f, S(273.9), ['THÍ NGHIỆM Ở SẢNH ĐẠI HỌC'], 66); LCHOC(560, 660, 1.6 * K(f, 277.9), '#7d3a4a', 'NGON'); LCHOC(1360, 660, 1.6 * K(f, 279.6), '#8a6a4a', 'THƯỜNG'); LPRICE(560, 820, K(f, 278.5), 'ĐẮT HƠN', '#fff6e6', 40, 240); LPRICE(1360, 820, K(f, 280.5), 'VÀI XU', '#fff6e6', 40, 240); LT(f, 276.2, 960, 300, 'NGƯỜI TA BÁN SÔ CÔ LA', '#fff6e6', 46, 560); }),
  SC(282.1, 286.4, LP, (f, a) => { LCHOC(560, 520, 1.6, '#7d3a4a', 'NGON'); LCHOC(1360, 520, 1.6, '#8a6a4a', 'THƯỜNG'); sign(560, 720, K(f, 282.3), ['-1 XU'], 70, RED); sign(1360, 720, K(f, 282.8), ['-1 XU'], 70, RED); sign(960, 140, K(f, 282.2), ['HẠ GIÁ CẢ HAI ĐÚNG 1 XU'], 62); if (f >= S(284.3)) sign(960, 880 - 40, K(f, 284.3), ['ĐA SỐ VẪN CHỌN LOẠI NGON'], 54, GREEN); }),
  SC(286.4, 293.5, LR, (f, a) => { LCHOC(520, 520, 1.5, '#7d3a4a', 'NGON'); at(1400, 520, 1.7 * K(f, 287.3), () => { box(-160, -120, 320, 240, 20, '#8a6a4a', 9); words('THƯỜNG', 0, -30, 44, '#fff'); big('MIỄN PHÍ!', 0, 50, 1, 60, '#ffe45e'); }); for (let i = 0; i < 4; i++) { const x = lerp(520 + i * 70, 1200, smooth(prog(f, S(288.8 + i * .3), S(290.2 + i * .3)))); LPERSON(x, 760, .7, ['#4c9a72', '#6fb0d8', '#f6b04a', '#7d6bb0'][i]); } sign(960, 130, K(f, 288.8), ['CHẠY SANG LOẠI MIỄN PHÍ'], 64); if (f >= S(291.4)) sign(960, 880 - 40, K(f, 291.4), ['DÙ LOẠI NGON CŨNG ĐANG RẺ ĐI'], 52); }),
  SC(293.5, 301.5, LY, (f, a) => { SG(f, 293.7, ['GIÁ BẰNG KHÔNG ĐẶC BIỆT'], 84, { fill: '#fff0c9' }, 140); at(560, 560, 1.2 * K(f, 296.3), () => { box(-200, -110, 400, 220, 28, '#fff6e6', 9); big('1 XU', 0, 0, 1, 110, '#e8484c'); }); LARROW(790, 560, 1130, 560, '#e8484c', 16); at(1400, 560, 1.2 * K(f, 297.6), () => { box(-200, -110, 400, 220, 28, '#c9f0c0', 9); big('0 XU', 0, 0, 1, 110, '#4c9a72'); }); sign(960, 820, K(f, 298.8), ['TRONG ĐẦU TA, NÓ LÀ CHUYỆN KHÁC HẲN'], 52); }),
  SC(301.5, 306.7, LG, (f, a) => { LBRAIN(560, 560, 1.7, f, 'happy'); sign(1300, 400, K(f, 301.6), ['MIỄN PHÍ =', 'KHÔNG CÓ GÌ ĐỂ MẤT'], 56); sign(1300, 680, K(f, 303.9), ['KHÔNG MẤT GÌ', '= KHỎI CẦN NGHĨ'], 56, RED); }),
  SC(306.7, 311.3, LO, (f, a) => { at(560, 540, 1.3 * K(f, 306.9), () => { box(-250, -150, 500, 300, 34, '#e8484c', 10); big('MUA 1', 0, -50, 1, 100, '#fff'); big('TẶNG 1', 0, 60, 1, 100, '#ffe45e'); }); at(1360, 540, 1.3 * K(f, 308.7), () => { box(-250, -150, 500, 300, 34, '#4c9a72', 10); big('TẶNG KÈM', 0, -50, 1, 90, '#fff'); big('QUÀ', 0, 60, 1, 100, '#ffe45e'); }); }),
  SC(311.3, 320.1, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); TI(520, 880, 0.97, { expr: 'happy', arms: 'up', f }); NA(1480, 880, 0.97, { expr: 'flat', arms: 'cross', f }); LTAG(520, 190, K(f, 311.8), 'MUA 1 TẶNG 1 ĐÓ!', '#fff6e6', 48, 500); LTAG(1480, 190, K(f, 314.1), 'CÓ CẦN 2 CÁI KHÔNG?', '#fff6e6', 46, 520); if (f >= S(316.7)) LTAG(960, 400, K(f, 316.7), 'KHÔNG. NHƯNG MIỄN PHÍ MÀ', '#ffe9b0', 44, 640); if (f >= S(318.5)) big('...', 960, 560, K(f, 318.5), 140, '#fff0c9'); }),
  // ---------- CHAPTER 5 ----------
  [S(320.1), f => LCHAPTER(f, S(320.1), 5, 'ĐỒ CỦA MÌNH', LB)],
  SC(322.3, 331.0, LY, (f, a) => { LTOP(f, S(322.3), ['NĂM 1990'], 90, { fill: '#fff0c9' }); LHEAD(380, 600, 3.4 * K(f, 323.8), '#3a2a2a'); LHEAD(960, 600, 3.4 * K(f, 325.3), '#6b4a2a'); LHEAD(1540, 600, 3.4 * K(f, 325.9), '#8a4e2a'); LTAG(380, 820, K(f, 324.0), 'KAHNEMAN', '#fff6e6', 40, 320); LTAG(960, 820, K(f, 325.5), 'KNETSCH', '#fff6e6', 40, 320); LTAG(1540, 820, K(f, 326.3), 'THALER', '#fff6e6', 40, 320); for (let i = 0; i < 4; i++) LMUG(300 + i * 440, 330, .7 * K(f, 326.8 + i * .3)); }),
  SC(331.0, 337.3, LO, (f, a) => { LFLOOR(880); LPERSON(520, 840, 2.2, '#4c9a72'); LMUG(520, 600, 1.2 * K(f, 331.2)); LTAG(520, 300, K(f, 331.9), 'NGƯỜI CẦM CỐC: ĐÒI ~7$', '#c9f0c0', 40, 560); LPERSON(1400, 840, 2.2, '#6fb0d8'); LTAG(1400, 300, K(f, 335.1), 'CHƯA CÓ CỐC: TRẢ ~3$', '#cfeaff', 40, 560); if (f >= S(334.2)) big('?', 1400, 600, K(f, 334.2), 200, '#ffe45e'); }),
  SC(337.3, 341.2, LG, (f, a) => { LMUG(480, 560, 2.2); LMUG(1440, 560, 2.2 * K(f, 337.5)); sign(960, 140, K(f, 337.3), ['CÙNG MỘT CÁI CỐC'], 70); sign(960, 830, K(f, 338.6), ['KHÁC Ở CHỖ: NẰM TRONG TAY MÌNH'], 58, RED); }),
  SC(341.2, 345.9, LR, (f, a) => { SG(f, 341.4, ['HIỆU ỨNG SỞ HỮU'], 96, { fill: '#fff0c9' }, 150); LMUG(960, 560, 2.0 * K(f, 342.0)); sign(960, 830, K(f, 343.0), ['ĐÃ LÀ CỦA MÌNH THÌ THẤY ĐÁNG GIÁ HƠN'], 52); }),
  SC(345.9, 355.3, LB, (f, a) => { LTOP(f, S(345.9), ['CỬA HÀNG NÓI GÌ VỚI TA?'], 66); LT(f, 348.8, 960, 340, 'DÙNG THỬ MIỄN PHÍ 30 NGÀY', '#fff6e6', 52, 760); LT(f, 350.7, 960, 500, 'CỨ MANG VỀ, KHÔNG THÍCH THÌ TRẢ', '#ffe9b0', 52, 880); LT(f, 352.6, 960, 660, 'BỎ VÀO GIỎ RỒI, THANH TOÁN LUÔN?', '#c9f0c0', 52, 880); LCART(1650, 800, 1.0 * K(f, 352.8)); }),
  SC(355.3, 361.1, LY, (f, a) => { LFLOOR(880, '#d9b07a'); LCART(1000, 600, 1.5); const t = smooth(prog(f, S(357.2), S(358.8))); LSHIRT(lerp(300, 1000, t), lerp(300, 540, t), 1.0, '#6fb0d8'); LTOP(f, S(355.3), ['MÓN ĐỒ VÀO TAY TA TRƯỚC KHI QUYẾT ĐỊNH'], 58); sign(960, 840, K(f, 359.6), ['… TRƯỚC KHI TA QUYẾT ĐỊNH MUA'], 50, RED); }),
  SC(361.1, 367.8, LP, (f, a) => { sign(960, 150, K(f, 361.2), ['ĐÃ LÀ CỦA MÌNH,', 'TRẢ LẠI = ĐANG MẤT'], 64); LSHIRT(560, 560, 1.8, '#6fb0d8'); LARROW(760, 560, 1060, 560, '#fff0c9', 16); LCOIN(1300, 560, 1.4, '', f); sign(960, 820, K(f, 364.9), ['NGƯỜI TA GHÉT MẤT HƠN THÍCH NHẬN'], 56, RED); }),
  SC(367.8, 373.9, LO, (f, a) => { LFLOOR(880); TI(720, 880, 0.97, { expr: 'shock', arms: 'hold', f }); LSHIRT(720, 700, .9, '#6fb0d8'); LSHIRT(780, 720, .9, '#e8484c'); LSHIRT(660, 740, .9, '#4c9a72'); NA(1500, 880, 0.97, { expr: 'smug', arms: 'point', f }); LTAG(720, 220, K(f, 369.6), 'MÌNH ĐÃ MẶC THỬ RỒI MÀ!', '#fff6e6', 42, 640); LTAG(1400, 220, K(f, 371.9), 'VÀ GIỜ KHÔNG MUỐN CỞI RA', '#fff6e6', 40, 580); }),
];
// Part 4: chapter 6 "sắp hết rồi" (373.9), chapter 7 "năm câu hỏi" (419.8) and the ending (478.5).
const LQ = (f, t0, n, q, extra, c) => { LBG(f, c); big('' + n, 360, 420, K(f, t0), 360, '#fff0c9', -.03); sign(1170, 330, K(f, t0 + .3), q, 56); if (extra) extra(); };
const P4 = [
  [S(373.9), f => LCHAPTER(f, S(373.9), 6, 'SẮP HẾT RỒI', LR)],
  SC(376.0, 382.1, LN, (f, a) => { LT(f, 376.0, 960, 280, 'CHỈ CÒN 2 PHÒNG CUỐI CÙNG', '#ffd6d6', 56, 860); at(960, 520, 1.0 * K(f, 377.8), () => { LCLOCKD(0, 0, 1, '14:59'); }); LT(f, 377.8, 960, 680, 'ƯU ĐÃI KẾT THÚC SAU 15 PHÚT', '#fff0c9', 50, 820); LT(f, 379.8, 960, 820, '90 NGƯỜI ĐANG XEM SẢN PHẨM NÀY', '#cfeaff', 46, 860); }),
  SC(382.1, 387.7, LR, (f, a) => { LFLOOR(880, '#b03040'); TI(620, 880, 0.97, { expr: 'strain', arms: 'flail', f }); sweat(800, 540, f); LCLOCKD(1400, 480, 1.0, '14:58'); sign(960, 140, K(f, 384.2), ['NẾU KHÔNG MUA NGAY, MÌNH SẼ MẤT'], 64, { fill: '#fff0c9' }); }),
  SC(387.7, 395.7, LP, (f, a) => { LT(f, 387.7, 560, 300, 'HIẾM = ĐÁNG GIÁ HƠN', '#fff6e6', 50, 640); LT(f, 389.8, 1360, 300, 'SẮP MẤT = HOẢNG', '#fff6e6', 50, 580); const k = smooth(prog(f, S(392.0), S(394.0))); at(960, 660, 1.2, () => { limb([[-300, 40], [300, 40]], INK, 14); limb([[0, 40], [0, 160]], INK, 14); const tilt = -.18 * k; at(0, 0, 1, () => { LTAG(-230, -10, 1, 'TỐN TIỀN', '#cfeaff', 44, 260); LTAG(230, -70, 1, 'HỐI TIẾC', '#ffd6d6', 44, 260); }, tilt); }); sign(960, 160, K(f, 392.2), ['SỢ HỐI TIẾC NẶNG HƠN SỢ TỐN TIỀN'], 56, RED); }),
  SC(395.7, 404.4, LN, (f, a) => { LTAG(560, 380, K(f, 395.7), 'CON SỐ THẬT?', '#c9f0c0', 56, 420); LTAG(1360, 380, K(f, 397.9), 'CHỮ TRANG TRÍ?', '#ffd6d6', 56, 480); LCLOCKD(960, 640, 1.3, `0${Math.floor(((f - a) / 12) % 15 / 10)}:${String(59 - Math.floor((f - a) / 6) % 60).padStart(2, '0')}`); LARROW(1280, 640, 1480, 540, '#fff0c9', 12); LARROW(1480, 540, 1280, 420, '#fff0c9', 12); sign(960, 850, K(f, 402.1), ['TỪ BÊN NGOÀI, TA KHÔNG PHÂN BIỆT ĐƯỢC'], 52, RED); LT(f, 399.6, 960, 190, 'ĐỒNG HỒ ĐẾM NGƯỢC QUAY ĐI QUAY LẠI', '#fff6e6', 44, 840); }),
  SC(404.4, 408.3, LG, (f, a) => { LFLOOR(880, '#7fb890'); TI(620, 880, 0.97, { expr: 'smug', arms: 'cross', f }); sign(1300, 400, K(f, 404.6), ['NGHI NGỜ MỌI THỨ', 'GIỤC TA QUYẾT ĐỊNH NGAY'], 56, GREEN); }),
  SC(408.3, 412.5, LP, (f, a) => { LCOIN(960, 560, 2.0 * K(f, 410.0), '', f); sign(960, 140, K(f, 408.5), ['CÓ MỘT THỨ NGUY HIỂM HƠN'], 64); sign(960, 820, K(f, 410.2), ['CẢM GIÁC ĐÃ LỠ BỎ TIỀN RA RỒI'], 58, RED); }),
  SC(412.5, 419.8, LY, (f, a) => { LT(f, 412.5, 960, 280, 'MUA RỒI THÌ PHẢI DÙNG CHO ĐÁNG', '#fff6e6', 50, 900); LT(f, 414.5, 960, 440, 'ĐÃ CHỜ LÂU THẾ RỒI, BỎ THÌ TIẾC', '#fff6e6', 50, 900); LARROW(960, 520, 960, 650, '#e8484c', 16); LT(f, 416.8, 960, 740, 'MUA THÊM ĐỂ CỨU CÁI ĐÃ MUA', '#ffd6d6', 54, 900); }),
  // ---------- CHAPTER 7 ----------
  [S(419.8), f => LCHAPTER(f, S(419.8), 7, '5 CÂU HỎI TỰ BẢO VỆ VÍ', LG)],
  SC(422.1, 429.2, LB, (f, a) => { LFLOOR(880); TI(700, 880, 0.97, { expr: 'sad', arms: 'hold', f }); sign(1300, 360, K(f, 422.3), ['BIẾT MẸO LÀ CHƯA ĐỦ'], 62); sign(1300, 560, K(f, 423.8), ['BIẾT MÀ VẪN MUA'], 56, RED); LT(f, 424.6, 1300, 720, 'MÌNH CŨNG VẬY', '#fff6e6', 52, 420); sign(960, 150, K(f, 425.8), ['VÀI CÂU HỎI NGAY LÚC CẦM MÓN ĐỒ'], 54); }),
  [S(429.2), f => LQ(f, 429.5, 1, ['NẾU KHÔNG GIẢM GIÁ,', 'MÌNH CÓ MUA KHÔNG?'], () => { LSHIRT(1170, 600, 1.2, '#6fb0d8'); LPRICE(1170, 790, 1.0, '99.000đ', '#fff6e6', 44, 260, 1); if (f >= S(432.4)) sign(1170, 120, K(f, 432.4), ['KHÔNG = MUA CẢM GIÁC GIẢM GIÁ'], 46, RED); }, LG)],
  [S(437.7), f => LQ(f, 438.0, 2, ['GIÁ GỐC AI ĐẶT RA?', 'CÓ THẬT KHÔNG?'], () => { LPRICE(1000, 640, 1.2, '299.000đ', '#fff6e6', 54, 320, 1); LT(f, 441.7, 1450, 640, 'SO VỚI NƠI KHÁC', '#cfeaff', 40, 360); LT(f, 442.9, 1250, 800, 'XEM GIÁ TUẦN TRƯỚC', '#c9f0c0', 40, 420); }, LB)],
  [S(444.8), f => LQ(f, 445.1, 3, ['CẦN NÓ TỪ TRƯỚC KHI VÀO,', 'HAY CHỈ KHI THẤY NÓ?'], () => { LT(f, 448.7, 1000, 640, 'NHU CẦU THẬT: CÓ TỪ TRƯỚC', '#c9f0c0', 44, 640); LT(f, 451.1, 1170, 800, 'NHU CẦU DO MUA SẮM TẠO RA: BIẾN MẤT SAU CỬA', '#ffd6d6', 38, 1000); }, LP)],
  [S(454.7), f => LQ(f, 455.0, 4, ['MỖI ĐƠN VỊ GIÁ BAO NHIÊU?'], () => { LT(f, 457.5, 880, 560, '2 GÓI LỚN', '#ffd6d6', 52, 380); LT(f, 458.0, 1440, 560, '1 GÓI VỪA', '#c9f0c0', 52, 380); LT(f, 459.8, 1170, 760, '1 TẶNG 1 CHƯA CHẮC RẺ HƠN MUA 2', '#fff6e6', 42, 940); }, LO)],
  [S(462.3), f => LQ(f, 462.6, 5, ['NẾU CHỜ MỘT NGÀY,', 'MÌNH CÒN MUỐN NÓ KHÔNG?'], () => { LCART(880, 620, 1.3); at(1400, 560, 1.0 * K(f, 465.6), () => { ell(0, 0, 90, 90, '#fff0c9', 9); ell(30, -10, 80, 80, '#2f2f4f', 0); }); LT(f, 465.6, 1170, 800, 'ĐỂ MÓN ĐỒ NẰM TRONG GIỎ QUA ĐÊM', '#fff6e6', 42, 800); LT(f, 467.9, 1170, 190, 'THỨ KHAO KHÁT SẼ NGUỘI SAU 1 GIẤC NGỦ', '#fff6e6', 40, 920); }, LN)],
  SC(471.7, 478.5, LY, (f, a) => { sign(960, 220, K(f, 471.8), ['KHÔNG CÂU NÀO BẢO TA ĐỪNG MUA'], 70); sign(960, 500, K(f, 474.7), ['CHỈ ĐỂ CHẮC RẰNG NGƯỜI QUYẾT ĐỊNH', 'LÀ MÌNH'], 60, GREEN); sign(960, 780, K(f, 476.8), ['KHÔNG PHẢI BẢNG GIÁ'], 78, RED); }),
  // ---------- ENDING ----------
  SC(478.5, 484.5, LO, (f, a) => { LFLOOR(870, '#c99a64'); TI(560, 880, 0.97, { expr: 'smug', arms: 'think', f }); at(1250, 680, 1, () => { box(-400, -40, 800, 40, 8, '#a8663c', 9); }); LSHIRT(1100, 580, .8 * K(f, 480.2), '#6fb0d8'); LSHIRT(1260, 580, .8 * K(f, 480.4), '#e8484c'); LSHIRT(1420, 580, .8 * K(f, 480.6), '#4c9a72'); for (let i = 0; i < 5; i++) if (f >= S(482.5 + i * .35)) big('✔', 920 + i * 100, 330, K(f, 482.5 + i * .35), 80, '#4c9a72'); sign(960, 140, K(f, 478.7), ['TÍ HỎI ĐỦ 5 CÂU'], 66); }),
  SC(484.5, 489.0, LG, (f, a) => { LFLOOR(870, '#7fb890'); const x = lerp(520, 1180, smooth(prog(f, S(484.6), S(487.4)))); TI(x, 880, 0.97, { expr: 'happy', arms: 'up', f, walk: f }); NA(1560, 880, 0.97, { expr: 'happy', arms: 'clap', f }); sign(960, 150, K(f, 485.9), ['TAY TRỐNG KHÔNG. RẤT TỰ HÀO'], 62, GREEN); }),
  SC(489.0, 495.8, LP, (f, a) => { LFLOOR(870, '#5a4a7a'); TI(660, 880, 0.97, { expr: 'shock', arms: 'hang', f }); NA(1500, 880, 0.97, { expr: 'smug', arms: 'point', f }); LTAG(1400, 330, K(f, 489.9), 'THẾ CÒN CÁI TÚI ĐÓ?', '#fff6e6', 46, 560); at(660, 640, 1.0 * K(f, 493.0), () => { poly([[-110, -60], [110, -60], [90, 120], [-90, 120]], '#f4a6b8', 9); limb([[-50, -60], [-30, -120], [30, -120], [50, -60]], INK, 8); words('CỬA HÀNG', 0, 40, 32, INK); words('BÊN CẠNH', 0, 80, 32, INK); }); }),
  SC(495.8, 500.6, LY, (f, a) => { LFLOOR(870, '#d9b07a'); LSHIRT(700, 480, 1.7 * K(f, 495.9), '#6fb0d8'); LSHIRT(1000, 480, 1.7 * K(f, 496.3), '#6fb0d8'); LPRICE(1450, 440, 1.2 * K(f, 497.6), '99.000đ', '#fff6e6', 56, 320); at(1450, 640, 1.2 * K(f, 499.3), () => { box(-230, -60, 460, 120, 26, '#e8484c', 9); big('MUA 1 TẶNG 1', 0, 0, 1, 56, '#fff'); }, -.04); }),
  SC(500.6, 507.6, LB, (f, a) => { sign(960, 260, K(f, 500.8), ['LẦN GẦN NHẤT BẠN MUA THỨ GÌ', 'VÌ GIẢM GIÁ MÀ KHÔNG CẦN?'], 56); sign(960, 600, K(f, 504.7), ['KỂ MÌNH NGHE Ở BÌNH LUẬN NHÉ'], 62, GREEN); LCART(560, 800, .8); LCOIN(1360, 790, 1.0, '', f); }),
  SC(507.6, 511.0, LN, (f, a) => { sign(960, 360, K(f, 507.8), ['NẾU KHÔNG GIẢM GIÁ,'], 90, { fill: '#fff0c9' }); sign(960, 640, K(f, 509.0), ['MÌNH CÓ MUA KHÔNG?'], 100, RED); }, [1.0, 1.1]),
];
film([...P1, ...P2, ...P3, ...P4], [S(42.8), S(119.9), S(196.7), S(271.8), S(320.1), S(373.9), S(419.8), S(478.5)]);
