// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 28, "Na búng tay một cái."], [37, 46, "Tách!"], [59, 97, "Bài này tớ biết rồi, chắc nịch."], [115, 134, "Tí đọc đề."], [152, 229, "Cây vợt và quả bóng giá tổng cộng 110.000đ."], [246, 304, "Cây vợt đắt hơn quả bóng đúng 100.000đ."], [322, 366, "Hỏi: quả bóng giá bao nhiêu?"], [384, 444, "Na đáp ngay, chưa tới hai giây: 10.000đ!"], [462, 518, "Rồi Na xoay cây bút, vẻ rất đắc ý."], [536, 577, "Tí nhìn Na, rồi nhìn tờ đề."], [594, 605, "Khoan đã."], [623, 648, "Thử viết ra giấy nào."], [666, 757, "Tí viết: nếu quả bóng 10.000đ, thì cây vợt hơn 100.000đ,"], [764, 795, "tức là 110.000đ."], [813, 861, "Cộng hai món lại thành 120.000đ."], [880, 942, "Mà đề nói tổng chỉ có 110.000đ."], [960, 1021, "Na chớp mắt: ơ, thế là sai à?"], [1040, 1058, "Nghe thì đúng mà!"], [1075, 1137, "Tí gật đầu: nghe đúng, nên mới là cái bẫy."], [1154, 1193, "Cách tính đúng chỉ cần vài bước."], [1210, 1257, "Gọi giá quả bóng là một phần."], [1276, 1336, "Cây vợt là một phần, cộng thêm 100.000đ."], [1353, 1457, "Hai món cộng lại là hai phần, cộng 100.000đ, bằng 110.000đ."], [1474, 1541, "Bớt 100.000đ đi, còn hai phần bằng 10.000đ."], [1560, 1594, "Vậy một phần là 5.000đ."], [1614, 1686, "Quả bóng 5.000đ, cây vợt 105.000đ."], [1706, 1779, "Cộng lại đúng 110.000đ, hơn nhau đúng 100.000đ."], [1796, 1843, "Na vỗ trán: ra là vậy."], [1859, 1892, "Sao tớ lại nhầm nhanh thế?"], [1909, 1951, "Tí chỉ vào con số trên đề."], [1971, 2064, "110.000đ tách thành 100.000đ và 10.000đ nghe vừa đẹp vừa gọn."], [2084, 2130, "Câu trả lời 10.000đ nảy ra đầu tiên,"], [2139, 2173, "và đầu óc thấy vậy là đủ."], [2191, 2225, "Năm 2005,"], [2235, 2341, "nhà nghiên cứu Frederick đưa nó vào một bài kiểm tra chỉ có ba câu."], [2359, 2423, "Người ta gọi đó là bài kiểm tra phản xạ nhận thức."], [2441, 2497, "Câu nào cũng có một đáp án nảy ra trước,"], [2497, 2525, "nghe thuận tai nhưng sai."], [2544, 2575, "Với cây vợt và quả bóng,"], [2585, 2637, "đáp án nảy ra trước thường là mười,"], [2645, 2679, "trong đề gốc tính bằng xu."], [2698, 2726, "Đáp án đúng là năm."], [2745, 2792, "Nhầm một câu không có nghĩa là kém."], [2809, 2893, "Người ta còn tranh cãi xem bài kiểm tra này đo được đúng thứ gì."], [2912, 2971, "Nên đừng dùng nó để so ai thông minh hơn ai."], [2989, 3023, "Mẹo của Tí thì rất rẻ."], [3041, 3102, "Gặp câu hỏi nghe dễ quá, dừng mười giây,"], [3108, 3125, "viết ra giấy."], [3142, 3191, "Na hào hứng: ra thêm câu nữa đi!"], [3209, 3259, "Tí đọc câu thứ hai trong bài kiểm tra ấy."], [3276, 3334, "Năm cái máy làm năm món đồ hết năm phút."], [3352, 3421, "Vậy một trăm cái máy làm một trăm món đồ hết bao lâu?"], [3438, 3473, "Tí búng tay một cái."], [3490, 3495, "Tách!"], [3495, 3520, "Một trăm phút, chắc nịch!"], [3537, 3593, "Na nhìn Tí, mỉm cười, đặt cây bút xuống."], [3609, 3627, "Từ từ đã."], [3647, 3673, "Thử viết ra giấy nào."], [3691, 3751, "Tí viết: một cái máy làm một món hết năm phút."], [3769, 3839, "Vậy một trăm cái máy làm một trăm món,"], [3859, 3862, "vẫn năm phút."], [3872, 3922, "Tí tái mặt: tớ vừa búng tay xong mà."], [3939, 3979, "Lần này người nói câu đó là Na:"], [3984, 4010, "thử viết ra giấy nào."]];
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
