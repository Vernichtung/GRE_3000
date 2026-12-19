// Two short, untimed activities use the vocabulary and review history already on this device.
window.wordLab = (() => {
  let view;
  let announcer;
  let unit = 1;
  let round;
  let recipes;
  const hoverFocus = selector => view.querySelector(selector)?.focus({ preventScroll: true });
  const zh = word => word.meaning.split(/[：:]/)[0].trim() || word.meaning;
  const unitWords = () => WORDS.slice((unit - 1) * 50, unit * 50);

  // Only offer a spelling puzzle when every piece has a gloss and the pieces
  // reproduce the headword exactly in order. Other formulas remain study cues.
  function buildRecipes() {
    const result = new Map();
    for (const word of WORDS) {
      if(word.score){result.set(word.id,spellingBlocks(word));continue}
      const arrow = word.formula.indexOf('→');
      if (arrow < 0) continue;
      const labels = word.formula.slice(0, arrow).filter(part => part !== '+');
      if (labels.length < 2 || labels.length > 3) continue;
      const parts = labels.map(label => /^([a-z-]+)\s*[（(]([^）)]+)[）)]$/i.exec(label.trim()));
      if (parts.some(part => !part)) continue;
      const pieces = parts.map(([, label, gloss]) => ({ label, gloss, letters: label.replace(/-/g, '').toLowerCase() }));
      if (pieces.map(piece => piece.letters).join('') === word.word.toLowerCase()
          && new Set(pieces.map(piece => piece.letters)).size === pieces.length) result.set(word.id, pieces);
    }
    return result;
  }

  function open() {
    if (!view) {
      view = document.getElementById('activityView');
      // Keep the live region mounted between board renders so assistive
      // technology receives the same feedback as a sighted learner.
      announcer = document.createElement('span');
      announcer.className = 'lab-announcer';
      announcer.setAttribute('role', 'status');
      announcer.setAttribute('aria-live', 'polite');
      announcer.setAttribute('aria-atomic', 'true');
      view.insertAdjacentElement?.('afterend', announcer);
      view.addEventListener('click', onClick);
      view.addEventListener('change', event => {
        if (event.target.id === 'labUnit') unit = Number(event.target.value);
      });
      unit = state.unit;
    }
    render();
  }

  function begin(mode, retryWords) {
    const group = unitWords();
    let queue;
    if (retryWords) queue = [...retryWords];
    else if (mode === 'match') {
      const meanings = new Set();
      queue = shuffle(group).filter(word => {
        const gloss = zh(word);
        if (meanings.has(gloss)) return false;
        meanings.add(gloss);
        return true;
      }).slice(0, 4);
    } else {
      recipes ||= buildRecipes();
      queue = shuffle(group.filter(word => recipes.has(word.id))).slice(0, 3);
    }
    if (!queue.length) return;
    round = { mode, queue, step: 0, reported: new Map(), matched: new Set(), selected: {},
      meanings: shuffle(queue), message: '', outcome: '', finished: false };
    if (mode === 'parts') dealPieces();
    render();
    hoverFocus('#labTitle');
  }

  function report(word, correct) {
    if (round.reported.has(word.id)) return;
    round.reported.set(word.id, correct);
    recordReviewAnswer(word.id, correct);
    recordStudyActivity();
    el.topStreakNum.textContent = visibleStudyStreak();
    playSfx(correct ? 'ok' : 'bad');
  }

  function dealPieces() {
    const word = round.queue[round.step];
    const answer = recipes.get(word.id);
    const seen = new Set(answer.map(piece => piece.letters));
    const deck = [...answer];
    const candidates = shuffle(unitWords().flatMap(item => recipes.get(item.id) || []));
    for (const piece of candidates) {
      if (seen.has(piece.letters)) continue;
      seen.add(piece.letters);
      deck.push(piece);
      if (deck.length === answer.length + 2) break;
    }
    round.deck = shuffle(deck);
    round.picks = [];
    round.revealed = false;
    round.message = '';
    round.outcome = '';
  }

  function pickMatch(side, id) {
    if (!['word', 'meaning'].includes(side) || !round.queue.some(w => w.id === id) || round.matched.has(id)) return;
    round.selected[side] = round.selected[side] === id ? null : id;
    const { word, meaning } = round.selected;
    round.message = '';
    round.outcome = '';
    if (word && meaning) {
      const target = round.queue.find(w => w.id === word);
      report(target, word === meaning);
      if (word === meaning) {
        round.matched.add(word);
        round.message = `${target.word} = ${zh(target)}。`;
        round.outcome = 'right';
      } else {
        const picked = round.queue.find(w => w.id === meaning);
        round.message = `再试一次。「${zh(picked)}」对应 ${picked.word}；${target.word} 表示「${zh(target)}」。`;
        round.outcome = 'wrong';
      }
      round.selected = {};
    }
    render();
    if (round.queue.length === round.matched.size) hoverFocus('[data-lab-action="finish"]');
    else if (round.selected[side]) hoverFocus(`[data-lab-side="${side === 'word' ? 'meaning' : 'word'}"]:not(:disabled)`);
    else hoverFocus('[data-lab-side="word"]:not(:disabled)');
  }

  function checkParts(reveal = false) {
    if (round.revealed) return;
    const word = round.queue[round.step];
    const answer = recipes.get(word.id);
    if (!reveal && round.picks.length !== answer.length) return;
    const right = !reveal && answer.every((part, i) => part.letters === round.deck[round.picks[i]].letters);
    report(word, right);
    round.outcome = right ? 'right' : 'wrong';
    if (right || reveal) {
      round.revealed = true;
      round.picks = answer.map(part => round.deck.findIndex(card => card.letters === part.letters));
      round.message = `${word.word} · ${word.meaning}\n${word.hook}`;
    } else {
      const firstError = answer.findIndex((part, i) => part.letters !== round.deck[round.picks[i]].letters);
      round.message = `第 ${firstError + 1} 个位置需要表示「${answer[firstError].gloss}」的片段；点选该位置可以移除。\n也可以查看完整拆解。`;
    }
    render();
    hoverFocus(round.revealed ? '[data-lab-action="next"]' : '[data-lab-slot]');
  }

  function onClick(event) {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const data = button.dataset;
    if (data.labAction === 'setup') { round = null; render(); hoverFocus('#labTitle'); return; }
    if (!round) {
      if (['match', 'parts'].includes(data.labAction)) begin(data.labAction);
      return;
    }
    if (round.finished) {
      if (data.labAction === 'retry') begin(round.mode, missed());
      if (data.labAction === 'again') begin(round.mode);
      return;
    }
    if (round.mode === 'match') {
      if (data.labSide) pickMatch(data.labSide, Number(data.id));
      else if (data.labAction === 'finish' && round.queue.length === round.matched.size) finish();
      return;
    }
    if (data.labAction === 'next' && round.revealed) {
      if (++round.step === round.queue.length) { finish(); return; }
      dealPieces(); render(); hoverFocus('#labTitle');
    } else if (data.labPiece !== undefined && !round.revealed) {
      const index = Number(data.labPiece);
      if (!round.deck[index] || round.picks.includes(index) || round.picks.length === recipes.get(round.queue[round.step].id).length) return;
      round.picks.push(index);
      round.message = '';
      render();
      hoverFocus(round.picks.length === recipes.get(round.queue[round.step].id).length
        ? '[data-lab-action="check"]' : '[data-lab-piece]:not(:disabled)');
    } else if (data.labSlot !== undefined && !round.revealed) {
      const removed = round.picks.splice(Number(data.labSlot), 1)[0];
      round.message = '';
      render(); hoverFocus(`[data-lab-piece="${removed}"]`);
    } else if (data.labAction === 'check') checkParts();
    else if (data.labAction === 'reveal' && round.reported.has(round.queue[round.step].id)) checkParts(true);
  }

  function missed() { return round.queue.filter(w => round.reported.get(w.id) === false); }
  function finish() { round.finished = true; render(); hoverFocus('#labTitle'); }
  const act = (action, label, primary = false, disabled = false) =>
    `<button type="button" data-lab-action="${action}" class="lab-btn${primary ? ' lab-primary' : ''}"${disabled ? ' disabled' : ''}>${label}</button>`;

  function lobby() {
    const units = Array.from({ length: Math.ceil(WORDS.length / 50) }, (_, i) =>
      `<option value="${i + 1}"${i + 1 === unit ? ' selected' : ''}>第 ${i + 1} 组 · ${i * 50 + 1}–${Math.min(WORDS.length, (i + 1) * 50)}</option>`).join('');
    return `<div class="lab-heading"><h2 id="labTitle" tabindex="-1">互动工坊</h2>
      <label class="lab-unit-label">练习词组 <select id="labUnit">${units}</select></label></div>
      <div class="lab-activities">
        <button type="button" data-lab-action="match" class="lab-choice">
          <span class="lab-demo" aria-hidden="true"><i>word</i><b>＝</b><i>释义</i></span>
          <strong>词义配对</strong><span>将 4 个英文词与中文释义一一配对。</span>
        </button>
        <button type="button" data-lab-action="parts" class="lab-choice">
          <span class="lab-demo" aria-hidden="true"><i>en-</i><b>＋</b><i>thrall</i></span>
          <strong>单词拼装</strong><span>根据释义和拼写线索，依次拼出 3 个单词。</span>
        </button>
      </div>`;
  }
  function render() {
    announcer.textContent = round?.message || '';
    if (!round) { view.innerHTML = lobby(); return; }
    const match = round.mode === 'match';
    const title = match ? '词义配对' : '单词拼装';
    const completed = match ? round.matched.size : Math.min(round.step + (round.revealed ? 1 : 0), round.queue.length);
    const meta = `<div class="lab-topline"><span>第 ${unit} 组 · ${title}</span>${act('setup', '返回工坊')}</div>`;
    const meter = `<div class="lab-meter"><progress max="${round.queue.length}" value="${completed}" aria-label="本轮完成进度"></progress><span>${completed} / ${round.queue.length}</span></div>`;
    if (round.finished) {
      const wrong = missed();
      view.innerHTML = `${meta}<section class="lab-board"><h2 id="labTitle" tabindex="-1">本轮完成</h2>
        <p class="lab-copy">首次答对 ${round.queue.length - wrong.length} / ${round.queue.length} 词。</p>
        <ul class="lab-results">${round.queue.map(w => `<li><strong lang="en">${escapeHtml(w.word)}</strong><span>${escapeHtml(zh(w))}</span><small>${round.reported.get(w.id) ? '已答对' : '需复习'}</small></li>`).join('')}</ul>
        <div class="lab-actions">${wrong.length ? act('retry', `重练错词（${wrong.length}）`, true) : ''}${act('again', '再来一轮', !wrong.length)}</div></section>`;
      return;
    }
    const status = `<p class="lab-feedback" data-tone="${round.outcome}">${escapeHtml(round.message)}</p>`;
    if (match) {
      const column = (words, side) => `<div class="lab-column" role="group" aria-label="${side === 'word' ? '英文单词' : '中文释义'}">${words.map(w => {
        const done = round.matched.has(w.id);
        return `<button type="button" class="lab-tile" data-lab-side="${side}" data-id="${w.id}" aria-pressed="${round.selected[side] === w.id}"${done ? ' disabled' : ''}>
          ${done ? '<span aria-label="已配对">✓</span> ' : ''}${escapeHtml(side === 'word' ? w.word : zh(w))}</button>`;
      }).join('')}</div>`;
      view.innerHTML = `${meta}<section class="lab-board">${meter}<h2 id="labTitle" tabindex="-1">找到对应的词义</h2>
        <p class="lab-copy">在两列中各选一项；再次点选可取消。</p>
        <div class="lab-pairs">${column(round.queue, 'word')}${column(round.meanings, 'meaning')}</div>${status}
        ${completed === round.queue.length ? act('finish', '查看结果', true) : ''}</section>`;
      return;
    }
    const word = round.queue[round.step], pieces = recipes.get(word.id);
    const slots = pieces.map((part, i) => {
      const card = round.deck[round.picks[i]];
      return card && !round.revealed
        ? `<button type="button" class="lab-slot filled" data-lab-slot="${i}" aria-label="移除第 ${i + 1} 个词素 ${escapeHtml(card.label)}">${escapeHtml(card.label)}</button>`
        : `<span class="lab-slot${card ? ' filled' : ''}">${card ? escapeHtml(card.label) : `词素 ${i + 1}`}</span>`;
    }).join('<span aria-hidden="true">＋</span>');
    const shelf = round.deck.map((card, i) =>
      `<button type="button" class="lab-piece" data-lab-piece="${i}"${round.picks.includes(i) || round.picks.length === pieces.length ? ' disabled' : ''}>
        <b>${escapeHtml(card.label)}</b><span>${escapeHtml(card.gloss)}</span></button>`).join('');
    view.innerHTML = `${meta}<section class="lab-board">${meter}<h2 id="labTitle" tabindex="-1">${escapeHtml(zh(word))}</h2>
      <p class="lab-copy">${escapeHtml(word.pos)} · 从左到右组合 ${pieces.length} 个拼写片段。</p>
      <div class="lab-slots" role="group" aria-label="已选词素">${slots}</div>
      ${round.revealed ? '' : `<div class="lab-shelf" role="group" aria-label="备选词素">${shelf}</div>`}${status}
      <div class="lab-actions">${round.revealed ? act('next', round.step + 1 === round.queue.length ? '查看结果' : '下一词', true)
        : act('check', '检查组合', true, round.picks.length !== pieces.length) + (round.reported.has(word.id) ? act('reveal', '查看拆解') : '')}</div></section>`;
  }
  return { open };
})();
