// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 56, "Đêm giao thừa, hàng triệu người nắm tay"], [56, 88, "nhau hát một bài chia tay."], [108, 137, "Nhưng nếu hát đủ lời,"], [146, 191, "bạn sẽ thấy đó là bài hẹn gặp lại."], [209, 238, "Bài đó là Auld Lang Syne,"], [248, 283, "tạm dịch là \"những ngày đã qua\"."], [300, 354, "Người ta hát nó đêm giao thừa ở rất nhiều nơi,"], [366, 413, "hát trong Burns Night ngày 25 tháng Một,"], [422, 457, "và hát cả trong đám cưới."], [474, 526, "Điều thú vị là gần như không ai hát hết."], [542, 604, "Bài gốc có 5 đoạn, nhưng người ta thường chỉ"], [604, 661, "hát đoạn đầu và đoạn cuối, xen điệp khúc."], [678, 736, "Đoạn thứ hai hay bị bỏ, và có lý do."], [756, 792, "Nó không bảo bạn về nhà."], [810, 846, "Nó rủ bạn quay lại quầy rượu,"], [846, 882, "mỗi người trả tiền cốc của mình,"], [893, 955, "rồi cùng nâng một chén thân tình vì những ngày xưa."], [974, 1006, "Một bài toàn chuyện đoàn tụ,"], [1014, 1047, "vậy mà hàng triệu người dùng"], [1047, 1080, "nó để nói lời tạm biệt."], [1098, 1132, "Theo một bài trên blog của"], [1132, 1167, "Nhà xuất bản Đại học Oxford,"], [1178, 1212, "thời của Burns đã có sẵn"], [1212, 1245, "một bài chia tay đúng nghĩa,"], [1259, 1289, "tên là chúc ngủ ngon và"], [1289, 1323, "niềm vui ở lại với các bạn."], [1340, 1391, "Chính Burns dặn nhà xuất bản đặt bài đó"], [1391, 1442, "làm bài cuối trong tuyển tập chung của họ."], [1461, 1501, "Người nói trong bài đó là một"], [1501, 1541, "kẻ sắp phải bỏ xứ ra đi,"], [1556, 1623, "và có bản còn gán cho một người sắp bị xử tử."], [1642, 1693, "Có lẽ vì vậy mà bài của Burns thắng."], [1713, 1743, "Người ta thích một bài chia"], [1743, 1773, "tay mà vẫn hẹn gặp lại."], [1792, 1841, "Burns từng nói với một người bạn rằng"], [1841, 1890, "đây là bài cũ làm ông rung động."], [1909, 1973, "Nhưng tác giả bài viết của Oxford cho rằng gần"], [1973, 2036, "như chắc chắn lời bài là ông tự sáng tác."], [2052, 2130, "Ông chịu ảnh hưởng từ một bài năm 1718"], [2130, 2191, "của nhà thơ Allan Ramsay, cũng là bài đoàn tụ,"], [2198, 2239, "kể về một người phụ nữ đón"], [2239, 2280, "người yêu từ chiến trường trở về."], [2298, 2351, "Nên đêm nay, khi hàng triệu người đếm"], [2351, 2416, "ngược rồi nắm tay nhau, bạn có thể hiểu thế này."], [2435, 2474, "Người ta không chỉ tiễn năm cũ."], [2493, 2535, "Người ta còn hứa với nhau rằng"], [2535, 2578, "sang năm vẫn ngồi chung một bàn."], [2596, 2656, "Còn bạn, sang năm bạn định hẹn gặp lại ai?"]];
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
