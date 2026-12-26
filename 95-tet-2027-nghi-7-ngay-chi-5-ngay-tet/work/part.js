// ---------- đồ nghề riêng video 95 (tiền tố Z) ----------
const ZBAR = (f, y, items, a0, o = {}) => { const n = items.length, gap = 12, W = o.W || 960, w = (W - gap * (n - 1)) / n, h = o.h || 130, x0 = (o.cx || 540) - W / 2; items.forEach((it, i) => { const q = pop(f, a0 + i * (o.step === undefined ? 5 : o.step)); if (q <= 0) return; at(x0 + i * (w + gap) + w / 2, y, q, () => { box(-w / 2, -h / 2, w, h, 20, it[0], 10); if (it[1]) words(it[1], 0, 8, o.size || 64, INK, 0); }); }); };
const ZCAL2 = (x, y, s, title, cm = {}, col = '#3f74b5') => at(x, y, s, () => {
  box(-260, -280, 520, 560, 28, '#fff6e6', 12); box(-260, -280, 520, 110, 28, col, 12); box(-260, -220, 520, 50, 0, col, 0); words(title, 0, -224, 60, '#fff6e6', 8);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const k = cm[r * 7 + c]; box(-226 + c * 70, -140 + r * 84, 58, 66, 10, k || '#e6dfea', k ? 6 : 0); }
});
const ZLANT = (x, y, s, f) => at(x, y, s, () => { limb([[0, -150], [0, -86]], '#ffd24a', 8); at(0, 0, 1, () => { ell(0, 0, 70, 86, '#e8484c', 9); box(-40, -96, 80, 24, 6, '#ffd24a', 6); box(-40, 72, 80, 24, 6, '#ffd24a', 6); limb([[0, 96], [0, 170]], '#ffd24a', 7); }, Math.sin(f * .08 + x) * .07); });
const ZBLDG = (x, y, s, col, rows = 3) => at(x, y, s, () => { box(-170, -380, 340, 420, 18, col, 12); for (let r = 0; r < rows; r++) for (let c = 0; c < 3; c++) box(-130 + c * 95, -340 + r * 84, 64, 56, 8, '#cfeaff', 6); box(-48, -60, 96, 100, 10, '#8a5233', 8); box(-190, -410, 380, 50, 12, '#fff6e6', 10); });
const ZDOC = (x, y, s, head, hl = -1, rot = 0) => at(x, y, s, () => { box(-230, -300, 460, 600, 22, '#fff6e6', 12); box(-230, -300, 460, 90, 22, '#3f74b5', 12); box(-230, -250, 460, 40, 0, '#3f74b5', 0); words(head, 0, -252, 46, '#fff6e6', 8); for (let i = 0; i < 6; i++) box(-180, -160 + i * 70, i % 3 === 2 ? 220 : 360, 28, 10, i === hl ? '#ffd24a' : '#cfc6d8', 0); }, rot);
const ZLENS = (x, y, s) => at(x, y, s, () => { limb([[70, 70], [190, 190]], '#8a5233', 26); ell(0, 0, 110, 110, 'rgba(255,255,255,.4)', 16); });
const ZPLAN = (f, ta, tb, n1, n2, c1, c2, ttl, a1, a2) => {
  const w = 150, g = 12, sep = 50, tot = 5 * w + 3 * g + sep, L = 540 - tot / 2;
  for (let i = 0; i < 5; i++) { const first = i < n1, q = pop(f, T(first ? ta : tb) + (first ? i : i - n1) * 4); const xx = L + w / 2 + i * (w + g) + (first ? 0 : sep - g); if (q > 0) at(xx, 820, q, () => { box(-w / 2, -95, w, 190, 22, first ? c1 : c2, 11); }); }
  const g1 = L + (n1 * w + (n1 - 1) * g) / 2, g2 = L + n1 * (w + g) - g + sep + (n2 * w + (n2 - 1) * g) / 2;
  big(ttl, 540, 410, pop(f, T(ta) - 12), 118, '#fff6e6', -.02);
  big(String(n1), g1, 600, K(f, ta), 190, '#fff6e6'); big(String(n2), g2, 600, K(f, tb), 190, '#ffe45e');
  G(g1, 1000, K(f, ta), 'CUỐI NĂM', '#fff6e6', 48); G(g1, 1086, K(f, ta, 3), a1, '#ffe45e', 44);
  G(g2, 1000, K(f, tb), 'ĐẦU NĂM', '#fff6e6', 48); G(g2, 1086, K(f, tb, 3), a2, '#ffe45e', 44);
};
const SEVEN = (f, a0, lit = 7, bad = '#9fb0d8') => [0, 1, 2, 3, 4, 5, 6].map(i => [i < lit ? '#e8484c' : bad, '']);

// ---------- cảnh ----------
// 1. móc
V(null, f => { box(-300, -300, 1700, 2600, 0, '#c8343c', 0); sunburst(f, '#d84850', '#e8606a'); ZLANT(110, 330, 1, f); ZLANT(970, 330, 1, f);
  const cm = {}; for (let i = 3; i <= 9; i++) if (f >= 10 + (i - 3) * 5) cm[i] = '#e8484c'; ZCAL2(540, 1060, 1.2 * pop(f, 1), 'THÁNG 2', cm);
  big('NGHỈ TẾT', 540, 420, pop(f, 3), 160, '#fff6e6', -.02); big('7 NGÀY!', 540, 610, pop(f, 14), 190, '#ffe45e', .02); });
// 2. có chắc không
V('Nhưng bạn có chắc', f => { ZSTN(f, '#a9b8e8', '#f6dcae'); ZBAR(f, 720, SEVEN(f, 0), T('Nhưng bạn có chắc') - 2, { step: 3 });
  const q = pop(f, T('sẽ nghỉ đủ')); at(540, 960, q, () => { words('?', 0, 0, 260, '#c23b3f', 18); });
  big('CÓ CHẮC?', 540, 400, pop(f, T('Nhưng bạn có chắc') - 2), 170, '#fff6e6', -.02); TI(250, 1330, .9, { expr: 'strain', arms: 'think', f }); });
// 3. phụ thuộc chỗ làm
V('Câu trả lời phụ thuộc', f => { ZSTN(f, '#bfe6c8', '#f6ecc0'); big('TÙY NƠI LÀM', 540, 380, pop(f, T('Câu trả lời phụ thuộc') - 2), 140, '#fff6e6', -.02);
  ZBLDG(300, 1240, 1.0 * K(f, 'phụ thuộc vào chỗ'), '#6a8ed0'); ZBLDG(780, 1240, 1.0 * K(f, 'chỗ bạn làm', 4), '#f0a860');
  G(300, 640, K(f, 'phụ thuộc vào chỗ', 4), 'CƠ QUAN', '#fff6e6', 54); G(780, 640, K(f, 'chỗ bạn làm', 8), 'CÔNG TY', '#fff6e6', 54); });
// 4. ngày 9/10/2026
V('Ngày chín tháng mười', f => { ZSTN(f, '#f2c8a0', '#fff0d0'); const s = pop(f, T('Ngày chín tháng mười') - 2);
  at(540, 860, s, () => { box(-290, -330, 580, 660, 30, '#fff6e6', 12); box(-290, -330, 580, 130, 30, '#e8484c', 12); box(-290, -260, 580, 60, 0, '#e8484c', 0); words('THÁNG 10', 0, -262, 76, '#fff6e6', 8); words('9', 0, 60, 330, '#c23b3f', 0); words('2026', 0, 250, 110, INK, 0); }, -.04 * (1 - s));
  big('NGÀY RA THÔNG BÁO', 540, 390, s, 84, '#ffe45e', -.02); });
// 5. Bộ Nội vụ, thông báo số
V('Bộ Nội vụ ra Thông báo', f => { ZSTN(f, '#a8c8f0', '#f6e8d0'); ZDOC(540, 880, 1.35 * pop(f, T('Bộ Nội vụ ra') - 2), 'THÔNG BÁO', 2, -.03);
  ZSTAMP(540, 1180, K(f, 'Bộ Nội vụ ra', 6), 'BỘ NỘI VỤ', '#3f74b5', 70, -.06);
  const n = 11483 * easeOut(prog(f, T('mười một nghìn') - 6, T('mười một nghìn') + 30)); big(String(Math.round(n)), 540, 380, pop(f, T('Bộ Nội vụ ra') - 2), 190, '#fff6e6', -.02); G(540, 540, K(f, 'Thông báo số'), 'THÔNG BÁO SỐ', '#ffe45e', 56); });
// 6. lịch nghỉ Tết Đinh Mùi 2027
V('Thông báo nói về lịch', f => { box(-300, -300, 1700, 2600, 0, '#c8343c', 0); sunburst(f, '#d84850', '#e8606a'); ZLANT(150, 360, 1.1, f); ZLANT(930, 360, 1.1, f);
  big('TẾT ĐINH MÙI', 540, 500, pop(f, T('Thông báo nói về') - 2), 130, '#fff6e6', -.02); big('2027', 540, 760, K(f, 'năm hai nghìn không trăm hai mươi bảy'), 280, '#ffe45e', .02);
  ZCAL2(540, 1130, .75 * K(f, 'lịch nghỉ Tết'), 'LỊCH NGHỈ', { 10: '#ffd24a', 11: '#ffd24a', 12: '#ffd24a', 13: '#ffd24a', 14: '#ffd24a' }, '#e8484c'); });
// 7. cán bộ công chức viên chức
V('Trước hết là cán bộ', f => { ZSTN(f, '#bcd0f0', '#f6ecd8'); G(540, 300, pop(f, T('Trước hết') - 2), 'NHÓM THỨ NHẤT', '#fff6e6', 60); ZBLDG(250, 1230, .95, '#6a8ed0');
  [['CÁN BỘ', 'là cán bộ'], ['CÔNG CHỨC', 'bộ, công chức,'], ['VIÊN CHỨC', 'viên chức.']].forEach(([t, a], i) => { const q = K(f, a); at(700, 560 + i * 190, q, () => { box(-290, -70, 580, 140, 34, '#fff6e6', 11); words(t, 0, 8, 78, INK, 0); }); }); });
// 8. kéo dài bảy ngày
V('Với nhóm này', f => { ZSTN(f, '#f6c8a8', '#ffeacc'); big('7 NGÀY', 540, 400, pop(f, T('Với nhóm này') - 2), 230, '#fff6e6', -.02); big('LIÊN TỤC', 540, 640, K(f, 'kỳ nghỉ kéo dài'), 150, '#ffe45e', .02);
  ZBAR(f, 1000, SEVEN(f, 0), T('kỳ nghỉ kéo dài'), { step: 4 }); TI(300, 1330, .8, { expr: 'happy', arms: 'up', f }); });
// 9. thứ Năm 4/2
V('Từ thứ Năm', f => { ZSTN(f, '#f6d0b0', '#ffe9cc'); G(540, 300, pop(f, T('Từ thứ Năm') - 2), 'BẮT ĐẦU: THỨ NĂM', '#fff6e6', 62);
  ZCAL2(540, 910, 1.2 * pop(f, T('Từ thứ Năm') - 2), 'THÁNG 2', { 3: '#e8484c' }); ZPIN(556, 800, .8 * K(f, 'ngày bốn tháng hai'));
  big('4/2', 540, 420, K(f, 'ngày bốn tháng hai'), 150, '#ffe45e', -.02); G(540, 1290, K(f, 'tức hai mươi tám'), 'TỨC 28 THÁNG CHẠP', '#ffe45e', 50); });
// 10. thứ Tư 10/2
V('Đến hết thứ Tư', f => { ZSTN(f, '#d8c8f0', '#fbe8d0'); G(540, 300, pop(f, T('Đến hết thứ Tư') - 2), 'ĐẾN HẾT: THỨ TƯ', '#fff6e6', 62);
  const cm = {}; for (let i = 3; i <= 9; i++) if (f >= T('Đến hết thứ Tư') + (i - 3) * 3) cm[i] = '#e8484c'; ZCAL2(540, 910, 1.2, 'THÁNG 2', cm); ZPIN(472, 902, .8 * K(f, 'ngày mười tháng hai'));
  big('10/2', 540, 420, K(f, 'ngày mười tháng hai'), 150, '#ffe45e', -.02); G(540, 1290, K(f, 'tức mùng năm'), 'TỨC MÙNG 5 THÁNG GIÊNG', '#ffe45e', 50); });
// 11. đếm kỹ
V('Nghe thì nhiều', f => { box(-300, -300, 1700, 2600, 0, '#5a3a8c', 0); sunburst(f, '#6d4aa8', '#8060bc'); big('NGHE THÌ NHIỀU…', 540, 400, pop(f, T('Nghe thì nhiều') - 2), 100, '#fff6e6', -.02);
  ZBAR(f, 860, SEVEN(f, 0), T('Nghe thì nhiều'), { step: 0 }); const q = K(f, 'Nhưng hãy đếm kỹ'); ZLENS(150 + prog(f, T('Nhưng hãy đếm kỹ'), T('Nhưng hãy đếm kỹ') + 40) * 740, 900, 1.2 * q); big('ĐẾM KỸ', 540, 1160, q, 190, '#ffe45e', .02); });
// 12. năm ngày Tết
V('Số ngày nghỉ Tết theo quy định', f => { box(-300, -300, 1700, 2600, 0, '#c8343c', 0); sunburst(f, '#d84850', '#e8606a'); const s = pop(f, T('Số ngày nghỉ Tết') - 2);
  big('5', 540, 640, s, 560, '#ffe45e', -.02); big('NGÀY TẾT', 540, 1010, K(f, 'là năm ngày'), 150, '#fff6e6', .02); for (let i = 0; i < 5; i++) ZLANT(150 + i * 195, 260, .7 * pop(f, T('Số ngày nghỉ Tết') + i * 3), f); });
// 13. hai trước, ba sau
V('Gồm hai ngày trước Tết', f => { ZSTN(f, '#f8c88a', '#fff0d0'); const L = 90, w = 150, g = 12;
  for (let i = 0; i < 5; i++) { const first = i < 2, q = pop(f, T(first ? 'Gồm hai ngày trước' : 'ba ngày sau Tết') + (first ? i : i - 2) * 4); at(L + w / 2 + i * (w + g) + (first ? 0 : 40), 800, q, () => { box(-w / 2, -95, w, 190, 22, first ? '#e8484c' : '#f0a840', 11); }); }
  big('2', 240, 560, K(f, 'Gồm hai ngày trước'), 190, '#fff6e6'); big('3', 700, 560, K(f, 'ba ngày sau Tết'), 190, '#ffe45e');
  G(240, 1000, K(f, 'Gồm hai ngày trước', 3), 'TRƯỚC TẾT', '#fff6e6', 52); G(700, 1000, K(f, 'ba ngày sau Tết', 3), 'SAU TẾT', '#fff6e6', 52); big('5 NGÀY TẾT', 540, 380, pop(f, T('Gồm hai ngày trước') - 2), 120, '#fff6e6', -.02); });
// 14. hai ngày còn lại từ đâu
V('Vậy hai ngày còn lại', f => { ZSTN(f, '#bcd0f0', '#f6e6d0'); big('CÒN 2 NGÀY?', 540, 400, pop(f, T('Vậy hai ngày còn lại') - 2), 140, '#fff6e6', -.02);
  ZBAR(f, 820, [...[0, 1, 2, 3, 4].map(() => ['#e8484c', '']), ['#9fb0d8', '?'], ['#9fb0d8', '?']], T('Vậy hai ngày còn lại') - 2, { step: 2 }); TI(300, 1330, .9, { expr: 'strain', arms: 'shrug', f }); });
// 15. cuối tuần trùng ngày Tết
V('Năm nay,', f => { ZSTN(f, '#a8d8e8', '#f6ecd0'); const s = pop(f, T('Năm nay,') - 2), cm = {}; for (let r = 0; r < 5; r++) { cm[r * 7 + 5] = '#5b8fd8'; cm[r * 7 + 6] = '#5b8fd8'; } for (let i = 3; i <= 9; i++) { if (cm[i]) cm[i] = '#9a4fc8'; else cm[i] = '#e8484c'; }
  ZCAL2(540, 840, 1.2 * s, 'THÁNG 2', cm); G(540, 300, s, 'CUỐI TUẦN', '#fff6e6', 62); ZSTAMP(540, 1290, K(f, 'trùng với ngày nghỉ Tết'), 'TRÙNG NGÀY TẾT', '#9a4fc8', 64, -.05); });
// 16. nghỉ bù hai ngày
V('Vì trùng,', f => { ZSTN(f, '#d0e0f8', '#f6ecd8'); big('NGHỈ BÙ', 540, 380, pop(f, T('Vì trùng,') - 2), 200, '#fff6e6', -.02); big('+2 NGÀY', 540, 600, K(f, 'nên công chức được'), 170, '#ffe45e', .02);
  ZBAR(f, 900, [0, 1, 2, 3, 4].map(() => ['#e8484c', '']), T('Vì trùng,'), { step: 0, W: 560, cx: 320 }); [0, 1].forEach(i => { at(700 + i * 140, 900, K(f, 'nên công chức được', i * 5), () => { box(-60, -65, 120, 130, 20, '#5b8fd8', 10); }); });
  TI(280, 1330, .85, { expr: 'happy', arms: 'thumb', f }); });
// 17. 5 + 2 = 7
V('Năm ngày Tết,', f => { box(-300, -300, 1700, 2600, 0, '#2f3a7c', 0); sunburst(f, '#3a4590', '#4a56a8');
  big('5', 200, 700, pop(f, T('Năm ngày Tết,') - 2), 400, '#ff7a6a'); big('+', 400, 700, K(f, 'cộng hai ngày nghỉ bù', -4), 220, '#fff6e6'); big('2', 580, 700, K(f, 'cộng hai ngày nghỉ bù'), 400, '#7fa8f0'); big('=', 760, 700, K(f, 'là bảy ngày', -6), 220, '#fff6e6'); big('7', 930, 700, K(f, 'là bảy ngày'), 400, '#ffe45e');
  G(200, 1000, K(f, 'Năm ngày Tết,'), 'NGÀY TẾT', '#fff6e6', 46); G(580, 1000, K(f, 'cộng hai ngày nghỉ bù'), 'NGHỈ BÙ', '#fff6e6', 46); G(930, 1000, K(f, 'là bảy ngày'), 'TỔNG', '#fff6e6', 46); });
// 18. chỉ năm ngày là ngày Tết
V('Nói cách khác', f => { ZSTN(f, '#f6c8a0', '#fff0d8'); big('CHỈ 5 NGÀY', 540, 380, pop(f, T('Nói cách khác') - 2), 160, '#fff6e6', -.02);
  ZBAR(f, 760, [0, 1, 2, 3, 4].map(() => ['#e8484c', '']).concat([['#9fb0d8', ''], ['#9fb0d8', '']]), T('Nói cách khác'), { step: 3 }); G(300, 930, K(f, 'khác, chỉ năm ngày'), 'NGÀY TẾT', '#fff6e6', 56); G(820, 930, K(f, 'Hai ngày còn lại là nghỉ bù.'), 'NGHỈ BÙ', '#fff6e6', 56);
  at(540, 1120, K(f, 'Hai ngày còn lại là nghỉ bù.', 6), () => { words('5 + 2 = 7', 0, 0, 150, '#ffe45e', 14); }); });
// 19. doanh nghiệp
V('Còn nếu bạn làm ở doanh nghiệp', f => { box(-300, -300, 1700, 2600, 0, '#1f2a5c', 0); sunburst(f, '#26336e', '#33428a'); G(540, 290, pop(f, T('Còn nếu bạn') - 2), 'PHẦN 2', '#fff6e6', 62);
  big('DOANH', 540, 470, pop(f, T('Còn nếu bạn') - 2), 190, '#fff6e6', -.02); big('NGHIỆP?', 540, 680, K(f, 'ở doanh nghiệp'), 190, '#ffe45e', .02); ZBLDG(760, 1250, 1.0 * K(f, 'ở doanh nghiệp', 4), '#f0a860'); TI(280, 1330, .9, { expr: 'flat', arms: 'think', f }); });
// 20. ba phương án
V('Thông báo ghi rõ', f => { ZSTN(f, '#bfe6c8', '#f6ecc0'); G(540, 300, pop(f, T('Thông báo ghi rõ') - 2), 'NGOÀI NHÀ NƯỚC', '#fff6e6', 60); big('CHỌN 1 TRONG 3', 540, 450, pop(f, T('Thông báo ghi rõ') + 12), 100, '#ffe45e', -.02);
  [1, 2, 3].forEach((n, i) => { const q = K(f, 'chọn một trong ba', 6 + i * 6); at(190 + i * 350, 870, q, () => { box(-130, -190, 260, 380, 30, '#fff6e6', 12); words(String(n), 0, 30, 220, ['#e8484c', '#3f74b5', '#2c8a50'][i], 0); words('PHƯƠNG ÁN', 0, -120, 40, INK, 0); }); }); });
// 21. phương án 1
V('Phương án một:', f => { ZSTN(f, '#f6c8a8', '#ffeacc'); ZPLAN(f, 'nghỉ một ngày cuối năm', 'bốn ngày đầu năm', 1, 4, '#5b8fd8', '#e8484c', 'PHƯƠNG ÁN 1', 'BÍNH NGỌ', 'ĐINH MÙI'); });
// 22. phương án 2
V('Phương án hai:', f => { ZSTN(f, '#bfe0f0', '#fff0d0'); ZPLAN(f, 'nghỉ hai ngày cuối năm', 'và ba ngày đầu năm', 2, 3, '#5b8fd8', '#e8484c', 'PHƯƠNG ÁN 2', 'BÍNH NGỌ', 'ĐINH MÙI'); });
// 23. phương án 3
V('Phương án ba:', f => { ZSTN(f, '#d8c8f0', '#fbe8d0'); ZPLAN(f, 'nghỉ ba ngày cuối năm', 'và hai ngày đầu năm', 3, 2, '#5b8fd8', '#e8484c', 'PHƯƠNG ÁN 3', 'BÍNH NGỌ', 'ĐINH MÙI'); });
// 24. cả ba đều 5 ngày
V('Cả ba phương án đều có', f => { box(-300, -300, 1700, 2600, 0, '#c8343c', 0); sunburst(f, '#d84850', '#e8606a'); big('CẢ BA ĐỀU', 540, 380, pop(f, T('Cả ba phương án đều có') - 2), 150, '#fff6e6', -.02);
  [[1, 4], [2, 3], [3, 2]].forEach(([a, b], r) => { const t0 = T('Cả ba phương án đều có') + r * 8; for (let i = 0; i < 5; i++) { const q = pop(f, t0 + i * 2); at(250 + i * 130, 640 + r * 190, q, () => { box(-55, -65, 110, 130, 18, i < a ? '#5b8fd8' : '#ffd24a', 10); }); } ZCHECK(850, 640 + r * 190, K(f, 'đều có năm ngày nghỉ Tết', r * 4), 1); });
  big('5 NGÀY TẾT', 540, 1280, K(f, 'đều có năm ngày nghỉ Tết'), 140, '#ffe45e', .02); });
// 25. đảm bảo quy định
V('Phương án nào cũng phải', f => { ZSTN(f, '#a8e0b8', '#f6f0c0'); const s = pop(f, T('Phương án nào cũng phải') - 2); at(540, 760, s, () => { poly([[0, -280], [200, -200], [200, 40], [0, 240], [-200, 40], [-200, -200]], '#3f74b5', 13); limb([[-70, -10], [-15, 55], [85, -75]], '#fff6e6', 28); });
  G(540, 360, s, 'ĐÚNG QUY ĐỊNH', '#fff6e6', 62); G(540, 1130, K(f, 'đảm số ngày nghỉ'), 'ĐỦ SỐ NGÀY NGHỈ', '#ffe45e', 54); G(540, 1250, K(f, 'phù hợp với điều'), 'HỢP THỰC TẾ DOANH NGHIỆP', '#fff6e6', 46); });
// 26. bảy ngày như công chức?
V('Còn bảy ngày liên tục', f => { ZSTN(f, '#bcd0f0', '#f6e6d0'); big('7 NGÀY', 540, 400, pop(f, T('Còn bảy ngày liên tục') - 2), 230, '#fff6e6', -.02); big('NHƯ CÔNG CHỨC?', 540, 620, K(f, 'như công chức thì sao'), 100, '#ffe45e', .02);
  ZBAR(f, 900, SEVEN(f, 0), T('Còn bảy ngày liên tục'), { step: 2 }); TI(540, 1330, .85, { expr: 'flat', arms: 'think', f }); });
// 27. chỉ khuyến khích
V('Bộ Nội vụ chỉ khuyến khích', f => { ZSTN(f, '#f6d8a8', '#fff2d8'); G(540, 300, pop(f, T('Bộ Nội vụ chỉ') - 2), 'BỘ NỘI VỤ', '#fff6e6', 58); big('KHUYẾN KHÍCH', 540, 480, K(f, 'chỉ khuyến khích'), 130, '#ffe45e', -.02);
  [['LỊCH 7 NGÀY', 'áp dụng lịch nghỉ', '#5b8fd8'], ['THỎA THUẬN TỐT HƠN', 'có thỏa thuận tốt hơn', '#4c9a72']].forEach(([t, a, c], i) => { const q = K(f, a); at(540, 800 + i * 220, q, () => { box(-420, -80, 840, 160, 40, c, 11); words(t, 0, 8, 70, '#fff6e6', 0); }); }); });
// 28. không ép buộc
V('Đó là lời khuyến khích', f => { box(-300, -300, 1700, 2600, 0, '#7a2f3a', 0); sunburst(f, '#a8343a', '#c24048'); const s = pop(f, T('Đó là lời khuyến khích') - 2);
  big('KHUYẾN KHÍCH', 540, 420, s, 120, '#fff6e6', -.02); ZSTAMP(540, 800, K(f, 'không phải điều ép buộc'), 'ÉP BUỘC', '#fff6e6', 120, -.08); cross(f, T('không phải điều ép buộc') + 6, 540, 800, 330); big('KHÔNG ÉP BUỘC', 540, 1180, K(f, 'không phải điều ép buộc', 8), 100, '#ffe45e', .02); });
// 29. khi nào biết
V('Vậy khi nào bạn biết', f => { ZSTN(f, '#d0e0f8', '#f6ecd8'); big('KHI NÀO BIẾT?', 540, 400, pop(f, T('Vậy khi nào bạn biết') - 2), 105, '#fff6e6', -.02); TI(280, 1330, 1.0, { expr: 'strain', arms: 'think', f });
  [1, 2, 3].forEach((n, i) => { const q = K(f, 'chọn phương án nào', i * 4); at(540 + i * 210 - 70, 880, q, () => { box(-90, -140, 180, 280, 24, '#fff6e6', 11); words('?', 0, 20, 190, '#c23b3f', 0); }); }); });
// 30. ba mươi ngày
V('Thông báo yêu cầu người', f => { ZSTN(f, '#ffc98a', '#ffeccf'); big('BÁO TRƯỚC', 540, 380, pop(f, T('Thông báo yêu cầu người') - 2), 140, '#fff6e6', -.02); big('30 NGÀY', 540, 600, K(f, 'ít nhất ba'), 230, '#ffe45e', .02);
  const p = prog(f, T('ít nhất ba'), T('trước khi thực hiện') + 8); box(100, 960, 880, 56, 28, '#fff6e6', 9); box(104, 964, 872 * p, 48, 24, '#e8484c', 0); G(190, 1130, K(f, 'báo cho người lao động'), 'BÁO', '#fff6e6', 54); G(890, 1130, K(f, 'trước khi thực hiện'), 'NGHỈ', '#ffe45e', 54); });
// 31. đầu tháng Một
V('Tính theo ngày công ty', f => { ZSTN(f, '#bfe6ff', '#fff0c0'); G(540, 300, pop(f, T('Tính theo ngày công ty') - 2), 'HẠN BÁO TRƯỚC', '#fff6e6', 62);
  const cm = {}; for (let i = 0; i < 7; i++) if (f >= T('hạn đó rơi') + i * 2) cm[i] = '#e8484c'; ZCAL2(540, 830, 1.2 * pop(f, T('Tính theo ngày công ty') - 2), 'THÁNG 1', cm, '#e8484c'); G(540, 1260, K(f, 'đầu tháng Một'), 'KHOẢNG ĐẦU THÁNG 1', '#ffe45e', 54); });
// 32. hỏi nhân sự
V('Nếu bạn chưa nghe', f => { ZSTN(f, '#d8e8c8', '#f6f0d0'); G(540, 300, pop(f, T('Nếu bạn chưa nghe') - 2), 'CHƯA NGHE THÔNG BÁO?', '#fff6e6', 56); TI(300, 1330, 1.1, { expr: 'happy', arms: 'point', f });
  const q = K(f, 'hãy hỏi bộ phận'); at(760, 820, q, () => { box(-230, -90, 460, 180, 30, '#3f74b5', 12); words('NHÂN SỰ', 0, 10, 96, '#fff6e6', 0); box(-24, 90, 48, 330, 6, '#8a5233', 8); }); });
// 33. không cần đoán
V('Bạn không cần đoán', f => { box(-300, -300, 1700, 2600, 0, '#2f3a7c', 0); sunburst(f, '#3a4590', '#4a56a8'); ZDOC(540, 820, 1.2 * pop(f, T('Bạn không cần đoán') - 2), 'THÔNG BÁO', 3);
  big('KHÔNG CẦN ĐOÁN', 540, 380, pop(f, T('Bạn không cần đoán') - 2), 100, '#ffe45e', -.02); G(540, 1230, K(f, 'đã nằm ngay trong'), 'HẠN BÁO TRƯỚC ĐÃ GHI SẴN', '#fff6e6', 46); });
// 34. lưu ý cuối
V('Một lưu ý cuối', f => { box(-300, -300, 1700, 2600, 0, '#2f2b52', 0); sunburst(f, '#3a3568', '#4a4585'); const s = pop(f, T('Một lưu ý cuối') - 2); big('LƯU Ý', 540, 400, s, 240, '#ffe45e', -.03);
  at(540, 900, s, () => { box(-150, -200, 300, 400, 20, '#fff6e6', 12); words('!', 0, 40, 300, '#c23b3f', 0); }, .03); });
// 35. không phải tư vấn pháp lý
V('Nội dung này nói về', f => { ZSTN(f, '#d8c8f0', '#f6e8d0'); ZDOC(540, 800, 1.1 * pop(f, T('Nội dung này nói về') - 2), 'THÔNG BÁO', 1); G(540, 300, pop(f, T('Nội dung này nói về') - 2), 'BỘ NỘI VỤ', '#fff6e6', 60);
  ZSTAMP(540, 1180, K(f, 'không phải tư vấn pháp lý'), 'KHÔNG PHẢI TƯ VẤN', '#e8484c', 56, -.05); });
// 36. hợp đồng, nội quy
V('Hợp đồng lao động hay', f => { ZSTN(f, '#bcd0f0', '#f6ecd8'); G(540, 300, pop(f, T('Hợp đồng lao động hay') - 2), 'CÔNG TY BẠN CÒN CÓ', '#fff6e6', 56);
  ZDOC(300, 800, .9 * K(f, 'Hợp đồng lao động hay'), 'HỢP ĐỒNG', 0, -.05); ZDOC(780, 800, .9 * K(f, 'nội quy của công'), 'NỘI QUY', 0, .05); big('QUY ĐỊNH RIÊNG', 540, 1230, K(f, 'thêm quy định riêng'), 100, '#ffe45e', .02); });
// 37. nghe thật dài
V('Bảy ngày nghỉ liên tục nghe', f => { ZSTN(f, '#f6c8a0', '#fff0d8'); big('7 NGÀY', 540, 400, pop(f, T('Bảy ngày nghỉ liên tục nghe') - 2), 240, '#fff6e6', -.02); ZBAR(f, 760, SEVEN(f, 0), T('Bảy ngày nghỉ liên tục nghe'), { step: 3 }); TI(540, 1330, .9, { expr: 'happy', arms: 'up', f }); });
// 38. kết
V('Nhưng chỉ năm ngày trong đó', f => { box(-300, -300, 1700, 2600, 0, '#c8343c', 0); sunburst(f, '#d84850', '#e8606a'); ZLANT(110, 330, 1, f); ZLANT(970, 330, 1, f);
  big('CHỈ 5 NGÀY', 540, 400, pop(f, T('Nhưng chỉ năm ngày trong đó') - 2), 150, '#ffe45e', -.02); big('LÀ NGÀY TẾT', 540, 590, K(f, 'ngày Tết, hai ngày'), 120, '#fff6e6', .02);
  ZBAR(f, 860, [0, 1, 2, 3, 4].map(() => ['#e8484c', '']).concat([['#5b8fd8', 'BÙ'], ['#5b8fd8', 'BÙ']]), T('Nhưng chỉ năm ngày trong đó'), { step: 3 }); G(540, 1010, K(f, 'hai ngày còn lại là nghỉ bù cho', 0), '2 NGÀY NGHỈ BÙ', '#fff6e6', 56); G(540, 1110, K(f, 'bù cho cuối tuần', 0), 'CHO CUỐI TUẦN TRÙNG TẾT', '#ffe45e', 46); });

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); ZSRC(f, T('Bộ Nội vụ ra Thông báo'), TOTAL, 'Nguồn: Bộ Nội vụ, Thông báo số 11483'); }]; });
film(SHOTS, [T('Nhưng bạn có chắc') - 3, T('Còn nếu bạn làm ở doanh nghiệp') - 3, T('Một lưu ý cuối') - 3, T('Nhưng chỉ năm ngày trong đó') - 3]);
