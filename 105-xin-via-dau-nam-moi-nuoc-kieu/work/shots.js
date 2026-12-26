const TOTAL = 2738;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 46px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 130 : 72, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 132); if (l2) ctx.fillText(l2, 44, 190); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZCITY = (f, top = '#2f3560', bot = '#6a5a9c', lit = 1, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * drift) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZSKY = (f, a = '#8fd0f0', b = '#e8f4d8', gr = '#b9d98a') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(900, 330, 70, 70, '#fff1a6', 0); for (const [x, y, s] of [[200, 560, 1], [760, 700, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1250, 1700, 900, 0, gr, 8); box(-300, 1250, 1700, 60, 0, 'rgba(0,0,0,.08)', 0); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZPAWN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { const bob = o.tired ? Math.sin(f * .12) * 5 : 0; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, 6, INK, 0); limb([[-16, -206 + bob], [0, -196 + bob], [16, -206 + bob]], INK, 5); });
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZARC = (f, a, b, x0, y0, x1, y1, h) => { const p = prog(f, a, b); return [lerp(x0, x1, p), lerp(y0, y1, p) - Math.sin(p * Math.PI) * h, p]; };
// quả nho, chùm nho
const ZGRAPE = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 34, 34, '#7d4a9c', 6); ell(-10, -12, 9, 9, 'rgba(255,255,255,.6)', 0); limb([[0, -32], [10, -50]], '#4c7a3a', 6); }, rot);
const ZBUNCH = (x, y, s, rot = 0) => at(x, y, s, () => { for (const [dx, dy] of [[-40, 0], [40, 0], [0, 0], [-20, 56], [20, 56], [0, 112], [-60, -48], [0, -52], [60, -48]]) { ell(dx, dy, 34, 34, '#7d4a9c', 6); ell(dx - 10, dy - 12, 8, 8, 'rgba(255,255,255,.55)', 0); } limb([[0, -90], [14, -130]], '#6d4226', 12); poly([[14, -126], [74, -156], [64, -104]], '#4c9a52', 6); }, rot);
const ZFRC = ['#f6a63a', '#bcd96a', '#e0484c', '#f7e05a', '#ffb347', '#f4a58a', '#b06fb8', '#f0782e', '#9bc455', '#e8d46a', '#ff8f6b', '#8fd0a0'];
const ZFRU = (x, y, s, i, rot = 0) => at(x, y, s, () => { ell(0, 0, 46, 46, ZFRC[i % 12], 7); ell(-14, -16, 11, 11, 'rgba(255,255,255,.55)', 0); poly([[0, -44], [26, -62], [12, -38]], '#4c9a52', 5); }, rot);
const ZPOM = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 58, 56, '#c92f3f', 8); ell(-18, -18, 14, 14, 'rgba(255,255,255,.5)', 0); poly([[-22, -50], [-18, -80], [-8, -58], [0, -86], [8, -58], [18, -80], [22, -50]], '#a82233', 6); }, rot);
const ZPOMHALF = (x, y, s, rot = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI); ctx.closePath(); paint('#f7c9cf', 8); ctx.beginPath(); ctx.arc(0, 0, 70, 0, Math.PI); ctx.lineWidth = 16; ctx.strokeStyle = '#c92f3f'; ctx.stroke(); for (const [dx, dy] of [[-34, 20], [0, 34], [34, 20], [-14, 12], [18, 12], [0, 54]]) ell(dx, dy, 9, 11, '#d63a4c', 3); }, rot);
const ZSEED = (x, y, s, rot = 0) => at(x, y, s, () => ell(0, 0, 12, 16, '#d63a4c', 4), rot);
const ZLENT = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 36, 26, '#c9904a', 6); ell(-8, -6, 9, 5, 'rgba(255,255,255,.5)', 0); }, rot);
const ZBOWL = (x, y, s, fill, n = 1) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-150, -40); ctx.quadraticCurveTo(-150, 90, 0, 90); ctx.quadraticCurveTo(150, 90, 150, -40); ctx.closePath(); paint('#f2e2c4', 9); ell(0, -40, 150, 38, fill, 8); for (let i = 0; i < 14 * n; i++) at(-100 + (i % 7) * 33, -52 + Math.floor(i / 7) * 14, .8, () => ZLENT(0, 0, 1, i * .7)); });
const ZDOOR = (x, y, s, open = 0) => at(x, y, s, () => { box(-150, -440, 300, 440, 16, '#6d4226', 10); box(-120, -410, 240, 410, 10, open ? '#2f2430' : '#a8663c', 8); if (!open) { for (const k of [-1, 1]) box(k * 60 - 44, -380, 88, 170, 8, 'rgba(0,0,0,.14)', 5); ell(80, -200, 14, 14, '#ffd24a', 5); } });
const ZHOUSEWALL = () => { box(560, 760, 560, 700, 0, '#f0c898', 9); poly([[520, 770], [840, 560], [1160, 770]], '#b9403f', 9); box(640, 860, 130, 130, 10, '#cfeaff', 8); };
const ZDIAL = (x, y, s, n, f, pulse = 0) => at(x, y, s * (1 + pulse), () => { ell(0, 0, 150, 150, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2; limb([[Math.cos(a) * 112, Math.sin(a) * 112], [Math.cos(a) * 132, Math.sin(a) * 132]], INK, 7); } limb([[0, 0], [0, -118]], '#c23b3f', 9); limb([[0, 0], [0, -78]], INK, 13); ell(0, 0, 11, 11, INK, 0); });
const ZRING12 = (x, y, r, n) => { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2; ell(x + Math.cos(a) * r, y + Math.sin(a) * r, 24, 24, i < n ? '#ffe45e' : '#fff6e6', 7); if (i < n) words(String(i + 1), x + Math.cos(a) * r, y + Math.sin(a) * r + 2, 28, INK); } };
const ZCAL = (x, y, n, f, a, col = '#ffe45e') => { box(x - 350, y - 320, 700, 640, 26, '#fff6e6', 11); box(x - 350, y - 320, 700, 90, 26, '#c23b3f', 11); for (let i = 0; i < 12; i++) { const cx = x - 240 + (i % 3) * 240, cy = y - 140 + Math.floor(i / 3) * 140, on = i < n; box(cx - 100, cy - 52, 200, 104, 16, on ? col : '#ece0cc', 7); words('T' + (i + 1), cx - 40, cy, 48, INK); if (on) ZGRAPE(cx + 50, cy, .9 * pop(f, a + i * 5, 8)); } };
const ZCOIN = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); }, rot);
const ZCHAT = (x, y, s, rot = 0) => at(x, y, s, () => { box(-60, -50, 120, 50, 6, '#a8663c', 7); }, rot);
const ZGLOBE = (x, y, s, f) => at(x, y, s, () => { ell(0, 0, 300, 300, '#6fb0d8', 12); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 292, 0, TAU); ctx.clip(); for (let k = 0; k < 6; k++) { const px = ((k * 190 + f * 2.2) % 1140) - 520; ell(px, -120 + (k % 3) * 120, 100 + (k % 2) * 40, 60 + (k % 3) * 20, '#7cc47a', 6); } ctx.restore(); ell(-110, -110, 50, 36, 'rgba(255,255,255,.35)', 0, -.6); });
const ZBRICK = (x, y, s, rot = 0) => at(x, y, s, () => { box(-70, -32, 140, 64, 8, '#c4553a', 8); box(-48, -20, 24, 10, 4, 'rgba(255,255,255,.3)', 0); }, rot);
const ZSPARK = (x, y, s, f, i) => at(x, y, s, () => ZSTAR(0, 0, 26, f, i));
const ZCURT = (f) => { box(-300, -300, 1700, 2600, 0, '#3a1f4a', 0); for (let i = 0; i < 12; i++) box(-60 + i * 110, -300, 60, 1700, 0, i % 2 ? '#8e2a3f' : '#a8344a', 0); poly([[40, 0], [540, 1300], [1040, 0]], 'rgba(255,240,170,.20)', 0); box(-300, 1250, 1700, 900, 0, '#6d4226', 8); };
const ZBODYMOUTH = (x, y, s) => [x, y - 345 * s];

// ---------- cảnh ----------
// 1. móc: quả lựu bay vào cửa nhà
V(0, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a'); ZHOUSEWALL(); ZDOOR(800, 1330, 1.0, 0);
  const sh = (f % 40) === 12 ? 6 : 0;
  TI(230, 1330, 1.0, { expr: 'happy', arms: 'up', f });
  const t = (f + 14) % 40, [px, py, p] = ZARC(t, 0, 28, 340, 940, 780, 1180, 260);
  if (p < 1) ZPOM(px, py, 1.1, f * .3);
  else { for (let i = 0; i < 7; i++) { const q = prog(t, 28, 40), a = i * .9; ZSEED(780 + Math.cos(a) * q * 110, 1180 + Math.sin(a) * q * 70 - q * 40, 1 - q * .4, a); } }
  const s = 1 + .03 * Math.sin(f * .3);
  big('NÉM QUẢ', 540, 330, s, 160, '#fff6e6', -.03);
  big('VÀO CỬA NHÀ?', 540, 510, s, 116, '#ffe45e', .02);
});
// 2. hàng xóm không giận
V(80, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a'); ZHOUSEWALL(); ZDOOR(800, 1330, 1.0, 1);
  NA(790, 1330, .78, { expr: 'happy', arms: 'thumb', f });
  const s = pop(f, 88); for (let i = 0; i < 8; i++) { const a = i * .8 + .4; ZSEED(300 + Math.cos(a) * 90, 1290 + Math.sin(a) * 18, 1, a); }
  TI(230, 1330, 1.0, { expr: 'wink', arms: 'wave', f });
  G(540, 420, s, 'HÀNG XÓM: KHÔNG GIẬN', '#c9f0c0', 62);
  const q = pop(f, 108); if (q > 0) { ZPOM(560, 1030, 1.5 * q, Math.sin(f * .2) * .1); big('LỰU!', 600, 740, q, 150, '#ffe45e', -.04); }
});
// 3. nhiều nơi trên thế giới
V(149, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .3);
  ZGLOBE(540, 880, 1.3 + .02 * Math.sin(f * .1), f);
  for (let i = 0; i < 4; i++) { const a = f * .03 + i * TAU / 4, r = 520; const x = 540 + Math.cos(a) * r * .95, y = 880 + Math.sin(a) * r * .55; [() => ZGRAPE(x, y, 1.5), () => ZFRU(x, y, 1.2, 0), () => ZPOM(x, y, .95), () => ZLENT(x, y, 1.6)][i](); }
  G(540, 410, K(f, 149, 8), 'NHIỀU NƠI TRÊN THẾ GIỚI', '#fff6e6', 62);
});
// 4. đêm giao thừa, xin vía bằng đồ ăn
V(216, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .3);
  for (const [x, y, c, st] of [[200, 640, '#ff8f6b', 216], [880, 560, '#ffe45e', 232], [540, 720, '#9fd0f5', 248]]) { const q = prog(f, st, st + 40); if (q > 0 && q < 1) for (let i = 0; i < 10; i++) { const a = i * TAU / 10; limb([[x + Math.cos(a) * 30 * q, y + Math.sin(a) * 30 * q], [x + Math.cos(a) * (50 + 100 * q), y + Math.sin(a) * (50 + 100 * q)]], c, 9); } else if (q >= 1) for (const [dx, dy] of [[-60, 60], [70, 40], [0, 100]]) ZSPARK(x + dx, y + dy, .5 + .2 * Math.sin(f * .2 + dx), f, dx); }
  TI(540, 1330, 1.0, { expr: 'happy', arms: 'hold', f });
  at(540, 1180, 1, () => { ell(0, 0, 150, 34, '#fff6e6', 8); ZGRAPE(-70, -34, 1.1); ZFRU(20, -42, .9, 0); ZPOM(100, -42, .8); });
  G(540, 410, K(f, 216, 10), 'XIN VÍA = ĂN GÌ ĐÓ', '#ffe45e', 62);
});
// 5. các nước
V(300, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .4, .2);
  ZGLOBE(540, 930, 1.15, f);
  const L = [['TÂY BAN NHA', 300, 460], ['MEXICO', 350, 590], ['COLOMBIA', 374, 720], ['CHILE', 388, 850], ['PERU', 394, 980]];
  L.forEach(([t, a, y], i) => { const s = pop(f, a + 4); if (s > 0) { G(540 + (i % 2 ? 150 : -150), y, s, t, ['#fde3e3', '#fff0c9', '#cfeaff', '#c9f0c0', '#f3e0ff'][i], 58); ZGRAPE(540 + (i % 2 ? -130 : 130), y + 4, 1.2 * s); } });
});
// 6. mười hai quả nho, mười hai tiếng chuông
V(401, f => {
  ZCITY(f, '#1f2250', '#4a3d82', .6, .2);
  const n = Math.max(0, Math.min(12, Math.floor((f - 457) / 5.9) + 1)), tl = 457 + (n - 1) * 5.9, pu = n > 0 && f - tl < 8 && f < 540 ? .07 * (1 - (f - tl) / 8) : 0;
  ZDIAL(740, 720, 1.25, n, f, pu); ZRING12(740, 720, 235, n);
  const tx = 300; TI(tx, 1330, .95, { expr: n > 0 && n < 12 ? 'strain' : 'happy', arms: 'hold', f });
  const eaten = n, shown = 12 - eaten;
  at(tx + 20, 1180, 1, () => { ell(0, 0, 150, 30, '#fff6e6', 8); for (let i = 0; i < Math.max(0, 12 - eaten); i++) ZGRAPE(-110 + (i % 6) * 44, -30 - Math.floor(i / 6) * 30, .75); });
  for (let i = 0; i < 12; i++) { const a = 457 + i * 5.9, [gx, gy, p] = ZARC(f, a - 3, a + 7, tx + 150, 1130, tx, 1330 - 345 * .95, 160); if (p > 0 && p < 1) ZGRAPE(gx, gy, 1.2, p * 3); }
  G(540, 410, pop(f, 403), '12 TIẾNG CHUÔNG', '#fff6e6', 62);
  ZSRC(f, 401, 609, 'Tây Ban Nha, Mexico,', 'Colombia, Chile, Peru');
});
// 7. mỗi quả nho là một tháng
V(546, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  ZCAL(540, 800, Math.max(0, Math.min(12, Math.floor((f - 556) / 4) + 1)), f, 556);
  G(540, 410, K(f, 546, 6), '1 QUẢ = 1 THÁNG', '#ffe45e', 66);
  ZSRC(f, 546, 609, 'Tây Ban Nha, Mexico,', 'Colombia, Chile, Peru');
});
// 8. theo bài viết: người ta tin
V(609, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const s = pop(f, 612); at(540, 800, s, () => { box(-290, -330, 580, 660, 22, '#fff6e6', 11); box(-250, -290, 500, 80, 10, '#3f74b5', 8); words('BÀI VIẾT', 0, -250, 60, '#fff6e6'); for (let i = 0; i < 7; i++) limb([[-230, -150 + i * 62], [-230 + (i % 3 === 2 ? 270 : 460) * prog(f, 622 + i * 4, 636 + i * 4), -150 + i * 62]], '#8a909c', 14); ZBUNCH(150, 130, 1.0, .1); }, -.03);
  ZSRC(f, 609, 793, 'Nguồn: Vietcetera 31/12');
});
// 9. ăn trọn vẹn, suôn sẻ
V(659, f => {
  ZROOM('#c9f0c0', '#8fc88f', 1300);
  TI(540, 1330, .78, { expr: 'happy', arms: 'thumb', f });
  const s = K(f, 659, 6); G(540, 410, s, 'ĂN TRỌN VẸN, SUÔN SẺ', '#fff6e6', 58);
  at(540, 690, pop(f, 690), () => { ell(0, 0, 110, 110, '#ffe45e', 12); limb([[-56, 4], [-14, 48], [64, -50]], '#1f7a43', 26); });
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2, p = pop(f, 664 + i * 3); ZGRAPE(540 + Math.cos(a) * 175, 690 + Math.sin(a) * 175, p * .9); }
  ZSRC(f, 659, 793, 'Nguồn: Vietcetera 31/12');
});
// 10. mười hai tháng thuận lợi
V(735, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const on = Math.min(12, Math.floor((f - 740) / 2) + 1); ZCAL(540, 820, Math.max(0, on), f, 740, '#c9f0c0');
  G(540, 410, K(f, 735, 6), '12 THÁNG THUẬN LỢI', '#fff6e6', 62);
  for (let i = 0; i < 6; i++) ZSPARK(130 + i * 164, 1230 + (i % 2) * 40, 1, f, i);
  ZSRC(f, 735, 793, 'Nguồn: Vietcetera 31/12');
});
// 11. nhai nho mà nhìn đồng hồ
V(793, f => {
  ZCITY(f, '#1f2250', '#4a3d82', .6, .2);
  ZDIAL(770, 760, 1.5, 0, f, .02 * Math.sin(f * .5)); at(770, 480, 1, () => { for (let i = 0; i < 3; i++) limb([[-200 + i * 40, 20], [-200 + i * 40, 60]], '#ffe45e', 8); });
  TI(280, 1330, 1.0, { expr: 'strain', arms: 'hold', f });
  const ch = Math.sin(f * .5); ell(280 - 100, 1330 - 355, 38 + ch * 5, 30, 'rgba(125,74,156,.9)', 5); ell(280 + 100, 1330 - 355, 38 + ch * 5, 30, 'rgba(125,74,156,.9)', 5);
  sweat(280 + 150, 1330 - 480, f, 1); sweat(280 - 150, 1330 - 470, f, 3);
  const q = pop(f, 800); G(540, 410, q, 'NHAI NHO + NHÌN ĐỒNG HỒ', '#fff6e6', 56);
});
// 12. một quả mắc nghẹn
V(861, f => {
  ZROOM('#9a8ab8', '#6d5470', 1300);
  TI(430, 1330, 1.05, { expr: 'shock', arms: 'flail', f });
  const bump = pop(f, 866); ZGRAPE(430, 1330 - 190, 1.5 * bump);
  G(540, 410, K(f, 861, 4), 'MỘT QUẢ MẮC NGHẸN!', '#fde3e3', 62);
  const d = pop(f, 894); at(850, 980 + (1 - Math.min(1, d)) * -300, .8, () => { box(-190, -190, 380, 380, 20, '#fff6e6', 10); box(-190, -190, 380, 100, 20, '#c23b3f', 10); words('THÁNG', 0, -140, 56, '#fff6e6'); words('3', 0, 40, 200, INK); limb([[-90, 130], [-30, 60], [-50, 20], [40, -40]], '#c23b3f', 8); }, .08);
  if (d > .5) { ZCLOUD2(850, 720, .9); for (let i = 0; i < 4; i++) { const q = ((f * 2 + i * 14) % 56) / 56; limb([[790 + i * 45, 770 + q * 60], [786 + i * 45, 794 + q * 60]], '#8fd0f5', 8); } }
});
const ZCLOUD2 = (x, y, s) => at(x, y, s, () => { for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r, r * .8, '#8f8aa8', 8); for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r - 8, r * .8 - 8, '#8f8aa8', 0); });
// 13. Philippines
V(961, f => {
  ZSKY(f, '#7fd6e8', '#fff0c8', '#f0d9a0');
  for (const [x, h] of [[160, 560], [940, 480]]) { limb([[x, 1250], [x + 20, 1250 - h * .6], [x - 10, 1250 - h]], '#8a5233', 36); for (let i = 0; i < 5; i++) { const a = -2.6 + i * .55; poly([[x - 10, 1250 - h], [x - 10 + Math.cos(a) * 190, 1250 - h + Math.sin(a) * 120 + 60], [x - 10 + Math.cos(a + .2) * 120, 1250 - h + Math.sin(a + .2) * 80]], '#4c9a52', 7); } }
  TI(540, 1330, 1.0, { expr: 'wink', arms: 'wave', f });
  G(540, 420, K(f, 961, 4), 'PHILIPPINES', '#fff0c9', 88);
});
// 14. mười hai loại quả tròn
V(1029, f => {
  ZSKY(f, '#7fd6e8', '#fff0c8', '#f0d9a0');
  box(60, 1090, 960, 70, 24, '#a8663c', 10);
  for (let i = 0; i < 12; i++) { const x = 160 + (i % 6) * 152, y = 760 + Math.floor(i / 6) * 230, p = pop(f, 1034 + i * 3); if (p > 0) { box(x - 70, y + 60, 140, 24, 12, '#c9945a', 7); ZFRU(x, y, 1.45 * p, i); } }
  G(540, 420, K(f, 1029, 4), '12 LOẠI QUẢ TRÒN', '#fff6e6', 66);
  ZSRC(f, 1029, 1099, 'Philippines');
});
// 15. tròn như đồng tiền
V(1099, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const x1 = 300, x2 = 780; ZFRU(x1, 700, 2.4, 0, f * .06); at(x2, 700, 1, () => { ZCOIN(0, 0, 2.7, f * .06); });
  const q = pop(f, 1105); words('=', 540, 700, 150 * q, '#fff6e6', 18);
  TI(540, 1330, .85, { expr: 'smug', arms: 'point', f });
  G(540, 420, K(f, 1099, 4), 'TRÒN GIỐNG ĐỒNG TIỀN', '#fff6e6', 58);
  for (let i = 0; i < 4; i++) { const a = f * .05 + i * 1.6; ZCOIN(780 + Math.cos(a) * 250, 700 + Math.sin(a) * 90 + 260, .5, a); }
});
// 16. trọn vẹn, không đứt đoạn
V(1145, f => {
  ZROOM('#d9efe0', '#9fc8a8', 1300);
  const p = prog(f, 1150, 1190); ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(540, 780, 270, -Math.PI / 2, -Math.PI / 2 + TAU * p); ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#ffe45e'; ctx.beginPath(); ctx.arc(540, 780, 270, -Math.PI / 2, -Math.PI / 2 + TAU * p); ctx.stroke(); ctx.restore();
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2; if (p > i / 12) ZFRU(540 + Math.cos(a) * 270, 780 + Math.sin(a) * 270, .8, i); }
  at(540, 780, pop(f, 1190), () => { limb([[-80, 6], [-24, 64], [92, -64]], '#1f7a43', 36); });
  TI(540, 1330, .8, { expr: 'happy', arms: 'thumb', f });
  G(540, 420, K(f, 1145, 4), 'KHÔNG ĐỨT ĐOẠN', '#fff6e6', 66);
});
// 17. tròn thì dễ
V(1217, f => {
  ZSKY(f, '#7fd6e8', '#fff0c8', '#f0d9a0');
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'thumb', f });
  for (let i = 0; i < 3; i++) { const x = ((f * 3 + i * 400) % 1300) - 100; ZFRU(x, 1280, 1.2, i * 3, f * .1 + i); }
  big('TRÒN THÌ DỄ', 540, 420, K(f, 1217, 2), 130, '#ffe45e', -.02);
});
// 18. săn kho báu
V(1252, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .5);
  const x = 200 + (f - 1252) * 4.2 % 800, wk = f * .35;
  at(860, 1180, pop(f, 1260), () => { box(-150, -90, 300, 170, 14, '#a8663c', 10); box(-150, -150, 300, 80, 40, '#c9945a', 10); box(-26, -90, 52, 60, 6, '#ffd24a', 6); }, -.03);
  for (let i = 0; i < 6; i++) ZSPARK(780 + (i % 3) * 80, 1000 - (i % 2) * 40, .8, f, i);
  TI(x, 1330, .95, { expr: 'strain', arms: 'hold', walk: wk, f });
  at(x + 55, 1330 - 190, 1, () => { box(-80, -40, 160, 100, 12, '#c9945a', 9); ZFRU(-30, -40, .6, 0); ZFRU(30, -40, .6, 4); });
  const m = pop(f, 1262); at(240, 640, m, () => { box(-200, -150, 400, 300, 14, '#f2d9a0', 10); limb([[-130, 80], [-40, -20], [40, 40], [130, -60]], '#c23b3f', 8); words('X', 130, -60, 70, '#c23b3f'); }, .06);
  G(540, 420, K(f, 1307, 4), 'ĐI SĂN KHO BÁU', '#ffe45e', 66);
});
// 19. Hy Lạp, quả lựu lên sân khấu
V(1381, f => {
  ZCURT(f);
  const j = pop(f, 1400, 14); ZPOM(540, 1150 - 380 * j + Math.sin(f * .2) * 6, 3.0, Math.sin(f * .15) * .1);
  for (let i = 0; i < 6; i++) ZSPARK(130 + i * 164, 560 + (i % 2) * 70, 1, f, i);
  G(540, 420, K(f, 1381, 2), 'HY LẠP', '#fff0c9', 100);
});
// 20. đi lễ về, ném lựu vào cửa
V(1447, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a');
  // nhà thờ nhỏ bên trái
  box(20, 760, 300, 560, 0, '#eadfd0', 9); poly([[10, 770], [170, 560], [330, 770]], '#9a8ab8', 9); box(130, 940, 80, 380, 16, '#6d4226', 8); limb([[170, 520], [170, 410]], INK, 14); limb([[130, 460], [210, 460]], INK, 14);
  ZHOUSEWALL(); ZDOOR(800, 1330, 1.0, 0);
  const w = Math.min(1, prog(f, 1447, 1515)), x = lerp(330, 500, w), still = w >= 1;
  ZPAWN(lerp(110, 290, w), 1330, 1.0, '#3f74b5', f); ZPAWN(lerp(200, 380, w), 1330, .8, '#4c9a52', f);
  TI(x + 60, 1330, 1.0, { expr: 'happy', arms: still ? 'up' : 'hang', walk: still ? null : f * .3, f });
  const [px, py, p] = ZARC(f, 1522, 1556, 560, 930, 780, 1180, 220); if (p > 0 && p < 1) ZPOM(px, py, 1.1, f * .35); else if (p >= 1) { const q = prog(f, 1556, 1580); for (let i = 0; i < 8; i++) { const a = i * .8; ZSEED(780 + Math.cos(a) * q * 120, 1180 + Math.sin(a) * q * 70 - q * 40, 1 - q * .3, a); } }
  ZSRC(f, 1447, 1587, 'Nguồn: Vietcetera 31/12');
  G(540, 430, K(f, 1447, 4), 'HY LẠP', '#fff0c9', 66);
});
// 21. lựu vỡ càng nhiều hạt
V(1587, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const sp = easeOut(prog(f, 1590, 1608)); ZPOMHALF(540 - 120 * sp, 800, 2.2, -.3 - .5 * sp); ZPOMHALF(540 + 120 * sp, 800, 2.2, Math.PI + .3 + .5 * sp);
  const n = Math.floor(prog(f, 1595, 1660) * 40);
  for (let i = 0; i < n; i++) { const a = rnd(i * 3 + 1) * TAU, r = 120 + rnd(i * 5 + 2) * 330, q = easeOut(prog(f, 1595 + i, 1625 + i)); ZSEED(540 + Math.cos(a) * r * q, 820 + Math.sin(a) * r * q * .7 + 120 * q * q, 1.2, a * 3); }
  G(540, 420, K(f, 1587, 2), 'LỰU VỠ NHIỀU HẠT', '#fff6e6', 62);
  for (let i = 0; i < 4; i++) ZSPARK(150 + i * 260, 1180, .9, f, i);
  const q = pop(f, 1630); if (q > 0) G(540, 1220, q, 'NĂM MỚI CÀNG MAY', '#ffe45e', 62);
});
// 22. mỗi hạt một cơ hội
V(1668, f => {
  ZSKY(f, '#8fd0f0', '#e8f4d8', '#a87a52');
  for (let i = 0; i < 6; i++) { const x = 130 + i * 164, g = prog(f, 1675 + i * 6, 1715 + i * 6); ZSEED(x, 1270, 1.8); limb([[x, 1262], [x, 1262 - 340 * g]], '#4c9a52', 14); if (g > .4) { at(x, 1262 - 340 * g, g * 1.7, () => { for (let k = 0; k < 5; k++) ell(Math.cos(k * 1.26) * 40, Math.sin(k * 1.26) * 40, 28, 28, '#f9b6c8', 6); ell(0, 0, 20, 20, '#ffd24a', 5); }); } }
  G(540, 420, K(f, 1668, 4), '1 HẠT = 1 CƠ HỘI', '#ffe45e', 66);
  for (let i = 0; i < 4; i++) ZSPARK(180 + i * 240, 700 + (i % 2) * 60, .9, f, i);
});
// 23. Ý và đậu lăng
V(1755, f => {
  ZROOM('#f6d9b0', '#c99d78', 1300);
  TI(540, 1330, 1.0, { expr: 'happy', arms: 'hold', f });
  ZBOWL(540, 1130, 1.05, '#d9a566');
  for (let i = 0; i < 3; i++) at(500 + i * 40, 1010 - ((f * 1.5 + i * 18) % 70), .8 - ((f * 1.5 + i * 18) % 70) / 140, () => limb([[0, 0], [14, -28], [-8, -56]], 'rgba(255,255,255,.7)', 8));
  G(540, 420, K(f, 1755, 4), 'Ý', '#fff0c9', 150);
  ZSRC(f, 1755, 1847, 'Ý và một số nước', 'Mỹ Latinh');
});
// 24. đậu nhỏ, dẹt, giống đồng xu
V(1847, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const q = prog(f, 1886, 1910); at(300, 860, 1, () => ZLENT(0, 0, 4.0 - 0 * q, -.2)); at(780, 860, 1, () => ZCOIN(0, 0, 2.7));
  words('≈', 540, 860, 150 * pop(f, 1890), '#fff6e6', 18);
  for (let i = 0; i < 10; i++) { const y = ((f * 5 + i * 120) % 1000) - 100; ZLENT(80 + (i * 97) % 920, y, 1.1, i + f * .05); }
  G(540, 420, K(f, 1847, 4), 'NHỎ, DẸT', '#fff6e6', 66);
  G(540, 1200, K(f, 1886, 2), 'GIỐNG ĐỒNG XU', '#ffe45e', 62);
});
// 25. ăn lúc giao thừa, năm sung túc
V(1927, f => {
  ZCITY(f, '#1f2250', '#4a3d82', .6, .1);
  ZDIAL(240, 760, 1.0, 0, f); ZBOWL(540, 1130, 1.0, '#d9a566');
  TI(800, 1330, .9, { expr: 'happy', arms: 'thumb', f });
  const n = Math.floor(prog(f, 1991, 2030) * 14);
  for (let i = 0; i < n; i++) ZCOIN(150 + (i % 7) * 130, 1010 - Math.floor(i / 7) * 60 - (i % 2) * 10, .8, i * .5);
  G(540, 420, K(f, 1927, 4), 'GIAO THỪA / ĐẦU NĂM', '#fff6e6', 58);
  const q = pop(f, 1991); if (q > 0) G(540, 760, q, 'SUNG TÚC', '#ffe45e', 90);
});
// 26. bốn món xếp hàng
V(2031, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const it = [[300, 700, 2031, 'NHO', () => ZBUNCH(0, 0, 1.4)], [780, 700, 2054, 'QUẢ TRÒN', () => ZFRU(0, 0, 2.4, 0)], [300, 1090, 2076, 'LỰU', () => ZPOM(0, 0, 2.2)], [780, 1090, 2086, 'ĐẬU LĂNG', () => ZLENT(0, 0, 3.6)]];
  it.forEach(([x, y, a, t, fn]) => { const s = pop(f, a); if (s > 0) { at(x, y, s, () => { box(-210, -190, 420, 380, 30, '#fff6e6', 10); fn(); }); G(x, y + 140 * s, s, t, '#ffe45e', 52); } });
});
// 27. mỗi nước một kiểu
V(2125, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .4, .2);
  ZGLOBE(540, 800, .9, f);
  for (let i = 0; i < 4; i++) { const a = f * .04 + i * TAU / 4, x = 540 + Math.cos(a) * 400, y = 800 + Math.sin(a) * 190; [() => ZGRAPE(x, y, 1.6), () => ZFRU(x, y, 1.4, 0), () => ZPOM(x, y, 1.1), () => ZLENT(x, y, 2.0)][i](); }
  TI(540, 1330, .9, { expr: 'smug', arms: 'shrug', f });
  G(540, 420, K(f, 2125, 4), 'MỖI NƠI MỘT KIỂU', '#fff6e6', 62);
});
// 28. món nào cũng là tiền, hoặc cả năm trọn vẹn
V(2172, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  const row = [() => ZGRAPE(0, 0, 1.4), () => ZFRU(0, 0, 1.3, 0), () => ZPOM(0, 0, 1.0), () => ZLENT(0, 0, 1.8)];
  row.forEach((fn, i) => at(150 + i * 260, 640, pop(f, 2174 + i * 3), fn));
  const a1 = pop(f, 2201), a2 = pop(f, 2235);
  if (a1 > 0) { limb([[320, 740], [300, 900]], '#ffe45e', 14 * a1); at(270, 1090, a1, () => { for (let i = 0; i < 5; i++) ZCOIN((i % 3) * 70 - 70, -(i > 2 ? 60 : 0), 1.4); }); G(270, 1260, a1, 'TIỀN', '#ffe45e', 62); }
  if (a2 > 0) { limb([[760, 740], [790, 900]], '#ffe45e', 14 * a2); ctx.save(); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(800, 1060, 130 * a2, 0, TAU); ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = '#c9f0c0'; ctx.beginPath(); ctx.arc(800, 1060, 130 * a2, 0, TAU); ctx.stroke(); ctx.restore(); at(800, 1060, a2, () => limb([[-50, 6], [-14, 44], [56, -40]], '#1f7a43', 22)); G(800, 1260, a2, 'TRỌN VẸN', '#c9f0c0', 56); }
});
// 29. đặt gạch trước cho vận may
V(2284, f => {
  ZSKY(f, '#ffd48a', '#fff0c8', '#a8c86a');
  at(800, 1100, 1, () => { const g = .7 + .25 * Math.sin(f * .15); for (let i = 0; i < 10; i++) { const a = i * TAU / 10; limb([[Math.cos(a) * 90, Math.sin(a) * 90], [Math.cos(a) * 170 * g, Math.sin(a) * 170 * g]], '#fff1a6', 10); } ell(0, 0, 90, 90, '#ffe45e', 9); words('MAY', 0, 4, 54, INK); });
  const n = Math.floor(prog(f, 2347, 2412) * 12);
  for (let i = 0; i < 12; i++) if (i < n) ZBRICK(520 + (i % 4) * 150 - (Math.floor(i / 4) % 2) * 40, 1290 - Math.floor(i / 4) * 66, 1);
  TI(250, 1330, 1.0, { expr: 'strain', arms: 'hold', f });
  ZBRICK(250 + 140, 1330 - 170, 1.0, .3);
  G(540, 420, K(f, 2284, 4), 'ĐẶT GẠCH TRƯỚC', '#ffe45e', 66);
  ZSRC(f, 2284, 2429, 'Nguồn: Vietcetera 31/12');
});
// 30. cũng dễ hiểu thôi
V(2429, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'think', f });
  at(780, 700, 1, () => ZCLOUD2(0, 0, .8)); words('?', 780, 690, 140, '#fff6e6', 14);
  big('DỄ HIỂU', 540, 420, K(f, 2429, 2), 130, '#ffe45e', -.02);
});
// 31. không ai biết năm sau
V(2473, f => {
  ZCITY(f, '#6a6a8a', '#b0a8c8', .1, .2);
  for (let i = 0; i < 6; i++) { ctx.globalAlpha = .5; ell(100 + i * 180 + Math.sin(f * .03 + i) * 40, 760 + (i % 2) * 150, 160, 70, '#fff6e6', 0); ctx.globalAlpha = 1; }
  TI(300, 1330, 1.0, { expr: 'shock', arms: 'shrug', f });
  poly([[560, 1250], [740, 800], [860, 800], [1100, 1250]], '#4d535e', 9); for (let i = 0; i < 4; i++) limb([[820 + i * 22, 840 + i * 100], [822 + i * 26, 880 + i * 100]], '#fff6e6', 8 + i * 3); words('?', 800, 650, 280, '#ffe45e', 24);
  G(540, 420, K(f, 2473, 4), 'NĂM SAU RA SAO?', '#fff6e6', 62);
});
// 32. mua bảo hiểm bằng một quả nho
V(2520, f => {
  ZROOM('#cfe3ea', '#8fa7b8', 1300);
  at(790, 1330, 1, () => { box(-260, -330, 520, 330, 20, '#8a5233', 10); box(-290, -360, 580, 50, 14, '#a8663c', 10); });
  at(790, 640, pop(f, 2524), () => { box(-250, -90, 500, 180, 26, '#3f74b5', 11); words('BẢO HIỂM', 0, 6, 80, '#fff6e6'); });
  NA(790, 990, .55, { expr: 'happy', arms: 'hold', f });
  box(560, 1010, 460, 60, 14, '#a8663c', 10);
  TI(260, 1330, 1.0, { expr: 'smug', arms: 'point', f });
  const [gx, gy, p] = ZARC(f, 2540, 2570, 400, 1000, 640, 1010, 120); if (p < 1) ZGRAPE(gx, gy, 1.5, p * 4); else { at(640, 1010, pop(f, 2570), () => { box(-90, -170, 180, 160, 12, '#fff6e6', 8); ZGRAPE(0, -80, 1.2); limb([[-50, -120], [-20, -150], [60, -100]], '#2c8a50', 10); }); }
});
// 33. nho hay đậu lăng
V(2591, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  const s = 1 + .02 * Math.sin(f * .2);
  at(200, 780, s, () => { ZBUNCH(0, 0, 1.6); }); at(560, 800, s, () => { ZBOWL(0, 0, 1.2, '#d9a566'); });
  G(200, 450, K(f, 2595, 2), 'NHO', '#c9a0e8', 78); G(560, 450, K(f, 2610, 2), 'ĐẬU LĂNG', '#f6d9b0', 60);
  TI(200, 1330, .95, { expr: 'smug', arms: 'think', f });
  const n = pop(f, 2649); NA(880, 1330, .85 * Math.max(.001, n), { expr: 'strain', arms: 'hold', f });
  const q = pop(f, 2682); if (q > 0) { at(850, 700, q, () => { box(-190, -130, 380, 260, 40, '#fff6e6', 9); for (let i = 0; i < 12; i++) ZGRAPE(-130 + (i % 6) * 52, -50 + Math.floor(i / 6) * 70, .85); words('?', 150, -150, 100, '#ffe45e', 12); }); }
  for (let i = 0; i < 3; i++) at(400 + (i - 1) * 50, 1100 + Math.sin(f * .15 + i) * 8, 1, () => words('?', 0, 0, 100, '#ffe45e', 12));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [149, 300, 546, 735, 961, 1381, 1587, 1755, 2031, 2172, 2284, 2473, 2591]);
