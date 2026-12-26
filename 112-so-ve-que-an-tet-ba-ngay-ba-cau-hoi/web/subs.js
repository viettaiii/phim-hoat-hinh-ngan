// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 60, "Có người học thuộc bài trước khi về quê ăn Tết."], [78, 102, "Không phải bài thi."], [112, 132, "Là bài trả lời."], [150, 200, "Theo một bài trên báo VnExpress,"], [212, 244, "có người nhẩm sẵn kịch bản"], [244, 275, "ba ngày Tết như thế này."], [294, 353, "Mùng một, chú bác hỏi: làm công ty nào rồi,"], [357, 373, "có to không?"], [391, 450, "Mùng hai, cô dì hỏi: lương tháng bao nhiêu?"], [459, 505, "Con nhà người ta làm công nghệ thông tin đấy."], [524, 573, "Mùng ba, cả họ chốt: bao giờ cưới?"], [591, 621, "Ba ngày, ba câu hỏi."], [629, 676, "Đúng ba tờ lịch, không lệch một ngày."], [696, 731, "Nghe giống phỏng vấn xin việc."], [741, 761, "Ứng viên là bạn."], [770, 807, "Hội đồng tuyển dụng là cả họ."], [817, 853, "Còn lương thì không ai trả bạn."], [871, 933, "Nói cho công bằng: đây là kịch bản một người"], [933, 967, "trong bài nghĩ sẽ xảy ra."], [978, 1032, "Không phải nhà nào cũng hỏi đủ ba câu."], [1050, 1088, "Vì sao nhiều người ngại về quê?"], [1106, 1140, "Cũng bài báo đó có một"], [1140, 1216, "khảo sát tự nguyện trên báo, hơn 5.000 lượt tham gia."], [1235, 1284, "Hai lý do được nhắc nhiều là áp lực"], [1284, 1333, "tiền bạc và những câu hỏi về đời tư."], [1353, 1411, "Khảo sát tự nguyện thì không đại diện cho cả nước,"], [1423, 1464, "nhưng nó cho thấy bạn không phải"], [1464, 1533, "người duy nhất vừa mua vé xe, vừa thấy lo."], [1556, 1586, "Mình nghĩ nhiều câu hỏi chỉ"], [1586, 1616, "là cách quan tâm vụng về."], [1634, 1671, "Còn người nghe thì thấy như"], [1671, 1714, "đang bị chấm điểm giữa bàn cỗ."], [1731, 1790, "Nên có một cách đơn giản bạn có thể thử."], [1807, 1860, "Chuẩn bị sẵn một câu trả lời ngắn, thật,"], [1865, 1919, "không cần khoe, không cần giải thích."], [1935, 1976, "Ví dụ: công việc vẫn ổn,"], [1983, 2028, "năm nay con đang học thêm thứ mới."], [2044, 2080, "Rồi cười, và chuyển chủ đề."], [2099, 2126, "Món này ai nấu vậy ạ?"], [2133, 2148, "Ngon quá."], [2167, 2203, "Cười trừ cũng là một kỹ năng,"], [2211, 2257, "và là kỹ năng ai về quê cũng cần."], [2276, 2315, "Ba tờ lịch rồi cũng qua."], [2334, 2382, "Nếu có một người cùng về quê với"], [2382, 2429, "bạn mà cũng đang ôn bài như thế,"], [2436, 2473, "bạn sẽ nhắn cho họ câu gì?"]];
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
