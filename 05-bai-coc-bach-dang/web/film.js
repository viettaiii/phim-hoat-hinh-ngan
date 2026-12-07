// 05. Bãi cọc Bạch Đằng. Frames at 30 fps, locked to the voiceover's pauses.
const BED = 1660, TIPS = 1265;

// Sail behind, crew in front of it, hull in front of the crew.
function ship(x, y, s, { f = 0, sail = '#c9505a', crew = [], rot = 0, dir = 1, hull = '#7a4a2c' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (sail) at(0, 0, s, () => {
    limb([[-30, -80], [-30, -540]], '#6d4226', 20);
    ctx.beginPath(); ctx.moveTo(-18, -525); ctx.quadraticCurveTo(250 + Math.sin(f * .1 + x) * 18, -400, -18, -230); ctx.closePath(); paint(sail, 8);
    poly([[-30, -540], [-135, -512], [-30, -482]], sail, 7);
  }, 0, dir);
  for (const [dx, o, k = .46] of crew) person(dx * s, 0, k * s, { noLegs: true, f, ...o });
  boat(0, 0, s, { f, hull, dir });
  ctx.restore();
}
function stakes(f, n = 9, from = null, h = 310) {
  for (let i = 0; i < n; i++) {
    const x = -20 + i * (1120 / (n - 1)) + (rnd(i) - .5) * 40, hh = h + (rnd(i + 7) - .5) * 60, tilt = (rnd(i + 3) - .5) * .22;
    let drop = 0;
    if (from !== null) { if (f < from + i * 9 - 6) continue; drop = (1 - easeOut(prog(f, from + i * 9 - 6, from + i * 9))) * -520; }
    stake(x, BED + drop, hh, tilt);
  }
}
function mud() { box(-600, BED - 20, 2300, 900, 0, '#8a6a45', 8); for (let i = 0; i < 24; i++) ell(rnd(i) * 1400 - 150, BED + 30 + rnd(i + 9) * 220, 26, 10, '#6d5236', 0); }
// Estuary: sky and hills, riverbed, whatever floats, then the tide in front.
function estuary(cam, f, { light = 'day', hz = 940 } = {}) {
  view(cam, .25, () => sky(light, f));
  view(cam, .55, () => { hills(hz, light === 'gold'); canopy(hz + 10, light === 'gold' ? '#6d6a4a' : '#5fa564', f, 7, 70); });
  view(cam, 1, () => { box(-600, hz + 20, 2300, 2000, 0, light === 'gold' ? '#7d8f8a' : '#7fbfcb', 7); mud(); });
}
const HAN = (o = {}) => ({ kind: 'han', expr: 'smug', arms: 'cross', seed: 2, ...o });
const VIET = (o = {}) => ({ kind: 'viet', expr: 'happy', arms: 'up', seed: 6, ...o });

film([
  // Hook: a proud admiral, and what hides under his keel.
  [0, f => {
    const t = smooth(prog(f, 22, 56));
    const cam = camera([540, 860, 1.3], [540, 1080, 1.0], t);
    cam.z += f * .0004; shake(cam, f, 62, 14);
    estuary(cam, f);
    view(cam, 1, () => {
      stakes(f);
      ship(520, 1110, 1.35, { f, crew: [[30, HAN({ arms: 'point' }), .62], [-170, HAN({ expr: 'happy', arms: 'up', seed: 8 }), .38]] });
      river(1120, f, lerp(.96, .7, smooth(prog(f, 36, 58))));
      if (f >= 62) card(540, 330, pop(f, 62), ['COI CHỪNG', 'CON NƯỚC!'], { w: 640, size: 84, rot: -.05 });
    });
  }],
  // 938: the Southern Han fleet arrives by sea.
  [98, f => {
    const cam = camera([500, 960, 1.12], [580, 960, 1.0], prog(f, 98, 214));
    estuary(cam, f);
    view(cam, 1, () => {
      const go = (f - 98) * 2.6;
      ship(660 + go * .6, 990, .55, { f, crew: [[40, HAN({ seed: 4 })]] });
      ship(60 + go * .8, 1100, .75, { f, crew: [[40, HAN({ expr: 'happy', arms: 'up', seed: 5 })]] });
      ship(250 + go, 1300, 1.15, { f, crew: [[-150, HAN({ expr: 'happy', arms: 'up', seed: 7 }), .42], [90, HAN({ arms: 'point' }), .52]] });
      river(1320, f);
      card(300, 340, pop(f, 100), ['NĂM 938'], { w: 440, size: 90 });
      if (f >= 160) card(740, 540, pop(f, 160), ['QUÂN NAM HÁN'], { w: 600, size: 66, fill: '#ffd9d9' });
    });
  }],
  // Stakes go into the riverbed at low water.
  [215, f => {
    const cam = camera([540, 1010, 1.0], [560, 1080, 1.08], prog(f, 215, 318));
    for (let i = 0; i < 7; i++) shake(cam, f, 228 + i * 9, 9, 6);
    estuary(cam, f, { hz: 900 });
    view(cam, 1, () => {
      box(-600, 1130, 2300, 70, 20, '#c9a56a', 8);
      person(280, 1150, .95, { kind: 'ngo', expr: f < 270 ? 'flat' : 'wink', arms: f < 270 ? 'point' : 'thumb', f, seed: 1 });
      person(740, 1150, .62, VIET({ f, arms: Math.floor(f / 5) % 2 ? 'up' : 'hold', expr: 'strain' }));
      person(930, 1150, .62, VIET({ f: f + 5, arms: Math.floor(f / 5) % 2 ? 'hold' : 'up', expr: 'strain', seed: 9 }));
      stakes(f, 7, 228, 280);
      river(1560, f, .5);
      card(700, 470, pop(f, 218), ['NGÔ QUYỀN'], { w: 520, size: 80 });
      if (f >= 276) for (let i = 0; i < 4; i++) { const q = ((f + i * 8) % 30) / 30; at(120 + i * 300, 1290, Math.sin(q * Math.PI) * 1.3, () => star(0, 0, 34, '#fff6a0', 6), q * 3); }
    });
  }],
  // The tide comes in and the stakes vanish.
  [319, f => {
    const up = smooth(prog(f, 320, 350)), level = lerp(1560, 1080, up);
    const cam = camera([540, 1150, 1.15], [540, 1050, 1.0], up);
    estuary(cam, f);
    view(cam, 1, () => {
      stakes(f, 9);
      river(level, f * 2, lerp(.5, .97, smooth(prog(f, 332, 352))));
      if (f < 346) card(540, 480, pop(f, 320), ['NƯỚC LỚN'], { w: 520, size: 86, fill: '#cdeeff' });
      else { card(540, 480, pop(f, 346), ['CỌC ĐÂU?'], { w: 500, size: 86 }); person(870, level + 40 - pop(f, 354) * 40, .6, VIET({ f, arms: 'thumb', expr: 'wink', noLegs: true })); }
    });
  }],
  // A small boat provokes them, then pretends to run.
  [384, f => {
    const turn = 424, flee = prog(f, turn, 467);
    const cam = camera([540, 1040, 1.05], [580, 1060, 1.12], prog(f, 384, 467));
    shake(cam, f, turn, 14);
    estuary(cam, f);
    view(cam, 1, () => {
      ship(40 + prog(f, 384, 467) * 190, 1060, .72, { f, crew: [[40, HAN({ expr: f < turn ? 'shock' : 'happy', arms: f < turn ? 'cheek' : 'point' })]] });
      const x = f < turn ? lerp(980, 700, easeOut(prog(f, 384, 408))) : 700 + flee * 330;
      ship(x, 1330, .95, { f, sail: null, dir: f < turn ? -1 : 1, hull: '#b9803f', crew: [
        [-110, VIET({ expr: f < turn ? 'smug' : 'shock', arms: f < turn ? 'point' : 'flail' }), .55],
        [80, VIET({ expr: f < turn ? 'happy' : 'wink', arms: f < turn ? 'up' : 'cheek', seed: 9 }), .55]] });
      river(1340, f);
      if (f >= 400 && f < turn) bubble(720, 780, pop(f, 400), 'Lêu lêu!', 80);
      if (f >= turn + 4) bubble(560, 780, pop(f, turn + 4), 'Ối, thua rồi!', 72);
    });
  }],
  // Admiral Hoang Thao gives chase, right over the trap.
  [468, f => {
    const reveal = smooth(prog(f, 515, 538));
    const cam = camera([560, 900, 1.35], [540, 1100, 1.0], reveal);
    cam.z += (f - 468) * .0004; shake(cam, f, 472, 16);
    estuary(cam, f);
    view(cam, 1, () => {
      stakes(f);
      ship(400 + prog(f, 468, 572) * 230, 1110, 1.25, { f: f * 2, crew: [[40, HAN({ expr: 'happy', arms: 'point' }), .66], [-170, HAN({ expr: 'happy', arms: 'up', seed: 8 }), .38]] });
      river(1120, f * 2, lerp(.96, .62, reveal));
      if (f >= 482 && f < 520) bubble(800, 520, pop(f, 482), 'Đuổi!', 84);
      if (f >= 530) at(540, 1450, pop(f, 530), () => words('! ! !', 0, 0, 110, '#ffe45e', 24));
    });
    if (f < 515) card(350, 270, pop(f, 470), ['HOẰNG THÁO'], { w: 540, size: 76, fill: '#ffd9d9' });
  }],
  // Then... the tide goes out.
  [573, f => {
    const down = smooth(prog(f, 594, 618)), level = lerp(1120, 1450, down);
    const cam = camera([540, 1180, 1.2], [540, 1130, 1.04], down);
    cam.z += (f - 573) * .0008; shake(cam, f, 612, 20);
    estuary(cam, f, { light: 'gold' });
    view(cam, 1, () => {
      stakes(f);
      const y = Math.min(level - 10, 1215);
      ship(540, y, 1.15, { f: down > .8 ? 0 : f, rot: -.13 * prog(f, 608, 616), crew: [[40, HAN({ expr: f < 605 ? 'flat' : 'shock', arms: f < 605 ? 'cross' : 'cheek' }), .66], [-170, HAN({ expr: 'shock', arms: 'flail', seed: 8 }), .38]] });
      river(level, f, lerp(.9, .8, down));
      if (f >= 596) card(540, 430, pop(f, 596), ['NƯỚC RÚT'], { w: 540, size: 88, fill: '#cdeeff', rot: .04 });
    });
    if (f < 596) at(850, 420 + Math.sin(f * .2) * 14, pop(f, 574), () => words('?', 0, 0, 230, '#fff0c9', 30));
  }],
  // The way in was wide open; the way back is all stakes.
  [621, f => {
    const home = 677, hit = 702;
    if (f < home) {
      const cam = camera([540, 1010, 1.12], [540, 1000, 1.0], prog(f, 621, home));
      estuary(cam, f);
      view(cam, 1, () => {
        ship(150 + easeOut(prog(f, 621, home)) * 520, 1260, 1.0, { f, crew: [[40, HAN({ expr: 'happy', arms: 'thumb' }), .62]] });
        river(1270, f, .97);
        card(540, 420, pop(f, 624), ['LƯỢT VÀO'], { w: 540, size: 84, fill: '#d6f5c8' });
        at(540, 1420, pop(f, 632), () => { poly([[-300, -34], [150, -34], [150, -90], [310, 0], [150, 90], [150, 34], [-300, 34]], '#7fd36a', 10); });
      });
    } else {
      const cam = camera([430, 1100, 1.25], [540, 1080, 1.0], easeOut(prog(f, home, hit + 8)));
      if (f >= hit) { cam.z += (f - hit) * .0016; cam.r = pop(f, hit) * .04; }
      shake(cam, f, hit, 28, 10);
      estuary(cam, f, { light: 'gold' });
      view(cam, 1, () => {
        stakes(f);
        ship(790, 1075, .55, { f: 0, rot: .2, crew: [[40, HAN({ expr: 'shock', arms: 'flail', seed: 4, f })]] });
        ship(430, 1200, 1.1, { f: 0, rot: -.14, crew: [[40, HAN({ expr: f < hit ? 'sad' : 'shock', arms: 'cheek', f }), .66], [-170, HAN({ expr: 'sad', arms: 'flail', seed: 8, f }), .38]] });
        river(1430, f, .82);
        if (f >= hit) for (let i = 0; i < 5; i++) { const k = pop(f, hit + i * 2, 8); if (k > 0) stake(40 + i * 170, BED, 260 + k * (70 + (i % 2) * 90), (i % 2 ? .08 : -.08)); }
        ship(880, 1610 - pop(f, hit + 6) * 30, .5, { f, sail: null, dir: -1, hull: '#b9803f', crew: [[-90, VIET({ f, expr: 'happy' }), .7], [110, VIET({ f, expr: 'wink', arms: 'thumb', seed: 9 }), .7]] });
        card(540, 400, pop(f, f < hit ? home + 2 : hit), f < hit ? ['LƯỢT VỀ...'] : ['TOÀN LÀ CỌC!'], { w: f < hit ? 540 : 700, size: 84, fill: f < hit ? '#fff0c9' : '#ffd9d9' });
        if (f >= hit) burst(430, 1200, 480, prog(f, hit, hit + 16));
      });
    }
  }],
], [98, 215, 621]);
