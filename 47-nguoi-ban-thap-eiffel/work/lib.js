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
