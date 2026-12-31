// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 46, "Dịch cabin vốn là việc của người phiên"], [46, 92, "dịch ngồi trong buồng kính ở hội nghị."], [112, 163, "Nhưng năm nay, nó có thêm một nghĩa nữa,"], [173, 210, "và bạn dùng nhiều hơn bạn nghĩ."], [228, 304, "Theo Tuổi Trẻ, dịch cabin là nhờ mọi người giải mã"], [304, 353, "ý thật sau một câu nói vòng vo."], [369, 396, "Người yêu nói một đằng."], [403, 429, "Sếp nói bóng gió."], [447, 489, "Còn bạn thì mở nhóm chat và hỏi:"], [500, 537, "ai dịch giúp mình câu này với?"], [555, 599, "Hôm nay mình thử làm phiên dịch viên,"], [608, 641, "với ba câu nói công sở."], [658, 712, "Cả ba câu đều là ví dụ mình tự nghĩ,"], [728, 745, "không của ai thật."], [762, 839, "Câu một: \"Em cứ làm thử xem.\" Nghĩa thường:"], [845, 868, "sếp tin tưởng em."], [887, 938, "Nghĩa dịch cabin: làm hỏng thì em chịu."], [957, 1038, "Câu hai: \"Cái này mình sẽ cân nhắc.\" Nghĩa thường:"], [1038, 1067, "sếp đang suy nghĩ."], [1087, 1173, "Nghĩa dịch cabin: chắc là không, nhưng sếp chưa muốn nói."], [1191, 1243, "Câu ba: \"Dự án này bàn tiếp sau Tết nhé.\""], [1261, 1297, "Nghĩa thường: sau Tết bàn."], [1315, 1376, "Nghĩa dịch cabin: bạn vừa gặp một dự án ma."], [1394, 1453, "Mà dự án ma là một từ lóng khác năm nay."], [1472, 1539, "Theo bài báo, đó là kế hoạch nói mãi không làm."], [1558, 1623, "Còn một từ nữa trong cùng danh sách: ủ tê."], [1639, 1695, "Theo bài, đó là quen với tổn thương"], [1695, 1730, "đến mức không còn thấy đau."], [1747, 1803, "Ví dụ ba lần bị góp ý trong một cuộc họp,"], [1803, 1867, "bạn gật đầu, và ghi nhận như ghi lịch ăn trưa."], [1884, 1934, "Từ này vui khi nói, nhưng cũng hơi thật."], [1953, 1986, "Vì cười được với chuyện đó"], [1986, 2024, "cũng là cách mình chịu đựng nó."], [2042, 2103, "Hỏi một câu đơn giản vẫn tốt hơn đoán mười câu."], [2123, 2180, "\"Ý sếp là cái này phải xong trước thứ Sáu,"], [2180, 2258, "đúng không ạ?\" Câu đó không cần dịch cabin."], [2278, 2309, "Nó cần can đảm một chút,"], [2319, 2351, "và một giọng nói lịch sự."], [2370, 2416, "Vậy câu nói vòng nào bạn nghe nhiều nhất,"], [2425, 2460, "và bạn sẽ nhờ ai dịch giúp?"]];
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
