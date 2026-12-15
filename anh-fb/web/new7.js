// Facebook post images 22..26, 1080x1080. renderFrame(n): 0 fake relative call, 1 free Tet ticket, 2 coin flip, 3 lost signal, 4 doorway.
const P7 = [
  () => { sunburst(0, '#e8484c', '#f06a6e'); big('CON ĐÂY,', 540, 120, 1, 100, '#fff0c9', -.02); big('CHUYỂN GẤP CHO CON!', 540, 240, 1, 74, '#ffe45e');
    box(390, 330, 300, 540, 44, '#2f2430', 9); box(412, 372, 256, 450, 18, '#cfeaff', 0); NA(540, 840, .62, { expr: 'sad', arms: 'hold', f: 3 });
    TI(190, 900, .62, { expr: 'shock', arms: 'think', f: 3 }); box(730, 450, 280, 150, 34, '#fff6e6', 9); words('ĐÚNG MẶT', 870, 510, 40, INK); words('ĐÚNG GIỌNG', 870, 565, 40, INK);
    box(120, 945, 840, 100, 30, '#fff6e6', 9); words('NHƯNG NGƯỜI THÌ GIẢ', 540, 1010, 58, '#e8484c'); },
  () => { sunburst(0, '#3f6fa8', '#4c7fba'); big('VÉ TẾT', 540, 115, 1, 104, '#fff0c9', -.02); big('"MIỄN PHÍ"?', 540, 245, 1, 100, '#ffe45e');
    phone(300, 640, 1.05, ['NHẬN VÉ', 'MIỄN PHÍ']); box(560, 420, 430, 130, 30, '#fff6e6', 9); words('1. BẤM ĐƯỜNG DẪN', 775, 495, 40, INK);
    box(560, 580, 430, 130, 30, '#fff6e6', 9); words('2. ĐIỀN TÊN, CÓ VÉ', 775, 655, 38, INK); limb([[735, 770], [815, 850]], '#e8484c', 22); limb([[815, 770], [735, 850]], '#e8484c', 22);
    TI(880, 1030, .42, { expr: 'shock', arms: 'think', f: 3 }); box(60, 965, 560, 90, 28, '#ffd24a', 9); words('ĐỪNG BẤM VỘI', 340, 1030, 52, INK); },
  () => { sunburst(0, '#2e9a9a', '#3cb0b0'); big('TUNG ĐỒNG XU', 540, 115, 1, 100, '#fff0c9', -.02); big('NGỬA BAO NHIÊU MỚI CHƠI?', 540, 235, 1, 56, '#ffe45e');
    coin(540, 420, 2.6); box(90, 580, 380, 150, 34, '#f4a6b8', 10); words('SẤP', 280, 635, 46, INK); words('-100.000đ', 280, 700, 54, INK);
    box(610, 580, 380, 150, 34, '#b8e6c1', 10); words('NGỬA', 800, 635, 46, INK); words('+ ? đồng', 800, 700, 54, INK);
    TI(250, 1040, .45, { expr: 'strain', arms: 'think', f: 3 }); NA(830, 1040, .45, { expr: 'smug', arms: 'hips', f: 3 }); },
  () => { sunburst(0, '#2a2f5a', '#3a4078'); big('MẤT SÓNG', 540, 115, 1, 108, '#ffe45e', -.02); big('BẤT THƯỜNG, LÂU?', 540, 245, 1, 78, '#fff0c9');
    box(390, 330, 300, 540, 44, '#2f2430', 9); box(412, 372, 256, 450, 18, '#fff6e6', 0); for (let i = 0; i < 4; i++) box(450 + i * 36, 560 - i * 28, 22, 40 + i * 28, 4, '#c9ccd6', 6);
    words('KHÔNG CÓ', 540, 640, 44, '#e8484c', 0); words('SÓNG', 540, 695, 44, '#e8484c', 0); ell(540, 770, 34, 34, '#e8484c', 7); limb([[525, 755], [555, 785]], '#fff', 8); limb([[555, 755], [525, 785]], '#fff', 8);
    TI(190, 940, .62, { expr: 'shock', arms: 'think', f: 3 }); box(715, 460, 340, 170, 34, '#fff6e6', 9); words('KHÔNG CHUYỂN', 885, 520, 32, INK); words('KHÔNG QUÉT MẶT', 885, 580, 32, INK);
    box(120, 950, 840, 95, 30, '#e8484c', 9); words('VẪN CÓ THỂ MẤT TIỀN', 540, 1015, 52, '#fff6e6'); },
  () => { sunburst(0, '#7d6bb0', '#8f7fc0'); big('VÀO BẾP RỒI QUÊN', 540, 115, 1, 82, '#fff0c9', -.02); big('LẤY GÌ?', 540, 230, 1, 100, '#ffe45e');
    box(130, 330, 230, 270, 30, '#fff6e6', 9); ell(245, 420, 38, 38, '#ffd24a', 8); ell(245, 420, 14, 14, '#7d6bb0', 0); limb([[245, 458], [245, 540]], '#ffd24a', 14); words('CHÌA KHÓA', 245, 580, 30, INK, 0);
    box(425, 330, 230, 270, 30, '#fff6e6', 9); limb([[480, 380], [600, 520]], '#c9ccd6', 16); limb([[600, 380], [480, 520]], '#c9ccd6', 16); ell(490, 540, 20, 20, '#e8484c', 6); ell(590, 540, 20, 20, '#e8484c', 6); words('CÁI KÉO', 540, 585, 30, INK, 0);
    box(720, 330, 230, 270, 30, '#fff6e6', 9); limb([[770, 420], [800, 500], [880, 520]], '#ffd24a', 34); words('QUẢ CHUỐI', 835, 580, 30, INK, 0);
    box(400, 650, 280, 330, 24, '#8a5a3c', 10); box(425, 675, 230, 280, 14, '#a8704a', 6); ell(630, 820, 12, 12, '#ffd24a', 4);
    TI(190, 1030, .5, { expr: 'shock', arms: 'think', f: 3 }); NA(880, 1030, .5, { expr: 'smug', arms: 'hips', f: 3 }); },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); P7[Math.round(n)](); };
