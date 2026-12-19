// --- Bespoke Scenes 551-600 ---
Object.assign(SCENES, {
  // 551. requite: bidirectional boomerang exchange — kindness returned with gold, injury with lightning
  'requite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const go = easeInOut(seg(t, 0.16, 0.48)), back = easeInOut(seg(t, 0.48, 0.78)), p3 = easeBack(seg(t, 0.72, 0.92));
    drawPerson(ctx, cx - 108, cy + 12, 0.95, '#41455d');
    drawPerson(ctx, cx + 108, cy + 12, 0.95, '#7664bd');
    // Top arc: favor -> repayment
    drawArrow(ctx, cx - 72, cy - 26, lerp(cx - 72, cx + 72, go), cy - 26, '#65ae84', 3.5, 10);
    // Bottom return arc: requital back
    if (back > 0.02) drawArrow(ctx, cx + 72, cy + 20, lerp(cx + 72, cx - 72, back), cy + 20, '#ce8837', 4, 11);
    drawTag(ctx, cx, cy - 50, '恩 → 报答 / 怨 → 报仇', '#ce8837', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy + 56, '酬谢报答 · 报仇', '#ce8837', p3);
  },

  // 552. prevalent: glowing trend dot spreading rapidly across grid of circles
  'prevalent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const spread = easeOut(seg(t, 0.14, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    let idx = 0;
    for (let r = -1; r <= 1; r++) {
      for (let c = -3; c <= 3; c++) {
        const dist = Math.hypot(c, r) / 3.2;
        const lit = spread >= dist;
        ctx.fillStyle = lit ? '#7664bd' : '#ced5e2';
        ctx.beginPath(); ctx.arc(cx + c * 36, cy + r * 34, lit ? 12 : 9, 0, Math.PI * 2); ctx.fill();
        idx++;
      }
    }
    drawTag(ctx, cx - 102, cy - 66, 'pre+val(占据上风)', '#7664bd', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 64, '流行 · 普遍盛行', '#7664bd', p3);
  },

  // 553. irritate: buzzing mosquito poking face until cheeks turn steaming red
  'irritate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const heat = easeInOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Face turning flushed red
    const r = Math.round(lerp(253, 248, heat)), g = Math.round(lerp(230, 113, heat)), b = Math.round(lerp(138, 113, heat));
    ctx.fillStyle = `rgb(${r},${g},${b})`; ctx.strokeStyle = '#873448'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Furrowed angry brows
    ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 24, cy - 12); ctx.lineTo(cx - 8, cy - 4); ctx.moveTo(cx + 24, cy - 12); ctx.lineTo(cx + 8, cy - 4); ctx.stroke();
    // Annoying buzzing bug orbiting closely
    const bx = cx + Math.cos(t * 14) * 68, by = cy - 10 + Math.sin(t * 20) * 28;
    ctx.fillStyle = '#25283e'; ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, bx, by - 18, '嗡嗡挑衅!', '#ce5463', '#fff', 10);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 58, '刺激 · 惹恼', '#ce5463', p3);
  },

  // 554. peculiarity: row of identical gray circles with 1 vivid star-shaped oddball
  'peculiarity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.24, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    [-110, -55, 55, 110].forEach(dx => {
      ctx.fillStyle = '#ced5e2'; ctx.beginPath(); ctx.arc(cx + dx, cy + 8, 18, 0, Math.PI * 2); ctx.fill();
    });
    // Unique glowing star in the middle jumping out
    drawSparkle(ctx, cx, cy - 10 * pop, 28 * pop, '#edaa44', t * 2);
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 3; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(cx, cy - 10 * pop, 34, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '独特特征 · 奇异点', '#ce8837', p3);
  },

  // 555. assert: speaker slamming fist on podium with bold "YES!" exclamation banner
  'assert'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const slam = easeBack(seg(t, 0.24, 0.62)), p3 = easeBack(seg(t, 0.72, 0.92));
    drawPerson(ctx, cx - 88, cy + 6, 1.05, '#31354c', { rightArm: lerp(-1.1, 0.1, slam) });
    rrect(ctx, cx - 54, cy + 12, 48, 36, 6, '#98a1b9');
    // Bold speech declaration card expanding
    ctx.save(); ctx.translate(cx + 58, cy - 14); ctx.scale(slam, slam);
    rrect(ctx, -68, -32, 136, 64, 12, '#7664bd', '#1e1b4b', 3);
    ctx.fillStyle = '#fff'; ctx.font = '800 20px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ASSERT !', 0, 7);
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 62, cy - 68, '断言 · 坚定宣称', '#7664bd', p3);
  },

  // 556. remiss: slackened reins letting duty ball roll right off the edge
  'remiss'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const slip = easeInOut(seg(t, 0.22, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Slack curved rope drooping downward
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy - 14); ctx.quadraticCurveTo(cx - 20, cy + 14 + slip * 42, cx + 40, cy - 14); ctx.stroke();
    // Rolling duty ball slipping off shelf
    rrect(ctx, cx - 135, cy + 22, 190, 12, 5, '#ced5e2');
    const bx = lerp(cx - 20, cx + 102, slip);
    const by = slip < 0.5 ? cy + 8 : lerp(cy + 8, cy + 62, (slip - 0.5) * 2);
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 72, cy - 48, 're(放回)+miss(松手)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 52, '疏忽的 · 懈怠的', '#ce5463', p3);
  },

  // 557. harmonious: three musical notes floating in smooth chord waves
  'harmonious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Musical staff lines
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx - 140, cy + i * 16); ctx.lineTo(cx + 140, cy + i * 16); ctx.stroke(); }
    // 3 colorful musical notes dancing harmoniously
    const notes = [[-80, 16, '#7664bd'], [0, 0, '#65ae84'], [80, -16, '#edaa44']];
    notes.forEach(([dx, dy, col], i) => {
      const ny = cy + dy + Math.sin(t * 7 + i * 1.2) * 8 * p2;
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(cx + dx, ny, 13, 9, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx + dx + 11, ny); ctx.lineTo(cx + dx + 11, ny - 36); ctx.stroke();
    });
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '和谐一致 · 融洽', '#468c73', p3);
  },

  // 558. confine: 4 glowing boundary walls closing tightly into a locked cell
  'confine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const shut = easeInOut(seg(t, 0.18, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    const rad = lerp(108, 48, shut);
    drawPerson(ctx, cx, cy + 8, 0.85, '#41455d');
    // Closing square boundary + prison bars
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 5;
    ctx.strokeRect(cx - rad, cy - rad * 0.85, rad * 2, rad * 1.7);
    if (shut > 0.5) {
      ctx.strokeStyle = 'rgba(220,38,38,0.45)'; ctx.lineWidth = 3;
      for (let dx = -rad + 18; dx < rad; dx += 18) {
        ctx.beginPath(); ctx.moveTo(cx + dx, cy - rad * 0.85); ctx.lineTo(cx + dx, cy + rad * 0.85); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 108, cy - 62, 'con+fine(边界圈住)', '#ce5463', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 58, '禁闭 · 限制范围', '#ce5463', p3);
  },

  // 559. smart: razor-sharp glowing pencil tip + neat bow-tie & bright spark
  'smart'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.2, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Crisp glowing lightbulb + bowtie emblem
    drawLightbulb(ctx, cx - 45, cy - 6, 1.35 * pop, pop);
    // Crisp neat bowtie on right
    ctx.save(); ctx.translate(cx + 68, cy + 6); ctx.scale(pop, pop);
    ctx.fillStyle = '#7664bd';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-34, -20); ctx.lineTo(-34, 20); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(34, -20); ctx.lineTo(34, 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1e1b4b'; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    drawTag(ctx, cx - 45, cy + 48, '聪颖敏捷', '#ce8837', '#fff', 12);
    drawTag(ctx, cx + 68, cy + 48, '整洁利落', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 10, cy - 68, '聪颖 · 整洁 · 刺痛', '#7664bd', p3);
  },

  // 560. ecstasy: luminous spirit silhouette floating upward out of body in pure bliss
  'ecstasy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.60;
    const floatUp = easeOut(seg(t, 0.18, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Grounded figure below
    ctx.save(); ctx.globalAlpha = 0.4; drawPerson(ctx, cx, cy + 6, 0.9, '#6d748b'); ctx.restore();
    // Joyful glowing soul floating skyward
    const sy = lerp(cy + 6, cy - 48, floatUp);
    drawPerson(ctx, cx, sy, 1.0, '#d8759c', { leftArm: -1.1, rightArm: -1.1 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + t * 2;
      drawSparkle(ctx, cx + Math.cos(a) * 68 * floatUp, sy - 16 + Math.sin(a) * 34 * floatUp, 8, i % 2 ? '#edaa44' : '#d8759c', t * 5);
    }
    drawTag(ctx, cx - 108, cy - 54, 'ec(出)+stasis(灵魂)', '#d8759c', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 68, '狂喜 · 忘我入迷', '#d8759c', p3);
  },

  // 561. regimen: strict ruled timetable & scepter enforcing orderly daily columns
  'regimen'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const check = easeOut(seg(t, 0.18, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    rrect(ctx, cx - 115, cy - 58, 230, 118, 12, '#fff', '#41455d', 3);
    const items = ['06:00 晨练 · 制度', '12:00 规程 · 执行', '22:00 秩序 · 统治'];
    items.forEach((lbl, i) => {
      const y = cy - 30 + i * 32;
      const done = check > (i + 1) * 0.28;
      rrect(ctx, cx - 96, y - 10, 20, 20, 5, done ? '#468c73' : '#e6e8f0');
      ctx.fillStyle = '#25283e'; ctx.font = '700 13px Inter, "PingFang SC", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(lbl, cx - 64, y + 5);
    });
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 64, '统治 · 严格制度', '#7664bd', p3);
  },

  // 562. content: cozy box filled neatly to 100% smiling contentedly
  'content'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fill = easeInOut(seg(t, 0.18, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Box filled warmly
    rrect(ctx, cx - 72, cy - 48, 144, 96, 14, '#fff', '#41455d', 3.5);
    const fh = fill * 84;
    rrect(ctx, cx - 66, cy + 42 - fh, 132, fh, 10, '#fef08a');
    // Smiling happy face once full
    if (fill > 0.6) {
      ctx.fillStyle = '#895533';
      ctx.beginPath(); ctx.arc(cx - 22, cy - 6, 4.5, 0, Math.PI * 2); ctx.arc(cx + 22, cy - 6, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#895533'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(cx, cy + 4, 18, 0.15, Math.PI - 0.15); ctx.stroke();
    }
    drawTag(ctx, cx - 112, cy - 52, '装满即知足', '#ce8837', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 56, '满足 · 内容主题', '#468c73', p3);
  },

  // 563. depravity: straight upright moral pillar twisting crooked & turning dark purple
  'depravity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const twist = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Straight dashed reference line
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 64); ctx.lineTo(cx, cy + 54); ctx.stroke(); ctx.setLineDash([]);
    // Crooked twisted dark beam bending away from uprightness
    ctx.strokeStyle = twist > 0.5 ? '#855fa0' : '#3b82f6'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 52);
    ctx.bezierCurveTo(cx - 55 * twist, cy + 12, cx + 75 * twist, cy - 22, cx + 48 * twist, cy - 60); ctx.stroke();
    drawTag(ctx, cx - 102, cy - 48, 'de+prav(彻底走歪)', '#855fa0', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 56, '道德败坏 · 堕落', '#855fa0', p3);
  },

  // 564. importune: grand glowing classical facade + persistent knocking wave (matching Excel & etym)
  'importune'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const rise = easeOut(seg(t, 0.18, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Grand towering arch pillars rising impressively
    const ph = lerp(24, 88, rise);
    rrect(ctx, cx - 105, cy + 36, 210, 14, 4, '#52566e');
    [-76, -26, 26, 76].forEach(dx => rrect(ctx, cx + dx - 10, cy + 36 - ph, 20, ph, 4, '#e6e8f0', '#52566e', 2));
    // Pediment roof
    ctx.fillStyle = '#7664bd';
    ctx.beginPath(); ctx.moveTo(cx - 108, cy + 36 - ph); ctx.lineTo(cx, cy - 2 - ph); ctx.lineTo(cx + 108, cy + 36 - ph); ctx.closePath(); ctx.fill();
    drawSparkle(ctx, cx - 96, cy - 52, 10, '#edaa44', t * 4);
    drawSparkle(ctx, cx + 96, cy - 52, 10, '#edaa44', -t * 4);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '宏伟壮丽 · 再三恳求', '#7664bd', p3);
  },

  // 565. dissension: two halves of a team pulling apart in opposite directions with spark gap
  'dissension'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const split = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    const d = lerp(26, 92, split);
    drawPerson(ctx, cx - d, cy + 10, 0.95, '#517baa');
    drawPerson(ctx, cx + d, cy + 10, 0.95, '#ce5463');
    drawArrow(ctx, cx - d + 20, cy - 42, cx - d - 34, cy - 42, '#517baa', 3.5, 9);
    drawArrow(ctx, cx + d - 20, cy - 42, cx + d + 34, cy - 42, '#ce5463', 3.5, 9);
    // Crack symbol in middle
    if (split > 0.25) {
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx - 8, cy); ctx.lineTo(cx + 8, cy + 14); ctx.lineTo(cx, cy + 40); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '意见不合 · 分歧争执', '#ce5463', p3);
  },

  // 566. churl: grumpy figure clutching coin bag tightly while slamming door shut
  'churl'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const grab = easeInOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    drawPerson(ctx, cx - 45, cy + 10, 1.05, '#714731', { leftArm: 0.4, rightArm: 0.2 });
    // Clutched coin sack pulled tight
    const bx = lerp(cx + 42, cx - 10, grab);
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(bx, cy + 8, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#714731'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$', bx, cy + 14);
    drawTag(ctx, cx + 82, cy - 12, '“一毛不拔！滚开！”', '#ce5463', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 68, cy - 62, '粗野之人 · 吝啬鬼', '#895533', p3);
  },

  // 567. aboveboard: open cards & hands placed transparently ON TOP of wooden table
  'aboveboard'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const raise = easeOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Table board line
    rrect(ctx, cx - 145, cy + 8, 290, 16, 6, '#895533');
    // Two glowing transparent cards rising ABOVE the board
    const cyCards = lerp(cy + 44, cy - 28, raise);
    rrect(ctx, cx - 64, cyCards - 24, 52, 48, 8, '#fff', '#468c73', 3);
    rrect(ctx, cx + 12, cyCards - 24, 52, 48, 8, '#fff', '#468c73', 3);
    ctx.fillStyle = '#468c73'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('A♠', cx - 38, cyCards + 6); ctx.fillText('K♥', cx + 38, cyCards + 6);
    drawTag(ctx, cx, cy + 46, '摆在桌面之上 (above board)', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '光明正大 · 无欺诈', '#468c73', p3);
  },

  // 568. unwitting: blindfolded walker accidentally stepping onto glowing button
  'unwitting'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const walk = easeInOut(seg(t, 0.16, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    const px = lerp(cx - 110, cx + 22, walk);
    drawPerson(ctx, px, cy + 8, 1.0, '#52566e');
    // Blindfold band over eyes
    rrect(ctx, px - 14, cy - 30, 28, 7, 3, '#31354c');
    // Trigger switch on ground right under foot
    rrect(ctx, cx + 10, cy + 38, 42, 12, 4, walk > 0.8 ? '#eb6b6f' : '#edaa44');
    if (walk > 0.8) drawTag(ctx, cx + 78, cy - 20, '咦？我踩了啥？', '#6d748b', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 64, '未觉察 · 无心的', '#52566e', p3);
  },

  // 569. influx: many blue streams & arrows rushing into one central gate/funnel
  'influx'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const rush = seg(t, 0.12, 0.85), p3 = easeBack(seg(t, 0.72, 0.92));
    // Central receiving hub on right
    rrect(ctx, cx + 42, cy - 54, 96, 108, 14, '#e0ecf7', '#517baa', 3.5);
    ctx.fillStyle = '#3b5684'; ctx.font = '800 15px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('INFLUX', cx + 90, cy + 5);
    // Multiple rushing streams pouring in from left
    [-40, -14, 14, 40].forEach((dy, i) => {
      const ox = lerp(cx - 155, cx + 18, (rush * 1.4 + i * 0.22) % 1);
      drawArrow(ctx, ox - 36, cy + dy, ox, cy + dy * 0.45, '#468cae', 4, 9);
    });
    if (p3 > 0.05) drawStamp(ctx, cx - 72, cy - 62, '大量涌入 · 流入', '#468cae', p3);
  },

  // 570. incite: struck match lighting a powder keg / crowd into roaring orange fire
  'incite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const ignite = easeOut(seg(t, 0.34, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Moving matchstick approaching from left
    const mx = lerp(cx - 125, cx - 28, easeInOut(seg(t, 0.12, 0.42)));
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mx - 42, cy + 16); ctx.lineTo(mx, cy); ctx.stroke();
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(mx, cy, 7, 0, Math.PI * 2); ctx.fill();
    // Roaring flames flaring up on right
    const s = 0.25 + ignite * 1.1;
    ctx.save(); ctx.translate(cx + 42, cy + 32); ctx.scale(s, s);
    ctx.fillStyle = '#d46c42';
    ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-48, 0, -38, -56, 0, -86); ctx.bezierCurveTo(38, -56, 48, 0, 0, 12); ctx.fill();
    ctx.fillStyle = '#f3cc64';
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.bezierCurveTo(-22, -2, -18, -32, 0, -52); ctx.bezierCurveTo(18, -32, 22, -2, 0, 6); ctx.fill();
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 62, '煽动 · 点火激起', '#d46c42', p3);
  },

  // 571. smattering: tiny shallow 10% surface skim on top of deep ocean of knowledge
  'smattering'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Deep knowledge tank
    rrect(ctx, cx - 105, cy - 56, 210, 114, 12, '#e6e8f0', '#52566e', 3);
    // Tiny thin shallow top layer highlighted
    rrect(ctx, cx - 101, cy - 52, 202, 18 * p2 + 4, 8, '#79bfd5');
    ctx.fillStyle = '#6d748b'; ctx.font = '700 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('深层知识 (未触及 90%)', cx, cy + 16);
    drawTag(ctx, cx, cy - 68, '仅懂皮毛 10%', '#468cae', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 48, '一知半解 · 少量', '#468cae', p3);
  },

  // 572. instill: precision pipette dropping glowing golden ideas one-by-one into mind
  'instill'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fill = easeInOut(seg(t, 0.16, 0.78)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Pipette top
    rrect(ctx, cx - 8, cy - 88, 16, 36, 4, '#7664bd');
    // Falling glowing drop
    const dy = lerp(cy - 48, cy + 16, (t * 2.6) % 1);
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(cx, dy, 6, 0, Math.PI * 2); ctx.fill();
    // Mind flask slowly filling with warm gold
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy + 22, 40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy + 22, 37, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#f3c65d'; ctx.fillRect(cx - 40, cy + 60 - fill * 76, 80, fill * 76);
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 52, '慢慢滴入 · 灌输', '#ce8837', p3);
  },

  // 573. genial: warm smiling sun radiating cozy golden rays over friendly waving figure
  'genial'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const glow = easeOut(seg(t, 0.16, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Warm smiling sun
    ctx.fillStyle = 'rgba(251,191,36,0.28)'; ctx.beginPath(); ctx.arc(cx, cy, 72 * glow, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Warm smile
    ctx.fillStyle = '#714731'; ctx.beginPath(); ctx.arc(cx - 14, cy - 8, 4, 0, Math.PI * 2); ctx.arc(cx + 14, cy - 8, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy + 2, 16, 0.15, Math.PI - 0.15); ctx.stroke();
    // Sunbeams rotating gently
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t * 1.2;
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 50, cy + Math.sin(a) * 50); ctx.lineTo(cx + Math.cos(a) * 64, cy + Math.sin(a) * 64); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 100, cy - 58, '和蔼亲切 · 温暖', '#ce8837', p3);
  },

  // 574. domineer: giant crowned boss towering & pointing down at tiny shrinking staff
  'domineer'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const tower = easeOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Giant boss growing on left
    const bs = lerp(0.95, 1.45, tower);
    drawPerson(ctx, cx - 64, cy + 8, bs, '#ce5463', { rightArm: 0.35 });
    // Tiny subordinate shrinking on right
    drawPerson(ctx, cx + 82, cy + 28, lerp(0.9, 0.55, tower), '#6d748b');
    drawArrow(ctx, cx - 18, cy - 26, cx + 62, cy + 4, '#ce5463', 4, 11);
    drawTag(ctx, cx - 64, cy - 76, 'domin(霸主专横)', '#ce5463', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 58, '专制统治 · 颐指气使', '#ce5463', p3);
  },

  // 575. reprehend: strict hand grabbing runaway collar back with stern red exclamation
  'reprehend'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const yank = easeInOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    const px = lerp(cx + 88, cx - 10, yank);
    drawPerson(ctx, px, cy + 12, 1.0, '#52566e');
    // Red grab-back arrow pulling culprit back
    drawArrow(ctx, cx + 75, cy - 24, px - 22, cy - 24, '#ce5463', 4.5, 12);
    drawTag(ctx, cx - 96, cy - 52, 're(揪回)+prehend(抓)', '#ce5463', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 84, cy - 58, '谴责 · 严厉批评', '#ce5463', p3);
  },

  // 576. germinate: brown seed cracking open in soil & sprouting twin green leaves
  'germinate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.64;
    const sprout = easeOut(seg(t, 0.2, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Soil mound
    ctx.fillStyle = '#895533'; ctx.beginPath(); ctx.ellipse(cx, cy + 14, 78, 16, 0, 0, Math.PI * 2); ctx.fill();
    // Seed pod
    ctx.fillStyle = '#ad6a33'; ctx.beginPath(); ctx.ellipse(cx, cy + 4, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Growing green stem + twin leaves
    const topY = lerp(cy, cy - 82, sprout);
    ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, topY); ctx.stroke();
    if (sprout > 0.35) {
      const ls = seg(sprout, 0.35, 1);
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.ellipse(cx - 18 * ls, topY + 6, 20 * ls, 9 * ls, -0.45, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 18 * ls, topY + 6, 20 * ls, 9 * ls, 0.45, 0, Math.PI * 2); ctx.fill();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 86, '发芽 · 萌生出现', '#468c73', p3);
  },

  // 577. lionize: celebrity figure hoisted onto red carpet pedestal amid flashing cameras
  'lionize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const lift = easeBack(seg(t, 0.2, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Red carpet pedestal
    rrect(ctx, cx - 54, cy + 6, 108, 42, 8, '#ce5463', '#7f1d1d', 2.5);
    // Star celebrity with golden mane halo
    ctx.fillStyle = '#f3c65d'; ctx.beginPath(); ctx.arc(cx, cy - 42 * lift, 26 * lift, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy - 10 * lift, 0.95, '#31354c', { leftArm: -1.1, rightArm: -1.1 });
    // Flashing star spotlights from adoring fans
    [[-95,-30],[95,-28],[-88,28],[88,26]].forEach(([dx,dy], i) => drawSparkle(ctx, cx + dx, cy + dy, 12, '#edaa44', t * 6 + i));
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 84, '众星捧月 · 捧为名人', '#ce8837', p3);
  },

  // 578. craven: trembling coward turning tail & sprinting away from tiny shadow
  'craven'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const flee = easeInOut(seg(t, 0.22, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Tiny harmless mouse/bug on left
    ctx.fillStyle = '#6d748b'; ctx.beginPath(); ctx.ellipse(cx - 105, cy + 32, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
    // Coward fleeing right with dust puffs
    const px = lerp(cx - 35, cx + 108, flee);
    drawPerson(ctx, px, cy + 10 + Math.sin(t * 25) * 3, 1.0, '#6d748b', { leftArm: -1.2, rightArm: -1.2 });
    if (flee > 0.1) {
      ctx.fillStyle = '#ced5e2';
      ctx.beginPath(); ctx.arc(px - 28, cy + 34, 8, 0, Math.PI * 2); ctx.arc(px - 44, cy + 36, 5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 88, cy - 44, '临阵脱逃', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 64, cy - 60, '极其懦弱 · 胆小鬼', '#ce5463', p3);
  },

  // 579. fraudulent: fake gold coin peeling back to reveal cheap gray lead + FAKE stamp
  'fraudulent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const peel = easeInOut(seg(t, 0.24, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Underlying cheap gray fake layer
    rrect(ctx, cx - 72, cy - 46, 144, 92, 12, '#ced5e2', '#52566e', 3);
    ctx.fillStyle = '#ce5463'; ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FAKE !', cx, cy + 8);
    // Sliding fake gold facade peeling away
    rrect(ctx, cx - 72 + peel * 104, cy - 46, 144 * (1 - peel * 0.55), 92, 12, '#f3c65d', '#ad6a33', 3);
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 64, '欺诈的 · 伪造的', '#ce5463', p3);
  },

  // 580. tactile: fingertip touching textured bumpy surface emitting sensory ripples
  'tactile'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const press = easeInOut(seg(t, 0.2, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Textured bumpy surface below
    rrect(ctx, cx - 135, cy + 20, 270, 26, 8, '#e6e8f0', '#52566e', 2.5);
    for (let x = cx - 110; x <= cx + 110; x += 22) {
      ctx.fillStyle = '#7664bd'; ctx.beginPath(); ctx.arc(x, cy + 20, 6, Math.PI, Math.PI * 2); ctx.fill();
    }
    // Descending fingertip
    const fy = lerp(cy - 68, cy - 8, press);
    rrect(ctx, cx - 16, fy - 42, 32, 62, 16, '#fde68a', '#ad6a33', 3);
    if (press > 0.7) {
      ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy + 16, 16 + seg(press, 0.7, 1) * 34, Math.PI, Math.PI * 2); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 58, '触觉的 · 可触知', '#7664bd', p3);
  },

  // 581. roisterer: clinking frothy beer mugs & musical shout waves in tavern party
  'roisterer'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const clink = Math.abs(Math.sin(seg(t, 0.16, 0.8) * Math.PI * 3)), p3 = easeBack(seg(t, 0.72, 0.92));
    const d = lerp(48, 20, clink);
    // Left mug
    ctx.save(); ctx.translate(cx - d, cy); ctx.rotate(0.18 * clink);
    rrect(ctx, -20, -24, 40, 52, 6, '#edaa44', '#895533', 3);
    rrect(ctx, -22, -32, 44, 14, 7, '#fff'); ctx.restore();
    // Right mug
    ctx.save(); ctx.translate(cx + d, cy); ctx.rotate(-0.18 * clink);
    rrect(ctx, -20, -24, 40, 52, 6, '#edaa44', '#895533', 3);
    rrect(ctx, -22, -32, 44, 14, 7, '#fff'); ctx.restore();
    if (clink > 0.7) drawSparkle(ctx, cx, cy - 42, 14, '#eb6b6f', t * 6);
    drawTag(ctx, cx, cy + 52, '干杯！喧闹狂欢！', '#d46c42', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '喝酒喧闹者', '#d46c42', p3);
  },

  // 582. bombast: tiny word balloon inflating absurdly huge & hollow with hot air
  'bombast'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const puff = easeOut(seg(t, 0.18, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Huge inflated hollow speech balloon
    const rx = lerp(26, 108, puff), ry = lerp(18, 56, puff);
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(cx, cy - 8, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ad6a33'; ctx.font = `800 ${Math.round(lerp(12, 26, puff))}px Inter, sans-serif`; ctx.textAlign = 'center';
    ctx.fillText('BLAH!!', cx, cy);
    drawTag(ctx, cx, cy + 58, '棉絮塞满 · 虚胖空洞', '#ce8837', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 66, '夸大的言辞', '#ce8837', p3);
  },

  // 583. tangy: fresh squeezed citrus slice spraying zesty electric sparkles
  'tangy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const zing = easeOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Vibrant orange/lemon slice
    ctx.fillStyle = '#fb923c'; ctx.strokeStyle = '#d46c42'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(cx, cy + 4); ctx.lineTo(cx + Math.cos(a) * 42, cy + 4 + Math.sin(a) * 42); ctx.stroke();
    }
    // Zesty spray sparkles bursting outward
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.3;
      const d = 54 + zing * 34;
      drawSparkle(ctx, cx + Math.cos(a) * d, cy + 4 + Math.sin(a) * d, 8, i % 2 ? '#f3cc64' : '#d46c42', t * 6);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 58, '酸爽 · 刺激扑鼻', '#d46c42', p3);
  },

  // 584. beige: vivid rainbow cards desaturating into plain flat beige monotone
  'beige'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fade = easeInOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    const orig = [[239,68,68],[59,130,246],[16,185,129],[168,85,247]];
    orig.forEach(([r, g, b], i) => {
      const nr = Math.round(lerp(r, 229, fade)), ng = Math.round(lerp(g, 217, fade)), nb = Math.round(lerp(b, 195, fade));
      rrect(ctx, cx - 126 + i * 66, cy - 38, 54, 78, 10, `rgb(${nr},${ng},${nb})`, '#ada39c', 2.5);
    });
    drawTag(ctx, cx, cy + 56, '褪成千篇一律的米黄', '#736c70', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 64, '平淡 · 缺乏特征', '#736c70', p3);
  },

  // 585. hearken: cupped ear leaning intently toward incoming golden sound waves
  'hearken'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p3 = easeBack(seg(t, 0.72, 0.92));
    // Sound waves flowing in from left
    for (let i = 1; i <= 3; i++) {
      const r = 20 + i * 24 - ((t * 42) % 24);
      ctx.strokeStyle = `rgba(79,70,229,${0.9 - i * 0.2})`; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx - 88, cy, r, -0.7, 0.7); ctx.stroke();
    }
    // Stylized attentive ear on right
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx + 56, cy - 4, 34, -Math.PI * 0.65, Math.PI * 0.55); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 52, cy, 18, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 64, cy - 64, '倾听 · 专注听从', '#7664bd', p3);
  },

  // 586. eternal: glowing luminous infinity loop (∞) with orbiting light bead
  'eternal'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p3 = easeBack(seg(t, 0.72, 0.92));
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const a = (i / 100) * Math.PI * 2;
      const x = cx + (96 * Math.cos(a)) / (1 + Math.sin(a) * Math.sin(a));
      const y = cy + (96 * Math.sin(a) * Math.cos(a)) / (1 + Math.sin(a) * Math.sin(a));
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Orbiting bright star along infinity curve
    const a = t * Math.PI * 4;
    const bx = cx + (96 * Math.cos(a)) / (1 + Math.sin(a) * Math.sin(a));
    const by = cy + (96 * Math.sin(a) * Math.cos(a)) / (1 + Math.sin(a) * Math.sin(a));
    drawSparkle(ctx, bx, by, 14, '#edaa44', t * 5);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '永恒的 · 永存不朽', '#7664bd', p3);
  },

  // 587. palaver: two figures bouncing endless overlapping chat bubbles back and forth
  'palaver'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const p2 = seg(t, 0.14, 0.8), p3 = easeBack(seg(t, 0.72, 0.92));
    drawPerson(ctx, cx - 108, cy + 12, 0.95, '#517baa');
    drawPerson(ctx, cx + 108, cy + 12, 0.95, '#468c73');
    // Endless chain of chat bubbles popping between them
    const bubbles = [[-45,-40,'#e0ecf7'],[32,-26,'#dcfce7'],[-28,2,'#e0ecf7'],[42,14,'#dcfce7'],[-10,-58,'#fff1c8']];
    const n = Math.min(bubbles.length, Math.floor(p2 * 6) + 1);
    for (let i = 0; i < n; i++) {
      const [bx, by, col] = bubbles[i];
      rrect(ctx, cx + bx - 28, cy + by - 12, 56, 24, 12, col, '#6d748b', 2);
      ctx.fillStyle = '#52566e'; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('• • •', cx + bx, cy + by + 4);
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy + 56, '对话交流 · 闲聊', '#468c73', p3);
  },

  // 588. forage: hand/seeker rummaging through grassy bushes to uncover hidden berries
  'forage'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const seek = easeInOut(seg(t, 0.16, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Bush & scattered leaves
    [-70, 0, 70].forEach(dx => {
      ctx.fillStyle = '#86efac'; ctx.beginPath(); ctx.arc(cx + dx, cy + 16, 36, 0, Math.PI * 2); ctx.fill();
    });
    // Hidden red berries revealed when seeker parts the bush
    if (seek > 0.45) {
      [[-10, 12], [12, 18], [0, 2]].forEach(([dx, dy]) => {
        ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 7, 0, Math.PI * 2); ctx.fill();
      });
    }
    // Scanning magnifying glass / seeker
    const gx = lerp(cx - 95, cx + 6, seek);
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(gx, cy + 6, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx + 19, cy + 25); ctx.lineTo(gx + 38, cy + 44); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 56, '翻找 · 觅食搜寻', '#468c73', p3);
  },

  // 589. staunch: unyielding stone ship hull standing rock-solid against crashing waves
  'staunch'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const wave = seg(t, 0.15, 0.8), p3 = easeBack(seg(t, 0.72, 0.92));
    // Crashing waves hitting from left
    const wx = lerp(cx - 150, cx - 54, (wave * 2) % 1);
    ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(wx, cy + 12, 26, -1.1, 1.1); ctx.stroke();
    // Rock-solid steel pillar/hull standing motionless with emerald badge
    rrect(ctx, cx - 34, cy - 48, 72, 96, 12, '#41455d', '#25283e', 3.5);
    ctx.fillStyle = '#65ae84'; ctx.beginPath(); ctx.arc(cx + 2, cy, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 6, cy); ctx.lineTo(cx, cy + 7); ctx.lineTo(cx + 10, cy - 7); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 56, '忠诚坚定 · 牢靠', '#468c73', p3);
  },

  // 590. faction: one large circle splitting into 3 rival colored cliques arguing
  'faction'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const split = easeInOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    const groups = [[-90, -18, '#eb6b6f', '派系 A'], [90, -18, '#3b82f6', '派系 B'], [0, 44, '#edaa44', '派系 C']];
    groups.forEach(([dx, dy, col, lbl]) => {
      const gx = cx + dx * split, gy = cy + dy * split;
      ctx.fillStyle = `${col}22`; ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(gx, gy, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; ctx.font = '800 12px Inter, "PingFang SC", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(lbl, gx, gy + 4);
    });
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '内部派系 · 小集团', '#ce5463', p3);
  },

  // 591. crease: crisp flat paper folding in half to leave a sharp crease line
  'crease'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fold = easeInOut(seg(t, 0.2, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Left half of sheet
    rrect(ctx, cx - 105, cy - 54, 105, 108, 4, '#fff', '#52566e', 2.5);
    // Right half folding inward then reopening leaving crisp crease
    const wRight = lerp(105, 38, Math.sin(fold * Math.PI));
    rrect(ctx, cx, cy - 54, wRight, 108, 4, '#f5f4f6', '#52566e', 2.5);
    // Sharp vertical crease line glowing
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 4; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 58); ctx.lineTo(cx, cy + 58); ctx.stroke(); ctx.setLineDash([]);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 58, '折痕 · 褶皱', '#7664bd', p3);
  },

  // 592. rivulet: wide blue river narrowing gently into a delicate meandering brook
  'rivulet'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const flow = easeOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Green meadow background
    rrect(ctx, cx - 145, cy - 56, 290, 114, 14, '#dcfce7', '#86efac', 2.5);
    // Thin winding sky-blue brook
    ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    const endX = lerp(-125, 125, flow);
    for (let x = -125; x <= endX; x += 5) {
      const y = Math.sin(x * 0.045 + t * 3) * 26;
      if (x === -125) ctx.moveTo(cx + x, cy + y); else ctx.lineTo(cx + x, cy + y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 96, cy - 66, 'river + -ulet(指小)', '#468cae', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 60, '小河 · 涓涓小溪', '#468cae', p3);
  },

  // 593. reprieve: falling guillotine/countdown clock paused mid-air by emerald PAUSE
  'reprieve'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const halt = easeBack(seg(t, 0.35, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Countdown clock halted at 00:01
    rrect(ctx, cx - 86, cy - 42, 172, 84, 14, '#31354c', '#468c73', 4);
    ctx.fillStyle = halt > 0.3 ? '#34d399' : '#f87171';
    ctx.font = '800 32px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(halt > 0.3 ? 'PAUSED' : '00:01', cx, cy + 12);
    if (halt > 0.3) drawTag(ctx, cx, cy + 58, '危急关头暂缓执行 ✓', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 66, '缓刑 · 暂缓维持', '#468c73', p3);
  },

  // 594. trespass: bold shoe stepping straight across glowing red "NO ENTRY" fence line
  'trespass'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const cross = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Red fence line in center
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 4; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 64); ctx.lineTo(cx, cy + 56); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx, cy - 72, 'PRIVATE 私人领地', '#ce5463', '#fff', 11);
    // Person stepping right over the red line
    const px = lerp(cx - 88, cx + 68, cross);
    drawPerson(ctx, px, cy + 10, 0.95, cross > 0.5 ? '#ce5463' : '#41455d');
    if (cross > 0.55) drawCross(ctx, cx + 68, cy - 48, 12, '#ce5463', 3.5);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy + 52, '非法入侵 · 冒犯', '#ce5463', p3);
  },

  // 595. inch: ruler markings with little green inchworm creeping 1 tiny tick forward
  'inch'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const creep = seg(t, 0.14, 0.8), p3 = easeBack(seg(t, 0.72, 0.92));
    // Yellow ruler bar
    rrect(ctx, cx - 145, cy + 16, 290, 32, 6, '#fde68a', '#ad6a33', 2.5);
    for (let x = cx - 125; x <= cx + 125; x += 25) {
      ctx.strokeStyle = '#895533'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, cy + 16); ctx.lineTo(x, cy + 28); ctx.stroke();
    }
    // Inchworm slowly arching forward 1 inch at a time
    const wx = lerp(cx - 95, cx + 35, creep);
    const arch = Math.abs(Math.sin(t * 10)) * 16;
    ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(wx - 24, cy + 8); ctx.quadraticCurveTo(wx, cy - 10 - arch, wx + 24, cy + 8); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 58, '一寸 · 缓慢挪动', '#468c73', p3);
  },

  // 596. rite: ceremonial glowing candles arranged in sacred symmetry around chalice
  'rite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const light = easeOut(seg(t, 0.18, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Ceremonial altar table
    rrect(ctx, cx - 115, cy + 24, 230, 18, 6, '#714731');
    // 3 tall white candles lighting up solemnly
    [-68, 0, 68].forEach((dx, i) => {
      const ch = i === 1 ? 66 : 48;
      rrect(ctx, cx + dx - 10, cy + 24 - ch, 20, ch, 4, '#fff', '#ced5e2', 2);
      if (light > i * 0.25) {
        ctx.fillStyle = '#edaa44';
        ctx.beginPath(); ctx.ellipse(cx + dx, cy + 10 - ch, 6, 11 + Math.sin(t * 12 + i) * 2, 0, 0, Math.PI * 2); ctx.fill();
      }
    });
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '庄重仪式 · 惯例', '#ce8837', p3);
  },

  // 597. revolt: raised banner & arrow flipping 180° backwards in rebellion
  'revolt'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const flip = easeInOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Curved 180-degree U-turn rebellion arrow
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(flip * Math.PI);
    drawArrow(ctx, -78, 0, 78, 0, flip > 0.5 ? '#ce5463' : '#6d748b', 7, 16);
    ctx.restore();
    // Circular turn track
    ctx.strokeStyle = 'rgba(220,38,38,0.28)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.arc(cx, cy, 78, 0, Math.PI * flip); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 102, cy - 58, 're(反)+volt(转)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 58, '反叛 · 令人作呕', '#ce5463', p3);
  },

  // 598. immaculate: spotless white diamond gleaming with 0 dust specks & crisp sparkles
  'immaculate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const clean = easeOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Pure white diamond crystal
    ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy - 58); ctx.lineTo(cx + 58, cy); ctx.lineTo(cx, cy + 58); ctx.lineTo(cx - 58, cy); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Gleaming spotless sparkles
    [[-46,-36],[52,-32],[-42,38],[46,36]].forEach(([dx,dy], i) => {
      drawSparkle(ctx, cx + dx, cy + dy, 10 * clean, '#56a2bf', t * 4 + i);
    });
    drawTag(ctx, cx - 105, cy - 62, 'im(无)+macula(污点)', '#468cae', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 56, '一尘不染 · 完美', '#468cae', p3);
  },

  // 599. unanimous: 5 voters all raising emerald green "YES ✓" paddles together
  'unanimous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const vote = easeBack(seg(t, 0.2, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    [-112, -56, 0, 56, 112].forEach((dx, i) => {
      drawPerson(ctx, cx + dx, cy + 16, 0.72, '#41455d', { rightArm: lerp(0.5, -1.2, vote) });
      // Green YES paddle raised in unison
      const py = lerp(cy + 10, cy - 34, vote);
      if (vote > 0.1) {
        rrect(ctx, cx + dx - 14, py - 14, 28, 24, 6, '#65ae84');
        ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('✓', cx + dx, py + 3);
      }
    });
    drawTag(ctx, cx - 96, cy - 68, 'uni(一)+anim(心)', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 68, '5/5 一致同意', '#468c73', p3);
  },

  // 600. escalate: stepped red escalator climbing higher and higher from level 1 to 5
  'escalate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.64;
    const climb = easeOut(seg(t, 0.14, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    const cols = ['#fde047', '#f3c65d', '#fb923c', '#f87171', '#ce5463'];
    for (let i = 0; i < 5; i++) {
      const show = easeOut(seg(climb, i * 0.15, i * 0.15 + 0.3));
      const bh = (24 + i * 24) * show;
      rrect(ctx, cx - 125 + i * 52, cy + 16 - bh, 40, bh, 6, cols[i]);
    }
    // Escalating arrow shooting diagonally up
    drawArrow(ctx, cx - 115, cy - 18, lerp(cx - 115, cx + 115, climb), lerp(cy - 18, cy - 122, climb), '#ce5463', 4.5, 13);
    drawTag(ctx, cx - 92, cy - 84, 'scala(扶梯攀升)', '#ce5463', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 114, '升级 · 不断扩大', '#ce5463', p3);
  }
});
