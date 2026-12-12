// Video 20: Monty Hall. Frames locked to work/phrases.json (5372 frames).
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
const goat = (x, y, s, f = 0, flip = 1) => at(x, y, s, () => {
  limb([[-70, 20], [-70, 90]], '#e9dccb', 14); limb([[-20, 24], [-20, 90]], '#e9dccb', 14); limb([[40, 24], [40, 90]], '#e9dccb', 14); limb([[90, 20], [90, 90]], '#e9dccb', 14);
  ell(10, -10, 110, 62, '#f5efe4', 8);
  limb([[-100, -20], [-130, -50 + Math.sin(f * .2) * 6]], '#f5efe4', 12);
  limb([[96, -50], [150, -100]], '#f5efe4', 30); ell(160, -112, 46, 40, '#f5efe4', 8);
  poly([[150, -148], [140, -205], [172, -152]], '#cfc3ae', 6); poly([[176, -140], [196, -196], [200, -134]], '#cfc3ae', 6);
  ell(176, -116, 6, 6, INK, 0); limb([[168, -92], [150, -62]], '#f5efe4', 8);
}, 0, flip);
const car = (x, y, s, col = '#e8484c') => at(x, y, s, () => {
  poly([[-130, 20], [-130, -30], [-70, -40], [-40, -100], [60, -100], [100, -40], [140, -30], [140, 20]], col, 9);
  poly([[-36, -86], [-58, -42], [0, -42], [0, -86]], '#cfeaff', 5); poly([[12, -86], [12, -42], [84, -42], [56, -86]], '#cfeaff', 5);
  ell(-70, 22, 34, 34, INK, 0); ell(-70, 22, 14, 14, '#ddd', 0); ell(80, 22, 34, 34, INK, 0); ell(80, 22, 14, 14, '#ddd', 0);
});
// A door: open 0..1 swings the panel away. inside() draws what is behind it. mark is a tint (pick/host choice).
function door(x, y, s, { open = 0, label = '', inside = null, glow = 0, ghost = 0 } = {}) {
  at(x, y, s, () => {
    if (glow > 0) { ctx.globalAlpha = glow * .55; ell(0, -210, 230, 290, '#ffe45e', 0); ctx.globalAlpha = 1; }
    box(-150, -440, 300, 440, 24, '#5a3a22', 10);
    box(-126, -416, 252, 416, 10, open > 0 ? '#2b1b2b' : '#a8663c', 0);
    if (open > 0 && inside) { ctx.save(); ctx.beginPath(); ctx.rect(-126, -416, 252, 416); ctx.clip(); inside(); ctx.restore(); }
    if (open < 1) {
      const w = 252 * (1 - open * .88);
      ctx.save(); ctx.globalAlpha = ghost ? .22 : 1;
      box(-126, -416, w, 416, 10, '#c98a55', 7); box(-106, -392, w - 40 > 0 ? w - 40 : 0, 150, 8, '#b7763f', 0); box(-106, -222, w - 40 > 0 ? w - 40 : 0, 180, 8, '#b7763f', 0);
      ell(-126 + w - 34, -200, 14, 14, '#ffd36b', 5);
      ctx.restore();
    }
    if (label) { ell(0, 52, 42, 42, '#fff6e6', 7); big(label, 0, 54, 1, 62, INK); }
  });
}
const doorsAt = [210, 540, 870];
const stage = f => { sunburst(f, '#7d6bb0', '#8f7fc0'); box(-100, 1010, W + 200, 900, 0, '#6b4a6e', 0); limb([[-100, 1010], [W + 100, 1010]], INK, 10); };
const goatIn = f => () => goat(0, -140, .8, f); const carIn = () => car(0, -130, .85);
const SIM = (() => { let seed = 7, r = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648, stay = [], swap = [], a = 0, b = 0;
  for (let i = 0; i < 300; i++) { const car = Math.floor(r() * 3), pick = Math.floor(r() * 3); if (pick === car) a++; else b++; stay.push(a); swap.push(b); } return { stay, swap }; })();
const bar = (x, y, w, h, p, col, label, num) => { box(x, y, w, h, 20, '#fff6e6', 8); box(x + 8, y + h - 8 - (h - 16) * p, w - 16, (h - 16) * p, 12, col, 0); big(label, x + w / 2, y - 40, 1, 58, '#fff0c9'); big(num, x + w / 2, y + h / 2, 1, 70, INK); };
const pie = (x, y, r, parts, f) => { let a = -Math.PI / 2; for (const [p, col] of parts) { ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, a, a + p * TAU); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); a += p * TAU; } };
const cue = (f, t) => f >= t;

film([
  // 0: three doors, car behind one, goats behind two
  [0, f => { const cam = zoom(f, 0, 228, 1.0, 1.06, 540, 800); stage(f); view(cam, 1, () => {
    sign(540, 270, pop(f, 4), ['BA CÁNH CỬA'], 110);
    const see = f >= 55 && f < 228 ? 1 : 0;
    doorsAt.forEach((x, i) => door(x, 1010, 1, { label: String(i + 1), ghost: see && f < 222, open: see && f < 222 ? 0 : 0 }));
    if (f >= 55 && f < 222) { car(540, 880, 1.1 * pop(f, 58)); if (f >= 125) { goat(210, 880, .9 * pop(f, 128), f); goat(870, 880, .9 * pop(f, 160), f, -1); } }
    if (f >= 55 && f < 125) big('XE!', 540, 640, pop(f, 60), 130, '#ffe45e', -.04);
    if (f >= 125 && f < 222) big('DÊ', 210, 640, pop(f, 128), 100, '#fff0c9'), big('DÊ', 870, 640, pop(f, 160), 100, '#fff0c9');
  }); }],
  // 228: you pick one
  [228, f => { const cam = zoom(f, 228, 594, 1.0, 1.05, 540, 900); stage(f); view(cam, 1, () => {
    const pickd = f >= 318 ? 1 : -1;
    sign(540, 270, pop(f, 232), f < 455 ? ['BẠN CHỌN MỘT CỬA'] : ['ĐANG CHỜ BẠN...'], 92, f >= 455 ? { fill: '#fff6e6' } : {});
    doorsAt.forEach((x, i) => door(x, 1010, 1, { label: String(i + 1), glow: pickd === 1 && i === 0 ? pop(f, 322) : 0 }));
    TI(200, 1500, 1.15, { expr: f < 455 ? 'happy' : 'smug', arms: f < 455 ? 'point' : 'think', f });
    if (f >= 369 && f < 455) { const n = f < 404 ? '1' : f < 443 ? '2' : '3'; big(n, 700, 1280, pop(f, f < 404 ? 369 : f < 443 ? 404 : 443, 6), 260, '#ffe45e', .05); }
    if (f >= 455) { ctx.beginPath(); ctx.arc(780, 1300, 140, -Math.PI / 2, -Math.PI / 2 + (f - 455) / 135 * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); big('?', 780, 1305, 1, 170, '#fff0c9', Math.sin(f * .2) * .06); }
  }); }],
  // 594: the host (knows where the car is) opens a goat door
  [594, f => { const cam = zoom(f, 594, 918, 1.0, 1.06, 540, 900); stage(f); view(cam, 1, () => {
    sign(540, 270, pop(f, 598), f < 692 ? ['XONG RỒI CHỨ?'] : f < 832 ? ['NGƯỜI DẪN BIẾT XE Ở ĐÂU'] : ['ÔNG MỞ RA CON DÊ'], f < 692 ? 96 : 72);
    const op = smooth(prog(f, 767, 830));
    doorsAt.forEach((x, i) => door(x, 1010, 1, { label: String(i + 1), glow: i === 0 ? .7 : 0, open: i === 2 ? op : 0, inside: goatIn(f) }));
    NA(870, 1500, 1.15, { expr: f < 692 ? 'smug' : 'wink', arms: f >= 767 ? 'point' : 'hips', f });
    TI(200, 1500, 1.0, { expr: 'shock', arms: 'cheek', f });
    if (f >= 692 && f < 767) { ell(540, 1180, 90, 60, '#fff6e6', 7); ell(540 + Math.sin(f * .15) * 24, 1180, 22, 22, INK, 0); }
    if (f >= 832) big('DÊ!', 870, 640, pop(f, 834), 120, '#fff0c9', .04);
  }); }],
  // 918: keep or switch?
  [918, f => { const cam = zoom(f, 918, 1121, 1.0, 1.08, 540, 900); stage(f); view(cam, 1, () => {
    sign(540, 260, pop(f, 920), ['GIỮ HAY ĐỔI?'], 120);
    doorsAt.forEach((x, i) => door(x, 1010, 1, { label: String(i + 1), glow: i === 0 ? .7 : 0, open: i === 2 ? 1 : 0, inside: goatIn(f), ghost: 0 }));
    if (f >= 965) { sign(260, 1240, pop(f, 968), ['GIỮ', 'CỬA 1'], 78, { fill: '#ffe45e' }); }
    if (f >= 1029) { sign(820, 1240, pop(f, 1032), ['ĐỔI', 'CỬA 2'], 78, { fill: '#9fe8b0' }); }
  }); }],
  // 1121: "it must be 50/50"
  [1121, f => { const cam = zoom(f, 1121, 1519, 1.0, 1.06, 540, 880); sunburst(f, '#e9c88a', '#f0d6a2'); view(cam, 1, () => {
    sign(540, 260, pop(f, 1124), ['CÒN HAI CỬA'], 100);
    door(330, 900, 1.15, { label: '1' }); door(750, 900, 1.15, { label: '2' });
    if (f >= 1223) car(330, 520, .8 * pop(f, 1225)); if (f >= 1266) goat(750, 520, .7 * pop(f, 1268), f, -1);
    if (f >= 1321) { pie(540, 1320, 170, [[.5, '#e8484c'], [.5, '#4c9a72']], f); big('50 : 50', 540, 1320, pop(f, 1323), 110, '#fff6e6'); }
    TI(180, 1700, .8, { expr: 'smug', arms: 'cross', f });
    if (f >= 1417) big('NHƯ NHAU?', 540, 640, pop(f, 1419), 110, '#7a4a2a', -.03);
  }); }],
  // 1519: wrong!
  [1519, f => { const cam = zoom(f, 1519, 1736, 1.0, 1.1, 540, 900); sunburst(f, '#e8484c', '#f06a6e'); shake(cam, f, 1522, 18); view(cam, 1, () => {
    big('SAI RỒI!', 540, 520, pop(f, 1522, 6), 220, '#fff0c9', -.04);
    if (f >= 1576) sign(540, 1000, pop(f, 1580), ['ĐỔI CỬA', 'THẮNG GẤP ĐÔI'], 100, { fill: '#ffe45e' });
    if (f >= 1624) { car(540, 1450, 1.4 * pop(f, 1628)); big('x2', 800, 1330, pop(f, 1630), 150, '#fff0c9', .06); }
  }); }],
  // 1736: the 1990 newspaper
  [1736, f => { const cam = zoom(f, 1736, 2189, 1.0, 1.05, 540, 900); sunburst(f, '#b9d7ee', '#c9e2f4'); view(cam, 1, () => {
    sign(540, 240, pop(f, 1740), ['NGHE VÔ LÝ?'], 110);
    if (f >= 1876) { at(540, 900, 1, () => { box(-330, -330, 660, 660, 16, '#f2e9d0', 9); big('BÁO MỸ', 0, -270, 1, 70, INK); for (let i = 0; i < 9; i++) limb([[-270, -190 + i * 34], [i % 3 === 2 ? 130 : 270, -190 + i * 34]], '#a8997a', 8); big('1990', 0, 140, pop(f, 1900), 130, '#e8484c', -.04); }, 0); }
    if (f >= 2009) for (let i = 0; i < 9; i++) { const t = prog(f, 2009 + i * 7, 2060 + i * 7); if (t > 0) { const sx = i % 2 ? -300 : 1380, ex = 540 + (i % 5 - 2) * 90; at(lerp(sx, ex, smooth(t)), 1500 - (i % 3) * 150, .55, () => { box(-90, -60, 180, 120, 8, '#fff6e6', 6); limb([[-60, -20], [60, -20]], INK, 6); limb([[-60, 14], [40, 14]], INK, 6); }, Math.sin(i * 2) * .3); } }
    if (f >= 2085) { at(540, 640, pop(f, 2088) * 1.2, () => { poly([[-120, 0], [0, -50], [120, 0], [0, 50]], INK, 6); box(-70, 40, 140, 40, 8, INK, 0); limb([[100, 0], [130, 70]], '#e8c542', 8); }); big('TIẾN SĨ!', 540, 520, pop(f, 2092), 90, '#fff0c9'); }
  }); }],
  // 2189: back to the first pick: 1/3 vs 2/3
  [2189, f => { const cam = zoom(f, 2189, 2612, 1.0, 1.05, 540, 880); stage(f); view(cam, 1, () => {
    sign(540, 250, pop(f, 2192), f < 2348 ? ['QUAY LẠI LÚC BẠN CHỌN'] : ['LÚC ĐÓ...'], 84);
    doorsAt.forEach((x, i) => door(x, 1010, 1, { label: String(i + 1), glow: i === 0 ? .7 : 0 }));
    if (f >= 2380) { sign(210, 1250, pop(f, 2384), ['1/3', 'ĐÚNG'], 80, { fill: '#9fe8b0' }); }
    if (f >= 2505) { limb([[400, 1120], [400, 1150], [900, 1150], [900, 1120]], '#ffe45e', 12); sign(640, 1260, pop(f, 2509), ['2/3', 'NHẦM'], 80, { fill: '#ffb5b5' }); }
  }); }],
  // 2612: the 2/3 flows to the last door
  [2612, f => { const cam = zoom(f, 2612, 2850, 1.0, 1.06, 540, 900); stage(f); view(cam, 1, () => {
    sign(540, 250, pop(f, 2616), ['HAI PHẦN BA', 'DỒN VỀ MỘT CỬA'], 84);
    const op = smooth(prog(f, 2640, 2700));
    doorsAt.forEach((x, i) => door(x, 1010, 1, { label: String(i + 1), glow: i === 0 ? .6 : i === 1 && f >= 2745 ? pop(f, 2748) : 0, open: i === 2 ? op : 0, inside: goatIn(f) }));
    if (f < 2745) { sign(210, 1300, 1, ['1/3'], 100, { fill: '#9fe8b0' }); sign(870, 1300, 1, ['2/3'], 100, { fill: '#ffb5b5' }); }
    else { const t = smooth(prog(f, 2745, 2800)); sign(lerp(870, 540, t), 1300, 1, ['2/3'], 110, { fill: '#ffe45e' }); sign(210, 1300, 1, ['1/3'], 100, { fill: '#9fe8b0' }); arrowTo(840, 1180, 600, 1180, '#e8484c', 18); }
  }); }],
  // 2850: keep 1/3, switch 2/3
  [2850, f => { const cam = zoom(f, 2850, 3163, 1.0, 1.05, 540, 880); sunburst(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2854), ['GIỮ CỬA', 'HAY ĐỔI CỬA?'], 90);
    const p1 = smooth(prog(f, 2881, 2960)) / 3, p2 = smooth(prog(f, 3009, 3100)) * 2 / 3;
    bar(160, 560, 330, 720, p1, '#ffb5b5', 'GIỮ', f >= 2881 ? '1/3' : '');
    bar(590, 560, 330, 720, p2, '#9fe8b0', 'ĐỔI', f >= 3009 ? '2/3' : '');
  }); }],
  // 3163: hundred doors
  [3163, f => { const cam = zoom(f, 3163, 3595, 1.0, 1.05, 540, 900); sunburst(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    if (f < 3300) { sign(540, 520, pop(f, 3166), f < 3231 ? ['VẪN CHƯA TIN?'] : ['ĐỔI CÁCH NGHĨ'], 100); TI(540, 1400, 1.2, { expr: f < 3231 ? 'think' : 'smug', arms: f < 3231 ? 'shrug' : 'point', f }); return; }
    sign(540, 240, pop(f, 3302), ['MỘT TRĂM CÁNH CỬA'], 84);
    const open = Math.floor(smooth(prog(f, 3421, 3540)) * 98);
    let k = 0;
    for (let i = 0; i < 100; i++) { const cx = 135 + (i % 10) * 90, cy = 400 + Math.floor(i / 10) * 104, mine = i === 0, last = i === 57;
      let isOpen = false; if (!mine && !last) { isOpen = k < open; k++; }
      box(cx - 30, cy - 40, 60, 80, 8, isOpen ? '#2b1b2b' : mine ? '#ffe45e' : last && f > 3550 ? '#9fe8b0' : '#c98a55', 5); }
    if (f >= 3373) big('BẠN CHỌN', 135, 350, pop(f, 3375), 40, '#ffe45e');
    if (f >= 3504) sign(540, 1460, pop(f, 3506), ['CHỪA LẠI 1 CỬA'], 64, { fill: '#9fe8b0' });
  }); }],
  // 3595: keep or switch (100 doors) and "everyone switches"
  [3595, f => { const cam = zoom(f, 3595, 4093, 1.0, 1.06, 540, 880); stage(f); view(cam, 1, () => {
    sign(540, 250, pop(f, 3598), f < 3743 ? ['GIỮ HAY ĐỔI?'] : ['AI CŨNG ĐỔI'], 110);
    door(300, 1010, 1.1, { label: '1', glow: f < 3743 ? .6 : 0, ghost: f >= 3799 }); door(780, 1010, 1.1, { label: '58', glow: f >= 3743 ? pop(f, 3746) : 0 });
    if (f >= 3799) big('CHỌN BỪA', 300, 470, pop(f, 3802), 80, '#fff0c9', -.05);
    if (f >= 3937) big('ĐÁNG NGỜ', 780, 470, pop(f, 3940), 80, '#ffe45e', .05);
    NA(540, 1600, .9, { expr: f >= 3743 ? 'happy' : 'think', arms: f >= 3743 ? 'wave' : 'hips', f });
  }); }],
  // 4093: simulation
  [4093, f => { const cam = zoom(f, 4093, 4616, 1.0, 1.04, 540, 900); sunburst(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 250, pop(f, 4096), ['MÁY CHƠI THỬ 300 VÁN'], 84);
    const n = Math.max(1, Math.min(300, Math.floor(prog(f, 4100, 4300) * 300))), a = SIM.stay[n - 1], b = SIM.swap[n - 1];
    bar(160, 520, 330, 640, a / n, '#ffb5b5', 'GIỮ', f >= 4100 ? String(a) : '');
    bar(590, 520, 330, 640, b / n, '#9fe8b0', 'ĐỔI', f >= 4100 ? String(b) : '');
    big('VÁN ' + n, 540, 1260, 1, 80, '#fff0c9');
    if (f >= 4357) sign(300, 1380, pop(f, 4360), ['≈ 1/3'], 80, { fill: '#ffb5b5' });
    if (f >= 4440) sign(780, 1380, pop(f, 4443), ['≈ 2/3'], 80, { fill: '#9fe8b0' });
  }); }],
  // 4616: condition — the host must know
  [4616, f => { const cam = zoom(f, 4616, 4870, 1.0, 1.06, 540, 900); stage(f); view(cam, 1, () => {
    sign(540, 260, pop(f, 4620), ['ĐIỀU KIỆN QUAN TRỌNG'], 84, { fill: '#ffe45e' });
    NA(540, 1380, 1.4, { expr: 'smug', arms: 'point', f });
    big('BIẾT XE Ở ĐÂU', 540, 420, pop(f, 4704), 100, '#fff0c9', -.03);
    if (f >= 4784) { door(540, 760, .6, { open: smooth(prog(f, 4790, 4830)), inside: goatIn(f), label: '' }); big('LUÔN MỞ CỬA DÊ', 540, 1260, pop(f, 4786), 80, '#9fe8b0'); }
  }); }],
  // 4870: if the host opens randomly, he may reveal the car
  [4870, f => { const cam = zoom(f, 4870, 5205, 1.0, 1.06, 540, 900); stage(f); view(cam, 1, () => {
    sign(540, 260, pop(f, 4874), f < 4944 ? ['ÔNG MỞ NGẪU NHIÊN'] : ['LỠ MỞ TRÚNG XE?'], 84);
    const op = smooth(prog(f, 4960, 5010));
    doorsAt.forEach((x, i) => door(x, 1010, 1, { label: String(i + 1), glow: i === 0 ? .6 : 0, open: i === 1 ? op : 0, inside: carIn }));
    NA(870, 1500, 1.1, { expr: f >= 4990 ? 'shock' : 'flat', arms: 'shrug', f }); TI(200, 1500, 1.0, { expr: f >= 4990 ? 'shock' : 'flat', arms: f >= 4990 ? 'flail' : 'hang', f });
    if (f >= 4990) big('ỐI!', 540, 640, pop(f, 4992, 6), 200, '#e8484c', -.05);
    if (f >= 5098) big('GIỮ = ĐỔI', 540, 1250, pop(f, 5100), 110, '#fff0c9');
  }); }],
  // 5205: the twist
  [5205, f => { const cam = zoom(f, 5205, 5372, 1.0, 1.08, 540, 900); sunburst(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    big('CÚ LẬT KHÔNG PHẢI', 540, 420, pop(f, 5208), 80, '#fff0c9'); big('BA CÁNH CỬA', 540, 540, pop(f, 5254), 130, '#ffe45e', -.03);
    if (f >= 5325) { bigEye(540, 1050, 2.2, { look: Math.sin(f * .1) * .4 }); big('ÔNG ẤY BIẾT', 540, 1400, pop(f, 5327, 6), 130, '#fff0c9', .03); }
  }); }],
], [228, 594, 1519, 2189, 3163, 4093, 4616, 5205]);
