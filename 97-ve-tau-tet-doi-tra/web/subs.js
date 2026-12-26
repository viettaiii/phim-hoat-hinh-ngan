// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 60, "Bạn mua được vé tàu Tết, rồi đổi ý."], [78, 129, "Bạn nghĩ cùng lắm mất vài chục nghìn đồng."], [147, 210, "Nhưng có những ngày, trả vé tàu Tết có thể mất"], [210, 251, "tới 30% giá vé."], [269, 328, "Vậy phí đổi trả vé tàu Tết tính như thế nào?"], [347, 429, "Ngành đường sắt mở bán khoảng 300.000 vé Tết Đinh Mùi từ"], [429, 511, "8 giờ ngày 5 tháng 9 năm 2026."], [531, 570, "Đợt vận tải Tết kéo dài từ"], [570, 688, "ngày 23 tháng 1 đến ngày 25 tháng 2 năm 2027."], [705, 758, "Theo các báo, có 57 đoàn tàu,"], [767, 802, "với hơn 800 toa xe."], [819, 856, "Trước tiên là chuyện giá vé."], [874, 938, "Bạn mua vé có cự ly trên 900 cây số,"], [948, 988, "trước ngày đi ít nhất 10 ngày,"], [998, 1036, "thuộc những khoảng thời gian được quy định,"], [1045, 1110, "thì có thể được giảm từ 5 đến 20%."], [1130, 1177, "Một số đoàn tàu Thống Nhất chạy vào những"], [1177, 1230, "ngày nhất định được giảm 3 đến 5%."], [1249, 1292, "Mua vé khứ hồi thì được giảm"], [1292, 1335, "5% giá vé lượt về."], [1352, 1436, "Sinh viên được giảm từ 10 đến 20%, tùy trường hợp."], [1454, 1499, "Nhưng có một điều nhiều người không để ý."], [1517, 1556, "Các mức giảm này không cộng dồn."], [1576, 1624, "Mỗi hành khách chỉ được hưởng một ưu"], [1624, 1671, "đãi cao nhất mà mình đủ điều kiện."], [1689, 1753, "Giờ đến phần bạn cần nhất: đổi và trả vé."], [1772, 1842, "Trong các ngày cao điểm vận tải Tết, khi trả vé,"], [1842, 1905, "bạn bị khấu trừ tới 30% giá vé."], [1924, 1972, "Vé cá nhân phải đổi hoặc trả chậm"], [1972, 2027, "nhất 24 giờ trước giờ tàu chạy."], [2043, 2088, "Còn ngoài thời gian cao điểm thì sao?"], [2108, 2166, "Đổi vé cá nhân, trước giờ tàu chạy từ"], [2166, 2246, "24 giờ trở lên, phí là 5% giá vé."], [2264, 2336, "Trả vé trước giờ tàu chạy từ 24 giờ trở lên,"], [2347, 2369, "phí là 10%."], [2388, 2448, "Trả vé từ 4 giờ đến dưới 24 giờ,"], [2452, 2491, "phí tăng lên 20%."], [2509, 2552, "Còn dưới 4 giờ trước giờ tàu chạy,"], [2560, 2591, "bạn không được trả vé nữa."], [2609, 2683, "Mức phí đổi trả thấp nhất là 20.000 đồng mỗi vé."], [2700, 2745, "Bạn thấy sự khác biệt rồi chứ."], [2764, 2819, "Đổi vé và trả vé tính phí khác nhau."], [2836, 2872, "Trả vé ngày cao điểm đắt"], [2872, 2908, "hơn nhiều so với ngày thường."], [2927, 2975, "Vậy bạn nên làm gì trước khi bấm mua?"], [2995, 3059, "Xác định chắc lịch trình, ngày đi và ga đến."], [3077, 3151, "Kiểm tra kỹ thông tin cá nhân, ga đi, ga đến,"], [3159, 3199, "ngày giờ tàu trước khi thanh toán."], [3218, 3278, "Mua vé qua các kênh chính thức của ngành đường sắt."], [3297, 3387, "Mỗi hành khách được mua tối đa 10 vé chiều đi và 10 vé chiều về."], [3403, 3419, "Một lưu ý."], [3430, 3462, "Các mức phí trong video lấy"], [3462, 3543, "từ bài báo tổng hợp tháng 9, 2026."], [3560, 3622, "Trước khi mua, bạn nên xem lại tại quầy"], [3622, 3667, "vé hoặc kênh bán vé chính thức."], [3686, 3745, "Vé rẻ nhất không phải lúc bạn mua giảm giá."], [3764, 3806, "Mà là vé bạn không phải trả lại."]];
const KARAOKE = false; // video.json "karaoke": true colours the word being read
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
