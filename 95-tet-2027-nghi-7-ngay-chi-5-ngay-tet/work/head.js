const SKN = '#f6c9a0';
let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const L = DTEXT.toLowerCase(), q = s.toLowerCase(), i = L.indexOf(q); if (i < 0) throw new Error('no anchor: ' + s); if (L.indexOf(q, i + 1) >= 0) throw new Error('dup anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const SC = [];
const V = (anchor, fn) => SC.push({ a: anchor === null ? 0 : T(anchor) - 3, fn });
const G = (x, y, s, t, col = '#fff6e6', size = 58) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = Math.min(1000, ctx.measureText(t).width + 70); box(-w / 2, -58, w, 116, 26, col, 9); words(t, 0, 4, size, INK); }); };
const ZFMT = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ---------- đồ nghề (tiền tố Z) ----------
const ZSRC = (f, a, b, t) => { if (f >= a && f < b) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 34px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const w = ctx.measureText(t).width; ctx.fillStyle = 'rgba(30,20,60,.6)'; ctx.beginPath(); ctx.roundRect(28, 108, w + 24, 46, 14); ctx.fill(); ctx.fillStyle = '#fff6e6'; ctx.fillText(t, 40, 131); ctx.restore(); } };
const ZSTN = (f, a = '#8cc4e8', b = '#f6dcae', fl = '#b9a99a') => {
  const g = ctx.createLinearGradient(0, -200, 0, 1300); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-300, -300, 1700, 1700);
  for (let i = 0; i < 8; i++) box(-80 + i * 170, 900 - rnd(i + 3) * 300, 140, 800, 6, i % 2 ? 'rgba(120,130,175,.55)' : 'rgba(100,112,160,.55)', 6);
  for (let i = 0; i < 3; i++) { const x = ((f * (.6 + i * .3) + i * 400) % 1700) - 300; ell(x, 330 + i * 120, 120, 44, 'rgba(255,255,255,.55)', 0); }
  box(-300, 1240, 1700, 700, 0, fl, 8); box(-300, 1240, 1700, 36, 0, '#f2d36b', 0);
};
const ZTRAIN = (x, y, s, f, n = 3, col = '#c8433f', dir = 1) => at(x, y, s, () => {
  const j = Math.sin(f * 1.1) * 2;
  ctx.save(); ctx.translate(0, j);
  box(-380, -310, 380, 270, 46, col, 10); poly([[0, -300], [70, -140], [70, -40], [0, -40]], col, 10); box(-340, -250, 120, 100, 14, '#bfe6f5', 7); box(-190, -250, 130, 100, 14, '#bfe6f5', 7);
  box(-380, -150, 450, 40, 0, '#ffd24a', 6); ell(50, -120, 22, 22, '#fff1a6', 6); box(-250, -350, 80, 50, 12, '#4d535e', 7);
  for (const wx of [-300, -210, -60]) ell(wx, -36, 34, 34, '#3f3a46', 8);
  for (let i = 0; i < n; i++) {
    const ox = -400 - i * 470;
    limb([[ox + 20, -90], [ox - 0, -90]], '#4d535e', 14);
    box(ox - 440, -290, 430, 250, 30, '#eef0f6', 9); box(ox - 440, -170, 430, 44, 0, col, 6);
    for (let k = 0; k < 4; k++) box(ox - 410 + k * 100, -250, 76, 80, 14, '#9fd0f0', 6);
    for (const wx of [-340, -110]) ell(ox + wx, -36, 34, 34, '#3f3a46', 8);
  }
  ctx.restore();
}, 0, dir);
const ZTICKET = (x, y, s, o = {}) => at(x, y, s, () => {
  const bite = o.bite || 0, col = o.col || '#fff6e6', W0 = 600;
  box(-300, -170, W0 * (1 - bite), 340, 26, col, 10);
  box(-300, -170, W0 * (1 - bite), 76, 26, o.head || '#3f74b5', 10); box(-300, -120, W0 * (1 - bite), 26, 0, o.head || '#3f74b5', 0);
  if (bite < .45) words(o.title || 'VÉ TÀU TẾT', -300 + W0 * (1 - bite) / 2, -134, 54, '#fff6e6', 8);
  for (let i = 0; i < 3; i++) box(-250, -60 + i * 56, i === 2 ? 240 : 340 * (1 - bite * .6), 24, 10, '#cfc6d8', 0);
  for (let i = 0; i < 6; i++) box(-130 + i * 40 - 170, 162, 4, 8, 2, '#cfc6d8', 0);
  if (bite > 0) { const dx = 36 * easeOut(Math.min(1, bite * 3.4)); at(-300 + W0 * (1 - bite) + dx, 0 + bite * 40, 1, () => { box(0, -170, W0 * bite, 340, 26, '#e8484c', 10); if (o.label) words(o.label, W0 * bite / 2, 0, o.lsize || 100, '#fff6e6', 14); }, bite * .35); }
}, o.rot || 0);
const ZSTAMP = (x, y, s, t, col = '#e8484c', size = 90, rot = -.1) => { if (s > 0) at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const w = ctx.measureText(t).width + 70; ctx.save(); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.fillStyle = 'rgba(255,246,230,.85)'; ctx.beginPath(); ctx.roundRect(-w / 2, -size * .85, w, size * 1.7, 24); ctx.fill(); ctx.stroke(); ctx.restore(); words(t, 0, 4, size, col, 0); }, rot); };
const ZCLK = (x, y, s, ang, col = '#fff6e6', ring = 0, rc = '#e8484c') => at(x, y, s, () => {
  ell(0, 0, 190, 190, col, 12);
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12; limb([[Math.sin(a) * 150, -Math.cos(a) * 150], [Math.sin(a) * 172, -Math.cos(a) * 172]], INK, 8); }
  if (ring > 0) { ctx.save(); ctx.lineWidth = 26; ctx.strokeStyle = rc; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 226, -Math.PI / 2, -Math.PI / 2 + ring * TAU); ctx.stroke(); ctx.restore(); }
  limb([[0, 0], [Math.sin(ang) * 130, -Math.cos(ang) * 130]], INK, 14); limb([[0, 0], [Math.sin(ang / 12) * 85, -Math.cos(ang / 12) * 85]], INK, 20); ell(0, 0, 16, 16, '#e8484c', 5);
});
const ZCAL = (x, y, s, title, hl = [], col = '#e8484c') => at(x, y, s, () => {
  box(-260, -280, 520, 560, 28, '#fff6e6', 12); box(-260, -280, 520, 110, 28, col, 12); box(-260, -220, 520, 50, 0, col, 0); words(title, 0, -224, 60, '#fff6e6', 8);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const i = r * 7 + c, on = hl.includes(i); box(-226 + c * 70, -140 + r * 84, 58, 66, 10, on ? col : '#e6dfea', on ? 6 : 0); }
});
const ZSWAP = (x, y, s, f, col = '#4c9a72') => at(x, y, s, () => { const r = f * .04; for (const d of [0, Math.PI]) { ctx.save(); ctx.lineWidth = 34; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 130, d + r, d + r + 2.3); ctx.stroke(); ctx.restore(); const a = d + r + 2.3, px = Math.cos(a) * 130, py = Math.sin(a) * 130; poly([[px + Math.cos(a + 1.57) * 50, py + Math.sin(a + 1.57) * 50], [px + Math.cos(a + 1.57 - 2.2) * 60, py + Math.sin(a + 1.57 - 2.2) * 60], [px + Math.cos(a - 1.57 + 2.2) * 60 + 0, py + Math.sin(a - 1.57 + 2.2) * 60]], col, 5); } });
const ZCHECK = (x, y, s, on, bad = 0) => at(x, y, s, () => { box(-48, -48, 96, 96, 16, '#fff6e6', 9); if (on) { if (bad) { limb([[-24, -24], [24, 24]], '#e8484c', 16); limb([[24, -24], [-24, 24]], '#e8484c', 16); } else limb([[-24, 0], [-6, 22], [28, -24]], '#2c8a50', 16); } });
const ZCHIP = (x, y, s, t, col, size = 62, w = 420) => { if (s > 0) at(x, y, s, () => { box(-w / 2, -size * .85, w, size * 1.7, 28, col, 10); words(t, 0, 4, size, INK, 0); }); };
const ZPIN = (x, y, s) => at(x, y, s, () => { poly([[0, 0], [-60, -100], [60, -100]], '#e8484c', 8); ell(0, -130, 70, 70, '#e8484c', 9); ell(0, -130, 26, 26, '#fff6e6', 5); });
const ZPHONE = (x, y, s, f, btn = 1) => at(x, y, s, () => { box(-170, -300, 340, 600, 48, '#2f2430', 10); box(-146, -250, 292, 500, 20, '#fff6e6', 0); words('VÉ TÀU TẾT', 0, -190, 48, INK); box(-110, -140, 220, 110, 14, '#cfeaff', 6); box(-110, -10, 220, 40, 10, '#e6dfea', 0); const pl = 1 + Math.sin(f * .3) * .06; at(0, 140, pl, () => { box(-110, -45, 220, 90, 40, '#4c9a72', 8); words('MUA', 0, 4, 54, '#fff6e6', 8); }); });
const ZCOUNTER = () => { box(-60, 1000, 1200, 340, 22, '#8a5233', 11); box(-60, 980, 1200, 50, 14, '#a8663c', 9); box(540, 380, 440, 340, 18, '#d9c9a8', 10); box(570, 410, 380, 280, 10, '#bfe6f5', 6); };
const ZCAP = (x, y, s) => at(x, y, s, () => { poly([[-110, 0], [0, -34], [110, 0], [0, 30]], '#2f2430', 7); box(-60, 0, 120, 44, 10, '#2f2430', 7); limb([[110, 0], [120, 70]], '#ffd24a', 8); ell(120, 80, 12, 12, '#ffd24a', 4); });

