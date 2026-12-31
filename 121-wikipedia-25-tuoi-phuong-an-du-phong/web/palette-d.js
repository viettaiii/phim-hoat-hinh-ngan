// Style D palette: every colour the drawing code sets is mapped at draw time, so any film.js gets the same muted look.
// Two colour families (blue-grey, brown), one mustard accent (strong yellows only; pale yellow walls become sand), dusty rust for reds, a navy ink; white becomes warm off-white.
(function () {
  function hls(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
    if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, l, s]; }
  function rgb(h, l, s) { if (!s) return [l * 255, l * 255, l * 255]; const q = l < .5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q,
    f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }; return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255]; }
  function mapRGB(r, g, b) {
    const [h, l, s] = hls(r, g, b), hd = h * 360;
    if (l > .93) return [241, 234, 216];
    if (l < .22 && s > .2) return [29, 36, 48];
    if (hd >= 35 && hd <= 62 && s > .5 && l > .45 && l < .72) return rgb(44 / 360, Math.min(.6, Math.max(.5, l * .75)), .72);
    if ((hd < 18 || hd > 335) && s > .45) return rgb(12 / 360, .42, .4);
    if (r === 255 && g === 201 && b === 160) return [230, 189, 155];
    return rgb((hd < 70 || hd > 330 ? 24 : 200) / 360, .14 + l * .6, Math.min(s, 1) * .32);
  }
  const cache = new Map();
  function mapColor(c) {
    if (typeof c !== 'string') return c;
    if (cache.has(c)) return cache.get(c);
    let out = c, m;
    if ((m = c.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i))) { let x = m[1]; if (x.length === 3) x = [...x].map(d => d + d).join(''); const v = mapRGB(parseInt(x.slice(0, 2), 16), parseInt(x.slice(2, 4), 16), parseInt(x.slice(4, 6), 16)); out = '#' + v.map(n => Math.round(n).toString(16).padStart(2, '0')).join(''); }
    else if ((m = c.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)\s*)?\)$/))) { const v = mapRGB(+m[1], +m[2], +m[3]).map(Math.round); out = m[4] === undefined ? `rgb(${v})` : `rgba(${v},${m[4]})`; }
    if (cache.size < 5000) cache.set(c, out); return out;
  }
  if (typeof module !== 'undefined') module.exports = { mapColor, mapRGB };
  if (typeof CanvasRenderingContext2D === 'undefined') return;
  for (const prop of ['fillStyle', 'strokeStyle']) {
    const d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, prop);
    Object.defineProperty(CanvasRenderingContext2D.prototype, prop, { get: d.get, set(v) { d.set.call(this, mapColor(v)); }, configurable: true });
  }
  const add = CanvasGradient.prototype.addColorStop;
  CanvasGradient.prototype.addColorStop = function (o, c) { return add.call(this, o, mapColor(c)); };
})();
