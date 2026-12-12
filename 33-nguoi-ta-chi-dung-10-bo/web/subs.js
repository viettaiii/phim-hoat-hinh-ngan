// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[4, 62, "Con người chỉ dùng 10% bộ não."], [84, 103, "Đúng hay sai?"], [144, 206, "Bạn nghe câu này ở đâu đó rồi, đúng không?"], [242, 307, "Hôm nay mình hỏi bạn một câu thôi."], [330, 384, "Chọn đúng, hoặc chọn sai."], [429, 486, "Mình im lặng 5 giây để bạn chọn."], [515, 536, "Bạn cứ chọn đi."], [686, 705, "Xong rồi."], [716, 763, "Đáp án là: sai."], [805, 859, "Đây là quan niệm sai rất phổ biến."], [881, 895, "Vì sao?"], [938, 1006, "Trước hết, hãy nhìn những bức ảnh chụp não."], [1032, 1055, "Kết quả là gì?"], [1088, 1109, "Trong một ngày,"], [1123, 1195, "gần như vùng nào của não cũng có lúc hoạt động."], [1233, 1295, "Thứ hai, hãy nghĩ đến năng lượng."], [1324, 1387, "Não chỉ nặng khoảng 2% cơ thể."], [1415, 1488, "Nhưng nó dùng khoảng 20% năng lượng."], [1523, 1584, "Nếu 90% của nó là thừa,"], [1606, 1653, "cơ thể đã bỏ nó từ lâu."], [1696, 1758, "Thứ ba, là chuyện tiến hóa."], [1788, 1865, "Thứ không dùng thường nhỏ dần qua nhiều đời."], [1899, 1983, "Nhưng não người ngày càng lớn và phức tạp."], [2030, 2090, "Thứ tư, là chuyện tổn thương."], [2125, 2179, "Nếu chỉ 10% là quan trọng,"], [2202, 2279, "thì hỏng 90% còn lại sẽ không sao."], [2318, 2353, "Nhưng thực tế thì khác."], [2386, 2437, "Chỉ một vùng nhỏ bị tổn thương,"], [2457, 2496, "ví dụ do đột quỵ,"], [2526, 2624, "cũng có thể làm người ta khó nói hay khó cử động."], [2669, 2732, "Nghe đến đây, có thể bạn thắc mắc."], [2765, 2843, "Vậy cả não cùng chạy hết công suất một lúc sao?"], [2880, 2895, "Cũng không."], [2929, 2966, "Nếu mọi tế bào thần kinh"], [2967, 3010, "cùng bắn tín hiệu một lúc,"], [3032, 3084, "thì đó không phải là thiên tài."], [3110, 3153, "Đó là cơn co giật."], [3194, 3288, "Não làm việc theo từng nhóm, tùy việc bạn đang làm."], [3328, 3378, "Vậy con số này từ đâu ra?"], [3406, 3444, "Không ai biết chắc nguồn gốc."], [3473, 3521, "Nhưng nó rất dễ lan truyền,"], [3541, 3590, "vì cho ta cảm giác mình còn"], [3591, 3648, "cả một kho báu chưa khai thác."], [3685, 3766, "Phim ảnh và sách tự lực cũng hay dùng câu này."], [3800, 3873, "Nhưng sự thật cũng có điều đáng giá."], [3910, 3984, "Bạn đang dùng toàn bộ bộ não của mình rồi."], [4016, 4100, "Việc cần làm là chăm sóc cho cả bộ não:"], [4122, 4221, "ngủ đủ, vận động, học điều mới."], [4253, 4321, "Vậy nên lần sau ai đó nói với bạn:"], [4343, 4398, "bạn mới dùng 10% bộ não,"], [4425, 4537, "hãy mỉm cười và hỏi lại: bằng chứng ở đâu?"], [4579, 4679, "Còn bây giờ, lúc nãy bạn chọn đúng hay sai?"], [4716, 4797, "Nếu bạn chọn sai, bạn đã đúng rồi đó."]];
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
