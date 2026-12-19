// --- Bespoke Scenes 351-400 ---
Object.assign(SCENES, {
  'abjure'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stone altar on left holding a golden crown (old allegiance)
    rrect(ctx, cx - 148, cy + 16, 68, 36 * p1, 4, '#ced5e2', '#6d748b', 1.6);
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 134, cy + 14); ctx.lineTo(cx - 138, cy - 10 * p1); ctx.lineTo(cx - 124, cy + 2);
    ctx.lineTo(cx - 114, cy - 16 * p1); ctx.lineTo(cx - 104, cy + 2); ctx.lineTo(cx - 90, cy - 10 * p1);
    ctx.lineTo(cx - 94, cy + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Red renunciation cross over the crown
    if (p2 > 0.15) {
      const cr = clamp01((p2 - 0.15) / 0.5);
      drawCross(ctx, cx - 114, cy - 2, 24 * cr, '#ce5463', 3.5);
    }
    // Oath scroll at center bottom
    rrect(ctx, cx - 54, cy + 20, 48, 28, 4, '#fff1c8', '#ce8837', 1.4);
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cx - 46, cy + 30); ctx.lineTo(cx - 14, cy + 30); ctx.moveTo(cx - 46, cy + 38); ctx.lineTo(cx - 22, cy + 38); ctx.stroke();
    // Person raising oath hand then walking away to the right (ab- + jur)
    const px = lerp(cx - 12, cx + 106, p2);
    drawPerson(ctx, px, cy + 10, 0.95 * p1, '#3b5684', {});
    // Raised solemn hand
    ctx.strokeStyle = '#3b5684'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px - 8, cy + 4); ctx.lineTo(px - 22, cy - 22 - 6 * Math.sin(p2 * Math.PI)); ctx.stroke();
    if (p2 > 0.1) drawArrow(ctx, cx + 8, cy + 46, cx + 112 * p2, cy + 46, '#517baa', 2.2, 8);
    drawTag(ctx, cx - 114, cy - 58, '旧誓/旧物', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 92, cy - 58, '立誓远离', '#e0ecf7', '#3b5684', 11);
    if (p3 > 0) drawStamp(ctx, cx + 16, cy - 22, '发誓放弃', '#ce5463', p3, -0.08);
    ctx.restore();
  },

  'dispose'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left zone: orderly arrangement on shelves
    rrect(ctx, cx - 156, cy - 38, 86, 86, 6, '#F0FDF4', '#5a9e68', 1.6);
    for (let i = 0; i < 4; i++) {
      const sx = cx - 144 + (i % 2) * 34, sy = cy - 24 + Math.floor(i / 2) * 34;
      const ox = lerp(sx + (i % 2 ? -10 : 12), sx, p2), oy = lerp(sy + 14, sy, p2);
      rrect(ctx, ox, oy, 26, 22, 3, '#4ADE80', '#4f8658', 1.3);
    }
    // Center zone: inclined plank tilting a ball (tendency / incline)
    ctx.save(); ctx.translate(cx - 2, cy + 10); ctx.rotate(lerp(0, 0.32, p2));
    rrect(ctx, -46, -4, 92, 8, 3, '#edaa44', '#ad6a33', 1.4);
    ctx.fillStyle = '#468cae'; ctx.beginPath(); ctx.arc(lerp(-24, 30, p2), -13, 9, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#98a1b9'; ctx.beginPath(); ctx.moveTo(cx - 12, cy + 44); ctx.lineTo(cx - 2, cy + 16); ctx.lineTo(cx + 8, cy + 44); ctx.closePath(); ctx.fill();
    // Right zone: trash bin receiving tossed scrap (dispose of)
    rrect(ctx, cx + 88, cy - 4, 52, 52, 5, '#e6e8f0', '#52566e', 1.8);
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 1.6;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(cx + 100 + k * 14, cy + 6); ctx.lineTo(cx + 100 + k * 14, cy + 38); ctx.stroke(); }
    const arcX = lerp(cx + 56, cx + 114, p2), arcY = lerp(cy - 18, cy + 4, p2) - Math.sin(p2 * Math.PI) * 36;
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(arcX, arcY, 8 * (1 - 0.3 * p2), 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 114, cy - 62, '有序布置', '#DCFCE7', '#166534', 11);
    drawTag(ctx, cx - 2, cy - 62, '使倾向于', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 114, cy - 62, '处理掉', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '布置·倾向·处置', '#387e77', p3, -0.05);
    ctx.restore();
  },

  'crest'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: rooster head silhouette with crimson comb (Latin crista)
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx - 114, cy + 10, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.moveTo(cx - 94, cy + 6); ctx.lineTo(cx - 80, cy + 12); ctx.lineTo(cx - 94, cy + 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath();
    ctx.moveTo(cx - 128, cy - 8); ctx.quadraticCurveTo(cx - 126, cy - 32 * p1, cx - 116, cy - 16);
    ctx.quadraticCurveTo(cx - 110, cy - 36 * p1, cx - 104, cy - 16);
    ctx.quadraticCurveTo(cx - 96, cy - 28 * p1, cx - 96, cy - 6); ctx.closePath(); ctx.fill();
    // Center: curling ocean wave rising to a white foam crest
    const wy = lerp(cy + 26, cy - 22, p2);
    ctx.fillStyle = '#56a2bf'; ctx.beginPath();
    ctx.moveTo(cx - 64, cy + 48); ctx.quadraticCurveTo(cx - 26, wy - 24, cx + 8, wy);
    ctx.quadraticCurveTo(cx - 14, wy + 12, cx + 22, cy + 48); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#fffdf9'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 22, wy - 6); ctx.quadraticCurveTo(cx - 4, wy - 14, cx + 10, wy); ctx.stroke();
    // Right: mountain peak with snow cap & summit flag
    ctx.fillStyle = '#52566e'; ctx.beginPath();
    ctx.moveTo(cx + 32, cy + 48); ctx.lineTo(cx + 96, cy - 42 * p1); ctx.lineTo(cx + 156, cy + 48); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F8FAFC'; ctx.beginPath();
    ctx.moveTo(cx + 96, cy - 42 * p1); ctx.lineTo(cx + 76, cy - 12 * p1); ctx.lineTo(cx + 96, cy - 20 * p1); ctx.lineTo(cx + 116, cy - 12 * p1); ctx.closePath(); ctx.fill();
    if (p2 > 0.3) {
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx + 96, cy - 42); ctx.lineTo(cx + 96, cy - 64); ctx.stroke();
      ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.moveTo(cx + 96, cy - 64); ctx.lineTo(cx + 116, cy - 57); ctx.lineTo(cx + 96, cy - 50); ctx.closePath(); ctx.fill();
      drawSparkle(ctx, cx + 96, cy - 66, 6, '#edaa44', t * 4);
    }
    drawTag(ctx, cx - 112, cy - 60, '鸟冠 crista', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx - 8, cy - 60, '浪尖', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 16, '山顶 · 浪尖', '#377997', p3, -0.07);
    ctx.restore();
  },

  'gloomy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dimming sky backdrop box
    const dim = lerp(0.15, 0.72, p2);
    rrect(ctx, cx - 156, cy - 72, 312, 128, 12, `rgba(30,41,59,${dim})`, '#52566e', 1.6);
    // Pale sun eclipsed by dark storm clouds sliding in
    ctx.fillStyle = `rgba(253,224,71,${1 - 0.85 * p2})`;
    ctx.beginPath(); ctx.arc(cx - 56, cy - 36, 18 * p1, 0, Math.PI * 2); ctx.fill();
    const clX = lerp(cx + 76, cx - 22, p2);
    ctx.fillStyle = '#41455d';
    [[-34, 0, 24], [0, -8, 30], [36, 0, 24], [6, 8, 22]].forEach(([dx, dy, r]) => {
      ctx.beginPath(); ctx.arc(clX + dx, cy - 36 + dy, r * p1, 0, Math.PI * 2); ctx.fill();
    });
    // Slanted gloomy rain streaks
    if (p2 > 0.15) {
      ctx.strokeStyle = 'rgba(148,163,184,0.65)'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 9; i++) {
        const rx = cx - 120 + i * 28, ry = cy - 6 + ((t * 90 + i * 17) % 44);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 12); ctx.stroke();
      }
    }
    // Drooping melancholy figure sitting on a wooden bench
    rrect(ctx, cx + 36, cy + 28, 84, 8, 2, '#6d748b', '#41455d', 1.2);
    drawPerson(ctx, cx + 78, cy + 12, 0.9 * p1, '#98a1b9', {});
    // Droopy sigh arc
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx + 78, cy - 16, 12, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    drawTag(ctx, cx - 102, cy - 66, '黯淡无光', '#41455d', '#e6e8f0', 11);
    drawTag(ctx, cx + 102, cy - 66, '情绪忧郁', '#52566e', '#f5f4f6', 11);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy + 16, '阴暗忧郁', '#6d748b', p3, -0.08);
    ctx.restore();
  },

  'sunder'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    const split = 46 * p2;
    // Left half of cleaved stone monolith
    ctx.save(); ctx.translate(cx - split, cy + 4); ctx.rotate(-0.16 * p2);
    ctx.fillStyle = '#6d748b'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-58 * p1, -36); ctx.lineTo(0, -36); ctx.lineTo(-8, -12); ctx.lineTo(6, 10); ctx.lineTo(-4, 38); ctx.lineTo(-58 * p1, 38);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Right half of cleaved stone monolith
    ctx.save(); ctx.translate(cx + split, cy + 4); ctx.rotate(0.16 * p2);
    ctx.fillStyle = '#6d748b'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -36); ctx.lineTo(58 * p1, -36); ctx.lineTo(58 * p1, 38); ctx.lineTo(-4, 38); ctx.lineTo(6, 10); ctx.lineTo(-8, -12);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Jagged lightning bolt striking down the fracture
    if (p2 > 0.05 && p2 < 0.85) {
      ctx.strokeStyle = '#f3cc64'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + 6, cy - 82); ctx.lineTo(cx - 10, cy - 36); ctx.lineTo(cx + 8, cy - 8); ctx.lineTo(cx - 6, cy + 32);
      ctx.stroke();
    }
    // Outward separation arrows & flying debris
    if (p2 > 0.25) {
      drawArrow(ctx, cx - 18, cy + 52, cx - 94, cy + 52, '#ce5463', 2.2, 8);
      drawArrow(ctx, cx + 18, cy + 52, cx + 94, cy + 52, '#ce5463', 2.2, 8);
      ctx.fillStyle = '#98a1b9';
      [[-18, -24], [20, -18], [-12, 26], [16, 20]].forEach(([dx, dy]) => {
        ctx.fillRect(cx + dx * p2 * 2, cy + dy * p2 * 1.5, 5, 5);
      });
    }
    drawTag(ctx, cx - 108, cy - 64, '一分为二', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 108, cy - 64, '彻底割裂', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 6, '劈裂分离', '#ce5463', p3, -0.07);
    ctx.restore();
  },

  'smuggling'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Night sky & harbor water band
    rrect(ctx, cx - 156, cy - 70, 312, 82, 8, '#25283e', '#41455d', 1.4);
    rrect(ctx, cx - 156, cy + 12, 312, 46, 6, '#1E3A8A', '#3b5684', 1.4);
    // Customs checkpoint tower & sweeping yellow searchlight cone
    rrect(ctx, cx - 22, cy - 52, 26, 64 * p1, 3, '#52566e', '#98a1b9', 1.4);
    const beamAng = Math.sin(t * 7) * 0.45 - 0.35;
    ctx.save(); ctx.translate(cx - 9, cy - 42); ctx.rotate(beamAng);
    ctx.fillStyle = 'rgba(250,204,21,0.22)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-42, 74); ctx.lineTo(42, 74); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Dashed secret route under/around checkpoint
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 142, cy + 36); ctx.quadraticCurveTo(cx, cy + 54, cx + 140, cy + 36); ctx.stroke();
    ctx.setLineDash([]);
    // Dark stealth boat carrying shrouded contraband crates sneaking left -> right
    const bx = lerp(cx - 122, cx + 106, p2), by = cy + 32 + Math.sin(p2 * Math.PI) * 8;
    ctx.fillStyle = '#41455d'; ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(bx - 28, by); ctx.lineTo(bx + 28, by); ctx.lineTo(bx + 18, by + 14); ctx.lineTo(bx - 18, by + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, bx - 16, by - 14, 16, 14, 2, '#ad6a33', '#edaa44', 1.2);
    rrect(ctx, bx + 2, by - 10, 14, 10, 2, '#873448', '#FCA5A5', 1.2);
    drawTag(ctx, cx - 10, cy - 64, '海关稽查', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 106, cy - 46, '暗夜夹带', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx + 52, cy - 6, '走私私运', '#edaa44', p3, 0.08);
    ctx.restore();
  },

  'saccharine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Tilted sugar/saccharin shaker on the left pouring pink cubes
    ctx.save(); ctx.translate(cx - 94, cy - 18); ctx.rotate(lerp(0, 0.92, p2));
    rrect(ctx, -18, -28, 36, 52, 6, '#FCE7F3', '#bc578a', 1.8);
    rrect(ctx, -14, -36, 28, 10, 3, '#98a1b9', '#52566e', 1.4);
    ctx.restore();
    // Falling pink sugar cubes & syrup droplets
    if (p2 > 0.1) {
      for (let i = 0; i < 6; i++) {
        const sx = lerp(cx - 64, cx + 32, (p2 + i * 0.14) % 1);
        const sy = lerp(cy - 26, cy + 28, (p2 + i * 0.18) % 1);
        rrect(ctx, sx, sy, 9, 9, 2, '#F472B6', '#BE185D', 1);
      }
    }
    // Theatrical overly-sweet mask on the right with fake smile & cold eyes
    const mx = cx + 76, my = cy + 4;
    ctx.fillStyle = '#FFF1F2'; ctx.strokeStyle = '#d8759c'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(mx, my, 42 * p1, 48 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Dripping pink syrup on top of mask
    ctx.fillStyle = '#F472B6';
    ctx.beginPath(); ctx.arc(mx - 14, my - 32, 8 * p2, 0, Math.PI * 2); ctx.arc(mx + 4, my - 36, 10 * p2, 0, Math.PI * 2); ctx.arc(mx + 20, my - 30, 7 * p2, 0, Math.PI * 2); ctx.fill();
    // Cold narrowed eyes + exaggerated wide smile
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(mx - 22, my - 8); ctx.lineTo(mx - 8, my - 8); ctx.moveTo(mx + 8, my - 8); ctx.lineTo(mx + 22, my - 8); ctx.stroke();
    ctx.strokeStyle = '#bc578a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(mx, my + 8, 20, 0.15, Math.PI - 0.15); ctx.stroke();
    drawTag(ctx, cx - 98, cy - 64, '过量糖精', '#FCE7F3', '#9D174D', 11);
    drawTag(ctx, cx + 78, cy - 64, '甜腻假笑', '#FDF2F8', '#BE185D', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 28, '甜腻矫情', '#bc578a', p3, -0.07);
    ctx.restore();
  },

  'smug'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: neatly aligned tidy shelf (original meaning: good order)
    rrect(ctx, cx - 150, cy + 22, 92, 8, 2, '#895533', '#714731', 1.4);
    ['#3B82F6', '#65ae84', '#edaa44', '#8B5CF6'].forEach((c, i) => {
      rrect(ctx, cx - 142 + i * 20, cy - 16 * p1, 14, 38 * p1, 2, c, '#31354c', 1.2);
    });
    // Right: ornate oval vanity mirror
    ctx.fillStyle = '#def2f5'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(cx + 96, cy - 4, 38 * p1, 52 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Self-satisfied face puffing up with tilted chin & smirk
    const puff = 1 + 0.14 * p2;
    ctx.save(); ctx.translate(cx - 4, cy + 2); ctx.scale(puff, puff);
    ctx.fillStyle = '#FDE68A'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -10, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Half-closed smug eyes + one-sided smirk
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(-4, -12); ctx.moveTo(4, -12); ctx.lineTo(12, -14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(6, 4, 14, -4); ctx.stroke();
    // Crisp red bow tie
    ctx.fillStyle = '#ce5463'; ctx.beginPath();
    ctx.moveTo(0, 18); ctx.lineTo(-12, 12); ctx.lineTo(-12, 24); ctx.closePath();
    ctx.moveTo(0, 18); ctx.lineTo(12, 12); ctx.lineTo(12, 24); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (p2 > 0.35) drawSparkle(ctx, cx + 96, cy - 26, 8, '#edaa44', t * 4);
    drawTag(ctx, cx - 104, cy - 58, '整洁有序', '#e0ecf7', '#3b5684', 11);
    drawTag(ctx, cx + 96, cy - 66, '顾影自大', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx + 12, cy + 36, '自鸣得意', '#ce8837', p3, -0.06);
    ctx.restore();
  },

  'accidental'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Straight planned path along bottom
    ctx.strokeStyle = '#3B82F6'; ctx.lineWidth = 3; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 44); ctx.lineTo(cx + 148, cy + 44); ctx.stroke();
    ctx.setLineDash([]);
    // Overhead branch on top-center
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 120, cy - 66); ctx.quadraticCurveTo(cx - 40, cy - 54, cx + 24, cy - 60); ctx.stroke();
    // Walking person moving right
    const px = lerp(cx - 110, cx - 16, p2);
    drawPerson(ctx, px, cy + 16, 0.92 * p1, '#3e659d', {});
    // Unexpected red apple falling straight down (ac- + cid) onto the path
    const ay = lerp(cy - 54, cy + 34, clamp01(p2 * 1.25));
    const bounce = p2 > 0.8 ? Math.abs(Math.sin((p2 - 0.8) * 20)) * 12 : 0;
    ctx.fillStyle = '#eb6b6f'; ctx.strokeStyle = '#873448'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx + 12, ay - bounce, 11 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (p2 > 0.72) {
      drawSparkle(ctx, cx + 12, cy + 28, 12, '#edaa44', t * 5);
    }
    // Secondary minor/incidental side note box drifting off on right
    rrect(ctx, cx + 68, cy - 22, 78, 34, 6, '#f5f4f6', '#98a1b9', 1.4);
    ctx.fillStyle = '#6d748b'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('非核心附带', cx + 107, cy - 1);
    drawTag(ctx, cx - 96, cy - 42, '原定路线', '#e0ecf7', '#3b5684', 11);
    drawTag(ctx, cx + 88, cy - 58, '意外落下', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx + 38, cy + 24, '偶然 · 附带', '#ce5463', p3, 0.06);
    ctx.restore();
  },

  'anesthetic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Nerve signal line: jagged red pain spikes on left -> flat calm blue line on right
    ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.strokeStyle = '#eb6b6f'; ctx.beginPath();
    for (let x = -148; x <= -16; x += 12) {
      const spike = (Math.abs(x) % 24 === 0 ? -24 : 22) * (1 - 0.55 * p2);
      if (x === -148) ctx.moveTo(cx + x, cy + 12); else ctx.lineTo(cx + x, cy + 12 + spike);
    }
    ctx.stroke();
    // Medical syringe descending from top center
    const syY = lerp(cy - 68, cy - 24, p2);
    rrect(ctx, cx - 10, syY - 22, 20, 34, 3, '#def2f5', '#468cae', 1.8);
    rrect(ctx, cx - 7, syY - 12 + 12 * p2, 14, 22 * (1 - 0.5 * p2), 2, '#79bfd5', null, 0);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, syY + 12); ctx.lineTo(cx, syY + 28); ctx.stroke();
    // Numbing translucent cyan bubble expanding over the right half of nerve
    const shieldR = 64 * p2;
    if (shieldR > 4) {
      rrect(ctx, cx + 8, cy - 26, shieldR * 2.1, 76, 14, 'rgba(56,189,248,0.22)', '#468cae', 1.8);
    }
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy + 12); ctx.lineTo(cx + 148 * p1, cy + 12); ctx.stroke();
    drawTag(ctx, cx - 96, cy - 58, '痛觉脉冲', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 96, cy - 58, '阻断无感', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx + 56, cy + 28, '止痛 · 麻木', '#468cae', p3, -0.06);
    ctx.restore();
  },

  'outgrowth'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Soil horizon & root seed at bottom center
    rrect(ctx, cx - 150, cy + 26, 300, 32, 6, '#714731', '#451A03', 1.4);
    ctx.fillStyle = '#ce8837'; ctx.strokeStyle = '#fff1c8'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(cx, cy + 36, 24 * p1, 14 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Main trunk growing upward from root
    const trunkH = 66 * p2;
    ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 26); ctx.lineTo(cx, cy + 26 - trunkH); ctx.stroke();
    // Outward branches sprouting left, center, right
    if (p2 > 0.25) {
      const bp = clamp01((p2 - 0.25) / 0.75);
      const branches = [[-78, -36], [0, -68], [78, -36]];
      branches.forEach(([bx, by]) => {
        const ex = cx + bx * bp, ey = cy + 26 - trunkH * 0.75 + (by + 20) * bp;
        ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(cx, cy + 26 - trunkH * 0.75); ctx.quadraticCurveTo(cx + bx * 0.4, ey + 10, ex, ey); ctx.stroke();
        ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(ex, ey, 14 * bp, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f3cc64'; ctx.beginPath(); ctx.arc(ex, ey, 5 * bp, 0, Math.PI * 2); ctx.fill();
      });
    }
    drawTag(ctx, cx - 108, cy + 40, '最初根源', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 108, cy - 58, '衍生后果', '#DCFCE7', '#166534', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 16, '自然衍生结果', '#4f8658', p3, -0.05);
    ctx.restore();
  },

  'stray'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Marked straight trail on upper half
    rrect(ctx, cx - 152, cy - 42, 304, 24, 12, '#DCFCE7', '#5a9e68', 1.6);
    // Three orderly sheep staying on the trail
    for (let i = 0; i < 3; i++) {
      const sx = cx - 96 + i * 52 + 34 * p2;
      ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(sx, cy - 30, 10 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#41455d'; ctx.beginPath(); ctx.arc(sx + 9, cy - 31, 4 * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Winding dashed stray path meandering off the trail
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - 48, cy - 18);
    ctx.bezierCurveTo(cx - 48, cy + 28, cx + 32, cy - 6, cx + 56, cy + 36);
    ctx.stroke(); ctx.setLineDash([]);
    // One stray sheep wandering aimlessly along the curve
    const lx = lerp(cx - 48, cx + 62, p2), ly = lerp(cy - 18, cy + 34, p2) + Math.sin(p2 * Math.PI * 2) * 12;
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(lx, ly, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ad6a33'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
    if (p2 > 0.3) ctx.fillText('?', lx, ly - 18);
    drawTag(ctx, cx - 104, cy - 64, '既定步道', '#DCFCE7', '#166534', 11);
    drawTag(ctx, cx + 98, cy + 50, '漫无目的', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy + 28, '离群迷途', '#ce8837', p3, -0.07);
    ctx.restore();
  },

  'presumptuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Red velvet rope & brass stanchion boundary at center
    for (const sx of [cx - 12, cx + 44]) {
      rrect(ctx, sx - 3, cy - 14, 6, 62, 2, '#ce8837', '#895533', 1.2);
      ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(sx, cy - 16, 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 6); ctx.quadraticCurveTo(cx + 16, cy + 16, cx + 44, cy - 6); ctx.stroke();
    // Pedestal with golden trophy on the right (VIP area)
    rrect(ctx, cx + 78, cy + 12, 54, 38, 4, '#e6e8f0', '#52566e', 1.6);
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx + 105, cy - 6, 15 * p1, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(cx + 101, cy - 2, 8, 14);
    // Strutting figure stepping brazenly over the rope and reaching ahead (pre- + sumpt)
    const px = lerp(cx - 98, cx + 14, p2);
    drawPerson(ctx, px, cy + 8, 0.96 * p1, '#906bc1', {});
    // Overreaching arm grabbing the trophy before permission
    ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px + 8, cy + 2); ctx.lineTo(lerp(px + 20, cx + 92, p2), cy - 6); ctx.stroke();
    drawTag(ctx, cx - 102, cy - 58, '越界抢先', '#F3E8FF', '#6B21A8', 11);
    drawTag(ctx, cx + 102, cy - 58, '未经许可', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy - 32, '冒昧放肆', '#ce5463', p3, -0.08);
    ctx.restore();
  },

  'malaise'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Hazy olive-grey aura swirling around a slumped figure
    const hazeR = lerp(24, 86, p2);
    ctx.fillStyle = 'rgba(132,148,108,0.22)';
    ctx.beginPath(); ctx.ellipse(cx - 26, cy + 2, hazeR * 1.15, hazeR * 0.72, 0, 0, Math.PI * 2); ctx.fill();
    // Slumped person in an armchair
    rrect(ctx, cx - 72, cy + 12, 88, 38, 10, '#ced5e2', '#6d748b', 1.6);
    drawPerson(ctx, cx - 28, cy + 6, 0.92 * p1, '#6d748b', {});
    // Wavy discomfort lines above head
    ctx.strokeStyle = '#65A30D'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      const yy = cy - 36 - i * 9;
      ctx.moveTo(cx - 52, yy); ctx.quadraticCurveTo(cx - 38, yy - 6 * Math.sin(t * 8 + i), cx - 26, yy);
      ctx.quadraticCurveTo(cx - 14, yy + 6 * Math.sin(t * 8 + i), cx - 2, yy); ctx.stroke();
    }
    // Draining energy battery gauge on the right (mal- + aise)
    rrect(ctx, cx + 74, cy - 38, 38, 80, 6, '#F8FAFC', '#52566e', 2);
    rrect(ctx, cx + 85, cy - 46, 16, 8, 2, '#52566e', null, 0);
    const batH = lerp(64, 14, p2);
    rrect(ctx, cx + 80, cy + 36 - batH, 26, batH, 3, p2 < 0.5 ? '#84CC16' : '#EAB308', null, 0);
    drawTag(ctx, cx - 98, cy - 62, 'mal- 不适', '#ECFCCB', '#3F6212', 11);
    drawTag(ctx, cx + 92, cy - 62, '精力低迷', '#FEF9C3', '#854D0E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 30, '浑身不舒服', '#65A30D', p3, -0.06);
    ctx.restore();
  },

  'pulverize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Heavy steel anvil base
    rrect(ctx, cx - 96, cy + 32, 192, 22, 4, '#41455d', '#25283e', 2);
    // Impact progress: hammer slams down at p2 = 0.55
    const hit = clamp01(p2 / 0.55), after = clamp01((p2 - 0.52) / 0.48);
    // Solid granite rock shrinking into powder pile upon impact
    if (after < 0.5) {
      const sc = (1 - after * 1.8) * p1;
      ctx.fillStyle = '#6d748b'; ctx.strokeStyle = '#31354c'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 42 * sc, cy + 32); ctx.lineTo(cx - 32 * sc, cy - 12 * sc);
      ctx.lineTo(cx + 6 * sc, cy - 24 * sc); ctx.lineTo(cx + 42 * sc, cy - 4 * sc);
      ctx.lineTo(cx + 38 * sc, cy + 32); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Expanding conical pile of fine dust + airborne powder particles
    if (after > 0) {
      ctx.fillStyle = '#D6D3D1'; ctx.strokeStyle = '#736c70'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx - 76 * after, cy + 32); ctx.quadraticCurveTo(cx, cy + 4 - 10 * after, cx + 76 * after, cy + 32);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ada39c';
      for (let i = 0; i < 16; i++) {
        const ang = (i / 15) * Math.PI;
        const dist = 24 + 86 * after * (0.6 + (i % 3) * 0.2);
        ctx.beginPath(); ctx.arc(cx - Math.cos(ang) * dist, cy + 26 - Math.sin(ang) * dist * 0.65, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Descending heavy hydraulic pestle/hammer
    const hy = lerp(cy - 82, cy - 12, hit < 1 ? hit * hit : 1 - after * 0.6);
    rrect(ctx, cx - 28, hy - 18, 56, 30, 4, '#ce5463', '#7F1D1D', 2);
    rrect(ctx, cx - 8, hy - 48, 16, 32, 2, '#98a1b9', '#52566e', 1.4);
    drawTag(ctx, cx - 106, cy - 60, '坚硬岩块', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 106, cy - 60, '化为齑粉', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 26, '研磨粉碎', '#ce5463', p3, -0.07);
    ctx.restore();
  },

  'chasm'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    const gap = lerp(8, 62, p2);
    // Deep dark abyss background
    rrect(ctx, cx - gap - 8, cy - 12, (gap + 8) * 2, 72, 4, '#25283e', null, 0);
    // Left cliff plateau
    ctx.fillStyle = '#736c70'; ctx.strokeStyle = '#44403C'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 156, cy - 12); ctx.lineTo(cx - gap, cy - 12); ctx.lineTo(cx - gap + 12, cy + 16);
    ctx.lineTo(cx - gap - 6, cy + 58); ctx.lineTo(cx - 156, cy + 58); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, cx - 156, cy - 16, 156 - gap, 8, 2, '#5a9e68', null, 0);
    // Right cliff plateau
    ctx.fillStyle = '#736c70';
    ctx.beginPath();
    ctx.moveTo(cx + gap, cy - 12); ctx.lineTo(cx + 156, cy - 12); ctx.lineTo(cx + 156, cy + 58);
    ctx.lineTo(cx + gap + 6, cy + 58); ctx.lineTo(cx + gap - 12, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, cx + gap, cy - 16, 156 - gap, 8, 2, '#5a9e68', null, 0);
    // Two opposing figures on opposite cliff edges
    drawPerson(ctx, cx - gap - 36, cy - 34, 0.85 * p1, '#517baa', {});
    drawPerson(ctx, cx + gap + 36, cy - 34, 0.85 * p1, '#ce5463', {});
    // Double-headed width arrow showing widening divide
    if (p2 > 0.2) {
      drawArrow(ctx, cx - 6, cy + 18, cx - gap + 8, cy + 18, '#f3cc64', 2, 7);
      drawArrow(ctx, cx + 6, cy + 18, cx + gap - 8, cy + 18, '#f3cc64', 2, 7);
    }
    drawTag(ctx, cx - 110, cy - 66, '立场 A', '#e0ecf7', '#3b5684', 11);
    drawTag(ctx, cx + 110, cy - 66, '立场 B', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 36, '深刻鸿沟分歧', '#25283e', p3, -0.05);
    ctx.restore();
  },

  'obtuse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: geometric angle opening from sharp acute (35°) to wide obtuse (145°)
    const vx = cx - 76, vy = cy + 32;
    const ang = lerp(-Math.PI * 0.22, -Math.PI * 0.82, p2);
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(vx + 68, vy); ctx.lineTo(vx, vy); ctx.lineTo(vx + Math.cos(ang) * 68, vy + Math.sin(ang) * 68); ctx.stroke();
    ctx.fillStyle = 'rgba(245,158,11,0.28)'; ctx.beginPath(); ctx.moveTo(vx, vy); ctx.arc(vx, vy, 30, ang, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ad6a33'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(Math.round(lerp(40, 148, p2)) + '°', vx + 8, vy - 36);
    // Right: bright idea dart bouncing harmlessly off a thick dull head/helmet
    const hx = cx + 88, hy = cy + 6;
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(hx, hy, 28 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Blank uncomprehending eyes
    ctx.fillStyle = '#52566e'; ctx.beginPath(); ctx.arc(hx - 10, hy - 4, 3, 0, Math.PI * 2); ctx.arc(hx + 10, hy - 4, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hx - 8, hy + 10); ctx.lineTo(hx + 8, hy + 10); ctx.stroke();
    // Idea lightbulb arrow rebounding
    const bx = p2 < 0.5 ? lerp(cx + 4, hx - 34, p2 * 2) : lerp(hx - 34, cx + 16, (p2 - 0.5) * 2);
    const by = p2 < 0.5 ? cy - 22 : lerp(cy - 22, cy - 52, (p2 - 0.5) * 2);
    drawLightbulb(ctx, bx, by, 0.72 * p1, 0.9);
    drawTag(ctx, cx - 96, cy - 62, '钝角变钝', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 88, cy - 62, '提示弹开', '#f5f4f6', '#41455d', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy + 28, '迟钝愚钝', '#ad6a33', p3, -0.06);
    ctx.restore();
  },

  'ascendant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rising golden arc & glowing sun/star ascending from lower left to upper right
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2.6; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 44); ctx.quadraticCurveTo(cx - 16, cy + 26, cx + 98, cy - 44); ctx.stroke();
    ctx.setLineDash([]);
    const sx = lerp(cx - 118, cx + 88, p2), sy = lerp(cy + 36, cy - 38, p2) - Math.sin(p2 * Math.PI) * 10;
    // Radiant golden rays around the rising sun
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(t * 2);
    ctx.strokeStyle = 'rgba(245,158,11,0.55)'; ctx.lineWidth = 2.4;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 22, Math.sin(a) * 22); ctx.lineTo(Math.cos(a) * (30 + 8 * p2), Math.sin(a) * (30 + 8 * p2)); ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, 19 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Ascending bar columns underneath showing dominant rise
    for (let i = 0; i < 5; i++) {
      const bh = (16 + i * 14) * clamp01(p2 * 1.4 - i * 0.12);
      rrect(ctx, cx - 122 + i * 48, cy + 52 - bh, 26, bh, 3, i === 4 ? '#edaa44' : '#FDE68A', '#ce8837', 1.2);
    }
    drawTag(ctx, cx - 102, cy - 60, '势头攀升', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 102, cy + 44, '占据主宰', '#edaa44', '#fffdf9', 11);
    if (p3 > 0) drawStamp(ctx, cx - 18, cy - 28, '上升主宰', '#ce8837', p3, -0.07);
    ctx.restore();
  },

  'swear'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Vertical divider splitting solemn oath (left) vs angry cursing (right)
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 64); ctx.lineTo(cx, cy + 54); ctx.stroke(); ctx.setLineDash([]);
    // Left: solemn hand on law book with golden oath radiance
    rrect(ctx, cx - 128, cy + 16, 76, 26, 4, '#1E3A8A', '#3b5684', 1.8);
    ctx.fillStyle = '#FDE68A'; ctx.fillRect(cx - 120, cy + 20, 60, 4);
    const handY = lerp(cy - 18, cy + 10, p2);
    rrect(ctx, cx - 108, handY - 12, 36, 18, 6, '#FDBA74', '#ad5639', 1.4);
    if (p2 > 0.4) drawSparkle(ctx, cx - 90, cy - 28, 9, '#edaa44', t * 3);
    // Right: fuming red face shouting jagged curse bubble (#@!*)
    const sh = Math.sin(t * 28) * 2.5 * p2;
    ctx.fillStyle = '#FCA5A5'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 58 + sh, cy + 20, 20 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Angry V eyebrows
    ctx.strokeStyle = '#7F1D1D'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx + 48 + sh, cy + 12); ctx.lineTo(cx + 56 + sh, cy + 16); ctx.moveTo(cx + 68 + sh, cy + 12); ctx.lineTo(cx + 60 + sh, cy + 16); ctx.stroke();
    // Comic curse speech bubble
    if (p2 > 0.2) {
      rrect(ctx, cx + 66, cy - 42, 82 * p2, 34 * p2, 8, '#ffe4df', '#ce5463', 1.8);
      ctx.fillStyle = '#ab3d52'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('#@!*', cx + 107, cy - 20);
    }
    drawTag(ctx, cx - 90, cy - 60, '庄严宣誓', '#e0ecf7', '#3b5684', 11);
    drawTag(ctx, cx + 90, cy - 60, '怒极咒骂', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '宣誓 / 咒骂', '#ab3d52', p3, -0.05);
    ctx.restore();
  },

  'compendium'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: stack of 4 thick encyclopedias
    const cols = ['#3B82F6', '#65ae84', '#edaa44', '#8B5CF6'];
    cols.forEach((c, i) => {
      const bx = lerp(cx - 148, cx - 84, p2 * 0.6);
      rrect(ctx, bx, cy + 28 - i * 18, 66 * (1 - 0.25 * p2), 15, 3, c, '#31354c', 1.2);
    });
    // Center: golden compression funnel
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 32, cy - 36); ctx.lineTo(cx + 22, cy - 12); ctx.lineTo(cx + 22, cy + 16); ctx.lineTo(cx - 32, cy + 40);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    drawArrow(ctx, cx - 24, cy + 2, cx + 16, cy + 2, '#ad6a33', 2.4, 7);
    // Right: single sleek pocket compendium handbook with ribbon bookmark
    const bw = 72 * clamp01(p1 + 0.3 * p2);
    rrect(ctx, cx + 44, cy - 34, bw, 78, 6, '#3b5684', '#1E3A8A', 2);
    rrect(ctx, cx + 52, cy - 26, bw - 16, 62, 3, '#EFF6FF', '#93C5FD', 1);
    ctx.strokeStyle = '#517baa'; ctx.lineWidth = 2;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath(); ctx.moveTo(cx + 60, cy - 14 + k * 12); ctx.lineTo(cx + 60 + 36 * p2, cy - 14 + k * 12); ctx.stroke();
    }
    ctx.fillStyle = '#eb6b6f'; ctx.fillRect(cx + 92, cy + 44, 7, 14 * p2);
    drawTag(ctx, cx - 108, cy - 60, '海量典籍', '#EDE9FE', '#5B21B6', 11);
    drawTag(ctx, cx + 82, cy - 60, '浓缩精华', '#e0ecf7', '#3b5684', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 36, '摘要 · 汇编', '#3b5684', p3, -0.06);
    ctx.restore();
  },

  'preternatural'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dashed dome representing normal natural order
    ctx.fillStyle = 'rgba(226,232,240,0.45)'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(cx - 48, cy + 46, 78 * p1, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    // Ordinary little pine tree grounded inside the natural dome
    ctx.fillStyle = '#65ae84'; ctx.beginPath();
    ctx.moveTo(cx - 48, cy + 2); ctx.lineTo(cx - 66, cy + 44); ctx.lineTo(cx - 30, cy + 44); ctx.closePath(); ctx.fill();
    // Floating luminous violet crystal soaring outside & above the natural dome
    const fx = lerp(cx - 48, cx + 82, p2), fy = lerp(cy + 14, cy - 26, p2) + Math.sin(t * 6) * 4;
    ctx.strokeStyle = 'rgba(139,92,246,0.45)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(fx, fy, 34 * p2, 12 * p2, -0.25, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#8B5CF6'; ctx.strokeStyle = '#5B21B6'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(fx, fy - 24); ctx.lineTo(fx + 16, fy); ctx.lineTo(fx, fy + 24); ctx.lineTo(fx - 16, fy);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    if (p2 > 0.3) {
      drawSparkle(ctx, fx - 26, fy - 18, 7, '#A78BFA', t * 4);
      drawSparkle(ctx, fx + 26, fy + 16, 6, '#edaa44', -t * 4);
    }
    drawTag(ctx, cx - 56, cy - 58, '自然常态', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 86, cy - 64, '超越边界', '#EDE9FE', '#8560b2', 11);
    if (p3 > 0) drawStamp(ctx, cx + 32, cy + 32, '超乎寻常', '#906bc1', p3, -0.06);
    ctx.restore();
  },

  'disinter'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Underground earth cross-section + green turf
    rrect(ctx, cx - 152, cy + 2, 304, 54, 4, '#714731', '#451A03', 1.6);
    rrect(ctx, cx - 152, cy - 4, 304, 8, 2, '#5a9e68', null, 0);
    // Stone tombstone on left
    ctx.fillStyle = '#98a1b9'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx - 118, cy - 4); ctx.lineTo(cx - 118, cy - 44 * p1);
    ctx.arc(cx - 98, cy - 44 * p1, 20, Math.PI, 0); ctx.lineTo(cx - 78, cy - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Excavated cavity in the soil
    ctx.fillStyle = '#451A03'; ctx.fillRect(cx - 24, cy + 2, 56, 42 * p2);
    // Buried golden relic chest rising upward out of the earth (dis- + in- + ter)
    const boxY = lerp(cy + 26, cy - 40, p2);
    rrect(ctx, cx - 18, boxY, 44, 24, 4, '#ce8837', '#fff1c8', 1.8);
    ctx.fillStyle = '#fff1c8'; ctx.fillRect(cx - 2, boxY + 8, 12, 8);
    // Shovel lifting alongside
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx + 58, cy - 52); ctx.lineTo(cx + 34, boxY + 12); ctx.stroke();
    drawArrow(ctx, cx + 4, cy + 44, cx + 4, cy - 54 * p2, '#edaa44', 2.4, 8);
    drawTag(ctx, cx - 98, cy + 36, '入土深埋', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 96, cy - 56, '掘土而出', '#DCFCE7', '#166534', 11);
    if (p3 > 0) drawStamp(ctx, cx + 76, cy + 28, '从墓中掘出', '#ad6a33', p3, 0.06);
    ctx.restore();
  },

  'postulate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Foundational cornerstone block dropping firmly into base (postulate = starting point)
    const baseY = lerp(cy - 18, cy + 22, p1);
    rrect(ctx, cx - 108, baseY, 216, 30, 6, '#3e659d', '#1E3A8A', 2);
    ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('假定前提 P₀ (Axiom)', cx, baseY + 19);
    // Logical theorem blocks rising step-by-step atop the postulate
    const t1 = clamp01(p2 * 2), t2 = clamp01((p2 - 0.45) / 0.55);
    if (t1 > 0) {
      rrect(ctx, cx - 84, cy - 16 * t1, 74, 28 * t1, 5, '#e0ecf7', '#517baa', 1.6);
      rrect(ctx, cx + 10, cy - 16 * t1, 74, 28 * t1, 5, '#e0ecf7', '#517baa', 1.6);
      drawArrow(ctx, cx - 47, cy + 20, cx - 47, cy + 12, '#3e659d', 2, 6);
      drawArrow(ctx, cx + 47, cy + 20, cx + 47, cy + 12, '#3e659d', 2, 6);
    }
    if (t2 > 0) {
      rrect(ctx, cx - 52, cy - 56 * t2, 104, 28 * t2, 6, '#EFF6FF', '#3e659d', 1.8);
      ctx.fillStyle = '#3b5684'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText('推演结论 Q', cx, cy - 38 * t2);
      drawArrow(ctx, cx, cy - 16, cx, cy - 26, '#517baa', 2, 6);
    }
    drawTag(ctx, cx - 114, cy - 58, '假定为真', '#e0ecf7', '#3b5684', 11);
    drawTag(ctx, cx + 114, cy - 58, '立论基石', '#E0E7FF', '#3730A3', 11);
    if (p3 > 0) drawStamp(ctx, cx + 88, cy + 2, '前提假定', '#3e659d', p3, 0.08);
    ctx.restore();
  },

  'terminus'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Railway track stretching from left to end buffer on right
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 154, cy + 38); ctx.lineTo(cx + 116, cy + 38); ctx.stroke();
    for (let x = -146; x <= 108; x += 18) { ctx.fillStyle = '#98a1b9'; ctx.fillRect(cx + x, cy + 38, 6, 6); }
    // Bold red-and-white railway buffer stop & Roman boundary pillar
    rrect(ctx, cx + 112, cy - 28 * p1, 28, 68 * p1, 4, '#e6e8f0', '#52566e', 2);
    rrect(ctx, cx + 102, cy + 12, 12, 26, 2, '#ce5463', '#7F1D1D', 1.6);
    ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.arc(cx + 126, cy - 38 * p1, 14 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fffdf9'; ctx.fillRect(cx + 117, cy - 41 * p1, 18, 6);
    // Train gliding from left and braking smoothly to a complete stop at buffer
    const tx = lerp(cx - 134, cx + 22, easeOut(p2));
    rrect(ctx, tx, cy - 2, 74, 34, 8, '#468cae', '#377997', 2);
    rrect(ctx, tx + 44, cy + 4, 22, 14, 3, '#BAE6FD', '#377997', 1);
    rrect(ctx, tx + 10, cy + 4, 24, 14, 3, '#BAE6FD', '#377997', 1);
    [tx + 16, tx + 58].forEach(wx => { ctx.fillStyle = '#31354c'; ctx.beginPath(); ctx.arc(wx, cy + 34, 7, 0, Math.PI * 2); ctx.fill(); });
    // Brake puff when halted
    if (p2 > 0.7) {
      ctx.fillStyle = 'rgba(148,163,184,0.6)';
      ctx.beginPath(); ctx.arc(tx + 78, cy - 14, 8 * (p2 - 0.6), 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 102, cy - 58, '行进终点', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 96, cy - 64, '界碑止步', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx - 26, cy - 34, '终点站', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'soak'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Clear glass water basin
    const waterTop = cy + 6 + 6 * p2;
    rrect(ctx, cx - 98, waterTop, 196, 46 - 6 * p2, 6, 'rgba(56,189,248,0.45)', '#468cae', 1.6);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx - 102, cy - 12); ctx.lineTo(cx - 102, cy + 52); ctx.lineTo(cx + 102, cy + 52); ctx.lineTo(cx + 102, cy - 12); ctx.stroke();
    // Porous yellow sponge dipping down into water and saturating deep blue
    const dip = Math.sin(p2 * Math.PI);
    const sy = lerp(cy - 44, cy + 6, dip);
    const sw = 84 * (1 + 0.12 * p2), sh = 40 * (1 + 0.12 * p2);
    rrect(ctx, cx - sw * 0.5, sy, sw, sh, 8, '#FDE047', '#CA8A04', 2);
    // Blue saturation rising inside the sponge
    const satH = sh * clamp01(p2 * 1.25);
    rrect(ctx, cx - sw * 0.5 + 2, sy + sh - satH, sw - 4, satH, 6, 'rgba(14,165,233,0.72)', null, 0);
    // Sponge pores
    ctx.fillStyle = 'rgba(161,98,7,0.35)';
    [[-24, 12], [-4, 24], [18, 14], [28, 28], [-16, 30]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(cx + dx, sy + dy, 3.5, 0, Math.PI * 2); ctx.fill();
    });
    // Heavy water droplets dripping off once soaked
    if (p2 > 0.65) {
      for (let i = -1; i <= 1; i++) {
        const dy = ((t * 70 + i * 19) % 24);
        ctx.fillStyle = '#468cae'; ctx.beginPath(); ctx.arc(cx + i * 24, sy + sh + 6 + dy, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx - 114, cy - 60, '浸入吸水', '#FEF9C3', '#854D0E', 11);
    drawTag(ctx, cx + 114, cy - 60, '充分湿透', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 42, '彻底湿透', '#468cae', p3, -0.05);
    ctx.restore();
  },

  'deplorable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dilapidated crooked shack leaking rain on the left
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 48); ctx.lineTo(cx - 138, cy - 4); ctx.lineTo(cx - 64, cy + 4); ctx.lineTo(cx - 68, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 146, cy - 2); ctx.lineTo(cx - 102, cy - 32 * p1); ctx.lineTo(cx - 56, cy + 6); ctx.stroke();
    // Weeping face / teardrops in center (de- + plor = weep bitterly)
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 6, cy + 2, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 6, cy + 16, 10, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    // Falling blue tears
    if (p2 > 0.1) {
      for (const dir of [-1, 1]) {
        const ty = cy + 6 + ((t * 60) % 28);
        ctx.fillStyle = '#79bfd5'; ctx.beginPath(); ctx.arc(cx + 6 + dir * 9, ty, 4, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Red condemnation gavel striking on right (reproach)
    ctx.save(); ctx.translate(cx + 98, cy + 18); ctx.rotate(lerp(-0.7, 0.15, p2));
    rrect(ctx, -18, -32, 36, 16, 3, '#ce5463', '#7F1D1D', 1.6);
    rrect(ctx, -3, -16, 6, 36, 2, '#895533', null, 0);
    ctx.restore();
    rrect(ctx, cx + 74, cy + 36, 48, 10, 3, '#714731', null, 0);
    drawTag(ctx, cx - 100, cy - 60, '惨状可悲', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 98, cy - 60, '令人斥责', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy - 36, '可悲 · 可鄙', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'unimpeachable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Gleaming crystalline emerald shield at center-right
    const sx = cx + 24, sy = cy + 2;
    ctx.fillStyle = '#ECFDF5'; ctx.strokeStyle = '#468c73'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 50 * p1); ctx.lineTo(sx + 42 * p1, sy - 34 * p1);
    ctx.lineTo(sx + 34 * p1, sy + 18 * p1); ctx.lineTo(sx, sy + 48 * p1);
    ctx.lineTo(sx - 34 * p1, sy + 18 * p1); ctx.lineTo(sx - 42 * p1, sy - 34 * p1);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Bold checkmark inside shield
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(sx - 16, sy + 2); ctx.lineTo(sx - 4, sy + 14); ctx.lineTo(sx + 18, sy - 14); ctx.stroke();
    // Three red accusation darts flying from left and bouncing/shattering off the shield
    [-26, 2, 28].forEach((dy, i) => {
      const tp = clamp01((p2 - i * 0.12) / 0.65);
      const hitX = sx - 44;
      const dx = tp < 0.65 ? lerp(cx - 148, hitX, tp / 0.65) : lerp(hitX, hitX - 38, (tp - 0.65) / 0.35);
      const yOff = tp < 0.65 ? dy : dy + (tp - 0.65) * (i === 1 ? -45 : 35);
      drawArrow(ctx, dx - 28, cy + yOff, dx, cy + yOff, '#eb6b6f', 2.2, 7);
      if (tp > 0.6 && tp < 0.85) drawSparkle(ctx, hitX, cy + dy, 8, '#65ae84', t * 6);
    });
    drawTag(ctx, cx - 102, cy - 60, '挑刺弹劾', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 96, cy - 60, '无懈可击', '#D1FAE5', '#065F46', 11);
    if (p3 > 0) drawStamp(ctx, cx + 24, cy + 32, '无可置疑', '#468c73', p3, -0.05);
    ctx.restore();
  },

  'insensible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Muted stone-grey unresponsive figure inside a thick grey isolation bubble
    ctx.fillStyle = 'rgba(148,163,184,0.22)'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, cy + 6, 48 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx, cy + 12, 0.92 * p1, '#6d748b', {});
    ctx.fillStyle = '#52566e'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('...', cx, cy - 26);
    // Left stimulus: ringing red alarm bell bouncing off
    const bellShake = Math.sin(t * 22) * 3 * p2;
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(cx - 108 + bellShake, cy - 6, 14 * p1, Math.PI, 0); ctx.lineTo(cx - 90 + bellShake, cy + 12); ctx.lineTo(cx - 126 + bellShake, cy + 12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#FCA5A5'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 82, cy + 2, 12 + 8 * p2, -0.6, 0.6); ctx.stroke();
    // Right stimulus: glowing pink heart / rose ignored
    ctx.fillStyle = '#d8759c';
    ctx.beginPath(); ctx.arc(cx + 98, cy - 4, 10 * p1, 0, Math.PI * 2); ctx.arc(cx + 114, cy - 4, 10 * p1, 0, Math.PI * 2);
    ctx.moveTo(cx + 89, cy); ctx.lineTo(cx + 106, cy + 20); ctx.lineTo(cx + 123, cy); ctx.fill();
    if (p2 > 0.3) drawCross(ctx, cx + 64, cy + 4, 10, '#6d748b', 2.4);
    drawTag(ctx, cx - 104, cy - 58, '外界刺激', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 104, cy - 58, '毫无感应', '#f5f4f6', '#52566e', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '无知觉·冷漠', '#52566e', p3, -0.05);
    ctx.restore();
  },

  'reconvene'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central round conference table
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(cx, cy + 10, 44 * p1, 28 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Summoning radar rings radiating from table
    if (p2 > 0.05 && p2 < 0.85) {
      ctx.strokeStyle = `rgba(37,99,235,${1 - p2})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy + 10, 46 + 74 * p2, 30 + 44 * p2, 0, 0, Math.PI * 2); ctx.stroke();
    }
    // 5 delegates scattered at perimeter converging back around the table (re- + con- + vene)
    const cols = ['#517baa', '#468c73', '#ce8837', '#906bc1', '#ce5463'];
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
      const rX = lerp(132, 66, p2), rY = lerp(68, 42, p2);
      const px = cx + Math.cos(ang) * rX, py = cy + 8 + Math.sin(ang) * rY;
      ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.arc(px, py, 10 * p1, 0, Math.PI * 2); ctx.fill();
      if (p2 < 0.75) drawArrow(ctx, cx + Math.cos(ang) * 112, cy + 8 + Math.sin(ang) * 58, cx + Math.cos(ang) * 84, cy + 8 + Math.sin(ang) * 48, cols[i], 1.6, 5);
    }
    drawTag(ctx, cx - 108, cy - 64, '休会分散', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 108, cy - 64, '再次聚齐', '#e0ecf7', '#3b5684', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 10, '重新召集', '#3e659d', p3, -0.05);
    ctx.restore();
  },

  'anachronistic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Medieval stone castle battlement on left
    rrect(ctx, cx - 148, cy - 26, 78, 76 * p1, 3, '#98a1b9', '#52566e', 1.8);
    for (let i = 0; i < 3; i++) rrect(ctx, cx - 148 + i * 28, cy - 40, 20, 16, 2, '#98a1b9', '#52566e', 1.4);
    ctx.fillStyle = '#41455d'; ctx.beginPath(); ctx.arc(cx - 109, cy + 50, 16, Math.PI, 0); ctx.fill();
    // Knight helmet figure in center
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 6, cy - 8, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#31354c'; ctx.fillRect(cx - 18, cy - 12, 24, 6);
    // Glowing modern smartphone popping into the knight's hand + Wi-Fi arcs
    const phX = lerp(cx + 128, cx + 44, p2);
    rrect(ctx, phX, cy - 18, 26, 46, 5, '#25283e', '#79bfd5', 2);
    rrect(ctx, phX + 3, cy - 12, 20, 34, 2, '#79bfd5', null, 0);
    if (p2 > 0.4) {
      ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(phX + 13, cy - 26, 7 + i * 7, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke();
      }
    }
    // Reverse spinning clock icon on far right (ana- + chron)
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 114, cy + 8, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const handA = -t * 10;
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx + 114, cy + 8); ctx.lineTo(cx + 114 + Math.cos(handA) * 14, cy + 8 + Math.sin(handA) * 14); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 64, '1300 古堡', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 104, cy - 64, '2026 手机', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx + 8, cy + 34, '时代错误', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'mordant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Speech bubble morphing into snapping metallic jagged jaws (mord = bite)
    const jawGap = lerp(22, 4, Math.abs(Math.sin(p2 * Math.PI * 2)));
    ctx.fillStyle = '#ffe4df'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.2;
    // Upper jaw with sharp teeth
    ctx.beginPath();
    ctx.moveTo(cx - 122, cy - jawGap); ctx.quadraticCurveTo(cx - 56, cy - 52 - jawGap, cx + 6, cy - jawGap);
    for (let i = 0; i < 4; i++) { ctx.lineTo(cx - 6 - i * 28, cy + 12 - jawGap); ctx.lineTo(cx - 20 - i * 28, cy - jawGap); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Lower jaw with sharp teeth
    ctx.beginPath();
    ctx.moveTo(cx - 122, cy + jawGap); ctx.quadraticCurveTo(cx - 56, cy + 52 + jawGap, cx + 6, cy + jawGap);
    for (let i = 0; i < 4; i++) { ctx.lineTo(cx - 6 - i * 28, cy - 12 + jawGap); ctx.lineTo(cx - 20 - i * 28, cy + jawGap); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Caustic acid droplets splashing onto a target badge on the right
    rrect(ctx, cx + 66, cy - 26, 72, 54, 8, '#F8FAFC', '#6d748b', 2);
    if (p2 > 0.2) {
      ctx.fillStyle = '#84CC16';
      for (let i = 0; i < 4; i++) {
        const ax = lerp(cx + 10, cx + 82 + i * 10, (p2 + i * 0.15) % 1);
        const ay = cy - 12 + i * 11;
        ctx.beginPath(); ctx.arc(ax, ay, 5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx - 72, cy - 66, 'mord 啃咬', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 100, cy - 60, '苛刻刺痛', '#ECFCCB', '#3F6212', 11);
    if (p3 > 0) drawStamp(ctx, cx + 28, cy + 32, '尖酸刻薄', '#ce5463', p3, -0.07);
    ctx.restore();
  },

  'royalty'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: royal golden crown resting on purple velvet cushion
    rrect(ctx, cx - 144, cy + 16, 92, 26, 12, '#855fa0', '#654278', 1.8);
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 128, cy + 14); ctx.lineTo(cx - 134, cy - 20 * p1); ctx.lineTo(cx - 114, cy - 2);
    ctx.lineTo(cx - 98, cy - 28 * p1); ctx.lineTo(cx - 82, cy - 2); ctx.lineTo(cx - 62, cy - 20 * p1);
    ctx.lineTo(cx - 68, cy + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Right: published book / vinyl record sending golden % royalty coins
    rrect(ctx, cx + 52, cy - 26, 56, 68, 5, '#e0ecf7', '#3e659d', 2);
    ctx.fillStyle = '#3b5684'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('©', cx + 80, cy + 12);
    // Stream of golden % coins arcing from book toward royal coffer
    for (let i = 0; i < 3; i++) {
      const cp = clamp01((p2 * 1.4 - i * 0.22));
      const coinX = lerp(cx + 50, cx - 42, cp), coinY = lerp(cy + 4, cy - 18, cp) - Math.sin(cp * Math.PI) * 26;
      ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(coinX, coinY, 10 * (cp > 0 ? 1 : 0), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (cp > 0.05) { ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('%', coinX, coinY + 3.5); }
    }
    drawTag(ctx, cx - 98, cy - 60, '皇家身份', '#F3E8FF', '#6B21A8', 11);
    drawTag(ctx, cx + 82, cy - 60, '作品版税', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 32, '皇室 · 版税', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'effusive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Goblet/vessel at center rapidly filling and overflowing wildly (ef- + fus = pour out)
    ctx.fillStyle = '#FDF2F8'; ctx.strokeStyle = '#bc578a'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - 34, cy - 16); ctx.lineTo(cx + 34, cy - 16); ctx.lineTo(cx + 22, cy + 36); ctx.lineTo(cx - 22, cy + 36);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    const fillH = 50 * clamp01(p1 * 0.6 + p2 * 0.8);
    ctx.fillStyle = '#F472B6'; ctx.fillRect(cx - 24, cy + 34 - fillH, 48, fillH);
    // Cascading fountains of hearts, stars, and "!!!" gushing out both sides
    if (p2 > 0.1) {
      for (let i = 0; i < 8; i++) {
        const dir = i % 2 === 0 ? -1 : 1;
        const fp = (p2 * 1.5 + i * 0.13) % 1;
        const px = cx + dir * (16 + fp * 108);
        const py = cy - 16 - Math.sin(fp * Math.PI) * (54 - (i % 3) * 10) + fp * 48;
        if (i % 2 === 0) {
          ctx.fillStyle = '#d8759c'; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
        } else {
          drawSparkle(ctx, px, py, 7, '#edaa44', t * 5 + i);
        }
      }
      ctx.fillStyle = '#BE185D'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!!!', cx, cy - 42 - 10 * Math.sin(t * 10));
    }
    drawTag(ctx, cx - 104, cy - 60, '情感倾泻', '#FCE7F3', '#9D174D', 11);
    drawTag(ctx, cx + 104, cy - 60, '溢于言表', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '感情泛滥', '#bc578a', p3, -0.06);
    ctx.restore();
  },

  'gainsay'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left debater making an affirmative claim
    drawPerson(ctx, cx - 118, cy + 16, 0.92 * p1, '#517baa', {});
    rrect(ctx, cx - 92, cy - 42, 76, 34, 8, '#e0ecf7', '#517baa', 1.8);
    ctx.fillStyle = '#3b5684'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('YES / 真', cx - 54, cy - 20);
    // Right debater leaning in and firing bold opposing claim (gain- = against + say)
    drawPerson(ctx, cx + 118, cy + 16, 0.92 * p1, '#ce5463', {});
    const bx = lerp(cx + 42, cx - 14, p2);
    rrect(ctx, bx, cy - 42, 78, 34, 8, '#ffe4df', '#ce5463', 2);
    ctx.fillStyle = '#873448'; ctx.fillText('NO! / 假', bx + 39, cy - 20);
    // Collision spark & red X over left claim
    if (p2 > 0.6) {
      drawSparkle(ctx, cx - 14, cy - 24, 11, '#edaa44', t * 6);
      drawCross(ctx, cx - 54, cy - 25, 16 * ((p2 - 0.6) / 0.4), '#ce5463', 3.2);
    }
    drawTag(ctx, cx - 102, cy - 66, '提出断言', '#e0ecf7', '#3b5684', 11);
    drawTag(ctx, cx + 102, cy - 66, '针锋唱反调', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '否认 · 反对', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'dissemble'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // True anxious/secretive face at center
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 38 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx, cy + 18, 12, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.fillStyle = '#79bfd5'; ctx.beginPath(); ctx.arc(cx + 22, cy - 16, 4.5, 0, Math.PI * 2); ctx.fill();
    // Cheerful golden theater mask sliding smoothly from right to cover the true face
    const mx = lerp(cx + 106, cx + 6, p2);
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(mx, cy, 36 * p1, 42 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#895533';
    ctx.beginPath(); ctx.arc(mx - 12, cy - 8, 3.5, 0, Math.PI * 2); ctx.arc(mx + 12, cy - 8, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(mx, cy + 4, 15, 0.15, Math.PI - 0.15); ctx.stroke();
    // Stick handle holding the mask
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(mx + 26, cy + 28); ctx.lineTo(mx + 44, cy + 54); ctx.stroke();
    drawTag(ctx, cx - 98, cy - 58, '隐藏真相', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 98, cy - 58, '假面伪装', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx - 26, cy + 34, '假象掩饰', '#ce8837', p3, -0.07);
    ctx.restore();
  },

  'apt'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: puzzle frame with a cutout slot and matching piece snapping right in (aptus = fitted)
    rrect(ctx, cx - 144, cy - 28, 86, 68, 6, '#e0ecf7', '#517baa', 1.8);
    rrect(ctx, cx - 114, cy - 8, 30, 30, 4, '#fffdf9', '#93C5FD', 1.5);
    const px = lerp(cx - 42, cx - 114, p2), py = lerp(cy - 44, cy - 8, p2);
    rrect(ctx, px, py, 30, 30, 4, '#517baa', '#1E3A8A', 1.8);
    if (p2 > 0.85) drawSparkle(ctx, cx - 99, cy + 7, 12, '#edaa44', t * 5);
    // Right: quick-minded student with glowing lightbulb flashing on (intelligent / responsive)
    drawPerson(ctx, cx + 76, cy + 20, 0.92 * p1, '#468c73', {});
    drawLightbulb(ctx, cx + 76, cy - 36, 0.95 * p1, p2);
    if (p2 > 0.4) {
      drawArrow(ctx, cx + 16, cy + 16, cx + 48, cy + 4, '#65ae84', 2.2, 7);
    }
    drawTag(ctx, cx - 100, cy - 60, '恰当贴合', '#e0ecf7', '#3b5684', 11);
    drawTag(ctx, cx + 86, cy - 66, '一点就通', '#D1FAE5', '#065F46', 11);
    if (p3 > 0) drawStamp(ctx, cx + 4, cy + 32, '恰当 · 聪敏', '#468c73', p3, -0.06);
    ctx.restore();
  },

  'pucker'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: sour yellow lemon slice squeezing a tart drop
    ctx.fillStyle = '#FDE047'; ctx.strokeStyle = '#CA8A04'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 98, cy - 4, 28 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath(); ctx.moveTo(cx - 98, cy - 4); ctx.lineTo(cx - 98 + Math.cos(a) * 24, cy - 4 + Math.sin(a) * 24); ctx.stroke();
    }
    // Right: face/lips & drawstring pouch pinching tightly inward into radial wrinkles
    const rx = cx + 56, ry = cy + 4;
    const wLip = lerp(34, 12, p2), hLip = lerp(12, 18, p2);
    ctx.fillStyle = '#FDA4AF'; ctx.strokeStyle = '#c24f72'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(rx, ry, wLip, hLip, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Radial contraction wrinkle lines & inward arrows
    ctx.strokeStyle = '#9F1239'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(rx + Math.cos(a) * (wLip + 4), ry + Math.sin(a) * (hLip + 4));
      ctx.lineTo(rx + Math.cos(a) * (wLip + 14 * p2), ry + Math.sin(a) * (hLip + 14 * p2));
      ctx.stroke();
    }
    drawArrow(ctx, cx - 54, cy + 4, cx + 6, cy + 4, '#CA8A04', 2, 7);
    drawTag(ctx, cx - 98, cy - 58, '酸涩刺激', '#FEF9C3', '#854D0E', 11);
    drawTag(ctx, cx + 62, cy - 58, '向心收缩', '#FFE4E6', '#9F1239', 11);
    if (p3 > 0) drawStamp(ctx, cx - 8, cy + 36, '撇嘴 · 起褶', '#c24f72', p3, -0.06);
    ctx.restore();
  },

  'harbor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Calm turquoise harbor bay enclosed by a curved stone breakwater
    rrect(ctx, cx - 152, cy - 20, 304, 74, 8, '#def2f5', '#468cae', 1.4);
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx - 26, cy + 14, 62 * p1, Math.PI * 0.35, Math.PI * 1.65); ctx.stroke();
    // Small sailboat sailing from stormy right waters into the sheltered cove
    const bx = lerp(cx + 114, cx - 32, p2);
    ctx.fillStyle = '#895533';
    ctx.beginPath(); ctx.moveTo(bx - 18, cy + 20); ctx.lineTo(bx + 18, cy + 20); ctx.lineTo(bx + 12, cy + 30); ctx.lineTo(bx - 12, cy + 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(bx, cy - 8); ctx.lineTo(bx + 16, cy + 16); ctx.lineTo(bx, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Metaphorical heart silhouette on right keeping a secret flame inside (harbor a thought)
    const hx = cx + 96, hy = cy - 36;
    ctx.fillStyle = '#FCE7F3'; ctx.strokeStyle = '#bc578a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(hx - 10, hy, 12 * p1, 0, Math.PI * 2); ctx.arc(hx + 10, hy, 12 * p1, 0, Math.PI * 2);
    ctx.moveTo(hx - 21, hy + 4); ctx.lineTo(hx, hy + 26); ctx.lineTo(hx + 21, hy + 4); ctx.fill(); ctx.stroke();
    if (p2 > 0.3) drawSparkle(ctx, hx, hy + 6, 7, '#edaa44', t * 4);
    drawTag(ctx, cx - 96, cy - 60, '避风庇护', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 96, cy - 66, '心怀暗藏', '#FCE7F3', '#9D174D', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 28, '隐匿 · 心怀', '#377997', p3, -0.05);
    ctx.restore();
  },

  'plastic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: soft clay lump morphing smoothly into a sculpted vase (pliable / moldable)
    rrect(ctx, cx - 134, cy + 34, 88, 10, 3, '#98a1b9', '#52566e', 1.4);
    const neckW = lerp(30, 12, p2), bellyW = lerp(30, 34, p2);
    ctx.fillStyle = '#FB923C'; ctx.strokeStyle = '#ad5639'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 90 - neckW, cy - 28 * p1); ctx.lineTo(cx - 90 + neckW, cy - 28 * p1);
    ctx.quadraticCurveTo(cx - 90 + bellyW, cy + 4, cx - 90 + 20, cy + 34);
    ctx.lineTo(cx - 90 - 20, cy + 34); ctx.quadraticCurveTo(cx - 90 - bellyW, cy + 4, cx - 90 - neckW, cy - 28 * p1);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Right: shiny neon artificial flower in a pot (artificial / fake)
    rrect(ctx, cx + 64, cy + 16, 44, 30, 4, '#ced5e2', '#52566e', 1.6);
    ctx.strokeStyle = '#22C55E'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx + 86, cy + 16); ctx.lineTo(cx + 86, cy - 20); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + p2 * 0.4;
      ctx.fillStyle = '#F472B6'; ctx.strokeStyle = '#bc578a'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(cx + 86 + Math.cos(a) * 14, cy - 22 + Math.sin(a) * 14, 9, 5, a, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#fffdf9'; ctx.beginPath(); ctx.arc(cx + 82, cy - 26, 3.5, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 90, cy - 60, '随手可塑', '#FFEDD5', '#9A3412', 11);
    drawTag(ctx, cx + 86, cy - 60, '虚假塑料感', '#FCE7F3', '#9D174D', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '可塑 · 虚假', '#ad5639', p3, -0.05);
    ctx.restore();
  },

  'deify'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rising marble temple pedestal elevating an ordinary person to divine status
    const lift = 34 * p2;
    rrect(ctx, cx - 38, cy + 44 - lift, 76, 12 + lift, 4, '#f5f4f6', '#98a1b9', 1.8);
    // Golden radiant halo & sunbeams blooming behind head
    if (p2 > 0.15) {
      ctx.save(); ctx.translate(cx, cy - 10 - lift);
      ctx.strokeStyle = `rgba(245,158,11,${0.7 * p2})`; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, 26 * p2, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + t * 0.8;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 30 * p2, Math.sin(a) * 30 * p2); ctx.lineTo(Math.cos(a) * 44 * p2, Math.sin(a) * 44 * p2); ctx.stroke();
      }
      ctx.restore();
    }
    drawPerson(ctx, cx, cy + 14 - lift, 0.92 * p1, '#ce8837', {});
    // Two admirers bowing on left and right below
    drawPerson(ctx, cx - 102, cy + 26, 0.75 * p1, '#52566e', {});
    drawPerson(ctx, cx + 102, cy + 26, 0.75 * p1, '#52566e', {});
    drawArrow(ctx, cx - 76, cy + 16, cx - 44, cy - 8, '#edaa44', 2, 6);
    drawArrow(ctx, cx + 76, cy + 16, cx + 44, cy - 8, '#edaa44', 2, 6);
    drawTag(ctx, cx - 104, cy - 60, 'dei- 神明', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 104, cy - 60, '顶礼崇拜', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 26, '奉若神明', '#ce8837', p3, -0.05);
    ctx.restore();
  },

  'scorn'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Offered scroll/gift pushed away toward left
    const gx = lerp(cx - 28, cx - 122, p2), gRot = -0.35 * p2;
    ctx.save(); ctx.translate(gx, cy + 22); ctx.rotate(gRot);
    rrect(ctx, -20, -16, 40, 32, 4, '#fff1c8', '#ce8837', 1.6);
    ctx.fillStyle = '#eb6b6f'; ctx.fillRect(-3, -16, 6, 32);
    ctx.restore();
    // Haughty figure on the right turning nose up and waving dismissively
    const hx = cx + 68, hy = cy - 6;
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(hx, hy, 26 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Raised arrogant eyebrow + downturned sneer mouth
    ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(hx - 14, hy - 8); ctx.lineTo(hx - 4, hy - 6); ctx.moveTo(hx + 4, hy - 10); ctx.lineTo(hx + 14, hy - 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hx - 10, hy + 10); ctx.quadraticCurveTo(hx, hy + 4, hx + 10, hy + 12); ctx.stroke();
    // Dismissive sweeping hand pushing left
    drawArrow(ctx, cx + 32, cy + 16, cx - 68 * p2, cy + 16, '#6d748b', 3, 9);
    if (p2 > 0.25) {
      rrect(ctx, cx + 100, cy - 42, 44, 24, 6, '#f5f4f6', '#6d748b', 1.4);
      ctx.fillStyle = '#41455d'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('哼!', cx + 122, cy - 26);
    }
    drawTag(ctx, cx - 102, cy - 60, '推开拒斥', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 68, cy - 60, '嗤之以鼻', '#f5f4f6', '#41455d', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy - 22, '轻蔑不屑', '#52566e', p3, -0.07);
    ctx.restore();
  },

  'absent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: empty dashed seat outline at desk (身不在 / not present)
    rrect(ctx, cx - 144, cy + 20, 88, 12, 3, '#895533', '#714731', 1.4);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx - 100, cy - 18, 14 * p1, 0, Math.PI * 2); ctx.stroke();
    rrect(ctx, cx - 118, cy - 2, 36, 22, 6, 'rgba(148,163,184,0.1)', '#98a1b9', 1.6);
    ctx.setLineDash([]);
    // Right: student at desk whose mind-cloud drifts upward (神不在 / lost in thought)
    rrect(ctx, cx + 32, cy + 20, 88, 12, 3, '#895533', '#714731', 1.4);
    drawPerson(ctx, cx + 76, cy + 4, 0.85 * p1, '#517baa', {});
    const cloudY = lerp(cy - 18, cy - 48, p2), cloudX = lerp(cx + 76, cx + 114, p2);
    ctx.fillStyle = 'rgba(224,242,254,0.88)'; ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cloudX - 12, cloudY, 12 * p2, 0, Math.PI * 2); ctx.arc(cloudX + 4, cloudY - 4, 15 * p2, 0, Math.PI * 2); ctx.arc(cloudX + 18, cloudY, 11 * p2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#468cae'; ctx.beginPath(); ctx.arc(cx + 88, cy - 18, 3, 0, Math.PI * 2); ctx.arc(cx + 96, cy - 28, 4.5, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 100, cy - 60, '空位缺席', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 76, cy - 64, '心不在焉', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 36, '缺席 · 走神', '#468cae', p3, -0.05);
    ctx.restore();
  },

  'sophisticated'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: crude simple wooden wheel
    ctx.fillStyle = '#D6D3D1'; ctx.strokeStyle = '#736c70'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 106, cy + 4, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 130, cy + 4); ctx.lineTo(cx - 82, cy + 4); ctx.moveTo(cx - 106, cy - 20); ctx.lineTo(cx - 106, cy + 28); ctx.stroke();
    drawArrow(ctx, cx - 72, cy + 4, cx - 34, cy + 4, '#9983d4', 2.4, 8);
    // Right: intricate interlocking Swiss watch gearwork (complex & refined)
    rrect(ctx, cx - 22, cy - 42, 168, 92, 14, '#EEF2FF', '#7664bd', 2);
    drawGear(ctx, cx + 22, cy + 6, 26 * p1, 10, t * 2.4, '#C7D2FE', '#6a53a5');
    drawGear(ctx, cx + 68, cy - 10, 18 * p2, 8, -t * 3.4, '#FDE68A', '#ad6a33');
    drawGear(ctx, cx + 82, cy + 24, 16 * p2, 8, t * 3.8, '#A5F3FC', '#0E7490');
    // Sleek monocle/ruby jewel pivot
    ctx.fillStyle = '#d8759c'; ctx.beginPath(); ctx.arc(cx + 22, cy + 6, 6, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.5) drawSparkle(ctx, cx + 124, cy - 24, 8, '#7664bd', t * 4);
    drawTag(ctx, cx - 106, cy - 58, '简陋初级', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 66, cy - 62, '精密老练', '#E0E7FF', '#3730A3', 11);
    if (p3 > 0) drawStamp(ctx, cx + 64, cy + 32, '精密 · 老于世故', '#6a53a5', p3, -0.05);
    ctx.restore();
  },

  'fetter'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stylized foot & ankle stepping right (fetter ~ foot)
    const fx = cx - 44;
    ctx.fillStyle = '#FDBA74'; ctx.strokeStyle = '#9A3412'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(fx - 14, cy - 42); ctx.lineTo(fx + 10, cy - 42); ctx.lineTo(fx + 10, cy + 16);
    ctx.lineTo(fx + 42, cy + 26); ctx.lineTo(fx + 42, cy + 40); ctx.lineTo(fx - 18, cy + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Heavy iron shackle cuff snapping around the ankle
    const cuffGap = lerp(26, 0, clamp01(p2 * 1.4));
    rrect(ctx, fx - 20 - cuffGap, cy + 2, 18, 18, 4, '#52566e', '#25283e', 2);
    rrect(ctx, fx - 2 + cuffGap, cy + 2, 18, 18, 4, '#52566e', '#25283e', 2);
    // Iron chain links stretching to a heavy iron ball on the right
    if (p2 > 0.25) {
      ctx.strokeStyle = '#41455d'; ctx.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.ellipse(fx + 28 + i * 20, cy + 16 + i * 5, 11, 5, 0.2, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#31354c'; ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + 96, cy + 26, 24 * clamp01((p2 - 0.2) / 0.5), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    drawTag(ctx, cx - 98, cy - 58, '足部迈步', '#FFEDD5', '#9A3412', 11);
    drawTag(ctx, cx + 96, cy - 58, '铁镣束缚', '#e6e8f0', '#31354c', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy - 26, '枷锁束缚', '#41455d', p3, -0.07);
    ctx.restore();
  },

  'distain'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Crisp white silk banner / certificate of honor
    rrect(ctx, cx - 72, cy - 44, 144, 92 * p1, 6, '#fffdf9', '#98a1b9', 2);
    // Golden honor ribbon seal at top right of banner
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(cx + 42, cy - 18, 14 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#41455d'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('声誉 · HONOR', cx - 10, cy - 14);
    // Dark ink splatters spreading across the white fabric (dis- + stain)
    if (p2 > 0.1) {
      ctx.fillStyle = 'rgba(88,28,135,0.78)';
      [[-24, 12, 22], [12, 20, 18], [-4, -4, 15], [34, 8, 12], [-38, -8, 10]].forEach(([dx, dy, r], i) => {
        const rr = r * clamp01((p2 - i * 0.08) * 1.6);
        ctx.beginPath(); ctx.arc(cx + dx, cy + dy, rr, 0, Math.PI * 2); ctx.fill();
      });
    }
    // Dripping ink brush sweeping from left
    const bx = lerp(cx - 146, cx - 54, p2);
    ctx.strokeStyle = '#654278'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx - 32, cy - 26); ctx.lineTo(bx + 12, cy + 8); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 60, '洁白声誉', '#F8FAFC', '#41455d', 11);
    drawTag(ctx, cx + 108, cy - 60, '墨渍玷污', '#F3E8FF', '#654278', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 30, '玷污贬损', '#6B21A8', p3, -0.06);
    ctx.restore();
  },

  'emulate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Twin-lane running track + checkered finish line on right
    rrect(ctx, cx - 152, cy - 28, 304, 72, 8, '#FFF7ED', '#d46c42', 1.6);
    ctx.strokeStyle = '#FB923C'; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 8); ctx.lineTo(cx + 148, cy + 8); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + 114, cy - 28); ctx.lineTo(cx + 114, cy + 44); ctx.stroke();
    // Lane 1: Golden mentor/rival running steadily ahead
    const r1x = lerp(cx - 76, cx + 72, p2);
    drawPerson(ctx, r1x, cy - 12, 0.8 * p1, '#ce8837', {});
    // Lane 2: Determined emulator starting behind, matching stride, then surging past!
    const r2x = lerp(cx - 126, cx + 118, p2 * p2 * 0.65 + p2 * 0.35);
    drawPerson(ctx, r2x, cy + 24, 0.85 * p1, '#517baa', {});
    if (p2 > 0.3) drawArrow(ctx, r2x - 36, cy + 24, r2x - 14, cy + 24, '#517baa', 2.4, 7);
    if (p2 > 0.85) drawSparkle(ctx, cx + 118, cy + 4, 10, '#edaa44', t * 5);
    drawTag(ctx, cx - 96, cy - 60, '榜样领跑', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 96, cy - 60, '追赶超越', '#e0ecf7', '#3b5684', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 32, '效仿并超越', '#517baa', p3, -0.05);
    ctx.restore();
  },

  'pedestrian'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Bottom: zebra crosswalk with a walking pedestrian (ped = foot)
    rrect(ctx, cx - 150, cy + 22, 300, 32, 4, '#52566e', '#41455d', 1.4);
    for (let i = 0; i < 7; i++) ctx.fillStyle = '#F8FAFC', ctx.fillRect(cx - 134 + i * 42, cy + 32, 24, 10);
    const wx = lerp(cx - 118, cx + 98, p2);
    drawPerson(ctx, wx, cy + 12, 0.86 * p1, '#25283e', {});
    // Top: flat monotonous grey line (dull/uninspired) vs crossed-out exciting spark
    rrect(ctx, cx - 144, cy - 48, 288, 36, 6, '#F8FAFC', '#ced5e2', 1.4);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 128, cy - 30); ctx.lineTo(cx + 128 * p1, cy - 30); ctx.stroke();
    ctx.fillStyle = '#98a1b9'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('平淡无起伏 ... Zzz', cx, cy - 36);
    drawTag(ctx, cx - 102, cy - 66, '徒步行人', '#e6e8f0', '#41455d', 11);
    drawTag(ctx, cx + 102, cy - 66, '平庸无奇', '#f5f4f6', '#6d748b', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 2, '行人 · 平庸', '#52566e', p3, -0.05);
    ctx.restore();
  },

  'applause'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rhythmic clapping hands at center
    const clap = Math.abs(Math.sin(t * 18)) * 18 * p2;
    ctx.save(); ctx.translate(cx - 6 - clap, cy - 8); ctx.rotate(-0.28);
    rrect(ctx, -18, -24, 24, 42, 8, '#FDBA74', '#ad5639', 2);
    ctx.restore();
    ctx.save(); ctx.translate(cx + 6 + clap, cy - 8); ctx.rotate(0.28);
    rrect(ctx, -6, -24, 24, 42, 8, '#FDBA74', '#ad5639', 2);
    ctx.restore();
    // Golden acoustic clap bursts radiating out
    if (p2 > 0.1) {
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2.6;
      for (let i = -2; i <= 2; i++) {
        const a = -Math.PI * 0.5 + i * 0.42;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 26, cy - 18 + Math.sin(a) * 26);
        ctx.lineTo(cx + Math.cos(a) * (42 + 10 * Math.sin(t * 18)), cy - 18 + Math.sin(a) * (42 + 10 * Math.sin(t * 18))); ctx.stroke();
      }
      drawSparkle(ctx, cx - 58, cy - 36, 7, '#edaa44', t * 5);
      drawSparkle(ctx, cx + 58, cy - 36, 7, '#edaa44', -t * 5);
    }
    // Row of cheering audience silhouettes along bottom
    for (let i = -2; i <= 2; i++) {
      const bob = Math.sin(t * 14 + i) * 3 * p2;
      ctx.fillStyle = '#3B82F6'; ctx.beginPath(); ctx.arc(cx + i * 54, cy + 36 + bob, 11 * p1, 0, Math.PI * 2); ctx.fill();
      rrect(ctx, cx + i * 54 - 16, cy + 48 + bob, 32, 12, 6, '#517baa', null, 0);
    }
    drawTag(ctx, cx - 104, cy - 60, '齐声拍手', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 104, cy - 60, '热烈认可', '#e0ecf7', '#3b5684', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 20, '鼓掌认可', '#ce8837', p3, -0.05);
    ctx.restore();
  },

  'taper'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: slender tapering wax candle narrowing gracefully toward the tip (Old English tapor)
    const topW = lerp(18, 4, p2);
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 104 - topW, cy - 34 * p1); ctx.lineTo(cx - 104 + topW, cy - 34 * p1);
    ctx.lineTo(cx - 82, cy + 46); ctx.lineTo(cx - 126, cy + 46); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Warm flickering flame at candle tip
    ctx.fillStyle = '#e9874c'; ctx.beginPath();
    ctx.ellipse(cx - 104, cy - 46 * p1, 6, 11 + Math.sin(t * 16) * 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(cx - 104, cy - 43 * p1, 3.5, 0, Math.PI * 2); ctx.fill();
    // Right: 6 descending teal bars tapering smoothly down to near zero (diminish gradually)
    for (let i = 0; i < 6; i++) {
      const hBar = lerp(74, 8, i / 5) * clamp01(p2 * 1.4 - i * 0.08);
      rrect(ctx, cx - 22 + i * 28, cy + 46 - hBar, 18, hBar, 3, '#0D9488', '#115E59', 1.2);
    }
    if (p2 > 0.2) drawArrow(ctx, cx - 14, cy - 36, cx + 132, cy + 28, '#387e77', 2.2, 8);
    drawTag(ctx, cx - 104, cy - 66, '锥形细烛', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 76, cy - 60, '逐渐减弱', '#CCFBF1', '#115E59', 11);
    if (p3 > 0) drawStamp(ctx, cx + 32, cy + 12, '渐细 · 渐弱', '#387e77', p3, -0.06);
    ctx.restore();
  },

  'gawky'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Gangly tall figure with awkward bent elbows/knees tripping over oversized feet
    const wob = Math.sin(p2 * Math.PI * 3) * 0.18;
    ctx.save(); ctx.translate(cx - 14, cy + 4); ctx.rotate(wob);
    ctx.strokeStyle = '#387e77'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // Head
    ctx.fillStyle = '#CCFBF1'; ctx.beginPath(); ctx.arc(0, -44 * p1, 13 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Gangly torso
    ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 8); ctx.stroke();
    // Awkward zigzag arms flailing
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(-34, -8); ctx.lineTo(-48, -32); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(36, -26); ctx.lineTo(54, -8); ctx.stroke();
    // Tangled knocking knees & oversized clownish shoes
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(-18, 28); ctx.lineTo(12, 44); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(22, 26); ctx.lineTo(-10, 44); ctx.stroke();
    ctx.fillStyle = '#edaa44';
    ctx.beginPath(); ctx.ellipse(16, 44, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-14, 44, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Tilted tray & flying teacup slipping off the right hand
    const cupX = lerp(cx + 42, cx + 104, p2), cupY = lerp(cy - 12, cy + 28, p2) - Math.sin(p2 * Math.PI) * 32;
    ctx.save(); ctx.translate(cupX, cupY); ctx.rotate(p2 * 2.2);
    rrect(ctx, -10, -8, 20, 16, 3, '#fffdf9', '#468cae', 1.8);
    ctx.restore();
    drawTag(ctx, cx - 104, cy - 60, '手脚不协调', '#CCFBF1', '#115E59', 11);
    drawTag(ctx, cx + 102, cy - 60, '踉跄打翻', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 32, '举止笨拙', '#ce8837', p3, 0.07);
    ctx.restore();
  }
});
