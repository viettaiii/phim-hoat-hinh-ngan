// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 32, "Năm nay là năm con gì?"], [42, 101, "Câu trả lời đúng là: tùy nước bạn đang đứng."], [119, 171, "Ở Việt Nam, năm tới là năm Mùi,"], [182, 269, "và mùng Một Tết rơi vào ngày 6 tháng 2 năm 2027."], [287, 311, "Nói tới con Mùi,"], [319, 367, "người Việt nghĩ ngay tới một con dê."], [387, 402, "Nhưng sang Nhật,"], [414, 462, "cùng con giáp đó lại là một con cừu."], [479, 515, "Chuyện này bắt đầu từ một chữ."], [533, 615, "Theo Wikipedia, chữ đó đọc là \"yáng\" trong tiếng Trung."], [633, 680, "Chữ này chỉ chung cả dê lẫn cừu."], [700, 736, "Tức là một chữ, hai con vật."], [754, 795, "Giống như bạn nói \"đi ăn gì đó\","], [800, 855, "và mỗi người trong nhóm nghĩ một món khác nhau."], [875, 934, "Con giáp này đứng thứ tám trong mười hai con giáp,"], [943, 964, "ứng với chi \"Mùi\"."], [980, 1023, "Mỗi nước hiểu chữ đó theo một cách."], [1043, 1096, "Wikipedia ghi rằng trong tiếng Việt,"], [1101, 1138, "\"Mùi\" chỉ rõ ràng là dê."], [1156, 1211, "Nhật gọi là \"hitsuji\", nghĩa là cừu."], [1229, 1303, "Hàn Quốc, Mông Cổ và Philippines cũng nhìn đó là cừu."], [1323, 1382, "Còn ngay trong Trung Quốc, theo Wikipedia,"], [1393, 1435, "miền nam hay nghĩ tới dê hơn,"], [1439, 1479, "miền bắc hay nghĩ tới cừu hơn."], [1498, 1560, "Vậy nên cuộc cãi nhau này không chỉ giữa các nước."], [1577, 1625, "Nó còn xảy ra trong cùng một đất nước."], [1644, 1689, "Hai người cùng nói về một con giáp,"], [1700, 1760, "nhưng trong đầu có thể là hai con vật khác nhau."], [1777, 1809, "Và cả hai đều không sai."], [1827, 1880, "Mình nói rõ: mình chỉ kể về ngôn ngữ."], [1897, 1938, "Không bàn tính cách theo con giáp,"], [1945, 1989, "cũng không bàn năm nào tốt hay xấu."], [2007, 2045, "Chỉ có một điều nhỏ cần nhớ."], [2063, 2098, "Khi bạn chúc ai đó năm Mùi,"], [2107, 2155, "hãy để ý họ đang nghĩ tới con nào."], [2174, 2200, "Có thể là dê."], [2218, 2239, "Có thể là cừu."], [2258, 2290, "Hoặc một con vật mà cả"], [2290, 2322, "hai bên đều chưa chịu nhường."], [2340, 2383, "Một con giáp nhỏ, một chữ cổ,"], [2394, 2426, "và cả một vùng đất tranh"], [2426, 2457, "luận xem đó là con gì."], [2476, 2513, "Vậy trên tấm thiệp Tết của bạn,"], [2520, 2579, "năm Mùi trông giống dê hay giống cừu hơn?"]];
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
