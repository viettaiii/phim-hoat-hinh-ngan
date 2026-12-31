const TOTAL = 3088;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 136); if (l2) ctx.fillText(l2, 44, 190); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZCITY = (f, top = '#2f3560', bot = '#6a5a9c', lit = 1, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * drift) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZCLOUD = (x, y, s, col = '#8f8aa8') => at(x, y, s, () => { for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r, r * .8, col, 8); for (const [dx, dy, r] of [[-110, 20, 70], [-40, -30, 90], [60, -20, 80], [120, 20, 62], [0, 30, 90]]) ell(dx, dy, r - 8, r * .8 - 8, col, 0); });
const ZPAPER = (x, y, s, title, rot = 0, h = 560, col = '#fff6e6') => at(x, y, s, () => { box(-260, -h / 2, 520, h, 22, col, 10); if (title) words(title, 0, -h / 2 + 60, 56, INK); }, rot);
const ZLINES = (x, y, n, f, a) => { for (let i = 0; i < n; i++) limb([[x - 200, y + i * 56], [x - 200 + (i % 3 === 2 ? 240 : 400) * prog(f, a + i * 4, a + 14 + i * 4), y + i * 56]], '#8a909c', 14); };
const ZSTAMP = (x, y, s, t, f, a, col = '#c23b3f') => { const p = pop(f, a, 8); if (p > 0) at(x, y, s * p, () => { ctx.font = '900 70px Arial'; const w = ctx.measureText(t).width + 70; box(-w / 2, -66, w, 132, 20, 'rgba(255,246,230,.92)', 14); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.strokeRect(-w / 2 + 14, -52, w - 28, 104); words(t, 0, 4, 70, col); }, -.1); };
const ZSUN = (x, y, s, f) => at(x, y, s, () => { for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + f * .01; limb([[Math.cos(a) * 90, Math.sin(a) * 90], [Math.cos(a) * 130, Math.sin(a) * 130]], '#ffd24a', 10); } ell(0, 0, 70, 70, '#ffe45e', 9); });
const ZGLOBE = (x, y, s, f) => at(x, y, s, () => { ell(0, 0, 300, 300, '#6fb0d8', 12); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 292, 0, TAU); ctx.clip(); for (let k = 0; k < 6; k++) { const px = ((k * 190 + f * 2.2) % 1140) - 520; ell(px, -120 + (k % 3) * 120, 100 + (k % 2) * 40, 60 + (k % 3) * 20, '#7cc47a', 6); } ctx.restore(); ell(-110, -110, 50, 36, 'rgba(255,255,255,.35)', 0, -.6); });
const ZCOIN = (x, y, s) => at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); });

// ---------- đồ nghề riêng của video 130 (tiền tố Z) ----------
const ZSKIN = '#f1c9a5';
// thẻ tên "TÊN TÔI LÀ / VALENTINE"
const ZTAG = (x, y, s, t = 'VALENTINE', w = 620, rot = 0, col = '#fff6e6') => { if (s > 0) at(x, y, s, () => { box(-w / 2, -90, w, 180, 24, col, 10); box(-w / 2, -90, w, 62, 24, '#c23b3f', 10); box(-w / 2, -50, w, 22, 0, '#c23b3f', 0); words('TÊN TÔI LÀ', 0, -58, 50, '#fff6e6'); words(t, 0, 32, 78, INK); ell(0, -104, 12, 12, '#8a909c', 6); }, rot); };
const ZHEART = (x, y, s, col = '#e8484c', rot = 0) => at(x, y, s, () => { ell(-34, -22, 40, 40, col, 8); ell(34, -22, 40, 40, col, 8); poly([[-70, -6], [0, 80], [70, -6]], col, 8); ell(-34, -22, 34, 34, col, 0); ell(34, -22, 34, 34, col, 0); }, rot);
const ZHALO = (x, y, s = 1) => at(x, y, s, () => { ctx.beginPath(); ctx.ellipse(0, 0, 76, 20, 0, 0, TAU); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#ffd24a'; ctx.stroke(); });
// nhân vật bán thân kiểu áo choàng; gốc ở chân, cao khoảng 520
const ZMAN = (x, y, s, kind = 'priest', f = 0, o = {}) => at(x, y + Math.sin(f * .12) * 3, s, () => {
  const C = { priest: ['#5a6a8a', '#d9e3f0'], bishop: ['#8a3a4a', '#ffd24a'], emperor: ['#7d4a9c', '#ffd24a'], soldier: ['#6a7a5a', '#c9d4de'], unknown: ['#2f3548', '#2f3548'], girl: ['#c06a8a', '#fff6e6'] }[kind];
  const sil = kind === 'unknown';
  poly([[-120, 0], [-84, -300], [84, -300], [120, 0]], C[0], 10);
  if (!sil) { poly([[-30, -300], [0, -240], [30, -300]], C[1], 6); if (kind === 'priest') { limb([[0, -230], [0, -130]], '#ffd24a', 14); limb([[-36, -190], [36, -190]], '#ffd24a', 14); } if (kind === 'bishop') limb([[-70, -290], [70, -290]], C[1], 16); }
  const ay = o.up ? -330 : -140;
  limb([[-84, -280], [-120, -200], [-100, ay + (o.up ? 0 : 0)]], C[0], 30); limb([[84, -280], [120, -200], [100, ay]], C[0], 30);
  if (!sil) { ell(-100, ay, 22, 22, ZSKIN, 6); ell(100, ay, 22, 22, ZSKIN, 6); }
  ell(0, -360, 62, 68, sil ? '#2f3548' : ZSKIN, 10);
  if (!sil) {
    if (kind === 'priest') { ell(0, -400, 62, 30, '#8a6a4a', 8); }
    if (kind === 'bishop') { poly([[-62, -410], [0, -540], [62, -410]], '#ffd24a', 9); ell(0, -330, 44, 40, '#e8e3da', 7); ell(0, -352, 52, 46, ZSKIN, 0); }
    if (kind === 'emperor') { poly([[-56, -410], [-56, -480], [-28, -440], [0, -490], [28, -440], [56, -480], [56, -410]], '#ffd24a', 9); ell(0, -330, 40, 34, '#6a4a3a', 7); ell(0, -352, 52, 46, ZSKIN, 0); }
    if (kind === 'soldier') { ell(0, -400, 66, 50, '#8a909c', 9); box(-70, -402, 140, 18, 8, '#8a909c', 8); }
    if (kind === 'girl') { ell(0, -400, 66, 40, '#4a2f2a', 8); ell(-60, -330, 20, 50, '#4a2f2a', 7); ell(60, -330, 20, 50, '#4a2f2a', 7); }
    ell(-22, -362, 6, 8, INK, 0); ell(22, -362, 6, 8, INK, 0);
    limb([[-14, -330], [0, o.sad ? -334 : -322], [14, -330]], INK, 5);
  } else { words('?', 0, -355, 100, '#ffe45e', 14); }
  if (o.halo) ZHALO(0, kind === 'bishop' ? -560 : -458);
}, 0);
// khung cửa sổ có song (nhà giam, không bạo lực)
const ZBARS = (x, y, s, f = 0) => at(x, y, s, () => { box(-230, -300, 460, 600, 20, '#3a3f55', 12); box(-190, -260, 380, 520, 10, '#9fb8d8', 8); for (let i = -2; i <= 2; i++) box(i * 70 - 9, -260, 18, 520, 6, '#4a5560', 7); ell(80, -150, 36, 36, '#fff6e6', 0); });
// lịch tháng Hai, ngày nhấn (14 hoặc 15)
const ZCAL2 = (x, y, s, hit = 14, f = 0, hitCol = '#e8484c') => at(x, y, s, () => {
  box(-290, -330, 580, 640, 26, '#fff6e6', 11); box(-290, -330, 580, 110, 26, '#c23b3f', 11); words('THÁNG HAI', 0, -272, 70, '#fff6e6');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) box(-262 + c * 76, -190 + r * 100, 62, 76, 12, '#ece0cc', 5);
  const cx = -262 + 31 + ((hit - 1) % 7) * 76, cy = -190 + 38 + Math.floor((hit - 1) / 7) * 100;
  const k = 1 + .06 * Math.sin(f * .3); ell(cx, cy, 52 * k, 52 * k, hitCol, 10); words(String(hit), cx, cy + 3, 56, '#fff6e6');
}, 0);
// lớp học: bảng đen
const ZBOARD = (x, y, s) => at(x, y, s, () => { box(-340, -170, 680, 340, 16, '#3a5a4a', 14); box(-340, 150, 680, 24, 8, '#a8663c', 8); words('LỚP HỌC', 0, -10, 70, '#e8e3da'); });
const ZKID = (x, y, s, f, turn) => at(x, y, s, () => {
  ell(0, -20, 80, 90, ZSKIN, 9); ell(0, -80, 84, 50, '#4a2f2a', 8); const dx = turn ? 0 : -12; ell(-26 + dx, -10, 7, 9, INK, 0); ell(26 + dx, -10, 7, 9, INK, 0); limb([[-16 + dx, 28], [0 + dx, 36], [16 + dx, 28]], INK, 5);
  box(-90, 84, 180, 110, 30, '#6a8ab0', 9); box(-120, 190, 240, 36, 12, '#a8663c', 9);
});
// nhà thờ
const ZCHURCH = (x, y, s) => at(x, y, s, () => { box(-200, -260, 400, 260, 8, '#e8e0d0', 11); poly([[-230, -260], [0, -440], [230, -260]], '#a8663c', 11); box(-50, -120, 100, 120, 40, '#6d4226', 9); limb([[0, -540], [0, -430]], '#ffd24a', 16); limb([[-34, -500], [34, -500]], '#ffd24a', 16); ell(-130, -150, 24, 34, '#9fb8d8', 7); ell(130, -150, 24, 34, '#9fb8d8', 7); });
const ZCANDLE = (x, y, s, f, on = 1) => at(x, y, s, () => { box(-24, -120, 48, 120, 8, '#fff6e6', 9); if (on) { const k = 1 + .1 * Math.sin(f * .5); ell(0, -158, 18 * k, 32 * k, '#ffb020', 7); ell(0, -152, 8, 16, '#ffe45e', 0); } else { limb([[0, -128], [8, -170], [-6, -214]], '#8a909c', 8); } });
const ZRING = (x, y, s, rot = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, 0, 44, 0, TAU); ctx.lineWidth = 24; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#ffd24a'; ctx.stroke(); poly([[-14, -48], [0, -76], [14, -48]], '#9fd0f5', 6); }, rot);
const ZBALL = (x, y, s, fn) => { if (s > 0) at(x, y, s, fn); };
// chữ viết trên thư
const ZQUILL = (x, y, s, rot = -.5) => at(x, y, s, () => { limb([[0, 0], [160, -200]], '#e8e3da', 18); poly([[-8, 6], [-24, 40], [10, 10]], '#3b1f3f', 4); }, rot);
const ZBOX = (x, y, s, t, col, tcol = INK, w = 440, h = 160, size = 56) => { if (s > 0) at(x, y, s, () => { box(-w / 2, -h / 2, w, h, 24, col, 10); words(t, 0, 4, size, tcol); }); };
const ZFLOWER = (x, y, s) => at(x, y, s, () => { limb([[0, 0], [0, 110]], '#3f8a52', 12); for (let i = 0; i < 5; i++) { const a = i * TAU / 5; ell(Math.cos(a) * 28, Math.sin(a) * 28, 22, 22, '#e8484c', 6); } ell(0, 0, 16, 16, '#ffd24a', 5); });
const ZCHOC = (x, y, s) => at(x, y, s, () => { box(-80, -50, 160, 100, 14, '#6d4226', 9); box(-80, -50, 160, 26, 12, '#e8484c', 7); for (let i = -1; i <= 1; i++) ell(i * 40, 20, 14, 14, '#8a5a36', 4); });
const ZLETTER = (x, y, s, lines, rot = 0, f = 0, a = 0) => at(x, y, s, () => { box(-260, -240, 520, 480, 18, '#fff6e6', 11); for (let i = 0; i < 4; i++) limb([[-200, -170 + i * 52], [-200 + 400 * prog(f, a + i * 8, a + 22 + i * 8) * (i === 3 ? .6 : 1), -170 + i * 52]], '#8a909c', 10); if (lines) words(lines, 0, 150, 52, '#3f74b5'); }, rot);
const ZVENN = (x, y, s, f) => at(x, y, s, () => { ctx.globalAlpha = .75; ell(-95, 0, 170, 170, '#9fb8d8', 10); ell(95, 0, 170, 170, '#f4a6b8', 10); ctx.globalAlpha = 1; words('LUPERCALIA', 100, -190, 50, INK); words('14/2', -150, 0, 70, INK); });

// ---------- cảnh ----------
// 1. móc: một chức danh, ba ứng viên
V(0, f => {
  ZROOM('#6b5a8a', '#3d3354', 1300);
  const s = 1 + .03 * Math.sin(f * .3);
  big('MỘT TÊN,', 540, 250, s, 150, '#fff6e6', -.03);
  big('BA ÔNG', 540, 420, s, 160, '#ffe45e', .02);
  [[0, 700], [16, 900], [32, 1100]].forEach(([a, y], i) => ZTAG(690, y, pop(f, a), 'VALENTINE', 560, (i - 1) * .04));
  TI(170, 1330, .8, { expr: 'shock', arms: 'think', f });
});
// 2. không ai chắc ông nào trúng
V(93, f => {
  ZROOM('#3d3354', '#2a2440', 1300);
  const p = pop(f, 96);
  [200, 540, 880].forEach((x, i) => { ZMAN(x, 1100, .85 * pop(f, 96 + i * 10), 'unknown', f + i * 5); });
  G(540, 300, K(f, 96, 4), 'AI TRÚNG?', '#ffe45e', 110);
  at(540, 470, 1, () => { ctx.globalAlpha = .9; });
  const t = pop(f, 130); if (t > 0) at(540, 1230, t, () => { ell(0, 0, 160, 60, '#ffd24a', 10); words('GHẾ THÁNH', 0, 4, 52, INK); });
});
// 3. đó là chuyện thánh Valentine
V(163, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZHEART(540, 760, 3.2 + .1 * Math.sin(f * .2), '#e8484c');
  ZHALO(540, 440, 1.5);
  G(540, 300, K(f, 168, 4), 'THÁNH VALENTINE', '#fff6e6', 78);
  NA(930, 1330, .85, { expr: 'smug', arms: 'point', f });
  TI(150, 1330, .85, { expr: 'happy', arms: 'hold', f });
});
// 4. History.com: ít nhất ba vị thánh
V(221, f => {
  ZROOM('#dde8f0', '#a7b8c8', 1300);
  ZCHURCH(540, 1300, 1.2);
  [270, 540, 810].forEach((x, i) => { const p = pop(f, 280 + i * 18); if (p > 0) ZMAN(x, 1050, .55 * p, 'priest', f, { halo: 1 }); });
  G(540, 330, K(f, 224, 4), 'ÍT NHẤT BA VỊ THÁNH', '#fff6e6', 62);
  ZSRC(f, 221, 401, 'History.com');
});
// 5. Valentine hoặc Valentinus
V(357, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  ZTAG(540, 640, pop(f, 360), 'VALENTINE', 760);
  const o = pop(f, 372); if (o > 0) big('HOẶC', 540, 840, o, 80, '#c23b3f');
  ZTAG(540, 1040, pop(f, 380), 'VALENTINUS', 760, .03);
  TI(180, 1330, .8, { expr: 'flat', arms: 'think', f });
});
// 6. chết vì đức tin ở thế kỷ ba
V(401, f => {
  ZROOM('#46506a', '#2f3548', 1300);
  for (const x of [150, 930]) { box(x - 55, 560, 110, 740, 10, '#d9d2c2', 10); box(x - 80, 520, 160, 50, 10, '#c9c1ae', 9); }
  ZCANDLE(540, 1120, 2.2, f);
  const p = pop(f, 410); if (p > 0) at(540, 520, p, () => { box(-330, -90, 660, 180, 30, '#fff6e6', 11); words('THẾ KỶ 3', 0, 6, 100, '#c23b3f'); });
  G(540, 760, K(f, 440, 4), 'VÌ ĐỨC TIN', '#ffe45e', 70);
});
// 7. hai trong ba ông là một người
V(479, f => {
  ZROOM('#6b5a8a', '#3d3354', 1300);
  const m = prog(f, 510, 545);
  ZTAG(lerp(240, 400, m), 760, pop(f, 482), 'ÔNG A', 400, -.03);
  ZTAG(lerp(840, 680, m), 760, pop(f, 490), 'ÔNG B', 400, .03);
  ZTAG(540, 1040, pop(f, 498), 'ÔNG C', 400);
  const e = pop(f, 520); if (e > 0) big('=', 540, 760, e, 150, '#ffe45e');
  G(540, 340, K(f, 482, 4), 'CÙNG MỘT NGƯỜI?', '#ffe45e', 76);
  TI(180, 1330, .75, { expr: 'shock', arms: 'think', f });
});
// 8. lớp học ba bạn tên Minh
V(556, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZBOARD(540, 440, 1.0);
  [200, 540, 880].forEach((x, i) => { ZKID(x, 920, .9, f, f > 638 + i * 3); const tg = pop(f, 566 + i * 10); if (tg > 0) ZBALL(x, 1170, tg, () => { box(-110, -40, 220, 80, 16, '#fff6e6', 8); words('MINH', 0, 3, 54, INK); }); });
  NA(990, 1330, .7, { expr: 'smug', arms: 'point', f });
  const b = pop(f, 606); if (b > 0 && f < 700) at(760, 1060, b, () => { box(-150, -70, 300, 130, 40, '#fff6e6', 10); poly([[-70, 50], [-90, 100], [-30, 56]], '#fff6e6', 8); words('"MINH!"', 0, -2, 70, INK); });
});
// 9. ông thứ nhất: linh mục ở Rome
V(682, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  for (let i = 0; i < 4; i++) { box(60 + i * 270, 560, 230, 560, 100, '#e0d4c2', 9); box(60 + i * 270, 880, 230, 440, 0, '#e0d4c2', 0); }
  ZMAN(540, 1330, 1.25, 'priest', f, { halo: 1 });
  ZTAG(540, 330, pop(f, 686), 'ÔNG THỨ 1', 700);
  const r = pop(f, 700); if (r > 0) G(540, 540, r, 'LINH MỤC Ở ROME', '#ffe45e', 62);
});
// 10. hoàng đế cấm thanh niên kết hôn
V(745, f => {
  ZROOM('#5a3a6a', '#3a2440', 1300);
  ZMAN(260, 1330, 1.15, 'emperor', f);
  const s = pop(f, 755); if (s > 0) at(720, 820, s, () => { box(-290, -230, 580, 460, 28, '#fff6e6', 12); words('CẤM', 0, -140, 110, '#c23b3f'); words('KẾT HÔN', 0, 10, 100, INK); ZRING(-80, 160, .9); ZRING(80, 160, .9); const x = prog(f, 790, 800); limb([[-150, 100], [-150 + 300 * x, 220]], '#e8484c', 22); limb([[150, 100], [150 - 300 * x, 220]], '#e8484c', 22); });
  G(540, 300, K(f, 748, 4), 'HOÀNG ĐẾ CLAUDIUS II', '#ffd24a', 56);
});
// 11. lính độc thân đánh trận tốt hơn
V(850, f => {
  ZROOM('#6a7a5a', '#4a5a3a', 1300);
  ZMAN(270, 1330, 1.1, 'soldier', f, { up: 1 });
  ZMAN(810, 1330, 1.1, 'soldier', f + 9);
  const p = pop(f, 856); if (p > 0) G(540, 330, p, 'LÍNH ĐỘC THÂN', '#fff6e6', 80);
  const q = pop(f, 880); if (q > 0) at(540, 800, q, () => { box(-260, -110, 520, 220, 30, '#ffe45e', 11); words('ĐÁNH TRẬN', 0, -36, 78, INK); words('TỐT HƠN?', 0, 50, 78, '#c23b3f'); });
});
// 12. linh mục thấy lệnh bất công
V(921, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  ZMAN(300, 1330, 1.15, 'priest', f, { halo: 1, sad: 1 });
  const s = pop(f, 930); at(760, 840, s, () => { box(-280, -230, 560, 460, 28, '#fff6e6', 12); words('CẤM', 0, -140, 100, '#c23b3f'); words('KẾT HÔN', 0, 0, 90, INK); limb([[-200, 120], [200, 120]], '#e8484c', 16); });
  G(540, 330, K(f, 940, 4), 'BẤT CÔNG!', '#fde3e3', 110);
  const sw = (f > 945 && f < 980) ? Math.sin(f * 1.2) * 6 : 0; if (sw) at(300 + sw, 380, 1, () => { });
});
// 13. lén cưới cho các cặp đôi
V(991, f => {
  ZROOM('#46506a', '#2f3548', 1300);
  ZCHURCH(540, 960, .8);
  box(120, 560, 840, 700, 0, 'rgba(20,16,40,.55)', 0);
  ZMAN(300, 1330, 1.0, 'priest', f, { halo: 1 });
  ZRING(660, 1050, 1.8 * pop(f, 1005), .3); ZRING(790, 1090, 1.5 * pop(f, 1015), -.3);
  ZCANDLE(900, 1330, 1.3, f);
  const l = pop(f, 996); if (l > 0) G(540, 330, l, 'LÉN CƯỚI', '#ffe45e', 110);
  const h = pop(f, 1020); if (h > 0) ZHEART(720, 780, 1.6 * h, '#e8484c');
});
// 14. bị phát hiện (không cảnh bạo lực)
V(1057, f => {
  ZROOM('#46506a', '#2f3548', 1300);
  box(300, 420, 480, 880, 14, '#6d4226', 12); box(340, 470, 400, 780, 8, '#8a5a36', 8); ell(700, 880, 18, 18, '#ffd24a', 5);
  const s = pop(f, 1060); if (s > 0) at(540, 740, s, () => { words('!', 0, 0, 380, '#e8484c', 40); });
  ZMAN(180, 1330, .9, 'soldier', f);
  ZMAN(900, 1330, .9, 'soldier', f + 7);
  G(540, 300, K(f, 1058, 4), 'BỊ PHÁT HIỆN', '#fde3e3', 90);
  if (f > 1088) { ctx.fillStyle = `rgba(20,10,40,${.75 * prog(f, 1088, 1106)})`; ctx.fillRect(-300, -300, 1700, 2600); ZCANDLE(540, 1000, 2.2, f, f < 1100 ? 1 : 0); }
});
// 15. ông thứ hai: giám mục ở Interamna
V(1127, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZMAN(300, 1330, 1.15, 'bishop', f, { halo: 1 });
  ZTAG(560, 330, pop(f, 1131), 'ÔNG THỨ 2', 700);
  const g = pop(f, 1163); if (g > 0) G(740, 560, g, 'GIÁM MỤC', '#ffe45e', 70);
  const t = pop(f, 1205); if (t > 0) at(760, 960, t, () => { box(-260, -200, 520, 400, 26, '#fff6e6', 11); ell(0, -40, 90, 90, '#e8484c', 10); poly([[-50, 20], [0, 150], [50, 20]], '#e8484c', 10); ell(0, -40, 36, 36, '#fff6e6', 0); words('TERNI, Ý', 0, 160, 54, INK); });
});
// 16. theo bài, cũng chết dưới thời Claudius II
V(1254, f => {
  ZROOM('#5a3a6a', '#3a2440', 1300);
  ZMAN(200, 1330, 1.0, 'bishop', f, { halo: 1 });
  ZMAN(820, 1330, 1.1, 'emperor', f);
  const s = pop(f, 1330); if (s > 0) at(540, 600, s, () => { box(-270, -130, 540, 260, 26, '#fff6e6', 11); words('CÙNG THỜI', 0, -50, 66, INK); words('CLAUDIUS II', 0, 40, 74, '#c23b3f'); });
  G(540, 330, K(f, 1330, 4), 'VÌ ĐỨC TIN', '#ffe45e', 80);
  ZSRC(f, 1254, 1388, 'History.com');
});
// 17. truyền thuyết nữa, không rõ ông nào
V(1388, f => {
  ZROOM('#3d3354', '#2a2440', 1300);
  ZMAN(540, 1300, 1.3, 'unknown', f);
  ZCLOUD(200, 800, 1.0, '#6a6590'); ZCLOUD(880, 900, 1.1, '#6a6590');
  G(540, 330, K(f, 1392, 4), 'MỘT TRUYỀN THUYẾT NỮA', '#fff6e6', 58);
  const q = pop(f, 1430); if (q > 0) at(540, 520, q, () => { box(-290, -70, 580, 140, 30, '#ffe45e', 11); words('ÔNG NÀO ĐÂY?', 0, 4, 76, INK); });
});
// 18. bị giam, cô gái đến thăm
V(1479, f => {
  ZROOM('#46506a', '#2f3548', 1300);
  ZBARS(300, 780, 1.4, f);
  ZMAN(300, 1300, .75, 'unknown', f);
  const p = pop(f, 1508); if (p > 0) ZMAN(820, 1330, 1.0, 'girl', f, {});
  G(540, 300, K(f, 1481, 4), 'BỊ GIAM TRONG TÙ', '#fff6e6', 66);
  const q = pop(f, 1565); if (q > 0) at(780, 1000, q, () => { box(-290, -90, 580, 180, 26, '#fff6e6', 11); words('CON GÁI', 0, -26, 64, INK); words('NGƯỜI CAI NGỤC?', 0, 40, 56, '#c23b3f'); });
});
// 19. trước khi chết, viết thư
V(1625, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZLETTER(540, 840, 1.45, null, 0, f, 1630);
  ZQUILL(780 + Math.sin(f * .3) * 20, 1010, 1.2, -.5);
  ZCANDLE(180, 1330, 1.5, f);
  const p = pop(f, 1699); if (p > 0) at(540, 1090, p, () => { words('Từ Valentine của bạn', 0, 0, 56, '#3f74b5', 8); });
  G(540, 330, K(f, 1628, 4), 'MỘT BỨC THƯ', '#ffe45e', 90);
});
// 20. một cách ký còn dùng đến giờ
V(1759, f => {
  ZROOM('#ffe6b8', '#d9b57a', 1300);
  at(540, 860, 1.2 + .02 * Math.sin(f * .1), () => { box(-250, -330, 500, 660, 24, '#fff6e6', 12); ZHEART(0, -130, 1.3, '#e8484c'); words('Từ Valentine', 0, 130, 52, '#3f74b5', 8); words('của bạn', 0, 190, 52, '#3f74b5', 8); });
  NA(870, 1330, .85, { expr: 'happy', arms: 'up', f });
  TI(190, 1330, .85, { expr: 'smug', arms: 'hold', f });
  G(540, 300, K(f, 1762, 4), 'VẪN DÙNG ĐẾN GIỜ', '#fff6e6', 66);
  for (let i = 0; i < 3; i++) ZHEART(160 + i * 380, 600 + Math.sin(f * .1 + i) * 20, .5, '#f4a6b8');
});
// 21. History.com nói thẳng: còn mờ
V(1826, f => {
  ZROOM('#6a7080', '#4a5060', 1300);
  [220, 540, 860].forEach((x, i) => ZMAN(x, 1250, .8, 'unknown', f + i * 7));
  ctx.fillStyle = 'rgba(220,226,236,.35)'; ctx.fillRect(-300, 640, 1700, 520);
  for (let i = 0; i < 4; i++) ZCLOUD(((i * 330 + f * .8) % 1500) - 200, 880 + (i % 2) * 120, 1.2, 'rgba(230,236,246,.8)');
  big('CÒN MỜ', 540, 380, 1 + .02 * Math.sin(f * .3), 160, '#fff6e6', -.02);
  const s = pop(f, 1919); if (s > 0) G(540, 560, s, 'SỰ THẬT KHÓ THẤY', '#ffe45e', 62);
  ZSRC(f, 1826, 1978, 'History.com');
});
// 22. điều chung: nhân hậu, dũng cảm, lãng mạn
V(1978, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZMAN(540, 1330, 1.0, 'priest', f, { halo: 1 });
  G(540, 300, K(f, 1980, 4), 'ĐIỀU CHUNG', '#c23b3f', 100);
  [[2008, 230, 700, 'NHÂN HẬU', '#c9f0c0'], [2031, 850, 800, 'DŨNG CẢM', '#cfeaff'], [2068, 300, 1000, 'LÃNG MẠN', '#fde3e3']].forEach(([a, x, y, t, c]) => ZBOX(x, y, pop(f, a), t, c, INK, 400, 130, 58));
  const h = pop(f, 2072); if (h > 0) ZHEART(880, 1030, 1.1 * h);
});
// 23. vì sao 14/2?
V(2116, f => {
  ZROOM('#dde8f0', '#a7b8c8', 1300);
  ZCAL2(540, 860, 1.2, 14, f);
  G(540, 300, K(f, 2118, 4), 'VÌ SAO NGÀY NÀY?', '#fff6e6', 76);
  for (let i = 0; i < 3; i++) { const q = pop(f, 2140 + i * 8); if (q > 0) at(180 + i * 360, 1260 - (i % 2) * 40, q, () => words('?', 0, 0, 150, '#ffe45e', 18)); }
  TI(900, 1330, .6, { expr: 'think', arms: 'think', f });
});
// 24. giả thuyết 1: ngày mất hoặc ngày chôn, khoảng 270
V(2188, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const s = pop(f, 2190); at(540, 760, s, () => { box(-400, -330, 800, 660, 30, '#fff6e6', 12); words('GIẢ THUYẾT 1', 0, -250, 70, '#3f74b5'); words('NGÀY MẤT', 0, -110, 80, INK); words('HOẶC NGÀY CHÔN', 0, -10, 70, INK); });
  ZCAL2(540, 1060, .55, 14, f);
  const y = pop(f, 2275); if (y > 0) at(540, 1180, y, () => { box(-290, -70, 580, 140, 28, '#ffe45e', 11); words('KHOẢNG NĂM 270', 0, 4, 62, INK); });
});
// 25. giả thuyết 2: thay lễ Lupercalia 15/2
V(2328, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  const s = pop(f, 2330); at(540, 720, s, () => { box(-420, -300, 840, 600, 30, '#fff6e6', 12); words('GIẢ THUYẾT 2', 0, -220, 70, '#c23b3f'); words('GIÁO HỘI MUỐN', 0, -90, 66, INK); words('THAY LỄ LUPERCALIA', 0, 10, 60, INK); });
  ZCAL2(250, 1130, .5, 14, f); ZCAL2(830, 1130, .5, 15, f, '#3f74b5');
  const a = prog(f, 2360, 2400); limb([[420, 1130], [420 + 100 * a, 1130]], '#e8484c', 22); poly([[540 + 40 * a, 1090], [540 + 40 * a, 1170], [610 + 40 * a, 1130]], '#e8484c', 8);
  const l = pop(f, 2438); if (l > 0) at(540, 1330, l * 0.001 + 1e-6, () => { });
});
// 26. học giả nghi ngờ
V(2494, f => {
  ZROOM('#dde8f0', '#a7b8c8', 1300);
  NA(260, 1330, .95, { expr: 'smug', arms: 'think', f });
  const s = pop(f, 2500); at(700, 800, s, () => { box(-290, -230, 580, 460, 28, '#fff6e6', 12); words('THAY LỄ?', 0, -110, 90, INK); const x = prog(f, 2545, 2565); limb([[-220, 20], [-220 + 440 * x, 160]], '#e8484c', 24); limb([[220, 20], [220 - 440 * x, 160]], '#e8484c', 24); });
  G(540, 330, K(f, 2496, 4), 'HỌC GIẢ NGHI NGỜ', '#ffe45e', 84);
  const q = pop(f, 2560); if (q > 0) at(860, 560, q, () => words('?', 0, 0, 200, '#ffe45e', 24));
  ZSRC(f, 2494, 2651, 'History.com');
});
// 27. hai lễ ít điểm giống nhau
V(2586, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  const k = pop(f, 2590); if (k > 0) at(540, 840, k, () => { ZVENN(0, 0, 1, f); });
  G(540, 330, K(f, 2588, 4), 'ÍT ĐIỂM GIỐNG', '#fde3e3', 90);
  ZSRC(f, 2586, 2651, 'History.com');
  TI(180, 1330, .7, { expr: 'flat', arms: 'shrug', f });
});
// 28. nên mình không khẳng định
V(2651, f => {
  ZROOM('#46506a', '#2f3548', 1300);
  TI(540, 1330, 1.05, { expr: 'flat', arms: 'shrug', f });
  G(540, 300, K(f, 2654, 4), 'KHÔNG KHẲNG ĐỊNH', '#fff6e6', 90);
  for (let i = 0; i < 3; i++) { const q = pop(f, 2670 + i * 6); if (q > 0) at(200 + i * 340, 640 + (i % 2) * 120, q, () => words('?', 0, 0, 170, '#ffe45e', 20)); }
});
// 29. trung cổ: được yêu mến nhất ở Anh và Pháp
V(2700, f => {
  ZCITY(f, '#4a6a8a', '#8fa6bd', .4, .2);
  ZCHURCH(540, 1300, 1.3);
  ZMAN(540, 1060, .6, 'priest', f, { halo: 1 });
  G(540, 300, K(f, 2702, 4), 'THỜI TRUNG CỔ', '#fff6e6', 84);
  const a = pop(f, 2773); if (a > 0) { ZHEART(250, 700, 1.3 * a); G(250, 880, a, 'ANH', '#cfeaff', 70); }
  const b = pop(f, 2800); if (b > 0) { ZHEART(830, 700, 1.3 * b); G(830, 880, b, 'PHÁP', '#fde3e3', 70); }
});
// 30. cả thế giới tặng hoa và sô cô la
V(2840, f => {
  ZROOM('#ffe6b8', '#d9b57a', 1300);
  ZGLOBE(540, 800, 1.0 + .02 * Math.sin(f * .1), f);
  for (let i = 0; i < 5; i++) ZFLOWER(150 + i * 195, 1130 + Math.sin(f * .12 + i) * 16, .9 * pop(f, 2850 + i * 6));
  ZCHOC(240, 1260, 1.3 * pop(f, 2880)); ZCHOC(840, 1260, 1.3 * pop(f, 2888));
  G(540, 300, K(f, 2842, 4), 'CẢ THẾ GIỚI', '#fff6e6', 100);
  if (f > 2906) { const q = pop(f, 2910); at(540, 800, q, () => { ctx.globalAlpha = .9; words('?', 0, 0, 420, '#ffe45e', 50); ctx.globalAlpha = 1; }); }
});
// 31. kết: bạn chọn ông nào?
V(2990, f => {
  ZROOM('#6b5a8a', '#3d3354', 1300);
  const s = 1 + .03 * Math.sin(f * .3);
  big('BẠN CHỌN', 540, 250, s, 130, '#fff6e6', -.02); big('ÔNG NÀO?', 540, 410, s, 150, '#ffe45e', .02);
  [[200, 'priest'], [540, 'bishop'], [880, 'unknown']].forEach(([x, k], i) => { const p = pop(f, 3000 + i * 12); if (p > 0) { ZMAN(x, 1130, .72 * p, k, f, { halo: 1 }); ZTAG(x, 1230, p * .5, ['ÔNG 1', 'ÔNG 2', 'ÔNG 3'][i], 480); } });
  TI(960, 1330, .5, { expr: 'smug', arms: 'point', f });
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [93, 163, 556, 1057, 1388, 1826, 2116, 2990]);
