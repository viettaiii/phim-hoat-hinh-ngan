// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 29, "Tay bạn tê rần."], [38, 62, "Bạn tưởng thiếu ngủ."], [78, 133, "Vài ngày sau, cái tê leo xuống chân."], [145, 183, "Bạn vừa đứng dậy đã loạng choạng."], [201, 243, "Bạn đi khám ở phòng khám tư,"], [251, 283, "bác sĩ không tìm ra bệnh."], [300, 332, "Đây không phải chuyện bịa."], [349, 393, "Đây là chuyện của một cặp vợ chồng"], [393, 437, "được điều trị tại Trung tâm Chống độc,"], [447, 470, "Bệnh viện Bạch Mai."], [488, 531, "Họ từng nghĩ mình chỉ chơi cho vui."], [551, 608, "Thứ họ hít có ký hiệu là N2O."], [623, 680, "Ngoài quán, người ta gọi nó là bóng cười."], [698, 722, "Theo lời kể của họ,"], [730, 790, "có giai đoạn mỗi ngày dùng 6 đến 8 bình,"], [795, 834, "mỗi bình khoảng 40 quả bóng."], [853, 910, "Sau gần 10 tháng, tay chân bắt đầu tê."], [924, 959, "Bác sĩ kết luận cả hai"], [959, 994, "bị tổn thương tủy sống cổ."], [1012, 1076, "Bạn có thể nghĩ: mình chỉ thử một lần thôi,"], [1076, 1099, "đâu đến mức đó."], [1115, 1144, "Người chồng cũng từng nghĩ vậy."], [1152, 1195, "Anh kể lần đầu chỉ vì tò mò,"], [1200, 1222, "thấy bạn bè chơi."], [1239, 1280, "Chuyện không dừng ở hai người đó."], [1297, 1363, "Giám đốc Trung tâm Chống độc cho biết trung tâm"], [1363, 1428, "liên tục nhận người trẻ bị ngộ độc kiểu này."], [1442, 1478, "Có bệnh nhân mới 20 tuổi,"], [1489, 1537, "chỉ sau vài tháng đã liệt tứ chi."], [1556, 1612, "Theo bác sĩ, ảnh chụp cho thấy tổn thương tủy"], [1612, 1656, "sống của người này không thể hồi phục."], [1676, 1697, "Vì sao lại như vậy?"], [1717, 1766, "Theo bác sĩ, khí này phá lớp myelin,"], [1778, 1819, "lớp cách điện của sợi thần kinh."], [1837, 1886, "Bạn thử hình dung dây điện bị tróc vỏ."], [1906, 1965, "Tín hiệu từ não xuống tay chân cứ đứt quãng,"], [1965, 2034, "nên tay chân tê, yếu, rồi không nghe lời."], [2053, 2140, "Chính vì thế, từ ngày 1 tháng 1 năm 2027,"], [2152, 2190, "luật bắt đầu cấm kinh doanh khí"], [2190, 2229, "N2O để con người hít."], [2246, 2312, "Luật có ngoại lệ cho y tế, công nghệ thực phẩm,"], [2318, 2355, "kiểm nghiệm và nghiên cứu khoa học."], [2374, 2408, "Chính phủ còn có thể quy"], [2408, 2443, "định thêm các mục đích khác."], [2462, 2508, "Các hợp đồng kinh doanh thuộc diện bị"], [2508, 2554, "cấm sẽ hết hiệu lực từ ngày đó."], [2572, 2637, "Các bên có tối đa 45 ngày để thanh lý."], [2654, 2725, "Hãy để ý một điều: luật nhắm vào việc kinh doanh."], [2745, 2791, "Mức xử phạt cụ thể, đến lúc này,"], [2799, 2828, "vẫn chưa thấy được công bố."], [2846, 2869, "Vậy bạn làm gì?"], [2887, 2944, "Nếu ai đó rủ bạn thử, và nói là vui,"], [2948, 2991, "vô hại, bạn có quyền từ chối."], [3009, 3047, "Bác sĩ Bạch Mai nói ngược lại:"], [3056, 3086, "đây là chất độc thần kinh,"], [3093, 3133, "không phải trò giải trí vô hại."], [3152, 3190, "Nếu bạn hoặc người quen từng dùng,"], [3194, 3253, "rồi bị tê tay chân kéo dài, đi loạng choạng,"], [3262, 3287, "đừng chờ cho qua."], [3306, 3341, "Hãy đến cơ sở y tế sớm,"], [3350, 3388, "và nói rõ chuyện đã dùng bóng"], [3388, 3425, "cười để bác sĩ biết hướng tìm."], [3444, 3517, "Bác sĩ cho biết, hồi phục có thể mất nhiều tháng."], [3536, 3578, "Và nếu tủy sống đã tổn thương nặng,"], [3588, 3630, "có người không hồi phục hoàn toàn."], [3648, 3679, "Thứ làm bạn cười vài phút,"], [3689, 3733, "có thể lấy đi khả năng tự đứng dậy."], [3752, 3792, "Tê tay có rất nhiều nguyên nhân."], [3812, 3880, "Nhưng nếu nó kéo dài, đừng vội nói là thiếu ngủ."]];
const KARAOKE = false; // video.json "karaoke": true colours the word being read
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
