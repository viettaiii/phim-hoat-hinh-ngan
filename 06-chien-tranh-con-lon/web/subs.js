// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 81, "Mỹ và Anh từng suýt đánh nhau vì một con lợn."], [104, 151, "Năm 1859,"], [163, 224, "hai nước đang tranh nhau đảo San Juan."], [243, 322, "Một anh nông dân Mỹ thấy con lợn của công ty Anh"], [323, 350, "ủi nát vườn khoai."], [364, 391, "Anh ta nổ súng."], [405, 434, "Chủ lợn đòi đền,"], [442, 480, "hai bên cãi nhau to."], [497, 534, "Thế là lính kéo đến,"], [535, 578, "tàu chiến cũng kéo đến!"], [590, 647, "Hai bên gờm nhau nhiều năm trời,"], [652, 690, "không ai chịu bắn trước."], [705, 755, "Thương vong của cả cuộc chiến..."], [766, 800, "đúng một con lợn."]];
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
