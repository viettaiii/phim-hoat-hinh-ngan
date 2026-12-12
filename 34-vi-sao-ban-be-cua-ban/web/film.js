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

// Video 34: friendship paradox. Frames locked to work/phrases.json (4921 frames).
// Star network: one person in the middle (C), four at the edges (L0..L3).
const NC = [540, 760], NL = [[240, 540], [840, 540], [240, 960], [840, 960]];
const dotN = (x, y, t, col = '#e8484c', r = 46) => { ell(x, y, r, r, col, 8); big(t, x, y + 4, 1, 54, '#fff6e6'); };
// leaves: how many to show (0-4), lines: show links, hl: array of ids to highlight (0..3 = leaves, 4 = centre)
function friendNet(f, a, { centre = 1, leaves = 4, lines = 1, hl = [], sizeC = 1.7, sizeL = 1.2, t0 = a } = {}) {
  if (lines) for (let i = 0; i < leaves; i++) limb([NC, NL[i]], '#fff6e6', 12);
  for (let i = 0; i < leaves; i++) head(NL[i][0], NL[i][1], sizeL * pop(f, t0 + 10 + i * 6), HAIR[(i + 1) % 6], hl.includes(i));
  if (centre) head(NC[0], NC[1], sizeC * pop(f, t0), '#e8484c', hl.includes(4));
}
const friendsBar = (x, y, w, p, col, label, val) => { bar(x, y, w, 70, p, col); big(label, x, y - 66, 1, 50, '#fff0c9'); big(val, x + w / 2 + 70, y + 4, 1, 80, '#ffe45e'); };
film([
  // 0 hook
  sc(0, 133, CP, (f) => { sign(540, 260, pop(f, 4), ['BẠN BÈ MÌNH', 'ĐÔNG BẠN HƠN MÌNH?'], 76);
    for (let i = 0; i < 9; i++) { const [x, y] = crowdPos(i, 770, 800, 150, 3); ctx.globalAlpha = .6; limb([[300, 900], [x, y]], '#fff6e6', 5); ctx.globalAlpha = 1; } head(300, 900, 2.2 * pop(f, 8), HAIR[0]); big('1', 300, 1130, pop(f, 20), 120, '#ffe45e'); crowd(9, 770, 800, .9, 150, 3); }),
  // 1 not envy but maths
  sc(133, 257, CG, (f) => { sign(540, 250, pop(f, 137), f < 177 ? ['NGHE NHƯ GHEN TỊ'] : ['NHƯNG LÀ TOÁN HỌC'], 80); TI(540, 1250, .95, { expr: f < 177 ? 'sad' : 'smug', arms: f < 177 ? 'hang' : 'point', f }); if (f >= 177) { big('1 + 1 = ?', 540, 600, pop(f, 180, 6), 150, '#ffe45e', -.03); } }),
  // 2 Scott Feld 1991
  sc(257, 571, CB, (f) => { sign(540, 250, pop(f, 261), f < 316 ? ['NĂM 1991'] : f < 459 ? ['NHÀ XÃ HỘI HỌC', 'SCOTT FELD'] : ['BẠN BÈ CỦA BẠN', 'NHIỀU BẠN HƠN BẠN'], f < 316 ? 110 : 72);
    if (f < 459) big('1991', 540, 760, pop(f, 262, 6), 270, '#e8484c', -.03); else { head(300, 880, 2.0, HAIR[0]); for (let i = 0; i < 4; i++) head(640 + (i % 2) * 190, 780 + Math.floor(i / 2) * 190, 1.0, HAIR[i + 1]); tag(300, 1110, 1, 'BẠN: ÍT', '#fff6e6', 50, 300); tag(740, 1110, 1, 'BẠN BÈ: NHIỀU', '#ffe45e', 50, 400); } }),
  // 3 absurd
  sc(571, 764, CR, (f) => { sign(540, 250, pop(f, 575), f < 626 ? ['VÔ LÝ ĐÚNG KHÔNG?'] : ['AI CŨNG ÍT BẠN NHẤT?'], 78); big('?', 540, 800, pop(f, 580), 420, '#ffe45e', Math.sin(f * .2) * .06); crowd(6, 540, 1120, .7, 150, 3); }),
  // 4 try it
  sc(764, 1038, CO, (f) => { sign(540, 250, pop(f, 768), f < 816 ? ['THỬ MỘT VIỆC'] : f < 894 ? ['NGHĨ VỀ MỘT', 'NGƯỜI BẠN THÂN'] : ['ĐOÁN SỐ BẠN', 'CỦA NGƯỜI ĐÓ'], f < 816 ? 100 : 80);
    TI(300, 1060, 1.05, { expr: 'think', arms: 'think', f }); if (f >= 816) { head(780, 900, 2.0 * pop(f, 820), HAIR[2]); } if (f >= 894) { big('?', 780, 640, pop(f, 896, 6), 200, '#e8484c', Math.sin(f * .2) * .08); } }),
  // 5 silent five seconds
  sc(1038, 1309, CP, (f) => { sign(540, 250, pop(f, 1042), f < 1097 ? ['MÌNH IM LẶNG', '5 GIÂY'] : ['BẠN CỨ NGHĨ ĐI'], 84); ring(f, 1130, 1305, 540, 760, 200); big('?', 540, 770, 1, 260, '#fff0c9', Math.sin(f * .2) * .06); TI(540, 1400, .8, { expr: 'flat', arms: 'think', f }); }),
  // 6 done
  sc(1309, 1436, CG, (f) => { sign(540, 260, pop(f, 1313), f < 1345 ? ['XONG RỒI!'] : ['GIẢI THÍCH BẰNG', 'MỘT NHÓM NHỎ'], f < 1345 ? 120 : 80); TI(540, 1250, 1.0, { expr: 'happy', arms: 'wave', f }); }),
  // 7 the group of five
  sc(1436, 1741, CB, (f) => { sign(540, 250, pop(f, 1440), f < 1478 ? ['CÓ NĂM NGƯỜI'] : f < 1579 ? ['MỘT NGƯỜI Ở GIỮA', 'QUEN CẢ BỐN'] : ['BỐN NGƯỜI KIA', 'CHỈ QUEN MỘT NGƯỜI'], f < 1478 ? 100 : 72);
    const nl = f < 1512 ? 0 : Math.min(4, 1 + Math.floor((f - 1512) / 12)); friendNet(f, 1478, { centre: f >= 1478, leaves: nl, lines: nl > 0, hl: f >= 1579 && f < 1682 ? [0, 1, 2, 3] : f >= 1682 ? [4] : [], t0: 1478 }); if (f < 1478) crowd(5, 540, 800, 1.1, 150, 5);
    if (f >= 1682) tag(540, 1250, pop(f, 1684), 'NGƯỜI Ở GIỮA', '#e8484c', 56, 520); }),
  // 8 count friends
  sc(1741, 2167, CG, (f) => { sign(540, 250, pop(f, 1745), f < 1787 ? ['ĐẾM BẠN NHÉ'] : f < 1937 ? ['ĐẾM SỐ BẠN', 'CỦA MỖI NGƯỜI'] : ['TRUNG BÌNH SỐ BẠN'], f < 1787 ? 100 : 76);
    friendNet(f, 1436, { t0: 1436 }); if (f >= 1787) dotN(NC[0], NC[1] - 130, '4', '#e8484c', 50); for (let i = 0; i < 4; i++) if (f >= 1853 + i * 12) dotN(NL[i][0], NL[i][1] - 105, '1', '#4c9a72', 44);
    if (f >= 1937 && f < 2042) big('4+1+1+1+1 = 8', 540, 1150, pop(f, 1939, 6), 84, '#ffe45e', -.02); if (f >= 1993 && f < 2042) big('8 ÷ 5', 540, 1250, pop(f, 1995, 6), 80, '#fff0c9', .02); if (f >= 2042) { box(110, 1090, 860, 240, 30, '#2f2430', 8); big('= 1,6 BẠN', 540, 1210, pop(f, 2044, 6), 130, '#ffe45e', -.02); } }),
  // 9 flip the question
  sc(2167, 2625, CP, (f) => { sign(540, 250, pop(f, 2171), f < 2224 ? ['HỎI NGƯỢC LẠI'] : f < 2324 ? ['BẠN CỦA MỖI NGƯỜI', 'CÓ MẤY BẠN?'] : f < 2483 ? ['NGƯỜI Ở RÌA...'] : ['NGƯỜI Ở GIỮA...'], f < 2224 ? 100 : 72);
    friendNet(f, 1436, { t0: 1436, hl: f >= 2324 && f < 2483 ? [0] : f >= 2483 ? [4] : [] });
    if (f >= 2324 && f < 2483) { arrowTo(NL[0][0] + 80, NL[0][1] + 40, NC[0] - 120, NC[1] - 60, '#ffe45e', 16); dotN(NC[0], NC[1] - 130, '4', '#e8484c', 50); tag(540, 1250, pop(f, 2330), 'BẠN CỦA NÓ CÓ 4 BẠN', '#fff6e6', 50, 640); }
    if (f >= 2483) { for (let i = 0; i < 4; i++) if (f >= 2483 + i * 14) dotN(NL[i][0], NL[i][1] - 105, '1', '#4c9a72', 44); tag(540, 1250, pop(f, 2487), 'MỖI BẠN CHỈ CÓ 1 BẠN', '#fff6e6', 50, 640); } }),
  // 10 sum for the group
  sc(2625, 3005, CO, (f) => { sign(540, 250, pop(f, 2629), ['TÍNH CHO CẢ NHÓM'], 84);
    friendNet(f, 1436, { t0: 1436 }); if (f >= 2678) for (let i = 0; i < 4; i++) dotN(NL[i][0], NL[i][1] - 105, '4', '#e8484c', 44); if (f >= 2768) dotN(NC[0], NC[1] - 130, '1', '#4c9a72', 50);
    if (f >= 2860 && f < 2931) big('4+4+4+4+1 = 17', 540, 1150, pop(f, 2862, 6), 80, '#ffe45e', -.02); if (f >= 2905 && f < 2931) big('17 ÷ 5', 540, 1250, pop(f, 2907, 6), 80, '#fff0c9', .02); if (f >= 2931) { box(110, 1090, 860, 240, 30, '#2f2430', 8); big('= 3,4 BẠN', 540, 1210, pop(f, 2933, 6), 130, '#ffe45e', -.02); } }),
  // 11 compare
  sc(3005, 3352, CG, (f) => { sign(540, 250, pop(f, 3009), f < 3216 ? ['SỐ BẠN CỦA MÌNH', 'SO VỚI BẠN CỦA BẠN'] : ['4 TRÊN 5 NGƯỜI', 'THẤY BẠN ĐÔNG HƠN'], 68);
    if (f < 3216) { friendsBar(380, 780, 480, .47 * prog(f, 3010, 3070), '#6fb0d8', 'MÌNH', '1,6'); friendsBar(380, 1010, 480, 1 * prog(f, 3098, 3170), '#e8484c', 'BẠN CỦA MÌNH', '3,4'); }
    else { for (let i = 0; i < 5; i++) { const x = 150 + i * 195; head(x, 800, 1.1, i === 4 ? '#e8484c' : HAIR[i], i < 4 ? 1 : 0); if (i < 4) big('✔', x, 960, pop(f, 3230 + i * 12), 90, '#9fe8b0'); else big('✖', x, 960, pop(f, 3280), 90, '#e8484c'); } tag(540, 1160, pop(f, 3290), 'TRỪ NGƯỜI Ở GIỮA', '#ffe45e', 50, 560); } }),
  // 12 why
  sc(3352, 3562, CR, (f) => { sign(540, 300, pop(f, 3356), ['VÌ SAO LẠI THẾ?'], 100); big('?', 540, 880, pop(f, 3362), 440, '#ffe45e', Math.sin(f * .2) * .06); }),
  // 13 mentions
  sc(3562, 3953, CB, (f) => { sign(540, 250, pop(f, 3566), f < 3768 ? ['AI ĐƯỢC NHẮC TỚI?'] : ['CHỌN MỘT BẠN BẤT KỲ'], f < 3768 ? 84 : 72);
    friendNet(f, 1436, { t0: 1436, hl: [4] }); if (f >= 3562) for (let i = 0; i < 4; i++) { const p = prog(f, 3580 + i * 14, 3620 + i * 14); arrowTo(NL[i][0] + (NC[0] - NL[i][0]) * .25 * p, NL[i][1] + (NC[1] - NL[i][1]) * .25 * p, NL[i][0] + (NC[0] - NL[i][0]) * (.25 + .4 * p), NL[i][1] + (NC[1] - NL[i][1]) * (.25 + .4 * p), '#ffe45e', 12); }
    if (f >= 3652) tag(540, 1200, pop(f, 3654), 'GIỮA: 4 LẦN · RÌA: 1 LẦN', '#fff6e6', 50, 780); if (f >= 3847) big('DỄ TRÚNG NGƯỜI ĐÔNG BẠN', 540, 1320, pop(f, 3849), 58, '#ffe45e', -.02); }),
  // 14 bias
  sc(3953, 4145, CP, (f) => { sign(540, 250, pop(f, 3957), f < 4061 ? ['THIÊN LỆCH VỀ', 'NGƯỜI ĐÔNG BẠN'] : ['KHÔNG PHẢI BẠN', 'KÉM HẤP DẪN'], 84); head(540, 860, 2.6, HAIR[0]); big('♥', 540, 1180, pop(f, 4066), 170, '#fff0c9'); }),
  // 15 just an average
  sc(4145, 4372, CO, (f) => { sign(540, 250, pop(f, 4149), f < 4234 ? ['CHỈ LÀ CHUYỆN', 'TRUNG BÌNH'] : ['KHÔNG PHẢI AI', 'CŨNG GẶP'], 84);
    for (let i = 0; i < 5; i++) { const x = 150 + i * 195; head(x, 840, 1.1, i === 4 ? '#e8484c' : HAIR[i], i === 4 && f >= 4295); } if (f >= 4295) tag(540, 1060, pop(f, 4297), 'NGƯỜI Ở GIỮA THÌ KHÔNG', '#ffe45e', 50, 660); }),
  // 16 not quality
  sc(4372, 4529, CG, (f) => { sign(540, 250, pop(f, 4376), f < 4458 ? ['SỐ NGƯỜI QUEN'] : ['KHÔNG ĐO CHẤT LƯỢNG', 'TÌNH BẠN'], 80); crowd(12, 320, 860, .55, 90, 4); head(820, 880, 1.8, HAIR[2]); big('♥', 820, 1080, pop(f, 4462), 140, '#fff0c9'); tag(320, 1160, 1, 'NHIỀU QUEN', '#fff6e6', 50, 380); tag(820, 1160, 1, 'BẠN THÂN', '#ffe45e', 50, 360); }),
  // 17 social media
  sc(4529, 4698, CB, (f) => { sign(540, 250, pop(f, 4533), f < 4596 ? ['LƯỚT MẠNG XÃ HỘI'] : ['THẤY AI CŨNG ĐÔNG BẠN'], f < 4596 ? 84 : 66);
    at(540, 850, 1.5, () => { box(-170, -260, 340, 520, 40, '#2f2430', 10); box(-148, -230, 296, 440, 24, '#cfeaff', 0); for (let i = 0; i < 3; i++) { ell(-90, -150 + i * 140, 34, 34, HAIR[i + 1], 6); limb([[-40, -160 + i * 140], [110, -160 + i * 140]], '#2f2430', 10); limb([[-40, -130 + i * 140], [70, -130 + i * 140]], '#7a8a9a', 8); } }); TI(250, 1180, .8, { expr: f < 4651 ? 'sad' : 'happy', arms: 'hang', f }); if (f >= 4651) big('ĐỪNG BUỒN!', 760, 1180, pop(f, 4653), 80, '#ffe45e', -.03); }),
  // 18 ending
  sc(4698, 4921, CR, (f) => { sign(540, 250, pop(f, 4702), f < 4811 ? ['CHỈ ĐANG NHÌN VÀO', 'NGƯỜI Ở GIỮA'] : ['"MÌNH ÍT BẠN"'], 72); friendNet(f, 1436, { t0: 1436, hl: [4] }); if (f >= 4811) big('CHỈ LÀ MỘT', 540, 1130, pop(f, 4813), 110, '#fff0c9', -.03); if (f >= 4859) big('PHÉP TÍNH', 540, 1260, pop(f, 4861), 130, '#ffe45e', .03); }),
], [133, 257, 764, 1038, 1309, 1436, 2167, 3352, 4698]);
