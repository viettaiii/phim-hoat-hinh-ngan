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
