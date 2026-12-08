// Silent video: grandfather and grandson at a Da Nang level crossing. Original stylised characters.
const helmet = col => { ctx.beginPath(); ctx.ellipse(0, -60, 146, 112, 0, Math.PI, TAU); ctx.closePath(); paint(col, 8); box(-152, -72, 304, 26, 12, col, 7); for (const d of [-1, 1]) limb([[d * 132, -48], [d * 96, 100]], '#2f2430', 8); };
const greyMo = () => { for (const d of [-1, 1]) limb([[d * 6, 34], [d * 40, 30], [d * 66, 44]], '#d8d4dc', 13); };
LOOK.ong = { shirt: '#6f8f5a', cloth: '#3d4660', hat: () => helmet('#c23b3f'), face: greyMo };
LOOK.chau = { shirt: '#f4f1ea', cloth: '#2f3f6c', hat: () => helmet('#ffcc33') };
LOOK.nan = { shirt: '#a8663c', cloth: '#4a4352', hat: () => helmet('#4c9ab5'), face: greyMo };

const HZ = 720;
const half = y => lerp(20, 430, (y - HZ) / 1200);
function rice(x0, x1, y0, f) {
  for (let r = 0; r < 11; r++) { const y = y0 + 20 + r * r * 9 + r * 22;
    for (let x = x0 + (r % 2) * 40; x < x1; x += 80) { const s = .35 + r * .09, w = Math.sin(f * .08 + x * .02 + r) * 8 * s; for (const d of [-1, 0, 1]) poly([[x, y], [x + d * 22 * s + w, y - 55 * s]], null, 3.5, true); } }
}
function land(f, light = 'noon') {
  sky(light, f); hills(HZ, light === 'gold');
  box(-700, HZ, 2500, 2000, 0, light === 'gold' ? '#9a9a4c' : '#78b85a', 6);
  rice(-300, 1400, HZ, f);
  for (const [x, s] of [[110, .8], [975, .65], [880, .4]]) at(x, HZ + 40, s, () => { limb([[0, 0], [12, -130], [0, -250]], '#8a5a34', 24); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .62; limb([[0, -250], [Math.cos(a) * 90, -250 + Math.sin(a) * 70 - 30], [Math.cos(a) * 150, -240 + Math.sin(a) * 90]], '#3f8a4c', 14); } });
}
// Track running away from the camera, with the road crossing it.
function track(cam, f, light = 'noon', road = true) {
  view(cam, 1, () => {
    land(f, light);
    poly([[540 - half(HZ) * 2, HZ], [540 + half(HZ) * 2, HZ], [540 + half(2100) * 1.55, 2100], [540 - half(2100) * 1.55, 2100]], '#a59c92', 6);
    for (let i = 0; i < 20; i++) { const y = HZ + 8 + i * i * 3.4 + i * 6, h = 4 + (y - HZ) * .035; box(540 - half(y) * 1.25, y, half(y) * 2.5, h, 3, '#6d4a34', 3); }
    if (road) { box(-700, 1190, 2500, 230, 0, '#6b6670', 7); for (let x = -660; x < 1700; x += 170) if (Math.abs(x + 45 - 540) > 330) box(x, 1296, 90, 18, 4, '#f4f1ea', 0); }
    for (const d of [-1, 1]) limb([[540 + d * half(HZ), HZ], [540 + d * half(2100), 2100]], '#d7dbe4', 17);
  });
}
// Locomotive seen head-on; base at (0,0).
function loco(x, y, s, f) {
  at(x, y, s, () => {
    const j = Math.sin(f * 2.1) * 4;
    for (const d of [-1, 1]) ell(d * 190, -35, 55, 55, '#3f3a46', 9);
    box(-300, -690 + j, 600, 620, 90, '#c8433f', 10); box(-300, -330 + j, 600, 110, 0, '#ffd24a', 8);
    for (const d of [-1, 1]) { box(d * 140 - 110, -600 + j, 220, 190, 30, '#bfe6f5', 10); poly([[d * 140 - 60, -430 + j], [d * 140 + 20, -580 + j]], null, 6, true); ell(d * 190, -170 + j, 42, 42, '#fff6c0', 9); }
    box(-90, -730 + j, 180, 60, 20, '#8a909c', 8); box(-320, -110, 640, 60, 16, '#4a4352', 9);
    for (const d of [-1, 1]) ell(d * 190, -170 + j, 90 + Math.sin(f * .9) * 14, 90, 'rgba(255,246,180,.3)', 0);
  });
}
const train = (d, f) => loco(540, lerp(HZ + 30, 1290, d * d), lerp(.1, 1.45, d * d), f);
function signal(x, y, s, f) {
  at(x, y, s, () => {
    box(-14, -430, 28, 430, 8, '#e9e4ee', 7);
    for (const [dx, dy, r] of [[0, -490, .75], [0, -490, -.75]]) at(dx, dy, 1, () => box(-130, -22, 260, 44, 10, '#f4f1ea', 7), r);
    const on = Math.floor(f / 9) % 2;
    for (const [i, d] of [[0, -1], [1, 1]]) { if (on === i) ell(d * 62, -360, 78, 78, 'rgba(255,70,70,.35)', 0); box(d * 62 - 52, -412, 104, 104, 52, '#2f2430', 7); ell(d * 62, -360, 36, 36, on === i ? '#ff4646' : '#6b2c34', 5); }
  });
}
// Barrier arm hinged at (x,y); down 0..1, pointing toward dir.
function barrier(x, y, down, dir = 1, len = 520) {
  box(x - 36, y - 20, 72, 150, 12, '#8a909c', 8);
  at(x, y, 1, () => { box(0, -22, len, 44, 14, '#f4f1ea', 8); for (let i = 40; i < len - 40; i += 110) box(i, -18, 55, 36, 4, '#e8484c', 0); }, lerp(-1.35, 0, down) * 1, dir);
  ell(x, y, 22, 22, '#3f3a46', 6);
}
// Side view motorbike facing +x, wheels on y = 0.
function bike(x, y, s, spin = 0, rot = 0) {
  at(x, y, s, () => {
    wheel(-170, -78, 78, spin); wheel(190, -78, 78, spin);
    limb([[-170, -78], [-60, -150]], '#8a909c', 20); limb([[190, -78], [130, -270], [112, -300]], '#8a909c', 22);
    poly([[-215, -175], [-60, -205], [90, -180], [150, -250], [175, -150], [80, -70], [-60, -70], [-120, -135]], '#2f7fb5', 9);
    box(-190, -228, 230, 44, 20, '#2f2430', 8);
    limb([[112, -300], [75, -325]], '#3f3a46', 20); ell(150, -268, 30, 36, '#fff6c0', 7); box(-250, -190, 46, 34, 8, '#e8484c', 6);
  }, rot);
}
// Rider sitting at seat position (x relative to the bike), upper body only plus bent legs.
function rider(bx, by, s, dx, kind, o = {}, lean = 0) {
  const look = LOOK[kind];
  at(bx + dx * s, by - 215 * s, s, () => { limb([[0, 0], [95, 15], [95, 135]], look.cloth, 40); ell(110, 145, 34, 20, '#5a3b2c', 7); person(0, 62, .55, { kind, noLegs: true, ...o }); }, lean);
}
// Road seen from the side; the railway is the gravel strip on the right (x from 860).
function roadside(cam, f, light = 'noon') {
  view(cam, 1, () => {
    land(f, light);
    box(-700, 1130, 2500, 300, 0, '#6b6670', 7); for (let x = -660; x < 800; x += 170) box(x, 1285, 90, 18, 4, '#f4f1ea', 0);
    poly([[830, 980], [1010, 980], [1280, 1750], [900, 1750]], '#a59c92', 7);
    for (let i = 0; i < 12; i++) { const k = i / 12, y = 1000 + k * 740; limb([[838 + k * 85, y], [1018 + k * 255, y]], '#6d4a34', 10 + k * 20); }
    for (const [a, b] of [[868, 950], [978, 1190]]) limb([[a, 980], [b, 1750]], '#d7dbe4', 15);
  });
}
// A person lying across the rails; centre at (x,y).
function lying(x, y, s, f, expr = 'strain') { shadow(x, y + 40 * s, 300 * s); at(x, y, 1, () => person(270 * s, 0, s, { kind: 'nan', expr, arms: 'hang', f: 0 }), -Math.PI / 2 + .04); }
const speed = (f, y0, y1, n = 14) => { for (let i = 0; i < n; i++) { const y = y0 + rnd(i) * (y1 - y0), x = ((rnd(i + 5) * 1600 - f * 55) % 1600 + 1600) % 1600 - 300; limb([[x, y], [x + 160, y]], 'rgba(255,255,255,.8)', 5); } };
const sparks = (x, y, f, n = 14) => { for (let i = 0; i < n; i++) { const a = -rnd(i + f) * Math.PI, r = 40 + rnd(i * 3 + f) * 130; limb([[x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r]], '#ffd24a', 5); } };
const note = (t, x, y, s) => sign(x, y, s, [t], 52);

// Text is queued and drawn after the colour grade so it stays bright.
const TEXT = [];
const later = fn => { const m = ctx.getTransform(); TEXT.push(() => { ctx.save(); ctx.setTransform(m); fn(); ctx.restore(); }); };
const shout = (...a) => later(() => big(...a));
const label = (...a) => later(() => note(...a));

const SHOTS = [
  // 1. hook: someone on the rails, train coming
  [0, f => { const c = shake(zoom(f, 0, 75, 1.0, 1.13, 540, 1150), f, 36, 18); track(c, f);
    view(c, 1, () => { train(lerp(.3, .55, prog(f, 0, 75)), f); lying(540, 1420, .75, f); signal(130, 1190, 1, f); });
    shout('CÒN VÀI GIÂY', 540, 285, pop(f, 2, 8), 116, '#ffe45e', -.03); }],
  // 2. a moment earlier: riding into the lowering barrier
  [75, f => { const hit = 150, c = shake(zoom(f, 75, 165, 1.05, 1.14, 540, 1150), f, hit, 34, 14); track(c, f);
    view(c, 1, () => { signal(940, 1190, 1, f); barrier(900, 1000, smooth(prog(f, 80, 132)), -1, 600);
      const x = lerp(-250, 285, prog(f, 85, hit));
      bike(x, 1300, .95, f * .5); rider(x, 1300, .95, -50, 'nan', { f, expr: f < 140 ? 'flat' : 'shock' });
      if (f >= hit) burst(390, 1000, 220, prog(f, hit, hit + 10)); });
    label('Đà Nẵng, trưa 02/12', 540, 340, pop(f, 80)); }],
  // 3. thrown onto the rails
  [165, f => { const c = shake(zoom(f, 165, 232, 1.18, 1.3, 540, 1250), f, 190, 30, 12); track(c, f);
    view(c, 1, () => { barrier(900, 1000, 1, -1, 600); signal(940, 1190, 1, f);
      const p = easeOut(prog(f, 165, 190));
      bike(lerp(260, 80, p), 1300, .9, 0, -p * 1.4);
      if (f < 190) at(lerp(340, 540, p), lerp(1050, 1420, p) - Math.sin(p * Math.PI) * 200, .75, () => person(0, 210, 1, { kind: 'nan', expr: 'shock', arms: 'flail', f }), p * 4.7);
      else { lying(540, 1420, .75, f); dust(540, 1450, 2.2, prog(f, 190, 212)); } }); }],
  // 4. the train
  [232, f => { const c = shake(zoom(f, 232, 292, 1.5, 1.9, 540, 800), f, 246, 14, 40); track(c, f);
    view(c, 1, () => train(lerp(.22, .5, prog(f, 232, 292)), f)); }],
  // 5. grandfather and grandson ride by
  [292, f => { const c = zoom(f, 292, 372, 1.08, 1.16, 500, 1100); roadside(c, f);
    view(c, 1, () => { const x = lerp(-300, 420, easeOut(prog(f, 292, 362))), e = f >= 340 ? 'shock' : 'happy';
      bike(x, 1300, 1.15, f * .45); rider(x, 1300, 1.15, -140, 'chau', { f, expr: e, seed: 3 }); rider(x, 1300, 1.15, 5, 'ong', { f, expr: e }); });
    shout('!', 760, 560, pop(f, 342, 7), 220, '#ff5d5d'); }],
  // 6. he decides
  [372, f => { const k = prog(f, 372, 426); sunburst(f * 3, '#d9693f', '#e8844c');
    at(540, 2000, 2.55 + k * .35, () => person(0, 0, 1, { kind: 'ong', f, expr: f < 398 ? 'shock' : 'strain', noLegs: true })); }],
  // 7. he jumps off and runs
  [426, f => { const c = shake(zoom(f, 426, 486, 1.1, 1.14, 540, 1100), f, 430, 20); roadside(c, f);
    view(c, 1, () => { const x = lerp(250, 340, prog(f, 426, 486)), p = prog(f, 428, 486);
      bike(x, 1300, 1.0, f * .4); rider(x, 1300, 1.0, -140, 'chau', { f, expr: 'shock' });
      person(lerp(x, 960, p), 1360 - Math.sin(prog(f, 428, 448) * Math.PI) * 140, .72, { kind: 'ong', expr: 'strain', arms: 'flail', walk: f * .8, f });
      dust(lerp(x, 960, p) - 90, 1370, 1.1, (f % 14) / 14); });
    speed(f, 500, 900); }],
  // 8. the bike keeps rolling: one, two, three metres
  [486, f => { const c = zoom(f, 486, 606, 1.0, 1.08, 540, 1150); roadside(c, f);
    view(c, 1, () => { const x = lerp(130, 600, prog(f, 492, 600));
      for (const [i, mx] of [[1, 440], [2, 600], [3, 760]]) { const t = 492 + (mx - 320) / 470 * 108; limb([[mx, 1320], [mx, 1415]], '#ffe45e', 16); shout(`${i} m`, mx, 1480, pop(f, Math.round(t) - 22, 7), 62); }
      bike(x, 1300, 1.0, f * .38); rider(x, 1300, 1.0, -140 + 55 * smooth(prog(f, 560, 600)), 'chau', { f, expr: 'shock', arms: f > 560 ? 'point' : 'flail' }, .25 * smooth(prog(f, 560, 600))); });
    label('Phía sau, xe vẫn đang trôi', 540, 340, pop(f, 490)); }],
  // 9. hands on the handlebar
  [606, f => { const c = shake(zoom(f, 606, 672, 1.0, 1.1, 540, 1000), f, 624, 26); view(c, 1, () => { sunburst(f * 3, '#3f74b5', '#5189c8');
      const reach = easeOut(prog(f, 608, 624));
      person(540, 1800, 2.2, { kind: 'chau', expr: f < 624 ? 'shock' : 'strain', f, noLegs: true });
      limb([[90, 1430], [330, 1360], [750, 1360], [990, 1430]], '#3f3a46', 60); ell(540, 1400, 130, 100, '#2f7fb5', 10); ell(540, 1400, 62, 52, '#fff6c0', 8);
      for (const d of [-1, 1]) { const hx = 540 + d * 330, hy = lerp(1150, 1375, reach); limb([[540 + d * 170, 1260], [540 + d * 300, 1230], [hx, hy]], '#f4f1ea', 80); ell(hx, hy, 66, 60, SKIN, 9); box(540 + d * 440 - 60, 1396, 120, 68, 30, '#2f2430', 8); }
      if (f >= 624) for (const d of [-1, 1]) burst(540 + d * 330, 1370, 190, prog(f, 624, 636)); }); }],
  // 10. tiptoe on the road
  [672, f => { const stop = 730, c = shake(zoom(f, 672, 744, 1.0, 1.12, 540, 1200), f, 686, 22, 44);
    view(c, 1, () => { box(-200, -200, 1500, 1200, 0, '#8fd0ee', 0); box(-200, 960, 1500, 1200, 0, '#6b6670', 8);
      const move = f < stop ? (stop - f) : 0;
      for (let x = -300; x < 1500; x += 260) box(((x + move * 11) % 1800 + 1800) % 1800 - 300, 1470, 130, 26, 6, '#f4f1ea', 0);
      wheel(110, 1060, 260, -move * .12);
      box(150, -80, 420, 560, 150, '#f4f1ea', 10); box(150, 400, 420, 90, 24, '#ffd24a', 8);
      poly([[-120, 640], [480, 600], [660, 760], [520, 940], [200, 880], [-120, 800]], '#2f7fb5', 11); box(-100, 560, 640, 90, 40, '#2f2430', 10);
      const touch = easeOut(prog(f, 674, 686));
      const fx = 700, fy = lerp(1120, 1300, touch);
      limb([[360, 540], [800, 700], [fx, fy - 90]], '#2f3f6c', 150);
      at(fx, fy, 1, () => { ctx.beginPath(); ctx.moveTo(-80, -110); ctx.quadraticCurveTo(40, -140, 80, -40); ctx.quadraticCurveTo(130, 20, 100, 70); ctx.quadraticCurveTo(20, 85, -20, 20); ctx.closePath(); paint('#f4f1ea', 10); box(8, 52, 100, 30, 12, '#e8484c', 8); }, .12);
      if (f >= 686 && f < stop) { dust(fx + 110, 1380, 2.2, (f % 12) / 12, 3); sparks(fx + 70, 1385, f, 8); } });
    if (f < stop) speed(-f, 200, 800, 8); }],
  // 11. it stops, just short of the rails
  [744, f => { const c = shake(zoom(f, 744, 800, 1.35, 1.5, 700, 1100), f, 750, 16); roadside(c, f);
    view(c, 1, () => { bike(600, 1300, 1.0, 0, -.03 * (1 - prog(f, 750, 766))); rider(600, 1300, 1.0, -85, 'chau', { f, expr: f < 772 ? 'strain' : 'shock', arms: 'point' }, .22);
      dust(740, 1320, 1.6, prog(f, 748, 780)); }); }],
  // 12. horn and brakes; he reaches the man
  [800, f => { const c = shake(zoom(f, 800, 864, 1.0, 1.1, 540, 1150), f, 800, 22, 64); track(c, f);
    view(c, 1, () => { train(lerp(.55, .74, prog(f, 800, 864)), f); for (const d of [-1, 1]) sparks(540 + d * 170, lerp(1000, 1130, prog(f, 800, 864)), f, 10);
      lying(540, 1440, .75, f);
      person(lerp(1180, 820, easeOut(prog(f, 800, 850))), 1560, .85, { kind: 'ong', expr: 'strain', arms: 'flail', walk: f * .9, f }); });
    shout('TUÝT... TUÝT!', 540, 390, pop(f, 806, 7), 108, '#fff', Math.sin(f * 1.3) * .03); }],
  // 13. grab
  [864, f => { const c = shake(zoom(f, 864, 920, 1.0, 1.16, 540, 1100), f, 878, 30); view(c, 1, () => {
      box(-200, -200, 1500, 2400, 0, '#8d8478', 0); for (let i = 0; i < 60; i++) stone(rnd(i) * 1080, rnd(i + 40) * 1920, .7 + rnd(i + 3) * .6, i, rnd(i + 8) * 3);
      limb([[-100, 520], [1180, 380]], '#d7dbe4', 60);
      box(150, 850, 780, 900, 220, '#a8663c', 12); poly([[430, 855], [540, 1010], [650, 855]], SKIN, 9);
      at(470, 640, 1.9, () => { ell(0, 0, 138, 134, SKIN, 8); face('strain', f, 1); greyMo(); helmet('#4c9ab5'); }, -.16);
      const reach = easeOut(prog(f, 866, 878)), pull = smooth(prog(f, 896, 920));
      const hx = lerp(1150, 700, reach) + pull * 90, hy = lerp(500, 980, reach) - pull * 90;
      limb([[1250, 400], [980, 620 - pull * 60], [hx, hy]], '#6f8f5a', 150); ell(hx, hy, 118, 105, SKIN, 11);
      for (let i = 0; i < 4; i++) limb([[hx - 40, hy - 62 + i * 42], [hx - 118, hy - 50 + i * 42]], SKIN, 34);
      for (let i = 0; i < 5; i++) poly([[hx - 150, hy - 80 + i * 45], [hx - 240, hy - 120 + i * 75]], null, 8, true); });
    ctx.fillStyle = `rgba(255,246,180,${.35 * prog(f, 880, 920) * (f % 6 < 3 ? 1 : .6)})`; ctx.fillRect(0, 0, W, H); }],
  // 14. pull!
  [920, f => { const p = prog(f, 920, 962), c = zoom(f, 920, 962, 1.06, 1.18, 540, 1150); track(c, f);
    view(c, 1, () => { train(lerp(.76, .86, p), f);
      const k = smooth(p) * .45;
      at(lerp(560, 800, k), 1520, .8, () => person(0, 0, 1, { kind: 'nan', expr: 'shock', arms: 'flail', f, noLegs: false }), -.9 + k * .4);
      person(lerp(790, 1000, k), 1560, .85, { kind: 'ong', expr: 'strain', arms: 'hold', f, tilt: .15 }); });
    shout('KÉO!', 540, 420, pop(f, 922, 6), 230, '#ffe45e', -.06); }],
  // 15. out of the way as the locomotive arrives
  [962, f => { const c = shake(zoom(f, 962, 1022, 1.0, 1.03, 920, 1150), f, 962, 42, 30); track(c, f);
    view(c, 1, () => { train(lerp(.9, .98, easeOut(prog(f, 962, 1000))), f); if (f < 996) for (const d of [-1, 1]) sparks(540 + d * 270, 1270, f, 16);
      const p = easeOut(prog(f, 962, 982));
      at(lerp(900, 1120, p), 1650, .76, () => person(0, 0, 1, { kind: 'nan', expr: 'strain', arms: 'flail', f: 0 }), lerp(-.5, .35, p));
      person(lerp(1080, 1290, p), 1690, .78, { kind: 'ong', expr: 'strain', arms: 'hold', f });
      dust(1190, 1690, 2.2, prog(f, 975, 1010)); });
    speed(f, 300, 1000, 18 - Math.round(18 * prog(f, 962, 1010))); }],
  // 16. quiet: two heroes
  [1022, f => { const c = zoom(f, 1022, 1140, 1.0, 1.09, 540, 1150); roadside(c, f, 'gold');
    view(c, 1, () => { bike(160, 1350, 1.0, 0); person(385, 1410, .78, { kind: 'chau', expr: 'flat', arms: 'hang', f });
      for (const [x, kind, expr] of [[650, 'ong', 'flat'], [900, 'nan', 'sad']]) { shadow(x, 1450, 150);
        for (const d of [-1, 1]) { limb([[x + d * 30, 1405], [x + d * 120, 1380], [x + d * 130, 1440]], LOOK[kind].cloth, 38); ell(x + d * 140, 1447, 32, 20, '#5a3b2c', 7); }
        person(x, 1505, .74, { kind, expr, arms: kind === 'ong' ? 'hips' : 'cheek', noLegs: true, f, seed: x }); }
      sweat(735, 1130, .8, f); });
    shout('MỘT NGƯỜI LAO ĐI.', 540, 330, pop(f, 1032, 9), 84, '#fff');
    shout('MỘT NGƯỜI GIỮ LẠI.', 540, 460, pop(f, 1058, 9), 84, '#ffe45e');
    if (f >= 1078) { sign(540, 1640, pop(f, 1078), ['Hoạt hình phỏng theo chuyện thật', 'Đà Nẵng, 02/12/2026'], 40); } }],
];

// ---------- director: faster cuts, cross-cutting to the train, darker grade, one held breath ----------
// Train filling the frame, headlight first.
function rush(f, k) {
  const c = { x: 540, y: 1000 - k * 90, z: 1.25 + k * .75, r: (k - .5) * .12 };
  track(c, f * 3, 'gold', false);
  view(c, 1, () => { train(.62 + k * .3, f); for (const d of [-1, 1]) sparks(540 + d * 200, lerp(1080, 1220, k), f, 12); });
  const g = ctx.createRadialGradient(540, 1100, 40, 540, 1100, 760); g.addColorStop(0, `rgba(255,250,200,${.35 + .4 * k})`); g.addColorStop(1, 'rgba(255,250,200,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); speed(f * 2, 100, 1800, 26);
}
// The fallen man opens his eyes to the headlight.
function eyes(f, k) {
  box(-200, -200, 1500, 2400, 0, '#3a2630', 0);
  at(540, 1000, 4.1 + k * .5, () => { ell(0, 0, 138, 134, SKIN, 3); face(k < .25 ? 'strain' : 'shock', 40, 1); greyMo(); helmet('#4c9ab5'); });
  const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, `rgba(255,236,150,${.75 * k})`); g.addColorStop(.7, 'rgba(255,236,150,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
// The train rushes across the frame; the three watch from safety in front of it.
function passing(f, k) {
  const c = { x: 540, y: 960, z: 1.02 + k * .06, r: 0 };
  view(c, 1, () => {
    sky('noon', f); hills(900, false); box(-300, 900, 1700, 1300, 0, '#78b85a', 6); rice(-300, 1400, 900, f);
    box(-300, 1120, 1700, 150, 0, '#a59c92', 7);
    for (let x = -280; x < 1400; x += 90) box(x, 1180, 46, 62, 6, '#6d4a34', 5);
    limb([[-300, 1178], [1400, 1178]], '#d7dbe4', 16);
    const tail = lerp(3400, -260, prog(k, .12, .86));            // right end of the last carriage
    for (let i = 0; i < 6; i++) {
      const right = tail - i * 760, left = right - 730;
      if (right < -300 || left > 1400) continue;
      limb([[right, 1000], [right + 30, 1000]], '#4a4352', 34);
      box(left, 560, 730, 540, 46, '#c8433f', 11); box(left, 900, 730, 76, 0, '#ffd24a', 7); box(left + 24, 524, 682, 46, 20, '#8a909c', 8);
      for (let w = 0; w < 4; w++) box(left + 52 + w * 164, 640, 128, 180, 22, '#bfe6f5', 8);
      for (const wx of [110, 235, 495, 620]) wheel(left + wx, 1112, 56, -f * .9);
    }
    limb([[-300, 1236], [1400, 1236]], '#d7dbe4', 20);
    const calm = k > .72;
    for (const [x, y, kind] of [[300, 1700, 'nan'], [610, 1730, 'ong']]) { shadow(x, y - 55, 190);
      for (const d of [-1, 1]) { limb([[x + d * 36, y - 112], [x + d * 140, y - 142], [x + d * 152, y - 72]], LOOK[kind].cloth, 44); ell(x + d * 164, y - 64, 38, 24, '#5a3b2c', 7); }
      person(x, y, .92, { kind, expr: calm ? 'flat' : 'shock', arms: kind === 'ong' ? 'hold' : 'cheek', noLegs: true, f, tilt: kind === 'ong' ? -.08 : .08, seed: x }); }
    person(905, 1700, .8, { kind: 'chau', expr: calm ? 'happy' : 'shock', arms: calm ? 'hang' : 'cheek', f, seed: 4 });
  });
  if (k < .8) speed(f * 2, 480, 1150, 20);
}
// Relief: he breathes out, the boy smiles.
function relief(f, k) {
  const c = zoom(f, 834, 888, 1.0, 1.1, 540, 1100); view(c, 1, () => {
    sky('gold', f); hills(1100, true); box(-300, 1100, 1700, 1100, 0, '#9a9a4c', 6); rice(-300, 1400, 1100, f);
    const breath = Math.sin(prog(f, 840, 872) * Math.PI) * 26;
    person(350, 2000 + breath * .4, 1.55, { kind: 'ong', expr: 'happy', arms: 'think', noLegs: true, f, tilt: -.06 });
    person(790, 2020, 1.3, { kind: 'chau', expr: 'happy', arms: 'hang', noLegs: true, f, seed: 3, tilt: .08 });
    sweat(560, 1260, 1.2, f);
    const p = prog(f, 846, 876); if (p > 0 && p < 1) { ctx.globalAlpha = 1 - p; for (let i = 0; i < 3; i++) ell(190 - p * 120 - i * 40, 1430 - p * 90 - i * 24, 34 + i * 12, 28 + i * 9, '#fff', 6); ctx.globalAlpha = 1; }
  });
  shout('PHÙ...', 540, 420, pop(f, 846, 10), 120, '#fff');
}
const S = i => (f, k, src) => SHOTS[i][1](src);
// [start, srcFrom, srcTo, draw, tilt, shake]
const CUTS = [
  [0, 0, 24, (f, k) => rush(f, k), 0, 22],
  [24, 18, 75, S(0), -.04, 5],
  [66, 96, 165, S(1), .03, 0],
  [130, 170, 218, S(2), -.07, 4],
  [166, 0, 30, (f, k) => eyes(f, k), 0, 6],
  [196, 236, 292, S(3), .05, 7],
  [232, 312, 366, S(4), 0, 0],
  [282, 386, 424, S(5), -.05, 8],
  [316, 428, 486, S(6), .07, 7],
  [352, 0, 12, (f, k) => rush(f, .35 + k * .2), -.05, 26],
  [364, 500, 606, S(7), -.04, 4],
  [448, 0, 12, (f, k) => rush(f, .55 + k * .2), .06, 30],
  [460, 608, 656, S(8), .04, 8],
  [502, 676, 740, S(9), -.08, 12],
  [556, 746, 784, S(10), .02, 0],
  [582, 804, 862, S(11), -.06, 14],
  [630, 866, 912, S(12), .05, 6],
  [672, 920, 940, S(13), -.04, 0],   // held breath: same action at half speed or slower
  [708, 962, 1000, S(14), .05, 24],
  [744, 0, 90, (f, k) => passing(f, k), .02, 9],
  [834, 0, 54, (f, k) => relief(f, k), 0, 0],
  [888, 1026, 1140, S(15), 0, 0],
];
const TOTAL_NEW = 996;
function director(f) {
  let i = CUTS.length - 1; while (CUTS[i][0] > f) i--;
  const [from, a, b, draw, tilt, amp] = CUTS[i], to = i + 1 < CUTS.length ? CUTS[i + 1][0] : TOTAL_NEW;
  const k = (f - from) / (to - from), src = Math.floor(a + (b - a) * k);
  const danger = 1 - prog(f, 744, 810);   // colour drains back to normal as the train goes by
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  ctx.save();
  const jx = amp * (rnd(f) - .5) * 2, jy = amp * (rnd(f + 77) - .5) * 2, punch = f - from < 5 ? .06 * (1 - (f - from) / 5) : 0;
  ctx.translate(W / 2 + jx, H / 2 + jy); ctx.rotate(tilt); ctx.scale((tilt || amp ? 1.1 : 1) + punch, (tilt || amp ? 1.1 : 1) + punch); ctx.translate(-W / 2, -H / 2);
  draw(f, k, src);
  ctx.restore();
  if (danger > 0) {
    ctx.save(); ctx.globalAlpha = danger; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#e2c8c2'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const period = f < 364 ? 30 : f < 582 ? 21 : 14, pulse = Math.exp(-(f % period) / 5);
    const g = ctx.createRadialGradient(W / 2, H / 2, 520, W / 2, H / 2, 1180); g.addColorStop(0, 'rgba(130,0,10,0)'); g.addColorStop(1, `rgba(130,0,10,${.45 + .3 * pulse})`);
    ctx.fillStyle = g; ctx.globalAlpha = danger; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
  }
  TEXT.splice(0).forEach(draw_ => draw_());
  if (f >= 196 && f < 708) {  // how close the train is (illustrative, no real distances)
    const p = prog(f, 196, 708), x = lerp(150, 850, p);
    box(120, 150, 840, 34, 17, '#f4f1ea', 7); box(126, 156, Math.max(20, x - 110), 22, 11, '#e8484c', 0);
    at(x, 168, .16 + (f % 14 < 7 ? .01 : 0), () => loco(0, 340, 1, f));
    ell(940, 167, 30, 30, '#ffd24a', 7); words('!', 940, 170, 40, INK);
  }
  if (f >= 702 && f < 708) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
  for (const s0 of [24, 66, 282, 460, 708, 834, 888]) if (f >= s0 && f < s0 + 5) { ctx.fillStyle = `rgba(255,255,255,${.85 * (1 - (f - s0) / 5)})`; ctx.fillRect(0, 0, W, H); }
}
window.renderFrame = director;
