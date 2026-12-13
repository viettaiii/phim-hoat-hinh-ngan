// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 40, "Hãy tưởng tượng một bàn tay"], [40, 80, "cao su đặt trước mặt bạn."], [97, 118, "Chỉ sau vài phút,"], [128, 182, "bạn bắt đầu cảm thấy nó là tay của mình."], [202, 242, "Đây là một thí nghiệm khoa học có thật,"], [253, 301, "gọi là ảo giác bàn tay cao su."], [320, 401, "Năm 1998, hai nhà nghiên cứu Botvinick"], [401, 436, "và Cohen công bố nó."], [455, 487, "Cách làm rất đơn giản."], [507, 554, "Bạn đặt tay thật sau một tấm chắn,"], [554, 584, "nên không nhìn thấy nó."], [601, 651, "Trước mặt bạn là một bàn tay cao su."], [669, 718, "Một người khác cầm hai chiếc cọ nhỏ."], [737, 780, "Một cọ vuốt bàn tay thật của bạn,"], [785, 810, "mà bạn không thấy."], [827, 903, "Cọ kia vuốt bàn tay cao su, mà bạn nhìn thấy."], [921, 960, "Hai cọ vuốt cùng lúc, cùng nhịp."], [980, 1006, "Bạn thấy nó bị chạm,"], [1015, 1062, "và đồng thời cảm thấy mình bị chạm."], [1080, 1145, "Sau một lúc, nhiều người cảm thấy bàn tay cao"], [1145, 1186, "su như một phần cơ thể mình."], [1204, 1246, "Có thí nghiệm còn kiểm tra phản"], [1246, 1294, "ứng khi bàn tay giả bị đe dọa."], [1312, 1334, "Nhiều người giật mình,"], [1334, 1378, "như thể chính tay mình bị đe dọa."], [1397, 1431, "Vậy chuyện gì đang xảy ra?"], [1447, 1519, "Não của bạn luôn phải đoán: đâu là cơ thể mình?"], [1538, 1564, "Mắt thấy tay bị chạm."], [1575, 1601, "Da cảm thấy cái chạm."], [1613, 1634, "Hai thứ khớp nhau."], [1653, 1715, "Thế là não kết luận: bàn tay đó là của mình."], [1733, 1768, "Nếu hai cọ vuốt lệch nhịp"], [1768, 1803, "thì hiệu ứng yếu đi nhiều."], [1821, 1866, "Vì thị giác và xúc giác không khớp,"], [1874, 1922, "não không còn đủ lý do để tin."], [1939, 1980, "Cảm giác đây là tay tôi"], [1980, 2021, "do não dựng lên liên tục."], [2039, 2093, "Các nhà khoa học còn tìm hiểu xem điều"], [2093, 2146, "này có giúp người dùng chi giả hay không."], [2165, 2205, "Nhưng đây vẫn là hướng nghiên cứu,"], [2211, 2245, "chưa chắc chắn cho mọi người."], [2263, 2293, "Giờ đến lượt bạn thử."], [2313, 2373, "Bạn cần một người giúp, hai bút lông mềm,"], [2379, 2429, "một tấm bìa và một bàn tay đồ chơi."], [2447, 2521, "Đặt tay thật sau tấm bìa, tay giả ngay trước mặt."], [2540, 2586, "Nhờ người kia vuốt cả hai tay cùng nhịp,"], [2598, 2616, "khoảng 1-2 phút."], [2635, 2692, "Trong 5 giây, hãy tưởng tượng một bàn"], [2692, 2728, "tay giả đang bị vuốt nhẹ."], [2746, 2776, "Mình im lặng 5 giây."], [2787, 2798, "Bắt đầu."], [2965, 2980, "Xong rồi."], [2999, 3062, "Cơ thể mình, có lẽ không cố định như ta nghĩ."], [3081, 3129, "Não luôn dựng lên cảm giác mình là ai,"], [3136, 3150, "từng giây một."], [3168, 3233, "Và đôi khi, chỉ cần một bàn tay cao su."], [3250, 3277, "Là đủ để nó nhầm."]];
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
