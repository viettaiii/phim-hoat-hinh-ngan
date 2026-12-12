const SKN = '#f6c9a0';
const arrowTo = (x1, y1, x2, y2, col = '#e8484c', w = 22) => {
  limb([[x1, y1], [x2, y2]], col, w);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 70;
  poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6);
};
const CO = ['#f6b04a', '#f9c66a'], CG = ['#4c9a72', '#5aab80'], CB = ['#6fb0d8', '#82c0e4'], CP = ['#7d6bb0', '#8f7fc0'], CR = ['#e8484c', '#f06a6e'];
const sc = (a, b, c, fn) => [a, f => { const cam = zoom(f, a, b, 1.0, 1.05, 540, 900); sunburst(f, c[0], c[1]); view(cam, 1, () => fn(f, a)); }];
const tag = (x, y, s, t, col = '#fff6e6', size = 64, w = 520) => at(x, y, s, () => { box(-w / 2, -50, w, 100, 20, col, 8); big(t, 0, 4, 1, size, INK); });
const ring = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const head = (x, y, s, col = INK, hl = 0) => at(x, y, s, () => {
  if (hl) { ctx.globalAlpha = .55; ell(0, 0, 78, 82, '#ffe45e', 0); ctx.globalAlpha = 1; }
  ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, SKN, 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4);
});
const bar = (x, y, w, h, p, col = '#e8484c') => { box(x - w / 2, y - h / 2, w, h, h / 2, '#fff6e6', 8); if (p > .02) box(x - w / 2 + 4, y - h / 2 + 4, (w - 8) * Math.min(1, p), h - 8, (h - 8) / 2, col, 0); };
const check = (x, y, s, ok = 1) => big(ok ? '✔' : '✖', x, y, s, 150, ok ? '#fff0c9' : '#e8484c');
const cake = (x, y, s) => at(x, y, s, () => { box(-70, -10, 140, 80, 14, '#f4a6b8', 8); box(-70, -10, 140, 26, 10, '#fff6e6', 6); for (const i of [-40, 0, 40]) { box(i - 5, -50, 10, 40, 3, '#6fb0d8', 4); ell(i, -62, 8, 12, '#ffb020', 3); } });
const crowdPos = (i, cx, cy, gap = 120, cols = 6) => [cx + ((i % cols) - (cols - 1) / 2) * gap, cy + Math.floor(i / cols) * gap];
const HAIR = ['#2f2430', '#7a4a2a', '#a8663c', '#2f2430', '#5a3a22', '#2f2430'];
const crowd = (n, cx, cy, s = 1, gap = 120, cols = 6, hl = []) => { for (let i = 0; i < n; i++) { const [x, y] = crowdPos(i, cx, cy, gap, cols); head(x, y, s, HAIR[i % 6], hl.includes(i)); } };
const pairs = n => { const L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) L.push([i, j]); return L; };
// Video 31: white bear / ironic process. Frames locked to work/phrases.json (4649 frames).
// Silent 10 s countdown: frames ~392-692 (voice resumes at 729).
const bearFace = (x, y, s) => at(x, y, s, () => { ell(-120, -110, 48, 48, '#fff6e6', 9); ell(120, -110, 48, 48, '#fff6e6', 9); ell(0, 0, 170, 150, '#fff6e6', 10); ell(0, 40, 80, 58, '#e8e0d0', 8); ell(-58, -20, 12, 14, INK, 0); ell(58, -20, 12, 14, INK, 0); ell(0, 22, 26, 18, INK, 0); limb([[0, 38], [0, 56]], INK, 6); limb([[-26, 60], [0, 62], [26, 60]], INK, 6); });
const noSign = (x, y, s) => at(x, y, s, () => { const pts = []; for (let i = 0; i <= 32; i++) pts.push([Math.cos(i / 32 * TAU) * 230, Math.sin(i / 32 * TAU) * 230]); limb(pts, '#e8484c', 34); limb([[-160, -160], [160, 160]], '#e8484c', 34); });
const cloudT = (x, y, s, f = 0) => at(x, y, s, () => { for (const [a, b, r] of [[-110, 0, 90], [0, -30, 110], [120, 0, 90], [0, 40, 100]]) ell(a, b + Math.sin(f * .1 + a) * 4, r, r * .8, '#fff6e6', 8); ell(-60, 150, 20, 20, '#fff6e6', 6); ell(-90, 200, 12, 12, '#fff6e6', 5); });
const bellI = (x, y, s, rot = 0) => at(x, y, s, () => { ell(0, -10, 80, 90, '#ffe45e', 9); box(-100, 50, 200, 40, 16, '#ffe45e', 9); ell(0, 110, 22, 22, '#a8663c', 7); ell(0, -105, 14, 14, '#ffe45e', 7); }, rot);
const sciHead = (x, y, s) => { head(x, y, s, '#a8997a'); at(x, y, s, () => { ell(-20, 6, 17, 15, 'rgba(255,255,255,.35)', 5); ell(20, 6, 17, 15, 'rgba(255,255,255,.35)', 5); limb([[-4, 6], [4, 6]], INK, 4); }); };
const apple = (x, y, s) => at(x, y, s, () => { ell(0, 0, 60, 56, '#e8484c', 8); limb([[0, -52], [10, -80]], '#4c9a72', 8); ell(24, -66, 20, 10, '#4c9a72', 5); });
const redCar = (x, y, s) => at(x, y, s, () => { box(-110, -30, 220, 60, 18, '#e8484c', 8); box(-60, -75, 120, 55, 16, '#cfeaff', 8); ell(-60, 34, 26, 26, INK, 6); ell(60, 34, 26, 26, INK, 6); });
const heartR = (x, y, s) => big('♥', x, y, s, 170, '#e8484c');
film([
  sc(0, 96, CP, (f) => { sign(540, 260, pop(f, 4), ['THỬ MỘT VIỆC', 'ĐƠN GIẢN NHÉ'], 90); TI(540, 1260, 1.0, { expr: 'smug', arms: 'point', f }); }),
  sc(96, 231, CP, (f) => { sign(540, 250, pop(f, 100), f < 143 ? ['TRONG 10 GIÂY'] : ['ĐỪNG NGHĨ ĐẾN'], f < 143 ? 100 : 90); if (f >= 143) { bearFace(540, 760, 1.5 * pop(f, 150)); noSign(540, 760, 1.2 * pop(f, 170)); } else big('10', 540, 780, pop(f, 104, 6), 380, '#ffe45e', -.04); if (f >= 196) tag(540, 1230, pop(f, 198), 'CON GẤU TRẮNG', '#ffe45e', 60, 700); }),
  sc(231, 392, CB, (f) => { sign(540, 250, pop(f, 235), ['KHÔNG HÌNH ẢNH', 'NÀO CỦA NÓ'], 84); big('🙈', 540, 820, pop(f, 245), 340, '#fff'); if (f >= 323 && f < 368) { big('10', 540, 1160, pop(f, 325, 6), 160, '#ffe45e', -.03); } if (f >= 368) big('BẮT ĐẦU!', 540, 1160, pop(f, 370), 130, '#e8484c', .03); }),
  sc(392, 729, CG, (f) => { sign(540, 250, pop(f, 396), ['ĐỪNG NGHĨ ĐẾN', 'GẤU TRẮNG'], 84); const left = Math.max(0, 10 - Math.floor((f - 392) / 30)); ring(f, 392, 692, 540, 700, 220); if (f < 692) big(String(left), 540, 712, 1, 300, '#fff0c9'); else big('HẾT GIỜ', 540, 712, pop(f, 694), 100, '#ffe45e', -.03); TI(540, 1440, .85, { expr: 'strain', arms: 'hang', f }); }),
  sc(729, 782, CO, (f) => { sign(540, 260, pop(f, 733), ['HẾT 10 GIÂY!'], 110); TI(540, 1290, 1.05, { expr: 'happy', arms: 'wave', f }); }),
  sc(782, 859, CB, (f) => { sign(540, 250, pop(f, 786), ['BẠN CÓ NGHĨ ĐẾN', 'GẤU TRẮNG?'], 84); TI(540, 1400, .8, { expr: 'smug', arms: 'think', f }); cloudT(540, 720, 1.5 * pop(f, 800), f); if (f >= 806) bearFace(540, 700, 1.0 * pop(f, 808, 6)); }),
  sc(859, 967, CG, (f) => { sign(540, 250, pop(f, 863), f < 896 ? ['NẾU CÓ'] : ['BẠN HOÀN TOÀN', 'BÌNH THƯỜNG'], f < 896 ? 120 : 84); big('✔', 540, 760, pop(f, 866, 6), 380, '#fff0c9'); TI(540, 1400, .85, { expr: 'happy', arms: 'cheek', f }); }),
  sc(967, 1182, CP, (f) => { sign(540, 250, pop(f, 971), f < 1030 ? ['NĂM 1987'] : ['NHÀ TÂM LÝ HỌC', 'DANIEL WEGNER'], f < 1030 ? 120 : 76); big('1987', 540, 640, pop(f, 975, 6), 230, '#e8484c', -.04); sciHead(540, 1000, 2.3); big('📝', 800, 1130, pop(f, 1100), 150, '#fff'); }),
  sc(1182, 1324, CB, (f) => { sign(540, 250, pop(f, 1186), ['SINH VIÊN NGỒI MỘT MÌNH', 'VÀ NÓI RA MỌI Ý NGHĨ'], 62); box(250, 580, 580, 560, 24, '#e8e0d0', 9); head(540, 860, 2.4, HAIR[2]); for (let i = 0; i < 3; i++) if (f >= 1230 + i * 22) tag(250 + i * 290 + 40, 1270, pop(f, 1230 + i * 22), ['...', 'hmm', '...'][i], '#fff6e6', 56, 220); }),
  sc(1324, 1567, CR, (f) => { sign(540, 250, pop(f, 1328), f < 1460 ? ['5 PHÚT ĐẦU:', 'KHÔNG NGHĨ GẤU TRẮNG'] : ['NGHĨ TỚI', 'THÌ BẤM CHUÔNG'], f < 1460 ? 76 : 90); if (f < 1460) { bearFace(540, 800, 1.3); noSign(540, 800, 1.05); } else bellI(540, 840, 2.0 * pop(f, 1464), Math.sin(f * .4) * .15); }),
  sc(1567, 1686, CO, (f) => { sign(540, 250, pop(f, 1571), ['CHUÔNG VANG', 'KHOẢNG 1 LẦN / PHÚT'], 72); [1590, 1612, 1633, 1655, 1674].forEach((t, i) => { if (f >= t) bellI(160 + i * 190, 760, .8 * pop(f, t, 4), Math.sin((f - t) * .5) * .25 * Math.max(0, 1 - (f - t) / 20)); }); if (f >= 1620) tag(540, 1130, pop(f, 1622), 'DÙ ĐÃ CỐ HẾT SỨC', '#fff6e6', 54, 700); }),
  sc(1686, 1858, CG, (f) => { sign(540, 250, pop(f, 1690), f < 1757 ? ['BƯỚC THỨ HAI'] : ['ĐƯỢC PHÉP NGHĨ', 'THOẢI MÁI'], f < 1757 ? 110 : 84); bearFace(540, 760, 1.3 * pop(f, 1700)); if (f >= 1757) { big('✔', 840, 580, pop(f, 1760), 170, '#fff0c9'); } TI(540, 1440, .8, { expr: 'happy', arms: 'hang', f }); }),
  sc(1858, 2065, CB, (f) => { sign(540, 250, pop(f, 1862), ['NGHĨ ĐẾN NÓ NHIỀU HƠN', 'NHÓM KHÁC'], 66); const pA = smooth(prog(f, 1900, 1990)), pB = smooth(prog(f, 1960, 2030)); box(250, 1060 - 520 * pA, 220, 520 * pA, 18, '#e8484c', 9); box(610, 1060 - 340 * pB, 220, 340 * pB, 18, '#6fb0d8', 9); tag(330, 1180, 1, 'CẤM TRƯỚC', '#fff6e6', 50, 330); tag(750, 1180, 1, 'THOẢI MÁI', '#fff6e6', 50, 330); if (f >= 2000) big('NHIỀU HƠN', 360, 470, pop(f, 2002), 70, '#ffe45e'); }),
  sc(2065, 2193, CR, (f) => { sign(540, 250, pop(f, 2069), ['HIỆU ỨNG', 'BẬT LẠI'], 110); const t = Math.abs(Math.sin((f - 2080) * .12)); ell(540, 1000 - t * 300, 90, 90 - t * 8, '#ffe45e', 10); box(380, 1100, 320, 36, 14, '#e8e0d0', 8); }),
  sc(2193, 2269, CP, (f) => { sign(540, 300, pop(f, 2197), ['VẬY VÌ SAO', 'LẠI THẾ?'], 100); big('?', 540, 900, pop(f, 2205), 420, '#ffe45e', Math.sin(f * .2) * .06); }),
  sc(2269, 2419, CO, (f) => { sign(540, 250, pop(f, 2273), f < 2329 ? ['MỘT GIẢ THUYẾT'] : ['"QUÁ TRÌNH MỈA MAI"'], f < 2329 ? 90 : 66); sciHead(540, 900, 2.2); tag(540, 1180, pop(f, 2335), 'GIẢ THUYẾT CỦA WEGNER', '#fff6e6', 50, 780); }),
  sc(2419, 2565, CG, (f) => { sign(540, 250, pop(f, 2423), ['NÃO CHẠY', 'HAI VIỆC CÙNG LÚC'], 84); at(540, 780, 1.9, () => { ell(0, 0, 200, 150, '#f4a6b8', 10); for (let i = 0; i < 4; i++) limb([[-110 + i * 70, -90], [-90 + i * 70, 0], [-120 + i * 70, 90]], '#d9879c', 6); }); if (f >= 2490) { big('①', 300, 1160, pop(f, 2492), 150, '#ffe45e'); big('②', 780, 1160, pop(f, 2520), 150, '#ffe45e'); } }),
  sc(2565, 2676, CB, (f) => { sign(540, 250, pop(f, 2569), ['VIỆC 1:', 'NGHĨ CHUYỆN KHÁC'], 90); head(300, 900, 1.8, HAIR[0]); arrowTo(420, 900, 760, 900, '#ffe45e', 18); big('🚲', 860, 900, pop(f, 2610), 200, '#fff'); }),
  sc(2676, 2816, CO, (f) => { sign(540, 250, pop(f, 2680), ['VIỆC 2:', 'KIỂM TRA ĐÃ TRÁNH CHƯA?'], 70); head(400, 900, 2.0, HAIR[0]); at(700, 880, 1.8, () => { ell(0, 0, 100, 100, '#cfeaff', 10); limb([[70, 70], [150, 150]], INK, 24); }); big('?', 700, 880, 1, 120, '#e8484c'); }),
  sc(2816, 3002, CR, (f) => { sign(540, 250, pop(f, 2820), ['MUỐN KIỂM TRA,', 'PHẢI NHẮC TỚI NÓ'], 76); TI(540, 1400, .8, { expr: 'strain', arms: 'think', f }); cloudT(540, 740, 1.5, f); bearFace(540, 720, 1.0 * pop(f, 2911, 6)); }),
  sc(3002, 3145, CP, (f) => { sign(540, 250, pop(f, 3006), ['CHÍNH VIỆC KIỂM TRA', 'KÉO NÓ TRỞ VỀ'], 76); const a = (f - 3010) * .05; bearFace(540 + Math.cos(a) * 280, 800 + Math.sin(a) * 150, .7); big('↻', 540, 800, 1, 260, '#fff0c9'); }),
  sc(3145, 3212, CB, (f) => { sign(540, 300, pop(f, 3149), ['CÓ CÁCH', 'NÀO KHÔNG?'], 100); big('?', 540, 900, pop(f, 3156), 420, '#ffe45e', Math.sin(f * .2) * .06); }),
  sc(3212, 3367, CG, (f) => { sign(540, 250, pop(f, 3216), ['CÁCH 1:', 'CHO NÓ ĐẾN'], 100); TI(540, 1400, .8, { expr: 'happy', arms: 'hang', f }); bearFace(prog(f, 3230, 3360) * 1000 + 40, 760, .8); }),
  sc(3367, 3574, CO, (f) => { sign(540, 250, pop(f, 3371), ['"À, MÌNH ĐANG NGHĨ', 'ĐẾN GẤU TRẮNG"'], 66); TI(300, 1380, .85, { expr: 'smug', arms: 'hold', f }); const t = f >= 3503 ? prog(f, 3503, 3570) : 0; cloudT(700 + t * 500, 760 - t * 150, 1.1, f); bearFace(700 + t * 500, 740 - t * 150, .7); if (f >= 3503) big('RỒI ĐỂ NÓ TRÔI', 540, 1130, pop(f, 3505), 80, '#fff0c9', -.03); }),
  sc(3574, 3848, CB, (f) => { sign(540, 250, pop(f, 3578), f < 3732 ? ['CÁCH 2:', 'CHUYỂN SỰ CHÚ Ý'] : ['ĐẾM MÓN ĐỒ', 'MÀU ĐỎ'], 90); TI(540, 1400, .8, { expr: 'happy', arms: 'hold', f }); if (f >= 3732) { apple(250, 720, 1.2 * pop(f, 3736)); redCar(620, 740, 1.2 * pop(f, 3770)); heartR(880, 740, pop(f, 3800)); } }),
  sc(3848, 3962, CR, (f) => { sign(540, 300, pop(f, 3852), ['KHÔNG PHẢI', 'CÁCH CHỮA BỆNH'], 90); big('✖', 540, 900, pop(f, 3860, 6), 400, '#fff0c9'); }),
  sc(3962, 4133, CO, (f) => { sign(540, 250, pop(f, 3966), f < 4062 ? ['Ý NGHĨ ÁM ẢNH,', 'KHỔ SỞ?'] : ['NÓI CHUYỆN VỚI', 'CHUYÊN GIA'], 84); TI(540, 1290, 1.0, { expr: f < 4062 ? 'sad' : 'happy', arms: 'hang', f }); }),
  sc(4133, 4284, CP, (f) => { sign(540, 250, pop(f, 4137), ['NGHIÊN CỨU VỀ HIỆU ỨNG', 'VẪN CÒN TRANH CÃI'], 66); at(540, 800, 1.7, () => { limb([[0, -120], [0, 150]], INK, 12); limb([[-200, -80], [200, -110]], INK, 12); box(-260, -60, 140, 40, 8, '#fff6e6', 7); box(130, -90, 140, 40, 8, '#fff6e6', 7); }); big('?', 540, 1180, pop(f, 4180), 200, '#ffe45e'); }),
  sc(4284, 4453, CG, (f) => { sign(540, 250, pop(f, 4288), ['RA LỆNH ĐỪNG NGHĨ', 'THƯỜNG KHÔNG HIỆU QUẢ'], 66); tag(540, 640, pop(f, 4300), 'ĐỪNG NGHĨ  ✖', '#ffb5b5', 66, 700); tag(540, 900, pop(f, 4350), 'HƯỚNG SANG CHỖ KHÁC  ✔', '#9fe8b0', 54, 940); }),
  sc(4453, 4525, CO, (f) => { sign(540, 260, pop(f, 4457), ['BÂY GIỜ', 'BẠN THỬ XEM'], 100); TI(540, 1180, 1.3, { expr: 'smug', arms: 'point', f }); }),
  sc(4525, 4649, CR, (f) => { sign(540, 250, pop(f, 4529), ['ĐỪNG NGHĨ ĐẾN', 'MỘT CON GẤU TRẮNG'], 84); bearFace(540, 800, 1.6 * pop(f, 4574, 6)); if (f >= 4622) big('BẠN THẤY RỒI ĐÓ', 540, 1160, pop(f, 4624), 90, '#ffe45e', -.03); }),
], [231, 729, 967, 2269, 3145, 4525]);
