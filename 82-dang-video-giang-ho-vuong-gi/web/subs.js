// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 73, "Quay một đoạn phim giang hồ cho vui, đăng lên mạng,"], [89, 133, "bạn có thể mất cả chục triệu đồng."], [153, 169, "Nặng hơn,"], [177, 226, "bạn có thể bị truy cứu trách nhiệm hình sự."], [244, 302, "Hãy thử tưởng tượng một nhóm bạn muốn nổi tiếng."], [320, 389, "Một người làm đại ca, khoác áo da, đeo kính đen."], [407, 471, "Vài người làm đàn em, đứng khoanh tay phía sau."], [489, 517, "Cảnh một, đòi nợ."], [535, 606, "Cảnh hai, rượt nhau ngoài đường, vác theo gậy gộc."], [625, 669, "Cảnh ba, đập phá đồ đạc."], [687, 739, "Đăng lên, lượt xem tăng vùn vụt,"], [745, 777, "cả nhóm mở tiệc ăn mừng."], [795, 863, "Nhưng mạng xã hội không phải phim trường không có luật."], [881, 950, "Luật An ninh mạng, có hiệu lực từ tháng 7 năm"], [950, 1058, "2026, cấm kích động, cổ xúy bạo lực và lối"], [1058, 1100, "sống lệch chuẩn trên không gian mạng."], [1119, 1150, "Vậy vi phạm thì bị gì?"], [1168, 1212, "Mức đầu tiên là phạt hành chính."], [1228, 1298, "Theo nghị định 330 năm 2026,"], [1309, 1350, "người chia sẻ thông tin cổ súy,"], [1360, 1420, "dụ dỗ người khác gây rối trật tự có"], [1420, 1479, "thể bị phạt từ 5 đến 10 triệu đồng."], [1497, 1551, "Nội dung gây tác động xấu đến an ninh,"], [1555, 1598, "trật tự cũng chung khung phạt này."], [1616, 1681, "Một nghị định khác, số 174,"], [1681, 1717, "xử phạt việc đăng thông tin"], [1717, 1793, "miêu tả tỉ mỉ cảnh chém giết, kinh dị, rùng rợn."], [1812, 1885, "Với cá nhân, mức phạt từ 10 đến 15 triệu đồng."], [1905, 1957, "Và nhớ nhé, phạt xong còn phải gỡ bài."], [1975, 2014, "Đây không phải chuyện trên giấy."], [2031, 2082, "Gần đây, một người đăng hàng chục video"], [2082, 2152, "thanh thiếu niên mang hung khí, lạng lách ngoài đường,"], [2162, 2207, "đã bị công an xử phạt 7,5 triệu."], [2224, 2273, "Mức thứ hai nặng hơn nhiều: hình sự."], [2290, 2360, "Điều 288 Bộ luật Hình sự hiện hành"], [2360, 2395, "là tội đưa hoặc sử dụng"], [2395, 2430, "trái phép thông tin trên mạng."], [2448, 2496, "Không phải video nào xấu cũng thành tội."], [2514, 2579, "Phải tới một ngưỡng nhất định, ví dụ thu lợi bất"], [2579, 2656, "chính từ 50 triệu đồng, gây thiệt hại từ 100 triệu,"], [2663, 2695, "hoặc gây dư luận xấu làm"], [2695, 2767, "giảm uy tín của người khác, của cơ quan, tổ chức."], [2784, 2841, "Khi đó, người vi phạm có thể bị phạt"], [2841, 2888, "tiền từ 30 đến 200 triệu,"], [2899, 2945, "cải tạo không giam giữ đến 3 năm,"], [2956, 3006, "hoặc ngồi tù từ 6 tháng đến 3 năm."], [3026, 3049, "Nếu làm có tổ chức,"], [3058, 3113, "hoặc gây ảnh hưởng xấu đến an ninh, trật tự,"], [3124, 3179, "khung phạt tù lên tới từ 2 đến 7 năm."], [3197, 3207, "Lưu ý,"], [3207, 3260, "Quốc hội đã thông qua Bộ luật Hình sự mới,"], [3271, 3341, "áp dụng từ tháng 3 năm 2027."], [3359, 3398, "Những con số hình sự vừa rồi"], [3398, 3443, "là của bộ luật đang dùng hiện nay."], [3461, 3490, "Thế đóng phim hành động,"], [3490, 3543, "phim về xã hội đen là phạm luật à?"], [3562, 3571, "Không."], [3589, 3627, "Đề tài tội phạm trong nghệ"], [3627, 3671, "thuật không tự động là vi phạm."], [3691, 3746, "Vấn đề là nội dung đó đang kể một câu chuyện,"], [3757, 3787, "hay đang tô hồng bạo lực,"], [3796, 3831, "biến đại ca thành thần tượng."], [3850, 3892, "Còn ai phải chịu trách nhiệm đến đâu,"], [3900, 3958, "thì phải xét vai trò và hành vi của từng người."], [3976, 4038, "Vậy trước khi bấm đăng, hãy tự hỏi ba câu."], [4056, 4109, "Người xem nhỏ tuổi có muốn bắt chước không?"], [4127, 4180, "Cảnh đánh đấm có đang được khen là ngầu không?"], [4199, 4249, "Và mình kiếm tiền từ nó bằng cách nào?"], [4268, 4318, "Nếu thấy chột dạ, hãy dừng lại."], [4335, 4367, "Cả chia sẻ lại video của"], [4367, 4400, "người khác cũng cần cân nhắc."], [4418, 4466, "Vì một lượt xem thì trôi đi rất nhanh,"], [4476, 4530, "còn quyết định xử phạt thì ở lại rất lâu."]];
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
