// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 42, "Có người vừa mời bạn đi ăn cưới."], [52, 102, "Vấn đề là người đó không biết mình đã mời."], [121, 151, "Nghe vô lý đúng không?"], [159, 191, "Nhưng đây là chuyện có thật."], [208, 250, "Theo cảnh báo của Công an xã Đức Hợp,"], [260, 319, "đăng trên Cổng thông tin Công an tỉnh Hưng Yên ngày"], [319, 448, "17/10/2026, có kiểu lừa gắn với thiệp cưới online."], [467, 519, "Bạn nhận được một tin nhắn từ người quen."], [536, 605, "Kèm theo là thiệp mời cưới, thường là một đường link."], [624, 675, "Bạn thấy đúng tên bạn bè, đúng ảnh đại diện,"], [680, 717, "thậm chí đúng giọng nói chuyện."], [735, 753, "Bạn tin ngay,"], [763, 814, "vì người gửi là người bạn đã biết từ lâu."], [832, 892, "Nhưng người gửi đó có thể đang không cầm điện thoại."], [913, 947, "Có khả năng kẻ xấu đã"], [947, 981, "chiếm quyền tài khoản của họ,"], [991, 1051, "hoặc tạo hẳn một tài khoản giả mạo người đó."], [1069, 1117, "Rồi chúng dùng tài khoản ấy để nhắn"], [1117, 1164, "cho những người trong danh sách bạn bè."], [1183, 1214, "Vì sao cách này hiệu quả?"], [1232, 1277, "Vì chúng ta không đề phòng người quen."], [1294, 1326, "Ai cũng cảnh giác với số lạ."], [1335, 1365, "Nhưng một tin từ bạn thân,"], [1373, 1420, "mà lại là chuyện vui như đám cưới,"], [1432, 1476, "thì tay bấm trước khi đầu kịp nghĩ."], [1495, 1546, "Thiệp mời cưới vốn hay gửi qua tin nhắn,"], [1554, 1587, "nên một đường link trong đó"], [1587, 1620, "dễ trông như chuyện bình thường."], [1638, 1661, "Vậy bạn làm gì?"], [1680, 1738, "Cách đơn giản nhất: gọi điện cho người gửi."], [1755, 1815, "Không nhắn lại, vì nếu tài khoản bị chiếm thì"], [1815, 1854, "người trả lời có thể là kẻ xấu."], [1873, 1926, "Gọi bằng số điện thoại bạn đã lưu từ trước,"], [1938, 1956, "hỏi một câu:"], [1961, 2005, "có phải bạn vừa gửi thiệp cho mình không?"], [2024, 2085, "Nếu người đó ngạc nhiên, thì đừng bấm vào đường link."], [2102, 2125, "Nếu lỡ bấm rồi,"], [2131, 2180, "đừng nhập mật khẩu hay mã xác thực nào."], [2197, 2263, "Và nếu bạn đã nhập, hãy đổi mật khẩu ngay,"], [2274, 2318, "rồi báo cho người quen biết là tài"], [2318, 2367, "khoản của họ có thể đang bị lợi dụng."], [2385, 2429, "Còn nếu bạn thật sự sắp cưới,"], [2429, 2460, "có một việc nên làm."], [2478, 2530, "Nhắn thiệp online kèm thêm một câu bình thường,"], [2539, 2585, "đúng kiểu hai người hay nói với nhau."], [2604, 2659, "Hoặc gọi điện báo trước: lát mình gửi thiệp,"], [2666, 2689, "bạn nhớ nhận nhé."], [2708, 2728, "Một cuộc gọi ngắn,"], [2735, 2780, "đổi lại cả hai bên đều yên tâm."], [2796, 2865, "Một tấm thiệp cưới thật thì nên làm người ta vui,"], [2874, 2922, "chứ không nên làm người ta mất tài khoản."], [2940, 2986, "Bạn có dám gọi lại hỏi người gửi,"], [2999, 3047, "trước khi bấm vào thiệp cưới của họ không?"]];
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
