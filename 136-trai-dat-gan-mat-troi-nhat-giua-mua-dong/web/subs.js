// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 63, "Tháng này Trái Đất ôm sát Mặt Trời nhất cả năm."], [81, 109, "Vậy sao bạn vẫn run?"], [127, 180, "Theo số liệu của Đài thiên văn Hải quân Hoa Kỳ,"], [191, 229, "sáng Chủ nhật ngày 3 tháng 1,"], [242, 299, "lúc 2 giờ 33 phút giờ quốc tế,"], [311, 374, "Trái Đất đi qua điểm gần Mặt Trời nhất trong năm."], [392, 420, "Đổi sang giờ Việt Nam,"], [428, 482, "đó là khoảng 9 giờ 33 phút sáng."], [502, 540, "Cái tên của điểm đó là cận nhật."], [557, 604, "Nghe như lúc này đáng ra phải nóng rực."], [625, 660, "Nhưng nếu bạn đang ở miền Bắc,"], [666, 691, "bạn vẫn mặc áo ấm."], [711, 750, "Gần lò sưởi nhất mà vẫn lạnh."], [769, 791, "Đời đôi khi như vậy."], [811, 844, "Lý do là khoảng cách chưa"], [844, 883, "bao giờ là thứ làm ra mùa."], [901, 978, "Trang Space.com viết rõ: khoảng cách từ Trái Đất đến"], [978, 1011, "Mặt Trời thay đổi trong năm,"], [1026, 1076, "nhưng chuyện đó không liên quan đến các mùa."], [1094, 1145, "Trang này cũng nói chênh lệch giữa điểm gần"], [1145, 1202, "nhất và xa nhất của các hành tinh khá nhỏ."], [1221, 1280, "Nó không đủ để tạo ra mùa đông hay mùa hè."], [1298, 1329, "Thứ thật sự quyết định là"], [1329, 1365, "trục quay của Trái Đất bị nghiêng."], [1383, 1451, "Tháng 1, nửa cầu Bắc nghiêng ra xa Mặt Trời."], [1469, 1532, "Nắng chiếu chếch hơn, ngày ngắn hơn, nên trời lạnh."], [1551, 1616, "Cùng lúc đó, nửa cầu Nam nghiêng về phía Mặt Trời,"], [1626, 1661, "và ở đó đang là mùa hè."], [1679, 1724, "Cùng một hành tinh, cùng một khoảng cách,"], [1730, 1805, "mà nơi này mặc áo len, nơi kia mặc đồ bơi."], [1824, 1855, "Đến tháng 7 thì ngược lại."], [1873, 1918, "Cũng theo số liệu của đài thiên văn,"], [1927, 1985, "ngày 5 tháng 7 năm 2027,"], [1999, 2047, "Trái Đất đi qua điểm xa Mặt Trời nhất."], [2066, 2116, "Đúng lúc nửa cầu Bắc đang giữa mùa hè."], [2133, 2175, "Nên lần tới nghe ai nói mùa hè"], [2175, 2217, "nóng vì Trái Đất lại gần Mặt Trời,"], [2228, 2266, "bạn có thể nhẹ nhàng sửa lại."], [2283, 2327, "Mùa hè nóng vì nắng chiếu thẳng hơn,"], [2337, 2373, "không phải vì Trái Đất lại gần."], [2391, 2422, "Còn sáng ngày 3 tháng 1,"], [2431, 2478, "khoảnh khắc đó không có gì để nhìn thấy."], [2496, 2564, "Nó chỉ nằm trong bảng số của các nhà thiên văn."], [2584, 2597, "Vậy theo bạn,"], [2609, 2668, "điều gì thật sự làm ra mùa đông của bạn?"]];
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
