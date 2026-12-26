// Run: node --test .claude/skills/phim-hoat-hinh-ngan/kit2d/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, copyFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const KIT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { mapColor, mapRGB } = createRequire(import.meta.url)(join(KIT, 'web', 'palette-d.js'));

test('palette D: ink, white, yellow accent, red, skin and unknown names', () => {
  assert.equal(mapColor('#3b1f3f'), '#1d2430');                       // plum ink -> navy ink
  assert.equal(mapColor('#ffffff'), '#f1ead8'); assert.equal(mapColor('#fff'), '#f1ead8');
  assert.equal(mapColor('#ffc9a0'), '#e6bd9b');                       // skin
  const [r, g, b] = mapRGB(255, 228, 94); assert.ok(r > g && g > b && r - b > 100);   // yellow stays a warm accent
  assert.match(mapColor('rgba(240,110,110,.5)'), /^rgba\(\d+,\d+,\d+,\.5\)$/);       // alpha kept
  assert.equal(mapColor('red'), 'red'); assert.equal(mapColor(12), 12);               // not guessed
});
test('palette D: a big pale-yellow wall is not the accent, a strong yellow is', () => {
  const sat = v => (Math.max(...v) - Math.min(...v)) / 255;
  assert.ok(sat(mapRGB(0xf6, 0xc4, 0x7a)) < .4);                      // wall of the cafe scene
  assert.ok(sat(mapRGB(0xff, 0xe4, 0x5e)) > .6);                      // title yellow
});
test('palette D: every colour ends up muted (low saturation) except the accent', () => {
  for (const c of ['#4fb4ee', '#6a5aa8', '#f08a6b', '#5fa564', '#ff8a2a', '#e8484c']) {
    const v = mapRGB(...[1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))), sat = (Math.max(...v) - Math.min(...v)) / 255;
    assert.ok(sat < .45, c + ' -> ' + v);
  }
});
test('art-d.js is exactly what make_art_d.py generates from art.js', () => {
  const dir = mkdtempSync(join(tmpdir(), 'artd-')), out = join(dir, 'art-d.js');
  execFileSync('python3', [join(KIT, 'make_art_d.py'), out]);
  assert.ok(readFileSync(out).equals(readFileSync(join(KIT, 'web', 'art-d.js'))), 'run make_art_d.py again');
  const t = readFileSync(out, 'utf8'); assert.ok(!t.includes('rgba(240,110,110,.5)'), 'no blush'); assert.match(t, /function person\(/);
});
test('mk.py: default is style D; "cu" keeps the old look; "c" brings the minimalist set; bad style is refused', () => {
  const root = mkdtempSync(join(tmpdir(), 'mkd-'));
  const make = (name, style) => {
    mkdirSync(join(root, name)); writeFileSync(join(root, name, 'voice.mp3'), '');
    const spec = join(root, name + '.json');
    writeFileSync(spec, JSON.stringify({ folder: name, total: 300, stop: 270, key: 1, subs: [[0, 100, 'a']], cues: 'whoosh(30);', ...(style ? { style } : {}) }));
    execFileSync('python3', [join(KIT, 'mk.py'), spec, root], { stdio: 'pipe' }); return join(root, name, 'web');
  };
  const html = w => readFileSync(join(w, 'index.html'), 'utf8'), same = (a, b) => readFileSync(a).equals(readFileSync(b));
  const d = make('01-d', ''), old = make('02-cu', 'cu'), c = make('03-c', 'c');
  assert.match(html(d), /palette-d\.js"><\/script>\n<script src="art\.js/); assert.ok(same(join(d, 'art.js'), join(KIT, 'web', 'art-d.js')));
  assert.ok(!existsSync(join(old, 'palette-d.js')) && !html(old).includes('palette-d') && same(join(old, 'art.js'), join(KIT, 'web', 'art.js')));
  assert.ok(html(c).includes('<script src="c.js">') && !html(c).includes('palette-d') && existsSync(join(c, 'film.js')));
  assert.ok(readFileSync(join(c, 'common.js'), 'utf8').includes("'rgba(0,0,0,0)'") && !readFileSync(join(c, 'subs.js'), 'utf8').includes('strokeText'));
  assert.throws(() => make('04-x', 'z'));
});

test('lint_names + build.py: a project may declare TOTAL/SHOTS (the C template is not a library); style c is passed on and its names are checked', () => {
  const root = mkdtempSync(join(tmpdir(), 'lint-'));
  const proj = (name, style, shots) => {
    const d = join(root, name); mkdirSync(join(d, 'work'), { recursive: true }); writeFileSync(join(d, 'voice.mp3'), '');
    writeFileSync(join(d, 'video.json'), JSON.stringify({ stop: 270, key: 1, ...(style ? { style } : {}) }));
    writeFileSync(join(d, 'work', 'phrases.json'), JSON.stringify({ total: 300, phrases: [[0, 100, 'a b c', false]] }));
    writeFileSync(join(d, 'work', 'shots.js'), shots); writeFileSync(join(d, 'work', 'cues.js'), 'whoosh(30);'); return d;
  };
  const lint = d => { try { execFileSync('python3', [join(KIT, 'lint_names.py'), d], { stdio: 'pipe' }); return 0; } catch (e) { return e.status; } };
  const own = 'const TOTAL = 300, SHOTS = [[0, f => {}]];\nfilm(SHOTS, []);\n';
  assert.equal(lint(proj('01-d', '', own)), 0);                                  // D: TOTAL and SHOTS do not clash with c-film-mau.js
  assert.equal(lint(proj('02-c-ok', 'c', own)), 0);
  assert.equal(lint(proj('03-c-clash', 'c', 'const CC = 1;\n' + own)), 1);        // C: c.js declares CC
  assert.equal(lint(proj('04-d-cc', '', 'const CC = 1;\n' + own)), 0);            // D does not load c.js
  const d = proj('05-build', 'c', own);
  execFileSync('python3', [join(KIT, 'build.py'), d], { stdio: 'pipe' });
  assert.equal(JSON.parse(readFileSync(join(d, 'work', 'spec.json'), 'utf8')).style, 'c');
  assert.ok(readFileSync(join(d, 'web', 'index.html'), 'utf8').includes('c.js'));
});
