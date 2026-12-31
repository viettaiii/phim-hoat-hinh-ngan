// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 41, "Có một con quỷ tên là Năm."], [59, 107, "Mỗi năm nó chỉ xuất hiện đúng một đêm,"], [113, 134, "đêm giao thừa."], [154, 187, "Và theo truyền thuyết Trung Quốc,"], [196, 246, "bao lì xì ra đời để đuổi nó đi."], [264, 327, "Đây là truyện dân gian, không phải chuyện lịch sử,"], [336, 376, "và có nhiều bản kể khác nhau."], [396, 443, "Mình kể theo một bản đăng trên"], [443, 527, "trang truyện dân gian của Đại học California, San Diego."], [545, 615, "Con quỷ tên là Suì, chữ này nghĩa là \"năm\"."], [634, 679, "Nó có sừng, có móng vuốt,"], [684, 728, "có vảy và đôi mắt xanh to."], [746, 769, "Mỗi đêm giao thừa,"], [778, 834, "nó đi khắp nơi tìm những đứa trẻ đang ngủ say."], [853, 878, "Nó nhìn kỹ một lúc,"], [888, 934, "rồi đưa tay sờ lên đầu đứa trẻ."], [952, 1004, "Sờ 3 lần, đứa trẻ sẽ khóc thét,"], [1012, 1048, "rồi phát sốt và ốm nặng."], [1065, 1103, "Nhưng con quỷ lại rất nhát."], [1122, 1180, "Nó không dám lại gần những đứa trẻ còn thức."], [1199, 1229, "Vậy nên đêm giao thừa,"], [1239, 1280, "người ta cố giữ cho con mình thức."], [1299, 1367, "Cách này gọi là \"thủ tuế\", nghĩa là canh giữ năm."], [1386, 1418, "Nghe giống một bữa tiệc cuối"], [1418, 1450, "năm mà ai cũng buồn ngủ."], [1467, 1506, "Có một nhà cho đứa bé chơi"], [1506, 1545, "những đồng tiền gói trong giấy đỏ."], [1564, 1638, "Bé chơi tới khuya, đồng tiền sáng lên dưới ánh đèn."], [1657, 1707, "Rồi tới nửa đêm, em bé ngủ gục,"], [1718, 1753, "cha mẹ cũng ngủ gục theo."], [1770, 1789, "Đèn tắt."], [1803, 1827, "Con quỷ bước vào,"], [1838, 1883, "đưa tay định sờ lên đầu đứa bé."], [1903, 1940, "Nhưng ánh trăng chiếu vào đồng tiền,"], [1949, 1982, "phản chiếu thẳng vào mắt nó."], [1999, 2027, "Nó giật mình bỏ chạy."], [2044, 2120, "Sáng ra, cha mẹ thức dậy, thấy con vẫn ngủ ngon."], [2138, 2190, "Họ kể với mọi người rằng chính những đồng"], [2190, 2241, "tiền trong giấy đỏ đã đuổi được con quỷ."], [2259, 2325, "Một bản kể khác nói rằng đó không phải tiền thường."], [2343, 2377, "Đó là 8 vị tiên hóa"], [2377, 2412, "thành những đồng tiền sáng loáng."], [2431, 2494, "Từ đó, theo truyện, đêm giao thừa người lớn cho"], [2494, 2527, "trẻ nhỏ tiền trong bao đỏ."], [2544, 2583, "Tiền đó gọi là \"áp tuế tiền\","], [2592, 2636, "nghĩa là tiền để dẹp con quỷ Năm."], [2654, 2690, "Bạn thấy trò chơi chữ chưa?"], [2707, 2729, "Quỷ tên là Năm,"], [2738, 2788, "nên đuổi quỷ cũng là tiễn một năm cũ."], [2804, 2859, "Còn thật sự bao lì xì có từ lúc nào,"], [2866, 2896, "bản truyện này không nói."], [2913, 2958, "Nên mình chỉ kể lại như một truyền thuyết."], [2976, 3041, "Năm nay, đêm giao thừa bạn định thức tới mấy giờ?"]];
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
