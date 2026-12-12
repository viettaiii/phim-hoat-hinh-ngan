// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 66, "Lớp bạn có 23 người."], [114, 201, "Cược không: ít nhất hai người trùng ngày sinh!"], [232, 296, "Một năm có 365 ngày."], [341, 411, "23 người nghe ít quá, đúng không?"], [447, 537, "Nhiều người đoán khả năng trùng chỉ khoảng 5 phần trăm."], [580, 626, "Nhưng sự thật là,"], [648, 724, "khả năng đó cao hơn 50 phần trăm."], [772, 791, "Thử đoán nhé."], [816, 861, "Cần bao nhiêu người thì khả"], [862, 922, "năng trùng ngày sinh vượt một nửa?"], [957, 988, "Nghĩ trong 3 giây."], [1013, 1022, "Một."], [1053, 1065, "Hai."], [1095, 1105, "Ba."], [1149, 1224, "Đáp án là 23 người."], [1256, 1294, "Vì sao ta đoán sai?"], [1322, 1416, "Vì ta hay nghĩ: có ai trùng với mình không?"], [1452, 1544, "Khi đó chỉ có 22 cặp cần xét."], [1564, 1591, "Khả năng thấp thật."], [1632, 1671, "Nhưng câu hỏi thật là:"], [1693, 1754, "có hai người nào đó trùng nhau không?"], [1795, 1875, "Lúc này phải xét mọi cặp có thể ghép."], [1913, 1970, "23 người tạo ra hai"], [1971, 2037, "trăm năm mươi ba cặp khác nhau."], [2068, 2152, "Mỗi cặp là một lần quay số may rủi."], [2185, 2285, "Quay 253 lần, trùng đâu còn hiếm."], [2321, 2421, "Cách tính dễ hơn là tính khả năng không ai trùng."], [2450, 2529, "Nhân dần lên đến người thứ 23,"], [2555, 2671, "khả năng không ai trùng chỉ còn khoảng 49 phần trăm."], [2700, 2831, "Nghĩa là khả năng có trùng là khoảng 51 phần trăm."], [2884, 3017, "Tăng lên 57 người, khả năng này vượt 99 phần trăm."], [3052, 3155, "Hiện tượng này gọi là nghịch lý ngày sinh."], [3193, 3291, "Gọi là nghịch lý, vì kết quả trái với trực giác,"], [3309, 3370, "chứ phép tính không hề sai."], [3404, 3491, "Nhưng nếu đổi câu hỏi thì mọi thứ đổi khác."], [3528, 3607, "Muốn có người trùng đúng ngày sinh của riêng bạn,"], [3622, 3707, "thì cần bao nhiêu người để đạt khả năng một nửa?"], [3747, 3890, "Không phải 23, mà là 253 người."], [3927, 4026, "Vì lúc này chỉ có một cặp cần xét cho mỗi người,"], [4046, 4089, "là cặp có bạn."], [4134, 4182, "Cùng là chuyện trùng ngày sinh,"], [4199, 4290, "nhưng trùng với ai đó khác xa trùng với mình."], [4346, 4370, "Lưu ý nhỏ:"], [4392, 4471, "cách tính này coi ngày sinh phân bố đều."], [4497, 4544, "Thực tế hơi lệch một chút,"], [4562, 4624, "nhưng kết quả vẫn gần như vậy."], [4667, 4773, "Lần sau ở một buổi họp lớp hay một đội bóng,"], [4788, 4816, "bạn thử hỏi xem."], [4849, 4925, "Rất có thể có hai người cùng ngày sinh,"], [4939, 4976, "mà chưa ai biết."], [5024, 5085, "Trực giác của ta giỏi nhiều thứ,"], [5104, 5162, "nhưng đếm cặp thì không."]];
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
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * (LAND ? 80 : 88);
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
