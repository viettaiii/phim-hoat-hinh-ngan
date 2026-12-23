// Video 89 (ngang 1920x1080): Hết ưu đãi, bốn con số. Frames locked to work/phrases.json (17139 frames).
const ZY = '#ffe45e', ZR = '#e8484c', ZG = '#4fae6a', ZB = '#3f74b5', ZP = '#7d6bb0', ZC = '#fff6e6', ZO = '#f08a3c';
const ZT = (x, y, s, f, expr = 'flat', arms = 'hang') => TI(x, y, s, { f, expr, arms });
const ZN = (x, y, s, f, expr = 'flat', arms = 'hang') => NA(x, y, s, { f, expr, arms });
const zpop = (f, a, len = 10) => pop(f, a, len);
const zg = (f, a, b) => easeOut(prog(f, a, b));
function ZTX(t, x, y, size, col = ZC, o = 0) { words(t, x, y, size, col, o || size * .2); }

// ---------- backdrops (layered: wall, window, floor, props) ----------
function ZCLOUDS(f, seed = 0, y0 = 170, n = 4, col = '#ffffff') {
  for (let i = 0; i < n; i++) {
    const x = ((rnd(i + seed) * 2400 + f * (.35 + rnd(i + 3) * .5)) % 2400) - 240, y = y0 + rnd(i + 9) * 150;
    at(x, y, .8 + rnd(i + 5) * .6, () => { ell(0, 0, 90, 40, col, 0); ell(-60, 10, 60, 30, col, 0); ell(60, 12, 70, 30, col, 0); });
  }
}
function ZROOM(f, wall = '#f6d9a8', floor = '#b9814f') {
  box(-50, -50, 2020, 1200, 0, wall, 0);
  box(-50, 560, 2020, 270, 0, 'rgba(120,70,40,.14)', 0);
  box(-50, 820, 2020, 320, 0, floor, 0);
  for (let i = 0; i < 7; i++) poly([[-50, 830 + i * i * 6 + i * 22], [1970, 830 + i * i * 6 + i * 22]], null, 4, true);
  box(-50, 800, 2020, 36, 0, 'rgba(60,30,20,.35)', 0);
  // window with a drifting sky
  at(1480, 360, 1, () => {
    box(-210, -190, 420, 380, 22, '#cfeaff', 10);
    ctx.save(); ctx.beginPath(); ctx.roundRect(-196, -176, 392, 352, 14); ctx.clip(); ctx.translate(-1480, -360); ZCLOUDS(f, 3, 300, 3); ctx.restore();
    limb([[0, -176], [0, 176]], '#fff6e6', 14); limb([[-196, 0], [196, 0]], '#fff6e6', 14);
  });
  // picture frame and lamp
  box(240, 190, 260, 190, 14, '#a8663c', 9); box(258, 208, 224, 154, 8, '#9fd7b0', 5); poly([[258, 362], [330, 280], [400, 340], [440, 300], [482, 362]], '#5fb878', 5);
  limb([[1800, 800], [1800, 540]], '#6d4226', 16); poly([[1740, 540], [1860, 540], [1830, 450], [1770, 450]], '#ffd24a', 7);
}
function ZOFFICE(f) {
  box(-50, -50, 2020, 1200, 0, '#8fd0c4', 0);
  for (let i = 0; i < 14; i++) limb([[i * 150, -50], [i * 150, 800]], 'rgba(255,255,255,.22)', 6);
  box(-50, 790, 2020, 340, 0, '#d9c9a3', 0);
  for (let i = 0; i < 14; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) box(i * 150 - 40, 800 + j * 90, 150, 90, 0, 'rgba(120,100,70,.2)', 0);
  // wall clock
  at(960, 230, 1, () => { ell(0, 0, 90, 90, '#fff6e6', 10); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; limb([[Math.cos(a) * 66, Math.sin(a) * 66], [Math.cos(a) * 76, Math.sin(a) * 76]], INK, 5); } const a = f * .02; limb([[0, 0], [Math.cos(a) * 62, Math.sin(a) * 62]], ZR, 6); limb([[0, 0], [Math.cos(a / 12 - 1) * 40, Math.sin(a / 12 - 1) * 40]], INK, 9); });
  // plants
  for (const px of [160, 1760]) { box(px - 50, 640, 100, 120, 14, '#a8663c', 8); for (let i = -2; i <= 2; i++) ell(px + i * 30, 590 - Math.abs(i) * 14 + Math.sin(f * .05 + i) * 6, 26, 64, '#4fae6a', 7, i * .3); }
  // counter with glass
  box(300, 700, 1320, 130, 14, '#a8663c', 10); box(300, 690, 1320, 34, 10, '#c98a5a', 8);
  box(420, 740, 1080, 60, 8, 'rgba(60,30,20,.2)', 0);
}
function ZCITY(f, light = 'day') {
  const g = ctx.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, light === 'day' ? '#8ed0ff' : '#f6a76a'); g.addColorStop(1, light === 'day' ? '#e6f6ff' : '#ffe0a8');
  ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 900);
  ell(280, 200, 70, 70, '#fff3a0', 0); ZCLOUDS(f, 11, 150, 5);
  for (let i = 0; i < 16; i++) { const x = i * 130 - 40, h = 220 + rnd(i) * 220; box(x, 700 - h, 120, h + 120, 6, i % 2 ? '#b7c5e0' : '#c9d3ea', 0); for (let r = 0; r < h / 70 - 1; r++) for (let c = 0; c < 2; c++) box(x + 20 + c * 50, 700 - h + 24 + r * 66, 30, 36, 4, 'rgba(255,255,255,.55)', 0); }
  for (let i = 0; i < 9; i++) { const x = i * 230 - 60, h = 180 + rnd(i + 20) * 160; box(x, 800 - h, 200, h + 100, 10, ['#e8a07a', '#d98a8a', '#e7c07a', '#9ab7d9'][i % 4], 8); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (r * 60 + 50 < h - 20) box(x + 24 + c * 56, 800 - h + 24 + r * 60, 36, 40, 5, rnd(i * 9 + r * 3 + c) > .4 ? '#fff1a6' : '#4d535e', 5); }
  box(-50, 820, 2020, 320, 0, '#8a909c', 0); box(-50, 812, 2020, 22, 0, '#b9c0cc', 6);
  for (let i = 0; i < 12; i++) box(((i * 190 - f * 3) % 2300) - 150, 935, 110, 14, 6, '#fff6e6', 0);
}
function ZNIGHT(f) {
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#2d2250'); g.addColorStop(1, '#5a3f7a'); ctx.fillStyle = g; ctx.fillRect(-50, -50, 2020, 1200);
  for (let i = 0; i < 40; i++) { const tw = .5 + .5 * Math.sin(f * .08 + i * 3); ell(rnd(i) * 1920, rnd(i + 50) * 600, 4 + tw * 3, 4 + tw * 3, '#fff6c8', 0); }
  ell(1560, 220, 90, 90, '#fff3a0', 0); ell(1590, 200, 80, 80, '#2d2250', 0);
  for (let i = 0; i < 12; i++) { const x = i * 170 - 40, h = 160 + rnd(i + 5) * 260; box(x, 780 - h, 150, h + 100, 6, '#3b2d63', 0); for (let r = 0; r < h / 70 - 1; r++) for (let c = 0; c < 2; c++) if (rnd(i * 7 + r * 2 + c) > .45) box(x + 30 + c * 56, 780 - h + 30 + r * 64, 30, 34, 4, '#ffd966', 0); }
  box(-50, 830, 2020, 320, 0, '#2b2142', 0); box(-50, 822, 2020, 20, 0, '#4a3a6a', 0);
}
const ZBG = {
  room: f => ZROOM(f), roomB: f => ZROOM(f, '#cfe6f5', '#8f9fb8'), roomG: f => ZROOM(f, '#d5eec8', '#9a7a52'), office: ZOFFICE, city: f => ZCITY(f), dusk: f => ZCITY(f, 'dusk'), night: ZNIGHT,
  sunP: f => sunburst(f, '#7d6bb0', '#8f7fc0'), sunO: f => sunburst(f, '#f6b04a', '#f9c66a'), sunG: f => sunburst(f, '#4fae6a', '#68c183'), sunR: f => sunburst(f, '#e8706a', '#ef857f'), sunB: f => sunburst(f, '#4a90c9', '#5fa2d6'),
};
const ZA = (s, bg, fn) => [s, f => { ZBG[bg](f); fn(f, f - s); }];

// ---------- labels ----------
function ZSRC(t, f, from = 0) {
  const k = zpop(f, from, 8); if (k <= 0) return;
  at(40, 56, k, () => { ctx.font = '900 34px Arial'; const w = ctx.measureText(t).width + 44; box(0, -30, w, 60, 18, ZC, 6); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = INK; ctx.fillText(t, 22, 3); ctx.textAlign = 'center'; });
}
function ZTAGR(t, f, from = 0, col = ZY) {
  const k = zpop(f, from, 8); if (k <= 0) return;
  at(1880, 56, k, () => { ctx.font = '900 34px Arial'; const w = ctx.measureText(t).width + 44; box(-w, -30, w, 60, 18, col, 6); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = INK; ctx.fillText(t, -w + 22, 3); ctx.textAlign = 'center'; });
}
const ZTITLE = (f, from, t, size = 78, y = 150) => sign(960, y, zpop(f, from), [t], size);
function ZSTAMP(x, y, f, from, t, col = ZR, rot = -.1, size = 80) {
  const k = zpop(f, from, 8); if (k <= 0) return;
  at(x, y, k * 1.0, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 80; ctx.save(); ctx.globalAlpha = .96; box(-w / 2, -size * .8, w, size * 1.6, 18, 'rgba(255,246,230,.94)', 0); ctx.restore(); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -size * .8, w, size * 1.6, 18); ctx.stroke(); words(t, 0, 4, size, col); }, rot);
}
// ---------- props ----------
function ZBILLS(x, y, s, n = 3, f = 0) {
  at(x, y, s, () => { for (let i = 0; i < n; i++) { const r = (rnd(i + 3) - .5) * .3; at(0, -i * 30, 1, () => { box(-110, -48, 220, 96, 12, '#9bd68a', 8); ell(0, 0, 30, 30, '#7fbf6e', 6); box(-92, -34, 26, 18, 4, '#e6f6dc', 4); box(66, 16, 26, 18, 4, '#e6f6dc', 4); }, r); } });
}
function ZCONTRACT(x, y, s, f, hl = [], tilt = 0) {
  at(x, y, s, () => {
    box(-310, -390, 620, 780, 22, '#fff6e6', 12); words('HỢP ĐỒNG VAY', 0, -325, 56, INK);
    const L = ['LÃI ƯU ĐÃI', 'THỜI GIAN ƯU ĐÃI', 'LÃI THAM CHIẾU', 'BIÊN ĐỘ'];
    L.forEach((t, i) => {
      const yy = -190 + i * 125, h = hl[i] === undefined ? 0 : zpop(f, hl[i], 8);
      if (h > 0) { at(0, yy, h, () => { box(-285, -48, 570, 96, 16, '#fff3a0', 6); ell(-240, 0, 30, 30, ZR, 5); words(String(i + 1), -240, 3, 38, ZC); }); }
      words(t, h > 0 ? 24 : 0, yy - 4, 40, INK);
      limb([[-250, yy + 36], [250, yy + 36]], '#b9bfcc', 6);
    });
    ctx.beginPath(); ctx.moveTo(-220, 330); for (let i = 0; i < 6; i++) ctx.quadraticCurveTo(-190 + i * 56, 270 + (i % 2) * 90, -140 + i * 56, 330); ctx.lineWidth = 8; ctx.strokeStyle = ZB; ctx.stroke();
  }, tilt);
}
function ZMAG(x, y, s, rot = 0) { at(x, y, s, () => { limb([[70, 70], [190, 190]], '#6d4226', 34); ell(0, 0, 100, 100, 'rgba(207,234,255,.55)', 14); poly([[-60, -30], [-20, -66]], null, 9, true); }, rot); }
function ZCAL(x, y, s, big, head = 'THÁNG', col = ZR) {
  at(x, y, s, () => { box(-150, -170, 300, 340, 22, '#fff6e6', 11); box(-150, -170, 300, 90, 22, col, 11); words(head, 0, -123, 50, ZC); words(big, 0, 30, big.length > 2 ? 120 : 190, INK); for (const d of [-90, 90]) box(d - 12, -200, 24, 56, 8, '#8a909c', 7); });
}
function ZCOLS(f, items, { x0 = 560, gap = 300, base = 770, w = 190, maxH = 480, maxV = 1, sz = 60 } = {}) {
  box(x0 - gap * .62, base, gap * (items.length - 1) + gap * 1.24, 20, 10, '#8a5233', 8);
  items.forEach((it, i) => {
    const x = x0 + i * gap, g = zg(f, it.at, it.at + 18); if (g <= 0) return;
    const h = Math.max(6, maxH * it.v / maxV * g);
    box(x - w / 2, base - h, w, h, 16, it.col, 8); poly([[x - w / 2 + 24, base - h + 24], [x - w / 2 + 24, base - h + Math.min(110, h * .5)]], null, 8, true);
    if (g > .5 && it.txt) ZTX(it.txt, x, base - h - 44, it.size || sz);
    if (it.lab) sign(x, base + 66, zpop(f, it.at + 6), [it.lab], it.ls || 38, { fill: '#cfeaff' });
  });
}
function ZHB(f, items, { x0 = 560, y0 = 330, gap = 120, maxW = 1000, maxV = 1, h = 84, sz = 50 } = {}) {
  items.forEach((it, i) => {
    const y = y0 + i * gap, g = zg(f, it.at, it.at + 18); if (g <= 0) return;
    sign(x0 - 130, y, zpop(f, it.at, 8), [it.lab], 40, { fill: '#cfeaff' });
    const w = Math.max(12, maxW * it.v / maxV * g);
    box(x0 + 60, y - h / 2, w, h, 16, it.col, 8);
    if (g > .5) ZTX(it.txt, x0 + 60 + w + 40 + it.txt.length * sz * .3, y + 2, sz);
  });
}
// stacked rate bar: base part + margin part
function ZSTACK(x, base, f, from, a, b, maxH, labA, labB, tot, w = 230) {
  const g = zg(f, from, from + 22), ha = maxH * a * g, hb = maxH * b * g;
  box(x - w / 2, base - ha, w, ha, 14, '#7fb7ea', 8); if (g > .6) ZTX(labA, x, base - ha / 2, 48);
  box(x - w / 2, base - ha - hb, w, hb, 14, ZY, 8); if (g > .6) words(labB, x, base - ha - hb / 2 + 2, 48, INK);
  if (g > .9) ZTX(tot, x, base - ha - hb - 56, 72, ZY);
}
function ZHOUSEB(x, y, s, f, lit = false) { house(x, y, s, lit); }
function ZBANK(x, y, s) { at(x, y, s, () => { poly([[-300, -330], [0, -480], [300, -330]], '#8a909c', 9); box(-280, -330, 560, 40, 8, '#b9c0cc', 8); for (const c of [-210, -70, 70, 210]) box(c - 28, -290, 56, 250, 8, '#e6e8ee', 8); box(-310, -40, 620, 40, 8, '#b9c0cc', 8); box(-340, 0, 680, 36, 8, '#8a909c', 8); ell(0, -388, 36, 36, ZY, 6); }); }
function ZPAPER2(x, y, s, f, head, rot = 0, from = 0) {
  at(x, y, s, () => { box(-330, -230, 660, 460, 14, '#f2eadb', 10); box(-300, -200, 600, 70, 8, INK, 0); words(head, 0, -164, 44, ZC); box(-300, -100, 220, 160, 8, '#9fb7d4', 5); for (let i = 0; i < 5; i++) limb([[-50, -90 + i * 36], [-50 + 340 * prog(f, from + i * 5, from + 16 + i * 5), -90 + i * 36]], '#8a909c', 11); for (let i = 0; i < 3; i++) limb([[-300, 90 + i * 40], [-300 + 600 * prog(f, from + 20 + i * 5, from + 34 + i * 5), 90 + i * 40]], '#8a909c', 11); }, rot);
}
const ZARROWD = (x, y, s, col = ZR, rot = 0) => at(x, y, s, () => { poly([[-40, -100], [40, -100], [40, 10], [90, 10], [0, 110], [-90, 10], [-40, 10]], col, 8); }, rot);
const ZARROWR = (x, y, s, col = ZR) => at(x, y, s, () => { poly([[-100, -36], [10, -36], [10, -84], [110, 0], [10, 84], [10, 36], [-100, 36]], col, 8); });
function ZJAR(x, y, s, fill = .6) { at(x, y, s, () => { box(-100, -260, 200, 260, 40, 'rgba(207,234,255,.6)', 9); box(-90, -260 * fill, 180, 260 * fill - 6, 30, '#ffd24a', 0); box(-110, -290, 220, 40, 12, '#a8663c', 8); for (let i = 0; i < 3; i++) coin(-40 + i * 40, -40 - i * 4, .6); }); }
function ZWAVE(x, y, w, h, f, from, to, col = ZR) {
  const n = 60, k = prog(f, from, to); const pts = [];
  for (let i = 0; i <= n * k; i++) { const u = i / n; pts.push([x + u * w, y - h * (.5 + .22 * Math.sin(u * 7) + .18 * Math.sin(u * 17 + 1) + .12 * u)]); }
  if (pts.length > 1) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = col; ctx.stroke(); }
}
function ZCHECK(x, y, s, bad = false) { at(x, y, s, () => { ell(0, 0, 50, 50, bad ? ZR : ZG, 7); if (bad) { limb([[-20, -20], [20, 20]], ZC, 12); limb([[20, -20], [-20, 20]], ZC, 12); } else limb([[-24, 2], [-6, 22], [26, -18]], ZC, 13); }); }
function ZBUBBLE(x, y, s, t, size = 62) { bubble(x, y, s, t, size); }

// ---------- reusable shots ----------
function ZCHAPTER(f, t, n, line1, line2, bg) {
  ZBG[bg](f);
  at(960, 330 + Math.sin(f * .07) * 6, zpop(f, t - 6, 12), () => { ell(0, 0, 150, 150, ZY, 12); words(String(n), 0, 8, 190, INK); });
  sign(960, 600, zpop(f, t + 4), [line1], 92, { fill: '#fff0c9' });
  sign(960, 770, zpop(f, t + 12), [line2], 100, { fill: ZY });
}

// =================================================================
const SH = [];
const I = (s, bg, fn) => SH.push(ZA(s, bg, fn));

// ---- HOOK 0-602 ----
I(0, 'room', (f, t) => {
  ZT(300, 880, .82, f, 'shock', 'cheek');
  sign(960, 150, zpop(f, -8), ['SAO TIỀN TRẢ TĂNG VỌT?'], 92, { fill: ZY });
  ZCOLS(f, [{ v: .45, col: ZG, at: -6, txt: '21 triệu', lab: 'THÁNG 1' }, { v: 1, col: ZR, at: 14, txt: '30 triệu+', lab: 'THÁNG 25' }], { x0: 880, gap: 480, base: 780, w: 250, maxH: 390, sz: 70 });
  ZBILLS(1400, 770, .8, 3); ZARROWR(1130, 500 - 10 * Math.sin(f * .2), .9, ZY);
  ZTAGR('ví dụ giả định', f, 20);
});
I(96, 'office', (f, t) => {
  ZCAL(560, 470, 1.35 + .04 * Math.sin(t * .3), t < 28 ? '24' : '25');
  if (t > 24 && t < 36) ell(560, 470, 40 + (t - 24) * 40, 40 + (t - 24) * 26, null, 0);
  const v = Math.round(lerp(20, 30, zg(f, 130, 170)));
  sign(1280, 360, zpop(f, 100), ['KHOẢN TRẢ HÀNG THÁNG'], 54, { fill: '#cfeaff' });
  ZTX(v + ' triệu', 1280, 540, 150, t > 40 ? ZY : ZC); ZARROWD(1700, 560, .9, ZR, Math.PI);
  ZTX('hơn 30 triệu', 1280, 700, 66, ZC);
  ZN(220, 880, .8, f, 'shock', 'flail'); ZT(1790, 880, .0001, f);
});
I(222, 'city', (f, t) => {
  ZHOUSEB(620, 800, 1.5, f); sign(620, 330, zpop(f, 226), ['GIÁ NHÀ'], 70, { fill: ZY }); cross(f, 240, 620, 330, 100);
  sign(1330, 470, zpop(f, 276), ['CÁCH TÍNH'], 70, { fill: '#cfeaff' }); cross(f, 290, 1330, 470, 100);
  ZT(1480, 880, .8, f, 'flat', 'shrug');
});
I(312, 'night', (f, t) => {
  ZCONTRACT(780, 480, .98, f, [316, 330, 344, 358]);
  sign(1440, 260, zpop(f, 314), ['BỐN CON SỐ'], 90, { fill: ZY });
  at(1440, 520, zpop(f, 362), () => { ZCAL(0, 0, 1, '24', 'THÁNG'); }); sign(1440, 770, zpop(f, 366), ['ĐÃ KÝ TỪ 2 NĂM TRƯỚC'], 52);
  ZT(190, 880, .78, f, 'think', 'think');
});
I(421, 'sunP', (f, t) => {
  ZT(560, 880, .95, f, 'flat', 'shrug');
  sign(1240, 300, zpop(f, 423), ['KHÔNG KHUYÊN'], 100, { fill: ZY });
  sign(1010, 520, zpop(f, 450), ['VAY'], 90, { fill: '#c9f0c0' }); sign(1450, 520, zpop(f, 456), ['ĐỪNG VAY'], 90, { fill: '#ffd0d0' });
  sign(1240, 740, zpop(f, 468), ['chỉ mở bốn con số'], 56, { fill: '#cfeaff' });
});
I(488, 'roomB', (f, t) => {
  const m = prog(f, 500, 590);
  ZCONTRACT(900, 470, .98, f, [537 > f ? 999 : 537, 548, 558, 568].map((v, i) => i === 0 ? 537 : v));
  ZMAG(1280 - 100, 330 + m * 380, 1.4, -.3);
  sign(1560, 300, zpop(f, 490), ['TỪNG CON MỘT'], 72, { fill: ZY });
  ZT(290, 880, .8, f, 'happy', 'point');
});
I(602, 'sunG', (f, t) => {
  ZT(430, 880, .95, f, 'happy', 'hold');
  ZSTAMP(1180, 400, f, 606, 'VÍ DỤ GIẢ ĐỊNH', ZR, -.08, 110);
  sign(1180, 640, zpop(f, 630), ['MỘT KHOẢN VAY'], 90, { fill: ZC });
});
I(662, 'city', (f, t) => {
  ZHOUSEB(520, 830, 1.5, f, true); ZBILLS(1000, 800, 1, 5);
  sign(1000, 500, zpop(f, 670), ['VAY 2 TỶ'], 100, { fill: ZY });
  ZCAL(1520, 430, 1.1, '20', 'NĂM'); sign(1520, 730, zpop(f, 745), ['= 240 THÁNG'], 66, { fill: '#cfeaff' });
  ZTAGR('ví dụ giả định', f, 662);
});
I(794, 'roomG', (f, t) => {
  const cols = []; for (let i = 0; i < 9; i++) { const rem = 1 - i / 10; cols.push({ v: .28, col: ZB, at: 800 + i * 4 }); }
  // stacked columns: equal principal (blue) + shrinking interest (yellow)
  const base = 760;
  for (let i = 0; i < 9; i++) {
    const g = zg(f, 806 + i * 5, 826 + i * 5), x = 460 + i * 120, ph = 60 * g, ih = 230 * (1 - i / 11) * g * prog(f, 860, 900 + i);
    box(x - 48, base - ph, 96, ph, 8, '#7fb7ea', 6); if (ih > 4) box(x - 48, base - ph - ih, 96, ih, 8, ZY, 6);
  }
  box(380, base, 1120, 18, 8, '#8a5233', 8);
  sign(960, 150, zpop(f, 796), ['DƯ NỢ GIẢM DẦN'], 86, { fill: ZY });
  sign(1700, 440, zpop(f, 855), ['GỐC ĐỀU'], 60, { fill: '#7fb7ea' }); sign(1700, 560, zpop(f, 917), ['LÃI GIẢM'], 60, { fill: ZY });
  ZTAGR('minh họa', f, 800);
});
I(981, 'office', (f, t) => {
  ZT(300, 880, .8, f, 'think', 'think');
  sign(760, 360, zpop(f, 983), ['2 TỶ'], 110, { fill: ZY }); ZTX('÷', 1020, 360, 110, ZC);
  sign(1250, 360, zpop(f, 1015), ['240'], 110, { fill: '#cfeaff' });
  ZTX('=', 760, 560, 100, ZC); sign(1160, 580, zpop(f, 1056), ['8,3 triệu'], 120, { fill: '#c9f0c0' });
  sign(960, 770, zpop(f, 1060), ['GỐC MỖI THÁNG'], 60);
  ZTAGR('ví dụ giả định', f, 981);
});
I(1114, 'sunO', (f, t) => {
  at(960, 400, zpop(f, 1114), () => { box(-380, -190, 760, 380, 30, ZC, 12); ZTX('LÃI = ?', 0, 0, 170, ZR); });
  ZT(330, 880, .8, f, 'think', 'think'); sign(1500, 700, zpop(f, 1150), ['phụ thuộc số thứ nhất'], 56, { fill: ZC });
});
I(1189, 'sunP', (f, t) => ZCHAPTER(f, 1189, 1, 'CON SỐ THỨ NHẤT', 'LÃI ƯU ĐÃI', 'sunP'));
I(1269, 'city', (f, t) => {
  at(960, 400, 1, () => { limb([[-400, 60], [-400, 300]], '#8a909c', 24); limb([[400, 60], [400, 300]], '#8a909c', 24); box(-560, -200, 1120, 300, 18, '#fff6e6', 12); ZTX('ƯU ĐÃI', -290, -50, 100, ZR); ZTX('7,5%', 200, -50 + Math.sin(f * .15) * 6, 170, ZY); });
  sign(960, 150, zpop(f, 1271), ['TRÊN TỜ QUẢNG CÁO'], 78);
  ZT(380, 880, .8, f, 'happy', 'point'); ZN(1540, 880, .8, f, 'happy', 'wave');
  sign(960, 790, zpop(f, 1335), ['giả sử 7,5% một năm'], 56, { fill: '#cfeaff' });
});
I(1410, 'room', (f, t) => {
  ZCOLS(f, [{ v: 1, col: ZG, at: 1420, txt: '21 triệu', lab: 'THÁNG 1' }, { v: .95, col: '#6fc07f', at: 1620, txt: 'gần 20 triệu', lab: 'THÁNG 24', size: 52 }], { x0: 880, gap: 560, base: 770, w: 300, maxH: 420, sz: 62 });
  ZT(260, 880, .8, f, 'happy', 'hang'); ZSRC('Tự tính theo ví dụ', f, 1412);
  sign(960, 150, zpop(f, 1412), ['GỐC + LÃI MỖI THÁNG'], 76);
});
I(1700, 'roomB', (f, t) => {
  ZT(560, 880, .95, f, 'happy', 'clap'); ZBUBBLE(1180, 420, zpop(f, 1704), 'DỄ THỞ', 130);
  for (let i = 0; i < 4; i++) { const q = ((f + i * 20) % 80) / 80; ell(300 + i * 90, 470 - q * 180, 20, 20, 'rgba(255,255,255,.7)', 0); }
  sign(1400, 760, zpop(f, 1752), ['CON SỐ THỨ HAI QUYẾT ĐỊNH'], 52, { fill: ZY });
});
I(1886, 'sunB', (f, t) => ZCHAPTER(f, 1886, 2, 'CON SỐ THỨ HAI', 'THỜI GIAN ƯU ĐÃI', 'sunB'));
I(1957, 'room', (f, t) => {
  ZCAL(620, 470, 1.4, '?', 'THÁNG'); sign(1280, 330, zpop(f, 1960), ['7,5% KÉO DÀI'], 90, { fill: ZY }); sign(1280, 540, zpop(f, 1992), ['BAO NHIÊU THÁNG?'], 90, { fill: '#cfeaff' });
  ZT(1780, 880, .7, f, 'think', 'think');
});
I(2045, 'office', (f, t) => {
  const k = zg(f, 2050, 2140);
  sign(960, 150, zpop(f, 2047), ['NHIỀU NGÂN HÀNG'], 78);
  box(260, 440, 1400, 130, 20, ZC, 10); box(260, 440, 1400 * .5 * k, 130, 20, ZG, 0); box(260, 440, 1400, 130, 20, null, 10);
  for (let i = 0; i <= 24; i += 6) { limb([[260 + i / 24 * 1400, 570], [260 + i / 24 * 1400, 610]], INK, 7); ZTX(String(i), 260 + i / 24 * 1400, 655, 44, INK, 0); }
  ZTX('6 đến 12 tháng', 960, 330, 90, ZY); ZSRC('Vietstock 2026', f, 2100);
  ZT(1800, 880, .7, f, 'flat', 'point');
});
I(2225, 'room', (f, t) => {
  const k = zg(f, 2230, 2330);
  box(260, 440, 1400, 130, 20, ZC, 10); box(260, 440, 1400 * k, 130, 20, ZB, 0); box(260, 440, 1400, 130, 20, null, 10);
  for (let i = 0; i <= 24; i += 6) { limb([[260 + i / 24 * 1400, 570], [260 + i / 24 * 1400, 610]], INK, 7); ZTX(String(i), 260 + i / 24 * 1400, 655, 44, INK, 0); }
  ZTX('24 tháng', 960, 330, 100, ZY); sign(960, 150, zpop(f, 2227), ['MỘT SỐ NƠI GIỮ LÃI CỐ ĐỊNH'], 66);
  ZTAGR('ví dụ giả định', f, 2227);
});
I(2345, 'dusk', (f, t) => {
  ZCAL(560, 480, 1.3, '24', 'THÁNG');
  ZSTAMP(560, 740, f, 2352, 'HẾT', ZR, -.15, 110);
  ZARROWR(980, 480, 1, ZY); at(1380, 470, zpop(f, 2400), () => { box(-290, -190, 580, 380, 30, ZC, 12); ZTX('CÔNG THỨC', 0, -60, 90, INK); ZTX('KHÁC', 0, 70, 120, ZR); });
  sign(960, 150, zpop(f, 2379), ['LÃI KHÔNG BIẾN MẤT'], 78); ZT(1750, 880, .8, f, 'flat', 'point');
});
I(2477, 'sunO', (f, t) => {
  sign(960, 250, zpop(f, 2479), ['CÔNG THỨC GỒM'], 82, { fill: ZC });
  sign(600, 520, zpop(f, 2495), ['CON SỐ 3'], 100, { fill: '#cfeaff' }); sign(1320, 520, zpop(f, 2510), ['CON SỐ 4'], 100, { fill: ZY });
  ZT(960, 880, .85, f, 'happy', 'up');
});
I(2548, 'sunG', (f, t) => ZCHAPTER(f, 2548, 3, 'CON SỐ THỨ BA', 'LÃI THAM CHIẾU', 'sunG'));
I(2623, 'city', (f, t) => {
  ZBANK(560, 830, 1.5); at(1380, 460, zpop(f, 2630), () => { box(-300, -190, 600, 380, 22, '#2f2430', 12); ZTX('LÃI THAM CHIẾU', 0, -100, 62, ZY, 0); for (let i = 0; i < 3; i++) { limb([[-240, -30 + i * 70], [240, -30 + i * 70]], 'rgba(255,255,255,.4)', 8); } ZTX('?', 0, 60, 140, ZC, 0); });
  sign(960, 150, zpop(f, 2625), ['MỨC LÃI NGÂN HÀNG CÔNG BỐ'], 70);
  ZT(1500, 880, .0001, f);
});
I(2757, 'office', (f, t) => {
  at(960, 470, 1, () => { box(-560, -200, 1120, 400, 22, '#2f2430', 12); ZTX('KHOẢN VAY TRUNG VÀ DÀI HẠN', 0, -110, 62, ZY, 0); ZTX('MỨC THAM CHIẾU RIÊNG', 0, 20, 80, ZC, 0); ZTX('thay đổi theo từng thời kỳ', 0, 130, 56, '#cfeaff', 0); });
  sign(960, 150, zpop(f, 2759), ['CÓ NƠI CÔNG BỐ'], 80); ZN(260, 880, .8, f, 'flat', 'point');
});
I(2871, 'sunR', (f, t) => ZCHAPTER(f, 2871, 4, 'CON SỐ THỨ TƯ', 'BIÊN ĐỘ', 'sunR'));
I(2928, 'room', (f, t) => {
  ZSTACK(960, 770, f, 2930, .6, .35, 480, 'THAM CHIẾU', '+ BIÊN ĐỘ', '?', 330);
  ZT(380, 880, .8, f, 'point', 'point'); sign(1500, 360, zpop(f, 2934), ['PHẦN CỘNG THÊM'], 64, { fill: ZY }); ZARROWR(1330, 440, .6, ZY);
});
I(3000, 'office', (f, t) => {
  ZTX('3 hoặc 4%', 960, 400, 200, ZY); sign(960, 170, zpop(f, 3002), ['TRONG VÍ DỤ SẮP TỚI'], 76);
  sign(960, 640, zpop(f, 3040), ['BIÊN ĐỘ'], 100, { fill: '#cfeaff' }); ZT(300, 880, .8, f, 'flat', 'hold');
});
I(3092, 'sunO', (f, t) => {
  const k = zpop(f, 3094, 12);
  sign(560, 450, k, ['LÃI THAM CHIẾU'], 70, { fill: '#7fb7ea' }); ZTX('+', 960, 450, 130, ZC); sign(1340, 450, zpop(f, 3110), ['BIÊN ĐỘ'], 70, { fill: ZY });
  ZTX('=', 960, 600, 120, ZC); sign(960, 740, zpop(f, 3130), ['LÃI THẢ NỔI'], 110, { fill: '#c9f0c0' });
  sign(960, 150, zpop(f, 3163), ['CHỈ VẬY THÔI'], 90, { fill: ZC });
});
I(3196, 'roomB', (f, t) => {
  at(620, 470, zpop(f, 3200), () => { box(-210, -270, 420, 540, 14, '#fff6e6', 10); ZTX('HÓA ĐƠN', 0, -190, 56, INK, 0); ZTX('?', 0, 20, 220, ZR, 0); }, -.06);
  at(1300, 470, zpop(f, 3226), () => { box(-210, -270, 420, 540, 14, '#fff6e6', 10); ZTX('HÓA ĐƠN', 0, -190, 56, INK, 0); ZTX('?', 0, 20, 220, ZB, 0); }, .06);
  sign(960, 180, zpop(f, 3226), ['CÙNG ƯU ĐÃI'], 80, { fill: ZY }); ZTX('≠', 960, 470, 200, ZY); ZT(1700, 880, .0001, f); ZN(250, 880, .0001, f);
});
I(3360, 'office', (f, t) => {
  ZPAPER2(900, 450, 1.3, f, 'KHẢO SÁT CUỐI THÁNG 11', -.04, 3365); ZSRC('Dân trí 2026', f, 3365);
  ZT(1700, 880, .8, f, 'happy', 'point'); sign(1660, 250, zpop(f, 3395), ['VÍ DỤ THẬT'], 70, { fill: ZY });
});
I(3455, 'room', (f, t) => {
  sign(960, 150, zpop(f, 3457), ['KHỐI NGÂN HÀNG NHÀ NƯỚC'], 72);
  ZSTACK(640, 800, f, 3470, .65, .4, 380, '6,5%', '+4%', '10,5%', 280);
  ZSRC('Dân trí 2026', f, 3457); sign(1300, 420, zpop(f, 3498), ['LÃI THAM CHIẾU'], 56, { fill: '#7fb7ea' }); sign(1300, 560, zpop(f, 3602), ['BIÊN ĐỘ'], 56, { fill: ZY });
  sign(1300, 700, zpop(f, 3655), ['LÃI THẢ NỔI'], 56, { fill: '#c9f0c0' });
});
I(3753, 'dusk', (f, t) => {
  sign(960, 150, zpop(f, 3755), ['Ở MỘT NƠI KHÁC'], 76);
  ZSTACK(640, 800, f, 3765, .65, .4, 380, '6,5%', '+4%', '10,5%', 220);
  ZSTACK(1040, 800, f, 3833, 1.0, .19, 380, '15,7%', '+3%', '18,7%', 260);
  sign(1500, 320, zpop(f, 3780), ['SAU 24 THÁNG ƯU ĐÃI'], 52, { fill: '#cfeaff' }); ZSRC('Dân trí 2026', f, 3755);
});
I(4040, 'roomB', (f, t) => {
  ZSTACK(640, 800, f, 4040, .65, .4, 380, '6,5%', '+4%', '10,5%', 220); ZSTACK(1040, 800, f, 4040, 1.0, .19, 380, '15,7%', '+3%', '18,7%', 260);
  sign(1560, 400, zpop(f, 4042), ['BIÊN ĐỘ THẤP HƠN'], 58, { fill: ZY }); sign(1560, 560, zpop(f, 4088), ['LÃI CƠ SỞ CAO HƠN'], 58, { fill: '#ffd0d0' });
  ZT(250, 880, .8, f, 'think', 'think');
});
I(4166, 'office', (f, t) => {
  ZT(430, 880, .9, f, 'smug', 'think'); ZBUBBLE(1100, 330, zpop(f, 4170), 'NƠI 2 RẺ HƠN?', 80); cross(f, 4230, 1500, 330, 90);
  sign(1250, 640, zpop(f, 4261), ['CON SỐ CUỐI MỚI THU CỦA BẠN'], 62, { fill: ZY });
});
I(4334, 'sunO', (f, t) => {
  ZT(450, 880, .9, f, 'flat', 'hold'); sign(1250, 380, zpop(f, 4336), ['THỬ TÍNH CHÊNH LỆCH'], 90, { fill: ZC }); sign(1250, 600, zpop(f, 4407), ['KHOẢN VAY 2 TỶ'], 80, { fill: ZY });
});
I(4445, 'office', (f, t) => {
  ZBILLS(520, 780, 1, 4); ZCAL(1100, 440, 1, '24', 'THÁNG'); ZCAL(1480, 440, 1, '25', 'THÁNG', ZB);
  sign(960, 150, zpop(f, 4447), ['2 NĂM ĐẦU TRẢ ĐỀU'], 76); ZARROWR(1290, 440, .5, ZY);
  sign(1290, 740, zpop(f, 4519), ['DƯ NỢ CÒN 1,8 TỶ'], 66, { fill: '#cfeaff' });
});
I(4611, 'room', (f, t) => {
  sign(960, 150, zpop(f, 4613), ['KHOẢN TRẢ THÁNG 25'], 80);
  ZCOLS(f, [{ v: 24.08, col: '#7fb7ea', at: 4616, txt: '24', lab: 'LÃI 10,5%', ls: 34 }, { v: 27.08, col: '#6fc07f', at: 4750, txt: '27', lab: 'LÃI 12,5%', ls: 34 }, { v: 30.83, col: ZO, at: 4849, txt: '30,8', lab: 'LÃI 15%', ls: 34 }, { v: 36.38, col: ZR, at: 5009, txt: '36,4', lab: 'LÃI 18,7%', ls: 34 }], { x0: 560, gap: 310, base: 770, w: 210, maxH: 440, maxV: 36.38, sz: 56 });
  ZTX('triệu', 1700, 440, 50, ZC); ZSRC('Tự tính theo ví dụ', f, 4616); ZTAGR('minh họa', f, 4616);
});
I(5053, 'room', (f, t) => {
  ZCOLS(f, [{ v: 24.08, col: '#7fb7ea', at: 5053, txt: '24', lab: 'LÃI 10,5%', ls: 34 }, { v: 27.08, col: '#6fc07f', at: 5053, txt: '27', lab: 'LÃI 12,5%', ls: 34 }, { v: 30.83, col: ZO, at: 5053, txt: '30,8', lab: 'LÃI 15%', ls: 34 }, { v: 36.38, col: ZR, at: 5053, txt: '36,4', lab: 'LÃI 18,7%', ls: 34 }], { x0: 460, gap: 290, base: 770, w: 210, maxH: 440, maxV: 36.38, sz: 56 });
  sign(960, 150, zpop(f, 5055), ['CÙNG KHOẢN VAY · CÙNG THÁNG 25'], 66);
  if (t > 100) { const k = zpop(f, 5152, 10); at(1480, 420, k, () => { limb([[0, -120], [60, -120], [60, 200], [0, 200]], ZY, 14); }); sign(1720, 330, k, ['CHÊNH'], 58, { fill: ZY }); sign(1720, 460, k, ['hơn 12 triệu'], 54, { fill: ZC }); sign(1720, 590, zpop(f, 5170), ['MỖI THÁNG'], 54, { fill: '#cfeaff' }); }
  ZSRC('Tự tính theo ví dụ', f, 5053);
});
I(5276, 'office', (f, t) => {
  ZT(300, 880, .85, f, 'shock', 'up'); sign(960, 150, zpop(f, 5278), ['HÃY DỪNG MỘT CHÚT'], 84, { fill: ZY });
  ZCOLS(f, [{ v: 19.64, col: '#6fc07f', at: 5340, txt: 'gần 20', lab: 'THÁNG 24', ls: 38 }, { v: 30.83, col: ZR, at: 5440, txt: '30+', lab: 'THÁNG 25', ls: 38 }], { x0: 960, gap: 520, base: 770, w: 270, maxH: 440, maxV: 30.83, sz: 62 });
  ZTX('triệu', 1640, 560, 52, ZC); ZTAGR('minh họa', f, 5340);
});
I(5510, 'dusk', (f, t) => {
  ZTX('+57%', 960, 380, 260, ZR); sign(960, 640, zpop(f, 5512), ['TĂNG HƠN MỘT NỬA'], 92, { fill: ZY }); sign(960, 780, zpop(f, 5534), ['TRONG ĐÚNG MỘT THÁNG'], 66, { fill: ZC });
  ZARROWD(380, 400, 1.1, ZR, Math.PI); ZARROWD(1540, 400, 1.1, ZR, Math.PI); ZSRC('Tự tính theo ví dụ', f, 5512);
});
I(5576, 'roomB', (f, t) => {
  ZT(520, 880, .95, f, 'sad', 'think'); ZBUBBLE(1160, 330, zpop(f, 5580), 'LƯƠNG ĐÂU TĂNG?', 76);
  ZWAVE(1000, 740, 600, 120, 0, 0, 1, '#8a909c'); limb([[1000, 700], [1600, 700]], ZB, 14); sign(1300, 790, zpop(f, 5611), ['THU NHẬP'], 44, { fill: '#cfeaff' });
  if (t > 100) ZSTAMP(1300, 540, f, 5680, 'ĐÚNG', ZG, .06, 90);
});
I(5761, 'office', (f, t) => {
  ZPAPER2(760, 470, 1.35, f, 'GIA ĐÌNH Ở HÀ NỘI', -.05, 5765); ZSRC('Vietstock 2026', f, 5763);
  sign(1470, 360, zpop(f, 5850), ['MỘT TRƯỜNG HỢP'], 60, { fill: ZY }); sign(1470, 500, zpop(f, 5895), ['KHÔNG PHẢI MỨC CHUNG'], 52, { fill: ZC }); ZT(1700, 880, .75, f, 'flat', 'hold');
});
I(5939, 'city', (f, t) => {
  ZHOUSEB(520, 830, 1.5, f, true); sign(520, 190, zpop(f, 5941), ['CĂN HỘ 4,5 TỶ'], 78, { fill: ZY });
  sign(1180, 400, zpop(f, 6014), ['VAY 44% GIÁ TRỊ'], 66, { fill: '#cfeaff' }); sign(1180, 560, zpop(f, 6076), ['TRONG 20 NĂM'], 66, { fill: '#c9f0c0' });
  ZSRC('Vietstock 2026', f, 5941); ZT(1620, 880, .8, f, 'flat', 'hang');
});
I(6117, 'room', (f, t) => {
  sign(960, 150, zpop(f, 6119), ['LÃI CỐ ĐỊNH 24 THÁNG ĐẦU'], 72);
  ZTX('7,5%', 560, 420, 200, ZY); ZCAL(560, 640, .45, '24', 'THÁNG'); ZARROWR(960, 430, 1, ZY);
  ZBILLS(1380, 600, 1.1, 4); sign(1380, 330, zpop(f, 6211), ['~21 triệu / tháng'], 66, { fill: '#c9f0c0' }); ZSRC('Vietstock 2026', f, 6119);
});
I(6287, 'dusk', (f, t) => {
  ZCAL(500, 420, 1.2, '2026', 'CUỐI NĂM'); ZARROWR(860, 420, 1, ZY); ZTX('15%', 1260, 400, 230, ZR); sign(1260, 590, zpop(f, 6342), ['THẢ NỔI'], 80, { fill: ZC });
  sign(960, 790, zpop(f, 6414), ['THÁNG ĐẦU SAU ĐIỀU CHỈNH'], 56, { fill: '#cfeaff' }); ZSRC('Vietstock 2026', f, 6289);
});
I(6451, 'roomB', (f, t) => {
  ZCOLS(f, [{ v: 21, col: ZG, at: 6455, txt: '21', lab: 'HAI NĂM ĐẦU', ls: 36 }, { v: 31, col: ZR, at: 6480, txt: 'gần 31', lab: 'SAU ĐIỀU CHỈNH', ls: 36 }], { x0: 700, gap: 520, base: 770, w: 270, maxH: 440, maxV: 31, sz: 60 });
  ZTX('triệu', 1400, 430, 50, ZC); sign(1620, 560, zpop(f, 6549), ['+ ~10 TRIỆU'], 70, { fill: ZY }); sign(1620, 690, zpop(f, 6590), ['MỖI THÁNG'], 56, { fill: ZC });
  ZSRC('Vietstock 2026', f, 6453);
});
I(6652, 'night', (f, t) => {
  ZT(520, 880, .95, f, 'sad', 'hang'); sign(1180, 330, zpop(f, 6654), ['CÒN 18 NĂM'], 100, { fill: ZY });
  ZCAL(1000, 600, .7, '18', 'NĂM'); ZARROWD(1400, 580, .8, ZR); sign(1560, 760, zpop(f, 6691), ['THU NHẬP GIẢM'], 62, { fill: '#ffd0d0' });
  ZSRC('Vietstock 2026', f, 6654);
});
I(6760, 'office', (f, t) => {
  sign(960, 150, zpop(f, 6762), ['SO VỚI KHOẢN VAY GIẢ ĐỊNH'], 74);
  at(560, 470, zpop(f, 6765), () => { box(-300, -240, 600, 480, 24, ZC, 10); ZTX('GIẢ ĐỊNH', 0, -170, 54, INK, 0); ZTX('21 → 30+', 0, 0, 100, ZR, 0); ZTX('triệu', 0, 110, 50, INK, 0); });
  ZTX('≈', 960, 470, 190, ZY);
  at(1360, 470, zpop(f, 6770), () => { box(-300, -240, 600, 480, 24, ZC, 10); ZTX('HÀ NỘI', 0, -170, 54, INK, 0); ZTX('21 → 31', 0, 0, 100, ZR, 0); ZTX('triệu', 0, 110, 50, INK, 0); });
  sign(960, 790, zpop(f, 7007), ['CÙNG MỘT CỠ'], 70, { fill: ZY });
});
I(7133, 'sunP', (f, t) => {
  ZT(450, 880, .9, f, 'think', 'think'); sign(1250, 330, zpop(f, 7135), ['TỔNG TIỀN LÃI'], 100, { fill: ZY }); sign(1250, 550, zpop(f, 7181), ['CẢ ĐỜI KHOẢN VAY'], 90, { fill: ZC });
});
I(7242, 'room', (f, t) => {
  sign(960, 150, zpop(f, 7244), ['LÃI CỐ ĐỊNH 7,5% SUỐT 20 NĂM'], 66);
  ZHB(f, [{ v: 1.51, col: ZG, at: 7300, lab: '7,5%', txt: '1,5 tỷ' }], { x0: 560, y0: 480, maxW: 700, maxV: 3.4, sz: 70 });
  ZSRC('Tự tính theo ví dụ', f, 7244); ZTAGR('minh họa', f, 7244); ZBILLS(1500, 780, 1, 3);
});
I(7455, 'office', (f, t) => {
  ZHB(f, [{ v: 1.51, col: ZG, at: 7456, lab: '7,5%', txt: '1,5 tỷ' }, { v: 1.99, col: '#7fb7ea', at: 7650, lab: '10,5%', txt: '2 tỷ' }, { v: 2.32, col: '#6fc07f', at: 7740, lab: '12,5%', txt: '2,3 tỷ' }, { v: 2.73, col: ZO, at: 7835, lab: '15%', txt: '2,7 tỷ' }, { v: 3.33, col: ZR, at: 7925, lab: '18,7%', txt: '3,3 tỷ' }], { x0: 520, y0: 290, gap: 130, maxW: 720, maxV: 3.4, sz: 62 });
  sign(960, 150, zpop(f, 7457), ['2 NĂM ĐẦU 7,5% · RỒI THẢ NỔI'], 66); ZSRC('Tự tính theo ví dụ', f, 7457); ZTAGR('minh họa', f, 7457);
});
I(7962, 'dusk', (f, t) => {
  ZWAVE(300, 760, 1300, 460, f, 7965, 8060); sign(960, 150, zpop(f, 7964), ['LÃI KHÔNG ĐỨNG YÊN'], 80);
  ZTAGR('minh họa', f, 7964); sign(1660, 300, zpop(f, 8045), ['LÊN VÀ XUỐNG'], 60, { fill: ZY }); ZT(1700, 880, .75, f, 'flat', 'shrug');
});
I(8107, 'room', (f, t) => {
  ZSTAMP(960, 420, f, 8109, 'PHÉP TÍNH MINH HỌA', ZR, -.05, 100); ZSTAMP(960, 640, f, 8155, 'KHÔNG PHẢI DỰ BÁO', ZB, .04, 90);
  ZT(280, 880, .8, f, 'flat', 'hang'); ZN(1650, 880, .8, f, 'flat', 'hold');
});
I(8197, 'city', (f, t) => {
  at(620, 540, zpop(f, 8200), () => { ZCAL(0, 0, 1, '1', 'NĂM'); }); ZTX('7,5%', 620, 780, 90, ZG);
  at(1300, 520, zpop(f, 8240), () => { ZCAL(0, 0, 1.4, '3', 'NĂM', ZR); }); ZTX('10,5% – 18,7%', 1300, 840, 76, ZR);
  ZARROWR(960, 530, .9, ZY); sign(960, 160, zpop(f, 8287), ['NĂM THỨ BA LỚN HƠN NHIỀU'], 70);
});
I(8358, 'roomB', (f, t) => {
  ZT(560, 880, .95, f, 'smug', 'point'); sign(1250, 330, zpop(f, 8360), ['NHIỀU NGƯỜI CHỈ NHỚ'], 78, { fill: ZC }); sign(1250, 540, zpop(f, 8383), ['CON SỐ NĂM ĐẦU'], 92, { fill: ZY });
});
I(8434, 'night', (f, t) => {
  ZT(430, 880, .9, f, 'think', 'think'); ZBUBBLE(1180, 340, zpop(f, 8436), 'VÌ SAO LẠI VẬY?', 90);
});
I(8473, 'dusk', (f, t) => {
  ZT(400, 880, .85, f, 'happy', 'hold'); at(1180, 520, zpop(f, 8475), () => { ZCONTRACT(0, 0, .55, f, [], 0); }); ZHOUSEB(1650, 800, 1.1, f, true);
  sign(960, 150, zpop(f, 8476), ['KHI KÝ HỢP ĐỒNG'], 80); sign(960, 790, zpop(f, 8522), ['ĐANG LO CHUYỆN CHƯA CÓ NHÀ'], 56, { fill: ZC });
});
I(8586, 'sunO', (f, t) => {
  ZTX('7,5%', 640, 430, 240, ZY); ZCHECK(1000, 400, 1.7); sign(1300, 600, zpop(f, 8618), ['CHUYỆN TỐT'], 90, { fill: ZC }); ZT(1700, 880, .8, f, 'happy', 'thumb');
});
I(8668, 'roomG', (f, t) => {
  at(560, 450, 1, () => { ZCAL(0, 0, zpop(f, 8670), '24', 'THÁNG', ZB); });
  sign(1280, 330, zpop(f, 8672), ['HAI NĂM NGHE RẤT XA'], 70); const k = zg(f, 8724, 8760); ZARROWR(1000 + 20 * Math.sin(f * .2), 450, .8, ZY);
  sign(1280, 540, zpop(f, 8730), ['CHO ĐẾN KHI NÓ ĐẾN'], 66, { fill: ZY }); sign(960, 790, zpop(f, 8766), ['CHỈ CẦN BIẾT CON SỐ NÀO Ở ĐÂU'], 56, { fill: ZC });
});
I(8834, 'dusk', (f, t) => {
  ZT(960, 880, .5, f, 'think', 'think');
  sign(960, 150, zpop(f, 8836), ['LÃI THẢ NỔI CAO · LÀM GÌ?'], 74);
  for (const [i, x, t0, tt] of [[1, 380, 8926, 'HƯỚNG 1'], [2, 960, 8950, 'HƯỚNG 2'], [3, 1540, 8975, 'HƯỚNG 3']]) { sign(x, 420, zpop(f, t0), [tt], 78, { fill: i === 1 ? '#cfeaff' : i === 2 ? '#c9f0c0' : ZY }); }
  ZSRC('Vietstock 2026', f, 8926);
});
I(8998, 'office', (f, t) => {
  ZBANK(480, 800, 1.1); ZBANK(1440, 800, 1.1); ZARROWR(960, 560 + 8 * Math.sin(f * .2), 1.2, ZY);
  sign(960, 150, zpop(f, 9000), ['HƯỚNG 1: CHUYỂN NGÂN HÀNG'], 70); sign(960, 800 - 80, zpop(f, 9046), ['LÃI TỐT HƠN · CỐ ĐỊNH DÀI HƠN'], 50, { fill: ZC });
});
I(9152, 'room', (f, t) => {
  sign(960, 150, zpop(f, 9154), ['HƯỚNG 2: TRẢ TRƯỚC MỘT PHẦN'], 70);
  ZBILLS(560, 780, 1.3, 5); ZARROWR(980, 560, 1, ZY); ZBANK(1440, 800, 1.1);
});
I(9228, 'city', (f, t) => {
  sign(960, 150, zpop(f, 9230), ['HƯỚNG 3: BÁN BỚT TÀI SẢN'], 70);
  ZHOUSEB(960, 830, 1.6, f); at(960, 450, zpop(f, 9250), () => { box(-120, -50, 240, 100, 12, ZR, 9); ZTX('BÁN', 0, 4, 80, ZC); });
});
I(9305, 'sunO', (f, t) => {
  ZT(470, 880, .9, f, 'strain', 'shrug'); sign(1260, 330, zpop(f, 9307), ['BA HƯỚNG NÀY'], 94, { fill: ZC }); sign(1260, 540, zpop(f, 9330), ['ĐỀU CÓ CÁI GIÁ'], 94, { fill: ZY });
});
I(9373, 'office', (f, t) => {
  sign(960, 150, zpop(f, 9375), ['CHUYỂN NGÂN HÀNG: TÍNH TỔNG CHI PHÍ'], 66);
  [['PHÍ TRẢ NỢ TRƯỚC HẠN', 9518], ['PHÍ THẨM ĐỊNH', 9578], ['CÔNG CHỨNG', 9601], ['ĐĂNG KÝ GIAO DỊCH BẢO ĐẢM', 9625]].forEach(([t0, a], i) => { sign(960, 330 + i * 125, zpop(f, a), [t0], 62, { fill: i % 2 ? '#cfeaff' : ZC }); });
  ZT(250, 880, .75, f, 'flat', 'point'); ZSRC('Vietstock 2026', f, 9375);
});
I(9673, 'room', (f, t) => {
  at(760, 470, zpop(f, 9675), () => { box(-300, -170, 600, 340, 40, ZY, 12); ZTX('ƯU ĐÃI ĐẸP', 0, -20, 90, INK, 0); ell(260, -110, 70, 70, '#f6d9a8', 0); ell(300, -70, 60, 60, '#f6d9a8', 0); });
  sign(1480, 340, zpop(f, 9726), ['BỊ PHÍ ĂN MẤT'], 68, { fill: '#ffd0d0' }); ZBILLS(1480, 700, 1, 3); ZARROWD(1480, 520, .6, ZR);
  ZT(260, 880, .75, f, 'strain', 'hang');
});
I(9798, 'office', (f, t) => {
  sign(960, 150, zpop(f, 9800), ['TRẢ TRƯỚC MỘT PHẦN'], 84, { fill: ZY });
  ZCOLS(f, [{ v: 1.8, col: '#7fb7ea', at: 9900, txt: '1,8 tỷ', lab: 'SAU 24 THÁNG', ls: 38 }, { v: 1.3, col: ZG, at: 10204, txt: '1,3 tỷ', lab: 'TRẢ TRƯỚC 500 TRIỆU', ls: 38 }], { x0: 660, gap: 600, base: 770, w: 290, maxH: 460, maxV: 1.8, sz: 66 });
  ZSRC('Tự tính theo ví dụ', f, 9900); ZTAGR('ví dụ giả định', f, 9900);
});
I(9986, 'roomB', (f, t) => {
  sign(960, 150, zpop(f, 9988), ['LÃI THẢ NỔI 13%'], 84, { fill: ZC });
  ZTX('19,5 triệu', 620, 430, 130, ZR); sign(620, 590, zpop(f, 10061), ['LÃI THÁNG ĐẦU'], 56, { fill: '#ffd0d0' });
  ZARROWR(1010, 430, .9, ZY); ZTX('1,3 tỷ', 1400, 430, 130, ZG); ZTX('-5,4 triệu', 1400, 590, 120, ZY); sign(1400, 740, zpop(f, 10251), ['LÃI THÁNG ĐẦU GIẢM'], 54, { fill: '#c9f0c0' });
  ZSRC('Tự tính theo ví dụ', f, 9988);
});
I(10336, 'office', (f, t) => {
  const xs = [380, 760, 1050, 1260, 1480];
  sign(960, 150, zpop(f, 10338), ['CHỈ LÀ PHÉP TÍNH'], 80); ZTX('500 triệu × 13% ÷ 12', 960, 440, 120, ZY); ZTX('= 5,4 triệu', 960, 600, 120, ZC);
  ZT(260, 880, .75, f, 'happy', 'hold'); ZSRC('Vietstock 2026', f, 10338);
});
I(10527, 'dusk', (f, t) => {
  sign(960, 150, zpop(f, 10529), ['CẦN XEM CÓ PHÍ TRẢ NỢ TRƯỚC HẠN'], 62, { fill: ZY }); ZMAG(620, 480, 1.7, -.2); ZCONTRACT(1220, 500, .75, f, [], .03);
  ZT(260, 880, .0001, f);
});
I(10644, 'room', (f, t) => {
  ZJAR(600, 780, 1.8, .6); sign(1300, 360, zpop(f, 10646), ['KHÔNG DÙNG HẾT TIẾT KIỆM'], 56, { fill: '#ffd0d0' });
  sign(1300, 560, zpop(f, 10721), ['GIỮ QUỸ DỰ PHÒNG'], 74, { fill: ZY }); ZT(1740, 880, .6, f, 'flat', 'hold');
});
I(10794, 'city', (f, t) => {
  ZHOUSEB(520, 830, 1.5, f); at(520, 440, zpop(f, 10800), () => { box(-120, -50, 240, 100, 12, ZR, 9); ZTX('BÁN', 0, 4, 80, ZC); });
  sign(1250, 330, zpop(f, 10796), ['BÁN TÀI SẢN'], 90, { fill: ZY }); sign(1250, 500, zpop(f, 10830), ['LỰA CHỌN KHÓ'], 80, { fill: ZC }); sign(1250, 680, zpop(f, 10892), ['NÊN TÍNH NẾU KHOẢN TRẢ VƯỢT KHẢ NĂNG'], 44, { fill: '#cfeaff' });
  ZSRC('Vietstock 2026', f, 10796);
});
I(10994, 'office', (f, t) => {
  sign(960, 150, zpop(f, 10996), ['TIỀN THỰC NHẬN = GIÁ BÁN TRỪ'], 70);
  [['DƯ NỢ', 11016], ['PHÍ TẤT TOÁN', 11092], ['THUẾ PHÍ', 11109], ['NGHĨA VỤ KHÁC', 11130]].forEach(([t0, a], i) => { sign(480 + (i % 2) * 960, 380 + Math.floor(i / 2) * 150, zpop(f, a), [t0], 64, { fill: i % 2 ? '#ffd0d0' : '#cfeaff' }); });
  ZT(960, 880, .7, f, 'think', 'think');
});
I(11165, 'dusk', (f, t) => {
  ZHOUSEB(560, 830, 1.5, f); ZARROWD(560, 330, .8, ZR); sign(1250, 400, zpop(f, 11167), ['BÁN GẤP LÚC THỊ TRƯỜNG CHẬM'], 60, { fill: ZC }); sign(1250, 560, zpop(f, 11201), ['CÓ THỂ PHẢI GIẢM GIÁ'], 70, { fill: ZY });
});
I(11257, 'roomB', (f, t) => {
  ZHOUSEB(1480, 820, 1.2, f); at(1480, 520, zpop(f, 11262), () => { box(-110, -45, 220, 90, 12, ZR, 9); ZTX('BÁN', 0, 4, 70, ZC); });
  ZT(420, 880, .85, f, 'strain', 'hold'); ZBUBBLE(720, 340, zpop(f, 11348), 'THẤP HƠN VÀI TRĂM TRIỆU', 54); sign(960, 150, zpop(f, 11259), ['MỘT NGƯỜI VAY RAO BÁN NHÀ'], 66);
  ZSRC('Vietstock 2026', f, 11259);
});
I(11435, 'night', (f, t) => {
  ZT(560, 880, .95, f, 'flat', 'shrug'); sign(1300, 360, zpop(f, 11437), ['KHÔNG BIẾT SẼ CHỌN GÌ'], 76, { fill: ZC }); sign(1300, 590, zpop(f, 11490), ['QUYẾT ĐỊNH KHÓ · PHẢI TÍNH KỸ'], 56, { fill: ZY });
});
I(11575, 'office', (f, t) => {
  ZT(420, 880, .85, f, 'flat', 'hold'); ZN(1500, 880, .85, f, 'happy', 'point');
  sign(960, 150, zpop(f, 11577), ['ĐỪNG CHỜ ĐẾN KHI HẾT KHẢ NĂNG TRẢ'], 62, { fill: ZY }); ZSRC('Vietstock 2026', f, 11577);
  ZBUBBLE(1030, 440, zpop(f, 11720), 'KỲ HẠN?', 70);
});
I(11715, 'room', (f, t) => {
  sign(960, 150, zpop(f, 11717), ['LÀM VIỆC VỚI NGÂN HÀNG SỚM'], 72);
  for (const [i, tt] of ['KỲ HẠN', 'CÁCH TRẢ NỢ', 'CHUYỂN ĐỔI KHOẢN VAY'].entries()) sign(960, 360 + i * 140, zpop(f, 11720 + i * 50), [tt], 72, { fill: ['#cfeaff', '#c9f0c0', ZY][i] });
  ZARROWD(1600, 520, .8, ZG); sign(1600, 330, zpop(f, 11829), ['GIẢM ÁP LỰC'], 54, { fill: '#c9f0c0' });
});
I(11905, 'sunB', (f, t) => {
  ZT(450, 880, .9, f, 'happy', 'hold'); sign(1260, 330, zpop(f, 11907), ['LỜI KHUYÊN TỪ CHUYÊN GIA'], 70, { fill: ZC }); sign(1260, 530, zpop(f, 11969), ['VIDEO CHỈ KỂ LẠI'], 84, { fill: ZY }); sign(1260, 710, zpop(f, 12005), ['KHÔNG KHUYÊN THAY HỌ'], 66, { fill: '#cfeaff' });
});
I(12051, 'sunR', (f, t) => {
  ZT(430, 880, .9, f, 'shock', 'flail'); sign(1230, 360, zpop(f, 12053), ['VÌ SAO'], 120, { fill: ZC }); sign(1230, 590, zpop(f, 12062), ['ĐANG NÓNG?'], 130, { fill: ZY });
});
I(12104, 'city', (f, t) => {
  at(520, 600, zpop(f, 12106), () => { box(-210, -140, 420, 280, 16, '#fff6e6', 10); poly([[-210, -140], [0, 20], [210, -140]], '#e8dcc0', 8); box(-60, 60, 120, 60, 8, ZR, 6); });
  ZBANK(1450, 840, 1.1); ZARROWR(980 + 20 * Math.sin(f * .15), 560, 1, ZY);
  sign(960, 150, zpop(f, 12108), ['ĐẦU THÁNG 12 · CÔNG VĂN TỪ HIỆP HỘI'], 62); sign(960, 800, zpop(f, 12150), ['GỬI THỦ TƯỚNG, NGÂN HÀNG NHÀ NƯỚC, CÁC BỘ'], 42, { fill: ZC });
  ZSRC('Dân trí 2026', f, 12108);
});
I(12277, 'dusk', (f, t) => {
  ZTX('16 đến 18%', 960, 400, 210, ZR); sign(960, 640, zpop(f, 12280), ['LÃI THẢ NỔI CÓ NƠI LÊN TỚI'], 70, { fill: ZC }); sign(960, 780, zpop(f, 12395), ['ÁP LỰC LỚN LÊN NGƯỜI VAY'], 62, { fill: ZY });
  ZSRC('Dân trí 2026', f, 12279); ZARROWD(230, 400, .9, ZR, Math.PI); ZARROWD(1690, 400, .9, ZR, Math.PI);
});
I(12452, 'office', (f, t) => {
  ZTX('ĐỀ NGHỊ', 960, 340, 130, ZY); ZARROWD(960, 560, 1.3, ZG); sign(960, 780, zpop(f, 12488), ['GIẢM LÃI SUẤT CHO VAY'], 76, { fill: '#c9f0c0' });
  ZSRC('Dân trí 2026', f, 12454);
});
I(12549, 'roomB', (f, t) => {
  ZSTAMP(700, 420, f, 12551, 'KIẾN NGHỊ', ZB, -.05, 100); ZSTAMP(1260, 640, f, 12625, 'KHÔNG PHẢI QUYẾT ĐỊNH', ZR, .04, 70); sign(1260, 790, zpop(f, 12640), ['của ngân hàng'], 50, { fill: ZC });
  ZT(260, 880, .8, f, 'think', 'think');
});
I(12679, 'office', (f, t) => {
  ZPAPER2(900, 450, 1.3, f, 'KHẢO SÁT CUỐI THÁNG 11', .04, 12683); ZSRC('Dân trí 2026', f, 12681);
  sign(1560, 360, zpop(f, 12750), ['LÃI VAY MUA NHÀ'], 62, { fill: ZC }); sign(1560, 500, zpop(f, 12770), ['PHÂN HÓA MẠNH'], 66, { fill: ZY }); ZT(260, 880, .75, f, 'flat', 'point');
});
I(12808, 'room', (f, t) => {
  sign(960, 150, zpop(f, 12810), ['LÃI THẢ NỔI THEO NHÓM'], 76);
  ZHB(f, [{ v: 12.5, col: ZB, at: 12815, lab: 'NHÀ NƯỚC', txt: '10,5 – 12,5%' }, { v: 16, col: ZO, at: 12909, lab: 'TƯ NHÂN', txt: '13 – 16%' }], { x0: 560, y0: 400, gap: 200, maxW: 720, maxV: 18, h: 110, sz: 58 });
  ZSRC('Dân trí 2026', f, 12810);
});
I(13010, 'dusk', (f, t) => {
  ZHB(f, [{ v: 12.5, col: ZB, at: 13011, lab: 'NHÀ NƯỚC', txt: '10,5 – 12,5%' }, { v: 16, col: ZO, at: 13011, lab: 'TƯ NHÂN', txt: '13 – 16%' }, { v: 18, col: ZR, at: 13040, lab: 'CAO NHẤT', txt: '16 – 18%' }], { x0: 560, y0: 330, gap: 160, maxW: 720, maxV: 18, h: 100, sz: 54 });
  sign(960, 150, zpop(f, 13012), ['16–18% LÀ MỨC CAO NHẤT HIỆP HỘI NÊU'], 58, { fill: ZY }); sign(960, 800, zpop(f, 13123), ['KHÔNG PHẢI MỨC MỌI NGƯỜI GẶP'], 62, { fill: ZC });
  ZSRC('Dân trí 2026', f, 13012);
});
I(13168, 'sunO', (f, t) => {
  ZT(450, 880, .9, f, 'flat', 'point'); sign(1260, 330, zpop(f, 13170), ['ĐỂ KHÔNG AI TƯỞNG'], 80, { fill: ZC }); sign(1260, 540, zpop(f, 13238), ['LÃI NÀO CŨNG CAO NHƯ VẬY'], 66, { fill: ZY });
  ZCHECK(1700, 540, 1.1, true);
});
I(13294, 'room', (f, t) => {
  sign(960, 150, zpop(f, 13296), ['CON SỐ BẠN GẶP PHỤ THUỘC'], 76);
  at(420, 500, zpop(f, 13330), () => { ZBANK(0, 140, .7); }); sign(420, 740, zpop(f, 13335), ['NGÂN HÀNG'], 52, { fill: '#cfeaff' });
  at(960, 500, zpop(f, 13370), () => { ZCONTRACT(0, 0, .42, f, [], 0); }); sign(960, 740, zpop(f, 13372), ['CÔNG THỨC TRONG HỢP ĐỒNG'], 44, { fill: ZC });
  at(1500, 500, zpop(f, 13410), () => { ZCAL(0, 0, .8, '?', 'THỜI ĐIỂM'); }); sign(1500, 740, zpop(f, 13412), ['THỜI ĐIỂM KÝ'], 52, { fill: ZY });
});
I(13449, 'city', (f, t) => {
  sign(960, 150, zpop(f, 13451), ['DƯ NỢ BẤT ĐỘNG SẢN CẢ NƯỚC'], 70); ZSRC('Dân trí 2026', f, 13451);
  for (let i = 0; i < 7; i++) { const g = zg(f, 13480 + i * 8, 13500 + i * 8); ZBILLS(380 + i * 150, 800 - (i % 2) * 0, 1 * g + .001, 1 + (i % 3)); }
  ZTX('hơn 5,2 triệu tỷ đồng', 960, 380, 100, ZY); sign(960, 640, zpop(f, 13523), ['ĐẾN NGÀY 31 THÁNG 8'], 60, { fill: ZC }); ZT(1750, 880, .0001, f);
});
I(13644, 'office', (f, t) => {
  sign(960, 150, zpop(f, 13646), ['DƯ NỢ CHO NGƯỜI MUA ĐỂ Ở'], 70);
  ZCOLS(f, [{ v: .12, col: ZG, at: 13650, txt: 'tăng ~1%', lab: 'MUA ĐỂ Ở', ls: 38 }, { v: 1, col: ZB, at: 13750, txt: 'cao hơn nhiều', lab: 'KINH DOANH BĐS', ls: 36, size: 50 }], { x0: 660, gap: 600, base: 770, w: 290, maxH: 440, maxV: 1, sz: 62 });
  ZSRC('Dân trí 2026', f, 13646); ZTAGR('minh họa', f, 13646);
});
I(13831, 'room', (f, t) => {
  sign(960, 150, zpop(f, 13833), ['BỘ XÂY DỰNG NHẬN ĐỊNH'], 76);
  [['LÃI CAO', 13836, ZR], ['HẠN MỨC VAY THẤP', 13878, ZO], ['CHỨNG MINH THU NHẬP CHẶT', 13920, ZP]].forEach(([t0, a, c], i) => { sign(960, 340 + i * 150, zpop(f, a), [t0], 78, { fill: ZC }); ZARROWD(260 + 0, 340 + i * 150, .0001, c); });
  ZT(250, 880, .75, f, 'flat', 'point'); ZTX('→ HẠN CHẾ SỨC MUA', 960, 800, 66, ZY); ZSRC('Dân trí 2026', f, 13833);
});
I(13995, 'dusk', (f, t) => {
  sign(960, 150, zpop(f, 13997), ['GIAO DỊCH THÀNH CÔNG QUÝ 3'], 70);
  ZCOLS(f, [{ v: 1, col: '#7fb7ea', at: 14000, txt: '', lab: 'QUÝ 2', ls: 40 }, { v: .92, col: ZR, at: 14050, txt: '-8%', lab: 'QUÝ 3', ls: 40 }], { x0: 700, gap: 520, base: 770, w: 270, maxH: 440, sz: 90 });
  ZARROWD(1500, 450, .9, ZR); ZSRC('Dân trí 2026', f, 13997); ZTAGR('minh họa', f, 13997);
});
I(14122, 'sunP', (f, t) => {
  sign(960, 270, zpop(f, 14124), ['CON SỐ NÓI VỀ THỊ TRƯỜNG CHUNG'], 66, { fill: ZC });
  at(960, 560, zpop(f, 14186), () => { ZCONTRACT(0, 0, .6, f, [], 0); }); sign(960, 840 - 40, zpop(f, 14190), ['CÂU CHUYỆN CỦA BẠN NẰM Ở ĐÂY'], 58, { fill: ZY });
});
I(14265, 'roomB', (f, t) => {
  ZT(450, 880, .9, f, 'happy', 'point'); sign(1260, 330, zpop(f, 14267), ['BỐN CÂU'], 130, { fill: ZY }); sign(1260, 560, zpop(f, 14370), ['ĐỂ TỰ HỎI'], 100, { fill: ZC });
});
I(14423, 'office', (f, t) => {
  at(960, 450, zpop(f, 14425), () => { ell(-520, 0, 70, 70, ZY, 9); words('1', -520, 5, 90, INK); }); sign(1010, 400, zpop(f, 14426), ['LÃI ƯU ĐÃI'], 90, { fill: ZC }); sign(1010, 560, zpop(f, 14444), ['KÉO DÀI ĐẾN THÁNG NÀO?'], 66, { fill: '#cfeaff' }); sign(1010, 700, zpop(f, 14500), ['GHI TRONG ĐIỀU KHOẢN NÀO?'], 56, { fill: ZY });
  ZT(260, 880, .7, f, 'think', 'think');
});
I(14543, 'room', (f, t) => {
  at(960, 450, zpop(f, 14545), () => { ell(-520, 0, 70, 70, ZY, 9); words('2', -520, 5, 90, INK); }); sign(1010, 360, zpop(f, 14546), ['CÔNG THỨC THẢ NỔI'], 86, { fill: ZC }); sign(1010, 530, zpop(f, 14623), ['LÃI THAM CHIẾU LÀ GÌ?'], 66, { fill: '#cfeaff' }); sign(1010, 680, zpop(f, 14661), ['BIÊN ĐỘ BAO NHIÊU?'], 66, { fill: ZY });
  ZT(250, 880, .7, f, 'think', 'think');
});
I(14719, 'dusk', (f, t) => {
  at(960, 450, zpop(f, 14721), () => { ell(-520, 0, 70, 70, ZY, 9); words('3', -520, 5, 90, INK); }); sign(1010, 330, zpop(f, 14722), ['NẾU LÃI LÊN CAO NHẤT'], 78, { fill: ZC }); sign(1010, 500, zpop(f, 14834), ['KHOẢN TRẢ MỖI THÁNG?'], 78, { fill: ZY }); sign(1010, 680, zpop(f, 14895), ['SO VỚI THU NHẬP HIỆN TẠI'], 60, { fill: '#cfeaff' });
  ZT(250, 880, .7, f, 'strain', 'think');
});
I(14941, 'night', (f, t) => {
  at(960, 450, zpop(f, 14943), () => { ell(-520, 0, 70, 70, ZY, 9); words('4', -520, 5, 90, INK); }); sign(1010, 330, zpop(f, 14944), ['TRẢ TRƯỚC HOẶC CHUYỂN'], 78, { fill: ZC }); sign(1010, 520, zpop(f, 15010), ['PHÍ LÀ BAO NHIÊU?'], 86, { fill: ZY }); sign(1010, 690, zpop(f, 15036), ['TÍNH TRONG KHOẢN NÀO?'], 66, { fill: '#cfeaff' });
  ZT(250, 880, .7, f, 'think', 'think');
});
I(15081, 'sunG', (f, t) => {
  ZT(450, 880, .9, f, 'happy', 'hold'); sign(1260, 300, zpop(f, 15083), ['KHÔNG CHO ĐÁP ÁN ĐÚNG'], 74, { fill: ZC }); sign(1260, 500, zpop(f, 15146), ['GIÚP BẠN BIẾT'], 80, { fill: ZY }); sign(1260, 680, zpop(f, 15170), ['MÌNH ĐANG ĐỨNG Ở ĐÂU'], 70, { fill: '#cfeaff' });
});
I(15216, 'room', (f, t) => {
  sign(960, 150, zpop(f, 15218), ['TỰ TÍNH TRONG ~10 PHÚT'], 78, { fill: ZY });
  [['LẤY DƯ NỢ CÒN LẠI', 15323], ['LẤY GỐC TRẢ MỖI THÁNG', 15356], ['DƯ NỢ × LÃI THẢ NỔI ÷ 12', 15392], ['CỘNG LẠI', 15462]].forEach(([t0, a], i) => { sign(960, 320 + i * 130, zpop(f, a), [(i + 1) + '. ' + t0], 62, { fill: i % 2 ? '#cfeaff' : ZC }); });
  ZT(250, 880, .75, f, 'think', 'hold');
});
I(15492, 'office', (f, t) => {
  sign(960, 150, zpop(f, 15494), ['SO VỚI SỐ TIỀN CÒN LẠI'], 74);
  ZCOLS(f, [{ v: .8, col: ZG, at: 15610, txt: 'còn nhiều', lab: 'YÊN TÂM HƠN', ls: 38, size: 50 }, { v: .1, col: ZR, at: 15667, txt: 'gần bằng 0', lab: 'NGHĨ SỚM', ls: 38, size: 50 }], { x0: 660, gap: 600, base: 770, w: 270, maxH: 420, sz: 56 });
  ZTAGR('minh họa', f, 15494);
});
I(15749, 'roomG', (f, t) => {
  ZT(450, 880, .9, f, 'happy', 'hang'); sign(1260, 340, zpop(f, 15751), ['KHÔNG PHẢI ĐỂ SỢ'], 90, { fill: ZC }); sign(1260, 560, zpop(f, 15785), ['LÀ ĐỂ BIẾT'], 130, { fill: ZY });
});
I(15820, 'dusk', (f, t) => {
  at(560, 470, zpop(f, 15822), () => { box(-240, -300, 480, 600, 14, '#fff6e6', 10); ZTX('HÓA ĐƠN', 0, -210, 60, INK, 0); ZTX('LỚN', 0, 0, 150, ZR, 0); });
  ZARROWR(960, 470, 1.1, ZY); at(1380, 470, zpop(f, 15914), () => { ZCONTRACT(0, 0, .7, f, [15930, 15945, 15955, 15965], 0); });
  sign(960, 150, zpop(f, 15916), ['HIỂU BỐN CON SỐ TRƯỚC'], 78);
});
I(15983, 'sunP', (f, t) => {
  ZSTAMP(960, 330, f, 15985, 'VÍ DỤ GIẢ ĐỊNH', ZR, -.04, 110); ZSTAMP(960, 560, f, 16017, 'MINH HỌA', ZB, .03, 100); sign(960, 780, zpop(f, 16102), ['KHÔNG PHẢI HỢP ĐỒNG CỦA NGÂN HÀNG NÀO'], 56, { fill: ZC });
});
I(16164, 'room', (f, t) => {
  ZCONTRACT(560, 470, .85, f, [], 0); sign(1320, 330, zpop(f, 16166), ['HỢP ĐỒNG THẬT CÓ THỂ KHÁC'], 62, { fill: ZC });
  ['CÁCH TÍNH GỐC', 'PHÍ', 'NHIỀU ĐIỀU KHOẢN KHÁC'].forEach((tt, i) => sign(1320, 480 + i * 120, zpop(f, [16190, 16224, 16240][i]), [tt], 62, { fill: ['#cfeaff', '#c9f0c0', ZY][i] }));
});
I(16287, 'office', (f, t) => {
  ZPAPER2(640, 450, 1.0, f, 'BÀI BÁO 1', -.06, 16290); ZPAPER2(1300, 470, 1.0, f, 'BÀI BÁO 2', .05, 16295);
  sign(960, 150, zpop(f, 16289), ['SỐ LIỆU LẤY TỪ HAI BÀI BÁO'], 70); sign(960, 790, zpop(f, 16369), ['CUỐI THÁNG 11 · ĐẦU THÁNG 12 NĂM 2026'], 56, { fill: ZY });
  ZSRC('Vietstock 2026', f, 16290);
});
I(16502, 'city', (f, t) => {
  ZBANK(1350, 830, 1.3); ZT(560, 880, .9, f, 'happy', 'point'); sign(960, 150, zpop(f, 16504), ['LÃI SUẤT ĐỔI THEO THỊ TRƯỜNG'], 70);
  sign(960, 790, zpop(f, 16557), ['XEM SỐ MỚI NHẤT TẠI NGÂN HÀNG CỦA BẠN'], 56, { fill: ZY });
});
I(16649, 'night', (f, t) => {
  ZCONTRACT(760, 480, 1.0, f, [16790, 16822, 16856, 16888], .0); ZMAG(1220, 380, 1.3, -.2);
  sign(1470, 330, zpop(f, 16651), ['TÌM BỐN DÒNG ẤY'], 70, { fill: ZY }); sign(1470, 480, zpop(f, 16705), ['TRƯỚC KHI XEM GÌ KHÁC'], 56, { fill: ZC });
  ZT(1700, 880, .75, f, 'happy', 'point');
});
I(16921, 'dusk', (f, t) => {
  ZT(450, 880, .85, f, 'think', 'think'); sign(1260, 300, zpop(f, 16923), ['BỐN DÒNG NÓI GẦN HẾT'], 78, { fill: ZC });
  sign(1260, 500, zpop(f, 16963), ['SỐ TIỀN TRẢ Ở NĂM THỨ BA'], 74, { fill: ZY }); ZCAL(1260, 740, .0001, '3');
});
I(17030, 'sunP', (f, t) => {
  at(660, 470, zpop(f, 17030), () => { ZCAL(0, 0, 1.6, '?', 'THÁNG'); ctx.lineWidth = 16; ctx.strokeStyle = ZR; ctx.beginPath(); ctx.ellipse(0, 50, 150, 110, 0, 0, TAU * prog(f, 17050, 17090)); ctx.stroke(); });
  sign(1330, 330, zpop(f, 17036), ['THÁNG NÀO'], 100, { fill: ZC }); sign(1330, 520, zpop(f, 17060), ['LÃI ĐỔI?'], 130, { fill: ZY });
  ZT(1700, 880, .8, f, 'think', 'think');
});
SH.sort((a, b) => a[0] - b[0]);
film(SH, []);
