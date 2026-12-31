// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 66, "Có một câu nói dân gian: một bà, hai ông."], [85, 120, "Nghe như chuyện gia đình phức tạp."], [134, 191, "Nhưng thật ra đây là chuyện của căn bếp nhà bạn."], [211, 284, "Năm nay, 23 tháng Chạp rơi vào thứ Bảy,"], [299, 358, "ngày 30 tháng Một năm 2027."], [375, 418, "Đó là ngày ông Công, ông Táo."], [436, 506, "Theo một nhà nghiên cứu văn hóa trả lời báo VnExpress,"], [515, 549, "đăng lại trên Báo Đầu tư,"], [562, 609, "hai ông và một bà này là thần đất,"], [619, 652, "thần nhà và thần bếp."], [670, 710, "Ông Công là thổ công, thần đất."], [729, 795, "Còn ông Táo, hay Táo quân, là thần bếp."], [812, 880, "Chuyên nấu nướng, ăn uống, và theo quan niệm dân"], [880, 954, "gian còn ghi chép việc thiện, việc ác của gia chủ."], [972, 1025, "Cuối năm, ông về trời để báo cáo."], [1043, 1109, "Nghe giống một nhân viên đi họp tổng kết cuối năm,"], [1113, 1122, "đúng không?"], [1139, 1165, "Nhưng ông đi bằng gì?"], [1183, 1227, "Chỗ này là chuyện cá chép."], [1245, 1271, "Theo quan niệm dân gian,"], [1280, 1319, "người ta thả cá chép để làm"], [1319, 1358, "phương tiện cho ông Táo về trời."], [1376, 1411, "Cá chép là xe của ông."], [1429, 1490, "Nhà nghiên cứu này nói việc thả cá chép không"], [1490, 1551, "có nghĩa phóng sinh như quan niệm của Phật giáo."], [1565, 1600, "Hai việc giống nhau về hình thức,"], [1605, 1635, "nhưng ý nghĩa khác nhau."], [1652, 1708, "Ông cũng nói thêm một điều mà mình thấy đáng nghe."], [1726, 1781, "Điều quan trọng nhất của lễ cúng là thành tâm,"], [1792, 1861, "lễ bạc lòng thành, không cần mâm cao cỗ đầy."], [1878, 1935, "Và ông khuyên nên làm một bữa cơm đơn giản"], [1935, 1992, "để cả nhà có dịp ngồi trò chuyện bên bếp."], [2011, 2060, "Đây là ý kiến của một nhà nghiên cứu,"], [2067, 2087, "không phải quy định."], [2106, 2168, "Nhưng có một điều dễ nhớ: ông Táo đi báo cáo,"], [2178, 2220, "thì căn bếp là văn phòng của ông."], [2239, 2307, "Bếp sạch, nhà vui, bữa cơm có đủ người,"], [2316, 2351, "đó là bản báo cáo đẹp nhất."], [2368, 2426, "Nhà bạn thờ ông Công, ông Táo bao nhiêu năm rồi,"], [2436, 2470, "và ai là người lo mâm cúng?"]];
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
