// 08. Mona Lisa bị trộm. Frames at 30 fps, locked to the voiceover's pauses.
HATS.beret = () => { ell(10, -112, 140, 52, '#4a3a5c', 8, -.06); ell(14, -168, 14, 14, '#4a3a5c', 6); };
HATS.bowler = () => { ell(0, -92, 152, 28, '#2f2430', 7); ctx.beginPath(); ctx.ellipse(0, -98, 104, 100, 0, Math.PI, TAU); ctx.closePath(); paint('#2f2430', 8); };
HATS.lady = col => { HATS.hair(); ell(0, -110, 176, 34, col, 7); ell(0, -142, 92, 46, col, 7); ell(66, -140, 24, 24, '#fff0c9', 5); };
Object.assign(LOOK, {
  thief: { shirt: '#f1ecdc', cloth: '#4a3a5c', hat: () => HATS.beret(), face: () => moustache() },
  gent: { shirt: '#4f6d8f', cloth: '#33405c', hat: () => HATS.bowler(), face: () => moustache() },
  lady: { shirt: '#c96a8a', cloth: '#7a3b5c', hat: () => HATS.lady('#e88aa6') },
  lady2: { shirt: '#6aa886', cloth: '#3d6b54', hat: () => HATS.lady('#8fd0a8') },
  boy: { shirt: '#e8903c', cloth: '#6d4226', hat: () => HATS.cap('#a8663c') },
  police: { shirt: '#2f3f6c', cloth: '#222b40', hat: () => HATS.shako('#2f3f6c'), face: () => moustache() },
});

// ---------- props ----------
function mona(x, y, s, { star_ = false, wink = false, frame = true } = {}) {
  at(x, y, s, () => {
    if (frame) { box(-200, -270, 400, 540, 18, '#e0a93a', 10); box(-172, -242, 344, 484, 8, '#c58a24', 6); }
    ctx.save(); ctx.beginPath(); ctx.rect(-158, -228, 316, 456); ctx.clip();
    ctx.fillStyle = '#9ab3a0'; ctx.fillRect(-158, -228, 316, 456);
    ell(-90, 20, 190, 90, '#8a8a58', 6); ell(110, 50, 190, 100, '#6f7c4c', 6);
    // hair, dress, neck, face
    ctx.beginPath(); ctx.moveTo(-105, 130); ctx.bezierCurveTo(-140, -200, 140, -200, 105, 130); ctx.closePath(); paint('#5a3626', 7);
    ctx.beginPath(); ctx.moveTo(-150, 240); ctx.bezierCurveTo(-130, 40, 130, 40, 150, 240); ctx.closePath(); paint('#3d4a3c', 7);
    poly([[-48, 78], [0, 128], [48, 78]], '#f4c394', 6);
    ell(0, -42, 76, 92, '#f4c394', 7);
    ctx.beginPath(); ctx.moveTo(-76, -52); ctx.quadraticCurveTo(-50, -150, 0, -128); ctx.quadraticCurveTo(50, -150, 76, -52); ctx.quadraticCurveTo(40, -108, 0, -108); ctx.quadraticCurveTo(-40, -108, -76, -52); ctx.closePath(); paint('#5a3626', 5);
    if (star_) { for (const d of [-1, 1]) box(d * 32 - 28, -66, 56, 34, 14, '#2f2430', 6); limb([[-6, -52], [6, -52]], INK, 6); }
    else {
      ell(-28, -50, 9, 11, INK, 0);
      if (wink) { ctx.beginPath(); ctx.arc(28, -46, 13, 1.1 * Math.PI, 1.9 * Math.PI); paint(null, 7); } else ell(28, -50, 9, 11, INK, 0);
    }
    ell(-44, -16, 15, 9, 'rgba(240,110,110,.5)', 0); ell(44, -16, 15, 9, 'rgba(240,110,110,.5)', 0);
    ctx.beginPath(); ctx.moveTo(-24, 6); ctx.quadraticCurveTo(4, 24, 28, 2); paint(null, 7);
    ell(-14, 190, 52, 26, '#f4c394', 6, -.15); ell(36, 182, 50, 24, '#f4c394', 6, .2);
    ctx.restore();
  });
}
function museum(cam, f, { wall = '#7f4a58', floor = 1300 } = {}) {
  view(cam, .6, () => {
    box(-600, -600, 2300, 3000, 0, wall, 0);
    for (let i = -2; i < 5; i++) box(i * 380 + 40, floor - 250, 300, 190, 12, 'rgba(0,0,0,.12)', 5);
    box(-600, 120, 2300, 40, 0, '#c58a24', 7);
    for (const [x, c] of [[-40, '#7fa6c4'], [1120, '#b9c47f']]) { box(x - 150, 380, 300, 400, 12, '#e0a93a', 9); box(x - 115, 415, 230, 330, 6, c, 6); }
  });
  view(cam, 1, () => { box(-600, floor, 2300, 1500, 0, '#b4774a', 8); for (let i = 1; i < 9; i++) poly([[-600, floor + i * i * 12 + i * 40], [1700, floor + i * i * 12 + i * 40]], null, 4, true); });
}
// The empty spot: pale rectangle and four pegs.
function emptySpot(x, y, s) {
  at(x, y, s, () => {
    box(-200, -270, 400, 540, 18, '#a86e7a', 6);
    for (const [dx, dy] of [[-150, -220], [150, -220], [-150, 220], [150, 220]]) { ell(dx, dy, 18, 18, '#8a909c', 6); limb([[dx, dy], [dx, dy + 26]], '#6c7482', 10); }
  });
}
function rope(y) {
  for (const x of [60, 380, 700, 1020]) { limb([[x, y], [x, y - 150]], '#e0a93a', 22); ell(x, y - 165, 24, 24, '#ffd24a', 6); }
  for (const x of [60, 380, 700]) { ctx.beginPath(); ctx.moveTo(x, y - 140); ctx.quadraticCurveTo(x + 160, y - 60, x + 320, y - 140); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = '#c23b3f'; ctx.stroke(); }
}
function paper(x, y, s, rot, head = 'MẤT TÍCH!') {
  at(x, y, s, () => {
    box(-220, -290, 440, 580, 10, '#f3ecd8', 8);
    words(head, 0, -228, 66, INK);
    poly([[-190, -180], [190, -180]], null, 7, true);
    mona(0, 20, .62, { frame: false });
    for (let i = 0; i < 4; i++) poly([[-180, 190 + i * 24], [i === 3 ? 60 : 180, 190 + i * 24]], null, 6, true);
  }, rot);
}
function closet(x, y, open, f, peek) {
  at(x, y, 1, () => {
    box(-175, -640, 350, 640, 14, '#6d4226', 10);
    box(-145, -605, 290, 590, 8, '#2a1a24', 7);
    if (open < 1) { const w = 290 * (1 - open); box(-145, -605, w, 590, 8, '#8a5a34', 8); ell(-145 + w - 28, -300, 14, 14, '#ffd24a', 5); }
    if (peek) { box(-105, -465, 210, 92, 22, '#2a1a24', 7); for (const d of [-1, 1]) { ell(d * 45, -419, 28, blink(f, 3) ? 5 : 30, '#fff', 5); if (!blink(f, 3)) ell(d * 45 + Math.sin(f * .2) * 11, -419, 11, 13, INK, 0); } }
  });
}
const night = a => { ctx.save(); ctx.fillStyle = `rgba(18,16,60,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); };
const camFlash = (f, i, x, y) => { const q = (f + i * 7) % 23; if (q < 5) at(x, y, 1 - q / 6, () => star(0, 0, 90, '#ffffff', 5), i); };
const KINDS = ['gent', 'lady', 'boy', 'lady2', 'gent'];

film([
  // Hook: people queueing to look at nothing.
  [0, f => {
    const cam = camera([540, 940, 1.16], [540, 960, 1.0], smooth(prog(f, 20, 70)));
    cam.z += f * .0004; shake(cam, f, 58, 16);
    museum(cam, f);
    view(cam, 1, () => {
      emptySpot(540, 640, 1.15);
      at(540, 640, 1 + Math.sin(f * .15) * .05, () => words('?', 0, 0, 260, '#fff0c9', 36));
      rope(1250);
      KINDS.forEach((k, i) => {
        const to = [130, 330, 540, 750, 950][i], q = easeOut(prog(f, i * 8 - 20, 40 + i * 8));
        person(lerp(to - 500, to, q), 1450 + (i % 2) * 40, .66, { kind: k, expr: f > 56 ? 'shock' : 'happy', arms: f > 56 && i % 2 === 0 ? 'cheek' : 'hang', walk: q < 1 ? f * .4 + i : null, f, seed: i });
      });
      if (f >= 58) card(540, 200, pop(f, 58), ['NGẮM... TƯỜNG?'], { w: 720, size: 76, rot: -.04 });
    });
  }],
  // 1911: a former worker walks in and hides.
  [106, f => {
    const hide = 241;
    const cam = camera([540, 900, 1.12], [540, 960, 1.0], easeOut(prog(f, 106, 150)));
    if (f < hide) cam.z += (f - 106) * .0005;
    if (f >= hide) { cam.x = lerp(540, 730, smooth(prog(f, hide, hide + 18))); cam.z = 1 + smooth(prog(f, hide, hide + 18)) * .22 + (f - hide) * .0008; }
    shake(cam, f, 256, 16);
    museum(cam, f);
    view(cam, 1, () => {
      mona(330, 640, .95);
      closet(860, 1330, f < 256 ? easeOut(prog(f, 236, 246)) : 1 - prog(f, 252, 257), f, f >= 262);
      if (f < 256) {
        const q = prog(f, 126, 230), into = smooth(prog(f, 241, 255));
        person(lerp(lerp(-180, 520, q), 860, into), lerp(1440, 1315, into), lerp(.95, .8, into), { kind: 'thief', expr: f < 200 ? 'happy' : 'smug', arms: 'hang', walk: (q > 0 && q < 1) || (into > 0 && into < 1) ? f * .42 : null, f, seed: 2 });
      }
      card(300, 250, pop(f, 122), ['NĂM 1911'], { w: 430 });
      if (f >= 178 && f < hide) card(740, 1020, pop(f, 178), ['THỢ CŨ', 'CỦA BẢO TÀNG'], { w: 470, size: 52, rot: .05 });
    });
    night(smooth(prog(f, 250, 275)) * .45);
  }],
  // Night: out of the closet, off with the painting.
  [284, f => {
    const grab = 340, leave = 378;
    const cam = camera([540, 960, 1.05], [520, 940, 1.12], prog(f, 284, leave));
    if (f >= leave) { cam.z = 1.12 - smooth(prog(f, leave, leave + 30)) * .12; cam.x = 520 + smooth(prog(f, leave, leave + 30)) * 20; }
    museum(cam, f, { wall: '#6d4050' });
    view(cam, 1, () => {
      if (f < grab) mona(330, 640, .95); else emptySpot(330, 640, .95);
      closet(900, 1330, easeOut(prog(f, 288, 298)), f, false);
      const q = smooth(prog(f, 298, 336)), out = prog(f, leave, 428);
      const x = f < leave ? lerp(900, 420, q) : lerp(420, 1340, out), walking = (q > 0 && q < 1) || f >= leave;
      person(x, 1440, .98, { kind: 'thief', expr: f < grab ? 'smug' : f < leave ? 'wink' : 'smug', arms: f < grab ? (q < 1 ? 'hang' : 'up') : 'hold', walk: walking ? f * .34 : null, f, seed: 2, tilt: walking ? Math.sin(f * .17) * .05 : 0 });
      if (f >= grab) mona(x + 5, lerp(700, 1262, easeOut(prog(f, grab, grab + 12))), lerp(.95, .42, easeOut(prog(f, grab, grab + 12))));
      if (f >= grab) burst(330, 640, 330, prog(f, grab, grab + 16));
      if (f >= leave + 4) at(x - 250, 900 + Math.sin(f * .2) * 10, pop(f, leave + 4), () => words('rón rén...', 0, 0, 70, '#fff0c9', 15), -.12);
    });
    night(.42);
    // torch-like glow on the thief
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(480, 1050, 40, 480, 1050, 640); g.addColorStop(0, 'rgba(255,210,120,.16)'); g.addColorStop(1, 'rgba(255,210,120,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }],
  // Her face on every newspaper; everyone gets curious.
  [430, f => {
    const curious = 495;
    if (f < curious) {
      const cam = camera([540, 960, 1.0], [540, 960, 1.1], prog(f, 430, curious));
      shake(cam, f, 446, 20);
      view(cam, 1, () => {
        box(-600, -600, 2300, 3000, 0, '#e8903c', 0);
        for (let i = 0; i < 18; i++) poly([[540, 860], [540 + Math.cos(i / 18 * TAU + f * .01) * 1900, 860 + Math.sin(i / 18 * TAU + f * .01) * 1900], [540 + Math.cos((i + .5) / 18 * TAU + f * .01) * 1900, 860 + Math.sin((i + .5) / 18 * TAU + f * .01) * 1900]], '#f2ab52', 0);
        for (const [i, x, y, r] of [[0, 150, 460, -.35], [1, 940, 520, .3], [2, 130, 1250, .22], [3, 950, 1230, -.25]]) { const k = easeOut(prog(f, 434 + i * 9, 448 + i * 9)); if (k > 0) paper(x, y, .72 * k, r + (1 - k) * 8, 'EXTRA!'); }
        const k = easeOut(prog(f, 432, 446));
        paper(540, 850, 1.45 * k, -.05 + (1 - k) * 9);
      });
    } else {
      const cam = camera([540, 1000, 1.14], [540, 960, 1.0], easeOut(prog(f, curious, curious + 24)));
      cam.z += (f - curious) * .0006;
      outdoors(cam, f, { hz: 1150 });
      view(cam, 1, () => {
        const spots = [[200, 1130, .66, 'lady'], [880, 1130, .66, 'gent'], [540, 1090, .6, 'lady2'], [310, 1450, .86, 'gent'], [770, 1450, .86, 'boy']];
        spots.forEach(([x, y, s, k], i) => {
          const t = curious + 2 + i * 12;
          person(x, y, s, { kind: k, expr: f < t ? 'flat' : 'shock', arms: 'hold', f, seed: i + 1 });
          paper(x, y - 205 * s, s * .36, Math.sin(f * .08 + i) * .05);
          if (f >= t) at(x + 120 * s, y - 640 * s + Math.sin(f * .2 + i) * 10, pop(f, t), () => words('?', 0, 0, 130 * s, '#ffe45e', 20), .15);
        });
        card(540, 330, pop(f, 520), ['NÀNG LÀ AI?'], { w: 620, rot: -.04 });
      });
    }
  }],
  // Two years later: caught in Italy, then a star's welcome.
  [576, f => {
    const caught = 618, parade = 667;
    if (f < caught) {
      const cam = camera([540, 960, 1.0], [540, 940, 1.08], prog(f, 576, caught));
      view(cam, 1, () => {
        box(-600, -600, 2300, 3000, 0, '#5b6b9c', 0);
        const year = f < 590 ? '1911' : f < 602 ? '1912' : '1913';
        box(260, 560, 560, 640, 30, '#fff6e6', 10); box(260, 560, 560, 150, 30, '#e8484c', 10);
        for (const x of [370, 710]) limb([[x, 520], [x, 610]], '#8a909c', 28);
        words(year, 540, 960, 200, INK);
        for (let i = 0; i < 3; i++) { const q = prog(f, 586 + i * 12, 606 + i * 12); if (q > 0 && q < 1) at(540 + q * 500, 900 + q * q * 900, 1, () => box(-250, -200, 500, 400, 16, '#fff6e6', 8), q * 1.6); }
      });
    } else if (f < parade) {
      const cam = camera([540, 960, 1.18], [540, 960, 1.04], easeOut(prog(f, caught, caught + 14)));
      shake(cam, f, 620, 24);
      outdoors(cam, f, { light: 'gold', hz: 1150 });
      view(cam, 1, () => {
        person(340, 1450, 1.02, { kind: 'thief', expr: 'shock', arms: 'up', f, seed: 2 });
        mona(340, 1230, .38);
        person(lerp(1300, 760, easeOut(prog(f, caught, caught + 12))), 1450, 1.12, { kind: 'police', expr: 'strain', arms: 'point', f, seed: 6 });
        card(540, 330, pop(f, 621), ['BỊ BẮT Ở Ý!'], { w: 640, size: 86, fill: '#ffe3e0', rot: -.05 });
      });
    } else {
      const cam = camera([540, 1020, 1.14], [540, 940, 1.0], smooth(prog(f, parade, parade + 40)));
      cam.z += (f - parade) * .0006;
      museum(cam, f, { wall: '#8a4a5c' });
      view(cam, 1, () => {
        poly([[330, 1300], [750, 1300], [1120, 2100], [-40, 2100]], '#c23b3f', 8);
        const hop = Math.abs(Math.sin(f * .22)) * 24;
        person(310, 1440 - hop, .8, { kind: 'police', expr: 'happy', arms: 'up', f, seed: 6 });
        person(770, 1440 - hop, .8, { kind: 'gent', expr: 'happy', arms: 'up', f, seed: 7 });
        mona(540, 720 - hop, 1.05, { wink: f > 700 });
        for (const [x, k, i] of [[90, 'lady', 0], [995, 'lady2', 1]]) person(x, 1350, .68, { kind: k, expr: 'happy', arms: 'up', f, seed: i + 3 });
        for (let i = 0; i < 6; i++) camFlash(f, i, [140, 940, 210, 870, 100, 980][i], [430, 520, 880, 920, 650, 760][i]);
        confetti(f, parade + 2, 44);
      });
    }
  }],
  // The twist: fame by being stolen.
  [740, f => {
    const punch = 812;
    const cam = camera([540, 960, 1.0], [540, 880, 1.14], smooth(prog(f, 744, punch)));
    if (f >= punch) { cam.z = 1.14 + pop(f, punch) * .12 + (f - punch) * .0012; cam.r = pop(f, punch) * .05; }
    shake(cam, f, punch, 28, 10);
    museum(cam, f, { wall: f < punch ? '#6d4a78' : '#a8506a' });
    view(cam, 1, () => {
      if (f >= punch) for (let i = 0; i < 14; i++) { const a = i / 14 * TAU + f * .02; poly([[540, 700], [540 + Math.cos(a) * 900, 700 + Math.sin(a) * 900], [540 + Math.cos(a + .2) * 900, 700 + Math.sin(a + .2) * 900]], 'rgba(255,228,94,.35)', 0); }
      mona(540, 640, 1.08, { star_: f >= punch });
      rope(1140);
      const n = Math.floor(lerp(2, 9, prog(f, 748, 806)));
      [[170, 1290, 'lady'], [910, 1290, 'gent'], [390, 1330, 'boy'], [700, 1330, 'lady2'], [50, 1380, 'gent'], [1030, 1380, 'lady'], [260, 1420, 'lady2'], [830, 1420, 'boy'], [545, 1420, 'gent']].slice(0, n)
        .forEach(([x, y, k], i) => person(x, y, .6, { kind: k, expr: f >= punch ? 'shock' : 'happy', arms: i % 2 ? 'up' : 'hold', f, seed: i }));
      for (let i = 0; i < 5; i++) if (f >= 790) camFlash(f, i, [170, 910, 120, 960, 800][i], [520, 470, 960, 1000, 300][i]);
    });
    if (f >= punch) card(540, 190, pop(f, punch), ['SIÊU SAO!'], { w: 560, size: 96, rot: -.05 });
  }],
], [106, 430, 576]);
