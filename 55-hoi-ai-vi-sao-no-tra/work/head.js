let DTEXT = '', DAT = [];
for (const p of PHR) { if (DTEXT) { DTEXT += ' '; DAT.push(p[0]); } const n = p[2].length; for (let i = 0; i < n; i++) DAT.push(Math.round(p[0] + (p[1] - p[0]) * i / n)); DTEXT += p[2]; }
const T = (s, from = 0) => { const i = DTEXT.indexOf(s, from); if (i < 0) throw new Error('no anchor: ' + s); return DAT[i]; };
const KA = (f, s, d = 0) => pop(f, T(s) - 2 + d);
const AF = (f, s) => f >= T(s) - 2;
const TW = '#fff6e6', TY = '#ffe9b0', TG = '#c9f0c0', TR = '#ffd6d6';
const LO = ['#f6b04a', '#f9c66a'], LG = ['#4c9a72', '#5aab80'], LB = ['#6fb0d8', '#82c0e4'], LP = ['#7d6bb0', '#8f7fc0'], LR = ['#e8484c', '#f06a6e'], LY = ['#e9c88a', '#f0d6a2'], LN = ['#2f2f4f', '#3b3b60'];
const TAG = (x, y, s, t, col = TW, size = 58, w = 500) => at(x, y, s, () => { ctx.font = `900 ${size}px Arial`; w = Math.max(w, ctx.measureText(t).width + 70); box(-w / 2, -55, w, 110, 22, col, 9); words(t, 0, 4, size, INK); });
const G = (f, s, x, y, t, col, size, w, d = 0) => TAG(x, y, KA(f, s, d), t, col, size, w);
// The talking machine (original): a screen with a face on a stand. mood: happy | smug | think | oops
const BOT = (x, y, s, f, mood = 'happy') => { if (s <= 0) return; at(x, y + Math.sin(f * .09) * 7, s, () => {
  limb([[0, -250], [0, -310]], INK, 14); ell(0, -325, 28, 28, mood === 'oops' ? '#e8484c' : '#ffe45e', 8);
  box(-270, -250, 540, 440, 70, '#8a8fb8', 11); box(-228, -208, 456, 356, 46, '#20263a', 8);
  const c = '#7dffd0';
  for (const d of [-1, 1]) { const ex = d * 100; if (mood === 'smug') limb([[ex - 46, -80], [ex, -108], [ex + 46, -80]], c, 18); else if (mood === 'oops') { limb([[ex - 36, -126], [ex + 36, -54]], c, 16); limb([[ex - 36, -54], [ex + 36, -126]], c, 16); } else if (blink(f, 5)) limb([[ex - 40, -90], [ex + 40, -90]], c, 16); else ell(ex + (mood === 'think' ? Math.sin(f * .12) * 24 : 0), -90, 34, 46, c, 0); }
  if (mood === 'think') { for (let i = 0; i < 3; i++) ell(-60 + i * 60, 50 - Math.max(0, Math.sin(f * .25 - i)) * 26, 17, 17, c, 0); }
  else if (mood === 'oops') limb([[-90, 75], [-30, 45], [30, 75], [90, 45]], c, 16);
  else limb([[-100, 30], [0, mood === 'smug' ? 76 : 96], [100, mood === 'smug' ? 10 : 30]], c, 18);
  box(-60, 190, 120, 60, 10, '#6a6f98', 9); box(-170, 240, 340, 55, 24, '#8a8fb8', 9);
}); };
const CARD = (x, y, s, w, h, col = TW) => at(x, y, s, () => box(-w / 2, -h / 2, w, h, 38, col, 11));
const PAGE_ = (x, y, s, rot = 0, mark) => at(x, y, s, () => { box(-110, -145, 220, 290, 14, TW, 9); for (let i = 0; i < 6; i++) limb([[-75, -95 + i * 40], [i === 5 ? 20 : 75, -95 + i * 40]], '#b8a890', 9); if (mark) words(mark, 0, 10, 130, '#e8484c', 14); }, rot);
const BOOK = (x, y, s, title, col = '#7d6bb0') => at(x, y, s, () => { box(-190, -250, 380, 500, 22, col, 11); box(-150, -190, 300, 150, 14, TW, 7); words(title, 0, -115, 46, INK); limb([[-190, 200], [190, 200]], TW, 14); }, -.05);
const LENS = (x, y, s) => at(x, y, s, () => { limb([[80, 80], [200, 200]], '#8a5a34', 46); ell(0, 0, 130, 130, 'rgba(200,235,255,.6)', 22); });
const XMARK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 90, 90, '#e8484c', 11); limb([[-38, -38], [38, 38]], '#fff', 22); limb([[-38, 38], [38, -38]], '#fff', 22); });
const OK = (x, y, s) => at(x, y, s, () => { ell(0, 0, 90, 90, '#4c9a72', 11); limb([[-40, 4], [-10, 36], [46, -28]], '#fff', 22); });
const NUM = (f, s, n) => at(170, 200, KA(f, s), () => { ell(0, 0, 110, 110, TY, 11); words(n, 0, 6, 130, INK); });
const V = (anchor, bg, fn, z = [1.0, 1.05]) => ({ a: anchor === null ? 0 : T(anchor) - 3, bg, fn, z });
function RUN(list) {
  film(list.map((s, i) => { const b = i + 1 < list.length ? list[i + 1].a : TOTAL; if (b <= s.a) throw new Error('scene order ' + i); return [s.a, f => { const cam = zoom(f, s.a, b, s.z[0], s.z[1], 540, 900); sunburst(f, s.bg[0], s.bg[1]); view(cam, 1, () => s.fn(f, s.a, b)); }]; }), []);
}
const LROW2 = (f, a, y) => { for (let i = 0; i < 4; i++) at(170 + i * 247, y, pop(f, a + i * 4), () => { box(-90, -10, 180, 190, 70, ['#4c9a72', '#6fb0d8', '#e8484c', '#f6b04a'][i], 10); ell(0, -80, 80, 80, '#ffdcbc', 10); ell(-28, -86, 9, 11, INK, 0); ell(28, -86, 9, 11, INK, 0); limb([[-30, -50], [0, -34], [30, -50]], INK, 8); }); };
