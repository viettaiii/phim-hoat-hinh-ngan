// 14, chapter 1: the Kettle War. Frames at 30 fps, locked to work/phrases.json.

// ---------- costumes ----------
HATS.wig = () => { ctx.beginPath(); ctx.ellipse(0, -62, 134, 96, 0, Math.PI, TAU); ctx.closePath(); paint('#f4f1ea', 7); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) ell(d * (132 + i * 4), -44 + i * 48, 34, 30, '#f4f1ea', 6); };
HATS.crown = () => { HATS.wig(); poly([[-95, -132], [-110, -235], [-52, -185], [0, -250], [52, -185], [110, -235], [95, -132]], '#ffd24a', 8); for (const x of [-55, 0, 55]) ell(x, -158, 13, 13, '#e8484c', 5); };
HATS.tricorn = col => { poly([[-175, -80], [-60, -190], [60, -190], [175, -80], [0, -112]], col, 8); ell(0, -135, 22, 22, '#ffd24a', 5); };
HATS.bare = () => HATS.hair();
Object.assign(LOOK, {
  emperor: { shirt: '#ffffff', cloth: '#b9303f', hat: () => HATS.crown() },
  dutch: { shirt: '#e8872e', cloth: '#33405c', hat: () => HATS.tricorn('#33405c'), face: () => moustache() },
  dsailor: { shirt: '#e8872e', cloth: '#33405c', hat: () => HATS.band() },
  captain: { shirt: '#b9303f', cloth: '#2f2430', hat: () => HATS.tricorn('#2f2430'), face: () => moustache() },
  sailor: { shirt: '#f4f1ea', cloth: '#3f74b5', hat: () => HATS.band() },
  merchant: { shirt: '#4c9a72', cloth: '#6d4226', hat: () => HATS.straw() },
  french: { shirt: '#3b5f9c', cloth: '#f4f1ea', hat: () => HATS.wig() },
  baker: { shirt: '#f4f1ea', cloth: '#b9303f', hat: () => HATS.envoy(), face: () => moustache() },
});

// ---------- props ----------
function sign(x, y, s, lines, size = 80, o = {}) {
  ctx.save(); ctx.font = `900 ${size}px Arial`;
  const w = Math.max(...lines.map(t => ctx.measureText(t).width)) + 100; ctx.restore();
  card(x, y, s, lines, { w, size, ...o });
}
const big = (t, x, y, s, size, color = '#ffe45e', rot = 0) => { if (s > 0) at(x, y, s, () => { if (t === '...') for (const i of [-1, 0, 1]) ell(i * size * .36, 0, size * .11, size * .11, color, size * .06); else words(t, 0, 0, size, color, size * .2); }, rot); };
function pot(x, y, s, f, { hole = false, tilt = 0 } = {}) {
  at(x, y, s, () => {
    for (let i = 0; i < 4; i++) { const q = ((f + i * 11) % 44) / 44; ctx.save(); ctx.globalAlpha = (1 - q) * .8; ell(-75 + i * 50 + Math.sin(q * 7 + i) * 20, -230 - q * 210, 22 + q * 34, 20 + q * 28, '#fff', 0); ctx.restore(); }
    for (const d of [-1, 1]) ell(d * 178, -140, 34, 24, '#4d535e', 7);
    ctx.beginPath(); ctx.moveTo(-170, -180); ctx.bezierCurveTo(-190, 40, 190, 40, 170, -180); ctx.closePath(); paint('#6c7482', 9);
    ell(0, -180, 175, 40, '#4d535e', 9); ell(0, -178, 140, 26, '#e8a13c', 6);
    for (const [dx, dy] of [[-60, -180], [30, -170], [80, -184]]) ell(dx, dy, 16, 9, '#7fc45a', 4);
    if (hole) { star(30, -80, 62, '#2f2430', 7); ctx.beginPath(); ctx.moveTo(30, -70); ctx.bezierCurveTo(90, -20, 130, 60, 150, 130 + Math.sin(f * .6) * 14); ctx.lineWidth = 40; ctx.strokeStyle = '#e8a13c'; ctx.stroke(); }
  }, tilt);
}
function splash(x, y, p, f, n = 40) {
  if (p <= 0) return;
  for (let i = 0; i < n; i++) { const a = -Math.PI * (.05 + .9 * rnd(i)), v = 380 + rnd(i + 5) * 560, t = p * 1.4;
    const px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 520 * t * t;
    if (i % 7 === 0) ell(px, py, 30, 18, '#7fc45a', 5, t * 5); else ell(px, py, 14 + rnd(i + 9) * 22, 18 + rnd(i + 2) * 20, '#e8a13c', 5, t * 3); }
}
const ball = (x, y, r = 44) => { ell(x, y, r, r, '#2f2430', 8); ell(x - r * .3, y - r * .3, r * .25, r * .2, '#8a909c', 0); };
function cannon(x, y, s, dir = 1) { at(x, y, s, () => { limb([[-60, -80], [130, -105]], '#4d535e', 80); ell(132, -105, 18, 46, '#2f2430', 7); ell(-30, -40, 52, 52, '#8a5233', 8); ell(-30, -40, 12, 12, '#2f2430', 0); }, 0, dir); }
function lock(x, y, s, rot = 0, rust = false) { at(x, y, s, () => { ctx.beginPath(); ctx.arc(0, -90, 85, Math.PI, 0); ctx.lineTo(85, -20); ctx.moveTo(-85, -90); ctx.lineTo(-85, -20); ctx.lineWidth = 56; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 36; ctx.strokeStyle = '#c3c9d6'; ctx.stroke(); box(-140, -50, 280, 220, 34, rust ? '#b5773a' : '#ffd24a', 10); ell(0, 30, 30, 30, INK, 0); box(-13, 40, 26, 66, 8, INK, 0); if (rust) for (let i = 0; i < 9; i++) ell(-110 + rnd(i) * 220, -30 + rnd(i + 3) * 180, 10, 8, '#7a4a2c', 0); }, rot); }
function coin(x, y, s) { at(x, y, s, () => { ell(0, 0, 46, 46, '#ffd24a', 7); ell(0, 0, 28, 28, '#f2b632', 5); }); }
function moneybag(x, y, s) { at(x, y, s, () => { ell(0, -90, 110, 105, '#c9a06a', 8); poly([[-50, -180], [-70, -250], [0, -222], [70, -250], [50, -180]], '#c9a06a', 8); limb([[-55, -186], [55, -186]], '#8a5233', 18); words('$', 0, -85, 100, INK); }); }
function jackFlag(x, y, s, f, kind = 'austria') { at(x, y, s, () => { limb([[0, 0], [0, -260]], '#6d4226', 14); ctx.save(); ctx.translate(6, -255); ctx.transform(1, Math.sin(f * .18) * .07, 0, 1, 0, 0);
  if (kind === 'austria') { box(0, 0, 190, 120, 4, '#ffd24a', 7); ell(95, 62, 26, 34, '#2f2430', 0); for (const d of [-1, 1]) poly([[95 + d * 15, 50], [95 + d * 72, 26], [95 + d * 55, 76]], '#2f2430', 0); }
  else if (kind === 'white') box(0, 0, 200, 130, 4, '#ffffff', 7);
  else if (kind === 'france') { box(0, 0, 195, 126, 4, '#ffffff', 7); ctx.fillStyle = '#3b5f9c'; ctx.fillRect(4, 4, 62, 118); ctx.fillStyle = '#e8484c'; ctx.fillRect(129, 4, 62, 118); }
  else { box(0, 0, 190, 126, 4, '#ffffff', 7); ctx.fillStyle = '#e8484c'; ctx.fillRect(4, 4, 182, 40); ctx.fillStyle = '#3b5f9c'; ctx.fillRect(4, 84, 182, 38); }
  ctx.restore(); }); }
// A ship on the water; crew is drawn between mast and hull.
function ship(x, y, s, f, { flagKind = 'austria', sail = '#fff6e6', hull = '#a8663c', dir = 1, crew = null } = {}) {
  at(x, y, s, () => {
    limb([[0, -60], [0, -520]], '#6d4226', 22);
    ctx.beginPath(); ctx.moveTo(-150, -480); ctx.quadraticCurveTo(30 + Math.sin(f * .09) * 20, -440, 150, -480); ctx.lineTo(135, -270); ctx.quadraticCurveTo(20 + Math.sin(f * .09) * 24, -215, -135, -270); ctx.closePath(); paint(sail, 9);
    jackFlag(0, -430, .75, f, flagKind);
    if (crew) crew();
    boat(0, 0, 1, { f, hull });
  }, Math.sin(f * .07 + x) * .015, dir);
}
function sea(cam, f, level, light = 'day', draw = () => {}) {
  view(cam, .25, () => sky(light, f));
  view(cam, .55, () => hills(level - 60, light === 'gold'));
  view(cam, 1, () => { box(-700, level - 70, 2500, 2400, 0, '#62aec0', 0); draw(); river(level + 40, f, .82); });
}
// Bird's-eye map: the river runs from the city (top) to the sea (bottom).
function map(cam, f) {
  view(cam, 1, () => {
    box(-700, -700, 2500, 3300, 0, '#9fce74', 0);
    ctx.beginPath(); ctx.moveTo(-700, 1420); ctx.quadraticCurveTo(540, 1250, 1800, 1420); ctx.lineTo(1800, 2600); ctx.lineTo(-700, 2600); ctx.closePath(); paint('#62aec0', 9);
    ctx.beginPath(); ctx.moveTo(430, -100); ctx.bezierCurveTo(300, 380, 820, 700, 540, 1370); ctx.lineWidth = 190; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 172; ctx.strokeStyle = '#62aec0'; ctx.stroke();
    for (let i = 0; i < 22; i++) { const x = 60 + rnd(i) * 960, y = 300 + rnd(i + 8) * 900; if (Math.abs(x - 540) > 280) canopy && ell(x, y + Math.sin(f * .08 + i) * 4, 34, 30, '#5fa564', 6); }
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 9;
    for (let i = 0; i < 18; i++) { const x = rnd(i + 20) * 1100 + Math.sin(f * .06 + i) * 30, y = 1480 + rnd(i) * 360; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 60, y); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const q = ((f * .008) + i / 6) % 1, u = 1 - q; const px = u*u*u*430 + 3*u*u*q*300 + 3*u*q*q*820 + q*q*q*540, py = u*u*u*-100 + 3*u*u*q*380 + 3*u*q*q*700 + q*q*q*1370; ctx.beginPath(); ctx.moveTo(px - 24, py - 16); ctx.lineTo(px, py); ctx.lineTo(px + 24, py - 16); ctx.stroke(); }
  });
}
function city(x, y, s, label, grey = false) { at(x, y, s, () => { for (let i = 0; i < 4; i++) { const h = [170, 230, 190, 150][i], c = grey ? '#b9b5bd' : ['#e8a15a', '#d9604f', '#e9c46a', '#7fa8c9'][i]; box(-230 + i * 118, -h, 112, h, 6, c, 7); poly([[-236 + i * 118, -h], [-174 + i * 118, -h - 80], [-112 + i * 118, -h]], grey ? '#8a8794' : '#8a3b34', 7); box(-196 + i * 118, -h + 40, 44, 52, 4, grey ? '#5d5a66' : '#fff1a6', 5); } if (label) sign(0, 80, 1, [label], 66); }); }
const P = (x, y, s, kind, o = {}) => person(x, y, s, { kind, ...o });
const sunburst = (f, a = '#f6b04a', b = '#f9c66a') => { box(-100, -100, 1300, 2100, 0, a, 0); for (let i = 0; i < 14; i++) { const t = i / 14 * TAU + f * .006; poly([[540, 900], [540 + Math.cos(t) * 1900, 900 + Math.sin(t) * 1900], [540 + Math.cos(t + .22) * 1900, 900 + Math.sin(t + .22) * 1900]], b, 0); } };
const zoom = (f, a, b, from = 1.0, to = 1.1, x = 540, y = 960) => ({ x, y, z: lerp(from, to, prog(f, a, b)), r: 0 });

film([
  // ---- hook: a cannonball heading for a soup pot
  [0, f => {
    const cam = zoom(f, 0, 133, 1.25, 1.0, 540, 1000);
    shake(cam, f, 103, 24);
    sea(cam, f, 1330, 'day', () => ship(540, 1360, 1.5, f, { crew: () => { P(-170, -60, .45, 'sailor', { expr: f < 70 ? 'happy' : 'shock', arms: f < 70 ? 'hold' : 'cheek', f, seed: 2 }); } }));
    view(cam, 1, () => {
      pot(600, 1190, 1.15, f);
      const q = prog(f, 20, 103); if (f >= 20 && f < 118) { const x = lerp(-200, 520, easeOut(q)), y = lerp(500, 1040, q * q); for (let i = 1; i < 5; i++) ell(x - i * 52, y - i * 34, 36 - i * 6, 30 - i * 5, '#fff', 0); ball(x, y, 56); }
      if (f >= 103) { burst(560, 1060, 330, prog(f, 103, 122)); sign(540, 470, pop(f, 103), ['NỒI SÚP?!'], 130); }
    });
  }],
  // ---- five strange wars
  [134, f => {
    sunburst(f);
    big('5', 540, 560 + Math.sin(f * .1) * 14, pop(f, 140), 520, '#ffe45e', -.05);
    sign(540, 890, pop(f, 208), ['CUỘC CHIẾN', 'KỲ QUẶC NHẤT'], 100, { rot: -.03 });
    P(240, 1520, .68, 'emperor', { expr: 'shock', arms: 'cheek', f, seed: 1 }); P(850, 1520, .68, 'dutch', { expr: 'smug', arms: 'cross', f, seed: 3 });
    confetti(f, 208, 30);
  }],
  // ---- preview: bakery, pig, emu
  [291, f => {
    sunburst(f, '#6fb7c9', '#8fcad8');
    const panel = (y, from, label, draw) => { if (f < from) return; at(540, y, pop(f, from), () => { box(-440, -180, 880, 360, 40, '#fff6e6', 10); draw(); words(label, 150, 0, 76, INK); }); };
    panel(420, 291, 'TIỆM BÁNH', () => { at(-230, 60, 1, () => { box(-130, -80, 260, 100, 20, '#f59ba8', 8); box(-95, -160, 190, 90, 20, '#fff', 8); ell(0, -190 + Math.sin(f * .2) * 6, 30, 30, '#e8484c', 6); }); });
    panel(840, 312, 'CON LỢN', () => pig(-240, 130, .75, { f }));
    panel(1260, 336, 'ĐÀN CHIM', () => { for (const [dx, s] of [[-300, 1], [-190, .8]]) at(dx, 130, s, () => { limb([[-20, -60], [-35 + Math.sin(f * .4 + dx) * 20, 0]], '#8a6a4a', 14); limb([[20, -60], [35 - Math.sin(f * .4 + dx) * 20, 0]], '#8a6a4a', 14); ell(0, -105, 90, 62, '#7a5a40', 8); limb([[55, -130], [90, -250]], '#8a6a4a', 30); ell(98, -262, 40, 32, '#8a6a4a', 7); ell(108, -270, 9, 10, INK, 0); poly([[130, -268], [175, -255], [130, -246]], '#4d4a52', 6); }); });
    if (f >= 400) big('BẮT ĐẦU!', 540, 1030, pop(f, 400), 190, '#ffe45e', -.1);
  }],
  // ---- chapter card
  [431, f => {
    sunburst(f, '#7d6bb0', '#8f7fc0');
    sign(540, 520, pop(f, 433), ['CHUYỆN 1'], 140);
    at(540, 1050 + Math.sin(f * .07) * 10, pop(f, 445), () => pot(0, 120, 1.6, f));
    if (f >= 486) sign(540, 1370, pop(f, 486), ['CHÂU ÂU · THẾ KỶ 18'], 72);
  }],
  // ---- the river
  [529, f => {
    const cam = camera([500, 760, 1.3], [540, 960, 1.0], smooth(prog(f, 529, 612)));
    map(cam, f);
    view(cam, 1, () => { if (f >= 560) sign(300, 760, pop(f, 560), ['SÔNG SCHELDT'], 66); if (f >= 592) { big('BIỂN', 850, 1370, pop(f, 592), 110, '#fff0c9'); } });
  }],
  // ---- rich port of Antwerp
  [624, f => {
    const cam = zoom(f, 624, 742, 1.12, 1.0);
    sea(cam, f, 1300, 'day', () => { city(540, 1240, 1.9, null); ship(180 + (f - 624) * 1.2, 1420, .55, f); ship(920 - (f - 624) * 1.1, 1500, .5, f, { dir: -1, flagKind: 'dutch' }); });
    view(cam, 1, () => { sign(540, 420, pop(f, 626), ['ANTWERP'], 130); for (let i = 0; i < 12; i++) { const q = ((f + i * 13) % 60) / 60; if (f >= 674) coin(100 + rnd(i) * 880, 480 + q * 520, .6 * Math.sin(q * Math.PI)); } });
  }],
  // ---- 1585: the Dutch lock the river
  [743, f => {
    const cam = zoom(f, 743, 870, 1.0, 1.12, 540, 1150); shake(cam, f, 826, 26);
    map(cam, f);
    view(cam, 1, () => {
      city(540, 330, .85, 'ANTWERP');
      P(850, 1330, .85, 'dutch', { expr: 'smug', arms: f < 826 ? 'hold' : 'thumb', f, seed: 3 });
      lock(540, f < 810 ? -300 : lerp(-300, 1180, Math.pow(prog(f, 810, 826), 2)), 1.05);
      if (f >= 826) burst(540, 1240, 380, prog(f, 826, 846));
      sign(300, 760, pop(f, 750), ['NĂM 1585'], 80);
    });
  }],
  // ---- ships bounce off
  [871, f => {
    const cam = zoom(f, 871, 984, 1.15, 1.05, 540, 1150);
    map(cam, f);
    view(cam, 1, () => {
      city(540, 330, .85, 'ANTWERP');
      lock(540, 1100, .8, Math.sin(f * .1) * .04);
      const t = prog(f, 880, 930), back_ = prog(f, 930, 965);
      const y = 1780 - 380 * easeOut(t) + 220 * back(back_);
      ship(540, y, .45, f);
      if (f >= 930 && f < 955) burst(540, 1330, 190, prog(f, 930, 950));
      if (f >= 932) { big('CỘP!', 820, 1330, pop(f, 932), 110, '#fff0c9', .15); sign(540, 640, pop(f, 940), ['CẤM QUA!'], 100, { fill: '#e8484c', color: '#fff' }); }
    });
  }],
  // ---- nearly two hundred years
  [985, f => {
    sunburst(f, '#5b6c9c', '#6a7cac');
    const year = Math.round(lerp(1585, 1780, easeOut(prog(f, 988, 1045))));
    for (let i = 0; i < 8; i++) { const q = ((f - 985 + i * 8) % 50) / 50; at(540 + (rnd(i) - .5) * 900 * q, 800 + 900 * q * q, 1 - q * .4, () => box(-80, -60, 160, 120, 10, '#fff6e6', 7), q * 3 + i); }
    at(540, 800, pop(f, 985), () => { box(-300, -280, 600, 560, 30, '#fff6e6', 11); box(-300, -280, 600, 130, 30, '#e8484c', 11); for (const d of [-150, 150]) limb([[d, -330], [d, -240]], '#8a909c', 24); words(String(year), 0, 50, 210, INK); });
    if (f >= 1020) big('GẦN 200 NĂM!', 540, 1280, pop(f, 1020), 140);
  }],
  // ---- the empty port
  [1057, f => {
    const cam = zoom(f, 1057, 1199, 1.0, 1.14, 540, 1100);
    sea(cam, f, 1380, 'gold', () => {
      city(540, 1130, 1.7, null, true);
      box(-300, 1130, 1700, 130, 8, '#a8845c', 8);
      const gone = (f - 1089) * 5;
      if (f >= 1089) { P(760 + gone, 1250, .6, 'merchant', { expr: 'sad', arms: 'hang', walk: f * .35, f, seed: 5 }); P(920 + gone, 1230, .55, 'merchant', { expr: 'sad', arms: 'hold', walk: f * .35 + 2, f, seed: 6 }); }
      else { P(760, 1250, .6, 'merchant', { expr: 'sad', arms: 'hang', f, seed: 5 }); P(920, 1230, .55, 'merchant', { expr: 'sad', arms: 'hold', f, seed: 6 }); }
      P(300, 1250, .75, 'sailor', { expr: 'sad', arms: 'cheek', f, seed: 2 });
    });
    view(cam, 1, () => { for (let i = 0; i < 3; i++) at(((f * 6 + i * 420) % 1500) - 200, 1215 + Math.sin(f * .3 + i) * 12, 1, () => { ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU * .8); paint(null, 6); ctx.beginPath(); ctx.arc(4, 0, 14, 1, TAU); paint(null, 5); }, f * .2 + i); sign(540, 420, pop(f, 1060), ['CẢNG VẮNG HOE'], 90); });
  }],
  // ---- Emperor Joseph II
  [1200, f => {
    const cam = zoom(f, 1200, 1305, 1.18, 1.0, 540, 1050);
    hall(cam, f, 1340, '#c9a9d9');
    view(cam, 1, () => { box(330, 650, 420, 700, 60, '#b9303f', 10); box(370, 700, 340, 380, 40, '#d9535f', 8); P(540, 1380, 1.15, 'emperor', { expr: 'smug', arms: 'hold', f, seed: 1 }); if (f >= 1240) sign(540, 390, pop(f, 1240), ['HOÀNG ĐẾ ÁO', 'JOSEPH ĐỆ NHỊ'], 84); });
  }],
  [1306, f => {
    const cam = zoom(f, 1306, 1432, 1.0, 1.08);
    hall(cam, f, 1340, '#c9a9d9');
    view(cam, 1, () => {
      P(540, 1450, 1.2, 'emperor', { expr: f < 1375 ? 'happy' : 'strain', arms: f < 1351 ? 'thumb' : f < 1375 ? 'up' : 'cross', f, seed: 1 });
      sign(290, 520, pop(f, 1308), ['CẢI CÁCH ✓'], 66, { fill: '#c9f0c0' });
      sign(800, 640, pop(f, 1352), ['LÀM ĂN ✓'], 66, { fill: '#c9f0c0' });
      if (f >= 1378) { lock(290, 900, .55 * pop(f, 1378), Math.sin(f * .3) * .1); const k = pop(f, 1395, 7); if (k > 0) at(290, 900, k, () => { limb([[-110, -110], [110, 110]], '#e8484c', 40); limb([[110, -110], [-110, 110]], '#e8484c', 40); }); }
    });
  }],
  // ---- 1784: test their nerve
  [1433, f => {
    const cam = zoom(f, 1433, 1545, 1.0, 1.15, 600, 1100);
    hall(cam, f, 1340, '#c9a9d9');
    view(cam, 1, () => {
      box(520, 880, 480, 380, 14, '#f4e2b0', 9); ctx.beginPath(); ctx.moveTo(740, 900); ctx.bezierCurveTo(650, 1020, 860, 1100, 740, 1240); ctx.lineWidth = 26; ctx.strokeStyle = '#62aec0'; ctx.stroke(); lock(750, 1200, .24);
      P(300, 1440, 1.1, 'emperor', { expr: 'smug', arms: 'point', f, seed: 1 });
      sign(540, 420, pop(f, 1440), ['NĂM 1784'], 130);
      if (f >= 1500) big('THỬ GAN!', 760, 700, pop(f, 1500), 120, '#fff0c9', .08);
    });
  }],
  [1546, f => {
    const cam = zoom(f, 1546, 1678, 1.15, 1.0);
    const x = lerp(260, 660, prog(f, 1546, 1678));
    sea(cam, f, 1300, 'day', () => { city(110 - (f - 1546), 1215, .7, null); ship(x, 1380, 1.25, f, { crew: () => { P(-165, -55, .45, 'captain', { expr: 'smug', arms: 'point', f, seed: 4 }); P(170, -65, .4, 'sailor', { expr: 'happy', arms: 'up', f, seed: 2 }); } }); });
    view(cam, 1, () => { sign(540, 380, pop(f, 1580), ['TÀU BUÔN LE LOUIS'], 76); if (f >= 1642) big('TIẾN!', 850, 720, pop(f, 1642), 130, '#ffe45e', .12); });
  }],
  // ---- the emperor's daydream
  [1679, f => {
    const cam = zoom(f, 1679, 1882, 1.0, 1.1);
    hall(cam, f, 1380, '#c9a9d9');
    view(cam, 1, () => {
      P(250, 1500, 1.0, 'emperor', { expr: f < 1740 ? 'smug' : 'wink', arms: f < 1740 ? 'cross' : 'thumb', f, seed: 1 });
      if (f >= 1725 && f < 1778) big('CỨ ĐI!', 700, 900, pop(f, 1725), 150, '#ffe45e', -.06);
      if (f >= 1778) { const k = pop(f, 1778); at(620, 650, k, () => { for (const [x, y, r] of [[-250, 340, 28], [-205, 285, 44]]) ell(x, y, r, r, '#fff', 7); ell(0, 0, 420, 300, '#fff', 9); const bow = .5 + Math.sin(f * .18) * .12; P(-190, 190, .42, 'dutch', { expr: 'happy', arms: 'hang', tilt: bow, f, seed: 3 }); P(190, 190, .42, 'dsailor', { expr: 'happy', arms: 'hang', tilt: -bow, f, seed: 7 }); ship(0, 170, .33, f); words('MỜI NGÀI!', 0, -190, 64, INK); }); }
    });
  }],
  // ---- a big empire
  [1883, f => {
    sunburst(f, '#e9b86a', '#f2c97e');
    const s = pop(f, 1885);
    P(330, 1420, 1.65 * s, 'emperor', { expr: 'smug', arms: 'cross', f, seed: 1 });
    P(880, 1420, .55, 'dutch', { expr: f < 1987 ? 'flat' : 'smug', arms: f < 1987 ? 'hang' : 'thumb', f, seed: 3 });
    sign(330, 330, pop(f, 1890), ['ĐẾ CHẾ ÁO'], 80);
    if (f >= 1926 && f < 1987) big('?', 880, 820 + Math.sin(f * .2) * 20, pop(f, 1926), 240, '#fff0c9');
    if (f >= 1987) bubble(820, 860, pop(f, 1990), 'Ờ... thế á?', 66);
  }],
  // ---- one Dutch warship
  [2043, f => {
    const cam = zoom(f, 2043, 2190, 1.12, 1.0);
    sea(cam, f, 1320, 'day', () => {
      ship(lerp(1350, 560, easeOut(prog(f, 2043, 2120))), 1400, 1.25, f, { flagKind: 'dutch', hull: '#8a4a2c', dir: -1, crew: () => { P(-165, -55, .45, 'dutch', { expr: 'smug', arms: 'cross', f, seed: 3 }); cannon(150, -50, .65); } });
      const q = prog(f, 2130, 2165); if (q > 0 && q < 1) at(lerp(80, 420, q), 1450 - Math.sin(q * Math.PI) * 420, 1.2, () => { ctx.beginPath(); ctx.ellipse(0, 0, 130, 55, 0, 0, TAU); paint('#6f93b8', 8); poly([[-110, 0], [-190, -55], [-175, 45]], '#6f93b8', 8); poly([[-10, -45], [30, -105], [50, -40]], '#6f93b8', 8); poly([[110, -10], [175, 8], [105, 28]], '#6f93b8', 7); ell(75, -10, 10, 11, INK, 0); }, lerp(-.8, .8, q));
    });
    view(cam, 1, () => { sign(540, 360, pop(f, 2050), ['ĐÚNG 1 TÀU CHIẾN'], 76); if (f >= 2101) sign(540, 520, pop(f, 2101), ['DOLFIJN = CÁ HEO'], 66, { fill: '#cfeaff' }); });
  }],
  // ---- face to face
  [2191, f => {
    const cam = zoom(f, 2191, 2272, 1.0, 1.12);
    sea(cam, f, 1320, 'day', () => { const t = easeOut(prog(f, 2191, 2255)); ship(lerp(-100, 245, t), 1420, .72, f, { crew: () => P(120, -50, .5, 'captain', { expr: 'strain', arms: 'cross', f, seed: 4 }) }); ship(lerp(1180, 835, t), 1420, .72, f, { dir: -1, flagKind: 'dutch', hull: '#8a4a2c', crew: () => P(120, -50, .5, 'dutch', { expr: 'strain', arms: 'cross', f, seed: 3 }) }); });
    view(cam, 1, () => { sign(540, 420, pop(f, 2195), ['NGÀY 8 / 10'], 110); if (f >= 2240) big('VS', 540, 1000, pop(f, 2240), 200); });
  }],
  // ---- tension
  [2273, f => {
    if (f < 2327) { // two captains
      const cam = zoom(f, 2273, 2326, 1.0, 1.15);
      sunburst(f * .3, '#8f4f6a', '#a05a74');
      view(cam, 1, () => { P(270, 1800, 1.6, 'captain', { expr: 'strain', arms: 'cross', f, seed: 4 }); P(820, 1800, 1.6, 'dutch', { expr: 'strain', arms: 'cross', f, seed: 3 }); const y = 560 + Math.sin(f * 1.4) * 6; poly([[300, y], [420, y - 40], [500, y + 30], [580, y - 30], [660, y + 40], [780, y]], null, 22, true); });
    } else if (f < 2368) {
      const cam = zoom(f, 2327, 2367, 1.05, 1.18);
      sunburst(f * .3, '#8f4f6a', '#a05a74');
      view(cam, 1, () => { P(540, 1780, 1.9, 'sailor', { expr: 'shock', arms: 'cheek', f, seed: 2 }); for (let i = 0; i < 4; i++) { const q = ((f + i * 12) % 36) / 36; ell(240 + (i % 2) * 600 + i * 12, 700 + q * 420, 22, 34, '#9fe0ff', 6); } big('NÍN THỞ...', 540, 400, pop(f, 2330), 110, '#fff0c9'); });
    } else {
      const cam = zoom(f, 2368, 2419, 1.1, 1.0);
      sea(cam, f, 1500, 'gold', () => {});
      view(cam, 1, () => { box(500, 900, 80, 900, 20, '#8a5233', 9); at(540, 900 + Math.sin(f * .08) * 8, 1.7, () => { ell(0, -80, 120, 85, '#ffffff', 8); ell(-60, -70, 100, 45, '#cfd6e2', 7, -.2); ell(85, -170, 70, 62, '#fff', 8); ell(110, -185, 12, 13, INK, 0); poly([[145, -178], [240, -162], [143, -148]], '#ffb03a', 7); for (let i = -2; i <= 2; i++) limb([[150 + i * 20, -185], [160 + i * 20, -140]], '#8a909c', 8); limb([[-20, -5], [-20, 20]], '#ffb03a', 14); limb([[40, -5], [40, 20]], '#ffb03a', 14); }); big('suỵt...', 540, 420, pop(f, 2372), 130, '#fff0c9'); });
    }
  }],
  // ---- honour vs an old padlock
  [2420, f => {
    sunburst(f * .4, '#4f6a9c', '#5c78ac');
    box(-100, 960, 1300, 1100, 0, '#9c5a4a', 0); limb([[-50, 960], [1130, 960]], '#ffe45e', 26);
    at(540, 560, 1 + Math.sin(f * .1) * .03, () => { poly([[-230, 130], [-270, -150], [-130, -30], [0, -200], [130, -30], [270, -150], [230, 130]], '#ffd24a', 11); box(-240, 110, 480, 80, 16, '#ffd24a', 10); for (const x of [-140, 0, 140]) ell(x, 40, 34, 34, '#e8484c', 7); });
    sign(540, 280, pop(f, 2422), ['DANH DỰ HOÀNG ĐẾ'], 70);
    if (f >= 2480) { lock(540, 1280, pop(f, 2480) * 1.15, Math.sin(f * .12) * .05, true); sign(540, 1030, pop(f, 2484), ['CÁI KHÓA 200 NĂM'], 70); }
  }],
  // ---- FIRE
  [2565, f => {
    const cam = zoom(f, 2565, 2625, 1.15, 1.25, 500, 1100); shake(cam, f, 2603, 46, 14);
    sea(cam, f, 1330, 'gold', () => ship(420, 1450, 1.2, f, { flagKind: 'dutch', hull: '#8a4a2c', crew: () => { P(-150, -55, .5, 'dutch', { expr: f < 2603 ? 'strain' : 'shock', arms: f < 2603 ? 'point' : 'cheek', f, seed: 3 }); cannon(140 - (f >= 2603 ? 40 * Math.max(0, 1 - (f - 2603) / 12) : 0), -45, .8); } }));
    view(cam, 1, () => { if (f < 2603) { const q = ((f - 2565) % 8) / 8; star(560 + q * 30, 1250 - q * 60, 34 * (1 - q) + 14, '#ffe45e', 6); big('KHAI HỎA!', 540, 520, pop(f, 2570), 130, '#fff0c9'); } else { burst(720, 1310, 400, prog(f, 2603, 2622)); dust(760, 1300, 3, prog(f, 2603, 2625), 4);  if (f >= 2610) ball(800 + (f - 2610) * 26, 1290, 40); } });
    if (f >= 2603) big('ĐOÀNG!', 540, 520, pop(f, 2603, 6), 220, '#ffe45e', -.08);
  }],
  // ---- where did it go?
  [2626, f => {
    const cam = zoom(f, 2626, 2716, 1.0, 1.08);
    sea(cam, f, 1330, 'day', () => { ship(250, 1430, .7, f, { flagKind: 'dutch', hull: '#8a4a2c', crew: () => P(120, -50, .5, 'dutch', { expr: 'shock', arms: 'hang', f, seed: 3 }) }); ship(840, 1430, .7, f, { dir: -1, crew: () => P(120, -50, .5, 'captain', { expr: 'shock', arms: 'cheek', f, seed: 4 }) }); });
    view(cam, 1, () => { const q = prog(f, 2626, 2716); const x = lerp(250, 840, q), y = 900 - Math.sin(q * Math.PI) * 230; for (let i = 1; i < 5; i++) ell(x - i * 40, y + (q < .5 ? 1 : -1) * i * 14, 22 - i * 3, 18 - i * 3, '#fff', 0); ball(x, y, 52); big('TRÚNG ĐÂU?', 540, 420, pop(f, 2671), 130, '#fff0c9'); });
  }],
  // ---- not the mast, not the captain
  [2717, f => {
    sunburst(f * .5, '#5b8c9c', '#699aa9');
    const cross = (from, y) => { const k = pop(f, from, 6); if (k > 0) at(540, y, k, () => { limb([[-220, -220], [220, 220]], '#e8484c', 70); limb([[220, -220], [-220, 220]], '#e8484c', 70); }); };
    if (f < 2765) { box(500, 500, 80, 950, 20, '#8a5233', 10); ctx.beginPath(); ctx.moveTo(250, 640); ctx.quadraticCurveTo(540 + Math.sin(f * .15) * 40, 700, 830, 640); ctx.lineTo(790, 1050); ctx.quadraticCurveTo(540, 1130, 290, 1050); ctx.closePath(); paint('#fff6e6', 10); sign(540, 340, pop(f, 2718), ['CỘT BUỒM?'], 110); cross(2745, 900); }
    else { P(540, 1450, 1.5, 'captain', { expr: f < 2792 ? 'shock' : 'happy', arms: f < 2792 ? 'cheek' : 'thumb', f, seed: 4 }); sign(540, 340, pop(f, 2766), ['THUYỀN TRƯỞNG?'], 90); cross(2792, 1050); }
  }],
  // ---- the pot
  [2818, f => {
    const hit = 2877;
    const cam = zoom(f, 2818, hit, 1.0, 1.3, 540, 1100); if (f >= hit) { cam.z = 1.3 - .2 * easeOut(prog(f, hit, hit + 10)); cam.r = .06 * pop(f, hit); } shake(cam, f, hit, 55, 16);
    hall(cam, f, 1330, '#c08a5a');
    view(cam, 1, () => {
      pot(540, 1330, 1.5, f, { hole: f >= hit, tilt: f >= hit ? .22 * back(prog(f, hit, hit + 12)) : 0 });
      if (f < hit) { const q = prog(f, 2818, hit); const x = lerp(-160, 460, q), y = lerp(560, 1180, q * q); for (let i = 1; i < 6; i++) ell(x - i * 46, y - i * 36, 40 - i * 6, 34 - i * 5, '#fff', 0); ball(x, y, 66); big('...', 540, 420, pop(f, 2822), 180, '#fff0c9'); }
      else { splash(540, 1050, prog(f, hit, hit + 28), f, 46); burst(570, 1220, 420, prog(f, hit, hit + 18)); big('NỒI SÚP!', 540, 430, pop(f, hit, 6), 190, '#ffe45e', -.08); }
    });
  }],
  // ---- lunch is ruined
  [2905, f => {
    const cam = zoom(f, 2905, 3028, 1.12, 1.0, 540, 1100);
    hall(cam, f, 1330, '#c08a5a');
    view(cam, 1, () => {
      ell(540, 1480, 360 * easeOut(prog(f, 2905, 2960)) + 60, 80, '#e8a13c', 8);
      pot(760, 1440, .8, f, { hole: true, tilt: 1.25 });
      P(250, 1420, .9, 'sailor', { expr: f < 2965 ? 'shock' : 'sad', arms: f < 2965 ? 'up' : 'cheek', f, seed: 2 });
      P(560, 1340, .8, 'captain', { expr: f < 2965 ? 'shock' : 'sad', arms: f < 2965 ? 'flail' : 'hang', f, seed: 4 });
      splash(540, 900, prog(f, 2905, 2940), f, 24);
      if (f >= 2965) sign(540, 430, pop(f, 2965), ['BỮA TRƯA: 0 ĐIỂM'], 76);
    });
  }],
  // ---- surrender
  [3029, f => {
    const cam = zoom(f, 3029, 3180, 1.0, 1.1);
    sea(cam, f, 1330, 'day', () => ship(540, 1420, 1.2, f, { flagKind: 'white', crew: () => { P(-165, -55, .5, 'captain', { expr: 'sad', arms: 'up', f, seed: 4 }); P(170, -60, .45, 'sailor', { expr: 'sad', arms: 'up', f, seed: 2 }); } }));
    view(cam, 1, () => {
      if (f < 3085) { sign(540, 360, pop(f, 3032), ['ĐẦU HÀNG!'], 130); }
      else { sign(540, 260, pop(f, 3085), ['1 PHÁT ĐẠN'], 90); sign(540, 440, pop(f, 3120), ['1 CÁI NỒI'], 90); if (f >= 3142) { sign(540, 640, pop(f, 3142), ['THẮNG!'], 140, { fill: '#c9f0c0' }); confetti(f, 3142, 40); } }
    });
  }],
  // ---- the emperor declares war
  [3181, f => {
    if (f < 3291) {
      const cam = zoom(f, 3181, 3290, 1.0, 1.2, 540, 1000); shake(cam, f, 3239, 30);
      hall(cam, f, 1340, '#c9605a');
      view(cam, 1, () => { P(540, 1500, 1.45, 'emperor', { expr: 'strain', arms: f < 3239 ? 'cross' : 'up', f, seed: 1, tilt: Math.sin(f * .9) * .03 }); for (let i = 0; i < 5; i++) { const q = ((f + i * 9) % 30) / 30; ell(300 + (i % 2) * 480, 620 - q * 220, 30 + q * 40, 24 + q * 30, '#fff', 6); } });
      if (f >= 3239) sign(540, 330, pop(f, 3239), ['TUYÊN CHIẾN!'], 110, { fill: '#e8484c', color: '#fff' });
    } else {
      const cam = zoom(f, 3291, 3379, 1.1, 1.0);
      outdoors(cam, f, { light: 'gold', hz: 1100 });
      view(cam, 1, () => { for (let i = 0; i < 5; i++) { const x = ((f - 3291) * 4 + i * 230) % 1250 - 90; P(x, 1380 + (i % 2) * 60, .6, i % 2 ? 'sailor' : 'captain', { expr: 'strain', arms: 'hold', walk: f * .35 + i, f, seed: i }); dust(x - 40, 1390, 1, ((f + i * 7) % 20) / 20, i); } sign(540, 420, pop(f, 3327), ['SẮP ĐÁNH LỚN?!'], 90); });
    }
  }],
  // ---- negotiation
  [3380, f => {
    const cam = zoom(f, 3380, 3508, 1.0, 1.12, 540, 1050);
    hall(cam, f, 1380);
    view(cam, 1, () => {
      P(200, 1330, .85, 'emperor', { expr: 'strain', arms: 'cross', noLegs: true, f, seed: 1 });
      P(880, 1330, .85, 'dutch', { expr: 'flat', arms: 'cross', noLegs: true, f, seed: 3 });
      if (f >= 3454) P(540, 1260, .95, 'french', { expr: 'happy', arms: 'up', noLegs: true, f, seed: 8 });
      box(40, 1300, 1000, 70, 20, '#8a3b34', 10); box(90, 1360, 900, 600, 10, '#6d2c2a', 10);
      if (f >= 3454) sign(540, 430, pop(f, 3456), ['PHÁP DÀN XẾP'], 90);
    });
  }],
  // ---- the treaty
  [3509, f => {
    const cam = zoom(f, 3509, 3641, 1.12, 1.0, 540, 1050);
    hall(cam, f, 1380);
    view(cam, 1, () => {
      at(540, 750, pop(f, 3512), () => { box(-250, -320, 500, 600, 20, '#fff6e6', 11); words('HIỆP ƯỚC', 0, -240, 70, INK); for (let i = 0; i < 6; i++) limb([[-180, -140 + i * 55], [-180 + 360 * prog(f, 3520 + i * 5, 3532 + i * 5), -140 + i * 55]], '#8a909c', 12); words('1785', 0, 215, 74, '#b9303f'); });
      P(190, 1500, .8, 'emperor', { expr: f < 3564 ? 'flat' : 'happy', arms: f < 3564 ? 'hang' : 'thumb', f, seed: 1 });
      P(890, 1500, .8, 'dutch', { expr: f < 3564 ? 'flat' : 'sad', arms: f < 3564 ? 'hang' : 'point', f, seed: 3 });
      if (f >= 3564) for (let i = 0; i < 3; i++) { const q = prog(f, 3568 + i * 14, 3596 + i * 14); if (q > 0) moneybag(lerp(800, 270 + i * 100, easeOut(q)), 1420 - Math.sin(q * Math.PI) * 300, .6); }
    });
  }],
  // ---- and the river?
  [3642, f => {
    const open = f < 3737;
    const cam = zoom(f, 3642, 3798, 1.0, 1.15, 540, 1150); shake(cam, f, 3737, 30);
    map(cam, f);
    view(cam, 1, () => {
      city(540, 330, .85, 'ANTWERP');
      lock(540, 1160, 1.0, open ? Math.sin(f * .5) * .12 : 0);
      if (open) big('?', 830, 900 + Math.sin(f * .2) * 20, pop(f, 3679), 260, '#fff0c9');
      else sign(540, 700, pop(f, 3737), ['VẪN KHÓA!'], 130, { fill: '#e8484c', color: '#fff' });
    });
  }],
  // ---- the name
  [3799, f => {
    sunburst(f, '#f6b04a', '#f9c66a');
    at(540, 980, pop(f, 3801), () => { for (const d of [-1, 1]) poly([[d * 60, 150], [d * 230, 520], [d * 110, 470], [d * 40, 560], [0, 220]], '#b9303f', 9); ell(0, 0, 330, 330, '#ffd24a', 12); ell(0, 0, 270, 270, '#fff0c9', 9); pot(0, 150, 1.0, f, { hole: true }); });
    if (f >= 3840) sign(540, 400, pop(f, 3840), ['CHIẾN TRANH', 'NỒI SÚP'], 115);
    confetti(f, 3845, 36);
  }],
  // ---- teaser: the bakery
  [3910, f => {
    const cam = zoom(f, 3910, 4066, 1.2, 1.0);
    sea(cam, f, 1420, 'gold', () => {});
    view(cam, 1, () => {
      box(-100, 1240, 760, 200, 10, '#e9c46a', 9);
      box(60, 700, 520, 560, 10, '#f2a7b0', 10); poly([[30, 700], [320, 480], [610, 700]], '#8a3b34', 10); sign(320, 790, 1, ['TIỆM BÁNH'], 56); box(130, 900, 380, 220, 10, '#fff1a6', 8);
      for (let i = 0; i < 3; i++) { ell(200 + i * 120, 1080, 55, 22, '#fff', 6); ell(200 + i * 120, 1040, 42, 36, '#c97b34', 6); }
      if (f >= 3945) { ship(lerp(1400, 850, easeOut(prog(f, 3945, 4010))), 1360, .72, f, { dir: -1, flagKind: 'france', hull: '#4d535e', crew: () => cannon(140, -45, .8) }); river(1390, f, .8); }
      P(480, 1440, .75, 'baker', { expr: f < 4016 ? 'happy' : 'shock', arms: f < 4016 ? 'thumb' : 'cheek', f, seed: 9 });
      if (f >= 4016) big('BÁNH NGỌT?!', 540, 330, pop(f, 4016), 120);
    });
  }],
], [431, 1200, 2043, 3181, 3910]);
