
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
