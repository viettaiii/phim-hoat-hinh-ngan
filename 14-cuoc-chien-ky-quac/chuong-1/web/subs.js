// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 50, "Từng có một cuộc chiến mà"], [51, 102, "thứ duy nhất trúng đạn là..."], [103, 133, "một nồi súp."], [134, 191, "Và đó mới chỉ là chuyện đầu tiên."], [192, 207, "Hôm nay,"], [208, 290, "mời bạn xem năm cuộc chiến kỳ quặc nhất lịch sử."], [291, 335, "Có tiệm bánh, có con lợn,"], [336, 399, "có cả một đàn chim đánh bại quân đội."], [400, 429, "Bắt đầu thôi!"], [431, 485, "Chuyện thứ nhất xảy ra ở châu Âu,"], [486, 527, "vào thế kỷ mười tám."], [529, 592, "Ở đó có một dòng sông tên là Scheldt,"], [593, 622, "chảy ra biển."], [624, 673, "Bên bờ sông là Antwerp,"], [674, 741, "một thành phố cảng từng giàu có bậc nhất."], [743, 867, "Nhưng từ năm 1585, người Hà Lan khóa luôn cửa sông."], [871, 917, "Họ giữ đoạn sông đổ ra biển,"], [918, 984, "nên tàu buôn không ra vào Antwerp được."], [985, 1056, "Cánh cửa ấy đóng suốt gần hai trăm năm!"], [1057, 1088, "Cảng vắng hoe."], [1089, 1123, "Thương nhân bỏ đi."], [1124, 1197, "Dân trong vùng chỉ biết đứng nhìn dòng nước trôi."], [1200, 1267, "Rồi vùng đất này về tay hoàng đế nước Áo,"], [1268, 1301, "Joseph Đệ Nhị."], [1306, 1374, "Vị hoàng đế này thích cải cách, thích làm ăn,"], [1375, 1432, "và rất ghét cánh cửa bị khóa."], [1433, 1543, "Năm 1784, ông quyết định thử gan người Hà Lan."], [1546, 1593, "Ông cho một chiếc tàu buôn tên"], [1594, 1641, "là Le Louis treo cờ hoàng gia,"], [1642, 1678, "đi thẳng xuống sông."], [1679, 1739, "Ý của hoàng đế rất đơn giản: cứ đi,"], [1740, 1776, "xem ai dám cản!"], [1778, 1829, "Ông tin rằng người Hà Lan nhìn thấy"], [1830, 1882, "lá cờ là sẽ vội vàng nhường đường."], [1883, 1925, "Nước Áo là một đế chế lớn."], [1926, 1986, "Ai lại dại gì mà gây sự chứ?"], [1987, 2042, "Người Hà Lan thì nghĩ hơi khác."], [2043, 2129, "Họ chỉ phái đúng một chiếc tàu chiến, tên là Dolfijn,"], [2130, 2190, "nghĩa là cá heo, ra chặn đường."], [2191, 2272, "Ngày tám tháng mười, hai bên gặp nhau trên sông."], [2273, 2325, "Không khí căng như dây đàn."], [2327, 2365, "Thủy thủ nín thở."], [2368, 2418, "Hải âu cũng không dám kêu."], [2420, 2479, "Một bên là danh dự của hoàng đế."], [2480, 2521, "Một bên là cái khóa cửa"], [2522, 2564, "đã dùng gần hai trăm năm."], [2565, 2602, "Tàu Hà Lan khai hỏa."], [2603, 2625, "Đoàng!"], [2626, 2670, "Cả hai tàu im phăng phắc,"], [2671, 2716, "chờ xem viên đạn đã trúng đâu."], [2717, 2744, "Trúng cột buồm?"], [2745, 2764, "Không."], [2765, 2791, "Trúng thuyền trưởng?"], [2792, 2817, "Cũng không."], [2818, 2904, "Viên đạn bay thẳng vào... nồi súp."], [2905, 2964, "Nồi thủng, súp văng tung tóe."], [2965, 3028, "Bữa trưa của cả tàu coi như xong đời."], [3029, 3084, "Và thế là tàu Le Louis đầu hàng!"], [3085, 3119, "Đúng một phát đạn."], [3120, 3141, "Một cái nồi."], [3142, 3180, "Chiến thắng trọn vẹn."], [3181, 3238, "Hoàng đế nghe tin thì giận tím mặt,"], [3239, 3290, "cuối tháng ấy ông tuyên chiến luôn."], [3291, 3326, "Quân hai bên rục rịch."], [3327, 3379, "Cả châu Âu tưởng sắp có đánh lớn."], [3380, 3453, "Nhưng rốt cuộc, người ta ngồi vào bàn đàm phán,"], [3454, 3506, "có nước Pháp đứng ra dàn xếp."], [3509, 3563, "Năm sau, hiệp ước được ký."], [3564, 3641, "Hà Lan chịu trả một khoản tiền bồi thường hậu hĩnh."], [3642, 3678, "Còn dòng sông Scheldt,"], [3679, 3736, "thứ khiến cả hai bên nổi giận thì sao?"], [3737, 3798, "Vẫn khóa như cũ."], [3799, 3823, "Từ đó,"], [3824, 3908, "người ta gọi vụ này là Chiến tranh Nồi súp."], [3910, 3944, "Chuyện sau còn lạ hơn."], [3945, 4015, "Một nước bị đưa tàu chiến tới tận nơi,"], [4016, 4066, "chỉ vì tiền... bánh ngọt."]];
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
