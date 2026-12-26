// Style C starter film.js (copied by mk.py when the project has none). Replace the scenes; keep the structure.
// Shots are [startFrame, draw(f)]. Text sits where the subtitle is not (subtitles are drawn near y 1560).
const TOTAL = 300;
const SHOTS = [
  [0, f => { Cbg(); Ctext('28/12/1895', 70, 120, 46, CC.DIM, 'left', 700); Ctext('CÂU HỎI', 70, 520, 270, CC.CREAM, 'left'); Ctext('MỞ ĐẦU?', 70, 780, 175, CC.ACC, 'left'); Cman(780, 1400, .62, { look: -1, brow: true, f }); }],
  [120, f => { Cbg(1300); Cshop(300, 500, 680, 800, 'QUÁN'); Cman(150, 1300, .85, { arm: 'point', brow: true, f }); Ccaption('một chỗ nào đó'); }],
  [240, f => { Cbg(); Ctext('35', 540, 800, 700, CC.ACC); Ctext('con số cần nhớ', 70, 1190, 64, CC.DIM, 'left', 700); Cman(850, 1480, .62, { look: -1, brow: true, f }); }],
];
film(SHOTS, []);
