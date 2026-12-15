// Video 75 (vertical): supermoon 24/12/2026 vs moon illusion. Scenes are anchored on the spoken text.
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const i = DTEXT.indexOf(s); if (i < 0) throw new Error('no anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const TAG = (x, y, s, t, col = '#fff6e6', size = 56, w = 500) => { if (s <= 0) return; at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const ww = Math.min(1010, Math.max(w, ctx.measureText(t).width + 64)); box(-ww / 2, -size * .9, ww, size * 1.8, 28, col, 9); words(t, 0, 4, size, INK); }); };
const G = (f, s, x, y, t, col, size, w) => TAG(x, y, K(f, s), t, col, size, w);
const HD = (f, s, lines, size = 84, y = 340) => sign(540, y, K(f, s), lines, size);
const BL = ['#3f6fa8', '#4c82bd'], GR = ['#3f8f66', '#4fa377'], VI = ['#6a4a92', '#7d5ba8'], OR = ['#e59a3c', '#f0ac52'], RD = ['#d9534a', '#e6695f'], NV = ['#2f2f4f', '#3b3b60'], TE = ['#2f8a92', '#3f9ca4'];
const BG = (f, c) => sunburst(f, c[0], c[1]);

// ---- night props ----
const NSKY = (f, warm = 0) => {
  const g = ctx.createLinearGradient(0, 0, 0, 1300);
  g.addColorStop(0, '#141a45'); g.addColorStop(.6, warm ? '#3c3470' : '#232a63'); g.addColorStop(1, warm ? '#c0627a' : '#3a4a8a');
  ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, 1500);
  for (let i = 0; i < 46; i++) { const tw = .5 + .5 * Math.sin(f * .08 + i * 3); ell(rnd(i) * W, rnd(i + 50) * 1000, 3 + rnd(i + 9) * 3, 3 + rnd(i + 9) * 3, `rgba(255,250,220,${.35 + .5 * tw})`, 0); }
};
const MOONB = (x, y, r, glow = 1, f = 0) => {
  if (glow) { ell(x, y, r * 1.5, r * 1.5, 'rgba(255,240,170,.16)', 0); ell(x, y, r * 1.22, r * 1.22, 'rgba(255,240,170,.26)', 0); }
  ell(x, y, r, r, '#fff0b0', 0);
  for (const [dx, dy, rr] of [[-.3, -.25, .2], [.28, -.1, .15], [-.05, .35, .17], [.35, .38, .09], [-.42, .22, .08]]) ell(x + dx * r, y + dy * r, rr * r, rr * r, 'rgba(214,190,120,.55)', 0);
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 4; ctx.stroke();
};
const ROOFS = (y, col = '#1a1838') => {
  box(-100, y, W + 200, 900, 0, col, 0);
  const hs = [[60, 220, 120], [250, 160, 190], [430, 250, 110], [650, 190, 170], [850, 230, 130], [1010, 180, 150]];
  for (const [x, w, h] of hs) { box(x - w / 2, y - h, w, h + 6, 0, col, 0); poly([[x - w / 2 - 14, y - h + 2], [x, y - h - 70], [x + w / 2 + 14, y - h + 2]], col, 0); }
  for (const [x, w, h] of hs) if (h > 140) box(x - 14, y - h * .6, 28, 34, 5, 'rgba(255,214,120,.8)', 0);
};
// night backdrop: moon at (mx,my) radius mr; horizon y.
const NIGHT = (f, mx, my, mr, o = {}) => { const hz = o.hz || 1300; NSKY(f, o.warm); MOONB(mx, my, mr, 1, f); if (o.roofs !== false) ROOFS(hz); else box(-100, hz, W + 200, 900, 0, '#1a1838', 0); };
const FINGER = (x, y, s, rot = 0, w = 150) => at(x, y, s, () => { box(-w / 2, 0, w, 620, w / 2, SKIN, 10); box(-w * .3, 22, w * .6, w * .46, w * .2, '#ffe6d6', 5); for (const dy of [260, 330]) limb([[-w * .3, dy], [w * .3, dy]], 'rgba(120,70,60,.35)', 5); }, rot);
const NOTE = (x, y, s, lines, rot = 0, col = '#fff6e6') => at(x, y, s, () => { box(-330, -60 - lines.length * 45, 660, 120 + lines.length * 90, 20, col, 11); lines.forEach((t, i) => words(t, 0, (i - (lines.length - 1) / 2) * 90 + 4, 62, INK)); }, rot);
const EARTH = (x, y, r) => { ell(x, y, r, r, '#3f8fd6', 9); poly([[x - r * .5, y - r * .2], [x - r * .1, y - r * .6], [x + r * .1, y - r * .1], [x - r * .2, y + r * .3]], '#5cb46a', 5); poly([[x + r * .3, y + r * .1], [x + r * .6, y - r * .2], [x + r * .62, y + r * .4]], '#5cb46a', 5); };
const TUBE = (x, y, s, rot = 0) => at(x, y, s, () => { box(-80, -260, 160, 520, 30, '#c9a36a', 10); ell(0, -260, 80, 28, '#6d4a2a', 8); box(-80, 120, 160, 28, 6, '#a8814a', 6); }, rot);
const NIA = (x, y, r, s = 1) => at(x, y, s, () => { ctx.setLineDash([22, 16]); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.strokeStyle = '#fff6e6'; ctx.lineWidth = 9; ctx.stroke(); ctx.setLineDash([]); });
const RAIL = (f, a) => { // two equal bars on converging lines (Ponzo)
  const hz = 640; poly([[-120, 1500], [470, hz], [610, hz], [1200, 1500]], '#4b4b70', 0);
  limb([[-80, 1500], [480, hz]], '#e9dfc6', 12); limb([[1160, 1500], [600, hz]], '#e9dfc6', 12);
  for (const [y, c] of [[930, '#ffd24a'], [1280, '#ff9a90']]) { const lw = lerp(460, 1100, prog(y, hz, 1500)); limb([[540 - lw / 2 + 40, y], [540 + lw / 2 - 40, y]], 'rgba(0,0,0,0)', 1); }
  const yb = [{ y: 800, c: '#ffd24a' }, { y: 1180, c: '#ff9a90' }];
  for (const b of yb) box(540 - 130, b.y - 30, 260, 60, 20, b.c, 9);
};

const SHOTS = [
  // hook
  [0, f => { NIGHT(f, 540, 1010 - f * .08, 380); big('SIÊU TRĂNG?!', 540, 330, pop(f, 0, 8), 118, '#ffe45e', -.03); big('TO ĐÙNG!', 540, 490, pop(f, 6, 8), 116, '#fff6e6', .03); TI(540, 1540, 1.1, { expr: 'happy', arms: 'up', f }); }],
  [T('Tí chạy ra sân'), f => { NIGHT(f, 540, 940, 330); const k = prog(f, T('Tí chạy ra sân'), T('Tí chạy ra sân') + 60); TI(160 + k * 380, 1540, 1.1, { expr: 'happy', arms: 'hang', walk: f * .35, f }); G(f, 'mắt sáng rỡ', 540, 340, 'MẮT SÁNG RỠ!', '#fff6e6', 80); }],
  [T('Tí hô'), f => { NIGHT(f, 540, 940, 340); NIA(540, 940, 345 + Math.sin(f * .1) * 6); G(f, 'to bằng cái nia', 540, 330, 'TO BẰNG CÁI NIA?', '#ffe45e', 76); TI(540, 1540, 1.1, { expr: 'happy', arms: 'up', f }); }],
  [T('Na bảo: khoan'), f => { BG(f, TE); big('KHOAN ĐÃ!', 540, 340, K(f, 'Na bảo: khoan'), 150, '#ffe45e', -.04); NA(540, 1540, 1.55, { expr: 'flat', arms: 'point', f }); }],
  [T('Cậu đang gộp'), f => { BG(f, TE); NA(300, 1540, 1.0, { expr: 'smug', arms: 'point', f }); TI(790, 1540, 1.0, { expr: 'shock', arms: 'hang', f }); NOTE(540, 640, K(f, 'Cậu đang gộp'), ['2 CHUYỆN', 'GỘP LÀM 1?'], -.03); }],
  [T('Chuyện thứ nhất'), f => { BG(f, NV); card(540, 520, K(f, 'Chuyện thứ nhất'), ['CHUYỆN 1', 'SIÊU TRĂNG'], { w: 860, size: 100, fill: '#ffe45e' }); MOONB(540, 1040, 200, 1, f); TI(180, 1540, .7, { expr: 'flat', arms: 'think', f }); }],
  [T('Chuyện thứ hai'), f => { BG(f, VI); card(540, 520, K(f, 'Chuyện thứ hai'), ['CHUYỆN 2', 'ẢO GIÁC'], { w: 860, size: 100, fill: '#cfeaff' }); at(540, 1040, 1, () => { ell(0, 0, 200, 200, '#fff0b0', 9); ell(-70, -30, 38, 38, '#fff', 6); ell(70, -30, 38, 38, '#fff', 6); ell(-60 + Math.sin(f * .1) * 12, -30, 14, 14, INK, 0); ell(80 + Math.sin(f * .1) * 12, -30, 14, 14, INK, 0); ctx.beginPath(); ctx.arc(0, 40, 70, .2, Math.PI - .2); ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.stroke(); }); NA(180, 1540, .7, { expr: 'wink', arms: 'thumb', f }); }],
  // supermoon facts
  [T('Mặt Trăng quay quanh'), f => { BG(f, NV); HD(f, 'Mặt Trăng quay quanh', ['QUỸ ĐẠO BẦU DỤC'], 76, 340); const a = (f - T('Mặt Trăng quay quanh')) * .035; ctx.beginPath(); ctx.ellipse(540 + 70, 860, 420, 300, 0, 0, TAU); ctx.strokeStyle = '#fff6e6'; ctx.lineWidth = 8; ctx.stroke(); EARTH(540, 860, 90); MOONB(610 + Math.cos(a) * 420, 860 + Math.sin(a) * 300, 56, 0); }],
  [T('Nên có lúc gần'), f => { BG(f, NV); sign(540, 340, K(f, 'Nên có lúc gần'), ['LÚC GẦN, LÚC XA'], 76); EARTH(540, 860, 90); ctx.beginPath(); ctx.ellipse(610, 860, 420, 300, 0, 0, TAU); ctx.strokeStyle = '#fff6e6'; ctx.lineWidth = 8; ctx.stroke(); MOONB(610 + 420, 860, 60, 0); MOONB(610 - 420, 860, 60, 0); if (AF(f, 'có lúc gần')) { TAG(540, 1180, K(f, 'có lúc gần'), 'GẦN', '#c9f0c0', 80, 300); } if (AF(f, 'có lúc xa')) TAG(540, 1300, K(f, 'có lúc xa'), 'XA', '#ffd0d0', 80, 300); }],
  [T('Trăng tròn mà rơi'), f => { BG(f, NV); EARTH(300, 900, 100); const k = prog(f, T('Trăng tròn mà rơi'), T('Trăng tròn mà rơi') + 40); MOONB(900 - easeOut(k) * 330, 900, 70 + 20 * k, 1, f); big('SIÊU TRĂNG', 540, 440, K(f, 'gọi là siêu'), 130, '#ffe45e', -.03); G(f, 'rơi đúng lúc gần', 540, 1200, 'TRĂNG TRÒN + GẦN', '#fff6e6', 70); }],
  [T('Trăng tròn tháng Mười Hai'), f => { BG(f, BL); HD(f, 'Trăng tròn tháng Mười Hai', ['TRĂNG TRÒN 12/2026'], 70, 340); EARTH(180, 900, 90); MOONB(900, 900, 75, 0); limb([[280, 900], [810, 900]], '#fff6e6', 10); card(540, 1100, K(f, 'ba trăm năm mươi sáu'), ['≈ 356.740 km'], { w: 820, size: 96, fill: '#ffe45e' }); }],
  [T('Theo vài trang'), f => { BG(f, BL); card(540, 520, K(f, 'Theo vài trang'), ['GẦN NHẤT', 'TỪ NĂM 2018'], { w: 860, size: 108, fill: '#ffe45e' }); G(f, 'vài trang thiên văn', 540, 800, 'THEO VÀI TRANG THIÊN VĂN', '#fff6e6', 52); MOONB(540, 1130, 170, 1, f); NA(180, 1540, .7, { expr: 'flat', arms: 'point', f }); }],
  [T('Trăng tròn đúng vào'), f => { BG(f, TE); HD(f, 'Trăng tròn đúng vào', ['TRĂNG TRÒN LÚC'], 76, 340); card(540, 640, K(f, 'tám giờ hai mươi'), ['8:28 SÁNG', '24/12'], { w: 760, size: 120, fill: '#fff6e6' }); G(f, 'giờ Việt Nam', 540, 900, 'GIỜ VIỆT NAM', '#ffe45e', 70); alarmClock(540, 1210, .9, '8:28', f); }],
  [T('Nên tối hai mươi ba'), f => { NIGHT(f, 540, 820, 250, { hz: 1360 }); card(300, 400, K(f, 'tối hai mươi ba'), ['TỐI 23/12'], { w: 440, size: 62, fill: '#fff6e6' }); card(780, 400, K(f, 'tối hai mươi bốn đều'), ['TỐI 24/12'], { w: 440, size: 62, fill: '#ffe45e' }); G(f, 'gần tròn', 540, 1150, 'ĐỀU GẦN TRÒN', '#c9f0c0', 76); }],
  [T('Vậy siêu trăng to hơn'), f => { BG(f, VI); big('TO HƠN BAO NHIÊU?', 540, 360, K(f, 'Vậy siêu trăng'), 98, '#ffe45e', -.03); MOONB(300, 900, 140 * (1 + .08 * Math.sin(f * .2)), 0); MOONB(780, 900, 160, 0); big('?', 540, 640, K(f, 'to hơn bao nhiêu'), 220, '#fff'); TI(540, 1540, .75, { expr: 'strain', arms: 'think', f }); }],
  [T('Cơ quan vũ trụ Mỹ nói'), f => { BG(f, BL); HD(f, 'Cơ quan vũ trụ Mỹ nói', ['CƠ QUAN VŨ TRỤ MỸ'], 62, 340); MOONB(300, 880, 140, 0); MOONB(780, 880, 140 + 20 * easeOut(prog(f, T('to hơn tới'), T('to hơn tới') + 30)), 1); card(300, 1180, K(f, 'to hơn tới'), ['BÌNH THƯỜNG'], { w: 440, size: 52, fill: '#fff6e6' }); card(780, 1180, K(f, 'to hơn tới'), ['SIÊU TRĂNG'], { w: 440, size: 52, fill: '#ffe45e' }); G(f, 'mười bốn phần trăm', 540, 560, 'TO HƠN TỚI 14%', '#ffe45e', 80); if (AF(f, 'sáng hơn tới')) G(f, 'sáng hơn tới', 540, 1330, 'SÁNG HƠN TỚI 30%', '#fff6e6', 70); }],
  [T('Nhưng đó là so với'), f => { BG(f, RD); big('NHƯNG...', 540, 340, K(f, 'Nhưng đó là'), 140, '#ffe45e', -.04); card(540, 700, K(f, 'so với trăng tròn nhỏ'), ['SO VỚI TRĂNG TRÒN', 'NHỎ NHẤT TRONG NĂM'], { w: 940, size: 72, fill: '#fff6e6' }); MOONB(270, 1130, 110, 0); MOONB(810, 1130, 126, 0); NA(540, 1540, .7, { expr: 'smug', arms: 'cross', f }); }],
  [T('Họ còn nói'), f => { BG(f, TE); HD(f, 'Họ còn nói', ['BẰNG MẮT THƯỜNG'], 76, 340); at(540, 800, 1 + Math.sin(f * .1) * .03, () => { ctx.beginPath(); ctx.ellipse(0, 0, 260, 140, 0, 0, TAU); paint('#fff', 11); ell(0, 0, 90, 90, '#6fb0d8', 9); ell(0, 0, 40, 40, INK, 0); }); G(f, 'khó mà nhận ra', 540, 1150, 'KHÓ NHẬN RA', '#ffe45e', 90); }],
  [T('Tí xìu xuống'), f => { BG(f, NV); TI(540, 1560, 1.6, { expr: 'sad', arms: 'hang', f, tilt: .04 }); bubble(540, 560, K(f, 'vậy là chỉ'), 'CHỈ TO HƠN CHÚT?', 60); }],
  [T('Ừ, một chút'), f => { BG(f, TE); NA(540, 1540, 1.5, { expr: 'happy', arms: 'thumb', f }); big('MỘT CHÚT', 540, 360, K(f, 'một chút thôi'), 140, '#ffe45e', -.03); }],
  // illusion
  [T('Tí cãi'), f => { NIGHT(f, 540, 1000, 400, { warm: 1 }); TI(540, 1540, 1.1, { expr: 'strain', arms: 'flail', f }); big('RÕ RÀNG TO!', 540, 330, K(f, 'rõ ràng to đùng'), 110, '#ffe45e', -.04); }],
  [T('Đó là chuyện thứ hai.'), f => { BG(f, VI); card(540, 520, K(f, 'Đó là chuyện'), ['CHUYỆN 2', 'ẢO GIÁC MẶT TRĂNG'], { w: 960, size: 90, fill: '#cfeaff' }); MOONB(540, 1060, 190, 1, f); NA(190, 1540, .7, { expr: 'wink', arms: 'point', f }); }],
  [T('Trăng sát chân trời thật ra'), f => { NSKY(f); ROOFS(1350); const k = prog(f, T('thật ra không'), T('thật ra không') + 40); MOONB(540, lerp(1060, 560, 0), 380 - 150 * easeOut(k), 1, f); big('KHÔNG TO LÊN!', 540, 330, K(f, 'không hề to'), 108, '#ffe45e', -.03); }],
  [T('Chụp hai tấm ảnh'), f => { BG(f, NV); HD(f, 'Chụp hai tấm ảnh', ['CÙNG ĐỘ PHÓNG'], 70, 340); for (const [x, my, lab] of [[290, 840, 'TRĂNG THẤP'], [790, 640, 'TRĂNG CAO']]) { box(x - 220, 440, 440, 760, 24, '#141a45', 10); ell(x, my + 40, 80, 80, '#fff0b0', 5); if (my > 700) box(x - 216, 1050, 432, 146, 20, '#1a1838', 0); words(lab, x, 1260, 46, '#fff6e6', 10); } }],
  [T('Bề ngang của trăng'), f => { BG(f, NV); sign(540, 340, K(f, 'Bề ngang'), ['BỀ NGANG BẰNG NHAU'], 66); ell(290, 800, 140, 140, '#fff0b0', 9); ell(790, 800, 140, 140, '#fff0b0', 9); const k = easeOut(prog(f, T('Bề ngang') + 10, T('Bề ngang') + 40)); limb([[150, 1040], [150 + 280 * k, 1040]], '#ffe45e', 14); limb([[650, 1040], [650 + 280 * k, 1040]], '#ffe45e', 14); words(AF(f, 'bằng nhau') ? '=' : '', 540, 800, 140, '#ffe45e', 24); }],
  [T('Và chuyện này xảy ra'), f => { BG(f, TE); HD(f, 'Và chuyện này xảy ra', ['MỖI THÁNG'], 90, 340); for (let i = 0; i < 6; i++) { const x = 190 + (i % 3) * 350, y = 760 + Math.floor(i / 3) * 330; MOONB(x, y, 90, 0); } G(f, 'không cần đợi siêu', 540, 1420, 'KHÔNG CẦN SIÊU TRĂNG', '#ffe45e', 62); }],
  [T('Trăng thấy to là do'), f => { BG(f, OR); TI(540, 1560, 1.7, { expr: 'shock', arms: 'think', f }); big('DO CÁI ĐẦU!', 540, 340, K(f, 'do cái đầu'), 124, '#fff', -.03); MOONB(540 + 260, 760, 70 + 14 * Math.sin(f * .15), 0); }],
  // trial
  [T('Giờ làm một trò'), f => { BG(f, GR); big('TRÒ THỬ!', 540, 380, K(f, 'Giờ làm một trò'), 170, '#ffe45e', -.04); TI(300, 1540, 1.1, { expr: 'wink', arms: 'point', f }); NA(790, 1540, 1.1, { expr: 'happy', arms: 'thumb', f }); }],
  [T('Khi trăng vừa nhô'), f => { NIGHT(f, 540, 1100 - prog(f, T('Khi trăng vừa'), T('Khi trăng vừa') + 90) * 120, 330, { warm: 1 }); G(f, 'vừa nhô lên', 540, 340, 'TRĂNG VỪA NHÔ LÊN', '#ffe45e', 70); G(f, 'đưa thẳng một tay', 540, 480, 'DUỖI THẲNG TAY', '#fff6e6', 66); TI(540, 1540, .9, { expr: 'flat', arms: 'point', f }); }],
  [T('Rồi dùng đầu ngón'), f => { NIGHT(f, 540, 900, 62, { warm: 1 }); const k = easeOut(prog(f, T('Rồi dùng đầu'), T('Rồi dùng đầu') + 30)); FINGER(540, lerp(1500, 840, k), 1, 0); G(f, 'ngón tay út', 540, 340, 'ĐẦU NGÓN TAY ÚT', '#ffe45e', 76); if (AF(f, 'che trăng lại')) G(f, 'che trăng lại', 540, 480, 'CHE TRĂNG LẠI', '#fff6e6', 66); }],
  [T('Đợi trăng lên cao'), f => { NSKY(f); ROOFS(1350); const k = prog(f, T('Đợi trăng'), T('Đợi trăng') + 80); const my = lerp(1050, 560, easeOut(k)); MOONB(540, my, 62, 1, f); if (AF(f, 'che lần nữa')) FINGER(540, my - 60, 1, 0); G(f, 'lên cao', 540, 340, 'TRĂNG LÊN CAO', '#cfd6ff', 76); if (AF(f, 'che lần nữa')) G(f, 'che lần nữa', 540, 1000 + 0, 'CHE LẦN NỮA', '#fff6e6', 70); }],
  [T('Tí thử'), f => { BG(f, OR); at(280, 760, 1, () => { ell(0, 0, 62, 62, '#fff0b0', 8); FINGER(0, -50, .95); }); at(800, 760, 1, () => { ell(0, 0, 62, 62, '#fff0b0', 8); FINGER(0, -50, .95); }); G(f, 'Tí thử', 280, 440, 'TRĂNG THẤP', '#fff6e6', 46, 380); G(f, 'Tí thử', 800, 440, 'TRĂNG CAO', '#fff6e6', 46, 380); big('VỪA Y NHAU', 540, 1120, K(f, 'vừa y như'), 120, '#fff', -.03); TI(540, 1560, .7, { expr: 'happy', arms: 'up', f }); }],
  [T('Cơ quan vũ trụ Mỹ cũng'), f => { BG(f, BL); HD(f, 'Cơ quan vũ trụ Mỹ cũng', ['MÓNG TAY ≈ MẶT TRĂNG'], 64, 340); at(300, 900, 1, () => { box(-110, -90, 220, 280, 70, SKIN, 10); box(-72, -70, 144, 150, 50, '#ffe6d6', 6); }); big('≈', 540, 900, K(f, 'xấp xỉ'), 170, '#ffe45e'); MOONB(780, 900, 110, 0); NA(540, 1540, .7, { expr: 'smug', arms: 'point', f }); }],
  [T('Cách khác'), f => { NIGHT(f, 540, 800, 230, { roofs: false }); G(f, 'Cách khác', 540, 340, 'CÁCH KHÁC: ỐNG GIẤY', '#ffe45e', 66); TUBE(540, 800, 1.1, .05); TI(540, 1540, .6, { expr: 'wink', arms: 'hold', f }); }],
  [T('Trăng sẽ nhỏ lại'), f => { BG(f, NV); const k = easeOut(prog(f, T('Trăng sẽ'), T('Trăng sẽ') + 40)); at(540, 880, 1, () => { ell(0, 0, 330, 330, '#1a1838', 14); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 322, 0, TAU); ctx.clip(); ell(0, 0, 220 - 130 * k, 220 - 130 * k, '#fff0b0', 0); ctx.restore(); }); big('NHỎ LẠI!', 540, 360, K(f, 'nhỏ lại ngay'), 150, '#ffe45e', -.04); }],
  [T('Vậy vì sao não'), f => { BG(f, VI); big('VÌ SAO', 540, 360, K(f, 'Vậy vì sao'), 130, '#fff6e6'); big('NÃO BỊ LỪA?', 540, 520, K(f, 'não ta bị lừa', -2), 130, '#ffe45e'); TI(540, 1540, 1.5, { expr: 'strain', arms: 'think', f }); }],
  [T('Có một giả thuyết'), f => { NSKY(f); MOONB(540, 760, 180, 1, f); at(0, 0, 1, () => { box(-100, 1000, W + 200, 600, 0, '#1a1838', 0); for (const [x, h] of [[140, 380], [440, 300], [700, 430], [960, 330]]) { box(x - 18, 1280 - h, 36, h, 0, '#141230', 0); ell(x, 1280 - h, 110, 100, '#141230', 0); } ROOFS(1280, '#141230'); }); G(f, 'Có một giả thuyết', 540, 340, 'GIẢ THUYẾT', '#ffe45e', 90); G(f, 'tưởng trăng ở xa', 540, 480, 'CÂY, NHÀ → "TRĂNG Ở XA"', '#fff6e6', 54); }],
  [T('Mà vật ở xa'), f => { BG(f, TE); card(540, 520, K(f, 'Mà vật ở xa'), ['XA MÀ VẪN TO', 'THÌ PHẢI KHỔNG LỒ'], { w: 940, size: 76, fill: '#fff6e6' }); TI(540, 1540, 1.4, { expr: 'shock', arms: 'think', f }); }],
  [T('Giống hai thanh'), f => { BG(f, NV); RAIL(f, 0); G(f, 'Giống hai thanh', 540, 330, 'HAI THANH BẰNG NHAU', '#ffe45e', 62); G(f, 'trông dài hơn', 540, 1400, 'THANH Ở XA TRÔNG DÀI HƠN', '#fff6e6', 46); }],
  [T('Nhưng phi hành gia'), f => { sunburst(f, '#0f1438', '#1a2150'); for (let i = 0; i < 30; i++) ell(rnd(i) * W, rnd(i + 70) * 1500, 4, 4, '#fff6e6', 0); MOONB(780, 640, 90, 0); at(340, 1080 + Math.sin(f * .06) * 22, 1, () => { box(-120, -20, 240, 300, 80, '#e9eef7', 9); ell(0, -110, 130, 130, '#e9eef7', 9); ell(0, -110, 92, 92, '#2f3f78', 8); ell(-26, -134, 28, 18, 'rgba(255,255,255,.55)', 0); limb([[-110, 70], [-190, 20]], '#e9eef7', 38); limb([[110, 70], [190, 130]], '#e9eef7', 38); }); G(f, 'Nhưng phi hành gia', 540, 340, 'PHI HÀNH GIA', '#ffe45e', 88); G(f, 'cũng thấy', 540, 480, 'CŨNG THẤY ẢO GIÁC', '#fff6e6', 62); }],
  [T('Họ làm gì có'), f => { BG(f, NV); at(300, 1000, 1, () => { box(-18, -40, 36, 220, 0, '#7a4a2c', 8); ell(0, -90, 110, 100, '#4c9a72', 8); }); at(780, 1000, 1, () => { box(-110, -60, 220, 250, 8, '#d9b36a', 8); poly([[-140, -60], [0, -190], [140, -60]], '#c8553a', 8); }); cross(f, T('Họ làm gì') - 2, 300, 1000, 150); cross(f, T('làm gì có cây') + 6, 780, 1000, 150); G(f, 'Họ làm gì có', 540, 400, 'KHÔNG CÂY, KHÔNG NHÀ', '#ffe45e', 70); }],
  [T('Nên cơ quan vũ trụ Mỹ nói là'), f => { BG(f, VI); big('?', 540, 520, K(f, 'Nên cơ quan'), 280, '#ffe45e'); card(540, 940, K(f, 'chưa có lời'), ['CHƯA CÓ LỜI GIẢI', 'THÍCH TRỌN VẸN'], { w: 940, size: 76, fill: '#fff6e6' }); NA(540, 1540, .8, { expr: 'flat', arms: 'shrug', f }); }],
  // wrap up
  [T('Vậy tóm lại'), f => { BG(f, OR); HD(f, 'Vậy tóm lại', ['TÓM LẠI'], 120, 520); TI(300, 1540, 1.0, { expr: 'happy', arms: 'think', f }); NA(790, 1540, 1.0, { expr: 'happy', arms: 'thumb', f }); }],
  [T('Siêu trăng: to hơn thật'), f => { BG(f, GR); card(540, 520, K(f, 'Siêu trăng: to hơn thật'), ['SIÊU TRĂNG', 'CÓ THẬT ✔'], { w: 860, size: 100, fill: '#c9f0c0' }); G(f, 'chút xíu', 540, 800, 'NHƯNG CHỈ TO HƠN CHÚT XÍU', '#fff6e6', 54); MOONB(300, 1180, 130, 0); MOONB(780, 1180, 146, 1); }],
  [T('Trăng sát chân trời to đùng:'), f => { BG(f, RD); card(540, 520, K(f, 'Trăng sát chân trời to đùng:'), ['TRĂNG SÁT ĐẤT', 'ẢO GIÁC ✖'], { w: 860, size: 100, fill: '#ffd0d0' }); G(f, 'đêm trăng nào cũng có', 540, 800, 'ĐÊM TRĂNG NÀO CŨNG CÓ', '#fff6e6', 54); NIGHT(f, 540, 1230, 150, { hz: 1480 }); }],
  [T('Còn bạn, tối nay'), f => { NIGHT(f, 540, 1000, 62, { warm: 1 }); FINGER(540, 940, 1, 0); big('?', 540, 380, K(f, 'Còn bạn, tối nay'), 250, '#ffe45e'); G(f, 'vừa hay thừa', 540, 600, 'CHE VỪA HAY THỪA?', '#fff6e6', 70); }],
  // punchline
  [T('Tí rút điện thoại'), f => { NIGHT(f, 540, 880, 380, { warm: 1 }); phone(540, 1060, 1.25, [], 0); TI(250, 1540, .9, { expr: 'happy', arms: 'hold', f }); big('NHẤT ĐỜI!', 540, 330, K(f, 'to nhất đời'), 130, '#ffe45e', -.03); }],
  [T('Xem lại ảnh'), f => { BG(f, NV); at(540, 880, 1.7, () => { box(-150, -270, 300, 540, 44, '#2f2430', 9); box(-128, -228, 256, 450, 18, '#141a45', 0); ell(0, -10, 6, 6, '#fff0b0', 0); }); big('BÉ TÍ!', 540, 340, K(f, 'bé tí'), 150, '#ffe45e', -.04); TI(540, 1580, .7, { expr: 'shock', arms: 'hang', f }); }],
  [T('Na bảo: máy ảnh'), f => { BG(f, TE); NA(540, 1540, 1.3, { expr: 'smug', arms: 'point', f }); card(540, 560, K(f, 'máy ảnh đâu'), ['MÁY ẢNH', 'KHÔNG BỊ ẢO GIÁC'], { w: 940, size: 80, fill: '#fff6e6' }); }],
  [T('Tí giơ ngón tay'), f => { NIGHT(f, 540, 880, 62, { warm: 1 }); const k = easeOut(prog(f, T('Tí giơ ngón tay'), T('Tí giơ ngón tay') + 24)); FINGER(540, lerp(1500, 800, k), 1.1, 0); G(f, 'che gọn', 540, 340, 'CHE GỌN!', '#ffe45e', 100); }],
  [T('Rồi hạ tay xuống'), f => { const k = easeOut(prog(f, T('Rồi hạ tay'), T('Rồi hạ tay') + 30)); NIGHT(f, 540, 880 + 40 * k, 62 + 330 * easeOut(prog(f, T('Trăng lại'), T('Trăng lại') + 24)), { warm: 1 }); FINGER(540, lerp(800, 1600, k), 1.1, 0); }],
  [T('Trăng lại to đùng.'), f => { NIGHT(f, 540, 960, 390, { warm: 1 }); TI(540, 1540, 1.1, { expr: 'sad', arms: 'hang', f }); big('TO ĐÙNG!', 540, 330, K(f, 'to đùng.'), 140, '#ffe45e', -.03); }],
  [T('Tí thở dài'), f => { NIGHT(f, 540, 960, 390, { warm: 1 }); TI(540, 1540, 1.5, { expr: 'strain', arms: 'cheek', f }); bubble(540, 360, K(f, 'cái đầu tớ'), 'ĐẦU TỚ KHÔNG NGHE!', 60); }],
];
film(SHOTS, [T('Chuyện thứ nhất') - 3, T('Mặt Trăng quay quanh') - 3, T('Tí cãi') - 3, T('Giờ làm một trò') - 3, T('Vậy tóm lại') - 3, T('Tí rút điện thoại') - 3]);
