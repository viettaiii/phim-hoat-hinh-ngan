// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 98, "Trên tàu Titanic, bạn chọn lên thuyền hay về lấy tiền?"], [114, 129, "Đáp án đây."], [144, 178, "Nếu bạn về lấy tiền."], [194, 272, "Hành lang chật kín, nước dâng từng bậc thang."], [286, 330, "Lúc bạn ôm túi tiền chạy ra,"], [340, 374, "thuyền gần như đã đi hết."], [390, 490, "Tiền vẫn còn, nhưng tiền không giúp bạn nổi trên biển."], [505, 536, "Còn nếu bạn lên thuyền."], [545, 594, "Bạn run cầm cập giữa đêm đen."], [603, 702, "2 giờ 20 sáng, con tàu không thể chìm... biến mất."], [716, 769, "Quanh bạn vang lên tiếng kêu cứu."], [780, 807, "Thuyền vẫn còn chỗ."], [821, 861, "Quay lại, hay chèo đi?"], [874, 954, "Ngoài đời, phần lớn các thuyền đã không quay lại."], [967, 1033, "Khoảng 4 giờ sáng, tàu Carpathia tới."], [1039, 1067, "Bạn sống rồi!"], [1075, 1176, "Nhưng khoảng 1.500 người đã không được may mắn như vậy."], [1189, 1255, "Nếu là bạn, bạn có quay lại cứu họ không?"]];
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
