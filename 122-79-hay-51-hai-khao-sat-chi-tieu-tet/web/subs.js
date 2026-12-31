// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 65, "Hai khảo sát cùng hỏi người Việt về chuyện chi Tết."], [84, 133, "Một bên ra số 79%."], [150, 184, "Bên kia ra 51%."], [202, 222, "Vậy ai nói đúng?"], [241, 303, "Câu trả lời mình nghĩ là: không ai nói dối."], [321, 436, "Theo Tạp chí Tiếp thị và Gia đình ngày 23/12/2026,"], [446, 474, "đây là hai khảo sát."], [492, 576, "Khảo sát của Kantar hỏi 2.938 người tiêu dùng."], [594, 676, "79% dự định tăng chi tiêu dịp Tết Đinh Mùi."], [695, 787, "6% dự định cắt giảm, thấp hơn 14% của năm trước."], [805, 879, "Khảo sát của Cốc Cốc hỏi 1.319 người."], [897, 953, "51% dự kiến tăng chi tiêu."], [972, 1012, "33% giữ nguyên."], [1031, 1077, "16% dự định cắt giảm."], [1097, 1170, "Nhìn hai bộ số này, bạn có thể thấy mâu thuẫn."], [1187, 1228, "Nhưng hãy nhìn từ phía người trả lời."], [1247, 1309, "Hai khảo sát hỏi hai nhóm người khác nhau."], [1327, 1390, "Cỡ mẫu khác nhau, có thể cách hỏi cũng khác."], [1409, 1453, "Và cả hai chỉ có vài nghìn người,"], [1466, 1507, "nên không đại diện cho mọi gia đình."], [1526, 1569, "Vì vậy bạn không nên đặt hai"], [1569, 1630, "con số cạnh nhau rồi kết luận: một bên sai."], [1649, 1713, "Còn một chi tiết nữa trong khảo sát của Cốc Cốc."], [1731, 1795, "Nhóm người từ 18-29 tuổi"], [1795, 1858, "có tỷ lệ dự kiến tăng chi tiêu cao nhất,"], [1867, 1898, "là 61%."], [1918, 1960, "Bài viết cũng nói người tiêu dùng"], [1960, 2009, "vẫn cân nhắc kỹ các khoản mua sắm."], [2028, 2080, "Tức là tăng chi không có nghĩa là chi bừa."], [2098, 2136, "Nếu bạn đang tính Tết năm nay,"], [2145, 2173, "có một cách đơn giản."], [2191, 2232, "Đừng hỏi: người ta chi bao nhiêu?"], [2252, 2307, "Hãy hỏi: nhà mình cần chi bao nhiêu?"], [2327, 2355, "Mình chỉ muốn bạn nhớ:"], [2363, 2401, "khi thấy hai con số khác nhau,"], [2405, 2469, "trước khi hỏi ai đúng, hãy hỏi ai được hỏi."], [2487, 2545, "Năm nay bạn định chi Tết nhiều hơn, bằng,"], [2550, 2578, "hay ít hơn năm ngoái?"]];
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
