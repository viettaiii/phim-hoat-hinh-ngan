// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 42, "Bạn có bao giờ nghe lại giọng"], [43, 117, "mình trong đoạn ghi âm và nghĩ: ủa,"], [135, 170, "giọng mình mà nghe lạ vậy?"], [219, 262, "Nhiều người còn thấy hơi ngượng."], [285, 346, "Không ai nói chuyện với bạn kiểu đó, đúng không?"], [380, 463, "Nhưng thật ra, người ta vẫn nghe giọng bạn"], [464, 504, "như vậy từ trước tới giờ."], [549, 590, "Vậy điều gì đang xảy ra?"], [629, 699, "Âm thanh đến tai người nghe bằng hai đường."], [734, 788, "Đường thứ nhất là qua không khí."], [827, 875, "Khi người khác nói chuyện với bạn,"], [894, 978, "âm thanh đi trong không khí, vào ống tai,"], [993, 1032, "làm màng nhĩ rung lên."], [1066, 1112, "Đó là cách bạn nghe mọi người."], [1151, 1183, "Khi bạn tự nói,"], [1200, 1251, "âm thanh cũng đi qua không khí đó."], [1295, 1339, "Nhưng còn có đường thứ hai."], [1373, 1455, "Âm thanh từ dây thanh quản còn truyền thẳng"], [1456, 1536, "qua xương mặt và xương sọ vào tai trong."], [1573, 1656, "Đường này gọi là dẫn truyền qua xương."], [1690, 1752, "Xương truyền những âm trầm tốt hơn."], [1784, 1895, "Vì vậy, khi tự nói, bạn nghe giọng mình trầm hơn,"], [1910, 1964, "đầy hơn, vang hơn."], [2015, 2054, "Còn bản ghi âm thì sao?"], [2088, 2165, "Micro chỉ thu âm thanh đi qua không khí,"], [2189, 2243, "giống hệt những gì người khác nghe thấy."], [2271, 2330, "Nên giọng trong bản ghi âm,"], [2345, 2428, "mới chính là giọng mọi người vẫn nghe từ bạn."], [2477, 2503, "Bạn thử ngay nhé."], [2536, 2633, "Áp hai bàn tay lên hai tai, như che tai lại,"], [2648, 2812, "rồi nói chậm: xin chào, mình đang thử giọng."], [2853, 2863, "Một."], [2905, 2918, "Hai."], [2960, 2972, "Ba."], [3018, 3032, "Bốn."], [3076, 3086, "Năm."], [3241, 3263, "Nghe thấy chưa?"], [3297, 3412, "Khi tai bị che, giọng bạn trầm hơn, dày hơn,"], [3422, 3432, "đúng không?"], [3469, 3567, "Vì các âm trầm được xương dẫn đến tai bạn."], [3607, 3646, "Giờ thử cách thứ hai."], [3679, 3758, "Đưa mặt gần một bức tường, nói một câu,"], [3777, 3829, "rồi lùi ra xa nói lại."], [3864, 3873, "Một."], [3909, 3922, "Hai."], [3961, 3973, "Ba."], [4163, 4264, "Mỗi lần đổi chỗ, giọng bạn nghe khác đi một chút."], [4296, 4385, "Vì tai bạn luôn nhận cả âm thanh trong không khí,"], [4399, 4459, "lẫn âm thanh truyền trong cơ thể."], [4503, 4554, "Vậy lần sau nghe lại giọng"], [4555, 4643, "ghi âm của mình thấy lạ, bạn đừng buồn."], [4676, 4783, "Đó mới là giọng mà cả thế giới vẫn đang nghe."]];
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
