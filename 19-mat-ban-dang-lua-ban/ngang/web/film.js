// Video 19: "Mat ban dang lua ban (ngang)". Frames locked to work/phrases.json (4985 frames).
const SKN = '#f6c9a0';
function zzz(f, x, y) { for (let i = 0; i < 3; i++) { const q = ((f + i * 14) % 44) / 44; big('z', x + q * 120 + Math.sin(q * 6) * 20, y - q * 220, .5 + q, 90, '#fff'); } }
const arrowTo = (x1, y1, x2, y2, col = '#e8484c', w = 22) => {
  limb([[x1, y1], [x2, y2]], col, w);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 70;
  poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6);
};
// One big cartoon eye. look/lookY in -1..1, blink 0..1.
function bigEye(x, y, s, { look = 0, lookY = 0, blink = 0, iris = '#7a4a2a', wide = 1 } = {}) {
  at(x, y, s, () => {
    ell(0, 0, 150 * wide, 110 * wide, '#ffffff', 9);
    if (blink > .5) { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(0, 46, 150, 0); paint(null, 12); return; }
    const px = look * 58, py = lookY * 36;
    ell(px, py, 62, 62, iris, 7); ell(px, py, 30, 30, INK, 0); ell(px + 18, py - 20, 13, 13, '#fff', 0);
  });
}
const blinkAt = f => ((f % 110) > 104) ? 1 : 0;
function handCover(x, y, s, rot = 0) {
  at(x, y, s, () => {
    for (let i = 0; i < 4; i++) ell(-62 + i * 42, -92 - (i === 1 || i === 2 ? 14 : 0), 24, 62, SKN, 8, (i - 1.5) * .1);
    ell(0, 0, 112, 100, SKN, 8); ell(-96, 30, 30, 62, SKN, 8, .6);
  }, rot);
}
function mirrorFrame(x, y, s, f, inner) {
  at(x, y, s, () => {
    box(-330, -520, 660, 1040, 70, '#a8663c', 10); box(-290, -480, 580, 960, 46, '#cfeaff', 8);
    ctx.save(); ctx.beginPath(); ctx.roundRect(-290, -480, 580, 960, 46); ctx.clip(); inner(); ctx.restore();
    poly([[-250, -440], [-130, -440], [-290, -250], [-290, -380]], 'rgba(255,255,255,.55)', 0);
  });
}
function clockFace(x, y, s, sec, pulse = 0) {
  at(x, y, s, () => {
    ell(0, 0, 330, 330, '#fff6e6', 12); ell(0, 0, 290, 290, '#ffffff', 5);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; limb([[Math.cos(a) * 238, Math.sin(a) * 238], [Math.cos(a) * 275, Math.sin(a) * 275]], INK, i % 3 ? 10 : 18); }
    limb([[0, 0], [Math.cos(-1.9) * 150, Math.sin(-1.9) * 150]], INK, 24);
    limb([[0, 0], [Math.cos(.9) * 210, Math.sin(.9) * 210]], INK, 16);
    const a = sec / 60 * TAU - Math.PI / 2;
    limb([[-Math.cos(a) * 50, -Math.sin(a) * 50], [Math.cos(a) * 270, Math.sin(a) * 270]], '#e8484c', 9 + pulse * 7);
    ell(0, 0, 22, 22, '#e8484c', 6);
  });
}
// Soft ring pattern around a centre dot; a = alpha.
function troxler(x, y, a) {
  ctx.save();
  for (const [r, c] of [[330, '176,160,230'], [250, '150,130,215']]) {
    for (let i = 0; i < 6; i++) {
      const t = i / 6 * TAU + .3, cx = x + Math.cos(t) * r * .8, cy = y + Math.sin(t) * r * .8;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120); g.addColorStop(0, `rgba(${c},${.85 * a})`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 120, 0, TAU); ctx.fill();
    }
  }
  ctx.restore();
  ell(x, y, 22, 22, INK, 0);
}
function eyeDiagram(x, y, s, f, pulse) {
  at(x, y, s, () => {
    ell(0, 0, 300, 260, '#fff6e6', 10);
    ell(-292, 0, 64, 118, '#cfeaff', 9); ell(-252, 0, 34, 66, '#7a4a2a', 6); ell(-252, 0, 16, 34, INK, 0);
    ctx.beginPath(); ctx.ellipse(0, 0, 300, 260, 0, -1.15, 1.15); ctx.lineWidth = 22; ctx.strokeStyle = '#e8484c'; ctx.stroke();
    limb([[283, 50], [440, 96]], '#f2b632', 54);
    const k = 1 + Math.sin(f * .3) * .18 * pulse;
    ctx.beginPath(); ctx.arc(284, 52, 46 * k, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = '#2f2430'; ctx.stroke();
    for (let i = 0; i < 4; i++) { const a = -.7 + i * .5; limb([[-200, Math.sin(a) * 30], [250, Math.sin(a) * 200]], 'rgba(255,200,60,.55)', 7); }
  });
}
function walkCat(x, y, s, f, dir = 1, col = 0) {
  const [fur, dark] = CATS[col % CATS.length];
  at(x, y, s, () => {
    for (let i = 0; i < 4; i++) { const lx = -80 + i * 50, sw = Math.sin(f * .45 + i * 1.7) * 30; limb([[lx, -70], [lx + sw, 0]], dark, 24); ell(lx + sw, 0, 22, 14, '#fff6e6', 5); }
    limb([[-105, -110], [-175, -150], [-165, -250 + Math.sin(f * .2) * 14]], fur, 24);
    ell(0, -105, 118, 64, fur, 8); ell(20, -90, 70, 40, '#fff6e6', 0);
    ell(125, -150, 64, 58, fur, 8);
    for (const d of [-1, 1]) poly([[125 + d * 38, -190], [125 + d * 62, -250], [125 + d * 8, -208]], fur, 7);
    ell(142, -158, 9, 14, INK, 0); ell(104, -158, 9, 14, INK, 0); ell(158, -134, 12, 9, '#f06d85', 0);
  }, 0, dir);
}
function gorilla(x, y, s, f, dir = 1) {
  at(x, y, s, () => {
    const b = Math.sin(f * .5);
    for (const d of [-1, 1]) limb([[d * 55, 110], [d * 62 + b * d * 12, 280]], '#3f3142', 42);
    ell(0, 0, 135, 165, '#4a3a4c', 9); ell(0, 30, 80, 110, '#8f7a86', 0);
    const beat = Math.sin(f * 1.1) > 0 ? 1 : 0;
    for (const d of [-1, 1]) limb([[d * 120, -80], [d * 190, 60], [d * (60 - beat * 20), 20 + beat * 30]], '#3f3142', 48);
    ell(0, -190, 76, 70, '#4a3a4c', 9); ell(0, -170, 48, 40, '#8f7a86', 0);
    for (const d of [-1, 1]) { ell(d * 26, -205, 11, 11, '#fff', 0); ell(d * 26, -203, 5, 5, INK, 0); }
    limb([[-18, -150], [18, -150]], INK, 8);
  }, 0, dir);
}
function player(x, y, s, col, f, seed = 0) {
  at(x, y, s, () => {
    const sw = Math.sin(f * .3 + seed) * 20;
    limb([[-22, 60], [-22 + sw, 150]], '#2f2430', 24); limb([[22, 60], [22 - sw, 150]], '#2f2430', 24);
    ell(0, 0, 55, 80, col, 8); ell(0, -105, 46, 46, SKN, 7);
    limb([[-48, -30], [-85, 30 + sw]], col, 24); limb([[48, -30], [85, 30 - sw]], col, 24);
  });
}
function replayBtn(x, y, s) {
  at(x, y, s, () => {
    box(-300, -90, 600, 180, 90, '#e8484c', 10);
    ctx.beginPath(); ctx.arc(-170, 0, 44, .6, TAU - .2); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.stroke();
    poly([[-136, -52], [-124, -8], [-170, -24]], '#fff', 0);
    words('PHÁT LẠI', 50, 5, 78, '#fff');
  });
}
function bgCol(f, a, b) { sunburst(f, a, b); }


// Landscape (1920x1080) helpers. Characters stand on y=860, subtitles sit at y=930.
function sneak(f, a = 3250, b = 3950) {
  const p = prog(f, a, b); if (p <= 0 || p >= 1) return;
  walkCat(lerp(-200, W + 210, p), 1072 + Math.sin(f * .45) * 2, .27, f, 1, 0);
}
function courtL(f, gor) {
  box(-100, -100, W + 200, H + 200, 0, '#e0a867', 0);
  for (let i = 0; i < 6; i++) limb([[-100, 330 + i * 130], [W + 100, 330 + i * 130]], 'rgba(120,70,40,.25)', 6);
  ctx.beginPath(); ctx.arc(960, 600, 230, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = '#fff6e6'; ctx.stroke();
  const cols = ['#ffffff', '#ffffff', '#ffffff', '#2f2430', '#2f2430', '#2f2430'];
  const pos = i => { const a = f * .02 * (i < 3 ? 1 : -1) + i * 2.1; return [960 + Math.cos(a) * 560, 600 + Math.sin(a * 1.3) * 170]; };
  cols.forEach((c, i) => { const [px, py] = pos(i); player(px, py, .85, c, f, i); });
  const a = pos(Math.floor(f / 22) % 3), b = pos((Math.floor(f / 22) + 1) % 3), t = (f % 22) / 22;
  ell(lerp(a[0], b[0], t), lerp(a[1], b[1], t) - 105 - Math.sin(t * Math.PI) * 110, 32, 32, '#e8803a', 8);
  if (gor) { const g = prog(f, 4412, 4560); gorilla(lerp(W + 250, -250, g), 640, .8, f, -1); }
}
const floorL = (y0, col) => { box(-100, y0, W + 200, H, 0, col, 0); limb([[-100, y0], [W + 100, y0]], 'rgba(60,30,50,.25)', 8); };
const TOP = (lines, size = 80, o = {}, y) => sign(960, y || (lines.length > 1 ? 178 : 140), 1, lines, size, o);

const POP = (f, a) => pop(f, a);
const sg = (f, from, lines, size, o, y) => sign(960, y || (lines.length > 1 ? 178 : 140), pop(f, from), lines, size, o);
film([
  // --- Hook: a huge eye ---
  [0, f => { const cam = zoom(f, 0, 76, 1.1, 1.0, 960, 560); sunburst(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => { bigEye(960, 600, 2.6, { look: Math.sin(f * .07) * .5, lookY: Math.cos(f * .05) * .3, blink: blinkAt(f + 20) }); if (f < 76) sg(f, 6, ['BẠN TIN VÀO MẮT MÌNH?'], 84); else { sg(f, 78, ['MẮT ĐANG GIẤU BẠN'], 84, RED); for (let i = 0; i < 4; i++) { const q = pop(f, 130 + i * 9, 8); if (q > 0) big('?', [300, 1620, 220, 1700][i], [330, 340, 760, 760][i], q, 130, '#fff0c9', (i - 1.5) * .15); } } }); }],
  [210, f => { const cam = zoom(f, 210, 334, 1.0, 1.08, 960, 560); sunburst(f, '#6fb0d8', '#82c0e4'); floorL(840, '#c99a64'); view(cam, 1, () => { TI(960, 880, 1.15, { expr: f < 260 ? 'shock' : 'smug', arms: 'shrug', f }); sg(f, 214, ['BẠN KHÔNG HỀ BIẾT'], 88, RED); }); }],
  [334, f => { const cam = zoom(f, 334, 560, 1.08, 1.0, 960, 560); sunburst(f, '#4c9a72', '#5aab80'); floorL(850, '#3f7f5b'); view(cam, 1, () => { TI(640, 880, 1.1, { expr: 'happy', arms: 'wave', f }); NA(1280, 880, 1.1, { expr: 'happy', arms: 'point', f }); if (f < 484) sg(f, 338, ['HAI PHÚT THÔI NHÉ!'], 84); else sg(f, 486, ['LÀM THEO MÌNH NHÉ'], 84, GREEN); }); }],
  // --- Test 1: the mirror ---
  [560, f => { const cam = zoom(f, 560, 975, 1.0, 1.06, 960, 540); sunburst(f, '#b9d7ee', '#c9e2f4'); floorL(900, '#c99a64'); view(cam, 1, () => {
    mirrorFrame(700, 500, .68, f, () => { TI(0, 450, 1.2, { expr: 'flat', arms: 'hang', f, noLegs: true }); });
    if (f < 725) sign(1400, 420, pop(f, 566), ['TEST 1:', 'SOI GƯƠNG'], 86, BLUE);
    else if (f < 891) { const lr = f < 803 ? 0 : 1; arrowTo(lr ? 650 : 750, 378, lr ? 750 : 650, 378, '#e8484c', 18); sign(1400, 420, pop(f, 726), f < 803 ? ['NHÌN', 'MẮT TRÁI'] : ['RỒI', 'MẮT PHẢI'], 86); }
    else sign(1400, 420, pop(f, 892), ['RỒI', 'QUAY LẠI'], 86);
  }); }],
  [975, f => { const cam = zoom(f, 975, 1066, 1.0, 1.12, 960, 560); sunburst(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => { bigEye(540, 570, 1.9, { look: 0 }); bigEye(1380, 570, 1.9, { look: 0 }); sg(f, 978, ['MẮT CÓ ĐỘNG KHÔNG?'], 90); big('?', 960, 580, pop(f, 1010), 240, '#ffe45e', Math.sin(f * .2) * .08); }); }],
  [1066, f => { const cam = zoom(f, 1066, 1186, 1.0, 1.08, 960, 560); sunburst(f, '#e8484c', '#f06a6e'); shake(cam, f, 1069, 20); view(cam, 1, () => { bigEye(960, 560, 2.5, { look: 0, iris: '#3f74b5' }); cross(f, 1070, 960, 560, 300); big('KHÔNG BAO GIỜ!', 960, 150, pop(f, 1070, 5), 130, '#fff0c9', -.03); }); }],
  // --- Why: the brain cuts the picture while the eye jumps ---
  [1186, f => { const cam = zoom(f, 1186, 1416, 1.0, 1.05, 960, 540); sunburst(f, '#3f74b5', '#5088c7'); view(cam, 1, () => {
    const jump = Math.floor(f / 18) % 2, dark = ((f - 1186) % 36) > 24;
    for (let i = 0; i < 4; i++) { const on = i % 2 === 0; box(250 + i * 370, 300, 330, 250, 24, on ? '#fff6e6' : '#2f2430', 8); if (on) ell(415 + i * 370, 425, 70, 50, '#ffffff', 6); }
    bigEye(960, 730, 1.0, { look: jump ? .9 : -.9 });
    if (f < 1310) { sg(f, 1190, ['MẮT ĐẢO ➜ NÃO TẮT HÌNH'], 70); if (dark) { box(-100, -100, W + 200, H + 200, 0, 'rgba(20,10,30,.55)', 0); big('TẮT!', 960, 540, 1, 230, '#ffe45e', -.05); } }
    else sg(f, 1312, ['NGƯỜI KHÁC THẤY MẮT NHẢY'], 70, GREEN);
  }); }],
  [1416, f => { const cam = zoom(f, 1416, 1535, 1.0, 1.06, 960, 540); sunburst(f, '#b9d7ee', '#c9e2f4'); floorL(900, '#c99a64'); view(cam, 1, () => { mirrorFrame(700, 500, .68, f, () => { TI(0, 450, 1.2, { expr: 'smug', arms: 'hang', f, noLegs: true }); }); sign(1400, 420, pop(f, 1420), ['BẠN CHỈ THẤY', '2 BỨC HÌNH', 'ĐỨNG YÊN'], 70); }); }],
  [1535, f => { const cam = zoom(f, 1535, 1742, 1.0, 1.08, 960, 540); sunburst(f, '#4c9a72', '#5aab80'); view(cam, 1, () => { at(640, 520, 1.25, () => { box(-150, -270, 300, 540, 44, '#2f2430', 9); box(-128, -228, 256, 450, 18, '#fff6e6', 0); }); const lk = Math.floor(f / 16) % 2 ? 1 : -1; bigEye(555, 455, .5, { look: lk }); bigEye(725, 455, .5, { look: lk }); ell(640, 570, 14, 14, '#e8484c', 0); sign(1370, 400, pop(f, 1538), ['QUAY VIDEO', 'RỒI XEM LẠI'], 80); if (f > 1665) big('MẮT NHẢY!', 1370, 680, pop(f, 1667), 120, '#ffe45e', .04); }); }],
  // --- Test 2: the stopped clock ---
  [1742, f => { const cam = zoom(f, 1742, 2091, 1.0, 1.08, 960, 520); sunburst(f, '#e9c88a', '#f0d6a2'); view(cam, 1, () => { const ticks = [1772, 1802, 1832, 1862, 1892, 1922, 2020, 2050, 2080, 2110, 2140, 2170, 2200]; let n = 0; for (const t of ticks) if (f >= t) n++; const frozen = f >= 1922 && f < 2020; clockFace(620, 500, 1.15, n * 6 % 60, frozen ? 1 : 0); if (f < 1827) sign(1390, 360, pop(f, 1746), ['TEST 2:', 'ĐỒNG HỒ'], 88, BLUE); else if (f < 1946) sign(1390, 360, pop(f, 1830), ['LIẾC NHANH', 'SANG KIM GIÂY'], 76); else sign(1390, 360, pop(f, 1948), ['GIÂY ĐẦU TIÊN', 'KÉO DÀI HƠN!'], 76, RED); if (f >= 2020 && f < 2091) big('1 · 2 · 3', 1390, 640, pop(f, 2022), 120, '#7a4a2a'); }); }],
  [2091, f => { const cam = zoom(f, 2091, 2437, 1.0, 1.05, 960, 560); sunburst(f, '#f6b04a', '#f9c66a'); floorL(850, '#c98a4a'); view(cam, 1, () => { sg(f, 2094, ['ĐỒNG HỒ ĐỨNG'], 100, RED); TI(560, 880, 1.1, { expr: f < 2300 ? 'smug' : 'strain', arms: 'point', f }); NA(1360, 880, 1.1, { expr: f < 2300 ? 'flat' : 'strain', arms: 'cross', f }); if (f >= 2262) { bubble(560, 300, pop(f, 2266), 'Do não!', 70); bubble(1360, 300, pop(f, 2320), 'Do thời gian!', 64); } else big('?', 960, 540, pop(f, 2150), 320, '#ffe45e', Math.sin(f * .15) * .08); }); }],
  // --- Test 3: fading rings ---
  [2437, f => { const cam = zoom(f, 2437, 2686, 1.0, 1.05, 960, 540); sunburst(f, '#e9e4f5', '#f2eefa'); view(cam, 1, () => { troxler(960, 540, 1); if (f < 2489) sg(f, 2440, ['TEST 3: NHÌN CHẤM'], 80, BLUE); else sg(f, 2491, ['NHÌN CHĂM CHÚ VÀO CHẤM GIỮA'], 66); if (f >= 2578) big('ĐỪNG CHỚP', 1560, 540, pop(f, 2580), 100, '#e8484c', .05); }); }],
  [2686, f => { sunburst(f, '#e9e4f5', '#f2eefa'); const a = 1 - smooth(prog(f, 2700, 3010)); const back = smooth(prog(f, 3060, 3075)); troxler(960, 540, f < 3038 ? a : back); if (f < 2857) sg(f, 2690, ['CÁC VÒNG MỜ TAN BIẾN'], 76); else if (f < 3038) { sg(f, 2859, ['TẾ BÀO THẦN KINH MỆT DẦN'], 70, RED); zzz(f, 1560, 700); at(1380, 760, 1, () => { box(-110, -70, 200, 130, 30, '#fff6e6', 8); ell(-55, -5, 22, 22, INK, 0); ell(35, -5, 22, 22, INK, 0); limb([[-70, 30], [50, 30]], INK, 10); }); } else sg(f, 3040, ['MẮT KHẼ ĐỘNG, HÌNH HIỆN LẠI!'], 70, GREEN); }],
  // --- Test 4: the blind spot ---
  [3181, f => { const cam = zoom(f, 3181, 3277, 1.0, 1.1, 960, 540); sunburst(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => { sg(f, 3184, ['CÁI THỨ TƯ'], 120); bigEye(960, 490, 1.6, { look: .5 }); sg(f, 3200, ['THỬ NGAY!'], 84, {}, 770); }); sneak(f); }],
  [3277, f => { const cam = zoom(f, 3277, 3577, 1.0, 1.04, 960, 540); sunburst(f, '#e9e4f5', '#f2eefa'); view(cam, 1, () => {
    const ph = f < 3334 ? 0 : f < 3420 ? 1 : f < 3475 ? 2 : 3;
    limb([[490, 540], [630, 540]], INK, 22); limb([[560, 470], [560, 610]], INK, 22); ell(1340, 540, 46, 46, '#e8484c', 8);
    if (ph === 0) { handCover(330, 470, .95); sg(f, 3280, ['CHE MẮT TRÁI'], 90); }
    if (ph === 1) { arrowTo(960, 760, 640, 600, '#3f74b5', 20); sg(f, 3336, ['MẮT PHẢI NHÌN DẤU CỘNG'], 78); }
    if (ph === 2) sg(f, 3422, ['ĐƯA MẶT LẠI GẦN'], 90);
    if (ph === 3) { sg(f, 3477, ['RỒI TỪ TỪ LÙI RA'], 90, GREEN); arrowTo(860, 800, 1060, 800, '#6cc48a', 20); }
  }); sneak(f); }],
  [3577, f => { const cam = zoom(f, 3577, 3648, 1.0, 1.08, 960, 540); sunburst(f, '#e9e4f5', '#f2eefa'); view(cam, 1, () => { limb([[490, 540], [630, 540]], INK, 22); limb([[560, 470], [560, 610]], INK, 22); const a = 1 - smooth(prog(f, 3580, 3605)); if (a > 0) { ctx.globalAlpha = a; ell(1340, 540, 46, 46, '#e8484c', 8); ctx.globalAlpha = 1; } big('BIẾN MẤT!', 960, 190, pop(f, 3582, 6), 160, '#e8484c', -.03); }); sneak(f); }],
  [3648, f => { const cam = zoom(f, 3648, 3921, 1.0, 1.06, 900, 540); sunburst(f, '#4c9a72', '#5aab80'); view(cam, 1, () => { eyeDiagram(780, 560, 1.15, f, 1); if (f < 3690) sg(f, 3650, ['ĐÚNG CHỖ ĐÓ'], 90); else if (f < 3753) sg(f, 3692, ['DÂY THẦN KINH RỜI KHỎI MẮT'], 70); else sg(f, 3755, ['KHÔNG CÓ TẾ BÀO CẢM QUANG'], 70, RED); if (f >= 3852) { big('LỖ ĐEN?', 1560, 780, pop(f, 3854), 110, '#fff0c9'); cross(f, 3880, 1560, 780, 70); } }); sneak(f); }],
  [3921, f => { const cam = zoom(f, 3921, 4056, 1.0, 1.08, 960, 540); sunburst(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => { box(330, 260, 900, 560, 50, '#cfeaff', 10); const fill = smooth(prog(f, 3950, 4010)); ctx.globalAlpha = 1 - fill; ell(780, 540, 110, 110, '#2f2430', 0); ctx.globalAlpha = 1; NA(1560, 880, 1.15, { expr: 'smug', arms: 'point', f }); sg(f, 3924, ['NÃO TỰ VẼ NỀN VÀO!'], 84, GREEN); }); sneak(f); }],
  // --- Reveal: the cat ---
  [4056, f => { const cam = zoom(f, 4056, 4226, 1.0, 1.06, 960, 540); sunburst(f, '#e8484c', '#f06a6e'); shake(cam, f, 4059, 16); view(cam, 1, () => { big('BẠN CÓ THẤY CHÚ MÈO?', 960, 170, pop(f, 4060), 120, '#fff0c9'); const p = prog(f, 4090, 4226); walkCat(lerp(-300, W + 300, p), 760, 1.6, f, 1, 0); if (f >= 4110) at(lerp(-300, W + 300, p), 600, 1, () => { ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = '#fff'; ctx.stroke(); }); TI(260, 960, 1.0, { expr: 'shock', arms: 'cheek', f, noLegs: true }); }); }],
  [4226, f => { const cam = zoom(f, 4226, 4372, 1.0, 1.07, 960, 560); sunburst(f, '#6fb0d8', '#82c0e4'); floorL(850, '#c99a64'); view(cam, 1, () => { NA(1280, 880, 1.1, { expr: 'happy', arms: 'wave', f }); TI(640, 880, 1.1, { expr: 'sad', arms: 'shrug', f }); if (f < 4266) sg(f, 4230, ['KHÔNG THẤY?'], 100); else sg(f, 4268, ['KHÔNG CÓ LỖI!'], 100, GREEN); }); }],
  // --- The gorilla study ---
  [4372, f => { const cam = zoom(f, 4372, 4638, 1.0, 1.04, 960, 540); view(cam, 1, () => { courtL(f, f >= 4412); if (f < 4390) sg(f, 4375, ['THÍ NGHIỆM NỔI TIẾNG'], 70, BLUE); else if (f < 4538) sg(f, 4392, ['KHOẢNG MỘT NỬA BỎ SÓT KHỈ ĐỘT'], 66, RED); else sg(f, 4540, ['MẢI ĐẾM ĐƯỜNG CHUYỀN BÓNG'], 70); }); }],
  [4638, f => { const cam = zoom(f, 4638, 4881, 1.0, 1.06, 960, 540); sunburst(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => { if (f < 4709) { bigEye(960, 580, 2.4, { look: Math.sin(f * .1) * .4 }); cross(f, 4650, 960, 580, 280); sg(f, 4640, ['MẮT KHÔNG QUAY PHIM'], 96); } else { box(240, 330, 1440, 330, 40, '#2f2430', 10); for (let i = 0; i < 6; i++) box(280 + i * 232, 360, 200, 270, 12, i === 3 && f > 4769 ? '#2f2430' : '#fff6e6', 6); sg(f, 4712, ['NÃO ĐANG DỰNG PHIM'], 96, GREEN); if (f >= 4769) big('✂ CẮT BỎ', 960, 790, pop(f, 4771), 110, '#ffe45e', -.03); } }); }],
  [4881, f => { const cam = zoom(f, 4881, 4985, 1.0, 1.06, 960, 540); sunburst(f, '#e8484c', '#f06a6e'); view(cam, 1, () => { big('CHÚ MÈO VẪN ĐANG ĐI NGANG!', 960, 170, pop(f, 4890), 100, '#ffe45e'); replayBtn(960, 470, pop(f, 4884) * 1.25); TI(300, 900, 1.05, { expr: 'smug', arms: 'point', f }); NA(1620, 900, 1.05, { expr: 'wink', arms: 'wave', f }); }); sneak(f, 4915, 4985); }],
], [334, 560, 1066, 2437, 3181, 4056, 4881]);
