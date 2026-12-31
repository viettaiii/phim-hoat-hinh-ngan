const TOTAL = 3169;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 76, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 133 : 134); if (l2) ctx.fillText(l2, 44, 195); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZNIGHT = (f, top = '#262a5c', bot = '#5a4c8c', fy = 1300) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 14; i++) star((i * 197) % 1080, 120 + (i * 131) % 700, 14 * (1 + .3 * Math.sin(f * .1 + i)), '#fff1a6', 4); box(-300, fy, 1700, 900, 0, '#4a4478', 8); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZSPARK = (x, y, s, f, i) => at(x, y, s, () => ZSTAR(0, 0, 26, f, i));
const ZCOIN = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); }, rot);
const ZCROWN = (x, y, s, rot = 0, col = '#ffd24a') => at(x, y, s, () => { poly([[-70, 30], [-80, -50], [-38, -10], [0, -70], [38, -10], [80, -50], [70, 30]], col, 8); ell(0, -10, 10, 10, '#c23b3f', 3); ell(-40, 2, 8, 8, '#4c9a52', 3); ell(40, 2, 8, 8, '#3f74b5', 3); }, rot);
const ZCAKE = (x, y, s, rot = 0, n = 8) => at(x, y, s, () => { box(-250, 0, 500, 46, 20, '#b9763a', 9); ell(0, 0, 250, 82, '#e0a24f', 10); for (let i = 0; i < n; i++) { const a = i * TAU / n + .2; limb([[Math.cos(a) * 40, Math.sin(a) * 14], [Math.cos(a) * 210, Math.sin(a) * 68]], '#b9763a', 7); } ell(0, 0, 36, 14, '#f4cd7a', 6); }, rot);
const ZLAYERS = (x, y, s, n = 6, rot = 0) => at(x, y, s, () => { for (let i = 0; i < n; i++) box(-150 + (i % 2) * 6, -i * 30, 300 - (i % 2) * 12, 26, 9, i % 2 ? '#f6d58a' : '#d99a4a', 6); }, rot);
const ZSLICE = (x, y, s, rot = 0, col = '#e0a24f') => at(x, y, s, () => { poly([[-110, 40], [110, 40], [0, -90]], col, 9); limb([[-70, 20], [70, 20]], '#b9763a', 6); limb([[-40, -20], [40, -20]], '#b9763a', 6); }, rot);
const ZFEVE = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 14, 20, 28, '#fff6e6', 6); ell(0, -24, 14, 14, '#fff6e6', 6); ZCROWN(0, -44, .22, 0); }, rot);
const ZBEAN = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 30, 20, '#e8d9a8', 6); ell(-8, -6, 8, 4, 'rgba(255,255,255,.6)', 0); }, rot);
const ZTABLE = (x, y, w = 760, h = 40) => { box(x - w / 2, y, w, h, 14, '#a8663c', 10); box(x - w / 2 + 40, y + h, 40, 330, 8, '#8a5233', 8); box(x + w / 2 - 80, y + h, 40, 330, 8, '#8a5233', 8); };
const ZCUP = (x, y, s, rot = 0) => at(x, y, s, () => { poly([[-34, -44], [34, -44], [26, 36], [-26, 36]], '#fff6e6', 8); box(-34, -34, 68, 16, 4, '#c23b3f', 0); limb([[34, -20], [56, -10], [34, 14]], INK, 6); }, rot);
const ZTOOTH = (x, y, s, rot = 0, crack = 0) => at(x, y, s, () => { poly([[-50, -50], [50, -50], [60, 10], [34, 70], [14, 20], [-14, 20], [-34, 70], [-60, 10]], '#fff6e6', 9); if (crack) limb([[0, -50], [-14, -10], [10, 20], [-6, 40]], '#c23b3f', 7); }, rot);
const ZBUBQ = (x, y, s, t, size = 130) => at(x, y, s, () => words(t, 0, 0, size, '#ffe45e', 22));
const ZPAWN = (x, y, s, col, f = 0, crown = false) => at(x, y, s, () => { const bob = Math.sin(f * .2) * 4; box(-52, -170, 104, 170, 40, col, 9); ell(0, -230 + bob, 56, 56, SKIN, 9); ell(0, -258 + bob, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232 + bob, 5, 6, INK, 0); if (crown) ZCROWN(0, -300 + bob, .6, 0); });
const ZCALD = (x, y, f, a) => at(x, y, pop(f, a, 12), () => { box(-300, -330, 600, 660, 26, '#fff6e6', 11); box(-300, -330, 600, 110, 26, '#c23b3f', 11); words('THÁNG 1', 0, -275, 64, '#fff6e6'); words('6', 0, 20, 330, INK); limb([[-240, 210], [240, 210]], '#c9c0b0', 6); ell(0, 20, 190, 190, 'rgba(255,228,94,.0)', 0); });
const ZCASTLE = (x, y, s) => at(x, y, s, () => { box(-200, -300, 400, 300, 0, '#9a95a8', 9); for (let i = 0; i < 5; i++) box(-200 + i * 85, -350, 55, 55, 0, '#9a95a8', 9); box(-50, -150, 100, 150, 40, '#4a3d6a', 8); box(-330, -380, 120, 380, 0, '#aaa5b8', 9); poly([[-345, -380], [-270, -490], [-195, -380]], '#c23b3f', 9); box(210, -380, 120, 380, 0, '#aaa5b8', 9); poly([[195, -380], [270, -490], [345, -380]], '#c23b3f', 9); });
const ZBRIO = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 250, 110, '#d99a4a', 11); ell(0, 0, 100, 40, '#8a5233', 9); const c = ['#e0484c', '#4c9a52', '#f7e05a', '#b06fb8', '#ff8f6b', '#3f74b5', '#e0484c', '#4c9a52']; for (let i = 0; i < 8; i++) { const a = i * TAU / 8; ell(Math.cos(a) * 175, Math.sin(a) * 74, 26, 22, c[i], 6); } }, rot);

// ---------- cảnh ----------
// 1. móc
V(0, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZCAKE(540, 860, 1.5, Math.sin(f * .05) * .03);
  const j = pop(f, 18, 14); ZSLICE(790, 1010 - 170 * j, 1.2, .35 + Math.sin(f * .3) * .1);
  const b = pop(f, 30, 10); ZFEVE(790, 840 - 40 * b, 2.3 * b, Math.sin(f * .3) * .2);
  TI(240, 1330, .95, { expr: 'shock', arms: 'up', f });
  const s = 1 + .03 * Math.sin(f * .3);
  big('CẮN TRÚNG', 540, 330, s, 170, '#fff6e6', -.03);
  big('LÀ MAY?', 540, 520, s, 150, '#ffe45e', .02);
  for (let i = 0; i < 5; i++) ZSPARK(560 + i * 90, 1010 + (i % 2) * 40, .9, f, i);
});
// 2. nha sĩ
V(114, f => {
  ZROOM('#dfeef0', '#9fc0c8', 1300);
  TI(330, 1330, 1.0, { expr: 'strain', arms: 'cheek', f });
  const q = pop(f, 120); ZTOOTH(780, 820, 2.2 * q, Math.sin(f * .3) * .08, 1);
  at(780, 820, 1, () => { for (let i = 0; i < 6; i++) { const a = i * 1.05 + f * .05; limb([[Math.cos(a) * 175 * q, Math.sin(a) * 160 * q], [Math.cos(a) * 215 * q, Math.sin(a) * 200 * q]], '#c23b3f', 9); } });
  const d = pop(f, 150); at(540, 410, d, () => { box(-290, -90, 580, 180, 26, '#3f74b5', 11); words('NHA SĨ', 0, 6, 110, '#fff6e6'); });
  sweat(480, 1330 - 470, f, 1);
});
// 3. galette des rois
V(215, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const j = pop(f, 218, 14); ZCAKE(540, 920, 1.6 * j, Math.sin(f * .05) * .03);
  ZCROWN(540, 700 - 20 * j + Math.sin(f * .15) * 8, 2.0 * j, Math.sin(f * .1) * .08);
  G(540, 420, K(f, 215, 4), 'GALETTE DES ROIS', '#ffe45e', 62);
  const n = pop(f, 287); if (n > 0) G(540, 1200, n, 'BÁNH CỦA CÁC VỊ VUA', '#fff6e6', 56);
  for (let i = 0; i < 4; i++) ZSPARK(150 + i * 260, 640 + (i % 2) * 120, .8, f, i);
});
// 4. ngày 6/1
V(341, f => {
  ZSKY2(f);
  ZCALD(540, 820, f, 344);
  const t = pop(f, 398); if (t > 0) G(540, 410, t, 'LỄ HIỂN LINH', '#fff6e6', 62);
  TI(230, 1330, .85, { expr: 'happy', arms: 'up', f });
  ZCAKE(840, 1230, .65, .05);
});
const ZSKY2 = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#9fd0f0'); g.addColorStop(1, '#f4e8c8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (const [x, y, s] of [[200, 560, 1], [800, 680, .8]]) at(x + Math.sin(f * .02 + x) * 30, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1250, 1700, 900, 0, '#c9b08a', 8); };
// 5. trang ẩm thực Paris: ba người đi theo ngôi sao
V(442, f => {
  ZNIGHT(f, '#1f2250', '#4a3d82');
  const sx = 800, sy = 620; ZSTAR(sx, sy, 90, f, 1); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + f * .02; limb([[sx + Math.cos(a) * 110, sy + Math.sin(a) * 110], [sx + Math.cos(a) * 170, sy + Math.sin(a) * 170]], '#fff1a6', 8); }
  const w = prog(f, 450, 640);
  ZPAWN(lerp(260, 640, w), 1330, 1.0, '#8a5ab5', f, true); ZPAWN(lerp(130, 510, w), 1330, 1.0, '#3f74b5', f, true); ZPAWN(lerp(0, 380, w), 1330, 1.0, '#c23b3f', f, true);
  G(540, 430, K(f, 491, 4), 'BA NHÀ THÔNG THÁI', '#fff6e6', 58);
  ZSRC(f, 442, 668, 'Trang ẩm thực Paris');
});
// 6. bánh kể chuyện khác
V(668, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  TI(300, 1330, 1.0, { expr: 'smug', arms: 'point', f });
  ZCAKE(760, 1080, 1.1, .04); at(760, 760, pop(f, 680), () => { box(-210, -100, 420, 200, 40, '#fff6e6', 9); words('...', 0, 6, 100, INK); });
  big('CHUYỆN KHÁC', 540, 420, K(f, 668, 2), 130, '#ffe45e', -.02);
});
// 7. bột ngàn lớp, nhân hạnh nhân
V(733, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const n = Math.floor(prog(f, 735, 770) * 12) + 1; ZLAYERS(540, 1180, 2.0, Math.min(12, n));
  const a = pop(f, 773); for (let i = 0; i < 7; i++) at(220 + i * 105, 560 + (i % 2) * 70 + Math.sin(f * .1 + i) * 8, a, () => { ell(0, 0, 26, 40, '#d9b27a', 7); ell(-6, -10, 6, 12, 'rgba(255,255,255,.45)', 0); });
  G(540, 410, K(f, 733, 4), 'BỘT NGÀN LỚP', '#fff6e6', 66);
  const q = pop(f, 773); if (q > 0) G(540, 760, q, 'NHÂN HẠNH NHÂN', '#ffe45e', 58);
});
// 8. vật nhỏ giấu bên trong: fève
V(811, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const o = prog(f, 815, 850); ZSLICE(540 - 150 * o, 1010, 2.3, -.15 * o);
  ZSLICE(540 + 150 * o, 1010, 2.3, .15 * o);
  const r = pop(f, 858, 12); ZFEVE(540, 980 - 120 * r, 3.6 * r, Math.sin(f * .2) * .08);
  const q = pop(f, 863); if (q > 0) { ZSRCW(540, 410, q, 'FÈVE'); }
  G(540, 560, K(f, 811, 4), 'VẬT NHỎ GIẤU BÊN TRONG', '#fff6e6', 54);
});
const ZSRCW = (x, y, s, t) => big(t, x, y, s, 190, '#ffe45e', -.03);
// 9. hạt đậu thành tượng sứ
V(911, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  const m = prog(f, 959, 985);
  ZBEAN(300, 880, 5.0 * (1 - m * .3), -.3); ZFEVE(780, 880, 3.8 * (.7 + m * .3), 0);
  words('→', 540, 880, 150 * pop(f, 959), '#fff6e6', 18);
  G(300, 460, K(f, 911, 4), 'HẠT ĐẬU', '#c9f0c0', 60); G(780, 460, K(f, 959, 4), 'TƯỢNG SỨ', '#fff6e6', 60);
  big('BÉ XÍU', 540, 1220, K(f, 1000, 2), 100, '#ffe45e', .02);
});
// 10. cắt bánh xong, ai cắn trúng thì thắng
V(1031, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZTABLE(540, 1100, 900, 40); ZCAKE(540, 1060, 1.2);
  const k = prog(f, 1031, 1055); at(540, 600 + 300 * k, 1, () => { limb([[-30, -120], [-30, 40]], INK, 16); poly([[-30, -100], [10, -100], [10, 40], [-30, 40]], '#c9d0d8', 8); }, .1);
  const w = pop(f, 1075, 10); TI(250, 1330, .85, { expr: w > .3 ? 'happy' : 'strain', arms: w > .3 ? 'up' : 'hold', f });
  if (w > 0) ZFEVE(260, 1330 - 560 * .85 - 10, 1.4 * w, 0);
  G(540, 420, K(f, 1059, 4), 'CẮN TRÚNG = THẮNG', '#ffe45e', 58);
});
// 11. thắng gì? vương miện giấy
V(1115, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const q = pop(f, 1115); if (f < 1136) { big('THẮNG GÌ?', 540, 700, q, 190, '#fff6e6', -.03); ZBUBQ(540, 1000, pop(f, 1122), '?', 260); }
  else {
    TI(540, 1330, 1.0, { expr: 'smug', arms: 'hips', f });
    const c = pop(f, 1140, 12); ZCROWN(540, 1330 - 560 - 60 * (1 - c), 1.5 * c, Math.sin(f * .1) * .05);
    G(540, 420, K(f, 1176, 4), 'VUA / HOÀNG HẬU', '#fff6e6', 62);
    for (let i = 0; i < 6; i++) ZSPARK(110 + i * 170, 680 + (i % 2) * 100, 1, f, i);
  }
});
// 12. luật chia bánh
V(1254, f => {
  ZROOM('#dfeef0', '#9fc0c8', 1300);
  ZTABLE(540, 1050, 800, 36); ZCAKE(540, 1010, 1.1);
  at(540, 600, pop(f, 1258), () => { box(-260, -180, 520, 360, 22, '#fff6e6', 11); box(-220, -150, 440, 70, 10, '#3f74b5', 8); words('LUẬT', 0, -112, 56, '#fff6e6'); for (let i = 0; i < 3; i++) limb([[-190, -30 + i * 56], [-190 + 360 * prog(f, 1262 + i * 5, 1280 + i * 5), -30 + i * 56]], '#8a909c', 14); }, -.03);
  G(540, 400 - 90, K(f, 1254, 4), 'CHIA BÁNH CŨNG CÓ LUẬT', '#ffe45e', 54);
});
// 13. đứa nhỏ chui gầm bàn
V(1302, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZTABLE(540, 900, 940, 40);
  NA(540, 1330, .52, { expr: 'happy', arms: 'up', f });
  ZCAKE(540, 860, .9);
  for (const [x, c] of [[150, '#3f74b5'], [930, '#4c9a52']]) ZPAWN(x, 900, 1.1, c, f);
  const q = pop(f, 1394); if (q > 0) at(540, 640, q, () => { box(-290, -70, 580, 140, 40, '#fff6e6', 9); words('MIẾNG NÀY CHO...', 0, 4, 56, INK); });
  G(540, 410, K(f, 1337, 4), 'NHỎ NHẤT CHUI GẦM BÀN', '#ffe45e', 54);
  ZSRC(f, 1302, 1457, 'Wikipedia');
});
// 14. người chia không biết miếng nào có gì
V(1457, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  TI(250, 1330, .95, { expr: 'shock', arms: 'shrug', f });
  for (let i = 0; i < 4; i++) { const p = pop(f, 1466 + i * 5); at(520 + (i % 2) * 300, 780 + Math.floor(i / 2) * 260, p, () => { box(-120, -90, 240, 180, 24, '#fff6e6', 9); ZSLICE(0, 20, .8); ZBUBQ(0, 0, 1, '?', 120); }); }
  G(540, 420, K(f, 1457, 4), 'KHÔNG BIẾT MIẾNG NÀO', '#fff6e6', 58);
});
// 15. quyền lực nhất bàn
V(1529, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  const j = pop(f, 1535, 14);
  for (const [x, c] of [[130, '#3f74b5'], [950, '#4c9a52']]) ZPAWN(x, 1300, .9, c, f);
  NA(540, 1320, .95 * j, { expr: 'smug', arms: 'hips', f });
  ZCROWN(540, 1320 - 560 * .95 - 70, 1.3 * j, Math.sin(f * .1) * .06);
  G(540, 420, K(f, 1529, 4), 'QUYỀN LỰC NHẤT BÀN', '#ffe45e', 58);
  for (let i = 0; i < 6; i++) ZSPARK(110 + i * 170, 640 + (i % 2) * 100, .9, f, i);
});
// 16. vì sao là hạt đậu?
V(1603, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  ZBEAN(540, 880, 8 * (1 + .04 * Math.sin(f * .2)), -.2);
  big('VÌ SAO', 540, 360, K(f, 1603, 2), 150, '#fff6e6', -.03); big('LÀ HẠT ĐẬU?', 540, 540, K(f, 1612, 2), 130, '#ffe45e', .02);
  for (let i = 0; i < 3; i++) at(200 + i * 340, 1180 + Math.sin(f * .15 + i) * 8, 1, () => words('?', 0, 0, 110, '#ffe45e', 12));
});
// 17. Saturnalia, La Mã
V(1649, f => {
  ZNIGHT(f, '#6a3a3f', '#d9945a');
  for (const x of [170, 910]) { box(x - 55, 600, 110, 700, 10, '#eadfd0', 9); box(x - 80, 560, 160, 50, 6, '#eadfd0', 9); box(x - 80, 1290, 160, 40, 6, '#eadfd0', 9); }
  box(260, 520, 560, 70, 6, '#eadfd0', 9);
  const q = pop(f, 1700); big('SATURNALIA', 540, 760, q, 120, '#ffe45e', -.02);
  ZPAWN(540, 1330, 1.05, '#c23b3f', f);
  G(540, 440, K(f, 1649, 4), 'CÓ NGƯỜI CHO RẰNG', '#fff6e6', 58);
});
// 18. chủ và nô lệ đổi vai
V(1776, f => {
  ZNIGHT(f, '#6a3a3f', '#d9945a');
  const sw = prog(f, 1794, 1830), x1 = lerp(270, 810, easeOut(sw)), x2 = lerp(810, 270, easeOut(sw));
  ZPAWN(x1, 1330, 1.1, '#c23b3f', f, sw > .5); ZPAWN(x2, 1330, 1.1, '#8a909c', f, sw <= .5);
  const a = Math.sin(sw * Math.PI) * 120; limb([[420, 760 - a], [540, 700 - a], [660, 760 - a]], '#ffe45e', 14); poly([[640, 740 - a], [680, 760 - a], [650, 790 - a]], '#ffe45e', 8);
  G(540, 440, K(f, 1776, 4), 'CHỦ VÀ NÔ LỆ ĐỔI VAI', '#fff6e6', 54);
});
// 19. bánh giấu hạt chọn hoàng tử lễ hội
V(1852, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  ZCAKE(260, 1000, .95); ZBEAN(260, 940, 2.5, .2);
  words('→', 540, 1000, 130 * pop(f, 1903), '#fff6e6', 18);
  ZPAWN(820, 1300, 1.2, '#c23b3f', f, true);
  big('HOÀNG TỬ', 540, 400, K(f, 1903, 2), 130, '#ffe45e', -.02); G(540, 600, K(f, 1930, 2), 'CỦA LỄ HỘI', '#fff6e6', 62);
});
// 20. chỉ là điều nhiều người tin, bị nghi ngờ
V(1978, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  at(540, 760, pop(f, 1984), () => { box(-300, -330, 600, 660, 22, '#fff6e6', 11); box(-260, -290, 520, 80, 10, '#3f74b5', 8); words('WIKIPEDIA', 0, -250, 56, '#fff6e6'); for (let i = 0; i < 4; i++) limb([[-240, -140 + i * 60], [-240 + 440 * prog(f, 1992 + i * 5, 2010 + i * 5), -140 + i * 60]], '#8a909c', 14); }, -.03);
  const s = pop(f, 2072, 8); at(560, 960, s, () => { ctx.save(); box(-250, -70, 500, 140, 14, 'rgba(255,255,255,0)', 0); ctx.restore(); box(-250, -70, 500, 140, 14, '#fff6e6', 10); words('CÒN NGHI NGỜ', 0, 4, 66, '#c23b3f'); }, -.12);
  G(540, 400, K(f, 2016, 4), 'CHỈ LÀ ĐIỀU NHIỀU NGƯỜI TIN', '#ffe45e', 46);
  ZSRC(f, 1978, 2115, 'Wikipedia');
});
// 21. chỉ dám nói: có thể
V(2115, f => {
  ZROOM('#e6dcf5', '#a899c8', 1300);
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'shrug', f });
  big('CÓ THỂ', 540, 400, K(f, 2115, 2), 160, '#ffe45e', -.02);
  big('LÀ VẬY', 540, 580, K(f, 2153, 2), 130, '#fff6e6', .02);
  for (let i = 0; i < 3; i++) at(150 + i * 390, 880 + Math.sin(f * .15 + i) * 10, 1, () => words('?', 0, 0, 120, '#ffe45e', 12));
});
// 22. Trung cổ
V(2189, f => {
  ZSKY2(f);
  ZCASTLE(540, 1250, 1.45);
  const p = pop(f, 2196); ZPAWN(160 + (f % 200) * .2, 1330, 1.0, '#8a5ab5', f);
  big('TRUNG CỔ', 540, 400, K(f, 2189, 2), 150, '#fff6e6', -.03);
  G(540, 590, K(f, 2215, 2), 'CHẮC HƠN MỘT CHÚT', '#ffe45e', 54);
});
// 23. vua đãi cả bàn một vòng đồ uống
V(2265, f => {
  ZROOM('#f6d9b0', '#c99d78', 1300);
  ZTABLE(540, 1000, 960, 40);
  NA(540, 1330, .6, { expr: 'smug', arms: 'up', f });
  ZCROWN(540, 1330 - 560 * .6 - 40, .9, 0);
  for (let i = 0; i < 5; i++) { const p = pop(f, 2329 + i * 6); ZCUP(130 + i * 205, 970 - 30 * p, 1.4 * p, Math.sin(f * .2 + i) * .08); }
  G(540, 410, K(f, 2298, 4), 'VUA ĐÃI CẢ BÀN', '#ffe45e', 62);
  ZSRC(f, 2265, 2385, 'Wikipedia');
});
// 24. tránh gian lận: đậu đổi thành sứ
V(2385, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  const m = prog(f, 2440, 2470), sh = f > 2430 && f < 2470 ? Math.sin(f * 2) * 8 : 0;
  at(300, 880, 1, () => ZBEAN(sh, 0, 5.0 * (1 - m), 0)); ZFEVE(780, 880, 3.8 * Math.min(1, .3 + m), 0);
  words('→', 540, 880, 150 * pop(f, 2430), '#fff6e6', 18);
  G(540, 420, K(f, 2385, 4), 'TRÁNH GIAN LẬN', '#fde3e3', 62);
  G(300, 1180, K(f, 2420, 2), 'ĂN ĐƯỢC', '#c9f0c0', 56); G(780, 1180, K(f, 2455, 2), 'HẠT SỨ', '#fff6e6', 56);
});
// 25. cắn trúng thì làm vua
V(2502, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  TI(540, 1330, 1.0, { expr: 'happy', arms: 'up', f });
  const c = pop(f, 2508, 12); ZCROWN(540, 1330 - 560 - 60 * (1 - c), 1.5 * c, Math.sin(f * .1) * .05);
  G(540, 410, K(f, 2502, 4), 'CẮN TRÚNG = LÀM VUA', '#ffe45e', 56);
  for (let i = 0; i < 6; i++) ZSPARK(110 + i * 170, 700 + (i % 2) * 100, 1, f, i);
});
// 26. cắn mạnh quá thì làm bệnh nhân
V(2545, f => {
  ZROOM('#dfeef0', '#9fc0c8', 1300);
  TI(330, 1330, 1.0, { expr: 'strain', arms: 'cheek', f });
  const q = pop(f, 2550); ZTOOTH(780, 820, 2.2 * q, Math.sin(f * .3) * .08, 1);
  const b = pop(f, 2575); ZFEVE(780, 640, 1.6 * b, 0);
  at(540, 410, pop(f, 2552), () => { box(-290, -90, 580, 180, 26, '#c23b3f', 11); words('BỆNH NHÂN', 0, 6, 90, '#fff6e6'); });
  sweat(480, 1330 - 470, f, 1);
});
// 27. miền nam nước Pháp
V(2606, f => {
  ZSKY2(f);
  const s = pop(f, 2676, 14); ZBRIO(540, 1000, 1.45 * s, Math.sin(f * .05) * .03);
  G(540, 410, K(f, 2606, 4), 'MIỀN NAM NƯỚC PHÁP', '#fff6e6', 56);
  const q = pop(f, 2714); if (q > 0) G(540, 1250, q, 'TRÁI CÂY ÉP ĐƯỜNG', '#ffe45e', 54);
  for (let i = 0; i < 4; i++) ZSPARK(130 + i * 270, 620 + (i % 2) * 80, .8, f, i);
});
// 28. cái hay nằm ở chỗ này, người cắn trúng được tôn lên làm vua
V(2761, f => {
  sunburst(f, '#f6b04a', '#f9c66a');
  TI(540, 1330, 1.0, { expr: 'smug', arms: 'point', f });
  const c = pop(f, 2815, 12); ZCROWN(540, 1330 - 560 - 60 * (1 - c), 1.5 * c, 0);
  big('CÁI HAY LÀ...', 540, 400, K(f, 2761, 2), 120, '#fff6e6', -.02);
  for (let i = 0; i < 6; i++) ZSPARK(110 + i * 170, 700 + (i % 2) * 100, 1, f, i);
});
// 29. vua trả tiền đồ uống
V(2878, f => {
  ZROOM('#f6d9b0', '#c99d78', 1300);
  ZTABLE(540, 1000, 960, 40);
  NA(540, 1330, .6, { expr: 'strain', arms: 'hold', f });
  ZCROWN(540, 1330 - 560 * .6 - 40, .9, 0);
  for (let i = 0; i < 5; i++) ZCUP(130 + i * 205, 970, 1.4, Math.sin(f * .2 + i) * .08);
  for (let i = 0; i < 6; i++) { const t = ((f * 3 + i * 40) % 240) / 240; ZCOIN(540 + (i - 2.5) * 80 - t * 0, 800 - t * 100 * 0 + t * 150, 1 - t * .3, i); }
  G(540, 410, K(f, 2908, 4), 'VUA TRẢ TIỀN', '#ffe45e', 66);
  sweat(540 + 90, 1330 - 560 * .6 - 20, f, 2);
});
// 30. may hay xui?
V(2972, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  ZBEAN(540, 780, 6 * (1 + .04 * Math.sin(f * .2)), .2);
  at(270, 1180, pop(f, 3000), () => { box(-200, -90, 400, 180, 36, '#c9f0c0', 10); words('MAY', 0, 6, 100, INK); });
  at(810, 1180, pop(f, 3012), () => { box(-200, -90, 400, 180, 36, '#fde3e3', 10); words('XUI', 0, 6, 100, INK); });
  big('MAY HAY XUI?', 540, 380, K(f, 2972, 2), 130, '#fff6e6', -.02);
});
// 31. đứa nhỏ dưới gầm bàn gọi miếng nào
V(3047, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZTABLE(540, 900, 940, 40);
  NA(540, 1330, .52, { expr: 'wink', arms: 'point', f });
  for (let i = 0; i < 4; i++) { const p = pop(f, 3060 + i * 6); ZSLICE(200 + i * 230, 840 - 20 * p, .62 * p, 0); at(200 + i * 230, 760, p, () => words(String(i + 1), 0, 0, 70, '#ffe45e', 14)); }
  G(540, 410, K(f, 3047, 4), 'BẠN GỌI MIẾNG NÀO?', '#ffe45e', 62);
  const q = pop(f, 3107); ZBUBQ(540, 1120, q, '?', 120);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [215, 442, 733, 1031, 1254, 1649, 2189, 2606, 2972, 3047]);
