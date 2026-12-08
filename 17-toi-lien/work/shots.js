// Video 17: "Toi lien". Frames locked to work/phrases.json.
// Quilt pulled up to the chin; Ti is drawn first, then this over the body.
function quilt(top = 1080) {
  box(60, top, 960, 460, 90, '#3f74b5', 10); box(60, top, 960, 90, 40, '#cfeaff', 9);
  for (let i = 0; i < 5; i++) for (let k = 0; k < 2; k++) star(160 + i * 190 + k * 90, top + 180 + k * 130, 30, '#ffd24a', 5);
}
const inBed = (f, o = {}, top = 1090) => { TI(540, 1425, 1.2, { noLegs: true, arms: 'hang', f, ...o }); quilt(top); };
// Chat with Na: [side, lines, from]. Side 'na' on the left, 'ti' on the right.
function chat(f, msgs) {
  sunburst(f * .4, '#6f86b8', '#7d93c4');
  box(100, 300, 880, 1100, 70, '#2f2430', 10); box(126, 330, 828, 1040, 46, '#fff6e6', 0);
  box(126, 330, 828, 150, 46, '#f06d85', 0);
  at(235, 470, .38, () => P(0, 215, 1, 'na', { f, seed: 7, noLegs: true, expr: 'flat' }));
  words('NA', 400, 408, 70, '#fff', 12);
  let y = 560;
  for (const [side, lines, from] of msgs) {
    const h = lines.length * 76 + 56, k = pop(f, from, 7);
    if (k > 0) {
      ctx.save(); ctx.font = '900 60px Arial'; const w = Math.max(...lines.map(t => ctx.measureText(t).width)) + 80; ctx.restore();
      const cx = side === 'na' ? 165 + w / 2 : 915 - w / 2;
      at(cx, y + h / 2, k, () => { box(-w / 2, -h / 2, w, h, 40, side === 'na' ? '#ffffff' : '#bff0b0', 7); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * 76 + 3, 60, INK)); });
    }
    y += h + 36;
  }
}
// Front door with a small window; the red bow behind the glass is the planted clue.
function door(x, y, s, f, bow = true) {
  at(x, y, s, () => {
    box(-190, -560, 380, 760, 20, '#a8663c', 10); box(-110, -480, 220, 200, 100, '#cfeaff', 9);
    if (bow) { const b = Math.sin(f * .12) * 6; poly([[0, -352 + b], [-66, -392 + b], [-62, -316 + b]], '#e8484c', 7); poly([[0, -352 + b], [66, -392 + b], [62, -316 + b]], '#e8484c', 7); ell(0, -352 + b, 18, 18, '#ffd24a', 6); ctx.beginPath(); ctx.ellipse(0, -282, 86, 42, 0, Math.PI, TAU); ctx.closePath(); paint('#2f2430', 6); }
    ell(120, -130, 24, 24, '#ffd24a', 7);
  });
}
function ding(f, from, x, y) {
  for (let i = 0; i < 3; i++) { const p = prog(f, from + i * 6, from + 26 + i * 6); if (p > 0 && p < 1) { ctx.beginPath(); ctx.arc(x, y, 60 + p * 190, 0, TAU); ctx.strokeStyle = '#ffe45e'; ctx.lineWidth = 16 * (1 - p) + 3; ctx.stroke(); } }
  big('DING DONG!', x, y - 190, pop(f, from), 80, '#ffe45e', -.08);
}
function fan(x, y, s, f) {
  at(x, y, s, () => {
    limb([[0, 60], [0, 320]], '#8a909c', 30); ell(0, 330, 120, 34, '#8a909c', 8); ell(0, 0, 150, 150, '#fff6e6', 10);
    for (let i = 0; i < 3; i++) { const a = f * 1.3 + i * TAU / 3; ell(Math.cos(a) * 68, Math.sin(a) * 68, 68, 32, '#8fd0e8', 6, a); }
    ell(0, 0, 32, 32, '#e8484c', 7);
  });
}
function wind(f, y0 = 500) { for (let i = 0; i < 10; i++) { const x = 1200 - ((rnd(i) * 1500 + f * 46) % 1500), y = y0 + rnd(i + 3) * 760; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - 90, y - 30, x - 210, y); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.stroke(); } }
function pan(x, y, s, rot) { at(x, y, s, () => { limb([[90, -20], [240, -50]], '#2f2430', 30); ctx.beginPath(); ctx.moveTo(-130, -60); ctx.bezierCurveTo(-120, 90, 120, 90, 130, -60); ctx.closePath(); paint('#8a909c', 9); ell(0, -60, 130, 30, '#6c7482', 8); }, rot); }
function iceCream(x, y, s) { at(x, y, s, () => { poly([[-70, 0], [70, 0], [0, 190]], '#d9a05a', 9); ell(0, -40, 84, 74, '#f59ba8', 9); ell(0, -130, 66, 60, '#fff6e6', 9); ell(0, -192, 20, 20, '#e8484c', 6); }); }
function zzz(f, x, y) { for (let i = 0; i < 3; i++) { const q = ((f + i * 14) % 44) / 44; big('z', x + q * 120 + Math.sin(q * 6) * 20, y - q * 220, .5 + q, 90, '#fff'); } }

film([
  // Hook: under the quilt, texting "coming now".
  [0, f => { const cam = zoom(f, 0, 108, 1.16, 1.0, 540, 1050); shake(cam, f, 3, 18); bedroom(cam, f, 'day'); view(cam, 1, () => { inBed(f, { expr: 'smug' }); phone(800, 1180, .55, ['Tới', 'liền!'], .16); if (f < 35) big('TỚI LIỀN!', 540, 450, pop(f, -6), 150); else { sign(540, 410, pop(f, 36), ['HAI CHỮ'], 76); big('ĐÁNG NGỜ NHẤT!', 540, 580, pop(f, 50), 96, '#ff8a7a', -.04); } }); }],
  // The date: Na waiting at the cafe.
  [104, f => { const cam = zoom(f, 104, 168, 1.0, 1.1); cafe(cam, f); view(cam, 1, () => { NA(540, 1400, 1.05, { expr: 'happy', arms: 'wave', f }); table(1260, 240, 600); box(330, 1200, 80, 70, 16, '#fff6e6', 7); sign(540, 390, pop(f, 108), ['HẸN 9 GIỜ'], 96); }); }],
  // 9:15, still under the quilt.
  [168, f => { const cam = zoom(f, 168, 255, 1.0, 1.15, 540, 1100); bedroom(cam, f, 'day'); view(cam, 1, () => { inBed(f, { expr: 'happy', tilt: .12 + Math.sin(f * .08) * .03 }); alarmClock(790, 760, .8, '9:15', f, f < 202); zzz(f, 300, 760); if (f >= 208) big('ĐẮP CHĂN', 540, 420, pop(f, 208), 130); else sign(540, 420, pop(f, 172), ['9 GIỜ 15'], 96, RED); }); }],
  [255, f => chat(f, [['na', ['Tới đâu rồi?'], 270]])],
  [308, f => chat(f, [['na', ['Tới đâu rồi?'], 0], ['ti', ['Đang trên', 'đường!'], 350]])],
  // Doorbell, ignored.
  [388, f => { const cam = zoom(f, 388, 488, 1.0, 1.08); shake(cam, f, 390, 16); bedroom(cam, f, 'day'); view(cam, 1, () => { door(860, 1050, .78, f); const hide = smooth(prog(f, 422, 445)); inBed(f, { expr: f < 422 ? 'shock' : 'flat' }, 1090 - hide * 60); if (f < 447) ding(f, 390, 760, 640); else bubble(430, 620, pop(f, 449), 'Chắc giao hàng!', 62); }); }],
  [488, f => chat(f, [['ti', ['Đang trên', 'đường!'], 0], ['na', ['Sao nghe', 'im ru vậy?'], 520]])],
  // A professional.
  [560, f => { const cam = camera([540, 1150, 1.3], [540, 960, 1.0], smooth(prog(f, 560, 595))); sunburst(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => { TI(540, 1440, 1.35, { expr: 'smug', arms: f < 589 ? 'think' : 'hips', f }); if (f >= 589) { box(430, 860, 100, 55, 20, '#2f2430', 6); box(550, 860, 100, 55, 20, '#2f2430', 6); limb([[530, 880], [550, 880]], '#2f2430', 10); sign(540, 390, pop(f, 590), ['DÂN CHUYÊN NGHIỆP'], 70); } else big('KHÔNG SAO.', 540, 430, pop(f, 564), 120, '#fff0c9'); }); }],
  // Mouth horn, then a voice message.
  [627, f => { const cam = zoom(f, 627, 686, 1.0, 1.12, 540, 1050); shake(cam, f, 670, 22); bedroom(cam, f, 'day'); view(cam, 1, () => { TI(540, 1430, 1.15, { expr: f < 668 ? 'smug' : 'shock', arms: 'cheek', f }); if (f >= 668) { big('BÍP BÍP!', 540, 480, pop(f, 668, 4), 160, '#ffe45e', Math.sin(f) * .06); for (const d of [-1, 1]) burst(540 + d * 270, 900, 190, prog(f, 670, 686)); } else sign(540, 420, pop(f, 631), ['CÒI XE BẰNG MIỆNG'], 70); }); }],
  [686, f => { sunburst(f, '#4c9a72', '#5aab80'); phone(540, 880, 1.7, [], Math.sin(f * .2) * .03); for (let i = 0; i < 9; i++) { const h = 40 + Math.abs(Math.sin(f * .5 + i * 1.3)) * 190; box(380 + i * 38, 880 - h / 2, 22, h, 11, '#3f74b5', 4); } sign(540, 330, pop(f, 689), ['TIN NHẮN THOẠI'], 76); }],
  [728, f => chat(f, [['na', ['Sao nghe', 'im ru vậy?'], 0], ['ti', ['▶ Bíp bíp 0:03'], 729], ['na', ['Gió đâu?'], 754]])],
  // Fan on full.
  [779, f => { const blow = f >= 800; const cam = zoom(f, 779, 880, 1.0, 1.12, 540, 1050); if (f >= 842) shake(cam, f, 844, 26, 24); bedroom(cam, f, 'day'); view(cam, 1, () => { fan(890, 1060, .95, blow ? f : 0); TI(400, 1430, 1.1, { expr: f < 814 ? 'smug' : 'strain', arms: f < 814 ? 'point' : 'flail', tilt: blow ? -.22 : 0, f }); if (blow) wind(f); phone(170, 1000, .45, ['GHI', 'ÂM'], -.2); if (f >= 844) big('GIÓ TO QUÁ!', 540, 450, pop(f, 844, 5), 130); else sign(540, 420, pop(f, 784), ['QUẠT SỐ 3'], 96, BLUE); }); }],
  [881, f => chat(f, [['na', ['Gió đâu?'], 0], ['ti', ['▶ Gió to quá 0:05'], 882], ['na', ['Kẹt xe hả?'], 906]])],
  // Pot, dog, ice-cream cry.
  [936, f => { const cam = zoom(f, 936, 962, 1.05, 1.15); shake(cam, f, 940, 24); shake(cam, f, 950, 24); kitchen(cam, f); view(cam, 1, () => { TI(430, 1430, 1.15, { expr: 'strain', arms: 'hold', f: f * 3 }); pan(720, 1180, 1.1, Math.sin(f * 1.4) * .3); limb([[560, 1050], [680, 1110 - Math.abs(Math.sin(f * .9)) * 90]], '#c9955a', 24); big('BENG BENG!', 540, 440, pop(f, 940, 4), 130, '#ffe45e', Math.sin(f) * .05); }); }],
  [962, f => { const cam = zoom(f, 962, 997, 1.05, 1.18, 540, 1100); shake(cam, f, 966, 20); sunburst(f * 3, '#c98b4a', '#d99b5a'); view(cam, 1, () => { TI(540, 1480, 1.35, { expr: 'strain', arms: 'shrug', tilt: Math.sin(f * .6) * .18, f }); for (const d of [-1, 1]) ell(540 + d * 215, 850, 55, 100, '#a8663c', 9, d * .5); big('GÂU GÂU!', 540, 430, pop(f, 966, 4), 150); }); }],
  [997, f => { const cam = zoom(f, 997, 1045, 1.0, 1.1); courtyard(cam, f); view(cam, 1, () => { TI(420, 1420, 1.1, { expr: 'happy', arms: 'wave', f }); iceCream(780, 1050 + Math.sin(f * .3) * 24, 1.1); big('KEM ĐÂY!', 540, 430, pop(f, 1000, 4), 150); }); }],
  // Doorbell again; he yells back.
  [1045, f => { const cam = zoom(f, 1045, 1143, 1.0, 1.1); shake(cam, f, 1047, 18); shake(cam, f, 1108, 30); bedroom(cam, f, 'day'); view(cam, 1, () => { door(840, 1060, .85, f); TI(350, 1430, 1.05, { expr: f < 1082 ? 'shock' : 'strain', arms: f < 1082 ? 'cheek' : 'point', f }); if (f < 1082) ding(f, 1047, 720, 620); else if (f >= 1105) { big('ĐANG BẬN', 540, 420, pop(f, 1106, 4), 120); big('ĐI ĐƯỜNG!', 540, 570, pop(f, 1112, 4), 120); } }); }],
  // The confident closer.
  [1143, f => { const cam = zoom(f, 1143, 1273, 1.0, 1.14, 540, 1100); sunburst(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => { limb([[850, 1420], [850, 900]], '#8a909c', 34); box(780, 700, 140, 330, 50, '#2f2430', 9); ['#e8484c', '#ffd24a', '#6cc48a'].forEach((c, i) => ell(850, 765 + i * 100, 44, 44, f >= 1225 && i === 2 ? c : i === 0 && f < 1225 ? c : '#5d5a66', 6)); TI(400, 1440, 1.2, { expr: 'smug', arms: f < 1225 ? 'think' : 'thumb', f }); if (f >= 1225) { big('CÒN 1 NGÃ TƯ', 540, 400, pop(f, 1227), 110); big('LÀ TỚI!', 540, 545, pop(f, 1236), 120); confetti(f, 1236, 30); } else sign(540, 420, pop(f, 1167), ['CHỐT HẠ'], 100); }); }],
  // Na's replies, no music.
  [1273, f => chat(f, [['ti', ['Còn 1 ngã tư!'], 0], ['na', ['Giỏi quá.'], 1299], ['na', ['Vậy tiện đường', 'đón mình nhé.'], 1330]])],
  // Reveal: she has been outside all along.
  [1392, f => { const k = smooth(prog(f, 1392, 1428)); const cam = camera([560, 900, 1.55], [540, 960, 1.0], k); village(cam, f, 'day'); view(cam, 1, () => { box(40, 420, 1000, 830, 20, '#e9c46a', 10); poly([[-20, 440], [540, 200], [1100, 440]], '#8a3b34', 10); door(300, 1050, .95, f, false); box(660, 620, 300, 280, 20, '#cfeaff', 10); at(810, 905, .55, () => P(0, 215, 1, 'ti', { f, noLegs: true, expr: 'shock', arms: 'cheek' })); NA(610, 1440, 1.15, { expr: 'flat', arms: 'hips', f }); phone(850, 1230, .42, ['Mình', 'đây.'], .12); if (f >= 1424) big('NÃY GIỜ.', 540, 330, pop(f, 1426, 5), 150, '#ff8a7a', -.05); }); }],
], [104, 255, 560, 1143, 1392]);
