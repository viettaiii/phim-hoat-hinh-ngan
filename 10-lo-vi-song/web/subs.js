// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [[0, 87, "Lò vi sóng ra đời nhờ một thanh kẹo trong túi quần."], [98, 152, "Khoảng năm 1945,"], [160, 252, "kỹ sư Percy Spencer đứng cạnh máy phát sóng ra-đa."], [258, 296, "Bỗng túi ông nhũn ra."], [302, 334, "Thanh kẹo đã chảy."], [337, 385, "Người khác chắc đi giặt quần."], [387, 424, "Ông thì đi lấy bắp."], [431, 481, "Bắp nổ tung tóe khắp phòng!"], [488, 529, "Rồi ông thử tiếp quả trứng."], [535, 598, "Trứng nổ thẳng vào mặt một người đứng xem."], [604, 687, "Còn chiếc lò đầu tiên đem bán thì cao hơn mét rưỡi..."], [688, 726, "nặng hơn ba tạ."]];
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
