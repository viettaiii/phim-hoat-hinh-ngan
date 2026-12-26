
// ---------- đồ nghề (tiền tố Z) ----------
const ZSKY = (a = '#9fd0ea', b = '#fde7bf', gy = 1300, gc = '#c9b58a') => { const g = ctx.createLinearGradient(0, -200, 0, gy); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); box(-300, gy, 1700, 900, 0, gc, 8); };
const ZTOWN = (x0, base, col1, col2) => { for (let i = 0; i < 8; i++) { const x = x0 + i * 150, h = 240 + rnd(i + 21) * 360; box(x, base - h, 130, h + 40, 4, i % 2 ? col1 : col2, 8); for (let k = 0; k < 6; k++) box(x + 24 + (k % 2) * 50, base - h + 26 + Math.floor(k / 2) * 52, 30, 30, 4, '#fff6e6', 0); } };
const ZSTALL = (x, y, s, f, sign = '') => at(x, y, s, () => {
  box(-250, -330, 20, 330, 4, '#6d4226', 8); box(230, -330, 20, 330, 4, '#6d4226', 8);
  for (let i = 0; i < 6; i++) poly([[-270 + i * 90, -330], [-180 + i * 90, -330], [-170 + i * 90, -250 + Math.sin(f * .1 + i) * 4], [-260 + i * 90, -250 + Math.sin(f * .1 + i) * 4]], i % 2 ? '#fff6e6' : '#e8484c', 8);
  box(-270, 0, 540, 170, 16, '#a8663c', 10); box(-270, -8, 540, 30, 12, '#d8a468', 8);
  for (let i = 0; i < 4; i++) box(-200 + i * 100, -60, 70, 52, 8, ['#f59ba8', '#6fbf9a', '#ffd24a', '#8fd0f5'][i], 6);
  if (sign) { box(-170, 40, 340, 90, 14, '#fff6e6', 7); words(sign, 0, 86, 46, INK); } });
const ZBOOK = (x, y, s, f, n = 6, from = 0) => at(x, y, s, () => { box(-240, -170, 230, 340, 14, '#fff6e6', 9); box(10, -170, 230, 340, 14, '#fff6e6', 9); box(-12, -170, 24, 340, 4, '#8a5233', 6); for (let i = 0; i < n; i++) { const q = prog(f, from + i * 6, from + 12 + i * 6); limb([[-200, -110 + i * 46], [-200 + 150 * q, -110 + i * 46]], '#8a909c', 11); limb([[50, -110 + i * 46], [50 + 150 * q, -110 + i * 46]], '#8a909c', 11); } });
// thanh ngưỡng: cao tỉ lệ với số tỷ (30 px / tỷ)
const ZBAR = (x, base, w, h, label, s = 1, col = '#e8484c') => { if (s > 0) at(x, base, s, () => { box(-w / 2, -h, w, h, 8, '#fff6e6', 9); for (let i = 0; i < Math.floor(h / 70); i++) box(-w / 2 + 6, -h + 8 + i * 70, w - 12, 34, 4, col, 0); box(-w / 2 - 30, -h - 24, w + 60, 36, 12, '#2f2430', 8); words(label, 0, -h - 80, 76, '#ffe45e', 14); }); };
const ZCHIP = (x, y, w, t, col, s = 1, size = 54, tc = INK) => { if (s > 0) at(x, y, s, () => { box(-w / 2, -50, w, 100, 24, col, 9); words(t, 0, 4, size, tc); }); };
const ZFORK = (x, y, s, a, b, ca, cb, f = 0) => at(x, y, s, () => { box(-18, -300, 36, 420, 10, '#6d4226', 8); poly([[-290, -330], [30, -330], [30, -190], [-290, -190], [-340, -260]], ca, 9); poly([[-30, -170], [290, -170], [340, -100], [290, -30], [-30, -30]], cb, 9); words(a, -135, -258, 44, INK); words(b, 135, -98, 44, INK); });
const ZBLDG = (x, y, s, col, label) => at(x, y, s, () => { poly([[-300, -300], [0, -470], [300, -300]], col, 9); box(-300, -300, 600, 40, 6, '#fff6e6', 8); for (let i = 0; i < 5; i++) box(-250 + i * 105, -260, 56, 260, 8, '#fff6e6', 8); box(-320, 0, 640, 50, 8, '#d8d0c0', 8); if (label) words(label, 0, -330, 52, '#fff6e6', 8); });
const ZCAL = (x, y, s, top, main, sub = '', rot = 0) => at(x, y, s, () => { box(-260, -240, 520, 480, 26, '#fff6e6', 12); box(-260, -240, 520, 110, 26, '#c23b3f', 12); words(top, 0, -184, 66, '#fff6e6'); words(main, 0, -10, main.length > 6 ? 100 : 170, INK); if (sub) words(sub, 0, 150, 56, '#c23b3f'); }, rot);
const ZRECEIPT = (x, y, s, rot = 0) => at(x, y, s, () => { box(-70, -100, 140, 200, 6, '#fff6e6', 7); for (let i = 0; i < 5; i++) limb([[-46, -64 + i * 32], [i % 2 ? 30 : 46, -64 + i * 32]], '#8a909c', 8); }, rot);
const ZQ = (x, y, s, f) => at(x, y + Math.sin(f * .12) * 8, s, () => words('?', 0, 0, 150, '#ffe45e', 24));
const ZPILE = (x, y, n, f) => { for (let i = 0; i < n; i++) coin(x + ((i % 4) - 1.5) * 52, y - Math.floor(i / 4) * 30, 1); };
const ZTI = (x, y, s, o) => TI(x, y, s, o);
const ZSTAMP = (x, y, s, t, col = '#c23b3f', rot = -.12) => at(x, y, s, () => { box(-250, -70, 500, 140, 18, null, 14); ctx.save(); ctx.globalAlpha = .9; box(-250, -70, 500, 140, 18, 'rgba(255,246,230,.9)', 14); ctx.restore(); words(t, 0, 6, 84, col, 6); }, rot);
const ZSEARCH = (x, y, s, rot = 0) => at(x, y, s, () => { limb([[70, 70], [190, 200]], '#8a5233', 40); ell(0, 0, 112, 112, 'rgba(190,230,255,.45)', 16); }, rot);

// ---------- cảnh ----------
// 1. móc: người bán hàng + mốc 10 tỷ
V(null, f => { ZSKY('#9fd0ea', '#fde7bf', 1300, '#c9b58a'); ZTOWN(-60, 1300, '#a8bcd8', '#93a9c9'); ZTI(300, 1250, .78, { expr: 'happy', arms: 'up', f }); ZSTALL(300, 1130, 1, f, 'BÁN HÀNG'); ZPILE(560, 1290, Math.min(16, 4 + Math.floor(f / 5)), f); ZBAR(880, 1290, 120, 540, '10 TỶ', 1); for (let i = 0; i < 5; i++) { const q = ((f * 1.6 + i * 40) % 200) / 200; coin(120 + i * 150, 700 + q * 400, 1.2); } const s = f < 78 ? 1 + .03 * Math.sin(f * .3) : 1 - prog(f, 78, 90); big('DƯỚI 10 TỶ', 540, 330, s, 160, '#fff6e6', -.03); big('MIỄN THUẾ?', 540, 520, s, 150, '#ffe45e', .02); });
// 2. 2027: lịch
V('Từ năm hai', f => { box(-300, -300, 1700, 2600, 0, '#7d6bb0', 0); sunburst(f, '#7d6bb0', '#8f7fc0'); ZCAL(540, 880, 1.25 * pop(f, T('Từ năm hai') - 2), 'NĂM', '2027', '', -.03); });
// 3. thêm một lựa chọn
V('chuyện nộp thuế', f => { ZSKY('#fde7bf', '#f6c47a', 1300, '#c9b58a'); ZFORK(540, 1260, 1.45, 'CŨ', 'MỚI', '#cfeaff', '#ffe45e', f); const s = pop(f, T('thể có thêm') - 2); G(540, 520, s, 'THÊM MỘT LỰA CHỌN', '#fff0c9', 66); ZTI(180, 1280, .7, { expr: 'happy', arms: 'point', f }); });
// 4. tin vui
V('Nghe giống', f => { sunburst(f, '#f6b04a', '#f9c66a'); ZTI(540, 1280, 1.0, { expr: 'happy', arms: 'up', f }); for (let i = 0; i < 12; i++) { const q = ((f * 2 + i * 23) % 260) / 260; star(80 + i * 85, 300 + q * 520, 16 + (i % 3) * 6, ['#fff6e6', '#e8484c', '#6fb0d8'][i % 3]); } big('TIN VUI?', 540, 420, K(f, 'Nghe giống'), 190, '#fff6e6', -.03); });
// 5. nhưng không phải miễn thuế
V('Nhưng con số', f => { ZROOM('#3f3a6c', '#2f2b52', 1300); const s = K(f, 'Nhưng con số'); ZSTAMP(540, 700, s, 'MIỄN THUẾ', '#2c8a50', .06); const q = easeOut(prog(f, T('không phải mức được') - 4, T('không phải mức được') + 10)); if (q > 0) at(540, 700, 1, () => { limb([[-300 * q, -110 * q], [300 * q, 110 * q]], '#e8484c', 34); limb([[300 * q, -110 * q], [-300 * q, 110 * q]], '#e8484c', 34); }); ZBAR(540, 1290, 130, 360, '10 TỶ', pop(f, T('Nhưng con số') + 6)); G(540, 1000, K(f, 'không phải mức được'), 'KHÔNG PHẢI MIỄN THUẾ', '#fde3e3', 60); });
// 6. ranh giới (cổng)
V('Nó là một ranh giới', f => { ZSKY('#cfe3ea', '#e9d9b8', 1180, '#b9a37a'); for (let i = 0; i < 20; i++) box(-40 + i * 60, 1180, 30, 14, 4, '#fff6e6', 0); const g = pop(f, T('Nó là một ranh giới') - 2); at(540, 1180, g, () => { box(-420, -430, 40, 430, 8, '#fff6e6', 9); box(380, -430, 40, 430, 8, '#fff6e6', 9); box(-420, -430, 840, 70, 16, '#2f2430', 9); for (let i = 0; i < 7; i++) box(-380 + i * 112, -360, 56, 20, 4, i % 2 ? '#fff6e6' : '#e8484c', 0); words('10 TỶ', 0, -394, 64, '#ffe45e'); }); for (let i = 0; i < 3; i++) ZPAWN(170 + i * 120 + Math.min(120, Math.max(0, f - T('Nó là một ranh giới')) * .8) , 1260, 1.1, ['#4c9a72', '#3f74b5', '#e0707f'][i], f + i * 4, {}); G(540, 420, K(f, 'một ranh giới', 4), 'RANH GIỚI', '#ffe45e', 100); G(540, 600, K(f, 'rất dễ bị', 4), 'DỄ HIỂU NHẦM', '#fde3e3', 64); });
// 7. 20/11/2026
V('Ngày hai mươi', f => { ZSKY('#9fd0ea', '#fde7bf', 1250, '#d8d0c0'); ZBLDG(300, 1250, 1.0, '#c23b3f', ''); ZCAL(780, 900, 1.0 * pop(f, T('Ngày hai mươi') - 2), 'THÁNG 11', '20', '2026', .05); G(300, 520, K(f, 'Ngày hai mươi', 6), 'QUỐC HỘI', '#fff6e6', 64); });
// 8. thông qua luật số 33
V('Quốc hội thông qua', f => { ZROOM('#e9d9b8', '#a8663c', 1300); ZDOC(540, 880, 1.45, -.03); words('LUẬT', 540, 700, 110, INK, 0); words('SỐ 33', 540, 860, 150, '#c23b3f', 0); ZSTAMP(540, 1100, pop(f, T('Luật số ba') - 2), 'THÔNG QUA', '#2c8a50', -.12); });
// 9-11. ba loại thuế
V('Đây là luật', f => { ZROOM('#cfe3ea', '#8fa7b8', 1300); G(540, 420, K(f, 'Đây là luật'), 'LUẬT SỬA ĐỔI 3 LUẬT THUẾ', '#fff0c9', 52); const L = [['THU NHẬP DOANH NGHIỆP', 'thuế thu nhập doanh nghiệp', '#fde3e3', 640], ['THU NHẬP CÁ NHÂN', 'thuế thu nhập cá nhân', '#cfeaff', 820], ['ĐẤT PHI NÔNG NGHIỆP', 'thuế sử dụng đất', '#c9f0c0', 1000]]; for (const [t, a, c, y] of L) ZCHIP(540, y, 900, t, c, pop(f, T(a) - 2), 52); });
// 12. hiệu lực 01/01/2027
V('Luật có hiệu lực', f => { box(-300, -300, 1700, 2600, 0, '#c23b3f', 0); sunburst(f, '#c23b3f', '#d95a5e'); ZCAL(540, 860, 1.3 * pop(f, T('Luật có hiệu lực') - 2), 'HIỆU LỰC', '01/01', '2027', .03); });
// 13. áp dụng từ kỳ tính thuế 2027
V('Riêng phần', f => { ZSKY('#cfe3ea', '#e9d9b8', 1300, '#b9a37a'); ZBAR(540, 1290, 150, 600, 'NGƯỠNG', pop(f, T('Riêng phần') - 2)); at(540, 700, pop(f, T('nó áp dụng') - 2), () => { box(-380, -60, 760, 120, 24, '#fff0c9', 9); words('TỪ KỲ TÍNH THUẾ 2027', 0, 6, 54, INK); }); });
// 14. ngưỡng là gì
V('Vậy ngưỡng đó', f => { sunburst(f, '#7d6bb0', '#8f7fc0'); ZTI(540, 1280, 1.0, { expr: 'shock', arms: 'think', f }); ZQ(860, 640, 1.4 * pop(f, T('Vậy ngưỡng đó')), f); big('NGƯỠNG?', 540, 380, K(f, 'Vậy ngưỡng đó'), 140, '#fff6e6', -.03); });
// 15. trước đây 3 tỷ
V('Trước đây', f => { ZSKY('#cfe3ea', '#e9d9b8', 1300, '#b9a37a'); ZBAR(420, 1290, 150, 90, '3 TỶ', pop(f, T('Trước đây') - 2), '#6fb0d8'); ZTI(780, 1260, .8, { expr: 'flat', arms: 'hang', f }); });
// 16. nâng lên 10 tỷ
V('Luật nâng', f => { ZSKY('#cfe3ea', '#fde7bf', 1300, '#b9a37a'); const q = easeOut(prog(f, T('Luật nâng') + 4, T('Luật nâng') + 40));
  ZBAR(280, 1290, 130, 90, '3 TỶ', 1, '#6fb0d8'); ZBAR(760, 1290, 150, 90 + 210 * q, '10 TỶ', 1); at(520, 1000, 1, () => { limb([[-80, 0], [60, 0]], '#e8484c', 24); poly([[50, -50], [120, 0], [50, 50]], '#e8484c', 6); }); big('3 TỶ → 10 TỶ', 540, 420, K(f, 'Luật nâng'), 130, '#ffe45e', .02); });
// 17. doanh nghiệp
V('Với doanh nghiệp', f => { ZSKY('#cfe3ea', '#e9d9b8', 1300, '#b9a37a'); at(540, 1280, pop(f, T('Với doanh nghiệp') - 2), () => { box(-250, -430, 500, 430, 14, '#c9d3e0', 10); for (let i = 0; i < 6; i++) box(-200 + (i % 3) * 140, -380 + Math.floor(i / 3) * 140, 90, 90, 10, '#fff6e6', 7); box(-60, -140, 120, 140, 10, '#6d4226', 8); box(-290, -520, 580, 100, 16, '#3f74b5', 10); words('DOANH NGHIỆP', 0, -468, 62, '#fff6e6'); }); G(540, 360, K(f, 'ai có tổng', 4), 'DOANH THU CẢ NĂM', '#fff0c9', 60); G(540, 520, K(f, 'năm không quá'), 'KHÔNG QUÁ 10 TỶ', '#ffe45e', 70); });
// 18. được chọn phương pháp
V('được lựa chọn phương pháp', f => { ZSKY('#fde7bf', '#f6c47a', 1300, '#c9b58a'); ZFORK(540, 1260, 1.5, 'CÁCH 1', 'CÁCH 2', '#cfeaff', '#c9f0c0', f); G(540, 520, K(f, 'được lựa chọn phương pháp'), 'ĐƯỢC CHỌN CÁCH TÍNH', '#fff0c9', 62); });
// 19. cá nhân kinh doanh
V('Với cá nhân', f => { ZSKY('#cfe3ea', '#fde7bf', 1300, '#c9b58a'); ZTI(300, 1250, .8, { expr: 'happy', arms: 'hold', f }); ZSTALL(300, 1130, 1, f, 'CÁ NHÂN'); ZBAR(850, 1290, 120, 540, '10 TỶ', pop(f, T('Với cá nhân') + 4)); G(540, 440, K(f, 'Với cá nhân'), 'CÁ NHÂN KINH DOANH', '#fff0c9', 62); G(540, 600, K(f, 'cũng vậy'), 'CŨNG VẬY', '#c9f0c0', 70); });
// 20. luật ghi
V('Luật ghi', f => { ZROOM('#e9d9b8', '#a8663c', 1300); ZDOC(540, 900, 1.6, .02); for (let i = 0; i < 3; i++) box(-0 + 230, 760 + i * 70, 620, 26, 8, '#cfc6d8', 0); const h = pop(f, T('đến mười tỷ') - 2); at(540, 960, h, () => { box(-330, -60, 660, 120, 14, '#ffe45e', 9); words('ĐẾN 10 TỶ ĐỒNG', 0, 6, 62, INK); }); G(540, 480, K(f, 'được lựa chọn nộp'), 'ĐƯỢC LỰA CHỌN NỘP THUẾ', '#fff0c9', 56); });
// 21. hai cách
V('Lựa chọn giữa hai', f => { box(-300, -300, 1700, 2600, 0, '#3f3a6c', 0); sunburst(f, '#3f3a6c', '#52497f'); ZTI(540, 1290, .8, { expr: 'smug', arms: 'think', f }); const s = pop(f, T('Lựa chọn giữa hai') - 2); ZCHIP(300, 640, 420, 'CÁCH 1', '#cfeaff', s, 78); ZCHIP(780, 640, 420, 'CÁCH 2', '#c9f0c0', pop(f, T('Lựa chọn giữa hai') + 10), 78); big('HAI CÁCH', 540, 430, s, 130, '#fff6e6'); });
// 22. cách 1: tên
V('Cách thứ nhất', f => { ZROOM('#cfeaff', '#8fa7b8', 1300); ZCHIP(540, 420, 760, 'CÁCH 1', '#6fb0d8', K(f, 'Cách thứ nhất'), 90, '#fff6e6'); G(540, 620, K(f, 'là tính theo thu nhập', 6), 'THEO THU NHẬP TÍNH THUẾ', '#fff0c9', 56); ZBOOK(540, 1000, 1.2, f, 6, T('Cách thứ nhất') + 10); });
// 23. công thức cách 1
V('Nói đơn giản', f => { ZROOM('#cfeaff', '#8fa7b8', 1300); ZCHIP(540, 420, 760, 'CÁCH 1', '#6fb0d8', 1, 90, '#fff6e6');
  const a = pop(f, T('Nói đơn giản')), b = pop(f, T('trừ các khoản') - 2), c = pop(f, T('rồi nhân') - 2);
  ZCHIP(540, 620, 600, 'DOANH THU', '#fff6e6', a, 56); ZCHIP(540, 760, 700, '− CHI PHÍ HỢP LỆ', '#fde3e3', b, 56); ZCHIP(540, 900, 760, '= THU NHẬP TÍNH THUẾ', '#c9f0c0', b, 50); ZCHIP(540, 1040, 600, '× THUẾ SUẤT', '#ffe45e', c, 60); });
// 24. cách 2 tên
V('Cách thứ hai', f => { ZROOM('#d8f0d0', '#8fb89a', 1300); ZCHIP(540, 420, 760, 'CÁCH 2', '#4c9a72', K(f, 'Cách thứ hai'), 90, '#fff6e6'); ZCHIP(540, 700, 640, 'DOANH THU', '#fff6e6', pop(f, T('Cách thứ hai') + 12), 60); ZCHIP(540, 860, 760, '× TỶ LỆ THUẾ SUẤT', '#ffe45e', pop(f, T('nhân với một tỷ lệ') - 2), 56); });
// 25. không cần chứng minh
V('Cách này không cần', f => { ZROOM('#d8f0d0', '#8fb89a', 1300); for (let i = 0; i < 6; i++) { const q = pop(f, T('Cách này không cần') + i * 4); ZRECEIPT(180 + (i % 3) * 360, 700 + Math.floor(i / 3) * 280, 1.4 * q, (i - 2.5) * .08); } const x = pop(f, T('chứng minh từng') - 4); if (x > 0) at(540, 840, x, () => { limb([[-420, -300], [420, 300]], '#e8484c', 40); limb([[420, -300], [-420, 300]], '#e8484c', 40); }); G(540, 420, K(f, 'chứng minh từng'), 'KHÔNG CẦN CHỨNG MINH TỪNG KHOẢN', '#fff0c9', 44); });
// 26. bạn thấy chưa / mười tỷ không nói
V('Bạn thấy chưa', f => { sunburst(f, '#f6b04a', '#f9c66a'); ZBAR(300, 1290, 130, 400, '10 TỶ', 1); ZTI(780, 1280, .85, { expr: 'smug', arms: 'point', f }); big('BẠN THẤY CHƯA', 540, 380, K(f, 'Bạn thấy chưa'), 100, '#fff6e6', -.02); at(300, 560, pop(f, T('Mười tỷ không nói') - 2), () => { ZCLOUD(0, 0, .9, '#fff6e6'); words('ĐÓNG BAO NHIÊU?', 0, 0, 40, INK); limb([[-130, -70], [130, 70]], '#e8484c', 14); }); });
// 27. quyền chọn
V('Nó chỉ nói bạn', f => { ZSKY('#fde7bf', '#f6c47a', 1300, '#c9b58a'); ZFORK(540, 1260, 1.5, 'CÁCH 1', 'CÁCH 2', '#cfeaff', '#c9f0c0', f); big('QUYỀN CHỌN', 540, 420, K(f, 'Nó chỉ nói bạn'), 130, '#c23b3f', -.02); });
// 28. cách nào có lợi hơn
V('Vậy cách nào', f => { ZROOM('#3f3a6c', '#2f2b52', 1300); const t = Math.sin(f * .08) * .12; at(540, 760, 1, () => { box(-24, 0, 48, 420, 12, '#8a5233', 9); limb([[-260, -20 + t * 260], [260, -20 - t * 260]], '#8a909c', 26); ell(0, -10, 34, 34, '#ffd24a', 8); ZCHIP(-260, 90 + t * 260, 300, 'CÁCH 1', '#cfeaff', 1, 56); ZCHIP(260, 90 - t * 260, 300, 'CÁCH 2', '#c9f0c0', 1, 56); }); ZQ(540, 540, 1.3, f); big('CÁCH NÀO LỢI?', 540, 320, K(f, 'Vậy cách nào'), 120, '#fff6e6'); });
// 29. trả lời trung thực
V('Câu trả lời trung thực', f => { sunburst(f, '#7d6bb0', '#8f7fc0'); ZTI(540, 1290, 1.0, { expr: 'flat', arms: 'shrug', f }); big('CHƯA THỂ NÓI', 540, 360, K(f, 'chưa thể nói'), 120, '#fff6e6', -.02); big('CHUNG CHO AI', 540, 540, K(f, 'chung cho mọi', 4), 130, '#ffe45e', .02); });
// 30. chi phí lớn
V('Nếu chi phí của bạn lớn', f => { ZROOM('#cfeaff', '#8fa7b8', 1300); for (let i = 0; i < 14; i++) { const q = pop(f, T('Nếu chi phí của bạn lớn') + i * 2); ZRECEIPT(120 + (i % 7) * 140, 760 + Math.floor(i / 7) * 190, 1.0 * q, (i - 7) * .06); } ZCHIP(540, 460, 700, 'CHI PHÍ LỚN', '#fde3e3', K(f, 'chi phí của bạn lớn'), 70); G(540, 1130, K(f, 'có thể phản ánh', 4), 'CÁCH 1 PHẢN ÁNH ĐÚNG HƠN', '#cfeaff', 48); });
// 31. khó ghi chép
V('Nếu bạn khó ghi chép', f => { ZROOM('#d8f0d0', '#8fb89a', 1300); ZTI(300, 1270, .85, { expr: 'strain', arms: 'flail', f }); for (let i = 0; i < 6; i++) { const q = ((f * 1.3 + i * 30) % 180) / 180; ZRECEIPT(520 + (i % 3) * 170, 1100 - q * 520, 1.0, i * .7 + f * .05); } ZBOOK(800, 1150, .7, f, 4, T('Nếu bạn khó ghi chép')); G(540, 460, K(f, 'khó ghi chép'), 'KHÓ GHI CHÉP CHI PHÍ', '#fff0c9', 56); G(540, 620, K(f, 'cách tính theo doanh thu', 6), 'CÁCH 2 ĐƠN GIẢN HƠN', '#c9f0c0', 54); });
// 32. muốn so sánh
V('Nhưng muốn so sánh', f => { ZROOM('#e9d9b8', '#a8663c', 1300); ZSEARCH(540 + Math.sin(f * .06) * 40, 900, 1.8 * pop(f, T('Nhưng muốn so sánh') - 2), -.2); ZCHIP(540, 440, 760, 'CHI PHÍ THẬT', '#fde3e3', K(f, 'chi phí thật'), 66); ZCHIP(540, 1130, 760, 'TỶ LỆ CỤ THỂ', '#ffe45e', K(f, 'tỷ lệ cụ thể'), 66); });
// 33. một điều quan trọng
V('Và có một điều', f => { box(-300, -300, 1700, 2600, 0, '#c23b3f', 0); sunburst(f, '#c23b3f', '#d95a5e'); big('!', 540, 760, 1 + .08 * Math.sin(f * .3), 600, '#fff6e6'); big('QUAN TRỌNG', 540, 420, K(f, 'quan trọng'), 130, '#ffe45e', -.02); });
// 34. Chính phủ điều chỉnh
V('Luật giao Chính phủ', f => { ZSKY('#cfe3ea', '#e9d9b8', 1250, '#d8d0c0'); ZBLDG(540, 1240, .9 * pop(f, T('Luật giao Chính phủ') - 2), '#3f74b5', 'CHÍNH PHỦ'); ZCHIP(300, 480, 520, 'MỨC DOANH THU', '#fff0c9', K(f, 'điều chỉnh mức', 2), 48); ZCHIP(780, 620, 560, 'THỜI GIAN ÁP DỤNG', '#c9f0c0', K(f, 'và thời gian áp dụng'), 46); });
// 35. mức 10 tỷ có thể điều chỉnh
V('Nghĩa là mức', f => { ZSKY('#cfe3ea', '#fde7bf', 1300, '#b9a37a'); const h = 540 + Math.sin(f * .06) * 140; ZBAR(540, 1290, 150, h, '10 TỶ', 1); for (const d of [-1, 1]) at(540 + d * 200, 1000, 1, () => { limb([[0, 80 * d], [0, -80 * d]], '#e8484c', 22); poly([[-40, -80 * d], [0, -150 * d], [40, -80 * d]], '#e8484c', 6); }); G(540, 380, K(f, 'có thể được'), 'CÓ THỂ ĐIỀU CHỈNH', '#fde3e3', 70); });
// 36. chờ nghị định
V('Hiện nay', f => { ZROOM('#e9d9b8', '#a8663c', 1300); box(100, 1020, 880, 90, 16, '#8a5233', 9); ZDOC(540, 780, 1.1, -.03); words('NGHỊ ĐỊNH', 540, 640, 80, INK, 0); words('HƯỚNG DẪN', 540, 740, 66, INK, 0); const s = K(f, 'Bộ Tài chính'); ZCHIP(540, 460, 900, 'CHỜ NGHỊ ĐỊNH HƯỚNG DẪN', '#ffe45e', s, 54); at(850, 1000, 1, () => { ell(0, 0, 70, 70, '#fff6e6', 10); limb([[0, 0], [Math.cos(f * .1) * 40, Math.sin(f * .1) * 40]], INK, 8); limb([[0, 0], [0, -50]], INK, 8); }); ZTI(190, 1290, .7, { expr: 'flat', arms: 'think', f }); });
// 37. chưa biết chắc
V('Cho nên có những', f => { box(-300, -300, 1700, 2600, 0, '#6a5a8c', 0); sunburst(f, '#5a4c8c', '#6a5a8c'); for (let i = 0; i < 5; i++) ZQ(140 + i * 200, 500 + (i % 2) * 260, .9 + (i % 3) * .2, f + i * 9); big('CHƯA BIẾT CHẮC', 540, 1040, K(f, 'Cho nên có những'), 96, '#fff6e6', -.02); });
// 38. ví dụ: giữ bao lâu
V('Ví dụ', f => { ZROOM('#f6d08a', '#c98a5a', 1300); ZTI(300, 1290, .8, { expr: 'flat', arms: 'think', f }); ZCAL(740, 900, .85, 'GIỮ CÁCH TÍNH', '?', 'BAO LÂU', .04); at(740, 560, pop(f, T('nếu bạn đổi') - 2), () => { box(-60, 0, 120, 100, 14, '#8a909c', 9); ctx.beginPath(); ctx.arc(0, 0, 44, Math.PI, 0); ctx.lineWidth = 18; ctx.strokeStyle = '#4d535e'; ctx.stroke(); }); });
// 39. mục đích
V('Mục đích mà', f => { ZROOM('#d8f0d0', '#8fb89a', 1300); const t = Math.sin(f * .05) * .03; at(540, 800, 1, () => { box(-24, 0, 48, 420, 12, '#8a5233', 9); limb([[-260, 0 - 40 * easeOut(prog(f, T('giảm chi phí') - 8, T('giảm chi phí') + 20))], [260, 40 * easeOut(prog(f, T('giảm chi phí') - 8, T('giảm chi phí') + 20))]], '#8a909c', 26); ell(0, 0, 34, 34, '#ffd24a', 8); }); const e39 = easeOut(prog(f, T('giảm chi phí') - 8, T('giảm chi phí') + 20)); ZCHIP(280, 780 - 40 * e39, 300, 'CHI PHÍ', '#fde3e3', 1, 50); ZCHIP(800, 780 + 40 * e39, 300, 'NHẸ HƠN', '#c9f0c0', 1, 50); G(540, 440, K(f, 'là giảm chi phí'), 'GIẢM CHI PHÍ TUÂN THỦ', '#c9f0c0', 56); ZCHIP(540, 1130, 640, 'DOANH NGHIỆP NHỎ', '#cfeaff', pop(f, T('doanh nghiệp nhỏ') - 2), 56); });
// 40. đồng bộ ngưỡng
V('Và đồng bộ', f => { ZSKY('#cfe3ea', '#fde7bf', 1300, '#b9a37a'); ZBAR(300, 1290, 130, 540, '10 TỶ', pop(f, T('Và đồng bộ') - 2)); ZBAR(780, 1290, 130, 540, '10 TỶ', pop(f, T('kinh doanh với ngưỡng') - 2)); at(540, 760, 1, () => { limb([[-170, 0], [170, 0]], '#e8484c', 22); }); ZCHIP(300, 360, 400, 'CÁ NHÂN', '#fff0c9', K(f, 'Và đồng bộ'), 52); ZCHIP(780, 360, 400, 'DOANH NGHIỆP', '#cfeaff', K(f, 'ngưỡng của doanh nghiệp'), 46); });
// 41. nên làm gì
V('Vậy bạn nên làm gì', f => { sunburst(f, '#4c9a72', '#5aab80'); ZTI(540, 1290, 1.0, { expr: 'smug', arms: 'think', f }); ZQ(780, 520, 1.3 * pop(f, T('Vậy bạn nên làm gì')), f); big('LÀM GÌ?', 540, 380, K(f, 'Vậy bạn nên làm gì'), 170, '#fff6e6', -.03); });
// 42. chưa cần vội
V('Chưa cần vội', f => { ZROOM('#cfeaff', '#8fa7b8', 1300); ZTI(540, 1290, .95, { expr: 'happy', arms: 'hang', f }); big('CHƯA CẦN VỘI', 540, 400, K(f, 'Chưa cần vội'), 120, '#fff6e6', -.02); big('ĐỔI GÌ CẢ', 540, 580, K(f, 'bất cứ điều gì'), 140, '#ffe45e', .02); });
// 43. xem lại doanh thu
V('Hãy xem lại', f => { ZROOM('#e9d9b8', '#a8663c', 1300); ZBOOK(540, 960, 1.9, f, 6, T('Hãy xem lại')); at(850, 700, pop(f, T('doanh thu của năm nay') - 2), () => { ell(0, 0, 70, 70, '#ffd24a', 9); words('DT', 0, 4, 48, INK); }); G(540, 440, K(f, 'Hãy xem lại'), 'XEM LẠI DOANH THU', '#fff0c9', 66); });
// 44. ghi chép chi phí
V('và ghi chép chi phí', f => { ZROOM('#e9d9b8', '#a8663c', 1300); ZBOOK(540, 960, 1.9, f, 6, T('và ghi chép chi phí') - 20); for (let i = 0; i < 3; i++) { const q = pop(f, T('cho rõ ràng') + i * 8); ZCHIP(1040 - 200, 640 + i * 150, 180, '✔', '#c9f0c0', q * .6, 70, '#2c8a50'); } G(540, 440, K(f, 'và ghi chép chi phí'), 'GHI CHI PHÍ RÕ RÀNG', '#c9f0c0', 62); });
// 45. chờ nghị định hoặc hỏi cơ quan thuế
V('Rồi chờ nghị định', f => { ZSKY('#cfe3ea', '#e9d9b8', 1300, '#b9a37a'); at(300, 1240, pop(f, T('Rồi chờ nghị định') - 2), () => { box(-170, -330, 340, 330, 14, '#c9d3e0', 10); for (let i = 0; i < 4; i++) box(-130 + (i % 2) * 140, -290 + Math.floor(i / 2) * 120, 100, 90, 10, '#fff6e6', 7); box(-190, -400, 380, 90, 14, '#3f74b5', 10); words('CƠ QUAN THUẾ', 0, -354, 40, '#fff6e6'); }); ZTI(760, 1280, .85, { expr: 'happy', arms: 'wave', f }); G(540, 460, K(f, 'Rồi chờ nghị định'), 'CHỜ NGHỊ ĐỊNH', '#fff0c9', 66); G(540, 620, K(f, 'hỏi cơ quan thuế'), 'HOẶC HỎI CƠ QUAN THUẾ', '#c9f0c0', 50); });
// 46. lưu ý cuối
V('Một lưu ý cuối', f => { ZROOM('#c9d3e0', '#8a909c', 1300); ZDOC(540, 880, 1.6 * pop(f, T('Một lưu ý cuối') - 2), .02); words('LƯU Ý', 540, 640, 120, '#c23b3f', 0); words('KHÔNG PHẢI', 540, 820, 74, INK, 0); words('TƯ VẤN THUẾ', 540, 940, 74, INK, 0); });
// 47. kết: mười tỷ không phải miễn thuế
V('Mười tỷ không phải', f => { ZSKY('#7d6bb0', '#c9a6d8', 1300, '#8a6aa0'); ZBAR(540, 1290, 150, 600, '10 TỶ', 1); ZSTAMP(540, 800, K(f, 'Mười tỷ không phải'), 'MIỄN THUẾ', '#2c8a50', .06); const q = easeOut(prog(f, T('không phải mức miễn') + 4, T('không phải mức miễn') + 18)); if (q > 0) at(540, 800, 1, () => { limb([[-300 * q, -110 * q], [300 * q, 110 * q]], '#e8484c', 34); limb([[300 * q, -110 * q], [-300 * q, 110 * q]], '#e8484c', 34); }); });
// 48. ranh giới
V('Nó chỉ là ranh giới', f => { ZSKY('#fde7bf', '#f6c47a', 1300, '#c9b58a'); const g = pop(f, T('Nó chỉ là ranh giới') - 2); at(540, 1250, g, () => { box(-420, -520, 40, 520, 8, '#fff6e6', 9); box(380, -520, 40, 520, 8, '#fff6e6', 9); box(-420, -520, 840, 70, 16, '#2f2430', 9); for (let i = 0; i < 7; i++) box(-380 + i * 112, -450, 56, 20, 4, i % 2 ? '#fff6e6' : '#e8484c', 0); words('10 TỶ', 0, -484, 64, '#ffe45e'); }); big('RANH GIỚI', 540, 330, K(f, 'là ranh giới', 2), 150, '#c23b3f', -.03); ZTI(540, 1270, .55, { expr: 'smug', arms: 'point', f }); });
// 49. quyền chọn cách tính
V('từ đó bạn được quyền', f => { ZSKY('#fde7bf', '#f6c47a', 1300, '#c9b58a'); ZFORK(540, 1260, 1.5, 'CÁCH 1', 'CÁCH 2', '#cfeaff', '#c9f0c0', f); big('QUYỀN CHỌN', 540, 380, K(f, 'từ đó bạn được quyền'), 130, '#fff6e6', -.02); big('CÁCH TÍNH', 540, 540, K(f, 'từ đó bạn được quyền', 24), 120, '#ffe45e', .02); });

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); const L = 'Luật 33/2026/QH16'; ZSRC(f, T('Ngày hai mươi') - 3, T('Vậy ngưỡng đó'), L); ZSRC(f, T('Luật ghi') - 3, T('Cách thứ nhất'), L); ZSRC(f, T('Luật giao Chính phủ') - 3, T('Ví dụ'), L); }]; });
film(SHOTS, [T('Ngày hai mươi') - 3, T('Cách thứ nhất') - 3, T('Vậy cách nào') - 3, T('Hiện nay') - 3, T('Vậy bạn nên làm gì') - 3, T('Mười tỷ không phải') - 3]);
