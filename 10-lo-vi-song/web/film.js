// 10. Thanh kẹo và lò vi sóng. Frames at 30 fps, locked to the voiceover's pauses.
const glasses = () => { for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 48, -6, 40, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); } poly([[-10, -10], [10, -10]], null, 8, true); };
LOOK.percy = { shirt: '#f4f1e8', cloth: '#4a5570', hat: () => HATS.hair(), face: glasses };
LOOK.neighbor = { shirt: '#e0803f', cloth: '#4a3a5c', hat: () => HATS.band() };
LOOK.curious = { shirt: '#6cae7a', cloth: '#3f5a6c', hat: () => HATS.cap('#8a5a34') };

function lab(cam, f, floor = 1300, wall = '#a9d6cf') {
  view(cam, .6, () => {
    box(-600, -600, 2300, floor + 1000, 0, wall, 0);
    ctx.strokeStyle = 'rgba(59,31,63,.16)'; ctx.lineWidth = 5;
    for (let x = -600; x < 1700; x += 150) { ctx.beginPath(); ctx.moveTo(x, -600); ctx.lineTo(x, floor); ctx.stroke(); }
    for (let y = -600; y < floor; y += 150) { ctx.beginPath(); ctx.moveTo(-600, y); ctx.lineTo(1700, y); ctx.stroke(); }
    box(30, 330, 330, 28, 8, '#8a5a34', 7);
    for (const [x, col] of [[80, '#e8727a'], [190, '#ffd24a'], [295, '#7fb6e8']]) { box(x - 30, 240, 60, 90, 18, col, 7); box(x - 14, 215, 28, 30, 6, '#eef4ff', 6); }
    box(760, 190, 260, 230, 16, '#eef4ff', 9); poly([[785, 370], [840, 300], [890, 340], [960, 240], [995, 260]], null, 7, true);
  });
  view(cam, 1, () => { box(-600, floor, 2300, 1500, 0, '#c89a6a', 8); for (let i = 1; i < 8; i++) poly([[-600, floor + i * i * 14 + i * 40], [1700, floor + i * i * 14 + i * 40]], null, 4, true); });
}
// Radar transmitter: cabinet with lamps and a horn that sends rings to the right (dir 1) or left.
function radar(x, y, s, f, { dir = -1, on = true } = {}) {
  at(x, y, s, () => {
    box(-150, -420, 300, 420, 30, '#6c7a96', 9);
    box(-115, -385, 230, 120, 16, '#2f3f5c', 7);
    ctx.beginPath(); for (let i = 0; i <= 20; i++) ctx.lineTo(-100 + i * 10, -325 + Math.sin(i * 1.1 + f * .6) * (on ? 38 : 3)); ctx.lineWidth = 7; ctx.strokeStyle = '#8dff9a'; ctx.stroke();
    for (let i = 0; i < 3; i++) ell(-80 + i * 80, -215, 24, 24, on && (Math.floor(f / 8) + i) % 3 === 0 ? '#ff5a52' : '#ffd24a', 7);
    for (let i = 0; i < 4; i++) box(-100, -165 + i * 34, 200, 16, 8, '#4d5870', 4);
    limb([[0, -420], [0, -510]], '#8a909c', 26);
    poly([[dir * -30, -545], [dir * 130, -625], [dir * 130, -440], [dir * -30, -505]], '#c9a23a', 8);
    if (on) for (let k = 0; k < 4; k++) { const q = ((f + k * 9) % 36) / 36; ctx.save(); ctx.globalAlpha = 1 - q; ctx.beginPath(); const c = dir < 0 ? Math.PI : 0; ctx.arc(dir * 130, -533, 40 + q * 330, c - .6, c + .6); ctx.lineWidth = 14; ctx.strokeStyle = '#ff7a3c'; ctx.stroke(); ctx.restore(); }
  });
}
// Candy bar in a plain wrapper; melt 0..1.
function candy(x, y, s, melt = 0, rot = 0) {
  at(x, y, s, () => {
    box(-34, -120, 68, 70, 14, '#7a4528', 7);
    for (const dy of [-96, -72]) poly([[-30, dy], [30, dy]], null, 4, true); poly([[0, -116], [0, -54]], null, 4, true);
    box(-40, -60, 80, 125, 10, '#e8484c', 7); box(-40, -22, 80, 40, 4, '#ffd24a', 5);
    if (melt > 0) { for (const [dx, len] of [[-26, 150], [2, 230], [28, 110]]) { limb([[dx, 50], [dx, 55 + len * melt]], '#7a4528', 20); ell(dx, 60 + len * melt, 13, 17, '#7a4528', 5); } }
  }, rot);
}
// Trousers pocket worn over the shirt of person(x, y, s).
function pocket(x, y, s, f, melt = 0) {
  const px = x + 46 * s, py = y - 205 * s;
  if (melt > 0) ell(px, py + 30 * s, (56 + melt * 20) * s, (40 + melt * 18) * s, '#8a5233', 0);
  candy(px, py - 8 * s, .52 * s, melt, .1);
  at(px, py + 22 * s, s, () => { box(-44, -20, 88, 62, 14, '#c9c2b0', 7); poly([[-38, -6], [38, -6]], null, 4, true); });
}
function corn(x, y, s, f, seed = 0) { at(x, y, s, () => { for (const [dx, dy, r] of [[-20, 4, 24], [20, 6, 22], [0, -18, 26], [2, 16, 20]]) ell(dx, dy, r, r, '#fff6d8', 6); ell(0, 0, 14, 14, '#ffd24a', 0); }, rnd(seed) * 6 + f * .12 * (seed % 2 ? 1 : -1)); }
function bag(x, y, s) { at(x, y, s, () => { for (let i = 0; i < 12; i++) ell(-70 + (i % 6) * 28, -190 - Math.floor(i / 6) * 28 - (i % 2) * 10, 17, 22, '#ffd24a', 6); poly([[-100, -190], [100, -190], [80, 0], [-80, 0]], '#d9b36a', 8); words('BẮP', 0, -92, 64, '#7a2c3a'); }); }
function egg(x, y, s, shake_ = 0) { at(x + shake_, y, s, () => { ell(0, -62, 52, 68, '#fff3dc', 8); ell(-16, -86, 10, 18, '#fff', 0, .4); }); }
function stand(x, y) { box(x - 90, y, 180, 30, 12, '#8a909c', 8); limb([[x, y + 30], [x, y + 240]], '#8a909c', 28); box(x - 70, y + 236, 140, 28, 10, '#6c7482', 8); }
function splat(x, y, s, p) {
  if (p <= 0) return;
  at(x, y, s * back(clamp(p * 2.5)), () => {
    for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, r = 90 + rnd(i) * 60; ell(Math.cos(a) * r, Math.sin(a) * r, 24, 24, '#fff6e6', 6); }
    ell(0, 0, 110, 96, '#fff6e6', 7); ell(8, 6, 56, 50, '#ffc533', 7); limb([[10, 50], [14, 120 + p * 60]], '#ffc533', 22);
  });
}
// The first commercial oven: a tall steel cabinet with a small window.
function oven(x, y, s, f) {
  at(x, y, s, () => {
    shadow(0, 0, 330);
    box(-250, -950, 500, 920, 36, '#b9c2cf', 11);
    for (const d of [-1, 1]) box(d * 190 - 40, -40, 80, 40, 10, '#6c7482', 8);
    box(-205, -900, 410, 120, 18, '#4d5870', 8);
    for (let i = 0; i < 3; i++) { ell(-130 + i * 130, -840, 38, 38, '#eef4ff', 7); poly([[-130 + i * 130, -840], [-130 + i * 130 + Math.cos(f * .1 + i) * 28, -840 + Math.sin(f * .1 + i) * 28]], null, 6, true); }
    box(-205, -735, 410, 330, 30, '#8a93a6', 9); box(-165, -695, 330, 250, 20, `rgb(255,${190 + Math.round(Math.sin(f * .3) * 25)},90)`, 8);
    box(120, -640, 30, 150, 12, '#eef4ff', 7);
    for (let i = 0; i < 7; i++) box(-170, -360 + i * 42, 340, 18, 9, '#6c7482', 4);
  });
}
const PERCY = (x, y, s, o) => person(x, y, s, { kind: 'percy', seed: 1, ...o });

film([
  // Hook: close on the candy in the pocket, pull out to the engineer and a little oven.
  [0, f => {
    const t = smooth(prog(f, 18, 62));
    const cam = camera([535, 1135, 2.3], [540, 960, 1.0], t);
    shake(cam, f, 66, 14);
    lab(cam, f, 1330);
    view(cam, 1, () => {
      PERCY(470, 1430, 1.35, { expr: f < 66 ? 'happy' : 'shock', arms: f < 66 ? 'hang' : 'cheek', f });
      pocket(470, 1430, 1.35, f);
      for (let i = 0; i < 4; i++) { const q = ((f + i * 11) % 36) / 36; at([450, 660, 640, 440][i], [1100, 1120, 1230, 1220][i], Math.sin(q * Math.PI) * .8, () => star(0, 0, 24, '#fff6a0', 5), q * 3); }
      if (f >= 66) {
        const k = pop(f, 66);
        at(850, 700, k, () => { box(-170, -120, 340, 240, 30, '#eef4ff', 10); box(-140, -90, 200, 180, 18, '#4d5870', 8); box(-125, -75, 170, 150, 12, '#ffcf6a', 6); for (let i = 0; i < 3; i++) ell(112, -60 + i * 60, 22, 22, '#e8727a', 6); }, .08);
        card(340, 420, k, ['NHỜ KẸO?!'], { w: 480, rot: -.07 });
        burst(850, 700, 280, prog(f, 66, 84));
      }
    });
  }],
  // Around 1945, beside the radar transmitter.
  [93, f => {
    const cam = camera([640, 940, 1.14], [540, 960, 1.0], smooth(prog(f, 100, 165)));
    cam.z += prog(f, 170, 256) * .08;
    lab(cam, f, 1330, '#9fc4dd');
    view(cam, 1, () => {
      radar(850, 1370, 1.15, f, { on: f > 160 });
      const x = lerp(-180, 350, easeOut(prog(f, 98, 140)));
      PERCY(x, 1420, 1.1, { expr: f < 190 ? 'happy' : 'smug', arms: f < 190 ? 'hang' : 'cross', walk: f < 138 ? f * .5 : null, f });
      pocket(x, 1420, 1.1, f);
    });
    card(300, 390, pop(f, 100), ['NĂM 1945'], { w: 460 });
    if (f >= 175) card(320, 580, pop(f, 175), ['PERCY SPENCER'], { w: 520, size: 56, fill: '#eef4ff' });
  }],
  // The pocket goes soft; the candy has melted.
  [256, f => {
    const melted = 303;
    const cam = f < melted ? camera([540, 960, 1.05], [560, 1020, 1.22], prog(f, 256, melted)) : camera([570, 1120, 1.75], [580, 1160, 1.9], prog(f, melted, 335));
    shake(cam, f, melted, 18);
    lab(cam, f, 1330, '#9fc4dd');
    view(cam, 1, () => {
      radar(940, 1370, 1.0, f);
      const m = prog(f, 262, 330);
      PERCY(470, 1450, 1.4, { expr: f < 272 ? 'flat' : f < melted ? 'shock' : 'sad', arms: f < 272 ? 'hang' : 'cheek', f });
      pocket(470, 1450, 1.4, f, Math.max(.01, m));
      if (f < melted && f > 266) at(790, 900 + Math.sin(f * .3) * 14, pop(f, 268), () => words('?!', 0, 0, 170, '#ffe45e', 28), .1);
    });
    if (f >= melted) at(790, 360, pop(f, melted), () => words('CHẢY!', 0, 0, 150, '#fff0c9', 32), .1);
  }],
  // Someone else would do laundry; he goes for popcorn.
  [335, f => {
    const his = 387;
    if (f < his) {
      const cam = camera([540, 960, 1.0], [540, 990, 1.07], prog(f, 335, his));
      lab(cam, f, 1330, '#c9c4dd');
      view(cam, 1, () => {
        person(500, 1340, 1.2, { kind: 'neighbor', expr: 'strain', arms: 'hold', f: f * 3, seed: 3 });
        ctx.beginPath(); ctx.moveTo(230, 1190); ctx.bezierCurveTo(250, 1440, 790, 1440, 810, 1190); ctx.closePath(); paint('#b7794a', 9);
        box(210, 1170, 620, 44, 20, '#d9a066', 8);
        box(380 + Math.sin(f * .8) * 60, 1105, 240, 90, 30, '#c9c2b0', 8);
        for (let i = 0; i < 12; i++) { const q = ((f + i * 7) % 30) / 30; ctx.save(); ctx.globalAlpha = 1 - q * .7; ell(260 + rnd(i) * 520, 1180 - q * 260, 18 + rnd(i + 3) * 22, 18 + rnd(i + 3) * 22, '#ffffff', 5); ctx.restore(); }
        card(540, 430, pop(f, 338), ['NGƯỜI KHÁC'], { w: 540 });
      });
    } else {
      const cam = camera([540, 960, 1.18], [540, 960, 1.02], easeOut(prog(f, his, his + 16)));
      shake(cam, f, 390, 14);
      lab(cam, f, 1330, '#9fc4dd');
      view(cam, 1, () => {
        radar(940, 1370, 1.0, f);
        PERCY(420, 1380, 1.2, { expr: 'smug', arms: 'hold', f });
        pocket(420, 1380, 1.2, f, 1);
        bag(630, 1230, 1.1 * pop(f, his + 2));
        card(370, 430, pop(f, his), ['CÒN ÔNG ẤY'], { w: 540, fill: '#ffe45e' });
        if (f > 398) for (let i = 0; i < 3; i++) at(560 + i * 90, 860 - (i % 2) * 60, pop(f, 398 + i * 4), () => star(0, 0, 34, '#fff6a0', 6), f * .08 + i);
      });
    }
  }],
  // Popcorn everywhere.
  [429, f => {
    const cam = camera([700, 1100, 1.35], [540, 960, 1.0], easeOut(prog(f, 429, 450)));
    shake(cam, f, 432, 24, 12); shake(cam, f, 452, 14);
    lab(cam, f, 1330, '#9fc4dd');
    view(cam, 1, () => {
      radar(930, 1370, 1.0, f);
      PERCY(300, 1400, 1.15, { expr: f < 440 ? 'shock' : 'happy', arms: 'up', f: f * 2 });
      pocket(300, 1400, 1.15, f, 1);
      bag(620, 1370, 1.0);
      const t = f - 430;
      for (let i = 0; i < 90; i++) {
        const k = t - (i % 30) * 1.2; if (k < 0) continue;
        const vx = (rnd(i) - .5) * 44, vy = -34 - rnd(i + 50) * 40;
        const px = 620 + vx * k, py = Math.min(1360 + rnd(i + 9) * 150, 1160 + vy * k + 1.7 * k * k);
        corn(px, py, .7 + rnd(i + 2) * .6, py >= 1360 ? 0 : f, i);
      }
      burst(620, 1150, 430, prog(f, 431, 450));
      if (f >= 434) at(540, 470, pop(f, 434), () => words('BỤP! BỤP!', 0, 0, 140, '#ffe45e', 30), Math.sin(f * .5) * .07);
    });
  }],
  // Then an egg, and a curious bystander.
  [483, f => {
    const boom = 552;
    const cam = camera([540, 980, 1.0], [545, 1010, 1.12], prog(f, 495, boom));
    if (f >= boom) { cam.z = 1.12 - easeOut(prog(f, boom, boom + 12)) * .08; }
    shake(cam, f, boom, 30, 12);
    lab(cam, f, 1330, '#b9b0d8');
    view(cam, 1, () => {
      radar(985, 1370, .95, f, { dir: -1 });
      PERCY(200, 1360, .85, { expr: f < boom ? 'happy' : 'shock', arms: f < boom ? 'point' : 'cheek', f });
      pocket(200, 1360, .85, f, 1);
      const near = smooth(prog(f, 505, 548)), bx = lerp(780, 690, near), tilt = f < boom ? -near * .22 : .2;
      person(bx, 1440, 1.1, { kind: 'curious', expr: f < boom ? 'smug' : 'flat', arms: f < boom ? 'hold' : 'flail', f, seed: 5, tilt });
      stand(460, 1130);
      if (f < boom) egg(460, 1130, 1.15 + prog(f, 520, boom) * .2, f > 515 ? Math.sin(f * 2.4) * prog(f, 515, boom) * 16 : 0);
      else {
        for (const [dx, d] of [[-62, -1], [62, 1]]) at(460 + dx + d * (f - boom) * 6, Math.min(1500, 1070 - (f - boom) * 12 + (f - boom) ** 2 * 1.4), 1, () => poly([[-40, 0], [-24, -34], [-6, -8], [12, -40], [40, 0], [0, 28]], '#fff3dc', 7), d * (f - boom) * .15);
        const p = prog(f, boom, boom + 10);
        splat(bx + 18, 1440 - 462, .92, p);
        burst(460, 1060, 330, prog(f, boom, boom + 16));
        at(430, 560, pop(f, boom), () => words('BÉP!', 0, 0, 190, '#ffe45e', 34), -.1);
      }
    });
  }],
  // The first oven on sale: taller than a person, over 300 kg.
  [601, f => {
    const heavy = 689;
    const up = smooth(prog(f, 604, 668));
    const cam = camera([620, 1330, 1.6], [540, 960, 1.0], up);
    if (f >= heavy) { cam.z = 1 + pop(f, heavy) * .05 + (f - heavy) * .001; cam.r = pop(f, heavy) * .035; }
    shake(cam, f, 606, 18); shake(cam, f, heavy, 34, 14);
    lab(cam, f, 1360, '#d8b4a6');
    view(cam, 1, () => {
      const sink = f >= heavy ? pop(f, heavy, 6) * 55 : 0;
      if (f >= heavy) {
        ell(660, 1425, 340, 80, '#6d4226', 8);
        for (let i = 0; i < 7; i++) { const a = -.4 + i * .66; poly([[660 + Math.cos(a) * 300, 1425 + Math.sin(a) * 70], [660 + Math.cos(a + .12) * 400, 1425 + Math.sin(a + .1) * 110], [660 + Math.cos(a) * 480, 1425 + Math.sin(a) * 150]], null, 10, true); }
      }
      oven(660, 1420 + sink, .98, f);
      PERCY(200, 1440 - (f >= heavy ? Math.sin(prog(f, heavy, heavy + 14) * Math.PI) * 90 : 0), .92, { expr: f < heavy ? 'happy' : 'shock', arms: f < 640 ? 'hang' : f < heavy ? 'point' : 'flail', f });
      if (f >= heavy) { dust(430, 1430, 2.2, prog(f, heavy, heavy + 24), 3); dust(900, 1430, 2.2, prog(f, heavy, heavy + 24), 7); }
      if (f >= 640 && f < heavy) {
        limb([[975, 1420], [975, 488]], '#e8303a', 12);
        for (const y of [1420, 488]) limb([[945, y], [1005, y]], '#e8303a', 12);
        card(330, 520, pop(f, 640), ['CAO HƠN', '1,5 MÉT'], { w: 460 });
      }
      if (f >= heavy) card(540, 310, pop(f, heavy), ['HƠN 3 TẠ!'], { w: 640, size: 112, fill: '#ffe45e', rot: -.05 });
    });
  }],
], [93, 335, 601]);
