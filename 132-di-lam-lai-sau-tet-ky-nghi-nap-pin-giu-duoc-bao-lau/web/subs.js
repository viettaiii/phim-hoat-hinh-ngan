// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 40, "Bạn vừa nạp pin ở kỳ nghỉ Tết."], [58, 120, "Câu hỏi là: pin đó giữ được bao lâu?"], [136, 166, "Theo lịch dự kiến mà báo"], [166, 200, "Lao Động đăng hồi tháng Mười hai,"], [213, 322, "kỳ nghỉ Tết năm 2027 là từ 4 đến hết 10 tháng Hai,"], [331, 365, "và đi làm lại vào ngày 11."], [385, 441, "Lịch này có thể khác theo từng doanh nghiệp."], [460, 573, "Mình đọc một bài trên Scientific American, đăng năm 2013,"], [586, 635, "kể lại một tổng quan nghiên cứu về kỳ nghỉ."], [656, 722, "Bài khá cũ, nên mình dùng nó như một gợi ý,"], [722, 742, "không phải kết luận."], [762, 832, "Tổng quan đó là của de Bloom và các đồng nghiệp,"], [841, 880, "năm 2009."], [896, 944, "Họ thấy kỳ nghỉ giúp giảm mệt mỏi"], [944, 998, "và giảm những phàn nàn nhỏ về sức khỏe."], [1016, 1053, "Nhưng tác dụng chung khá nhỏ."], [1072, 1102, "Và nó mất đi khá nhanh."], [1120, 1187, "Đến lần đo thứ hai, vào khoảng 12 ngày"], [1187, 1252, "đến một tháng sau kỳ nghỉ, tác dụng còn rất ít,"], [1258, 1285, "hoặc gần như không còn."], [1303, 1339, "Giống như sạc điện thoại qua đêm,"], [1349, 1392, "rồi livestream suốt buổi sáng."], [1411, 1448, "Nhưng mình cần nói rõ giới hạn."], [1467, 1522, "Đây chưa phải thử nghiệm có đối chứng ngẫu nhiên."], [1539, 1579, "Nhiều người tham gia bỏ cuộc,"], [1586, 1622, "không có số đo sau kỳ nghỉ."], [1642, 1691, "Và phần lớn các kỳ nghỉ trong nghiên cứu"], [1691, 1745, "là kỳ nghỉ hè từ 10 đến 14 ngày."], [1763, 1789, "Không phải kỳ nghỉ Tết,"], [1795, 1861, "nơi nhiều người còn bận về quê, bận dọn dẹp,"], [1869, 1884, "bận tiếp khách."], [1903, 1963, "Vì vậy mình không nói nghỉ có ích hay không."], [1983, 2019, "Mình chỉ nói về một chuyện hẹp:"], [2029, 2063, "tác dụng đó có thể phai."], [2082, 2139, "Bài còn nhắc vài gợi ý từ những nghiên cứu lẻ."], [2156, 2220, "Rời xa công việc thật sự có vẻ quan trọng."], [2239, 2289, "Làm việc quá sức ngay khi vừa quay lại"], [2289, 2340, "có thể xóa mất lợi ích của kỳ nghỉ."], [2358, 2392, "Và một kỳ nghỉ không vui"], [2392, 2426, "thì cũng chẳng nạp được gì."], [2446, 2489, "Mình không khuyên bạn làm gì to tát."], [2507, 2564, "Chỉ có một điều nhỏ: đừng ngạc nhiên nếu ngày đi"], [2564, 2593, "làm lại bạn thấy hơi nặng."], [2610, 2652, "Pin tụt không phải do bạn kém,"], [2657, 2692, "mà vì pin nào cũng tụt."], [2709, 2745, "Sáng ngày 11 tháng Hai,"], [2756, 2802, "pin của bạn còn bao nhiêu phần trăm?"]];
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
