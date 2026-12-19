// --- Bespoke Scenes 501-550 ---
Object.assign(SCENES, {
  // 501. religion: glowing golden threads linking people below to starry dome above
  'religion'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const link = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Radiant arch / sanctuary dome above
    const g = ctx.createRadialGradient(cx, cy - 58, 6, cx, cy - 58, 56);
    g.addColorStop(0, 'rgba(251,191,36,0.65)'); g.addColorStop(1, 'rgba(251,191,36,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 58, 56, 0, Math.PI * 2); ctx.fill();
    drawSparkle(ctx, cx, cy - 58, 18, '#edaa44', t * 1.5);
    // Three believers linked by golden luminous threads
    [-85, 0, 85].forEach(dx => {
      drawPerson(ctx, cx + dx, cy + 30, 0.82, '#7664bd');
      ctx.save(); ctx.strokeStyle = 'rgba(245,158,11,0.75)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + dx, cy - 6);
      ctx.lineTo(lerp(cx + dx, cx, link), lerp(cy - 6, cy - 42, link)); ctx.stroke(); ctx.restore();
    });
    drawTag(ctx, cx - 108, cy - 58, 're+lig(重新连结)', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 52, '宗教 · 虔诚信仰', '#ce8837', p3);
  },

  // 502. farce: serious theater mask stuffed with goofy clown hat & laughing "HA!"
  'farce'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.25, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Stage curtain top
    rrect(ctx, cx - 140, cy - 76, 280, 18, 6, '#ce5463');
    // Goofy jester cap popping onto serious drama mask
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy + 6, 44, 52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Silly wide laughing mouth + jester bells
    ctx.fillStyle = '#edaa44';
    ctx.beginPath(); ctx.moveTo(cx - 38, cy - 36); ctx.lineTo(cx - 58, cy - 70 * pop); ctx.lineTo(cx - 10, cy - 46); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d8759c';
    ctx.beginPath(); ctx.moveTo(cx + 38, cy - 36); ctx.lineTo(cx + 58, cy - 70 * pop); ctx.lineTo(cx + 10, cy - 46); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 22 * pop, 0.1, Math.PI - 0.1); ctx.stroke();
    ctx.fillStyle = '#ce5463'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    if (pop > 0.4) { ctx.fillText('HA!', cx - 95, cy - 10 + Math.sin(t * 10) * 6); ctx.fillText('HA!', cx + 95, cy + 8 - Math.sin(t * 10) * 6); }
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 52, '滑稽戏 · 闹剧', '#ce8837', p3);
  },

  // 503. camaraderie: two comrades clinking arms under tent roof with warm heart
  'camaraderie'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const join = easeInOut(seg(t, 0.2, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Barracks / tent outline
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 110, cy + 44); ctx.lineTo(cx - 110, cy - 22); ctx.lineTo(cx, cy - 78); ctx.lineTo(cx + 110, cy - 22); ctx.lineTo(cx + 110, cy + 44); ctx.stroke();
    // Two friends moving shoulder-to-shoulder
    const d = lerp(64, 24, join);
    drawPerson(ctx, cx - d, cy + 14, 1.0, '#517baa', { rightArm: -0.2 });
    drawPerson(ctx, cx + d, cy + 14, 1.0, '#468c73', { leftArm: -0.2 });
    // Warm golden glow between them
    if (join > 0.5) drawSparkle(ctx, cx, cy - 36, 16 * seg(join, 0.5, 1), '#edaa44', t * 3);
    drawTag(ctx, cx - 102, cy - 60, '同住一室(camera)', '#ce8837', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 58, '深厚友情', '#468c73', p3);
  },

  // 504. ponderous: massive 10-ton iron weight denting the floor + sluggish snail pace
  'ponderous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const drop = easeInOut(seg(t, 0.2, 0.62)), p3 = easeBack(seg(t, 0.72, 0.92));
    const dent = drop * 16;
    // Sagging floor beam
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 36); ctx.quadraticCurveTo(cx, cy + 36 + dent * 2, cx + 150, cy + 36); ctx.stroke();
    // Giant iron weight trapezoid
    const wy = lerp(cy - 68, cy - 12 + dent, drop);
    ctx.fillStyle = '#41455d'; ctx.strokeStyle = '#25283e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 46, wy + 44); ctx.lineTo(cx - 32, wy - 18); ctx.lineTo(cx + 32, wy - 18); ctx.lineTo(cx + 46, wy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, wy - 24, 12, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '800 16px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('10 TON', cx, wy + 20);
    drawTag(ctx, cx - 110, cy - 48, 'pond(重量)', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 100, cy - 52, '沉重 · 沉闷乏味', '#52566e', p3);
  },

  // 505. predecessor: earlier figure stepping off office podium, successor stepping on
  'predecessor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const step = easeInOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Office podium in center
    rrect(ctx, cx - 44, cy + 8, 88, 36, 8, '#e6e8f0', '#52566e', 2.5);
    ctx.fillStyle = '#41455d'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('职位 / 席位', cx, cy + 30);
    // Predecessor stepping ahead/off to the right (fading slightly)
    const px = lerp(cx, cx + 108, step);
    ctx.save(); ctx.globalAlpha = lerp(1, 0.55, step);
    drawPerson(ctx, px, cy - 26, 0.95, '#7664bd');
    ctx.restore();
    // Successor arriving from left
    const nx = lerp(cx - 112, cx, step);
    drawPerson(ctx, nx, cy - 26, 0.95, '#468c73');
    drawTag(ctx, px, cy - 72, '前任 (pre+de+cess)', '#7664bd', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx - 88, cy - 68, '前任 · 先辈', '#7664bd', p3);
  },

  // 506. vehement: fiery emotions bursting straight through a cracked calm dam
  'vehement'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const burst = easeOut(seg(t, 0.26, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Cracked gray dam wall splitting open
    rrect(ctx, cx - 18, cy - 52 - burst * 20, 18, 44, 4, '#6d748b');
    rrect(ctx, cx - 18, cy + 8 + burst * 20, 18, 44, 4, '#6d748b');
    // Fiery red/orange surge roaring rightward
    const len = lerp(40, 145, burst);
    const g = ctx.createLinearGradient(cx - 130, cy, cx + len, cy);
    g.addColorStop(0, '#edaa44'); g.addColorStop(1, '#ce5463');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx - 125, cy - 18); ctx.lineTo(cx + len, cy - 36 * burst - 6); ctx.lineTo(cx + len + 18, cy); ctx.lineTo(cx + len, cy + 36 * burst + 6); ctx.lineTo(cx - 125, cy + 18); ctx.closePath(); ctx.fill();
    drawTag(ctx, cx - 95, cy - 52, '冲破理智堤坝', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 60, '激烈 · 情绪强烈', '#ce5463', p3);
  },

  // 507. watershed: mountain ridge splitting rain into two diverging rivers
  'watershed'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.58;
    const flow = easeOut(seg(t, 0.2, 0.75)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Mountain ridge peak
    ctx.fillStyle = '#98a1b9'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 44); ctx.lineTo(cx, cy - 56); ctx.lineTo(cx + 120, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Raindrop hitting exact peak
    ctx.fillStyle = '#468cae';
    const ry = lerp(cy - 98, cy - 62, (t * 3) % 1);
    ctx.beginPath(); ctx.arc(cx, ry, 5, 0, Math.PI * 2); ctx.fill();
    // Diverging left & right rivers
    ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 2, cy - 52); ctx.lineTo(lerp(cx, cx - 145, flow), lerp(cy - 52, cy + 42, flow)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 2, cy - 52); ctx.lineTo(lerp(cx, cx + 145, flow), lerp(cy - 52, cy + 42, flow)); ctx.stroke();
    drawTag(ctx, cx - 115, cy - 18, '命运分支 A', '#468cae', '#fff', 11);
    drawTag(ctx, cx + 115, cy - 18, '命运分支 B', '#468c73', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 76, '分水岭 · 重要关头', '#468c73', p3);
  },

  // 508. narcissism: figure gazing into pond reflection blooming into narcissus flower
  'narcissism'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const gaze = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Pond water ellipse
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx + 25, cy + 36, 98, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Person leaning over water staring at reflection
    drawPerson(ctx, cx - 64, cy - 4, 0.95, '#906bc1');
    // Reflected smiling face inside pond
    ctx.fillStyle = 'rgba(124,58,237,0.35)';
    ctx.beginPath(); ctx.arc(cx + 18, cy + 36, 16, 0, Math.PI * 2); ctx.fill();
    // Narcissus flower blooming at edge
    const fx = cx + 106, fy = cy - 10;
    ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(fx, cy + 28); ctx.lineTo(fx, fy); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(fx + Math.cos(a) * 12 * gaze, fy + Math.sin(a) * 12 * gaze, 7 * gaze, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(fx, fy, 7 * gaze, 0, Math.PI * 2); ctx.fill();
    if (p3 > 0.05) drawStamp(ctx, cx + 18, cy - 64, '水仙神话 · 自恋', '#906bc1', p3);
  },

  // 509. undergird: strong golden girders & hull cables bracing boat from underneath
  'undergird'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const brace = easeOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Ship hull / structure above
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 115, cy - 24); ctx.lineTo(cx + 115, cy - 24); ctx.lineTo(cx + 85, cy + 16); ctx.lineTo(cx - 85, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Thick golden support bands wrapping UNDER the hull
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    [-55, 0, 55].forEach(dx => {
      const yStart = lerp(cy + 74, cy + 20, brace);
      ctx.beginPath(); ctx.moveTo(cx + dx, yStart + 34); ctx.lineTo(cx + dx, yStart); ctx.stroke();
    });
    rrect(ctx, cx - 95, lerp(cy + 68, cy + 16, brace), 190, 14, 7, '#edaa44', '#895533', 2);
    drawTag(ctx, cx - 96, cy - 52, 'under(底部)+gird(箍紧)', '#468c73', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 56, '加固底部 · 巩固', '#ce8837', p3);
  },

  // 510. seduce: straight green road vs glowing pink lure curving walker off-path
  'seduce'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const drift = easeInOut(seg(t, 0.22, 0.75)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Straight green path
    ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 6; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 28); ctx.lineTo(cx + 135, cy + 28); ctx.stroke();
    ctx.setLineDash([]);
    // Curving pink temptation path upward
    ctx.strokeStyle = '#d8759c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 60, cy + 28); ctx.quadraticCurveTo(cx + 10, cy + 20, cx + 95, cy - 42); ctx.stroke();
    drawSparkle(ctx, cx + 108, cy - 48, 16, '#d8759c', t * 4);
    // Person lured off straight road
    const px = lerp(cx - 110, cx + 68, drift);
    const py = drift < 0.35 ? cy + 8 : lerp(cy + 8, cy - 44, (drift - 0.35) / 0.65);
    drawPerson(ctx, px, py, 0.85, '#bc578a');
    drawTag(ctx, cx - 108, cy - 48, 'se(离开)+duce(引)', '#d8759c', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 78, cy + 52, '引诱 · 误入歧途', '#d8759c', p3);
  },

  // 511. waylay: figure jumping out from roadside bush to ambush passing traveler
  'waylay'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const walk = easeInOut(seg(t, 0.12, 0.55)), jump = easeBack(seg(t, 0.45, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Road
    rrect(ctx, cx - 155, cy + 24, 310, 14, 7, '#ced5e2');
    // Traveler walking right
    drawPerson(ctx, lerp(cx - 125, cx - 15, walk), cy - 4, 0.95, '#3b82f6');
    // Ambush figure leaping out of green bush on right
    const bx = cx + 62;
    drawPerson(ctx, lerp(bx + 12, cx + 28, jump), lerp(cy - 6, cy - 22, jump), 0.95, '#ce5463', { leftArm: -0.9 });
    // Bush foreground
    ctx.fillStyle = '#5a9e68';
    ctx.beginPath(); ctx.arc(bx, cy + 16, 26, 0, Math.PI * 2); ctx.arc(bx + 26, cy + 20, 22, 0, Math.PI * 2); ctx.arc(bx - 22, cy + 22, 18, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 95, cy - 58, 'way(路)+lay(埋伏)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 60, '埋伏 · 伏击', '#ce5463', p3);
  },

  // 512. magnitude: tiny dot expanding into colossal planetary scale + seismic rings
  'magnitude'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const grow = easeOut(seg(t, 0.18, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Tiny reference dot on left
    ctx.fillStyle = '#98a1b9'; ctx.beginPath(); ctx.arc(cx - 120, cy + 24, 6, 0, Math.PI * 2); ctx.fill();
    drawArrow(ctx, cx - 104, cy + 24, cx - 54, cy + 10, '#7664bd', 3.5, 10);
    // Expanding giant sphere with concentric magnitude rings
    const r = lerp(12, 62, grow);
    for (let i = 1; i <= 2; i++) {
      ctx.strokeStyle = `rgba(79,70,229,${0.35 / i})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx + 35, cy, r + i * 16, 0, Math.PI * 2); ctx.stroke();
    }
    const g = ctx.createRadialGradient(cx + 20, cy - 15, 6, cx + 35, cy, r);
    g.addColorStop(0, '#818cf8'); g.addColorStop(1, '#312e81');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx + 35, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '800 15px Inter, sans-serif'; ctx.textAlign = 'center';
    if (grow > 0.4) ctx.fillText('M 9.0', cx + 35, cy + 5);
    if (p3 > 0.05) drawStamp(ctx, cx - 95, cy - 56, '巨大 · 重大震级', '#7664bd', p3);
  },

  // 513. glut: warehouse/funnel overflowing with falling crates piling out the top
  'glut'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const pile = easeOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Container box
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 64, cy - 34); ctx.lineTo(cx - 64, cy + 44); ctx.lineTo(cx + 64, cy + 44); ctx.lineTo(cx + 64, cy - 34); ctx.stroke();
    // Overstuffed crates spilling over the rim
    const boxes = [[-42,20],[0,20],[42,20],[-32,-8],[12,-8],[44,-14],[-18,-36],[24,-38],[0,-62],[-58,-54],[66,-50]];
    const count = Math.floor(pile * boxes.length);
    for (let i = 0; i < count; i++) {
      const [bx, by] = boxes[i];
      rrect(ctx, cx + bx - 16, cy + by - 12, 32, 24, 5, i > 7 ? '#eb6b6f' : '#edaa44', '#714731', 2);
    }
    drawTag(ctx, cx - 115, cy - 32, '塞爆 150%', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 106, cy - 48, '过量 · 供过于求', '#ce5463', p3);
  },

  // 514. disciple: mentor holding glowing lamp leading 3 faithful followers in step
  'disciple'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const march = easeInOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    const shift = lerp(-36, 26, march);
    // Mentor on right holding light
    drawPerson(ctx, cx + 78 + shift * 0.5, cy + 8, 1.08, '#7664bd', { rightArm: -1.1 });
    drawLightbulb(ctx, cx + 102 + shift * 0.5, cy - 28, 0.75, 1);
    // 3 disciples following closely behind
    [-95, -45, 5].forEach((dx, i) => {
      const bob = Math.sin(t * 14 + i) * 3;
      drawPerson(ctx, cx + dx + shift, cy + 16 + bob, 0.85, '#468c73');
    });
    drawTag(ctx, cx - 96, cy - 56, '紧随导师求学', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 75, cy - 64, '门徒 · 追随者', '#7664bd', p3);
  },

  // 515. attune: two out-of-phase sound waves aligning into one smooth harmonic sine
  'attune'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const sync = easeInOut(seg(t, 0.22, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Reference blue wave
    ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = -145; x <= 145; x += 4) {
      const y = Math.sin(x * 0.045 + t * 5) * 34;
      if (x === -145) ctx.moveTo(cx + x, cy + y); else ctx.lineTo(cx + x, cy + y);
    }
    ctx.stroke();
    // Second wave tuning phase & frequency to match!
    ctx.strokeStyle = sync > 0.85 ? '#65ae84' : '#e9874c'; ctx.lineWidth = 4;
    ctx.beginPath();
    const phaseOff = lerp(2.2, 0, sync), freq = lerp(0.075, 0.045, sync);
    for (let x = -145; x <= 145; x += 4) {
      const y = Math.sin(x * freq + t * 5 + phaseOff) * 34;
      if (x === -145) ctx.moveTo(cx + x, cy + y); else ctx.lineTo(cx + x, cy + y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 102, cy - 64, 'at+tune(调音合拍)', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 94, cy - 60, '使协调 · 使和谐', '#468c73', p3);
  },

  // 516. apprehensive: nervous person looking up at looming dark storm cloud ahead
  'apprehensive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const loom = easeInOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    const shake = Math.sin(t * 28) * 2.5 * loom;
    // Looming storm cloud on upper right
    const clX = lerp(cx + 115, cx + 52, loom), clY = cy - 48;
    ctx.fillStyle = '#52566e';
    ctx.beginPath(); ctx.arc(clX - 20, clY, 22, 0, Math.PI * 2); ctx.arc(clX + 8, clY - 10, 26, 0, Math.PI * 2); ctx.arc(clX + 34, clY + 2, 20, 0, Math.PI * 2); ctx.fill();
    // Sweating apprehensive person on left
    drawPerson(ctx, cx - 64 + shake, cy + 16, 1.05, '#7664bd', { leftArm: -0.9, rightArm: -0.9 });
    // Sweat drop
    ctx.fillStyle = '#79bfd5'; ctx.beginPath(); ctx.arc(cx - 42, cy - 22 + (t * 25) % 12, 4, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 88, cy - 64, '提前担忧坏事', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 44, '忐忑害怕 · 知晓', '#7664bd', p3);
  },

  // 517. accommodate: puzzle block reshaping smoothly to fit guest slot warmly
  'accommodate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fit = easeInOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Left host frame expanding smoothly to make room
    const slotH = lerp(42, 74, fit);
    rrect(ctx, cx - 125, cy - slotH / 2 - 14, 118, slotH + 28, 12, '#eef2ff', '#7664bd', 3);
    rrect(ctx, cx - 68, cy - slotH / 2, 62, slotH, 8, '#fff', '#7664bd', 2);
    // Guest block sliding snugly into adapted slot
    const gx = lerp(cx + 85, cx - 64, fit);
    rrect(ctx, gx, cy - 32, 54, 64, 8, '#65ae84', '#065f46', 2.5);
    ctx.fillStyle = '#fff'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('新需求', gx + 27, cy + 4);
    drawTag(ctx, cx - 66, cy - 68, '腾出空间 · 适配', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 54, '提供 · 适应 · 和谐', '#468c73', p3);
  },

  // 518. annul: judge gavel striking contract turning it into giant VOID = 0
  'annul'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const strike = easeInOut(seg(t, 0.25, 0.56)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Contract paper
    rrect(ctx, cx - 75, cy - 58, 118, 122, 10, '#fff', '#52566e', 3);
    for (let i = 0; i < 4; i++) rrect(ctx, cx - 56, cy - 38 + i * 18, 80, 6, 3, '#ced5e2');
    // Big red 0 / VOID over contract after strike
    if (strike > 0.75) {
      drawCross(ctx, cx - 16, cy + 4, 34, '#ce5463', 5);
      drawTag(ctx, cx - 16, cy + 48, 'NULL = 0', '#ce5463', '#fff', 13);
    }
    // Gavel swinging on right
    ctx.save(); ctx.translate(cx + 84, cy + 16); ctx.rotate(lerp(-0.9, 0.3, strike));
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-56, -40); ctx.stroke();
    rrect(ctx, -74, -56, 36, 22, 5, '#ad6a33', '#451a03', 2); ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 56, '宣告无效 · 取消', '#ce5463', p3);
  },

  // 519. footloose: snapped ankle chain + winged shoe leaping joyfully across sky
  'footloose'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const leap = easeOut(seg(t, 0.22, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Broken chain on left ground
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(cx - 135, cy + 36, 24, 12, 6); ctx.roundRect(cx - 105, cy + 36, 24, 12, 6); ctx.stroke();
    drawCross(ctx, cx - 96, cy + 28, 10, '#eb6b6f', 3);
    // Winged sneaker flying freely in arc
    const sx = lerp(cx - 80, cx + 88, leap);
    const sy = cy + 20 - Math.sin(leap * Math.PI * 0.85) * 76;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(-0.2);
    rrect(ctx, -26, -10, 52, 22, 9, '#468c73', '#065f46', 2.5);
    // Wing on heel
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-18, -8); ctx.quadraticCurveTo(-44, -26 - Math.sin(t * 16) * 8, -32, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 84, cy + 48, '无拘无束 · 自由', '#468c73', p3);
  },

  // 520. mint: shiny unscratched gold coin popping out of coin press beside stack of bills
  'mint'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.22, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Stack of bills on left (巨额)
    for (let i = 0; i < 4; i++) {
      rrect(ctx, cx - 130, cy + 22 - i * 12, 82, 26, 5, '#86efac', '#4f8658', 2);
    }
    drawTag(ctx, cx - 89, cy - 42, '① 巨额财富', '#4f8658', '#fff', 11);
    // Gleaming brand-new coin on right (无损坏)
    ctx.save(); ctx.translate(cx + 68, cy + 4); ctx.scale(pop, pop);
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#714731'; ctx.font = '800 15px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('MINT', 0, 5);
    ctx.restore();
    drawSparkle(ctx, cx + 106, cy - 30, 12, '#edaa44', t * 4);
    drawTag(ctx, cx + 68, cy + 62, '② 崭新无损', '#ce8837', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 68, cy - 64, '巨额 · 无损坏', '#ce8837', p3);
  },

  // 521. rudimentary: simple stick-figure blueprint next to unfinished log sketch
  'rudimentary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeOut(seg(t, 0.18, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Blueprint grid sheet
    rrect(ctx, cx - 125, cy - 58, 250, 118, 12, '#eef2ff', '#7664bd', 3);
    // Basic Level 1 primitive shapes (triangle, circle, square)
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 3.5;
    if (p2 > 0.1) { ctx.beginPath(); ctx.arc(cx - 72, cy, 22, 0, Math.PI * 2); ctx.stroke(); }
    if (p2 > 0.4) { ctx.strokeRect(cx - 22, cy - 22, 44, 44); }
    if (p2 > 0.7) { ctx.beginPath(); ctx.moveTo(cx + 72, cy - 24); ctx.lineTo(cx + 48, cy + 22); ctx.lineTo(cx + 96, cy + 22); ctx.closePath(); ctx.stroke(); }
    drawTag(ctx, cx, cy - 72, 'LV.1 最基础雏形', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 48, '初始的 · 基础的', '#7664bd', p3);
  },

  // 522. fervor: boiling red cauldron bubbling furiously over glowing flames
  'fervor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const boil = seg(t, 0.14, 0.85), p3 = easeBack(seg(t, 0.72, 0.92));
    // Flames underneath
    for (let dx of [-32, 0, 32]) {
      ctx.fillStyle = '#e9874c';
      ctx.beginPath(); ctx.moveTo(cx + dx - 12, cy + 46); ctx.quadraticCurveTo(cx + dx, cy + 16 - Math.sin(t * 18 + dx) * 8, cx + dx + 12, cy + 46); ctx.fill();
    }
    // Boiling pot
    rrect(ctx, cx - 64, cy - 18, 128, 56, 16, '#ce5463', '#7f1d1d', 3);
    // Rising hot bubbles
    for (let i = 0; i < 6; i++) {
      const bx = cx - 44 + i * 18;
      const by = cy - 20 - ((t * 90 + i * 19) % 58);
      ctx.fillStyle = 'rgba(251,146,60,0.85)';
      ctx.beginPath(); ctx.arc(bx, by, 6 + (i % 2) * 3, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 108, cy - 42, 'ferv(沸腾滚烫)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 54, '热情 · 狂热', '#ce5463', p3);
  },

  // 523. misanthropic: lone hermit inside red X bubble pushing crowd of people away
  'misanthropic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const push = easeOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Hermit in center with red barrier ring
    ctx.fillStyle = 'rgba(239,68,68,0.12)'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx, cy + 10, 0.85, '#31354c');
    // People repelled outward on both sides
    const d = lerp(74, 128, push);
    drawPerson(ctx, cx - d, cy + 14, 0.8, '#6d748b');
    drawPerson(ctx, cx + d, cy + 14, 0.8, '#6d748b');
    drawArrow(ctx, cx - 50, cy, cx - d + 24, cy, '#ce5463', 3, 8);
    drawArrow(ctx, cx + 50, cy, cx + d - 24, cy, '#ce5463', 3, 8);
    drawTag(ctx, cx, cy - 68, 'mis(厌恶)+anthrop(人类)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 58, '反人类 · 厌世', '#ce5463', p3);
  },

  // 524. coerce: shrinking iron cage walls cornering a figure to comply
  'coerce'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const press = easeInOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    const gap = lerp(115, 42, press);
    drawPerson(ctx, cx, cy + 12, 0.95, '#41455d', { leftArm: -0.9, rightArm: -0.9 });
    // Closing red pressure walls
    rrect(ctx, cx - gap - 22, cy - 52, 22, 106, 5, '#ce5463');
    rrect(ctx, cx + gap, cy - 52, 22, 106, 5, '#ce5463');
    drawArrow(ctx, cx - 155, cy, cx - gap - 26, cy, '#ce5463', 4, 10);
    drawArrow(ctx, cx + 155, cy, cx + gap + 26, cy, '#ce5463', 4, 10);
    drawTag(ctx, cx, cy - 68, 'co+erce(围堵逼迫)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 60, '武力强制 · 胁迫', '#ce5463', p3);
  },

  // 525. palpable: outstretched hand tapping solid glowing aura rings you can feel
  'palpable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const touch = easeInOut(seg(t, 0.2, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Solid glowing orb on right
    ctx.fillStyle = '#dcfce7'; ctx.strokeStyle = '#468c73'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx + 56, cy, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Ripple on contact
    if (touch > 0.7) {
      const r = 42 + seg(touch, 0.7, 1) * 32;
      ctx.strokeStyle = 'rgba(5,150,105,0.6)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx + 56, cy, r, 0, Math.PI * 2); ctx.stroke();
    }
    // Approaching pointing hand/bar from left
    const hx = lerp(cx - 125, cx - 18, touch);
    rrect(ctx, hx - 32, cy - 12, 56, 24, 12, '#f3c65d', '#ad6a33', 2.5);
    drawTag(ctx, cx - 88, cy - 54, 'palp(伸手触摸)', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 62, '可触知的 · 明显的', '#468c73', p3);
  },

  // 526. adumbrate: hidden object casting faint silhouette shadow on wall ahead
  'adumbrate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const cast = easeOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Light source left
    drawLightbulb(ctx, cx - 125, cy - 18, 0.95, 1);
    // Faint translucent shadow silhouette on right screen
    rrect(ctx, cx + 22, cy - 62, 118, 116, 10, '#f8fafc', '#ced5e2', 2.5);
    ctx.save(); ctx.globalAlpha = 0.28 * cast; ctx.fillStyle = '#41455d';
    ctx.beginPath(); ctx.arc(cx + 80, cy - 18, 20, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx + 62, cy + 4, 36, 36, 8, '#41455d');
    ctx.restore();
    // Light rays
    ctx.strokeStyle = 'rgba(250,204,21,0.45)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(cx - 102, cy - 18); ctx.lineTo(cx + 55, cy - 42);
    ctx.moveTo(cx - 102, cy - 18); ctx.lineTo(cx + 55, cy + 36); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 64, cy + 48, 'umbr(阴影轮廓)', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 80, cy - 72, '预示 · 隐约揭露', '#7664bd', p3);
  },

  // 527. enthusiasm: ecstatic figure jumping with arms raised amid golden burst
  'enthusiasm'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.58;
    const jump = Math.abs(Math.sin(t * 7)) * 24 * seg(t, 0.15, 0.85), p3 = easeBack(seg(t, 0.72, 0.92));
    // Radiant golden aura
    const g = ctx.createRadialGradient(cx, cy - 16 - jump, 6, cx, cy - 16 - jump, 76);
    g.addColorStop(0, 'rgba(251,191,36,0.55)'); g.addColorStop(1, 'rgba(251,191,36,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 16 - jump, 76, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy - jump, 1.15, '#ce8837', { leftArm: -1.2, rightArm: -1.2 });
    [[-85,-56],[85,-52],[-100,6],[100,8]].forEach(([dx,dy], i) => drawSparkle(ctx, cx + dx, cy + dy, 10, i % 2 ? '#edaa44' : '#d8759c', t * 5 + i));
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 82, '满怀热情 · 兴趣', '#ce8837', p3);
  },

  // 528. perfidy: handshake on front while dagger/broken trust splits heart behind
  'perfidy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const split = easeInOut(seg(t, 0.25, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Trust badge splitting right down the middle
    const gap = split * 28;
    rrect(ctx, cx - 72 - gap, cy - 34, 68, 68, 12, '#ffe4df', '#ce5463', 3);
    rrect(ctx, cx + 4 + gap, cy - 34, 68, 68, 12, '#ffe4df', '#ce5463', 3);
    ctx.fillStyle = '#873448'; ctx.font = '800 14px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FID', cx - 38 - gap, cy + 5); ctx.fillText('ELITY', cx + 38 + gap, cy + 5);
    // Jagged fracture lightning between halves
    if (split > 0.1) {
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx - 8, cy - 10); ctx.lineTo(cx + 8, cy + 10); ctx.lineTo(cx, cy + 42); ctx.stroke();
    }
    drawTag(ctx, cx, cy + 56, 'per(毁掉)+fid(忠诚)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 66, '背信弃义 · 不忠', '#ce5463', p3);
  },

  // 529. sermon: preacher at wooden pulpit delivering long moral speech lines
  'sermon'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const talk = seg(t, 0.16, 0.78), p3 = easeBack(seg(t, 0.72, 0.92));
    // Pulpit & speaker on left
    drawPerson(ctx, cx - 88, cy - 18, 0.95, '#41455d', { rightArm: -0.7 });
    rrect(ctx, cx - 114, cy - 4, 52, 52, 6, '#895533', '#451a03', 2.5);
    // Long speech bubble expanding with text lines on right
    const bw = lerp(55, 168, easeOut(talk));
    rrect(ctx, cx - 34, cy - 58, bw, 92, 14, '#fff', '#7664bd', 3);
    const lines = Math.min(4, Math.floor(talk * 5));
    for (let i = 0; i < lines; i++) rrect(ctx, cx - 18, cy - 38 + i * 18, Math.max(20, bw - 36 - (i % 2) * 20), 6, 3, '#818cf8');
    if (p3 > 0.05) drawStamp(ctx, cx + 68, cy - 72, '布道 · 长篇说教', '#7664bd', p3);
  },

  // 530. lugubrious: over-the-top melodramatic face pouring twin waterfalls of tears
  'lugubrious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const cry = easeOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Big mournful face
    ctx.fillStyle = '#e0e7ff'; ctx.strokeStyle = '#312e81'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Twin dramatic waterfall tear streams
    ctx.fillStyle = '#79bfd5';
    const th = cry * 72;
    rrect(ctx, cx - 24, cy - 8, 12, th, 6, '#79bfd5');
    rrect(ctx, cx + 12, cy - 8, 12, th, 6, '#79bfd5');
    // Puddle at bottom
    if (cry > 0.5) {
      ctx.beginPath(); ctx.ellipse(cx, cy + 66, 72 * cry, 12, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Exaggerated frown
    ctx.strokeStyle = '#312e81'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy + 26, 16, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 54, '故作夸张的悲哀', '#7664bd', p3);
  },

  // 531. quixotic: knight charging with lance toward a spinning windmill
  'quixotic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const charge = easeInOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Giant windmill on right
    const wx = cx + 86, wy = cy - 28;
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(wx - 22, cy + 44); ctx.lineTo(wx - 12, wy); ctx.lineTo(wx + 12, wy); ctx.lineTo(wx + 22, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(wx, wy); ctx.rotate(t * 3.5);
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 5;
    for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -44); ctx.stroke(); }
    ctx.restore();
    // Little knight charging with long lance from left
    const kx = lerp(cx - 120, cx - 18, charge);
    drawPerson(ctx, kx, cy + 12, 0.9, '#ce8837', { rightArm: 0 });
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(kx + 8, cy + 2); ctx.lineTo(kx + 68, cy - 12); ctx.stroke();
    drawTag(ctx, cx - 88, cy - 60, '大战风车堂吉诃德', '#ce8837', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 76, cy + 54, '不切实际 · 空想', '#ce8837', p3);
  },

  // 532. mollify: spiky jagged red anger ball smoothing into soft pastel cloud
  'mollify'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const calm = easeInOut(seg(t, 0.22, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    const r = Math.round(lerp(239, 52, calm)), g = Math.round(lerp(68, 211, calm)), b = Math.round(lerp(68, 153, calm));
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.beginPath();
    const spikes = 16;
    for (let i = 0; i <= spikes * 2; i++) {
      const a = (i / (spikes * 2)) * Math.PI * 2;
      const amp = lerp(18, 0, calm);
      const rad = 46 + (i % 2 === 0 ? amp : -amp * 0.5);
      const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    drawTag(ctx, cx - 108, cy - 52, '尖刺怒火 → 揉软', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 52, '平息 · 抚慰缓和', '#468c73', p3);
  },

  // 533. pigment: artist palette squeezing colorful drops onto blank canvas
  'pigment'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const paint = easeOut(seg(t, 0.18, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Wooden palette on left
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx - 72, cy + 4, 56, 44, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const cols = ['#eb6b6f', '#3b82f6', '#65ae84', '#a855f7'];
    cols.forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx - 96 + i * 18, cy - 12 + (i % 2) * 24, 9, 0, Math.PI * 2); ctx.fill();
    });
    // Canvas on right receiving vivid color strokes
    rrect(ctx, cx + 18, cy - 48, 118, 98, 10, '#fff', '#52566e', 3);
    cols.forEach((c, i) => {
      const sw = clamp01((paint - i * 0.15) * 2.5) * 90;
      if (sw > 2) rrect(ctx, cx + 32, cy - 32 + i * 20, sw, 12, 6, c);
    });
    if (p3 > 0.05) drawStamp(ctx, cx + 76, cy - 68, '颜料 · 上色', '#906bc1', p3);
  },

  // 534. foreground: blurred distant trees receding while subject zooms crisp into front
  'foreground'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const zoom = easeOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Faded background mountains & frame
    ctx.save(); ctx.globalAlpha = lerp(0.8, 0.25, zoom);
    ctx.fillStyle = '#98a1b9';
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 44); ctx.lineTo(cx - 70, cy - 34); ctx.lineTo(cx, cy + 44); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 20, cy + 44); ctx.lineTo(cx + 68, cy - 44); ctx.lineTo(cx + 145, cy + 44); ctx.fill();
    ctx.restore();
    // Focal star / card zooming to sharp foreground
    const s = lerp(0.55, 1.25, zoom);
    ctx.save(); ctx.translate(cx, cy + 4); ctx.scale(s, s);
    rrect(ctx, -38, -28, 76, 56, 12, '#eef2ff', '#7664bd', 3.5);
    drawSparkle(ctx, 0, 0, 16, '#7664bd', t * 2);
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 60, '推至前景 · 强调', '#7664bd', p3);
  },

  // 535. vulnerable: unshielded red target with cracked armor open to incoming arrows
  'vulnerable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const hit = easeInOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Broken shield pieces falling away
    ctx.save(); ctx.globalAlpha = lerp(1, 0.25, hit);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx - 10, cy, 52, Math.PI * 0.7, Math.PI * 1.3); ctx.stroke();
    ctx.restore();
    // Exposed heart/target
    ctx.fillStyle = '#ffe4df'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx + 36, cy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.arc(cx + 36, cy, 12, 0, Math.PI * 2); ctx.fill();
    // Incoming arrow piercing directly
    drawArrow(ctx, lerp(cx - 145, cx - 55, hit), cy, lerp(cx - 85, cx + 18, hit), cy, '#ce5463', 4.5, 12);
    drawTag(ctx, cx - 88, cy - 54, '无盾暴露软肋', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 62, '脆弱 · 易受攻击', '#ce5463', p3);
  },

  // 536. denouement: tangled knot of mystery threads untying into straight clean line
  'denouement'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const untie = easeInOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Tangled loops shrinking into straight smooth ribbon
    ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let x = -135; x <= 135; x += 4) {
      const k = Math.exp(-x * x / 2800) * (1 - untie);
      const y = Math.sin(x * 0.16) * 44 * k + Math.cos(x * 0.09) * 26 * k;
      if (x === -135) ctx.moveTo(cx + x, cy + y); else ctx.lineTo(cx + x, cy + y);
    }
    ctx.stroke();
    if (untie > 0.65) drawTag(ctx, cx, cy + 44, '悬念死结解开 · 真相大白', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 64, '小说结局 · 尾声', '#906bc1', p3);
  },

  // 537. edible: crisp green apple with fork/knife & green checkmark vs X'd rock
  'edible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.2, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Fresh apple on left
    ctx.save(); ctx.translate(cx - 58, cy + 6); ctx.scale(pop, pop);
    ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4f8658'; ctx.beginPath(); ctx.ellipse(10, -38, 12, 6, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    drawTag(ctx, cx - 58, cy + 56, '可食用 ✓', '#468c73', '#fff', 12);
    // Inedible stone on right with X
    ctx.fillStyle = '#98a1b9'; ctx.beginPath(); ctx.ellipse(cx + 82, cy + 12, 30, 22, 0.2, 0, Math.PI * 2); ctx.fill();
    drawCross(ctx, cx + 82, cy + 12, 18, '#eb6b6f', 4);
    if (p3 > 0.05) drawStamp(ctx, cx + 72, cy - 58, '可食用的', '#468c73', p3);
  },

  // 538. encompass: compass drawing a sweeping circle enclosing scattered icons
  'encompass'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const sweep = easeInOut(seg(t, 0.18, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Scattered elements inside
    [[-34,-18,'#eb6b6f'],[28,-22,'#3b82f6'],[-24,24,'#edaa44'],[32,20,'#65ae84'],[0,0,'#906bc1']].forEach(([dx,dy,c]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 9, 0, Math.PI * 2); ctx.fill();
    });
    // Sweeping compass ring
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, 66, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sweep); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 60, 'en+compass(画圈)', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 56, '包含 · 包围', '#7664bd', p3);
  },

  // 539. transient: shooting star / traveler zipping briefly across city & fading
  'transient'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const zip = seg(t, 0.16, 0.78), p3 = easeBack(seg(t, 0.72, 0.92));
    const sx = lerp(cx - 150, cx + 150, zip);
    const sy = cy + 16 - Math.sin(zip * Math.PI) * 54;
    const alpha = Math.sin(zip * Math.PI);
    // Glowing comet tail
    ctx.save(); ctx.globalAlpha = Math.max(0.15, alpha);
    const g = ctx.createLinearGradient(sx - 75, sy + 18, sx, sy);
    g.addColorStop(0, 'rgba(56,189,248,0)'); g.addColorStop(1, '#468cae');
    ctx.strokeStyle = g; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx - 75, sy + 18); ctx.lineTo(sx, sy); ctx.stroke();
    drawSparkle(ctx, sx, sy, 14, '#edaa44', t * 6);
    ctx.restore();
    drawTag(ctx, cx, cy + 52, 'trans(穿过)+i(走) → 转瞬即逝', '#468cae', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '短暂的 · 瞬时的', '#468cae', p3);
  },

  // 540. threadbare: cloth patch wearing thin until bare crisscross threads show
  'threadbare'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const wear = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Cloth square fading to reveal bare grid threads
    rrect(ctx, cx - 72, cy - 52, 144, 104, 10, `rgba(99,102,241,${lerp(0.85, 0.12, wear)})`, '#52566e', 3);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    for (let x = cx - 56; x <= cx + 56; x += 14) { ctx.beginPath(); ctx.moveTo(x, cy - 46); ctx.lineTo(x, cy + 46); ctx.stroke(); }
    for (let y = cy - 38; y <= cy + 38; y += 14) { ctx.beginPath(); ctx.moveTo(cx - 66, y); ctx.lineTo(cx + 66, y); ctx.stroke(); }
    drawTag(ctx, cx - 96, cy - 66, 'thread(线)+bare(露出)', '#6d748b', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 56, '破烂 · 贫穷 · 陈腐', '#ce8837', p3);
  },

  // 541. wicked: purple witch hat with sneaky grin & dark purple lightning
  'wicked'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const pop = easeBack(seg(t, 0.18, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    ctx.save(); ctx.translate(cx, cy); ctx.scale(pop, pop);
    // Witch hat brim + tall pointed cone
    ctx.fillStyle = '#654278'; ctx.strokeStyle = '#3b0764'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 12, 72, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-40, 8); ctx.lineTo(8, -72); ctx.lineTo(38, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glowing mischievous yellow eyes underneath
    ctx.fillStyle = '#f3cc64';
    ctx.beginPath(); ctx.ellipse(-18, 34, 9, 5, 0.25, 0, Math.PI * 2); ctx.ellipse(18, 34, 9, 5, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 54, '邪恶的 · 缺德的', '#855fa0', p3);
  },

  // 542. camouflage: chameleon body shifting color & stripes to vanish into leafy branch
  'camouflage'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const blend = easeInOut(seg(t, 0.22, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Jungle foliage backdrop
    rrect(ctx, cx - 140, cy - 56, 280, 114, 14, '#bbf7d0', '#5a9e68', 3);
    [[-90,-18],[-30,22],[40,-24],[95,18]].forEach(([dx,dy]) => {
      ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.ellipse(cx + dx, cy + dy, 34, 18, 0.4, 0, Math.PI * 2); ctx.fill();
    });
    // Chameleon blending from bright orange to exact leaf green!
    const r = Math.round(lerp(249, 74, blend)), g = Math.round(lerp(115, 222, blend)), b = Math.round(lerp(22, 128, blend));
    ctx.fillStyle = `rgb(${r},${g},${b})`; ctx.strokeStyle = `rgba(22,163,74,${lerp(1, 0.3, blend)})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy + 4, 48, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#25283e'; ctx.beginPath(); ctx.arc(cx + 32, cy - 2, 4, 0, Math.PI * 2); ctx.fill();
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '伪装 · 迷彩隐身', '#468c73', p3);
  },

  // 543. psychology: glowing Greek Psi (Ψ) symbol over mind silhouette with thought waves
  'psychology'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pulse = easeOut(seg(t, 0.18, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    ctx.fillStyle = '#eef2ff'; ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy, 56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Psi symbol Ψ
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy - 32); ctx.lineTo(cx, cy + 34); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 8, 26, 0, Math.PI); ctx.stroke();
    // Mind signal rings
    ctx.strokeStyle = `rgba(124,58,237,${0.55 * pulse})`; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy, 56 + ((t * 48) % 34), 0, Math.PI * 2); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 100, cy - 56, '心理学 · 心理战术', '#7664bd', p3);
  },

  // 544. lapse: foot slipping on banana peel / calendar card sliding past expiry line
  'lapse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const slip = easeInOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Red deadline vertical line
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(cx + 12, cy - 64); ctx.lineTo(cx + 12, cy + 62); ctx.stroke(); ctx.setLineDash([]);
    // Card sliding past deadline & tilting
    const cxCard = lerp(cx - 88, cx + 68, slip);
    ctx.save(); ctx.translate(cxCard, cy); ctx.rotate(slip * 0.28);
    rrect(ctx, -44, -30, 88, 60, 10, slip > 0.55 ? '#ffe4df' : '#e0ecf7', slip > 0.55 ? '#ce5463' : '#517baa', 3);
    ctx.fillStyle = slip > 0.55 ? '#ce5463' : '#3b5684'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(slip > 0.55 ? 'EXPIRED' : 'ACTIVE', 0, 5);
    ctx.restore();
    drawTag(ctx, cx - 95, cy - 58, 'laps(滑落/滑过)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 58, '小过失 · 失效终止', '#ce5463', p3);
  },

  // 545. cynic: skeptical character rolling eyes through dark glasses at bright heart
  'cynic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const scoff = easeInOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Bright goodwill heart on left
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath(); ctx.moveTo(cx - 86, cy + 16); ctx.bezierCurveTo(cx - 122, -6 + cy, cx - 114, cy - 38, cx - 86, cy - 16); ctx.bezierCurveTo(cx - 58, cy - 38, cx - 50, cy - 6, cx - 86, cy + 16); ctx.fill();
    // Cynical face on right with dark sunglasses & smirk
    const fx = cx + 56;
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(fx, cy, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rrect(ctx, fx - 30, cy - 16, 26, 14, 4, '#25283e');
    rrect(ctx, fx + 4, cy - 16, 26, 14, 4, '#25283e');
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(fx - 14, cy + 18); ctx.quadraticCurveTo(fx + 4, cy + 10, fx + 18, cy + 16); ctx.stroke();
    if (scoff > 0.4) drawTag(ctx, fx, cy - 60, '“哼，都是自私！”', '#52566e', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 62, '愤世嫉俗者', '#52566e', p3);
  },

  // 546. profundity: submarine diving straight down into glowing deep-ocean trench
  'profundity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const dive = easeInOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Deep ocean gradient column
    const g = ctx.createLinearGradient(0, cy - 68, 0, cy + 68);
    g.addColorStop(0, '#bae6fd'); g.addColorStop(0.5, '#377997'); g.addColorStop(1, '#25283e');
    rrect(ctx, cx - 125, cy - 66, 250, 132, 14, g);
    // Diving glowing probe descending to 10,000m
    const py = lerp(cy - 48, cy + 44, dive);
    ctx.fillStyle = '#f3cc64'; ctx.beginPath(); ctx.ellipse(cx, py, 22, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(`-${Math.round(dive * 10000)}m`, cx + 34, py + 5);
    if (p3 > 0.05) drawStamp(ctx, cx - 82, cy - 58, '深奥 · 思想深邃', '#468cae', p3);
  },

  // 547. repertoire: expanding theater playbill / skill catalog cards fanning out
  'repertoire'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const fan = easeBack(seg(t, 0.18, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    const cards = [
      { ang: -0.35, col: '#fca5a5', lbl: '剧目 A' },
      { ang: -0.12, col: '#93c5fd', lbl: '技能 B' },
      { ang: 0.12, col: '#86efac', lbl: '设备 C' },
      { ang: 0.35, col: '#fcd34d', lbl: '方案 D' }
    ];
    cards.forEach(c => {
      ctx.save(); ctx.translate(cx, cy + 48); ctx.rotate(c.ang * fan);
      rrect(ctx, -28, -96, 56, 84, 8, c.col, '#41455d', 2.5);
      ctx.fillStyle = '#25283e'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(c.lbl, 0, -56);
      ctx.restore();
    });
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '全部剧目 · 详单', '#7664bd', p3);
  },

  // 548. vindicate: courtroom evidence spotlight clearing dark cloud into NOT GUILTY
  'vindicate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const clear = easeInOut(seg(t, 0.24, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Accused figure moving from dark shadow into golden light
    ctx.fillStyle = `rgba(15,23,42,${lerp(0.65, 0.05, clear)})`;
    ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy + 12, 1.05, clear > 0.5 ? '#468c73' : '#52566e');
    if (clear > 0.45) drawSparkle(ctx, cx - 54, cy - 36, 14, '#edaa44', t * 4);
    drawTag(ctx, cx - 102, cy + 52, '铁证申辩洗冤', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 58, '平反 · 证明无罪', '#468c73', p3);
  },

  // 549. figurative: literal clock morphing into winged flying time metaphor
  'figurative'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const morph = easeInOut(seg(t, 0.22, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Clock on left
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 88, cy, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 88, cy); ctx.lineTo(cx - 88, cy - 18); ctx.moveTo(cx - 88, cy); ctx.lineTo(cx - 72, cy + 4); ctx.stroke();
    drawTag(ctx, cx - 88, cy + 50, '字面: 时钟', '#6d748b', '#fff', 11);
    drawArrow(ctx, cx - 44, cy, cx + 12, cy, '#906bc1', 3.5, 10);
    // Winged flying clock on right ("Time flies!")
    const fy = cy - Math.sin(t * 8) * 10 * morph;
    ctx.fillStyle = '#f3e8ff'; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + 76, fy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Wings
    ctx.fillStyle = '#bea0db';
    ctx.beginPath(); ctx.ellipse(cx + 40, fy - 8, 18 * morph, 8, -0.4, 0, Math.PI * 2); ctx.ellipse(cx + 112, fy - 8, 18 * morph, 8, 0.4, 0, Math.PI * 2); ctx.fill();
    if (p3 > 0.05) drawStamp(ctx, cx + 76, cy - 60, '比喻的 · 象征性', '#906bc1', p3);
  },

  // 550. sequester: glass dome descending to isolate jury group from noisy crowd
  'sequester'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const drop = easeInOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Group inside center
    drawPerson(ctx, cx - 18, cy + 12, 0.78, '#7664bd');
    drawPerson(ctx, cx + 18, cy + 12, 0.78, '#7664bd');
    // Glass isolation dome lowering over them
    const dy = lerp(cy - 92, cy + 40, drop);
    ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, dy, 62, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Outside noise bounced away
    drawPerson(ctx, cx - 122, cy + 14, 0.78, '#98a1b9');
    drawPerson(ctx, cx + 122, cy + 14, 0.78, '#98a1b9');
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 76, '隔离 · 隐退隔绝', '#468cae', p3);
  }
});
