// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 32, "Có ba cánh cửa."], [55, 98, "Sau một cánh có chiếc xe."], [125, 189, "Sau hai cánh còn lại chỉ có con dê."], [228, 255, "Bạn chọn một cửa đi."], [282, 337, "Cứ chọn trong đầu, mình chờ một chút."], [369, 377, "Một."], [404, 417, "Hai."], [443, 451, "Ba."], [594, 613, "Xong rồi chứ?"], [647, 683, "Giờ người dẫn chương trình,"], [692, 754, "người biết chính xác xe nằm sau cửa nào,"], [767, 805, "mở ra một cánh cửa khác."], [832, 873, "Và sau đó là con dê."], [918, 1017, "Ông ấy hỏi: bạn muốn giữ nguyên cửa đã chọn,"], [1029, 1077, "hay đổi sang cánh cửa còn lại?"], [1121, 1142, "Nghĩ thử nhé."], [1176, 1293, "Còn hai cửa, một cửa có xe, một cửa có dê."], [1321, 1391, "Vậy là năm mươi, năm mươi, đúng không?"], [1417, 1469, "Giữ hay đổi cũng như nhau."], [1519, 1543, "Sai rồi."], [1576, 1608, "Nếu bạn đổi cửa,"], [1624, 1687, "cơ hội thắng của bạn tăng gấp đôi."], [1736, 1767, "Nghe vô lý đúng không?"], [1799, 1834, "Bạn không đơn độc đâu."], [1876, 1988, "Khi chuyện này được đăng trên một tờ báo ở Mỹ năm 1990,"], [2009, 2066, "hàng nghìn người viết thư phản đối,"], [2085, 2146, "trong đó có cả người có bằng tiến sĩ."], [2189, 2226, "Vậy sự thật là gì?"], [2266, 2316, "Hãy quay lại lúc bạn mới chọn."], [2348, 2365, "Lúc đó,"], [2380, 2475, "bạn có 1/3 cơ hội chọn đúng cửa có xe."], [2505, 2575, "Và 2/3 cơ hội chọn nhầm."], [2612, 2719, "Hai phần ba kia không biến mất khi người dẫn mở cửa dê."], [2745, 2812, "Nó dồn hết vào cánh cửa còn lại."], [2850, 2977, "Cho nên, nếu giữ cửa, bạn thắng 1/3 số lần."], [3009, 3109, "Nếu đổi cửa, bạn thắng 2/3 số lần."], [3163, 3190, "Vẫn chưa tin à?"], [3231, 3258, "Mình đổi cách nghĩ."], [3300, 3349, "Giả sử có một trăm cánh cửa."], [3373, 3393, "Bạn chọn một."], [3421, 3492, "Rồi người dẫn mở chín mươi tám cửa dê,"], [3504, 3551, "chỉ chừa lại đúng một cửa khác."], [3595, 3702, "Bây giờ, bạn vẫn giữ cửa đầu tiên, hay đổi?"], [3743, 3774, "Chắc ai cũng đổi."], [3799, 3911, "Vì cửa bạn chọn đầu tiên gần như chắc chắn là chọn bừa,"], [3937, 4049, "còn cửa người dẫn cố tình chừa lại thì rất đáng ngờ."], [4093, 4157, "Mình còn cho máy chơi thử rất nhiều ván,"], [4170, 4204, "giữ cửa mỗi lần,"], [4218, 4286, "rồi chơi lại bằng cách đổi cửa mỗi lần."], [4321, 4416, "Kết quả: giữ cửa thắng khoảng 1/3."], [4440, 4512, "Đổi cửa thắng khoảng 2/3."], [4539, 4561, "Đúng như tính."], [4616, 4676, "Nhưng có một điều kiện rất quan trọng:"], [4704, 4766, "người dẫn phải biết xe ở đâu,"], [4784, 4832, "và luôn mở cửa có dê."], [4870, 4929, "Nếu ông ấy mở cửa ngẫu nhiên,"], [4944, 4991, "lỡ mở trúng xe thì sao?"], [5024, 5084, "Khi đó mọi thứ thay đổi,"], [5098, 5155, "và giữ hay đổi lại như nhau."], [5205, 5299, "Cái làm nên cú lật, không phải ba cánh cửa."], [5325, 5368, "Mà là ông ấy biết."]];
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
