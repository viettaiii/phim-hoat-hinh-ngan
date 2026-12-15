// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 64, "22 tháng 12, ngày ngắn nhất năm!"], [81, 149, "Tí mặc ba lớp áo, quấn khăn kín cổ."], [167, 188, "Tí run run:"], [197, 244, "hôm nay chắc chắn là ngày lạnh nhất rồi."], [263, 309, "Na nhìn nhiệt kế, rồi nhìn Tí."], [325, 359, "Na nói: khoan đã."], [377, 433, "Ngày ngắn nhất, chưa chắc là ngày lạnh nhất."], [451, 522, "Tí cãi: ngày ngắn thì nắng ít, nắng ít thì lạnh,"], [528, 545, "quá hợp lý!"], [562, 613, "Hợp lý, nhưng thiếu một mảnh ghép."], [631, 679, "Trước hết, ngày này gọi là Đông chí."], [696, 771, "Theo các nguồn thiên văn, năm 2026,"], [783, 842, "Đông chí rơi vào tối ngày 21 tháng 12,"], [852, 873, "theo giờ quốc tế."], [891, 967, "Đổi sang giờ Việt Nam, đó là rạng sáng ngày 22."], [986, 1051, "Lúc này, Bắc bán cầu nghiêng xa Mặt Trời nhất,"], [1060, 1084, "nên ban ngày ngắn nhất."], [1102, 1138, "Còn Nam bán cầu thì ngược lại,"], [1148, 1171, "đó là ngày dài nhất."], [1187, 1233, "Nhưng nhiệt độ thì không đổi theo ngay."], [1251, 1290, "Tí hỏi: sao lại thế?"], [1307, 1378, "Na hỏi: cậu từng vặn nhỏ lửa dưới nồi nước chưa?"], [1398, 1427, "Nước đâu có nguội ngay."], [1446, 1469, "Trái Đất cũng vậy."], [1488, 1539, "Cơ quan thời tiết của Mỹ giải thích thế này."], [1557, 1613, "Sau Đông chí, thêm vài tuần nữa,"], [1620, 1658, "nắng chiếu xuống mặt đất vẫn ít"], [1658, 1695, "hơn lượng nhiệt Trái Đất tỏa đi."], [1713, 1762, "Nên mặt đất cứ tiếp tục lạnh dần."], [1781, 1815, "Biển và hồ còn chậm hơn."], [1834, 1877, "Nước lâu nóng, mà cũng lâu nguội."], [1896, 1970, "Nước kéo nhiệt độ lại, không cho nó đổi quá nhanh."], [1988, 2039, "Vì thế ở nhiều nơi thuộc Bắc bán cầu,"], [2050, 2102, "những ngày lạnh nhất thường rơi vào tháng Một,"], [2108, 2137, "sau Đông chí vài tuần."], [2156, 2198, "Hiện tượng này gọi là độ trễ mùa."], [2218, 2254, "Tí gật gù: nghe có lý."], [2273, 2330, "Tí hỏi tiếp: thế ở Việt Nam thì sao?"], [2351, 2399, "Na lấy bảng số liệu ra."], [2417, 2466, "Ở Hà Nội, ngày ngắn nhất khoảng mười"], [2466, 2491, "giờ năm mươi mốt phút."], [2508, 2593, "Ngày dài nhất, 21 tháng 6, khoảng 13 giờ 25 phút."], [2611, 2653, "Chênh nhau chỉ khoảng hai tiếng rưỡi."], [2671, 2728, "Càng xa xích đạo, ngày và đêm càng chênh nhiều."], [2747, 2774, "Nên ở nước ta,"], [2782, 2827, "Đông chí không phải ngày báo hiệu rét."], [2844, 2917, "Muốn biết có rét không, hãy xem dự báo thời tiết,"], [2927, 2944, "đừng xem lịch."], [2963, 3009, "Còn theo số liệu trung bình nhiều năm,"], [3019, 3078, "tháng Một mới là tháng lạnh nhất ở Hà Nội."], [3095, 3153, "Tí cởi từng lớp áo, mồ hôi chảy ròng ròng."], [3170, 3234, "Tí vui vẻ: vậy là ngày ngắn nhất đã qua!"], [3253, 3316, "Từ mai, ngày dài ra, mặt trời mọc sớm hơn,"], [3326, 3348, "tớ sẽ dậy sớm!"], [3367, 3392, "Na nói: khoan đã."], [3411, 3425, "Ở Hà Nội,"], [3433, 3486, "mặt trời mọc muộn nhất rơi vào giữa tháng Một."], [3506, 3543, "Khoảng 6 giờ 36 phút."], [3561, 3604, "Tí nằm xuống, kéo chăn lên."], [3622, 3646, "Vậy tớ ngủ tiếp."], [3663, 3725, "Na thở dài: đến Mặt Trời còn đến trễ,"], [3735, 3770, "thì Tí ngủ nướng có gì lạ."]];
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
