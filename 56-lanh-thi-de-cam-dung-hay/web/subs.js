// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 51, "Mặc áo vào, kẻo cảm bây giờ!"], [68, 117, "Câu này chắc bạn nghe cả trăm lần."], [137, 228, "Tí cãi: cảm là do virus, đâu phải do lạnh."], [245, 255, "Na đáp:"], [264, 315, "thế sao cứ trở lạnh là cả lớp sổ mũi?"], [333, 349, "Vậy ai đúng?"], [367, 409, "Trước hết, điều đã chắc chắn."], [427, 489, "Cảm lạnh là do virus nhiễm vào mũi và họng."], [513, 566, "Có hơn 200 loại virus gây ra nó,"], [577, 616, "hay gặp nhất là rhinovirus."], [634, 679, "Không có virus thì dù rét run,"], [688, 737, "bạn cũng không tự mọc ra bệnh cảm."], [755, 809, "Và bạn có thể bị cảm vào bất cứ mùa nào,"], [817, 839, "kể cả giữa hè."], [857, 909, "Nghe tới đây, Tí cởi phăng áo khoác."], [927, 952, "Khoan đã."], [969, 1056, "Năm 1968, người ta nhỏ virus vào mũi người tình nguyện."], [1073, 1114, "Rồi cho một số người chịu lạnh,"], [1124, 1163, "để xem ai bệnh nặng hơn."], [1182, 1243, "Kết quả: không thấy lạnh làm khác đi đáng kể."], [1262, 1284, "Tí thắng một không."], [1304, 1397, "Nhưng năm 2005, một nhóm ở xứ Wales thử kiểu khác."], [1415, 1495, "180 người, một nửa bị làm lạnh bàn chân."], [1513, 1530, "Vài ngày sau,"], [1538, 1595, "13 người nhóm lạnh chân nói mình bị cảm."], [1614, 1654, "Nhóm còn lại chỉ có năm người."], [1672, 1738, "Nhưng đó là người ta tự kể, không xét nghiệm virus."], [1757, 1815, "Có giả thuyết là virus đã nằm sẵn đó,"], [1821, 1853, "gặp lạnh thì mới phát ra."], [1869, 1911, "Giả thuyết này chưa được chứng minh."], [1928, 1966, "Còn trong phòng thí nghiệm thì sao?"], [1986, 2084, "Rhinovirus sinh sôi tốt ở khoảng 33 đến 35 độ."], [2104, 2166, "Đó là nhiệt độ trong mũi, mát hơn thân người."], [2183, 2245, "Trên tế bào đường thở của chuột, lúc mát,"], [2251, 2295, "lớp phòng thủ cũng phản ứng yếu hơn."], [2313, 2370, "Một nghiên cứu khác xem tế bào mũi người."], [2389, 2468, "Chúng nhả ra những túi nhỏ xíu, như lưới bẫy virus."], [2486, 2549, "Gặp lạnh, lưới ít đi và bắt kém hơn."], [2566, 2621, "Nhưng đây là thí nghiệm với tế bào và mẫu mô,"], [2630, 2668, "chưa phải người đi ngoài đường."], [2686, 2721, "Mùa lạnh còn thêm chuyện khác."], [2738, 2819, "Không khí khô lạnh có thể giúp virus tồn tại và lây dễ hơn."], [2838, 2902, "Trời lạnh, người ta đóng cửa, ngồi sát nhau,"], [2902, 2956, "một cái hắt hơi là đủ cho cả phòng."], [2974, 3015, "Vậy câu trả lời: đúng một nửa."], [3035, 3072, "Lạnh không tạo ra virus."], [3091, 3151, "Nhưng lạnh có thể khiến virus dễ làm ăn hơn."], [3169, 3215, "Nên mặc ấm không thừa, mà chưa đủ."], [3234, 3271, "Rửa tay bằng xà phòng cho kỹ."], [3290, 3342, "Đừng đưa tay chưa rửa lên mắt, mũi."], [3360, 3425, "Đừng dùng chung ly, chung khăn với người đang cảm."], [3442, 3509, "Hắt hơi thì che bằng khăn giấy, rồi bỏ đi."], [3527, 3595, "Còn nếu khó thở, đau ngực, sốt hơn 3 ngày,"], [3604, 3649, "hay 10 ngày chưa đỡ, hãy đi khám."], [3668, 3740, "Người có bệnh nền hoặc đề kháng yếu thì nên đi khám sớm."], [3757, 3811, "Tí nghe lời, mặc liền năm cái áo,"], [3815, 3842, "quấn thêm hai cái khăn."], [3859, 3933, "Rồi quay sang uống chung ly với thằng bạn đang hắt xì."], [3951, 3986, "Bạn hay bị cảm vào lúc nào?"]];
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
