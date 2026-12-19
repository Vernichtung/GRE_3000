const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { asset } = require('../scripts/source.cjs');
const { createApp } = require('./app-harness.cjs');

// These tests execute the real classic scripts in a small browser mock. They
// cover state and integration logic, not visual layout or actual browser APIs.
test('all entries have unique IDs, three bilingual sentence pairs, and a scene', () => {
  const app = createApp();
  assert.equal(app.run('WORDS.length'), 3062);
  assert.equal(app.run('WORDS.every((w,i)=>w.id===i+1)'),true);
  assert.equal(app.run('new Set(WORDS.map(w => w.word)).size'), 3062);
  assert.equal(app.run('WORDS.filter(w => w.contexts.length !== 3).length'), 0);
  assert.equal(app.run('WORDS.slice(600).every(w=>w.phrase && w.phrase.toLowerCase().includes(w.word))'),true);
  app.run('WORDS.forEach(ensureScene)');
  assert.equal(app.sceneRequests.length, 12);
  assert.equal(app.run('WORDS.filter(w => typeof SCENES[w.word] !== "function").length'), 0);
});

test('the homepage loads a still preview and study search spans all units', () => {
  const app = createApp();
  assert.equal(app.run('state.mode'), 'home');
  assert.equal(app.run('state.isPlaying'), false);
  assert.equal(app.sceneRequests.length, 0);
  assert.equal(app.element('frontWord').textContent, 'vigorous');
  app.run('switchMode("study")');
  assert.equal(app.element('wordMain').textContent, app.run('WORDS[0].word'));
  assert.equal(app.run('getFilteredWords().length'), 50);
  app.run('state.search = WORDS[599].word; renderSidebar()');
  assert.ok(app.element('wordList').innerHTML.includes(app.run('WORDS[599].word')));
  app.run('state.search = "_no_such_word_"; renderSidebar()');
  assert.equal(app.run('getFilteredWords().length'), 0);
  assert.ok(app.element('wordList').innerHTML.includes('没有匹配'));
});

test('selection and context mode use selected word and all examples', () => {
  const app = createApp();
  app.run('switchMode("study", 51)');
  assert.equal(app.element('wordMain').textContent, app.run('WORDS[51].word'));
  app.run('switchMode("context")');
  assert.equal(app.run('state.mode'), 'context');
  assert.match(app.element('expCountLabel').textContent, /9186/);
  app.run('state.expSearch = WORDS[0].word; renderContextExplorer()');
  assert.ok(app.element('expCountLabel').textContent.includes('条'));
  const reloaded = createApp(Object.fromEntries(app.storage));
  reloaded.run('switchMode("study")');
  assert.equal(reloaded.element('wordMain').textContent, app.run('WORDS[51].word'));
});

test('mastery and theme survive a reload through localStorage', () => {
  const app = createApp();
  app.run('toggleMasteredFor(WORDS[0].id); applyTheme(true, false)');
  const reloaded = createApp(Object.fromEntries(app.storage));
  assert.equal(reloaded.run('masteredSet.has(WORDS[0].id)'), true);
  assert.equal(reloaded.run('isDarkMode'), true);
});

test('quiz answers update progress and ignore duplicate reveals', () => {
  const app = createApp();
  app.run('switchMode("quiz")');
  assert.equal(app.run('quiz.queue.length'), 10);
  const before = app.run('duoStats.xp');
  app.run('revealQuizAnswer(true, getCurrentWordObj().id)');
  assert.equal(app.run('quiz.correctCount'), 1);
  assert.ok(app.run('duoStats.xp') > before);
  const after = app.run('duoStats.xp');
  app.run('revealQuizAnswer(true, getCurrentWordObj().id)');
  assert.equal(app.run('quiz.correctCount'), 1);
  assert.equal(app.run('duoStats.xp'), after);
});

test('spelling answers reject wrong answers and retry list retains the question', () => {
  const app = createApp();
  app.run('quiz.type = "spell"; switchMode("quiz")');
  const target = app.run('quiz.queue[quiz.qIdx]');
  app.element('spellInput').value = '_not_the_answer_';
  app.run('submitSpelling()');
  assert.equal(app.run('quiz.revealed'), true);
  assert.equal(app.run('quiz.correctCount'), 0);
  assert.equal(app.run('quiz.wrongIds.includes(quiz.queue[quiz.qIdx])'), true);
  app.run('startQuizRound([...quiz.wrongIds])');
  assert.equal(app.run('quiz.queue.length'), 1);
  assert.equal(app.run('quiz.queue[0]'), target);
});

test('HTML script order preserves the classic-script dependencies', () => {
  const html = fs.readFileSync(asset('index.html'), 'utf8');
  const positions = ['words.js', 'lexicon.js', 'language.js', 'core.js', 'scenes.js', 'lesson.js', 'app.js'].map(name => html.indexOf(`src="${name}"`));
  assert.ok(positions.every(x => x >= 0));
  assert.ok(positions.every((x, i) => i === 0 || x > positions[i - 1]));
});

test('backgrounding the page pauses playback and does not resume automatically', () => {
  const app = createApp();
  app.run('switchMode("study")');
  assert.equal(app.run('state.isPlaying'), true);
  app.document.hidden = true;
  app.document.dispatch('visibilitychange');
  assert.equal(app.run('state.isPlaying'), false);
  assert.equal(app.run('state.rafId'), null);
  app.document.hidden = false;
  app.document.dispatch('visibilitychange');
  assert.equal(app.run('state.isPlaying'), false);
  app.run('startPlayback()');
  assert.equal(app.run('state.isPlaying'), true);
});

test('mobile drawer exposes only open content to keyboard and assistive technology', () => {
  const app = createApp();
  app.window.innerWidth = 700;
  app.run('switchMode("study")');
  assert.equal(app.element('sidebar').inert, true);
  assert.equal(app.element('openDrawerBtn').getAttribute('aria-expanded'), 'false');
  app.element('openDrawerBtn').dispatch('click');
  assert.equal(app.element('sidebar').inert, false);
  assert.equal(app.element('openDrawerBtn').getAttribute('aria-expanded'), 'true');
  app.run('closeDrawer()');
  assert.equal(app.element('sidebar').inert, true);
});
