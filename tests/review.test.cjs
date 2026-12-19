const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./app-harness.cjs');

test('review answers schedule a word and advance only when due', () => {
  const app = createApp();
  assert.equal(app.run('recordReviewAnswer(1, true, new Date(2030, 0, 1, 12)).due'), '2030-01-02');
  assert.equal(app.run('recordReviewAnswer(1, true, new Date(2030, 0, 1, 13)).level'), 1);
  assert.equal(app.run('getDueReviewIndices(new Date(2030, 0, 1, 23)).length'), 0);
  assert.equal(app.run('getDueReviewIndices(new Date(2030, 0, 2, 0)).includes(0)'), true);
  assert.equal(app.run('recordReviewAnswer(1, true, new Date(2030, 0, 2, 12)).due'), '2030-01-05');
  assert.equal(app.run('recordReviewAnswer(1, true, new Date(2030, 0, 3, 12)).due'), '2030-01-05');
  assert.equal(app.run('recordReviewAnswer(1, true, new Date(2030, 0, 3, 12)).level'), 2);
  assert.equal(app.run('recordReviewAnswer(1, false, new Date(2030, 0, 3, 12)).level'), 0);
  assert.equal(app.run('getDueReviewIndices(new Date(2030, 0, 3, 12)).includes(0)'), true);
  const reloaded = createApp(Object.fromEntries(app.storage));
  assert.equal(reloaded.run('getDueReviewIndices(new Date(2030, 0, 3, 12)).includes(0)'), true);
});

test('streak counts study days, not attempts, and resets after a missed day', () => {
  const app = createApp();
  assert.equal(app.run('recordStudyActivity(new Date(2030, 0, 1, 12))'), 1);
  assert.equal(app.run('recordStudyActivity(new Date(2030, 0, 1, 17))'), 1);
  assert.equal(app.run('recordStudyActivity(new Date(2030, 0, 2, 9))'), 2);
  assert.equal(app.run('visibleStudyStreak(new Date(2030, 0, 3, 9))'), 2);
  assert.equal(app.run('visibleStudyStreak(new Date(2030, 0, 4, 9))'), 0);
  assert.equal(app.run('recordStudyActivity(new Date(2030, 0, 4, 9))'), 1);
  const reloaded = createApp(Object.fromEntries(app.storage));
  assert.equal(reloaded.run('duoStats.streak'), 1);
  assert.equal(reloaded.run('duoStats.lastStudyDate'), '2030-01-04');
});

test('legacy XP and mastery survive migration without inventing a streak', () => {
  const app = createApp({
    vocab3000_mastered_600_v1: JSON.stringify([1, 2]),
    vocab3000_duo_stats_v1: JSON.stringify({ xp: 95, streak: 4 }),
  });
  assert.equal(app.run('duoStats.xp'), 95);
  assert.equal(app.run('duoStats.streak'), 0);
  assert.equal(app.run('masteredSet.has(1) && masteredSet.has(2)'), true);
  app.run('toggleMasteredFor(1); toggleMasteredFor(1)');
  assert.equal(app.run('duoStats.xp'), 95);
});

test('legacy mastery cannot earn XP again after unmarking and reloading', () => {
  const initial = {
    vocab3000_mastered_600_v1: JSON.stringify([1]),
    vocab3000_duo_stats_v1: JSON.stringify({ xp: 95, streak: 4 }),
  };
  const app = createApp(initial);
  app.run('toggleMasteredFor(1)');
  const reloaded = createApp(Object.fromEntries(app.storage));
  assert.equal(reloaded.run('masteredSet.has(1)'), false);
  reloaded.run('toggleMasteredFor(1)');
  assert.equal(reloaded.run('duoStats.xp'), 95);
  assert.equal(reloaded.run('masteredSet.has(1)'), true);
});

test('an empty due queue does not silently test unrelated words', () => {
  const app = createApp();
  app.run('quiz.scope = "due"; switchMode("quiz")');
  assert.equal(app.run('quiz.queue.length'), 0);
  assert.equal(app.run('quiz.finished'), true);
  assert.equal(app.element('mainStageCard').classList.contains('hidden'), true);
  assert.notEqual(app.element('reviewStatus').textContent, '');
});

test('a correct quiz answer creates a persistent review record', () => {
  const app = createApp();
  app.run('switchMode("quiz"); globalThis.answeredId = getCurrentWordObj().id; revealQuizAnswer(true, answeredId)');
  assert.equal(app.run('Boolean(reviewData.words[answeredId])'), true);
  const reloaded = createApp(Object.fromEntries(app.storage));
  const record = JSON.parse(app.storage.get('vocab3000_review_v1'));
  assert.equal(Object.keys(record.words).length, 1);
  assert.equal(reloaded.run('Object.keys(reviewData.words).length'), 1);
});
