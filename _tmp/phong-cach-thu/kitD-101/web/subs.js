// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 96, "28/12/1895, ở Paris,"], [107, 166, "có người bỏ tiền ra để xem video của người lạ."], [183, 212, "Không có nhạc đang thịnh hành."], [222, 239, "Không có bộ lọc."], [256, 290, "Không có ai nhảy theo trend."], [308, 373, "Chỉ có những đoạn phim ngắn, quay cảnh đời thường."], [390, 432, "Chuyện xảy ra ở Grand Café,"], [443, 498, "một quán cà phê trên đại lộ Capucines."], [517, 553, "Hai anh em Lumière chiếu phim"], [553, 595, "ngay trong một căn phòng của quán."], [614, 642, "Vé có giá 1 franc."], [661, 698, "Theo Guinness World Records,"], [708, 768, "hôm đó có 35 khán giả trả tiền."], [785, 842, "Con số 35 này chỉ thấy ở Guinness,"], [850, 892, "nên mình nói rõ là theo Guinness."], [915, 954, "Đây được ghi nhận là buổi chiếu"], [954, 993, "phim thu tiền công chúng đầu tiên."], [1012, 1034, "Bạn thử nghĩ xem."], [1054, 1119, "Họ đâu có xem siêu anh hùng hay cảnh nổ tung."], [1138, 1172, "Họ trả tiền để xem đời"], [1172, 1207, "thường chạy trên một tấm màn."], [1226, 1277, "Vì sao một cảnh đời thường lại đáng tiền?"], [1296, 1356, "Vì hồi đó, hình ảnh chuyển động còn rất mới."], [1374, 1413, "Một thứ bạn nhìn hằng ngày ngoài đường,"], [1418, 1490, "bỗng được giữ lại, rồi chiếu cho cả phòng cùng xem."], [1509, 1537, "Với nhiều người hồi đó,"], [1545, 1592, "thứ này lạ đến mức đáng bỏ tiền."], [1611, 1637, "Nghe thì xa xôi,"], [1646, 1693, "nhưng bạn đang làm đúng điều đó mỗi ngày."], [1711, 1789, "Bạn lướt qua một đoạn video 15 giây quay người lạ nấu ăn,"], [1794, 1830, "dắt chó, hoặc đi bộ."], [1848, 1894, "Bạn xem xong, bạn lướt tiếp."], [1906, 1924, "Không mất đồng nào."], [1943, 2006, "131 năm trước, thứ này là hàng bán vé."], [2024, 2088, "Giờ nó là thứ bạn lướt trong lúc chờ nước sôi."], [2108, 2152, "Cái hay của những người làm phim thời"], [2152, 2202, "đó không phải là quay thứ gì ghê gớm."], [2220, 2257, "Cái hay là làm cho người ta"], [2257, 2300, "thấy đời thường của mình đáng được xem."], [2318, 2383, "Nên lần tới bạn lướt video, thử dừng một giây."], [2399, 2439, "Thứ miễn phí trên tay bạn từng"], [2439, 2478, "là thứ phải xếp hàng mua vé."], [2494, 2544, "Còn bạn, lần cuối bạn dừng lại xem"], [2544, 2582, "một cảnh đời thường là khi nào?"]];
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
