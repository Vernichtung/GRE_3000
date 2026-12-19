// A short, optional retrieval check from a study word or a specific example.
window.recallPractice = (() => {
  let ui, current;
  const gloss = word => word.meaning.split(/[：:]/)[0].trim();

  function bind() {
    if (ui) return;
    ui = {};
    for (const name of ['Dialog','Title','Lead','Prompt','Options','Hint','Feedback','Done','Close']) {
      ui[name] = document.getElementById('recall' + name);
    }
    ui.Close.addEventListener('click', close);
    ui.Done.addEventListener('click', close);
    ui.Dialog.addEventListener('close', () => { current = null; });
    ui.Hint.addEventListener('click', () => {
      if (!current || current.answered) return;
      ui.Prompt.textContent = current.example.en;
      ui.Hint.hidden = true;
    });
    ui.Options.addEventListener('click', event => {
      const choice = event.target.closest('[data-recall-id]');
      if (choice && !choice.disabled) answer(Number(choice.dataset.recallId));
    });
  }

  function open(word, sample, mode) {
    bind();
    const example = sample === -1 && word.phrase ? {en: word.phrase, zh: gloss(word)} : word.contexts[sample] || word.contexts[0];
    const meanings = new Set([gloss(word)]);
    const others = shuffle(WORDS.filter(w => w.id !== word.id));
    // Select distinct definitions, preferring words with the same part of speech.
    const choices = [word];
    for (const option of [...others.filter(w => w.pos === word.pos), ...others]) {
      if (meanings.has(gloss(option))) continue;
      choices.push(option);
      meanings.add(gloss(option));
      if (choices.length === 3) break;
    }
    pausePlayback();
    current = {word, example, choices, answered: false};
    ui.Dialog.dataset.outcome = 'question';
    ui.Title.textContent = mode === 'context' ? '读句辨义' : '回忆词义';
    ui.Lead.textContent = mode === 'context' ? `在这个语境里，${word.word} 是什么意思？` : `你还记得 ${word.word} 的意思吗？`;
    ui.Prompt.textContent = mode === 'context' ? example.en : '';
    ui.Feedback.textContent = '';
    ui.Done.hidden = true;
    ui.Hint.hidden = mode === 'context';
    ui.Options.innerHTML = shuffle(choices).map(item => `<button type="button" data-recall-id="${item.id}">${escapeHtml(gloss(item))}</button>`).join('');
    ui.Dialog.showModal();
    ui.Options.querySelector('button')?.focus();
  }

  function answer(id) {
    if (!current || current.answered) return;
    const chosen = current.choices.find(item => item.id === id);
    if (!chosen) return;
    current.answered = true;
    const {word, example} = current;
    const right = id === word.id;
    const schedule = recordReviewAnswer(word.id, right);
    el.topStreakNum.textContent = recordStudyActivity();
    playSfx(right ? 'ok' : 'bad');
    ui.Dialog.dataset.outcome = right ? 'correct' : 'wrong';
    ui.Options.querySelectorAll('button').forEach(button => {
      const value = Number(button.dataset.recallId);
      button.disabled = true;
      if (value === word.id || value === chosen.id) {
        const correct = value === word.id;
        button.dataset.result = correct ? 'correct' : 'wrong';
        button.textContent = (correct ? '正确答案 · ' : '你的选择 · ') + button.textContent;
      }
    });
    ui.Hint.hidden = true;
    ui.Prompt.textContent = example.en;
    ui.Feedback.textContent = [right ? '答对了！' : `再看一遍：你选的释义对应 ${chosen.word}。`,
      `${word.word}：${gloss(word)}`, example.zh, word.hook,
      right ? `下次复习：${schedule.due}。` : '今天的复习清单里会再见到这个词。'].join('\n');
    ui.Done.hidden = false;
    ui.Done.focus();
  }

  function close() {
    if (ui?.Dialog.open) ui.Dialog.close();
    current = null;
  }
  return {open, close};
})();
