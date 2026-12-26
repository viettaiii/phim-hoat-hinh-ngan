// Run: node --test <this folder>/tests/   (after applying to kit2d: .claude/skills/phim-hoat-hinh-ngan/kit2d/tests/)
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { hitPose, HIT_LEN } = createRequire(import.meta.url)(join(dirname(fileURLToPath(import.meta.url)), '..', 'web', 'hitpose.js'));

test('no pose outside a hit window and none without hits', () => {
  assert.equal(hitPose(100, undefined), null);
  assert.equal(hitPose(100, []), null);
  assert.equal(hitPose(309, [[310, 1]]), null);                 // the frame before the hit
  assert.equal(hitPose(310 + HIT_LEN, [[310, 1]]), null);       // the first frame after the window
});

test('starts at full strength on the hit frame and fades to nothing', () => {
  const first = hitPose(310, [[310, 1]]), mid = hitPose(316, [[310, 1]]), late = hitPose(321, [[310, 1]]);
  assert.ok(first.z > 1.03 && first.z < 1.04);                  // ~3.5 % punch zoom, so shaken edges stay hidden
  const size = p => Math.hypot(p.dx, p.dy);
  assert.ok(size(first) > size(mid) && size(mid) > size(late));
  assert.ok(late.z < 1.001);
  assert.ok(Math.hypot(first.dx, first.dy) <= 20);              // at most ~20 px on a 1080 px frame
});

test('stronger hits move more, and the strongest overlapping hit wins', () => {
  assert.ok(hitPose(10, [[10, 1.8]]).z > hitPose(10, [[10, 1]]).z);
  const both = hitPose(12, [[10, 1], [12, 1.8]]);
  assert.equal(both.z, hitPose(12, [[12, 1.8]]).z);
});

test('deterministic: the same frame always gives the same pose', () => {
  assert.deepEqual(hitPose(314, [[310, 1]]), hitPose(314, [[310, 1]]));
});
