// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 38, "Bạn có chắc mình nhìn thấy"], [38, 75, "hết những gì trước mắt không?"], [95, 116, "Thử một việc nhé."], [135, 180, "Có sáu người, chia làm hai đội:"], [188, 222, "áo trắng và áo đen."], [241, 277, "Hai đội cùng chuyền bóng cho nhau."], [295, 329, "Việc của bạn rất đơn giản."], [347, 410, "Hãy đếm thầm số lần đội áo trắng chuyền bóng."], [428, 491, "Chỉ đếm đội áo trắng, bỏ qua đội áo đen."], [507, 531, "Sẵn sàng chưa?"], [538, 549, "Bắt đầu."], [1317, 1328, "Dừng lại!"], [1346, 1379, "Bạn đếm được bao nhiêu lần?"], [1398, 1428, "Đáp án là 12 lần."], [1447, 1502, "Nhưng mình còn một câu hỏi khác."], [1520, 1563, "Bạn có thấy con khỉ đột không?"], [1580, 1593, "Đúng vậy."], [1597, 1619, "Giữa đoạn chuyền bóng,"], [1625, 1674, "có một con khỉ đột đi ngang qua."], [1692, 1751, "Nó bước vào giữa khung hình, đứng lại vỗ ngực,"], [1756, 1775, "rồi đi ra."], [1794, 1847, "Mình tua lại cho bạn xem nhé."], [1867, 1919, "Nếu bạn không thấy, bạn không hề đơn độc."], [1937, 1982, "Đây là thí nghiệm nổi tiếng của"], [1982, 2082, "hai nhà tâm lý học Simons và Chabris, năm 1999."], [2101, 2159, "Trong thí nghiệm gốc, khoảng một nửa số người"], [2159, 2192, "không nhận ra con khỉ đột."], [2210, 2229, "Họ không bị mù."], [2238, 2276, "Mắt họ vẫn nhìn thẳng vào nó."], [2294, 2326, "Chỉ là sự chú ý của"], [2326, 2364, "họ đã dồn hết vào việc đếm."], [2382, 2437, "Hiện tượng này có tên là mù do không chú ý."], [2454, 2508, "Não không thể xử lý mọi thứ cùng một lúc."], [2528, 2564, "Nó chọn một thứ để theo dõi,"], [2572, 2613, "và gạt phần còn lại ra ngoài."], [2633, 2658, "Một điều cần nói thật."], [2676, 2722, "Con số một nửa là của thí nghiệm gốc."], [2739, 2786, "Các lần làm lại cho kết quả khác nhau,"], [2796, 2850, "tùy cách đo và độ khó của việc đếm."], [2867, 2918, "Hiện tượng này có thật trong đời sống."], [2935, 2999, "Khi vừa lái xe vừa nhìn điện thoại, mắt vẫn mở."], [3019, 3085, "Nhưng ta có thể không thấy người đang băng qua đường."], [3103, 3136, "Hay khi bạn tìm chìa khóa,"], [3136, 3170, "mà nó nằm ngay trước mặt."], [3189, 3243, "Vậy nên lần sau thấy ai đó không để ý,"], [3243, 3260, "đừng vội trách."], [3278, 3331, "Có thể họ đang dồn chú ý vào thứ khác."], [3351, 3402, "Còn bạn, hôm nay bạn đã bỏ lỡ"], [3402, 3434, "điều gì ngay trước mắt mình?"]];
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
