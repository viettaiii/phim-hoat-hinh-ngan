// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 68, "Giữa tháng mười hai, bạn mặc áo khoác đi làm."], [85, 119, "Vài hôm sau, bạn lại bật quạt."], [140, 165, "Thời tiết năm nay lạ thật,"], [171, 239, "và có một thủ phạm hẳn hoi: El Niño."], [257, 309, "El Niño là lúc nước biển ở vùng"], [309, 362, "giữa Thái Bình Dương nóng lên bất thường."], [380, 401, "Tuần cuối tháng mười một,"], [409, 466, "nhiệt độ mặt nước ở vùng Nino ba chấm"], [466, 523, "bốn cao hơn trung bình 2,4 độ."], [539, 596, "Theo Trung tâm Dự báo khí tượng thủy văn quốc gia,"], [608, 659, "đó là El Niño ở cường độ rất mạnh."], [678, 762, "Dự báo từ tháng mười hai đến tháng hai năm 2027:"], [775, 834, "có 79% khả năng nó vẫn rất mạnh."], [852, 882, "Từ tháng ba đến tháng năm,"], [891, 969, "vẫn còn El Niño với xác suất khoảng 80%,"], [982, 1011, "nhưng yếu đi rõ rệt."], [1030, 1077, "Vậy mùa đông này của bạn sẽ ra sao?"], [1096, 1138, "Nhiệt độ tháng mười hai được dự báo"], [1138, 1185, "cao hơn trung bình nhiều năm trên cả nước."], [1205, 1237, "Ở Bắc Bộ và Bắc Trung Bộ,"], [1249, 1285, "cao hơn từ hai đến ba độ."], [1303, 1337, "Các đợt không khí lạnh có"], [1337, 1372, "xu hướng yếu hơn mọi năm."], [1391, 1425, "Nhưng đừng vội cất áo ấm."], [1441, 1497, "Chính dự báo cũng nói vẫn có thể có rét đậm,"], [1508, 1538, "chỉ là kéo dài ngắn."], [1553, 1603, "Và tuần này miền Bắc đang rét đậm thật."], [1621, 1668, "Điều đáng để ý hơn nằm ở mùa khô."], [1684, 1722, "Nắng nóng được dự báo đến sớm."], [1735, 1790, "Ở miền Đông Nam Bộ, có thể từ tháng hai."], [1808, 1857, "Từ tháng ba, nắng nóng tăng ở Cao"], [1857, 1887, "nguyên Trung Bộ và Nam Bộ."], [1907, 1939, "Sang tháng tư, tháng năm,"], [1947, 1987, "nó lan ra Bắc Bộ và Trung Bộ."], [2003, 2058, "Mưa trái mùa ít có khả năng xuất hiện,"], [2070, 2125, "trong khi dòng chảy sông Mê Công thiếu hụt."], [2144, 2212, "Vì vậy nguy cơ khô hạn và thiếu nước ở Cao"], [2212, 2280, "nguyên Trung Bộ và Nam Bộ được xếp mức rất cao."], [2298, 2356, "Đồng bằng sông Cửu Long ở mức rủi ro cao,"], [2365, 2397, "kèm nguy cơ xâm nhập mặn."], [2415, 2468, "Nói cho thật lòng: đây là dự báo,"], [2468, 2491, "không phải lời hứa."], [2508, 2574, "Con số bảy mươi chín phần trăm cho thấy khả năng,"], [2583, 2642, "và bản tin còn thay đổi theo từng tuần."], [2662, 2691, "Vậy bạn làm được gì?"], [2710, 2750, "Một, theo dõi bản tin của"], [2750, 2813, "cơ quan khí tượng thủy văn, đừng tin tin đồn."], [2829, 2894, "Hai, nếu nhà bạn ở vùng hay thiếu nước,"], [2907, 2946, "hãy nghĩ tới chuyện trữ nước và"], [2946, 2991, "dùng tiết kiệm trước khi mùa khô tới."], [3010, 3056, "Ba, nếu bạn làm nông hay nuôi trồng,"], [3067, 3127, "hãy hỏi cán bộ địa phương về kế hoạch ứng phó."], [3143, 3211, "Còn bây giờ, chiếc áo khoác và chiếc quạt của bạn."], [3230, 3294, "Có thể năm nay chúng sẽ nằm cạnh nhau suốt mùa."]];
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
