const TOTAL = 2672;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(l1).width; ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, 136); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZNIGHT = (f, top = '#1b1f4d', bot = '#4a4486', fy = 1300) => { const g = ctx.createLinearGradient(0, -200, 0, fy); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 16; i++) { const x = rnd(i + 1) * 1080, y = 120 + rnd(i + 40) * 900; star(x, y, 9 + 4 * Math.sin(f * .1 + i), '#fff1a6', 0); } box(-300, fy, 1700, 900, 0, '#5a4a6e', 8); box(-300, fy, 1700, 50, 0, 'rgba(0,0,0,.1)', 0); };
const ZDUSK = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#f7a86a'); g.addColorStop(1, '#ffe2a8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(860, 560, 90, 90, '#fff1a6', 0); poly([[-300, 1300], [200, 1150], [620, 1300]], '#d9a15e', 0); poly([[400, 1300], [900, 1130], [1400, 1300]], '#c98f4e', 0); box(-300, 1300, 1700, 900, 0, '#c99a58', 8); };
const ZHILL = (f, sky1 = '#9fd0f5', sky2 = '#fff1c9') => { const g = ctx.createLinearGradient(0, -200, 0, 1200); g.addColorStop(0, sky1); g.addColorStop(1, sky2); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 3; i++) { const x = ((i * 420 + f * .4) % 1500) - 200; ell(x, 520 + i * 70, 120, 42, 'rgba(255,255,255,.75)', 0); ell(x + 70, 500 + i * 70, 90, 38, 'rgba(255,255,255,.75)', 0); } poly([[-300, 1250], [250, 1000], [800, 1250]], '#8fbf7a', 8); poly([[300, 1300], [900, 1050], [1500, 1300]], '#7aa968', 8); box(-300, 1250, 1700, 900, 0, '#86b870', 8); };
// người khối (nhìn thẳng), gốc ở mặt đất
const ZPPL = (x, y, s, o = {}) => at(x, y, s, () => {
  const f = o.f || 0, col = o.col || '#6f9fd8', sw = o.sway === undefined ? Math.sin(f * .12 + (o.seed || 0)) * 5 : o.sway;
  limb([[-26, -130], [-30, -10]], '#4a4a66', 34); limb([[26, -130], [30, -10]], '#4a4a66', 34);
  ctx.save(); ctx.translate(sw, 0);
  box(-56, -330, 112, 210, 40, col, 8);
  ell(0, -390, 52, 56, SKIN, 8); ctx.beginPath(); ctx.ellipse(0, -410, 56, 36, 0, Math.PI, TAU); ctx.closePath(); paint(o.hair || '#2f2430', 6);
  if (o.sing) { ell(0, -372, 14, 10 + 8 * Math.abs(Math.sin(f * .4 + (o.seed || 0))), '#7a2f3a', 4); } else limb([[-12, -372], [12, -372]], INK, 5);
  for (const d of [-1, 1]) ell(d * 20, -396, 6, 7, INK, 0);
  const A = o.arms || 'hang';
  if (A === 'hang') { limb([[-56, -300], [-76, -190]], col, 28); limb([[56, -300], [76, -190]], col, 28); }
  else if (A === 'up') { limb([[-56, -300], [-96, -420]], col, 28); limb([[56, -300], [96, -420]], col, 28); }
  else if (A === 'wave') { limb([[-56, -300], [-76, -190]], col, 28); limb([[56, -300], [100, -380 - Math.sin(f * .4) * 40]], col, 28); }
  else if (A === 'hold') { limb([[-56, -300], [-40, -220]], col, 28); limb([[56, -300], [40, -220]], col, 28); }
  ctx.restore();
});
// hàng người nắm tay, tay bắt chéo nối giữa các người
const ZROW = (y, n, f, sp, s, cols, o = {}) => { const x0 = 540 - (n - 1) * sp / 2; for (let i = 0; i < n - 1; i++) { const x = x0 + i * sp + sp / 2; limb([[x - sp * .42, y - 190 * s], [x, y - 150 * s + Math.sin(f * .2 + i) * 6], [x + sp * .42, y - 190 * s]], SKIN, 22 * s); } for (let i = 0; i < n; i++) ZPPL(x0 + i * sp, y, s, { f, col: cols[i % cols.length], seed: i * 1.7, sing: o.sing, hair: ['#2f2430', '#5a3b2c', '#8a6a3e'][i % 3] }); };
const ZNOTE = (x, y, s, f, i = 0) => { const q = ((f * .7 + i * 21) % 63) / 63; at(x + Math.sin(q * 6 + i) * 30, y - q * 200, s * (.7 + q * .3) * (1 - Math.max(0, q - .8) * 5), () => { ell(0, 0, 22, 16, '#ffe45e', 6, -.4); limb([[20, -4], [20, -70]], '#ffe45e', 9); limb([[20, -70], [50, -50]], '#ffe45e', 9); }); };
const ZFIRE = (f, a, x, y, col = '#ffe45e') => { const t = f - a; if (t < 0 || t > 40) return; const p = t / 40; for (let i = 0; i < 10; i++) { const an = i * TAU / 10; const r = 150 * easeOut(p); star(x + Math.cos(an) * r, y + Math.sin(an) * r + 40 * p * p, 12 * (1 - p), col, 0); } };
const ZCLOCK = (x, y, s, ang) => at(x, y, s, () => { ell(0, 0, 150, 150, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const an = i * TAU / 12 - Math.PI / 2; limb([[Math.cos(an) * 118, Math.sin(an) * 118], [Math.cos(an) * 138, Math.sin(an) * 138]], INK, 8); } const a2 = ang - Math.PI / 2; limb([[0, 0], [Math.cos(a2) * 110, Math.sin(a2) * 110]], '#c23b3f', 10); limb([[0, 0], [0, -80]], INK, 14); ell(0, 0, 12, 12, INK, 0); });
const ZSHEET = (x, y, s, o = {}) => at(x, y, s, () => { box(-110, -150, 220, 300, 12, o.col || '#fff6e6', 9); for (let i = o.from || 0; i < 5; i++) limb([[-70, -90 + i * 46], [70 - (i % 2) * 30, -90 + i * 46]], o.line || '#8a909c', 9); if (o.label) words(o.label, 0, -120, 56, INK); }, o.rot || 0);
const ZMUG = (x, y, s, o = {}) => at(x, y, s, () => { box(-50, -90, 100, 110, 16, o.col || '#f2c36b', 8); limb([[50, -66], [86, -66], [86, -20], [50, -20]], o.col || '#f2c36b', 12); box(-50, -90, 100, 30, 10, '#fff6e6', 6); }, o.rot || 0);
const ZTAG = (x, y, s, t, col = '#ffe45e', size = 56) => at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 70; box(-w / 2, -size * .86, w, size * 1.72, 30, col, 9); words(t, 0, 4, size, INK); });
const ZHEART = (x, y, s, col = '#e8484c') => at(x, y, s, () => { ell(-28, -10, 38, 38, col, 6); ell(28, -10, 38, 38, col, 6); poly([[-62, 10], [62, 10], [0, 90]], col, 6); ell(-28, -10, 34, 34, col, 0); ell(28, -10, 34, 34, col, 0); });
const ZQUILL = (x, y, s, rot = -.6) => at(x, y, s, () => { poly([[0, 0], [30, -200], [90, -330], [60, -140]], '#fff6e6', 8); limb([[0, 0], [-16, 50]], INK, 10); limb([[30, -200], [86, -322]], '#c9b08a', 6); }, rot);
const ZSRCTXT = 'Nguồn: Blog Oxford University Press';
const ZMOON = (x, y, s) => at(x, y, s, () => { ell(0, 0, 80, 80, '#fff1a6', 7); for (const [dx, dy, r] of [[-24, -10, 12], [18, 24, 9], [-6, 36, 7]]) ell(dx, dy, r, r, '#e8d27a', 0); });

// ---------- cảnh ----------
// 1. móc
V(0, f => {
  ZNIGHT(f, '#141a46', '#4a4486', 1330);
  ZFIRE(f, 6, 200, 760, '#ffe45e'); ZFIRE(f, 28, 860, 700, '#ff8f6b'); ZFIRE(f, 52, 540, 820, '#9fd0f5');
  big('GIAO THỪA', 540, 330, K(f, 0, 2) || 1, 160, '#fff6e6', -.03);
  big('NẮM TAY HÁT', 540, 520, K(f, 8, 2) || 1, 110, '#ffe45e', .02);
  ZROW(1330, 6, f, 150, 1.0, ['#6f9fd8', '#e8848c', '#7ad98a', '#f2c36b']);
  for (let i = 0; i < 3; i++) ZNOTE(240 + i * 300, 1000, 1, f, i);
});
// 2. chia tay hay hẹn gặp lại
V(108, f => {
  ZNIGHT(f, '#1b1f4d', '#4a4486', 1330);
  const sw = f >= 146;
  G(540, 420, K(f, 108, 4), 'NẾU HÁT ĐỦ LỜI', '#fff6e6', 66);
  const q = pop(f, 118), q2 = pop(f, 146);
  if (!sw && q > 0) at(540, 760, q, () => { box(-360, -120, 720, 240, 34, '#e8484c', 10); words('CHIA TAY', 0, 6, 120, '#fff6e6', 0); });
  if (sw) at(540, 760, q2, () => { box(-420, -140, 840, 280, 34, '#7ad98a', 10); words('HẸN GẶP LẠI', 0, 6, 120, INK, 0); });
  if (sw) ZHEART(540, 1020, pop(f, 160) * (1 + .05 * Math.sin(f * .3)));
  ZROW(1330, 5, f, 170, 1.0, ['#6f9fd8', '#e8848c', '#7ad98a', '#f2c36b']);
});
// 3. Auld Lang Syne
V(209, f => {
  ZROOM('#3a2a5e', '#6a4a7e', 1300);
  ZSHEET(540, 800, 3.0 * pop(f, 211), { rot: -.04, from: 2 });
  at(540, 800, 1, () => { words('AULD', 0, -220, 120, INK); words('LANG SYNE', 0, -90, 100, '#3f74b5'); });
  G(540, 410, K(f, 209, 4), 'BÀI HÁT NÀY', '#fff6e6', 64);
  const q = pop(f, 248); if (q > 0) at(540, 1180, q, () => { ZTAG(0, 0, 1, 'NHỮNG NGÀY ĐÃ QUA', '#ffe45e', 62); });
  for (let i = 0; i < 2; i++) ZNOTE(160 + i * 760, 1100, 1, f, i);
});
// 4a. đêm giao thừa
V(300, f => {
  ZNIGHT(f, '#141a46', '#4a4486', 1330);
  ZFIRE(f, 306, 300, 780, '#ffe45e'); ZFIRE(f, 330, 780, 720, '#ff8f6b');
  G(540, 410, K(f, 300, 4), 'ĐÊM GIAO THỪA', '#fff6e6', 70);
  ZCLOCK(540, 820, 1.2 * pop(f, 312), (f - 300) * .05);
  ZROW(1330, 4, f, 190, .9, ['#6f9fd8', '#e8848c']);
  ZTAG(540, 1130, pop(f, 330), 'RẤT NHIỀU NƠI', '#ffe45e');
});
// 4b. Burns Night 25 tháng Một
V(366, f => {
  ZROOM('#5a2f3a', '#7a4a3a', 1300);
  box(80, 1000, 920, 60, 14, '#8a5233', 10); box(140, 1050, 80, 250, 6, '#6d4226', 8); box(860, 1050, 80, 250, 6, '#6d4226', 8);
  for (const x of [300, 540, 780]) { box(x - 18, 900, 36, 100, 6, '#fff6e6', 7); ell(x, 880 + Math.sin(f * .3 + x) * 3, 14, 26, '#ffb347', 5); }
  G(540, 410, K(f, 366, 4), 'BURNS NIGHT', '#fff6e6', 78);
  const p = pop(f, 390); if (p > 0) at(540, 640, p, () => { box(-330, -110, 660, 220, 26, '#fff6e6', 10); box(-330, -110, 660, 70, 26, '#c23b3f', 10); words('THÁNG MỘT', 0, -76, 52, '#fff6e6'); words('25', 0, 40, 130, INK, 8); });
  ZPPL(300, 1330, .9, { f, sing: true, col: '#e8848c' }); ZPPL(780, 1330, .9, { f, sing: true, col: '#6f9fd8', seed: 2 });
});
// 4c. đám cưới
V(422, f => {
  ZHILL(f, '#ffe2f0', '#fff6e6');
  at(540, 1250, 1.3, () => { limb([[-220, 0], [-220, -420], [220, -420], [220, 0]], '#fff6e6', 36); for (let i = 0; i < 7; i++) ell(-200 + i * 66, -420, 34, 30, i % 2 ? '#f59ba8' : '#e8484c', 6); ell(-220, -200, 30, 30, '#f59ba8', 6); ell(220, -200, 30, 30, '#f59ba8', 6); });
  G(540, 410, K(f, 422, 4), 'CẢ TRONG ĐÁM CƯỚI', '#fff6e6', 62);
  TI(330, 1450, .85, { expr: 'happy', arms: 'hold', f }); NA(750, 1450, .85, { expr: 'happy', arms: 'hold', f });
  ZHEART(540, 760, pop(f, 436) * (1 + .06 * Math.sin(f * .3)));
  confetti(f, 428, 24);
});
// 5. không ai hát hết
V(474, f => {
  ZROOM('#3a2a5e', '#6a4a7e', 1300);
  big('KHÔNG AI', 540, 380, K(f, 474, 2), 170, '#fff6e6', -.03);
  big('HÁT HẾT', 540, 570, K(f, 484, 2), 170, '#ffe45e', .02);
  ZSHEET(540, 930, 1.6, { rot: -.05 });
  const q = prog(f, 496, 520); at(540, 930, 1, () => { box(-180, 40 - 0, 360, 120 * q, 0, '#3a2a5e', 0); });
  ZROW(1330, 5, f, 170, .9, ['#6f9fd8', '#e8848c', '#7ad98a', '#f2c36b'], { sing: true });
});
// 6. năm đoạn
V(542, f => {
  ZROOM('#2a2658', '#4a4486', 1300);
  G(540, 410, K(f, 542, 4), 'BÀI GỐC CÓ 5 ĐOẠN', '#fff6e6', 64);
  const good = i => (i === 0 && f >= 604) || (i === 4 && f >= 622);
  for (let i = 0; i < 5; i++) { const p = pop(f, 550 + i * 5); const hi = f >= 604 && (i === 0 || i === 4); ZSHEET(110 + i * 215, 860 + (hi ? -30 : 0), 1.0 * p, { col: hi ? '#c9f0c0' : '#fff6e6', rot: (i - 2) * .05 }); }
  const e = pop(f, 643); if (e > 0) { ZTAG(540, 560, e, 'XEN ĐIỆP KHÚC', '#ffe45e', 60); for (let i = 0; i < 3; i++) ZNOTE(300 + i * 240, 1000, 1, f, i); }
  ZROW(1360, 3, f, 200, .8, ['#6f9fd8', '#e8848c'], { sing: true });
});
// 7. đoạn thứ hai hay bị bỏ
V(678, f => {
  ZROOM('#2a2658', '#4a4486', 1300);
  G(540, 410, K(f, 678, 4), 'ĐOẠN THỨ HAI', '#fff6e6', 72);
  const gone = prog(f, 694, 716);
  for (let i = 0; i < 5; i++) { if (i === 1) { ZSHEET(110 + i * 215 + gone * 150, 860 - gone * 220, 1.1 + gone * .1, { col: '#ffd1a8', rot: gone * .8 }); } else ZSHEET(110 + i * 215, 860, 1.0, { rot: (i - 2) * .05 }); }
  const x = pop(f, 700); if (x > 0) at(325, 860, x, () => { limb([[-100, -140], [100, 140]], '#d83a3f', 30); limb([[100, -140], [-100, 140]], '#d83a3f', 30); });
  ZTAG(540, 1150, pop(f, 700), 'HAY BỊ BỎ', '#ffd1a8', 70);
  const q = pop(f, 717); if (q > 0) at(540, 1280, q, () => { ZTAG(0, 0, 1, 'VÀ CÓ LÝ DO', '#ffe45e', 62); });
});
// 8. không bảo bạn về nhà
V(756, f => {
  ZNIGHT(f, '#26204f', '#4a4486', 1330);
  G(540, 410, K(f, 756, 4), 'KHÔNG BẢO BẠN VỀ NHÀ', '#fff6e6', 56);
  house(700, 1180, 1.35, true);
  const x = pop(f, 768); if (x > 0) at(700, 960, x, () => { ell(0, 0, 200, 200, null, 0); ctx.beginPath(); ctx.arc(0, 0, 190, 0, TAU); ctx.lineWidth = 30; ctx.strokeStyle = '#d83a3f'; ctx.stroke(); limb([[-134, -134], [134, 134]], '#d83a3f', 30); });
  TI(260, 1360, .85, { expr: 'smug', arms: 'shrug', f });
});
// 9. quầy rượu
V(810, f => {
  ZROOM('#5a2f3a', '#7a4a3a', 1300);
  for (let i = 0; i < 5; i++) { const c = ['#7ad98a', '#ffb347', '#9fd0f5', '#e8848c', '#f3e0ff'][i]; box(150 + i * 170, 700, 70, 150, 12, c, 8); box(168 + i * 170, 650, 34, 56, 6, c, 8); }
  box(60, 640, 960, 24, 8, '#8a5233', 8);
  box(0, 1100, 1080, 70, 16, '#8a5233', 10); box(40, 1160, 1000, 400, 6, '#6d4226', 10);
  G(540, 410, K(f, 810, 4), f < 846 ? 'QUAY LẠI QUẦY' : f < 893 ? 'MỖI NGƯỜI TRẢ' : 'CÙNG NÂNG CHÉN', '#fff6e6', 66);
  const cl = f >= 905 ? prog(f, 905, 925) : 0;
  TI(270, 1100, .85, { expr: f < 893 ? 'smug' : 'happy', arms: 'hold', f }); NA(810, 1100, .85, { expr: f < 893 ? 'smug' : 'happy', arms: 'hold', f });
  ZMUG(270 + 270 * cl + 60, 960 - 40 * Math.sin(cl * Math.PI), 1.1); ZMUG(810 - 270 * cl - 60, 960 - 40 * Math.sin(cl * Math.PI), 1.1);
  if (f >= 846 && f < 893) { const t = (f - 846) / 47; coin(270 + 270 * t, 1000 - 100 * Math.sin(t * Math.PI), 1.0); coin(810 - 270 * t, 1000 - 100 * Math.sin(t * Math.PI), 1.0); }
  if (cl > .9) { ZFIRE(f, 922, 540, 880, '#ffe45e'); }
  const q = pop(f, 921); if (q > 0) ZTAG(540, 560 + 0, q, 'THÂN TÌNH VÌ NGÀY XƯA', '#ffe45e', 54);
});
// 10. đoàn tụ nhưng dùng để tạm biệt
V(974, f => {
  ZHILL(f, '#f7a86a', '#ffe2a8');
  const bye = f >= 1047;
  G(540, 410, K(f, 974, 4), 'TOÀN CHUYỆN ĐOÀN TỤ', '#fff6e6', 58);
  for (let i = 0; i < 6; i++) { const x = 140 + i * 160, y = 1330 + (i % 2) * 70; limb([[x, y], [x, y - 60]], '#3f8a4a', 7); for (let k = 0; k < 5; k++) { const a = k * TAU / 5; ell(x + Math.cos(a) * 18, y - 66 + Math.sin(a) * 18, 12, 12, '#fff6e6', 4); } ell(x, y - 66, 10, 10, '#ffd24a', 0); }
  TI(280, 1330, .85, { expr: 'happy', arms: bye ? 'wave' : 'hold', f }); NA(800, 1330, .85, { expr: bye ? 'sad' : 'happy', arms: bye ? 'wave' : 'hold', f });
  if (!bye) ZHEART(540, 1000, pop(f, 990) * (1 + .06 * Math.sin(f * .3)));
  if (bye) ZTAG(540, 760, pop(f, 1047), 'NÓI LỜI TẠM BIỆT', '#ffd1a8', 66);
});
// 11a. blog Oxford
V(1098, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  at(540, 900, 1.25 * pop(f, 1100), () => { box(-330, -400, 660, 800, 26, '#fff6e6', 12); box(-330, -400, 660, 90, 26, '#3f74b5', 12); for (let i = 0; i < 3; i++) ell(-280 + i * 44, -356, 12, 12, '#fff6e6', 0); words('BLOG', 0, -270, 90, INK); for (let i = 0; i < 8; i++) limb([[-250, -160 + i * 62], [250 - (i % 3) * 60, -160 + i * 62]], '#8a909c', 14); });
  G(540, 410, K(f, 1098, 4), f < 1132 ? 'MỘT BÀI TRÊN BLOG' : 'NHÀ XUẤT BẢN OXFORD', '#fff6e6', 58);
  ZSRC(f, 1098, 1178, ZSRCTXT);
});
// 11b. bài chia tay thật
V(1178, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  G(540, 410, K(f, 1178, 4), 'THỜI CỦA BURNS', '#fff6e6', 72);
  ZSHEET(540, 840, 2.0 * pop(f, 1182), { col: '#f4e2b8', rot: .03 });
  const q = pop(f, 1212); if (q > 0) at(540, 1220, q, () => { ZTAG(0, 0, 1, 'BÀI CHIA TAY ĐÚNG NGHĨA', '#ffd1a8', 52); });
});
// 11c. chúc ngủ ngon
V(1259, f => {
  ZNIGHT(f, '#26204f', '#4a4486', 1330);
  ZMOON(880, 760, 1.0);
  const p = pop(f, 1262); at(540, 880, p, () => { box(-360, -260, 720, 520, 30, '#fff6e6', 12); words('CHÚC', 0, -140, 130, INK); words('NGỦ NGON', 0, 20, 104, '#3f74b5'); });
  G(540, 410, K(f, 1259, 4), 'TÊN BÀI', '#fff6e6', 72);
  const q = pop(f, 1289); if (q > 0) ZTAG(540, 1250, q, 'NIỀM VUI Ở LẠI VỚI CÁC BẠN', '#ffe45e', 50);
});
// 12. bài cuối trong tuyển tập
V(1340, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  box(80, 1000, 920, 60, 14, '#8a5233', 10);
  at(540, 1000, 1.4 * pop(f, 1342), () => { box(-300, -230, 600, 230, 12, '#8a3b34', 10); box(-280, -250, 560, 220, 8, '#fff6e6', 8); limb([[0, -250], [0, -30]], '#c9b08a', 6); words('TUYỂN TẬP', 0, -140, 70, INK); });
  G(540, 410, K(f, 1340, 4), 'BURNS DẶN NHÀ XUẤT BẢN', '#fff6e6', 54);
  ZQUILL(900, 1180 + Math.sin(f * .3) * 8, .8, -.5);
  const q = pop(f, 1391); if (q > 0) at(540, 1250, q, () => { ZTAG(0, 0, 1, 'ĐẶT LÀM BÀI CUỐI', '#ffe45e', 66); });
});
// 13a. kẻ bỏ xứ ra đi
V(1461, f => {
  ZDUSK(f);
  G(540, 410, K(f, 1461, 4), 'NGƯỜI NÓI TRONG BÀI', '#fff6e6', 58);
  const p = prog(f, 1470, 1556); const x = 300 + 380 * p;
  ZPPL(x, 1330 - 60 * p, 1.0 - .35 * p, { col: '#6a5a7e', arms: 'hold', sway: 0 }); at(x - 70 * (1 - .35 * p), 1330 - 60 * p - 250 * (1 - .35 * p), 1, () => { box(-30, -30, 60, 80, 10, '#8a5233', 7); });
  limb([[-300, 1330], [1400, 1270]], '#a07a48', 160);
  const q = pop(f, 1501); if (q > 0) ZTAG(540, 700, q, 'SẮP BỎ XỨ RA ĐI', '#ffe45e', 62);
});
// 13b. bản gán cho người sắp bị xử tử
V(1556, f => {
  ZNIGHT(f, '#1a1a2e', '#3a3a5e', 1330);
  ZMOON(820, 700, 1.0);
  for (let i = 0; i < 5; i++) box(120 + i * 200, 380, 40, 700, 8, '#2f2430', 9); box(80, 380, 920, 40, 8, '#2f2430', 9); box(80, 1060, 920, 40, 8, '#2f2430', 9);
  G(540, 250, K(f, 1556, 4), 'CÓ BẢN KHÁC', '#fff6e6', 66);
  const q = pop(f, 1580); if (q > 0) at(540, 1250, q, () => { ZTAG(0, 0, 1, 'NGƯỜI SẮP BỊ XỬ TỬ', '#ffd1a8', 62); });
  at(540, 1010, 1, () => { box(-26, -26, 52, 80, 8, '#fff6e6', 8); ell(0, -50 + Math.sin(f * .3) * 3, 12, 22, '#ffb347', 5); });
});
// 14. bài của Burns thắng
V(1642, f => {
  ZROOM('#3a2a5e', '#6a4a7e', 1300);
  G(540, 410, K(f, 1642, 4), 'BÀI CỦA BURNS', '#fff6e6', 72);
  at(540, 1260, 1.1 * pop(f, 1646), () => { box(-120, -40, 240, 40, 8, '#8a5233', 9); box(-30, -160, 60, 120, 6, '#ffd24a', 9); poly([[-130, -460], [130, -460], [90, -260], [-90, -260]], '#ffd24a', 10); limb([[-130, -420], [-190, -420], [-110, -320]], '#ffd24a', 12); limb([[130, -420], [190, -420], [110, -320]], '#ffd24a', 12); star(0, -360, 50, '#fff6e6', 6); });
  big('THẮNG', 540, 590, pop(f, 1660), 200, '#ffe45e', -.04);
  confetti(f, 1660, 50);
});
// 15. bài chia tay mà vẫn hẹn gặp lại
V(1713, f => {
  ZHILL(f, '#9fd0f5', '#fff1c9');
  const w = f >= 1743;
  G(540, 410, K(f, 1713, 4), 'BÀI CHIA TAY', '#fff6e6', 72);
  if (w) G(540, 560, K(f, 1743, 4), 'MÀ VẪN HẸN GẶP LẠI', '#c9f0c0', 62);
  TI(220, 1330, .9, { expr: 'happy', arms: 'wave', f }); NA(860, 1330, .9, { expr: 'happy', arms: 'wave', f });
  if (w) ZHEART(540, 1000, pop(f, 1750) * (1 + .06 * Math.sin(f * .3)));
  for (let i = 0; i < 6; i++) ell(350 + i * 76, 1180 + Math.sin(f * .2 + i) * 6, 8, 8, '#fff6e6', 0);
});
// 16. bài cũ làm ông rung động
V(1792, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  G(540, 410, K(f, 1792, 4), 'NÓI VỚI MỘT NGƯỜI BẠN', '#fff6e6', 58);
  TI(260, 1360, .85, { expr: 'smug', arms: 'think', f });
  ZSHEET(700, 900, 1.8 * pop(f, 1800), { col: '#f4e2b8', rot: .05 });
  ZHEART(700, 1230, pop(f, 1845) * (1 + .1 * Math.sin(f * .35)), '#e8484c');
  const q = pop(f, 1841); if (q > 0) at(540, 640, q, () => { ZTAG(0, 0, 1, 'BÀI CŨ RUNG ĐỘNG', '#ffe45e', 58); });
});
// 17. nhưng: gần như chắc chắn ông tự sáng tác
V(1909, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  big('NHƯNG', 540, 390, K(f, 1909, 3), 180, '#d83a3f', -.03);
  ZSHEET(540, 900, 1.9 * pop(f, 1920), { col: '#f4e2b8' });
  const m = prog(f, 1930, 1973); at(380 + 280 * m, 1000 - 120 * Math.sin(m * Math.PI), 1, () => { ell(0, 0, 100, 100, 'rgba(190,230,255,.55)', 14); limb([[70, 70], [170, 170]], '#6d4226', 22); });
  const q = pop(f, 1973); if (q > 0) { at(540, 1280, q, () => { ZTAG(0, 0, 1, 'ÔNG TỰ SÁNG TÁC', '#ffe45e', 66); }); ZQUILL(800, 1100 + Math.sin(f * .3) * 6, 1.0, -.7); }
  ZSRC(f, 1909, 2052, ZSRCTXT);
});
// 18a. ảnh hưởng 1718, Allan Ramsay
V(2052, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  G(540, 410, K(f, 2052, 4), 'CHỊU ẢNH HƯỞNG TỪ BÀI NĂM', '#fff6e6', 52);
  const p = pop(f, 2058); at(540, 860, p, () => { box(-330, -230, 660, 460, 26, '#fff6e6', 12); box(-330, -230, 660, 80, 26, '#c23b3f', 12); words('NĂM', 0, -190, 56, '#fff6e6'); words('1718', 0, 40, 210, INK, 10); });
  const q = pop(f, 2130); if (q > 0) { at(540, 1200, q, () => { ZTAG(0, 0, 1, 'NHÀ THƠ ALLAN RAMSAY', '#ffe45e', 56); }); ZQUILL(840, 1130, .9, -.7); }
});
// 18b. cũng là bài đoàn tụ, người phụ nữ đón người yêu từ chiến trường
V(2168, f => {
  ZHILL(f, '#f7a86a', '#ffe2a8');
  G(540, 410, K(f, 2168, 4), 'CŨNG LÀ BÀI ĐOÀN TỤ', '#fff6e6', 58);
  const p = prog(f, 2198, 2270);
  NA(250, 1330, .9, { expr: p > .9 ? 'happy' : 'smug', arms: p > .9 ? 'up' : 'wave', f });
  P(900 - 450 * easeOut(p), 1330, .85, 'british', { walk: p < 1 ? f * .25 : null, f, expr: 'happy' });
  if (p > .9) ZHEART(560, 900, pop(f, 2262) * (1 + .06 * Math.sin(f * .3)));
  const q = pop(f, 2198); if (q > 0) ZTAG(540, 620, q, 'ĐÓN NGƯỜI YÊU TỪ CHIẾN TRƯỜNG', '#ffe45e', 46);
});
// 19. nên đêm nay
V(2298, f => {
  ZNIGHT(f, '#141a46', '#4a4486', 1330);
  ZFIRE(f, 2330, 250, 760, '#ffe45e'); ZFIRE(f, 2350, 820, 700, '#ff8f6b'); ZFIRE(f, 2380, 540, 800, '#9fd0f5');
  G(540, 410, K(f, 2298, 4), 'NÊN ĐÊM NAY', '#fff6e6', 78);
  ZCLOCK(540, 780, 1.1 * pop(f, 2310), (f - 2298) * .08);
  const e = f >= 2351; ZROW(1330, 6, f, 150, 1.0, ['#6f9fd8', '#e8848c', '#7ad98a', '#f2c36b']);
  if (f >= 2386) ZTAG(540, 1080, pop(f, 2386), 'BẠN CÓ THỂ HIỂU THẾ NÀY', '#ffe45e', 52);
});
// 20. không chỉ tiễn năm cũ
V(2435, f => {
  ZROOM('#3a2a5e', '#6a4a7e', 1300);
  G(540, 410, K(f, 2435, 4), 'KHÔNG CHỈ TIỄN NĂM CŨ', '#fff6e6', 58);
  const d = prog(f, 2450, 2480);
  at(540 + d * 260, 880 + d * 260, 1.4 - d * .2, () => { box(-230, -280, 460, 560, 20, '#fff6e6', 12); box(-230, -280, 460, 100, 20, '#c23b3f', 12); words('NĂM CŨ', 0, -230, 70, '#fff6e6'); for (let i = 0; i < 4; i++) limb([[-150, -80 + i * 70], [150, -80 + i * 70]], '#8a909c', 14); }, d * .5);
  TI(300, 1360, .85, { expr: 'smug', arms: 'wave', f });
});
// 21. hứa sang năm vẫn ngồi chung một bàn
V(2493, f => {
  ZROOM('#5a2f3a', '#7a4a3a', 1300);
  G(540, 410, K(f, 2493, 4), 'HỨA VỚI NHAU', '#fff6e6', 72);
  at(540, 1000, 1, () => { box(-420, -20, 840, 60, 14, '#8a5233', 10); box(-340, 30, 60, 300, 6, '#6d4226', 8); box(280, 30, 60, 300, 6, '#6d4226', 8); });
  TI(300, 1330, .8, { expr: 'happy', arms: 'hold', f }); NA(780, 1330, .8, { expr: 'happy', arms: 'hold', f });
  ZMUG(400, 990, 1.0); ZMUG(680, 990, 1.0);
  const q = pop(f, 2535); if (q > 0) { ZTAG(540, 640, q, 'SANG NĂM', '#ffe45e', 90); ZTAG(540, 790, pop(f, 2552), 'VẪN NGỒI CHUNG MỘT BÀN', '#c9f0c0', 52); }
});
// 22. kết: bạn hẹn gặp lại ai?
V(2596, f => {
  ZNIGHT(f, '#1b1f4d', '#4a4486', 1330);
  big('SANG NĂM', 540, 330, K(f, 2596, 3), 150, '#fff6e6', -.03);
  big('HẸN AI?', 540, 530, K(f, 2606, 3), 190, '#ffe45e', .02);
  TI(380, 1330, .9, { expr: 'smug', arms: 'think', f });
  at(760, 1130, 1, () => { box(-70, -150, 140, 20, 6, '#8a5233', 8); box(-50, -130, 100, 20, 6, '#8a5233', 8); limb([[-50, -110], [-50, 0]], '#8a5233', 18); limb([[50, -110], [50, 0]], '#8a5233', 18); box(-60, -250, 120, 110, 12, '#8a5233', 8); });
  at(900, 840 + Math.sin(f * .15) * 12, pop(f, 2625), () => words('?', 0, 0, 320, '#ffe45e', 24));
  ZHEART(760, 960, pop(f, 2640) * (1 + .06 * Math.sin(f * .3)));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [300, 810, 1098, 1642, 2298]);
