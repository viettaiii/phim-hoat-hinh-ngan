// ---------- đồ nghề video 90 (tiền tố Z) ----------
const ZCR = '#fff6e6', ZY = '#ffe45e', ZR = '#e8484c', ZB = '#3f74b5', ZG = '#4c9a72', ZLB = '#cfeaff', ZP = '#7d6bb0', ZO = '#f6b04a';
const ZGRAD = (y0, y1, c0, c1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-100, y0, W + 200, y1 - y0); };
const ZSRC = (f, a, b, t) => { if (f >= a && f < b) { ctx.save(); ctx.font = '900 34px Arial'; const w = ctx.measureText(t).width + 44; ctx.restore(); box(30, 24, w, 62, 16, 'rgba(255,246,230,.94)', 5); words(t, 30 + w / 2, 56, 34, INK); } };
const ZMINH = (f, a, b, t = 'minh họa, không đúng tỉ lệ') => { if (f >= a && f < b) { ctx.save(); ctx.font = '900 32px Arial'; const w = ctx.measureText(t).width + 40; ctx.restore(); box(W - 30 - w, 24, w, 58, 16, 'rgba(255,246,230,.94)', 5); words(t, W - 30 - w / 2, 53, 32, '#8a3b34'); } };
const ZTAG = (x, y, s, t, size = 40, fill = ZCR, col = INK) => { if (s <= 0) return; at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 50; box(-w / 2, -size * .75, w, size * 1.5, size * .4, fill, 6); words(t, 0, 2, size, col); }); };
const ZTOP = (f, from, lines, size = 84, o = {}, y) => sign(960, y || (lines.length > 1 ? 178 : 140), pop(f, from), lines, size, o);
const ZARROW = (x1, y1, x2, y2, col = ZR, w = 20) => { limb([[x1, y1], [x2, y2]], col, w); const a = Math.atan2(y2 - y1, x2 - x1), L = 56; poly([[x2 + Math.cos(a) * 26, y2 + Math.sin(a) * 26], [x2 + Math.cos(a + 2.5) * L, y2 + Math.sin(a + 2.5) * L], [x2 + Math.cos(a - 2.5) * L, y2 + Math.sin(a - 2.5) * L]], col, 6); };
const ZSTARS = (f, n = 70, ymax = 640) => { for (let i = 0; i < n; i++) { const tw = .5 + .5 * Math.sin(f * .07 + i * 3.1); ell(rnd(i + 1) * W, rnd(i + 200) * ymax, 2 + tw * 3, 2 + tw * 3, '#fff6e6', 0); } };
const ZNIGHT = (f, o = {}) => {
  ZGRAD(0, H, o.top || '#141a4a', o.bot || '#4a3a86'); ZSTARS(f);
  for (let i = 0; i < 9; i++) { const x = i * 250 - 40, h = 150 + rnd(i + 5) * 110; poly([[x, 880], [x, 880 - h], [x + 130, 880 - h - 70], [x + 260, 880 - h], [x + 260, 880]], '#2a2358', 0); }
  for (let i = 0; i < 12; i++) { const x = 90 + i * 160 + rnd(i + 30) * 40, y = 700 + rnd(i + 60) * 130; if (rnd(i + 9) > .25) box(x, y, 34, 44, 6, ZY, 0); }
  box(-100, 860, W + 200, 400, 0, '#1d1848', 0);
};
const ZLN = (x1, y1, x2, y2, col, w) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.stroke(); };
const ZWALL = (f, c = '#f1d9a8', floor = '#c99a64', fy = 800) => { box(-100, -100, W + 200, fy + 100, 0, c, 0); for (let i = 0; i < 16; i++) ZLN(i * 130 - 20, 0, i * 130 - 20, fy, 'rgba(120,70,40,.09)', 10); box(-100, fy - 30, W + 200, 30, 0, '#a8663c', 0); box(-100, fy, W + 200, H, 0, floor, 0); ZLN(-100, fy, W + 100, fy, 'rgba(60,30,50,.35)', 6); for (let i = 0; i < 8; i++) ZLN(i * 300 - 100, fy, i * 300 - 260, H, 'rgba(60,30,50,.12)', 6); };
const ZWINDOW = (x, y, w, h, night = false) => { box(x, y, w, h, 14, night ? '#27235a' : '#cfeaff', 10); if (night) { ell(x + w * .7, y + h * .3, 26, 26, '#fff6e6', 0); ell(x + w * .3, y + h * .6, 4, 4, '#fff6e6', 0); ell(x + w * .5, y + h * .2, 3, 3, '#fff6e6', 0); } limb([[x + w / 2, y], [x + w / 2, y + h]], INK, 8); limb([[x, y + h / 2], [x + w, y + h / 2]], INK, 8); };
const ZLANT = (x, y, s, f, seed = 0) => at(x, y, s, () => {
  limb([[0, -60], [0, 40]], INK, 6); box(-30, 30, 60, 22, 8, ZY, 6); ell(0, 106, 62, 66, ZR, 8); for (const k of [-34, 0, 34]) { ctx.beginPath(); ctx.ellipse(k * .8, 106, Math.abs(k) * .5 + 6, 64, 0, 0, TAU); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(59,31,63,.55)'; ctx.stroke(); } box(-32, 160, 64, 20, 8, ZY, 6); limb([[0, 180], [0, 232]], ZY, 8); ell(0, 240, 12, 12, ZY, 5);
}, Math.sin(f * .05 + seed) * .09);
const ZLANTROW = (f, y = 0, n = 7) => { limb([[-60, y + 40], [W + 60, y + 60]], INK, 6); for (let i = 0; i < n; i++) ZLANT(100 + i * ((W - 200) / (n - 1)), y + 44 + i * 3, .62, f, i); };
const ZCLOUDB = (x, y, s, col = '#fff6e6') => at(x, y, s, () => { ell(-70, 10, 70, 52, col, 8); ell(20, -20, 80, 64, col, 8); ell(100, 14, 66, 48, col, 8); box(-120, 12, 280, 46, 24, col, 0); });
// trang lịch tháng: n ngày, tô vàng ngày <= hi, đánh dấu ô 30 nếu c30 (0 không, 1 ô trống nét đứt, 2 gạch đỏ)
function ZCAL(x, y, s, { n = 29, hi = 0, title = 'THÁNG CHẠP', head = ZR, c30 = 0, f = 0, pulse = 0, mark = [] } = {}) {
  at(x, y, s, () => {
    box(-330, -300, 660, 610, 28, ZCR, 10); box(-330, -300, 660, 104, 28, head, 10); box(-330, -240, 660, 44, 0, head, 0); limb([[-330, -196], [330, -196]], INK, 8);
    words(title, 0, -246, 56, ZCR); for (const k of [-190, 190]) box(k - 12, -332, 24, 64, 12, '#cfd3da', 6);
    const N = Math.max(n, c30 ? 30 : 0);
    for (let d = 1; d <= N; d++) {
      const i = d - 1, cx = -270 + (i % 7) * 90, cy = -140 + Math.floor(i / 7) * 86;
      if (d > n) { ctx.setLineDash([10, 9]); box(cx - 36, cy - 34, 72, 68, 14, null, 5); ctx.setLineDash([]); if (c30 === 2) { limb([[cx - 30, cy - 30], [cx + 30, cy + 30]], ZR, 14); limb([[cx + 30, cy - 30], [cx - 30, cy + 30]], ZR, 14); } else words(String(d), cx, cy, 44, 'rgba(59,31,63,.35)'); continue; }
      const on = d <= hi, last = d === hi && pulse;
      if (on) box(cx - 38, cy - 35, 76, 70, 14, mark.includes(d) ? ZR : ZY, 5);
      words(String(d), cx, cy, last ? 54 : 44, on && mark.includes(d) ? ZCR : INK);
    }
  });
}
// đồng hồ kim: h (0-24), m. label=true hiện số giờ số
function ZCLOCK(x, y, s, h, m, { label = true, glow = 0, night = false, size = 66, red = false } = {}) {
  at(x, y, s, () => {
    if (glow) ell(0, 0, 250 + glow * 30, 250 + glow * 30, 'rgba(255,228,94,.45)', 0);
    ell(0, 0, 215, 215, night ? '#e6dfea' : ZCR, 12); ell(0, 0, 180, 180, '#ffffff', 5);
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; limb([[Math.cos(a) * 150, Math.sin(a) * 150], [Math.cos(a) * 176, Math.sin(a) * 176]], INK, i % 3 ? 7 : 12); }
    const ah = ((h % 12) + m / 60) / 12 * TAU - Math.PI / 2, am = m / 60 * TAU - Math.PI / 2;
    limb([[0, 0], [Math.cos(ah) * 102, Math.sin(ah) * 102]], INK, 18); limb([[0, 0], [Math.cos(am) * 148, Math.sin(am) * 148]], red ? ZR : ZB, 12); ell(0, 0, 16, 16, ZR, 5);
    if (label) { const t = String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.floor(m)).padStart(2, '0'); box(-112, 226, 224, 74, 20, ZCR, 8); words(t, 0, 263, 56, INK); }
  });
}
// thanh một ngày 0h-24h; t24 = vị trí đánh dấu; fillTo = tô đến đâu
function ZDAYBAR(x, y, w, t24, { fillTo = null, col = ZY, tick = true, icon = true, lab = INK } = {}) {
  box(x - w / 2, y - 34, w, 68, 34, ZLB, 8);
  if (fillTo !== null && fillTo > 0) { ctx.save(); ctx.beginPath(); ctx.roundRect(x - w / 2, y - 34, w, 68, 34); ctx.clip(); box(x - w / 2 - 10, y - 34, (w + 10) * fillTo / 24, 68, 0, col, 0); ctx.restore(); box(x - w / 2, y - 34, w, 68, 34, null, 8); }
  if (tick) for (const h of [0, 6, 12, 18, 24]) { const px = x - w / 2 + w * h / 24; limb([[px, y + 34], [px, y + 52]], INK, 6); words(h + 'h', px, y + 84, 42, lab); }
  if (icon && t24 !== null) { const px = x - w / 2 + w * t24 / 24, day = t24 >= 6 && t24 < 18; at(px, y, 1, () => { if (day) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; limb([[Math.cos(a) * 44, Math.sin(a) * 44], [Math.cos(a) * 62, Math.sin(a) * 62]], '#f2b632', 8); } ell(0, 0, 38, 38, ZY, 8); } else { ell(0, 0, 38, 38, '#e6dfea', 8); ell(14, -8, 30, 30, '#4a3a86', 0); } }); }
}
// mặt trăng: mode 'new' (ngày không trăng), 'full', 'half'
function ZMOON(x, y, r, mode = 'full', f = 0) {
  at(x, y, 1, () => {
    if (mode === 'new') { ctx.setLineDash([16, 14]); ell(0, 0, r, r, 'rgba(20,26,74,.9)', 8); ctx.setLineDash([]); for (let i = 0; i < 3; i++) ell(-r * .3 + i * r * .3, -r * .25 + (i % 2) * r * .4, r * .1, r * .1, 'rgba(255,246,230,.18)', 0); return; }
    ell(0, 0, r, r, '#f4ead0', 8); for (const [dx, dy, rr] of [[-.3, -.2, .18], [.25, .1, .22], [-.1, .4, .12]]) ell(dx * r, dy * r, rr * r, rr * r, '#e2d4b2', 0);
    if (mode === 'half') { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false); ctx.closePath(); ctx.clip(); box(-r - 4, -r - 4, r * 2 + 8, r * 2 + 8, 0, '#3a3560', 0); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); }
  });
}
// Mặt Trời - Mặt Trăng - Trái Đất nhìn từ trên xuống, thẳng hàng. ph = 0..1 độ kéo giãn
function ZSUN(x, y, r, f) { at(x, y, 1, () => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + f * .01; limb([[Math.cos(a) * (r + 12), Math.sin(a) * (r + 12)], [Math.cos(a) * (r + 40), Math.sin(a) * (r + 40)]], '#f2b632', 10); } ell(0, 0, r, r, ZY, 9); }); }
function ZEARTH(x, y, r) { at(x, y, 1, () => { ell(0, 0, r, r, '#4f9fe0', 9); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r - 4, 0, TAU); ctx.clip(); ell(-r * .3, -r * .2, r * .4, r * .28, '#6cc48a', 5); ell(r * .35, r * .35, r * .3, r * .2, '#6cc48a', 5); ctx.restore(); }); }
function ZLUNAR(x, y, s, f, { moonX = 0, line = true, label = true } = {}) {
  at(x, y, s, () => {
    const sx = -560, mx = 130 + moonX, ex = 560;
    if (line) { ctx.setLineDash([18, 16]); limb([[sx, 0], [ex, 0]], 'rgba(59,31,63,.5)', 5); ctx.setLineDash([]); }
    ZSUN(sx, 0, 110, f);
    at(mx, 0, 1, () => { ell(0, 0, 54, 54, '#f4ead0', 8); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 50, Math.PI / 2, Math.PI * 1.5, false); ctx.closePath(); ctx.clip(); box(-60, -60, 120, 120, 0, '#3a3560', 0); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 54, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); });
    ZEARTH(ex, 0, 82);
    if (label) { words('MẶT TRỜI', sx, 200, 46, INK); words('MẶT TRĂNG', mx, 110, 46, INK); words('TRÁI ĐẤT', ex, 140, 46, INK); }
  });
}
// dải ngày: n ô, tô đến upto, hai hàng
function ZDAYS(x, y, n, upto, { per = 15, cell = 104, first = '', last = '', hiLast = false } = {}) {
  const rows = Math.ceil(n / per);
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / per), c = i % per, cx = x - (per - 1) * cell / 2 + c * cell, cy = y + r * (cell * .9);
    const on = i < upto, end = hiLast && i === n - 1 && on;
    box(cx - cell / 2 + 6, cy - cell * .4, cell - 12, cell * .8, 14, end ? ZR : on ? ZY : ZCR, 5); words(String(i + 1), cx, cy + 2, cell * .42, end ? ZCR : INK);
  }
}
// tờ báo nhỏ
function ZPAPER(x, y, s, lines = 4, rot = 0) { at(x, y, s, () => { box(-150, -110, 300, 220, 14, '#f4efe0', 8); box(-124, -88, 248, 40, 6, INK, 0); words('BÁO', 0, -68, 34, '#f4efe0'); for (let i = 0; i < lines; i++) limb([[-124, -22 + i * 28], [i % 2 ? 90 : 124, -22 + i * 28]], 'rgba(59,31,63,.55)', 7); }, rot); }
function ZGLASS(x, y, s, rot = -.5) { at(x, y, s, () => { ell(0, 0, 62, 62, 'rgba(207,234,255,.55)', 12); limb([[44, 44], [110, 110]], '#8a5233', 22); }, rot); }
function ZMAGN(x, y, s) { ZGLASS(x, y, s); }
// bàn phím giờ: hai đồng hồ số
function ZDIGI(x, y, s, t, label, { col = ZCR, sub = '' } = {}) { if (s <= 0) return; at(x, y, s, () => { box(-190, -100, 380, 200, 26, col, 10); words(label, 0, -62, 40, INK); words(t, 0, 20, 90, INK); if (sub) words(sub, 0, 80, 34, '#8a3b34'); }); }
function ZSCROLL(x, y, s, t1, t2) { at(x, y, s, () => { box(-250, -120, 500, 240, 26, ZCR, 10); words(t1, 0, -40, 66, INK); words(t2, 0, 50, 100, ZR); }); }
function ZCHECK(x, y, s, col = ZG) { at(x, y, s, () => { ell(0, 0, 60, 60, col, 8); limb([[-26, 2], [-6, 24], [30, -22]], ZCR, 14); }); }
function ZSTEP(x, y, s, n, t1, t2) { if (s <= 0) return; at(x, y, s, () => { box(-400, -120, 800, 240, 28, ZCR, 10); ell(-330, -66, 46, 46, ZR, 7); words(String(n), -330, -64, 56, ZCR); words(t1, 40, -56, 44, INK); words(t2, 40, 44, 70, ZB); }); }
function ZHOUSEN(x, y, s, f) { at(x, y, s, () => { box(-190, -190, 380, 190, 10, '#f3e0b8', 10); poly([[-240, -190], [0, -330], [240, -190]], '#a8442e', 10); box(-60, -130, 120, 130, 10, '#8a5233', 8); box(-160, -150, 70, 60, 8, ZY, 6); box(90, -150, 70, 60, 8, ZY, 6); ZLANT(-110, -178, .4, f, 1); ZLANT(110, -178, .4, f, 2); }); }
function ZBANH(x, y, s) { at(x, y, s, () => { box(-80, -80, 160, 160, 14, '#5aab80', 9); limb([[-80, 0], [80, 0]], '#3f7f5b', 8); limb([[0, -80], [0, 80]], '#3f7f5b', 8); ell(0, 0, 14, 14, '#fff6e6', 0); }); }
function ZBUS(x, y, s, f) { at(x, y, s, () => { box(-220, -170, 440, 150, 26, '#e8484c', 10); for (let i = 0; i < 4; i++) box(-190 + i * 98, -148, 80, 60, 8, ZLB, 6); box(140, -148, 66, 110, 8, ZLB, 6); for (const wx of [-120, 120]) { ell(wx, -8, 44, 44, '#3b1f3f', 6); ell(wx, -8, 14, 14, '#cfd3da', 0); } box(-120, -204, 240, 34, 12, '#fff6e6', 6); }); }
