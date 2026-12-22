// Ready-made backdrops. Each is scene(cam, f, ...) and leaves the floor free around y = 1250-1450.
// Already elsewhere: hall() and outdoors() in common.js, sunburst() in props.js.
function floorBoards(y, col) { box(-600, y, 2300, 1500, 0, col, 8); for (let i = 1; i < 9; i++) poly([[-600, y + i * i * 14 + i * 40], [1700, y + i * i * 14 + i * 40]], null, 4, true); }

// Throne room.
function palace(cam, f) {
  view(cam, .6, () => {
    box(-600, -600, 2300, 3000, 0, '#9c2f3c', 0);
    for (let x = -480; x < 1600; x += 240) for (let y = 120; y < 1100; y += 240) { ell(x + (y % 480 ? 120 : 0), y, 46, 46, '#b64148', 0); ell(x + (y % 480 ? 120 : 0), y, 18, 18, '#d99a3a', 0); }
    box(-600, -600, 2300, 640, 0, '#6d1f2c', 8);
    for (let x = -560; x < 1700; x += 120) ell(x, 40, 62, 44, '#ffd24a', 7);
    // throne back
    ctx.beginPath(); ctx.moveTo(300, 1250); ctx.lineTo(300, 720); ctx.quadraticCurveTo(540, 470, 780, 720); ctx.lineTo(780, 1250); ctx.closePath(); paint('#e8a81c', 10);
    ell(540, 760, 90, 90, '#ffd24a', 8); ell(540, 760, 40, 40, '#e8484c', 6);
    for (const x of [90, 990]) { box(x - 55, -600, 110, 1850, 20, '#c23b3f', 9); for (let y = 300; y < 1200; y += 300) box(x - 62, y, 124, 40, 12, '#ffd24a', 7); }
  });
  view(cam, 1, () => { floorBoards(1250, '#7a4a3a'); poly([[400, 1250], [680, 1250], [900, 2400], [180, 2400]], '#c23b3f', 8); });
}

// Village communal house with a brick yard and festival flags.
function courtyard(cam, f, light = 'day') {
  view(cam, .25, () => sky(light, f));
  view(cam, .55, () => {
    box(170, 800, 740, 380, 10, '#c98a5a', 9);
    for (let i = 0; i < 4; i++) box(215 + i * 175, 860, 120, 320, 8, '#6d4226', 8);
    ctx.beginPath(); ctx.moveTo(40, 840); ctx.quadraticCurveTo(210, 820, 300, 620); ctx.lineTo(780, 620); ctx.quadraticCurveTo(870, 820, 1040, 840); ctx.closePath(); paint('#8a3b34', 10);
    limb([[300, 620], [780, 620]], '#6d2c2a', 30);
    for (const d of [-1, 1]) limb([[540 + d * 240, 620], [540 + d * 300, 560]], '#6d2c2a', 24);
    for (const [x, c] of [[40, '#e8484c'], [1040, '#ffd24a']]) { limb([[x, 1180], [x, 480]], '#8a909c', 14); for (let i = 0; i < 5; i++) poly([[x + 8, 500 + i * 60], [x + 90 + Math.sin(f * .15 + i) * 14, 520 + i * 60], [x + 8, 550 + i * 60]], i % 2 ? '#4c9a72' : c, 6); }
  });
  view(cam, 1, () => street(1180));
}

// Open-air market: striped awnings and baskets.
function market(cam, f, light = 'day') {
  view(cam, .25, () => sky(light, f));
  view(cam, .6, () => {
    for (const [x, c] of [[-140, '#e8484c'], [360, '#3f74b5'], [860, '#4c9a72']]) {
      for (const d of [-1, 1]) limb([[x + d * 190, 1180], [x + d * 190, 800]], '#6d4226', 20);
      poly([[x - 250, 840], [x - 190, 720], [x + 190, 720], [x + 250, 840]], '#fff6e6', 9);
      for (let i = 0; i < 3; i++) poly([[x - 250 + i * 200, 840], [x - 190 + i * 152, 720], [x - 114 + i * 152, 720], [x - 150 + i * 200, 840]], c, 6);
      for (let i = 0; i < 5; i++) ell(x - 200 + i * 100, 846, 52, 26 + Math.sin(f * .12 + i) * 3, c, 6);
      box(x - 200, 1050, 400, 130, 12, '#a8663c', 9);
      for (let i = 0; i < 6; i++) ell(x - 150 + i * 60, 1040 - (i % 2) * 22, 34, 30, ['#e8903c', '#7fc45a', '#e8484c'][(i + Math.round(x / 500) + 3) % 3], 6);
    }
  });
  view(cam, 1, () => { street(1180); for (const x of [60, 1000]) { ell(x, 1330, 110, 40, '#d9b36a', 8); for (let i = 0; i < 5; i++) ell(x - 60 + i * 30, 1300 - (i % 2) * 18, 28, 24, '#7fc45a', 5); } });
}

// Wooden kitchen with a window, shelf of jars and hanging garlic.
function kitchen(cam, f) {
  view(cam, .6, () => {
    box(-600, -600, 2300, 3000, 0, '#8a5a3c', 0);
    for (let x = -540; x < 1700; x += 150) limb([[x, -600], [x, 1250]], '#7a4a30', 8);
    box(110, 520, 300, 300, 12, '#bfe9f7', 12); limb([[260, 520], [260, 820]], '#6d4226', 16); limb([[110, 670], [410, 670]], '#6d4226', 16);
    box(560, 760, 460, 34, 8, '#6d4226', 8);
    for (let i = 0; i < 4; i++) { const x = 620 + i * 112; box(x - 42, 660, 84, 100, 30, ['#c98a5a', '#8a909c', '#a8663c', '#4c9a72'][i], 7); box(x - 28, 640, 56, 26, 8, '#6d2c2a', 6); }
    for (let k = 0; k < 3; k++) { const x = 640 + k * 130, s = Math.sin(f * .06 + k) * 8; limb([[x, 380], [x + s, 500]], '#d9b36a', 8); for (let i = 0; i < 4; i++) ell(x + s + (i % 2 ? 22 : -22), 470 + i * 28, 24, 22, '#f4ead8', 6); }
    box(-600, 370, 2300, 34, 0, '#6d4226', 8);
  });
  view(cam, 1, () => floorBoards(1250, '#b58a68'));
}

// Wooden study: lattice window, hanging scrolls, book shelf.
function study(cam, f) {
  view(cam, .6, () => {
    box(-600, -600, 2300, 3000, 0, '#e6d3a8', 0);
    box(350, 460, 380, 420, 14, '#a6dcf5', 14);
    for (let i = 1; i < 4; i++) { limb([[350 + i * 95, 460], [350 + i * 95, 880]], '#8a3b34', 12); limb([[350, 460 + i * 105], [730, 460 + i * 105]], '#8a3b34', 12); }
    for (const x of [200, 880]) { box(x - 70, 470, 140, 520, 6, '#fff6e6', 8); limb([[x - 92, 470], [x + 92, 470]], '#8a3b34', 22); limb([[x - 92, 990], [x + 92, 990]], '#8a3b34', 22); for (let i = 0; i < 5; i++) box(x - 24, 520 + i * 90 + Math.sin(i + x) * 6, 48, 56, 16, '#2f2430', 0); }
    box(-600, 1040, 2300, 220, 0, '#a8663c', 9);
    for (let i = 0; i < 22; i++) box(-60 + i * 56, 1070, 42, 130 + rnd(i) * 40, 6, ['#e8484c', '#3f74b5', '#4c9a72', '#ffd24a'][i % 4], 5);
  });
  view(cam, 1, () => floorBoards(1250, '#8a5a3c'));
}

// Thatched houses and bamboo. light: 'day' | 'gold' | 'night'
function village(cam, f, light = 'day') {
  view(cam, .25, () => {
    if (light !== 'night') return sky(light, f);
    const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, '#1d2246'); g.addColorStop(1, '#46508a'); ctx.fillStyle = g; ctx.fillRect(-900, -900, 2900, 3700);
    for (let i = 0; i < 50; i++) ell(rnd(i) * 1080, rnd(i + 9) * 800, 3 + rnd(i + 2) * 4, 3 + rnd(i + 2) * 4, '#fff6e6', 0);
    ell(850, 330, 100, 100, '#fff1c0', 0); ell(895, 300, 88, 88, '#262c56', 0);
  });
  view(cam, .55, () => {
    for (let b = 0; b < 9; b++) { const x = [-80, -30, 20, 480, 530, 990, 1040, 1100, 1150][b], s = Math.sin(f * .05 + b) * 18, top = 560 + rnd(b) * 180; limb([[x, 1180], [x + s * .3, (1180 + top) / 2], [x + s, top]], '#5e9c4a', 18); for (let i = 0; i < 4; i++) ell(x + s + (i % 2 ? 46 : -46), top + i * 46, 50, 15, '#7fc45a', 5, i % 2 ? .5 : -.5); }
    for (const [x, w] of [[250, 1], [790, .85]]) at(x, 1180, w, () => { box(-190, -230, 380, 230, 10, '#d9b36a', 9); box(-56, -160, 112, 160, 8, '#6d4226', 8); box(90, -170, 68, 68, 6, light === 'night' ? '#fff1a6' : '#6d4226', 7); poly([[-260, -210], [-130, -390], [130, -390], [260, -210]], '#c9a23a', 9); for (let i = -4; i <= 4; i++) poly([[i * 28, -386], [i * 52, -216]], null, 4, true); });
  });
  view(cam, 1, () => { ground(1180, light !== 'day'); if (light === 'night') { ctx.fillStyle = 'rgba(25,30,70,.45)'; ctx.fillRect(-1500, 1180, 4100, 2600); } });
}

// Layered mountains and pines.
function mountain(cam, f, light = 'day') {
  view(cam, .25, () => sky(light, f));
  view(cam, .4, () => { for (const [x, h, col] of [[120, 620, '#7f8fb0'], [700, 760, '#6c7ea3'], [1200, 560, '#7f8fb0']]) { poly([[x - 520, 1200], [x, 1200 - h], [x + 520, 1200]], col, 8); poly([[x - 120, 1340 - h], [x, 1200 - h], [x + 120, 1340 - h], [x + 40, 1320 - h], [x - 30, 1360 - h]], '#fff6e6', 6); } });
  view(cam, .7, () => { for (let i = 0; i < 12; i++) { const x = -120 + i * 120 + rnd(i) * 50, s = .7 + rnd(i + 4) * .6, sw = Math.sin(f * .05 + i) * 6; at(x, 1210, s, () => { limb([[0, 0], [0, -70]], '#6d4226', 22); for (let k = 0; k < 3; k++) poly([[-90 + k * 18, -60 - k * 70], [sw, -190 - k * 70], [90 - k * 18, -60 - k * 70]], k % 2 ? '#3f8a6a' : '#357a5c', 7); }); } });
  view(cam, 1, () => { box(-1500, 1200, 4100, 2600, 0, light === 'gold' ? '#8f7a4a' : '#8fae5a', 8); for (let i = 0; i < 30; i++) ell(rnd(i) * 1080, 1240 + rnd(i + 7) * 600, 22, 8, '#7d9e4f', 0); });
}

// ---------- modern places ----------
// light: 'night' | 'day'
function bedroom(cam, f, light = 'night') {
  const night = light === 'night';
  view(cam, .6, () => {
    box(-600, -600, 2300, 3000, 0, night ? '#4a4a7a' : '#cfe3f2', 0);
    box(120, 520, 330, 380, 16, night ? '#1d2246' : '#8fd0f5', 12);
    ell(350, 610, 46, 46, night ? '#fff1c0' : '#fff1a6', 0);
    limb([[285, 520], [285, 900]], '#fff6e6', 14); for (const d of [0, 1]) poly([[90 + d * 390, 500], [170 + d * 230, 500], [100 + d * 370, 930]], '#f08a6b', 8);
    box(680, 560, 260, 320, 12, '#fff6e6', 9); ell(810, 680, 60, 60, '#ffd24a', 6); poly([[700, 860], [780, 760], [920, 860]], '#6cc48a', 6);
  });
  view(cam, 1, () => {
    floorBoards(1180, night ? '#6d5470' : '#c99d78');
    box(40, 900, 70, 400, 20, '#8a5233', 9); box(80, 1080, 960, 170, 40, '#fff6e6', 10); box(140, 1020, 240, 100, 44, '#cfeaff', 8); box(330, 1090, 720, 180, 40, '#3f74b5', 10);
  });
}
// Desk, monitor, wall clock. time: text on the clock.
function office(cam, f, time = '09:00') {
  view(cam, .6, () => {
    box(-600, -600, 2300, 3000, 0, '#d9e2e8', 0);
    for (const x of [90, 700]) { box(x, 620, 300, 340, 12, '#a6dcf5', 12); for (let i = 0; i < 4; i++) box(x + 24 + i * 68, 800 - rnd(i + x) * 110, 48, 160 + rnd(i + x) * 110, 4, '#7f8fb0', 5); }
    ell(540, 620, 100, 100, '#fff6e6', 10); words(time, 540, 624, 56, INK);
  });
  view(cam, 1, () => {
    floorBoards(1180, '#8a909c');
    box(640, 940, 330, 230, 20, '#2f2430', 9); box(662, 962, 286, 186, 8, '#8fd0f5', 0); box(780, 1170, 50, 50, 6, '#4d535e', 7);
    box(40, 1215, 1000, 50, 14, '#c99d78', 9); for (const x of [90, 960]) limb([[x, 1265], [x, 1450]], '#8a5233', 30);
    box(110, 1150, 90, 70, 16, '#e8484c', 8);
  });
}
// Coffee shop / eatery counter with a menu board.
function cafe(cam, f) {
  view(cam, .6, () => {
    bricks(-600, -600, 2300, 3000, '#c9785a');
    box(250, 520, 580, 330, 20, '#2f5a4a', 12); words('MENU', 540, 590, 60, '#fff6e6');
    for (let i = 0; i < 3; i++) { limb([[300, 670 + i * 60], [640, 670 + i * 60]], '#fff6e6', 10); limb([[700, 670 + i * 60], [780, 670 + i * 60]], '#ffd24a', 10); }
    for (const x of [130, 950]) { limb([[x, 300], [x, 520]], '#2f2430', 8); poly([[x - 70, 600], [x - 35, 520], [x + 35, 520], [x + 70, 600]], '#ffd24a', 8); }
    box(-600, 960, 2300, 260, 0, '#8a5233', 9); for (let x = -560; x < 1700; x += 140) limb([[x, 980], [x, 1200]], '#6d4226', 8);
  });
  view(cam, 1, () => floorBoards(1200, '#b58a68'));
}
