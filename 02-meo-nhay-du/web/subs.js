// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [
  [0, 66, 'Không quân Anh từng thả mèo nhảy dù'],
  [66, 95, 'xuống rừng.'],
  [99, 151, 'Năm 1960,'],
  [151, 188, 'trên đảo Borneo,'],
  [188, 244, 'có những ngôi làng đang cầu cứu.'],
  [248, 325, 'Trước đó, người ta phun thuốc diệt muỗi.'],
  [325, 354, 'Muỗi chết,'],
  [354, 389, 'và nghe đâu...'],
  [389, 428, 'mèo cũng vắng dần.'],
  [433, 473, 'Thế là một kẻ khác'],
  [473, 500, 'mở tiệc.'],
  [503, 546, 'Cấp trên quyết định chi viện:'],
  [546, 565, 'máy bay,'],
  [565, 640, 'dù, và vài chục chiến binh biết kêu meo.'],
  [644, 690, 'Còn nhiệm vụ của họ?'],
  [691, 719, 'Bắt chuột.'],
];
function subtitle(f) {
  const s = SUBS.find(([a, b]) => f >= a && f < b); if (!s) return;
  ctx.save();
  ctx.font = '900 66px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  // one line if it fits, otherwise the most balanced two-line split
  const words_ = s[2].split(' ');
  let lines = [s[2]];
  if (ctx.measureText(s[2]).width > 880) {
    let best = Infinity;
    for (let i = 1; i < words_.length; i++) {
      const two = [words_.slice(0, i).join(' '), words_.slice(i).join(' ')], wide = Math.max(...two.map(l => ctx.measureText(l).width));
      if (wide < best) { best = wide; lines = two; }
    }
  }
  const pop = .9 + .1 * back(prog(f, s[0], s[0] + 6));
  ctx.translate(W / 2, 1560); ctx.scale(pop, pop);
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * 88;
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
