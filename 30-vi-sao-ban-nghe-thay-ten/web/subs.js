// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 65, "Bạn đang ở một bữa tiệc rất ồn."], [95, 120, "Nhạc thật to."], [140, 169, "Ai cũng nói cùng lúc."], [218, 288, "Bỗng ở góc phòng, có người gọi tên bạn."], [322, 350, "Bạn quay lại ngay."], [364, 404, "Dù chẳng ai gọi to."], [455, 491, "Chuyện gì vừa xảy ra vậy?"], [547, 588, "Mình thử một việc nhỏ nhé."], [612, 683, "Bạn cứ tưởng tượng mình đang ở bữa tiệc đó."], [712, 746, "Mình im lặng 5 giây,"], [768, 853, "bạn nghe thử xem quanh mình có những âm thanh gì."], [890, 902, "Bắt đầu."], [1055, 1071, "Xong rồi."], [1083, 1114, "Bạn vừa nghe thấy gì?"], [1152, 1258, "Tiếng quạt, tiếng xe, hay tiếng ai đó nói chuyện?"], [1294, 1367, "Những âm thanh ấy vẫn ở đó từ nãy giờ."], [1385, 1445, "Chỉ là bạn chưa để ý tới chúng."], [1502, 1655, "Năm 1953, nhà khoa học Colin Cherry nghiên cứu chuyện này."], [1698, 1742, "Giữa bao nhiêu giọng nói cùng lúc,"], [1759, 1815, "sao ta vẫn nghe rõ một giọng?"], [1850, 1932, "Câu trả lời là: não bạn biết lọc."], [1972, 2066, "Hiện tượng này gọi là hiệu ứng tiệc cocktail."], [2099, 2141, "Não không thể xử lý hết,"], [2160, 2218, "nên nó chọn một âm thanh để chú ý,"], [2233, 2287, "và làm mờ những âm thanh còn lại."], [2339, 2446, "Nhưng có một ngoại lệ thú vị: tên của chính mình."], [2489, 2636, "Năm 1959, nhà nghiên cứu Moray làm một thí nghiệm."], [2665, 2760, "Người tham gia đeo tai nghe, chỉ chú ý một tai."], [2786, 2852, "Ông chèn tên họ vào tai còn lại."], [2893, 2968, "Khoảng 1/3 người đã nghe ra tên mình."], [3002, 3048, "Con số này chỉ là ước chừng."], [3063, 3108, "Cách đo còn tranh cãi."], [3147, 3177, "Vì sao lại như vậy?"], [3218, 3305, "Giả thuyết thứ nhất: tên mình quá quen thuộc."], [3330, 3385, "Bạn nghe nó hàng nghìn lần từ bé."], [3428, 3514, "Giả thuyết thứ hai: tên mình quan trọng."], [3540, 3571, "Ai gọi tên bạn,"], [3583, 3639, "thường là cần điều gì đó từ bạn."], [3681, 3772, "Đó chỉ là giả thuyết, chưa phải kết luận chắc chắn."], [3806, 3902, "Ngược lại, có lúc bạn nghe mà như không nghe."], [3933, 3977, "Khi quá mải mê một việc,"], [3994, 4057, "bộ lọc của não làm việc rất mạnh."], [4088, 4149, "Có lúc nó để lọt thứ không cần."], [4170, 4238, "Có lúc nó chặn mất thứ cần nghe."], [4276, 4380, "Lần sau bạn tự nhiên quay đầu vì nghe ai gọi tên,"], [4397, 4500, "hãy nhớ: đó là bộ lọc của não đang làm việc."], [4539, 4632, "Và bây giờ... Này, mình vừa gọi bạn đấy."], [4649, 4682, "Bạn có quay lại không?"]];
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
