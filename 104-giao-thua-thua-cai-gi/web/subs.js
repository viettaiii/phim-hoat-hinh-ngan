// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 12, "Giao thừa."], [12, 46, "Nghe như đêm ai đó phải"], [46, 81, "giao nộp những thứ còn thừa."], [100, 129, "Thừa cân sau tháng chạp."], [141, 176, "Thừa deadline chưa kịp làm."], [190, 242, "Thừa cả một đống lời chúc chưa trả lời."], [258, 287, "Nhưng không phải vậy đâu."], [305, 370, "Chữ thừa trong giao thừa không có nghĩa là dư ra."], [388, 418, "Theo giáo sư Đào Duy Anh,"], [427, 471, "trong cuốn Hán Việt từ điển giản yếu,"], [481, 553, "giao thừa nghĩa là: cũ giao lại, mới tiếp lấy."], [571, 627, "Đây là cách giải thích mình đọc được qua"], [627, 689, "một bài của VOH dẫn lại từ cuốn từ điển,"], [699, 725, "mình chưa mở cuốn gốc."], [742, 794, "Nửa đầu là giao: năm cũ giao lại."], [813, 866, "Nửa sau là thừa: năm mới tiếp lấy."], [884, 920, "Chữ thừa này nghĩa là tiếp nhận,"], [931, 979, "giống chữ thừa trong thừa kế, thừa nhận."], [997, 1029, "Nên đêm giao thừa không phải"], [1029, 1061, "đêm đem đồ thừa đi giao."], [1080, 1135, "Nó là đêm bàn giao công việc giữa hai năm."], [1153, 1211, "Theo VOH, giao thừa là thời điểm"], [1211, 1271, "chuyển tiếp từ ngày cuối cùng của năm cũ sang"], [1271, 1306, "ngày đầu tiên của năm mới."], [1323, 1397, "Nó bắt đầu từ 0:00:00."], [1415, 1446, "Hãy nghĩ như chuyển nhà."], [1465, 1505, "Năm cũ để lại một đống thùng."], [1524, 1566, "Năm mới là người đến nhận chìa khóa."], [1585, 1617, "Vấn đề là có người cứ"], [1617, 1654, "ôm hết thùng cũ sang nhà mới."], [1671, 1729, "Thất bại cũ, nỗi lo cũ, việc làm dở cũ."], [1746, 1803, "Rồi than rằng năm mới sao mà nặng thế."], [1823, 1842, "Cũ thì giao lại."], [1849, 1872, "Mới thì tiếp lấy."], [1891, 1934, "Không ai bắt bạn mang theo tất cả."], [1954, 2014, "Nói thật, giao lại một chuyện đã làm bạn"], [2014, 2053, "mệt cả năm không dễ chút nào."], [2071, 2134, "Quanh bạn, ai là người hay than thừa việc nhất,"], [2146, 2176, "và năm nay người đó có"], [2176, 2212, "chịu giao bớt việc cũ lại không?"]];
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
