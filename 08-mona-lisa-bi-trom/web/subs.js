// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 46, "Hàng nghìn người từng xếp hàng"], [47, 100, "để ngắm một bức tường trống."], [121, 172, "Năm 1911,"], [174, 239, "một người thợ từng làm ở bảo tàng Louvre"], [241, 282, "trốn lại bên trong."], [290, 374, "Rồi ông ta ôm bức tranh nàng Mona Lisa,"], [377, 425, "lẳng lặng chuồn mất."], [441, 494, "Báo chí khắp nơi đăng ảnh nàng."], [495, 572, "Người chưa từng xem tranh cũng tò mò!"], [580, 617, "Hơn hai năm sau,"], [618, 663, "tên trộm bị bắt ở Ý."], [668, 736, "Nàng được rước về như ngôi sao."], [744, 810, "Hóa ra muốn thật nổi tiếng..."], [812, 870, "đôi khi phải bị trộm trước."]];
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
