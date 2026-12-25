// Run: node --test quan-ly-web/tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { collectPosts, dayStats, weekCount, weekKeys, goalStrip, stageOf, sourceState, ideaByVideo, windowOf, openIdeas, isoKey, daysBetween, planBars, makingStats, dailyLog, madeMatch, createdOn, keyOf, textOf, isOut } from '../js/logic.mjs';
import { stage } from '../js/core.mjs';

const vid = (stt, extra = {}) => ({ STT: String(stt), Video: 'v' + stt, 'Dạng video': '', TikTok: '', Facebook: '', YouTube: '', 'Ngày đăng TikTok': '', 'Ngày đăng Facebook': '', 'Ngày đăng YouTube': '', ...extra });
const posted = (stt, date, extra = {}) => vid(stt, { _video: 'x.mp4', TikTok: 'Đã đăng', Facebook: 'Đã đăng', YouTube: 'Đã đăng', 'Ngày đăng TikTok': date, 'Ngày đăng Facebook': date, 'Ngày đăng YouTube': date, ...extra });
const now = new Date(2026, 11, 23);   // Wed 23/12/2026

test('keyOf / textOf / weekKeys: week runs Monday to Sunday', () => {
  assert.equal(keyOf(now), '20261223'); assert.equal(textOf('20261223'), '23/12/2026');
  assert.deepEqual(weekKeys(now), { from: '20261221', to: '20261227' });
  assert.deepEqual(weekKeys(new Date(2026, 11, 27)), { from: '20261221', to: '20261227' });   // Sunday stays in the same week
});

test('collectPosts: a video counts once, on the day its last platform went out; partial videos stay "part"', () => {
  const { list } = collectPosts([posted(1, '21/12/2026'), vid(2, { _video: 'y.mp4', TikTok: 'Đã đăng', 'Ngày đăng TikTok': '22/12/2026' })], [], '20261223');
  assert.equal(list.length, 2);
  assert.equal(list.find(e => e.stt === '1').status, 'done'); assert.equal(list.find(e => e.stt === '1').key, '20261221');
  const part = list.find(e => e.stt === '2'); assert.equal(part.status, 'part'); assert.deepEqual(part.missing, ['FB', 'YT']);
  assert.equal(isOut(part), false);
});

test('collectPosts: landscape video needs only Facebook + YouTube; undated marks are reported, not dropped silently', () => {
  const wide = vid(3, { 'Dạng video': 'Video ngang', Facebook: 'Đã đăng', YouTube: 'Đã đăng', 'Ngày đăng Facebook': '23/12/2026', 'Ngày đăng YouTube': '23/12/2026' });
  assert.equal(collectPosts([wide], [], '20261223').list[0].wide, true);
  assert.equal(collectPosts([wide], [], '20261223').list[0].status, 'done');
  const { list, undated } = collectPosts([vid(4, { TikTok: 'Đã đăng' })], [], '20261223');
  assert.equal(list.length, 0); assert.equal(undated.length, 1);
});

test('collectPosts: Facebook posts - draft, planned, out', () => {
  const posts = [{ ID: '1', 'Ngày đăng': '22/12/2026', 'Trạng thái': 'Đã đăng', 'Tiêu đề': 'a' }, { ID: '2', 'Ngày đăng': '25/12/2026', 'Trạng thái': 'Đã hẹn', 'Tiêu đề': 'b' }, { ID: '3', 'Ngày đăng': '22/12/2026', 'Trạng thái': 'Nháp', 'Tiêu đề': 'c' }, { ID: '4', 'Trạng thái': 'Nháp', 'Tiêu đề': 'd' }];
  const { list } = collectPosts([], posts, '20261223');
  assert.deepEqual(list.map(e => e.status), ['ok', 'plan', 'draft']);   // no date: not in the log
});

test('goalStrip: today and week, done flag, and videos only count when every platform is out', () => {
  const videos = [posted(1, '23/12/2026'), posted(2, '23/12/2026'), posted(3, '21/12/2026'), vid(4, { _video: 'z.mp4', TikTok: 'Đã đăng', 'Ngày đăng TikTok': '23/12/2026' })];
  const { list } = collectPosts(videos, [{ ID: '1', 'Ngày đăng': '23/12/2026', 'Trạng thái': 'Đã đăng', 'Tiêu đề': 'a' }], '20261223');
  assert.deepEqual(dayStats(list, '20261223'), { video: 2, wide: 0, post: 1 });
  assert.equal(weekCount(list, now), 4);   // 3 videos this week + 1 post; the partial one is not counted
  const strip = goalStrip(list, { video: 3, post: 1, wide: 1, week: 20 }, now);
  assert.deepEqual(strip.map(g => [g.id, g.n, g.goal, g.done]), [['video', 2, 3, false], ['post', 1, 1, true], ['wide', 0, 1, false], ['week', 4, 20, false]]);
  assert.equal(goalStrip(list, { video: 0, post: 0, wide: 0, week: 0 }, now).some(g => g.done), false);   // a goal of 0 is never "done"
});

test('stageOf: worked out from files; script only is NOT "Chờ giọng"', () => {
  assert.equal(stageOf(vid(1, { _script: 'text' })), 'script');
  assert.equal(stageOf(vid(2, { _script: 'text', _voice: '2/voice.mp3' })), 'build');
  assert.equal(stageOf(vid(3, { _script: 'text', _silent: true })), 'build');
  assert.equal(stageOf(vid(4, { _video: 'a.mp4', _voice: 'v' })), 'ready');
  assert.equal(stageOf(posted(5, '20/12/2026')), 'posted');
  assert.equal(stageOf(vid(6, { TikTok: 'Đã đăng', 'Ngày đăng TikTok': '20/12/2026' })), 'ready');   // file cleaned but not on every platform yet
  assert.equal(stageOf(vid(7)), 'none');
  assert.equal(stage(vid(1, { _script: 'text' })), 'Kịch bản chờ duyệt');
  assert.equal(stage(vid(2, { _voice: 'v' })), 'Chờ dựng');
});

test('sourceState: only what the sheet says; no data gives no label', () => {
  assert.equal(sourceState({ 'Kiểm nguồn': 'Đã đọc' }), 'checked');
  assert.equal(sourceState({ 'Kiểm nguồn': 'Chưa đọc' }), 'needs');
  assert.equal(sourceState({ 'Kiểm nguồn': 'Đã đọc đủ' }), 'checked');
  assert.equal(sourceState({ 'Kiểm nguồn': 'Cần kiểm' }), 'needs');
  assert.equal(sourceState({ 'Kiểm nguồn': '' }), ''); assert.equal(sourceState(undefined), '');
});

test('ideas: joined to videos by number, posting window and optional hard deadline are never invented', () => {
  const ideas = [{ ID: '1', Video: '90', 'Trạng thái': 'Đã duyệt', 'Đăng từ': '2027-01-10', 'Đăng đến': '2027-02-04' }, { ID: '2', Video: '', 'Trạng thái': 'Mới', 'Ý tưởng': 'x' }, { ID: '3', Video: '', 'Trạng thái': 'Đã làm' }];
  assert.equal(ideaByVideo(ideas)[90].ID, '1');
  assert.deepEqual(windowOf(ideas[0]), { from: '2027-01-10', to: '2027-02-04', hard: '' });
  assert.deepEqual(windowOf(undefined), { from: '', to: '', hard: '' });
  assert.deepEqual(openIdeas(ideas).map(i => i.ID), ['2']);
});

test('isoKey / daysBetween handle month and year boundaries', () => {
  assert.equal(isoKey('2027-01-10'), '20270110'); assert.equal(isoKey('10/01/2027'), ''); assert.equal(isoKey(''), '');
  assert.equal(daysBetween('20261230', '20270102'), 3); assert.equal(daysBetween('20270102', '20261230'), -3);
});

test('planBars: window from the sheet, warns only when it closes within 3 days and the video is not ready', () => {
  const ideas = ideaByVideo([{ ID: '1', Video: '1', 'Đăng từ': '2026-12-20', 'Đăng đến': '2026-12-25', 'Kiểm nguồn': 'Chưa đọc' }, { ID: '2', Video: '2', 'Đăng từ': '2026-12-20', 'Đăng đến': '2026-12-25' }, { ID: '3', Video: '3', 'Đăng từ': '2026-12-20', 'Đăng đến': '2027-02-01' }, { ID: '4', Video: '4' }]);
  const vids = [vid(1, { _script: 'x', _video: 'a.mp4' }), vid(2, { _script: 'x', _video: 'a.mp4' }), vid(3, { _script: 'x' }), vid(4, { _script: 'x' }), posted(5, '20/12/2026')];
  const bars = planBars(vids, ideas, '20261223');
  assert.deepEqual(bars.map(b => b.stt), ['1', '2', '3']);               // no window or already posted: no bar
  assert.equal(bars[0].warn, true); assert.deepEqual(bars[0].reasons, ['nguồn cần kiểm']);   // ready but source unchecked, 2 days left
  assert.equal(bars[1].warn, false);                                       // ready, closes in 2 days: fine
  assert.equal(bars[2].warn, false); assert.deepEqual(bars[2].reasons, ['kịch bản chưa duyệt']);   // not ready but far from the deadline
});

test('makingStats: made today, 7-day average over calendar days, stock in days, colour level', () => {
  const made = (stt, d, x = {}) => vid(stt, { 'Ngày làm': d, _video: 'a.mp4', ...x });
  const vids = [made(1, '23/12/2026'), made(2, '23/12/2026'), made(3, '23/12/2026'), made(4, '20/12/2026'), made(5, '17/12/2026'), made(6, '16/12/2026'), vid(7, { 'Ngày làm': '' })];
  const s = makingStats(vids, 3, '20261223');
  assert.equal(s.today, 3);
  assert.equal(s.last7, 5);                 // 17/12 is day 6 back (counts), 16/12 is day 7 back (does not)
  assert.equal(s.avg7, 0.7);                // 5 / 7 = 0.714 -> 0.7, days with nothing made still count in the 7
  assert.equal(s.stock, 6); assert.equal(s.stockDays, 2); assert.equal(s.level, 'yellow');   // 6 ready / 3 per day
});

test('makingStats: month start, empty stock, zero goal, thresholds', () => {
  const made = (stt, d) => vid(stt, { 'Ngày làm': d, _video: 'a.mp4' });
  const s = makingStats([made(1, '31/12/2026'), made(2, '28/12/2026'), made(3, '27/12/2026')], 1, '20270101');
  assert.equal(s.last7, 3); assert.equal(s.avg7, 0.4); assert.equal(s.today, 0);   // across the year boundary: 27/12 is day 5 back
  const empty = makingStats([], 3, '20261223');
  assert.deepEqual([empty.today, empty.avg7, empty.stock, empty.stockDays, empty.level], [0, 0, 0, 0, 'red']);
  const zero = makingStats([made(1, '23/12/2026')], 0, '20261223');
  assert.equal(zero.stockDays, null); assert.equal(zero.level, '');                // goal 0: no estimate, no colour
  const ready = n => Array.from({ length: n }, (_, i) => vid(i + 1, { _video: 'a.mp4' }));
  assert.equal(makingStats(ready(5), 3, '20261223').level, 'red');      // 1 day
  assert.equal(makingStats(ready(6), 3, '20261223').level, 'yellow');   // 2 days
  assert.equal(makingStats(ready(14), 3, '20261223').level, 'yellow');  // 4 days
  assert.equal(makingStats(ready(15), 3, '20261223').level, '');        // 5 days
  assert.equal(makingStats([posted(1, '20/12/2026'), ...ready(2)], 1, '20261223').stock, 2);   // posted videos are not stock
});

test('dailyLog: days newest first with empty days, flags first-ever topics, across the year boundary', () => {
  const m = (stt, d, topic) => vid(stt, { 'Ngày làm': d, 'Chủ đề': topic, _video: 'a.mp4' });
  const vids = [m(1, '24/12/2026', 'Đời thường'), m(2, '25/12/2026', 'Lịch sử'), m(3, '25/12/2026', 'Đời thường'), m(4, '25/12/2026', 'Lịch sử'), m(5, '22/12/2026', ''), vid(6, { 'Ngày làm': '' })];
  const log = dailyLog(vids, '20261225', 4);
  assert.deepEqual(log.map(d => d.key), ['20261225', '20261224', '20261223', '20261222']);
  assert.deepEqual(log.map(d => d.videos.length), [3, 1, 0, 1]);
  assert.deepEqual(log[0].videos.map(x => [x.v.STT, x.newTopic]), [['2', true], ['3', false], ['4', false]]);   // 'Lịch sử' new on 25/12, repeated later the same day is not
  assert.equal(log[1].videos[0].newTopic, true);       // first 'Đời thường'
  assert.equal(log[3].videos[0].newTopic, false);      // no topic is never "new"
  assert.deepEqual(dailyLog([], '20270102', 3).map(d => d.key), ['20270102', '20270101', '20261231']);
});

test('Ngày tạo: counted only for finished videos; madeMatch filters by preset or one day', () => {
  const done = (stt, d) => vid(stt, { 'Ngày làm': d, _video: 'a.mp4' });
  const draft = vid(9, { 'Ngày làm': '25/12/2026' });               // a date typed but no mp4 yet
  assert.equal(createdOn(draft), ''); assert.equal(createdOn(done(1, '25/12/2026')), '20261225');
  const T = '20261225', a = done(1, '25/12/2026'), b = done(2, '24/12/2026'), c = done(3, '19/12/2026');
  const ids = (mode, day) => [a, b, c, draft].filter(v => madeMatch(v, mode, day, T)).map(v => v.STT);
  assert.deepEqual(ids(''), ['1', '2', '3', '9']);
  assert.deepEqual(ids('today'), ['1']); assert.deepEqual(ids('yesterday'), ['2']);
  assert.deepEqual(ids('week'), ['1', '2', '3']);                        // 19/12 is 6 days back: inside; 18/12 would be out
  assert.deepEqual(ids('none'), ['9']); assert.deepEqual(ids('day', '20261219'), ['3']);
  assert.equal(madeMatch(done(4, '18/12/2026'), 'week', '', T), false);
});
