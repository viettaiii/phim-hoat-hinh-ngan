// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 67, "Cuối năm, bạn có thấy mình hay ngồi nhìn lại không?"], [85, 115, "Năm nay mình làm được gì?"], [125, 160, "Mình đã đi qua những chuyện gì?"], [178, 204, "Bạn không một mình đâu."], [210, 247, "Rất nhiều người làm đúng như vậy."], [264, 307, "Báo cáo cuối năm, tiệc tất niên,"], [321, 365, "hay vài dòng ghi chú cho riêng mình."], [382, 433, "Vậy vì sao ta thích tổng kết năm?"], [451, 509, "Theo một bài viết trên trang Vietcetera,"], [513, 556, "câu trả lời nằm một phần ở tâm lý."], [574, 635, "Thứ nhất, não bộ thích nhìn thấy thành tựu."], [652, 707, "Bài viết so sánh với danh sách việc cần làm."], [725, 786, "Gạch đi từng việc đã xong thì thấy sảng khoái,"], [797, 863, "vì danh sách đó đánh vào cơ chế thưởng của não."], [882, 931, "Nhìn lại thành tựu của cả năm cũng vậy."], [949, 993, "Những ký ức vui khi xưa ùa về,"], [1003, 1032, "cộng với niềm vui hiện tại,"], [1044, 1084, "nên cảm giác hãnh diện được nhân đôi."], [1103, 1137, "Bài viết còn nhắc đến chuyện"], [1137, 1170, "chia sẻ lên mạng xã hội."], [1187, 1224, "Phản hồi tích cực từ bạn bè"], [1224, 1267, "cũng có thể làm ta thấy vui hơn."], [1287, 1343, "Thứ hai, nhìn lại giúp ta hiểu mình hơn."], [1362, 1414, "Mỗi ngày chỉ là những con số nhỏ nhặt."], [1433, 1463, "Nhưng đặt cạnh nhau cả năm,"], [1474, 1522, "bạn mới thấy mình đã thay đổi thế nào."], [1542, 1574, "Bài viết lấy ví dụ các"], [1574, 1649, "ứng dụng tổng kết số bước chân, thói quen nghe nhạc,"], [1657, 1690, "hay lượng calo trong năm."], [1713, 1749, "Những con số đó là cơ sở"], [1749, 1791, "để ta hiểu thói quen của chính mình."], [1808, 1862, "Thứ ba, và có lẽ thú vị nhất,"], [1862, 1891, "là khoảng cách tâm lý."], [1909, 1951, "Đứng ở hiện tại nhìn về quá khứ,"], [1951, 1982, "bạn như đang là người ngoài."], [2001, 2014, "Nhờ đó,"], [2019, 2075, "bạn nhìn chuyện cũ bình tĩnh và toàn diện hơn."], [2093, 2127, "Có chuyện năm đó bạn thấy"], [2127, 2162, "mình xui xẻo hay kém cỏi."], [2180, 2243, "Nhưng bây giờ nhìn lại, có khi đó lại là cơ"], [2243, 2281, "hội để học một kỹ năng mới."], [2298, 2337, "Bài viết gọi cách kể này là"], [2337, 2382, "kể một câu chuyện vượt qua nghịch cảnh."], [2399, 2430, "Thay vì chỉ nhớ điều tệ,"], [2440, 2482, "bạn nhớ cách mình đã đi qua nó,"], [2490, 2513, "và bài học nhận được."], [2533, 2598, "Cuối cùng, năm cũ là nguồn tư liệu cho năm mới."], [2615, 2654, "Khi biết mình đã làm được gì,"], [2665, 2712, "bạn đặt kế hoạch sát thực tế hơn."], [2728, 2776, "Nhưng có một lưu ý rất đáng nghe."], [2798, 2863, "Bài viết nói, bạn không nhất thiết phải đặt mục"], [2863, 2914, "tiêu năm mới chỉ vì ai cũng đặt."], [2933, 2988, "Nếu bạn cần thêm thời gian để sẵn sàng,"], [3001, 3036, "cứ dời sang lúc khác trong năm."], [3054, 3087, "Còn nếu năm nay bạn chẳng"], [3087, 3126, "làm được gì nổi bật thì sao?"], [3145, 3162, "Không sao cả."], [3181, 3240, "Tổng kết không phải để chấm điểm bản thân."], [3259, 3286, "Mà để dừng lại một lúc,"], [3295, 3343, "nhìn năm cũ bằng ánh mắt của người ngoài,"], [3351, 3389, "rồi bước tiếp nhẹ nhàng hơn."], [3407, 3469, "Năm nay, điều gì bạn muốn cảm ơn bản thân nhất?"]];
const KARAOKE = false; // video.json "karaoke": true colours the word being read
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
  // estimated from letter counts inside the phrase, not from the audio itself
  const lens = words_.map(w => w.length + 1), sum = lens.reduce((a, b) => a + b, 0);
  let now = 0, acc = 0; const at_ = (f - s[0]) / Math.max(1, s[1] - s[0]) * sum;
  while (now < words_.length - 1 && acc + lens[now] <= at_) acc += lens[now++];
  let n = 0;
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * (LAND ? 80 : 88);
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff';
    if (!KARAOKE) { ctx.fillText(l, 0, y); return; }
    let x = -ctx.measureText(l).width / 2; ctx.textAlign = 'left';
    for (const w of l.split(' ')) { ctx.fillStyle = n++ === now ? '#ffe45e' : '#ffffff'; ctx.fillText(w, x, y); x += ctx.measureText(w + ' ').width; }
    ctx.textAlign = 'center';
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
