// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[4, 40, "Hơn hai nghìn năm trước,"], [56, 140, "có người đo được Trái Đất bằng một cái bóng."], [145, 176, "Ở thành Syene,"], [183, 236, "giữa trưa ngày hạ chí,"], [242, 333, "cây gậy dựng thẳng gần như không có bóng."], [337, 360, "Cùng lúc đó,"], [364, 406, "ở Alexandria,"], [413, 472, "cây gậy lại đổ bóng."], [476, 532, "Ông Eratosthenes nghĩ:"], [536, 624, "mặt đất mà phẳng thì đâu thể thế."], [628, 660, "Ông đo góc bóng,"], [666, 731, "được một phần năm mươi vòng tròn."], [735, 798, "Vậy lấy khoảng cách hai thành nhân năm mươi,"], [799, 860, "là ra cả vòng Trái Đất!"], [864, 925, "Chẳng cần đi vòng quanh thế giới..."], [927, 983, "chỉ cần để ý một cây gậy."]];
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
