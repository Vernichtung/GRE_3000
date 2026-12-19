const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {project, createApp} = require('./app-harness.cjs');
const key = 'vocab3000_alchemy_cleared_v1';
function open(storage = {}) {
  const app = createApp(storage);
  if (!app.run('Boolean(window.vocabAlchemy)')) app.run(fs.readFileSync(path.join(project,'alchemy.js'),'utf8'));
  app.run('state.mode="alchemy"; window.vocabAlchemy.open()');
  const html = () => app.element('alchPanel').innerHTML;
  const view = app.element('alchemyView');
  const click = dataset => view.dispatch('click',{target:{closest:() => ({dataset})}});
  const action = alchAction => click({alchAction});
  const current = () => Number(/data-word-id="(\d+)"/.exec(html())[1]);
  const pieces = () => [...html().matchAll(/data-alch-reagent="([\d_]+)"/g)].map(m=>m[1]);
  const reagent = alchReagent => click({alchReagent});
  return {app, html, click, action, current, pieces, reagent, view};
}
test('all reference furnace recipes are selectable and malformed cleared IDs are excluded',()=>{
  const {app,html} = open();
  const totals = [...html().matchAll(/词 · 0\/(\d+)/g)].map(m=> Number(m[1]));
  assert.deepEqual(totals,[32,31,25,24,35,33,30,29,33,32,36,31,...Array(49).fill(50),12]);
  assert.equal(app.run('window.vocabAlchemy.acceptsCleared([1])'),true);
  assert.equal(app.run('window.vocabAlchemy.acceptsCleared([601,3062])'),true);
  assert.equal(app.run('window.vocabAlchemy.acceptsCleared([3063])'),false);
});
test('wrong inputs give a targeted retry; correct inputs in any order save one card and respect first-attempt review',()=>{
  const {app,html,action,current,pieces,reagent} = open();
  const id = current();
  const right = pieces().filter(p=>p.startsWith(id+'_'));
  const bad = pieces().find(p=>!right.includes(p));
  action('hint'); assert.match(html(),/首字母/);
  reagent(bad); right.slice(1).forEach(reagent);
  assert.equal(app.element('alchStatus').dataset.tone,'miss');
  assert.equal(app.run('duoStats.xp'),0);
  action('clear'); [...right].reverse().forEach(reagent);
  assert.match(html(),/id="alchReward"/);
  assert.equal(app.run('duoStats.xp'),15);
  assert.deepEqual(JSON.parse(app.storage.get(key)),[id]);
  assert.equal(app.run('reviewData.words['+id+'].lastCorrect'),false);
  reagent(right[0]); assert.equal(app.run('duoStats.xp'),15);
  action('next'); assert.notEqual(current(),id);
  const reloaded=open(Object.fromEntries(app.storage));
  assert.notEqual(reloaded.current(),id);
  reloaded.action('reset'); reloaded.action('cancel');
  assert.deepEqual(JSON.parse(reloaded.app.storage.get(key)),[id]);
  reloaded.action('reset'); reloaded.action('confirmReset');
  assert.deepEqual(JSON.parse(reloaded.app.storage.get(key)),[]);
});
test('skipping keeps the recipe in the queue and drag/drop completes a furnace, enabling replay and the next unit',()=>{
  const h=open(); const initial=h.current(); h.action('skip'); assert.notEqual(h.current(),initial);
  const ids=[];
  for(let i=0;i<32;i++){
    const id=h.current(); ids.push(id);
    const ingredients=h.pieces().filter(p=>p.startsWith(id+'_'));
    for(const piece of ingredients){
      h.view.dispatch('drop',{target:{closest:sel=>sel==='[data-alch-drop]'?{}:null},dataTransfer:{getData:()=>piece}});
    }
    assert.match(h.html(),/id="alchReward"/); h.action('next');
  }
  assert.equal(new Set(ids).size,32);
  assert.match(h.html(),/第 1 炉已完成/);
  h.action('replay'); assert.ok(h.current()<=50);
  h.click({aunit:'1'}); assert.match(h.html(),/第 1 炉已完成/);
  h.action('nextUnit'); assert.ok(h.current()>50 && h.current()<=100);
});
