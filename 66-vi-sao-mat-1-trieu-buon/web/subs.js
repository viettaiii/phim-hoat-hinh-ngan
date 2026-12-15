// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 56, "Sáng nay, Tí trúng thưởng một triệu."], [72, 102, "Tí vui được đúng mười phút."], [122, 169, "Chiều đến, Tí đánh rơi một triệu."], [188, 217, "Tí buồn tới tận khuya."], [233, 291, "Na bảo: tiền được, tiền mất, coi như huề."], [310, 388, "Tí gào lên: ví thì huề, chứ lòng tớ không huề!"], [406, 433, "Vì sao lại lệch thế?"], [450, 470, "Thử một trò nhé."], [487, 505, "Tung đồng xu."], [525, 569, "Sấp, bạn mất 100.000 đồng."], [588, 626, "Ngửa, bạn được một số tiền."], [643, 699, "Ngửa phải được bao nhiêu thì bạn mới chịu chơi?"], [716, 754, "Chọn đi: A, 110 nghìn."], [766, 792, "B, hai trăm trở lên."], [811, 886, "Tính toán khô khan thì chỉ cần hơn một trăm là đã có lời."], [904, 947, "Vậy mà Tí đòi tận hai trăm."], [963, 1017, "Nếu bạn cũng chọn B, bạn không lạ đâu."], [1035, 1068, "Năm 1979,"], [1078, 1162, "hai nhà tâm lý Kahneman và Tversky mô tả chuyện này."], [1178, 1232, "Họ nói cái mất thường đè nặng hơn cái được."], [1250, 1295, "Tên của nó là ác cảm mất mát."], [1314, 1357, "Cứ tưởng tượng một cái cân trong đầu."], [1377, 1424, "Đĩa bên này là một triệu nhặt được."], [1443, 1489, "Đĩa bên kia là một triệu đánh rơi."], [1507, 1574, "Cùng số tiền, mà đĩa mất lại chìm xuống."], [1591, 1623, "Gần đây có người thử lại."], [1643, 1683, "Hơn 4.000 người ở 19 nước,"], [1697, 1744, "trả lời các câu hỏi giống năm xưa."], [1764, 1806, "Phần lớn kết quả cũ vẫn hiện ra,"], [1816, 1843, "dù có chỗ yếu hơn."], [1861, 1947, "Một nhóm khác gom 607 ước tính từ nhiều nghiên cứu."], [1964, 2028, "Tính trung bình, cái mất nặng gần gấp đôi cái được."], [2046, 2124, "Tí đắc ý: thấy chưa, tớ buồn là có khoa học!"], [2148, 2166, "Khoan."], [2185, 2206, "Na lật trang tiếp."], [2224, 2318, "Năm 2018, Gal và Rucker viết một bài phản biện."], [2337, 2380, "Họ cho rằng bằng chứng chưa đủ"], [2380, 2425, "để nói mất lúc nào cũng nặng hơn được."], [2445, 2491, "Có khi ta đứng yên chỉ vì ngại đổi,"], [2496, 2524, "chứ chưa chắc vì sợ mất."], [2542, 2602, "Cũng có nhóm ước tính con số nhỏ hơn nhiều."], [2622, 2662, "Các nhà khoa học vẫn còn cãi."], [2676, 2741, "Điều nói được là: nhiều khi mất làm ta đau hơn,"], [2745, 2807, "nhưng mạnh hay yếu còn tùy người, tùy tiền,"], [2812, 2826, "tùy hoàn cảnh."], [2849, 2893, "Con số gấp đôi không phải định luật."], [2912, 2939, "Vậy dùng nó thế nào?"], [2955, 2996, "Trước khi quyết một việc vì sợ mất,"], [3007, 3031, "hãy lật câu hỏi lại."], [3050, 3087, "Nếu chưa có món đó trong tay,"], [3096, 3145, "mình có muốn lấy nó với cái giá này không?"], [3164, 3220, "Mất một món nhỏ, cứ cho mình buồn một lúc."], [3237, 3287, "Rồi đặt nó cạnh những thứ mình vẫn còn."], [3306, 3339, "Cái cân sẽ bớt nghiêng."], [3354, 3365, "Còn bạn,"], [3374, 3425, "món gì bạn mất đã lâu mà giờ vẫn tiếc?"], [3441, 3478, "Tí hít một hơi thật sâu."], [3495, 3549, "Từ nay được hay mất, tớ đều bình thản."], [3568, 3582, "Na gật đầu,"], [3592, 3642, "rồi ăn luôn miếng bánh cuối cùng của Tí."], [3660, 3699, "Tí bình thản được đúng một giây."]];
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
