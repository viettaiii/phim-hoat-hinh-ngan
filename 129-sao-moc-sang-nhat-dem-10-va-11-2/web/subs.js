// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 59, "Có một hành tinh sắp \"đối xung\" với Mặt Trời."], [77, 118, "Nghe như hai bên sắp cãi nhau,"], [130, 177, "nhưng thật ra đó là lúc nó đẹp nhất."], [194, 231, "Hành tinh đó là sao Mộc,"], [239, 292, "và dịp này rơi vào đêm 10 và 11"], [292, 345, "tháng Hai năm 2027."], [363, 414, "Tức là đêm mùng Năm và mùng Sáu Tết."], [434, 461, "Đối xung nghĩa là gì?"], [478, 517, "Hãy tưởng tượng Mặt Trời ở một đầu,"], [517, 579, "Trái Đất ở giữa, và sao Mộc ở đầu kia,"], [588, 616, "trên cùng một đường thẳng."], [634, 663, "Mặt Trời lặn ở phía này,"], [676, 713, "thì sao Mộc mọc ở phía kia."], [731, 812, "Theo trang in-the-sky, lúc đó sao Mộc nằm trong chòm sư"], [812, 863, "tử và nhìn thấy được gần như suốt đêm."], [882, 907, "Nó mọc vào buổi tối,"], [917, 965, "và lên cao nhất vào khoảng nửa đêm."], [983, 1018, "Nó cũng sáng nhất và lớn"], [1018, 1058, "nhất khi nhìn qua kính thiên văn."], [1078, 1118, "Nói thật nhé: bằng mắt thường,"], [1123, 1174, "bạn chỉ thấy một điểm sáng như ngôi sao."], [1194, 1225, "Nhưng với một ống nhòm tốt,"], [1232, 1291, "trang này nói bạn sẽ thấy nó là một đĩa sáng,"], [1296, 1323, "kèm theo các vệ tinh."], [1340, 1385, "Ai đã xem video về Galileo của"], [1385, 1437, "kênh thì nhớ mấy chấm sáng cạnh nó."], [1455, 1524, "Giờ đến phần lạ hơn: sao Mộc còn đi lùi."], [1542, 1619, "Theo trang này, từ 13 tháng Mười hai năm 2026,"], [1630, 1684, "sao Mộc bắt đầu đi lùi giữa các vì sao,"], [1694, 1738, "và kết thúc vào ngày 13 tháng Tư."], [1757, 1799, "Nghe như nó đổi ý giữa đường."], [1816, 1849, "Thật ra nó không đi lùi."], [1869, 1903, "Hãy nhớ lần bạn chạy xe"], [1903, 1938, "máy vượt một chiếc xe khác."], [1956, 2023, "Lúc vượt, chiếc xe kia như bị tụt lại phía sau."], [2041, 2073, "Trái Đất ở quỹ đạo trong"], [2073, 2105, "nên chạy nhanh hơn sao Mộc."], [2123, 2145, "Cứ hơn một năm,"], [2156, 2199, "nó đuổi kịp và vượt qua một lần,"], [2209, 2252, "và lúc đó sao Mộc trông như lùi lại."], [2270, 2303, "Đối xung chính là lúc hai"], [2303, 2336, "hành tinh ở gần nhau nhất."], [2355, 2429, "Đĩa của sao Mộc khi đó rộng khoảng 44 giây cung,"], [2441, 2482, "còn lúc xa nhất khoảng 29."], [2499, 2561, "Chênh khá nhỏ, vì sao Mộc ở rất xa."], [2581, 2652, "Mình nói rõ: giờ chính xác của khoảnh khắc đối xung,"], [2662, 2700, "các nguồn ghi lệch nhau vài phút."], [2719, 2782, "Nên mình chỉ nói: đêm mùng Năm và mùng Sáu Tết."], [2801, 2865, "Nếu bạn ngước lên, đó chỉ là một điểm sáng,"], [2869, 2919, "nhưng là điểm sáng đang bị Trái Đất vượt mặt."], [2939, 3003, "Đêm đó bạn có định ngước lên tìm sao Mộc không?"]];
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
