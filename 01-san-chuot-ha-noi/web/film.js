// Shots. Times are frames at 30 fps, locked to the voiceover's pauses (see work/PLAN.md).
const TOTAL = 1057;
const main = ctx;
const back_ = document.createElement('canvas'); back_.width = W; back_.height = H;

function view(cam, depth, fn) {
  ctx.save();
  const z = 1 + (cam.z - 1) * depth;
  ctx.translate(W / 2, H / 2); ctx.rotate(cam.r || 0); ctx.scale(z, z);
  ctx.translate(-(W / 2 + (cam.x - W / 2) * depth), -(H / 2 + (cam.y - H / 2) * depth));
  fn(); ctx.restore();
}
function soft(blur, fn) {
  if (!blur) return fn();
  const g = back_.getContext('2d'); ctx = g; g.clearRect(0, 0, W, H); fn(); ctx = main;
  ctx.save(); ctx.filter = `blur(${blur}px)`; ctx.drawImage(back_, -20, -36, W + 40, H + 72); ctx.restore();
}
const camera = (a, b, t) => ({ x: lerp(a[0], b[0], t), y: lerp(a[1], b[1], t), z: lerp(a[2], b[2], t), r: lerp(a[3] || 0, b[3] || 0, t) });
const shake = (cam, f, from, amp, len = 9) => { const p = f - from; if (p >= 0 && p < len) { const k = amp * (1 - p / len) * (p % 2 ? 1 : -1); cam.x += k; cam.y -= k * .6; } return cam; };
function town(cam, f, { light = 'day', hz = 1150, blur = 0 } = {}) {
  soft(blur, () => {
    view(cam, .25, () => sky(light, f));
    view(cam, .7, () => { houses(hz, 1.15); lantern(150, hz - 380, f, 1); lantern(930, hz - 330, f, 4); });
    view(cam, 1, () => street(hz));
  });
}
function sewerBack(cam, f, blur = 0) {
  soft(blur, () => view(cam, .6, () => {
    bricks(-600, -400, 2300, 2800, '#6a4a63');
    for (const x of [140, 940]) { ctx.beginPath(); ctx.moveTo(x - 230, 1450); ctx.lineTo(x - 230, 820); ctx.arc(x, 820, 230, Math.PI, TAU); ctx.lineTo(x + 230, 1450); ctx.closePath(); paint('#2c1a33', 12); }
  }));
  view(cam, 1, () => {
    for (const x of [170, 900]) { ell(x, 430, 130 + Math.sin(f * .2 + x) * 8, 130, 'rgba(255,214,120,.28)', 0); box(x - 34, 390, 68, 86, 18, '#ffd978', 7); poly([[x, 300], [x, 390]], null, 7, true); }
  });
}

const SHOTS = [
  // 1. Hook: a tailless rat, rich.
  [0, (f) => {
    const crowd = 72;
    const cam = camera([540, 1060, 1.26], [540, 960, 1.0], smooth(prog(f, 55, 112)));
    cam.y -= Math.min(f, 55) * .5; shake(cam, f, crowd, 16);
    town(cam, f, { hz: 1180, blur: 6 });
    view(cam, 1, () => {
      const spots = [[130, 1300, .75], [950, 1290, .7], [250, 1215, .55], [850, 1220, .55], [60, 1500, 1], [1010, 1520, 1.05], [190, 1720, 1.2], [900, 1750, 1.25], [420, 1215, .45], [690, 1205, .45]];
      spots.forEach(([x, y, s], i) => {
        const p = prog(f, crowd + i * 3, crowd + i * 3 + 9); if (p <= 0) return;
        rat(x, y + (1 - back(p)) * 90, s * clamp(p * 1.6), { f, seed: i, dir: x < 540 ? 1 : -1, noTail: i % 2 === 0 });
        dust(x, y, s, prog(f, crowd + i * 3, crowd + i * 3 + 22), i);
      });
      ratBig(540, 1560, 1.12, { f, expr: f < crowd ? 'smug' : 'happy', coin: 1 });
      for (let i = 0; i < 9; i++) { const q = ((f * 1.1 + i * 17) % 60) / 60; at(110 + rnd(i) * 860, 150 + q * 750, .8 + rnd(i + 2) * .4, () => coinArt(0, 0, 36, f + i * 5, '1'), 0, Math.cos(f * .15 + i)); }
    });
  }],
  // 2. 1902: the new sewers.
  [126, (f) => {
    const cam = camera([540, 800, 1.12], [540, 1060, 1.0], smooth(prog(f, 150, 215)));
    shake(cam, f, 215, 16);
    view(cam, .25, () => sky('day', f));
    view(cam, .7, () => houses(930, 1.0));
    view(cam, 1, () => {
      street(930);
      // cut-away earth with the new brick sewer
      ctx.fillStyle = '#9a6440'; ctx.fillRect(-600, 1180, 2300, 1300); poly([[-600, 1180], [1700, 1180]], null, 9, true);
      for (let i = 0; i < 40; i++) ell(rnd(i) * 1200 - 60, 1220 + rnd(i + 7) * 800, 16 + rnd(i + 3) * 20, 12 + rnd(i + 5) * 12, '#7d4e33', 4);
      for (let i = 0; i < 5; i++) {
        const p = prog(f, 180 + i * 7, 194 + i * 7), x = -90 + i * 252 + (1 - easeOut(p)) * 1400;
        if (p <= 0) continue;
        box(x, 1330, 256, 420, 8, '#c65f4a', 9); ctx.save(); ctx.beginPath(); ctx.rect(x, 1330, 256, 420); ctx.clip(); bricks(x - 20, 1330, 300, 420, '#c65f4a'); ctx.restore();
        box(x, 1410, 256, 260, 0, '#3a2440', 8); box(x, 1600, 256, 70, 0, '#4f9c98', 6);
      }
      for (let i = 0; i < 4; i++) dust(160 + i * 250, 1750, .9, prog(f, 212 + i * 2, 236 + i * 2), i);
      // year sign
      limb([[240, 1130], [240, 880]], '#8a5a34', 30);
      at(240, 800, back(prog(f, 134, 147)), () => { box(-180, -95, 360, 190, 24, '#fff0c9', 10); words('1902', 0, 8, 120); }, Math.sin(f * .08) * .03);
      const proud = f >= 190;
      person(770, 1180, .92, { kind: 'official', expr: proud ? 'happy' : 'smug', arms: proud ? 'point' : 'cross', f, seed: 2 });
      person(980, 1160, .72, { kind: 'official', expr: 'happy', arms: proud ? 'up' : 'hang', f, seed: 5 });
      if (f > 228) { const p = prog(f, 228, 258); rat(lerp(-200, 420, p), 1600, .75, { run: f * .6, f, seed: 3 }); }
    });
  }],
  // 3. The rats love it.
  [260, (f) => {
    const more = 298;
    const cam = camera([540, 1080, 1.18], [540, 960, 1.0], easeOut(prog(f, 264, 330)));
    cam.x += Math.sin((f - 260) * .03) * 22;
    sewerBack(cam, f);
    view(cam, 1, () => {
      water(1560, f, 700);
      box(-80, 1380, 620, 190, 20, '#8d6a7c', 9);
      // hammock
      const sw = Math.sin(f * .09) * 30;
      limb([[40, 800], [230 + sw, 1090], [560, 840]], '#d9534a', 36);
      at(250 + sw, 1085, .95, () => rat(0, 0, 1, { f, seed: 2, expr: 'smug' }), -.08 + sw * .002);
      rat(250, 1380, 1.05, { f, seed: 7, expr: 'smug' });
      box(370, 1310, 80, 70, 8, '#ffd24a', 6); poly([[410, 1305], [430, 1240]], null, 7, true);
      // newcomers with suitcases, on a plank walkway
      for (let i = 0; i < 6; i++) {
        const start = i < 2 ? 262 + i * 14 : more - 4 + (i - 2) * 5;
        const p = prog(f, start, start + 38); if (p <= 0) continue;
        const x = lerp(1350, 560 + (i % 3) * 190, easeOut(p)), y = 1520 + (i % 2) * 190 + Math.floor(i / 3) * -120;
        rat(x, y, .8, { run: p < 1 ? f * .6 + i : null, f, seed: i + 10, dir: -1 });
        box(x - 30, y - 262 + Math.sin(f * .3 + i) * 8, 130, 92, 14, ['#c98b4a', '#3f74b5', '#6cc48a'][i % 3], 7);
        box(x + 10, y - 284 + Math.sin(f * .3 + i) * 8, 50, 24, 8, '#8a5a34', 6);
      }
      at(760, 700, back(prog(f, 270, 283)), () => { box(-210, -80, 420, 160, 20, '#fff0c9', 9); words('NHÀ MỚI', 0, 6, 78); }, .05 + Math.sin(f * .07) * .03);
      for (let i = 0; i < 5; i++) { const q = ((f + i * 13) % 55) / 55; ctx.save(); ctx.globalAlpha = 1 - q; words('♥', 190 + i * 160 + Math.sin(q * 8) * 30, 1050 - q * 380, 70, '#ff7d96', 12); ctx.restore(); }
    });
  }],
  // 4. Fear of plague, then the bounty board.
  [350, (f) => {
    const board = 389;
    const cam = camera([540, 900, 1.14], [540, 960, 1.0], smooth(prog(f, 372, 394)));
    cam.y += Math.sin(f * .07) * 6; shake(cam, f, 356, 18); shake(cam, f, board, 24);
    town(cam, f, { light: 'gold', hz: 1200, blur: 7 });
    view(cam, 1, () => {
      // looming rat shadow
      const g = back(prog(f, 353, 366)) * (1 - prog(f, 380, 390));
      if (g > 0) { ctx.save(); ctx.globalAlpha = .6; ctx.filter = 'brightness(0)'; ratBig(540, 1400, 1.9 * g, { f, expr: 'smug', noTail: false }); ctx.restore(); }
      const calm = f >= board;
      const px = lerp(540, 250, smooth(prog(f, 378, 392)));
      person(px, 1740, 1.25, { kind: 'official', expr: calm ? 'smug' : 'shock', arms: calm ? 'point' : 'cheek', f, seed: 1, tilt: calm ? .05 : Math.sin(f * .9) * .07 });
      if (!calm) for (let i = 0; i < 5; i++) { const q = ((f + i * 5) % 16) / 16; ell(px + (i % 2 ? 1 : -1) * (180 + q * 110), 1150 + q * 160, 14, 24, '#8fd4f5', 5); }
      const drop = prog(f, board - 8, board);
      if (drop > 0) {
        const by = lerp(-500, 660, drop * drop) - Math.sin(prog(f, board, board + 10) * Math.PI) * 45;
        limb([[300, by - 900], [300, by - 200]], '#8a5a34', 18); limb([[860, by - 900], [860, by - 200]], '#8a5a34', 18);
        at(580, by, 1, () => { box(-410, -220, 820, 440, 32, '#fff0c9', 12); box(-376, -188, 752, 376, 20, null, 6); words('TREO THƯỞNG', 0, -70, 96, '#c23b3f'); words('DIỆT CHUỘT', 0, 70, 96); }, Math.sin(f * .09) * .02);
      }
      dust(580, 900, 2.4, prog(f, board, board + 18), 2);
    });
  }],
  // 5. One tail, one coin.
  [430, (f) => {
    const coin = 464;
    const cam = camera([540, 960, 1.0], [540, 960, 1.09], prog(f, 430, 494));
    shake(cam, f, 434, 12); shake(cam, f, coin, 20);
    town(cam, f, { light: 'gold', hz: 1200, blur: 11 });
    view(cam, 1, () => {
      at(540, 900, 1, () => {
        box(-440, -520, 880, 1040, 40, '#fff0c9', 13); box(-404, -484, 808, 968, 26, null, 6);
        words('TREO THƯỞNG', 0, -400, 90, '#c23b3f');
        const a = back(prog(f, 432, 442));
        at(0, -190, a, () => tail(160, -10, 1.85, f, 0));
        if (a > 0) words('1 ĐUÔI', 0, 5, 150 * Math.max(.01, a));
        words('=', 0, 140, 130, '#8a5a34');
        const c = back(prog(f, coin - 2, coin + 9));
        if (c > 0) at(0, 340, c, () => coinArt(0, 0, 135, f));
      }, Math.sin(f * .08) * .015);
      burst(540, 1240, 215, prog(f, coin, coin + 16));
      rat(lerp(-250, 220, easeOut(prog(f, 440, 480))), 1760, 1.05, { run: f < 480 ? f * .55 : null, f, seed: 4 });
    });
  }],
  // 6. Tails pile up.
  [495, (f) => {
    const many = 540;
    const cam = camera([540, 1160, 1.22], [540, 930, 1.0], smooth(prog(f, 500, 568)));
    shake(cam, f, many, 22);
    soft(5, () => view(cam, .6, () => {
      bricks(-600, -400, 2300, 2800, '#d9a25f');
      for (const x of [130, 950]) { box(x - 150, 520, 300, 420, 140, '#8fd4f5', 12); poly([[x, 525], [x, 935]], null, 8, true); poly([[x - 145, 730], [x + 145, 730]], null, 8, true); }
    }));
    view(cam, 1, () => {
      person(250, 1560, 1.15, { kind: 'official', expr: f < many ? 'happy' : 'shock', arms: 'cheek', f, seed: 0 });
      person(850, 1560, 1.1, { kind: 'official', expr: 'strain', arms: 'hold', f, seed: 3 });
      box(-60, 1430, 1200, 90, 18, '#a8663c', 10); box(0, 1515, 1080, 600, 10, '#8a5233', 10);
      const n = Math.floor(prog(f, 496, many) * 55 + prog(f, many, 572) * 130);
      for (let i = 0; i < n; i++) {
        const level = i / 185, spread = 270 * (1 - level * .7);
        tail(620 + (rnd(i) - .5) * 2 * spread, 1415 - level * 250 - rnd(i + 3) * 40, .75 + rnd(i + 5) * .3, f * .25, i, (rnd(i + 8) - .5) * 1.6);
      }
      for (let i = 0; i < 7; i++) { const q = ((f * 1.4 + i * 9) % 22) / 22; tail(560 + rnd(i + 40) * 280, 150 + q * q * 900, .9, f, i, q * 3 + i); }
    });
    {
      const big = f >= many;
      at(540, 440, (big ? 1 + .25 * (1 - prog(f, many, many + 12)) : back(prog(f, 497, 508))), () => {
        box(-330, -130, 660, 260, 34, big ? '#e8484c' : '#fff0c9', 11);
        const v = big ? Math.min(10000, 1000 + Math.round(prog(f, many, many + 22) * 90) * 100) : Math.max(1, Math.round(prog(f, 497, 530) * 1000));
        words(v.toLocaleString('de-DE') + (v >= 10000 ? '+' : ''), 0, -22, 140, big ? '#fff' : INK);
        words('CÁI ĐUÔI', 0, 82, 52, big ? '#ffe9a8' : '#8a5a34');
      }, Math.sin(f * .1) * .02);
    }
  }],
  // 7. The officials celebrate.
  [575, (f) => {
    const win = 632;
    const cam = camera([540, 990, 1.12], [540, 960, 1.0], easeOut(prog(f, 575, 600)));
    if (f >= win) { cam.z = 1 + back(prog(f, win, win + 12)) * .09 + (f - win) * .001; }
    shake(cam, f, win, 14);
    town(cam, f, { light: 'noon', hz: 1220, blur: 4 });
    view(cam, 1, () => {
      for (let i = 0; i < 12; i++) poly([[i * 100 - 40, 330 + Math.sin(i * .6) * 45], [i * 100 + 40, 330 + Math.sin(i * .6 + .5) * 45], [i * 100 + Math.sin(f * .12 + i) * 14, 440 + Math.sin(i * .6) * 45]], ['#e8484c', '#fff0c9', '#3b7fd4'][i % 3], 6);
      const hop = k => Math.abs(Math.sin((f - 575) * .2 + k)) * 90;
      person(200, 1560 - hop(1.4), .95, { kind: 'official', expr: 'happy', arms: 'up', f, seed: 3, tilt: -.1 });
      person(890, 1560 - hop(2.6), .95, { kind: 'official', expr: 'happy', arms: 'flail', f, seed: 6, tilt: .1 });
      person(540, 1760 - (f < win ? hop(0) : 0), 1.38, { kind: 'official', expr: f < win ? 'happy' : 'smug', arms: f < win ? 'up' : 'thumb', f, seed: 1, tilt: f < win ? 0 : -.07 });
      if (f >= win) at(540, 640, back(prog(f, win, win + 11)), () => {
        poly([[-90, -150], [-20, -150], [40, -10], [-30, -10]], '#e8484c', 8); poly([[90, -150], [20, -150], [-40, -10], [30, -10]], '#3b7fd4', 8);
        ell(0, 50, 135, 135, '#ffd24a', 10); star(0, 50, 80, '#fff3a8', 7);
      }, Math.sin(f * .12) * .08);
      confetti(f, 578);
      // the rat in the corner is not worried
      rat(110, 1850, .85, { f, seed: 9, expr: 'smug' });
    });
  }],
  // 8. Rats with no tails.
  [668, (f) => {
    const reveal = 757;
    if (f < reveal) {
      const cam = camera([540, 1100, 1.1], [540, 1060, 1.18], prog(f, 668, reveal));
      town(cam, f, { hz: 1150, blur: 3 });
      view(cam, 1, () => {
        const seen = f >= 718;
        person(220, 1450, .92, { kind: 'official', expr: seen ? 'shock' : 'happy', arms: seen ? 'point' : 'hang', f, seed: 1 });
        rat(lerp(1400, 640, easeOut(prog(f, 680, 745))), 1620, 1.25, { run: f < 745 ? f * .42 : null, f, seed: 2, dir: -1, noTail: true, expr: 'smug' });
        rat(lerp(1500, 920, easeOut(prog(f, 705, 755))), 1420, .8, { run: f < 755 ? f * .5 : null, f, seed: 5, dir: -1, noTail: true });
        if (seen) at(260, 720, back(prog(f, 718, 729)), () => words('?', 0, 0, 280, '#fff0c9', 26), Math.sin(f * .15) * .12);
      });
    } else {
      const cam = camera([540, 960, 1.3], [540, 960, 1.04], easeOut(prog(f, reveal, reveal + 12)));
      cam.z += (f - reveal) * .0018; shake(cam, f, reveal, 30, 11);
      town(cam, f, { hz: 1150, blur: 14 });
      view(cam, 1, () => {
        rat(480, 1450, 3.05, { f, seed: 2, noTail: true, expr: f > reveal + 18 ? 'smug' : 'happy' });
        const p = prog(f, reveal + 2, reveal + 12);
        ctx.setLineDash([34, 26]); ctx.lineDashOffset = -f * 3;
        ctx.beginPath(); ctx.arc(150, 1236, 140 * back(p), 0, TAU); ctx.lineWidth = 18; ctx.strokeStyle = '#e8303a'; ctx.stroke(); ctx.setLineDash([]);
        at(540, 460, back(prog(f, reveal + 4, reveal + 14)), () => words('ĐUÔI ĐÂU?', 0, 0, 150, '#fff0c9', 28), -.05 + Math.sin(f * .2) * .03);
      });
    }
  }],
  // 9. A secret farm outside the city.
  [800, (f) => {
    const cam = camera([430, 990, 1.1], [650, 970, 1.1], smooth(prog(f, 800, 879)));
    view(cam, .25, () => sky('gold', f));
    view(cam, .5, () => { hills(960, true); for (const x of [60, 1000]) { for (let k = 0; k < 4; k++) { const bx = x + k * 38 - 60; limb([[bx, 980], [bx + Math.sin(f * .05 + k) * 14, 520 + k * 45]], '#6d8a3f', 18); for (let m = 0; m < 4; m++) ell(bx + (m % 2 ? 45 : -45), 560 + k * 45 + m * 45, 52, 14, '#7fa04a', 4, m % 2 ? -.4 : .4); } } });
    view(cam, 1, () => {
      ground(960, true);
      wheat(1010, 1120, 3, f, { s: .6, gold: true });
      person(660, 1400, 1.0, { kind: 'local', expr: f > 840 ? 'wink' : 'smug', arms: 'hold', f, seed: 2, tilt: Math.sin(f * .07) * .05 });
      box(780, 1150, 110, 70, 20, '#f6e2b8', 6);
      cage(260, 1500, 1.05, f, 1); cage(930, 1520, 1.0, f, 8);
      cage(240, 1260 - 4, .75, f, 15);
      cage(430, 1810, 1.2, f, 22); cage(900, 1830, 1.15, f, 30);
      for (let i = 0; i < 5; i++) { const p = prog(f, 806 + i * 11, 832 + i * 11); if (p > 0 && p < 1) { ctx.save(); ctx.globalAlpha = 1 - p * p; words('chít', i % 2 ? 200 + rnd(i) * 130 : 840 + rnd(i) * 130, 1060 - p * 260, 62, '#fff0c9', 12); ctx.restore(); } }
      at(540, 560, back(prog(f, 806, 818)), () => { box(-300, -85, 600, 170, 22, '#fff0c9', 10); words('NGOẠI THÀNH', 0, 6, 72); }, Math.sin(f * .07) * .025);
    });
  }],
  // 10. The trick: snip, release, wave.
  [880, (f) => {
    const snip = 934, drop = 950;
    if (f < drop) {
      const cam = camera([540, 960, 1.0], [540, 940, 1.14], prog(f, 880, drop));
      shake(cam, f, 881, 14); shake(cam, f, snip, 26);
      view(cam, 1, () => {
        ctx.fillStyle = '#2b1a3c'; ctx.fillRect(-600, -600, 2300, 3200);
        const g = ctx.createRadialGradient(540, 950, 80, 540, 950, 850); g.addColorStop(0, '#ffe6a6'); g.addColorStop(.55, '#a5668a'); g.addColorStop(1, '#2b1a3c'); ctx.fillStyle = g; ctx.fillRect(-600, -600, 2300, 3200);
        person(540, 900, 1.15, { kind: 'local', expr: 'smug', f, seed: 2, noLegs: true });
        box(-100, 1330, 1300, 900, 20, '#8a5233', 11);
        const cut = f >= snip;
        rat(610, 1340, 1.7, { f, seed: 4, noTail: cut, expr: cut ? 'smug' : 'happy' });
        const fly = prog(f, snip, drop);
        if (cut) tail(440 - fly * 190, 1246 - Math.sin(fly * 2.4) * 240, 1.7, f, 4, -fly * 2.5);
        const close = prog(f, snip - 3, snip);
        const sx = lerp(-240, 300, easeOut(prog(f, 902, 920))) - prog(f, snip + 4, drop) * 300;
        scissors(sx, 1250, 1.15, .42 * (1 - close) + .02 + (f < snip - 3 ? Math.sin(f * .35) * .07 : 0), -.05);
        burst(435, 1246, 270, prog(f, snip, snip + 14));
        if (cut) at(370, 920, back(prog(f, snip, snip + 8)), () => words('TÁCH!', 0, 0, 130, '#fff0c9', 24), -.2);
        if (f < 904) at(840, 440, back(prog(f, 882, 892)), () => { ell(0, -20, 105, 105, '#ffe45e', 9); box(-44, 72, 88, 60, 14, '#c9ccd4', 8); words('!', 0, -16, 140); }, Math.sin(f * .2) * .08);
      });
    } else {
      const cam = camera([540, 1000, 1.14], [540, 980, 1.02], easeOut(prog(f, drop, drop + 26)));
      town(cam, f, { light: 'gold', hz: 1120, blur: 6 });
      view(cam, 1, () => {
        manhole(450, 1560, 1.3);
        const wave = f >= 970;
        person(830, 1500, 1.02, { kind: 'local', expr: 'happy', arms: wave ? 'flail' : 'point', f: wave ? f * .45 : f, seed: 2 });
        const p = prog(f, drop + 2, drop + 28);
        if (p < 1) {
          ctx.save(); ctx.beginPath(); ctx.rect(-600, -600, 2300, 2160); ctx.ellipse(450, 1560, 240, 68, 0, 0, Math.PI); ctx.clip();
          at(lerp(640, 430, p), lerp(1250, 1800, p) - Math.sin(p * Math.PI) * 480, .95, () => rat(0, 0, 1, { f, seed: 4, noTail: true, dir: -1, expr: 'smug' }), -p * 1.4);
          ctx.restore();
        }
        burst(450, 1530, 250, prog(f, drop + 27, drop + 40), '#8fd0c6');
        if (wave) at(760, 720, back(prog(f, 970, 980)), () => words('BYE BYE!', 0, 0, 110, '#fff0c9', 22), .08 + Math.sin(f * .2) * .04);
      });
    }
  }],
  // 11. Many new tails.
  [991, (f) => {
    const punch = 1032, q = back(prog(f, punch, punch + 11));
    const cam = camera([540, 1200, 1.22], [540, 960, 1.0], easeOut(prog(f, 991, 1026)));
    if (f >= punch) { cam.z = 1 + q * .12 + (f - punch) * .0016; cam.r = q * .06; }
    shake(cam, f, punch, 30, 10);
    town(cam, f, { light: 'gold', hz: 1050, blur: 5 });
    view(cam, 1, () => {
      manhole(540, 1230, 1.35);
      const spots = [];
      for (let i = 0; i < 30; i++) { const row = Math.floor(i / 6); spots.push([95 + (i % 6) * 178 + (rnd(i) - .5) * 70, 1330 + row * 135 + rnd(i + 4) * 45, .42 + row * .115, i]); }
      spots.sort((a, b) => a[1] - b[1]).forEach(([x, y, s, i]) => {
        const start = 992 + (i * 7) % 30, p = prog(f, start, start + 15); if (p <= 0) return;
        const px = lerp(540, x, p), py = lerp(1230, y, p) - Math.sin(p * Math.PI) * 330 - (f >= punch ? Math.abs(Math.sin((f - punch) * .3 + i)) * 55 : 0);
        rat(px, py, s * (.5 + .5 * p), { run: p < 1 ? f * .7 : null, f, seed: i, dir: x < 540 ? -1 : 1 });
      });
      if (f >= punch - 2) ratBig(540, 1180, .78 * back(prog(f, punch - 2, punch + 9)), { f, expr: 'happy', noTail: false });
      if (f >= punch) { at(540, 380, q, () => words('+ ĐUÔI MỚI!', 0, 0, 132, '#ffe45e', 28), -.05 + Math.sin(f * .25) * .03); confetti(f, punch, 40); }
    });
  }],
];

// White flash on time or place jumps.
const FLASHES = [126, 350, 800];

window.renderFrame = function (f) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  let i = SHOTS.length - 1; while (SHOTS[i][0] > f) i--;
  SHOTS[i][1](f);
  const v = ctx.createRadialGradient(W / 2, H / 2, 600, W / 2, H / 2, 1250);
  v.addColorStop(0, 'rgba(40,10,40,0)'); v.addColorStop(1, 'rgba(40,10,40,.32)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  for (const s of FLASHES) if (f >= s && f < s + 6) { ctx.fillStyle = `rgba(255,255,255,${.9 * (1 - (f - s) / 6)})`; ctx.fillRect(0, 0, W, H); }
};
