// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[5, 56, "Bạn thử cù vào lòng bàn tay mình xem."], [80, 98, "Có buồn không?"], [134, 143, "Một."], [172, 183, "Hai."], [207, 217, "Ba."], [401, 420, "Chắc là không."], [453, 512, "Giờ nhờ một người khác cù đúng chỗ đó."], [541, 574, "Buồn ngay, đúng không?"], [617, 674, "Cùng một chỗ, cùng một kiểu chạm."], [695, 760, "Vậy tại sao bạn không tự cù được chính mình?"], [807, 890, "Câu trả lời nằm ở một bộ phận ở phía sau não,"], [906, 950, "gọi là tiểu não."], [986, 1028, "Mỗi khi bạn định cử động,"], [1045, 1084, "não gửi lệnh cho cơ bắp."], [1111, 1127, "Đồng thời,"], [1137, 1212, "nó gửi một bản sao của lệnh đó cho tiểu não."], [1243, 1324, "Tiểu não nhìn bản sao, rồi dự đoán trước:"], [1353, 1391, "nếu tay mình làm vậy,"], [1404, 1448, "da sẽ cảm thấy như thế này."], [1489, 1553, "Khi cảm giác thật đến đúng như dự đoán,"], [1570, 1651, "não bình tĩnh và giảm bớt cảm giác đó."], [1679, 1759, "Không có gì bất ngờ, không có gì phải báo động."], [1798, 1858, "Còn khi người khác cù bạn thì sao?"], [1891, 1943, "Não không có bản sao của lệnh."], [1967, 2039, "Nó không đoán trước được cú chạm đến lúc nào,"], [2050, 2107, "ở đâu, nhẹ hay mạnh."], [2138, 2201, "Cảm giác ập đến như một bất ngờ,"], [2224, 2312, "và bất ngờ chính là thứ làm bạn nhột."], [2360, 2400, "Có các nhà khoa học đã thử"], [2401, 2452, "điều này bằng một cánh tay máy."], [2479, 2568, "Khi cánh tay máy cù bạn ngay khi bạn ra lệnh,"], [2585, 2615, "cảm giác nhẹ hơn."], [2644, 2689, "Khi cho nó chậm lại một chút,"], [2711, 2761, "cú cù trở nên nhột hơn."], [2793, 2847, "Chỉ cần lệch đi một chút thời gian,"], [2865, 2919, "não đã không còn đoán đúng nữa."], [2963, 3016, "Giờ bạn thử lại một lần nữa nhé."], [3042, 3092, "Nhắm mắt, đưa tay ra,"], [3112, 3174, "và nhờ ai đó cù thật nhẹ,"], [3200, 3258, "nhưng đừng cho bạn biết trước chỗ nào."], [3298, 3306, "Một."], [3336, 3348, "Hai."], [3373, 3383, "Ba."], [3603, 3630, "Thấy khác hẳn chứ?"], [3672, 3740, "Vậy nên bạn không tự cù được mình,"], [3749, 3803, "không phải vì bạn không nhạy cảm."], [3823, 3921, "Mà vì bộ não của bạn đã biết trước hết mọi chuyện."], [3957, 3980, "Muốn bị cù,"], [4001, 4085, "bạn cần một thứ mà bạn không thể tự cho mình:"], [4117, 4146, "sự bất ngờ."]];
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
