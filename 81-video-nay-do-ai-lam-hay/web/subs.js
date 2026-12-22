// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 63, "Bạn vừa gửi một đoạn video vào nhóm gia đình."], [81, 138, "Mười phút sau, em bạn nhắn lại một câu:"], [149, 182, "cái này do máy làm đó."], [199, 223, "Cả nhà đã kịp tin,"], [230, 277, "mẹ bạn còn gửi tiếp cho hàng xóm."], [296, 325, "Quay lại lúc nãy nhé."], [345, 400, "Bạn đang nằm lướt điện thoại sau bữa cơm."], [417, 452, "Một đoạn video hiện ra:"], [459, 511, "cụ già bán rau được tặng cả xấp tiền,"], [521, 540, "rồi ôm mặt khóc."], [558, 606, "Ánh sáng đẹp, giọng nói run run,"], [606, 639, "nước mắt lăn trên má."], [658, 674, "Bạn thấy thương,"], [683, 741, "và ngón tay bấm chia sẻ trước khi kịp nghĩ."], [759, 779, "Bạn đâu có ngốc."], [790, 831, "Bạn chỉ làm điều ai cũng làm:"], [838, 865, "thấy tận mắt thì tin."], [885, 974, "Năm 2021, các nhà nghiên cứu cho 210"], [974, 1021, "người xem video thật và video ghép mặt."], [1039, 1115, "Kết quả, họ đoán đúng chỉ khoảng 58%."], [1134, 1182, "Đoán bừa đã được 50% rồi."], [1199, 1264, "Đáng chú ý hơn, họ nghĩ mình giỏi hơn thực tế."], [1282, 1304, "Và khi đoán sai,"], [1312, 1351, "họ hay tưởng đồ giả là đồ thật,"], [1360, 1388, "nhiều hơn chiều ngược lại."], [1407, 1450, "Được nhắc trước hay được thưởng tiền,"], [1460, 1494, "họ cũng không đoán giỏi hơn."], [1511, 1551, "Đó là video của mấy năm trước."], [1567, 1616, "Công cụ bây giờ còn làm khéo hơn nhiều."], [1635, 1693, "Bạn có thể từng nghe mẹo: đếm ngón tay,"], [1699, 1738, "nhìn mắt chớp, soi vành tai."], [1756, 1793, "Mẹo đó đôi khi vẫn giúp,"], [1798, 1835, "nhưng đừng trông cậy vào nó."], [1855, 1883, "Lỗi hôm nay còn thấy,"], [1893, 1935, "bản mới ngày mai có thể đã sửa."], [1952, 2002, "Không thấy lỗi không có nghĩa là video thật."], [2019, 2088, "Vậy thay vì soi từng điểm ảnh, bạn soi nguồn gốc."], [2107, 2145, "Việc thứ nhất: tìm nhãn."], [2163, 2238, "Ở Việt Nam, từ tháng ba năm 2026,"], [2251, 2311, "luật yêu cầu gắn nhãn cho nội dung dùng"], [2311, 2378, "máy giả người thật hay dựng lại sự kiện thật."], [2395, 2435, "Nhưng không phải ai cũng làm đúng,"], [2444, 2488, "nên không có nhãn chưa chắc là thật."], [2505, 2556, "Việc thứ hai: hỏi ai đăng đầu tiên."], [2573, 2637, "Tài khoản mới lập, toàn chuyện lạ, không ghi ngày,"], [2649, 2699, "không ghi nơi chốn, thì hãy khoan tin."], [2717, 2776, "Việc thứ ba: tìm xem có nơi đáng tin"], [2776, 2810, "nào đưa cùng chuyện đó không."], [2829, 2882, "Một chuyện lớn mà chỉ có đúng một đoạn video,"], [2891, 2915, "đó là dấu hỏi."], [2932, 3011, "Việc thứ tư: nếu video xin tiền, giục chuyển gấp,"], [3011, 3029, "bạn dừng lại."], [3049, 3083, "Gọi cho người trong đó bằng"], [3083, 3118, "số bạn đã lưu từ trước,"], [3125, 3161, "đừng bấm số trong tin nhắn."], [3179, 3241, "Và việc cuối cùng, dễ nhất mà khó nhất:"], [3241, 3271, "chưa chắc thì chưa gửi."], [3289, 3346, "À, còn một chuyện mình phải nói thật."], [3364, 3399, "Giọng bạn đang nghe từ đầu"], [3399, 3440, "đến giờ cũng do máy tạo ra."], [3460, 3504, "Nãy giờ bạn có nhận ra không?"], [3523, 3590, "Giờ thì mở lại nhóm gia đình, và nhắn một câu:"], [3599, 3648, "cái video lúc nãy, con gửi nhầm."]];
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
