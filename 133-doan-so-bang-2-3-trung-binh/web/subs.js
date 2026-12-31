// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 64, "Có một trò chơi mà thông minh một chút thì thắng,"], [74, 108, "thông minh quá thì thua."], [127, 153, "Luật chơi rất đơn giản."], [173, 235, "Mỗi người chọn một số bất kỳ từ 0 đến 100."], [252, 298, "Rồi lấy trung bình tất cả các số."], [316, 353, "Ai chọn gần hai phần ba của"], [353, 390, "số trung bình đó nhất thì thắng."], [408, 470, "Theo Wikipedia, trò này tên là \"đoán"], [470, 505, "hai phần ba của trung bình\"."], [523, 549, "Giờ bạn thử chơi nhé."], [568, 646, "Bạn nghĩ mọi người chọn bừa, nên trung bình khoảng 50."], [665, 727, "Hai phần ba của 50 là khoảng 33."], [744, 785, "Nhưng nếu mọi người cũng nghĩ như bạn,"], [794, 828, "họ sẽ chọn 33."], [846, 919, "Thì hai phần ba của 33 là khoảng 22."], [939, 989, "Rồi 15, rồi 10, rồi 7."], [1007, 1035, "Con số cứ nhỏ dần,"], [1044, 1093, "như bạn đi xuống cầu thang không có đáy."], [1112, 1171, "Wikipedia giải thích bằng cách loại dần."], [1189, 1264, "Dù tất cả chọn 100, hai phần ba trung bình cũng"], [1264, 1303, "chỉ là 66,7."], [1321, 1381, "Vì vậy chọn số lớn hơn đó chắc chắn thua."], [1399, 1464, "Loại số đó đi, thì mức cao nhất còn lại"], [1464, 1497, "là 44,4."], [1516, 1573, "Cứ loại tiếp, cuối cùng chỉ còn lại số 0."], [1590, 1651, "Số 0 chính là điểm cân bằng của trò chơi."], [1669, 1708, "Nhưng có một điều kiện lớn."], [1724, 1768, "Ai cũng phải nghĩ sâu tới mức đó,"], [1779, 1830, "và tin rằng người khác cũng nghĩ sâu như vậy."], [1849, 1903, "Nếu đám đông không nghĩ tới bậc cuối cùng,"], [1909, 1942, "chọn số 0 sẽ thua."], [1958, 2002, "Đó là chỗ trò chơi này thú vị."], [2020, 2061, "Bạn không chơi với một con số,"], [2061, 2118, "bạn chơi với những người đang đoán bạn nghĩ gì."], [2137, 2183, "Wikipedia ghi rằng Alain Ledoux là"], [2183, 2228, "người đặt nền cho trò này."], [2245, 2327, "Năm 1981, ông dùng nó để phân thắng thua"], [2327, 2369, "trên một tạp chí trò chơi của Pháp,"], [2386, 2422, "với khoảng 4.000 độc giả."], [2441, 2510, "Về sau, nhà nghiên cứu Rosemarie Nagel dùng nó để"], [2510, 2560, "đo \"độ sâu lập luận\" của người chơi."], [2579, 2613, "Và nếu chỉ được chọn số nguyên,"], [2622, 2688, "mọi số khác dần biến mất, chỉ còn 0 hoặc 1."], [2706, 2757, "Chọn 0 có lợi khi bạn đoán ít nhất"], [2757, 2808, "một phần tư số người chơi cũng chọn 0."], [2826, 2852, "Còn 0 thì chọn 1."], [2870, 2900, "Vậy bạn chọn số mấy?"]];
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
