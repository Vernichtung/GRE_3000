// Every course level teaches five consecutive entries. Review and free practice
// share the same vocabulary, but only course completion opens the next level.
window.dailyLesson = (() => {
  const storageKey = 'vocab3000_daily_lesson_v1';
  const limit = 5;
  const levels = Math.ceil(WORDS.length / limit);
  const byId = new Map(WORDS.map(word => [word.id, word]));
  const levelWords = level => WORDS.slice((level - 1) * limit, level * limit);
  const blank = () => ({ version: 2, history: [], session: null });
  let course = blank();
  let lastRaw;
  let ui;
  let page = null;
  let pathSignature;

  function cloze(sentence, word) {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const token = new RegExp('(^|[^\\p{L}\\p{N}_])' + escaped + '(?![\\p{L}\\p{N}_])', 'giu');
    return sentence.replace(token, '$1_____');
  }

  function question(word, position) {
    // A cloze must remove a complete headword from an actual example. If all
    // examples use an inflected form, use a meaning question for this word.
    const sample = word.contexts.findIndex(ctx => cloze(ctx.en, word.word) !== ctx.en);
    const kind = position % 2 === 0 && sample >= 0 ? 'cloze' : 'meaning';
    const otherWords = WORDS.filter(w => w.id !== word.id && w.meaning.split(/[：:；;]/)[0] !== word.meaning.split(/[：:；;]/)[0]);
    const samePart = otherWords.filter(w => w.pos === word.pos);
    const pool = samePart.length >= 3 ? samePart : otherWords;
    const options=new Map();
    for(const candidate of shuffle(pool)){
      options.set(candidate.meaning.split(/[：:；;]/)[0],candidate.id);
      if(options.size===3)break;
    }
    const choices=shuffle([word.id,...options.values()]);
    return { id: word.id, kind, sample: kind === 'cloze' ? sample : 0, choices, chosen: null, hint: false };
  }

  function validRound(data) {
    if (!data || !Array.isArray(data.items) || !data.items.length || data.items.length > limit) return false;
    if (!Number.isInteger(data.index) || data.index < 0 || data.index > data.items.length) return false;
    if (new Set(data.items.map(q => q?.id)).size !== data.items.length) return false;
    if (data.index === data.items.length ? !/^\d{4}-\d{2}-\d{2}$/.test(data.completed) : data.completed !== null) return false;
    return data.items.every((q, i) => {
      const word = byId.get(q?.id);
      return word && ['meaning', 'cloze'].includes(q.kind) && Number.isInteger(q.sample) && word.contexts[q.sample]
        && typeof q.hint === 'boolean'
        && Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices).size === 4
        && q.choices.every(id => byId.has(id)) && q.choices.includes(q.id)
        && (q.chosen === null ? i >= data.index : i <= data.index && q.choices.includes(q.chosen));
    });
  }

  const missedIds = round => round.items.filter(q => q.chosen !== q.id).map(q => q.id);

  function matchesLevel(round, level) {
    const words = levelWords(level);
    return round.items.length === words.length && words.every(w => round.items.some(q => q.id === w.id));
  }

  function validCourse(data) {
    if (!data || data.version !== 2 || !Array.isArray(data.history) || data.history.length > levels) return false;
    if (!data.history.every((entry, i) => entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.day)
      && Array.isArray(entry.missed) && new Set(entry.missed).size === entry.missed.length
      && entry.missed.every(id => levelWords(i + 1).some(w => w.id === id)))) return false;
    const round = data.session;
    if (round === null) return data.history.length < levels;
    if (!validRound(round) || !Number.isInteger(round.level)) return false;
    if (round.level === 0) return !data.history.length; // An imported, pre-course round.
    if (round.level < 1 || round.level > levels || !matchesLevel(round, round.level)) return false;
    if (!round.completed) return round.level === data.history.length + 1;
    const entry = data.history[round.level - 1];
    return round.level === data.history.length && entry.day === round.completed
      && entry.missed.length === missedIds(round).length && entry.missed.every(id => missedIds(round).includes(id));
  }

  function readSaved(data) {
    if (validCourse(data)) return data;
    if (!data || data.version !== undefined || !validRound(data)) return blank();
    const level = matchesLevel(data, 1) ? 1 : 0;
    const history = level && data.completed ? [{ day: data.completed, missed: missedIds(data) }] : [];
    return { version: 2, history, session: { ...data, level } };
  }

  function restore() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw !== lastRaw) {
        lastRaw = raw;
        try { course = readSaved(JSON.parse(raw || 'null')); }
        catch { course = blank(); }
      }
    } catch {}
  }

  function save() {
    try {
      const raw = JSON.stringify(course);
      localStorage.setItem(storageKey, raw);
      lastRaw = raw;
    } catch {}
  }

  function bind() {
    if (ui) return;
    ui = {};
    for (const name of ['Card', 'Title', 'Detail', 'Progress', 'ProgressText', 'Prompt', 'Options', 'Feedback', 'Action', 'Hint']) {
      ui[name] = document.getElementById('lesson' + name);
    }
    ui.Title.tabIndex = -1;
    ui.Path = document.getElementById('lessonLevelPath');
    ui.Path.addEventListener('click', event => {
      const target = event.target.closest('[data-course-level]');
      if (!target || target.disabled) return;
      const level = Number(target.dataset.courseLevel);
      restore();
      if (!Number.isInteger(level) || level < 1 || level > levels) return;
      if (level <= course.history.length) {
        switchMode('quiz', levelWords(level).map(word => WORDS.indexOf(word)));
        el.mainLayout.focus();
      } else if (level === course.history.length + 1) start();
    });
    ui.Path.addEventListener('change', event => {
      if (event.target.id !== 'lessonChapter') return;
      page = Number(event.target.value);
      renderPath();
      ui.Path.querySelector('#lessonChapter')?.focus();
    });
    ui.Action.addEventListener('click', next);
    ui.Hint.addEventListener('click', () => {
      restore();
      if (course.session?.completed) {
        const missed = missedIds(course.session);
        if (missed.length) {
          switchMode('quiz', missed.map(id => WORDS.indexOf(byId.get(id))));
          el.mainLayout.focus();
        }
      } else showHint();
    });
    ui.Options.addEventListener('click', event => {
      const option = event.target.closest('.lesson-option');
      if (option && !option.disabled) answer(Number(option.dataset.wordId), Number(option.dataset.questionId));
    });
  }

  function renderPath() {
    const completed = course.history.length;
    const chapterCount = Math.ceil(levels / 10);
    if (!Number.isInteger(page) || page < 0 || page >= chapterCount) page = Math.min(chapterCount - 1, Math.floor(completed / 10));
    const signature = completed + ':' + page;
    if (pathSignature === signature) return;
    pathSignature = signature;
    const chapters = Array.from({length: chapterCount}, (_, i) =>
      `<option value="${i}"${i === page ? ' selected' : ''}>第 ${i + 1} 组 · 关卡 ${i * 10 + 1}–${Math.min(i * 10 + 10, levels)}</option>`).join('');
    const nodes = Array.from({length: Math.min(10, levels - page * 10)}, (_, i) => {
      const level = page * 10 + i + 1;
      const status = level <= completed ? 'done' : level === completed + 1 ? 'current' : 'locked';
      const text = {done: '已通关', current: '可挑战', locked: '未解锁'}[status];
      const instructions = status === 'done' ? '，点击复习' : status === 'locked' ? `，先完成第 ${level - 1} 关` : '';
      return `<button type="button" class="level-node" data-course-level="${level}" data-status="${status}"
       aria-label="第 ${level} 关，${text}${instructions}" ${status === 'locked' ? 'disabled' : status === 'current' ? 'aria-current="step"' : ''}>
       <strong>${level}</strong><span>${text}</span></button>`;
    }).join('');
    ui.Path.innerHTML = `<div class="level-path-head"><h2>闯关路线 <small>已完成 ${completed} / ${levels}</small></h2>
      <select id="lessonChapter" aria-label="浏览关卡组">${chapters}</select></div><div class="level-track">${nodes}</div>`;
  }

  function show(name, visible) {
    ui[name].classList.toggle('hidden', !visible);
  }

  function refresh() {
    bind();
    restore();
    renderPath();
    const session = course.session;
    const level = session ? session.level : course.history.length + 1;
    const label = level === 0 ? '旧版续课' : `第 ${level} 关`;
    const total = session ? session.items.length : levelWords(level).length;
    const q = session?.items[session.index];
    const phase = !session ? 'ready' : !q ? 'complete' : q.chosen === null ? 'question' : 'feedback';
    ui.Card.dataset.phase = phase;
    const answered = session ? session.items.filter(item => item.chosen !== null).length : 0;
    ui.Progress.max = Math.max(1, total);
    ui.Progress.value = answered;
    ui.ProgressText.textContent = `${label} · 已完成 ${answered} / ${total} 题`;
    show('Options', !!q);
    show('Hint', phase === 'question');
    show('Action', phase !== 'question');
    show('Feedback', phase === 'feedback' || (phase === 'question' && q.hint));
    show('Prompt', !!q);
    ui.Feedback.textContent = '';
    ui.Feedback.removeAttribute('data-result');

    if (phase === 'ready') {
      ui.Title.textContent = `今日挑战 · ${label}`;
      ui.Detail.textContent = `在语境中练习本关的 ${total} 个词。完成全部题目${level < levels ? '即可解锁下一关' : '即可完成整条路线'}。`;
      ui.Action.textContent = `开始第 ${level} 关`;
      return;
    }
    if (phase === 'complete') {
      const missed = session.items.filter(item => item.id !== item.chosen).map(item => byId.get(item.id).word);
      const final = level === levels;
      ui.Title.textContent = final ? '全部关卡已完成！' : level === 0 ? '旧版课程已完成' : `${label}通关！`;
      ui.Detail.textContent = `答对 ${total - missed.length} / ${total} 题。`
        + (final ? '你已练完全部 '+WORDS.length+' 词。' : level === 0 ? '现在可以开始第 1 关。' : `第 ${level + 1} 关已解锁。`)
        + (missed.length ? `待复习：${missed.join('、')}。` : '这些词已排入下次复习。');
      ui.Action.textContent = final ? '返回动画词表' : `开始第 ${level + 1} 关`;
      if (missed.length) {
        show('Hint', true);
        ui.Hint.disabled = false;
        ui.Hint.textContent = `重练本关错词（${missed.length}）`;
      }
      return;
    }
    const word = byId.get(q.id);
    const context = word.contexts[q.sample];
    ui.Title.textContent = q.kind === 'cloze' ? '哪个词能补全句子？' : `句中的 ${word.word} 是什么意思？`;
    ui.Detail.textContent = `第 ${session.index + 1} 题 · ${q.kind === 'cloze' ? '语境填空' : '词义辨析'}`;
    ui.Prompt.textContent = q.kind === 'cloze' ? cloze(context.en, word.word) : context.en;
    const revealed = phase === 'feedback';
    ui.Options.innerHTML = q.choices.map(id => {
      const item = byId.get(id);
      const result = revealed && (id === q.id ? 'correct' : id === q.chosen ? 'wrong' : '');
      const label = result === 'correct' ? '正确答案 · ' : result === 'wrong' ? '你的选择 · ' : '';
      const value = q.kind === 'cloze' ? item.word : item.meaning.split(/[：:；;]/)[0];
      return `<button type="button" class="lesson-option" data-word-id="${id}" data-question-id="${q.id}"`
        + (result ? ` data-result="${result}"` : '') + (revealed ? ' disabled' : '') + `>${label}${escapeHtml(value)}</button>`;
    }).join('');
    if (revealed) {
      const correct = q.id === q.chosen;
      ui.Feedback.dataset.result = correct ? 'correct' : 'wrong';
      const chosen = byId.get(q.chosen);
      const contrast = correct ? '' : `\n你选的 ${chosen.word} 表示「${chosen.meaning}」。`;
      ui.Feedback.textContent = `${correct ? '答对了' : '正确答案'} · ${word.word} ${word.ipa}：${word.meaning}${contrast}\n${context.en}\n${context.zh}\n${word.hook}`;
      ui.Action.textContent = session.index + 1 === total ? '查看学习小结' : '下一题';
    } else {
      ui.Hint.textContent = q.hint ? '已显示提示' : '需要提示';
      ui.Hint.disabled = q.hint;
      if (q.hint) ui.Feedback.textContent = q.kind === 'cloze'
        ? `词性：${word.pos} · 首字母：${word.word[0]}\n${cloze(context.zh, word.word)}`
        : `再看一个语境：${word.contexts[(q.sample + 1) % word.contexts.length].en}`;
    }
  }

  function start() {
    restore();
    if (!course.session || course.session.completed) {
      const level = course.history.length + 1;
      if (level > levels) { switchMode('study'); el.mainLayout.focus(); return; }
      const items = levelWords(level).map(question);
      course.session = { level, items, index: 0, completed: null };
      page = Math.floor((level - 1) / 10);
      save();
    }
    refresh();
    ui.Title.focus();
  }

  function answer(id, questionId) {
    restore();
    const session = course.session;
    const q = session?.items[session.index];
    if (!q || q.id !== questionId || q.chosen !== null || !q.choices.includes(id)) { refresh(); return; }
    q.chosen = id;
    save();
    const correct = id === q.id;
    recordReviewAnswer(q.id, correct);
    recordStudyActivity();
    el.topStreakNum.textContent = visibleStudyStreak();
    playSfx(correct ? 'ok' : 'bad');
    if (correct) addXp(15);
    renderReviewStatus();
    if (typeof renderLearningOverview === 'function') renderLearningOverview();
    refresh();
    ui.Action.focus();
  }

  function showHint() {
    const displayed = course.session?.items[course.session.index]?.id;
    restore();
    const session = course.session;
    const q = session?.items[session.index];
    if (!q || q.id !== displayed || q.chosen !== null || q.hint) { refresh(); return; }
    q.hint = true;
    save();
    refresh();
    ui.Options.querySelector('button')?.focus();
  }

  function next() {
    const previous = course.session && [course.session.level, course.session.index, course.session.items[course.session.index]?.chosen];
    restore();
    const session = course.session;
    if (!!previous !== !!session || previous && (previous[0] !== session.level || previous[1] !== session.index
      || previous[2] !== session.items[session.index]?.chosen)) { refresh(); return; }
    if (!session || session.completed) { start(); return; }
    if (session.items[session.index].chosen === null) return;
    session.index++;
    if (session.index === session.items.length) {
      session.completed = localDateKey();
      if (session.level > 0) course.history.push({ day: session.completed, missed: missedIds(session) });
      page = Math.min(Math.floor((levels - 1) / 10), Math.floor(course.history.length / 10));
    }
    save();
    refresh();
    if (session.completed) {
      playSfx('win');
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) launchConfetti(32);
    }
    ui.Title.focus();
  }

  window.addEventListener('storage', event => {
    if (event.key === storageKey && ui && state.mode === 'lesson') refresh();
  });
  function overview() {
    restore();
    const current = course.session && !course.session.completed ? course.session : null;
    return { done: course.history.length, total: levels, current: current?.level, question: current ? current.index+1 : null };
  }
  return { refresh, start, next, overview, acceptsSnapshot: data => validCourse(data) || (data?.version === undefined && validRound(data)) };
})();
