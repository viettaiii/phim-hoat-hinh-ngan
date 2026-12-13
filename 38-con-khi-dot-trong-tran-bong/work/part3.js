const gCourt = (a, fn) => [a, f => { gGym(f); fn(f); }];
film([
  // 0 hook
  [0, f => { sunburst(f, CP[0], CP[1]); sign(540, 330, 1, ['BẠN CHẮC MÌNH', 'THẤY HẾT?'], 104);
    for (const d of [-1, 1]) { ell(540 + d * 190, 840, 160, 180, '#fff', 9); ell(540 + d * 190 + Math.sin(f * .06) * 60, 850, 70, 80, INK, 0); ell(540 + d * 190 + Math.sin(f * .06) * 60 + 22, 822, 22, 22, '#fff', 0); }
    gGorilla(850, 1330, .62, { sil: true }); gBallDraw(250, 1250, 0); gBallDraw(330, 1290, 1); }],
  sc(95, 135, CO, f => { gTop(f, 97, ['THỬ MỘT', 'VIỆC NHÉ'], 100); TI(540, 1180, 1.0, { expr: 'happy', arms: 'point', f }); }),
  gCourt(135, f => { gGame(f - 560); gTop(f, 137, f < 160 ? ['CÓ SÁU NGƯỜI'] : ['CHIA LÀM HAI ĐỘI'], f < 160 ? 90 : 68);
    for (let i = 0; i < 6; i++) if (f >= 138 + i * 3) { const [x, y] = gPos(i, f - 560); big(String(i + 1), x, y - 290, pop(f, 138 + i * 3, 6), 70, '#fff0c9'); }
    if (f >= 188) tag(290, 470, pop(f, 188), 'ÁO TRẮNG', '#fff6e6', 56, 380); if (f >= 205) tag(790, 470, pop(f, 205), 'ÁO ĐEN', '#c9bcd8', 56, 380); }),
  gCourt(241, f => { gGame(f - 560); gTop(f, 243, f < 295 ? ['HAI ĐỘI CHUYỀN BÓNG'] : ['VIỆC CỦA BẠN', 'RẤT ĐƠN GIẢN'], f < 295 ? 60 : 70); }),
  gCourt(347, f => { gGame(f - 560, { hl: f >= 380 ? [0] : [] }); gTop(f, 349, f < 380 ? ['HÃY ĐẾM THẦM'] : ['ĐẾM SỐ LẦN CHUYỀN', 'CỦA ÁO TRẮNG'], f < 380 ? 80 : 60); if (f >= 400) big('1 2 3...', 540, 470, pop(f, 400), 100, '#fff0c9', -.02); }),
  gCourt(428, f => { gGame(f - 560, { hl: [0] }); gTop(f, 430, ['CHỈ ĐẾM', 'ÁO TRẮNG'], 76);
    if (f >= 440) for (let i = 0; i < 3; i++) { const [x, y] = gPos(i, f - 560); big('✔', x, y - 290, pop(f, 440 + i * 4), 90, '#9fe8b0'); }
    if (f >= 459) for (let i = 3; i < 6; i++) { const [x, y] = gPos(i, f - 560); big('✖', x, y - 290, pop(f, 462 + i * 3), 90, '#e8484c'); } }),
  gCourt(507, f => { gGame(f - 560, { hl: [0] }); gTop(f, 509, f < 538 ? ['SẴN SÀNG CHƯA?'] : ['BẮT ĐẦU!'], f < 538 ? 84 : 120); }),
  // 549-1308: counting window, no subtitles (25 s of silence)
  gCourt(549, f => { gGame(f - 560); gTop(f, 551, ['ĐẾM LẦN CHUYỀN BÓNG', 'CỦA ĐỘI ÁO TRẮNG'], 56);
    if (f < 600) big('BẮT ĐẦU!', 540, 470, pop(f, 551, 8), 110, '#ffe45e', -.03);
    const p = prog(f, 558, 1308); box(140, 1348, 800, 46, 23, '#fff6e6', 8); if (p > .02) box(146, 1354, 788 * p, 34, 17, p > .85 ? '#e8484c' : '#6fd08c', 0); }),
  gCourt(1308, f => { gGame(748); gTop(f, 1308, ['ĐẾM XONG!'], 100); big('DỪNG LẠI!', 540, 520, pop(f, 1316, 6), 150, '#e8484c', -.04); }),
  sc(1346, 1398, CP, f => { gTop(f, 1349, ['BẠN ĐẾM ĐƯỢC', 'BAO NHIÊU LẦN?'], 84); gQ(f, 1356, 540, 600, 260); TI(540, 1300, .8, { expr: 'strain', arms: 'hold', f }); }),
  sc(1398, 1447, CG, f => { gTop(f, 1400, ['ĐÁP ÁN LÀ'], 90); big('12', 540, 700, pop(f, 1404, 8), 400, '#ffe45e', -.03); big('LẦN', 540, 980, pop(f, 1412), 110, '#fff0c9');
    gCnt(f, 1408, 12, 2, i => ell(190 + (i % 6) * 140, 1130 + Math.floor(i / 6) * 110, 40, 40, '#f6803c', 7)); if (f >= 1436) big('✔', 540, 1320, pop(f, 1436), 120, '#fff0c9'); }),
  sc(1447, 1520, CR, f => { gTop(f, 1450, ['NHƯNG CÒN MỘT', 'CÂU HỎI KHÁC'], 84); gQ(f, 1460, 540, 860, 420); }),
  sc(1520, 1580, CB, f => { gTop(f, 1523, ['BẠN CÓ THẤY', 'CON KHỈ ĐỘT?'], 92); gGorilla(540, 1280, .95 * pop(f, 1530), { sil: true }); gQ(f, 1540, 820, 740, 220); }),
  sc(1580, 1692, CO, f => { gTop(f, 1582, f < 1625 ? ['ĐÚNG VẬY!'] : ['CÓ KHỈ ĐỘT', 'ĐI NGANG QUA'], f < 1625 ? 110 : 90); gGorilla(540, 1290, .95 * pop(f, 1584), { wave: f }); for (let i = 0; i < 5; i++) big('✨', 170 + i * 185, 560 + Math.sin(f * .1 + i) * 20, 1, 70, '#ffe45e'); }),
  [1692, f => { sunburst(f, CG[0], CG[1]); gTop(f, 1694, f < 1731 ? ['BƯỚC VÀO GIỮA KHUNG'] : f < 1756 ? ['VỖ NGỰC'] : ['ĐI RA'], f < 1731 ? 60 : 100);
    box(70, 480, 940, 820, 20, 'rgba(255,255,255,.22)', 10); for (const [x, y, a, b] of [[70, 480, 1, 1], [1010, 480, -1, 1], [70, 1300, 1, -1], [1010, 1300, -1, -1]]) limb([[x, y + b * 80], [x, y], [x + a * 80, y]], '#fff0c9', 12);
    let gx, o;
    if (f < 1731) { gx = lerp(1180, 540, easeOut(prog(f, 1694, 1731))); o = { walk: f * .35 }; } else if (f < 1756) { gx = 540; o = { beat: f - 1731 }; } else { gx = lerp(540, -200, prog(f, 1756, 1794)); o = { walk: f * .35 }; }
    gGorilla(gx, 1180, 1.0, o); }],
  [1794, f => { const t = 280 + (f - 1794) * 2.4; gGym(f); gGame(t); gTop(f, 1796, f < 1860 ? ['TUA LẠI NHANH'] : ['BẠN KHÔNG', 'ĐƠN ĐỘC'], f < 1860 ? 84 : 84); gRewind(150, 470, 1, f);
    const g = gGorPos(t); if (g) { const k = .5 + .5 * Math.sin(f * .4); ctx.save(); ctx.globalAlpha = .55; ell(g.x, g.y - 140, 190 + k * 14, 220 + k * 14, '#ffe45e', 0); ctx.restore(); gGorilla(g.x, g.y, .95, g.o); if (g.x > 100 && g.x < 980) tag(g.x, 470, 1, 'KHỈ ĐỘT!', '#ffe45e', 60, 360); } }],
  sc(1937, 2101, CP, f => { gTop(f, 1940, f < 1982 ? ['THÍ NGHIỆM', 'NỔI TIẾNG'] : f < 2042 ? ['HAI NHÀ', 'TÂM LÝ HỌC'] : ['NĂM 1999'], f < 2042 ? 90 : 120);
    if (f < 1982) big('💡', 540, 880, pop(f, 1944), 300); else { gFace(300, 760, 1.6 * pop(f, 1984), { glasses: 1, hair: '#7a4a2a' }); gFace(780, 760, 1.6 * pop(f, 1990), { glasses: 1, hair: '#a8997a' }); if (f >= 1996) tag(300, 980, pop(f, 1996), 'SIMONS', '#fff6e6', 52, 340); if (f >= 2010) tag(780, 980, pop(f, 2010), 'CHABRIS', '#fff6e6', 52, 360); }
    if (f >= 2042) big('1999', 540, 1210, pop(f, 2044, 8), 250, '#e8484c', -.04); }),
  sc(2101, 2210, CG, f => { gTop(f, 2104, f < 2159 ? ['THÍ NGHIỆM GỐC'] : ['MỘT NỬA KHÔNG THẤY'], f < 2159 ? 84 : 66);
    const hs = []; for (let i = 0; i < 10; i++) hs.push([170 + (i % 5) * 185, 700 + Math.floor(i / 5) * 230]);
    hs.forEach(([x, y], i) => { if (f >= 2104 + i * 2) head(x, y, 1.0 * pop(f, 2104 + i * 2), HAIR[i % 6], f >= 2131 && i < 5 && f < 2159); if (f >= 2159 && i < 5) big('✖', x, y - 100, pop(f, 2159 + i * 3), 80, '#e8484c'); });
    if (f >= 2131) big('≈ 1/2', 540, 1220, pop(f, 2133), 190, '#ffe45e', -.03); }),
  sc(2210, 2294, CB, f => { gTop(f, 2212, f < 2238 ? ['HỌ KHÔNG BỊ MÙ'] : ['MẮT NHÌN THẲNG', 'VÀO NÓ'], f < 2238 ? 76 : 76); gFace(260, 880, 1.7, { lx: 1 }); gGorilla(820, 1180, .6); if (f >= 2238) arrowTo(430, 880, 650, 1000, '#ffe45e', 14); }),
  sc(2294, 2382, CO, f => { gTop(f, 2296, ['CHÚ Ý DỒN HẾT', 'VÀO VIỆC ĐẾM'], 70); gFace(540, 940, 1.9, { lx: 0, ly: -.6, brow: 6 }); gCloud(540, 590, 250, 100); big(String(Math.floor((f - 2294) / 7) % 12 + 1), 540, 592, 1, 110, '#e8484c'); gGorilla(870, 1230, .45, { alpha: .3 }); }),
  sc(2382, 2454, CR, f => { gTop(f, 2384, ['MÙ DO', 'KHÔNG CHÚ Ý'], 104); gFace(540, 960, 2.2, { lx: -.8, mouth: 'o' }); gGorilla(880, 1240, .5, { alpha: .35 }); gQ(f, 2400, 880, 760, 200); }),
  sc(2454, 2633, CO, f => { gTop(f, 2456, f < 2528 ? ['NÃO KHÔNG XỬ LÝ', 'HẾT CÙNG LÚC'] : f < 2572 ? ['NÓ CHỌN', 'MỘT THỨ'] : ['GẠT PHẦN CÒN', 'LẠI RA NGOÀI'], f < 2528 ? 66 : 84); gBrain(790, 830, 1.0);
    for (let i = 0; i < 6; i++) { const y = 600 + i * 120, ch = i === 2; ctx.globalAlpha = ch ? 1 : (f >= 2572 ? Math.max(.1, 1 - prog(f, 2572, 2620)) : .85); limb([[70, y], [170, y - 24], [270, y + 24], [370, y]], ch && f >= 2528 ? '#ffe45e' : '#fff0c9', ch && f >= 2528 ? 24 : 10); ctx.globalAlpha = 1; }
    if (f >= 2528) big('CHÚ Ý', 250, 1200, pop(f, 2530), 90, '#ffe45e', -.03); }),
  sc(2633, 2676, CR, f => { gTop(f, 2635, ['MỘT ĐIỀU CẦN', 'NÓI THẬT'], 100); TI(540, 1200, .9, { expr: 'flat', arms: 'hips', f }); }),
  sc(2676, 2867, CP, f => { gTop(f, 2678, f < 2739 ? ['CON SỐ MỘT NỬA', 'CỦA BẢN GỐC'] : ['LÀM LẠI THÌ', 'KẾT QUẢ KHÁC NHAU'], f < 2739 ? 80 : 66);
    if (f < 2739) big('≈ 1/2', 540, 800, pop(f, 2680, 8), 300, '#ffe45e', -.03);
    else { const hh = [260, 420, 330]; for (let i = 0; i < 3; i++) if (f >= 2742 + i * 8) { const h = hh[i] * easeOut(prog(f, 2742 + i * 8, 2770 + i * 8)); box(210 + i * 260, 1120 - h, 160, h, 14, ['#6fb0d8', '#f6b04a', '#9fe8b0'][i], 8); }
      if (f >= 2800) big('TÙY CÁCH ĐO', 540, 1240, pop(f, 2802), 80, '#fff0c9', -.02); } }),
  sc(2867, 2935, CG, f => { gTop(f, 2869, ['CÓ THẬT TRONG', 'ĐỜI SỐNG'], 88); big('✔', 540, 880, pop(f, 2880), 360, '#fff0c9'); }),
  sc(2935, 3019, CB, f => { gTop(f, 2937, ['LÁI XE VÀ', 'NHÌN ĐIỆN THOẠI'], 76); gFace(540, 830, 2.1, { ly: 1, lx: .3 }); phone(540, 1190, .55, [], 0); if (f >= 2982) tag(540, 1010 + 80, pop(f, 2982), 'MẮT VẪN MỞ', '#fff6e6', 56, 440); }),
  sc(3019, 3103, CR, f => { gTop(f, 3021, ['KHÔNG THẤY NGƯỜI', 'BĂNG QUA ĐƯỜNG'], 62); box(-100, 1000, 1300, 260, 0, '#5c5568', 0); for (let i = 0; i < 6; i++) box(40 + i * 190, 1100, 110, 16, 4, '#fff6e6', 0);
    for (let i = 0; i < 4; i++) box(640 + i * 90, 1010, 50, 240, 4, '#fff6e6', 0); gCar(250, 1080, 1.5); big('!', 250, 700, pop(f, 3040), 240, '#ffe45e'); NA(810, 1230, .6, { expr: 'happy', arms: 'wave', f }); }),
  sc(3103, 3189, CO, f => { gTop(f, 3105, ['TÌM CHÌA KHÓA', 'NẰM NGAY TRƯỚC MẶT'], 56); gFace(320, 900, 1.8, { lx: -.8, ly: .4 + Math.sin(f * .12) * .3 }); gKey(740, 1000, 1.6); gQ(f, 3115, 320, 590, 140); }),
  sc(3189, 3278, CG, f => { gTop(f, 3191, ['ĐỪNG VỘI TRÁCH'], 84); TI(300, 1240, .85, { expr: 'happy', arms: 'wave', f }); NA(780, 1240, .85, { expr: 'flat', arms: 'hang', f }); }),
  sc(3278, 3351, CB, f => { gTop(f, 3280, ['HỌ ĐANG DỒN CHÚ Ý', 'VÀO THỨ KHÁC'], 64); NA(540, 1300, .8, { expr: 'strain', arms: 'hold', f }); gCloud(540, 560, 260, 100); gBallDraw(540, 562, 0); for (let i = 0; i < 3; i++) big('🎵', 220 + i * 320, 800 + (i % 2) * 40, 1, 70, '#ffe45e'); }),
  sc(3351, 3449, CP, f => { gTop(f, 3353, ['HÔM NAY BẠN ĐÃ', 'BỎ LỠ ĐIỀU GÌ?'], 74); gFace(540, 780, 2.0, { lx: .5, brow: 4 }); gGorilla(830, 1310, .5 * pop(f, 3380), {}); TI(250, 1290, .75, { expr: 'wink', arms: 'point', f }); big('?', 540, 1150, pop(f, 3370), 160, '#ffe45e', Math.sin(f * .2) * .06); }),
], [549, 1316, 1794]);
