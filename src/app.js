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

function applyTheme(dark, notify = false) {
  isDarkMode = !!dark;
  document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  try { localStorage.setItem(THEME_KEY, isDarkMode ? 'dark' : 'light'); } catch (e) {}
  if (el.themeIcon) el.themeIcon.textContent = isDarkMode ? '☀️' : '🌙';
  if (el.themeLabel) el.themeLabel.textContent = isDarkMode ? '日间模式' : '夜间模式';
  if (notify) {
    playSfx('pop');
  }
  if (state.mode === 'study' || (state.mode === 'quiz' && !quiz.finished)) renderFrame();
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

let noticeTimer;
function notifyAction(message) {
  clearTimeout(noticeTimer);
  el.actionNotice.textContent = message;
  noticeTimer = setTimeout(() => { el.actionNotice.textContent = ''; }, 3600);
}

function speakText(text) {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.94;
      u.onerror = event => {
        if (event.error !== 'canceled' && event.error !== 'interrupted') notifyAction('朗读暂不可用，可对照音标或例句练习。');
      };
      window.speechSynthesis.speak(u);
    } else notifyAction('此浏览器未提供朗读，可对照音标或例句练习。');
  } catch { notifyAction('朗读暂不可用，可对照音标或例句练习。'); }
}

// ============================================================
// DOM Elements
// ============================================================
const el = {
  mainLayout: document.getElementById('mainLayout'),
  lessonView: document.getElementById('lessonView'),
  homeDueCount: document.getElementById('homeDueCount'),
  homeReviewDetail: document.getElementById('homeReviewDetail'),
  homeReview: document.getElementById('homeReview'),
  homeMastery: document.getElementById('homeMastery'),
  unitLibrary: document.getElementById('unitLibrary'),
  sidebar: document.getElementById('sidebar'),
  stageCol: document.getElementById('stageCol'),
  contextExplorerCol: document.getElementById('contextExplorerCol'),
  activityView: document.getElementById('activityView'),
  alchemyView: document.getElementById('alchemyView'),
  actionNotice: document.getElementById('actionNotice'),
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
  quizPlayPauseBtn: document.getElementById('quizPlayPauseBtn'),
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
  reviewStatus: document.getElementById('reviewStatus'),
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
  if (state.mode !== 'study' && (state.mode !== 'quiz' || quiz.finished)) return;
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
// Alphabetical order changes only the word browser. Course and storage use stable IDs.
const bookshelf=(()=>{
  const picker=document.getElementById('groupSelect');
  const previous=document.getElementById('groupPrev'),next=document.getElementById('groupNext');
  const order=document.getElementById('wordOrder');
  const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const alphabet=[...WORDS].sort((a,b)=>plain(a.word).localeCompare(plain(b.word),'en'));
  const position=new Map(alphabet.map((w,i)=>[w.id,i]));
  const count=Math.ceil(WORDS.length/50);
  let deck=WORDS,limit=100;
  const names=WORDS.map(w=>plain(w.word)),definitions=WORDS.map(w=>plain(w.meaning));
  const index=()=>deck===WORDS?state.currentIdx:position.get(state.currentIdx+1);
  const unit=()=>Math.floor(index()/50);
  const group=()=>deck.slice(unit()*50,unit()*50+50);
  const move=delta=>selectWord(deck[(index()+delta+deck.length)%deck.length].id-1,true);
  function filtered(){
    const query=plain(state.search.trim());
    const items=(query?deck:group()).filter(w=>{
      if(state.filter==='unmastered'&&masteredSet.has(w.id))return false;
      if(['root','etym','logic'].includes(state.filter)&&w.type!==state.filter)return false;
      return !query||names[w.id-1].includes(query)||definitions[w.id-1].includes(query);
    });
    if(query){
      const rank=w=>{const name=names[w.id-1];return name===query?0:name.startsWith(query)?1:name.includes(query)?2:3};
      items.sort((a,b)=>rank(a)-rank(b));
    }
    return items;
  }
  function sync(){
    const page=unit();
    picker.value=String(page+1);
    previous.disabled=!page;next.disabled=page===count-1;
    const local=el.quizScopeSeg.querySelector('[data-qscope="50"]');
    if(local)local.textContent='本组'+group().length+'词';
  }
  function setOrder(az){
    deck=az?alphabet:WORDS;
    order.value=az?'az':'course';
    picker.innerHTML=Array.from({length:count},(_,i)=>{
      const start=i*50,end=Math.min(start+50,deck.length);
      const label=az?deck[start].word.slice(0,4)+' – '+deck[end-1].word.slice(0,4):(start+1)+'–'+end;
      return '<option title="第 '+(i+1)+' 组" value="'+(i+1)+'">'+escapeHtml(label)+'</option>';
    }).join('');
    sync();
  }
  function selectGroup(n){
    if(!Number.isInteger(n)||n<0||n>=count)return;
    state.search=el.searchInput.value='';
    state.filter='all';
    el.filterRow.querySelectorAll('.chip').forEach(b=>b.classList.toggle('active',b.dataset.filter==='all'));
    selectWord(deck[50*n].id-1,true);
  }
  order.addEventListener('change',()=>{setOrder(order.value==='az');selectGroup(0)});
  previous.addEventListener('click',()=>selectGroup(unit()-1));
  next.addEventListener('click',()=>selectGroup(unit()+1));
  picker.addEventListener('change',()=>selectGroup(Number(picker.value)-1));
  setOrder(false);
  return {group,move,filtered,sync,setOrder,reset(){limit=100},more(){limit+=100},get limit(){return limit}};
})();

function getFilteredWords(){return bookshelf.filtered()}

function renderSidebar() {
  bookshelf.sync();
  const all = getFilteredWords();
  const items = all.slice(0,bookshelf.limit);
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
      <button class="word-select" type="button" aria-pressed="${isAct}">
        <span class="word-item-left">
          <span class="word-num">${String(w.id).padStart(2, '0')}</span>
          <span class="word-meta">
            <span class="word-name">${escapeHtml(w.word)}</span>
            <span class="word-short">${escapeHtml(w.meaning)}</span>
          </span>
        </span>
      </button>
      <div class="word-item-right">
        <a class="mw-mini-link" href="${mwUrl}" target="_blank" rel="noopener noreferrer" title="在 Merriam-Webster 查询 ${escapeHtml(w.word)}" onclick="event.stopPropagation()">📖</a>
        ${isM ? '<span class="mastered-badge" title="已掌握">✓</span>' : ''}
        <span class="type-dot ${w.type}" title="${escapeHtml(w.typeLabel)}"></span>
      </div>
    </div>`;
  }).join('')+(all.length>items.length?'<button type="button" class="mini-btn" data-more-words>查看更多 · '+items.length+' / '+all.length+'</button>':'');
}

function renderWordContexts() {
  const w = WORDS[state.currentIdx];
  const cue = document.getElementById('usageCue');
  cue.hidden = !w.phrase;
  cue.textContent = w.phrase ? '常用搭配  ·  ' + w.phrase : '';
  const list = w.contexts.filter(c => state.ctxReg === 'all' || c.reg === state.ctxReg);
  el.wordCtxList.innerHTML = list.map(c => `
    <div class="ctx-item">
      <div class="ctx-item-top">
        <span class="reg-badge ${c.reg}">${escapeHtml(c.source)}</span>
        <button class="mini-btn ctx-speak-btn" data-text="${escapeHtml(c.en)}" type="button">🔊 朗读</button>
      </div>
      <div class="ctx-en" lang="en-US">${highlightTargetWord(c.en, w.word)}</div>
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
  const note = document.getElementById('ipaNote');
  note.hidden = !w.ipaNote;
  note.textContent = w.ipaNote || '';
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
const searchText = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
let contextIndex, phraseIndex, contextSearchCache;
function matchingContexts(query, register) {
  // Keep collocations available without counting fragments as full sentences.
  if (!contextIndex) {
    contextIndex = [];
    phraseIndex = [];
    for (const w of WORDS) {
      const entry = c => ({w, c, text: searchText([w.word, w.ipa, w.meaning, c.en, c.zh, c.source].join(' '))});
      for (const c of w.contexts) contextIndex.push(entry(c));
      if (w.phrase) phraseIndex.push(entry({reg:'usage', source:'常用搭配', en:w.phrase, zh:w.steps[2]}));
    }
  }
  query = searchText(query);
  if (contextSearchCache?.query !== query || contextSearchCache.register !== register) {
    const index = register === 'usage' ? phraseIndex : contextIndex;
    const rows = index.filter(({c,text}) =>
      (register === 'all' || c.reg === register) && (!query || text.includes(query)));
    if (query) {
      const exact = new Set(WORDS.filter(w => searchText(w.word) === query || w.ipa === query));
      if (exact.size) rows.sort((a,b) => Number(exact.has(b.w)) - Number(exact.has(a.w)));
    }
    contextSearchCache = {query, register, rows};
  }
  return contextSearchCache.rows;
}

function renderContextExplorer(appendFrom = 0) {
  const q = state.expSearch.trim().toLowerCase();
  const rows = matchingContexts(q, state.expReg);
  el.expCountLabel.textContent = `共检索到 ${rows.length} 条${state.expReg === 'usage' ? '搭配' : '例句'}（当前显示 ${Math.min(rows.length, state.expLimit)} 条）`;
  el.expToggleZhBtn.textContent = state.hideZh ? '👁 显示中文翻译' : '👁 隐藏翻译自测';
  if (!rows.length) {
    el.expResultsGrid.innerHTML = `<div style="padding:32px;text-align:center;color:var(--text-muted);font-size:14px;font-weight:700;">未找到匹配的例句或搭配，试试其他英文或中文关键词</div>`;
    el.expLoadMoreBtn.classList.add('hidden');
    return;
  }
  const shown = rows.slice(appendFrom, state.expLimit);
  el.expLoadMoreBtn.classList.toggle('hidden', rows.length <= state.expLimit);
  const html = shown.map(({ w, c }) => `
    <div class="ctx-item">
      <div class="ctx-item-top">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="exp-word-pill">#${String(w.id).padStart(2, '0')} ${escapeHtml(w.word)}</span>
          <span class="exp-ipa" lang="en-US">${escapeHtml(w.ipa)}</span>
          <span class="reg-badge ${c.reg}">${escapeHtml(c.source)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <a class="mini-btn" href="${getMerriamWebsterUrl(w.word)}" target="_blank" rel="noopener noreferrer" title="在 Merriam-Webster 查询 ${escapeHtml(w.word)}">📖 M-W ↗</a>
          <button class="mini-btn ctx-speak-btn" data-text="${escapeHtml(c.en)}" type="button">🔊 朗读</button>
          <button class="mini-btn context-recall" data-id="${w.id}" data-sample="${w.contexts.indexOf(c)}" type="button">语境自测</button>
          <button class="mini-btn exp-jump-btn" data-id="${w.id}" type="button">看动画</button>
        </div>
      </div>
      <div class="ctx-en" lang="en-US">${highlightTargetWord(c.en, w.word)}</div>
      <div class="ctx-zh ${state.hideZh ? 'masked' : ''}">${escapeHtml(c.zh)}</div>
    </div>
  `).join('');
  if (appendFrom) el.expResultsGrid.insertAdjacentHTML('beforeend', html);
  else el.expResultsGrid.innerHTML = html;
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

function renderReviewStatus(message = '') {
  if (!el.reviewStatus) return;
  const count = getDueReviewIndices().length;
  el.reviewStatus.textContent = message || (count
    ? `今日待复习 ${count} 词。答对后安排下一次复习，答错会留在待复习中。`
    : '今日暂无待复习单词。完成练习后会自动安排复习。');
}

function startQuizRound(customIndices = null) {
  clearTimers();
  let pool = [];
  if (customIndices !== null) {
    pool = shuffle(customIndices);
  } else {
    let indices = WORDS.map((_, i) => i);
    if (quiz.scope === '50') {
      indices = bookshelf.group().map(w=>w.id-1);
    } else if (quiz.scope === 'unmastered') {
      indices = indices.filter(i => !masteredSet.has(WORDS[i].id));
    } else if (quiz.scope === 'due') {
      indices = getDueReviewIndices();
    }
    pool = shuffle(indices);
    if (quiz.scope === '10' || quiz.scope === 'due') pool = pool.slice(0, 10);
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
  renderReviewStatus();
  if (!pool.length) {
    quiz.finished = true;
    state.isPlaying = false;
    el.mainStageCard.classList.add('hidden');
    updateQuizHud();
    renderReviewStatus(quiz.scope === 'unmastered'
      ? '所有单词都已标记掌握。可选择其他练习范围。'
      : '今日没有待复习单词。先完成一轮练习，稍后再来复习。');
    return;
  }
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

  const others = WORDS.filter(w => w.id !== target.id && w.pos === target.pos && w.meaning.split(/[：:]/)[0] !== target.meaning.split(/[：:]/)[0]);
  const distractors = shuffle(others.length>=3?others:WORDS.filter(w=>w.id!==target.id)).slice(0, 3);
  quiz.options = shuffle([target, ...distractors]);

  el.quizQNum.textContent = `第 ${quiz.qIdx + 1} / ${quiz.queue.length} 题`;
  el.quizMysteryWord.textContent = target.word.replace(/\p{L}/gu, '_ ').trim();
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
        <span class="opt-pos">${escapeHtml(opt.pos)}</span>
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
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    state.elapsed = BASE_DURATION * 0.52;
    pausePlayback();
    resizeCanvas();
  } else {
    resizeCanvas();
    startPlayback();
  }
}

function updateQuizHud() {
  const answered = quiz.qIdx + (quiz.revealed ? 1 : 0);
  el.qProgress.textContent = `${Math.min(quiz.qIdx + 1, quiz.queue.length)} / ${quiz.queue.length}`;
  el.qScore.textContent = quiz.score;
  el.qStreak.textContent = quiz.streak;
  el.qAcc.textContent = answered > 0 ? `${Math.round((quiz.correctCount / answered) * 100)}%` : '--';
}

function revealQuizAnswer(isCorrect, chosenId = null) {
  if (quiz.revealed || quiz.finished || !quiz.queue.length) return;
  quiz.revealed = true;
  const target = getCurrentWordObj();
  const review = recordReviewAnswer(target.id, isCorrect);
  recordStudyActivity();
  if (el.topStreakNum) el.topStreakNum.textContent = visibleStudyStreak();
  renderReviewStatus();

  if (isCorrect) {
    quiz.correctCount++;
    quiz.streak++;
    if (quiz.streak > quiz.maxStreak) quiz.maxStreak = quiz.streak;
    const bonus = quiz.hintLevel === 0 ? 10 : (quiz.hintLevel === 1 ? 7 : 5);
    quiz.score += bonus + Math.min(10, (quiz.streak - 1) * 2);
    playSfx('ok');
    addXp(15);
    launchConfetti(36);
  } else {
    quiz.streak = 0;
    if (!quiz.wrongIds.includes(quiz.queue[quiz.qIdx])) quiz.wrongIds.push(quiz.queue[quiz.qIdx]);
    playSfx('bad');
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
  el.quizFbTitle.textContent = isCorrect ? `答对了 · ${target.word}` : `正确答案是 ${target.word}`;
  const chosen = !isCorrect && WORDS.find(word => word.id === chosenId);
  const comparison = chosen ? `你选的 ${chosen.word} 表示「${chosen.meaning}」。`
    : !isCorrect && quiz.type === 'spell' ? `你的拼写：${el.spellInput.value.trim()}。` : '';
  el.quizFbDetail.textContent = [comparison, `${target.word}：${target.meaning}`, target.hook,
    isCorrect ? `下次复习：${review.due}。` : '已加入今天的复习，可在本轮结束后重练。'].filter(Boolean).join('\n');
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
  if (quiz.finished) return;
  clearTimers();
  quiz.finished = true;
  state.isPlaying = false;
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
let sceneView = 'acting';
const beatButtons = [el.pill1,el.pill2,el.pill3];
beatButtons.forEach((button,i) => button.addEventListener('click', () => {
  pausePlayback();
  state.elapsed = [.12,.54,.96][i]*BASE_DURATION;
  renderFrame();
}));
const sceneSwitch = document.getElementById('sceneSwitch');
sceneSwitch.addEventListener('click', event => {
  const choice = event.target.closest('button[data-scene-view]');
  if (!choice || choice.dataset.sceneView === sceneView) return;
  sceneView = choice.dataset.sceneView;
  sceneSwitch.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === choice)));
  state.elapsed = 0;
  renderFrame();
  if (!mnemonicReducedMotion) startPlayback();
});

function renderFrame() {
  if (state.mode !== 'study' && state.mode !== 'quiz') return;
  if (state.mode === 'quiz' && quiz.finished) return;
  const w = getCurrentWordObj();
  if (!w) return;
  const acting = sceneView === 'acting';
  const sceneStatus = acting ? 'ready' : ensureScene(w);
  // Hold the animation clock until the drawings are available, even on a slow connection.
  if (sceneStatus === 'loading') state.lastTs = null;
  const t = clamp01(state.elapsed / BASE_DURATION);

  if (acting) {
    drawPerformance(ctx, canvasW, canvasH, w, t);
  } else {
    drawBgGrid(ctx, canvasW, canvasH, w.type, t);
    const fit = Math.min(canvasW / 560, canvasH / 306);
    ctx.save();
    ctx.translate((canvasW-600*fit)/2,(canvasH-330*fit)/2);
    ctx.scale(fit,fit);
    SCENES[w.word]?.(ctx, 600, 330, t);
    ctx.restore();
  }

  const phase = t < (acting ? .19 : .30) ? 0 : (t < (acting ? .68 : .72) ? 1 : 2);
  if (renderFrame.lastPhase !== phase) {
    beatButtons.forEach((b,i) => {
      b.classList.toggle('active',i === phase);
      b.setAttribute('aria-pressed',String(i === phase));
    });
    renderFrame.lastPhase = phase;
  }

  let subtitle;
  if (sceneStatus === 'loading') {
    subtitle = '正在载入动画…';
  } else if (sceneStatus === 'unavailable') {
    subtitle = state.mode === 'quiz' && !quiz.revealed
      ? `动画暂不可用。请根据释义作答：${w.meaning}`
      : `动画暂不可用。${w.steps[phase]}`;
  } else if (state.mode === 'quiz' && !quiz.revealed) {
    if (quiz.hintLevel === 0) {
      subtitle = acting ? actingCards.get(w.word).beats[Math.min(1,phase)] : '仔细观察画面，猜猜这是哪个单词？';
    } else if (quiz.hintLevel === 1) {
      subtitle = `💡 线索 1（逻辑公式）：${w.formula.slice(0, -1).join(' ')} ?`;
    } else {
      const first = w.word[0], last = w.word[w.word.length - 1];
      subtitle = `💡 线索 2：首字母「${first.toUpperCase()}」，尾字母「${last}」，共 ${w.word.length} 个字符 · ${w.steps[1]}`;
    }
  } else {
    subtitle = acting ? actingCards.get(w.word).beats[phase] : w.steps[phase];
  }
  if (el.subtitleOverlay.textContent !== subtitle) el.subtitleOverlay.textContent = subtitle;

  const totalReal = BASE_DURATION / state.speed;
  const curReal = state.elapsed / state.speed;
  const timerText = `${curReal.toFixed(1)}s / ${totalReal.toFixed(1)}s`;
  if (el.timerBadge.textContent !== timerText) el.timerBadge.textContent = timerText;
  const progress = Math.round(t * 100) * 10;
  if (Number(el.scrubber.value) !== progress) el.scrubber.value = progress;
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
          bookshelf.move(1);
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
  el.quizPlayPauseBtn.textContent = state.isPlaying ? '暂停动画' : '播放动画';
}

const STUDY_POSITION_KEY = 'vocab3000_study_word_v1';
const modeNames = ['home', 'lesson', 'study', 'quiz', 'context', 'activity', 'alchemy'];

function updateAddress(mode, index, replace = false) {
  if (!window.location || !window.history) return;
  const hash = mode === 'study' ? '#study/' + WORDS[index].id : '#' + mode;
  if (window.location.hash === hash) return;
  // Some browsers prohibit History API writes for local files.
  try { window.history[replace ? 'replaceState' : 'pushState'](null, '', hash); } catch {}
}

function openAddress() {
  const hash = window.location?.hash || '#home';
  if (hash === '#mainLayout') return;
  const match = /^#(home|lesson|study|quiz|context|activity|alchemy)(?:\/(\d+))?$/.exec(hash);
  const mode = match ? match[1] : 'home';
  let index = null;
  if (mode === 'study' && match[2]) {
    const found = WORDS.findIndex(word => word.id === Number(match[2]));
    if (found >= 0) index = found;
  }
  switchMode(mode, index, true);
}

function selectWord(idx, autoPlay = true) {
  clearTimers();
  state.currentIdx = (idx + WORDS.length) % WORDS.length;
  if (state.mode === 'study') updateAddress('study', state.currentIdx, true);
  try { localStorage.setItem(STUDY_POSITION_KEY, String(WORDS[state.currentIdx].id)); } catch {}
  const targetUnit = Math.ceil(WORDS[state.currentIdx].id / 50);
  state.unit=targetUnit;
  state.elapsed = mnemonicReducedMotion ? BASE_DURATION*.54 : 0;
  renderWordInfo();
  renderSidebar();
  const activeNode = el.wordList.querySelector('.word-item.active');
  if (activeNode) activeNode.scrollIntoView({ block: 'nearest' });
  renderFrame();
  if (autoPlay && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) startPlayback();
  else pausePlayback();
}

// ============================================================
// Mode Switching
// ============================================================
function renderLearningOverview() {
  window.studioArt?.refreshCalendar();
  const due = getDueReviewIndices();
  const today = localDateKey();
  const nextDue = Object.values(reviewData.words).map(record => record?.due)
    .filter(date => typeof date === 'string' && date > today).sort()[0];
  el.homeDueCount.textContent = String(due.length);
  el.homeReviewDetail.textContent = due.length
    ? due.slice(0, 3).map(index => WORDS[index].word).join(' · ') + (due.length > 3 ? ' 等' : '')
    : nextDue ? `下次复习：${nextDue}。` : '完成练习后，这里会显示单词的复习日期。';
  el.homeReview.hidden = due.length === 0;
  const mastery = `已掌握 ${masteredSet.size} / ${WORDS.length}`;
  el.homeMastery.textContent = mastery;
  el.masteredCount.textContent = mastery;

  // Only mastery changes the unit cards; avoid rebuilding them on each answer.
  const signature = [...masteredSet].join(',');
  if (renderLearningOverview.mastery === signature) return;
  renderLearningOverview.mastery = signature;
  const units = [];
  for (let start = 0; start < WORDS.length; start += 50) {
    const words = WORDS.slice(start, start + 50);
    const first = words[0], last = words[words.length - 1];
    const mastered = words.filter(w => masteredSet.has(w.id)).length;
    units.push(`<button type="button" class="library-unit" data-lesson-unit="${start / 50 + 1}">
      <span class="unit-cover" aria-hidden="true"></span>
      <span class="unit-top"><strong>第 ${start / 50 + 1} 组</strong><span>${first.id}–${last.id}</span></span>
      <span class="unit-sample" lang="en">${escapeHtml(first.word)} … ${escapeHtml(last.word)}</span>
      <span class="unit-meter" aria-hidden="true"><i style="width:${100 * mastered / words.length}%"></i></span>
      <span class="unit-caption">已掌握 ${mastered} / ${words.length}</span></button>`);
  }
  el.unitLibrary.innerHTML = units.join('');
}

const homeView = document.getElementById('homeView');
function renderFrontPage() {
  const node = id => document.getElementById(id);
  const course = window.dailyLesson.overview(), due = getDueReviewIndices();
  const complete = course.done === course.total;
  node('frontMastery').textContent = `已掌握 ${masteredSet.size} / ${WORDS.length} 词`;
  el.masteredCount.textContent = `已掌握 ${masteredSet.size} / ${WORDS.length}`;
  node('frontCourse').textContent = complete ? '全部 '+course.total+' 关已完成' : course.question
    ? `${course.current ? '第 '+course.current+' 关' : '续学课程'} · 第 ${course.question} 题`
    : `今日学习 · 第 ${course.done+1} 关`;
  node('frontContinue').textContent = complete ? '浏览闯关路线 →' : course.question ? '接着上次学 →' : '开始今日学习 →';
  node('frontReview').hidden = !due.length;
  node('frontReview').textContent = `复习 ${due.length} 个到期词 →`;
  let saved = false;
  try { saved = Number(localStorage.getItem(STUDY_POSITION_KEY)) === WORDS[state.currentIdx].id; } catch {}
  const feature = saved ? WORDS[state.currentIdx] : WORDS.find(w => w.word === 'vigorous');
  node('frontFeature').textContent = saved ? '继续看记忆动画' : '记忆动画';
  node('frontWord').textContent = feature.word;
  node('frontPreview').setAttribute('href','#study/'+feature.id);
  const canvas = node('frontScene');
  drawPerformance(canvas.getContext('2d'), canvas.width, canvas.height, feature, .91);
}
homeView.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const [mode,id] = link.getAttribute('href').slice(1).split('/');
  if (link.id === 'frontReview') quiz.scope = 'due';
  else if (link.id === 'frontPreview' && sceneView !== 'acting') {
    sceneView = 'acting';
    sceneSwitch.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.sceneView === sceneView)));
  }
  else if (mode === 'quiz' && quiz.scope === 'due') quiz.scope = '10';
  switchMode(mode, id ? WORDS.findIndex(w => w.id === Number(id)) : null);
  el.mainLayout.focus(); window.scrollTo?.(0,0);
});
document.getElementById('frontContinue').addEventListener('click', () => {
  const complete = window.dailyLesson.overview().done === window.dailyLesson.overview().total;
  switchMode('lesson');
  if (!complete) window.dailyLesson.start();
  else el.mainLayout.focus();
  window.scrollTo?.(0,0);
});

function switchMode(newMode, target = null, replaceAddress = false) {
  if (!modeNames.includes(newMode)) return;
  if (state.mode === 'alchemy' && newMode !== 'alchemy') window.vocabAlchemy.close();
  window.recallPractice?.close();
  pausePlayback();
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  state.mode = newMode;
  updateAddress(newMode, Number.isInteger(target) ? target : state.currentIdx, replaceAddress);
  el.modeTabs.querySelectorAll('.mode-tab').forEach(b => {
    const active = b.dataset.mode === newMode;
    b.classList.toggle('active', active);
    if (active) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  closeDrawer();
  homeView.classList.toggle('hidden',newMode !== 'home');
  if (newMode === 'home') renderFrontPage();
  const isLesson = newMode === 'lesson';
  el.lessonView.classList.toggle('hidden', !isLesson);
  el.mainLayout.classList.toggle('full-width', newMode !== 'study');
  el.sidebar.classList.toggle('hidden-mode', newMode !== 'study');
  el.openDrawerBtn.style.display = newMode === 'study' ? '' : 'none';
  el.stageCol.classList.toggle('hidden', newMode !== 'study' && newMode !== 'quiz');
  el.contextExplorerCol.classList.toggle('hidden', newMode !== 'context');
  el.activityView.classList.toggle('hidden', newMode !== 'activity');
  el.alchemyView.classList.toggle('hidden', newMode !== 'alchemy');
  if (newMode === 'alchemy') window.vocabAlchemy.open();
  if (newMode === 'activity') window.wordLab.open();
  if (isLesson) {
    renderLearningOverview();
    window.dailyLesson.refresh();
  }
  if (newMode === 'study') {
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

    if (Number.isInteger(target)) {
      state.search = el.searchInput.value = '';
      state.filter = 'all';
      el.filterRow.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
    }
    selectWord(Number.isInteger(target) ? target : state.currentIdx);
    resizeCanvas();
  } else if (newMode === 'quiz') {
    bookshelf.sync();
    el.quizHud.classList.remove('hidden');
    el.studyHeader.classList.add('hidden');
    el.quizHeader.classList.remove('hidden');
    el.studyControlsWrap.classList.add('hidden');
    el.quizAnswerWrap.classList.remove('hidden');
    el.studyInfoGrid.classList.add('hidden');
    el.studyCtxCard.classList.add('hidden');

    el.quizScopeSeg.querySelectorAll('[data-qscope]').forEach(b =>
      b.classList.toggle('active', !Array.isArray(target) && b.dataset.qscope === quiz.scope));
    startQuizRound(Array.isArray(target) ? target : null);
  } else if (newMode === 'context') {
    renderContextExplorer();
  }
}

function updateDrawerAccessibility() {
  const open = el.sidebar.classList.contains('open');
  const mobile = window.innerWidth <= 1020;
  el.openDrawerBtn.setAttribute('aria-expanded', String(mobile && open));
  el.sidebar.inert = mobile && !open;
}

function closeDrawer() {
  el.sidebar.classList.remove('open');
  el.drawerBackdrop.classList.remove('open');
  updateDrawerAccessibility();
}

// ============================================================
// Event Listeners
// ============================================================
el.themeToggleBtn.addEventListener('click', () => applyTheme(!isDarkMode, true));
el.brandOwlBtn.addEventListener('click', () => { switchMode('home'); el.mainLayout.focus(); window.scrollTo?.(0,0); });
el.unitLibrary.addEventListener('click', event => {
  const button = event.target.closest('[data-lesson-unit]');
  if (!button) return;
  bookshelf.setOrder(false);
  const start = (Number(button.dataset.lessonUnit) - 1) * 50;
  const group = WORDS.slice(start, start + 50);
  const offset = group.findIndex(word => !masteredSet.has(word.id));
  switchMode('study', start + Math.max(0, offset));
  el.mainLayout.focus();
  window.scrollTo?.(0, 0);
});
el.homeReview.addEventListener('click', () => {
  quiz.scope = 'due';
  switchMode('quiz');
  el.mainLayout.focus();
});

el.modeTabs.addEventListener('click', e => {
  const btn = e.target.closest('.mode-tab');
  if (!btn || btn.dataset.mode === state.mode) return;
  switchMode(btn.dataset.mode);
});

el.wordList.addEventListener('click', e => {
  if(e.target.closest('[data-more-words]')){bookshelf.more();renderSidebar();return}
  if (e.target.closest('.mw-mini-link')) return;
  const item = e.target.closest('.word-item');
  if (!item) return;
  const id = Number(item.dataset.id);
  const idx = WORDS.findIndex(w => w.id === id);
  if (idx !== -1) {
    const keyboardSelection = e.detail === 0;
    selectWord(idx, true);
    // Selecting a word rebuilds the list: restore focus for keyboard users.
    if (keyboardSelection && !el.sidebar.classList.contains('open')) {
      el.wordList.querySelector('.word-item.active .word-select')?.focus({ preventScroll: true });
    }
    if (el.sidebar.classList.contains('open')) {
      closeDrawer();
      if (keyboardSelection) el.openDrawerBtn.focus();
    }
  }
});

el.searchInput.addEventListener('input', e => { state.search = e.target.value; bookshelf.reset(); renderSidebar(); el.wordList.scrollTop=0; });
el.filterRow.addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  state.filter = btn.dataset.filter;
  el.filterRow.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === btn));
  renderSidebar();
});

el.playPauseBtn.addEventListener('click', () => state.isPlaying ? pausePlayback() : startPlayback());
el.replayBtn.addEventListener('click', () => { state.elapsed = 0; startPlayback(); });
el.prevBtn.addEventListener('click', () => bookshelf.move(-1));
el.nextBtn.addEventListener('click', () => bookshelf.move(1));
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
    // Persist the migrated reward history before removing legacy mastery.
    saveReviewData();
    masteredSet.delete(wordId);
  } else {
    masteredSet.add(wordId);
    added = true;
  }
  saveMastered();
  el.masteredCount.textContent = `已掌握 ${masteredSet.size} / ${WORDS.length}`;
  notifyAction(`${WORDS.find(w => w.id === wordId).word} · ${added ? '已标记掌握' : '已移回未掌握词表'}`);
  if (added) {
    playSfx('ok');
    if (!reviewData.masteryRewards.includes(wordId)) {
      reviewData.masteryRewards.push(wordId);
      saveReviewData();
      addXp(10);
    }
    launchConfetti(32);
  }
  if (state.mode === 'study') { renderWordInfo(); renderSidebar(); }
  else if (state.mode === 'quiz') {
    const isM = masteredSet.has(wordId);
    el.quizFbMasterBtn.className = `icon-btn ${isM ? 'mastered-on' : ''}`;
    el.quizFbMasterBtn.textContent = isM ? '✓ 已掌握' : '✓ 标记掌握';
  }
}

el.masterBtn.addEventListener('click', () => toggleMasteredFor(WORDS[state.currentIdx].id));
document.getElementById('studyRecall').addEventListener('click', () => window.recallPractice.open(WORDS[state.currentIdx], 0, 'study'));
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
  const check = e.target.closest('.context-recall');
  if (check) {
    const word = WORDS.find(item => item.id === Number(check.dataset.id));
    if (word) window.recallPractice.open(word, Number(check.dataset.sample), 'context');
    return;
  }
  const spk = e.target.closest('.ctx-speak-btn');
  if (spk) { speakText(spk.dataset.text); return; }
  const jmp = e.target.closest('.exp-jump-btn');
  if (jmp) {
    const idx = WORDS.findIndex(w => w.id === Number(jmp.dataset.id));
    if (idx !== -1) {
      switchMode('study', idx);
      el.mainLayout.focus();
      window.scrollTo?.(0, 0);
    }
  }
});

// Global Context Explorer events
el.expSearchInput.addEventListener('input', e => { state.expSearch = e.target.value; state.expLimit = 30; renderContextExplorer(); });


el.expLoadMoreBtn.addEventListener('click', () => {
  const previousLimit = state.expLimit;
  state.expLimit += 30;
  renderContextExplorer(previousLimit);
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
  if (!val) { notifyAction('请先输入你猜的英文单词。'); el.spellInput.focus(); return; }
  const target = getCurrentWordObj();
  revealQuizAnswer(val.normalize('NFC') === target.word.toLowerCase());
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
el.quizPlayPauseBtn.addEventListener('click', () => state.isPlaying ? pausePlayback() : startPlayback());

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

el.openDrawerBtn.addEventListener('click', () => { el.sidebar.classList.add('open'); el.drawerBackdrop.classList.add('open'); updateDrawerAccessibility(); });
el.drawerBackdrop.addEventListener('click', closeDrawer);

window.addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape' && el.sidebar.classList.contains('open')) { closeDrawer(); el.openDrawerBtn.focus(); return; }
  const target = e.target;
  if (target && (target.isContentEditable || target.closest?.('input, textarea, select, button, a, [contenteditable="true"]'))) return;
  if (e.key === 'd' || e.key === 'D') {
    e.preventDefault();
    applyTheme(!isDarkMode, true);
    return;
  }
  if (state.mode === 'study') {
    if (e.code === 'Space') { e.preventDefault(); state.isPlaying ? pausePlayback() : startPlayback(); }
    else if (e.code === 'ArrowRight') { e.preventDefault(); bookshelf.move(1); }
    else if (e.code === 'ArrowLeft') { e.preventDefault(); bookshelf.move(-1); }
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

window.addEventListener('resize', () => { updateDrawerAccessibility(); resizeCanvas(); });
window.addEventListener('hashchange', openAddress);
document.querySelector('.skip-link')?.addEventListener('click', event => {
  event.preventDefault();
  el.mainLayout.focus();
});
document.addEventListener('visibilitychange', () => {
  // Do not advance words while the learner is away. Resume explicitly on return.
  if (document.hidden) pausePlayback();
});
updateDrawerAccessibility();

// Honour direct links and keep the last studied word ready on the homepage.
try {
  const saved = Number(localStorage.getItem(STUDY_POSITION_KEY));
  const index = WORDS.findIndex(word => word.id === saved);
  if (index >= 0) state.currentIdx = index;
} catch {}
if (el.topXpNum) el.topXpNum.textContent = duoStats.xp;
if (el.topStreakNum) el.topStreakNum.textContent = visibleStudyStreak();
applyTheme(isDarkMode, false);
openAddress();
