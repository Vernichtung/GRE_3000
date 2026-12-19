// --- Bespoke Scenes 451-500 ---
Object.assign(SCENES, {
  'forge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left smithy anvil and glowing hot blade being hammered
    const ax = cx - 72, ay = cy + 28;
    ctx.fillStyle = '#41455d';
    ctx.beginPath(); ctx.moveTo(ax - 44, ay - 14); ctx.lineTo(ax + 38, ay - 14); ctx.lineTo(ax + 52, ay - 2);
    ctx.lineTo(ax + 24, ay + 6); ctx.lineTo(ax + 30, ay + 24); ctx.lineTo(ax - 30, ay + 24);
    ctx.lineTo(ax - 24, ay + 6); ctx.closePath(); ctx.fill();
    rrect(ctx, ax - 36, ay - 22, 68 * p1, 8, 3, p2 > 0.4 ? '#e9874c' : '#eb6b6f', '#7C2D12', 1.2);
    // Swinging blacksmith hammer
    const strike = Math.sin(p2 * Math.PI * 3);
    ctx.save(); ctx.translate(ax + 12, ay - 52); ctx.rotate(-0.65 + Math.abs(strike) * 0.95);
    rrect(ctx, -4, 0, 8, 36, 3, '#895533', '#451A03', 1.2);
    rrect(ctx, -18, 28, 36, 14, 3, '#52566e', '#31354c', 1.5);
    ctx.restore();
    if (p2 > 0.1 && p2 < 0.95) {
      for (let i = 0; i < 5; i++) {
        const a = -2.6 + i * 0.55, d = 14 + ((p2 * 3 + i * 0.2) % 1) * 26;
        drawSparkle(ctx, ax + Math.cos(a) * d, ay - 22 + Math.sin(a) * d, 4, '#edaa44', t * 8 + i);
      }
    }
    // Right dual-meaning: forged counterfeit document with fake signature & wax seal
    const dx = cx + 78, dy = cy - 6;
    drawArrow(ctx, cx - 12, cy - 4, cx + 22, cy - 4, '#d46c42', 2, 7);
    rrect(ctx, dx - 44, dy - 42, 88, 86, 6, '#FFFBEB', '#ce8837', 1.6);
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(dx - 32, dy - 24 + i * 14); ctx.lineTo(dx + 32, dy - 24 + i * 14); ctx.stroke(); }
    // Squiggly forged signature drawing itself
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 14 * p2; i++) {
      const sx = dx - 28 + i * 3.8, sy = dy + 22 + Math.sin(i * 1.4) * 5;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    drawTag(ctx, cx - 72, cy - 64, '炽火锻打', '#FFEDD5', '#ad5639', 11);
    drawTag(ctx, cx + 78, cy - 64, '仿刻伪造', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 28, '锻造铸就/伪造', '#ad5639', p3, -0.07);
    ctx.restore();
  },

  'hardy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Steep snowy alpine ridge
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 54); ctx.lineTo(cx - 25, cy - 42 * p1);
    ctx.lineTo(cx + 62, cy - 58 * p1); ctx.lineTo(cx + 155, cy + 54); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Snow cap
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath(); ctx.moveTo(cx + 30, cy - 34 * p1); ctx.lineTo(cx + 62, cy - 58 * p1);
    ctx.lineTo(cx + 92, cy - 22 * p1); ctx.lineTo(cx + 68, cy - 28 * p1); ctx.lineTo(cx + 50, cy - 20 * p1); ctx.closePath(); ctx.fill();
    // Howling freezing wind streaks & sleet
    ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const wy = cy - 62 + i * 24, wx = cx - 150 + ((t * 260 + i * 55) % 240);
      ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 34, wy + 7); ctx.stroke();
    }
    // Hardy evergreen shrub flexing in wind on rock ledge, never breaking
    const bend = Math.sin(t * 16) * 5 * p2;
    ctx.strokeStyle = '#065F46'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 65, cy + 8); ctx.quadraticCurveTo(cx - 65 + bend, cy - 16, cx - 60 + bend * 1.4, cy - 32); ctx.stroke();
    for (const [ox, oy, r] of [[-12, -24, 11], [6, -28, 12], [-2, -38, 10]]) {
      ctx.fillStyle = '#65ae84'; ctx.beginPath(); ctx.arc(cx - 62 + ox + bend, cy + oy, r * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Fearless climber advancing up the ridge into the gale
    const px = lerp(cx - 12, cx + 56, p2), py = lerp(cy - 18, cy - 64, p2);
    drawPerson(ctx, px, py, 0.78 * p1, '#387e77', {});
    drawTag(ctx, cx - 98, cy - 68, '刺骨寒风', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 102, cy - 68, '迎险而上', '#D1FAE5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx + 4, cy + 28, '顽强敢冒险', '#047857', p3, -0.06);
    ctx.restore();
  },

  'vaunt'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Boastful speaker standing on a small podium blowing into a megaphone
    rrect(ctx, cx - 134, cy + 28, 52, 26, 4, '#FDE68A', '#ce8837', 1.6);
    drawPerson(ctx, cx - 108, cy + 2, 0.95 * p1, '#ad6a33', {});
    // Giant megaphone
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx - 88, cy - 16); ctx.lineTo(cx - 48, cy - 32);
    ctx.lineTo(cx - 48, cy + 2); ctx.lineTo(cx - 88, cy - 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Huge hollow soap bubbles (vanus = empty) swelling out with boastful crowns inside
    const bubbles = [
      { x: lerp(cx - 32, cx + 22, p2), y: cy - 26 - 10 * Math.sin(t * 6), r: 22 * p2, lbl: '第一!' },
      { x: lerp(cx - 24, cx + 92, p2), y: cy - 34 + 6 * Math.cos(t * 5), r: 34 * p2, lbl: '无敌!' },
      { x: lerp(cx - 30, cx + 56, p2), y: cy + 16, r: 18 * p2, lbl: '空' }
    ];
    for (const b of bubbles) {
      if (b.r < 3) continue;
      ctx.fillStyle = 'rgba(254,243,199,0.45)'; ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ad6a33'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(b.lbl, b.x, b.y + 4);
    }
    // Rightmost bubble popping at p3
    if (p3 > 0.3) drawSparkle(ctx, cx + 128, cy - 42, 10 * p3, '#eb6b6f', t * 6);
    drawTag(ctx, cx - 102, cy - 68, 'vanus 空虚', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 82, cy - 72, '大话泡泡', '#FFEDD5', '#ad5639', 11);
    if (p3 > 0) drawStamp(ctx, cx + 32, cy + 32, '空口大肆吹嘘', '#ce8837', p3, -0.07);
    ctx.restore();
  },

  'discretion'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central vertical filter divider (dis-cret = separate & discern)
    ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 70 * p1); ctx.lineTo(cx, cy + 52 * p1); ctx.stroke();
    ctx.setLineDash([]);
    // Left side: careless gossip bubble held back by a check/stop hand
    const gx = lerp(cx - 48, cx - 98, p2);
    rrect(ctx, gx - 42, cy - 34, 84, 42, 10, '#ffe4df', '#ce5463', 1.5);
    ctx.fillStyle = '#873448'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('泄密失言', gx, cy - 9);
    drawCross(ctx, gx, cy - 13, 16 * p2, '#ce5463', 2.5);
    // Right side: folded sealed confidential letter sliding safely under a desk blotter
    rrect(ctx, cx + 28, cy + 12, 114, 34, 6, '#CCFBF1', '#387e77', 1.8);
    const lx = cx + 85, ly = lerp(cy - 34, cy - 4, p2);
    rrect(ctx, lx - 36, ly - 22, 72, 42, 5, '#fffdf9', '#0D9488', 1.8);
    ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(lx - 36, ly - 22); ctx.lineTo(lx, ly); ctx.lineTo(lx + 36, ly - 22); ctx.stroke();
    // Wax seal intact
    ctx.fillStyle = '#387e77'; ctx.beginPath(); ctx.arc(lx, ly + 2, 7 * p1, 0, Math.PI * 2); ctx.fill();
    // Brass padlock icon on the divider
    rrect(ctx, cx - 11, cy - 16, 22, 18, 4, '#387e77', '#115E59', 1.4);
    ctx.strokeStyle = '#387e77'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy - 16, 7, Math.PI, 0); ctx.stroke();
    drawTag(ctx, cx - 96, cy - 66, '轻率越界', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 86, cy - 66, '严守分寸', '#CCFBF1', '#387e77', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '谨慎分辨自制', '#387e77', p3, -0.05);
    ctx.restore();
  },

  'barrage'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Speaker at podium on the right bracing against an overwhelming curtain of incoming projectiles
    rrect(ctx, cx + 92, cy + 12, 34, 38, 4, '#52566e', '#31354c', 1.6);
    drawPerson(ctx, cx + 110, cy - 4, 0.9 * p1, '#31354c', {});
    // Dense multi-lane barrage of question-mark / artillery streaks firing from left
    const lanes = [-54, -30, -6, 18, 40];
    for (let i = 0; i < lanes.length; i++) {
      for (let j = 0; j < 2; j++) {
        const prog = clamp01(p2 * 1.4 - i * 0.08 - j * 0.25);
        if (prog <= 0) continue;
        const bx = lerp(cx - 152, cx + 64, prog), by = cy + lanes[i];
        // Motion trail
        ctx.strokeStyle = 'rgba(239,68,68,0.45)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(bx - 28, by); ctx.lineTo(bx, by); ctx.stroke();
        // Projectile capsule with '?'
        rrect(ctx, bx - 16, by - 9, 32, 18, 9, i % 2 === 0 ? '#eb6b6f' : '#e9874c', '#873448', 1.2);
        ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(i % 2 === 0 ? '?!' : '???', bx, by + 4);
      }
    }
    // Impact shockwave arc near the speaker
    if (p2 > 0.55) {
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + 82, cy - 4, 24 + 12 * (p2 - 0.55), Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
    }
    drawTag(ctx, cx - 96, cy - 76, '密集炮火/提问', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 102, cy - 68, '应接不暇', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx - 10, cy + 32, '弹幕密集袭来', '#ce5463', p3, -0.08);
    ctx.restore();
  },

  'profligate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Tilted ornate money chest pouring out an extravagant cascade of gold coins into a dark chasm
    ctx.save(); ctx.translate(cx - 88, cy - 26); ctx.rotate(lerp(0, 0.62, p2));
    rrect(ctx, -34, -22, 68, 44, 6, '#ad6a33', '#714731', 2);
    rrect(ctx, -34, -4, 68, 8, 2, '#edaa44', '#714731', 1.2);
    ctx.restore();
    // Dark bottomless pit / drain at bottom right
    ctx.fillStyle = '#31354c';
    ctx.beginPath(); ctx.ellipse(cx + 42, cy + 48, 68 * p1, 13, 0, 0, Math.PI * 2); ctx.fill();
    // Waterfall of gold coins and banknotes tumbling down
    for (let i = 0; i < 9; i++) {
      const f = clamp01(p2 * 1.5 - i * 0.09);
      if (f <= 0) continue;
      const gx = lerp(cx - 54, cx + 22 + (i % 3) * 22, f);
      const gy = lerp(cy - 22, cy + 44, f * f);
      if (i % 2 === 0) {
        ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(gx, gy, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#895533'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$', gx, gy + 3);
      } else {
        ctx.save(); ctx.translate(gx, gy); ctx.rotate(f * 4 + i);
        rrect(ctx, -10, -5, 20, 10, 2, '#86EFAC', '#4f8658', 1.2);
        ctx.restore();
      }
    }
    // Wealth bar draining to zero on far right
    rrect(ctx, cx + 124, cy - 46, 18, 84, 5, '#f5f4f6', '#6d748b', 1.5);
    const bh = Math.max(4, 78 * (1 - p2 * 0.92));
    rrect(ctx, cx + 127, cy + 35 - bh, 12, bh, 3, p2 > 0.6 ? '#eb6b6f' : '#edaa44', null, 0);
    drawTag(ctx, cx - 88, cy - 72, '家财散尽', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 122, cy - 64, '余额归零', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx + 12, cy - 12, '挥金如土堕落', '#ce5463', p3, -0.07);
    ctx.restore();
  },

  'corrosive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Lab glass dropper above an iron plate
    const dx = cx - 44;
    rrect(ctx, dx - 10, cy - 82, 20, 22, 8, '#5a9e68', '#14532D', 1.4);
    ctx.fillStyle = '#DCFCE7'; ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(dx - 8, cy - 60); ctx.lineTo(dx + 8, cy - 60);
    ctx.lineTo(dx + 3, cy - 32); ctx.lineTo(dx - 3, cy - 32); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Dripping neon-green acid drop
    const dropY = lerp(cy - 28, cy + 16, (p2 * 2) % 1);
    if (p2 > 0.05) {
      ctx.fillStyle = '#84CC16'; ctx.beginPath(); ctx.arc(dx, dropY, 6, 0, Math.PI * 2); ctx.fill();
    }
    // Iron bar being slowly eaten away (jagged corrosion pit growing with p2)
    const pit = 28 * p2;
    ctx.fillStyle = '#6d748b'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx - 138, cy + 18); ctx.lineTo(dx - pit * 0.9, cy + 18);
    ctx.lineTo(dx - pit * 0.45, cy + 18 + pit * 0.65); ctx.lineTo(dx, cy + 18 + pit * 0.95);
    ctx.lineTo(dx + pit * 0.5, cy + 18 + pit * 0.6); ctx.lineTo(dx + pit * 0.9, cy + 18);
    ctx.lineTo(cx + 46, cy + 18); ctx.lineTo(cx + 46, cy + 48); ctx.lineTo(cx - 138, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Rising toxic green fume bubbles
    for (let i = 0; i < 4; i++) {
      const fy = cy + 12 - ((t * 50 + i * 16) % 34);
      ctx.fillStyle = 'rgba(132,204,22,0.55)';
      ctx.beginPath(); ctx.arc(dx - 14 + i * 9, fy, 4 + (i % 2) * 2, 0, Math.PI * 2); ctx.fill();
    }
    // Right side: sarcastic spiky speech bubble eroding a heart/trust badge
    rrect(ctx, cx + 62, cy - 42, 86, 44, 8, '#ECFCCB', '#65A30D', 1.8);
    ctx.fillStyle = '#3F6212'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('尖酸刻薄!', cx + 105, cy - 16);
    drawTag(ctx, cx - 108, cy - 68, 'cor-ros 啃咬', '#ECFCCB', '#3F6212', 11);
    if (p3 > 0) drawStamp(ctx, cx + 52, cy + 28, '强酸腐蚀/尖刻', '#4D7C0F', p3, -0.06);
    ctx.restore();
  },

  'splutter'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Flustered trembling speaker on the left
    const jitter = Math.sin(t * 48) * 3.5 * p2;
    drawPerson(ctx, cx - 98 + jitter, cy + 10, 1.0 * p1, '#ce5463', {});
    // Red blush / flustered sweat drops
    ctx.fillStyle = '#79bfd5';
    ctx.beginPath(); ctx.arc(cx - 118, cy - 28 + jitter * 0.5, 4, 0, Math.PI * 2); ctx.fill();
    // Erratic spray of broken incoherent syllables and spit droplets
    const frags = ['呃..', '我-我', '不是!', '那个..', '噗-'];
    for (let i = 0; i < frags.length; i++) {
      const prog = clamp01(p2 * 1.4 - i * 0.12);
      if (prog <= 0) continue;
      const fx = lerp(cx - 64, cx + 18 + (i % 3) * 44, prog);
      const fy = cy - 44 + i * 22 + Math.sin(t * 25 + i * 2) * 5;
      ctx.save(); ctx.translate(fx, fy); ctx.rotate((i - 2) * 0.14);
      rrect(ctx, -22, -11, 44, 22, 8, i % 2 === 0 ? '#FEF2F2' : '#FFF7ED', '#eb6b6f', 1.4);
      ctx.fillStyle = '#ab3d52'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(frags[i], 0, 4);
      ctx.restore();
      // Tiny spray droplets
      ctx.fillStyle = '#93C5FD';
      ctx.beginPath(); ctx.arc(fx - 26, fy + 6, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 96, cy - 68, 'spit + stutter', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx + 42, cy + 34, '急切语无伦次', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'cacophony'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Three clashing sound sources on the left emitting jagged sawtooth waves
    const sources = [
      { y: cy - 42, col: '#eb6b6f', lbl: '喇叭' },
      { y: cy - 2, col: '#edaa44', lbl: '警铃' },
      { y: cy + 38, col: '#9a71b8', lbl: '尖叫' }
    ];
    for (let s = 0; s < sources.length; s++) {
      const src = sources[s];
      rrect(ctx, cx - 148, src.y - 12, 42, 24, 6, src.col, '#31354c', 1.3);
      ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(src.lbl, cx - 127, src.y + 4);
      // Jagged sawtooth waveform colliding toward center-right
      ctx.strokeStyle = src.col; ctx.lineWidth = 2.2; ctx.beginPath();
      const len = 175 * p2;
      for (let x = 0; x <= len; x += 6) {
        const py = lerp(src.y, cy - 2, x / 185) + ((x % 12 === 0 ? 1 : -1) * (8 + s * 2) * Math.sin(t * 28 + x * 0.2));
        if (x === 0) ctx.moveTo(cx - 102 + x, py); else ctx.lineTo(cx - 102 + x, py);
      }
      ctx.stroke();
    }
    // Listener on the right covering ears in distress
    drawPerson(ctx, cx + 114, cy + 12, 0.95 * p1, '#52566e', {});
    // Chaotic spiky collision burst in front of listener
    if (p2 > 0.4) {
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI * 0.25 + t * 5;
        ctx.beginPath(); ctx.moveTo(cx + 68 + Math.cos(a) * 8, cy - 2 + Math.sin(a) * 8);
        ctx.lineTo(cx + 68 + Math.cos(a) * 24, cy - 2 + Math.sin(a) * 24); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 44, cy - 74, 'caco(恶) + phon(声)', '#FCE7F3', '#9D174D', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy + 34, '刺耳杂乱噪音', '#BE123C', p3, -0.07);
    ctx.restore();
  },

  'excoriate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Target podium/report card on right whose outer layer peels back (ex-cori = strip skin)
    const tx = cx + 62, ty = cy - 4;
    rrect(ctx, tx - 46, ty - 44, 92, 88, 8, '#ffe4df', '#ce5463', 1.8);
    // Outer "skin" layer peeling away to the right-top as p2 increases
    ctx.save(); ctx.translate(tx - 46, ty - 44);
    const peel = 92 * (1 - p2 * 0.72);
    rrect(ctx, 0, 0, peel, 88, 6, '#f5f4f6', '#6d748b', 1.6);
    if (p2 > 0.08) {
      ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(peel, 0); ctx.quadraticCurveTo(peel + 24 * p2, 22, peel + 18 * p2, 88);
      ctx.lineTo(peel, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    // Stern critic on left slashing downward with a blazing red editorial pen/whip
    drawPerson(ctx, cx - 108, cy + 12, 0.95 * p1, '#873448', {});
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    const slashX = lerp(cx - 72, tx + 22, p2), slashY = lerp(cy - 34, ty + 18, p2);
    ctx.beginPath(); ctx.moveTo(cx - 82, cy - 12); ctx.quadraticCurveTo(cx - 18, cy - 52, slashX, slashY); ctx.stroke();
    // Harsh critique slash marks on exposed red core
    if (p2 > 0.45) {
      ctx.strokeStyle = '#873448'; ctx.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(tx + 8, ty - 20 + i * 16); ctx.lineTo(tx + 34, ty - 10 + i * 16); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 96, cy - 68, 'ex(去)+cori(皮)', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx - 8, cy + 32, '剥皮式严厉痛批', '#ab3d52', p3, -0.07);
    ctx.restore();
  },

  'temporize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two firm YES / NO decision doors on the far right
    rrect(ctx, cx + 92, cy - 58, 52, 42, 6, '#DCFCE7', '#5a9e68', 1.6);
    rrect(ctx, cx + 92, cy + 6, 52, 42, 6, '#ffe4df', '#ce5463', 1.6);
    ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = '#4f8658'; ctx.fillText('同意', cx + 118, cy - 33);
    ctx.fillStyle = '#ab3d52'; ctx.fillText('拒绝', cx + 118, cy + 31);
    // Spinning pocket watch in the background (tempor = time)
    ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 4, cy - 6, 40 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const ang = -Math.PI / 2 + p2 * Math.PI * 4;
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 4, cy - 6); ctx.lineTo(cx - 4 + Math.cos(ang) * 28, cy - 6 + Math.sin(ang) * 28); ctx.stroke();
    // Evasive zigzag dashed path dodging both doors to stall for time
    ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 2.2; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(cx - 128, cy - 6);
    for (let i = 1; i <= 6; i++) {
      const f = clamp01((p2 * 6 - (i - 1)));
      if (f <= 0) break;
      const sx = cx - 128 + i * 28, sy = cy - 6 + (i % 2 === 0 ? 28 : -28);
      ctx.lineTo(sx, sy);
    }
    ctx.stroke(); ctx.setLineDash([]);
    // Evasive person dodging up and down on the left-center
    const px = lerp(cx - 124, cx + 32, p2), py = cy - 6 + Math.sin(p2 * Math.PI * 5) * 26;
    drawPerson(ctx, px, py, 0.78 * p1, '#7664bd', {});
    drawTag(ctx, cx - 102, cy - 68, 'tempor 时间', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 34, '躲闪拖延买时间', '#6a53a5', p3, -0.06);
    ctx.restore();
  },

  'pallid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: vivid warm rose & bright sun; Right: drained, pale lifeless grey-blue winter sun & drooping rose
    const lx = cx - 82, rx = cx + 76;
    // Vivid sun on left
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(lx, cy - 44, 16 * p1, 0, Math.PI * 2); ctx.fill();
    // Vivid standing rose on left
    ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, cy + 44); ctx.lineTo(lx, cy - 4); ctx.stroke();
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(lx, cy - 10, 14 * p1, 0, Math.PI * 2); ctx.fill();
    // Draining transition arrow
    drawArrow(ctx, cx - 36, cy - 8, cx + 22, cy - 8, '#98a1b9', 2.2, 8);
    // Pallid sun on right (washed-out pale mist)
    ctx.fillStyle = `rgba(226,232,240,${0.4 + 0.5 * p2})`; ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(rx, cy - 44, 16 * p2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Drooping pallid rose on right
    const droop = 18 * p2;
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(rx, cy + 44); ctx.quadraticCurveTo(rx + 6, cy + 8, rx + droop, cy + 6); ctx.stroke();
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(rx + droop, cy + 12, 12 * p2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Pale mist veil drifting across right side
    rrect(ctx, cx + 22, cy - 64, 118, 114, 10, `rgba(241,245,249,${0.35 * p2})`, '#ced5e2', 1.2);
    drawTag(ctx, lx, cy - 76, '红润生机', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, rx, cy - 76, '苍白失色', '#f5f4f6', '#52566e', 11);
    if (p3 > 0) drawStamp(ctx, cx + 2, cy + 32, '苍白毫无生气', '#6d748b', p3, -0.05);
    ctx.restore();
  },

  'cloying'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Multi-tier pink cake drowning in overflowing thick syrup frosting
    const kx = cx - 44, ky = cy + 36;
    rrect(ctx, kx - 52, ky - 24, 104, 28, 6, '#FBCFE8', '#bc578a', 1.6);
    rrect(ctx, kx - 36, ky - 50, 72, 26, 6, '#F9A8D4', '#bc578a', 1.6);
    // Overflowing syrupy drips lengthening with p2
    ctx.fillStyle = '#d8759c';
    for (let i = -2; i <= 2; i++) {
      const drip = (10 + (Math.abs(i) % 2) * 8) * p2;
      rrect(ctx, kx + i * 16 - 5, ky - 50, 10, 12 + drip, 5, '#d8759c', null, 0);
    }
    // Excessive floating hearts crowding toward a dizzy face on the right
    for (let i = 0; i < 6; i++) {
      const f = clamp01(p2 * 1.3 - i * 0.1);
      if (f <= 0) continue;
      const hx = lerp(kx + 18, cx + 62 + (i % 2) * 18, f), hy = cy - 42 + i * 14;
      ctx.fillStyle = i % 2 === 0 ? '#F472B6' : '#FB7185';
      ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('♥', hx, hy);
    }
    // Overwhelmed dizzy face on right (clogged by sweetness)
    const fx = cx + 104, fy = cy - 2;
    ctx.fillStyle = '#ECFCCB'; ctx.strokeStyle = '#65A30D'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(fx, fy, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#3F6212'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(fx - 10, fy - 6); ctx.lineTo(fx - 4, fy - 2); ctx.moveTo(fx + 4, fy - 2); ctx.lineTo(fx + 10, fy - 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx - 9, fy + 10); ctx.quadraticCurveTo(fx - 3, fy + 4, fx, fy + 10); ctx.quadraticCurveTo(fx + 3, fy + 16, fx + 9, fy + 10); ctx.stroke();
    drawTag(ctx, kx, cy - 72, '糖霜泛滥', '#FCE7F3', '#BE185D', 11);
    drawTag(ctx, fx, cy - 52, '腻得反胃', '#ECFCCB', '#3F6212', 11);
    if (p3 > 0) drawStamp(ctx, cx + 18, cy + 32, '甜得发腻矫情', '#bc578a', p3, -0.06);
    ctx.restore();
  },

  'repugnant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two clashing blocks repelling each other (re-pugn = fight back with fists)
    const gap = lerp(12, 68, p2);
    rrect(ctx, cx - gap - 54, cy - 26, 54, 52, 8, '#E0E7FF', '#6a53a5', 1.8);
    rrect(ctx, cx + gap, cy - 26, 54, 52, 8, '#ECFCCB', '#4D7C0F', 1.8);
    // Clenched red fists pushing apart in the center
    ctx.fillStyle = '#eb6b6f'; ctx.strokeStyle = '#873448'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx - gap * 0.45 - 8, cy, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + gap * 0.45 + 8, cy, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Repulsion lightning zigzags between them
    if (p2 > 0.15) {
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cx, cy - 32); ctx.lineTo(cx - 7, cy - 12); ctx.lineTo(cx + 7, cy + 8); ctx.lineTo(cx, cy + 28); ctx.stroke();
      drawArrow(ctx, cx - 18, cy - 42, cx - 72, cy - 42, '#ce5463', 2, 7);
      drawArrow(ctx, cx + 18, cy - 42, cx + 72, cy - 42, '#ce5463', 2, 7);
    }
    ctx.fillStyle = '#312E81'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('本能排斥', cx - gap - 27, cy + 4);
    ctx.fillStyle = '#365314'; ctx.fillText('令人作呕', cx + gap + 27, cy + 4);
    drawTag(ctx, cx, cy - 72, 're(反) + pugn(拳打)', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '厌恶格格不入', '#ab3d52', p3, -0.06);
    ctx.restore();
  },

  'demanding'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rising perfection bar / checklist on right that keeps raising its threshold
    const bx = cx + 74;
    rrect(ctx, bx - 48, cy - 58, 96, 102, 7, '#FFFBEB', '#ce8837', 1.8);
    const barY = lerp(cy + 14, cy - 44, p2);
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(bx - 42, barY); ctx.lineTo(bx + 42, barY); ctx.stroke();
    ctx.fillStyle = '#ab3d52'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('标准再提高!', bx, barY - 5);
    // Exhausted meticulous worker on left pouring sweat & time under ticking clock
    drawPerson(ctx, cx - 98, cy + 16, 0.95 * p1, '#3e659d', {});
    // Ticking clock overhead
    ctx.fillStyle = '#EFF6FF'; ctx.strokeStyle = '#517baa'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 28, cy - 36, 20 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const ca = -Math.PI / 2 + p2 * Math.PI * 6;
    ctx.beginPath(); ctx.moveTo(cx - 28, cy - 36); ctx.lineTo(cx - 28 + Math.cos(ca) * 14, cy - 36 + Math.sin(ca) * 14); ctx.stroke();
    // Magnifying glass inspecting fine work
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx - 24, cy + 14, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 13, cy + 25); ctx.lineTo(cx - 2, cy + 36); ctx.stroke();
    drawArrow(ctx, cx - 72, cy + 14, cx + 18, barY + 12, '#517baa', 2, 7);
    drawTag(ctx, cx - 98, cy - 68, '费时费心', '#e0ecf7', '#3e659d', 11);
    drawTag(ctx, bx, cy - 74, '极难取悦', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx - 4, cy + 34, '苛刻费时费心', '#ad6a33', p3, -0.06);
    ctx.restore();
  },

  'paragon'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark slate touchstone (Greek parakonan) in center
    rrect(ctx, cx - 64, cy + 10, 128, 34, 8, '#31354c', '#52566e', 2);
    // Pure gold streak rubbed across the touchstone
    ctx.strokeStyle = '#f3c65d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 46, cy + 27); ctx.lineTo(cx - 46 + 92 * p2, cy + 27); ctx.stroke();
    // Gleaming golden crown / benchmark model rising above the touchstone
    const ky = lerp(cy - 4, cy - 32, p2);
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 28, ky + 16); ctx.lineTo(cx - 32, ky - 14);
    ctx.lineTo(cx - 12, ky + 2); ctx.lineTo(cx, ky - 22); ctx.lineTo(cx + 12, ky + 2);
    ctx.lineTo(cx + 32, ky - 14); ctx.lineTo(cx + 28, ky + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Radiant benchmark rays & sparkles
    if (p2 > 0.3) {
      for (let i = 0; i < 4; i++) {
        const a = -Math.PI * 0.85 + i * 0.56;
        drawSparkle(ctx, cx + Math.cos(a) * 58, ky + Math.sin(a) * 32, 6 * p2, '#f3c65d', t * 5 + i);
      }
    }
    // Comparison arrows pointing from side items to the paragon standard
    drawArrow(ctx, cx - 132, cy - 8, cx - 54, cy - 18, '#ce8837', 1.8, 7);
    drawArrow(ctx, cx + 132, cy - 8, cx + 54, cy - 18, '#ce8837', 1.8, 7);
    drawTag(ctx, cx - 108, cy - 64, '试金石比对', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 108, cy - 64, '纯金标杆', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 26, '优秀典范/比拟', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'hasten'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Track and checkered finish flag on the right
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 34); ctx.lineTo(cx + 148, cy + 34); ctx.stroke();
    ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 128, cy + 34); ctx.lineTo(cx + 128, cy - 42); ctx.stroke();
    rrect(ctx, cx + 128, cy - 42, 26, 18, 2, '#65ae84', '#047857', 1.2);
    // Rolling wheel / project capsule accelerating sharply with turbo jet flame
    const rx = lerp(cx - 110, cx + 92, p2 * p2);
    rrect(ctx, rx - 26, cy + 2, 52, 24, 12, '#468cae', '#377997', 1.8);
    ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('进度', rx, cy + 18);
    // Flame jet + horizontal wind speed lines behind it
    if (p2 > 0.08) {
      ctx.fillStyle = '#e9874c';
      ctx.beginPath(); ctx.moveTo(rx - 28, cy + 8); ctx.lineTo(rx - 54 - 22 * p2, cy + 14);
      ctx.lineTo(rx - 28, cy + 20); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const sy = cy - 26 + i * 16;
        ctx.beginPath(); ctx.moveTo(rx - 38 - i * 12, sy); ctx.lineTo(rx - 74 - i * 16, sy); ctx.stroke();
      }
    }
    drawArrow(ctx, cx - 102, cy - 34, cx + 78, cy - 34, '#56a2bf', 2.6, 9);
    drawTag(ctx, cx - 96, cy - 68, 'haste 急促', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 96, cy - 68, '提速抵达', '#D1FAE5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 6, '加快进程促进', '#468cae', p3, -0.06);
    ctx.restore();
  },

  'gangly'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Standard height doorframe on the left for scale comparison
    rrect(ctx, cx - 128, cy - 26, 48, 76, 3, '#f5f4f6', '#98a1b9', 1.8);
    // Gangly teenager whose limbs stretch tall and lanky with a slight awkward wobble
    const grow = lerp(0.55, 1.0, p2), sway = Math.sin(t * 7) * 5 * p2;
    const gx = cx + 8, gy = cy + 50;
    const hipY = gy - 54 * grow, shY = hipY - 36 * grow, headY = shY - 14;
    ctx.strokeStyle = '#387e77'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    // Extra-long legs
    ctx.beginPath(); ctx.moveTo(gx - 14, gy); ctx.lineTo(gx - 6 + sway * 0.3, hipY + 24 * grow); ctx.lineTo(gx, hipY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx + 16, gy); ctx.lineTo(gx + 8 + sway * 0.3, hipY + 24 * grow); ctx.lineTo(gx, hipY); ctx.stroke();
    // Thin torso
    ctx.beginPath(); ctx.moveTo(gx, hipY); ctx.lineTo(gx + sway, shY); ctx.stroke();
    // Extra-long awkward dangling arms (short coat sleeves!)
    ctx.beginPath(); ctx.moveTo(gx + sway, shY + 4); ctx.lineTo(gx - 30 + sway, shY + 22 * grow); ctx.lineTo(gx - 38 + sway, shY + 48 * grow); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx + sway, shY + 4); ctx.lineTo(gx + 32 + sway, shY + 20 * grow); ctx.lineTo(gx + 40 + sway, shY + 46 * grow); ctx.stroke();
    // Head
    ctx.fillStyle = '#CCFBF1'; ctx.beginPath(); ctx.arc(gx + sway, headY, 10 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Vertical height measurement ruler on right
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx + 88, cy + 50); ctx.lineTo(cx + 88, headY - 6); ctx.stroke();
    drawArrow(ctx, cx + 88, cy + 10, cx + 88, headY - 6, '#ce8837', 2, 7);
    drawTag(ctx, cx - 104, cy - 58, '普通门框', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 102, cy - 64, '四肢修长', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx + 64, cy + 24, '身材瘦长高挑', '#387e77', p3, -0.06);
    ctx.restore();
  },

  'expedite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Foot/boot freed from an iron shackle (ex-ped = free the foot from fetters)
    const fx = lerp(cx - 88, cx + 86, p2);
    // Broken shackle left behind on the left
    const split = 16 * p2;
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx - 94 - split, cy + 20, 14 * p1, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - 82 + split, cy + 20, 14 * p1, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    if (p2 > 0.1 && p2 < 0.6) drawSparkle(ctx, cx - 88, cy + 6, 8, '#edaa44', t * 9);
    // Express green lane
    rrect(ctx, cx - 142, cy + 36, 284, 12, 6, '#D1FAE5', '#65ae84', 1.4);
    // Freed boot/runner sprinting forward
    ctx.fillStyle = '#468c73'; ctx.strokeStyle = '#064E3B'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(fx - 16, cy + 2); ctx.lineTo(fx + 2, cy + 2); ctx.lineTo(fx + 6, cy + 20);
    ctx.lineTo(fx + 24, cy + 22); ctx.lineTo(fx + 24, cy + 34); ctx.lineTo(fx - 16, cy + 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Speed chevrons
    for (let i = 0; i < 3; i++) {
      const chx = fx - 34 - i * 16;
      if (chx > cx - 135) {
        ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(chx - 6, cy + 10); ctx.lineTo(chx + 2, cy + 18); ctx.lineTo(chx - 6, cy + 26); ctx.stroke();
      }
    }
    drawArrow(ctx, cx - 70, cy - 28, cx + 92, cy - 28, '#468c73', 2.4, 8);
    drawTag(ctx, cx - 94, cy - 66, 'ex(出)+ped(脚)', '#D1FAE5', '#065F46', 11);
    drawTag(ctx, cx + 98, cy - 66, '松绑加速', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx + 4, cy - 6, '加快推进进程', '#047857', p3, -0.05);
    ctx.restore();
  },

  'ancillary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Large primary core gear in center
    drawGear(ctx, cx, cy - 6, 38 * p1, 10, t * 1.4, '#e0ecf7', '#3e659d');
    ctx.fillStyle = '#1E3A8A'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('核心主体', cx, cy - 2);
    // Two smaller ancillary helper gears sliding in from sides to assist
    const off = lerp(128, 72, p2);
    drawGear(ctx, cx - off, cy + 14, 21 * p1, 8, -t * 2.4, '#fff1c8', '#ce8837');
    drawGear(ctx, cx + off, cy - 26, 21 * p1, 8, -t * 2.4, '#fff1c8', '#ce8837');
    // Dotted support arrows from ancillary nodes feeding into core
    drawArrow(ctx, cx - off + 22, cy + 8, cx - 42, cy - 2, '#ce8837', 1.8, 6);
    drawArrow(ctx, cx + off - 22, cy - 20, cx + 42, cy - 10, '#ce8837', 1.8, 6);
    drawTag(ctx, cx - 96, cy - 66, 'ancilla 女仆辅助', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 96, cy + 36, '补充配角', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 38, '辅助次要补充', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'fringe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Woven central carpet / mainstream zone
    rrect(ctx, cx - 84, cy - 38, 168, 70, 6, '#EEF2FF', '#7664bd', 2);
    ctx.fillStyle = '#3730A3'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('中心主流区', cx, cy + 2);
    // Swaying golden tassels (fimbria) lining both outer edges
    const sway = Math.sin(t * 9) * 4 * p2;
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const ty = cy - 30 + i * 11;
      ctx.beginPath(); ctx.moveTo(cx - 84, ty); ctx.lineTo(cx - 84 - 24 * p2, ty + sway); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 84, ty); ctx.lineTo(cx + 84 + 24 * p2, ty - sway); ctx.stroke();
    }
    // Glowing outer border ring highlighting the fringe / adjacent zone
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]);
    rrect(ctx, cx - 118, cy - 52, 236, 98, 12, null, '#edaa44', 2);
    ctx.setLineDash([]);
    // Small adjacent dots sitting right on the fringe
    for (const [fx, fy] of [[cx - 128, cy - 10], [cx + 128, cy + 12]]) {
      ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(fx, fy, 6 * p2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 102, cy - 72, '流苏穗边', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 102, cy - 72, '边缘接壤', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '外围边缘接壤', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'clandestine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark midnight backdrop curtain with a narrow illuminated keyhole/slit
    rrect(ctx, cx - 148, cy - 64, 296, 118, 12, '#25283e', '#41455d', 1.8);
    // Warm tiny lantern glow in center
    const g = ctx.createRadialGradient(cx, cy - 4, 4, cx, cy - 4, 72 * p1);
    g.addColorStop(0, 'rgba(251,191,36,0.32)'); g.addColorStop(1, 'rgba(15,23,42,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 4, 72 * p1, 0, Math.PI * 2); ctx.fill();
    // Two shadowy figures quietly meeting under cover
    drawPerson(ctx, cx - 64, cy + 12, 0.9 * p1, '#6d748b', {});
    drawPerson(ctx, cx + 64, cy + 12, 0.9 * p1, '#6d748b', {});
    // Secret envelope sliding quietly from left hand to right hand
    const ex = lerp(cx - 38, cx + 38, p2);
    rrect(ctx, ex - 16, cy - 6, 32, 20, 3, '#fff1c8', '#edaa44', 1.5);
    ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.arc(ex, cy + 4, 3.5, 0, Math.PI * 2); ctx.fill();
    // "SHH" eye-avoidance dashed arc at top
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, cy - 10, 54, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 92, cy - 72, '避开耳目', '#31354c', '#e6e8f0', 11);
    drawTag(ctx, cx + 92, cy - 72, '暗中接头', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 30, '暗中隐秘进行', '#edaa44', p3, -0.06);
    ctx.restore();
  },

  'exquisite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Delicate blue-and-white porcelain vase on a velvet plinth
    rrect(ctx, cx - 44, cy + 36, 88, 12, 4, '#1E3A8A', '#172554', 1.4);
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#3e659d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 14, cy - 48); ctx.lineTo(cx + 14, cy - 48);
    ctx.quadraticCurveTo(cx + 10, cy - 28, cx + 28, cy - 10);
    ctx.quadraticCurveTo(cx + 36, cy + 16, cx + 18, cy + 36);
    ctx.lineTo(cx - 18, cy + 36); ctx.quadraticCurveTo(cx - 36, cy + 16, cx - 28, cy - 10);
    ctx.quadraticCurveTo(cx - 10, cy - 28, cx - 14, cy - 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Fine cobalt filigree lines emerging with p2
    ctx.strokeStyle = '#517baa'; ctx.lineWidth = 1.5;
    if (p2 > 0.15) {
      ctx.beginPath(); ctx.arc(cx, cy + 2, 14 * p2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 22 * p2, cy - 16); ctx.lineTo(cx + 22 * p2, cy - 16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 18 * p2, cy + 22); ctx.lineTo(cx + 18 * p2, cy + 22); ctx.stroke();
    }
    // Jeweler's loupe orbiting / inspecting the fine pattern
    const lx = cx + 44 - 24 * p2, ly = cy - 14;
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2.4; ctx.fillStyle = 'rgba(219,234,254,0.35)';
    ctx.beginPath(); ctx.arc(lx, ly, 18 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crisp sparkles around the masterpiece
    for (const [sx, sy, i] of [[-58, -32, 0], [58, -36, 1], [-52, 18, 2], [62, 14, 3]]) {
      if (p2 > 0.3) drawSparkle(ctx, cx + sx, cy + sy, 6 * p2, '#3B82F6', t * 5 + i);
    }
    drawTag(ctx, cx - 98, cy - 68, '万里挑一', '#e0ecf7', '#3e659d', 11);
    drawTag(ctx, cx + 98, cy - 68, '精巧极致', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 26, '精致绝伦/剧烈', '#3e659d', p3, -0.05);
    ctx.restore();
  },

  'stitch'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Ground track
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy + 46); ctx.lineTo(cx + 145, cy + 46); ctx.stroke();
    // Runner stopping suddenly and clutching right ribcage
    const rx = lerp(cx - 88, cx - 14, Math.min(1, p1 * 1.2 + p2 * 0.25));
    drawPerson(ctx, rx, cy + 12, 1.05 * p1, '#41455d', {});
    // Sharp silver sewing needle jabbing into the runner's side (literal needle -> side stitch pain)
    const nx = lerp(cx + 112, rx + 14, p2), ny = cy - 4;
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx + 58, ny - 18); ctx.stroke();
    // Thread trailing from needle eye
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(nx + 58, ny - 18); ctx.quadraticCurveTo(nx + 78, ny - 32, nx + 88, ny - 8); ctx.stroke();
    // Sharp red lightning pain spikes erupting at the rib on impact
    if (p2 > 0.6) {
      const sp = (p2 - 0.6) / 0.4;
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.4;
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + 0.3;
        ctx.beginPath(); ctx.moveTo(rx + 8 + Math.cos(a) * 6, ny + Math.sin(a) * 6);
        ctx.lineTo(rx + 8 + Math.cos(a) * (14 + 16 * sp), ny + Math.sin(a) * (14 + 16 * sp)); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 96, cy - 68, '跑步岔气', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 92, cy - 68, '如针猛刺', '#f5f4f6', '#41455d', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 30, '肋部突然剧痛', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'avid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Eager figure leaning sharply forward with magnetic pull lines toward books & gold
    const lean = lerp(cx - 102, cx - 54, p2);
    drawPerson(ctx, lean, cy + 12, 1.0 * p1, '#906bc1', {});
    // Sparkling eager eyes / star rays from figure
    drawSparkle(ctx, lean + 14, cy - 22, 6 * p2, '#edaa44', t * 7);
    // Top-right target: glowing stack of open books (avid reader)
    rrect(ctx, cx + 48, cy - 56, 74, 34, 5, '#EDE9FE', '#906bc1', 1.8);
    ctx.fillStyle = '#5B21B6'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('热切求知', cx + 85, cy - 35);
    // Bottom-right target: glittering treasure chest (avid for wealth)
    rrect(ctx, cx + 48, cy + 4, 74, 36, 5, '#fff1c8', '#ce8837', 1.8);
    ctx.fillStyle = '#ad6a33'; ctx.fillText('贪婪逐利', cx + 85, cy + 26);
    // Strong magnetic arrows pulling eager figure toward both desires
    drawArrow(ctx, lean + 26, cy - 10, cx + 42, cy - 36, '#906bc1', 2.2, 8);
    drawArrow(ctx, lean + 26, cy + 6, cx + 42, cy + 20, '#ce8837', 2.2, 8);
    if (p2 > 0.4) {
      drawSparkle(ctx, cx + 132, cy - 42, 6 * p2, '#906bc1', t * 6);
      drawSparkle(ctx, cx + 132, cy + 18, 6 * p2, '#edaa44', -t * 6);
    }
    drawTag(ctx, cx - 96, cy - 68, 'av 渴望', '#EDE9FE', '#5B21B6', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 34, '急切渴望/贪婪', '#8560b2', p3, -0.06);
    ctx.restore();
  },

  'contumacious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stern judge's gavel on left striking down with authority waves
    const gx = cx - 88, gy = cy - 10;
    const swing = Math.sin(p2 * Math.PI * 3) * 0.45;
    ctx.save(); ctx.translate(gx - 18, gy + 16); ctx.rotate(-0.5 + Math.abs(swing));
    rrect(ctx, 0, -4, 46, 8, 3, '#895533', '#451A03', 1.2);
    rrect(ctx, 36, -16, 16, 32, 4, '#714731', '#451A03', 1.5);
    ctx.restore();
    rrect(ctx, gx - 24, gy + 26, 56, 10, 3, '#ad6a33', '#714731', 1.2);
    // Authority command arrow flying right
    drawArrow(ctx, cx - 34, cy - 6, cx + 22, cy - 6, '#ce5463', 2.4, 8);
    // Defiant puffed-up figure (con-tum = swollen pride) on right blocking command with a red X shield
    const bounce = Math.sin(p2 * Math.PI * 3) * 3;
    drawPerson(ctx, cx + 92 + bounce, cy + 12, 1.05 * p1, '#31354c', {});
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + 48, cy - 6, 22 * p2, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke();
    rrect(ctx, cx + 62, cy - 58, 62, 24, 8, '#ffe4df', '#ce5463', 1.5);
    ctx.fillStyle = '#873448'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('绝不低头!', cx + 93, cy - 42);
    drawTag(ctx, cx - 88, cy - 68, '权威命令', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx - 4, cy + 34, '倔强拒不服从', '#ab3d52', p3, -0.06);
    ctx.restore();
  },

  'vignette'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Open vintage book page
    rrect(ctx, cx - 108, cy - 60, 216, 114, 10, '#FFFBEB', '#ce8837', 1.8);
    // Soft oval vignette frame in center revealing a miniature vivid harbor sunset
    ctx.save();
    ctx.beginPath(); ctx.ellipse(cx, cy - 6, 72 * p1, 42 * p1, 0, 0, Math.PI * 2); ctx.clip();
    const sky = ctx.createLinearGradient(cx, cy - 48, cx, cy + 36);
    sky.addColorStop(0, '#FDE68A'); sky.addColorStop(0.55, '#FCA5A5'); sky.addColorStop(1, '#93C5FD');
    ctx.fillStyle = sky; ctx.fillRect(cx - 80, cy - 52, 160, 96);
    // Tiny sailboat gliding inside the vignette
    const bx = lerp(cx - 32, cx + 24, p2);
    ctx.fillStyle = '#fffdf9';
    ctx.beginPath(); ctx.moveTo(bx, cy + 8); ctx.lineTo(bx, cy - 18); ctx.lineTo(bx + 18, cy + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1E3A8A'; ctx.fillRect(bx - 12, cy + 8, 30, 6);
    ctx.restore();
    // Soft border + curling grapevine tendrils (vigne = vine) in the corners
    ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 2;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx.beginPath(); ctx.moveTo(cx + sx * 92, cy - 4 + sy * 44);
      ctx.quadraticCurveTo(cx + sx * 68, cy - 4 + sy * 48, cx + sx * 62 * p2, cy - 4 + sy * 28 * p2); ctx.stroke();
      ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(cx + sx * 76, cy - 4 + sy * 40, 4 * p2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 108, cy - 76, 'vigne 藤蔓小画', '#DCFCE7', '#166534', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 34, '传神短文素描', '#4f8658', p3, -0.06);
    ctx.restore();
  },

  'pointer'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: gleaming brass barometer / dial gauge with crimson needle swinging cleanly
    const gx = cx - 72, gy = cy - 4;
    ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(gx, gy, 44 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI * 0.8 + i * (Math.PI * 1.4 / 6);
      ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * 32, gy + Math.sin(a) * 32);
      ctx.lineTo(gx + Math.cos(a) * 40, gy + Math.sin(a) * 40); ctx.stroke();
    }
    const na = lerp(Math.PI * 0.9, Math.PI * 1.95, p2);
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(na) * 34, gy + Math.sin(na) * 34); ctx.stroke();
    ctx.fillStyle = '#ad6a33'; ctx.beginPath(); ctx.arc(gx, gy, 5, 0, Math.PI * 2); ctx.fill();
    // Right: mentor's glowing wooden signpost offering practical advice/hints
    const sx = cx + 76;
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(sx, cy + 44); ctx.lineTo(sx, cy - 38); ctx.stroke();
    rrect(ctx, sx - 44, cy - 34, 88 * p2, 24, 5, '#e0ecf7', '#3e659d', 1.6);
    if (p2 > 0.4) {
      ctx.fillStyle = '#3b5684'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('实用忠告 →', sx, cy - 18);
    }
    drawLightbulb(ctx, sx + 38, cy - 52, 0.7 * p2, p2);
    drawTag(ctx, gx, cy - 68, '仪表指针', '#fff1c8', '#895533', 11);
    drawTag(ctx, sx, cy - 72, '指点门道', '#e0ecf7', '#3e659d', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 32, '仪表指针/忠告', '#3e659d', p3, -0.05);
    ctx.restore();
  },

  'paranoid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Nervous figure in center glancing left and right rapidly
    const glance = Math.sin(t * 10) * 6 * p2;
    drawPerson(ctx, cx, cy + 16, 0.95 * p1, '#4C1D95', {});
    // Shifting suspicious eyes looming from all sides in dark purple shadows
    const eyes = [[-102, -26], [102, -26], [-88, 22], [88, 22], [0, -56]];
    for (let i = 0; i < eyes.length; i++) {
      const [ex, ey] = eyes[i];
      const sc = clamp01(p2 * 1.4 - i * 0.12);
      if (sc <= 0) continue;
      ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(cx + ex, cy + ey, 18 * sc, 10 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Pupil staring straight at center person
      const ang = Math.atan2(-ey, -ex);
      ctx.fillStyle = '#ce5463';
      ctx.beginPath(); ctx.arc(cx + ex + Math.cos(ang) * 5, cy + ey + Math.sin(ang) * 3, 4.5 * sc, 0, Math.PI * 2); ctx.fill();
      // Dashed suspicion beam
      ctx.strokeStyle = 'rgba(124,58,237,0.3)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(cx + ex, cy + ey); ctx.lineTo(cx + glance, cy - 4); ctx.stroke(); ctx.setLineDash([]);
    }
    drawTag(ctx, cx - 102, cy - 72, 'para(偏)+noia(心智)', '#EDE9FE', '#5B21B6', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '草木皆兵多疑', '#8560b2', p3, -0.06);
    ctx.restore();
  },

  'impugn'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Marble credibility pillar labeled "诚信/证词" on right
    const px = cx + 76;
    rrect(ctx, px - 34, cy - 44, 68, 86, 5, '#F8FAFC', '#52566e', 2);
    rrect(ctx, px - 42, cy - 52, 84, 10, 3, '#ced5e2', '#52566e', 1.5);
    rrect(ctx, px - 42, cy + 40, 84, 10, 3, '#ced5e2', '#52566e', 1.5);
    ctx.fillStyle = '#31354c'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('可信度', px, cy + 4);
    // Flying red fist projectile (im-pugn = strike at) launching from left to strike the pillar
    const fx = lerp(cx - 118, px - 44, p2);
    drawArrow(ctx, cx - 134, cy - 4, fx - 14, cy - 4, '#ce5463', 3, 9);
    ctx.fillStyle = '#eb6b6f'; ctx.strokeStyle = '#873448'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(fx, cy - 4, 16 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('?!', fx, cy);
    // Cracks radiating across the pillar on impact
    if (p2 > 0.72) {
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(px - 34, cy - 4); ctx.lineTo(px - 12, cy - 16); ctx.lineTo(px + 8, cy - 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px - 34, cy - 4); ctx.lineTo(px - 8, cy + 14); ctx.lineTo(px + 16, cy + 20); ctx.stroke();
    }
    drawTag(ctx, cx - 92, cy - 68, 'im(向)+pugn(拳)', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 32, '出拳责难抨击', '#ab3d52', p3, -0.06);
    ctx.restore();
  },

  'spurn'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Proud figure on left kicking away an approaching gilded offer (spurnan = kick away)
    drawPerson(ctx, cx - 92, cy + 12, 1.0 * p1, '#31354c', {});
    // Kicking boot swinging forward
    const kick = Math.sin(clamp01(p2 * 1.6) * Math.PI);
    ctx.save(); ctx.translate(cx - 78, cy + 22); ctx.rotate(-kick * 0.85);
    rrect(ctx, 0, -6, 32, 12, 4, '#41455d', '#25283e', 1.4);
    ctx.restore();
    // Gilded offer envelope/box kicked flying away in a high parabolic arc to the far right
    const ox = lerp(cx - 26, cx + 118, p2);
    const oy = lerp(cy + 14, cy - 28, p2) - Math.sin(p2 * Math.PI) * 34;
    ctx.save(); ctx.translate(ox, oy); ctx.rotate(p2 * 3.2);
    rrect(ctx, -22, -14, 44, 28, 5, '#fff1c8', '#ce8837', 1.8);
    ctx.fillStyle = '#ad6a33'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('丰厚邀约', 0, 4);
    ctx.restore();
    // Dashed kick trajectory arc
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(cx - 32, cy + 16); ctx.quadraticCurveTo(cx + 42, cy - 58, ox, oy); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 92, cy - 68, 'spurnan 脚踢', '#f5f4f6', '#41455d', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 32, '轻蔑摒弃拒绝', '#ce5463', p3, -0.07);
    ctx.restore();
  },

  'daredevil'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Deep canyon cliffs on left & right with a thin steel tightrope stretched high above
    ctx.fillStyle = '#52566e';
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 56); ctx.lineTo(cx - 155, cy - 28); ctx.lineTo(cx - 102, cy - 28); ctx.lineTo(cx - 88, cy + 56); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 155, cy + 56); ctx.lineTo(cx + 155, cy - 28); ctx.lineTo(cx + 102, cy - 28); ctx.lineTo(cx + 88, cy + 56); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 102, cy - 26); ctx.lineTo(cx + 102, cy - 26); ctx.stroke();
    // Fearless tightrope walker striding across without harness, balancing a pole
    const wx = lerp(cx - 76, cx + 64, p2), tilt = Math.sin(t * 9) * 0.14;
    drawPerson(ctx, wx, cy - 42, 0.72 * p1, '#d46c42', {});
    ctx.save(); ctx.translate(wx, cy - 46); ctx.rotate(tilt);
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(36, 0); ctx.stroke();
    ctx.restore();
    // Cheeky little horned devil silhouette watching in disbelief down in the canyon
    ctx.fillStyle = '#ce5463';
    ctx.beginPath(); ctx.arc(cx, cy + 32, 12 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 9, cy + 23); ctx.lineTo(cx - 14, cy + 12); ctx.lineTo(cx - 3, cy + 20); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 9, cy + 23); ctx.lineTo(cx + 14, cy + 12); ctx.lineTo(cx + 3, cy + 20); ctx.fill();
    drawTag(ctx, cx - 106, cy - 72, 'dare + devil', '#FFEDD5', '#ad5639', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 6, '大胆鲁莽不顾后果', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'rouse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: drowsy sleeping state fading out (crescent moon + Zzz)
    ctx.globalAlpha = 1 - p2 * 0.75;
    ctx.fillStyle = '#98a1b9'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Z z z...', cx - 92, cy - 28);
    rrect(ctx, cx - 134, cy + 16, 84, 18, 8, '#e6e8f0', '#98a1b9', 1.5);
    ctx.globalAlpha = 1;
    // Ringing golden bell / dawn rays at top center rousing energy
    const shake = Math.sin(t * 36) * 0.22 * p2;
    ctx.save(); ctx.translate(cx, cy - 52); ctx.rotate(shake);
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 16 * p1, Math.PI, 0); ctx.lineTo(20 * p1, 14); ctx.lineTo(-20 * p1, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Rising wide-awake figure leaping up with rallying flames/sparkles on right
    const ry = lerp(cy + 26, cy + 4, p2);
    drawPerson(ctx, cx + 76, ry, 1.0 * p1, '#d46c42', {});
    if (p2 > 0.25) {
      for (let i = 0; i < 4; i++) {
        const a = -Math.PI * 0.8 + i * 0.52;
        drawSparkle(ctx, cx + 76 + Math.cos(a) * 44, ry - 12 + Math.sin(a) * 34, 6 * p2, '#e9874c', t * 6 + i);
      }
    }
    drawArrow(ctx, cx - 44, cy + 8, cx + 32, cy - 8, '#d46c42', 2.4, 8);
    drawTag(ctx, cx - 96, cy - 68, '沉睡蛰伏', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 88, cy - 68, '振奋激起', '#FFEDD5', '#ad5639', 11);
    if (p3 > 0) drawStamp(ctx, cx + 2, cy + 32, '唤醒激起斗志', '#d46c42', p3, -0.05);
    ctx.restore();
  },

  'homily'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stern lecturer behind a tall pulpit on left
    rrect(ctx, cx - 128, cy + 4, 42, 44, 4, '#714731', '#451A03', 1.6);
    drawPerson(ctx, cx - 107, cy - 12, 0.85 * p1, '#52566e', {});
    // Endless cascading parchment scroll of tedious moral lines unrolling to the right
    const sw = 136 * p2;
    if (sw > 6) {
      rrect(ctx, cx - 72, cy - 52, sw, 68, 5, '#fff1c8', '#ad6a33', 1.6);
      ctx.strokeStyle = '#895533'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath(); ctx.moveTo(cx - 62, cy - 40 + i * 10); ctx.lineTo(cx - 62 + Math.max(0, sw - 22), cy - 40 + i * 10); ctx.stroke();
      }
    }
    // Bored sleepy listener on right with floating Zzz bubbles
    drawPerson(ctx, cx + 108, cy + 16, 0.9 * p1, '#6d748b', {});
    if (p2 > 0.4) {
      ctx.fillStyle = '#6d748b'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Zzz', cx + 124, cy - 26 - ((t * 28) % 16));
    }
    drawTag(ctx, cx - 98, cy - 72, '老调重弹', '#fff1c8', '#895533', 11);
    drawTag(ctx, cx + 104, cy - 68, '昏昏欲睡', '#f5f4f6', '#52566e', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 32, '冗长乏味说教', '#895533', p3, -0.05);
    ctx.restore();
  },

  'hale'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Divider for dual etymology: Adj (vigorous/healthy) vs Verb (haul/drag)
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 66); ctx.lineTo(cx, cy + 50); ctx.stroke(); ctx.setLineDash([]);
    // Left: hale elder lifting a heavy crate easily with a vibrant green vitality aura
    drawPerson(ctx, cx - 84, cy + 16, 0.92 * p1, '#468c73', {});
    const liftY = lerp(cy + 12, cy - 44, p2);
    rrect(ctx, cx - 106, liftY, 44, 24, 4, '#ce8837', '#895533', 1.6);
    drawSparkle(ctx, cx - 50, liftY + 6, 6 * p2, '#65ae84', t * 6);
    // Right: taut rope hauling a reluctant figure toward a courthouse column
    rrect(ctx, cx + 106, cy - 38, 36, 82, 4, '#e6e8f0', '#52566e', 1.6);
    const hx = lerp(cx + 30, cx + 82, p2);
    drawPerson(ctx, hx, cy + 16, 0.85 * p1, '#ce5463', {});
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(hx + 12, cy + 6); ctx.lineTo(cx + 106, cy + 6); ctx.stroke();
    drawArrow(ctx, cx + 38, cy - 26, cx + 98, cy - 26, '#ad6a33', 2, 7);
    drawTag(ctx, cx - 84, cy - 68, '老当益壮', '#D1FAE5', '#065F46', 11);
    drawTag(ctx, cx + 84, cy - 68, '强行拖拉', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '健壮硬朗/拖拉', '#047857', p3, -0.05);
    ctx.restore();
  },

  'laudatory'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Honored book / trophy on velvet pedestal in center
    rrect(ctx, cx - 54, cy + 28, 108, 16, 5, '#906bc1', '#4C1D95', 1.6);
    rrect(ctx, cx - 28, cy - 26, 56, 54, 6, '#fff1c8', '#ce8837', 2);
    ctx.fillStyle = '#ad6a33'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('佳作', cx, cy + 5);
    // Golden laurel wreath arcs blooming around the pedestal
    ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 56 * p1, Math.PI * 0.65, Math.PI * (0.65 + 0.7 * p2)); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 56 * p1, Math.PI * 0.35, Math.PI * (0.35 - 0.7 * p2), true); ctx.stroke();
    // Five glowing golden stars lighting up across the top
    for (let i = 0; i < 5; i++) {
      const sp = clamp01(p2 * 5 - i);
      if (sp <= 0) continue;
      drawSparkle(ctx, cx - 68 + i * 34, cy - 54, 9 * sp, '#edaa44', i * 0.3);
    }
    // Floating praise tags from left and right
    drawTag(ctx, cx - 108, cy - 10, '盛赞!', '#fff1c8', '#ad6a33', 11);
    drawTag(ctx, cx + 108, cy - 10, '绝佳!', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 24, '充满赞扬褒奖', '#ce8837', p3, -0.05);
    ctx.restore();
  },

  'prosecution'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Blueprint execution roadmap with 3 sequential milestone gates (pro-secut = follow through)
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 6); ctx.lineTo(cx + 134, cy + 6); ctx.stroke();
    // Active blue execution beam advancing steadily through every gate
    const bx = lerp(cx - 134, cx + 128, p2);
    ctx.strokeStyle = '#517baa'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 6); ctx.lineTo(bx, cy + 6); ctx.stroke();
    const gates = [{ x: cx - 88, lbl: '立项' }, { x: cx, lbl: '推进' }, { x: cx + 88, lbl: '落地' }];
    for (let i = 0; i < gates.length; i++) {
      const done = bx >= gates[i].x - 4;
      rrect(ctx, gates[i].x - 28, cy - 34, 56, 26, 6, done ? '#e0ecf7' : '#F8FAFC', done ? '#517baa' : '#98a1b9', 1.8);
      ctx.fillStyle = done ? '#3e659d' : '#6d748b'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(gates[i].lbl, gates[i].x, cy - 17);
      ctx.fillStyle = done ? '#517baa' : '#ced5e2';
      ctx.beginPath(); ctx.arc(gates[i].x, cy + 6, 8 * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Leading arrow head
    drawArrow(ctx, Math.max(cx - 130, bx - 16), cy + 6, bx + 4, cy + 6, '#3e659d', 3, 9);
    drawTag(ctx, cx - 94, cy - 68, 'pro(前)+secut(跟)', '#e0ecf7', '#3e659d', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '一贯贯彻执行', '#3e659d', p3, -0.05);
    ctx.restore();
  },

  'expansive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Sweeping sunlit valley horizon revealed as two side curtains slide wide open
    rrect(ctx, cx - 142, cy - 56, 284, 98, 10, '#def2f5', '#468cae', 1.8);
    // Distant mountains & bright sun
    ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(cx, cy - 30, 14 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#79bfd5';
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 40); ctx.lineTo(cx - 64, cy - 12); ctx.lineTo(cx, cy + 16);
    ctx.lineTo(cx + 68, cy - 18); ctx.lineTo(cx + 140, cy + 40); ctx.closePath(); ctx.fill();
    // Sliding curtains pulling outward to edges
    const cw = Math.max(10, lerp(136, 16, p2));
    rrect(ctx, cx - 142, cy - 56, cw, 98, 6, '#1E3A8A', '#172554', 1.4);
    rrect(ctx, cx + 142 - cw, cy - 56, cw, 98, 6, '#1E3A8A', '#172554', 1.4);
    // Outward expansion arrows & warm open-armed talkative ripples
    drawArrow(ctx, cx - 22, cy - 68, cx - 118 * p2, cy - 68, '#468cae', 2.2, 7);
    drawArrow(ctx, cx + 22, cy - 68, cx + 118 * p2, cy - 68, '#468cae', 2.2, 7);
    drawPerson(ctx, cx, cy + 16, 0.85 * p1, '#377997', {});
    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = `rgba(2,132,199,${0.6 - i * 0.16})`; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy + 2, 18 + i * 16 * p2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    }
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '视野广阔/健谈', '#377997', p3, -0.05);
    ctx.restore();
  },

  'barbarous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: neat classical Greek temple columns (civilization)
    rrect(ctx, cx - 144, cy - 42, 72, 10, 2, '#e6e8f0', '#52566e', 1.5);
    rrect(ctx, cx - 144, cy + 34, 72, 10, 2, '#e6e8f0', '#52566e', 1.5);
    for (const x of [-134, -108, -84]) rrect(ctx, x, cy - 32, 12, 66, 2, '#F8FAFC', '#6d748b', 1.4);
    // Boundary wall
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 48, cy - 62); ctx.lineTo(cx - 48, cy + 50); ctx.stroke(); ctx.setLineDash([]);
    // Right: rough spiked wooden club swinging + jagged "BAR-BAR!" bursts
    const swing = Math.sin(p2 * Math.PI * 3) * 0.45;
    ctx.save(); ctx.translate(cx + 38, cy + 24); ctx.rotate(-0.6 + swing);
    ctx.fillStyle = '#714731'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-14, -56); ctx.lineTo(14, -56); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Spikes on club
    ctx.fillStyle = '#ce5463';
    for (const sy of [-46, -32]) { ctx.beginPath(); ctx.arc(-14, sy, 4, 0, Math.PI * 2); ctx.arc(14, sy, 4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    // Jagged chaotic "BAR-BAR!" speech burst
    const sc = 0.6 + 0.4 * p2;
    rrect(ctx, cx + 62, cy - 46, 78 * sc, 30, 4, '#ffe4df', '#ab3d52', 1.8);
    ctx.fillStyle = '#873448'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('BAR-BAR!', cx + 101, cy - 27);
    drawTag(ctx, cx - 108, cy - 68, '城邦文明', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 88, cy - 68, '蛮荒凶残', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx + 18, cy + 32, '野蛮未开化', '#ab3d52', p3, -0.07);
    ctx.restore();
  },

  'substantiate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Floating claim block at top: starts dashed/hollow, solidifies into marble once pillars support it
    const solid = clamp01((p2 - 0.5) * 2);
    ctx.save();
    if (solid < 0.8) ctx.setLineDash([5, 4]);
    rrect(ctx, cx - 88, cy - 58, 176, 38, 8, solid > 0.3 ? '#e0ecf7' : '#F8FAFC', solid > 0.3 ? '#3e659d' : '#98a1b9', 2);
    ctx.setLineDash([]); ctx.restore();
    ctx.fillStyle = solid > 0.3 ? '#1E3A8A' : '#6d748b'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(solid > 0.5 ? '已证实论断 ✓' : '待证实猜想 ?', cx, cy - 35);
    // Three solid stone evidence pillars sliding up from below (sub-stant = stand underneath)
    const labels = ['数据', '物证', '记录'];
    for (let i = 0; i < 3; i++) {
      const f = clamp01(p2 * 1.4 - i * 0.18);
      const px = cx - 64 + i * 64, py = lerp(cy + 62, cy - 18, f);
      rrect(ctx, px - 22, py, 44, 62, 5, '#387e77', '#115E59', 1.6);
      ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(labels[i], px, py + 34);
    }
    if (solid > 0.4) drawSparkle(ctx, cx + 98, cy - 52, 8 * solid, '#517baa', t * 5);
    drawTag(ctx, cx - 102, cy - 76, 'sub(下)+stant(立)', '#CCFBF1', '#387e77', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '实体证据证实', '#3e659d', p3, -0.05);
    ctx.restore();
  },

  'amicable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Low garden fence in center that softens as two neighbors step closer and shake hands
    rrect(ctx, cx - 4, cy + 4, 8, 42, 2, '#ce8837', '#895533', 1.2);
    const dist = lerp(96, 36, p2);
    drawPerson(ctx, cx - dist, cy + 12, 0.95 * p1, '#468cae', {});
    drawPerson(ctx, cx + dist, cy + 12, 0.95 * p1, '#468c73', {});
    // Clasped handshake glow in center when close
    if (p2 > 0.45) {
      const g = (p2 - 0.45) / 0.55;
      ctx.fillStyle = `rgba(251,191,36,${0.45 * g})`;
      ctx.beginPath(); ctx.arc(cx, cy + 2, 22 * g, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 18, cy + 2); ctx.lineTo(cx + 18, cy + 2); ctx.stroke();
      // Rising olive branch / warm smile badge
      rrect(ctx, cx - 44, cy - 56, 88, 28, 14, '#DCFCE7', '#5a9e68', 1.6);
      ctx.fillStyle = '#4f8658'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('和平协议 ♥', cx, cy - 38);
      drawSparkle(ctx, cx - 58, cy - 44, 6 * g, '#65ae84', t * 5);
      drawSparkle(ctx, cx + 58, cy - 44, 6 * g, '#65ae84', -t * 5);
    }
    drawTag(ctx, cx - 104, cy - 68, 'amic 朋友', '#e0ecf7', '#3e659d', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '友善平和相处', '#468c73', p3, -0.05);
    ctx.restore();
  },

  'submerge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Wooden footbridge & small yellow submarine sinking beneath rising water
    const subY = lerp(cy - 34, cy + 22, p2);
    // Submarine body
    rrect(ctx, cx - 34, subY - 12, 68, 24, 12, '#edaa44', '#ad6a33', 1.8);
    rrect(ctx, cx - 10, subY - 24, 20, 14, 3, '#edaa44', '#ad6a33', 1.5);
    ctx.fillStyle = '#def2f5';
    for (const wx of [-14, 0, 14]) { ctx.beginPath(); ctx.arc(cx + wx, subY, 4.5, 0, Math.PI * 2); ctx.fill(); }
    // Rising translucent blue water layer covering the lower half
    const waterY = lerp(cy + 26, cy - 18, p2);
    ctx.fillStyle = 'rgba(14,165,233,0.42)';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 54); ctx.lineTo(cx - 148, waterY);
    for (let x = -148; x <= 148; x += 24) {
      ctx.quadraticCurveTo(cx + x + 12, waterY - 6 + Math.sin(t * 8 + x) * 3, cx + x + 24, waterY);
    }
    ctx.lineTo(cx + 148, cy + 54); ctx.closePath(); ctx.fill();
    // Rising air bubbles
    for (let i = 0; i < 5; i++) {
      const by = subY - 14 - ((t * 48 + i * 15) % 42);
      if (by > waterY) {
        ctx.strokeStyle = '#fffdf9'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(cx - 20 + i * 11, by, 3.5, 0, Math.PI * 2); ctx.stroke();
      }
    }
    drawArrow(ctx, cx + 96, cy - 44, cx + 96, cy + 24 * p2, '#468cae', 2.4, 8);
    drawTag(ctx, cx - 96, cy - 68, 'sub(下)+merg(沉)', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 42, '沉入水下淹没', '#377997', p3, -0.05);
    ctx.restore();
  },

  'censor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Document sheet in center with text lines
    rrect(ctx, cx - 78, cy - 58, 156, 108, 7, '#fffdf9', '#52566e', 2);
    const rows = [
      { y: -36, redact: false }, { y: -16, redact: true },
      { y: 4, redact: false }, { y: 24, redact: true }
    ];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 58, cy + r.y); ctx.lineTo(cx + 58, cy + r.y); ctx.stroke();
      // Bold black redaction bar sweeping across sensitive lines
      if (r.redact) {
        const bw = 120 * clamp01(p2 * 1.8 - (i === 1 ? 0 : 0.45));
        if (bw > 2) rrect(ctx, cx - 60, cy + r.y - 7, bw, 14, 2, '#25283e', null, 0);
      }
    }
    // Scanning red-handled marker pen moving across the redacted rows
    const penRow = p2 < 0.5 ? -16 : 24;
    const penX = lerp(cx - 60, cx + 60, (p2 * 2) % 1);
    if (p2 > 0.05 && p2 < 0.98) {
      ctx.save(); ctx.translate(penX, cy + penRow); ctx.rotate(-0.6);
      rrect(ctx, 0, -5, 42, 10, 3, '#ce5463', '#7F1D1D', 1.4);
      ctx.restore();
    }
    drawTag(ctx, cx - 108, cy - 72, '审查核验', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 108, cy - 72, '涂黑删减', '#25283e', '#F8FAFC', 11);
    if (p3 > 0) drawStamp(ctx, cx + 44, cy + 30, '审查删改禁播', '#ce5463', p3, -0.08);
    ctx.restore();
  },

  'hearten'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Weary figure on left transitioning from grey slump to rosy energized stance on right
    drawPerson(ctx, cx - 86, cy + 18, 0.9 * p1, '#98a1b9', {});
    // Warm glowing golden-red heart descending/beaming courage into the traveler
    const hx = lerp(cx - 86, cx + 76, p2), hy = cy - 38;
    const g = ctx.createRadialGradient(hx, hy, 4, hx, hy, 44 * p2);
    g.addColorStop(0, 'rgba(244,63,94,0.38)'); g.addColorStop(1, 'rgba(244,63,94,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, 44 * p2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F43F5E'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('♥', hx, hy + 8);
    // Energized uplifted figure on right
    const lift = 10 * p2;
    drawPerson(ctx, cx + 76, cy + 16 - lift, 1.0 * p1, '#c24f72', {});
    if (p2 > 0.35) {
      drawSparkle(ctx, cx + 42, cy - 26, 7 * p2, '#edaa44', t * 6);
      drawSparkle(ctx, cx + 112, cy - 22, 7 * p2, '#F43F5E', -t * 6);
    }
    drawArrow(ctx, cx - 52, cy + 6, cx + 38, cy + 6, '#F43F5E', 2.4, 8);
    drawTag(ctx, cx - 88, cy - 68, '疲惫低落', '#f5f4f6', '#6d748b', 11);
    drawTag(ctx, cx + 88, cy - 68, '重燃心气', '#FFE4E6', '#BE123C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '注入勇气鼓舞', '#c24f72', p3, -0.05);
    ctx.restore();
  },

  'fail-safe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Vertical elevator guide rails
    rrect(ctx, cx - 58, cy - 68, 8, 122, 2, '#98a1b9', '#52566e', 1.2);
    rrect(ctx, cx + 50, cy - 68, 8, 122, 2, '#98a1b9', '#52566e', 1.2);
    // Top cable snaps at p2 > 0.35
    const snapped = p2 > 0.35;
    ctx.strokeStyle = snapped ? '#ce5463' : '#41455d'; ctx.lineWidth = 3;
    if (!snapped) {
      ctx.beginPath(); ctx.moveTo(cx, cy - 72); ctx.lineTo(cx, cy - 26); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(cx, cy - 72); ctx.lineTo(cx - 6, cy - 52); ctx.stroke();
      drawSparkle(ctx, cx, cy - 48, 8, '#eb6b6f', t * 10);
    }
    // Elevator cab drops slightly on snap, then immediately locks steady!
    const drop = snapped ? 14 * Math.min(1, (p2 - 0.35) * 4) : 0;
    const cabY = cy - 26 + drop;
    rrect(ctx, cx - 36, cabY, 72, 54, 6, snapped ? '#DCFCE7' : '#EFF6FF', snapped ? '#5a9e68' : '#517baa', 2);
    // Side fail-safe spring brake clamps engaging onto rails on snap
    const clamp = snapped ? 14 : 0;
    rrect(ctx, cx - 36 - clamp, cabY + 18, 14, 16, 3, '#5a9e68', '#14532D', 1.4);
    rrect(ctx, cx + 22 + clamp, cabY + 18, 14, 16, 3, '#5a9e68', '#14532D', 1.4);
    ctx.fillStyle = snapped ? '#4f8658' : '#3b5684'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(snapped ? '自动锁死 ✓' : '正常运行', cx, cabY + 31);
    drawTag(ctx, cx - 108, cy - 54, '缆绳故障', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 108, cy - 54, '兜底制动', '#DCFCE7', '#4f8658', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '故障自锁万无一失', '#4f8658', p3, -0.05);
    ctx.restore();
  },

  'hierarchical'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // 3-tier pyramid org hierarchy assembling strictly top-to-bottom
    const tiers = [
      { y: cy - 54, xs: [0], bg: '#fff1c8', bd: '#ce8837', lbl: '顶层' },
      { y: cy - 10, xs: [-58, 58], bg: '#e0ecf7', bd: '#517baa', lbl: '中层' },
      { y: cy + 34, xs: [-106, -36, 36, 106], bg: '#f5f4f6', bd: '#6d748b', lbl: '基层' }
    ];
    // Connecting lines first
    if (p2 > 0.15) {
      ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.8;
      for (const mx of tiers[1].xs) {
        ctx.beginPath(); ctx.moveTo(cx, tiers[0].y + 12); ctx.lineTo(cx + mx, tiers[1].y - 12); ctx.stroke();
      }
      if (p2 > 0.45) {
        for (let i = 0; i < 4; i++) {
          const px = i < 2 ? -58 : 58;
          ctx.beginPath(); ctx.moveTo(cx + px, tiers[1].y + 12); ctx.lineTo(cx + tiers[2].xs[i], tiers[2].y - 12); ctx.stroke();
        }
      }
    }
    for (let r = 0; r < tiers.length; r++) {
      const f = clamp01(p1 * 1.5 - r * 0.1 + p2 * 1.2 - r * 0.35);
      if (f <= 0) continue;
      for (const ox of tiers[r].xs) {
        rrect(ctx, cx + ox - 24 * f, tiers[r].y - 12, 48 * f, 24, 5, tiers[r].bg, tiers[r].bd, 1.7);
        ctx.fillStyle = tiers[r].bd; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(tiers[r].lbl, cx + ox, tiers[r].y + 4);
      }
    }
    drawTag(ctx, cx - 108, cy - 66, '层层管辖', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx + 68, cy - 52, '金字塔等级制', '#3e659d', p3, -0.06);
    ctx.restore();
  },

  'simpleton'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Goofy figure on left with a mostly empty head-bubble containing one tiny lone spinning gear
    drawPerson(ctx, cx - 76, cy + 16, 0.95 * p1, '#9983d4', {});
    ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx - 76, cy - 44, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawGear(ctx, cx - 76, cy - 44, 10 * p1, 6, t * 2, '#E0E7FF', '#9983d4');
    // Foolish trade: handing over a gleaming gold coin in exchange for a worthless painted rock
    const gx = lerp(cx - 42, cx + 76, p2);
    const rx = lerp(cx + 76, cx - 42, p2);
    // Gold coin going away to sly trickster on right
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(gx, cy - 12, 11 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#895533'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$', gx, cy - 8);
    // Worthless grey rock coming back
    ctx.fillStyle = '#98a1b9'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(rx, cy + 20, 14 * p1, 9 * p1, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx + 96, cy + 16, 0.9 * p1, '#52566e', {});
    drawTag(ctx, cx - 112, cy - 72, '头脑简单', '#E0E7FF', '#6a53a5', 11);
    drawTag(ctx, cx + 96, cy - 68, '轻松被骗', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx + 12, cy - 44, '缺乏常识笨蛋', '#6a53a5', p3, -0.06);
    ctx.restore();
  },

  'scrupulous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: etymology—a tiny sharp pebble (scrupulus) spotted under a magnifying glass
    const sx = cx - 84, sy = cy + 8;
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(sx, sy + 16, 38 * p1, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Tiny sharp pebble inside the sandal
    ctx.fillStyle = '#ce5463';
    ctx.beginPath(); ctx.moveTo(sx - 4, sy + 18); ctx.lineTo(sx + 2, sy + 9); ctx.lineTo(sx + 7, sy + 18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#517baa'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx + 2, sy + 14, 16 * p1, 0, Math.PI * 2); ctx.stroke();
    // Right: precision ethical balance scale settling to dead-level horizontal perfection
    const bx = cx + 68, by = cy - 6;
    ctx.strokeStyle = '#387e77'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(bx, by + 44); ctx.lineTo(bx, by - 26); ctx.stroke();
    const tilt = lerp(0.32, 0, p2);
    ctx.save(); ctx.translate(bx, by - 22); ctx.rotate(tilt);
    ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(48, 0); ctx.stroke();
    for (const d of [-44, 44]) {
      ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d, 22); ctx.stroke();
      ctx.fillStyle = '#CCFBF1'; ctx.beginPath(); ctx.arc(d, 22, 12, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    if (p2 > 0.8) drawSparkle(ctx, bx, by - 36, 7, '#65ae84', t * 5);
    drawTag(ctx, sx, cy - 68, '鞋中砾石不安', '#ffe4df', '#873448', 11);
    drawTag(ctx, bx, cy - 68, '分毫不差正直', '#CCFBF1', '#387e77', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '一丝不苟正直', '#387e77', p3, -0.05);
    ctx.restore();
  },

  'deleterious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: green toxic apothecary vial emitting creeping purple-green fumes
    const vx = cx - 96, vy = cy + 16;
    rrect(ctx, vx - 18, vy - 26, 36, 46, 8, '#84CC16', '#3F6212', 2);
    rrect(ctx, vx - 9, vy - 38, 18, 14, 3, '#4D7C0F', '#3F6212', 1.5);
    ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('☠', vx, vy + 2);
    // Creeping toxic fume clouds drifting right toward a healthy leaf
    for (let i = 0; i < 5; i++) {
      const f = clamp01(p2 * 1.3 - i * 0.1);
      const fx = lerp(vx + 16, cx + 48, f), fy = cy - 26 + Math.sin(t * 6 + i * 1.5) * 14;
      ctx.fillStyle = `rgba(147,51,234,${0.28 * f})`;
      ctx.beginPath(); ctx.arc(fx, fy, 12 + (i % 2) * 6, 0, Math.PI * 2); ctx.fill();
    }
    // Right: healthy green leaf gradually withering and turning sickly purple-grey
    const lx = cx + 82, ly = cy + 4;
    ctx.fillStyle = p2 > 0.55 ? '#98a1b9' : '#22C55E';
    ctx.strokeStyle = p2 > 0.55 ? '#6B21A8' : '#4f8658'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(lx, ly, 34 * p1, 20 * p1, -0.35 + 0.3 * p2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Eroding "DELETE" bite marks on leaf
    if (p2 > 0.45) {
      drawCross(ctx, lx, ly, 16 * (p2 - 0.45) * 1.8, '#9a71b8', 2.4);
    }
    drawTag(ctx, vx, cy - 68, 'dele 损毁删除', '#F3E8FF', '#6B21A8', 11);
    drawTag(ctx, lx, cy - 68, '健康受损', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '有害侵蚀健康', '#855fa0', p3, -0.06);
    ctx.restore();
  },

  'irreducible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Unbreakable diamond-hard prime fraction 7 / 11 glowing in the center
    const coreR = 34 * p1;
    ctx.fillStyle = '#e0ecf7'; ctx.strokeStyle = '#3e659d'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx, cy - coreR - 8); ctx.lineTo(cx + coreR + 6, cy - 6);
    ctx.lineTo(cx, cy + coreR - 4); ctx.lineTo(cx - coreR - 6, cy - 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E3A8A'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('7', cx, cy - 12);
    ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 14, cy - 6); ctx.lineTo(cx + 14, cy - 6); ctx.stroke();
    ctx.fillText('11', cx, cy + 12);
    // Hydraulic press jaws trying to compress it from left & right, bouncing back off the hard core!
    const press = Math.sin(p2 * Math.PI * 2);
    const jOff = lerp(112, 46, Math.max(0, press));
    rrect(ctx, cx - jOff - 28, cy - 30, 28, 48, 4, '#6d748b', '#41455d', 1.8);
    rrect(ctx, cx + jOff, cy - 30, 28, 48, 4, '#6d748b', '#41455d', 1.8);
    // Sparks when jaws bounce off
    if (press > 0.75) {
      drawSparkle(ctx, cx - 44, cy - 18, 7, '#edaa44', t * 10);
      drawSparkle(ctx, cx + 44, cy + 6, 7, '#edaa44', -t * 10);
    }
    drawTag(ctx, cx - 98, cy - 68, 'ir(不)+reduce(约简)', '#e0ecf7', '#3e659d', 11);
    drawTag(ctx, cx + 98, cy - 68, '最简原子核', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '不可约分拆解', '#3e659d', p3, -0.05);
    ctx.restore();
  }
});
