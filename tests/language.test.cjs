const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./app-harness.cjs');

test('3,062 US transcriptions and 9,186 bilingual examples are present and searchable', () => {
  const app = createApp();
  const words = app.run('WORDS');
  const seen = new Set();
  assert.equal(words.length, 3062);
  for (const w of words) {
    assert.match(w.ipa, /^\/[ˈˌa-zæɑɚɝːɛʒʃɪʊŋəɡʌθɔð]+\/$/u, w.word);
    assert.match(w.ipa, /[aeiouæɑɚɝɛɪʊəʌɔ]/u, w.word);
    assert.doesNotMatch(w.ipa, /ˈ.+ˈ/, w.word);
    assert.deepEqual(Array.from(w.contexts, c => c.reg), ['dict', 'journal', 'fiction']);
    for (const c of w.contexts) {
      assert.match(c.en, /[.!?…][’”'"]?$/u, c.en);
      assert.match(c.zh, /\p{Script=Han}.*[。？！…][’”'"]?$/u, c.zh);
      assert.doesNotMatch(c.en + c.zh, /[~|<>]/);
      const key = c.en.toLowerCase();
      assert(!seen.has(key), c.en);
      seen.add(key);
    }
  }
  assert.equal(seen.size, 9186);
  assert.equal(app.run('matchingContexts("", "all").length'), 9186);
  assert(app.run('matchingContexts("dismantle", "all").slice(0,3).every(row => row.w.id === 3062)'));
  assert.equal(app.run('WORDS.every(w => w.contexts.every(c => highlightTargetWord(c.en,w.word).includes("ctx-hl")))'), true);
  for (const reg of ['dict', 'journal', 'fiction']) {
    assert.equal(app.run('matchingContexts("", "' + reg + '").length'), 3062);
  }
  assert(app.run('matchingContexts("naive", "all").some(({w}) => w.word === "naïve")'));
  assert(app.run('matchingContexts(WORDS.at(-1).ipa, "all").some(({w}) => w.id === 3062)'));
  assert(app.run('matchingContexts(WORDS.at(-1).contexts[2].zh,"fiction").some(({w})=>w.id===3062)'));
});

test('stress and voicing follow the sense taught', () => {
  const words = createApp().run('WORDS');
  const byWord = new Map(words.map(w => [w.word, w]));
  for (const [word, ipa] of Object.entries({
    minute:'/maɪˈnuːt/', august:'/ɔːˈɡʌst/', diffuse:'/dɪˈfjuːz/', advocate:'/ˈædvəˌkeɪt/',
    frequent:'/friˈkwɛnt/', abuse:'/əˈbjuːz/', entrance:'/ˈɛntrəns/', dogged:'/ˈdɔːɡɪd/',
    contract:'/kənˈtrækt/', appropriate:'/əˈproʊpriˌeɪt/', dismantle:'/dɪsˈmæntəl/'
  })) assert.equal(byWord.get(word).ipa, ipa, word);
  assert.match(byWord.get('content').ipaNote, /kənˈtɛnt/);
  assert.match(byWord.get('delegate').ipaNote, /ɡeɪt/);
});

test('study filters and translation toggles work across the original and expanded lists', () => {
  const app = createApp();
  for (const id of [1, 600, 601, 3062]) {
    app.run('state.ctxReg="all"; state.hideZh=false; switchMode("study", ' + (id - 1) + ')');
    assert.equal(app.element('wordIpa').textContent, app.run('WORDS[state.currentIdx].ipa'));
    assert.equal(app.element('usageCue').hidden, id <= 600);
    const html = () => app.element('wordCtxList').innerHTML;
    assert.equal((html().match(/class="ctx-item"/g) || []).length, 3);
    app.element('toggleZhBtn').dispatch('click');
    assert.equal((html().match(/ctx-zh masked/g) || []).length, 3);
    app.run('state.ctxReg="fiction";renderWordContexts()');
    assert.equal((html().match(/class="ctx-item"/g) || []).length, 1);
    assert.match(html(), /情景例句/);
  }
});
