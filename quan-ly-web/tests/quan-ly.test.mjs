// Run: node --test quan-ly-web/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { windowState, pickVideos, pickPosts, parseDay, daysBetween, HOT_TOPIC } from '../js/suggest.mjs';
import { num, dateKey } from '../js/core.mjs';

const now = new Date(2026, 11, 23);
const item = (stt, win, extra = {}) => ({ stt, title: 't' + stt, topic: 'x' + stt, wide: false, part: false, taken: false, todo: ['Facebook'], win, ...extra });

test('parseDay and daysBetween', () => {
  assert.equal(parseDay('2026-12-23').getDate(), 23);
  assert.equal(parseDay('23/12/2026'), null);
  assert.equal(parseDay(''), null);
  assert.equal(daysBetween(now, new Date(2026, 11, 26)), 3);
});

test('windowState: free, early, open, late', () => {
  assert.equal(windowState({}, now).kind, 'free');
  assert.deepEqual(windowState({ from: '2027-01-10', to: '2027-02-04' }, now), { kind: 'early', days: 18 });
  assert.deepEqual(windowState({ from: '2026-12-20', to: '2026-12-25' }, now), { kind: 'open', left: 2 });
  assert.deepEqual(windowState({ to: '2026-12-22' }, now), { kind: 'late', days: 1 });
  assert.deepEqual(windowState({ from: '2026-12-01' }, now), { kind: 'open', left: null });
});

test('pickVideos: due today first, late and early are not picked', () => {
  const r = pickVideos([item(1, {}), item(2, { to: '2026-12-23' }), item(3, { to: '2026-12-01' }), item(4, { from: '2027-03-01' })], now, 5);
  assert.equal(r.picks[0].stt, 2);
  assert.deepEqual(r.late.map(x => x.stt), [3]);
  assert.equal(r.early, 1);
  assert.ok(!r.picks.some(p => p.stt === 3 || p.stt === 4));
});

test('pickVideos: at most one landscape video unless about to expire, and the limit holds', () => {
  const wide = n => item(n, {}, { wide: true });
  const r = pickVideos([wide(10), wide(11), item(12, {}), item(13, {})], now, 3);
  assert.equal(r.picks.length, 3);
  assert.equal(r.picks.filter(p => p.wide).length <= 2, true);
  const urgent = pickVideos([item(20, { to: '2026-12-24' }, { wide: true }), item(21, { to: '2026-12-25' }, { wide: true })], now, 2);
  assert.equal(urgent.picks.length, 2);
});

test('pickVideos: hot topic scores higher than the same video without it', () => {
  const r = pickVideos([item(1, {}, { topic: 'a' }), item(2, {}, { topic: HOT_TOPIC })], now, 2);
  assert.equal(r.picks[0].stt, 2);
});

test('pickPosts: oldest id first and negative limit is safe', () => {
  assert.deepEqual(pickPosts([{ ID: '5' }, { ID: '2' }, { ID: '9' }], 2).map(p => p.ID), ['2', '5']);
  assert.deepEqual(pickPosts([{ ID: '1' }], -1), []);
});

test('num: counts typed by hand', () => {
  assert.equal(num('12.500'), 12500);
  assert.equal(num('1,2k'), 1200);
  assert.equal(num('2tr'), 2000000);
  assert.equal(num(''), null);
  assert.equal(num('abc'), null);
});

test('dateKey: dd/mm/yyyy to sortable', () => {
  assert.equal(dateKey('5/1/2027'), '20270105');
  assert.equal(dateKey('2027-01-05'), '');
});
