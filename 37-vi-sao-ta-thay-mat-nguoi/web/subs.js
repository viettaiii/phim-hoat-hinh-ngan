// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 60, "Bạn có thấy mặt người trong cái ổ điện không?"], [78, 142, "Hai lỗ nhỏ ở trên, một khe dài ở dưới."], [154, 172, "Chỉ vậy thôi,"], [176, 223, "mà trông như một khuôn mặt đang ngạc nhiên."], [242, 276, "Hôm nay mình kể vì sao não"], [286, 326, "ta hay thấy mặt người ở khắp nơi."], [343, 379, "Thử với hai hình rất đơn giản."], [397, 459, "Hình thứ nhất có hai chấm ở trên và một vạch ở dưới."], [476, 505, "Hình thứ hai thì ngược lại,"], [515, 560, "một vạch ở trên và hai chấm ở dưới."], [578, 607, "Bạn thấy mặt ở hình nào?"], [704, 732, "Mình im lặng 3 giây."], [750, 764, "Xong rồi."], [781, 818, "Nhiều người thấy mặt ở hình thứ nhất."], [832, 880, "Hình thứ hai chỉ là ba nét lộn xộn."], [897, 949, "Cùng những nét ấy, chỉ khác chỗ đặt."], [963, 1014, "Vậy mà não phân biệt gần như tức thì."], [1036, 1088, "Hiện tượng này có tên là pareidolia."], [1098, 1129, "Nghĩa là thấy một hình quen thuộc"], [1139, 1170, "trong thứ chẳng có ý nghĩa gì."], [1188, 1234, "Bạn có thể thấy mặt người trong ổ điện,"], [1238, 1254, "trong vòi nước,"], [1263, 1316, "hay trên một lát bánh mì nướng đang cười."], [1334, 1365, "Còn có cả ông trăng nữa."], [1376, 1444, "Ở Việt Nam, nhiều người kể rằng vết trên mặt trăng"], [1454, 1498, "là chú Cuội ngồi dưới gốc cây đa."], [1517, 1551, "Vậy vì sao não ta làm thế?"], [1571, 1647, "Có một giả thuyết, mình nhấn mạnh là giả thuyết."], [1660, 1714, "Khuôn mặt là thứ rất quan trọng với con người."], [1732, 1799, "Thời xa xưa, nhận ra một khuôn mặt trong bụi"], [1809, 1877, "rậm có thể là chuyện sống còn, người hay thú dữ."], [1896, 1973, "Nhìn nhầm một bụi cây thành khuôn mặt thì chẳng mất gì."], [1987, 2034, "Bỏ sót một khuôn mặt thật mới nguy hiểm."], [2052, 2106, "Nên có thể não đã quen báo động sớm."], [2114, 2142, "Thà nhầm còn hơn sót."], [2159, 2214, "Một số nghiên cứu cho thấy trẻ sơ sinh vài"], [2224, 2285, "ngày tuổi đã chú ý hơn tới những hình giống mặt,"], [2298, 2355, "nhất là hình có nhiều chi tiết ở phía trên,"], [2366, 2384, "như hai con mắt."], [2402, 2455, "Não còn có những vùng chuyên xử lý khuôn mặt,"], [2467, 2524, "nhưng nguồn gốc của khả năng này vẫn còn được bàn."], [2543, 2562, "Đây không phải bệnh."], [2574, 2602, "Hầu như ai cũng gặp."], [2621, 2668, "Ta còn hay gán cảm xúc cho chúng."], [2677, 2759, "Ổ điện trông ngạc nhiên, cái đèn xe trông cau có."], [2776, 2793, "Vài ngày tới,"], [2803, 2866, "bạn thử tìm mặt người trong đồ vật quanh mình nhé."], [2883, 2957, "Một khi đã thấy, bạn sẽ khó mà không thấy nữa."], [2976, 3023, "Và nếu lần sau bạn nhìn vào ổ điện,"], [3029, 3104, "mà thấy nó đang nhìn lại mình... Thì không sao đâu."], [3114, 3185, "Đó chỉ là bộ não của bạn đang làm việc rất chăm chỉ."]];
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
