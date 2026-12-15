// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 40, "Quả phạt đền sắp được đá."], [59, 109, "Tí là thủ môn, và Tí đã chắc một điều:"], [113, 130, "mình phải bay."], [149, 210, "Bay trái hay bay phải cũng được, miễn là bay."], [229, 275, "Na đặt bóng xuống chấm, chạy đà,"], [275, 305, "rồi sút thẳng vào giữa."], [323, 371, "Tí đang nằm dài ở góc khung thành,"], [381, 424, "nhìn bóng lăn qua chỗ mình vừa đứng."], [442, 492, "Vì sao thủ môn cứ phải bay người?"], [510, 557, "Bóng từ chấm phạt đền đi rất nhanh."], [575, 640, "Chờ thấy rõ hướng rồi mới phản ứng thì thường đã muộn."], [660, 722, "Nên thủ môn hay phải chọn trước: trái, phải,"], [729, 746, "hoặc đứng yên."], [765, 796, "Năm 2007,"], [804, 873, "một nhóm nhà nghiên cứu công bố một bài khá thú vị."], [890, 981, "Họ xem lại 286 quả phạt đền ở các giải đỉnh cao."], [999, 1081, "Thủ môn bay sang một bên trong gần 94% số lần."], [1101, 1128, "Vậy bay có lợi không?"], [1147, 1228, "Khi bay sang trái, họ cản được khoảng 14%."], [1246, 1312, "Khi bay sang phải, khoảng 13%."], [1332, 1401, "Còn khi đứng giữa, con số là 33%."], [1418, 1492, "Na khoanh tay: thấy chưa, cứ đứng yên là được."], [1510, 1520, "Tí cãi:"], [1520, 1569, "đứng yên mà thủng lưới thì nhìn như tượng ấy."], [1587, 1641, "Và đó chính là điều các tác giả nghĩ tới."], [1658, 1706, "Họ hỏi 32 thủ môn chuyên nghiệp."], [1724, 1803, "Trong số người nói rằng tư thế có ảnh hưởng tới cảm giác,"], [1808, 1876, "đa số bảo: đứng yên mà thủng lưới thì buồn hơn."], [1894, 1951, "Bay rồi mà hụt, ít ra cũng là đã cố."], [1968, 2027, "Đứng im mà hụt, nghe như mình chẳng làm gì."], [2044, 2093, "Các tác giả gọi đó là thiên kiến hành động."], [2113, 2140, "Ta thích làm gì đó,"], [2149, 2195, "kể cả khi chờ đợi có thể tốt hơn."], [2215, 2264, "Nhưng khoan, đừng vội chê thủ môn."], [2281, 2309, "Trong số quả được xem,"], [2318, 2372, "chỉ có khoảng 18 lần họ đứng giữa."], [2383, 2408, "Quá ít để nói chắc."], [2426, 2466, "Và nếu thủ môn nào cũng đứng im,"], [2474, 2507, "người sút sẽ đổi hướng ngay."], [2527, 2627, "Năm 2026, một nghiên cứu làm lại, còn kết luận rằng,"], [2637, 2677, "bay người không phải là sai lầm."], [2695, 2749, "Cho nên bài học không phải là cứ đứng yên."], [2769, 2789, "Mà là tự hỏi:"], [2799, 2839, "mình làm việc này vì nó giúp ích,"], [2848, 2893, "hay chỉ để thấy mình đang làm gì đó?"], [2911, 2943, "Tin nhắn chưa ai trả lời,"], [2951, 2986, "bạn có nhắn thêm ba cái không?"], [3005, 3045, "Hàng bên kia có vẻ nhanh hơn,"], [3050, 3078, "bạn có đổi hàng không?"], [3097, 3156, "Đôi khi nước đi khó nhất là chờ thêm một nhịp."], [3175, 3238, "Quả sút tiếp theo, Tí quyết định đứng giữa."], [3254, 3308, "Na chạy đà, rồi sút vào góc trái."], [3326, 3347, "Tí đứng nghiêm như tượng."], [3367, 3421, "Na cười: cậu học được một nửa rồi đấy."], [3431, 3475, "Một nửa còn lại là nhìn cho kỹ,"], [3475, 3548, "để biết khi nào nên bay, và khi nào nên chờ."], [3573, 3647, "Còn bạn, lúc nào bạn làm chỉ để khỏi đứng yên?"]];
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
