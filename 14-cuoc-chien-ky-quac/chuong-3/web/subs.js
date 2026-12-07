// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 78, "Mỹ và Anh từng suýt đánh nhau vì một con lợn."], [91, 121, "Chuyện thật trăm phần trăm."], [136, 185, "Năm 1859,"], [193, 272, "ngoài khơi bờ tây Bắc Mỹ có hòn đảo San Juan."], [285, 342, "Đảo đẹp, đất tốt, cá nhiều."], [356, 386, "Và có một vấn đề:"], [398, 438, "không ai biết nó thuộc về ai."], [452, 513, "Hiệp ước chia biên giới viết mơ hồ quá,"], [522, 589, "nên Mỹ bảo của Mỹ, Anh bảo của Anh."], [601, 681, "Hai bên cùng sống chung trên đảo, mặt nặng mày nhẹ."], [695, 747, "Người Anh có một công ty chăn nuôi lớn."], [755, 814, "Người Mỹ thì lẻ tẻ kéo đến lập trại."], [827, 901, "Trong số đó có anh nông dân Lyman Cutlar,"], [909, 940, "trồng một vườn khoai tây."], [953, 987, "Một buổi sáng tháng sáu,"], [993, 1046, "anh bước ra vườn và chết lặng."], [1061, 1143, "Một con lợn to đùng đang ủi khoai, nhai ngon lành!"], [1154, 1195, "Lợn này là của công ty Anh,"], [1201, 1239, "do ông Griffin quản lý."], [1250, 1314, "Anh Cutlar nóng máu, vớ ngay khẩu súng."], [1322, 1330, "Đoàng!"], [1344, 1404, "Con lợn từ giã vườn khoai mãi mãi."], [1419, 1435, "Bình tĩnh lại,"], [1445, 1508, "anh sang xin lỗi và đề nghị đền mười đô."], [1519, 1618, "Ông Griffin lắc đầu: lợn giống quý đấy, một trăm đô!"], [1629, 1685, "Anh Cutlar cho rằng với giá đó thì"], [1686, 1736, "con lợn phải biết đẻ ra vàng."], [1747, 1813, "Lời qua tiếng lại, phía Anh dọa bắt anh."], [1822, 1860, "Phía Mỹ kêu cứu quân đội."], [1872, 1918, "Một vị tướng Mỹ liền cử đại"], [1919, 1960, "úy Pickett mang lính ra đảo."], [1974, 2033, "Người Anh thấy vậy thì điều tàu chiến tới,"], [2038, 2078, "đại bác chĩa thẳng vào bờ."], [2089, 2170, "Mỹ lại đưa thêm quân, thêm pháo, đào cả công sự."], [2181, 2223, "Mỗi tuần quân số một đông."], [2233, 2288, "Hòn đảo nhỏ chật ních lính và súng."], [2299, 2344, "Tất cả chuyện này, nhắc lại nhé,"], [2352, 2381, "là vì một con lợn."], [2392, 2427, "Hai bên được lệnh phòng thủ,"], [2435, 2475, "không ai muốn nổ phát đầu tiên."], [2486, 2531, "Lính hai phe chỉ còn cách đứng"], [2532, 2579, "nhìn nhau và buông lời khiêu khích."], [2591, 2626, "Thống đốc phía Anh muốn đánh."], [2635, 2707, "Nhưng đô đốc hải quân Anh, ông Baynes, gạt phắt."], [2719, 2741, "Ông nói đại ý:"], [2751, 2804, "tôi sẽ không đẩy hai cường quốc vào chiến"], [2805, 2859, "tranh chỉ vì cãi nhau về một con lợn."], [2870, 2917, "Cuối cùng cũng có một người tỉnh táo!"], [2928, 2967, "Tin bay về thủ đô nước Mỹ."], [2975, 3001, "Tổng thống giật mình,"], [3008, 3072, "cử ngay tướng Winfield Scott đi dàn hòa."], [3083, 3127, "Hai bên thống nhất rút bớt quân,"], [3133, 3200, "rồi cùng nhau trông đảo cho tới khi có phán quyết."], [3212, 3244, "Cùng trông đảo trong bao lâu?"], [3256, 3281, "Mười hai năm."], [3292, 3352, "Mười hai năm, trại lính hai đầu đảo,"], [3359, 3410, "thậm chí còn qua lại ăn tiệc với nhau."], [3421, 3525, "Đến năm 1872, hoàng đế Đức được mời làm trọng tài."], [3535, 3582, "Ông phán: đảo thuộc về Mỹ."], [3592, 3668, "Lính Anh cuốn cờ ra về, hòa nhã vô cùng."], [3679, 3752, "Tổng kết thương vong của Chiến tranh Con lợn:"], [3763, 3787, "đúng một con lợn."], [3798, 3844, "Lần này con người thắng con lợn."], [3855, 3925, "Nhưng ở chuyện tiếp theo, con người sẽ thua..."], [3934, 3957, "một đàn chim."]];
function subtitle(f) {
  const s = SUBS.find(([a, b]) => f >= a && f < b); if (!s) return;
  ctx.save();
  ctx.font = '900 66px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  // one line if it fits, otherwise the most balanced two-line split
  const words_ = s[2].split(' ');
  let lines = [s[2]];
  if (ctx.measureText(s[2]).width > 880) {
    let best = Infinity;
    for (let i = 1; i < words_.length; i++) {
      const two = [words_.slice(0, i).join(' '), words_.slice(i).join(' ')], wide = Math.max(...two.map(l => ctx.measureText(l).width));
      if (wide < best) { best = wide; lines = two; }
    }
  }
  const pop = .9 + .1 * back(prog(f, s[0], s[0] + 6));
  ctx.translate(W / 2, 1560); ctx.scale(pop, pop);
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * 88;
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
