const TOTAL = 2229;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const AF = (f, a) => f >= a;
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 46px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 130 : 72, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 132); if (l2) ctx.fillText(l2, 44, 190); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZCITY = (f, top = '#2f3560', bot = '#6a5a9c', lit = 1, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * drift) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZSKY = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#e8f4d8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 330, 70, 70, '#fff1a6', 0); for (const [x, y, s] of [[200, 480, 1], [720, 600, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1250, 1700, 900, 0, '#b9d98a', 8); box(-300, 1250, 1700, 60, 0, '#8fbf6a', 0); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZCRATE = (x, y, s, t, col = '#d9a566', size = 50) => at(x, y, s, () => { box(-200, -210, 400, 210, 12, col, 9); box(-200, -210, 400, 48, 12, 'rgba(0,0,0,.14)', 8); box(-30, -210, 60, 210, 0, 'rgba(255,240,200,.55)', 0); if (t) { box(-170, -150, 340, 84, 12, '#fff6e6', 6); words(t, 0, -106, size, INK); } });
const ZKEY = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 48, 48, '#ffd24a', 9); ell(0, 0, 18, 18, '#fff0a0', 5); box(40, -12, 200, 24, 10, '#ffd24a', 8); box(170, 12, 26, 44, 4, '#ffd24a', 7); box(212, 12, 24, 34, 4, '#ffd24a', 7); }, rot);
const ZHAND = (x, y, dir, col, s = 1) => { limb([[x - dir * 420, y + 90], [x - dir * 140, y + 30], [x, y]], col, 62 * s); ell(x, y, 40 * s, 36 * s, SKIN, 8); };
const ZPAWN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { const bob = o.tired ? Math.sin(f * .12) * 5 : 0; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, o.tired ? 2 : 6, INK, 0); limb(o.tired ? [[-18, -204 + bob], [18, -208 + bob]] : [[-16, -206 + bob], [0, -196 + bob], [16, -206 + bob]], INK, 5); });
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZHOUSE = (x, y, s, old, f = 0) => at(x, y, s, () => { box(-230, -330, 460, 330, 14, old ? '#a99aa6' : '#f0b070', 9); poly([[-300, -320], [0, -520], [300, -320]], old ? '#6f6577' : '#c23b3f', 9); box(-70, -210, 140, 210, 10, old ? '#5a4d58' : '#6d4226', 8); for (const d of [-1, 1]) box(d * 150 - 40, -250, 80, 80, 8, old ? '#4d535e' : '#fff1a6', 7); if (!old) { ell(0, -120, 8, 8, '#ffd24a', 3); for (let i = 0; i < 4; i++) star(-200 + i * 135, -560 - 20 * Math.sin(f * .1 + i), 14, '#fff1a6', 3); } });
const ZSHEET = (x, y, w, h, s = 1, rot = 0) => at(x, y, s, () => { box(-w / 2, -h / 2, w, h, 20, '#fff6e6', 11); }, rot);
const ZCLOCK = (x, y, s, f, rate = .08) => at(x, y, s, () => { ell(0, 0, 130, 130, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; limb([[Math.cos(a) * 100, Math.sin(a) * 100], [Math.cos(a) * 116, Math.sin(a) * 116]], INK, 6); } limb([[0, 0], [Math.cos(f * rate) * 90, Math.sin(f * rate) * 90]], '#c23b3f', 8); limb([[0, 0], [Math.cos(f * rate / 12) * 60, Math.sin(f * rate / 12) * 60]], INK, 12); ell(0, 0, 10, 10, INK, 0); });

const ZRAYS = (f, cx, cy, a = .13, n = 9, sp = .004) => { for (let i = 0; i < n; i++) { const t = i * TAU / n + f * sp, w = .5 * TAU / n; poly([[cx, cy], [cx + Math.cos(t) * 1500, cy + Math.sin(t) * 1500], [cx + Math.cos(t + w) * 1500, cy + Math.sin(t + w) * 1500]], `rgba(255,246,200,${a})`, 0); } };
const ZDOTS = (f, n = 14, col = 'rgba(255,255,255,.28)', top = 120, bot = 1300) => { for (let i = 0; i < n; i++) { const sp = 1.1 + (i % 4) * .5, y = bot - ((f * sp + i * 97) % (bot - top)), x = 60 + (i * 211) % 960 + Math.sin(f * .04 + i) * 24; ell(x, y, 9 + (i % 3) * 5, 9 + (i % 3) * 5, col, 0); } };
// ---------- cảnh ----------
// 1. móc: Tí ôm thùng ĐỒ THỪA đi giao
V(0, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .6, .5);
  ell(900, 380, 70, 70, '#fff1c0', 8);
  for (let i = 0; i < 6; i++) ZSTAR(120 + i * 170, 700 + (i % 3) * 60, 16, f, i);
  const x = 320 + f * 1.8, wk = f * .3;
  TI(x, 1330, 1.15, { expr: 'strain', arms: 'hold', walk: wk, f });
  ZCRATE(x + 70 * 1.15, 1330 - 190, 1.05, 'ĐỒ THỪA', '#d9a566', 50);
  const s = 1 + .03 * Math.sin(f * .3);
  big('GIAO THỪA', 540, 330, s, 150, '#fff6e6', -.03);
  big('= ĐỒ THỪA?', 540, 500, s, 135, '#ffe45e', .02);
});
// 2+3. thừa cân, thừa deadline (một cảnh liền, đổi đồ vật tại chỗ)
V(100, f => {
  const a = 100, b = 141;
  ZROOM('#bfe0d8', '#c9d8e0', 1300); ZRAYS(f, 540, 700, .12, 9, .006); ZDOTS(f, 10);
  if (f < b) {
    at(540, 1300, 1, () => { box(-260, -60, 520, 80, 30, '#f2f2f2', 10); box(-190, -250, 380, 190, 24, '#fff6e6', 9); ell(0, -170, 100, 100, '#e8e8e8', 8); const ang = -2.4 + easeOut(prog(f, a, a + 14)) * 4.2 + Math.sin(f * .9) * .06; limb([[0, -170], [Math.cos(ang) * 86, -170 + Math.sin(ang) * 86]], '#e8484c', 10); ell(0, -170, 12, 12, INK, 0); });
    TI(540, 1010, .85, { expr: 'shock', arms: 'flail', f });
    at(540, 400, 1, () => { box(-340, -90, 680, 180, 30, '#fff6e6', 12); words('THỪA CÂN', 0, 6, 120, '#c23b3f'); });
  } else {
    const q = easeOut(prog(f, b, b + 14));
    at(540 + q * 700, 1300, 1, () => { box(-260, -60, 520, 80, 30, '#f2f2f2', 10); box(-190, -250, 380, 190, 24, '#fff6e6', 9); });
    TI(540 + q * 700, 1010 + q * 320, .85, { expr: 'shock', arms: 'flail', f });
    at(540, 690, pop(f, b), () => { box(-330, -380, 660, 760, 24, '#fff6e6', 12); box(-330, -380, 660, 150, 24, '#c23b3f', 12); words('LỊCH', 0, -305, 92, '#fff6e6'); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { box(-290 + c * 120, -190 + r * 130, 100, 100, 10, r === 2 && c === 3 ? '#ffd1d1' : '#efe8f3', 6); } const k = easeOut(prog(f, b + 12, b + 26)); ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#e8484c'; ctx.beginPath(); ctx.ellipse(70, 70, 70 * k, 66 * k, 0, 0, TAU); ctx.stroke(); ctx.restore(); });
    ZCLOCK(850, 380, 1 + .05 * Math.sin(f), f, .5);
    big('DEADLINE', 540, 1230, K(f, b, 6), 125, '#e8484c', -.03);
  }
});
// 4. thừa lời chúc chưa trả lời
V(190, f => {
  const a = 190;
  ZROOM('#c9d3e8', '#8a909c', 1300); ZRAYS(f, 540, 800, .1, 9, .005);
  phone(540, 880, 1.45, [], 0);
  for (let i = 0; i < 6; i++) { const s = pop(f, a + 4 + i * 8); if (s > 0) at(540, 640 + i * 100, s * 1.45, () => { box(-100 + (i % 2) * 20, -36, 190, 66, 24, i % 2 ? '#cfeaff' : '#fff0c9', 7); box(-70 + (i % 2) * 20, -12, 130, 12, 6, '#8a909c', 0); }); }
  for (let i = 0; i < 5; i++) { const s = pop(f, a + 30 + i * 6); const side = i % 2 ? 1 : -1; if (s > 0) at(540 + side * (320 + (i % 3) * 50), 540 + i * 120, s, () => { box(-100, -40, 200, 80, 28, ['#fde3e3', '#ffe45e', '#c9f0c0'][i % 3], 8); box(-70, -10, 140, 14, 6, '#8a909c', 0); }); }
  at(870, 640, K(f, a, 40), () => { ell(0, 0, 62, 62, '#e8484c', 8); words('!', 0, 4, 100, '#fff6e6'); });
  G(540, 360, K(f, a, 36), 'CHƯA TRẢ LỜI', '#fff6e6', 80);
});
// 5. nhưng không phải vậy
V(258, f => {
  const a = 258;
  ZROOM('#f6c47a', '#c99d78', 1300);
  for (let i = 0; i < 7; i++) poly([[540, 560], [540 + Math.cos(i * .9) * 1000, 560 + Math.sin(i * .9) * 1000], [540 + Math.cos(i * .9 + .3) * 1000, 560 + Math.sin(i * .9 + .3) * 1000]], 'rgba(255,246,200,.16)', 0);
  at(540, 590, 1, () => { box(-440, -130, 880, 260, 40, '#fff6e6', 13); words('THỪA = DƯ', 0, 8, 115, INK); });
  cross(f, a + 6, 540, 590, 190);
  ZDOTS(f, 10);
  TI(540, 1330, 1.0, { expr: 'flat', arms: 'cross', f });
  G(540, 340, K(f, a, 22), 'KHÔNG PHẢI VẬY', '#fde3e3', 78);
});
// 6. chữ thừa không có nghĩa dư ra
V(305, f => {
  const a = 305;
  ZROOM('#cfe3ea', '#8fa7b8', 1300); ZRAYS(f, 540, 600, .14, 10, -.005);
  at(540, 440, 1, () => { box(-450, -110, 900, 220, 36, '#fff6e6', 13); box(-10, -80, 440, 160, 20, '#ffe45e', 0); words('GIAO THỪA', 0, 6, 120, INK); });
  const k = K(f, a, 34);
  if (k > 0) at(540, 690, k, () => { words('≠', -380, 0, 140, '#e8484c', 14); box(-300, -80, 640, 160, 30, '#efe8f3', 11); words('DƯ RA', 40, 6, 110, '#8a909c'); limb([[-240, 0], [380, 0]], '#e8484c', 16); });
  for (let i = 0; i < 6; i++) { const q = ((f + i * 14) % 84) / 84; if (f > a + 40) ell(180 + i * 150, 800 + q * 260, 20, 20, '#c9b896', 5); }
  TI(540, 1330, .95, { expr: 'smug', arms: 'shrug', f });
});
// 7. Theo giáo sư ... cũ giao lại, mới tiếp lấy
V(388, f => {
  const a = 388;
  ZROOM('#c9a077', '#8a5233', 1000);
  box(40, 960, 1000, 60, 20, '#6d4226', 10);
  at(540, 800, pop(f, a), () => { box(-470, -240, 470, 440, 20, '#fff6e6', 11); box(0, -240, 470, 440, 20, '#fff6e6', 11); box(-14, -250, 28, 460, 6, '#c9b896', 0); for (let i = 0; i < 6; i++) { box(-410, -170 + i * 62, 340, 16, 8, '#cfc6d8', 0); box(70, -170 + i * 62, 330, 16, 8, '#cfc6d8', 0); } box(300, -250, 50, 140, 6, '#e8484c', 6); });
  TI(880, 1330, .75, { expr: 'flat', arms: 'point', f });
  const q = easeOut(prog(f, 512 - 6, 512 + 12));
  if (q > 0) { ZSHEET(540, 690 - (1 - q) * 160, 880, 420, q); at(540, 690 - (1 - q) * 160, q, () => { words('CŨ GIAO LẠI,', 0, -90, 96, INK); words('MỚI TIẾP LẤY', 0, 60, 96, '#c23b3f'); }); }
  ZSRC(f, a, 725, 'Nguồn: VOH 10/01/2024', '(dẫn Đào Duy Anh)');
});
// 8. mình chưa mở cuốn gốc
V(571, f => {
  const a = 571;
  ZROOM('#dcd0f0', '#9a8ab8', 1300);
  at(300, 580, pop(f, a), () => { box(-200, -210, 400, 420, 22, '#fff6e6', 12); box(-200, -210, 400, 70, 22, '#3f74b5', 12); words('BÀI VIẾT', 0, -174, 54, '#fff6e6'); for (let i = 0; i < 5; i++) box(-150, -100 + i * 56, i % 2 ? 230 : 300, 18, 9, '#cfc6d8', 0); });
  const ar = easeOut(prog(f, a + 20, a + 40));
  limb([[420, 580], [420 + 100 * ar, 580]], '#e8484c', 20); poly([[540 + 100 * ar - 20, 540], [570 + 100 * ar - 20, 580], [540 + 100 * ar - 20, 620]], '#e8484c', 6);
  at(830, 590, pop(f, a + 30), () => { box(-170, -230, 340, 460, 18, '#8a3b34', 12); box(-170, -230, 40, 460, 10, '#6d2c2a', 8); words('?', 20, -20, 220, '#ffe45e', 18); box(-60, 150, 160, 36, 6, '#ffd24a', 5); });
  const st = K(f, 699, 4);
  if (st > 0) at(830, 1010, st, () => { box(-250, -62, 500, 124, 18, 'rgba(255,246,230,.95)', 9); ctx.lineWidth = 8; ctx.strokeStyle = '#e8484c'; ctx.strokeRect(-236, -48, 472, 96); words('BÀI DẪN LẠI', 0, 4, 66, '#e8484c'); });
  TI(300, 1330, .9, { expr: 'shrug' === 'x' ? 'flat' : 'smug', arms: 'shrug', f });
  ZSRC(f, a, 725, 'Nguồn: VOH 10/01/2024', '(dẫn Đào Duy Anh)');
});
// 9. nửa đầu là giao
V(742, f => {
  const a = 742;
  ZROOM('#f6c47a', '#c99d78', 1300);
  for (let i = 0; i < 7; i++) poly([[540, 760], [540 + Math.cos(i * .9) * 1000, 760 + Math.sin(i * .9) * 1000], [540 + Math.cos(i * .9 + .3) * 1000, 760 + Math.sin(i * .9 + .3) * 1000]], 'rgba(255,246,200,.16)', 0);
  ZRAYS(f, 540, 760, .12, 9, .007); ZDOTS(f, 14);
  TI(810, 1330, .8, { expr: 'smug', arms: 'shrug', f });
  big('GIAO', 270, 400, K(f, a), 140, '#ffe45e', -.03); big('THỪA', 770, 400, 1, 140, 'rgba(255,246,230,.55)', .03);
  const out = easeOut(prog(f, a + 30, a + 70));
  ZHAND(240 + 160 * out, 860, 1, '#f08a3c'); ZKEY(300 + 160 * out, 810, 1.15, -.1);
  const t = K(f, 773, 0); G(260, 1100, t, 'NĂM CŨ', '#cfc6d8', 70);
});
// 10. nửa sau là thừa
V(813, f => {
  const a = 813;
  ZROOM('#9ad0b0', '#6aa088', 1300);
  for (let i = 0; i < 7; i++) poly([[540, 760], [540 + Math.cos(i * .9) * 1000, 760 + Math.sin(i * .9) * 1000], [540 + Math.cos(i * .9 + .3) * 1000, 760 + Math.sin(i * .9 + .3) * 1000]], 'rgba(255,246,200,.18)', 0);
  ZRAYS(f, 540, 760, .14, 9, -.007); ZDOTS(f, 14);
  NA(300, 1330, .55, { expr: 'happy', arms: 'shrug', f });
  big('GIAO', 270, 400, 1, 140, 'rgba(255,246,230,.55)', -.03); big('THỪA', 770, 400, K(f, a), 140, '#ffe45e', .03);
  const g = easeOut(prog(f, a + 6, a + 40));
  ZHAND(240 + 200 * g, 860, 1, '#f08a3c'); ZHAND(860 - 120 * g, 860, -1, '#f06d85'); ZKEY(300 + 330 * g, 810, 1.15, -.1 + .1 * g);
  G(800, 1100, K(f, 844, 0), 'NĂM MỚI', '#fff0c9', 70);
});
// 11. thừa = tiếp nhận (thừa kế, thừa nhận)
V(884, f => {
  const a = 884;
  ZROOM('#cfe3ea', '#8fa7b8', 1300); ZRAYS(f, 540, 700, .14, 10, .005); ZDOTS(f, 12);
  big('TIẾP NHẬN', 540, 380, K(f, a), 145, '#3f74b5', -.02);
  const c1 = K(f, 931, -4), c2 = K(f, 967, -4);
  G(310, 760, c1, 'THỪA KẾ', '#fff0c9', 78); G(310, 940, c2, 'THỪA NHẬN', '#c9f0c0', 78);
  TI(780, 1330, .9, { expr: 'happy', arms: 'hold', f });
  for (const [t0, c] of [[931, '#e8484c'], [967, '#3f74b5']]) { const q = prog(f, t0 - 10, t0 + 22); if (q > 0 && q < 1) at(740, 380 + q * 740, 1, () => { box(-60, -50, 120, 100, 10, c, 8); box(-8, -50, 16, 100, 0, '#ffe45e', 0); }); }
});
// 12. không phải đêm đem đồ thừa đi giao
V(997, f => {
  const a = 997;
  ZCITY(f, '#262a5c', '#5a4c8c', .6, .4); ell(900, 380, 70, 70, '#fff1c0', 8);
  const x = 360 + (f - a) * 1.2;
  TI(x, 1330, 1.1, { expr: 'sad', arms: 'hold', walk: f * .25, f });
  ZCRATE(x + 70 * 1.1, 1330 - 190, 1.0, 'ĐỒ THỪA', '#d9a566', 50);
  cross(f, 1029, x + 90, 1060, 200);
  big('KHÔNG PHẢI', 540, 330, K(f, a), 135, '#fff6e6', -.02);
  big('ĐÊM ĐỒ THỪA', 540, 490, K(f, 1029), 115, '#ffe45e', .02);
});
// 13. đêm bàn giao công việc giữa hai năm
V(1080, f => {
  const a = 1080;
  ZROOM('#e9d9b8', '#a8663c', 1300);
  at(540, 440, pop(f, a), () => { box(-330, -120, 660, 240, 26, '#fff6e6', 12); box(-60, -140, 120, 50, 12, '#8a909c', 8); words('BÀN GIAO', 0, 10, 120, INK); });
  const g = easeOut(prog(f, a + 20, a + 64));
  TI(220, 1330, .85, { expr: 'flat', arms: 'hold', f }); NA(860, 1330, .85, { expr: 'happy', arms: 'hold', f });
  at(300 + 330 * g, 1100, 1, () => { box(-120, -90, 240, 180, 14, '#4c9a72', 9); box(-120, -90, 90, 40, 8, '#2c7a52', 7); });
  G(220, 800, K(f, a, 14), 'NĂM CŨ', '#cfc6d8', 60); G(860, 800, K(f, a, 22), 'NĂM MỚI', '#fff0c9', 60);
});
// 14. chuyển tiếp từ ngày cuối năm cũ sang ngày đầu năm mới
V(1153, f => {
  const a = 1153;
  box(-300, -300, 1700, 2600, 0, '#e8dfc8', 0);
  box(-300, 560, 840, 800, 0, '#2f3560', 0); box(540, 560, 840, 800, 0, '#ffd98a', 0);
  for (let i = 0; i < 6; i++) ZSTAR(100 + (i % 3) * 160, 700 + Math.floor(i / 3) * 140, 18, f, i);
  ell(860, 780, 90, 90, '#fff1a6', 8); for (let i = 0; i < 8; i++) { const t = i * TAU / 8 + f * .02; limb([[860 + Math.cos(t) * 120, 780 + Math.sin(t) * 120], [860 + Math.cos(t) * 160, 780 + Math.sin(t) * 160]], '#f2b632', 10); }
  big('CHUYỂN TIẾP', 540, 420, K(f, a, 10), 118, '#3f74b5', -.02);
  G(280, 1010, K(f, 1181, 8), 'NGÀY CUỐI', '#cfc6d8', 62); G(800, 1010, K(f, 1241, 8), 'NGÀY ĐẦU', '#fff0c9', 62);
  G(280, 1130, K(f, 1181, 12), 'NĂM CŨ', '#cfc6d8', 62); G(800, 1130, K(f, 1241, 12), 'NĂM MỚI', '#fff0c9', 62);
  const m = K(f, 1271, 0); at(540, 880, 1, () => { limb([[0, -320], [0, 320]], '#e8484c', 14 * Math.min(1, m)); });
  ZSRC(f, a, 1397, 'Nguồn: VOH 10/01/2024', '(dẫn Đào Duy Anh)');
});
// 15. không giờ, không phút, không giây
V(1323, f => {
  const a = 1323;
  box(-300, -300, 1700, 2600, 0, '#2f3560', 0);
  for (let i = 0; i < 10; i++) ZSTAR(80 + i * 110, 480 + (i % 3) * 80, 14, f, i);
  ZRAYS(f, 540, 800, .06, 12, .01);
  const k = pop(f, a) * (1 + .012 * Math.sin(f * .5));
  ZCLOCK(540, 410, .9, f, .2);
  at(540, 800, k, () => { box(-460, -200, 920, 400, 40, '#1d1f40', 14); box(-430, -170, 860, 340, 28, '#0f1030', 0); words('0:00:00', 0, -10, 225, '#7dffb0', 0); });
  G(230, 1050, K(f, 1330, 0), 'GIỜ', '#fff6e6', 60); G(540, 1050, K(f, 1363, -6), 'PHÚT', '#fff6e6', 60); G(850, 1050, K(f, 1382, -6), 'GIÂY', '#fff6e6', 60);
  const fl = prog(f, 1382, 1400); if (fl > 0 && fl < 1) for (let i = 0; i < 8; i++) { const t = i * TAU / 8; limb([[540 + Math.cos(t) * (300 + fl * 150), 800 + Math.sin(t) * (200 + fl * 120)], [540 + Math.cos(t) * (360 + fl * 190), 800 + Math.sin(t) * (240 + fl * 150)]], '#ffe45e', 10); }
  ZSRC(f, a, 1397, 'Nguồn: VOH 10/01/2024', '(dẫn Đào Duy Anh)');
});
// 16. hãy nghĩ như chuyển nhà
V(1415, f => {
  const a = 1415;
  ZSKY(f);
  ZHOUSE(250, 1230, .7, true, f);
  const tx = 700 + Math.sin(f * .05) * 8;
  at(tx, 1260, 1, () => { box(-60, -330, 360, 260, 18, '#e8484c', 10); box(-290, -280, 260, 200, 14, '#fff6e6', 10); box(-300, -90, 600, 40, 16, '#4d535e', 9); for (const d of [-170, 150]) { ell(d, -30, 54, 54, INK, 8); ell(d, -30, 22, 22, '#cfc6d8', 4); } ZCRATE(-200, -90, .5, '', '#d9a566'); ZCRATE(-90, -90, .5, '', '#c9945a'); });
  TI(540, 1330, .8, { expr: 'happy', arms: 'hold', walk: f * .25, f });
  big('CHUYỂN NHÀ', 540, 360, K(f, a), 135, '#fff6e6', -.03);
});
// 17. năm cũ để lại một đống thùng
V(1465, f => {
  const a = 1465;
  ZSKY(f);
  ZHOUSE(540, 1150, 1.15, true, f);
  const pos = [[300, 1330], [540, 1330], [780, 1330], [420, 1190], [660, 1190], [540, 1050]];
  pos.forEach(([x, y], i) => { const s = pop(f, a + 4 + i * 8); if (s > 0) ZCRATE(x, y, .62 * s, 'NĂM CŨ', '#d9a566', 52); });
  big('NĂM CŨ', 540, 360, K(f, a), 170, '#fff6e6', -.03);
});
// 18. năm mới là người đến nhận chìa khóa
V(1524, f => {
  const a = 1524;
  ZSKY(f);
  ZHOUSE(540, 1150, 1.15, false, f);
  const e = easeOut(prog(f, a + 6, a + 40));
  NA(300 + 140 * e, 1330, 1.0, { expr: 'happy', arms: 'point', f });
  ZKEY(560 + 20 * e, 940, 1.1, -.4 + Math.sin(f * .15) * .08);
  big('NĂM MỚI', 540, 360, K(f, a), 170, '#fff6e6', -.03);
});
// 19. ôm hết thùng cũ sang nhà mới
V(1585, f => {
  const a = 1585;
  ZSKY(f);
  ZHOUSE(160, 1230, .62, true, f); ZHOUSE(930, 1180, .8, false, f);
  const x = 330 + (f - a) * 2.0, wk = f * .22;
  TI(x, 1330, 1.0, { expr: 'strain', arms: 'up', walk: wk, f });
  for (let i = 0; i < 3; i++) ZCRATE(x + Math.sin(f * .12 + i) * 6, 1330 - 560 - i * 112, .52, 'CŨ', ['#d9a566', '#c9945a'][i % 2], 48);
  sweat(x + 120, 840, f); sweat(x - 120, 860, f, 1);
  big('ÔM HẾT', 540, 220, K(f, a), 125, '#fff6e6', -.03); big('THÙNG CŨ', 540, 350, K(f, a, 8), 125, '#ffe45e', .02);
});
// 20. thất bại cũ, nỗi lo cũ, việc làm dở cũ
V(1671, f => {
  ZROOM('#9a8ab8', '#6d5470', 1340); ZRAYS(f, 540, 800, .09, 9, .005); ZDOTS(f, 10);
  G(540, 360, 1, 'TRONG THÙNG CÓ GÌ?', '#fff6e6', 70);
  const L = [[1671, 'THẤT BẠI', '#c9945a', 1230], [1688, 'NỖI LO', '#d9a566', 1010], [1705, 'VIỆC DỞ', '#c9945a', 790]];
  L.forEach(([t0, t, c, y], i) => { const s = pop(f, t0 - 2); if (s > 0) { ZCRATE(540 + (i - 1) * 20, y, 1.1 * s, t, c, 54); } });
  const s2 = pop(f, 1688); if (s2 > 0) at(860, 880, s2, () => { for (const [dx, dy, r] of [[-50, 10, 50], [0, -20, 64], [50, 10, 48]]) ell(dx, dy, r, r * .75, '#6a5a9c', 8); });
  const s3 = pop(f, 1705); if (s3 > 0) at(210, 640, s3, () => { box(-60, -80, 120, 160, 10, '#fff6e6', 8); box(-36, -44, 28, 28, 4, 'rgba(0,0,0,0)', 5); limb([[-36, 20], [20, 20]], '#8a909c', 8); limb([[-36, -20], [20, -20]], '#2c8a50', 8); });
  const s1 = pop(f, 1671); at(850, 1180, s1, () => { limb([[-60, -50], [0, 10], [-20, 50], [60, 80]], '#e8484c', 14); });
});
// 21. than năm mới sao mà nặng thế
V(1746, f => {
  const a = 1746;
  ZSKY(f);
  const dy = Math.sin(f * .2) * 5;
  TI(540, 1330 + dy, 1.0, { expr: 'strain', arms: 'up', f });
  for (let i = 0; i < 3; i++) ZCRATE(540 + (i % 2 ? 14 : -14), 1330 - 590 - i * 106 + dy, .5, i === 0 ? 'THÙNG CŨ' : '', ['#d9a566', '#c9945a'][i % 2], 30);
  sweat(660, 860, f); sweat(430, 880, f, 1);
  ZBUB(540, 215, 900, ['NĂM MỚI SAO', 'MÀ NẶNG THẾ?'], '#fff6e6', K(f, a, 4), 66);
});
// 22. cũ thì giao lại, mới thì tiếp lấy
V(1823, f => {
  const a = 1823;
  ZROOM('#cfe3ea', '#8fa7b8', 1340);
  box(-300, -300, 880, 2600, 0, 'rgba(60,50,100,.22)', 0);
  G(540, 360, K(f, a), 'CŨ THÌ GIAO LẠI', '#cfc6d8', 78); G(540, 540, K(f, 1849), 'MỚI THÌ TIẾP LẤY', '#fff0c9', 78);
  ZCRATE(180, 1330, .6, 'CŨ', '#c9945a', 50); ZCRATE(300, 1210, .6, 'CŨ', '#d9a566', 50);
  const l = prog(f, 1849, 1880);
  at(850, 960, 1, () => { ell(0, 0, 120 * l + 1, 120 * l + 1, '#fff1a6', 8); for (let i = 0; i < 8; i++) { const t = i * TAU / 8 + f * .03; limb([[Math.cos(t) * 150 * l, Math.sin(t) * 150 * l], [Math.cos(t) * 200 * l, Math.sin(t) * 200 * l]], '#f2b632', 12); } });
  TI(560, 1330, .9, { expr: 'happy', arms: f < 1849 ? 'hang' : 'up', f });
});
// 23. không ai bắt bạn mang theo tất cả
V(1891, f => {
  const a = 1891;
  ZSKY(f);
  for (const [x, y] of [[170, 1330], [330, 1330], [250, 1190]]) ZCRATE(x, y, .55, 'CŨ', '#c9945a', 50);
  cross(f, a + 10, 250, 1170, 200);
  const x = 560 + Math.min(1, (f - a) / 40) * 120;
  TI(x, 1330, 1.0, { expr: 'happy', arms: 'thumb', walk: f * .2, f });
  big('KHÔNG AI BẮT', 540, 340, K(f, a), 112, '#fff6e6', -.02); big('MANG HẾT', 540, 515, K(f, a, 8), 150, '#ffe45e', .02);
});
// 24. giao lại không dễ
V(1954, f => {
  const a = 1954;
  ZROOM('#f6c47a', '#c99d78', 1340); ZRAYS(f, 540, 800, .14, 9, .006); ZDOTS(f, 12);
  const t = Math.sin(f * .35) * 14;
  TI(260 + t * .5, 1330, .95, { expr: 'sad', arms: 'hold', f, tilt: -.1 }); NA(830 - t * .5, 1330, .95, { expr: 'smug', arms: 'hold', f, tilt: .1 });
  ZCRATE(540 + t, 1190, 1.0, 'VIỆC CŨ', '#d9a566', 54);
  sweat(330, 800, f); sweat(210, 820, f, 1);
  big('KHÔNG DỄ', 540, 380, K(f, a), 165, '#fff6e6', -.03);
});
// 25. kết: ai hay than thừa việc nhất
V(2071, f => {
  const a = 2071;
  ZROOM('#9a8ab8', '#6d5470', 1340); ZRAYS(f, 540, 800, .09, 9, .005); ZDOTS(f, 10);
  big('AI HAY THAN', 540, 320, 1 + .02 * Math.sin(f * .2), 120, '#fff6e6', -.02); big('THỪA VIỆC?', 540, 470, 1 + .02 * Math.sin(f * .2), 130, '#ffe45e', .02);
  ZPAWN(210, 1320, 1.05, '#4c9a72', f); ZPAWN(870, 1320, 1.05, '#3f74b5', f);
  const sh = Math.sin(f * .16) * 4;
  ZPAWN(540, 1320 + sh, 1.15, '#e0707f', f, { tired: true });
  for (let i = 0; i < 3; i++) ZCRATE(540, 1320 - 345 - i * 95 + sh, .46, i === 2 ? 'VIỆC' : '', ['#d9a566', '#c9945a'][i % 2], 40);
  const q = pop(f, 2176 - 6); if (q > 0) at(540, 700, q, () => { box(-240, -60, 480, 120, 30, '#c9f0c0', 10); words('GIAO BỚT?', 0, 6, 76, '#1f7a43'); });
  for (const [x, i] of [[210, 0], [870, 1]]) at(x + (i ? -80 : 80), 960, 1, () => words('?', 0, Math.sin(f * .15 + i) * 8, 130, '#ffe45e', 14));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [258, 388, 997, 1415, 1823, 2071]);
