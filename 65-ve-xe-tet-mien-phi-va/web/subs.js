// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 43, "Vé xe Tết về quê, miễn phí!"], [61, 113, "Tí đọc được dòng tin ấy lúc nửa đêm,"], [124, 142, "trong phòng trọ."], [161, 200, "Mắt Tí sáng hơn cả màn hình."], [218, 288, "Chỉ cần bấm vào đường dẫn, điền tên, là có vé."], [307, 349, "Cả xóm trọ đang lo cháy vé,"], [358, 419, "còn Tí thì sắp được về không tốn một đồng."], [436, 496, "Na giật lấy điện thoại: khoan đã."], [514, 558, "Công an đã cảnh báo đúng kiểu tin này."], [578, 632, "Cuối năm, người đi làm xa cần về quê,"], [641, 673, "kẻ lừa đảo cũng vào mùa."], [691, 727, "Chiêu thứ nhất: trang giả."], [746, 824, "Chúng lập trang web hoặc trang mạng xã hội nhìn y như thật."], [841, 909, "Có đủ hình ảnh, biểu tượng, lời mời vé rẻ,"], [909, 930, "còn nhiều chỗ."], [949, 992, "Có khi chúng tự xưng là nhân viên,"], [1000, 1035, "hay đại lý được ủy quyền."], [1052, 1111, "Rồi giục bạn chuyển tiền đặt cọc để giữ chỗ."], [1131, 1168, "Tiền đi rồi, chúng chặn liên lạc."], [1187, 1254, "Tí cười: ai mà bị lừa dễ thế?"], [1272, 1315, "Đầu năm 2026,"], [1326, 1376, "công an Lâm Đồng cùng công an Hà Nội"], [1378, 1418, "đã làm rõ một nhóm như vậy."], [1436, 1494, "Nhóm này lập hàng loạt tài khoản giả nhà xe,"], [1505, 1587, "nhận tiền cọc, rồi chiếm đoạt hơn 200 triệu đồng."], [1604, 1653, "Nạn nhân là hàng trăm người trên cả nước."], [1672, 1713, "Tí tắt nụ cười."], [1730, 1763, "Chiêu thứ hai còn nguy hơn:"], [1771, 1834, "đường dẫn nhận vé miễn phí, hay tiền hỗ trợ Tết."], [1852, 1891, "Bạn bấm vào, điền thông tin,"], [1901, 1958, "hoặc cài thêm một ứng dụng lạ theo hướng dẫn."], [1975, 1997, "Theo công an Hà Nội,"], [2009, 2063, "khi đó chúng có thể chiếm quyền điện thoại."], [2081, 2136, "Rồi lấy thông tin ngân hàng và rút sạch tiền."], [2155, 2187, "Vé thì miễn phí thật."], [2205, 2278, "Chỉ có điều, người trả là cả tài khoản của bạn."], [2295, 2368, "Có lúc chúng còn mạo danh công đoàn hay cơ quan chức năng,"], [2377, 2449, "dùng AI làm giả hình và giọng nói."], [2467, 2505, "Vậy làm sao về quê cho chắc?"], [2525, 2549, "Na giơ ngón tay."], [2566, 2627, "Một: mua vé ở bến xe, phòng vé,"], [2634, 2668, "hoặc trang chính thức của nhà xe."], [2685, 2746, "Hai: chưa kiểm tra rõ thì đừng chuyển cọc,"], [2757, 2795, "nhất là vào tài khoản cá nhân."], [2813, 2855, "Ba: đừng bấm đường dẫn lạ,"], [2863, 2910, "đừng cài ứng dụng ngoài kho chính thức."], [2928, 2992, "Bốn: mật khẩu, mã xác nhận, ảnh căn cước,"], [2997, 3030, "không đưa cho ai qua điện thoại."], [3048, 3127, "Năm: tiền hỗ trợ Tết thì hỏi công đoàn, công ty,"], [3138, 3168, "hoặc chính quyền địa phương."], [3186, 3215, "Còn nếu lỡ chuyển rồi?"], [3233, 3271, "Lưu lại tin nhắn, biên lai,"], [3279, 3317, "rồi báo công an gần nhất ngay."], [3336, 3368, "Đừng vì ngại mà im lặng."], [3386, 3433, "Tí ra tận bến xe, xếp hàng,"], [3440, 3463, "cầm được tấm vé thật."], [3480, 3541, "Về đến phòng, Tí cảnh giác với tất cả mọi người."], [3561, 3592, "Tết này bạn về bằng gì,"], [3602, 3663, "và đã bao giờ suýt chuyển tiền cho người lạ chưa?"], [3681, 3718, "Mẹ gọi video hỏi thăm."], [3736, 3772, "Tí nheo mắt: muốn tôi tin,"], [3780, 3814, "hãy chứng minh bà là mẹ tôi."], [3832, 3904, "Mẹ đáp: được, thế Tết năm ngoái, ai trốn rửa bát?"], [3922, 3992, "Tí im lặng rất lâu, rồi nói nhỏ: con chào mẹ."]];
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
