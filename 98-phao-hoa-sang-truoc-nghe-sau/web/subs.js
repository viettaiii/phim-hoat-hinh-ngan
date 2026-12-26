// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 40, "Bạn đang đứng ngắm pháo hoa."], [59, 102, "Một quả nở bung trên trời, sáng rực."], [102, 113, "Bạn chờ."], [132, 148, "1 giây."], [148, 164, "2 giây."], [164, 203, "Rồi tiếng nổ mới tới."], [222, 282, "Vì sao mắt bạn thấy trước, tai bạn nghe sau?"], [302, 351, "Chuyện này không phải do bạn phản ứng chậm."], [370, 406, "Mà vì ánh sáng và âm thanh"], [406, 448, "đi với hai tốc độ rất khác nhau."], [467, 520, "Ánh sáng đi nhanh đến mức, trong đời thường,"], [532, 573, "ta thấy nó gần như ngay lập tức."], [590, 626, "Theo trang giáo dục của NASA,"], [636, 714, "ánh sáng đi khoảng 186.000 dặm mỗi giây."], [733, 769, "Còn âm thanh thì chậm hơn nhiều."], [788, 828, "Trong không khí, vào một ngày bình thường,"], [838, 903, "âm thanh đi khoảng 760 dặm một giờ."], [922, 960, "Đổi ra đơn vị quen thuộc hơn,"], [968, 1022, "đó là khoảng 340 mét mỗi giây."], [1039, 1058, "Nghe thì nhanh."], [1070, 1102, "Nhưng so với ánh sáng thì"], [1102, 1140, "chậm đến mức bạn nhận ra ngay."], [1159, 1187, "Quả pháo nổ trên cao,"], [1196, 1250, "ánh sáng chạy đến mắt bạn gần như tức thì."], [1268, 1331, "Còn tiếng nổ phải đi từng chút một qua không khí."], [1349, 1401, "Càng đứng xa, tiếng nổ càng đến muộn."], [1420, 1456, "Và đây là phần thú vị."], [1474, 1523, "Khoảng chờ đó chính là một cái thước đo."], [1542, 1618, "Cứ khoảng 3 giây, tiếng nổ đi được chừng 1 km."], [1637, 1676, "Nên bạn có thể ước lượng"], [1676, 1715, "khoảng cách chỉ bằng cách đếm."], [1728, 1760, "Từ lúc thấy quả pháo sáng,"], [1764, 1816, "đếm số giây cho đến khi nghe tiếng nổ."], [1832, 1876, "Rồi chia số giây đó cho ba."], [1893, 1941, "Ví dụ, nghe tiếng nổ sau 6 giây,"], [1955, 2000, "tức là bạn cách khoảng 2 km."], [2018, 2057, "9 giây, khoảng 3 km."], [2076, 2109, "Đây là cách tính gần đúng,"], [2109, 2143, "không phải số đo chính xác."], [2160, 2211, "Vì tốc độ âm thanh thay đổi theo nhiệt độ,"], [2224, 2288, "nên con số 340 chỉ là mức trung bình."], [2308, 2375, "Gió, nhà cao tầng và địa hình cũng có thể"], [2375, 2424, "làm bạn nghe sớm hay muộn hơn một chút."], [2442, 2498, "Nhưng để ước lượng cho vui, vậy là đủ."], [2516, 2579, "Đêm giao thừa, nếu bạn đi xem pháo hoa,"], [2579, 2597, "hãy thử đếm."], [2615, 2666, "Hãy đứng ở khu vực ban tổ chức cho phép,"], [2681, 2733, "và giữ khoảng cách an toàn với đám đông."], [2751, 2786, "Mỗi người xung quanh bạn nghe tiếng"], [2786, 2825, "nổ ở một thời điểm hơi khác nhau,"], [2836, 2869, "tùy họ đứng gần hay xa."], [2889, 2929, "Có người nghe sớm hơn bạn một chút,"], [2941, 2965, "có người muộn hơn."], [2983, 3037, "Cùng một quả pháo, nhưng mỗi người đang đứng"], [3037, 3061, "ở một khoảng cách riêng."], [3080, 3147, "Vì thế, lần tới khi pháo hoa nở trên trời,"], [3156, 3183, "đừng chỉ ngẩng đầu nhìn."], [3200, 3230, "Hãy đếm thầm trong đầu."], [3249, 3303, "Khoảng chờ giữa ánh sáng và tiếng nổ chính"], [3303, 3358, "là khoảng cách từ bạn đến bầu trời đó."], [3378, 3429, "Và bạn, đứng cách pháo hoa bao nhiêu giây?"]];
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
