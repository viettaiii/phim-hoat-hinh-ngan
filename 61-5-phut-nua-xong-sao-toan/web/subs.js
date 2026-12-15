// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 33, "Năm phút nữa là xong!"], [52, 100, "Tí nói câu đó lúc 7 giờ tối."], [117, 161, "Bài tập chỉ còn đúng một trang."], [181, 255, "Tí còn kịp gọt bút chì, sắp lại bàn,"], [265, 306, "rồi ngắm con mèo ngoài cửa sổ."], [325, 356, "Na hỏi: xong chưa?"], [375, 416, "Tí đáp: sắp, năm phút nữa."], [433, 465, "Đồng hồ điểm 9 giờ."], [481, 534, "Trang giấy vẫn trắng tinh."], [553, 605, "Vì sao năm phút của Tí dài 2 tiếng?"], [623, 668, "Do Tí lười hay do cách Tí đoán?"], [687, 705, "Khoan đã."], [723, 761, "Chuyện này người lớn cũng mắc hoài."], [783, 853, "Các nhà tâm lý gọi nó là ngụy biện lập kế hoạch."], [870, 940, "Nghĩa là ta hay đoán việc của mình xong sớm hơn thực tế."], [958, 995, "Năm 1994,"], [1006, 1071, "ba nhà nghiên cứu công bố một thí nghiệm ở Canada."], [1089, 1144, "Họ hỏi các sinh viên đang làm khóa luận:"], [1149, 1172, "bao giờ bạn nộp?"], [1190, 1244, "Trung bình, các bạn đoán khoảng 34 ngày."], [1260, 1314, "Còn thực tế thì mất hơn 55 ngày."], [1331, 1400, "Chỉ chừng 30% nộp đúng như mình đoán."], [1419, 1470, "Na bảo: chắc tại đoán lạc quan quá."], [1489, 1552, "Vậy họ hỏi thêm: nếu mọi thứ tệ hết mức,"], [1563, 1585, "bao giờ bạn xong?"], [1603, 1653, "Theo bạn, lần này bao nhiêu người kịp?"], [1672, 1699, "A, gần như tất cả."], [1699, 1734, "B, chưa tới một nửa."], [1752, 1775, "Đáp án là B."], [1793, 1886, "Đoán theo kiểu xui nhất, vẫn chưa tới 49% làm kịp."], [1905, 1962, "Tí ôm đầu: thế đoán kiểu gì cũng trật à?"], [1979, 1991, "Chưa hẳn."], [2010, 2051, "Các nhà nghiên cứu thấy khi đoán,"], [2060, 2110, "người ta mải hình dung kế hoạch sắp tới."], [2129, 2194, "Ngồi vào bàn, mở vở, làm một mạch, xong."], [2213, 2280, "Trong phim đó không có điện thoại, không có con mèo,"], [2287, 2315, "không có cơn buồn ngủ."], [2334, 2399, "Còn những lần trễ trước đây thì ít ai lôi ra."], [2416, 2476, "Có lôi ra cũng dễ nghĩ: lần đó đặc biệt,"], [2480, 2497, "lần này khác."], [2516, 2542, "Trong một thí nghiệm khác,"], [2552, 2624, "họ bảo người tham gia gắn lần đoán này với kinh nghiệm cũ."], [2644, 2699, "Và lần này, cái tật đoán sớm biến mất."], [2718, 2772, "Chuyện thú vị nữa: khi đoán cho người khác,"], [2779, 2802, "ta lại bớt mơ mộng."], [2821, 2875, "Người ngoài cuộc còn đoán dư cả thời gian,"], [2885, 2920, "và chịu nhìn vào chuyện cũ hơn."], [2941, 3008, "Na cười: nên cậu đoán cho tớ thì dư dả,"], [3012, 3044, "đoán cho cậu thì bay bổng."], [3063, 3123, "Dĩ nhiên, đây là thí nghiệm với sinh viên."], [3141, 3179, "Con số của bạn có thể khác."], [3197, 3233, "Nhưng có vài cách đáng thử."], [3251, 3284, "Một: trước khi hứa,"], [3294, 3361, "nhớ lại lần gần nhất làm việc tương tự mất bao lâu."], [3379, 3436, "Hai: chia việc thành từng phần nhỏ,"], [3440, 3472, "để thấy chỗ mình quên tính."], [3490, 3546, "Ba: hỏi một người ngoài xem họ đoán bao lâu."], [3566, 3577, "Còn bạn,"], [3581, 3642, "việc gì bạn từng hứa làm xong trong một nốt nhạc?"], [3661, 3720, "Tí gật đầu, mở sổ, nhìn lại lần trước."], [3738, 3781, "Lần trước làm một trang mất 2 tiếng."], [3799, 3846, "Vậy lần này Tí xin hứa thật thà."], [3864, 3914, "Năm phút nữa... tớ sẽ bắt đầu."]];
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
