const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./app-harness.cjs');

test('all 3062 words have independent story beats, physical gestures and stage directions', () => {
  const app = createApp();
  assert.equal(app.run('actingCards.size'),3062);
  assert.equal(app.run(`WORDS.every(({word}) => {
    const c=actingCards.get(word);
    return c && memoryWorlds[c.setting] && c.tracks.some(track => track.bird) &&
      c.beats.length===3 && new Set(c.beats).size===3 && c.beats.every(x=>x.trim());
  })`),true);
  assert.equal(app.run('new Set([...actingCards.values()].map(c=>c.beats.join("|"))).size'),3062);
  assert.equal(app.run('new Set(WORDS.slice(600).map(w=>w.score.slice(1,4).join("|"))).size'),2462);
  assert.equal(app.run(`WORDS.every(w=>actingCards.get(w.word).tracks.some(tr=>tr.bird &&
    tr.frames.some(({x,y,pose})=>x!==tr.frames[0].x||y!==tr.frames[0].y||pose!==tr.frames[0].pose)))`),true);
  app.run(`for(const w of WORDS) for(const t of [.12,.35,.54,.75,.96])drawPerformance(ctx,640,300,w,t);`);
});

test('the stage can be read one beat at a time, and the original illustrated view still plays', () => {
  const app = createApp();
  app.run("switchMode('study',5)");
  for(const [i,beat] of ['pill1','pill2','pill3'].entries()) {
    app.element(beat).dispatch('click');
    assert.equal(app.run('state.isPlaying'),false);
    assert.equal(app.element('subtitleOverlay').textContent,app.run(`actingCards.get('vigorous').beats[${i}]`));
  }
  app.element('sceneSwitch').dispatch('click',{target:{closest:()=>({dataset:{sceneView:'diagram'}})}});
  assert.equal(app.run('sceneView'),'diagram');
  assert.deepEqual(app.sceneRequests,['scenes/unit-01.js']);
});
