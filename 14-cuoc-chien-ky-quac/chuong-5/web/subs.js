// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[5, 67, "Bạn đã bao giờ quên trả lời một tin nhắn chưa?"], [88, 123, "Có một nước quên kết thúc"], [124, 161, "chiến tranh suốt ba trăm năm."], [177, 234, "Ngoài khơi tây nam nước Anh có một"], [235, 285, "chùm đảo bé xíu tên là Scilly."], [302, 367, "Biển xanh, cát trắng, dân thưa."], [382, 434, "Nhìn chẳng giống nơi sẽ gây chiến với ai."], [449, 530, "Nhưng vào thế kỷ mười bảy, nước Anh đang nội chiến,"], [540, 587, "phe nhà vua đấu với phe nghị viện."], [607, 638, "Phe nhà vua thua dần,"], [650, 687, "hạm đội của họ chạy ra"], [688, 725, "ẩn náu ở quần đảo Scilly."], [743, 801, "Người Hà Lan lúc đó lại đứng về phía nghị viện."], [816, 865, "Hạm đội phe vua đang túng thiếu,"], [871, 952, "thấy tàu Hà Lan đi ngang thì chặn lại, lấy hàng."], [965, 1036, "Mất tàu, mất của, người Hà Lan nổi giận."], [1047, 1096, "Mùa xuân năm 1651,"], [1106, 1185, "đô đốc Tromp dẫn tàu tới tận đảo đòi bồi thường."], [1199, 1258, "Đô đốc đứng trên boong, chờ câu trả lời."], [1268, 1323, "Câu trả lời là không."], [1334, 1385, "Thế là, theo câu chuyện được truyền lại,"], [1395, 1430, "người Hà Lan tuyên chiến."], [1441, 1476, "Không phải với cả nước Anh."], [1485, 1515, "Chỉ với mấy hòn đảo!"], [1529, 1558, "Một cường quốc biển,"], [1562, 1603, "đối đầu một chùm đảo mà trên"], [1604, 1646, "bản đồ nhìn như mấy vụn bánh."], [1657, 1702, "Trận đại chiến diễn ra thế nào ư?"], [1712, 1748, "Chẳng diễn ra gì cả."], [1759, 1841, "Chỉ vài tháng sau, hải quân phe nghị viện kéo tới,"], [1845, 1889, "buộc phe vua trên đảo đầu hàng."], [1904, 1943, "Kẻ lấy hàng không còn nữa."], [1954, 2023, "Người Hà Lan thấy hết việc, bèn quay thuyền về nhà."], [2036, 2086, "Và họ quên mất một chuyện nho nhỏ."], [2098, 2130, "Quên tuyên bố hòa bình!"], [2140, 2172, "Năm tháng trôi qua."], [2182, 2204, "Một trăm năm."], [2212, 2233, "Hai trăm năm."], [2240, 2262, "Ba trăm năm."], [2274, 2340, "Người ta phát minh ra tàu hơi nước, điện thoại,"], [2346, 2401, "máy bay, rồi bay cả lên Mặt Trăng."], [2411, 2459, "Còn trên giấy, theo lời truyền,"], [2469, 2526, "Hà Lan và Scilly vẫn đang đánh nhau."], [2539, 2566, "Không một phát súng."], [2566, 2600, "Không một ai bị thương."], [2608, 2629, "Không ai nhớ."], [2639, 2695, "Cho tới khi một nhà sử học địa phương,"], [2700, 2775, "ông Roy Duncan, tò mò lục lại chuyện cũ."], [2788, 2839, "Ông viết thư hỏi đại sứ quán Hà Lan:"], [2852, 2908, "nghe nói chúng ta vẫn đang có chiến tranh?"], [2920, 2975, "Và câu chuyện bỗng hóa thành chuyện nghiêm túc."], [2986, 3062, "Ngày mười bảy tháng tư năm 1986,"], [3070, 3111, "đại sứ Hà Lan đáp xuống đảo."], [3125, 3171, "Hai bên trịnh trọng ký hòa ước,"], [3181, 3243, "chấm dứt cuộc chiến ba trăm ba mươi lăm năm."], [3254, 3269, "Tương truyền,"], [3269, 3350, "ông đại sứ đùa rằng dân đảo hẳn đã sợ lắm,"], [3354, 3418, "vì Hà Lan có thể tấn công bất cứ lúc nào."], [3428, 3452, "Nói cho công bằng,"], [3458, 3495, "nhiều sử gia cho rằng cuộc"], [3496, 3535, "chiến này chưa từng hợp lệ."], [3552, 3579, "Nhưng lá thư,"], [3583, 3650, "chuyến thăm và hòa ước năm ấy thì có thật."], [3661, 3735, "Một nồi súp, một tiệm bánh, một con lợn,"], [3743, 3815, "một đàn chim và một tờ giấy bị bỏ quên."], [3824, 3868, "Chiến tranh nghe thì to tát,"], [3879, 3939, "mà nhiều khi bắt đầu từ chuyện bé tí."], [3952, 3996, "Bạn thấy cuộc chiến nào kỳ quặc nhất?"], [4010, 4062, "Bình luận số một đến năm cho mình biết nhé!"]];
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
