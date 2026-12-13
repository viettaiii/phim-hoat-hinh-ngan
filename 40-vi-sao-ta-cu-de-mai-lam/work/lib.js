// Video 40 (landscape 1920x1080) helpers. All names start with L to avoid clashing with kit2d/web/*.js.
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
