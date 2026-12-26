// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 48, "Theo báo Nhân Dân, từ 1 tháng 1,"], [55, 87, "4 triệu thành 8 triệu."], [105, 132, "Nhưng ai mới được vay?"], [151, 199, "Đây là Quyết định 50 của Thủ tướng,"], [207, 280, "ban hành ngày 2 tháng 11 năm 2026,"], [291, 345, "về tín dụng đối với học sinh, sinh viên."], [364, 417, "Mức hiện hành là 4 triệu đồng mỗi tháng,"], [417, 440, "theo báo Nhân Dân."], [458, 527, "Mức mới tối đa là 8 triệu đồng mỗi tháng cho mỗi người."], [544, 587, "Chữ tối đa là chỗ quan trọng."], [606, 634, "Ngân hàng Chính sách xã hội"], [634, 662, "sẽ quyết định mức cụ thể,"], [670, 726, "theo nhu cầu và học phí của từng người."], [744, 797, "Nên đừng mặc định ai cũng được 8 triệu."], [814, 834, "Giờ đến điều kiện,"], [842, 888, "vì đây mới là phần nhiều người bỏ qua."], [906, 958, "Đối tượng gồm học sinh, sinh viên mồ côi."], [977, 1026, "Hoặc cha mẹ không còn khả năng lao động."], [1044, 1101, "Hoặc gia đình thuộc hộ nghèo, hộ cận nghèo,"], [1111, 1142, "hoặc có mức sống trung bình."], [1161, 1197, "Hoặc gia đình gặp biến cố,"], [1205, 1258, "có xác nhận của Ủy ban nhân dân xã hằng năm."], [1276, 1330, "Cách vay cũng có điểm hay bị nhầm."], [1347, 1383, "Thường thì vay qua hộ gia đình,"], [1393, 1421, "đại diện hộ đứng tên."], [1436, 1498, "Chỉ khi hộ không còn ai từ đủ 18 tuổi,"], [1508, 1556, "hoặc không đủ khả năng, thì học sinh,"], [1566, 1609, "sinh viên mới đứng tên trực tiếp."], [1628, 1681, "Còn một điều nữa: nghỉ học thì tiền ngưng chảy."], [1698, 1754, "Khoản vay không được giải ngân khi nghỉ học tạm thời,"], [1764, 1813, "bị buộc thôi học hoặc tự thôi học."], [1831, 1860, "Vậy trả nợ thế nào?"], [1878, 1924, "Lần trả đầu tiên là sau khi"], [1924, 1971, "kết thúc khóa học 12 tháng."], [1989, 2027, "Trả trước hạn thì không bị phạt."], [2045, 2095, "Lãi suất bằng lãi suất cho vay hộ nghèo,"], [2103, 2153, "và mình không nêu con số vì nó do"], [2153, 2202, "Thủ tướng quy định riêng theo từng thời kỳ."], [2221, 2243, "Và đây là chỗ lật."], [2260, 2292, "Đây là khoản vay phải trả,"], [2297, 2336, "không phải hỗ trợ không hoàn lại."], [2354, 2388, "Tám triệu một tháng nghe nhiều,"], [2388, 2428, "nhưng vay là có nghĩa vụ trả."], [2448, 2514, "Nên trước khi vay, hãy biết mình sẽ trả ra sao."], [2532, 2558, "Bạn đang nghĩ tới ai,"], [2563, 2603, "người em hay đứa con đang đi học?"]];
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
