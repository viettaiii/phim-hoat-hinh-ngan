// 04. Cân voi. Frames at 30 fps, locked to the voiceover's pauses.
const VINH = (x, y, s, o) => person(x, y, s, { kind: 'vinh', ...o });
const SU = (x, y, s, o) => person(x, y, s, { kind: 'envoy', ...o });
// Beam balance: origin at the foot of the post.
function balance(x, y, s, tilt, left, right) {
  at(x, y, s, () => {
    box(-110, -30, 220, 36, 12, '#6d4226', 8); limb([[0, -20], [0, -380]], '#8a5233', 30);
    const dx = 260 * Math.cos(tilt), dy = 260 * Math.sin(tilt);
    for (const [d, item] of [[-1, left], [1, right]]) {
      const px = d * dx, py = -380 + d * dy;
      limb([[px, py], [px - 90, py + 190]], '#4a3430', 6); limb([[px, py], [px + 90, py + 190]], '#4a3430', 6);
      ell(px, py + 198, 125, 28, '#d9a441', 8);
      if (item) { ctx.save(); ctx.translate(px, py + 180); item(); ctx.restore(); }
    }
    limb([[-dx, -380 - dy], [dx, -380 + dy]], '#a8663c', 26); ell(0, -380, 30, 30, '#ffd24a', 8);
  });
}
const weights = n => { for (let i = 0; i < n; i++) { const x = -52 + (i % 3) * 52, y = -22 - Math.floor(i / 3) * 52; box(x - 24, y - 24, 48, 44, 10, '#6c7482', 6); } };
function court(cam, f, light = 'day') {
  outdoors(cam, f, { light, hz: 1050, trees: false });
  view(cam, .8, () => {
    box(-500, 900, 2100, 220, 0, '#d9a066', 8); box(-500, 866, 2100, 52, 14, '#b9403f', 8);
    for (let x = -380; x < 1600; x += 250) box(x, 910, 40, 210, 8, '#b9403f', 6);
  });
}
// River scene; boatY is how deep the boat sits, load() draws the cargo behind the hull.
const WL = 1380;
function riverScene(cam, f, boatY, load, mark) {
  view(cam, .25, () => sky('day', f));
  view(cam, .55, () => { hills(1020); canopy(1030, '#5fa564', f, 7, 80); });
  view(cam, 1, () => {
    box(-600, 1040, 2300, 1500, 0, '#63b3c4', 7);
    load?.();
    boat(540, boatY, 1.6, { f: 0 });
    if (mark > 0) { const my = boatY - 36; limb([[250, my], [250 + 190 * mark, my]], '#e8303a', 18); }
    river(WL, f);
    if (mark >= 1) { const q = .5 + .5 * Math.sin(f * .25); ell(250, boatY - 36, 10 + q * 8, 10 + q * 8, '#ffe45e', 5); }
  });
}
function pile(boatY, n, f, from, step) {
  for (let i = 0; i < n; i++) {
    const t0 = from + i * step; if (f < t0 - 5) continue;
    const q = prog(f, t0 - 5, t0 + 3), row = Math.floor(i / 5);
    stone(300 + (i % 5) * 125 + row * 40, boatY - 190 - row * 80 - (1 - q * q) * 700, 1.05, i, Math.sin(i) * .2);
  }
}

film([
  // Hook: a huge elephant, a tiny scale.
  [0, f => {
    const cam = camera([540, 930, 1.14], [540, 960, 1.0], smooth(prog(f, 18, 75)));
    cam.z += f * .00025; shake(cam, f, 89, 14);
    court(cam, f);
    view(cam, 1, () => {
      elephant(500, 1300, 1.15, { f, expr: 'happy' });
      VINH(250, 1455, .85, { expr: f < 89 ? 'smug' : 'wink', arms: f < 89 ? 'point' : 'thumb', f, seed: 3 });
      balance(850, 1420, .55, Math.sin(f * .15) * .12, () => stone(0, -20, .6, 1), () => weights(3));
      if (f >= 89) card(540, 420, pop(f, 89), ['CÂN VOI?'], { w: 520, size: 92, rot: -.06 });
    });
  }],
  // The Ming envoy's challenge.
  [168, f => {
    const dare = 247;
    const cam = f < dare ? camera([480, 960, 1.12], [540, 960, 1.0], easeOut(prog(f, 168, 200))) : camera([540, 960, 1.0], [560, 1040, 1.15], easeOut(prog(f, dare, dare + 24)));
    cam.z += (f - 168) * .0002;
    court(cam, f);
    view(cam, 1, () => {
      elephant(500, 1180, .9, { f, expr: f < dare ? 'happy' : 'normal' });
      SU(270, 1480, .95, { expr: 'smug', arms: f < dare ? 'point' : 'cross', f, seed: 5, tilt: f < dare ? .04 : -.05 });
      VINH(830, 1480, .95, { expr: f < dare ? 'happy' : 'smug', arms: f < dare + 12 ? 'hang' : 'thumb', f, seed: 3 });
      if (f >= dare) bubble(500, 540, pop(f, dare), 'Cân thử xem!', 72);
    });
  }],
  // Into the boat, then mark the waterline.
  [315, f => {
    const markAt = 364, inX = lerp(-420, 480, smooth(prog(f, 315, 348)));
    const sink = back(prog(f, 346, 362)), boatY = lerp(1320, 1400, sink);
    const cam = camera([540, 960, 1.0], [400, 1200, 1.5], smooth(prog(f, markAt - 4, markAt + 22)));
    cam.z += prog(f, 390, 425) * .05; shake(cam, f, 348, 20);
    riverScene(cam, f, boatY, () => {
      elephant(inX, boatY - 70 - Math.sin(prog(f, 315, 348) * Math.PI) * 90, .85, { f, walk: f < 348 ? f * .5 : null, expr: 'happy' });
    }, prog(f, 376, 396));
    view(cam, 1, () => {
      if (f >= markAt) VINH(lerp(-150, 178, easeOut(prog(f, markAt, markAt + 14))), 1575, .72, { expr: f < 396 ? 'strain' : 'happy', arms: 'point', noLegs: true, f, seed: 3 });
      if (f >= 396) { card(520, 790, pop(f, 396), ['VẠCH NƯỚC'], { w: 380, size: 52 }); burst(440, 1380, 150, prog(f, 396, 414)); }
    });
  }],
  // Elephant out, stones in, down to the same line.
  [424, f => {
    const out = smooth(prog(f, 426, 458));
    const filled = prog(f, 468, 522), boatY = lerp(lerp(1400, 1320, back(prog(f, 440, 458))), 1400, filled);
    const cam = camera([540, 960, 1.0], [470, 1130, 1.25], smooth(prog(f, 495, 525)));
    for (let i = 0; i < 9; i++) shake(cam, f, 471 + i * 6, 7, 5);
    shake(cam, f, 522, 16);
    riverScene(cam, f, boatY, () => {
      if (f < 460) elephant(lerp(480, -520, out), boatY - 70 - Math.sin(out * Math.PI) * 90, .85, { f, dir: out > .02 ? -1 : 1, walk: f * .5 });
      pile(boatY, 9, f, 468, 6);
    }, 1);
    view(cam, 1, () => {
      if (f >= 522) { card(540, 640, pop(f, 522), ['ĐÚNG VẠCH!'], { w: 520, size: 70, rot: .05 }); burst(330, 1380, 180, prog(f, 522, 540)); }
    });
  }],
  // Weigh stone by stone.
  [542, f => {
    const done = 585;
    const cam = camera([540, 960, 1.06], [540, 960, 1.0], easeOut(prog(f, 542, 560)));
    cam.z += (f - 542) * .0005; shake(cam, f, done, 18);
    court(cam, f);
    view(cam, 1, () => {
      const i = Math.min(5, Math.floor((f - 546) / 6)), q = ((f - 546) % 6) / 6;
      balance(450, 1420, 1.15, f < done ? Math.sin(f * .9) * .07 : Math.sin(f * .2) * .015, () => stone(0, -30 - (f < done ? (1 - clamp(q * 2)) * 220 : 0), 1.15, Math.max(0, i)), () => weights(f < done ? Math.max(1, i + 1) : 6));
      VINH(940, 1430, .66, { expr: f < done ? 'happy' : 'wink', arms: f < done ? 'hold' : 'thumb', f, seed: 3 });
      for (let k = 0; k < 5; k++) stone(100 + (k % 3) * 90, 1440 - Math.floor(k / 3) * 75, .75, k);
      if (f >= 546 && f < done) card(540, 520, 1, ['+ ' + (i + 1) + ' tảng'], { w: 430, size: 84 });
      if (f >= done) { card(540, 520, pop(f, done), ['CỘNG LẠI:', 'XONG!'], { w: 560, size: 88, rot: -.04 }); confetti(f, done, 40); }
    });
  }],
  // The envoy objects.
  [639, f => {
    const small = 710, big = 754;
    if (f < small) {
      const cam = camera([420, 1000, 1.25], [500, 970, 1.08], easeOut(prog(f, 639, 670)));
      cam.z += (f - 639) * .0006;
      court(cam, f, 'gold');
      view(cam, 1, () => {
        SU(330, 1480, 1.15, { expr: 'smug', arms: f < 665 ? 'cross' : 'point', f, seed: 5, tilt: Math.sin(f * .2) * .05 });
        VINH(850, 1480, .85, { expr: 'flat', arms: 'hang', f, seed: 3 });
        bubble(700, 560, pop(f, 652), 'Khoan đã!', 80);
      });
    } else {
      const drop = prog(f, big, big + 10), hit = big + 10;
      const cam = f < big ? camera([520, 1180, 1.34], [520, 1165, 1.44], prog(f, small, big)) : camera([540, 1050, 1.12], [540, 960, 1.0], easeOut(prog(f, big, big + 14)));
      shake(cam, f, hit, 34, 12);
      court(cam, f, 'gold');
      view(cam, 1, () => {
        SU(262, 1480, .8, { expr: f < hit ? 'smug' : 'wink', arms: 'point', f, seed: 5 });
        balance(560, 1460, .72, f < hit ? Math.sin(f * .2) * .06 : .5, () => weights(1), () => { if (f >= hit) stone(40, -120, 3, 2, .2); });
        if (f >= big && f < hit) stone(750, lerp(-100, 1000, drop * drop), 3, 2, drop);
        if (f < big) card(560, 780, pop(f, small + 3), ['BÉ TẸO!'], { w: 300, size: 56 });
        if (f >= hit) { dust(560, 1460, 2.2, prog(f, hit, hit + 22), 3); dust(860, 1400, 1.8, prog(f, hit, hit + 22), 8); card(540, 470, pop(f, hit + 4), ['CÂN NỔI KHÔNG?'], { w: 720, size: 70, rot: .04 }); }
      });
    }
  }],
  // The deadpan answer.
  [834, f => {
    const cut = 884;
    if (f < cut) {
      const cam = camera([540, 1000, 1.05], [540, 950, 1.28], smooth(prog(f, 834, cut)));
      court(cam, f, 'gold');
      view(cam, 1, () => {
        VINH(540, 1520, 1.45, { expr: f < 866 ? 'flat' : 'smug', arms: f < 866 ? 'cross' : 'point', f, seed: 3, tilt: Math.sin(f * .08) * .03 });
        if (f >= 860) at(800, 640 + Math.sin(f * .2) * 10, pop(f, 860), () => { for (let i = -1; i <= 1; i++) ell(i * 70, 0, 20, 20, '#fff0c9', 8); });
      });
    } else {
      const flee = 906, run = prog(f, flee, 937);
      const cam = camera([540, 960, 1.0], [540, 970, 1.1], pop(f, cut));
      cam.r = pop(f, cut) * .05; shake(cam, f, cut, 28, 10);
      court(cam, f, 'gold');
      view(cam, 1, () => {
        const ex = 460 + Math.pow(run, 1.5) * 1100, ey = 1190 - (f >= flee ? Math.abs(Math.sin(f * .6)) * 40 : 0);
        elephant(ex, ey, .95, { f, walk: f >= flee ? f * 1.1 : null, expr: 'shock' });
        if (f < flee + 6) {
          ctx.setLineDash([34, 24]);
          [[[-120, -500], [-150, -130]], [[60, -500], [30, -130]], [[-320, -310], [130, -320]]].forEach((l, i) => {
            const p = prog(f, cut + 2 + i * 4, cut + 8 + i * 4); if (p <= 0) return;
            const [a, b] = l.map(([x, y]) => [ex + x * .95, ey + y * .95]);
            for (const [w, c] of [[22, INK], [11, '#fff']]) { ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(lerp(a[0], b[0], p), lerp(a[1], b[1], p)); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke(); }
          });
          ctx.setLineDash([]);
        }
        if (f >= flee) for (let i = 0; i < 3; i++) dust(ex - 300 - i * 110, 1200, 1.3, ((f - flee + i * 5) % 18) / 18, i);
        SU(220, 1490, .9, { expr: 'shock', arms: 'cheek', f, seed: 5 });
        VINH(850, 1490, .9, { expr: 'wink', arms: 'thumb', f, seed: 3 });
        at(540, 450, pop(f, cut), () => words('XẺ VOI?!', 0, 0, 150, '#ffe45e', 32), Math.sin(f * .3) * .05);
      });
    }
  }],
], [168, 315, 542]);
