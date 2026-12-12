// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 55, "Mình sẽ cho bạn xem vài từ."], [83, 184, "Nhiệm vụ rất đơn giản: đọc to màu của chữ,"], [196, 223, "không phải đọc chữ."], [271, 291, "Lượt đầu."], [328, 352, "Sẵn sàng chưa?"], [398, 410, "Bắt đầu."], [451, 460, "Một."], [482, 495, "Hai."], [524, 534, "Ba."], [564, 576, "Bốn."], [603, 612, "Năm."], [747, 765, "Dễ chứ?"], [792, 870, "Chữ đỏ màu đỏ, chữ xanh màu xanh."], [894, 941, "Lượt này ai cũng làm được."], [996, 1019, "Giờ lượt hai."], [1044, 1158, "Luật vẫn vậy: đọc màu của chữ, không đọc chữ."], [1190, 1265, "Nhưng lần này, chữ sẽ nói một đằng,"], [1274, 1313, "màu nói một nẻo."], [1357, 1366, "Một."], [1390, 1403, "Hai."], [1428, 1438, "Ba."], [1468, 1479, "Bốn."], [1508, 1515, "Năm."], [1651, 1709, "Có thấy não mình bị cuốn vào không?"], [1740, 1830, "Chữ \"xanh\" màu đỏ, miệng bạn muốn đọc chữ,"], [1842, 1884, "nhưng bạn phải nói màu."], [1919, 1980, "Hiện tượng này gọi là hiệu ứng Stroop,"], [2004, 2081, "đặt theo nhà tâm lý học John Ridley Stroop,"], [2102, 2186, "người công bố nó từ năm 1935."], [2226, 2261, "Vì sao ta bị rối?"], [2299, 2394, "Vì đọc chữ là một việc não làm gần như tự động."], [2423, 2537, "Bạn nhìn thấy chữ, bạn hiểu chữ, không cần cố gắng."], [2568, 2642, "Còn gọi tên màu thì cần chú ý."], [2676, 2722, "Khi hai việc cùng chạy và"], [2723, 2777, "cho ra hai đáp án khác nhau,"], [2803, 2864, "não phải tốn thêm thời gian để chọn."], [2886, 2975, "Vì thế bạn chậm đi, hoặc nói nhầm."], [3025, 3092, "Thử lượt ba, khó hơn một chút."], [3116, 3202, "Lần này mình đổi cả thứ tự, và tăng tốc."], [3247, 3255, "Một."], [3276, 3288, "Hai."], [3314, 3325, "Ba."], [3352, 3364, "Bốn."], [3390, 3400, "Năm."], [3430, 3445, "Sáu."], [3578, 3644, "Nhanh quá thì càng dễ vấp, đúng không?"], [3672, 3777, "Đừng buồn, chuyện này xảy ra với hầu hết mọi người."], [3820, 3858, "Có một chi tiết thú vị."], [3883, 3927, "Đứa trẻ chưa biết đọc làm"], [3928, 3975, "bài này lại không bị rối."], [4013, 4113, "Vì với bé, chữ chỉ là những nét vẽ."], [4145, 4247, "Chưa có việc đọc nào tự chạy để gây cản trở cả."], [4285, 4347, "Nghĩa là khả năng đọc của bạn đã"], [4348, 4418, "quen đến mức không thể tắt đi được."], [4446, 4505, "Bạn muốn không đọc cũng không được."]];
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
