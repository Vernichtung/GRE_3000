
// ============================================================
// State, Theme, XP & Persistence (sandbox-safe try/catch)
// ============================================================
const BASE_DURATION = 7.5;
const STORAGE_KEY = 'vocab3000_mastered_600_v1';
const THEME_KEY = 'vocab3000_theme_v1';
const STATS_KEY = 'vocab3000_duo_stats_v1';

let masteredSet = new Set();
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) masteredSet = new Set(JSON.parse(saved));
} catch (e) {}

function saveMastered() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredSet]));
  } catch (e) {}
}

let duoStats = { xp: 0, streak: 0, lastStudyDate: null };
try {
  const s = localStorage.getItem(STATS_KEY);
  if (s) {
    const parsed = JSON.parse(s);
    if (typeof parsed.xp === 'number') duoStats.xp = parsed.xp;
    // Legacy streaks have no dated activity and cannot be verified. Preserve XP,
    // but only carry a streak forward when it has a valid last study date.
    if (typeof parsed.lastStudyDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.lastStudyDate)) {
      duoStats.lastStudyDate = parsed.lastStudyDate;
      if (Number.isInteger(parsed.streak) && parsed.streak > 0) duoStats.streak = parsed.streak;
    }
  }
} catch (e) {}

function saveDuoStats() {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(duoStats));
  } catch (e) {}
}

// Local calendar dates avoid UTC midnight and daylight-saving surprises.
function localDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function dateOffsetKey(date, days) {
  const adjusted = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  adjusted.setDate(adjusted.getDate() + days);
  return localDateKey(adjusted);
}

function visibleStudyStreak(now = new Date()) {
  const today = localDateKey(now);
  const yesterday = dateOffsetKey(now, -1);
  return duoStats.lastStudyDate === today || duoStats.lastStudyDate === yesterday
    ? duoStats.streak : 0;
}

function recordStudyActivity(now = new Date()) {
  const today = localDateKey(now);
  if (duoStats.lastStudyDate !== today) {
    duoStats.streak = duoStats.lastStudyDate === dateOffsetKey(now, -1)
      ? duoStats.streak + 1 : 1;
    duoStats.lastStudyDate = today;
    saveDuoStats();
  }
  return duoStats.streak;
}

// Per-word review records and one-time mastery rewards live separately from
// the original keys, so existing saved progress and XP remain available.
const REVIEW_KEY = 'vocab3000_review_v1';
let reviewData = { words: {}, masteryRewards: [...masteredSet] };
try {
  const saved = JSON.parse(localStorage.getItem(REVIEW_KEY) || 'null');
  if (saved && typeof saved === 'object') {
    if (saved.words && typeof saved.words === 'object' && !Array.isArray(saved.words)) reviewData.words = saved.words;
    if (Array.isArray(saved.masteryRewards)) reviewData.masteryRewards = [...new Set([...masteredSet, ...saved.masteryRewards])];
  }
} catch (e) {}

function saveReviewData() {
  try { localStorage.setItem(REVIEW_KEY, JSON.stringify(reviewData)); } catch (e) {}
}

function recordReviewAnswer(wordId, correct, now = new Date()) {
  const today = localDateKey(now);
  const previous = reviewData.words[wordId] || {};
  const priorLevel = Number.isInteger(previous.level) ? Math.max(0, Math.min(5, previous.level)) : 0;
  // Answering early or repeatedly on the same day does not inflate the level.
  const tooEarly = previous.due && previous.due > today;
  const repeatedSuccess = previous.lastReviewed === today && previous.lastCorrect;
  const level = correct ? Math.min(5, priorLevel + (tooEarly || repeatedSuccess ? 0 : 1)) : 0;
  const intervals = [0, 1, 3, 7, 14, 30];
  const due = correct && tooEarly ? previous.due : dateOffsetKey(now, intervals[level]);
  reviewData.words[wordId] = { level, due, lastReviewed: today, lastCorrect: !!correct };
  saveReviewData();
  return reviewData.words[wordId];
}

function getDueReviewIndices(now = new Date()) {
  const today = localDateKey(now);
  const due = [];
  WORDS.forEach((word, index) => {
    const record = reviewData.words[word.id];
    if (record && typeof record.due === 'string' && record.due <= today) due.push(index);
  });
  return due;
}

let isDarkMode = false;
try {
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'dark') isDarkMode = true;
} catch (e) {}

function getMerriamWebsterUrl(word) {
  const clean = String(word || '').trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return `https://www.merriam-webster.com/dictionary/${encodeURIComponent(clean)}`;
}

let state = {
  mode: 'home',
  currentIdx: 0,
  filter: 'all',
  search: '',
  ctxReg: 'all',
  hideZh: false,
  expSearch: '',
  expReg: 'all',
  unit: 1,
  expLimit: 30,
  isPlaying: false,
  speed: 1.0,
  autoNext: true,
  elapsed: 0,
  lastTs: null,
  rafId: null,
  autoAdvanceTimer: null
};

let quiz = {
  type: 'choice', // 'choice' | 'spell'
  scope: '10',    // '10' | '50' | 'unmastered' | 'due'
  queue: [],
  qIdx: 0,
  options: [],
  revealed: false,
  hintLevel: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  correctCount: 0,
  wrongIds: [],
  soundOn: true,
  finished: false
};

// Web Audio SFX (zero external files, Duo-inspired cheerful chimes)
let audioCtx = null;
function playSfx(kind) {
  if (!quiz.soundOn) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    if (kind === 'ok') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now); osc.stop(now + 0.31);
    } else if (kind === 'bad') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(145, now + 0.2);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.start(now); osc.stop(now + 0.25);
    } else if (kind === 'win') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      osc.frequency.setValueAtTime(1046.5, now + 0.28);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      osc.start(now); osc.stop(now + 0.52);
    } else if (kind === 'pop') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now); osc.stop(now + 0.13);
    }
  } catch (e) {}
}

// ============================================================
// Lightweight Duo Confetti Celebration System
// ============================================================
const confettiCanvas = document.getElementById('confettiCanvas');
const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
let confettiParticles = [];
let confettiRaf = null;

function launchConfetti(count = 42) {
  if (!confettiCanvas || !confettiCtx || mnemonicReducedMotion || document.hidden) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colors = ['#96c780', '#79b3ca', '#f4c96b', '#efa875', '#b598ce', '#e8898f'];
  const cx = window.innerWidth * 0.52;
  const cy = window.innerHeight * 0.34;
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
    const speed = 4.5 + Math.random() * 8.5;
    confettiParticles.push({
      x: cx + (Math.random() - 0.5) * 120,
      y: cy + (Math.random() - 0.5) * 40,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[i % colors.length],
      life: 1
    });
  }
  if (!confettiRaf) animateConfetti();
}

function animateConfetti() {
  if (!confettiCtx) return;
  confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  if (mnemonicReducedMotion || document.hidden) {
    confettiParticles = [];
    confettiRaf = null;
    return;
  }
  confettiParticles = confettiParticles.filter(p => p.life > 0.02);
  for (const p of confettiParticles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.28;
    p.vx *= 0.99;
    p.rot += p.vrot;
    p.life -= 0.015;
    confettiCtx.save();
    confettiCtx.globalAlpha = Math.max(0, p.life);
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    confettiCtx.beginPath();
    confettiCtx.roundRect(-p.w / 2, -p.h / 2, p.w, p.h, 2);
    confettiCtx.fill();
    confettiCtx.restore();
  }
  if (confettiParticles.length > 0) {
    confettiRaf = requestAnimationFrame(animateConfetti);
  } else {
    confettiRaf = null;
  }
}

// ============================================================
// Math & Q-Version Chibi Drawing Primitives (Spoiler-Free Guard)
// ============================================================
const clamp01 = v => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const easeOut = t => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOut = t => {
  t = clamp01(t);
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
};
const easeBack = t => {
  t = clamp01(t);
  const c1 = 1.70158, c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function isSpoilerHidden() {
  return state.mode === 'quiz' && !quiz.revealed;
}

function rrect(ctx, x, y, w, h, r, fill, stroke, lw = 2) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

function drawArrow(ctx, x1, y1, x2, y2, color = '#1CB0F6', lw = 3.8, head = 12) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
  ctx.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawTag(ctx, x, y, text, bg = '#536a9b', fg = '#ffffff', size = 14) {
  if (isSpoilerHidden() && quiz.hintLevel === 0) return;
  ctx.save();
  ctx.font = '700 ' + size + 'px "Segoe UI", "PingFang SC", sans-serif';
  const width = ctx.measureText(text).width + 26, height = size + 12;
  rrect(ctx, x-width/2, y-height/2+2.5, width, height, 7, 'rgba(41,42,65,.16)');
  rrect(ctx, x-width/2, y-height/2, width, height, 7, '#fffdf6', '#b6b9bc', 1);
  rrect(ctx, x-width/2+3, y-height/2+4, 4, height-8, 2, bg);
  ctx.fillStyle = '#34364c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x+2, y+0.5); ctx.restore();
}

function drawStamp(ctx, x, y, text, color = '#66a77b', scale = 1, rot = -0.12) {
  if (scale <= .01 || isSpoilerHidden()) return;
  ctx.save(); ctx.translate(x,y);
  ctx.rotate(mnemonicReducedMotion ? 0 : rot);ctx.scale(scale,scale);
  ctx.font = '800 18px "Segoe UI", "PingFang SC", sans-serif';
  const width=ctx.measureText(text).width+38;
  rrect(ctx,-width/2,-16,width,38,12,'rgba(55,52,75,.14)');
  rrect(ctx,-width/2,-20,width,38,12,'#fff7db','#515068',2);
  puppetOval(ctx,-width/2+10,-1,3.2,3.2,color);
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#34354b';
  ctx.fillText(text,4,-1);ctx.restore();
}

function drawSparkle(ctx, x, y, r, color = '#FFC800', rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    ctx.lineTo(Math.cos(a + Math.PI / 4) * r * 0.34, Math.sin(a + Math.PI / 4) * r * 0.34);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

function puppetOval(ctx, x, y, rx, ry, color, outline, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  if (outline) { ctx.strokeStyle = outline; ctx.stroke(); }
}

function puppetLeaf(ctx, x, y, size, angle, fill) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(angle); ctx.scale(size, size);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-8, -4, -9, -12, -6, -19);
  ctx.bezierCurveTo(3, -17, 7, -7, 0, 0);
  ctx.fillStyle = fill; ctx.fill();
  ctx.restore();
}

// The seed guide is drawn in logical coordinates for both the home illustration
// and the small visual playback cue below each mnemonic.
function drawSproutGuide(ctx, x, y, scale, pose = 0) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(scale, scale);
  const line = '#302f4c', cream = '#ffefb6', moss = '#4e9064';
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.lineWidth = 2.7;
  puppetOval(ctx, 0, 34, 29, 4, 'rgba(36,52,63,.13)');
  puppetOval(ctx, -12, 26, 9, 6.3, line, null, -0.20);
  puppetOval(ctx, 12, 26, 9, 6.3, line, null, 0.20);
  // Two leaf cotyledons point in the same direction as the raised hand.
  ctx.beginPath(); ctx.moveTo(-2,-27); ctx.quadraticCurveTo(-6,-37,2,-47);
  ctx.strokeStyle = moss; ctx.lineWidth = 4; ctx.stroke();
  puppetLeaf(ctx, -2,-36,1.24,-0.91 + pose * .09,'#67b676');
  puppetLeaf(ctx, -1,-39,1.14,1.25 + pose * .12,'#a9da83');
  puppetOval(ctx, -27,7,6.7,10.2,cream,line,-.52);
  puppetOval(ctx, 27,2 - 7 * pose,6.4,10.5,cream,line,.65 + .26 * pose);
  ctx.beginPath(); ctx.moveTo(0,-31);
  ctx.bezierCurveTo(16,-29,29,-10,29,7); ctx.bezierCurveTo(29,23,15,29,-1,29);
  ctx.bezierCurveTo(-21,29,-31,20,-30,5); ctx.bezierCurveTo(-29,-12,-13,-29,0,-31);
  ctx.fillStyle = '#ffd16e'; ctx.strokeStyle = line; ctx.lineWidth=2.5; ctx.fill();ctx.stroke();
  puppetOval(ctx, -6,-11,11,5,'#ffe79a',null,-.58);
  puppetOval(ctx, -19,5,5,2.9,'#f69b82'); puppetOval(ctx, 18,4,5,2.9,'#f69b82');
  puppetOval(ctx, -11,-1,2.3,3.2,line); puppetOval(ctx, 10,-2,2.3,3.2,line);
  ctx.beginPath();ctx.moveTo(-4,3);ctx.quadraticCurveTo(0,8 + pose * 2,5,2);ctx.lineWidth=2.3;ctx.strokeStyle=line;ctx.stroke();
  ctx.beginPath();ctx.moveTo(-24,11);ctx.quadraticCurveTo(-5,27,23,12);ctx.strokeStyle='#557b9a';ctx.lineWidth=5;ctx.stroke();
  rrect(ctx, 5,15,15,11,3,'#957caf',line,1.8);
  ctx.restore();
}

let mnemonicPhase = 0;
let mnemonicReducedMotion = false;
if (typeof window.matchMedia === 'function') {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  mnemonicReducedMotion = preference.matches;
  preference.addEventListener?.('change', e => { mnemonicReducedMotion = e.matches; });
}

// The twelve animation scripts use these shoulders and hand endpoints when
// drawing an item carried by a character. Preserve their original coordinates.
function drawPerson(ctx, x, y, s = 1, color = '#31354c', opts = {}) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = ctx.lineCap = 'round';
  const ink = '#30334c';
  const outfit = ['#1e293b','#0f172a','#31354c','#25283e'].includes(color) ? '#8794df' : color;
  const skin = opts.headFill || '#ffdcbd';
  const la = opts.leftArm ?? opts.armL ?? -0.5, ra = opts.rightArm ?? opts.armR ?? 0.5;
  const hands = [[-1, -10 - 16*Math.cos(la), -9 + 16*Math.sin(la)], [1, 10 + 16*Math.cos(ra), -9 + 16*Math.sin(ra)]];
  puppetOval(ctx,0,35,17,3.8,'rgba(50,57,68,.14)');
  for (const dir of [-1,1]) {
    rrect(ctx,dir < 0 ? -10 : 3, 11,7,19,3,'#565b78',ink,1.6);
    puppetOval(ctx,dir*9,30,7,4.3,'#fff1c5',ink);
  }
  for (const [dir, hx, hy] of hands) {
    ctx.beginPath(); ctx.moveTo(dir*8,-10);ctx.quadraticCurveTo((dir*11+hx)*.5,(hy-4)*.5,hx,hy);
    ctx.lineWidth=6.6; ctx.strokeStyle=ink; ctx.stroke();
    ctx.lineWidth=3.8; ctx.strokeStyle=outfit;ctx.stroke();
    ctx.lineWidth=1.8;puppetOval(ctx,hx,hy,4.2,4.2,skin,ink);
  }
  rrect(ctx,-12,-18,24,34,8,outfit,ink,2.3);
  ctx.beginPath();ctx.moveTo(-8,-10);ctx.lineTo(7,11);ctx.lineWidth=3;ctx.strokeStyle='#f6c56e';ctx.stroke();
  rrect(ctx,1,3,11,10,2.5,'#ffe2a7',ink,1.4);
  ctx.lineWidth=2.4;
  puppetOval(ctx,0,-32,17.8,15.4,skin,ink);
  puppetOval(ctx,-17,-32,2.8,4,skin,ink);puppetOval(ctx,17,-32,2.8,4,skin,ink);
  // A soft felt cap, seam and small botanical pin give the cast a common identity.
  puppetOval(ctx,-1,-45,17,7.2,'#6d9e89',ink,-.10);
  ctx.beginPath();ctx.moveTo(-18,-41);ctx.quadraticCurveTo(1,-44,15,-47);ctx.lineWidth=3;ctx.strokeStyle='#a8d8aa';ctx.stroke();
  puppetLeaf(ctx,6,-49,.40,1.15,'#b5da86');
  const blink = !mnemonicReducedMotion && mnemonicPhase > .485 && mnemonicPhase < .505;
  for (const dir of [-1,1]) {
    puppetOval(ctx,dir*6,-32,1.85,blink ? .65 : 2.9,ink);
    puppetOval(ctx,dir*11,-28,3.2,1.7,'#eaa395');
  }
  ctx.beginPath();ctx.moveTo(-3.5,-26);ctx.quadraticCurveTo(.3,-22.5,4,-26.5);ctx.lineWidth=1.6;ctx.strokeStyle=ink;ctx.stroke();
  ctx.restore();
}


function drawGear(ctx, x, y, r, teeth, rot, fill = '#94a3b8', stroke = '#475569') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.78;
    const a = (i * Math.PI) / teeth;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2);
  ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ctx.restore();
}

function drawLightbulb(ctx, x, y, s, glow = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0.05) {
    const g = ctx.createRadialGradient(0, -4, 4, 0, -4, 36 * glow);
    g.addColorStop(0, `rgba(255, 200, 0, ${0.6 * glow})`);
    g.addColorStop(1, 'rgba(255, 200, 0, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -4, 36 * glow, 0, Math.PI * 2); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, -6, 15, Math.PI * 0.75, Math.PI * 2.25);
  ctx.lineTo(7, 12); ctx.lineTo(-7, 12); ctx.closePath();
  ctx.fillStyle = glow > 0.2 ? '#FFE966' : '#e2e8f0';
  ctx.strokeStyle = glow > 0.2 ? '#E5A900' : '#64748b';
  ctx.lineWidth = 2.6; ctx.fill(); ctx.stroke();
  rrect(ctx, -6, 12, 12, 6, 3, '#64748b'); ctx.restore();
}

function drawCross(ctx, x, y, r, color = '#FF4B4B', lw = 4.5) {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
  ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
  ctx.stroke(); ctx.restore();
}

function drawBgGrid(ctx, w, h, type, progress = 0) {
  mnemonicPhase = clamp01(progress);
  const stage = {
    root: ['#e7f1fa','#d6dfef','#c1d2e7','#f4cf89'],
    etym: ['#fff1d9','#f1e1c7','#dfcdac','#f5c48d'],
    logic: ['#e2f3e8','#d2e7dc','#b8d6ca','#c6dda3']
  }[type] || ['#eef0fa','#dddfee','#ccd3df','#f8d28a'];
  ctx.save();
  ctx.fillStyle = isDarkMode ? stage[1] : stage[0]; ctx.fillRect(0,0,w,h);
  const short = Math.min(w / 600, h / 330, 1.25);
  // Keep the props and gestures in the centre unobstructed. The horizon, cloud
  // and garden guide frame the action from behind using the same timeline.
  const swing = mnemonicReducedMotion ? 0 : Math.sin(mnemonicPhase*Math.PI*2);
  puppetOval(ctx,w*.91, h*.19,27*short,27*short,stage[3]);
  const cloud = (cx,cy,z) => {
    ctx.save();ctx.translate(cx,cy);ctx.scale(z,z);
    ctx.fillStyle = 'rgba(255,255,255,.73)';
    ctx.beginPath();ctx.moveTo(-27,5);ctx.bezierCurveTo(-30,-2,-24,-7,-18,-6);
    ctx.bezierCurveTo(-18,-20,0,-23,6,-10);ctx.bezierCurveTo(19,-15,25,-8,24,-4);
    ctx.bezierCurveTo(37,-5,37,7,26,8);ctx.lineTo(-21,8);ctx.quadraticCurveTo(-26,8,-27,5);ctx.fill();ctx.restore();
  };
  cloud(w*.115 + 6*swing, h*.22,.82*short);cloud(w*.80 - 4*swing,h*.16,.52*short);
  ctx.fillStyle=stage[1];ctx.beginPath();ctx.moveTo(0,h*.80);
  ctx.bezierCurveTo(w*.18,h*.68,w*.28,h*.92,w*.52,h*.84);
  ctx.bezierCurveTo(w*.73,h*.74,w*.8,h*.71,w,h*.77);
  ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
  ctx.fillStyle=stage[2];ctx.beginPath();ctx.moveTo(0,h*.91);
  ctx.bezierCurveTo(w*.25,h*.93,w*.48,h*.78,w*.67,h*.87);ctx.quadraticCurveTo(w*.91,h*.96,w,h*.83);
  ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
  const raise = mnemonicReducedMotion ? .5 : .5 + .5*Math.sin(mnemonicPhase*2*Math.PI);
  drawSproutGuide(ctx,Math.max(18,w*.05),h*.77,short*.62,raise);
  ctx.restore();
}
