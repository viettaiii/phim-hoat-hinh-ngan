// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[4, 68, "Mình đọc cho bạn một đoạn nói về tính cách."], [94, 127, "Bạn xem có đúng không nhé."], [176, 246, "Bạn cần người khác yêu mến và ngưỡng mộ,"], [263, 325, "nhưng đôi khi lại hay tự chê mình."], [365, 397, "Bạn có những điểm yếu,"], [416, 472, "song thường bù lại bằng điểm mạnh."], [512, 565, "Bên ngoài bạn có vẻ điềm tĩnh,"], [590, 644, "bên trong lại hay lo lắng."], [686, 759, "Có lúc bạn tự hỏi mình đã quyết định đúng chưa."], [816, 833, "Nghe thế nào?"], [859, 892, "Đúng quá đúng, phải không?"], [928, 952, "Nghĩ một chút xem."], [1062, 1082, "Giờ mình nói thật:"], [1111, 1170, "đoạn này mình viết cho tất cả mọi người,"], [1183, 1207, "không riêng bạn."], [1256, 1394, "Năm 1948, nhà tâm lý học Bertram Forer cho sinh"], [1395, 1470, "viên làm một bài trắc nghiệm tính cách."], [1510, 1566, "Rồi ông đưa mỗi người một bản kết"], [1567, 1627, "quả được cho là viết riêng cho họ."], [1667, 1771, "Thực ra, ai cũng nhận cùng một đoạn giống hệt nhau."], [1809, 1862, "Vậy mà sinh viên chấm độ chính"], [1863, 1937, "xác trung bình khoảng 4 trên 5 điểm."], [1982, 2061, "Hiện tượng này được gọi là hiệu ứng Forer,"], [2078, 2118, "hay hiệu ứng Barnum."], [2163, 2200, "Vì sao nó hiệu quả?"], [2230, 2258, "Có vài lý do."], [2292, 2362, "Một, các câu đều mơ hồ."], [2396, 2460, "Ai đọc cũng tìm được một lúc hợp với mình."], [2509, 2644, "Hai, câu nào cũng có hai mặt: đôi khi thế này,"], [2657, 2691, "nhưng đôi khi thế kia."], [2743, 2846, "Ba, đoạn mô tả toàn điều dễ nghe,"], [2860, 2900, "khen nhiều hơn chê."], [2956, 3039, "Bốn, ta chủ động tìm chỗ khớp,"], [3056, 3110, "và quên luôn chỗ không khớp."], [3173, 3218, "Cho nên đọc tử vi cho"], [3219, 3286, "vui là chuyện rất bình thường."], [3323, 3347, "Bạn để ý nhé:"], [3378, 3485, "những câu như bạn có tiềm năng chưa được phát huy,"], [3505, 3579, "hay bạn đang đứng trước một thay đổi,"], [3613, 3681, "câu nào cũng đúng với hầu hết mọi người."], [3735, 3799, "Có một cách tự thử rất đơn giản."], [3826, 3876, "Hãy đọc lá số của một cung khác,"], [3892, 3924, "không phải cung của bạn."], [3959, 4030, "Rất nhiều người đọc xong vẫn thấy hợp với mình."], [4070, 4122, "Một số thí nghiệm đã làm như vậy,"], [4136, 4185, "và kết quả cũng tương tự."], [4232, 4313, "Điều này không có nghĩa người tin tử vi là ngốc."], [4351, 4404, "Não của ai cũng thích tìm ý"], [4405, 4474, "nghĩa và tìm sự khớp với bản thân."], [4512, 4562, "Đó là cách ta hiểu thế giới,"], [4578, 4644, "và nó khá hữu ích trong nhiều chuyện khác."], [4683, 4719, "Chỉ cần nhớ một điều:"], [4753, 4855, "câu hợp với bạn chưa chắc được viết riêng cho bạn."], [4911, 4995, "Lần sau đọc một lá số, bạn thử hỏi:"], [5024, 5093, "câu này có đúng với người bạn thân của mình không?"], [5137, 5232, "Nếu đúng với cả người bạn thân, và cả hàng xóm,"], [5255, 5345, "thì đó có thể là một câu ai cũng thấy đúng."]];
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
