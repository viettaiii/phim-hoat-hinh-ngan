// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 37, "Tí đi chơi công viên cả ngày,"], [42, 69, "vui từ sáng tới chiều."], [87, 143, "Năm phút cuối, cây kem rơi bịch xuống đất."], [161, 205, "Tối về, Na hỏi: hôm nay sao?"], [223, 270, "Tí đáp: chán, chán không thể tả."], [287, 332, "8 tiếng vui biến đi đâu mất rồi?"], [351, 440, "Năm 2026, giới trẻ hay khen: peak quá."], [457, 521, "Nhưng tâm lý học đã dùng chữ peak từ lâu,"], [530, 568, "trong quy tắc đỉnh và cuối."], [586, 610, "Nghĩa là khi nhớ lại,"], [619, 666, "ta hay chấm điểm theo lúc mạnh nhất"], [666, 689, "và lúc kết thúc."], [706, 776, "Còn chuyện kéo dài bao lâu thì ta gần như quên."], [794, 862, "Năm 1993, một nhóm nghiên cứu"], [862, 905, "mời người ta nhúng tay vào nước lạnh."], [925, 997, "Lần một: nước 14 độ, trong 60 giây."], [1015, 1079, "Lần hai: y như vậy, rồi thêm 30 giây nữa,"], [1085, 1114, "nước ấm lên 15 độ."], [1132, 1175, "Vẫn buốt, chỉ đỡ hơn một chút."], [1192, 1256, "Sau đó họ được hỏi: muốn làm lại lần nào?"], [1275, 1303, "Phần đông chọn lần hai."], [1322, 1358, "Nghĩa là chịu lạnh lâu hơn,"], [1363, 1401, "chỉ vì đoạn cuối dễ chịu hơn."], [1418, 1476, "Tí há hốc mồm: khôn gì kỳ vậy?"], [1494, 1533, "Các bác sĩ cũng gặp chuyện này"], [1533, 1573, "khi theo dõi người đi nội soi."], [1590, 1633, "Người bệnh nhớ lần đó đau cỡ nào,"], [1645, 1707, "chủ yếu theo lúc đau nhất và mấy phút cuối."], [1726, 1756, "Thủ thuật dài hay ngắn"], [1756, 1798, "không làm ký ức tệ đi rõ rệt."], [1815, 1867, "Một thử nghiệm sau đó có gần 700 người."], [1886, 1937, "Một nửa được thêm một đoạn ngắn ở cuối,"], [1945, 1991, "ống soi nằm yên nên đỡ đau."], [2010, 2067, "Họ nhớ cả buổi là bớt khó chịu hơn."], [2085, 2101, "Quà cũng vậy."], [2120, 2149, "Một nghiên cứu cho thấy:"], [2160, 2203, "nhận một món quà xịn thì thích."], [2221, 2278, "Nhận quà xịn rồi kèm thêm món xoàng ở cuối,"], [2292, 2330, "niềm vui lại bị chấm thấp hơn."], [2349, 2388, "Nhiều hơn mà hóa ra kém vui."], [2405, 2468, "Na gật gù: vậy đừng tặng thêm đôi tất nữa."], [2485, 2511, "Nhưng đừng vội tin"], [2511, 2562, "là ta chỉ nhớ đúng hai khoảnh khắc."], [2581, 2647, "Một bài tổng hợp năm 2022"], [2647, 2694, "thấy đỉnh và cuối ảnh hưởng mạnh thật."], [2713, 2753, "Độ dài gần như không đáng kể."], [2772, 2819, "Nhưng điểm trung bình của cả trải nghiệm"], [2819, 2857, "cũng đoán ký ức tốt ngang ngửa."], [2875, 2922, "Vậy đây là một thói quen của trí nhớ,"], [2929, 2954, "không phải định luật."], [2973, 2995, "Dùng nó thế nào?"], [3014, 3030, "Học bài xong,"], [3030, 3080, "làm thêm một câu dễ rồi hãy gấp vở."], [3099, 3118, "Đi chơi với bạn,"], [3129, 3174, "chừa lại một trò vui cho lúc cuối."], [3190, 3244, "Cãi nhau xong, đừng đóng cửa cái rầm,"], [3254, 3286, "hãy nói một câu tử tế."], [3305, 3367, "Đó là gợi ý, bạn cứ thử xem có hợp không."], [3385, 3438, "Còn khi thấy cả ngày thật tệ, hãy hỏi:"], [3451, 3503, "tệ cả ngày, hay chỉ tệ lúc cuối?"], [3521, 3592, "Tí ngồi đếm lại: tàu lượn, bắn bong bóng, xem xiếc."], [3610, 3643, "Hóa ra hôm nay peak lắm."], [3662, 3704, "Na đưa cho Tí một cây kem mới."], [3722, 3766, "Và lần này, Tí cầm bằng hai tay."], [3782, 3835, "Còn bạn, đỉnh điểm hôm nay của bạn là gì?"]];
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
