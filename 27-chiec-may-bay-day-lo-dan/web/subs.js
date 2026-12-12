// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[7, 35, "Thế chiến thứ hai."], [58, 124, "Quân đội Mỹ muốn bọc thép cho máy bay,"], [143, 173, "để bớt bị bắn rơi."], [203, 301, "Nhưng giáp thép rất nặng, nên chỉ bọc được vài chỗ."], [328, 358, "Vậy bọc chỗ nào?"], [398, 485, "Họ kiểm tra những chiếc máy bay đã quay về căn cứ."], [522, 635, "Lỗ đạn nằm nhiều ở thân, ở cánh và ở đuôi."], [670, 762, "Còn động cơ và buồng lái thì ít lỗ hơn."], [801, 843, "Kết luận có vẻ hiển nhiên:"], [868, 953, "bọc thép đúng những chỗ nhiều lỗ đạn."], [994, 1013, "Bạn thấy sao?"], [1035, 1091, "Nghĩ thử xem, rồi mình nói tiếp."], [1113, 1143, "Nghĩ trong 3 giây."], [1171, 1180, "Một."], [1212, 1223, "Hai."], [1257, 1266, "Ba."], [1408, 1515, "Nhà thống kê Abraham Wald, người được nhờ phân tích,"], [1531, 1557, "nói ngược lại."], [1594, 1686, "Cần bọc thép ở những chỗ không có lỗ đạn."], [1720, 1734, "Vì sao?"], [1764, 1810, "Vì ta chỉ nhìn thấy những"], [1811, 1867, "chiếc máy bay đã bay về được."], [1908, 1981, "Chiếc nào trúng đạn vào động cơ thì"], [1982, 2058, "không bao giờ quay về để ta đếm lỗ."], [2093, 2166, "Những lỗ đạn ở thân và cánh cho biết:"], [2195, 2284, "trúng chỗ đó, máy bay vẫn bay về được."], [2317, 2364, "Còn chỗ trống không có lỗ,"], [2381, 2431, "chính là chỗ nguy hiểm nhất."], [2470, 2555, "Đây gọi là thiên kiến người sống sót."], [2601, 2654, "Câu chuyện này được kể rất nhiều,"], [2675, 2726, "và có thể chi tiết đã được"], [2727, 2784, "kể lại cho gọn hơn thực tế."], [2811, 2868, "Nhưng bài học thì vẫn đúng."], [2907, 2954, "Wald không chỉ nhìn bằng mắt."], [2987, 3077, "Ông tính xem máy bay trúng đạn ở từng vị"], [3078, 3176, "trí thì có khả năng bay về được bao nhiêu."], [3216, 3251, "Cách nghĩ của ông là:"], [3272, 3326, "đừng chỉ nhìn dữ liệu có sẵn,"], [3351, 3424, "hãy hỏi dữ liệu còn thiếu những gì."], [3472, 3498, "Một ví dụ khác:"], [3528, 3605, "một trung tâm khen khóa học của họ rất tuyệt,"], [3630, 3718, "vì học viên hoàn thành khóa đều đạt điểm cao."], [3754, 3846, "Nhưng những người học nửa chừng rồi bỏ thì sao?"], [3878, 3923, "Họ không có trong số liệu."], [3968, 4053, "Bạn từng nghe: đồ ngày xưa bền thật,"], [4072, 4122, "dùng mấy chục năm không hỏng?"], [4166, 4257, "Có thể vì đồ hỏng sớm đã bị vứt từ lâu,"], [4282, 4351, "và ta chỉ còn thấy những món bền."], [4388, 4496, "Hoặc câu chuyện về người bỏ học mà thành tỷ phú."], [4527, 4563, "Ta nghe kể rất nhiều."], [4590, 4659, "Nhưng những người bỏ học mà không"], [4660, 4725, "thành công thì ít khi được kể."], [4762, 4857, "Vậy nên lần sau nghe một câu chuyện thành công,"], [4879, 4919, "hãy hỏi thêm một câu."], [4954, 5011, "Mình đang không nhìn thấy ai?"]];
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
