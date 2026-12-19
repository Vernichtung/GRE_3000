// --- Bespoke Scenes 401-450 ---
Object.assign(SCENES, {
  'vitiate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Pristine golden contract parchment
    rrect(ctx, cx - 58, cy - 58, 116, 112, 8, '#FFFBEB', '#ce8837', 2);
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 40, cy - 36 + i * 16); ctx.lineTo(cx + 38, cy - 36 + i * 16); ctx.stroke();
    }
    // Integrity bar on right dropping as taint spreads
    rrect(ctx, cx + 82, cy - 52, 16, 98, 6, '#f5f4f6', '#ced5e2', 1.5);
    const barH = lerp(90, 22, p2);
    rrect(ctx, cx + 85, cy + 43 - barH, 10, barH, 4, p2 < 0.5 ? '#65ae84' : '#9a71b8', null, 0);
    // Tilting dark vial on top-left dripping "vice"
    ctx.save(); ctx.translate(cx - 102, cy - 48); ctx.rotate(lerp(-0.2, 0.75, p1));
    rrect(ctx, -12, -20, 24, 34, 6, '#654278', '#3B0764', 1.6);
    rrect(ctx, -6, -28, 12, 10, 2, '#855fa0', '#3B0764', 1.4);
    ctx.restore();
    // Falling dark drop & spreading blotch corroding seal
    const dropY = lerp(cy - 36, cy + 16, clamp01(p2 * 1.4));
    if (p2 > 0.02 && p2 < 0.72) {
      ctx.fillStyle = '#6B21A8'; ctx.beginPath(); ctx.arc(cx - 32 + p2 * 30, dropY, 6, 0, Math.PI * 2); ctx.fill();
    }
    const stainR = 46 * p2;
    if (stainR > 1) {
      ctx.fillStyle = 'rgba(88,28,135,0.42)';
      ctx.beginPath(); ctx.arc(cx, cy + 12, stainR, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#4C1D95'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 16 * p2, cy + 2); ctx.lineTo(cx + 4 * p2, cy + 16); ctx.lineTo(cx + 18 * p2, cy + 28); ctx.stroke();
    }
    drawTag(ctx, cx - 108, cy + 36, '滴入瑕疵', '#F3E8FF', '#6B21A8', 11);
    drawTag(ctx, cx + 106, cy - 68, '效力大损', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 12, '侵蚀削弱堕落', '#6B21A8', p3, -0.07);
    ctx.restore();
  },

  'collapse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Ground line
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 52); ctx.lineTo(cx + 150, cy + 52); ctx.stroke();
    // Left-center classical temple/building collapsing inward as pillars slip out
    const slip = 28 * p2, roofY = lerp(cy - 54, cy + 12, p2);
    for (const dir of [-1, 1]) {
      ctx.save(); ctx.translate(cx - 32 + dir * (46 + slip * 0.5), cy + 50); ctx.rotate(dir * p2 * 0.85);
      rrect(ctx, -7, -86 * p1, 14, 86 * p1, 2, '#ced5e2', '#52566e', 1.6);
      ctx.restore();
    }
    // Buckling roof beams splitting at center
    for (const dir of [-1, 1]) {
      ctx.save(); ctx.translate(cx - 32 + dir * 32, roofY); ctx.rotate(-dir * p2 * 0.45);
      rrect(ctx, -34, -8, 68, 14, 3, '#6d748b', '#41455d', 1.6);
      ctx.restore();
    }
    // Dust puffs rising on impact
    if (p2 > 0.35) {
      const dp = (p2 - 0.35) / 0.65;
      ctx.fillStyle = `rgba(148,163,184,${0.45 * (1 - dp * 0.4)})`;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.arc(cx - 32 + i * 26, cy + 44 - dp * 14, 10 + dp * 10, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Right side: exhausted figure slumping + empty stamina battery
    drawPerson(ctx, cx + 102, cy + 18 + p2 * 18, 0.85 * p1, '#ce5463', {});
    rrect(ctx, cx + 82, cy - 58, 42, 16, 4, '#F8FAFC', '#6d748b', 1.5);
    const stW = lerp(36, 4, p2);
    rrect(ctx, cx + 85, cy - 55, stW, 10, 2, p2 < 0.5 ? '#22C55E' : '#eb6b6f', null, 0);
    drawTag(ctx, cx - 108, cy - 72, '承重滑脱', '#e6e8f0', '#41455d', 11);
    drawTag(ctx, cx + 104, cy - 72, '体力耗尽', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx - 10, cy - 16, '骤然坍塌虚脱', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'unassailable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Towering fortress wall on right-center with battlements
    const wallX = cx + 18;
    rrect(ctx, wallX, cy - 64 * p1, 78, 118 * p1, 4, '#e6e8f0', '#41455d', 2.2);
    for (let i = 0; i < 3; i++) rrect(ctx, wallX + 6 + i * 26, cy - 78 * p1, 16, 16 * p1, 2, '#ced5e2', '#41455d', 1.6);
    // Glowing blue energy shield curve in front of wall
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(wallX + 18, cy - 4, 68 * p1, Math.PI * 0.68, Math.PI * 1.32); ctx.stroke();
    // Volley of 3 red arrows flying in and deflecting harmlessly
    const rows = [-38, -4, 30];
    rows.forEach((dy, idx) => {
      const hitT = clamp01((p2 - idx * 0.1) * 1.6);
      if (hitT < 0.55) {
        const ax = lerp(cx - 150, wallX - 54, hitT / 0.55);
        drawArrow(ctx, ax - 24, cy + dy, ax, cy + dy, '#ce5463', 2.4, 7);
      } else {
        const bounce = (hitT - 0.55) / 0.45;
        const bx = lerp(wallX - 54, cx - 118, bounce), by = cy + dy + bounce * 28;
        ctx.save(); ctx.translate(bx, by); ctx.rotate(bounce * 1.9);
        ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(10, 0); ctx.stroke();
        ctx.restore();
        if (bounce < 0.4) drawSparkle(ctx, wallX - 48, cy + dy, 9 * (1 - bounce * 2), '#79bfd5', bounce * 2);
      }
    });
    drawTag(ctx, cx - 102, cy - 72, '猛烈抨击', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 76, cy - 78, '坚城无损', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 4, '无可争辩攻不破', '#377997', p3, -0.05);
    ctx.restore();
  },

  'assent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two council delegates leaning/nodding gently inward
    const nod = Math.sin(p2 * Math.PI * 2) * 4;
    drawPerson(ctx, cx - 108, cy + 16 + nod * 0.4, 0.95 * p1, '#387e77', {});
    drawPerson(ctx, cx + 108, cy + 16 + nod * 0.4, 0.95 * p1, '#468cae', {});
    // Two thought/opinion arrows converging to central consensus seal
    drawArrow(ctx, cx - 80, cy - 18, lerp(cx - 58, cx - 34, p2), cy - 18, '#0D9488', 2.4, 7);
    drawArrow(ctx, cx + 80, cy - 18, lerp(cx + 58, cx + 34, p2), cy - 18, '#468cae', 2.4, 7);
    // Central glowing emerald agreement badge with checkmark
    const r = 30 * (0.4 + 0.6 * p2);
    ctx.fillStyle = '#ECFDF5'; ctx.strokeStyle = '#468c73'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(cx, cy - 18, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (p2 > 0.2) {
      const cp = clamp01((p2 - 0.2) / 0.6);
      ctx.strokeStyle = '#468c73'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 12, cy - 18); ctx.lineTo(cx - 3, cy - 9);
      ctx.lineTo(cx - 3 + 18 * cp, cy - 9 - 20 * cp); ctx.stroke();
    }
    drawTag(ctx, cx - 108, cy - 64, 'as- 朝向', '#CCFBF1', '#387e77', 11);
    drawTag(ctx, cx + 108, cy - 64, 'sent 想法', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '一致点头同意', '#468c73', p3, -0.05);
    ctx.restore();
  },

  'nip'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Pocket pewter flask tilting from upper-left
    ctx.save(); ctx.translate(cx - 56, cy - 30); ctx.rotate(lerp(-0.15, 0.95, p1 * 0.5 + p2 * 0.5));
    rrect(ctx, -28, -22, 56, 44, 10, '#ced5e2', '#52566e', 2);
    rrect(ctx, 26, -7, 12, 14, 2, '#98a1b9', '#52566e', 1.6);
    ctx.restore();
    // Single tiny amber drop falling into miniature thimble glass
    const dropY = lerp(cy - 6, cy + 28, clamp01(p2 * 1.3));
    if (p2 > 0.05 && p2 < 0.8) {
      ctx.fillStyle = '#ce8837';
      ctx.beginPath(); ctx.moveTo(cx + 4, dropY - 8);
      ctx.quadraticCurveTo(cx + 10, dropY + 2, cx + 4, dropY + 6);
      ctx.quadraticCurveTo(cx - 2, dropY + 2, cx + 4, dropY - 8); ctx.fill();
    }
    // Tiny shot/thimble glass on table
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2; ctx.fillStyle = 'rgba(254,243,199,0.55)';
    ctx.beginPath(); ctx.moveTo(cx - 12, cy + 16); ctx.lineTo(cx + 20, cy + 16);
    ctx.lineTo(cx + 15, cy + 48); ctx.lineTo(cx - 7, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Tiny liquid sliver at bottom
    const liqH = lerp(2, 10, p2);
    ctx.fillStyle = '#edaa44';
    ctx.fillRect(cx - 6, cy + 47 - liqH, 20, liqH);
    // Warm cozy sparkles rising from tiny sip
    if (p2 > 0.5) drawSparkle(ctx, cx + 38, cy + 4 - (p2 - 0.5) * 20, 8, '#edaa44', t * 3);
    drawTag(ctx, cx - 102, cy + 36, '仅取一丁点', '#fff1c8', '#ad6a33', 11);
    drawTag(ctx, cx + 96, cy - 42, '小口轻抿', '#FFF7ED', '#ad5639', 11);
    if (p3 > 0) drawStamp(ctx, cx + 82, cy + 24, '少量小口抿', '#ce8837', p3, -0.08);
    ctx.restore();
  },

  'timorous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Forest edge grass line
    ctx.strokeStyle = '#86EFAC'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 46); ctx.lineTo(cx + 148, cy + 46); ctx.stroke();
    // Falling tiny leaf on the right triggering fright
    const lx = cx + 92 + Math.sin(p2 * 6) * 14, ly = lerp(cy - 76, cy + 34, p2);
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(p2 * 2.2);
    ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.ellipse(0, 0, 10, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Timid stylized fawn recoiling left and shivering
    const shiver = p2 > 0.1 ? Math.sin(t * 65) * 3 * p2 : 0;
    const fx = cx - 26 - 38 * p2 + shiver, fy = cy + 12;
    ctx.fillStyle = '#FDBA74'; ctx.strokeStyle = '#ad5639'; ctx.lineWidth = 1.8;
    // Body & legs
    ctx.beginPath(); ctx.ellipse(fx, fy + 4, 24 * p1, 14 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx - 14, fy + 16); ctx.lineTo(fx - 18, cy + 44);
    ctx.moveTo(fx + 12, fy + 16); ctx.lineTo(fx + 14, cy + 44); ctx.stroke();
    // Neck, head & tall alert ears
    ctx.beginPath(); ctx.arc(fx + 22, fy - 18, 11 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(fx + 17, fy - 34, 4, 10, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(fx + 27, fy - 34, 4, 10, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Shivering stress arcs around fawn
    if (p2 > 0.15) {
      ctx.strokeStyle = '#d46c42'; ctx.lineWidth = 1.6;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.arc(fx + 22, fy - 18, 22, s < 0 ? 2.5 : -0.5, s < 0 ? 3.5 : 0.5); ctx.stroke();
      }
    }
    drawTag(ctx, cx + 96, cy - 68, '风吹草动', '#DCFCE7', '#4f8658', 11);
    drawTag(ctx, cx - 96, cy - 62, '瑟瑟发抖', '#FFEDD5', '#ad5639', 11);
    if (p3 > 0) drawStamp(ctx, cx + 38, cy + 16, '胆小畏缩不安', '#d46c42', p3, -0.07);
    ctx.restore();
  },

  'supplement'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Graduated beaker centered slightly right
    const bx = cx + 20, bw = 84, bh = 112, by = cy - 56;
    rrect(ctx, bx - bw / 2, by, bw, bh, 8, '#F8FAFC', '#41455d', 2.2);
    // Dashed deficiency zone at top half
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
    ctx.strokeRect(bx - bw / 2 + 5, by + 6, bw - 10, 48); ctx.setLineDash([]);
    // Rising liquid filling from 50% to 96%
    const fillH = lerp(52, 102, p2);
    rrect(ctx, bx - bw / 2 + 4, by + bh - 4 - fillH, bw - 8, fillH, 5, '#56a2bf', null, 0);
    // Side pipe feeding from below ("sup- 从下往上")
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 122, cy + 44); ctx.lineTo(bx - bw / 2 - 12, cy + 44);
    ctx.lineTo(bx - bw / 2 - 12, cy + 28); ctx.lineTo(bx - bw / 2 + 2, cy + 28); ctx.stroke();
    drawArrow(ctx, cx - 126, cy + 20, cx - 64, cy + 20, '#468cae', 2.2, 7);
    // Rising bubbles inside beaker
    if (p2 > 0.05) {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      for (let i = 0; i < 4; i++) {
        const yy = by + bh - 14 - ((p2 * 90 + i * 24) % Math.max(20, fillH - 10));
        ctx.beginPath(); ctx.arc(bx - 16 + i * 11, yy, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx - 102, cy - 46, 'sup- 底部补入', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 112, cy - 46, '填满缺口', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy - 8, '增补充实缺口', '#468cae', p3, -0.06);
    ctx.restore();
  },

  'wrangle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two figures arguing fiercely from opposite sides
    const tug = Math.sin(t * 24) * 5 * p2;
    drawPerson(ctx, cx - 118 + tug, cy + 14, 0.9 * p1, '#ce5463', {});
    drawPerson(ctx, cx + 118 + tug, cy + 14, 0.9 * p1, '#517baa', {});
    // Two braided/twisted speech ropes wringing together in the middle
    for (let k = 0; k < 2; k++) {
      ctx.strokeStyle = k === 0 ? '#eb6b6f' : '#3B82F6'; ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let x = -88; x <= 88; x += 6) {
        const amp = (1 - Math.abs(x) / 96) * (10 + 14 * p2);
        const y = Math.sin(x * 0.14 + k * Math.PI + p2 * 8) * amp;
        if (x === -88) ctx.moveTo(cx + x, cy - 10 + y); else ctx.lineTo(cx + x, cy - 10 + y);
      }
      ctx.stroke();
    }
    // Friction sparks at the tangled knot
    if (p2 > 0.2) {
      drawSparkle(ctx, cx + tug, cy - 36, 9 * p2, '#edaa44', t * 5);
      drawSparkle(ctx, cx - 18 + tug, cy + 18, 7 * p2, '#eb6b6f', -t * 4);
    }
    drawTag(ctx, cx - 108, cy - 66, '各执一词', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 108, cy - 66, '言语拧扯', '#e0ecf7', '#3e659d', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '缠斗争吵纷争', '#ce5463', p3, -0.05);
    ctx.restore();
  },

  'bustle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Striped market awnings across top
    for (let i = 0; i < 6; i++) {
      rrect(ctx, cx - 144 + i * 48, cy - 76, 46, 20 * p1, 4, i % 2 === 0 ? '#e9874c' : '#fff1c8', '#d46c42', 1.2);
    }
    // Ground walkway
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 154, cy + 52); ctx.lineTo(cx + 154, cy + 52); ctx.stroke();
    // 4 bustling pedestrians zipping left and right with speed lines
    const walkers = [
      { x0: -130, x1: 120, y: 18, c: '#468cae', d: 1 },
      { x0: 130, x1: -110, y: 24, c: '#d46c42', d: -1 },
      { x0: -60, x1: 140, y: 10, c: '#468c73', d: 1 },
      { x0: 65, x1: -135, y: 20, c: '#906bc1', d: -1 }
    ];
    walkers.forEach((wk, i) => {
      const px = cx + lerp(wk.x0, wk.x1, clamp01(p2 * 0.85 + i * 0.05));
      const bob = Math.abs(Math.sin(t * 26 + i)) * 5;
      drawPerson(ctx, px, cy + wk.y - bob, 0.76 * p1, wk.c, {});
      // Speed streaks behind each brisk walker
      ctx.strokeStyle = wk.c; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.moveTo(px - wk.d * 14, cy + wk.y - 10); ctx.lineTo(px - wk.d * 30, cy + wk.y - 10);
      ctx.moveTo(px - wk.d * 12, cy + wk.y + 4); ctx.lineTo(px - wk.d * 24, cy + wk.y + 4); ctx.stroke();
      ctx.globalAlpha = 1;
    });
    // Lively noise ripples in upper air
    for (let i = 0; i < 3; i++) {
      const r = 10 + ((p2 * 36 + i * 12) % 26);
      ctx.strokeStyle = `rgba(249,115,22,${0.55 - r / 52})`; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx - 50 + i * 52, cy - 32, r, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx - 104, cy - 42, '步履生风', '#FFEDD5', '#ad5639', 11);
    drawTag(ctx, cx + 104, cy - 42, '人声鼎沸', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 10, '熙攘喧嚣奔忙', '#d46c42', p3, -0.05);
    ctx.restore();
  },

  'enunciate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Speaker behind podium on left
    drawPerson(ctx, cx - 116, cy - 4, 0.9 * p1, '#3e659d', {});
    rrect(ctx, cx - 138, cy + 12, 44, 42, 4, '#52566e', '#31354c', 1.6);
    // Microphone stem
    ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 102, cy + 12); ctx.lineTo(cx - 94, cy - 12); ctx.stroke();
    // Crisp separated syllable pills projecting clearly rightward
    const syls = ['E', 'NUN', 'CI', 'ATE'];
    syls.forEach((s, i) => {
      const sp = easeOut(clamp01((p2 - i * 0.14) * 2.2));
      if (sp > 0.02) {
        const sx = lerp(cx - 86, cx - 42 + i * 50, sp);
        const sy = cy - 22 + Math.sin(i * 1.1) * 8;
        rrect(ctx, sx - 20, sy - 14, 40, 28, 14, '#EFF6FF', '#517baa', 1.8);
        ctx.fillStyle = '#3b5684'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(s, sx, sy);
      }
    });
    // Concentric clear sound arcs
    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = `rgba(37,99,235,${0.45 * p2})`; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx - 88, cy - 16, 20 + i * 24 * p2, -0.55, 0.55); ctx.stroke();
    }
    drawTag(ctx, cx - 106, cy - 66, '字字清晰', '#e0ecf7', '#3e659d', 11);
    drawTag(ctx, cx + 102, cy - 66, '公开宣示', '#E0E7FF', '#6a53a5', 11);
    if (p3 > 0) drawStamp(ctx, cx + 38, cy + 32, '清晰吐字宣称', '#3e659d', p3, -0.05);
    ctx.restore();
  },

  'chorale'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Gothic cathedral pointed arch backdrop
    ctx.fillStyle = 'rgba(237,233,254,0.55)'; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 90, cy + 48); ctx.lineTo(cx - 90, cy - 12);
    ctx.quadraticCurveTo(cx - 90, cy - 72, cx, cy - 86 * p1);
    ctx.quadraticCurveTo(cx + 90, cy - 72, cx + 90, cy - 12);
    ctx.lineTo(cx + 90, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 4 robed choir singers standing in arc
    const xs = [-60, -20, 20, 60];
    xs.forEach((dx, i) => {
      const sy = cy + 20 + Math.abs(dx) * 0.08;
      drawPerson(ctx, cx + dx, sy, 0.78 * p1, i % 2 === 0 ? '#8560b2' : '#7664bd', {});
    });
    // Floating musical staff ribbon & ascending golden notes
    ctx.strokeStyle = 'rgba(124,58,237,0.45)'; ctx.lineWidth = 1.2;
    for (let l = 0; l < 3; l++) {
      ctx.beginPath();
      for (let x = -110; x <= 110; x += 10) {
        const y = cy - 42 + l * 6 + Math.sin(x * 0.04 + p2 * 5) * 6;
        if (x === -110) ctx.moveTo(cx + x, y); else ctx.lineTo(cx + x, y);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 4; i++) {
      const nx = cx - 72 + i * 48, ny = cy - 32 - p2 * 22 + Math.sin(t * 8 + i) * 5;
      ctx.fillStyle = '#ce8837'; ctx.beginPath(); ctx.ellipse(nx, ny, 5.5, 4, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(nx + 4, ny); ctx.lineTo(nx + 4, ny - 16); ctx.lineTo(nx + 12, ny - 13); ctx.stroke();
    }
    drawTag(ctx, cx - 116, cy - 64, '教堂圣咏', '#EDE9FE', '#5B21B6', 11);
    drawTag(ctx, cx + 116, cy - 64, '四部和声', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 6, '赞美诗合唱团', '#8560b2', p3, -0.05);
    ctx.restore();
  },

  'implode'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Vacuum glass hull shrinking violently inward under pressure
    const r = lerp(56 * p1, 16, p2);
    ctx.fillStyle = 'rgba(14,165,233,0.16)'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy - 6, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 6 external high-pressure arrows driving inward
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const r1 = lerp(108, 66, p2), r2 = lerp(68, 24, p2);
      drawArrow(ctx, cx + Math.cos(a) * r1, cy - 6 + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy - 6 + Math.sin(a) * r2, '#ce5463', 2.4, 7);
    }
    // Inward-collapsing glass shards & dark dense singularity core
    if (p2 > 0.25) {
      const sp = (p2 - 0.25) / 0.75;
      ctx.fillStyle = '#25283e'; ctx.beginPath(); ctx.arc(cx, cy - 6, 12 * sp, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 8; i++) {
        const a = i * 0.785 + 0.2, dist = lerp(52, 12, sp);
        ctx.fillStyle = '#79bfd5';
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * dist, cy - 6 + Math.sin(a) * dist, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx - 112, cy - 68, 'im- 向内', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 112, cy - 68, '≠ explode', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '向内剧烈坍塌', '#ce5463', p3, -0.05);
    ctx.restore();
  },

  'sprawl'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central neat city core
    rrect(ctx, cx - 22, cy - 24, 44, 40, 6, '#41455d', '#25283e', 1.8);
    // Chaotic irregular roads & creeping vine/suburban sprawl radiating outward
    const branches = [
      [0, -1, -78, -58], [1, -0.6, 122, -52], [1, 0.3, 134, 34],
      [-1, 0.4, -132, 42], [-0.4, 1, -54, 56], [0.5, 1, 74, 54]
    ];
    branches.forEach(([dx, dy, tx, ty], i) => {
      const bp = clamp01((p2 - i * 0.06) * 1.5);
      const ex = cx + tx * bp, ey = cy + ty * bp;
      ctx.strokeStyle = i % 2 === 0 ? '#6d748b' : '#5a9e68'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, cy - 4);
      ctx.quadraticCurveTo(cx + tx * 0.4 + dy * 18, cy - 4 + ty * 0.4 - dx * 16, ex, ey); ctx.stroke();
      if (bp > 0.25) {
        rrect(ctx, ex - 10, ey - 8, 20, 16, 2, i % 2 === 0 ? '#FDBA74' : '#86EFAC', '#52566e', 1.2);
      }
      if (bp > 0.55) {
        rrect(ctx, lerp(cx, ex, 0.62) - 7, lerp(cy - 4, ey, 0.62) - 6, 14, 12, 2, '#ced5e2', '#6d748b', 1);
      }
    });
    drawTag(ctx, cx - 110, cy - 72, '失控藤蔓', '#DCFCE7', '#4f8658', 11);
    drawTag(ctx, cx + 110, cy - 72, '无序扩张', '#FFEDD5', '#ad5639', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 4, '杂乱蔓延发展', '#4f8658', p3, -0.06);
    ctx.restore();
  },

  'rive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Ancient oak trunk splitting cleanly into two halves
    const split = 30 * p2, tilt = 0.24 * p2;
    for (const dir of [-1, 1]) {
      ctx.save(); ctx.translate(cx + dir * (2 + split), cy + 48); ctx.rotate(dir * tilt);
      ctx.fillStyle = '#895533'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(dir * 26, 0); ctx.lineTo(dir * 22, -92 * p1);
      ctx.lineTo(0, -92 * p1); ctx.lineTo(dir * 4, -62 * p1); ctx.lineTo(-dir * 3, -32 * p1);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Foliage canopy half
      ctx.fillStyle = '#4f8658';
      ctx.beginPath(); ctx.arc(dir * 20, -96 * p1, 24 * p1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // Electric lightning bolt tearing straight down the center rift
    if (p2 > 0.04) {
      ctx.strokeStyle = '#f3cc64'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx + 8, cy - 88); ctx.lineTo(cx - 10, cy - 44);
      ctx.lineTo(cx + 8, cy - 16); ctx.lineTo(cx - 6, cy + 28 * p2); ctx.stroke();
      drawSparkle(ctx, cx, cy - 10, 12 * (1 - p2 * 0.3), '#FEF08A', t * 6);
    }
    drawTag(ctx, cx - 108, cy - 64, 'rift 裂缝', '#FEF9C3', '#A16207', 11);
    drawTag(ctx, cx + 108, cy - 64, '雷劈撕开', '#FFEDD5', '#9A3412', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 16, '强力撕开劈裂', '#ad6a33', p3, -0.06);
    ctx.restore();
  },

  'disgruntle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Notice board on left announcing bonus cut
    rrect(ctx, cx - 142, cy - 56, 84, 72, 6, '#FEF2F2', '#ce5463', 1.8);
    ctx.fillStyle = '#873448'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('奖金取消', cx - 100, cy - 28);
    drawCross(ctx, cx - 100, cy - 4, 12 * p1, '#ce5463', 2.5);
    // Disgruntled employee walking away to the right, widening cold alienation gap
    const ex = lerp(cx - 12, cx + 96, p2);
    drawPerson(ctx, ex, cy + 12, 0.95 * p1, '#6d748b', {});
    // Grumpy steam puffs ("哼!") near head
    if (p2 > 0.1) {
      ctx.fillStyle = '#eb6b6f'; ctx.font = 'bold 13px sans-serif';
      ctx.fillText('哼!', ex - 22, cy - 36 - p2 * 10);
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ex - 16, cy - 22, 7 + p2 * 6, 2.2, 4.1); ctx.stroke();
    }
    // Cold alienation dashed rift between board and employee
    if (p2 > 0.25) {
      drawArrow(ctx, cx - 44, cy + 28, ex - 26, cy + 28, '#98a1b9', 2, 7);
    }
    drawTag(ctx, cx - 100, cy + 36, '引发不满', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 96, cy - 66, '怨气疏远', '#f5f4f6', '#52566e', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy - 16, '使不满发怒疏远', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'mutter'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Waiting queue line of 3 calm people on the right
    for (let i = 0; i < 3; i++) {
      drawPerson(ctx, cx + 24 + i * 44, cy + 16, 0.82 * p1, '#98a1b9', {});
    }
    // Impatient muttering person at tail of queue on left
    const mx = cx - 72;
    drawPerson(ctx, mx, cy + 16, 0.95 * p1, '#906bc1', {});
    // Low compressed grumbling speech cloud right by mouth
    const wobble = Math.sin(t * 28) * 2 * p2;
    rrect(ctx, mx - 58, cy - 48 + wobble, 92, 30, 14, '#F5F3FF', '#906bc1', 1.8);
    ctx.strokeStyle = '#8560b2'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= 64 * p2; x += 4) {
      const y = Math.sin(x * 0.45 + t * 18) * 4;
      if (x === 0) ctx.moveTo(mx - 44 + x, cy - 33 + wobble + y);
      else ctx.lineTo(mx - 44 + x, cy - 33 + wobble + y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 94, cy - 72, '压低嗓门', '#EDE9FE', '#5B21B6', 11);
    drawTag(ctx, cx + 92, cy - 66, '排队长龙', '#f5f4f6', '#52566e', 11);
    if (p3 > 0) drawStamp(ctx, cx + 16, cy - 22, '含糊低声抱怨', '#8560b2', p3, -0.06);
    ctx.restore();
  },

  'stricture'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Report document pinched tightly in the middle by a tightening rope ("strict" = draw tight)
    const pinch = 16 * p2;
    ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 46, cy - 58); ctx.lineTo(cx + 46, cy - 58);
    ctx.quadraticCurveTo(cx + 46 - pinch, cy - 4, cx + 46, cy + 50);
    ctx.lineTo(cx - 46, cy + 50);
    ctx.quadraticCurveTo(cx - 46 + pinch, cy - 4, cx - 46, cy - 58);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Tightening crimson strap + inward arrows
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 48 + pinch, cy - 4); ctx.lineTo(cx + 48 - pinch, cy - 4); ctx.stroke();
    drawArrow(ctx, cx - 112, cy - 4, cx - 56 + pinch, cy - 4, '#ce5463', 2.4, 7);
    drawArrow(ctx, cx + 112, cy - 4, cx + 56 - pinch, cy - 4, '#ce5463', 2.4, 7);
    // Harsh red criticism marks on document
    if (p2 > 0.35) {
      drawCross(ctx, cx - 14, cy - 30, 8, '#ce5463', 2.2);
      ctx.fillStyle = '#ce5463'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!', cx + 16, cy + 32);
    }
    drawTag(ctx, cx - 108, cy - 64, 'strict 勒紧', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 108, cy - 64, '严苛指责', '#FEF2F2', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 24, '严厉责难批评', '#ab3d52', p3, -0.07);
    ctx.restore();
  },

  'fable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Open storybook at bottom
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy + 44); ctx.quadraticCurveTo(cx - 56, cy + 32, cx - 94 * p1, cy + 48);
    ctx.lineTo(cx - 84 * p1, cy + 16); ctx.quadraticCurveTo(cx - 46, cy + 4, cx, cy + 18);
    ctx.quadraticCurveTo(cx + 46, cy + 4, cx + 84 * p1, cy + 16); ctx.lineTo(cx + 94 * p1, cy + 48);
    ctx.quadraticCurveTo(cx + 56, cy + 32, cx, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Magical golden story arc rising from book with tortoise & starry crescent
    const rise = 44 * p2;
    ctx.strokeStyle = 'rgba(217,119,6,0.35)'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, cy + 18, 74 * p2, Math.PI, 0); ctx.stroke(); ctx.setLineDash([]);
    // Stylized tortoise shell moving steadily on left arc
    const tx = cx - 44 + 28 * p2, ty = cy - 18 - rise * 0.35;
    ctx.fillStyle = '#4f8658'; ctx.beginPath(); ctx.arc(tx, ty, 13 * p2, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#86EFAC'; ctx.beginPath(); ctx.arc(tx + 15, ty - 2, 5 * p2, 0, Math.PI * 2); ctx.fill();
    // Crescent moon & stars (myth/legend) on right arc
    ctx.fillStyle = '#edaa44';
    ctx.beginPath(); ctx.arc(cx + 46, cy - 36, 13 * p2, 0.4, Math.PI * 1.8); ctx.fill();
    drawSparkle(ctx, cx + 10, cy - 62, 8 * p2, '#edaa44', t * 3);
    drawTag(ctx, cx - 112, cy - 58, '寓言哲理', '#DCFCE7', '#4f8658', 11);
    drawTag(ctx, cx + 112, cy - 58, '神话虚构', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 8, '寓言传说虚构', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'glower'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark brooding shadow panel framing the fierce eyes
    rrect(ctx, cx - 118, cy - 68, 236, 118, 16, '#31354c', '#25283e', 2);
    // Two glowing angry eyes + sharply lowering eyebrows ("glow + lower")
    for (const dir of [-1, 1]) {
      const ex = cx + dir * 44, ey = cy - 14;
      // Glowing fiery iris
      ctx.fillStyle = '#FEF2F2'; ctx.beginPath(); ctx.ellipse(ex, ey, 22 * p1, 11 * p1, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = p2 > 0.2 ? '#eb6b6f' : '#e9874c';
      ctx.beginPath(); ctx.arc(ex, ey, 7.5 * p1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(ex, ey, 3 * p2, 0, Math.PI * 2); ctx.fill();
      // Heavy lowering brow
      const browDrop = 14 * p2;
      ctx.strokeStyle = '#F8FAFC'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ex + dir * 26, ey - 24);
      ctx.lineTo(ex - dir * 24, ey - 20 + browDrop); ctx.stroke();
      // Intense stare beams projecting down
      if (p2 > 0.25) {
        ctx.strokeStyle = `rgba(239,68,68,${0.6 * p2})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(ex, ey + 10); ctx.lineTo(ex + dir * 10, ey + 48 * p2); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 108, cy - 78, 'lower 沉眉', '#41455d', '#F8FAFC', 11);
    drawTag(ctx, cx + 108, cy - 78, 'glow 怒火', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '阴沉怒目而视', '#eb6b6f', p3, -0.05);
    ctx.restore();
  },

  'oath'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Golden solemn light rays from above
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = `rgba(245,158,11,${0.25 * p2})`; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(cx + i * 18, cy - 88); ctx.lineTo(cx + i * 44, cy + 20); ctx.stroke();
    }
    // Thick bound law book on left-center pedestal
    rrect(ctx, cx - 96, cy + 12, 86, 36, 5, '#714731', '#451A03', 2);
    rrect(ctx, cx - 90, cy + 18, 74, 24, 3, '#fff1c8', '#ce8837', 1.2);
    // Left hand pressing firmly onto law book
    const lhY = lerp(cy - 18, cy + 6, p1);
    rrect(ctx, cx - 72, lhY, 38, 16, 6, '#FDBA74', '#ad5639', 1.6);
    // Right hand raised solemnly upward
    const rhY = lerp(cy + 24, cy - 42, p2);
    rrect(ctx, cx + 28, rhY, 34, 38, 8, '#FDBA74', '#ad5639', 1.6);
    for (let i = 0; i < 4; i++) {
      rrect(ctx, cx + 29 + i * 8.5, rhY - 20, 7, 22, 3, '#FDBA74', '#ad5639', 1.4);
    }
    // Wax seal ribbon of solemn vow
    if (p2 > 0.4) {
      ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.arc(cx - 53, cy + 30, 8 * p2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 102, cy - 62, '手按法典', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 104, cy - 62, '举手宣誓', '#e0ecf7', '#3e659d', 11);
    if (p3 > 0) drawStamp(ctx, cx + 8, cy + 6, '庄严正式誓言', '#ad6a33', p3, -0.06);
    ctx.restore();
  },

  'heckle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Speaker at podium on left looking rattled
    const shake = p2 > 0.3 ? Math.sin(t * 45) * 3 : 0;
    drawPerson(ctx, cx - 106 + shake, cy - 2, 0.88 * p1, '#517baa', {});
    rrect(ctx, cx - 126, cy + 16, 40, 36, 4, '#6d748b', '#41455d', 1.5);
    // Heckling crowd silhouettes on right
    for (let i = 0; i < 3; i++) {
      drawPerson(ctx, cx + 76 + i * 28, cy + 20, 0.72 * p1, '#ce5463', {});
    }
    // Sharp barbed speech-spikes ("BOO!", "嘘!") shooting across at speaker
    const barbs = [-42, -14, 14];
    barbs.forEach((dy, i) => {
      const bp = clamp01((p2 - i * 0.12) * 1.5);
      if (bp > 0.05) {
        const bx = lerp(cx + 62, cx - 54, bp);
        ctx.fillStyle = '#ffe4df'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(bx - 16, cy + dy); ctx.lineTo(bx + 10, cy + dy - 10);
        ctx.lineTo(bx + 4, cy + dy); ctx.lineTo(bx + 10, cy + dy + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    });
    drawTag(ctx, cx - 106, cy - 68, '演讲受阻', '#e0ecf7', '#3e659d', 11);
    drawTag(ctx, cx + 104, cy - 68, '喝倒彩起哄', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '起哄插话使难堪', '#ce5463', p3, -0.05);
    ctx.restore();
  },

  'distill'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left boiling flask over blue flame
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 94, cy + 16, 26 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e9874c';
    ctx.beginPath(); ctx.moveTo(cx - 102, cy + 54); ctx.quadraticCurveTo(cx - 94, cy + 36 - Math.sin(t * 20) * 3, cx - 86, cy + 54); ctx.fill();
    // Angled glass condenser tube from left flask to right beaker
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 94, cy - 10); ctx.lineTo(cx - 94, cy - 48);
    ctx.lineTo(cx + 88, cy - 16); ctx.stroke();
    // Moving vapor beads along condenser
    for (let i = 0; i < 3; i++) {
      const vp = (p2 * 1.4 + i * 0.33) % 1;
      ctx.fillStyle = '#79bfd5';
      ctx.beginPath(); ctx.arc(lerp(cx - 88, cx + 82, vp), lerp(cy - 46, cy - 17, vp), 3.5, 0, Math.PI * 2); ctx.fill();
    }
    // Pure crystal droplet falling into collection flask on right
    const dy = lerp(cy - 12, cy + 34, (p2 * 2) % 1);
    ctx.fillStyle = '#65b0b9'; ctx.beginPath(); ctx.arc(cx + 90, dy, 4.5, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx + 66, cy + 6, 48, 44, 8, '#e7f7f4', '#4a929f', 2);
    const pureH = lerp(6, 30, p2);
    rrect(ctx, cx + 70, cy + 46 - pureH, 40, pureH, 4, '#80cad2', null, 0);
    drawTag(ctx, cx - 96, cy - 72, '加热汽化', '#FFEDD5', '#ad5639', 11);
    drawTag(ctx, cx + 92, cy - 64, '滴滤提纯', '#CFFAFE', '#0E7490', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 20, '蒸馏滴下提纯', '#4a929f', p3, -0.05);
    ctx.restore();
  },

  'viable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rich soil cross-section at bottom
    rrect(ctx, cx - 134, cy + 16, 268, 40, 8, '#714731', '#451A03', 1.8);
    // Seed buried in soil sprouting roots & sturdy green stem
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.ellipse(cx, cy + 28, 12 * p1, 8 * p1, 0, 0, Math.PI * 2); ctx.fill();
    // Roots growing down
    ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy + 34); ctx.lineTo(cx - 14 * p2, cy + 50);
    ctx.moveTo(cx, cy + 34); ctx.lineTo(cx + 16 * p2, cy + 50); ctx.stroke();
    // Stem rising upward into thriving leaves + turning mini gear blossom
    const stemTop = lerp(cy + 16, cy - 48, p2);
    ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 22); ctx.quadraticCurveTo(cx - 6, (cy + 22 + stemTop) * 0.5, cx, stemTop); ctx.stroke();
    if (p2 > 0.25) {
      const lp = (p2 - 0.25) / 0.75;
      ctx.fillStyle = '#22C55E';
      ctx.beginPath(); ctx.ellipse(cx - 18 * lp, stemTop + 20, 16 * lp, 7 * lp, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 18 * lp, stemTop + 14, 16 * lp, 7 * lp, 0.5, 0, Math.PI * 2); ctx.fill();
      drawGear(ctx, cx, stemTop - 10, 14 * lp, 8, t * 3, '#FEF08A', '#4f8658');
    }
    drawTag(ctx, cx - 108, cy - 62, 'vi 生命力', '#DCFCE7', '#4f8658', 11);
    drawTag(ctx, cx + 108, cy - 62, '落地运转', '#FEF9C3', '#A16207', 11);
    if (p3 > 0) drawStamp(ctx, cx + 76, cy - 8, '能成活可行', '#4f8658', p3, -0.06);
    ctx.restore();
  },

  'contiguous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two map territories sliding together to lock flush along shared border
    const gap = lerp(38, 0, p2);
    // Left territory (amber)
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 118 - gap, cy - 48); ctx.lineTo(cx - gap, cy - 48);
    ctx.lineTo(cx + 12 - gap, cy - 16); ctx.lineTo(cx - 10 - gap, cy + 16);
    ctx.lineTo(cx - gap, cy + 46); ctx.lineTo(cx - 118 - gap, cy + 46); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Right territory (teal) matching exact jagged seam
    ctx.fillStyle = '#CCFBF1'; ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx + gap, cy - 48); ctx.lineTo(cx + 118 + gap, cy - 48);
    ctx.lineTo(cx + 118 + gap, cy + 46); ctx.lineTo(cx + gap, cy + 46);
    ctx.lineTo(cx - 10 + gap, cy + 16); ctx.lineTo(cx + 12 + gap, cy - 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glowing golden shared edge once locked
    if (p2 > 0.75) {
      const gp = (p2 - 0.75) / 0.25;
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 4 * gp;
      ctx.beginPath(); ctx.moveTo(cx, cy - 48); ctx.lineTo(cx + 12, cy - 16);
      ctx.lineTo(cx - 10, cy + 16); ctx.lineTo(cx, cy + 46); ctx.stroke();
      drawSparkle(ctx, cx + 6, cy - 16, 9 * gp, '#edaa44', t * 4);
    }
    drawTag(ctx, cx - 96, cy - 68, '区域 A', '#fff1c8', '#ad6a33', 11);
    drawTag(ctx, cx + 96, cy - 68, '区域 B', '#CCFBF1', '#387e77', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 2, '共边接壤相邻', '#387e77', p3, -0.05);
    ctx.restore();
  },

  'metaphysical'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Lower physical realm (solid tabletop & cube)
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 144, cy + 44); ctx.lineTo(cx + 144, cy + 44); ctx.stroke();
    rrect(ctx, cx - 22, cy + 12, 44, 32, 4, '#ced5e2', '#52566e', 1.8);
    // Upper cosmic/metaphysical dome beyond physical horizon
    const domeR = 76 * p1;
    const g = ctx.createRadialGradient(cx, cy - 36, 8, cx, cy - 36, domeR);
    g.addColorStop(0, 'rgba(99,102,241,0.35)'); g.addColorStop(1, 'rgba(30,27,75,0.05)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 28, domeR, Math.PI, 0); ctx.fill();
    // Ascending wireframe geometric mind-orb rising above the physical cube
    const oy = lerp(cy + 14, cy - 42, p2);
    ctx.save(); ctx.translate(cx, oy); ctx.rotate(p2 * 1.6);
    ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * 24, Math.sin(a) * 24);
      else ctx.lineTo(Math.cos(a) * 24, Math.sin(a) * 24);
    }
    ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    drawArrow(ctx, cx, cy + 8, cx, oy + 28, '#818CF8', 2, 7);
    drawSparkle(ctx, cx - 64, cy - 52, 7 * p2, '#A5B4FC', t * 3);
    drawSparkle(ctx, cx + 68, cy - 46, 8 * p2, '#818CF8', -t * 3);
    drawTag(ctx, cx - 108, cy + 28, 'physical 物质', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 108, cy - 64, 'meta- 超越', '#E0E7FF', '#6a53a5', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 4, '形而上哲思', '#7664bd', p3, -0.05);
    ctx.restore();
  },

  'protean'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Morphing central emblem smoothly transforming between wave -> flame -> star
    const pts = 12;
    ctx.fillStyle = p2 < 0.35 ? '#56a2bf' : p2 < 0.7 ? '#e9874c' : '#8B5CF6';
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= pts; i++) {
      const a = (i / pts) * Math.PI * 2 + p2 * 2.2;
      const wave = 34 + Math.sin(a * 3 + p2 * 10) * 10;
      const star = i % 2 === 0 ? 44 : 18;
      const r = lerp(wave, star, Math.sin(p2 * Math.PI)) * p1;
      const px = cx + Math.cos(a) * r, py = cy - 6 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Orbiting versatility icons (mask, flame, water drop)
    const icons = [
      { ang: 0, c: '#468cae', lbl: '水' },
      { ang: 2.09, c: '#d46c42', lbl: '火' },
      { ang: 4.18, c: '#906bc1', lbl: '剧' }
    ];
    icons.forEach((ic) => {
      const a = ic.ang + p2 * 2.4;
      const ix = cx + Math.cos(a) * 78, iy = cy - 6 + Math.sin(a) * 44;
      ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = ic.c; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ix, iy, 15 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = ic.c; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ic.lbl, ix, iy);
    });
    drawTag(ctx, cx - 114, cy - 68, '海神幻化', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 114, cy - 68, '多才多艺', '#EDE9FE', '#5B21B6', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '善变多才多艺', '#906bc1', p3, -0.05);
    ctx.restore();
  },

  'sage'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Swaying green bamboo stalks in left background
    const sway = Math.sin(t * 6) * 4;
    for (let i = 0; i < 3; i++) {
      const bx = cx - 124 + i * 18;
      ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(bx, cy + 52); ctx.quadraticCurveTo(bx + sway, cy - 10, bx + sway * 1.5, cy - 72 * p1); ctx.stroke();
    }
    // White-bearded sage figure seated serenely center-left
    drawPerson(ctx, cx - 22, cy + 12, 0.95 * p1, '#387e77', {});
    // Long white beard triangle
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx - 29, cy - 6); ctx.lineTo(cx - 15, cy - 6); ctx.lineTo(cx - 22, cy + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Radiant golden lightbulb/insight illuminating tangled '?' cloud on right
    drawLightbulb(ctx, cx + 56, cy - 28, 0.95 * p1, p2);
    if (p2 < 0.75) {
      ctx.fillStyle = `rgba(100,116,139,${1 - p2 * 1.2})`; ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('?', cx + 114, cy + 6);
    } else {
      drawSparkle(ctx, cx + 114, cy + 2, 12, '#edaa44', t * 4);
    }
    drawTag(ctx, cx - 106, cy - 72, '深山长者', '#DCFCE7', '#4f8658', 11);
    drawTag(ctx, cx + 106, cy - 66, '一言点津', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx + 38, cy + 36, '明智通达智者', '#387e77', p3, -0.05);
    ctx.restore();
  },

  'salutary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Refreshing blue raincloud above
    ctx.fillStyle = '#def2f5'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 22, cy - 58, 18 * p1, 0, Math.PI * 2);
    ctx.arc(cx + 4, cy - 64, 22 * p1, 0, Math.PI * 2);
    ctx.arc(cx + 30, cy - 56, 16 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crisp raindrops falling onto reviving sprout & strong heartbeat line
    for (let i = 0; i < 5; i++) {
      const rx = cx - 34 + i * 18, ry = lerp(cy - 36, cy + 20, (p2 * 1.6 + i * 0.2) % 1);
      ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 10); ctx.stroke();
    }
    // Left sprout lifting from drooping to upright vibrant green
    const lift = lerp(0.55, 0, p2);
    ctx.save(); ctx.translate(cx - 46, cy + 48); ctx.rotate(lift);
    ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -42 * p1); ctx.stroke();
    ctx.fillStyle = '#22C55E';
    ctx.beginPath(); ctx.ellipse(-10, -34, 10, 5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10, -34, 10, 5, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Right healthy green heart/ECG pulse
    rrect(ctx, cx + 18, cy - 4, 96, 52, 8, '#ECFDF5', '#468c73', 1.8);
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx + 26, cy + 22); ctx.lineTo(cx + 46, cy + 22);
    ctx.lineTo(cx + 56, cy + 22 - 18 * p2); ctx.lineTo(cx + 66, cy + 22 + 14 * p2);
    ctx.lineTo(cx + 76, cy + 22); ctx.lineTo(cx + 106, cy + 22); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 62, '及时甘霖', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 106, cy - 62, '有益身心', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 12, '有益健康利好', '#468c73', p3, -0.05);
    ctx.restore();
  },

  'acumen'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Foggy maze clouds in the center obscuring the target
    ctx.fillStyle = `rgba(148,163,184,${0.48 - p2 * 0.22})`;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.arc(cx - 24 + i * 24, cy - 18 + (i % 2) * 28, 28 * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Sharp eye/lens emitter on the left shooting a razor-thin golden laser
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx - 116, cy - 6, 22 * p1, 13 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ad6a33'; ctx.beginPath(); ctx.arc(cx - 116, cy - 6, 6 * p1, 0, Math.PI * 2); ctx.fill();
    // Laser beam piercing straight through fog to exact diamond core on right
    const beamX = lerp(cx - 94, cx + 92, p2);
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 94, cy - 6); ctx.lineTo(beamX, cy - 6); ctx.stroke();
    // Glowing diamond core + precision crosshair on right
    const dx = cx + 102, dy = cy - 6;
    ctx.fillStyle = p2 > 0.7 ? '#79bfd5' : '#ced5e2'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(dx, dy - 16); ctx.lineTo(dx + 14, dy); ctx.lineTo(dx, dy + 16); ctx.lineTo(dx - 14, dy); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (p2 > 0.7) {
      ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(dx, dy, 22, 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, dx, dy - 22, 9, '#edaa44', t * 4);
    }
    drawTag(ctx, cx - 106, cy - 64, 'acu- 尖锐', '#fff1c8', '#ad6a33', 11);
    drawTag(ctx, cx + 104, cy - 64, '直击症结', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '敏锐洞察鉴别', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'creek'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Green meadow banks
    rrect(ctx, cx - 148, cy - 62, 296, 114, 14, '#ECFDF5', '#86EFAC', 1.6);
    // Narrow winding S-curved creek flowing gently across
    ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 22 * p1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 134, cy - 42);
    ctx.bezierCurveTo(cx - 40, cy - 42, cx - 50, cy + 32, cx + 22, cy + 22);
    ctx.bezierCurveTo(cx + 82, cy + 14, cx + 88, cy - 26, cx + 136, cy - 18); ctx.stroke();
    // Animated white water ripples gliding downstream
    ctx.strokeStyle = '#def2f5'; ctx.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) {
      const f = (p2 * 0.8 + i * 0.25) % 1;
      const rx = lerp(cx - 110, cx + 115, f);
      const ry = cy - 10 + Math.sin(f * Math.PI * 2.2) * 24;
      ctx.beginPath(); ctx.moveTo(rx - 8, ry); ctx.lineTo(rx + 8, ry); ctx.stroke();
    }
    // Smooth gray pebbles & grass tufts along edges
    const pebbles = [[-82, 26], [-28, -32], [58, 36], [98, -38]];
    pebbles.forEach(([px, py]) => {
      ctx.fillStyle = '#98a1b9'; ctx.beginPath(); ctx.ellipse(cx + px, cy + py, 9 * p1, 6 * p1, 0.2, 0, Math.PI * 2); ctx.fill();
    });
    drawTag(ctx, cx - 106, cy - 72, '清浅细流', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 106, cy - 72, '窄于大河', '#DCFCE7', '#4f8658', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '潺潺小溪小河', '#468cae', p3, -0.05);
    ctx.restore();
  },

  'vaporize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Red-hot glowing iron plate at bottom
    const plateG = ctx.createLinearGradient(cx - 110, cy + 36, cx + 110, cy + 36);
    plateG.addColorStop(0, '#873448'); plateG.addColorStop(0.5, '#eb6b6f'); plateG.addColorStop(1, '#873448');
    rrect(ctx, cx - 112, cy + 32, 224, 16, 6, plateG, '#7F1D1D', 1.8);
    // 3 water droplets falling and instantly bursting into rising vapor wisps
    const xs = [-54, 0, 54];
    xs.forEach((dx, i) => {
      const dp = clamp01((p2 - i * 0.1) * 1.6);
      if (dp < 0.42) {
        const dy = lerp(cy - 64, cy + 28, dp / 0.42);
        ctx.fillStyle = '#56a2bf'; ctx.beginPath(); ctx.arc(cx + dx, dy, 8 * p1, 0, Math.PI * 2); ctx.fill();
      } else {
        const vp = (dp - 0.42) / 0.58;
        ctx.strokeStyle = `rgba(148,163,184,${0.85 * (1 - vp * 0.75)})`; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let y = 0; y < 56 * vp; y += 6) {
          const sx = cx + dx + Math.sin(y * 0.18 + i + t * 12) * 8;
          if (y === 0) ctx.moveTo(sx, cy + 28 - y); else ctx.lineTo(sx, cy + 28 - y);
        }
        ctx.stroke();
        if (vp < 0.4) drawSparkle(ctx, cx + dx, cy + 26, 9 * (1 - vp * 2), '#f3cc64', t * 5);
      }
    });
    drawTag(ctx, cx - 108, cy - 68, '炽热铁板', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 108, cy - 68, '瞬间化烟', '#f5f4f6', '#52566e', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 16, '蒸发彻底消灭', '#ce5463', p3, -0.05);
    ctx.restore();
  },

  'unctuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Overly slick bowing salesperson on left
    ctx.save(); ctx.translate(cx - 72, cy + 26); ctx.rotate(0.28 * p2);
    drawPerson(ctx, 0, -14, 0.92 * p1, '#ce8837', {});
    ctx.restore();
    // Dripping glossy oil drops & syrupy flattery bubbles floating right
    for (let i = 0; i < 4; i++) {
      const bp = clamp01((p2 - i * 0.12) * 1.7);
      if (bp > 0.05) {
        const bx = lerp(cx - 42, cx + 22 + i * 24, bp);
        const by = cy - 26 + Math.sin(i * 1.5 + t * 6) * 14;
        ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 13 * bp, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Oily drip hanging beneath bubble
        ctx.fillStyle = '#edaa44';
        ctx.beginPath(); ctx.ellipse(bx, by + 16 * bp, 3, 6 * bp, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Uncomfortable listener stepping back on right
    drawPerson(ctx, cx + 112 + p2 * 12, cy + 16, 0.85 * p1, '#6d748b', {});
    drawTag(ctx, cx - 102, cy - 68, '满嘴抹油', '#fff1c8', '#ad6a33', 11);
    drawTag(ctx, cx + 104, cy - 68, '谄媚做作', '#FCE7F3', '#BE185D', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy + 36, '油嘴滑舌谄媚', '#ce8837', p3, -0.05);
    ctx.restore();
  },

  'raffish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dim neon tavern backdrop
    rrect(ctx, cx - 134, cy - 66, 268, 118, 12, '#1E1B4B', '#6a53a5', 1.8);
    // Flickering pink neon BAR sign
    const flick = Math.sin(t * 32) > -0.6 ? 1 : 0.35;
    ctx.globalAlpha = flick;
    rrect(ctx, cx - 118, cy - 52, 54, 24, 5, 'transparent', '#d8759c', 2);
    ctx.fillStyle = '#F472B6'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('BAR', cx - 91, cy - 40);
    ctx.globalAlpha = 1;
    // Jauntily tilted raffish fedora hat in center
    ctx.save(); ctx.translate(cx - 4, cy - 8); ctx.rotate(lerp(0, -0.34, p2));
    ctx.fillStyle = '#52566e'; ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 12, 46 * p1, 10 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rrect(ctx, -26, -22, 52, 34, 8, '#41455d', '#98a1b9', 1.6);
    ctx.fillStyle = '#d8759c'; ctx.fillRect(-26, 2, 52, 6);
    ctx.restore();
    // Scattered playing cards & tumbling die on right
    const rx = cx + 76, ry = cy + 16;
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(0.4 * p2);
    rrect(ctx, -12, -16, 24, 32, 3, '#fffdf9', '#ce5463', 1.5);
    ctx.fillStyle = '#ce5463'; ctx.font = 'bold 13px sans-serif'; ctx.fillText('♥', 0, 2);
    ctx.restore();
    rrect(ctx, rx + 18, ry + 2, 18, 18, 3, '#fff1c8', '#ce8837', 1.4);
    drawTag(ctx, cx - 102, cy + 36, '斜帽轻佻', '#FCE7F3', '#BE185D', 11);
    drawTag(ctx, cx + 102, cy - 56, '粗俗不羁', '#EDE9FE', '#8560b2', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '低俗粗俗放荡', '#d8759c', p3, -0.06);
    ctx.restore();
  },

  'anemic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: pale washed-out red blood cell losing its crimson color
    ctx.fillStyle = p2 < 0.5 ? '#FCA5A5' : '#ffe4df'; ctx.strokeStyle = '#F87171'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 88, cy - 8, 34 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fffdf9'; ctx.beginPath(); ctx.arc(cx - 88, cy - 8, 12 * p1, 0, Math.PI * 2); ctx.fill();
    // Right: lifeless flatlining growth/pulse chart
    rrect(ctx, cx - 22, cy - 50, 152, 92, 8, '#F8FAFC', '#ced5e2', 1.8);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx - 10, cy + 22);
    for (let x = 0; x <= 128 * p2; x += 8) {
      const amp = lerp(14, 1.5, x / 128);
      const y = cy + 20 - Math.sin(x * 0.16) * amp;
      ctx.lineTo(cx - 10 + x, y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 90, cy - 64, '苍白贫血', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 62, cy - 64, '毫无生气', '#f5f4f6', '#52566e', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy - 6, '缺乏力量活力', '#6d748b', p3, -0.05);
    ctx.restore();
  },

  'prolix'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rambling speaker on left
    drawPerson(ctx, cx - 122, cy + 12, 0.88 * p1, '#d46c42', {});
    // Endless unrolling accordion paper scroll flooding across the scene
    const scrollW = lerp(24, 168, p2);
    rrect(ctx, cx - 92, cy - 42, scrollW, 74, 4, '#FFFBEB', '#ce8837', 1.8);
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 1.6;
    for (let row = 0; row < 6; row++) {
      const lw = Math.max(0, scrollW - 18);
      ctx.beginPath(); ctx.moveTo(cx - 84, cy - 30 + row * 10); ctx.lineTo(cx - 84 + lw, cy - 30 + row * 10); ctx.stroke();
    }
    // Sleepy listener on right nodding off with Zzz
    drawPerson(ctx, cx + 114, cy + 16, 0.86 * p1, '#6d748b', {});
    if (p2 > 0.35) {
      ctx.fillStyle = '#9983d4'; ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Zzz...', cx + 116, cy - 32 - (p2 - 0.35) * 18);
    }
    drawTag(ctx, cx - 102, cy - 68, '滔滔不绝', '#FFEDD5', '#ad5639', 11);
    drawTag(ctx, cx + 106, cy - 68, '听众困倦', '#E0E7FF', '#6a53a5', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '啰嗦冗长繁琐', '#ce8837', p3, -0.05);
    ctx.restore();
  },

  'nitpick'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Large neat report with big green checkmark on left-center
    rrect(ctx, cx - 104, cy - 58, 126, 108, 6, '#fffdf9', '#98a1b9', 1.8);
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 88, cy - 36 + i * 18); ctx.lineTo(cx - 10, cy - 36 + i * 18); ctx.stroke();
    }
    // Tiny stray speck/comma in bottom-right corner of document
    const sx = cx + 6, sy = cy + 28;
    ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.arc(sx, sy, 2.8, 0, Math.PI * 2); ctx.fill();
    // Oversized magnifying glass zooming aggressively onto that tiny speck
    const mx = lerp(cx + 84, sx + 12, p2), my = lerp(cy - 36, sy - 6, p2);
    ctx.fillStyle = 'rgba(254,226,226,0.55)'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(mx, my, 32 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#7F1D1D'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(mx + 22, my + 22); ctx.lineTo(mx + 46, my + 46); ctx.stroke();
    if (p2 > 0.6) {
      ctx.fillStyle = '#ce5463'; ctx.font = 'bold 20px serif'; ctx.textAlign = 'center';
      ctx.fillText(',', mx - 6, my + 4);
    }
    drawTag(ctx, cx - 96, cy - 72, '大局完好', '#DCFCE7', '#4f8658', 11);
    drawTag(ctx, cx + 98, cy - 68, '专揪小逗号', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx - 26, cy - 8, '吹毛求疵挑刺', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'palatable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Steaming ceramic bowl centered
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 46 * p1, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Seasoning shaker sprinkling golden sparkles in phase 2
    if (p2 > 0.1 && p2 < 0.7) {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#edaa44';
        ctx.beginPath(); ctx.arc(cx - 18 + i * 12, lerp(cy - 54, cy + 6, (p2 * 2 + i * 0.15) % 1), 3, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Steam shifting from jagged bitter purple to smooth pleasant amber curls
    for (let i = -1; i <= 1; i++) {
      ctx.strokeStyle = p2 < 0.45 ? '#906bc1' : '#65ae84'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let y = 0; y <= 38; y += 5) {
        const amp = p2 < 0.45 ? 7 : 4;
        const x = cx + i * 22 + Math.sin(y * 0.22 + t * 8 + i) * amp;
        if (y === 0) ctx.moveTo(x, cy + 4 - y); else ctx.lineTo(x, cy + 4 - y);
      }
      ctx.stroke();
    }
    // Pleased smiley badge appearing on right
    if (p2 > 0.45) {
      const sp = (p2 - 0.45) / 0.55;
      ctx.fillStyle = '#ECFDF5'; ctx.strokeStyle = '#468c73'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + 96, cy - 8, 22 * sp, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 96, cy - 6, 10 * sp, 0.2, Math.PI - 0.2); ctx.stroke();
    }
    drawTag(ctx, cx - 106, cy - 64, '苦涩难咽', '#EDE9FE', '#8560b2', 11);
    drawTag(ctx, cx + 104, cy - 64, '顺口宜人', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy - 18, '可口愉悦满足', '#468c73', p3, -0.06);
    ctx.restore();
  },

  'windbag'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Inflating balloon-like torso/bag on left blasting wind
    const inflate = lerp(24, 42, p2);
    ctx.fillStyle = '#FED7AA'; ctx.strokeStyle = '#d46c42'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(cx - 88, cy + 2, inflate * p1, inflate * 0.88 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FDBA74'; ctx.beginPath(); ctx.arc(cx - 88, cy - 42, 14 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Gusts of empty hot-air speech bubbles blowing rightward
    for (let i = 0; i < 4; i++) {
      const f = (p2 * 1.4 + i * 0.25) % 1;
      const bx = lerp(cx - 56, cx + 108, f);
      const by = cy - 28 + Math.sin(f * 6 + i) * 18;
      ctx.fillStyle = 'rgba(255,247,237,0.85)'; ctx.strokeStyle = '#e9874c'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(bx, by, 8 + f * 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Wind lines blowing back a tiny silent listener on right
    ctx.save(); ctx.translate(cx + 114, cy + 20); ctx.rotate(0.22 * p2);
    drawPerson(ctx, 0, -6, 0.8 * p1, '#6d748b', {});
    ctx.restore();
    drawTag(ctx, cx - 96, cy - 72, '鼓风皮袋', '#FFEDD5', '#ad5639', 11);
    drawTag(ctx, cx + 102, cy - 68, '插不上嘴', '#f5f4f6', '#52566e', 11);
    if (p3 > 0) drawStamp(ctx, cx + 12, cy + 36, '滔滔不绝健谈者', '#d46c42', p3, -0.05);
    ctx.restore();
  },

  'conserve'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Faucet & rotating shut-off valve on upper-left
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 122, cy - 34); ctx.lineTo(cx - 64, cy - 34); ctx.lineTo(cx - 64, cy - 16); ctx.stroke();
    ctx.save(); ctx.translate(cx - 90, cy - 52); ctx.rotate(p2 * Math.PI);
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.stroke();
    ctx.restore();
    // Dripping stops as valve closes; saved water stays protected in glass tank on right
    if (p2 < 0.55) {
      ctx.fillStyle = '#56a2bf'; ctx.beginPath(); ctx.arc(cx - 64, lerp(cy - 8, cy + 38, (p2 * 3) % 1), 4.5, 0, Math.PI * 2); ctx.fill();
    }
    // Shielded reservoir tank on right staying full
    rrect(ctx, cx + 22, cy - 48, 86, 94, 10, '#F0F9FF', '#468cae', 2.2);
    const waterH = lerp(52, 78, p2);
    rrect(ctx, cx + 26, cy + 42 - waterH, 78, waterH, 6, '#79bfd5', null, 0);
    // Protective green shield ring around tank
    if (p2 > 0.4) {
      ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
      rrect(ctx, cx + 14, cy - 56, 102, 110, 14, null, '#65ae84', 2.2); ctx.setLineDash([]);
    }
    drawTag(ctx, cx - 96, cy + 36, '拧紧防漏', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 66, cy - 72, '珍贵蓄水', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx - 22, cy + 6, '保存避免浪费', '#468cae', p3, -0.05);
    ctx.restore();
  },

  'steep'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left half: near-vertical steep cliff face
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 142, cy + 50); ctx.lineTo(cx - 56, cy + 50);
    ctx.lineTo(cx - 72, cy - 58 * p1); ctx.lineTo(cx - 142, cy - 58 * p1); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Tiny climber scaling up the steep cliff
    drawPerson(ctx, cx - 54, lerp(cy + 34, cy - 26, p2), 0.58 * p1, '#ce5463', {});
    // Right half: teacup where tea leaves steep & infuse rich amber color
    rrect(ctx, cx + 26, cy - 20, 82, 68, 12, '#FFFBEB', '#895533', 2.2);
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + 108, cy + 14, 14, -1.3, 1.3); ctx.stroke();
    // Deepening amber tea color + submerged tea leaf
    ctx.fillStyle = `rgba(217,119,6,${0.18 + 0.58 * p2})`;
    rrect(ctx, cx + 30, cy - 6, 74, 50, 8, ctx.fillStyle, null, 0);
    const leafY = lerp(cy - 44, cy + 28, p2);
    ctx.fillStyle = '#4f8658'; ctx.beginPath(); ctx.ellipse(cx + 67, leafY, 10, 5, 0.3, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 102, cy - 72, '近乎垂直陡峭', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 76, cy - 72, '茶叶浸泡', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 6, '陡峭过高浸泡', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'ruthless'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stark chessboard strip along bottom
    for (let i = 0; i < 6; i++) {
      rrect(ctx, cx - 132 + i * 44, cy + 32, 44, 18, 2, i % 2 === 0 ? '#31354c' : '#e6e8f0', '#52566e', 1);
    }
    // Cold steel chess rook advancing mercilessly from left to right
    const rx = lerp(cx - 104, cx + 48, p2);
    rrect(ctx, rx - 18, cy - 24, 36, 56, 4, '#25283e', '#79bfd5', 2);
    rrect(ctx, rx - 22, cy - 34, 44, 12, 2, '#41455d', '#79bfd5', 1.6);
    // Icy slash trail behind rook
    ctx.strokeStyle = 'rgba(56,189,248,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 122, cy + 4); ctx.lineTo(rx - 22, cy + 4); ctx.stroke();
    // Fragile white pawn knocked over ruthlessly on right
    const hit = clamp01((p2 - 0.55) / 0.45);
    ctx.save(); ctx.translate(cx + 88 + hit * 24, cy + 28); ctx.rotate(hit * 1.45);
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(5, -24); ctx.lineTo(-5, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -30, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 102, cy - 68, '冷酷推进', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 102, cy - 68, '毫无怜悯', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 36, '残忍无情冷酷', '#25283e', p3, -0.05);
    ctx.restore();
  },

  'accede'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Three ascending marble steps leading up to an office podium/crown
    for (let i = 0; i < 3; i++) {
      rrect(ctx, cx - 36 + i * 38, cy + 32 - i * 20, 44, 20 + i * 20, 3, '#e6e8f0', '#6d748b', 1.6);
    }
    // Golden crown / office badge atop highest step
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx + 52, cy - 28); ctx.lineTo(cx + 56, cy - 44); ctx.lineTo(cx + 66, cy - 34);
    ctx.lineTo(cx + 76, cy - 44); ctx.lineTo(cx + 80, cy - 28); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Person stepping smoothly upward to take office ("ac-走向 + cede-走")
    const px = lerp(cx - 88, cx + 14, p2), py = lerp(cy + 14, cy - 24, p2);
    drawPerson(ctx, px, py, 0.88 * p1, '#468c73', {});
    // Agreement checkmark scroll on left
    rrect(ctx, cx - 134, cy - 48, 56, 36, 6, '#ECFDF5', '#468c73', 1.6);
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 116, cy - 30); ctx.lineTo(cx - 108, cy - 22); ctx.lineTo(cx - 94, cy - 38); ctx.stroke();
    drawTag(ctx, cx - 104, cy - 68, '赞成应允', '#ECFDF5', '#047857', 11);
    drawTag(ctx, cx + 96, cy - 68, '登阶就任', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx - 18, cy + 22, '赞成就任就职', '#468c73', p3, -0.05);
    ctx.restore();
  },

  'wane'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Deep twilight night sky card
    rrect(ctx, cx - 136, cy - 68, 272, 122, 14, '#25283e', '#41455d', 2);
    // Glowing full moon progressively shadowed into a thin waning crescent
    const mx = cx, my = cy - 10, mr = 42 * p1;
    ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    // Shadow disk gliding in from left to pare the moon down
    const sx = lerp(mx - mr * 2.1, mx - mr * 0.38, p2);
    ctx.fillStyle = '#25283e'; ctx.beginPath(); ctx.arc(sx, my, mr * 1.03, 0, Math.PI * 2); ctx.fill();
    // Dimming stars on sides
    const starA = lerp(1, 0.25, p2);
    ctx.globalAlpha = starA;
    drawSparkle(ctx, cx - 94, cy - 36, 7, '#FDE047', 0.2);
    drawSparkle(ctx, cx + 96, cy - 30, 8, '#FDE047', 0.5);
    ctx.globalAlpha = 1;
    // Downward decline curve at bottom right
    drawArrow(ctx, cx + 56, cy + 16, cx + 114, cy + 40, '#98a1b9', 2.2, 7);
    drawTag(ctx, cx - 98, cy + 36, '满月渐瘦', '#31354c', '#FEF08A', 11);
    drawTag(ctx, cx + 98, cy - 58, '光芒衰退', '#41455d', '#ced5e2', 11);
    if (p3 > 0) drawStamp(ctx, cx - 14, cy + 28, '渐亏减少衰退', '#edaa44', p3, -0.05);
    ctx.restore();
  },

  'indispensable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Three interlocking precision clockwork gears; center master gear is indispensable
    const pull = Math.sin(p2 * Math.PI) * 32; // briefly lifted out then snapped back
    const spin = pull > 10 ? 0.8 : t * 4.5;
    drawGear(ctx, cx - 64, cy + 6, 30 * p1, 10, spin, '#ced5e2', '#52566e');
    drawGear(ctx, cx + 64, cy + 6, 30 * p1, 10, spin, '#ced5e2', '#52566e');
    drawGear(ctx, cx, cy - 10 - pull, 34 * p1, 12, -spin, '#FEF08A', '#ce8837');
    // Stall warning icons when center gear is pulled out
    if (pull > 12) {
      drawCross(ctx, cx - 64, cy + 6, 10, '#ce5463', 2.5);
      drawCross(ctx, cx + 64, cy + 6, 10, '#ce5463', 2.5);
    } else if (p2 > 0.7) {
      drawSparkle(ctx, cx, cy - 10, 10, '#edaa44', t * 4);
    }
    drawTag(ctx, cx - 104, cy - 66, '抽离即停摆', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 104, cy - 66, '核心主齿', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '必不可少不可或缺', '#ad6a33', p3, -0.04);
    ctx.restore();
  },

  'equity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Classical brass balance pillar & base
    rrect(ctx, cx - 34, cy + 42, 68, 10, 4, '#ad6a33', '#714731', 1.6);
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy + 42); ctx.lineTo(cx, cy - 42 * p1); ctx.stroke();
    // Beam oscillating smoothly from tilted to perfectly horizontal level
    const tilt = Math.cos(p2 * Math.PI * 1.5) * 0.28 * (1 - p2);
    ctx.save(); ctx.translate(cx, cy - 34); ctx.rotate(tilt);
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-88, 0); ctx.lineTo(88, 0); ctx.stroke();
    // Left and right hanging pans
    for (const dir of [-1, 1]) {
      const px = dir * 82;
      ctx.strokeStyle = '#895533'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px - 16, 36); ctx.moveTo(px, 0); ctx.lineTo(px + 16, 36); ctx.stroke();
      ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, 36, 20, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    // Glowing equilibrium halo at fulcrum once balanced
    if (p2 > 0.7) drawSparkle(ctx, cx, cy - 48, 10, '#468c73', t * 3);
    drawTag(ctx, cx - 106, cy - 68, '不偏不倚', '#fff1c8', '#ad6a33', 11);
    drawTag(ctx, cx + 106, cy - 68, '左右齐平', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 16, '公平公正不偏袒', '#468c73', p3, -0.05);
    ctx.restore();
  },

  'entangle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Wooden boat oar angled across water
    ctx.save(); ctx.translate(cx, cy - 2); ctx.rotate(-0.42);
    rrect(ctx, -108 * p1, -4, 150 * p1, 8, 4, '#ad6a33', '#714731', 1.6);
    rrect(ctx, 36 * p1, -14, 62 * p1, 28, 10, '#ce8837', '#714731', 1.8);
    ctx.restore();
    // Tangled green seaweed & net cords wrapping tighter in confusing loops
    const colors = ['#4f8658', '#0D9488', '#52566e'];
    colors.forEach((col, k) => {
      ctx.strokeStyle = col; ctx.lineWidth = 2.6;
      ctx.beginPath();
      const maxA = Math.PI * 5 * p2;
      for (let a = 0; a <= maxA; a += 0.2) {
        const rx = 18 + (k * 14) + Math.sin(a * 1.7 + k) * 26;
        const ry = 14 + (k * 10) + Math.cos(a * 1.3 + k) * 22;
        const px = cx + Math.cos(a + k) * rx, py = cy - 2 + Math.sin(a * 1.1 + k) * ry;
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });
    drawTag(ctx, cx - 108, cy - 66, '网藻死结', '#DCFCE7', '#4f8658', 11);
    drawTag(ctx, cx + 108, cy - 66, '深陷复杂', '#f5f4f6', '#41455d', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '卷入纠缠变复杂', '#387e77', p3, -0.05);
    ctx.restore();
  },

  'temerity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Imposing towering stone authority pedestal/crown on right
    rrect(ctx, cx + 56, cy - 62 * p1, 68, 114 * p1, 6, '#41455d', '#25283e', 2.2);
    ctx.fillStyle = '#edaa44';
    ctx.beginPath(); ctx.moveTo(cx + 70, cy - 62); ctx.lineTo(cx + 76, cy - 78); ctx.lineTo(cx + 90, cy - 68);
    ctx.lineTo(cx + 104, cy - 78); ctx.lineTo(cx + 110, cy - 62); ctx.closePath(); ctx.fill();
    // Two cautious people shrinking back on far left
    drawPerson(ctx, cx - 122 - p2 * 8, cy + 20, 0.75 * p1, '#98a1b9', {});
    drawPerson(ctx, cx - 94 - p2 * 6, cy + 20, 0.75 * p1, '#98a1b9', {});
    // One tiny reckless bold figure marching straight up to confront the giant authority
    const bx = lerp(cx - 56, cx + 28, p2);
    drawPerson(ctx, bx, cy + 16, 0.82 * p1, '#eb6b6f', {});
    drawArrow(ctx, bx + 12, cy - 4, cx + 52, cy - 18, '#eb6b6f', 2.4, 7);
    if (p2 > 0.65) drawSparkle(ctx, cx + 52, cy - 22, 10, '#edaa44', t * 6);
    drawTag(ctx, cx - 108, cy - 66, '众人噤声', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 92, cy + 36, '威严权威', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx - 16, cy - 28, '鲁莽胆大冒失', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'adore'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Warm soft radiance aura behind heart
    const auraR = 64 * (0.5 + 0.5 * p2);
    const g = ctx.createRadialGradient(cx, cy - 16, 6, cx, cy - 16, auraR);
    g.addColorStop(0, 'rgba(244,63,94,0.38)'); g.addColorStop(1, 'rgba(244,63,94,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 16, auraR, 0, Math.PI * 2); ctx.fill();
    // Glowing pulsing heart floating gently above cupped hands
    const pulse = (1 + Math.sin(t * 10) * 0.06) * p1;
    ctx.save(); ctx.translate(cx, cy - 16 - p2 * 8); ctx.scale(pulse, pulse);
    ctx.fillStyle = '#F43F5E'; ctx.strokeStyle = '#BE123C'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-34, -4, -34, -30, 0, -10);
    ctx.bezierCurveTo(34, -30, 34, -4, 0, 22); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Two gentle cupped hands cradling from below
    ctx.strokeStyle = '#d46c42'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 56, cy + 20); ctx.quadraticCurveTo(cx - 26, cy + 44, cx - 4, cy + 36);
    ctx.moveTo(cx + 56, cy + 20); ctx.quadraticCurveTo(cx + 26, cy + 44, cx + 4, cy + 36); ctx.stroke();
    // Floating tender sparkles
    drawSparkle(ctx, cx - 58, cy - 36, 8 * p2, '#FB7185', t * 3);
    drawSparkle(ctx, cx + 60, cy - 32, 9 * p2, '#edaa44', -t * 3);
    drawTag(ctx, cx - 108, cy - 64, '满心欢喜', '#FFE4E6', '#BE123C', 11);
    drawTag(ctx, cx + 108, cy - 64, '深情宠爱', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '深深喜爱宠爱', '#c24f72', p3, -0.05);
    ctx.restore();
  },

  'probity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark touchstone slab beneath
    rrect(ctx, cx - 96, cy + 26, 192, 22, 6, '#31354c', '#25283e', 1.8);
    // Pure gleaming gold ingot resting solidly on touchstone
    ctx.fillStyle = '#f3cc64'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 56 * p1, cy + 26); ctx.lineTo(cx - 42 * p1, cy - 14);
    ctx.lineTo(cx + 42 * p1, cy - 14); ctx.lineTo(cx + 56 * p1, cy + 26); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Testing flames flickering around gold during middle phase, then subsiding
    const flame = Math.sin(p2 * Math.PI);
    if (flame > 0.08) {
      for (let i = -2; i <= 2; i++) {
        const fx = cx + i * 24, fh = (22 + Math.sin(t * 25 + i) * 8) * flame;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(249,115,22,0.75)' : 'rgba(239,68,68,0.65)';
        ctx.beginPath(); ctx.moveTo(fx - 10, cy + 26); ctx.quadraticCurveTo(fx, cy + 26 - fh * 1.8, fx + 10, cy + 26); ctx.fill();
      }
    }
    // Untarnished brilliant sparkles once fire test passes
    if (p2 > 0.55) {
      drawSparkle(ctx, cx - 24, cy - 26, 10, '#edaa44', t * 4);
      drawSparkle(ctx, cx + 28, cy - 20, 8, '#FEF08A', -t * 3);
    }
    drawTag(ctx, cx - 108, cy - 66, 'prob- 检验', '#FFEDD5', '#ad5639', 11);
    drawTag(ctx, cx + 108, cy - 66, '真金无瑕', '#FEF9C3', '#A16207', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 42, '正直廉洁高尚', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'crumple'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Flat crisp paper sheet collapsing inward into sharp crumpled creases
    const hw = lerp(74 * p1, 30, p2), hh = lerp(52 * p1, 32, p2);
    const jag = 14 * p2;
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - hw, cy - hh + jag); ctx.lineTo(cx - hw * 0.3, cy - hh - jag * 0.6);
    ctx.lineTo(cx + hw * 0.35, cy - hh + jag * 0.8); ctx.lineTo(cx + hw, cy - hh - jag * 0.4);
    ctx.lineTo(cx + hw - jag * 0.5, cy + hh * 0.2); ctx.lineTo(cx + hw, cy + hh);
    ctx.lineTo(cx + hw * 0.2, cy + hh - jag * 0.7); ctx.lineTo(cx - hw * 0.4, cy + hh + jag * 0.4);
    ctx.lineTo(cx - hw, cy + hh - jag * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Internal sharp fold lines appearing as paper crumples
    if (p2 > 0.2) {
      ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx - hw * 0.5, cy - hh * 0.5); ctx.lineTo(cx + hw * 0.4, cy + hh * 0.3);
      ctx.moveTo(cx + hw * 0.4, cy - hh * 0.6); ctx.lineTo(cx - hw * 0.3, cy + hh * 0.5); ctx.stroke();
    }
    // Crushing inward force arrows from left and right
    drawArrow(ctx, cx - 134, cy, lerp(cx - 88, cx - 44, p2), cy, '#ce5463', 2.6, 8);
    drawArrow(ctx, cx + 134, cy, lerp(cx + 88, cx + 44, p2), cy, '#ce5463', 2.6, 8);
    drawTag(ctx, cx - 106, cy - 68, '外力挤压', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 106, cy - 68, '褶皱垮塌', '#f5f4f6', '#41455d', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 46, '弄皱受压垮塌', '#ce5463', p3, -0.05);
    ctx.restore();
  }
});
