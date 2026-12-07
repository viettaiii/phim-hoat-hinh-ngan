// Shots. Times are frames at 30 fps, locked to the voiceover's pauses (see work/PLAN.md).
const TOTAL = 719;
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

function jungle(cam, f, { light = 'day', hz = 1100, blur = 0 } = {}) {
  const gold = light === 'gold';
  soft(blur, () => {
    view(cam, .25, () => sky(light, f));
    view(cam, .5, () => { hills(hz - 80, gold); canopy(hz - 20, gold ? '#6d6a4a' : '#5fa564', f, 3, 130); });
    view(cam, .8, () => { palm(90, hz + 20, 1, f, 1); palm(1010, hz + 10, 1.15, f, 4); canopy(hz + 30, gold ? '#4f5a3c' : '#3f8a4c', f, 11, 90); });
    view(cam, 1, () => { ground(hz, gold); });
  });
}
function wallMap(x, y, s, f) {
  at(x, y, s, () => {
    box(-330, -240, 660, 480, 20, '#8fd4f5', 11);
    // Borneo, roughly
    poly([[-60, -170], [60, -190], [90, -90], [190, -60], [130, 30], [150, 120], [40, 180], [-90, 150], [-190, 60], [-210, -20], [-130, -50]], '#7fae55', 8);
    const r = 22 + Math.sin(f * .3) * 6; ell(-20, -20, r + 22, r + 22, null, 7); ell(-20, -20, r, r, '#e8303a', 6);
    words('BORNEO', 0, 105, 62, '#fff0c9', 14);
  });
}

const SHOTS = [
  // 1. Hook: a cat on a parachute.
  [0, (f) => {
    const down = 66;
    const cam = camera([540, 960, 1.1], [540, 990, 1.0], smooth(prog(f, 4, 60)));
    const pan = smooth(prog(f, down, down + 24));
    view(cam, .25, () => sky('day', f + 200));
    view(cam, 1, () => {
      at(0, lerp(900, 0, pan), 1, () => { canopy(1850, '#5fa564', f, 3, 190); palm(90, 1900, 1.1, f, 1); palm(990, 1880, 1.2, f, 4); canopy(2000, '#3f8a4c', f, 11, 170); });
      for (let i = 0; i < 5; i++) {
        const p = prog(f, down + i * 3, 100);
        if (p > 0) dropCat([180, 900, 330, 760, 120][i], [200, 330, 560, 120, 760][i] + p * 260, .3 + (i % 3) * .05, { f, seed: i + 2, col: i + 1, chuteCol: i + 1, expr: 'happy' });
      }
      const bob = Math.sin(f * .11) * 22;
      dropCat(540 + Math.sin(f * .05) * 30, 1330 + bob + pan * 90, 1.05 - pan * .22, { f, col: 0, chuteCol: 0 });
      for (let i = 0; i < 12; i++) { const y = (rnd(i) * 1900 - f * (22 + rnd(i + 3) * 18)) % 1900; const yy = y < 0 ? y + 1900 : y; ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(60 + rnd(i + 7) * 960, yy); ctx.lineTo(60 + rnd(i + 7) * 960, yy + 90); ctx.stroke(); }
      if (f > 24 && f < 70) bubble(840, 1000, back(prog(f, 24, 33)), 'meo!', 66);
    });
  }],
  // 2. 1960, Borneo, a village asks for help.
  [97, (f) => {
    const cry = 189;
    const cam = camera([480, 1100, 1.2], [540, 960, 1.0], smooth(prog(f, 110, 190)));
    cam.x += Math.sin(f * .03) * 14; shake(cam, f, cry, 14);
    jungle(cam, f, { hz: 1040 });
    view(cam, 1, () => {
      longhouse(300, 1150, 1.0); longhouse(860, 1100, .8);
      const help = f >= cry;
      [[230, 1450, .72, 1], [540, 1500, .82, 2], [850, 1440, .72, 5]].forEach(([x, y, s, seed], i) =>
        person(x, y - (help ? Math.abs(Math.sin(f * .3 + i * 2)) * 40 : 0), s, { kind: 'villager', expr: help ? 'shock' : 'sad', arms: help ? 'flail' : 'cheek', f, seed }));
      if (help) { bubble(270, 850, back(prog(f, cry, cry + 9)), 'CỨU!', 84); bubble(840, 815, back(prog(f, cry + 7, cry + 16)), 'CỨU VỚI!', 70); }
    });
    // year and map cards stay on screen
    if (f < cry) {
      at(270, 330, back(prog(f, 101, 113)), () => { box(-190, -100, 380, 200, 26, '#fff0c9', 11); words('1960', 0, 8, 128); }, -.05 + Math.sin(f * .08) * .02);
      if (f >= 151) at(720, 560, back(prog(f, 151, 163)) * .82, () => wallMap(0, 0, 1, f), .05);
    }
  }],
  // 3. Spraying, mosquitoes fall, cats vanish.
  [246, (f) => {
    const spray = 272, die = 327, gone = 391;
    if (f < 354) {
      const cam = camera([540, 960, 1.0], [560, 940, 1.1], prog(f, 246, 354));
      shake(cam, f, spray, 12);
      jungle(cam, f, { hz: 1180, blur: 4 });
      view(cam, 1, () => {
        longhouse(850, 1230, .85);
        person(290, 1590, 1.15, { kind: 'officer', expr: f < die ? 'smug' : 'happy', arms: 'hold', f, seed: 3 });
        box(370, 1330, 200, 80, 26, '#6cc48a', 8); limb([[560, 1360], [690, 1290]], '#8a909c', 22);
        if (f >= spray) for (let i = 0; i < 26; i++) {
          const q = ((f - spray + i * 3) % 36) / 36;
          ctx.save(); ctx.globalAlpha = (1 - q) * .85; ell(700 + q * (180 + rnd(i) * 220), 1280 - q * 420 + (rnd(i + 4) - .5) * 380 * q, 30 + q * 80, 26 + q * 65, '#e6f7c9', 0); ctx.restore();
        }
        for (let i = 0; i < 12; i++) {
          const fall = prog(f, die + (i % 6) * 2, die + 20 + (i % 6) * 2);
          const bx = 420 + rnd(i) * 560 + Math.sin(f * .25 + i) * 45 * (1 - fall), by = 560 + rnd(i + 3) * 520 + Math.cos(f * .31 + i) * 40 * (1 - fall);
          at(bx, by + fall * fall * (1500 - by), 1, () => {
            for (const d of [-1, 1]) ell(d * 20, -20, 24, 12, '#e9f6ff', 4, d * (.5 + (fall ? 0 : Math.sin(f * 1.7) * .4)));
            ell(0, 0, 20, 28, '#5c4a5e', 5); limb([[0, 20], [0, 52]], '#3f3142', 5);
            if (fall > 0) words('x x', 0, -4, 20, '#fff'); else { ell(-7, -8, 5, 5, '#fff', 0); ell(7, -8, 5, 5, '#fff', 0); }
          }, fall * 3);
        }
      });
    } else {
      const cam = camera([540, 1000, 1.0], [540, 1040, 1.14], smooth(prog(f, 354, 428)));
      jungle(cam, f, { light: 'gold', hz: 1000, blur: 7 });
      view(cam, 1, () => {
        const spots = [[220, 1080, 0], [800, 1120, 1], [330, 1420, 2], [780, 1440, 4]];
        spots.forEach(([x, y, col], i) => {
          const go = gone - 3 + i * 5;
          ell(x, y, 190, 62, '#c4554a', 8); ell(x, y - 12, 140, 40, '#f2a6a0', 6);
          if (f < go) cat(x, y, .62, { f, seed: i, col, goggles: false, expr: f > 370 ? 'shock' : 'happy' });
          else { dust(x, y - 90, 2.2, prog(f, go, go + 18), i); at(x, y - 170, back(prog(f, go + 6, go + 16)), () => words('?', 0, 0, 150, '#fff0c9', 22), Math.sin(f * .13 + i) * .15); }
        });
        const q = prog(f, 354, 430); ell(lerp(-80, 1100, q), 1260 + Math.sin(q * 14) * 40, 34, 16, '#7fae55', 5, q * 12);
      });
    }
  }],
  // 4. Somebody else throws a party.
  [431, (f) => {
    const party = 474;
    const cam = camera([540, 960, 1.0], [540, 960, 1.16], prog(f, 431, 500));
    shake(cam, f, party, 18);
    view(cam, 1, () => {
      bricks(-600, -500, 2300, 2900, '#35243f');
      const lit = prog(f, party - 2, party + 4);
      if (lit > 0) { const g = ctx.createRadialGradient(540, 900, 60, 540, 900, 800); g.addColorStop(0, `rgba(255,190,90,${.55 * lit})`); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.fillRect(-600, -500, 2300, 2900); }
      const sack = (x, y, s) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.bezierCurveTo(-210, -230, -60, -270, -45, -290); ctx.lineTo(45, -290); ctx.bezierCurveTo(60, -270, 210, -230, 150, 0); ctx.closePath(); paint('#a8845a', 9); limb([[-55, -285], [55, -285]], '#6d5433', 18); words('GẠO', 0, -120, 66, '#5a3b2c'); }, Math.sin(f * .5 + x) * (f >= party ? .06 : .015));
      sack(150, 1420, 1.2); sack(900, 1450, 1.3); sack(540, 1300, .9);
      const eyes = [[230, 900], [790, 820], [420, 1010], [690, 1100], [150, 1120], [900, 1060], [540, 700]];
      eyes.forEach(([x, y], i) => {
        const on = back(prog(f, 436 + i * 5, 442 + i * 5)); if (on <= 0) return;
        const hop = f >= party ? Math.abs(Math.sin((f - party) * .35 + i)) * 60 : 0;
        for (const d of [-1, 1]) { const shut = blink(f, i); ell(x + d * 34, y - hop, 22 * on, shut ? 3 : 27 * on, '#ffe23a', 0); if (!shut) ell(x + d * 34, y - hop + 3, 8 * on, 12 * on, INK, 0); }
        if (f >= party) partyHat(x, y - hop - 48, back(prog(f, party + i, party + i + 8)), ['#e8484c', '#6cc48a', '#3b7fd4', '#ffd24a'][i % 4], Math.sin(f * .2 + i) * .2);
      });
      // crumbs fly out of the sacks
      for (let i = 0; i < 22; i++) { const q = ((f + i * 7) % 30) / 30; ell(540 + (rnd(i) - .5) * 900 * (.4 + q), 1250 - Math.sin(q * Math.PI) * (200 + rnd(i + 2) * 300), 9, 15, '#fff0c9', 4, q * 8); }
      if (f >= party) confetti(f, party, 55);
    });
  }],
  // 5. Reinforcements: plane, parachutes, meowing soldiers.
  [501, (f) => {
    const flyAt = 546, rain = 564;
    if (f < flyAt) {
      const cam = camera([540, 960, 1.14], [540, 960, 1.03], easeOut(prog(f, 501, 530)));
      cam.z += (f - 501) * .001; shake(cam, f, 505, 14);
      soft(5, () => view(cam, .6, () => { bricks(-600, -500, 2300, 2900, '#c9a06a'); box(60, 220, 300, 360, 20, '#8fd4f5', 12); poly([[210, 225], [210, 575]], null, 8, true); }));
      view(cam, 1, () => {
        wallMap(660, 700, .95, f);
        person(330, 1640, 1.45, { kind: 'officer', expr: f < 522 ? 'flat' : 'smug', arms: 'point', f, seed: 1, tilt: Math.sin(f * .12) * .05 });
        box(-80, 1600, 1250, 500, 20, '#8a5233', 11);
        const stamp = back(prog(f, 522, 531));
        if (stamp > 0) at(760, 1180, stamp, () => { box(-210, -75, 420, 150, 18, '#fff0c9', 10); words('CHI VIỆN!', 0, 6, 70, '#c23b3f'); }, -.12);
      });
    } else {
      const up = smooth(prog(f, rain - 4, rain + 20));
      const cam = camera([540, 960, 1.12], [540, 960, 1.0], easeOut(prog(f, flyAt, flyAt + 20)));
      shake(cam, f, flyAt + 2, 14, 14);
      view(cam, .25, () => sky('noon', f + 500));
      view(cam, 1, () => {
        at(0, lerp(200, 0, up), 1, () => { canopy(1800, '#5fa564', f, 3, 160); palm(80, 1860, 1, f, 1); palm(1010, 1850, 1.1, f, 4); canopy(1960, '#3f8a4c', f, 11, 150); });
        plane(lerp(-80, 1520, prog(f, flyAt, 628)), 400 + Math.sin(f * .2) * 10, 1.15, f);
        for (let i = 0; i < 16; i++) {
          const start = rain + i * 3, p = prog(f, start, start + 90); if (p <= 0) continue;
          const col = i % 4, x = 140 + (i * 263) % 800 + Math.sin(f * .05 + i) * 30, s = .26 + (i % 4) * .075;
          dropCat(x, 520 + p * (900 + (i % 5) * 90) + (i % 3) * 40, s, { f, seed: i, col: i, chuteCol: col + i, open: prog(f, start, start + 9), expr: i % 2 ? 'happy' : 'smug' });
        }
        for (let i = 0; i < 5; i++) { const t = 592 + i * 8, p = prog(f, t, t + 24); if (p > 0 && p < 1) bubble([260, 800, 520, 200, 860][i], [850, 700, 1100, 1250, 1180][i], back(clamp(p * 3)), 'meo!', 62); }
      });
    }
  }],
  // 6. The mission... catch rats.
  [642, (f) => {
    const hit = 690;
    if (f < hit) {
      const p = smooth(prog(f, 642, hit));
      const cam = camera([540, 1000, 1.0], [540, 880, 1.3], p);
      shake(cam, f, 655, 12);
      jungle(cam, f, { light: 'gold', hz: 1180, blur: 9 });
      view(cam, 1, () => {
        const land = easeOut(prog(f, 642, 655));
        cat(200, 1450, .8, { f, seed: 4, col: 1, expr: 'hunt' }); cat(890, 1450, .8, { f, seed: 9, col: 3, expr: 'hunt' });
        cat(540, lerp(900, 1520, land), 1.45, { f, seed: 1, col: 0, expr: f < 668 ? 'smug' : 'hunt' });
        dust(540, 1520, 2.6, prog(f, 655, 675), 2);
      });
    } else {
      const q = back(prog(f, hit, hit + 10));
      const cam = camera([540, 960, 1.28], [540, 960, 1.02], easeOut(prog(f, hit, hit + 10)));
      cam.r = q * .055; cam.z += (f - hit) * .0025; shake(cam, f, hit, 30, 10);
      view(cam, 1, () => {
        bricks(-600, -500, 2300, 2900, '#35243f');
        ctx.beginPath(); ctx.moveTo(420, -400); ctx.lineTo(660, -400); ctx.lineTo(1120, 1450); ctx.lineTo(-40, 1450); ctx.closePath(); ctx.fillStyle = 'rgba(255,236,160,.5)'; ctx.fill();
        ell(540, 1440, 600, 130, 'rgba(255,236,160,.75)', 0);
        [[300, 1180, .9, 1], [780, 1170, .85, -1], [540, 1420, 1.5, 1]].forEach(([x, y, s, dir], i) => {
          const jump = Math.sin(prog(f, hit, hit + 12) * Math.PI) * 110;
          rat(x - dir * 20, y - jump, s, { f, seed: i, dir, expr: 'happy' });
          partyHat(x - dir * 20 + dir * 62 * s, y - jump - 196 * s, s * .8, ['#e8484c', '#6cc48a', '#3b7fd4'][i], dir * .2);
          for (let k = 0; k < 2; k++) ell(x + dir * (150 * s + k * 26), y - jump - 220 * s - k * 34, 10, 18, '#8fd4f5', 4, dir * .5);
        });
        // the cats peek in from below and above
        const peek = back(prog(f, hit + 4, hit + 14));
        cat(110, 2180 - peek * 300, 1.1, { f, seed: 4, col: 1, expr: 'hunt' }); cat(970, 2180 - peek * 300, 1.1, { f, seed: 9, col: 3, expr: 'hunt' });
        at(540, 480, q, () => words('!!!', 0, 0, 230, '#ffe45e', 34), Math.sin(f * .3) * .08);
      });
    }
  }],
];

// White flash on time or place jumps.
const FLASHES = [97, 246, 501];

window.renderFrame = function (f) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  let i = SHOTS.length - 1; while (SHOTS[i][0] > f) i--;
  SHOTS[i][1](f);
  const v = ctx.createRadialGradient(W / 2, H / 2, 600, W / 2, H / 2, 1250);
  v.addColorStop(0, 'rgba(40,10,40,0)'); v.addColorStop(1, 'rgba(40,10,40,.32)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  for (const s of FLASHES) if (f >= s && f < s + 6) { ctx.fillStyle = `rgba(255,255,255,${.9 * (1 - (f - s) / 6)})`; ctx.fillRect(0, 0, W, H); }
};
