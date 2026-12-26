// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 54, "Có kiểu đổi tiền mà tiền thì không đổi,"], [66, 96, "chỉ có số dư là đổi."], [115, 125, "Gần Tết,"], [135, 193, "ai cũng muốn một xấp tiền mới tinh để lì xì."], [211, 278, "Và trên mạng luôn có người rao: đổi tiền mới,"], [278, 342, "nguyên cọc, nguyên sê-ri, phí rẻ bất ngờ."], [360, 411, "Đây là cảnh báo của Công an phường Trảng Bom,"], [411, 476, "tỉnh Đồng Nai, đăng ngày 22/12."], [493, 522, "Kịch bản có ba bước."], [541, 579, "Bước 1: cọc rồi bốc hơi."], [599, 642, "Họ bảo bạn chuyển trước từ 20"], [642, 691, "đến 50% giá trị đơn hàng,"], [702, 739, "vào một tài khoản cá nhân."], [758, 803, "Nhận xong, họ chặn liên lạc."], [820, 846, "Tiền mới chưa thấy đâu,"], [855, 897, "tiền cũ đã thành tiền của người khác."], [916, 941, "Bước 2: tráo hàng."], [960, 995, "Họ không cho bạn kiểm tra."], [1012, 1060, "Mở ra, có khi là tiền giả,"], [1064, 1098, "tiền âm phủ hoặc giấy vụn."], [1115, 1177, "Bạn định đi mừng tuổi, hóa ra chính bạn được mừng,"], [1186, 1201, "bằng một bài học."], [1219, 1256, "Bước 3: đường link giả."], [1272, 1312, "Họ gửi link giống hệt ngân hàng,"], [1322, 1368, "rồi đòi bạn đăng nhập và nhập"], [1368, 1415, "mã OTP để \"xác nhận đổi tiền\"."], [1435, 1492, "Nhập xong, tài khoản không còn là của bạn."], [1510, 1535, "Bạn đi đổi tiền mới,"], [1541, 1579, "cuối cùng đổi luôn chủ tài khoản."], [1598, 1639, "Giờ đến chỗ ít người nghĩ tới."], [1658, 1680, "Theo bài cảnh báo,"], [1687, 1734, "chỉ một số đơn vị mới được thu"], [1734, 1781, "đổi tiền không đủ tiêu chuẩn lưu thông,"], [1793, 1834, "như ngân hàng và Kho bạc Nhà nước."], [1852, 1885, "Đổi có thu phí ngoài các"], [1885, 1924, "đơn vị này là trái quy định."], [1944, 1983, "Nghĩa là người đổi giúp để lấy phí,"], [1992, 2026, "đôi khi cũng đang làm sai."], [2044, 2103, "Công an khuyên: đừng đổi tiền qua mạng xã hội,"], [2111, 2141, "đừng chuyển cọc cho người lạ,"], [2153, 2210, "đừng đưa mật khẩu hay mã OTP cho ai."], [2228, 2259, "Muốn đổi thì ra ngân hàng."], [2277, 2329, "Lỡ bị lừa, hãy giữ tin nhắn,"], [2329, 2377, "số tài khoản rồi báo công an gần nhất."], [2395, 2426, "Tiền lì xì thì nên mới."], [2444, 2476, "Còn tài khoản thì nên cũ,"], [2484, 2515, "cũ nghĩa là vẫn là của bạn."], [2533, 2561, "Bạn đang nghĩ tới ai,"], [2569, 2610, "người vừa hỏi nhóm nào đổi tiền rẻ?"]];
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
