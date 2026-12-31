const TOTAL = 3018;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(l1).width; ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 44, 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 46, 138); ctx.restore(); } };
const ZNIGHT = (f, top = '#14183f', bot = '#3a2f78', n = 46, hill = true) => {
  const g = ctx.createLinearGradient(0, -200, 0, 1400); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600);
  for (let i = 0; i < n; i++) { const x = rnd(i * 3 + 1) * 1080, y = 120 + rnd(i * 3 + 2) * 1100, r = 3 + rnd(i * 3 + 3) * 5 * (1 + .35 * Math.sin(f * .12 + i)); ell(x, y, r, r, '#fff6e6', 0); }
  if (hill) { poly([[-300, 1400], [-300, 1240], [200, 1180], [560, 1250], [900, 1170], [1400, 1240], [1400, 1400]], '#1c1a44', 8); box(-300, 1290, 1700, 900, 0, '#15143a', 8); }
};
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZFACE = (mood, r = 100) => {
  const e = r * .36, ey = -r * .12;
  if (mood === 'angry') { for (const d of [-1, 1]) { ell(d * e, ey, r * .1, r * .13, INK, 0); limb([[d * e + d * r * .24, ey - r * .34], [d * e - d * r * .2, ey - r * .14]], INK, r * .09); } limb([[-r * .3, r * .38], [0, r * .26], [r * .3, r * .38]], INK, r * .08); }
  else if (mood === 'wow') { for (const d of [-1, 1]) { ell(d * e, ey, r * .14, r * .17, '#fff6e6', 4); ell(d * e, ey + 2, r * .06, r * .08, INK, 0); } ell(0, r * .36, r * .12, r * .16, INK, 0); }
  else if (mood === 'sad') { for (const d of [-1, 1]) ell(d * e, ey, r * .09, r * .12, INK, 0); limb([[-r * .26, r * .42], [0, r * .3], [r * .26, r * .42]], INK, r * .08); }
  else if (mood === 'think') { for (const d of [-1, 1]) ell(d * e, ey, r * .09, r * .12, INK, 0); limb([[-r * .22, r * .36], [r * .22, r * .36]], INK, r * .08); }
  else { for (const d of [-1, 1]) ell(d * e, ey, r * .09, r * .12, INK, 0); limb([[-r * .3, r * .24], [-r * .1, r * .42], [r * .1, r * .42], [r * .3, r * .24]], INK, r * .08); }
};
const ZSUN = (x, y, s, f, mood = 'happy') => at(x, y, s, () => { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + f * .01, g = 1 + .15 * Math.sin(f * .2 + i); limb([[Math.cos(a) * 128, Math.sin(a) * 128], [Math.cos(a) * 170 * g, Math.sin(a) * 170 * g]], '#ffb93a', 14); } ell(0, 0, 110, 110, '#ffd24a', 10); ell(-34, -36, 22, 16, 'rgba(255,255,255,.5)', 0, -.5); if (mood) ZFACE(mood, 110); });
const ZJUP = (x, y, s, rot = 0, mood = null, f = 0) => at(x, y, s, () => {
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 100, 0, TAU); ctx.clip();
  box(-110, -110, 220, 220, 0, '#f0d6b0', 0);
  for (const [dy, h, c] of [[-80, 26, '#d9a066'], [-38, 32, '#c98d5a'], [10, 36, '#d9a066'], [58, 30, '#b87a4a']]) box(-110, dy, 220, h, 0, c, 0);
  ell(36, 30, 28, 16, '#c4553a', 0); ell(-34, -16, 30, 20, 'rgba(255,255,255,.35)', 0);
  ctx.restore(); ell(0, 0, 100, 100, 'rgba(0,0,0,0)', 11); if (mood) ZFACE(mood, 100);
}, rot);
const ZEARTH = (x, y, s, mood = null) => at(x, y, s, () => {
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 100, 0, TAU); ctx.clip();
  box(-110, -110, 220, 220, 0, '#4f9fd8', 0); ell(-30, -30, 50, 36, '#6dbb6a', 0); ell(40, 40, 40, 30, '#6dbb6a', 0); ell(46, -50, 22, 16, '#6dbb6a', 0);
  ctx.restore(); ell(0, 0, 100, 100, 'rgba(0,0,0,0)', 11); if (mood) ZFACE(mood, 100);
}, 0);
const ZMOONS = (x, y, s, f, n = 4) => at(x, y, s, () => { for (let i = 0; i < n; i++) { const dx = [-190, -140, 150, 210, 260][i] * (1), dy = Math.sin(f * .05 + i) * 4; ell(dx, dy, 11, 11, '#fff6e6', 4); } });
const ZLEO = (x, y, s, f, nlit = 99) => at(x, y, s, () => {
  const P = [[-260, 40], [-190, -50], [-110, -110], [-30, -120], [-10, -60], [-40, 10], [60, 60], [160, 60], [250, 100], [160, -10], [100, -30], [-10, -60]];
  const L = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [4, 10], [10, 9], [9, 8], [5, 6], [6, 7], [7, 8]];
  L.forEach(([a, b], i) => { if (i < nlit) limb([P[a], P[b]], 'rgba(255,241,166,.7)', 6); });
  P.slice(0, 11).forEach((p, i) => ZSTAR(p[0], p[1], 14, f, i));
}, 0);
const ZSCOPE = (x, y, s, rot) => at(x, y, s, () => { limb([[0, 0], [-90, 200]], '#6d4226', 22); limb([[0, 0], [90, 200]], '#6d4226', 22); limb([[0, 0], [0, 210]], '#6d4226', 22); at(0, 0, 1, () => { box(-40, -330, 80, 340, 20, '#c9d6e8', 9); box(-52, -380, 104, 70, 16, '#3f74b5', 9); ell(0, -388, 36, 12, '#cfeaff', 5); }, rot); });
const ZBINO = (x, y, s) => at(x, y, s, () => { box(-150, -70, 120, 170, 40, '#3a3f58', 10); box(30, -70, 120, 170, 40, '#3a3f58', 10); box(-40, -30, 80, 60, 14, '#5a6280', 8); ell(-90, -80, 56, 22, '#8fd0e8', 7); ell(90, -80, 56, 22, '#8fd0e8', 7); });
const ZARCH = (x0, y0, x1, y1, h, t) => { const xx = lerp(x0, x1, t); const yy = lerp(y0, y1, t) - Math.sin(t * Math.PI) * h; return [xx, yy]; };
const ZBIKE = (x, y, s, col, f, o = {}) => at(x, y, s, () => {
  const sp = f * .5;
  for (const wx of [-120, 120]) { ell(wx, 0, 62, 62, '#3a2f48', 10); ell(wx, 0, 30, 30, '#cfd4e0', 5); for (let i = 0; i < 4; i++) { const a = sp + i * Math.PI / 2; limb([[wx, 0], [wx + Math.cos(a) * 52, Math.sin(a) * 52]], '#8a909c', 5); } }
  poly([[-130, 0], [-70, -90], [60, -100], [130, 0], [60, -30], [-60, -30]], col, 9);
  box(-90, -150, 170, 60, 22, '#2f2430', 8); limb([[100, -90], [120, -160], [150, -150]], '#8a909c', 12);
  ell(150, -100, 22, 16, '#fff1a6', 5);
}, 0);
const ZORBIT = (x, y, ang, f, earthMood = null, jupMood = null, ja = .5) => {
  const e = [x + Math.cos(ang) * 170, y + Math.sin(ang) * 170], j = [x + Math.cos(ja) * 340, y + Math.sin(ja) * 340];
  ctx.save(); ctx.setLineDash([16, 16]); for (const r of [170, 340]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,246,230,.5)'; ctx.stroke(); } ctx.restore();
  ZSUN(x, y, .38, f, null); ZEARTH(e[0], e[1], .42, earthMood); ZJUP(j[0], j[1], .62, 0, jupMood);
  return [e, j];
};

// ---------- cảnh ----------
// 1. móc: hành tinh sắp đối xung
V(0, f => {
  ZNIGHT(f, '#14183f', '#4a3a8a', 40, false);
  const s = 1 + .03 * Math.sin(f * .3);
  big('SẮP ĐỐI', 540, 330, s, 170, '#fff6e6', -.03);
  big('XUNG!', 540, 530, s, 190, '#ffe45e', .02);
  ZSUN(260, 1000, 1.1, f, 'angry'); ZJUP(820, 1000, 1.6, 0, 'angry', f);
  const q = (f % 20) < 10 ? 1 : -1; limb([[420, 920], [460 + q * 20, 880], [500, 920]], '#ffe45e', 14); limb([[660, 920], [620 - q * 20, 880], [580, 920]], '#ffe45e', 14);
  words('VS', 540, 1000, 120, '#fff6e6', 22);
});
// 2. nghe như hai bên cãi nhau
V(77, f => {
  ZNIGHT(f, '#2a1740', '#6a3a7c', 30, false);
  const sh = (f % 8) < 4 ? 6 : -6;
  ZSUN(250 + sh, 940, 1.1, f, 'angry'); ZJUP(820 - sh, 940, 1.6, 0, 'angry', f);
  G(540, 420, K(f, 77, 4), 'SẮP CÃI NHAU?', '#fde3e3', 70);
  const q = pop(f, 90); at(330, 700, q, () => words('!', 0, 0, 200, '#ff8f6b', 20)); at(760, 650, q, () => words('?!', 0, 0, 180, '#ff8f6b', 18));
});
// 3. thật ra là lúc đẹp nhất
V(130, f => {
  ZNIGHT(f, '#14183f', '#4a3a8a', 50, false);
  ZJUP(540, 900, 2.6 + .06 * Math.sin(f * .2), 0, 'happy', f);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + f * .03; ZSTAR(540 + Math.cos(a) * 400, 900 + Math.sin(a) * 400 * .9, 30, f, i); }
  G(540, 420, K(f, 130, 6), 'LÚC ĐẸP NHẤT', '#ffe45e', 76);
});
// 4. hành tinh đó là sao Mộc
V(194, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 40, false);
  const s = pop(f, 198); ZJUP(540, 880, 2.3 * s, 0, 'wow', f);
  G(540, 420, K(f, 198, 4), 'SAO MỘC', '#ffe45e', 110);
});
// 5. đêm 10 và 11 tháng Hai 2027
V(239, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 40, true);
  const a = pop(f, 244), b = pop(f, 270), c = pop(f, 322);
  at(300, 840, a, () => { box(-210, -250, 420, 500, 28, '#fff6e6', 11); box(-210, -250, 420, 110, 28, '#c23b3f', 11); words('THÁNG 2', 0, -195, 66, '#fff6e6'); words('10', 0, 40, 230, INK); }, -.05);
  at(780, 840, b, () => { box(-210, -250, 420, 500, 28, '#fff6e6', 11); box(-210, -250, 420, 110, 28, '#c23b3f', 11); words('THÁNG 2', 0, -195, 66, '#fff6e6'); words('11', 0, 40, 230, INK); }, .05);
  G(540, 420, K(f, 239, 4), 'ĐÊM 10 VÀ 11', '#fff6e6', 76);
  if (c > 0) G(540, 1100, c, 'NĂM 2027', '#ffe45e', 90);
  ZJUP(540, 1210, .4 * K(f, 244, 8), 0, 'happy', f);
});
// 6. mùng Năm, mùng Sáu Tết
V(363, f => {
  sunburst(f, '#d9463f', '#e9605a');
  const a = pop(f, 368), b = pop(f, 392);
  at(300, 860, a, () => { box(-210, -250, 420, 500, 28, '#fff6e6', 11); box(-210, -250, 420, 110, 28, '#f6b04a', 11); words('TẾT', 0, -195, 76, INK); words('MÙNG', 0, -40, 70, INK); words('5', 0, 100, 190, '#c23b3f'); }, -.05);
  at(780, 860, b, () => { box(-210, -250, 420, 500, 28, '#fff6e6', 11); box(-210, -250, 420, 110, 28, '#f6b04a', 11); words('TẾT', 0, -195, 76, INK); words('MÙNG', 0, -40, 70, INK); words('6', 0, 100, 190, '#c23b3f'); }, .05);
  for (let i = 0; i < 6; i++) ZSTAR(120 + i * 168, 1230 + (i % 2) * 40, 26, f, i);
  G(540, 420, K(f, 363, 4), 'MÙNG 5 VÀ MÙNG 6', '#fff6e6', 70);
});
// 7. đối xung nghĩa là gì?
V(434, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 36, true);
  big('ĐỐI XUNG', 540, 380, K(f, 434, 4), 150, '#ffe45e', -.02);
  const s = pop(f, 444); at(760, 820, s, () => words('?', 0, 0, 520, '#fff6e6', 40), .08);
  TI(280, 1330, 1.0, { expr: 'smug', arms: 'think', f });
});
// 8. Mặt Trời - Trái Đất - sao Mộc trên một đường thẳng
V(478, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 36, false);
  const a = pop(f, 480), b = pop(f, 517), c = pop(f, 547), l = prog(f, 588, 612);
  limb([[200, 900], [lerp(200, 900, l), 900]], '#ffe45e', 14);
  if (a > 0) { ZSUN(200, 900, .85 * a, f, 'happy'); words('MẶT TRỜI', 190, 1130, 52, '#fff6e6', 12); }
  if (b > 0) { ZEARTH(540, 900, .9 * b, 'happy'); words('TRÁI ĐẤT', 540, 1130, 52, '#fff6e6', 12); }
  if (c > 0) { ZJUP(890, 900, 1.0 * c, 0, 'happy', f); words('SAO MỘC', 890, 1130, 52, '#fff6e6', 12); }
  G(540, 420, K(f, 478, 4), 'MỘT ĐƯỜNG THẲNG', '#fff6e6', 66);
});
// 9. mặt trời lặn phía này, sao Mộc mọc phía kia
V(634, f => {
  const t = prog(f, 634, 731), g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#2a2a6c'); g.addColorStop(1, '#f19a5a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600);
  for (let i = 0; i < 20; i++) ell(rnd(i * 3 + 1) * 1080, 120 + rnd(i * 3 + 2) * 700, 4, 4, '#fff6e6', 0);
  box(-300, 1250, 1700, 900, 0, '#20203f', 8);
  ZSUN(240, lerp(880, 1330, prog(f, 634, 676)), 1.15, f, 'sad'); ctx.save(); ctx.beginPath(); ctx.rect(0, 1250, 1080, 700); ctx.clip(); ctx.restore();
  box(-300, 1250, 1700, 900, 0, '#20203f', 8);
  ZJUP(840, lerp(1330, 880, prog(f, 676, 731)), 1.2, 0, 'happy', f);
  box(-300, 1250, 1700, 900, 0, '#20203f', 8);
  G(300, 420, K(f, 634, 4), 'MẶT TRỜI LẶN', '#ffd9a0', 56);
  const q = pop(f, 676); G(750, 560, q, 'SAO MỘC MỌC', '#fff6e6', 56);
});
// 10. theo in-the-sky: chòm sư tử, nhìn suốt đêm
V(731, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 36, true);
  ZLEO(540 + Math.sin(f * .05) * 14, 780 + Math.cos(f * .04) * 10, 1.3, f, Math.floor(prog(f, 740, 800) * 12));
  ZJUP(760 + Math.sin(f * .05) * 14, 700 + Math.cos(f * .04) * 10 + (1 - pop(f, 733, 12)) * 90, .55, 0, 'happy', f);
  G(540, 420, K(f, 766, 4), 'CHÒM SƯ TỬ', '#ffe45e', 84);
  const q = pop(f, 830); if (q > 0) G(540, 1170, q, 'THẤY GẦN SUỐT ĐÊM', '#fff6e6', 58);
  ZSRC(f, 731, 882, 'in-the-sky.org');
});
// 11. mọc buổi tối, lên cao nhất nửa đêm
V(882, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 30, true);
  ctx.save(); ctx.setLineDash([18, 18]); ctx.beginPath(); ctx.ellipse(540, 1240, 440, 620, 0, Math.PI, TAU); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,246,230,.5)'; ctx.stroke(); ctx.restore();
  const t = prog(f, 884, 940), ang = Math.PI + t * Math.PI / 2; ZJUP(540 + Math.cos(ang) * 440, 1240 + Math.sin(ang) * 620, .7, 0, 'happy', f);
  G(540, 420, K(f, 882, 4), 'MỌC BUỔI TỐI', '#fff6e6', 72);
  const q = pop(f, 917); if (q > 0) { G(540, 1160, q, 'CAO NHẤT: NỬA ĐÊM', '#ffe45e', 62); }
});
// 12. sáng nhất, lớn nhất qua kính thiên văn
V(983, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 40, true);
  ZSCOPE(330, 1010, 1.2, -.5);
  const s = 1 + .03 * Math.sin(f * .2); ZJUP(790, 720, 1.5 * s * pop(f, 990), 0, 'wow', f);
  for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + f * .02; limb([[790 + Math.cos(a) * 190, 720 + Math.sin(a) * 190], [790 + Math.cos(a) * 250, 720 + Math.sin(a) * 250]], '#fff1a6', 10); }
  G(540, 420, K(f, 983, 4), 'KÍNH THIÊN VĂN', '#fff6e6', 70);
});
// 13. bằng mắt thường chỉ thấy một điểm sáng
V(1078, f => {
  ZNIGHT(f, '#14183f', '#2c2766', 20, true);
  TI(300, 1330, .95, { expr: 'smug', arms: 'hang', f });
  const q = pop(f, 1124); ZSTAR(800, 640, 34 * q, f, 1); ell(800, 640, 8 * q, 8 * q, '#fff6e6', 0);
  limb([[420, 1000], [740, 680]], 'rgba(255,241,166,.5)', 6);
  G(540, 420, K(f, 1078, 4), 'BẰNG MẮT THƯỜNG', '#fff6e6', 66);
  const r = pop(f, 1140); if (r > 0) G(780, 820, r, 'MỘT ĐIỂM SÁNG', '#ffe45e', 54);
});
// 14. ống nhòm: đĩa sáng và vệ tinh
V(1194, f => {
  ZNIGHT(f, '#14183f', '#2c2766', 20, false);
  const s = pop(f, 1198); ZBINO(540, 1170, 1.9 * s);
  ctx.save(); ctx.beginPath(); ctx.arc(540, 760, 250, 0, TAU); ctx.clip(); box(280, 500, 520, 520, 0, '#0c0f2a', 0);
  ZJUP(540, 760, 1.0, 0, null, f); ZMOONS(540, 760, .95, f, 4); ctx.restore(); ell(540, 760, 250, 250, 'rgba(0,0,0,0)', 22);
  G(540, 420, K(f, 1194, 4), 'ỐNG NHÒM TỐT', '#fff6e6', 70);
  const q = pop(f, 1296); if (q > 0) G(540, 1040, q, 'ĐĨA SÁNG + VỆ TINH', '#ffe45e', 54);
  ZSRC(f, 1232, 1340, 'in-the-sky.org');
});
// 15. video Galileo, mấy chấm sáng
V(1340, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 30, true);
  ZJUP(540, 800, 1.2, 0, 'happy', f); ZMOONS(540, 800, 1.3, f, 4);
  for (let i = 0; i < 4; i++) { const k = pop(f, 1395 + i * 10); if (k > 0) { const dx = [-247, -182, 195, 273][i]; limb([[540 + dx, 760], [540 + dx, 660]], '#ffe45e', 8 * k); } }
  G(540, 420, K(f, 1340, 4), 'VIDEO GALILEO', '#ffe45e', 76);
  TI(240, 1330, .9, { expr: 'wink', arms: 'point', f });
  const q = pop(f, 1385); if (q > 0) at(850, 1060, q, () => words('?', 0, 0, 200, '#ffe45e', 22));
});
// 16. sao Mộc còn đi lùi
V(1455, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 0, false);
  for (let i = 0; i < 30; i++) { const x = ((rnd(i * 3 + 1) * 1200 + f * 3) % 1200) - 60, y = 120 + rnd(i * 3 + 2) * 1100; ell(x, y, 4, 4, '#fff6e6', 0); }
  const t = prog(f, 1493, 1540); ZJUP(lerp(760, 380, t), 880, 1.3, 0, 'wow', f);
  big('SAO MỘC', 540, 330, K(f, 1455, 4), 120, '#fff6e6', -.02); big('ĐI LÙI?', 540, 520, K(f, 1493, 3), 170, '#ffe45e', .02);
  if (t > 0) { limb([[900, 1100], [660, 1100]], '#ffe45e', 24); poly([[600, 1100], [680, 1040], [680, 1160]], '#ffe45e', 8); }
});
// 17. từ 13/12/2026 bắt đầu đi lùi, kết thúc 13/4
V(1542, f => {
  ZNIGHT(f, '#14183f', '#2c2766', 36, false);
  ctx.save(); ctx.beginPath(); ctx.moveTo(900, 760); ctx.bezierCurveTo(700, 560, 520, 960, 180, 760); ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,241,166,.55)'; ctx.setLineDash([22, 18]); ctx.stroke(); ctx.restore();
  const t = prog(f, 1630, 1694), bx = (u) => { const v = 1 - u; return [v * v * v * 900 + 3 * v * v * u * 700 + 3 * v * u * u * 520 + u * u * u * 180, v * v * v * 760 + 3 * v * v * u * 560 + 3 * v * u * u * 960 + u * u * u * 760]; };
  const p = bx(t); ZJUP(p[0], p[1], .75, 0, 'think', f);
  const a = pop(f, 1555), b = pop(f, 1694);
  at(790, 1040, a, () => { box(-250, -90, 500, 180, 28, '#fff6e6', 10); words('13/12/2026', 0, -2, 72, INK); });
  at(290, 1040, b, () => { box(-210, -90, 420, 180, 28, '#fff6e6', 10); words('13/4', 0, -2, 90, INK); });
  G(540, 420, K(f, 1542, 4), 'ĐI LÙI GIỮA CÁC SAO', '#ffe45e', 62);
  if (a > 0) G(790, 1180, a, 'BẮT ĐẦU', '#c9f0c0', 52); if (b > 0) G(290, 1180, b, 'KẾT THÚC', '#fde3e3', 52);
  ZSRC(f, 1542, 1757, 'in-the-sky.org');
});
// 18. nghe như đổi ý giữa đường
V(1757, f => {
  ZNIGHT(f, '#2a1f4a', '#5a4a8a', 30, true);
  const t = f - 1757, x = t < 25 ? lerp(240, 760, t / 25) : lerp(760, 540, prog(f, 1782, 1814)); ZJUP(x, 860, 1.3, t * .02, t < 25 ? 'happy' : 'think', f);
  G(540, 420, K(f, 1757, 4), 'ĐỔI Ý GIỮA ĐƯỜNG?', '#fff6e6', 62);
  TI(300, 1330, .9, { expr: 'shock', arms: 'shrug', f });
  const q = pop(f, 1785); if (q > 0) at(780, 1100, q, () => words('?', 0, 0, 230, '#ffe45e', 24));
});
// 19. thật ra không đi lùi
V(1816, f => {
  ZNIGHT(f, '#14183f', '#3a2f78', 30, false);
  const q = pop(f, 1822); at(540, 880, q, () => { limb([[200, 0], [-200, 0]], '#ffe45e', 40); poly([[-300, 0], [-170, -110], [-170, 110]], '#ffe45e', 10); });
  const c = pop(f, 1840); if (c > 0) at(540, 880, c, () => { limb([[-230, -230], [230, 230]], '#e8484c', 60); limb([[230, -230], [-230, 230]], '#e8484c', 60); });
  big('KHÔNG LÙI', 540, 400, K(f, 1816, 4), 150, '#fff6e6', -.02); big('THẬT!', 540, 1220, K(f, 1840, 3), 150, '#ffe45e', .02);
});
// 20. hai xe máy: xe này vượt, xe kia như tụt lại
V(1869, f => {
  const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#e8f4d8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600);
  box(-300, 1100, 1700, 900, 0, '#6a6a7a', 8); for (let i = 0; i < 6; i++) box(((i * 260 - f * 12) % 1560) - 240, 1230, 120, 20, 6, '#fff6e6', 0);
  const t = prog(f, 1869, 1990); const x1 = lerp(220, 790, t * t * (3 - 2 * t)), x2 = lerp(460, 560, t);
  ZBIKE(x2, 1160, 1.05, '#3f74b5', f); NA(x2 + 10, 1160 + 140 * .5 - 0, .5, { expr: 'happy', arms: 'hold', f, noLegs: true });
  ZBIKE(x1, 1300, 1.25, '#c23b3f', f); TI(x1 + 10, 1300 - 150 * 1.25 + 140, .6, { expr: 'smug', arms: 'hold', f, noLegs: true });
  G(540, 420, K(f, 1869, 4), 'XE MÁY VƯỢT XE KHÁC', '#fff6e6', 58);
  const q = pop(f, 1974); if (q > 0) { G(540, 640, q, 'XE KIA TỤT LẠI?', '#fde3e3', 60); at(540, 740, q, () => { limb([[160, 0], [-120, 0]], '#e8484c', 20); poly([[-190, 0], [-110, -50], [-110, 50]], '#e8484c', 8); }); }
});
// 21. Trái Đất quỹ đạo trong nên nhanh hơn
V(2041, f => {
  ZNIGHT(f, '#14183f', '#2c2766', 24, false);
  ZORBIT(540, 860, f * .06, f, 'happy', 'think', .45);
  G(540, 420, K(f, 2041, 4), 'QUỸ ĐẠO TRONG = NHANH', '#c9f0c0', 52);
  const q = pop(f, 2073); if (q > 0) G(540, 1240, q, 'SAO MỘC CHẬM HƠN', '#fff6e6', 56);
});
// 22. hơn một năm đuổi kịp, vượt một lần
V(2123, f => {
  ZNIGHT(f, '#14183f', '#2c2766', 24, false);
  const ang = (f - 2123) * .045 - .2; const [e, j] = ZORBIT(540, 860, ang, f, 'happy', 'think', .45);
  limb([[e[0], e[1]], [e[0] + (j[0] - e[0]) * 1, e[1] + (j[1] - e[1]) * 1]], 'rgba(255,228,94,.8)', 8);
  G(540, 420, K(f, 2123, 4), 'HƠN MỘT NĂM', '#ffe45e', 72);
  const q = pop(f, 2156); if (q > 0) G(540, 1240, q, 'VƯỢT MỘT LẦN', '#fff6e6', 62);
  const r = pop(f, 2209); if (r > 0) at(840, 1100, r, () => { limb([[100, 0], [-100, 0]], '#e8484c', 16); poly([[-150, 0], [-90, -40], [-90, 40]], '#e8484c', 8); });
});
// 23. đối xung: gần nhau nhất
V(2270, f => {
  ZNIGHT(f, '#14183f', '#2c2766', 24, false);
  ZSUN(200, 880, .8, f, 'happy'); ZEARTH(640, 880, .8, 'happy'); ZJUP(910, 880, .8, 0, 'happy', f);
  limb([[300, 880], [830, 880]], '#ffe45e', 10);
  const q = pop(f, 2320); if (q > 0) { limb([[740, 1050], [840, 1050]], '#ffe45e', 12 * q); at(790, 1160, q, () => words('GẦN NHẤT', 0, 0, 60, '#ffe45e', 14)); }
  G(540, 420, K(f, 2270, 4), 'ĐỐI XUNG', '#ffe45e', 90);
});
// 24. đĩa 44 giây cung, xa nhất 29
V(2355, f => {
  ZNIGHT(f, '#14183f', '#2c2766', 24, false);
  const a = pop(f, 2360), b = pop(f, 2441);
  ZJUP(300, 800, 1.9 * a, 0, null, f); at(300, 1130, a, () => words('44', 0, 0, 140, '#ffe45e', 26));
  ZJUP(800, 800, 1.25 * b, 0, null, f); at(800, 1130, b, () => words('29', 0, 0, 140, '#fff6e6', 26));
  G(540, 420, K(f, 2355, 4), 'GIÂY CUNG', '#fff6e6', 76);
  if (a > 0) G(300, 1260, a, 'GẦN NHẤT', '#c9f0c0', 50); if (b > 0) G(800, 1260, b, 'XA NHẤT', '#fde3e3', 50);
});
// 25. chênh nhỏ vì sao Mộc ở rất xa
V(2499, f => {
  ZNIGHT(f, '#14183f', '#2c2766', 24, true);
  ZJUP(850, 640, .3 * pop(f, 2526), 0, null, f);
  ctx.save(); ctx.setLineDash([16, 16]); limb([[360, 1000], [800, 700]], 'rgba(255,246,230,.5)', 6); ctx.restore();
  TI(240, 1330, 1.0, { expr: 'smug', arms: 'shrug', f });
  big('CHÊNH NHỎ', 540, 380, K(f, 2499, 4), 150, '#ffe45e', -.02);
  const q = pop(f, 2533); G(740, 1020, q, 'RẤT XA', '#fff6e6', 66);
});
// 26. giờ chính xác, các nguồn lệch vài phút
V(2581, f => {
  const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#2f3560'); g.addColorStop(1, '#6a5a9c'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600);
  box(-300, 1250, 1700, 900, 0, '#4a4478', 8);
  const clock = (x, a2) => at(x, 800, 1.0, () => { ell(0, 0, 150, 150, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12 - Math.PI / 2; limb([[Math.cos(a) * 112, Math.sin(a) * 112], [Math.cos(a) * 132, Math.sin(a) * 132]], INK, 7); } limb([[0, 0], [Math.cos(a2 - 1.2) * 110, Math.sin(a2 - 1.2) * 110]], '#c23b3f', 9); limb([[0, 0], [Math.cos(a2) * 78, Math.sin(a2) * 78]], INK, 13); ell(0, 0, 11, 11, INK, 0); });
  const s = pop(f, 2598); clock(250, -1.0); if (s > 0) clock(830, -.8 * s - .2);
  at(540, 800, pop(f, 2610), () => words('≠', 0, 0, 150, '#ffe45e', 24));
  G(540, 420, K(f, 2581, 4), 'LỆCH VÀI PHÚT', '#fff6e6', 72);
  const q = pop(f, 2662); G(540, 1060, q, 'CÁC NGUỒN GHI KHÁC NHAU', '#fde3e3', 52);
  TI(540, 1330, .5, { expr: 'smug', arms: 'cross', f });
});
// 27. nên chỉ nói đêm mùng 5 và mùng 6 Tết
V(2719, f => {
  sunburst(f, '#7d6bb0', '#8f7fc0');
  const a = pop(f, 2745), b = pop(f, 2760);
  at(300, 850, a, () => { box(-210, -250, 420, 500, 28, '#fff6e6', 11); box(-210, -250, 420, 110, 28, '#f6b04a', 11); words('TẾT', 0, -195, 76, INK); words('MÙNG', 0, -40, 70, INK); words('5', 0, 100, 190, '#c23b3f'); }, -.05);
  at(780, 850, b, () => { box(-210, -250, 420, 500, 28, '#fff6e6', 11); box(-210, -250, 420, 110, 28, '#f6b04a', 11); words('TẾT', 0, -195, 76, INK); words('MÙNG', 0, -40, 70, INK); words('6', 0, 100, 190, '#c23b3f'); }, .05);
  ZJUP(540, 1180, .5 * pop(f, 2770), 0, 'happy', f);
  G(540, 420, K(f, 2719, 4), 'CHỈ NÓI: ĐÊM MÙNG 5, 6', '#fff6e6', 58);
});
// 28. ngước lên, chỉ một điểm sáng
V(2801, f => {
  ZNIGHT(f, '#10143a', '#2c2766', 44, true);
  TI(300, 1330, .95, { expr: 'happy', arms: 'point', f });
  const q = pop(f, 2833); ZSTAR(760, 640, 40 * q, f, 2); ell(760, 640, 9 * q, 9 * q, '#fff6e6', 0);
  limb([[470, 960], [720, 680]], 'rgba(255,241,166,.4)', 6);
  G(540, 420, K(f, 2801, 4), 'NGƯỚC LÊN', '#fff6e6', 84);
  const r = pop(f, 2845); if (r > 0) G(780, 820, r, 'MỘT ĐIỂM SÁNG', '#ffe45e', 54);
});
// 29. điểm sáng đang bị Trái Đất vượt mặt
V(2869, f => {
  ZNIGHT(f, '#10143a', '#2c2766', 44, false);
  ZJUP(760, 640, .55, 0, 'sad', f);
  const t = prog(f, 2880, 2930); ZEARTH(lerp(-200, 1300, t), 1000, .9, 'smug');
  for (let i = 0; i < 4; i++) limb([[lerp(-200, 1300, t) - 160 - i * 40, 940 + i * 40], [lerp(-200, 1300, t) - 260 - i * 40, 940 + i * 40]], '#fff6e6', 10);
  G(540, 420, K(f, 2869, 4), 'BỊ TRÁI ĐẤT VƯỢT MẶT', '#ffe45e', 56);
});
// 30. kết: bạn có ngước lên tìm sao Mộc không?
V(2939, f => {
  ZNIGHT(f, '#0e1236', '#2c2766', 60, true);
  const s = 1 + .04 * Math.sin(f * .15);
  ZJUP(780, 800, 1.0 * s * pop(f, 2945), 0, 'wow', f);
  for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + f * .02; limb([[780 + Math.cos(a) * 130, 800 + Math.sin(a) * 130], [780 + Math.cos(a) * 180, 800 + Math.sin(a) * 180]], '#fff1a6', 9); }
  TI(260, 1330, 1.0, { expr: 'happy', arms: 'point', f });
  big('NGƯỚC LÊN', 540, 330, K(f, 2939, 4), 140, '#fff6e6', -.02); big('TÌM SAO MỘC?', 540, 500, K(f, 2955, 4), 120, '#ffe45e', .02);
  for (let i = 0; i < 3; i++) at(500 + i * 50, 1090 + Math.sin(f * .15 + i) * 8, 1, () => words('?', 0, 0, 100, '#ffe45e', 12));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [434, 478, 1455, 1816, 2939]);
