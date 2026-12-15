// Video 47 (landscape). Built from lib.js + head.js + p1..p4.js: run work/assemble.sh after editing parts.
// Video 47 (landscape) helpers: from video 43 plus marshmallow props. Names start with L.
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
const LBREATH = (x, y, f, a) => { if (f < a) return; const ph = ((f - a) / 30) % 6, r = ph < 2 ? lerp(70, 170, smooth(ph / 2)) : lerp(170, 70, smooth((ph - 2) / 4)); ell(x, y, r, r, ph < 2 ? '#9fd8ff' : '#c9f0c0', 10); words(ph < 2 ? 'HÍT VÀO' : 'THỞ RA', x, y + 8, 44, INK); };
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

// ---- video 47 props ----
Object.assign(LOOK, {
  quan: { shirt: '#4a4a62', cloth: '#2f2430', hat: () => LTOPHAT(), face: () => moustache() },
  buyer: { shirt: '#8a5a34', cloth: '#4a3a5c', hat: () => HATS.band(), face: () => moustache('#7a4a2a') },
  mum: { shirt: '#4c9a72', cloth: '#6a5aa0', hat: () => { HATS.hair(); for (const d of [-1, 1]) box(d * 124 - 28, -70, 56, 120, 28, '#6a3a2a', 7); ell(0, -170, 56, 50, '#6a3a2a', 7); ell(0, -92, 126, 30, '#6a3a2a', 0); box(-120, -110, 240, 24, 10, '#ffd24a', 6); } },
});
const LTOPHAT = () => { HATS.hair(); box(-80, -215, 160, 120, 16, '#2f2430', 8); box(-112, -108, 224, 28, 10, '#2f2430', 7); box(-80, -134, 160, 22, 0, '#e8484c', 0); };
const QUAN = (x, y, s, o = {}) => P(x, y, s, 'quan', { seed: 2, ...o });
const BUYER = (x, y, s, o = {}) => P(x, y, s, 'buyer', { seed: 5, ...o });
const MUM = (x, y, s, o = {}) => P(x, y, s, 'mum', { seed: 9, ...o });
// Eiffel tower: lattice legs, three decks, antenna. h ~ 700 at s=1 (origin at the ground, centre).
const LTOWER = (x, y, s, col = '#8a6a4a', glow = 0) => at(x, y, s, () => {
  if (glow) ell(0, -330, 330, 380, 'rgba(255,230,130,.35)', 0);
  poly([[-190, 0], [-150, 0], [-34, -330], [-16, -330]], col, 8); poly([[190, 0], [150, 0], [34, -330], [16, -330]], col, 8);
  poly([[-34, -330], [34, -330], [20, -560], [-20, -560]], col, 8); poly([[-14, -560], [14, -560], [4, -700], [-4, -700]], col, 8);
  limb([[0, -700], [0, -790]], INK, 7);
  box(-200, -90, 400, 22, 4, '#b08a5e', 7); box(-60, -340, 120, 20, 4, '#b08a5e', 7); box(-30, -570, 60, 16, 4, '#b08a5e', 7);
  poly([[-150, 0], [-80, 0], [0, -150], [80, 0], [150, 0], [0, -230], [-150, 0]], 'rgba(0,0,0,0)', 8);
  for (const [a, b, c] of [[-120, -150, -62], [-80, -230, -44], [60, -190, 30]]) { limb([[a, b + 80], [c, b]], '#5a4028', 4); limb([[-a, b + 80], [-c, b]], '#5a4028', 4); }
  limb([[-100, -90], [-30, -330]], '#5a4028', 4); limb([[100, -90], [30, -330]], '#5a4028', 4);
});
// Hotel facade with a sign.
const LHOTEL = (x, y, s, f = 0, name = 'KHÁCH SẠN') => at(x, y, s, () => {
  box(-300, -420, 600, 420, 12, '#e9dcc3', 10); box(-320, -450, 640, 50, 10, '#a8663c', 9);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) box(-250 + c * 105, -370 + r * 100, 62, 74, 8, ((r + c) % 3 === 0 && (f >> 4) % 2 === 0) ? '#ffe45e' : '#bfe4f4', 7);
  box(-60, -120, 120, 120, 8, '#7a4a2a', 8); box(-140, -170, 280, 40, 8, '#e8484c', 8); words(name, 0, -150, 28, '#fff');
});
const LENV = (x, y, s, rot = 0, seal = '#e8484c') => at(x, y, s, () => { box(-120, -80, 240, 160, 10, '#fff6e6', 9); limb([[-120, -80], [0, 20], [120, -80]], '#b8a890', 7); ell(0, 20, 22, 22, seal, 6); }, rot);
const LBILL = (x, y, s, rot = 0, t = 'F') => at(x, y, s, () => { box(-100, -50, 200, 100, 8, '#bfe6b0', 8); ell(0, 0, 30, 30, '#8fc880', 5); words(t, 0, 4, 40, INK); }, rot);
const LBILLS = (x, y, s, n = 3, t = 'F') => { for (let i = 0; i < n; i++) LBILL(x + (i - (n - 1) / 2) * 30 * s, y - i * 14 * s, s, (i - 1) * .12, t); };
const LTRAIN = (x, y, s, f = 0) => at(x, y, s, () => {
  box(-300, -150, 600, 150, 22, '#4a6a9c', 9); for (let i = 0; i < 5; i++) box(-260 + i * 105, -125, 70, 60, 8, '#bfe4f4', 6);
  ell(-200, 10, 34, 34, INK, 0); ell(-60, 10, 34, 34, INK, 0); ell(120, 10, 34, 34, INK, 0); ell(240, 10, 34, 34, INK, 0);
  for (let i = 0; i < 3; i++) ell(300 + 20 + i * 40 + ((f * 2) % 40), -170 - i * 36, 22 + i * 8, 20 + i * 6, 'rgba(255,255,255,.7)', 0);
  box(-300, 24, 600, 14, 4, '#2f2430', 0);
});
const LSAFE = (x, y, s, open = 0) => at(x, y, s, () => { box(-130, -170, 260, 240, 14, '#7d8196', 10); box(-100, -140, 200, 180, 8, open ? '#2f2430' : '#9aa0b8', 8); if (!open) { ell(0, -50, 34, 34, '#c8c4d8', 8); limb([[0, -50], [0, -78]], INK, 6); } else { poly([[100, -140], [160, -110], [160, 10], [100, 40]], '#9aa0b8', 8); } });
const LBARSG = (x, y, s, w = 500) => at(x, y, s, () => { box(-w / 2 - 30, -330, w + 60, 36, 6, '#4a4a62', 8); box(-w / 2 - 30, 150, w + 60, 36, 6, '#4a4a62', 8); for (let i = 0; i < 7; i++) box(-w / 2 + i * (w / 6) - 12, -300, 24, 450, 6, '#7d8196', 7); });
const LISLAND = (x, y, s, f = 0) => at(x, y, s, () => {
  ell(0, 120, 500, 60, '#6fb0d8', 0); for (let i = 0; i < 4; i++) limb([[-420 + i * 230 + Math.sin(f * .08 + i) * 14, 140], [-340 + i * 230 + Math.sin(f * .08 + i) * 14, 140]], '#fff6e6', 8);
  poly([[-300, 90], [-220, -60], [-60, -90], [120, -70], [300, 90]], '#9a8f80', 10); box(-130, -190, 230, 120, 8, '#d8d2c4', 9);
  for (let i = 0; i < 6; i++) box(-110 + i * 36, -170, 18, 50, 3, '#6a6580', 4);
  box(110, -150, 40, 80, 6, '#d8d2c4', 8); poly([[104, -150], [130, -190], [156, -150]], '#e8484c', 7);
});
const LHANDCUFF = (x, y, s) => at(x, y, s, () => { for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 70, 0, 58, 0, TAU); ctx.lineWidth = 22; ctx.strokeStyle = '#8a8fa8'; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } limb([[-20, 0], [20, 0]], INK, 14); });
const LNEWS = (x, y, s, head = 'TIN TỨC', rot = 0) => at(x, y, s, () => { box(-190, -150, 380, 300, 8, '#f4ecd8', 9); words(head, 0, -108, 34, INK); limb([[-160, -70], [160, -70]], INK, 5); for (let i = 0; i < 4; i++) { limb([[-160, -30 + i * 34], [-10, -30 + i * 34]], '#8a7a6a', 6); limb([[30, -30 + i * 34], [160, -30 + i * 34]], '#8a7a6a', 6); } }, rot);
const LMAGBOX = (x, y, s, f = 0) => at(x, y, s, () => { box(-180, -90, 360, 180, 16, '#a8663c', 10); box(-150, -60, 300, 30, 6, '#7a4a2a', 6); ell(-90, 40, 18, 18, '#ffd24a', 5); ell(0, 40, 18, 18, '#ffd24a', 5); ell(90, 40, 18, 18, '#ffd24a', 5); limb([[130, -90], [170 + Math.sin(f * .2) * 10, -160]], INK, 8); });
const LFAKE = (x, y, s, f = 0) => at(x, y, s, () => { box(-110, -40, 220, 80, 6, '#b8e0a8', 8); words('GIẢ', 0, 12, 50, '#e8484c'); });
const LWARN = (x, y, s, f = 0) => at(x, y, s * (1 + .05 * Math.sin(f * .3)), () => { poly([[-110, 80], [110, 80], [0, -110]], '#ffd24a', 11); box(-10, -50, 20, 80, 8, INK, 0); ell(0, 60, 11, 11, INK, 0); });
const LCALL = (x, y, s, name, sub, f = 0, col = '#e8484c') => at(x, y, s, () => { box(-160, -280, 320, 560, 44, '#2f2430', 9); box(-138, -240, 276, 480, 18, '#3b3b60', 0); ell(0, -130, 46, 46, '#9a9ab8', 5); words(name, 0, -40, 40, '#fff'); words(sub, 0, 10, 28, '#ffe9b0'); ell(-70, 160 + Math.sin(f * .4) * 4, 40, 40, '#e8484c', 6); ell(70, 160 - Math.sin(f * .4) * 4, 40, 40, '#4c9a72', 6); });
const LSMS = (x, y, s, lines, col = '#fff6e6') => at(x, y, s, () => { box(-340, -80, 680, 160, 30, col, 8); lines.forEach((t, i) => words(t, 0, -22 + i * 52, 36, INK)); });
const LCLOCK = (x, y, s, f = 0, a = 0, b = 1) => at(x, y, s, () => { ell(0, 0, 100, 100, '#fff6e6', 10); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; limb([[Math.cos(an) * 78, Math.sin(an) * 78], [Math.cos(an) * 90, Math.sin(an) * 90]], INK, 5); } const t = prog(f, a, b) * 6 * TAU; limb([[0, 0], [Math.cos(t - 1.57) * 70, Math.sin(t - 1.57) * 70]], '#e8484c', 7); limb([[0, 0], [Math.cos(t / 12 - 1.57) * 44, Math.sin(t / 12 - 1.57) * 44]], INK, 9); });
const LPOT = (x, y, s, f = 0) => at(x, y, s, () => { for (let i = 0; i < 3; i++) { const q = ((f * 1.2 + i * 14) % 42) / 42; ell(-30 + i * 30 + Math.sin(q * 6) * 8, -90 - q * 80, 14, 14, 'rgba(255,255,255,' + (.7 - q * .6) + ')', 0); } box(-110, -70, 220, 130, 28, '#c8c4d8', 10); box(-130, -86, 260, 30, 10, '#8a8fa8', 8); limb([[-110, -20], [-160, -20]], INK, 12); limb([[110, -20], [160, -20]], INK, 12); });
const LKEYS = (x, y, s) => at(x, y, s, () => { ell(0, 0, 30, 30, '#ffd24a', 8); limb([[28, 0], [110, 0]], '#ffd24a', 14); limb([[80, 0], [80, 24]], '#ffd24a', 12); limb([[104, 0], [104, 20]], '#ffd24a', 12); });
const LLOCK = (x, y, s, open = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, -40, 50, Math.PI, open ? Math.PI * 1.7 : 0); ctx.lineWidth = 20; ctx.strokeStyle = '#8a8fa8'; ctx.stroke(); box(-80, -20, 160, 120, 16, '#ffd24a', 10); ell(0, 30, 14, 14, INK, 0); });
const LLINK = (x, y, s, t = 'bit.ly/???', f = 0) => at(x, y, s, () => { box(-260, -50, 520, 100, 50, '#cfeaff', 8); words(t, 0, 8, 44, '#2a5ab0'); });
const LCHECK = (x, y, s, ok = 1) => at(x, y, s, () => { ell(0, 0, 70, 70, ok ? '#4c9a72' : '#e8484c', 9); if (ok) limb([[-30, 4], [-8, 28], [34, -22]], '#fff', 14); else { limb([[-26, -26], [26, 26]], '#fff', 14); limb([[26, -26], [-26, 26]], '#fff', 14); } });
const LSTAMP = (x, y, s, t, rot = -.2, col = '#e8484c') => at(x, y, s, () => { box(-190, -60, 380, 120, 12, 'rgba(0,0,0,0)', 0); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.strokeRect(-190, -60, 380, 120); words(t, 0, 16, 60, col); }, rot);
const LPAD = (x, y, s) => at(x, y, s, () => { box(-120, -150, 240, 300, 12, '#fff6e6', 9); for (let i = 0; i < 6; i++) limb([[-80, -90 + i * 36], [80, -90 + i * 36]], '#b8a890', 5); ell(0, -170, 30, 14, '#8a8fa8', 6); });
const LCAR = (x, y, s, flip = 1) => LCARV(x, y, s, '#2f2f4f', flip);
const LCROWD = (x, y, n, s, gap, f, hi = -1) => LROW(x, y, n, s, gap, 1, hi, f);
const S = t => Math.round(t * 30);
const K = (f, t) => pop(f, S(t));
const SC = (t0, t1, bg, fn, z = [1.0, 1.05]) => [S(t0), f => { const a = S(t0), b = S(t1); const cam = LCAM(f, a, b, z[0], z[1]); LBG(f, bg); view(cam, 1, () => fn(f, a, b)); }];
const SG = (f, t, lines, size, o, y) => sign(LCX, y || (lines.length > 1 ? 170 : 120), K(f, t), lines, size, o);
const TW = '#fff6e6', TY = '#ffe9b0', TG = '#c9f0c0', TR = '#ffd6d6';

// Part 1: hook + intro (0 - 53.2)
const P1 = [
  SC(0, 4.4, LY, (f, a) => { LFLOOR(880, '#d9b07a'); LTOWER(960, 880, .6 * K(f, .1) + .001); NA(1480, 880, 1.0, { expr: 'smug', arms: 'point', f }); TI(440, 880, 1.0, { expr: 'happy', arms: 'hang', f }); LT(f, .1, 960, 120, 'NA ĐANG BÁN THÁP EIFFEL', TW, 62, 880); LT(f, 2.5, 960, 215, 'GIÁ HỮU NGHỊ. CHỈ HÔM NAY!', TY, 44, 700); }, [1.1, 1.0]),
  SC(4.4, 10.6, LB, (f, a) => { LFLOOR(880, '#7aa0c8'); LTOWER(960, 880, .55); TI(440, 880, 1.0, { expr: 'shock', arms: 'up', f }); NA(1480, 880, 1.0, { expr: 'smug', arms: 'cross', f }); LT(f, 5.2, 440, 190, 'THẬT HẢ? BAO NHIÊU?', TW, 46, 620); LT(f, 7.0, 1480, 190, 'GIÁ BÍ MẬT', TY, 50, 420); LT(f, 7.9, 960, 340, 'CHUYỂN TIỀN NGAY', TR, 54, 600); LT(f, 9.2, 960, 440, 'ĐỪNG NÓI VỚI AI', TR, 54, 600); }),
  SC(10.6, 16.5, LO, (f, a) => { LFLOOR(880, '#d9b07a'); TI(600, 880, 1.1, { expr: 'happy', arms: 'up', f }); NA(1400, 880, 1.0, { expr: 'flat', arms: 'cross', f }); at(960, 600, K(f, 10.9), () => { box(-90, -60, 180, 120, 20, '#a8663c', 9); box(-90, -60, 180, 36, 20, '#7a4a2a', 8); }); if (f > S(11.5)) LBILLS(960 + Math.sin(f * .2) * 8, 520 - (f - S(11.5)) * 1.2, 1.0, 3, '$'); LT(f, 10.8, 600, 150, 'TÍ RÚT VÍ, MẮT SÁNG RỰC', TW, 42, 700); LT(f, 14.0, 1400, 200, 'ĐÚNG ĐIỀU KẺ LỪA ĐẢO MONG ĐỢI', TR, 40, 900); }),
  SC(16.5, 25.0, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); NA(1500, 880, 1.0, { expr: 'happy', arms: 'wave', f }); TI(420, 880, 1.0, { expr: f < S(22.1) ? 'flat' : 'shock', arms: f < S(22.1) ? 'hang' : 'think', f }); LT(f, 17.1, 1500, 190, 'TỚ ĐÙA THÔI', TW, 46, 460); at(960, 380, K(f, 19.6), () => { box(-300, -90, 600, 180, 22, '#e8484c', 10); words('PARIS · 1925', 0, 20, 90, '#fff'); }); LTOWER(960, 880, .35); LT(f, 22.8, 420, 190, 'BÁN ĐƯỢC CẢ THÁP?', TY, 44, 600); }),
  SC(25.0, 35.8, LN, (f, a) => { LTOWER(1500, 900, .62, '#6a5a7a'); QUAN(600, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LT(f, 25.1, 960, 130, 'MỘT KẺ LỪA ĐẢO NỔI TIẾNG', TW, 54, 880); LT(f, 27.4, 960, 235, 'NGƯỜI ĐƯỢC CHO LÀ "ĐÃ BÁN" THÁP EIFFEL', TY, 40, 1000); LT(f, 30.2, 1150, 420, 'KẺ PHẠM TỘI, KHÔNG PHẢI ANH HÙNG', TR, 44, 880); LT(f, 34.4, 1150, 520, 'KỂ ĐỂ HIỂU VÀ BIẾT ĐƯỜNG TRÁNH', TG, 42, 800); }),
  SC(35.8, 43.6, LR, (f, a) => { LFLOOR(900, '#a83c40'); LSCALES(960, 700, 1.2, Math.sin(f * .05) * 20); LT(f, 35.9, 960, 130, 'MỘT SỐ CHI TIẾT CHỈ LÀ "TƯƠNG TRUYỀN"', TW, 50, 1100); LT(f, 37.6, 560, 330, 'LỜI KỂ TỪ CHÍNH KẺ LỪA ĐẢO', TY, 38, 640); LT(f, 39.4, 1360, 330, 'VÀ BÀI BÁO VIẾT VỀ SAU', TY, 38, 640); LT(f, 41.3, 960, 810, 'CHỖ NÀO CHƯA CHẮC: NÓI RÕ', TG, 46, 800); }),
  SC(43.6, 53.2, LG, (f, a) => { LFLOOR(880, '#3c7a58'); big('5', 380, 540, K(f, 44.4), 380, '#fff0c9', -.03); LT(f, 44.5, 380, 770, 'DẤU HIỆU LỪA ĐẢO', TW, 44, 520); big('3', 960, 540, K(f, 46.9), 380, '#ffe45e', -.03); LT(f, 47.0, 960, 770, 'BƯỚC TỰ BẢO VỆ', TW, 44, 520); phone(1500, 520, .8 * K(f, 49.8), ['Mẹ ♥']); LT(f, 49.9, 1500, 840 - 20, 'CÚ LẬT: NA THỬ TÍ', TY, 40, 520); LT(f, 51.7, 960, 150, 'BẮT ĐẦU THÔI', TW, 56, 560); }),
];
// Part 2: chapter 1 (53.2) and chapter 2 (115.1)
const P2 = [
  [S(53.2), f => LCHAPTER(f, S(53.2), 1, 'PARIS, 1925', LO)],
  SC(55.6, 60.2, LB, (f, a) => { LFLOOR(900, '#7aa0c8'); LTOWER(960, 900, 1.0, '#8a6a4a'); LT(f, 55.7, 480, 200, 'HỘI CHỢ THẾ GIỚI PARIS', TW, 46, 700); LT(f, 58.6, 1480, 200, 'NĂM 1889', TY, 64, 520); }, [1.0, 1.08]),
  SC(60.2, 67.4, LY, (f, a) => { LFLOOR(880, '#d9b07a'); LTOWER(1500, 880, .7, '#6a5a4a'); for (let i = 0; i < 3; i++) { LHEAD(300 + i * 330, 640, 1.5 * K(f, 62.4 + i * .4), LHAIR[i]); LNEWS(300 + i * 330, 380, .5 * K(f, 62.6 + i * .4), 'PHẢN ĐỐI', (i - 1) * .12); } LT(f, 60.3, 960, 120, 'KHÔNG AI CŨNG YÊU NÓ', TW, 52, 760); LT(f, 62.4, 520, 850 - 30, 'NGHỆ SĨ KÝ THƯ PHẢN ĐỐI', TY, 40, 640); LT(f, 64.8, 1400, 250, '"BÓNG SẮT XẤU XÍ"', TR, 44, 520); }),
  SC(67.4, 75.4, LP, (f, a) => { LTIMELINE(960, 560, 1500, [.05, .5, .95], smooth(prog(f, S(67.6), S(73.6))), '#e8484c'); LT(f, 67.5, 960, 130, 'GIẤY PHÉP: KHOẢNG 20 NĂM', TW, 54, 880); LT(f, 68.0, 300, 660, '1889', TY, 44, 220); LT(f, 69.4, 960, 660, '~1909', TY, 44, 240); LT(f, 70.1, 960, 780, 'RỒI CÓ THỂ BỊ DỠ ĐI', TR, 44, 600); LT(f, 73.4, 1620, 660, '1925', TG, 44, 240); LT(f, 73.5, 1500, 400, 'HƠN 30 NĂM TRÔI QUA', TG, 40, 640); LTOWER(300, 480, .22); }),
  SC(75.4, 83.9, LN, (f, a) => { LFLOOR(900, '#3b3b60'); LTOWER(480, 900, .9, '#7a5a3a'); LBUCKET(1250, 790, 1.4 * K(f, 75.8)); LBILLS(1600, 780, 1.4 * K(f, 78.0), 4); LT(f, 75.5, 960, 120, 'SẮT THÉP PHẢI SƠN, PHẢI BẢO DƯỠNG', TW, 48, 1000); LT(f, 78.0, 1450, 520, 'RẤT TỐN TIỀN', TR, 50, 520); LT(f, 80.0, 960, 235, 'MỌI TRÒ LỪA KHÉO BẮT ĐẦU TỪ MỘT MẨU SỰ THẬT', TY, 38, 1200); }),
  SC(83.9, 95.5, LO, (f, a) => { LFLOOR(880, '#d9b07a'); QUAN(560, 880, 1.0, { expr: 'smug', arms: 'hips', f }); LT(f, 84.0, 560, 150, 'NHÂN VẬT CHÍNH: VICTOR LUSTIG', TW, 38, 800); LT(f, 85.6, 1400, 300, 'SINH NĂM 1890, BOHEMIA (SÉC)', TY, 38, 760); LT(f, 90.9, 1400, 420, 'NÓI ĐƯỢC VÀI THỨ TIẾNG', TG, 38, 700); LT(f, 92.1, 1400, 520, 'ĂN MẶC LỊCH SỰ, NÓI NĂNG NHẸ NHÀNG', TG, 36, 840); LT(f, 94.0, 1400, 620, 'RẤT BIẾT NHÌN NGƯỜI', TG, 38, 640); }),
  SC(95.5, 106.0, LY, (f, a) => { LFLOOR(880, '#d9b07a'); QUAN(520, 880, 1.0, { expr: f < S(100.9) ? 'flat' : 'smug', arms: 'hold', f }); LNEWS(1350, 600, 1.4 * K(f, 95.9), 'TỐN KÉM', .05); LT(f, 95.6, 1350, 130, 'NĂM 1925: MỘT BÀI BÁO', TW, 52, 760); at(480, 150, K(f, 102.4), () => LTHINK(0, 0, .85, 'SẮT VỤN?')); }),
  SC(106.0, 115.1, LB, (f, a) => { LFLOOR(880, '#7aa0c8'); TI(480, 880, 1.0, { expr: 'shock', arms: 'think', f }); NA(1440, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LT(f, 106.4, 480, 200, 'TỪ MỘT BÀI BÁO Á?', TW, 44, 560); LT(f, 109.7, 1440, 150, 'KẺ LỪA ĐẢO GIỎI KHÔNG CẦN PHÉP THUẬT', TY, 34, 780); LT(f, 111.6, 1440, 240, 'MẨU SỰ THẬT + CÂU CHUYỆN NGHE CÓ LÝ', TG, 34, 780); }),
  [S(115.1), f => LCHAPTER(f, S(115.1), 2, 'CUỘC HỌP KÍN', LP)],
  SC(117.2, 123.2, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); LTABLE(960, 800, 1.6); QUAN(520, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LPAPER(900, 520, 2.2 * K(f, 119.4), f); if (f > S(120.9)) LSTAMP(900, 520, .9 * K(f, 120.9), 'GIẢ', -.25); LT(f, 117.3, 960, 120, 'LUSTIG BẮT ĐẦU BẰNG GIẤY TỜ', TW, 52, 920); LT(f, 119.5, 1460, 400, 'GIẤY TIÊU ĐỀ GIẢ', TR, 46, 560); LT(f, 121.1, 1460, 500, 'GIỐNG CỦA MỘT BỘ PHÁP', TY, 38, 600); }),
  SC(123.2, 130.0, LR, (f, a) => { LFLOOR(900, '#a83c40'); QUAN(500, 880, 1.0, { expr: 'smug', arms: 'cheek', f }); at(1250, 480, K(f, 124.4), () => { box(-380, -120, 760, 240, 22, '#fff6e6', 10); words('PHÓ TỔNG GIÁM ĐỐC', 0, -30, 52, INK); words('BỘ BƯU ĐIỆN VÀ ĐIỆN BÁO', 0, 40, 44, INK); }); LT(f, 123.3, 1250, 130, 'TỰ XƯNG LÀ...', TW, 46, 460); LT(f, 127.0, 1250, 760 - 20, 'NGHE RẤT QUAN TRỌNG', TY, 44, 620); LT(f, 128.0, 1250, 810, 'MÀ KHÓ KIỂM TRA', TR, 44, 560); }),
  SC(130.0, 140.6, LB, (f, a) => { LFLOOR(920, '#7aa0c8'); LHOTEL(960, 960, 1.05 + (f - S(130)) * .00005, f); LT(f, 130.1, 560, 120, 'ĐỊA ĐIỂM', TW, 50, 360); LT(f, 131.4, 1440, 120, 'KHÁCH SẠN CRILLON (THEO NHIỀU LỜI KỂ)', TY, 34, 900); LT(f, 133.8, 960, 235, 'SANG TRỌNG GIỮA PARIS', TW, 44, 640); LT(f, 138.2, 960, 330, '"KẺ LỪA ĐẢO NÀO DÁM THUÊ CHỖ NÀY?"', TG, 38, 1000); }),
  SC(140.6, 147.2, LY, (f, a) => { LFLOOR(880, '#d9b07a'); LROW(330, 640, 5, 1.2, 300, 0, -1, f); for (let i = 0; i < 5; i++) LENV(330 + i * 300 + (1 - K(f, 141.0 + i * .3)) * -300, 400 - (1 - K(f, 141.0 + i * .3)) * 250, .5, (i - 2) * .1); LT(f, 140.7, 960, 120, 'THƯ MỜI CHO CÁC CHỦ THẦU SẮT VỤN', TW, 48, 1100); LT(f, 144.9, 960, 250, 'NĂM NGƯỜI? SÁU NGƯỜI? (NGUỒN LỆCH NHAU)', TY, 40, 1000); }),
  SC(147.2, 153.6, LN, (f, a) => { LFLOOR(900, '#3b3b60'); LTABLE(960, 820, 1.9); LROW(560, 600, 4, 1.0, 270, 2, -1, f); QUAN(1620, 880, .9, { expr: 'smug', arms: 'point', f }); LLOCK(960, 420, 1.0); LT(f, 147.3, 960, 120, 'CUỘC HỌP KÍN', TW, 56, 600); LT(f, 149.4, 960, 235, 'VIỆC CỰC KỲ NHẠY CẢM', TR, 46, 700); }),
  SC(153.6, 160.5, LY, (f, a) => { LFLOOR(880, '#d9b07a'); QUAN(480, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LTOWER(1100, 880, .55 * K(f, 154.2), '#8a6a4a'); LBILLS(1600, 760, 1.2 * K(f, 158.4), 4); LT(f, 154.2, 960, 120, 'THÀNH PHỐ KHÔNG ĐỦ TIỀN BẢO DƯỠNG THÁP', TW, 44, 1100); LT(f, 156.7, 960, 215, 'MUỐN DỠ THÁP, BÁN SẮT VỤN', TY, 44, 800); LT(f, 158.4, 1620, 520, 'GIÁ TỐT NHẤT', TG, 44, 460); }),
  SC(160.5, 167.6, LR, (f, a) => { LFLOOR(900, '#a83c40'); big('SHH!', 700, 500, K(f, 160.7), 220, '#fff0c9', -.03); LSTAMP(700, 720, 1.0 * K(f, 161.4), 'CHƯA CÔNG BỐ', -.1, '#fff0c9'); LROW(1250, 650, 4, 1.2, 190, 4, -1, f); for (let i = 0; i < 4; i++) if (f > S(163.8)) at(1250 + i * 190, 400 + Math.sin(f * .5 + i) * 10, 1, () => big('!', 0, 0, 1, 110, '#ffe45e')); LT(f, 163.1, 1480, 250, 'LỘ RA: DÂN PARIS PHẢN ĐỐI', TW, 40, 800); }),
  SC(167.6, 175.6, LG, (f, a) => { LFLOOR(900, '#3c7a58'); LTOWER(560, 900, .95, '#8a6a4a'); for (let i = 0; i < 6; i++) box(1100 + (i % 3) * 150, 860 - Math.floor(i / 3) * 56, 140, 50, 8, '#8a8fa8', 8); LT(f, 167.7, 1300, 150, 'HÀNG NGHÌN TẤN SẮT', TW, 48, 700); LT(f, 170.0, 1400, 250, 'MỎ VÀNG CỦA NGHỀ PHẾ LIỆU', TY, 38, 700); LCLOCK(1620, 520, 1.1 * K(f, 172.2), f, S(172.2), S(175.1)); LT(f, 172.2, 1620, 390, 'CHÀO GIÁ TRONG VÀI NGÀY', TR, 34, 560); }),
  SC(175.6, 182.3, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(500, 880, 1.0, { expr: 'smug', arms: 'think', f }); NA(1420, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LT(f, 176.0, 500, 190, 'NGHE HỢP LÝ MÀ. THÁP TỐN TIỀN THẬT', TW, 36, 900); at(960, 340, K(f, 179.4), () => { box(-280, -60, 560, 120, 20, '#4c9a72', 9); words('NỬA ĐẦU: CÓ THẬT', 0, 14, 40, '#fff'); }); at(960, 500, K(f, 180.9), () => { box(-280, -60, 560, 120, 20, '#e8484c', 9); words('NỬA SAU: BỊA', 0, 14, 40, '#fff'); }); }),
];
// Part 3: chapter 3 (182.3) and chapter 4 (259.3)
const P3 = [
  [S(182.3), f => LCHAPTER(f, S(182.3), 3, 'NGƯỜI BỊ CHỌN', LN)],
  SC(184.1, 189.6, LN, (f, a) => { LFLOOR(900, '#3b3b60'); LROW(560, 640, 5, 1.2, 250, 0, Math.floor(prog(f, S(184.5), S(189.4)) * 4.99), f); QUAN(1700, 880, .8, { expr: 'smug', arms: 'point', f }); LT(f, 184.2, 960, 120, 'LUSTIG KHÔNG CHỈ NÓI. ÔNG QUAN SÁT', TW, 48, 1100); LT(f, 187.5, 960, 810, 'AI ĐANG CẦN ĐƯỢC CÔNG NHẬN NHẤT?', TY, 44, 1000); }),
  SC(189.6, 196.9, LY, (f, a) => { LFLOOR(880, '#d9b07a'); BUYER(560, 880, 1.0, { expr: 'happy', arms: 'hang', f }); LT(f, 190.6, 1250, 200, 'ANDRÉ POISSON', TW, 56, 560); LT(f, 192.2, 1250, 330, 'DOANH NHÂN MỚI Ở PARIS', TY, 40, 640); LT(f, 194.0, 1250, 430, 'CHƯA CÓ TÊN TUỔI TRONG GIỚI', TY, 40, 760); LT(f, 195.4, 1250, 530, 'RẤT MUỐN ĐƯỢC CHẤP NHẬN', TG, 40, 700); LT(f, 189.7, 560, 150, 'THEO CÁC LỜI KỂ', TW, 36, 440); }),
  SC(196.9, 203.3, LG, (f, a) => { LFLOOR(880, '#3c7a58'); BUYER(480, 880, 1.0, { expr: 'smug', arms: 'cheek', f }); LCHECK(1050, 520, 1.6 * K(f, 198.0), 1); LT(f, 197.0, 1300, 160, 'ÔNG POISSON KHÔNG NGỐC', TW, 52, 880); LT(f, 199.4, 1300, 740, 'MỘT NGƯỜI BÌNH THƯỜNG', TY, 44, 700); LT(f, 200.9, 1300, 810, 'BỊ ĐẶT VÀO TÌNH HUỐNG DỰNG RẤT KỸ', TG, 38, 1000); }),
  SC(203.3, 211.8, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); LTABLE(960, 800, 1.5); QUAN(420, 880, 1.0, { expr: 'sad', arms: 'shrug', f }); BUYER(1500, 880, 1.0, { expr: 'flat', arms: 'think', f }); LT(f, 203.4, 960, 120, 'LUSTIG HẸN GẶP RIÊNG', TW, 52, 760); LT(f, 206.4, 420, 130, 'TỎ RA KHÓ XỬ', TY, 40, 460); LT(f, 207.9, 960, 330, 'LƯƠNG CÔNG CHỨC THẤP', TR, 40, 600); LT(f, 209.3, 960, 430, 'PHẢI SỐNG SANG, TIẾP KHÁCH', TY, 36, 700); }),
  SC(211.8, 218.7, LR, (f, a) => { LFLOOR(900, '#a83c40'); LENV(960, 560, 2.2 * K(f, 212.0), Math.sin(f * .08) * .05); LBILLS(960, 570, 1.6 * K(f, 213.3), 3); LT(f, 211.9, 960, 120, 'CỚ NHẸ NHÀNG: TIỀN LÓT TAY', TW, 52, 920); LT(f, 214.9, 560, 840 - 30, 'MUỐN THẮNG THẦU', TY, 42, 560); LT(f, 216.9, 1360, 840 - 30, 'PHẢI CÓ KHOẢN KÍN ĐÁO', TR, 42, 700); }),
  SC(218.7, 226.3, LB, (f, a) => { LFLOOR(880, '#7aa0c8'); BUYER(520, 880, 1.0, { expr: 'happy', arms: 'up', f }); at(520, 200, K(f, 218.9), () => LTHINK(0, 0, .9, 'CƠ HỘI DUY NHẤT!')); LBILLS(1250, 760, 1.6 * K(f, 222.8), 5); LENV(1600, 700, 1.0 * K(f, 224.1), .1); LT(f, 222.8, 1380, 200, '~70.000 FRANC', TW, 56, 560); LT(f, 224.1, 1380, 300, '(NHIỀU NGUỒN GHI)', TY, 34, 460); }),
  SC(226.3, 233.1, LG, (f, a) => { LFLOOR(900, '#3c7a58'); const x = lerp(-300, 1500, smooth(prog(f, S(226.4), S(233.0)))); LTRAIN(x, 880, .8, f); LT(f, 226.4, 960, 130, 'LUSTIG RỜI PARIS BẰNG TÀU', TW, 52, 880); LT(f, 228.1, 960, 240, 'MANG THEO SỐ TIỀN', TY, 44, 600); LT(f, 231.3, 960, 420, 'ÔNG POISSON KHÔNG BÁO CÔNG AN', TR, 48, 1000); }),
  SC(233.1, 241.0, LN, (f, a) => { LFLOOR(900, '#3b3b60'); BUYER(480, 880, 1.0, { expr: 'sad', arms: 'hang', f }); sweat(560, 380, f); LT(f, 233.2, 960, 120, 'VÌ SAO KHÔNG BÁO?', TW, 56, 700); at(1250, 420, K(f, 234.1), () => { box(-340, -70, 680, 140, 22, '#fff6e6', 9); words('SỢ BỊ LIÊN LỤY', 0, 14, 46, INK); }); at(1250, 600, K(f, 237.0), () => { box(-400, -70, 800, 140, 22, '#fff6e6', 9); words('XẤU HỔ VỚI GIỚI THƯƠNG NHÂN', 0, 14, 40, INK); }); }),
  SC(241.0, 248.2, LY, (f, a) => { LFLOOR(880, '#d9b07a'); QUAN(500, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LNEWS(1100, 560, 1.4, 'IM LẶNG', -.05); LT(f, 241.1, 960, 120, 'LUSTIG ĐÃ ĐOÁN TRƯỚC', TW, 52, 760); LT(f, 244.2, 1500, 240, 'QUAY LẠI PARIS CÙNG NĂM', TY, 40, 700); LT(f, 245.8, 1500, 340, 'THỬ VỚI NHÓM CHỦ THẦU KHÁC', TY, 36, 780); }),
  SC(248.2, 252.2, LR, (f, a) => { LFLOOR(900, '#a83c40'); LWARN(560, 560, 1.6, f); LT(f, 248.3, 1250, 400, 'CÓ NGƯỜI SINH NGHI', TW, 48, 700); LT(f, 248.8, 1250, 500, 'BÁO CẢNH SÁT', TR, 48, 560); LARROW(900, 780, 1600, 780, '#fff0c9', 20); LT(f, 250.4, 1250, 810, 'LUSTIG TRỐN SANG MỸ', TY, 44, 600); }),
  SC(252.2, 259.3, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(500, 880, 1.0, { expr: 'shock', arms: 'point', f }); NA(1420, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LT(f, 252.9, 500, 190, 'VẬY LÀ BÁN THÁP HAI LẦN?', TW, 40, 700); LT(f, 255.6, 1420, 150, 'NÓI CHO ĐÚNG:', TY, 40, 440); LT(f, 256.5, 1420, 240, 'MỘT LẦN LẤY ĐƯỢC TIỀN, MỘT LẦN SUÝT NỮA', TG, 32, 880); }),
  [S(259.3), f => LCHAPTER(f, S(259.3), 4, 'KẺ LỪA ĐẢO Ở MỸ', LB)],
  SC(261.4, 268.3, LB, (f, a) => { LFLOOR(900, '#7aa0c8'); QUAN(480, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LMAGBOX(1300, 640, 1.7 * K(f, 263.6), f); LT(f, 261.5, 960, 120, 'Ở MỸ, LUSTIG VẪN TIẾP TỤC', TW, 52, 860); LT(f, 263.7, 1300, 340, 'HỘP RUMANI', TY, 64, 520); LT(f, 266.2, 1300, 810, '"CHIẾC HỘP IN RA TIỀN"', TR, 42, 700); }),
  SC(268.3, 275.4, LY, (f, a) => { LFLOOR(880, '#d9b07a'); LMAGBOX(660, 700, 1.5, f); at(220, 330, 1, () => { LBILL(0, 0, K(f, 268.5), -.2, '$'); }); LT(f, 268.4, 960, 120, 'BỎ MỘT TỜ TIỀN THẬT VÀO', TW, 48, 900); LCLOCK(1200, 580, 1.0 * K(f, 269.9), f, S(269.9), S(272.3)); LT(f, 269.9, 1200, 380, 'CHỜ ~6 GIỜ', TY, 40, 460); LBILLS(1620, 620, 1.2 * K(f, 270.8), 2, '$'); LT(f, 270.9, 1620, 480, 'RA TỜ THỨ HAI?', TG, 38, 520); LT(f, 272.5, 960, 840 - 20, 'THẬT RA: MỘT TỜ THẬT KHÁC ĐÃ CẤT SẴN', TR, 44, 1100); }),
  SC(275.4, 283.7, LN, (f, a) => { LFLOOR(900, '#3b3b60'); P(1560, 880, 1.0, 'manager', { expr: 'smug', arms: 'cross', f }); QUAN(360, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LT(f, 275.5, 960, 120, 'CHUYỆN NỔI TIẾNG NHẤT: AL CAPONE', TW, 48, 1000); LT(f, 277.9, 960, 225, '(TƯƠNG TRUYỀN)', TR, 44, 500); LT(f, 279.6, 960, 420, '50.000 ĐÔ ĐỂ ĐẦU TƯ', TY, 40, 600); LT(f, 281.4, 960, 510, 'NHÂN ĐÔI SAU 2 THÁNG', TG, 36, 600); LBILLS(960, 760, 1.2 * K(f, 279.8), 5, '$'); }),
  SC(283.7, 291.9, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); LSAFE(480, 760, 1.5, f > S(284.8) ? 1 : 0); P(1440, 880, 1.0, 'manager', { expr: f < S(288.7) ? 'flat' : 'happy', arms: 'hang', f }); LCAL(960, 540, 1.0 * K(f, 285.0), 'THÁNG', '2'); LT(f, 283.8, 960, 120, 'CẤT KÉT. SAU 2 THÁNG TRẢ NGUYÊN VẸN', TW, 44, 1000); LT(f, 286.3, 960, 860 - 40, '"KẾ HOẠCH HỎNG"', TR, 44, 500); LT(f, 289.2, 1150, 250, 'THƯỞNG 5.000 ĐÔ?', TY, 42, 560); }),
  SC(291.9, 299.8, LR, (f, a) => { LFLOOR(900, '#a83c40'); LSTAMP(960, 420, 1.5 * K(f, 292.2), 'GIAI THOẠI', -.08, '#fff0c9'); LSCALES(960, 800, .9, Math.sin(f * .05) * 20); LT(f, 293.8, 460, 640, 'SỐ TIỀN: KHI 5.000', TY, 38, 520); LT(f, 295.6, 1460, 640, 'KHI CHỈ 1.000 ĐÔ', TY, 38, 520); LT(f, 297.3, 960, 130, 'KHÓ CÓ TÀI LIỆU ĐỘC LẬP KIỂM CHỨNG', TW, 42, 1100); }),
  SC(299.8, 309.4, LB, (f, a) => { LFLOOR(900, '#7aa0c8'); LT(f, 299.9, 960, 120, 'PHẦN CHẮC HƠN: KẾT CỤC', TW, 54, 860); LFAKE(420, 560, 1.4 * K(f, 301.9), f); LFAKE(620, 640, 1.2 * K(f, 302.3), f); LT(f, 301.9, 520, 380, '~1930: LÀM TIỀN GIẢ', TR, 40, 640); LHANDCUFF(1400, 640, 1.2 * K(f, 306.8)); LT(f, 305.9, 1400, 380, '10/5/1935: BỊ BẮT', TY, 44, 560); LT(f, 308.0, 1400, 820 - 10, 'TẠI NEW YORK', TW, 40, 480); }),
  SC(309.4, 316.6, LO, (f, a) => { LFLOOR(880, '#d9b07a'); LBARSG(560, 560, 1.0, 360); QUAN(560, 920, .5, { expr: 'smug', arms: 'hang', f }); limb([[800, 330], [800 + 30, 330 + 360 * prog(f, S(310.7), S(312.9))]], '#fff0c9', 8); LT(f, 309.5, 960, 120, '1/9/1935: TRỐN BẰNG DÂY TỰ CHẾ', TW, 48, 1000); LT(f, 313.5, 1420, 420, '27 NGÀY SAU', TY, 52, 520); LT(f, 314.7, 1420, 530, 'BỊ BẮT LẠI Ở PITTSBURGH', TR, 40, 760); }),
  SC(316.6, 321.0, LN, (f, a) => { LISLAND(960, 760, 1.3, f); LT(f, 316.7, 960, 130, 'THÁNG 12/1935: BỊ KẾT ÁN', TW, 50, 860); LT(f, 318.5, 960, 240, 'NHÀ TÙ ALCATRAZ', TR, 56, 640); }, [1.0, 1.1]),
  SC(321.0, 327.9, LP, (f, a) => { LFLOOR(900, '#5a4a7a'); LBARSG(560, 560, 1.0, 360); QUAN(560, 840, .8, { expr: 'sad', arms: 'hang', f }); LT(f, 321.1, 1360, 220, 'MẤT NĂM 1947', TW, 58, 640); LT(f, 322.9, 1360, 330, 'VIÊM PHỔI', TY, 44, 460); LT(f, 324.0, 1360, 430, 'BỆNH VIỆN NHÀ TÙ LIÊN BANG', TY, 36, 780); LT(f, 325.4, 1360, 520, 'SPRINGFIELD, MISSOURI', TY, 36, 700); LT(f, 326.5, 1360, 620, 'THỌ 57 TUỔI', TR, 44, 480); }),
  SC(327.9, 333.6, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(500, 880, 1.0, { expr: 'shock', arms: 'think', f }); NA(1420, 880, 1.0, { expr: 'smug', arms: 'cross', f }); LT(f, 328.6, 500, 190, 'LỪA ĐẢO MÀ KHÔNG GIÀU ĐẾN CUỐI?', TW, 34, 800); LT(f, 331.4, 1420, 150, 'GIÀU ĐƯỢC VÀI NĂM', TY, 40, 600); LT(f, 332.3, 1420, 240, 'RỒI MẤT CẢ ĐỜI', TR, 44, 520); }),
];
// Part 4: chapters 5-7
const LPIECE = (x, y, s, col, label, on = 1) => at(x, y, s, () => { box(-250, -62, 500, 124, 24, on ? col : '#e9eef8', 10); words(label, 0, 14, 40, on ? '#fff' : '#9aa0b8'); });
const P4 = [
  [S(333.6), f => LCHAPTER(f, S(333.6), 5, 'VÌ SAO MẮC BẪY', LN)],
  SC(335.9, 341.8, LB, (f, a) => { LT(f, 336.0, 960, 120, 'PHẦN QUAN TRỌNG NHẤT: TÂM LÝ', TW, 52, 960); const ps = [['UY QUYỀN', '#6fb0d8'], ['GẤP GÁP', '#e8484c'], ['BÍ MẬT', '#7d6bb0'], ['XẤU HỔ', '#4c9a72']]; ps.forEach((p, i) => LPIECE(560 + (i % 2) * 560, 380 + Math.floor(i / 2) * 200, 1.0 * K(f, 338.4 + i * .5), p[1], p[0], 0)); LT(f, 338.5, 960, 700, 'BỐN MẢNH GHÉP', TY, 56, 560); LT(f, 339.5, 960, 800, 'VẪN DÙNG ĐẾN NGÀY NAY', TG, 40, 640); }),
  SC(341.8, 350.2, LB, (f, a) => { LFLOOR(900, '#7aa0c8'); LPIECE(480, 170, 1.0, '#6fb0d8', 'MẢNH 1: UY QUYỀN'); QUAN(480, 880, .8, { expr: 'smug', arms: 'hips', f }); LHOTEL(1500, 850, .7, f); LPAPER(1000, 520, 1.6 * K(f, 343.4), f); LT(f, 343.4, 1000, 300, 'GIẤY TỜ ĐẸP', TW, 38, 420); LT(f, 344.2, 1000, 770, 'CHỨC DANH LỚN', TW, 38, 440); LT(f, 345.1, 1500, 320, 'KHÁCH SẠN SANG', TW, 38, 440); LT(f, 346.6, 1300, 140, 'TA THƯỜNG NGHE THEO AI TRÔNG CÓ QUYỀN', TY, 32, 800); }),
  SC(350.2, 360.6, LR, (f, a) => { LFLOOR(900, '#a83c40'); LPIECE(480, 170, 1.0, '#e8484c', 'MẢNH 2: GẤP GÁP'); LCLOCK(1250, 560, 1.7, f, S(350.4), S(359.0)); LT(f, 352.6, 480, 520, 'CHỈ VÀI NGƯỜI ĐƯỢC MỜI', TW, 38, 620); LT(f, 353.7, 480, 620, 'CHỈ VÀI NGÀY ĐỂ TRẢ LỜI', TW, 38, 620); LT(f, 357.0, 960, 810, 'SỢ MẤT NHIỀU HƠN SỢ SAI → THÔI NGHĨ KỸ', TY, 38, 1100); }),
  SC(360.6, 367.8, LN, (f, a) => { LFLOOR(900, '#3b3b60'); LPIECE(480, 170, 1.0, '#7d6bb0', 'MẢNH 3: BÍ MẬT'); LLOCK(1300, 540, 2.0 * K(f, 361.2)); big('"ĐỪNG NÓI AI"', 480, 560, K(f, 362.4), 70, '#ffe45e', -.03); LT(f, 362.3, 480, 700, 'MẢNH NGUY HIỂM NHẤT', TR, 44, 600); LT(f, 365.8, 960, 810, 'CẮT ĐỨT ĐƯỜNG KIỂM CHỨNG', TY, 44, 800); }),
  SC(367.8, 373.4, LB, (f, a) => { LFLOOR(880, '#7aa0c8'); BUYER(560, 880, 1.0, { expr: 'flat', arms: 'hang', f }); TI(1360, 880, 0.9, { expr: 'shock', arms: 'point', f }); LT(f, 367.9, 560, 200, 'KHÔNG ĐƯỢC NÓI VỚI AI', TW, 38, 640); at(1360, 270, K(f, 371.4), () => bubble(0, 0, 1, 'NGHE SAI SAI!', 50)); LT(f, 369.4, 960, 120, 'THÌ KHÔNG AI NÓI VỚI BẠN', TY, 40, 800); }),
  SC(373.4, 382.1, LP, (f, a) => { LFLOOR(900, '#5a4a7a'); LPIECE(480, 170, 1.0, '#4c9a72', 'MẢNH 4: XẤU HỔ'); BUYER(480, 880, 1.0, { expr: 'sad', arms: 'hang', f }); sweat(560, 450, f); at(1300, 560, K(f, 375.0), () => { box(-340, -80, 680, 160, 24, '#fff6e6', 9); words('SỢ BỊ CHÊ CƯỜI', 0, 16, 50, INK); }); LT(f, 377.3, 1300, 740, 'HOẶC ĐÃ LỠ LÀM ĐIỀU KHÔNG ĐÚNG', TY, 34, 900); LT(f, 379.4, 960, 810, 'IM LẶNG = NUÔI KẺ LỪA ĐẢO', TR, 46, 900); }),
  SC(382.1, 388.0, LG, (f, a) => { LFLOOR(900, '#3c7a58'); LSHIELD(560, 560, 2.2 * K(f, 384.1)); LCHECK(560, 560, 1.2 * K(f, 385.0)); LT(f, 382.2, 960, 120, 'ĐIỀU QUAN TRỌNG NHẤT', TW, 52, 760); LT(f, 384.2, 1400, 400, 'BỊ LỪA KHÔNG PHẢI LỖI CỦA BẠN', TY, 46, 1000); LT(f, 386.0, 1400, 520, 'LÀ LỖI CỦA KẺ LỪA', TG, 52, 760); }),
  SC(388.0, 395.2, LB, (f, a) => { LFLOOR(880, '#7aa0c8'); TI(480, 880, 1.0, { expr: 'happy', arms: 'hold', f }); NA(1440, 880, 1.0, { expr: 'smug', arms: 'hips', f }); phone(960, 560, .8 * K(f, 388.0), ['NGÂN', 'HÀNG +', 'CÔNG AN']); LT(f, 387.6, 960, 120, 'NẾU XẢY RA: NÓI NGAY', TW, 52, 760); LT(f, 389.3, 960, 810, 'BÁO NGÂN HÀNG VÀ CÔNG AN CÀNG SỚM CÀNG TỐT', TY, 40, 1200); LT(f, 392.1, 1440, 200, 'TIỀN CÓ THỂ CÒN CỨU', TG, 40, 560); }),
  [S(395.2), f => LCHAPTER(f, S(395.2), 6, '5 DẤU HIỆU', LO)],
  SC(397.5, 404.2, LR, (f, a) => { LQ(f, 397.6, 1, ['GIẢ DANH CƠ QUAN'], () => { LCALL(1640, 620, .75 * K(f, 399.9), 'SỐ LẠ', '"CÔNG AN"', f); LT(f, 401.9, 960, 560, 'NGÂN HÀNG · THUẾ · BƯU ĐIỆN', TW, 36, 800); }, LR); }),
  SC(404.2, 411.3, LR, (f, a) => { LBG(f, LR); LSMS(960, 420, 1.3 * K(f, 404.4), ['BẠN LIÊN QUAN ĐẾN VỤ VIỆC', 'TÀI KHOẢN CÓ VẤN ĐỀ']); LWARN(1500, 720, 1.0 * K(f, 409.4), f); LT(f, 404.3, 960, 130, 'CUỘC GỌI BẤT NGỜ', TW, 52, 700); LT(f, 409.4, 700, 760, 'BẤT NGỜ + ĐÒI LÀM NGAY = ĐÁNG NGHI', TY, 42, 1100); }),
  SC(411.3, 421.2, LY, (f, a) => { LQ(f, 411.4, 2, ['CHUYỂN TIỀN GẤP'], () => { LCLOCK(1560, 640, 1.4 * K(f, 413.4), f, S(413.4), S(420)); LT(f, 413.5, 960, 480, '"TRONG 30 PHÚT"', TY, 44, 640); LT(f, 415.1, 900, 580, 'NẾU KHÔNG: BỊ KHÓA · BỊ PHẠT · BỊ BẮT', TR, 36, 1000); LT(f, 418.0, 960, 810, 'CÓ THỜI GIAN LÀ BẠN SẼ NGHĨ', TG, 42, 900); }, LY); }),
  SC(421.2, 428.9, LP, (f, a) => { LQ(f, 421.3, 3, ['"ĐỪNG NÓI VỚI AI"'], () => { LLOCK(1600, 640, 1.8 * K(f, 422.3)); LT(f, 423.6, 900, 480, 'CHÍNH LÀ MẢNH BÍ MẬT', TW, 40, 700); LT(f, 424.6, 900, 570, 'CỦA CHUYỆN THÁP EIFFEL', TW, 40, 700); LT(f, 426.4, 960, 810, 'CƠ QUAN THẬT KHÔNG CẤM BẠN HỎI NGƯỜI NHÀ', TG, 40, 1200); }, LP); }),
  SC(428.9, 436.3, LB, (f, a) => { LQ(f, 429.0, 4, ['ĐƯỜNG LINK LẠ'], () => { LLINK(1500, 450, 1.0 * K(f, 430.9), 'bit.ly/???', f); LT(f, 432.1, 1500, 570, 'CÀI ỨNG DỤNG', TW, 36, 440); LT(f, 433.2, 1500, 660, 'QUÉT MÃ', TW, 36, 440); LT(f, 433.9, 1500, 750, 'ĐỌC MÃ XÁC NHẬN (OTP)', TR, 36, 600); }, LB); }),
  SC(436.3, 440.1, LB, (f, a) => { LBG(f, LB); LCALL(560, 560, 1.1, 'ỨNG DỤNG', 'ĐANG CÀI...', f); LT(f, 436.4, 1300, 400, 'MỘT CÚ BẤM SAI', TR, 56, 640); LT(f, 437.7, 1300, 520, 'KẺ LỪA ĐẢO VÀO ĐƯỢC TÀI KHOẢN', TY, 38, 900); LWARN(1560, 700, .9, f); }),
  SC(440.1, 448.1, LG, (f, a) => { LQ(f, 440.2, 5, ['LỜI HỨA LÃI CAO'], () => { LT(f, 442.3, 1170, 440, 'LÃI LỚN', TW, 44, 440); LT(f, 443.0, 1170, 540, 'KHÔNG RỦI RO', TW, 44, 440); LT(f, 443.8, 1170, 640, 'VIỆC NHẸ LƯƠNG CAO', TW, 44, 560); LBILLS(1700, 640, 1.2 * K(f, 442.3), 5, '$'); LT(f, 445.2, 960, 810, 'QUÁ TỐT ĐỂ LÀ THẬT → THƯỜNG LÀ KHÔNG THẬT', TY, 40, 1200); }, LG); }),
  SC(448.1, 454.8, LB, (f, a) => { LFLOOR(900, '#7aa0c8'); LT(f, 448.2, 960, 120, '3 BƯỚC TỰ BẢO VỆ', TW, 54, 760); poly([[-90, -38], [-38, -90], [38, -90], [90, -38], [90, 38], [38, 90], [-38, 90], [-90, 38]].map(p => [p[0] * 1.9 + 560, p[1] * 1.9 + 560]), '#e8484c', 10); words('DỪNG', 560, 590, 80, '#fff'); LT(f, 449.8, 1360, 400, 'BƯỚC 1: DỪNG LẠI', TY, 54, 700); LT(f, 451.5, 1360, 520, 'GẤP GÁP LÀ VŨ KHÍ CỦA HỌ', TR, 40, 800); LBREATH(1360, 700, f, S(450.8)); }),
  SC(454.8, 462.7, LY, (f, a) => { LFLOOR(880, '#d9b07a'); at(520, 520, K(f, 455.0), () => { box(-250, -150, 500, 300, 28, '#6fb0d8', 10); box(-250, -90, 500, 60, 0, '#2f2430', 0); words('SỐ ĐƯỜNG DÂY NÓNG', 0, 70, 34, '#fff'); }); LT(f, 454.9, 960, 120, 'BƯỚC 2: GỌI LẠI SỐ CHÍNH THỨC', TW, 52, 1000); LCHECK(1500, 400, 1.0 * K(f, 460.2), 1); LT(f, 460.4, 1500, 520, 'MẶT SAU THẺ NGÂN HÀNG', TG, 34, 700); LT(f, 461.0, 1500, 600, 'TRANG CHÍNH THỨC', TG, 34, 600); LCHECK(1500, 760, .0001); LT(f, 456.9, 520, 760, 'ĐỪNG GỌI SỐ HỌ ĐƯA', TR, 44, 700); }),
  SC(462.7, 471.8, LG, (f, a) => { LFLOOR(880, '#3c7a58'); TI(480, 880, 1.0, { expr: 'flat', arms: 'hold', f }); NA(1440, 880, 1.0, { expr: 'smug', arms: 'think', f }); phone(960, 560, .7 * K(f, 463.2), ['HỎI NGƯỜI', 'THÂN']); LT(f, 462.8, 960, 120, 'BƯỚC 3: HỎI NGƯỜI THÂN', TW, 52, 880); LT(f, 464.6, 960, 840 - 20, 'NGƯỜI NGOÀI CUỘC NHÌN RA LỖ HỔNG TRONG MỘT PHÚT', TY, 36, 1300); LLOCK(1700, 560, 1.0 * K(f, 468.6)); LT(f, 468.7, 1700, 410, 'KHÔNG ĐỌC MÃ', TR, 36, 440); }),
  SC(471.8, 479.5, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(480, 880, 1.0, { expr: 'happy', arms: 'up', f }); NA(1440, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LT(f, 472.4, 300, 120, 'DỪNG LẠI', TW, 44, 340); LT(f, 473.1, 700, 120, 'GỌI LẠI', TW, 44, 340); LT(f, 474.0, 1100, 120, 'HỎI NGƯỜI NHÀ', TW, 44, 400); LHEART(1700, 460, .7, f, .6); LT(f, 475.7, 1300, 250, 'DỄ NHỚ, KHÓ LÀM LÚC TIM ĐẬP NHANH', TY, 32, 800); LT(f, 478.2, 960, 420, 'NÊN MÌNH LUYỆN TRƯỚC', TG, 40, 640); }),
  [S(479.5), f => LCHAPTER(f, S(479.5), 7, 'NA THỬ TÍ', LR)],
  SC(481.3, 486.2, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(500, 880, 1.0, { expr: 'smug', arms: 'cheek', f }); NA(1420, 880, 1.0, { expr: 'wink', arms: 'hold', f }); LT(f, 482.2, 500, 190, 'TÍ: MÌNH MIỄN NHIỄM RỒI', TW, 40, 700); LT(f, 484.4, 1420, 190, 'NA THỬ TÍ CHO VUI', TY, 42, 560); phone(1420, 620, .0001); }),
  SC(486.2, 494.8, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); NA(420, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LCALL(1000, 560, 1.15, 'BỘ BƯU ĐIỆN', 'PHÓ GIÁM ĐỐC', f); TI(1600, 880, .9, { expr: f < S(492.2) ? 'smug' : 'shock', arms: 'hold', f }); LT(f, 486.9, 330, 130, 'GIỌNG TRẦM HẲN ĐI', TY, 38, 500); LT(f, 488.9, 1250, 110, '"TÔI LÀ PHÓ GIÁM ĐỐC BỘ BƯU ĐIỆN"', TW, 40, 900); LT(f, 490.8, 1250, 215, '"ĐANG BÁN THÁP EIFFEL"', TY, 42, 700); LT(f, 492.5, 1000, 790, '"CHUYỂN TIỀN NGAY. ĐỪNG NÓI VỚI AI"', TR, 38, 1100); }),
  SC(494.8, 501.1, LB, (f, a) => { LFLOOR(880, '#7aa0c8'); TI(960, 880, 1.0, { expr: f < S(496.1) ? 'flat' : 'smug', arms: 'hold', f }); LT(f, 494.9, 960, 120, 'TÍ IM LẶNG MỘT NHỊP', TW, 50, 760); LT(f, 497.9, 400, 450, 'RẤT BÌNH TĨNH', TY, 44, 480); LT(f, 498.6, 1440, 450, '"TÔI SẼ GỌI LẠI"', TG, 40, 520); LT(f, 499.2, 1440, 550, 'SỐ CHÍNH THỨC', TG, 40, 520); if (f > S(500.5)) at(1700, 700, K(f, 500.5), () => { ell(0, 0, 70, 70, '#e8484c', 9); limb([[-30, 6], [30, 6]], '#fff', 12); }); }),
  SC(501.1, 508.5, LG, (f, a) => { LFLOOR(880, '#3c7a58'); TI(500, 880, 1.0, { expr: 'smug', arms: 'cheek', f }); NA(1420, 880, 1.0, { expr: 'happy', arms: 'clap', f }); LT(f, 503.8, 1420, 190, 'GIỎI LẮM!', TW, 54, 440); for (let i = 0; i < 5; i++) LCHECK(760 + i * 100, 560, .6 * K(f, 504.9 + i * .25), 1); LT(f, 505.0, 960, 440, 'ĐỦ 5 DẤU HIỆU', TY, 38, 500); LT(f, 507.1, 500, 190, 'TÍ ĐẮC Ý', TG, 44, 400); }),
  SC(508.5, 516.6, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(500, 880, 1.0, { expr: 'happy', arms: 'hold', f }); NA(1420, 880, 1.0, { expr: 'flat', arms: 'hang', f }); LCALL(960, 520, .9 * K(f, 508.6), 'MẸ', '♥', f); LT(f, 508.6, 960, 120, 'ĐÚNG LÚC ĐÓ, ĐIỆN THOẠI TÍ RUNG LÊN', TW, 44, 1100); LT(f, 513.9, 960, 790, '"VỀ ĂN CƠM ĐI CON, MẸ NẤU CANH, NGUỘI MẤT"', TY, 36, 1200); }),
  SC(516.6, 523.8, LR, (f, a) => { LFLOOR(900, '#a83c40'); TI(500, 880, 1.0, { expr: 'shock', arms: 'flail', f }); NA(1420, 880, 1.0, { expr: 'shock', arms: 'cheek', f }); LWARN(960, 560, 1.0 * K(f, 517.7), f); LT(f, 516.8, 500, 110, 'BẤT NGỜ + ĐÒI LÀM NGAY + GẤP', TR, 34, 800); LT(f, 521.4, 1420, 190, 'ĐÓ LÀ MẸ CẬU!', TW, 46, 520); LT(f, 522.9, 500, 200, 'TỚ PHẢI DỪNG LẠI', TY, 40, 560); }),
  SC(523.8, 531.5, LP, (f, a) => { LFLOOR(880, '#5a4a7a'); TI(480, 880, 1.0, { expr: 'strain', arms: 'hold', f }); NA(1100, 880, .9, { expr: 'shock', arms: 'cheek', f }); const kx = lerp(2300, 1640, smooth(prog(f, S(528.8), S(529.8)))); MUM(kx, 880, 1.0, { expr: 'smug', arms: 'cross', f }); LT(f, 524.2, 480, 190, '"GỌI LẠI SỐ CHÍNH THỨC CỦA MẸ"', TW, 34, 860); LT(f, 527.1, 1400, 110, '"ĐÓ CHÍNH LÀ SỐ NÀY, CON ƠI"', TY, 32, 700); LT(f, 529.6, 1400, 200, '"MẸ ĐỨNG NGAY SAU LƯNG CON"', TR, 32, 700); }),
  SC(531.5, 538.7, LY, (f, a) => { LFLOOR(870, '#d9b07a'); TI(420, 880, 1.0, { expr: 'shock', arms: 'hang', f }); MUM(1000, 880, 1.0, { expr: 'smug', arms: 'hold', f }); LPOT(1060, 700, .7, f); NA(1620, 880, .9, { expr: 'smug', arms: 'shrug', f }); LT(f, 531.6, 420, 150, 'TÍ QUAY LẠI, KHÔNG DÁM NÓI GÌ', TW, 34, 800); LT(f, 536.2, 1420, 150, 'CẨN THẬN LÀ TỐT. NHƯNG CANH THÌ CỨ ĂN', TY, 32, 800); }),
  SC(538.7, 544.6, LO, (f, a) => { LFLOOR(870, '#d9b07a'); TI(420, 880, 1.0, { expr: 'happy', arms: 'up', f }); MUM(1000, 880, 1.0, { expr: 'happy', arms: 'hold', f }); NA(1560, 880, 1.0, { expr: 'happy', arms: 'clap', f }); LPOT(1050, 730, .8, f); LT(f, 539.4, 420, 150, 'CANH THÌ TỚ TIN LIỀN', TW, 40, 600); LT(f, 541.4, 1400, 150, 'NỒI CANH KHÔNG ĐÒI CHUYỂN TIỀN', TG, 34, 800); if (f > S(542.7)) confetti(f, S(542.7)); }),
];
film([...P1, ...P2, ...P3, ...P4], [S(53.2), S(115.1), S(182.3), S(259.3), S(333.6), S(395.2), S(479.5)]);
