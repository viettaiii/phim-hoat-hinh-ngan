// 03. Món mầm đá. Frames at 30 fps, locked to the voiceover's pauses.
function dish(x, y, s, kind) {
  at(x, y, s, () => {
    ell(0, 0, 130, 36, '#eef4ff', 7);
    if (kind === 0) { ell(0, -26, 90, 32, '#e8903c', 7); poly([[80, -26], [130, -58], [128, 6]], '#e8903c', 7); ell(-52, -34, 8, 8, INK, 0); }
    else if (kind === 1) { ell(-8, -42, 70, 50, '#c97b34', 7); limb([[45, -55], [100, -92]], '#fff6e6', 14); }
    else if (kind === 2) { for (let i = 0; i < 6; i++) ell(-60 + (i % 3) * 60, -22 - Math.floor(i / 3) * 40, 32, 28, ['#6cc48a', '#f59ba8', '#ffd24a'][i % 3], 6); }
    else { for (let i = 0; i < 7; i++) ell(-60 + i * 20, -22 - (i % 2) * 20, 28, 18, '#5e9c4a', 5, i); }
  });
}
function table(y, x0 = -80, w = 1240) { box(x0, y, w, 70, 20, '#8a3b34', 10); box(x0 + 40, y + 60, w - 80, 800, 10, '#6d2c2a', 10); }
function flames(x, y, s, f) { at(x, y, s, () => { for (let i = -3; i <= 3; i++) { const h = 90 + Math.sin(f * .6 + i * 2) * 35; poly([[i * 52 - 34, 0], [i * 52 + Math.sin(f * .4 + i) * 12, -h], [i * 52 + 34, 0]], '#ff8a2a', 7); poly([[i * 52 - 16, 0], [i * 52, -h * .55], [i * 52 + 16, 0]], '#ffe45e', 0); } limb([[-200, 18], [200, 18]], '#6d4226', 34); }); }
function pot(x, y, s, f) {
  at(x, y, s, () => {
    for (let i = 0; i < 6; i++) stone(-170 + i * 68, -285 - (i % 2) * 28, .8, i);
    ctx.beginPath(); ctx.moveTo(-250, -280); ctx.bezierCurveTo(-300, 20, 300, 20, 250, -280); ctx.closePath(); paint('#4d535e', 10);
    box(-275, -300, 550, 44, 20, '#6c7482', 9);
    for (let i = 0; i < 6; i++) { const q = ((f + i * 9) % 40) / 40; ctx.save(); ctx.globalAlpha = (1 - q) * .75; ell(-160 + i * 64 + Math.sin(q * 6) * 24, -360 - q * 300, 30 + q * 50, 26 + q * 40, '#fff', 0); ctx.restore(); }
  });
}
const LORD = (x, y, s, o) => person(x, y, s, { kind: 'lord', ...o });

film([
  // Hook: a lord waiting to eat a rock.
  [0, f => {
    const cam = camera([540, 980, 1.22], [540, 960, 1.0], smooth(prog(f, 20, 70)));
    cam.z += f * .0004; shake(cam, f, 70, 14);
    hall(cam, f, 1330);
    view(cam, 1, () => {
      LORD(540, 1480, 1.45, { expr: f < 70 ? 'happy' : 'smug', arms: 'hold', noLegs: true, f, seed: 1, tilt: Math.sin(f * .1) * .05 });
      table(1300);
      ell(540, 1295, 230, 54, '#eef4ff', 8); stone(540, 1230, 1.7, 1, Math.sin(f * .07) * .03);
      for (const d of [-1, 1]) limb([[540 + d * 300, 1230], [540 + d * 340 + Math.sin(f * .3) * 10, 1010]], '#d9b36a', 18);
      for (let i = 0; i < 5; i++) { const q = ((f + i * 13) % 45) / 45; at(380 + i * 80, 1130 - q * 90, Math.sin(q * Math.PI), () => star(0, 0, 26, '#fff6a0', 5), q * 3); }
      if (f >= 70) card(800, 430, pop(f, 70), ['MẦM ĐÁ?'], { w: 440, rot: .08 });
    });
  }],
  // A banquet that no longer tastes of anything.
  [128, f => {
    const bored = 218;
    const cam = camera([540, 1150, 1.2], [540, 960, 1.0], smooth(prog(f, 132, 200)));
    if (f >= bored) cam.z = 1 + pop(f, bored) * .08;
    hall(cam, f, 1330, '#d99a6a');
    view(cam, 1, () => {
      LORD(540, 1300, 1.25, { expr: f < bored ? 'flat' : 'sad', arms: f < bored ? 'cheek' : 'cross', noLegs: true, f, seed: 1, tilt: f < bored ? Math.sin(f * .08) * .08 : .16 });
      table(1180);
      [[170, 1180, 0], [420, 1195, 1], [700, 1190, 2], [920, 1180, 3], [260, 1330, 2], [800, 1340, 0], [540, 1390, 3]].forEach(([x, y, k], i) => dish(x, y - (1 - pop(f, 133 + i * 6)) * 500, .95, k));
      if (f >= bored) { bubble(830, 640, pop(f, bored), 'Ngán quá!', 72); at(300, 700 + Math.sin(f * .15) * 12, pop(f, bored + 8), () => words('haizz', 0, 0, 70, '#fff', 14), -.15); }
    });
  }],
  // Quỳnh promises stone sprouts.
  [270, f => {
    const reveal = 349;
    const cam = camera([540, 960, 1.0], [560, 960, 1.07], prog(f, 270, 395));
    shake(cam, f, reveal, 18);
    hall(cam, f, 1350);
    view(cam, 1, () => {
      LORD(250, 1340, .85, { expr: f < reveal ? 'flat' : 'shock', arms: f < reveal ? 'cross' : 'cheek', f, seed: 1 });
      const bow = Math.sin(prog(f, 292, 325) * Math.PI) * .3;
      person(lerp(1350, 720, easeOut(prog(f, 270, 292))), 1470, 1.05, { kind: 'quynh', expr: f < reveal ? 'smug' : 'wink', arms: f < reveal ? 'hang' : 'hold', f, seed: 3, tilt: -bow });
      if (f >= reveal) { at(770, 1245, pop(f, reveal), () => { ell(0, 50, 170, 34, '#ffd24a', 8); stone(0, 0, 1.4, 0); limb([[0, -75], [-8, -125], [-40, -150]], '#5e9c4a', 14); ell(-55, -155, 34, 18, '#7fc45a', 6, .4); }); burst(770, 1180, 260, prog(f, reveal, reveal + 18)); card(540, 520, pop(f, reveal + 2), ['MÓN LẠ:', 'MẦM ĐÁ'], { w: 600, size: 90 }); }
    });
  }],
  // Boiling from morning to evening, then a rumbling belly.
  [395, f => {
    const still = 463, belly = 514;
    if (f < belly) {
      const t = prog(f, 398, still), close = f >= still;
      const cam = close ? camera([540, 1050, 1.45], [540, 1040, 1.6], prog(f, still, belly)) : camera([540, 960, 1.0], [540, 970, 1.06], t);
      shake(cam, f, still, 16);
      view(cam, .3, () => { const k = smooth(t), mix = (a, b) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], k)))})`, g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, mix([110, 190, 240], [100, 75, 140])); g.addColorStop(1, mix([215, 240, 255], [255, 170, 100])); ctx.fillStyle = g; ctx.fillRect(-600, -600, 2300, 3000); ell(150 + t * 780, 520 - Math.sin(t * Math.PI) * 260, 80, 80, '#fff1a6', 7); });
      view(cam, 1, () => {
        ground(1150, t > .6);
        flames(540, 1500, 1.4, f); pot(540, 1450, 1.15, f);
        person(930, 1600, .7, { kind: 'cook', expr: close ? 'sad' : 'strain', arms: 'hold', f, seed: 5 });
        if (close) at(540, 780, pop(f, still + 4), () => { for (let i = -1; i <= 1; i++) ell(i * 110, 0, 30, 30, '#fff0c9', 9); });
        else card(260, 360, pop(f, 400), [t < .5 ? 'SÁNG' : 'CHIỀU'], { w: 340 });
      });
    } else {
      const cam = camera([540, 1000, 1.05], [540, 1050, 1.2], prog(f, belly, 586));
      for (let i = 0; i < 4; i++) shake(cam, f, 517 + i * 14, 22, 8);
      hall(cam, f, 1350, '#c98a6a');
      view(cam, 1, () => {
        LORD(540, 1640, 1.6, { expr: 'strain', arms: 'hold', f, seed: 1, tilt: Math.sin(f * .45) * .06 });
        for (let i = 0; i < 4; i++) { const p = prog(f, 517 + i * 14, 537 + i * 14); if (p > 0 && p < 1) { ctx.beginPath(); ctx.arc(540, 1250, 120 + p * 360, 0, TAU); ctx.lineWidth = 14 * (1 - p) + 2; ctx.strokeStyle = '#fff0c9'; ctx.stroke(); at(i % 2 ? 860 : 220, 1100 - i * 60, back(clamp(p * 3)), () => words('ỌC ỌC', 0, 0, 84, '#ffe45e', 18), i % 2 ? .2 : -.2); } }
      });
    }
  }],
  // Starving; Quỳnh brings rice and a jar.
  [586, f => {
    const serve = 668, label = 755;
    if (f < serve) {
      const cam = camera([540, 960, 1.14], [540, 960, 1.02], easeOut(prog(f, 586, 620)));
      shake(cam, f, 594, 16);
      hall(cam, f, 1250, '#b57a6a');
      view(cam, 1, () => {
        LORD(540, 1480, 1.35, { expr: f < 624 ? 'sad' : 'shock', arms: f < 624 ? 'hang' : 'point', f, seed: 1, tilt: .3 + Math.sin(f * .12) * .06 });
        if (f < 624) bubble(300, 580, pop(f, 592), 'Đói quá!', 84); else bubble(330, 560, pop(f, 626), 'Cho ăn tạm!', 74);
        for (let i = 0; i < 3; i++) at(700 + i * 90, 760 - i * 60 + Math.sin(f * .2 + i) * 14, 1, () => star(0, 0, 30, '#ffe45e', 5), f * .1 + i);
      });
    } else if (f < label) {
      const cam = camera([540, 960, 1.0], [540, 1020, 1.08], prog(f, serve, label));
      hall(cam, f, 1350);
      view(cam, 1, () => {
        person(lerp(-200, 330, easeOut(prog(f, serve, serve + 20))), 1230, 1.05, { kind: 'quynh', expr: 'happy', arms: 'point', noLegs: true, f, seed: 3 });
        LORD(850, 1230, .95, { expr: 'shock', arms: 'up', noLegs: true, f, seed: 1 });
        table(1220);
        bowl(400, 1280 - (1 - pop(f, 686)) * 400, 1.25);
        jar(750, 1290 - (1 - pop(f, 710)) * 500, .95, '? ? ?', f, 54);
      });
    } else {
      const cam = camera([540, 1000, 1.25], [540, 1000, 1.05], easeOut(prog(f, label, label + 14)));
      cam.z += (f - label) * .001; shake(cam, f, label, 22);
      hall(cam, f, 1350, '#d99a6a');
      view(cam, 1, () => {
        jar(540, 1360, 2.1, 'ĐẠI PHONG', f, 42);
        burst(540, 1090, 520, prog(f, label, label + 18));
        for (let i = 0; i < 6; i++) { const q = ((f + i * 11) % 40) / 40; at([150, 930, 240, 860, 120, 960][i], [700, 760, 1000, 1080, 1300, 1330][i], Math.sin(q * Math.PI), () => star(0, 0, 40, '#fff6a0', 6), q * 3); }
      });
    }
  }],
  // Bowl after bowl.
  [795, f => {
    const praise = 836;
    const cam = camera([540, 960, 1.1], [540, 960, 1.0], easeOut(prog(f, 795, 815)));
    shake(cam, f, praise, 20);
    hall(cam, f, 1350);
    view(cam, 1, () => {
      LORD(430, 1330, 1.35, { expr: f < praise ? 'happy' : 'wink', arms: f < praise ? 'hold' : 'thumb', noLegs: true, f: f * (f < praise ? 4 : 1), seed: 1, tilt: f < praise ? Math.sin(f * .9) * .09 : -.08 });
      table(1250);
      for (let i = 0; i < 5; i++) if (f >= 798 + i * 7) bowl(900, 1280 - i * 62 - (1 - pop(f, 798 + i * 7, 6)) * 120, .85, 0);
      bowl(450, 1330, 1.15, f < praise ? 1 - ((f - 795) % 12) / 14 : 0);
      for (let i = 0; i < 14; i++) { const q = ((f + i * 5) % 22) / 22; if (f < praise) ell(450 + (rnd(i) - .5) * 600 * q, 1150 - Math.sin(q * Math.PI) * 260, 9, 15, '#fff', 4, q * 9); }
      if (f >= praise) { card(560, 500, pop(f, praise), ['NGON NHẤT ĐỜI!'], { w: 780, size: 80, rot: -.05 }); confetti(f, praise, 36); }
    });
  }],
  // It was just soy paste.
  [897, f => {
    const truth = 945;
    const cam = camera([540, 960, 1.0], [540, 980, 1.1], prog(f, 897, truth));
    if (f >= truth) { cam.z = 1.1 + pop(f, truth) * .1 + (f - truth) * .0016; cam.r = pop(f, truth) * .05; }
    shake(cam, f, truth, 28, 10);
    hall(cam, f, 1350, f < truth ? '#a8708a' : '#e9b86a');
    view(cam, 1, () => {
      LORD(230, 1340, .95, { expr: f < truth ? 'happy' : 'shock', arms: f < truth ? 'hang' : 'cheek', f, seed: 1 });
      person(870, 1340, .95, { kind: 'quynh', expr: f < truth ? 'smug' : 'wink', arms: f < truth ? 'cross' : 'thumb', f, seed: 3 });
      jar(540, 1420, 1.5, f < truth ? 'ĐẠI PHONG' : 'TƯƠNG', f, f < truth ? 42 : 66);
      if (f >= truth) { burst(540, 1220, 420, prog(f, truth, truth + 16)); at(540, 540, pop(f, truth), () => words('!!!', 0, 0, 210, '#ffe45e', 32), Math.sin(f * .3) * .08); }
      else at(540, 620 + Math.sin(f * .15) * 16, pop(f, 899), () => words('?', 0, 0, 230, '#fff0c9', 30));
    });
  }],
], [128, 395, 586]);
