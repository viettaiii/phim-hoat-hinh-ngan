// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 34, "Bạn có bao giờ thấy mình"], [34, 67, "làm việc gì đó rất giỏi,"], [76, 130, "cho đến khi gặp một người thật sự giỏi chưa?"], [147, 200, "Hôm nay mình kể về một hiệu ứng nổi tiếng,"], [207, 235, "nhưng hay bị hiểu sai."], [253, 298, "Đó là hiệu ứng Dunning-Kruger."], [314, 403, "Năm 1999, hai nhà tâm lý học là"], [403, 454, "Justin Kruger và David Dunning cho sinh"], [454, 498, "viên làm các bài kiểm tra"], [498, 549, "về ngữ pháp và tư duy logic."], [568, 592, "Sau đó họ hỏi:"], [601, 658, "bạn nghĩ mình xếp thứ mấy so với mọi người?"], [676, 717, "Kết quả khiến nhiều người bất ngờ."], [735, 773, "Nhóm điểm thấp nhất thường tự đánh"], [773, 816, "giá mình cao hơn thực tế khá nhiều."], [835, 868, "Còn nhóm điểm cao thì lại"], [868, 907, "đánh giá mình thấp hơn một chút."], [923, 943, "Vì sao lại vậy?"], [961, 1023, "Họ giải thích: muốn nhận ra mình làm sai,"], [1030, 1078, "đôi khi ta cần chính kỹ năng đó."], [1096, 1120, "Giờ thử cùng mình nhé."], [1139, 1203, "Nghĩ về một việc, như nấu ăn hay lái xe."], [1214, 1255, "Tự chấm điểm mình từ 1 đến 10."], [1271, 1304, "Mình im lặng 4 giây."], [1443, 1458, "Xong rồi."], [1477, 1501, "Bạn chấm bao nhiêu?"], [1510, 1560, "Nhớ con số đó, lát nữa mình quay lại."], [1578, 1623, "Giờ nói về điều hay bị hiểu sai."], [1641, 1706, "Nhiều người bảo: người dốt thì tự tin hơn người giỏi."], [1724, 1758, "Câu đó không đúng."], [1777, 1804, "Nghiên cứu không nói vậy."], [1823, 1863, "Họ chỉ cho thấy người điểm thấp"], [1863, 1903, "tự chấm cao hơn mức họ đạt."], [1922, 1970, "Và đừng dán nhãn ai là ngu."], [1983, 2023, "Ai cũng có lúc tự đánh giá lệch."], [2040, 2102, "Chưa hết, phần này còn tranh cãi."], [2120, 2168, "Một số nhà nghiên cứu cho rằng phần"], [2168, 2223, "lớn hiệu ứng đến từ cách tính số liệu."], [2242, 2279, "Gọi là hồi quy về trung bình:"], [2290, 2329, "đo điểm luôn có chút may rủi,"], [2339, 2401, "nên người điểm thấp dễ tự chấm cao hơn điểm thật."], [2419, 2442, "Nên mình nói thẳng:"], [2452, 2497, "mức độ của nó vẫn còn tranh cãi."], [2517, 2535, "Vậy làm sao?"], [2552, 2586, "Cách 1: hỏi người khác."], [2596, 2648, "Nhờ họ nhận xét thật lòng, rồi lắng nghe."], [2666, 2691, "Cách 2: học thêm."], [2709, 2754, "Quay lại con số bạn chấm lúc nãy."], [2772, 2812, "Thử hỏi một người bạn tin tưởng:"], [2822, 2848, "bạn chấm mình mấy điểm?"], [2867, 2890, "Đừng sợ chênh lệch."], [2900, 2924, "Nó là thông tin."], [2942, 3005, "Muốn biết mình giỏi đến đâu, đừng chỉ hỏi chính mình."]];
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
