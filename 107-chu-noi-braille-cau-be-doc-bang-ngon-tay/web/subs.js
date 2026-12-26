// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 46, "Thư viện này có đúng ba cuốn sách."], [62, 98, "Và cậu bé mười tuổi vẫn"], [98, 140, "phải đọc cả ba bằng ngón tay."], [160, 199, "Bạn than thư viện ít sách à?"], [209, 237, "Thư viện này ba cuốn thật."], [256, 355, "Ngày 4/1 năm 1809, ở Coupvray, nước Pháp,"], [363, 394, "có một cậu bé chào đời."], [413, 447, "Cậu tên là Louis Braille."], [465, 526, "Năm 1819, lúc mười tuổi,"], [538, 588, "cậu là học sinh trẻ nhất được nhận vào"], [588, 638, "Viện Hoàng gia cho thanh niên mù ở Paris."], [655, 746, "Theo HISTORY.com, thư viện của viện chỉ có ba cuốn sách."], [763, 791, "Vì sao ít vậy?"], [811, 861, "Vì sách thời đó in nổi từng chữ cái."], [878, 944, "Người ta ép khuôn gỗ lên giấy sáp, rất tốn công,"], [952, 993, "nên chẳng mấy cuốn được làm ra."], [1012, 1045, "Rồi cậu tìm thấy một thứ"], [1045, 1119, "gọi là chữ viết ban đêm, của Charles Barbier."], [1136, 1179, "Quân đội dùng nó để truyền tin"], [1179, 1229, "trong bóng tối mà không cần bật đèn."], [1246, 1281, "Mỗi ô gồm 12 chấm nổi."], [1300, 1357, "Nghe thì thông minh, nhưng có một vấn đề."], [1372, 1400, "Mười hai chấm quá lớn,"], [1410, 1460, "một ngón tay không đọc trọn được một ô."], [1479, 1519, "Giống như đọc một cuốn sách mà"], [1519, 1564, "mỗi chữ dài hơn ngón tay của bạn."], [1583, 1646, "Cậu bé chỉnh lại: mỗi ô còn 6 chấm."], [1663, 1711, "Nhỏ hơn, vừa một đầu ngón tay."], [1729, 1772, "Chạm một lần là đọc trọn một ô,"], [1776, 1803, "nên đọc nhanh hơn."], [1821, 1900, "Theo HISTORY.com, cậu làm ra hệ thống này"], [1900, 1933, "trước sinh nhật 16 tuổi."], [1952, 2013, "Bạn thử nhớ xem, tuổi đó bạn đang làm gì?"], [2033, 2067, "Nhưng chuyện không dừng ở đó."], [2085, 2118, "Nhiều trường và cơ quan chỉ"], [2118, 2210, "dùng rộng rãi sau khi ông mất, vào năm 1852."], [2228, 2269, "Đến năm 1878,"], [2278, 2331, "Đại hội Thế giới về người mù chọn chữ"], [2331, 2389, "nổi làm hệ chữ quốc tế cho người khiếm thị."], [2406, 2469, "Một chi tiết nhỏ nữa: chữ nổi là một hệ mã,"], [2478, 2506, "không phải một ngôn ngữ."], [2523, 2575, "Từ 12 chấm xuống 6 chấm."], [2594, 2645, "Một cải tiến nhỏ, mà đổi cả cách đọc."], [2664, 2694, "Bạn nghĩ tới ai đang vật"], [2694, 2724, "lộn với một việc phức tạp,"], [2735, 2783, "mà có khi chỉ cần bớt đi một nửa?"]];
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
