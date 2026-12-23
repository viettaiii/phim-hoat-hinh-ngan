// Square (1080x1080) image templates for Facebook posts and carousels. A spec item is {mau: 'tieude', ...}; see anh.mjs.
const wrapText = (t, max) => { const out = []; let line = ''; for (const w of String(t).toUpperCase().split(/\s+/)) { if ((line + ' ' + w).trim().length > max && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim(); } if (line) out.push(line); return out; };
const PAL = { o: CO, g: CG, b: CB, p: CP, r: CR };
const bg = it => { const c = PAL[it.mau_mau || it.mau_nen || 'p']; sunburst(0, c[0], c[1]); };
const panelBox = (x, y, w, h, col = '#fff6e6') => box(x - w / 2, y - h / 2, w, h, 28, col, 9);
const MAU = {
  // {tieu_de, phu_de?, nhan_vat?: 'ca-hai'|'ti'|'na'|'khong', nen?}
  tieude: it => { bg(it); const L = wrapText(it.tieu_de, 13).slice(0, 3), size = Math.min(L.length > 2 ? 100 : 120, Math.floor(880 / (Math.max(...L.map(x => x.length)) * .6)));
    L.forEach((t, i) => big(t, 540, 150 + i * (size + 12), 1, size, i ? '#ffe45e' : '#fff0c9', -.02));
    if (it.phu_de) tag(540, 150 + (L.length - 1) * (size + 12) + 120, 1, it.phu_de.toUpperCase(), '#ffe45e', 52, Math.min(940, 80 + it.phu_de.length * 34));
    const w = it.nhan_vat || 'ca-hai';
    if (w !== 'khong') { if (w !== 'na') TI(w === 'ti' ? 540 : 300, 1010, .72, { expr: 'happy', f: 0 }); if (w !== 'ti') NA(w === 'na' ? 540 : 780, 1010, .72, { expr: 'happy', f: 0 }); } },
  // {tieu_de, lua_chon: ['ĐỐ VUI', 'LỊCH SỬ', ...] (2-4), nen?}
  binhchon: it => { bg(it); wrapText(it.tieu_de, 16).slice(0, 2).forEach((t, i) => big(t, 540, 150 + i * 130, 1, 115, i ? '#ffe45e' : '#fff0c9', -.02));
    const n = it.lua_chon.length, w = n > 3 ? 230 : n > 2 ? 300 : 380, gap = (1080 - n * w) / (n + 1);
    it.lua_chon.forEach((t, i) => { const x = gap + w / 2 + i * (w + gap); panelBox(x, 680, w, 420); big('ABCD'[i], x, 560, 1, 190, '#e8484c'); big(t, x, 810, 1, t.length > 8 ? 40 : 52, INK); });
    tag(540, 990, 1, (it.ke || 'BÌNH CHỌN BÊN DƯỚI').toUpperCase(), '#fff6e6', 56, 860); },
  // {tieu_de, buoc: [... up to 6], nen?}
  cacbuoc: it => { bg(it); wrapText(it.tieu_de, 16).slice(0, 2).forEach((t, i) => big(t, 540, 130 + i * 110, 1, 100, i ? '#ffe45e' : '#fff0c9', -.02));
    it.buoc.slice(0, 6).forEach((t, i) => { const x = 300 + (i % 2) * 480, y = 400 + Math.floor(i / 2) * 230; panelBox(x, y, 430, 190); big(String(i + 1), x - 165, y, 1, 100, '#e8484c'); big(t, x + 50, y + 6, 1, t.length > 6 ? 42 : 54, INK); }); },
  // {chu, so?, tong?, nen?}: one big sentence per slide, with "2/6" counter
  cau: it => { bg(it); const L = wrapText(it.chu, 17).slice(0, 6), size = L.length > 4 ? 72 : L.length > 2 ? 90 : 110, y0 = 540 - (L.length - 1) * (size + 14) / 2;
    L.forEach((t, i) => big(t, 540, y0 + i * (size + 14), 1, size, '#fff0c9', -.01));
    if (it.so) tag(540, 980, 1, it.so + '/' + it.tong, '#fff6e6', 50, 220); TI(110, 960, .5, { expr: 'happy', f: 0 }); },
  // {tieu_de, dap_an, nen?}: question + big answer
  dapan: it => { bg(it); wrapText(it.tieu_de, 16).slice(0, 2).forEach((t, i) => big(t, 540, 200 + i * 130, 1, 115, '#fff0c9', -.02)); big(it.dap_an, 540, 640, 1, it.dap_an.length > 6 ? 170 : 300, '#ffe45e', .02); },
};
const SPEC = window.SPEC;
window.renderFrame = n => { const it = SPEC[n]; if (!MAU[it.mau]) throw new Error('Mẫu không có: ' + it.mau); MAU[it.mau](it); };
