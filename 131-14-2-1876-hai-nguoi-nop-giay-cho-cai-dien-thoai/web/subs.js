// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 72, "Cùng một ngày, hai người gõ cửa cùng một văn phòng,"], [83, 110, "vì cùng một chiếc điện thoại."], [128, 197, "Ngày đó là 14 tháng Hai năm 1876."], [216, 261, "Đây là một cuộc chạy đua mà đến"], [261, 311, "nay người ta vẫn cãi nhau ai tới trước."], [330, 402, "Mình dựa vào trang Wikipedia về vụ tranh cãi này."], [418, 452, "Trang này tự ghi rằng nó"], [452, 485, "có thể có nghiên cứu gốc,"], [496, 552, "nên mình chỉ nêu những mốc nó kể rõ ràng."], [571, 666, "Hai nhân vật là Alexander Graham Bell và Elisha Gray."], [684, 736, "Cả hai đều đang tìm cách gửi nhiều tín"], [736, 788, "hiệu cùng lúc trên một sợi dây điện báo."], [806, 834, "Ngày 11 tháng Hai,"], [846, 912, "Gray vẽ sơ đồ một chiếc điện thoại vào sổ tay."], [929, 948, "Ba ngày sau,"], [955, 1013, "luật sư của Gray nộp lên văn phòng sáng chế"], [1013, 1072, "của Mỹ một tờ giấy kèm sơ đồ tương tự."], [1091, 1147, "Cũng ngày hôm đó, luật sư của Bell nộp đơn"], [1147, 1180, "xin sáng chế về điện báo,"], [1191, 1234, "trong đó có cả việc truyền tiếng nói."], [1252, 1302, "Hai tờ giấy, một ngày, một văn phòng."], [1321, 1370, "Nhưng đây là chi tiết nhiều người bỏ qua."], [1388, 1457, "Tờ giấy của Gray không phải đơn xin sáng chế."], [1476, 1504, "Nó là một \"caveat\","], [1510, 1573, "tạm hiểu là thông báo giữ chỗ cho một ý tưởng."], [1592, 1646, "Còn tờ của Bell là đơn xin sáng chế thật."], [1665, 1705, "Vì vậy, ngày 19 tháng Hai,"], [1716, 1757, "văn phòng hoãn đơn của Bell ba tháng"], [1757, 1803, "để Gray có thời gian nộp đơn đầy đủ."], [1822, 1883, "Nhưng sau đó một quan chức đã hủy việc hoãn này."], [1902, 1954, "Lý do: có vẻ như đơn của Bell đến"], [1954, 1993, "trước đơn của Gray khoảng hai giờ."], [2012, 2061, "Tuy vậy, chính trang này nói rằng điều"], [2061, 2092, "đó cũng còn bị tranh cãi."], [2111, 2170, "Bell được cấp bằng sáng chế ngày 7 tháng Ba."], [2188, 2213, "Và ngày 10 tháng Ba,"], [2220, 2258, "cả Bell lẫn người phụ tá đều"], [2258, 2329, "ghi vào sổ câu nói nổi tiếng: \"Watson, lại đây,"], [2338, 2355, "tôi muốn gặp anh\"."], [2374, 2423, "Còn chuyện ai đúng ai sai trong vụ này,"], [2431, 2482, "có người cáo buộc, có người bác bỏ,"], [2490, 2515, "và mình không kết luận."], [2533, 2586, "Điều mình muốn bạn nhớ là chi tiết nhỏ này."], [2604, 2643, "Một người nộp thông báo giữ chỗ,"], [2650, 2727, "một người nộp đơn xin sáng chế, trong cùng một ngày."], [2745, 2817, "Một tờ giấy, một ngày, có thể đổi cả lịch sử."], [2836, 2872, "Nếu bạn đứng ở quầy hôm đó,"], [2881, 2918, "bạn sẽ đóng dấu tờ nào trước?"]];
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
