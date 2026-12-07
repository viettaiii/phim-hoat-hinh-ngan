// 06. Cuộc chiến vì một con lợn. Frames at 30 fps, locked to the voiceover's pauses.
// A soldier or farmer facing right (dir 1) or left (dir -1), optionally holding a musket.
function man(x, y, s, o, dir = 1, rifle = null) {
  at(x, y, s, () => {
    person(0, 0, 1, o);
    if (rifle === 'aim') { limb([[70, -235], [190, -285]], '#8a5a34', 34); limb([[180, -290], [430, -345]], '#5d6470', 20); ell(150, -262, 27, 27, SKIN, 7); ell(260, -300, 27, 27, SKIN, 7); }
    if (rifle === 'rest') { limb([[130, -20], [124, -150]], '#8a5a34', 30); limb([[124, -150], [116, -390]], '#5d6470', 17); ell(122, -132, 27, 27, SKIN, 7); }
  }, 0, dir);
}
function sea(hz, f) { water(hz, f, 1800); }
function warship(x, y, s, f, dir, kind) {
  boat(x, y, s, { f, sail: '#fff6e6', hull: '#6d4a3a', dir });
  at(x, y, s, () => { for (const dx of [-140, -20, 100]) { ell(dx, -22, 28, 28, '#3a3440', 7); } flag(-190, -90, .55, kind, f); }, 0, 1);
}
function patch(y0, f, dug) {
  for (let r = 0; r < 4; r++) {
    const y = y0 + r * 120;
    box(-200, y, 1480, 56, 28, '#8a5a34', 7);
    for (let i = 0; i < 8; i++) {
      const x = 30 + i * 150 + (r % 2) * 70;
      if (r * 8 + i < dug) { ell(x, y + 12, 52, 20, '#6d4226', 5); continue; }
      for (const d of [-1, 0, 1]) ell(x + d * 26, y - 14 - (d ? 0 : 16), 24, 15, '#5e9c4a', 5, d * .6 + Math.sin(f * .08 + i) * .05);
    }
  }
}
function island(cam, f, hz = 940) {
  view(cam, .25, () => sky('day', f));
  view(cam, .8, () => sea(hz, f));
  view(cam, 1, () => {
    ell(540, 1430, 600, 270, '#f2d38a', 9); ell(540, 1380, 520, 210, '#7fae55', 8);
    for (const [x, y, s] of [[200, 1280, .55], [900, 1300, .6]]) palm(x, y, s, f, x);
  });
}

film([
  // Hook: two armies, one pig.
  [0, f => {
    const cam = camera([590, 1160, 1.55], [540, 960, 1.0], smooth(prog(f, 18, 55)));
    cam.z += f * .0004; shake(cam, f, 56, 14);
    outdoors(cam, f, { hz: 1080 });
    view(cam, 1, () => {
      flag(110, 1150, 1.35, 'us', f); flag(760, 1150, 1.35, 'uk', f);
      man(190, 1300, .8, { kind: 'american', expr: 'strain', arms: 'cross', f, seed: 2 }, 1);
      man(890, 1300, .8, { kind: 'british', expr: 'strain', arms: 'cross', f, seed: 4 }, -1);
      pig(520, 1430, 1.35, { f });
      if (f >= 56) card(540, 450, pop(f, 56), ['CHỈ VÌ', 'MỘT CON LỢN?'], { w: 760, size: 90, rot: -.04 });
    });
  }],
  // 1859: both sides pull at the island.
  [104, f => {
    const cam = camera([540, 1050, 1.18], [540, 960, 1.0], easeOut(prog(f, 104, 165)));
    cam.x += Math.sin(f * .05) * 10;
    island(cam, f);
    view(cam, 1, () => {
      const tug = Math.sin(f * .22) * 28;
      flag(150 + tug * .5, 1330, 1.05, 'us', f); flag(790 + tug * .5, 1330, 1.05, 'uk', f);
      man(300 + tug, 1470, .8, { kind: 'american', expr: 'strain', arms: 'point', f, seed: 2, tilt: -.1 }, 1);
      man(780 + tug, 1470, .8, { kind: 'british', expr: 'strain', arms: 'point', f, seed: 4, tilt: -.1 }, -1);
      card(540, 330, pop(f, 107), ['NĂM 1859'], { w: 520, size: 96 });
      card(540, 650, pop(f, 180), ['ĐẢO SAN JUAN'], { w: 700, size: 78, fill: '#fff' });
    });
  }],
  // The pig in the potato patch.
  [243, f => {
    const seen = 300;
    const cam = camera([700, 1150, 1.22], [540, 960, 1.0], smooth(prog(f, 262, 300)));
    shake(cam, f, seen, 16);
    outdoors(cam, f, { hz: 900 });
    view(cam, 1, () => {
      patch(1060, f, Math.floor((f - 243) / 7));
      const farm = lerp(-240, 250, easeOut(prog(f, 266, 296)));
      man(farm, 1270, .95, { kind: 'farmer', expr: f < seen ? 'happy' : 'shock', arms: f < seen ? 'hang' : 'cheek', walk: f < 296 ? f * .4 : null, f, seed: 1 });
      const px = 720 + Math.sin(f * .07) * 90;
      pig(px, 1430, 1.15, { f, eat: true, walk: f * .35, dir: Math.cos(f * .07) > 0 ? 1 : -1 });
      for (let i = 0; i < 9; i++) { const q = ((f + i * 6) % 30) / 30; potato(px + (rnd(i) - .5) * 700 * q, 1360 - Math.sin(q * Math.PI) * (260 + rnd(i + 3) * 200), .9, q * 7 + i); }
      for (let i = 0; i < 3; i++) dust(px - 150 + i * 150, 1430, .8, ((f + i * 8) % 24) / 24, i);
      if (f >= seen) card(540, 450, pop(f, seen), ['VƯỜN KHOAI!'], { w: 640, size: 84, rot: .05 });
    });
  }],
  // One shot (the pig is off screen).
  [364, f => {
    const bang = 378;
    const cam = camera([560, 1000, 1.0], [600, 980, 1.14], prog(f, 364, 404));
    shake(cam, f, bang, 34, 12);
    outdoors(cam, f, { light: 'gold', hz: 1100, blur: 8 });
    view(cam, 1, () => {
      man(f < bang ? 330 : 330 - (1 - prog(f, bang, bang + 20)) * 70, 1560, 1.45, { kind: 'farmer', expr: 'strain', arms: 'hold', f, seed: 1, tilt: f < bang ? 0 : -.12 }, 1, 'aim');
      if (f >= bang) {
        const mx = 960, my = 1055;
        for (let i = 0; i < 5; i++) { const q = prog(f, bang, bang + 24); ctx.save(); ctx.globalAlpha = 1 - q * .8; ell(mx + (i - 2) * 50 * q + 20, my - i * 30 * q, 30 + q * 70, 26 + q * 55, '#f4efe2', 6); ctx.restore(); }
        burst(mx, my, 260, prog(f, bang, bang + 14), '#ffe45e');
      }
    });
    if (f >= bang) at(540, 480, pop(f, bang, 7), () => words('ĐOÀNG!', 0, 0, 220, '#ffe45e', 46), -.1);
  }],
  // Pay up! No!
  [405, f => {
    const row = 442;
    const cam = camera([540, 1000, 1.06], [540, 1020, 1.14], prog(f, 405, 496));
    shake(cam, f, 408, 14); shake(cam, f, row + 3, 24);
    outdoors(cam, f, { hz: 1050, blur: 6 });
    view(cam, 1, () => {
      const j = f >= row ? Math.sin(f * 1.1) * 14 : 0;
      man(280 + j, 1430, 1.05, { kind: 'farmer', expr: f < row ? 'flat' : 'strain', arms: f < row ? 'cross' : 'flail', f, seed: 1, tilt: f < row ? 0 : .14 });
      man(800 - j, 1430, 1.05, { kind: 'manager', expr: 'strain', arms: 'point', f, seed: 6, tilt: .12 }, -1);
      bubble(720, 620, pop(f, 408), 'Đền tiền!', 84);
      if (f >= row) { bubble(340, 480, pop(f, row), 'Còn lâu!', 90); for (let i = 0; i < 4; i++) at(450 + i * 65, 760 + Math.sin(f * .8 + i * 2) * 40, 1, () => star(0, 0, 34, i % 2 ? '#e8484c' : '#ffe45e', 6), f * .2 + i); }
    });
  }],
  // Soldiers, then warships.
  [497, f => {
    const ships = 535;
    const cam = camera([540, 1140, 1.2], [540, 960, 1.0], smooth(prog(f, 522, 550)));
    shake(cam, f, ships + 4, 18);
    view(cam, .25, () => sky('day', f));
    view(cam, .7, () => {
      sea(850, f);
      if (f >= ships) { warship(lerp(-420, 270, easeOut(prog(f, ships, ships + 30))), 960, .85, f, 1, 'us'); warship(lerp(1500, 820, easeOut(prog(f, ships + 6, ships + 36))), 1010, .85, f, -1, 'uk'); }
    });
    view(cam, 1, () => {
      box(-600, 1190, 2300, 1300, 0, '#e6bf6a', 8);
      for (let i = 2; i >= 0; i--) {
        const go = easeOut(prog(f, 497 + i * 5, 540 + i * 5)), walk = go < 1 ? f * .45 + i : null;
        man(lerp(130, 390, go) - i * 150, 1420 - (i % 2) * 70, .68, { kind: 'american', expr: 'strain', arms: 'hang', walk, f, seed: i }, 1, 'rest');
        man(lerp(950, 690, go) + i * 150, 1420 - (i % 2) * 70, .68, { kind: 'british', expr: 'strain', arms: 'hang', walk, f, seed: i + 3 }, -1, 'rest');
      }
      for (let i = 0; i < 4; i++) dust(180 + i * 240, 1430, .8, ((f + i * 7) % 22) / 22, i);
    });
  }],
  // Years of staring; nobody wants to start.
  [590, f => {
    const polite = 652;
    const cam = camera([540, 960, 1.0], [540, 1000, 1.12], prog(f, 590, 704));
    view(cam, .25, () => sky(f < polite ? 'day' : 'gold', f * 8));
    view(cam, .6, () => { hills(1100, f >= polite); });
    view(cam, 1, () => {
      ground(1100, f >= polite);
      const yawn = f >= 676;
      man(260, 1430, 1.05, { kind: 'american', expr: f < polite ? 'strain' : 'happy', arms: f < polite ? 'cross' : 'point', f, seed: 2 }, 1, f < polite ? 'rest' : null);
      man(820, 1430, 1.05, { kind: 'british', expr: yawn ? 'sad' : f < polite ? 'strain' : 'smug', arms: yawn ? 'cheek' : f < polite ? 'cross' : 'point', f, seed: 4, tilt: yawn ? .18 : 0 }, -1);
      if (f < polite) {
        const year = 1859 + Math.min(13, Math.floor((f - 590) / 4.4));
        card(540, 430, pop(f, 592), ['NĂM', String(year)], { w: 460, size: 100, fill: '#fff' });
      } else {
        bubble(330, 560, pop(f, polite), 'Mời bắn trước!', 58);
        if (f >= 668) bubble(750, 640, pop(f, 668), 'Không, mời anh!', 54);
      }
    });
  }],
  // The only casualty.
  [705, f => {
    const truth = 766;
    const cam = camera([540, 960, 1.0], [540, 940, 1.1], prog(f, 705, truth));
    if (f >= truth) { cam.z = 1.1 - pop(f, truth) * .04 + (f - truth) * .0016; cam.r = pop(f, truth) * .045; }
    shake(cam, f, truth, 28, 10);
    outdoors(cam, f, { light: 'gold', hz: 1150 });
    view(cam, 1, () => {
      man(190, 1440, .8, { kind: 'american', expr: f < truth ? 'sad' : 'shock', arms: f < truth ? 'hang' : 'cheek', hat: f >= truth, f, seed: 2 });
      man(890, 1440, .8, { kind: 'british', expr: f < truth ? 'sad' : 'shock', arms: f < truth ? 'hang' : 'cheek', hat: f >= truth, f, seed: 4 }, -1);
      if (f < truth) {
        card(540, 560, pop(f, 708), ['THƯƠNG VONG', '?'], { w: 720, size: 92 });
      } else {
        card(540, 400, pop(f, truth), ['THƯƠNG VONG', '1 CON LỢN'], { w: 760, size: 96 });
        const up = easeOut(prog(f, truth, truth + 30));
        burst(540, 1000, 440, prog(f, truth, truth + 18));
        pig(500, lerp(1520, 1100, up) + Math.sin(f * .2) * 14, 1.15, { f, angel: true });
      }
    });
  }],
], [104, 243, 378, 590]);
