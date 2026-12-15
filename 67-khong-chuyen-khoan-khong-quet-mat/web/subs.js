// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 64, "2 giờ sáng, điện thoại của Tí mất sạch sóng."], [82, 159, "Tí mừng lắm: tốt, khỏi ai nhắn tin làm phiền."], [178, 211, "Tí trùm chăn, ngủ tiếp."], [229, 294, "Na đập cửa: dậy ngay, tiền của cậu đang gặp nguy!"], [311, 370, "Tí ngơ ngác: tớ có chuyển khoản cho ai đâu?"], [386, 456, "Cũng chẳng đưa mã xác nhận, chẳng quét mặt cho ai."], [474, 511, "Vậy mà vẫn mất tiền được à?"], [530, 536, "Được."], [555, 603, "Công an đã cảnh báo đúng kiểu này."], [621, 680, "Có một đường dây bị công an Quảng Trị triệt phá,"], [685, 749, "số tiền bị chiếm là hơn 23 tỷ đồng."], [767, 821, "Mục tiêu của chúng không phải ví của cậu."], [837, 877, "Mà là số điện thoại của cậu."], [895, 938, "Kẻ gian giả làm nhân viên nhà mạng,"], [949, 983, "gọi đến mời nâng cấp sim."], [1000, 1058, "Giọng ngọt, lịch sự, còn bảo là miễn phí."], [1077, 1112, "Tí nuốt nước bọt:"], [1120, 1172, "hồi chiều tớ vừa làm theo một anh như thế."], [1190, 1237, "Khi số điện thoại rơi vào tay chúng,"], [1246, 1311, "mã xác nhận của ngân hàng sẽ chạy sang máy chúng."], [1329, 1393, "Máy của cậu thì im re, không một vạch sóng."], [1412, 1460, "Chúng còn có thể dùng trí tuệ nhân tạo,"], [1467, 1508, "giả khuôn mặt từ ảnh và video,"], [1513, 1541, "để qua mặt bước quét mặt."], [1560, 1609, "Vì thế, chủ tài khoản không làm gì cả,"], [1619, 1646, "tiền vẫn có thể đi."], [1664, 1720, "Tí hỏi: thế làm sao biết mình đang bị?"], [1739, 1766, "Na giơ bốn ngón tay."], [1786, 1843, "Một: điện thoại đột ngột mất sóng lâu,"], [1851, 1890, "trong khi người bên cạnh vẫn có."], [1909, 1977, "Hai: không gọi được, cũng không nhận được tin nhắn."], [1994, 2048, "Ba: ứng dụng ngân hàng tự đăng xuất,"], [2051, 2076, "đăng nhập lại không được."], [2093, 2140, "Bốn: hiện thông báo giao dịch lạ."], [2158, 2208, "Mất sóng chưa chắc đã là bị cướp số,"], [2214, 2247, "có khi chỉ do mạng lỗi."], [2265, 2310, "Nhưng kiểm tra ngay thì chẳng mất gì."], [2329, 2346, "Mượn máy khác,"], [2358, 2430, "gọi tổng đài chính thức của nhà mạng để hỏi và khóa sim."], [2446, 2510, "Gọi ngay cho ngân hàng, yêu cầu khóa tài khoản."], [2530, 2568, "Rồi trình báo công an gần nhất."], [2586, 2622, "Còn muốn phòng từ trước thì sao?"], [2642, 2719, "Đừng làm theo ai gọi đến bảo nâng cấp hay đổi sim."], [2736, 2776, "Cần đổi thì tự đến cửa hàng,"], [2783, 2811, "hoặc tự gọi tổng đài."], [2830, 2861, "Mã xác nhận và mật khẩu,"], [2867, 2900, "không đọc cho bất kỳ ai."], [2922, 2977, "Ai bảo quay mặt để xác minh qua điện thoại,"], [2986, 3000, "cúp máy."], [3017, 3065, "Đừng cài ứng dụng từ đường link lạ."], [3084, 3110, "Và bớt đăng ảnh cận mặt,"], [3119, 3167, "video rõ nét cho cả thế giới xem."], [3185, 3256, "Tí làm theo răm rắp: khóa sim, khóa tài khoản,"], [3266, 3288, "đổi hết mật khẩu."], [3307, 3381, "Sợ quên, Tí viết mật khẩu mới thật to lên giấy."], [3399, 3417, "Dán lên cửa."], [3435, 3500, "Rồi chụp một tấm tự sướng cạnh đó, đăng lên mạng."], [3518, 3572, "Na thở dài: cậu vừa khóa nhà,"], [3572, 3608, "xong treo chìa khóa ngoài cổng."]];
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
