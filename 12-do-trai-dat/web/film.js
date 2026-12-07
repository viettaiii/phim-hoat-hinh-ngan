// 12. Đo Trái Đất bằng một cái bóng. Frames at 30 fps, locked to the voiceover's pauses.
const A = TAU / 50; // 1/50 of a circle = 7.2 degrees
LOOK.greek = {
  shirt: '#f4f1e8', cloth: '#b9895a',
  hat: () => { for (let i = -3; i <= 3; i++) ell(i * 38, -112 + i * i * 6, 34, 32, '#cfcbd6', 6); },
  face: () => { ctx.beginPath(); ctx.moveTo(-92, 55); ctx.quadraticCurveTo(-80, 190, 0, 192); ctx.quadraticCurveTo(80, 190, 92, 55); ctx.quadraticCurveTo(0, 130, -92, 55); ctx.closePath(); paint('#cfcbd6', 7); for (const d of [-1, 1]) limb([[d * 6, 42], [d * 50, 52]], '#cfcbd6', 14); },
};
const ERA = (x, y, s, o) => person(x, y, s, { kind: 'greek', ...o });
function heaven(top, bottom) { const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, top); g.addColorStop(1, bottom); ctx.fillStyle = g; ctx.fillRect(-900, -900, 2900, 3800); }
function night(f) { heaven('#1d2150', '#4a3f7a'); for (let i = 0; i < 60; i++) ell(rnd(i) * 1500 - 200, rnd(i + 99) * 2100 - 100, 4 + Math.sin(f * .15 + i) * 2, 4, '#fff6c9', 0); }
function sun(x, y, r, f) {
  at(x, y, 1, () => {
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + f * .01; limb([[Math.cos(a) * r * 1.3, Math.sin(a) * r * 1.3], [Math.cos(a) * r * 1.65, Math.sin(a) * r * 1.65]], '#ffd24a', r * .14); }
    ell(0, 0, r, r, '#ffe45e', 8);
  });
}
function sand(hz) { box(-900, hz, 2900, 1800, 0, '#e8bd6a', 8); for (let i = 0; i < 40; i++) ell(rnd(i + 3) * 1600 - 250, hz + 40 + rnd(i + 7) * 700, 20, 6, '#d3a553', 0); }
function pole(x, base, h) { limb([[x, base], [x, base - h]], '#8a5a34', 30); ell(x, base - h, 24, 24, '#ffd24a', 7); }
function column(x, base, s) { at(x, base, s, () => { box(-50, -420, 100, 420, 8, '#f1e3c4', 8); for (const d of [-20, 20]) poly([[d, -400], [d, -20]], null, 5, true); box(-75, -460, 150, 48, 10, '#f1e3c4', 8); box(-70, -30, 140, 34, 8, '#d8c49a', 8); }); }
function lighthouse(x, base, s, f) { at(x, base, s, () => { box(-90, -260, 180, 260, 8, '#efdcb2', 8); box(-62, -440, 124, 185, 8, '#efdcb2', 8); box(-40, -540, 80, 105, 8, '#efdcb2', 8); ell(0, -570, 34 + Math.sin(f * .3) * 6, 44, '#ff9b3a', 7); }); }
function pyramid(x, base, w) { poly([[x - w, base], [x, base - w * .9], [x + w, base]], '#d79c4e', 8); poly([[x, base - w * .9], [x + w * .25, base]], null, 6, true); }
function sunArrow(x, y0, y1, col = '#ffd24a') { limb([[x, y0], [x, y1 - 24]], col, 12); poly([[x - 24, y1 - 38], [x, y1], [x + 24, y1 - 38]], col, 6); }
function dash(x0, y0, x1, y1, col = '#fff', w = 8) { ctx.save(); ctx.setLineDash([26, 20]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }
// Globe with simple land shapes.
function globe(x, y, r, spin = 0) {
  ell(x, y, r, r, '#4aa8d8', 10);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 5, 0, TAU); ctx.clip();
  for (const [u, v, a, b] of [[-.5, -.35, .38, .26], [.15, -.05, .3, .45], [.8, .35, .34, .24], [-.9, .45, .32, .2], [.55, -.6, .26, .16]]) {
    const dx = ((u + spin + 1.4) % 2.8) - 1.4; ell(x + dx * r, y + v * r, a * r, b * r, '#7fc45a', 6);
  }
  ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
}
// Fifty equal slices; the first `n` are lit, slice 0 sits just left of the top.
function slices(x, y, r, n) {
  for (let i = 0; i < 50; i++) {
    const a0 = -TAU / 4 - A + i * A;
    if (i < n) { ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a0, a0 + A); ctx.closePath(); ctx.fillStyle = i % 2 ? '#ffb23a' : '#ffe45e'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a0) * r, y + Math.sin(a0) * r); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(59,31,63,.75)'; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
}
// Side view of the curved ground: parallel rays, Syene at the top, Alexandria 7.2 degrees away.
function section(f, { R = 1900, cy = 3000, h = 420, k = 1, angle = false } = {}) {
  const cx = 600;
  ell(cx, cy, R, R, '#e8bd6a', 10);
  const spot = a => ({ b: [cx - R * Math.sin(a), cy - R * Math.cos(a)], t: [cx - (R + h) * Math.sin(a), cy - (R + h) * Math.cos(a)] });
  const s = spot(0), al = spot(A);
  for (const x of [al.t[0] - 150, al.t[0], s.t[0], s.t[0] + 150, s.t[0] + 300]) sunArrow(x, 250, al.t[1] - 60 + Math.sin(f * .2 + x) * 8);
  for (const p of [s, al]) limb([p.b, p.t], '#8a5a34', 24), ell(p.t[0], p.t[1], 20, 20, '#ffd24a', 6);
  // shadow at Alexandria: the vertical ray through the stick top meets the tangent ground
  const sx = al.b[0] - h * Math.sin(A), sy = al.b[1] + h * Math.sin(A) * Math.tan(A);
  dash(al.t[0], al.t[1] - 200, sx, sy, '#fff6c9', 6);
  limb([al.b, [lerp(al.b[0], sx, k), lerp(al.b[1], sy, k)]], '#3b1f3f', 16);
  if (angle) {
    ctx.beginPath(); ctx.moveTo(al.t[0], al.t[1]); ctx.arc(al.t[0], al.t[1], 230, TAU / 4, TAU / 4 - A, true); ctx.closePath(); ctx.fillStyle = '#e8484c'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  }
  return { s, al };
}

film([
  // Hook: a man, a stick, and the whole Earth.
  [0, f => {
    const cam = camera([540, 900, 1.2], [540, 960, 1.0], smooth(prog(f, 30, 80)));
    cam.z += f * .0004; shake(cam, f, 58, 14);
    view(cam, .3, () => night(f));
    view(cam, 1, () => {
      globe(540, 1750, 760, f * .003);
      limb([[690, 1000], [750 + 110 * smooth(prog(f, 52, 100)), 1015 + 15 * smooth(prog(f, 52, 100))]], '#3b1f3f', 22);
      pole(690, 1000, 420);
      ERA(360, 1060, .82, { expr: f < 100 ? 'smug' : 'wink', arms: f < 100 ? 'point' : 'thumb', f, seed: 1 });
      sun(190, 330, 95, f);
      if (f >= 98) card(640, 420, pop(f, 98), ['ĐO CẢ', 'TRÁI ĐẤT!'], { w: 520, size: 82, rot: .06 });
    });
  }],
  // Syene at noon: the sun is straight overhead.
  [141, f => {
    const close = smooth(prog(f, 240, 285));
    const cam = camera([540, 960, 1.0], [540, 1050, 1.18], close);
    cam.z += (f - 141) * .0003;
    view(cam, .3, () => { heaven('#4fb3ee', '#d9f2ff'); });
    view(cam, .6, () => { pyramid(180, 1230, 220); pyramid(980, 1230, 160); });
    view(cam, 1, () => {
      sand(1230);
      palm(120, 1300, .85, f, 3); palm(990, 1320, .7, f, 8);
      sun(540, lerp(640, 450, smooth(prog(f, 183, 215))), 105, f);
      ell(540, 1390, 34, 12, '#3b1f3f', 0);
      pole(540, 1390, 560);
      ERA(830, 1420, .6, { expr: f < 300 ? 'flat' : 'shock', arms: f < 300 ? 'hang' : 'cheek', f, seed: 2 });
      if (f >= 183 && f < 250) card(790, 780, pop(f, 183), ['GIỮA TRƯA'], { w: 440, size: 66, fill: '#ffe45e' });
      if (f >= 262) for (const x of [420, 540, 660]) sunArrow(x, 660, 760 + Math.sin(f * .3 + x) * 10);
      if (f >= 300) card(325, 1180, pop(f, 300), ['KHÔNG BÓNG!'], { w: 370, size: 48 });
    });
    card(215, 620, pop(f, 148), ['SYENE'], { w: 300, size: 68 });
  }],
  // Alexandria, same moment: a short shadow, 7.2 degrees.
  [335, f => {
    const zoom = smooth(prog(f, 416, 450));
    const cam = camera([540, 960, 1.0], [540, 1080, 1.18], zoom);
    shake(cam, f, 418, 14);
    view(cam, .3, () => heaven('#6fb0e6', '#ffe6c2'));
    view(cam, .6, () => { lighthouse(900, 1230, 1.1, f); column(130, 1240, .9); column(320, 1240, .9); });
    view(cam, 1, () => {
      sand(1230);
      // sun 7.2 degrees off the vertical, shadow = height x tan(7.2)
      const h = 560, sx = 540, base = 1390, len = h * Math.tan(A) * smooth(prog(f, 413, 440));
      sun(sx - (base - h - 470) * Math.tan(A), 470, 105, f);
      limb([[sx, base], [sx + len + 1, base]], '#3b1f3f', 24);
      pole(sx, base, h);
      if (f >= 428) { dash(sx, base - h, sx + len, base, '#e8484c', 9); card(820, 1290, pop(f, 430), ['CÓ BÓNG!'], { w: 340, size: 60, fill: '#ffe45e' }); }
      ERA(230, 1420, .6, { expr: f < 418 ? 'happy' : 'shock', arms: f < 418 ? 'hang' : 'point', f, seed: 2 });
      if (f < 364) card(540, 760, pop(f, 338), ['CÙNG LÚC ĐÓ'], { w: 560, size: 70 });
    });
    card(230, 580, pop(f, 364), ['ALEXANDRIA'], { w: 390, size: 52 });
  }],
  // He thinks: on flat ground both sticks would behave the same.
  [472, f => {
    const flat = 536, bend = 578;
    if (f < flat) {
      const cam = camera([540, 960, 1.0], [540, 940, 1.14], prog(f, 472, flat));
      view(cam, .5, () => { bricks(-600, -600, 2300, 3000, '#d9b57e'); column(110, 1500, 1.7); column(970, 1500, 1.7); });
      view(cam, 1, () => {
        ERA(540, 1560, 1.5, { expr: 'smug', arms: 'cheek', f, seed: 1, noLegs: true, tilt: Math.sin(f * .09) * .06 });
        card(540, 420, pop(f, 480), ['ERATOSTHENES'], { w: 700, size: 74 });
        at(850, 660 + Math.sin(f * .2) * 14, pop(f, 500), () => words('?', 0, 0, 200, '#ffe45e', 30), .15);
      });
    } else {
      const k = smooth(prog(f, bend, bend + 18));
      const cam = camera([540, 960, 1.04], [540, 960, 1.0], easeOut(prog(f, flat, flat + 14)));
      cam.z += (f - flat) * .0007; shake(cam, f, bend, 16);
      view(cam, .3, () => heaven('#4fb3ee', '#d9f2ff'));
      view(cam, 1, () => {
        // ground: flat first, then curved; sticks stay perpendicular to it
        const R = 900, cx = 540, top = 1150, bow = k * .34;
        const spot = (u, h) => { if (bow < .001) return { b: [cx + u, top], t: [cx + u, top - h], a: 0 }; const rad = R * .34 / bow, a = u / rad; return { b: [cx + Math.sin(a) * rad, top + rad - Math.cos(a) * rad], t: [cx + Math.sin(a) * (rad + h), top + rad - Math.cos(a) * (rad + h)], a }; };
        const pts = []; for (let u = -640; u <= 640; u += 40) pts.push(spot(u, 0).b);
        poly([...pts, [1300, 2600], [-220, 2600]], '#e8bd6a', 9);
        for (const u of [-270, 0, 270]) for (const d of [-60, 60]) sunArrow(cx + u + d, 560, 720 + Math.sin(f * .2 + u + d) * 8);
        for (const u of [0, -270]) {
          const p = spot(u, 250);
          if (p.a) { // shadow where the vertical ray through the top meets the tangent ground
            const t = 250 * Math.sin(p.a) / Math.cos(p.a);
            limb([p.b, [p.b[0] + t * Math.cos(p.a), p.b[1] + t * Math.sin(p.a)]], '#3b1f3f', 18);
          }
          limb([p.b, p.t], '#8a5a34', 26); ell(p.t[0], p.t[1], 22, 22, '#ffd24a', 6);
        }
        card(540, 380, pop(f, flat + 2), [f < bend ? 'NẾU ĐẤT PHẲNG?' : 'ĐẤT PHẢI CONG!'], { w: 760, size: 76, fill: f < bend ? '#fff0c9' : '#ffe45e' });
        if (f < bend && f >= flat + 14) at(540, 510, pop(f, flat + 14), () => words('bóng giống hệt nhau', 0, 0, 62, '#fff0c9', 14));
        ERA(880, 1500 + k * 40, .5, { expr: f < bend ? 'flat' : 'wink', arms: f < bend ? 'cross' : 'thumb', f, seed: 1 });
      });
    }
  }],
  // The angle of the shadow is 1/50 of a circle.
  [626, f => {
    const pie = 668;
    if (f < pie) {
      const cam = camera([540, 960, 1.0], [470, 1040, 1.18], smooth(prog(f, 628, 662)));
      view(cam, .3, () => heaven('#4fb3ee', '#d9f2ff'));
      view(cam, 1, () => {
        const { s, al } = section(f, { angle: f >= 636 });
        card(al.b[0] - 120, al.b[1] + 190, pop(f, 630), ['Alexandria'], { w: 350, size: 56 });
        card(s.b[0] + 180, s.b[1] + 110, pop(f, 634), ['Syene'], { w: 250, size: 56 });
        if (f >= 640) at(al.t[0] - 125, al.t[1] + 190, pop(f, 640), () => words('GÓC?', 0, 0, 76, '#ffe45e', 18));
      });
    } else {
      const cam = camera([540, 960, 1.08], [540, 960, 1.0], easeOut(prog(f, pie, pie + 16)));
      cam.z += (f - pie) * .0005; shake(cam, f, pie, 14);
      view(cam, .3, () => night(f));
      view(cam, 1, () => {
        const x = 540, y = 1020, r = 440;
        globe(x, y, r, .2); slices(x, y, r, 1);
        // the lit slice, pulled out and labelled
        const out = pop(f, pie + 10) * 90, mid = -TAU / 4 - A / 2;
        at(x + Math.cos(mid) * out, y + Math.sin(mid) * out, 1, () => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -TAU / 4 - A, -TAU / 4); ctx.closePath(); paint('#ffe45e', 8); });
        card(540, 330, pop(f, pie + 4), ['1/50 VÒNG TRÒN'], { w: 760, size: 80, fill: '#ffe45e' });
        ERA(140, 1500, .5, { expr: 'happy', arms: 'point', f, seed: 1 });
      });
    }
  }],
  // Distance x 50 = the whole way round.
  [733, f => {
    const full = 799, n = Math.round(lerp(1, 50, smooth(prog(f, 752, full))));
    const cam = camera([540, 960, 1.0], [540, 960, 1.06], prog(f, 733, 864));
    shake(cam, f, full, 22);
    view(cam, .3, () => night(f));
    view(cam, 1, () => {
      const x = 540, y = 1040, r = 420;
      globe(x, y, r, .2 + (f - 733) * .002); ctx.save(); ctx.globalAlpha = .8; slices(x, y, r, n); ctx.restore();
      const a1 = -TAU / 4 - A + n * A;
      ctx.beginPath(); ctx.arc(x, y, r + 36, -TAU / 4 - A, a1); ctx.lineWidth = 26; ctx.strokeStyle = '#e8484c'; ctx.stroke();
      card(540, 350, pop(f, 737), [f < full ? `× ${n}` : 'CẢ VÒNG TRÁI ĐẤT!'], { w: f < full ? 420 : 880, size: f < full ? 110 : 76, fill: '#fff0c9' });
      if (f >= full) { burst(x, y, 620, prog(f, full, full + 20)); confetti(f, full, 40); }
      ERA(940, 1500, .5, { expr: f < full ? 'smug' : 'happy', arms: f < full ? 'point' : 'up', f, seed: 1 });
    });
  }],
  // No need to sail around the world; just notice a stick.
  [862, f => {
    const stick = 926;
    if (f < stick) {
      const cam = camera([540, 960, 1.06], [540, 960, 1.0], prog(f, 862, stick));
      view(cam, .3, () => night(f));
      view(cam, 1, () => {
        const x = 540, y = 1030, r = 360, a = -TAU / 4 + (f - 862) * .045;
        globe(x, y, r, .4);
        ctx.save(); ctx.setLineDash([24, 22]); ctx.beginPath(); ctx.arc(x, y, r + 70, -TAU / 4, a); ctx.lineWidth = 9; ctx.strokeStyle = '#fff0c9'; ctx.stroke(); ctx.restore();
        at(x + Math.cos(a) * (r + 70), y + Math.sin(a) * (r + 70), .42, () => boat(0, 0, 1, { f, sail: '#e8484c' }), a + TAU / 4);
        if (f >= 902) { for (const d of [-1, 1]) limb([[x - 250, y - 250 * d], [x - 250 + 500 * pop(f, 902), y - 250 * d + 500 * d * pop(f, 902)]], '#e8484c', 56); }
        card(540, 360, pop(f, 866), ['ĐI VÒNG QUANH?'], { w: 760, size: 76 });
      });
    } else {
      const cam = camera([540, 960, 1.16], [540, 960, 1.0], easeOut(prog(f, stick, stick + 14)));
      cam.z += (f - stick) * .0014; cam.r = pop(f, stick) * .035; shake(cam, f, stick, 24, 10);
      view(cam, .3, () => heaven('#f59a6a', '#ffe6b0'));
      view(cam, .6, () => { pyramid(150, 1250, 200); pyramid(960, 1250, 240); });
      view(cam, 1, () => {
        sand(1250);
        limb([[690, 1400], [850, 1425]], '#3b1f3f', 30);
        pole(690, 1400, 780);
        ERA(360, 1430, 1.0, { expr: f < 944 ? 'smug' : 'wink', arms: f < 944 ? 'point' : 'thumb', f, seed: 1 });
        for (let i = 0; i < 5; i++) { const q = ((f + i * 9) % 36) / 36; at([560, 850, 600, 900, 780][i], [560, 650, 900, 880, 480][i], Math.sin(q * Math.PI), () => star(0, 0, 40, '#fff6a0', 6), q * 3); }
        if (f >= 942) card(470, 360, pop(f, 942), ['MỘT CÂY GẬY!'], { w: 700, size: 82, fill: '#ffe45e', rot: -.04 });
      });
    }
  }],
], [141, 335, 626]);
