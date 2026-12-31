// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 62, "Mùng một Tết, có một nơi trên Trái Đất"], [62, 93, "nhìn thấy Mặt Trời đeo nhẫn."], [112, 141, "Nhưng không phải Việt Nam."], [160, 204, "Theo bảng đường đi của NASA,"], [212, 321, "ngày 6/2/2027 có một lần nhật thực hình khuyên."], [339, 410, "Và mùng một Tết Đinh Mùi cũng rơi vào ngày 6/2."], [429, 481, "Hai chuyện trùng ngày, nhưng không trùng chỗ nhìn."], [500, 525, "Theo bảng NASA,"], [531, 586, "bóng của Mặt Trăng đi qua nam Thái Bình Dương,"], [597, 637, "rồi qua phần nam của Nam Mỹ."], [656, 727, "Bảng bắt đầu từ 14:08 theo giờ quốc tế."], [745, 836, "Cộng 7 tiếng, đó là 21:08 theo giờ Việt Nam,"], [846, 872, "tức là chín giờ tối."], [890, 937, "Tức là khi bóng Mặt Trăng chạm Trái Đất,"], [945, 976, "Việt Nam đã vào đêm."], [994, 1050, "Mình ghi rõ: đây là suy luận từ múi giờ,"], [1054, 1091, "không phải câu bảng NASA ghi."], [1109, 1172, "Nhưng vì sao lại là hình khuyên, chứ không tối hẳn?"], [1190, 1215, "Hãy hình dung thế này."], [1233, 1273, "Mặt Trăng lúc gần lúc xa Trái Đất."], [1285, 1332, "Khi ở xa, nó nhìn nhỏ hơn."], [1350, 1393, "Lúc đó nó che Mặt Trời không hết,"], [1406, 1445, "và chừa một vòng sáng ở rìa."], [1463, 1523, "Bảng của NASA ghi tỉ số đường kính của Mặt"], [1523, 1584, "Trăng so với Mặt Trời khoảng 0,92."], [1603, 1678, "Nghĩa là Mặt Trăng chỉ bằng khoảng 92% Mặt Trời."], [1696, 1720, "Không đủ để che hết."], [1739, 1778, "Nên người đứng đúng đường trung tâm"], [1778, 1822, "sẽ thấy một vòng sáng như chiếc nhẫn."], [1841, 1880, "Bảng NASA còn cho biết đường"], [1880, 1926, "trung tâm này kéo dài khá lâu."], [1945, 1990, "Từ khoảng 6 phút trên phần đầu của bảng,"], [2004, 2052, "tăng lên đến khoảng 7 phút 53"], [2052, 2101, "giây ở đoạn lâu nhất mà mình đã đọc."], [2121, 2186, "7 phút 53 giây là thời gian một vòng"], [2186, 2222, "nhẫn ở lại trên bầu trời"], [2222, 2257, "của một người đứng đúng đường."], [2275, 2331, "Cái hay của chuyện này là Trái Đất có hai nửa:"], [2342, 2395, "một nửa đang ngày, một nửa đang đêm."], [2413, 2453, "Khi bạn đang ăn bữa tối mùng một,"], [2464, 2496, "có người ở bên kia Trái"], [2496, 2529, "Đất đang đứng giữa buổi sáng,"], [2540, 2578, "ngẩng lên nhìn một vòng sáng."], [2595, 2630, "Cùng một ngày, hai cách nhìn."], [2655, 2693, "Bạn thấy Mặt Trời đeo nhẫn ở đâu,"], [2700, 2740, "bạn sẽ ngồi cạnh ai để xem?"]];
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
