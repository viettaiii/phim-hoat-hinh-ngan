// Tension toolkit for true-story / silent videos. Loaded when video.json has "drama": true.
// Do not redeclare these names in a film.js.
const helmet = col => { ctx.beginPath(); ctx.ellipse(0, -60, 146, 112, 0, Math.PI, TAU); ctx.closePath(); paint(col, 8); box(-152, -72, 304, 26, 12, col, 7); for (const d of [-1, 1]) limb([[d * 132, -48], [d * 96, 100]], '#2f2430', 8); };
const speed = (f, y0, y1, n = 14) => { for (let i = 0; i < n; i++) { const y = y0 + rnd(i) * (y1 - y0), x = ((rnd(i + 5) * 1600 - f * 55) % 1600 + 1600) % 1600 - 300; limb([[x, y], [x + 160, y]], 'rgba(255,255,255,.8)', 5); } };
const sparks = (x, y, f, n = 14) => { for (let i = 0; i < n; i++) { const a = -rnd(i + f) * Math.PI, r = 40 + rnd(i * 3 + f) * 130; limb([[x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r]], '#ffd24a', 5); } };
const note = (t, x, y, s) => sign(x, y, s, [t], 52);
// Text is queued and drawn after the colour grade so it stays bright. Use these inside cuts().
const TEXT = [];
const later = fn => { const m = ctx.getTransform(); TEXT.push(() => { ctx.save(); ctx.setTransform(m); fn(); ctx.restore(); }); };
const shout = (...a) => later(() => big(...a));
const label = (...a) => later(() => note(...a));

// Director. list: [[startFrame, (f, k) => draw, tilt, shake]], k = 0..1 through the cut.
// calm: frame where the danger grade starts to drain away. beats: [[fromFrame, period]] for the red pulse.
// bar: { from, to, icon(x, y, f) } threat closing in. flashes / black: frames.
function cuts(list, total, { calm = total, fade = 66, beats = [[0, 30]], bar = null, flashes = [], black = [] } = {}) {
  window.renderFrame = f => {
    let i = list.length - 1; while (list[i][0] > f) i--;
    const [from, draw, tilt = 0, amp = 0] = list[i], to = i + 1 < list.length ? list[i + 1][0] : total;
    const danger = 1 - prog(f, calm, calm + fade);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); TEXT.length = 0;
    ctx.save();
    const punch = f - from < 5 ? .06 * (1 - (f - from) / 5) : 0, z = (tilt || amp ? 1.1 : 1) + punch;
    ctx.translate(W / 2 + amp * (rnd(f) - .5) * 2, H / 2 + amp * (rnd(f + 77) - .5) * 2); ctx.rotate(tilt); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    draw(f, (f - from) / (to - from));
    ctx.restore();
    if (danger > 0) {
      ctx.save(); ctx.globalAlpha = danger; ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#e2c8c2'; ctx.fillRect(0, 0, W, H); ctx.restore();
      const period = beats.filter(b => b[0] <= f).pop()?.[1] ?? 30, pulse = Math.exp(-(f % period) / 5);
      const g = ctx.createRadialGradient(W / 2, H / 2, 520, W / 2, H / 2, 1180); g.addColorStop(0, 'rgba(130,0,10,0)'); g.addColorStop(1, `rgba(130,0,10,${.45 + .3 * pulse})`);
      ctx.save(); ctx.globalAlpha = danger; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
    TEXT.splice(0).forEach(d => d());
    if (bar && f >= bar.from && f < bar.to) {
      const x = lerp(150, 850, prog(f, bar.from, bar.to));
      box(120, 150, 840, 34, 17, '#f4f1ea', 7); box(126, 156, Math.max(20, x - 110), 22, 11, '#e8484c', 0);
      bar.icon(x, 168, f); ell(940, 167, 30, 30, '#ffd24a', 7); words('!', 940, 170, 40, INK);
    }
    if (black.some(([a, b]) => f >= a && f < b)) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); }
    for (const s of flashes) if (f >= s && f < s + 5) { ctx.fillStyle = `rgba(255,255,255,${.85 * (1 - (f - s) / 5)})`; ctx.fillRect(0, 0, W, H); }
  };
}
