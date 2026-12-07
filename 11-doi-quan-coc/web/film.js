// 11. Đội quân cóc. Frames at 30 fps, locked to the voiceover's pauses.
LOOK.expert = { shirt: '#f4efe2', cloth: '#b7a77c', hat: () => HATS.straw(), face: () => moustache() };

// Cane toad, feet at (0,0), about 330 wide and 250 tall at s=1.
function toad(x, y, s, { f = 0, seed = 0, expr = 'smug', dir = 1, hop = 0, look = 0 } = {}) {
  at(x, y, s, () => {
    shadow(0, 0, 170);
    ctx.save(); ctx.translate(0, -hop);
    const br = Math.sin(f * .13 + seed) * 5, col = '#a99a4a', dark = '#857636';
    for (const d of [-1, 1]) { ell(d * 135, -50, 66, 52, dark, 8, d * .4); ell(d * 165, -8, 52, 18, dark, 7); }
    ell(0, -105, 160, 112 + br, col, 9);
    ell(0, -68, 112, 64 + br, '#e8dba0', 6);
    for (const d of [-1, 1]) { limb([[d * 62, -80], [d * 72, -14]], col, 34); ell(d * 78, -8, 34, 14, col, 6); }
    for (let i = 0; i < 9; i++) ell((i % 2 ? 1 : -1) * (90 + rnd(i + seed) * 50), -150 + rnd(i * 3 + seed) * 80, 11, 9, dark, 4);
    for (const d of [-1, 1]) {
      ell(d * 108, -176, 36, 24, dark, 6, d * .5);
      ell(d * 62, -208 - br, 46, 46, col, 8);
      ell(d * 62, -212 - br, 31, 31, '#fff6c8', 5);
      if (expr === 'shock') ell(d * 62, -212 - br, 8, 8, INK, 0);
      else if (expr === 'happy' || blink(f, seed + 3)) { ctx.beginPath(); ctx.arc(d * 62, -206 - br, 18, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 8); }
      else ell(d * 62 + look * 12, -208 - br, 11, 15, INK, 0);
      if (expr === 'smug' && !blink(f, seed + 3)) { ctx.beginPath(); ctx.arc(d * 62, -212 - br, 32, Math.PI, TAU); ctx.closePath(); paint(dark, 6); }
    }
    ctx.beginPath();
    if (expr === 'happy') { ctx.moveTo(-85, -146); ctx.quadraticCurveTo(0, -62, 85, -146); ctx.closePath(); paint('#7c2b3a', 7); }
    else if (expr === 'shock') { ell(0, -126, 32, 28, '#7c2b3a', 7); }
    else { ctx.moveTo(-92, -142); ctx.quadraticCurveTo(0, -112, 92, -146); paint(null, 9); }
    for (const d of [-1, 1]) ell(d * 104, -122, 24, 14, 'rgba(240,110,90,.5)', 0);
    ctx.restore();
  }, 0, dir);
}
function beetle(x, y, s, f, seed = 0, rot = 0) {
  at(x, y, s, () => {
    for (const d of [-1, 1]) for (let i = 0; i < 3; i++) limb([[d * 30, -16 + i * 22], [d * (62 + Math.sin(f * .7 + i + seed) * 7), -20 + i * 28]], '#3b1f3f', 7);
    ell(0, 8, 42, 52, '#4a6b3c', 7); poly([[0, -24], [0, 58]], null, 5, true); ell(-16, -2, 9, 16, 'rgba(255,255,255,.4)', 0);
    ell(0, -50, 32, 26, '#6b4a2c', 7);
    for (const d of [-1, 1]) { limb([[d * 14, -70], [d * 34, -100 + Math.sin(f * .3 + seed) * 6]], '#3b1f3f', 6); ell(d * 13, -54, 9, 11, '#fff', 3); ell(d * 13, -53, 4, 5, INK, 0); }
  }, rot);
}
// Sugarcane stalk from base upwards.
function cane(x, base, h, f, seed = 0, w = 40) {
  const sway = Math.sin(f * .06 + seed) * h * .02;
  limb([[x, base], [x + sway * .4, base - h * .55], [x + sway, base - h]], '#9dc35a', w);
  for (let i = 1; i < h / 110; i++) { const k = i * 110 / h; ell(x + sway * k * k, base - h * k, w * .66, 7, '#6f9440', 5); }
  for (let i = 0; i < 6; i++) { const d = i % 2 ? 1 : -1, tx = x + sway, ty = base - h + 12; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + d * (90 + i * 18), ty - 190 + i * 30, tx + d * (170 + i * 14) + sway, ty - 50 + i * 30); ctx.quadraticCurveTo(tx + d * (80 + i * 14), ty - 120 + i * 28, tx, ty + 24); ctx.closePath(); paint(i % 3 ? '#5fa548' : '#7cbc52', 6); }
}
function caneRow(base, n, h, f, seed, x0 = -80, gap = 150) { for (let i = 0; i < n; i++) cane(x0 + i * gap + rnd(i + seed) * 50, base, h * (.82 + rnd(i + seed + 9) * .3), f, i + seed); }
function woodBox(x, y, s, label) {
  at(x, y, s, () => {
    box(-210, -230, 420, 230, 16, '#c98d4e', 10);
    for (const k of [-165, -65]) poly([[-210, k], [210, k]], null, 6, true);
    box(-150, -150, 300, 90, 10, '#fff0c9', 7); words(label, 0, -103, 56, INK);
  });
}
function snack(x, y, s, k, f) {
  at(x, y, s, () => {
    if (k === 0) { box(-50, -70, 90, 76, 30, '#d9534a', 7); box(-50, -20, 140, 40, 18, '#d9534a', 7); }                 // boot
    else if (k === 1) { for (let i = 0; i < 6; i++) ell(Math.cos(i * TAU / 6) * 34, Math.sin(i * TAU / 6) * 34, 24, 24, '#f59ba8', 5); ell(0, 0, 24, 24, '#ffd24a', 5); } // flower
    else if (k === 2) { poly([[-70, 36], [70, 36], [0, -60]], '#f2cd7a', 7); limb([[-56, 20], [56, 20]], '#6cc48a', 14); }   // sandwich
    else { ell(0, 0, 55, 20, '#e8903c', 7); for (const d of [-1, 1]) ell(d * 55, 0, 18, 18, '#fff6e6', 6); }                 // bone
  }, Math.sin(f * .2 + k) * .15);
}

film([
  // Hook: a toad ignoring the beetle on its own head.
  [0, f => {
    const no = 59;
    const cam = camera([540, 1090, 1.3], [540, 980, 1.05], smooth(prog(f, 6, 50)));
    cam.z += f * .0005; shake(cam, f, no, 16);
    outdoors(cam, f, { hz: 1050, trees: false, blur: 5 });
    view(cam, 1, () => {
      caneRow(1150, 9, 620, f, 3);
      const turn = f >= no;
      toad(540, 1400, 2.1, { f, seed: 1, expr: 'smug', look: turn ? -1 : 0 });
      const bx = turn ? 600 : lerp(300, 600, smooth(prog(f, 4, 44))), by = turn ? 850 : 900 - Math.sin(prog(f, 4, 44) * Math.PI) * 220;
      beetle(bx, by + Math.sin(f * .3) * 6, 1.4, f, 2, Math.sin(f * .2) * .15);
      if (turn) { card(540, 470, pop(f, no), ['KHÔNG THÈM!'], { w: 660, size: 84, rot: -.05 }); at(860, 800, pop(f, no + 8), () => words('hứ', 0, 0, 96, '#fff', 18), .15); }
    });
  }],
  // 1935: the beetles are wrecking the cane.
  [105, f => {
    const hit = 161;
    const cam = camera([300, 1020, 1.16], [640, 960, 1.02], smooth(prog(f, 105, 228)));
    shake(cam, f, hit + 2, 14);
    outdoors(cam, f, { light: 'noon', hz: 1050, trees: false });
    view(cam, 1, () => {
      caneRow(1120, 9, 520, f, 11);
      const chew = prog(f, hit, 228);
      [200, 560, 920].forEach((x, i) => {
        const droop = smooth(clamp(chew * 1.6 - i * .2));
        at(x, 1270, 1, () => cane(0, 0, 620 - droop * 130, f, i, 52), droop * (i - 1 || .6) * .22);
      });
      [[200, 800], [250, 1000], [560, 760], [520, 940], [920, 830], [880, 1040], [590, 1120]].forEach(([x, y], i) => { if (f >= 108 + i * 8) beetle(x + Math.sin(f * .25 + i) * 14, y + (i > 1 ? chew * 40 : 0), .95 * pop(f, 108 + i * 8), f, i, Math.sin(f * .2 + i) * .3); });
      for (let i = 0; i < 18; i++) { const q = ((f + i * 7) % 36) / 36; if (f >= hit) ell(150 + rnd(i) * 800 + q * 60, 760 + rnd(i + 5) * 250 + q * 320, 20, 9, '#7cbc52', 4, q * 8 + i); }
      person(410, 1450, .8, { kind: 'farmer', expr: f < hit ? 'sad' : 'shock', arms: f < hit ? 'hang' : 'cheek', f, seed: 4 });
    });
    card(310, 440, pop(f, 110), ['ÚC, 1935'], { w: 450 });
  }],
  // Experts bring in the toads.
  [232, f => {
    const hope = 301;
    const cam = camera([540, 960, 1.0], [540, 1010, 1.1], prog(f, 232, 350));
    shake(cam, f, 252, 18);
    outdoors(cam, f, { hz: 1050, trees: false });
    view(cam, 1, () => {
      caneRow(1100, 9, 440, f, 21);
      person(200, 1290, .95, { kind: 'expert', expr: f < hope ? 'happy' : 'wink', arms: f < hope ? 'point' : 'thumb', f, seed: 5 });
      person(900, 1290, .95, { kind: 'expert', expr: 'happy', arms: f < hope ? 'hold' : 'up', f, seed: 8 });
      woodBox(540, 1290 - (1 - easeOut(prog(f, 238, 252))) * 900, 1.0, 'CÓC');
      [[330, 1420, -1], [750, 1430, 1], [540, 1470, 1], [180, 1500, -1], [910, 1500, 1]].forEach(([tx, ty, d], i) => {
        const p = prog(f, 258 + i * 9, 276 + i * 9);
        if (p > 0) toad(lerp(540, tx, p), lerp(1070, ty, p), .5, { f, seed: i, expr: f < hope ? 'happy' : 'smug', dir: d, hop: Math.sin(p * Math.PI) * 220 });
      });
      if (f < hope) card(540, 480, pop(f, 262), ['HƠN 100 CON'], { w: 640 });
      else { card(540, 480, pop(f, hope), ['HY VỌNG!'], { w: 520, fill: '#d9ffd2' }); for (let i = 0; i < 10; i++) { const q = ((f + i * 8) % 40) / 40; at(100 + rnd(i) * 880, 640 + rnd(i + 3) * 300 - q * 80, Math.sin(q * Math.PI), () => star(0, 0, 36, '#fff6a0', 6), q * 3); } }
    });
  }],
  // Breeding at a ridiculous rate.
  [350, f => {
    const out = 398;
    const cam = camera([540, 1250, 1.45], [540, 960, 1.0], smooth(prog(f, 352, 420)));
    shake(cam, f, out, 18);
    outdoors(cam, f, { hz: 800, trees: false });
    view(cam, 1, () => {
      caneRow(830, 9, 300, f, 31);
      const all = [];
      for (let r = 0; r < 9; r++) for (let c = 0; c < 8; c++) all.push([60 + c * 140 + (r % 2) * 70 + rnd(r * 8 + c) * 36 - 40, 880 + r * 112, r * 8 + c]);
      const order = all.slice().sort((a, b) => Math.hypot(a[0] - 540, a[1] - 1330) - Math.hypot(b[0] - 540, b[1] - 1330));
      const n = Math.min(all.length, Math.floor(Math.pow(2, (f - 352) / 9)));
      order.slice(0, n).sort((a, b) => a[1] - b[1]).forEach(([x, y, i]) => toad(x, y, .24 + (y - 880) / 2800, { f, seed: i, expr: i % 3 ? 'happy' : 'smug', dir: i % 2 ? 1 : -1, hop: f > out ? Math.max(0, Math.sin(f * .35 + i)) * 60 : 0 }));
    });
    card(540, 470, pop(f, 356), [f < out ? 'ĐẺ NHANH!' : 'HÀNG NGHÌN CON'], { w: f < out ? 560 : 800, size: 80 });
  }],
  // Beetles up high, toads on the ground.
  [451, f => {
    const down = 524;
    const t = smooth(prog(f, down - 8, down + 12));
    const cam = camera([540, 640 + (f - 451) * .3, 1.12], [540, 1130, 1.02], t);
    shake(cam, f, down + 9, 14);
    view(cam, .25, () => sky('day', f));
    view(cam, .5, () => { hills(1500, false); });
    view(cam, 1, () => {
      ground(1500, false);
      for (const [x, i] of [[150, 0], [540, 1], [930, 2]]) cane(x, 1520, 1050 + (i === 1 ? 80 : 0), f, i, 58);
      [[150, 560], [540, 480], [930, 570]].forEach(([x, y], i) => beetle(x + Math.sin(f * .12 + i) * 10, y + Math.sin(f * .2 + i) * 8, 1.35, f, i, Math.sin(f * .15 + i) * .2));
      bubble(760, 330, pop(f, 466), 'Ở trên này!', 62);
      toad(350, 1480, .95, { f, seed: 2, expr: f < down + 14 ? 'smug' : 'shock' });
      toad(760, 1490, .85, { f, seed: 6, expr: 'smug', dir: -1, hop: Math.max(0, Math.sin(prog(f, 540, 556) * Math.PI)) * 150 });
      if (f >= down + 14) at(380, 1060 + Math.sin(f * .2) * 10, pop(f, down + 14), () => words('?', 0, 0, 200, '#fff0c9', 28));
    });
  }],
  // Eats everything except the job.
  [569, f => {
    const job = 621;
    const cam = camera([540, 1050, 1.12], [540, 980, 1.0], easeOut(prog(f, 569, 600)));
    shake(cam, f, job, 20);
    outdoors(cam, f, { light: 'noon', hz: 1050, trees: false, blur: 4 });
    view(cam, 1, () => {
      caneRow(1120, 9, 480, f, 41);
      const eating = f < job;
      toad(eating ? 540 : 380, 1390, 1.75, { f: f * (eating ? 3 : 1), seed: 3, expr: eating ? (Math.floor(f / 6) % 2 ? 'happy' : 'shock') : 'smug', look: eating ? 0 : -1 });
      if (eating) {
        for (let i = 0; i < 4; i++) { const p = prog(f, 570 + i * 11, 581 + i * 11); if (p > 0 && p < 1) snack(lerp(i % 2 ? 1150 : -70, 540, p), lerp(650, 1170, p) - Math.sin(p * Math.PI) * 160, 1.5 * (1 - p * .4), i, f); }
        card(540, 460, pop(f, 574), ['ĂN HẾT!'], { w: 460 });
      } else {
        beetle(870, 1130 + Math.sin(f * .3) * 14, 1.6, f, 1, -.25);
        bubble(840, 900, pop(f, job + 6), 'Còn tớ?', 66);
        card(540, 460, pop(f, job), ['VIỆC CHÍNH:', 'KHÔNG LÀM'], { w: 660, size: 82, fill: '#ffd8d2', rot: -.04 });
      }
    });
  }],
  // A country with a new headache: now get rid of the toads.
  [658, f => {
    const twist = 747;
    const cam = camera([540, 880, 1.2], [540, 970, 1.0], smooth(prog(f, 660, 735)));
    if (f >= twist) { cam.z = 1 + pop(f, twist) * .14 + (f - twist) * .002; cam.r = pop(f, twist) * .05; }
    shake(cam, f, twist, 28, 10);
    outdoors(cam, f, { light: 'gold', hz: 850, trees: false });
    view(cam, 1, () => {
      caneRow(880, 9, 300, f, 51);
      const put = (r, c) => toad(40 + c * 175 + (r % 2) * 80, 920 + r * 118, .34 + r * .036, { f, seed: r * 7 + c, expr: (r + c) % 3 ? 'happy' : 'smug', dir: c % 2 ? 1 : -1, hop: Math.max(0, Math.sin(f * .28 + r * 2 + c)) * 34 });
      for (let r = 0; r < 4; r++) for (let c = -1; c < 7; c++) put(r, c);
      person(540, 1380, 1.1, { kind: 'expert', expr: f < twist ? 'strain' : 'shock', arms: 'cheek', noLegs: true, f, seed: 5, tilt: Math.sin(f * .25) * .06 });
      for (let r = 4; r < 8; r++) for (let c = -1; c < 7; c++) put(r, c);
      toad(850, 1060 - Math.abs(Math.sin(f * .2)) * 20, .5, { f, seed: 9, expr: 'smug', dir: -1 });
      if (f < twist) { card(540, 430, pop(f, 668), ['ĐAU ĐẦU QUÁ!'], { w: 700 }); for (let i = 0; i < 3; i++) at(540 + Math.cos(f * .2 + i * 2.1) * 210, 760 + Math.sin(f * .2 + i * 2.1) * 60, 1, () => star(0, 0, 34, '#ffe45e', 6), f * .1); }
    });
    if (f >= twist) { burst(540, 450, 460, prog(f, twist, twist + 16)); at(540, 440, pop(f, twist), () => words('DIỆT CÓC?!', 0, 0, 150, '#ffe45e', 30), Math.sin(f * .3) * .04); }
  }],
], [105, 232, 451]);
