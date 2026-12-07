// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 28, "Tương truyền,"], [29, 120, "có vị chúa chờ cả ngày chỉ để được ăn đá."], [131, 216, "Chúa ăn sơn hào hải vị đến phát ngán,"], [218, 265, "chẳng còn thấy gì ngon."], [272, 345, "Trạng Quỳnh bèn hứa dâng một món lạ:"], [349, 390, "mầm đá."], [396, 461, "Nồi đá đun từ sáng tới chiều."], [462, 513, "Đá vẫn trơ trơ,"], [514, 585, "còn bụng chúa thì réo như trống."], [590, 622, "Đói quá,"], [624, 666, "chúa xin ăn tạm."], [670, 754, "Quỳnh dọn cơm trắng với một lọ đề hai chữ"], [755, 794, "Đại Phong."], [796, 833, "Chúa ăn liền mấy bát,"], [834, 894, "khen ngon nhất đời!"], [897, 945, "Món thần tiên ấy..."], [946, 978, "chỉ là tương."]];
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
