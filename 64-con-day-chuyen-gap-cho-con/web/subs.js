// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 69, "Na đang gọi video cho Tí, khóc nức nở."], [88, 134, "Tí ơi, chuyển tiền gấp cho tớ!"], [153, 200, "Đúng khuôn mặt đó, đúng giọng nói đó."], [219, 252, "Chỉ có một điều hơi lạ."], [271, 327, "Na đang ngồi ngay cạnh Tí, nhai bánh tráng."], [346, 397, "Tí nhìn màn hình, rồi nhìn sang bên."], [415, 467, "Sao cậu có tận hai người?"], [484, 550, "Na ghé vào xem, miếng bánh rơi khỏi tay."], [569, 604, "Người trong máy không phải Na."], [623, 694, "Đó là khuôn mặt và giọng nói do máy giả ra."], [712, 761, "Công an nhiều nơi đang cảnh báo chiêu này."], [778, 803, "Kẻ gian chiếm tài khoản,"], [814, 858, "hoặc lập tài khoản giống hệt người quen."], [878, 947, "Họ nhắn tin hỏi thăm trước, cho bạn yên tâm."], [965, 1022, "Rồi mới mượn tiền, hay nhờ chuyển khoản hộ."], [1041, 1056, "Tinh vi hơn,"], [1067, 1121, "họ dùng trí tuệ nhân tạo để gọi video."], [1139, 1177, "Lý do thì lúc nào cũng gấp."], [1196, 1263, "Gặp sự cố, đang ở xa, không tự chuyển được."], [1283, 1326, "Gấp đến mức bạn không kịp nghĩ."], [1343, 1394, "Tí hỏi: thế nhìn kỹ là biết chứ gì?"], [1411, 1452, "Có vài dấu hiệu nên để ý."], [1471, 1499, "Cuộc gọi ngắn bất thường."], [1517, 1576, "Mặt đơ, cử động gượng, ánh sáng kỳ lạ."], [1595, 1629, "Tiếng nói không khớp với miệng."], [1648, 1726, "Hình chập chờn, rồi than sóng yếu và giục bạn chuyển."], [1743, 1781, "Nhưng đừng tin vào mắt mình quá."], [1799, 1860, "Không thấy dấu hiệu nào, vẫn có thể là giả."], [1879, 1946, "Khuôn mặt và giọng nói bây giờ chưa đủ làm bằng chứng."], [1964, 1983, "Vậy làm sao?"], [2001, 2031, "Bước một: khoan chuyển."], [2049, 2074, "Bước hai: cúp máy."], [2092, 2160, "Bước ba: tự gọi lại, bằng số đã lưu từ trước."], [2179, 2236, "Không gọi được thì tìm người đó qua một đường khác."], [2254, 2329, "Đừng đọc mã xác thực hay mật khẩu tài khoản cho ai."], [2345, 2392, "Lỡ chuyển rồi thì trình báo công an ngay."], [2412, 2471, "Và còn một cách rất rẻ, làm được tối nay."], [2490, 2528, "Cả nhà đặt một mật khẩu riêng."], [2545, 2601, "Một từ, một câu, chỉ người trong nhà biết."], [2619, 2643, "Đừng lấy ngày sinh,"], [2643, 2690, "hay tên con mèo đăng đầy trên mạng."], [2709, 2758, "Đừng nhắn mật khẩu đó qua tin nhắn."], [2775, 2839, "Ai gọi mượn tiền gấp, cứ hỏi đúng một câu:"], [2839, 2860, "mật khẩu là gì?"], [2878, 2910, "Người thật thì trả lời được."], [2930, 2966, "Kẻ giả mặt thì giả được mặt,"], [2977, 3010, "chứ không đoán được chuyện nhà bạn."], [3029, 3070, "Nhà bạn đã có câu đó chưa?"], [3089, 3154, "Tí về đặt mật khẩu với mẹ ngay, oai lắm."], [3173, 3235, "Tối hôm sau, Tí hết tiền, bèn gọi cho mẹ."], [3255, 3316, "Mẹ ơi, con đây, chuyển gấp cho con!"], [3334, 3385, "Mẹ bình tĩnh hỏi: mật khẩu là gì?"], [3404, 3435, "Tí há miệng."], [3451, 3470, "Tí nhăn trán."], [3488, 3512, "Tí quên mất rồi."], [3530, 3560, "Mẹ cúp máy cái rụp."]];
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
