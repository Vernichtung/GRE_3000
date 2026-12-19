// --- Bespoke Scenes 51-100 ---
// Bespoke Canvas 2D scenes for words 51–100
Object.assign(SCENES, {
  // 51. institute: blueprint transforming into classical marble institution building
  'institute'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Blueprint grid fading in then morphing into building foundation
    ctx.save(); ctx.globalAlpha = p1 * (1 - p2 * 0.65);
    rrect(ctx, cx - 145, cy - 55, 110, 96, 8, '#eff6ff', '#3b82f6', 2);
    ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 145 + i * 27, cy - 55); ctx.lineTo(cx - 145 + i * 27, cy + 41); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 145, cy - 55 + i * 24); ctx.lineTo(cx - 35, cy - 55 + i * 24); ctx.stroke();
    }
    drawTag(ctx, cx - 90, cy - 70, '蓝图构想', '#3b82f6', '#fff', 12);
    ctx.restore();
    if (p2 > 0.05) drawArrow(ctx, cx - 28, cy - 6, lerp(cx - 28, cx + 6, p2), cy - 6, '#7664bd', 3, 9);
    // Classical marble institute rising on right
    const bx = cx + 82, baseY = cy + 48, rise = easeOut(seg(t, 0.30, 0.68));
    rrect(ctx, bx - 64, baseY - 10, 128, 12, 3, '#ced5e2', '#52566e', 2);
    for (let i = 0; i < 4; i++) {
      const px = bx - 46 + i * 30.6, ch = 56 * rise;
      rrect(ctx, px - 6, baseY - 10 - ch, 12, ch, 2, '#f8fafc', '#7664bd', 2);
    }
    if (rise > 0.5) {
      const roofP = easeBack(seg(t, 0.50, 0.72));
      ctx.save(); ctx.translate(bx, baseY - 68); ctx.scale(roofP, roofP);
      ctx.fillStyle = '#e0e7ff'; ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-66, 0); ctx.lineTo(0, -34); ctx.lineTo(66, 0); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -12, 7, 0, Math.PI * 2); ctx.fillStyle = '#7664bd'; ctx.fill();
      ctx.restore();
    }
    drawTag(ctx, bx, cy + 62, '机构成立', '#7664bd', '#fff', 12);
    drawStamp(ctx, cx - 85, cy + 28, '立制建院', '#7664bd', p3, -0.12);
  },

  // 52. blast: pressurized boulder detonating into shockwaves, flying shards & gust lines
  'blast'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    const shake = p1 > 0.5 && p2 < 0.15 ? Math.sin(t * 140) * 4 : 0;
    // Pre-blast pressurized core
    if (p2 < 0.35) {
      ctx.save(); ctx.translate(cx + shake, cy);
      ctx.fillStyle = '#52566e'; ctx.strokeStyle = '#31354c'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 26 * p1 * (1 - p2 * 1.4), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#e9874c'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(14, -44, 24, -36); ctx.stroke();
      drawSparkle(ctx, 24, -36, 9, '#f3cc64', t * 14);
      ctx.restore();
    }
    // Shockwave rings + jagged star explosion + flying rock shards
    if (p2 > 0.02) {
      for (let r = 0; r < 2; r++) {
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - p2 - r * 0.15);
        ctx.strokeStyle = r === 0 ? '#ce5463' : '#e9874c'; ctx.lineWidth = 4 - r * 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, 18 + p2 * (125 - r * 30), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      ctx.save(); ctx.translate(cx, cy);
      const rad = 16 + Math.sin(Math.min(1, p2 * 1.3) * Math.PI * 0.5) * 48;
      ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8, d = i % 2 === 0 ? rad : rad * 0.52;
        if (i === 0) ctx.moveTo(Math.cos(a) * d, Math.sin(a) * d); else ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      for (let i = 0; i < 8; i++) {
        const a = i * 0.785 + 0.3, dist = 25 + p2 * 115;
        const sx = cx + Math.cos(a) * dist, sy = cy + Math.sin(a) * dist * 0.62;
        rrect(ctx, sx - 6, sy - 5, 12, 10, 2, '#6d748b', '#31354c', 1.5);
      }
    }
    drawTag(ctx, cx, cy - 74, '爆破 / 强风 / 痛批', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 44, '气浪爆破', '#ce5463', p3, -0.14);
  },

  // 53. racy: ruby wine glass tipping into energetic racing ribbons & lively pops
  'racy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Tilting wine goblet on left
    ctx.save(); ctx.translate(cx - 102, cy + 10); ctx.rotate(lerp(0, 0.48, p2));
    ctx.fillStyle = '#fffbeb'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-22, -38); ctx.lineTo(22, -38); ctx.quadraticCurveTo(20, -2, 0, 2); ctx.quadraticCurveTo(-20, -2, -22, -38); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c24f72';
    ctx.beginPath(); ctx.moveTo(-17, -22); ctx.lineTo(17, -22); ctx.quadraticCurveTo(15, -4, 0, -1); ctx.quadraticCurveTo(-15, -4, -17, -22); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, 32); ctx.moveTo(-14, 32); ctx.lineTo(14, 32); ctx.stroke();
    ctx.restore();
    // Energetic lively ribbon waves bursting rightwards
    const colors = ['#ce8837', '#c24f72', '#edaa44'];
    for (let k = 0; k < 3; k++) {
      ctx.save(); ctx.strokeStyle = colors[k]; ctx.lineWidth = 4 - k * 0.8; ctx.lineCap = 'round';
      ctx.beginPath();
      const endX = lerp(cx - 65, cx + 148, clamp01(p2 * 1.15 - k * 0.1));
      for (let x = cx - 65; x <= endX; x += 6) {
        const y = cy - 16 + k * 18 + Math.sin((x - cx) * 0.065 - t * 10 + k) * (14 * p2 + 3);
        if (x === cx - 65) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke(); ctx.restore();
    }
    // Bouncing vigor sparkles
    for (let i = 0; i < 4; i++) {
      const sp = clamp01((p2 - i * 0.12) * 2);
      if (sp > 0.05) drawSparkle(ctx, cx - 20 + i * 48, cy - 42 + (i % 2) * 66, 9 * sp, '#edaa44', t * 6 + i);
    }
    drawTag(ctx, cx - 95, cy - 68, '醇厚带劲', '#ce8837', '#fff', 12);
    drawStamp(ctx, cx + 82, cy + 42, '鲜活带劲', '#ce8837', p3, -0.12);
  },

  // 54. coquette: winking lady peeking behind lace fan while dodging floating hearts
  'coquette'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Suitor on left tossing hearts
    drawPerson(ctx, cx - 115, cy + 20, 0.95, '#52566e', { rightArm: lerp(0.3, -0.6, p2) });
    for (let i = 0; i < 3; i++) {
      const hp = clamp01((p2 - i * 0.15) * 1.6);
      const hx = lerp(cx - 88, cx + 18, hp), hy = cy - 16 - Math.sin(hp * Math.PI) * 34 + i * 14;
      if (hp > 0.05) {
        ctx.save(); ctx.translate(hx, hy); ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.moveTo(0, 5); ctx.bezierCurveTo(-9, -4, -9, -11, 0, -5); ctx.bezierCurveTo(9, -11, 9, -4, 0, 5); ctx.fill(); ctx.restore();
      }
    }
    // Lady portrait leaning coyly on right
    const lx = cx + 78 + Math.sin(p2 * Math.PI) * 12, ly = cy - 12;
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#9d174d'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(lx, ly - 18, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Eyes (right eye winks in stage 2)
    ctx.fillStyle = '#31354c'; ctx.beginPath(); ctx.arc(lx - 8, ly - 22, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    if (p2 > 0.3 && p2 < 0.85) { ctx.arc(lx + 8, ly - 21, 5, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    else { ctx.arc(lx + 8, ly - 22, 2.8, 0, Math.PI * 2); ctx.fill(); }
    // Opening lace fan waving playfully
    ctx.save(); ctx.translate(lx - 10, ly + 18); ctx.rotate(lerp(-0.45, -0.1, p2) + Math.sin(t * 10) * 0.08);
    const spread = lerp(0.4, 1.35, p2);
    ctx.fillStyle = '#fbcfe8'; ctx.strokeStyle = '#bc578a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 44, -Math.PI / 2 - spread / 2, -Math.PI / 2 + spread / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let r = -2; r <= 2; r++) {
      const a = -Math.PI / 2 + (r * spread) / 5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke();
    }
    ctx.restore();
    drawStamp(ctx, cx - 10, cy + 46, '卖弄风情', '#bc578a', p3, -0.12);
  },

  // 55. forebear: illuminated family tree tracing upward to glowing ancestor portrait
  'forebear'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Lineage branches lighting up from bottom to top
    const nodes = [{ x: cx - 72, y: cy + 44 }, { x: cx + 72, y: cy + 44 }, { x: cx - 44, y: cy - 2 }, { x: cx + 44, y: cy - 2 }];
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 72, cy + 44); ctx.lineTo(cx - 44, cy - 2); ctx.lineTo(cx, cy - 50);
    ctx.moveTo(cx + 72, cy + 44); ctx.lineTo(cx + 44, cy - 2); ctx.lineTo(cx, cy - 50);
    ctx.stroke();
    // Golden energy climbing upward toward ancestor
    ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx - 72, cy + 44); ctx.lineTo(lerp(cx - 72, cx, p2), lerp(cy + 44, cy - 50, p2));
    ctx.moveTo(cx + 72, cy + 44); ctx.lineTo(lerp(cx + 72, cx, p2), lerp(cy + 44, cy - 50, p2));
    ctx.stroke();
    // Descendant nodes
    nodes.forEach((n, i) => {
      ctx.fillStyle = i < 2 ? '#e6e8f0' : '#ede9fe'; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(n.x, n.y, 13 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Glowing top ancestor medallion
    const glow = clamp01(p2 * 1.2);
    if (glow > 0.1) {
      const g = ctx.createRadialGradient(cx, cy - 50, 8, cx, cy - 50, 42 * glow);
      g.addColorStop(0, 'rgba(250, 204, 21, 0.55)'); g.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 50, 42 * glow, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 50, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx, cy - 42, 0.42, '#714731', { headFill: '#fde68a' });
    drawTag(ctx, cx - 102, cy - 50, '先祖', '#906bc1', '#fff', 12);
    drawTag(ctx, cx, cy + 54, '后世子孙', '#6d748b', '#fff', 11);
    drawStamp(ctx, cx + 96, cy + 28, '先辈血脉', '#906bc1', p3, -0.1);
  },

  // 56. idolatrize: ordinary person hoisted onto tall pedestal with halo & worshippers
  'idolatrize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Rising golden sunbeams behind pedestal
    if (p2 > 0.2) {
      ctx.save(); ctx.translate(cx, cy - 34); ctx.strokeStyle = 'rgba(245,158,11,0.45)'; ctx.lineWidth = 3;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + t * 0.8;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 26, Math.sin(a) * 26); ctx.lineTo(Math.cos(a) * (36 + 26 * p2), Math.sin(a) * (36 + 26 * p2)); ctx.stroke();
      }
      ctx.restore();
    }
    // Tall marble pedestal growing upward
    const pedH = lerp(10, 62, p2);
    rrect(ctx, cx - 32, cy + 56 - pedH, 64, pedH, 4, '#fff1c8', '#ce8837', 2.5);
    // Idol figure lifted on top + glowing halo
    const iy = cy + 24 - pedH;
    drawPerson(ctx, cx, iy, 0.85, '#895533', { headFill: '#fde68a', leftArm: -0.9, rightArm: -0.9 });
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, iy - 46, 16 * p2, 5 * p2, 0, 0, Math.PI * 2); ctx.stroke();
    // Two kneeling admirers on left & right raising arms
    [-98, 98].forEach((dx, idx) => {
      drawPerson(ctx, cx + dx, cy + 30, 0.78 * p1, '#52566e', {
        leftArm: idx === 1 ? -1.1 * p2 : 0.4,
        rightArm: idx === 0 ? -1.1 * p2 : 0.4
      });
      if (p2 > 0.4) drawSparkle(ctx, cx + dx * 0.65, cy - 12, 8 * p2, '#edaa44', t * 5 + idx);
    });
    drawStamp(ctx, cx + 92, cy - 52, '盲目造神', '#ce8837', p3, -0.12);
  },

  // 57. mulish: stubborn mule planting all 4 hooves against taut rope pulled by person
  'mulish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Ground line
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 48); ctx.lineTo(cx + 155, cy + 48); ctx.stroke();
    // Stubborn mule leaning back on left, 4 hooves dug into ground
    const mx = cx - 72;
    ctx.save(); ctx.translate(mx, cy + 12); ctx.rotate(lerp(0, -0.14, p2));
    rrect(ctx, -34, -18, 66, 32, 14, '#6d748b', '#31354c', 2.5); // body
    ctx.fillStyle = '#6d748b'; ctx.strokeStyle = '#31354c'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(32, -24, 16, 11, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); // head
    // Long mule ears
    ctx.beginPath(); ctx.moveTo(24, -32); ctx.lineTo(14, -56); ctx.lineTo(29, -36); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(31, -33); ctx.lineTo(28, -57); ctx.lineTo(38, -35); ctx.fill(); ctx.stroke();
    // Planted legs resisting rightward pull
    [[-24, 12, -32, 36], [-12, 12, -16, 36], [14, 12, 24, 36], [24, 12, 36, 36]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    });
    ctx.restore();
    // Taut rope vibrating under strain
    const strain = Math.sin(t * 50) * 2 * p2;
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mx + 40, cy - 8); ctx.quadraticCurveTo(cx + 22, cy - 4 + strain, cx + 96, cy + 4); ctx.stroke();
    // Straining person pulling right
    const pullX = cx + 108 + p2 * 8;
    ctx.save(); ctx.translate(pullX, cy + 18); ctx.rotate(0.22 * p2);
    drawPerson(ctx, 0, 0, 0.92 * p1, '#31354c', { leftArm: 0.2, rightArm: 0.35 });
    ctx.restore();
    if (p2 > 0.25) drawTag(ctx, mx, cy - 64, '纹丝不动!', '#52566e', '#fff', 12);
    drawStamp(ctx, cx + 36, cy + 42, '倔如骡子', '#52566e', p3, -0.1);
  },

  // 58. impudent: cheeky figure shouting through megaphone, knocking elder's hat off
  'impudent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Cheeky kid standing on box on left
    rrect(ctx, cx - 122, cy + 34, 42, 22, 4, '#e6e8f0', '#52566e', 2);
    drawPerson(ctx, cx - 101, cy + 6, 0.85 * p1, '#ce5463', { headFill: '#fecaca', rightArm: -0.2 });
    // Megaphone blasting sound spikes
    ctx.fillStyle = '#f87171'; ctx.strokeStyle = '#873448'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 76, cy - 8); ctx.lineTo(cx - 42, cy - 22); ctx.lineTo(cx - 42, cy + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const wp = clamp01((p2 - i * 0.14) * 1.6);
      if (wp > 0.05) {
        ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx - 40, cy - 7, 16 + wp * 55, -0.55, 0.55); ctx.stroke();
      }
    }
    // Dignified elder on right leaning back as top hat flies off
    const ex = cx + 82;
    ctx.save(); ctx.translate(ex, cy + 20); ctx.rotate(0.18 * p2);
    drawPerson(ctx, 0, 0, 1.05 * p1, '#31354c', { leftArm: -0.8 * p2, rightArm: 0.7 });
    ctx.restore();
    // Flying top hat
    ctx.save(); ctx.translate(ex + p2 * 38, cy - 32 - Math.sin(p2 * Math.PI) * 34); ctx.rotate(p2 * 1.1);
    rrect(ctx, -14, -18, 28, 18, 3, '#31354c', '#25283e', 1.5);
    rrect(ctx, -20, -2, 40, 5, 2, '#31354c', '#25283e', 1.5);
    ctx.restore();
    drawTag(ctx, cx - 8, cy - 64, '当众顶撞!', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 10, cy + 44, '肆无忌惮', '#ce5463', p3, -0.12);
  },

  // 59. belabor: mallet pounding same point repeatedly while speech bubbles pile up
  'belabor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = seg(t, 0.30, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Wooden target block & single nail
    rrect(ctx, cx - 125, cy + 24, 108, 34, 6, '#fed7aa', '#9a3412', 2.5);
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 71, cy + 24); ctx.lineTo(cx - 71, cy + 2); ctx.moveTo(cx - 82, cy + 2); ctx.lineTo(cx - 60, cy + 2); ctx.stroke();
    // Swinging heavy hammer hitting 3 times
    const strike = p2 > 0 ? Math.abs(Math.sin(p2 * Math.PI * 3)) : 0.8;
    const ang = lerp(-1.1, 0.05, 1 - strike);
    ctx.save(); ctx.translate(cx - 18, cy + 8); ctx.rotate(ang);
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-52, -24); ctx.stroke();
    rrect(ctx, -68, -42, 26, 36, 4, '#d46c42', '#7c2d12', 2);
    ctx.restore();
    if (p2 > 0 && strike < 0.25) drawSparkle(ctx, cx - 71, cy - 2, 14, '#e9874c', t * 20);
    // Overflowing repetitive explanation bubbles on right
    for (let i = 0; i < 4; i++) {
      const bp = easeBack(seg(t, 0.30 + i * 0.1, 0.44 + i * 0.1));
      if (bp > 0.05) {
        const bx = cx + 68 + (i % 2) * 14, by = cy + 36 - i * 28;
        ctx.save(); ctx.translate(bx, by); ctx.scale(bp, bp);
        rrect(ctx, -46, -12, 92, 22, 10, '#fff7ed', '#d46c42', 2);
        ctx.fillStyle = '#ad5639'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('反复强调...', 0, 3);
        ctx.restore();
      }
    }
    drawStamp(ctx, cx - 64, cy - 58, '痛批详唠', '#d46c42', p3, -0.1);
  },

  // 60. victimize: shiny bait coin lures figure into dropping trap cage
  'victimize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Floor
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 52); ctx.lineTo(cx + 150, cy + 52); ctx.stroke();
    // Victim walking right toward dangling gold bait
    const px = lerp(cx - 115, cx + 10, clamp01(p1 * 0.5 + p2 * 0.7));
    drawPerson(ctx, px, cy + 18, 0.95, '#41455d', { rightArm: -0.3 });
    // Shiny bait coin on string
    const coinY = cy + 6 + Math.sin(t * 8) * 3;
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx + 38, cy - 82); ctx.lineTo(cx + 38, coinY - 12); ctx.stroke();
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 38, coinY, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Cage snapping down from above
    const cageY = lerp(cy - 92, cy - 28, easeOut(seg(t, 0.45, 0.72)));
    ctx.save(); ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3;
    rrect(ctx, cx - 32, cageY, 108, 80, 6, 'rgba(220,38,38,0.08)', '#ce5463', 3);
    for (let i = 1; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 32 + i * 21.6, cageY); ctx.lineTo(cx - 32 + i * 21.6, cageY + 80); ctx.stroke();
    }
    ctx.restore();
    drawTag(ctx, cx + 96, cy - 52, '诱饵陷阱', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx - 84, cy - 48, '设局坑害', '#ce5463', p3, -0.14);
  },

  // 61. lambaste: sharp red critique bolts & giant red X slashing a manuscript
  'lambaste'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Trembling manuscript page in center
    const vib = p2 > 0.1 && p2 < 0.9 ? Math.sin(t * 70) * 3 : 0;
    ctx.save(); ctx.translate(cx + vib, cy + 4);
    rrect(ctx, -46, -56, 92, 112, 6, '#fffdf9', '#6d748b', 2.5);
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(-30, -34 + i * 18); ctx.lineTo(30, -34 + i * 18); ctx.stroke();
    }
    // Red crosses slashing across draft
    if (p2 > 0.35) drawCross(ctx, 0, 0, 28 * clamp01((p2 - 0.35) * 2), '#ce5463', 5);
    ctx.restore();
    // Dual lightning critique bolts striking from left & right
    [-1, 1].forEach((dir, idx) => {
      const bp = clamp01(p2 * 1.4 - idx * 0.2);
      if (bp > 0.05) {
        ctx.save(); ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + dir * 138, cy - 68);
        ctx.lineTo(lerp(cx + dir * 138, cx + dir * 82, bp), lerp(cy - 68, cy - 26, bp));
        ctx.lineTo(lerp(cx + dir * 138, cx + dir * 102, bp), lerp(cy - 68, cy - 20, bp));
        ctx.lineTo(lerp(cx + dir * 138, cx + dir * 48, bp), lerp(cy - 68, cy + 4, bp));
        ctx.stroke(); ctx.restore();
      }
    });
    drawTag(ctx, cx, cy - 72, '火力全开痛批', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 44, '言辞痛击', '#ce5463', p3, -0.14);
  },

  // 62. slight: feather barely tipping scale while snooty figure snubs waving person
  'slight'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Left side: feather drifting gently onto tiny scale
    const fx = cx - 96, fy = lerp(cy - 68, cy + 10, p1);
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(Math.sin(t * 4) * 0.2);
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 8, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(fx - 32, cy + 28); ctx.lineTo(fx + 32, cy + 24); ctx.moveTo(fx, cy + 26); ctx.lineTo(fx, cy + 52); ctx.stroke();
    drawTag(ctx, fx, cy - 68, '轻微如羽', '#468cae', '#fff', 11);
    // Right side: waving person ignored by turned-away snooty person
    drawPerson(ctx, cx + 24, cy + 18, 0.88, '#6d748b', { rightArm: -0.9 + Math.sin(t * 14) * 0.25 });
    const sx = cx + 106 + p2 * 12;
    drawPerson(ctx, sx, cy + 18, 0.95, '#25283e', { leftArm: 0.7, rightArm: 0.7 });
    // Cold dismissive dashed barrier between them
    if (p2 > 0.2) {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + 66, cy - 32); ctx.lineTo(cx + 66, cy + 48); ctx.stroke(); ctx.restore();
      drawTag(ctx, sx - 6, cy - 42, '视而不见', '#52566e', '#fff', 11);
    }
    drawStamp(ctx, cx, cy + 46, '轻描怠慢', '#468cae', p3, -0.1);
  },

  // 63. veracious: magnifying glass clearing fog to reveal exact bullseye & green check
  'veracious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Bullseye target in center
    const rings = [46, 32, 18, 7], cols = ['#e6e8f0', '#fffdf9', '#bbf7d0', '#468c73'];
    rings.forEach((r, i) => {
      ctx.fillStyle = cols[i]; ctx.strokeStyle = '#468c73'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Fog clouds parting left and right
    ctx.save(); ctx.globalAlpha = Math.max(0, 0.85 * (1 - p2));
    ctx.fillStyle = '#ced5e2';
    ctx.beginPath(); ctx.arc(cx - 20 - p2 * 95, cy - 10, 32, 0, Math.PI * 2); ctx.arc(cx + 22 + p2 * 95, cy + 8, 30, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Sweeping magnifying glass locking onto center
    const lx = lerp(cx - 95, cx, p2), ly = lerp(cy + 20, cy, p2);
    ctx.save(); ctx.strokeStyle = '#047857'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(lx, ly, 36, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lx + 26, ly + 26); ctx.lineTo(lx + 52, ly + 52); ctx.stroke();
    ctx.restore();
    // Crisp verification checkmark
    if (p2 > 0.6) {
      ctx.strokeStyle = '#468c73'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 14, cy + 2); ctx.lineTo(cx - 3, cy + 14); ctx.lineTo(cx + 18, cy - 12); ctx.stroke();
    }
    drawTag(ctx, cx, cy - 70, '真实无欺 · 精准', '#468c73', '#fff', 12);
    drawStamp(ctx, cx + 94, cy - 42, '求真务实', '#468c73', p3, -0.12);
  },

  // 64. combustible: tiny spark landing on fuel drum erupting into tall flames & red gauge
  'combustible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Fuel barrel on center-left
    const bx = cx - 26;
    rrect(ctx, bx - 32, cy - 6, 64, 62, 6, '#fed7aa', '#ad5639', 2.5);
    ctx.strokeStyle = '#ad5639'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx - 32, cy + 14); ctx.lineTo(bx + 32, cy + 14); ctx.moveTo(bx - 32, cy + 36); ctx.lineTo(bx + 32, cy + 36); ctx.stroke();
    // Drifting spark landing on barrel top
    if (p2 < 0.25) {
      const sx = lerp(cx - 120, bx, clamp01(p1 + p2 * 2)), sy = lerp(cy - 68, cy - 10, clamp01(p1 + p2 * 2));
      drawSparkle(ctx, sx, sy, 10, '#f3cc64', t * 18);
    }
    // Leaping layered flames
    if (p2 > 0.15) {
      const fh = lerp(8, 74, clamp01((p2 - 0.15) * 1.4)) + Math.sin(t * 22) * 5;
      [['#d46c42', 28, fh], ['#edaa44', 19, fh * 0.75], ['#fef08a', 10, fh * 0.45]].forEach(([col, rw, rh]) => {
        ctx.fillStyle = col; ctx.beginPath();
        ctx.moveTo(bx - rw, cy - 6); ctx.quadraticCurveTo(bx - rw * 0.5, cy - 6 - rh * 0.8, bx, cy - 6 - rh);
        ctx.quadraticCurveTo(bx + rw * 0.5, cy - 6 - rh * 0.8, bx + rw, cy - 6); ctx.closePath(); ctx.fill();
      });
    }
    // Rising temper thermometer on right
    const tx = cx + 88;
    rrect(ctx, tx - 10, cy - 58, 20, 86, 10, '#f8fafc', '#52566e', 2);
    const level = lerp(16, 76, p2);
    rrect(ctx, tx - 6, cy + 24 - level, 12, level, 6, '#ce5463', null, 0);
    ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.arc(tx, cy + 34, 15, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 92, cy - 56, '一点就着', '#d46c42', p3, -0.12);
  },

  // 65. suppress: heavy press descending to flatten coiled spring & rising exclamations
  'suppress'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Base platform
    rrect(ctx, cx - 92, cy + 44, 184, 14, 4, '#ced5e2', '#52566e', 2);
    // Compressed zig-zag spring
    const topY = lerp(cy - 34, cy + 16, p2);
    ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
    ctx.beginPath();
    const coils = 5;
    for (let i = 0; i <= coils; i++) {
      const y = lerp(cy + 44, topY, i / coils);
      const x = cx + (i === 0 || i === coils ? 0 : (i % 2 === 0 ? -24 : 24));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Rising "!" bubbles getting squashed
    ctx.save(); ctx.globalAlpha = Math.max(0.15, 1 - p2 * 0.85);
    ctx.fillStyle = '#eb6b6f'; ctx.font = '800 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('!  !  !', cx, topY - 12);
    ctx.restore();
    // Heavy hydraulic press plate & downward arrow
    rrect(ctx, cx - 78, topY - 18, 156, 18, 4, '#312e81', '#1e1b4b', 2);
    rrect(ctx, cx - 14, cy - 86, 28, topY - 18 - (cy - 86), 3, '#7664bd', '#312e81', 2);
    drawArrow(ctx, cx - 110, cy - 58, cx - 110, lerp(cy - 34, cy + 22, p2), '#7664bd', 4, 11);
    drawStamp(ctx, cx + 92, cy - 48, '按压噤声', '#7664bd', p3, -0.12);
  },

  // 66. foment: bellows pumping wind gusts onto embers to fan flames & crowd unrest
  'foment'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Pumping fireplace bellows on left
    const squeeze = 0.25 + Math.abs(Math.sin(t * 9)) * 0.28 * (p2 > 0 ? 1 : 0.2);
    ctx.save(); ctx.translate(cx - 72, cy + 16);
    ctx.fillStyle = '#895533'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-56, -34 * squeeze - 12); ctx.lineTo(-56, 34 * squeeze + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, 20, -4, 18, 8, 2, '#6d748b', '#31354c', 1.5);
    ctx.restore();
    // Wind puff streaks pushing right
    for (let i = 0; i < 3; i++) {
      const wx = lerp(cx - 26, cx + 18, (t * 2.2 + i * 0.33) % 1);
      ctx.strokeStyle = '#e9874c'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(wx, cy + 6 + i * 8); ctx.lineTo(wx + 18, cy + 6 + i * 8); ctx.stroke();
    }
    // Growing fire & agitated crowd silhouettes on right
    const fx = cx + 68, fh = lerp(18, 72, p2) + Math.sin(t * 18) * 4;
    ctx.fillStyle = '#ce5463';
    ctx.beginPath(); ctx.moveTo(fx - 34, cy + 44); ctx.quadraticCurveTo(fx - 12, cy + 44 - fh, fx, cy + 44 - fh - 10);
    ctx.quadraticCurveTo(fx + 14, cy + 44 - fh, fx + 34, cy + 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f3c65d';
    ctx.beginPath(); ctx.moveTo(fx - 18, cy + 44); ctx.quadraticCurveTo(fx, cy + 44 - fh * 0.85, fx + 18, cy + 44); ctx.closePath(); ctx.fill();
    if (p2 > 0.35) {
      drawPerson(ctx, cx + 126, cy + 20, 0.72, '#873448', { leftArm: -1.2, rightArm: -1.1 });
      drawTag(ctx, cx + 68, cy - 66, '愈演愈烈', '#ce5463', '#fff', 12);
    }
    drawStamp(ctx, cx - 84, cy - 52, '煽风点火', '#ce5463', p3, -0.12);
  },

  // 67. provincial: person at bottom of brick well seeing only a tiny sky circle
  'provincial'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Wide bright world outside (fading out as walls close in)
    ctx.save(); ctx.globalAlpha = 0.85 - p2 * 0.4;
    ctx.fillStyle = '#bae6fd'; ctx.beginPath(); ctx.arc(cx - 115, cy - 42, 24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx - 115, cy - 42, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 139, cy - 42); ctx.lineTo(cx - 91, cy - 42); ctx.stroke();
    rrect(ctx, cx + 92, cy - 54, 24, 58, 3, '#ced5e2', '#6d748b', 2);
    rrect(ctx, cx + 120, cy - 36, 22, 40, 3, '#e6e8f0', '#6d748b', 2);
    ctx.restore();
    // High brick well walls rising around center figure
    const wh = lerp(24, 118, p2);
    rrect(ctx, cx - 64, cy + 56 - wh, 20, wh, 3, '#6d748b', '#41455d', 2);
    rrect(ctx, cx + 44, cy + 56 - wh, 20, wh, 3, '#6d748b', '#41455d', 2);
    // Tiny sightline cone looking up
    ctx.fillStyle = 'rgba(148,163,184,0.22)';
    ctx.beginPath(); ctx.moveTo(cx, cy + 12); ctx.lineTo(cx - 38, cy - 68); ctx.lineTo(cx + 38, cy - 68); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#79bfd5'; ctx.beginPath(); ctx.ellipse(cx, cy - 68, 28, 8, 0, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy + 26, 0.82 * p1, '#31354c', { leftArm: 0.5, rightArm: 0.5 });
    drawTag(ctx, cx, cy - 82, '视野受限', '#52566e', '#fff', 11);
    drawStamp(ctx, cx + 98, cy + 38, '坐井观天', '#6d748b', p3, -0.12);
  },

  // 68. gourmand: diner with bib & fork as towering stack of feast plates piles up
  'gourmand'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Banquet table
    rrect(ctx, cx - 148, cy + 38, 296, 14, 4, '#fed7aa', '#9a3412', 2);
    // Happy diner on left with bib & fork
    drawPerson(ctx, cx - 88, cy + 12, 0.95 * p1, '#714731', { leftArm: -0.6, rightArm: -0.4 + Math.sin(t * 14) * 0.25 });
    ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 88, cy + 6, 12, 0, Math.PI); ctx.fill(); ctx.stroke();
    // Towering feast plates stacking on right
    const dishes = [
      { y: 28, col: '#edaa44', w: 72, s: seg(t, 0.15, 0.32) },
      { y: 4, col: '#eb6b6f', w: 62, s: seg(t, 0.32, 0.48) },
      { y: -20, col: '#f3c65d', w: 52, s: seg(t, 0.46, 0.60) },
      { y: -44, col: '#d8759c', w: 42, s: seg(t, 0.58, 0.72) }
    ];
    dishes.forEach((d) => {
      const sp = easeBack(d.s);
      if (sp > 0.05) {
        ctx.save(); ctx.translate(cx + 38, cy + d.y); ctx.scale(sp, sp);
        rrect(ctx, -d.w / 2, 0, d.w, 8, 4, '#f8fafc', '#6d748b', 1.8);
        ctx.fillStyle = d.col; ctx.strokeStyle = '#714731'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(0, 0, d.w * 0.36, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    });
    drawTag(ctx, cx + 114, cy - 30, '再来一盘!', '#ce8837', '#fff', 11);
    drawStamp(ctx, cx - 78, cy - 56, '饕餮大胃', '#ce8837', p3, -0.12);
  },

  // 69. ennui: slumped figure at desk with slow clock, falling rain & drooping sigh
  'ennui'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Rainy window on left
    rrect(ctx, cx - 142, cy - 68, 76, 78, 6, '#e0e7ff', '#9983d4', 2);
    ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 4; i++) {
      const ry = cy - 58 + ((t * 45 + i * 19) % 58);
      ctx.beginPath(); ctx.moveTo(cx - 128 + i * 16, ry); ctx.lineTo(cx - 132 + i * 16, ry + 9); ctx.stroke();
    }
    // Slow wall clock on top right
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx + 104, cy - 48, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 104, cy - 48); ctx.lineTo(cx + 104 + Math.cos(t * 2) * 14, cy - 48 + Math.sin(t * 2) * 14); ctx.stroke();
    // Slumped figure resting head on desk
    rrect(ctx, cx - 52, cy + 32, 134, 12, 4, '#ced5e2', '#52566e', 2);
    const slump = lerp(0, 14, p2);
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(cx + 8, cy + 2 + slump, 16 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Half-closed bored eyes
    ctx.beginPath(); ctx.moveTo(cx + 1, cy + slump); ctx.lineTo(cx + 6, cy + slump);
    ctx.moveTo(cx + 11, cy + slump); ctx.lineTo(cx + 16, cy + slump); ctx.stroke();
    // Drifting sigh cloud
    ctx.save(); ctx.globalAlpha = 0.75 * p2;
    ctx.fillStyle = '#9983d4'; ctx.font = '700 14px sans-serif';
    ctx.fillText('唉…', cx + 34, cy - 12 - p2 * 16);
    ctx.restore();
    drawStamp(ctx, cx + 92, cy + 44, '百无聊赖', '#9983d4', p3, -0.1);
  },

  // 70. flaw: gleaming faceted diamond split by a sudden jagged fracture line
  'flaw'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Faceted crystal diamond
    ctx.save(); ctx.translate(cx, cy - 4); ctx.scale(p1, p1);
    ctx.fillStyle = '#def2f5'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-48, -20); ctx.lineTo(-28, -50); ctx.lineTo(28, -50); ctx.lineTo(48, -20); ctx.lineTo(0, 52); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-48, -20); ctx.lineTo(48, -20); ctx.moveTo(-28, -50); ctx.lineTo(-16, -20); ctx.lineTo(0, 52);
    ctx.moveTo(28, -50); ctx.lineTo(16, -20); ctx.lineTo(0, 52); ctx.stroke();
    // Jagged dark-red flaw crack spreading from top-right to center
    if (p2 > 0.05) {
      const pts = [[18, -48], [8, -22], [18, -8], [-6, 12], [4, 28]];
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      const segs = p2 * (pts.length - 1);
      for (let i = 1; i < pts.length; i++) {
        const f = clamp01(segs - (i - 1));
        if (f > 0) ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f));
      }
      ctx.stroke();
    }
    ctx.restore();
    if (p2 < 0.4) drawSparkle(ctx, cx - 58, cy - 48, 10, '#79bfd5', t * 5);
    drawTag(ctx, cx - 98, cy + 28, '一道裂痕', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 36, '白璧微瑕', '#ce5463', p3, -0.12);
  },

  // 71. abject: hunched figure under personal raincloud with bowed head & empty bowl
  'abject'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Cold curb ground
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy + 52); ctx.lineTo(cx + 145, cy + 52); ctx.stroke();
    // Dark personal raincloud hovering low
    const cloudY = lerp(cy - 72, cy - 52, p2);
    ctx.fillStyle = '#6d748b';
    ctx.beginPath(); ctx.arc(cx - 34, cloudY, 20, 0, Math.PI * 2); ctx.arc(cx - 12, cloudY - 8, 24, 0, Math.PI * 2);
    ctx.arc(cx + 14, cloudY, 19, 0, Math.PI * 2); ctx.fill();
    // Drizzle drops
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const dy = cloudY + 20 + ((t * 55 + i * 16) % 44);
      ctx.beginPath(); ctx.moveTo(cx - 32 + i * 16, dy); ctx.lineTo(cx - 35 + i * 16, dy + 8); ctx.stroke();
    }
    // Hunched bowed figure sitting low
    ctx.save(); ctx.translate(cx - 14, cy + 36);
    ctx.strokeStyle = '#41455d'; ctx.fillStyle = '#e6e8f0'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(10, -24 + p2 * 8, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -12 + p2 * 6); ctx.quadraticCurveTo(-16, -2, -12, 16);
    ctx.moveTo(-12, 16); ctx.lineTo(14, 16); ctx.stroke();
    ctx.restore();
    // Empty overturned bowl
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 54, cy + 52, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawStamp(ctx, cx + 88, cy - 36, '惨淡卑微', '#52566e', p3, -0.12);
  },

  // 72. annex: main building extending border to merge an auxiliary side wing
  'annex'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Main building on left
    rrect(ctx, cx - 122, cy - 42, 92, 92, 6, '#e0e7ff', '#7664bd', 2.5);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      rrect(ctx, cx - 108 + c * 24, cy - 26 + r * 28, 14, 16, 2, '#fffdf9', '#9983d4', 1.5);
    }
    drawTag(ctx, cx - 76, cy - 60, '主楼 / 本部', '#7664bd', '#fff', 11);
    // Auxiliary wing sliding inward to join main building
    const ax = lerp(cx + 58, cx - 22, p2);
    rrect(ctx, ax, cy - 10, 68, 60, 6, '#c7d2fe', '#6a53a5', 2.5);
    for (let c = 0; c < 2; c++) rrect(ctx, ax + 14 + c * 26, cy + 8, 14, 16, 2, '#fffdf9', '#6a53a5', 1.5);
    // Merging arrow & unified dashed boundary
    if (p2 < 0.7) drawArrow(ctx, ax - 4, cy + 20, cx - 26, cy + 20, '#7664bd', 3, 9);
    if (p2 > 0.65) {
      ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 2.5;
      rrect(ctx, cx - 130, cy - 50, 184, 108, 10, null, '#7664bd', 2.5);
      ctx.restore();
    }
    drawTag(ctx, ax + 34, cy - 26, '副楼并入', '#6a53a5', '#fff', 11);
    drawStamp(ctx, cx + 94, cy + 36, '附楼吞并', '#7664bd', p3, -0.12);
  },

  // 73. bristle: arched cat back whose fur shoots straight up into sharp red spikes
  'bristle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Arched cat body
    const arch = lerp(8, 34, p2);
    ctx.save(); ctx.strokeStyle = '#31354c'; ctx.fillStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 66, cy + 36);
    ctx.quadraticCurveTo(cx - 10, cy - 12 - arch, cx + 52, cy + 22);
    ctx.lineTo(cx + 52, cy + 44); ctx.lineTo(cx + 38, cy + 44); ctx.lineTo(cx + 38, cy + 26);
    ctx.quadraticCurveTo(cx - 10, cy + 12 - arch * 0.5, cx - 52, cy + 44);
    ctx.lineTo(cx - 66, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Head + angry eyes
    ctx.beginPath(); ctx.arc(cx + 62, cy + 4, 18 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(cx + 68, cy + 2, 3.5, 0, Math.PI * 2); ctx.fill();
    // Bristling fur spikes shooting outward along the arched spine
    const spikeLen = lerp(4, 28, p2);
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const u = i / 8;
      const bx = lerp(cx - 56, cx + 44, u);
      const by = (1 - u) * (1 - u) * (cy + 36) + 2 * (1 - u) * u * (cy - 12 - arch) + u * u * (cy + 22);
      const ang = -Math.PI / 2 + (u - 0.5) * 1.1;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(ang) * spikeLen, by + Math.sin(ang) * spikeLen); ctx.stroke();
    }
    ctx.restore();
    drawTag(ctx, cx - 10, cy - 72, '毛发倒竖 · 暴怒', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 92, cy - 42, '怒发冲冠', '#ce5463', p3, -0.14);
  },

  // 74. vicious: snarling sharp fangs snapping shut with crimson diagonal claw slashes
  'vicious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Upper and lower fang jaws snapping inward
    const gap = lerp(38, 8, p2);
    ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2.5;
    [-1, 1].forEach((dir) => {
      ctx.save(); ctx.translate(cx - 32, cy + dir * gap);
      for (let i = -2; i <= 2; i++) {
        const len = Math.abs(i) === 2 ? 26 : 16;
        ctx.beginPath(); ctx.moveTo(i * 22 - 9, 0); ctx.lineTo(i * 22, -dir * len); ctx.lineTo(i * 22 + 9, 0); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    });
    // Three crimson claw slash marks tearing diagonally across right
    for (let i = 0; i < 3; i++) {
      const sp = clamp01((p2 - 0.25 - i * 0.1) * 2.2);
      if (sp > 0.05) {
        const sx = cx + 38 + i * 18, sy = cy - 48 + i * 8;
        ctx.strokeStyle = '#ab3d52'; ctx.lineWidth = 5 - i * 0.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(lerp(sx, sx + 56, sp), lerp(sy, sy + 72, sp)); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 32, cy - 72, '凶狠獠牙', '#ab3d52', '#fff', 12);
    drawStamp(ctx, cx + 88, cy + 44, '凶狠恶毒', '#ab3d52', p3, -0.14);
  },

  // 75. ensemble: three performers on stage arc blending notes into one golden harmony wave
  'ensemble'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Curved stage floor
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy + 44, 128, 18, 0, Math.PI, Math.PI * 2); ctx.stroke();
    // Three performers moving in sync
    const xs = [cx - 88, cx, cx + 88];
    const cols = ['#047857', '#468c73', '#0d9488'];
    xs.forEach((px, i) => {
      const sway = Math.sin(t * 7 + i * 0.6) * 0.3 * p2;
      drawPerson(ctx, px, cy + 20, 0.85 * p1, cols[i], { leftArm: -0.6 + sway, rightArm: -0.4 - sway });
    });
    // Unified golden harmony wave arching above all three
    ctx.save(); ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    const endX = lerp(cx - 108, cx + 112, p2);
    for (let x = cx - 108; x <= endX; x += 6) {
      const y = cy - 46 + Math.sin((x - cx) * 0.06 - t * 6) * 12;
      if (x === cx - 108) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
    // Floating musical notes
    if (p2 > 0.25) {
      ctx.fillStyle = '#468c73'; ctx.font = '700 20px sans-serif';
      ['♪', '♫', '♪'].forEach((n, i) => ctx.fillText(n, xs[i] - 6, cy - 52 - Math.sin(t * 6 + i) * 8));
    }
    drawStamp(ctx, cx + 92, cy - 52, '同台和鸣', '#468c73', p3, -0.1);
  },

  // 76. harry: stressed walker swarmed relentlessly from all sides by buzzing hornets
  'harry'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Stressed person waving arms defensively in center
    const dodge = Math.sin(t * 16) * 6 * p2;
    drawPerson(ctx, cx + dodge, cy + 20, 1.0 * p1, '#41455d', {
      leftArm: -0.8 + Math.sin(t * 18) * 0.4,
      rightArm: -0.8 - Math.sin(t * 18) * 0.4
    });
    // Swarm of 5 darting hornets looping around person
    for (let i = 0; i < 5; i++) {
      const a = t * 5.5 + i * 1.25;
      const rad = lerp(118, 42, p2) + Math.sin(t * 11 + i) * 10;
      const bx = cx + Math.cos(a) * rad, by = cy - 8 + Math.sin(a * 1.4) * (rad * 0.48);
      ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(bx, by, 9, 5, a, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Darting trail
      ctx.strokeStyle = 'rgba(234,88,12,0.45)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - Math.cos(a) * 16, by - Math.sin(a) * 10); ctx.stroke();
    }
    drawTag(ctx, cx, cy - 72, '轮番围攻烦扰', '#d46c42', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 44, '连番骚扰', '#d46c42', p3, -0.12);
  },

  // 77. founder: ship hitting reef, tilting stern-up & sinking beneath rising bubbles
  'founder'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Jagged reef rock on right
    ctx.fillStyle = '#6d748b'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 38, cy + 54); ctx.lineTo(cx + 62, cy + 6); ctx.lineTo(cx + 84, cy + 54); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Ship sailing in then tilting & sinking
    const sx = lerp(cx - 105, cx - 8, p1), sy = lerp(cy - 2, cy + 38, p2);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(lerp(0, 0.72, p2));
    ctx.fillStyle = '#1e3a8a'; ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(42, 0); ctx.lineTo(30, 18); ctx.lineTo(-30, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -34); ctx.stroke();
    ctx.fillStyle = '#def2f5'; ctx.beginPath(); ctx.moveTo(2, -32); ctx.lineTo(28, -10); ctx.lineTo(2, -6); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Translucent ocean water waves covering sinking hull
    ctx.fillStyle = 'rgba(2,132,199,0.28)';
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 12);
    for (let x = cx - 155; x <= cx + 155; x += 20) ctx.lineTo(x, cy + 12 + Math.sin(x * 0.08 + t * 6) * 4);
    ctx.lineTo(cx + 155, cy + 62); ctx.lineTo(cx - 155, cy + 62); ctx.closePath(); ctx.fill();
    // Rising air bubbles
    for (let i = 0; i < 4; i++) {
      if (p2 > 0.3) {
        ctx.strokeStyle = '#468cae'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx - 12 + i * 11, cy + 20 - ((p2 * 60 + i * 14) % 46), 4, 0, Math.PI * 2); ctx.stroke();
      }
    }
    drawStamp(ctx, cx + 92, cy - 48, '沉底折戟', '#468cae', p3, -0.12);
  },

  // 78. hike: steep upward price/trail line climbing sharply past a summit flag
  'hike'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Axes
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 132, cy - 68); ctx.lineTo(cx - 132, cy + 48); ctx.lineTo(cx + 138, cy + 48); ctx.stroke();
    // Rising green hike curve
    const pts = [[-126, 38], [-64, 32], [-18, 26], [32, -8], [98, -60]];
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(cx + pts[0][0], cy + pts[0][1]);
    const prog = (p1 * 0.35 + p2 * 0.65) * (pts.length - 1);
    let tipX = cx + pts[0][0], tipY = cy + pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const f = clamp01(prog - (i - 1));
      if (f > 0) {
        tipX = cx + lerp(pts[i - 1][0], pts[i][0], f);
        tipY = cy + lerp(pts[i - 1][1], pts[i][1], f);
        ctx.lineTo(tipX, tipY);
      }
    }
    ctx.stroke();
    // Moving dot & summit flag
    ctx.fillStyle = '#65ae84'; ctx.beginPath(); ctx.arc(tipX, tipY, 7, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.75) {
      drawArrow(ctx, cx + 114, cy + 28, cx + 114, cy - 48, '#468c73', 4, 12);
      drawTag(ctx, cx + 44, cy - 72, '大幅拉升 +%', '#468c73', '#fff', 12);
    }
    drawStamp(ctx, cx - 56, cy - 44, '骤然拉升', '#468c73', p3, -0.12);
  },

  // 79. infinite: glowing lemniscate infinity loop traced by orbiting starlight
  'infinite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = seg(t, 0.30, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Expanding faint cosmic rings
    for (let r = 0; r < 2; r++) {
      ctx.save(); ctx.strokeStyle = 'rgba(99,102,241,0.22)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, 110 + r * 35, 52 + r * 18, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
    // Lemniscate curve traced smoothly
    const steps = Math.floor(lerp(12, 120, clamp01(p1 * 0.5 + p2 * 0.8)));
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const a = (i / 120) * Math.PI * 2;
      const denom = 1 + Math.sin(a) * Math.sin(a);
      const x = cx + (108 * Math.cos(a)) / denom;
      const y = cy + (108 * Math.sin(a) * Math.cos(a)) / denom;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Orbiting luminous starlight particle
    const oa = t * Math.PI * 3.5;
    const od = 1 + Math.sin(oa) * Math.sin(oa);
    drawSparkle(ctx, cx + (108 * Math.cos(oa)) / od, cy + (108 * Math.sin(oa) * Math.cos(oa)) / od, 11, '#edaa44', t * 8);
    drawTag(ctx, cx, cy - 68, '无边无界 · ∞', '#7664bd', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 44, '无边无尽', '#7664bd', p3, -0.1);
  },

  // 80. doldrums: sailboat stranded on dead-flat sea with limp drooping sail & zero wind
  'doldrums'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Dead-flat glassy horizon line
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 40); ctx.lineTo(cx + 155, cy + 40); ctx.stroke();
    // Sailboat hull motionless
    ctx.fillStyle = '#52566e'; ctx.strokeStyle = '#31354c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 56, cy + 24); ctx.lineTo(cx + 42, cy + 24); ctx.lineTo(cx + 28, cy + 40); ctx.lineTo(cx - 42, cy + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 6, cy + 24); ctx.lineTo(cx - 6, cy - 58); ctx.stroke();
    // Sail deflating from curved breeze to limp drooping rag
    const billow = lerp(42, 4, p2);
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 4, cy - 54);
    ctx.quadraticCurveTo(cx - 4 + billow, cy - 20, cx - 4 + billow * 0.35, cy + 16);
    ctx.lineTo(cx - 4, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Wind gauge dropping to 0 on right
    rrect(ctx, cx + 72, cy - 54, 68, 44, 8, '#f5f4f6', '#6d748b', 2);
    ctx.fillStyle = '#52566e'; ctx.font = '700 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`风速 ${Math.round(lerp(5, 0, p2))}`, cx + 106, cy - 28);
    drawTag(ctx, cx - 88, cy - 54, '停滞无风', '#6d748b', '#fff', 11);
    drawStamp(ctx, cx + 92, cy + 44, '陷入低迷', '#6d748b', p3, -0.12);
  },

  // 81. fitful: erratic ECG/signal monitor with sudden tall spikes, flat gaps & stutters
  'fitful'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = seg(t, 0.30, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Monitor frame
    rrect(ctx, cx - 148, cy - 66, 296, 114, 10, '#25283e', '#52566e', 2.5);
    // Faint grid
    ctx.strokeStyle = 'rgba(148,163,184,0.18)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - 140, cy - 9); ctx.lineTo(cx + 140, cy - 9); ctx.stroke();
    // Erratic irregular waveform (burst -> flat -> tiny blip -> huge spike -> flat)
    const pts = [
      [-136, 0], [-114, 0], [-106, -42], [-96, 28], [-88, 0],
      [-42, 0], [-36, -14], [-28, 10], [-22, 0],
      [18, 0], [26, -48], [34, 34], [42, -26], [50, 0],
      [96, 0], [104, -18], [112, 0], [136, 0]
    ];
    const maxI = clamp01(p1 * 0.3 + p2 * 0.85) * (pts.length - 1);
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(cx + pts[0][0], cy - 9 + pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const f = clamp01(maxI - (i - 1));
      if (f > 0) ctx.lineTo(cx + lerp(pts[i - 1][0], pts[i][0], f), cy - 9 + lerp(pts[i - 1][1], pts[i][1], f));
    }
    ctx.stroke();
    // Flickering status bulb on top right
    const blink = Math.sin(t * 27) > 0.2 ? 1 : 0.15;
    drawLightbulb(ctx, cx + 118, cy - 42, 0.45, blink);
    drawTag(ctx, cx - 72, cy - 78, '时断时续 · 无规律', '#ce8837', '#fff', 11);
    drawStamp(ctx, cx + 88, cy + 44, '飘忽不定', '#ce8837', p3, -0.1);
  },

  // 82. pristine: untouched snow-capped peak reflecting in crystal alpine lake
  'pristine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Snow-capped mountain peaks
    ctx.save(); ctx.globalAlpha = p1;
    ctx.fillStyle = '#468cae';
    ctx.beginPath(); ctx.moveTo(cx - 118, cy + 12); ctx.lineTo(cx - 28, cy - 72); ctx.lineTo(cx + 52, cy + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#79bfd5';
    ctx.beginPath(); ctx.moveTo(cx - 20, cy + 12); ctx.lineTo(cx + 58, cy - 54); ctx.lineTo(cx + 124, cy + 12); ctx.closePath(); ctx.fill();
    // Pure white snow caps
    ctx.fillStyle = '#fffdf9';
    ctx.beginPath(); ctx.moveTo(cx - 28, cy - 72); ctx.lineTo(cx - 56, cy - 44); ctx.lineTo(cx - 38, cy - 38); ctx.lineTo(cx - 22, cy - 46); ctx.lineTo(cx - 4, cy - 42); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 58, cy - 54); ctx.lineTo(cx + 38, cy - 34); ctx.lineTo(cx + 58, cy - 28); ctx.lineTo(cx + 76, cy - 35); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Mirror alpine lake & expanding pure water ripple
    rrect(ctx, cx - 142, cy + 12, 284, 42, 8, '#def2f5', '#79bfd5', 2);
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy + 34, 14 + p2 * 52, 4 + p2 * 10, 0, 0, Math.PI * 2); ctx.stroke();
    // Pure sparkles
    drawSparkle(ctx, cx - 72, cy - 56, 10 * p2, '#79bfd5', t * 4);
    drawSparkle(ctx, cx + 102, cy - 42, 9 * p2, '#468cae', -t * 4);
    drawStamp(ctx, cx + 88, cy + 44, '原始纯净', '#468cae', p3, -0.1);
  },

  // 83. deliberate: chess knight testing 3 dotted candidate arcs before calm placement
  'deliberate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Mini 4x3 chessboard perspective grid
    const bx = cx - 104, by = cy - 22, cw = 52, ch = 26;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      rrect(ctx, bx + c * cw, by + r * ch, cw, ch, 2, (r + c) % 2 === 0 ? '#f8fafc' : '#ced5e2', '#6d748b', 1.5);
    }
    // 3 dotted candidate trajectory arcs from start square (0,2)
    const sx = bx + 26, sy = by + 65;
    const targets = [[bx + 78, by + 13], [bx + 130, by + 39], [bx + 182, by + 13]];
    targets.forEach(([tx, ty], i) => {
      ctx.save(); ctx.setLineDash([4, 4]);
      ctx.strokeStyle = i === 1 && p2 > 0.55 ? '#7664bd' : '#98a1b9';
      ctx.lineWidth = i === 1 && p2 > 0.55 ? 3 : 1.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + tx) / 2, Math.min(sy, ty) - 42, tx, ty); ctx.stroke();
      ctx.restore();
    });
    // Chess piece moving calmly along chosen optimal arc (target 1)
    const moveP = easeInOut(seg(t, 0.42, 0.72));
    const kx = lerp(sx, targets[1][0], moveP);
    const ky = lerp(sy, targets[1][1], moveP) - Math.sin(moveP * Math.PI) * 34;
    ctx.fillStyle = '#7664bd'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(kx, ky - 14, 10 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(kx - 12, ky + 6); ctx.lineTo(kx - 6, ky - 8); ctx.lineTo(kx + 6, ky - 8); ctx.lineTo(kx + 12, ky + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawTag(ctx, cx, cy - 72, '权衡推演 · 审慎落子', '#7664bd', '#fff', 12);
    drawStamp(ctx, cx + 92, cy - 42, '深思熟虑', '#7664bd', p3, -0.1);
  },

  // 84. boon: glowing parachute gift box descending into outstretched grateful hands
  'boon'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Parachute + gift box floating gently downward
    const gy = lerp(cy - 66, cy + 4, p2), sway = Math.sin(t * 5) * 8 * (1 - p2);
    ctx.save(); ctx.translate(cx + sway, gy);
    // Canopy
    ctx.fillStyle = '#d1fae5'; ctx.strokeStyle = '#468c73'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, -24, 30 * p1, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(-10, 0); ctx.moveTo(26, -24); ctx.lineTo(10, 0); ctx.stroke();
    // Gift box with ribbon
    rrect(ctx, -18, 0, 36, 30, 5, '#65ae84', '#065f46', 2);
    ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.moveTo(-18, 15); ctx.lineTo(18, 15); ctx.stroke();
    ctx.restore();
    // Outstretched welcoming hands below
    ctx.strokeStyle = '#25283e'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 64, cy + 52); ctx.quadraticCurveTo(cx - 28, cy + 48, cx - 14, cy + 40);
    ctx.moveTo(cx + 64, cy + 52); ctx.quadraticCurveTo(cx + 28, cy + 48, cx + 14, cy + 40);
    ctx.stroke();
    if (p2 > 0.65) {
      drawSparkle(ctx, cx - 44, cy - 10, 10, '#edaa44', t * 5);
      drawSparkle(ctx, cx + 44, cy - 10, 10, '#65ae84', -t * 5);
    }
    drawStamp(ctx, cx + 92, cy - 48, '雪中送炭', '#468c73', p3, -0.12);
  },

  // 85. inherent: crystalline shell opening to reveal glowing core & woven DNA helix
  'inherent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Outer protective hexagon shell expanding to reveal interior
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = 'rgba(124,58,237,0.10)'; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6, r = 64 * p1;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glowing inner essence core + twin helix strands woven inside
    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 38 * p2 + 10);
    g.addColorStop(0, 'rgba(167,139,250,0.85)'); g.addColorStop(1, 'rgba(167,139,250,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 38 * p2 + 10, 0, Math.PI * 2); ctx.fill();
    for (let s = -1; s <= 1; s += 2) {
      ctx.strokeStyle = s === -1 ? '#8560b2' : '#edaa44'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let y = -36; y <= 36; y += 4) {
        const x = Math.sin(y * 0.14 + t * 4) * 16 * s * p2;
        if (y === -36) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
    drawTag(ctx, cx, cy - 76, '本质内核 · 不可剥离', '#906bc1', '#fff', 11);
    drawStamp(ctx, cx + 96, cy + 40, '与生俱来', '#906bc1', p3, -0.1);
  },

  // 86. brevity: dense 8-line scroll trimmed into one crisp, gleaming 1-line diamond bar
  'brevity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Long cluttered text box on left shrinking/fading
    ctx.save(); ctx.globalAlpha = 1 - p2 * 0.55;
    rrect(ctx, cx - 148, cy - 58, 108, 114, 8, '#f5f4f6', '#6d748b', 2);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 134, cy - 42 + i * 14); ctx.lineTo(cx - 54 - (i % 2) * 16, cy - 42 + i * 14); ctx.stroke();
    }
    ctx.restore();
    // Condensing arrow
    drawArrow(ctx, cx - 32, cy, lerp(cx - 32, cx + 18, p2), cy, '#468cae', 4, 10);
    // Crisp 1-line gleaming concise card on right
    const cs = easeBack(seg(t, 0.38, 0.72));
    if (cs > 0.05) {
      ctx.save(); ctx.translate(cx + 88, cy); ctx.scale(cs, cs);
      rrect(ctx, -60, -18, 120, 36, 18, '#def2f5', '#468cae', 3);
      ctx.strokeStyle = '#377997'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(36, 0); ctx.stroke();
      drawSparkle(ctx, 48, -22, 9, '#468cae', t * 5);
      ctx.restore();
    }
    drawTag(ctx, cx - 94, cy - 72, '冗长繁复', '#6d748b', '#fff', 11);
    drawTag(ctx, cx + 88, cy - 36, '言简意赅', '#468cae', '#fff', 12);
    drawStamp(ctx, cx + 86, cy + 44, '精炼简短', '#468cae', p3, -0.1);
  },

  // 87. vanquish: victorious banner planted atop hill while rival shield splits & tumbles
  'vanquish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Conquered hill mound
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy + 54); ctx.quadraticCurveTo(cx - 30, cy - 18, cx + 120, cy + 54); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Victor figure planting flag on summit
    drawPerson(ctx, cx - 42, cy - 10, 0.92 * p1, '#31354c', { rightArm: -0.7 });
    const flagY = lerp(cy - 82, cy - 28, easeOut(seg(t, 0.30, 0.60)));
    ctx.strokeStyle = '#ab3d52'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 14, flagY + 46); ctx.lineTo(cx - 14, flagY - 34); ctx.stroke();
    ctx.fillStyle = '#ce5463';
    ctx.beginPath(); ctx.moveTo(cx - 14, flagY - 34); ctx.lineTo(cx + 30, flagY - 22); ctx.lineTo(cx - 14, flagY - 8); ctx.closePath(); ctx.fill();
    // Defeated rival shield tumbling down slope on right
    const rx = lerp(cx + 36, cx + 108, p2), ry = lerp(cy + 4, cy + 44, p2);
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(p2 * 2.4);
    ctx.fillStyle = '#98a1b9'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, -14); ctx.lineTo(12, 6); ctx.lineTo(0, 16); ctx.lineTo(-12, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawStamp(ctx, cx + 88, cy - 46, '克敌制胜', '#ce5463', p3, -0.12);
  },

  // 88. sidestep: nimble figure hopping smoothly onto side bypass as red boulder whizzes past
  'sidestep'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Straight lane & dotted sidestep bypass arc
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 16); ctx.lineTo(cx + 148, cy + 16); ctx.stroke();
    ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 18, cy + 16); ctx.quadraticCurveTo(cx + 18, cy - 42, cx + 18, cy - 46); ctx.stroke(); ctx.restore();
    // Charging red obstacle arrow/boulder flying straight left -> right
    const bx = lerp(cx - 132, cx + 136, p2);
    ctx.fillStyle = '#eb6b6f'; ctx.strokeStyle = '#873448'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx, cy + 6, 18 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawArrow(ctx, bx - 36, cy + 6, bx - 22, cy + 6, '#eb6b6f', 3, 8);
    // Nimble person hopping upward out of lane
    const hop = easeOut(seg(t, 0.25, 0.52));
    drawPerson(ctx, cx + 18, lerp(cy + 14, cy - 36, hop), 0.85, '#ad6a33', { leftArm: -0.9 * hop, rightArm: -0.9 * hop });
    drawTag(ctx, cx - 82, cy - 64, '直冲难题', '#eb6b6f', '#fff', 11);
    drawStamp(ctx, cx + 92, cy - 50, '巧妙规避', '#ce8837', p3, -0.12);
  },

  // 89. mottle: smooth cream panel dappled with organic overlapping multi-color blotches
  'mottle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = seg(t, 0.30, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Smooth base leaf/canvas panel
    ctx.save(); ctx.translate(cx, cy - 2); ctx.scale(p1, p1);
    rrect(ctx, -118, -62, 236, 120, 22, '#fefce8', '#a16207', 2.5);
    // Organic mottled blotches appearing one by one
    const spots = [
      [-68, -24, 24, 16, 0.3, '#bea0db'], [-14, -30, 28, 18, -0.2, '#edaa44'],
      [54, -22, 22, 16, 0.5, '#14b8a6'], [-52, 22, 30, 18, -0.4, '#84cc16'],
      [14, 18, 26, 20, 0.2, '#a855f7'], [68, 24, 24, 15, -0.3, '#fb923c'],
      [-8, -2, 18, 14, 0.6, '#79bfd5']
    ];
    spots.forEach(([x, y, rx, ry, rot, col], i) => {
      const sp = easeBack(seg(t, 0.26 + i * 0.06, 0.42 + i * 0.06));
      if (sp > 0.02) {
        ctx.save(); ctx.globalAlpha = 0.72; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sp, sp);
        ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    });
    ctx.restore();
    drawTag(ctx, cx - 72, cy - 76, '杂色斑驳', '#906bc1', '#fff', 12);
    drawStamp(ctx, cx + 88, cy + 44, '斑驳陆离', '#906bc1', p3, -0.1);
  },

  // 90. antedate: timeline showing an older ancient scroll marker predating a 1900 marker
  'antedate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Horizontal timeline
    drawArrow(ctx, cx - 148, cy + 16, cx + 148, cy + 16, '#98a1b9', 3, 10);
    // Later reference date marker (1900)
    const rx = cx + 72;
    ctx.fillStyle = '#6d748b'; ctx.beginPath(); ctx.arc(rx, cy + 16, 8 * p1, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, rx - 30, cy - 34, 60, 30, 6, '#f5f4f6', '#6d748b', 2);
    ctx.fillStyle = '#41455d'; ctx.font = '700 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('1900', rx, cy - 14);
    // Earlier event marker sliding backward to 1600
    const ax = lerp(rx, cx - 82, p2);
    ctx.fillStyle = '#7664bd'; ctx.beginPath(); ctx.arc(ax, cy + 16, 10, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, ax - 32, cy - 42, 64, 34, 6, '#e0e7ff', '#7664bd', 2.5);
    ctx.fillStyle = '#312e81'; ctx.font = '700 14px sans-serif'; ctx.fillText('1600', ax, cy - 20);
    // Backward arched span arrow
    if (p2 > 0.25) {
      ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(rx - 10, cy - 38); ctx.quadraticCurveTo(cx, cy - 82, ax + 14, cy - 46); ctx.stroke();
      drawTag(ctx, cx, cy - 74, '早于 (ante-)', '#7664bd', '#fff', 11);
    }
    drawStamp(ctx, cx + 88, cy + 44, '年代更早', '#7664bd', p3, -0.1);
  },

  // 91. interim: two permanent pillars connected by a temporary dashed bridge & hourglass
  'interim'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Two permanent pillars A and B
    rrect(ctx, cx - 134, cy - 28, 48, 82, 6, '#ced5e2', '#41455d', 2.5);
    rrect(ctx, cx + 86, cy - 28, 48, 82, 6, '#ced5e2', '#41455d', 2.5);
    ctx.fillStyle = '#31354c'; ctx.font = '800 18px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('A', cx - 110, cy + 20); ctx.fillText('B', cx + 110, cy + 20);
    // Temporary dashed plank bridge spanning the interim gap
    const bw = lerp(0, 172, p2);
    ctx.save(); ctx.setLineDash([8, 6]);
    rrect(ctx, cx - 86, cy + 4, bw, 16, 4, '#def2f5', '#468cae', 2.5);
    ctx.restore();
    // Small ticking hourglass above the gap
    const hy = cy - 36;
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 14, hy - 20); ctx.lineTo(cx + 14, hy - 20); ctx.lineTo(cx, hy);
    ctx.lineTo(cx + 14, hy + 20); ctx.lineTo(cx - 14, hy + 20); ctx.lineTo(cx, hy); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawTag(ctx, cx, cy - 72, '中间过渡期', '#468cae', '#fff', 12);
    drawStamp(ctx, cx, cy + 46, '暂代过渡', '#468cae', p3, -0.1);
  },

  // 92. ubiquitous: identical signal pins popping up simultaneously everywhere on a map grid
  'ubiquitous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = seg(t, 0.30, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Stylized city/world map grid
    rrect(ctx, cx - 144, cy - 64, 288, 122, 12, '#f5f3ff', '#c4b5fd', 2);
    ctx.strokeStyle = '#ddd6fe'; ctx.lineWidth = 1.5;
    for (let i = 1; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 144 + i * 72, cy - 64); ctx.lineTo(cx - 144 + i * 72, cy + 58); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(cx - 144, cy - 3); ctx.lineTo(cx + 144, cy - 3); ctx.stroke();
    // 9 identical location pins popping up across every quadrant
    const pins = [[-105, -34], [-35, -42], [42, -32], [108, -36], [-82, 18], [0, -2], [72, 22], [-18, 34], [116, 32]];
    pins.forEach(([px, py], i) => {
      const sp = easeBack(seg(t, 0.14 + i * 0.055, 0.30 + i * 0.055));
      if (sp > 0.05) {
        ctx.save(); ctx.translate(cx + px, cy + py); ctx.scale(sp, sp);
        ctx.fillStyle = '#906bc1'; ctx.beginPath(); ctx.arc(0, -8, 9, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-7, -4); ctx.lineTo(0, 8); ctx.lineTo(7, -4); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -8, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    });
    drawStamp(ctx, cx + 86, cy + 44, '无处不在', '#906bc1', p3, -0.1);
  },

  // 93. unflappable: calm figure sipping tea untouched amidst swirling storm & lightning
  'unflappable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Swirling chaotic storm wind & lightning on both sides
    for (let i = 0; i < 4; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const wx = cx + side * (62 + (i > 1 ? 38 : 0));
      const wy = cy - 42 + i * 24 + Math.sin(t * 10 + i) * 6;
      ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(wx - 22, wy); ctx.quadraticCurveTo(wx, wy - 12 * p2, wx + 22, wy); ctx.stroke();
    }
    if (p2 > 0.25) {
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 108, cy - 66); ctx.lineTo(cx - 94, cy - 40); ctx.lineTo(cx - 104, cy - 36); ctx.lineTo(cx - 88, cy - 10); ctx.stroke();
    }
    // Calm shield aura & unbothered person sipping teacup in center
    ctx.fillStyle = 'rgba(16,185,129,0.12)'; ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy + 2, 48 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx, cy + 16, 0.95, '#065f46', { headFill: '#d1fae5', leftArm: 0.4, rightArm: -0.2 });
    // Steaming teacup
    rrect(ctx, cx + 14, cy - 4, 14, 12, 3, '#fffdf9', '#468c73', 2);
    ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx + 21, cy - 8); ctx.quadraticCurveTo(cx + 25, cy - 16, cx + 19, cy - 22); ctx.stroke();
    drawStamp(ctx, cx + 92, cy - 46, '泰然自若', '#468c73', p3, -0.1);
  },

  // 94. animus: two opposing silhouettes glaring with red sparks & jagged hostility bolts
  'animus'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Two opposing figures leaning tensely toward each other
    [-1, 1].forEach((dir) => {
      const px = cx + dir * lerp(108, 78, p2);
      drawPerson(ctx, px, cy + 20, 1.0 * p1, '#31354c', { headFill: '#fecaca', leftArm: dir === 1 ? -0.4 : 0.6, rightArm: dir === -1 ? -0.4 : 0.6 });
      // Narrowed glowing red eye dot
      ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.arc(px - dir * 5, cy - 15, 3, 0, Math.PI * 2); ctx.fill();
    });
    // Jagged crimson hostility lightning crackling across gap
    if (p2 > 0.1) {
      ctx.strokeStyle = '#ab3d52'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
      ctx.beginPath();
      const segs = 6;
      for (let i = 0; i <= segs; i++) {
        const x = lerp(cx - 52, cx + 52, i / segs);
        const y = cy - 14 + (i === 0 || i === segs ? 0 : (i % 2 === 0 ? -12 : 12) * Math.sin(t * 25 + i));
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    drawTag(ctx, cx, cy - 68, '剑拔弩张 · 敌意', '#ab3d52', '#fff', 12);
    drawStamp(ctx, cx, cy + 48, '深怀敌意', '#ab3d52', p3, -0.1);
  },

  // 95. calibrate: precision analog dial needle micro-tuned by gear until locking at 0.00
  'calibrate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Precision semicircular gauge dial
    const gx = cx - 18, gy = cy + 32, gr = 78 * p1;
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(gx, gy, gr, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Green exact zero zone at top center
    ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(gx, gy, gr - 8, -Math.PI / 2 - 0.14, -Math.PI / 2 + 0.14); ctx.stroke();
    // Tick marks
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * (gr - 14), gy + Math.sin(a) * (gr - 14));
      ctx.lineTo(gx + Math.cos(a) * (gr - 3), gy + Math.sin(a) * (gr - 3)); ctx.stroke();
    }
    // Damped oscillating needle settling precisely to -PI/2 (0.00)
    const err = (1 - p2) * Math.cos(p2 * Math.PI * 3.5) * 0.95;
    const na = -Math.PI / 2 + err;
    ctx.strokeStyle = Math.abs(err) < 0.08 ? '#468c73' : '#468cae'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(na) * (gr - 16), gy + Math.sin(na) * (gr - 16)); ctx.stroke();
    ctx.fillStyle = '#31354c'; ctx.beginPath(); ctx.arc(gx, gy, 7, 0, Math.PI * 2); ctx.fill();
    // Micro-adjustment gear turning on right
    drawGear(ctx, cx + 104, cy + 8, 28, 10, p2 * Math.PI * 2, '#bae6fd', '#468cae');
    drawTag(ctx, gx, cy - 68, Math.abs(err) < 0.08 ? '已归零 0.00' : '微调校准中', Math.abs(err) < 0.08 ? '#468c73' : '#468cae', '#fff', 12);
    drawStamp(ctx, cx + 96, cy - 48, '精密校准', '#468cae', p3, -0.1);
  },

  // 96. xenophobe: brick fortress wall slamming up with lock against approaching foreign globe
  'xenophobe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Friendly foreign globe approaching from left
    const gx = lerp(cx - 125, cx - 84, p1);
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(gx, cy + 4, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(gx, cy + 4, 13, 28, 0, 0, Math.PI * 2); ctx.moveTo(gx - 28, cy + 4); ctx.lineTo(gx + 28, cy + 4); ctx.stroke();
    drawTag(ctx, gx, cy - 42, '外来事物', '#468cae', '#fff', 11);
    // Heavy red brick barrier wall slamming upward in center
    const wh = lerp(16, 114, p2);
    rrect(ctx, cx - 14, cy + 56 - wh, 28, wh, 4, '#fca5a5', '#ce5463', 2.5);
    // Red prohibition circle-slash on wall
    if (p2 > 0.45) {
      ctx.strokeStyle = '#ab3d52'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.moveTo(cx - 12, cy - 12); ctx.lineTo(cx + 12, cy + 12); ctx.stroke();
    }
    // Fearful/hostile figure hiding behind wall on right
    drawPerson(ctx, cx + 82, cy + 20, 0.95, '#873448', { leftArm: -0.6, rightArm: 0.5 });
    drawStamp(ctx, cx + 88, cy - 52, '闭关排外', '#ce5463', p3, -0.12);
  },

  // 97. anonymous: row of identical gray silhouettes, center one masked with "?" & redacted tag
  'anonymous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Row of 3 featureless gray silhouettes
    [-86, 0, 86].forEach((dx, i) => {
      const s = i === 1 ? 1.05 : 0.85;
      drawPerson(ctx, cx + dx, cy + 16, s * p1, '#6d748b', { headFill: '#ced5e2', leftArm: 0.4, rightArm: 0.4 });
    });
    // Blank "?" mask sliding over center face
    const my = lerp(cy - 86, cy - 20, p2);
    ctx.fillStyle = '#41455d'; ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, my, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fffdf9'; ctx.font = '800 20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('?', cx, my + 7);
    // Redacted name badge below
    rrect(ctx, cx - 44, cy + 38, 88, 22, 4, '#f5f4f6', '#6d748b', 1.8);
    rrect(ctx, cx - 34, cy + 44, lerp(0, 68, p2), 10, 2, '#31354c', null, 0);
    drawTag(ctx, cx, cy - 72, '无名无姓', '#52566e', '#fff', 11);
    drawStamp(ctx, cx + 92, cy - 46, '隐姓埋名', '#6d748b', p3, -0.1);
  },

  // 98. goad: pointed prod nudging hesitant figure with orange sparks into a sudden sprint
  'goad'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Ground line
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 52); ctx.lineTo(cx + 150, cy + 52); ctx.stroke();
    // Pointed goading spear/prod thrusting from left
    const prodX = lerp(cx - 138, cx - 42, easeOut(seg(t, 0.22, 0.45)));
    drawArrow(ctx, prodX - 58, cy + 8, prodX, cy + 8, '#d46c42', 4.5, 13);
    // Electric spark burst at contact point
    if (p2 > 0.1 && p2 < 0.65) drawSparkle(ctx, cx - 34, cy + 8, 14, '#edaa44', t * 18);
    // Hesitant figure jolting forward into a sprint on right
    const runP = easeOut(seg(t, 0.36, 0.72));
    const px = lerp(cx - 14, cx + 104, runP);
    ctx.save(); ctx.translate(px, cy + 18); ctx.rotate(0.24 * runP);
    drawPerson(ctx, 0, 0, 0.95 * p1, '#31354c', { leftArm: -0.6 * runP, rightArm: 0.7 * runP });
    ctx.restore();
    // Speed lines trailing behind runner
    if (runP > 0.2) {
      ctx.strokeStyle = '#e9874c'; ctx.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(px - 28, cy - 8 + i * 16); ctx.lineTo(px - 54, cy - 8 + i * 16); ctx.stroke();
      }
    }
    drawStamp(ctx, cx - 82, cy - 52, '刺痛驱策', '#d46c42', p3, -0.12);
  },

  // 99. discord: two musical waveforms going out of phase into jagged clashing teeth
  'discord'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Two waveforms: blue smooth wave vs red clashing out-of-phase jagged wave
    ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let x = cx - 138; x <= cx + 138; x += 6) {
      const y = cy - 6 + Math.sin((x - cx) * 0.055 - t * 5) * 24 * p1;
      if (x === cx - 138) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let x = cx - 138; x <= cx + 138; x += 6) {
      const clash = Math.sin((x - cx) * lerp(0.055, 0.14, p2) + p2 * 3.1 + t * 7) * 28 * p1;
      const y = cy - 6 + clash;
      if (x === cx - 138) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Fracture sparks where waves clash in center
    if (p2 > 0.3) {
      drawSparkle(ctx, cx, cy - 6, 15 * p2, '#eb6b6f', t * 14);
      drawCross(ctx, cx, cy - 6, 12 * p2, '#873448', 3.5);
    }
    drawTag(ctx, cx - 78, cy - 68, '声调冲突 · 失和', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 88, cy + 44, '离心不和', '#ce5463', p3, -0.12);
  },

  // 100. nurture: watering can sprinkling droplets onto sprout growing into a blooming flower
  'nurture'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Rich soil mound & cupped caring hands
    ctx.fillStyle = '#895533';
    ctx.beginPath(); ctx.arc(cx, cy + 54, 46, Math.PI, 0); ctx.fill();
    // Tilted watering can on upper left
    ctx.save(); ctx.translate(cx - 82, cy - 32); ctx.rotate(lerp(0, 0.42, p1));
    rrect(ctx, -20, -14, 38, 28, 5, '#79bfd5', '#377997', 2);
    ctx.strokeStyle = '#377997'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(40, -14); ctx.stroke();
    ctx.restore();
    // Blue water droplets falling onto sprout
    if (p1 > 0.5 && p2 < 0.85) {
      ctx.fillStyle = '#56a2bf';
      for (let i = 0; i < 4; i++) {
        const dp = (t * 2.5 + i * 0.25) % 1;
        ctx.beginPath(); ctx.arc(cx - 34 + dp * 28, cy - 26 + dp * 62, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Growing stem, lush leaves & blooming flower
    const stemH = lerp(16, 76, p2);
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 44); ctx.lineTo(cx, cy + 44 - stemH); ctx.stroke();
    if (p2 > 0.25) {
      ctx.fillStyle = '#65ae84';
      ctx.beginPath(); ctx.ellipse(cx - 14, cy + 20 - stemH * 0.3, 14 * p2, 7 * p2, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 14, cy + 16 - stemH * 0.45, 14 * p2, 7 * p2, 0.5, 0, Math.PI * 2); ctx.fill();
    }
    const bloom = easeBack(seg(t, 0.48, 0.78));
    if (bloom > 0.05) {
      ctx.save(); ctx.translate(cx, cy + 44 - stemH); ctx.scale(bloom, bloom);
      ctx.fillStyle = '#f472b6';
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 11, Math.sin(a) * 11, 8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#f3cc64'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    drawStamp(ctx, cx + 92, cy - 42, '悉心培育', '#468c73', p3, -0.1);
  }
});
