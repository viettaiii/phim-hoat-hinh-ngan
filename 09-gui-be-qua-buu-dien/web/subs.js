// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 80, "Có một cô bé được gửi về nhà bà bằng đường bưu điện."], [105, 150, "Năm 1914,"], [160, 238, "nước Mỹ mới mở dịch vụ gửi bưu kiện chưa lâu."], [254, 298, "Bé May muốn đi thăm bà,"], [307, 360, "nhưng vé tàu thì tốn kém."], [375, 425, "Bố mẹ bèn nghĩ ra một cách:"], [434, 478, "dán tem lên áo con."], [491, 536, "Tổng cộng 53 xu."], [548, 585, "Bé lên toa thư,"], [586, 640, "có người nhà làm bưu điện đi kèm."], [653, 694, "Bưu kiện đến tận cửa,"], [696, 748, "bà ký nhận một đứa cháu!"], [761, 784, "Về sau,"], [786, 826, "bưu điện phải dặn rõ:"], [834, 860, "làm ơn..."], [864, 911, "đừng gửi trẻ con nữa."]];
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
