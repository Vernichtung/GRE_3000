const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createApp,project}=require('./app-harness.cjs');

test('a learner can resume #3062, switch to A–Z, and find accented and Chinese words',()=>{
  const app=createApp({vocab3000_study_word_v1:'3062',vocab3000_mastered_600_v1:'[1,600,601,3062]'});
  app.run('switchMode("study")');
  assert.equal(app.element('wordMain').textContent,'dismantle');
  assert.equal(app.run('masteredSet.size'),4);
  assert.equal(app.run('bookshelf.group().length'),12);
  const picker=app.element('groupSelect');
  assert.equal(picker.value,'62');
  const sort=app.element('wordOrder');sort.value='az';sort.dispatch('change');
  assert.equal(app.element('wordMain').textContent,'abandon');
  app.element('nextBtn').dispatch('click');
  assert.equal(app.element('wordMain').textContent,'abase');
  assert.equal(app.run("state.search='naive';getFilteredWords()[0].word"),'naïve');
  assert.ok(app.run("state.search='拆卸';getFilteredWords().some(w=>w.word==='dismantle')"));
  sort.value='course';sort.dispatch('change');
  picker.value='62';picker.dispatch('change');
  assert.equal(app.run('state.currentIdx'),3050);
  app.run('quiz.scope="50";switchMode("quiz")');
  assert.equal(app.run('quiz.queue.length'),12);
  assert.equal(app.run('quiz.queue.every(i=>i>=3050&&i<3062)'),true);
});
test('imported entries have unique story and phrase data and self-contained diagrams',()=>{
  const app=createApp();
  assert.equal(app.run('new Set(WORDS.slice(600).map(w=>w.hook)).size'),2462);
  assert.equal(app.run('new Set(WORDS.slice(600).map(w=>w.phrase)).size'),2462);
  assert.equal(app.run('WORDS.slice(600).every(w=>w.word===spellingBlocks(w).map(p=>p.letters).join("") && w.contexts[0].en!==w.word)'),true);
  app.run('for(const w of WORDS.slice(600)){for(const t of [.1,.5,.9])SCENES[w.word](ctx,600,330,t)}');
  assert.deepEqual(app.sceneRequests,[]);
  assert.equal(app.run('matchingContexts("","usage").length'),2462);
  assert.equal(app.run('matchingContexts("","dict").length'),3062);
});
test('last unit offers both spelling puzzles and alchemy with the shared progress IDs',()=>{
  const app=createApp();
  app.run('switchMode("study",3061)');
  for(const f of ['activity.js','alchemy.js'])app.run(fs.readFileSync(path.join(project,f),'utf8'));
  app.run('window.wordLab.open()');
  const view=app.element('activityView');
  view.dispatch('click',{target:{closest:()=>({dataset:{labAction:'parts'}})}});
  assert.match(view.innerHTML,/data-lab-piece/);
  app.run('state.mode="alchemy";window.vocabAlchemy.open()');
  assert.match(app.element('alchPanel').innerHTML,/3051–3062/);
  assert.match(app.element('alchPanel').innerHTML,/拼写片段/);
});
