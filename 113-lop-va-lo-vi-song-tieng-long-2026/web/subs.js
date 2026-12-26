// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 41, "Cái lốp ngoài chuyện chạy xe,"], [52, 82, "còn làm gì trong chuyện tình?"], [99, 154, "Theo bảng Google Year in Search của Việt Nam,"], [164, 232, "công bố ngày 10/12 năm 2026,"], [243, 317, "từ đứng đầu hạng mục Từ vựng Gen Z là: lốp."], [336, 393, "Thông tin này theo báo Soha và báo 2sao."], [411, 462, "Để hiểu, bạn hình dung một chiếc xe."], [480, 548, "Bốn lốp chạy đường, mỗi lốp một việc, ai cũng thấy."], [566, 639, "Còn một lốp nằm trong cốp, im lặng, sạch sẽ,"], [639, 655, "bơm đủ hơi."], [673, 705, "Đó là lốp dự phòng."], [724, 784, "Trong tiếng lóng, lốp là người luôn quan tâm,"], [792, 851, "luôn lắng nghe, nhưng không được công nhận"], [851, 876, "là người yêu chính thức."], [895, 942, "Còn có cả biến thể: lốp trưởng."], [962, 1029, "Nghe như một chức vụ, nhưng không ai trả lương."], [1045, 1121, "Xe chạy mấy tháng, lốp dự phòng nằm cốp mấy tháng."], [1138, 1191, "Chủ xe chỉ nhớ đến nó khi có chuyện."], [1212, 1247, "Nhưng trong danh sách đó còn"], [1247, 1321, "một từ nữa cũng vui không kém: lò vi sóng."], [1339, 1399, "Theo báo Soha, đó là một cặp đôi liên"], [1399, 1430, "tục chia tay rồi quay lại."], [1449, 1494, "Như đem một món đã nguội đi hâm lại."], [1510, 1567, "Hâm một lần, gọi là ấm lại tình cảm."], [1586, 1603, "Hâm năm lần,"], [1611, 1661, "món đó chắc không còn là món ban đầu nữa."], [1679, 1737, "Mà lò vi sóng thì có điểm này: hâm nhanh,"], [1747, 1778, "nóng ngoài, nguội trong."], [1794, 1824, "Món ăn thì vẫn ăn được."], [1833, 1862, "Còn chuyện tình thì tùy."], [1880, 1916, "Giờ nói điều mình thấy hay nhất."], [1934, 1967, "Lúc xe thủng lốp giữa đường,"], [1976, 2031, "bạn sẽ không nhớ bốn lốp đang chạy tốt."], [2050, 2082, "Bạn nhớ cái lốp trong cốp."], [2101, 2147, "Người ở vị trí lốp dự phòng thường"], [2147, 2199, "là người giữ cho chuyến đi không dừng lại."], [2216, 2273, "Chỉ có điều, lốp dự phòng không được"], [2273, 2310, "sinh ra để nằm cốp mãi."], [2329, 2377, "Nó cũng xứng đáng được lăn trên đường,"], [2386, 2434, "ở một chiếc xe thật sự cần nó."], [2451, 2506, "Còn lò vi sóng thì cũng nên hỏi một câu:"], [2515, 2541, "hâm lại để làm gì?"], [2561, 2628, "Nếu đã nguội, có khi nấu món mới còn ngon hơn."], [2646, 2700, "Từ lóng thì sẽ cũ dần theo năm tháng."], [2719, 2759, "Nhưng cảm giác được quan tâm thật lòng,"], [2771, 2836, "hay bị hâm đi hâm lại, thì không bao giờ cũ."], [2854, 2888, "Trong chiếc xe tình cảm của bạn,"], [2893, 2972, "bạn đang ở chỗ nào: bánh chính, lốp dự phòng,"], [2985, 3023, "hay đang nằm trong lò vi sóng?"]];
const KARAOKE = true; // video.json "karaoke": true colours the word being read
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
