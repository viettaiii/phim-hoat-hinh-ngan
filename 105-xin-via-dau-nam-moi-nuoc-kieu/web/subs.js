// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 68, "Đầu năm, có người ném quả vào cửa nhà mình."], [80, 131, "Hàng xóm không giận, vì đó là quả lựu."], [149, 212, "Chuyện là thế này: ở nhiều nơi trên thế giới,"], [216, 250, "đêm giao thừa là đêm người"], [250, 283, "ta xin vía bằng đồ ăn."], [300, 337, "Bắt đầu ở Tây Ban Nha và"], [337, 401, "một số nước Mỹ Latinh như Mexico, Colombia, Chile, Peru."], [401, 527, "Họ ăn 12 quả nho, theo đúng 12 tiếng chuông."], [546, 590, "Mỗi quả nho là một tháng trong năm."], [609, 650, "Theo bài viết của Vietcetera,"], [659, 727, "người ta tin rằng nếu ăn trọn vẹn và suôn sẻ,"], [735, 774, "12 tháng tới cũng thuận lợi."], [793, 843, "Tức là nhai nho mà phải nhìn đồng hồ."], [861, 883, "Một quả mắc nghẹn,"], [894, 943, "nghe chừng cả tháng Ba cũng bị ảnh hưởng."], [961, 1011, "Sang Philippines, họ chơi khác."], [1029, 1080, "Họ bày hoặc ăn 12 loại quả tròn."], [1099, 1135, "Vì hình tròn giống đồng tiền,"], [1145, 1199, "và gợi ý niệm trọn vẹn, không đứt đoạn."], [1217, 1234, "Tròn thì dễ."], [1252, 1307, "Nhưng đi gom cho đủ 12 loại ngay đêm"], [1307, 1362, "cuối năm thì đúng là một cuộc săn kho báu."], [1381, 1429, "Đến Hy Lạp, quả lựu lên sân khấu."], [1447, 1513, "Theo bài viết, sau khi cả nhà đi lễ nhà thờ,"], [1522, 1570, "người ta ném quả lựu vào cửa nhà."], [1587, 1649, "Lựu vỡ ra càng nhiều hạt, năm mới càng may."], [1668, 1700, "Vì mỗi hạt lựu là một"], [1700, 1737, "cơ hội sẽ nảy nở trong năm."], [1755, 1802, "Còn ở Ý và một số nước Mỹ Latinh,"], [1802, 1828, "người ta ăn đậu lăng."], [1847, 1911, "Hạt đậu nhỏ, dẹt, nhìn giống đồng xu."], [1927, 1984, "Ăn vào lúc giao thừa, hoặc bữa đầu năm,"], [1991, 2031, "là tin rằng cả năm sẽ sung túc."], [2031, 2107, "Nho, quả tròn, lựu, đậu lăng."], [2125, 2153, "Nghe thì mỗi nước một kiểu."], [2172, 2229, "Nhưng bạn để ý xem: món nào cũng là tiền,"], [2235, 2266, "hoặc là cả năm trọn vẹn."], [2284, 2347, "Bài viết gọi đó là chuyện con người ở khắp"], [2347, 2410, "nơi đều tìm cách đặt gạch trước cho vận may."], [2429, 2455, "Cũng dễ hiểu thôi."], [2473, 2510, "Chẳng ai biết năm sau thế nào,"], [2520, 2573, "nên người ta mua bảo hiểm bằng một quả nho."], [2591, 2637, "Vậy năm nay bạn chọn nho hay đậu lăng,"], [2649, 2682, "và người nào quanh bạn chắc"], [2682, 2721, "chắn sẽ nhai đủ 12 quả?"]];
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
