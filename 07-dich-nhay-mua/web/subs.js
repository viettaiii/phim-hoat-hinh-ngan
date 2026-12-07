// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 80, "Có một thành phố mà người ta nhảy mãi không dừng được."], [104, 157, "Mùa hè năm 1518,"], [164, 189, "ở Strasbourg,"], [200, 246, "một phụ nữ bỗng ra đường nhảy."], [260, 282, "Không nhạc,"], [285, 309, "không lễ hội."], [315, 374, "Bà nhảy hết ngày này sang ngày khác."], [391, 418, "Rồi người thứ hai,"], [420, 442, "thứ mười,"], [444, 500, "có tài liệu nói lên tới hàng trăm."], [518, 581, "Chính quyền họp khẩn và nghĩ ra diệu kế:"], [596, 630, "cứ để họ nhảy cho mệt."], [648, 722, "Họ dựng hẳn sân khấu, thuê cả nhạc công!"], [738, 762, "Kết quả..."], [766, 815, "người nhảy còn đông hơn."]];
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
