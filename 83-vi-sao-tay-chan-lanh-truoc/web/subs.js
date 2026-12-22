// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 39, "Sáng nay bạn bước ra đường,"], [46, 80, "gió rét thổi thẳng vào mặt."], [99, 156, "Chỉ vài phút sau, bàn tay bạn đã lạnh buốt,"], [166, 189, "ngón chân tê tê."], [206, 264, "Trong khi ngực và bụng bạn vẫn còn ấm."], [282, 294, "Lạ thật."], [303, 353, "Sao cái lạnh luôn chọn tay chân trước?"], [371, 410, "Câu trả lời nghe hơi phũ phàng:"], [419, 466, "cơ thể bạn đang cố tình bỏ rơi chúng."], [484, 514, "Hãy tưởng tượng cơ thể là"], [514, 545, "một ngôi nhà vào đêm đông."], [563, 614, "Chủ nhà chỉ đủ sức sưởi ấm vài phòng."], [631, 689, "Phòng quan trọng nhất là phòng chứa tim, phổi,"], [689, 708, "não và gan."], [724, 794, "Còn phòng ngoài hiên, tức là ngón tay và ngón chân,"], [805, 826, "thì đành chịu lạnh."], [843, 900, "Khoa học gọi chuyện này là co mạch ngoại vi."], [922, 977, "Một bài tổng quan khoa học về cơ thể người"], [977, 1037, "gọi nó là tuyến phòng thủ đầu tiên trước cái lạnh."], [1054, 1075, "Khi da thấy lạnh,"], [1085, 1134, "các dây thần kinh giao cảm ra lệnh ngay."], [1154, 1188, "Mạch máu dưới da co lại,"], [1198, 1233, "máu chảy qua da ít đi."], [1250, 1309, "Lớp da lúc này giống một tấm chăn dày hơn,"], [1319, 1355, "nên cơ thể mất ít nhiệt hơn."], [1374, 1440, "Nói đơn giản: máu ấm được giữ lại cho phần lõi,"], [1449, 1498, "và bạn trả giá bằng đôi bàn tay lạnh ngắt."], [1517, 1569, "Một bác sĩ tim mạch trên bản tin của"], [1569, 1627, "Hiệp hội Tim mạch Mỹ cũng nói đúng như vậy."], [1646, 1680, "Nhiệm vụ của cơ thể là"], [1680, 1719, "bảo vệ các cơ quan sống còn,"], [1728, 1765, "nên máu rời xa phần ngoài."], [1784, 1844, "Đó là lý do ngón tay, ngón chân lạnh."], [1864, 1919, "Vậy tay chân lạnh có phải là bệnh không?"], [1939, 1961, "Với người khỏe mạnh,"], [1971, 2034, "đó thường là cơ thể đang làm đúng việc của nó."], [2053, 2082, "Nhưng cũng có mặt trái."], [2102, 2128, "Cũng theo bản tin đó,"], [2135, 2181, "mạch máu co lại làm huyết áp tăng."], [2198, 2254, "Với người lớn tuổi hoặc người có bệnh tim mạch,"], [2266, 2323, "rét đậm là chuyện cần xem trọng hơn."], [2341, 2389, "Bài tổng quan kia còn chỉ ra một điều:"], [2400, 2460, "người lớn tuổi khỏe mạnh thường co mạch kém hơn,"], [2471, 2521, "nên có lúc khó giữ nhiệt hơn người trẻ."], [2539, 2565, "Vậy bạn làm được gì?"], [2583, 2657, "Một, mặc đủ ấm và nhớ cả đôi tay, đôi chân,"], [2666, 2722, "vì đó là chỗ cơ thể hy sinh đầu tiên."], [2739, 2810, "Theo bản tin, khoảng 60% nhiệt mất đi"], [2810, 2862, "là do tỏa thẳng ra không khí quanh người."], [2880, 2939, "Nên một lớp áo giữ nhiệt là việc đáng làm."], [2957, 3026, "Hai, đừng đứng ngoài trời quá lâu khi rét đậm,"], [3034, 3097, "nhất là nếu bạn lớn tuổi hoặc có bệnh tim mạch."], [3115, 3171, "Ba, nếu bạn thấy khó chịu bất thường,"], [3177, 3238, "hãy hỏi bác sĩ, đừng chỉ chờ nó qua."], [3256, 3322, "Video chỉ để tham khảo, không thay lời bác sĩ."], [3339, 3394, "Lần sau tay bạn lạnh ngắt, đừng trách nó."], [3412, 3435, "Nó không hỏng đâu."], [3454, 3509, "Nó đang nhường chỗ ấm cho trái tim bạn."]];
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
