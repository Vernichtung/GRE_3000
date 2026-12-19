// Select the reference lab's two- and three-part mnemonic recipes.
window.vocabAlchemy = (() => {
  const key = 'vocab3000_alchemy_cleared_v1';
  const operators = new Set(['+', '→', '≠', '↘', '←']);
  const recipes = new Map();
  const units = Array.from({ length: Math.ceil(WORDS.length/50) }, () => []);
  let indexed = false, mounted = false, active = false, unit = 0, streak = 0;
  let view, panel, notice, live, round, raf = 0;
  let confirmReset = false, message = '', touchDrag = null, draggedButton = null;
  const cleared = new Set();

  function indexRecipes() {
    if (indexed) return;
    indexed = true;
    for (const word of WORDS) {
      if(word.score){
        const ingredients=spellingBlocks(word).map((item,i)=>({id:word.id+'_'+i,symbol:item.letters,kind:'拼写片段',gloss:item.gloss}));
        const recipe={word,ingredients};recipes.set(word.id,recipe);units[Math.floor((word.id-1)/50)].push(recipe);
        continue;
      }
      const formula = word.formula;
      const arrow = formula.indexOf('→');
      const labels = formula.slice(0, arrow > 0 ? arrow : -1).filter(item => !operators.has(item));
      if (labels.length < 2 || labels.length > 3) continue;
      const spelling = word.word.toLowerCase().replace(/-/g, '');
      const ingredients = labels.map((value, index) => {
        const label = value.trim();
        const symbol = /^[a-z-]{2,16}/i.exec(label)?.[0];
        const letters = symbol?.replace(/^-|-$/g, '').toLowerCase();
        if (!letters || letters.length < 2 || !spelling.includes(letters.slice(0, 2))) return null;
        const kind = symbol.endsWith('-') ? '前缀' : symbol.startsWith('-') ? '后缀' : '词根';
        const gloss = /[（(]([^）)]+)[）)]/.exec(label)?.[1].trim() || (kind === '后缀' ? '词缀' : '词根');
        return { id: word.id + '_' + index, symbol, gloss, kind };
      });
      if (ingredients.some(item => !item)) continue;
      const recipe = { word, ingredients };
      recipes.set(word.id, recipe);
      units[Math.floor((word.id - 1) / 50)].push(recipe);
    }
  }
  function acceptsCleared(list) {
    indexRecipes();
    return Array.isArray(list) && list.length <= recipes.size && list.every(id => recipes.has(id));
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify([...cleared])); } catch {}
  }
  function newRound(index, replay = false) {
    unit = index; streak = 0; confirmReset = false;
    const list = units[unit];
    const remaining = list.filter(recipe => !cleared.has(recipe.word.id));
    round = { queue: shuffle(replay ? list : remaining), card: null };
    deal();
  }
  function deal() {
    const card = round.queue[0];
    round.card = card || null;
    if (!card) { message = '本炉已完成。'; return; }
    const used = new Set(card.ingredients.map(item => item.symbol.toLowerCase()));
    const extras = [];
    for (const other of shuffle(units[unit])) {
      if (other === card) continue;
      const item = other.ingredients.find(x => !used.has(x.symbol.toLowerCase()));
      if (!item) continue;
      extras.push(item); used.add(item.symbol.toLowerCase());
      if (extras.length === 4) break;
    }
    round.shelf = shuffle([...card.ingredients, ...extras]);
    round.slots = Array(card.ingredients.length).fill(null);
    round.phase = 'ready'; round.firstAttempt = true; round.hinted = false;
    message = '按释义选择材料放入炉中。材料顺序不限。';
  }
  function place(id, slot = round.slots.indexOf(null)) {
    const item = round.shelf.find(x => x.id === id);
    if (round.phase === 'won' || !item || round.slots.includes(item) || slot < 0 || round.slots[slot] !== null) return;
    round.slots[slot] = item;
    round.phase = 'ready';
    if (round.slots.every(Boolean)) {
      const wrong = round.slots.filter(piece => !round.card.ingredients.includes(piece));
      const correct = !wrong.length;
      if (round.firstAttempt) {
        recordReviewAnswer(round.card.word.id, correct);
        recordStudyActivity();
        el.topStreakNum.textContent = visibleStudyStreak();
        round.firstAttempt = false;
      }
      if (correct) {
        streak++; cleared.add(round.card.word.id); save();
        round.phase = 'won'; addXp(15); playSfx('ok');
        message = '炼成 ' + round.card.word.word + '！获得 15 XP。';
      } else {
        streak = 0; round.phase = 'miss'; playSfx('bad');
        message = wrong.map(x => x.symbol + '（' + x.gloss + '）').join('、') + ' 不属于这份配方，已放回材料架。保留正确材料，再试一次。';
        round.slots = round.slots.map(piece => wrong.includes(piece) ? null : piece);
      }
    } else {
      playSfx('pop');
      message = '已加入 ' + item.symbol + '，还需要 ' + round.slots.filter(x => !x).length + ' 种材料。';
    }
    render(round.phase === 'won' ? '#alchRewardTitle' : '[data-alch-reagent]:not(:disabled)');
  }
  const action = (code, label, main = false) => `<button type="button" class="alch-button${main ? ' primary' : ''}" data-alch-action="${code}">${escapeHtml(label)}</button>`;
  function kettle() {
    return '<div class="alch-kettle" aria-hidden="true"><span class="alch-stars"></span><span class="alch-fire"></span><span class="alch-pot"><i class="alch-eye"></i><i class="alch-mouth"></i></span><span class="alch-rim"></span><i class="alch-bubble a"></i><i class="alch-bubble b"></i><i class="alch-bubble c"></i></div>';
  }
  const known = index => units[index].filter(x => cleared.has(x.word.id)).length;
  function unitPicker() {
    return `<details class="alch-picker"><summary>选择反应炉 · 第 ${unit + 1} 炉</summary><div class="alch-unit-grid">${units.map((list, i) =>
      `<button type="button" class="alch-button" data-aunit="${i + 1}" aria-pressed="${i === unit}">第 ${i + 1} 炉 <small>${i*50+1}–${Math.min(WORDS.length,(i+1)*50)} 词 · ${known(i)}/${list.length}</small></button>`).join('')}</div></details>`;
  }
  function reward(card) {
    const w = card.word;
    const formula = card.ingredients.map(x => `<span><b lang="en">${escapeHtml(x.symbol)}</b> ${escapeHtml(x.gloss)}</span>`).join('<i>＋</i>');
    return `<section id="alchReward" class="alch-reward"><div class="alch-memory"><canvas id="alchScene" aria-label="单词记忆动画" role="img"></canvas></div>
      <div class="alch-memory-copy"><h3 id="alchRewardTitle" tabindex="-1" lang="en">${escapeHtml(w.word)}</h3><p>${w.ipa?escapeHtml(w.ipa)+' · ':''}${escapeHtml(w.meaning)}</p>
      <p class="alch-equation">${formula}</p><p>${actingCards.get(w.word).beats.map(escapeHtml).join(' → ')}</p><p>${escapeHtml(w.hook)}</p>
      <div class="alch-actions">${action('next', round.queue.length === 1 ? '查看本炉结果' : '下一份配方', true)}${action('speak','读音')}${action('master',masteredSet.has(w.id) ? '已掌握' : '标记掌握')}<a class="alch-button" href="${getMerriamWebsterUrl(w.word)}" target="_blank" rel="noopener noreferrer">查词典</a></div></div></section>`;
  }
  function question(card) {
    const w = card.word;
    const won = round.phase === 'won';
    const slots = round.slots.map((piece, i) => piece
      ? `<button type="button" data-alch-slot="${i}" class="alch-slot full" aria-label="移出 ${escapeHtml(piece.symbol)}" ${won?'disabled':''}>${escapeHtml(piece.symbol)}</button>`
      : `<span class="alch-slot" data-alch-slot="${i}">材料 ${i+1}</span>`).join('');
    const shelf = round.shelf.map(item => {
      const taken = round.slots.includes(item);
      return `<button type="button" class="alch-reagent" data-alch-reagent="${item.id}" data-kind="${item.kind}" draggable="${!taken}" ${taken?'disabled':''}><small>${item.kind}</small><strong lang="en">${escapeHtml(item.symbol)}</strong><span>${escapeHtml(item.gloss)}</span></button>`;
    }).join('');
    return `<div id="alchRecipe" data-word-id="${w.id}" data-reaction="${round.phase}">
      <div class="alch-title"><div><p>配方 #${w.id} · ${escapeHtml(w.pos)} · ${w.word.length} 个字母</p><h2 tabindex="-1" id="alchTarget">${escapeHtml(w.meaning.split(/[：:]/)[0])}</h2></div>${!won?action('hint','查看提示'):''}</div>
      ${!won && round.hinted ? `<p class="alch-hint">首字母 ${escapeHtml(w.word[0].toUpperCase())} · ${escapeHtml(w.typeLabel)}。需要的元素类型：${card.ingredients.map(x=>x.kind).join('、')}。</p>` : ''}
      ${won ? reward(card) : `<div class="alch-bench"><div class="alch-chamber" data-alch-drop>${kettle()}<div class="alch-slots">${slots}</div></div>
      <div class="alch-shelf"><h3>材料架</h3><p>点选或拖入 ${card.ingredients.length} 种材料；点已选材料可撤回。</p><div class="alch-reagents">${shelf}</div></div></div>
      <div class="alch-actions">${action('clear','清空材料')}${action('skip','换一份配方')}</div>`}</div>`;
  }
  function drawMemory() {
    if (!active || document.hidden || round?.phase !== 'won' || !round.card) return;
    const canvas = panel.querySelector('#alchScene');
    if (!canvas) return;
    const w = round.card.word;
    const start = performance.now();
    const lowMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    function frame(time) {
      raf = 0;
      if (!active || document.hidden || round?.card?.word !== w || !canvas.isConnected) return;
      const width = Math.max(220, Math.round(canvas.clientWidth));
      const height = Math.max(150, Math.round(canvas.clientHeight));
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== width * scale || canvas.height !== height * scale) {
        canvas.width = width * scale; canvas.height = height * scale;
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      // Scene coordinates use a landscape stage; letterbox to the mini-card.
      const fit = Math.min(width/600,height/330);
      ctx.clearRect(0,0,width,height);
      ctx.save(); ctx.translate((width-600*fit)/2,(height-330*fit)/2); ctx.scale(fit,fit);
      const t = lowMotion ? .82 : Math.min(1,(time-start)/5500);
      try {
        drawPerformance(ctx,600,330,w,t);
      } finally { ctx.restore(); }
      if (!lowMotion && time-start < 5500) raf=requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }
  function stopFrame() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  function render(focus) {
    stopFrame();
    const total = units[unit].length;
    const count = known(unit);
    const body = round.card ? question(round.card) : `<div class="alch-finish"><h2 id="alchTarget" tabindex="-1">第 ${unit+1} 炉已完成</h2><p>${total} 份配方已全部收集。</p><div class="alch-actions">${unit<units.length-1?action('nextUnit','进入下一炉',true):''}${action('replay','再炼一遍')}</div></div>`;
    panel.innerHTML = `<header class="alch-header"><div><h2>词源炼金室</h2><p>把词根或拼写片段投入反应炉，炼出单词记忆卡。</p></div>${unitPicker()}</header>
      <section class="alch-table"><div class="alch-hud"><span>第 ${unit+1} 炉 · 已炼成 ${count} / ${total}</span><progress aria-label="本炉收集进度" max="${total}" value="${count}"></progress><span>连续炼成 ${streak}</span></div><p id="alchStatus" class="alch-status"></p>${body}</section>
      <div class="alch-reset">${confirmReset ? `<span>清除第 ${unit+1} 炉的收集记录？</span>${action('confirmReset','确认重置')}${action('cancel','取消')}` : action('reset','重置本炉')}</div>`;
    notice = document.getElementById('alchStatus');
    notice.textContent = message;
    notice.dataset.tone = round.card ? round.phase : 'won';
    live.textContent = message;
    if (focus) panel.querySelector(focus)?.focus({preventScroll: true});
    drawMemory();
  }
  function choose(event) {
    const b = event.target.closest('button');
    if (event.detail && b === draggedButton) { draggedButton = null; return; }
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.aunit !== undefined) {
      const destination = Number(d.aunit)-1;
      if (!Number.isInteger(destination) || !units[destination]) return;
      newRound(destination); render('#alchTarget'); return;
    }
    if (d.alchAction === 'reset') { confirmReset = true; render('[data-alch-action="cancel"]'); return; }
    if (d.alchAction === 'cancel') { confirmReset = false; render('[data-alch-action="reset"]'); return; }
    if (d.alchAction === 'confirmReset' && confirmReset) {
      units[unit].forEach(recipe => cleared.delete(recipe.word.id)); save();
      newRound(unit); message = '已重置本炉，可以重新收集配方。'; render('#alchTarget'); return;
    }
    if (!round.card) {
      if (d.alchAction === 'nextUnit' && unit < units.length-1) newRound(unit+1);
      else if (d.alchAction === 'replay') newRound(unit,true);
      else return;
      render('#alchTarget'); return;
    }
    if (round.phase === 'won') {
      if (d.alchAction === 'next') {
        round.queue.shift(); deal(); render('#alchTarget');
      } else if (d.alchAction === 'speak') speakText(round.card.word.word);
      else if (d.alchAction === 'master') {
        toggleMasteredFor(round.card.word.id);
        message = masteredSet.has(round.card.word.id) ? '已加入掌握词表。' : '已移出掌握词表。';
        render('[data-alch-action="master"]');
      }
      return;
    }
    if (d.alchReagent !== undefined) { place(d.alchReagent); return; }
    if (d.alchSlot !== undefined) {
      const item = round.slots[Number(d.alchSlot)];
      if (!item) return;
      round.slots[Number(d.alchSlot)] = null; message = '已取回 ' + item.symbol + '。';
      render('[data-alch-reagent="'+item.id+'"]'); return;
    }
    if (d.alchAction === 'skip') {
      round.queue.push(round.queue.shift()); deal();
      if (round.queue.length === 1) message = '本炉只剩这一份配方。可查看提示，或选择另一炉。';
      render('#alchTarget'); return;
    }
    if (d.alchAction === 'hint') { round.hinted = true; message = '已显示配方提示。'; }
    else if (d.alchAction === 'clear') { round.slots.fill(null); message = '材料已全部放回架上。'; }
    else return;
    render('[data-alch-action="'+d.alchAction+'"]');
  }
  function stopTouchDrag() {
    if (!touchDrag) return;
    touchDrag.button.classList.remove('dragging');
    panel.querySelector('.alch-chamber')?.classList.remove('drop-over');
    touchDrag = null;
  }
  function open() {
    active = true;
    if (!mounted) {
      mounted = true; indexRecipes();
      try { const ids = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(ids)) ids.forEach(id => { if(recipes.has(id)) cleared.add(id); }); } catch {}
      view = document.getElementById('alchemyView');
      view.innerHTML = '<div id="alchPanel"></div><span id="alchLive" class="alch-sr" aria-live="polite" aria-atomic="true"></span>';
      panel = document.getElementById('alchPanel'); live = document.getElementById('alchLive');
      view.addEventListener('click',choose);
      view.addEventListener('dragstart',e => {
        const button = e.target.closest('[data-alch-reagent]');
        if (button && !button.disabled) { e.dataTransfer.setData('text/plain',button.dataset.alchReagent); e.dataTransfer.effectAllowed = 'copy'; }
      });
      view.addEventListener('dragover',e => { if(e.target.closest('[data-alch-drop]')) e.preventDefault(); });
      view.addEventListener('drop',e => {
        if (!e.target.closest('[data-alch-drop]') || !round.card) return;
        e.preventDefault();
        const slot = e.target.closest('[data-alch-slot]')?.dataset.alchSlot;
        place(e.dataTransfer.getData('text/plain'),slot === undefined ? undefined : Number(slot));
      });
      // Touch browsers vary in their native HTML drag support. Keep taps native
      // and handle a deliberate finger drag from a reagent to the cauldron.
      view.addEventListener('pointerdown', e => {
        draggedButton = null;
        if (e.pointerType !== 'touch' || !e.isPrimary) return;
        const button = e.target.closest('[data-alch-reagent]');
        if (!button || button.disabled) return;
        touchDrag = {button, id:e.pointerId, x:e.clientX, y:e.clientY, moved:false};
        button.setPointerCapture(e.pointerId);
      });
      view.addEventListener('pointermove', e => {
        if (!touchDrag || e.pointerId !== touchDrag.id) return;
        if (!touchDrag.moved && Math.hypot(e.clientX-touchDrag.x, e.clientY-touchDrag.y) < 8) return;
        touchDrag.moved = true;
        touchDrag.button.classList.add('dragging');
        const over = document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-alch-drop]');
        panel.querySelector('.alch-chamber')?.classList.toggle('drop-over', !!over);
      });
      view.addEventListener('pointerup', e => {
        if (!touchDrag || e.pointerId !== touchDrag.id) return;
        const {button, moved} = touchDrag;
        stopTouchDrag();
        if (!moved) return;
        e.preventDefault(); draggedButton = button;
        const target = document.elementFromPoint(e.clientX,e.clientY);
        if (!target?.closest('[data-alch-drop]')) return;
        const slot = target.closest('[data-alch-slot]')?.dataset.alchSlot;
        place(button.dataset.alchReagent, slot === undefined ? undefined : Number(slot));
      });
      view.addEventListener('pointercancel', stopTouchDrag);
      document.addEventListener('visibilitychange',() => {
        if (document.hidden) stopFrame(); else if(active) drawMemory();
      });
      newRound(Math.max(0,Math.min(units.length-1,state.unit-1)));
    }
    render();
  }
  function close() { active = false; stopFrame(); stopTouchDrag(); }
  return {open, close, acceptsCleared};
})();
