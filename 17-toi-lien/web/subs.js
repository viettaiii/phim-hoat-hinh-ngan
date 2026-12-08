// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 26, "Tới liền."], [35, 95, "Hai chữ đáng ngờ nhất trên đời."], [108, 158, "Tí hẹn Na 9 giờ ở quán cà phê."], [170, 241, "9 giờ 15, Tí vẫn đang đắp chăn."], [259, 297, "Na nhắn: tới đâu rồi?"], [311, 376, "Tí trả lời tỉnh bơ: đang trên đường."], [390, 410, "Chuông cửa kêu."], [422, 478, "Tí mặc kệ, chắc người giao hàng thôi."], [491, 551, "Na nhắn tiếp: sao nghe im ru vậy?"], [563, 617, "Không sao, Tí là dân chuyên nghiệp."], [630, 679, "Tí giả còi xe bằng miệng, bíp bíp,"], [688, 716, "rồi gửi tin nhắn thoại."], [731, 769, "Na hỏi: gió đâu?"], [781, 835, "Tí bật quạt số 3, hét vào điện thoại:"], [844, 871, "gió to quá!"], [884, 927, "Na hỏi: kẹt xe hả?"], [938, 991, "Tí gõ nồi, giả tiếng chó sủa,"], [999, 1036, "giả luôn tiếng rao bán kem."], [1047, 1072, "Chuông cửa lại kêu."], [1082, 1132, "Tí quát: đang bận đi đường!"], [1145, 1213, "Cuối cùng, Tí chốt một câu cực kỳ tự tin:"], [1225, 1263, "còn 1 ngã tư nữa là tới!"], [1275, 1319, "Na nhắn: giỏi quá."], [1331, 1377, "Vậy tiện đường đón mình luôn nhé."], [1395, 1448, "Mình đứng trước nhà bạn nãy giờ."]];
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
