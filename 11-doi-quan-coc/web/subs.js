// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 52, "Người ta nhập cóc về diệt bọ,"], [59, 98, "và cóc chẳng thèm diệt."], [107, 155, "Năm 1935,"], [161, 230, "ruộng mía ở Úc bị bọ phá tơi bời."], [236, 297, "Các chuyên gia rước về hơn một trăm con cóc,"], [301, 346, "đặt hết hy vọng vào chúng!"], [352, 393, "Cóc đẻ nhanh khủng khiếp,"], [396, 450, "được thả ra đồng hàng nghìn con."], [455, 524, "Nhưng bọ thì ở trên ngọn mía,"], [529, 567, "cóc thì ngồi dưới đất."], [572, 618, "Cóc ăn đủ thứ trên đời,"], [621, 657, "trừ việc được giao."], [661, 744, "Và thế là nước Úc lại đau đầu tìm cách..."], [747, 769, "diệt cóc."]];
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
