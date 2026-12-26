// Run: node --test quan-ly-web/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, symlinkSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseMarkdown, parseInline } from '../js/markdown.mjs';
const HERE = dirname(fileURLToPath(import.meta.url));

test('markdown blocks: heading, list, table, bold, code, fenced code', () => {
  const md = '# Báo cáo\n\nSố liệu **quan trọng** và `code`.\n\n## Danh sách\n- một\n  - hai lồng\n1. thứ nhất\n\n| A | B |\n|---|---|\n| x | **y** |\n\n```\n<b>không phải html</b>\n```\n---\n> trích';
  const b = parseMarkdown(md);
  assert.deepEqual(b.map(x => x.t), ['h', 'p', 'h', 'ul', 'ol', 'table', 'code', 'hr', 'quote']);
  assert.equal(b[0].level, 1); assert.deepEqual(b[1].kids.map(k => k.t), ['text', 'b', 'text', 'code', 'text']);
  assert.deepEqual(b[3].items.map(i => i.level), [0, 1]);
  assert.equal(b[5].head.length, 2); assert.equal(b[5].rows[0][1][0].t, 'b');
  assert.equal(b[6].text, '<b>không phải html</b>');
});
test('markdown inline: only http(s) links; escapes; html stays text', () => {
  assert.deepEqual(parseInline('[ok](https://a.vn/x)').map(k => [k.t, k.href]), [['a', 'https://a.vn/x']]);
  assert.deepEqual(parseInline('[bad](javascript:alert(1))'), [{ t: 'text', text: 'bad' }]);
  assert.deepEqual(parseInline('<img src=x onerror=alert(1)>'), [{ t: 'text', text: '<img src=x onerror=alert(1)>' }]);
  assert.deepEqual(parseInline('a \\*b\\* c'), [{ t: 'text', text: 'a *b* c' }]);
  assert.deepEqual(parseInline('2 * 3 * 4'), [{ t: 'text', text: '2 * 3 * 4' }]);          // spaces: not italic
  assert.deepEqual(parseMarkdown('| 1 | 2 |\nkhông phải bảng').map(x => x.t), ['p']);       // no separator row: a paragraph
  assert.deepEqual(parseMarkdown(''), []); assert.deepEqual(parseMarkdown(null), []);
});
test('mdNodes builds DOM with textContent only (no innerHTML)', async () => {
  const { mdNodes } = await import('../js/markdown.mjs');
  const calls = [];
  const doc = { createElement: tag => ({ tag, children: [], set textContent(v) { calls.push(['text', v]); }, append(...k) { this.children.push(...k); } }), createTextNode: t => ({ text: t }) };
  const nodes = mdNodes(parseMarkdown('## T\n\n<script>x</script> **b**'), doc);
  assert.equal(nodes.length, 2); assert.equal(nodes[0].tag, 'h3');                        // report h2 becomes page h3 (page title is h1)
  assert.ok(nodes[1].children.some(c => c.text === '<script>x</script> '));              // kept as a text node
  assert.ok(!JSON.stringify(nodes).includes('innerHTML'));
});

async function withServer(fn) {
  const root = mkdtempSync(join(tmpdir(), 'bc-')), port = 4400 + Math.floor(Math.random() * 400);
  writeFileSync(join(root, 'QUAN-LY.csv'), '\ufeffSTT,Video,Thư mục\n'); writeFileSync(join(root, 'NGHIEN-CUU-Y-TUONG.csv'), '\ufeffÝ tưởng\n');
  mkdirSync(join(root, 'bao-cao')); writeFileSync(join(root, 'secret.md'), 'SECRET');
  for (const [n, t] of [['2026-12-25.md', '# cũ'], ['2026-12-26.md', '# mới'], ['ghi-chu.md', 'x'], ['2026-12-27.txt', 'x'], ['2026-1-1.md', 'x']]) writeFileSync(join(root, 'bao-cao', n), t);
  symlinkSync(join(root, 'secret.md'), join(root, 'bao-cao', '2026-12-28.md'));
  const p = spawn('node', [join(HERE, '..', 'server.mjs')], { env: { ...process.env, DATA_DIR: root, PORT: String(port) }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((ok, fail) => { p.stdout.on('data', d => /http:/.test(String(d)) && ok()); p.on('exit', c => fail(new Error('server exited ' + c))); setTimeout(() => fail(new Error('server did not start')), 15000); });
  try { await fn(path => fetch(`http://127.0.0.1:${port}${path}`)); } finally { p.kill(); rmSync(root, { recursive: true, force: true }); }
}
test('/api/bao-cao: list newest first, only valid regular files; one day by name', async () => {
  await withServer(async get => {
    assert.deepEqual((await (await get('/api/bao-cao')).json()).days, ['2026-12-26', '2026-12-25']);   // no ghi-chu.md, .txt, short date or symlink
    const r = await get('/api/bao-cao/2026-12-26'); assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { ngay: '2026-12-26', noiDung: '# mới' });
    assert.equal((await (await get('/api/bao-cao/2026-12-25.md')).json()).noiDung, '# cũ');           // with .md also fine
    assert.equal((await get('/api/bao-cao/2026-12-30')).status, 404);                                  // valid name, no file
  });
});
test('/api/bao-cao: bad names and traversal are refused, nothing else is served', async () => {
  await withServer(async get => {
    for (const bad of ['ghi-chu', '2026-1-1', '..%2Fsecret', '..%2F..%2FQUAN-LY.csv', '%2e%2e%2fsecret', '2026-12-26%2F..%2F..%2Fsecret', '..\\secret', '2026-12-26.md%00', '%E0%A4%A', 'secret.md', '2026-12-28'])
      { const r = await get('/api/bao-cao/' + bad); assert.ok([400, 404].includes(r.status), bad + ' -> ' + r.status); assert.ok(!(await r.text()).includes('SECRET'), bad); }
    assert.equal((await get('/api/bao-cao/2026-12-28')).status, 404);                                   // symlink to a file outside is not served
    assert.equal((await fetch(`${(await get('/api/bao-cao')).url}`, { method: 'POST' })).status, 404);  // read-only: no POST
  });
});
