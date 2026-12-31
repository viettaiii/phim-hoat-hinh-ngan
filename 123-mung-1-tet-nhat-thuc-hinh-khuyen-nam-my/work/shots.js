const TOTAL = 2756;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 140 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 132 : 136); if (l2) ctx.fillText(l2, 44, 198); ctx.restore(); } };
const ZSKYN = (f, top = '#14183f', bot = '#3d3a78') => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 26; i++) { const x = rnd(i * 3 + 1) * 1080, y = rnd(i * 3 + 2) * 1250; ZSTAR(x, y, 7 + rnd(i) * 7, f, i); } };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSUN = (x, y, s, f, ring = 1, mx = 5) => at(x, y, s, () => { for (let i = 0; i < 18; i++) { const a = i * TAU / 18 + f * .004, r2 = 168 + 12 * Math.sin(f * .2 + i); limb([[Math.cos(a) * 138, Math.sin(a) * 138], [Math.cos(a) * r2, Math.sin(a) * r2]], '#ffd24a', 11); } ell(0, 0, 120, 120, '#ffd24a', 9); if (ring) ell(mx, -3, 110, 110, '#2b3050', 8); });
const ZMOON = (x, y, s, col = '#d8d4e0') => at(x, y, s, () => { ell(0, 0, 110, 110, col, 9); ell(-34, -22, 20, 16, 'rgba(0,0,0,.12)', 0); ell(30, 28, 26, 20, 'rgba(0,0,0,.12)', 0); ell(40, -40, 12, 10, 'rgba(0,0,0,.12)', 0); });
const ZEARTH = (x, y, s, night = 1, vn = 0, rot = 0) => at(x, y, s, () => { ell(0, 0, 300, 300, '#4f93c9', 12); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 292, 0, TAU); ctx.clip(); ell(-120, -90, 110, 70, '#7cc47a', 6); ell(-90, 60, 70, 110, '#7cc47a', 6); ell(120, -40, 100, 60, '#7cc47a', 6); ell(160, 90, 60, 40, '#7cc47a', 6); if (night) { ctx.fillStyle = 'rgba(14,16,50,.62)'; ctx.fillRect(10, -300, 300, 600); } ctx.restore(); ell(-110, -110, 50, 36, 'rgba(255,255,255,.3)', 0, -.6); if (vn) { ell(130, -30, 18, 18, '#e8484c', 6); } }, rot);
const ZCALP = (x, y, s, head, num, sub, hc = '#c23b3f') => at(x, y, s, () => { box(-300, -260, 600, 520, 26, '#fff6e6', 11); box(-300, -260, 600, 100, 26, hc, 11); words(head, 0, -208, 62, '#fff6e6'); words(num, 0, -20, num.length > 4 ? 130 : 220, INK); if (sub) words(sub, 0, 170, 42, '#5a4a6a'); });
const ZCLOCK = (x, y, s, txt, col = '#14183f', fg = '#9dffb0') => at(x, y, s, () => { box(-330, -120, 660, 240, 30, col, 12); words(txt, 0, 6, 150, fg); });
const ZPAWN = (x, y, s, col, f = 0) => at(x, y, s, () => { box(-52, -170, 104, 170, 40, col, 9); ell(0, -230, 56, 56, SKIN, 9); ell(0, -258, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232, 5, 6, INK, 0); limb([[-16, -206], [0, -196], [16, -206]], INK, 5); limb([[-40, -130], [-70, -200 - 10 * Math.sin(f * .15)]], col, 18); });
const ZMAP = (f) => { box(-300, -300, 1700, 2600, 0, '#5aa0d4', 0); for (let i = 0; i < 10; i++) limb([[-100, 300 + i * 120], [1200, 300 + i * 120]], 'rgba(255,255,255,.12)', 4); poly([[660, 640], [860, 600], [1000, 720], [980, 960], [900, 1160], [800, 1260], [750, 1100], [690, 880]], '#8cc86a', 10); ell(160, 1180, 90, 50, '#8cc86a', 6); ell(330, 700, 60, 40, '#8cc86a', 6); };
const ZCHAIR = (x, y, s, col = '#a8663c') => at(x, y, s, () => { box(-70, -150, 140, 150, 14, col, 9); box(-80, -10, 160, 30, 8, col, 9); limb([[-60, 20], [-60, 130]], col, 16); limb([[60, 20], [60, 130]], col, 16); });
const ZFLOWER = (x, y, s, rot = 0) => at(x, y, s, () => { for (let i = 0; i < 5; i++) { const a = i * TAU / 5; ell(Math.cos(a) * 28, Math.sin(a) * 28, 22, 22, '#ffd24a', 6); } ell(0, 0, 14, 14, '#c23b3f', 4); }, rot);

const ZCITY2 = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, '#141a46'); g.addColorStop(1, '#4a3f80'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 8; i++) { const x = -60 + i * 140, h = 300 + rnd(i + 3) * 460; box(x, 1250 - h, 128, h + 300, 6, i % 2 ? '#3a3568' : '#2c2858', 8); for (let k = 0; k < 12; k++) { const wx = x + 18 + (k % 3) * 36, wy = 1250 - h + 26 + Math.floor(k / 3) * 54; if (rnd(i * 20 + k) < .6) box(wx, wy, 24, 34, 4, '#ffe9a0', 0); } } ell(160, 220, 40, 40, '#e8e4f0', 0); box(-300, 1250, 1700, 900, 0, '#4a4478', 8); };
const ZSKYD = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#5aa8e0'); g.addColorStop(1, '#d8f0f8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (const [x, y, s] of [[640, 520, 1], [960, 800, .8]]) at(x + Math.sin(f * .02 + x) * 20, y, s, () => { for (const [dx, dy, r] of [[-60, 10, 50], [0, -20, 64], [60, 10, 48]]) ell(dx, dy, r, r * .75, '#fff6e6', 0); }); box(-300, 1250, 1700, 900, 0, '#b9d98a', 8); };
const bar = (x, y, w, h, p, col = '#e8484c') => { box(x - w / 2, y - h / 2, w, h, h / 2, '#fff6e6', 8); if (p > .02) box(x - w / 2 + 4, y - h / 2 + 4, (w - 8) * Math.min(1, p), h - 8, (h - 8) / 2, col, 0); };

// ---------- cảnh ----------
// 1. móc: mặt trời đeo nhẫn
V(0, f => {
  ZSKYN(f);
  const s = 1 + .03 * Math.sin(f * .3);
  ZSUN(600, 800, 1.5, f, 1, 6 + 4 * Math.sin(f * .1));
  big('MẶT TRỜI', 540, 330, s, 170, '#fff6e6', -.03);
  big('ĐEO NHẪN', 540, 520, s, 150, '#ffe45e', .02);
  TI(150, 1330, .8, { expr: 'shock', arms: 'hang', f });
  const q = pop(f, 60); if (q > 0) at(840, 1110, q, () => { ell(0, 0, 90, 90, 'rgba(255,224,90,0)', 0); words('?', 0, 0, 220, '#ffe45e', 22); });
});
// 2. nhưng không phải Việt Nam
V(112, f => {
  ZSKYN(f, '#0e1030', '#2a2a60');
  ZEARTH(540, 760, 1.3, 1, 1, .1 * Math.sin(f * .03));
  at(790, 560, pop(f, 118), () => { box(-250, -60, 500, 120, 24, '#fff6e6', 10); words('VIỆT NAM', 0, 6, 74, INK); });
  big('✖', 790, 800, pop(f, 126), 200, '#e8484c');
  G(540, 300, K(f, 112, 2), 'KHÔNG PHẢI VIỆT NAM', '#fde3e3', 58);
  TI(240, 1330, .9, { expr: 'sad', arms: 'shrug', f });
});
// 3. bảng NASA: 6/2/2027
V(160, f => {
  ZROOM('#e8e2f6', '#a899c8', 1300);
  ZCALP(540, 760, 1.15 * pop(f, 164), 'LỊCH', '6/2/2027', 'nhật thực hình khuyên');
  ZSUN(850, 1120, .8, f, 1);
  G(540, 330, K(f, 160, 4), 'BẢNG NASA GHI', '#fff6e6', 62);
  ZSRC(f, 160, 339, 'Nguồn: NASA');
});
// 4. mùng 1 Tết cũng rơi vào ngày 6/2
V(339, f => {
  ZROOM('#c9342f', '#7a1f25', 1300);
  for (let i = 0; i < 6; i++) ZFLOWER(120 + i * 170, 1150 + (i % 2) * 50, 1.2, i);
  ZCALP(540, 780, 1.15 * pop(f, 343), 'TẾT ĐINH MÙI', 'MÙNG 1', '= 6/2', '#a8201f');
  G(540, 330, K(f, 339, 4), 'CÙNG MỘT NGÀY', '#ffe45e', 66);
});
// 5. trùng ngày nhưng khác chỗ nhìn
V(429, f => {
  ZSKYN(f, '#1a2050', '#4a4a88');
  ZEARTH(540, 840, 1.15, 1, 1);
  at(300, 560, pop(f, 436), () => { ZSUN(0, 0, .5, f, 1); }); at(790, 560, pop(f, 460), () => { ZMOON(0, 0, .5, '#6a6a8a'); });
  limb([[330, 640], [330, 840]], '#ffe45e', 10); limb([[800, 640], [800, 790]], '#ffe45e', 10);
  G(540, 330, K(f, 429, 3), 'TRÙNG NGÀY, KHÁC CHỖ', '#fff6e6', 58);
  TI(240, 1330, .85, { expr: 'smug', arms: 'think', f });
});
// 6. bóng Mặt Trăng đi qua nam Thái Bình Dương, nam Nam Mỹ
V(500, f => {
  ZMAP(f);
  const p = prog(f, 506, 650), sx = lerp(90, 800, p), sy = lerp(900, 900, p) + Math.sin(p * 6) * 40;
  limb([[90, 900], [800, 900]], 'rgba(255,255,255,.5)', 8);
  ctx.save(); ctx.globalAlpha = .6; ell(sx, sy, 130, 70, '#14183f', 0); ctx.globalAlpha = 1; ctx.restore();
  ZMOON(sx, sy - 300, .55, '#e0dcea');
  G(400, 480, K(f, 506, 4), 'NAM THÁI BÌNH DƯƠNG', '#fff6e6', 50);
  G(760, 1250, K(f, 597, 4), 'NAM MỸ (PHẦN NAM)', '#c9f0c0', 50);
  TI(180, 1330, .8, { expr: 'flat', arms: 'point', f });
  ZSRC(f, 500, 890, 'Nguồn: NASA');
});
// 7. 14:08 giờ quốc tế
V(656, f => {
  ZROOM('#1d2350', '#2c2f68', 1300);
  ZCLOCK(540, 700, 1.3 * pop(f, 660), '14:08');
  G(540, 400, K(f, 656, 4), 'BẢNG BẮT ĐẦU TỪ', '#fff6e6', 58);
  G(540, 1010, K(f, 689, 4), 'GIỜ QUỐC TẾ', '#ffe45e', 66);
  ZEARTH(540, 1190, .3, 0, 0);
  ZSRC(f, 656, 745, 'Nguồn: NASA');
});
// 8. cộng 7 tiếng = 21:08 giờ Việt Nam
V(745, f => {
  ZROOM('#1d2350', '#2c2f68', 1300);
  ZCLOCK(540, 540, 1.0, '14:08', '#14183f', '#a8b0d8');
  const a = pop(f, 758); at(540, 790, a, () => { limb([[0, -60], [0, 60]], '#ffe45e', 18); poly([[-50, 50], [50, 50], [0, 110]], '#ffe45e', 6); });
  G(800, 790, pop(f, 750), '+7 TIẾNG', '#ffe45e', 66);
  ZCLOCK(540, 1050, 1.3 * pop(f, 790), '21:08', '#14183f', '#9dffb0');
  G(540, 340, K(f, 745, 4), 'GIỜ VIỆT NAM', '#fff6e6', 66);
  const q = pop(f, 846); if (q > 0) G(540, 1280, q, '= 9 GIỜ TỐI', '#fff6e6', 66);
});
// 9. bóng chạm Trái Đất, Việt Nam đã vào đêm
V(890, f => {
  ZCITY2(f);
  ZEARTH(540, 720, 1.2, 1, 1);
  at(790, 440, pop(f, 945), () => { box(-250, -60, 500, 120, 24, '#fff6e6', 10); words('VIỆT NAM: ĐÊM', 0, 6, 62, INK); });
  const [mx, my] = [lerp(-80, 330, prog(f, 892, 940)), lerp(300, 540, prog(f, 892, 940))]; ZMOON(mx, my, .5, '#e0dcea');
  TI(240, 1330, .85, { expr: 'smug', arms: 'hold', f });
});
// 10. SUY LUẬN
V(994, f => {
  ZROOM('#ece0f8', '#b8a8d8', 1300);
  const s = pop(f, 998, 8);
  at(540, 700, s, () => { box(-420, -150, 840, 300, 30, '#fff6e6', 14); ctx.save(); ctx.strokeStyle = '#c23b3f'; ctx.lineWidth = 14; ctx.strokeRect(-390, -120, 780, 240); ctx.restore(); words('SUY LUẬN', 0, 8, 130, '#c23b3f'); }, -.05);
  G(540, 1040, K(f, 1054, 2), 'TỪ MÚI GIỜ, KHÔNG PHẢI', '#fff6e6', 50);
  G(540, 1130, K(f, 1062, 2), 'CÂU BẢNG NASA GHI', '#ffe45e', 56);
  TI(250, 1330, .8, { expr: 'smug', arms: 'point', f });
});
// 11. vì sao hình khuyên, không tối hẳn
V(1109, f => {
  ZSKYN(f, '#14183f', '#3d3a78');
  ZSUN(300, 770, .85, f, 1); at(780, 770, 1, () => { ell(0, 0, 130, 130, '#14183f', 10); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; limb([[Math.cos(a) * 150, Math.sin(a) * 150], [Math.cos(a) * 190, Math.sin(a) * 190]], 'rgba(255,210,74,.35)', 8); } });
  G(300, 520, K(f, 1109, 3), 'HÌNH KHUYÊN', '#ffe45e', 58); G(780, 520, K(f, 1130, 3), 'TỐI HẲN', '#fff6e6', 58);
  words('?', 540, 700, 150, '#ffe45e', 24);
  TI(540, 1330, .9, { expr: 'strain', arms: 'think', f });
});
// 12. Mặt Trăng lúc gần lúc xa
V(1233, f => {
  ZROOM('#16193f', '#262a5c', 1300);
  const p = .5 + .5 * Math.sin((f - 1233) * .05);
  ell(200, 700, 20, 20, '#4f93c9', 5);
  const mx = lerp(360, 760, p), sz = lerp(1.5, .6, p);
  limb([[220, 700], [mx - 100 * sz, 700]], 'rgba(255,255,255,.4)', 6);
  ZMOON(mx, 700, sz);
  G(540, 360, K(f, 1233, 3), 'LÚC GẦN, LÚC XA', '#fff6e6', 62);
  G(560, 1140, K(f, 1309, 3), 'XA THÌ NHÌN NHỎ HƠN', '#ffe45e', 58);
  TI(260, 1330, .85, { expr: 'happy', arms: 'point', f });
});
// 13. che không hết, chừa vòng sáng
V(1350, f => {
  ZSKYN(f);
  const k = prog(f, 1350, 1400);
  ZSUN(540, 780, 2.0, f, 0);
  at(lerp(-200, 545, k), lerp(500, 777, k), 2.0 * .92, () => ell(0, 0, 120, 120, '#2b3050', 9));
  G(540, 360, K(f, 1350, 3), 'CHE KHÔNG HẾT', '#fff6e6', 66);
  const q = pop(f, 1406); if (q > 0) G(540, 1180, q, 'CHỪA MỘT VÒNG SÁNG', '#ffe45e', 60);
});
// 14. tỉ số 0,92
V(1463, f => {
  ZROOM('#e6e0f6', '#a899c8', 1300);
  at(300, 780, 1, () => { ZSUN(0, 0, 1.0, f, 0); }); const m = pop(f, 1500); ZMOON(800, 780, 1.0 * Math.max(.01, m) * .92 / .92, '#8a86a0');
  limb([[540, 780], [540, 780]], INK, 2);
  G(300, 480, K(f, 1523, 3), 'MẶT TRỜI', '#ffe45e', 54); G(800, 480, K(f, 1523, 3), 'MẶT TRĂNG', '#fff6e6', 54);
  const b = pop(f, 1553); if (b > 0) at(540, 960, b, () => { box(-330, -100, 660, 200, 34, '#fff6e6', 12); words('0,92', 0, 8, 150, INK); });
  TI(540, 1330, .65, { expr: 'smug', arms: 'think', f });
  ZSRC(f, 1463, 1603, 'Nguồn: NASA');
});
// 15. 92% phần trăm, không đủ che hết
V(1603, f => {
  ZSKYN(f, '#14183f', '#3d3a78');
  ZSUN(540, 700, 1.4, f, 1);
  at(540, 1080, pop(f, 1608), () => { bar(0, 0, 760, 70, .92 * prog(f, 1610, 1660), '#9fd0f5'); });
  G(540, 1200, K(f, 1641, 3), '92% MẶT TRỜI', '#fff6e6', 62);
  const q = pop(f, 1696); if (q > 0) { G(540, 400, q, 'KHÔNG ĐỦ CHE HẾT', '#fde3e3', 62); }
});
// 16. đường trung tâm thấy nhẫn
V(1739, f => {
  ZSKYN(f, '#2a5aa8', '#8fd0f0');
  ZSUN(540, 520, 1.1, f, 1);
  box(-300, 1100, 1700, 900, 0, '#8cc86a', 8);
  poly([[300, 1250], [780, 1250], [1000, 1330], [80, 1330]], '#e0c98a', 8);
  limb([[540, 1250], [540, 1330]], '#e8484c', 10);
  TI(540, 1330, .95, { expr: 'shock', arms: 'up', f });
  G(540, 960, K(f, 1778, 3), 'ĐỨNG ĐÚNG ĐƯỜNG TRUNG TÂM', '#fff6e6', 46);
  G(540, 300, K(f, 1739, 3), 'THẤY VÒNG NHẪN', '#ffe45e', 66);
});
// 17. đường trung tâm kéo dài khá lâu
V(1841, f => {
  ZMAP(f);
  limb([[90, 1000], [820, 1000]], '#fff6e6', 14);
  const p = prog(f, 1841, 2110); const sx = lerp(90, 820, p);
  ZMOON(sx, 1000 - 250, .42, '#e0dcea'); ell(sx, 1000, 36, 20, '#14183f', 0);
  const secs = Math.floor(prog(f, 2004, 2110) * 473), t = f < 2004 ? '0:00' : Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0');
  ZCLOCK(540, 560, 1.1, t, '#14183f', '#ffe45e');
  G(540, 340, K(f, 1841, 3), 'ĐƯỜNG TRUNG TÂM KÉO DÀI', '#fff6e6', 54);
  TI(200, 1330, .8, { expr: 'happy', arms: 'point', f });
  ZSRC(f, 1841, 2121, 'Nguồn: NASA');
});
// 18. 7 phút 53 giây
V(2121, f => {
  ZSKYN(f, '#14183f', '#3d3a78');
  ZSUN(540, 650, 1.6, f, 1);
  ZCLOCK(540, 1100, 1.2 * pop(f, 2125), '7:53', '#14183f', '#ffe45e');
  G(540, 330, K(f, 2121, 3), '7 PHÚT 53 GIÂY', '#ffe45e', 70);
  G(540, 1290, K(f, 2186, 3), 'VÒNG NHẪN Ở LẠI', '#fff6e6', 56);
});
// 19. Trái Đất có hai nửa
V(2275, f => {
  ZSKYN(f, '#0e1030', '#2a2a60');
  ZEARTH(540, 760, 1.35, 1, 0, .05 * Math.sin(f * .03));
  G(300, 380, pop(f, 2342), 'NỬA NGÀY', '#ffe45e', 58); G(800, 380, pop(f, 2374), 'NỬA ĐÊM', '#c9d0ff', 58);
  limb([[540, 410], [540, 1100]], 'rgba(255,255,255,.35)', 6);
  TI(540, 1330, .8, { expr: 'happy', arms: 'wave', f });
});
// 20. bữa tối ở đây, buổi sáng bên kia
V(2413, f => {
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 840, 2600); ctx.clip(); ZCITY2(f); box(0, 1250, 540, 900, 0, '#4a4478', 8); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(540, -300, 900, 2600); ctx.clip(); ZSKYD(f); ctx.restore();
  limb([[540, 300], [540, 1330]], '#fff6e6', 10);
  at(270, 1330, 1, () => { box(-200, -90, 400, 90, 20, '#8a5233', 10); ell(-60, -110, 70, 18, '#fff6e6', 7); ell(60, -110, 70, 18, '#fff6e6', 7); });
  TI(270, 1330, .8, { expr: 'happy', arms: 'hold', f });
  ZPAWN(800, 1330, 1.3, '#e8a64a', f); ZSUN(800, 600, .8, f, 1);
  G(270, 340, K(f, 2413, 3), 'BỮA TỐI MÙNG 1', '#c9d0ff', 44); G(810, 340, K(f, 2496, 3), 'GIỮA BUỔI SÁNG', '#fff6e6', 44);
});
// 21. cùng một ngày, hai cách nhìn
V(2595, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  ZCALP(540, 700, .85, 'MÙNG 1', '6/2', '');
  at(250, 1060, pop(f, 2600), () => { ell(0, 0, 130, 130, '#2a2f5c', 10); ell(40, -20, 100, 100, '#4a4a88', 0); ZSTAR(-30, -30, 18, f, 1); });
  at(830, 1060, pop(f, 2616), () => { ell(0, 0, 130, 130, '#8fd0f0', 10); ZSUN(0, 0, .45, f, 1); });
  limb([[420, 920], [300, 990]], INK, 8); limb([[660, 920], [780, 990]], INK, 8);
  G(540, 330, K(f, 2595, 3), 'CÙNG MỘT NGÀY', '#ffe45e', 66);
  G(540, 1270, K(f, 2613, 3), 'HAI CÁCH NHÌN', '#fff6e6', 62);
});
// 22. kết: bạn ngồi cạnh ai
V(2655, f => {
  ZSKYN(f, '#141a46', '#4a3f80');
  ZSUN(540, 430, 1.2, f, 1, 4 + 3 * Math.sin(f * .1));
  ZCHAIR(520, 1330, 1.3); ZCHAIR(850, 1330, 1.3, '#7d6bb0');
  TI(200, 1330, .85, { expr: 'smug', arms: 'think', f });
  const q = pop(f, 2700); words('?', 850, 1020 + Math.sin(f * .15) * 10, 300 * Math.max(.01, q), '#ffe45e', 26);
  G(540, 740, K(f, 2655, 3), 'BẠN NGỒI CẠNH AI?', '#fff6e6', 64);
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [160, 500, 994, 1463, 2121, 2413]);
