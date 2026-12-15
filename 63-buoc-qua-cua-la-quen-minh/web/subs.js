// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 55, "Tí bước vào bếp, rồi đứng đơ ra."], [74, 108, "Tớ vào đây lấy cái gì ấy nhỉ?"], [127, 151, "Tủ lạnh mở toang."], [169, 192, "Cái thìa trên tay."], [210, 237, "Đầu thì trống trơn."], [254, 318, "Tí quay ra phòng khách, ngồi xuống ghế, và nhớ ngay:"], [327, 339, "cái kéo!"], [358, 420, "Tí đứng phắt dậy, đi vào bếp, và lại quên."], [438, 496, "Tí chỉ tay: thủ phạm là cái cửa!"], [514, 591, "Na bật cười: cửa mà cũng ăn được trí nhớ à?"], [609, 628, "Nghe vô lý,"], [636, 685, "nhưng có người đã đem chuyện này ra thử."], [704, 755, "Khoan đã, bạn thử trước đi."], [774, 862, "Nhớ giúp ba món: chìa khóa, cái kéo, quả chuối."], [862, 902, "Cứ nhớ đó, lát nữa mình hỏi."], [919, 999, "Năm 2011, nhà tâm lý học Radvansky và"], [999, 1046, "đồng nghiệp công bố một nghiên cứu."], [1065, 1123, "Người tham gia đi qua nhiều căn phòng trên màn hình,"], [1135, 1196, "nhặt đồ ở bàn này, đặt xuống bàn kia."], [1214, 1261, "Đang đi, họ bị hỏi bất ngờ:"], [1261, 1286, "nãy giờ cầm món gì?"], [1304, 1356, "Ai vừa đi qua cửa thì trả lời sai"], [1356, 1413, "nhiều hơn người đi cùng quãng đường trong một phòng."], [1430, 1471, "Họ dựng phòng thật để thử lại,"], [1480, 1503, "và vẫn thấy như vậy."], [1522, 1549, "Nhóm tác giả giải thích:"], [1555, 1603, "trí nhớ chia cuộc sống thành từng cảnh,"], [1615, 1641, "như chia chương trong truyện."], [1658, 1691, "Qua cửa là sang chương mới,"], [1702, 1747, "chuyện chương cũ bị xếp ra phía sau."], [1765, 1847, "Tí đắc thắng: thấy chưa, tớ vô tội!"], [1847, 1857, "Chưa đâu."], [1875, 1918, "Đến lượt bạn: ba món lúc nãy,"], [1918, 1944, "món đứng giữa là gì?"], [1962, 1981, "Một, hai, ba."], [1999, 2020, "Là cái kéo."], [2039, 2081, "Bạn đâu có đi qua cái cửa nào,"], [2088, 2137, "nên nếu quên thì đừng đổ cho cửa nhé."], [2154, 2213, "Đây chỉ là trò vui, không phải thí nghiệm."], [2231, 2328, "Năm 2021, một nhóm ở Úc làm lại cho chặt hơn."], [2345, 2379, "Họ dùng kính thực tế ảo"], [2379, 2412, "với các phòng giống hệt nhau,"], [2421, 2454, "rồi cho người ta đi bộ thật."], [2472, 2526, "Kết quả: cái cửa không làm người ta"], [2526, 2556, "quên thêm một cách rõ rệt."], [2573, 2612, "Chỉ khi vừa đi vừa phải đếm ngược,"], [2616, 2683, "người ta mới dễ nhận nhầm hơn sau khi qua cửa."], [2701, 2757, "Đầu đang bận sẵn thì qua cửa mới dễ lẫn."], [2775, 2816, "Vậy cái cửa có tội không?"], [2833, 2874, "Câu trả lời thật lòng: chưa chắc."], [2892, 2959, "Có nghiên cứu thấy, lần làm lại thì gần như không."], [2977, 3011, "Còn mẹo đỡ quên thì đơn giản."], [3030, 3074, "Trước khi đứng dậy, nói thành tiếng:"], [3085, 3112, "mình đi lấy cái kéo."], [3129, 3191, "Đang đi thì đừng ôm thêm ba việc khác trong đầu."], [3209, 3256, "Lỡ quên, cứ quay lại chỗ cũ,"], [3263, 3296, "nhiều khi nó tự hiện ra."], [3314, 3359, "Còn bạn, lần gần nhất bạn đứng ngẩn"], [3359, 3394, "ra là đang định lấy gì?"], [3412, 3433, "Tí không nghe nữa."], [3453, 3518, "Tí vác tua vít, tháo sạch mọi cánh cửa trong nhà."], [3536, 3583, "Từ nay, tớ không bao giờ quên!"], [3601, 3638, "Na khoanh tay, hỏi nhỏ:"], [3648, 3686, "thế cậu cầm cái thìa làm gì?"], [3705, 3756, "Tí nhìn cái thìa, rồi đứng đơ ra."]];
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
