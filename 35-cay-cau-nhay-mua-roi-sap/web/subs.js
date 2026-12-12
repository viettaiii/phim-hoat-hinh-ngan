// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[4, 48, "Có một cây cầu thép khổng lồ,"], [76, 114, "và nó nhảy múa như dải"], [115, 168, "lụa trước khi rơi xuống nước."], [215, 329, "Đó là cầu Tacoma Narrows, ở bang Washington, nước Mỹ."], [374, 475, "Cầu mở cửa ngày mùng một tháng bảy năm 1940."], [520, 577, "Nhịp chính dài gần một cây số,"], [595, 635, "rất mảnh và rất hẹp."], [677, 758, "Nhưng ngay từ những ngày đầu, gió nhẹ thôi,"], [782, 833, "mặt cầu đã nhấp nhô như sóng."], [871, 983, "Dân địa phương đặt biệt danh cho nó: Galloping Gertie."], [1011, 1098, "Tạm dịch là cô Gertie phi nước đại."], [1145, 1188, "Rồi đến ngày 7 tháng 11,"], [1210, 1273, "chưa đầy 4 tháng sau lễ khai thông."], [1313, 1368, "Bạn đoán gió hôm đó mạnh cỡ nào?"], [1409, 1438, "Nghĩ 3 giây nhé."], [1534, 1601, "Khoảng 64 cây số một giờ."], [1643, 1707, "Gió mạnh, nhưng chưa phải bão."], [1743, 1810, "Vậy mà mặt cầu bắt đầu vặn xoắn."], [1840, 1968, "Một bên nâng lên, bên kia hạ xuống, rồi đổi chiều."], [1999, 2036, "Góc xoắn lớn dần."], [2065, 2145, "Người trên cầu bỏ xe, chạy bộ vào bờ."], [2191, 2307, "Khoảng một tiếng sau, nhịp chính gãy và rơi xuống nước."], [2356, 2413, "May mắn là không ai thiệt mạng."], [2444, 2539, "Nạn nhân duy nhất là một chú chó bị kẹt trong xe."], [2587, 2623, "Vậy vì sao cầu sập?"], [2668, 2753, "Một lời giải thích hay được kể là cộng hưởng,"], [2769, 2808, "như đẩy xích đu đúng nhịp."], [2847, 2914, "Nhưng nhiều kỹ sư ngày nay đính chính:"], [2946, 3017, "cách giải thích phổ biến đó chưa đúng hẳn."], [3060, 3136, "Mặt cầu quá mảnh và quá kín gió."], [3175, 3210, "Khi nó lệch đi một chút,"], [3234, 3325, "dòng gió đổi hướng và lại đẩy nó lệch thêm."], [3363, 3474, "Các kỹ sư gọi là dao động tự kích do gió."], [3523, 3573, "Bài học này không bị bỏ phí."], [3606, 3681, "Từ đó, các kỹ sư thử mô hình cầu"], [3682, 3744, "trong hầm gió trước khi xây thật."], [3788, 3840, "Cầu mới xây lại năm một nghìn"], [3841, 3909, "chín trăm năm mươi vẫn đứng đến nay."], [3964, 4049, "Đôi khi vật không sập vì quá yếu."], [4075, 4161, "Mà vì không ai nghĩ gió sẽ làm điều đó."], [4209, 4258, "Lần sau qua một cây cầu,"], [4280, 4344, "bạn nhớ tới cô Gertie nhé."]];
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
