// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 40, "Chiếc khẩu trang bạn đang đeo có"], [40, 81, "thể đang để hở cả cửa sau."], [98, 125, "Sáng nay trời mù đục,"], [132, 187, "Tí đeo khẩu trang vải rồi yên tâm ra đường."], [206, 239, "Na nhìn thấy liền hỏi,"], [250, 291, "cậu định chặn bụi mịn bằng cái đó à?"], [310, 408, "Bụi mịn là những hạt nhỏ hơn hoặc bằng 2,5 micrômét."], [426, 466, "Sợi tóc của bạn to gấp khoảng"], [466, 512, "30 lần hạt lớn nhất trong đó."], [531, 563, "Nhỏ đến vậy thì mắt thường"], [563, 600, "không tài nào nhìn thấy từng hạt."], [620, 638, "Muốn chặn nó,"], [646, 690, "khẩu trang phải làm được cùng lúc hai việc."], [708, 771, "Một là lớp lọc phải giữ được hạt nhỏ li ti."], [790, 854, "Hai là viền khẩu trang phải ôm khít vào khuôn mặt."], [872, 904, "Thiếu một trong hai thì coi"], [904, 937, "như mở cửa mời bụi vào."], [955, 991, "Cơ quan an toàn lao động Mỹ"], [991, 1028, "từng dặn dò về khói cháy rừng."], [1047, 1082, "Khói đó cũng đầy hạt mịn,"], [1094, 1131, "nên bài học rất đáng để nghe."], [1148, 1194, "Theo họ, khẩu trang vải và khẩu trang"], [1194, 1227, "y tế không ôm kín mặt."], [1245, 1283, "Chúng cũng thiếu vật liệu lọc"], [1283, 1321, "đủ tốt để bắt hạt khói."], [1340, 1375, "Nên khả năng bảo vệ trước"], [1375, 1441, "hạt rất nhỏ có thể rất ít, hoặc không."], [1459, 1551, "Loại được khuyên dùng là khẩu trang lọc bụi chuẩn N95."], [1570, 1609, "Nó được thiết kế để ép sát mặt,"], [1623, 1666, "không khí phải chui qua lớp lọc."], [1684, 1711, "Tí mua ngay một cái,"], [1711, 1754, "đeo vội rồi hớn hở khoe với Na."], [1772, 1806, "Na chỉ vào khe hở to"], [1806, 1845, "tướng ngay cạnh sống mũi của Tí."], [1862, 1885, "Không khí rất lười,"], [1901, 1949, "chỗ nào dễ chui thì nó chui chỗ đó."], [1967, 2021, "Đeo đúng là phải kéo một dây ra sau gáy,"], [2029, 2049, "dưới hai tai."], [2067, 2142, "Dây còn lại vòng lên cao, nằm phía trên hai tai."], [2159, 2194, "Sau đó dùng cả hai tay"], [2194, 2234, "bóp thanh nhôm ôm theo sống mũi."], [2252, 2306, "Mỗi lần đeo, hãy kiểm tra độ kín"], [2306, 2338, "theo hướng dẫn trên bao bì."], [2358, 2374, "Nếu vẫn hở,"], [2384, 2441, "hãy đổi cỡ khác hoặc kiểu khác cho vừa mặt."], [2459, 2497, "Loại chỉ có dây móc tai thường"], [2497, 2541, "không được làm để ép kín như vậy."], [2557, 2590, "Râu cũng là kẻ phá đám,"], [2600, 2640, "vì nó làm viền khẩu trang bị hở."], [2661, 2681, "Khi khẩu trang bẩn,"], [2689, 2749, "hỏng hoặc khó thở hơn thì nên thay cái mới."], [2767, 2841, "Còn trẻ dưới 2 tuổi thì không được đeo khẩu trang."], [2858, 2900, "Trẻ lớn hơn phải có cái vừa mặt,"], [2909, 2938, "và người lớn cần để mắt."], [2957, 3018, "Người mắc bệnh tim, bệnh phổi hoặc đang mang"], [3018, 3055, "thai nên hỏi bác sĩ trước."], [3074, 3116, "Bởi khẩu trang càng kín thì việc"], [3116, 3157, "thở càng có thể nặng nhọc hơn."], [3176, 3235, "Đeo mà chóng mặt, khó thở thì vào chỗ"], [3235, 3270, "không khí sạch rồi tháo ra."], [3290, 3354, "Nếu không đỡ hoặc triệu chứng nặng, hãy đi khám ngay."], [3372, 3414, "Nhưng cách bảo vệ tốt nhất lại"], [3414, 3457, "chẳng phải là chiếc khẩu trang nào."], [3476, 3535, "Đó là bớt ở ngoài trời khi không khí đang xấu."], [3553, 3591, "Bộ Y tế Việt Nam cũng khuyên"], [3591, 3634, "theo dõi chỉ số chất lượng không khí."], [3653, 3692, "Khi chỉ số ở mức rất xấu,"], [3703, 3738, "nên hạn chế ra ngoài hết mức."], [3756, 3777, "Nếu buộc phải đi,"], [3787, 3833, "hãy dùng khẩu trang ngăn được bụi mịn."], [3850, 3890, "Người già, trẻ nhỏ và người có"], [3890, 3925, "bệnh càng phải cẩn thận hơn."], [3944, 3994, "Trong nhà, máy lọc không khí cũng"], [3994, 4029, "giúp giảm lượng hạt hít vào."], [4047, 4100, "Tí gật gù, đeo lại cho thật kín,"], [4104, 4134, "bóp mũi rất kỹ càng."], [4152, 4199, "Ra tới đầu ngõ, gặp người quen,"], [4208, 4246, "Tí liền kéo khẩu trang xuống cằm."], [4265, 4284, "Na thở dài,"], [4291, 4343, "khẩu trang xịn mấy giờ cũng chỉ che được cằm."]];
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
