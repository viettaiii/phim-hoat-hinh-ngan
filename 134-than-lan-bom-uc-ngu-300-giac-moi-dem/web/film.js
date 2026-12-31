const TOTAL = 2775;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1, l2) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 52px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.fillStyle = 'rgba(30,20,60,.66)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, l2 ? 150 : 80, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, l2 ? 134 : 136); if (l2) ctx.fillText(l2, 44, 200); ctx.restore(); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); for (let i = 0; i < 9; i++) box(i * 160 - 120, -300, 56, fy + 300, 0, 'rgba(255,255,255,.07)', 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZNIGHT = (f, top = '#1b1f4d', bot = '#4a4486', fy = 1300) => { const g = ctx.createLinearGradient(0, -200, 0, fy); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 16; i++) { const x = rnd(i + 1) * 1080, y = 120 + rnd(i + 40) * 900; star(x, y, 9 + 4 * Math.sin(f * .1 + i), '#fff1a6', 0); } box(-300, fy, 1700, 900, 0, '#5a4a6e', 8); box(-300, fy, 1700, 50, 0, 'rgba(0,0,0,.1)', 0); };
const ZDUSK = (f) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, '#f7a86a'); g.addColorStop(1, '#ffe2a8'); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); ell(860, 560, 90, 90, '#fff1a6', 0); poly([[-300, 1300], [200, 1150], [620, 1300]], '#d9a15e', 0); poly([[400, 1300], [900, 1130], [1400, 1300]], '#c98f4e', 0); box(-300, 1300, 1700, 900, 0, '#c99a58', 8); };
const ZMOON = (x, y, s) => at(x, y, s, () => { ell(0, 0, 80, 80, '#fff1a6', 7); ell(34, -14, 66, 66, 'rgba(40,36,100,.0)', 0); for (const [dx, dy, r] of [[-24, -10, 12], [18, 24, 9], [-6, 36, 7]]) ell(dx, dy, r, r, '#e8d27a', 0); });
// thằn lằn bờm, nhìn ngang, hướng phải; gốc ở mặt đất giữa thân
const ZLIZ = (x, y, s, o = {}) => at(x, y, s, () => {
  const f = o.f || 0, br = Math.sin(f * .09) * 4, col = '#c6a24e', belly = '#ecd9a0', sl = !!o.sleep;
  limb([[-100, -52], [-190, -34 + br], [-280, -16], [-350, -42]], col, 38); limb([[-280, -16], [-350, -42], [-380, -88]], col, 20);
  for (const dx of [-70, 80]) { limb([[dx, -40], [dx + (dx > 0 ? 36 : -30), -6], [dx + (dx > 0 ? 62 : -6), 0]], '#a8863a', 24); }
  ell(0, -66 + br * .4, 142, 56 + br * .5, col, 9); ell(10, -40, 110, 24, belly, 0);
  for (let i = 0; i < 6; i++) poly([[-90 + i * 36, -112], [-78 + i * 36, -142], [-62 + i * 36, -112]], '#a8863a', 5);
  ell(150, -86, 64, 44, col, 9);
  const bs = o.beard ? 1 + .12 * Math.sin(f * .3) : 1; ell(146, -52, 46, 18, '#a8863a', 5);
  if (o.beard) for (let i = 0; i < 7; i++) { const a = .3 + i * .42; poly([[146 + Math.cos(a) * 20, -52 + Math.sin(a) * 8], [146 + Math.cos(a) * 62 * bs, -40 + Math.sin(a) * 52 * bs], [146 + Math.cos(a + .2) * 22, -52 + Math.sin(a + .2) * 9]], '#8a6a2e', 5); }
  if (sl || o.eye === 0) limb([[150, -100], [172, -96]], INK, 7); else { ell(166, -102, 14, 16, '#fff', 4); ell(170, -100, 6, 7, INK, 0); }
  limb([[190, -76], [206, -72]], INK, 5);
}, 0);
const ZZZ = (x, y, f, s = 1) => { for (let i = 0; i < 3; i++) { const q = ((f * .6 + i * 24) % 72) / 72; at(x + q * 60, y - q * 160, s * (.5 + q * .7), () => words('z', 0, 0, 96, '#ffe45e', 16), 0); } };
const ZBED = (x, y, s, o = {}) => at(x, y, s, () => {
  box(-330, -70, 660, 70, 14, '#8a5233', 10); box(-320, -150, 640, 90, 24, '#fff6e6', 9); ell(-210, -176, 92, 36, '#f4e8d6', 7);
  const hb = o.awake ? 0 : 0; ell(-210, -222 + hb, 52, 50, SKIN, 8); ell(-218, -250, 54, 28, '#2f2430', 6);
  if (o.awake) { for (const d of [-1, 1]) { ell(-210 + d * 20, -220, 11, 12, '#fff', 4); ell(-210 + d * 20, -218, 5, 6, INK, 0); } } else for (const d of [-1, 1]) limb([[-210 + d * 28, -218], [-210 + d * 12, -214]], INK, 5);
  box(-150, -200, 460, 110, 44, '#6f9fd8', 10); for (let i = 0; i < 4; i++) limb([[-90 + i * 100, -190], [-70 + i * 100, -108]], 'rgba(255,255,255,.25)', 8);
});
const ZWAVE = (x, y, w, h, kind, f, col = '#7df0c8', n = 1) => at(x, y, 1, () => {
  box(-w / 2, -h / 2, w, h, 26, '#1b1f4d', 9); ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 8, w - 16, h - 16, 20); ctx.clip();
  for (let k = -2; k <= 2; k++) limb([[-w / 2, k * h / 5], [w / 2, k * h / 5]], 'rgba(255,255,255,.08)', 3);
  const pts = []; for (let i = 0; i <= 60; i++) { const X = -w / 2 + 16 + i * (w - 32) / 60; const t = i * .12 - f * .09; const Y = kind === 'slow' ? Math.sin(t * .45 * n) * h * .3 : Math.sin(t * 2.2) * h * .13 + Math.sin(t * 5.3 + 1) * h * .1 + Math.sin(t * 9.1) * h * .05; pts.push([X, Y]); }
  limb(pts, col, 10); ctx.restore();
});
const ZSW = (x, y, s, label, on, col = '#7ad98a', p = null) => at(x, y, s, () => {
  const k = p === null ? (on ? 1 : 0) : p; words(label, 0, -130, 66, '#fff6e6', 14);
  box(-190, -64, 380, 128, 64, k > .5 ? col : '#b8b0c8', 10); ell(lerp(-124, 124, k), 0, 50, 50, '#fff6e6', 8);
});
const ZBRAIN = (x, y, s, f, o = {}) => at(x, y, s * (1 + (o.pulse || 0)), () => {
  for (const [dx, dy, rx, ry] of [[-80, -10, 110, 90], [80, -10, 110, 90], [0, -60, 110, 72], [0, 40, 130, 62]]) ell(dx, dy, rx, ry, o.col || '#f2a6b8', 9);
  for (const [a, b, c, d] of [[-110, -20, -60, 20], [-30, -90, 10, -40], [50, -10, 100, 40], [-50, 50, 20, 60], [60, -80, 110, -40]]) limb([[a, b], [c, d]], '#c9758c', 6);
  if (o.wave) { const pts = []; for (let i = 0; i <= 30; i++) pts.push([-120 + i * 8, Math.sin(i * (o.wave === 'slow' ? .35 : 1.3) - f * .2) * (o.wave === 'slow' ? 26 : 16)]); limb(pts, '#fff6e6', 8); }
});
const ZBOT = (x, y, s, f = 0) => at(x, y, s, () => {
  ell(0, 0, 100, 100, '#8fd0f0', 10); box(-34, -150, 68, 70, 12, '#8fd0f0', 9); box(-46, -176, 92, 36, 12, '#ffe45e', 9); ell(-30, -30, 18, 26, 'rgba(255,255,255,.55)', 0, -.5);
  for (let i = 0; i < 3; i++) { const q = ((f * 1.2 + i * 17) % 50) / 50; ell(-30 + i * 30, 70 + q * 70, 10, 14, '#bfe8ff', 4); }
});
const ZTAG = (x, y, s, t, col = '#ffe45e') => at(x, y, s, () => { ctx.font = '900 56px Arial'; const w = ctx.measureText(t).width + 70; box(-w / 2, -48, w, 96, 30, col, 9); words(t, 0, 4, 56, INK); });
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZTILE = (x, y, w, h, on, col, t) => { box(x - w / 2, y - h / 2, w, h, 12, on ? col : 'rgba(255,255,255,.18)', 7); if (on && t) words(t, x, y + 2, Math.min(52, h * .6), INK); };

// ---------- cảnh ----------
// 1. móc: bạn ngủ 5-6 hồi
V(0, f => {
  ZNIGHT(f); ZMOON(880, 700, 1.0);
  const s = 1 + .03 * Math.sin(f * .3);
  big('BẠN NGỦ', 540, 330, s, 150, '#fff6e6', -.03);
  big('5-6 HỒI', 540, 520, s, 170, '#ffe45e', .02);
  ZWAVE(540, 900, 900, 300, 'slow', f, '#7df0c8', 1.3);
  ZBED(540, 1300, 1.25); ZZZ(720, 1080, f, 1);
});
// 2. thằn lằn: 300 hồi
V(78, f => {
  ZNIGHT(f); ZMOON(160, 760, .9);
  big('THẰN LẰN', 540, 330, K(f, 78, 2), 150, '#fff6e6', -.03);
  const c = Math.round(300 * easeOut(prog(f, 88, 130))), q = pop(f, 84);
  big(String(c), 540, 640, q, 320, '#ffe45e', .02);
  big('HỒI MỖI ĐÊM', 540, 850, pop(f, 120), 100, '#fff6e6', -.02);
  ZLIZ(540, 1290, 1.55, { f, sleep: true }); ZZZ(930, 1130, f, 1);
});
// 3. phim nhiều tập, nghiên cứu mới
V(171, f => {
  ZROOM('#3a2a5e', '#6a4a7e', 1300);
  box(160, 520, 760, 440, 28, '#2f2430', 12); box(184, 544, 712, 392, 14, '#1f2250', 0);
  for (let i = 0; i < 6; i++) ZTILE(290 + i * 100, 700, 84, 100, f > 180 + i * 4, ['#ffe45e', '#9fd0f5', '#ff8f6b', '#c9f0c0', '#f3e0ff', '#ffb347'][i], 'T' + (i + 1));
  for (let i = 0; i < 6; i++) ZTILE(290 + i * 100, 830, 84, 70, f > 186 + i * 4, ['#ffe45e', '#9fd0f5', '#ff8f6b', '#c9f0c0', '#f3e0ff', '#ffb347'][5 - i], '');
  box(400, 960, 280, 40, 8, '#2f2430', 8);
  TI(250, 1330, .85, { expr: f < 206 ? 'smug' : 'shock', arms: f < 206 ? 'think' : 'up', f });
  G(540, 410, K(f, 171, 4), 'NHƯ PHIM NHIỀU TẬP', '#fff6e6', 62);
  const n = pop(f, 206); if (n > 0) at(760, 1130, n, () => { box(-210, -110, 420, 220, 26, '#fff6e6', 10); box(-210, -110, 420, 70, 26, '#3f74b5', 10); words('MỚI', 0, -76, 52, '#fff6e6'); words('NGHIÊN CỨU', 0, 20, 62, INK); }, -.05);
});
// 4a. Viện Max Planck, Frankfurt
V(274, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  at(540, 1300, 1.35, () => { box(-260, -380, 520, 380, 8, '#f4ead8', 10); poly([[-300, -380], [0, -480], [300, -380]], '#8a8fa8', 10); for (let i = 0; i < 5; i++) box(-220 + i * 92, -340, 44, 300, 6, '#cfd8e6', 7); box(-60, -170, 120, 170, 8, '#6d4226', 8); });
  G(540, 410, K(f, 274, 4), 'VIỆN MAX PLANCK', '#fff6e6', 66);
  const q = pop(f, 318); if (q > 0) at(540, 600, q, () => { ZTAG(0, 0, 1, 'FRANKFURT', '#ffe45e'); });
  ZSRC(f, 274, 372, 'Nguồn: bản tin Max Planck');
});
// 4b. ngày 7 tháng 12 năm 2026
V(372, f => {
  sunburst(f, '#6fa8e8', '#8fbcf0');
  const p = pop(f, 376); at(540, 860, p, () => { box(-330, -380, 660, 760, 30, '#fff6e6', 12); box(-330, -380, 660, 140, 30, '#c23b3f', 12); words('THÁNG 12', 0, -308, 88, '#fff6e6'); words('7', 0, -20, 330, INK, 18); words('2026', 0, 250, 150, '#3f74b5', 10); }, -.03);
  G(540, 410, K(f, 372, 4), 'NGÀY CÔNG BỐ', '#fff6e6', 62);
  ZSRC(f, 372, 441, 'Nguồn: bản tin Max Planck');
});
// 4c. tạp chí Nature
V(441, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  const p = pop(f, 446); at(540, 880, p, () => { box(-290, -400, 580, 800, 20, '#2f7a52', 12); box(-290, -400, 60, 800, 20, '#1f5a3a', 12); box(-200, -300, 440, 150, 12, '#fff6e6', 8); words('NATURE', 20, -224, 100, INK); ell(30, 100, 120, 120, '#7cc47a', 8); for (let i = 0; i < 5; i++) limb([[30, 200], [30 + (i - 2) * 50, 20 - Math.abs(i - 2) * 20]], '#1f5a3a', 8); }, .04);
  G(540, 410, K(f, 441, 4), 'CÔNG BỐ TRÊN TẠP CHÍ', '#fff6e6', 58);
  ZSRC(f, 441, 515, 'Nguồn: bản tin Max Planck');
});
// 5. thằn lằn bờm Úc
V(515, f => {
  ZDUSK(f);
  G(540, 410, K(f, 515, 4), 'THẰN LẰN BỜM ÚC', '#fff6e6', 72);
  ZLIZ(500, 1280, 1.75, { f, beard: 1, eye: 1 });
  const q = pop(f, 530); if (q > 0) at(540, 620, q, () => { ZTAG(0, 0, 1, 'NHÂN VẬT CHÍNH', '#ffe45e'); });
});
// 6. hai kiểu xen kẽ
V(579, f => {
  ZROOM('#2a2658', '#4a4486', 1300);
  const a = Math.floor((f - 579) / 22) % 2 === 0;
  G(540, 410, K(f, 579, 4), 'HAI KIỂU XEN KẼ', '#fff6e6', 66);
  words('KIỂU 1', 540, 560, 64, a ? '#ffe45e' : '#fff6e6', 14); ZWAVE(540, 780, 900, 300, 'slow', f, a ? '#7df0c8' : '#6c7a9c', 1.3);
  words('KIỂU 2', 540, 1010, 64, !a ? '#ffe45e' : '#fff6e6', 14); ZWAVE(540, 1230, 900, 300, 'fast', f, !a ? '#ff8f6b' : '#6c7a9c');
});
// 7. sóng chậm, não nghỉ ngơi
V(647, f => {
  ZNIGHT(f);
  ZWAVE(540, 760, 940, 420, 'slow', f, '#7df0c8', 1.2);
  G(540, 410, K(f, 647, 4), 'SÓNG CHẬM', '#c9f0c0', 74);
  const q = pop(f, 680); if (q > 0) G(540, 1060, q, 'NÃO NGHỈ NGƠI', '#9fd0f5', 62);
  ZLIZ(540, 1300, 1.2, { f, sleep: true }); ZZZ(790, 1180, f, .9);
});
// 8. kiểu lạ: giống lúc thức, nghịch lý, REM
V(721, f => {
  ZNIGHT(f, '#2b1f4d', '#5a3f86');
  ZWAVE(540, 760, 940, 420, 'fast', f, '#ff8f6b');
  const t = f < 796 ? 'KIỂU LẠ HƠN' : f < 855 ? 'GIẤC NGỦ NGHỊCH LÝ' : 'GIẤC NGỦ REM';
  G(540, 410, K(f, f < 796 ? 721 : f < 855 ? 796 : 855, 4), t, '#fff6e6', f < 796 ? 70 : 62);
  const q = pop(f, 754); if (q > 0) G(540, 1060, q, 'NÃO GIỐNG LÚC THỨC', '#ffd1a8', 60);
  ZLIZ(540, 1300, 1.2, { f, sleep: true }); ZZZ(790, 1180, f, .9);
});
// 9. đổi chỗ theo từng vòng
V(895, f => {
  ZROOM('#2a2658', '#4a4486', 1300);
  G(540, 410, K(f, 895, 4), 'ĐỔI CHỖ TỪNG VÒNG', '#fff6e6', 62);
  const a = Math.floor((f - 895) / 18) % 2 === 0;
  ZSW(540, 640, 1.0, 'NGHỈ NGƠI', a, '#7ad98a'); ZSW(540, 1140, 1.0, 'GIỐNG THỨC', !a, '#ff9f6b');
  const r = (f - 895) * .1; for (const d of [0, Math.PI]) { ctx.beginPath(); ctx.arc(540, 890, 90, r + d, r + d + 2.2); ctx.lineWidth = 18; ctx.strokeStyle = '#ffe45e'; ctx.stroke(); poly([[540 + Math.cos(r + d + 2.2) * 90 - 20, 890 + Math.sin(r + d + 2.2) * 90 - 18], [540 + Math.cos(r + d + 2.4) * 120, 890 + Math.sin(r + d + 2.4) * 120], [540 + Math.cos(r + d + 2.2) * 60, 890 + Math.sin(r + d + 2.2) * 60 + 10]], '#ffe45e', 0); }
});
// 10. người: 5-6 vòng
V(971, f => {
  ZNIGHT(f);
  G(540, 410, K(f, 971, 4), 'NGƯỜI: 5-6 VÒNG', '#fff6e6', 66);
  const n = Math.max(0, Math.min(6, Math.floor((f - 1010) / 6) + 1));
  for (let i = 0; i < 6; i++) { const on = i < n; ZTILE(150 + i * 156, 780, 136, 220, on || f < 1000, on ? (i % 2 ? '#ff9f6b' : '#7df0c8') : '#fff6e6', ''); if (f < 1000) { } }
  ZBED(540, 1300, 1.15); ZZZ(660, 1040, f, 1);
});
// 11. thằn lằn cũng hai kiểu, vòng cực ngắn, 2 phút
V(1067, f => {
  ZNIGHT(f, '#1b1f4d', '#3f4a8c');
  const t = f < 1130 ? 'CŨNG CÓ 2 KIỂU' : 'VÒNG CỰC NGẮN';
  G(540, 410, K(f, f < 1130 ? 1067 : 1130, 4), t, '#fff6e6', 66);
  const a = prog(f, 1130, 1204); at(540, 780, 1 + .02 * Math.sin(f * .4), () => {
    ell(0, 0, 230, 230, '#fff6e6', 12); for (let i = 0; i < 12; i++) { const an = i * TAU / 12 - Math.PI / 2; limb([[Math.cos(an) * 180, Math.sin(an) * 180], [Math.cos(an) * 210, Math.sin(an) * 210]], INK, 8); }
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 170, -Math.PI / 2, -Math.PI / 2 + a * TAU); ctx.closePath(); ctx.fillStyle = 'rgba(255,159,107,.8)'; ctx.fill();
    const an = a * TAU - Math.PI / 2; limb([[0, 0], [Math.cos(an) * 160, Math.sin(an) * 160]], '#c23b3f', 12); ell(0, 0, 14, 14, INK, 0);
  });
  const q = pop(f, 1170); if (q > 0) big('2 PHÚT', 540, 1090, q, 150, '#ffe45e', -.03);
  ZLIZ(540, 1310, 1.0, { f, sleep: true });
});
// 12. 300 vòng mỗi đêm
V(1222, f => {
  ZROOM('#2a2658', '#4a4486', 1300);
  const n = Math.round(300 * easeOut(prog(f, 1226, 1262)));
  big('300 VÒNG', 540, 400, pop(f, 1222), 190, '#ffe45e', -.03);
  big('MỖI ĐÊM', 540, 560, pop(f, 1236), 100, '#fff6e6', .02);
  for (let i = 0; i < 300; i++) { const cx = 100 + (i % 20) * 44, cy = 700 + Math.floor(i / 20) * 44; ell(cx, cy, 15, 15, i < n ? (Math.floor(i / 20) % 2 ? '#ff9f6b' : '#7df0c8') : 'rgba(255,255,255,.14)', 0); }
});
// 13. 5-6 tập vs cả mùa phim
V(1287, f => {
  ZROOM('#3a2a5e', '#6a4a7e', 1300);
  G(540, 410, K(f, 1287, 4), 'BẠN XEM 5-6 TẬP', '#fff6e6', 62);
  const n = f < 1357 ? Math.min(6, Math.floor((f - 1300) / 8) + 1) : 6;
  for (let i = 0; i < 6; i++) ZTILE(150 + i * 156, 640, 136, 150, i < n, '#ffe45e', 'T' + (i + 1));
  TI(240, 1330, .8, { expr: f < 1357 ? 'strain' : 'shock', arms: f < 1357 ? 'hold' : 'cheek', f });
  const q = pop(f, 1357); if (q > 0) { G(660, 800, q, 'NÓ CHIẾU CẢ MÙA', '#c9f0c0', 62); for (let i = 0; i < 30; i++) { const on = f > 1362 + i * 1.2; ZTILE(430 + (i % 6) * 104, 900 + Math.floor(i / 6) * 92, 90, 76, on, ['#ffe45e', '#9fd0f5', '#ff8f6b', '#c9f0c0', '#f3e0ff', '#ffb347'][i % 6], ''); } }
  if (q > 0) ZLIZ(760, 1330, .7, { f, beard: 1, eye: 1 });
});
// 14. một câu hỏi hay hơn
V(1422, f => {
  ZROOM('#3a2a5e', '#6a4a7e', 1300);
  G(540, 410, K(f, 1422, 4), 'CÂU HỎI HAY HƠN', '#fff6e6', 70);
  TI(300, 1330, .85, { expr: 'smug', arms: 'think', f });
  at(780, 850 + Math.sin(f * .12) * 14, pop(f, 1428), () => words('?', 0, 0, 520, '#ffe45e', 40), .06);
});
// 15. trời tối, nằm xuống: giấc ngủ về hành vi
V(1485, f => {
  ZNIGHT(f); ZMOON(880, 700, 1.0);
  const t = f < 1542 ? 'KHI TRỜI TỐI' : 'NẰM XUỐNG';
  G(540, 410, K(f, f < 1542 ? 1485 : 1542, 4), t, '#fff6e6', 70);
  ZSW(540, 800, 1.1, 'NẰM XUỐNG', false, '#7ad98a', prog(f, 1542, 1560));
  const q = pop(f, 1590); if (q > 0) ZTAG(540, 1000, q, 'GIẤC NGỦ HÀNH VI', '#ffe45e');
  const lie = prog(f, 1500, 1560); ZLIZ(540, 1300, 1.4, { f, sleep: lie > .9, beard: lie < .9, eye: lie < .9 }); if (lie > .9) ZZZ(840, 1130, f, 1);
});
// 16. não chạy nhịp riêng: điện não
V(1644, f => {
  ZROOM('#2a2658', '#4a4486', 1300);
  G(540, 410, K(f, 1644, 4), 'NHỊP RIÊNG CỦA NÃO', '#fff6e6', 62);
  ZBRAIN(540, 800, 1.35, f, { wave: 'slow', pulse: .02 * Math.sin(f * .2) });
  ZSW(540, 1160, 1.1, 'NÃO NGỦ', false, '#7ad98a', prog(f, 1697, 1715));
  const r = pop(f, 1700); if (r > 0) at(540, 1280, r, () => { ZTAG(0, 0, 1, 'GIẤC NGỦ ĐIỆN NÃO', '#ffe45e'); });
});
// 17. thường đi cùng nhau, tưởng là một
V(1751, f => {
  ZROOM('#2a2658', '#4a4486', 1300);
  G(540, 410, K(f, 1751, 4), 'THƯỜNG ĐI CÙNG NHAU', '#fff6e6', 62);
  const p = (Math.sin((f - 1751) * .09) + 1) / 2 > .5 ? 1 : 0;
  ZSW(270, 760, .75, 'NẰM XUỐNG', p === 1, '#7ad98a'); ZSW(810, 760, .75, 'NÃO NGỦ', p === 1, '#7ad98a');
  for (let i = 0; i < 4; i++) ell(380 + i * 106 - 8 + 0, 760, 30, 20, '#ffe45e', 7, 0);
  const q = pop(f, 1797); if (q > 0) { big('=', 540, 1030, q, 300, '#ffe45e', 0); G(540, 1200, q, 'TƯỞNG LÀ MỘT', '#fff6e6', 62); }
});
// 18. tách ra được
V(1845, f => {
  ZROOM('#3a2a5e', '#6a4a7e', 1300);
  G(540, 410, K(f, 1845, 4), 'TÁCH RA ĐƯỢC', '#fde3e3', 74);
  const sh = prog(f, 1850, 1862);
  ZSW(270, 760, .75, 'NẰM XUỐNG', false, '#7ad98a'); ZSW(810, 760, .75, 'NÃO NGỦ', f > 1862, '#7ad98a');
  for (let i = 0; i < 4; i++) { const sp = sh * (i < 2 ? -1 : 1) * 30; ell(380 + i * 106 + sp, 760 + sh * (i % 2 ? 18 : -18), 30, 20, '#ffe45e', 7, 0); }
  if (sh > 0 && sh < 1) for (let i = 0; i < 6; i++) star(540 + Math.cos(i) * 80 * sh, 760 + Math.sin(i) * 80 * sh, 14, '#fff1a6', 4);
  const q = pop(f, 1883); if (q > 0) { ZTAG(540, 1040, q, 'TRONG THÍ NGHIỆM', '#ffe45e'); at(540, 1250, q, () => { poly([[-60, -140], [60, -140], [160, 0], [-160, 0]], '#bfe8ff', 9); box(-70, -190, 140, 60, 10, '#bfe8ff', 9); ell(0, -30, 90, 24, '#7df0c8', 0); }); }
});
// 19. melatonin, bật nhịp ngủ
V(1946, f => {
  ZNIGHT(f); ZMOON(880, 700, .9);
  G(540, 410, K(f, 1946, 4), f < 1994 ? 'MELATONIN' : f < 2062 ? 'TIẾT RA BAN ĐÊM' : 'BẬT NHỊP NGỦ', '#fff6e6', 70);
  ZBOT(250, 920, 1.25 * pop(f, 1950), f);
  const a = prog(f, 2062, 2085); if (a > 0) { limb([[400, 900], [400 + 180 * a, 900]], '#ffe45e', 18); if (a > .9) poly([[590, 870], [640, 900], [590, 930]], '#ffe45e', 0); }
  ZBRAIN(840, 900, .85, f, { wave: f > 2110 ? 'slow' : 'fast', pulse: pop(f, 2110) > .5 ? .03 * Math.sin(f * .3) : 0 });
  ZSW(780, 1180, .9, 'NÃO NGỦ', false, '#7ad98a', prog(f, 2110, 2128));
});
// 20. cả khi chưa ngủ theo hành vi
V(2148, f => {
  ZNIGHT(f); ZMOON(880, 700, .9);
  G(540, 410, K(f, 2148, 4), f < 2181 ? 'VÀ NÓ LÀM VIỆC ĐÓ' : 'CHƯA NGỦ THEO HÀNH VI', '#fff6e6', f < 2181 ? 62 : 56);
  ZSW(270, 760, .75, 'NẰM XUỐNG', false, '#7ad98a'); ZSW(810, 760, .75, 'NÃO NGỦ', true, '#7ad98a');
  ZBRAIN(810, 1020, .5, f, { wave: 'slow' });
  ZLIZ(420, 1290, 1.25, { f, beard: 1, eye: 1 });
});
// 21. hai nút bấm khác nhau
V(2249, f => {
  ZROOM('#f0e6ff', '#b8a8d8', 1300);
  G(540, 410, K(f, 2249, 4), 'HAI NÚT BẤM KHÁC NHAU', '#ffe45e', 58);
  const a = Math.floor((f - 2290) / 24) % 2 === 0;
  const press = f > 2311;
  at(300, 780, 1, () => { ell(0, 20, 170, 120, '#8a5233', 10); ell(0, -12 + (press && a ? 14 : 0), 150, 100, '#e8484c', 10); words('NẰM XUỐNG', 0, -180, 54, '#3b1f3f', 0); });
  at(780, 780, 1, () => { ell(0, 20, 170, 120, '#3f5a8a', 10); ell(0, -12 + (press && !a ? 14 : 0), 150, 100, '#5a8ae8', 10); words('NÃO NGỦ', 0, -180, 54, '#3b1f3f', 0); });
  TI(540, 1330, .85, { expr: 'smug', arms: 'shrug', f });
});
// 22. không chữa mất ngủ, không khuyên uống gì
V(2369, f => {
  ZROOM('#f6ecd6', '#c9b08a', 1300);
  G(540, 410, K(f, 2369, 4), f < 2413 ? 'KHÔNG CHỮA MẤT NGỦ' : 'KHÔNG KHUYÊN UỐNG GÌ', '#fde3e3', 58);
  ZBOT(700, 940, 1.8, f); const q = pop(f, 2380); if (q > 0) at(700, 880, q, () => { ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.lineWidth = 34; ctx.strokeStyle = '#d83a3f'; ctx.stroke(); limb([[-176, -176], [176, 176]], '#d83a3f', 34); });
  TI(260, 1330, .85, { expr: 'smug', arms: 'shrug', f });
});
// 23. chỉ là nghiên cứu trên thằn lằn, cơ chế não
V(2468, f => {
  ZROOM('#dfeaf5', '#9fb4c8', 1300);
  G(540, 410, K(f, 2468, 4), f < 2512 ? 'NGHIÊN CỨU TRÊN THẰN LẰN' : 'CHỈ NÓI VỀ CƠ CHẾ NÃO', '#fff6e6', 54);
  ZLIZ(420, 1290, 1.3, { f, beard: 1, eye: 1 });
  const q = pop(f, 2520); if (q > 0) ZBRAIN(800, 860, .9 * q, f, { wave: 'slow' });
  ZSRC(f, 2468, 2588, 'Nguồn: Max Planck Neuroscience', '07/12/2026');
});
// 24. nằm im chưa chắc là não đã ngủ
V(2588, f => {
  ZNIGHT(f, '#26204f', '#4a4486');
  G(540, 410, K(f, 2588, 4), 'NẰM IM CHƯA CHẮC NGỦ', '#fff6e6', 62);
  ZBED(400, 1300, 1.15, { awake: true });
  ZBRAIN(820, 820, .8, f, { wave: 'fast' });
  ZSW(820, 1100, .8, 'NÃO NGỦ', false, '#7ad98a', 0);
  const q = pop(f, 2640); if (q > 0) at(300, 880 + Math.sin(f * .2) * 10, q, () => words('?', 0, 0, 160, '#ffe45e', 20));
});
// 25. kết: đêm qua, mấy hồi?
V(2700, f => {
  ZNIGHT(f); ZMOON(160, 720, .9);
  big('ĐÊM QUA', 540, 330, K(f, 2700, 3), 150, '#fff6e6', -.03);
  big('MẤY HỒI?', 540, 520, K(f, 2712, 3), 170, '#ffe45e', .02);
  ZWAVE(540, 880, 900, 300, 'slow', f, '#7df0c8', 1.1);
  ZBED(540, 1300, 1.25); ZZZ(720, 1080, f, 1);
  at(900, 1130 + Math.sin(f * .15) * 10, pop(f, 2722), () => words('?', 0, 0, 200, '#ffe45e', 24));
});

const SHOTS = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTS, [274, 647, 1222, 1485, 1946]);
