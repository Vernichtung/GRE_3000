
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

let duoStats = { xp: 0, streak: 1 };
try {
  const s = localStorage.getItem(STATS_KEY);
  if (s) {
    const parsed = JSON.parse(s);
    if (typeof parsed.xp === 'number') duoStats.xp = parsed.xp;
    if (typeof parsed.streak === 'number') duoStats.streak = Math.max(1, parsed.streak);
  }
} catch (e) {}

function saveDuoStats() {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(duoStats));
  } catch (e) {}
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
  mode: 'study', // 'study' | 'quiz' | 'context'
  currentIdx: 0,
  filter: 'all',
  search: '',
  ctxReg: 'all',
  hideZh: false,
  expSearch: '',
  expReg: 'all',
  unit: 1,
  expLimit: 30,
  isPlaying: true,
  speed: 1.0,
  autoNext: true,
  elapsed: 0,
  lastTs: null,
  rafId: null,
  autoAdvanceTimer: null
};

let quiz = {
  type: 'choice', // 'choice' | 'spell'
  scope: '10',    // '10' | '50' | 'unmastered'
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
  if (!quiz.soundOn && kind !== 'pop') return;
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
  if (!confettiCanvas || !confettiCtx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colors = ['#58CC02', '#1CB0F6', '#FFC800', '#FF9600', '#CE82FF', '#FF4B4B'];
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

function drawTag(ctx, x, y, text, bg = '#1B2B34', fg = '#ffffff', size = 14) {
  if (isSpoilerHidden() && quiz.hintLevel === 0) return;
  ctx.save();
  ctx.font = `800 ${size}px "Nunito", "Fredoka", "PingFang SC", sans-serif`;
  const tw = ctx.measureText(text).width;
  const padX = 14, h = size + 14;
  // Tactile Duolingo bottom shadow lip
  rrect(ctx, x - tw / 2 - padX, y - h / 2 + 3, tw + padX * 2, h, h / 2, 'rgba(15, 23, 42, 0.22)');
  rrect(ctx, x - tw / 2 - padX, y - h / 2, tw + padX * 2, h, h / 2, bg);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 0.5);
  ctx.restore();
}

function drawStamp(ctx, x, y, text, color = '#58CC02', scale = 1, rot = -0.12) {
  if (scale <= 0.01) return;
  if (isSpoilerHidden()) return;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale);
  ctx.font = '900 18px "Fredoka", "Nunito", "PingFang SC", sans-serif';
  const tw = ctx.measureText(text).width + 30;
  // Chunky badge with 3D bottom lip
  rrect(ctx, -tw / 2, -19, tw, 44, 14, color);
  rrect(ctx, -tw / 2, -22, tw, 42, 14, 'rgba(255,255,255,0.96)', color, 3.5);
  ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, -1);
  ctx.restore();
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

// Upgraded Q-Version Chibi Character (100% compatible with all 253 scene calls)
function drawPerson(ctx, x, y, s = 1, color = '#1e293b', opts = {}) {
  ctx.save();
  const bob = Math.sin(performance.now() * 0.0055 + x * 0.03) * 1.3;
  ctx.translate(x, y + bob);
  ctx.scale(s, s);

  const outline = '#1E293B';
  const outfit = (color === '#1e293b' || color === '#0f172a') ? '#1CB0F6' : color;
  const skin = opts.headFill || '#FFE4C4';
  const la = opts.leftArm ?? opts.armL ?? -0.5;
  const ra = opts.rightArm ?? opts.armR ?? 0.5;

  // Ground shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
  ctx.beginPath();
  ctx.ellipse(0, 36, 15, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stubby cute chibi legs + sneakers
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, 13); ctx.lineTo(-9, 30);
  ctx.moveTo(6, 13); ctx.lineTo(9, 30);
  ctx.stroke();
  rrect(ctx, -14, 28, 10, 6.5, 3.5, '#FFFFFF', outline, 2);
  rrect(ctx, 4, 28, 10, 6.5, 3.5, '#FFFFFF', outline, 2);

  // Chubby rounded hoodie torso
  rrect(ctx, -11, -18, 22, 33, 10, outfit, outline, 2.8);
  // Hoodie collar highlight
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath();
  ctx.arc(0, -14, 5.5, 0, Math.PI);
  ctx.fill();

  // Expressive rounded chibi arms + mittens
  const lx = -10 - 16 * Math.cos(la), ly = -9 + 16 * Math.sin(la);
  const rx = 10 + 16 * Math.cos(ra), ry = -9 + 16 * Math.sin(ra);
  ctx.strokeStyle = outline;
  ctx.lineWidth = 6.2;
  ctx.beginPath();
  ctx.moveTo(-9, -10); ctx.lineTo(lx, ly);
  ctx.moveTo(9, -10); ctx.lineTo(rx, ry);
  ctx.stroke();
  ctx.strokeStyle = outfit;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-9, -10); ctx.lineTo(lx, ly);
  ctx.moveTo(9, -10); ctx.lineTo(rx, ry);
  ctx.stroke();
  // Cute round hands
  ctx.fillStyle = skin; ctx.strokeStyle = outline; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(lx, ly, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(rx, ry, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Oversized Q-version round head
  ctx.fillStyle = skin; ctx.strokeStyle = outline; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -35, 16.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cute hair cap & tuft
  ctx.fillStyle = outline;
  ctx.beginPath();
  ctx.arc(0, -38.5, 15.8, Math.PI * 1.08, Math.PI * 1.92);
  ctx.quadraticCurveTo(4, -46, -4, -47);
  ctx.closePath();
  ctx.fill();
  // Little ahoge hair curl on top
  ctx.strokeStyle = outline; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, -51);
  ctx.quadraticCurveTo(5, -58, 9, -53);
  ctx.stroke();

  // Big sparkling chibi eyes (with periodic gentle blink)
  const blinkPhase = (performance.now() % 3800) > 3660;
  ctx.fillStyle = outline;
  if (blinkPhase) {
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-8, -34); ctx.lineTo(-3.5, -34);
    ctx.moveTo(3.5, -34); ctx.lineTo(8, -34);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(-5.6, -34.5, 2.6, 0, Math.PI * 2);
    ctx.arc(5.6, -34.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
    // Eye sparkle dots
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-4.9, -35.4, 0.95, 0, Math.PI * 2);
    ctx.arc(6.3, -35.4, 0.95, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rosy cheeks
  ctx.fillStyle = 'rgba(255, 107, 129, 0.45)';
  ctx.beginPath();
  ctx.ellipse(-9.5, -30.5, 3, 1.8, 0, 0, Math.PI * 2);
  ctx.ellipse(9.5, -30.5, 3, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Little cute smile
  ctx.strokeStyle = outline; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -30.5, 3.2, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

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

function drawBgGrid(ctx, w, h, type) {
  const lightTints = {
    root: ['#F4FAFF', '#E3F3FF'],
    etym: ['#FFFDF2', '#FFF1C2'],
    logic: ['#F2FDF4', '#DBF8DF']
  };
  const darkTints = {
    root: ['#CFDDE8', '#BDCEDB'],
    etym: ['#E3DEC9', '#D5CEB4'],
    logic: ['#CBE0D4', '#B8D4C5']
  };
  const tints = isDarkMode ? darkTints : lightTints;
  const [c1, c2] = tints[type] || tints.root;
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, c1); grad.addColorStop(1, c2);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);

  // Subtle decorative floating corner blobs
  ctx.save();
  ctx.fillStyle = isDarkMode ? 'rgba(28, 176, 246, 0.08)' : 'rgba(88, 204, 2, 0.06)';
  ctx.beginPath(); ctx.arc(w * 0.92, h * 0.14, 54, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = isDarkMode ? 'rgba(206, 130, 255, 0.08)' : 'rgba(28, 176, 246, 0.06)';
  ctx.beginPath(); ctx.arc(w * 0.08, h * 0.84, 46, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // Playful rounded dot grid
  ctx.fillStyle = isDarkMode ? 'rgba(30, 41, 59, 0.14)' : 'rgba(100, 116, 139, 0.12)';
  const step = 28;
  for (let x = step; x < w; x += step) {
    for (let y = step; y < h; y += step) {
      ctx.beginPath(); ctx.arc(x, y, 1.35, 0, Math.PI * 2); ctx.fill();
    }
  }
}

