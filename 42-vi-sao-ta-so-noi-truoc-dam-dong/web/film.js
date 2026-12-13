// Video 42 (landscape). Built from lib.js + head.js + p1..p4.js: run work/assemble.sh after editing parts.
// Video 42 (landscape) helpers. Copied from video 41, plus stage/speech props. All names start with L.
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
// ---- video 42 props ----
const LHEART = (x, y, s, f, rate = .5, col = '#e8484c') => at(x, y, s * (1 + .1 * Math.sin(f * rate)), () => { ell(-38, -20, 46, 46, col, 8); ell(38, -20, 46, 46, col, 8); poly([[-82, 0], [82, 0], [0, 100]], col, 8); ell(-38, -20, 40, 40, col, 0); ell(38, -20, 40, 40, col, 0); });
const LEYE = (x, y, s, dx = 6) => at(x, y, s, () => { ell(0, 0, 38, 28, '#fff', 6); ell(dx, 0, 13, 13, INK, 0); });
const LSPOT = (x, y, w = 300) => poly([[x - 50, y], [x + 50, y], [x + w, 880], [x - w, 880]], 'rgba(255,250,200,.30)', 0);
const LPAPER = (x, y, s, f, amp = 8) => at(x + Math.sin(f * 1.7) * amp, y + Math.cos(f * 2.1) * amp * .6, s, () => { box(-60, -80, 120, 160, 8, '#fff6e6', 7); for (let i = 0; i < 5; i++) limb([[-38, -50 + i * 26], [38, -50 + i * 26]], '#b8a890', 5); }, Math.sin(f * 1.3) * amp * .008);
const LHAIR = ['#2f2430', '#7a4a2a', '#d9a93a', '#5a3a6a', '#2f2430', '#a8663c'], LSHC = ['#4c9a72', '#6fb0d8', '#e8484c', '#7d6bb0', '#f6b04a', '#4c9a72'];
const LROW = (x, y, n, s = 1, gap = 120, seed = 0, hi = -1, f = 0) => { for (let i = 0; i < n; i++) { const px = x + i * gap, k = (i + seed) % 6; at(px, y, s, () => { box(-55, 44, 110, 150, 28, LSHC[k], 8); }); LHEAD(px, y, s, LHAIR[k]); if (i === hi) at(px, y + 4, s, () => { ctx.beginPath(); ctx.arc(0, 0, 78 + Math.sin(f * .2) * 4, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = '#4c9a72'; ctx.stroke(); }); } };
const LBREATH = (x, y, f, a) => { const ph = ((f - a) / 30) % 6, r = ph < 2 ? lerp(70, 170, smooth(ph / 2)) : lerp(170, 70, smooth((ph - 2) / 4)); ell(x, y, r, r, ph < 2 ? '#9fd8ff' : '#c9f0c0', 10); words(ph < 2 ? 'HÍT VÀO' : 'THỞ RA', x, y + 8, 44, INK); };
const LSTAIR = (f, ts, labels, from = 0) => { for (let i = 0; i < 5; i++) { const k = K(f, ts[i]); if (k <= 0) continue; const h = 120 + i * 85, x = 330 + i * 330; at(x, 830, k, () => { box(-150, -h, 300, h, 16, ['#fff6e6', '#f9e4b0', '#f6d27a', '#f6b04a', '#e8484c'][i], 9); big('' + (i + 1), 0, -h - 55, 1, 100, '#fff0c9'); words(labels[i][0], 0, -h + 50, 34, INK); words(labels[i][1], 0, -h + 92, 34, INK); }); } };
const LMIC = (x, y, s) => at(x, y, s, () => { limb([[0, 0], [0, 150]], INK, 18); ell(0, -30, 46, 56, '#c8c4d8', 9); });
const LSHIELD = (x, y, s) => at(x, y, s, () => poly([[-100, -110], [100, -110], [100, 20], [0, 130], [-100, 20]], '#6fb0d8', 10));
const LPHONE = (x, y, s) => at(x, y, s, () => { box(-26, -44, 52, 88, 10, '#3a3a5a', 7); box(-18, -34, 36, 60, 4, '#9fd8ff', 0); });
const LQ = (f, t0, n, q, extra, c) => { LBG(f, c); big('' + n, 360, 420, K(f, t0), 360, '#fff0c9', -.03); sign(1170, 330, K(f, t0 + .3), q, 56); if (extra) extra(); };
const S = t => Math.round(t * 30);
const K = (f, t) => pop(f, S(t));
const SC = (t0, t1, bg, fn, z = [1.0, 1.05]) => [S(t0), f => { const a = S(t0), b = S(t1); const cam = LCAM(f, a, b, z[0], z[1]); LBG(f, bg); view(cam, 1, () => fn(f, a, b)); }];
const SG = (f, t, lines, size, o, y) => sign(LCX, y || (lines.length > 1 ? 170 : 120), K(f, t), lines, size, o);
// Part 1: hook (0:00) and chapter 1 "cơ thể báo động" (38.6).
const P1 = [
  SC(0, 4.2, LY, (f, a) => { LFLOOR(870, '#d9b07a'); NA(520, 880, 1.0, { expr: 'strain', arms: 'hold', f }); LPAPER(760, 640, 1.2, f, 10); sweat(560, 520, f); LROW(1180, 760, 5, .9, 130, 0); LTOP(f, 3, ['NA ĐỨNG TRƯỚC LỚP'], 72); LT(f, 2.8, 1080, 560, 'XẤP GIẤY ĐANG RUN', '#fff6e6', 44, 520); }, [1.1, 1.0]),
  SC(4.2, 8.3, LB, (f, a) => { for (let r = 0; r < 3; r++) LROW(260 + r * 40, 420 + r * 190, 7, .85 + r * .1, 230 - r * 14, r * 2, -1, f); LTOP(f, S(4.4), ['DƯỚI LỚP CÓ 20 NGƯỜI'], 72); LT(f, 6.8, 960, 790, 'VÀ KHÔNG AI NÓI GÌ', '#ffd6d6', 52, 560); }),
  SC(8.3, 11.0, LN, (f, a) => { LFLOOR(870, '#3b3b60'); NA(960, 880, 1.15, { expr: 'shock', arms: 'hold', f }); LPAPER(1230, 640, 1.2, f, 12); big('...', 1280, 400, K(f, 9.2), 160, '#fff0c9'); LT(f, 9.2, 960, 230, 'KHÔNG CÓ TIẾNG NÀO THOÁT RA', '#fff6e6', 52, 700); }, [1.0, 1.12]),
  SC(11.0, 14.3, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); NA(960, 880, 1.0, { expr: 'strain', arms: 'hang', f }); sweat(1010, 500, f); LT(f, 11.2, 960, 130, 'TRONG ĐẦU NA CHỈ CÒN MỘT CÂU', '#fff6e6', 46, 700); LT(f, 12.5, 960, 250, 'AI CŨNG THẤY MÌNH ĐANG RUN', '#ffd6d6', 56, 760); for (const dx of [-420, -210, 210, 420]) LEYE(960 + dx, 560 + Math.abs(dx) * .2, K(f, 12.6 + Math.abs(dx) / 700), dx < 0 ? 12 : -12); }),
  SC(14.3, 16.8, LG, (f, a) => { LFLOOR(870, '#7fb890'); NA(560, 880, 1.0, { expr: 'strain', arms: 'hold', f }); TI(1380, 880, 1.0, { expr: 'happy', arms: 'thumb', f }); LT(f, 14.5, 1380, 140, 'TÍ NGỒI HÀNG ĐẦU', '#fff6e6', 46, 440); LT(f, 15.2, 1380, 250, 'GIƠ HAI NGÓN TAY CÁI', '#c9f0c0', 44, 540); }),
  SC(16.8, 19.3, LR, (f, a) => { LFLOOR(870, '#a83c40'); NA(960, 880, 1.2, { expr: 'strain', arms: 'hang', f }); sweat(900, 470, f); sweat(1030, 470, f, 2); LHEART(1500, 520, 1.3, f, .9); LT(f, 17.6, 960, 110, 'CÀNG NHÌN TÍ, CÀNG RUN', '#fff6e6', 58, 700); }, [1.0, 1.1]),
  SC(19.3, 27.2, LB, (f, a) => { SG(f, 19.4, ['VÌ SAO NÓI TRƯỚC ĐÁM ĐÔNG ĐÁNG SỢ ĐẾN THẾ?'], 62, {}, 130); LT(f, 24.3, 450, 460, 'VIẾT THÊM 10 TRANG BÀI', '#c9f0c0', 42, 560); LT(f, 25.4, 1470, 460, 'ĐỨNG NÓI 10 PHÚT', '#ffd6d6', 42, 520); LPAPER(450, 700, 1.6, f, 0); LPAPER(550, 720, 1.6, f, 0); LMIC(1470, 640, 1.6); big('THÀ', 960, 470, K(f, 23.2), 80, '#fff0c9', -.06); big('HƠN', 960, 600, K(f, 24.9), 70, '#fff0c9', .05); }),
  SC(27.2, 33.3, LO, (f, a) => { LFLOOR(870, '#d9b07a'); NA(560, 880, 1.0, { expr: 'happy', arms: 'hold', f }); TI(1300, 880, 1.0, { expr: 'happy', arms: 'hang', f }); LT(f, 27.4, 960, 130, 'HÔM NAY: ĐI TÌM CÂU TRẢ LỜI', '#fff6e6', 56, 760); LT(f, 30.2, 960, 250, 'VÀ: ĐỨNG LÊN MÀ KHÔNG SẮP NGẤT', '#c9f0c0', 52, 860); }),
  SC(33.3, 38.6, LG, (f, a) => { SG(f, 33.4, ['LỘ TRÌNH 5 BẬC'], 80, {}, 140); LSTAIR(f, [34.5, 35.0, 35.4, 35.9, 36.4], [['MỘT', 'MÌNH'], ['NÓI VỚI', 'BẠN'], ['NÓI VỚI', '3-4 NGƯỜI'], ['PHÁT BIỂU', 'MỘT CÂU'], ['MỘT BÀI', 'HOÀN CHỈNH']]); }),
  // ---------- CHAPTER 1 ----------
  [S(38.6), f => LCHAPTER(f, S(38.6), 1, 'CƠ THỂ BÁO ĐỘNG', LG)],
  SC(40.6, 47.0, LR, (f, a) => { LFLOOR(870, '#a83c40'); NA(520, 880, 1.0, { expr: 'strain', arms: 'hang', f }); LHEART(1000, 560, 1.9, f, 1.0); SG(f, 40.8, ['CƠ THỂ BẬT BÁO ĐỘNG'], 72, {}, 140); LT(f, 43.6, 1540, 300, 'TIM ĐẬP NHANH', '#fff6e6', 44, 440); LT(f, 44.3, 1540, 430, 'TAY RUN', '#fff6e6', 44, 440); LT(f, 44.9, 1540, 560, 'MIỆNG KHÔ', '#fff6e6', 44, 440); LT(f, 45.8, 1540, 690, 'GIỌNG MÉO ĐI', '#fff6e6', 44, 440); }),
  SC(47.0, 54.7, LB, (f, a) => { SG(f, 47.1, ['PHẢN ỨNG CHIẾN HAY CHẠY'], 72, {}, 130); at(480, 520, 1.4 * K(f, 48.8), () => { poly([[0, -150], [150, 100], [-150, 100]], '#ffd24a', 12); big('!', 0, 10, 1, 150, '#e8484c'); }); LT(f, 49.0, 480, 750, 'NGUY HIỂM THẬT', '#ffd6d6', 48, 460); big('=', 960, 520, K(f, 51.0), 180, '#fff0c9'); LROW(1280, 520, 3, 1.0, 150, 1, -1, f); for (let i = 0; i < 3; i++) LEYE(1280 + i * 150, 520 + 6, K(f, 52.5) * .9, -10); LT(f, 52.6, 1430, 750, '20 CẶP MẮT ĐANG NHÌN', '#fff6e6', 46, 560); }),
  SC(54.7, 57.5, LR, (f, a) => { LHEART(960, 520, 2.4, f, 1.1); sign(960, 800, K(f, 54.9), ['CÓ CHUYỆN QUAN TRỌNG ĐANG XẢY RA!'], 62, RED); }, [1.0, 1.1]),
  SC(57.5, 66.6, LP, (f, a) => { SG(f, 57.6, ['MỘT GIẢ THUYẾT'], 80, { fill: '#ffe9b0' }, 130); for (let i = 0; i < 6; i++) { const ang = i / 6 * TAU, px = 620 + Math.cos(ang) * 240, py = 580 + Math.sin(ang) * 170; if (i === 5 && f >= S(62.4)) { const p = smooth(prog(f, S(62.4), S(63.8))); LPERSON(px + p * 560, py + p * 40, 1.5, '#e8484c'); } else LPERSON(px, py, K(f, 60.4 + i * .1) * 1.5, ['#4c9a72', '#6fb0d8', '#f6b04a', '#7d6bb0', '#4c9a72'][i]); } LT(f, 60.4, 620, 300, 'TỔ TIÊN SỐNG THEO BẦY', '#fff6e6', 44, 520); LT(f, 63.6, 1450, 600, 'BỊ ĐẨY RA NGOÀI', '#ffd6d6', 48, 520); LT(f, 64.6, 1300, 760, 'TỪNG NGUY HIỂM ĐẾN TÍNH MẠNG', '#ffd6d6', 44, 760); }),
  SC(66.6, 72.8, LB, (f, a) => { LBRAIN(960, 560, 1.7, f, 'worry'); for (let i = 0; i < 6; i++) { const ang = i / 6 * TAU + .3; LEYE(960 + Math.cos(ang) * 520, 560 + Math.sin(ang) * 230, K(f, 67.6 + i * .2) * 1.1, -Math.cos(ang) * 14); } LT(f, 66.8, 960, 190, 'NÃO VẪN NHẠY VỚI ÁNH MẮT NGƯỜI KHÁC', '#fff6e6', 46, 900); LT(f, 69.1, 960, 810, 'ĐÂY CHỈ LÀ GIẢ THUYẾT, CHƯA CHỨNG MINH CHẮC', '#ffe9b0', 44, 900); }),
  SC(72.8, 83.1, LG, (f, a) => { LFLOOR(880, '#7fb890'); NA(560, 880, 1.0, { expr: 'happy', arms: 'up', f }); LSHIELD(1360, 580, 1.6 * K(f, 79.5)); LT(f, 72.9, 960, 170, 'SỢ NÓI TRƯỚC ĐÁM ĐÔNG LÀ BÌNH THƯỜNG', '#fff6e6', 52, 980); LT(f, 77.6, 1360, 320, 'KHÔNG PHẢI KÉM TỰ TIN', '#ffd6d6', 44, 560); LT(f, 79.6, 1360, 780, 'CƠ THỂ ĐANG BẢO VỆ BẠN', '#c9f0c0', 46, 600); LT(f, 81.5, 1360, 650, '(HƠI QUÁ TAY)', '#fff6e6', 42, 380); }),
  SC(83.1, 89.2, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(560, 880, 1.0, { expr: 'shock', arms: 'hang', f }); NA(1360, 880, 1.0, { expr: 'smug', arms: 'point', f }); LT(f, 83.8, 560, 200, 'MÌNH NÊN LÀM GÌ VỚI TIM NÀY?', '#fff6e6', 40, 640); LT(f, 86.9, 1360, 200, 'ĐỂ KỂ CẬU VÀI THÍ NGHIỆM', '#c9f0c0', 42, 600); }),
];
// Part 2: chapter 2 "ánh đèn sân khấu" (89.2) and chapter 3 "ảo tưởng trong suốt" (148.2).
const P2 = [
  [S(89.2), f => LCHAPTER(f, S(89.2), 2, 'ÁNH ĐÈN SÂN KHẤU', LP)],
  SC(91.3, 98.4, LP, (f, a) => { SG(f, 91.4, ['NĂM 2000'], 90, {}, 130); for (const [i, n, t] of [[0, 'GILOVICH', 92.0], [1, 'MEDVEC', 93.9], [2, 'SAVITSKY', 94.5]]) { LHEAD(560 + i * 400, 520, 2.6 * K(f, t), LHAIR[i]); LT(f, t, 560 + i * 400, 730, n, '#fff6e6', 38, 280); } LT(f, 95.6, 960, 840, 'MỘT THÍ NGHIỆM RẤT VUI', '#c9f0c0', 44, 640); }),
  SC(98.4, 103.3, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(620, 880, 1.0, { expr: 'strain', arms: 'hang', f }); LSHIRT(1300, 520, 2.0 * K(f, 98.6), '#a8d8f0'); big('♪', 1300, 540, K(f, 99.2), 160, '#e8484c'); LT(f, 99.6, 1300, 260, 'ÁO IN CA SĨ KHÁ CŨ', '#fff6e6', 46, 560); LT(f, 101.2, 1300, 800, 'LOẠI ÁO AI MẶC CŨNG THẤY NGẠI', '#ffd6d6', 44, 780); sweat(660, 500, f); }),
  SC(103.3, 110.1, LB, (f, a) => { LFLOOR(870); at(250, 780, 1.0, () => { box(-110, -300, 220, 560, 14, '#a8663c', 9); ell(60, -20, 12, 12, '#ffe45e', 4); }); TI(300, 880, .9, { expr: 'strain', arms: 'hang', f }); LROW(760, 700, 6, 1.1, 190, 2, -1, f); LT(f, 104.2, 1000, 230, 'MỘT PHÒNG ĐẦY NGƯỜI LẠ', '#fff6e6', 48, 640); LT(f, 107.6, 1300, 400, 'BẠN NGHĨ BAO NHIÊU NGƯỜI NHẬN RA ÁO?', '#ffe9b0', 44, 900); }),
  SC(110.1, 118.5, LG, (f, a) => { LT(f, 110.2, 420, 260, 'NGƯỜI MẶC ĐOÁN', '#fff6e6', 44, 400); LBAR(1300, 260, 880, 70, smooth(prog(f, S(110.4), S(112.0))) * .5, '#e8484c'); LT(f, 111.0, 1300, 360, 'KHOẢNG MỘT NỬA', '#ffd6d6', 42, 460); LT(f, 112.4, 420, 560, 'THỰC TẾ ĐẾM ĐƯỢC', '#fff6e6', 44, 400); LBAR(1300, 560, 880, 70, smooth(prog(f, S(112.6), S(114.6))) * .21, '#4c9a72'); LT(f, 113.6, 1300, 660, 'KHOẢNG MỘT PHẦN NĂM', '#c9f0c0', 42, 560); sign(960, 800, K(f, 116.4), ['THẤP HƠN NHIỀU SO VỚI DỰ ĐOÁN'], 56, RED); }),
  SC(118.5, 125.3, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); LSPOT(960, 40, 320); NA(960, 880, 1.0, { expr: 'strain', arms: 'hang', f }); LT(f, 118.7, 960, 140, 'HIỆU ỨNG ÁNH ĐÈN SÂN KHẤU', '#fff6e6', 52, 800); LT(f, 121.6, 470, 480, 'TA TƯỞNG CÓ ĐÈN CHIẾU VÀO MÌNH', '#fff6e6', 34, 600); LT(f, 123.5, 1420, 480, 'VÀ AI CŨNG NHÌN THẤY', '#ffd6d6', 40, 560); }),
  SC(125.3, 136.8, LB, (f, a) => { LFLOOR(870); for (const [i, t, txt] of [[0, 128.2, 'MÌNH TRÔNG THẾ NÀO?'], [1, 129.8, 'QUÊN ĐÓNG CỬA SỔ RỒI'], [2, 131.6, 'TỐI NAY ĂN GÌ NHỈ?']]) { const x = 360 + i * 600; LSPOT(x, 600, 140); LROW(x, 700, 1, 1.5, 0, i + 1); LT(f, t, x, 500, txt, '#fff6e6', 32, 400); } SG(f, 125.4, ['AI CŨNG BẬN CHIẾU ĐÈN VÀO CHÍNH HỌ'], 54, {}, 130); sign(960, 270, K(f, 133.5), ['BẠN VẤP MỘT CHỮ?'], 56, RED); LT(f, 134.8, 960, 390, 'CÓ KHI CHẲNG AI NGHE THẤY', '#c9f0c0', 46, 700); }),
  SC(136.8, 148.2, LG, (f, a) => { LFLOOR(880, '#7fb890'); TI(330, 880, 1.0, { expr: 'shock', arms: 'think', f }); for (const [i, t, txt] of [[0, 138.1, 'XEM ĐIỆN THOẠI'], [1, 139.8, 'NHÌN TRẦN NHÀ'], [2, 141.4, 'NGỦ GẬT']]) { const x = 800 + i * 420; LROW(x, 700, 1, 1.5, 0, i + 2); LT(f, t, x, 430, txt, '#fff6e6', 38, 380); } LPHONE(800, 790, 1.6 * K(f, 138.1)); big('Zzz', 1640, 590 - Math.sin(f * .1) * 10, K(f, 141.6), 70, '#fff0c9'); LT(f, 143.9, 420, 300, 'ƠI, ĐÂU CÓ AI NHÌN NA ĐÂU', '#fff6e6', 36, 600); LT(f, 146.4, 1380, 250, 'CẬU NHÌN TỚ THÔI CŨNG ĐỦ RỒI', '#ffd6d6', 38, 640); }),
  // ---------- CHAPTER 3 ----------
  [S(148.2), f => LCHAPTER(f, S(148.2), 3, 'ẢO TƯỞNG TRONG SUỐT', LB)],
  SC(150.5, 158.1, LB, (f, a) => { LFLOOR(870); NA(540, 880, 1.05, { expr: 'strain', arms: 'hang', f }); LHEART(540, 740, .6, f, 1.0); for (let i = 0; i < 3; i++) { LEYE(1150 + i * 150, 560, K(f, 153.0 + i * .3) * 1.2, -14); } big('THẤY HẾT!', 1300, 700, K(f, 153.8), 80, '#e8484c', -.05); LT(f, 150.7, 960, 160, 'MỌI NGƯỜI THẤY HẾT SỰ RUN RẨY?', '#fff6e6', 50, 860); LT(f, 155.7, 960, 300, 'NHƯ BÊN TRONG TA LÀ KÍNH TRONG SUỐT', '#ffe9b0', 44, 860); }),
  SC(158.1, 168.7, LY, (f, a) => { SG(f, 158.2, ['NĂM 2003'], 80, {}, 120); LT(f, 159.6, 960, 260, 'SAVITSKY & GILOVICH', '#fff6e6', 44, 560); LHEAD(300, 560, 2.6, INK); LHEAD(1620, 560, 2.6, '#7a4a2a'); LT(f, 162.6, 300, 770, 'NÓI MỘT BÀI NGẮN', '#c9f0c0', 40, 440); LT(f, 164.6, 960, 450, 'TỰ CHẤM: MÌNH CĂNG THẲNG ĐẾN MỨC NÀO?', '#fff6e6', 40, 900); LT(f, 166.9, 960, 600, 'NGƯỜI NGHE CÓ NHÌN RA KHÔNG?', '#ffd6d6', 42, 780); LT(f, 168.0, 1620, 770, 'NGƯỜI NGHE', '#cfeaff', 40, 440); }),
  SC(168.7, 177.9, LG, (f, a) => { LT(f, 168.8, 1700, 120, '(MINH HỌA)', '#fff6e6', 34, 260); LT(f, 169.0, 470, 330, 'NGƯỜI NÓI TƯỞNG', '#fff6e6', 46, 460); LBAR(1190, 330, 960, 70, smooth(prog(f, S(171.6), S(173.4))) * .85, '#e8484c'); LT(f, 169.8, 470, 540, 'NGƯỜI NGHE THẤY', '#fff6e6', 46, 460); LBAR(1190, 540, 960, 70, smooth(prog(f, S(172.2), S(174.0))) * .4, '#4c9a72'); sign(960, 780, K(f, 174.1), ['RUN BÊN TRONG KHÓ THẤY HƠN TA TƯỞNG'], 54, GREEN); }),
  SC(177.9, 190.1, LP, (f, a) => { SG(f, 178.0, ['ĐIỀU THÚ VỊ NHẤT'], 66, {}, 120); LT(f, 179.7, 960, 280, 'MỘT NHÓM ĐƯỢC BÁO TRƯỚC:', '#fff6e6', 46, 700); LT(f, 181.5, 960, 420, 'BẠN TRÔNG KHÔNG CĂNG THẲNG NHƯ BẠN NGHĨ ĐÂU', '#ffe9b0', 46, 1100); LT(f, 183.7, 560, 600, 'NÓI TỰ NHIÊN HƠN', '#c9f0c0', 46, 520); LT(f, 185.3, 1360, 600, 'ĐƯỢC ĐÁNH GIÁ TỐT HƠN', '#c9f0c0', 46, 600); sign(960, 790, K(f, 187.0), ['MỘT CÂU TRẤN AN, DỰA TRÊN SỰ THẬT'], 56, RED); }),
  SC(190.1, 199.6, LB, (f, a) => { LFLOOR(870); NA(960, 880, 1.0, { expr: f > S(195.4) ? 'happy' : 'flat', arms: 'hang', f }); sign(960, 110, K(f, 190.3), ['KHI SẮP ĐỨNG LÊN, NHẮC MÌNH:'], 52); sign(960, 240, K(f, 192.9), ['BÊN TRONG MÌNH RUN NHIỀU HƠN', 'BÊN NGOÀI NGƯỜI TA THẤY'], 56, GREEN); LT(f, 196.9, 1500, 600, 'TAY VẪN RUN, NHƯNG ÍT HƠN NA TƯỞNG', '#fff6e6', 36, 700); }),
];
// Part 3: chapter 4 "gọi tên cảm xúc" (199.6) and chapter 5 "chuẩn bị" (257.0).
const P3 = [
  [S(199.6), f => LCHAPTER(f, S(199.6), 4, 'GỌI TÊN CẢM XÚC', LR)],
  SC(202.0, 208.9, LR, (f, a) => { LHEART(620, 540, 2.3, f, 1.0); SG(f, 202.1, ['TRÁI TIM ĐANG ĐẬP'], 72, {}, 130); LT(f, 204.0, 1450, 340, 'ALISON WOOD BROOKS', '#fff6e6', 46, 560); LT(f, 207.0, 1450, 500, 'KHOẢNG NĂM 2014', '#fff6e6', 46, 460); }),
  SC(208.9, 214.2, LO, (f, a) => { for (const [i, t, ttl] of [[0, 208.9, 'HÁT KARAOKE'], [1, 211.1, 'NÓI THUYẾT PHỤC'], [2, 212.3, 'TOÁN KHÓ, CÓ GIỜ']]) { const x = 440 + i * 520; at(x, 520, K(f, t), () => { box(-210, -200, 420, 400, 30, '#fff6e6', 9); words(ttl, 0, 140, 38, INK); }); if (i === 0) big('♪', x, 480, K(f, t), 170, '#e8484c'); if (i === 1) LMIC(x, 400, 1.2 * K(f, t)); if (i === 2) big('7×8=?', x, 480, K(f, t), 90, '#4c9a72'); } SG(f, 209.0, ['BA VIỆC DƯỚI ÁP LỰC'], 62, {}, 130); }),
  SC(214.2, 222.6, LB, (f, a) => { SG(f, 214.3, ['TRƯỚC MỖI VIỆC, TỰ NÓI THÀNH TIẾNG'], 56, {}, 130); for (const [i, t, txt, col] of [[0, 217.0, 'TÔI ĐANG PHẤN KHÍCH', '#c9f0c0'], [1, 219.5, 'TÔI ĐANG BÌNH TĨNH', '#cfeaff'], [2, 220.8, 'KHÔNG NÓI GÌ', '#e8e4ee']]) { const x = 400 + i * 560; LHEAD(x, 620, 2.4 * K(f, t - .6), LHAIR[i]); LT(f, t, x, 400, txt, col, 38, 460); } }),
  SC(222.6, 229.3, LG, (f, a) => { LHEAD(960, 560, 3.0, INK); big('✔', 1360, 480, K(f, 223.4), 200, '#fff0c9'); LT(f, 222.8, 960, 220, 'NHÓM NÓI "TÔI ĐANG PHẤN KHÍCH"', '#c9f0c0', 46, 800); LT(f, 223.7, 960, 800, 'THƯỜNG LÀM TỐT HƠN', '#fff6e6', 52, 640); LT(f, 225.5, 480, 480, 'THUYẾT PHỤC HƠN', '#fff6e6', 42, 420); LT(f, 227.0, 480, 620, 'TỰ TIN HƠN', '#fff6e6', 42, 420); }),
  SC(229.3, 241.0, LP, (f, a) => { LHEART(560, 520, 1.5, f, 1.0); LHEART(1360, 520, 1.5, f, 1.0, '#ff8a3d'); LT(f, 231.6, 560, 720, 'LO LẮNG', '#ffd6d6', 48, 360); LT(f, 232.2, 1360, 720, 'PHẤN KHÍCH', '#ffe9b0', 48, 380); big('=', 960, 520, K(f, 233.0), 160, '#fff0c9'); SG(f, 229.4, ['CƠ THỂ ĐỀU TỈNH TÁO, TIM ĐẬP NHANH'], 54, {}, 130); LT(f, 236.4, 560, 840, 'ÉP MÌNH BÌNH TĨNH: KHÓ', '#ffd6d6', 38, 520); LT(f, 238.6, 1360, 840, 'ĐỔI TÊN SANG PHẤN KHÍCH: DỄ HƠN', '#c9f0c0', 38, 700); }),
  SC(241.0, 249.1, LY, (f, a) => { SG(f, 241.1, ['NÓI THẬT: THÍ NGHIỆM KHÁ NHỎ'], 64, {}, 130); LT(f, 243.8, 960, 340, 'CHỈ THỬ VỚI NHỮNG VIỆC NGẮN', '#fff6e6', 50, 760); LT(f, 245.6, 960, 500, 'KHÔNG PHẢI THUỐC CHỮA BÁCH BỆNH', '#ffd6d6', 50, 860); sign(960, 720, K(f, 247.7), ['NHƯNG ĐÁNG THỬ'], 80, GREEN); big('✔', 1560, 720, K(f, 248.0), 120, '#4c9a72'); }),
  SC(249.1, 257.0, LG, (f, a) => { LFLOOR(870, '#7fb890'); TI(560, 880, 1.0, { expr: 'shock', arms: 'hang', f }); NA(1360, 880, 1.0, { expr: 'happy', arms: 'hold', f }); LPAPER(1500, 660, .9, f, 3); LT(f, 250.9, 1360, 250, 'MÌNH ĐANG PHẤN KHÍCH', '#c9f0c0', 44, 560); LT(f, 252.8, 560, 250, 'CẬU NÓI GÌ ĐẤY?', '#fff6e6', 44, 480); LT(f, 254.9, 960, 130, 'TỚ ĐANG ĐỔI TÊN CHO CÁI TIM CỦA TỚ', '#fff6e6', 42, 800); LHEART(1750, 250, .6 * K(f, 255.4), f, 1.0); }),
  // ---------- CHAPTER 5 ----------
  [S(257.0), f => LCHAPTER(f, S(257.0), 5, 'CHUẨN BỊ ĐÚNG CÁCH', LO)],
  SC(260.1, 265.5, LB, (f, a) => { SG(f, 260.2, ['KHÔNG CẦN HỌC THUỘC CẢ BÀI'], 66, {}, 130); for (let i = 0; i < 3; i++) LPAPER(660 + i * 70, 560 + i * 20, 2.2, f, 0); cross(f, S(261.0), 730, 580, 180); LT(f, 262.6, 1400, 480, 'QUÊN MỘT CHỮ', '#ffd6d6', 48, 460); big('?', 1400, 640, K(f, 263.4), 200, '#e8484c'); LT(f, 264.2, 1400, 790, 'LÀ DỄ HOẢNG', '#ffd6d6', 48, 460); }),
  SC(265.5, 277.1, LP, (f, a) => { LQ(f, 267.1, 1, ['CÂU MỞ ĐẦU'], () => { LT(f, 265.6, 960, 120, 'CHUẨN BỊ ĐÚNG BA THỨ', '#fff6e6', 44, 600); LT(f, 268.7, 1170, 520, 'THUỘC LÒNG CÂU ĐẦU VÀ CÂU CUỐI', '#c9f0c0', 44, 900); LT(f, 271.4, 1170, 660, '10 GIÂY ĐẦU LÀ KHÓ NHẤT', '#ffd6d6', 44, 720); LT(f, 274.5, 1170, 800, 'CÓ CÂU ĐẦU = CÓ CHỖ BÁM', '#fff6e6', 44, 720); }, LP); }),
  SC(277.1, 284.7, LO, (f, a) => { LQ(f, 277.1, 2, ['BA Ý CHÍNH'], () => { for (let i = 0; i < 3; i++) at(900 + i * 300, 560, K(f, 278.6 + i * .3), () => { box(-120, -90, 240, 180, 24, '#fff6e6', 9); big('' + (i + 1), 0, -10, 1, 90, '#e8484c'); }); LT(f, 279.3, 1170, 740, 'MỖI Ý MỘT VÍ DỤ', '#c9f0c0', 44, 560); LT(f, 281.9, 1170, 850, 'QUÊN GIỮA CHỪNG → NHỚ LẠI Ý CHÍNH', '#fff6e6', 38, 900); }, LO); }),
  SC(284.7, 292.3, LG, (f, a) => { LQ(f, 284.7, 3, ['LUYỆN THÀNH TIẾNG'], () => { LT(f, 286.6, 1170, 500, 'ĐỌC THẦM ≠ NÓI RA MIỆNG', '#ffd6d6', 46, 760); LCLOCKD(900, 700, 1.0 * K(f, 289.7), '10:00'); LMIC(1580, 580, 1.0 * K(f, 288.8)); LT(f, 290.0, 1170, 830, 'NÓI TO, BẤM GIỜ, VÀI LẦN TRƯỚC KHI LÊN', '#fff6e6', 38, 900); }, LG); }),
  SC(292.3, 301.8, LB, (f, a) => { SG(f, 292.4, ['MẸO THỞ: HÍT NGẮN, THỞ RA DÀI'], 62, {}, 130); LBREATH(960, 520, f, a); LT(f, 297.6, 960, 790, 'THỞ RA DÀI GIÚP CƠ THỂ BỚT CĂNG', '#c9f0c0', 46, 860); LT(f, 299.8, 330, 520, 'LÀM VÀI LẦN', '#fff6e6', 40, 360); LT(f, 300.2, 1590, 520, 'TRƯỚC KHI LÊN', '#fff6e6', 40, 360); }),
  SC(301.8, 312.5, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(560, 880, 1.0, { expr: f > S(307.6) ? 'shock' : 'strain', arms: 'hang', f }); NA(1360, 880, 1.0, { expr: 'smug', arms: 'point', f }); LT(f, 302.9, 560, 150, 'TÍ HÍT VÀO… THỞ RA… RẤT LÂU', '#fff6e6', 38, 640); LT(f, 305.7, 1360, 150, 'CẬU ỔN KHÔNG?', '#fff6e6', 42, 420); LT(f, 308.5, 560, 260, 'ỔN. HƠI CHÓNG MẶT THÔI', '#ffd6d6', 40, 560); LT(f, 310.6, 1360, 260, 'THỞ RA DÀI, ĐÂU PHẢI NÍN THỞ', '#c9f0c0', 36, 700); sweat(500, 470, f); }),
];
// Part 4: chapter 6 "bốn lỗi" (312.5), chapter 7 "lộ trình" (360.8) and ending (390.0).
const P4 = [
  [S(312.5), f => LCHAPTER(f, S(312.5), 6, 'BỐN LỖI HAY GẶP', LR)],
  SC(314.1, 320.2, LR, (f, a) => { LQ(f, 314.1, 1, ['CỐ GẮNG THẬT HOÀN HẢO'], () => { LT(f, 316.4, 1170, 560, 'KHÔNG AI NHỚ BÀI NÓI HOÀN HẢO', '#ffd6d6', 46, 900); LT(f, 318.3, 1170, 720, 'NGƯỜI TA NHỚ BÀI NÓI CHÂN THẬT', '#c9f0c0', 46, 900); }, LR); }),
  SC(320.2, 331.5, LB, (f, a) => { LQ(f, 320.2, 2, ['XIN LỖI NGAY TỪ ĐẦU'], () => { LT(f, 322.5, 1170, 520, '"XIN LỖI, MÌNH HƠI RUN, MÌNH KHÔNG GIỎI NÓI"', '#ffd6d6', 40, 1100); LT(f, 325.3, 1170, 670, 'NGƯỜI NGHE CHÚ Ý ĐẾN ĐIỀU HỌ CÓ THỂ CHƯA THẤY', '#fff6e6', 38, 1100); LT(f, 328.9, 1170, 810, 'CỨ VÀO THẲNG NỘI DUNG', '#c9f0c0', 46, 640); }, LB); }),
  SC(331.5, 338.5, LP, (f, a) => { LQ(f, 331.5, 3, ['NHÌN XUỐNG GIẤY', 'HOẶC NHÌN VÀO KHOẢNG KHÔNG'], () => { LPAPER(900, 620, 1.6, f, 0); LT(f, 334.8, 1300, 540, 'CHỌN MỘT NGƯỜI ĐANG GẬT ĐẦU', '#c9f0c0', 42, 800); LROW(1180, 720, 3, 1.1, 190, 1, 1, f); }, LP); }),
  SC(338.5, 346.4, LG, (f, a) => { SG(f, 338.6, ['NÓI VỚI NGƯỜI ĐÓ, RỒI CHUYỂN SANG NGƯỜI KHÁC'], 50, {}, 130); const hi = f < S(340.0) ? 1 : f < S(342.5) ? 3 : 4; LROW(360, 560, 5, 1.6, 300, 0, hi, f); LT(f, 341.5, 960, 250, 'NHÌN MẮT TỪNG NGƯỜI', '#fff6e6', 46, 600); LT(f, 344.0, 960, 370, 'HỌ CHỈ LÀ NHỮNG CON NGƯỜI', '#c9f0c0', 46, 740); }),
  SC(346.4, 351.2, LN, (f, a) => { LQ(f, 346.4, 4, ['SỢ IM LẶNG'], () => { LT(f, 348.3, 1170, 540, 'QUÊN Ý → VỘI LẤP BẰNG: Ừ, À, Ờ', '#ffd6d6', 46, 900); big('Ừ', 900, 720, K(f, 348.9), 110, '#fff0c9', -.1); big('À', 1100, 740, K(f, 350.0), 110, '#fff0c9', .1); big('Ờ', 1300, 720, K(f, 350.5), 110, '#fff0c9', -.05); }, LN); }),
  SC(351.2, 360.8, LY, (f, a) => { LCLOCKD(560, 420, 1.0 * K(f, 351.4), '00:03'); LT(f, 351.4, 560, 250, 'KHOẢNG DỪNG 2-3 GIÂY', '#fff6e6', 44, 560); LT(f, 352.9, 560, 600, 'NGƯỜI NGHE: ĐANG SUY NGHĨ', '#c9f0c0', 40, 620); LCLOCKD(1360, 420, 1.0 * K(f, 355.2), '99:99'); LT(f, 355.2, 1360, 250, 'VỚI TA', '#fff6e6', 44, 360); LT(f, 355.9, 1360, 600, 'DÀI NHƯ MỘT THẾ KỶ', '#ffd6d6', 42, 560); sign(960, 790, K(f, 357.6), ['DỪNG, HÍT MỘT HƠI, NHÌN Ý CHÍNH, NÓI TIẾP'], 50, GREEN); }),
  // ---------- CHAPTER 7 ----------
  [S(360.8), f => LCHAPTER(f, S(360.8), 7, 'LỘ TRÌNH 5 BẬC', LG)],
  SC(363.4, 371.9, LG, (f, a) => { SG(f, 363.5, ['KHÔNG AI BẮT TA NHẢY LÊN SÂN KHẤU LỚN NGAY'], 50, {}, 120); LSTAIR(f, [365.7, 368.5, 999, 999, 999], [['MỘT MÌNH,', 'TRƯỚC GƯƠNG'], ['NÓI VỚI', 'BẠN THÂN'], ['NÓI VỚI', '3-4 NGƯỜI'], ['PHÁT BIỂU', 'MỘT CÂU'], ['MỘT BÀI', 'HOÀN CHỈNH']]); }),
  SC(371.9, 381.1, LB, (f, a) => { SG(f, 372.0, ['HỌP NHÓM NHỎ → CUỘC HỌP LỚN → CẢ BÀI'], 50, {}, 120); LSTAIR(f, [0, 0, 372.6, 375.4, 378.5], [['MỘT MÌNH,', 'TRƯỚC GƯƠNG'], ['NÓI VỚI', 'BẠN THÂN'], ['NÓI VỚI', '3-4 NGƯỜI'], ['PHÁT BIỂU', 'MỘT CÂU'], ['MỘT BÀI', 'HOÀN CHỈNH']]); }),
  SC(381.1, 390.0, LP, (f, a) => { LT(f, 381.3, 960, 150, 'MỖI BẬC LÀM VÀI LẦN CHO QUEN', '#fff6e6', 48, 800); LT(f, 383.2, 960, 280, 'RỒI MỚI LÊN BẬC TIẾP THEO', '#c9f0c0', 46, 740); sign(960, 470, K(f, 384.9), ['NỖI SỢ KHÔNG BIẾN MẤT SAU MỘT LẦN'], 56, RED); LT(f, 387.1, 960, 810, 'NÓ NHỎ DẦN QUA TỪNG LẦN TA VẪN ĐỨNG ĐÓ', '#fff6e6', 42, 980); LHEART(960, 640, 1.9 - smooth(prog(f, S(387.1), S(389.6))) * 1.2, f, .8); }),
  // ---------- ENDING ----------
  SC(390.0, 395.6, LO, (f, a) => { LFLOOR(870, '#d9b07a'); NA(560, 880, 1.0, { expr: 'happy', arms: 'hold', f }); LROW(1100, 740, 4, 1.0, 190, 1, -1, f); LT(f, 391.7, 560, 200, 'HÍT VÀO, THỞ RA THẬT DÀI', '#c9f0c0', 42, 640); LT(f, 393.8, 1300, 500, 'NÓI CÂU MỞ ĐẦU ĐÃ THUỘC', '#fff6e6', 42, 640); }),
  SC(395.6, 400.2, LB, (f, a) => { LFLOOR(870); NA(560, 880, 1.0, { expr: 'strain', arms: 'hold', f }); LROW(1000, 740, 4, 1.0, 220, 2, f > S(397.7) ? 1 : -1, f); LT(f, 395.8, 560, 200, 'GIỌNG HƠI RUN Ở CÂU ĐẦU', '#fff6e6', 42, 640); LT(f, 397.9, 1300, 460, 'NHÌN MỘT BẠN ĐANG GẬT ĐẦU, NÓI TIẾP', '#c9f0c0', 38, 880); }),
  SC(400.2, 404.5, LG, (f, a) => { LCLOCKD(960, 330, 1.0 * K(f, 400.3), f < S(402) ? '10:00' : '00:00'); LT(f, 400.4, 960, 150, 'MƯỜI PHÚT TRÔI NHANH HƠN NA TƯỞNG', '#fff6e6', 46, 900); LROW(380, 680, 6, 1.0, 230, 1, -1, f); sign(960, 530, K(f, 402.4), ['CẢ LỚP VỖ TAY'], 66, GREEN); if (f >= S(402.4)) confetti(f, S(402.4), 50); }),
  SC(404.5, 411.2, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); const x = lerp(260, 820, smooth(prog(f, S(404.5), S(406.0)))); TI(x, 880, 1.0, { expr: 'happy', arms: 'up', f, walk: f }); NA(1400, 880, 1.0, { expr: 'smug', arms: 'hips', f }); LT(f, 406.3, 700, 200, 'SAO CẬU KHÔNG RUN?', '#fff6e6', 48, 560); LT(f, 408.4, 1400, 130, 'CÓ RUN CHỨ!', '#c9f0c0', 48, 440); LT(f, 409.3, 1400, 240, 'HẦU NHƯ KHÔNG AI NHẬN RA', '#c9f0c0', 40, 640); }),
  SC(411.2, 418.3, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(560, 880, 1.0, { expr: 'shock', arms: 'flail', f }); LPAPER(780, 640, 1.2, f, 14); NA(1360, 880, 1.0, { expr: 'flat', arms: 'point', f }); LT(f, 412.7, 560, 150, 'TAY TÍ ĐANG RUN BẦN BẬT', '#ffd6d6', 44, 620); LT(f, 414.9, 1360, 230, 'CẬU SAO THẾ?', '#fff6e6', 46, 420); LT(f, 416.9, 560, 260, 'TỚI LƯỢT TỚ LÊN RỒI!', '#ffd6d6', 46, 560); sweat(520, 500, f); }),
  SC(418.3, 427.6, LN, (f, a) => { sign(960, 260, K(f, 418.4), ['BẠN ĐÃ BAO GIỜ RUN ĐẾN MỨC', 'QUÊN CẢ CÂU ĐỊNH NÓI CHƯA?'], 56); sign(960, 520, K(f, 421.5), ['KỂ MÌNH NGHE Ở BÌNH LUẬN NHÉ'], 58, GREEN); sign(960, 760, K(f, 425.1), ['BÊN TRONG BẠN RUN NHIỀU HƠN', 'BÊN NGOÀI NGƯỜI TA THẤY'], 54, RED); }, [1.0, 1.08]),
];
film([...P1, ...P2, ...P3, ...P4], [S(38.6), S(89.2), S(148.2), S(199.6), S(257.0), S(312.5), S(360.8), S(390.0)]);
