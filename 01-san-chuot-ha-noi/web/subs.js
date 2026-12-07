// Burned-in subtitles: [start frame, end frame, text], timed from the voiceover's pauses.
const SUBS = [
  [0, 70, 'Hà Nội từng trả tiền để diệt chuột,'],
  [70, 125, 'và chuột lại càng đông.'],
  [134, 190, 'Năm 1902,'],
  [190, 262, 'người Pháp xây cống ngầm thật hiện đại.'],
  [264, 342, 'Chuột mê lắm, kéo vào ở luôn.'],
  [354, 387, 'Sợ dịch hạch,'],
  [387, 431, 'chính quyền treo thưởng:'],
  [431, 462, 'mỗi cái đuôi chuột,'],
  [462, 494, 'một xu.'],
  [496, 575, 'Đuôi chuột nộp về hàng nghìn, rồi hàng vạn.'],
  [577, 662, 'Các quan Tây mừng rỡ, tưởng sắp thắng.'],
  [672, 756, 'Nhưng rồi trên phố xuất hiện những con chuột...'],
  [758, 798, 'không có đuôi.'],
  [802, 878, 'Có người còn lén nuôi chuột ở ngoại thành.'],
  [882, 945, 'Hóa ra, người ta chỉ cắt đuôi,'],
  [945, 989, 'rồi thả chuột về...'],
  [989, 1057, 'để chúng đẻ thêm đuôi.'],
];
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
