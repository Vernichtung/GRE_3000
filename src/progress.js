// Backups include only this app's progress keys. A file is previewed before it is applied.
(() => {
  const ids = new Set(WORDS.map(w => w.id));
  const validIds = list => Array.isArray(list) && list.length <= ids.size && list.every(id => ids.has(id));
  const date = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
  const count = value => Number.isSafeInteger(value) && value >= 0;
  const record = value => value && typeof value === 'object' && !Array.isArray(value);
  const keys = {
    [STORAGE_KEY]: validIds,
    [THEME_KEY]: value => ['light', 'dark'].includes(value),
    [STATS_KEY]: value => record(value) && count(value.xp) && count(value.streak)
      && (value.lastStudyDate == null || date(value.lastStudyDate)),
    [REVIEW_KEY]: value => record(value) && validIds(value.masteryRewards) && record(value.words)
      && Object.entries(value.words).every(([id, item]) => ids.has(Number(id)) && String(Number(id)) === id
        && record(item) && count(item.level) && item.level <= 5 && date(item.due)
        && date(item.lastReviewed) && typeof item.lastCorrect === 'boolean'),
    ['vocab3000_daily_lesson_v1']: value => window.dailyLesson.acceptsSnapshot(value),
    ['vocab3000_alchemy_cleared_v1']: value => window.vocabAlchemy.acceptsCleared(value),
    [STUDY_POSITION_KEY]: value => ids.has(value)
  };

  function readState() {
    const values = {};
    for (const key of Object.keys(keys)) {
      const raw = localStorage.getItem(key);
      if (raw !== null) values[key] = key === THEME_KEY ? raw : JSON.parse(raw);
    }
    return values;
  }

  function parseBackup(text) {
    const backup = JSON.parse(text);
    if (backup?.format !== 'cixu-gre' || backup.version !== 1 || !record(backup.progress)) throw Error();
    for (const [key, value] of Object.entries(backup.progress)) {
      if (!Object.hasOwn(keys, key) || !keys[key](value)) throw Error();
    }
    return backup.progress;
  }

  function restoreState(values) {
    const before = Object.keys(keys).map(key => [key, localStorage.getItem(key)]);
    try {
      for (const [key] of before) {
        if (!Object.hasOwn(values, key)) localStorage.removeItem(key);
        else localStorage.setItem(key, key === THEME_KEY ? values[key] : JSON.stringify(values[key]));
      }
    } catch (error) {
      for (const [key, old] of before) {
        if (old === null) localStorage.removeItem(key);
        else localStorage.setItem(key, old);
      }
      throw error;
    }
  }

  const button = document.getElementById('progressMenuBtn');
  const dialog = document.createElement('dialog');
  dialog.id = 'progressDialog';
  dialog.setAttribute('aria-labelledby', 'progressTitle');
  dialog.innerHTML = `
    <div class="record-heading"><h2 id="progressTitle">学习记录</h2><button class="record-close" type="button" aria-label="关闭学习记录">×</button></div>
    <p class="record-summary" id="progressSummary"></p>
    <p>学习进度保存在此浏览器中。换设备或切换到网页版时，可以通过备份接着学。</p>
    <div class="record-actions">
      <button type="button" id="exportProgress">导出备份</button>
      <button type="button" id="chooseProgress">导入备份</button>
      <input id="progressFile" type="file" accept=".json,application/json" hidden>
    </div>
    <p id="importNote" role="status"></p>
    <button type="button" id="restoreProgress" hidden>使用这份备份</button>
    <div id="offlineTools" hidden><button id="cacheScenes" type="button">下载全部离线动画</button><p id="offlineStatus" role="status"></p></div>`;
  document.body.appendChild(dialog);
  const find = selector => dialog.querySelector(selector);
  const apply = find('#restoreProgress');
  const note = find('#importNote');
  const upload = find('#progressFile');
  let pending;
  let selection = 0;
  button.addEventListener('click', () => {
    pausePlayback();
    find('#progressSummary').textContent = `已掌握 ${masteredSet.size} 词 · 今日待复习 ${getDueReviewIndices().length} 词 · ${duoStats.xp} XP`;
    selection++;
    pending = null;
    apply.hidden = true;
    note.textContent = '';
    upload.value = '';
    dialog.showModal();
  });
  find('.record-close').addEventListener('click', () => dialog.close());
  find('#exportProgress').addEventListener('click', () => {
    try {
      const payload = { format: 'cixu-gre', version: 1, progress: readState() };
      const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'}));
      const a = document.createElement('a');
      a.download = 'cixu-gre-' + localDateKey() + '.json';
      a.href = url;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      note.textContent = '已生成学习记录备份。';
    } catch { note.textContent = '无法读取本地学习记录。请检查浏览器存储权限。'; }
  });
  find('#chooseProgress').addEventListener('click', () => upload.click());
  upload.addEventListener('change', async () => {
    const request = ++selection;
    pending = null;
    apply.hidden = true;
    const file = upload.files[0];
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw Error();
      const values = parseBackup(await file.text());
      if (request !== selection) return;
      pending = values;
      note.textContent = `备份含 ${values[STORAGE_KEY]?.length || 0} 个已掌握单词、${values[STATS_KEY]?.xp || 0} XP。确认后会替换此浏览器中的学习记录。`;
      apply.hidden = false;
    } catch { if (request === selection) note.textContent = '无法读取这份备份。请选择从词序导出的 JSON 文件。'; }
  });
  apply.addEventListener('click', () => {
    if (!pending) return;
    try { restoreState(pending); window.location.reload(); }
    catch { note.textContent = '导入失败，请检查浏览器存储空间后重试。'; }
  });
})();
