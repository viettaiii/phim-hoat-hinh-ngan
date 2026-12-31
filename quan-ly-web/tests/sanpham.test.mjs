// Run: node --test quan-ly-web/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkField, checkChanges, checkComment, commentText, keywordsOf, AFF_COLS } from '../js/affiliate.mjs';
import { parse } from '../don.mjs';
const HERE = dirname(fileURLToPath(import.meta.url)), REAL = join(HERE, '..', '..', 'SAN-PHAM-LIEN-KET.csv');

test('link: only https Shopee; bad schemes, hosts and characters refused', () => {
  for (const ok of ['https://shope.ee/abc123', 'https://s.shopee.vn/AbC?x=1', 'https://shopee.vn/product/1/2', 'https://vn.shp.ee/x', '']) assert.ok(checkField('Link tiếp thị', ok).ok, ok);
  for (const bad of ['http://shope.ee/a', 'javascript:alert(1)', 'https://evil.com/shope.ee', 'https://shopee.vn.evil.com/a', 'https://user:pw@shopee.vn/a', 'https://shopee.vn/a b', 'https://shopee.vn/"><script>', 'shope.ee/a', 'https://shopee.vn/' + 'a'.repeat(500)])
    assert.equal(checkField('Link tiếp thị', bad).ok, false, bad);
});
test('product and status: length, characters, formulas, enum', () => {
  assert.ok(checkField('Sản phẩm đã chọn', 'Bao lì xì đỏ, 100 cái').ok);
  assert.equal(checkField('Sản phẩm đã chọn', 'x'.repeat(201)).ok, false);
  for (const bad of ['=HYPERLINK("http://a")', '+1+1', '-2', '@SUM(A1)', '<script>x</script>', 'a`b', 'a\u0000b', 'a\nb']) assert.equal(checkField('Sản phẩm đã chọn', bad).ok, false, JSON.stringify(bad));
  for (const s of ['chưa có', 'đã gắn', 'bỏ qua', '']) assert.ok(checkField('Trạng thái', s).ok);
  assert.equal(checkField('Trạng thái', 'đã bán').ok, false);
  for (const col of ['Dòng bình luận mẫu', 'Từ khóa Shopee', 'Số video', 'Ghi chú', 'constructor']) assert.equal(checkField(col, 'x').ok, false, col);   // only 3 columns are editable
  assert.equal(checkChanges({ 'Trạng thái': 'đã gắn', 'Ghi chú': 'x' }).ok, false);
});
test('sample comment: must say tiếp thị liên kết, no call to buy/share/tag', () => {
  assert.deepEqual(checkComment('Link tiếp thị liên kết, kênh có thể nhận hoa hồng nếu có đơn: {link}'), []);
  assert.ok(checkComment('Xem sản phẩm: {link}').length);
  for (const bad of ['Link tiếp thị liên kết: {link}. Mua ngay nhé', 'Link tiếp thị liên kết, chia sẻ cho bạn', 'Link tiếp thị liên kết. Tag bạn bè', 'Link tiếp thị liên kết, share đi']) assert.ok(checkComment(bad).some(p => /kêu gọi/.test(p)), bad);
  assert.deepEqual(checkComment('Link tiếp thị liên kết, mùa Tết: {link}'), []);   // "mùa" is not "mua"
  assert.equal(commentText({ 'Dòng bình luận mẫu': 'a {link}', 'Link tiếp thị': 'https://shope.ee/x' }), 'a https://shope.ee/x');
  assert.equal(commentText({ 'Dòng bình luận mẫu': 'a {link}', 'Link tiếp thị': '' }), 'a {link}');
  assert.deepEqual(keywordsOf(' a ; b;; c '), ['a', 'b', 'c']);
});
test('the real SAN-PHAM-LIEN-KET.csv: header, rows 106 and 119, honest sample comments', () => {
  const [head, ...body] = parse(readFileSync(REAL, 'utf8').replace(/^\uFEFF/, ''));
  assert.deepEqual(head, AFF_COLS);
  const rows = body.filter(r => r.length > 1).map(r => Object.fromEntries(head.map((c, i) => [c, r[i] ?? ''])));
  assert.deepEqual(rows.map(r => r['Số video']).filter(s => ['106', '119'].includes(s)), ['106', '119']);
  for (const r of rows) { assert.deepEqual(checkComment(r['Dòng bình luận mẫu']), [], 'video ' + r['Số video']); assert.ok(['chưa có', 'đã gắn', 'bỏ qua'].includes(r['Trạng thái'])); assert.ok(keywordsOf(r['Từ khóa Shopee']).length); }
});

async function withServer(fn) {
  const root = mkdtempSync(join(tmpdir(), 'sp-')), port = 4800 + Math.floor(Math.random() * 400), host = `127.0.0.1:${port}`;
  const files = { 'QUAN-LY.csv': '\ufeffSTT,Video,Thư mục\r\n106,Một,106-a\r\n119,Hai,119-b\r\n', 'NGHIEN-CUU-Y-TUONG.csv': '\ufeffÝ tưởng\r\n', 'BAI-DANG-FB.csv': '\ufeffID\r\n1\r\n',
    'SAN-PHAM-LIEN-KET.csv': '\ufeff' + AFF_COLS.join(',') + '\r\n106,bao lì xì,bao lì xì tết,"Link tiếp thị liên kết: {link}",,,chưa có,ví dụ\r\n' };
  for (const [n, t] of Object.entries(files)) writeFileSync(join(root, n), t);
  const p = spawn('node', [join(HERE, '..', 'server.mjs')], { env: { ...process.env, DATA_DIR: root, PORT: String(port) }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((ok, fail) => { p.stdout.on('data', d => /http:/.test(String(d)) && ok()); p.on('exit', c => fail(new Error('server exited ' + c))); setTimeout(() => fail(new Error('no start')), 15000); });
  const post = (path, body, headers = {}) => fetch(`http://${host}${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: `http://${host}`, ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
  try { await fn({ get: path => fetch(`http://${host}${path}`), post, root, read: n => readFileSync(join(root, n), 'utf8') }); } finally { p.kill(); rmSync(root, { recursive: true, force: true }); }
}
test('/api/san-pham: list, save the three fields, upsert, other files untouched', async () => {
  await withServer(async ({ get, post, read }) => {
    const before = ['QUAN-LY.csv', 'NGHIEN-CUU-Y-TUONG.csv', 'BAI-DANG-FB.csv'].map(read);
    const list = await (await get('/api/san-pham')).json(); assert.equal(list.rows.length, 1); assert.equal(list.rows[0]['Số video'], '106');
    let r = await post('/api/san-pham', { stt: '106', changes: { 'Link tiếp thị': 'https://shope.ee/abc', 'Sản phẩm đã chọn': 'Bao lì xì đỏ', 'Trạng thái': 'đã gắn' } });
    assert.equal(r.status, 200); const row = (await r.json()).row;
    assert.deepEqual([row['Link tiếp thị'], row['Sản phẩm đã chọn'], row['Trạng thái'], row['Từ khóa Shopee']], ['https://shope.ee/abc', 'Bao lì xì đỏ', 'đã gắn', 'bao lì xì tết']);   // suggestion columns kept
    assert.equal((await post('/api/san-pham', { stt: '119', changes: { 'Sản phẩm đã chọn': 'Bộ đồ cúng' } })).status, 200);                                                         // video with no row yet
    const after = (await (await get('/api/san-pham')).json()).rows; assert.equal(after.length, 2); assert.equal(after[1]['Trạng thái'], 'chưa có');
    assert.deepEqual(['QUAN-LY.csv', 'NGHIEN-CUU-Y-TUONG.csv', 'BAI-DANG-FB.csv'].map(read), before);
  });
});
test('/api/san-pham: bad input, other columns, other files, wrong origin and the generic route are refused', async () => {
  await withServer(async ({ get, post, read, root }) => {
    const file = read('SAN-PHAM-LIEN-KET.csv');
    const bad = [{ stt: '106', changes: { 'Link tiếp thị': 'http://shope.ee/a' } }, { stt: '106', changes: { 'Link tiếp thị': 'https://evil.com/a' } }, { stt: '106', changes: { 'Sản phẩm đã chọn': '=1+1' } },
      { stt: '106', changes: { 'Sản phẩm đã chọn': 'x'.repeat(300) } }, { stt: '106', changes: { 'Trạng thái': 'bán' } }, { stt: '106', changes: { 'Dòng bình luận mẫu': 'Mua ngay' } },
      { stt: '106', changes: { 'Số video': '1' } }, { stt: '106', changes: {} }, { stt: '999', changes: { 'Trạng thái': 'đã gắn' } }, { stt: '../QUAN-LY', changes: { 'Trạng thái': 'đã gắn' } },
      { stt: 106, changes: { 'Trạng thái': 'đã gắn' } }, { changes: { 'Trạng thái': 'đã gắn' } }, { stt: '106', changes: ['x'] }, { stt: '106', changes: { file: 'QUAN-LY.csv', '__proto__': 'x' } }];
    for (const b of bad) { const r = await post('/api/san-pham', b); assert.equal(r.status, 400, JSON.stringify(b)); }
    assert.equal((await post('/api/san-pham', '{not json')).status, 400);
    assert.equal((await post('/api/san-pham', { stt: '106', changes: { 'Trạng thái': 'đã gắn' } }, { Origin: 'http://evil.com' })).status, 403);
    assert.equal((await post('/api/san-pham', { stt: '106', changes: { 'Trạng thái': 'đã gắn' } }, { 'Content-Type': 'text/plain' })).status, 403);
    assert.equal((await post('/api/research', { sheet: 'affiliate', op: 'add', changes: { 'Link tiếp thị': 'javascript:x' } })).status, 400);         // the generic writer cannot reach this file
    assert.equal(read('SAN-PHAM-LIEN-KET.csv'), file);
    assert.deepEqual(readdirSync(root).sort(), ['BAI-DANG-FB.csv', 'NGHIEN-CUU-Y-TUONG.csv', 'QUAN-LY.csv', 'SAN-PHAM-LIEN-KET.csv']);                  // nothing new written (no backup dir either)
  });
});
