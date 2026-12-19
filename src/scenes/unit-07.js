// --- Bespoke Scenes 301-350 ---
Object.assign(SCENES, {
  // 301. persecute — 迫害，折磨：per-(一直)+secut(跟随) 阴影紧追不舍
  'persecute'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 42); ctx.lineTo(cx + 155, cy + 42); ctx.stroke();
    const runnerX = lerp(cx - 40, cx + 105, p2);
    const chaserX = lerp(cx - 125, cx + 48, p2);
    ctx.save(); ctx.globalAlpha = p1;
    for (let i = 0; i < 3; i++) {
      const sx = chaserX - i * 26;
      ctx.fillStyle = `rgba(127,29,29,${0.25 - i * 0.06})`;
      ctx.beginPath(); ctx.ellipse(sx, cy + 42, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    drawPerson(ctx, chaserX, cy + 8, 1.05, '#873448', { armL: -0.4, armR: -1.1 });
    drawArrow(ctx, chaserX + 20, cy + 4, runnerX - 24, cy + 6, '#ce5463', 2.5, 8);
    drawPerson(ctx, runnerX, cy + 12, 0.9, '#41455d', { armL: 0.7, armR: -0.6 });
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const a = -0.5 + i * 0.45, r = 18 + Math.sin(t * 20 + i) * 3;
      ctx.beginPath(); ctx.moveTo(runnerX + Math.cos(a) * 14, cy - 18 + Math.sin(a) * 10);
      ctx.lineTo(runnerX + Math.cos(a) * (r + 8), cy - 22 + Math.sin(a) * 14); ctx.stroke();
    }
    drawTag(ctx, cx - 95, cy - 68, 'per- 一直紧追', '#ffe4df', '#873448', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 52, '迫害折磨', '#ab3d52', 0.8 + 0.2 * p3, -0.08);
  },

  // 302. align — 使排成一行；调准，校准
  'align'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy); ctx.lineTo(cx - 150 + 300 * p1, cy); ctx.stroke();
    ctx.restore();
    const offsets = [-46, 38, -32, 44, -26], rots = [-0.35, 0.42, -0.28, 0.31, -0.22];
    const colors = ['#79bfd5', '#468cae', '#56a2bf', '#377997', '#468cae'];
    for (let i = 0; i < 5; i++) {
      const x = cx - 108 + i * 54, y = cy + lerp(offsets[i], 0, p2);
      const rot = lerp(rots[i], 0, p2);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = p1;
      rrect(ctx, -17, -17, 34, 34, 6, colors[i], '#0c4a6e', 1.8);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (p2 > 0.85) {
      ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 140, cy); ctx.lineTo(cx + 140, cy); ctx.stroke();
      drawSparkle(ctx, cx + 142, cy, 8 * p3, '#65ae84', t * 3);
    }
    drawTag(ctx, cx - 85, cy - 68, '基准线对齐', '#def2f5', '#377997', 11);
    if (p3 > 0.02) drawStamp(ctx, cx + 78, cy - 52, '排齐校准', '#377997', 0.8 + 0.2 * p3, -0.06);
  },

  // 303. prude — 过分正经的人：看到露脚踝就捂眼脸红大惊小怪
  'prude'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧小画框（普通艺术剪影）
    rrect(ctx, cx - 140, cy - 42, 74, 88, 6, '#fff1c8', '#ad6a33', 2);
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 103, cy - 14, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 103, cy - 2); ctx.lineTo(cx - 103, cy + 24);
    ctx.moveTo(cx - 118, cy + 12); ctx.lineTo(cx - 88, cy + 12); ctx.stroke();
    // 右侧过分正经的人：高领、紧绷、脸红、举扇遮眼
    const px = cx + 45, py = cy + 6;
    ctx.fillStyle = '#31354c';
    ctx.beginPath(); ctx.moveTo(px - 28, py + 45); ctx.lineTo(px - 18, py - 8); ctx.lineTo(px + 18, py - 8); ctx.lineTo(px + 28, py + 45); ctx.closePath(); ctx.fill();
    rrect(ctx, px - 12, py - 18, 24, 14, 3, '#f8fafc', '#41455d', 1.5);
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(px, py - 34, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = `rgba(239,68,68,${0.15 + 0.65 * p2})`;
    ctx.beginPath(); ctx.arc(px - 9, py - 30, 5, 0, Math.PI * 2); ctx.arc(px + 9, py - 30, 5, 0, Math.PI * 2); ctx.fill();
    // 遮眼折扇随 p2 抬起
    const fanY = lerp(py + 12, py - 36, p2);
    ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.moveTo(px - 16, fanY + 12);
    ctx.arc(px - 16, fanY + 12, 26, -Math.PI * 0.95, -Math.PI * 0.25); ctx.closePath(); ctx.fill();
    if (p2 > 0.35) drawTag(ctx, px + 56, cy - 66, '有伤风化!', '#ffe4df', '#ab3d52', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 10, cy + 44, '过分正经', '#855fa0', 0.8 + 0.2 * p3, -0.05);
  },

  // 304. dupe — 欺骗/受骗者 + 复制品：真钻被掉包成假复制品
  'dupe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    const drawGem = (x, y, fill, stroke) => {
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, y - 22); ctx.lineTo(x + 22, y - 4); ctx.lineTo(x, y + 22); ctx.lineTo(x - 22, y - 4); ctx.closePath();
      ctx.fill(); ctx.stroke();
    };
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧真品 -> 移走，右侧复制品克隆出现
    const realX = lerp(cx - 75, cx - 125, p2);
    const fakeX = lerp(cx - 75, cx + 15, p2);
    drawGem(realX, cy - 8, '#79bfd5', '#468cae');
    drawTag(ctx, realX, cy + 28, '真品', '#def2f5', '#377997', 10);
    if (p2 > 0.05) {
      ctx.save(); ctx.globalAlpha = p2;
      drawGem(fakeX, cy - 8, '#bae6fd', '#6d748b');
      drawTag(ctx, fakeX, cy + 28, '复制品', '#f5f4f6', '#52566e', 10);
      ctx.restore();
    }
    drawArrow(ctx, fakeX + 28, cy - 8, cx + 78, cy - 8, '#edaa44', 2.2, 7);
    drawPerson(ctx, cx + 108, cy + 2, 0.95, '#52566e', { armL: -0.7 });
    if (p2 > 0.55) drawTag(ctx, cx + 108, cy - 52, '上当了!', '#fff1c8', '#ad6a33', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 15, cy - 64, '欺骗/仿品', '#ce8837', 0.8 + 0.2 * p3, -0.06);
  },

  // 305. ethereal — 轻巧精致的；天国的；非物质的：羽毛化作光尘升入云霄
  'ethereal'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    const grad = ctx.createRadialGradient(cx, cy - 10, 8, cx, cy - 10, 115);
    grad.addColorStop(0, 'rgba(196,181,253,0.55)'); grad.addColorStop(1, 'rgba(196,181,253,0)');
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(cx, cy - 10, 115, 0, Math.PI * 2); ctx.fill();
    // 飘浮上升的轻盈羽毛
    const fy = lerp(cy + 36, cy - 26, p2) + Math.sin(t * 7) * 4;
    const fx = cx + Math.sin(p2 * Math.PI * 2) * 18;
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(-0.35 + Math.sin(t * 5) * 0.1);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.strokeStyle = '#8b5cf6'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 0, 44, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(44, 0); ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + t * 1.4, rx = cx + Math.cos(a) * (48 + i * 10), ry = cy - 10 + Math.sin(a) * 38 - p2 * 18;
      drawSparkle(ctx, rx, ry, 4 + (i % 3) * 2, i % 2 ? '#a78bfa' : '#79bfd5', t * 2 + i);
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy + 36, '空灵飘逸', '#8560b2', 0.8 + 0.2 * p3, -0.07);
  },

  // 306. grieve — （使）感到悲伤：心头压巨石+蓝雨滴落
  'grieve'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 沉重乌云
    ctx.fillStyle = '#6d748b';
    ctx.beginPath(); ctx.arc(cx - 28, cy - 62, 22, 0, Math.PI * 2); ctx.arc(cx, cy - 68, 28, 0, Math.PI * 2); ctx.arc(cx + 30, cy - 62, 20, 0, Math.PI * 2); ctx.fill();
    // 坠落的沉重石块压向心形
    const stoneY = lerp(cy - 54, cy - 6, p2);
    rrect(ctx, cx - 34, stoneY - 18, 68, 30, 6, '#41455d', '#25283e', 2);
    ctx.fillStyle = '#e6e8f0'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('grav 沉重', cx, stoneY + 1);
    // 受压下沉的心
    const heartY = cy + 28 + p2 * 10;
    ctx.fillStyle = '#3b82f6';
    ctx.beginPath(); ctx.moveTo(cx, heartY + 22);
    ctx.bezierCurveTo(cx - 34, heartY + 2, cx - 28, heartY - 22, cx, heartY - 6);
    ctx.bezierCurveTo(cx + 28, heartY - 22, cx + 34, heartY + 2, cx, heartY + 22); ctx.fill();
    // 泪滴飘落
    ctx.fillStyle = '#60a5fa';
    for (let i = 0; i < 5; i++) {
      const dx = cx - 44 + i * 22, dy = cy - 36 + ((t * 90 + i * 23) % 80);
      ctx.beginPath(); ctx.ellipse(dx, dy, 2.5, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 42, '深感悲痛', '#3e659d', 0.8 + 0.2 * p3, 0.07);
  },

  // 307. impetuous — 冲动的，猛烈的：不顾警示红灯直接撞破护栏
  'impetuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 警示栏杆（在 cx + 10）
    const broken = clamp01((p2 - 0.45) / 0.35);
    ctx.save(); ctx.translate(cx + 12, cy + 40); ctx.rotate(broken * 1.15);
    rrect(ctx, -5, -72, 10, 72, 3, '#eb6b6f', '#7f1d1d', 1.6);
    ctx.restore();
    drawTag(ctx, cx + 12, cy - 52, 'STOP', '#ffe4df', '#ce5463', 11);
    // 猛冲的火箭箭头/冲锋体
    const ox = lerp(cx - 135, cx + 95, p2);
    for (let i = 1; i <= 4; i++) {
      ctx.strokeStyle = `rgba(249,115,22,${0.65 - i * 0.13})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox - 24 - i * 14, cy + (i % 2 ? -8 : 8)); ctx.lineTo(ox - 10, cy + (i % 2 ? -8 : 8)); ctx.stroke();
    }
    ctx.fillStyle = '#d46c42'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ox + 26, cy); ctx.lineTo(ox - 16, cy - 18); ctx.lineTo(ox - 8, cy); ctx.lineTo(ox - 16, cy + 18); ctx.closePath();
    ctx.fill(); ctx.stroke();
    if (broken > 0.1) {
      for (let i = 0; i < 4; i++) drawSparkle(ctx, cx + 22 + broken * (18 + i * 9), cy - 14 + i * 10, 6 * (1 - broken * 0.4), '#edaa44', i + t * 5);
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 72, cy - 56, '冲动猛烈', '#ad5639', 0.8 + 0.2 * p3, -0.08);
  },

  // 308. luminary — 杰出人物：如太阳星辰般发光领航的泰斗
  'luminary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 辐射光芒
    const rayR = lerp(30, 88, p2);
    const g = ctx.createRadialGradient(cx, cy - 16, 6, cx, cy - 16, rayR);
    g.addColorStop(0, 'rgba(250,204,21,0.75)'); g.addColorStop(1, 'rgba(250,204,21,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 16, rayR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + t * 0.8;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 28, cy - 16 + Math.sin(a) * 28);
      ctx.lineTo(cx + Math.cos(a) * (36 + 26 * p2), cy - 16 + Math.sin(a) * (36 + 26 * p2)); ctx.stroke();
    }
    // 台座与核心杰出人物，周围仰望的小人物
    rrect(ctx, cx - 28, cy + 20, 56, 24, 4, '#fff1c8', '#ce8837', 1.8);
    drawPerson(ctx, cx, cy - 12, 1.05, '#ad6a33', { armL: -0.6, armR: -0.6 });
    drawPerson(ctx, cx - 92, cy + 16, 0.72, '#98a1b9');
    drawPerson(ctx, cx + 92, cy + 16, 0.72, '#98a1b9');
    drawSparkle(ctx, cx, cy - 58, 10 * p2, '#eab308', t * 2);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 54, '杰出泰斗', '#ad6a33', 0.8 + 0.2 * p3, -0.06);
  },

  // 309. scuff — 磨损；脚步拖沓：皮鞋贴粗糙地面拖行留下刮痕
  'scuff'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 粗糙地板
    rrect(ctx, cx - 150, cy + 24, 300, 26, 4, '#e6e8f0', '#98a1b9', 1.5);
    const sx = lerp(cx - 105, cx + 65, p2);
    // 拖行留下的深色磨损刮痕
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 110, cy + 28 + i * 5); ctx.lineTo(sx - 10, cy + 28 + i * 5); ctx.stroke();
    }
    // 拖沓前进的皮鞋
    ctx.fillStyle = '#714731'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx - 34, cy + 22); ctx.lineTo(sx - 34, cy - 12); ctx.lineTo(sx - 4, cy - 12);
    ctx.quadraticCurveTo(sx + 18, cy - 6, sx + 34, cy + 10); ctx.lineTo(sx + 34, cy + 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 鞋头擦花斑纹与飞溅碎屑
    if (p2 > 0.2) {
      ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(sx + 14, cy + 6); ctx.lineTo(sx + 26, cy + 16);
      ctx.moveTo(sx + 18, cy + 4); ctx.lineTo(sx + 29, cy + 12); ctx.stroke();
      ctx.fillStyle = '#98a1b9';
      for (let i = 0; i < 4; i++) ctx.fillRect(sx - 20 - i * 8, cy + 16 - (i % 2) * 5, 3, 3);
    }
    drawTag(ctx, cx - 88, cy - 58, '拖脚蹭地→磨损', '#fff1c8', '#895533', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 52, '磨损拖沓', '#714731', 0.8 + 0.2 * p3, 0.06);
  },

  // 310. noisome — 有害的，恶臭的：毒液池冒绿色恶臭毒气（标注 ≠noise）
  'noisome'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 绿色污浊毒液池
    ctx.fillStyle = '#65a30d'; ctx.strokeStyle = '#365314'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx - 28, cy + 36, 78, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 袅袅上升的波浪恶臭毒气
    ctx.strokeStyle = '#84cc16'; ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const bx = cx - 68 + i * 26, topY = lerp(cy + 20, cy - 62, p2);
      ctx.beginPath();
      for (let y = cy + 22; y >= topY; y -= 6) {
        const x = bx + Math.sin(y * 0.12 + t * 8 + i) * 7;
        if (y === cy + 22) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    // 毒气气泡
    ctx.fillStyle = '#bef264';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(cx - 55 + i * 28, cy + 32 - ((t * 30 + i * 11) % 14), 4, 0, Math.PI * 2); ctx.fill();
    }
    // 右侧人物后退捂鼻
    drawPerson(ctx, cx + 88 + p2 * 16, cy + 12, 0.92, '#52566e', { armL: -1.2 });
    drawTag(ctx, cx - 95, cy - 68, '≠ noise(噪音)', '#ecfccb', '#3f6212', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 78, cy - 56, '有毒恶臭', '#4d7c0f', 0.8 + 0.2 * p3, -0.07);
  },

  // 311. supersede — 取代，替代：super(在上面)+sede(坐) 新版坐到旧版之上
  'supersede'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 旧版 v1.0 逐渐下沉退暗
    const oldY = lerp(cy - 8, cy + 28, p2), oldX = lerp(cx, cx - 58, p2);
    ctx.save(); ctx.globalAlpha = lerp(1, 0.42, p2);
    rrect(ctx, oldX - 52, oldY - 22, 104, 44, 8, '#ced5e2', '#6d748b', 2);
    ctx.fillStyle = '#52566e'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('OLD v1.0', oldX, oldY + 5);
    if (p2 > 0.6) drawCross(ctx, oldX + 36, oldY, 10, '#eb6b6f', 2.2);
    ctx.restore();
    // 新版 v2.0 从上方降落稳坐其上
    const newY = lerp(cy - 78, cy - 12, easeBack(p2));
    rrect(ctx, cx - 58, newY - 24, 116, 48, 8, '#517baa', '#1e3a8a', 2.2);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('NEW v2.0', cx, newY + 5);
    drawArrow(ctx, cx, cy - 66, cx, newY - 28, '#3b82f6', 2, 7);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy + 36, '取代替代', '#3e659d', 0.8 + 0.2 * p3, -0.06);
  },

  // 312. stupor — 迟钝，麻痹，无知觉：头顶暂停符号与昏沉螺旋，感官离线
  'stupor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 呆坐人影
    ctx.fillStyle = '#98a1b9';
    rrect(ctx, cx - 32, cy + 8, 64, 42, 14, '#ced5e2', '#6d748b', 2);
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy - 18, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 螺旋迷糊双眼
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 1.6;
    for (const ex of [cx - 10, cx + 10]) {
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 3.5; a += 0.3) {
        const r = a * 0.75;
        const px = ex + Math.cos(a + t * 3) * r, py = cy - 20 + Math.sin(a + t * 3) * r;
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    // 头顶“暂停 ||”状态框逐渐暗淡
    const pauseAlpha = p2;
    rrect(ctx, cx - 22, cy - 76, 44, 24, 6, `rgba(100,116,139,${0.25 + 0.65 * pauseAlpha})`, '#52566e', 1.6);
    ctx.fillStyle = '#fff'; ctx.fillRect(cx - 7, cy - 70, 5, 12); ctx.fillRect(cx + 2, cy - 70, 5, 12);
    drawTag(ctx, cx - 96, cy - 28, '感官宕机', '#f5f4f6', '#52566e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 28, '昏沉麻痹', '#52566e', 0.8 + 0.2 * p3, 0.07);
  },

  // 313. explicate — 解释，说明：ex(向外)+plic(折叠) 将折叠纸扇/折页层层摊平
  'explicate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 4段折叠纸页随 p2 向左右完全展开摊平
    const segW = lerp(18, 66, p2), zig = lerp(16, 0, p2);
    const startX = cx - segW * 2;
    for (let i = 0; i < 4; i++) {
      const x1 = startX + i * segW, x2 = x1 + segW;
      const y1 = cy - 32 + (i % 2 ? zig : -zig), y2 = cy - 32 + (i % 2 ? -zig : zig);
      ctx.fillStyle = i % 2 ? '#eff6ff' : '#e0ecf7'; ctx.strokeStyle = '#517baa'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x2, y2 + 76); ctx.lineTo(x1, y1 + 76); ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (p2 > 0.45) {
        ctx.strokeStyle = `rgba(30,64,175,${(p2 - 0.45) / 0.55})`; ctx.lineWidth = 2;
        for (let l = 0; l < 3; l++) {
          ctx.beginPath(); ctx.moveTo(x1 + 8, y1 + 20 + l * 18); ctx.lineTo(x2 - 8, y2 + 20 + l * 18); ctx.stroke();
        }
      }
    }
    drawArrow(ctx, cx - 30, cy - 58, cx - 115, cy - 58, '#517baa', 2, 7);
    drawArrow(ctx, cx + 30, cy - 58, cx + 115, cy - 58, '#517baa', 2, 7);
    drawTag(ctx, cx, cy - 72, 'ex-展开 plic-褶皱', '#e0ecf7', '#3b5684', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy + 44, '详细阐释', '#3e659d', 0.8 + 0.2 * p3, -0.05);
  },

  // 314. dismay — 使失去勇气；使不安：dis(剥夺)+may(力量) 能量盾裂开、勇气条骤降
  'dismay'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧勇气能量柱骤降
    rrect(ctx, cx - 125, cy - 52, 26, 94, 6, '#f5f4f6', '#52566e', 2);
    const fillH = lerp(86, 12, p2);
    rrect(ctx, cx - 121, cy + 38 - fillH, 18, fillH, 4, p2 < 0.5 ? '#65ae84' : '#eb6b6f');
    drawTag(ctx, cx - 112, cy - 68, '勇气/力量', '#f5f4f6', '#41455d', 10);
    // 中央盾牌出现裂缝并错开
    const gap = p2 * 10;
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - gap, cy - 42); ctx.lineTo(cx - 38 - gap, cy - 26); ctx.lineTo(cx - 30 - gap, cy + 20); ctx.lineTo(cx - gap, cy + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + gap, cy - 42); ctx.lineTo(cx + 38 + gap, cy - 26); ctx.lineTo(cx + 30 + gap, cy + 20); ctx.lineTo(cx + gap, cy + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 右侧惊愕垂头人物
    drawPerson(ctx, cx + 92, cy + 8, 0.95, '#52566e', { armL: 0.4, armR: 0.4 });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 76, cy - 54, '沮丧惊愕', '#ab3d52', 0.8 + 0.2 * p3, -0.07);
  },

  // 315. drawl — 慢吞吞地说：语音气泡像拉面一样被缓慢拉长
  'drawl'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    drawPerson(ctx, cx - 115, cy + 12, 0.95, '#41455d');
    // 被拉长的对话气泡
    const bw = lerp(58, 206, p2);
    rrect(ctx, cx - 78, cy - 34, bw, 46, 16, '#fff1c8', '#ce8837', 2);
    // 拖长的低频舒缓声波
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= bw - 24; x += 4) {
      const y = cy - 11 + Math.sin(x * lerp(0.24, 0.07, p2) - t * 3) * 10;
      if (x === 0) ctx.moveTo(cx - 66 + x, y); else ctx.lineTo(cx - 66 + x, y);
    }
    ctx.stroke();
    // 蜗牛小图标提示慢速
    const sx = lerp(cx - 50, cx + 60, p2);
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(sx, cy + 38, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#895533'; ctx.fillRect(sx - 12, cy + 44, 28, 6);
    drawTag(ctx, cx + 10, cy - 62, 'draw 拉长语调', '#fff1c8', '#895533', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy + 38, '慢吞吞说', '#ad6a33', 0.8 + 0.2 * p3, -0.05);
  },

  // 316. cognizant — 知道的，意识到的：清醒明察之眼雷达扫描并锁定事实
  'cognizant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 扫描扇形光束
    const ang = lerp(-0.7, 0.45, p2);
    ctx.fillStyle = 'rgba(14,165,233,0.18)';
    ctx.beginPath(); ctx.moveTo(cx - 70, cy); ctx.arc(cx - 70, cy, 165, ang - 0.28, ang + 0.28); ctx.closePath(); ctx.fill();
    // 左侧清醒的明眸
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx - 115, cy); ctx.quadraticCurveTo(cx - 70, cy - 32, cx - 25, cy);
    ctx.quadraticCurveTo(cx - 70, cy + 32, cx - 115, cy); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#377997'; ctx.beginPath(); ctx.arc(cx - 70 + Math.cos(ang) * 7, cy + Math.sin(ang) * 6, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx - 67, cy - 3, 3.5, 0, Math.PI * 2); ctx.fill();
    // 右侧被清晰识别的3个风险/事实节点
    const pts = [[cx + 55, cy - 42], [cx + 88, cy + 4], [cx + 46, cy + 40]];
    pts.forEach(([px, py], i) => {
      const lit = p2 > i * 0.28 + 0.15;
      ctx.fillStyle = lit ? '#65ae84' : '#ced5e2';
      ctx.beginPath(); ctx.arc(px, py, lit ? 10 : 7, 0, Math.PI * 2); ctx.fill();
      if (lit) drawSparkle(ctx, px + 14, py - 10, 5, '#56a2bf', t * 3 + i);
    });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 64, cy - 58, '清晰意识到', '#377997', 0.8 + 0.2 * p3, -0.06);
  },

  // 317. perilous — 危险的：悬崖间摇晃的独木窄桥+下方尖石与闪电
  'perilous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左右峭壁
    ctx.fillStyle = '#52566e';
    ctx.beginPath(); ctx.moveTo(cx - 160, cy + 62); ctx.lineTo(cx - 160, cy + 4); ctx.lineTo(cx - 82, cy + 4); ctx.lineTo(cx - 95, cy + 62); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 160, cy + 62); ctx.lineTo(cx + 160, cy + 4); ctx.lineTo(cx + 82, cy + 4); ctx.lineTo(cx + 95, cy + 62); ctx.closePath(); ctx.fill();
    // 深渊尖石
    ctx.fillStyle = '#41455d';
    for (let i = 0; i < 5; i++) {
      const rx = cx - 64 + i * 32;
      ctx.beginPath(); ctx.moveTo(rx - 14, cy + 62); ctx.lineTo(rx, cy + 32 + (i % 2) * 8); ctx.lineTo(rx + 14, cy + 62); ctx.closePath(); ctx.fill();
    }
    // 摇晃的窄桥与行走者
    const sag = Math.sin(t * 14) * 5 * p2;
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 84, cy + 4); ctx.quadraticCurveTo(cx, cy + 16 + sag, cx + 84, cy + 4); ctx.stroke();
    const wx = lerp(cx - 68, cx + 18, p2), wy = cy - 16 + sag * 0.7;
    drawPerson(ctx, wx, wy, 0.78, '#ce5463', { armL: -0.9, armR: -0.9 });
    // 上方警示三角
    ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 82); ctx.lineTo(cx - 18, cy - 50); ctx.lineTo(cx + 18, cy - 50); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ce5463'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', cx, cy - 56);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 86, cy - 56, '危机四伏', '#ab3d52', 0.8 + 0.2 * p3, 0.07);
  },

  // 318. twig — 了解（熟词僻义）：抓住一根小树枝线索，灯泡豁然点亮
  'twig'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧小树枝 (twig) 化作线索箭头
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 135, cy + 28); ctx.quadraticCurveTo(cx - 82, cy + 8, cx - 38, cy - 22); ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 88, cy + 8); ctx.lineTo(cx - 102, cy - 16); ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.ellipse(cx - 34, cy - 26, 10, 5, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx - 105, cy - 20, 8, 4, -0.9, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 90, cy + 46, 'n.小树枝(线索)', '#dcfce7', '#166534', 10);
    // 右侧人物头顶灯泡瞬间点亮
    drawArrow(ctx, cx - 20, cy - 6, cx + 32, cy - 6, '#edaa44', 2.2, 7);
    drawPerson(ctx, cx + 72, cy + 18, 0.9, '#41455d');
    drawLightbulb(ctx, cx + 72, cy - 42, 0.95, p2);
    if (p2 > 0.6) drawSparkle(ctx, cx + 106, cy - 58, 8 * p2, '#eab308', t * 3);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 10, cy - 64, '豁然明白', '#ca8a04', 0.8 + 0.2 * p3, -0.06);
  },

  // 319. prologue — 序言：正文前翻开的“序幕/开场白”首页与舞台帷幕
  'prologue'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 打开的厚书：左页为高亮的序言，右页为尚未展开的第1章
    rrect(ctx, cx - 118, cy - 46, 236, 98, 6, '#714731', '#451a03', 2);
    rrect(ctx, cx - 110, cy - 40, 108, 86, 3, '#fef9c3', '#ca8a04', 1.6);
    rrect(ctx, cx + 2, cy - 40, 108, 86, 3, '#f8fafc', '#ced5e2', 1.5);
    // 左页文字逐行显现
    ctx.fillStyle = '#ad6a33'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('PROLOGUE', cx - 56, cy - 20);
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const len = clamp01((p2 - i * 0.16) / 0.25) * 74;
      if (len > 0) { ctx.beginPath(); ctx.moveTo(cx - 94, cy - 4 + i * 12); ctx.lineTo(cx - 94 + len, cy - 4 + i * 12); ctx.stroke(); }
    }
    ctx.fillStyle = '#98a1b9'; ctx.font = '11px sans-serif'; ctx.fillText('Chapter 1 ...', cx + 56, cy + 4);
    drawArrow(ctx, cx - 56, cy - 66, cx - 56, cy - 44, '#ce8837', 2.2, 7);
    drawTag(ctx, cx - 56, cy - 78, '正文之前(pro-)', '#fff1c8', '#895533', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 68, cy - 60, '开场序言', '#ad6a33', 0.8 + 0.2 * p3, 0.06);
  },

  // 320. loquacious — 话多的：一人滔滔不绝涌出满屏对话气泡，听众招架不住
  'loquacious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    drawPerson(ctx, cx - 108, cy + 16, 0.95, '#468cae', { armR: -0.9 + Math.sin(t * 16) * 0.25 });
    drawPerson(ctx, cx + 115, cy + 16, 0.9, '#6d748b', { armL: -1.1 });
    // 源源不断涌出的气泡群
    const bubbles = [
      [-62, -26, 46, 22, 'blah..'], [-18, -54, 54, 24, 'and then'], [32, -30, 48, 22, 'also!'],
      [-36, 4, 52, 22, 'listen'], [22, 6, 56, 22, 'blah blah'], [-6, -24, 44, 20, 'wait!']
    ];
    bubbles.forEach(([bx, by, bw, bh, txt], i) => {
      const k = clamp01((p2 - i * 0.11) / 0.25);
      if (k <= 0) return;
      ctx.save(); ctx.translate(cx + bx, cy + by); ctx.scale(easeBack(k), easeBack(k));
      rrect(ctx, -bw / 2, -bh / 2, bw, bh, 10, i % 2 ? '#def2f5' : '#bae6fd', '#468cae', 1.5);
      ctx.fillStyle = '#377997'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(txt, 0, 3);
      ctx.restore();
    });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 62, '滔滔不绝', '#377997', 0.8 + 0.2 * p3, 0.07);
  },

  // 321. peel — 剥去...的皮；脱去衣服：香蕉皮向两侧卷曲剥开露出果肉
  'peel'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 内部淡黄果肉
    rrect(ctx, cx - 16, cy - 54, 32, 96, 15, '#fef9c3', '#ca8a04', 1.8);
    // 左瓣剥开的果皮
    ctx.fillStyle = '#f3cc64'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2;
    ctx.save(); ctx.translate(cx - 14, cy + 14); ctx.rotate(-p2 * 1.15);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-18, -32, 0, -68); ctx.quadraticCurveTo(10, -32, 12, 0); ctx.closePath();
    ctx.fill(); ctx.stroke(); ctx.restore();
    // 右瓣剥开的果皮
    ctx.save(); ctx.translate(cx + 14, cy + 14); ctx.rotate(p2 * 1.15);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(18, -32, 0, -68); ctx.quadraticCurveTo(-10, -32, -12, 0); ctx.closePath();
    ctx.fill(); ctx.stroke(); ctx.restore();
    // 底座果蒂
    rrect(ctx, cx - 18, cy + 12, 36, 34, 8, '#eab308', '#a16207', 2);
    if (p2 > 0.3) {
      drawArrow(ctx, cx - 32, cy - 36, cx - 72, cy + 4, '#ca8a04', 2, 7);
      drawArrow(ctx, cx + 32, cy - 36, cx + 72, cy + 4, '#ca8a04', 2, 7);
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 48, '剥皮脱衣', '#a16207', 0.8 + 0.2 * p3, -0.06);
  },

  // 322. jot — 简要记录：铅笔在袖珍便签上飞快写下3条短笔记
  'jot'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 黄色袖珍便签纸
    rrect(ctx, cx - 74, cy - 58, 124, 114, 6, '#fef08a', '#ca8a04', 2);
    ctx.fillStyle = '#eab308'; ctx.fillRect(cx - 74, cy - 58, 124, 16);
    // 3行快速手写短线
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    const lines = [68, 84, 52];
    let penX = cx - 54, penY = cy - 22;
    lines.forEach((len, i) => {
      const k = clamp01((p2 - i * 0.3) / 0.3);
      if (k > 0) {
        const y = cy - 22 + i * 24;
        ctx.beginPath(); ctx.moveTo(cx - 54, y); ctx.lineTo(cx - 54 + len * k, y); ctx.stroke();
        penX = cx - 54 + len * k; penY = y;
      }
    });
    // 倾斜的铅笔随书写移动
    ctx.save(); ctx.translate(penX, penY); ctx.rotate(-0.65);
    rrect(ctx, 4, -5, 58, 10, 2, '#e9874c', '#9a3412', 1.5);
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.moveTo(4, -5); ctx.lineTo(-8, 0); ctx.lineTo(4, 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#31354c'; ctx.beginPath(); ctx.arc(-7, 0, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 92, cy - 42, '简要速记', '#ad6a33', 0.8 + 0.2 * p3, 0.08);
  },

  // 323. evict — 赶出，逐出：房屋门口贴驱逐令，房客与行李被推出门外
  'evict'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧房屋轮廓与大门
    rrect(ctx, cx - 142, cy - 32, 96, 82, 4, '#f5f4f6', '#52566e', 2);
    ctx.fillStyle = '#ce5463';
    ctx.beginPath(); ctx.moveTo(cx - 152, cy - 32); ctx.lineTo(cx - 94, cy - 72); ctx.lineTo(cx - 36, cy - 32); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 80, cy - 6, 30, 56, 2, '#98a1b9', '#41455d', 1.8);
    // 门上红色驱逐通知
    rrect(ctx, cx - 76, cy + 4, 22, 16, 2, '#ffe4df', '#ce5463', 1.2);
    // 房客和纸箱被赶出向右移动
    const tx = lerp(cx - 24, cx + 92, p2);
    drawArrow(ctx, cx - 42, cy + 16, tx - 26, cy + 16, '#ce5463', 2.8, 8);
    drawPerson(ctx, tx, cy + 12, 0.9, '#41455d');
    rrect(ctx, tx + 18, cy + 24, 24, 22, 3, '#ce8837', '#714731', 1.6);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 74, cy - 56, '强制逐出', '#ab3d52', 0.8 + 0.2 * p3, -0.07);
  },

  // 324. prosaic — 单调的，常见的：色彩与星星褪去，变成灰白单调的横格流水账
  'prosaic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧残余诗意星星渐隐
    ctx.save(); ctx.globalAlpha = 1 - p2 * 0.85;
    drawSparkle(ctx, cx - 108, cy - 34, 14, '#d8759c', t * 2);
    drawSparkle(ctx, cx - 84, cy + 20, 10, '#8b5cf6', -t * 2);
    drawTag(ctx, cx - 105, cy - 64, '诗意', '#fce7f3', '#be185d', 10);
    ctx.restore();
    // 中右：平铺直叙的灰白单调散文表格纸
    rrect(ctx, cx - 48, cy - 54, 168, 108, 6, '#f8fafc', '#98a1b9', 2);
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const y = cy - 36 + i * 16;
      const wLine = lerp(40 + (i % 3) * 28, 136, p2);
      ctx.beginPath(); ctx.moveTo(cx - 32, y); ctx.lineTo(cx - 32 + wLine, y); ctx.stroke();
    }
    drawTag(ctx, cx + 36, cy - 68, 'prose 平淡流水账', '#f5f4f6', '#52566e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 76, cy + 40, '平淡单调', '#6d748b', 0.8 + 0.2 * p3, -0.05);
  },

  // 325. euphonious — 悦耳的：五线谱上和谐柔美的金色声波与跳动音符
  'euphonious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 五线谱
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 1.2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 145, cy + i * 11); ctx.lineTo(cx + 145, cy + i * 11); ctx.stroke();
    }
    // 和谐金色正弦乐声波
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let x = -135; x <= -135 + 270 * p2; x += 4) {
      const y = cy + Math.sin(x * 0.045 - t * 5) * 18;
      if (x === -135) ctx.moveTo(cx + x, y); else ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    // 跳动的音符
    const notes = [[-85, 8], [-32, -12], [24, 4], [78, -14]];
    notes.forEach(([nx, ny], i) => {
      if (p2 < i * 0.2) return;
      const bob = Math.sin(t * 6 + i) * 4;
      ctx.fillStyle = '#56a2bf';
      ctx.beginPath(); ctx.ellipse(cx + nx, cy + ny + bob, 7, 5, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx + nx + 6, cy + ny + bob); ctx.lineTo(cx + nx + 6, cy + ny - 26 + bob); ctx.stroke();
      drawSparkle(ctx, cx + nx + 14, cy + ny - 24 + bob, 4, '#edaa44', t * 3 + i);
    });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 58, '悦耳动听', '#468cae', 0.8 + 0.2 * p3, -0.06);
  },

  // 326. banish — 驱逐出境：城堡国界外立起禁令牌，人被放逐到边境之外
  'banish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧城墙与国界线
    rrect(ctx, cx - 150, cy - 28, 72, 76, 3, '#ced5e2', '#52566e', 2);
    for (let i = 0; i < 4; i++) ctx.fillRect(cx - 148 + i * 18, cy - 38, 12, 10);
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 32, cy - 72); ctx.lineTo(cx - 32, cy + 56); ctx.stroke();
    ctx.restore();
    // 红色禁令标志 (ban)
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 32, cy - 42, 14, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 42, cy - 52); ctx.lineTo(cx - 22, cy - 32); ctx.stroke();
    // 人物被驱逐跨越国界远去
    const px = lerp(cx - 58, cx + 112, p2);
    drawArrow(ctx, cx - 14, cy + 12, px - 22, cy + 12, '#ce5463', 2.4, 8);
    drawPerson(ctx, px, cy + 12, lerp(0.95, 0.72, p2), '#6d748b');
    drawTag(ctx, cx + 68, cy + 48, '境外流放', '#ffe4df', '#873448', 10);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 72, cy - 56, '驱逐出境', '#ab3d52', 0.8 + 0.2 * p3, 0.06);
  },

  // 327. hack — 乱砍开辟；雇佣文人；搞定/忍受：重刃劈开荆棘丛开辟通道
  'hack'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 茂密荆棘丛随劈砍向左右分开露出中间道路
    const spread = p2 * 56;
    ctx.fillStyle = '#4f8658'; ctx.strokeStyle = '#14532d'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.arc(cx - 18 - spread - i * 14, cy - 22 + i * 16, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 18 + spread + i * 14, cy - 22 + i * 16, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // 开辟出的道路
    if (p2 > 0.2) {
      ctx.fillStyle = '#fde68a';
      ctx.beginPath(); ctx.moveTo(cx - 14 * p2, cy - 42); ctx.lineTo(cx + 14 * p2, cy - 42);
      ctx.lineTo(cx + 42 * p2, cy + 52); ctx.lineTo(cx - 42 * p2, cy + 52); ctx.closePath(); ctx.fill();
    }
    // 挥舞劈砍的柴刀
    const swing = Math.sin(p2 * Math.PI * 4) * 0.7;
    ctx.save(); ctx.translate(cx - 6, cy + 16); ctx.rotate(-0.4 + swing);
    rrect(ctx, -4, -52, 12, 42, 3, '#ced5e2', '#41455d', 1.8);
    rrect(ctx, -3, -10, 8, 22, 2, '#895533', '#451a03', 1.5);
    ctx.restore();
    drawTag(ctx, cx - 94, cy - 66, '劈砍开辟/雇佣文人', '#dcfce7', '#166534', 10);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 54, '乱砍开辟', '#4f8658', 0.8 + 0.2 * p3, -0.07);
  },

  // 328. hodgepodge — 大杂烩：齿轮、胡萝卜、时钟、音符全倒进摇晃大炖锅
  'hodgepodge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    const shake = Math.sin(t * 22) * 3 * p2;
    // 飞入锅里的风马牛不相及物件
    const items = [[-78, -68, '#eb6b6f'], [-26, -78, '#3b82f6'], [32, -74, '#edaa44'], [80, -64, '#65ae84']];
    items.forEach(([ix, iy, col], i) => {
      const k = clamp01((p2 - i * 0.12) / 0.45);
      const x = lerp(cx + ix, cx + (i - 1.5) * 18, k), y = lerp(cy + iy, cy + 8, k);
      if (i === 0) drawGear(ctx, x, y, 10, 6, t * 4, col, '#7f1d1d');
      else if (i === 1) rrect(ctx, x - 9, y - 9, 18, 18, 4, col, '#1e3a8a', 1.5);
      else if (i === 2) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.lineTo(x + 11, y + 9); ctx.lineTo(x - 11, y + 9); ctx.closePath(); ctx.fill(); }
      else { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill(); }
    });
    // 摇晃的大炖锅 (hochepot)
    ctx.save(); ctx.translate(cx + shake, cy + 16);
    ctx.fillStyle = '#41455d'; ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, -58, -8, 116, 12, 5, '#52566e', '#25283e', 1.8);
    ctx.restore();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 50, '大杂烩', '#ad6a33', 0.8 + 0.2 * p3, 0.07);
  },

  // 329. specious — 似是而非的，欺骗性的：金光外壳滑开，露出空心虚假内里
  'specious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 内层：空心且打满红叉的虚假核心
    rrect(ctx, cx - 58, cy - 42, 116, 84, 10, '#fef2f2', '#ce5463', 2);
    drawCross(ctx, cx, cy, 22, '#eb6b6f', 3.5);
    drawTag(ctx, cx, cy + 32, '逻辑空洞', '#ffe4df', '#873448', 10);
    // 外层：金光闪闪看似完美的“真理”壳，随 p2 向左滑开露馅
    const slideX = lerp(0, -86, p2);
    ctx.save(); ctx.translate(slideX, 0);
    rrect(ctx, cx - 60, cy - 44, 120, 88, 10, '#fde047', '#ca8a04', 2.4);
    ctx.fillStyle = '#854d0e'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('看似完美', cx, cy + 4);
    drawSparkle(ctx, cx - 44, cy - 30, 7, '#edaa44', t * 3);
    ctx.restore();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 86, cy - 52, '似是而非', '#ab3d52', 0.8 + 0.2 * p3, -0.07);
  },

  // 330. lank — 细长瘦弱的；柔软松弛的：细长茎干与湿发在微风中软塌下垂
  'lank'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 花盆与细长软塌弯曲的茎
    ctx.fillStyle = '#ad6a33';
    ctx.beginPath(); ctx.moveTo(cx - 58, cy + 52); ctx.lineTo(cx - 66, cy + 20); ctx.lineTo(cx - 22, cy + 20); ctx.lineTo(cx - 30, cy + 52); ctx.closePath(); ctx.fill();
    const droop = p2 * 64 + Math.sin(t * 4) * 4;
    ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 44, cy + 20);
    ctx.bezierCurveTo(cx - 44, cy - 68, cx + 12, cy - 72 + droop * 0.4, cx + 32, cy - 46 + droop); ctx.stroke();
    // 下垂叶片
    ctx.fillStyle = '#4ade80';
    ctx.beginPath(); ctx.ellipse(cx + 34, cy - 38 + droop, 14, 5, 1.1, 0, Math.PI * 2); ctx.fill();
    // 右侧软塌垂顺长发轮廓
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const hx = cx + 76 + i * 9;
      ctx.beginPath(); ctx.moveTo(hx, cy - 52); ctx.quadraticCurveTo(hx + p2 * 8, cy - 6, hx + p2 * 4, cy + 38); ctx.stroke();
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 86, cy - 58, '瘦长软塌', '#4f8658', 0.8 + 0.2 * p3, -0.06);
  },

  // 331. charade — 装模作样；动作字谜：聚光灯下举起笑脸假面具，移开后露出冷漠真相
  'charade'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 顶部红色舞台幕布
    ctx.fillStyle = '#873448';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy - 86); ctx.quadraticCurveTo(cx - 75, cy - 46, cx, cy - 86);
    ctx.quadraticCurveTo(cx + 75, cy - 46, cx + 148, cy - 86); ctx.lineTo(cx + 148, cy - 92); ctx.lineTo(cx - 148, cy - 92); ctx.closePath(); ctx.fill();
    // 真实冷漠的脸
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 12, cy + 2, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#41455d'; ctx.fillRect(cx - 24, cy - 6, 8, 3); ctx.fillRect(cx - 4, cy - 6, 8, 3);
    ctx.beginPath(); ctx.moveTo(cx - 22, cy + 14); ctx.lineTo(cx - 2, cy + 14); ctx.stroke();
    // 浮夸笑脸面具随 p2 向右移开
    const mx = cx - 12 + p2 * 76;
    ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(mx, cy + 2, 33, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#854d0e'; ctx.beginPath(); ctx.arc(mx - 11, cy - 6, 3.5, 0, Math.PI * 2); ctx.arc(mx + 11, cy - 6, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#854d0e'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(mx, cy + 4, 14, 0.15, Math.PI - 0.15); ctx.stroke();
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(mx + 22, cy + 26); ctx.lineTo(mx + 42, cy + 54); ctx.stroke();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 92, cy + 44, '装模作样', '#ab3d52', 0.8 + 0.2 * p3, -0.06);
  },

  // 332. asperity — 粗暴；艰苦：锯齿尖刺状的粗暴言辞气泡与寒风冰棱
  'asperity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧人物发出锯齿尖刺状话语
    drawPerson(ctx, cx - 112, cy + 14, 0.92, '#873448', { armR: -0.9 });
    const spikes = 14, rOut = lerp(24, 52, p2), rIn = lerp(18, 28, p2);
    ctx.fillStyle = '#ffe4df'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i / (spikes * 2)) * Math.PI * 2 + t * 0.6;
      const r = i % 2 === 0 ? rOut : rIn;
      const x = cx - 4 + Math.cos(a) * r, y = cy - 4 + Math.sin(a) * (r * 0.78);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#873448'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ROUGH!', cx - 4, cy);
    // 右侧被扎退缩的人物与寒风线
    drawPerson(ctx, cx + 98 + p2 * 14, cy + 16, 0.88, '#52566e');
    ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(cx + 68, cy - 52 + i * 12); ctx.lineTo(cx + 124, cy - 52 + i * 12); ctx.stroke();
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 62, '粗暴艰苦', '#ab3d52', 0.8 + 0.2 * p3, 0.07);
  },

  // 333. restive — 急躁的，难以管束的：缰绳拉扯下原地倔强扬蹄的烈马轮廓
  'restive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧拉缰绳的人
    drawPerson(ctx, cx - 108, cy + 12, 0.92, '#41455d', { armR: -0.4 });
    // 右侧倔强摇晃/扬蹄的烈马简笔轮廓
    const kick = Math.sin(t * 20) * 8 * p2, rear = Math.sin(t * 14) * 0.14 * p2;
    ctx.save(); ctx.translate(cx + 42, cy + 16); ctx.rotate(rear);
    rrect(ctx, -32, -20, 64, 30, 12, '#895533', '#451a03', 2);
    ctx.fillStyle = '#895533';
    ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(-42, -48); ctx.lineTo(-24, -52); ctx.lineTo(-8, -18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#451a03'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, 10); ctx.lineTo(-30 - kick, 36); ctx.moveTo(22, 10); ctx.lineTo(28 + kick, 36); ctx.stroke();
    ctx.restore();
    // 紧绷抖动的缰绳
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx - 90, cy + 4); ctx.quadraticCurveTo(cx - 42, cy - 18 + kick * 0.5, cx + 6, cy - 26); ctx.stroke();
    drawTag(ctx, cx - 72, cy - 66, '≠ 爱休息! 倔马难驯', '#fff1c8', '#895533', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 56, '焦躁难驯', '#ad6a33', 0.8 + 0.2 * p3, -0.06);
  },

  // 334. profusion — 丰富，大量；挥霍：倾斜丰饶角倾泻出满地金币与鲜花
  'profusion'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧倾斜的丰饶角/巨罐
    ctx.fillStyle = '#ce8837'; ctx.strokeStyle = '#714731'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy - 52); ctx.lineTo(cx - 56, cy - 34); ctx.lineTo(cx - 72, cy + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#451a03'; ctx.beginPath(); ctx.ellipse(cx - 64, cy - 7, 10, 28, 0.28, 0, Math.PI * 2); ctx.fill();
    // 大量倾泻而出的彩色花果与金币
    const colors = ['#f3cc64', '#d8759c', '#22c55e', '#e9874c', '#a855f7', '#eab308'];
    for (let i = 0; i < 18; i++) {
      const k = clamp01((p2 - (i % 6) * 0.08) / 0.55);
      const px = lerp(cx - 62, cx - 20 + (i % 6) * 28 + (i % 2) * 8, k);
      const py = lerp(cy - 8, cy + 36 - Math.floor(i / 6) * 14, k) - Math.sin(k * Math.PI) * (24 + (i % 4) * 10);
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath(); ctx.arc(px, py, 7 + (i % 3), 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 76, cy - 54, '海量挥霍', '#ca8a04', 0.8 + 0.2 * p3, -0.06);
  },

  // 335. douse — 熄灭；弄湿：一大桶冷水倾泻而下瞬间浇灭篝火化作白烟
  'douse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 底部木柴堆
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 34, cy + 44); ctx.lineTo(cx + 34, cy + 32);
    ctx.moveTo(cx - 34, cy + 32); ctx.lineTo(cx + 34, cy + 44); ctx.stroke();
    // 火焰随 p2 被浇灭缩小
    const fireS = clamp01(1 - (p2 - 0.35) / 0.45);
    if (fireS > 0.02) {
      ctx.save(); ctx.translate(cx, cy + 32); ctx.scale(fireS, fireS);
      ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-18, -36, 0, -56); ctx.quadraticCurveTo(18, -36, 24, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f3cc64'; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-8, -22, 0, -34); ctx.quadraticCurveTo(8, -22, 12, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // 左上方倾斜水桶与泼出的水流
    ctx.save(); ctx.translate(cx - 82, cy - 52); ctx.rotate(lerp(0, 1.05, Math.min(1, p2 * 1.8)));
    rrect(ctx, -18, -16, 36, 32, 4, '#6d748b', '#31354c', 2);
    ctx.restore();
    if (p2 > 0.12 && p2 < 0.85) {
      ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 64, cy - 42); ctx.quadraticCurveTo(cx - 18, cy - 26, cx, cy + 28); ctx.stroke();
    }
    // 熄灭后的湿润水洼与白烟
    if (p2 > 0.55) {
      ctx.fillStyle = 'rgba(56,189,248,0.45)'; ctx.beginPath(); ctx.ellipse(cx, cy + 46, 54 * p2, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(148,163,184,0.5)';
      ctx.beginPath(); ctx.arc(cx - 8, cy - 10 * p2, 12, 0, Math.PI * 2); ctx.arc(cx + 10, cy - 22 * p2, 15, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 48, '浇湿熄灭', '#468cae', 0.8 + 0.2 * p3, 0.07);
  },

  // 336. expedition — 动作迅速：ex(摆脱)+ped(脚) 挣脱脚镣长出飞翼疾驰
  'expedition'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧断开的脚镣
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 112, cy + 32, 12, 0.5, Math.PI * 1.7); ctx.stroke();
    // 疾驰的带翼跑鞋
    const sx = lerp(cx - 82, cx + 88, p2);
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = `rgba(14,165,233,${0.7 - i * 0.15})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx - 34 - i * 16, cy - 4 + i * 10); ctx.lineTo(sx - 18, cy - 4 + i * 10); ctx.stroke();
    }
    ctx.fillStyle = '#468cae'; ctx.strokeStyle = '#0c4a6e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx - 24, cy + 28); ctx.lineTo(sx - 24, cy + 4); ctx.lineTo(sx, cy + 4);
    ctx.quadraticCurveTo(sx + 24, cy + 12, sx + 28, cy + 28); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 飞翼
    ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(sx - 14, cy + 4); ctx.lineTo(sx - 44, cy - 22 - Math.sin(t * 24) * 6);
    ctx.lineTo(sx - 18, cy - 12); ctx.lineTo(sx - 36, cy - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawTag(ctx, cx - 88, cy - 66, 'ex-摆脱 ped-脚', '#def2f5', '#377997', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 80, cy - 56, '动作迅速', '#468cae', 0.8 + 0.2 * p3, -0.07);
  },

  // 337. enlighten — 启发，启蒙：一束金光照入暗处头脑，点亮心灯驱散迷雾
  'enlighten'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 暗沉迷雾背景渐消
    rrect(ctx, cx - 140, cy - 72, 280, 128, 14, `rgba(30,41,59,${0.85 - p2 * 0.65})`, '#52566e', 1.5);
    // 从左上方射入的金光束
    ctx.fillStyle = `rgba(253,224,71,${0.15 + 0.45 * p2})`;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy - 72); ctx.lineTo(cx - 60, cy - 72);
    ctx.lineTo(cx + 60, cy + 56); ctx.lineTo(cx - 50, cy + 56); ctx.closePath(); ctx.fill();
    // 中央被点亮的人物与灯泡
    drawPerson(ctx, cx, cy + 20, 0.92, p2 > 0.4 ? '#eab308' : '#98a1b9');
    drawLightbulb(ctx, cx, cy - 36, 1.05, p2);
    if (p2 > 0.5) {
      drawSparkle(ctx, cx - 44, cy - 42, 7 * p2, '#fde047', t * 3);
      drawSparkle(ctx, cx + 44, cy - 42, 7 * p2, '#fde047', -t * 3);
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 52, '启发启蒙', '#ca8a04', 0.8 + 0.2 * p3, -0.06);
  },

  // 338. fleeting — 稍纵即逝的，短暂的：一颗流星划过深蓝夜空瞬间消散
  'fleeting'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 深蓝夜空框
    rrect(ctx, cx - 148, cy - 74, 296, 128, 12, '#25283e', '#41455d', 2);
    // 远景微弱小星
    ctx.fillStyle = '#98a1b9';
    for (const [sx, sy] of [[-110, -45], [-40, -56], [42, -48], [112, -32], [-90, 26], [85, 22]]) {
      ctx.beginPath(); ctx.arc(cx + sx, cy + sy, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    // 飞逝的流星与消散尾迹
    const mx = lerp(cx - 125, cx + 128, p2), my = lerp(cy - 52, cy + 28, p2);
    const alpha = Math.sin(p2 * Math.PI);
    if (alpha > 0.02) {
      ctx.save(); ctx.globalAlpha = alpha;
      const g = ctx.createLinearGradient(mx - 88, my - 28, mx, my);
      g.addColorStop(0, 'rgba(253,224,71,0)'); g.addColorStop(1, '#fef08a');
      ctx.strokeStyle = g; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(mx - 88, my - 28); ctx.lineTo(mx, my); ctx.stroke();
      drawSparkle(ctx, mx, my, 12, '#fde047', t * 6);
      ctx.restore();
    }
    if (p2 > 0.85) drawTag(ctx, cx, cy + 28, '一闪而过，已消失', '#31354c', '#98a1b9', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 78, cy - 48, '稍纵即逝', '#edaa44', 0.8 + 0.2 * p3, -0.06);
  },

  // 339. cozen — 诱骗：套近乎递甜言糖果，暗手悄悄顺走钱包地契
  'cozen'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧笑面骗子递出“表亲”甜言，右侧受害者
    drawPerson(ctx, cx - 86, cy + 12, 0.95, '#906bc1', { armR: -0.5 });
    drawPerson(ctx, cx + 82, cy + 12, 0.95, '#52566e');
    drawTag(ctx, cx - 86, cy - 58, '表亲(cousin)~', '#f3e8ff', '#6b21a8', 11);
    // 上方明面递出笑脸甜言
    const giftX = lerp(cx - 52, cx + 44, p2);
    rrect(ctx, giftX - 18, cy - 30, 36, 22, 8, '#fce7f3', '#bc578a', 1.6);
    ctx.fillStyle = '#be185d'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('甜言', giftX, cy - 16);
    // 下方暗度陈仓偷走钱袋
    const bagX = lerp(cx + 62, cx - 44, p2);
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(bagX, cy + 32, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('$', bagX, cy + 36);
    drawArrow(ctx, cx + 44, cy + 32, bagX + 16, cy + 32, '#ce5463', 2, 6);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 56, '花言诱骗', '#9a71b8', 0.8 + 0.2 * p3, 0.06);
  },

  // 340. particularize — 详述：放大镜聚焦一个笼统圆点，展开成树状逐项细节清单
  'particularize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧笼统主题球 + 放大镜
    ctx.fillStyle = '#e0ecf7'; ctx.strokeStyle = '#517baa'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx - 102, cy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3b5684'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('总述', cx - 102, cy + 4);
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 82, cy + 20); ctx.lineTo(cx - 64, cy + 40); ctx.stroke();
    // 展开成4条具体细节分支
    const labels = ['细节 1：时间', '细节 2：地点', '细节 3：数据', '细节 4：证据'];
    labels.forEach((lbl, i) => {
      const k = clamp01((p2 - i * 0.16) / 0.35);
      if (k <= 0) return;
      const ty = cy - 48 + i * 32, tx = lerp(cx - 60, cx + 16, k);
      ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(cx - 72, cy); ctx.lineTo(tx, ty); ctx.stroke();
      rrect(ctx, tx, ty - 11, 108 * k, 22, 5, '#eff6ff', '#517baa', 1.4);
      if (k > 0.6) {
        ctx.fillStyle = '#1e3a8a'; ctx.font = '11px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(lbl, tx + 8, ty + 4);
      }
    });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 92, cy - 58, '逐一详述', '#3e659d', 0.8 + 0.2 * p3, -0.06);
  },

  // 341. quarantine — 隔离：挂黄旗的帆船被警戒浮标圈孤立海湾外，标注40天
  'quarantine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 海面
    ctx.fillStyle = '#bae6fd'; ctx.fillRect(cx - 150, cy + 16, 300, 42);
    // 红色隔离警戒圈随 p2 合拢
    ctx.save(); ctx.setLineDash([7, 5]); ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, cy - 2, lerp(92, 62, p2), 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // 挂黄旗的帆船
    const bob = Math.sin(t * 5) * 3;
    ctx.fillStyle = '#714731';
    ctx.beginPath(); ctx.moveTo(cx - 32, cy + 14 + bob); ctx.lineTo(cx + 32, cy + 14 + bob); ctx.lineTo(cx + 22, cy + 30 + bob); ctx.lineTo(cx - 22, cy + 30 + bob); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy + 14 + bob); ctx.lineTo(cx, cy - 38 + bob); ctx.stroke();
    ctx.fillStyle = '#f3cc64'; ctx.beginPath(); ctx.moveTo(cx, cy - 38 + bob); ctx.lineTo(cx + 28, cy - 28 + bob); ctx.lineTo(cx, cy - 18 + bob); ctx.closePath(); ctx.fill();
    // 40天计数牌
    rrect(ctx, cx - 140, cy - 66, 68, 34, 6, '#fff1c8', '#ce8837', 1.8);
    ctx.fillStyle = '#895533'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(Math.round(lerp(1, 40, p2)) + ' 天', cx - 106, cy - 44);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 54, '检疫隔离', '#ce5463', 0.8 + 0.2 * p3, 0.06);
  },

  // 342. misconstrue — 误解，曲解：左侧圆润善意经过扭曲棱镜，折射成右侧带刺曲解
  'misconstrue'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧原意（绿色微笑圆）
    ctx.fillStyle = '#dcfce7'; ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx - 106, cy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#166534'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('原意', cx - 106, cy + 4);
    // 中央扭曲棱镜
    ctx.fillStyle = 'rgba(148,163,184,0.35)'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 52); ctx.lineTo(cx + 26, cy + 44); ctx.lineTo(cx - 26, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 光线折射偏折
    drawArrow(ctx, cx - 76, cy, cx - 14, cy, '#5a9e68', 2.4, 7);
    if (p2 > 0.25) {
      drawArrow(ctx, cx + 14, cy, cx + 74, cy + 16 * p2, '#ce5463', 2.4, 7);
      // 右侧被曲解的红色尖刺星形
      ctx.fillStyle = '#ffe4df'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = (i % 2 === 0 ? 28 : 14) * p2;
        const x = cx + 106 + Math.cos(a) * r, y = cy + 16 + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#873448'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('曲解', cx + 106, cy + 20);
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 76, cy - 56, '误解曲解', '#ab3d52', 0.8 + 0.2 * p3, -0.06);
  },

  // 343. gorge — 峡谷；狼吞虎咽：V形深邃峡谷碧水奔流 + 食物落入大口
  'gorge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧陡峭V形大峡谷与谷底碧水
    ctx.fillStyle = '#9a3412';
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 54); ctx.lineTo(cx - 150, cy - 58); ctx.lineTo(cx - 102, cy - 58); ctx.lineTo(cx - 72, cy + 44); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 12, cy + 54); ctx.lineTo(cx + 12, cy - 58); ctx.lineTo(cx - 36, cy - 58); ctx.lineTo(cx - 64, cy + 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#56a2bf'; ctx.fillRect(cx - 74, cy + 38, 16, 16);
    drawTag(ctx, cx - 68, cy - 72, 'n.深邃峡谷', '#ffedd5', '#9a3412', 10);
    // 右侧“喉咙”意象：大嘴狼吞虎咽食物
    const bite = Math.abs(Math.sin(t * 14)) * 0.55;
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 96, cy + 4); ctx.arc(cx + 96, cy + 4, 30, bite, Math.PI * 2 - bite); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const fx = lerp(cx + 148, cx + 104, (p2 * 2 + i * 0.33) % 1);
      ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(fx, cy + 4, 5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx + 96, cy + 48, 'v.狼吞虎咽', '#fff1c8', '#895533', 10);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 56, '峡谷/大吃', '#ad6a33', 0.8 + 0.2 * p3, -0.05);
  },

  // 344. seminal — 有发展性的，开创性的：黄金种子破土生长出繁茂大树与星芽
  'seminal'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 土壤线与黄金种子
    ctx.fillStyle = '#714731'; ctx.fillRect(cx - 135, cy + 36, 270, 18);
    ctx.fillStyle = '#f3cc64'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(cx, cy + 42, 11, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 树干与多分支向上生长
    const stemH = lerp(6, 78, p2);
    ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 36); ctx.lineTo(cx, cy + 36 - stemH); ctx.stroke();
    if (p2 > 0.3) {
      const b = (p2 - 0.3) / 0.7;
      const branches = [[-52, -32], [52, -32], [-34, -64], [34, -64], [0, -78]];
      branches.forEach(([bx, by], i) => {
        ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(cx, cy + 36 - stemH * 0.65); ctx.lineTo(cx + bx * b, cy + 36 + by * b); ctx.stroke();
        ctx.fillStyle = i === 4 ? '#f3cc64' : '#4ade80';
        ctx.beginPath(); ctx.arc(cx + bx * b, cy + 36 + by * b, 10 * b, 0, Math.PI * 2); ctx.fill();
        if (b > 0.7) drawSparkle(ctx, cx + bx * b, cy + 36 + by * b - 12, 5, '#eab308', t * 3 + i);
      });
    }
    drawTag(ctx, cx - 96, cy - 64, 'semin 思想种子', '#fef9c3', '#854d0e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 84, cy - 56, '开创深远', '#4f8658', 0.8 + 0.2 * p3, -0.06);
  },

  // 345. censure — 公开表示反对，谴责：法槌重重敲下+众人齐举红牌谴责
  'censure'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 议事台与底座
    rrect(ctx, cx - 125, cy + 28, 250, 20, 4, '#ced5e2', '#52566e', 1.8);
    // 举起的三张反对红牌
    for (let i = -1; i <= 1; i++) {
      const ry = lerp(cy + 16, cy - 38, clamp01((p2 - (i + 1) * 0.12) / 0.45));
      rrect(ctx, cx + i * 58 - 18, ry, 36, 48, 4, '#eb6b6f', '#873448', 2);
      drawCross(ctx, cx + i * 58, ry + 24, 9, '#fff', 2.4);
    }
    // 左侧敲下的法槌
    const ang = lerp(-0.9, 0.05, easeBack(clamp01(p2 * 1.4)));
    ctx.save(); ctx.translate(cx - 102, cy + 22); ctx.rotate(ang);
    rrect(ctx, -6, -42, 12, 42, 3, '#895533', '#451a03', 1.6);
    rrect(ctx, -20, -52, 40, 16, 4, '#714731', '#451a03', 1.8);
    ctx.restore();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 58, '公开谴责', '#ab3d52', 0.8 + 0.2 * p3, 0.07);
  },

  // 346. sloth — 怠惰，懒惰：树懒倒挂树枝一动不动，闹钟走过却冒出 Zzz
  'sloth'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 横向树枝
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 145, cy - 34); ctx.lineTo(cx + 95, cy - 22); ctx.stroke();
    // 倒挂的圆滚滚树懒
    const sway = Math.sin(t * 2) * 2;
    ctx.fillStyle = '#ada39c'; ctx.strokeStyle = '#5c5355'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx - 24 + sway, cy + 6, 36, 20, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - 56 + sway, cy + 4, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 挂在树枝上的四肢
    ctx.strokeStyle = '#5c5355'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 42 + sway, cy - 8); ctx.lineTo(cx - 42, cy - 30);
    ctx.moveTo(cx - 4 + sway, cy - 6); ctx.lineTo(cx - 4, cy - 28); ctx.stroke();
    // 漂浮的 Zzz
    ctx.fillStyle = '#6d748b'; ctx.font = 'bold 14px sans-serif';
    for (let i = 0; i < 3; i++) {
      ctx.fillText('Z', cx - 78 - i * 14, cy - 8 - i * 16 - ((t * 16) % 10));
    }
    // 右侧飞速走动的时钟对比一动不动的树懒
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 104, cy + 16, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 104, cy + 16); ctx.lineTo(cx + 104 + Math.cos(p2 * 10) * 14, cy + 16 + Math.sin(p2 * 10) * 14); ctx.stroke();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 56, '怠惰懒散', '#5c5355', 0.8 + 0.2 * p3, -0.06);
  },

  // 347. wholesome — 有益身心健康的：阳光、绿叶蔬果碗与饱满跳动的健康红心
  'wholesome'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 暖阳与健康光晕
    const g = ctx.createRadialGradient(cx, cy - 8, 8, cx, cy - 8, 92);
    g.addColorStop(0, 'rgba(134,239,172,0.55)'); g.addColorStop(1, 'rgba(134,239,172,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 8, 92, 0, Math.PI * 2); ctx.fill();
    // 盛满蔬果的碗
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(cx - 24, cy + 6, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e9874c'; ctx.beginPath(); ctx.arc(cx + 22, cy + 6, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 48, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 上方随 p2 饱满跳动的健康心形
    const pulse = (0.75 + 0.25 * p2) + Math.sin(t * 10) * 0.04;
    ctx.save(); ctx.translate(cx, cy - 44); ctx.scale(pulse, pulse);
    ctx.fillStyle = '#65ae84';
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.bezierCurveTo(-24, 0, -20, -18, 0, -6); ctx.bezierCurveTo(20, -18, 24, 0, 0, 14); ctx.fill();
    ctx.restore();
    drawSparkle(ctx, cx - 54, cy - 46, 7 * p2, '#22c55e', t * 3);
    drawSparkle(ctx, cx + 54, cy - 46, 7 * p2, '#eab308', -t * 3);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy + 36, '有益健康', '#4f8658', 0.8 + 0.2 * p3, -0.06);
  },

  // 348. fraught — 充满的；令人忧虑的：满载危险与雷电的超载货船在风浪中摇晃
  'fraught'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 摇晃的货船 (freight同源)
    const tilt = Math.sin(t * 8) * 0.14 * p2;
    ctx.save(); ctx.translate(cx, cy + 18 + p2 * 8); ctx.rotate(tilt);
    ctx.fillStyle = '#52566e'; ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-66, 0); ctx.lineTo(66, 0); ctx.lineTo(48, 24); ctx.lineTo(-48, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 船上不断堆满的红色危险箱
    const crates = [[-42, -22], [-14, -22], [14, -22], [-28, -44], [0, -44], [-14, -66]];
    crates.forEach(([bx, by], i) => {
      if (p2 < i * 0.12) return;
      rrect(ctx, bx, by, 26, 20, 3, '#eb6b6f', '#7f1d1d', 1.6);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', bx + 13, by + 14);
    });
    ctx.restore();
    // 波涛汹涌的海浪
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = -145; x <= 145; x += 10) {
      const y = cy + 44 + Math.sin(x * 0.08 + t * 8) * 5;
      if (x === -145) ctx.moveTo(cx + x, y); else ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 96, cy - 66, '满载风险忧虑', '#ffe4df', '#873448', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 52, '充满忧虑', '#ab3d52', 0.8 + 0.2 * p3, 0.07);
  },

  // 349. mite — 微小的东西，很少的钱：大钱袋对比放大镜下才看清的一枚极小铜币
  'mite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧巨型钱袋对比
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 98, cy + 16, 36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#52566e'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$$$', cx - 98, cy + 23);
    // 右侧极微小铜币，放大镜靠近聚焦
    ctx.fillStyle = '#ce8837'; ctx.beginPath(); ctx.arc(cx + 38, cy + 20, 4, 0, Math.PI * 2); ctx.fill();
    const gx = lerp(cx + 108, cx + 38, p2), gy = lerp(cy - 34, cy + 20, p2);
    ctx.fillStyle = 'rgba(224,242,254,0.55)'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(gx, gy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx + 24, gy + 24); ctx.lineTo(gx + 46, gy + 46); ctx.stroke();
    // 放大镜内显现的微尘铜币细节
    if (p2 > 0.65) {
      ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx + 38, cy + 20, 11 * ((p2 - 0.65) / 0.35), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    drawTag(ctx, cx - 22, cy - 64, '微小铜币/微尘', '#fff1c8', '#895533', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 52, '微小一点', '#ad6a33', 0.8 + 0.2 * p3, -0.06);
  },

  // 350. puissance — 权力：巍峨黑曜堡垒、黄金皇冠与权杖散发震撼辐射光环
  'puissance'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 震撼扩张的权力光环
    for (let i = 0; i < 3; i++) {
      const r = lerp(24, 92, (p2 + i * 0.33) % 1);
      ctx.strokeStyle = `rgba(234,179,8,${0.65 * (1 - r / 96)})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy - 6, r, 0, Math.PI * 2); ctx.stroke();
    }
    // 雄伟盾徽与高塔基座
    ctx.fillStyle = '#31354c'; ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx, cy - 36); ctx.lineTo(cx + 46, cy - 20); ctx.lineTo(cx + 36, cy + 28);
    ctx.lineTo(cx, cy + 48); ctx.lineTo(cx - 36, cy + 28); ctx.lineTo(cx - 46, cy - 20); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // 皇冠降临加冕
    const crownY = lerp(cy - 84, cy - 52, easeBack(p2));
    ctx.fillStyle = '#f3cc64'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 26, crownY + 14); ctx.lineTo(cx - 32, crownY - 8); ctx.lineTo(cx - 12, crownY + 2);
    ctx.lineTo(cx, crownY - 14); ctx.lineTo(cx + 12, crownY + 2); ctx.lineTo(cx + 32, crownY - 8); ctx.lineTo(cx + 26, crownY + 14); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // 盾徽中央闪电象征强大威力
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.moveTo(cx + 6, cy - 20); ctx.lineTo(cx - 10, cy + 4); ctx.lineTo(cx + 2, cy + 4);
    ctx.lineTo(cx - 6, cy + 26); ctx.lineTo(cx + 12, cy - 2); ctx.lineTo(cx, cy - 2); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 92, cy - 48, '强权威力', '#a16207', 0.8 + 0.2 * p3, -0.06);
  }
});
