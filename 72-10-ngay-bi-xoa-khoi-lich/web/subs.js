// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 44, "Có những người đi ngủ tối mùng 4,"], [51, 77, "sáng dậy đã 15."], [94, 155, "Không phải họ ngủ li bì suốt 10 ngày liền đâu."], [173, 207, "10 ngày ấy đơn giản là"], [207, 240, "không hề có trên tờ lịch."], [260, 325, "Chuyện xảy ra vào tháng 10 năm 1582."], [344, 379, "Thứ năm là ngày 4,"], [388, 432, "thứ sáu hôm sau đã là 15."], [451, 496, "Thứ trong tuần vẫn nối nhau bình thường,"], [506, 540, "chỉ con số là nhảy cóc."], [558, 588, "Vậy ai lại có quyền xóa"], [588, 619, "ngày của người khác như thế?"], [638, 719, "Người ký lệnh là Giáo hoàng Grê-go-ri đời thứ 13."], [737, 767, "Nhưng muốn hiểu vì sao,"], [776, 808, "ta phải quay lại cuốn lịch cũ."], [827, 869, "Cuốn lịch ấy có từ thời"], [869, 917, "Giu-li-út Xê-da của La Mã cổ đại."], [936, 1013, "Nó tính mỗi năm dài 365 ngày 1/4."], [1030, 1068, "Cứ bốn năm thì thêm một ngày nhuận,"], [1079, 1103, "nghe rất gọn gàng."], [1119, 1178, "Chỉ có điều Trái Đất không quay gọn gàng như vậy."], [1196, 1228, "Một năm theo mùa ngắn hơn"], [1228, 1266, "con số đó khoảng 11 phút."], [1285, 1337, "11 phút thì ăn chưa xong tô phở,"], [1344, 1362, "ai mà để ý."], [1379, 1464, "Nhưng cứ khoảng 128 năm, lịch lại lệch một ngày."], [1483, 1570, "Năm 325, các giám mục họp nhau ở Ni-xê."], [1588, 1658, "Hồi đó ngày xuân phân rơi vào khoảng 21 tháng 3."], [1675, 1725, "Đó là ngày đêm và ngày dài gần bằng nhau,"], [1734, 1758, "báo hiệu mùa xuân."], [1777, 1815, "Giáo hội dựa vào mốc này"], [1815, 1853, "để tính ngày lễ Phục Sinh."], [1871, 1901, "Hơn 12 thế kỷ sau,"], [1909, 1968, "xuân phân thật đã trôi sớm khoảng 10 ngày."], [1985, 2000, "Cứ đà này,"], [2008, 2071, "lễ mùa xuân sẽ dần trôi sang tận mùa khác."], [2089, 2121, "Thế là Giáo hoàng quyết định"], [2121, 2152, "sửa một lần cho dứt điểm."], [2170, 2202, "Sắc lệnh ký tháng 2,"], [2210, 2264, "ra lệnh bỏ hẳn 10 ngày trong tháng 10."], [2283, 2368, "Người ta chọn ngay sau lễ thánh Phan-xi-cô, ngày mùng 4."], [2386, 2453, "Sắc lệnh còn lo luôn chuyện tiền nong cho bà con."], [2472, 2506, "Khoản nào phải trả theo tháng,"], [2511, 2556, "theo năm thì được lùi thêm 10 ngày."], [2574, 2604, "Vậy là không ai bị đòi"], [2604, 2640, "nợ sớm vì mấy ngày biến mất."], [2658, 2713, "Nhưng cắt 10 ngày mới chỉ chữa được phần ngọn."], [2731, 2767, "Muốn lịch đừng lệch nữa thì"], [2767, 2804, "phải sửa cả luật năm nhuận."], [2820, 2901, "Năm tròn trăm chỉ được nhuận khi chia hết cho 400."], [2921, 2997, "Vì thế năm 2000 nhuận, còn năm 1900 thì không."], [3015, 3087, "Cứ 400 năm, lịch mới bớt đi ba ngày nhuận thừa."], [3105, 3133, "Tây Ban Nha, Bồ Đào Nha,"], [3139, 3181, "Ba Lan và phần lớn Ý đổi ngay."], [3202, 3232, "Nước Pháp chậm chân hơn,"], [3241, 3282, "đến tháng 12 cùng năm mới đổi."], [3301, 3376, "Còn nước Anh thì chần chừ thêm gần 200 năm nữa."], [3395, 3485, "Đến năm 1752, họ phải bỏ 11 ngày."], [3504, 3537, "Người ta kể dân Anh nổi loạn,"], [3546, 3592, "gào lên đòi trả lại 11 ngày."], [3611, 3634, "Nghe rất hấp dẫn,"], [3643, 3697, "nhưng phần lớn sử gia cho rằng không có thật."], [3715, 3753, "Câu khẩu hiệu ấy có lẽ lan"], [3753, 3791, "ra từ một bức tranh biếm họa."], [3809, 3881, "Nước Nga mãi đến năm 1918 mới chịu đổi."], [3899, 3967, "Lúc đó họ phải nhảy qua tận 13 ngày một lúc."], [3985, 4003, "Càng để lâu,"], [4003, 4060, "số ngày phải trả nợ cho Trái Đất càng nhiều."], [4079, 4114, "Lịch mới đến nay vẫn chưa"], [4114, 4149, "khớp tuyệt đối với bầu trời."], [4168, 4202, "Nhưng phải hơn 3000 năm"], [4202, 4241, "nó mới lệch thêm chừng một ngày."], [4259, 4294, "Tính ra 10 ngày năm ấy"], [4294, 4329, "chẳng phải bị ai đánh cắp."], [4348, 4382, "Hóa ra kẻ ngủ quên suốt"], [4382, 4421, "mấy trăm năm chính là cuốn lịch."]];
const KARAOKE = true; // video.json "karaoke": true colours the word being read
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
  // estimated from letter counts inside the phrase, not from the audio itself
  const lens = words_.map(w => w.length + 1), sum = lens.reduce((a, b) => a + b, 0);
  let now = 0, acc = 0; const at_ = (f - s[0]) / Math.max(1, s[1] - s[0]) * sum;
  while (now < words_.length - 1 && acc + lens[now] <= at_) acc += lens[now++];
  let n = 0;
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * (LAND ? 80 : 88);
    ctx.lineWidth = 18; ctx.strokeStyle = INK; ctx.strokeText(l, 0, y);
    ctx.fillStyle = '#ffffff';
    if (!KARAOKE) { ctx.fillText(l, 0, y); return; }
    let x = -ctx.measureText(l).width / 2; ctx.textAlign = 'left';
    for (const w of l.split(' ')) { ctx.fillStyle = n++ === now ? '#ffe45e' : '#ffffff'; ctx.fillText(w, x, y); x += ctx.measureText(w + ' ').width; }
    ctx.textAlign = 'center';
  });
  ctx.restore();
}
const renderScene = window.renderFrame;
window.renderFrame = f => { renderScene(f); subtitle(f); };
