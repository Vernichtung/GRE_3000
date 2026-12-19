// --- Bespoke Scenes 201-250 ---
Object.assign(SCENES, {
  'pedant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 125, cy - 68, 175, 122, 8, '#fffdf9', '#ced5e2', 2);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 108, cy - 46 + i * 17); ctx.lineTo(cx + 32 - (i % 2) * 26, cy - 46 + i * 17); ctx.stroke();
    }
    ctx.fillStyle = '#ce5463'; ctx.font = '800 22px Georgia, serif'; ctx.fillText(',', cx - 18, cy + 10);
    const lx = lerp(cx + 75, cx - 15, p2), ly = lerp(cy - 30, cy + 2, p2);
    const rad = lerp(22, 34, p2);
    ctx.save(); ctx.globalAlpha = p1;
    ctx.beginPath(); ctx.arc(lx, ly, rad, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(99,102,241,0.14)'; ctx.fill();
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lx + rad * 0.7, ly + rad * 0.7); ctx.lineTo(lx + rad + 26, ly + rad + 26);
    ctx.strokeStyle = '#312e81'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
    if (p2 > 0.5) {
      ctx.fillStyle = '#ce5463'; ctx.font = `800 ${Math.round(lerp(22, 40, (p2 - 0.5) * 2))}px Georgia, serif`;
      ctx.fillText(',', lx - 6, ly + 10);
      drawTag(ctx, cx + 88, cy - 52, '少个逗号!', '#ffe4df', '#ab3d52', 12);
    }
    ctx.restore();
    drawStamp(ctx, cx + 78, cy + 36, '死抠教条', '#9983d4', p3, -0.12);
  },

  'sumptuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const chY = lerp(cy - 92, cy - 64, p1);
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 94); ctx.lineTo(cx, chY); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, chY + 12, 36, Math.PI, 0); ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.fillStyle = '#f3c65d'; ctx.beginPath(); ctx.arc(cx + i * 16, chY + 10, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    rrect(ctx, cx - 135, cy + 12, 270, 48, 8, '#873448', '#edaa44', 3);
    ctx.fillStyle = '#edaa44'; ctx.fillRect(cx - 135, cy + 12, 270, 7);
    const lift = lerp(0, 26, p2);
    ctx.fillStyle = '#fcd34d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy + 12, 54, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy + 10 - lift, 38, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#fde68a'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 30 - lift, 5, 0, Math.PI * 2); ctx.fillStyle = '#ce8837'; ctx.fill();
    for (let i = 0; i < 4; i++) {
      const a = i * 1.6 + t * 4;
      drawSparkle(ctx, cx + Math.cos(a) * (58 + i * 12), cy - 22 + Math.sin(a) * 24, 9 * p2, '#edaa44', t * 3);
    }
    drawStamp(ctx, cx, cy + 44, '豪华奢侈', '#ce8837', p3, -0.08);
  },

  'vernacular'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.save(); ctx.globalAlpha = lerp(0.95, 0.32, p2);
    rrect(ctx, cx - 150, cy - 68, 92, 118, 6, '#e6e8f0', '#6d748b', 2);
    ctx.fillStyle = '#52566e'; ctx.font = '700 12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('CLASSICAL', cx - 104, cy - 34); ctx.fillText('LATIN', cx - 104, cy - 16);
    ctx.restore();
    drawArrow(ctx, cx - 50, cy - 8, cx - 12, cy - 8, '#d46c42', 3, 9);
    ctx.save(); ctx.globalAlpha = p1;
    for (let i = 0; i < 5; i++) {
      rrect(ctx, cx + 2 + i * 28, cy - 72, 28, 22, 4, i % 2 === 0 ? '#d46c42' : '#fed7aa', '#9a3412', 1.5);
    }
    drawPerson(ctx, cx + 38, cy + 28, 0.85, '#31354c', { rightArm: -0.6 * p2 });
    drawPerson(ctx, cx + 108, cy + 28, 0.85, '#31354c', { leftArm: 0.6 * p2 });
    if (p2 > 0.25) {
      drawTag(ctx, cx + 48, cy - 28 - 6 * Math.sin(p2 * Math.PI), '吃了吗?', '#fff7ed', '#ad5639', 12);
      drawTag(ctx, cx + 114, cy - 8 + 4 * Math.sin(p2 * Math.PI), '地道乡音!', '#ffedd5', '#9a3412', 12);
    }
    ctx.restore();
    drawStamp(ctx, cx - 42, cy + 38, '地道方言', '#d46c42', p3, -0.10);
  },

  'civility'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const bow = Math.sin(p2 * Math.PI) * 0.24;
    ctx.save(); ctx.translate(cx - 72, cy + 22); ctx.rotate(bow);
    drawPerson(ctx, 0, 0, 1, '#377997', { rightArm: -0.4 - bow });
    const hatLift = Math.sin(p2 * Math.PI) * 18;
    rrect(ctx, -16, -54 - hatLift, 32, 10, 3, '#31354c', '#25283e', 1.5);
    ctx.fillRect(-11, -66 - hatLift, 22, 12);
    ctx.restore();
    ctx.save(); ctx.translate(cx + 72, cy + 22); ctx.rotate(-bow);
    drawPerson(ctx, 0, 0, 1, '#387e77', { leftArm: 0.4 + bow });
    rrect(ctx, -16, -54 - hatLift, 32, 10, 3, '#31354c', '#25283e', 1.5);
    ctx.fillRect(-11, -66 - hatLift, 22, 12);
    ctx.restore();
    ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(cx, cy - 26, 48, Math.PI * 1.12, Math.PI * (1.12 + 0.76 * p2)); ctx.stroke();
    ctx.setLineDash([]);
    if (p2 > 0.35) drawSparkle(ctx, cx, cy - 72, 11 * p1, '#79bfd5', t * 2.5);
    drawTag(ctx, cx, cy - 42, '请 · 谢谢', '#def2f5', '#377997', 12);
    drawStamp(ctx, cx, cy + 44, '文明有礼', '#56a2bf', p3, -0.08);
  },

  'purvey'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 154, cy - 58, 72, 92, 6, '#ecfdf5', '#468c73', 2.5);
    ctx.fillStyle = '#468c73'; ctx.beginPath(); ctx.moveTo(cx - 160, cy - 58); ctx.lineTo(cx - 118, cy - 84); ctx.lineTo(cx - 76, cy - 58); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 80, cy + 16, 172, 16, 8, '#ced5e2', '#52566e', 2);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = '#6d748b'; ctx.beginPath(); ctx.arc(cx - 66 + i * 36, cy + 24, 4, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 4; i++) {
      const prog = clamp01(p2 * 1.4 - i * 0.22);
      const bx = lerp(cx - 88, cx + 92 - i * 8, prog);
      rrect(ctx, bx, cy - 12, 26, 26, 4, '#ce8837', '#895533', 2);
      ctx.strokeStyle = '#fff1c8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx + 5, cy + 1); ctx.lineTo(bx + 21, cy + 1); ctx.stroke();
    }
    rrect(ctx, cx + 96, cy - 42, 58, 76, 6, '#d1fae5', '#65ae84', 2.5);
    drawTag(ctx, cx + 125, cy - 56, '持续供给', '#65ae84', '#fff', 11);
    drawStamp(ctx, cx, cy + 48, '大量供给', '#65ae84', p3, -0.10);
  },

  'rabid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const shake = p2 * Math.sin(t * 55) * 5;
    for (let i = 0; i < 7; i++) {
      const ang = -Math.PI + (i / 6) * Math.PI;
      const len = lerp(26, 78, p2) + Math.sin(t * 25 + i) * 8;
      ctx.strokeStyle = i % 2 === 0 ? '#ce5463' : '#e9874c'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(cx + shake, cy - 8);
      ctx.lineTo(cx + shake + Math.cos(ang) * len * 0.55, cy - 8 + Math.sin(ang) * len * 0.55 - 8);
      ctx.lineTo(cx + shake + Math.cos(ang) * len, cy - 8 + Math.sin(ang) * len); ctx.stroke();
    }
    drawPerson(ctx, cx + shake, cy + 16, 1.05, '#7f1d1d', { headFill: '#fca5a5', leftArm: -1.1, rightArm: -1.1 });
    rrect(ctx, cx - 135, cy - 58, 22, 92, 11, '#ffe4df', '#873448', 2);
    const fillH = lerp(18, 84, p2);
    rrect(ctx, cx - 131, cy + 30 - fillH, 14, fillH, 7, '#ce5463', null, 0);
    if (p2 > 0.4) drawTag(ctx, cx + 88, cy - 54, '狂热失控!', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 68, cy + 40, '极端狂热', '#ce5463', p3, -0.14);
  },

  'ragged'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.save(); ctx.globalAlpha = p1;
    ctx.beginPath();
    ctx.moveTo(cx - 120, cy - 66); ctx.lineTo(cx + 120, cy - 66); ctx.lineTo(cx + 120, cy + 16);
    for (let i = 10; i >= 0; i--) {
      const x = cx - 120 + i * 24;
      const jag = (i % 2 === 0 ? 1 : -1) * lerp(0, 26, p2);
      ctx.lineTo(x, cy + 16 + jag);
    }
    ctx.closePath(); ctx.fillStyle = '#d6d3d1'; ctx.fill();
    ctx.strokeStyle = '#5c5355'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = '#736c70'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 6; i++) {
      const tx = cx - 96 + i * 38;
      ctx.beginPath(); ctx.moveTo(tx, cy + 28 * p2); ctx.lineTo(tx + (i % 2 ? 7 : -6), cy + 28 * p2 + 22 * p2); ctx.stroke();
    }
    if (p2 > 0.3) {
      rrect(ctx, cx - 55, cy - 42, 34, 24, 3, '#ada39c', '#44403c', 1.5);
    }
    ctx.restore();
    drawStamp(ctx, cx + 56, cy + 44, '褴褛粗糙', '#736c70', p3, -0.11);
  },

  'surrender'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 148, cy + 24, 296, 20, 4, '#ced5e2', '#6d748b', 2);
    drawPerson(ctx, cx - 42, cy - 6, 1.0, '#41455d', { leftArm: lerp(0.5, -1.2, p2), rightArm: lerp(0.5, -1.2, p2) });
    const poleTop = lerp(cy + 8, cy - 78, p2);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 18, cy + 24); ctx.lineTo(cx + 18, poleTop); ctx.stroke();
    if (p2 > 0.15) {
      const wave = Math.sin(t * 10) * 6;
      ctx.beginPath(); ctx.moveTo(cx + 18, poleTop + 2);
      ctx.quadraticCurveTo(cx + 52, poleTop - 6 + wave, cx + 88, poleTop + 4 - wave);
      ctx.lineTo(cx + 88, poleTop + 36 - wave);
      ctx.quadraticCurveTo(cx + 52, poleTop + 26 + wave, cx + 18, poleTop + 34);
      ctx.closePath(); ctx.fillStyle = '#fffdf9'; ctx.fill(); ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.save(); ctx.translate(cx - 98, lerp(cy - 10, cy + 20, p2)); ctx.rotate(lerp(-0.4, 1.45, p2));
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 14); ctx.stroke();
    ctx.restore();
    drawStamp(ctx, cx + 76, cy + 44, '交出投降', '#6d748b', p3, -0.10);
  },

  'mute'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = '#41455d'; ctx.strokeStyle = '#25283e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 125, cy - 16); ctx.lineTo(cx - 98, cy - 16); ctx.lineTo(cx - 68, cy - 42);
    ctx.lineTo(cx - 68, cy + 32); ctx.lineTo(cx - 98, cy + 6); ctx.lineTo(cx - 125, cy + 6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    const amp = lerp(34, 3, p2);
    ctx.strokeStyle = p2 > 0.6 ? '#98a1b9' : '#eb6b6f'; ctx.lineWidth = lerp(4, 2, p2);
    ctx.beginPath();
    for (let x = 0; x <= 180; x += 6) {
      const y = cy - 5 + Math.sin(x * 0.12 - t * 14) * amp * Math.sin((x / 180) * Math.PI);
      if (x === 0) ctx.moveTo(cx - 52 + x, y); else ctx.lineTo(cx - 52 + x, y);
    }
    ctx.stroke();
    if (p2 > 0.25) {
      const s = clamp01((p2 - 0.25) / 0.5);
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 128, cy - 42); ctx.lineTo(lerp(cx - 128, cx - 58, s), lerp(cy - 42, cy + 32, s)); ctx.stroke();
    }
    drawTag(ctx, cx + 68, cy - 52, p2 > 0.5 ? '柔和消音' : '喧嚣刺耳', p2 > 0.5 ? '#e6e8f0' : '#ffe4df', '#41455d', 12);
    drawStamp(ctx, cx + 52, cy + 40, '缄默弱音', '#52566e', p3, -0.10);
  },

  'plentitude'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.save(); ctx.translate(cx - 72, cy - 32); ctx.rotate(lerp(-0.1, 0.45, p1));
    ctx.fillStyle = '#468cae'; ctx.strokeStyle = '#377997'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-48, -24); ctx.quadraticCurveTo(-18, -32, 26, -12); ctx.lineTo(18, 24);
    ctx.quadraticCurveTo(-24, 18, -48, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 18; i++) {
      const prog = clamp01(p2 * 1.4 - (i % 6) * 0.12);
      const gx = lerp(cx - 42, cx + 12 + (i - 9) * 11, prog);
      const gy = lerp(cy - 24, cy + 38 - Math.abs(i - 9) * 2.2 - (i % 3) * 8, prog * prog);
      ctx.fillStyle = i % 3 === 0 ? '#edaa44' : (i % 3 === 1 ? '#79bfd5' : '#65ae84');
      ctx.beginPath(); ctx.arc(gx, gy, 6.5 * p1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.ellipse(cx + 22, cy + 44, lerp(18, 108, p2), lerp(6, 22, p2), 0, Math.PI, 0);
    ctx.fillStyle = 'rgba(2,132,199,0.22)'; ctx.fill();
    drawStamp(ctx, cx + 56, cy - 48, '充盈大量', '#468cae', p3, -0.10);
  },

  'solvent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 142, cy - 52, 92, 96, 8, '#f0fdfa', '#0d9488', 2.5);
    ctx.fillStyle = 'rgba(20,184,166,0.35)'; ctx.fillRect(cx - 139, cy - 14, 86, 56);
    const sz = lerp(30, 6, p2);
    rrect(ctx, cx - 96 - sz / 2, cy + 16 - sz / 2, sz, sz, 4, '#52566e', '#31354c', 1.5);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = `rgba(13,148,136,${0.8 - p2 * 0.5})`;
      ctx.beginPath(); ctx.arc(cx - 96 + Math.cos(i * 1.1) * 24 * p2, cy + 12 - p2 * 22 + (i % 2) * 8, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 96, cy - 66, '溶剂化开', '#ccfbf1', '#387e77', 11);
    rrect(ctx, cx + 16, cy - 52, 126, 96, 8, '#fffdf9', '#0d9488', 2.5);
    ctx.fillStyle = p2 > 0.65 ? '#468c73' : '#ce5463'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(p2 > 0.65 ? 'DEBT PAID ✓' : 'DEBT $500', cx + 79, cy + 2);
    drawArrow(ctx, cx - 42, cy - 4, cx + 8, cy - 4, '#0d9488', 3, 9);
    drawStamp(ctx, cx + 52, cy + 44, '清债溶剂', '#0D9488', p3, -0.09);
  },

  'orient'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const sunY = lerp(cy + 28, cy - 36, p2);
    ctx.fillStyle = '#f3c65d'; ctx.beginPath(); ctx.arc(cx + 116, sunY, 24 * p1, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + t;
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + 116 + Math.cos(a) * 28, sunY + Math.sin(a) * 28);
      ctx.lineTo(cx + 116 + Math.cos(a) * 37, sunY + Math.sin(a) * 37); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx - 26, cy - 4, 54, 0, Math.PI * 2);
    ctx.fillStyle = '#eff6ff'; ctx.fill(); ctx.strokeStyle = '#517baa'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.fillStyle = '#1e3a8a'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('N', cx - 26, cy - 44); ctx.fillText('E', cx + 16, cy); ctx.fillText('S', cx - 26, cy + 44); ctx.fillText('W', cx - 68, cy);
    const ang = lerp(-2.2 + Math.sin(t * 12) * 0.6, 0, p2);
    ctx.save(); ctx.translate(cx - 26, cy - 4); ctx.rotate(ang);
    ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.moveTo(42, 0); ctx.lineTo(0, -8); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#98a1b9'; ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(0, -8); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
    ctx.restore();
    drawStamp(ctx, cx + 68, cy + 40, '定向适应', '#517baa', p3, -0.10);
  },

  'husband'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 125, cy - 58, 96, 108, 12, '#ecfdf5', '#468c73', 3);
    const level = lerp(88, 72, p2);
    rrect(ctx, cx - 120, cy + 46 - level, 86, level, 8, '#34d399', null, 0);
    drawTag(ctx, cx - 77, cy - 70, '储备粮仓', '#468c73', '#fff', 11);
    for (let i = 0; i < 3; i++) {
      const drop = clamp01(p2 * 1.4 - i * 0.25);
      const px = lerp(cx - 24, cx + 48 + i * 34, drop);
      const py = cy - 18 + Math.sin(drop * Math.PI) * -22;
      ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
      rrect(ctx, cx + 34 + i * 34, cy + 12, 28, 34, 4, '#fff1c8', '#ad6a33', 2);
    }
    drawTag(ctx, cx + 84, cy - 42, '定量细算', '#d1fae5', '#065f46', 12);
    drawStamp(ctx, cx + 56, cy + 46, '勤俭节约', '#468c73', p3, -0.10);
  },

  'oblique'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(cx - 135, cy + 36); ctx.lineTo(cx + 135, cy + 36);
    ctx.moveTo(cx - 90, cy - 78); ctx.lineTo(cx - 90, cy + 48); ctx.stroke();
    ctx.setLineDash([]);
    const tilt = lerp(0, 0.62, p2);
    ctx.save(); ctx.translate(cx - 90, cy + 36); ctx.rotate(-Math.PI / 2 + tilt);
    drawArrow(ctx, 0, 0, 140 * p1, 0, '#8b5cf6', 4.5, 13);
    ctx.restore();
    ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 90, cy + 36, 42, -Math.PI / 2, -Math.PI / 2 + tilt); ctx.stroke();
    drawTag(ctx, cx + 18, cy - 48, `${Math.round(tilt * 57)}° 倾斜`, '#ede9fe', '#8560b2', 12);
    drawStamp(ctx, cx + 68, cy + 38, '倾斜侧击', '#8B5CF6', p3, -0.18);
  },

  'descend'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const labels = ['先代', '中代', '后世'];
    for (let i = 0; i < 3; i++) {
      const sx = cx - 128 + i * 86, sy = cy - 44 + i * 38;
      rrect(ctx, sx, sy, 78, 22, 5, '#e0ecf7', '#517baa', 2);
      ctx.fillStyle = '#3b5684'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(labels[i], sx + 39, sy + 15);
    }
    const px = lerp(cx - 92, cx + 82, p2);
    const py = lerp(cy - 68, cy + 8, p2) - Math.abs(Math.sin(p2 * Math.PI * 2)) * 18;
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(px, py, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawArrow(ctx, cx - 110, cy - 78, cx + 102, cy - 4, '#3b82f6', 3, 10);
    drawStamp(ctx, cx - 64, cy + 44, '下行相传', '#3B82F6', p3, -0.10);
  },

  'somber'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 150, cy - 82, 300, 138, 12, `rgba(30,41,59,${lerp(0.12, 0.72, p2)})`, '#52566e', 2);
    const cloudX = lerp(cx - 70, cx, p2);
    ctx.fillStyle = '#41455d';
    ctx.beginPath(); ctx.arc(cloudX - 28, cy - 42, 24, 0, Math.PI * 2);
    ctx.arc(cloudX + 4, cy - 50, 30, 0, Math.PI * 2); ctx.arc(cloudX + 36, cy - 40, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(148,163,184,0.75)'; ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const rx = cx - 90 + i * 26, ry = cy - 16 + ((t * 90 + i * 19) % 58);
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 12); ctx.stroke();
    }
    drawPerson(ctx, cx - 64, cy + 28, 0.85, '#ced5e2', { headFill: '#98a1b9', leftArm: 0.9, rightArm: 0.9 });
    drawStamp(ctx, cx + 52, cy + 34, '暗淡悲沉', '#41455d', p3, -0.09);
  },

  'lush'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 135, cy + 36, 270, 20, 8, '#714731', '#451a03', 2);
    for (let i = -3; i <= 3; i++) {
      const hLeaf = lerp(10, 74 - Math.abs(i) * 8, p2);
      const bx = cx + i * 32;
      ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(bx, cy + 38); ctx.quadraticCurveTo(bx + i * 6, cy + 38 - hLeaf * 0.5, bx + i * 12, cy + 38 - hLeaf); ctx.stroke();
      ctx.fillStyle = i % 2 === 0 ? '#22c55e' : '#5a9e68';
      ctx.beginPath(); ctx.ellipse(bx + i * 12, cy + 38 - hLeaf, 16 * p2, 9 * p2, i * 0.25, 0, Math.PI * 2); ctx.fill();
      if (p2 > 0.55 && Math.abs(i) <= 2) {
        ctx.fillStyle = '#d8759c'; ctx.beginPath(); ctx.arc(bx + i * 10, cy + 26 - hLeaf * 0.85, 5.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (p2 > 0.5) drawSparkle(ctx, cx - 72, cy - 58, 10, '#4ade80', t * 3);
    drawStamp(ctx, cx + 56, cy - 48, '茂盛醇美', '#5a9e68', p3, -0.10);
  },

  'canny'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 28, cy - 16, 56, 48, 8, '#ffe4df', '#ce5463', 2);
    drawCross(ctx, cx, cy + 8, 14, '#ce5463', 3.5);
    drawTag(ctx, cx, cy + 44, '陷阱', '#fecaca', '#873448', 11);
    ctx.strokeStyle = '#4a929f'; ctx.lineWidth = 3.5; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 115, cy + 12);
    ctx.quadraticCurveTo(cx, cy - 92, cx + 112, cy + 8); ctx.stroke(); ctx.setLineDash([]);
    const u = p2;
    const mx = (1 - u) * (1 - u) * (cx - 115) + 2 * (1 - u) * u * cx + u * u * (cx + 112);
    const my = (1 - u) * (1 - u) * (cy + 12) + 2 * (1 - u) * u * (cy - 92) + u * u * (cy + 8);
    ctx.fillStyle = '#4a929f'; ctx.beginPath(); ctx.arc(mx, my, 11 * p1, 0, Math.PI * 2); ctx.fill();
    drawLightbulb(ctx, cx - 112, cy - 48, 0.72, p2);
    drawSparkle(ctx, cx + 112, cy + 8, 14, '#edaa44', t * 2);
    drawStamp(ctx, cx + 58, cy - 52, '精明机敏', '#4a929f', p3, -0.10);
  },

  'macabre'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 148, cy - 82, 296, 138, 12, '#1e1b4b', '#4c1d95', 2.5);
    ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(cx - 98, cy - 48, 18 * p1, 0, Math.PI * 2); ctx.fill();
    const sy = lerp(cy + 36, cy - 12, p2);
    ctx.save(); ctx.globalAlpha = p2;
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#8560b2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, sy - 10, 26, Math.PI, 0); ctx.lineTo(cx + 18, sy + 18); ctx.lineTo(cx - 18, sy + 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(cx - 9, sy - 10, 6, 0, Math.PI * 2); ctx.arc(cx + 9, sy - 10, 6, 0, Math.PI * 2); ctx.fill();
    for (let i = -1; i <= 1; i++) ctx.fillRect(cx + i * 8 - 2, sy + 8, 4, 10);
    ctx.restore();
    drawStamp(ctx, cx + 68, cy + 32, '死亡恐怖', '#906bc1', p3, -0.12);
  },

  'uphold'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const tilt = lerp(0.18, 0, p2);
    ctx.save(); ctx.translate(cx, cy - 36); ctx.rotate(tilt);
    rrect(ctx, -118, -22, 236, 36, 6, '#e0ecf7', '#3e659d', 3);
    ctx.fillStyle = '#1e3a8a'; ctx.font = '800 15px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('PRINCIPLE · 原则', 0, 1);
    ctx.restore();
    const pH = lerp(24, 68, p2);
    rrect(ctx, cx - 86, cy + 48 - pH, 24, pH, 4, '#517baa', '#3b5684', 2);
    rrect(ctx, cx + 62, cy + 48 - pH, 24, pH, 4, '#517baa', '#3b5684', 2);
    drawArrow(ctx, cx, cy + 48, cx, cy - 12, '#3e659d', 4, 12);
    rrect(ctx, cx - 130, cy + 46, 260, 12, 4, '#98a1b9', '#52566e', 1.5);
    drawStamp(ctx, cx, cy + 28, '力挺支持', '#3e659d', p3, -0.08);
  },

  'overt'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = `rgba(254,243,199,${0.25 + 0.65 * p2})`;
    ctx.beginPath(); ctx.moveTo(cx, cy - 86); ctx.lineTo(cx - 88, cy + 52); ctx.lineTo(cx + 88, cy + 52); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 34, cy - 26, 68, 52, 8, '#fff1c8', '#ce8837', 3);
    ctx.fillStyle = '#ad6a33'; ctx.font = '800 14px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('OPEN', cx, cy + 5);
    const curW = lerp(128, 28, p2);
    rrect(ctx, cx - 142, cy - 76, curW, 128, 4, '#52566e', '#31354c', 2);
    rrect(ctx, cx + 142 - curW, cy - 76, curW, 128, 4, '#52566e', '#31354c', 2);
    if (p2 > 0.5) drawSparkle(ctx, cx, cy - 52, 12, '#edaa44', t * 3);
    drawStamp(ctx, cx, cy + 44, '公开明显', '#edaa44', p3, -0.09);
  },

  'baffle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#8560b2'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const walls = [[-52, -56, -52, 24], [0, -22, 0, 48], [52, -56, 52, 18]];
    walls.forEach(([x1, y1, x2, y2], idx) => {
      const shift = Math.sin(p2 * Math.PI + idx) * 14;
      ctx.beginPath(); ctx.moveTo(cx + x1, cy + y1 + shift); ctx.lineTo(cx + x2, cy + y2 + shift); ctx.stroke();
    });
    const bx = p2 < 0.5 ? lerp(cx - 128, cx - 64, p2 * 2) : lerp(cx - 64, cx - 96, (p2 - 0.5) * 2);
    drawPerson(ctx, bx, cy + 20, 0.9, '#312e81', { leftArm: -0.9, rightArm: -0.9 });
    ctx.fillStyle = '#906bc1'; ctx.font = '800 22px Inter, sans-serif';
    if (p2 > 0.35) {
      ctx.fillText('?', bx - 22, cy - 38 - Math.sin(t * 8) * 5);
      ctx.fillText('?', bx + 14, cy - 48 + Math.cos(t * 8) * 5);
    }
    drawStamp(ctx, cx + 68, cy + 40, '阻挠难倒', '#906bc1', p3, -0.11);
  },

  'colossal'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 52); ctx.lineTo(cx + 150, cy + 52); ctx.stroke();
    drawPerson(ctx, cx - 108, cy + 32, 0.52, '#41455d', { rightArm: -1.1 });
    const hCol = lerp(34, 138, p2), wCol = lerp(28, 92, p2);
    rrect(ctx, cx - 18, cy + 52 - hCol, wCol, hCol, 8, '#ffe4e6', '#c24f72', 3.5);
    for (let r = 0; r < 5; r++) {
      if (cy + 52 - hCol + 16 + r * 24 < cy + 44) {
        rrect(ctx, cx - 4, cy + 52 - hCol + 14 + r * 24, wCol - 28, 12, 3, '#fda4af', null, 0);
      }
    }
    drawArrow(ctx, cx + 92, cy + 46, cx + 92, cy + 54 - hCol, '#c24f72', 3, 10);
    drawTag(ctx, cx + 124, cy - 12, '100x', '#c24f72', '#fff', 12);
    drawStamp(ctx, cx - 64, cy - 54, '极其巨大', '#c24f72', p3, -0.12);
  },

  'constrain'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const wallX = lerp(118, 42, p2);
    rrect(ctx, cx - wallX - 28, cy - 64, 28, 118, 6, '#873448', '#450a0a', 2.5);
    rrect(ctx, cx + wallX, cy - 64, 28, 118, 6, '#873448', '#450a0a', 2.5);
    drawArrow(ctx, cx - 156, cy - 6, cx - wallX - 32, cy - 6, '#ce5463', 3.5, 10);
    drawArrow(ctx, cx + 156, cy - 6, cx + wallX + 32, cy - 6, '#ce5463', 3.5, 10);
    const rx = lerp(42, 24, p2), ry = lerp(34, 46, p2);
    ctx.fillStyle = '#fecaca'; ctx.strokeStyle = '#ab3d52'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy - 4, rx * p1, ry * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#450a0a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - rx, cy - 18); ctx.lineTo(cx + rx, cy + 12);
    ctx.moveTo(cx + rx, cy - 18); ctx.lineTo(cx - rx, cy + 12); ctx.stroke();
    drawStamp(ctx, cx, cy + 44, '束缚限制', '#ab3d52', p3, -0.09);
  },

  'viscid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = '#f3cc64'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(cx, cy + 42, 92, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const rodY = lerp(cy + 20, cy - 62, p2);
    rrect(ctx, cx - 42, rodY - 12, 84, 14, 7, '#714731', '#451a03', 2);
    const neck = lerp(26, 7, p2);
    ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 28, rodY + 2);
    ctx.quadraticCurveTo(cx - neck, (rodY + cy + 42) * 0.5, cx - 36, cy + 38);
    ctx.lineTo(cx + 36, cy + 38);
    ctx.quadraticCurveTo(cx + neck, (rodY + cy + 42) * 0.5, cx + 28, rodY + 2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ca8a04';
    ctx.beginPath(); ctx.arc(cx + 12, lerp(rodY + 12, cy + 32, (t * 1.3) % 1), 5.5, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 76, cy - 38, '粘稠拉丝', '#CA8A04', p3, -0.11);
  },

  'abut'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const gap = lerp(52, 0, p2);
    rrect(ctx, cx - 92 - gap, cy - 26, 92, 72, 4, '#ccfbf1', '#0d9488', 2.5);
    ctx.fillStyle = '#387e77'; ctx.beginPath(); ctx.moveTo(cx - 98 - gap, cy - 26); ctx.lineTo(cx - 46 - gap, cy - 64); ctx.lineTo(cx + 4 - gap, cy - 26); ctx.closePath(); ctx.fill();
    rrect(ctx, cx + gap, cy - 18, 92, 64, 4, '#fff1c8', '#ce8837', 2.5);
    ctx.fillStyle = '#ad6a33'; ctx.beginPath(); ctx.moveTo(cx - 4 + gap, cy - 18); ctx.lineTo(cx + 46 + gap, cy - 54); ctx.lineTo(cx + 98 + gap, cy - 18); ctx.closePath(); ctx.fill();
    if (p2 > 0.75) {
      ctx.strokeStyle = '#0d9488'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx, cy - 36); ctx.lineTo(cx, cy + 54); ctx.stroke();
      drawSparkle(ctx, cx, cy - 36, 12, '#14b8a6', t * 3);
    }
    drawStamp(ctx, cx, cy + 44, '紧邻毗邻', '#0D9488', p3, -0.08);
  },

  'calamity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const split = lerp(0, 22, p2);
    rrect(ctx, cx - 132 - split * 0.4, cy + 16, 128, 34, 4, '#6d748b', '#41455d', 2);
    rrect(ctx, cx + 4 + split * 0.4, cy + 16, 128, 34, 4, '#6d748b', '#41455d', 2);
    ctx.save(); ctx.translate(cx - 58 - split * 0.3, cy + 16); ctx.rotate(-0.22 * p2);
    rrect(ctx, -20, -52, 40, 52, 4, '#ced5e2', '#52566e', 2); ctx.restore();
    ctx.save(); ctx.translate(cx + 58 + split * 0.3, cy + 16); ctx.rotate(0.26 * p2);
    rrect(ctx, -20, -44, 40, 44, 4, '#ced5e2', '#52566e', 2); ctx.restore();
    if (p2 > 0.1) {
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx + 22, cy - 86); ctx.lineTo(cx - 10, cy - 34); ctx.lineTo(cx + 12, cy - 28);
      ctx.lineTo(cx - 6, lerp(cy - 28, cy + 32, p2)); ctx.stroke();
    }
    drawStamp(ctx, cx, cy - 52, '惨重大灾', '#ce5463', p3, -0.12);
  },

  'embrace'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = '#fce7f3'; ctx.strokeStyle = '#d8759c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 8, 28 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawSparkle(ctx, cx, cy - 8, 13 * p1, '#d8759c', t * 2);
    const wrap = lerp(0.55, 1.38, p2);
    ctx.strokeStyle = '#bc578a'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy - 8, lerp(78, 44, p2), Math.PI - wrap, Math.PI + wrap); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 8, lerp(78, 44, p2), -wrap, wrap); ctx.stroke();
    if (p2 > 0.55) {
      drawSparkle(ctx, cx - 58, cy - 48, 9, '#f472b6', -t * 3);
      drawSparkle(ctx, cx + 58, cy - 48, 9, '#f472b6', t * 3);
    }
    drawStamp(ctx, cx, cy + 44, '欣然拥抱', '#d8759c', p3, -0.08);
  },

  'omniscient'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const eyeY = cy - 52;
    for (let i = -1; i <= 1; i++) {
      const tx = cx + i * 92, ty = cy + 24;
      ctx.strokeStyle = `rgba(99,102,241,${0.25 + 0.65 * p2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, eyeY + 12); ctx.lineTo(lerp(cx, tx, p2), lerp(eyeY + 12, ty - 18, p2)); ctx.stroke();
      ctx.fillStyle = p2 > 0.6 ? '#eef2ff' : '#e6e8f0'; ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(tx, ty, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#312e81'; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(['古今', '天地', '人心'][i + 1], tx, ty + 4);
    }
    ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 42, eyeY); ctx.quadraticCurveTo(cx, eyeY - 26, cx + 42, eyeY);
    ctx.quadraticCurveTo(cx, eyeY + 26, cx - 42, eyeY); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7664bd'; ctx.beginPath(); ctx.arc(cx, eyeY, 11 * p1, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx, cy + 46, '无所不知', '#9983d4', p3, -0.08);
  },

  'caustic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 18, cy - 86, 36, 26, 6, '#fed7aa', '#ad5639', 2);
    const dy = lerp(cy - 54, cy + 16, (p2 * 2) % 1);
    if (p2 > 0.05 && p2 < 0.85) {
      ctx.fillStyle = '#d46c42'; ctx.beginPath(); ctx.arc(cx, dy, 6.5, 0, Math.PI * 2); ctx.fill();
    }
    const pit = lerp(0, 26, p2);
    ctx.fillStyle = '#98a1b9'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 18); ctx.lineTo(cx - 32, cy + 18);
    ctx.quadraticCurveTo(cx, cy + 18 + pit * 1.5, cx + 32, cy + 18);
    ctx.lineTo(cx + 120, cy + 18); ctx.lineTo(cx + 120, cy + 52); ctx.lineTo(cx - 120, cy + 52); ctx.closePath();
    ctx.fill(); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = '#e9874c'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx - 22 + i * 11, cy + 12 - ((t * 45 + i * 13) % 34) * p2, 4, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx + 88, cy - 44, '刻薄刺痛', '#ffedd5', '#ad5639', 12);
    drawStamp(ctx, cx - 64, cy - 46, '腐蚀刻薄', '#d46c42', p3, -0.11);
  },

  'nonsense'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    drawPerson(ctx, cx - 108, cy + 20, 0.9, '#52566e', { rightArm: -0.4 });
    const syms = ['@', '?', '#', '§', '!', '%'];
    syms.forEach((s, i) => {
      const prog = clamp01(p2 * 1.3 - i * 0.1);
      const sx = lerp(cx - 72, cx + 92, prog);
      const sy = cy - 34 + Math.sin(prog * 8 + i) * 26;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(prog * 4 + i);
      ctx.globalAlpha = 1 - prog * 0.75;
      ctx.fillStyle = '#6d748b'; ctx.font = '800 18px Inter, sans-serif'; ctx.fillText(s, 0, 0);
      ctx.restore();
    });
    rrect(ctx, cx + 76, cy - 8, 56, 56, 6, '#f5f4f6', '#98a1b9', 2.5);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 94, cy + 4); ctx.lineTo(cx + 94, cy + 38);
    ctx.moveTo(cx + 114, cy + 4); ctx.lineTo(cx + 114, cy + 38); ctx.stroke();
    drawStamp(ctx, cx + 6, cy + 40, '无稽废话', '#98a1b9', p3, -0.10);
  },

  'retinue'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 152, cy + 38, 304, 16, 6, '#fff1c8', '#ad6a33', 2);
    const leadX = lerp(cx - 24, cx + 96, p2);
    drawPerson(ctx, leadX, cy + 8, 1.08, '#895533', { headFill: '#fde68a', rightArm: -0.3 });
    ctx.fillStyle = '#edaa44';
    ctx.beginPath(); ctx.moveTo(leadX - 14, cy - 42); ctx.lineTo(leadX - 10, cy - 56); ctx.lineTo(leadX, cy - 46);
    ctx.lineTo(leadX + 10, cy - 56); ctx.lineTo(leadX + 14, cy - 42); ctx.closePath(); ctx.fill();
    for (let i = 1; i <= 4; i++) {
      const fx = leadX - i * 44;
      const bob = Math.abs(Math.sin(t * 14 + i)) * 5 * p2;
      drawPerson(ctx, fx, cy + 16 - bob, 0.76, '#52566e', { headFill: '#e6e8f0' });
    }
    drawStamp(ctx, cx - 54, cy - 52, '随行侍从', '#ad6a33', p3, -0.10);
  },

  'eavesdrop'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 134, cy - 38, 128, 86, 4, '#eef2ff', '#7664bd', 2.5);
    ctx.fillStyle = '#312e81';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy - 34); ctx.lineTo(cx - 70, cy - 82); ctx.lineTo(cx + 38, cy - 34); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 96, cy - 16, 46, 36, 4, '#fef08a', '#9983d4', 2);
    const sx = lerp(cx + 112, cx + 32, p2);
    drawPerson(ctx, sx, cy + 16, 0.92, '#1e1b4b', { leftArm: -1.1 });
    ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath(); ctx.arc(cx - 48, cy, 24 + i * 22 * p2, -0.4, 0.4); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = '#79bfd5';
    ctx.beginPath(); ctx.arc(cx + 26, cy - 30 + ((t * 70) % 58), 3.5, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 68, cy - 52, '屋檐偷听', '#7664bd', p3, -0.10);
  },

  'traverse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath(); ctx.moveTo(cx - 42, cy - 84); ctx.quadraticCurveTo(cx - 12, cy, cx - 34, cy + 62);
    ctx.lineTo(cx + 36, cy + 62); ctx.quadraticCurveTo(cx + 56, cy, cx + 28, cy - 84); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 152, cy - 10, 114, 22, 4, '#ced5e2', '#52566e', 2);
    rrect(ctx, cx + 38, cy - 10, 114, 22, 4, '#ced5e2', '#52566e', 2);
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 44, cy - 8); ctx.lineTo(cx + 44, cy - 8); ctx.stroke();
    const rx = lerp(cx - 128, cx + 124, p2);
    drawArrow(ctx, cx - 130, cy - 38, rx, cy - 38, '#468cae', 3.5, 11);
    rrect(ctx, rx - 16, cy - 26, 32, 18, 6, '#377997', '#0c4a6e', 2);
    drawStamp(ctx, cx, cy + 42, '横穿跨越', '#468cae', p3, -0.09);
  },

  'ennoble'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    if (p2 > 0.3) {
      const g = ctx.createRadialGradient(cx, cy - 10, 8, cx, cy - 10, 74 * p2);
      g.addColorStop(0, 'rgba(251,191,36,0.55)'); g.addColorStop(1, 'rgba(251,191,36,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 10, 74 * p2, 0, Math.PI * 2); ctx.fill();
    }
    rrect(ctx, cx - 64, cy + 36, 128, 18, 6, '#fff1c8', '#ad6a33', 2);
    drawPerson(ctx, cx, cy + 8, 1.05, p2 > 0.5 ? '#ad6a33' : '#52566e', { headFill: p2 > 0.5 ? '#fde68a' : '#e6e8f0' });
    const crownY = lerp(cy - 88, cy - 42, p2);
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 18, crownY); ctx.lineTo(cx - 14, crownY - 16); ctx.lineTo(cx - 4, crownY - 6);
    ctx.lineTo(cx, crownY - 19); ctx.lineTo(cx + 4, crownY - 6); ctx.lineTo(cx + 14, crownY - 16);
    ctx.lineTo(cx + 18, crownY); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawSparkle(ctx, cx - 52, cy - 36, 11 * p2, '#edaa44', t * 3);
    drawSparkle(ctx, cx + 52, cy - 36, 11 * p2, '#edaa44', -t * 3);
    drawStamp(ctx, cx + 76, cy + 34, '赋予尊贵', '#ce8837', p3, -0.10);
  },

  'maneuver'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const obs = [[cx - 52, cy - 16], [cx + 8, cy + 16], [cx + 68, cy - 18]];
    obs.forEach(([ox, oy]) => {
      ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(ox, oy, 13 * p1, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    });
    ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const u = i / 40, x = lerp(cx - 135, cx + 135, u), y = cy + Math.sin(u * Math.PI * 3) * 44;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.setLineDash([]);
    const px = lerp(cx - 135, cx + 135, p2), py = cy + Math.sin(p2 * Math.PI * 3) * 44;
    const ang = Math.atan2(Math.cos(p2 * Math.PI * 3) * 44 * Math.PI * 3, 270);
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
    ctx.fillStyle = '#517baa'; ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-12, -9); ctx.lineTo(-7, 0); ctx.lineTo(-12, 9); ctx.closePath(); ctx.fill();
    ctx.restore();
    drawStamp(ctx, cx, cy + 46, '巧妙操纵', '#517baa', p3, -0.09);
  },

  'minatory'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 148, cy - 84, 296, 138, 12, '#450a0a', '#873448', 2.5);
    ctx.fillStyle = '#eb6b6f';
    ctx.beginPath(); ctx.moveTo(cx - 110, cy - 52); ctx.lineTo(cx - 48, cy - 34); ctx.lineTo(cx - 102, cy - 18); ctx.closePath(); ctx.fill();
    const loom = lerp(0.55, 1.15, p2);
    ctx.save(); ctx.translate(cx + 38, cy - 22); ctx.scale(loom, loom);
    ctx.fillStyle = '#ce5463'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fef2f2'; ctx.font = '900 28px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', 0, 10);
    ctx.restore();
    const shake = p2 * Math.sin(t * 40) * 3;
    rrect(ctx, cx - 108 + shake, cy + 4, 34, 44, 4, '#ced5e2', '#52566e', 2);
    drawArrow(ctx, cx + 10, cy - 14, cx - 64, cy + 16, '#f87171', 3.5, 11);
    drawStamp(ctx, cx + 64, cy + 36, '威胁凶兆', '#873448', p3, -0.11);
  },

  'haven'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      for (let x = -148; x <= -34; x += 12) {
        const y = cy - 16 + i * 24 + Math.sin(x * 0.12 + t * 12 + i) * 7;
        if (x === -148) ctx.moveTo(cx + x, y); else ctx.lineTo(cx + x, y);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx + 52, cy + 6, 74, Math.PI * 0.75, Math.PI * 1.48); ctx.stroke();
    ctx.fillStyle = '#def2f5'; ctx.beginPath(); ctx.arc(cx + 56, cy + 10, 62, 0, Math.PI * 2); ctx.fill();
    const bx = lerp(cx - 88, cx + 56, p2);
    const by = cy + 16 + Math.sin(t * 4) * (1 - p2 * 0.75) * 6;
    ctx.fillStyle = '#468cae'; ctx.beginPath(); ctx.moveTo(bx - 22, by); ctx.lineTo(bx + 22, by); ctx.lineTo(bx + 14, by + 12); ctx.lineTo(bx - 14, by + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fffdf9'; ctx.beginPath(); ctx.moveTo(bx, by - 28); ctx.lineTo(bx + 18, by - 2); ctx.lineTo(bx, by - 2); ctx.closePath(); ctx.fill();
    drawSparkle(ctx, cx + 106, cy - 36, 11 * p1, '#edaa44', t * 2);
    drawStamp(ctx, cx - 58, cy - 52, '安全港湾', '#56a2bf', p3, -0.09);
  },

  'ironclad'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 34, cy - 64, 118, 112, 10, '#6d748b', '#31354c', 4);
    ctx.fillStyle = '#ced5e2';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      ctx.beginPath(); ctx.arc(cx - 18 + c * 42, cy - 46 + r * 38, 4, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 3; i++) {
      const hit = clamp01(p2 * 1.4 - i * 0.2);
      const ax = hit < 0.55 ? lerp(cx - 150, cx - 40, hit / 0.55) : lerp(cx - 40, cx - 110, (hit - 0.55) / 0.45);
      const ay = cy - 36 + i * 32 + (hit >= 0.55 ? (hit - 0.55) * 65 : 0);
      drawArrow(ctx, ax - 24, ay, ax, ay, '#ce5463', 3, 8);
      if (hit >= 0.5 && hit <= 0.75) drawSparkle(ctx, cx - 36, cy - 36 + i * 32, 10, '#f3c65d', t * 6);
    }
    drawStamp(ctx, cx + 24, cy + 36, '铜墙铁壁', '#52566e', p3, -0.10);
  },

  'indigenous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 128, cy + 4, 256, 48, 12, '#fff1c8', '#895533', 2.5);
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 3.5;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx, cy + 6);
      ctx.quadraticCurveTo(cx + i * 16, cy + 26, cx + i * 38 * p2, cy + 6 + 38 * p2); ctx.stroke();
    }
    ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, cy + 8); ctx.lineTo(cx, cy - 46 * p1); ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.arc(cx, cy - 54, 28 * p1, 0, Math.PI * 2);
    ctx.arc(cx - 24, cy - 38, 20 * p1, 0, Math.PI * 2); ctx.arc(cx + 24, cy - 38, 20 * p1, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 86, cy - 48, '深扎故土', '#dcfce7', '#166534', 11);
    drawStamp(ctx, cx + 76, cy - 42, '本土原生', '#4f8658', p3, -0.10);
  },

  'ream'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    drawPerson(ctx, cx - 102, cy + 16, 1.05, '#873448', { headFill: '#fca5a5', rightArm: -0.25 });
    ctx.fillStyle = `rgba(239,68,68,${0.25 * p2})`;
    ctx.beginPath(); ctx.moveTo(cx - 82, cy - 18); ctx.lineTo(cx + 68 * p2, cy - 68); ctx.lineTo(cx + 68 * p2, cy + 32); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ce5463'; ctx.font = '900 24px Inter, sans-serif';
    for (let i = 0; i < 3; i++) {
      const ex = lerp(cx - 64, cx + 28 + i * 18, p2);
      ctx.fillText('!', ex, cy - 22 + (i - 1) * 20);
    }
    const recoil = lerp(0, 22, p2);
    ctx.save(); ctx.translate(cx + 84 + recoil, cy + 20); ctx.rotate(0.22 * p2);
    drawPerson(ctx, 0, 0, 0.88, '#52566e', { leftArm: -1.0, rightArm: -1.0 });
    ctx.restore();
    drawStamp(ctx, cx, cy + 44, '狠狠训斥', '#eb6b6f', p3, -0.10);
  },

  'humility'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 128, cy - 12, 64, 62, 6, '#e6e8f0', '#98a1b9', 2);
    ctx.fillStyle = '#6d748b'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('虚名高台', cx - 96, cy + 24);
    const px = lerp(cx - 96, cx - 14, p2), py = lerp(cy - 44, cy + 16, p2);
    drawPerson(ctx, px, py, 0.92, '#387e77', { leftArm: 0.7, rightArm: 0.7 });
    const bend = lerp(0, 56, p2);
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 82, cy + 48);
    ctx.quadraticCurveTo(cx + 82, cy - 38, cx + 82 - bend, cy - 42 + bend * 0.6); ctx.stroke();
    ctx.fillStyle = '#edaa44';
    ctx.beginPath(); ctx.ellipse(cx + 82 - bend, cy - 42 + bend * 0.6, 14, 7, 0.6, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 48, cy + 42, '谦卑内敛', '#14B8A6', p3, -0.09);
  },

  'sulk'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 135, cy - 72); ctx.lineTo(cx - 135, cy + 48); ctx.lineTo(cx + 135, cy + 48); ctx.stroke();
    const px = lerp(cx, cx - 84, p2);
    drawPerson(ctx, px, cy + 14, 0.95, '#312e81', { headFill: '#c7d2fe', leftArm: 1.2, rightArm: -1.2 });
    ctx.save(); ctx.globalAlpha = p2;
    ctx.fillStyle = '#9983d4';
    ctx.beginPath(); ctx.arc(px - 14, cy - 52, 15, 0, Math.PI * 2); ctx.arc(px + 4, cy - 58, 19, 0, Math.PI * 2); ctx.arc(px + 22, cy - 52, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f3c65d'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(px + 4, cy - 40); ctx.lineTo(px - 2, cy - 28); ctx.lineTo(px + 6, cy - 24); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx + 56, cy - 26, '闷声赌气...', '#e0e7ff', '#3730a3', 12);
    drawStamp(ctx, cx + 58, cy + 36, '独自生闷气', '#9983d4', p3, -0.10);
  },

  'conservatory'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = 'rgba(209,250,229,0.45)'; ctx.strokeStyle = '#468c73'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 92, Math.PI, 0); ctx.lineTo(cx + 92, cy + 48); ctx.lineTo(cx - 92, cy + 48); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(5,150,105,0.45)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx, cy - 80); ctx.lineTo(cx, cy + 48);
    ctx.moveTo(cx - 92, cy + 12); ctx.lineTo(cx + 92, cy + 12); ctx.stroke();
    const grow = lerp(8, 42, p2);
    ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 44, cy + 44); ctx.lineTo(cx - 44, cy + 44 - grow); ctx.stroke();
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.ellipse(cx - 56, cy + 40 - grow, 14, 8, -0.4, 0, Math.PI * 2);
    ctx.ellipse(cx - 32, cy + 40 - grow, 14, 8, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#387e77'; ctx.font = '800 28px Georgia, serif';
    ctx.fillText('♪', cx + 28, cy + 28 - 24 * p2); ctx.fillText('♫', cx + 52, cy + 12 - 18 * p2);
    drawStamp(ctx, cx, cy + 46, '温室艺苑', '#65ae84', p3, -0.08);
  },

  'arrest'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const move = p2 < 0.45 ? p2 / 0.45 : 1;
    const gx = lerp(cx - 118, cx - 22, move);
    const rot = move * 4.5;
    drawGear(ctx, gx, cy - 4, 34, 8, rot, '#bfdbfe', '#3b5684');
    const barY = lerp(cy - 88, cy - 48, clamp01((p2 - 0.3) / 0.35));
    rrect(ctx, cx + 26, barY, 72, 72, 14, '#3b5684', '#1e3a8a', 3);
    ctx.fillStyle = '#fffdf9'; ctx.font = '900 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('STOP', cx + 62, barY + 42);
    if (p2 > 0.48) {
      drawSparkle(ctx, cx + 18, cy - 8, 14, '#eb6b6f', 0);
      drawTag(ctx, cx - 64, cy - 58, '瞬间定格', '#e0ecf7', '#3b5684', 11);
    }
    drawStamp(ctx, cx + 48, cy + 46, '骤然停住', '#3b5684', p3, -0.10);
  },

  'gear'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const g2x = lerp(cx + 96, cx + 44, p2);
    const rot1 = t * 3.2;
    const rot2 = p2 > 0.65 ? -rot1 * (10 / 7) + 0.32 : 0.1;
    drawGear(ctx, cx - 44, cy - 6, 48, 10, rot1, '#99f6e4', '#387e77');
    drawGear(ctx, g2x, cy - 6, 35, 7, rot2, '#fde68a', '#ad6a33');
    if (p2 < 0.7) drawArrow(ctx, cx + 128, cy - 6, g2x + 42, cy - 6, '#387e77', 3, 9);
    if (p2 > 0.7) drawSparkle(ctx, cx + 4, cy - 42, 12, '#14b8a6', t * 3);
    drawTag(ctx, cx, cy - 66, p2 > 0.7 ? '精准咬合' : '调档对齐', '#ccfbf1', '#387e77', 12);
    drawStamp(ctx, cx, cy + 48, '调档配合', '#387e77', p3, -0.09);
  },

  'scurvy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    drawPerson(ctx, cx - 76, cy + 16, 0.92, '#52566e', { headFill: '#e6e8f0' });
    const sx = lerp(cx + 88, cx + 18, p2);
    drawPerson(ctx, sx, cy + 16, 0.92, '#881337', { headFill: '#fecdd3', leftArm: 0.9 });
    ctx.strokeStyle = '#9f1239'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(sx - 18, cy + 44); ctx.lineTo(lerp(sx - 18, cx - 58, p2), cy + 44); ctx.stroke();
    if (p2 > 0.5) {
      drawCross(ctx, cx + 88, cy - 36, 15, '#9f1239', 4);
      drawTag(ctx, cx + 88, cy - 64, '暗使绊子', '#ffe4e6', '#9f1239', 11);
    }
    drawStamp(ctx, cx - 18, cy - 52, '卑鄙可鄙', '#9F1239', p3, -0.11);
  },

  'invidious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx + 38, cy + 8, 76, 40, 6, '#fff1c8', '#ce8837', 2.5);
    drawPerson(ctx, cx + 76, cy - 22, 0.85, '#ad6a33', { leftArm: -0.9, rightArm: -0.9 });
    drawSparkle(ctx, cx + 76, cy - 66, 13 * p1, '#edaa44', t * 2);
    drawPerson(ctx, cx - 84, cy + 16, 0.92, '#654278', { headFill: '#e9d5ff' });
    ctx.strokeStyle = '#9a71b8'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]);
    drawArrow(ctx, cx - 58, cy - 12, lerp(cx - 58, cx + 36, p2), cy - 26, '#9a71b8', 3, 10);
    ctx.setLineDash([]);
    if (p2 > 0.4) drawTag(ctx, cx - 84, cy - 52, '不公引妒!', '#f3e8ff', '#855fa0', 12);
    drawStamp(ctx, cx, cy + 44, '招怨引妒', '#9a71b8', p3, -0.10);
  },

  'denude'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 24, cy + 48); ctx.lineTo(cx - 24, cy - 28);
    ctx.moveTo(cx - 24, cy - 6); ctx.lineTo(cx - 56, cy - 34);
    ctx.moveTo(cx - 24, cy - 12); ctx.lineTo(cx + 12, cy - 38); ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const lx = cx - 64 + i * 16 + p2 * (95 + i * 14);
      const ly = cy - 42 + (i % 3) * 14 + p2 * 38;
      ctx.save(); ctx.globalAlpha = 1 - p2 * 0.85;
      ctx.fillStyle = i % 2 === 0 ? '#22c55e' : '#5a9e68';
      ctx.beginPath(); ctx.ellipse(lx, ly, 16, 10, p2 * 2 + i, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 142, cy - 32); ctx.lineTo(cx - 88 + p2 * 60, cy - 32); ctx.stroke();
    drawStamp(ctx, cx + 68, cy + 36, '剥光赤裸', '#ce8837', p3, -0.10);
  },

  'shallow'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 142, cy - 44, 114, 96, 6, '#0c4a6e', '#377997', 2.5);
    ctx.fillStyle = '#bae6fd'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('深邃 100m', cx - 85, cy + 6);
    rrect(ctx, cx + 16, cy - 44, 126, 96, 6, '#e6e8f0', '#6d748b', 2.5);
    const depth = lerp(66, 18, p2);
    rrect(ctx, cx + 18, cy - 42, 122, depth, 4, '#7dd3fc', null, 0);
    rrect(ctx, cx + 18, cy - 42 + depth, 122, 92 - depth, 4, '#d6d3d1', '#736c70', 1.5);
    ctx.fillStyle = '#41455d'; ctx.beginPath(); ctx.arc(cx + 79, cy - 42 + depth - 6, 6, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx + 79, cy - 62, '一眼见底', '#def2f5', '#468cae', 12);
    drawStamp(ctx, cx + 76, cy + 32, '浅薄浮表', '#79bfd5', p3, -0.10);
  }
});
