// Video 36: Dunning-Kruger hieu dung va hieu sai. Frames locked to work/phrases.json (3022 frames).
// Silence 4 s after "Mình im lặng bốn giây." = frames 1313-1433 (count 4-3-2-1).
const kSkin = '#f6c9a0';
const kHairs = ['#2f2430', '#7a4a2a', '#a8663c', '#2f2430', '#5a3a22', '#2f2430'];
// ---------- backgrounds (not sunburst) ----------
const kStage = f => { box(-100, -100, W + 220, H + 200, 0, '#3a2a5c', 0); poly([[430, 0], [650, 0], [980, 1500], [100, 1500]], 'rgba(255,240,190,.16)', 0); ell(540, 1480, 470, 70, 'rgba(255,240,190,.25)', 0); for (let i = 0; i < 14; i++) ell((i * 211 + f * .4) % 1200 - 60, 130 + (i * 97) % 500, 5, 5, 'rgba(255,240,190,.5)', 0); };
const kBoard = f => { box(-100, -100, W + 220, H + 200, 0, '#2f6f6a', 0); for (let i = 0; i < 9; i++) limb([[-50, 120 + i * 190], [1130, 120 + i * 190]], 'rgba(255,255,255,.07)', 5); for (let i = 0; i < 7; i++) limb([[i * 180, -50], [i * 180, 1970]], 'rgba(255,255,255,.07)', 5); box(-60, 1740, 1200, 220, 0, '#8a5a3a', 8); };
const kLn = (a, b, c, d, col = 'rgba(111,176,216,.4)', w = 3) => { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); };
const kGraph = f => { box(-100, -100, W + 220, H + 200, 0, '#fbf1d9', 0); for (let i = -1; i < 20; i++) kLn(i * 60 + (f * .2) % 60, -50, i * 60 + (f * .2) % 60, 1970); for (let i = 0; i < 34; i++) kLn(-50, i * 60, 1130, i * 60); kLn(90, -50, 90, 1970, 'rgba(232,72,76,.4)', 5); };
const kMint = f => { box(-100, -100, W + 220, H + 200, 0, '#bfe8d4', 0); for (let i = 0; i < 12; i++) ell((i * 173) % 1100, ((i * 331 + f * .6) % 2100) - 80, 46, 46, 'rgba(255,255,255,.4)', 0); };
const kNight = f => { box(-100, -100, W + 220, H + 200, 0, '#1f2a4d', 0); for (let i = 0; i < 30; i++) { const tw = .4 + .6 * Math.abs(Math.sin(f * .05 + i)); ell((i * 137) % 1080, (i * 263) % 1800, 6 * tw, 6 * tw, '#fff0c9', 0); } };
const kCoral = f => { box(-100, -100, W + 220, H + 200, 0, '#f4a58a', 0); for (let i = -4; i < 10; i++) poly([[i * 240 + (f * .8) % 240, -50], [i * 240 + 120 + (f * .8) % 240, -50], [i * 240 - 600 + 120 + (f * .8) % 240, 1970], [i * 240 - 600 + (f * .8) % 240, 1970]], 'rgba(255,255,255,.14)', 0); };
const kSky = f => { box(-100, -100, W + 220, H + 200, 0, '#a9d6f2', 0); for (let i = 0; i < 4; i++) { const x = ((i * 380 + f * .7) % 1500) - 200, y = 300 + i * 330; ell(x, y, 120, 44, 'rgba(255,255,255,.75)', 0); ell(x + 70, y - 24, 80, 40, 'rgba(255,255,255,.75)', 0); } };
const kArrow = (x1, y1, x2, y2, col = '#e8484c', w = 22) => { limb([[x1, y1], [x2, y2]], col, w); const a = Math.atan2(y2 - y1, x2 - x1), L = 70; poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6); };
const kScn = (a, b, bg, fn, z1 = 1.0, z2 = 1.05) => [a, f => { bg(f); view(zoom(f, a, b, z1, z2, 540, 900), 1, () => fn(f)); }];
// ---------- helpers ----------
const kTag = (x, y, s, t, col = '#fff6e6', size = 56, w = 520) => at(x, y, s, () => { box(-w / 2, -50, w, 100, 20, col, 8); words(t, 0, 4, size, INK); });
const kRing = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const kHead = (x, y, s, col = INK, hl = 0, glasses = 0) => at(x, y, s, () => {
  if (hl) { ctx.globalAlpha = .55; ell(0, 0, 78, 82, '#ffe45e', 0); ctx.globalAlpha = 1; }
  ell(0, -30, 50, 30, col, 7); ell(0, 4, 48, 50, kSkin, 7); ell(-17, 6, 5, 6, INK, 0); ell(17, 6, 5, 6, INK, 0); limb([[-14, 26], [0, 33], [14, 26]], INK, 4);
  if (glasses) { ell(-17, 6, 17, 17, 'rgba(255,255,255,.35)', 5); ell(17, 6, 17, 17, 'rgba(255,255,255,.35)', 5); limb([[-1, 6], [1, 6]], INK, 4); }
});
const kCrowd = (n, cx, cy, s, gap, cols, hl = []) => { for (let i = 0; i < n; i++) kHead(cx + ((i % cols) - (cols - 1) / 2) * gap, cy + Math.floor(i / cols) * gap, s, kHairs[i % 6], hl.includes(i)); };
const kBar = (x, base, w, h, col) => { if (h > 2) box(x - w / 2, base - h, w, h, 14, col, 8); };
const kScale = (x, y, sel, f, t0, gap = 96) => { for (let i = 0; i < 10; i++) { const k = pop(f, t0 + i * 2, 8); if (k <= 0) continue; const on = sel === i + 1; at(x + (i - 4.5) * gap, y, k, () => { ell(0, 0, 40, 40, on ? '#ffe45e' : '#fff6e6', 8); words(String(i + 1), 0, 3, i === 9 ? 38 : 48, INK); }); } };
const kSay = (x, y, t, f, t0, col = '#fff6e6', size = 52, w = 300) => { if (f >= t0) kTag(x, y, pop(f, t0), t, col, size, w); };
const kTrophy = (x, y, s) => at(x, y, s, () => { ell(-62, -50, 30, 36, 'rgba(0,0,0,0)', 10); box(-50, -100, 100, 100, 26, '#ffd54a', 8); limb([[0, 0], [0, 50]], '#e0a92a', 16); box(-50, 50, 100, 26, 8, '#8a5a3a', 8); words('1', 0, -48, 70, INK); });
const kMedal = (x, y, s, t) => at(x, y, s, () => { limb([[-30, -90], [0, -20]], '#e8484c', 16); limb([[30, -90], [0, -20]], '#6fb0d8', 16); ell(0, 10, 54, 54, '#ffd54a', 8); words(t, 0, 14, 40, INK); });
const kStack = (x, y, s) => at(x, y, s, () => { box(-120, 10, 240, 50, 8, '#6fb0d8', 8); box(-105, -40, 220, 50, 8, '#e8484c', 8); box(-125, -90, 230, 50, 8, '#4c9a72', 8); });
const kDice = (x, y, s, rot, n = 5) => at(x, y, s, () => { box(-60, -60, 120, 120, 20, '#fff6e6', 8); const P5 = { 5: [[-30, -30], [30, -30], [0, 0], [-30, 30], [30, 30]], 2: [[-28, -28], [28, 28]] }[n]; for (const [a, b] of P5) ell(a, b, 10, 10, INK, 0); }, rot);
const kPaper = (x, y, s, t, mark, rot = 0) => at(x, y, s, () => { box(-110, -140, 220, 280, 10, '#fff6e6', 8); words(t, 0, -80, 36, INK); for (let i = 0; i < 4; i++) limb([[-80, -30 + i * 38], [80, -30 + i * 38]], '#c9d2da', 6); if (mark) big(mark, 70, 90, 1, 70, '#e8484c', -.2); }, rot);
const kMirror = (x, y, s, f, face) => at(x, y, s, () => { ell(0, 0, 210, 270, '#ffe9a8', 14); ell(0, 0, 175, 235, '#cfeaff', 8); poly([[-110, -120], [-60, -170], [-10, -170], [-90, -80]], 'rgba(255,255,255,.7)', 0); if (face) { ctx.globalAlpha = .9; kHead(0, 10, 2.1, kHairs[1]); ctx.globalAlpha = 1; } });
const kLock = (x, y, s) => at(x, y, s, () => { ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, -70, 70, Math.PI, 0); ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#c9d2da'; ctx.beginPath(); ctx.arc(0, -70, 70, Math.PI, 0); ctx.stroke(); box(-110, -70, 220, 190, 24, '#ffd54a', 10); ell(0, 10, 22, 22, INK, 0); limb([[0, 20], [0, 70]], INK, 14); });
const kKey = (x, y, s, rot = 0) => at(x, y, s, () => { ell(-90, 0, 52, 52, '#c9d2da', 9); ell(-90, 0, 18, 18, '#8a5a3a', 0); limb([[-40, 0], [130, 0]], '#c9d2da', 26); limb([[90, 0], [90, 50]], '#c9d2da', 22); limb([[125, 0], [125, 40]], '#c9d2da', 22); }, rot);
const kPan = (x, y, s) => at(x, y, s, () => { ell(0, 0, 130, 36, '#3b3b46', 9); limb([[120, -4], [260, -30]], '#8a5a3a', 22); for (let i = 0; i < 3; i++) ell(-50 + i * 50, -24 - (i % 2) * 6, 22, 16, '#f6b04a', 5); });
const kCar = (x, y, s) => at(x, y, s, () => { box(-120, -45, 240, 70, 22, '#e8484c', 8); box(-65, -95, 130, 60, 20, '#cfeaff', 8); ell(-65, 35, 30, 30, INK, 7); ell(65, 35, 30, 30, INK, 7); });
const kSeesaw = (x, y, s, rot) => at(x, y, s, () => { poly([[-60, 110], [0, 0], [60, 110]], '#8a5a3a', 8); at(0, 0, 1, () => { box(-280, -18, 560, 36, 12, '#c9d2da', 8); }, rot); });
const kBubble = (x, y, s, t, size = 64, w = 220) => at(x, y, s, () => { ell(0, 0, w / 2, 70, '#fff6e6', 8); ell(-30, 80, 14, 14, '#fff6e6', 6); words(t, 0, 6, size, INK); });
const kNote = (x, y, s, t, rot = -.06) => at(x, y, s, () => { box(-85, -85, 170, 170, 8, '#ffe45e', 8); words(t, 0, 6, 110, INK); }, rot);

film([
  // 1 hook: frame 0 already the punch
  kScn(0, 147, kStage, f => {
    sign(540, 250, 1, f < 76 ? ['TỰ TIN MÌNH GIỎI?'] : ['GẶP NGƯỜI GIỎI THẬT'], f < 76 ? 76 : 62);
    if (f < 76) { TI(540, 1250, 1.0, { expr: 'smug', arms: 'hips', f }); kMedal(800, 780, 1.6, '10'); big('10/10', 280, 520, 1, 150, '#ffe45e', -.08); }
    else { NA(760, 1250, 1.15, { expr: 'happy', arms: 'up', f }); kTrophy(820, 560, 1.4 * pop(f, 80)); TI(260, 1270, .7, { expr: 'shock', arms: 'flail', f }); big('?!', 300, 640, pop(f, 100), 200, '#e8484c', .08); }
  }),
  // 2 intro: famous but misunderstood
  kScn(147, 253, kBoard, f => {
    sign(540, 280, pop(f, 150), f < 207 ? ['MỘT HIỆU ỨNG', 'NỔI TIẾNG'] : ['NHƯNG HAY BỊ', 'HIỂU SAI'], 90);
    if (f < 207) { for (let i = 0; i < 5; i++) big('✨', 170 + i * 185, 900 + Math.sin(f * .1 + i) * 25, 1, 100, '#ffe45e'); }
    else { big('✖', 540, 800, pop(f, 210, 6), 360, '#e8484c', -.05); }
    TI(300, 1280, .8, { expr: f < 207 ? 'happy' : 'shock', arms: f < 207 ? 'point' : 'flail', f });
  }),
  // 3 name
  kScn(253, 314, kCoral, f => {
    sign(540, 330, pop(f, 256), ['HIỆU ỨNG'], 100); big('DUNNING-', 540, 680, pop(f, 262, 6), 150, '#fff0c9', -.03); big('KRUGER', 540, 860, pop(f, 270, 6), 190, '#ffe45e', -.03);
    kHead(300, 1180, 1.5, kHairs[0], 0, 1); kHead(780, 1180, 1.5, kHairs[3], 0, 1);
  }),
  // 4 1999 experiment
  kScn(314, 568, kGraph, f => {
    sign(540, 250, pop(f, 318), f < 360 ? ['NĂM 1999'] : f < 498 ? ['HAI NHÀ TÂM LÝ HỌC', 'CHO SINH VIÊN LÀM BÀI'] : ['BÀI KIỂM TRA'], f < 360 ? 120 : f < 498 ? 56 : 90);
    if (f < 360) { big('1999', 540, 780, pop(f, 320, 6), 300, '#e8484c', -.04); at(540, 1180, 1, () => kHead(0, 0, 1.6, kHairs[0], 0, 1)); }
    else { kHead(210, 600, 1.4 * pop(f, 362), kHairs[0], 0, 1); kHead(870, 600, 1.4 * pop(f, 370), kHairs[3], 0, 1); if (f >= 454) kCrowd(8, 540, 960, .8, 220, 4); if (f >= 498) { kPaper(300, 1240, pop(f, 500), 'NGỮ PHÁP', '', -.05); kPaper(780, 1240, pop(f, 520), 'LOGIC', '', .05); } }
  }),
  // 5 question: what rank
  kScn(568, 676, kMint, f => {
    sign(540, 250, pop(f, 572), ['BẠN NGHĨ MÌNH', 'XẾP THỨ MẤY?'], 84);
    kCrowd(12, 540, 800, .85, 190, 4, f >= 601 ? [5] : []); kHead(540, 1180, 1.2 * pop(f, 578), kHairs[1], 1); big('?', 540, 1020, pop(f, 604), 200, '#e8484c', .06);
  }),
  // 6 results chart: surprise
  kScn(676, 923, kGraph, f => {
    sign(540, 250, pop(f, 680), f < 735 ? ['KẾT QUẢ BẤT NGỜ'] : ['TỰ CHẤM VS ĐIỂM THẬT'], f < 735 ? 84 : 62);
    if (f >= 700) { kTag(300, 450, pop(f, 702), 'ĐIỂM THẬT', '#cfeaff', 50, 360); kTag(780, 450, pop(f, 706), 'TỰ CHẤM', '#ffd9a0', 50, 340); }
    const base = 1220; limb([[60, base], [1020, base]], INK, 10);
    kBar(220, base, 130, 123 * prog(f, 735, 770), '#6fb0d8'); kBar(380, base, 130, 336 * prog(f, 760, 800), '#f6b04a');
    kBar(700, base, 130, 493 * prog(f, 835, 870), '#6fb0d8'); kBar(860, base, 130, 420 * prog(f, 860, 895), '#f6b04a');
    if (f >= 740) kTag(300, 1300, pop(f, 742), 'NHÓM THẤP', '#fff6e6', 50, 340); if (f >= 840) kTag(780, 1300, pop(f, 842), 'NHÓM CAO', '#fff6e6', 50, 330);
    if (f >= 800) big('CAO HƠN!', 300, 760, pop(f, 802), 90, '#e8484c', -.06); if (f >= 900) big('THẤP HƠN', 780, 640, pop(f, 902, 8), 76, '#4c9a72', .04);
  }),
  // 7 why: need the skill to notice mistakes
  kScn(923, 1096, kNight, f => {
    sign(540, 250, pop(f, 927), f < 961 ? ['VÌ SAO LẠI VẬY?'] : f < 1030 ? ['MUỐN NHẬN RA', 'MÌNH LÀM SAI'] : ['ĐÔI KHI CẦN CHÍNH', 'KỸ NĂNG ĐÓ'], f < 961 ? 84 : 76);
    if (f < 961) big('?', 540, 800, pop(f, 935), 480, '#ffe45e', Math.sin(f * .2) * .06);
    else { kLock(400, 800, 1.6 * pop(f, 964)); if (f >= 1030) { kKey(780, 800 + Math.sin(f * .15) * 20, 1.2 * pop(f, 1032), -.2); kTag(540, 1140, pop(f, 1050), 'CHÍNH KỸ NĂNG ĐÓ', '#ffe45e', 54, 640); } else { kHead(780, 800, 1.5, kHairs[1]); kPaper(780, 1040, pop(f, 986), 'BÀI', '✖', .06); } }
  }),
  // 8 try with me
  kScn(1096, 1271, kMint, f => {
    sign(540, 250, pop(f, 1100), f < 1139 ? ['THỬ CÙNG MÌNH'] : f < 1214 ? ['NẤU ĂN HAY LÁI XE'] : ['TỰ CHẤM TỪ 1 ĐẾN 10'], f < 1139 ? 96 : f < 1214 ? 76 : 62);
    if (f >= 1139 && f < 1214) { kPan(380, 640, 1.2 * pop(f, 1141)); if (f >= 1166) kCar(780, 900, 1.2 * pop(f, 1168)); }
    TI(300, 1290, .8, { expr: 'happy', arms: f < 1214 ? 'think' : 'point', f });
    if (f >= 1214) kScale(540, 760, 0, f, 1216);
  }),
  // 9 silence: 4 s count (1313-1433)
  kScn(1271, 1443, kNight, f => {
    sign(540, 250, pop(f, 1275), f < 1313 ? ['MÌNH IM LẶNG'] : ['IM LẶNG 4 GIÂY'], f < 1313 ? 100 : 84);
    const d = 4 - Math.floor((f - 1313) / 30);
    kRing(f, 1313, 1433, 540, 620, 220);
    if (f < 1313) big('...', 540, 620, 1, 200, '#fff0c9');
    else if (f < 1433) big(String(d), 540, 632, pop(f, 1313 + (4 - d) * 30, 6), 330, '#fff0c9', .02);
    else big('✔', 540, 632, pop(f, 1433, 6), 280, '#9fe8b0');
    TI(540, 1330, .6, { expr: 'flat', arms: 'think', f });
  }, 1.0, 1.03),
  // 10 done + remember the number
  kScn(1443, 1578, kCoral, f => {
    sign(540, 250, pop(f, 1447), f < 1477 ? ['XONG RỒI!'] : f < 1510 ? ['BẠN CHẤM', 'BAO NHIÊU?'] : ['NHỚ CON SỐ ĐÓ'], f < 1477 ? 110 : f < 1510 ? 90 : 84);
    kScale(540, 640, 0, f, 1480);
    if (f >= 1510) { kNote(540, 960, pop(f, 1512) * 1.3, '?'); kHead(540, 1190, 1.1 * pop(f, 1530), kHairs[0]); kArrow(540, 1120, 540, 1070, '#fff0c9', 14); }
    else TI(540, 1300, .75, { expr: 'happy', arms: 'wave', f });
  }),
  // 11 misunderstood myth
  kScn(1578, 1724, kBoard, f => {
    sign(540, 250, pop(f, 1582), f < 1641 ? ['ĐIỀU HAY BỊ', 'HIỂU SAI'] : ['NHIỀU NGƯỜI BẢO'], f < 1641 ? 90 : 84);
    if (f >= 1641) { kTag(540, 520, pop(f, 1645), 'NGƯỜI KÉM LUÔN', '#fff6e6', 56, 760); kTag(540, 650, pop(f, 1662), 'TỰ TIN HƠN NGƯỜI GIỎI', '#fff6e6', 52, 880); }
    else big('?', 540, 800, pop(f, 1590), 420, '#ffe45e', Math.sin(f * .2) * .06);
    NA(300, 1290, .8, { expr: 'smug', arms: 'hips', f });
  }),
  // 12 not true
  kScn(1724, 1823, kCoral, f => {
    sign(540, 250, pop(f, 1728), f < 1777 ? ['CÂU ĐÓ', 'KHÔNG ĐÚNG'] : ['NGHIÊN CỨU', 'KHÔNG NÓI VẬY'], 100);
    big('✖', 540, 800, pop(f, 1736, 6), 420, '#e8484c', -.05); if (f >= 1777) kTag(540, 1150, pop(f, 1779), 'ĐỌC KỸ LẠI NHÉ', '#fff6e6', 56, 640);
  }),
  // 13 what it actually shows
  kScn(1823, 1922, kGraph, f => {
    sign(540, 250, pop(f, 1827), ['CHỈ NÓI NHÓM ĐIỂM THẤP', 'TỰ CHẤM CAO HƠN ĐIỂM THẬT'], 52);
    const base = 1180; limb([[160, base], [920, base]], INK, 10);
    kBar(340, base, 150, 140, '#6fb0d8'); kBar(740, base, 150, 360 * prog(f, 1850, 1885), '#f6b04a');
    kTag(320, 1260, 1, 'ĐIỂM THẬT', '#cfeaff', 50, 340); kTag(760, 1260, 1, 'TỰ CHẤM', '#ffd9a0', 50, 320);
    if (f >= 1880) big('LỆCH', 540, 520, pop(f, 1882), 140, '#e8484c', -.04);
  }),
  // 14 don't label
  kScn(1922, 2040, kMint, f => {
    sign(540, 250, pop(f, 1926), f < 1983 ? ['ĐỪNG DÁN NHÃN', 'AI CẢ'] : ['AI CŨNG CÓ LÚC', 'TỰ ĐÁNH GIÁ LỆCH'], f < 1983 ? 96 : 72);
    kCrowd(9, 540, 760, 1.0, 250, 3, f >= 1983 ? [0, 4, 8] : []);
    if (f < 1983) { box(380, 1180, 320, 110, 14, '#fff6e6', 8); big('✖', 540, 1235, pop(f, 1940), 150, '#e8484c'); }
    else for (const i of [0, 4, 8]) big('?', 540 + ((i % 3) - 1) * 250, 600 + Math.floor(i / 3) * 250, pop(f, 1985 + i * 4), 100, '#e8484c', .1);
  }),
  // 15 still debated
  kScn(2040, 2242, kStage, f => {
    sign(540, 250, pop(f, 2044), f < 2120 ? ['CHƯA HẾT!', 'CÒN TRANH CÃI'] : ['MỘT SỐ NHÀ NGHIÊN CỨU', 'NGHI NGỜ'], f < 2120 ? 96 : 60);
    kSeesaw(540, 900, 1.5, Math.sin(f * .06) * .12);
    kHead(280, 560, 1.4, kHairs[0], 0, 1); kHead(800, 560, 1.4, kHairs[3], 0, 1); kBubble(280, 760 - 20, pop(f, 2060), '?', 80, 130); kBubble(800, 740, pop(f, 2072), '!', 80, 130);
    if (f >= 2120) kTag(540, 1200, pop(f, 2124), 'CÁCH TÍNH SỐ LIỆU?', '#ffe45e', 54, 700);
  }),
  // 16 regression to the mean
  kScn(2242, 2419, kGraph, f => {
    sign(540, 250, pop(f, 2246), f < 2290 ? ['HỒI QUY VỀ', 'TRUNG BÌNH'] : f < 2339 ? ['ĐO ĐIỂM LUÔN', 'CÓ MAY RỦI'] : ['ĐIỂM THẤP DỄ', 'CHẤM CAO HƠN'], f < 2290 ? 92 : 76);
    if (f >= 2290) { kDice(260, 700 + Math.abs(Math.sin(f * .15)) * -40, 1.4 * pop(f, 2292), f * .05, 5); kDice(540, 720, 1.2 * pop(f, 2306), -f * .04, 2); }
    const base = 1200; kBar(800, base, 160, 160, '#6fb0d8'); if (f >= 2339) { kBar(800, base - 160, 160, 120 * prog(f, 2342, 2372), '#c9a8ff'); big('+ MAY', 800, 880, pop(f, 2360), 70, '#e8484c', -.04); }
    kTag(800, 1290, 1, 'ĐIỂM THẬT', '#cfeaff', 50, 340);
    if (f < 2290) { big('~', 300, 900, 1, 300, '#e8484c'); }
  }),
  // 17 say it plainly
  kScn(2419, 2517, kCoral, f => {
    sign(540, 250, pop(f, 2423), f < 2452 ? ['MÌNH NÓI THẲNG'] : ['MỨC ĐỘ CỦA NÓ', 'CÒN TRANH CÃI'], f < 2452 ? 100 : 84);
    big('?', 540, 800, pop(f, 2430), 460, '#ffe45e', Math.sin(f * .2) * .06); if (f >= 2452) kTag(540, 1180, pop(f, 2456), 'CHƯA CHỐT ĐƯỢC', '#fff6e6', 58, 640);
  }),
  // 18 what to do
  kScn(2517, 2709, kSky, f => {
    sign(540, 250, pop(f, 2521), f < 2552 ? ['VẬY LÀM SAO?'] : f < 2666 ? ['CÁCH 1: HỎI', 'NGƯỜI KHÁC'] : ['CÁCH 2:', 'HỌC THÊM'], f < 2552 ? 100 : 90);
    if (f < 2552) big('?', 540, 820, pop(f, 2528), 420, '#fff', Math.sin(f * .2) * .06);
    else if (f < 2666) { TI(300, 1290, .8, { expr: 'happy', arms: 'point', f }); NA(780, 1290, .8, { expr: 'happy', arms: 'hips', f }); kBubble(790, 760, pop(f, 2596), 'THẬT LÒNG', 40, 380); big('👂', 300, 720, pop(f, 2631), 170, '#fff'); }
    else { kStack(540, 760, 1.8 * pop(f, 2668)); TI(540, 1300, .8, { expr: 'happy', arms: 'up', f }); big('✨', 300, 640, pop(f, 2680), 110, '#ffe45e'); big('💡', 800, 600, pop(f, 2684), 120, '#ffe45e'); }
  }),
  // 19 back to the number: ask a friend
  kScn(2709, 2867, kMint, f => {
    sign(540, 250, pop(f, 2713), f < 2772 ? ['QUAY LẠI CON SỐ', 'BẠN ĐÃ CHẤM'] : ['HỎI MỘT NGƯỜI', 'BẠN TIN TƯỞNG'], 78);
    kNote(300, 640, pop(f, 2716) * 1.3, '?'); TI(300, 1290, .8, { expr: 'flat', arms: 'think', f });
    if (f >= 2772) { NA(780, 1290, .8, { expr: 'happy', arms: 'hips', f }); kBubble(780, 780, pop(f, 2822), 'MẤY ĐIỂM?', 52, 330); kNote(780, 1000 - 80, pop(f, 2840) * 1.2, '?', .05); }
  }),
  // 20 ending: do not only ask yourself
  kScn(2867, 3022, kStage, f => {
    sign(540, 250, pop(f, 2871), f < 2942 ? ['ĐỪNG SỢ', 'CHÊNH LỆCH'] : ['ĐỪNG CHỈ HỎI', 'CHÍNH MÌNH'], f < 2942 ? 100 : 96);
    if (f < 2942) { kNote(310, 760, pop(f, 2874) * 1.4, '7', -.06); kNote(770, 760, pop(f, 2884) * 1.4, '5', .06); big('≠', 540, 780, pop(f, 2890, 6), 160, '#fff0c9'); if (f >= 2900) kTag(540, 1100, pop(f, 2902), 'LÀ THÔNG TIN', '#ffe45e', 62, 640); }
    else { kMirror(300, 800, 1.1, f, f < 2978); if (f >= 2978) { kHead(780, 800, 2.2 * pop(f, 2980), kHairs[2]); big('✨', 560, 560, pop(f, 2990), 120, '#ffe45e'); } else kTag(780, 800, 1, 'MỘT GÓC NHÌN', '#fff6e6', 52, 420); TI(540, 1330, .6, { expr: 'happy', arms: 'point', f }); }
  }, 1.0, 1.08),
], [147, 568, 923, 1271, 1578, 2040, 2517, 2867]);
