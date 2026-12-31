// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 39, "Một con tàu đã thay hết ván."], [54, 97, "Hỏi: nó còn là con tàu cũ không?"], [119, 152, "Câu hỏi này đã làm các"], [152, 191, "triết gia đau đầu từ rất lâu."], [209, 263, "Nó có tên là Con tàu của Theseus."], [281, 368, "Theo Wikipedia, nguồn của câu chuyện là sử gia Plutarch."], [386, 431, "Ông kể rằng người Athens giữ gìn"], [431, 476, "con tàu của vị anh hùng Theseus."], [495, 525, "Mỗi khi có tấm ván mục,"], [536, 579, "họ lại thay bằng một tấm ván mới."], [596, 664, "Đến một ngày, không còn tấm ván cũ nào trên tàu."], [681, 729, "Và các triết gia bắt đầu cãi nhau."], [747, 793, "Một bên nói: vẫn là con tàu cũ,"], [800, 847, "vì nó có cùng hình dáng, cùng vị trí,"], [847, 863, "cùng lịch sử."], [882, 915, "Một bên nói: không,"], [924, 979, "vì không còn mảnh gỗ nào của con tàu ban đầu."], [995, 1028, "Rồi một triết gia thời sau"], [1028, 1067, "thêm vào một câu hỏi khó hơn."], [1086, 1205, "Theo Wikipedia, đó là Hobbes, trong một cuốn sách năm 1655."], [1224, 1262, "Giả sử có người nhặt tất cả"], [1262, 1300, "những tấm ván cũ đã bỏ đi,"], [1312, 1357, "rồi dựng lên một con tàu thứ hai."], [1375, 1417, "Bây giờ có hai con tàu cạnh nhau."], [1437, 1468, "Một con tàu có lịch sử"], [1468, 1499, "liên tục nhưng toàn ván mới."], [1515, 1550, "Một con tàu toàn ván cũ,"], [1558, 1599, "nhưng đã bị tháo ra rồi dựng lại."], [1617, 1694, "Câu hỏi: con tàu nào mới là con tàu của Theseus?"], [1713, 1743, "Mình không có đáp án."], [1762, 1798, "Và nếu có ai nói chắc chắn,"], [1808, 1867, "bạn nên hỏi họ chắc chắn dựa vào điều gì."], [1885, 1939, "Bởi vì câu hỏi này không hỏi về con tàu."], [1958, 2012, "Nó hỏi: một thứ là chính nó vì cái gì?"], [2031, 2044, "Vì vật liệu?"], [2049, 2065, "Vì hình dáng?"], [2074, 2104, "Hay vì câu chuyện nối liền?"], [2123, 2164, "Giờ thử nối nó sang đời thường."], [2183, 2219, "Bạn có một thói quen cũ."], [2238, 2311, "Mỗi năm bạn thay một chút: năm nay đổi giờ ngủ,"], [2318, 2350, "năm sau đổi cách làm việc,"], [2355, 2393, "năm sau nữa đổi cách nói chuyện."], [2411, 2481, "Mười năm sau, không có thói quen nào còn nguyên."], [2499, 2534, "Vậy bạn của mười năm sau,"], [2543, 2573, "có còn là bạn bây giờ không?"], [2590, 2623, "Mình để câu hỏi ở đó."], [2642, 2702, "Con tàu bên trái, giữ lịch sử liên tục."], [2712, 2772, "Con tàu bên phải, giữ chính những tấm ván cũ."], [2789, 2836, "Bạn chọn con tàu nào, và vì sao?"]];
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
