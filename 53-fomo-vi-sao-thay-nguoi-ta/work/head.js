let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = s => { const i = DTEXT.indexOf(s); if (i < 0) throw new Error('no anchor: ' + s); return DAT[i]; };
const AF = (f, s) => f >= T(s) - 2;
const K = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const TW = '#fff6e6', TY = '#ffe9b0', TG = '#c9f0c0', TR = '#ffd6d6', SK = '#f6c9a0';
const LO = ['#f6b04a', '#f9c66a'], LG = ['#4c9a72', '#5aab80'], LB = ['#6fb0d8', '#82c0e4'], LP = ['#7d6bb0', '#8f7fc0'], LR = ['#e8484c', '#f06a6e'], LY = ['#e9c88a', '#f0d6a2'], LN = ['#2f2f4f', '#3b3b60'];
const TAG = (x, y, s, t, col = TW, size = 56, w = 500) => { if (s <= 0) return; at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; const ww = Math.max(w, ctx.measureText(t).width + 64); box(-ww / 2, -54, ww, 108, 22, col, 8); words(t, 0, 4, size, INK); }); };
const G = (f, s, x, y, t, col, size, w) => TAG(x, y, K(f, s), t, col, size, w);
const HAIR = ['#2f2430', '#7a4a2a', '#d9a93a', '#5a3a6a', '#2f2430', '#a8663c'], SHIRT = ['#4c9a72', '#6fb0d8', '#e8484c', '#7d6bb0', '#f6b04a', '#4c9a72'];
// Small bystander; up = head tilted to look at something high.
const PERS = (x, y, s, k, up = 0) => at(x, y, s, () => { box(-52, -10, 104, 150, 34, SHIRT[k % 6], 8); limb([[-24, 138], [-24, 196]], '#3a3a5a', 26); limb([[24, 138], [24, 196]], '#3a3a5a', 26);
  at(0, -62, 1, () => { ell(0, -26 + up * 8, 58, 36, HAIR[(k + 1) % 6], 7); ell(0, 6, 55, 56, SK, 7); const ey = up ? -18 : 6; ell(-18, ey, 6, 7, INK, 0); ell(18, ey, 6, 7, INK, 0); limb([[-12, up ? 16 : 32], [0, up ? 18 : 38], [12, up ? 16 : 32]], INK, 4); }, up ? -.12 : 0); });
const STREET = (f, c) => { sunburst(f, c[0], c[1]); box(-100, 1330, W + 200, 700, 0, '#c99a64', 0); limb([[-100, 1330], [W + 100, 1330]], INK, 8); };
const STALL = (x, y, s, text) => at(x, y, s, () => { box(-180, -150, 360, 300, 14, '#a8663c', 9); box(-210, -260, 420, 110, 20, '#e8484c', 9); words(text, 0, -203, 52, '#fff'); limb([[-180, -150], [-180, 140]], INK, 8); box(-120, -90, 240, 110, 10, '#3a2f48', 7); });
const QUEUE = (x0, y, n, f, s = 1, dx = 150) => { for (let i = n - 1; i >= 0; i--) PERS(x0 + i * dx, y + Math.sin(f * .12 + i) * 6, s, i); };
const TOWER = (x, y) => at(x, y, 1, () => { box(-190, -760, 380, 760, 14, '#cfd6ec', 10); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) box(-148 + j * 110, -720 + i * 110, 76, 70, 8, '#6fb0d8', 6); });
const SONGS = (x, y, f, counts, names = ['BÀI A', 'BÀI B', 'BÀI C']) => at(x, y, 1, () => { box(-420, -60, 840, 460, 40, TW, 10); names.forEach((n, i) => { const yy = 20 + i * 140; ell(-320, yy, 46, 46, '#7d6bb0', 8); words('♪', -320, yy + 4, 60, '#fff'); words(n, -160, yy + 4, 52, INK); if (counts) { const v = counts[i]; box(-40, yy - 26, 360 * v / 100 + 30, 52, 20, i === 0 ? '#e8484c' : '#6fb0d8', 7); } }); });
const COOKIE = (x, y, s) => at(x, y, s, () => { ell(0, 0, 66, 60, '#d99a52', 8); for (const [a, b] of [[-24, -18], [20, -10], [-6, 22], [30, 24], [-34, 14]]) ell(a, b, 10, 9, '#5a3a2a', 0); });
const JAR = (x, y, s, n) => at(x, y, s, () => { box(-190, -230, 380, 460, 70, 'rgba(230,248,255,.75)', 10); box(-150, -290, 300, 70, 20, '#e8484c', 9); [[-90, 150], [50, 160], [-20, 90], [100, 70], [-100, 40], [20, -10], [-80, -70], [90, -60], [0, -130], [-90, -160], [90, -160], [110, 150]].slice(0, n).forEach(([a, b]) => COOKIE(a, b, .9)); });
const SUN = (x, y, s, f) => at(x, y, s, () => { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + f * .02; limb([[Math.cos(a) * 110, Math.sin(a) * 110], [Math.cos(a) * 160, Math.sin(a) * 160]], '#ffd24a', 16); } ell(0, 0, 92, 92, '#ffd24a', 9); });
const NUM = (x, y, s, n, col) => at(x, y, s, () => { ell(0, 0, 90, 90, col, 10); words('' + n, 0, 6, 110, INK); });
function RUN(list, flashes = []) {
  const st = list.map(([a]) => a === null ? 0 : T(a) - 3);
  film(list.map(([a, bg, fn], i) => { const s = st[i], e = i + 1 < st.length ? st[i + 1] : TOTAL; if (e <= s) throw new Error('order ' + a);
    return [s, f => { const cam = zoom(f, s, e, 1.0, 1.045, 540, 900); if (typeof bg !== 'function') sunburst(f, bg[0], bg[1]); view(cam, 1, () => { if (typeof bg === 'function') bg(f); fn(f, s, e); }); }]; }), flashes.map(a => T(a) - 3));
}
