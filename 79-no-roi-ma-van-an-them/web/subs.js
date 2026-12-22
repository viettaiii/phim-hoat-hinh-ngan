// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 43, "No đến mức nới cả cạp quần,"], [48, 80, "sao vẫn ăn được miếng mứt?"], [96, 136, "Tí vừa ăn xong hai bát cơm,"], [141, 172, "kèm bánh chưng và thịt đông."], [190, 219, "Mẹ gắp thêm miếng nữa,"], [223, 258, "Tí lắc đầu vì no lắm rồi."], [276, 342, "Đúng lúc đó, đĩa mứt dừa được bưng ra giữa bàn."], [362, 431, "Tí với tay ngay, mắt sáng như chưa hề ăn gì."], [449, 483, "Na hỏi vừa nãy ai kêu"], [483, 518, "no đến mức không thở nổi?"], [535, 566, "Tí bảo người ta có một"], [566, 597, "cái bụng riêng cho đồ ngọt."], [617, 639, "Nghe cũng có lý,"], [639, 691, "nhưng trong người làm gì có cái bụng ấy."], [707, 740, "Các nhà khoa học ở Anh đã"], [740, 778, "tò mò từ hơn 40 năm trước."], [798, 840, "Họ cho người ta nếm vài"], [840, 881, "món rồi chấm điểm độ ngon."], [899, 931, "Sau đó mỗi người ăn trưa"], [931, 963, "bằng một trong những món ấy."], [982, 1049, "Ăn xong, họ lại nếm và chấm điểm thêm lần nữa."], [1067, 1100, "Món vừa ăn bị tụt điểm"], [1100, 1138, "nhiều hơn hẳn các món chưa ăn."], [1158, 1196, "Sự khác biệt này hiện ra"], [1196, 1235, "chỉ hai phút sau bữa ăn."], [1254, 1285, "Lúc đó thức ăn còn chưa"], [1285, 1316, "kịp tiêu hóa được bao nhiêu."], [1334, 1400, "Vậy là cơn ngán không chỉ đến từ cái bụng đầy."], [1419, 1453, "Nó còn đến từ chính mùi"], [1453, 1486, "vị mà miệng vừa gặp mãi."], [1503, 1549, "Người ta gọi đó là no theo giác quan,"], [1560, 1589, "tức ngán theo món."], [1606, 1638, "Thử hình dung miệng mình như"], [1638, 1669, "đang nghe mãi một bài hát."], [1688, 1706, "Bài hay mấy,"], [1715, 1763, "nghe liền chục lần cũng muốn chuyển bài khác."], [1779, 1798, "Trong một thử nghiệm,"], [1810, 1863, "người ăn được phát bánh mì kẹp bốn loại nhân."], [1880, 1911, "Họ ăn nhiều hơn một phần"], [1911, 1942, "ba so với chỉ một loại."], [1962, 1998, "Một thử nghiệm khác dùng nui"], [1998, 2034, "với ba hình dạng khác nhau."], [2051, 2089, "Chỉ đổi hình thôi mà người ta"], [2089, 2127, "đã ăn thêm 14 phần trăm."], [2146, 2161, "Đổi vị mặn,"], [2167, 2227, "ngọt và cà ri thì ăn thêm 15 phần trăm."], [2246, 2278, "Nhưng đổi ba vị sô cô"], [2278, 2316, "la ngọt thì chẳng ai ăn thêm."], [2335, 2367, "Hóa ra món mới phải khác"], [2367, 2404, "đủ rõ thì miệng mới hào hứng."], [2423, 2459, "Mà từ thịt đông sang mứt"], [2459, 2494, "dừa thì khác quá rõ rồi."], [2513, 2548, "Cái lưỡi đã chán vị mặn béo,"], [2558, 2590, "nhưng chưa hề chán vị ngọt."], [2609, 2658, "Sau này, một người trong nhóm còn"], [2658, 2690, "đo tín hiệu não của khỉ."], [2708, 2746, "Vài tế bào não sau trán giảm"], [2746, 2784, "đáp ứng với món đã ăn no."], [2803, 2819, "Với món khác,"], [2828, 2880, "nó vẫn có thể đáp lại khá nhiệt tình."], [2897, 2933, "Món đã ngán nếm vẫn rõ vị,"], [2942, 2965, "chỉ là bớt ngon đi."], [2985, 3048, "Vì sao cơ thể lại bày ra cái trò này nhỉ?"], [3066, 3098, "Một cách giải thích là nó"], [3098, 3135, "thúc ta ăn nhiều loại thức ăn."], [3155, 3219, "Ăn đa dạng thì dễ có đủ các chất cơ thể cần."], [3237, 3283, "Nhưng ngày nay, nhất là ngày Tết,"], [3288, 3317, "món nào cũng có sẵn."], [3333, 3356, "Bàn càng nhiều món,"], [3364, 3412, "ta càng dễ ăn quá mức mà không hay."], [3431, 3500, "Na bèn cất bớt mứt gừng, mứt bí và hạt dưa."], [3517, 3580, "Trên bàn chỉ còn đúng một đĩa mứt dừa cho Tí."], [3597, 3652, "Tí ăn mấy miếng rồi cũng bắt đầu thấy ngán thật."], [3669, 3729, "Na đang đắc ý vì mẹo của mình hiệu nghiệm quá."], [3746, 3803, "Tí bỗng hỏi nhà mình còn đĩa dưa hành nào không."], [3822, 3849, "Ăn ngọt ngán rồi,"], [3857, 3899, "giờ Tí lại có bụng cho món mặn."]];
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
