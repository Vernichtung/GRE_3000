const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { project, createApp } = require('./app-harness.cjs');

function openLab() {
  const app = createApp();
  if (!app.run('Boolean(window.wordLab)')) app.run(fs.readFileSync(path.join(project, 'activity.js'), 'utf8'));
  app.run('window.wordLab.open()');
  const view = app.element('activityView');
  const click = dataset => view.dispatch('click', { target: { closest: () => ({ dataset }) } });
  const action = labAction => click({ labAction });
  return { app, view, click, action };
}

test('matching grades first attempts, completes, and retries just the missed pair', () => {
  const { app, view, click, action } = openLab();
  view.dispatch('change', { target: { id: 'labUnit', value: '12' } });
  action('match');
  const ids = [...view.innerHTML.matchAll(/data-lab-side="word" data-id="(\d+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, 4);
  assert.ok(ids.every(id => Number(id) > 550));
  const match = (left, right) => {
    click({ labSide: 'word', id: left });
    click({ labSide: 'meaning', id: right });
  };
  match(ids[0], ids[1]);
  assert.match(view.innerHTML, /再试一次/);
  assert.equal(app.run(`reviewData.words[${ids[0]}].lastCorrect`), false);
  for (const id of ids) match(id, id);
  action('finish');
  assert.match(view.innerHTML, /首次答对 3 \/ 4/);
  assert.equal(app.run('getDueReviewIndices().length'), 1);
  action('retry');
  assert.equal([...view.innerHTML.matchAll(/data-lab-side="word" data-id="(\d+)"/g)].length, 1);
  match(ids[0], ids[0]); action('finish');
  assert.match(view.innerHTML, /首次答对 1 \/ 1/);
  assert.equal(app.run('getDueReviewIndices().length'), 0);
});

test('word parts require correct order, offer a worked answer, and complete all three words', () => {
  const { app, view, click, action } = openLab();
  action('parts');
  for (let n = 0; n < 3; n++) {
    const gloss = /id="labTitle" tabindex="-1">([^<]+)/.exec(view.innerHTML)[1];
    const choices = [...view.innerHTML.matchAll(/data-lab-piece="(\d+)"[^>]*>\s*<b>([^<]+)<\/b>/g)]
      .map(match => ({ index: match[1], label: match[2] }));
    const data = JSON.parse(app.run('JSON.stringify(WORDS.slice(0, 50))'));
    const word = data.find(w => w.meaning.split(/[：:]/)[0].trim() === gloss);
    assert.ok(word);
    const parts = word.formula.slice(0, word.formula.indexOf('→')).filter(p => p !== '+')
      .map(label => choices.find(p => p.label === label.match(/^[a-z-]+/i)[0]));
    assert.ok(parts.every(Boolean));
    for (const card of n === 0 ? [...parts].reverse() : parts) click({ labPiece: card.index });
    action('check');
    if (n === 0) { assert.match(view.innerHTML, /查看拆解/); action('reveal'); }
    assert.match(view.innerHTML, /data-lab-action="next"/);
    assert.ok(view.innerHTML.includes(word.word));
    action('next');
  }
  assert.match(view.innerHTML, /首次答对 2 \/ 3/);
  action('setup');
  assert.match(view.innerHTML, /id="labUnit"/);
  assert.equal(app.run('Object.keys(reviewData.words).length'), 3);
});
