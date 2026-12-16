// Logo proposals Tí & Na, 1080x1080. renderFrame(n): 0 badge heads, 1 badge + name, 2 heads-only avatar over scene colors.
function head(who, cx, cy, s, expr) { // draws character, then caller clips; feet y chosen so head lands near (cx, cy)
  const fy = cy + 215 * s / .5 * .5; (who === 'TI' ? TI : NA)(cx, cy + 370 * s, s, { expr, arms: 'hips', f: 3 });
}
function badge(cx, cy, r, bg, ring) {
  ell(cx, cy, r + 14, r + 14, ring, 0); ell(cx, cy, r, r, bg, 0);
}
function pair(cx, cy, r, s) {
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r - 6, 0, 7); ctx.clip();
  head('TI', cx - r * .36, cy, s, 'happy'); head('NA', cx + r * .36, cy, s, 'wink'); ctx.restore();
}
const L = [
  () => { sunburst(0, '#3f6fa8', '#4c7fba'); badge(540, 540, 380, '#ffd24a', '#2f2430'); pair(540, 540, 380, 0.95); },
  () => { sunburst(0, '#e8484c', '#f06a6e'); badge(540, 430, 300, '#ffd24a', '#2f2430'); pair(540, 430, 300, 0.75);
    big('ỦA, HAY!', 540, 880, 1, 160, '#ffe45e', -.02); words('Tí và Na kể chuyện thường', 540, 1000, 46, '#fff6e6'); },
  () => { sunburst(0, '#2e9a9a', '#3cb0b0'); ell(540, 540, 330, 330, '#2f2430', 0); ell(540, 540, 316, 316, '#fff6e6', 0);
    ctx.save(); ctx.beginPath(); ctx.arc(540, 540, 316, 0, 7); ctx.clip(); sunburst(0, '#f4a6b8', '#f8bccb'); head('TI', 410, 540, 0.95, 'happy'); head('NA', 670, 540, 0.95, 'wink'); ctx.restore();
    ell(540, 540, 316, 316, 'rgba(0,0,0,0)', 0); },
];
window.renderFrame = n => { ctx.setTransform(1, 0, 0, 1, 0, 0); L[Math.round(n)](); };
