// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 100, "Hồi nhỏ, một mùa hè dài như vô tận."], [136, 211, "Giờ thì một năm trôi vèo cái là hết."], [268, 331, "Có phải thời gian thật sự chạy nhanh hơn không?"], [369, 430, "Đồng hồ thì vẫn chạy y như cũ."], [461, 538, "Vậy là cảm giác của ta đang thay đổi."], [582, 605, "Thử một việc nhé."], [635, 721, "Bạn nhắm mắt lại, và đếm thầm 15 giây."], [753, 790, "Mình sẽ báo khi đủ."], [827, 838, "Bắt đầu."], [1329, 1356, "Đủ 15 giây rồi."], [1396, 1449, "Bạn đếm nhanh hay chậm hơn mình?"], [1510, 1555, "Chuyện cảm nhận thời gian không"], [1556, 1594, "hề chính xác như đồng hồ."], [1633, 1696, "Các nhà khoa học đưa ra vài giả thuyết"], [1697, 1776, "cho cảm giác thời gian trôi nhanh khi lớn lên."], [1819, 1875, "Cần nhớ đây là giả thuyết,"], [1893, 1937, "chưa phải điều đã chắc chắn."], [1991, 2046, "Giả thuyết thứ nhất là tỷ lệ."], [2082, 2118, "Với đứa trẻ mười tuổi,"], [2137, 2215, "một năm là 1/10 cuộc đời đã sống."], [2247, 2365, "Với người năm mươi tuổi, một năm chỉ là 1/50."], [2405, 2467, "Một khoảng ngắn hơn so với toàn bộ,"], [2480, 2521, "thì cảm thấy ngắn hơn."], [2585, 2639, "Giả thuyết thứ hai là ký ức."], [2681, 2776, "Hồi nhỏ, hầu như ngày nào cũng có điều lần đầu:"], [2805, 2887, "lần đầu đi xe đạp, lần đầu đến trường,"], [2908, 2952, "lần đầu ăn món lạ."], [2990, 3053, "Những điều mới lạ để lại nhiều ký ức."], [3086, 3178, "Khi nhìn lại, ta thấy quãng thời gian đó dài."], [3216, 3295, "Khi lớn lên, ngày này giống ngày kia."], [3320, 3396, "Đi làm, về nhà, lặp lại."], [3439, 3508, "Ít ký ức mới thì khi nhìn lại,"], [3523, 3591, "cả năm như chỉ còn vài khoảnh khắc."], [3653, 3721, "Giả thuyết thứ ba là sự chú ý."], [3758, 3838, "Khi bận rộn, ta ít để ý thời gian,"], [3852, 3885, "nên nó trôi vèo."], [3921, 3989, "Khi chờ đợi, ta nhìn đồng hồ,"], [4004, 4066, "thì một phút dài như mười phút."], [4121, 4221, "Một số nhà nghiên cứu còn cho rằng, khi già đi,"], [4239, 4298, "cơ thể xử lý thông tin chậm dần,"], [4315, 4374, "nên cảm giác thời gian cũng đổi."], [4403, 4471, "Nhưng chuyện này thì còn nhiều tranh cãi."], [4506, 4553, "Vậy có làm gì được không?"], [4604, 4651, "Nếu giả thuyết về ký ức đúng,"], [4669, 4716, "thì thử làm điều mới mẻ."], [4746, 4830, "Đi một con đường khác, học một món lạ,"], [4852, 4899, "đến một nơi chưa từng đến."], [4935, 4987, "Biết đâu cuối năm nhìn lại,"], [5005, 5071, "bạn sẽ thấy năm đó dài hơn một chút."], [5127, 5160, "Mình không dám hứa chắc."], [5183, 5235, "Nhưng thử cũng chẳng mất gì."]];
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
