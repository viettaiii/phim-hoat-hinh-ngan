// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 65, "Lương một tháng của bạn bằng bao nhiêu bát phở?"], [82, 97, "Thử đếm nhé."], [115, 168, "Một bát phở thường quanh 50.000 đồng."], [186, 243, "Từ ngày 1 tháng 1 năm 2026,"], [254, 338, "lương tối thiểu vùng 1 là 5,31 triệu đồng một tháng."], [356, 410, "Chia ra, được hơn 100 bát phở."], [426, 490, "Nhưng lương tối thiểu không phải mức của đa số."], [510, 576, "Theo Cục Thống kê, thu nhập bình quân của người"], [576, 687, "lao động năm 2025 là 8,4 triệu đồng một tháng."], [704, 754, "Ở thành thị là 10,1 triệu đồng."], [766, 816, "Ở nông thôn là 7,3 triệu."], [836, 916, "10,1 triệu đồng, nghĩa là khoảng 200 bát phở."], [934, 970, "Nghe cũng nhiều, đúng không?"], [987, 1015, "Giờ bạn bắt đầu trừ."], [1034, 1063, "Trước hết là chỗ ở."], [1082, 1125, "Một bài báo ghi rằng thuê một"], [1125, 1168, "căn hộ nhỏ ở Hà Nội hay"], [1168, 1211, "Thành phố Hồ Chí Minh có thể"], [1211, 1261, "từ 5 đến 10 triệu đồng một tháng."], [1279, 1344, "Nghĩa là mất từ nửa tháng lương, đến gần cả tháng."], [1361, 1383, "Rồi tiền ăn."], [1400, 1413, "Tiền đi lại."], [1433, 1453, "Điện, nước, mạng."], [1472, 1525, "Có người còn gửi một khoản về cho bố mẹ."], [1544, 1605, "200 bát phở ban đầu, giờ còn lại bao nhiêu?"], [1621, 1684, "Bạn có thể nghĩ: mình đâu có tiêu nhiều."], [1701, 1706, "Đúng."], [1706, 1764, "Phần lớn những khoản này không phải bạn muốn chi."], [1774, 1826, "Chúng là những khoản cứ đến hạn là phải trả."], [1843, 1883, "Có một ước tính được báo dẫn lại."], [1895, 1953, "Một nhà có 2 người lớn đi làm và 2 con,"], [1963, 1999, "muốn sống ở mức bình thường,"], [2006, 2070, "thì tổng thu nhập cần khoảng 21 triệu đồng một tháng."], [2089, 2138, "Hai người cùng đạt mức trung bình của thành thị,"], [2148, 2210, "cộng lại được khoảng 20,2 triệu."], [2229, 2255, "Gần chạm ngưỡng đó."], [2265, 2305, "Và đó là khi cả hai cùng đi làm."], [2323, 2364, "Con số này chỉ là một ước tính,"], [2364, 2385, "không phải quy định."], [2396, 2418, "Mỗi nhà một khác."], [2438, 2492, "Và số trung bình cũng chỉ là một điểm ở giữa."], [2505, 2568, "Có người kiếm cao hơn nhiều, có người thấp hơn nhiều."], [2586, 2634, "Nên bạn không cần so mình với trung bình."], [2653, 2710, "Bạn chỉ cần nhìn rõ tiền của chính bạn đi đâu."], [2726, 2742, "Thử cách này."], [2749, 2769, "Lấy một tờ giấy."], [2787, 2854, "Viết 5 khoản cứ đến hạn là phải trả: chỗ ở,"], [2854, 2900, "ăn uống, đi lại, điện nước mạng,"], [2911, 2958, "và khoản gửi về gia đình nếu có."], [2976, 3016, "Chia mỗi khoản cho 50.000."], [3035, 3085, "Bạn sẽ thấy mỗi khoản đang lấy đi bao"], [3085, 3136, "nhiêu bát phở trước khi bạn kịp chọn gì."], [3154, 3176, "Số bát còn lại,"], [3185, 3221, "đó mới là phần bạn được quyết định."], [3237, 3268, "Có thể bạn muốn để dành."], [3278, 3309, "Có thể bạn muốn đi chơi."], [3320, 3352, "Có thể bạn chỉ muốn thở."], [3369, 3387, "Cách nào cũng được."], [3400, 3434, "Nhưng ít nhất bạn biết mình"], [3434, 3474, "đang quyết định trên bao nhiêu bát."], [3493, 3544, "Bát phở chỉ là một cái thước cho dễ hình dung."], [3554, 3614, "Nó không phải lời khuyên nên ăn gì hay nhịn gì."], [3633, 3703, "Nếu thấy tiền nhà hay tiền trả góp chiếm quá nhiều,"], [3716, 3745, "đừng tự trách mình ngay."], [3763, 3794, "Cứ nhìn vào số trước đã."], [3806, 3850, "Nhiều người cũng đang ở đúng chỗ đó."], [3867, 3933, "Lương tháng này của bạn, bằng bao nhiêu bát phở?"], [3949, 4012, "Và bao nhiêu bát đã đi trước khi bạn kịp chọn?"]];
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
