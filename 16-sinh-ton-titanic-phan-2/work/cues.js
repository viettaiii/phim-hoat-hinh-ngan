ting(3, 784, .45); boing(41); boing(67); whoosh(110); thunk(115, 1.2); whoosh(140); ting(145, 523, .4); ting(159, 1760, .35);
whoosh(190); for (let f = 196; f < 232; f += 9) thunk(f, .3); thunk(236, 1); hiss(237, 45, .45); rumble(240, 40, .3);
whoosh(282); for (let f = 290; f < 320; f += 9) thunk(f, .35); squeak(325, .25, 350); thunk(343, .9);
whoosh(386); ting(395, 660, .3); thunk(450, .6); hiss(425, 60, .12); { const o = sine(500, 90, 2); add(sfx, F(423), 2, (s, u) => o(u) * .25 * (1 - u)); }
whoosh(501); ting(506, 988, .45); ting(512, 1318, .4); whoosh(542); hiss(548, 50, .15);
whoosh(599); thunk(605, .8); rumble(620, 75, .5); { const o = sine(110, 40, 2.4); add(sfx, F(625), 2.4, (s, u) => o(u) * .5 * Math.sin(u * Math.PI)); } thunk(693, 1.2);
whoosh(712); hiss(716, 90, .1); thunk(783, .5); whoosh(816); boing(822); boing(845); whoosh(870); thunk(879, .6); thunk(905, .8);
whoosh(963); { const o = sine(147, 146, 1.4); add(sfx, F(977), 1.4, (s, u) => o(u) * .55 * Math.min(1, u * 8, (1 - u) * 5)); } ting(1003, 988, .45);
whoosh(1034); ting(1040, 1047, .5); ting(1046, 1568, .45);
ting(1081, 392, .3); ting(1112, 330, .3); whoosh(1186, .6, .3); ting(1216, 784, .3); ting(1225, 659, .3);
