// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 50, "Bạn muốn ngắm mưa sao băng đầu năm mới?"], [68, 103, "Vậy có một chuyện cần nói"], [103, 143, "thật trước khi bạn đặt báo thức."], [163, 213, "Đó là mưa sao băng Quadrantids."], [231, 273, "Tên này lấy từ một chòm sao cũ,"], [282, 351, "nay không còn trong danh sách chòm sao chính thức."], [369, 416, "Theo lịch của Tổ chức Sao băng Quốc tế,"], [427, 453, "mưa sao băng này hoạt"], [453, 541, "động từ ngày 28 tháng 12 năm 2026."], [559, 636, "Và kéo dài đến ngày 12 tháng 1 năm 2027."], [655, 674, "Nghe thì dài."], [685, 738, "Nhưng mưa sao băng nào cũng có một lúc mạnh nhất,"], [749, 774, "gọi là cực đại."], [794, 842, "Cực đại của Quadrantids năm nay rơi"], [842, 921, "vào gần 3 giờ 30 phút, giờ quốc tế,"], [925, 942, "ngày 4 tháng 1."], [961, 1021, "Giờ quốc tế chậm hơn giờ Việt Nam 7 tiếng."], [1040, 1127, "Cộng 7 tiếng, ta được khoảng 10:30 sáng, giờ Việt Nam."], [1145, 1171, "10:30 sáng."], [1179, 1212, "Lúc đó trời đã sáng rồi."], [1232, 1286, "Bạn không thể nhìn thấy sao băng giữa ban ngày."], [1305, 1351, "Nghĩa là đúng lúc mưa sao băng mạnh nhất,"], [1357, 1403, "bầu trời nhà bạn lại không còn tối."], [1421, 1457, "Vậy bạn có nên bỏ qua không?"], [1474, 1485, "Chưa chắc."], [1504, 1560, "Mưa sao băng không tắt ngay sau cực đại,"], [1569, 1621, "và cũng không chỉ bắt đầu đúng lúc đó."], [1640, 1684, "Những đêm quanh thời điểm này vẫn"], [1684, 1727, "có thể có sao băng xuất hiện."], [1746, 1804, "Gần nhất với cực đại, mà trời còn tối,"], [1808, 1862, "là đêm ngày 3 rạng sáng ngày 4 tháng 1."], [1879, 1953, "Nhưng mình nói thẳng: đêm đó chưa phải lúc mạnh nhất."], [1972, 2031, "Mình cũng không nêu con số sao băng mỗi giờ."], [2049, 2098, "Vì các nguồn đưa ra những con số khác nhau,"], [2107, 2169, "nên mình không muốn hứa với bạn một con số nào."], [2186, 2254, "Nếu bạn vẫn muốn thử, có vài việc nhỏ nên làm."], [2271, 2320, "Chọn nơi ít đèn, tầm nhìn thoáng,"], [2329, 2397, "và ngắm vào những giờ cuối đêm, khi trời còn tối."], [2412, 2468, "Cho mắt quen với bóng tối khoảng 20 phút,"], [2479, 2513, "đừng dán mắt vào điện thoại."], [2530, 2559, "Không cần kính thiên văn."], [2567, 2592, "Mắt thường là đủ."], [2611, 2655, "Và hãy xem dự báo thời tiết trước,"], [2664, 2700, "vì mây dày thì trời có"], [2700, 2736, "đầy sao băng cũng không thấy."], [2754, 2820, "Nếu mây che, hay bạn ngủ quên, cũng đừng tiếc."], [2838, 2871, "Bạn vẫn còn những đêm khác"], [2871, 2904, "trong khoảng thời gian hoạt động."], [2922, 2964, "Chỉ là nên chuẩn bị tâm lý"], [2964, 3012, "rằng bạn có thể chỉ thấy rất ít,"], [3017, 3040, "hoặc không thấy gì."], [3057, 3110, "Có một điều thú vị nằm ngay trong chuyện này."], [3128, 3169, "Cực đại là giờ trên thế giới,"], [3176, 3218, "không phải giờ trời tối ở nhà bạn."], [3236, 3289, "Cùng một mưa sao băng, nơi này đang đêm,"], [3298, 3325, "nơi khác đã sáng."], [3344, 3398, "Vậy nên khi đọc một tin báo có mưa sao băng,"], [3409, 3455, "hãy tìm xem giờ ghi là giờ nào."], [3475, 3504, "Rồi cộng trừ múi giờ,"], [3510, 3544, "trước khi bạn thức đêm vì nó."], [3561, 3612, "Mạnh nhất chưa chắc đã là thấy rõ nhất,"], [3622, 3668, "nếu lúc đó nhà bạn đang là ban ngày."], [3687, 3739, "Còn nếu bạn đã từng thức đêm ngắm sao băng,"], [3748, 3773, "bạn nhớ nhất điều gì?"]];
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
