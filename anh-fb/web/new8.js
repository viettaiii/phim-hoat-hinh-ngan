// Facebook post images 27..28, 1080x1080. renderFrame(n): 0 Dong chi (shortest day vs coldest day), 1 super moon vs illusion.
const P8 = [
  () => { sunburst(0, '#2a2f5a', '#3a4078'); big('22/12: NGÀY NGẮN NHẤT', 540, 110, 1, 74, '#fff0c9', -.02); big('= NGÀY LẠNH NHẤT?', 540, 225, 1, 84, '#ffe45e');
    box(90, 320, 380, 370, 36, '#fff6e6', 9); ell(280, 450, 58, 58, '#ffd24a', 8);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; limb([[280 + Math.cos(a) * 84, 450 + Math.sin(a) * 84], [280 + Math.cos(a) * 108, 450 + Math.sin(a) * 108]], '#ffd24a', 12); }
    words('ÁNH SÁNG', 280, 600, 42, INK); words('ÍT NHẤT', 280, 650, 42, INK);
    box(610, 320, 380, 370, 36, '#fff6e6', 9); box(770, 355, 60, 220, 30, '#cfeaff', 8); box(785, 460, 30, 115, 14, '#4aa3e8', 0); ell(800, 590, 42, 42, '#e8484c', 8);
    words('RÉT NHẤT?', 800, 660, 44, INK);
    words('=?', 540, 500, 90, '#ffe45e');
    TI(220, 1050, .5, { expr: 'shock', arms: 'think', f: 3 }); NA(600, 1050, .5, { expr: 'smug', arms: 'hips', f: 3 }); },
  () => { sunburst(0, '#3b2a6b', '#50388a'); big('TRĂNG SÁT CHÂN TRỜI', 540, 110, 1, 76, '#fff0c9', -.02); big('TO ĐÙNG THẬT KHÔNG?', 540, 225, 1, 80, '#ffe45e');
    ell(300, 560, 150, 150, '#fff0b0', 9); ell(255, 520, 28, 28, '#e8d48a', 0); ell(340, 590, 36, 36, '#e8d48a', 0); ell(310, 480, 18, 18, '#e8d48a', 0);
    words('≈', 540, 590, 110, '#ffe45e'); box(660, 480, 130, 160, 50, '#ffd9b8', 9); box(685, 500, 80, 70, 24, '#fff0e0', 6);
    words('TRĂNG', 300, 760, 44, '#fff6e6'); words('ĐẦU NGÓN ÚT', 725, 730, 40, '#fff6e6'); words('(TAY DUỖI THẲNG)', 725, 775, 32, '#fff6e6');
    box(60, 880, 800, 110, 30, '#ffd24a', 9); words('THỬ CHE TRĂNG BẰNG NGÓN TAY', 460, 945, 42, INK);
 },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P8[Math.round(n)](); };
