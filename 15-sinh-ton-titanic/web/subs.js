// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[6, 64, "Bạn vừa tỉnh dậy trên tàu Titanic."], [78, 105, "Tàu đã đâm vào băng."], [120, 180, "Bạn còn đúng 2 tiếng 40 phút."], [196, 243, "Ngoài hành lang, người ta bảo nhau:"], [253, 291, "tàu này không thể chìm đâu."], [300, 312, "Chọn đi!"], [322, 346, "A, ngủ tiếp."], [357, 408, "B, mặc áo ấm, lên boong ngay."], [421, 436, "Bạn chọn A?"], [452, 515, "Lần mở mắt sau, nước đã ngập tới giường."], [525, 538, "Chọn B?"], [547, 559, "Tốt lắm."], [567, 640, "Trên boong, chiếc thuyền cứu sinh đầu tiên sắp hạ xuống."], [651, 690, "Thuyền chở được 65 người,"], [697, 741, "mà chưa tới 30 người chịu lên,"], [747, 810, "vì ai cũng tưởng ở lại tàu an toàn hơn."], [819, 839, "Giờ đến lượt bạn."], [849, 887, "A, bước lên thuyền."], [887, 927, "B, chạy về phòng lấy tiền."], [938, 1024, "Nhớ nhé, nước biển đêm nay lạnh dưới 0 độ."], [1040, 1059, "Bạn chọn gì?"], [1068, 1088, "Bình luận đi,"], [1092, 1156, "phần hai sẽ cho biết bạn có sống không!"]];
function subtitle(f) {
  const s = SUBS.find(([a, b]) => f >= a && f < b); if (!s) return;
  ctx.save();
  ctx.font = '900 66px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  // one line if it fits, otherwise the most balanced two-line split
  const words_ = s[2].split(' ');
  let lines = [s[2]];
  if (ctx.measureText(s[2]).width > 880) {
    let best = Infinity;
    for (let i = 1; i < words_.length; i++) {
      const two = [words_.slice(0, i).join(' '), words_.slice(i).join(' ')], wide = Math.max(...two.map(l => ctx.measureText(l).width));
      if (wide < best) { best = wide; lines = two; }
    }
  }
  const pop = .9 + .1 * back(prog(f, s[0], s[0] + 6));
  ctx.translate(W / 2, 1560); ctx.scale(pop, pop);
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * 88;
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
