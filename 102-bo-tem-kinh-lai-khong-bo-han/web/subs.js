// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 47, "Nghe tin bỏ tem, nhiều bạn giật mình."], [57, 107, "Yên tâm, đây là tem trên kính xe."], [126, 234, "Từ ngày 01/01/2027, quy định phải dán tem kiểm"], [234, 277, "định lên kính lái hết hiệu lực."], [296, 330, "Nghĩa là chiếc xe của bạn"], [330, 365, "sẽ có kính trống trơn hơn."], [376, 424, "Còn trách nhiệm của bạn thì vẫn nguyên."], [441, 545, "Chuyện này nằm trong Nghị định 89/2026 của Chính phủ."], [563, 610, "Bạn đọc đúng rồi: bỏ tem, không bỏ hạn."], [627, 672, "Vậy giấy tờ đăng kiểm giờ ra sao?"], [690, 750, "Theo nghị định này, giấy chứng nhận kiểm định được"], [750, 785, "cấp dưới dạng bản điện tử."], [804, 833, "Nếu chủ xe yêu cầu,"], [839, 905, "giấy sẽ được in ra từ phần mềm và đóng dấu."], [925, 954, "Vì sao lại bỏ tem?"], [974, 1025, "Đại ý, thông tin kiểm định giờ"], [1025, 1093, "nằm trong dữ liệu điện tử, nên miếng giấy trên kính"], [1093, 1124, "không còn là thứ bắt buộc."], [1141, 1154, "Lâu nay,"], [1163, 1220, "tem còn có một việc khác mà ít ai để ý."], [1238, 1275, "Theo cách nhìn của video này,"], [1282, 1313, "nó còn là thứ nhắc bạn."], [1332, 1388, "Cứ nhìn lên kính, thấy tem sắp hết hạn,"], [1393, 1421, "là nhớ đi đăng kiểm."], [1441, 1512, "Giờ không còn tem để liếc mắt mỗi lần lên xe."], [1529, 1550, "Điều này quan trọng,"], [1561, 1618, "vì nghĩa vụ đăng kiểm định kỳ không thay đổi."], [1637, 1683, "Theo Dân Trí ngày 22/12,"], [1693, 1733, "Cục Đăng kiểm cho biết sẽ nhắc"], [1733, 1779, "hạn cho chủ xe qua số điện thoại."], [1797, 1861, "Tức là từ năm mới, người nhắc bạn không còn"], [1861, 1891, "là miếng giấy trên kính."], [1904, 1942, "Mà là chiếc điện thoại trong túi."], [1960, 2012, "Chiếc điện thoại mà bạn hay để chế độ im lặng,"], [2022, 2064, "hay lướt mà không đọc thông báo."], [2084, 2115, "Nên mình gợi ý hai việc,"], [2124, 2187, "đây là gợi ý của video này, không phải quy định."], [2204, 2244, "Một, tự ghi ngày hết hạn đăng"], [2244, 2320, "kiểm vào lịch trên điện thoại, đặt báo trước một tuần."], [2340, 2398, "Hai, kiểm tra xem số điện thoại gắn với"], [2398, 2450, "xe của bạn còn đang dùng hay không."], [2469, 2506, "Vì nếu tin nhắn nhắc hạn gửi"], [2506, 2543, "vào một số đã bỏ từ lâu,"], [2553, 2593, "thì người nhận được nó là người khác."], [2612, 2650, "Tóm lại: kính xe sạch hơn,"], [2659, 2702, "nhưng lịch của bạn thì phải đầy hơn."], [2721, 2744, "Trước đây, tem nhắc bạn."], [2757, 2791, "Từ giờ, bạn nhắc chính mình."], [2809, 2871, "Bạn có hay nhớ ngày đăng kiểm xe của mình không,"], [2883, 2911, "hay vẫn đợi ai đó nhắc?"]];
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
