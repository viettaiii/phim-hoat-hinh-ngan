window.renderFrame = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  sunburst(0, '#e8706a', '#ef857f');
  ZCONTRACT(1580, 540, .78, 40, [20, 25, 30, 35], .06);
  ZT(380, 1060, .9, 40, 'shock', 'cheek');
  sign(740, 230, 1, ['HẾT ƯU ĐÃI?'], 160, { fill: '#ffe45e' });
  sign(740, 430, 1, ['4 CON SỐ'], 130, { fill: '#fff0c9' });
};
