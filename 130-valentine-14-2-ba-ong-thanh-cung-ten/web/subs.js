// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 74, "Ngày 14/2 có một chức danh và ba ứng viên."], [93, 145, "Và đến nay không ai chắc ông nào trúng."], [163, 203, "Đó là chuyện thánh Valentine."], [221, 325, "Theo History.com, Giáo hội Công giáo công nhận ít"], [325, 390, "nhất ba vị thánh tên Valentine hoặc Valentinus,"], [401, 460, "đều chết vì đức tin ở thế kỷ thứ ba."], [479, 509, "Nhưng cũng có thể hai trong"], [509, 540, "ba ông là cùng một người."], [556, 599, "Nghe giống ba bạn cùng lớp tên Minh,"], [606, 663, "cô giáo gọi \"Minh\", cả ba cùng quay lại."], [682, 728, "Ông thứ nhất là một linh mục ở Rome."], [745, 793, "Truyền thuyết kể rằng hoàng đế Claudius"], [793, 841, "Đệ Nhị cấm thanh niên kết hôn,"], [850, 903, "vì nghĩ lính độc thân đánh trận tốt hơn."], [921, 979, "Linh mục Valentine thấy lệnh đó bất công,"], [991, 1040, "nên vẫn lén cưới cho các cặp đôi."], [1057, 1110, "Khi bị phát hiện, ông bị xử tử."], [1127, 1163, "Ông thứ hai là một vị"], [1163, 1234, "giám mục ở thành phố Interamna, nay là Terni ở Ý."], [1254, 1323, "Theo bài, ông cũng chết dưới thời Claudius Đệ"], [1323, 1371, "Nhị vì không từ bỏ đức tin."], [1388, 1419, "Rồi còn một truyền thuyết nữa,"], [1427, 1458, "không nói rõ là ông nào."], [1479, 1508, "Ông bị giam trong tù,"], [1508, 1554, "và có một cô gái trẻ đến thăm,"], [1565, 1607, "có thể là con gái người cai ngục."], [1625, 1687, "Trước khi chết, ông viết cho cô một bức thư,"], [1699, 1740, "ký tên \"Từ Valentine của bạn\"."], [1759, 1808, "Một cách ký mà đến giờ vẫn được dùng."], [1826, 1919, "Nhưng History.com cũng nói thẳng: sự thật đằng sau các"], [1919, 1959, "truyền thuyết này vẫn còn mờ."], [1978, 2031, "Chỉ có một điều chung: các câu chuyện đều muốn"], [2031, 2098, "thấy ông là người nhân hậu, dũng cảm và lãng mạn."], [2116, 2169, "Còn vì sao là ngày 14/2?"], [2188, 2227, "Một cách giải thích là đó là"], [2227, 2310, "ngày mất hoặc ngày chôn của ông, khoảng năm 270."], [2328, 2374, "Một giả thuyết khác là Giáo hội"], [2374, 2426, "muốn thay lễ Lupercalia của người La Mã,"], [2438, 2475, "tổ chức vào ngày 15/2."], [2494, 2518, "Nhưng bài cũng ghi:"], [2522, 2569, "các học giả hiện đại nghi ngờ ý này,"], [2586, 2631, "vì hai lễ có rất ít điểm giống nhau."], [2651, 2681, "Nên mình không khẳng định."], [2700, 2720, "Đến thời Trung cổ,"], [2725, 2773, "Valentine đã là một trong những vị thánh"], [2773, 2822, "được yêu mến nhất ở Anh và Pháp."], [2840, 2906, "Vậy là cả thế giới tặng nhau hoa và sô cô"], [2906, 2971, "la nhân danh một người mà không ai chắc là ai."], [2990, 3044, "Nếu được chọn một ông Valentine để cảm ơn,"], [3050, 3073, "bạn chọn ông nào?"]];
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
