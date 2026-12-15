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
const LHEAD = (x, y, s, hair = INK) => at(x, y, s, () => { ell(0, -30, 50, 30, hair, 7); ell(0, 4, 48, 50, LSK, 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); LLN([[-12, 28], [0, 33], [12, 28]], 4); });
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
// ---- video 44 props (placebo) ----
const LPILL = (x, y, s, rot = 0, col = '#fff6e6') => at(x, y, s, () => { ell(0, 0, 52, 34, col, 8); LLN([[0, -22], [0, 22]], 5); ell(-24, -12, 11, 5, 'rgba(255,255,255,.9)', 0, -.5); }, rot);
const LCAPS = (x, y, s, rot = 0, c1 = '#e8484c', c2 = '#fff6e6') => at(x, y, s, () => { box(-70, -28, 82, 56, 28, c1, 8); box(-12, -28, 82, 56, 28, c2, 8); box(-70, -28, 82, 56, 28, c1, 0); limb([[-8, -26], [-8, 26]], INK, 5); }, rot);
const LCANDY = (x, y, s, rot = 0, col = '#f4a6b8') => at(x, y, s, () => { poly([[-40, 0], [-100, -34], [-100, 34]], col, 7); poly([[40, 0], [100, -34], [100, 34]], col, 7); ell(0, 0, 54, 40, col, 8); limb([[-24, -28], [-8, 28]], '#fff6e6', 7); limb([[8, -30], [24, 28]], '#fff6e6', 7); }, rot);
const LPILLBOX = (x, y, s, label, col = '#6fb0d8', sub) => at(x, y, s, () => { box(-190, -110, 380, 220, 24, col, 9); box(-190, -110, 380, 56, 24, '#fff6e6', 9); LPILL(-140, -82, .45); LCAPS(150, -82, .5); box(-150, -30, 300, 100, 14, '#fff6e6', 7); words(label, 0, 12, label.length > 12 ? 30 : 40, INK); if (sub) words(sub, 0, 90, 28, '#fff'); });
const LBOTTLE = (x, y, s, label, sub) => at(x, y, s, () => { box(-90, -120, 180, 250, 26, '#f6b04a', 9); box(-70, -175, 140, 60, 12, '#fff6e6', 9); box(-80, -60, 160, 120, 8, '#fff6e6', 7); words(label, 0, -18, label.length > 8 ? 26 : 34, INK); if (sub) words(sub, 0, 24, 24, '#8a4e2a'); });
const LCANDYBOX = (x, y, s, n = 5, label = 'KẸO ĐƯỜNG', open = 1, f = 0) => at(x, y, s, () => { box(-190, -20, 380, 130, 20, '#e8484c', 9); if (open) { for (let i = 0; i < n; i++) LCANDY(-130 + (n > 1 ? i * 260 / (n - 1) : 130), -6 + Math.sin(f * .1 + i) * 3, .42, (i % 2 ? .2 : -.2), ['#f4a6b8', '#9fd8ff', '#ffe45e', '#c9f0c0', '#f4a6b8'][i % 5]); } box(-180, 30, 360, 66, 12, '#fff6e6', 6); words(label, 0, 66, 40, INK); });
const LCLOCK = (x, y, s, t) => at(x, y, s, () => { ell(0, 0, 120, 120, '#fff6e6', 10); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; limb([[Math.sin(a) * 96, -Math.cos(a) * 96], [Math.sin(a) * 108, -Math.cos(a) * 108]], INK, 5); } const am = t * TAU, ah = t * TAU / 12; limb([[0, 0], [Math.sin(am) * 84, -Math.cos(am) * 84]], '#e8484c', 8); limb([[0, 0], [Math.sin(ah) * 56, -Math.cos(ah) * 56]], INK, 11); ell(0, 0, 9, 9, INK, 0); });
const LZAP = (x, y, s, f = 0) => { if (f % 6 < 4) at(x, y, s, () => poly([[-20, -120], [44, -120], [8, -34], [56, -34], [-44, 124], [-12, 10], [-56, 10]], '#ffe45e', 8)); };
const LLEAF = (x, y, s, f = 0, rot = 0) => at(x + Math.sin(f * .2) * 3, y, s, () => { box(-120, -170, 240, 340, 10, '#fff6e6', 8); words('THUỐC', 0, -130, 36, INK); for (let i = 0; i < 9; i++) limb([[-92, -90 + i * 28], [92 - (i % 3) * 22, -90 + i * 28]], '#9a8a7a', 4); }, rot);
const LDOC = (x, y0, s, mood = 'ok', f = 0) => { const y = y0 - 224 * s; at(x, y, s, () => { box(-62, 44, 124, 180, 28, '#fff6e6', 8); poly([[-26, 44], [0, 100], [26, 44]], '#cfeaff', 6); at(34, 120, 1, () => { limb([[-12, 0], [12, 0]], '#e8484c', 8); limb([[0, -12], [0, 12]], '#e8484c', 8); }); limb([[-30, 56], [-30, 120], [0, 150]], '#6a7a8a', 5); ell(0, 160, 10, 10, '#6a7a8a', 4); }); LFACE(x, y, s, '#2f2430', mood); };
const LLN = (pts, w = 4) => { ctx.beginPath(); pts.forEach((p, k) => k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(); };
const LFACE = (x, y, s, hair = INK, mood = 'ok') => at(x, y, s, () => { ell(0, -30, 50, 30, hair, 7); ell(0, 4, 48, 50, LSK, 7); if (mood === 'pain') { LLN([[-28, -6], [-8, -14]], 4); LLN([[28, -6], [8, -14]], 4); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); LLN([[-14, 34], [-6, 28], [6, 34], [14, 28]], 4); } else if (mood === 'happy') { LLN([[-26, 6], [-17, -2], [-8, 6]], 4); LLN([[26, 6], [17, -2], [8, 6]], 4); LLN([[-14, 24], [0, 36], [14, 24]], 4); } else if (mood === 'shock') { ell(-17, 6, 6, 8, INK, 0); ell(17, 6, 6, 8, INK, 0); ell(0, 32, 8, 11, INK, 0); } else { ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); LLN([[-12, 28], [0, 33], [12, 28]], 4); } });
const LPAT = (x, y0, s, col = '#9fd8ff', mood = 'ok', hair = '#7a4a2a') => { const y = y0 - 194 * s; at(x, y, s, () => box(-55, 44, 110, 150, 28, col, 8)); LFACE(x, y, s, hair, mood); };
const LOPBED = (x, y, s) => at(x, y, s, () => { box(-330, -30, 660, 50, 14, '#9fd8ff', 9); box(-300, 20, 600, 30, 8, '#8aa0c0', 8); limb([[-250, 50], [-250, 170]], '#8aa0c0', 18); limb([[250, 50], [250, 170]], '#8aa0c0', 18); });
const LLAMP = (x, y, s, f = 0) => at(x, y, s, () => { limb([[0, -330], [0, -220], [-90, -150]], '#8aa0c0', 14); ell(-90, -120, 110, 40, '#cfd6ec', 9); poly([[-190, -100], [10, -100], [100, 180], [-290, 180]], 'rgba(255,250,200,' + (.22 + .05 * Math.sin(f * .2)) + ')', 0); });
const LKNEE = (x, y, s, scope = 0, f = 0) => at(x, y, s, () => { limb([[-280, 10], [0, 0]], LSK, 78); limb([[0, 0], [250, 70]], LSK, 66); ell(0, 0, 56, 56, '#ffb7a8', 8); if (scope) { limb([[-60, -150], [-18, -52]], '#8aa0c0', 18); ell(-62, -156, 22, 22, '#6fb0d8', 7); ell(-28 + Math.sin(f * .3) * 3, -50, 7, 7, '#ffe45e', 0); } });
const LCASH = (x, y, s, label = '$') => at(x, y, s, () => { box(-120, -60, 240, 120, 12, '#8fcf8f', 9); ell(0, 0, 40, 40, '#c9f0c0', 7); words(label, 0, 6, 46, INK); });
const LBOARD = (x, y, s) => at(x, y, s, () => { box(-300, -190, 600, 380, 18, '#fff6e6', 10); box(-300, -190, 600, 50, 18, '#7d6bb0', 10); for (let i = 0; i < 4; i++) limb([[-240, -80 + i * 62], [-60 + (i % 2) * 70, -80 + i * 62]], '#9a8a7a', 7); limb([[110, 140], [110, -40]], '#e8484c', 14); limb([[190, 140], [190, 40]], '#4c9a72', 14); limb([[-280, 150], [280, 150]], INK, 7); });
const LTUMOR = (x, y, s) => at(x, y, s, () => { ell(0, 0, 70, 70, '#b0587a', 9); ell(-20, -18, 12, 12, '#d98aa8', 0); ell(22, 14, 9, 9, '#d98aa8', 0); });
const LBACT = (x, y, s) => at(x, y, s, () => { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; limb([[Math.cos(a) * 55, Math.sin(a) * 40], [Math.cos(a) * 82, Math.sin(a) * 62]], '#4c9a72', 7); } ell(0, 0, 60, 44, '#7bc67b', 9); ell(-14, -6, 6, 6, INK, 0); ell(14, -6, 6, 6, INK, 0); });
const LDROP = (x, y, s) => at(x, y, s, () => { poly([[0, -100], [55, 20], [0, 30], [-55, 20]], '#e8484c', 8); ell(0, 24, 55, 52, '#e8484c', 8); ell(0, -2, 52, 1, null, 0); });
const LBONE = (x, y, s, broken = 0) => at(x, y, s, () => { if (!broken) { limb([[-110, 0], [110, 0]], '#fff6e6', 34); for (const [dx, dy] of [[-120, -16], [-120, 16], [120, -16], [120, 16]]) ell(dx, dy, 22, 22, '#fff6e6', 8); } else { limb([[-110, 0], [-12, 6]], '#fff6e6', 34); limb([[14, -4], [110, -10]], '#fff6e6', 34); limb([[-14, -22], [8, 24]], '#e8484c', 5); for (const [dx, dy] of [[-120, -16], [-120, 16], [120, -26], [120, 6]]) ell(dx, dy, 22, 22, '#fff6e6', 8); } });
const LSTAR = (x, y, s, f = 0, col = '#ffe45e') => at(x, y, s, () => { const p = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 30 : 70, a = -Math.PI / 2 + i / 10 * TAU; p.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(p, col, 7); }, Math.sin(f * .08) * .1);
const LDOTS = (f, x, y, n, per, gap, col, a, b, r = 9) => { const c = Math.floor(n * smooth(prog(f, S(a), S(b)))); for (let i = 0; i < c; i++) ell(x + (i % per) * gap, y + Math.floor(i / per) * gap, r, r, col, 3); };
// Labelled bar: label tag left, bar grows t0..t1 to p (0..1 of full width w), value text appears at the end.
const LCMP = (f, x, y, w, label, p, col, t0, t1, val) => { LT(f, t0 - .3, x - w / 2 - 230, y, label, '#fff6e6', 38, 380); LBAR(x, y, w, 76, smooth(prog(f, S(t0), S(t1))) * p, col); if (val && f >= S(t1)) big(val, x - w / 2 + (w - 8) * p - 90, y + 4, pop(f, S(t1)), 60, '#fff'); };
const LTHEAD = (f, t, x, y, name, who) => { LFACE(x, y, 2.4 * K(f, t), who, 'ok'); LT(f, t + .1, x, y + 200, name, '#fff6e6', 40, 400); };
const LBUBBLE = (x, y, s, t, size = 40, w = 420) => at(x, y, s, () => { w = LW(t, size, w); box(-w / 2, -50, w, 100, 40, '#fff', 8); poly([[-20, 48], [10, 48], [-6, 84]], '#fff', 6); words(t, 0, 4, size, INK); });

const LTE = (f, t0, t1, x, y, text, col, size, w) => { if (f < S(t1)) LT(f, t0, x, y, text, col, size, w); };
