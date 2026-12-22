// Video 83: vì sao tay chân lạnh trước. "Bạn" = Tí (TI). Tên riêng có tiền tố Z.
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const i = DTEXT.toLowerCase().indexOf(s.toLowerCase()); if (i < 0) throw new Error('no anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
const G = (x, y, s, t, col = '#fff6e6', size = 58) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1000, ctx.measureText(t).width + 70); box(-w / 2, -58, w, 116, 26, col, 9); words(t, 0, 4, size, INK); }); };

LOOK.zgia = { shirt: '#8a6a9c', cloth: '#4d3a55', hat: () => { ctx.beginPath(); ctx.ellipse(0, -62, 130, 86, 0, Math.PI, TAU); ctx.closePath(); paint('#e4e0ea', 7); } };
LOOK.zbs = { shirt: '#f4f8fa', cloth: '#33405c', hat: () => HATS.hair() };
LOOK.zchu = { shirt: '#c9573f', cloth: '#4a3a5c', hat: () => HATS.hair() };

const COLD = '#8ec5f0', WARM = '#ffb36b';
const ZT = (t, x, y, size, col, s = 1, rot = 0) => { if (s > 0) at(x, y, s, () => words(t, 0, 0, size, col, size * .2), rot); };
const ZSRC = t => { ctx.save(); ctx.font = '900 34px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 9; ctx.strokeStyle = INK; const s = 'Nguồn: ' + t; ctx.strokeText(s, 40, 130); ctx.fillStyle = '#fff6e6'; ctx.fillText(s, 40, 130); ctx.restore(); };
const ZNOTE = t => { ctx.save(); ctx.font = '900 32px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.strokeText(t, 540, 1700); ctx.fillStyle = '#fff6e6'; ctx.fillText(t, 540, 1700); ctx.restore(); };
const ZSNOW = (f, n = 40, a = .85) => { for (let i = 0; i < n; i++) { const x = (rnd(i) * 1400 - 150 + Math.sin(f * .05 + i) * 30 + f * (1 + rnd(i + 3) * 2)) % 1300 - 100, y = (rnd(i + 9) * 2100 + f * (5 + rnd(i + 5) * 7)) % 2100 - 100; ell(x, y, 5 + rnd(i + 2) * 7, 5 + rnd(i + 2) * 7, `rgba(255,255,255,${a})`, 0); } };
const ZWIND = (f, y0, n = 7, a = .75) => { for (let i = 0; i < n; i++) { const x = ((f * (38 + i * 4) + i * 331) % 1700) - 300, y = y0 + i * 97 + Math.sin(i * 2) * 40; limb([[x, y], [x + 120 + (i % 3) * 50, y - 14]], `rgba(255,255,255,${a})`, 8); } };
const ZHEART = (x, y, s, col = '#e8484c', rot = 0) => { if (s > 0) at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(0, 90); ctx.bezierCurveTo(-190, -30, -110, -170, 0, -70); ctx.bezierCurveTo(110, -170, 190, -30, 0, 90); ctx.closePath(); paint(col, 10); ell(-62, -52, 24, 14, 'rgba(255,255,255,.6)', 0, -.6); }, rot); };
const ZLUNG = (x, y, s) => { if (s > 0) at(x, y, s, () => { limb([[0, -120], [0, -20]], '#e9a1a1', 24); ell(-72, 30, 62, 105, '#f08a9a', 8, .15); ell(72, 30, 62, 105, '#f08a9a', 8, -.15); }); };
const ZBRAIN = (x, y, s) => { if (s > 0) at(x, y, s, () => { ell(0, 0, 105, 82, '#f6a6c6', 8); limb([[0, -80], [0, 70]], '#e285ac', 8); limb([[-70, -30], [-30, -10], [-60, 25]], '#e285ac', 7); limb([[70, -30], [30, -10], [60, 25]], '#e285ac', 7); }); };
const ZLIVER = (x, y, s) => { if (s > 0) at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-120, -20); ctx.bezierCurveTo(-60, -80, 80, -70, 120, -10); ctx.bezierCurveTo(100, 60, 0, 80, -70, 50); ctx.bezierCurveTo(-110, 30, -125, 0, -120, -20); paint('#b4573f', 8); ell(-20, -10, 30, 14, 'rgba(255,255,255,.25)', 0); }); };
const ZHD = (x, y, s, col, f, sh = 0, n = 5) => at(x + Math.sin(f * 1.9) * sh, y, s, () => { for (let i = 0; i < n; i++) { const a = -.8 + i * 1.6 / (n - 1); limb([[Math.sin(a) * 70, 20], [Math.sin(a) * 215, -Math.cos(a) * 205]], col, 48); } limb([[-95, 110], [-200, 40]], col, 46); box(-110, -20, 220, 220, 80, col, 9); });
const ZFOOT = (x, y, s, col, f = 0, sh = 0) => at(x + Math.sin(f * 1.9) * sh, y, s, () => { box(-60, -310, 120, 290, 40, col, 9); ell(60, -28, 150, 54, col, 9); for (let i = 0; i < 5; i++) ell(190 - i * 6, -62 + i * 18, 24 - i * 2, 20, col, 6); });
const ZFROST = (x, y, f, n = 6, r = 110) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + f * .02, d = r * (.6 + rnd(i + 5) * .6); star(x + Math.cos(a) * d, y + Math.sin(a) * d, 14 + 8 * Math.sin(f * .3 + i), '#ffffff', 4); } };
const ZFLAKE = (x, y, s, rot = 0) => { if (s > 0) at(x, y, s, () => { for (let i = 0; i < 3; i++) limb([[-60 * Math.cos(i * 1.047), -60 * Math.sin(i * 1.047)], [60 * Math.cos(i * 1.047), 60 * Math.sin(i * 1.047)]], '#e9f6ff', 12); }, rot); };
const ZTHERMO = (x, y, s, lvl, col) => at(x, y, s, () => { box(-26, -190, 52, 300, 26, '#fff6e6', 8); box(-12, 110 - lvl * 290, 24, lvl * 290, 12, col, 0); ell(0, 130, 50, 50, col, 8); });
const ZCLOCK = (x, y, s, f) => { if (s > 0) at(x, y, s, () => { ell(0, 0, 100, 100, '#fff6e6', 10); limb([[0, 0], [0, -66]], INK, 12); limb([[0, 0], [Math.sin(f * .25) * 56, -Math.cos(f * .25) * 56]], '#e8484c', 10); ell(0, 0, 10, 10, INK, 0); }); };
const ZGRAD = (a, b) => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200); };
const ZSTREET = (f, fog = .0) => { ZGRAD('#9db6cf', '#dbe6ef'); ell(850, 360, 70, 70, '#f3f0e6', 0); for (const [x, w, h, c] of [[40, 200, 520, '#8497b4'], [260, 170, 420, '#93a5bf'], [450, 230, 600, '#7d90ae'], [700, 190, 460, '#93a5bf'], [900, 240, 560, '#8497b4']]) { box(x - 40, 1100 - h, w, h + 100, 0, c, 6); for (let j = 0; j < Math.floor(h / 120); j++) for (let k = 0; k < Math.floor(w / 70); k++) box(x - 20 + k * 62, 1100 - h + 30 + j * 110, 38, 62, 6, ((j + k) % 3 === 0) ? '#ffe9a6' : '#c8d6e6', 4); } box(-100, 1100, 1300, 900, 0, '#7f8a98', 0); box(-100, 1100, 1300, 70, 0, '#b8c2cf', 6); for (let i = 0; i < 6; i++) box(i * 230 - 60, 1500, 130, 24, 8, '#e9edf2', 0); for (const x of [150, 880]) { limb([[x, 1120], [x, 560]], '#4d535e', 20); ell(x, 540, 40, 30, '#ffe9a6', 8); ell(x, 540, 90, 70, 'rgba(255,233,166,.25)', 0); } if (fog) { ell(540, 1050, 800, 140, `rgba(255,255,255,${fog})`, 0); } };
const ZHOME = (f, wall = '#5a4a7a', floor = '#6d5470') => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, 1600, 0, 'rgba(255,255,255,.06)', 0); box(-300, 1260, 1700, 800, 0, floor, 8); for (let i = 0; i < 5; i++) poly([[-300, 1300 + i * 80], [1400, 1300 + i * 80]], null, 4, true); };
const ZCUT = () => { box(-100, -100, W + 200, H + 200, 0, '#f2b3a6', 0); for (let i = 0; i < 12; i++) ell(rnd(i) * 1080, rnd(i + 4) * 1920, 120 + rnd(i + 2) * 160, 90 + rnd(i + 9) * 120, 'rgba(214,120,120,.25)', 0, rnd(i) * 3); };
const ZBOARD = () => { box(-100, -100, W + 200, H + 200, 0, '#d9c9a8', 0); box(50, 300, 980, 1100, 30, '#8a5a33', 14); box(80, 330, 920, 1040, 16, '#2f5d4f', 8); for (let i = 0; i < 6; i++) poly([[110 + i * 130, 1345], [150 + i * 130, 1345]], null, 6, true); };
const ZCLINIC = () => { box(-100, -100, W + 200, 1500, 0, '#dff0f0', 0); box(-100, 1250, W + 200, 800, 0, '#a7c4c4', 0); box(120, 500, 200, 200, 30, '#fff6e6', 9); box(205, 530, 30, 140, 6, '#e8484c', 0); box(150, 585, 140, 30, 6, '#e8484c', 0); box(700, 440, 250, 340, 12, '#fff6e6', 9); for (let i = 0; i < 4; i++) box(730, 480 + i * 70, 190 - (i % 2) * 60, 24, 8, '#a6c4d6', 0); };
const ZDOCTOR = (x, y, s, o = {}) => { P(x, y, s, 'zbs', o); at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-50, -300); ctx.quadraticCurveTo(0, -150, 50, -300); ctx.lineWidth = 9; ctx.strokeStyle = '#4d535e'; ctx.stroke(); ell(0, -185, 20, 20, '#c0c8d4', 6); }); };
const ZHOUSE = (f, o = {}) => { // mặt cắt ngôi nhà, gốc ở giữa sàn
  const { core = 1, porch = 0, heart = 0 } = o;
  poly([[-410, -250], [0, -450], [410, -250]], '#6d5b8a', 10); poly([[-340, -262], [0, -418], [340, -262]], '#f4f8ff', 0);
  box(-350, -250, 700, 470, 6, '#c9b8a0', 10);
  box(-330, -230, 210, 430, 6, '#6f86b4', 8); box(120, -230, 210, 430, 6, '#6f86b4', 8);
  box(-120, -230, 240, 430, 6, core > 0 ? '#ffcf7a' : '#8a96b8', 8); if (core > 0) ell(0, -10, 260 * core, 240 * core, 'rgba(255,190,80,.35)', 0);
  box(-60, 120, 120, 100, 6, '#7a5236', 7);
  // hiên bên phải
  box(350, -30, 250, 250, 4, 'rgba(160,190,230,.5)', 8); poly([[330, -50], [630, -50], [600, -100], [360, -100]], '#f4f8ff', 8); limb([[372, -50], [372, 220]], '#7a5236', 20); limb([[580, -50], [580, 220]], '#7a5236', 20);
  box(-420, 220, 1100, 40, 8, '#f4f8ff', 8);
};
