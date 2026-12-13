[95, 135, 241, 347, 428, 507, 549, 1308, 1346, 1398, 1447, 1520, 1580, 1692, 1794, 1937, 2101, 2210, 2294, 2382, 2454, 2633, 2676, 2867, 2935, 3019, 3103, 3189, 3278, 3351].forEach(f => whoosh(f - 3));
[138, 144, 150, 156, 162, 168].forEach(f => ting(f, 1318, .25)); ting(188, 1318, .3); ting(205, 1318, .3); [440, 444, 448].forEach(f => ting(f, 1568, .3)); thunk(1316, 1.1);
thunk(1356, .8); thunk(1404, 1); for (let i = 0; i < 12; i++) ting(1408 + i * 2, 1318 + i * 40, .2); thunk(1460, .8); thunk(1584, 1); thunk(1530, .6);
for (let k = 0; k < 10; k++) { thunk(1731 + k * 5 + (k % 2) * 2, .7); } thunk(1944, .8); thunk(2044, 1); thunk(2133, .9); [2159, 2162, 2165, 2168, 2171].forEach(f => ting(f, 400, .4)); thunk(2400, .8); thunk(3040, .8); thunk(3380, .9);
{ const dur = N / SR; for (let i = 0; i < N; i++) { const fr = i / SR * FPS; if (fr < 520 || fr > 1360) continue; const a = Math.min(1, (fr - 520) / 25), b = Math.min(1, (1360 - fr) / 25); music[i] *= 1 - .82 * Math.min(a, b); } }
