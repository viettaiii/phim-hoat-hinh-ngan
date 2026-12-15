// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 54, "Tí hỏi máy: sinh nhật bạn Na là ngày nào?"], [73, 120, "Máy đáp ngay: ngày 7 tháng 3."], [138, 201, "Na đứng sau lưng, nói: tớ sinh tháng 9."], [218, 294, "Sai hoàn toàn, mà giọng thì chắc như đinh đóng cột."], [314, 355, "Vì sao trí tuệ nhân tạo không biết,"], [363, 389, "mà vẫn nói như biết?"], [408, 463, "Kiểu máy trò chuyện này được gọi là mô hình ngôn ngữ."], [481, 530, "Việc chính của nó là đoán chữ tiếp theo."], [549, 589, "Nó đã đọc một lượng chữ khổng lồ,"], [599, 657, "và học xem chữ nào hay đi sau chữ nào."], [674, 754, "Bạn nói: có công mài sắt, có ngày nên... Nó đoán:"], [754, 761, "kim."], [779, 841, "Đoán từng mảnh, nối lại, thành cả câu trả lời."], [859, 920, "Với chuyện ai cũng viết, nó đoán rất trúng."], [939, 997, "Nhưng sinh nhật của Na thì gần như chẳng ai viết."], [1013, 1084, "Câu hỏi vẫn có dạng quen: sinh nhật là ngày, tháng."], [1100, 1163, "Thế là nó điền một ngày, tháng nghe hợp lý."], [1181, 1251, "Câu trơn tru và câu đúng là hai chuyện khác nhau."], [1269, 1318, "Người ta gọi hiện tượng này là ảo giác."], [1335, 1400, "Tí thắc mắc: không biết thì cứ nói không biết đi?"], [1417, 1518, "Năm 2025, một nhóm nghiên cứu đã bàn đúng câu này."], [1536, 1593, "Họ cho rằng cách huấn luyện và chấm điểm"], [1593, 1631, "đang thưởng cho việc đoán."], [1648, 1691, "Giống như thi trắc nghiệm không trừ điểm."], [1710, 1753, "Bỏ trống thì chắc chắn mất điểm,"], [1753, 1789, "khoanh bừa thì còn cơ hội."], [1808, 1847, "Học trò kiểu đó sẽ khoanh hết."], [1864, 1915, "Cái máy cũng được rèn để làm bài như vậy."], [1933, 1995, "Còn một chuyện nữa: nó học từ chữ của con người,"], [2006, 2058, "gồm cả những điều người ta hay tin nhầm."], [2077, 2132, "Một bài kiểm tra từ năm 2021,"], [2141, 2168, "với các máy đời cũ,"], [2176, 2229, "cho thấy chúng lặp lại nhiều hiểu lầm quen thuộc."], [2248, 2281, "Máy bây giờ đã khá hơn,"], [2290, 2331, "có loại còn tra mạng rồi mới đáp."], [2350, 2399, "Nhưng khá hơn không có nghĩa là hết sai."], [2417, 2488, "Dễ bịa nhất là chi tiết hiếm: ngày tháng, con số,"], [2488, 2528, "tên người, câu trích dẫn."], [2546, 2591, "Có khi nó bịa ra cả một cuốn sách,"], [2605, 2639, "có tên tác giả đàng hoàng."], [2657, 2694, "Vậy dùng sao cho khỏi bị lừa?"], [2702, 2725, "Na đưa bốn mẹo."], [2742, 2803, "Một: hỏi nguồn, rồi tự mở nguồn ra đọc."], [2822, 2884, "Đường dẫn và tên sách cũng có thể là đồ bịa."], [2902, 2968, "Hai: mở cuộc trò chuyện mới, hỏi lại lần nữa."], [2984, 3047, "Hai lần ra hai đáp án khác nhau thì phải nghi ngay."], [3064, 3111, "Nhưng giống nhau cũng chưa chắc đã đúng."], [3130, 3200, "Ba: đưa cho nó tài liệu thật, và dặn:"], [3210, 3248, "không có trong này thì nói không biết."], [3266, 3317, "Cách này giúp bớt bịa, chứ không bảo đảm."], [3336, 3413, "Bốn: chuyện sức khỏe, tiền bạc, pháp luật,"], [3422, 3484, "phải hỏi lại người có chuyên môn hoặc trang chính thức."], [3503, 3563, "Còn việc gợi ý ý tưởng, sửa câu chữ,"], [3563, 3623, "giải thích bài, cứ dùng, miễn là bạn đọc lại."], [3639, 3699, "Hãy xem nó như một người bạn đọc rất nhiều,"], [3699, 3757, "nói rất hay, và ngại nhận là mình không biết."], [3772, 3840, "Tí gật gù, rồi hỏi máy: cậu có bịa không đấy?"], [3857, 3908, "Máy đáp ngay: tôi không bao giờ bịa."], [3928, 4007, "Na thở dài: đấy, lại chắc như đinh đóng cột."]];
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
