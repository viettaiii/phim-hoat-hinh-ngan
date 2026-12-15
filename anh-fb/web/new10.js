// Visual-first 2-panel memes 29..31 (almost no text), 1080x1080. renderFrame(n): 0 sleep early vs 2am, 1 long message vs tiny reply, 2 fridge twice.
function pane(y, bg) { box(20, y, 1040, 505, 28, bg, 9); }
function clock(x, y, h, m) { ell(x, y, 66, 66, '#fff6e6', 8); limb([[x, y], [x + h[0], y + h[1]]], '#2f2430', 9); limb([[x, y], [x + m[0], y + m[1]]], '#2f2430', 7); ell(x, y, 7, 7, '#2f2430', 0); }
function win(x, y, moonDy, stars) { box(x, y, 260, 250, 20, '#161b4d', 8); ell(x + 80, y + 70 + moonDy, 38, 38, '#fff0b0', 0); for (let i = 0; i < stars; i++) ell(x + 30 + (i * 53) % 210, y + 30 + (i * 71) % 180, 5, 5, '#fff6e6', 0); }
function bed(x, y, tiExpr) { box(x - 40, y - 40, 400, 130, 20, '#a8704a', 8); TI(x + 120, y + 60, .52, { expr: tiExpr, arms: 'hang', f: 3 }); box(x - 20, y + 10, 360, 90, 26, '#6fa8dc', 8); }
function chip(x, y, w, t, bg) { box(x, y, w, 62, 22, bg || '#fff6e6', 7); words(t, x + w / 2, y + 40, 32, INK); }
function spark(x, y, r, c) { limb([[x, y - r], [x, y + r]], c, 8); limb([[x - r, y], [x + r, y]], c, 8); }
const P10 = [
  () => { ctx.fillStyle = '#16193a'; ctx.fillRect(0, 0, 1080, 1080);
    pane(20, '#34407a'); chip(44, 40, 360, 'TỐI NAY NGỦ SỚM!'); win(700, 60, 0, 4); clock(520, 130, [-30, -38], [0, -52]); bed(120, 380, 'happy');
    pane(555, '#0b0d22'); chip(44, 575, 380, 'THÊM 1 VIDEO NỮA...'); win(700, 595, -30, 9); clock(520, 665, [30, -18], [34, -40]); ctx.globalAlpha = .55; ell(300, 930, 210, 125, '#fff0a0', 0); ctx.globalAlpha = 1;
    bed(120, 915, 'shock'); box(265, 870, 80, 125, 14, '#cfeaff', 7); },
  () => { ctx.fillStyle = '#12303a'; ctx.fillRect(0, 0, 1080, 1080);
    pane(20, '#2e9a9a'); chip(44, 40, 380, 'SOẠN KỸ 5 PHÚT'); TI(250, 495, .55, { expr: 'strain', arms: 'think', f: 3 }); box(480, 60, 540, 350, 34, '#fff6e6', 8);
    [120, 175, 230, 285].forEach((y, i) => limb([[520, y], [520 + [440, 470, 380, 250][i], y]], '#b9bfcf', 18)); ell(335, 290, 7, 12, '#6fc3ff', 0); ell(165, 300, 7, 12, '#6fc3ff', 0); ell(340, 345, 6, 10, '#6fc3ff', 0);
    limb([[520, 80], [1000, 400]], '#e8484c', 16); limb([[1000, 80], [520, 400]], '#e8484c', 16);
    pane(555, '#e8484c'); chip(44, 575, 380, 'GỬI ĐI'); TI(250, 1030, .55, { expr: 'happy', arms: 'hips', f: 3 }); box(470, 700, 130, 90, 28, '#fff6e6', 8); words('ok', 535, 745, 44, INK); limb([[630, 745], [700, 745]], '#fff6e6', 14); limb([[675, 715], [715, 745], [675, 775]], '#fff6e6', 12);
    NA(790, 1030, .5, { expr: 'flat', arms: 'cross', f: 3 }); },
  () => { ctx.fillStyle = '#251a3d'; ctx.fillRect(0, 0, 1080, 1080);
    pane(20, '#3f6fa8'); TI(250, 495, .55, { expr: 'smug', arms: 'think', f: 3 }); fridge(560, 50, true); chip(44, 40, 420, 'TỦ LẠNH: CÓ GÌ ĂN?'); ell(410, 200, 46, 46, '#fff6e6', 7); words('?', 410, 216, 64, INK); ell(345, 245, 9, 9, '#fff6e6', 5);
    pane(555, '#7d6bb0'); TI(250, 1030, .55, { expr: 'wink', arms: 'hips', f: 3 }); fridge(560, 585, true); chip(44, 575, 460, '5 PHÚT SAU: BIẾT ĐÂU...'); ell(410, 730, 46, 46, '#fff6e6', 7); spark(410, 730, 22, '#ffd24a'); ell(345, 775, 9, 9, '#fff6e6', 5); },
];
function fridge(x, y, open) { box(x, y, 260, 440, 26, '#cfeaff', 8); box(x + 25, y + 30, 210, 380, 14, '#fff6e6', 6); ctx.globalAlpha = .5; ell(x + 130, y + 220, 110, 180, '#ffe45e', 0); ctx.globalAlpha = 1;
  limb([[x + 25, y + 150], [x + 235, y + 150]], '#b9bfcf', 10); limb([[x + 25, y + 270], [x + 235, y + 270]], '#b9bfcf', 10); box(x - 40, y + 20, 36, 400, 10, '#8fb4e0', 6); }
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P10[Math.round(n)](); };
