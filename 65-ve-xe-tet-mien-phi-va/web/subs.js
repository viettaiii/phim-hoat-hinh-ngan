// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 44, "Vé xe Tết về quê, miễn phí!"], [61, 113, "Tí đọc được dòng tin ấy lúc nửa đêm,"], [120, 138, "trong phòng trọ."], [156, 197, "Mắt Tí sáng hơn cả màn hình."], [213, 280, "Chỉ cần bấm vào đường dẫn, điền tên, là có vé."], [298, 339, "Cả xóm trọ đang lo cháy vé,"], [351, 411, "còn Tí thì sắp được về không tốn một đồng."], [430, 488, "Na giật lấy điện thoại: khoan đã."], [508, 553, "Công an đã cảnh báo đúng kiểu tin này."], [570, 628, "Cuối năm, người đi làm xa cần về quê,"], [638, 672, "kẻ lừa đảo cũng vào mùa."], [689, 723, "Chiêu thứ nhất: trang giả."], [740, 773, "Chúng lập trang web hoặc trang"], [773, 812, "mạng xã hội nhìn y như thật."], [830, 897, "Có đủ hình ảnh, biểu tượng, lời mời vé rẻ,"], [901, 918, "còn nhiều chỗ."], [937, 987, "Có khi chúng tự xưng là nhân viên,"], [996, 1031, "hay đại lý được ủy quyền."], [1051, 1112, "Rồi giục bạn chuyển tiền đặt cọc để giữ chỗ."], [1131, 1178, "Tiền đi rồi, chúng chặn liên lạc."], [1196, 1261, "Tí cười: ai mà bị lừa dễ thế?"], [1279, 1373, "Đầu năm 2026, công an Lâm Đồng cùng công an Hà"], [1373, 1418, "Nội đã làm rõ một nhóm như vậy."], [1436, 1499, "Nhóm này lập hàng loạt tài khoản giả nhà xe,"], [1509, 1587, "nhận tiền cọc, rồi chiếm đoạt hơn 200 triệu đồng."], [1605, 1649, "Nạn nhân là hàng trăm người trên cả nước."], [1668, 1706, "Tí tắt nụ cười."], [1723, 1752, "Chiêu thứ hai còn nguy hơn:"], [1761, 1829, "đường dẫn nhận vé miễn phí, hay tiền hỗ trợ Tết."], [1848, 1887, "Bạn bấm vào, điền thông tin,"], [1896, 1949, "hoặc cài thêm một ứng dụng lạ theo hướng dẫn."], [1967, 1984, "Theo công an,"], [1994, 2043, "khi đó chúng có thể chiếm quyền điện thoại."], [2063, 2121, "Rồi lấy thông tin ngân hàng và rút sạch tiền."], [2141, 2170, "Vé thì miễn phí thật."], [2188, 2251, "Chỉ có điều, người trả là cả tài khoản của bạn."], [2269, 2306, "Có lúc chúng còn mạo danh"], [2306, 2389, "công đoàn hay cơ quan chức năng, dùng AI"], [2389, 2424, "làm giả hình và giọng nói."], [2443, 2478, "Vậy làm sao về quê cho chắc?"], [2496, 2518, "Na giơ ngón tay."], [2540, 2595, "Một: mua vé ở bến xe, phòng vé,"], [2603, 2642, "hoặc trang chính thức của nhà xe."], [2660, 2711, "Hai: chưa kiểm tra rõ thì đừng chuyển cọc,"], [2723, 2767, "nhất là vào tài khoản cá nhân."], [2785, 2821, "Ba: đừng bấm đường dẫn lạ,"], [2828, 2871, "đừng cài ứng dụng ngoài kho chính thức."], [2890, 2953, "Bốn: mật khẩu, mã xác nhận, ảnh căn cước,"], [2960, 2994, "không đưa cho ai qua điện thoại."], [3013, 3086, "Năm: tiền hỗ trợ Tết thì hỏi công đoàn, công ty,"], [3094, 3122, "hoặc chính quyền địa phương."], [3140, 3168, "Còn nếu lỡ chuyển rồi?"], [3187, 3228, "Lưu lại tin nhắn, biên lai,"], [3233, 3270, "rồi báo công an gần nhất ngay."], [3288, 3317, "Đừng vì ngại mà im lặng."], [3336, 3384, "Tí ra tận bến xe, xếp hàng,"], [3393, 3417, "cầm được tấm vé thật."], [3435, 3499, "Về đến phòng, Tí cảnh giác với tất cả mọi người."], [3516, 3584, "Tết này bạn về bằng gì, và đã bao giờ suýt"], [3584, 3613, "chuyển tiền cho người lạ chưa?"], [3631, 3664, "Mẹ gọi video hỏi thăm."], [3681, 3715, "Tí nheo mắt: muốn tôi tin,"], [3725, 3763, "hãy chứng minh bà là mẹ tôi."], [3782, 3857, "Mẹ đáp: được, thế Tết năm ngoái, ai trốn rửa bát?"], [3875, 3943, "Tí im lặng rất lâu, rồi nói nhỏ: con chào mẹ."]];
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
