// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 62, "Mục tiêu năm mới của bạn là một việc quan trọng,"], [80, 118, "hay là một việc bạn thấy thú vị?"], [135, 201, "Nghe giống nhau, nhưng một nghiên cứu cho thấy hai"], [201, 246, "thứ này đi theo hai hướng khác nhau."], [263, 304, "Theo bản tin của Đại học Cornell,"], [316, 366, "nghiên cứu đăng trên tạp chí Psychological Science"], [366, 463, "ngày 15/7/2025."], [481, 514, "Họ theo dõi 2.000 người"], [514, 553, "trưởng thành ở Mỹ trong một năm."], [572, 637, "Kết quả: ai thấy mục tiêu của mình thú vị,"], [637, 676, "đáng làm, thì giữ được bền hơn."], [693, 736, "Còn ai coi mục tiêu là quan trọng,"], [743, 777, "là thay đổi cuộc đời mình,"], [788, 819, "thì không giữ được tốt hơn."], [835, 868, "Bản tin còn nói nghiên cứu"], [868, 945, "được lặp lại ở Trung Quốc, và kết quả tương tự."], [965, 1013, "Có một thí nghiệm khác dùng ứng dụng."], [1032, 1067, "Nhóm được dặn là hoạt động"], [1067, 1143, "này vui thì quét nhiều hơn khoảng 25% so"], [1143, 1183, "với nhóm được dặn là hữu ích."], [1201, 1223, "Vì sao lại thế?"], [1241, 1304, "Mình nghĩ thế này, và đây là suy luận của mình,"], [1309, 1349, "không phải kết luận của nghiên cứu."], [1366, 1414, "Mục tiêu quan trọng thường kèm áp lực."], [1434, 1486, "Mỗi lần làm là một lần bị chấm điểm."], [1504, 1540, "Còn việc vui thì không ai chấm,"], [1551, 1595, "nên bạn quay lại cũng dễ hơn."], [1614, 1672, "Ví dụ, mục tiêu năm nay là chạy bộ."], [1688, 1704, "Bản quan trọng:"], [1713, 1770, "mình phải chạy 10 cây số mỗi tuần để khỏe hơn."], [1788, 1804, "Bản thú vị:"], [1804, 1861, "mình tìm một con đường có quán cà phê ở cuối."], [1877, 1894, "Hai bản cùng chạy."], [1907, 1963, "Nhưng đến tháng Hai thì chỉ có một bản còn đi."], [1982, 2036, "Video trước mình nói về chuyện bỏ hay làm."], [2056, 2082, "Hôm nay là chuyện khác:"], [2092, 2138, "không phải bạn có kiên trì hay không,"], [2146, 2207, "mà là mục tiêu có làm bạn muốn quay lại không."], [2224, 2291, "Nghiên cứu không nói bạn phải bỏ những việc quan trọng."], [2309, 2356, "Nó chỉ gợi ý nếu bạn muốn giữ lâu,"], [2364, 2397, "hãy tìm trong mục tiêu đó"], [2397, 2430, "một phần để mình thấy vui."], [2449, 2477, "Mục tiêu năm nay của bạn,"], [2487, 2516, "phần nào bạn thấy vui nhất?"]];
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
