// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 41, "Bạn tin vào mắt mình, đúng không?"], [76, 101, "Nhưng ngay lúc này,"], [123, 178, "mắt bạn đang giấu bạn rất nhiều thứ."], [210, 280, "Và điều lạ là bạn không hề biết."], [334, 420, "Trong 2 phút tới, mình sẽ cho bạn thấy bằng"], [423, 459, "chính đôi mắt của bạn."], [484, 511, "Chỉ cần làm theo."], [564, 586, "Thử cái đầu tiên."], [616, 680, "Nếu có gương gần đó, hãy đứng trước gương."], [725, 772, "Nhìn vào mắt trái của chính bạn."], [803, 849, "Rồi chuyển sang mắt phải."], [891, 919, "Rồi quay lại."], [975, 1026, "Bạn có thấy mắt mình di chuyển không?"], [1069, 1096, "Không bao giờ."], [1137, 1227, "Mỗi lần mắt đảo, não gần như tắt hình trong"], [1230, 1272, "một khoảnh khắc rất ngắn."], [1310, 1392, "Người đứng cạnh thì thấy mắt bạn nhảy qua nhảy lại."], [1416, 1484, "Còn bạn chỉ thấy hai bức hình đứng yên."], [1535, 1611, "Muốn kiểm chứng, hãy quay video khuôn mặt"], [1614, 1685, "mình bằng điện thoại, rồi xem lại."], [1742, 1761, "Cái thứ hai."], [1794, 1862, "Lần sau, hãy liếc nhanh sang chiếc"], [1865, 1896, "đồng hồ có kim giây."], [1946, 1991, "Giây đầu tiên thường có vẻ"], [1994, 2044, "kéo dài hơn những giây sau."], [2091, 2167, "Hiện tượng này có tên là đồng hồ đứng."], [2201, 2227, "Thử vài lần xem."], [2262, 2300, "Còn vì sao nó xảy ra,"], [2318, 2377, "các nhà khoa học vẫn đang tranh luận."], [2437, 2457, "Cái thứ ba."], [2489, 2559, "Nhìn chằm chằm vào dấu chấm ở giữa màn hình,"], [2578, 2640, "và cố đừng chớp mắt quá nhiều."], [2686, 2756, "Những vòng mờ xung quanh sẽ dần tan biến,"], [2773, 2810, "chỉ còn lại nền trắng."], [2857, 2896, "Khi một hình cứ đứng yên,"], [2917, 3004, "các tế bào thần kinh mệt dần và ngừng báo tin."], [3038, 3119, "Chỉ cần mắt khẽ động, hình hiện lại ngay."], [3181, 3238, "Cái thứ tư, thử ngay bây giờ."], [3277, 3308, "Che mắt trái lại."], [3334, 3382, "Mắt phải nhìn vào dấu cộng."], [3420, 3529, "Đưa mặt lại gần màn hình, rồi từ từ lùi ra."], [3577, 3607, "Chấm tròn biến mất."], [3648, 3730, "Đúng chỗ đó, dây thần kinh rời khỏi mắt,"], [3753, 3820, "và ở đó không có tế bào cảm quang."], [3852, 3897, "Bạn không thấy một lỗ đen."], [3921, 4005, "Vì não đã vẽ nền xung quanh vào cho bạn."], [4059, 4138, "Còn bây giờ, bạn có thấy chú mèo vừa"], [4141, 4170, "đi ngang qua không?"], [4226, 4297, "Nếu bạn không thấy, bạn không có lỗi."], [4333, 4372, "Trong một thí nghiệm nổi tiếng,"], [4390, 4459, "khoảng một nửa số người xem đã bỏ sót"], [4462, 4522, "cả một con khỉ đột đi giữa sân,"], [4538, 4591, "chỉ vì mải đếm đường chuyền bóng."], [4638, 4680, "Mắt bạn không quay phim."], [4709, 4751, "Não bạn đang dựng phim,"], [4769, 4831, "và nó cắt bỏ rất nhiều cảnh."], [4881, 4902, "Phát lại đi."], [4927, 4980, "Chú mèo vẫn đang đi ngang đó."]];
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
