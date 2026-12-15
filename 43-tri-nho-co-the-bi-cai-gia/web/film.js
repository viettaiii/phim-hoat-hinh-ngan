// Video 43 (landscape). Built from lib.js + head.js + p1..p4.js: run work/assemble.sh after editing parts.
// Video 43 (landscape) helpers: from video 42 plus memory props. Names start with L.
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
// ---- video 43 props ----
const LVASE = (x, y, s, broken = 0) => at(x, y, s, () => { if (!broken) { poly([[-50, 0], [50, 0], [80, -90], [40, -150], [40, -190], [-40, -190], [-40, -150], [-80, -90]], '#5aa0e0', 9); limb([[-60, -70], [60, -70]], '#fff6e6', 8); } else { poly([[-130, 20], [-60, 0], [-70, 40]], '#5aa0e0', 8); poly([[20, 20], [100, 10], [60, 50]], '#5aa0e0', 8); poly([[-30, 30], [30, 30], [10, 60]], '#5aa0e0', 8); poly([[-110, -20], [-80, -60], [-50, -10]], '#5aa0e0', 8); } });
const LCARV = (x, y, s, col = '#e8484c', flip = 1) => at(x, y, s, () => { box(-150, -40, 300, 70, 22, col, 9); box(-80, -95, 160, 60, 20, col, 9); box(-60, -85, 55, 40, 8, '#bfe4f4', 5); box(10, -85, 55, 40, 8, '#bfe4f4', 5); ell(-90, 36, 30, 30, INK, 0); ell(90, 36, 30, 30, INK, 0); }, 0, flip);
const LBALLOON = (x, y, s) => at(x, y, s, () => { ell(0, -90, 130, 150, '#e8484c', 10); poly([[-70, -20], [0, -240], [70, -20]], '#ffd24a', 0); ell(0, -90, 130, 150, 'rgba(0,0,0,0)', 10); limb([[-60, 40], [-40, 120]], INK, 6); limb([[60, 40], [40, 120]], INK, 6); box(-50, 110, 100, 60, 10, '#a8663c', 8); });
const LROCKET = (x, y, s, f = 0, flame = 1) => at(x, y, s, () => { if (flame) { poly([[-30, 170], [0, 170 + 120 + Math.sin(f * .9) * 30], [30, 170]], '#ffb020', 7); } ell(0, 0, 55, 170, '#fff6e6', 10); poly([[-52, -80], [0, -190], [52, -80]], '#e8484c', 9); poly([[-55, 80], [-110, 170], [-45, 150]], '#8aa0c0', 8); poly([[55, 80], [110, 170], [45, 150]], '#8aa0c0', 8); ell(0, -20, 18, 18, '#6fb0d8', 6); });
const LNOTE = (x, y, s, lines = 5, col = '#fff6e6') => at(x, y, s, () => { box(-110, -140, 220, 280, 14, col, 9); for (let i = 0; i < lines; i++) limb([[-80, -90 + i * 40], [80 - (i % 2) * 30, -90 + i * 40]], '#8a7a6a', 6); });
const LCAT = (x, y, s) => at(x, y, s, () => { poly([[-75, -40], [-60, -110], [-25, -60]], '#f4a640', 8); poly([[75, -40], [60, -110], [25, -60]], '#f4a640', 8); ell(0, 0, 85, 70, '#f4a640', 9); ell(-28, -8, 9, 12, INK, 0); ell(28, -8, 9, 12, INK, 0); poly([[-8, 12], [8, 12], [0, 22]], '#e8484c', 3); limb([[-60, 15], [-100, 8]], INK, 4); limb([[60, 15], [100, 8]], INK, 4); });
const LMALL = (x, y, s) => at(x, y, s, () => { box(-230, -160, 460, 280, 14, '#cfd6ec', 9); box(-230, -160, 460, 70, 14, '#e8484c', 9); words('TRUNG TÂM', 0, -105, 40, '#fff'); box(-50, 20, 100, 100, 6, '#6fb0d8', 7); for (const dx of [-170, 110]) box(dx, -50, 60, 60, 6, '#bfe4f4', 6); });
const LFLASH = (x, y, s, f = 0) => at(x, y, s * (1 + .05 * Math.sin(f * .3)), () => { const p = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 90 : 200, a = i / 16 * TAU; p.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(p, '#ffe45e', 10); });
const LSCALES = (x, y, s, tilt = 0) => at(x, y, s, () => { limb([[0, 150], [0, -130]], INK, 18); limb([[-170, -110 + tilt], [170, -110 - tilt]], INK, 14); for (const d of [-1, 1]) { const py = -110 + d * -tilt; limb([[d * 170, py], [d * 170, py + 70]], INK, 5); poly([[d * 170 - 90, py + 70], [d * 170 + 90, py + 70], [d * 170 + 60, py + 110], [d * 170 - 60, py + 110]], '#ffd24a', 8); } box(-90, 140, 180, 30, 8, '#a8663c', 8); });
const LPIE = (x, y, s, p, col = '#e8484c') => at(x, y, s, () => { ell(0, 0, 140, 140, '#fff6e6', 9); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 140, -Math.PI / 2, -Math.PI / 2 + TAU * p); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ell(0, 0, 140, 140, 'rgba(0,0,0,0)', 9); });
const LBURST = (x, y, s) => at(x, y, s, () => { const p = []; for (let i = 0; i < 14; i++) { const r = i % 2 ? 50 : 110, a = i / 14 * TAU; p.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(p, '#ffb020', 8); });
const LGLASSW = (x, y, s, cracked = 0) => at(x, y, s, () => { box(-170, -110, 340, 220, 10, '#bfe4f4', 10); if (cracked) { limb([[-20, -110], [10, -30], [-40, 20], [20, 110]], INK, 5); limb([[10, -30], [90, 0], [150, 60]], INK, 5); limb([[-40, 20], [-120, 40]], INK, 5); } });
const S = t => Math.round(t * 30);
const K = (f, t) => pop(f, S(t));
const SC = (t0, t1, bg, fn, z = [1.0, 1.05]) => [S(t0), f => { const a = S(t0), b = S(t1); const cam = LCAM(f, a, b, z[0], z[1]); LBG(f, bg); view(cam, 1, () => fn(f, a, b)); }];
const SG = (f, t, lines, size, o, y) => sign(LCX, y || (lines.length > 1 ? 170 : 120), K(f, t), lines, size, o);
// Part 1: hook (0:00) and chapter 1 "không phải máy quay" (38.8). Times in seconds.
const P1 = [
  SC(0, 4.9, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(560, 880, 1.0, { expr: 'smug', arms: 'point', f }); LVASE(1330, 860, 1.6, 1); LT(f, 0.2, 560, 160, 'TÍ CHẮC 100%: NA LÀM VỠ!', '#fff6e6', 50, 700); LT(f, 1.8, 1330, 600, 'BÌNH XANH NHÀ BÀ', '#cfeaff', 42, 520); }, [1.1, 1.0]),
  SC(4.9, 8.0, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); TI(560, 880, 1.0, { expr: 'shock', arms: 'hang', f }); NA(1360, 880, 1.0, { expr: 'smug', arms: 'point', f }); LVASE(960, 860, 1.1, 1); LT(f, 5.0, 1360, 160, 'NA CŨNG CHẮC 100%: TÍ LÀM VỠ!', '#ffd6d6', 46, 760); }),
  SC(8.0, 13.8, LB, (f, a) => { SG(f, 8.1, ['HAI NGƯỜI NHỚ RẤT RÕ'], 70, {}, 130); at(500, 520, K(f, 9.6), () => { ell(0, 0, 250, 150, '#fff6e6', 9); big('LOẢNG XOẢNG!', 0, 8, 1, 62, '#e8484c'); }); LT(f, 9.8, 500, 740, 'TÍ NHỚ CẢ TIẾNG VỠ', '#fff6e6', 44, 520); at(1400, 520, K(f, 11.6), () => { ell(0, 0, 250, 150, '#fff6e6', 9); LVASE(0, 60, .9, 1); }); LT(f, 11.8, 1400, 740, 'NA NHỚ MẢNH SỨ DƯỚI GẦM TỦ', '#fff6e6', 40, 640); }),
  SC(13.8, 20.0, LR, (f, a) => { LFLOOR(870, '#a83c40'); TI(420, 880, 1.0, { expr: 'strain', arms: 'cross', f }); NA(1500, 880, 1.0, { expr: 'strain', arms: 'cross', f }); big('≠', 960, 560, K(f, 16.6), 300, '#fff0c9'); LT(f, 14.0, 960, 150, 'KHÔNG THỂ CÙNG ĐÚNG', '#fff6e6', 56, 700); LT(f, 15.3, 960, 290, 'CẢ HAI CÙNG NHỚ RÕ', '#fff6e6', 46, 640); LT(f, 16.7, 960, 820, 'MÀ HAI KÝ ỨC KHÁC NHAU', '#ffe9b0', 46, 700); }),
  SC(20.0, 25.1, LB, (f, a) => { LBRAIN(960, 620, 1.9, f, 'worry'); SG(f, 20.1, ['NẾU KÝ ỨC RÕ MÀ VẪN SAI'], 66, {}, 130); LT(f, 22.6, 960, 300, 'TA TIN TRÍ NHỚ ĐẾN ĐÂU?', '#ffe9b0', 56, 760); }),
  SC(25.1, 38.8, LG, (f, a) => { LT(f, 25.2, 960, 130, 'THÍ NGHIỆM: TRÍ NHỚ CÓ THỂ BỊ ĐỔI', '#fff6e6', 50, 900); LT(f, 28.3, 960, 250, 'THẬM CHÍ BỊ CÀI THÊM', '#ffd6d6', 50, 700); LT(f, 30.4, 960, 370, 'CUỐI VIDEO: 5 THÓI QUEN BỚT BỊ ĐÁNH LỪA', '#c9f0c0', 46, 1000); LVASE(960, 810, 1.7 * K(f, 34.0)); big('?', 1250, 740, K(f, 35.6), 200, '#ffe45e'); LT(f, 34.2, 960, 520, 'BÌNH XANH THẬT SỰ BỊ LÀM SAO?', '#fff6e6', 46, 860); }),
  // ---------- CHAPTER 1 ----------
  [S(38.8), f => LCHAPTER(f, S(38.8), 1, 'KHÔNG PHẢI MÁY QUAY', LG)],
  SC(41.4, 46.4, LY, (f, a) => { at(700, 540, 1.6, () => { box(-110, -70, 220, 140, 24, '#3a3a5a', 10); ell(0, 0, 50, 50, '#9fd8ff', 9); box(-90, -100, 70, 34, 8, '#e8484c', 8); }); cross(f, S(41.8), 700, 540, 170); at(1360, 540, K(f, 44.3), () => { ell(0, 0, 110, 110, '#fff6e6', 10); poly([[-30, -50], [60, 0], [-30, 50]], '#e8484c', 8); }); LT(f, 41.5, 700, 150, 'KÝ ỨC LÀ ĐOẠN PHIM ĐƯỢC LƯU?', '#fff6e6', 48, 800); LT(f, 45.2, 1360, 760, 'BẤM NÚT LÀ XEM', '#fff6e6', 46, 460); }),
  SC(46.4, 56.8, LP, (f, a) => { SG(f, 46.5, ['NÃO KHÔNG MỞ PHIM CÓ SẴN'], 62, {}, 130); LT(f, 51.3, 960, 270, 'RÁP LẠI TỪ NHIỀU MẢNH NHỎ', '#ffe9b0', 46, 760); for (const [i, t, txt, col] of [[0, 53.0, 'HÌNH ẢNH', '#cfeaff'], [1, 54.0, 'CẢM GIÁC', '#ffd6d6'], [2, 55.0, 'ĐIỀU NGHE KỂ', '#c9f0c0']]) at(520 + i * 440, 560, K(f, t) * (1 + .03 * Math.sin(f * .2 + i)), () => { poly([[-170, -90], [150, -110], [170, 90], [-150, 110]], col, 9); words(txt, 0, 10, 42, INK); }); LT(f, 56.8 - .1, 960, 800, 'RỒI CẤT LẠI BẢN VỪA RÁP', '#fff6e6', 46, 700); }),
  SC(56.8, 64.8, LB, (f, a) => { SG(f, 58.6, ['MỖI LẦN NHỚ, KÝ ỨC BỊ CHỈNH NHẸ'], 54, {}, 130); const tx = ['BÌNH VỠ', 'BÌNH XANH VỠ', 'BÌNH XANH BỊ NÉM', 'BÌNH BAY QUA PHÒNG', 'BÌNH NỔ?']; LROW(260, 690, 5, 1.3, 350, 0, -1, f); tx.forEach((t, i) => LT(f, 59.3 + i * 1.0, 260 + i * 350, i % 2 ? 450 : 540, t, i < 2 ? '#fff6e6' : '#ffd6d6', 28, 240)); LT(f, 61.9, 960, 270, 'GIỐNG TRÒ CHUYỀN TIN: CÀNG CHUYỀN, CÂU CÀNG LỆCH', '#ffe9b0', 42, 1100); }),
  SC(64.8, 74.0, LG, (f, a) => { LT(f, 64.9, 960, 130, 'ĐÂY LÀ CHUYỆN BÌNH THƯỜNG', '#fff6e6', 54, 800); LT(f, 66.6, 960, 250, 'NÃO ƯU TIÊN CÂU CHUYỆN TRƠN TRU', '#c9f0c0', 48, 880); LT(f, 69.1, 960, 370, 'HƠN LÀ ĐÚNG TỪNG CHI TIẾT', '#c9f0c0', 48, 760); LT(f, 71.4, 960, 490, 'NHỚ SAI MÀ VẪN RẤT TỰ TIN', '#ffd6d6', 52, 800); LBRAIN(960, 790, 1.0, f, 'happy'); }),
  SC(74.0, 80.0, LO, (f, a) => { LFLOOR(870, '#d9b07a'); NA(1360, 880, 1.0, { expr: 'shock', arms: 'hold', f }); TI(560, 880, 1.0, { expr: 'smug', arms: 'think', f }); LT(f, 74.7, 1360, 200, 'KÝ ỨC LÀ BẢN ĐÃ RÁP MẤY LẦN RỒI?', '#fff6e6', 36, 700); LT(f, 78.1, 560, 200, 'CÓ KHI HƠN MƯỜI LẦN', '#ffe9b0', 44, 520); }),
];
// Part 2: chapter 2 "một chữ đổi ký ức" (80.0) and chapter 3 "lạc trong trung tâm thương mại" (146.3).
const P2 = [
  [S(80.0), f => LCHAPTER(f, S(80.0), 2, 'MỘT CHỮ ĐỔI KÝ ỨC', LB)],
  SC(82.4, 88.2, LP, (f, a) => { SG(f, 82.5, ['NĂM 1974'], 90, {}, 130); for (const [i, n, t] of [[0, 'ELIZABETH LOFTUS', 83.6], [1, 'JOHN PALMER', 85.6]]) { LHEAD(600 + i * 720, 540, 2.8 * K(f, t), LHAIR[i]); LT(f, t, 600 + i * 720, 790, n, '#fff6e6', 44, 520); } }),
  SC(88.2, 95.6, LY, (f, a) => { LFLOOR(760, '#9aa0b0'); const p = smooth(prog(f, S(88.8), S(92.2))); LCARV(lerp(300, 780, p), 700, 1.2, '#e8484c', 1); LCARV(lerp(1620, 1150, p), 700, 1.2, '#4c9a72', -1); if (f >= S(92.2)) LBURST(965, 640, 1.0 * K(f, 92.2)); LT(f, 88.3, 960, 150, 'XEM PHIM NGẮN VỀ VA CHẠM XE', '#fff6e6', 52, 900); LT(f, 92.7, 960, 860 - 20, 'XE CHẠY NHANH KHOẢNG BAO NHIÊU?', '#ffe9b0', 48, 840); }),
  SC(95.6, 103.1, LP, (f, a) => { SG(f, 95.7, ['ĐỔI ĐÚNG MỘT CHỮ'], 76, {}, 120); at(500, 540, K(f, 97.8), () => { box(-380, -170, 760, 340, 26, '#fff6e6', 9); LCARV(-110, 40, .6, '#e8484c', 1); LCARV(110, 40, .6, '#4c9a72', -1); words('"ĐỤNG NHAU"', 0, -100, 48, INK); }); at(1420, 540, K(f, 100.1), () => { box(-380, -170, 760, 340, 26, '#fff6e6', 9); LCARV(-90, 40, .6, '#e8484c', 1); LCARV(90, 40, .6, '#4c9a72', -1); LBURST(0, 20, .45); words('"ĐÂM SẦM VÀO NHAU"', 0, -100, 42, '#e8484c'); }); LT(f, 98.8, 500, 780, 'NHÓM 1', '#c9f0c0', 44, 280); LT(f, 101.2, 1420, 780, 'NHÓM 2', '#ffd6d6', 44, 280); }),
  SC(103.1, 110.2, LG, (f, a) => { LT(f, 103.2, 1700, 110, '(MINH HỌA)', '#fff6e6', 32, 240); LT(f, 103.4, 520, 330, 'NHÓM "ĐỤNG"', '#fff6e6', 46, 420); LBAR(1280, 330, 880, 70, smooth(prog(f, S(106.0), S(107.4))) * .45, '#4c9a72'); LT(f, 104.0, 520, 540, 'NHÓM "ĐÂM SẦM"', '#fff6e6', 46, 420); LBAR(1280, 540, 880, 70, smooth(prog(f, S(106.4), S(108.0))) * .75, '#e8484c'); sign(960, 780, K(f, 108.0), ['NHÓM "ĐÂM SẦM" ĐOÁN NHANH HƠN RÕ RỆT'], 52, RED); }),
  SC(110.2, 120.1, LP, (f, a) => { LT(f, 111.3, 960, 130, 'MỘT TUẦN SAU', '#fff6e6', 56, 560); LT(f, 112.8, 960, 250, 'BẠN CÓ THẤY KÍNH VỠ KHÔNG?', '#ffe9b0', 48, 780); LGLASSW(960, 590, 1.5 * K(f, 114.6), f >= S(118.1) ? 1 : 0); LT(f, 114.7, 960, 820, 'TRONG PHIM KHÔNG HỀ CÓ KÍNH VỠ', '#c9f0c0', 44, 820); LT(f, 116.8, 960, 380, 'NHÓM "ĐÂM SẦM": NÓI ĐÃ THẤY NHIỀU HƠN', '#ffd6d6', 44, 900); }),
  SC(120.1, 130.0, LR, (f, a) => { LT(f, 120.2, 960, 130, 'HIỆU ỨNG THÔNG TIN SAI LỆCH', '#fff6e6', 54, 880); const mx = smooth(prog(f, S(126.8), S(129.0))); at(lerp(660, 800, mx), 560, 1.0, () => { ell(0, 0, 200, 180, '#6fb0d8', 9); words('KÝ ỨC GỐC', 0, 10, 30, INK); }); at(lerp(1300, 1160, mx), 560, 1.0 * K(f, 126.8), () => { ell(0, 0, 200, 180, '#f6b04a', 9); words('NGHE SAU ĐÓ', 0, 10, 30, INK); }); if (mx > .5) at(980, 560, K(f, 128.2) * 0.9, () => { ell(0, 0, 110, 150, 'rgba(125,107,176,.85)', 9); words('TRỘN', 0, 10, 40, '#fff'); }); LT(f, 123.6, 960, 820, 'THÔNG TIN NGHE SAU CÓ THỂ TRỘN VÀO KÝ ỨC GỐC', '#fff6e6', 42, 1000); }),
  SC(130.0, 138.8, LO, (f, a) => { LROW(500, 700, 4, 1.4, 320, 0, -1, f); for (const [i, t, txt] of [[0, 130.6, 'BÌNH XANH'], [1, 131.8, 'TIẾNG LOẢNG XOẢNG'], [2, 133.0, 'MẢNH SỨ'], [3, 134.4, 'BÀ KÊU LÊN']]) LT(f, t, 500 + i * 320, i % 2 ? 420 : 520, txt, '#fff6e6', 28, 240); LT(f, 132.8, 960, 190, 'MỖI NGƯỜI THÊM MỘT CHI TIẾT', '#ffe9b0', 50, 760); LT(f, 135.2, 960, 310, 'KHÔNG PHÂN BIỆT: TỰ NHỚ HAY NGHE KỂ', '#ffd6d6', 44, 900); }),
  SC(138.8, 146.3, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); TI(560, 880, 1.0, { expr: 'shock', arms: 'think', f }); NA(1360, 880, 1.0, { expr: 'smug', arms: 'hips', f }); LT(f, 139.6, 560, 180, 'TIẾNG LOẢNG XOẢNG LÀ NGHE NA KỂ?', '#fff6e6', 34, 700); LT(f, 144.3, 1360, 180, 'CÓ KHI MÌNH KỂ CHO CẬU', '#ffe9b0', 36, 600); }),
  // ---------- CHAPTER 3 ----------
  [S(146.3), f => LCHAPTER(f, S(146.3), 3, 'LẠC TRONG TRUNG TÂM', LO)],
  SC(148.7, 157.5, LB, (f, a) => { SG(f, 148.8, ['CÀI HẲN MỘT KÝ ỨC CHƯA TỪNG CÓ?'], 56, {}, 120); LT(f, 151.8, 960, 250, 'NĂM 1995: LOFTUS & PICKRELL', '#fff6e6', 46, 800); LBRAIN(960, 620, 1.7, f, 'calm'); LT(f, 154.9, 960, 840, 'THỬ BẰNG MỘT CÁCH RẤT NHẸ NHÀNG', '#c9f0c0', 44, 760); }),
  SC(157.5, 163.4, LY, (f, a) => { SG(f, 157.6, ['24 NGƯỜI, 4 CHUYỆN THỜI THƠ ẤU'], 60, {}, 120); for (let i = 0; i < 4; i++) at(330 + i * 420, 540, K(f, 158.8 + i * .4), () => { box(-170, -150, 340, 300, 22, '#fff6e6', 9); words('CHUYỆN ' + (i + 1), 0, -60, 40, INK); for (let j = 0; j < 3; j++) limb([[-110, -10 + j * 40], [110, -10 + j * 40]], '#b8a890', 6); }); for (let i = 0; i < 3; i++) at(330 + i * 420, 780, K(f, 161.0 + i * .2), () => { words('✔ CÓ THẬT', 0, 0, 40, '#2f8a5a'); }); }),
  SC(163.4, 169.7, LG, (f, a) => { LT(f, 163.5, 960, 130, 'CHUYỆN THỨ 4 LÀ BỊA', '#ffd6d6', 56, 700); LMALL(560, 560, 1.4 * K(f, 164.4)); LHEAD(1200, 600, 1.6 * K(f, 165.3)); big('?', 1200, 440, K(f, 165.6), 120, '#e8484c'); LT(f, 165.4, 560, 800, 'LẠC TRONG TRUNG TÂM THƯƠNG MẠI', '#fff6e6', 38, 760); LT(f, 168.0, 1360, 800, 'NGƯỜI LẠ TỐT BỤNG DẪN ĐI TÌM GIA ĐÌNH', '#c9f0c0', 34, 760); }),
  SC(169.7, 179.4, LP, (f, a) => { LHEAD(360, 560, 2.2, INK); LMIC(560, 560, 1.0); LT(f, 169.8, 420, 330, 'PHỎNG VẤN NHIỀU LẦN', '#fff6e6', 44, 520); LPIE(1300, 560, 1.5 * K(f, 172.9), .25, '#e8484c'); LT(f, 173.5, 1300, 300, 'KHOẢNG MỘT PHẦN TƯ NHỚ RA', '#ffd6d6', 44, 700); LT(f, 176.1, 960, 820, 'CÓ NGƯỜI KỂ THÊM: NGƯỜI LẠ MẶC ÁO GÌ', '#fff6e6', 42, 900); }),
  SC(179.4, 189.9, LO, (f, a) => { LT(f, 179.5, 960, 130, 'THÍ NGHIỆM NÀY BỊ TRANH LUẬN', '#ffe9b0', 52, 840); LT(f, 181.1, 960, 250, 'NHÓM NGƯỜI QUÁ NHỎ', '#ffd6d6', 48, 600); LT(f, 184.0, 960, 370, 'CÁC THÍ NGHIỆM SAU: NHIỀU NGƯỜI HƠN', '#fff6e6', 46, 900); LT(f, 185.4, 960, 490, 'CÀI KÝ ỨC GIẢ LÀ CÓ THỂ XẢY RA', '#c9f0c0', 48, 860); LT(f, 187.6, 960, 610, 'TỶ LỆ KHÁC NHAU TÙY CÁCH LÀM', '#fff6e6', 46, 780); }),
  SC(189.9, 198.5, LB, (f, a) => { LT(f, 190.0, 960, 120, 'NĂM 2002: KIMBERLEY WADE VÀ CÁC ĐỒNG NGHIỆP', '#fff6e6', 42, 1100); at(480, 560, K(f, 194.8), () => { box(-170, -190, 340, 380, 12, '#fff6e6', 9); LHEAD(0, -20, 1.5); words('ẢNH THỜI BÉ', 0, 150, 36, INK); }); big('+', 790, 560, K(f, 195.8), 140, '#fff0c9'); LBALLOON(1250, 600, 1.4 * K(f, 196.4)); LT(f, 198.0, 1250, 840, 'CHƯA TỪNG ĐI KHINH KHÍ CẦU', '#ffd6d6', 40, 700); }),
  SC(198.5, 206.9, LG, (f, a) => { LT(f, 198.7, 960, 130, 'SAU VÀI LẦN XEM ẢNH VÀ NHỚ LẠI', '#fff6e6', 46, 800); LROW(260, 400, 10, .8, 160, 0, -1, f); LROW(260, 610, 10, .8, 160, 2, -1, f); if (f >= S(202.9)) for (let i = 0; i < 10; i++) big('✔', 260 + i * 160, 400 - 70, K(f, 203.0 + i * .12), 60, '#fff0c9'); LT(f, 202.9, 960, 830, 'KHOẢNG MỘT NỬA NHỚ ÍT NHIỀU CHUYẾN BAY', '#ffe9b0', 44, 940); }),
  SC(206.9, 216.0, LP, (f, a) => { LT(f, 207.0, 960, 130, 'NHÓM NHỎ: ĐỪNG COI LÀ TỶ LỆ CHÍNH XÁC', '#ffe9b0', 46, 1000); LT(f, 212.4, 960, 270, 'ẢNH GIẢ + CÂU CHUYỆN NGHE CÓ LÝ', '#fff6e6', 48, 860); LT(f, 213.9, 960, 400, 'ĐỦ ĐỂ TA TƯỞNG MÌNH TỪNG SỐNG QUA', '#ffd6d6', 50, 900); LBALLOON(960, 760, 0.9); }),
  SC(216.0, 223.8, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(560, 880, 1.0, { expr: 'smug', arms: 'point', f }); NA(1360, 880, 1.0, { expr: 'flat', arms: 'cross', f }); if (f < S(221.1)) LT(f, 216.1, 560, 190, 'CẬU NHỚ TỪNG BAY KHINH KHÍ CẦU?', '#fff6e6', 34, 700); else LT(f, 221.3, 560, 190, 'TỚ CŨNG VẬY. HỎI CHO CHẮC', '#fff6e6', 40, 600); LT(f, 220.2, 1360, 190, 'CHƯA.', '#ffe9b0', 48, 260); }),
];
// Part 3: chapter 4 "chắc chắn không phải chính xác" (223.8) and chapter 5 "pháp luật" (268.1).
const P3 = [
  [S(223.8), f => LCHAPTER(f, S(223.8), 4, 'CHẮC CHẮN ≠ CHÍNH XÁC', LP)],
  SC(226.5, 234.9, LP, (f, a) => { LT(f, 226.6, 960, 130, 'CÓ KÝ ỨC TA TIN LÀ KHÔNG THỂ SAI', '#fff6e6', 50, 920); LT(f, 229.5, 960, 250, 'NHỚ MÌNH Ở ĐÂU KHI NGHE TIN ĐỘNG TRỜI', '#fff6e6', 44, 940); LFLASH(960, 600, 1.2 * K(f, 231.2), f); LT(f, 232.2, 960, 840, 'KÝ ỨC CHỚP SÁNG', '#ffe9b0', 56, 560); }),
  SC(234.9, 238.9, LN, (f, a) => { const p = smooth(prog(f, S(234.9), S(238.9))); LROCKET(960, lerp(760, 300, p), 1.2, f); LT(f, 235.0, 960, 130, 'NĂM 1986: TÀU CON THOI CHALLENGER', '#fff6e6', 50, 900); }, [1.0, 1.08]),
  SC(238.9, 244.5, LB, (f, a) => { LHEAD(420, 600, 2.4, '#8a8a9a'); LT(f, 239.7, 420, 340, 'ULRIC NEISSER', '#fff6e6', 44, 460); LNOTE(1300, 580, 1.8 * K(f, 240.6)); LT(f, 240.7, 1300, 230, 'NGÀY HÔM SAU, SINH VIÊN VIẾT LẠI', '#fff6e6', 36, 760); LT(f, 242.1, 1300, 840 - 20, 'NGHE TIN Ở ĐÂU? LÚC NÀO? CÙNG AI?', '#ffe9b0', 38, 840); }),
  SC(244.5, 251.7, LY, (f, a) => { LT(f, 244.6, 960, 130, 'HAI NĂM RƯỠI SAU: HỎI LẠI ĐÚNG NHỮNG NGƯỜI ĐÓ', '#fff6e6', 44, 1100); LNOTE(540, 560, 1.6, 5, '#e6f4ff'); LNOTE(1380, 560, 1.6 * K(f, 246.6), 5, '#ffe9d6'); big('≠', 960, 560, K(f, 249.0), 200, '#e8484c'); LT(f, 245.0, 540, 820, 'BẢN NGÀY HÔM SAU', '#fff6e6', 36, 400); LT(f, 246.8, 1380, 820, 'BẢN SAU 2,5 NĂM', '#fff6e6', 36, 400); LT(f, 249.2, 960, 250, 'NHIỀU NGƯỜI KỂ KHÁC HẲN', '#ffd6d6', 50, 760); }),
  SC(251.7, 261.0, LB, (f, a) => { LT(f, 251.8, 960, 130, 'KÝ ỨC CHỚP SÁNG: SỐNG ĐỘNG, NHIỀU CẢM XÚC', '#fff6e6', 44, 1000); LT(f, 254.9, 960, 250, 'RÕ NHƯ VẬY THÌ CHẮC ĐÚNG?', '#ffe9b0', 48, 800); LT(f, 255.0, 440, 440, 'ĐỘ RÕ', '#fff6e6', 46, 300); LBAR(1180, 440, 1000, 70, smooth(prog(f, S(255.6), S(257.0))) * .95, '#6fb0d8'); LT(f, 257.5, 440, 600, 'ĐỘ ĐÚNG', '#fff6e6', 46, 300); LBAR(1180, 600, 1000, 70, smooth(prog(f, S(257.8), S(259.0))) * .55, '#e8484c'); sign(960, 800, K(f, 258.4), ['HAI THỨ KHÁC NHAU'], 66, RED); LT(f, 252.0, 1750, 100, '(MINH HỌA)', '#fff6e6', 30, 240); }),
  SC(261.0, 268.1, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(560, 880, 1.0, { expr: 'smug', arms: 'hold', f }); NA(1360, 880, 1.0, { expr: 'shock', arms: 'think', f }); LT(f, 262.0, 1360, 190, 'NHỚ RÕ KHÔNG CHỨNG MINH ĐƯỢC GÌ?', '#fff6e6', 36, 700); LT(f, 265.4, 560, 190, 'Ừ. CHỈ CHỨNG MINH MÌNH NHỚ RÕ', '#ffe9b0', 36, 700); }),
  // ---------- CHAPTER 5 ----------
  [S(268.1), f => LCHAPTER(f, S(268.1), 5, 'TRÍ NHỚ RA TRƯỚC PHÁP LUẬT', LN)],
  SC(270.7, 281.9, LN, (f, a) => { LSCALES(960, 700, 1.3, Math.sin(f * .05) * 18); LT(f, 270.8, 960, 130, 'CHUYỆN NÀY KHÔNG CHỈ LÀ TRÒ CHƠI', '#fff6e6', 50, 900); LT(f, 272.6, 960, 250, 'NHIỀU VỤ ÁN: LỜI NGƯỜI CHỨNG KIẾN RẤT QUAN TRỌNG', '#fff6e6', 40, 1100); LT(f, 276.4, 960, 370, 'MỘT CÂU GỢI Ý, MỘT TẤM ẢNH, MỘT LẦN KỂ LẠI', '#ffe9b0', 42, 1000); LT(f, 279.7, 960, 490, '...CŨNG CÓ THỂ ĐỔI CHI TIẾT', '#ffd6d6', 46, 760); }),
  SC(281.9, 290.7, LG, (f, a) => { SG(f, 282.0, ['HỎI CUNG: CÂU MỞ, KHÔNG GỢI Ý'], 56, {}, 130); at(500, 520, K(f, 287.0), () => { box(-340, -120, 680, 240, 26, '#c9f0c0', 9); words('"BẠN NHỚ GÌ VỀ NGƯỜI ĐÓ?"', 0, 10, 40, INK); }); big('✔', 500, 760, K(f, 287.6), 130, '#fff0c9'); at(1420, 520, K(f, 288.9), () => { box(-340, -120, 680, 240, 26, '#ffd6d6', 9); words('"NGƯỜI ĐÓ MẶC ÁO ĐỎ,', 0, -10, 38, INK); words('ĐÚNG KHÔNG?"', 0, 40, 38, INK); }); big('✖', 1420, 760, K(f, 289.5), 130, '#e8484c'); }),
  SC(290.7, 302.8, LP, (f, a) => { LT(f, 290.8, 960, 130, 'NÓI CHO CÔNG BẰNG', '#ffe9b0', 56, 620); LT(f, 293.3, 960, 250, 'KHÔNG PHẢI KÝ ỨC NÀO CỦA TA CŨNG SAI', '#fff6e6', 46, 920); LT(f, 295.7, 960, 370, 'VIỆC LỚN, QUAN TRỌNG: VẪN NHỚ KHÁ ĐÚNG', '#c9f0c0', 46, 960); LT(f, 298.8, 960, 490, 'CHI TIẾT NHỎ, CHUYỆN KỂ NHIỀU LẦN: DỄ LỆCH', '#ffd6d6', 44, 1040); }),
  SC(302.8, 311.2, LB, (f, a) => { LT(f, 302.9, 960, 140, 'KHÔNG AI BỊ CÀI ĐƯỢC BẤT CỨ KÝ ỨC NÀO', '#fff6e6', 46, 960); LT(f, 306.3, 960, 260, 'KHÔNG PHẢI LÝ DO ĐỂ NGHI NGỜ MỌI THỨ', '#fff6e6', 46, 900); sign(960, 440, K(f, 308.7), ['LÝ DO ĐỂ KHIÊM TỐN HƠN MỘT CHÚT'], 54, GREEN); LBRAIN(960, 740, 1.3, f, 'happy'); }),
];
// Part 4: chapter 6 "5 thói quen" (311.2) and ending (356.0).
const P4 = [
  [S(311.2), f => LCHAPTER(f, S(311.2), 6, '5 THÓI QUEN BẢO VỆ KÝ ỨC', LG)],
  SC(313.6, 322.6, LG, (f, a) => { LQ(f, 313.6, 1, ['GHI LẠI SỚM'], () => { LNOTE(1500, 700, 1.1 * K(f, 318.2)); LT(f, 316.2, 1070, 520, 'THỎA THUẬN, LỜI HỨA QUAN TRỌNG', '#fff6e6', 40, 800); LT(f, 318.4, 1070, 650, 'GHI VÀI DÒNG NGAY HÔM ĐÓ', '#c9f0c0', 44, 640); LT(f, 320.5, 1070, 780, 'GHI CÀNG SỚM, CÀNG ÍT BỊ TRỘN', '#ffe9b0', 42, 740); }, LG); }),
  SC(322.6, 328.6, LB, (f, a) => { LQ(f, 322.6, 2, ['TÁCH ĐIỀU THẤY', 'KHỎI ĐIỀU NGHE KỂ'], () => { LEYE(900, 620, 1.6 * K(f, 325.7), 6); at(1400, 620, 1.2 * K(f, 326.5), () => { ell(0, 0, 70, 90, LSK, 9); ell(0, 0, 36, 56, '#e8a878', 5); }); LT(f, 325.8, 1170, 800, 'MÌNH TỰ THẤY, HAY NGHE AI NÓI?', '#fff6e6', 44, 800); }, LB); }),
  SC(328.6, 336.1, LR, (f, a) => { LQ(f, 328.6, 3, ['ĐỪNG DÙNG ĐỘ CHẮC CHẮN', 'LÀM BẰNG CHỨNG'], () => { LT(f, 331.8, 1170, 560, '"TÔI CHẮC MỘT TRĂM PHẦN TRĂM"', '#ffd6d6', 44, 780); LT(f, 334.5, 1170, 700, 'HÃY NHỚ CHALLENGER', '#ffe9b0', 52, 600); LROCKET(1620, 680, .5, f, 0); }, LR); }),
  SC(336.1, 344.7, LP, (f, a) => { LQ(f, 336.1, 4, ['TÌM MỘT THỨ', 'BÊN NGOÀI ĐẦU MÌNH'], () => { [['ẢNH', 338.9], ['TIN NHẮN', 339.5], ['HÓA ĐƠN', 339.9], ['VIDEO', 340.5], ['NHẬT KÝ', 340.9]].forEach(([t, ts], i) => LT(f, ts, 760 + (i % 3) * 330, 560 + Math.floor(i / 3) * 120, t, ['#cfeaff', '#c9f0c0', '#ffe9b0', '#ffd6d6', '#fff6e6'][i], 40, 280)); LT(f, 341.8, 1170, 800, 'MỘT TẤM ẢNH NHỎ ĐÁNG HƠN CẢ KÝ ỨC RẤT RÕ', '#fff6e6', 40, 1000); }, LP); }),
  SC(344.7, 356.0, LO, (f, a) => { LQ(f, 344.7, 5, ['NÓI MỀM LẠI'], () => { LT(f, 347.5, 1170, 520, '"CHẮC CHẮN LÀ CẬU LÀM!"', '#ffd6d6', 42, 700); big('✖', 1620, 520, K(f, 348.0), 90, '#e8484c'); LT(f, 349.4, 1170, 660, '"MÌNH NHỚ LÀ CẬU LÀM, CẬU NHỚ SAO?"', '#c9f0c0', 40, 900); big('✔', 1700, 660, K(f, 350.6), 90, '#2f8a5a'); LT(f, 352.0, 1170, 800, 'CÙNG TÌM SỰ THẬT, KHÔNG CÃI XEM AI ĐÚNG', '#fff6e6', 38, 920); }, LO); }),
  // ---------- ENDING ----------
  SC(356.0, 361.8, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(560, 880, 1.0, { expr: 'happy', arms: 'hold', f }); NA(1360, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LPHONE(960, 600, 2.4 * K(f, 357.8)); LT(f, 356.1, 960, 140, 'QUAY LẠI CÁI BÌNH XANH', '#fff6e6', 54, 700); LT(f, 358.2, 960, 260, 'LỤC ĐIỆN THOẠI: VIDEO ĐÓN TẾT', '#c9f0c0', 44, 800); }),
  SC(361.8, 368.2, LG, (f, a) => { at(960, 520, 1.0, () => { box(-560, -310, 1120, 620, 26, '#f8ecd0', 10); box(-560, 220, 1120, 90, 0, '#e0c890', 0); limb([[-420, 60], [-120, 60]], '#a8663c', 14); LVASE(-270, 60, .7 * K(f, 364.8)); LHEAD(300, 60, 2.4, '#d8d8e0'); box(-560, 250, 1120 * smooth(prog(f, S(361.9), S(363.2))), 22, 0, '#e8484c', 0); }); LT(f, 361.9, 960, 150, 'TUA ĐẾN CUỐI VIDEO', '#fff6e6', 50, 620); LT(f, 363.3, 960, 860 - 20, 'KHÔNG AI LÀM VỠ GÌ', '#c9f0c0', 52, 640); LT(f, 365.0, 560, 280, 'BÌNH VẪN TRÊN KỆ', '#ffe9b0', 46, 520); }),
  SC(368.2, 376.0, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); TI(560, 880, 1.0, { expr: 'shock', arms: 'hang', f }); NA(1360, 880, 1.0, { expr: 'smug', arms: 'hips', f }); LT(f, 371.2, 560, 190, 'VẬY AI NHỚ RA TIẾNG LOẢNG XOẢNG?', '#fff6e6', 34, 700); LT(f, 374.1, 1360, 190, 'CHẮC LÀ CÁI BÁT HỒI NĂM KIA', '#ffe9b0', 36, 660); }),
  SC(376.0, 382.1, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(500, 880, 1.0, { expr: f > S(378.7) ? 'flat' : 'shock', arms: 'think', f }); NA(1050, 880, 1.0, { expr: f > S(378.7) ? 'flat' : 'smug', arms: 'cross', f }); LCAT(1620, 790, 1.2 * K(f, 380.1)); LT(f, 376.7, 500, 190, 'BÁT HỒI NĂM KIA AI LÀM VỠ?', '#fff6e6', 38, 640); big('...', 800, 340, K(f, 378.7), 140, '#fff0c9'); LT(f, 380.3, 1620, 560, 'MEOW?', '#fff6e6', 44, 280); }),
  SC(382.1, 393.1, LN, (f, a) => { sign(960, 240, K(f, 382.2), ['BẠN ĐÃ BAO GIỜ CÃI NHAU', 'CHỈ VÌ HAI NGƯỜI NHỚ KHÁC NHAU?'], 56); sign(960, 500, K(f, 385.4), ['KỂ MÌNH NGHE Ở BÌNH LUẬN NHÉ'], 58, GREEN); sign(960, 770, K(f, 388.4), ['TRƯỚC KHI NÓI "CHẮC CHẮN LÀ TÔI NHỚ",', 'HÃY HỎI: CÓ BẰNG CHỨNG NGOÀI ĐẦU KHÔNG?'], 50, RED); }, [1.0, 1.08]),
];
film([...P1, ...P2, ...P3, ...P4], [S(38.8), S(80.0), S(146.3), S(223.8), S(268.1), S(311.2), S(356.0)]);
