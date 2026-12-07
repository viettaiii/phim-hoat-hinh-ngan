// 07. Dịch nhảy múa, Strasbourg 1518. Frames at 30 fps, locked to the voiceover's pauses.
HATS.coif = () => { ctx.beginPath(); ctx.ellipse(0, -62, 140, 100, 0, Math.PI, TAU); ctx.closePath(); paint('#fdf6e8', 8); for (const d of [-1, 1]) limb([[d * 122, -68], [d * 142, 20], [d * 120, 80]], '#fdf6e8', 38); };
HATS.beret = col => { ell(0, -108, 150, 52, col, 8); box(-112, -96, 224, 26, 10, '#2f2430', 6); limb([[70, -130], [150, -200], [190, -190]], '#e8484c', 16); };
Object.assign(LOOK, {
  lady: { shirt: '#d9534a', cloth: '#7a3150', hat: () => HATS.coif() },
  woman: { shirt: '#4c9a72', cloth: '#2f5c46', hat: () => HATS.coif() },
  manA: { shirt: '#3f74b5', cloth: '#33405c', hat: () => HATS.beret('#c9783a') },
  manB: { shirt: '#c9a23a', cloth: '#6d4226', hat: () => HATS.hair() },
  manC: { shirt: '#8a5ea8', cloth: '#4a3a5c', hat: () => HATS.beret('#4c9a72') },
  mayor: { shirt: '#7a3150', cloth: '#33405c', hat: () => HATS.beret('#33405c'), face: () => moustache() },
});
const SKIRT = { lady: '#b9403f', woman: '#3d8260' };
const KINDS = ['manA', 'woman', 'manB', 'lady', 'manC', 'woman'];
function dancer(x, y, s, kind, f, seed, { expr = null, still = false } = {}) {
  const beat = f * .42 + seed * 1.7, hop = still ? 0 : -Math.abs(Math.sin(beat)) * 46 * s, rot = still ? 0 : Math.sin(beat) * .13;
  shadow(x, y, 130 * s);
  at(x, y + hop, 1, () => {
    const arms = still ? 'hang' : ['up', 'flail', 'point', 'up'][(Math.floor(beat / Math.PI) + seed) % 4];
    person(0, 0, s, { kind, expr: expr || (seed % 3 === 0 ? 'strain' : seed % 3 === 1 ? 'happy' : 'wink'), arms, walk: still ? undefined : beat * 1.6, f, seed });
    if (SKIRT[kind]) at(0, 0, s, () => { poly([[-88, -172], [88, -172], [150 + Math.sin(beat) * 20, -52], [-150 + Math.sin(beat) * 20, -52]], SKIRT[kind], 7); box(-92, -184, 184, 30, 8, '#ffd24a', 6); });
  }, rot);
}
function note(x, y, s, col = '#ffe45e') { at(x, y, s, () => { limb([[18, -4], [18, -92]], col, 12); limb([[18, -92], [52, -66]], col, 12); ell(0, 0, 26, 20, col, 7, -.4); }); }
function notes(f, n, x0, y0, w) { for (let i = 0; i < n; i++) { const q = ((f + i * 17) % 55) / 55; note(x0 + rnd(i + 3) * w + Math.sin(q * 6 + i) * 24, y0 - q * 240, Math.sin(q * Math.PI) * .9, ['#ffe45e', '#7fd0ff', '#ff9ec0'][i % 3]); } }
function timberHouse(x, base, s, k) {
  at(x, base, s, () => {
    const wall = ['#f2dfb4', '#f4c9a0', '#dfe6c9', '#efd0d0'][k % 4];
    box(-140, -430, 280, 430, 6, wall, 8);
    for (const [a, b] of [[[-140, -290], [140, -290]], [[-140, -150], [140, -150]], [[-60, -430], [-60, -150]], [[70, -430], [70, -150]], [[-140, -290], [-60, -430]], [[140, -290], [70, -430]]]) limb([a, b], '#7a4a2c', 10);
    for (const wx of [-30, 20]) box(wx - 18, -385, 40, 60, 6, '#7fb8d8', 6);
    box(-40, -120, 80, 120, 30, '#8a5233', 7);
    poly([[-170, -420], [0, -620 - (k % 2) * 60], [170, -420]], ['#a8483c', '#6d5b7a', '#8a5233'][k % 3], 8);
  });
}
function spire(x, base) { at(x, base, 1, () => { box(-110, -620, 220, 620, 4, '#c9806a', 8); poly([[-100, -620], [0, -1040], [100, -620]], '#b5705c', 8); ell(0, -430, 58, 58, '#7fb8d8', 8); ell(0, -430, 22, 22, '#ffd24a', 5); for (const d of [-60, 0, 60]) box(d - 16, -320, 32, 130, 16, '#5a3a4c', 6); }); }
function town(cam, f, { light = 'day', hz = 1150 } = {}) {
  view(cam, .25, () => sky(light, f));
  view(cam, .45, () => spire(850, hz));
  view(cam, .7, () => { for (let i = -2; i < 7; i++) timberHouse(i * 285 + 60, hz + 14, .92 + (Math.abs(i) % 3) * .05, i + 8); });
  view(cam, 1, () => {
    box(-700, hz, 2500, 1500, 0, light === 'gold' ? '#b58a78' : '#c4ab94', 8);
    for (let r = 0; r < 12; r++) for (let i = -4; i < 14; i++) ell(i * 150 + (r % 2) * 75, hz + 40 + r * r * 4 + r * 55, 46, 15 + r, 'rgba(90,60,80,.18)', 0);
  });
}
function crossed(x, y, s, f) { if (s <= 0) return; at(x, y, s, () => { ell(0, 0, 130, 130, '#fff0c9', 10); note(-12, 40, 1.4, '#3f74b5'); limb([[-88, -88], [88, 88]], '#e8303a', 26); }); }
function bunting(x, y, s) { if (s <= 0) return; at(x, y, s, () => { ell(0, 0, 130, 130, '#fff0c9', 10); limb([[-100, -40], [0, -10], [100, -40]], '#8a5233', 8); for (let i = -2; i <= 2; i++) { const yy = -15 - Math.abs(i) * 12; poly([[i * 38 - 18, yy], [i * 38 + 18, yy], [i * 38, yy + 52]], ['#e8484c', '#ffd24a', '#4c9a72'][(i + 2) % 3], 6); } limb([[-88, -88], [88, 88]], '#e8303a', 26); }); }
function crowd(f, n, y0, rows) {
  for (let r = 0; r < rows; r++) {
    const per = Math.ceil(n / rows), s = lerp(.36, .66, r / Math.max(1, rows - 1)), y = y0 + r * 130;
    const count = Math.min(per, n - r * per);
    for (let i = 0; i < count; i++) dancer(540 + (i - (count - 1) / 2) * (1100 / per) + (r % 2 ? 30 : -30) + (rnd(r * 9 + i) - .5) * 36, y + rnd(i + r) * 36, s, KINDS[(i + r * 2) % 6], f, r * 7 + i);
  }
}
function drum(x, y, s, f) { at(x, y, s, () => { box(-80, -130, 160, 130, 18, '#b9403f', 8); ell(0, -130, 80, 26, '#fff0c9', 8); for (let i = -2; i < 2; i++) poly([[i * 40, -115], [i * 40 + 20, -12], [i * 40 + 40, -115]], null, 5, true); for (const d of [-1, 1]) limb([[d * 60, -200 - Math.max(0, Math.sin(f * .6 + d)) * 40], [d * 20, -145]], '#8a5233', 12); }); }

film([
  // Hook: a street that cannot stop dancing.
  [0, f => {
    const cam = camera([540, 1090, 1.38], [540, 960, 1.0], smooth(prog(f, 6, 70)));
    town(cam, f);
    view(cam, 1, () => {
      dancer(190, 1330, .72, 'manA', f, 2); dancer(900, 1340, .72, 'manC', f, 5);
      dancer(540, 1450, 1.12, 'lady', f, 3);
      notes(f, 5, 120, 900, 840);
      if (f >= 46) card(540, 400, pop(f, 46), ['NHẢY MÃI', 'KHÔNG DỪNG!'], { w: 640, size: 86, rot: -.04 });
    });
  }],
  // Summer 1518: a woman steps out and starts dancing.
  [102, f => {
    const go = 200, out = easeOut(prog(f, 172, 198));
    const cam = camera([540, 960, 1.0], [540, 1080, 1.22], smooth(prog(f, 190, 250)));
    shake(cam, f, go, 14);
    town(cam, f);
    view(cam, 1, () => {
      person(190, 1330, .74, { kind: 'manB', expr: f < go ? 'flat' : 'shock', arms: f < go ? 'hang' : 'cheek', f, seed: 4 });
      person(900, 1330, .74, { kind: 'woman', expr: f < go ? 'happy' : 'shock', arms: f < go ? 'hold' : 'cheek', f, seed: 6 });
      if (f >= 172) dancer(540, lerp(1170, 1450, out), lerp(.5, 1.05, out), 'lady', f, 3, { still: f < go, expr: f < go ? 'flat' : 'happy' });
      if (f >= go) notes(f, 3, 380, 900, 320);
    });
    card(540, 330, pop(f, 104), ['HÈ NĂM 1518'], { w: 580, size: 84 });
    if (f >= 164) card(540, 500, pop(f, 164), ['STRASBOURG'], { w: 520, size: 70, fill: '#cfe8ff', rot: .03 });
  }],
  // No music, no festival, day after day.
  [256, f => {
    const days = 313;
    if (f < days) {
      const cam = camera([540, 1050, 1.15], [540, 1070, 1.24], prog(f, 256, days));
      shake(cam, f, 262, 12); shake(cam, f, 287, 12);
      town(cam, f);
      view(cam, 1, () => { dancer(540, 1440, 1.1, 'lady', f, 3, { expr: 'happy' }); });
      crossed(300, 480, pop(f, 261), f); bunting(780, 480, pop(f, 286));
    } else {
      const i = Math.min(3, Math.floor((f - days) / 15)), night = (f - days) % 30 >= 15;
      const cam = camera([540, 960, 1.0], [540, 1020, 1.12], prog(f, days, 388));
      town(cam, f, { light: night ? 'gold' : 'day' });
      view(cam, 1, () => { dancer(540, 1450, 1.1, 'lady', f * 1.15, 3, { expr: i < 2 ? 'happy' : 'strain' }); });
      if (night) { ctx.fillStyle = 'rgba(30,20,80,.34)'; ctx.fillRect(0, 0, W, H); ell(880, 300, 66, 66, '#fff6c0', 7); ell(850, 282, 54, 54, '#6a5590', 0); }
      card(430, 440, pop(f, days + i * 15, 7), [`NGÀY ${i + 1}`], { w: 400, size: 96 });
    }
  }],
  // Two, ten, hundreds.
  [388, f => {
    const ten = 420, many = 444;
    const cam = f < many ? camera([540, 1070, 1.2], [540, 1010, 1.08], prog(f, 388, many)) : camera([540, 1060, 1.18], [540, 940, 1.0], easeOut(prog(f, many, many + 34)));
    shake(cam, f, ten, 14); shake(cam, f, many, 20);
    town(cam, f, { hz: 1050 });
    view(cam, 1, () => {
      if (f < ten) { dancer(330, 1430, 1.0, 'lady', f, 3); dancer(lerp(1250, 760, easeOut(prog(f, 390, 404))), 1430, 1.0, 'manA', f, 2); }
      else if (f < many) crowd(f, 10, 1190, 3);
      else crowd(f, Math.min(34, 12 + (f - many)), 1100, 4);
      notes(f, 6, 80, 880, 920);
    });
    if (f < ten) card(540, 400, pop(f, 391), ['2 NGƯỜI'], { w: 560, size: 100 });
    else if (f < many) card(540, 400, pop(f, ten), ['10 NGƯỜI'], { w: 640, size: 100 });
    else card(540, 410, pop(f, many), ['HÀNG TRĂM?', '(theo một số tài liệu)'], { w: 720, size: 62 });
  }],
  // Emergency council and its brilliant plan.
  [516, f => {
    const idea = 581, plan = 596;
    const cam = f < plan ? camera([540, 960, 1.0], [540, 990, 1.1], prog(f, 516, plan)) : camera([540, 1000, 1.18], [540, 990, 1.12], easeOut(prog(f, plan, plan + 14)));
    shake(cam, f, plan, 20);
    view(cam, .6, () => {
      bricks(-600, -600, 2300, 3000, '#b8a48c');
      box(250, 330, 580, 460, 200, '#bfe4f6', 14);
      ctx.save(); ctx.beginPath(); ctx.roundRect(250, 330, 580, 460, 200); ctx.clip();
      for (let i = 0; i < 4; i++) dancer(320 + i * 150, 770, .34, KINDS[i], f, i);
      ctx.restore(); limb([[540, 340], [540, 780]], '#6d4226', 16);
    });
    view(cam, 1, () => {
      const exp = f < idea ? 'strain' : 'smug';
      person(180, 1330, .82, { kind: 'manC', expr: f < idea ? 'sad' : 'happy', arms: f < idea ? 'cheek' : 'up', noLegs: true, f, seed: 5 });
      person(900, 1330, .82, { kind: 'manA', expr: f < idea ? 'shock' : 'happy', arms: f < idea ? 'flail' : 'up', noLegs: true, f, seed: 2 });
      person(540, 1340, 1.05, { kind: 'mayor', expr: exp, arms: f < idea ? 'cheek' : f < plan ? 'point' : 'thumb', noLegs: true, f, seed: 8 });
      box(-80, 1280, 1240, 700, 20, '#8a5233', 10); box(-80, 1280, 1240, 50, 14, '#a8663c', 9);
      for (const x of [250, 820]) { box(x - 50, 1240, 100, 52, 6, '#fff6e6', 6); limb([[x + 70, 1280], [x + 100, 1190]], '#fff0c9', 12); }
      if (f >= idea && f < plan) { at(540, 640, pop(f, idea), () => { ell(0, 0, 80, 88, '#ffe45e', 9); box(-38, 78, 76, 50, 10, '#8a909c', 8); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; limb([[Math.cos(a) * 120, Math.sin(a) * 120], [Math.cos(a) * 165, Math.sin(a) * 165]], '#ffe45e', 14); } }); }
    });
    if (f < idea) card(540, 220, pop(f, 520), ['HỌP KHẨN!'], { w: 520, size: 84, fill: '#ffd9d0' });
    if (f >= plan) card(540, 250, pop(f, plan), ['DIỆU KẾ: CỨ', 'NHẢY CHO MỆT!'], { w: 760, size: 80, rot: -.04 });
  }],
  // A stage and hired musicians.
  [646, f => {
    const music = 680;
    const cam = camera([540, 1010, 1.14], [540, 960, 1.0], smooth(prog(f, 646, 710)));
    for (let i = 0; i < 4; i++) shake(cam, f, 650 + i * 7, 10, 6);
    town(cam, f, { hz: 1100 });
    view(cam, 1, () => {
      const drop = i => (1 - pop(f, 647 + i * 6, 9)) * -700;
      for (const [i, x] of [[0, 70], [1, 1010]]) box(x - 22, 560 + drop(i), 44, 720, 10, '#a8663c', 8);
      box(40, 560 + drop(2), 1000, 90, 14, '#c23b3f', 9); for (let i = 0; i < 10; i++) poly([[40 + i * 100, 646 + drop(2)], [90 + i * 100, 716 + drop(2)], [140 + i * 100, 646 + drop(2)]], i % 2 ? '#ffd24a' : '#c23b3f', 7);
      if (f >= 668) { dancer(300, 1200, .68, 'lady', f, 3); dancer(540, 1200, .68, 'manB', f, 4); dancer(780, 1200, .68, 'woman', f, 6); }
      box(30, 1200 + drop(3) * -.6, 1020, 110, 16, '#b5733f', 10); for (let i = 1; i < 8; i++) poly([[30 + i * 128, 1204 + drop(3) * -.6], [30 + i * 128, 1306 + drop(3) * -.6]], null, 5, true);
      if (f >= music) {
        const inx = k => (1 - easeOut(prog(f, music, music + 14))) * k;
        person(230 + inx(-500), 1490, .72, { kind: 'manC', expr: 'happy', arms: 'hold', noLegs: false, f: f * 2, seed: 5, tilt: Math.sin(f * .4) * .1 });
        drum(230 + inx(-500), 1490, .9, f);
        person(850 + inx(500), 1490, .72, { kind: 'manA', expr: 'wink', arms: 'hold', f: f * 2, seed: 2, tilt: -Math.sin(f * .4) * .1 });
        at(850 + inx(500), 1300, 1, () => { limb([[-120, 20], [90, -40]], '#d9a04a', 24); for (let i = 0; i < 4; i++) ell(-60 + i * 36, 4 - i * 10, 6, 6, INK, 0); });
        notes(f, 8, 80, 860, 920);
      }
    });
    if (f >= music + 6) card(540, 350, pop(f, music + 6), ['SÂN KHẤU + NHẠC CÔNG'], { w: 880, size: 66 });
  }],
  // Result: even more dancers.
  [736, f => {
    const boom = 766;
    if (f < boom) {
      const cam = camera([540, 1080, 1.2], [540, 1080, 1.34], prog(f, 736, boom));
      town(cam, f, { light: 'gold' });
      view(cam, 1, () => { person(540, 1480, 1.2, { kind: 'mayor', expr: 'smug', arms: 'cross', f, seed: 8 }); });
      at(880, 520 + Math.sin(f * .2) * 14, pop(f, 740), () => words('?', 0, 0, 230, '#fff0c9', 30));
    } else {
      const cam = camera([540, 1180, 1.5], [540, 940, 1.0], easeOut(prog(f, boom, boom + 22)));
      cam.r = Math.sin(prog(f, boom, 815) * Math.PI) * .045; shake(cam, f, boom, 28, 10);
      town(cam, f, { light: 'gold', hz: 1000 });
      view(cam, 1, () => {
        crowd(f, 40, 1040, 4);
        dancer(540, 1560, .92, 'mayor', f, 8, { expr: f < 790 ? 'shock' : 'strain', still: f < 790 });
        notes(f, 10, 40, 860, 1000);
      });
      card(540, 380, pop(f, boom + 2), ['CÒN ĐÔNG HƠN!'], { w: 800, size: 90, rot: -.05 });
    }
  }],
], [102, 388, 516]);
