const TOTAL = 2476;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 76, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 130 : 134); if (l2) ctx.fillText(l2, 44, 196); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZOFFICE = (f, wall = '#dfe3ea', floor = '#9aa3b2', fy = 1300) => { ZROOM(wall, floor, fy); box(120, 560, 260, 300, 10, '#cfeaff', 9); box(150, 590, 90, 240, 0, 'rgba(255,255,255,.45)', 0); box(700, 640, 200, 150, 8, '#fff6e6', 8); for (let i = 0; i < 3; i++) limb([[725, 680 + i * 38], [875 - (i % 2) * 60, 680 + i * 38]], '#8a909c', 8); };
const ZCITY = (f, top = '#2f3560', bot = '#6a5a9c', lit = 1, drift = 0) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 9; i++) { const x = -60 + i * 140 - (f * drift) % 140, h = 300 + rnd(i % 9 + 3) * 520; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 14; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (wy < 1220 && rnd((i % 9) * 20 + k) < lit) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZBUB = (x, y, w, lines, col, s = 1, size = 54) => { if (s > 0) at(x, y, s, () => { const h = size * 1.35 * lines.length + 50; box(-w / 2, -h / 2, w, h, 44, col, 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.3 + 3, size, INK)); }); };
const ZSIL = (x, y, s, col = '#3a4152', boss = 0) => at(x, y, s, () => { box(-56, -200, 112, 200, 44, col, 8); ell(0, -250, 52, 56, col, 8); if (boss) { poly([[-14, -196], [14, -196], [8, -120], [-8, -120]], '#c0392b', 5); } });
const ZHP = (x, y, s, f = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, 0, 76, Math.PI, TAU); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); for (const d of [-1, 1]) box(d * 76 - 20, -22, 40, 70, 16, '#4a5a78', 7); });
const ZCABIN = (x, y, s, f, ti, mood = 'happy', tiS = .8) => { at(x, y, s, () => { box(-330, -700, 660, 700, 14, '#6d4a36', 10); }); at(x, y, s, () => { box(-290, -660, 580, 560, 10, 'rgba(160,215,245,.55)', 6); }); TI(x - 40 * s, y - 20 * s, tiS * s, { expr: mood, arms: 'hold', f }); at(x - 40 * s, y - 20 * s, tiS * s, () => ZHP(0, -566 + 10)); at(x, y, s, () => { box(-290, -660, 580, 560, 10, 'rgba(170,225,250,.30)', 6); limb([[-230, -600], [-130, -520]], 'rgba(255,255,255,.55)', 16); limb([[-190, -610], [-110, -545]], 'rgba(255,255,255,.4)', 10); box(-310, -130, 620, 130, 8, '#a8663c', 10); ell(-170, -150, 20, 20, '#2f2430', 5); box(-176, -190, 12, 40, 3, '#2f2430', 3); box(-330, -740, 660, 50, 12, '#8a5233', 9); box(-170, -706, 340, 40, 8, '#fff6e6', 7); words('CABIN', 0, -686, 36, INK); }); };
const ZWAVE = (x, y, f, dir = 1, n = 3, col = '#ffe45e') => { for (let i = 0; i < n; i++) { const p = ((f * .03 + i / n) % 1); ctx.save(); ctx.globalAlpha = 1 - p; ctx.beginPath(); ctx.arc(x, y, 40 + p * 150, dir > 0 ? -.9 : Math.PI - .9, dir > 0 ? .9 : Math.PI + .9); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); } };
const ZSCRIB = (x0, y0, x1, y1, p, col = '#e8484c', w = 14) => { const pts = []; const n = 70; for (let i = 0; i <= n * p; i++) { const t = i / n; pts.push([lerp(x0, x1, t) + Math.sin(t * TAU * 5) * 60 * Math.sin(t * Math.PI), lerp(y0, y1, t) + Math.cos(t * TAU * 5) * 70 * Math.sin(t * Math.PI)]); } if (pts.length > 1) limb(pts, col, w); };
const ZCHAT = (x, y, s, rows, f, a) => at(x, y, s, () => { box(-330, -400, 660, 800, 50, '#2f2430', 11); box(-300, -340, 600, 720, 24, '#f1ece0', 0); box(-300, -340, 600, 90, 24, '#5a7a9a', 0); words('NHÓM CHAT', 0, -296, 46, '#fff6e6'); rows.forEach((r, i) => { const q = pop(f, a + i * 14); if (q > 0) { const L = r[0] === 'L', w = r[2] || 400; at(L ? -300 + w / 2 + 20 : 300 - w / 2 - 20, -170 + i * 140, q, () => { box(-w / 2, -50, w, 100, 30, L ? '#d9dee8' : '#f0c870', 7); words(r[1], 0, 4, r[3] || 40, INK); }); } }); });
const ZCARD2 = (x, y, s, head, txt, col, headcol) => { if (s > 0) at(x, y, s, () => { box(-350, -150, 700, 300, 30, col, 10); box(-350, -150, 700, 84, 30, headcol, 10); words(head, 0, -108, 50, '#fff6e6'); const L = Array.isArray(txt) ? txt : [txt]; L.forEach((t, i) => words(t, 0, 36 + (i - (L.length - 1) / 2) * 62, L.length > 1 ? 50 : 56, headcol === '#c23b3f' ? '#fff6e6' : INK)); }); };
const ZGHOST = (x, y, s, f) => at(x, y + Math.sin(f * .1) * 16, s, () => { ctx.globalAlpha = .8; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-90, -120); ctx.bezierCurveTo(-90, -240, 90, -240, 90, -120); ctx.lineTo(90, 0); for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(90 - i * 45 - 22, -40 + (i % 2 ? 0 : 36), 90 - (i + 1) * 45, 0); ctx.closePath(); paint('#e9ecf4', 8); ctx.globalAlpha = 1; ell(-32, -140, 12, 16, INK, 0); ell(32, -140, 12, 16, INK, 0); ell(0, -96, 16, 22, INK, 0); });
const ZFILE = (x, y, s, rot = 0) => at(x, y, s, () => { box(-110, -140, 220, 280, 14, '#f0c870', 9); box(-110, -170, 100, 40, 10, '#e0b058', 8); for (let i = 0; i < 4; i++) limb([[-70, -60 + i * 44], [70 - (i % 2) * 40, -60 + i * 44]], '#8a909c', 10); }, rot);
const ZICE = (x, y, s, f) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-90, -190); ctx.lineTo(90, -190); ctx.lineTo(66, 0); ctx.lineTo(-66, 0); ctx.closePath(); paint('rgba(190,230,250,.7)', 9); for (const [dx, dy, r] of [[-30, -120, 0], [20, -140, .4], [30, -70, -.3], [-20, -50, .2]]) box(dx - 28, dy - 28, 56, 56, 8, 'rgba(255,255,255,.8)', 5); limb([[40, -190], [80, -270]], '#e8484c', 12); });
const ZBAG = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, 0, 100, 130, '#6fb0d8', 9); box(-34, -170, 68, 50, 12, '#a8663c', 8); ell(-34, -40, 24, 36, 'rgba(255,255,255,.45)', 0); for (let i = 0; i < 3; i++) limb([[-50 + i * 50, 20], [-50 + i * 50, 70]], '#fff6e6', 8); }, rot);
const ZCAL = (x, y, s, f, a) => at(x, y, s, () => { box(-300, -250, 600, 500, 24, '#fff6e6', 10); box(-300, -250, 600, 80, 24, '#c23b3f', 10); words('LỊCH', 0, -210, 48, '#fff6e6'); for (let i = 0; i < 3; i++) { const q = pop(f, a + i * 14); box(-250, -130 + i * 100, 500 * Math.max(.01, q), 76, 14, i === 2 ? '#ffe45e' : '#d9dee8', 7); if (q > .6) words(['HỌP', 'HỌP', 'ĂN TRƯA'][i], -250 + 250 * q - 0, -92 + i * 100, 44, INK); } });
const ZSTONE = (x, y, s, rot = 0) => at(x, y, s, () => { poly([[-110, 0], [-130, -80], [-70, -150], [40, -160], [120, -90], [110, 0]], '#8a909c', 9); poly([[-60, -120], [-20, -60]], null, 6, true); }, rot);
const ZBALLOON = (x, y, s, f) => at(x, y, s, () => { ell(0, 0, 90, 110, '#ffe45e', 9); ctx.beginPath(); ctx.arc(0, 10, 44, .15, Math.PI - .15); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ell(-28, -20, 8, 10, INK, 0); ell(28, -20, 8, 10, INK, 0); limb([[0, 108], [8, 160], [-8, 210]], INK, 5); });
const ZSTAMP = (x, y, s, t, col = '#c23b3f', rot = -.08) => at(x, y, s, () => { ctx.font = '900 70px Arial'; const w = ctx.measureText(t).width + 60; box(-w / 2, -60, w, 120, 20, null, 10); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.strokeRect(-w / 2, -60, w, 120); words(t, 0, 4, 70, col); }, rot);

// ---------- cảnh ----------
// 1. móc: buồng kính phiên dịch
V(0, f => {
  ZOFFICE(f, '#d6dbe6', '#9aa3b2');
  box(-300, 1100, 1700, 40, 0, 'rgba(0,0,0,.08)', 0);
  ZSIL(150, 1330, .75, '#3a4152'); ZSIL(380, 1330, .7, '#4a5265');
  ZWAVE(300, 1050, f, 1, 3);
  ZCABIN(760, 1330, 1.0, f, 1, 'happy', .78);
  const s = 1 + .03 * Math.sin(f * .3);
  big('DỊCH CABIN', 540, 330, s, 150, '#fff6e6', -.03);
  big('LÀ GÌ?', 540, 520, s, 140, '#ffe45e', .02);
});
// 2. thêm một nghĩa nữa
V(112, f => {
  sunburst(f, '#6f84a6', '#8196b6');
  const q = pop(f, 118), p = prog(f, 112, 140);
  ZCABIN(lerp(760, 250, p), lerp(1330, 1000, p) + 0, lerp(1.0, .5, p), f, 1, 'happy', .78);
  ZCHAT(760, 900, 1.0 * pop(f, 130), [['L', 'dịch giúp mình với', 380], ['R', 'ý là sao?', 280], ['L', '???', 200]], f, 140);
  big('NGHĨA MỚI', 540, 330, K(f, 114, 6), 150, '#fff6e6', -.03);
  const sp = pop(f, 176); for (let i = 0; i < 4; i++) at(790 + (i - 1.5) * 30, 560 - i * 16, sp, () => star(0, 0, 26 + i * 6, '#ffe45e', 4));
});
// 3. Theo Tuổi Trẻ: giải mã ý thật
V(228, f => {
  ZOFFICE(f, '#e3e0d4', '#a9a08e');
  const p = prog(f, 254, 304);
  ZBUB(250, 700, 380, ['...vòng vo...'], '#e8e4d9', pop(f, 232), 46);
  ZSCRIB(250, 800, 560, 1000, p);
  ZCABIN(700, 1330, .8, f, 1, 'smug', .78);
  const q = pop(f, 310); if (q > 0) { limb([[860, 760], [860, 900]], '#ffe45e', 12 * q); at(790, 640, q, () => { box(-230, -80, 460, 160, 40, '#c9f0c0', 9); words('Ý THẬT', 0, 6, 80, INK); }); }
  G(540, 410, K(f, 232, 8), 'GIẢI MÃ', '#ffe45e', 84);
  ZSRC(f, 228, 369, 'báo Tuổi Trẻ');
});
// 4. người yêu nói một đằng, sếp nói bóng gió
V(369, f => {
  ZROOM('#e6e0e8', '#a89cae', 1300);
  ZSIL(250, 1330, .95, '#7a4a6a');
  ZSIL(840, 1330, 1.1, '#3a4152', 1);
  const a = pop(f, 372), b = pop(f, 405);
  ZBUB(250, 820, 400, ['♥ ... ♥'], '#fff6e6', a, 60); ZBUB(820, 760, 420, ['...?...'], '#fff6e6', b, 60);
  G(250, 460, a, 'NGƯỜI YÊU', '#f7c0cc', 56); G(830, 410, b, 'SẾP', '#d9dee8', 70);
  at(540, 1000, 1, () => { limb([[-30, 0], [30, 0]], '#e8484c', 0); });
  if (f > 380) ZWAVE(250 + 140, 900, f, 1, 2, '#e8484c');
});
// 5. mở nhóm chat
V(447, f => {
  sunburst(f, '#6f84a6', '#8196b6');
  TI(240, 1330, .9, { expr: 'strain', arms: 'hold', f });
  ZCHAT(700, 860, 1.0, [['L', 'câu này nghĩa là gì', 400], ['R', 'ai dịch giúp mình', 380, 38], ['L', '???', 200]], f, 456);
  const q = pop(f, 500); if (q > 0) at(700, 380, q, () => { box(-300, -80, 600, 160, 40, '#fff6e6', 9); words('AI DỊCH GIÚP?', 0, 6, 70, INK); });
  big('?', 220, 520, 1 + .05 * Math.sin(f * .3), 220, '#ffe45e', -.05);
});
// 6. thử làm phiên dịch viên
V(555, f => {
  ZOFFICE(f, '#dfe3ea', '#9aa3b2');
  ZCABIN(540, 1340, .95, f, 1, 'smug', .78);
  const s = K(f, 560, 8); G(540, 420, s, 'BA CÂU CÔNG SỞ', '#ffe45e', 70);
  const q = pop(f, 660); if (q > 0) { G(540, 560, q, 'VÍ DỤ TỰ NGHĨ', '#fff6e6', 64); }
  for (let i = 0; i < 3; i++) at(150 + i * 390, 960 + Math.sin(f * .1 + i) * 10, pop(f, 610 + i * 12), () => { ell(0, 0, 70, 70, '#fff6e6', 9); words(String(i + 1), 0, 4, 90, INK); });
});
// câu nói
const ZQUOTE = (f, a, q, n1, n2, t1, t2, setup) => {
  ZOFFICE(f, '#dfe3ea', '#9aa3b2');
  const boss = pop(f, a + 4);
  ZSIL(130, 1330, .8 * Math.max(.001, boss), '#3a4152', 1);
  const bq = pop(f, a + 18); ZBUB(540, 560, 800, q, '#fff6e6', bq, 54);
  setup && setup(f, a);
  ZCARD2(540, 880, f < t2 ? pop(f, t1) : 0, 'NGHĨA THƯỜNG', n1, '#d8ecd2', '#4c9a72');
  ZCARD2(540, 880, pop(f, t2), 'NGHĨA DỊCH CABIN', n2, '#f0d2c8', '#c23b3f');
};
V(762, f => {
  ZQUOTE(f, 762, ['"Em cứ làm thử xem."'], 'sếp tin tưởng em', ['làm hỏng thì', 'em chịu'], 824, 887);
  TI(920, 1330, .62, { expr: f >= 887 ? 'shock' : 'happy', arms: f >= 887 ? 'shrug' : 'thumb', f });
  if (f >= 895) sweat(930, 940, f);
  G(540, 410, K(f, 762, 6), 'CÂU 1', '#ffe45e', 80);
});
V(957, f => {
  ZQUOTE(f, 957, ['"Cái này mình sẽ cân nhắc."'], 'sếp đang suy nghĩ', ['chắc là không,', 'sếp chưa muốn nói'], 1024, 1087);
  TI(920, 1330, .62, { expr: f >= 1087 ? 'flat' : 'happy', arms: f >= 1140 ? 'shrug' : 'hang', f });
  G(540, 410, K(f, 957, 6), 'CÂU 2', '#ffe45e', 80);
  if (f >= 1087) at(860, 900, pop(f, 1107), () => { ell(0, 0, 70, 70, '#fff6e6', 9); words('✖', 0, 4, 80, '#c23b3f'); });
});
V(1191, f => {
  ZQUOTE(f, 1191, ['"Dự án này bàn tiếp', 'sau Tết nhé."'], 'sau Tết bàn', ['bạn vừa gặp', 'một dự án ma'], 1261, 1315);
  TI(920, 1330, .62, { expr: f >= 1340 ? 'shock' : 'happy', arms: 'hang', f });
  if (f >= 1340) ZGHOST(540, 1300, .5 * pop(f, 1340), f);
  G(540, 410, K(f, 1191, 6), 'CÂU 3', '#ffe45e', 80);
});
// 8. dự án ma
V(1394, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .35, .2);
  ZGHOST(540, 1000, 2.0, f);
  big('DỰ ÁN MA', 540, 360, 1 + .03 * Math.sin(f * .3), 160, '#fff6e6', -.03);
  const q = pop(f, 1494);
  at(540, 1180, q, () => { for (let i = 0; i < 3; i++) { box(-220, -40 + i * 0, 440, 70, 14, '#d9dee8', 7); } });
  if (q > 0) { ZFILE(200, 1200, .6 * q, -.2); ZFILE(880, 1220, .6 * q, .2); }
  const t = prog(f, 1500, 1540); if (t > 0) { ctx.save(); ctx.beginPath(); ctx.arc(540, 1160, 140, -Math.PI / 2, -Math.PI / 2 + TAU * ((f * .02) % 1)); ctx.lineWidth = 22; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  ZSRC(f, 1394, 1558, 'báo Tuổi Trẻ');
  if (f > 1472) G(540, 600, pop(f, 1476), 'NÓI MÃI KHÔNG LÀM', '#ffe45e', 62);
});
// 9. ủ tê
V(1558, f => {
  ZROOM('#cfdde8', '#8fa7b8', 1300);
  big('Ủ TÊ', 540, 360, K(f, 1560, 6), 200, '#fff6e6', -.03);
  ZICE(240, 1200, 1.2, f); ZBAG(840, 1100, 1.2, .2);
  const q = pop(f, 1640);
  TI(540, 1330, .85, { expr: f > 1640 ? 'flat' : 'strain', arms: 'hang', f });
  if (q > 0) { at(540, 700, q, () => { box(-340, -70, 680, 140, 30, '#fff6e6', 9); const lev = 1 - prog(f, 1650, 1730); box(-300, -26, 600 * Math.max(.02, lev), 52, 20, '#c23b3f', 0); words('ĐAU', -250, -2, 36, INK); }); }
  if (f >= 1695) G(540, 560, pop(f, 1698), 'KHÔNG CÒN THẤY ĐAU', '#fff6e6', 58);
});
// 10. ba lần góp ý, ghi lịch ăn trưa
V(1747, f => {
  ZOFFICE(f, '#dfe3ea', '#9aa3b2');
  if (f < 1823) {
    for (let i = 0; i < 3; i++) { const q = pop(f, 1752 + i * 18); ZBUB(i % 2 ? 780 : 300, 560 + i * 170, 380, ['góp ý!'], '#fff6e6', q, 56); }
    TI(540, 1330, .85, { expr: 'flat', arms: 'hang', f }); at(540, 1330, .85, () => { /* gật đầu */ });
    G(540, 410, K(f, 1747, 6), 'BA LẦN GÓP Ý', '#ffe45e', 70);
  } else {
    ZCAL(540, 680, pop(f, 1823), f, 1830);
    TI(540, 1330, .62, { expr: 'happy', arms: 'thumb', f });
    G(540, 300, K(f, 1823, 6), 'GHI NHẬN', '#c9f0c0', 70);
  }
});
// 11. vui khi nói, hơi thật
V(1884, f => {
  ZROOM('#f0e6d6', '#c9b08a', 1300);
  if (f < 1915) { TI(540, 1330, .9, { expr: 'happy', arms: 'clap', f }); big('VUI', 540, 450, K(f, 1886, 6), 260, '#ffe45e', -.04); }
  else { TI(540, 1330, .9, { expr: 'smug', arms: 'cross', f }); big('NHƯNG', 540, 420, K(f, 1915, 6), 140, '#fff6e6', -.03); big('HƠI THẬT', 540, 590, K(f, 1930, 6), 150, '#ffe45e', .02); }
});
V(1953, f => {
  ZROOM('#dfe6f0', '#a0aec0', 1300);
  const p = prog(f, 1986, 2024), lift = p * 160;
  ZSTONE(540, 1230 - lift, 1.5, 0);
  for (let i = 0; i < 3; i++) ZBALLOON(300 + i * 240, 720 - lift * 1.4 + Math.sin(f * .1 + i) * 10, .7 + .1 * (i % 2), f);
  limb([[540, 1230 - lift - 170], [540, 740 - lift * 1.4]], INK, 5);
  TI(150, 1330, .8, { expr: 'happy', arms: 'up', f });
  big('CƯỜI', 540, 330, K(f, 1955, 6), 170, '#ffe45e', -.03);
  if (f > 1986) G(540, 1180 - lift, pop(f, 1990), 'CHỊU ĐỰNG', '#fff6e6', 54);
});
// 12. hỏi một câu
V(2042, f => {
  ZCITY(f, '#4a5a78', '#8a98b0', .4, .1);
  for (let i = 0; i < 10; i++) { const q = pop(f, 2046 + i * 3); const x = 150 + (i % 5) * 195, y = 640 + Math.floor(i / 5) * 190; at(x, y, q, () => { ell(0, 0, 70, 70, '#fff6e6', 8); words('?', 0, 4, 90, '#c23b3f'); }); if (f > 2090 && i < 10) at(x, y, 1, () => limb([[-50, -50], [50, 50]], 'rgba(194,59,63,.8)', 12)); }
  const q = pop(f, 2094); if (q > 0) at(540, 1000, q, () => { ell(0, 0, 140, 140, '#c9f0c0', 12); words('?', 0, 6, 190, INK); });
  G(540, 410, K(f, 2042, 6), 'ĐOÁN MƯỜI CÂU?', '#fff6e6', 66);
  TI(240, 1330, .6, { expr: 'strain', arms: 'think', f });
  if (f > 2094) G(790, 1180, pop(f, 2096), 'HỎI MỘT CÂU', '#c9f0c0', 66);
});
V(2123, f => {
  sunburst(f, '#6f84a6', '#8196b6');
  TI(240, 1330, .9, { expr: 'happy', arms: 'hold', f });
  ZBUB(600, 700, 900, ['"Ý sếp là cái này phải', 'xong trước thứ Sáu,', 'đúng không ạ?"'], '#fff6e6', pop(f, 2125), 62);
  ZSIL(840, 1330, 1.0, '#3a4152', 1);
  const q = pop(f, 2190); if (q > 0) at(840, 1010, q, () => { ell(0, 0, 60, 60, '#c9f0c0', 8); words('✔', 0, 4, 80, '#1f7a43'); });
});
// 13. không cần dịch cabin
V(2214, f => {
  ZOFFICE(f, '#dfe3ea', '#9aa3b2');
  ZCABIN(540, 1330, 1.0, f, 0, 'flat', .78);
  const q = pop(f, 2230); if (q > 0) at(540, 900, q, () => { limb([[-260, -260], [260, 260]], '#c23b3f', 30); limb([[260, -260], [-260, 260]], '#c23b3f', 30); });
  G(540, 410, K(f, 2216, 6), 'KHÔNG CẦN DỊCH', '#ffe45e', 76);
});
V(2278, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  TI(540, 1330, .9, { expr: 'smug', arms: 'hips', f });
  big('CAN ĐẢM', 540, 400, K(f, 2280, 6), 170, '#ffe45e', -.03);
  const q = pop(f, 2319); if (q > 0) { ZWAVE(740, 900, f, 1, 3, '#c9f0c0'); ZBUB(780, 740, 440, ['xin phép ạ'], '#fff6e6', q, 54); }
  const h = pop(f, 2290); at(210, 800, h, () => { ell(0, 0, 70, 70, '#e8484c', 9); words('♥', 0, 4, 90, '#fff6e6'); });
});
// 14. kết: câu hỏi
V(2370, f => {
  ZCITY(f, '#262a5c', '#5a4c8c', .5, .25);
  ZCABIN(250, 1330, .55, f, 0, 'flat', .78);
  for (let i = 0; i < 3; i++) { const x = 560 + (i % 2) * 280, y = 760 + i * 190; ZBUB(x, y + Math.sin(f * .08 + i) * 10, 440, [['"cân nhắc"', '"làm thử xem"', '"sau Tết"'][i]], '#fff6e6', pop(f, 2380 + i * 12), 50); }
  TI(250, 1330, .0001, {});
  big('AI DỊCH GIÚP?', 540, 400, K(f, 2372, 6), 120, '#ffe45e', -.02);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [112, 228, 369, 447, 555, 762, 957, 1191, 1394, 1558, 1747, 1953, 2042, 2214, 2370]);
