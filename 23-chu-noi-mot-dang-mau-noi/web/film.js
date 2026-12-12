const SKN = '#f6c9a0';
const arrowTo = (x1, y1, x2, y2, col = '#e8484c', w = 22) => {
  limb([[x1, y1], [x2, y2]], col, w);
  const a = Math.atan2(y2 - y1, x2 - x1), L = 70;
  poly([[x2 + Math.cos(a) * 30, y2 + Math.sin(a) * 30], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6);
};
// One big cartoon eye. look/lookY in -1..1, blink 0..1.
function bigEye(x, y, s, { look = 0, lookY = 0, blink = 0, iris = '#7a4a2a', wide = 1 } = {}) {
  at(x, y, s, () => {
    ell(0, 0, 150 * wide, 110 * wide, '#ffffff', 9);
    if (blink > .5) { ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(0, 46, 150, 0); paint(null, 12); return; }
    const px = look * 58, py = lookY * 36;
    ell(px, py, 62, 62, iris, 7); ell(px, py, 30, 30, INK, 0); ell(px + 18, py - 20, 13, 13, '#fff', 0);
  });
}
const blinkAt = f => ((f % 110) > 104) ? 1 : 0;

// Video 23: Stroop effect. Frames locked to work/phrases.json (4511 frames).
const COL = { 'ĐỎ': '#e03a3e', 'XANH': '#2f6fcf', 'VÀNG': '#f0b800', 'TÍM': '#7d3fb8' };
const wordCard = (x, y, s, w, col, { on = 0, dim = 0 } = {}) => { ctx.globalAlpha = dim ? .35 : 1; at(x, y, s, () => { box(-150, -85, 300, 170, 26, '#fff6e6', on ? 12 : 8); if (on) { ctx.beginPath(); ctx.roundRect(-164, -99, 328, 198, 34); ctx.lineWidth = 8; ctx.strokeStyle = '#ffe45e'; ctx.stroke(); } big(w, 0, 6, 1, 96, COL[col] || col); }); ctx.globalAlpha = 1; };
const slots5 = [[200, 760], [540, 760], [880, 760], [370, 980], [710, 980]];
const slots6 = [[200, 760], [540, 760], [880, 760], [200, 980], [540, 980], [880, 980]];
const R1 = [['ĐỎ', 'ĐỎ'], ['XANH', 'XANH'], ['VÀNG', 'VÀNG'], ['TÍM', 'TÍM'], ['ĐỎ', 'ĐỎ']];
const R2 = [['XANH', 'ĐỎ'], ['ĐỎ', 'VÀNG'], ['TÍM', 'XANH'], ['VÀNG', 'TÍM'], ['XANH', 'VÀNG']];
const R3 = [['VÀNG', 'XANH'], ['TÍM', 'ĐỎ'], ['ĐỎ', 'TÍM'], ['XANH', 'VÀNG'], ['TÍM', 'XANH'], ['VÀNG', 'ĐỎ']];
const cards = (f, list, slots, t0, beats, sB) => list.forEach(([w, c], i) => { const on = beats.filter(b => f >= b).length - 1 === i; wordCard(slots[i][0], slots[i][1], pop(f, t0 + i * 4), w, c, { on }); });
const ring = (f, a, b, x, y, r = 130) => { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + prog(f, a, b) * TAU); ctx.lineWidth = 26; ctx.strokeStyle = '#ffe45e'; ctx.lineCap = 'round'; ctx.stroke(); };
const stage = (f, c1, c2) => sunburst(f, c1, c2);
const bolt = (x, y, s, col = '#ffe45e') => at(x, y, s, () => poly([[20, -90], [-50, 10], [0, 10], [-20, 90], [50, -10], [0, -10]], col, 8));
const eyeI = (x, y, s) => at(x, y, s, () => { ell(0, 0, 90, 60, '#fff', 8); ell(0, 0, 32, 32, '#7a4a2a', 6); ell(0, 0, 14, 14, INK, 0); });

film([
  [0, f => { const cam = zoom(f, 0, 271, 1.0, 1.06, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 260, pop(f, 4), f < 83 ? ['MÌNH SẼ CHO BẠN', 'XEM VÀI TỪ'] : f < 196 ? ['ĐỌC TO MÀU CỦA CHỮ'] : ['KHÔNG ĐỌC CHỮ!'], f < 83 ? 84 : 72);
    wordCard(540, 900, 1.6 * pop(f, 12), f < 132 ? 'ĐỎ' : 'ĐỎ', f < 196 ? '#2f6fcf' : '#2f6fcf');
    if (f >= 132 && f < 196) arrowTo(540, 1200, 540, 1060, '#e8484c', 18);
    if (f >= 196) big('✖', 780, 760, pop(f, 198), 170, '#e8484c', .05);
    TI(540, 1560, .8, { expr: 'smug', arms: 'point', f });
  }); }],
  [271, f => { const cam = zoom(f, 271, 451, 1.0, 1.06, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 260, pop(f, 275), f < 328 ? ['LƯỢT ĐẦU'] : f < 398 ? ['SẴN SÀNG CHƯA?'] : ['BẮT ĐẦU!'], 110);
    TI(540, 1300, 1.5, { expr: f < 398 ? 'smug' : 'happy', arms: f < 398 ? 'hips' : 'wave', f }); if (f >= 398) big('3 2 1', 540, 700, pop(f, 400), 200, '#ffe45e', -.04);
  }); }],
  [451, f => { const cam = zoom(f, 451, 747, 1.0, 1.03, 540, 900); stage(f, '#4c9a72', '#5aab80'); view(cam, 1, () => {
    sign(540, 260, pop(f, 455), f < 620 ? ['ĐỌC TO MÀU CHỮ'] : ['ĐỌC XONG CHƯA?'], 90);
    cards(f, R1, slots5, 440, [451, 482, 524, 564, 603]);
    TI(540, 1560, .7, { expr: 'smug', arms: 'hang', f });
  }); }],
  [747, f => { const cam = zoom(f, 747, 996, 1.0, 1.06, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 260, pop(f, 750), f < 792 ? ['DỄ CHỨ?'] : ['CHỮ KHỚP MÀU'], 110);
    wordCard(300, 820, 1.3 * pop(f, 794), 'ĐỎ', 'ĐỎ'); wordCard(780, 820, 1.3 * pop(f, 842), 'XANH', 'XANH'); if (f >= 894) big('AI CŨNG LÀM ĐƯỢC', 540, 1240, pop(f, 896), 80, '#fff0c9', -.03);
    NA(540, 1650, .6, { expr: 'happy', arms: 'wave', f });
  }); }],
  [996, f => { const cam = zoom(f, 996, 1357, 1.0, 1.05, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 260, pop(f, 1000), f < 1190 ? ['LƯỢT HAI'] : ['CHỮ NÓI MỘT ĐẰNG', 'MÀU NÓI MỘT NẺO'], f < 1190 ? 120 : 80);
    if (f >= 1086) wordCard(540, 900, 1.5, 'XANH', '#e03a3e'); if (f >= 1086 && f < 1190) arrowTo(540, 1180, 540, 1050, '#ffe45e', 18);
    TI(540, 1560, .8, { expr: 'think', arms: 'think', f });
  }); }],
  [1357, f => { const cam = zoom(f, 1357, 1651, 1.0, 1.03, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 260, pop(f, 1361), f < 1520 ? ['ĐỌC TO MÀU CHỮ'] : ['ĐỌC XONG CHƯA?'], 90);
    cards(f, R2, slots5, 1347, [1357, 1390, 1428, 1468, 1508]);
    TI(540, 1560, .7, { expr: 'strain', arms: 'hang', f });
  }); }],
  [1651, f => { const cam = zoom(f, 1651, 1919, 1.0, 1.06, 540, 900); stage(f, '#e8484c', '#f06a6e'); shake(cam, f, 1654, 10); view(cam, 1, () => {
    sign(540, 250, pop(f, 1655), f < 1740 ? ['NÃO BỊ CUỐN VÀO?'] : ['MIỆNG MUỐN ĐỌC CHỮ'], 84);
    wordCard(540, 760, 1.5, 'XANH', '#e03a3e');
    if (f >= 1789) { sign(300, 1150, pop(f, 1792), ['ĐỌC', '"XANH"'], 70, { fill: '#ffb5b5' }); } if (f >= 1842) { sign(780, 1150, pop(f, 1845), ['NÓI', '"ĐỎ"'], 70, { fill: '#9fe8b0' }); }
    TI(540, 1700, .55, { expr: 'strain', arms: 'flail', f });
  }); }],
  [1919, f => { const cam = zoom(f, 1919, 2226, 1.0, 1.05, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 1923), f < 2004 ? ['HIỆU ỨNG STROOP'] : ['JOHN RIDLEY STROOP'], f < 2004 ? 90 : 72);
    at(540, 800, 1, () => { box(-260, -180, 520, 360, 24, '#f2e9d0', 9); big('STROOP', 0, -90, 1, 100, INK); big('EFFECT', 0, 20, 1, 80, '#a8663c'); });
    if (f >= 2102) big('1935', 540, 1180, pop(f, 2104, 6), 260, '#e8484c', -.04);
  }); }],
  [2226, f => { const cam = zoom(f, 2226, 2568, 1.0, 1.04, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2230), f < 2299 ? ['VÌ SAO TA BỊ RỐI?'] : ['ĐỌC CHỮ = TỰ ĐỘNG'], 84);
    if (f >= 2299) { bolt(300, 800, 3.2 * pop(f, 2300)); at(780, 800, 1.2, () => { eyeI(0, 0, 2.2); }); arrowTo(780, 1000, 340, 1000, '#e8484c', 14); big('KHÔNG CẦN CỐ', 540, 1240, pop(f, 2505), 80, '#fff0c9', -.03); }
    TI(540, 1700, .55, { expr: 'happy', arms: 'wave', f });
  }); }],
  [2568, f => { const cam = zoom(f, 2568, 3025, 1.0, 1.04, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 250, pop(f, 2572), f < 2676 ? ['GỌI TÊN MÀU', 'CẦN CHÚ Ý'] : f < 2886 ? ['HAI VIỆC CHẠY CÙNG LÚC'] : ['HẬU QUẢ'], f < 2676 ? 84 : 70);
    if (f < 2676) { wordCard(540, 900, 1.5, 'ĐỎ', '#e03a3e'); ring(f, 2580, 2670, 540, 1250, 80); }
    else if (f < 2886) { sign(260, 780, pop(f, 2680), ['ĐỌC CHỮ', '"XANH"'], 64, { fill: '#ffb5b5' }); sign(820, 780, pop(f, 2700), ['NÓI MÀU', '"ĐỎ"'], 64, { fill: '#9fe8b0' }); arrowTo(260, 930, 480, 1110, '#e8484c', 14); arrowTo(820, 930, 600, 1110, '#4c9a72', 14); at(540, 1250, 2, () => { ell(0, 0, 90, 70, '#f4a6b8', 8); }); big('?', 540, 1250, 1, 150, INK); }
    else { big('CHẬM LẠI', 540, 760, pop(f, 2888), 130, '#fff0c9', -.03); if (f >= 2947) big('NÓI NHẦM', 540, 980, pop(f, 2949), 130, '#ffe45e', .03); TI(540, 1600, .8, { expr: 'sad', arms: 'shrug', f }); }
  }); }],
  [3025, f => { const cam = zoom(f, 3025, 3247, 1.0, 1.05, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    sign(540, 260, pop(f, 3029), f < 3116 ? ['LƯỢT BA', 'KHÓ HƠN'] : ['ĐỔI THỨ TỰ', 'VÀ TĂNG TỐC'], 90);
    TI(540, 1300, 1.5, { expr: f < 3116 ? 'smug' : 'strain', arms: 'hips', f }); big('NHANH LÊN!', 540, 700, pop(f, 3182), 130, '#ffe45e', -.04);
  }); }],
  [3247, f => { const cam = zoom(f, 3247, 3578, 1.0, 1.03, 540, 900); stage(f, '#e8484c', '#f06a6e'); view(cam, 1, () => {
    sign(540, 260, pop(f, 3251), f < 3450 ? ['ĐỌC TO MÀU CHỮ'] : ['ĐỌC XONG CHƯA?'], 90);
    cards(f, R3, slots6, 3240, [3247, 3276, 3314, 3352, 3390, 3430]);
    TI(540, 1560, .7, { expr: 'strain', arms: 'hang', f });
  }); }],
  [3578, f => { const cam = zoom(f, 3578, 3820, 1.0, 1.06, 540, 900); stage(f, '#6fb0d8', '#82c0e4'); view(cam, 1, () => {
    sign(540, 250, pop(f, 3582), f < 3631 ? ['NHANH QUÁ DỄ VẤP'] : f < 3672 ? ['ĐÚNG KHÔNG?'] : ['ĐỪNG BUỒN'], 84);
    TI(300, 1350, 1.3, { expr: f < 3672 ? 'sad' : 'happy', arms: 'shrug', f }); NA(800, 1350, 1.3, { expr: f >= 3713 ? 'wink' : 'smug', arms: f >= 3713 ? 'wave' : 'hips', f });
    if (f >= 3713) big('AI CŨNG VẬY', 540, 760, pop(f, 3715), 110, '#fff0c9', -.03);
  }); }],
  [3820, f => { const cam = zoom(f, 3820, 4145, 1.0, 1.05, 540, 900); stage(f, '#f6b04a', '#f9c66a'); view(cam, 1, () => {
    sign(540, 250, pop(f, 3824), f < 3883 ? ['CHI TIẾT THÚ VỊ'] : ['TRẺ CHƯA BIẾT ĐỌC', 'KHÔNG BỊ RỐI'], f < 3883 ? 90 : 72);
    TI(540, 1480, .85, { expr: 'happy', arms: 'wave', f });
    if (f >= 3883) { at(540, 900, 1.5, () => { box(-190, -90, 380, 180, 26, '#fff6e6', 8); }); limb([[360, 880], [430, 920], [480, 870], [560, 930], [620, 880]], '#e03a3e', 12); }
    if (f >= 4013) big('CHỈ LÀ NÉT VẼ', 540, 1150, pop(f, 4015), 90, '#7a4a2a', -.03);
  }); }],
  [4145, f => { const cam = zoom(f, 4145, 4511, 1.0, 1.06, 540, 900); stage(f, '#7d6bb0', '#8f7fc0'); view(cam, 1, () => {
    sign(540, 250, pop(f, 4149), f < 4285 ? ['KHÔNG CÓ VIỆC ĐỌC', 'NÀO TỰ CHẠY'] : f < 4446 ? ['ĐỌC ĐÃ QUEN'] : ['KHÔNG THỂ TẮT'], 80);
    if (f >= 4285) { wordCard(540, 800, 1.5, 'XANH', '#e03a3e'); eyeI(540, 1150, 1.5); if (f >= 4446) { ctx.globalAlpha = 1; big('✖', 540, 1150, pop(f, 4448), 300, '#e8484c', .05); } }
    else TI(540, 1300, 1.4, { expr: 'smug', arms: 'cross', f });
  }); }],
], [271, 747, 996, 1651, 2226, 3025, 3578, 4145]);
