const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./app-harness.cjs');

test('animations load once per visited unit and late replies respect the current word', () => {
  const app = createApp({}, { deferScenes: true });
  assert.deepEqual(app.sceneRequests, []);
  app.run("sceneView = 'diagram'");
  app.run('switchMode("study"); selectWord(0, false); renderFrame()');
  assert.deepEqual(app.sceneRequests, ['scenes/unit-01.js']);
  app.run('selectWord(50, false)');
  assert.deepEqual(app.sceneRequests, ['scenes/unit-01.js', 'scenes/unit-02.js']);
  const subtitle = app.element('subtitleOverlay');
  assert.match(subtitle.textContent, /载入/);
  app.finishScene('scenes/unit-01.js');
  assert.match(subtitle.textContent, /载入/);
  app.finishScene('scenes/unit-02.js');
  assert.equal(subtitle.textContent, app.run('WORDS[50].steps[0]'));
  app.run('selectWord(0, false); selectWord(49, false); renderFrame()');
  assert.equal(app.sceneRequests.length, 2);
  assert.equal(app.run('Object.keys(SCENES).length'), 2462 + 100);
});

test('a missing unit keeps study and quiz usable with text prompts', () => {
  const app = createApp({}, { deferScenes: true });
  app.run("sceneView = 'diagram'");
  app.run('switchMode("study"); selectWord(0, false)');
  app.finishScene('scenes/unit-01.js', false);
  assert.match(app.element('subtitleOverlay').textContent, /动画暂不可用/);
  assert.ok(app.element('subtitleOverlay').textContent.includes(app.run('WORDS[0].steps[0]')));
  app.run('state.mode = "quiz"; startQuizRound([0]); renderFrame()');
  assert.ok(app.element('subtitleOverlay').textContent.includes(app.run('WORDS[0].meaning')));
  assert.equal(app.sceneRequests.length, 1);
});
