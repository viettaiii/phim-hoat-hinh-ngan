// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[5, 41, "Bạn có bao giờ bị một"], [42, 98, "đoạn nhạc cứ lặp mãi trong đầu,"], [103, 135, "đuổi thế nào cũng không đi?"], [179, 257, "Các nhà khoa học gọi chuyện này là sâu tai."], [289, 345, "Nghe vui, nhưng nó rất phổ biến."], [359, 399, "Phần lớn mọi người đều từng gặp."], [440, 467, "Giờ thử một việc nhé."], [497, 562, "Bạn hãy nghĩ tới một bài hát mà bạn rất quen."], [584, 646, "Chỉ nhẩm thầm trong đầu, không cần hát ra."], [678, 715, "Mình im lặng 5 giây."], [740, 751, "Bắt đầu."], [941, 955, "Xong rồi."], [988, 1056, "Bài hát đó có còn vang trong đầu bạn không?"], [1095, 1135, "Nếu có, chúc mừng,"], [1150, 1213, "bạn vừa tự tạo ra một con sâu tai."], [1244, 1284, "Vậy vì sao nó lại xảy ra?"], [1333, 1359, "Thành thật mà nói,"], [1370, 1426, "khoa học chưa có câu trả lời chắc chắn."], [1450, 1527, "Nhưng các nhà nghiên cứu đã nhận ra vài điểm chung."], [1566, 1580, "Điểm thứ 1."], [1607, 1647, "Sâu tai hay xuất hiện sau"], [1648, 1696, "khi ta vừa nghe một bài hát,"], [1710, 1762, "hoặc nghe đi nghe lại nhiều lần."], [1812, 1833, "Điểm thứ hai."], [1859, 1947, "Đoạn nhạc bị lặp thường rất ngắn, dễ nhớ,"], [1960, 1992, "giai điệu đơn giản."], [2005, 2032, "Hay là đoạn điệp khúc."], [2080, 2099, "Điểm thứ ba."], [2128, 2202, "Nó hay xuất hiện khi ta đang rảnh, đang mệt,"], [2212, 2244, "hoặc đang căng thẳng."], [2288, 2327, "Còn vì sao não làm vậy?"], [2357, 2404, "Có một giả thuyết được nhắc tới."], [2432, 2487, "Một đoạn nhạc ngắn, lặp lại,"], [2495, 2539, "như một vòng tròn chưa khép."], [2565, 2657, "Não cứ quay lại đầu vòng, rồi quay lại nữa."], [2700, 2764, "Nhưng nhớ nhé, đây là giả thuyết,"], [2776, 2835, "chưa phải điều đã được chứng minh chắc chắn."], [2886, 2927, "Vậy làm sao để đuổi nó đi?"], [2956, 3033, "Không có cách nào hiệu quả với tất cả mọi người."], [3052, 3102, "Nhưng có vài mẹo đáng thử."], [3149, 3165, "Mẹo thứ nhất."], [3191, 3264, "Nghe hết bài hát đó một lần cho trọn."], [3305, 3327, "Mẹo thứ hai."], [3355, 3462, "Làm một việc cần tập trung, như giải đố, đọc sách,"], [3473, 3494, "hay làm toán."], [3540, 3561, "Mẹo thứ ba."], [3590, 3640, "Một nghiên cứu nhỏ cho thấy"], [3641, 3695, "nhai kẹo cao su có thể giúp."], [3723, 3781, "Nhưng đó chỉ là một nghiên cứu nhỏ,"], [3790, 3818, "chưa đủ để nói chắc."], [3869, 3944, "Còn một cách hay làm mà thường không hiệu quả."], [3965, 4042, "Đó là cố ép mình đừng nghĩ tới nó."], [4069, 4163, "Bạn càng cố đẩy nó đi, nó thường càng quay lại."], [4206, 4279, "Nói thật, sâu tai không có hại gì."], [4298, 4353, "Phần lớn tự biến mất sau một lúc."], [4388, 4446, "Bài hát nào hay làm bạn mắc kẹt nhất?"], [4469, 4540, "Kể ở bình luận nhé, chỉ cần tả thôi,"], [4549, 4582, "không cần nói tên bài."], [4622, 4683, "Còn mình, sau khi làm video này,"], [4693, 4770, "đoạn nhạc đó đang vang lên trong đầu mình rồi."]];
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
