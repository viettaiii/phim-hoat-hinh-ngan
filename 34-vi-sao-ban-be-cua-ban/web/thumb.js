window.renderFrame = () => {
  sunburst(0, '#6fb0d8', '#82c0e4');
  big('BẠN BÈ MÌNH', 540, 330, 1, 130, '#fff0c9', -.03); big('ĐÔNG HƠN MÌNH?', 540, 500, 1, 105, '#ffe45e', -.03);
  const C = [540, 1050], L = [[220, 900], [860, 900], [220, 1280], [860, 1280]];
  L.forEach(p => limb([C, p], '#fff6e6', 14)); L.forEach((p, i) => head(p[0], p[1], 1.4, HAIR[i + 1])); head(C[0], C[1], 2.3, '#e8484c');
  dotN(C[0], C[1] - 170, '4', '#e8484c', 56); L.forEach(p => dotN(p[0], p[1] - 100, '1', '#4c9a72', 46));
};
