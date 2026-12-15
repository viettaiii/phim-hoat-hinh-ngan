const LT = @@LINES@@;
const gr = (y0, y1, stops) => { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; };
const glow = (x, y, r, col) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
const rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
const line = (pts, c, w) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
const PP = (k, d = 0, n = 10) => { const t = clamp((k - d) / n); return t <= 0 ? 0 : back(t); };

// ---------- characters ----------
function eyeX(x, y, r, lx = 0, shut = false) { if (shut) return line([[x - r, y], [x, y + 8], [x + r, y]], '#f4ecd8', 7); ell(x, y, r, r * 1.15, '#fff', 6); ell(x + lx, y + 3, r * .46, r * .56, INK, 0); ell(x + lx + 5, y - 4, r * .15, r * .15, '#fff', 0); }
function mun(x, y, s, f, { mouth = 0, mood = 'flat', arm = 'none', flip = 1 } = {}) {
  at(x, y, s, () => {
    ell(0, 8, 180, 26, 'rgba(0,0,0,.3)', 0);
    limb([[120, -80], [215 + Math.sin(f * .07) * 25, -130], [190 + Math.sin(f * .07) * 40, -250]], '#2b2733', 30);
    for (const d of [-1, 1]) ell(d * 70, -12, 55, 26, '#2b2733', 8);
    poly([[-145, -20], [-95, -300], [95, -300], [145, -20]], '#c99a5b', 10); limb([[0, -290], [0, -30]], '#8a6436', 7);
    box(-108, -160, 216, 30, 8, '#7a552c', 8); ell(0, -145, 16, 14, '#ffd24a', 5);
    poly([[-60, -300], [0, -215], [60, -300]], '#f4ecd8', 7);
    const bob = Math.sin(f * .09) * 3 + mouth * 4;
    at(0, -400 - bob, 1, () => {
      for (const d of [-1, 1]) { poly([[d * 55, -100], [d * 142, -172], [d * 140, -35]], '#2b2733', 10); poly([[d * 85, -95], [d * 125, -135], [d * 122, -70]], '#8d5a78', 0); }
      ell(0, 0, 150, 128, '#2b2733', 10);
      const sh = mood === 'shut' || (f % 110) < 4;
      for (const d of [-1, 1]) eyeX(d * 58, -8, 33, mood === 'side' ? 10 : 3, sh);
      if (mood === 'smug') for (const d of [-1, 1]) box(d * 58 - 40, -52, 80, 34, 6, '#2b2733', 0);
      if (mood === 'stern') for (const d of [-1, 1]) line([[d * 100, -70], [d * 24, -40]], '#f4ecd8', 10);
      if (mood === 'sad') for (const d of [-1, 1]) line([[d * 100, -42], [d * 24, -68]], '#f4ecd8', 10);
      poly([[-16, 34], [16, 34], [0, 50]], '#f4a6b8', 5);
      if (mouth > .15) ell(0, 78, 24, 6 + mouth * 24, '#7a2c3c', 6); else line([[-30, 74], [-12, 66], [0, 56], [12, 66], [30, 74]], '#f4ecd8', 6);
      for (const d of [-1, 1]) { line([[d * 76, 36], [d * 195, 24]], '#f4ecd8', 4); line([[d * 76, 56], [d * 190, 72]], '#f4ecd8', 4); }
      ctx.beginPath(); ctx.ellipse(0, -102, 148, 66, 0, Math.PI, 0); ctx.closePath(); paint('#8a5a34', 10); box(-176, -112, 352, 34, 17, '#6e4526', 9); box(-148, -134, 296, 22, 6, '#e8484c', 0);
    });
    if (arm === 'glass') { limb([[80 * flip, -260], [185 * flip, -250]], '#c99a5b', 40); ctx.beginPath(); ctx.arc(250 * flip, -285, 62, 0, TAU); ctx.fillStyle = 'rgba(180,230,255,.5)'; ctx.fill(); ctx.lineWidth = 18; ctx.strokeStyle = '#3a2f2a'; ctx.stroke(); limb([[208 * flip, -240], [180 * flip, -215]], '#3a2f2a', 22); ell(190 * flip, -245, 28, 28, '#2b2733', 8); }
    else if (arm === 'point') { limb([[80 * flip, -260], [200 * flip, -300], [285 * flip, -340 + Math.sin(f * .12) * 8]], '#c99a5b', 40); ell(295 * flip, -346, 30, 30, '#2b2733', 8); }
    else if (arm === 'think') { limb([[80, -250], [150, -215], [55, -295]], '#c99a5b', 40); ell(50, -302, 30, 30, '#2b2733', 8); }
    else for (const d of [-1, 1]) { limb([[d * 92, -262], [d * 140, -180], [d * 128, -120]], '#c99a5b', 40); ell(d * 128, -112, 28, 28, '#2b2733', 8); }
  });
}
function vet(x, y, s, f, { mouth = 0, mood = 'happy', flap = false, flip = -1 } = {}) {
  at(x, y, s, () => {
    ell(0, 10, 130, 20, 'rgba(0,0,0,.3)', 0);
    poly([[-30, -60], [-140, 60], [-60, 40]], '#2f8f9c', 9); poly([[0, -60], [-60, 80], [30, 20]], '#e8a33c', 9);
    for (const d of [-1, 1]) { limb([[d * 34, -70], [d * 38, -4]], '#f0a030', 18); limb([[d * 14, 0], [d * 62, 0]], '#f0a030', 14); }
    const up = flap ? Math.sin(f * .8) * 70 : mouth * 16;
    ell(0, -170, 108, 135, '#4caf6a', 10); ell(14, -140, 66, 88, '#ffe38a', 0);
    at(0, -320 - mouth * 6, 1, () => {
      ell(0, 0, 112, 104, '#4caf6a', 10);
      for (let i = 0; i < 3; i++) limb([[-30 + i * 28, -96], [-52 + i * 36 + Math.sin(f * .1 + i) * 8, -170 + i * 8]], ['#e8484c', '#ffd24a', '#e8484c'][i], 26);
      const sh = (f % 90) < 4, ex = flip * 30;
      for (const d of [-1, 1]) { ell(ex + d * 42, -14, 34, 40, '#fff', 7); if (sh) line([[ex + d * 42 - 24, -14], [ex + d * 42 + 24, -14]], INK, 8); else { ell(ex + d * 42 + flip * 6, -10, mood === 'shock' ? 8 : 16, mood === 'shock' ? 10 : 20, INK, 0); ell(ex + d * 42 + flip * 6 + 5, -18, 5, 5, '#fff', 0); } }
      if (mood === 'sad') for (const d of [-1, 1]) line([[ex + d * 78, -48], [ex + d * 14, -72]], INK, 9);
      at(ex + flip * 6, 34, 1, () => { poly([[-44, -10], [44, -10], [10 * flip, 52 - mouth * 6]], '#ffb03a', 9); if (mouth > .15) poly([[-30, 24 + mouth * 14], [30, 24 + mouth * 14], [0, 44 + mouth * 40]], '#f08a20', 8); });
      for (const d of [-1, 1]) ell(ex + d * 76, 30, 16, 10, 'rgba(232,72,76,.55)', 0);
    });
    for (const d of [-1, 1]) at(d * 92, -215, 1, () => ell(d * 26, 46, 40, 92, '#2f8f9c', 9, d * -.3), d * (-up * .015));
  });
}
function human(x, y, s, o = {}) {
  const { coat = '#3b5f8a', skin = '#f2c49b', hair = '#4a3226', dress = false, cap = null, beard = false, mood = 'flat', arm = 'down', f = 0 } = o;
  at(x, y, s, () => {
    ell(0, 6, 95, 14, 'rgba(0,0,0,.28)', 0);
    if (!dress) for (const d of [-1, 1]) limb([[d * 32, -100], [d * 38, -6]], '#3a3040', 34);
    if (dress) poly([[-110, -4], [-52, -250], [52, -250], [110, -4]], coat, 9); else box(-72, -260, 144, 180, 40, coat, 9);
    if (arm === 'down') for (const d of [-1, 1]) limb([[d * 62, -225], [d * 96, -120]], coat, 28);
    else if (arm === 'up') for (const d of [-1, 1]) limb([[d * 62, -225], [d * 120, -300 + Math.sin(f * .4 + d) * 14]], coat, 28);
    else { limb([[-62, -225], [-96, -120]], coat, 28); limb([[62, -225], [130, -250]], coat, 28); }
    ell(0, -330, 74, 76, skin, 9);
    for (const d of [-1, 1]) ell(d * 26, -332, 9, mood === 'shock' ? 15 : 11, INK, 0);
    if (mood === 'shock') ell(0, -292, 13, 17, '#7a2c3c', 6); else if (mood === 'happy') line([[-22, -300], [0, -288], [22, -300]], INK, 7); else line([[-18, -294], [18, -294]], INK, 7);
    if (beard) { ctx.beginPath(); ctx.ellipse(0, -302, 62, 52, 0, .12, Math.PI - .12); ctx.closePath(); paint(hair, 7); }
    ctx.beginPath(); ctx.ellipse(0, -352, 76, 60, 0, Math.PI, 0); ctx.closePath(); paint(hair, 8);
    if (dress) ell(0, -415, 36, 28, hair, 8);
    if (cap) { box(-70, -422, 140, 48, 18, cap, 8); box(-88, -388, 176, 16, 8, INK, 0); }
  });
}
// ---------- ship and sea ----------
function ship(x, y, s, f, { sails = 'full', rock = 1, name = true, dark = false } = {}) {
  at(x, y + Math.sin(f * .06) * 8 * rock, s, () => {
    const C = dark ? '#1c1a2a' : '#6b4330', SL = dark ? '#3a3850' : '#f1e8d2';
    for (const [mx, h] of [[-110, 430], [130, 390]]) {
      line([[mx, 0], [mx, -h]], dark ? '#14121f' : '#4a2e20', 16);
      for (let i = 0; i < 3; i++) {
        const yy = -h + 40 + i * 110, w = 90 + i * 24; line([[mx - w - 12, yy], [mx + w + 12, yy]], dark ? '#14121f' : '#4a2e20', 9);
        if (sails === 'none' || (sails === 'part' && (i === 0 || (mx > 0 && i === 1)))) { box(mx - w, yy - 4, w * 2, 20, 10, SL, 6); continue; }
        const b = Math.sin(f * .08 + i + mx) * 8;
        if (sails === 'part' && i === 2 && mx < 0) poly([[mx - w, yy], [mx + w, yy], [mx + w - 40, yy + 60 + b], [mx + 20, yy + 30], [mx - 30, yy + 95], [mx - w + 20, yy + 55]], SL, 7);
        else poly([[mx - w, yy], [mx + w, yy], [mx + w - 6 + b, yy + 88], [mx, yy + 100 + b], [mx - w + 6 + b, yy + 88]], SL, 7);
      }
    }
    line([[130, -390], [330, -40]], INK, 4); line([[-110, -430], [130, -390]], INK, 4); line([[-110, -430], [-290, -30]], INK, 4);
    line([[260, -20], [360, -70]], '#4a2e20', 14);
    poly([[-300, -55], [300, -30], [230, 80], [-250, 80]], C, 10); line([[-290, -20], [285, 0]], '#c99a5b', 12);
    for (let i = 0; i < 5; i++) ell(-190 + i * 90, 26, 13, 13, '#2b2733', 5);
    if (name) words('MARY CELESTE', 0, 58, 30, '#ffe9b0');
  });
}
function yawl(x, y, s, f, people = 0) {
  at(x, y + Math.sin(f * .11) * 10, s, () => {
    for (let i = 0; i < people; i++) { const px = -105 + i * 52; ell(px, -52 - (i % 2) * 12, 24, 26, '#f2c49b', 6); box(px - 24, -30, 48, 50, 16, ['#3b5f8a', '#8a3b4a', '#4c7a52'][i % 3], 6); }
    poly([[-170, -10], [170, -10], [120, 55], [-130, 55]], '#8a5a3c', 9); line([[-150, 12], [150, 12]], '#c99a5b', 8);
  });
}
function waves(y0, f, col, amp = 14, rows = 6) {
  for (let r = 0; r < rows; r++) {
    const y = y0 + r * 76; ctx.beginPath(); ctx.moveTo(-200, 1200);
    for (let x = -200; x <= 2120; x += 40) ctx.lineTo(x, y + Math.sin(x * .012 + f * .07 * (r % 2 ? 1 : -1) + r * 2) * amp);
    ctx.lineTo(2120, 1200); ctx.closePath(); ctx.fillStyle = col[r % col.length]; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 5; ctx.stroke();
  }
}
const SKY = { day: ['#7cc3ee', '#c9ecfb', '#fdf1d2'], dusk: ['#3d3a6b', '#c86b7a', '#ffc27a'], night: ['#0c1330', '#1d3159', '#43628a'], storm: ['#23262f', '#444b57', '#6d7680'], dawn: ['#56618f', '#d99a9a', '#ffe0ae'] };
const SEA = { day: ['#3f86b8', '#35749f'], dusk: ['#5a4d78', '#463c66'], night: ['#173053', '#122744'], storm: ['#2d3b48', '#25313c'], dawn: ['#56749a', '#476487'] };
function sea(f, t = 'day', hz = 640, amp = 14) {
  rect(-200, -200, 2320, hz + 240, gr(0, hz, SKY[t]));
  if (t === 'night') { for (let i = 0; i < 70; i++) ell(rnd(i) * 1920, rnd(i + 40) * (hz - 150), 2 + rnd(i + 3) * 3, 2 + rnd(i + 3) * 3, '#dfe8ff', 0); ell(1600, 170, 76, 76, '#fff1c1', 0); glow(1600, 170, 280, 'rgba(255,241,193,.35)'); }
  else if (t !== 'storm') { const sy = t === 'day' ? 190 : hz - 90; ell(1500, sy, 90, 90, '#fff2a8', 0); glow(1500, sy, 360, 'rgba(255,230,150,.45)'); }
  for (let i = 0; i < 5; i++) { const x = ((rnd(i + 9) * 2400 + f * (.4 + rnd(i) * .6)) % 2400) - 240, y = 100 + rnd(i + 17) * 250, c = t === 'storm' ? '#353b46' : t === 'night' ? 'rgba(150,170,210,.18)' : 'rgba(255,255,255,.75)'; for (const [dx, dy, r] of [[0, 0, 70], [70, -30, 80], [150, 0, 65], [70, 14, 90]]) ell(x + dx, y + dy, r, r * .55, c, 0); }
  waves(hz, f, SEA[t], amp);
}
function rain(f, n = 140, a = .4) { ctx.strokeStyle = `rgba(200,220,255,${a})`; ctx.lineWidth = 3; for (let i = 0; i < n; i++) { const x = (rnd(i + 11) * 2200 - f * 6 % 2200 + 2200) % 2200 - 100, y = (rnd(i + 31) * 1200 + f * 34) % 1200 - 60; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 50); ctx.stroke(); } }
// ---------- places ----------
function officeX(f, board) {
  rect(-200, -200, 2320, 1500, gr(0, 900, ['#2c2440', '#4a3654', '#6b4a52']));
  for (let i = 0; i < 24; i++) rect(i * 90 - 100, -200, 8, 1050, 'rgba(255,220,180,.05)');
  box(90, 110, 420, 460, 14, '#1d3159', 14); ell(410, 200, 44, 44, '#fff1c1', 0); for (let i = 0; i < 16; i++) { const y = (rnd(i) * 420 + f * 14) % 420; line([[120 + rnd(i + 5) * 350, 130 + y], [112 + rnd(i + 5) * 350, 160 + y]], 'rgba(200,220,255,.5)', 3); }
  line([[300, 110], [300, 570]], '#6e4526', 14); line([[90, 340], [510, 340]], '#6e4526', 14); box(70, 560, 460, 34, 10, '#6e4526', 9);
  box(1440, 120, 420, 700, 10, '#5a3a2c', 11); for (let r = 0; r < 4; r++) { let x = 1465; for (let i = 0; x < 1820; i++) { const w = 26 + rnd(r * 20 + i) * 30, h = 90 + rnd(r * 7 + i) * 50; box(x, 270 + r * 165 - h, w, h, 4, ['#b9403f', '#3f6b7a', '#c99a5b', '#4c7a52', '#7d6bb0'][(i + r) % 5], 5); x += w + 6; } line([[1450, 274 + r * 165], [1850, 274 + r * 165]], '#3a2418', 14); }
  box(600, 130, 760, 450, 14, '#b98a54', 13); box(624, 154, 712, 402, 8, '#d6b07a', 0);
  if (board) board(); else { [[650, 190, -.05], [880, 180, .04], [1120, 200, -.03], [700, 380, .05], [960, 390, -.04], [1160, 385, .05]].forEach(([x, y, r], i) => at(x + 80, y + 60, 1, () => { box(-80, -60, 160, 125, 6, '#fff6e6', 6); words('?', 0, 14, 60, INK); ell(0, -52, 11, 11, '#e8484c', 4); }, r)); line([[730, 205], [960, 195], [780, 395], [1240, 400], [960, 195]], '#e8484c', 4); }
  glow(960, 330, 720, 'rgba(255,200,110,.22)');
  line([[960, -200], [960, 40]], '#22182a', 8); poly([[880, 100], [920, 36], [1000, 36], [1040, 100]], '#e8a33c', 9); ell(960, 104, 28, 16, '#fff6c0', 0);
  rect(-200, 820, 2320, 500, '#6b4a33'); line([[-200, 822], [2120, 822]], INK, 9); for (let i = -3; i < 16; i++) line([[i * 170, 826], [960 + (i * 170 - 960) * 1.6, 1200]], '#4a3222', 6);
  ell(960, 960, 620, 90, 'rgba(160,60,70,.35)', 0);
}
function harbor(f, t = 'day') {
  sea(f, t, 560, 8);
  for (let i = 0; i < 12; i++) { const x = i * 165 - 40, h = 90 + rnd(i + 2) * 150; box(x, 560 - h, 150, h, 4, ['#a86a5a', '#7d8aa0', '#b98a54', '#8a6a8a'][i % 4], 7); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (60 + r * 48 < h) box(x + 22 + c * 40, 578 - h + r * 48, 22, 26, 3, '#ffe9b0', 4); }
  rect(-200, 556, 2320, 20, '#4a3426');
}
function dock(f) { box(-100, 860, 2120, 300, 0, '#7a543a', 9); for (let i = 0; i < 14; i++) line([[i * 160, 868], [i * 160 - 50, 1100]], '#553a28', 7); for (const x of [120, 700, 1800]) { box(x - 24, 800, 48, 80, 10, '#553a28', 8); } }
function deck(f, t = 'day') {
  sea(f, t, 480, 18);
  line([[-200, 560], [2120, 560]], '#6e4526', 30); for (let i = 0; i < 20; i++) line([[i * 110, 570], [i * 110, 720]], '#8a5a3c', 22);
  for (const x of [330, 1590]) { line([[x, -200], [x, 760]], '#5a3a2c', 48); line([[x - 280, 110], [x + 280, 110]], '#5a3a2c', 24); poly([[x - 260, 124], [x + 260, 124], [x + 200, 320 + Math.sin(f * .07) * 16], [x + 60, 250], [x - 40, 340], [x - 230, 290]], '#e9dfc6', 8); line([[x, -100], [x - 330, 600]], '#3a2f2a', 6); line([[x, -100], [x + 330, 600]], '#3a2f2a', 6); }
  box(-200, 720, 2320, 500, 0, '#b58a68', 9); for (let i = 0; i < 7; i++) line([[-200, 760 + i * i * 9 + i * 30], [2120, 760 + i * i * 9 + i * 30]], '#8a6448', 6);
}
function barrel(x, y, s, col = '#a86a3c', label = '') { at(x, y, s, () => { ell(0, 118, 100, 18, 'rgba(0,0,0,.3)', 0); ctx.beginPath(); ctx.moveTo(-72, -110); ctx.quadraticCurveTo(-118, 0, -72, 110); ctx.lineTo(72, 110); ctx.quadraticCurveTo(118, 0, 72, -110); ctx.closePath(); paint(col, 9); for (const d of [-60, 60]) line([[-90, d], [90, d]], '#4a4450', 16); ell(0, -108, 72, 18, '#c98a54', 7); if (label) words(label, 0, 4, 44, '#fff6e6', 10); }); }
function hold(f, water = 0) {
  rect(-200, -200, 2320, 1500, gr(0, 1080, ['#2a1c18', '#4a3022', '#33221a']));
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(960, 250, 260 + i * 130, 500 + i * 70, 0, -.2, Math.PI + .2); ctx.strokeStyle = 'rgba(20,10,8,.35)'; ctx.lineWidth = 14; ctx.stroke(); }
  for (let i = 0; i < 9; i++) barrel(130 + i * 220, 470 - (i % 2) * 20, .85, '#7a4c2c'); for (let i = 0; i < 8; i++) barrel(240 + i * 220, 690, 1.0, '#8f5a32');
  line([[-200, 150], [2120, 150]], '#22140e', 60); box(800, -40, 320, 180, 6, '#8fb8d8', 12); glow(960, 130, 520, 'rgba(180,220,255,.22)');
  rect(-200, 850, 2320, 400, '#5a3c2a');
  if (water) { waves(1000 - water * 190, f, ['rgba(70,130,170,.78)', 'rgba(50,100,140,.8)'], 10, 3); }
}
function cabin(f) {
  rect(-200, -200, 2320, 1500, '#8a5f44'); for (let i = 0; i < 22; i++) line([[i * 95, -200], [i * 95, 830]], '#6e4a34', 6);
  for (const x of [330, 1590]) { ell(x, 300, 130, 130, '#c99a5b', 10); ctx.save(); ctx.beginPath(); ctx.arc(x, 300, 100, 0, TAU); ctx.clip(); rect(x - 110, 190, 220, 120, '#a8dcf4'); rect(x - 110, 310 + Math.sin(f * .07) * 14, 220, 120, '#3f86b8'); ctx.restore(); ctx.beginPath(); ctx.arc(x, 300, 100, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); }
  rect(-200, 830, 2320, 500, '#5a3c2a'); line([[-200, 830], [2120, 830]], INK, 9); glow(960, 260, 700, 'rgba(255,210,140,.25)');
}
function court(f) {
  rect(-200, -200, 2320, 1500, gr(0, 900, ['#d9c3a0', '#c0a078']));
  for (const x of [130, 480, 1440, 1790]) { box(x - 55, -100, 110, 900, 8, '#f0e2c4', 9); box(x - 80, 790, 160, 60, 8, '#d9c3a0', 8); }
  box(660, 130, 600, 300, 14, '#7a2c2c', 11); words('TÒA ÁN GIBRALTAR', 960, 200, 46, '#ffe9b0', 9);
  rect(-200, 840, 2320, 400, '#8a5a3c'); line([[-200, 840], [2120, 840]], INK, 9);
}
function paperBG(f) { rect(-200, -200, 2320, 1500, gr(0, 1080, ['#7a5638', '#5a3c28'])); for (let i = 0; i < 9; i++) line([[-200, i * 140], [2120, i * 140 + 30]], '#4a301f', 5); glow(960, 460, 900, 'rgba(255,215,140,.3)'); }
// Atlantic map: New York left, Azores centre-right, Gibraltar right.
const NY = [250, 420], AZ = [1150, 470], FOUND = [1420, 440], GIB = [1660, 520];
function atlas(f) {
  rect(-200, -200, 2320, 1500, '#e6cf9c'); box(60, 50, 1800, 900, 16, '#8cc4d8', 12);
  poly([[60, 50], [360, 50], [300, 250], [330, 380], [230, 470], [250, 620], [60, 700]], '#c9b070', 9);
  poly([[1860, 120], [1660, 160], [1600, 330], [1680, 430], [1740, 500], [1860, 480]], '#c9b070', 9);
  poly([[1860, 540], [1700, 560], [1620, 680], [1700, 950], [1860, 950]], '#c9b070', 9);
  for (const [x, y] of [[1080, 440], [1120, 490], [1160, 465], [1205, 500]]) ell(x, y, 20, 13, '#7fa85a', 6);
  for (let i = 0; i < 24; i++) { const x = 400 + rnd(i) * 1100, y = 130 + rnd(i + 30) * 750; line([[x, y], [x + 26, y - 8], [x + 52, y]], 'rgba(255,255,255,.6)', 4); }
  words('ĐẠI TÂY DƯƠNG', 700, 760, 50, '#fff6e6', 10);
}
function dashed(a, b, t, col = '#e8484c', bend = -120) { ctx.save(); ctx.setLineDash([24, 18]); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40 * t, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * bend; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(t * Math.PI) * bend]; }
function pin(x, y, label, k = 99, dy = -70) { const s = PP(k); if (!s) return; at(x, y, s, () => { ell(0, 0, 18, 18, '#e8484c', 7); words(label, 0, dy, 46, '#fff6e6', 11); }); }
// ---------- overlays ----------
function tag(x, y, text, k, { col = '#fff6e6', tc = INK, size = 54, rot = 0 } = {}) { const s = PP(k); if (!s) return; ctx.save(); ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(text).width + 70; ctx.restore(); at(x, y, s, () => { box(-w / 2, -size * .85, w, size * 1.7, 18, col, 9); words(text, 0, 4, size, tc, col === '#fff6e6' || col === '#ffd24a' ? 0 : 8); }, rot); }
function stamp(x, y, text, k, col = '#d8323c', size = 120) { if (k < 0) return; const s = lerp(2.4, 1, clamp(k / 7)); ctx.save(); ctx.globalAlpha = clamp(k / 4); ctx.translate(x, y); ctx.rotate(-.14); ctx.scale(s, s); ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(text).width + 90; ctx.beginPath(); ctx.roundRect(-w / 2, -size * .75, w, size * 1.5, 20); ctx.fillStyle = 'rgba(255,246,230,.93)'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = col; ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 6); ctx.restore(); }
function photo(x, y, s, title, fn, rot = 0) { if (s <= 0) return; at(x, y, s, () => { box(-200, -210, 400, 430, 10, '#fff6e6', 9); ctx.save(); ctx.beginPath(); ctx.rect(-172, -182, 344, 300); ctx.clip(); rect(-172, -182, 344, 300, '#d6b07a'); fn(); ctx.restore(); words(title, 0, 168, 40, INK, 0); ell(0, -205, 16, 16, '#e8484c', 6); }, rot); }
const CLUES = ['HƠN 1 MÉT NƯỚC', '1 BƠM BỊ THÁO', 'SÀO ĐO NƯỚC', '2 CỬA HẦM MỞ', 'MẤT XUỒNG', 'ĐỒ ĐẠC CÒN NGUYÊN'];
function clueCards(n, k = 99) { return () => { words('MANH MỐI', 980, 195, 48, '#fff6e6', 10); for (let i = 0; i < 6; i++) { const x = 800 + (i % 2) * 360, y = 285 + Math.floor(i / 2) * 100, on = i < n, s = on ? (i === n - 1 ? PP(k) : 1) : 1; at(x, y, s, () => { box(-168, -38, 336, 76, 8, on ? '#fff6e6' : '#c09a66', 6); words(on ? CLUES[i] : '?', 0, 3, on ? 30 : 44, INK, 0); ell(-148, -28, 10, 10, '#e8484c', 4); }, (rnd(i) - .5) * .06); } }; }
const SUSPECTS = ['CƯỚP BIỂN', 'NỔI LOẠN', 'ĐỘI CỨU TÀU', 'MỰC KHỔNG LỒ', 'VÒI RỒNG'];
// ---------- taiga ----------
function pine(x, y, s, { dead = false, col = '#2f6b4a', rot = 0, burn = false } = {}) {
  at(x, y, s, () => {
    limb([[0, 0], [0, -230]], dead ? '#2b211e' : '#6b4330', 22);
    if (dead) { for (const [yy, d] of [[-80, 1], [-130, -1], [-180, 1]]) limb([[0, yy], [d * 34, yy - 18]], '#2b211e', 10); return; }
    for (let i = 0; i < 3; i++) poly([[-85 + i * 18, -60 - i * 68], [0, -185 - i * 68], [85 - i * 18, -60 - i * 68]], burn ? '#3a2a22' : col, 7);
  }, rot);
}
function forest(f, t = 'day', fallen = 0) {
  rect(-200, -200, 2320, 900, gr(0, 700, SKY[t]));
  if (t === 'night') for (let i = 0; i < 60; i++) ell(rnd(i) * 1920, rnd(i + 40) * 450, 2 + rnd(i + 3) * 3, 2 + rnd(i + 3) * 3, '#dfe8ff', 0);
  poly([[-200, 620], [300, 470], [700, 590], [1150, 450], [1600, 580], [2120, 480], [2120, 700], [-200, 700]], '#5c7f6a', 8);
  rect(-200, 640, 2320, 700, t === 'night' ? '#2b3a32' : '#6d8a54'); ell(1460, 900, 320, 60, '#5f97a8', 7);
  const rows = [[700, .55, 22], [790, .75, 16], [920, 1.05, 11]];
  rows.forEach(([y, s, n], r) => { for (let i = 0; i < n; i++) { const x = -60 + i * (2040 / n) + rnd(r * 31 + i) * 60; if (r === 2 && x > 500 && x < 1420) continue; const d = x < 960 ? -1 : 1; pine(x, y + rnd(i + r) * 26, s, { rot: fallen * d * (1.42 + rnd(i) * .1), col: ['#2f6b4a', '#3a7a52', '#27593f'][(i + r) % 3], burn: fallen > .5 }); } });
}
function sun(x, y, r, a = 1) { ctx.save(); ctx.globalAlpha = a; glow(x, y, r * 4, 'rgba(255,170,60,.75)'); ell(x, y, r, r, '#fff2a8', 0); ell(x, y, r * .6, r * .6, '#fff', 0); ctx.restore(); }
function fireball(x, y, s, f, dx = -1) { for (let i = 0; i < 14; i++) ell(x - dx * i * 46 * s, y - i * 22 * s + Math.sin(f * .4 + i) * 6, (70 - i * 4.5) * s, (60 - i * 4) * s, ['#fff6c0', '#ffd24a', '#f08a2c', '#e8582c'][Math.min(3, Math.floor(i / 3))], 0); glow(x, y, 260 * s, 'rgba(255,200,90,.7)'); }
function chum(x, y, s) { at(x, y, s, () => { poly([[-130, 0], [0, -270], [130, 0]], '#b98a54', 10); poly([[-34, 0], [0, -100], [34, 0]], '#3a2a20', 7); for (const d of [-1, 0, 1]) line([[0, -260], [d * 36, -320]], '#6b4330', 10); }); }
function reindeer(x, y, s, f) { at(x, y, s, () => { for (const d of [-60, -25, 35, 70]) limb([[d, -90], [d, 0]], '#7a5a44', 18); ell(0, -110, 95, 55, '#9a7658', 9); limb([[70, -130], [115, -190]], '#9a7658', 30); ell(128, -198, 38, 28, '#9a7658', 8); ell(140, -204, 6, 7, INK, 0); for (const d of [-1, 1]) line([[115 + d * 8, -220], [100 + d * 40, -280], [125 + d * 50, -300]], '#5a3a2c', 9); }); }
function moon3(x, y, r) { ell(x, y, r, r * .9, '#8a7a6a', 10); for (let i = 0; i < 7; i++) ell(x + (rnd(i) - .5) * r * 1.3, y + (rnd(i + 8) - .5) * r * 1.1, r * .13, r * .11, '#6a5a4c', 5); }
function comet(x, y, r, f) { for (let i = 0; i < 9; i++) line([[x + r * .5, y - r * .4 + i * r * .12], [x + r * (2.6 + rnd(i)), y - r * 1.3 + i * r * .16 + Math.sin(f * .2 + i) * 6]], 'rgba(200,235,255,.6)', 12); ell(x, y, r, r * .92, '#dff2ff', 10); for (let i = 0; i < 5; i++) ell(x + (rnd(i + 3) - .5) * r, y + (rnd(i + 5) - .5) * r, r * .13, r * .1, '#a9cfe8', 5); }
function space(f) { rect(-200, -200, 2320, 1500, gr(0, 1080, ['#0a0f24', '#1b2748'])); for (let i = 0; i < 130; i++) ell(rnd(i) * 1920, rnd(i + 77) * 1080, 2 + rnd(i + 5) * 3, 2 + rnd(i + 5) * 3, `rgba(223,232,255,${.4 + .6 * Math.abs(Math.sin(f * .03 + i))})`, 0); }
function earth(x, y, r) { ell(x, y, r, r, '#3f86b8', 12); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 6, 0, TAU); ctx.clip(); for (const [dx, dy, a, b] of [[-.4, -.35, .5, .32], [.3, -.1, .45, .5], [-.1, .55, .55, .25], [.7, -.6, .3, .2]]) ell(x + dx * r, y + dy * r, a * r, b * r, '#6fa860', 0); ctx.restore(); glow(x, y, r * 1.35, 'rgba(120,190,255,.18)'); }
// felled-tree pattern seen from above
function topdown(f, k = 1) {
  rect(-200, -200, 2320, 1500, '#7d9a5c'); for (let i = 0; i < 70; i++) ell(rnd(i) * 1920, rnd(i + 20) * 1080, 30 + rnd(i + 3) * 60, 18 + rnd(i + 4) * 30, 'rgba(60,90,55,.35)', 0);
  const cx = 960, cy = 520;
  for (let i = 0; i < 260; i++) { const a = rnd(i) * TAU, d = 130 + Math.pow(rnd(i + 500), .7) * 420 * (1 + .55 * Math.abs(Math.cos(a))); const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * .72, L = 62 * k; line([[x, y], [x + Math.cos(a) * L, y + Math.sin(a) * L * .72]], '#4a3222', 12); ell(x + Math.cos(a) * L, y + Math.sin(a) * L * .72, 9, 9, '#2f6b4a', 0); }
  for (let i = 0; i < 26; i++) { const x = cx + (rnd(i + 900) - .5) * 220, y = cy + (rnd(i + 950) - .5) * 150; ell(x, y + 10, 14, 7, 'rgba(0,0,0,.3)', 0); ell(x, y, 10, 10, '#2b211e', 4); }
}
// cross-section of an air burst above trees
function burst3(c, t, labels = true) {
  forest(c.f, 'dawn', 0); rect(-200, -200, 2320, 1500, 'rgba(20,20,45,.25)');
  const bx = 960, by = 260; if (t < 0) return; const p = clamp(t / 30);
  ctx.save(); for (let r = 1; r <= 3; r++) { ctx.beginPath(); ctx.arc(bx, by, ((c.f * 9 + r * 190) % 760) * p + 60, .05, Math.PI - .05); ctx.strokeStyle = `rgba(255,230,160,${.8 - r * .18})`; ctx.lineWidth = 14; ctx.stroke(); } ctx.restore();
  sun(bx, by, 80 * PP(t, 0, 8));
}
function tableX(c, food = true) { box(620, 700, 680, 60, 12, '#8a5a3c', 9); for (const x of [690, 1230]) line([[x, 760], [x, 900]], '#6e4526', 40); if (!food) return; for (const [x, col] of [[760, '#e8e2d2'], [960, '#f4ecd8'], [1160, '#e8e2d2']]) { ell(x, 690, 85, 24, col, 7); ell(x, 674, 48, 22, '#d9a05a', 6); for (let i = 0; i < 2; i++) { const u = ((c.f + i * 25 + x) % 60) / 60; line([[x - 14 + i * 28, 640 - u * 90], [x - 2 + i * 28 + Math.sin(u * 8) * 14, 600 - u * 90]], `rgba(255,255,255,${.8 * (1 - u)})`, 7); } } box(1060, 620, 46, 62, 8, '#bfe4f4', 6); }
