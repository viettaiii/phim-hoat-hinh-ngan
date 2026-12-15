// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 20, "Rè, rè!"], [37, 63, "Túi quần Tí rung."], [80, 133, "Tí thò tay vào ngay, chẳng cần nghĩ."], [149, 184, "Trong túi không có gì cả."], [201, 265, "Điện thoại đang nằm trên bàn, ngay trước mũi."], [282, 331, "Na hỏi: cậu móc cái gì thế?"], [349, 417, "Tí tái mặt: cái đùi tớ có tin nhắn."], [434, 497, "Nếu bạn cũng từng như vậy, thì bạn không cô đơn."], [517, 565, "Người ta gọi nó là hội chứng rung ma."], [583, 650, "Tức là thấy máy rung, trong khi máy chẳng hề rung."], [669, 701, "Năm 2010,"], [711, 767, "có một khảo sát ở một bệnh viện giảng dạy."], [786, 825, "Người trả lời là nhân viên y tế,"], [833, 870, "những người luôn mang máy bên mình."], [887, 998, "169 người trả lời, thì 115 người nói đã từng gặp."], [1015, 1059, "Tức là 68%."], [1079, 1129, "Trong số đó, có người ngày nào cũng bị."], [1146, 1172, "Ai hay gặp hơn?"], [1191, 1252, "Người mang máy nhiều giờ, người để chế độ rung nhiều,"], [1261, 1288, "và bác sĩ nội trú."], [1307, 1343, "Nhưng đó chỉ là một bệnh viện,"], [1349, 1382, "không phải cả thế giới."], [1401, 1420, "Vài năm sau,"], [1431, 1525, "một nhóm ở Đài Loan theo dõi 74 bác sĩ thực tập suốt một năm."], [1543, 1619, "Trước khi đi thực tập, 78% đã từng thấy rung ma."], [1638, 1726, "Sang tháng thứ ba, con số lên gần 96%."], [1745, 1802, "Lúc đó, họ làm hơn 80 giờ một tuần."], [1820, 1890, "Theo bạn, khi hết thực tập, con số sẽ ra sao?"], [1890, 1939, "A, vẫn cao như cũ."], [1939, 1960, "B, tụt xuống."], [1978, 2003, "Đáp án là B."], [2021, 2093, "Hai tuần sau khi xong, chỉ còn 50%."], [2112, 2158, "Vậy vì sao não lại bịa ra cú rung?"], [2178, 2225, "Đây mới là giả thuyết thôi nhé."], [2243, 2282, "Khi bạn cứ canh một tin quan trọng,"], [2291, 2331, "não hạ mức báo động xuống."], [2350, 2389, "Chỉ một chút động đậy trên người,"], [2401, 2437, "chẳng hạn vải cọ vào đùi."], [2455, 2494, "Não đã hô lên: tin nhắn!"], [2512, 2547, "Giống như đang chờ người giao hàng,"], [2554, 2593, "tiếng gì cũng nghe như chuông cửa."], [2612, 2659, "Tí gật gù: thế tớ bị bệnh nặng rồi."], [2677, 2695, "Na lắc đầu."], [2714, 2738, "Chuyện này rất phổ biến,"], [2744, 2785, "và riêng nó thì không đáng sợ."], [2804, 2869, "Còn nếu bạn thấy phiền, có thể thử hai cách."], [2887, 2916, "Một là tắt rung."], [2933, 2966, "Hai là đổi chỗ để máy."], [2985, 3017, "Trong khảo sát đầu tiên,"], [3027, 3090, "nhiều người thử hai cách này nói là có tác dụng."], [3107, 3154, "Nhưng không phải ai thử cũng hết."], [3171, 3233, "Và nhớ cho não nghỉ, đừng canh điện thoại cả ngày."], [3250, 3278, "Tí quyết tâm: từ giờ,"], [3278, 3316, "cái gì rung tớ cũng mặc kệ."], [3334, 3357, "Rè, rè!"], [3376, 3448, "Tí nhắm mắt: ảo đấy."], [3465, 3477, "Rè, rè!"], [3477, 3506, "Tí cười: ảo nữa."], [3525, 3571, "Na chỉ xuống bàn: cái này thật."], [3590, 3627, "Mẹ cậu gọi 17 cuộc rồi."]];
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
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * (LAND ? 80 : 88);
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
