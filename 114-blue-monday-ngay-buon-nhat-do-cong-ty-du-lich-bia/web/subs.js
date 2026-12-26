// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 46, "Có một ngày trong năm được tính"], [46, 91, "ra bằng công thức là buồn nhất."], [109, 168, "Công thức đó do một công ty du lịch đặt ra."], [187, 218, "Đó là Blue Monday,"], [227, 277, "thường rơi vào thứ Hai thứ ba của tháng Một."], [295, 372, "Năm 2027, đó là ngày 18 tháng Một."], [390, 433, "Theo bài của Medical News Today,"], [443, 501, "ý niệm này xuất hiện năm 2005,"], [512, 542, "trong một chiến dịch quảng cáo"], [542, 608, "của một công ty du lịch, nay đã ngừng hoạt động."], [628, 673, "Một nhà tâm lý học đã đưa"], [673, 718, "ra một công thức để chọn ngày."], [737, 798, "Công thức tính cả thời tiết, mức nợ, lương tháng,"], [798, 811, "động lực."], [829, 868, "Và cả thời gian từ Giáng sinh,"], [878, 942, "lẫn thời gian bạn bỏ dở quyết tâm đầu năm."], [960, 1029, "Giờ bạn thử đo xem, quyết tâm đầu năm của bạn"], [1029, 1060, "bỏ dở được mấy ngày rồi?"], [1077, 1121, "Chính bài báo viết rằng những yếu"], [1121, 1172, "tố đó không đo được cho mọi người,"], [1184, 1234, "nên công thức này không có cơ sở khoa học."], [1252, 1322, "Một bác sĩ tâm thần trong bài nói các nghiên cứu"], [1322, 1360, "quy mô lớn không ủng hộ"], [1360, 1399, "chuyện có một ngày buồn nhất."], [1416, 1482, "Theo bác sĩ này, tâm trạng dao động trong tuần,"], [1491, 1557, "và thường thấp nhất giữa tuần chứ không phải thứ Hai."], [1575, 1622, "Nghĩa là nếu bạn thấy mệt vào thứ Tư,"], [1630, 1654, "bạn không sai."], [1667, 1723, "Chỉ là chưa có công ty nào đặt tên cho nó."], [1742, 1780, "Vậy tháng Một buồn là chuyện bịa à?"], [1798, 1808, "Không hẳn."], [1827, 1877, "Bài viết nói tháng Một có những áp lực thật:"], [1884, 1921, "ngày ngắn, ít ánh sáng,"], [1927, 1965, "nếp sinh hoạt rối sau kỳ nghỉ,"], [1977, 2018, "và tiền bạc eo hẹp sau lễ."], [2036, 2078, "Nhưng tháng Một thường chỉ phóng to"], [2078, 2119, "điều đã có sẵn trong mỗi người."], [2139, 2178, "Không có một nỗi buồn chung phát"], [2178, 2223, "cho cả thế giới vào cùng một ngày."], [2243, 2288, "Khi cứ bị báo trước một ngày sẽ tệ,"], [2297, 2349, "người ta dễ đi tìm bằng chứng cho điều đó."], [2365, 2407, "Nên đừng để cái tên làm tâm"], [2407, 2448, "trạng của mình bị chấm điểm sẵn."], [2466, 2520, "Còn nếu cảm giác nặng nề kéo dài nhiều ngày,"], [2531, 2590, "hãy nói với người thân hoặc nhân viên y tế."], [2609, 2655, "Công thức của một chiến dịch quảng cáo"], [2655, 2707, "không nên là thứ quyết định ngày của bạn."], [2726, 2762, "Nếu phải chọn một người để nhắn"], [2762, 2798, "một câu vào sáng thứ Hai này,"], [2807, 2834, "bạn sẽ nhắn cho ai?"]];
const KARAOKE = true; // video.json "karaoke": true colours the word being read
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
  // estimated from letter counts inside the phrase, not from the audio itself
  const lens = words_.map(w => w.length + 1), sum = lens.reduce((a, b) => a + b, 0);
  let now = 0, acc = 0; const at_ = (f - s[0]) / Math.max(1, s[1] - s[0]) * sum;
  while (now < words_.length - 1 && acc + lens[now] <= at_) acc += lens[now++];
  let n = 0;
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * (LAND ? 80 : 88);
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff';
    if (!KARAOKE) { ctx.fillText(l, 0, y); return; }
    let x = -ctx.measureText(l).width / 2; ctx.textAlign = 'left';
    for (const w of l.split(' ')) { ctx.fillStyle = n++ === now ? '#ffe45e' : '#ffffff'; ctx.fillText(w, x, y); x += ctx.measureText(w + ' ').width; }
    ctx.textAlign = 'center';
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
