// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 27, "Tết còn chưa đến,"], [30, 82, "vậy sao trong đầu bạn nó sắp hết rồi?"], [100, 128, "Tí mở lịch đếm ngược và"], [128, 156, "thở dài một hơi thật to."], [175, 207, "Vẫn còn mấy chục ngày nữa"], [207, 239, "mới được nghỉ Tết cơ đấy."], [258, 323, "Vậy mà Tí đã lo nghỉ Tết vèo một cái là xong."], [339, 367, "Chờ thì dài lê thê,"], [375, 407, "còn vui thì ngắn như chớp mắt."], [428, 461, "Na bảo cảm giác kỳ lạ"], [461, 500, "ấy đã có người đem ra đo."], [520, 550, "Đó là một nhóm nghiên cứu"], [550, 581, "về tâm lý người tiêu dùng."], [600, 636, "Họ hỏi hơn 500 người ngay"], [636, 671, "trước một kỳ lễ lớn ở Mỹ."], [689, 719, "Lễ ấy là Lễ Tạ Ơn,"], [727, 766, "dịp cả nhà quây quần ăn uống."], [784, 826, "Người thì được hỏi về lúc chờ,"], [826, 855, "người về chính kỳ lễ."], [874, 909, "Ai càng mong lễ vui thì"], [909, 944, "càng thấy thời gian chờ dài."], [963, 985, "Còn về kỳ lễ,"], [988, 1034, "ai càng mong lại càng thấy nó ngắn."], [1052, 1079, "Nhưng đấy mới là liên hệ,"], [1089, 1135, "chưa nói được cái nào gây ra cái nào."], [1155, 1221, "Vậy nên họ làm thêm thí nghiệm với hơn 400 người."], [1240, 1304, "Mỗi người được bảo hãy nghĩ về cuối tuần sắp tới."], [1322, 1372, "Nhóm thì nghĩ cuối tuần sẽ rất vui,"], [1379, 1404, "nhóm thì rất tệ."], [1421, 1483, "Có nhóm chỉ nghĩ đó là một cuối tuần bình thường."], [1502, 1543, "Rồi họ chấm xem lúc bắt đầu"], [1543, 1584, "và kết thúc cách mình bao xa."], [1603, 1636, "Cuối tuần vui bị cảm thấy"], [1636, 1669, "là còn lâu mới bắt đầu."], [1687, 1757, "Còn cuối tuần tệ thì như đã đứng ngay trước cửa."], [1776, 1807, "Lạ nhất là điểm đầu và"], [1807, 1838, "điểm cuối của cuối tuần vui."], [1858, 1918, "Hai điểm ấy được chấm xa gần như bằng hệt nhau."], [1938, 1973, "Nghĩa là trong đầu người ta,"], [1973, 2020, "niềm vui gần như không dài tí nào."], [2037, 2077, "Gần một nửa nhóm ấy chấm điểm"], [2077, 2116, "cuối không hề xa hơn điểm đầu."], [2134, 2166, "Hỏi thẳng nó dài bao lâu,"], [2176, 2212, "người ta vẫn không đáp bằng không."], [2231, 2290, "Vậy chuyện gì đang xảy ra trong đầu chúng ta?"], [2309, 2342, "Nhóm nghiên cứu chỉ vào một"], [2342, 2375, "câu mà ai cũng thuộc lòng."], [2394, 2450, "Đó là câu khi vui thì thời gian trôi rất nhanh."], [2469, 2501, "Ta đem câu ấy áp vào"], [2501, 2532, "cả những ngày chưa hề đến."], [2551, 2586, "Đã tin ngày vui trôi nhanh,"], [2595, 2627, "ta thấy ngày chờ như bò."], [2646, 2690, "Họ còn thử bằng hai đoạn phim ngắn,"], [2697, 2717, "mỗi đoạn 5 phút."], [2736, 2773, "Người xem được báo trước đoạn"], [2773, 2817, "thứ hai rất hài hoặc rất chán."], [2835, 2869, "Ai chờ đoạn hài thì đoán"], [2869, 2903, "đoạn đầu sẽ lê thê hơn."], [2922, 2994, "Họ cũng đoán đoạn hài phía sau sẽ qua nhanh hơn."], [3011, 3054, "Ai càng tin câu vui thì chóng qua,"], [3061, 3083, "chênh lệch càng lớn."], [3101, 3159, "Nhưng nhớ nhé, đây là cảm giác đoán trước,"], [3164, 3187, "không phải đồng hồ."], [3206, 3240, "Các thí nghiệm này cũng không"], [3240, 3274, "hỏi ai về Tết Việt Nam."], [3292, 3361, "Dù vậy, Tí thấy mình giống hệt những người trong đó."], [3377, 3435, "Tết năm nào chưa đến, Tí đã tiếc ngày mùng ba."], [3454, 3514, "Na khuyên Tí đừng ngồi đếm mãi điểm bắt đầu nữa."], [3533, 3590, "Hãy nghĩ xem mỗi ngày nghỉ mình muốn làm việc gì."], [3609, 3645, "Mùng một thăm bà, mùng hai rủ bạn,"], [3653, 3675, "mùng ba ngủ nướng."], [3693, 3728, "Lời khuyên này là của Na,"], [3734, 3778, "chưa thí nghiệm nào ở trên kiểm tra."], [3798, 3856, "Tí cầm bút hí hoáy viết kín cả một tờ giấy."], [3872, 3912, "Viết xong, Tí ngẩng lên,"], [3918, 3953, "mặt buồn thiu như vừa hết Tết."], [3972, 4007, "Tí bảo mới lên kế hoạch"], [4007, 4048, "mà đã thấy hết mùng ba rồi."]];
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
