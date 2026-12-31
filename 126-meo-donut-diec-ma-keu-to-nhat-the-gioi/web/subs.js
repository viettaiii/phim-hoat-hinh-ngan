// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 48, "Có một chú mèo không nghe được tiếng nào,"], [59, 103, "nhưng cả nhà nghe tiếng nó mỗi ngày."], [121, 161, "Và từ ngày 18 tháng 12,"], [171, 220, "cả thế giới biết nó kêu to cỡ nào."], [240, 313, "Chú mèo tên là Donut, mèo Siberia 4 tuổi,"], [323, 378, "sống ở thành phố Nottingham, nước Anh."], [397, 448, "Theo VnExpress dẫn BBC,"], [455, 509, "Donut vừa được Guinness công nhận là mèo"], [509, 562, "nhà có tiếng kêu lớn nhất thế giới."], [581, 644, "Mức đo được là 82,7 decibel,"], [654, 684, "ngang một chiếc máy hút bụi."], [704, 734, "Nghĩa là nhà này có một"], [734, 782, "chiếc máy hút bụi biết đi, biết lăn,"], [788, 805, "và biết đòi ăn."], [825, 868, "Điều thú vị là Donut bị điếc."], [885, 928, "Bác sĩ thú y xác nhận chỉ"], [928, 977, "vài tháng sau khi chủ nhận nuôi nó."], [997, 1072, "Hai tháng trước, nó còn được ghi nhận là chú mèo"], [1072, 1127, "điếc có nhiều người theo dõi nhất trên Instagram,"], [1141, 1180, "khoảng 1,1 triệu tài khoản."], [1198, 1232, "Vì sao nó kêu to vậy?"], [1250, 1294, "Theo lời chủ kể, từ khi còn nhỏ,"], [1300, 1351, "Donut đã sớm nhận ra rằng gào to là"], [1351, 1402, "cách hiệu quả để người khác đến với mình."], [1422, 1460, "Nếu không biết chủ đang ở đâu,"], [1464, 1501, "nó cũng không cần đi tìm."], [1518, 1544, "Nó chỉ cần kêu."], [1563, 1595, "Một chiến lược rất hiệu quả,"], [1604, 1642, "và rất giống ai đó trong nhà"], [1642, 1686, "bạn đang gọi \"mẹ ơi\" từ phòng bên."], [1706, 1750, "Nhưng có một chi tiết ít người để ý."], [1768, 1786, "Để được công nhận,"], [1795, 1857, "tiếng kêu phải đạt tối thiểu 80 decibel."], [1875, 1916, "Và vào ngày người kiểm tra tới,"], [1916, 1963, "tiếng kêu của Donut chưa đạt mức đó."], [1980, 2019, "Hôm ấy nó kêu chưa đủ to."], [2036, 2075, "Sau khi người kiểm tra ra về,"], [2086, 2125, "chủ của Donut tiếp tục thu âm."], [2145, 2226, "Lần này, tiếng kêu đạt 82,7 decibel."], [2244, 2323, "Và theo bài báo, Guinness đã xác nhận con số này."], [2343, 2390, "Vậy là kỷ lục được lập ngay tại nhà,"], [2400, 2443, "sau giờ làm việc của người kiểm tra."], [2460, 2535, "Một giám khảo của Guinness nói điều họ thích ở câu"], [2535, 2575, "chuyện này là nó tôn vinh"], [2575, 2616, "nét độc đáo của chú mèo."], [2635, 2703, "Và nói thêm, nhà Donut sẽ chẳng có mấy đêm"], [2703, 2753, "yên tĩnh trong dịp Giáng sinh năm nay."], [2773, 2823, "Mình chỉ hy vọng họ có nút tắt tiếng."], [2843, 2893, "Một chú mèo không nghe được tiếng nào,"], [2902, 2951, "nhưng đã làm cả thế giới phải lắng nghe."], [2968, 3019, "Nếu bạn có một giọng nói muốn mọi người nghe,"], [3028, 3077, "bạn sẽ dùng nó để kêu về chuyện gì?"]];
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
