// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 32, "Mình ngáp một cái nhé."], [42, 61, "Hà."], [100, 133, "Bạn vừa ngáp theo chưa?"], [167, 233, "Hoặc ít nhất là thấy hơi buồn ngáp?"], [268, 326, "Nếu có, bạn không đơn độc."], [358, 414, "Chuyện này xảy ra với rất nhiều người."], [453, 478, "Thử một chút nhé."], [510, 620, "Hãy nghĩ về một cái ngáp thật to, miệng há rộng,"], [635, 659, "mắt nhắm lại."], [695, 733, "Mình im lặng 5 giây."], [765, 801, "Bạn cứ nghĩ về nó."], [1008, 1025, "Xong rồi."], [1058, 1114, "Cổ họng bạn có hơi nhộn nhạo không?"], [1157, 1199, "Cái ngáp lây này làm các"], [1200, 1249, "nhà khoa học tò mò từ lâu."], [1285, 1383, "Điều thú vị là ngáp lây không phải chỉ có ở người."], [1416, 1495, "Chó và tinh tinh cũng được ghi nhận là có."], [1530, 1614, "Nhiều nghiên cứu còn thấy trẻ nhỏ thường chưa bị lây."], [1643, 1709, "Khả năng này hay xuất hiện khi lớn hơn."], [1752, 1782, "Vậy vì sao?"], [1816, 1853, "Hiện có vài giả thuyết,"], [1873, 1924, "và chưa giả thuyết nào được chốt."], [1968, 1991, "Giả thuyết thứ nhất:"], [2017, 2085, "ngáp lây liên quan đến sự đồng cảm."], [2121, 2176, "Một số nghiên cứu thấy ta dễ"], [2177, 2252, "bị lây hơn khi nhìn người thân quen,"], [2258, 2291, "so với người lạ."], [2331, 2375, "Nhưng các nghiên cứu khác lại"], [2376, 2423, "cho kết quả không thống nhất."], [2480, 2509, "Giả thuyết thứ hai:"], [2539, 2638, "ngáp là cách giúp cơ thể hoặc não tỉnh táo hơn."], [2676, 2763, "Khi một người ngáp, những người xung quanh ngáp theo,"], [2781, 2835, "như một tín hiệu chung của cả nhóm."], [2875, 2921, "Giả thuyết này nghe hợp lý,"], [2940, 2999, "nhưng cũng chưa được chứng minh chắc chắn."], [3038, 3056, "Ngoài ra,"], [3070, 3145, "cũng có người gần như không bao giờ bị lây,"], [3167, 3209, "và các nhà khoa học chưa"], [3210, 3260, "giải thích hết được vì sao."], [3315, 3389, "Còn một điều khác khiến ngáp thêm bí ẩn."], [3420, 3486, "Ngáp không chỉ xảy ra khi buồn ngủ."], [3514, 3560, "Người ta còn ngáp khi chán,"], [3580, 3642, "và có khi cả khi đang căng thẳng,"], [3655, 3691, "như trước một cuộc thi."], [3725, 3770, "Thậm chí thai nhi cũng đã"], [3771, 3862, "được thấy ngáp trong bụng mẹ, qua hình siêu âm."], [3902, 3985, "Cái ngáp tự nhiên đó thì không phải do lây."], [4015, 4091, "Vậy nên có thể ngáp có nhiều nguyên nhân,"], [4110, 4198, "và ngáp lây chỉ là một phần của câu chuyện."], [4242, 4330, "Nên nếu ai hỏi: vì sao ngáp lại lây?"], [4359, 4408, "Câu trả lời trung thực nhất là:"], [4428, 4470, "khoa học vẫn đang tìm."], [4514, 4608, "Còn bây giờ, nếu bạn đang ngáp thì đừng ngại."], [4636, 4696, "Chắc là bạn vừa bị một cái ngáp lây,"], [4719, 4770, "hoặc là bạn buồn ngủ thật."]];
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
