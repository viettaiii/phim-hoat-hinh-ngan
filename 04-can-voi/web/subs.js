// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 20, "Tương truyền,"], [31, 81, "có người cân được cả con voi"], [89, 146, "mà chẳng cần cái cân nào thật lớn."], [170, 234, "Sứ nhà Minh chỉ con voi trước sân,"], [247, 291, "thách Lương Thế Vinh cân thử."], [317, 352, "Ông dắt voi xuống thuyền,"], [364, 409, "đánh dấu chỗ nước ngập mạn."], [426, 455, "Rồi dắt voi lên,"], [467, 524, "chất đá xuống cho tới đúng vạch ấy."], [544, 575, "Cân từng tảng đá,"], [585, 620, "cộng lại là xong!"], [641, 691, "Sứ giả vẫn cố bắt bẻ:"], [710, 744, "cái cân bé thế kia,"], [754, 811, "gặp tảng to thì sao cân nổi voi?"], [836, 872, "Ông đáp tỉnh bơ..."], [884, 937, "thì xẻ voi ra mà cân."]];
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
