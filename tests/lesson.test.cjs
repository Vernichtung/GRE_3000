const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./app-harness.cjs');

const key = 'vocab3000_daily_lesson_v1';
const readCourse = app => JSON.parse(app.storage.get(key));
const readLesson = app => readCourse(app).session;
const phase = app => app.element('lessonCard').dataset.phase;
const next = app => app.element('lessonAction').dispatch('click');

function open(storage) {
  const app = createApp(storage);
  app.run('window.dailyLesson.refresh()');
  return app;
}

function choose(app, correct) {
  const saved = readLesson(app);
  const q = saved.items[saved.index];
  const chosen = correct ? q.id : q.choices.find(id => id !== q.id);
  const button = { dataset: { wordId: String(chosen), questionId: String(q.id) } };
  app.element('lessonOptions').dispatch('click', { target: { closest: () => button } });
}

function clickLevel(app, level) {
  app.element('lessonLevelPath').dispatch('click', { target: { closest: () => ({ dataset: { courseLevel: String(level) } }) } });
}

test('the course gates later levels even if the words were already practiced elsewhere', () => {
  const app = open({
    vocab3000_mastered_600_v1: '[1]',
    vocab3000_review_v1: JSON.stringify({ words: {
      2: { due: '2099-01-01' }, 41: { due: '2000-01-01' }, 15: { due: '1999-01-01' },
    } }),
  });
  assert.equal(phase(app), 'ready');
  assert.match(app.element('lessonDetail').textContent, /完成全部题目即可解锁下一关/);
  assert.match(app.element('lessonLevelPath').innerHTML, /data-course-level="2" data-status="locked"/);
  clickLevel(app, 2);
  assert.equal(phase(app), 'ready');
  next(app);
  const items = readLesson(app).items;
  assert.deepEqual(items.map(q => q.id), [1, 2, 3, 4, 5]);
  assert.ok(items.some(q => q.kind === 'meaning'));
  assert.equal(items[0].kind, 'cloze');
  assert.match(app.element('lessonPrompt').textContent, /_____/);
  assert.ok(!app.element('lessonPrompt').textContent.toLowerCase().includes(app.run('WORDS[0].word.toLowerCase()')));
  app.element('lessonHint').dispatch('click');
  assert.ok(readLesson(app).items[0].hint);
  assert.ok(app.element('lessonFeedback').textContent.length > 0);
});

test('reloading preserves the question, choices, hint and feedback, and cannot award duplicate XP', () => {
  const first = open();
  next(first);
  first.element('lessonHint').dispatch('click');
  const saved = readLesson(first);
  const resumed = open(Object.fromEntries(first.storage));
  assert.equal(phase(resumed), 'question');
  assert.deepEqual(readLesson(resumed), saved);
  choose(resumed, true);
  assert.equal(phase(resumed), 'feedback');
  assert.ok(resumed.element('lessonFeedback').textContent.includes(resumed.run('WORDS[0].contexts[0].zh')));
  const feedback = open(Object.fromEntries(resumed.storage));
  assert.equal(phase(feedback), 'feedback');
  choose(feedback, true);
  assert.equal(feedback.run('duoStats.xp'), 15);
  assert.equal(feedback.run('reviewData.words[1].level'), 1);
  assert.equal(feedback.run('visibleStudyStreak()'), 1);
  next(feedback);
  assert.equal(readLesson(feedback).index, 1);
  assert.equal(phase(feedback), 'question');
});

test('only finishing the fifth feedback screen unlocks level two; misses remain available for review', () => {
  const app = open();
  next(app);
  for (let n = 0; n < 4; n++) {
    choose(app, false);
    next(app);
  }
  choose(app, false);
  clickLevel(app, 2);
  assert.equal(readCourse(app).history.length, 0);
  assert.equal(phase(app), 'feedback');
  next(app);
  assert.equal(phase(app), 'complete');
  assert.equal(readCourse(app).history.length, 1);
  assert.match(app.element('lessonDetail').textContent, /答对 0 \/ 5/);
  assert.equal(app.run('getDueReviewIndices().length'), 5);
  const resumed = open(Object.fromEntries(app.storage));
  assert.equal(phase(resumed), 'complete');
  resumed.element('lessonHint').dispatch('click');
  assert.equal(resumed.run('state.mode'), 'quiz');
  assert.deepEqual(Array.from(resumed.run('quiz.queue')).sort(), [0, 1, 2, 3, 4]);
  resumed.run('switchMode("lesson")');
  assert.equal(phase(resumed), 'complete');
  clickLevel(resumed, 3);
  assert.equal(phase(resumed), 'complete');
  next(resumed);
  assert.equal(readLesson(resumed).level, 2);
  assert.deepEqual(readLesson(resumed).items.map(q => q.id), [6, 7, 8, 9, 10]);
  assert.equal(readCourse(resumed).history.length, 1);
});

test('pre-course saves survive with the recorded choices and credit only fully completed matching levels', () => {
  const app = open({ [key]: '{' });
  assert.equal(phase(app), 'ready');
  next(app);
  for (let n = 0; n < 5; n++) { choose(app, true); next(app); }
  const saved = readLesson(app);
  delete saved.level;
  saved.completed = '2000-01-01';
  const resumed = open({ ...Object.fromEntries(app.storage), [key]: JSON.stringify(saved) });
  assert.equal(phase(resumed), 'complete');
  next(resumed);
  assert.equal(readCourse(resumed).history[0].day, '2000-01-01');
  assert.deepEqual(readLesson(resumed).items.map(q => q.id), [6, 7, 8, 9, 10]);

  const mixed = readLesson(resumed);
  delete mixed.level;
  mixed.index = 1;
  mixed.items[0].chosen = mixed.items[0].id;
  const old = open({ [key]: JSON.stringify(mixed) });
  assert.match(old.element('lessonProgressText').textContent, /旧版续课/);
  for (let i = 1; i < 5; i++) { chooseLegacyOrCourse(old); next(old); }
  assert.equal(readCourse(old).history.length, 0);
  next(old);
  assert.equal(readLesson(old).level, 1);
  assert.deepEqual(readLesson(old).items.map(q => q.id), [1,2,3,4,5]);

  function chooseLegacyOrCourse(target) {
    const data = readCourse(target);
    const round = data.version === 2 ? data.session : data;
    const q = round.items[round.index];
    target.element('lessonOptions').dispatch('click', { target: { closest: () => ({
      dataset: { wordId: String(q.id), questionId: String(q.id) }
    }) } });
  }
});

test('cleared nodes open a five-word replay without changing an active course round', () => {
  const app = open();
  next(app);
  for (let i = 0; i < 5; i++) { choose(app, true); next(app); }
  next(app);
  choose(app, true);
  const before = app.storage.get(key);
  clickLevel(app, 1);
  assert.equal(app.run('state.mode'), 'quiz');
  assert.deepEqual(Array.from(app.run('quiz.queue')).sort(), [0,1,2,3,4]);
  assert.equal(app.storage.get(key), before);
});

test('previous course completions survive reload and unlock the new chapters', () => {
  const history = Array.from({length:119}, () => ({day:'2026-01-01',missed:[]}));
  const app = open({[key]:JSON.stringify({version:2, history, session:null})});
  next(app);
  assert.equal(readLesson(app).level, 120);
  assert.deepEqual(readLesson(app).items.map(q => q.id), [596,597,598,599,600]);
  const bad = readCourse(app);
  bad.history = [];
  assert.equal(app.run('window.dailyLesson.acceptsSnapshot(' + JSON.stringify(bad) + ')'), false);
  for (let i = 0; i < 5; i++) { choose(app, true); next(app); }
  assert.equal(readCourse(app).history.length, 120);
  const continued = open(Object.fromEntries(app.storage));
  next(continued);
  assert.deepEqual(readLesson(continued).items.map(q => q.id), [601,602,603,604,605]);
});

test('the final two words complete the expanded course and survive restore', () => {
  const history=Array.from({length:612},()=>({day:'2026-12-10',missed:[]}));
  const app=open({[key]:JSON.stringify({version:2,history,session:null})});
  next(app);
  assert.deepEqual(readLesson(app).items.map(q=>q.id),[3061,3062]);
  for(let i=0;i<2;i++){choose(app,true);next(app)}
  assert.match(app.element('lessonTitle').textContent, /全部关卡已完成/);
  const reload = open(Object.fromEntries(app.storage));
  assert.match(reload.element('lessonTitle').textContent, /全部关卡已完成/);
  next(reload);
  assert.equal(reload.run('state.mode'), 'study');
});
