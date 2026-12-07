// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 81, "Có một hạm đội đã thua chỉ vì không để ý con nước."], [98, 135, "Năm 938,"], [147, 200, "quân Nam Hán kéo sang bằng đường biển."], [215, 264, "Ngô Quyền cho cắm xuống lòng sông"], [265, 302, "những cọc gỗ đầu bịt sắt."], [319, 334, "Nước lớn,"], [346, 368, "cọc biến mất."], [384, 455, "Thuyền nhỏ của ta ra khiêu chiến rồi giả thua."], [468, 492, "Tướng giặc Hoằng Tháo"], [493, 523, "hăm hở đuổi theo,"], [524, 561, "lướt ngay trên đầu cái bẫy."], [573, 592, "Rồi..."], [596, 618, "nước rút."], [621, 670, "Đường vào thì rộng thênh thang,"], [677, 697, "đường về..."], [702, 736, "chỉ toàn là cọc."]];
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
