// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 50, "Có một quân đội mang súng máy ra trận,"], [62, 113, "và thua một đàn chim không biết bay."], [129, 208, "Năm 1932, ở miền tây nước Úc,"], [220, 253, "nông dân đang khổ sở."], [275, 310, "Nhiều người trong số họ là"], [311, 348, "lính trở về sau chiến tranh,"], [358, 395, "được cấp đất trồng lúa mì."], [413, 497, "Giá lúa thì rớt thê thảm, đất lại khô cằn."], [514, 582, "Đã khó, khách không mời lại kéo tới."], [596, 645, "Khoảng hai mươi nghìn con chim emu!"], [664, 750, "Emu cao gần bằng người, chân dài, chạy cực nhanh,"], [758, 784, "và đang rất đói."], [798, 850, "Chúng giẫm nát ruộng, chén lúa mì,"], [857, 906, "phá tung hàng rào cho thỏ chui vào."], [919, 959, "Nông dân cầu cứu chính phủ."], [975, 1055, "Là cựu lính, họ đề nghị luôn: cho súng máy!"], [1066, 1099, "Chính phủ gật đầu."], [1108, 1186, "Dẹp chim thì dễ ợt, lại còn được tiếng thương dân."], [1197, 1238, "Thiếu tá Meredith lên đường,"], [1245, 1311, "mang theo hai khẩu súng máy và mười nghìn viên đạn."], [1326, 1378, "Nghe như sắp quét sạch cả một đạo quân."], [1389, 1456, "Ngày đầu tháng mười một, họ phát hiện đàn emu."], [1468, 1508, "Lính lên đạn, khai hỏa!"], [1519, 1576, "Đàn chim lập tức tách thành nhiều nhóm nhỏ,"], [1583, 1626, "chạy tán loạn mỗi con một ngả."], [1640, 1702, "Nòng súng quay bên này thì chim đã sang bên kia."], [1712, 1747, "Cứ như chúng có tướng chỉ"], [1748, 1785, "huy và học thuộc binh pháp."], [1797, 1873, "Thiếu tá đổi chiến thuật: mai phục bên một vũng nước,"], [1883, 1917, "chờ chim kéo đến uống."], [1929, 1963, "Đàn chim tiến lại gần."], [1982, 1998, "Gần nữa."], [2014, 2050, "Gần nữa... Bắn!"], [2060, 2102, "Súng kẹt."], [2111, 2203, "Đàn emu thong thả biến mất, chắc còn ngoái lại cười."], [2213, 2237, "Thiếu tá không nản."], [2252, 2317, "Ông cho gắn súng máy lên xe tải để rượt theo."], [2326, 2383, "Xe rồ ga, bụi mù trời!"], [2393, 2435, "Nhưng đất gồ ghề quá."], [2449, 2521, "Người trên xe lắc như lắc xí ngầu, ngắm không nổi."], [2535, 2579, "Còn đàn chim thì cứ sải chân,"], [2583, 2620, "bỏ xa chiếc xe nặng nề."], [2631, 2702, "Sau gần một tuần, đạn tốn hàng nghìn viên,"], [2712, 2752, "chim bị hạ chẳng được bao nhiêu."], [2761, 2798, "Báo chí cười ầm lên."], [2809, 2834, "Nghị sĩ chất vấn."], [2844, 2912, "Bộ trưởng quốc phòng xấu hổ, ra lệnh rút quân."], [2922, 2997, "Thiếu tá Meredith thì khen đối thủ hết lời."], [3006, 3063, "Ông bảo đại ý rằng lũ emu chịu"], [3064, 3122, "súng máy lì chẳng khác gì xe tăng."], [3132, 3191, "Ít lâu sau, quân lại ra trận lần hai,"], [3200, 3225, "có khá hơn một chút."], [3240, 3283, "Nhưng so với cả đàn hàng chục"], [3284, 3327, "nghìn con thì chẳng thấm vào đâu."], [3337, 3417, "Cuối cùng, thứ giữ được ruộng lúa không phải súng máy."], [3425, 3478, "Mà là... những hàng rào."], [3488, 3566, "Còn emu ngày nay vẫn sống khỏe,"], [3572, 3614, "lại được đứng trên quốc huy nước Úc."], [3624, 3653, "Thua quân địch đã đành."], [3664, 3704, "Chuyện cuối cùng còn lạ hơn:"], [3714, 3776, "một cuộc chiến bị bỏ quên hơn ba trăm năm."]];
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
