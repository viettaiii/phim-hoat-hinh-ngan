// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 47, "Năm mới này, tớ bỏ trà sữa!"], [67, 131, "Tí tuyên bố như thế, lúc 12 giờ đúng."], [146, 174, "Tay trái giơ lên thề."], [193, 259, "Tay phải vẫn đang cầm ly trà sữa."], [275, 328, "Na hỏi: cậu định giữ được bao lâu?"], [344, 373, "Tí đáp: cả đời."], [391, 443, "Đến mùng 3, cả đời đã hết."], [462, 516, "Vì sao mục tiêu đầu năm hay chết yểu vậy?"], [535, 583, "Có phải do Tí yếu đuối quá không?"], [600, 624, "Khoan đã."], [644, 695, "Có thể còn do cách Tí đặt câu."], [718, 798, "Một nhóm nhà nghiên cứu ở Thụy Điển theo dõi hơn 1.000 người,"], [807, 826, "suốt một năm."], [843, 905, "Ai cũng tự viết ra mục tiêu năm mới của mình."], [922, 962, "Phổ biến nhất là sức khỏe,"], [962, 1003, "giảm cân và chuyện ăn uống."], [1020, 1092, "Sau đó các nhà nghiên cứu chia mục tiêu thành hai kiểu."], [1109, 1170, "Kiểu thứ nhất là tránh đi: bỏ cái này,"], [1170, 1190, "ngưng cái kia."], [1206, 1241, "Kiểu thứ hai là hướng tới:"], [1250, 1283, "làm thêm một việc gì đó."], [1299, 1346, "Theo bạn, kiểu nào dễ giữ hơn?"], [1362, 1378, "A, tránh đi."], [1378, 1406, "B, hướng tới."], [1424, 1439, "Hết một năm,"], [1450, 1559, "nhóm đặt mục tiêu hướng tới có gần 59% tự thấy mình giữ được."], [1577, 1640, "Nhóm tránh đi chỉ khoảng 47%."], [1662, 1677, "B thắng."], [1695, 1738, "Na giải thích theo cách của Na."], [1754, 1798, "Bảo cậu đừng nghĩ tới trà sữa,"], [1810, 1854, "thì trong đầu cậu hiện ra cái gì?"], [1870, 1895, "Tí nuốt nước miếng."], [1915, 1991, "Còn \"uống một chai nước sau bữa trưa\" là một việc làm được,"], [2000, 2023, "và đánh dấu được."], [2037, 2065, "Nhưng đừng vội tin hết."], [2088, 2122, "Đây là người tự chấm mình,"], [2129, 2164, "không ai đi theo kiểm tra."], [2182, 2224, "Người tham gia cũng tự đăng ký,"], [2233, 2287, "nên có lẽ họ quyết tâm hơn bình thường."], [2304, 2367, "Họ tự chọn kiểu mục tiêu, không phải bốc thăm."], [2386, 2442, "Và chênh lệch giữa hai kiểu thì không lớn."], [2465, 2510, "Đổi câu chữ không phải phép màu."], [2527, 2570, "Nghiên cứu còn một chỗ bất ngờ."], [2590, 2652, "Một nhóm được dạy rất kỹ cách đặt mục tiêu,"], [2661, 2685, "chia cả mốc nhỏ."], [2704, 2765, "Kết quả lại không hơn nhóm chẳng được giúp gì."], [2784, 2847, "Nhóm làm tốt nhất là nhóm được giúp vừa phải."], [2869, 2922, "Họ chỉ ra tên một người sẽ ủng hộ mình,"], [2930, 2965, "và được hỏi thăm hằng tháng."], [2982, 3038, "Còn vì sao dạy kỹ lại không ăn thua,"], [3048, 3073, "thì chưa thể nói chắc."], [3090, 3113, "Vậy thử thế này."], [3136, 3207, "Một: viết thành việc sẽ làm, thay vì việc phải bỏ."], [3223, 3288, "Hai: rủ một người biết chuyện và hỏi thăm mình."], [3304, 3363, "Ba: lỡ quên một ngày, thì mai làm tiếp."], [3383, 3394, "Còn bạn,"], [3401, 3458, "mục tiêu năm ngoái của bạn giờ đang ở đâu?"], [3480, 3551, "Tí xé tờ giấy cũ, viết lại câu mới thật to."], [3566, 3578, "Mỗi ngày,"], [3589, 3643, "tớ sẽ uống thêm một thứ tốt cho tinh thần."], [3664, 3703, "Na gật gù: thứ gì thế?"], [3719, 3761, "Tí hút một hơi: trà sữa."]];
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
