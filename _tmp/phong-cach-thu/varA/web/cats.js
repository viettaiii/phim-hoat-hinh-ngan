// Cats, parachutes and Borneo scenery. Same flat style as art.js.
const CATS = [['#a47b60', '#836856'], ['#7c8386', '#686e71'], ['#e2bb50', '#a39286'], ['#535759', '#43474a'], ['#deb237', '#816e61']];

// Sitting cat, front view, feet at (0,0).
function cat(x, y, s, { f = 0, seed = 0, col = 0, goggles = true, expr = 'smug', tilt = 0 } = {}) {
  at(x, y, s, () => {
    const [fur, dark] = CATS[col % CATS.length], br = Math.sin(f * .13 + seed) * 5;
    const w = Math.sin(f * .12 + seed) * 35;
    limb([[75, -55], [200, -60], [185 + w * .4, -190 + w]], fur, 40);
    ell(0, -135, 110, 135 + br * .5, fur, 8);
    ell(0, -112, 62, 92, '#f1ead8', 0);
    for (const d of [-1, 1]) { limb([[d * 45, -140], [d * 48, -26]], fur, 38); ell(d * 50, -18, 36, 24, '#f1ead8', 7); }
    ctx.save(); ctx.translate(0, -320 + br); ctx.rotate(tilt + Math.sin(f * .08 + seed) * .04);
    for (const d of [-1, 1]) { poly([[d * 40, -100], [d * 150, -185], [d * 142, -35]], fur, 8); poly([[d * 70, -100], [d * 130, -148], [d * 128, -65]], '#965140', 0); }
    ell(0, 0, 150, 125, fur, 8);
    for (const dx of [-34, 0, 34]) limb([[dx, -108], [dx * .8, -76]], dark, 12);
    for (const d of [-1, 1]) {
      const ex = d * 62;
      if (expr === 'happy' || blink(f, seed)) { ctx.beginPath(); ctx.arc(ex, -4, 27, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 10); }
      else {
        ell(ex, -8, 33, 36, expr === 'hunt' ? '#dbaa24' : '#7593a2', 7); ell(ex, -8, expr === 'shock' ? 20 : 9, 27, INK, 0); ell(ex + 9, -20, 7, 7, '#fff', 0);
        if (expr === 'smug' || expr === 'hunt') { ctx.beginPath(); ctx.moveTo(ex - 38, -52 + (d < 0 ? 0 : 24)); ctx.lineTo(ex + 38, -52 + (d < 0 ? 24 : 0)); ctx.lineWidth = 13; ctx.strokeStyle = INK; ctx.stroke(); }
      }
      for (const dy of [-8, 18]) poly([[d * 75, 42], [d * 205, 34 + dy + Math.sin(f * .2 + dy) * 4]], null, 5, true);
    }
    ell(0, 52, 56, 38, '#f1ead8', 0);
    poly([[-18, 30], [18, 30], [0, 50]], '#965140', 6);
    ctx.beginPath(); ctx.moveTo(-34, 66); ctx.quadraticCurveTo(-14, 86, 0, 54); ctx.quadraticCurveTo(14, 86, 34, 66); paint(null, 7);
    if (goggles) {
      ctx.beginPath(); ctx.ellipse(0, -22, 143, 100, 0, Math.PI * 1.03, Math.PI * 1.97); ctx.closePath(); paint('#6a5a4f', 7);
      box(-140, -82, 280, 20, 8, '#544a44', 5);
      for (const d of [-1, 1]) { ell(d * 55, -76, 44, 34, '#dbaa24', 7); ell(d * 55, -76, 30, 22, '#91aebd', 4); ell(d * 55 + 10, -84, 7, 7, '#fff', 0); }
    }
    ctx.restore();
  });
}
// Parachute whose harness point is (0,0).
function chute(x, y, s, col, f, seed = 0) {
  at(x, y, s, () => {
    const cols = ['#965140', '#e2bb50', '#5d7d8d', '#dbaa24', '#6e8590'];
    for (const dx of [-290, -97, 97, 290]) poly([[0, 0], [dx, -430]], null, 6, true);
    ctx.beginPath(); ctx.moveTo(-310, -430); ctx.bezierCurveTo(-300, -840, 300, -840, 310, -430);
    for (let i = 2; i >= -2; i--) ctx.quadraticCurveTo(i * 124 + 62, -500, i * 124 - 62 + (i === -2 ? 0 : 0), -430);
    ctx.closePath(); paint(cols[col % 5], 9);
    ctx.save(); ctx.clip();
    for (const dx of [-186, 62]) { ctx.fillStyle = 'rgba(241,234,216,.45)'; ctx.beginPath(); ctx.moveTo(dx, -420); ctx.quadraticCurveTo(dx * .8, -700, dx * .2 + 20, -760); ctx.quadraticCurveTo(dx * .8 + 110, -690, dx + 124, -420); ctx.fill(); }
    ctx.restore();
  }, Math.sin(f * .07 + seed) * .07);
}
// A cat in a basket under a parachute; (x,y) is the bottom of the basket.
function dropCat(x, y, s, { f = 0, seed = 0, col = 0, chuteCol = 0, expr = 'smug', open = 1, goggles = true } = {}) {
  at(x, y, s, () => {
    const sw = Math.sin(f * .07 + seed) * .08;
    ctx.rotate(sw);
    if (open > 0) at(0, -90, back(clamp(open)), () => chute(0, 0, 1, chuteCol, f, seed));
    cat(0, -20, .78, { f, seed, col, expr, goggles });
    poly([[-150, -125], [150, -125], [115, 10], [-115, 10]], '#9a7b67', 8);
    for (const dy of [-80, -35]) poly([[-136 + (dy + 125) * .26, dy], [136 - (dy + 125) * .26, dy]], null, 5, true);
    for (let i = -3; i <= 3; i++) poly([[i * 40, -122], [i * 31, 8]], null, 4, true);
    box(-165, -142, 330, 30, 12, '#7f6b5d', 7);
    for (const d of [-1, 1]) ell(d * 55, -132, 34, 24, '#f1ead8', 7);
  });
}
function palm(x, base, s, f, seed) {
  at(x, base, s, () => {
    const sw = Math.sin(f * .05 + seed) * 18;
    limb([[0, 0], [-30, -230], [sw, -420]], '#726156', 36);
    for (const [dx, dy] of [[-190, 40], [-150, -80], [0, -135], [150, -80], [190, 40]]) {
      ctx.beginPath(); ctx.moveTo(sw, -420); ctx.quadraticCurveTo(sw + dx * .5, -480 + dy * .6, sw + dx, -420 + dy); ctx.quadraticCurveTo(sw + dx * .5, -420 + dy * .3, sw, -420);
      paint('#5f6d74', 7);
    }
    ell(sw - 18, -405, 24, 24, '#6a5a4f', 5); ell(sw + 22, -400, 24, 24, '#6a5a4f', 5);
  });
}
// Rolling rainforest canopy sitting on y = base.
function canopy(base, col, f, seed, r = 120) {
  for (let i = 0; i < 13; i++) {
    const x = -250 + i * 135 + (rnd(seed + i) - .5) * 60, rr = r * (.75 + rnd(seed + i + 5) * .55);
    ell(x, base - rr * .45 + Math.sin(f * .04 + i) * 4, rr, rr * .9, col, 7);
  }
  ctx.fillStyle = col; ctx.fillRect(-600, base - 30, 2300, 140);
}
function longhouse(x, base, s) {
  at(x, base, s, () => {
    for (const dx of [-190, -65, 65, 190]) limb([[dx, -110], [dx, 0]], '#625349', 24);
    box(-230, -290, 460, 185, 8, '#8b7262', 8);
    for (let i = -4; i <= 4; i++) poly([[i * 50, -286], [i * 50, -108]], null, 4, true);
    for (const dx of [-140, 90]) box(dx, -245, 66, 76, 8, '#434a4d', 6);
    box(-30, -235, 74, 130, 8, '#5c4d43', 6);
    poly([[-285, -275], [-130, -445], [130, -445], [285, -275]], '#dbaa24', 8);
    for (let i = -5; i <= 5; i++) poly([[i * 24, -440], [i * 50, -282]], null, 4, true);
    box(-260, -125, 520, 26, 8, '#786558', 6);
  });
}
function plane(x, y, s, f) {
  at(x, y, s, () => {
    poly([[-300, -20], [-390, -150], [-300, -150], [-200, -40]], '#74838b', 8);
    ctx.beginPath(); ctx.moveTo(-320, -50); ctx.lineTo(220, -80); ctx.quadraticCurveTo(360, -60, 340, 20); ctx.quadraticCurveTo(300, 80, 160, 80); ctx.lineTo(-260, 40); ctx.closePath(); paint('#85959d', 9);
    box(200, -60, 90, 50, 20, '#91aebd', 7);
    for (const dx of [-160, -70, 20]) ell(dx, -15, 24, 24, '#91aebd', 6);
    box(70, -35, 74, 96, 10, '#455055', 7);
    poly([[-60, 20], [60, 20], [-110, 150], [-190, 140]], '#74838b', 8);
    ell(358, -5, 18, 24, '#54585a', 6);
    ell(372, -5, 12, 120 * Math.abs(Math.sin(f * 1.3)) + 20, 'rgba(241,234,216,.6)', 4);
  });
}
function partyHat(x, y, s, col, rot = 0) {
  at(x, y, s, () => { poly([[-45, 0], [0, -120], [45, 0]], col, 7); ell(0, -122, 18, 18, '#e2bb50', 5); poly([[-28, -44], [20, -64]], null, 6, true); }, rot);
}
function bubble(x, y, s, text, size = 70) {
  at(x, y, s, () => {
    ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(text).width + 70;
    poly([[-25, 40], [-5, 110], [35, 40]], '#fff', 7);
    box(-w / 2, -size * .85, w, size * 1.7, 40, '#fff', 7);
    words(text, 0, 4, size);
  });
}
