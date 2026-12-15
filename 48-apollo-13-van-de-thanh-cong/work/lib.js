// Video 48 (landscape) helpers: from video 46 plus space props. Names start with L.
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

// ---- video 45 props ----
const LMARSH = (x, y, s, rot = 0) => at(x, y, s, () => { box(-60, -42, 120, 84, 38, '#fffaf2', 9); limb([[-30, -14], [30, -14]], 'rgba(200,170,150,.45)', 6); }, rot);
const LPLATE = (x, y, s, n = 1) => at(x, y, s, () => { ell(0, 20, 220, 44, '#e9eef8', 9); ell(0, 8, 160, 26, '#f7f9ff', 6); for (let i = 0; i < n; i++) LMARSH(n === 1 ? 0 : -60 + i * 120, -34, 1, (i - .5) * .12); });
const LBELL = (x, y, s, ring = 0) => at(x, y, s, () => { box(-80, 30, 160, 26, 10, '#a8663c', 8); poly([[-60, 30], [-44, -50], [44, -50], [60, 30]], '#ffd24a', 9); ell(0, -56, 18, 18, '#ffd24a', 7); if (ring) { limb([[-100, -40], [-120, -70]], INK, 6); limb([[100, -40], [120, -70]], INK, 6); } });
const LDOOR = (x, y, s, open = 0) => at(x, y, s, () => { box(-110, -300, 220, 330, 8, open ? '#3a2a2a' : '#8a6a4a', 10); if (open < 1) poly([[-100, -290], [-100 + 200 * (1 - open) + 10, -290], [-100 + 200 * (1 - open) + 10, 20], [-100, 20]], '#b88a5a', 8); });
// small child: pose 'sit' | 'cover' | 'sing'
const LKID = (x, y, s, pose = 'sit', f = 0, col = '#6fb0d8', hair = '#7a4a2a') => at(x, y, s, () => {
  const b = Math.sin(f * .15) * 3;
  box(-60, 40 + b, 120, 130, 30, col, 9); ell(0, b, 66, 64, LSK, 9); ell(0, -50 + b, 66, 30, hair, 8);
  if (pose === 'cover') { box(-48, -14 + b, 96, 36, 18, LSK, 8); }
  else { ell(-20, b - 4, 7, 9, INK, 0); ell(20, b - 4, 7, 9, INK, 0); if (pose === 'sing') ell(0, 28 + b, 12, 14, INK, 0); else limb([[-14, 26 + b], [0, 32 + b], [14, 26 + b]], INK, 5); }
});
const LGLASS2 = (x, y, s, f = 0) => at(x, y, s, () => { box(-250, -200, 500, 400, 14, '#bfe4f4', 12); poly([[-210, -160], [-120, -160], [-210, -60]], 'rgba(255,255,255,.55)', 0); poly([[-60, 160], [60, -160], [110, -160], [-10, 160]], 'rgba(255,255,255,.4)', 0); LEYE(150, 110 + Math.sin(f * .1) * 3, 1.0, 8); });
const LSCHOOLB = (x, y, s) => at(x, y, s, () => { box(-260, -170, 520, 290, 14, '#f6b04a', 10); poly([[-290, -170], [0, -300], [290, -170]], '#e8484c', 10); box(-50, -10, 100, 130, 8, '#7a4a2a', 8); for (const dx of [-190, 120]) box(dx, -90, 70, 70, 6, '#bfe4f4', 7); words('MẦM NON', 0, -215, 36, '#fff'); });
const LBARS = (x, y, s, h1, h2, c1, c2, l1, l2) => at(x, y, s, () => { limb([[-300, 0], [300, 0]], INK, 10); box(-200, -300 * h1, 140, 300 * h1, 10, c1, 9); box(60, -300 * h2, 140, 300 * h2, 10, c2, 9); words(l1, -170, 55, 30, INK); words(l2, 150, 55, 30, INK); });
const LCRAY = (x, y, s, used = 1) => at(x, y, s, () => { box(-120, -60, 240, 120, 14, used ? '#b8a890' : '#fff6e6', 9); const cs = ['#e8484c', '#ffd24a', '#4c9a72', '#6fb0d8', '#7d6bb0']; for (let i = 0; i < 5; i++) { const h = used ? 40 + (i % 2) * 14 : 80; box(-90 + i * 40, -20 - h, 28, h, 6, cs[i], 6); } });
const LJUICE = (x, y, s) => at(x, y, s, () => { poly([[-60, -70], [60, -70], [44, 80], [-44, 80]], '#b8e6a0', 8); limb([[20, -150], [20, -70]], '#e8484c', 10); ell(0, -70, 60, 12, '#e4f6d8', 5); });
const LSTICKER = (x, y, s, col = '#ffd24a') => at(x, y, s, () => { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 36 : 70, a = i / 10 * TAU - Math.PI / 2; p.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(p, col, 8); });
const LDRAWER = (x, y, s, open = 0) => at(x, y, s, () => { box(-200, -150, 400, 300, 14, '#a8663c', 10); box(-170, -110 + open * 70, 340, 120, 10, '#c98a58', 8); box(-30, -60 + open * 70, 60, 14, 6, INK, 0); });
const LBOOKS = (x, y, s, n = 3) => at(x, y, s, () => { const cs = ['#e8484c', '#4c9a72', '#6fb0d8', '#f6b04a']; for (let i = 0; i < n; i++) box(-110 + (i % 2) * 12, -34 - i * 44, 220, 40, 8, cs[i % 4], 8); });

// ---- video 46 props ----
const LMOON = (x, y, s, f = 0) => at(x, y + Math.sin(f * .04) * 6, s, () => { ell(0, 0, 90, 90, '#fff3c4', 9); ell(34, -14, 78, 78, 'rgba(0,0,0,0)', 0); ell(-30, -20, 14, 14, '#e8d9a0', 0); ell(22, 24, 20, 20, '#e8d9a0', 0); });
const LSTARS = (f, n = 14, y0 = 40, y1 = 520) => { for (let i = 0; i < n; i++) { const x = (i * 337 + 90) % 1900, y = y0 + (i * 191) % (y1 - y0), r = 5 + (i % 3) * 3 + Math.sin(f * .1 + i) * 2; ell(x, y, r, r, '#fff6c0', 0); } };
const LCLOCK = (x, y, s, h = 3, m = 0) => at(x, y, s, () => { ell(0, 0, 120, 120, '#fff6e6', 10); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; limb([[Math.cos(a) * 96, Math.sin(a) * 96], [Math.cos(a) * 108, Math.sin(a) * 108]], INK, 5); } const am = m / 60 * TAU - Math.PI / 2, ah = (h % 12 + m / 60) / 12 * TAU - Math.PI / 2; limb([[0, 0], [Math.cos(am) * 90, Math.sin(am) * 90]], INK, 6); limb([[0, 0], [Math.cos(ah) * 60, Math.sin(ah) * 60]], INK, 10); ell(0, 0, 8, 8, INK, 0); });
const LBEDS = (x, y, s) => at(x, y, s, () => { box(-300, 20, 600, 60, 16, '#a8663c', 9); box(-300, -20, 600, 50, 20, '#fff6e6', 9); box(-300, -90, 90, 110, 18, '#6a5aa0', 9); box(-200, -60, 130, 50, 20, '#fff', 8); box(-60, -20, 360, 50, 20, '#6fb0d8', 9); });
const LZ = (x, y, f, s = 1, n = 3) => { for (let i = 0; i < n; i++) { const p = ((f * .02 + i / n) % 1); at(x + p * 90 + Math.sin(f * .1 + i) * 8, y - p * 200, s * (.6 + p * .8) * (1 - p * .5), () => big('Z', 0, 0, 1, 90, '#fff0c9')); } };
const LCOFFEE = (x, y, s, n = 3) => { for (let i = 0; i < n; i++) at(x + i * 120 * s, y, s, () => { poly([[-45, -60], [45, -60], [34, 60], [-34, 60]], '#fff6e6', 8); limb([[45, -30], [75, -30], [75, 20], [40, 20]], INK, 8); ell(0, -56, 40, 8, '#6a3a1a', 4); }); };
const LBRUSH = (x, y, s, rot = 0) => at(x, y, s, () => { limb([[-70, 0], [60, 0]], '#6fb0d8', 18); box(50, -20, 50, 40, 8, '#f4f4f8', 6); }, rot);
const LHOSP = (x, y, s) => at(x, y, s, () => { box(-100, -40, 200, 120, 14, '#fff6e6', 9); limb([[0, -10], [0, 50]], '#e8484c', 18); limb([[-30, 20], [30, 20]], '#e8484c', 18); });
const LPIN = (x, y, s, f = 0) => at(x, y, s, () => { box(-200, -150, 400, 300, 16, '#7d6bb0', 10); box(-170, -120, 340, 160, 10, '#2f2f4f', 7); ell(-60 + Math.sin(f * .25) * 90, -20 + Math.cos(f * .31) * 40, 18, 18, '#ffe45e', 5); ell(70, -60, 16, 16, '#e8484c', 5); box(-120, 70, 70, 26, 8, '#e8484c', 6); box(50, 70, 70, 26, 8, '#e8484c', 6); });
const LBALL = (x, y, s) => at(x, y, s, () => { ell(0, 0, 80, 80, '#f6842a', 9); limb([[-80, 0], [80, 0]], INK, 5); limb([[0, -80], [0, 80]], INK, 5); });
const LCAR = (x, y, s, col = '#6fb0d8') => LCARV(x, y, s, col, 1);
const LFOG = (f) => { for (let i = 0; i < 5; i++) ell((i * 480 + f * 2) % 2200 - 150, 300 + (i % 3) * 200, 260, 60, 'rgba(255,255,255,.18)', 0); };

// ---- video 48 props (Apollo 13) ----
const LEARTH = (x, y, s, f = 0) => at(x, y, s, () => { ell(0, 0, 120, 120, '#4a90d8', 10); const o = Math.sin(f * .01) * 12; poly([[-70 + o, -50], [-20 + o, -80], [10 + o, -30], [-30 + o, 20], [-80 + o, 0]], '#5aab80', 0); poly([[30 + o, 10], [80 + o, 0], [90 + o, 50], [50 + o, 80], [20 + o, 50]], '#5aab80', 0); ell(0, 0, 120, 120, 'rgba(0,0,0,0)', 10); });
const LMOONG = (x, y, s) => at(x, y, s, () => { ell(0, 0, 130, 130, '#d8d4c8', 10); ell(-40, -30, 22, 22, '#bdb8a8', 0); ell(36, 20, 30, 30, '#bdb8a8', 0); ell(-10, 60, 14, 14, '#bdb8a8', 0); });
const LGAS = (x, y, f, s = 1, n = 6) => { for (let i = 0; i < n; i++) { const p = ((f * .03 + i / n) % 1); at(x + p * 260 * s + Math.sin(i * 3) * 30, y + Math.sin(i * 5) * 50 * p - p * 40, s * (.5 + p * 1.2), () => ell(0, 0, 34, 30, 'rgba(255,255,255,' + (0.85 - p * .7).toFixed(2) + ')', 0)); } };
// Command + service module, pointing right. dmg 1 = torn panel on service module.
const LCSM = (x, y, s, f = 0, dmg = 0, rot = 0) => at(x, y, s, () => {
  poly([[-380, -70], [-380, 70], [-200, 90], [-200, -90]], '#c9c4e0', 9); poly([[-190, -75], [-190, 75], [-40, 65], [-40, -65]], '#e9e4f6', 9);
  box(-200, -90, 300, 180, 10, '#f4f0fa', 10); limb([[-200, -90], [100, -90]], '#a9a4c0', 6); limb([[-200, 90], [100, 90]], '#a9a4c0', 6);
  poly([[100, -88], [100, 88], [260, 50], [260, -50]], '#d8d4ec', 10); ell(160, 0, 12, 12, '#6fb0d8', 6);
  poly([[-380, -40], [-440, -60], [-440, 60], [-380, 40]], '#8aa0c0', 8);
  if (dmg) { poly([[-120, -92], [-40, -92], [-70, -40], [-30, 0], [-100, -10], [-150, -60]], '#2f2f4f', 8); poly([[-110, -90], [-60, -88], [-85, -50]], '#e8484c', 0); }
}, rot);
const LLM = (x, y, s, f = 0) => at(x, y, s, () => {
  for (const d of [-1, 1]) { limb([[d * 70, 40], [d * 150, 130]], '#d6b04a', 12); limb([[d * 150, 130], [d * 190, 130]], '#d6b04a', 12); }
  box(-90, -20, 180, 80, 14, '#d6b04a', 10); poly([[-70, -20], [-40, -90], [40, -90], [70, -20]], '#e6c25a', 10); ell(0, -50, 20, 20, '#6fb0d8', 6); poly([[-30, 60], [30, 60], [20, 90], [-20, 90]], '#8a6a4a', 8);
});
const LTANK = (x, y, s, f = 0, hot = 0) => at(x, y, s, () => {
  ell(0, 0, 130, 130, '#c9d2e4', 10); ell(-40, -40, 40, 28, 'rgba(255,255,255,.55)', 0);
  if (!hot) { box(-80, -18, 160, 40, 8, '#fff6e6', 7); words('O2  #2', 0, 14, 36, INK); }
  if (hot) { const p = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 80 : 190, a = i / 16 * TAU + f * .02; p.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(p, '#ffb020', 8); ell(0, 0, 70, 70, '#fff0c9', 0); }
});
const LCAN = (x, y, s, shape = 'sq', f = 0) => at(x, y, s, () => {
  if (shape === 'sq') { box(-70, -70, 140, 140, 8, '#6fb0d8', 9); limb([[-40, -40], [40, -40]], '#fff6e6', 5); limb([[-40, 0], [40, 0]], '#fff6e6', 5); limb([[-40, 40], [40, 40]], '#fff6e6', 5); }
  else { ell(0, 0, 80, 80, '#e8484c', 9); ell(0, 0, 50, 50, '#2f2f4f', 6); }
});
// The "mailbox" adapter: square canister, tape, bag, hose. p reveals pieces 0..1.
const LMAIL = (x, y, s, p = 1) => at(x, y, s, () => {
  box(-190, -120, 380, 240, 20, '#2f2f4f', 10);
  if (p > .2) LCAN(-80, 0, 1.0, 'sq');
  if (p > .45) { ell(130, 0, 70, 70, '#e8484c', 9); ell(130, 0, 42, 42, '#2f2f4f', 6); }
  if (p > .6) box(-20, -30, 140, 60, 12, 'rgba(240,240,250,.9)', 7);
  if (p > .8) { limb([[-130, -130], [140, -90]], '#c9a96a', 20); limb([[-130, 130], [140, 90]], '#c9a96a', 20); }
  if (p > .95) limb([[-190, 0], [-240, -60], [-280, -40]], '#7a7a8a', 12);
});
const LTAPE = (x, y, s) => at(x, y, s, () => { ell(0, 0, 64, 64, '#c9a96a', 9); ell(0, 0, 30, 30, '#fff6e6', 7); });
const LGAUGE = (x, y, s, v = .5, label = '') => at(x, y, s, () => { ell(0, 0, 90, 90, '#fff6e6', 9); ctx.beginPath(); ctx.arc(0, 0, 70, Math.PI * .8, Math.PI * 2.2); ctx.lineWidth = 12; ctx.strokeStyle = '#4c9a72'; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 70, Math.PI * 1.85, Math.PI * 2.2); ctx.strokeStyle = '#e8484c'; ctx.stroke(); const a = Math.PI * .8 + v * Math.PI * 1.4; limb([[0, 0], [Math.cos(a) * 62, Math.sin(a) * 62]], INK, 8); ell(0, 0, 9, 9, INK, 0); if (label) words(label, 0, 50, 26, INK); });
const LLAPTOP = (x, y, s, state = 'on', f = 0) => at(x, y, s, () => { box(-170, -120, 340, 220, 14, '#3a3a5a', 9); box(-150, -102, 300, 180, 6, state === 'off' ? '#14141f' : '#cfeaff', 0); if (state === 'on') { for (let i = 0; i < 5; i++) limb([[-120, -70 + i * 30], [90 - (i % 2) * 40, -70 + i * 30]], '#7a8aa8', 7); } if (state === 'sad') words('X_X', 0, -2, 80, '#e8484c'); box(-210, 100, 420, 26, 12, '#6a6a8a', 9); });
const LPLUGC = (x, y, s) => at(x, y, s, () => { limb([[-300, 0], [-120, 20], [60, -10]], INK, 14); box(60, -28, 70, 56, 10, '#e8484c', 8); limb([[130, -12], [170, -12]], INK, 8); limb([[130, 12], [170, 12]], INK, 8); });
const LMBOX = (x, y, s) => at(x, y, s, () => { limb([[0, 20], [0, 150]], '#8a6a4a', 18); box(-90, -80, 180, 110, 36, '#4a7ed0', 10); box(-50, -30, 100, 14, 6, '#1f2f6a', 0); poly([[90, -50], [130, -50], [130, -100], [90, -100]], '#e8484c', 8); });
const LTHERM = (x, y, s, t = 0) => at(x, y, s, () => { box(-24, -160, 48, 270, 24, '#fff6e6', 9); ell(0, 110, 44, 44, '#e8484c', 9); box(-12, 100 - t * 240, 24, 20 + t * 240, 10, '#e8484c', 0); });
const LBATT = (x, y, s, p = 1, col = '#4c9a72') => at(x, y, s, () => { box(-110, -50, 220, 100, 14, '#fff6e6', 9); box(110, -20, 20, 40, 6, '#fff6e6', 7); if (p > .02) box(-100, -40, 200 * Math.min(1, p), 80, 10, p < .3 ? '#e8484c' : col, 0); });
const LSEA = (f, y0 = 760) => { box(-100, y0, W + 200, H, 0, '#2f6fb0', 0); for (let i = 0; i < 9; i++) { const x = (i * 260 + f * 3) % 2300 - 200; limb([[x, y0 + 40 + (i % 3) * 60], [x + 90, y0 + 30 + (i % 3) * 60], [x + 180, y0 + 40 + (i % 3) * 60]], 'rgba(255,255,255,.55)', 8); } };
const LCAPSULE = (x, y, s, f = 0, chutes = 0) => at(x, y + Math.sin(f * .08) * 6, s, () => {
  if (chutes) for (const dx of [-170, 0, 170]) { poly([[dx - 130, -330 + Math.abs(dx) * .1], [dx + 130, -330 + Math.abs(dx) * .1], [dx + 20, -80], [dx - 20, -80]], ['#e8484c', '#fff6e6', '#ffb020'][(dx + 170) / 170], 8); }
  poly([[-70, 40], [70, 40], [40, -60], [-40, -60]], '#e9e4f6', 9); box(-70, 38, 140, 20, 8, '#a9a4c0', 7);
});
const LDESK = (x, y, s, f = 0, hi = 0) => at(x, y, s, () => { box(-120, -10, 240, 40, 8, '#6a5a8a', 9); box(-90, -80, 180, 70, 8, '#2f2f4f', 8); box(-80, -72, 160, 54, 4, hi ? '#ffb2a0' : '#9fd8ff', 0); for (let i = 0; i < 3; i++) limb([[-60, -62 + i * 14], [30 - i * 20, -62 + i * 14]], '#3a5a8a', 5); });
const LMCC = (f, rows = 3, hi = -1) => { for (let r = 0; r < rows; r++) { for (let i = 0; i < 5; i++) { const x = 240 + i * 360 + (r % 2) * 90, y = 480 + r * 150; LDESK(x, y, .8 - r * .08, f, (i + r * 5) === hi); LHEAD(x, y - 110 + 10, .62 - r * .06, LHAIR[(i + r) % 6]); } } };
const LCLIPB = (x, y, s, n = 5, done = 0) => at(x, y, s, () => { box(-120, -160, 240, 320, 14, '#fff6e6', 9); box(-40, -184, 80, 36, 8, '#8a6a4a', 7); for (let i = 0; i < n; i++) { limb([[-70, -100 + i * 52], [80, -100 + i * 52]], '#8a7a6a', 7); if (i < done) words('✔', -90, -88 + i * 52, 36, '#4c9a72'); } });
const LCOMM = (x, y, s, f = 0) => at(x, y, s, () => { ell(0, 0, 80, 80, '#2f2f4f', 8); for (let i = 0; i < 3; i++) { const p = ((f * .04 + i / 3) % 1); ctx.beginPath(); ctx.arc(0, 0, 90 + p * 120, -.6, .6); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,230,100,' + (1 - p).toFixed(2) + ')'; ctx.stroke(); } });
const LSTARS2 = (f, n = 40) => { for (let i = 0; i < n; i++) { const x = (i * 211 + 40) % 1900, y = 30 + (i * 137) % 860, r = 3 + (i % 3) * 2 + Math.sin(f * .1 + i) * 1.5; ell(x, y, r, r, '#fff6c0', 0); } };
