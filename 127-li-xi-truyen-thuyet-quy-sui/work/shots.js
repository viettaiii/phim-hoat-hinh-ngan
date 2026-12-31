const TOTAL = 3056;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 76, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 132 : 134); if (l2) ctx.fillText(l2, 44, 194); ctx.restore(); } };
const ZNIGHT = (f, moon = true, gr = '#2f3a52') => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#171c3a'); g.addColorStop(1, '#3d4470'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 26; i++) { const tw = .5 + .5 * Math.sin(f * .1 + i * 2.1); ctx.globalAlpha = .4 + .5 * tw; ell(-100 + rnd(i) * 1300, -100 + rnd(i + 40) * 900, 5, 5, '#fff6e6', 0); ctx.globalAlpha = 1; } if (moon) ZMOON(880, 470, 1); box(-300, 1250, 1700, 900, 0, gr, 8); };
const ZMOON = (x, y, s) => at(x, y, s, () => { ell(0, 0, 90, 90, '#fff1a6', 8); ell(-26, -14, 18, 18, 'rgba(0,0,0,.08)', 0); ell(24, 26, 12, 12, 'rgba(0,0,0,.08)', 0); });
const ZROOM = (wall = '#d9c7a8', floor = '#8a6a4c', fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZDAY = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#ffcf8a'); g.addColorStop(1, '#fff0c8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(540, 1050 - 120 * prog(f, 2044, 2110), 150, 150, '#ffe08a', 0); box(-300, 1250, 1700, 900, 0, '#a8b878', 8); };
const ZBLUE = (x, y, s, f, look = 0) => at(x, y, s, () => { ell(0, 0, 40, 46, '#fff', 6); ell(look * 8, 4, 22, 26, '#4aa8ff', 4); ell(look * 8, 4, 8, 12, INK, 0); ell(look * 8 - 8, -6, 6, 6, '#fff', 0); });
// quỷ Suì: sừng, vảy, vuốt, mắt xanh to
const ZQUY = (x, y, s, f, o = {}) => at(x, y, s, () => {
  const sc = o.scared ? 1 : 0, bob = Math.sin(f * .14) * 6, col = '#6f9a62', lt = '#9bbf84';
  shadow(0, 0, 190);
  for (const d of [-1, 1]) { box(d * 70 - 44, -150, 88, 150, 30, col, 8); ell(d * 70 + d * 10, -6, 62, 22, '#4a3a2c', 6); for (const k of [-1, 0, 1]) poly([[d * 70 + k * 22 - 8, -6], [d * 70 + k * 22, 18], [d * 70 + k * 22 + 8, -6]], '#fff6e6', 3); }
  ell(0, -300 + bob, 170, 230, col, 9); ell(0, -270 + bob, 100, 150, lt, 0);
  for (let i = 0; i < 9; i++) { const sx = -120 + (i % 3) * 120, sy = -400 + Math.floor(i / 3) * 90 + bob; ctx.beginPath(); ctx.arc(sx, sy, 30, .1 * Math.PI, .9 * Math.PI); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  const ar = o.arm || 0;
  for (const d of [-1, 1]) { const ex = d * 205, ey = -300 + bob, hx = d > 0 ? lerp(250, 330, ar) : -250, hy = d > 0 ? lerp(-150, -330, ar) : -140; if (o.armsUp) { limb([[d * 150, -380 + bob], [d * 250, -480], [d * 230, -600]], col, 44); for (const k of [-1, 0, 1]) poly([[d * 230 + k * 18 - 7, -616], [d * 230 + k * 18, -660], [d * 230 + k * 18 + 7, -616]], '#fff6e6', 4); } else { limb([[d * 150, -380 + bob], [ex, ey], [hx, hy]], col, 44); for (const k of [-1, 0, 1]) poly([[hx + k * 18 - 7, hy + 6], [hx + k * 18, hy + 52], [hx + k * 18 + 7, hy + 6]], '#fff6e6', 4); } }
  ell(0, -540 + bob, 150, 126, col, 9);
  for (const d of [-1, 1]) { poly([[d * 70, -630 + bob], [d * 150, -770 + bob], [d * 120, -600 + bob]], '#efe2c0', 8); }
  for (let i = 0; i < 3; i++) poly([[-40 + i * 40 - 14, -660 + bob], [-40 + i * 40, -700 + bob], [-40 + i * 40 + 14, -660 + bob]], '#efe2c0', 4);
  for (const d of [-1, 1]) { ell(d * 60, -550 + bob, 44, sc ? 52 : 46, '#fff', 7); ell(d * 60 + (o.look || 0) * 8, -548 + bob, 24, 28, '#4aa8ff', 4); ell(d * 60 + (o.look || 0) * 8, -548 + bob, 9, 14, INK, 0); ell(d * 60 - 8, -560 + bob, 7, 7, '#fff', 0); limb([[d * 100, -610 + bob - sc * 12], [d * 24, -600 + bob + (sc ? -26 : 14)]], INK, 8); }
  if (o.scared) { limb([[-44, -472 + bob], [-14, -490 + bob], [14, -472 + bob], [44, -490 + bob]], INK, 7); } else { ctx.beginPath(); ctx.moveTo(-60, -478 + bob); ctx.quadraticCurveTo(0, -440 + bob, 60, -478 + bob); ctx.quadraticCurveTo(0, -500 + bob, -60, -478 + bob); paint('#4a2a32', 6); for (const d of [-1, 1]) poly([[d * 30 - 9, -480 + bob], [d * 30, -450 + bob], [d * 30 + 9, -480 + bob]], '#fff6e6', 3); }
  if (o.sweat) for (let i = 0; i < 3; i++) { const q = ((f + i * 9) % 26) / 26; ell(150 + i * 14, -620 + q * 120, 10 - q * 4, 14 - q * 4, '#9fd0ff', 4); }
});
const ZENV = (x, y, s, rot = 0, coin = true) => at(x, y, s, () => { box(-70, -100, 140, 200, 14, '#d03b3f', 8); poly([[-70, -100], [0, -30], [70, -100]], '#b52a31', 6); if (coin) { ell(0, 20, 30, 30, '#ffd24a', 6); ell(0, 20, 12, 12, '#f2b632', 4); } }, rot);
const ZCOIN = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); }, rot);
const ZZZ = (x, y, f, s = 1) => { for (let i = 0; i < 3; i++) { const q = ((f * .6 + i * 14) % 42) / 42; ctx.globalAlpha = 1 - q; words('Z', x + i * 26 + q * 30, y - q * 90 - i * 30, (46 + i * 14) * s, '#fff6e6', 8); ctx.globalAlpha = 1; } };
const ZBED = (x, y, s, f, o = {}) => at(x, y, s, () => {
  box(-260, -150, 520, 150, 20, '#8a5233', 9); box(-260, -250, 70, 150, 14, '#6d4226', 9);
  box(-230, -190, 460, 70, 22, '#efe2c0', 8); ell(-150, -215, 70, 40, '#fff6e6', 7);
  if (!o.sit) { ell(-150, -240, 56, 54, SKIN, 7); ell(-150, -280, 56, 26, '#2f2430', 6); if (o.awake) { for (const d of [-1, 1]) ell(-150 + d * 20, -244, 9, 11, INK, 0); limb([[-170, -214], [-150, -204], [-130, -214]], INK, 5); } else { for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(-150 + d * 20, -246, 10, .1 * Math.PI, .9 * Math.PI); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); } } }
  box(-190, -200, 410, 110, 30, o.cov || '#6e8fb0', 9); for (let i = 0; i < 3; i++) limb([[-100 + i * 110, -190], [-100 + i * 110, -100]], 'rgba(255,255,255,.35)', 8);
  if (o.sit) { ell(-90, -330, 62, 62, SKIN, 7); ell(-90, -372, 62, 30, '#2f2430', 6); for (const d of [-1, 1]) { ell(-90 + d * 22, -334, 10, 12, INK, 0); } if (o.cry) { ell(-90, -296, 14, 18, '#5a2430', 4); for (const d of [-1, 1]) ell(-90 + d * 36, -300 + ((f % 16) / 16) * 40, 7, 11, '#9fd0ff', 3); } else limb([[-110, -306], [-90, -298], [-70, -306]], INK, 6); }
});
const ZWIN = (x, y, s, night = true) => at(x, y, s, () => { box(-130, -180, 260, 360, 14, '#a8663c', 9); box(-108, -158, 216, 316, 8, night ? '#2a3256' : '#cfeaff', 7); poly([[0, -158], [0, 158]], null, 7, true); poly([[-108, 0], [108, 0]], null, 7, true); });
const ZDOORX = (x, y, s) => at(x, y, s, () => { box(-150, -440, 300, 440, 16, '#6d4226', 10); box(-120, -410, 240, 410, 10, '#1d1a28', 8); });
const ZHOUSE = (x, y, s, lit = true) => at(x, y, s, () => { box(-190, -250, 380, 250, 12, '#c98a5a', 9); poly([[-240, -240], [0, -420], [240, -240]], '#8a3b34', 9); box(-50, -160, 100, 160, 8, '#6d4226', 8); for (const d of [-1, 1]) box(d * 120 - 36, -190, 72, 80, 8, lit ? '#ffe9a0' : '#2a3256', 7); });
const ZBOOK = (x, y, s, title, col = '#c9a06a', rot = 0) => at(x, y, s, () => { box(-120, -150, 240, 300, 14, col, 9); box(-120, -150, 34, 300, 8, 'rgba(0,0,0,.18)', 0); words(title, 14, 0, 38, INK); }, rot);
const ZDIAL = (x, y, s, ang = 0) => at(x, y, s, () => { ell(0, 0, 150, 150, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2; limb([[Math.cos(a) * 112, Math.sin(a) * 112], [Math.cos(a) * 132, Math.sin(a) * 132]], INK, 7); } limb([[0, 0], [Math.cos(ang - Math.PI / 2) * 118, Math.sin(ang - Math.PI / 2) * 118]], '#c23b3f', 9); limb([[0, 0], [0, -78]], INK, 13); ell(0, 0, 11, 11, INK, 0); });
const ZSTR = (f, i) => star(0, 0, 20 * (1 + .25 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZLAMP = (x, y, s, on = true) => at(x, y, s, () => { limb([[0, 0], [0, -200]], '#6d4226', 16); ell(0, 0, 60, 16, '#6d4226', 6); poly([[-70, -200], [70, -200], [40, -290], [-40, -290]], on ? '#ffe9a0' : '#8a8a8a', 8); if (on) { ctx.globalAlpha = .18; poly([[-40, -290], [40, -290], [260, 100], [-260, 100]], '#ffe9a0', 0); ctx.globalAlpha = 1; } });

// ---------- cảnh ----------
// 1. móc: quỷ tên là Năm
V(0, f => {
  ZNIGHT(f);
  ZQUY(620, 1330, 1.0, f, { look: Math.sin(f * .1) });
  TI(190, 1330, .85, { expr: 'shock', arms: 'shrug', f });
  const s = 1 + .03 * Math.sin(f * .3);
  big('QUỶ TÊN', 540, 330, s, 170, '#fff6e6', -.03);
  big('LÀ NĂM?', 540, 520, s, 150, '#ffe45e', .02);
});
// 2. một đêm duy nhất
V(59, f => {
  ZNIGHT(f);
  const k = pop(f, 62);
  at(540, 860, k, () => { box(-260, -240, 520, 480, 26, '#fff6e6', 11); box(-260, -240, 520, 100, 26, '#c23b3f', 11); words('GIAO THỪA', 0, -190, 60, '#fff6e6'); ZMOON(0, 40, .9); });
  ZQUY(880, 1330, .6, f, { look: -1 });
  TI(210, 1330, .95, { expr: 'smug', arms: 'point', f });
  big('MỘT ĐÊM', 540, 350, 1 + .02 * Math.sin(f * .3), 150, '#ffe45e', -.02);
  G(540, 520, K(f, 113, 4), 'ĐÊM GIAO THỪA', '#fff6e6', 62);
});
// 3. bao lì xì ra đời để đuổi nó
V(154, f => {
  ZNIGHT(f);
  const p = prog(f, 196, 246), run = easeOut(p);
  ZENV(480, 960, 2.2 * pop(f, 160), Math.sin(f * .2) * .05);
  ZQUY(lerp(780, 1020, run), 1330, lerp(.8, .5, run), f, { scared: p > 0, sweat: p > 0, look: 1 });
  TI(210, 1330, .9, { expr: 'happy', arms: 'up', f });
  G(540, 340, K(f, 154, 4), 'THEO TRUYỀN THUYẾT', '#c9f0c0', 62);
  big('LÌ XÌ ĐUỔI QUỶ', 540, 510, K(f, 196, 6), 118, '#ffe45e', .02);
});
// 4. truyện dân gian, không phải lịch sử
V(264, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  ZBOOK(330, 900, 1.5 * pop(f, 268), 'DÂN GIAN', '#d9a066', Math.sin(f * .08) * .03);
  const c = pop(f, 300, 6); if (c > 0) at(780, 700, c, () => { box(-210, -90, 420, 180, 24, '#fff6e6', 9); words('LỊCH SỬ', 0, 4, 76, INK); limb([[-200, -80], [200, 80]], '#e8484c', 22); limb([[200, -80], [-200, 80]], '#e8484c', 22); });
  TI(800, 1330, .8, { expr: 'smug', arms: 'hang', f });
  G(540, 360, K(f, 264, 4), 'TRUYỆN DÂN GIAN', '#c9f0c0', 66);
});
// 5. nhiều bản kể khác nhau
V(336, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  for (let i = 0; i < 3; i++) { const k = pop(f, 340 + i * 8); at(190 + i * 350, 760 + Math.sin(f * .1 + i) * 8, 1 * k, () => { ZBOOK(0, 0, 1, 'BẢN ' + String.fromCharCode(65 + i), ['#d9a066', '#8fa7c0', '#c98a8a'][i]); }); }
  TI(540, 1330, .6, { expr: 'happy', arms: 'think', f });
  big('NHIỀU BẢN KỂ', 540, 380, K(f, 336, 4), 112, '#ffe45e', -.02);
});
// 6. nguồn UCSD
V(396, f => {
  ZROOM('#d9e3ea', '#9aa7b2', 1300);
  at(780, 1260, 1.0, () => { box(-300, -380, 600, 380, 12, '#c98a5a', 9); poly([[-340, -370], [0, -560], [340, -370]], '#8a3b34', 9); for (let i = -2; i <= 2; i++) box(i * 100 - 22, -330, 44, 330, 8, '#efe2c0', 8); box(-110, -480, 220, 70, 12, '#fff6e6', 7); words('ĐẠI HỌC', 0, -445, 48, INK); });
  paper(260, 840, pop(f, 400) * .9, 'TRUYỆN', f, 404, -.05);
  TI(260, 1330, .8, { expr: 'happy', arms: 'point', f });
  big('NGUỒN: MỘT BẢN', 540, 380, K(f, 396, 4), 100, '#ffe45e', -.02);
  ZSRC(f, 396, 545, 'Nguồn: Truyện dân gian (UCSD)');
});
// 7. tên Suì nghĩa là năm
V(545, f => {
  ZNIGHT(f);
  const s = 1 + .03 * Math.sin(f * .3);
  big('SUÌ', 340, 520, s * pop(f, 548), 190, '#fff6e6', -.04);
  big('=', 640, 520, K(f, 590, 4), 150, '#ffe45e');
  big('NĂM', 840, 520, K(f, 596, 4), 150, '#ffe45e', .03);
  ZQUY(540, 1330, .95, f, { look: Math.sin(f * .1) });
  ZSRC(f, 545, 634, 'Truyền thuyết');
});
// 8. sừng, vuốt, vảy, mắt xanh
V(634, f => {
  ZNIGHT(f, false);
  ZQUY(540, 1330, 1.15, f, { look: Math.sin(f * .1) });
  G(210, 560, K(f, 634, 4), 'SỪNG', '#efe2c0', 56);
  G(790, 1060, K(f, 664, 4), 'MÓNG VUỐT', '#efe2c0', 54);
  G(210, 1040, K(f, 684, 4), 'VẢY', '#c9f0c0', 56);
  G(830, 560, K(f, 704, 4), 'MẮT XANH TO', '#cfeaff', 54);
});
// 9. đi tìm trẻ ngủ
V(746, f => {
  ZNIGHT(f);
  for (let i = 0; i < 3; i++) ZHOUSE(180 + i * 360, 1290, .62, i !== 1 || f % 60 < 40);
  ZQUY(lerp(1000, 120, prog(f, 746, 853)), 1330, .6, f, { look: -1 });
  at(540, 700, 1, () => { });
  G(540, 340, K(f, 746, 4), 'ĐÊM GIAO THỪA', '#fff6e6', 62);
  G(540, 500, K(f, 778, 4), 'ĐI TÌM TRẺ NGỦ', '#ffe45e', 62);
});
// 10. nhìn kỹ, sờ lên đầu
V(853, f => {
  ZROOM('#3a3558', '#4a3a3c', 1300);
  ZWIN(200, 640, 1.0, true); ZMOON(200, 640, .6);
  ZBED(430, 1330, 1.35, f, {});
  ZZZ(260, 1000, f);
  const r = easeOut(prog(f, 880, 934));
  ZQUY(900, 1330, .95, f, { arm: 0, look: -1 });
  limb([[820, 1000], [lerp(780, 560, r), lerp(1000, 950, r)], [lerp(720, 380, r), lerp(1060, 1010, r)]], '#6f9a62', 40);
  G(540, 360, K(f, 853, 4), 'NHÌN KỸ MỘT LÚC', '#fff6e6', 60);
  big('SỜ LÊN ĐẦU', 540, 520, K(f, 888, 5), 110, '#ffe45e', .02);
});
// 11. sờ ba lần, khóc thét
V(952, f => {
  ZROOM('#3a3558', '#4a3a3c', 1300);
  ZBED(600, 1330, 1.35, f, { sit: f > 972, cry: f > 972, awake: true });
  const n = Math.floor(prog(f, 952, 972) * 3.2);
  for (let i = 0; i < 3; i++) if (i < n) at(300, 760 + i * 0, 1, () => { });
  big('3 LẦN', 300, 560, K(f, 952, 4), 170, '#ffe45e', -.04);
  for (let i = 0; i < 3; i++) { const k = pop(f, 954 + i * 6, 6); if (k > 0) ell(160 + i * 140, 760, 36 * k, 36 * k, '#fff6e6', 7); }
  if (f > 1012) { at(840, 760, pop(f, 1012), () => { box(-30, -150, 60, 220, 28, '#fff6e6', 8); ell(0, 100, 50, 50, '#d03b3f', 8); box(-12, -100 + 60, 24, 140, 10, '#d03b3f', 0); }); big('ỐM', 840, 540, K(f, 1012, 4), 120, '#fff6e6', .03); }
  if (f > 972 && f < 1012) big('HU HU', 840, 620, K(f, 972, 4), 100, '#9fd0ff', .03);
});
// 12. nhưng quỷ nhát
V(1065, f => {
  ZNIGHT(f);
  const sh = f % 6 < 3 ? 6 : -6;
  ZQUY(540 + sh, 1330, 1.1, f, { scared: true, sweat: true, armsUp: true, look: 0 });
  big('NHÁT', 540, 380, K(f, 1065, 4), 220, '#ffe45e', -.03);
  TI(180, 1330, .8, { expr: 'happy', arms: 'point', f });
});
// 13. không dám lại gần trẻ còn thức
V(1122, f => {
  ZROOM('#3a3558', '#4a3a3c', 1300);
  ZBED(360, 1330, 1.3, f, { sit: true, awake: true });
  ZLAMP(700, 1330, 1.0, true);
  const bk = lerp(820, 880, easeOut(prog(f, 1122, 1180)));
  ZQUY(bk, 1330, .75, f, { scared: true, sweat: true, armsUp: true, look: -1 });
  const k = pop(f, 1140, 6); if (k > 0) at(750, 640, k, () => { ell(0, 0, 80, 80, '#d03b3f', 9); limb([[-50, -50], [50, 50]], '#fff6e6', 18); });
  G(540, 380, K(f, 1122, 4), 'TRẺ CÒN THỨC', '#c9f0c0', 66);
  G(540, 500, K(f, 1150, 4), 'KHÔNG DÁM LẠI GẦN', '#ffe45e', 56);
});
// 14. người ta cố giữ con thức
V(1199, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  ZBED(540, 1330, 1.1, f, { sit: true, awake: true, cov: '#cf9a5a' });
  NA(160, 1330, .95, { expr: 'strain', arms: 'hold', f });
  TI(920, 1330, .95, { expr: 'strain', arms: 'hold', f });
  ZDIAL(540, 640, 1.0 * pop(f, 1203), f * .02);
  G(540, 380, K(f, 1199, 4), 'GIỮ CON THỨC', '#ffe45e', 70);
});
// 15. thủ tuế
V(1299, f => {
  ZROOM('#2f2c4a', '#4a3a3c', 1300);
  at(540, 600, pop(f, 1303), () => { box(-340, -160, 680, 320, 30, '#fff6e6', 11); words('THỦ TUẾ', 0, -50, 110, INK); words('= CANH GIỮ NĂM', 0, 80, 66, '#a8663c'); });
  const k = K(f, 1339, 4); 
  for (const d of [-1, 1]) { limb([[d * 400 + 540, 1330], [d * 400 + 540, 1200]], '#efe2c0', 30); ell(d * 400 + 540, 1180 - Math.sin(f * .3 + d) * 6, 22, 38 + Math.sin(f * .5 + d) * 6, '#ffb347', 5); }
  TI(540, 1330, .75, { expr: 'smug', arms: 'cross', f });
});
// 16. tiệc cuối năm buồn ngủ
V(1386, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  box(60, 1060, 960, 70, 20, '#8a3b34', 10); box(100, 1120, 880, 220, 10, '#6d2c2a', 10);
  for (const x of [220, 540, 860]) { poly([[x - 70, 760], [x, 640], [x + 70, 760]], '#ffe45e', 6); ell(x, 640, 14, 14, '#d03b3f', 4); }
  for (const x of [250, 540, 830]) { ell(x, 980, 60, 70, SKIN, 7); ell(x, 920, 60, 30, '#2f2430', 6); for (const d of [-1, 1]) limb([[x + d * 36 - 14, 975], [x + d * 36, 985], [x + d * 36 + 14, 975]], INK, 6); ell(x, 1030, 18, 12 + 6 * Math.abs(Math.sin(f * .1 + x)), '#5a2430', 4); }
  ZZZ(250, 900, f); ZZZ(830, 900, f + 20);
  G(540, 360, K(f, 1386, 4), 'TIỆC CUỐI NĂM', '#fff6e6', 70);
  big('AI CŨNG BUỒN NGỦ', 540, 520, K(f, 1418, 4), 90, '#ffe45e', .02);
});
// 17. nhà cho bé chơi đồng tiền gói giấy đỏ
V(1467, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  for (let i = 0; i < 4; i++) ZENV(250 + i * 190, 1210 - (i % 2) * 40, .8 * pop(f, 1471 + i * 6), (i - 1.5) * .15);
  NA(180, 1330, .8, { expr: 'happy', arms: 'hold', f });
  at(880, 1330, 1, () => { ell(0, -150, 70, 70, SKIN, 8); ell(0, -200, 70, 34, '#2f2430', 6); box(-60, -90, 120, 90, 22, '#6e8fb0', 8); for (const d of [-1, 1]) ell(d * 24, -156, 10, 12, INK, 0); limb([[-24, -120], [0, -108], [24, -120]], INK, 6); });
  ZENV(880, 1170 + Math.sin(f * .2) * 14, 1.0, Math.sin(f * .2) * .2);
  big('TIỀN GÓI GIẤY ĐỎ', 540, 400, K(f, 1467, 4), 96, '#ffe45e', -.02);
});
// 18. chơi tới khuya
V(1564, f => {
  ZNIGHT(f);
  ZROOM('#3a3558', '#4a3a3c', 1300);
  ZWIN(900, 640, .95, true); ZMOON(900, 620, .55);
  ZLAMP(200, 1330, 1.1, true);
  for (let i = 0; i < 4; i++) { ZENV(380 + i * 120, 1200, .7, i * .3 - .5); }
  for (let i = 0; i < 6; i++) { const sx = 400 + (i * 97) % 500, sy = 1060 + (i * 53) % 100; at(sx, sy, 1, () => ZSTR(f, i)); }
  G(540, 380, K(f, 1564, 4), 'CHƠI TỚI KHUYA', '#fff6e6', 70);
  G(540, 520, K(f, 1597, 4), 'TIỀN SÁNG LÊN', '#ffe45e', 62);
});
// 19. nửa đêm, cả nhà ngủ gục
V(1657, f => {
  ZROOM('#3a3558', '#4a3a3c', 1300);
  ZDIAL(540, 650, .85, 0);
  ZBED(540, 1330, 1.1, f, { sit: false, cov: '#6e8fb0' });
  NA(160, 1330, .9, { expr: 'flat', arms: 'hang', tilt: .14, f });
  TI(920, 1330, .9, { expr: 'flat', arms: 'hang', tilt: -.14, f });
  ZZZ(180, 780, f); ZZZ(900, 780, f + 10); ZZZ(540, 840, f + 5);
  G(540, 250, K(f, 1657, 4), 'NỬA ĐÊM', '#fff6e6', 70);
  G(540, 400, K(f, 1689, 4), 'CẢ NHÀ NGỦ GỤC', '#ffe45e', 62);
});
// 20. đèn tắt
V(1770, f => {
  box(-300, -300, 1700, 2600, 0, '#0c0f1c', 0);
  ZBED(540, 1330, 1.1, f, {});
  ZMOON(900, 520, .8);
  ZLAMP(160, 1330, 1.1, false);
  ctx.globalAlpha = .55; box(-300, -300, 1700, 2600, 0, '#0c0f1c', 0); ctx.globalAlpha = 1;
  big('ĐÈN TẮT', 540, 360, K(f, 1770, 3), 170, '#fff6e6', -.02);
});
// 21. quỷ bước vào
V(1803, f => {
  box(-300, -300, 1700, 2600, 0, '#10142a', 0); box(-300, 1250, 1700, 900, 0, '#2a2836', 8);
  ZDOORX(160, 1330, 1.0);
  ZBED(640, 1330, 1.15, f, {});
  const w = easeOut(prog(f, 1803, 1838));
  ZQUY(lerp(180, 360, w), 1330, .85, f, { arm: prog(f, 1838, 1883), look: 1 });
  G(540, 380, K(f, 1803, 4), 'QUỶ BƯỚC VÀO', '#fff6e6', 70);
  big('ĐỊNH SỜ ĐẦU', 540, 520, K(f, 1838, 4), 100, '#ffe45e', .02);
});
// 22. ánh trăng phản chiếu vào mắt quỷ
V(1903, f => {
  box(-300, -300, 1700, 2600, 0, '#10142a', 0); box(-300, 1250, 1700, 900, 0, '#2a2836', 8);
  ZWIN(860, 620, 1.1, true); ZMOON(860, 600, .6);
  const p = prog(f, 1903, 1949), q = prog(f, 1949, 1982);
  ctx.globalAlpha = .25 + .2 * p; poly([[800, 640], [920, 640], [560, 1090], [440, 1090]], '#fff1a6', 0); ctx.globalAlpha = 1;
  ZCOIN(500, 1130, 1.3 * pop(f, 1905), f * .05);
  ZBED(560, 1330, 1.05, f, {});
  ZQUY(190, 1330, .8, f, { scared: q > 0, look: 1 });
  if (q > 0) { ctx.globalAlpha = .5 * Math.sin(q * Math.PI) + .2; poly([[500, 1130], [250, 700], [310, 690]], '#fff1a6', 0); ctx.globalAlpha = 1; burst(215, 700, 150, q); }
  G(540, 360, K(f, 1903, 4), 'ÁNH TRĂNG', '#fff6e6', 76);
  big('LÓE VÀO MẮT', 540, 500, K(f, 1949, 4), 100, '#ffe45e', .02);
});
// 23. giật mình bỏ chạy
V(1999, f => {
  ZNIGHT(f);
  const p = easeOut(prog(f, 1999, 2044));
  ZHOUSE(300, 1290, .9, true);
  ZQUY(lerp(560, 1160, p), 1330, .8, f, { scared: true, sweat: true, armsUp: true, look: 1 });
  for (let i = 0; i < 4; i++) { ctx.globalAlpha = .4 * (1 - i / 4); ell(lerp(500, 1100, p) - i * 60, 1300 - i * 6, 40, 20, '#fff6e6', 0); ctx.globalAlpha = 1; }
  big('CHẠY!', 540, 420, K(f, 1999, 4), 220, '#ffe45e', -.04);
});
// 24. sáng ra
V(2044, f => {
  ZDAY(f);
  ZHOUSE(540, 1290, 1.3, false);
  NA(150, 1330, .95, { expr: 'happy', arms: 'up', f });
  TI(930, 1330, .95, { expr: 'happy', arms: 'up', f });
  G(540, 340, K(f, 2044, 4), 'SÁNG RA', '#fff6e6', 100);
  G(540, 500, K(f, 2095, 4), 'CON VẪN NGỦ NGON', '#c9f0c0', 62);
});
// 25. họ kể: tiền giấy đỏ đuổi quỷ
V(2138, f => {
  ZDAY(f);
  for (let i = 0; i < 3; i++) NA(150 + i * 260 - (i > 1 ? 0 : 0), 1330, .62 + (i === 0 ? .1 : 0), { expr: 'shock', arms: i === 1 ? 'clap' : 'hang', f, seed: i });
  TI(900, 1330, .95, { expr: 'happy', arms: 'point', f });
  at(540, 800, pop(f, 2142), () => { ell(0, 0, 250, 190, '#fff6e6', 10); poly([[120, 170], [200, 270], [40, 200]], '#fff6e6', 10); ZENV(-110, 0, 1.1, 0); words('>', 20, 0, 90, '#e8484c', 8); ZQUY(130, 100, .38, f, { scared: true }); });
  G(540, 340, K(f, 2138, 4), 'TIỀN TRONG GIẤY ĐỎ', '#ffe45e', 60);
});
// 26. bản kể khác: không phải tiền thường
V(2259, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  ZBOOK(300, 900, 1.5 * pop(f, 2262), 'BẢN KHÁC', '#8fa7c0', -.04);
  ZCOIN(780, 880, 2.2 * pop(f, 2289), f * .03);
  words('?', 780, 700, 150, '#ffe45e', 20);
  TI(540, 1330, .6, { expr: 'smug', arms: 'think', f });
  big('KHÔNG PHẢI', 540, 360, K(f, 2259, 4), 110, '#fff6e6', -.02);
  big('TIỀN THƯỜNG', 540, 500, K(f, 2289, 4), 110, '#ffe45e', .02);
});
// 27. tám vị tiên hóa đồng tiền
V(2343, f => {
  ZNIGHT(f);
  const m = prog(f, 2377, 2412);
  for (let i = 0; i < 8; i++) {
    const a = Math.PI + i * Math.PI / 7, x = 540 + Math.cos(a) * 400, y = 1010 + Math.sin(a) * 340, k = pop(f, 2346 + i * 3);
    if (m < .5 * (1 + i / 8)) at(x, y, k, () => { ell(0, 0, 46, 54, '#efe2c0', 7); ell(0, -62, 40, 12, 'rgba(255,230,120,.0)', 5); ctx.beginPath(); ctx.ellipse(0, -72, 40, 12, 0, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = '#ffd24a'; ctx.stroke(); for (const d of [-1, 1]) ell(d * 16, -4, 5, 7, INK, 0); limb([[-12, 20], [0, 28], [12, 20]], INK, 5); });
    else { ZCOIN(x, y, 1.3 * pop(f, 2377 + i * 3, 8), f * .04); }
  }
  TI(540, 1330, .8, { expr: 'shock', arms: 'up', f });
  G(540, 340, K(f, 2343, 4), '8 VỊ TIÊN', '#fff6e6', 100);
  G(540, 500, K(f, 2377, 4), 'HÓA THÀNH TIỀN', '#ffe45e', 62);
});
// 28. từ đó người lớn cho trẻ bao đỏ
V(2431, f => {
  ZDAY(f);
  TI(220, 1330, 1.0, { expr: 'happy', arms: 'point', f });
  at(840, 1330, 1, () => { ell(0, -170, 64, 64, SKIN, 8); ell(0, -222, 64, 30, '#2f2430', 6); box(-56, -105, 112, 105, 22, '#6e8fb0', 8); for (const d of [-1, 1]) ell(d * 22, -172, 9, 11, INK, 0); limb([[-22, -142], [0, -128], [22, -142]], INK, 6); });
  const [ex, ey] = [lerp(420, 740, easeOut(prog(f, 2462, 2527))), lerp(900, 1100, easeOut(prog(f, 2462, 2527)))];
  ZENV(ex, ey, 1.2, Math.sin(f * .15) * .1);
  G(540, 340, K(f, 2431, 4), 'NGƯỜI LỚN CHO TRẺ', '#fff6e6', 62);
  big('BAO ĐỎ', 540, 520, K(f, 2494, 4), 140, '#ffe45e', -.02);
});
// 29. áp tuế tiền
V(2544, f => {
  ZROOM('#2f2c4a', '#4a3a3c', 1300);
  at(540, 640, pop(f, 2548), () => { box(-380, -150, 760, 300, 30, '#fff6e6', 11); words('ÁP TUẾ TIỀN', 0, 0, 100, INK); });
  const k = pop(f, 2592, 8);
  at(540, 960, k, () => { ZENV(-170, 0, 1.0, -.1); words('>', 0, 0, 90, '#ffe45e', 8); ZQUY(190, 120, .38, f, { scared: true, sweat: true }); });
  G(540, 440, K(f, 2592, 4), 'TIỀN DẸP QUỶ NĂM', '#ffe45e', 56);
  TI(160, 1330, .6, { expr: 'smug', arms: 'thumb', f });
});
// 30. trò chơi chữ
V(2654, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  TI(540, 1330, .8, { expr: 'smug', arms: 'think', f });
  at(540, 660, pop(f, 2658), () => { box(-380, -130, 760, 260, 36, '#fff6e6', 10); words('NĂM = QUỶ', 0, -40, 100, INK); words('NĂM = NĂM', 0, 62, 100, '#a8663c'); });
  words('?', 900, 560, 200, '#ffe45e', 24);
  big('TRÒ CHƠI CHỮ', 540, 380, K(f, 2654, 4), 110, '#ffe45e', -.02);
});
// 31. tiễn năm cũ
V(2707, f => {
  ZNIGHT(f);
  const p = easeOut(prog(f, 2738, 2788));
  at(lerp(800, 900, p), 1040 - p * 170, .95 - p * .3, () => { box(-210, -230, 420, 460, 24, '#fff6e6', 11); box(-210, -230, 420, 90, 24, '#c23b3f', 11); words('NĂM CŨ', 0, -184, 56, '#fff6e6'); });
  ZQUY(160, 1330, .7, f, { look: 1, arm: .6 });
  TI(400, 1330, .8, { expr: 'happy', arms: 'wave', f });
  G(540, 360, K(f, 2707, 4), 'QUỶ TÊN LÀ NĂM', '#fff6e6', 62);
  big('TIỄN NĂM CŨ', 540, 520, K(f, 2738, 4), 120, '#ffe45e', .02);
});
// 32. bao lì xì từ lúc nào, truyện không nói
V(2804, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  ZBOOK(280, 920, 1.7, 'TRUYỆN', '#d9a066', -.04);
  ZENV(760, 900, 2.0 * pop(f, 2808), Math.sin(f * .1) * .05);
  words('?', 790, 680, 130, '#ffe45e', 18); words('?', 120, 640, 110, '#ffe45e', 14);
  TI(540, 1330, .6, { expr: 'shock', arms: 'shrug', f });
  G(540, 350, K(f, 2804, 4), 'TỪ LÚC NÀO?', '#fff6e6', 80);
  G(540, 510, K(f, 2866, 4), 'TRUYỆN KHÔNG NÓI', '#ffe45e', 60);
});
// 33. kể lại như một truyền thuyết
V(2913, f => {
  ZROOM('#e8dcc0', '#b9996f', 1300);
  ZBOOK(540, 880, 2.0, 'QUỶ NĂM', '#d9a066', Math.sin(f * .08) * .03);
  const k = pop(f, 2920, 8); if (k > 0) at(540, 700, k, () => { box(-330, -80, 660, 160, 24, '#c23b3f', 11); words('TRUYỀN THUYẾT', 0, 4, 80, '#fff6e6'); }, -.08);
  TI(110, 1330, .7, { expr: 'happy', arms: 'thumb', f });
  big('CHỈ KỂ LẠI', 540, 380, K(f, 2913, 4), 120, '#ffe45e', -.02);
});
// 34. kết: thức tới mấy giờ
V(2976, f => {
  ZROOM('#2f2c4a', '#4a3a3c', 1300);
  ZWIN(900, 850, 1.0, true); ZMOON(900, 830, .55);
  ZDIAL(220, 900, 1.0 * pop(f, 2980), f * .03);
  TI(540, 1330, .75, { expr: 'smug', arms: 'think', f });
  words('?', 700, 760, 220, '#ffe45e', 24);
  big('THỨC TỚI', 540, 330, K(f, 2976, 4), 150, '#fff6e6', -.02);
  big('MẤY GIỜ?', 540, 500, K(f, 2988, 4), 150, '#ffe45e', .02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [1770, 1803, 1999]);
