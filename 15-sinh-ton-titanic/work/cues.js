thunk(6, 1.2); rumble(8, 40, .45); ting(31, 784, .4); whoosh(73); rumble(80, 30, .4); thunk(92, 1.5); crunch(94, 1.2); rumble(96, 24, .5);
whoosh(116); for (let f = 121; f < 193; f += 15) thunk(f, .55); thunk(149, 1); whoosh(191); ting(254, 660, .3);
whoosh(294); thunk(300, 1.1); boing(323); boing(358); whoosh(416); ting(421, 523, .4); squeak(430, .2, 300);
whoosh(446); hiss(452, 55, .45); rumble(455, 55, .3); thunk(496, 1.1); boing(500); whoosh(520); ting(526, 988, .45); ting(548, 1318, .5); ting(554, 1760, .4);
whoosh(563); for (let f = 590; f < 640; f += 12) squeak(f, .18, 500); ting(591, 784, .35);
whoosh(644); for (let i = 0; i < 16; i++) ting(652 + i * 2, 900 + i * 50, .13); for (let i = 0; i < 14; i++) thunk(698 + i * 3, .2); squeak(701, .25, 600); whoosh(744); ting(753, 784, .35);
whoosh(813); thunk(820, 1); boing(850); boing(888); for (let i = 0; i < 3; i++) ting(902 + i * 5, 1760 + i * 200, .3);
whoosh(931); hiss(940, 90, .15); for (let f = 940; f < 1030; f += 15) thunk(f, .5); { const o = sine(900, 200, 1.3); add(sfx, F(962), 1.3, (s, u) => o(u) * .3 * (1 - u)); } thunk(1001, 1);
whoosh(1033); thunk(1041, 1.2); boing(1045); boing(1051); ting(1093, 1047, .5); ting(1099, 1568, .45);
