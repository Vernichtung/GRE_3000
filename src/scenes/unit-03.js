// --- Bespoke Scenes 101-150 ---
Object.assign(SCENES, {
  // 101. censorious: magnifying glass scanning a manuscript while a red pen marks harsh crosses
  'censorious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Manuscript page
    ctx.save(); ctx.globalAlpha = p1;
    rrect(ctx, cx - 105, cy - 68, 170, 126, 8, '#fffdf9', '#ced5e2', 2);
    for (let i = 0; i < 5; i++) {
      rrect(ctx, cx - 86, cy - 48 + i * 21, 130 - (i % 2) * 24, 6, 3, '#ced5e2');
    }
    ctx.restore();
    // Red flaw crosses appearing as lens scans
    const marks = [[-45, -45, 0.36], [10, -24, 0.48], [-62, -3, 0.58], [22, 18, 0.66]];
    marks.forEach(([mx, my, st]) => {
      const k = easeBack(seg(t, st, st + 0.10));
      if (k > 0.02) {
        drawCross(ctx, cx + mx, cy + my, 8 * k, '#c24f72', 3);
        ctx.strokeStyle = '#c24f72'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(cx + mx, cy + my, 13 * k, 0, Math.PI * 2); ctx.stroke();
      }
    });
    // Magnifying glass gliding over text
    const lx = cx + lerp(-70, 35, p2), ly = cy + Math.sin(p2 * Math.PI * 3) * 26 - 10;
    ctx.save(); ctx.translate(lx, ly);
    ctx.strokeStyle = '#9f1239'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(18, 18); ctx.lineTo(42, 42); ctx.stroke();
    ctx.fillStyle = 'rgba(225,29,72,0.12)'; ctx.strokeStyle = '#c24f72'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx + 110, cy - 52, 'CENSOR', '#c24f72', '#fff', 12);
    drawStamp(ctx, cx + 82, cy + 36, '吹毛求疵', '#c24f72', p3, -0.14);
  },

  // 102. dilettante: light purple feather skimming shallowly over easel, piano, and book
  'dilettante'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.save(); ctx.globalAlpha = p1;
    // Hobby 1: Painting easel (left)
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 118, cy + 54); ctx.lineTo(cx - 102, cy + 4); ctx.lineTo(cx - 86, cy + 54); ctx.stroke();
    rrect(ctx, cx - 124, cy + 8, 44, 30, 4, '#ede9fe', '#8B5CF6', 2);
    // Hobby 2: Mini piano keys (center)
    rrect(ctx, cx - 28, cy + 16, 56, 36, 4, '#fffdf9', '#52566e', 2);
    for (let i = 0; i < 4; i++) rrect(ctx, cx - 20 + i * 13, cy + 16, 7, 20, 1, '#31354c');
    // Hobby 3: Open book (right)
    rrect(ctx, cx + 76, cy + 18, 52, 34, 4, '#fff1c8', '#ce8837', 2);
    ctx.beginPath(); ctx.moveTo(cx + 102, cy + 18); ctx.lineTo(cx + 102, cy + 52); ctx.strokeStyle = '#ce8837'; ctx.stroke();
    ctx.restore();
    // Shallow ripples at each touch point
    [-102, 0, 102].forEach((ox, idx) => {
      const k = seg(t, 0.32 + idx * 0.14, 0.46 + idx * 0.14);
      if (k > 0 && k < 1) {
        ctx.strokeStyle = `rgba(139,92,246,${1 - k})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(cx + ox, cy + 6, 12 + k * 24, 5 + k * 6, 0, 0, Math.PI * 2); ctx.stroke();
      }
    });
    // Feather gliding lightly across tops
    const fx = cx + lerp(-128, 128, p2), fy = cy - 28 - Math.abs(Math.sin(p2 * Math.PI * 3)) * 26;
    ctx.save(); ctx.translate(fx, fy); ctx.rotate(Math.sin(p2 * 9) * 0.25 - 0.3);
    ctx.fillStyle = '#c4b5fd'; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 24, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-28, 2); ctx.lineTo(22, -1); ctx.stroke();
    ctx.restore();
    drawStamp(ctx, cx, cy - 62, '蜻蜓点水', '#8B5CF6', p3, -0.1);
  },

  // 103. pillar: classical fluted marble column holding up a heavy temple roof under pressure
  'pillar'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Plinth base
    rrect(ctx, cx - 56, cy + 44, 112, 16, 4, '#def2f5', '#468cae', 2.5);
    // Fluted column rising
    const colH = lerp(12, 92, p1);
    rrect(ctx, cx - 26, cy + 44 - colH, 52, colH, 3, '#f0f9ff', '#468cae', 2.5);
    ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2;
    for (let i = -14; i <= 14; i += 14) {
      ctx.beginPath(); ctx.moveTo(cx + i, cy + 42); ctx.lineTo(cx + i, cy + 46 - colH); ctx.stroke();
    }
    // Capital & heavy pediment roof descending onto pillar
    const roofY = lerp(cy - 92, cy - 52, p2);
    rrect(ctx, cx - 42, roofY, 84, 10, 3, '#bae6fd', '#468cae', 2);
    ctx.fillStyle = '#468cae'; ctx.strokeStyle = '#377997'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 120, roofY); ctx.lineTo(cx, roofY - 36); ctx.lineTo(cx + 120, roofY); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Downward load arrows resisted cleanly
    if (p2 > 0.35) {
      const a = seg(t, 0.45, 0.72);
      drawArrow(ctx, cx - 78, roofY - 34, cx - 78, roofY - 8, `rgba(14,165,233,${a})`, 3, 8);
      drawArrow(ctx, cx + 78, roofY - 34, cx + 78, roofY - 8, `rgba(14,165,233,${a})`, 3, 8);
      drawSparkle(ctx, cx - 36, cy - 10, 9 * a, '#79bfd5', p2 * 2);
      drawSparkle(ctx, cx + 36, cy - 10, 9 * a, '#79bfd5', -p2 * 2);
    }
    drawStamp(ctx, cx + 96, cy + 28, '中流砥柱', '#468cae', p3, -0.12);
  },

  // 104. prune: garden shears snipping unruly twigs off a bush beside a bowl of dried plums
  'prune'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Shrub trunk & core neat canopy
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 32, cy + 56); ctx.lineTo(cx - 32, cy + 4); ctx.stroke();
    ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 32, cy - 18, 42 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Unruly twigs getting snipped and falling
    const drop = easeInOut(seg(t, 0.48, 0.78));
    [[-85, -36, -12, -24], [22, -40, 48, -56], [-18, -68, 4, -84]].forEach(([x1, y1, x2, y2]) => {
      ctx.save(); ctx.translate(0, drop * 70); ctx.globalAlpha = 1 - drop * 0.9;
      ctx.strokeStyle = '#65a30d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + x1, cy + y1); ctx.lineTo(cx + x2, cy + y2); ctx.stroke();
      ctx.fillStyle = '#a3e635'; ctx.beginPath(); ctx.arc(cx + x2, cy + y2, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    // Animated shears snipping right side of bush
    const sx = cx + lerp(68, 12, p2), sy = cy - 42, ang = Math.abs(Math.sin(p2 * Math.PI * 4)) * 0.45;
    ctx.save(); ctx.translate(sx, sy);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-28 * Math.cos(ang), -28 * Math.sin(ang));
    ctx.moveTo(0, 0); ctx.lineTo(-28 * Math.cos(ang), 28 * Math.sin(ang)); ctx.stroke();
    ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(10, -7, 6, 0, Math.PI * 2); ctx.arc(10, 7, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // Small bowl of dried prunes (dual meaning)
    ctx.fillStyle = '#654278';
    [82, 98, 114].forEach((px, i) => { ctx.beginPath(); ctx.ellipse(cx + px, cy + 36 - (i % 2) * 5, 9, 6, 0.2, 0, Math.PI * 2); ctx.fill(); });
    ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx + 98, cy + 34, 24, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    drawStamp(ctx, cx + 88, cy - 20, '去芜存菁', '#906bc1', p3, -0.12);
  },

  // 105. purlieu: forest edge map with adjoining neighborhood blocks & familiar walking loop
  'purlieu'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Map board
    rrect(ctx, cx - 148, cy - 72, 296, 132, 12, '#f0fdfa', '#99f6e4', 2);
    // Royal forest edge on left
    ctx.save(); ctx.globalAlpha = p1;
    [[-118, -32], [-96, 6], [-122, 26], [-88, -44]].forEach(([tx, ty]) => {
      ctx.fillStyle = '#14b8a6';
      ctx.beginPath(); ctx.moveTo(cx + tx, cy + ty - 18); ctx.lineTo(cx + tx - 14, cy + ty + 10); ctx.lineTo(cx + tx + 14, cy + ty + 10); ctx.closePath(); ctx.fill();
    });
    // Forest boundary line
    ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 56, cy - 66); ctx.lineTo(cx - 46, cy + 54); ctx.stroke();
    ctx.setLineDash([]);
    // Adjoining cozy neighborhood blocks on right
    rrect(ctx, cx - 16, cy - 42, 46, 30, 5, '#ccfbf1', '#0D9488', 2);
    rrect(ctx, cx + 48, cy - 34, 52, 34, 5, '#fff1c8', '#ce8837', 2);
    rrect(ctx, cx + 10, cy + 12, 60, 32, 5, '#def2f5', '#468cae', 2);
    ctx.restore();
    // Familiar wandering loop & moving pin
    ctx.strokeStyle = '#387e77'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx + 36, cy - 2, 72, 44, 0, -Math.PI * 0.8, -Math.PI * 0.8 + p2 * Math.PI * 2); ctx.stroke();
    const ang = -Math.PI * 0.8 + p2 * Math.PI * 2;
    const px = cx + 36 + Math.cos(ang) * 72, py = cy - 2 + Math.sin(ang) * 44;
    ctx.fillStyle = '#0D9488'; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 102, cy - 58, '林缘', '#0D9488', '#fff', 11);
    drawStamp(ctx, cx + 64, cy + 28, '熟稔地界', '#0D9488', p3, -0.1);
  },

  // 106. amenity: bare room wireframe transforming into a cozy lounge with plant, lamp & teacup
  'amenity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Room frame transitioning from cold grey to warm mint glow
    rrect(ctx, cx - 135, cy - 68, 270, 124, 12, p2 > 0.2 ? '#ecfdf5' : '#f8fafc', p2 > 0.2 ? '#65ae84' : '#ced5e2', 2.5);
    // Warm comfort waves radiating from center
    for (let i = 0; i < 2; i++) {
      const r = lerp(18, 95, (p2 + i * 0.4) % 1);
      ctx.strokeStyle = `rgba(16,185,129,${0.35 * (1 - r / 100)})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy - 6, r, 0, Math.PI * 2); ctx.stroke();
    }
    // Cozy sofa popping in (left)
    const s1 = easeBack(seg(t, 0.28, 0.48));
    if (s1 > 0.02) {
      ctx.save(); ctx.translate(cx - 58, cy + 24); ctx.scale(s1, s1);
      rrect(ctx, -38, -22, 76, 30, 8, '#34d399', '#468c73', 2);
      rrect(ctx, -44, -8, 12, 20, 4, '#65ae84', '#468c73', 2);
      rrect(ctx, 32, -8, 12, 20, 4, '#65ae84', '#468c73', 2);
      ctx.restore();
    }
    // Floor lamp & warm glow (center)
    const s2 = easeBack(seg(t, 0.40, 0.60));
    if (s2 > 0.02) {
      ctx.strokeStyle = '#047857'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + 20, cy + 44); ctx.lineTo(cx + 20, cy - 22); ctx.stroke();
      drawLightbulb(ctx, cx + 20, cy - 28, 0.7 * s2, p2);
    }
    // Leafy potted plant (right)
    const s3 = easeBack(seg(t, 0.52, 0.72));
    if (s3 > 0.02) {
      ctx.save(); ctx.translate(cx + 88, cy + 26); ctx.scale(s3, s3);
      rrect(ctx, -14, 0, 28, 18, 4, '#ce8837', '#ad6a33', 2);
      ctx.fillStyle = '#65ae84';
      ctx.beginPath(); ctx.ellipse(-10, -14, 14, 7, -0.5, 0, Math.PI * 2); ctx.ellipse(10, -14, 14, 7, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    drawStamp(ctx, cx, cy - 48, '惬意融洽', '#65ae84', p3, -0.08);
  },

  // 107. indifferent: dead-level brass scale unmoved by excited weights on either side
  'indifferent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Stand & fulcrum
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy - 46); ctx.lineTo(cx, cy + 54); ctx.moveTo(cx - 46, cy + 54); ctx.lineTo(cx + 46, cy + 54); ctx.stroke();
    // Beam stays strictly horizontal (barely micro-tremor)
    const tilt = Math.sin(p2 * Math.PI * 6) * 0.025 * (1 - p2);
    ctx.save(); ctx.translate(cx, cy - 36); ctx.rotate(tilt);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-102 * p1, 0); ctx.lineTo(102 * p1, 0); ctx.stroke();
    // Hanging pans
    [-94, 94].forEach(px => {
      ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px - 18, 44); ctx.moveTo(px, 0); ctx.lineTo(px + 18, 44); ctx.stroke();
      ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#6d748b';
      ctx.beginPath(); ctx.arc(px, 44, 22, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
    // Excited sparks/weights bouncing on left & right, yet neutral face in center doesn't care
    if (p2 > 0.1) {
      drawSparkle(ctx, cx - 94, cy - 6 - Math.abs(Math.sin(p2 * 10)) * 18, 9, '#edaa44', p2 * 3);
      drawSparkle(ctx, cx + 94, cy - 6 - Math.abs(Math.cos(p2 * 10)) * 18, 9, '#eb6b6f', -p2 * 3);
    }
    // Neutral expressionless face in center
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 8, cy); ctx.lineTo(cx - 3, cy); ctx.moveTo(cx + 3, cy); ctx.lineTo(cx + 8, cy);
    ctx.moveTo(cx - 7, cy + 9); ctx.lineTo(cx + 7, cy + 9); ctx.stroke();
    drawStamp(ctx, cx, cy - 68, '不偏不倚', '#6d748b', p3, -0.06);
  },

  // 108. patina: bronze chalice developing verdigris emerald patina & warm aura over time
  'patina'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Soft noble aura expanding as patina matures
    if (p2 > 0.2) {
      const g = ctx.createRadialGradient(cx, cy, 16, cx, cy, 90 * p2);
      g.addColorStop(0, `rgba(16,185,129,${0.32 * p2})`); g.addColorStop(1, 'rgba(16,185,129,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 90 * p2, 0, Math.PI * 2); ctx.fill();
    }
    // Antique bronze goblet (base copper -> verdigris green overlay)
    ctx.save(); ctx.translate(cx, cy + 6); ctx.scale(p1, p1);
    const drawGoblet = (fill, stroke) => {
      ctx.fillStyle = fill; ctx.strokeStyle = stroke; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-36, -48); ctx.quadraticCurveTo(-36, 4, 0, 8); ctx.quadraticCurveTo(36, 4, 36, -48); ctx.closePath();
      ctx.fill(); ctx.stroke();
      rrect(ctx, -6, 8, 12, 30, 3, fill, stroke, 2);
      rrect(ctx, -28, 36, 56, 10, 4, fill, stroke, 2);
    };
    drawGoblet('#ad6a33', '#714731');
    ctx.save(); ctx.globalAlpha = p2 * 0.85;
    drawGoblet('#65ae84', '#065f46');
    ctx.restore(); ctx.restore();
    // Sweeping time arc / decades indicator
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 2.5; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, cy - 4, 68, -Math.PI * 0.85, -Math.PI * 0.85 + p2 * Math.PI * 1.4); ctx.stroke();
    ctx.setLineDash([]);
    drawSparkle(ctx, cx - 44, cy - 40, 8 * p2, '#34d399', p2 * 2);
    drawSparkle(ctx, cx + 46, cy - 24, 10 * p2, '#65ae84', -p2 * 2);
    drawStamp(ctx, cx + 86, cy + 32, '温润气场', '#468c73', p3, -0.12);
  },

  // 109. meek: stern tall figure pointing while smaller figure bows gently and steps back
  'meek'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 56); ctx.lineTo(cx + 140, cy + 56); ctx.stroke();
    // Stern taller person on left
    drawPerson(ctx, cx - 78, cy + 12, 1.22 * p1, '#41455d', { rightArm: lerp(0.4, -0.15, p2), leftArm: 1.0, headFill: '#fecaca' });
    // Sound/command lines from left
    if (p2 > 0.15) {
      ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(cx - 42, cy - 28, 12 + i * 10, -0.4, 0.4); ctx.stroke();
      }
    }
    // Meek smaller figure on right stepping back & bowing softly
    const mx = cx + lerp(32, 74, p2);
    ctx.save(); ctx.translate(mx, cy + 26); ctx.rotate(lerp(0, -0.22, p2));
    drawPerson(ctx, 0, 0, 0.88 * p1, '#9983d4', { leftArm: 1.15, rightArm: 1.15, headFill: '#e0e7ff' });
    ctx.restore();
    // Soft bending reed beside meek figure
    ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 118, cy + 56);
    ctx.quadraticCurveTo(cx + 118, cy + 18, cx + 118 + p2 * 22, cy - 10 + p2 * 14); ctx.stroke();
    drawStamp(ctx, cx + 6, cy - 58, '谦恭顺从', '#9983d4', p3, -0.1);
  },

  // 110. grandeur: snow-capped alpine peaks & golden sunrise palace silhouette rising
  'grandeur'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Golden sunrise rays behind peaks
    const sunY = lerp(cy + 30, cy - 30, p2);
    const g = ctx.createRadialGradient(cx, sunY, 8, cx, sunY, 130);
    g.addColorStop(0, `rgba(251,191,36,${0.65 * p2})`); g.addColorStop(1, 'rgba(251,191,36,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, sunY, 130, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 9; i++) {
      const a = -Math.PI + (i / 8) * Math.PI;
      ctx.strokeStyle = `rgba(217,119,6,${0.28 * p2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, sunY); ctx.lineTo(cx + Math.cos(a) * 145, sunY + Math.sin(a) * 90); ctx.stroke();
    }
    // Majestic twin mountain peaks rising
    const mh = lerp(20, 118, p1);
    ctx.fillStyle = '#895533';
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 58); ctx.lineTo(cx - 64, cy + 58 - mh * 0.8); ctx.lineTo(cx + 18, cy + 58); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ad6a33';
    ctx.beginPath(); ctx.moveTo(cx - 62, cy + 58); ctx.lineTo(cx + 26, cy + 58 - mh); ctx.lineTo(cx + 148, cy + 58); ctx.closePath(); ctx.fill();
    // Snow caps
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath(); ctx.moveTo(cx + 26, cy + 58 - mh); ctx.lineTo(cx + 4, cy + 58 - mh + 30); ctx.lineTo(cx + 26, cy + 58 - mh + 22); ctx.lineTo(cx + 50, cy + 58 - mh + 30); ctx.closePath(); ctx.fill();
    // Tiny soaring birds for vast scale
    const bx = cx + lerp(-90, -20, p2);
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 2;
    [0, 18].forEach(d => {
      ctx.beginPath(); ctx.moveTo(bx + d - 6, cy - 42 + d * 0.4); ctx.quadraticCurveTo(bx + d, cy - 48 + d * 0.4, bx + d + 6, cy - 42 + d * 0.4); ctx.stroke();
    });
    drawStamp(ctx, cx - 72, cy + 22, '宏伟壮丽', '#ce8837', p3, -0.12);
  },

  // 111. dearth: transparent water reservoir draining down to a single last drop over cracked earth
  'dearth'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Reservoir tank
    rrect(ctx, cx - 68, cy - 68, 136, 114, 10, '#fff7ed', '#d46c42', 3);
    // Draining fluid level
    const lvl = lerp(0.75 * p1, 0.06, p2);
    const fh = 104 * lvl;
    if (fh > 2) rrect(ctx, cx - 63, cy + 41 - fh, 126, fh, 6, '#fdba74');
    // Gauge ticks on right side
    ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const ty = cy - 48 + i * 21;
      ctx.beginPath(); ctx.moveTo(cx + 46, ty); ctx.lineTo(cx + 66, ty); ctx.stroke();
    }
    // Single last falling drop from tap
    const dy = lerp(cy + 46, cy + 62, (p2 * 2) % 1);
    ctx.fillStyle = '#d46c42';
    ctx.beginPath(); ctx.arc(cx, dy, 4.5, 0, Math.PI * 2); ctx.fill();
    // Cracked dry ground below
    ctx.strokeStyle = '#ad5639'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 60); ctx.lineTo(cx + 120, cy + 60);
    ctx.moveTo(cx - 42, cy + 60); ctx.lineTo(cx - 52, cy + 67);
    ctx.moveTo(cx + 38, cy + 60); ctx.lineTo(cx + 48, cy + 67); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 38, 'LOW', '#d46c42', '#fff', 12);
    drawStamp(ctx, cx + 82, cy - 22, '供应不足', '#d46c42', p3, -0.12);
  },

  // 112. elevate: glass elevator carrying a person smoothly upward past glowing tier markers
  'elevate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Elevator shaft
    rrect(ctx, cx - 44, cy - 82, 88, 144, 8, '#eff6ff', '#93c5fd', 2.5);
    // Floor tier markers on left
    ['I', 'II', 'III'].forEach((lbl, i) => {
      const ty = cy + 36 - i * 44;
      const lit = p2 >= i * 0.38;
      drawTag(ctx, cx - 84, ty, lbl, lit ? '#517baa' : '#ced5e2', '#fff', 12);
    });
    // Rising glass car & person inside
    const carY = lerp(cy + 34, cy - 42, p2);
    ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 82); ctx.lineTo(cx, carY - 26); ctx.stroke();
    rrect(ctx, cx - 34, carY - 26, 68, 52, 6, 'rgba(219,234,254,0.85)', '#517baa', 2.5);
    drawPerson(ctx, cx, carY + 8, 0.55 * p1, '#3e659d', { leftArm: lerp(0.5, -0.7, p2), rightArm: lerp(0.5, -0.7, p2) });
    // Uplifting arrows & sparkles
    drawArrow(ctx, cx + 72, cy + 34, cx + 72, cy - 52, '#517baa', 3.5, 10);
    if (p2 > 0.5) drawSparkle(ctx, cx + 56, cy - 64, 10 * p2, '#60a5fa', p2 * 3);
    drawStamp(ctx, cx + 92, cy + 28, '拔高升华', '#517baa', p3, -0.1);
  },

  // 113. extraneous: core circle blocking stray external noise shapes outside its perimeter
  'extraneous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Core boundary circle
    ctx.fillStyle = '#def2f5'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 48 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawGear(ctx, cx, cy, 22 * p1, 8, p2 * 2, '#bae6fd', '#377997');
    // Outer exclusion ring
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.arc(cx, cy, 66 * p1, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    // Extraneous shapes bouncing away from the boundary
    const items = [[-132, -48, -1], [128, -42, 1], [-126, 44, -1], [130, 42, 1]];
    items.forEach(([ix, iy, dir], idx) => {
      const bounce = p2 < 0.5 ? lerp(0, 0.55, p2 * 2) : lerp(0.55, -0.15, (p2 - 0.5) * 2);
      const x = cx + ix * (1 - bounce * 0.45), y = cy + iy * (1 - bounce * 0.35);
      rrect(ctx, x - 14, y - 14, 28, 28, 6, '#e6e8f0', '#6d748b', 2);
      ctx.fillStyle = '#52566e'; ctx.font = '700 14px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(idx % 2 === 0 ? '?' : '~', x, y);
      if (p2 > 0.48) drawCross(ctx, x, y, 10, '#eb6b6f', 2.5);
    });
    drawStamp(ctx, cx, cy - 72, '题外无关', '#52566e', p3, -0.08);
  },

  // 114. debonair: dapper gentleman tipping a top hat & twirling a cane effortlessly under raindrops
  'debonair'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Gentle rain streaks missing him
    ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = 2;
    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const rx = cx + i * 42, ry = cy - 76 + ((t * 140 + i * 29) % 120);
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 6, ry + 14); ctx.stroke();
    }
    // Gentleman figure strolling smoothly
    const gx = cx + lerp(-48, 12, p2);
    drawPerson(ctx, gx, cy + 16, 1.15 * p1, '#377997', { leftArm: lerp(0.5, -0.9, p2), rightArm: 0.35, headFill: '#fff1c8' });
    // Red bow tie
    ctx.fillStyle = '#56a2bf';
    ctx.beginPath(); ctx.moveTo(gx, cy - 6); ctx.lineTo(gx - 9, cy - 11); ctx.lineTo(gx - 9, cy - 1); ctx.closePath();
    ctx.moveTo(gx, cy - 6); ctx.lineTo(gx + 9, cy - 11); ctx.lineTo(gx + 9, cy - 1); ctx.closePath(); ctx.fill();
    // Top hat tipping jauntily
    ctx.save(); ctx.translate(gx - 2, cy - 42 - Math.sin(p2 * Math.PI) * 14); ctx.rotate(lerp(0, -0.35, Math.sin(p2 * Math.PI)));
    rrect(ctx, -18, 0, 36, 5, 2, '#25283e');
    rrect(ctx, -12, -20, 24, 21, 3, '#31354c', '#56a2bf', 2);
    ctx.restore();
    // Twirling walking cane
    ctx.save(); ctx.translate(gx + 26, cy + 14); ctx.rotate(Math.sin(p2 * Math.PI * 3) * 0.45);
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 34); ctx.stroke();
    ctx.restore();
    drawSparkle(ctx, gx + 28, cy - 44, 10 * p2, '#79bfd5', p2 * 3);
    drawStamp(ctx, cx + 84, cy + 32, '风度翩翩', '#56a2bf', p3, -0.1);
  },

  // 115. rostrum: Roman speaker's podium decorated with bronze ship prow beak & radiating voice waves
  'rostrum'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Speaker stepping behind podium
    drawPerson(ctx, cx - 22, cy - 12, 0.92 * p1, '#31354c', { rightArm: lerp(0.4, -0.65, p2), leftArm: 0.7 });
    // Elevated oak/stone podium
    rrect(ctx, cx - 58, cy - 2, 72, 56, 5, '#fff1c8', '#ad6a33', 3);
    rrect(ctx, cx - 68, cy - 8, 92, 10, 4, '#ce8837', '#895533', 2);
    // Roman ship-prow beak (rostrum etymology) protruding from podium front
    ctx.fillStyle = '#ad6a33'; ctx.strokeStyle = '#714731'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 14, cy + 12); ctx.lineTo(cx + 52, cy + 20); ctx.lineTo(cx + 14, cy + 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Twin microphones on top
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 6, cy - 8); ctx.quadraticCurveTo(cx + 10, cy - 24, cx + 2, cy - 28); ctx.stroke();
    // Radiating speech waves across hall
    for (let i = 0; i < 3; i++) {
      const k = (p2 * 1.5 + i * 0.33) % 1;
      ctx.strokeStyle = `rgba(180,83,9,${(1 - k) * 0.85})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx + 16, cy - 34, 16 + k * 72, -0.55, 0.55); ctx.stroke();
    }
    drawStamp(ctx, cx + 88, cy + 30, '登台演说', '#ad6a33', p3, -0.1);
  },

  // 116. forestall: steel barrier dropping early to halt a rolling red hazard boulder before it hits a tower
  'forestall'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 48); ctx.lineTo(cx + 150, cy + 48); ctx.stroke();
    // Fragile tower on right
    rrect(ctx, cx + 82, cy - 34, 42, 82, 5, '#def2f5', '#468cae', 2.5);
    rrect(ctx, cx + 92, cy - 16, 22, 16, 2, '#bae6fd');
    // Teal barrier dropping preemptively BEFORE boulder reaches center
    const gateY = lerp(cy - 92, cy - 42, easeOut(seg(t, 0.22, 0.46)));
    rrect(ctx, cx + 8, gateY, 16, 90, 4, '#387e77', '#115e59', 2.5);
    // Rolling red hazard ball stopped cold at gate
    const bx = lerp(cx - 126, cx - 16, easeOut(seg(t, 0.26, 0.60)));
    ctx.save(); ctx.translate(bx, cy + 26); ctx.rotate(p2 * 5);
    ctx.fillStyle = '#eb6b6f'; ctx.strokeStyle = '#873448'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 21 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fecaca'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.stroke();
    ctx.restore();
    if (t > 0.58) drawSparkle(ctx, cx + 4, cy + 20, 12 * seg(t, 0.58, 0.72), '#14b8a6', 0.4);
    drawTag(ctx, cx + 16, cy - 68, '提前截停', '#387e77', '#fff', 12);
    drawStamp(ctx, cx - 72, cy - 46, '先发制止', '#387e77', p3, -0.12);
  },

  // 117. tempestuous: dark billowing storm clouds, flashing lightning, and pitching boat on violent waves
  'tempestuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Storm clouds gathering
    ctx.fillStyle = '#312e81';
    [[-64, -56, 28], [-22, -64, 34], [26, -58, 30], [66, -50, 24]].forEach(([ox, oy, r]) => {
      ctx.beginPath(); ctx.arc(cx + ox * p1, cy + oy, r * p1, 0, Math.PI * 2); ctx.fill();
    });
    // Jagged lightning flash during phase 2
    if (p2 > 0.15 && Math.sin(t * 28) > -0.3) {
      ctx.strokeStyle = '#f3cc64'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx + 8, cy - 40); ctx.lineTo(cx - 10, cy - 12); ctx.lineTo(cx + 10, cy - 8); ctx.lineTo(cx - 8, cy + 20); ctx.stroke();
    }
    // Slanted driving rain
    ctx.strokeStyle = 'rgba(99,102,241,0.55)'; ctx.lineWidth = 2;
    for (let i = -4; i <= 4; i++) {
      const rx = cx + i * 32, ry = cy - 32 + ((t * 180 + i * 23) % 76);
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 10, ry + 14); ctx.stroke();
    }
    // Pitching boat on turbulent waves
    const tilt = Math.sin(p2 * Math.PI * 5) * 0.32;
    ctx.save(); ctx.translate(cx - 18, cy + 30 + Math.cos(p2 * 12) * 8); ctx.rotate(tilt);
    ctx.fillStyle = '#7664bd'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.lineTo(16, 14); ctx.lineTo(-16, 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e0e7ff'; ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, -26); ctx.lineTo(18, -6); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Violent ocean wave crest
    ctx.strokeStyle = '#6a53a5'; ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = -140; x <= 140; x += 14) {
      const y = cy + 48 + Math.sin(x * 0.06 + t * 14) * 10;
      x === -140 ? ctx.moveTo(cx + x, y) : ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    drawStamp(ctx, cx + 82, cy - 8, '狂飙突进', '#7664bd', p3, -0.14);
  },

  // 118. onset: starting line bursting open with a crimson shockwave and three charging arrows
  'onset'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Vertical starting gate line on left
    ctx.strokeStyle = '#873448'; ctx.lineWidth = 4; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.moveTo(cx - 106, cy - 72); ctx.lineTo(cx - 106, cy + 56); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 106, cy - 80, 'T = 0', '#ce5463', '#fff', 11);
    // Shockwave rings bursting from origin
    for (let i = 0; i < 2; i++) {
      const r = lerp(6, 86, clamp01(p2 * 1.2 - i * 0.25));
      ctx.strokeStyle = `rgba(220,38,38,${Math.max(0, 0.7 - r / 100)})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - 106, cy - 6, r, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
    }
    // Three surging attack arrows launching forward
    [-34, -6, 22].forEach((oy, i) => {
      const len = lerp(18 * p1, 185 - Math.abs(i - 1) * 28, easeOut(seg(t, 0.28 + i * 0.05, 0.68)));
      drawArrow(ctx, cx - 100, cy + oy, cx - 100 + len, cy + oy, i === 1 ? '#ce5463' : '#f87171', i === 1 ? 5 : 3.5, 13);
    });
    drawStamp(ctx, cx + 74, cy + 36, '攻势初起', '#ce5463', p3, -0.12);
  },

  // 119. rarefy: glass cylinder with rising piston expanding dense gas dots into thin airy space
  'rarefy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glass cylinder
    rrect(ctx, cx - 76, cy - 72, 152, 128, 10, '#f0f9ff', '#79bfd5', 2.5);
    // Rising piston lid
    const lidY = lerp(cy + 8, cy - 58, p2);
    rrect(ctx, cx - 72, lidY, 144, 10, 4, '#468cae');
    ctx.strokeStyle = '#377997'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, lidY); ctx.lineTo(cx, lidY - 22); ctx.stroke();
    // Molecules spreading out and becoming sparser/lighter
    for (let i = 0; i < 16; i++) {
      const col = i % 4, row = Math.floor(i / 4);
      const px = cx - 48 + col * 32 + Math.sin(t * 6 + i) * (4 + p2 * 10);
      const py = lerp(cy + 44 - row * 8, lidY + 20 + row * 24, p2);
      ctx.fillStyle = `rgba(14,165,233,${lerp(0.95, 0.35, p2)})`;
      ctx.beginPath(); ctx.arc(px, py, lerp(6, 4, p2) * p1, 0, Math.PI * 2); ctx.fill();
    }
    drawArrow(ctx, cx + 102, cy + 22, cx + 102, cy - 42, '#468cae', 3, 9);
    drawStamp(ctx, cx - 96, cy - 42, '由密转稀', '#468cae', p3, -0.12);
  },

  // 120. nugatory: massive gold bar on a seesaw unmoved by a microscopic dust speck on the other end
  'nugatory'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Fulcrum triangle
    ctx.fillStyle = '#6d748b';
    ctx.beginPath(); ctx.moveTo(cx, cy + 20); ctx.lineTo(cx - 18, cy + 54); ctx.lineTo(cx + 18, cy + 54); ctx.closePath(); ctx.fill();
    // Heavily tilted plank (stays tilted left, completely unaffected)
    ctx.save(); ctx.translate(cx, cy + 20); ctx.rotate(-0.26);
    rrect(ctx, -124 * p1, -6, 248 * p1, 12, 4, '#ced5e2', '#6d748b', 2);
    // Heavy gold ingot on left end
    rrect(ctx, -112, -46, 62, 40, 6, '#edaa44', '#ad6a33', 2.5);
    ctx.fillStyle = '#fff'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('1000t', -81, -22);
    ctx.restore();
    // Tiny trivial speck dropping onto right end with zero effect
    const sy = lerp(cy - 78, cy - 22, easeOut(seg(t, 0.30, 0.58)));
    ctx.fillStyle = '#98a1b9';
    ctx.beginPath(); ctx.arc(cx + 96, sy, 3.5, 0, Math.PI * 2); ctx.fill();
    // Dashed magnifying callout around tiny speck
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.arc(cx + 96, sy, 14, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx + 96, cy - 58, '0.00g', '#98a1b9', '#fff', 11);
    drawStamp(ctx, cx + 56, cy + 36, '无足轻重', '#6d748b', p3, -0.1);
  },

  // 121. prescience: glowing violet eye projecting a light cone through a time veil to reveal a future eclipse
  'prescience'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Vision light beam sweeping rightward through curtain
    const beamX = lerp(cx - 80, cx + 118, p2);
    const g = ctx.createLinearGradient(cx - 95, cy, beamX, cy);
    g.addColorStop(0, 'rgba(124,58,237,0.38)'); g.addColorStop(1, 'rgba(124,58,237,0.03)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx - 95, cy - 4); ctx.lineTo(beamX, cy - 58); ctx.lineTo(beamX, cy + 50); ctx.closePath(); ctx.fill();
    // Misty time veil in center
    ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(cx - 8, cy - 72); ctx.lineTo(cx - 8, cy + 56); ctx.stroke(); ctx.setLineDash([]);
    // Eye on left
    ctx.save(); ctx.translate(cx - 102, cy - 4); ctx.scale(p1, p1);
    ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(0, -24, 30, 0); ctx.quadraticCurveTo(0, 24, -30, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#906bc1'; ctx.beginPath(); ctx.arc(2, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(5, -3, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Future event (crescent & star) illuminated on right
    const rev = seg(t, 0.45, 0.72);
    if (rev > 0.05) {
      ctx.save(); ctx.globalAlpha = rev;
      ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(cx + 82, cy - 8, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ede9fe'; ctx.beginPath(); ctx.arc(cx + 90, cy - 12, 20, 0, Math.PI * 2); ctx.fill();
      drawSparkle(ctx, cx + 52, cy - 34, 9, '#906bc1', p2 * 3);
      ctx.restore();
    }
    drawStamp(ctx, cx + 62, cy + 36, '先见之明', '#906bc1', p3, -0.1);
  },

  // 122. precursor: torch-bearing forerunner blazing a trail & lighting beacons for followers behind
  'precursor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Winding trail
    ctx.strokeStyle = '#bae6fd'; ctx.lineWidth = 5; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 40); ctx.quadraticCurveTo(cx, cy + 16, cx + 140, cy + 40); ctx.stroke(); ctx.setLineDash([]);
    // Beacons lighting up as forerunner passes
    [-64, 6, 76].forEach((bx, i) => {
      const lit = seg(t, 0.32 + i * 0.12, 0.44 + i * 0.12);
      ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + bx, cy + 34); ctx.lineTo(cx + bx, cy + 12); ctx.stroke();
      ctx.fillStyle = lit > 0.2 ? '#edaa44' : '#ced5e2';
      ctx.beginPath(); ctx.arc(cx + bx, cy + 8, 6 + lit * 3, 0, Math.PI * 2); ctx.fill();
    });
    // Forerunner sprinting ahead with torch
    const lx = cx + lerp(-40, 108, p2);
    drawPerson(ctx, lx, cy + 4, 1.0 * p1, '#468cae', { rightArm: -0.7, leftArm: 0.7, headFill: '#bae6fd' });
    drawSparkle(ctx, lx + 20, cy - 22, 11, '#edaa44', t * 6);
    // Followers trailing further back
    [-112, -82].forEach(fx => {
      drawPerson(ctx, cx + fx + p2 * 48, cy + 10, 0.78 * p1, '#6d748b', { headFill: '#e6e8f0' });
    });
    drawStamp(ctx, cx - 20, cy - 54, '开路先驱', '#468cae', p3, -0.1);
  },

  // 123. fracas: comic swirling brawl dust cloud with jagged shout bursts and flying chair
  'fracas'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    const shakeX = Math.sin(t * 48) * 5 * p2, shakeY = Math.cos(t * 42) * 4 * p2;
    // Swirling dust cloud in center
    ctx.save(); ctx.translate(cx + shakeX, cy + shakeY);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + p2 * 5;
      ctx.fillStyle = i % 2 === 0 ? '#ffe4df' : '#fecaca';
      ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 26 * p1, Math.sin(a) * 18 * p1, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Jagged starburst inside brawl
    ctx.fillStyle = '#eb6b6f';
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const r = i % 2 === 0 ? 34 * p2 : 16 * p2, a = (i * Math.PI) / 6 - p2 * 3;
      i === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
    // Flying exclamation symbols & tipped chair
    if (p2 > 0.15) {
      drawTag(ctx, cx - 88, cy - 42 - p2 * 10, '!@#', '#eb6b6f', '#fff', 13);
      drawTag(ctx, cx + 92, cy - 36 - p2 * 12, 'BAM!', '#ab3d52', '#fff', 12);
      ctx.save(); ctx.translate(cx + 88, cy + 32); ctx.rotate(lerp(0, 1.1, p2));
      ctx.strokeStyle = '#714731'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(-12, 16); ctx.moveTo(-12, 2); ctx.lineTo(12, 2); ctx.lineTo(12, 16); ctx.stroke();
      ctx.restore();
    }
    drawStamp(ctx, cx - 64, cy + 34, '喧闹混战', '#eb6b6f', p3, -0.14);
  },

  // 124. ebullient: bright orange flask boiling over with rising joyful bubbles and sparkles
  'ebullient'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Flame beneath flask
    ctx.fillStyle = '#e9874c';
    ctx.beginPath(); ctx.moveTo(cx - 16, cy + 62); ctx.quadraticCurveTo(cx, cy + 36 - Math.sin(t * 25) * 6, cx + 16, cy + 62); ctx.fill();
    // Round-bottomed boiling flask
    ctx.fillStyle = '#ffedd5'; ctx.strokeStyle = '#e9874c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy + 18, 36 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rrect(ctx, cx - 15, cy - 38, 30, 30, 4, '#ffedd5', '#e9874c', 3);
    // Bubbling orange liquid inside
    ctx.fillStyle = '#fb923c';
    ctx.beginPath(); ctx.arc(cx, cy + 20, 30 * p1, 0.1 * Math.PI, 0.9 * Math.PI); ctx.closePath(); ctx.fill();
    // Effervescent bubbles erupting up and outward
    for (let i = 0; i < 9; i++) {
      const k = clamp01(p2 * 1.4 - i * 0.08);
      if (k <= 0.01) continue;
      const bx = cx + Math.sin(i * 2.3) * (10 + k * 78);
      const by = lerp(cy - 18, cy - 82, k);
      ctx.fillStyle = i % 2 === 0 ? '#e9874c' : '#f3c65d';
      ctx.beginPath(); ctx.arc(bx, by, 5 + (i % 3) * 3, 0, Math.PI * 2); ctx.fill();
    }
    drawSparkle(ctx, cx - 76, cy - 48, 11 * p2, '#edaa44', p2 * 4);
    drawSparkle(ctx, cx + 78, cy - 42, 10 * p2, '#e9874c', -p2 * 4);
    drawStamp(ctx, cx + 82, cy + 26, '热情洋溢', '#e9874c', p3, -0.1);
  },

  // 125. disseminate: dandelion puff scattering winged seeds across a meadow that sprout shoots
  'disseminate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Ground line
    ctx.strokeStyle = '#86efac'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 54); ctx.lineTo(cx + 148, cy + 54); ctx.stroke();
    // Dandelion stem on left
    ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 96, cy + 54); ctx.quadraticCurveTo(cx - 102, cy + 12, cx - 90, cy - 18); ctx.stroke();
    ctx.fillStyle = '#dcfce7'; ctx.strokeStyle = '#5a9e68'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 90, cy - 22, 16 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 6 winged seeds drifting right in wind arcs & sprouting
    const targets = [[-22, 54], [24, 54], [68, 54], [112, 54], [4, 54], [92, 54]];
    targets.forEach(([tx, ty], i) => {
      const k = easeOut(seg(t, 0.28 + i * 0.05, 0.66 + i * 0.03));
      const sx = lerp(cx - 88, cx + tx, k);
      const sy = lerp(cy - 22, cy + ty - 6, k) - Math.sin(k * Math.PI) * (36 + (i % 3) * 14);
      ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy - 9); ctx.moveTo(sx - 5, sy - 11); ctx.lineTo(sx + 5, sy - 11); ctx.stroke();
      ctx.fillStyle = '#5a9e68'; ctx.beginPath(); ctx.arc(sx, sy, 3.5, 0, Math.PI * 2); ctx.fill();
      if (k > 0.85) {
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.ellipse(cx + tx - 5, cy + 48, 6, 3, -0.5, 0, Math.PI * 2); ctx.ellipse(cx + tx + 5, cy + 48, 6, 3, 0.5, 0, Math.PI * 2); ctx.fill();
      }
    });
    drawStamp(ctx, cx + 48, cy - 52, '广为传播', '#5a9e68', p3, -0.1);
  },

  // 126. sinew: braided crimson tendon fibers pulling taut to hoist a heavy iron weight
  'sinew'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left bone anchor & right weight block pulled closer as sinew flexes
    const pull = lerp(0, 34, p2);
    rrect(ctx, cx - 134, cy - 26, 28, 52, 10, '#f5f4f6', '#6d748b', 2.5);
    // Braided crimson tendon strands tightening & bulging in center
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = i % 2 === 0 ? '#ab3d52' : '#eb6b6f'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 106, cy + i * 7);
      ctx.quadraticCurveTo(cx - 16 - pull * 0.3, cy + i * (12 + p2 * 8), cx + 64 - pull, cy + i * 7);
      ctx.stroke();
    }
    // Heavy iron weight lifted/pulled
    const wx = cx + 64 - pull;
    rrect(ctx, wx, cy - 28, 54, 56, 8, '#41455d', '#25283e', 2.5);
    ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('500kg', wx + 27, cy + 5);
    // Kinetic tension sparks
    if (p2 > 0.35) {
      drawSparkle(ctx, cx - 28, cy - 36, 9 * p2, '#eb6b6f', p2 * 2);
      drawSparkle(ctx, cx - 28, cy + 36, 9 * p2, '#eb6b6f', -p2 * 2);
    }
    drawStamp(ctx, cx + 6, cy - 64, '筋骨之力', '#ab3d52', p3, -0.08);
  },

  // 127. chivalrous: gallant knight laying a royal-blue cloak over a puddle for another to cross
  'chivalrous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Rain puddle in middle
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy + 48, 54 * p1, 13 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Gallant knight bowing on left, extending royal blue cloak across puddle
    drawPerson(ctx, cx - 86, cy + 12, 1.05 * p1, '#3e659d', { rightArm: lerp(0.5, 0.1, p2), headFill: '#e0ecf7' });
    // Plume crest on knight's head
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 86, cy - 36, 12, Math.PI, Math.PI * 1.85); ctx.stroke();
    // Flowing cloak unfurling cleanly over puddle
    const cloakW = lerp(10, 96, easeOut(seg(t, 0.28, 0.56)));
    rrect(ctx, cx - 48, cy + 38, cloakW, 14, 6, '#3e659d', '#3b5684', 2);
    // Companion stepping across dry-shod
    const gx = cx + lerp(96, 18, easeInOut(seg(t, 0.46, 0.76)));
    drawPerson(ctx, gx, cy + 10, 1.0 * p1, '#be185d', { headFill: '#fce7f3' });
    drawSparkle(ctx, cx, cy - 12, 10 * p2, '#edaa44', p2 * 2);
    drawStamp(ctx, cx, cy - 62, '骑士风度', '#3e659d', p3, -0.08);
  },

  // 128. clarity: wiper sweeping away murky fog from a glass pane to reveal a sparkling diamond
  'clarity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glass window frame
    rrect(ctx, cx - 126, cy - 68, 252, 124, 12, '#e7f7f4', '#65b0b9', 3);
    // Crisp faceted diamond at center
    ctx.fillStyle = '#80cad2'; ctx.strokeStyle = '#4a929f'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx + 34, cy - 8); ctx.lineTo(cx, cy + 32); ctx.lineTo(cx - 34, cy - 8); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 34, cy - 8); ctx.lineTo(cx + 34, cy - 8); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx, cy + 32); ctx.stroke();
    // Frosted fog layer receding from left to right as wiper sweeps
    const sweepX = lerp(cx - 122, cx + 122, p2);
    if (sweepX < cx + 120) {
      rrect(ctx, sweepX, cy - 64, cx + 122 - sweepX, 116, 6, 'rgba(148,163,184,0.78)');
    }
    // Glowing cyan wiper bar
    ctx.strokeStyle = '#65b0b9'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sweepX, cy - 72); ctx.lineTo(sweepX, cy + 60); ctx.stroke();
    if (p2 > 0.55) {
      drawSparkle(ctx, cx - 44, cy - 32, 10 * p2, '#65b0b9', p2 * 3);
      drawSparkle(ctx, cx + 42, cy + 16, 8 * p2, '#4a929f', -p2 * 3);
    }
    drawStamp(ctx, cx + 76, cy - 42, '清晰透彻', '#65b0b9', p3, -0.1);
  },

  // 129. lackluster: center trophy losing its golden shine and turning flat dull grey
  'lackluster'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Shelf
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 135, cy + 52); ctx.lineTo(cx + 135, cy + 52); ctx.stroke();
    // Left & right bright stars (for contrast)
    [-92, 92].forEach(ox => {
      drawSparkle(ctx, cx + ox, cy - 4, 24 * p1, '#f3c65d', 0);
    });
    // Center gem/trophy dimming from gold to dull matte grey
    ctx.save(); ctx.translate(cx, cy); ctx.scale(p1, p1);
    ctx.fillStyle = p2 < 0.4 ? '#f3c65d' : '#9ca3af';
    ctx.strokeStyle = '#6B7280'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-26, -34); ctx.lineTo(26, -34); ctx.lineTo(18, 12); ctx.lineTo(-18, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, -6, 12, 12, 26, 2, '#9ca3af', '#6B7280', 2);
    rrect(ctx, -22, 38, 44, 10, 3, '#6B7280');
    ctx.restore();
    // Fading gleam & dust cloud settling
    const gleam = Math.max(0, 1 - p2 * 1.4);
    if (gleam > 0.05) drawSparkle(ctx, cx + 22, cy - 40, 12 * gleam, '#edaa44', 0.4);
    if (p2 > 0.45) {
      ctx.fillStyle = `rgba(107,114,128,${(p2 - 0.45) * 0.5})`;
      ctx.beginPath(); ctx.arc(cx - 14, cy - 38, 12, 0, Math.PI * 2); ctx.arc(cx + 10, cy - 42, 15, 0, Math.PI * 2); ctx.fill();
    }
    drawStamp(ctx, cx, cy - 66, '黯淡无光', '#6B7280', p3, -0.08);
  },

  // 130. coda: flowing musical staff with notes resolving into a purple coda symbol and finale barline
  'coda'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // 5-line musical staff
    ctx.strokeStyle = '#bea0db'; ctx.lineWidth = 1.6;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 146, cy + i * 11); ctx.lineTo(cx - 146 + 292 * p1, cy + i * 11); ctx.stroke();
    }
    // Musical notes progressing rightward
    const notes = [[-110, 10], [-72, -2], [-34, 8], [8, -10]];
    notes.forEach(([nx, ny], i) => {
      const k = easeBack(seg(t, 0.16 + i * 0.09, 0.34 + i * 0.09));
      if (k <= 0.02) return;
      ctx.fillStyle = '#9a71b8'; ctx.strokeStyle = '#9a71b8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(cx + nx, cy + ny, 7 * k, 5 * k, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + nx + 6, cy + ny); ctx.lineTo(cx + nx + 6, cy + ny - 26 * k); ctx.stroke();
    });
    // Coda symbol (crossed oval) & final double barline
    const ck = easeBack(seg(t, 0.50, 0.72));
    if (ck > 0.02) {
      ctx.save(); ctx.translate(cx + 76, cy - 2); ctx.scale(ck, ck);
      ctx.strokeStyle = '#855fa0'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 16, 22, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.moveTo(0, -30); ctx.lineTo(0, 30); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = '#654278'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + 124, cy - 22); ctx.lineTo(cx + 124, cy + 22); ctx.stroke();
      ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx + 134, cy - 22); ctx.lineTo(cx + 134, cy + 22); ctx.stroke();
    }
    drawStamp(ctx, cx - 56, cy - 58, '优雅终曲', '#9a71b8', p3, -0.1);
  },

  // 131. default: contract paper with overdue clock as debtor walks away leaving an unfulfilled void
  'default'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Formal contract sheet on left
    rrect(ctx, cx - 128, cy - 64, 114, 118, 8, '#fffdf9', '#98a1b9', 2.5);
    for (let i = 0; i < 4; i++) rrect(ctx, cx - 110, cy - 44 + i * 16, 78, 5, 2, '#ced5e2');
    // Unpaid / unsigned red box
    rrect(ctx, cx - 110, cy + 22, 78, 22, 4, '#ffe4df', '#ce5463', 2);
    if (p2 > 0.35) drawCross(ctx, cx - 71, cy + 33, 8 * seg(t, 0.35, 0.55), '#ce5463', 3);
    // Ticking deadline clock above
    ctx.fillStyle = '#fef2f2'; ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 20, cy - 56, 18 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 20, cy - 56); ctx.lineTo(cx - 20 + Math.cos(p2 * 6) * 11, cy - 56 + Math.sin(p2 * 6) * 11); ctx.stroke();
    // Person turning away and walking off right
    const px = cx + lerp(28, 116, p2);
    drawPerson(ctx, px, cy + 16, 1.0 * p1, '#6d748b', { leftArm: 0.7, rightArm: 0.4, headFill: '#e6e8f0' });
    drawTag(ctx, cx + 62, cy - 52, 'OVERDUE', '#ce5463', '#fff', 11);
    drawStamp(ctx, cx + 52, cy + 28, '履约违背', '#ce5463', p3, -0.12);
  },

  // 132. valiant: brave figure holding up a shining shield against roaring flames without flinching
  'valiant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Roaring flame tongues surging from right
    const flameX = cx + lerp(140, 26, p2);
    ctx.fillStyle = '#e9874c';
    ctx.beginPath(); ctx.moveTo(cx + 150, cy - 42); ctx.quadraticCurveTo(flameX + 20, cy - 18, flameX, cy);
    ctx.quadraticCurveTo(flameX + 24, cy + 24, cx + 150, cy + 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f3cc64';
    ctx.beginPath(); ctx.moveTo(cx + 150, cy - 22); ctx.quadraticCurveTo(flameX + 34, cy - 6, flameX + 18, cy + 2);
    ctx.quadraticCurveTo(flameX + 36, cy + 14, cx + 150, cy + 22); ctx.closePath(); ctx.fill();
    // Brave hero stepping forward on left
    const hx = cx + lerp(-94, -46, p1);
    drawPerson(ctx, hx, cy + 14, 1.12, '#9a3412', { rightArm: -0.1, leftArm: 0.8, headFill: '#fed7aa' });
    // Gleaming shield raised firmly blocking the flames
    ctx.fillStyle = '#d46c42'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(hx + 22, cy - 26); ctx.lineTo(hx + 52, cy - 18); ctx.lineTo(hx + 50, cy + 18);
    ctx.quadraticCurveTo(hx + 36, cy + 36, hx + 22, cy + 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawSparkle(ctx, hx + 52, cy - 2, 13 * p2, '#fde047', t * 5);
    drawStamp(ctx, cx - 58, cy - 58, '英勇无畏', '#d46c42', p3, -0.1);
  },

  // 133. deprecate: glowing trophy bar pushed down and shrunk by disapproving downward arrows
  'deprecate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Floor baseline
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 54); ctx.lineTo(cx + 120, cy + 54); ctx.stroke();
    // Proud pedestal bar shrinking downward under deprecation
    const bh = lerp(96 * p1, 30, p2);
    rrect(ctx, cx - 34, cy + 54 - bh, 68, bh, 6, p2 < 0.5 ? '#fda4af' : '#e6e8f0', '#BE123C', 2.5);
    // Crown/star on top shrinking and dimming
    const sc = lerp(1.1, 0.45, p2);
    drawSparkle(ctx, cx, cy + 54 - bh - 16, 16 * sc, '#edaa44', 0);
    // Twin downward red pressure arrows pushing it down
    const ay = lerp(cy - 86, cy - 16, p2);
    drawArrow(ctx, cx - 64, ay - 26, cx - 64, ay + 12, '#BE123C', 4, 11);
    drawArrow(ctx, cx + 64, ay - 26, cx + 64, ay + 12, '#BE123C', 4, 11);
    drawTag(ctx, cx, cy - 70, '贬低 · 轻视', '#BE123C', '#fff', 12);
    drawStamp(ctx, cx + 82, cy + 28, '贬低抑止', '#BE123C', p3, -0.12);
  },

  // 134. cliché: metal printing press block stamping identical worn phrase cards along a conveyor
  'cliché'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Conveyor belt
    rrect(ctx, cx - 146, cy + 36, 292, 16, 8, '#e7e5e4', '#736c70', 2);
    // Identical stamped cards sliding rightward
    for (let i = 0; i < 4; i++) {
      const k = seg(t, 0.12 + i * 0.14, 0.95);
      if (k <= 0.01) continue;
      const x = lerp(cx - 96, cx + 118, k);
      rrect(ctx, x - 24, cy + 4, 48, 30, 4, '#f5f5f4', '#736c70', 2);
      ctx.fillStyle = '#5c5355'; ctx.font = '700 10px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('BLAH', x, cy + 23);
    }
    // Mechanical lead-type stamp clacking up and down on left
    const pressY = cy - 42 + Math.abs(Math.sin(p2 * Math.PI * 4)) * 34;
    ctx.strokeStyle = '#5c5355'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(cx - 96, cy - 84); ctx.lineTo(cx - 96, pressY); ctx.stroke();
    rrect(ctx, cx - 126, pressY, 60, 18, 4, '#736c70', '#44403c', 2);
    drawTag(ctx, cx - 96, cy - 68, '套印', '#736c70', '#fff', 11);
    drawStamp(ctx, cx + 62, cy - 46, '陈词滥调', '#736c70', p3, -0.1);
  },

  // 135. mingle: two separate color groups weaving together into a lively blended social circle
  'mingle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Soft social halo in center
    ctx.fillStyle = `rgba(236,72,153,${0.12 * p2})`;
    ctx.beginPath(); ctx.arc(cx, cy, 68 * p2, 0, Math.PI * 2); ctx.fill();
    // 5 pink dots from left & 5 indigo dots from right weaving together
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + p2 * 2.4;
      const lx = lerp(cx - 115 + (i % 2) * 24, cx + Math.cos(a) * 34, p2);
      const ly = lerp(cy - 44 + i * 22, cy + Math.sin(a) * 30, p2);
      ctx.fillStyle = '#d8759c'; ctx.beginPath(); ctx.arc(lx, ly, 10 * p1, 0, Math.PI * 2); ctx.fill();
      const rx = lerp(cx + 115 - (i % 2) * 24, cx + Math.cos(a + 0.65) * 44, p2);
      const ry = lerp(cy - 44 + i * 22, cy + Math.sin(a + 0.65) * 36, p2);
      ctx.fillStyle = '#9983d4'; ctx.beginPath(); ctx.arc(rx, ry, 10 * p1, 0, Math.PI * 2); ctx.fill();
      if (p2 > 0.55) {
        ctx.strokeStyle = 'rgba(236,72,153,0.35)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
      }
    }
    drawStamp(ctx, cx, cy - 68, '融汇交际', '#d8759c', p3, -0.08);
  },

  // 136. prerogative: VIP velvet-rope lane where a glowing royal key holder passes straight through
  'prerogative'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Regular waiting lane (bottom) vs VIP lane (top)
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 12); ctx.lineTo(cx + 140, cy + 12); ctx.stroke(); ctx.setLineDash([]);
    // Waiting crowd behind closed rope on bottom lane
    [-112, -84, -56].forEach(ox => {
      ctx.fillStyle = '#98a1b9'; ctx.beginPath(); ctx.arc(cx + ox, cy + 36, 10 * p1, 0, Math.PI * 2); ctx.fill();
    });
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 26, cy + 20); ctx.lineTo(cx - 26, cy + 54); ctx.stroke();
    // Golden VIP gate opening on upper lane
    rrect(ctx, cx + 62, cy - 58, 14, 58, 4, '#edaa44', '#ad6a33', 2);
    const vipX = cx + lerp(-112, 108, p2);
    // VIP person with glowing purple badge
    drawPerson(ctx, vipX, cy - 20, 0.85 * p1, '#906bc1', { headFill: '#ede9fe' });
    drawSparkle(ctx, vipX, cy - 58, 10 * p2, '#edaa44', p2 * 3);
    drawTag(ctx, cx - 86, cy - 64, 'VIP 特权', '#906bc1', '#fff', 11);
    drawStamp(ctx, cx + 62, cy + 36, '专属特权', '#906bc1', p3, -0.1);
  },

  // 137. summon: central brass bell & wax-sealed scroll pulling four scattered figures inward
  'summon'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Concentric command rings radiating from center
    for (let i = 0; i < 3; i++) {
      const r = lerp(18, 118, (p2 * 1.4 + i * 0.33) % 1);
      ctx.strokeStyle = `rgba(3,105,161,${0.55 * (1 - r / 125)})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy - 4, r, 0, Math.PI * 2); ctx.stroke();
    }
    // Central official bell ringing
    ctx.save(); ctx.translate(cx, cy - 6); ctx.rotate(Math.sin(t * 28) * 0.16 * p2);
    ctx.fillStyle = '#377997'; ctx.strokeStyle = '#0c4a6e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, -6, 16 * p1, Math.PI, 0); ctx.lineTo(22 * p1, 16 * p1); ctx.lineTo(-22 * p1, 16 * p1); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Four scattered people converging toward center
    [[-132, -46], [132, -46], [-132, 42], [132, 42]].forEach(([sx, sy]) => {
      const px = cx + lerp(sx, sx * 0.42, p2), py = cy + lerp(sy, sy * 0.42, p2);
      ctx.fillStyle = '#468cae'; ctx.beginPath(); ctx.arc(px, py, 9 * p1, 0, Math.PI * 2); ctx.fill();
      drawArrow(ctx, cx + sx * 0.85, cy + sy * 0.85, px, py, 'rgba(3,105,161,0.45)', 2, 7);
    });
    drawStamp(ctx, cx, cy - 68, '正式传召', '#377997', p3, -0.08);
  },

  // 138. rampant: wild emerald ivy vines bursting out of a cracked pot and overrunning a fence
  'rampant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Wooden picket fence being overtaken
    for (let i = -3; i <= 3; i++) {
      rrect(ctx, cx + i * 38 - 7, cy - 6, 14, 62, 3, '#fff1c8', '#ad6a33', 1.8);
    }
    // Cracked pot at center bottom
    rrect(ctx, cx - 26, cy + 28, 52, 28, 5, '#ce8837', '#895533', 2.5);
    // Sprawling vines shooting out in 4 wild curves
    const dirs = [[-136, -54], [-72, -74], [76, -72], [138, -48]];
    dirs.forEach(([dx, dy], i) => {
      const k = easeOut(seg(t, 0.22 + i * 0.05, 0.72));
      const ex = cx + dx * k, ey = cy + 24 + dy * k;
      ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy + 26); ctx.quadraticCurveTo(cx + dx * 0.4 * k, cy - 20, ex, ey); ctx.stroke();
      // Rapid leafy shoots along vine
      for (let j = 1; j <= 3; j++) {
        const lk = (j / 3) * k;
        const lx = cx + dx * lk, ly = cy + 24 + dy * lk;
        ctx.fillStyle = j % 2 === 0 ? '#22c55e' : '#5a9e68';
        ctx.beginPath(); ctx.ellipse(lx, ly, 10 * p1, 5 * p1, (i < 2 ? -0.6 : 0.6), 0, Math.PI * 2); ctx.fill();
      }
    });
    drawStamp(ctx, cx, cy - 66, '肆意猖獗', '#4f8658', p3, -0.1);
  },

  // 139. redoubtable: imposing fortress tower with crimson aura causing challengers to pause in awe
  'redoubtable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Imposing crimson aura behind fortress
    const g = ctx.createRadialGradient(cx, cy - 10, 14, cx, cy - 10, 96 * p2);
    g.addColorStop(0, `rgba(153,27,27,${0.36 * p2})`); g.addColorStop(1, 'rgba(153,27,27,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 10, 96 * p2, 0, Math.PI * 2); ctx.fill();
    // Tower rising tall
    const th = lerp(24, 114, p1);
    rrect(ctx, cx - 34, cy + 56 - th, 68, th, 4, '#ffe4df', '#873448', 3);
    // Battlements on top
    for (let i = -28; i <= 20; i += 24) rrect(ctx, cx + i, cy + 44 - th, 14, 14, 2, '#873448');
    // Shield emblem on tower
    ctx.fillStyle = '#873448'; ctx.beginPath(); ctx.arc(cx, cy + 12, 12 * p1, 0, Math.PI * 2); ctx.fill();
    // Two challengers halting at respectful distance & backing slightly
    const dist = lerp(74, 108, p2);
    drawPerson(ctx, cx - dist, cy + 22, 0.85 * p1, '#52566e', { rightArm: -0.6, headFill: '#e6e8f0' });
    drawPerson(ctx, cx + dist, cy + 22, 0.85 * p1, '#52566e', { leftArm: -0.6, headFill: '#e6e8f0' });
    drawStamp(ctx, cx, cy - 72, '威名赫赫', '#873448', p3, -0.08);
  },

  // 140. preach: golden sunbeam arch over a wooden pulpit with speaker addressing seated listeners
  'preach'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Warm golden light beam streaming from stained-glass arch above
    const g = ctx.createLinearGradient(cx - 50, cy - 84, cx - 50, cy + 50);
    g.addColorStop(0, `rgba(251,191,36,${0.45 * p2})`); g.addColorStop(1, 'rgba(251,191,36,0.02)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx - 88, cy - 84); ctx.lineTo(cx - 12, cy - 84); ctx.lineTo(cx + 18, cy + 54); ctx.lineTo(cx - 118, cy + 54); ctx.closePath(); ctx.fill();
    // Preacher behind pulpit (left)
    drawPerson(ctx, cx - 56, cy - 4, 0.92 * p1, '#895533', { rightArm: lerp(0.3, -0.7, p2), leftArm: -0.4 });
    rrect(ctx, cx - 82, cy + 4, 52, 50, 5, '#fff1c8', '#ce8837', 2.5);
    // Open book on pulpit
    rrect(ctx, cx - 72, cy - 4, 32, 10, 2, '#fff', '#ad6a33', 1.8);
    // Golden sermon waves reaching seated listeners on right
    for (let i = 0; i < 3; i++) {
      const k = (p2 * 1.4 + i * 0.3) % 1;
      ctx.strokeStyle = `rgba(217,119,6,${(1 - k) * 0.85})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx - 24, cy - 22, 14 + k * 66, -0.45, 0.55); ctx.stroke();
    }
    [42, 76, 110].forEach(lx => {
      ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(cx + lx, cy + 28, 9 * p1, 0, Math.PI * 2); ctx.fill();
      rrect(ctx, cx + lx - 10, cy + 38, 20, 16, 4, '#fde68a', '#ce8837', 1.5);
    });
    drawStamp(ctx, cx + 68, cy - 48, '宣讲布道', '#ce8837', p3, -0.1);
  },

  // 141. penchant: tilted heart-needle leaning irresistibly toward a glowing magenta magnet
  'penchant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glowing attraction magnet on right
    ctx.save(); ctx.translate(cx + 96, cy - 8); ctx.scale(p1, p1);
    ctx.strokeStyle = '#bc578a'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 24, -Math.PI * 0.5, Math.PI * 0.5, true); ctx.stroke();
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(-4, -24); ctx.lineTo(10, -24); ctx.moveTo(-4, 24); ctx.lineTo(10, 24); ctx.stroke();
    ctx.restore();
    // Magnetic pull arcs
    for (let i = 0; i < 3; i++) {
      const k = (p2 * 1.5 + i * 0.33) % 1;
      ctx.strokeStyle = `rgba(219,39,119,${0.6 * (1 - k)})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + 82, cy - 8, 24 + k * 56, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke();
    }
    // Pivoting person/needle on left leaning strongly toward magnet (pencher = lean)
    ctx.save(); ctx.translate(cx - 42, cy + 50); ctx.rotate(lerp(0, 0.56, p2));
    ctx.strokeStyle = '#be185d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -82 * p1); ctx.stroke();
    // Heart head at tip
    ctx.fillStyle = '#bc578a';
    ctx.beginPath(); ctx.arc(-6, -86, 8, 0, Math.PI * 2); ctx.arc(6, -86, 8, 0, Math.PI * 2);
    ctx.moveTo(-13, -82); ctx.lineTo(0, -68); ctx.lineTo(13, -82); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#52566e'; ctx.beginPath(); ctx.arc(cx - 42, cy + 50, 7, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx - 64, cy - 58, '心向迷恋', '#bc578a', p3, -0.1);
  },

  // 142. surreptitious: cloaked figure tiptoeing behind a brick corner away from a sweeping flashlight cone
  'surreptitious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Night alley backdrop
    rrect(ctx, cx - 148, cy - 72, 296, 130, 12, '#31354c', '#41455d', 2);
    // Sweeping spotlight cone from top-left swinging away
    const beamAng = lerp(0.55, -0.22, p2);
    ctx.save(); ctx.translate(cx - 126, cy - 60); ctx.rotate(beamAng);
    const g = ctx.createLinearGradient(0, 0, 180, 0);
    g.addColorStop(0, 'rgba(253,224,71,0.45)'); g.addColorStop(1, 'rgba(253,224,71,0.02)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(185, -36); ctx.lineTo(185, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Brick wall corner hiding the sneaky figure
    rrect(ctx, cx + 18, cy - 20, 42, 74, 4, '#52566e', '#6d748b', 2);
    // Tiptoeing figure slipping secret envelope behind wall
    const sx = cx + lerp(76, 108, p2);
    drawPerson(ctx, sx, cy + 16, 0.92 * p1, '#ced5e2', { leftArm: 0.9, rightArm: 0.2, headFill: '#98a1b9' });
    rrect(ctx, sx + 12, cy + 2, 18, 12, 2, '#fef08a', '#eab308', 1.5);
    drawTag(ctx, cx - 72, cy + 36, 'SHH...', '#41455d', '#e6e8f0', 11);
    drawStamp(ctx, cx + 52, cy - 48, '偷偷摸摸', '#41455d', p3, -0.1);
  },

  // 143. crucial: bold X-shaped crossroads where locking the central crimson keystone lights up the path
  'crucial'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Bold X crossroads (crux etymology)
    ctx.strokeStyle = p2 > 0.55 ? '#fda4af' : '#ced5e2'; ctx.lineWidth = 20; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 108, cy - 58); ctx.lineTo(cx + 108, cy + 54);
    ctx.moveTo(cx - 108, cy + 54); ctx.lineTo(cx + 108, cy - 58); ctx.stroke();
    // Center glowing dashed road lines
    ctx.strokeStyle = '#fffdf9'; ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(cx - 102, cy - 54); ctx.lineTo(cx + 102, cy + 50);
    ctx.moveTo(cx - 102, cy + 50); ctx.lineTo(cx + 102, cy - 54); ctx.stroke(); ctx.setLineDash([]);
    // Crimson keystone dropping cleanly into exact intersection
    const ky = lerp(cy - 86, cy - 2, easeBack(seg(t, 0.28, 0.62)));
    ctx.save(); ctx.translate(cx, ky); ctx.rotate(Math.PI / 4);
    rrect(ctx, -18, -18, 36, 36, 5, '#c24f72', '#881337', 3);
    ctx.restore();
    // Radiating pulse once locked in
    if (p2 > 0.55) {
      const k = seg(t, 0.55, 0.85);
      ctx.strokeStyle = `rgba(225,29,72,${1 - k})`; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(cx, cy - 2, 24 + k * 64, 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, cx, cy - 2, 12, '#fff', p2 * 3);
    }
    drawStamp(ctx, cx + 82, cy - 56, '决定关键', '#c24f72', p3, -0.1);
  },

  // 144. carp: tiny nitpicking beak pecking relentlessly at one microscopic speck on a spotless canvas
  'carp'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Spotless framed artwork on left
    rrect(ctx, cx - 134, cy - 58, 126, 108, 8, '#fffdf9', '#ced5e2', 3);
    // One microscopic speck on the canvas
    ctx.fillStyle = '#52566e'; ctx.beginPath(); ctx.arc(cx - 28, cy - 6, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#d46c42'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.arc(cx - 28, cy - 6, 12 * p1, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    // Pecking bird head bobbing repeatedly at the tiny speck
    const peck = Math.abs(Math.sin(p2 * Math.PI * 6));
    const bx = cx + 44 - peck * 46, by = cy - 6 + peck * 4;
    ctx.fillStyle = '#fdba74'; ctx.strokeStyle = '#d46c42'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx + 26, by, 20 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Sharp pecking beak
    ctx.fillStyle = '#d46c42';
    ctx.beginPath(); ctx.moveTo(bx + 8, by - 7); ctx.lineTo(bx - 16, by); ctx.lineTo(bx + 8, by + 7); ctx.closePath(); ctx.fill();
    // Angry eye
    ctx.fillStyle = '#31354c'; ctx.beginPath(); ctx.arc(bx + 20, by - 5, 3, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.2) drawTag(ctx, cx + 88, cy - 48 - peck * 6, '挑刺?!', '#d46c42', '#fff', 12);
    drawStamp(ctx, cx + 68, cy + 36, '吹毛求疵', '#d46c42', p3, -0.1);
  },

  // 145. catastrophe: rising golden trajectory suddenly snapping straight down into a jagged crimson chasm
  'catastrophe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Grid frame
    ctx.strokeStyle = '#e6e8f0'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 52); ctx.lineTo(cx + 140, cy + 52);
    ctx.moveTo(cx - 140, cy - 64); ctx.lineTo(cx - 140, cy + 52); ctx.stroke();
    // Rising path (phase 1) then sudden catastrophic plunge (phase 2: cata = down, strophe = turn)
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 28); ctx.lineTo(cx - 134 + 126 * p1, cy + 28 - 76 * p1); ctx.stroke();
    if (p2 > 0.02) {
      const ex = lerp(cx - 8, cx + 86, p2), ey = lerp(cy - 48, cy + 54, p2 * p2);
      ctx.strokeStyle = '#ab3d52'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 8, cy - 48); ctx.lineTo(ex, ey); ctx.stroke();
      // Shattering debris blocks at impact
      if (p2 > 0.7) {
        const k = seg(t, 0.60, 0.85);
        [[-22, -16], [18, -22], [30, -8]].forEach(([dx, dy]) => {
          rrect(ctx, cx + 86 + dx * k, cy + 48 + dy * k, 10, 10, 2, '#eb6b6f');
        });
      }
    }
    // Snap/fracture flash at peak
    if (p2 > 0.05) drawSparkle(ctx, cx - 8, cy - 48, 12 * Math.min(1, p2 * 2), '#ce5463', 0.4);
    drawStamp(ctx, cx - 64, cy - 52, '灭顶之灾', '#ab3d52', p3, -0.12);
  },

  // 146. oust: firm red ejecting piston pushing a seated official cleanly off a podium chair
  'oust'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Executive chair on raised dais
    rrect(ctx, cx - 54, cy + 44, 108, 14, 4, '#e6e8f0', '#6d748b', 2);
    rrect(ctx, cx - 22, cy - 12, 44, 42, 6, '#fef2f2', '#873448', 2.5);
    rrect(ctx, cx - 26, cy + 26, 52, 10, 4, '#873448');
    // Red spring/arrow pushing from left
    const pushX = lerp(cx - 134, cx - 28, easeOut(seg(t, 0.28, 0.58)));
    drawArrow(ctx, cx - 144, cy + 4, pushX, cy + 4, '#ce5463', 5, 13);
    // Seated figure ejected cleanly rightward & tilting out
    const ox = cx + lerp(0, 118, easeInOut(seg(t, 0.38, 0.76)));
    const oy = cy + 6 - Math.sin(seg(t, 0.38, 0.76) * Math.PI) * 28;
    ctx.save(); ctx.translate(ox, oy); ctx.rotate(lerp(0, 0.45, seg(t, 0.38, 0.76)));
    drawPerson(ctx, 0, 0, 0.92 * p1, '#52566e', { leftArm: -0.7, rightArm: -0.5, headFill: '#fecaca' });
    ctx.restore();
    drawTag(ctx, cx + 110, cy - 56, 'EXIT →', '#ce5463', '#fff', 11);
    drawStamp(ctx, cx - 68, cy - 52, '罢免驱逐', '#ce5463', p3, -0.12);
  },

  // 147. immutable: carved navy granite monolith engraved with A=A standing unmoved against wind & time
  'immutable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Sweeping wind/change lines deflected around monolith
    ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 2.5;
    for (let i = -1; i <= 1; i++) {
      const wx = cx - 145 + ((t * 220 + i * 40) % 90);
      ctx.beginPath(); ctx.moveTo(wx, cy + i * 26); ctx.lineTo(wx + 28, cy + i * 26); ctx.stroke();
    }
    // Solid granite monolith in center (zero wobble, rock solid)
    rrect(ctx, cx - 44, cy - 58, 88, 114, 8, '#1E3A8A', '#25283e', 3);
    rrect(ctx, cx - 34, cy - 46, 68, 90, 4, '#3b5684', '#60a5fa', 1.5);
    ctx.fillStyle = '#fffdf9'; ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('A = A', cx, cy - 2);
    // Fast-spinning clock on right showing eras passing without changing the stone
    ctx.fillStyle = '#eff6ff'; ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx + 98, cy - 16, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 98, cy - 16); ctx.lineTo(cx + 98 + Math.cos(t * 14) * 15, cy - 16 + Math.sin(t * 14) * 15); ctx.stroke();
    drawStamp(ctx, cx - 86, cy - 54, '恒常不变', '#1E3A8A', p3, -0.1);
  },

  // 148. hoary: ancient gnarled oak & weathered tablet gradually frosted in silver-white rime
  'hoary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Ancient gnarled oak trunk & branches
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 26, cy + 56); ctx.quadraticCurveTo(cx - 32, cy + 12, cx - 20, cy - 22); ctx.stroke();
    // Crown transitioning from slate to hoary silver-white frost
    const crownCol = p2 > 0.4 ? '#e6e8f0' : '#98a1b9';
    [[-54, -28, 28], [-16, -44, 34], [22, -26, 26]].forEach(([ox, oy, r]) => {
      ctx.fillStyle = crownCol; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + ox, cy + oy, r * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Ancient stone tablet on right
    rrect(ctx, cx + 52, cy + 2, 54, 54, 8, '#f5f4f6', '#6d748b', 2.5);
    ctx.fillStyle = '#6d748b'; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('1000y', cx + 79, cy + 32);
    // Gentle falling frost flakes
    ctx.fillStyle = '#ced5e2';
    for (let i = 0; i < 8; i++) {
      const fx = cx - 120 + i * 34, fy = cy - 72 + ((t * 90 + i * 27) % 124);
      ctx.beginPath(); ctx.arc(fx, fy, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    drawStamp(ctx, cx + 74, cy - 48, '古旧沧桑', '#6d748b', p3, -0.1);
  },

  // 149. entrap: shiny golden bait coin luring a figure inside a propped purple cage that snaps shut
  'entrap'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 142, cy + 54); ctx.lineTo(cx + 142, cy + 54); ctx.stroke();
    // Shiny golden lure coin in trap zone
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 18, cy + 44, 9 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawSparkle(ctx, cx + 18, cy + 26, 8, '#edaa44', t * 5);
    // Target figure walking in to grab bait
    const px = lerp(cx - 110, cx - 2, easeOut(seg(t, 0.16, 0.54)));
    drawPerson(ctx, px, cy + 20, 0.92 * p1, '#52566e', { rightArm: 0.2, headFill: '#f3e8ff' });
    // Purple cage snapping cleanly down once figure enters
    const snap = easeBack(seg(t, 0.52, 0.72));
    const cageY = lerp(cy - 68, cy - 20, snap);
    ctx.save(); ctx.translate(cx + 6, cageY); ctx.rotate(lerp(-0.22, 0, snap));
    rrect(ctx, -46, 0, 92, 74, 8, 'rgba(147,51,234,0.14)', '#9a71b8', 3);
    for (let i = -24; i <= 24; i += 24) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 74); ctx.stroke();
    }
    ctx.restore();
    drawStamp(ctx, cx + 88, cy - 48, '设局诱骗', '#9a71b8', p3, -0.12);
  },

  // 150. temperate: semicircular dial with icy & fiery extremes while needle settles calmly in teal center
  'temperate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    const R = 76 * p1, baseY = cy + 38;
    // Semicircular gauge arcs: icy blue left, calm teal center, fiery red right
    ctx.lineWidth = 18; ctx.lineCap = 'butt';
    ctx.strokeStyle = '#79bfd5'; ctx.beginPath(); ctx.arc(cx, baseY, R, Math.PI, Math.PI * 1.32); ctx.stroke();
    ctx.strokeStyle = '#0D9488'; ctx.beginPath(); ctx.arc(cx, baseY, R, Math.PI * 1.32, Math.PI * 1.68); ctx.stroke();
    ctx.strokeStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(cx, baseY, R, Math.PI * 1.68, Math.PI * 2); ctx.stroke();
    // Labels for extremes vs moderate center
    drawTag(ctx, cx - 108, cy + 28, '过冷', '#468cae', '#fff', 11);
    drawTag(ctx, cx + 108, cy + 28, '过激', '#ce5463', '#fff', 11);
    // Damped needle swinging from extremes and settling smoothly at straight up (-PI/2)
    const swing = Math.sin(p2 * Math.PI * 3.5) * 1.15 * (1 - p2);
    const ang = -Math.PI / 2 + swing;
    ctx.strokeStyle = '#25283e'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, baseY); ctx.lineTo(cx + Math.cos(ang) * (R - 10), baseY + Math.sin(ang) * (R - 10)); ctx.stroke();
    ctx.fillStyle = '#0D9488'; ctx.beginPath(); ctx.arc(cx, baseY, 9, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.75) drawSparkle(ctx, cx, baseY - R - 14, 10 * seg(t, 0.75, 0.92), '#0D9488', 0);
    drawStamp(ctx, cx, cy - 64, '有度有节', '#0D9488', p3, -0.06);
  }
});
