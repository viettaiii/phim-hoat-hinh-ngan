// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 53, "Có một cuộc phỏng vấn mà người hỏi là bạn,"], [62, 96, "và người trả lời cũng là bạn."], [113, 143, "Chỉ khác nhau đúng mười năm."], [162, 253, "Theo Tuổi Trẻ, đây là một trend cuối năm 2026."], [272, 359, "Bạn quay một đoạn video của bản thân năm 2016,"], [370, 426, "hỏi bản thân của năm 2026."], [443, 488, "Chủ đề là tình yêu, công việc và gia đình."], [488, 541, "Có bản hài, có bản xúc động."], [560, 598, "Hôm nay mình dựng bản của riêng mình,"], [609, 648, "với hai chiếc ghế đối diện nhau."], [669, 711, "Những câu hỏi và câu trả lời sau"], [711, 754, "đây đều là ví dụ mình tự nghĩ,"], [766, 810, "không phải lời của ai làm trend thật."], [830, 889, "Ghế bên trái là bạn năm 2016."], [898, 932, "Hơi run, hơi tò mò."], [951, 988, "Câu hỏi một, về công việc."], [1005, 1030, "Bạn năm mười sáu hỏi:"], [1040, 1089, "mười năm nữa mình làm giám đốc chưa?"], [1105, 1134, "Bạn bây giờ trả lời: chưa."], [1146, 1201, "Nhưng mình biết giám đốc cũng họp ba cuộc mỗi ngày,"], [1208, 1250, "và cũng không hiểu cái file kia."], [1267, 1305, "Câu hỏi hai, về tình yêu."], [1324, 1393, "Bạn năm mười sáu hỏi: mình có yêu đúng người không?"], [1411, 1459, "Bạn bây giờ trả lời: có người đúng,"], [1459, 1481, "có người đúng lúc."], [1491, 1547, "Còn người đúng cả hai thì mình đang tìm hiểu thêm."], [1566, 1603, "Câu hỏi ba, về gia đình."], [1622, 1651, "Bạn năm mười sáu hỏi:"], [1659, 1702, "mình có về nhà thường xuyên hơn không?"], [1722, 1751, "Bạn bây giờ im một chút."], [1769, 1799, "Rồi nói: ít hơn mình định."], [1808, 1851, "Nhưng gọi video nhiều hơn mình tưởng."], [1870, 1904, "Giờ đến câu hỏi cuối cùng,"], [1912, 1954, "do bạn năm mười sáu đặt ra."], [1974, 2007, "Vậy mình có hạnh phúc không?"], [2025, 2064, "Bạn bây giờ nhìn lên trần nhà."], [2081, 2157, "Rồi trả lời: có những ngày có, có những ngày chưa."], [2168, 2196, "Nhưng mình vẫn ngồi ở đây,"], [2205, 2241, "nghĩa là bạn đã không bỏ cuộc."], [2260, 2302, "Nhưng trend này hay ở chỗ đó:"], [2312, 2359, "bạn không cần nói điều gì quá lớn."], [2378, 2420, "Bạn chỉ cần nói thật với chính mình,"], [2430, 2490, "và để người kia ở phía bên kia mười năm nghe."], [2508, 2569, "Nếu bạn năm mười sáu ngồi đối diện bạn lúc này,"], [2579, 2610, "bạn sẽ kể điều gì trước?"]];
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
