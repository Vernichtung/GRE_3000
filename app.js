// ============================================================
// Pop-Culture Duo Mascot Quips & XP System
// ============================================================
const MASCOT_QUIPS = {
  poke: [
    { tag: '摸鱼彩蛋', text: '🦉 别戳我肚皮啦！再背 5 个词就给你发一枚「卷王勋章」~' },
    { tag: '多邻国梗', text: '💚 今天背了词，多邻国猫头鹰就会很欣慰地收起小锤子！' },
    { tag: '心流 Buff', text: '⚡ 你已经进入「Zone（心流领域）」了，3000 词正在光速掉血！' },
    { tag: '韦氏神器', text: '📖 拿不准同近义词？点一下蓝色的「M-W 词典」，直接召唤韦氏权威例句！' },
    { tag: '二次元打气', text: '✨ 只要画面够抽象，记忆就够深刻！这就是视觉记忆的替身攻击！' }
  ],
  master: [
    { tag: '击杀 +1', text: '🎉 漂亮！又一个 GRE 词被你稳稳收编，XP +10 已到账！' },
    { tag: '丝滑连招', text: '🔥 这波操作太丝滑了！长期记忆槽 +1，离满级词霸更近一步！' },
    { tag: '暴击掌握', text: '🏆 触发「过目不忘」暴击！这个词下次在阅读里见到就是老熟人啦~' }
  ],
  quizOk: [
    { tag: '连击达成', text: '🔥 精准命中！这波看动画猜词直接拿捏，大脑多巴胺拉满！' },
    { tag: '学霸时刻', text: '⚡ 稳得一批！XP +15 到手，连击火苗越烧越旺啦！' },
    { tag: '视觉提取', text: '🎯 画面一闪就能秒选，这才是真正的「母语级」条件反射！' }
  ],
  quizBad: [
    { tag: '别慌稳住', text: '💪 没事没事，错一次反而记得最牢！点下「M-W 词典」瞄一眼再战~' },
    { tag: '蓄力反杀', text: '🛡️ 这词确实有点狡猾，已帮你记入错题本，待会儿专攻反杀它！' }
  ],
  darkOn: [
    { tag: '夜猫模式', text: '🌙 深夜肝词模式启动！护眼 Buff 已加满，戴上睡帽陪你悄悄上分~' }
  ],
  darkOff: [
    { tag: '元气日间', text: '☀️ 元气日间模式切换成功！阳光明媚，最适合刷一波词根动画啦~' }
  ]
};

let xpToastTimer = null;
function addXp(amount) {
  duoStats.xp += amount;
  saveDuoStats();
  if (el.topXpNum) el.topXpNum.textContent = duoStats.xp;
  if (el.xpToast) {
    el.xpToast.textContent = `⚡ +${amount} XP!`;
    el.xpToast.classList.add('show');
    clearTimeout(xpToastTimer);
    xpToastTimer = setTimeout(() => el.xpToast.classList.remove('show'), 1450);
  }
}

function triggerMascot(category, animClass = 'anim-bounce') {
  const pool = MASCOT_QUIPS[category] || MASCOT_QUIPS.poke;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (el.mascotTag) el.mascotTag.textContent = pick.tag;
  if (el.mascotText) el.mascotText.textContent = pick.text;
  if (el.mascotBtn) {
    el.mascotBtn.classList.remove('anim-bounce', 'anim-wiggle');
    void el.mascotBtn.offsetWidth;
    el.mascotBtn.classList.add(animClass);
  }
}

function applyTheme(dark, notifyMascot = false) {
  isDarkMode = !!dark;
  document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  try { localStorage.setItem(THEME_KEY, isDarkMode ? 'dark' : 'light'); } catch (e) {}
  if (el.themeIcon) el.themeIcon.textContent = isDarkMode ? '☀️' : '🌙';
  if (el.themeLabel) el.themeLabel.textContent = isDarkMode ? '日间模式' : '夜间模式';
  if (notifyMascot) {
    playSfx('pop');
    triggerMascot(isDarkMode ? 'darkOn' : 'darkOff', 'anim-bounce');
  }
  renderFrame();
}

// ============================================================
// Contextual Highlight & Speech Helpers
// ============================================================
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function highlightTargetWord(sentence, word) {
  const safe = escapeHtml(sentence);
  const escWord = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const stem = (word.length > 4 && /[ey]$/i.test(word)) ? word.slice(0, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : escWord;
  const re = new RegExp(`(?<![a-zA-Z])((?:${escWord}|${stem})(?:s|es|ed|ing|d|er|est|ly|ies|ied|ation|tion)?)(?![a-zA-Z])`, 'gi');
  return safe.replace(re, '<mark class="ctx-hl">$1</mark>');
}

function speakText(text) {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.94;
      window.speechSynthesis.speak(u);
    }
  } catch (e) {}
}

// ============================================================
// DOM Elements
// ============================================================
const el = {
  mainLayout: document.getElementById('mainLayout'),
  sidebar: document.getElementById('sidebar'),
  stageCol: document.getElementById('stageCol'),
  contextExplorerCol: document.getElementById('contextExplorerCol'),
  modeTabs: document.getElementById('modeTabs'),
  wordList: document.getElementById('wordList'),
  searchInput: document.getElementById('searchInput'),
  filterRow: document.getElementById('filterRow'),
  masteredCount: document.getElementById('masteredCount'),
  topStreakNum: document.getElementById('topStreakNum'),
  topXpNum: document.getElementById('topXpNum'),
  xpToast: document.getElementById('xpToast'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  themeIcon: document.getElementById('themeIcon'),
  themeLabel: document.getElementById('themeLabel'),
  brandOwlBtn: document.getElementById('brandOwlBtn'),
  mascotBtn: document.getElementById('mascotBtn'),
  mascotTag: document.getElementById('mascotTag'),
  mascotText: document.getElementById('mascotText'),
  wordIndexTag: document.getElementById('wordIndexTag'),
  wordMain: document.getElementById('wordMain'),
  wordIpa: document.getElementById('wordIpa'),
  wordPos: document.getElementById('wordPos'),
  typeBadge: document.getElementById('typeBadge'),
  mwDictLink: document.getElementById('mwDictLink'),
  formulaStrip: document.getElementById('formulaStrip'),
  meaningText: document.getElementById('meaningText'),
  hookText: document.getElementById('hookText'),
  subtitleOverlay: document.getElementById('subtitleOverlay'),
  timerBadge: document.getElementById('timerBadge'),
  scrubber: document.getElementById('scrubber'),
  pill1: document.getElementById('pill1'),
  pill2: document.getElementById('pill2'),
  pill3: document.getElementById('pill3'),
  playPauseBtn: document.getElementById('playPauseBtn'),
  replayBtn: document.getElementById('replayBtn'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  speedSeg: document.getElementById('speedSeg'),
  autoNextToggle: document.getElementById('autoNextToggle'),
  speakBtn: document.getElementById('speakBtn'),
  masterBtn: document.getElementById('masterBtn'),
  canvas: document.getElementById('animCanvas'),
  canvasWrap: document.getElementById('canvasWrap'),
  drawerBackdrop: document.getElementById('drawerBackdrop'),
  openDrawerBtn: document.getElementById('openDrawerBtn'),
  // Study contextual
  studyHeader: document.getElementById('studyHeader'),
  studyControlsWrap: document.getElementById('studyControlsWrap'),
  studyInfoGrid: document.getElementById('studyInfoGrid'),
  studyCtxCard: document.getElementById('studyCtxCard'),
  ctxFilterRow: document.getElementById('ctxFilterRow'),
  toggleZhBtn: document.getElementById('toggleZhBtn'),
  wordCtxList: document.getElementById('wordCtxList'),
  // Quiz elements
  quizHud: document.getElementById('quizHud'),
  quizSummaryCard: document.getElementById('quizSummaryCard'),
  mainStageCard: document.getElementById('mainStageCard'),
  quizHeader: document.getElementById('quizHeader'),
  quizQNum: document.getElementById('quizQNum'),
  quizMysteryWord: document.getElementById('quizMysteryWord'),
  quizTypeHint: document.getElementById('quizTypeHint'),
  quizHintBtn: document.getElementById('quizHintBtn'),
  quizReplayBtn: document.getElementById('quizReplayBtn'),
  quizAnswerWrap: document.getElementById('quizAnswerWrap'),
  quizOptions: document.getElementById('quizOptions'),
  spellBox: document.getElementById('spellBox'),
  spellInput: document.getElementById('spellInput'),
  spellSubmitBtn: document.getElementById('spellSubmitBtn'),
  quizFeedback: document.getElementById('quizFeedback'),
  quizFbTitle: document.getElementById('quizFbTitle'),
  quizFbDetail: document.getElementById('quizFbDetail'),
  quizFbCtx: document.getElementById('quizFbCtx'),
  quizFbMwLink: document.getElementById('quizFbMwLink'),
  quizFbSpeakBtn: document.getElementById('quizFbSpeakBtn'),
  quizFbMasterBtn: document.getElementById('quizFbMasterBtn'),
  quizNextBtn: document.getElementById('quizNextBtn'),
  qProgress: document.getElementById('qProgress'),
  qScore: document.getElementById('qScore'),
  qStreak: document.getElementById('qStreak'),
  qAcc: document.getElementById('qAcc'),
  quizTypeSeg: document.getElementById('quizTypeSeg'),
  quizScopeSeg: document.getElementById('quizScopeSeg'),
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  sumScore: document.getElementById('sumScore'),
  sumAcc: document.getElementById('sumAcc'),
  sumStreak: document.getElementById('sumStreak'),
  restartQuizBtn: document.getElementById('restartQuizBtn'),
  retryWrongBtn: document.getElementById('retryWrongBtn'),
  backToStudyBtn: document.getElementById('backToStudyBtn'),
  // Context explorer elements
  expSearchInput: document.getElementById('expSearchInput'),
  expRegRow: document.getElementById('expRegRow'),
  expToggleZhBtn: document.getElementById('expToggleZhBtn'),
  expCountLabel: document.getElementById('expCountLabel'),
  expResultsGrid: document.getElementById('expResultsGrid'),
  expLoadMoreBtn: document.getElementById('expLoadMoreBtn'),
  unitTabs: document.getElementById('unitTabs')
};

const ctx = el.canvas.getContext('2d');
let canvasW = 640, canvasH = 360;

function resizeCanvas() {
  const rect = el.canvasWrap.getBoundingClientRect();
  if (rect.width < 10) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasW = Math.max(300, Math.floor(rect.width));
  canvasH = Math.max(200, Math.floor(rect.height));
  el.canvas.width = canvasW * dpr;
  el.canvas.height = canvasH * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  renderFrame();
}

// ============================================================
// Study Mode Rendering
// ============================================================
function getFilteredWords() {
  const q = state.search.trim().toLowerCase();
  const lo = (state.unit - 1) * 50 + 1;
  const hi = state.unit * 50;
  return WORDS.filter(w => {
    if (!q && (w.id < lo || w.id > hi)) return false;
    if (state.filter === 'unmastered' && masteredSet.has(w.id)) return false;
    if (['root', 'etym', 'logic'].includes(state.filter) && w.type !== state.filter) return false;
    if (q && !w.word.toLowerCase().includes(q) && !w.meaning.toLowerCase().includes(q)) return false;
    return true;
  });
}

function renderSidebar() {
  const items = getFilteredWords();
  const activeId = WORDS[state.currentIdx].id;
  el.masteredCount.textContent = `已掌握 ${masteredSet.size} / ${WORDS.length}`;
  if (!items.length) {
    el.wordList.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:13px;font-weight:700;">没有匹配的单词</div>`;
    return;
  }
  el.wordList.innerHTML = items.map(w => {
    const isAct = w.id === activeId;
    const isM = masteredSet.has(w.id);
    const mwUrl = getMerriamWebsterUrl(w.word);
    return `<div class="word-item ${isAct ? 'active' : ''}" data-id="${w.id}">
      <div class="word-item-left">
        <span class="word-num">${String(w.id).padStart(2, '0')}</span>
        <div class="word-meta">
          <div class="word-name">${escapeHtml(w.word)}</div>
          <div class="word-short">${escapeHtml(w.meaning)}</div>
        </div>
      </div>
      <div class="word-item-right">
        <a class="mw-mini-link" href="${mwUrl}" target="_blank" rel="noopener noreferrer" title="在 Merriam-Webster 查询 ${escapeHtml(w.word)}" onclick="event.stopPropagation()">📖</a>
        ${isM ? '<span class="mastered-badge" title="已掌握">✓</span>' : ''}
        <span class="type-dot ${w.type}" title="${escapeHtml(w.typeLabel)}"></span>
      </div>
    </div>`;
  }).join('');
}

function renderWordContexts() {
  const w = WORDS[state.currentIdx];
  const list = w.contexts.filter(c => state.ctxReg === 'all' || c.reg === state.ctxReg);
  el.wordCtxList.innerHTML = list.map(c => `
    <div class="ctx-item">
      <div class="ctx-item-top">
        <span class="reg-badge ${c.reg}">${escapeHtml(c.source)}</span>
        <button class="mini-btn ctx-speak-btn" data-text="${escapeHtml(c.en)}" type="button">🔊 朗读例句</button>
      </div>
      <div class="ctx-en">${highlightTargetWord(c.en, w.word)}</div>
      <div class="ctx-zh ${state.hideZh ? 'masked' : ''}" title="${state.hideZh ? '鼠标悬停查看中文翻译' : ''}">${escapeHtml(c.zh)}</div>
    </div>
  `).join('');
  el.toggleZhBtn.textContent = state.hideZh ? '👁 显示中文翻译' : '👁 隐藏翻译自测';
}

function renderFormula(w) {
  const ops = new Set(['+', '→', '≠', '↘']);
  el.formulaStrip.innerHTML = w.formula.map((part, idx) => {
    if (ops.has(part)) return `<span class="formula-op">${escapeHtml(part)}</span>`;
    if (idx === w.formula.length - 1) return `<span class="formula-result">${escapeHtml(part)}</span>`;
    return `<span class="formula-part">${escapeHtml(part)}</span>`;
  }).join('');
}

function renderWordInfo() {
  const w = WORDS[state.currentIdx];
  el.wordIndexTag.textContent = `#${String(w.id).padStart(2, '0')} / ${WORDS.length}`;
  el.wordMain.textContent = w.word;
  el.wordIpa.textContent = w.ipa;
  el.wordPos.textContent = w.pos;
  el.typeBadge.textContent = w.typeLabel;
  el.typeBadge.className = `type-badge ${w.type}`;
  el.meaningText.textContent = w.meaning;
  el.hookText.textContent = w.hook;

  // Update Merriam-Webster direct hyperlink
  if (el.mwDictLink) {
    el.mwDictLink.href = getMerriamWebsterUrl(w.word);
    el.mwDictLink.title = `在 Merriam-Webster 韦氏词典检索 ${w.word}`;
  }

  renderFormula(w);
  renderWordContexts();

  const isM = masteredSet.has(w.id);
  el.masterBtn.className = `icon-btn ${isM ? 'mastered-on' : ''}`;
  el.masterBtn.textContent = isM ? '✓ 已掌握' : '✓ 标记掌握';
}

// ============================================================
// Global Context Explorer Rendering
// ============================================================
function renderContextExplorer() {
  const q = state.expSearch.trim().toLowerCase();
  const rows = [];
  for (const w of WORDS) {
    for (const c of w.contexts) {
      if (state.expReg !== 'all' && c.reg !== state.expReg) continue;
      if (q) {
        const hay = `${w.word} ${w.meaning} ${c.en} ${c.zh} ${c.source}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      rows.push({ w, c });
    }
  }
  el.expCountLabel.textContent = `共检索到 ${rows.length} 条语境例句（当前显示 ${Math.min(rows.length, state.expLimit)} 条）`;
  el.expToggleZhBtn.textContent = state.hideZh ? '👁 显示中文翻译' : '👁 隐藏翻译自测';
  if (!rows.length) {
    el.expResultsGrid.innerHTML = `<div style="padding:32px;text-align:center;color:var(--text-muted);font-size:14px;font-weight:700;">未找到匹配的语境例句，试试其他英文或中文关键词</div>`;
    el.expLoadMoreBtn.classList.add('hidden');
    return;
  }
  const shown = rows.slice(0, state.expLimit);
  el.expLoadMoreBtn.classList.toggle('hidden', rows.length <= state.expLimit);
  el.expResultsGrid.innerHTML = shown.map(({ w, c }) => `
    <div class="ctx-item">
      <div class="ctx-item-top">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="exp-word-pill">#${String(w.id).padStart(2, '0')} ${escapeHtml(w.word)}</span>
          <span class="reg-badge ${c.reg}">${escapeHtml(c.source)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <a class="mini-btn" href="${getMerriamWebsterUrl(w.word)}" target="_blank" rel="noopener noreferrer" title="在 Merriam-Webster 查询 ${escapeHtml(w.word)}">📖 M-W ↗</a>
          <button class="mini-btn ctx-speak-btn" data-text="${escapeHtml(c.en)}" type="button">🔊 朗读</button>
          <button class="mini-btn exp-jump-btn" data-id="${w.id}" type="button">▶ 看动画</button>
        </div>
      </div>
      <div class="ctx-en">${highlightTargetWord(c.en, w.word)}</div>
      <div class="ctx-zh ${state.hideZh ? 'masked' : ''}">${escapeHtml(c.zh)}</div>
    </div>
  `).join('');
}

// ============================================================
// Quiz Mode Logic ("看动画猜词")
// ============================================================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getCurrentWordObj() {
  if (state.mode === 'quiz' && quiz.queue.length > 0) {
    return WORDS[quiz.queue[quiz.qIdx]];
  }
  return WORDS[state.currentIdx];
}

function startQuizRound(customIndices = null) {
  clearTimers();
  let pool = [];
  if (customIndices && customIndices.length) {
    pool = shuffle(customIndices);
  } else {
    let indices = WORDS.map((_, i) => i);
    if (quiz.scope === '50') {
      const lo = (state.unit - 1) * 50 + 1, hi = state.unit * 50;
      indices = indices.filter(i => WORDS[i].id >= lo && WORDS[i].id <= hi);
    } else if (quiz.scope === 'unmastered') {
      const unm = indices.filter(i => !masteredSet.has(WORDS[i].id));
      indices = unm.length > 0 ? unm : indices;
    }
    pool = shuffle(indices);
    if (quiz.scope === '10') pool = pool.slice(0, 10);
  }
  quiz.queue = pool;
  quiz.qIdx = 0;
  quiz.score = 0;
  quiz.streak = 0;
  quiz.maxStreak = 0;
  quiz.correctCount = 0;
  quiz.wrongIds = [];
  quiz.finished = false;
  el.quizSummaryCard.classList.add('hidden');
  el.mainStageCard.classList.remove('hidden');
  loadQuizQuestion();
}

function loadQuizQuestion() {
  clearTimers();
  const targetIdx = quiz.queue[quiz.qIdx];
  const target = WORDS[targetIdx];
  quiz.revealed = false;
  quiz.hintLevel = 0;
  state.elapsed = 0;

  const others = WORDS.filter(w => w.id !== target.id);
  const distractors = shuffle(others).slice(0, 3);
  quiz.options = shuffle([target, ...distractors]);

  el.quizQNum.textContent = `第 ${quiz.qIdx + 1} / ${quiz.queue.length} 题`;
  el.quizMysteryWord.textContent = target.word.replace(/[a-zA-Z]/g, '_ ').trim();
  el.quizTypeHint.textContent = `记忆类型：${target.typeLabel} · ${target.pos}`;
  el.quizTypeHint.className = `type-badge ${target.type}`;
  el.quizHintBtn.textContent = '💡 提示线索 (0/2)';
  el.quizHintBtn.disabled = false;

  el.formulaStrip.classList.add('hidden');
  el.quizFeedback.classList.add('hidden');

  if (quiz.type === 'choice') {
    el.quizOptions.classList.remove('hidden');
    el.spellBox.classList.add('hidden');
    el.quizOptions.innerHTML = quiz.options.map((opt, i) => `
      <button class="quiz-opt" data-word-id="${opt.id}" type="button">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="opt-key">${i + 1}</span>
          <div>
            <div class="opt-word">${escapeHtml(opt.word)}</div>
            <div class="opt-ipa">${escapeHtml(opt.ipa)}</div>
          </div>
        </div>
        <span style="font-size:12px;color:var(--text-muted);font-weight:800;">${escapeHtml(opt.pos)}</span>
      </button>
    `).join('');
  } else {
    el.quizOptions.classList.add('hidden');
    el.spellBox.classList.remove('hidden');
    el.spellInput.value = '';
    el.spellInput.disabled = false;
    el.spellSubmitBtn.disabled = false;
    setTimeout(() => el.spellInput.focus(), 50);
  }

  updateQuizHud();
  resizeCanvas();
  startPlayback();
}

function updateQuizHud() {
  const answered = quiz.qIdx + (quiz.revealed ? 1 : 0);
  el.qProgress.textContent = `${Math.min(quiz.qIdx + 1, quiz.queue.length)} / ${quiz.queue.length}`;
  el.qScore.textContent = quiz.score;
  el.qStreak.textContent = quiz.streak;
  el.qAcc.textContent = answered > 0 ? `${Math.round((quiz.correctCount / answered) * 100)}%` : '--';
}

function revealQuizAnswer(isCorrect, chosenId = null) {
  if (quiz.revealed) return;
  quiz.revealed = true;
  const target = getCurrentWordObj();

  if (isCorrect) {
    quiz.correctCount++;
    quiz.streak++;
    if (quiz.streak > quiz.maxStreak) quiz.maxStreak = quiz.streak;
    const bonus = quiz.hintLevel === 0 ? 10 : (quiz.hintLevel === 1 ? 7 : 5);
    quiz.score += bonus + Math.min(10, (quiz.streak - 1) * 2);
    playSfx('ok');
    addXp(15);
    launchConfetti(36);
    triggerMascot('quizOk', 'anim-bounce');
  } else {
    quiz.streak = 0;
    if (!quiz.wrongIds.includes(quiz.queue[quiz.qIdx])) quiz.wrongIds.push(quiz.queue[quiz.qIdx]);
    playSfx('bad');
    triggerMascot('quizBad', 'anim-wiggle');
  }

  el.quizMysteryWord.textContent = `${target.word} ${target.ipa}`;
  renderFormula(target);
  el.formulaStrip.classList.remove('hidden');

  if (quiz.type === 'choice') {
    el.quizOptions.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.disabled = true;
      const wid = Number(btn.dataset.wordId);
      if (wid === target.id) btn.classList.add('correct');
      else if (wid === chosenId && !isCorrect) btn.classList.add('wrong');
    });
  } else {
    el.spellInput.disabled = true;
    el.spellSubmitBtn.disabled = true;
  }

  el.quizFeedback.className = `quiz-feedback ${isCorrect ? 'ok' : 'bad'}`;
  el.quizFbTitle.textContent = isCorrect
    ? `✅ 回答正确！${target.word} — ${target.hook}`
    : `❌ 正确答案是「${target.word}」— ${target.hook}`;
  el.quizFbDetail.textContent = `原表释义：${target.meaning}`;
  const sampleCtx = target.contexts[0];
  el.quizFbCtx.innerHTML = `<span class="reg-badge ${sampleCtx.reg}" style="margin-right:6px;">${escapeHtml(sampleCtx.source)}</span>${highlightTargetWord(sampleCtx.en, target.word)}<div style="color:var(--text-muted);margin-top:4px;font-size:12.5px;">${escapeHtml(sampleCtx.zh)}</div>`;

  if (el.quizFbMwLink) {
    el.quizFbMwLink.href = getMerriamWebsterUrl(target.word);
    el.quizFbMwLink.title = `在 Merriam-Webster 检索 ${target.word}`;
  }

  const isM = masteredSet.has(target.id);
  el.quizFbMasterBtn.className = `icon-btn ${isM ? 'mastered-on' : ''}`;
  el.quizFbMasterBtn.textContent = isM ? '✓ 已掌握' : '✓ 标记掌握';
  el.quizNextBtn.textContent = quiz.qIdx + 1 >= quiz.queue.length ? '查看结算 →' : '下一题 →';

  state.elapsed = Math.max(state.elapsed, BASE_DURATION * 0.85);
  renderFrame();
  updateQuizHud();
}

function showQuizSummary() {
  clearTimers();
  quiz.finished = true;
  playSfx('win');
  launchConfetti(80);
  addXp(30);
  el.mainStageCard.classList.add('hidden');
  el.quizSummaryCard.classList.remove('hidden');
  el.sumScore.textContent = quiz.score;
  el.sumAcc.textContent = `${Math.round((quiz.correctCount / Math.max(1, quiz.queue.length)) * 100)}%`;
  el.sumStreak.textContent = quiz.maxStreak;
  el.retryWrongBtn.classList.toggle('hidden', quiz.wrongIds.length === 0);
  el.retryWrongBtn.textContent = `🔁 专攻本轮错题 (${quiz.wrongIds.length})`;
}

// ============================================================
// Animation Loop & Frame Rendering
// ============================================================
function renderFrame() {
  const w = getCurrentWordObj();
  if (!w) return;
  const t = clamp01(state.elapsed / BASE_DURATION);

  drawBgGrid(ctx, canvasW, canvasH, w.type);
  const sceneFn = SCENES[w.word];
  if (sceneFn) {
    ctx.save();
    sceneFn(ctx, canvasW, canvasH, t);
    ctx.restore();
  }

  const phase = t < 0.30 ? 0 : (t < 0.72 ? 1 : 2);
  el.pill1.classList.toggle('active', phase === 0);
  el.pill2.classList.toggle('active', phase === 1);
  el.pill3.classList.toggle('active', phase === 2);

  if (state.mode === 'quiz' && !quiz.revealed) {
    if (quiz.hintLevel === 0) {
      el.subtitleOverlay.textContent = '🎬 仔细观察动画中的动作与意象，猜猜这是哪个单词？（可点右上角“提示线索”）';
    } else if (quiz.hintLevel === 1) {
      el.subtitleOverlay.textContent = `💡 线索 1（逻辑公式）：${w.formula.slice(0, -1).join(' ')} ?`;
    } else {
      const first = w.word[0], last = w.word[w.word.length - 1];
      el.subtitleOverlay.textContent = `💡 线索 2：首字母「${first.toUpperCase()}」，尾字母「${last}」，共 ${w.word.length} 个字符 · ${w.steps[1]}`;
    }
  } else {
    el.subtitleOverlay.textContent = w.steps[phase];
  }

  const totalReal = BASE_DURATION / state.speed;
  const curReal = state.elapsed / state.speed;
  el.timerBadge.textContent = `${curReal.toFixed(1)}s / ${totalReal.toFixed(1)}s`;
  el.scrubber.value = Math.round(t * 1000);
}

function clearTimers() {
  if (state.rafId) { cancelAnimationFrame(state.rafId); state.rafId = null; }
  if (state.autoAdvanceTimer) { clearTimeout(state.autoAdvanceTimer); state.autoAdvanceTimer = null; }
}

function tick(ts) {
  if (!state.isPlaying) { state.lastTs = null; return; }
  if (state.lastTs === null) state.lastTs = ts;
  const dt = Math.min(0.1, (ts - state.lastTs) / 1000);
  state.lastTs = ts;

  state.elapsed += dt * state.speed;
  if (state.elapsed >= BASE_DURATION) {
    if (state.mode === 'quiz' && !quiz.revealed) {
      state.elapsed = 0;
    } else {
      state.elapsed = BASE_DURATION;
      renderFrame();
      if (state.mode === 'study' && state.autoNext) {
        state.isPlaying = false;
        state.autoAdvanceTimer = setTimeout(() => {
          selectWord((state.currentIdx + 1) % WORDS.length, true);
        }, 900);
        return;
      } else {
        state.isPlaying = false;
        updatePlayBtn();
        return;
      }
    }
  }
  renderFrame();
  state.rafId = requestAnimationFrame(tick);
}

function startPlayback() {
  clearTimers();
  if (state.elapsed >= BASE_DURATION) state.elapsed = 0;
  state.isPlaying = true;
  state.lastTs = null;
  updatePlayBtn();
  state.rafId = requestAnimationFrame(tick);
}

function pausePlayback() {
  clearTimers();
  state.isPlaying = false;
  updatePlayBtn();
}

function updatePlayBtn() {
  el.playPauseBtn.textContent = state.isPlaying ? '⏸ 暂停' : '▶ 播放';
}

function selectWord(idx, autoPlay = true) {
  clearTimers();
  state.currentIdx = (idx + WORDS.length) % WORDS.length;
  const targetUnit = Math.ceil(WORDS[state.currentIdx].id / 50);
  if (state.unit !== targetUnit) {
    state.unit = targetUnit;
    el.unitTabs.querySelectorAll('.unit-btn').forEach(b => b.classList.toggle('active', Number(b.dataset.unit) === state.unit));
  }
  state.elapsed = 0;
  renderWordInfo();
  renderSidebar();
  const activeNode = el.wordList.querySelector('.word-item.active');
  if (activeNode) activeNode.scrollIntoView({ block: 'nearest' });
  renderFrame();
  if (autoPlay) startPlayback();
  else updatePlayBtn();
}

// ============================================================
// Mode Switching
// ============================================================
function switchMode(newMode) {
  clearTimers();
  state.mode = newMode;
  el.modeTabs.querySelectorAll('.mode-tab').forEach(b => b.classList.toggle('active', b.dataset.mode === newMode));
  closeDrawer();

  if (newMode === 'study') {
    el.mainLayout.classList.remove('full-width');
    el.sidebar.classList.remove('hidden-mode');
    el.openDrawerBtn.style.display = '';
    el.stageCol.classList.remove('hidden');
    el.contextExplorerCol.classList.add('hidden');

    el.quizHud.classList.add('hidden');
    el.quizSummaryCard.classList.add('hidden');
    el.mainStageCard.classList.remove('hidden');
    el.studyHeader.classList.remove('hidden');
    el.quizHeader.classList.add('hidden');
    el.formulaStrip.classList.remove('hidden');
    el.studyControlsWrap.classList.remove('hidden');
    el.quizAnswerWrap.classList.add('hidden');
    el.studyInfoGrid.classList.remove('hidden');
    el.studyCtxCard.classList.remove('hidden');

    renderWordInfo();
    renderSidebar();
    resizeCanvas();
    state.elapsed = 0;
    startPlayback();
  } else if (newMode === 'quiz') {
    el.mainLayout.classList.add('full-width');
    el.sidebar.classList.add('hidden-mode');
    el.openDrawerBtn.style.display = 'none';
    el.stageCol.classList.remove('hidden');
    el.contextExplorerCol.classList.add('hidden');

    el.quizHud.classList.remove('hidden');
    el.studyHeader.classList.add('hidden');
    el.quizHeader.classList.remove('hidden');
    el.studyControlsWrap.classList.add('hidden');
    el.quizAnswerWrap.classList.remove('hidden');
    el.studyInfoGrid.classList.add('hidden');
    el.studyCtxCard.classList.add('hidden');

    startQuizRound();
  } else if (newMode === 'context') {
    el.mainLayout.classList.add('full-width');
    el.sidebar.classList.add('hidden-mode');
    el.openDrawerBtn.style.display = 'none';
    el.stageCol.classList.add('hidden');
    el.contextExplorerCol.classList.remove('hidden');
    renderContextExplorer();
  }
}

function closeDrawer() {
  el.sidebar.classList.remove('open');
  el.drawerBackdrop.classList.remove('open');
}

// ============================================================
// Event Listeners
// ============================================================
el.themeToggleBtn.addEventListener('click', () => applyTheme(!isDarkMode, true));
el.mascotBtn.addEventListener('click', () => { playSfx('pop'); triggerMascot('poke', 'anim-bounce'); });
el.brandOwlBtn.addEventListener('click', () => { playSfx('pop'); triggerMascot('poke', 'anim-wiggle'); });

el.modeTabs.addEventListener('click', e => {
  const btn = e.target.closest('.mode-tab');
  if (!btn || btn.dataset.mode === state.mode) return;
  switchMode(btn.dataset.mode);
});

el.wordList.addEventListener('click', e => {
  if (e.target.closest('.mw-mini-link')) return;
  const item = e.target.closest('.word-item');
  if (!item) return;
  const id = Number(item.dataset.id);
  const idx = WORDS.findIndex(w => w.id === id);
  if (idx !== -1) {
    selectWord(idx, true);
    closeDrawer();
  }
});

el.searchInput.addEventListener('input', e => { state.search = e.target.value; renderSidebar(); });
el.filterRow.addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  state.filter = btn.dataset.filter;
  el.filterRow.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
  renderSidebar();
});

el.playPauseBtn.addEventListener('click', () => state.isPlaying ? pausePlayback() : startPlayback());
el.replayBtn.addEventListener('click', () => { state.elapsed = 0; startPlayback(); });
el.prevBtn.addEventListener('click', () => selectWord(state.currentIdx - 1, true));
el.nextBtn.addEventListener('click', () => selectWord(state.currentIdx + 1, true));
el.scrubber.addEventListener('input', e => { state.elapsed = (Number(e.target.value) / 1000) * BASE_DURATION; renderFrame(); });

el.speedSeg.addEventListener('click', e => {
  const btn = e.target.closest('.speed-btn');
  if (!btn) return;
  state.speed = Number(btn.dataset.speed);
  el.speedSeg.querySelectorAll('.speed-btn').forEach(b => b.classList.toggle('active', b === btn));
  renderFrame();
});

el.autoNextToggle.addEventListener('change', e => { state.autoNext = e.target.checked; });
el.speakBtn.addEventListener('click', () => speakText(WORDS[state.currentIdx].word));

function toggleMasteredFor(wordId) {
  let added = false;
  if (masteredSet.has(wordId)) {
    masteredSet.delete(wordId);
  } else {
    masteredSet.add(wordId);
    added = true;
  }
  saveMastered();
  el.masteredCount.textContent = `已掌握 ${masteredSet.size} / ${WORDS.length}`;
  if (added) {
    playSfx('ok');
    addXp(10);
    launchConfetti(32);
    triggerMascot('master', 'anim-bounce');
  }
  if (state.mode === 'study') { renderWordInfo(); renderSidebar(); }
  else if (state.mode === 'quiz') {
    const isM = masteredSet.has(wordId);
    el.quizFbMasterBtn.className = `icon-btn ${isM ? 'mastered-on' : ''}`;
    el.quizFbMasterBtn.textContent = isM ? '✓ 已掌握' : '✓ 标记掌握';
  }
}

el.masterBtn.addEventListener('click', () => toggleMasteredFor(WORDS[state.currentIdx].id));
el.quizFbMasterBtn.addEventListener('click', () => toggleMasteredFor(getCurrentWordObj().id));
el.quizFbSpeakBtn.addEventListener('click', () => speakText(getCurrentWordObj().word));

// Study Contextual filters & TTS delegation
el.ctxFilterRow.addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  state.ctxReg = btn.dataset.reg;
  el.ctxFilterRow.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
  renderWordContexts();
});
el.toggleZhBtn.addEventListener('click', () => { state.hideZh = !state.hideZh; renderWordContexts(); });
el.expToggleZhBtn.addEventListener('click', () => { state.hideZh = !state.hideZh; renderContextExplorer(); });

document.addEventListener('click', e => {
  const spk = e.target.closest('.ctx-speak-btn');
  if (spk) { speakText(spk.dataset.text); return; }
  const jmp = e.target.closest('.exp-jump-btn');
  if (jmp) {
    const idx = WORDS.findIndex(w => w.id === Number(jmp.dataset.id));
    if (idx !== -1) {
      state.currentIdx = idx;
      switchMode('study');
    }
  }
});

// Global Context Explorer events
el.expSearchInput.addEventListener('input', e => { state.expSearch = e.target.value; state.expLimit = 30; renderContextExplorer(); });
el.unitTabs.addEventListener('click', e => {
  const btn = e.target.closest('.unit-btn');
  if (!btn) return;
  state.unit = Number(btn.dataset.unit);
  state.search = '';
  el.searchInput.value = '';
  el.unitTabs.querySelectorAll('.unit-btn').forEach(b => b.classList.toggle('active', b === btn));
  const firstIdx = (state.unit - 1) * 50;
  selectWord(firstIdx, true);
});

el.expLoadMoreBtn.addEventListener('click', () => {
  state.expLimit += 30;
  renderContextExplorer();
});

el.expRegRow.addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  state.expReg = btn.dataset.ereg;
  el.expRegRow.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
  renderContextExplorer();
});

// Quiz events
el.quizOptions.addEventListener('click', e => {
  const btn = e.target.closest('.quiz-opt');
  if (!btn || quiz.revealed) return;
  const chosenId = Number(btn.dataset.wordId);
  const target = getCurrentWordObj();
  revealQuizAnswer(chosenId === target.id, chosenId);
});

function submitSpelling() {
  if (quiz.revealed) return;
  const val = el.spellInput.value.trim().toLowerCase();
  if (!val) return;
  const target = getCurrentWordObj();
  revealQuizAnswer(val === target.word.toLowerCase());
}
el.spellSubmitBtn.addEventListener('click', submitSpelling);
el.spellInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (!quiz.revealed) submitSpelling();
    else el.quizNextBtn.click();
  }
});

el.quizHintBtn.addEventListener('click', () => {
  if (quiz.revealed || quiz.hintLevel >= 2) return;
  quiz.hintLevel++;
  el.quizHintBtn.textContent = `💡 提示线索 (${quiz.hintLevel}/2)`;
  if (quiz.hintLevel >= 2) el.quizHintBtn.disabled = true;
  renderFrame();
});

el.quizReplayBtn.addEventListener('click', () => { state.elapsed = 0; startPlayback(); });

el.quizNextBtn.addEventListener('click', () => {
  if (quiz.qIdx + 1 >= quiz.queue.length) showQuizSummary();
  else { quiz.qIdx++; loadQuizQuestion(); }
});

el.quizTypeSeg.addEventListener('click', e => {
  const btn = e.target.closest('.speed-btn');
  if (!btn) return;
  quiz.type = btn.dataset.qtype;
  el.quizTypeSeg.querySelectorAll('.speed-btn').forEach(b => b.classList.toggle('active', b === btn));
  startQuizRound();
});

el.quizScopeSeg.addEventListener('click', e => {
  const btn = e.target.closest('.speed-btn');
  if (!btn) return;
  quiz.scope = btn.dataset.qscope;
  el.quizScopeSeg.querySelectorAll('.speed-btn').forEach(b => b.classList.toggle('active', b === btn));
  startQuizRound();
});

el.soundToggleBtn.addEventListener('click', () => {
  quiz.soundOn = !quiz.soundOn;
  el.soundToggleBtn.textContent = quiz.soundOn ? '🔊 音效开' : '🔇 音效关';
});

el.restartQuizBtn.addEventListener('click', () => startQuizRound());
el.retryWrongBtn.addEventListener('click', () => startQuizRound([...quiz.wrongIds]));
el.backToStudyBtn.addEventListener('click', () => switchMode('study'));

el.openDrawerBtn.addEventListener('click', () => { el.sidebar.classList.add('open'); el.drawerBackdrop.classList.add('open'); });
el.drawerBackdrop.addEventListener('click', closeDrawer);

window.addEventListener('keydown', e => {
  if (document.activeElement === el.searchInput || document.activeElement === el.expSearchInput || document.activeElement === el.spellInput) return;
  if (e.key === 'd' || e.key === 'D') {
    e.preventDefault();
    applyTheme(!isDarkMode, true);
    return;
  }
  if (state.mode === 'study') {
    if (e.code === 'Space') { e.preventDefault(); state.isPlaying ? pausePlayback() : startPlayback(); }
    else if (e.code === 'ArrowRight') { e.preventDefault(); selectWord(state.currentIdx + 1, true); }
    else if (e.code === 'ArrowLeft') { e.preventDefault(); selectWord(state.currentIdx - 1, true); }
    else if (e.key === 'r' || e.key === 'R') { state.elapsed = 0; startPlayback(); }
  } else if (state.mode === 'quiz' && !quiz.finished) {
    if (quiz.type === 'choice' && !quiz.revealed && ['1','2','3','4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const btns = el.quizOptions.querySelectorAll('.quiz-opt');
      if (btns[idx]) btns[idx].click();
    } else if (e.key === 'Enter' && quiz.revealed) {
      el.quizNextBtn.click();
    } else if (e.key === 'r' || e.key === 'R') {
      state.elapsed = 0; startPlayback();
    }
  }
});

window.addEventListener('resize', resizeCanvas);

// Init
if (el.topXpNum) el.topXpNum.textContent = duoStats.xp;
if (el.topStreakNum) el.topStreakNum.textContent = duoStats.streak;
applyTheme(isDarkMode, false);
renderWordInfo();
renderSidebar();
resizeCanvas();
startPlayback();
