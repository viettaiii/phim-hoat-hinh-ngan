// Level-crossing set: track in perspective, locomotive, barrier, signal, motorbike, side road.
// Loaded when video.json has "drama": true. Do not redeclare these names in a film.js.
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
// Carriages rushing across the frame, left to right end = tail. k: 0..1 through the shot.
// people(calm) draws whoever watches from safety in front of the train.
function passing(f, k, people = () => {}) {
  view({ x: 540, y: 960, z: 1.02 + k * .06, r: 0 }, 1, () => {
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
    people(k > .72);
  });
  if (k < .8) speed(f * 2, 480, 1150, 20);
}
