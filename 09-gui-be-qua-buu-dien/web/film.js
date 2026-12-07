// 09. Gửi bé qua bưu điện. Frames at 30 fps, locked to the voiceover's pauses.
HATS.may = () => {
  for (const d of [-1, 1]) { ell(d * 150, -10, 42, 66, '#8a5233', 7, d * -.25); ell(d * 138, -62, 22, 16, '#e8484c', 5); }
  ctx.beginPath(); ctx.ellipse(0, -60, 132, 92, 0, Math.PI, TAU); ctx.closePath(); paint('#8a5233', 7);
  for (const d of [-1, 1]) poly([[0, -150], [d * 62, -182], [d * 62, -122]], '#e8484c', 6); ell(0, -150, 18, 18, '#e8484c', 6);
};
HATS.bun = col => { ell(0, -160, 56, 46, col, 7); ctx.beginPath(); ctx.ellipse(0, -60, 132, 90, 0, Math.PI, TAU); ctx.closePath(); paint(col, 7); };
const glasses = () => { for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 48, -8, 42, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); } poly([[-8, -8], [8, -8]], null, 6, true); };
Object.assign(LOOK, {
  may: { shirt: '#f27a9a', cloth: '#8a3b5c', hat: () => HATS.may() },
  dad: { shirt: '#6d8a5a', cloth: '#4a3a2c', hat: () => HATS.straw(), face: () => moustache() },
  mom: { shirt: '#7a6aa8', cloth: '#4a3a5c', hat: () => HATS.bun('#5a3524') },
  granny: { shirt: '#4c9a9a', cloth: '#5b4a6c', hat: () => HATS.bun('#d9d9e2'), face: () => glasses() },
  postman: { shirt: '#35507c', cloth: '#2a3550', hat: () => HATS.cap('#35507c'), face: () => moustache() },
});
const MAY = (x, y, s, o) => person(x, y, s, { kind: 'may', ...o });
const POST = (x, y, s, o) => person(x, y, s, { kind: 'postman', ...o });

function stamp(x, y, s, rot = 0) {
  if (s <= 0) return;
  at(x, y, s, () => {
    box(-62, -74, 124, 148, 4, '#fff6e6', 7);
    for (let i = -2; i <= 2; i++) { ell(i * 27, -74, 8, 8, INK, 0); ell(i * 27, 74, 8, 8, INK, 0); }
    for (let i = -2; i <= 2; i++) { ell(-62, i * 31, 8, 8, INK, 0); ell(62, i * 31, 8, 8, INK, 0); }
    box(-42, -54, 84, 108, 6, '#e8484c', 5); star(0, -12, 28, '#ffd24a', 5); words('TEM', 0, 34, 28, '#fff');
  }, rot);
}
function parcel(x, y, s, col = '#c98f55') { at(x, y, s, () => { box(-95, -150, 190, 150, 12, col, 8); limb([[0, -146], [0, -4]], '#e9dcc3', 12); limb([[-90, -78], [90, -78]], '#e9dcc3', 12); box(18, -132, 54, 38, 4, '#fff6e6', 4); }); }
function room(cam, wall = '#d9c39a', floor = 1330) {
  view(cam, .6, () => { box(-600, -600, 2300, 3000, 0, wall, 0); for (let x = -500; x < 1700; x += 130) poly([[x, -600], [x, floor + 100]], null, 3, true); });
  view(cam, 1, () => { box(-600, floor, 2300, 1500, 0, '#8f5a38', 8); for (let i = 1; i < 8; i++) poly([[-600, floor + i * i * 14 + i * 40], [1700, floor + i * i * 14 + i * 40]], null, 4, true); });
}
function postOffice(x, y, s) {
  at(x, y, s, () => {
    box(-250, -380, 500, 380, 12, '#c9694c', 9); poly([[-290, -370], [0, -540], [290, -370]], '#8a3b34', 9);
    box(-190, -355, 380, 80, 12, '#fff0c9', 7); words('BƯU ĐIỆN', 0, -313, 56, INK);
    box(-70, -210, 140, 210, 14, '#6d4226', 8); for (const d of [-1, 1]) box(d * 160 - 55, -220, 110, 110, 10, '#bfe4f5', 7);
  });
}
// Mail car with a wide open doorway; passengers are drawn by the caller between the two halves.
function mailCar(f, who) {
  const bob = Math.sin(f * .9) * 5;
  at(540, bob, 1, () => {
    box(-510, 640, 1020, 720, 30, '#2f6a5a', 10);
    box(-540 + 60, 590, 1080 - 120, 70, 26, '#244f44', 9);
  });
  box(190, 720 + bob, 700, 600, 16, '#e9c98a', 9);
  parcel(270, 1315 + bob, .9); parcel(820, 1315 + bob, .8, '#b87c48'); parcel(815, 1195 + bob, .6);
  who(bob);
  box(30, 1300 + bob, 1020, 110, 18, '#244f44', 9);
  box(300, 640 + bob, 480, 66, 12, '#fff0c9', 7); words('TOA THƯ', 540, 675 + bob, 52, INK);
  for (const x of [200, 400, 680, 880]) { ell(x, 1445, 74, 74, '#4d535e', 9); for (let i = 0; i < 4; i++) { const a = f * .35 + i * Math.PI / 2; poly([[x, 1445], [x + Math.cos(a) * 60, 1445 + Math.sin(a) * 60]], null, 8, true); } ell(x, 1445, 18, 18, '#ffd24a', 6); }
}
function house(x, y, s) { at(x, y, s, () => { box(-300, -430, 600, 430, 14, '#e8b27a', 9); poly([[-360, -410], [0, -660], [360, -410]], '#a8503c', 9); box(-100, -340, 200, 340, 18, '#6d4226', 9); ell(60, -170, 14, 14, '#ffd24a', 5); for (const d of [-1, 1]) { box(d * 200 - 65, -300, 130, 130, 10, '#bfe4f5', 8); poly([[d * 200, -300], [d * 200, -170]], null, 6, true); } }); }

film([
  // Hook: a little girl wearing postage, next to the postman.
  [0, f => {
    const cam = camera([430, 1040, 1.4], [540, 960, 1.0], smooth(prog(f, 18, 62)));
    cam.z += f * .0004; shake(cam, f, 30, 14);
    outdoors(cam, f, { hz: 1150 });
    view(cam, 1, () => {
      postOffice(780, 1170, 1.0);
      POST(800, 1440, .95, { expr: f < 40 ? 'happy' : 'wink', arms: 'point', f, seed: 2 });
      MAY(390, 1450, .92, { expr: 'happy', arms: 'up', f, seed: 5, tilt: Math.sin(f * .16) * .06 });
      stamp(390 - Math.sin(f * .16) * 12, 1235, pop(f, 30) * .85, .1);
      if (f >= 44) card(540, 470, pop(f, 44), ['GỬI BƯU ĐIỆN?!'], { w: 760, size: 78, rot: -.05 });
    });
  }],
  // 1914: parcel post is brand new.
  [101, f => {
    const cam = camera([540, 960, 1.12], [540, 960, 1.0], easeOut(prog(f, 101, 135)));
    cam.z += (f - 101) * .0008; cam.x += Math.sin((f - 101) * .05) * 14;
    outdoors(cam, f, { hz: 1100 });
    view(cam, 1, () => {
      postOffice(540, 1130, 1.45);
      POST(lerp(-200, 260, easeOut(prog(f, 150, 185))), 1460, .85, { expr: 'happy', arms: 'hold', f, seed: 2, walk: f < 185 ? f * .5 : null });
      [[700, 1470, 160], [900, 1470, 185], [795, 1345, 205]].forEach(([x, y, t]) => { if (f >= t) parcel(x, y - (1 - pop(f, t)) * 700, 1.05); });
      if (f < 160) card(540, 330, pop(f, 105), ['NĂM 1914'], { w: 520, size: 96 });
      else card(540, 330, pop(f, 164), ['MỚI: GỬI', 'BƯU KIỆN!'], { w: 640, size: 82, rot: .04 });
    });
  }],
  // May wants to visit grandma; the ticket costs too much.
  [250, f => {
    const pricey = 306;
    const cam = camera([540, 1000, 1.08], [540, 960, 1.0], easeOut(prog(f, 250, 275)));
    cam.z += (f - 250) * .0005; shake(cam, f, pricey + 4, 18);
    room(cam, f < pricey ? '#d9c39a' : '#bfa48c');
    view(cam, 1, () => {
      MAY(310, 1450, 1.1, { expr: f < pricey ? 'happy' : 'sad', arms: f < pricey ? 'up' : 'cheek', f, seed: 5, tilt: f < pricey ? Math.sin(f * .25) * .07 : .05 });
      person(820, 1420, .9, { kind: 'dad', expr: f < pricey ? 'happy' : 'shock', arms: f < pricey ? 'hang' : 'flail', f, seed: 7 });
      if (f < pricey) {
        // thought bubble with grandma
        for (const [x, y, r] of [[470, 880, 18], [500, 828, 28]]) ell(x, y, r, r, '#fff', 7);
        at(600, 540, pop(f, 258), () => { ell(0, 0, 310, 250, '#fff', 9); ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 300, 240, 0, 0, TAU); ctx.clip(); person(0, 330, .8, { kind: 'granny', expr: 'happy', arms: 'up', f, seed: 3 }); ctx.restore(); });
      } else {
        at(560, 560, pop(f, pricey), () => {
          box(-330, -170, 660, 340, 34, '#ffd9a0', 10); poly([[170, -165], [170, 165]], null, 7, true);
          words('VÉ TÀU', -75, -60, 94, INK); words('ĐẮT QUÁ!', -75, 70, 82, '#c23b3f'); words('$$$', 250, 0, 60, INK);
        }, -.06 + Math.sin(f * .3) * .02);
        for (let i = 0; i < 5; i++) { const q = ((f + i * 8) % 36) / 36; at(160 + i * 190, 800 + q * 160, 1 - q, () => { ell(0, 0, 30, 30, '#ffd24a', 6); words('¢', 0, 2, 40, INK); }); }
      }
    });
  }],
  // Mum and dad's bright idea: stamps on her coat.
  [371, f => {
    const stick = 434;
    if (f < stick) {
      const cam = camera([540, 960, 1.0], [540, 940, 1.1], prog(f, 371, stick));
      room(cam);
      view(cam, 1, () => {
        person(270, 1440, 1.0, { kind: 'mom', expr: f < 398 ? 'flat' : 'smug', arms: f < 398 ? 'cheek' : 'point', f, seed: 4 });
        person(810, 1440, 1.0, { kind: 'dad', expr: f < 398 ? 'flat' : 'wink', arms: f < 398 ? 'cross' : 'thumb', f, seed: 7 });
        if (f >= 398) {
          at(540, 520, pop(f, 398), () => { ell(0, 0, 130, 140, '#ffe45e', 10); box(-62, 125, 124, 80, 18, '#8a909c', 8); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + f * .03; limb([[Math.cos(a) * 180, Math.sin(a) * 180], [Math.cos(a) * 240, Math.sin(a) * 240]], '#ffe45e', 20); } words('!', 0, 0, 160, INK); });
          burst(540, 520, 340, prog(f, 398, 416));
        } else at(540, 560 + Math.sin(f * .2) * 14, pop(f, 374), () => words('?', 0, 0, 230, '#fff0c9', 30));
      });
    } else {
      const cam = camera([540, 1060, 1.18], [540, 1050, 1.3], prog(f, stick, 488));
      for (const t of [436, 450, 462]) shake(cam, f, t, 14, 7);
      room(cam, '#e7d3a8');
      view(cam, 1, () => {
        MAY(540, 1640, 1.65, { expr: f < 462 ? 'shock' : 'happy', arms: 'up', noLegs: false, f, seed: 5 });
        [[455, 1245, 436, -.15], [625, 1265, 450, .18], [540, 1350, 462, .02]].forEach(([x, y, t, r]) => { if (f >= t) { stamp(x, y, 1.5 - pop(f, t, 8) * .7, r); burst(x, y, 150, prog(f, t, t + 12)); } });
      });
    }
  }],
  // 53 cents in stamps.
  [488, f => {
    const cam = camera([540, 960, 1.14], [540, 960, 1.0], easeOut(prog(f, 488, 505)));
    cam.z += (f - 488) * .001; shake(cam, f, 494, 20);
    room(cam, '#c9b08a');
    view(cam, 1, () => {
      POST(850, 1420, .9, { expr: 'happy', arms: 'thumb', f, seed: 2 });
      MAY(300, 1420, .95, { expr: 'wink', arms: 'hang', f, seed: 5 });
      stamp(300, 1195, .8, -.1);
      card(540, 520, pop(f, 494), ['53 XU'], { w: 640, size: 170, fill: '#fff0c9', color: '#c23b3f', rot: -.05 });
      confetti(f, 498, 26);
    });
  }],
  // Riding the mail car, with a relative who works for the post.
  [544, f => {
    const kin = 586;
    const cam = camera([540, 960, 1.0], [540, 1010, 1.13], smooth(prog(f, kin, 640)));
    view(cam, .25, () => sky('day', f * 6));
    view(cam, .6, () => { hills(1150, false); for (let i = 0; i < 6; i++) { const x = ((i * 330 - f * 22) % 1980 + 1980) % 1980 - 450; limb([[x, 1260], [x, 1130]], '#6d4226', 26); ell(x, 1080, 90, 110, '#5fa564', 8); } });
    view(cam, 1, () => {
      ground(1360, false);
      limb([[-400, 1525], [1500, 1525]], '#6c7482', 22);
      for (let i = 0; i < 12; i++) { const x = ((i * 160 - f * 40) % 1920 + 1920) % 1920 - 420; box(x, 1535, 70, 26, 6, '#6d4226', 6); }
      mailCar(f, bob => {
        MAY(440, 1315 + bob, .8, { expr: 'happy', arms: f < kin ? 'up' : 'hang', f, seed: 5, tilt: Math.sin(f * .3) * .05 });
        stamp(440, 1125 + bob, .65, .08);
        POST(lerp(1060, 665, easeOut(prog(f, 560, kin + 6))), 1315 + bob, .8, { expr: 'happy', arms: f < kin + 6 ? 'hang' : 'thumb', f, seed: 2 });
      });
      if (f >= kin + 6) card(540, 450, pop(f, kin + 6), ['CÓ NGƯỜI NHÀ', 'ĐI CÙNG'], { w: 720, size: 76 });
    });
  }],
  // Delivered to grandma's door, and signed for.
  [649, f => {
    const sign = 696;
    const cam = f < sign ? camera([540, 960, 1.0], [540, 990, 1.08], prog(f, 649, sign)) : camera([540, 1040, 1.2], [540, 1010, 1.08], easeOut(prog(f, sign, sign + 20)));
    shake(cam, f, 712, 16);
    outdoors(cam, f, { hz: 1130 });
    view(cam, 1, () => {
      house(760, 1250, 1.0);
      const walkIn = easeOut(prog(f, 649, 690));
      POST(lerp(-340, 170, walkIn), 1450, .85, { expr: 'happy', arms: f < sign ? 'hang' : 'hold', f, seed: 2, walk: f < 690 ? f * .55 : null });
      const hug = smooth(prog(f, 708, 726));
      MAY(lerp(lerp(-160, 420, walkIn), 630, hug), 1470, .78, { expr: 'happy', arms: 'up', f, seed: 5, walk: (f < 690 || (f >= 708 && f < 726)) ? f * .6 : null });
      stamp(lerp(lerp(-160, 420, walkIn), 630, hug), 1288, .6, .08);
      person(840, 1440, .95, { kind: 'granny', expr: f < 686 ? 'flat' : f < 708 ? 'shock' : 'happy', arms: f < 686 ? 'hang' : f < 708 ? 'cheek' : 'up', f, seed: 3 });
      if (f >= sign) {
        card(360, 520, pop(f, sign), ['PHIẾU NHẬN', '1 cháu gái ✓'], { w: 600, size: 72, fill: '#ffffff', rot: -.05 });
        for (let i = 0; i < 4; i++) { const q = ((f + i * 12) % 40) / 40; if (f >= 712) at(720 + Math.sin(i * 3) * 150, 920 - q * 220, Math.sin(q * Math.PI), () => { ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-80, -30, -30, -80, 0, -35); ctx.bezierCurveTo(30, -80, 80, -30, 0, 30); paint('#e8484c', 7); }); }
      }
    });
  }],
  // Later the post office has to spell it out.
  [757, f => {
    const please = 834, stop = 864;
    const cam = camera([540, 960, 1.0], [540, 970, 1.07], prog(f, 757, please));
    if (f >= please) cam.z = 1.07 + (f - please) * .0012;
    if (f >= stop) { cam.z += pop(f, stop) * .07; cam.r = pop(f, stop) * .035; }
    shake(cam, f, 836, 14); shake(cam, f, stop, 26, 10);
    outdoors(cam, f, { light: f < please ? 'day' : 'gold', hz: 1130 });
    view(cam, 1, () => {
      postOffice(540, 1160, 1.2);
      POST(780, 1460, .98, { expr: f < please ? 'flat' : f < stop ? 'sad' : 'strain', arms: f < please ? 'cross' : f < stop ? 'hold' : 'flail', f, seed: 2 });
      // a queue of hopeful parents and kids with stamps
      const q = easeOut(prog(f, 790, 830));
      person(lerp(-500, 130, q), 1440, .8, { kind: 'dad', expr: f < stop ? 'happy' : 'shock', arms: 'hang', f, seed: 7, walk: q < 1 ? f * .55 : null });
      MAY(lerp(-340, 290, q), 1465, .66, { expr: f < stop ? 'happy' : 'shock', arms: f < stop ? 'up' : 'cheek', f, seed: 9, walk: q < 1 ? f * .6 : null });
      stamp(lerp(-340, 290, q), 1312, .5, .1);
      person(lerp(-200, 470, q), 1445, .74, { kind: 'mom', expr: f < stop ? 'happy' : 'sad', arms: 'hang', f, seed: 4, walk: q < 1 ? f * .55 : null });
      if (f < please) { if (f >= 790) card(540, 440, pop(f, 790), ['THÔNG BÁO'], { w: 520, size: 80 }); }
      else if (f < stop) card(540, 470, pop(f, please), ['LÀM ƠN...'], { w: 600, size: 100 });
      else { card(540, 480, pop(f, stop), ['ĐỪNG GỬI', 'TRẺ CON!'], { w: 800, size: 124, fill: '#e8484c', color: '#fff', rot: -.04 }); burst(540, 480, 520, prog(f, stop, stop + 16)); }
    });
  }],
], [101, 250, 757]);
