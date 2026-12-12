// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 37, "Bạn có hay thấy bạn bè"], [38, 90, "mình đông bạn hơn mình không?"], [133, 211, "Nghe như ghen tị, nhưng thật ra là toán học."], [257, 297, "Năm 1991,"], [316, 399, "nhà xã hội học Scott Feld chỉ ra một điều lạ."], [428, 440, "Trung bình,"], [459, 530, "bạn bè của bạn có nhiều bạn hơn chính bạn."], [571, 596, "Nghe vô lý đúng không?"], [626, 714, "Nếu ai cũng vậy, thì ai cũng ít bạn nhất à?"], [764, 787, "Thử một việc nhé."], [816, 865, "Bạn nghĩ về một người bạn thân của mình."], [894, 969, "Rồi đoán xem người đó có bao nhiêu bạn,"], [974, 994, "so với bạn."], [1038, 1066, "Mình im lặng 5 giây."], [1097, 1123, "Bạn cứ nghĩ đi."], [1309, 1323, "Xong rồi."], [1345, 1398, "Mình giải thích bằng một nhóm nhỏ nhé."], [1436, 1455, "Có năm người."], [1478, 1554, "Một người ở giữa, quen cả bốn người còn lại."], [1579, 1670, "Bốn người kia, mỗi người chỉ quen đúng một người,"], [1682, 1707, "là người ở giữa."], [1741, 1762, "Đếm bạn nhé."], [1787, 1827, "Người ở giữa có bốn bạn."], [1853, 1909, "Mỗi người ngoài rìa có một bạn."], [1937, 1967, "Cộng lại là tám."], [1993, 2019, "Chia cho năm người."], [2042, 2119, "Trung bình mỗi người có 1,6 bạn."], [2167, 2197, "Giờ hỏi ngược lại."], [2224, 2287, "Bạn của mỗi người có bao nhiêu bạn?"], [2324, 2414, "Người ngoài rìa chỉ có một bạn, là người ở giữa,"], [2427, 2447, "có bốn bạn."], [2483, 2527, "Người ở giữa có bốn bạn,"], [2545, 2594, "mỗi bạn chỉ có một bạn."], [2625, 2650, "Tính cho cả nhóm."], [2678, 2743, "Bốn người thấy bạn mình có bốn bạn."], [2768, 2832, "Một người thấy bạn mình có một bạn."], [2860, 2968, "Tổng là 17, chia năm, được 3,4."], [3005, 3076, "Vậy mỗi người trung bình có 1,6 bạn,"], [3098, 3179, "nhưng bạn của họ có tới 3,4 bạn."], [3216, 3311, "4 trên 5 người thấy bạn mình đông bạn hơn mình."], [3352, 3374, "Vì sao lại thế?"], [3404, 3462, "Vì người nhiều bạn xuất hiện trong"], [3463, 3524, "danh sách bạn của rất nhiều người."], [3562, 3625, "Người ở giữa được bốn người nhắc tới."], [3652, 3732, "Còn mỗi người ngoài rìa chỉ được nhắc tới một lần."], [3768, 3829, "Nên khi bạn chọn một người bạn bất kỳ,"], [3847, 3920, "bạn có nhiều khả năng chọn trúng người đông bạn."], [3953, 4030, "Đó gọi là thiên lệch về người đông bạn."], [4061, 4112, "Không phải bạn kém hấp dẫn đâu."], [4145, 4213, "Nhưng cần nhớ, đây là chuyện trung bình."], [4234, 4262, "Không phải ai cũng gặp."], [4295, 4329, "Người ở giữa thì không."], [4372, 4433, "Nghịch lý này nói về số người quen."], [4458, 4506, "Nó không đo chất lượng tình bạn."], [4529, 4581, "Nên lần sau lướt mạng xã hội,"], [4596, 4667, "thấy ai cũng đông bạn hơn mình, đừng buồn."], [4698, 4777, "Có thể bạn chỉ đang nhìn vào những người ở giữa."], [4811, 4847, "Cảm giác mình ít bạn,"], [4859, 4921, "đôi khi chỉ là một phép tính."]];
function subtitle(f) {
  const s = SUBS.find(([a, b]) => f >= a && f < b); if (!s) return;
  ctx.save();
  const LAND = W > H, MAXW = LAND ? 1560 : 880;
  ctx.font = `900 ${LAND ? 62 : 66}px Arial`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  // one line if it fits, otherwise the most balanced two-line split
  const words_ = s[2].split(' ');
  let lines = [s[2]];
  if (ctx.measureText(s[2]).width > MAXW) {
    let best = Infinity;
    for (let i = 1; i < words_.length; i++) {
      const two = [words_.slice(0, i).join(' '), words_.slice(i).join(' ')], wide = Math.max(...two.map(l => ctx.measureText(l).width));
      if (wide < best) { best = wide; lines = two; }
    }
  }
  const pop = .9 + .1 * back(prog(f, s[0], s[0] + 6));
  ctx.translate(W / 2, LAND ? H - 150 : 1560); ctx.scale(pop, pop);
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * (LAND ? 80 : 88);
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
