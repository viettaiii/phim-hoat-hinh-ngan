// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 36, "Vì sao việc làm dở cứ"], [36, 77, "chui vào đầu bạn lúc nửa đêm?"], [95, 149, "Tí đang nằm ngủ thì bỗng mở mắt trừng trừng."], [168, 200, "Bài báo cáo còn dở một"], [200, 233, "nửa vừa hiện ra trong đầu."], [249, 285, "Chậu quần áo ngâm từ sáng"], [285, 322, "cũng xếp hàng hiện ra theo."], [340, 376, "Còn bữa cơm ăn xong ngon"], [376, 413, "lành thì chẳng thấy quay lại."], [431, 491, "Hình như bộ não chỉ thích giữ những thứ chưa xong."], [510, 534, "Gần 100 năm trước,"], [546, 597, "một nhà tâm lý học đã thử điều này."], [617, 647, "Bà tên là Zeigarnik,"], [657, 709, "và bà công bố thí nghiệm năm 1927."], [728, 771, "Người tham gia làm nhiều việc nhỏ,"], [781, 820, "có việc bị cắt ngang giữa chừng."], [836, 906, "Sau đó, họ được hỏi xem còn nhớ những việc nào."], [923, 966, "Bà báo cáo rằng việc dở dang"], [966, 1009, "được nhớ nhiều hơn việc đã xong."], [1033, 1097, "Từ đó, người ta gọi nó là hiệu ứng Zeigarnik."], [1116, 1146, "Tí nghe đến đây thì gật"], [1146, 1176, "gù ra vẻ hiểu biết lắm."], [1196, 1227, "Tí tuyên bố muốn thuộc bài"], [1227, 1263, "thì cứ học dở rồi bỏ đó."], [1283, 1312, "Na khoanh tay hỏi lại,"], [1322, 1369, "thế cậu đã thuộc được bài nào chưa?"], [1387, 1466, "Khoan đã, vì câu chuyện không dừng ở năm 1927."], [1483, 1521, "Nhiều người làm lại thí nghiệm nhưng"], [1521, 1559, "không ra được kết quả như cũ."], [1578, 1669, "Năm 2025, có một bài tổng hợp các nghiên cứu cũ."], [1687, 1730, "Kết quả là việc dở dang và"], [1730, 1780, "việc đã xong được nhớ gần ngang nhau."], [1799, 1830, "Nghĩa là mẹo học dở rồi"], [1830, 1867, "bỏ đó không đáng tin chút nào."], [1885, 1917, "Tí lặng lẽ cất tờ kế"], [1917, 1955, "hoạch ôn thi vừa mới viết xong."], [1972, 2013, "Nhưng bài tổng hợp đó cũng tìm"], [2013, 2054, "thấy một điều khá chắc chắn hơn."], [2073, 2094, "Khi bị cắt ngang,"], [2100, 2148, "người ta thường muốn quay lại làm cho xong."], [2168, 2195, "Khoảng 2/3 trường hợp,"], [2206, 2254, "người tham gia tự quay lại việc dở."], [2271, 2307, "Vậy thứ cứ kéo áo bạn có"], [2307, 2342, "thể là cảm giác muốn làm nốt."], [2361, 2406, "Thế muốn đầu óc yên thì phải"], [2406, 2451, "làm xong hết ngay trong đêm sao?"], [2469, 2536, "Na bảo không cần, và đưa cho Tí một cây bút."], [2554, 2635, "Năm 2011, có hai nhà nghiên cứu thử một cách khác."], [2654, 2688, "Họ để người tham gia nghĩ"], [2688, 2727, "về những việc còn chưa hoàn thành."], [2746, 2782, "Những người này hay bị việc"], [2782, 2824, "đó chen ngang khi đang đọc sách."], [2843, 2901, "Sau đó, một nhóm được viết ra kế"], [2901, 2934, "hoạch cụ thể cho việc dở."], [2951, 2975, "Việc vẫn chưa làm,"], [2984, 3031, "nhưng sự chen ngang trong đầu đã biến mất."], [3048, 3084, "Ai thật lòng làm theo kế"], [3084, 3126, "hoạch thì càng ít bị chen ngang."], [3145, 3179, "Cụ thể nghĩa là làm gì,"], [3189, 3230, "làm lúc nào và bắt đầu từ đâu."], [3247, 3282, "Đừng viết chung chung là mai"], [3282, 3317, "phải cố gắng làm báo cáo."], [3333, 3395, "Hãy viết là 8 giờ sáng mai, mở máy,"], [3395, 3421, "viết phần mở đầu."], [3439, 3471, "Bộ não giống như nhận được"], [3471, 3502, "một tờ giấy hẹn đàng hoàng."], [3521, 3543, "Nó tạm thôi nhắc,"], [3551, 3603, "vì biết việc này đã có chỗ của nó."], [3623, 3658, "Đây không phải thuốc chữa mọi"], [3658, 3698, "nỗi lo hay mọi đêm mất ngủ."], [3717, 3768, "Nhưng với mấy việc vặt đang lởn vởn,"], [3775, 3801, "bạn có thể thử ngay."], [3819, 3835, "Tí bật đèn,"], [3842, 3901, "hí hoáy viết giờ giặt đồ và giờ làm báo cáo."], [3920, 3990, "Viết xong, Tí nằm xuống, thở ra một hơi thật dài."], [4009, 4027, "5 phút sau,"], [4033, 4082, "Tí ngủ ngon đến mức ngáy vang cả phòng."], [4099, 4170, "Sáng hôm sau, tờ kế hoạch vẫn nằm yên trên bàn."], [4189, 4245, "Chậu quần áo cũng vẫn nằm yên trong nhà tắm."], [4265, 4327, "Hóa ra bộ não đã tin Tí, còn Na thì không."]];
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
