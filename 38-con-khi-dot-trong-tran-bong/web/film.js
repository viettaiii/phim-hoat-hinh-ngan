const SKN = '#f6c9a0';
const arrowTo = (x1, y1, x2, y2, col = '#e8484c', w = 22) => {
  limb([[x1, y1], [x2, y2]], col, w);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 70;
  poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6);
};
const CO = ['#f6b04a', '#f9c66a'], CG = ['#4c9a72', '#5aab80'], CB = ['#6fb0d8', '#82c0e4'], CP = ['#7d6bb0', '#8f7fc0'], CR = ['#e8484c', '#f06a6e'];
const sc = (a, b, c, fn) => [a, f => { const cam = zoom(f, a, b, 1.0, 1.05, 540, 900); sunburst(f, c[0], c[1]); view(cam, 1, () => fn(f, a)); }];
const tag = (x, y, s, t, col = '#fff6e6', size = 64, w = 520) => at(x, y, s, () => { box(-w / 2, -50, w, 100, 20, col, 8); big(t, 0, 4, 1, size, INK); });
const ring = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const head = (x, y, s, col = INK, hl = 0) => at(x, y, s, () => {
  if (hl) { ctx.globalAlpha = .55; ell(0, 0, 78, 82, '#ffe45e', 0); ctx.globalAlpha = 1; }
  ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, SKN, 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4);
});
const bar = (x, y, w, h, p, col = '#e8484c') => { box(x - w / 2, y - h / 2, w, h, h / 2, '#fff6e6', 8); if (p > .02) box(x - w / 2 + 4, y - h / 2 + 4, (w - 8) * Math.min(1, p), h - 8, (h - 8) / 2, col, 0); };
const check = (x, y, s, ok = 1) => big(ok ? '✔' : '✖', x, y, s, 150, ok ? '#fff0c9' : '#e8484c');
const cake = (x, y, s) => at(x, y, s, () => { box(-70, -10, 140, 80, 14, '#f4a6b8', 8); box(-70, -10, 140, 26, 10, '#fff6e6', 6); for (const i of [-40, 0, 40]) { box(i - 5, -50, 10, 40, 3, '#6fb0d8', 4); ell(i, -62, 8, 12, '#ffb020', 3); } });
const crowdPos = (i, cx, cy, gap = 120, cols = 6) => [cx + ((i % cols) - (cols - 1) / 2) * gap, cy + Math.floor(i / cols) * gap];
const HAIR = ['#2f2430', '#7a4a2a', '#a8663c', '#2f2430', '#5a3a22', '#2f2430'];
const crowd = (n, cx, cy, s = 1, gap = 120, cols = 6, hl = []) => { for (let i = 0; i < n; i++) { const [x, y] = crowdPos(i, cx, cy, gap, cols); head(x, y, s, HAIR[i % 6], hl.includes(i)); } };
const pairs = n => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) L.push([i, j]); return L; };

// ===== Video 38: con khi dot trong tran bong. Frames locked to work/phrases.json (3449 frames). =====
// Game time t = f - 560. Counting window: f 558..1308 (t -2..748). White ball: 12 passes (k = 0..11) at t = 16 + 62k, flight 24 frames.
const GW = TAU / 744, GFL = 24;
const GPL = [
  { cx: 330, cy: 930, ax: 190, ay: 120, mx: 1, my: 2, px: 0, py: .5, tm: 0, skin: '#f6c9a0', hair: '#2f2430' },
  { cx: 760, cy: 900, ax: 180, ay: 130, mx: 2, my: 1, px: 1.5, py: 2, tm: 0, skin: '#e8b88a', hair: '#7a4a2a' },
  { cx: 540, cy: 1090, ax: 300, ay: 90, mx: 1, my: 3, px: 3, py: 1, tm: 0, skin: '#c98a5a', hair: '#2f2430' },
  { cx: 540, cy: 860, ax: 280, ay: 80, mx: 1, my: 2, px: .8, py: 4, tm: 1, skin: '#f6c9a0', hair: '#5a3a22' },
  { cx: 250, cy: 1080, ax: 130, ay: 110, mx: 3, my: 1, px: 2, py: 0, tm: 1, skin: '#a8663c', hair: '#2f2430' },
  { cx: 830, cy: 1090, ax: 130, ay: 110, mx: 2, my: 3, px: 5, py: 2.5, tm: 1, skin: '#e8b88a', hair: '#a8663c' },
];
const GSEQ = [[0, 1, 2, 0, 2, 1, 0, 2, 1, 2, 0, 1], [0, 1, 2, 1, 0, 2, 1]], GPER = [62, 53], GOFF = [16, 31];
const gMod = (a, n) => ((a % n) + n) % n;
const gPos = (i, t) => { const p = GPL[i]; return [p.cx + p.ax * Math.cos(GW * p.mx * t + p.px), p.cy + p.ay * Math.sin(GW * p.my * t + p.py)]; };
const gHand = (i, t) => { const [x, y] = gPos(i, t); return [x + 46, y - 134]; };
function gBall(tm, t) {
  const seq = GSEQ[tm], n = seq.length, k = Math.floor((t - GOFF[tm]) / GPER[tm]), dt = t - GOFF[tm] - k * GPER[tm];
  const ia = tm * 3 + seq[gMod(k, n)], ib = tm * 3 + seq[gMod(k + 1, n)];
  if (dt >= GFL) return gHand(ib, t);
  const u = dt / GFL, a = gHand(ia, t), b = gHand(ib, t);
  return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - 90 * Math.sin(Math.PI * u)];
}
function gBallDraw(x, y, tm) {
  ell(x, y, 30, 30, tm ? '#3fb6b0' : '#f6803c', 7);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, 30, 0, TAU); ctx.clip();
  limb([[x - 30, y], [x + 30, y]], INK, 3); limb([[x, y - 30], [x, y + 30]], INK, 3); ctx.restore();
}
function gPlayer(x, y, s, i, t) {
  const p = GPL[i], white = p.tm === 0, shirt = white ? '#fff6e6' : '#2f2430', shorts = white ? '#9fb4d0' : '#2f2430';
  const ph = t * .22 + i * 1.7, bob = Math.abs(Math.sin(ph)) * 6, sw = Math.sin(ph) * 16;
  const bl = gBall(p.tm, t), bx = (bl[0] - x) / s, by = (bl[1] - y) / s, near = Math.hypot(bx - 0, by + 150) < 150;
  at(x, y, s, () => {
    shadow(0, 4, 62);
    limb([[-16, -78], [-16 + sw, -8]], shorts, 24); limb([[16, -78], [16 - sw, -8]], shorts, 24);
    ell(-16 + sw, -4, 18, 9, '#3b1f3f', 0); ell(16 - sw, -4, 18, 9, '#3b1f3f', 0);
    for (const d of [-1, 1]) { if (near) limb([[d * 30, -150 - bob], [bx, by]], p.skin, 17); else limb([[d * 32, -150 - bob], [d * 46, -92 - bob + d * sw * .6]], p.skin, 17); }
    box(-36, -184 - bob, 72, 112, 26, shirt, 7);
    if (!white) limb([[-22, -150 - bob], [22, -150 - bob]], '#e8484c', 6);
    ell(0, -218 - bob, 38, 40, p.skin, 7); ell(0, -240 - bob, 40, 24, p.hair, 6);
    ell(-13, -214 - bob, 5, 6, INK, 0); ell(13, -214 - bob, 5, 6, INK, 0); limb([[-9, -197 - bob], [0, -192 - bob], [9, -197 - bob]], INK, 4);
  });
}
function gGorilla(x, y, s, o = {}) {
  const sil = o.sil, C = sil ? INK : '#5b4b57', Lt = sil ? INK : '#9a8794', F = sil ? INK : '#dcbc9e';
  const walk = o.walk, bt = o.beat === undefined ? -1 : o.beat;
  const st = walk === undefined ? 0 : walk, bob = walk === undefined ? 0 : Math.abs(Math.sin(st)) * 9, l1 = walk === undefined ? 0 : Math.sin(st) * 20;
  ctx.save(); ctx.globalAlpha *= o.alpha === undefined ? 1 : o.alpha;
  at(x, y, s, () => {
    shadow(0, 6, 130);
    ell(-48 + l1, -34, 38, 42, C, 8); ell(48 - l1, -34, 38, 42, C, 8); ell(-52 + l1, -8, 44, 20, C, 8); ell(52 - l1, -8, 44, 20, C, 8);
    ell(0, -150 - bob, 120, 126, C, 9); ell(0, -132 - bob, 76, 88, Lt, 0);
    for (const d of [-1, 1]) {
      const sh = [d * 100, -205 - bob]; let hd = [d * 134, -80 - bob + d * l1 * .9];
      if (bt >= 0) { const q = Math.sin(bt * .62 + (d > 0 ? Math.PI : 0)); hd = q > 0 ? [d * 30, -178 - bob] : [d * 150, -250 - bob]; }
      else if (o.wave && d > 0) hd = [150, -300 + Math.sin(o.wave * .3) * 24];
      limb([sh, hd], C, 50); ell(hd[0], hd[1], 31, 31, C, 8);
    }
    if (bt >= 0 && Math.sin(bt * .62) * Math.sin(bt * .62 + Math.PI) < 0 && Math.abs(Math.sin(bt * .62)) < .3) for (const a of [-2.2, -1.57, -.95]) limb([[Math.cos(a) * 62, -170 + Math.sin(a) * 62], [Math.cos(a) * 100, -170 + Math.sin(a) * 100]], '#ffe45e', 8);
    ell(-77, -288 - bob, 21, 25, C, 7); ell(77, -288 - bob, 21, 25, C, 7); if (!sil) { ell(-77, -288 - bob, 10, 13, F, 0); ell(77, -288 - bob, 10, 13, F, 0); }
    ell(0, -292 - bob, 80, 72, C, 9); ell(0, -352 - bob, 46, 26, C, 7);
    if (!sil) {
      ell(0, -278 - bob, 58, 50, F, 0);
      for (const d of [-1, 1]) { ell(d * 25, -296 - bob, 11, 14, INK, 0); ell(d * 22, -301 - bob, 4, 4, '#fff', 0); ell(d * 41, -266 - bob, 13, 8, '#f4a6b8', 0); }
      limb([[-38, -322 - bob], [-14, -316 - bob]], INK, 5); limb([[38, -322 - bob], [14, -316 - bob]], INK, 5);
      ell(-7, -272 - bob, 4, 5, INK, 0); ell(7, -272 - bob, 4, 5, INK, 0);
      if (bt >= 0 || o.wave) ell(0, -248 - bob, 15, 11, '#8a2f45', 4); else limb([[-17, -252 - bob], [0, -243 - bob], [17, -252 - bob]], INK, 5);
    }
  });
  ctx.restore();
}
function gGorPos(t) {
  if (t < 320 || t >= 560) return null;
  const Y = 1010, CX = 560;
  if (t < 400) return { x: lerp(1230, CX, (t - 320) / 80), y: Y, o: { walk: t * .35 } };
  if (t < 480) return { x: CX, y: Y, o: { beat: t - 400 } };
  return { x: lerp(CX, -230, (t - 480) / 80), y: Y, o: { walk: t * .35 } };
}
function gGym(f) {
  box(-100, -100, 1300, 840, 0, '#8cc4e0', 0);
  for (let i = 0; i < 8; i++) box(-100 + i * 180, -100, 90, 840, 0, '#9ccee8', 0);
  limb([[-100, 640], [1200, 640]], '#6fa4c4', 14);
  for (let i = 0; i < 9; i++) poly([[i * 130 - 40, 610], [i * 130 + 30, 610], [i * 130 - 5, 690]], ['#e8484c', '#ffd24a', '#4c9a72'][i % 3], 5);
  box(-100, 700, 1300, 1400, 0, '#dba868', 0);
  for (let i = 0; i < 9; i++) { const y = 700 + i * i * 9 + i * 26; limb([[-100, y], [1200, y]], '#c48f54', 5); }
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.ellipse(540, 1000, 330, 150, 0, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(540, 740); ctx.lineTo(540, 1260); ctx.stroke(); ctx.restore();
}
function gGame(t, o = {}) {
  const it = [];
  for (const tm of (o.hl || [])) for (let i = tm * 3; i < tm * 3 + 3; i++) { const [x, y] = gPos(i, t); ell(x, y + 2, 84, 24, '#ffe45e', 0); }
  for (let i = 0; i < 6; i++) { const [x, y] = gPos(i, t); it.push([y, () => gPlayer(x, y, 1.2, i, t)]); }
  const g = o.gor === false ? null : gGorPos(t);
  if (g) it.push([g.y, () => gGorilla(g.x, g.y, .95, g.o)]);
  it.sort((a, b) => a[0] - b[0]).forEach(v => v[1]());
  for (const tm of [0, 1]) { const b = gBall(tm, t); gBallDraw(b[0], b[1], tm); }
}
const gTop = (f, a, lines, size = 64) => sign(540, 250, pop(f, a), lines, size);
const gFace = (x, y, s, o = {}) => at(x, y, s, () => {
  const lx = o.lx || 0, ly = o.ly || 0, hair = o.hair || '#2f2430';
  ell(0, -52, 80, 50, hair, 7); ell(0, 0, 80, 86, SKN, 7);
  for (const d of [-1, 1]) { ell(d * 30, -4, 21, 25, '#fff', 5); ell(d * 30 + lx * 9, -4 + ly * 9, 9, 11, INK, 0); limb([[d * 50, -42], [d * 14, -40 - (o.brow || 0)]], hair, 7); }
  if (o.glasses) { for (const d of [-1, 1]) ell(d * 30, -4, 31, 31, 'rgba(255,255,255,.3)', 6); limb([[-2, -4], [2, -4]], INK, 6); }
  if (o.mouth === 'o') ell(0, 44, 12, 15, '#8a2f45', 4); else if (o.mouth === 'flat') limb([[-16, 46], [16, 46]], INK, 5); else limb([[-24, 36], [0, 56], [24, 36]], INK, 6);
});
const gCloud = (x, y, w, h) => { ell(x, y, w, h, '#fff6e6', 8); for (let i = 0; i < 3; i++) ell(x - w * .2 + i * 26 - 30, y + h + 40 + i * 34, 22 - i * 5, 22 - i * 5, '#fff6e6', 6); };
const gRewind = (x, y, s, f) => at(x, y, s, () => { const k = Math.sin(f * .3) * 8; poly([[0 + k, 0], [60 + k, -44], [60 + k, 44]], '#fff0c9', 7); poly([[-62 + k, 0], [-2 + k, -44], [-2 + k, 44]], '#fff0c9', 7); });
const gKey = (x, y, s) => at(x, y, s, () => { ell(-70, 0, 46, 46, '#ffd24a', 9); ell(-70, 0, 18, 18, '#8cc4e0', 6); limb([[-24, 0], [110, 0]], '#ffd24a', 22); limb([[80, 8], [80, 50]], '#ffd24a', 18); limb([[112, 8], [112, 40]], '#ffd24a', 18); });
const gCar = (x, y, s) => at(x, y, s, () => { box(-130, -50, 260, 76, 24, '#e8484c', 8); box(-72, -108, 144, 64, 22, '#cfeaff', 8); ell(-66, 34, 32, 32, '#3b1f3f', 7); ell(66, 34, 32, 32, '#3b1f3f', 7); });
const gBrain = (x, y, s) => at(x, y, s, () => { ell(0, 0, 200, 150, '#f4a6b8', 10); for (let i = 0; i < 4; i++) limb([[-110 + i * 70, -90], [-90 + i * 70, 0], [-120 + i * 70, 90]], '#d9879c', 6); });
const gQ = (f, a, x, y, s) => big('?', x, y, pop(f, a), s, '#ffe45e', Math.sin(f * .2) * .06);
const gCnt = (f, t0, n, step, cb) => { for (let i = 0; i < n; i++) if (f >= t0 + i * step) cb(i); };
const gCourt = (a, fn) => [a, f => { gGym(f); fn(f); }];
film([
  // 0 hook
  [0, f => { sunburst(f, CP[0], CP[1]); sign(540, 330, 1, ['BẠN CHẮC MÌNH', 'THẤY HẾT?'], 104);
    for (const d of [-1, 1]) { ell(540 + d * 190, 840, 160, 180, '#fff', 9); ell(540 + d * 190 + Math.sin(f * .06) * 60, 850, 70, 80, INK, 0); ell(540 + d * 190 + Math.sin(f * .06) * 60 + 22, 822, 22, 22, '#fff', 0); }
    gGorilla(850, 1330, .62, { sil: true }); gBallDraw(250, 1250, 0); gBallDraw(330, 1290, 1); }],
  sc(95, 135, CO, f => { gTop(f, 97, ['THỬ MỘT', 'VIỆC NHÉ'], 100); TI(540, 1180, 1.0, { expr: 'happy', arms: 'point', f }); }),
  gCourt(135, f => { gGame(f - 560); gTop(f, 137, f < 160 ? ['CÓ SÁU NGƯỜI'] : ['CHIA LÀM HAI ĐỘI'], f < 160 ? 90 : 68);
    for (let i = 0; i < 6; i++) if (f >= 138 + i * 3) { const [x, y] = gPos(i, f - 560); big(String(i + 1), x, y - 290, pop(f, 138 + i * 3, 6), 70, '#fff0c9'); }
    if (f >= 188) tag(290, 395, pop(f, 188), 'ÁO TRẮNG', '#fff6e6', 56, 380); if (f >= 205) tag(790, 395, pop(f, 205), 'ÁO ĐEN', '#c9bcd8', 56, 380); }),
  gCourt(241, f => { gGame(f - 560); gTop(f, 243, f < 295 ? ['HAI ĐỘI CHUYỀN BÓNG'] : ['VIỆC CỦA BẠN', 'RẤT ĐƠN GIẢN'], f < 295 ? 60 : 70); }),
  gCourt(347, f => { gGame(f - 560, { hl: f >= 380 ? [0] : [] }); gTop(f, 349, f < 380 ? ['HÃY ĐẾM THẦM'] : ['ĐẾM SỐ LẦN CHUYỀN', 'CỦA ÁO TRẮNG'], f < 380 ? 80 : 60); if (f >= 400) big('1 2 3...', 540, 470, pop(f, 400), 100, '#fff0c9', -.02); }),
  gCourt(428, f => { gGame(f - 560, { hl: [0] }); gTop(f, 430, ['CHỈ ĐẾM', 'ÁO TRẮNG'], 76);
    if (f >= 440) for (let i = 0; i < 3; i++) { const [x, y] = gPos(i, f - 560); big('✔', x, y - 290, pop(f, 440 + i * 4), 90, '#9fe8b0'); }
    if (f >= 459) for (let i = 3; i < 6; i++) { const [x, y] = gPos(i, f - 560); big('✖', x, y - 290, pop(f, 462 + i * 3), 90, '#e8484c'); } }),
  gCourt(507, f => { gGame(f - 560, { hl: [0] }); gTop(f, 509, f < 538 ? ['SẴN SÀNG CHƯA?'] : ['BẮT ĐẦU!'], f < 538 ? 84 : 120); }),
  // 549-1308: counting window, no subtitles (25 s of silence)
  gCourt(549, f => { gGame(f - 560); gTop(f, 551, ['ĐẾM LẦN CHUYỀN BÓNG', 'CỦA ĐỘI ÁO TRẮNG'], 56);
    if (f < 600) big('BẮT ĐẦU!', 540, 470, pop(f, 551, 8), 110, '#ffe45e', -.03);
    const p = prog(f, 558, 1308); box(140, 1348, 800, 46, 23, '#fff6e6', 8); if (p > .02) box(146, 1354, 788 * p, 34, 17, p > .85 ? '#e8484c' : '#6fd08c', 0); }),
  gCourt(1308, f => { gGame(748); gTop(f, 1308, ['ĐẾM XONG!'], 100); big('DỪNG LẠI!', 540, 520, pop(f, 1316, 6), 150, '#e8484c', -.04); }),
  sc(1346, 1398, CP, f => { gTop(f, 1349, ['BẠN ĐẾM ĐƯỢC', 'BAO NHIÊU LẦN?'], 84); gQ(f, 1356, 540, 600, 260); TI(540, 1300, .8, { expr: 'strain', arms: 'hold', f }); }),
  sc(1398, 1447, CG, f => { gTop(f, 1400, ['ĐÁP ÁN LÀ'], 90); big('12', 540, 700, pop(f, 1404, 8), 400, '#ffe45e', -.03); big('LẦN', 540, 980, pop(f, 1412), 110, '#fff0c9');
    gCnt(f, 1408, 12, 2, i => ell(190 + (i % 6) * 140, 1130 + Math.floor(i / 6) * 110, 40, 40, '#f6803c', 7)); if (f >= 1436) big('✔', 540, 1320, pop(f, 1436), 120, '#fff0c9'); }),
  sc(1447, 1520, CR, f => { gTop(f, 1450, ['NHƯNG CÒN MỘT', 'CÂU HỎI KHÁC'], 84); gQ(f, 1460, 540, 860, 420); }),
  sc(1520, 1580, CB, f => { gTop(f, 1523, ['BẠN CÓ THẤY', 'CON KHỈ ĐỘT?'], 92); gGorilla(540, 1280, .95 * pop(f, 1530), { sil: true }); gQ(f, 1540, 820, 740, 220); }),
  sc(1580, 1692, CO, f => { gTop(f, 1582, f < 1625 ? ['ĐÚNG VẬY!'] : ['CÓ KHỈ ĐỘT', 'ĐI NGANG QUA'], f < 1625 ? 110 : 90); gGorilla(540, 1290, .95 * pop(f, 1584), { wave: f }); for (let i = 0; i < 5; i++) big('✨', 170 + i * 185, 560 + Math.sin(f * .1 + i) * 20, 1, 70, '#ffe45e'); }),
  [1692, f => { sunburst(f, CG[0], CG[1]); gTop(f, 1694, f < 1731 ? ['BƯỚC VÀO GIỮA KHUNG'] : f < 1756 ? ['VỖ NGỰC'] : ['ĐI RA'], f < 1731 ? 60 : 100);
    box(70, 480, 940, 820, 20, 'rgba(255,255,255,.22)', 10); for (const [x, y, a, b] of [[70, 480, 1, 1], [1010, 480, -1, 1], [70, 1300, 1, -1], [1010, 1300, -1, -1]]) limb([[x, y + b * 80], [x, y], [x + a * 80, y]], '#fff0c9', 12);
    let gx, o;
    if (f < 1731) { gx = lerp(1180, 540, easeOut(prog(f, 1694, 1731))); o = { walk: f * .35 }; } else if (f < 1756) { gx = 540; o = { beat: f - 1731 }; } else { gx = lerp(540, -200, prog(f, 1756, 1794)); o = { walk: f * .35 }; }
    gGorilla(gx, 1180, 1.0, o); }],
  [1794, f => { const t = 280 + (f - 1794) * 2.4; gGym(f); gGame(t); gTop(f, 1796, f < 1860 ? ['TUA LẠI NHANH'] : ['BẠN KHÔNG', 'ĐƠN ĐỘC'], f < 1860 ? 84 : 84); gRewind(150, 470, 1, f);
    const g = gGorPos(t); if (g) { const k = .5 + .5 * Math.sin(f * .4); ctx.save(); ctx.globalAlpha = .55; ell(g.x, g.y - 140, 190 + k * 14, 220 + k * 14, '#ffe45e', 0); ctx.restore(); gGorilla(g.x, g.y, .95, g.o); if (g.x > 100 && g.x < 980) tag(g.x, 470, 1, 'KHỈ ĐỘT!', '#ffe45e', 60, 360); } }],
  sc(1937, 2101, CP, f => { gTop(f, 1940, f < 1982 ? ['THÍ NGHIỆM', 'NỔI TIẾNG'] : f < 2042 ? ['HAI NHÀ', 'TÂM LÝ HỌC'] : ['NĂM 1999'], f < 2042 ? 90 : 120);
    if (f < 1982) big('💡', 540, 880, pop(f, 1944), 300); else { gFace(300, 760, 1.6 * pop(f, 1984), { glasses: 1, hair: '#7a4a2a' }); gFace(780, 760, 1.6 * pop(f, 1990), { glasses: 1, hair: '#a8997a' }); if (f >= 1996) tag(300, 980, pop(f, 1996), 'SIMONS', '#fff6e6', 52, 340); if (f >= 2010) tag(780, 980, pop(f, 2010), 'CHABRIS', '#fff6e6', 52, 360); }
    if (f >= 2042) big('1999', 540, 1210, pop(f, 2044, 8), 250, '#e8484c', -.04); }),
  sc(2101, 2210, CG, f => { gTop(f, 2104, f < 2159 ? ['THÍ NGHIỆM GỐC'] : ['MỘT NỬA KHÔNG THẤY'], f < 2159 ? 84 : 66);
    const hs = []; for (let i = 0; i < 10; i++) hs.push([170 + (i % 5) * 185, 700 + Math.floor(i / 5) * 230]);
    hs.forEach(([x, y], i) => { if (f >= 2104 + i * 2) head(x, y, 1.0 * pop(f, 2104 + i * 2), HAIR[i % 6], f >= 2131 && i < 5 && f < 2159); if (f >= 2159 && i < 5) big('✖', x, y - 100, pop(f, 2159 + i * 3), 80, '#e8484c'); });
    if (f >= 2131) big('≈ 1/2', 540, 1220, pop(f, 2133), 190, '#ffe45e', -.03); }),
  sc(2210, 2294, CB, f => { gTop(f, 2212, f < 2238 ? ['HỌ KHÔNG BỊ MÙ'] : ['MẮT NHÌN THẲNG', 'VÀO NÓ'], f < 2238 ? 76 : 76); gFace(260, 880, 1.7, { lx: 1 }); gGorilla(820, 1180, .6); if (f >= 2238) arrowTo(430, 880, 650, 1000, '#ffe45e', 14); }),
  sc(2294, 2382, CO, f => { gTop(f, 2296, ['CHÚ Ý DỒN HẾT', 'VÀO VIỆC ĐẾM'], 70); gFace(540, 940, 1.9, { lx: 0, ly: -.6, brow: 6 }); gCloud(540, 590, 250, 100); big(String(Math.floor((f - 2294) / 7) % 12 + 1), 540, 592, 1, 110, '#e8484c'); gGorilla(870, 1230, .45, { alpha: .3 }); }),
  sc(2382, 2454, CR, f => { gTop(f, 2384, ['MÙ DO', 'KHÔNG CHÚ Ý'], 104); gFace(540, 960, 2.2, { lx: -.8, mouth: 'o' }); gGorilla(880, 1240, .5, { alpha: .35 }); gQ(f, 2400, 880, 760, 200); }),
  sc(2454, 2633, CO, f => { gTop(f, 2456, f < 2528 ? ['NÃO KHÔNG XỬ LÝ', 'HẾT CÙNG LÚC'] : f < 2572 ? ['NÓ CHỌN', 'MỘT THỨ'] : ['GẠT PHẦN CÒN', 'LẠI RA NGOÀI'], f < 2528 ? 66 : 84); gBrain(790, 830, 1.0);
    for (let i = 0; i < 6; i++) { const y = 600 + i * 120, ch = i === 2; ctx.globalAlpha = ch ? 1 : (f >= 2572 ? Math.max(.1, 1 - prog(f, 2572, 2620)) : .85); limb([[70, y], [170, y - 24], [270, y + 24], [370, y]], ch && f >= 2528 ? '#ffe45e' : '#fff0c9', ch && f >= 2528 ? 24 : 10); ctx.globalAlpha = 1; }
    if (f >= 2528) big('CHÚ Ý', 250, 1200, pop(f, 2530), 90, '#ffe45e', -.03); }),
  sc(2633, 2676, CR, f => { gTop(f, 2635, ['MỘT ĐIỀU CẦN', 'NÓI THẬT'], 100); TI(540, 1200, .9, { expr: 'flat', arms: 'hips', f }); }),
  sc(2676, 2867, CP, f => { gTop(f, 2678, f < 2739 ? ['CON SỐ MỘT NỬA', 'CỦA BẢN GỐC'] : ['LÀM LẠI THÌ', 'KẾT QUẢ KHÁC NHAU'], f < 2739 ? 80 : 66);
    if (f < 2739) big('≈ 1/2', 540, 800, pop(f, 2680, 8), 300, '#ffe45e', -.03);
    else { const hh = [260, 420, 330]; for (let i = 0; i < 3; i++) if (f >= 2742 + i * 8) { const h = hh[i] * easeOut(prog(f, 2742 + i * 8, 2770 + i * 8)); box(210 + i * 260, 1120 - h, 160, h, 14, ['#6fb0d8', '#f6b04a', '#9fe8b0'][i], 8); }
      if (f >= 2800) big('TÙY CÁCH ĐO', 540, 1240, pop(f, 2802), 80, '#fff0c9', -.02); } }),
  sc(2867, 2935, CG, f => { gTop(f, 2869, ['CÓ THẬT TRONG', 'ĐỜI SỐNG'], 88); big('✔', 540, 880, pop(f, 2880), 360, '#fff0c9'); }),
  sc(2935, 3019, CB, f => { gTop(f, 2937, ['LÁI XE VÀ', 'NHÌN ĐIỆN THOẠI'], 76); gFace(540, 830, 2.1, { ly: 1, lx: .3 }); phone(540, 1190, .55, [], 0); if (f >= 2982) tag(540, 1010 + 80, pop(f, 2982), 'MẮT VẪN MỞ', '#fff6e6', 56, 440); }),
  sc(3019, 3103, CR, f => { gTop(f, 3021, ['KHÔNG THẤY NGƯỜI', 'BĂNG QUA ĐƯỜNG'], 62); box(-100, 1000, 1300, 260, 0, '#5c5568', 0); for (let i = 0; i < 6; i++) box(40 + i * 190, 1100, 110, 16, 4, '#fff6e6', 0);
    for (let i = 0; i < 4; i++) box(640 + i * 90, 1010, 50, 240, 4, '#fff6e6', 0); gCar(250, 1080, 1.5); big('!', 250, 700, pop(f, 3040), 240, '#ffe45e'); NA(810, 1230, .6, { expr: 'happy', arms: 'wave', f }); }),
  sc(3103, 3189, CO, f => { gTop(f, 3105, ['TÌM CHÌA KHÓA', 'NẰM NGAY TRƯỚC MẶT'], 56); gFace(320, 900, 1.8, { lx: -.8, ly: .4 + Math.sin(f * .12) * .3 }); gKey(740, 1000, 1.6); gQ(f, 3115, 320, 590, 140); }),
  sc(3189, 3278, CG, f => { gTop(f, 3191, ['ĐỪNG VỘI TRÁCH'], 84); TI(300, 1240, .85, { expr: 'happy', arms: 'wave', f }); NA(780, 1240, .85, { expr: 'flat', arms: 'hang', f }); }),
  sc(3278, 3351, CB, f => { gTop(f, 3280, ['HỌ ĐANG DỒN CHÚ Ý', 'VÀO THỨ KHÁC'], 64); NA(540, 1300, .8, { expr: 'strain', arms: 'hold', f }); gCloud(540, 560, 260, 100); gBallDraw(540, 562, 0); for (let i = 0; i < 3; i++) big('🎵', 220 + i * 320, 800 + (i % 2) * 40, 1, 70, '#ffe45e'); }),
  sc(3351, 3449, CP, f => { gTop(f, 3353, ['HÔM NAY BẠN ĐÃ', 'BỎ LỠ ĐIỀU GÌ?'], 74); gFace(540, 780, 2.0, { lx: .5, brow: 4 }); gGorilla(830, 1310, .5 * pop(f, 3380), {}); TI(250, 1290, .75, { expr: 'wink', arms: 'point', f }); big('?', 540, 1150, pop(f, 3370), 160, '#ffe45e', Math.sin(f * .2) * .06); }),
], [549, 1316, 1794]);
