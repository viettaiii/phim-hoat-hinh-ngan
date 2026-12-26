// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 33, "Điện thoại bạn rung lên."], [52, 79, "Một tin nhắn chúc Tết."], [87, 107, "Bạn mở ra đọc."], [125, 179, "Chúc mừng năm mới, vạn sự như ý,"], [179, 205, "sức khỏe dồi dào."], [222, 242, "Không có tên bạn."], [252, 295, "Không có một chữ nào riêng cho bạn."], [314, 339, "Bạn bấm thả tim."], [347, 366, "Rồi lướt đi."], [384, 447, "Vì sao một lời chúc đẹp như vậy lại nhanh quên?"], [465, 500, "Trước hết, nói cho công bằng:"], [509, 562, "nhắn chúc Tết online không có gì sai."], [581, 641, "Một bài báo của Tuổi Trẻ về chuyện chúc Tết"], [641, 702, "trên mạng cho thấy một số bạn trẻ nghĩ vậy."], [720, 767, "Với người ở xa, bận trực Tết,"], [779, 836, "hay không về được quê, một cuộc gọi video,"], [844, 888, "một lời chúc gửi qua mạng giúp họ"], [888, 932, "vẫn giữ được sợi dây với gia đình."], [950, 1008, "Nó tiết kiệm thời gian, tiết kiệm chi phí,"], [1017, 1062, "nên vẫn là một lựa chọn hợp lý."], [1080, 1142, "Nhưng cũng bài báo đó ghi nhận một băn khoăn."], [1159, 1202, "Có người cảm thấy lời chúc nhận qua"], [1202, 1245, "ứng dụng nhắn tin trôi qua rất nhanh,"], [1257, 1282, "ít đọng lại cảm xúc."], [1300, 1357, "Đó là cảm nhận của từng người được phỏng vấn,"], [1366, 1402, "không phải kết quả khảo sát."], [1419, 1461, "Vậy ta thử nhìn kỹ hơn xem."], [1480, 1515, "Một tin chúc gửi hàng loạt"], [1515, 1550, "thường có chung một nội dung."], [1567, 1619, "Cùng một câu cho đồng nghiệp, cho họ hàng,"], [1627, 1648, "cho bạn học cũ."], [1666, 1724, "Người nhận biết ngay đó là tin gửi cho nhiều người."], [1744, 1788, "Cũng giống như một tấm thiệp in sẵn,"], [1797, 1843, "đẹp nhưng không có chữ ký tay."], [1862, 1912, "Mình không có số liệu nào chứng minh điều này,"], [1922, 1954, "đây chỉ là một gợi ý nhỏ."], [1973, 2011, "Nhưng có thể không phải nội"], [2011, 2048, "dung làm tin nhắn xa cách."], [2066, 2100, "Mà là cảm giác rằng nó"], [2100, 2140, "có thể gửi cho bất kỳ ai."], [2158, 2197, "Vậy một lời chúc thế nào thì khác?"], [2216, 2241, "Thử một cách đơn giản."], [2261, 2285, "Gọi đúng tên người nhận."], [2304, 2344, "Thêm một câu chỉ có hai người biết."], [2363, 2403, "Ví dụ, nhắc một chuyện năm ngoái"], [2403, 2432, "hai bạn từng làm chung."], [2450, 2502, "Hay hỏi một câu về việc người đó đang làm."], [2520, 2584, "Chỉ vài giây thôi, nhưng tin nhắn đã khác hẳn."], [2604, 2621, "Không cần dài."], [2629, 2655, "Không cần văn hoa."], [2674, 2708, "Một câu ngắn có tên riêng,"], [2719, 2771, "nhiều khi nghe ấm hơn mười câu chép sẵn."], [2789, 2848, "Còn nếu bạn có hàng chục người cần chúc thì sao?"], [2867, 2915, "Không ai bắt bạn viết riêng cho tất cả."], [2934, 2971, "Bạn có thể chọn vài người"], [2971, 3008, "quan trọng nhất để viết riêng."], [3025, 3045, "Những người còn lại,"], [3054, 3109, "một tin chung vẫn là một lời chúc chân thành."], [3127, 3188, "Quan trọng là bạn chọn cách phù hợp với sức mình,"], [3195, 3210, "và đừng áp lực."], [3229, 3262, "Vì Tết là để gần nhau,"], [3272, 3318, "không phải để hoàn thành một danh sách."], [3335, 3386, "Lần cuối cùng bạn nhận được một lời"], [3386, 3443, "chúc Tết khiến bạn nhớ mãi là khi nào?"]];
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
