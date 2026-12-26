// Camera, shot runner and shared props. Loaded after art.js, rats.js, cats.js and before film.js.
const main = ctx;
const back_ = document.createElement('canvas'); back_.width = W; back_.height = H;
function view(cam, depth, fn) {
  ctx.save();
  const z = 1 + (cam.z - 1) * depth;
  ctx.translate(W / 2, H / 2); ctx.rotate(cam.r || 0); ctx.scale(z, z);
  ctx.translate(-(W / 2 + (cam.x - W / 2) * depth), -(H / 2 + (cam.y - H / 2) * depth));
  fn(); ctx.restore();
}
function soft(blur, fn) {
  if (!blur) return fn();
  const g = back_.getContext('2d'); ctx = g; g.clearRect(0, 0, W, H); fn(); ctx = main;
  ctx.save(); ctx.filter = `blur(${blur}px)`; ctx.drawImage(back_, -20, -36, W + 40, H + 72); ctx.restore();
}
const camera = (a, b, t) => ({ x: lerp(a[0], b[0], t), y: lerp(a[1], b[1], t), z: lerp(a[2], b[2], t), r: lerp(a[3] || 0, b[3] || 0, t) });
const shake = (cam, f, from, amp, len = 9) => { const p = f - from; if (p >= 0 && p < len) { const k = amp * (1 - p / len) * (p % 2 ? 1 : -1); cam.x += k; cam.y -= k * .6; } return cam; };
const pop = (f, at_, len = 10) => back(prog(f, at_, at_ + len));

function film(shots, flashes) {
  window.renderFrame = f => {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
    const hit = typeof hitPose === 'function' ? hitPose(f, window.HITS) : null; // sound hit: shake + punch zoom on the whole scene
    if (hit) { ctx.translate(W / 2 + hit.dx, H / 2 + hit.dy); ctx.rotate(hit.r); ctx.scale(hit.z, hit.z); ctx.translate(-W / 2, -H / 2); }
    let i = shots.length - 1; while (shots[i][0] > f) i--;
    shots[i][1](f);
    ctx.setTransform(1, 0, 0, 1, 0, 0); // vignette, flashes and subtitles stay still
    const v = ctx.createRadialGradient(W / 2, H / 2, 600, W / 2, H / 2, 1250);
    v.addColorStop(0, 'rgba(40,10,40,0)'); v.addColorStop(1, 'rgba(40,10,40,.32)');
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    for (const s of flashes) if (f >= s && f < s + 6) { ctx.fillStyle = `rgba(255,255,255,${.9 * (1 - (f - s) / 6)})`; ctx.fillRect(0, 0, W, H); }
  };
}
// Sign card with one or two lines.
function card(x, y, s, lines, { w = 520, size = 80, fill = '#fff0c9', color = INK, rot = 0 } = {}) {
  if (s <= 0) return;
  at(x, y, s, () => {
    const h = lines.length * size * 1.25 + 60;
    box(-w / 2, -h / 2, w, h, 26, fill, 10);
    lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * size * 1.25 + 4, size, color));
  }, rot);
}
// Plain indoor hall: wall, red pillars, wooden floor.
function hall(cam, f, floor = 1300, wall = '#e9b86a') {
  view(cam, .6, () => {
    bricks(-600, -600, 2300, 3000, wall);
    for (const x of [70, 1010]) { box(x - 55, -600, 110, floor + 600, 20, '#b9403f', 9); box(x - 75, floor - 60, 150, 70, 16, '#8a909c', 8); }
    for (const x of [300, 780]) lantern(x, 300, f, x);
  });
  view(cam, 1, () => { box(-600, floor, 2300, 1500, 0, '#a8663c', 8); for (let i = 1; i < 9; i++) poly([[-600, floor + i * i * 14 + i * 40], [1700, floor + i * i * 14 + i * 40]], null, 4, true); });
}
function outdoors(cam, f, { light = 'day', hz = 1100, blur = 0, trees = true } = {}) {
  soft(blur, () => {
    view(cam, .25, () => sky(light, f));
    view(cam, .55, () => { hills(hz, light === 'gold'); if (trees) { canopy(hz + 10, light === 'gold' ? '#6d6a4a' : '#5fa564', f, 7, 80); } });
    view(cam, 1, () => ground(hz, light === 'gold'));
  });
}
// Hats drawn on the head; origin is the crown line.
const HATS = {
  hair: () => { ctx.beginPath(); ctx.ellipse(0, -62, 130, 86, 0, Math.PI, TAU); ctx.closePath(); paint('#2f2430', 7); },
  lord: () => { box(-110, -190, 220, 100, 46, '#ffd24a', 8); box(-125, -112, 250, 34, 12, '#c23b3f', 7); ell(0, -150, 24, 24, '#c23b3f', 6); for (const d of [-1, 1]) ell(d * 158, -118, 52, 17, '#ffd24a', 6, d * .25); },
  scholar: () => { box(-108, -172, 216, 90, 36, '#33405c', 8); box(-122, -104, 244, 28, 10, '#222b40', 7); for (const d of [-1, 1]) limb([[d * 100, -110], [d * 150, -50], [d * 145, 30]], '#33405c', 12); },
  envoy: () => { box(-96, -200, 192, 112, 30, '#2f2430', 8); box(-118, -106, 236, 30, 10, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 190, -100, 80, 20, '#2f2430', 6); },
  helmet: col => { ctx.beginPath(); ctx.ellipse(0, -66, 142, 116, 0, Math.PI, TAU); ctx.closePath(); paint(col, 8); box(-150, -80, 300, 28, 12, col, 7); limb([[0, -180], [0, -232]], '#e8484c', 22); },
  band: () => { HATS.hair(); box(-132, -88, 264, 34, 12, '#c23b3f', 6); },
  straw: () => { ell(0, -88, 185, 36, '#f2cd63', 7); ctx.beginPath(); ctx.moveTo(-95, -94); ctx.bezierCurveTo(-90, -215, 90, -215, 95, -94); ctx.closePath(); paint('#f7da7c', 7); box(-93, -124, 186, 24, 6, '#d9534a', 5); },
  cap: col => { box(-112, -176, 224, 92, 40, col, 8); box(-120, -104, 240, 26, 8, '#2f2430', 6); ell(0, -140, 18, 18, '#ffd24a', 5); },
  shako: col => { box(-92, -232, 184, 150, 18, col, 8); box(-112, -102, 224, 28, 10, '#2f2430', 6); ell(0, -160, 26, 30, '#ffd24a', 6); },
};
function beard(col = '#2f2430') { for (const d of [-1, 1]) limb([[d * 8, 40], [d * 66, 52], [d * 84, 100]], col, 10); limb([[0, 128], [0, 184]], col, 24); }
const LOOK = {
  lord: { shirt: '#ffcc33', cloth: '#c23b3f', hat: () => HATS.lord(), face: () => beard() },
  quynh: { shirt: '#3f74b5', cloth: '#33405c', hat: () => HATS.scholar() },
  vinh: { shirt: '#4c9a72', cloth: '#33405c', hat: () => HATS.scholar(), face: () => beard() },
  envoy: { shirt: '#c23b3f', cloth: '#5b2740', hat: () => HATS.envoy(), face: () => beard('#4a3430') },
  viet: { shirt: '#a8663c', cloth: '#4a3a5c', hat: () => HATS.band() },
  ngo: { shirt: '#3f8a6a', cloth: '#33405c', hat: () => HATS.helmet('#c9a23a'), face: () => beard() },
  han: { shirt: '#8f3b55', cloth: '#4d2c40', hat: () => HATS.helmet('#8a909c'), face: () => beard() },
  farmer: { shirt: '#d9534a', cloth: '#3f74b5', hat: () => HATS.straw() },
  british: { shirt: '#c23b3f', cloth: '#2f3f5c', hat: () => HATS.shako('#2f2430'), face: () => moustache() },
  american: { shirt: '#3b5f9c', cloth: '#8fb0d4', hat: () => HATS.cap('#3b5f9c') },
  manager: { shirt: '#6d5b7a', cloth: '#4a3a5c', hat: () => HATS.shako('#4a3a5c'), face: () => moustache() },
  cook: { shirt: '#e9dcc3', cloth: '#8a5a34', hat: () => HATS.band() },
};

// ---------- animals and props ----------
function elephant(x, y, s, { f = 0, dir = 1, walk = null, expr = 'happy' } = {}) {
  at(x, y, s, () => {
    shadow(0, 0, 330);
    const bob = walk === null ? Math.sin(f * .09) * 6 : -Math.abs(Math.sin(walk)) * 16, col = '#9aa3b8', dark = '#7f889e';
    for (const [lx, off, c] of [[-190, 0, dark], [40, Math.PI, dark], [-90, Math.PI, col], [140, 0, col]]) {
      const lift = walk === null ? 0 : Math.max(0, Math.sin(walk + off)) * 40;
      box(lx - 48, -200 + bob - lift, 96, 200 - bob, 34, c, 8);
    }
    limb([[-250, -300 + bob], [-330, -250], [-310 + Math.sin(f * .15) * 20, -160]], dark, 18);
    ell(-40, -310 + bob, 270, 180, col, 9);
    ctx.save(); ctx.translate(215, -390 + bob);
    const sw = Math.sin(f * .1) * 30;
    limb([[85, 30], [215, 130], [150 + sw, 270]], col, 70);
    ell(0, 0, 165, 150, col, 9);
    ell(-95, -5, 98 + Math.sin(f * .13) * 10, 130, '#b3bbcd', 9); ell(-95, 0, 58, 88, '#e7b3bd', 0);
    for (const ex of [30, 110]) {
      if (expr === 'shock') { ell(ex, -35, 35, 38, '#fff', 7); ell(ex, -35, 10, 11, INK, 0); }
      else if (expr === 'happy' || blink(f, 4)) { ctx.beginPath(); ctx.arc(ex, -28, 22, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 9); }
      else { ell(ex, -32, 15, 19, INK, 0); ell(ex + 5, -39, 5, 5, '#fff', 0); }
    }
    ell(45, 32, 24, 13, 'rgba(240,110,110,.55)', 0);
    limb([[70, 80], [120, 125], [168, 100]], '#fff6e6', 18);
    ctx.restore();
  }, 0, dir);
}
function pig(x, y, s, { f = 0, dir = 1, eat = false, angel = false, walk = null } = {}) {
  at(x, y, s, () => {
    shadow(0, 0, 200);
    const bob = Math.sin(f * .16) * 5, nod = eat ? Math.abs(Math.sin(f * .45)) * 30 : 0, col = '#f5a3b0';
    for (const [lx, off] of [[-110, 0], [-45, Math.PI], [55, 0], [115, Math.PI]]) box(lx - 24, -80 - (walk === null ? 0 : Math.max(0, Math.sin(walk + off)) * 26), 48, 80, 16, '#e0808f', 7);
    ctx.beginPath(); ctx.moveTo(-170, -180); ctx.bezierCurveTo(-250, -230, -215, -130, -250 + Math.sin(f * .3) * 14, -170); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.stroke();
    ell(-20, -160 + bob, 175, 115, col, 8);
    ctx.save(); ctx.translate(135, -190 + bob + nod);
    for (const d of [-1, 1]) poly([[d * 40, -80], [d * 110, -135], [d * 105, -40]], '#e0808f', 7);
    ell(0, 0, 110, 100, col, 8);
    for (const d of [-1, 1]) { if (eat || angel || blink(f, 2)) { ctx.beginPath(); ctx.arc(d * 42, -22, 18, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 8); } else { ell(d * 42, -28, 13, 16, INK, 0); ell(d * 42 + 4, -33, 4, 4, '#fff', 0); } }
    ell(8, 26, 55, 40, '#e0808f', 7); ell(-10, 26, 8, 13, INK, 0); ell(28, 26, 8, 13, INK, 0);
    ctx.restore();
    if (angel) { ctx.beginPath(); ctx.ellipse(135, -335 + bob, 90, 24, 0, 0, TAU); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#ffd24a'; ctx.stroke(); for (const k of [0, 1, 2]) ell(-80 - k * 45, -260 - k * 25 + bob + Math.sin(f * .3) * 14, 60 - k * 10, 24, '#fff', 6, -.5); }
  }, 0, dir);
}
function potato(x, y, s, rot = 0) { at(x, y, s, () => { ell(0, 0, 46, 34, '#c9955a', 6); for (const [dx, dy] of [[-18, -8], [12, 6], [20, -14]]) ell(dx, dy, 4, 3, '#7a4a2c', 0); }, rot); }
function stone(x, y, s, seed = 0, rot = 0) { at(x, y, s, () => { poly([[-70, 10], [-52, -42], [4, -60], [58, -34], [72, 14], [30, 42], [-38, 40]], ['#9a97a8', '#b0adba', '#85829a'][seed % 3], 7); poly([[-30, -20], [8, -34]], null, 4, true); }, rot); }
function bowl(x, y, s, full = 1) {
  at(x, y, s, () => {
    if (full > 0) { ctx.beginPath(); ctx.ellipse(0, -62, 105, 66 * full, 0, Math.PI, TAU); ctx.closePath(); paint('#ffffff', 6); }
    ctx.beginPath(); ctx.moveTo(-130, -64); ctx.bezierCurveTo(-118, 40, 118, 40, 130, -64); ctx.closePath(); paint('#eef4ff', 8);
    limb([[-96, -28], [96, -28]], '#3b7fd4', 12);
  });
}
function jar(x, y, s, label, f, size = 52) {
  at(x, y, s, () => {
    ctx.beginPath(); ctx.moveTo(-80, -260); ctx.bezierCurveTo(-200, -220, -190, 0, -100, 0); ctx.lineTo(100, 0); ctx.bezierCurveTo(190, 0, 200, -220, 80, -260); ctx.closePath(); paint('#8a5233', 9);
    box(-96, -300, 192, 48, 16, '#a8663c', 8); box(-70, -330, 140, 34, 12, '#6d4226', 7);
    box(-135, -185, 270, 110, 10, '#e8484c', 7); words(label, 0, -129, size, '#fff0c9');
  });
}
function boat(x, y, s, { f = 0, sail = null, hull = '#a8663c', dir = 1 } = {}) {
  at(x, y, s, () => {
    if (sail) { limb([[0, -80], [0, -430]], '#6d4226', 18); ctx.beginPath(); ctx.moveTo(12, -415); ctx.quadraticCurveTo(210 + Math.sin(f * .1) * 18, -310, 12, -170); ctx.closePath(); paint(sail, 8); poly([[0, -430], [-95, -405], [0, -380]], sail, 7); }
    ctx.beginPath(); ctx.moveTo(-290, -120); ctx.quadraticCurveTo(-240, 40, -120, 55); ctx.lineTo(130, 55); ctx.quadraticCurveTo(260, 30, 320, -140); ctx.quadraticCurveTo(0, -60, -290, -120); ctx.closePath(); paint(hull, 9);
    poly([[-250, -45], [265, -52]], null, 6, true); poly([[-190, 10], [215, 6]], null, 6, true);
  }, Math.sin(f * .08 + x) * .02, dir);
}
function stake(x, base, h, rot = 0) {
  at(x, base, 1, () => { limb([[0, 0], [0, -h]], '#7a4a2c', 30); poly([[-24, -h + 8], [0, -h - 85], [24, -h + 8]], '#8a909c', 7); }, rot);
}
// Translucent river in front of whatever is already drawn.
function river(level, f, alpha = .78) {
  ctx.beginPath(); ctx.moveTo(-600, 2500);
  for (let x = -600; x <= 1700; x += 40) ctx.lineTo(x, level + Math.sin(x * .018 + f * .14) * 12);
  ctx.lineTo(1700, 2500); ctx.closePath();
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = '#3f93a6'; ctx.fill(); ctx.restore();
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 7;
  for (let i = 0; i < 16; i++) { const x = ((rnd(i) * 1800 + f * 4) % 1800) - 350, y = level + 40 + rnd(i + 4) * 380; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 70, y); ctx.stroke(); }
}
function flag(x, y, s, kind, f) {
  at(x, y, s, () => {
    limb([[0, 0], [0, -330]], '#8a909c', 14);
    ctx.save(); ctx.translate(8, -320); ctx.transform(1, Math.sin(f * .15) * .06, 0, 1, 0, 0);
    box(0, 0, 220, 140, 4, kind === 'us' ? '#fff' : '#2f4f9c', 7);
    if (kind === 'us') { for (let i = 0; i < 4; i++) { ctx.fillStyle = '#c23b3f'; ctx.fillRect(4, 6 + i * 36, 212, 18); } box(0, 0, 100, 74, 4, '#2f4f9c', 6); for (let i = 0; i < 6; i++) ell(20 + (i % 3) * 30, 22 + Math.floor(i / 3) * 30, 6, 6, '#fff', 0); }
    else { for (const [a, b] of [[[6, 6], [214, 134]], [[214, 6], [6, 134]]]) { limb([a, b], '#fff', 10); } limb([[110, 8], [110, 132]], '#c23b3f', 18); limb([[8, 70], [212, 70]], '#c23b3f', 18); }
    ctx.restore();
  });
}
