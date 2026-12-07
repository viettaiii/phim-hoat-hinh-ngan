// Drawing library: flat 2D shapes with plum outlines. Everything is a pure function of its arguments.
const W = 1080, H = 1920, INK = '#3b1f3f', TAU = Math.PI * 2;
let ctx = document.getElementById('c').getContext('2d');

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const prog = (f, a, b) => clamp((f - a) / (b - a));
const smooth = t => t * t * t * (t * (t * 6 - 15) + 10);
const easeOut = t => 1 - Math.pow(1 - t, 3);
const back = t => { const c = 2.2; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const rnd = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const blink = (f, seed) => ((f + seed * 37) % 83) < 4;

function paint(fill, lw = 7) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.lineJoin = ctx.lineCap = 'round'; ctx.stroke(); }
}
function ell(x, y, rx, ry, fill, lw, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); paint(fill, lw); }
function box(x, y, w, h, r, fill, lw) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); paint(fill, lw); }
function poly(pts, fill, lw, open) {
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
  if (!open) ctx.closePath(); paint(fill, lw);
}
// A limb: thick ink stroke with a thinner colour stroke on top.
function limb(pts, color, w) {
  for (const [c, lw] of [[INK, w + 13], [color, w]]) {
    ctx.beginPath(); ctx.moveTo(...pts[0]);
    if (pts.length === 3) ctx.quadraticCurveTo(...pts[1], ...pts[2]); else pts.slice(1).forEach(p => ctx.lineTo(...p));
    ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke();
  }
}
function at(x, y, s, fn, rot = 0, sx = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * sx, s); fn(); ctx.restore(); }
function shadow(x, y, rx) { ctx.fillStyle = 'rgba(60,30,50,.22)'; ctx.beginPath(); ctx.ellipse(x, y, rx, rx * .18, 0, 0, TAU); ctx.fill(); }

// ---------- scenery ----------
const SKIES = {
  day: ['#4fb4ee', '#bfe9f7', '#ffe9a8'],
  noon: ['#2f9be0', '#a6dcf5', '#fff3c4'],
  gold: ['#6a5aa8', '#f08a6b', '#ffd27a'],
};
function sky(kind, f) {
  const c = SKIES[kind], g = ctx.createLinearGradient(0, 0, 0, 1250);
  g.addColorStop(0, c[0]); g.addColorStop(.62, c[1]); g.addColorStop(1, c[2]);
  ctx.fillStyle = g; ctx.fillRect(-1500, -1500, 4100, 4900);
  const sy = kind === 'gold' ? 820 : 300;
  ell(850, sy, 150, 150, 'rgba(255,244,190,.35)', 0); ell(850, sy, 95, 95, '#fff1a6', 0);
  for (let i = 0; i < 6; i++) {
    const x = ((rnd(i) * 1900 + f * (.5 + rnd(i + 9))) % 2100) - 500, y = 130 + rnd(i + 3) * 480, s = .6 + rnd(i + 5) * .7;
    at(x, y, s, () => { ctx.fillStyle = kind === 'gold' ? '#ffc6a8' : '#ffffff';
      for (const [dx, dy, r] of [[-90, 10, 55], [-25, -22, 78], [55, -5, 66], [115, 18, 42], [10, 22, 70]]) ell(dx, dy, r, r * .72, ctx.fillStyle, 0); });
  }
}
function hills(hz, gold) {
  for (const [dx, r, h, col] of [[-250, 620, 190, '#c98a6a'], [620, 760, 240, '#b8745f'], [1450, 560, 170, '#c98a6a'], [180, 560, 105, '#8fae5a'], [1080, 640, 130, '#7d9e4f']]) {
    ctx.beginPath(); ctx.ellipse(dx, hz + 20, r, h, 0, Math.PI, TAU); paint(gold ? shade(col) : col, 6);
  }
}
function shade(hex) { const n = parseInt(hex.slice(1), 16); return `rgb(${(n >> 16) * .92},${((n >> 8) & 255) * .68},${(n & 255) * .85})`; }
function ground(hz, gold) {
  const g = ctx.createLinearGradient(0, hz, 0, 2100);
  g.addColorStop(0, gold ? '#d98e4e' : '#eab54a'); g.addColorStop(1, gold ? '#8d4f48' : '#c07c38');
  ctx.fillStyle = g; ctx.fillRect(-1500, hz, 4100, 2600);
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-1500, hz); ctx.lineTo(2600, hz); ctx.stroke();
}
// A field of wheat stalks. flat(x) -> 0..1 knocks stalks over.
function wheat(y0, y1, rows, f, { x0 = -300, x1 = 1380, gap = 34, s = 1, flat, gold } = {}) {
  for (let r = 0; r < rows; r++) {
    const y = lerp(y0, y1, rows < 2 ? 0 : r / (rows - 1)), sc = s * (.65 + .55 * (rows < 2 ? 1 : r / (rows - 1)));
    for (let i = 0, x = x0; x < x1; i++, x = x0 + i * gap * sc) {
      const k = r * 211 + i, fl = flat ? flat(x, y) : 0;
      const sway = Math.sin(f * .07 + x * .012 + r) * 10 + (rnd(k) - .5) * 24;
      const h = (110 + rnd(k + 1) * 55) * sc, a = fl * (rnd(k + 2) > .5 ? 1.45 : -1.45);
      const bx = x + (rnd(k + 3) - .5) * 20, tx = bx + Math.sin(a) * h + sway * sc * (1 - fl), ty = y - Math.cos(a) * h;
      ctx.strokeStyle = gold ? '#a8602f' : '#b98322'; ctx.lineWidth = 6 * sc; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(bx, y); ctx.quadraticCurveTo(bx, y - h * .5 * (1 - fl), tx, ty); ctx.stroke();
      ell(tx, ty, 9 * sc, 24 * sc, gold ? '#f0a844' : '#ffd34d', 3 * sc, a + sway * .012);
    }
  }
}
function dust(x, y, s, p, seed = 0) {
  if (p <= 0 || p >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - p) * .85;
  for (let i = 0; i < 6; i++) { const a = rnd(seed + i) * TAU; ell(x + Math.cos(a) * 90 * s * p, y - Math.abs(Math.sin(a)) * 70 * s * p, (30 + 30 * p) * s, (24 + 24 * p) * s, '#f3d8a4', 0); }
  ctx.restore();
}

// ---------- emu ----------
function feathers(cx, cy, rx, ry, seed) {
  ctx.beginPath();
  const n = 34;
  for (let i = 0; i <= n; i++) {
    const a = i / n * TAU, m = (i % 2 ? 1.0 : 1.11) + rnd(seed + i) * .04;
    const x = cx + Math.cos(a) * rx * m, y = cy + Math.sin(a) * ry * m + (Math.sin(a) > 0 ? (i % 2 ? 0 : 14) : 0);
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  paint('#7a5540', 7);
  ctx.strokeStyle = '#a57d5c'; ctx.lineWidth = 6;
  for (let i = 0; i < 22; i++) {
    const x = cx + (rnd(seed + i * 3) - .5) * rx * 1.5, y = cy + (rnd(seed + i * 3 + 1) - .6) * ry * 1.2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 22, y + 14, x - 38, y + 36); ctx.stroke();
  }
}
// Side view, feet at (0,0), facing +x. run = stride phase in radians (null = standing).
function emu(x, y, s, { run = null, f = 0, seed = 0, dir = 1, peck = 0, look = 0 } = {}) {
  at(x, y, s, () => {
    shadow(0, 0, 150);
    const bob = run === null ? Math.sin(f * .12 + seed) * 6 : -Math.abs(Math.sin(run)) * 26;
    for (const [off, col] of [[Math.PI, '#8d7a72'], [0, '#a8948a']]) {
      const a = run === null ? (off ? -.12 : .12) : Math.sin(run + off) * .85;
      const hip = [off ? -35 : 25, -285 + bob], lift = run === null ? 0 : Math.max(0, Math.cos(run + off)) * 80;
      const knee = [hip[0] + Math.sin(a) * 140 - 30, hip[1] + Math.cos(a) * 140 - lift * .3];
      const foot = [hip[0] + Math.sin(a) * 235, -8 - lift];
      limb([hip, knee, foot], col, 24); limb([foot, [foot[0] + 55, foot[1] + 6]], col, 15);
    }
    ctx.save(); ctx.translate(0, bob);
    feathers(-10, -345, 170, 112, seed + 2);
    const nod = run === null ? Math.sin(f * .09 + seed) * 10 : Math.sin(run * 2) * 14;
    const hx = 185 + peck * 150 + nod, hy = -640 + peck * 560 + look * -20;
    limb([[105, -385], [215 + peck * 130, -470 + peck * 90], [hx, hy]], '#6f7f93', 50);
    ell(hx + 14, hy - 6, 66, 52, '#6f7f93', 7);
    ell(hx - 6, hy - 46, 40, 22, '#4a3430', 5);
    poly([[hx + 62, hy - 18], [hx + 150, hy + 8], [hx + 64, hy + 24]], '#4a4352', 6);
    ell(hx + 28, hy - 14, 25, 27, '#ffffff', 5);
    if (blink(f, seed)) poly([[hx + 8, hy - 14], [hx + 50, hy - 14]], null, 7, true); else { ell(hx + 34, hy - 12, 13, 15, '#e8731f', 0); ell(hx + 37, hy - 12, 7, 9, INK, 0); }
    ctx.restore();
  }, 0, dir);
}
// Front view for close-ups. Feet below frame; origin at the chest.
function emuFront(x, y, s, { f = 0, tilt = 0, mood = 'flat', hat = false, medal = 0, bib = false, chew = 0, closed = false } = {}) {
  at(x, y, s, () => {
    const br = Math.sin(f * .11) * 8;
    feathers(0, 250 + br, 350, 300, 41);
    limb([[0, 80 + br], [-45 - tilt * 80, -170], [tilt * 120, -400]], '#6f7f93', 130);
    ctx.save(); ctx.translate(tilt * 130, -470 + br * .6); ctx.rotate(tilt);
    for (let i = -4; i <= 4; i++) limb([[i * 20, -140], [i * 32 + Math.sin(f * .1 + i) * 6, -215 - rnd(i + 7) * 30]], '#4a3430', 7);
    ell(0, 0, 185, 170, '#7d8da3', 9);
    for (const side of [-1, 1]) {
      const ex = side * 92;
      ell(ex, -35, 72, 76, '#ffffff', 8);
      if (closed || blink(f, 3)) { ctx.beginPath(); ctx.arc(ex, -48, 46, .15 * Math.PI, .85 * Math.PI); paint(null, 12); }
      else {
        ell(ex - side * 10, -28, 40, 44, '#e8731f', 0); ell(ex - side * 12, -28, 22, 26, INK, 0); ell(ex - side * 2, -42, 9, 9, '#fff', 0);
        if (mood === 'smug' || mood === 'flat') { ctx.beginPath(); ctx.ellipse(ex, -35, 74, 78, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.closePath(); paint('#6a7a90', 8); }
      }
      const by = mood === 'smug' ? -128 + side * 14 : -122;
      poly([[ex - 62, by + side * 6], [ex + 62, by - side * 6]], null, 13, true);
    }
    const open = chew ? Math.abs(Math.sin(chew)) * 34 : 0, sway = chew ? Math.sin(chew) * 20 : 0;
    poly([[-82 + sway * .4, 52 + open * .4], [0 + sway, 188 + open], [82 + sway * .4, 52 + open * .4]], '#3f394a', 9);
    poly([[-95, 40], [0, 20], [95, 40], [0, 140]], '#575064', 9);
    ell(-24, 62, 8, 11, INK, 0); ell(24, 62, 8, 11, INK, 0);
    if (mood === 'smug') { ctx.beginPath(); ctx.arc(95, 55, 34, .1 * Math.PI, .75 * Math.PI); paint(null, 9); }
    if (hat) slouchHat(0, -150, 1.45);
    ctx.restore();
    if (bib) {
      poly([[-150, 40], [150, 40], [190, 330], [0, 420], [-190, 330]], '#ffffff', 9);
      ctx.save(); ctx.clip();
      ctx.fillStyle = 'rgba(232,76,76,.55)';
      for (let i = -4; i < 5; i++) { ctx.fillRect(i * 96, 0, 46, 460); ctx.fillRect(-250, i * 96 + 200, 500, 46); }
      ctx.restore();
    }
    if (medal > 0) at(105, 230 + br, back(clamp(medal)) * 1.15, () => {
      poly([[-42, -100], [-8, -100], [18, -10], [-16, -10]], '#e8484c', 7); poly([[42, -100], [8, -100], [-18, -10], [16, -10]], '#3b7fd4', 7);
      ell(0, 30, 62, 62, '#ffcc33', 8); star(0, 30, 36, '#fff3a8');
    });
  });
}
function star(x, y, r, fill, lw = 5) {
  const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); }
  poly(p, fill, lw);
}

// ---------- people ----------
function slouchHat(x, y, s) {
  at(x, y, s, () => {
    ell(0, 0, 150, 32, '#a8894f', 7);
    ctx.beginPath(); ctx.moveTo(-90, -4); ctx.bezierCurveTo(-96, -110, 96, -110, 90, -4); ctx.closePath(); paint('#bd9c5c', 7);
    box(-90, -30, 180, 24, 6, '#6d5433', 5);
    poly([[-150, 4], [-118, -88], [-74, -8]], '#a8894f', 7);
    ell(-114, -34, 14, 14, '#ffd24a', 4);
  });
}
const SKIN = '#ffc9a0';
function face(expr, f, seed) {
  const shut = blink(f, seed);
  for (const side of [-1, 1]) {
    const ex = side * 46;
    if (expr === 'happy' || (expr === 'wink' && side === 1)) { ctx.beginPath(); ctx.arc(ex, -2, 22, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 9); }
    else if (expr === 'strain') poly([[ex - side * -22, -22], [ex - side * 12, -4], [ex - side * -22, 12]], null, 9, true);
    else if (shut) poly([[ex - 20, -5], [ex + 20, -5]], null, 9, true);
    else if (expr === 'shock') { ell(ex, -8, 30, 34, '#fff', 6); ell(ex, -8, 9, 10, INK, 0); }
    else { ell(ex, -6, 15, 19, INK, 0); ell(ex + 5, -13, 5, 5, '#fff', 0); }
    const slant = { smug: 10, wink: -6, sad: -16, shock: -4, strain: 14, flat: 0, happy: -6 }[expr] || 0;
    const by = expr === 'shock' ? -62 : -42;
    poly([[ex - 26, by - side * slant * .5 * -1], [ex + 26, by + side * slant * .5 * -1]], null, 10, true);
  }
  if (expr === 'shock') ell(0, 62, 28, 36, '#7a2c3a', 7);
  else if (expr === 'sad') { ctx.beginPath(); ctx.arc(0, 88, 36, 1.2 * Math.PI, 1.8 * Math.PI); paint(null, 9); }
  else if (expr === 'happy' || expr === 'wink') { ctx.beginPath(); ctx.moveTo(-46, 40); ctx.quadraticCurveTo(0, 112, 46, 40); ctx.closePath(); paint('#7a2c3a', 7); }
  else if (expr === 'strain') { box(-40, 44, 80, 32, 12, '#fff', 7); poly([[-38, 60], [38, 60]], null, 5, true); }
  else if (expr === 'smug') { ctx.beginPath(); ctx.moveTo(-36, 56); ctx.quadraticCurveTo(10, 76, 46, 38); paint(null, 9); }
  else poly([[-26, 58], [26, 58]], null, 9, true);
  ell(-86, 32, 22, 13, 'rgba(240,110,110,.5)', 0); ell(86, 32, 22, 13, 'rgba(240,110,110,.5)', 0);
}
// Bean-head person, feet at (0,0). arms: hang | thumb | up | point | hold | cross | cheek | flail
function person(x, y, s, { kind = 'soldier', expr = 'flat', arms = 'hang', walk = null, f = 0, seed = 0, tilt = 0, hat = true, noLegs = false } = {}) {
  at(x, y, s, () => {
    const [shirt, cloth] = { villager: ['#e0703f', '#4a3a5c'], officer: ['#7d95b5', '#566f92'], local: ['#a8663c', '#4a3a5c'] }[kind] || ['#f4efe2', '#f4efe2'];
    const bob = walk === null ? Math.sin(f * .13 + seed * 2) * 5 : -Math.abs(Math.sin(walk)) * 18;
    if (!noLegs) {
      shadow(0, 0, 130);
      for (const side of [-1, 1]) {
        const a = walk === null ? 0 : Math.sin(walk + (side > 0 ? Math.PI : 0)) * 48;
        const lift = walk === null ? 0 : Math.max(0, Math.cos(walk + (side > 0 ? Math.PI : 0))) * 34;
        limb([[side * 40, -130 + bob], [side * 48 + a, -26 - lift]], cloth, 46);
        ell(side * 52 + a + 10, -16 - lift, 40, 22, '#5a3b2c', 7);
      }
    }
    ctx.save(); ctx.translate(0, bob);
    box(-92, -300, 184, 190, 60, shirt, 8);
    if (kind === 'villager') { box(-92, -170, 184, 30, 8, '#ffd24a', 6); poly([[0, -296], [0, -176]], null, 6, true); for (const dy of [-258, -214]) ell(18, dy, 8, 8, '#fff0c9', 3); }
    else { box(-92, -176, 184, 28, 6, '#2f3f5c', 6); box(-16, -176, 32, 28, 6, '#ffd24a', 5); for (const dy of [-260, -218]) ell(0, dy, 10, 10, '#ffd24a', 4); }
    const w = Math.sin(f * .55 + seed), sw = walk === null ? 0 : Math.sin(walk) * 45;
    const P = {
      hang: [[[-130, -190], [-122, -130 ]], [[130, -190], [122, -130]]],
      thumb: [[[-130, -190], [-122, -130]], [[180, -200], [158, -318]]],
      up: [[[-180, -330], [-165, -440]], [[180, -330], [165, -440]]],
      point: [[[-130, -190], [-122, -130]], [[180, -270], [260, -300]]],
      hold: [[[-110, -160], [-30, -190]], [[150, -190], [170, -200]]],
      cross: [[[-100, -160], [50, -205]], [[100, -160], [-50, -215]]],
      cheek: [[[-190, -220], [-118, -355]], [[190, -220], [118, -355]]],
      flail: [[[-200, -300 + w * 90], [-215, -380 - w * 110]], [[200, -300 - w * 90], [215, -380 + w * 110]]],
    }[arms];
    P.forEach(([elbow, hand], i) => {
      const side = i ? 1 : -1, h = [hand[0] + (arms === 'hang' ? sw * side : 0), hand[1]];
      limb([[side * 74, -262], elbow, h], shirt, 38); ell(h[0], h[1], 27, 27, SKIN, 7);
      if (arms === 'thumb' && i) box(h[0] - 14, h[1] - 64, 28, 52, 14, SKIN, 7);
    });
    ctx.save(); ctx.translate(0, -420); ctx.rotate(tilt + Math.sin(f * .08 + seed) * .025);
    ell(-134, 5, 24, 30, SKIN, 7); ell(134, 5, 24, 30, SKIN, 7);
    ell(0, 0, 138, 134, SKIN, 8);
    face(expr, f, seed);
    if (kind === 'villager') { ctx.beginPath(); ctx.ellipse(0, -62, 130, 86, 0, Math.PI, TAU); ctx.closePath(); paint('#2f2430', 7); }
    else { moustache(); ell(0, -96, 150, 30, '#566f92', 7); box(-108, -178, 216, 78, 34, '#7d95b5', 7); box(-108, -122, 216, 24, 6, '#2f3f5c', 5); ell(0, -134, 20, 20, '#ffd24a', 5); }
    ctx.restore(); ctx.restore();
  });
}

function moustache() { for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 30); ctx.quadraticCurveTo(d * 45, 8, d * 82, 18); ctx.quadraticCurveTo(d * 48, 52, 0, 38); ctx.closePath(); paint('#7a4a2c', 5); } }
function pith(x, y, s) { at(x, y, s, () => { ell(0, 0, 168, 32, '#e9dfc6', 7); ctx.beginPath(); ctx.moveTo(-112, -4); ctx.bezierCurveTo(-112, -150, 112, -150, 112, -4); ctx.closePath(); paint('#f7efd9', 7); box(-110, -34, 220, 24, 6, '#8a5a34', 5); ell(0, -112, 15, 11, '#e9dfc6', 5); }); }
function nonLa(x, y, s) { at(x, y, s, () => { poly([[-215, 22], [0, -150], [215, 22], [0, 40]], '#f2d985', 8); for (const k of [.35, .68]) poly([[-215 * k, -150 + 172 * k], [0, -150 + 188 * k], [215 * k, -150 + 172 * k]], null, 4, true); }); }

// ---------- props ----------
// Cartoon tripod gun, feet of tripod at (0,0), barrel toward +x.
function gun(x, y, s, { dir = 1, rot = 0, shake = 0 } = {}) {
  at(x + shake, y, s, () => {
    for (const dx of [-90, 5, 95]) limb([[0, -110], [dx, -4]], '#5d6470', 17);
    ctx.save(); ctx.translate(0, -135); ctx.rotate(rot);
    box(-100, -36, 150, 72, 16, '#6c7482', 8); box(40, -27, 175, 54, 24, '#8a93a3', 8); box(205, -11, 55, 22, 5, '#4d535e', 7);
    ell(-35, -52, 62, 24, '#545b68', 7); box(-145, -22, 50, 44, 12, '#8a5a34', 7);
    for (const dx of [80, 120, 160]) poly([[dx, -26], [dx, 26]], null, 6, true);
    ctx.restore();
  }, 0, dir);
}
function crate(x, y, s, label) {
  at(x, y, s, () => {
    box(-130, -150, 260, 150, 12, '#c98b4a', 8);
    for (const dy of [-112, -40]) poly([[-124, dy], [124, dy]], null, 6, true);
    box(-95, -102, 190, 54, 8, '#f6e2b8', 6);
    ctx.fillStyle = INK; ctx.font = '900 44px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, -73);
  });
}
function bush(x, y, s) {
  at(x, y, s, () => {
    for (const [dx, dy, r] of [[-190, -60, 100], [-60, -130, 135], [100, -110, 125], [215, -50, 90], [0, -40, 150]]) ell(dx, dy, r, r * .85, '#5e8c43', 8);
    for (let i = 0; i < 26; i++) ell((rnd(i + 60) - .5) * 420, -40 - rnd(i + 90) * 170, 20, 11, '#7fae55', 4, rnd(i) * 3);
  });
}
function wheel(x, y, r, spin) {
  ell(x, y, r, r, '#3f3a46', 9); ell(x, y, r * .55, r * .55, '#c9ccd4', 7);
  for (let i = 0; i < 5; i++) { const a = spin + i * TAU / 5; limb([[x, y], [x + Math.cos(a) * r * .48, y + Math.sin(a) * r * .48]], '#8a909c', 5); }
}
