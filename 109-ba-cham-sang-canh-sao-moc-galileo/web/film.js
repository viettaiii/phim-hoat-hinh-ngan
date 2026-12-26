const TOTALX = 2705;
const SC = [];
const V = (a, fn) => SC.push({ a, fn });
const K = (f, a, d = 0) => pop(f, a + d);
const G = (x, y, s, t, col = '#fff6e6', size = 64) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1040, ctx.measureText(t).width + 80); box(-w / 2, -size * .85, w, size * 1.7, 28, col, 9); words(t, 0, 4, size, INK); }); };

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, l1) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 50px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(l1).width; ctx.fillStyle = 'rgba(30,20,60,.7)'; ctx.beginPath(); ctx.roundRect(24, 96, w + 40, 76, 16); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(l1, 44, 135); ctx.restore(); } };
const ZNIGHT = (f, top = '#10163f', bot = '#3d3a80', ground = true) => { const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 34; i++) { const r = 3 + rnd(i * 3 + 2) * 5 * (1 + .35 * Math.sin(f * .15 + i)); ell(rnd(i * 3) * 1080, 80 + rnd(i * 3 + 1) * 1150, r, r, '#fff6d0', 0); } if (ground) { poly([[-300, 1300], [200, 1230], [600, 1270], [1100, 1220], [1400, 1300], [1400, 2300], [-300, 2300]], '#25214f', 9); } };
const ZROOM = (wall, floor, fy = 1300) => { box(-300, -300, 1700, 2600, 0, wall, 0); box(-300, fy, 1700, 900, 0, floor, 8); };
const ZSTAR = (x, y, r, f, i) => star(x, y, r * (1 + .18 * Math.sin(f * .2 + i)), '#fff1a6', 4);
const ZJUP = (x, y, r, f = 0) => { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#e8c48a'; ctx.fill(); ctx.clip(); for (let i = -4; i <= 4; i++) box(-r - 10, i * r * .24 - r * .07 + Math.sin(f * .05 + i) * 3, r * 2 + 20, r * .14, 8, i % 2 ? '#c9945a' : '#f6e0b0', 0); ell(r * .3, r * .28, r * .16, r * .1, '#c2573a', 0); ctx.restore(); ell(x, y, r, r, null, 9); };
const ZDOT = (x, y, r, f, i = 0, col = '#fff6c0') => { const p = 1 + .15 * Math.sin(f * .2 + i * 1.7); ell(x, y, r * 2.1 * p, r * 2.1 * p, 'rgba(255,240,170,.28)', 0); ell(x, y, r, r, col, Math.max(3, r * .22)); };
const ZTELE = (x, y, s, rot = 0, f = 0) => at(x, y, s, () => { limb([[0, 30], [-120, 320]], '#6d4226', 20); limb([[0, 30], [120, 320]], '#6d4226', 20); limb([[0, 30], [0, 330]], '#4d3320', 18); at(0, 0, 1, () => { box(-260, -48, 520, 96, 34, '#c9945a', 10); box(-60, -56, 36, 112, 6, '#ffd24a', 8); box(100, -56, 36, 112, 6, '#ffd24a', 8); box(250, -62, 46, 124, 10, '#3f74b5', 9); box(-300, -30, 50, 60, 10, '#8a5233', 8); }, rot); });
const ZGAL = (x, y, s, f = 0, o = {}) => at(x, y, s * 1.6, () => { const bob = Math.sin(f * .1) * 4; box(-62, -200, 124, 200, 42, '#7a4a8c', 9); box(-62, -140, 124, 26, 0, '#ffd24a', 0); ell(0, -262 + bob, 58, 58, SKIN, 9); poly([[-50, -250 + bob], [0, -170 + bob], [50, -250 + bob], [30, -210 + bob], [0, -196 + bob], [-30, -210 + bob]], '#f2f2f2', 7); box(-66, -334 + bob, 132, 44, 16, '#2f2430', 8); box(-86, -300 + bob, 172, 14, 6, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -268 + bob, 5, o.sad ? 2 : 6, INK, 0); if (o.arm) limb([[44, -170], [110, -200], [170 + o.arm * 20, -250]], '#7a4a8c', 28); else limb([[44, -170], [74, -110], [60, -80]], '#7a4a8c', 28); ell(o.arm ? 170 + o.arm * 20 : 60, o.arm ? -250 : -76, 16, 16, SKIN, 6); if (o.q) words('?', 100, -370 + bob, 96, '#ffe45e', 12); });
const ZEYE = (x, y, s, f = 0, look = 0) => at(x, y, s, () => { ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(0, -150, 170, 0); ctx.quadraticCurveTo(0, 150, -170, 0); paint('#fff6e6', 12); ell(look * 40, 0, 62, 62, '#3f74b5', 8); ell(look * 40, 0, 26, 26, INK, 0); ell(look * 40 - 18, -20, 11, 11, '#fff', 0); });
const ZBLINK = (f, p = 90) => 1 - Math.max(0, 1 - Math.abs(((f % p) - p / 2)) / 4) * 0;
const ZCAL = (x, y, s, head, hi, f = 0) => at(x, y, s, () => { box(-300, -320, 600, 640, 24, '#fff6e6', 12); box(-300, -320, 600, 130, 24, '#c23b3f', 12); words(head, 0, -255, 84, '#fff6e6'); for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) { const n = r * 5 + c + 1; box(-260 + c * 105, -150 + r * 115, 90, 90, 10, n === hi ? '#ffe45e' : '#efe8f3', 6); words(String(n), -215 + c * 105, -105 + r * 115, 44, INK); } if (hi) { const k = easeOut(prog(f, 8, 24)); const c = (hi - 1) % 5, r = Math.floor((hi - 1) / 5); ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = '#e8484c'; ctx.beginPath(); ctx.ellipse(-215 + c * 105, -105 + r * 115, 66 * k, 62 * k, 0, 0, TAU); ctx.stroke(); ctx.restore(); } });
const ZDASH = (x1, y1, x2, y2, col = '#fff6e6', w = 6) => { const n = 14; for (let i = 0; i < n; i += 2) limb([[x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n], [x1 + (x2 - x1) * (i + 1) / n, y1 + (y2 - y1) * (i + 1) / n]], col, w); };
const ZSTRIP = (x, y, jx, dots, label, f, a) => at(x, y, 1, () => { box(-460, -130, 920, 260, 36, '#1d1f50', 12); ZJUP(jx, 0, 62, f); dots.forEach((d, i) => ZDOT(d, 0, 20, f, i)); words(label, -330, -80, 50, '#fff6e6'); });
const ZCRATE = (x, y, s, t, col = '#d9a566', size = 44) => at(x, y, s, () => { box(-100, -105, 200, 105, 8, col, 8); box(-15, -105, 30, 105, 0, 'rgba(255,240,200,.55)', 0); if (t) { box(-85, -75, 170, 44, 8, '#fff6e6', 5); words(t, 0, -52, size * .6, INK); } });
const ZPAWN = (x, y, s, col, f = 0, o = {}) => at(x, y, s, () => { box(-52, -170, 104, 170, 40, col, 9); ell(0, -230, 56, 56, SKIN, 9); ell(0, -258, 56, 30, '#2f2430', 7); for (const d of [-1, 1]) ell(d * 20, -232, 5, 6, INK, 0); limb([[-16, -206], [0, -196], [16, -206]], INK, 5); });
const ZORB = (jx, jy, f, n, tr = true) => { const R = [200, 270, 340, 410]; R.slice(0, n).forEach((r, i) => { ctx.save(); ctx.strokeStyle = 'rgba(255,246,200,.3)'; ctx.lineWidth = 5; ctx.setLineDash([14, 14]); ctx.beginPath(); ctx.ellipse(jx, jy, r, r * .42, 0, 0, TAU); ctx.stroke(); ctx.restore(); const t = f * (.05 - i * .009) + i * 1.7; ZDOT(jx + Math.cos(t) * r, jy + Math.sin(t) * r * .42, 20, f, i); }); };

// ---------- cảnh ----------
// 1. móc
V(0, f => {
  ZNIGHT(f);
  ZJUP(540, 760, 190, f);
  const D = [-420, -310, 330];
  D.forEach((d, i) => ZDOT(540 + d, 760 + Math.sin(f * .12 + i) * 10, 28, f, i));
  const sx = ((f * 14) % 1500) - 200; limb([[sx, 200 + sx * .1], [sx - 120, 200 + (sx - 120) * .1]], '#fff6c0', 8);
  ZTELE(850, 1100, 1.1, -.55, f);
  ZGAL(200, 1330, .9, f, { arm: 1 });
  big('3 CHẤM', 540, 260, K(f, 0), 150, '#fff6e6', -.03); big('SÁNG', 540, 440, K(f, 0, 6), 160, '#ffe45e', .02);
  const t = K(f, 60, 0); G(800, 1330 - 0, 0, '', '#fff', 10);
  at(540, 1040, K(f, 20), () => { box(-210, -42, 420, 84, 24, 'rgba(30,20,60,.72)', 8); words('7/1/1610', 0, 4, 60, '#fff6e6'); });
});
// 2. dọn nhà
V(131, f => {
  const a = 131;
  ZNIGHT(f);
  ZJUP(540, 800, 170, f);
  const s = [-430, -300, 330], e = [-250, 250, 400], y0 = [0, 120, -140], e2 = [-150, 200, 150];
  s.forEach((d, i) => { const q = easeOut(prog(f, a + 20 + i * 8, a + 56 + i * 8)); const x = 540 + d + (e[i] - d) * q, y = 800 + e2[i] * q * (i === 1 ? -1 : 1) * .5; ZDOT(x, y, 28, f, i); ZCRATE(x, y - 40, .5 * (1 - .3 * q), '', '#d9a566'); });
  big('DỌN NHÀ', 540, 300, K(f, a), 175, '#ffe45e', -.03);
  TI(110, 1330, .6, { expr: 'shock', arms: 'hang', f });
  at(540, 1180, K(f, a, 10), () => { box(-300, -50, 600, 100, 28, 'rgba(30,20,60,.72)', 8); words('3 SAO ĐỔI CHỖ', 0, 6, 60, '#fff6e6'); });
});
// 3. NASA, kính 20 lần
V(201, f => {
  const a = 201;
  ZNIGHT(f, '#1a1f55', '#4a4690');
  ZTELE(540, 1000, 1.7, -.4, f);
  const lens = K(f, a, 14);
  at(830, 640, lens, () => { ell(0, 0, 150, 150, '#1d1f50', 14); const z = 1 + easeOut(prog(f, a + 20, a + 70)) * 2.2; ZSTAR(0, 0, 18 * z, f, 0); ell(0, 0, 150, 150, null, 14); });
  big('KÍNH', 380, 380, K(f, a), 140, '#fff6e6', -.03); big('20 LẦN', 380, 540, K(f, a, 10), 150, '#ffe45e', .02);
  ZGAL(180, 1330, .8, f, { arm: 1 });
  ZSRC(f, a, 341, 'Nguồn: NASA');
});
// 4. ba điểm sáng xếp thành hàng, trong ống kính
V(341, f => {
  const a = 341;
  ZNIGHT(f, '#0b0e30', '#2a2870', false);
  const r = 430; ctx.save(); ctx.translate(540, 800); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#10163f'; ctx.fill(); ctx.clip(); for (let i = 0; i < 14; i++) ell(-r + rnd(i * 2 + 5) * r * 2, -r + rnd(i * 2 + 6) * r * 2, 4, 4, '#fff6d0', 0); ZJUP(0, 0, 120, f); [-330, -230, 250].forEach((d, i) => ZDOT(d, Math.sin(f * .1 + i) * 6, 24, f, i)); ctx.restore(); ell(540, 800, r, r, null, 22);
  at(540, 1280, K(f, a, 6), () => { box(-60, -4, 120, 8, 4, '#e8484c', 0); });
  big('3 ĐIỂM SÁNG', 540, 250, K(f, a), 135, '#fff6e6', -.02);
  const t = K(f, 393, 0); if (t > 0) at(540, 1240, t, () => { box(-290, -50, 580, 100, 28, '#ffe45e', 9); words('XẾP THÀNH HÀNG', 0, 6, 62, INK); });
  [-330, -230, 250].forEach((d, i) => { const q = prog(f, 393 + i * 6, 405 + i * 6); if (q > 0) at(540 + d, 800, 1, () => { ctx.lineWidth = 8; ctx.strokeStyle = '#e8484c'; ctx.beginPath(); ctx.arc(0, 0, 44 * (1 + .2 * Math.sin(f * .3)), 0, TAU); ctx.stroke(); }); });
});
// 5. nghĩ là sao xa
V(430, f => {
  const a = 430;
  ZNIGHT(f);
  ZGAL(220, 1330, .85, f, { sad: false });
  const q = K(f, a, 4);
  at(620, 700, q * .9, () => { ell(0, 0, 400, 270, '#fff6e6', 11); for (let i = 0; i < 12; i++) ZSTAR(-290 + (i % 6) * 118, -90 + Math.floor(i / 6) * 150 + (i % 2) * 20, 14 + (i % 3) * 5, f, i); ZJUP(-30, 0, 55, f); });
  at(360, 960, q, () => { ell(0, 0, 24, 24, '#fff6e6', 7); ell(-40, 50, 12, 12, '#fff6e6', 6); });
  big('SAO Ở', 540, 290, K(f, a), 135, '#fff6e6', -.02); big('RẤT XA', 540, 450, K(f, a, 8), 145, '#ffe45e', .02);
});
// 6. sao đứng yên
V(507, f => {
  const a = 507;
  ZNIGHT(f, '#16205a', '#4d4a98');
  for (let i = 0; i < 9; i++) { const x = 130 + (i % 3) * 400 + (i > 5 ? 60 : 0), y = 640 + Math.floor(i / 3) * 190; ZSTAR(x, y, 30, f, i); at(x, y + 60, 1, () => limb([[0, 0], [0, 40]], '#8a909c', 8)); }
  const c = K(f, a, 10); if (c > 0) at(900, 600, c * .8, () => { ell(0, 0, 90, 90, '#4c9a72', 10); limb([[-40, 0], [-10, 34], [44, -34]], '#fff6e6', 16); });
  big('SAO ĐỨNG', 480, 340, K(f, a), 135, '#fff6e6', -.02); big('YÊN', 480, 500, K(f, a, 6), 160, '#ffe45e', .02);
  TI(760, 1330, .85, { expr: 'smug', arms: 'shrug', f });
  G(300, 1330, K(f, 559, 0), 'AI CŨNG BIẾT', '#fff0c9', 62);
});
// 7. nhìn lại
V(599, f => {
  const a = 599;
  ZROOM('#cfd8f0', '#8a909c', 1300);
  const b = Math.abs(Math.sin(f * .07));
  ZEYE(540, 760, 1.25, f, Math.sin(f * .1));
  at(540, 760, 1, () => { ctx.save(); ctx.strokeStyle = '#e8484c'; ctx.lineWidth = 22; ctx.lineCap = 'round'; const t = f * .1; ctx.beginPath(); ctx.arc(0, 0, 330, t, t + 4.2); ctx.stroke(); const ex = Math.cos(t + 4.2) * 330, ey = Math.sin(t + 4.2) * 330, dx = Math.cos(t + 4.2 + 1.57), dy = Math.sin(t + 4.2 + 1.57); poly([[ex + dx * 50, ey + dy * 50], [ex + dx * -10 + dy * 40, ey + dy * -10 - dx * 40], [ex + dx * -10 - dy * 40, ey + dy * -10 + dx * 40]], '#e8484c', 4); ctx.restore(); });
  big('NHÌN LẠI', 540, 300, K(f, a), 165, '#c23b3f', -.03);
  ZGAL(250, 1330, .85, f, { arm: 0 }); at(700, 1180, K(f, 640), () => { box(-260, -48, 520, 96, 28, '#c9f0c0', 10); words('THÓI QUEN TỐT', 0, 6, 54, '#1f7a43'); });
});
// 8. vài đêm sau
V(670, f => {
  const a = 670;
  ZNIGHT(f);
  for (let i = 0; i < 4; i++) { const s = pop(f, a + 4 + i * 8); if (s > 0) at(180 + i * 240, 560 + (i % 2) * 40, s, () => { ell(0, 0, 70, 70, '#fff6c0', 9); ell(26, -10, 62, 62, '#2a2870', 0); }); }
  big('VÀI ĐÊM SAU', 540, 330, K(f, a), 125, '#fff6e6', -.02);
  ZTELE(780, 1000, 1.2, -.5, f); ZGAL(280, 1330, .95, f, { arm: 1 });
  ZJUP(760, 650, 60, f); [-100, -40, 110].forEach((d, i) => ZDOT(760 + d, 650 + 20 * Math.sin(f * .2 + i), 12, f, i));
});
// 9. đã đổi vị trí
V(727, f => {
  const a = 727;
  ZROOM('#262a5c', '#1d1f50', 1500);
  big('ĐỔI VỊ TRÍ', 540, 280, K(f, a), 150, '#ffe45e', -.03);
  const k2 = K(f, a, 26), mv = easeOut(prog(f, a + 40, a + 80));
  const rows = [[-380, -280, 250], [-160, 240, 360]];
  ZSTRIP(540, 560, 0, [-300, -210, 220], 'ĐÊM 1', f, a);
  if (k2 > 0) at(540, 840, k2, () => { box(-460, -130, 920, 260, 36, '#1d1f50', 12); ZJUP(0, 0, 62, f); [-300 + 140 * mv, -210 + 400 * mv, 220 + 120 * mv].forEach((d, i) => ZDOT(d, 0, 20, f, i)); words('ĐÊM 2', -330, -80, 50, '#fff6e6'); });
  at(540, 1180, K(f, a, 60), () => { limb([[-120, -40], [-120, 40]], '#e8484c', 14); poly([[-150, 30], [-120, 70], [-90, 30]], '#e8484c', 4); limb([[120, -40], [120, 40]], '#e8484c', 14); poly([[90, 30], [120, 70], [150, 30]], '#e8484c', 4); });
  TI(180, 1330, .6, { expr: 'shock', arms: 'hang', f }); NA(900, 1330, .6, { expr: 'shock', arms: 'hang', f });
});
// 10. sao đi đây đi đó
V(842, f => {
  const a = 842;
  ZNIGHT(f);
  const x = 140 + ((f - a) * 5) % 900, wk = f * .35;
  at(x, 880 + Math.abs(Math.sin(wk)) * -20, 1.7, () => { star(0, 0, 70, '#fff1a6', 9); for (const d of [-1, 1]) ell(d * 22, -4, 7, 9, INK, 0); poly([[-16, 26], [0, 36], [16, 26]], null, 5, true); limb([[-20, 64], [-34 + Math.sin(wk) * 26, 150]], INK, 12); limb([[20, 64], [34 - Math.sin(wk) * 26, 150]], INK, 12); box(46, 40, 78, 60, 8, '#c9945a', 7); });
  big('SAO BIẾT ĐI', 540, 300, K(f, a), 125, '#fff6e6', -.02); big('ĐÂY ĐI ĐÓ', 540, 460, K(f, a, 8), 125, '#ffe45e', .02);
  at(880, 1180, K(f, 900), () => { words('?', 0, Math.sin(f * .2) * 10, 220, '#ffe45e', 20); });
});
// 11. ngọn đèn
V(949, f => {
  const a = 949;
  ZROOM('#3a3568', '#2a2550', 1300);
  const q = K(f, a, 4);
  at(540, 760, q, () => { ell(0, 0, 470, 330, '#fff6e6', 12); const d = f < 1031 ? 0 : easeOut(prog(f, 1031, 1060)); at(-40, 70, 1, () => { limb([[0, 0], [0, 150]], '#8a909c', 14); poly([[-70, 20], [70, 20], [40, -90], [-40, -90]], '#ffd24a', 9); ell(0, -110, 50, 50, '#fff1a6', 8); });
    [[-250, -60], [-190, -130], [-150, 10]].forEach(([x, y], i) => ZDOT(x + d * 400 + (i === 1 ? 30 * d : 0), y + (i - 1) * 20 * d, 22, f, i)); });
  at(380, 1110, q, () => { ell(0, 0, 22, 22, '#fff6e6', 7); ell(-34, 46, 12, 12, '#fff6e6', 6); });
  TI(300, 1330, .85, { expr: 'smug', arms: 'hold', f });
  big('3 CHẤM SÁNG', 540, 250, K(f, a), 112, '#fff6e6', -.02);
  const t = K(f, 1031, 0); if (t > 0) at(540, 1180, t, () => { box(-290, -48, 580, 96, 28, '#ffe45e', 9); words('HÔM SAU: KHÁC CHỖ', 0, 6, 56, INK); });
});
// 12. nghĩ mắt có vấn đề
V(1082, f => {
  const a = 1082;
  ZROOM('#f6c47a', '#c99d78', 1300);
  for (let i = 0; i < 7; i++) poly([[540, 760], [540 + Math.cos(i * .9) * 1000, 760 + Math.sin(i * .9) * 1000], [540 + Math.cos(i * .9 + .3) * 1000, 760 + Math.sin(i * .9 + .3) * 1000]], 'rgba(255,246,200,.16)', 0);
  TI(540, 1330, 1.0, { expr: 'shock', arms: 'flail', f });
  at(540, 620, K(f, a, 6), () => { ZEYE(0, 0, .7, f, Math.sin(f * .3)); });
  big('MẮT MÌNH', 540, 280, K(f, a), 140, '#fff6e6', -.03); big('CÓ VẤN ĐỀ?', 540, 440, K(f, a, 8), 130, '#e8484c', .02);
  for (let i = 0; i < 3; i++) at([150, 930, 880][i], [620, 700, 1000][i], 1, () => words('?', 0, Math.sin(f * .2 + i) * 10, 160, '#ffe45e', 16));
});
// 13. theo dõi nhiều đêm
V(1193, f => {
  const a = 1193;
  ZROOM('#c9a077', '#8a5233', 1300);
  at(610, 800, K(f, a, 4) * .92, () => { box(-440, -440, 880, 880, 22, '#fff6e6', 12); words('NHIỀU ĐÊM', 0, -380, 76, '#c23b3f'); for (let r = 0; r < 5; r++) { const s = prog(f, a + 12 + r * 14, a + 26 + r * 14); box(-380, -310 + r * 150, 760, 120, 14, '#1d1f50', 8); if (s > 0) { ell(-250, -250 + r * 150, 36, 36, '#e8c48a', 6); [[-100, 0, 90], [-30, 40, 130], [60, 120, 70], [180, 260, 300]][r % 4].slice(0, 3).forEach((d, i) => ZDOT(-150 + 140 + d + i * 70 + (r * 37) % 80, -250 + r * 150, 12 * s, f, i)); } } });
  ZGAL(160, 1330, .8, f, { arm: 1 });
});
// 14. nghi ngờ
V(1304, f => {
  const a = 1304;
  ZROOM('#dcd0f0', '#9a8ab8', 1300);
  ZGAL(220, 1330, .95, f, { q: true, sad: true });
  at(810, 800, K(f, a, 4), () => { box(-250, -170, 500, 340, 40, '#fff6e6', 12); words('ĐIỀU MÌNH', 0, -50, 60, INK); words('VỪA TIN', 0, 40, 80, '#c23b3f'); });
  if (f > a + 24) { const k = easeOut(prog(f, a + 24, a + 36)); limb([[560, 900], [560 + 500 * k, 900]], '#e8484c', 14); }
  big('NGHI NGỜ', 540, 280, K(f, a), 160, '#fff6e6', -.03);
});
// 15. một đêm vs nhiều đêm
V(1373, f => {
  const a = 1373;
  ZROOM('#cfe3ea', '#8fa7b8', 1300);
  const l = K(f, a, 2), r = K(f, 1427, 0);
  at(280, 760, l, () => { box(-230, -300, 460, 600, 28, '#fff6e6', 12); words('MỘT ĐÊM', 0, -240, 66, INK); ZJUP(0, -80, 70, f); ZDOT(-110, -80, 14, f, 0); ZDOT(100, -80, 14, f, 1); box(-190, 70, 380, 110, 20, '#ffe45e', 9); words('CHỐT NHANH', 0, 128, 56, INK); });
  at(800, 760, r, () => { box(-230, -300, 460, 600, 28, '#fff6e6', 12); words('NHIỀU ĐÊM', 0, -240, 62, INK); for (let i = 0; i < 4; i++) { box(-190, -170 + i * 62, 380, 48, 10, '#1d1f50', 6); ZDOT(-110 + i * 70 + (i % 2) * 30, -146 + i * 62, 9, f, i); } ell(0, 130, 54, 54, '#4c9a72', 9); limb([[-24, 130], [-6, 152], [30, 108]], '#fff6e6', 14); });
  cross(f, 1400, 280, 680, 100);
  big('MỘT ĐÊM', 540, 220, 0, 100); G(540, 1130, K(f, 1477, 0), 'KHÓ HƠN, NHƯNG ĐÚNG HƠN', '#c9f0c0', 52);
});
// 16. điểm thứ tư
V(1512, f => {
  const a = 1512;
  ZNIGHT(f);
  ZJUP(540, 820, 160, f);
  [-340, -240, 290].forEach((d, i) => ZDOT(540 + d, 820 + Math.sin(f * .1 + i) * 8, 26, f, i));
  const q = easeOut(prog(f, a + 28, a + 60)), fx = 540 + 450 - q * 150;
  const sc = f < a + 28 ? 0 : 1; if (sc) { ZDOT(fx, 820 - (1 - q) * 300, 26 + 10 * (1 - q), f, 4, '#ffe45e'); }
  const bl = K(f, a + 60, 0); if (bl > 0) at(700, 820 + 200, bl, () => { box(-190, -44, 380, 88, 24, '#ffe45e', 9); words('ĐIỂM THỨ TƯ', 0, 6, 54, INK); });
  big('BỐN NGÀY SAU', 540, 290, K(f, a), 118, '#fff6e6', -.02);
  TI(120, 1330, .6, { expr: 'shock', arms: 'hang', f });
});
// 17. bốn điểm quay quanh sao Mộc
V(1594, f => {
  const a = 1594;
  ZNIGHT(f, '#0f1445', '#3a3a8a');
  ZJUP(540, 800, 120, f); ZORB(540, 800, f, 4);
  big('4 ĐIỂM', 540, 270, K(f, a), 160, '#fff6e6', -.03); big('ĐỔI CHỖ', 540, 430, K(f, a, 8), 150, '#ffe45e', .02);
  G(540, 1210, K(f, 1624, 0), 'QUANH SAO MỘC', '#fff0c9', 62);
  TI(100, 1330, .6, { expr: 'happy', arms: 'hang', f });
});
// 18. mỗi đêm hiểu thêm
V(1679, f => {
  const a = 1679;
  ZROOM('#e9d9b8', '#a8663c', 1300);
  for (let i = 0; i < 4; i++) { const s = pop(f, a + 4 + i * 12); if (s > 0) at(200 + i * 230, 1130 - i * 150, s, () => { box(-110, 0, 220, 220, 14, '#d9a566', 9); const g = ctx.createRadialGradient(0, -80, 10, 0, -80, 20 + i * 22); ell(0, -70, 36 + i * 14, 36 + i * 14, i === 3 ? '#fff1a6' : 'rgba(255,241,166,' + (0.35 + i * .2) + ')', 8); words('ĐÊM ' + (i + 1), 0, 100, 48, INK); }); }
  big('MỖI ĐÊM', 540, 260, K(f, a), 140, '#fff6e6', -.03); big('HIỂU THÊM', 540, 420, K(f, a, 8), 140, '#ffe45e', .02);
  G(330, 640, K(f, 1717, 0), 'MỘT CHÚT', '#c9f0c0', 60);
});
// 19. 15/1
V(1765, f => {
  const a = 1765;
  ZROOM('#cfe3ea', '#8fa7b8', 1300);
  ZCAL(470, 790, 1.1, 'THÁNG 1', 15, f - a);
  big('15/1', 540, 280, K(f, a), 190, '#c23b3f', -.03);
  const k = K(f, 1796, 0); if (k > 0) at(540, 1210, k, () => { box(-230, -52, 460, 104, 30, '#ffe45e', 10); words('KẾT LUẬN', 0, 8, 70, INK); });
  TI(940, 1330, .7, { expr: 'smug', arms: 'hang', f });
});
// 20. bốn vật quay quanh sao Mộc
V(1828, f => {
  const a = 1828;
  ZNIGHT(f, '#0f1445', '#3a3a8a');
  ZJUP(540, 860, 130, f);
  const o = prog(f, 1877, 1900); ZORB(540, 860, f, o > 0 ? 4 : 0);
  if (f < 1877) { for (let i = 0; i < 4; i++) ZSTAR(160 + i * 250, 700 + (i % 2) * 280, 26, f, i); cross(f, a + 6, 540, 860, 210); }
  big('KHÔNG PHẢI', 540, 270, K(f, a), 130, '#fff6e6', -.02); big('SAO XA', 540, 430, K(f, a, 6), 160, '#ffe45e', .02);
  const t = K(f, 1877, 0); if (t > 0) { at(540, 1240, t, () => { box(-440, -56, 880, 112, 30, '#c9f0c0', 10); words('4 VẬT QUAY QUANH SAO MỘC', 0, 8, 56, '#1f7a43'); }); }
});
// 21. không phải mọi thứ quay quanh Trái Đất
V(1945, f => {
  const a = 1945;
  ZNIGHT(f, '#10163f', '#3d3a80', false);
  ZORB(300, 800, f, 3);
  at(300, 800, 1, () => { ell(0, 0, 90, 90, '#3f74b5', 10); poly([[-40, -30], [0, -50], [30, -10], [10, 20], [-30, 10]], '#4c9a72', 5); });
  cross(f, a + 16, 300, 800, 130);
  ZJUP(800, 1000, 90, f); ZORB(800, 1000, f, 1);
  big('KHÔNG PHẢI MỌI THỨ', 540, 250, K(f, a), 92, '#fff6e6', -.02); big('QUAY QUANH', 540, 380, K(f, a, 8), 110, '#ffe45e', .02); big('TRÁI ĐẤT', 540, 520, K(f, a, 14), 130, '#ffe45e', -.02);
  TI(120, 1330, .55, { expr: 'happy', arms: 'hang', f });
});
// 22. kính nhỏ, cách nhìn mới
V(2063, f => {
  const a = 2063;
  ZROOM('#f6c47a', '#c99d78', 1300);
  const e = easeOut(prog(f, a + 30, a + 90));
  for (let i = 0; i < 9; i++) poly([[540, 820], [540 + Math.cos(i * .7 + f * .01) * 1300, 820 + Math.sin(i * .7 + f * .01) * 1300], [540 + Math.cos(i * .7 + f * .01 + .3) * 1300, 820 + Math.sin(i * .7 + f * .01 + .3) * 1300]], `rgba(255,246,200,${.1 + .12 * e})`, 0);
  ZTELE(540, 900, 1.0 + .35 * e, -.4, f);
  big('KÍNH NHỎ', 540, 280, K(f, a), 160, '#fff6e6', -.03);
  big('CÁCH NHÌN MỚI', 540, 450, K(f, 2089), 112, '#c23b3f', .02);
  for (let i = 0; i < 6; i++) ZSTAR(120 + i * 170, 1130 + (i % 2) * 60, 20, f, i);
});
// 23. Sidereus Nuncius, tháng ba
V(2149, f => {
  const a = 2149;
  ZROOM('#c9a077', '#8a5233', 1300);
  const s = pop(f, a);
  at(620, 800, s, () => { box(-290, -400, 580, 800, 20, '#3f4a8c', 14); box(-290, -400, 60, 800, 14, '#2c3566', 10); box(-190, -300, 420, 180, 10, '#fff6e6', 7); words('SIDEREUS', 20, -250, 64, INK); words('NUNCIUS', 20, -170, 64, INK); ZJUP(20, 50, 90, f); [-130, -70, 140].forEach((d, i) => ZDOT(20 + d, 50 + (i - 1) * 40, 12, f, i)); });
  at(800, 370, K(f, 2232, 0), () => { box(-170, -48, 340, 96, 26, '#ffe45e', 9); words('THÁNG 3', 0, 8, 62, INK); });
  big('CUỐN SÁCH', 540, 240, K(f, a), 120, '#fff6e6', -.02);
  ZGAL(110, 1330, .8, f, { arm: 0 });
});
// 24. sao Medici
V(2276, f => {
  const a = 2276;
  ZNIGHT(f, '#1d1f55', '#5a4c8c');
  ZJUP(540, 820, 150, f);
  [[-300, -80], [-230, 80], [260, -40], [330, 90]].forEach(([x, y], i) => { ZDOT(540 + x, 820 + y + Math.sin(f * .1 + i) * 8, 24, f, i, '#ffe45e'); for (let k = 0; k < 4; k++) { const t = k * TAU / 4 + f * .08; limb([[540 + x + Math.cos(t) * 40, 820 + y + Math.sin(t) * 40], [540 + x + Math.cos(t) * 62, 820 + y + Math.sin(t) * 62]], '#ffe45e', 6); } });
  at(540, 330, K(f, a), () => { box(-390, -100, 780, 200, 36, '#fff6e6', 12); words('SAO MEDICI', 0, 12, 118, '#7a4a8c'); });
  TI(100, 1330, .65, { expr: 'happy', arms: 'hang', f });
  at(560, 1160, K(f, a, 20), () => { box(-230, -46, 460, 92, 26, '#c9f0c0', 9); words('ĐỊNH ĐẶT TÊN', 0, 8, 54, '#1f7a43'); });
});
// 25. không chỉ là chiếc kính
V(2362, f => {
  const a = 2362;
  ZROOM('#dcd0f0', '#9a8ab8', 1300);
  ZTELE(540, 900, 1.4, -.3, f);
  cross(f, a + 20, 540, 860, 200);
  big('KHÔNG CHỈ', 540, 280, K(f, a), 135, '#fff6e6', -.02); big('LÀ CHIẾC KÍNH', 540, 440, K(f, a, 8), 110, '#ffe45e', .02);
  ZGAL(180, 1330, .8, f, { arm: 0 });
});
// 26. không tin ngay lần đầu
V(2464, f => {
  const a = 2464;
  ZROOM('#cfd8f0', '#8a909c', 1300);
  const p = Math.sin(f * .12) * 14;
  ZEYE(540, 760, 1.15, f, Math.sin(f * .1));
  at(540, 760, K(f, a + 10, 0), () => { box(-170, 180, 340, 90, 26, '#e8484c', 9); words('LẦN ĐẦU', 0, 232, 56, '#fff6e6'); });
  cross(f, 2496, 540, 760, 170);
  big('KHÔNG TIN NGAY', 540, 280, K(f, a), 100, '#fff6e6', -.02); big('LẦN ĐẦU?', 540, 430, K(f, 2496), 130, '#ffe45e', .02);
  ZGAL(220 + p, 1330, .85, f, { q: true });
});
// 27. thấy chưa đủ
V(2552, f => {
  const a = 2552;
  ZNIGHT(f, '#16205a', '#4d4a98', false);
  big('THẤY CHƯA ĐỦ', 540, 290, K(f, a), 118, '#fff6e6', -.02);
  ZEYE(300, 800, .75, f, 0); ZEYE(780, 800, .75, f, 0);
  at(540, 800, K(f, a, 20), () => { limb([[-140, 0], [140, 0]], '#ffe45e', 14); poly([[110, -40], [170, 0], [110, 40]], '#ffe45e', 5); });
  big('PHẢI THẤY LẠI', 540, 1070, K(f, 2574), 112, '#ffe45e', -.02);
  const k = K(f, 2580, 0); if (k > 0) at(540, 930, k, () => { ell(0, 0, 54, 54, '#4c9a72', 9); limb([[-24, 0], [-6, 22], [30, -20]], '#fff6e6', 14); });
});
// 28. kết: ai hay chốt sau một lần nhìn?
V(2607, f => {
  const a = 2607;
  ZROOM('#9a8ab8', '#6d5470', 1340);
  for (let i = 0; i < 9; i++) poly([[540, 800], [540 + Math.cos(i * .7 + f * .006) * 1300, 800 + Math.sin(i * .7 + f * .006) * 1300], [540 + Math.cos(i * .7 + f * .006 + .3) * 1300, 800 + Math.sin(i * .7 + f * .006 + .3) * 1300]], 'rgba(255,246,200,.08)', 0);
  big('AI HAY CHỐT', 540, 280, 1 + .02 * Math.sin(f * .2), 130, '#fff6e6', -.02); big('SAU 1 LẦN NHÌN?', 540, 440, 1 + .02 * Math.sin(f * .2), 110, '#ffe45e', .02);
  ZEYE(540, 760, .6, f, 0);
  const sh = Math.sin(f * .16) * 5;
  ZPAWN(220, 1320, 1.1, '#4c9a72', f); ZPAWN(860, 1320, 1.1, '#3f74b5', f);
  ZPAWN(540, 1320 + sh, 1.15, '#e0707f', f);
  const st = K(f, 2640, 0); if (st > 0) at(540, 1010, st, () => { ctx.save(); ctx.rotate(-.1); box(-170, -54, 340, 108, 16, 'rgba(255,246,230,.95)', 9); ctx.lineWidth = 9; ctx.strokeStyle = '#e8484c'; ctx.strokeRect(-156, -40, 312, 80); words('CHỐT!', 0, 8, 76, '#e8484c'); ctx.restore(); });
  for (const [x, i] of [[220, 0], [860, 1]]) at(x, 1030, 1, () => words('?', 0, Math.sin(f * .15 + i) * 8, 130, '#ffe45e', 14));
});

const SHOTSX = SC.map((s, i) => { const b = i + 1 < SC.length ? SC[i + 1].a : TOTALX; if (b <= s.a) throw new Error('scene order ' + i + ' at ' + s.a); return [s.a, f => { const cam = zoom(f, s.a, b, 1.0, 1.045, 540, 900); view(cam, 1, () => s.fn(f)); }]; });
film(SHOTSX, [131, 599, 1304, 1828, 2063, 2607]);
