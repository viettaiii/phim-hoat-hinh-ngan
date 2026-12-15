const S = t => Math.round(t * 30);
const K = (f, t) => pop(f, S(t));
const SC = (t0, t1, bg, fn, z = [1.0, 1.05]) => [S(t0), f => { const a = S(t0), b = S(t1); const cam = LCAM(f, a, b, z[0], z[1]); LBG(f, bg); view(cam, 1, () => fn(f, a, b)); }];
const SG = (f, t, lines, size, o, y) => sign(LCX, y || (lines.length > 1 ? 170 : 120), K(f, t), lines, size, o);
const TW = '#fff6e6', TY = '#ffe9b0', TG = '#c9f0c0', TR = '#ffd6d6';

