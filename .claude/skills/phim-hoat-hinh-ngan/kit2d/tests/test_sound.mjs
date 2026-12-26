// Run: node --test .claude/skills/phim-hoat-hinh-ngan/kit2d/tests/
// Level rule of sound.mjs: music is 50 % of the voice overall (-6 dB), and its 250-4000 Hz part is 8 dB under the voice's 250-4000 Hz part.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, cpSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const MID = 'highpass=f=250,lowpass=f=4000';
// integrated loudness (LUFS) of a file after a filter
const lufs = (file, filter) => Number(/^\s+I:\s+(-?[\d.]+) LUFS/m.exec(execFileSync('sh', ['-c', `ffmpeg -nostats -hide_banner -i "${file}" -af "${filter},ebur128" -f null - 2>&1`], { encoding: 'utf8' }))[1]);

function run({ lib = false, cues = '' } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'sound-'));
  mkdirSync(join(dir, 'work'));
  // stand-in for a voice: noise shaped to the speech band, 10 s
  execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'anoisesrc=d=10:c=pink:r=48000:a=0.3:seed=1', '-af', 'highpass=f=150,lowpass=f=3400,tremolo=f=3:d=0.6', '-b:a', '128k', join(dir, 'voice.mp3')]);
  const src = readFileSync(join(here, '..', 'sound.mjs'), 'utf8').replace('__TOTAL__', '300').replace('__STOP__', '270').replace('__KEY__', '1').replace('__CUES__', cues);
  if (lib) cpSync(join(here, '..', 'sfx'), join(dir, 'sfx-lib'), { recursive: true });
  writeFileSync(join(dir, 'sound.mjs'), src);
  return { dir, log: execFileSync('node', ['sound.mjs'], { cwd: dir, encoding: 'utf8' }) };
}

test('music keeps -6 dB overall and its 250-4000 Hz part sits about 8 dB under the voice', () => {
  const { dir, log } = run();
  const mid = Number(/mid-band vs voice mid-band: (-?[\d.]+) dB/.exec(log)[1]), total = Number(/music vs voice: (-?[\d.]+) dB/.exec(log)[1]);
  assert.ok(Math.abs(total + 6) < .3, `total ${total}`);
  assert.ok(Math.abs(mid + 8) < .5, `mid ${mid}`);
  // again from the written files, not only from the script's own log (LUFS gating differs a little, so a wider window)
  const gap = lufs(join(dir, 'work/music.wav'), MID) - lufs(join(dir, 'voice.mp3'), MID);
  assert.ok(gap < -6 && gap > -10, `file gap ${gap}`);
});

const CUES = 'whoosh(30); whoosh(60); thunk(120); thunk(130); thunk(135); thunk(250);';
test('real SFX: levels stay at the rule, rapid thunks do not stack long impacts, files are mixed in', () => {
  const { dir, log } = run({ lib: true, cues: CUES });
  const sfxRatio = Number(/sfx\s+vs voice: (-?[\d.]+) dB, sfx peak \/ voice peak: ([\d.]+)/.exec(log)[1]), peakRatio = Number(/sfx peak \/ voice peak: ([\d.]+)/.exec(log)[1]);
  assert.ok(Math.abs(sfxRatio + 6) < .3, `sfx ${sfxRatio}`);
  assert.ok(peakRatio <= .71, `peak ${peakRatio}`);
  assert.ok(existsSync(join(dir, 'work/sfx.wav')));
  // the stem differs from the synthesized one: same cues without the library give another waveform
  const synth = run({ lib: false, cues: CUES });
  assert.ok(!readFileSync(join(dir, 'work/sfx.wav')).equals(readFileSync(join(synth.dir, 'work/sfx.wav'))));
});

test('without the sfx library the synthesized sounds are used and levels still hold', () => {
  const { log } = run({ lib: false, cues: CUES });
  assert.ok(Math.abs(Number(/sfx\s+vs voice: (-?[\d.]+) dB/.exec(log)[1]) + 6) < .3);
});

test('layered SFX are deterministic and vary between repeated cues', () => {
  const a = run({ lib: true, cues: CUES }), b = run({ lib: true, cues: CUES });
  assert.ok(readFileSync(join(a.dir, 'work/sfx.wav')).equals(readFileSync(join(b.dir, 'work/sfx.wav'))));   // same video, same sounds
  const one = run({ lib: true, cues: 'whoosh(30);' }), two = run({ lib: true, cues: 'whoosh(30); whoosh(90);' });
  const x = readFileSync(join(one.dir, 'work/sfx.wav')), y = readFileSync(join(two.dir, 'work/sfx.wav'));
  const at = f => 44 + Math.round(f / 30 * 48000) * 4;   // the second whoosh must not be a copy of the first
  assert.ok(!y.subarray(at(90), at(90) + 4000).equals(y.subarray(at(30), at(30) + 4000)));
  assert.ok(x.length === y.length);
});
