// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 43, "Nghĩ một con số từ một đến mười."], [51, 87, "Nghĩ trong đầu thôi, đừng nói ra."], [107, 152, "Mình sẽ đoán trước số của bạn."], [176, 231, "Và nhiều khả năng, mình đoán đúng."], [253, 266, "Chọn đi."], [276, 290, "Mình chờ."], [307, 314, "Một."], [339, 351, "Hai."], [371, 382, "Ba."], [553, 571, "Xong rồi chứ?"], [583, 644, "Số của bạn là... bảy."], [670, 709, "Nếu đúng thì bạn đừng sợ,"], [718, 753, "mình không đọc được suy nghĩ."], [768, 842, "Còn nếu sai thì bạn thuộc nhóm người hiếm hơn."], [864, 900, "Trong rất nhiều cuộc khảo sát,"], [913, 985, "khi được yêu cầu chọn một số từ một đến mười,"], [996, 1067, "số bảy luôn là số được chọn nhiều nhất."], [1090, 1172, "Không phải ai cũng chọn bảy, nhưng bảy thường đứng đầu."], [1195, 1216, "Thử lần hai."], [1232, 1304, "Lần này, chọn một số có hai chữ số,"], [1315, 1358, "từ 10 đến 50,"], [1373, 1459, "nhưng hai chữ số phải khác nhau và đều là số lẻ."], [1476, 1484, "Một."], [1505, 1517, "Hai."], [1539, 1548, "Ba."], [1759, 1810, "Có phải là 37 không?"], [1830, 1897, "Con số 37 cũng hay xuất hiện nhiều bất"], [1898, 1974, "thường khi người ta được bảo chọn một số ngẫu nhiên."], [1991, 2019, "Vậy tại sao lại thế?"], [2036, 2085, "Vì khi được bảo chọn ngẫu nhiên,"], [2095, 2180, "não bạn tự tránh những số trông có vẻ có quy luật."], [2198, 2259, "Số một và số mười nằm ở hai đầu,"], [2270, 2312, "nghe như quá dễ đoán."], [2326, 2423, "Số chẵn thì nghe có vẻ đều đặn, quá ngay ngắn."], [2436, 2516, "Số năm ở ngay giữa, cũng thấy quá hiển nhiên."], [2534, 2572, "Còn số bảy thì sao?"], [2588, 2682, "Nó lẻ, nó không nằm ở giữa, không nằm ở đầu."], [2695, 2739, "Nó cảm giác như ngẫu nhiên nhất."], [2755, 2841, "Mà chính cảm giác đó khiến nó thành dễ đoán."], [2860, 2949, "Nói cách khác, con người chọn ngẫu nhiên rất tệ."], [2966, 3005, "Ta nghĩ mình đang tung xúc xắc,"], [3019, 3089, "nhưng thật ra ta đang chọn theo thói quen."], [3104, 3162, "Cho nên máy tính không dựa vào cảm"], [3163, 3235, "giác của con người để tạo số ngẫu nhiên."], [3250, 3288, "Nó dùng những cách khác hẳn."], [3307, 3335, "Giờ đến lượt bạn."], [3350, 3377, "Nếu mình đoán sai,"], [3386, 3442, "hãy cho mình biết bạn đã chọn số mấy."], [3462, 3527, "Vì người chọn ra một con số kỳ lạ,"], [3537, 3607, "mới thật sự là người ngẫu nhiên."]];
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
