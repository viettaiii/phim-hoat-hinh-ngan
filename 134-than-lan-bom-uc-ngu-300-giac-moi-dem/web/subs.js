// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 59, "Một đêm ngủ của bạn có 5 hoặc 6 hồi."], [78, 113, "Một đêm ngủ của một con"], [113, 153, "thằn lằn có tới 300 hồi."], [171, 195, "Nghe như phim nhiều tập,"], [206, 257, "nhưng đây là kết quả của một nghiên cứu mới."], [274, 318, "Theo bản tin của Viện Nghiên"], [318, 399, "cứu Não Max Planck ở Frankfurt, ngày 7 tháng 12 năm"], [399, 496, "2026, nhóm nghiên cứu công bố trên tạp chí Nature."], [515, 560, "Nhân vật chính là thằn lằn bờm Úc."], [579, 628, "Giấc ngủ có hai kiểu chạy xen kẽ."], [647, 705, "Một kiểu là sóng chậm, nghĩa là não nghỉ ngơi."], [721, 748, "Kiểu còn lại lạ hơn:"], [754, 784, "hoạt động của não giống lúc thức,"], [796, 844, "nên người ta gọi là giấc ngủ nghịch lý,"], [855, 877, "hay giấc ngủ REM."], [895, 951, "Hai kiểu này đổi chỗ cho nhau theo từng vòng."], [971, 1018, "Ở người, một đêm điển hình có"], [1018, 1049, "5 hoặc 6 vòng như vậy."], [1067, 1112, "Thằn lằn bờm cũng có hai kiểu đó."], [1130, 1167, "Nhưng vòng của nó cực ngắn,"], [1170, 1204, "chỉ khoảng 2 phút mỗi vòng."], [1222, 1269, "Tính ra khoảng 300 vòng mỗi đêm."], [1287, 1345, "Nghĩa là khi bạn mới xem xong 5-6 tập,"], [1357, 1403, "nó đã chiếu hết cả một mùa phim."], [1422, 1468, "Nhóm nghiên cứu còn hỏi một câu hay hơn."], [1485, 1542, "Khi trời tối, thằn lằn nằm xuống theo dáng"], [1542, 1573, "của một con vật đang ngủ."], [1590, 1627, "Đó là giấc ngủ về hành vi."], [1644, 1690, "Còn não thì chạy theo nhịp riêng của nó,"], [1697, 1734, "gọi là giấc ngủ về điện não."], [1751, 1788, "Hai thứ này thường đi cùng nhau,"], [1797, 1824, "nên ta tưởng chúng là một."], [1845, 1883, "Nhưng nhóm này cho biết chúng"], [1883, 1928, "có thể tách ra trong thí nghiệm."], [1946, 1989, "Bản tin nói rằng melatonin,"], [1994, 2050, "một hormone tiết ra chủ yếu vào ban đêm,"], [2062, 2093, "đóng vai trò quan trọng trong"], [2093, 2130, "việc bật nhịp ngủ này của não."], [2148, 2174, "Và nó làm việc đó,"], [2181, 2231, "ngay cả khi con vật chưa ngủ theo hành vi."], [2249, 2311, "Nói cách khác, nằm xuống và để não \"đi"], [2311, 2351, "ngủ\" là hai nút bấm khác nhau."], [2369, 2404, "Mình không nói chuyện chữa mất ngủ,"], [2413, 2449, "cũng không khuyên bạn uống gì."], [2468, 2505, "Đây là nghiên cứu trên thằn lằn,"], [2512, 2569, "và bản tin chỉ nói về cơ chế của não."], [2588, 2626, "Nhưng nó cho thấy một điều thú vị:"], [2636, 2683, "nằm im chưa chắc là não đã ngủ."], [2700, 2760, "Đêm qua, bạn nghĩ mình ngủ được mấy hồi?"]];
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
