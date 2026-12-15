// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 77, "Tối 24 tháng 12, siêu trăng lên to đùng!"], [94, 148, "Tí chạy ra sân, mắt sáng rỡ."], [167, 220, "Tí hô: tối nay trăng sát nóc nhà,"], [227, 253, "to bằng cái nia luôn!"], [269, 298, "Na bảo: khoan đã."], [317, 364, "Cậu đang gộp hai chuyện khác nhau làm một."], [381, 416, "Chuyện thứ nhất là siêu trăng."], [435, 484, "Chuyện thứ hai là ảo giác Mặt Trăng."], [504, 541, "Mặt Trăng quay quanh Trái Đất"], [541, 578, "theo một vòng hơi bầu dục."], [596, 641, "Nên có lúc gần, có lúc xa."], [658, 700, "Trăng tròn mà rơi đúng lúc"], [700, 741, "gần thì gọi là siêu trăng."], [758, 817, "Trăng tròn tháng 12 năm nay cách ta khoảng"], [817, 882, "ba trăm năm mươi sáu nghìn bảy trăm bốn mươi ki-lô-mét."], [901, 968, "Theo vài trang thiên văn, đây là lần gần nhất từ"], [968, 1004, "năm 2018."], [1022, 1059, "Trăng tròn đúng vào tám giờ hai"], [1059, 1119, "mươi tám sáng ngày 24, giờ Việt Nam."], [1135, 1173, "Nên tối 23 và tối"], [1173, 1217, "hai mươi bốn đều thấy trăng gần tròn."], [1237, 1282, "Vậy siêu trăng to hơn bao nhiêu?"], [1300, 1330, "Cơ quan vũ trụ Mỹ nói:"], [1340, 1457, "có thể to hơn tới 14%, và sáng hơn tới 30%."], [1476, 1537, "Nhưng đó là so với trăng tròn nhỏ nhất trong năm."], [1557, 1625, "Họ còn nói, bằng mắt thường khó mà nhận ra."], [1645, 1653, "Tí xìu xuống:"], [1664, 1728, "vậy là chỉ to hơn một chút thôi hả?"], [1746, 1769, "Ừ, một chút thôi."], [1787, 1800, "Tí cãi:"], [1806, 1861, "nhưng trăng sát chân trời rõ ràng to đùng mà!"], [1879, 1910, "Đó là chuyện thứ hai."], [1928, 1987, "Trăng sát chân trời thật ra không hề to lên."], [2006, 2048, "Chụp hai tấm ảnh cùng độ phóng,"], [2055, 2101, "lúc trăng thấp và lúc trăng cao."], [2120, 2170, "Bề ngang của trăng ở hai tấm bằng nhau."], [2191, 2231, "Và chuyện này xảy ra mỗi tháng,"], [2239, 2266, "không cần đợi siêu trăng."], [2285, 2332, "Trăng thấy to là do cái đầu của mình,"], [2338, 2365, "không phải do trăng."], [2384, 2417, "Giờ làm một trò thử nhé."], [2436, 2495, "Khi trăng vừa nhô lên, đưa thẳng một tay ra."], [2512, 2568, "Rồi dùng đầu ngón tay út che trăng lại."], [2586, 2634, "Đợi trăng lên cao, che lần nữa."], [2655, 2710, "Tí thử, và ngón tay che vừa y như nhau."], [2730, 2782, "Cơ quan vũ trụ Mỹ cũng nói móng"], [2782, 2833, "tay và Mặt Trăng to xấp xỉ nhau."], [2852, 2905, "Cách khác: nhìn trăng qua một cái ống giấy."], [2923, 2951, "Trăng sẽ nhỏ lại ngay."], [2970, 3031, "Vậy vì sao não ta bị lừa?"], [3047, 3068, "Có một giả thuyết:"], [3077, 3143, "cây cối và nhà cửa làm não tưởng trăng ở xa."], [3161, 3205, "Mà vật ở xa mà vẫn to chừng"], [3205, 3249, "đó thì não nghĩ nó phải khổng lồ."], [3267, 3312, "Giống hai thanh bằng nhau trên đường ray,"], [3326, 3367, "thanh nào ở xa trông dài hơn."], [3386, 3418, "Nhưng phi hành gia ngoài không"], [3418, 3451, "gian cũng thấy ảo giác này."], [3469, 3514, "Họ làm gì có cây hay nhà nào."], [3531, 3579, "Nên cơ quan vũ trụ Mỹ nói là"], [3579, 3627, "vẫn chưa có lời giải thích trọn vẹn."], [3644, 3665, "Vậy tóm lại."], [3688, 3758, "Siêu trăng: to hơn thật, nhưng chỉ chút xíu."], [3776, 3829, "Trăng sát chân trời to đùng: ảo giác,"], [3838, 3869, "đêm trăng nào cũng có."], [3888, 3929, "Còn bạn, tối nay che thử,"], [3935, 3979, "ngón tay út của bạn che vừa hay thừa?"], [3997, 4060, "Tí rút điện thoại ra, chụp trăng to nhất đời."], [4078, 4149, "Xem lại ảnh, trăng chỉ là một chấm bé tí."], [4167, 4220, "Na bảo: máy ảnh đâu có bị ảo giác."], [4237, 4304, "Tí giơ ngón tay lên, che gọn cả mặt trăng."], [4323, 4348, "Rồi hạ tay xuống."], [4366, 4389, "Trăng lại to đùng."], [4405, 4461, "Tí thở dài: cái đầu tớ không chịu nghe."]];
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
