const SCENES = {
  // 1. puerile: adult in suit putting on paper crown & stacking ABC blocks
  puerile(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.28));
    const p2 = easeInOut(seg(t, 0.28, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Floor line
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w * 0.15, cy + 56); ctx.lineTo(w * 0.85, cy + 56); ctx.stroke();

    // Adult figure on left
    const ax = cx - 95;
    drawPerson(ctx, ax, cy + 18, 1.15, '#1e293b', { rightArm: lerp(0.5, -0.4, p2) });
    // Suit tie
    ctx.fillStyle = '#4f46e5';
    ctx.beginPath(); ctx.moveTo(ax, cy - 4); ctx.lineTo(ax - 5, cy + 16); ctx.lineTo(ax, cy + 23); ctx.lineTo(ax + 5, cy + 16); ctx.closePath(); ctx.fill();

    // Crooked paper crown dropping onto adult's head
    const crownY = lerp(cy - 110, cy - 41, easeBack(seg(t, 0.25, 0.52)));
    ctx.save();
    ctx.translate(ax + 3, crownY);
    ctx.rotate(0.18 * p2);
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, 6); ctx.lineTo(-16, -10); ctx.lineTo(-6, -2); ctx.lineTo(0, -14); ctx.lineTo(6, -2); ctx.lineTo(16, -10); ctx.lineTo(14, 6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // ABC toy blocks stacking on right
    const blocks = [
      { ch: 'A', x: cx + 30, y: cy + 36, c: '#f87171', s: seg(t, 0.30, 0.45) },
      { ch: 'B', x: cx + 74, y: cy + 36, c: '#60a5fa', s: seg(t, 0.42, 0.57) },
      { ch: 'C', x: cx + 52, y: cy - 4, c: '#34d399', s: seg(t, 0.54, 0.70) }
    ];
    blocks.forEach(b => {
      const k = easeBack(b.s);
      if (k <= 0.01) return;
      ctx.save();
      ctx.translate(b.x, lerp(b.y - 50, b.y, k));
      rrect(ctx, -18, -18, 36, 36, 6, b.c, '#1e293b', 2);
      ctx.fillStyle = '#fff'; ctx.font = '800 18px Inter, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(b.ch, 0, 1);
      ctx.restore();
    });

    if (p1 > 0.1) drawTag(ctx, ax, cy - 75, 'puer = 男孩', '#d97706', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 100, cy - 60, '幼稚 · 不成熟', '#d97706', p3);
  },

  // 2. enthrall: magic glowing swirl captivating a viewer
  enthrall(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const p2 = easeInOut(seg(t, 0.25, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Magic orb on left
    const ox = cx - 95;
    for (let i = 4; i >= 1; i--) {
      const r = 18 + i * 16 + Math.sin(t * 14 + i) * 4;
      ctx.strokeStyle = `rgba(124, 58, 237, ${0.15 + (5 - i) * 0.14})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(ox, cy, r, t * 5 + i, t * 5 + i + Math.PI * 1.4);
      ctx.stroke();
    }
    const g = ctx.createRadialGradient(ox, cy, 4, ox, cy, 26);
    g.addColorStop(0, '#fef08a'); g.addColorStop(0.6, '#a855f7'); g.addColorStop(1, '#4f46e5');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(ox, cy, 24, 0, Math.PI * 2); ctx.fill();

    // Captivated person pulled closer
    const px = lerp(cx + 125, cx + 45, p2);
    // Magic tether beam
    ctx.save();
    ctx.strokeStyle = 'rgba(168, 85, 247, 0.55)';
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -t * 60;
    ctx.beginPath(); ctx.moveTo(ox + 26, cy); ctx.lineTo(px - 20, cy - 12); ctx.stroke();
    ctx.restore();

    drawPerson(ctx, px, cy + 16, 1.15, '#312e81', { leftArm: -0.9, rightArm: 0.2 });
    // Starry eyes
    drawSparkle(ctx, px - 5, cy - 22, 5, '#f59e0b', t * 6);
    drawSparkle(ctx, px + 5, cy - 22, 5, '#f59e0b', -t * 6);
    drawSparkle(ctx, ox + 40, cy - 42, 9, '#a855f7', t * 4);
    drawSparkle(ctx, cx, cy + 44, 7, '#f59e0b', -t * 5);

    drawTag(ctx, ox, cy + 68, '魔咒吸引', '#7c3aed', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 95, cy - 66, '迷住 · 俘获心神', '#7c3aed', p3);
  },

  // 3. emboss: flat gold sheet pressed upward into 3D raised relief
  emboss(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.50;
    const press = easeInOut(seg(t, 0.28, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Flat metal plate in perspective
    ctx.save();
    rrect(ctx, cx - 130, cy - 28, 260, 76, 14, '#fef3c7', '#d97706', 3);

    // Rising piston arrow from beneath
    const py = lerp(cy + 82, cy + 48, press);
    drawArrow(ctx, cx, py + 24, cx, py - 4, '#059669', 4, 10);

    // Embossed 3D emblem popping up
    const lift = press * 18;
    // Shadow underneath
    if (press > 0.05) {
      ctx.fillStyle = `rgba(180, 83, 9, ${0.28 * press})`;
      ctx.beginPath(); ctx.ellipse(cx, cy + 14, 54, 16, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Raised 3D boss
    const grd = ctx.createLinearGradient(cx - 48, cy - 10 - lift, cx + 48, cy + 20 - lift);
    grd.addColorStop(0, '#fde68a'); grd.addColorStop(0.5, '#f59e0b'); grd.addColorStop(1, '#b45309');
    rrect(ctx, cx - 54, cy - 14 - lift, 108, 44, 22, grd, '#92400e', 2.5);
    ctx.fillStyle = '#fffbeb';
    ctx.font = '800 17px Inter, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('★ BOSS', cx, cy + 8 - lift);
    ctx.restore();

    drawTag(ctx, cx, cy - 72, 'em(使) + boss(凸起) → 立体浮雕', '#059669', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 110, cy - 35, '浮雕装饰', '#d97706', p3);
  },

  // 4. supercilious: arched eyebrow looking down diagonal sightline
  supercilious(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const arch = easeInOut(seg(t, 0.25, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Big aristocratic face on left
    const fx = cx - 80, fy = cy - 10;
    ctx.save();
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(fx, fy, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Eyes looking down-right
    ctx.fillStyle = '#0f172a';
    ctx.beginPath(); ctx.arc(fx - 13, fy + 2, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(fx + 17, fy + 2, 4.5, 0, Math.PI * 2); ctx.fill();
    // Smug mouth
    ctx.beginPath(); ctx.moveTo(fx - 10, fy + 22); ctx.quadraticCurveTo(fx + 6, fy + 16, fx + 18, fy + 20); ctx.stroke();
    // Arched super-eyebrow!
    const lift = arch * 20;
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(fx - 26, fy - 14);
    ctx.quadraticCurveTo(fx - 12, fy - 24 - lift * 0.5, fx - 2, fy - 14);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(fx + 4, fy - 14);
    ctx.quadraticCurveTo(fx + 18, fy - 26 - lift, fx + 32, fy - 12 - lift * 0.4);
    ctx.stroke();
    ctx.restore();

    // Upward arrow next to eyebrow
    if (arch > 0.1) drawArrow(ctx, fx + 44, fy - 10, fx + 44, fy - 42, '#4f46e5', 3, 9);

    // Diagonal looking-down sightline to tiny person on right
    const tx = cx + 115, ty = cy + 44;
    ctx.save();
    ctx.strokeStyle = '#6366f1'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(fx + 22, fy + 6); ctx.lineTo(lerp(fx + 22, tx - 14, arch), lerp(fy + 6, ty - 24, arch)); ctx.stroke();
    ctx.restore();
    drawPerson(ctx, tx, ty, 0.65, '#64748b');

    drawTag(ctx, fx, fy - 72, 'super(上) + cilium(眉)', '#4f46e5', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 52, '高傲 · 傲慢', '#4f46e5', p3);
  },

  // 5. sparing: eyedropper releasing single careful drops into cup
  sparing(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = seg(t, 0.22, 0.75);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Dropper at top
    rrect(ctx, cx - 14, cy - 92, 28, 30, 12, '#059669');
    rrect(ctx, cx - 7, cy - 64, 14, 34, 4, '#e2e8f0', '#475569', 2);
    // Single slow falling drop
    const dropPhase = (p2 * 2.5) % 1;
    if (p2 > 0 && p2 < 1) {
      const dy = lerp(cy - 24, cy + 40, dropPhase);
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.moveTo(cx, dy - 10);
      ctx.quadraticCurveTo(cx + 8, dy + 2, cx, dy + 8);
      ctx.quadraticCurveTo(cx - 8, dy + 2, cx, dy - 10);
      ctx.fill();
    }
    // Cup below with tiny water level
    const fillH = 8 + p2 * 16;
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(cx - 42, cy + 56 - fillH, 84, fillH);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 44, cy + 4); ctx.lineTo(cx - 44, cy + 58); ctx.lineTo(cx + 44, cy + 58); ctx.lineTo(cx + 44, cy + 4); ctx.stroke();

    drawTag(ctx, cx - 118, cy - 10, '一滴一滴省着用', '#059669', '#fff', 13);
    drawTag(ctx, cx + 112, cy + 32, '水量很少 (不足)', '#64748b', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 48, '节俭 · 缺乏', '#059669', p3);
  },

  // 6. vigorous: strong ECG heartbeat + charging battery to 100%
  vigorous(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = easeOut(seg(t, 0.2, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // ECG pulse line
    ctx.save();
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
    ctx.beginPath();
    const startX = cx - 165, endX = cx + 15;
    const drawEnd = lerp(startX, endX, clamp01(t * 1.4));
    for (let x = startX; x <= drawEnd; x += 3) {
      const rel = (x - startX) / (endX - startX);
      let y = cy + 8;
      if (rel > 0.25 && rel < 0.35) y -= Math.sin((rel - 0.25) / 0.1 * Math.PI) * 52;
      else if (rel >= 0.35 && rel < 0.42) y += Math.sin((rel - 0.35) / 0.07 * Math.PI) * 26;
      else if (rel > 0.65 && rel < 0.75) y -= Math.sin((rel - 0.65) / 0.1 * Math.PI) * 58;
      else if (rel >= 0.75 && rel < 0.82) y += Math.sin((rel - 0.75) / 0.07 * Math.PI) * 24;
      if (x === startX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Battery charging on right
    const bx = cx + 80, by = cy - 42;
    rrect(ctx, bx - 12, by - 10, 24, 10, 3, '#334155');
    rrect(ctx, bx - 32, by, 64, 96, 10, '#fff', '#1e293b', 3.5);
    const pct = Math.round(lerp(15, 100, p2));
    const bh = (pct / 100) * 84;
    rrect(ctx, bx - 26, by + 90 - bh, 52, bh, 6, pct > 70 ? '#10b981' : '#f59e0b');
    ctx.fillStyle = '#0f172a'; ctx.font = '800 15px Inter, sans-serif';
    ctx.textAlign = 'center'; ctx.fillText(`${pct}%`, bx, by + 52);

    // Lightning bolt
    if (p2 > 0.4) {
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(bx + 54, by + 8); ctx.lineTo(bx + 38, by + 34); ctx.lineTo(bx + 50, by + 34);
      ctx.lineTo(bx + 40, by + 60); ctx.lineTo(bx + 66, by + 26); ctx.lineTo(bx + 53, by + 26);
      ctx.closePath(); ctx.fill();
    }
    if (p3 > 0.05) drawStamp(ctx, cx - 70, cy - 58, '精力旺盛 · 强健', '#059669', p3);
  },

  // 7. pore: magnifying glass scanning closely over dense book lines
  pore(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = seg(t, 0.2, 0.74);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Open book
    rrect(ctx, cx - 135, cy - 58, 270, 126, 10, '#fff', '#334155', 3);
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 58); ctx.lineTo(cx, cy + 68); ctx.stroke();

    // Text lines
    for (let side = 0; side < 2; side++) {
      const lx = side === 0 ? cx - 115 : cx + 18;
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i === 2 && side === 1 && p2 > 0.4 ? '#4f46e5' : '#94a3b8';
        rrect(ctx, lx, cy - 40 + i * 17, 94 - (i % 3) * 14, 6, 3, ctx.fillStyle);
      }
    }

    // Moving magnifying glass
    const gx = lerp(cx - 80, cx + 72, easeInOut(p2));
    const gy = cy - 10 + Math.sin(p2 * Math.PI * 3) * 20;
    ctx.save();
    ctx.fillStyle = 'rgba(99, 102, 241, 0.14)';
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(gx, gy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx + 24, gy + 24); ctx.lineTo(gx + 52, gy + 52); ctx.stroke();
    ctx.restore();

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '仔细研究 · 钻研', '#059669', p3);
  },

  // 8. retard: speeding rocket/arrow pulled back & slowed by brake rope
  retard(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.25, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Road/track
    rrect(ctx, cx - 165, cy + 16, 330, 12, 6, '#cbd5e1');
    // Moving block slowed down
    const bx = lerp(cx + 85, cx - 10, p2);
    // Elastic rope pulling left (re-)
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy - 4); ctx.lineTo(bx - 36, cy - 4); ctx.stroke();
    // Anchor post
    rrect(ctx, cx - 162, cy - 28, 16, 56, 4, '#334155');
    // Vehicle/box
    rrect(ctx, bx - 36, cy - 28, 72, 42, 10, '#4f46e5', '#1e1b4b', 2.5);
    ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    const spd = Math.round(lerp(120, 20, p2));
    ctx.fillText(`${spd} km/h`, bx, cy - 3);

    // Pull-back arrow
    drawArrow(ctx, bx - 44, cy - 42, bx - 105, cy - 42, '#ef4444', 3.5, 10);
    drawTag(ctx, bx - 74, cy - 64, 're(回) + tard(慢)', '#ef4444', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 90, cy - 62, '减速 · 延迟', '#4f46e5', p3);
  },

  // 9. flexible: bamboo/rod flexing gracefully left and right without breaking
  flexible(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.66;
    const bend = Math.sin(seg(t, 0.18, 0.8) * Math.PI * 2.5) * 82;
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Base clamp
    rrect(ctx, cx - 34, cy, 68, 18, 6, '#334155');
    // Flexible rod
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(cx + bend * 0.25, cy - 65, cx + bend, cy - 122);
    ctx.stroke();
    // Tip circle
    ctx.fillStyle = '#10b981';
    ctx.beginPath(); ctx.arc(cx + bend, cy - 122, 11, 0, Math.PI * 2); ctx.fill();

    // Push force arrow
    if (Math.abs(bend) > 15) {
      const dir = bend > 0 ? 1 : -1;
      drawArrow(ctx, cx + bend - dir * 56, cy - 122, cx + bend - dir * 18, cy - 122, '#f59e0b', 3.5, 9);
    }
    drawTag(ctx, cx - 105, cy - 26, 'flex(弯曲)不断', '#4f46e5', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 92, '灵活 · 易受影响', '#4f46e5', p3);
  },

  // 10. deplete: glowing tank draining from 100% down to 0%
  deplete(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const drain = easeInOut(seg(t, 0.22, 0.74));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    const pct = Math.round(lerp(100, 0, drain));
    // Tank frame
    rrect(ctx, cx - 58, cy - 68, 116, 126, 14, '#fff', '#334155', 3.5);
    const fillH = (pct / 100) * 114;
    if (fillH > 1) {
      rrect(ctx, cx - 52, cy + 52 - fillH, 104, fillH, 8, pct > 30 ? '#3b82f6' : '#ef4444');
    }
    // Pouring stream out the bottom
    if (drain > 0.02 && drain < 0.98) {
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(cx - 5, cy + 58, 10, 34);
    }
    ctx.fillStyle = pct > 50 ? '#fff' : '#0f172a';
    ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${pct}%`, cx, cy + 4);

    drawArrow(ctx, cx - 95, cy - 35, cx - 95, cy + 35, '#ef4444', 4, 11);
    drawTag(ctx, cx - 105, cy - 56, 'de(抽空)', '#ef4444', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 112, cy - 42, '耗尽 · 衰竭', '#ef4444', p3);
  },

  // 11. unavailing: pouring water into leaky bucket -> level stays 0
  unavailing(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = seg(t, 0.2, 0.78);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Top faucet pouring water
    rrect(ctx, cx - 70, cy - 84, 70, 14, 6, '#475569');
    if (p2 > 0) {
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(cx - 5, cy - 70, 10, 74);
    }
    // Leaky bucket
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 46, cy - 8); ctx.lineTo(cx - 38, cy + 44); ctx.lineTo(cx + 38, cy + 44); ctx.lineTo(cx + 46, cy - 8); ctx.stroke();
    // Holes leaking out the bottom
    if (p2 > 0.05) {
      for (let dx of [-18, 0, 18]) {
        const dropY = cy + 46 + ((t * 140 + Math.abs(dx) * 3) % 34);
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath(); ctx.arc(cx + dx, dropY, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.fillStyle = '#64748b'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('结果 = 0', cx, cy + 24);

    drawTag(ctx, cx - 115, cy + 8, '桶底漏空', '#64748b', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 46, '徒劳无果', '#ef4444', p3);
  },

  // 12. plunge: sharp vertical crash diving straight into water
  plunge(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const dive = easeInOut(seg(t, 0.25, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Water surface at bottom
    ctx.fillStyle = 'rgba(14, 165, 233, 0.22)';
    ctx.fillRect(cx - 170, cy + 22, 340, 62);
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 170, cy + 22); ctx.lineTo(cx + 170, cy + 22); ctx.stroke();

    // Chart line plunging straight down
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 140, cy - 54);
    ctx.lineTo(cx - 30, cy - 58);
    const tipY = lerp(cy - 58, cy + 56, dive);
    ctx.lineTo(cx - 10, tipY);
    ctx.stroke();

    // Arrowhead at tip
    drawArrow(ctx, cx - 10, tipY - 18, cx - 10, tipY + 6, '#ef4444', 4.5, 13);

    // Splash when hitting water
    if (dive > 0.65) {
      const sp = seg(dive, 0.65, 1);
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - 10, cy + 22, 12 + sp * 34, Math.PI, Math.PI * 2); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 42, '骤降 · 猛然刺入', '#ef4444', p3);
  },

  // 13. disregard: flashing alert on left, person turns away coolly
  disregard(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = easeInOut(seg(t, 0.25, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Urgent alert card on left pulsing
    const pulse = 1 + Math.sin(t * 16) * 0.06;
    ctx.save();
    ctx.translate(cx - 105, cy - 8);
    ctx.scale(pulse, pulse);
    rrect(ctx, -44, -34, 88, 68, 12, '#fee2e2', '#ef4444', 3);
    ctx.fillStyle = '#dc2626'; ctx.font = '800 28px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('! ! !', 0, 0);
    ctx.restore();

    // Crossed gaze line
    drawCross(ctx, cx - 20, cy - 8, 14, '#94a3b8', 3.5);

    // Person facing right, ignoring
    const px = lerp(cx + 55, cx + 85, p2);
    drawPerson(ctx, px, cy + 16, 1.15, '#334155', { leftArm: 0.7, rightArm: 0.9 });
    drawTag(ctx, px + 18, cy - 52, '不看 · 不管', '#64748b', '#fff', 12);

    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy + 62, '漠视 · 不关心', '#4f46e5', p3);
  },

  // 14. dolt: head with jammed rusty gears and dim lightbulb + ?
  dolt(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const wobble = Math.sin(t * 24) * 0.08;
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Head silhouette
    ctx.fillStyle = '#f1f5f9'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Two jammed gears inside head
    drawGear(ctx, cx - 22, cy - 12, 22, 8, wobble, '#cbd5e1', '#64748b');
    drawGear(ctx, cx + 18, cy + 4, 20, 8, -wobble + 0.2, '#cbd5e1', '#64748b');
    drawCross(ctx, cx, cy - 4, 12, '#ef4444', 3.5);

    // Dim lightbulb above
    drawLightbulb(ctx, cx + 86, cy - 54, 0.95, 0);
    ctx.fillStyle = '#64748b'; ctx.font = '800 28px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('?', cx - 84, cy - 48 + Math.sin(t * 8) * 6);

    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy + 46, '迟钝 · 笨蛋', '#059669', p3);
  },

  // 15. unkempt: crossed-out comb vs wild messy hair & flying papers
  unkempt(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.25, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Comb on left with red X
    const combX = cx - 105, combY = cy - 6;
    rrect(ctx, combX - 36, combY - 12, 72, 12, 5, '#64748b');
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = '#64748b';
      ctx.fillRect(combX - 30 + i * 8.5, combY, 4, 18);
    }
    drawCross(ctx, combX, combY + 2, 24, '#ef4444', 4.5);
    drawTag(ctx, combX, combY + 46, 'un(没梳过)', '#ef4444', '#fff', 12);

    // Wild tangled hair head on right
    const hx = cx + 48, hy = cy + 6;
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(hx, hy, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Wild zig-zag hair spikes
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = -Math.PI + (i / 11) * Math.PI;
      const len = 22 + (i % 3) * 14 * p2;
      const jiggle = Math.sin(t * 10 + i) * 5;
      ctx.beginPath();
      ctx.moveTo(hx + Math.cos(a) * 26, hy + Math.sin(a) * 26);
      ctx.lineTo(hx + Math.cos(a) * (26 + len) + jiggle, hy + Math.sin(a) * (26 + len));
      ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 115, cy - 58, '凌乱 · 无序', '#d97706', p3);
  },

  // 16. jejune: empty dry bowl -> yawning Zzz
  jejune(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const p2 = seg(t, 0.25, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Empty gray bowl
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx - 50, cy - 6, 48, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx - 50, cy - 6, 48, 12, 0, 0, Math.PI * 2); ctx.fillStyle = '#f8fafc'; ctx.fill(); ctx.stroke();
    drawTag(ctx, cx - 50, cy + 62, '空碗无料 (jejunus)', '#64748b', '#fff', 12);

    // Yawning face on right
    const fx = cx + 82, fy = cy - 6;
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(fx, fy, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Closed sleepy eyes
    ctx.beginPath(); ctx.moveTo(fx - 15, fy - 6); ctx.lineTo(fx - 5, fy - 6); ctx.moveTo(fx + 5, fy - 6); ctx.lineTo(fx + 15, fy - 6); ctx.stroke();
    // Yawning O mouth
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.ellipse(fx, fy + 12, 7, 10 * (0.6 + 0.4 * Math.sin(t * 6)), 0, 0, Math.PI * 2); ctx.fill();
    // Floating Zzz
    if (p2 > 0) {
      ctx.fillStyle = '#64748b'; ctx.font = '800 18px Inter, sans-serif';
      ctx.fillText('Z', fx + 34, fy - 24 - (p2 * 18));
      ctx.font = '800 14px Inter, sans-serif';
      ctx.fillText('z', fx + 48, fy - 38 - (p2 * 22));
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 10, cy - 72, '乏味 · 幼稚', '#d97706', p3);
  },

  // 17. attest: witness raising hand + stamping VERIFIED seal on doc
  attest(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const stampP = easeBack(seg(t, 0.35, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Witness on left raising right hand
    drawPerson(ctx, cx - 100, cy + 16, 1.15, '#1e293b', { rightArm: -1.2 });
    drawTag(ctx, cx - 100, cy - 58, 'test = 证人', '#4f46e5', '#fff', 12);

    // Document on right
    rrect(ctx, cx - 10, cy - 64, 125, 134, 10, '#fff', '#334155', 3);
    for (let i = 0; i < 4; i++) rrect(ctx, cx + 8, cy - 42 + i * 16, 86 - (i % 2) * 20, 6, 3, '#cbd5e1');

    // Emerald VERIFIED stamp slamming down
    if (stampP > 0.05) drawStamp(ctx, cx + 52, cy + 36, 'VERIFIED ✓', '#059669', stampP, -0.15);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 58, '证实 · 作证', '#4f46e5', p3);
  },

  // 18. dwindle: 5 bars shrinking step-by-step down to tiny sliver
  dwindle(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.64;
    const p2 = seg(t, 0.18, 0.74);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    const heights = [120, 92, 64, 36, 12];
    const colors = ['#4f46e5', '#6366f1', '#818cf8', '#a5b4fc', '#cbd5e1'];
    for (let i = 0; i < 5; i++) {
      const show = easeOut(seg(p2, i * 0.16, i * 0.16 + 0.25));
      const bh = heights[i] * show;
      const bx = cx - 135 + i * 62;
      rrect(ctx, bx, cy - bh, 38, bh, 6, colors[i]);
    }
    // Downward trend arrow
    if (p2 > 0.2) {
      drawArrow(ctx, cx - 120, cy - 134, lerp(cx - 120, cx + 135, p2), lerp(cy - 134, cy - 26, p2), '#ef4444', 3.5, 11);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 90, cy - 110, '逐渐减少 ↘', '#059669', p3);
  },

  // 19. rustic: charming wooden cottage & green hill vs crossed skyscraper
  rustic(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.55;
    const p2 = easeOut(seg(t, 0.22, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Green hill & cottage on left
    ctx.fillStyle = '#86efac';
    ctx.beginPath(); ctx.ellipse(cx - 58, cy + 56, 110, 42, 0, Math.PI, Math.PI * 2); ctx.fill();
    // Wooden cabin
    rrect(ctx, cx - 96, cy - 8, 76, 56, 4, '#d97706', '#78350f', 3);
    ctx.fillStyle = '#92400e';
    ctx.beginPath(); ctx.moveTo(cx - 108, cy - 6); ctx.lineTo(cx - 58, cy - 48); ctx.lineTo(cx - 8, cy - 6); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 68, cy + 16, 20, 32, 3, '#fef3c7', '#78350f', 2);

    // Crossed-out city skyscraper on right
    rrect(ctx, cx + 74, cy - 58, 56, 108, 4, '#e2e8f0', '#64748b', 2.5);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) rrect(ctx, cx + 84 + c * 22, cy - 46 + r * 22, 12, 12, 2, '#94a3b8');
    if (p2 > 0.3) drawCross(ctx, cx + 102, cy - 4, 34, '#ef4444', 4.5);

    drawTag(ctx, cx - 58, cy - 66, 'rus = 乡村田园', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 66, '乡村的 · 质朴粗俗', '#d97706', p3);
  },

  // 20. luxurious: velvet cushion with gleaming golden crown & diamonds
  luxurious(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const rise = easeBack(seg(t, 0.2, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Velvet pillow
    rrect(ctx, cx - 105, cy + 12, 210, 44, 22, '#7e22ce', '#581c87', 3);
    // Golden crown rising
    ctx.save();
    ctx.translate(cx, cy - 16);
    ctx.scale(rise, rise);
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-54, 24); ctx.lineTo(-64, -26); ctx.lineTo(-26, 2); ctx.lineTo(0, -40); ctx.lineTo(26, 2); ctx.lineTo(64, -26); ctx.lineTo(54, 24); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Jewels
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, 6, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(-28, 8, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(28, 8, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Sparkles
    drawSparkle(ctx, cx - 88, cy - 42, 10, '#f59e0b', t * 4);
    drawSparkle(ctx, cx + 92, cy - 36, 12, '#f59e0b', -t * 5);
    drawSparkle(ctx, cx, cy - 78, 9, '#fbbf24', t * 6);
    if (p3 > 0.05) drawStamp(ctx, cx + 104, cy + 48, '豪华 · 奢侈', '#d97706', p3);
  },

  // 21. tinge: single drop of rose dye lightly tinting clear water glass
  tinge(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const drop = seg(t, 0.18, 0.45);
    const diffuse = easeOut(seg(t, 0.45, 0.78));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Glass of water
    const waterColor = `rgba(244, 63, 94, ${0.06 + diffuse * 0.24})`;
    rrect(ctx, cx - 54, cy - 12, 108, 72, 8, waterColor);
    if (diffuse > 0.02) {
      const g = ctx.createRadialGradient(cx, cy + 16, 4, cx, cy + 16, 54 * diffuse);
      g.addColorStop(0, 'rgba(244, 63, 94, 0.45)');
      g.addColorStop(1, 'rgba(244, 63, 94, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - 54, cy - 12, 108, 72);
    }
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 56, cy - 32); ctx.lineTo(cx - 56, cy + 62); ctx.lineTo(cx + 56, cy + 62); ctx.lineTo(cx + 56, cy - 32); ctx.stroke();

    // Falling single pink drop
    if (drop > 0 && drop < 1) {
      const dy = lerp(cy - 86, cy + 4, drop);
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(cx, dy, 7, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 115, cy - 42, '仅 1 滴微染', '#f43f5e', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 105, cy - 46, '着少量色彩', '#059669', p3);
  },

  // 22. propensity: balance beam tipping forward, ball rolling naturally
  propensity(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const tilt = easeInOut(seg(t, 0.22, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Fulcrum triangle
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 24, cy + 42); ctx.lineTo(cx + 24, cy + 42); ctx.closePath(); ctx.fill();

    // Tilting beam
    const ang = tilt * 0.28;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    rrect(ctx, -125, -7, 250, 14, 7, '#4f46e5');
    // Rolling ball accelerating down the slope
    const bx = lerp(-15, 92, easeInOut(seg(t, 0.32, 0.72)));
    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx, -20, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    drawTag(ctx, cx - 102, cy - 68, 'pro(前) + pens(倾)', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 68, '倾向 · 癖好', '#4f46e5', p3);
  },

  // 23. saturate: sponge absorbing rain until swollen & dripping
  saturate(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const soak = easeInOut(seg(t, 0.18, 0.70));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Raindrops falling from top
    for (let i = 0; i < 6; i++) {
      const rx = cx - 65 + i * 26;
      const ry = cy - 92 + ((t * 170 + i * 29) % 72);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(rx, ry, 4, 0, Math.PI * 2); ctx.fill();
    }
    // Sponge shifting from dry yellow to soaked deep blue
    const sw = 136 + soak * 16, sh = 66 + soak * 10;
    const r = Math.round(lerp(253, 14, soak));
    const g = Math.round(lerp(224, 165, soak));
    const b = Math.round(lerp(71, 233, soak));
    rrect(ctx, cx - sw / 2, cy - sh / 2, sw, sh, 16, `rgb(${r},${g},${b})`, '#0369a1', 3);
    // Sponge pores
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    [[-34, -10], [0, 8], [32, -8], [-16, 14], [22, 12]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 5, 0, Math.PI * 2); ctx.fill();
    });

    // Overflow drips once saturated
    if (soak > 0.75) {
      for (let dx of [-32, 0, 32]) {
        const dy = cy + sh / 2 + ((t * 140 + Math.abs(dx)) % 36);
        ctx.fillStyle = '#0284c7';
        ctx.beginPath(); ctx.arc(cx + dx, dy, 5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx, cy - 78, `含水量 ${Math.round(soak * 100)}%`, '#0284c7', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 112, cy - 42, '饱和 · 浸透', '#059669', p3);
  },

  // 24. secular: clouds/church fading out, worldly city lighting up
  secular(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.25, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Left: faded temple/church with X
    ctx.save();
    ctx.globalAlpha = lerp(1, 0.35, p2);
    ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 125, cy - 46); ctx.lineTo(cx - 95, cy - 10); ctx.lineTo(cx - 155, cy - 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, cx - 148, cy - 10, 46, 56, 3, '#e2e8f0', '#64748b', 2.5);
    ctx.restore();
    if (p2 > 0.3) drawCross(ctx, cx - 125, cy + 10, 22, '#ef4444', 4);
    drawTag(ctx, cx - 125, cy + 66, '非宗教', '#64748b', '#fff', 12);

    // Arrow to right
    drawArrow(ctx, cx - 58, cy + 10, cx - 8, cy + 10, '#d97706', 3.5, 10);

    // Right: sunlit worldly city
    const buildings = [[cx + 15, 56], [cx + 52, 84], [cx + 90, 68], [cx + 126, 48]];
    buildings.forEach(([bx, bh], i) => {
      const hNow = bh * (0.4 + 0.6 * p2);
      rrect(ctx, bx, cy + 48 - hNow, 30, hNow, 4, i % 2 === 0 ? '#f59e0b' : '#3b82f6', '#1e293b', 2);
    });
    drawTag(ctx, cx + 84, cy + 66, '尘世人间 ✓', '#d97706', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 64, '世俗的 · 尘世的', '#d97706', p3);
  },

  // 25. gasification: solid cube heating up -> gas molecules floating up
  gasification(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const p2 = easeInOut(seg(t, 0.22, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Solid block shrinking on left
    const s = lerp(1, 0.3, p2);
    ctx.save();
    ctx.translate(cx - 105, cy + 12);
    ctx.scale(s, s);
    rrect(ctx, -36, -36, 72, 72, 8, '#334155', '#0f172a', 3);
    ctx.fillStyle = '#fff'; ctx.font = '700 14px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('SOLID', 0, 5);
    ctx.restore();

    drawArrow(ctx, cx - 42, cy + 12, cx + 12, cy + 12, '#f97316', 4, 11);
    drawTag(ctx, cx - 16, cy - 14, '加热', '#f97316', '#fff', 11);

    // Floating translucent gas particles on right
    for (let i = 0; i < 10; i++) {
      const px = cx + 45 + (i % 4) * 28 + Math.sin(t * 7 + i) * 10;
      const py = cy + 40 - p2 * 85 - (i % 3) * 18 + Math.cos(t * 6 + i) * 8;
      ctx.fillStyle = `rgba(56, 189, 248, ${0.25 + p2 * 0.55})`;
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 48, 'GAS 气化', '#0284c7', p3);
  },

  // 26. havoc: neat block grid blasted into scattered chaos
  havoc(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const blast = easeOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    const offsets = [
      [-90, -55, -0.7], [0, -70, 0.5], [95, -45, 0.8],
      [-110, 15, -1.1], [20, -10, 0.9], [115, 25, -0.6],
      [-75, 60, 0.6], [10, 62, -0.8], [85, 58, 1.2]
    ];
    let idx = 0;
    for (let r = -1; r <= 1; r++) {
      for (let c = -1; c <= 1; c++) {
        const [ox, oy, rot] = offsets[idx++];
        const bx = cx + c * 38 + ox * blast;
        const by = cy + r * 38 + oy * blast;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(rot * blast);
        rrect(ctx, -16, -16, 32, 32, 5, blast > 0.2 ? '#fca5a5' : '#93c5fd', '#1e293b', 2);
        ctx.restore();
      }
    }
    // Shockwave ring
    if (blast > 0.02 && blast < 0.85) {
      ctx.strokeStyle = `rgba(239, 68, 68, ${1 - blast})`;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, blast * 130, 0, Math.PI * 2); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy, '大混乱 · 大破坏', '#dc2626', p3);
  },

  // 27. delegate: leader passing glowing task baton down to representative
  delegate(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pass = easeInOut(seg(t, 0.25, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    drawPerson(ctx, cx - 105, cy + 8, 1.15, '#1e293b', { rightArm: -0.2 });
    drawTag(ctx, cx - 105, cy - 60, '主管 / 委派方', '#475569', '#fff', 12);

    drawPerson(ctx, cx + 105, cy + 8, 1.15, '#4f46e5', { leftArm: -0.2 });
    drawTag(ctx, cx + 105, cy - 60, '代理人 (delegate)', '#4f46e5', '#fff', 12);

    // Moving task card/baton
    const tx = lerp(cx - 72, cx + 72, pass);
    const ty = cy - 12 - Math.sin(pass * Math.PI) * 34;
    rrect(ctx, tx - 32, ty - 16, 64, 32, 8, '#fbbf24', '#b45309', 2.5);
    ctx.fillStyle = '#78350f'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('权力/任务', tx, ty + 4);

    drawArrow(ctx, cx - 55, cy + 36, cx + 55, cy + 36, '#4f46e5', 3, 10);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '移交 · 代表', '#4f46e5', p3);
  },

  // 28. strait: two rocky cliffs squeezing narrow water channel + tiny boat
  strait(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const squeeze = easeInOut(seg(t, 0.22, 0.66));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Blue water background strip
    rrect(ctx, cx - 160, cy - 64, 320, 128, 12, '#bae6fd');
    // Left & right squeezing cliffs
    const gap = lerp(85, 26, squeeze);
    ctx.fillStyle = '#64748b';
    ctx.beginPath(); ctx.moveTo(cx - 160, cy - 64); ctx.lineTo(cx - gap, cy - 18); ctx.lineTo(cx - gap, cy + 18); ctx.lineTo(cx - 160, cy + 64); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 160, cy - 64); ctx.lineTo(cx + gap, cy - 18); ctx.lineTo(cx + gap, cy + 18); ctx.lineTo(cx + 160, cy + 64); ctx.closePath(); ctx.fill();

    // Red inward pressure arrows
    drawArrow(ctx, cx - 135, cy, cx - gap - 10, cy, '#ef4444', 3.5, 9);
    drawArrow(ctx, cx + 135, cy, cx + gap + 10, cy, '#ef4444', 3.5, 9);

    // Tiny boat squeezing through
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 6); ctx.lineTo(cx + 12, cy - 6); ctx.lineTo(cx + 8, cy + 8); ctx.lineTo(cx - 8, cy + 8); ctx.closePath(); ctx.fill();

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 58, '狭窄海峡 → 窘境痛苦', '#059669', p3);
  },

  // 29. legend: dual meaning — epic scroll (传奇) + map key box (图例)
  legend(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0.15, 0.45));
    const p2 = easeOut(seg(t, 0.42, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Left: Epic scroll
    ctx.save();
    ctx.globalAlpha = p1;
    rrect(ctx, cx - 150, cy - 52, 126, 102, 10, '#fef3c7', '#b45309', 3);
    drawSparkle(ctx, cx - 87, cy - 10, 22, '#f59e0b', t * 2);
    drawTag(ctx, cx - 87, cy + 32, '① 传奇传说', '#b45309', '#fff', 12);
    ctx.restore();

    // Right: Map Legend box
    ctx.save();
    ctx.globalAlpha = p2;
    rrect(ctx, cx + 22, cy - 52, 132, 102, 10, '#fff', '#2563eb', 3);
    const items = [['#ef4444', '▲ 山峰'], ['#3b82f6', '≈ 河流'], ['#10b981', '● 森林']];
    items.forEach(([col, lbl], i) => {
      ctx.fillStyle = col; ctx.font = '700 13px Inter, "PingFang SC", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(lbl, cx + 40, cy - 26 + i * 22);
    });
    drawTag(ctx, cx + 88, cy + 32, '② 地图图例', '#2563eb', '#fff', 12);
    ctx.restore();

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 70, 'legenda = 必读之物', '#d97706', p3);
  },

  // 30. exuberant: joyful fountain bursting with colorful confetti & stars
  exuberant(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.62;
    const burst = easeOut(seg(t, 0.2, 0.74));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Overflowing bowl/cup
    rrect(ctx, cx - 44, cy - 8, 88, 52, 12, '#4f46e5', '#1e1b4b', 3);
    ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('UBER', cx, cy + 22);

    // Bursting particles
    const cols = ['#f59e0b', '#ec4899', '#10b981', '#3b82f6', '#8b5cf6'];
    for (let i = 0; i < 14; i++) {
      const ang = -Math.PI * 0.88 + (i / 13) * Math.PI * 0.76;
      const dist = burst * (65 + (i % 3) * 35);
      const px = cx + Math.cos(ang) * dist;
      const py = cy - 10 + Math.sin(ang) * dist + burst * burst * 28;
      drawSparkle(ctx, px, py, 7 + (i % 3) * 3, cols[i % cols.length], t * 5 + i);
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 82, '热情洋溢 · 大量充分', '#4f46e5', p3);
  },

  // 31. frail: thin delicate glass goblet swaying in breeze with hairline crack
  frail(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const sway = Math.sin(t * 10) * 0.12 * seg(t, 0.2, 0.8);
    const crack = seg(t, 0.45, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Breeze lines from left
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const wx = cx - 150 + ((t * 140 + i * 35) % 85);
      ctx.beginPath(); ctx.moveTo(wx, cy - 45 + i * 24); ctx.lineTo(wx + 32, cy - 45 + i * 24); ctx.stroke();
    }

    // Thin fragile glass
    ctx.save();
    ctx.translate(cx, cy + 52);
    ctx.rotate(sway);
    ctx.strokeStyle = '#38bdf8'; ctx.fillStyle = 'rgba(224, 242, 254, 0.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-26, -104); ctx.lineTo(-22, -58); ctx.quadraticCurveTo(0, -40, 22, -58); ctx.lineTo(26, -104); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(0, 0); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke();
    // Hairline crack
    if (crack > 0.1) {
      ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(6, -98); ctx.lineTo(-2, -82); ctx.lineTo(8, -70); ctx.stroke();
    }
    ctx.restore();

    if (p3 > 0.05) drawStamp(ctx, cx + 104, cy - 48, '虚弱 · 易碎渺茫', '#059669', p3);
  },

  // 32. therapeutic: soothing emerald wave healing a cracked heart
  therapeutic(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const heal = easeInOut(seg(t, 0.25, 0.70));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Heart shape
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = heal > 0.55 ? '#34d399' : '#fca5a5';
    ctx.strokeStyle = heal > 0.55 ? '#059669' : '#dc2626';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, 38);
    ctx.bezierCurveTo(-68, -6, -54, -64, 0, -24);
    ctx.bezierCurveTo(54, -64, 68, -6, 0, 38);
    ctx.fill(); ctx.stroke();

    // Crack fading away
    if (heal < 0.85) {
      ctx.strokeStyle = `rgba(153, 27, 27, ${1 - heal})`;
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(-8, -4); ctx.lineTo(7, 10); ctx.lineTo(-3, 28); ctx.stroke();
    }
    // Medical plus sign appearing
    if (heal > 0.5) {
      ctx.fillStyle = '#fff';
      const s = seg(heal, 0.5, 1);
      ctx.fillRect(-5 * s, -16 * s, 10 * s, 32 * s);
      ctx.fillRect(-16 * s, -5 * s, 32 * s, 10 * s);
    }
    ctx.restore();

    // Soothing wave rings
    ctx.strokeStyle = `rgba(16, 185, 129, ${0.5 * (1 - (t % 0.5) * 2)})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 45 + (t % 0.5) * 140, 0, Math.PI * 2); ctx.stroke();

    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 52, '治疗的 · 有疗效', '#059669', p3);
  },

  // 33. resourceful: brick wall blocked -> spare planks assemble into ladder
  resourceful(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.58;
    const build = easeOut(seg(t, 0.24, 0.56));
    const climb = easeInOut(seg(t, 0.56, 0.78));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Tall brick wall in center
    rrect(ctx, cx + 10, cy - 92, 42, 134, 4, '#f87171', '#991b1b', 3);
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx + 10, cy - 68 + i * 24); ctx.lineTo(cx + 52, cy - 68 + i * 24); ctx.stroke();
    }
    // Ladder assembling
    if (build > 0.05) {
      ctx.strokeStyle = '#d97706'; ctx.lineWidth = 5;
      const topY = lerp(cy + 40, cy - 92, build);
      ctx.beginPath(); ctx.moveTo(cx - 32, cy + 40); ctx.lineTo(cx - 2, topY);
      ctx.moveTo(cx - 12, cy + 40); ctx.lineTo(cx + 18, topY); ctx.stroke();
      for (let i = 1; i <= 4; i++) {
        const ry = lerp(cy + 40, topY, i / 5);
        const rx = lerp(cx - 32, cx - 2, i / 5);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 20, ry); ctx.stroke();
      }
    }
    // Resourceful person climbing over wall
    const px = lerp(cx - 95, cx + 32, climb);
    const py = lerp(cy + 8, cy - 110, climb);
    drawPerson(ctx, px, py, 0.95, '#059669');
    drawLightbulb(ctx, px - 28, py - 46, 0.7, build);

    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 62, '机智 · 有创造力', '#059669', p3);
  },

  // 34. iconoclast: hammer smashing old statue on pedestal
  iconoclast(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const swing = easeInOut(seg(t, 0.25, 0.50));
    const shatter = easeOut(seg(t, 0.48, 0.78));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Pedestal
    rrect(ctx, cx + 12, cy + 6, 78, 42, 4, '#cbd5e1', '#475569', 2.5);
    // Statue (intact before hit, shards after)
    if (shatter < 0.08) {
      rrect(ctx, cx + 32, cy - 58, 38, 64, 10, '#e2e8f0', '#475569', 2.5);
      ctx.fillStyle = '#475569'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('ICON', cx + 51, cy - 24);
    } else {
      const shards = [[-30, -40], [35, -45], [55, -10], [-10, -65], [20, 12]];
      shards.forEach(([dx, dy], i) => {
        ctx.save();
        ctx.translate(cx + 51 + dx * shatter, cy - 28 + dy * shatter);
        ctx.rotate(shatter * (i - 2));
        rrect(ctx, -10, -10, 20, 20, 3, '#cbd5e1', '#475569', 2);
        ctx.restore();
      });
    }
    // Rebel swinging hammer
    drawPerson(ctx, cx - 72, cy + 12, 1.1, '#4f46e5', { rightArm: lerp(-1.3, 0.2, swing) });
    ctx.save();
    ctx.translate(cx - 50, cy - 12);
    ctx.rotate(lerp(-1.4, 0.5, swing));
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(54, -22); ctx.stroke();
    rrect(ctx, 44, -36, 22, 18, 4, '#ef4444', '#7f1d1d', 2);
    ctx.restore();

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 78, '打破偶像 · 特立独行', '#4f46e5', p3);
  },

  // 35. reticent: zipper zipping cleanly across mouth -> quiet "..."
  reticent(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const zip = easeInOut(seg(t, 0.24, 0.66));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Face circle
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.arc(cx - 20, cy - 20, 5, 0, Math.PI * 2); ctx.arc(cx + 20, cy - 20, 5, 0, Math.PI * 2); ctx.fill();

    // Mouth line with zipper teeth
    const mx1 = cx - 32, mx2 = cx + 32, my = cy + 18;
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(mx1, my); ctx.lineTo(mx2, my); ctx.stroke();
    const curX = lerp(mx1, mx2, zip);
    for (let x = mx1 + 4; x < curX; x += 8) {
      ctx.fillStyle = '#4f46e5';
      ctx.fillRect(x, my - 6, 4, 12);
    }
    // Zipper pull tab
    rrect(ctx, curX - 5, my - 8, 12, 18, 3, '#4f46e5');

    // Quiet ellipsis bubble
    if (zip > 0.6) drawTag(ctx, cx + 96, cy - 42, '. . .', '#334155', '#fff', 18);
    if (p3 > 0.05) drawStamp(ctx, cx - 102, cy - 52, '沉默不语', '#4f46e5', p3);
  },

  // 36. precipice: steep sheer cliff edge dropping into deep chasm
  precipice(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.22, 0.70));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Sheer cliff on left
    ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 170, cy - 26); ctx.lineTo(cx - 8, cy - 26);
    ctx.lineTo(cx + 4, cy + 78); ctx.lineTo(cx - 170, cy + 78); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Person peeking over edge
    drawPerson(ctx, cx - 36, cy - 60, 0.95, '#1e293b');
    // Steep downward arrow into abyss
    const ay2 = lerp(cy - 20, cy + 68, p2);
    drawArrow(ctx, cx + 34, cy - 24, cx + 34, ay2, '#ef4444', 4.5, 12);
    drawTag(ctx, cx + 98, cy + 20, '90° 绝壁深渊', '#ef4444', '#fff', 12);

    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 60, '悬崖峭壁', '#4f46e5', p3);
  },

  // 37. fad: viral hype spike shooting straight up then crashing flat
  fad(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.62;
    const p2 = seg(t, 0.16, 0.76);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Axes
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 20); ctx.lineTo(cx + 150, cy + 20);
    ctx.moveTo(cx - 150, cy + 20); ctx.lineTo(cx - 150, cy - 110); ctx.stroke();

    // Spike curve
    const pts = [
      [cx - 140, cy + 14], [cx - 75, cy + 12], [cx - 25, cy - 98],
      [cx + 25, cy + 12], [cx + 135, cy + 14]
    ];
    ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
    ctx.beginPath();
    const total = pts.length - 1;
    const prog = p2 * total;
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 0; i < total; i++) {
      if (prog >= i + 1) ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
      else if (prog > i) {
        const f = prog - i;
        ctx.lineTo(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f));
      }
    }
    ctx.stroke();

    if (p2 > 0.45) drawTag(ctx, cx - 25, cy - 118, '🔥 瞬间爆火', '#ec4899', '#fff', 12);
    if (p2 > 0.75) drawTag(ctx, cx + 92, cy - 8, '❄️ 迅速过气', '#64748b', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 72, '短暂流行', '#059669', p3);
  },

  // 38. votary: devoted follower lifting glowing lantern toward shining star
  votary(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const glow = easeOut(seg(t, 0.2, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Shining idol star top-right
    const sx = cx + 88, sy = cy - 58;
    const g = ctx.createRadialGradient(sx, sy, 4, sx, sy, 46 * glow);
    g.addColorStop(0, 'rgba(251, 191, 36, 0.65)'); g.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 46 * glow, 0, Math.PI * 2); ctx.fill();
    drawSparkle(ctx, sx, sy, 22, '#f59e0b', t * 2);

    // Devoted person on left
    drawPerson(ctx, cx - 72, cy + 16, 1.15, '#92400e', { rightArm: -0.9 });
    // Beams of devotion
    ctx.save();
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 50;
    ctx.beginPath(); ctx.moveTo(cx - 42, cy - 12); ctx.lineTo(sx - 24, sy + 14); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 72, cy - 58, 'vot = 虔诚誓言', '#d97706', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 85, cy + 40, '崇拜者 · 信徒', '#d97706', p3);
  },

  // 39. self-absorbed: all arrows pointing inward to "ME" in mirror
  'self-absorbed'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.2, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Faded others on edges
    ctx.save(); ctx.globalAlpha = lerp(0.8, 0.22, p2);
    drawPerson(ctx, cx - 135, cy + 12, 0.85, '#94a3b8');
    drawPerson(ctx, cx + 135, cy + 12, 0.85, '#94a3b8');
    ctx.restore();

    // Central spotlight & mirror bubble
    ctx.fillStyle = 'rgba(79, 70, 229, 0.12)';
    ctx.beginPath(); ctx.arc(cx, cy, 56, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx - 34, cy - 34, 68, 68, 34, '#eef2ff', '#4f46e5', 3.5);
    ctx.fillStyle = '#4f46e5'; ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('ME', cx, cy + 1);

    // 4 arrows pointing inward to ME
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      const r1 = lerp(92, 74, p2), r2 = 44;
      drawArrow(ctx, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, '#4f46e5', 3, 9);
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '自恋 · 自私', '#059669', p3);
  },

  // 40. crow: proud rooster on #1 podium broadcasting sound waves
  crow(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.58;
    const hop = easeBack(seg(t, 0.18, 0.5));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // #1 Podium
    rrect(ctx, cx - 50, cy + 4, 100, 48, 8, '#fbbf24', '#b45309', 3);
    ctx.fillStyle = '#78350f'; ctx.font = '800 24px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('#1', cx, cy + 36);

    // Stylized proud bird/rooster
    const by = lerp(cy - 10, cy - 26, hop);
    ctx.fillStyle = '#f97316'; ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx - 4, by, 26, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 16, by - 16, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Red comb
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx + 14, by - 31, 6, 0, Math.PI * 2); ctx.fill();
    // Beak
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(cx + 28, by - 19); ctx.lineTo(cx + 42, by - 15); ctx.lineTo(cx + 28, by - 11); ctx.closePath(); ctx.fill();

    // Sound waves
    for (let i = 1; i <= 3; i++) {
      const r = 14 + i * 14 + (t * 24) % 10;
      ctx.strokeStyle = `rgba(234, 88, 12, ${0.85 - i * 0.22})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx + 42, by - 16, r, -0.6, 0.6); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx - 96, cy - 64, '自鸣得意 · 高兴', '#d97706', p3);
  },

  // 41. vouch: golden shield rising behind guarantee card
  vouch(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const shieldP = easeBack(seg(t, 0.22, 0.62));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Shield
    ctx.save();
    ctx.translate(cx, cy - 4);
    ctx.scale(shieldP, shieldP);
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -64); ctx.lineTo(54, -44); ctx.lineTo(48, 18); ctx.quadraticCurveTo(0, 62, 0, 62);
    ctx.quadraticCurveTo(0, 62, -48, 18); ctx.lineTo(-54, -44); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Big checkmark
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-20, 2); ctx.lineTo(-4, 18); ctx.lineTo(24, -18); ctx.stroke();
    ctx.restore();

    drawTag(ctx, cx - 112, cy - 44, '挺身背书', '#d97706', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy + 44, '担保 · 声称为真', '#059669', p3);
  },

  // 42. ineffable: glowing aurora sky + dissolving speech bubbles "???"
  ineffable(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = easeInOut(seg(t, 0.2, 0.75));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Starburst / aurora backdrop
    const g = ctx.createRadialGradient(cx - 58, cy - 10, 8, cx - 58, cy - 10, 85);
    g.addColorStop(0, '#c084fc'); g.addColorStop(0.5, 'rgba(56, 189, 248, 0.4)'); g.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx - 58, cy - 10, 85, 0, Math.PI * 2); ctx.fill();
    drawSparkle(ctx, cx - 58, cy - 10, 26, '#fff', t * 2);
    drawSparkle(ctx, cx - 95, cy - 38, 10, '#fde047', -t * 3);

    // Speech bubble fading & crossed out
    const bx = cx + 82, by = cy - 12;
    ctx.save();
    ctx.globalAlpha = lerp(1, 0.45, p2);
    rrect(ctx, bx - 52, by - 28, 104, 52, 16, '#fff', '#4f46e5', 3);
    ctx.fillStyle = '#4f46e5'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Words...', bx, by + 4);
    ctx.restore();
    if (p2 > 0.35) drawCross(ctx, bx, by, 22, '#ef4444', 4);

    if (p3 > 0.05) drawStamp(ctx, cx + 52, cy + 56, '难以言表', '#4f46e5', p3);
  },

  // 43. stigmatize: hot red branding stamp pressing "污名" onto clean figure
  stigmatize(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const press = easeInOut(seg(t, 0.25, 0.58));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Clean card/person silhouette
    rrect(ctx, cx - 72, cy - 58, 144, 118, 14, '#fff', '#cbd5e1', 3);
    drawPerson(ctx, cx, cy + 8, 1.0, '#64748b');

    // Descending red stamp
    const sy = lerp(cy - 105, cy + 4, press);
    if (press < 0.98) {
      rrect(ctx, cx - 44, sy - 22, 88, 22, 6, '#991b1b');
    }
    if (press > 0.7) {
      drawStamp(ctx, cx, cy + 4, 'STIGMA 污名', '#dc2626', easeBack(seg(press, 0.7, 1)), -0.12);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 56, '使蒙上污名', '#dc2626', p3);
  },

  // 44. heresy: crowd of gray arrows marching right vs 1 bold crimson arrow going left
  heresy(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const split = easeInOut(seg(t, 0.22, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Majority marching right
    for (let i = 0; i < 4; i++) {
      const y = cy - 48 + i * 26;
      if (i === 2) continue;
      const x1 = lerp(cx - 120, cx - 40, split);
      drawArrow(ctx, x1, y, x1 + 95, y, '#94a3b8', 3.5, 10);
    }
    drawTag(ctx, cx + 105, cy - 44, '主流正统 →', '#64748b', '#fff', 12);

    // Lone rebel crimson arrow going left!
    const rx1 = lerp(cx + 40, cx + 10, split);
    drawArrow(ctx, rx1, cy + 10, rx1 - 125 * Math.max(0.3, split), cy + 10, '#dc2626', 5, 13);
    drawTag(ctx, cx - 92, cy + 42, '← 逆流异见', '#dc2626', '#fff', 12);

    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 52, '异教 · 异端观点', '#d97706', p3);
  },

  // 45. insight: X-ray lens sweeping over opaque box revealing golden gears inside
  insight(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const scan = easeInOut(seg(t, 0.2, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Opaque dark box
    rrect(ctx, cx - 92, cy - 56, 184, 112, 14, '#1e293b', '#0f172a', 3);

    // X-ray circular lens revealing inner golden gears
    const lx = lerp(cx - 72, cx + 64, scan);
    ctx.save();
    ctx.beginPath(); ctx.arc(lx, cy, 46, 0, Math.PI * 2); ctx.clip();
    rrect(ctx, cx - 92, cy - 56, 184, 112, 14, '#eef2ff');
    drawGear(ctx, cx - 18, cy - 6, 26, 9, t * 3, '#fbbf24', '#b45309');
    drawGear(ctx, cx + 26, cy + 12, 20, 8, -t * 3.8, '#38bdf8', '#0284c7');
    ctx.restore();

    // Lens ring
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(lx, cy, 46, 0, Math.PI * 2); ctx.stroke();
    drawTag(ctx, cx - 110, cy - 68, 'in(内) + sight(看)', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 64, '深刻洞察', '#4f46e5', p3);
  },

  // 46. ascetic: temptations pushed away with X while meditating calmly
  ascetic(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const repel = easeOut(seg(t, 0.24, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Serene halo & meditating figure in center
    ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
    ctx.beginPath(); ctx.arc(cx, cy - 12, 46 + Math.sin(t * 5) * 4, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy + 12, 1.05, '#78350f', { leftArm: 0.9, rightArm: -0.9 });

    // Temptations pushed outward with red X
    const d = lerp(65, 118, repel);
    // Gold coin left
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - d, cy - 12, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#78350f'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$', cx - d, cy - 6);
    drawCross(ctx, cx - d, cy - 12, 18, '#ef4444', 3.5);

    // Cake/feast right
    rrect(ctx, cx + d - 20, cy - 28, 40, 32, 6, '#f472b6', '#be185d', 2.5);
    drawCross(ctx, cx + d, cy - 12, 18, '#ef4444', 3.5);

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '苦行 · 禁欲克己', '#d97706', p3);
  },

  // 47. shred: paper feeding into shredder -> isolating 1 tiny sliver
  shred(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const feed = easeInOut(seg(t, 0.2, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Paper sheet going down
    rrect(ctx, cx - 42, lerp(cy - 82, cy - 28, feed), 84, 58, 4, '#fff', '#64748b', 2.5);
    // Shredder bar
    rrect(ctx, cx - 68, cy - 10, 136, 26, 8, '#334155');
    // Shredded thin strips falling out
    for (let i = 0; i < 7; i++) {
      const sx = cx - 36 + i * 12;
      const sh = feed * (38 + (i % 2) * 14);
      ctx.fillStyle = i === 3 ? '#10b981' : '#cbd5e1';
      ctx.fillRect(sx, cy + 16, 5, sh);
    }
    // Highlight circle around 1 tiny sliver
    if (feed > 0.65) {
      ctx.strokeStyle = '#059669'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx + 2, cy + 42, 18, 0, Math.PI * 2); ctx.stroke();
      drawTag(ctx, cx + 88, cy + 44, '仅一丝碎屑', '#059669', '#fff', 12);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 104, cy - 52, '极少量', '#059669', p3);
  },

  // 48. peripatetic: scholar walking along looping dotted trail across landmarks
  peripatetic(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const walk = seg(t, 0.14, 0.80);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Winding path across 4 stations
    const stops = [
      [cx - 130, cy + 20, '🏛 雅典'],
      [cx - 42, cy - 34, '⛰ 山丘'],
      [cx + 48, cy + 24, '⛵ 海岸'],
      [cx + 132, cy - 26, '🏙 城邦']
    ];
    ctx.save();
    ctx.strokeStyle = '#6366f1'; ctx.lineWidth = 3.5; ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(stops[0][0], stops[0][1]);
    for (let i = 1; i < stops.length; i++) ctx.lineTo(stops[i][0], stops[i][1]);
    ctx.stroke();
    ctx.restore();

    stops.forEach(([sx, sy, lbl]) => {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(sx, sy, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#334155'; ctx.font = '700 12px Inter, "PingFang SC", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(lbl, sx, sy + 24);
    });

    // Moving walker along segments
    const segIdx = Math.min(2, Math.floor(walk * 3));
    const localT = (walk * 3) - segIdx;
    const wx = lerp(stops[segIdx][0], stops[segIdx + 1][0], localT);
    const wy = lerp(stops[segIdx][1], stops[segIdx + 1][1], localT) - 24;
    drawPerson(ctx, wx, wy, 0.78, '#4f46e5');

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '巡游 · 四处游历', '#4f46e5', p3);
  },

  // 49. interdict: moving arrow stopped dead by red barrier stepping in between
  interdict(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const stopP = easeBack(seg(t, 0.28, 0.58));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Target box on right
    rrect(ctx, cx + 92, cy - 28, 62, 56, 10, '#e2e8f0', '#64748b', 2.5);
    ctx.fillStyle = '#475569'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('目标', cx + 123, cy + 4);

    // Arrow rushing from left, stopped at center
    const ax2 = lerp(cx - 125, cx - 28, easeOut(seg(t, 0.12, 0.42)));
    drawArrow(ctx, cx - 155, cy, ax2, cy, '#3b82f6', 5, 12);

    // Red barrier dropping RIGHT in the middle (inter-)
    if (stopP > 0.05) {
      rrect(ctx, cx - 10, cy - 62 * stopP, 20, 124 * stopP, 8, '#ef4444');
      drawTag(ctx, cx, cy - 72, '⛔ STOP! (inter+dict)', '#dc2626', '#fff', 12);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy + 56, '禁止 · 阻止', '#dc2626', p3);
  },

  // 50. ingenious: head with spinning gears launching 3 bright golden lightbulbs
  ingenious(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const p2 = easeOut(seg(t, 0.22, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Head outline
    ctx.fillStyle = '#eef2ff'; ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Fast spinning gears inside
    drawGear(ctx, cx - 16, cy, 20, 8, t * 5, '#818cf8', '#312e81');
    drawGear(ctx, cx + 18, cy + 14, 16, 7, -t * 6.2, '#fbbf24', '#b45309');

    // 3 lightbulbs popping out above
    const bulbs = [[-76, -68, 0.25], [0, -86, 0.4], [76, -68, 0.55]];
    bulbs.forEach(([dx, dy, start]) => {
      const k = easeBack(seg(t, start, start + 0.22));
      if (k > 0.05) drawLightbulb(ctx, cx + dx * k, cy + dy * k, 0.9 * k, k);
    });
    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy + 48, '聪明 · 有创造力', '#4f46e5', p3);
  }
};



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
    if (p2 > 0.05) drawArrow(ctx, cx - 28, cy - 6, lerp(cx - 28, cx + 6, p2), cy - 6, '#4f46e5', 3, 9);
    // Classical marble institute rising on right
    const bx = cx + 82, baseY = cy + 48, rise = easeOut(seg(t, 0.30, 0.68));
    rrect(ctx, bx - 64, baseY - 10, 128, 12, 3, '#cbd5e1', '#475569', 2);
    for (let i = 0; i < 4; i++) {
      const px = bx - 46 + i * 30.6, ch = 56 * rise;
      rrect(ctx, px - 6, baseY - 10 - ch, 12, ch, 2, '#f8fafc', '#4f46e5', 2);
    }
    if (rise > 0.5) {
      const roofP = easeBack(seg(t, 0.50, 0.72));
      ctx.save(); ctx.translate(bx, baseY - 68); ctx.scale(roofP, roofP);
      ctx.fillStyle = '#e0e7ff'; ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-66, 0); ctx.lineTo(0, -34); ctx.lineTo(66, 0); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -12, 7, 0, Math.PI * 2); ctx.fillStyle = '#4f46e5'; ctx.fill();
      ctx.restore();
    }
    drawTag(ctx, bx, cy + 62, '机构成立', '#4f46e5', '#fff', 12);
    drawStamp(ctx, cx - 85, cy + 28, '立制建院', '#4f46e5', p3, -0.12);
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
      ctx.fillStyle = '#475569'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 26 * p1 * (1 - p2 * 1.4), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(14, -44, 24, -36); ctx.stroke();
      drawSparkle(ctx, 24, -36, 9, '#facc15', t * 14);
      ctx.restore();
    }
    // Shockwave rings + jagged star explosion + flying rock shards
    if (p2 > 0.02) {
      for (let r = 0; r < 2; r++) {
        ctx.save(); ctx.globalAlpha = Math.max(0, 1 - p2 - r * 0.15);
        ctx.strokeStyle = r === 0 ? '#dc2626' : '#f97316'; ctx.lineWidth = 4 - r * 1.5;
        ctx.beginPath(); ctx.arc(cx, cy, 18 + p2 * (125 - r * 30), 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      ctx.save(); ctx.translate(cx, cy);
      const rad = 16 + Math.sin(Math.min(1, p2 * 1.3) * Math.PI * 0.5) * 48;
      ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8, d = i % 2 === 0 ? rad : rad * 0.52;
        if (i === 0) ctx.moveTo(Math.cos(a) * d, Math.sin(a) * d); else ctx.lineTo(Math.cos(a) * d, Math.sin(a) * d);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      for (let i = 0; i < 8; i++) {
        const a = i * 0.785 + 0.3, dist = 25 + p2 * 115;
        const sx = cx + Math.cos(a) * dist, sy = cy + Math.sin(a) * dist * 0.62;
        rrect(ctx, sx - 6, sy - 5, 12, 10, 2, '#64748b', '#1e293b', 1.5);
      }
    }
    drawTag(ctx, cx, cy - 74, '爆破 / 强风 / 痛批', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 44, '气浪爆破', '#dc2626', p3, -0.14);
  },

  // 53. racy: ruby wine glass tipping into energetic racing ribbons & lively pops
  'racy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Tilting wine goblet on left
    ctx.save(); ctx.translate(cx - 102, cy + 10); ctx.rotate(lerp(0, 0.48, p2));
    ctx.fillStyle = '#fffbeb'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-22, -38); ctx.lineTo(22, -38); ctx.quadraticCurveTo(20, -2, 0, 2); ctx.quadraticCurveTo(-20, -2, -22, -38); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e11d48';
    ctx.beginPath(); ctx.moveTo(-17, -22); ctx.lineTo(17, -22); ctx.quadraticCurveTo(15, -4, 0, -1); ctx.quadraticCurveTo(-15, -4, -17, -22); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, 32); ctx.moveTo(-14, 32); ctx.lineTo(14, 32); ctx.stroke();
    ctx.restore();
    // Energetic lively ribbon waves bursting rightwards
    const colors = ['#d97706', '#e11d48', '#f59e0b'];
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
      if (sp > 0.05) drawSparkle(ctx, cx - 20 + i * 48, cy - 42 + (i % 2) * 66, 9 * sp, '#f59e0b', t * 6 + i);
    }
    drawTag(ctx, cx - 95, cy - 68, '醇厚带劲', '#d97706', '#fff', 12);
    drawStamp(ctx, cx + 82, cy + 42, '鲜活带劲', '#d97706', p3, -0.12);
  },

  // 54. coquette: winking lady peeking behind lace fan while dodging floating hearts
  'coquette'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Suitor on left tossing hearts
    drawPerson(ctx, cx - 115, cy + 20, 0.95, '#475569', { rightArm: lerp(0.3, -0.6, p2) });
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
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(lx - 8, ly - 22, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    if (p2 > 0.3 && p2 < 0.85) { ctx.arc(lx + 8, ly - 21, 5, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    else { ctx.arc(lx + 8, ly - 22, 2.8, 0, Math.PI * 2); ctx.fill(); }
    // Opening lace fan waving playfully
    ctx.save(); ctx.translate(lx - 10, ly + 18); ctx.rotate(lerp(-0.45, -0.1, p2) + Math.sin(t * 10) * 0.08);
    const spread = lerp(0.4, 1.35, p2);
    ctx.fillStyle = '#fbcfe8'; ctx.strokeStyle = '#db2777'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 44, -Math.PI / 2 - spread / 2, -Math.PI / 2 + spread / 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let r = -2; r <= 2; r++) {
      const a = -Math.PI / 2 + (r * spread) / 5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke();
    }
    ctx.restore();
    drawStamp(ctx, cx - 10, cy + 46, '卖弄风情', '#db2777', p3, -0.12);
  },

  // 55. forebear: illuminated family tree tracing upward to glowing ancestor portrait
  'forebear'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Lineage branches lighting up from bottom to top
    const nodes = [{ x: cx - 72, y: cy + 44 }, { x: cx + 72, y: cy + 44 }, { x: cx - 44, y: cy - 2 }, { x: cx + 44, y: cy - 2 }];
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 72, cy + 44); ctx.lineTo(cx - 44, cy - 2); ctx.lineTo(cx, cy - 50);
    ctx.moveTo(cx + 72, cy + 44); ctx.lineTo(cx + 44, cy - 2); ctx.lineTo(cx, cy - 50);
    ctx.stroke();
    // Golden energy climbing upward toward ancestor
    ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(cx - 72, cy + 44); ctx.lineTo(lerp(cx - 72, cx, p2), lerp(cy + 44, cy - 50, p2));
    ctx.moveTo(cx + 72, cy + 44); ctx.lineTo(lerp(cx + 72, cx, p2), lerp(cy + 44, cy - 50, p2));
    ctx.stroke();
    // Descendant nodes
    nodes.forEach((n, i) => {
      ctx.fillStyle = i < 2 ? '#e2e8f0' : '#ede9fe'; ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(n.x, n.y, 13 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Glowing top ancestor medallion
    const glow = clamp01(p2 * 1.2);
    if (glow > 0.1) {
      const g = ctx.createRadialGradient(cx, cy - 50, 8, cx, cy - 50, 42 * glow);
      g.addColorStop(0, 'rgba(250, 204, 21, 0.55)'); g.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 50, 42 * glow, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 50, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx, cy - 42, 0.42, '#78350f', { headFill: '#fde68a' });
    drawTag(ctx, cx - 102, cy - 50, '先祖', '#7c3aed', '#fff', 12);
    drawTag(ctx, cx, cy + 54, '后世子孙', '#64748b', '#fff', 11);
    drawStamp(ctx, cx + 96, cy + 28, '先辈血脉', '#7c3aed', p3, -0.1);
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
    rrect(ctx, cx - 32, cy + 56 - pedH, 64, pedH, 4, '#fef3c7', '#d97706', 2.5);
    // Idol figure lifted on top + glowing halo
    const iy = cy + 24 - pedH;
    drawPerson(ctx, cx, iy, 0.85, '#92400e', { headFill: '#fde68a', leftArm: -0.9, rightArm: -0.9 });
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, iy - 46, 16 * p2, 5 * p2, 0, 0, Math.PI * 2); ctx.stroke();
    // Two kneeling admirers on left & right raising arms
    [-98, 98].forEach((dx, idx) => {
      drawPerson(ctx, cx + dx, cy + 30, 0.78 * p1, '#475569', {
        leftArm: idx === 1 ? -1.1 * p2 : 0.4,
        rightArm: idx === 0 ? -1.1 * p2 : 0.4
      });
      if (p2 > 0.4) drawSparkle(ctx, cx + dx * 0.65, cy - 12, 8 * p2, '#f59e0b', t * 5 + idx);
    });
    drawStamp(ctx, cx + 92, cy - 52, '盲目造神', '#d97706', p3, -0.12);
  },

  // 57. mulish: stubborn mule planting all 4 hooves against taut rope pulled by person
  'mulish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Ground line
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 48); ctx.lineTo(cx + 155, cy + 48); ctx.stroke();
    // Stubborn mule leaning back on left, 4 hooves dug into ground
    const mx = cx - 72;
    ctx.save(); ctx.translate(mx, cy + 12); ctx.rotate(lerp(0, -0.14, p2));
    rrect(ctx, -34, -18, 66, 32, 14, '#64748b', '#1e293b', 2.5); // body
    ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.5;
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
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mx + 40, cy - 8); ctx.quadraticCurveTo(cx + 22, cy - 4 + strain, cx + 96, cy + 4); ctx.stroke();
    // Straining person pulling right
    const pullX = cx + 108 + p2 * 8;
    ctx.save(); ctx.translate(pullX, cy + 18); ctx.rotate(0.22 * p2);
    drawPerson(ctx, 0, 0, 0.92 * p1, '#1e293b', { leftArm: 0.2, rightArm: 0.35 });
    ctx.restore();
    if (p2 > 0.25) drawTag(ctx, mx, cy - 64, '纹丝不动!', '#475569', '#fff', 12);
    drawStamp(ctx, cx + 36, cy + 42, '倔如骡子', '#475569', p3, -0.1);
  },

  // 58. impudent: cheeky figure shouting through megaphone, knocking elder's hat off
  'impudent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Cheeky kid standing on box on left
    rrect(ctx, cx - 122, cy + 34, 42, 22, 4, '#e2e8f0', '#475569', 2);
    drawPerson(ctx, cx - 101, cy + 6, 0.85 * p1, '#dc2626', { headFill: '#fecaca', rightArm: -0.2 });
    // Megaphone blasting sound spikes
    ctx.fillStyle = '#f87171'; ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 76, cy - 8); ctx.lineTo(cx - 42, cy - 22); ctx.lineTo(cx - 42, cy + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const wp = clamp01((p2 - i * 0.14) * 1.6);
      if (wp > 0.05) {
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx - 40, cy - 7, 16 + wp * 55, -0.55, 0.55); ctx.stroke();
      }
    }
    // Dignified elder on right leaning back as top hat flies off
    const ex = cx + 82;
    ctx.save(); ctx.translate(ex, cy + 20); ctx.rotate(0.18 * p2);
    drawPerson(ctx, 0, 0, 1.05 * p1, '#1e293b', { leftArm: -0.8 * p2, rightArm: 0.7 });
    ctx.restore();
    // Flying top hat
    ctx.save(); ctx.translate(ex + p2 * 38, cy - 32 - Math.sin(p2 * Math.PI) * 34); ctx.rotate(p2 * 1.1);
    rrect(ctx, -14, -18, 28, 18, 3, '#1e293b', '#0f172a', 1.5);
    rrect(ctx, -20, -2, 40, 5, 2, '#1e293b', '#0f172a', 1.5);
    ctx.restore();
    drawTag(ctx, cx - 8, cy - 64, '当众顶撞!', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 10, cy + 44, '肆无忌惮', '#dc2626', p3, -0.12);
  },

  // 59. belabor: mallet pounding same point repeatedly while speech bubbles pile up
  'belabor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = seg(t, 0.30, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Wooden target block & single nail
    rrect(ctx, cx - 125, cy + 24, 108, 34, 6, '#fed7aa', '#9a3412', 2.5);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 71, cy + 24); ctx.lineTo(cx - 71, cy + 2); ctx.moveTo(cx - 82, cy + 2); ctx.lineTo(cx - 60, cy + 2); ctx.stroke();
    // Swinging heavy hammer hitting 3 times
    const strike = p2 > 0 ? Math.abs(Math.sin(p2 * Math.PI * 3)) : 0.8;
    const ang = lerp(-1.1, 0.05, 1 - strike);
    ctx.save(); ctx.translate(cx - 18, cy + 8); ctx.rotate(ang);
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-52, -24); ctx.stroke();
    rrect(ctx, -68, -42, 26, 36, 4, '#ea580c', '#7c2d12', 2);
    ctx.restore();
    if (p2 > 0 && strike < 0.25) drawSparkle(ctx, cx - 71, cy - 2, 14, '#f97316', t * 20);
    // Overflowing repetitive explanation bubbles on right
    for (let i = 0; i < 4; i++) {
      const bp = easeBack(seg(t, 0.30 + i * 0.1, 0.44 + i * 0.1));
      if (bp > 0.05) {
        const bx = cx + 68 + (i % 2) * 14, by = cy + 36 - i * 28;
        ctx.save(); ctx.translate(bx, by); ctx.scale(bp, bp);
        rrect(ctx, -46, -12, 92, 22, 10, '#fff7ed', '#ea580c', 2);
        ctx.fillStyle = '#c2410c'; ctx.font = '700 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('反复强调...', 0, 3);
        ctx.restore();
      }
    }
    drawStamp(ctx, cx - 64, cy - 58, '痛批详唠', '#ea580c', p3, -0.1);
  },

  // 60. victimize: shiny bait coin lures figure into dropping trap cage
  'victimize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Floor
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 52); ctx.lineTo(cx + 150, cy + 52); ctx.stroke();
    // Victim walking right toward dangling gold bait
    const px = lerp(cx - 115, cx + 10, clamp01(p1 * 0.5 + p2 * 0.7));
    drawPerson(ctx, px, cy + 18, 0.95, '#334155', { rightArm: -0.3 });
    // Shiny bait coin on string
    const coinY = cy + 6 + Math.sin(t * 8) * 3;
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx + 38, cy - 82); ctx.lineTo(cx + 38, coinY - 12); ctx.stroke();
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 38, coinY, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Cage snapping down from above
    const cageY = lerp(cy - 92, cy - 28, easeOut(seg(t, 0.45, 0.72)));
    ctx.save(); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
    rrect(ctx, cx - 32, cageY, 108, 80, 6, 'rgba(220,38,38,0.08)', '#dc2626', 3);
    for (let i = 1; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 32 + i * 21.6, cageY); ctx.lineTo(cx - 32 + i * 21.6, cageY + 80); ctx.stroke();
    }
    ctx.restore();
    drawTag(ctx, cx + 96, cy - 52, '诱饵陷阱', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx - 84, cy - 48, '设局坑害', '#dc2626', p3, -0.14);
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
    rrect(ctx, -46, -56, 92, 112, 6, '#ffffff', '#64748b', 2.5);
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.moveTo(-30, -34 + i * 18); ctx.lineTo(30, -34 + i * 18); ctx.stroke();
    }
    // Red crosses slashing across draft
    if (p2 > 0.35) drawCross(ctx, 0, 0, 28 * clamp01((p2 - 0.35) * 2), '#dc2626', 5);
    ctx.restore();
    // Dual lightning critique bolts striking from left & right
    [-1, 1].forEach((dir, idx) => {
      const bp = clamp01(p2 * 1.4 - idx * 0.2);
      if (bp > 0.05) {
        ctx.save(); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + dir * 138, cy - 68);
        ctx.lineTo(lerp(cx + dir * 138, cx + dir * 82, bp), lerp(cy - 68, cy - 26, bp));
        ctx.lineTo(lerp(cx + dir * 138, cx + dir * 102, bp), lerp(cy - 68, cy - 20, bp));
        ctx.lineTo(lerp(cx + dir * 138, cx + dir * 48, bp), lerp(cy - 68, cy + 4, bp));
        ctx.stroke(); ctx.restore();
      }
    });
    drawTag(ctx, cx, cy - 72, '火力全开痛批', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 44, '言辞痛击', '#dc2626', p3, -0.14);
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
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 8, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(fx - 32, cy + 28); ctx.lineTo(fx + 32, cy + 24); ctx.moveTo(fx, cy + 26); ctx.lineTo(fx, cy + 52); ctx.stroke();
    drawTag(ctx, fx, cy - 68, '轻微如羽', '#0284c7', '#fff', 11);
    // Right side: waving person ignored by turned-away snooty person
    drawPerson(ctx, cx + 24, cy + 18, 0.88, '#64748b', { rightArm: -0.9 + Math.sin(t * 14) * 0.25 });
    const sx = cx + 106 + p2 * 12;
    drawPerson(ctx, sx, cy + 18, 0.95, '#0f172a', { leftArm: 0.7, rightArm: 0.7 });
    // Cold dismissive dashed barrier between them
    if (p2 > 0.2) {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + 66, cy - 32); ctx.lineTo(cx + 66, cy + 48); ctx.stroke(); ctx.restore();
      drawTag(ctx, sx - 6, cy - 42, '视而不见', '#475569', '#fff', 11);
    }
    drawStamp(ctx, cx, cy + 46, '轻描怠慢', '#0284c7', p3, -0.1);
  },

  // 63. veracious: magnifying glass clearing fog to reveal exact bullseye & green check
  'veracious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Bullseye target in center
    const rings = [46, 32, 18, 7], cols = ['#e2e8f0', '#ffffff', '#bbf7d0', '#059669'];
    rings.forEach((r, i) => {
      ctx.fillStyle = cols[i]; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Fog clouds parting left and right
    ctx.save(); ctx.globalAlpha = Math.max(0, 0.85 * (1 - p2));
    ctx.fillStyle = '#cbd5e1';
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
      ctx.strokeStyle = '#059669'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 14, cy + 2); ctx.lineTo(cx - 3, cy + 14); ctx.lineTo(cx + 18, cy - 12); ctx.stroke();
    }
    drawTag(ctx, cx, cy - 70, '真实无欺 · 精准', '#059669', '#fff', 12);
    drawStamp(ctx, cx + 94, cy - 42, '求真务实', '#059669', p3, -0.12);
  },

  // 64. combustible: tiny spark landing on fuel drum erupting into tall flames & red gauge
  'combustible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Fuel barrel on center-left
    const bx = cx - 26;
    rrect(ctx, bx - 32, cy - 6, 64, 62, 6, '#fed7aa', '#c2410c', 2.5);
    ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(bx - 32, cy + 14); ctx.lineTo(bx + 32, cy + 14); ctx.moveTo(bx - 32, cy + 36); ctx.lineTo(bx + 32, cy + 36); ctx.stroke();
    // Drifting spark landing on barrel top
    if (p2 < 0.25) {
      const sx = lerp(cx - 120, bx, clamp01(p1 + p2 * 2)), sy = lerp(cy - 68, cy - 10, clamp01(p1 + p2 * 2));
      drawSparkle(ctx, sx, sy, 10, '#facc15', t * 18);
    }
    // Leaping layered flames
    if (p2 > 0.15) {
      const fh = lerp(8, 74, clamp01((p2 - 0.15) * 1.4)) + Math.sin(t * 22) * 5;
      [['#ea580c', 28, fh], ['#f59e0b', 19, fh * 0.75], ['#fef08a', 10, fh * 0.45]].forEach(([col, rw, rh]) => {
        ctx.fillStyle = col; ctx.beginPath();
        ctx.moveTo(bx - rw, cy - 6); ctx.quadraticCurveTo(bx - rw * 0.5, cy - 6 - rh * 0.8, bx, cy - 6 - rh);
        ctx.quadraticCurveTo(bx + rw * 0.5, cy - 6 - rh * 0.8, bx + rw, cy - 6); ctx.closePath(); ctx.fill();
      });
    }
    // Rising temper thermometer on right
    const tx = cx + 88;
    rrect(ctx, tx - 10, cy - 58, 20, 86, 10, '#f8fafc', '#475569', 2);
    const level = lerp(16, 76, p2);
    rrect(ctx, tx - 6, cy + 24 - level, 12, level, 6, '#dc2626', null, 0);
    ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(tx, cy + 34, 15, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 92, cy - 56, '一点就着', '#ea580c', p3, -0.12);
  },

  // 65. suppress: heavy press descending to flatten coiled spring & rising exclamations
  'suppress'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Base platform
    rrect(ctx, cx - 92, cy + 44, 184, 14, 4, '#cbd5e1', '#475569', 2);
    // Compressed zig-zag spring
    const topY = lerp(cy - 34, cy + 16, p2);
    ctx.strokeStyle = '#6366f1'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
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
    ctx.fillStyle = '#ef4444'; ctx.font = '800 22px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('!  !  !', cx, topY - 12);
    ctx.restore();
    // Heavy hydraulic press plate & downward arrow
    rrect(ctx, cx - 78, topY - 18, 156, 18, 4, '#312e81', '#1e1b4b', 2);
    rrect(ctx, cx - 14, cy - 86, 28, topY - 18 - (cy - 86), 3, '#4f46e5', '#312e81', 2);
    drawArrow(ctx, cx - 110, cy - 58, cx - 110, lerp(cy - 34, cy + 22, p2), '#4f46e5', 4, 11);
    drawStamp(ctx, cx + 92, cy - 48, '按压噤声', '#4f46e5', p3, -0.12);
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
    ctx.fillStyle = '#92400e'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(-56, -34 * squeeze - 12); ctx.lineTo(-56, 34 * squeeze + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, 20, -4, 18, 8, 2, '#64748b', '#1e293b', 1.5);
    ctx.restore();
    // Wind puff streaks pushing right
    for (let i = 0; i < 3; i++) {
      const wx = lerp(cx - 26, cx + 18, (t * 2.2 + i * 0.33) % 1);
      ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(wx, cy + 6 + i * 8); ctx.lineTo(wx + 18, cy + 6 + i * 8); ctx.stroke();
    }
    // Growing fire & agitated crowd silhouettes on right
    const fx = cx + 68, fh = lerp(18, 72, p2) + Math.sin(t * 18) * 4;
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.moveTo(fx - 34, cy + 44); ctx.quadraticCurveTo(fx - 12, cy + 44 - fh, fx, cy + 44 - fh - 10);
    ctx.quadraticCurveTo(fx + 14, cy + 44 - fh, fx + 34, cy + 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath(); ctx.moveTo(fx - 18, cy + 44); ctx.quadraticCurveTo(fx, cy + 44 - fh * 0.85, fx + 18, cy + 44); ctx.closePath(); ctx.fill();
    if (p2 > 0.35) {
      drawPerson(ctx, cx + 126, cy + 20, 0.72, '#991b1b', { leftArm: -1.2, rightArm: -1.1 });
      drawTag(ctx, cx + 68, cy - 66, '愈演愈烈', '#dc2626', '#fff', 12);
    }
    drawStamp(ctx, cx - 84, cy - 52, '煽风点火', '#dc2626', p3, -0.12);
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
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx - 115, cy - 42, 24, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 139, cy - 42); ctx.lineTo(cx - 91, cy - 42); ctx.stroke();
    rrect(ctx, cx + 92, cy - 54, 24, 58, 3, '#cbd5e1', '#64748b', 2);
    rrect(ctx, cx + 120, cy - 36, 22, 40, 3, '#e2e8f0', '#64748b', 2);
    ctx.restore();
    // High brick well walls rising around center figure
    const wh = lerp(24, 118, p2);
    rrect(ctx, cx - 64, cy + 56 - wh, 20, wh, 3, '#64748b', '#334155', 2);
    rrect(ctx, cx + 44, cy + 56 - wh, 20, wh, 3, '#64748b', '#334155', 2);
    // Tiny sightline cone looking up
    ctx.fillStyle = 'rgba(148,163,184,0.22)';
    ctx.beginPath(); ctx.moveTo(cx, cy + 12); ctx.lineTo(cx - 38, cy - 68); ctx.lineTo(cx + 38, cy - 68); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.ellipse(cx, cy - 68, 28, 8, 0, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy + 26, 0.82 * p1, '#1e293b', { leftArm: 0.5, rightArm: 0.5 });
    drawTag(ctx, cx, cy - 82, '视野受限', '#475569', '#fff', 11);
    drawStamp(ctx, cx + 98, cy + 38, '坐井观天', '#64748b', p3, -0.12);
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
    drawPerson(ctx, cx - 88, cy + 12, 0.95 * p1, '#78350f', { leftArm: -0.6, rightArm: -0.4 + Math.sin(t * 14) * 0.25 });
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 88, cy + 6, 12, 0, Math.PI); ctx.fill(); ctx.stroke();
    // Towering feast plates stacking on right
    const dishes = [
      { y: 28, col: '#f59e0b', w: 72, s: seg(t, 0.15, 0.32) },
      { y: 4, col: '#ef4444', w: 62, s: seg(t, 0.32, 0.48) },
      { y: -20, col: '#fbbf24', w: 52, s: seg(t, 0.46, 0.60) },
      { y: -44, col: '#ec4899', w: 42, s: seg(t, 0.58, 0.72) }
    ];
    dishes.forEach((d) => {
      const sp = easeBack(d.s);
      if (sp > 0.05) {
        ctx.save(); ctx.translate(cx + 38, cy + d.y); ctx.scale(sp, sp);
        rrect(ctx, -d.w / 2, 0, d.w, 8, 4, '#f8fafc', '#64748b', 1.8);
        ctx.fillStyle = d.col; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(0, 0, d.w * 0.36, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    });
    drawTag(ctx, cx + 114, cy - 30, '再来一盘!', '#d97706', '#fff', 11);
    drawStamp(ctx, cx - 78, cy - 56, '饕餮大胃', '#d97706', p3, -0.12);
  },

  // 69. ennui: slumped figure at desk with slow clock, falling rain & drooping sigh
  'ennui'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Rainy window on left
    rrect(ctx, cx - 142, cy - 68, 76, 78, 6, '#e0e7ff', '#6366f1', 2);
    ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 4; i++) {
      const ry = cy - 58 + ((t * 45 + i * 19) % 58);
      ctx.beginPath(); ctx.moveTo(cx - 128 + i * 16, ry); ctx.lineTo(cx - 132 + i * 16, ry + 9); ctx.stroke();
    }
    // Slow wall clock on top right
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#6366f1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx + 104, cy - 48, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 104, cy - 48); ctx.lineTo(cx + 104 + Math.cos(t * 2) * 14, cy - 48 + Math.sin(t * 2) * 14); ctx.stroke();
    // Slumped figure resting head on desk
    rrect(ctx, cx - 52, cy + 32, 134, 12, 4, '#cbd5e1', '#475569', 2);
    const slump = lerp(0, 14, p2);
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(cx + 8, cy + 2 + slump, 16 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Half-closed bored eyes
    ctx.beginPath(); ctx.moveTo(cx + 1, cy + slump); ctx.lineTo(cx + 6, cy + slump);
    ctx.moveTo(cx + 11, cy + slump); ctx.lineTo(cx + 16, cy + slump); ctx.stroke();
    // Drifting sigh cloud
    ctx.save(); ctx.globalAlpha = 0.75 * p2;
    ctx.fillStyle = '#6366f1'; ctx.font = '700 14px sans-serif';
    ctx.fillText('唉…', cx + 34, cy - 12 - p2 * 16);
    ctx.restore();
    drawStamp(ctx, cx + 92, cy + 44, '百无聊赖', '#6366f1', p3, -0.1);
  },

  // 70. flaw: gleaming faceted diamond split by a sudden jagged fracture line
  'flaw'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Faceted crystal diamond
    ctx.save(); ctx.translate(cx, cy - 4); ctx.scale(p1, p1);
    ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-48, -20); ctx.lineTo(-28, -50); ctx.lineTo(28, -50); ctx.lineTo(48, -20); ctx.lineTo(0, 52); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-48, -20); ctx.lineTo(48, -20); ctx.moveTo(-28, -50); ctx.lineTo(-16, -20); ctx.lineTo(0, 52);
    ctx.moveTo(28, -50); ctx.lineTo(16, -20); ctx.lineTo(0, 52); ctx.stroke();
    // Jagged dark-red flaw crack spreading from top-right to center
    if (p2 > 0.05) {
      const pts = [[18, -48], [8, -22], [18, -8], [-6, 12], [4, 28]];
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      const segs = p2 * (pts.length - 1);
      for (let i = 1; i < pts.length; i++) {
        const f = clamp01(segs - (i - 1));
        if (f > 0) ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f));
      }
      ctx.stroke();
    }
    ctx.restore();
    if (p2 < 0.4) drawSparkle(ctx, cx - 58, cy - 48, 10, '#38bdf8', t * 5);
    drawTag(ctx, cx - 98, cy + 28, '一道裂痕', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 36, '白璧微瑕', '#dc2626', p3, -0.12);
  },

  // 71. abject: hunched figure under personal raincloud with bowed head & empty bowl
  'abject'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Cold curb ground
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy + 52); ctx.lineTo(cx + 145, cy + 52); ctx.stroke();
    // Dark personal raincloud hovering low
    const cloudY = lerp(cy - 72, cy - 52, p2);
    ctx.fillStyle = '#64748b';
    ctx.beginPath(); ctx.arc(cx - 34, cloudY, 20, 0, Math.PI * 2); ctx.arc(cx - 12, cloudY - 8, 24, 0, Math.PI * 2);
    ctx.arc(cx + 14, cloudY, 19, 0, Math.PI * 2); ctx.fill();
    // Drizzle drops
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const dy = cloudY + 20 + ((t * 55 + i * 16) % 44);
      ctx.beginPath(); ctx.moveTo(cx - 32 + i * 16, dy); ctx.lineTo(cx - 35 + i * 16, dy + 8); ctx.stroke();
    }
    // Hunched bowed figure sitting low
    ctx.save(); ctx.translate(cx - 14, cy + 36);
    ctx.strokeStyle = '#334155'; ctx.fillStyle = '#e2e8f0'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(10, -24 + p2 * 8, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -12 + p2 * 6); ctx.quadraticCurveTo(-16, -2, -12, 16);
    ctx.moveTo(-12, 16); ctx.lineTo(14, 16); ctx.stroke();
    ctx.restore();
    // Empty overturned bowl
    ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 54, cy + 52, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawStamp(ctx, cx + 88, cy - 36, '惨淡卑微', '#475569', p3, -0.12);
  },

  // 72. annex: main building extending border to merge an auxiliary side wing
  'annex'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Main building on left
    rrect(ctx, cx - 122, cy - 42, 92, 92, 6, '#e0e7ff', '#4f46e5', 2.5);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      rrect(ctx, cx - 108 + c * 24, cy - 26 + r * 28, 14, 16, 2, '#ffffff', '#6366f1', 1.5);
    }
    drawTag(ctx, cx - 76, cy - 60, '主楼 / 本部', '#4f46e5', '#fff', 11);
    // Auxiliary wing sliding inward to join main building
    const ax = lerp(cx + 58, cx - 22, p2);
    rrect(ctx, ax, cy - 10, 68, 60, 6, '#c7d2fe', '#4338ca', 2.5);
    for (let c = 0; c < 2; c++) rrect(ctx, ax + 14 + c * 26, cy + 8, 14, 16, 2, '#ffffff', '#4338ca', 1.5);
    // Merging arrow & unified dashed boundary
    if (p2 < 0.7) drawArrow(ctx, ax - 4, cy + 20, cx - 26, cy + 20, '#4f46e5', 3, 9);
    if (p2 > 0.65) {
      ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2.5;
      rrect(ctx, cx - 130, cy - 50, 184, 108, 10, null, '#4f46e5', 2.5);
      ctx.restore();
    }
    drawTag(ctx, ax + 34, cy - 26, '副楼并入', '#4338ca', '#fff', 11);
    drawStamp(ctx, cx + 94, cy + 36, '附楼吞并', '#4f46e5', p3, -0.12);
  },

  // 73. bristle: arched cat back whose fur shoots straight up into sharp red spikes
  'bristle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Arched cat body
    const arch = lerp(8, 34, p2);
    ctx.save(); ctx.strokeStyle = '#1e293b'; ctx.fillStyle = '#334155'; ctx.lineWidth = 3;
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
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const u = i / 8;
      const bx = lerp(cx - 56, cx + 44, u);
      const by = (1 - u) * (1 - u) * (cy + 36) + 2 * (1 - u) * u * (cy - 12 - arch) + u * u * (cy + 22);
      const ang = -Math.PI / 2 + (u - 0.5) * 1.1;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Math.cos(ang) * spikeLen, by + Math.sin(ang) * spikeLen); ctx.stroke();
    }
    ctx.restore();
    drawTag(ctx, cx - 10, cy - 72, '毛发倒竖 · 暴怒', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 92, cy - 42, '怒发冲冠', '#dc2626', p3, -0.14);
  },

  // 74. vicious: snarling sharp fangs snapping shut with crimson diagonal claw slashes
  'vicious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Upper and lower fang jaws snapping inward
    const gap = lerp(38, 8, p2);
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2.5;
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
        ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 5 - i * 0.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(lerp(sx, sx + 56, sp), lerp(sy, sy + 72, sp)); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 32, cy - 72, '凶狠獠牙', '#b91c1c', '#fff', 12);
    drawStamp(ctx, cx + 88, cy + 44, '凶狠恶毒', '#b91c1c', p3, -0.14);
  },

  // 75. ensemble: three performers on stage arc blending notes into one golden harmony wave
  'ensemble'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Curved stage floor
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy + 44, 128, 18, 0, Math.PI, Math.PI * 2); ctx.stroke();
    // Three performers moving in sync
    const xs = [cx - 88, cx, cx + 88];
    const cols = ['#047857', '#059669', '#0d9488'];
    xs.forEach((px, i) => {
      const sway = Math.sin(t * 7 + i * 0.6) * 0.3 * p2;
      drawPerson(ctx, px, cy + 20, 0.85 * p1, cols[i], { leftArm: -0.6 + sway, rightArm: -0.4 - sway });
    });
    // Unified golden harmony wave arching above all three
    ctx.save(); ctx.strokeStyle = '#10b981'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    const endX = lerp(cx - 108, cx + 112, p2);
    for (let x = cx - 108; x <= endX; x += 6) {
      const y = cy - 46 + Math.sin((x - cx) * 0.06 - t * 6) * 12;
      if (x === cx - 108) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.restore();
    // Floating musical notes
    if (p2 > 0.25) {
      ctx.fillStyle = '#059669'; ctx.font = '700 20px sans-serif';
      ['♪', '♫', '♪'].forEach((n, i) => ctx.fillText(n, xs[i] - 6, cy - 52 - Math.sin(t * 6 + i) * 8));
    }
    drawStamp(ctx, cx + 92, cy - 52, '同台和鸣', '#059669', p3, -0.1);
  },

  // 76. harry: stressed walker swarmed relentlessly from all sides by buzzing hornets
  'harry'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Stressed person waving arms defensively in center
    const dodge = Math.sin(t * 16) * 6 * p2;
    drawPerson(ctx, cx + dodge, cy + 20, 1.0 * p1, '#334155', {
      leftArm: -0.8 + Math.sin(t * 18) * 0.4,
      rightArm: -0.8 - Math.sin(t * 18) * 0.4
    });
    // Swarm of 5 darting hornets looping around person
    for (let i = 0; i < 5; i++) {
      const a = t * 5.5 + i * 1.25;
      const rad = lerp(118, 42, p2) + Math.sin(t * 11 + i) * 10;
      const bx = cx + Math.cos(a) * rad, by = cy - 8 + Math.sin(a * 1.4) * (rad * 0.48);
      ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(bx, by, 9, 5, a, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Darting trail
      ctx.strokeStyle = 'rgba(234,88,12,0.45)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx - Math.cos(a) * 16, by - Math.sin(a) * 10); ctx.stroke();
    }
    drawTag(ctx, cx, cy - 72, '轮番围攻烦扰', '#ea580c', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 44, '连番骚扰', '#ea580c', p3, -0.12);
  },

  // 77. founder: ship hitting reef, tilting stern-up & sinking beneath rising bubbles
  'founder'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Jagged reef rock on right
    ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 38, cy + 54); ctx.lineTo(cx + 62, cy + 6); ctx.lineTo(cx + 84, cy + 54); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Ship sailing in then tilting & sinking
    const sx = lerp(cx - 105, cx - 8, p1), sy = lerp(cy - 2, cy + 38, p2);
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(lerp(0, 0.72, p2));
    ctx.fillStyle = '#1e3a8a'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(42, 0); ctx.lineTo(30, 18); ctx.lineTo(-30, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -34); ctx.stroke();
    ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.moveTo(2, -32); ctx.lineTo(28, -10); ctx.lineTo(2, -6); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Translucent ocean water waves covering sinking hull
    ctx.fillStyle = 'rgba(2,132,199,0.28)';
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 12);
    for (let x = cx - 155; x <= cx + 155; x += 20) ctx.lineTo(x, cy + 12 + Math.sin(x * 0.08 + t * 6) * 4);
    ctx.lineTo(cx + 155, cy + 62); ctx.lineTo(cx - 155, cy + 62); ctx.closePath(); ctx.fill();
    // Rising air bubbles
    for (let i = 0; i < 4; i++) {
      if (p2 > 0.3) {
        ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx - 12 + i * 11, cy + 20 - ((p2 * 60 + i * 14) % 46), 4, 0, Math.PI * 2); ctx.stroke();
      }
    }
    drawStamp(ctx, cx + 92, cy - 48, '沉底折戟', '#0284c7', p3, -0.12);
  },

  // 78. hike: steep upward price/trail line climbing sharply past a summit flag
  'hike'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Axes
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 132, cy - 68); ctx.lineTo(cx - 132, cy + 48); ctx.lineTo(cx + 138, cy + 48); ctx.stroke();
    // Rising green hike curve
    const pts = [[-126, 38], [-64, 32], [-18, 26], [32, -8], [98, -60]];
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 4.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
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
    ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(tipX, tipY, 7, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.75) {
      drawArrow(ctx, cx + 114, cy + 28, cx + 114, cy - 48, '#059669', 4, 12);
      drawTag(ctx, cx + 44, cy - 72, '大幅拉升 +%', '#059669', '#fff', 12);
    }
    drawStamp(ctx, cx - 56, cy - 44, '骤然拉升', '#059669', p3, -0.12);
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
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 5; ctx.lineCap = 'round';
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
    drawSparkle(ctx, cx + (108 * Math.cos(oa)) / od, cy + (108 * Math.sin(oa) * Math.cos(oa)) / od, 11, '#f59e0b', t * 8);
    drawTag(ctx, cx, cy - 68, '无边无界 · ∞', '#4f46e5', '#fff', 12);
    drawStamp(ctx, cx + 92, cy + 44, '无边无尽', '#4f46e5', p3, -0.1);
  },

  // 80. doldrums: sailboat stranded on dead-flat sea with limp drooping sail & zero wind
  'doldrums'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Dead-flat glassy horizon line
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 40); ctx.lineTo(cx + 155, cy + 40); ctx.stroke();
    // Sailboat hull motionless
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 56, cy + 24); ctx.lineTo(cx + 42, cy + 24); ctx.lineTo(cx + 28, cy + 40); ctx.lineTo(cx - 42, cy + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 6, cy + 24); ctx.lineTo(cx - 6, cy - 58); ctx.stroke();
    // Sail deflating from curved breeze to limp drooping rag
    const billow = lerp(42, 4, p2);
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 4, cy - 54);
    ctx.quadraticCurveTo(cx - 4 + billow, cy - 20, cx - 4 + billow * 0.35, cy + 16);
    ctx.lineTo(cx - 4, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Wind gauge dropping to 0 on right
    rrect(ctx, cx + 72, cy - 54, 68, 44, 8, '#f1f5f9', '#64748b', 2);
    ctx.fillStyle = '#475569'; ctx.font = '700 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`风速 ${Math.round(lerp(5, 0, p2))}`, cx + 106, cy - 28);
    drawTag(ctx, cx - 88, cy - 54, '停滞无风', '#64748b', '#fff', 11);
    drawStamp(ctx, cx + 92, cy + 44, '陷入低迷', '#64748b', p3, -0.12);
  },

  // 81. fitful: erratic ECG/signal monitor with sudden tall spikes, flat gaps & stutters
  'fitful'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = seg(t, 0.30, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Monitor frame
    rrect(ctx, cx - 148, cy - 66, 296, 114, 10, '#0f172a', '#475569', 2.5);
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
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(cx + pts[0][0], cy - 9 + pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const f = clamp01(maxI - (i - 1));
      if (f > 0) ctx.lineTo(cx + lerp(pts[i - 1][0], pts[i][0], f), cy - 9 + lerp(pts[i - 1][1], pts[i][1], f));
    }
    ctx.stroke();
    // Flickering status bulb on top right
    const blink = Math.sin(t * 27) > 0.2 ? 1 : 0.15;
    drawLightbulb(ctx, cx + 118, cy - 42, 0.45, blink);
    drawTag(ctx, cx - 72, cy - 78, '时断时续 · 无规律', '#d97706', '#fff', 11);
    drawStamp(ctx, cx + 88, cy + 44, '飘忽不定', '#d97706', p3, -0.1);
  },

  // 82. pristine: untouched snow-capped peak reflecting in crystal alpine lake
  'pristine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Snow-capped mountain peaks
    ctx.save(); ctx.globalAlpha = p1;
    ctx.fillStyle = '#0284c7';
    ctx.beginPath(); ctx.moveTo(cx - 118, cy + 12); ctx.lineTo(cx - 28, cy - 72); ctx.lineTo(cx + 52, cy + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.moveTo(cx - 20, cy + 12); ctx.lineTo(cx + 58, cy - 54); ctx.lineTo(cx + 124, cy + 12); ctx.closePath(); ctx.fill();
    // Pure white snow caps
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(cx - 28, cy - 72); ctx.lineTo(cx - 56, cy - 44); ctx.lineTo(cx - 38, cy - 38); ctx.lineTo(cx - 22, cy - 46); ctx.lineTo(cx - 4, cy - 42); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 58, cy - 54); ctx.lineTo(cx + 38, cy - 34); ctx.lineTo(cx + 58, cy - 28); ctx.lineTo(cx + 76, cy - 35); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Mirror alpine lake & expanding pure water ripple
    rrect(ctx, cx - 142, cy + 12, 284, 42, 8, '#e0f2fe', '#38bdf8', 2);
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy + 34, 14 + p2 * 52, 4 + p2 * 10, 0, 0, Math.PI * 2); ctx.stroke();
    // Pure sparkles
    drawSparkle(ctx, cx - 72, cy - 56, 10 * p2, '#38bdf8', t * 4);
    drawSparkle(ctx, cx + 102, cy - 42, 9 * p2, '#0284c7', -t * 4);
    drawStamp(ctx, cx + 88, cy + 44, '原始纯净', '#0284c7', p3, -0.1);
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
      rrect(ctx, bx + c * cw, by + r * ch, cw, ch, 2, (r + c) % 2 === 0 ? '#f8fafc' : '#cbd5e1', '#64748b', 1.5);
    }
    // 3 dotted candidate trajectory arcs from start square (0,2)
    const sx = bx + 26, sy = by + 65;
    const targets = [[bx + 78, by + 13], [bx + 130, by + 39], [bx + 182, by + 13]];
    targets.forEach(([tx, ty], i) => {
      ctx.save(); ctx.setLineDash([4, 4]);
      ctx.strokeStyle = i === 1 && p2 > 0.55 ? '#4f46e5' : '#94a3b8';
      ctx.lineWidth = i === 1 && p2 > 0.55 ? 3 : 1.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + tx) / 2, Math.min(sy, ty) - 42, tx, ty); ctx.stroke();
      ctx.restore();
    });
    // Chess piece moving calmly along chosen optimal arc (target 1)
    const moveP = easeInOut(seg(t, 0.42, 0.72));
    const kx = lerp(sx, targets[1][0], moveP);
    const ky = lerp(sy, targets[1][1], moveP) - Math.sin(moveP * Math.PI) * 34;
    ctx.fillStyle = '#4f46e5'; ctx.strokeStyle = '#1e1b4b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(kx, ky - 14, 10 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(kx - 12, ky + 6); ctx.lineTo(kx - 6, ky - 8); ctx.lineTo(kx + 6, ky - 8); ctx.lineTo(kx + 12, ky + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawTag(ctx, cx, cy - 72, '权衡推演 · 审慎落子', '#4f46e5', '#fff', 12);
    drawStamp(ctx, cx + 92, cy - 42, '深思熟虑', '#4f46e5', p3, -0.1);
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
    ctx.fillStyle = '#d1fae5'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, -24, 30 * p1, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-26, -24); ctx.lineTo(-10, 0); ctx.moveTo(26, -24); ctx.lineTo(10, 0); ctx.stroke();
    // Gift box with ribbon
    rrect(ctx, -18, 0, 36, 30, 5, '#10b981', '#065f46', 2);
    ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.moveTo(-18, 15); ctx.lineTo(18, 15); ctx.stroke();
    ctx.restore();
    // Outstretched welcoming hands below
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 64, cy + 52); ctx.quadraticCurveTo(cx - 28, cy + 48, cx - 14, cy + 40);
    ctx.moveTo(cx + 64, cy + 52); ctx.quadraticCurveTo(cx + 28, cy + 48, cx + 14, cy + 40);
    ctx.stroke();
    if (p2 > 0.65) {
      drawSparkle(ctx, cx - 44, cy - 10, 10, '#f59e0b', t * 5);
      drawSparkle(ctx, cx + 44, cy - 10, 10, '#10b981', -t * 5);
    }
    drawStamp(ctx, cx + 92, cy - 48, '雪中送炭', '#059669', p3, -0.12);
  },

  // 85. inherent: crystalline shell opening to reveal glowing core & woven DNA helix
  'inherent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Outer protective hexagon shell expanding to reveal interior
    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = 'rgba(124,58,237,0.10)'; ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 3;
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
      ctx.strokeStyle = s === -1 ? '#6d28d9' : '#f59e0b'; ctx.lineWidth = 3;
      ctx.beginPath();
      for (let y = -36; y <= 36; y += 4) {
        const x = Math.sin(y * 0.14 + t * 4) * 16 * s * p2;
        if (y === -36) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
    drawTag(ctx, cx, cy - 76, '本质内核 · 不可剥离', '#7c3aed', '#fff', 11);
    drawStamp(ctx, cx + 96, cy + 40, '与生俱来', '#7c3aed', p3, -0.1);
  },

  // 86. brevity: dense 8-line scroll trimmed into one crisp, gleaming 1-line diamond bar
  'brevity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Long cluttered text box on left shrinking/fading
    ctx.save(); ctx.globalAlpha = 1 - p2 * 0.55;
    rrect(ctx, cx - 148, cy - 58, 108, 114, 8, '#f1f5f9', '#64748b', 2);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 134, cy - 42 + i * 14); ctx.lineTo(cx - 54 - (i % 2) * 16, cy - 42 + i * 14); ctx.stroke();
    }
    ctx.restore();
    // Condensing arrow
    drawArrow(ctx, cx - 32, cy, lerp(cx - 32, cx + 18, p2), cy, '#0284c7', 4, 10);
    // Crisp 1-line gleaming concise card on right
    const cs = easeBack(seg(t, 0.38, 0.72));
    if (cs > 0.05) {
      ctx.save(); ctx.translate(cx + 88, cy); ctx.scale(cs, cs);
      rrect(ctx, -60, -18, 120, 36, 18, '#e0f2fe', '#0284c7', 3);
      ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(36, 0); ctx.stroke();
      drawSparkle(ctx, 48, -22, 9, '#0284c7', t * 5);
      ctx.restore();
    }
    drawTag(ctx, cx - 94, cy - 72, '冗长繁复', '#64748b', '#fff', 11);
    drawTag(ctx, cx + 88, cy - 36, '言简意赅', '#0284c7', '#fff', 12);
    drawStamp(ctx, cx + 86, cy + 44, '精炼简短', '#0284c7', p3, -0.1);
  },

  // 87. vanquish: victorious banner planted atop hill while rival shield splits & tumbles
  'vanquish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Conquered hill mound
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy + 54); ctx.quadraticCurveTo(cx - 30, cy - 18, cx + 120, cy + 54); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Victor figure planting flag on summit
    drawPerson(ctx, cx - 42, cy - 10, 0.92 * p1, '#1e293b', { rightArm: -0.7 });
    const flagY = lerp(cy - 82, cy - 28, easeOut(seg(t, 0.30, 0.60)));
    ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 14, flagY + 46); ctx.lineTo(cx - 14, flagY - 34); ctx.stroke();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.moveTo(cx - 14, flagY - 34); ctx.lineTo(cx + 30, flagY - 22); ctx.lineTo(cx - 14, flagY - 8); ctx.closePath(); ctx.fill();
    // Defeated rival shield tumbling down slope on right
    const rx = lerp(cx + 36, cx + 108, p2), ry = lerp(cy + 4, cy + 44, p2);
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(p2 * 2.4);
    ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, -14); ctx.lineTo(12, 6); ctx.lineTo(0, 16); ctx.lineTo(-12, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawStamp(ctx, cx + 88, cy - 46, '克敌制胜', '#dc2626', p3, -0.12);
  },

  // 88. sidestep: nimble figure hopping smoothly onto side bypass as red boulder whizzes past
  'sidestep'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Straight lane & dotted sidestep bypass arc
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 16); ctx.lineTo(cx + 148, cy + 16); ctx.stroke();
    ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 18, cy + 16); ctx.quadraticCurveTo(cx + 18, cy - 42, cx + 18, cy - 46); ctx.stroke(); ctx.restore();
    // Charging red obstacle arrow/boulder flying straight left -> right
    const bx = lerp(cx - 132, cx + 136, p2);
    ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx, cy + 6, 18 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawArrow(ctx, bx - 36, cy + 6, bx - 22, cy + 6, '#ef4444', 3, 8);
    // Nimble person hopping upward out of lane
    const hop = easeOut(seg(t, 0.25, 0.52));
    drawPerson(ctx, cx + 18, lerp(cy + 14, cy - 36, hop), 0.85, '#b45309', { leftArm: -0.9 * hop, rightArm: -0.9 * hop });
    drawTag(ctx, cx - 82, cy - 64, '直冲难题', '#ef4444', '#fff', 11);
    drawStamp(ctx, cx + 92, cy - 50, '巧妙规避', '#d97706', p3, -0.12);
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
      [-68, -24, 24, 16, 0.3, '#c084fc'], [-14, -30, 28, 18, -0.2, '#f59e0b'],
      [54, -22, 22, 16, 0.5, '#14b8a6'], [-52, 22, 30, 18, -0.4, '#84cc16'],
      [14, 18, 26, 20, 0.2, '#a855f7'], [68, 24, 24, 15, -0.3, '#fb923c'],
      [-8, -2, 18, 14, 0.6, '#38bdf8']
    ];
    spots.forEach(([x, y, rx, ry, rot, col], i) => {
      const sp = easeBack(seg(t, 0.26 + i * 0.06, 0.42 + i * 0.06));
      if (sp > 0.02) {
        ctx.save(); ctx.globalAlpha = 0.72; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sp, sp);
        ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      }
    });
    ctx.restore();
    drawTag(ctx, cx - 72, cy - 76, '杂色斑驳', '#7c3aed', '#fff', 12);
    drawStamp(ctx, cx + 88, cy + 44, '斑驳陆离', '#7c3aed', p3, -0.1);
  },

  // 90. antedate: timeline showing an older ancient scroll marker predating a 1900 marker
  'antedate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Horizontal timeline
    drawArrow(ctx, cx - 148, cy + 16, cx + 148, cy + 16, '#94a3b8', 3, 10);
    // Later reference date marker (1900)
    const rx = cx + 72;
    ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.arc(rx, cy + 16, 8 * p1, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, rx - 30, cy - 34, 60, 30, 6, '#f1f5f9', '#64748b', 2);
    ctx.fillStyle = '#334155'; ctx.font = '700 14px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('1900', rx, cy - 14);
    // Earlier event marker sliding backward to 1600
    const ax = lerp(rx, cx - 82, p2);
    ctx.fillStyle = '#4f46e5'; ctx.beginPath(); ctx.arc(ax, cy + 16, 10, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, ax - 32, cy - 42, 64, 34, 6, '#e0e7ff', '#4f46e5', 2.5);
    ctx.fillStyle = '#312e81'; ctx.font = '700 14px sans-serif'; ctx.fillText('1600', ax, cy - 20);
    // Backward arched span arrow
    if (p2 > 0.25) {
      ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(rx - 10, cy - 38); ctx.quadraticCurveTo(cx, cy - 82, ax + 14, cy - 46); ctx.stroke();
      drawTag(ctx, cx, cy - 74, '早于 (ante-)', '#4f46e5', '#fff', 11);
    }
    drawStamp(ctx, cx + 88, cy + 44, '年代更早', '#4f46e5', p3, -0.1);
  },

  // 91. interim: two permanent pillars connected by a temporary dashed bridge & hourglass
  'interim'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Two permanent pillars A and B
    rrect(ctx, cx - 134, cy - 28, 48, 82, 6, '#cbd5e1', '#334155', 2.5);
    rrect(ctx, cx + 86, cy - 28, 48, 82, 6, '#cbd5e1', '#334155', 2.5);
    ctx.fillStyle = '#1e293b'; ctx.font = '800 18px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('A', cx - 110, cy + 20); ctx.fillText('B', cx + 110, cy + 20);
    // Temporary dashed plank bridge spanning the interim gap
    const bw = lerp(0, 172, p2);
    ctx.save(); ctx.setLineDash([8, 6]);
    rrect(ctx, cx - 86, cy + 4, bw, 16, 4, '#e0f2fe', '#0284c7', 2.5);
    ctx.restore();
    // Small ticking hourglass above the gap
    const hy = cy - 36;
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 14, hy - 20); ctx.lineTo(cx + 14, hy - 20); ctx.lineTo(cx, hy);
    ctx.lineTo(cx + 14, hy + 20); ctx.lineTo(cx - 14, hy + 20); ctx.lineTo(cx, hy); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawTag(ctx, cx, cy - 72, '中间过渡期', '#0284c7', '#fff', 12);
    drawStamp(ctx, cx, cy + 46, '暂代过渡', '#0284c7', p3, -0.1);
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
        ctx.fillStyle = '#7c3aed'; ctx.beginPath(); ctx.arc(0, -8, 9, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-7, -4); ctx.lineTo(0, 8); ctx.lineTo(7, -4); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -8, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    });
    drawStamp(ctx, cx + 86, cy + 44, '无处不在', '#7c3aed', p3, -0.1);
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
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(wx - 22, wy); ctx.quadraticCurveTo(wx, wy - 12 * p2, wx + 22, wy); ctx.stroke();
    }
    if (p2 > 0.25) {
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 108, cy - 66); ctx.lineTo(cx - 94, cy - 40); ctx.lineTo(cx - 104, cy - 36); ctx.lineTo(cx - 88, cy - 10); ctx.stroke();
    }
    // Calm shield aura & unbothered person sipping teacup in center
    ctx.fillStyle = 'rgba(16,185,129,0.12)'; ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy + 2, 48 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx, cy + 16, 0.95, '#065f46', { headFill: '#d1fae5', leftArm: 0.4, rightArm: -0.2 });
    // Steaming teacup
    rrect(ctx, cx + 14, cy - 4, 14, 12, 3, '#ffffff', '#059669', 2);
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx + 21, cy - 8); ctx.quadraticCurveTo(cx + 25, cy - 16, cx + 19, cy - 22); ctx.stroke();
    drawStamp(ctx, cx + 92, cy - 46, '泰然自若', '#059669', p3, -0.1);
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
      drawPerson(ctx, px, cy + 20, 1.0 * p1, '#1e293b', { headFill: '#fecaca', leftArm: dir === 1 ? -0.4 : 0.6, rightArm: dir === -1 ? -0.4 : 0.6 });
      // Narrowed glowing red eye dot
      ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(px - dir * 5, cy - 15, 3, 0, Math.PI * 2); ctx.fill();
    });
    // Jagged crimson hostility lightning crackling across gap
    if (p2 > 0.1) {
      ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round';
      ctx.beginPath();
      const segs = 6;
      for (let i = 0; i <= segs; i++) {
        const x = lerp(cx - 52, cx + 52, i / segs);
        const y = cy - 14 + (i === 0 || i === segs ? 0 : (i % 2 === 0 ? -12 : 12) * Math.sin(t * 25 + i));
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    drawTag(ctx, cx, cy - 68, '剑拔弩张 · 敌意', '#b91c1c', '#fff', 12);
    drawStamp(ctx, cx, cy + 48, '深怀敌意', '#b91c1c', p3, -0.1);
  },

  // 95. calibrate: precision analog dial needle micro-tuned by gear until locking at 0.00
  'calibrate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Precision semicircular gauge dial
    const gx = cx - 18, gy = cy + 32, gr = 78 * p1;
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(gx, gy, gr, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Green exact zero zone at top center
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(gx, gy, gr - 8, -Math.PI / 2 - 0.14, -Math.PI / 2 + 0.14); ctx.stroke();
    // Tick marks
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * (gr - 14), gy + Math.sin(a) * (gr - 14));
      ctx.lineTo(gx + Math.cos(a) * (gr - 3), gy + Math.sin(a) * (gr - 3)); ctx.stroke();
    }
    // Damped oscillating needle settling precisely to -PI/2 (0.00)
    const err = (1 - p2) * Math.cos(p2 * Math.PI * 3.5) * 0.95;
    const na = -Math.PI / 2 + err;
    ctx.strokeStyle = Math.abs(err) < 0.08 ? '#059669' : '#0284c7'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(na) * (gr - 16), gy + Math.sin(na) * (gr - 16)); ctx.stroke();
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(gx, gy, 7, 0, Math.PI * 2); ctx.fill();
    // Micro-adjustment gear turning on right
    drawGear(ctx, cx + 104, cy + 8, 28, 10, p2 * Math.PI * 2, '#bae6fd', '#0284c7');
    drawTag(ctx, gx, cy - 68, Math.abs(err) < 0.08 ? '已归零 0.00' : '微调校准中', Math.abs(err) < 0.08 ? '#059669' : '#0284c7', '#fff', 12);
    drawStamp(ctx, cx + 96, cy - 48, '精密校准', '#0284c7', p3, -0.1);
  },

  // 96. xenophobe: brick fortress wall slamming up with lock against approaching foreign globe
  'xenophobe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Friendly foreign globe approaching from left
    const gx = lerp(cx - 125, cx - 84, p1);
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(gx, cy + 4, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(gx, cy + 4, 13, 28, 0, 0, Math.PI * 2); ctx.moveTo(gx - 28, cy + 4); ctx.lineTo(gx + 28, cy + 4); ctx.stroke();
    drawTag(ctx, gx, cy - 42, '外来事物', '#0284c7', '#fff', 11);
    // Heavy red brick barrier wall slamming upward in center
    const wh = lerp(16, 114, p2);
    rrect(ctx, cx - 14, cy + 56 - wh, 28, wh, 4, '#fca5a5', '#dc2626', 2.5);
    // Red prohibition circle-slash on wall
    if (p2 > 0.45) {
      ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.moveTo(cx - 12, cy - 12); ctx.lineTo(cx + 12, cy + 12); ctx.stroke();
    }
    // Fearful/hostile figure hiding behind wall on right
    drawPerson(ctx, cx + 82, cy + 20, 0.95, '#991b1b', { leftArm: -0.6, rightArm: 0.5 });
    drawStamp(ctx, cx + 88, cy - 52, '闭关排外', '#dc2626', p3, -0.12);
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
      drawPerson(ctx, cx + dx, cy + 16, s * p1, '#64748b', { headFill: '#cbd5e1', leftArm: 0.4, rightArm: 0.4 });
    });
    // Blank "?" mask sliding over center face
    const my = lerp(cy - 86, cy - 20, p2);
    ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, my, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.font = '800 20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('?', cx, my + 7);
    // Redacted name badge below
    rrect(ctx, cx - 44, cy + 38, 88, 22, 4, '#f1f5f9', '#64748b', 1.8);
    rrect(ctx, cx - 34, cy + 44, lerp(0, 68, p2), 10, 2, '#1e293b', null, 0);
    drawTag(ctx, cx, cy - 72, '无名无姓', '#475569', '#fff', 11);
    drawStamp(ctx, cx + 92, cy - 46, '隐姓埋名', '#64748b', p3, -0.1);
  },

  // 98. goad: pointed prod nudging hesitant figure with orange sparks into a sudden sprint
  'goad'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Ground line
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 52); ctx.lineTo(cx + 150, cy + 52); ctx.stroke();
    // Pointed goading spear/prod thrusting from left
    const prodX = lerp(cx - 138, cx - 42, easeOut(seg(t, 0.22, 0.45)));
    drawArrow(ctx, prodX - 58, cy + 8, prodX, cy + 8, '#ea580c', 4.5, 13);
    // Electric spark burst at contact point
    if (p2 > 0.1 && p2 < 0.65) drawSparkle(ctx, cx - 34, cy + 8, 14, '#f59e0b', t * 18);
    // Hesitant figure jolting forward into a sprint on right
    const runP = easeOut(seg(t, 0.36, 0.72));
    const px = lerp(cx - 14, cx + 104, runP);
    ctx.save(); ctx.translate(px, cy + 18); ctx.rotate(0.24 * runP);
    drawPerson(ctx, 0, 0, 0.95 * p1, '#1e293b', { leftArm: -0.6 * runP, rightArm: 0.7 * runP });
    ctx.restore();
    // Speed lines trailing behind runner
    if (runP > 0.2) {
      ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(px - 28, cy - 8 + i * 16); ctx.lineTo(px - 54, cy - 8 + i * 16); ctx.stroke();
      }
    }
    drawStamp(ctx, cx - 82, cy - 52, '刺痛驱策', '#ea580c', p3, -0.12);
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
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let x = cx - 138; x <= cx + 138; x += 6) {
      const clash = Math.sin((x - cx) * lerp(0.055, 0.14, p2) + p2 * 3.1 + t * 7) * 28 * p1;
      const y = cy - 6 + clash;
      if (x === cx - 138) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    // Fracture sparks where waves clash in center
    if (p2 > 0.3) {
      drawSparkle(ctx, cx, cy - 6, 15 * p2, '#ef4444', t * 14);
      drawCross(ctx, cx, cy - 6, 12 * p2, '#991b1b', 3.5);
    }
    drawTag(ctx, cx - 78, cy - 68, '声调冲突 · 失和', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 88, cy + 44, '离心不和', '#dc2626', p3, -0.12);
  },

  // 100. nurture: watering can sprinkling droplets onto sprout growing into a blooming flower
  'nurture'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30));
    const p2 = easeInOut(seg(t, 0.30, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.94));
    // Rich soil mound & cupped caring hands
    ctx.fillStyle = '#92400e';
    ctx.beginPath(); ctx.arc(cx, cy + 54, 46, Math.PI, 0); ctx.fill();
    // Tilted watering can on upper left
    ctx.save(); ctx.translate(cx - 82, cy - 32); ctx.rotate(lerp(0, 0.42, p1));
    rrect(ctx, -20, -14, 38, 28, 5, '#38bdf8', '#0369a1', 2);
    ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(40, -14); ctx.stroke();
    ctx.restore();
    // Blue water droplets falling onto sprout
    if (p1 > 0.5 && p2 < 0.85) {
      ctx.fillStyle = '#0ea5e9';
      for (let i = 0; i < 4; i++) {
        const dp = (t * 2.5 + i * 0.25) % 1;
        ctx.beginPath(); ctx.arc(cx - 34 + dp * 28, cy - 26 + dp * 62, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Growing stem, lush leaves & blooming flower
    const stemH = lerp(16, 76, p2);
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 44); ctx.lineTo(cx, cy + 44 - stemH); ctx.stroke();
    if (p2 > 0.25) {
      ctx.fillStyle = '#10b981';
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
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    drawStamp(ctx, cx + 92, cy - 42, '悉心培育', '#059669', p3, -0.1);
  }
});

// --- Bespoke Scenes 101-150 ---
Object.assign(SCENES, {
  // 101. censorious: magnifying glass scanning a manuscript while a red pen marks harsh crosses
  'censorious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Manuscript page
    ctx.save(); ctx.globalAlpha = p1;
    rrect(ctx, cx - 105, cy - 68, 170, 126, 8, '#ffffff', '#cbd5e1', 2);
    for (let i = 0; i < 5; i++) {
      rrect(ctx, cx - 86, cy - 48 + i * 21, 130 - (i % 2) * 24, 6, 3, '#cbd5e1');
    }
    ctx.restore();
    // Red flaw crosses appearing as lens scans
    const marks = [[-45, -45, 0.36], [10, -24, 0.48], [-62, -3, 0.58], [22, 18, 0.66]];
    marks.forEach(([mx, my, st]) => {
      const k = easeBack(seg(t, st, st + 0.10));
      if (k > 0.02) {
        drawCross(ctx, cx + mx, cy + my, 8 * k, '#E11D48', 3);
        ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(cx + mx, cy + my, 13 * k, 0, Math.PI * 2); ctx.stroke();
      }
    });
    // Magnifying glass gliding over text
    const lx = cx + lerp(-70, 35, p2), ly = cy + Math.sin(p2 * Math.PI * 3) * 26 - 10;
    ctx.save(); ctx.translate(lx, ly);
    ctx.strokeStyle = '#9f1239'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(18, 18); ctx.lineTo(42, 42); ctx.stroke();
    ctx.fillStyle = 'rgba(225,29,72,0.12)'; ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx + 110, cy - 52, 'CENSOR', '#E11D48', '#fff', 12);
    drawStamp(ctx, cx + 82, cy + 36, '吹毛求疵', '#E11D48', p3, -0.14);
  },

  // 102. dilettante: light purple feather skimming shallowly over easel, piano, and book
  'dilettante'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.save(); ctx.globalAlpha = p1;
    // Hobby 1: Painting easel (left)
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 118, cy + 54); ctx.lineTo(cx - 102, cy + 4); ctx.lineTo(cx - 86, cy + 54); ctx.stroke();
    rrect(ctx, cx - 124, cy + 8, 44, 30, 4, '#ede9fe', '#8B5CF6', 2);
    // Hobby 2: Mini piano keys (center)
    rrect(ctx, cx - 28, cy + 16, 56, 36, 4, '#ffffff', '#475569', 2);
    for (let i = 0; i < 4; i++) rrect(ctx, cx - 20 + i * 13, cy + 16, 7, 20, 1, '#1e293b');
    // Hobby 3: Open book (right)
    rrect(ctx, cx + 76, cy + 18, 52, 34, 4, '#fef3c7', '#d97706', 2);
    ctx.beginPath(); ctx.moveTo(cx + 102, cy + 18); ctx.lineTo(cx + 102, cy + 52); ctx.strokeStyle = '#d97706'; ctx.stroke();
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
    ctx.fillStyle = '#c4b5fd'; ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 2;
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
    rrect(ctx, cx - 56, cy + 44, 112, 16, 4, '#e0f2fe', '#0284C7', 2.5);
    // Fluted column rising
    const colH = lerp(12, 92, p1);
    rrect(ctx, cx - 26, cy + 44 - colH, 52, colH, 3, '#f0f9ff', '#0284C7', 2.5);
    ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2;
    for (let i = -14; i <= 14; i += 14) {
      ctx.beginPath(); ctx.moveTo(cx + i, cy + 42); ctx.lineTo(cx + i, cy + 46 - colH); ctx.stroke();
    }
    // Capital & heavy pediment roof descending onto pillar
    const roofY = lerp(cy - 92, cy - 52, p2);
    rrect(ctx, cx - 42, roofY, 84, 10, 3, '#bae6fd', '#0284C7', 2);
    ctx.fillStyle = '#0284C7'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 120, roofY); ctx.lineTo(cx, roofY - 36); ctx.lineTo(cx + 120, roofY); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Downward load arrows resisted cleanly
    if (p2 > 0.35) {
      const a = seg(t, 0.45, 0.72);
      drawArrow(ctx, cx - 78, roofY - 34, cx - 78, roofY - 8, `rgba(14,165,233,${a})`, 3, 8);
      drawArrow(ctx, cx + 78, roofY - 34, cx + 78, roofY - 8, `rgba(14,165,233,${a})`, 3, 8);
      drawSparkle(ctx, cx - 36, cy - 10, 9 * a, '#38bdf8', p2 * 2);
      drawSparkle(ctx, cx + 36, cy - 10, 9 * a, '#38bdf8', -p2 * 2);
    }
    drawStamp(ctx, cx + 96, cy + 28, '中流砥柱', '#0284C7', p3, -0.12);
  },

  // 104. prune: garden shears snipping unruly twigs off a bush beside a bowl of dried plums
  'prune'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Shrub trunk & core neat canopy
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 32, cy + 56); ctx.lineTo(cx - 32, cy + 4); ctx.stroke();
    ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#15803d'; ctx.lineWidth = 2.5;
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
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-28 * Math.cos(ang), -28 * Math.sin(ang));
    ctx.moveTo(0, 0); ctx.lineTo(-28 * Math.cos(ang), 28 * Math.sin(ang)); ctx.stroke();
    ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(10, -7, 6, 0, Math.PI * 2); ctx.arc(10, 7, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // Small bowl of dried prunes (dual meaning)
    ctx.fillStyle = '#581c87';
    [82, 98, 114].forEach((px, i) => { ctx.beginPath(); ctx.ellipse(cx + px, cy + 36 - (i % 2) * 5, 9, 6, 0.2, 0, Math.PI * 2); ctx.fill(); });
    ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx + 98, cy + 34, 24, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    drawStamp(ctx, cx + 88, cy - 20, '去芜存菁', '#7C3AED', p3, -0.12);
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
    rrect(ctx, cx + 48, cy - 34, 52, 34, 5, '#fef3c7', '#d97706', 2);
    rrect(ctx, cx + 10, cy + 12, 60, 32, 5, '#e0f2fe', '#0284c7', 2);
    ctx.restore();
    // Familiar wandering loop & moving pin
    ctx.strokeStyle = '#0f766e'; ctx.lineWidth = 3;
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
    rrect(ctx, cx - 135, cy - 68, 270, 124, 12, p2 > 0.2 ? '#ecfdf5' : '#f8fafc', p2 > 0.2 ? '#10B981' : '#cbd5e1', 2.5);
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
      rrect(ctx, -38, -22, 76, 30, 8, '#34d399', '#059669', 2);
      rrect(ctx, -44, -8, 12, 20, 4, '#10B981', '#059669', 2);
      rrect(ctx, 32, -8, 12, 20, 4, '#10B981', '#059669', 2);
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
      rrect(ctx, -14, 0, 28, 18, 4, '#d97706', '#b45309', 2);
      ctx.fillStyle = '#10B981';
      ctx.beginPath(); ctx.ellipse(-10, -14, 14, 7, -0.5, 0, Math.PI * 2); ctx.ellipse(10, -14, 14, 7, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    drawStamp(ctx, cx, cy - 48, '惬意融洽', '#10B981', p3, -0.08);
  },

  // 107. indifferent: dead-level brass scale unmoved by excited weights on either side
  'indifferent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Stand & fulcrum
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy - 46); ctx.lineTo(cx, cy + 54); ctx.moveTo(cx - 46, cy + 54); ctx.lineTo(cx + 46, cy + 54); ctx.stroke();
    // Beam stays strictly horizontal (barely micro-tremor)
    const tilt = Math.sin(p2 * Math.PI * 6) * 0.025 * (1 - p2);
    ctx.save(); ctx.translate(cx, cy - 36); ctx.rotate(tilt);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-102 * p1, 0); ctx.lineTo(102 * p1, 0); ctx.stroke();
    // Hanging pans
    [-94, 94].forEach(px => {
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px - 18, 44); ctx.moveTo(px, 0); ctx.lineTo(px + 18, 44); ctx.stroke();
      ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#64748B';
      ctx.beginPath(); ctx.arc(px, 44, 22, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
    // Excited sparks/weights bouncing on left & right, yet neutral face in center doesn't care
    if (p2 > 0.1) {
      drawSparkle(ctx, cx - 94, cy - 6 - Math.abs(Math.sin(p2 * 10)) * 18, 9, '#f59e0b', p2 * 3);
      drawSparkle(ctx, cx + 94, cy - 6 - Math.abs(Math.cos(p2 * 10)) * 18, 9, '#ef4444', -p2 * 3);
    }
    // Neutral expressionless face in center
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 8, cy); ctx.lineTo(cx - 3, cy); ctx.moveTo(cx + 3, cy); ctx.lineTo(cx + 8, cy);
    ctx.moveTo(cx - 7, cy + 9); ctx.lineTo(cx + 7, cy + 9); ctx.stroke();
    drawStamp(ctx, cx, cy - 68, '不偏不倚', '#64748B', p3, -0.06);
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
    drawGoblet('#b45309', '#78350f');
    ctx.save(); ctx.globalAlpha = p2 * 0.85;
    drawGoblet('#10B981', '#065f46');
    ctx.restore(); ctx.restore();
    // Sweeping time arc / decades indicator
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.5; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, cy - 4, 68, -Math.PI * 0.85, -Math.PI * 0.85 + p2 * Math.PI * 1.4); ctx.stroke();
    ctx.setLineDash([]);
    drawSparkle(ctx, cx - 44, cy - 40, 8 * p2, '#34d399', p2 * 2);
    drawSparkle(ctx, cx + 46, cy - 24, 10 * p2, '#10B981', -p2 * 2);
    drawStamp(ctx, cx + 86, cy + 32, '温润气场', '#059669', p3, -0.12);
  },

  // 109. meek: stern tall figure pointing while smaller figure bows gently and steps back
  'meek'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 56); ctx.lineTo(cx + 140, cy + 56); ctx.stroke();
    // Stern taller person on left
    drawPerson(ctx, cx - 78, cy + 12, 1.22 * p1, '#334155', { rightArm: lerp(0.4, -0.15, p2), leftArm: 1.0, headFill: '#fecaca' });
    // Sound/command lines from left
    if (p2 > 0.15) {
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(cx - 42, cy - 28, 12 + i * 10, -0.4, 0.4); ctx.stroke();
      }
    }
    // Meek smaller figure on right stepping back & bowing softly
    const mx = cx + lerp(32, 74, p2);
    ctx.save(); ctx.translate(mx, cy + 26); ctx.rotate(lerp(0, -0.22, p2));
    drawPerson(ctx, 0, 0, 0.88 * p1, '#6366F1', { leftArm: 1.15, rightArm: 1.15, headFill: '#e0e7ff' });
    ctx.restore();
    // Soft bending reed beside meek figure
    ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 118, cy + 56);
    ctx.quadraticCurveTo(cx + 118, cy + 18, cx + 118 + p2 * 22, cy - 10 + p2 * 14); ctx.stroke();
    drawStamp(ctx, cx + 6, cy - 58, '谦恭顺从', '#6366F1', p3, -0.1);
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
    ctx.fillStyle = '#92400e';
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 58); ctx.lineTo(cx - 64, cy + 58 - mh * 0.8); ctx.lineTo(cx + 18, cy + 58); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#b45309';
    ctx.beginPath(); ctx.moveTo(cx - 62, cy + 58); ctx.lineTo(cx + 26, cy + 58 - mh); ctx.lineTo(cx + 148, cy + 58); ctx.closePath(); ctx.fill();
    // Snow caps
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath(); ctx.moveTo(cx + 26, cy + 58 - mh); ctx.lineTo(cx + 4, cy + 58 - mh + 30); ctx.lineTo(cx + 26, cy + 58 - mh + 22); ctx.lineTo(cx + 50, cy + 58 - mh + 30); ctx.closePath(); ctx.fill();
    // Tiny soaring birds for vast scale
    const bx = cx + lerp(-90, -20, p2);
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2;
    [0, 18].forEach(d => {
      ctx.beginPath(); ctx.moveTo(bx + d - 6, cy - 42 + d * 0.4); ctx.quadraticCurveTo(bx + d, cy - 48 + d * 0.4, bx + d + 6, cy - 42 + d * 0.4); ctx.stroke();
    });
    drawStamp(ctx, cx - 72, cy + 22, '宏伟壮丽', '#D97706', p3, -0.12);
  },

  // 111. dearth: transparent water reservoir draining down to a single last drop over cracked earth
  'dearth'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Reservoir tank
    rrect(ctx, cx - 68, cy - 68, 136, 114, 10, '#fff7ed', '#EA580C', 3);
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
    ctx.fillStyle = '#EA580C';
    ctx.beginPath(); ctx.arc(cx, dy, 4.5, 0, Math.PI * 2); ctx.fill();
    // Cracked dry ground below
    ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 60); ctx.lineTo(cx + 120, cy + 60);
    ctx.moveTo(cx - 42, cy + 60); ctx.lineTo(cx - 52, cy + 67);
    ctx.moveTo(cx + 38, cy + 60); ctx.lineTo(cx + 48, cy + 67); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 38, 'LOW', '#EA580C', '#fff', 12);
    drawStamp(ctx, cx + 82, cy - 22, '供应不足', '#EA580C', p3, -0.12);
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
      drawTag(ctx, cx - 84, ty, lbl, lit ? '#2563EB' : '#cbd5e1', '#fff', 12);
    });
    // Rising glass car & person inside
    const carY = lerp(cy + 34, cy - 42, p2);
    ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 82); ctx.lineTo(cx, carY - 26); ctx.stroke();
    rrect(ctx, cx - 34, carY - 26, 68, 52, 6, 'rgba(219,234,254,0.85)', '#2563EB', 2.5);
    drawPerson(ctx, cx, carY + 8, 0.55 * p1, '#1d4ed8', { leftArm: lerp(0.5, -0.7, p2), rightArm: lerp(0.5, -0.7, p2) });
    // Uplifting arrows & sparkles
    drawArrow(ctx, cx + 72, cy + 34, cx + 72, cy - 52, '#2563EB', 3.5, 10);
    if (p2 > 0.5) drawSparkle(ctx, cx + 56, cy - 64, 10 * p2, '#60a5fa', p2 * 3);
    drawStamp(ctx, cx + 92, cy + 28, '拔高升华', '#2563EB', p3, -0.1);
  },

  // 113. extraneous: core circle blocking stray external noise shapes outside its perimeter
  'extraneous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Core boundary circle
    ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 48 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawGear(ctx, cx, cy, 22 * p1, 8, p2 * 2, '#bae6fd', '#0369a1');
    // Outer exclusion ring
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.arc(cx, cy, 66 * p1, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    // Extraneous shapes bouncing away from the boundary
    const items = [[-132, -48, -1], [128, -42, 1], [-126, 44, -1], [130, 42, 1]];
    items.forEach(([ix, iy, dir], idx) => {
      const bounce = p2 < 0.5 ? lerp(0, 0.55, p2 * 2) : lerp(0.55, -0.15, (p2 - 0.5) * 2);
      const x = cx + ix * (1 - bounce * 0.45), y = cy + iy * (1 - bounce * 0.35);
      rrect(ctx, x - 14, y - 14, 28, 28, 6, '#e2e8f0', '#64748b', 2);
      ctx.fillStyle = '#475569'; ctx.font = '700 14px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(idx % 2 === 0 ? '?' : '~', x, y);
      if (p2 > 0.48) drawCross(ctx, x, y, 10, '#ef4444', 2.5);
    });
    drawStamp(ctx, cx, cy - 72, '题外无关', '#475569', p3, -0.08);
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
    drawPerson(ctx, gx, cy + 16, 1.15 * p1, '#0369a1', { leftArm: lerp(0.5, -0.9, p2), rightArm: 0.35, headFill: '#fef3c7' });
    // Red bow tie
    ctx.fillStyle = '#0EA5E9';
    ctx.beginPath(); ctx.moveTo(gx, cy - 6); ctx.lineTo(gx - 9, cy - 11); ctx.lineTo(gx - 9, cy - 1); ctx.closePath();
    ctx.moveTo(gx, cy - 6); ctx.lineTo(gx + 9, cy - 11); ctx.lineTo(gx + 9, cy - 1); ctx.closePath(); ctx.fill();
    // Top hat tipping jauntily
    ctx.save(); ctx.translate(gx - 2, cy - 42 - Math.sin(p2 * Math.PI) * 14); ctx.rotate(lerp(0, -0.35, Math.sin(p2 * Math.PI)));
    rrect(ctx, -18, 0, 36, 5, 2, '#0f172a');
    rrect(ctx, -12, -20, 24, 21, 3, '#1e293b', '#0EA5E9', 2);
    ctx.restore();
    // Twirling walking cane
    ctx.save(); ctx.translate(gx + 26, cy + 14); ctx.rotate(Math.sin(p2 * Math.PI * 3) * 0.45);
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, 34); ctx.stroke();
    ctx.restore();
    drawSparkle(ctx, gx + 28, cy - 44, 10 * p2, '#38bdf8', p2 * 3);
    drawStamp(ctx, cx + 84, cy + 32, '风度翩翩', '#0EA5E9', p3, -0.1);
  },

  // 115. rostrum: Roman speaker's podium decorated with bronze ship prow beak & radiating voice waves
  'rostrum'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Speaker stepping behind podium
    drawPerson(ctx, cx - 22, cy - 12, 0.92 * p1, '#1e293b', { rightArm: lerp(0.4, -0.65, p2), leftArm: 0.7 });
    // Elevated oak/stone podium
    rrect(ctx, cx - 58, cy - 2, 72, 56, 5, '#fef3c7', '#B45309', 3);
    rrect(ctx, cx - 68, cy - 8, 92, 10, 4, '#d97706', '#92400e', 2);
    // Roman ship-prow beak (rostrum etymology) protruding from podium front
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 14, cy + 12); ctx.lineTo(cx + 52, cy + 20); ctx.lineTo(cx + 14, cy + 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Twin microphones on top
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 6, cy - 8); ctx.quadraticCurveTo(cx + 10, cy - 24, cx + 2, cy - 28); ctx.stroke();
    // Radiating speech waves across hall
    for (let i = 0; i < 3; i++) {
      const k = (p2 * 1.5 + i * 0.33) % 1;
      ctx.strokeStyle = `rgba(180,83,9,${(1 - k) * 0.85})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx + 16, cy - 34, 16 + k * 72, -0.55, 0.55); ctx.stroke();
    }
    drawStamp(ctx, cx + 88, cy + 30, '登台演说', '#B45309', p3, -0.1);
  },

  // 116. forestall: steel barrier dropping early to halt a rolling red hazard boulder before it hits a tower
  'forestall'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 48); ctx.lineTo(cx + 150, cy + 48); ctx.stroke();
    // Fragile tower on right
    rrect(ctx, cx + 82, cy - 34, 42, 82, 5, '#e0f2fe', '#0284c7', 2.5);
    rrect(ctx, cx + 92, cy - 16, 22, 16, 2, '#bae6fd');
    // Teal barrier dropping preemptively BEFORE boulder reaches center
    const gateY = lerp(cy - 92, cy - 42, easeOut(seg(t, 0.22, 0.46)));
    rrect(ctx, cx + 8, gateY, 16, 90, 4, '#0F766E', '#115e59', 2.5);
    // Rolling red hazard ball stopped cold at gate
    const bx = lerp(cx - 126, cx - 16, easeOut(seg(t, 0.26, 0.60)));
    ctx.save(); ctx.translate(bx, cy + 26); ctx.rotate(p2 * 5);
    ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 21 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fecaca'; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.stroke();
    ctx.restore();
    if (t > 0.58) drawSparkle(ctx, cx + 4, cy + 20, 12 * seg(t, 0.58, 0.72), '#14b8a6', 0.4);
    drawTag(ctx, cx + 16, cy - 68, '提前截停', '#0F766E', '#fff', 12);
    drawStamp(ctx, cx - 72, cy - 46, '先发制止', '#0F766E', p3, -0.12);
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
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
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
    ctx.fillStyle = '#4F46E5'; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.lineTo(16, 14); ctx.lineTo(-16, 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e0e7ff'; ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, -26); ctx.lineTo(18, -6); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Violent ocean wave crest
    ctx.strokeStyle = '#4338ca'; ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = -140; x <= 140; x += 14) {
      const y = cy + 48 + Math.sin(x * 0.06 + t * 14) * 10;
      x === -140 ? ctx.moveTo(cx + x, y) : ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    drawStamp(ctx, cx + 82, cy - 8, '狂飙突进', '#4F46E5', p3, -0.14);
  },

  // 118. onset: starting line bursting open with a crimson shockwave and three charging arrows
  'onset'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Vertical starting gate line on left
    ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 4; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.moveTo(cx - 106, cy - 72); ctx.lineTo(cx - 106, cy + 56); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 106, cy - 80, 'T = 0', '#DC2626', '#fff', 11);
    // Shockwave rings bursting from origin
    for (let i = 0; i < 2; i++) {
      const r = lerp(6, 86, clamp01(p2 * 1.2 - i * 0.25));
      ctx.strokeStyle = `rgba(220,38,38,${Math.max(0, 0.7 - r / 100)})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - 106, cy - 6, r, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
    }
    // Three surging attack arrows launching forward
    [-34, -6, 22].forEach((oy, i) => {
      const len = lerp(18 * p1, 185 - Math.abs(i - 1) * 28, easeOut(seg(t, 0.28 + i * 0.05, 0.68)));
      drawArrow(ctx, cx - 100, cy + oy, cx - 100 + len, cy + oy, i === 1 ? '#DC2626' : '#f87171', i === 1 ? 5 : 3.5, 13);
    });
    drawStamp(ctx, cx + 74, cy + 36, '攻势初起', '#DC2626', p3, -0.12);
  },

  // 119. rarefy: glass cylinder with rising piston expanding dense gas dots into thin airy space
  'rarefy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glass cylinder
    rrect(ctx, cx - 76, cy - 72, 152, 128, 10, '#f0f9ff', '#38BDF8', 2.5);
    // Rising piston lid
    const lidY = lerp(cy + 8, cy - 58, p2);
    rrect(ctx, cx - 72, lidY, 144, 10, 4, '#0284c7');
    ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, lidY); ctx.lineTo(cx, lidY - 22); ctx.stroke();
    // Molecules spreading out and becoming sparser/lighter
    for (let i = 0; i < 16; i++) {
      const col = i % 4, row = Math.floor(i / 4);
      const px = cx - 48 + col * 32 + Math.sin(t * 6 + i) * (4 + p2 * 10);
      const py = lerp(cy + 44 - row * 8, lidY + 20 + row * 24, p2);
      ctx.fillStyle = `rgba(14,165,233,${lerp(0.95, 0.35, p2)})`;
      ctx.beginPath(); ctx.arc(px, py, lerp(6, 4, p2) * p1, 0, Math.PI * 2); ctx.fill();
    }
    drawArrow(ctx, cx + 102, cy + 22, cx + 102, cy - 42, '#0284c7', 3, 9);
    drawStamp(ctx, cx - 96, cy - 42, '由密转稀', '#0284c7', p3, -0.12);
  },

  // 120. nugatory: massive gold bar on a seesaw unmoved by a microscopic dust speck on the other end
  'nugatory'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Fulcrum triangle
    ctx.fillStyle = '#64748b';
    ctx.beginPath(); ctx.moveTo(cx, cy + 20); ctx.lineTo(cx - 18, cy + 54); ctx.lineTo(cx + 18, cy + 54); ctx.closePath(); ctx.fill();
    // Heavily tilted plank (stays tilted left, completely unaffected)
    ctx.save(); ctx.translate(cx, cy + 20); ctx.rotate(-0.26);
    rrect(ctx, -124 * p1, -6, 248 * p1, 12, 4, '#cbd5e1', '#64748b', 2);
    // Heavy gold ingot on left end
    rrect(ctx, -112, -46, 62, 40, 6, '#f59e0b', '#b45309', 2.5);
    ctx.fillStyle = '#fff'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('1000t', -81, -22);
    ctx.restore();
    // Tiny trivial speck dropping onto right end with zero effect
    const sy = lerp(cy - 78, cy - 22, easeOut(seg(t, 0.30, 0.58)));
    ctx.fillStyle = '#94A3B8';
    ctx.beginPath(); ctx.arc(cx + 96, sy, 3.5, 0, Math.PI * 2); ctx.fill();
    // Dashed magnifying callout around tiny speck
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.arc(cx + 96, sy, 14, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx + 96, cy - 58, '0.00g', '#94A3B8', '#fff', 11);
    drawStamp(ctx, cx + 56, cy + 36, '无足轻重', '#64748b', p3, -0.1);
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
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(0, -24, 30, 0); ctx.quadraticCurveTo(0, 24, -30, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7C3AED'; ctx.beginPath(); ctx.arc(2, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(5, -3, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Future event (crescent & star) illuminated on right
    const rev = seg(t, 0.45, 0.72);
    if (rev > 0.05) {
      ctx.save(); ctx.globalAlpha = rev;
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx + 82, cy - 8, 24, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ede9fe'; ctx.beginPath(); ctx.arc(cx + 90, cy - 12, 20, 0, Math.PI * 2); ctx.fill();
      drawSparkle(ctx, cx + 52, cy - 34, 9, '#7C3AED', p2 * 3);
      ctx.restore();
    }
    drawStamp(ctx, cx + 62, cy + 36, '先见之明', '#7C3AED', p3, -0.1);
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
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + bx, cy + 34); ctx.lineTo(cx + bx, cy + 12); ctx.stroke();
      ctx.fillStyle = lit > 0.2 ? '#f59e0b' : '#cbd5e1';
      ctx.beginPath(); ctx.arc(cx + bx, cy + 8, 6 + lit * 3, 0, Math.PI * 2); ctx.fill();
    });
    // Forerunner sprinting ahead with torch
    const lx = cx + lerp(-40, 108, p2);
    drawPerson(ctx, lx, cy + 4, 1.0 * p1, '#0284C7', { rightArm: -0.7, leftArm: 0.7, headFill: '#bae6fd' });
    drawSparkle(ctx, lx + 20, cy - 22, 11, '#f59e0b', t * 6);
    // Followers trailing further back
    [-112, -82].forEach(fx => {
      drawPerson(ctx, cx + fx + p2 * 48, cy + 10, 0.78 * p1, '#64748b', { headFill: '#e2e8f0' });
    });
    drawStamp(ctx, cx - 20, cy - 54, '开路先驱', '#0284C7', p3, -0.1);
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
      ctx.fillStyle = i % 2 === 0 ? '#fee2e2' : '#fecaca';
      ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 26 * p1, Math.sin(a) * 18 * p1, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Jagged starburst inside brawl
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const r = i % 2 === 0 ? 34 * p2 : 16 * p2, a = (i * Math.PI) / 6 - p2 * 3;
      i === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
    // Flying exclamation symbols & tipped chair
    if (p2 > 0.15) {
      drawTag(ctx, cx - 88, cy - 42 - p2 * 10, '!@#', '#EF4444', '#fff', 13);
      drawTag(ctx, cx + 92, cy - 36 - p2 * 12, 'BAM!', '#b91c1c', '#fff', 12);
      ctx.save(); ctx.translate(cx + 88, cy + 32); ctx.rotate(lerp(0, 1.1, p2));
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(-12, 16); ctx.moveTo(-12, 2); ctx.lineTo(12, 2); ctx.lineTo(12, 16); ctx.stroke();
      ctx.restore();
    }
    drawStamp(ctx, cx - 64, cy + 34, '喧闹混战', '#EF4444', p3, -0.14);
  },

  // 124. ebullient: bright orange flask boiling over with rising joyful bubbles and sparkles
  'ebullient'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Flame beneath flask
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.moveTo(cx - 16, cy + 62); ctx.quadraticCurveTo(cx, cy + 36 - Math.sin(t * 25) * 6, cx + 16, cy + 62); ctx.fill();
    // Round-bottomed boiling flask
    ctx.fillStyle = '#ffedd5'; ctx.strokeStyle = '#F97316'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy + 18, 36 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rrect(ctx, cx - 15, cy - 38, 30, 30, 4, '#ffedd5', '#F97316', 3);
    // Bubbling orange liquid inside
    ctx.fillStyle = '#fb923c';
    ctx.beginPath(); ctx.arc(cx, cy + 20, 30 * p1, 0.1 * Math.PI, 0.9 * Math.PI); ctx.closePath(); ctx.fill();
    // Effervescent bubbles erupting up and outward
    for (let i = 0; i < 9; i++) {
      const k = clamp01(p2 * 1.4 - i * 0.08);
      if (k <= 0.01) continue;
      const bx = cx + Math.sin(i * 2.3) * (10 + k * 78);
      const by = lerp(cy - 18, cy - 82, k);
      ctx.fillStyle = i % 2 === 0 ? '#F97316' : '#fbbf24';
      ctx.beginPath(); ctx.arc(bx, by, 5 + (i % 3) * 3, 0, Math.PI * 2); ctx.fill();
    }
    drawSparkle(ctx, cx - 76, cy - 48, 11 * p2, '#f59e0b', p2 * 4);
    drawSparkle(ctx, cx + 78, cy - 42, 10 * p2, '#F97316', -p2 * 4);
    drawStamp(ctx, cx + 82, cy + 26, '热情洋溢', '#F97316', p3, -0.1);
  },

  // 125. disseminate: dandelion puff scattering winged seeds across a meadow that sprout shoots
  'disseminate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Ground line
    ctx.strokeStyle = '#86efac'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 54); ctx.lineTo(cx + 148, cy + 54); ctx.stroke();
    // Dandelion stem on left
    ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 96, cy + 54); ctx.quadraticCurveTo(cx - 102, cy + 12, cx - 90, cy - 18); ctx.stroke();
    ctx.fillStyle = '#dcfce7'; ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 90, cy - 22, 16 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 6 winged seeds drifting right in wind arcs & sprouting
    const targets = [[-22, 54], [24, 54], [68, 54], [112, 54], [4, 54], [92, 54]];
    targets.forEach(([tx, ty], i) => {
      const k = easeOut(seg(t, 0.28 + i * 0.05, 0.66 + i * 0.03));
      const sx = lerp(cx - 88, cx + tx, k);
      const sy = lerp(cy - 22, cy + ty - 6, k) - Math.sin(k * Math.PI) * (36 + (i % 3) * 14);
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy - 9); ctx.moveTo(sx - 5, sy - 11); ctx.lineTo(sx + 5, sy - 11); ctx.stroke();
      ctx.fillStyle = '#16A34A'; ctx.beginPath(); ctx.arc(sx, sy, 3.5, 0, Math.PI * 2); ctx.fill();
      if (k > 0.85) {
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.ellipse(cx + tx - 5, cy + 48, 6, 3, -0.5, 0, Math.PI * 2); ctx.ellipse(cx + tx + 5, cy + 48, 6, 3, 0.5, 0, Math.PI * 2); ctx.fill();
      }
    });
    drawStamp(ctx, cx + 48, cy - 52, '广为传播', '#16A34A', p3, -0.1);
  },

  // 126. sinew: braided crimson tendon fibers pulling taut to hoist a heavy iron weight
  'sinew'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left bone anchor & right weight block pulled closer as sinew flexes
    const pull = lerp(0, 34, p2);
    rrect(ctx, cx - 134, cy - 26, 28, 52, 10, '#f1f5f9', '#64748b', 2.5);
    // Braided crimson tendon strands tightening & bulging in center
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = i % 2 === 0 ? '#B91C1C' : '#ef4444'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx - 106, cy + i * 7);
      ctx.quadraticCurveTo(cx - 16 - pull * 0.3, cy + i * (12 + p2 * 8), cx + 64 - pull, cy + i * 7);
      ctx.stroke();
    }
    // Heavy iron weight lifted/pulled
    const wx = cx + 64 - pull;
    rrect(ctx, wx, cy - 28, 54, 56, 8, '#334155', '#0f172a', 2.5);
    ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('500kg', wx + 27, cy + 5);
    // Kinetic tension sparks
    if (p2 > 0.35) {
      drawSparkle(ctx, cx - 28, cy - 36, 9 * p2, '#ef4444', p2 * 2);
      drawSparkle(ctx, cx - 28, cy + 36, 9 * p2, '#ef4444', -p2 * 2);
    }
    drawStamp(ctx, cx + 6, cy - 64, '筋骨之力', '#B91C1C', p3, -0.08);
  },

  // 127. chivalrous: gallant knight laying a royal-blue cloak over a puddle for another to cross
  'chivalrous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Rain puddle in middle
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy + 48, 54 * p1, 13 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Gallant knight bowing on left, extending royal blue cloak across puddle
    drawPerson(ctx, cx - 86, cy + 12, 1.05 * p1, '#1D4ED8', { rightArm: lerp(0.5, 0.1, p2), headFill: '#dbeafe' });
    // Plume crest on knight's head
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 86, cy - 36, 12, Math.PI, Math.PI * 1.85); ctx.stroke();
    // Flowing cloak unfurling cleanly over puddle
    const cloakW = lerp(10, 96, easeOut(seg(t, 0.28, 0.56)));
    rrect(ctx, cx - 48, cy + 38, cloakW, 14, 6, '#1D4ED8', '#1e40af', 2);
    // Companion stepping across dry-shod
    const gx = cx + lerp(96, 18, easeInOut(seg(t, 0.46, 0.76)));
    drawPerson(ctx, gx, cy + 10, 1.0 * p1, '#be185d', { headFill: '#fce7f3' });
    drawSparkle(ctx, cx, cy - 12, 10 * p2, '#f59e0b', p2 * 2);
    drawStamp(ctx, cx, cy - 62, '骑士风度', '#1D4ED8', p3, -0.08);
  },

  // 128. clarity: wiper sweeping away murky fog from a glass pane to reveal a sparkling diamond
  'clarity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glass window frame
    rrect(ctx, cx - 126, cy - 68, 252, 124, 12, '#ecfeff', '#06B6D4', 3);
    // Crisp faceted diamond at center
    ctx.fillStyle = '#22d3ee'; ctx.strokeStyle = '#0891b2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx + 34, cy - 8); ctx.lineTo(cx, cy + 32); ctx.lineTo(cx - 34, cy - 8); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 34, cy - 8); ctx.lineTo(cx + 34, cy - 8); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx, cy + 32); ctx.stroke();
    // Frosted fog layer receding from left to right as wiper sweeps
    const sweepX = lerp(cx - 122, cx + 122, p2);
    if (sweepX < cx + 120) {
      rrect(ctx, sweepX, cy - 64, cx + 122 - sweepX, 116, 6, 'rgba(148,163,184,0.78)');
    }
    // Glowing cyan wiper bar
    ctx.strokeStyle = '#06B6D4'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sweepX, cy - 72); ctx.lineTo(sweepX, cy + 60); ctx.stroke();
    if (p2 > 0.55) {
      drawSparkle(ctx, cx - 44, cy - 32, 10 * p2, '#06B6D4', p2 * 3);
      drawSparkle(ctx, cx + 42, cy + 16, 8 * p2, '#0891b2', -p2 * 3);
    }
    drawStamp(ctx, cx + 76, cy - 42, '清晰透彻', '#06B6D4', p3, -0.1);
  },

  // 129. lackluster: center trophy losing its golden shine and turning flat dull grey
  'lackluster'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Shelf
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 135, cy + 52); ctx.lineTo(cx + 135, cy + 52); ctx.stroke();
    // Left & right bright stars (for contrast)
    [-92, 92].forEach(ox => {
      drawSparkle(ctx, cx + ox, cy - 4, 24 * p1, '#fbbf24', 0);
    });
    // Center gem/trophy dimming from gold to dull matte grey
    ctx.save(); ctx.translate(cx, cy); ctx.scale(p1, p1);
    ctx.fillStyle = p2 < 0.4 ? '#fbbf24' : '#9ca3af';
    ctx.strokeStyle = '#6B7280'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-26, -34); ctx.lineTo(26, -34); ctx.lineTo(18, 12); ctx.lineTo(-18, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, -6, 12, 12, 26, 2, '#9ca3af', '#6B7280', 2);
    rrect(ctx, -22, 38, 44, 10, 3, '#6B7280');
    ctx.restore();
    // Fading gleam & dust cloud settling
    const gleam = Math.max(0, 1 - p2 * 1.4);
    if (gleam > 0.05) drawSparkle(ctx, cx + 22, cy - 40, 12 * gleam, '#f59e0b', 0.4);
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
    ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 1.6;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 146, cy + i * 11); ctx.lineTo(cx - 146 + 292 * p1, cy + i * 11); ctx.stroke();
    }
    // Musical notes progressing rightward
    const notes = [[-110, 10], [-72, -2], [-34, 8], [8, -10]];
    notes.forEach(([nx, ny], i) => {
      const k = easeBack(seg(t, 0.16 + i * 0.09, 0.34 + i * 0.09));
      if (k <= 0.02) return;
      ctx.fillStyle = '#9333EA'; ctx.strokeStyle = '#9333EA'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(cx + nx, cy + ny, 7 * k, 5 * k, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + nx + 6, cy + ny); ctx.lineTo(cx + nx + 6, cy + ny - 26 * k); ctx.stroke();
    });
    // Coda symbol (crossed oval) & final double barline
    const ck = easeBack(seg(t, 0.50, 0.72));
    if (ck > 0.02) {
      ctx.save(); ctx.translate(cx + 76, cy - 2); ctx.scale(ck, ck);
      ctx.strokeStyle = '#7e22ce'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, 0, 16, 22, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.moveTo(0, -30); ctx.lineTo(0, 30); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = '#581c87'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + 124, cy - 22); ctx.lineTo(cx + 124, cy + 22); ctx.stroke();
      ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx + 134, cy - 22); ctx.lineTo(cx + 134, cy + 22); ctx.stroke();
    }
    drawStamp(ctx, cx - 56, cy - 58, '优雅终曲', '#9333EA', p3, -0.1);
  },

  // 131. default: contract paper with overdue clock as debtor walks away leaving an unfulfilled void
  'default'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Formal contract sheet on left
    rrect(ctx, cx - 128, cy - 64, 114, 118, 8, '#ffffff', '#94a3b8', 2.5);
    for (let i = 0; i < 4; i++) rrect(ctx, cx - 110, cy - 44 + i * 16, 78, 5, 2, '#cbd5e1');
    // Unpaid / unsigned red box
    rrect(ctx, cx - 110, cy + 22, 78, 22, 4, '#fee2e2', '#DC2626', 2);
    if (p2 > 0.35) drawCross(ctx, cx - 71, cy + 33, 8 * seg(t, 0.35, 0.55), '#DC2626', 3);
    // Ticking deadline clock above
    ctx.fillStyle = '#fef2f2'; ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 20, cy - 56, 18 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 20, cy - 56); ctx.lineTo(cx - 20 + Math.cos(p2 * 6) * 11, cy - 56 + Math.sin(p2 * 6) * 11); ctx.stroke();
    // Person turning away and walking off right
    const px = cx + lerp(28, 116, p2);
    drawPerson(ctx, px, cy + 16, 1.0 * p1, '#64748b', { leftArm: 0.7, rightArm: 0.4, headFill: '#e2e8f0' });
    drawTag(ctx, cx + 62, cy - 52, 'OVERDUE', '#DC2626', '#fff', 11);
    drawStamp(ctx, cx + 52, cy + 28, '履约违背', '#DC2626', p3, -0.12);
  },

  // 132. valiant: brave figure holding up a shining shield against roaring flames without flinching
  'valiant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Roaring flame tongues surging from right
    const flameX = cx + lerp(140, 26, p2);
    ctx.fillStyle = '#f97316';
    ctx.beginPath(); ctx.moveTo(cx + 150, cy - 42); ctx.quadraticCurveTo(flameX + 20, cy - 18, flameX, cy);
    ctx.quadraticCurveTo(flameX + 24, cy + 24, cx + 150, cy + 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(cx + 150, cy - 22); ctx.quadraticCurveTo(flameX + 34, cy - 6, flameX + 18, cy + 2);
    ctx.quadraticCurveTo(flameX + 36, cy + 14, cx + 150, cy + 22); ctx.closePath(); ctx.fill();
    // Brave hero stepping forward on left
    const hx = cx + lerp(-94, -46, p1);
    drawPerson(ctx, hx, cy + 14, 1.12, '#9a3412', { rightArm: -0.1, leftArm: 0.8, headFill: '#fed7aa' });
    // Gleaming shield raised firmly blocking the flames
    ctx.fillStyle = '#EA580C'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(hx + 22, cy - 26); ctx.lineTo(hx + 52, cy - 18); ctx.lineTo(hx + 50, cy + 18);
    ctx.quadraticCurveTo(hx + 36, cy + 36, hx + 22, cy + 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawSparkle(ctx, hx + 52, cy - 2, 13 * p2, '#fde047', t * 5);
    drawStamp(ctx, cx - 58, cy - 58, '英勇无畏', '#EA580C', p3, -0.1);
  },

  // 133. deprecate: glowing trophy bar pushed down and shrunk by disapproving downward arrows
  'deprecate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Floor baseline
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 54); ctx.lineTo(cx + 120, cy + 54); ctx.stroke();
    // Proud pedestal bar shrinking downward under deprecation
    const bh = lerp(96 * p1, 30, p2);
    rrect(ctx, cx - 34, cy + 54 - bh, 68, bh, 6, p2 < 0.5 ? '#fda4af' : '#e2e8f0', '#BE123C', 2.5);
    // Crown/star on top shrinking and dimming
    const sc = lerp(1.1, 0.45, p2);
    drawSparkle(ctx, cx, cy + 54 - bh - 16, 16 * sc, '#f59e0b', 0);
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
    rrect(ctx, cx - 146, cy + 36, 292, 16, 8, '#e7e5e4', '#78716C', 2);
    // Identical stamped cards sliding rightward
    for (let i = 0; i < 4; i++) {
      const k = seg(t, 0.12 + i * 0.14, 0.95);
      if (k <= 0.01) continue;
      const x = lerp(cx - 96, cx + 118, k);
      rrect(ctx, x - 24, cy + 4, 48, 30, 4, '#f5f5f4', '#78716C', 2);
      ctx.fillStyle = '#57534e'; ctx.font = '700 10px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('BLAH', x, cy + 23);
    }
    // Mechanical lead-type stamp clacking up and down on left
    const pressY = cy - 42 + Math.abs(Math.sin(p2 * Math.PI * 4)) * 34;
    ctx.strokeStyle = '#57534e'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(cx - 96, cy - 84); ctx.lineTo(cx - 96, pressY); ctx.stroke();
    rrect(ctx, cx - 126, pressY, 60, 18, 4, '#78716C', '#44403c', 2);
    drawTag(ctx, cx - 96, cy - 68, '套印', '#78716C', '#fff', 11);
    drawStamp(ctx, cx + 62, cy - 46, '陈词滥调', '#78716C', p3, -0.1);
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
      ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.arc(lx, ly, 10 * p1, 0, Math.PI * 2); ctx.fill();
      const rx = lerp(cx + 115 - (i % 2) * 24, cx + Math.cos(a + 0.65) * 44, p2);
      const ry = lerp(cy - 44 + i * 22, cy + Math.sin(a + 0.65) * 36, p2);
      ctx.fillStyle = '#6366f1'; ctx.beginPath(); ctx.arc(rx, ry, 10 * p1, 0, Math.PI * 2); ctx.fill();
      if (p2 > 0.55) {
        ctx.strokeStyle = 'rgba(236,72,153,0.35)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
      }
    }
    drawStamp(ctx, cx, cy - 68, '融汇交际', '#EC4899', p3, -0.08);
  },

  // 136. prerogative: VIP velvet-rope lane where a glowing royal key holder passes straight through
  'prerogative'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Regular waiting lane (bottom) vs VIP lane (top)
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 12); ctx.lineTo(cx + 140, cy + 12); ctx.stroke(); ctx.setLineDash([]);
    // Waiting crowd behind closed rope on bottom lane
    [-112, -84, -56].forEach(ox => {
      ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(cx + ox, cy + 36, 10 * p1, 0, Math.PI * 2); ctx.fill();
    });
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 26, cy + 20); ctx.lineTo(cx - 26, cy + 54); ctx.stroke();
    // Golden VIP gate opening on upper lane
    rrect(ctx, cx + 62, cy - 58, 14, 58, 4, '#f59e0b', '#b45309', 2);
    const vipX = cx + lerp(-112, 108, p2);
    // VIP person with glowing purple badge
    drawPerson(ctx, vipX, cy - 20, 0.85 * p1, '#7C3AED', { headFill: '#ede9fe' });
    drawSparkle(ctx, vipX, cy - 58, 10 * p2, '#f59e0b', p2 * 3);
    drawTag(ctx, cx - 86, cy - 64, 'VIP 特权', '#7C3AED', '#fff', 11);
    drawStamp(ctx, cx + 62, cy + 36, '专属特权', '#7C3AED', p3, -0.1);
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
    ctx.fillStyle = '#0369A1'; ctx.strokeStyle = '#0c4a6e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, -6, 16 * p1, Math.PI, 0); ctx.lineTo(22 * p1, 16 * p1); ctx.lineTo(-22 * p1, 16 * p1); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Four scattered people converging toward center
    [[-132, -46], [132, -46], [-132, 42], [132, 42]].forEach(([sx, sy]) => {
      const px = cx + lerp(sx, sx * 0.42, p2), py = cy + lerp(sy, sy * 0.42, p2);
      ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.arc(px, py, 9 * p1, 0, Math.PI * 2); ctx.fill();
      drawArrow(ctx, cx + sx * 0.85, cy + sy * 0.85, px, py, 'rgba(3,105,161,0.45)', 2, 7);
    });
    drawStamp(ctx, cx, cy - 68, '正式传召', '#0369A1', p3, -0.08);
  },

  // 138. rampant: wild emerald ivy vines bursting out of a cracked pot and overrunning a fence
  'rampant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Wooden picket fence being overtaken
    for (let i = -3; i <= 3; i++) {
      rrect(ctx, cx + i * 38 - 7, cy - 6, 14, 62, 3, '#fef3c7', '#b45309', 1.8);
    }
    // Cracked pot at center bottom
    rrect(ctx, cx - 26, cy + 28, 52, 28, 5, '#d97706', '#92400e', 2.5);
    // Sprawling vines shooting out in 4 wild curves
    const dirs = [[-136, -54], [-72, -74], [76, -72], [138, -48]];
    dirs.forEach(([dx, dy], i) => {
      const k = easeOut(seg(t, 0.22 + i * 0.05, 0.72));
      const ex = cx + dx * k, ey = cy + 24 + dy * k;
      ctx.strokeStyle = '#15803D'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx, cy + 26); ctx.quadraticCurveTo(cx + dx * 0.4 * k, cy - 20, ex, ey); ctx.stroke();
      // Rapid leafy shoots along vine
      for (let j = 1; j <= 3; j++) {
        const lk = (j / 3) * k;
        const lx = cx + dx * lk, ly = cy + 24 + dy * lk;
        ctx.fillStyle = j % 2 === 0 ? '#22c55e' : '#16a34a';
        ctx.beginPath(); ctx.ellipse(lx, ly, 10 * p1, 5 * p1, (i < 2 ? -0.6 : 0.6), 0, Math.PI * 2); ctx.fill();
      }
    });
    drawStamp(ctx, cx, cy - 66, '肆意猖獗', '#15803D', p3, -0.1);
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
    rrect(ctx, cx - 34, cy + 56 - th, 68, th, 4, '#fee2e2', '#991B1B', 3);
    // Battlements on top
    for (let i = -28; i <= 20; i += 24) rrect(ctx, cx + i, cy + 44 - th, 14, 14, 2, '#991B1B');
    // Shield emblem on tower
    ctx.fillStyle = '#991B1B'; ctx.beginPath(); ctx.arc(cx, cy + 12, 12 * p1, 0, Math.PI * 2); ctx.fill();
    // Two challengers halting at respectful distance & backing slightly
    const dist = lerp(74, 108, p2);
    drawPerson(ctx, cx - dist, cy + 22, 0.85 * p1, '#475569', { rightArm: -0.6, headFill: '#e2e8f0' });
    drawPerson(ctx, cx + dist, cy + 22, 0.85 * p1, '#475569', { leftArm: -0.6, headFill: '#e2e8f0' });
    drawStamp(ctx, cx, cy - 72, '威名赫赫', '#991B1B', p3, -0.08);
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
    drawPerson(ctx, cx - 56, cy - 4, 0.92 * p1, '#92400e', { rightArm: lerp(0.3, -0.7, p2), leftArm: -0.4 });
    rrect(ctx, cx - 82, cy + 4, 52, 50, 5, '#fef3c7', '#D97706', 2.5);
    // Open book on pulpit
    rrect(ctx, cx - 72, cy - 4, 32, 10, 2, '#fff', '#b45309', 1.8);
    // Golden sermon waves reaching seated listeners on right
    for (let i = 0; i < 3; i++) {
      const k = (p2 * 1.4 + i * 0.3) % 1;
      ctx.strokeStyle = `rgba(217,119,6,${(1 - k) * 0.85})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx - 24, cy - 22, 14 + k * 66, -0.45, 0.55); ctx.stroke();
    }
    [42, 76, 110].forEach(lx => {
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx + lx, cy + 28, 9 * p1, 0, Math.PI * 2); ctx.fill();
      rrect(ctx, cx + lx - 10, cy + 38, 20, 16, 4, '#fde68a', '#d97706', 1.5);
    });
    drawStamp(ctx, cx + 68, cy - 48, '宣讲布道', '#D97706', p3, -0.1);
  },

  // 141. penchant: tilted heart-needle leaning irresistibly toward a glowing magenta magnet
  'penchant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glowing attraction magnet on right
    ctx.save(); ctx.translate(cx + 96, cy - 8); ctx.scale(p1, p1);
    ctx.strokeStyle = '#DB2777'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 24, -Math.PI * 0.5, Math.PI * 0.5, true); ctx.stroke();
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 14;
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
    ctx.fillStyle = '#DB2777';
    ctx.beginPath(); ctx.arc(-6, -86, 8, 0, Math.PI * 2); ctx.arc(6, -86, 8, 0, Math.PI * 2);
    ctx.moveTo(-13, -82); ctx.lineTo(0, -68); ctx.lineTo(13, -82); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.arc(cx - 42, cy + 50, 7, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx - 64, cy - 58, '心向迷恋', '#DB2777', p3, -0.1);
  },

  // 142. surreptitious: cloaked figure tiptoeing behind a brick corner away from a sweeping flashlight cone
  'surreptitious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Night alley backdrop
    rrect(ctx, cx - 148, cy - 72, 296, 130, 12, '#1e293b', '#334155', 2);
    // Sweeping spotlight cone from top-left swinging away
    const beamAng = lerp(0.55, -0.22, p2);
    ctx.save(); ctx.translate(cx - 126, cy - 60); ctx.rotate(beamAng);
    const g = ctx.createLinearGradient(0, 0, 180, 0);
    g.addColorStop(0, 'rgba(253,224,71,0.45)'); g.addColorStop(1, 'rgba(253,224,71,0.02)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(185, -36); ctx.lineTo(185, 36); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Brick wall corner hiding the sneaky figure
    rrect(ctx, cx + 18, cy - 20, 42, 74, 4, '#475569', '#64748b', 2);
    // Tiptoeing figure slipping secret envelope behind wall
    const sx = cx + lerp(76, 108, p2);
    drawPerson(ctx, sx, cy + 16, 0.92 * p1, '#cbd5e1', { leftArm: 0.9, rightArm: 0.2, headFill: '#94a3b8' });
    rrect(ctx, sx + 12, cy + 2, 18, 12, 2, '#fef08a', '#eab308', 1.5);
    drawTag(ctx, cx - 72, cy + 36, 'SHH...', '#334155', '#e2e8f0', 11);
    drawStamp(ctx, cx + 52, cy - 48, '偷偷摸摸', '#334155', p3, -0.1);
  },

  // 143. crucial: bold X-shaped crossroads where locking the central crimson keystone lights up the path
  'crucial'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Bold X crossroads (crux etymology)
    ctx.strokeStyle = p2 > 0.55 ? '#fda4af' : '#cbd5e1'; ctx.lineWidth = 20; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 108, cy - 58); ctx.lineTo(cx + 108, cy + 54);
    ctx.moveTo(cx - 108, cy + 54); ctx.lineTo(cx + 108, cy - 58); ctx.stroke();
    // Center glowing dashed road lines
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(cx - 102, cy - 54); ctx.lineTo(cx + 102, cy + 50);
    ctx.moveTo(cx - 102, cy + 50); ctx.lineTo(cx + 102, cy - 54); ctx.stroke(); ctx.setLineDash([]);
    // Crimson keystone dropping cleanly into exact intersection
    const ky = lerp(cy - 86, cy - 2, easeBack(seg(t, 0.28, 0.62)));
    ctx.save(); ctx.translate(cx, ky); ctx.rotate(Math.PI / 4);
    rrect(ctx, -18, -18, 36, 36, 5, '#E11D48', '#881337', 3);
    ctx.restore();
    // Radiating pulse once locked in
    if (p2 > 0.55) {
      const k = seg(t, 0.55, 0.85);
      ctx.strokeStyle = `rgba(225,29,72,${1 - k})`; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(cx, cy - 2, 24 + k * 64, 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, cx, cy - 2, 12, '#fff', p2 * 3);
    }
    drawStamp(ctx, cx + 82, cy - 56, '决定关键', '#E11D48', p3, -0.1);
  },

  // 144. carp: tiny nitpicking beak pecking relentlessly at one microscopic speck on a spotless canvas
  'carp'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Spotless framed artwork on left
    rrect(ctx, cx - 134, cy - 58, 126, 108, 8, '#ffffff', '#cbd5e1', 3);
    // One microscopic speck on the canvas
    ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.arc(cx - 28, cy - 6, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.arc(cx - 28, cy - 6, 12 * p1, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    // Pecking bird head bobbing repeatedly at the tiny speck
    const peck = Math.abs(Math.sin(p2 * Math.PI * 6));
    const bx = cx + 44 - peck * 46, by = cy - 6 + peck * 4;
    ctx.fillStyle = '#fdba74'; ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx + 26, by, 20 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Sharp pecking beak
    ctx.fillStyle = '#EA580C';
    ctx.beginPath(); ctx.moveTo(bx + 8, by - 7); ctx.lineTo(bx - 16, by); ctx.lineTo(bx + 8, by + 7); ctx.closePath(); ctx.fill();
    // Angry eye
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(bx + 20, by - 5, 3, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.2) drawTag(ctx, cx + 88, cy - 48 - peck * 6, '挑刺?!', '#EA580C', '#fff', 12);
    drawStamp(ctx, cx + 68, cy + 36, '吹毛求疵', '#EA580C', p3, -0.1);
  },

  // 145. catastrophe: rising golden trajectory suddenly snapping straight down into a jagged crimson chasm
  'catastrophe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Grid frame
    ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 52); ctx.lineTo(cx + 140, cy + 52);
    ctx.moveTo(cx - 140, cy - 64); ctx.lineTo(cx - 140, cy + 52); ctx.stroke();
    // Rising path (phase 1) then sudden catastrophic plunge (phase 2: cata = down, strophe = turn)
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 28); ctx.lineTo(cx - 134 + 126 * p1, cy + 28 - 76 * p1); ctx.stroke();
    if (p2 > 0.02) {
      const ex = lerp(cx - 8, cx + 86, p2), ey = lerp(cy - 48, cy + 54, p2 * p2);
      ctx.strokeStyle = '#B91C1C'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 8, cy - 48); ctx.lineTo(ex, ey); ctx.stroke();
      // Shattering debris blocks at impact
      if (p2 > 0.7) {
        const k = seg(t, 0.60, 0.85);
        [[-22, -16], [18, -22], [30, -8]].forEach(([dx, dy]) => {
          rrect(ctx, cx + 86 + dx * k, cy + 48 + dy * k, 10, 10, 2, '#ef4444');
        });
      }
    }
    // Snap/fracture flash at peak
    if (p2 > 0.05) drawSparkle(ctx, cx - 8, cy - 48, 12 * Math.min(1, p2 * 2), '#dc2626', 0.4);
    drawStamp(ctx, cx - 64, cy - 52, '灭顶之灾', '#B91C1C', p3, -0.12);
  },

  // 146. oust: firm red ejecting piston pushing a seated official cleanly off a podium chair
  'oust'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Executive chair on raised dais
    rrect(ctx, cx - 54, cy + 44, 108, 14, 4, '#e2e8f0', '#64748b', 2);
    rrect(ctx, cx - 22, cy - 12, 44, 42, 6, '#fef2f2', '#991b1b', 2.5);
    rrect(ctx, cx - 26, cy + 26, 52, 10, 4, '#991b1b');
    // Red spring/arrow pushing from left
    const pushX = lerp(cx - 134, cx - 28, easeOut(seg(t, 0.28, 0.58)));
    drawArrow(ctx, cx - 144, cy + 4, pushX, cy + 4, '#DC2626', 5, 13);
    // Seated figure ejected cleanly rightward & tilting out
    const ox = cx + lerp(0, 118, easeInOut(seg(t, 0.38, 0.76)));
    const oy = cy + 6 - Math.sin(seg(t, 0.38, 0.76) * Math.PI) * 28;
    ctx.save(); ctx.translate(ox, oy); ctx.rotate(lerp(0, 0.45, seg(t, 0.38, 0.76)));
    drawPerson(ctx, 0, 0, 0.92 * p1, '#475569', { leftArm: -0.7, rightArm: -0.5, headFill: '#fecaca' });
    ctx.restore();
    drawTag(ctx, cx + 110, cy - 56, 'EXIT →', '#DC2626', '#fff', 11);
    drawStamp(ctx, cx - 68, cy - 52, '罢免驱逐', '#DC2626', p3, -0.12);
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
    rrect(ctx, cx - 44, cy - 58, 88, 114, 8, '#1E3A8A', '#0f172a', 3);
    rrect(ctx, cx - 34, cy - 46, 68, 90, 4, '#1e40af', '#60a5fa', 1.5);
    ctx.fillStyle = '#ffffff'; ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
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
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 26, cy + 56); ctx.quadraticCurveTo(cx - 32, cy + 12, cx - 20, cy - 22); ctx.stroke();
    // Crown transitioning from slate to hoary silver-white frost
    const crownCol = p2 > 0.4 ? '#e2e8f0' : '#94a3b8';
    [[-54, -28, 28], [-16, -44, 34], [22, -26, 26]].forEach(([ox, oy, r]) => {
      ctx.fillStyle = crownCol; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + ox, cy + oy, r * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Ancient stone tablet on right
    rrect(ctx, cx + 52, cy + 2, 54, 54, 8, '#f1f5f9', '#64748B', 2.5);
    ctx.fillStyle = '#64748B'; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('1000y', cx + 79, cy + 32);
    // Gentle falling frost flakes
    ctx.fillStyle = '#cbd5e1';
    for (let i = 0; i < 8; i++) {
      const fx = cx - 120 + i * 34, fy = cy - 72 + ((t * 90 + i * 27) % 124);
      ctx.beginPath(); ctx.arc(fx, fy, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    drawStamp(ctx, cx + 74, cy - 48, '古旧沧桑', '#64748B', p3, -0.1);
  },

  // 149. entrap: shiny golden bait coin luring a figure inside a propped purple cage that snaps shut
  'entrap'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 142, cy + 54); ctx.lineTo(cx + 142, cy + 54); ctx.stroke();
    // Shiny golden lure coin in trap zone
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 18, cy + 44, 9 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawSparkle(ctx, cx + 18, cy + 26, 8, '#f59e0b', t * 5);
    // Target figure walking in to grab bait
    const px = lerp(cx - 110, cx - 2, easeOut(seg(t, 0.16, 0.54)));
    drawPerson(ctx, px, cy + 20, 0.92 * p1, '#475569', { rightArm: 0.2, headFill: '#f3e8ff' });
    // Purple cage snapping cleanly down once figure enters
    const snap = easeBack(seg(t, 0.52, 0.72));
    const cageY = lerp(cy - 68, cy - 20, snap);
    ctx.save(); ctx.translate(cx + 6, cageY); ctx.rotate(lerp(-0.22, 0, snap));
    rrect(ctx, -46, 0, 92, 74, 8, 'rgba(147,51,234,0.14)', '#9333EA', 3);
    for (let i = -24; i <= 24; i += 24) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 74); ctx.stroke();
    }
    ctx.restore();
    drawStamp(ctx, cx + 88, cy - 48, '设局诱骗', '#9333EA', p3, -0.12);
  },

  // 150. temperate: semicircular dial with icy & fiery extremes while needle settles calmly in teal center
  'temperate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    const R = 76 * p1, baseY = cy + 38;
    // Semicircular gauge arcs: icy blue left, calm teal center, fiery red right
    ctx.lineWidth = 18; ctx.lineCap = 'butt';
    ctx.strokeStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(cx, baseY, R, Math.PI, Math.PI * 1.32); ctx.stroke();
    ctx.strokeStyle = '#0D9488'; ctx.beginPath(); ctx.arc(cx, baseY, R, Math.PI * 1.32, Math.PI * 1.68); ctx.stroke();
    ctx.strokeStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx, baseY, R, Math.PI * 1.68, Math.PI * 2); ctx.stroke();
    // Labels for extremes vs moderate center
    drawTag(ctx, cx - 108, cy + 28, '过冷', '#0284c7', '#fff', 11);
    drawTag(ctx, cx + 108, cy + 28, '过激', '#dc2626', '#fff', 11);
    // Damped needle swinging from extremes and settling smoothly at straight up (-PI/2)
    const swing = Math.sin(p2 * Math.PI * 3.5) * 1.15 * (1 - p2);
    const ang = -Math.PI / 2 + swing;
    ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, baseY); ctx.lineTo(cx + Math.cos(ang) * (R - 10), baseY + Math.sin(ang) * (R - 10)); ctx.stroke();
    ctx.fillStyle = '#0D9488'; ctx.beginPath(); ctx.arc(cx, baseY, 9, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.75) drawSparkle(ctx, cx, baseY - R - 14, 10 * seg(t, 0.75, 0.92), '#0D9488', 0);
    drawStamp(ctx, cx, cy - 64, '有度有节', '#0D9488', p3, -0.06);
  }
});

// --- Bespoke Scenes 151-200 ---
Object.assign(SCENES, {
  // 151. grudge: years pass while a dark ember of resentment smolders inside
  'grudge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 56); ctx.lineTo(cx + 155, cy + 56); ctx.stroke();
    // Person on right walks away peacefully
    drawPerson(ctx, lerp(cx + 20, cx + 125, p2), cy + 20, 0.95, '#64748b', { leftArm: 0.4, rightArm: -0.4 });
    // Person on left stays stewing with smoldering ember in chest
    const lx = cx - 78;
    drawPerson(ctx, lx, cy + 20, 1.05, '#1e293b', { headFill: '#fecaca', leftArm: -0.9, rightArm: 0.9 });
    const glowR = lerp(8, 28, p2) + Math.sin(t * 24) * 2.5 * p2;
    const g = ctx.createRadialGradient(lx, cy + 12, 2, lx, cy + 12, Math.max(1, glowR));
    g.addColorStop(0, 'rgba(220,38,38,0.92)'); g.addColorStop(0.6, 'rgba(234,88,12,0.45)'); g.addColorStop(1, 'rgba(220,38,38,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(lx, cy + 12, Math.max(1, glowR), 0, Math.PI * 2); ctx.fill();
    // Grumbling smoke puffs & flipping year badge
    for (let i = 0; i < 3; i++) {
      const sp = (t * 2 + i * 0.33) % 1;
      ctx.fillStyle = `rgba(127,29,29,${(1 - sp) * 0.45 * p2})`;
      ctx.beginPath(); ctx.arc(lx - 14 - sp * 18, cy - 34 - sp * 32, 4 + sp * 5, 0, Math.PI * 2); ctx.fill();
    }
    const yr = Math.round(lerp(2016, 2026, p2));
    rrect(ctx, cx - 28, cy - 82, 58, 30, 6, '#fff', '#dc2626', 2);
    ctx.fillStyle = '#991b1b'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(String(yr), cx + 1, cy - 62);
    drawTag(ctx, lx, cy - 68, '旧怨未消', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 68, cy - 42, '耿耿于怀', '#dc2626', p3, -0.14);
  },

  // 152. futile: pouring water into a leaky bucket that drains to zero
  'futile'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Tilting pitcher on upper left
    ctx.save(); ctx.translate(cx - 72, cy - 58); ctx.rotate(lerp(-0.1, 0.55, p1));
    rrect(ctx, -20, -14, 38, 28, 7, '#94a3b8', '#475569', 2);
    ctx.beginPath(); ctx.moveTo(18, -6); ctx.lineTo(28, -12); ctx.lineTo(18, 4); ctx.fillStyle = '#94a3b8'; ctx.fill();
    ctx.restore();
    // Pouring water stream
    if (p1 > 0.4) {
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 46, cy - 48); ctx.quadraticCurveTo(cx - 10, cy - 42, cx - 6, cy + 28); ctx.stroke();
    }
    // Leaky wooden bucket in center
    ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 38, cy - 18); ctx.lineTo(cx + 38, cy - 18);
    ctx.lineTo(cx + 28, cy + 36); ctx.lineTo(cx - 28, cy + 36); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Three holes & leaking streams out bottom
    [-16, 0, 16].forEach((ox, idx) => {
      ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(cx + ox, cy + 34, 3.5, 0, Math.PI * 2); ctx.fill();
      if (p2 > 0.05) {
        const dropY = cy + 36 + ((t * 90 + idx * 14) % 24);
        ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx + ox, cy + 36); ctx.lineTo(cx + ox, cy + 54); ctx.stroke();
        ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.arc(cx + ox, dropY, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    });
    // Spreading puddle below & empty level indicator
    ctx.fillStyle = 'rgba(56,189,248,0.45)';
    ctx.beginPath(); ctx.ellipse(cx, cy + 56, lerp(12, 82, p2), 7, 0, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx + 82, cy + 6, '水量: 0%', '#64748b', '#fff', 12);
    drawStamp(ctx, cx + 80, cy - 44, '徒劳无功', '#64748b', p3, -0.12);
  },

  // 153. revoke: megaphone shouts back an issued license and cancels it
  'revoke'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Megaphone on left (voke = shout)
    ctx.save(); ctx.translate(cx - 115, cy - 6);
    ctx.fillStyle = '#e11d48'; ctx.strokeStyle = '#881337'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-18, -6); ctx.lineTo(18, -22); ctx.lineTo(18, 22); ctx.lineTo(-18, 6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    rrect(ctx, -26, -7, 10, 14, 3, '#475569', '#1e293b', 1.5);
    ctx.restore();
    // Sound arcs shouting "re-voke"
    for (let i = 0; i < 3; i++) {
      const r = 24 + i * 16 + Math.sin(t * 16) * 3;
      ctx.strokeStyle = `rgba(225,29,72,${(1 - i * 0.25) * p2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx - 96, cy - 6, r, -0.5, 0.5); ctx.stroke();
    }
    // License card flies out in p1, then gets pulled back & crossed out in p2
    const cardX = p2 > 0 ? lerp(cx + 85, cx + 10, p2) : lerp(cx - 40, cx + 85, p1);
    rrect(ctx, cardX - 44, cy - 36, 88, 64, 8, '#fffbeb', '#b45309', 2);
    ctx.fillStyle = '#92400e'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('LICENSE', cardX, cy - 16);
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cardX + 22, cy + 10, 9, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.15) {
      drawArrow(ctx, cardX - 48, cy - 6, cx - 72, cy - 6, '#e11d48', 3, 9);
      drawCross(ctx, cardX, cy - 4, 24 * seg(p2, 0.35, 0.85), '#e11d48', 4.5);
    }
    drawTag(ctx, cx - 102, cy + 44, 're-回 + voke-喊', '#881337', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 54, '撤回作废', '#e11d48', p3, -0.15);
  },

  // 154. overwhelm: towering curling tsunami wave crashes over a tiny desk
  'overwhelm'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Small person at desk on right
    rrect(ctx, cx + 48, cy + 28, 66, 10, 3, '#92400e', '#78350f', 1.5);
    drawPerson(ctx, cx + 80, cy + 24, 0.85, '#1e293b', { leftArm: lerp(-0.4, -1.3, p2), rightArm: lerp(0.4, 1.3, p2) });
    // Giant curling tsunami wave surging from left to right
    const crestX = lerp(cx - 145, cx + 110, p2);
    const crestY = lerp(cy + 15, cy - 72, Math.sin(Math.min(1, p1 * 0.5 + p2 * 0.8) * Math.PI * 0.65));
    ctx.save();
    ctx.fillStyle = 'rgba(29,78,216,0.82)';
    ctx.beginPath();
    ctx.moveTo(cx - 160, cy + 62);
    ctx.lineTo(cx - 160, cy - 22 * p1);
    ctx.quadraticCurveTo(crestX - 45, crestY - 18, crestX, crestY);
    ctx.quadraticCurveTo(crestX + 34, crestY + 18, crestX - 4, crestY + 34);
    ctx.quadraticCurveTo(crestX + 24, cy + 48, cx + 155, cy + 62);
    ctx.closePath(); ctx.fill();
    // White foam curls at wave tip
    ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(crestX - 4, crestY + 12, 14, -1.2, 1.4); ctx.stroke();
    ctx.restore();
    // Rising water overlay in late p2
    ctx.fillStyle = `rgba(37,99,235,${0.32 * p2})`;
    ctx.fillRect(cx - 160, lerp(cy + 62, cy - 10, p2), 320, lerp(0, 72, p2));
    drawStamp(ctx, cx - 72, cy - 52, '势不可挡', '#1d4ed8', p3, -0.12);
  },

  // 155. supine: person lying flat face-up ignoring a ringing alarm clock
  'supine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Sofa / cot
    rrect(ctx, cx - 125, cy + 16, 175, 22, 8, '#cbd5e1', '#64748b', 2);
    rrect(ctx, cx - 120, cy + 38, 12, 18, 3, '#475569'); rrect(ctx, cx + 32, cy + 38, 12, 18, 3, '#475569');
    // Person rotating from sitting to completely flat supine on back
    const rot = lerp(-0.55, 0, p1);
    ctx.save(); ctx.translate(cx - 38, cy + 12); ctx.rotate(rot);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(54, 0); ctx.stroke(); // torso & legs flat
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(-56, -4, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#334155'; ctx.fillRect(-59, -9, 5, 2); // closed eye facing sky
    ctx.restore();
    // Floating Zzz
    for (let i = 0; i < 3; i++) {
      const zy = cy - 22 - ((t * 38 + i * 16) % 44);
      ctx.fillStyle = `rgba(100,116,139,${0.9 - i * 0.25})`; ctx.font = `700 ${12 + i * 2}px Inter, sans-serif`;
      ctx.fillText('z', cx - 94 + i * 12, zy);
    }
    // Ringing alarm clock on right being totally ignored
    const shake = Math.sin(t * 48) * 3.5 * p2;
    ctx.save(); ctx.translate(cx + 108 + shake, cy + 16);
    ctx.fillStyle = '#fef2f2'; ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -11); ctx.moveTo(0, 0); ctx.lineTo(9, 4); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx + 108, cy - 24, '紧急事务!', '#ef4444', '#fff', 11);
    drawStamp(ctx, cx + 15, cy - 52, '消极倦怠', '#64748b', p3, -0.12);
  },

  // 156. mire: wagon wheel sinks halfway into bubbling black-brown swamp mud
  'mire'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Wagon wheel rolling in then sinking into mud
    const wx = lerp(cx - 115, cx - 10, p1);
    const wy = lerp(cy - 6, cy + 20, p2);
    const spin = p1 * 3.2 + p2 * 0.35; // stalls in mud
    ctx.save(); ctx.translate(wx, wy); ctx.rotate(spin);
    ctx.strokeStyle = '#92400e'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 34, Math.sin(a) * 34); ctx.stroke();
    }
    ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Thick mud pit covering bottom half of wheel
    ctx.fillStyle = '#5c2d0c';
    ctx.beginPath(); ctx.ellipse(cx, cy + 44, 145, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.ellipse(cx - 10, cy + 36, 95, 13, 0, 0, Math.PI * 2); ctx.fill();
    // Popping mud bubbles
    [-55, 25, 72].forEach((ox, i) => {
      const br = 3 + ((t * 14 + i * 3) % 6);
      ctx.strokeStyle = '#a16207'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx + ox, cy + 36, br, 0, Math.PI * 2); ctx.stroke();
    });
    drawArrow(ctx, wx + 44, wy - 8, wx + 82, wy - 8, '#b45309', 2.5, 8);
    drawCross(ctx, wx + 66, wy - 8, 9 * p2, '#dc2626', 3);
    drawStamp(ctx, cx + 68, cy - 48, '泥足深陷', '#78350f', p3, -0.14);
  },

  // 157. unlettered: brick wall separates person from glowing book & letters turn to '?'
  'unlettered'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Person on left looking puzzled
    drawPerson(ctx, cx - 95, cy + 20, 1.0, '#334155', { leftArm: -0.3, rightArm: 0.2 });
    // Open book on right with letters A B C
    rrect(ctx, cx + 44, cy + 4, 44, 34, 4, '#fff', '#475569', 2);
    rrect(ctx, cx + 88, cy + 4, 44, 34, 4, '#f8fafc', '#475569', 2);
    ['A', 'B', 'C'].forEach((ch, i) => {
      const fx = cx + 62 + i * 26;
      const fy = cy - 16 - Math.sin(t * 6 + i) * 5;
      ctx.fillStyle = '#0284c7'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(ch, fx, fy);
    });
    // Brick barrier rising in middle
    const wallH = lerp(6, 94, p2);
    rrect(ctx, cx - 14, cy + 52 - wallH, 28, wallH, 4, '#64748b', '#334155', 2);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.5;
    for (let y = cy + 44; y > cy + 54 - wallH; y -= 16) {
      ctx.beginPath(); ctx.moveTo(cx - 14, y); ctx.lineTo(cx + 14, y); ctx.stroke();
    }
    // Scrambled '?' marks over left person
    if (p2 > 0.3) {
      ctx.fillStyle = '#475569'; ctx.font = '800 18px Inter, sans-serif';
      ['?', '?', '?'].forEach((q, i) => ctx.fillText(q, cx - 120 + i * 24, cy - 38 - (i % 2) * 10));
    }
    drawStamp(ctx, cx + 10, cy - 58, '未受教化', '#475569', p3, -0.12);
  },

  // 158. blemish: magnifying glass reveals a dark spot on a pristine white porcelain vase
  'blemish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Porcelain vase silhouette
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy - 58); ctx.lineTo(cx + 22, cy - 58);
    ctx.bezierCurveTo(cx + 16, cy - 34, cx + 48, cy - 12, cx + 40, cy + 32);
    ctx.lineTo(cx + 26, cy + 54); ctx.lineTo(cx - 26, cy + 54); ctx.lineTo(cx - 40, cy + 32);
    ctx.bezierCurveTo(cx - 48, cy - 12, cx - 16, cy - 34, cx - 22, cy - 58);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glossy white shine on left
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 24, cy - 8); ctx.quadraticCurveTo(cx - 30, cy + 12, cx - 22, cy + 30); ctx.stroke();
    // Tiny dark blemish spot on right belly of vase
    const spotR = lerp(2.5, 9.5, p2);
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.arc(cx + 14, cy + 6, spotR, 0, Math.PI * 2); ctx.fill();
    // Magnifying glass gliding onto the blemish
    const mx = lerp(cx + 95, cx + 16, p2), my = lerp(cy - 35, cy + 6, p2);
    ctx.save(); ctx.translate(mx, my);
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(19, 19); ctx.lineTo(38, 38); ctx.stroke();
    ctx.fillStyle = 'rgba(254,243,199,0.35)'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 92, cy - 18, '光洁瓷面', '#64748b', '#fff', 11);
    drawStamp(ctx, cx + 82, cy - 52, '白璧微瑕', '#b45309', p3, -0.14);
  },

  // 159. curmudgeon: grumpy elder under personal thundercloud despite bright sunshine
  'curmudgeon'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Bright cheerful sun in upper right corner
    ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx + 115, cy - 58, 18, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + t * 1.5;
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + 115 + Math.cos(a) * 23, cy - 58 + Math.sin(a) * 23);
      ctx.lineTo(cx + 115 + Math.cos(a) * 30, cy - 58 + Math.sin(a) * 30); ctx.stroke();
    }
    // Grumpy elder on left with walking cane
    const gx = cx - 42 + Math.sin(t * 28) * 1.5 * p2;
    drawPerson(ctx, gx, cy + 20, 1.05, '#7f1d1d', { headFill: '#fca5a5', leftArm: -0.2, rightArm: 0.7 });
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(gx + 22, cy + 16); ctx.lineTo(gx + 22, cy + 56); ctx.stroke();
    // Personal dark thundercloud hovering right over his head
    ctx.fillStyle = '#475569';
    [[-22, -52, 16], [0, -60, 20], [22, -52, 15]].forEach(([ox, oy, r]) => {
      ctx.beginPath(); ctx.arc(gx + ox, cy + oy, r * p1, 0, Math.PI * 2); ctx.fill();
    });
    // Miniature lightning bolt & grumble speech bubble
    if (p2 > 0.2) {
      ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(gx, cy - 42); ctx.lineTo(gx - 6, cy - 30); ctx.lineTo(gx + 3, cy - 28); ctx.lineTo(gx - 3, cy - 18); ctx.stroke();
      drawTag(ctx, gx + 76, cy - 18, '#!@ 唠叨抱怨!', '#991b1b', '#fff', 12);
    }
    drawStamp(ctx, cx + 76, cy + 32, '暴躁怨夫', '#991b1b', p3, -0.14);
  },

  // 160. muddy: mud clumps drop into clear beaker of water and obscure the idea inside
  'muddy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Clear idea lightbulb behind/inside beaker
    drawLightbulb(ctx, cx, cy + 16, 0.85, 1 - p2 * 0.85);
    // Glass beaker liquid turning from clear sky-blue to murky brown
    const rC = Math.round(lerp(56, 120, p2)), gC = Math.round(lerp(189, 72, p2)), bC = Math.round(lerp(248, 28, p2));
    const alpha = lerp(0.32, 0.88, p2);
    rrect(ctx, cx - 56, cy - 14, 112, 68, 8, `rgba(${rC},${gC},${bC},${alpha})`);
    // Falling mud clumps in p1-p2
    if (p2 < 0.7) {
      [-18, 4, 22].forEach((ox, i) => {
        const my = lerp(cy - 78, cy + 10, clamp01(p1 * 0.6 + p2 * 1.1 - i * 0.12));
        ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.arc(cx + ox, my, 6.5, 0, Math.PI * 2); ctx.fill();
      });
    }
    // Swirling silt particles
    for (let i = 0; i < 10; i++) {
      const a = t * 5 + i * 0.65;
      const sx = cx + Math.cos(a) * (14 + (i % 3) * 14);
      const sy = cy + 20 + Math.sin(a * 1.3) * 18;
      ctx.fillStyle = `rgba(92,45,12,${0.7 * p2})`;
      ctx.beginPath(); ctx.arc(sx, sy, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    // Beaker rim & outline
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 60, cy - 36); ctx.lineTo(cx - 56, cy + 54);
    ctx.lineTo(cx + 56, cy + 54); ctx.lineTo(cx + 60, cy - 36); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 48, '清水→泥水', '#78350f', '#fff', 11);
    drawStamp(ctx, cx + 82, cy - 46, '浑浊不清', '#78350f', p3, -0.13);
  },

  // 161. marsh: low-lying wetland with water pools, swaying cattail reeds, and mist
  'marsh'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Layered wetland water pools
    ctx.fillStyle = '#0d9488'; ctx.beginPath(); ctx.ellipse(cx, cy + 40, 148 * p1, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#047857'; ctx.beginPath(); ctx.ellipse(cx - 45, cy + 36, 52, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#059669'; ctx.beginPath(); ctx.ellipse(cx + 58, cy + 44, 48, 9, 0, 0, Math.PI * 2); ctx.fill();
    // Swaying cattail reeds
    const sway = Math.sin(t * 7) * 9;
    [-105, -72, -32, 42, 86, 112].forEach((ox, i) => {
      const hReed = (52 + (i % 3) * 16) * p1;
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + ox, cy + 40);
      ctx.quadraticCurveTo(cx + ox + sway * 0.5, cy + 40 - hReed * 0.5, cx + ox + sway, cy + 40 - hReed); ctx.stroke();
      if (i % 2 === 0 && p1 > 0.5) {
        ctx.strokeStyle = '#78350f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx + ox + sway * 0.85, cy + 40 - hReed + 14);
        ctx.lineTo(cx + ox + sway * 0.95, cy + 40 - hReed + 2); ctx.stroke();
      }
    });
    // Drifting mist ribbon & water ripples
    ctx.strokeStyle = `rgba(255,255,255,${0.65 * p2})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 90 + p2 * 40, cy - 8); ctx.quadraticCurveTo(cx - 20 + p2 * 40, cy - 18, cx + 60 + p2 * 40, cy - 6); ctx.stroke();
    drawStamp(ctx, cx, cy - 54, '湿地沼泽', '#047857', p3, -0.10);
  },

  // 162. translucent: sunbeam passes through frosted pane and diffuses softly
  'translucent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Incoming sharp golden beam from upper left
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 140, cy - 48); ctx.lineTo(lerp(cx - 140, cx - 10, p1), lerp(cy - 48, cy - 4, p1)); ctx.stroke();
    // Diffused soft light cone emerging on right side of pane
    if (p2 > 0.05) {
      const g = ctx.createLinearGradient(cx + 8, cy, cx + 145, cy + 28);
      g.addColorStop(0, `rgba(56,189,248,${0.65 * p2})`); g.addColorStop(1, 'rgba(250,204,21,0.05)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(cx + 8, cy - 22); ctx.lineTo(cx + 145, cy - 42);
      ctx.lineTo(cx + 145, cy + 56); ctx.lineTo(cx + 8, cy + 16); ctx.closePath(); ctx.fill();
      drawSparkle(ctx, cx + 96, cy + 8, 13 * p2, '#0ea5e9', t * 3);
    }
    // Tilted frosted glass pane in center
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.16);
    rrect(ctx, -14, -56, 28, 112, 8, 'rgba(224,242,254,0.75)', '#0284c7', 2.5);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-4, -40); ctx.lineTo(-4, 36); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 94, cy + 36, 'trans穿过 + luc光', '#0284c7', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 52, '透光澄澈', '#0ea5e9', p3, -0.12);
  },

  // 163. jog: rhythmic runner nudges a sleeping memory gear into spinning & lighting up
  'jog'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Jogging figure bobbing along left path
    const rx = lerp(cx - 135, cx - 42, p1);
    const bob = Math.abs(Math.sin(t * 22)) * 8;
    const swing = Math.sin(t * 22) * 0.7;
    drawPerson(ctx, rx, cy + 22 - bob, 0.95, '#16a34a', { leftArm: swing, rightArm: -swing });
    ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 56); ctx.lineTo(cx - 18, cy + 56); ctx.stroke();
    // Gentle nudge arrow hitting sleeping memory gear
    if (p1 > 0.7) drawArrow(ctx, cx - 18, cy + 4, lerp(cx - 18, cx + 22, p2), cy + 4, '#16a34a', 3, 9);
    // Memory gear & lightbulb on right waking up
    const gearRot = p2 * 3.8;
    drawGear(ctx, cx + 62, cy + 16, 28, 8, gearRot, p2 > 0.25 ? '#86efac' : '#cbd5e1', '#15803d');
    drawLightbulb(ctx, cx + 62, cy - 42, 0.9, p2);
    drawTag(ctx, cx - 88, cy - 48, '慢跑 / 轻推', '#15803d', '#fff', 11);
    drawStamp(ctx, cx + 78, cy + 48, '轻推唤起', '#16a34a', p3, -0.10);
  },

  // 164. restless: figure paces rapidly back and forth past an empty chair with jitter wave
  'restless'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Empty chair in center
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 16, cy - 8); ctx.lineTo(cx - 16, cy + 46);
    ctx.moveTo(cx - 16, cy + 20); ctx.lineTo(cx + 16, cy + 20); ctx.lineTo(cx + 16, cy + 46); ctx.stroke();
    // Pacing person oscillating rapidly left and right with motion ghosts
    const px = cx + Math.sin(t * 18) * 95 * (0.3 + 0.7 * p2);
    ctx.globalAlpha = 0.22;
    drawPerson(ctx, cx + Math.sin(t * 18 - 0.5) * 95 * (0.3 + 0.7 * p2), cy + 14, 0.95, '#ea580c');
    ctx.globalAlpha = 1;
    drawPerson(ctx, px, cy + 14, 0.95, '#ea580c', { leftArm: Math.cos(t * 18) * 0.7, rightArm: -Math.cos(t * 18) * 0.7 });
    // Spiky jitter waveform along bottom
    ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = -140; x <= 140; x += 10) {
      const y = cy + 56 + Math.sin(x * 0.35 + t * 30) * 6 * (0.3 + 0.7 * p2);
      if (x === -140) ctx.moveTo(cx + x, y); else ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 88, cy - 56, '坐立不安', '#ea580c', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 52, '躁动难安', '#ea580c', p3, -0.14);
  },

  // 165. serendipity: straying off a path chasing a butterfly reveals a glowing treasure chest
  'serendipity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Straight planned dashed path vs curved accidental detour
    ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 44); ctx.lineTo(cx + 120, cy + 44); ctx.stroke();
    ctx.strokeStyle = '#8b5cf6'; ctx.beginPath();
    ctx.moveTo(cx - 140, cy + 44); ctx.quadraticCurveTo(cx - 20, cy - 28, cx + 62, cy + 6); ctx.stroke();
    ctx.restore();
    // Traveler following accidental curve
    const u = clamp01(p1 * 0.35 + p2 * 0.65);
    const tx = (1 - u) * (1 - u) * (cx - 140) + 2 * (1 - u) * u * (cx - 20) + u * u * (cx + 32);
    const ty = (1 - u) * (1 - u) * (cy + 44) + 2 * (1 - u) * u * (cy - 28) + u * u * (cy + 14);
    drawPerson(ctx, tx, ty, 0.8, '#4c1d95');
    // Treasure chest popping open with sparkles on right
    rrect(ctx, cx + 62, cy - 2, 50, 32, 5, '#d97706', '#78350f', 2);
    ctx.save(); ctx.translate(cx + 62, cy - 2); ctx.rotate(-0.65 * p2);
    rrect(ctx, 0, -14, 50, 14, 5, '#f59e0b', '#78350f', 2); ctx.restore();
    if (p2 > 0.35) {
      drawSparkle(ctx, cx + 87, cy - 24, 14 * p2, '#fbbf24', t * 4);
      drawSparkle(ctx, cx + 114, cy - 12, 9 * p2, '#a855f7', -t * 3);
      drawSparkle(ctx, cx + 62, cy - 20, 8 * p2, '#38bdf8', t * 5);
    }
    drawStamp(ctx, cx - 55, cy - 52, '意外之喜', '#8b5cf6', p3, -0.12);
  },

  // 166. striate: glacier ice chisel carves parallel grooves across a smooth rock slab
  'striate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Smooth rock slab
    rrect(ctx, cx - 135, cy - 16, 270, 68, 10, '#e2e8f0', '#64748b', 2.5);
    // Parallel striated grooves carved left-to-right
    const cutX = lerp(cx - 122, cx + 122, p2);
    [-4, 10, 24, 38].forEach((oy) => {
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 122, cy + oy); ctx.lineTo(cutX, cy + oy); ctx.stroke();
    });
    // Moving glacier block / comb chisel on top
    ctx.save(); ctx.translate(cutX, cy - 32);
    ctx.fillStyle = 'rgba(186,230,253,0.9)'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-22, -26); ctx.lineTo(20, -26); ctx.lineTo(14, 20); ctx.lineTo(-16, 20); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    // Flying frost chips while carving
    if (p2 > 0.05 && p2 < 0.95) {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(cutX + 10 + i * 7, cy - 6 - ((t * 40 + i * 9) % 18), 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawStamp(ctx, cx - 64, cy - 58, '刻画条纹', '#0284c7', p3, -0.12);
  },

  // 167. relish: steaming golden tart with aroma ribbons & blooming delight rings
  'relish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Plate & golden pie slice
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(cx - 32, cy + 36, 62, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 66, cy + 34); ctx.lineTo(cx - 2, cy + 34); ctx.lineTo(cx - 22, cy - 2); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Rising aroma ribbons
    for (let i = 0; i < 3; i++) {
      const ax = cx - 48 + i * 16;
      ctx.strokeStyle = `rgba(217,119,6,${0.65 * p1})`; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(ax, cy - 6);
      ctx.quadraticCurveTo(ax + Math.sin(t * 10 + i) * 8, cy - 26, ax, cy - 44); ctx.stroke();
    }
    // Delighted person savoring with blooming amber rings
    drawPerson(ctx, cx + 74, cy + 16, 1.0, '#92400e', { headFill: '#fde68a', leftArm: -0.9, rightArm: 0.9 });
    if (p2 > 0.15) {
      ctx.strokeStyle = `rgba(245,158,11,${0.55 * (1 - p2 * 0.3)})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx + 74, cy - 18, lerp(16, 42, p2), 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, cx + 38, cy - 38, 10 * p2, '#f59e0b', t * 3);
      drawSparkle(ctx, cx + 110, cy - 34, 10 * p2, '#ea580c', -t * 3);
    }
    drawStamp(ctx, cx - 52, cy - 52, '津津乐道', '#d97706', p3, -0.12);
  },

  // 168. check: charging red arrow abruptly halted by a slammed-down barrier wall
  'check'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Checkered floor strip (chess reference)
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#e2e8f0' : '#94a3b8';
      ctx.fillRect(cx - 140 + i * 35, cy + 44, 35, 12);
    }
    // Charging red arrow rushing from left toward center
    const tipX = p2 < 0.35 ? lerp(cx - 145, cx - 10, clamp01(p1 * 0.7 + p2 * 1.1)) : cx - 10 - Math.sin((p2 - 0.35) * 14) * 5 * (1 - p2);
    drawArrow(ctx, cx - 150, cy + 6, tipX, cy + 6, '#dc2626', 6, 15);
    // Heavy steel barrier slamming down abruptly
    const wallY = lerp(cy - 105, cy - 42, easeBack(seg(t, 0.28, 0.50)));
    rrect(ctx, cx - 4, wallY, 24, 86, 5, '#1e293b', '#dc2626', 2.5);
    // Impact shockwave ring on collision
    const hit = seg(t, 0.45, 0.72);
    if (hit > 0 && hit < 1) {
      ctx.strokeStyle = `rgba(220,38,38,${1 - hit})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - 4, cy + 6, 10 + hit * 34, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx + 82, cy + 6, '骤然逼停!', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 76, cy - 50, '立墙遏制', '#dc2626', p3, -0.14);
  },

  // 169. excavate: shovel scoops earth out of layered soil revealing a buried amphora
  'excavate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Layered soil ground
    rrect(ctx, cx - 150, cy + 4, 300, 56, 6, '#a16207', '#78350f', 2);
    // Dug-out cavity growing deeper
    const pitD = lerp(6, 46, p2);
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath(); ctx.moveTo(cx - 68, cy + 3); ctx.lineTo(cx + 22, cy + 3);
    ctx.lineTo(cx + 8, cy + 4 + pitD); ctx.lineTo(cx - 52, cy + 4 + pitD); ctx.closePath(); ctx.fill();
    // Buried ancient vase revealed inside pit
    if (p2 > 0.35) {
      ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx - 22, cy + 34, 13, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      rrect(ctx, cx - 28, cy + 15, 12, 8, 2, '#d97706', '#78350f', 1.5);
    }
    // Growing dirt mound piled on the right
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.moveTo(cx + 42, cy + 4);
    ctx.quadraticCurveTo(cx + 90, cy + 4 - lerp(4, 42, p2), cx + 138, cy + 4); ctx.closePath(); ctx.fill();
    // Swinging shovel arm scooping soil out
    const armAng = lerp(-0.5, 0.75, Math.sin(p2 * Math.PI));
    ctx.save(); ctx.translate(cx + 28, cy - 48); ctx.rotate(armAng);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-42, 46); ctx.stroke();
    rrect(ctx, -56, 40, 20, 14, 4, '#64748b', '#1e293b', 2);
    ctx.restore();
    drawStamp(ctx, cx - 78, cy - 52, '掘土成洞', '#b45309', p3, -0.12);
  },

  // 170. brassy: oversized gleaming brass trumpet blasts loud gold waves & flashy stars
  'brassy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Oversized brass trumpet on left
    const vib = Math.sin(t * 40) * 2 * p2;
    ctx.save(); ctx.translate(cx - 92, cy + vib);
    ctx.fillStyle = '#eab308'; ctx.strokeStyle = '#854d0e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-48, -6); ctx.lineTo(12, -8); ctx.lineTo(42, -32);
    ctx.lineTo(42, 32); ctx.lineTo(12, 8); ctx.lineTo(-48, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Loud jagged gold sound waves & flashy stars blasting right
    for (let i = 0; i < 3; i++) {
      const r = 24 + i * 24 + (t * 45) % 24;
      ctx.strokeStyle = `rgba(202,138,4,${(1 - i * 0.25) * p2})`; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(cx - 46, cy, r, -0.6, 0.6); ctx.stroke();
    }
    if (p2 > 0.2) {
      drawSparkle(ctx, cx + 18, cy - 32, 11 * p2, '#facc15', t * 5);
      drawSparkle(ctx, cx + 44, cy + 28, 9 * p2, '#f59e0b', -t * 4);
    }
    // Bystander on right covering ears
    drawPerson(ctx, cx + 106, cy + 20, 0.95, '#475569', { leftArm: -1.2, rightArm: 1.2 });
    drawTag(ctx, cx - 76, cy + 48, '厚颜刺耳', '#ca8a04', '#fff', 11);
    drawStamp(ctx, cx + 68, cy - 52, '厚颜招摇', '#ca8a04', p3, -0.14);
  },

  // 171. connive: guard winks/closes eye to let rule-breaker slip past while winking covertly
  'connive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Large stylized guard eye in upper center squeezing shut (nive = close eye)
    ctx.save(); ctx.translate(cx - 46, cy - 26);
    const openH = lerp(18, 2, p2);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#4338ca'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(0, -openH, 34, 0);
    ctx.quadraticCurveTo(0, openH, -34, 0); ctx.fill(); ctx.stroke();
    if (openH > 5) {
      ctx.fillStyle = '#312e81'; ctx.beginPath(); ctx.arc(0, 0, Math.min(9, openH * 0.6), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // Sneaking figure slipping past with illicit bag on right
    const sx = lerp(cx + 12, cx + 112, p2);
    drawPerson(ctx, sx, cy + 20, 0.9, '#312e81', { leftArm: 0.4, rightArm: -0.3 });
    rrect(ctx, sx + 14, cy + 12, 20, 22, 6, '#f59e0b', '#92400e', 2);
    // Covert dashed wink/handshake line linking them
    ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#6366f1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 18); ctx.quadraticCurveTo(cx + 38, cy - 28, sx - 8, cy - 8); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 64, cy + 36, '闭眼假装不见', '#4338ca', '#fff', 11);
    drawStamp(ctx, cx + 62, cy - 54, '纵容共谋', '#4338ca', p3, -0.14);
  },

  // 172. inundate: multi-layered flood waves surge over valley rooftops
  'inundate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Three little valley houses
    [-78, 0, 78].forEach((ox) => {
      rrect(ctx, cx + ox - 20, cy + 12, 40, 38, 2, '#f8fafc', '#64748b', 2);
      ctx.fillStyle = '#dc2626';
      ctx.beginPath(); ctx.moveTo(cx + ox - 26, cy + 12); ctx.lineTo(cx + ox, cy - 12); ctx.lineTo(cx + ox + 26, cy + 12); ctx.closePath(); ctx.fill();
    });
    // Rising surging sine-wave floodwater covering the houses
    const waterY = lerp(cy + 56, cy - 10, p2);
    for (let layer = 0; layer < 2; layer++) {
      ctx.fillStyle = layer === 0 ? 'rgba(37,99,235,0.55)' : 'rgba(29,78,216,0.75)';
      ctx.beginPath(); ctx.moveTo(cx - 158, cy + 60);
      for (let x = -158; x <= 158; x += 12) {
        const wy = waterY + layer * 8 + Math.sin(x * 0.06 + t * 10 + layer * 2) * 7;
        ctx.lineTo(cx + x, wy);
      }
      ctx.lineTo(cx + 158, cy + 60); ctx.closePath(); ctx.fill();
    }
    drawTag(ctx, cx - 88, cy - 54, 'in涌入 + und波浪', '#1d4ed8', '#fff', 11);
    drawStamp(ctx, cx + 74, cy - 50, '如潮淹没', '#2563eb', p3, -0.12);
  },

  // 173. detour: roadblock forces a moving car onto an arched bypass loop
  'detour'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Main straight road
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 32); ctx.lineTo(cx + 150, cy + 32); ctx.stroke();
    // Orange roadblock barrier in center
    rrect(ctx, cx - 18, cy + 12, 36, 26, 4, '#f97316', '#9a3412', 2);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 10, cy + 16); ctx.lineTo(cx - 10, cy + 34); ctx.moveTo(cx + 10, cy + 16); ctx.lineTo(cx + 10, cy + 34); ctx.stroke();
    // Arched amber detour bypass curve
    ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 95, cy + 32); ctx.quadraticCurveTo(cx, cy - 68, cx + 95, cy + 32); ctx.stroke();
    ctx.restore();
    // Little moving car dot traveling along the detour arc
    const u = clamp01(p1 * 0.2 + p2 * 0.8);
    const carX = (1 - u) * (1 - u) * (cx - 95) + 2 * (1 - u) * u * cx + u * u * (cx + 95);
    const carY = (1 - u) * (1 - u) * (cy + 32) + 2 * (1 - u) * u * (cy - 68) + u * u * (cy + 32);
    rrect(ctx, carX - 12, carY - 8, 24, 14, 5, '#2563eb', '#1e3a8a', 2);
    drawTag(ctx, cx, cy - 52, 'DETOUR 绕行', '#d97706', '#fff', 11);
    drawStamp(ctx, cx + 78, cy - 48, '绕道偏离', '#d97706', p3, -0.13);
  },

  // 174. gust: sudden fierce wind-streaks blast leaves & flip an umbrella inside out
  'gust'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Sweeping wind streaks blasting from left
    [-36, -6, 24].forEach((oy, i) => {
      const wx = lerp(cx - 160, cx + 40, clamp01(p2 * 1.2 - i * 0.1));
      ctx.strokeStyle = `rgba(2,132,199,${0.8 * p2})`; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(wx - 70, cy + oy); ctx.quadraticCurveTo(wx - 20, cy + oy - 12, wx + 25, cy + oy); ctx.stroke();
    });
    // Umbrella flipping inside-out under sudden gust
    ctx.save(); ctx.translate(cx + 42, cy + 8); ctx.rotate(lerp(0, 0.38, p2));
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 42); ctx.stroke();
    ctx.strokeStyle = '#0284c7'; ctx.fillStyle = '#38bdf8'; ctx.lineWidth = 2.5;
    const bend = lerp(-26, 22, p2);
    ctx.beginPath(); ctx.moveTo(-36, 4); ctx.quadraticCurveTo(0, bend, 36, 4); ctx.stroke();
    ctx.restore();
    // Swirling blown leaves
    for (let i = 0; i < 5; i++) {
      const lx = lerp(cx - 110, cx + 135, clamp01(p2 * 1.15 - i * 0.08));
      const ly = cy - 28 + i * 16 + Math.sin(t * 14 + i) * 10;
      ctx.fillStyle = i % 2 === 0 ? '#f59e0b' : '#ea580c';
      ctx.beginPath(); ctx.ellipse(lx, ly, 7, 3.5, t * 8 + i, 0, Math.PI * 2); ctx.fill();
    }
    drawStamp(ctx, cx - 64, cy - 52, '情绪骤发', '#0284c7', p3, -0.14);
  },

  // 175. residual: flask pours out its main stream, leaving a stubborn glowing residue at bottom
  'residual'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glass beaker in center draining out via side spout
    const level = lerp(64, 12, p2); // never hits 0 — residual remains!
    rrect(ctx, cx - 44, cy + 48 - level, 88, level, 4, p2 > 0.5 ? '#64748b' : '#94a3b8');
    // Stubborn bottom residue ring highlighted in amber-slate
    rrect(ctx, cx - 44, cy + 36, 88, 12, 4, '#475569');
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 46, cy - 36); ctx.lineTo(cx - 46, cy + 48);
    ctx.lineTo(cx + 46, cy + 48); ctx.lineTo(cx + 46, cy - 36); ctx.stroke();
    // Main departing arrow flowing away to right
    if (p2 > 0.1 && p2 < 0.9) {
      drawArrow(ctx, cx + 52, cy + 4, cx + 128, cy + 4, '#94a3b8', 3.5, 10);
    }
    // Magnified pointer to remaining residue
    if (p2 > 0.55) {
      drawArrow(ctx, cx - 108, cy + 42, cx - 54, cy + 42, '#0f172a', 2.5, 8);
      drawTag(ctx, cx - 108, cy + 20, '残存余量', '#475569', '#fff', 11);
    }
    drawStamp(ctx, cx + 72, cy - 48, '余韵残存', '#64748b', p3, -0.12);
  },

  // 176. contrite: pestle grinds pride inside mortar into soft indigo tears while figure bows
  'contrite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Stone mortar on left (con + trit = completely crushed/ground)
    ctx.fillStyle = '#e0e7ff'; ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 56, cy + 12, 34, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Pestle pressing down & grinding
    const pressY = lerp(-24, 4, Math.sin(p2 * Math.PI));
    ctx.save(); ctx.translate(cx - 56, cy + pressY); ctx.rotate(0.28);
    rrect(ctx, -6, -34, 12, 42, 6, '#6366f1', '#312e81', 2); ctx.restore();
    // Cracked heart inside mortar dissolving into indigo teardrops
    ctx.fillStyle = '#4f46e5';
    for (let i = 0; i < 4; i++) {
      const dy = cy + 20 + ((t * 45 + i * 10) % 28) * p2;
      ctx.beginPath(); ctx.arc(cx - 68 + i * 8, dy, 3 * p2, 0, Math.PI * 2); ctx.fill();
    }
    // Remorseful figure bowing head deeply on right
    ctx.save(); ctx.translate(cx + 58, cy + 20);
    drawPerson(ctx, 0, 0, 1.0, '#312e81', { headFill: '#c7d2fe', leftArm: 0.7, rightArm: -0.7 });
    ctx.restore();
    drawTag(ctx, cx - 56, cy - 52, 'con完全 + trit碾碎', '#4f46e5', '#fff', 11);
    drawStamp(ctx, cx + 68, cy - 48, '深切痛悔', '#4f46e5', p3, -0.13);
  },

  // 177. toy: casual yo-yo string bounces a serious glowing contract/heart like a plaything
  'toy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Casual hand / finger loop at top
    rrect(ctx, cx - 22, cy - 72, 44, 16, 8, '#fde68a', '#b45309', 2);
    // Bouncing yo-yo string
    const dropY = cy - 46 + (0.5 - 0.5 * Math.cos(t * 16)) * 78 * (0.25 + 0.75 * p2);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 56); ctx.lineTo(cx, dropY); ctx.stroke();
    // Serious contract/heart treated as a spinning yo-yo toy
    ctx.save(); ctx.translate(cx, dropY); ctx.rotate(t * 12 * p2);
    ctx.fillStyle = '#fbcfe8'; ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#be185d'; ctx.font = '800 11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('正事', 0, 4);
    ctx.restore();
    drawTag(ctx, cx - 96, cy + 16, '当玩具随意拨弄', '#db2777', '#fff', 11);
    drawStamp(ctx, cx + 78, cy - 44, '草率摆弄', '#ec4899', p3, -0.14);
  },

  // 178. inalienable: emerald rights shield welded to chest resists a pulling claw
  'inalienable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Person on left holding unmovable emerald RIGHTS shield
    drawPerson(ctx, cx - 76, cy + 20, 1.0, '#065f46');
    ctx.fillStyle = '#10b981'; ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 32, cy - 22); ctx.lineTo(cx + 8, cy - 22);
    ctx.lineTo(cx + 8, cy + 12); ctx.lineTo(cx - 12, cy + 32); ctx.lineTo(cx - 32, cy + 12); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Welded chain links connecting person to shield
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 64, cy + 4); ctx.lineTo(cx - 32, cy + 4); ctx.stroke();
    // Pulling claw from right strains to yank it, then snaps back empty
    const pull = Math.sin(p2 * Math.PI);
    const clawX = lerp(cx + 128, cx + 14, pull);
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 152, cy + 4); ctx.lineTo(clawX, cy + 4);
    ctx.moveTo(clawX + 10, cy - 12); ctx.lineTo(clawX, cy + 4); ctx.lineTo(clawX + 10, cy + 20); ctx.stroke();
    if (p2 > 0.65) drawCross(ctx, cx + 62, cy + 4, 14, '#dc2626', 3.5);
    drawTag(ctx, cx - 12, cy + 48, '天赋权利', '#059669', '#fff', 11);
    drawStamp(ctx, cx + 66, cy - 50, '不可剥夺', '#059669', p3, -0.12);
  },

  // 179. revere: radiant temple bathed in golden-violet shafts while figures bow deeply
  'revere'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Radiant light shafts descending from top
    const g = ctx.createRadialGradient(cx, cy - 68, 6, cx, cy - 10, 120);
    g.addColorStop(0, `rgba(167,139,250,${0.55 * p2})`); g.addColorStop(1, 'rgba(167,139,250,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - 35, cy - 82); ctx.lineTo(cx + 35, cy - 82);
    ctx.lineTo(cx + 110, cy + 56); ctx.lineTo(cx - 110, cy + 56); ctx.closePath(); ctx.fill();
    // Classical shrine pediment & columns
    ctx.fillStyle = '#ede9fe'; ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 48, cy - 28); ctx.lineTo(cx, cy - 62); ctx.lineTo(cx + 48, cy - 28); ctx.closePath();
    ctx.fill(); ctx.stroke();
    [-32, 0, 32].forEach(ox => rrect(ctx, cx + ox - 5, cy - 28, 10, 44, 2, '#ddd6fe', '#7c3aed', 1.8));
    rrect(ctx, cx - 54, cy + 16, 108, 10, 3, '#c4b5fd', '#6d28d9', 2);
    // Two figures bowing on left and right
    drawPerson(ctx, cx - 96, cy + 28, 0.85, '#4c1d95', { rightArm: -0.6 });
    drawPerson(ctx, cx + 96, cy + 28, 0.85, '#4c1d95', { leftArm: 0.6 });
    drawSparkle(ctx, cx, cy - 72, 11 * p2, '#f59e0b', t * 3);
    drawStamp(ctx, cx + 74, cy - 48, '敬畏尊崇', '#7c3aed', p3, -0.12);
  },

  // 180. husky: jagged rough soundwave (raspy voice) paired with a broad muscular frame
  'husky'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left: rough jagged sawtooth sound wave (sandpaper voice)
    rrect(ctx, cx - 148, cy - 28, 134, 56, 8, '#fef3c7', '#92400e', 2);
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 22; i++) {
      const x = cx - 138 + i * 5.2;
      const y = cy + (i % 2 === 0 ? -14 : 14) * (0.4 + 0.6 * Math.sin(t * 18 + i)) * p1;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 82, cy + 44, '沙哑粗糙嗓音', '#92400e', '#fff', 11);
    // Right: broad-shouldered muscular silhouette flexing
    const sx = cx + 68, s = lerp(0.85, 1.25, p2);
    ctx.save(); ctx.translate(sx, cy + 6); ctx.scale(s, s);
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, -32, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#92400e';
    ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(24, -18); ctx.lineTo(14, 18); ctx.lineTo(-14, 18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, -14); ctx.lineTo(-34, -4); ctx.lineTo(-28, -22);
    ctx.moveTo(22, -14); ctx.lineTo(34, -4); ctx.lineTo(28, -22); ctx.stroke();
    ctx.restore();
    drawStamp(ctx, cx + 68, cy - 54, '低沉威猛', '#92400e', p3, -0.12);
  },

  // 181. epithet: descriptive purple ribbon label swoops down and pins onto a portrait
  'epithet'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Portrait plaque in center
    rrect(ctx, cx - 64, cy - 36, 128, 86, 10, '#f8fafc', '#64748b', 2.5);
    ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(cx, cy - 6, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#334155'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ALEXANDER', cx, cy + 32);
    // Descriptive epithet ribbon swooping down from above and sticking on
    const tagY = lerp(cy - 92, cy - 42, easeBack(seg(t, 0.25, 0.62)));
    ctx.save(); ctx.translate(cx, tagY); ctx.rotate(lerp(-0.22, -0.04, p2));
    rrect(ctx, -68, -14, 136, 28, 14, '#9333ea', '#581c87', 2);
    ctx.fillStyle = '#fff'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('★ "THE GREAT" ★', 0, 4);
    ctx.restore();
    if (p2 > 0.65) drawSparkle(ctx, cx + 74, cy - 42, 11 * p2, '#a855f7', t * 4);
    drawStamp(ctx, cx - 78, cy - 54, '特征绰号', '#9333ea', p3, -0.14);
  },

  // 182. chary: explorer carefully taps each stepping stone across a ravine before stepping
  'chary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Ravine gap with stepping stones
    ctx.fillStyle = '#ccfbf1'; ctx.fillRect(cx - 110, cy + 38, 220, 22);
    [-60, 0, 60].forEach((ox, i) => {
      const tested = p2 > i * 0.3 + 0.1;
      rrect(ctx, cx + ox - 22, cy + 28, 44, 16, 6, tested ? '#14b8a6' : '#cbd5e1', '#0f766e', 2);
      ctx.fillStyle = tested ? '#fff' : '#475569'; ctx.font = '800 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(tested ? '✓' : '?', cx + ox, cy + 40);
    });
    // Cautious explorer inching forward with testing stick
    const px = lerp(cx - 115, cx - 12, p2);
    drawPerson(ctx, px, cy + 4, 0.95, '#0f766e', { rightArm: 0.35 + Math.sin(t * 14) * 0.15 });
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px + 16, cy - 2); ctx.lineTo(px + 54, cy + 28 - Math.abs(Math.sin(t * 14)) * 10); ctx.stroke();
    drawTag(ctx, cx - 96, cy - 52, '反复试探', '#0f766e', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 48, '步步为营', '#0f766e', p3, -0.12);
  },

  // 183. archetype: glowing master blueprint '#01' stamps out derivative copies
  'archetype'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glowing master blueprint #01 on left
    rrect(ctx, cx - 142, cy - 36, 66, 76, 10, '#eef2ff', '#4f46e5', 3);
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 109, cy - 20); ctx.lineTo(cx - 88, cy + 16); ctx.lineTo(cx - 130, cy + 16); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = '#4338ca'; ctx.font = '800 11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('原型 #01', cx - 109, cy + 32);
    // Derivative copies marching rightward
    for (let i = 0; i < 3; i++) {
      const k = easeBack(seg(t, 0.30 + i * 0.13, 0.48 + i * 0.13));
      if (k <= 0.01) continue;
      const bx = cx - 32 + i * 62;
      ctx.save(); ctx.translate(bx, cy + 4); ctx.scale(k, k);
      rrect(ctx, -22, -26, 44, 52, 7, '#f8fafc', '#94a3b8', 2);
      ctx.strokeStyle = '#6366f1'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(13, 10); ctx.lineTo(-13, 10); ctx.closePath(); ctx.stroke();
      ctx.restore();
      drawArrow(ctx, cx - 72, cy + 4, bx - 26, cy + 4, '#818cf8', 2, 7);
    }
    drawStamp(ctx, cx + 68, cy - 52, '鼻祖原型', '#6366f1', p3, -0.12);
  },

  // 184. convoke: ringing bell at round table pulls scattered people inward to convene
  'convoke'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Central conference table
    ctx.fillStyle = '#dbeafe'; ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(cx, cy + 12, 44, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Sound ripple rings calling people together
    for (let i = 0; i < 2; i++) {
      const rr = 22 + ((t * 90 + i * 45) % 85);
      ctx.strokeStyle = `rgba(37,99,235,${Math.max(0, 1 - rr / 110) * p1})`; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx, cy + 12, rr, 0, Math.PI * 2); ctx.stroke();
    }
    // 5 scattered attendees converging around the table
    const angles = [-2.5, -1.6, -0.6, 0.5, 2.6];
    angles.forEach((a) => {
      const dist = lerp(125, 56, p2);
      const px = cx + Math.cos(a) * dist;
      const py = cy + 12 + Math.sin(a) * (dist * 0.55);
      drawPerson(ctx, px, py, 0.62, '#1e3a8a');
    });
    drawTag(ctx, cx - 88, cy - 58, 'con一起 + voke喊', '#2563eb', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 52, '召集开会', '#2563eb', p3, -0.12);
  },

  // 185. intangible: reaching hand sweeps straight through a translucent glowing cloud prism
  'intangible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Ethereal glowing cyan cloud/diamond floating in center
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 46);
    g.addColorStop(0, 'rgba(6,182,212,0.75)'); g.addColorStop(1, 'rgba(6,182,212,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 46 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#0891b2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx + 32, cy); ctx.lineTo(cx, cy + 34); ctx.lineTo(cx - 32, cy); ctx.closePath(); ctx.stroke();
    ctx.restore();
    // Reaching hand/arrow passing cleanly through without resistance
    const hx = lerp(cx - 135, cx + 110, p2);
    drawArrow(ctx, hx - 40, cy, hx, cy, '#475569', 4, 11);
    // Shimmering stardust ripples when hand passes through center
    if (p2 > 0.35 && p2 < 0.85) {
      drawSparkle(ctx, cx + 14, cy - 18, 10, '#22d3ee', t * 5);
      drawSparkle(ctx, cx - 16, cy + 16, 8, '#06b6d4', -t * 4);
    }
    drawTag(ctx, cx - 86, cy + 48, '触碰穿透·无实体', '#0e7490', '#fff', 11);
    drawStamp(ctx, cx + 74, cy - 52, '无形资产', '#06b6d4', p3, -0.12);
  },

  // 186. analogous: bird wing & airplane wing linked by matching aerodynamic lift curves
  'analogous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left: stylized bird wing
    ctx.fillStyle = '#ccfbf1'; ctx.strokeStyle = '#0d9488'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 135, cy + 16);
    ctx.quadraticCurveTo(cx - 95, cy - 34, cx - 35, cy - 4);
    ctx.quadraticCurveTo(cx - 82, cy + 12, cx - 135, cy + 16); ctx.fill(); ctx.stroke();
    // Right: airplane airfoil wing
    ctx.fillStyle = '#e0f2fe'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 35, cy + 16);
    ctx.quadraticCurveTo(cx + 75, cy - 34, cx + 135, cy - 4);
    ctx.quadraticCurveTo(cx + 88, cy + 12, cx + 35, cy + 16); ctx.fill(); ctx.stroke();
    // Matching bridge arc & equivalence sign
    if (p2 > 0.1) {
      ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#0d9488'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 85, cy - 22); ctx.quadraticCurveTo(cx, cy - 72 * p2, cx + 85, cy - 22); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#0f766e'; ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('≈', cx, cy + 8);
    }
    drawTag(ctx, cx - 88, cy + 44, '鸟翼', '#0d9488', '#fff', 11);
    drawTag(ctx, cx + 88, cy + 44, '机翼', '#0284c7', '#fff', 11);
    drawStamp(ctx, cx, cy - 56, '结构相似', '#0d9488', p3, -0.08);
  },

  // 187. vaccinate: syringe injects green droplet forming a hex shield that deflects viruses
  'vaccinate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Syringe sliding in from upper-left
    const sx = lerp(cx - 135, cx - 64, p1);
    ctx.save(); ctx.translate(sx, cy - 12); ctx.rotate(0.25);
    rrect(ctx, -28, -9, 44, 18, 4, '#ecfdf5', '#059669', 2);
    rrect(ctx, -26 + p2 * 22, -6, 16, 12, 2, '#10b981');
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(36, 0); ctx.stroke();
    ctx.restore();
    // Healthy cell in center + hexagonal green immunity shield
    ctx.fillStyle = '#d1fae5'; ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx + 12, cy + 10, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (p2 > 0.25) {
      ctx.strokeStyle = `rgba(16,185,129,${p2})`; ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const x = cx + 12 + Math.cos(a) * 40, y = cy + 10 + Math.sin(a) * 40;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.stroke();
    }
    // Incoming red virus bouncing off shield
    const vx = p2 < 0.6 ? lerp(cx + 138, cx + 56, p2 / 0.6) : lerp(cx + 56, cx + 126, (p2 - 0.6) / 0.4);
    const vy = cy + 10 - (p2 > 0.6 ? (p2 - 0.6) * 80 : 0);
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(vx, vy, 9, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 68, cy - 52, '接种免疫', '#10b981', p3, -0.12);
  },

  // 188. rash: red figure sprints blindly past a THINK warning sign right off a cliff
  'rash'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Cliff ledge on left
    ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 28); ctx.lineTo(cx + 18, cy + 28);
    ctx.lineTo(cx + 8, cy + 62); ctx.lineTo(cx - 155, cy + 62); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Blinking yellow warning sign at cliff edge
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 8); ctx.lineTo(cx - 12, cy + 28); ctx.stroke();
    ctx.fillStyle = Math.sin(t * 24) > 0 ? '#facc15' : '#fef08a'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 34); ctx.lineTo(cx + 6, cy - 4); ctx.lineTo(cx - 30, cy - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#92400e'; ctx.font = '800 14px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', cx - 12, cy - 10);
    // Impulsive figure sprinting straight past sign off ledge
    const rx = lerp(cx - 125, cx + 92, p2);
    const ry = rx > cx + 18 ? cy - 2 + Math.pow((rx - (cx + 18)) / 24, 1.8) * 14 : cy - 2;
    drawPerson(ctx, rx, ry, 0.9, '#ef4444', { leftArm: -0.9, rightArm: 0.9 });
    drawTag(ctx, cx - 88, cy - 52, '不顾警告猛冲', '#ef4444', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 48, '轻率冲动', '#ef4444', p3, -0.14);
  },

  // 189. fictitious: whimsical purple unicorn cutout lifts off an open storybook
  'fictitious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Open storybook at bottom
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#6d28d9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy + 48); ctx.quadraticCurveTo(cx - 52, cy + 32, cx - 96, cy + 48);
    ctx.lineTo(cx - 86, cy + 20); ctx.quadraticCurveTo(cx - 42, cy + 8, cx, cy + 22);
    ctx.quadraticCurveTo(cx + 42, cy + 8, cx + 86, cy + 20); ctx.lineTo(cx + 96, cy + 48);
    ctx.quadraticCurveTo(cx + 52, cy + 32, cx, cy + 48); ctx.fill(); ctx.stroke();
    // Floating cardboard cloud/castle cutout lifting from pages with dashed outline
    const liftY = lerp(cy + 10, cy - 32, p2);
    ctx.save(); ctx.translate(cx, liftY);
    ctx.setLineDash([5, 4]); ctx.fillStyle = `rgba(139,92,246,${0.25 + 0.5 * p2})`; ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-36, 20); ctx.lineTo(-36, -12); ctx.lineTo(-18, -28); ctx.lineTo(0, -12);
    ctx.lineTo(18, -28); ctx.lineTo(36, -12); ctx.lineTo(36, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawSparkle(ctx, cx - 54, liftY - 12, 9 * p2, '#a855f7', t * 4);
    drawTag(ctx, cx - 88, cy - 52, '纸上虚构城堡', '#7c3aed', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 48, '纯属虚构', '#8b5cf6', p3, -0.14);
  },

  // 190. extraction: deep glowing underground roots trace ancestry up to one descendant leaf
  'extraction'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Soil horizon line
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy + 16); ctx.lineTo(cx + 145, cy + 16); ctx.stroke();
    // Deep glowing emerald ancestry roots underground
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    [[-64, 52], [-24, 58], [26, 56], [66, 50]].forEach(([ox, oy]) => {
      ctx.beginPath(); ctx.moveTo(cx, cy + 16);
      ctx.quadraticCurveTo(cx + ox * 0.4, cy + 38, cx + ox * p1, cy + oy * p1); ctx.stroke();
    });
    // Trunk rising upward & branching to highlighted descendant node
    ctx.strokeStyle = '#047857'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx, cy + 16); ctx.lineTo(cx, lerp(cy + 16, cy - 44, p2)); ctx.stroke();
    if (p2 > 0.4) {
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy - 20); ctx.lineTo(cx - 38, cy - 46);
      ctx.moveTo(cx, cy - 20); ctx.lineTo(cx + 38, cy - 46); ctx.stroke();
      ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(cx, cy - 52, 11, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 96, cy + 44, '根系渊源', '#059669', '#fff', 11);
    drawStamp(ctx, cx + 82, cy - 48, '血统出身', '#059669', p3, -0.12);
  },

  // 191. clout: heavy pendulum strikes a gong sending shockwaves that topple pillars
  'clout'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Heavy iron pendulum swinging into gong on left
    const ang = lerp(-1.05, -0.05, easeOut(seg(t, 0, 0.36)));
    ctx.save(); ctx.translate(cx - 102, cy - 72); ctx.rotate(ang);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 68); ctx.stroke();
    ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.arc(0, 72, 13, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Gong disc
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx - 72, cy + 4, 10, 32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Booming crimson shockwave rings & toppling domino pillars
    if (p2 > 0.05) {
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `rgba(185,28,28,${(1 - i * 0.25) * (1 - p2 * 0.3)})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx - 64, cy + 4, 24 + i * 24 + p2 * 45, -0.65, 0.65); ctx.stroke();
      }
    }
    for (let i = 0; i < 4; i++) {
      const tilt = clamp01((p2 - i * 0.16) * 2.5) * 1.15;
      ctx.save(); ctx.translate(cx - 12 + i * 36, cy + 48); ctx.rotate(tilt);
      rrect(ctx, -6, -46, 12, 46, 3, '#cbd5e1', '#475569', 2); ctx.restore();
    }
    drawStamp(ctx, cx + 68, cy - 52, '权势影响', '#b91c1c', p3, -0.14);
  },

  // 192. paraphrase: speech bubble of shapes passes through prism into reworded equivalent shapes
  'paraphrase'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left bubble: original phrasing (square, circle, triangle)
    rrect(ctx, cx - 150, cy - 36, 102, 54, 12, '#e0f2fe', '#0284c7', 2.5);
    ctx.fillStyle = '#0369a1';
    ctx.fillRect(cx - 134, cy - 18, 16, 16);
    ctx.beginPath(); ctx.arc(cx - 98, cy - 10, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 68, cy - 19); ctx.lineTo(cx - 58, cy - 1); ctx.lineTo(cx - 78, cy - 1); ctx.closePath(); ctx.fill();
    // Center transformation arrows + equals sign
    drawArrow(ctx, cx - 42, cy - 9, lerp(cx - 42, cx + 42, p2), cy - 9, '#0284c7', 3.5, 10);
    ctx.fillStyle = '#0284c7'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    if (p2 > 0.3) ctx.fillText('=', cx, cy + 20);
    // Right bubble: reworded equivalent phrasing (diamond, star, hex)
    if (p2 > 0.35) {
      const k = easeBack(seg(t, 0.45, 0.72));
      ctx.save(); ctx.translate(cx + 99, cy - 9); ctx.scale(k, k);
      rrect(ctx, -51, -27, 102, 54, 12, '#f0f9ff', '#0ea5e9', 2.5);
      drawSparkle(ctx, -28, 0, 10, '#0284c7', 0);
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(10, 0); ctx.lineTo(0, 10); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill();
      rrect(ctx, 20, -8, 16, 16, 5, '#0369a1');
      ctx.restore();
    }
    drawTag(ctx, cx - 99, cy + 38, '原句措辞', '#0369a1', '#fff', 11);
    drawTag(ctx, cx + 99, cy + 38, '换词同义', '#0ea5e9', '#fff', 11);
    drawStamp(ctx, cx, cy - 58, '意译改写', '#0284c7', p3, -0.10);
  },

  // 193. paradise: Persian garden arch opens to a fountain, blooming flowers, and rainbow
  'paradise'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Soft rainbow arc overhead
    ['#f43f5e', '#f59e0b', '#10b981', '#38bdf8'].forEach((col, i) => {
      ctx.strokeStyle = col; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy + 44, 108 - i * 6, Math.PI, Math.PI + Math.PI * p2); ctx.stroke();
    });
    // Walled garden meadow & sparkling central fountain
    ctx.fillStyle = '#a7f3d0'; ctx.beginPath(); ctx.ellipse(cx, cy + 48, 138, 18, 0, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx - 22, cy + 32, 44, 16, 6, '#e2e8f0', '#64748b', 2);
    if (p1 > 0.3) {
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy + 32); ctx.quadraticCurveTo(cx - 22, cy - 18, cx - 34, cy + 28);
      ctx.moveTo(cx, cy + 32); ctx.quadraticCurveTo(cx + 22, cy - 18, cx + 34, cy + 28); ctx.stroke();
    }
    // Blooming flowers around fountain
    [-86, -54, 54, 86].forEach((ox, i) => {
      const fr = 8 * p2;
      ctx.fillStyle = i % 2 === 0 ? '#f472b6' : '#fbbf24';
      ctx.beginPath(); ctx.arc(cx + ox, cy + 38, Math.max(0.5, fr), 0, Math.PI * 2); ctx.fill();
    });
    drawSparkle(ctx, cx, cy - 12, 11 * p2, '#fbbf24', t * 3);
    drawStamp(ctx, cx + 72, cy - 52, '极乐天堂', '#10b981', p3, -0.12);
  },

  // 194. nil: digital counter ticks down to 0 while stack of coins evaporates into emptiness
  'nil'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Digital scoreboard on left counting down 5 -> 0
    rrect(ctx, cx - 135, cy - 34, 94, 72, 10, '#0f172a', '#475569', 2.5);
    const val = Math.max(0, Math.round(lerp(5, 0, p2)));
    ctx.fillStyle = val === 0 ? '#94a3b8' : '#38bdf8';
    ctx.font = '800 40px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(String(val), cx - 88, cy + 16);
    // Stack of coins on right shrinking and evaporating into dotted zero circle
    const remain = Math.round(lerp(5, 0, p2));
    for (let i = 0; i < remain; i++) {
      ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx + 58, cy + 38 - i * 11, 28, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    if (remain === 0) {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx + 58, cy + 4, 28, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#64748b'; ctx.font = '800 14px Inter, sans-serif'; ctx.fillText('NIL', cx + 58, cy + 9);
    }
    drawStamp(ctx, cx + 68, cy - 52, '归零虚无', '#475569', p3, -0.12);
  },

  // 195. steadfast: lighthouse stands completely upright against fierce diagonal wind & waves
  'steadfast'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Sweeping steady golden light beam from lighthouse top
    const g = ctx.createLinearGradient(cx, cy - 48, cx + 145, cy - 68);
    g.addColorStop(0, 'rgba(250,204,21,0.7)'); g.addColorStop(1, 'rgba(250,204,21,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx + 6, cy - 54); ctx.lineTo(cx + 150, cy - 82); ctx.lineTo(cx + 150, cy - 26); ctx.closePath(); ctx.fill();
    // Unmoving lighthouse tower on rocky crag
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.moveTo(cx - 46, cy + 56); ctx.lineTo(cx - 26, cy + 34); ctx.lineTo(cx + 28, cy + 34); ctx.lineTo(cx + 46, cy + 56); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 16, cy + 34); ctx.lineTo(cx - 10, cy - 44); ctx.lineTo(cx + 10, cy - 44); ctx.lineTo(cx + 16, cy + 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dc2626'; ctx.fillRect(cx - 12, cy - 18, 24, 14);
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(cx, cy - 52, 8, 0, Math.PI * 2); ctx.fill();
    // Fierce diagonal storm wind & crashing waves slamming from left
    for (let i = 0; i < 4; i++) {
      const wx = cx - 150 + ((t * 180 + i * 35) % 130);
      ctx.strokeStyle = `rgba(30,64,175,${0.65 * p2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(wx, cy - 35 + i * 22); ctx.lineTo(wx + 28, cy - 24 + i * 22); ctx.stroke();
    }
    drawStamp(ctx, cx - 82, cy - 52, '坚定不移', '#1d4ed8', p3, -0.12);
  },

  // 196. varnish: wide brush coats a scarred wooden plank with a glossy amber sheen
  'varnish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Rough wooden plank with dark blemishes/knots
    rrect(ctx, cx - 135, cy - 12, 270, 56, 6, '#d6d3d1', '#78716c', 2.5);
    [-85, -18, 48, 96].forEach(ox => {
      ctx.strokeStyle = '#57534e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + ox, cy + 16, 8, 0.2, 5.2); ctx.stroke();
    });
    // Glossy amber varnish coat sweeping left-to-right hiding the scars
    const coatW = lerp(0, 270, p2);
    if (coatW > 2) {
      rrect(ctx, cx - 135, cy - 12, coatW, 56, 6, 'rgba(217,119,6,0.88)');
      ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 4;
      for (let x = cx - 110; x < cx - 135 + coatW - 18; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, cy + 36); ctx.lineTo(x + 20, cy - 4); ctx.stroke();
      }
    }
    // Paintbrush sweeping across top edge
    const bx = cx - 135 + coatW;
    rrect(ctx, bx - 12, cy - 32, 24, 24, 3, '#f59e0b', '#92400e', 2);
    rrect(ctx, bx - 5, cy - 64, 10, 32, 4, '#78350f');
    drawStamp(ctx, cx - 72, cy - 56, '涂漆粉饰', '#d97706', p3, -0.12);
  },

  // 197. licentious: wild figure snaps the RULES velvet rope & leaps into confetti chaos
  'licentious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Stanchion posts & velvet rope marked LIMITS
    rrect(ctx, cx - 110, cy + 4, 8, 48, 3, '#475569'); rrect(ctx, cx - 18, cy + 4, 8, 48, 3, '#475569');
    ctx.strokeStyle = '#be123c'; ctx.lineWidth = 4;
    if (p2 < 0.35) {
      ctx.beginPath(); ctx.moveTo(cx - 106, cy + 14); ctx.quadraticCurveTo(cx - 62, cy + 28, cx - 14, cy + 14); ctx.stroke();
    } else {
      // Snapped rope ends dangling
      ctx.beginPath(); ctx.moveTo(cx - 106, cy + 14); ctx.lineTo(cx - 94, cy + 42);
      ctx.moveTo(cx - 14, cy + 14); ctx.lineTo(cx - 26, cy + 42); ctx.stroke();
    }
    // Wild figure leaping past the snapped barrier
    const fx = lerp(cx - 64, cx + 68, p2), fy = cy + 14 - Math.sin(p2 * Math.PI) * 34;
    drawPerson(ctx, fx, fy, 0.95, '#be123c', { leftArm: -1.3, rightArm: 1.3 });
    // Confetti & neon sparkles bursting on right
    if (p2 > 0.35) {
      ['#f43f5e', '#f59e0b', '#a855f7', '#06b6d4'].forEach((c, i) => {
        const a = t * 5 + i * 1.5;
        ctx.fillStyle = c; ctx.fillRect(cx + 68 + Math.cos(a) * 44, cy - 8 + Math.sin(a) * 30, 7, 7);
      });
    }
    drawTag(ctx, cx - 64, cy - 32, '冲破约束', '#be123c', '#fff', 11);
    drawStamp(ctx, cx + 72, cy - 52, '放纵无度', '#be123c', p3, -0.14);
  },

  // 198. barren: cracked dry desert earth under scorching sun where a raindrop evaporates
  'barren'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Scorching sun in upper left
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx - 106, cy - 54, 19, 0, Math.PI * 2); ctx.fill();
    // Parched cracked desert ground
    rrect(ctx, cx - 150, cy + 20, 300, 40, 4, '#fef3c7', '#a16207', 2);
    ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
    [[-110, 20, -90, 48], [-45, 20, -62, 54], [32, 20, 52, 52], [95, 20, 80, 56]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath(); ctx.moveTo(cx + x1, cy + y1); ctx.lineTo(cx + (x1 + x2) / 2 + 8, cy + 36); ctx.lineTo(cx + x2, cy + y2); ctx.stroke();
    });
    // Lone leafless dead twig in center
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 20); ctx.lineTo(cx, cy - 22);
    ctx.moveTo(cx, cy - 4); ctx.lineTo(cx - 18, cy - 18); ctx.moveTo(cx, cy - 10); ctx.lineTo(cx + 18, cy - 26); ctx.stroke();
    // Falling water drop evaporating into steam mid-air
    const dy = lerp(cy - 68, cy - 2, p2);
    if (p2 < 0.75) {
      ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(cx + 42, dy, 5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + 42, cy - 12, 10 * (p2 - 0.7) * 4, 0, Math.PI * 2); ctx.stroke();
    }
    drawStamp(ctx, cx + 76, cy - 50, '贫瘠无果', '#a16207', p3, -0.12);
  },

  // 199. leer: sly lowered-brow eyes slide pupils sideways shooting a sneaky sightline
  'leer'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Pair of stylized eyes on left sliding pupils sharply sideways
    [-86, -24].forEach((ox) => {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#581c87'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(cx + ox, cy + 4, 24, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const pupilX = cx + ox + lerp(0, 12, p2);
      ctx.fillStyle = '#7e22ce'; ctx.beginPath(); ctx.arc(pupilX, cy + 4, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(pupilX + 1, cy + 4, 3.5, 0, Math.PI * 2); ctx.fill();
      // Lowered sly eyebrow
      ctx.strokeStyle = '#3b0764'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + ox - 24, cy - 12); ctx.lineTo(cx + ox + 22, cy - 18 + 6 * p2); ctx.stroke();
    });
    // Sneaky dotted purple sightline beam toward target on right
    if (p2 > 0.25) {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9333ea'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 8, cy + 4); ctx.lineTo(lerp(cx - 8, cx + 96, p2), cy + 12); ctx.stroke();
      ctx.restore();
    }
    drawPerson(ctx, cx + 114, cy + 20, 0.9, '#475569');
    drawStamp(ctx, cx + 56, cy - 52, '斜眼偷瞥', '#7e22ce', p3, -0.14);
  },

  // 200. lash: braided rope-whip snaps with a crimson strike, then coils tightly to bind crates
  'lash'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left half: whipping strike with impact spark
    ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const whipEnd = lerp(cx - 125, cx - 22, p1);
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 24);
    ctx.bezierCurveTo(cx - 110, cy - 44 * p1, cx - 64, cy + 36, whipEnd, cy - 8); ctx.stroke();
    if (p1 > 0.75) drawSparkle(ctx, cx - 18, cy - 8, 13 * (1 - p2 * 0.4), '#ef4444', t * 6);
    drawTag(ctx, cx - 88, cy + 46, '① 猛力鞭击', '#b91c1c', '#fff', 11);
    // Right half: wooden crate being tightly bound by 3 rope coils
    rrect(ctx, cx + 38, cy - 16, 82, 52, 6, '#fde68a', '#92400e', 2.5);
    const wraps = Math.ceil(p2 * 3);
    ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 4;
    for (let i = 0; i < wraps; i++) {
      const rx = cx + 54 + i * 25;
      ctx.beginPath(); ctx.moveTo(rx, cy - 19); ctx.lineTo(rx, cy + 39); ctx.stroke();
    }
    drawTag(ctx, cx + 79, cy + 48, '② 紧绳捆扎', '#92400e', '#fff', 11);
    drawStamp(ctx, cx + 68, cy - 52, '鞭击捆扎', '#b91c1c', p3, -0.12);
  }
});

// --- Bespoke Scenes 201-250 ---
Object.assign(SCENES, {
  'pedant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 125, cy - 68, 175, 122, 8, '#ffffff', '#cbd5e1', 2);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 108, cy - 46 + i * 17); ctx.lineTo(cx + 32 - (i % 2) * 26, cy - 46 + i * 17); ctx.stroke();
    }
    ctx.fillStyle = '#dc2626'; ctx.font = '800 22px Georgia, serif'; ctx.fillText(',', cx - 18, cy + 10);
    const lx = lerp(cx + 75, cx - 15, p2), ly = lerp(cy - 30, cy + 2, p2);
    const rad = lerp(22, 34, p2);
    ctx.save(); ctx.globalAlpha = p1;
    ctx.beginPath(); ctx.arc(lx, ly, rad, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(99,102,241,0.14)'; ctx.fill();
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lx + rad * 0.7, ly + rad * 0.7); ctx.lineTo(lx + rad + 26, ly + rad + 26);
    ctx.strokeStyle = '#312e81'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
    if (p2 > 0.5) {
      ctx.fillStyle = '#dc2626'; ctx.font = `800 ${Math.round(lerp(22, 40, (p2 - 0.5) * 2))}px Georgia, serif`;
      ctx.fillText(',', lx - 6, ly + 10);
      drawTag(ctx, cx + 88, cy - 52, '少个逗号!', '#fee2e2', '#b91c1c', 12);
    }
    ctx.restore();
    drawStamp(ctx, cx + 78, cy + 36, '死抠教条', '#6366F1', p3, -0.12);
  },

  'sumptuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const chY = lerp(cy - 92, cy - 64, p1);
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 94); ctx.lineTo(cx, chY); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, chY + 12, 36, Math.PI, 0); ctx.stroke();
    for (let i = -2; i <= 2; i++) {
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx + i * 16, chY + 10, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    rrect(ctx, cx - 135, cy + 12, 270, 48, 8, '#991b1b', '#f59e0b', 3);
    ctx.fillStyle = '#f59e0b'; ctx.fillRect(cx - 135, cy + 12, 270, 7);
    const lift = lerp(0, 26, p2);
    ctx.fillStyle = '#fcd34d'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy + 12, 54, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy + 10 - lift, 38, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#fde68a'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 30 - lift, 5, 0, Math.PI * 2); ctx.fillStyle = '#d97706'; ctx.fill();
    for (let i = 0; i < 4; i++) {
      const a = i * 1.6 + t * 4;
      drawSparkle(ctx, cx + Math.cos(a) * (58 + i * 12), cy - 22 + Math.sin(a) * 24, 9 * p2, '#f59e0b', t * 3);
    }
    drawStamp(ctx, cx, cy + 44, '豪华奢侈', '#D97706', p3, -0.08);
  },

  'vernacular'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.save(); ctx.globalAlpha = lerp(0.95, 0.32, p2);
    rrect(ctx, cx - 150, cy - 68, 92, 118, 6, '#e2e8f0', '#64748b', 2);
    ctx.fillStyle = '#475569'; ctx.font = '700 12px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('CLASSICAL', cx - 104, cy - 34); ctx.fillText('LATIN', cx - 104, cy - 16);
    ctx.restore();
    drawArrow(ctx, cx - 50, cy - 8, cx - 12, cy - 8, '#ea580c', 3, 9);
    ctx.save(); ctx.globalAlpha = p1;
    for (let i = 0; i < 5; i++) {
      rrect(ctx, cx + 2 + i * 28, cy - 72, 28, 22, 4, i % 2 === 0 ? '#ea580c' : '#fed7aa', '#9a3412', 1.5);
    }
    drawPerson(ctx, cx + 38, cy + 28, 0.85, '#1e293b', { rightArm: -0.6 * p2 });
    drawPerson(ctx, cx + 108, cy + 28, 0.85, '#1e293b', { leftArm: 0.6 * p2 });
    if (p2 > 0.25) {
      drawTag(ctx, cx + 48, cy - 28 - 6 * Math.sin(p2 * Math.PI), '吃了吗?', '#fff7ed', '#c2410c', 12);
      drawTag(ctx, cx + 114, cy - 8 + 4 * Math.sin(p2 * Math.PI), '地道乡音!', '#ffedd5', '#9a3412', 12);
    }
    ctx.restore();
    drawStamp(ctx, cx - 42, cy + 38, '地道方言', '#EA580C', p3, -0.10);
  },

  'civility'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const bow = Math.sin(p2 * Math.PI) * 0.24;
    ctx.save(); ctx.translate(cx - 72, cy + 22); ctx.rotate(bow);
    drawPerson(ctx, 0, 0, 1, '#0369a1', { rightArm: -0.4 - bow });
    const hatLift = Math.sin(p2 * Math.PI) * 18;
    rrect(ctx, -16, -54 - hatLift, 32, 10, 3, '#1e293b', '#0f172a', 1.5);
    ctx.fillRect(-11, -66 - hatLift, 22, 12);
    ctx.restore();
    ctx.save(); ctx.translate(cx + 72, cy + 22); ctx.rotate(-bow);
    drawPerson(ctx, 0, 0, 1, '#0f766e', { leftArm: 0.4 + bow });
    rrect(ctx, -16, -54 - hatLift, 32, 10, 3, '#1e293b', '#0f172a', 1.5);
    ctx.fillRect(-11, -66 - hatLift, 22, 12);
    ctx.restore();
    ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(cx, cy - 26, 48, Math.PI * 1.12, Math.PI * (1.12 + 0.76 * p2)); ctx.stroke();
    ctx.setLineDash([]);
    if (p2 > 0.35) drawSparkle(ctx, cx, cy - 72, 11 * p1, '#38bdf8', t * 2.5);
    drawTag(ctx, cx, cy - 42, '请 · 谢谢', '#e0f2fe', '#0369a1', 12);
    drawStamp(ctx, cx, cy + 44, '文明有礼', '#0EA5E9', p3, -0.08);
  },

  'purvey'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 154, cy - 58, 72, 92, 6, '#ecfdf5', '#059669', 2.5);
    ctx.fillStyle = '#059669'; ctx.beginPath(); ctx.moveTo(cx - 160, cy - 58); ctx.lineTo(cx - 118, cy - 84); ctx.lineTo(cx - 76, cy - 58); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 80, cy + 16, 172, 16, 8, '#cbd5e1', '#475569', 2);
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.arc(cx - 66 + i * 36, cy + 24, 4, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 4; i++) {
      const prog = clamp01(p2 * 1.4 - i * 0.22);
      const bx = lerp(cx - 88, cx + 92 - i * 8, prog);
      rrect(ctx, bx, cy - 12, 26, 26, 4, '#d97706', '#92400e', 2);
      ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx + 5, cy + 1); ctx.lineTo(bx + 21, cy + 1); ctx.stroke();
    }
    rrect(ctx, cx + 96, cy - 42, 58, 76, 6, '#d1fae5', '#10b981', 2.5);
    drawTag(ctx, cx + 125, cy - 56, '持续供给', '#10b981', '#fff', 11);
    drawStamp(ctx, cx, cy + 48, '大量供给', '#10B981', p3, -0.10);
  },

  'rabid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const shake = p2 * Math.sin(t * 55) * 5;
    for (let i = 0; i < 7; i++) {
      const ang = -Math.PI + (i / 6) * Math.PI;
      const len = lerp(26, 78, p2) + Math.sin(t * 25 + i) * 8;
      ctx.strokeStyle = i % 2 === 0 ? '#dc2626' : '#f97316'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(cx + shake, cy - 8);
      ctx.lineTo(cx + shake + Math.cos(ang) * len * 0.55, cy - 8 + Math.sin(ang) * len * 0.55 - 8);
      ctx.lineTo(cx + shake + Math.cos(ang) * len, cy - 8 + Math.sin(ang) * len); ctx.stroke();
    }
    drawPerson(ctx, cx + shake, cy + 16, 1.05, '#7f1d1d', { headFill: '#fca5a5', leftArm: -1.1, rightArm: -1.1 });
    rrect(ctx, cx - 135, cy - 58, 22, 92, 11, '#fee2e2', '#991b1b', 2);
    const fillH = lerp(18, 84, p2);
    rrect(ctx, cx - 131, cy + 30 - fillH, 14, fillH, 7, '#dc2626', null, 0);
    if (p2 > 0.4) drawTag(ctx, cx + 88, cy - 54, '狂热失控!', '#dc2626', '#fff', 12);
    drawStamp(ctx, cx + 68, cy + 40, '极端狂热', '#DC2626', p3, -0.14);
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
    ctx.strokeStyle = '#57534e'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = '#78716c'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 6; i++) {
      const tx = cx - 96 + i * 38;
      ctx.beginPath(); ctx.moveTo(tx, cy + 28 * p2); ctx.lineTo(tx + (i % 2 ? 7 : -6), cy + 28 * p2 + 22 * p2); ctx.stroke();
    }
    if (p2 > 0.3) {
      rrect(ctx, cx - 55, cy - 42, 34, 24, 3, '#a8a29e', '#44403c', 1.5);
    }
    ctx.restore();
    drawStamp(ctx, cx + 56, cy + 44, '褴褛粗糙', '#78716C', p3, -0.11);
  },

  'surrender'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 148, cy + 24, 296, 20, 4, '#cbd5e1', '#64748b', 2);
    drawPerson(ctx, cx - 42, cy - 6, 1.0, '#334155', { leftArm: lerp(0.5, -1.2, p2), rightArm: lerp(0.5, -1.2, p2) });
    const poleTop = lerp(cy + 8, cy - 78, p2);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 18, cy + 24); ctx.lineTo(cx + 18, poleTop); ctx.stroke();
    if (p2 > 0.15) {
      const wave = Math.sin(t * 10) * 6;
      ctx.beginPath(); ctx.moveTo(cx + 18, poleTop + 2);
      ctx.quadraticCurveTo(cx + 52, poleTop - 6 + wave, cx + 88, poleTop + 4 - wave);
      ctx.lineTo(cx + 88, poleTop + 36 - wave);
      ctx.quadraticCurveTo(cx + 52, poleTop + 26 + wave, cx + 18, poleTop + 34);
      ctx.closePath(); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2; ctx.stroke();
    }
    ctx.save(); ctx.translate(cx - 98, lerp(cy - 10, cy + 20, p2)); ctx.rotate(lerp(-0.4, 1.45, p2));
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, 14); ctx.stroke();
    ctx.restore();
    drawStamp(ctx, cx + 76, cy + 44, '交出投降', '#64748B', p3, -0.10);
  },

  'mute'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 125, cy - 16); ctx.lineTo(cx - 98, cy - 16); ctx.lineTo(cx - 68, cy - 42);
    ctx.lineTo(cx - 68, cy + 32); ctx.lineTo(cx - 98, cy + 6); ctx.lineTo(cx - 125, cy + 6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    const amp = lerp(34, 3, p2);
    ctx.strokeStyle = p2 > 0.6 ? '#94a3b8' : '#ef4444'; ctx.lineWidth = lerp(4, 2, p2);
    ctx.beginPath();
    for (let x = 0; x <= 180; x += 6) {
      const y = cy - 5 + Math.sin(x * 0.12 - t * 14) * amp * Math.sin((x / 180) * Math.PI);
      if (x === 0) ctx.moveTo(cx - 52 + x, y); else ctx.lineTo(cx - 52 + x, y);
    }
    ctx.stroke();
    if (p2 > 0.25) {
      const s = clamp01((p2 - 0.25) / 0.5);
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 128, cy - 42); ctx.lineTo(lerp(cx - 128, cx - 58, s), lerp(cy - 42, cy + 32, s)); ctx.stroke();
    }
    drawTag(ctx, cx + 68, cy - 52, p2 > 0.5 ? '柔和消音' : '喧嚣刺耳', p2 > 0.5 ? '#e2e8f0' : '#fee2e2', '#334155', 12);
    drawStamp(ctx, cx + 52, cy + 40, '缄默弱音', '#475569', p3, -0.10);
  },

  'plentitude'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.save(); ctx.translate(cx - 72, cy - 32); ctx.rotate(lerp(-0.1, 0.45, p1));
    ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-48, -24); ctx.quadraticCurveTo(-18, -32, 26, -12); ctx.lineTo(18, 24);
    ctx.quadraticCurveTo(-24, 18, -48, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 18; i++) {
      const prog = clamp01(p2 * 1.4 - (i % 6) * 0.12);
      const gx = lerp(cx - 42, cx + 12 + (i - 9) * 11, prog);
      const gy = lerp(cy - 24, cy + 38 - Math.abs(i - 9) * 2.2 - (i % 3) * 8, prog * prog);
      ctx.fillStyle = i % 3 === 0 ? '#f59e0b' : (i % 3 === 1 ? '#38bdf8' : '#10b981');
      ctx.beginPath(); ctx.arc(gx, gy, 6.5 * p1, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.ellipse(cx + 22, cy + 44, lerp(18, 108, p2), lerp(6, 22, p2), 0, Math.PI, 0);
    ctx.fillStyle = 'rgba(2,132,199,0.22)'; ctx.fill();
    drawStamp(ctx, cx + 56, cy - 48, '充盈大量', '#0284C7', p3, -0.10);
  },

  'solvent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 142, cy - 52, 92, 96, 8, '#f0fdfa', '#0d9488', 2.5);
    ctx.fillStyle = 'rgba(20,184,166,0.35)'; ctx.fillRect(cx - 139, cy - 14, 86, 56);
    const sz = lerp(30, 6, p2);
    rrect(ctx, cx - 96 - sz / 2, cy + 16 - sz / 2, sz, sz, 4, '#475569', '#1e293b', 1.5);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = `rgba(13,148,136,${0.8 - p2 * 0.5})`;
      ctx.beginPath(); ctx.arc(cx - 96 + Math.cos(i * 1.1) * 24 * p2, cy + 12 - p2 * 22 + (i % 2) * 8, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 96, cy - 66, '溶剂化开', '#ccfbf1', '#0f766e', 11);
    rrect(ctx, cx + 16, cy - 52, 126, 96, 8, '#ffffff', '#0d9488', 2.5);
    ctx.fillStyle = p2 > 0.65 ? '#059669' : '#dc2626'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(p2 > 0.65 ? 'DEBT PAID ✓' : 'DEBT $500', cx + 79, cy + 2);
    drawArrow(ctx, cx - 42, cy - 4, cx + 8, cy - 4, '#0d9488', 3, 9);
    drawStamp(ctx, cx + 52, cy + 44, '清债溶剂', '#0D9488', p3, -0.09);
  },

  'orient'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const sunY = lerp(cy + 28, cy - 36, p2);
    ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx + 116, sunY, 24 * p1, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + t;
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + 116 + Math.cos(a) * 28, sunY + Math.sin(a) * 28);
      ctx.lineTo(cx + 116 + Math.cos(a) * 37, sunY + Math.sin(a) * 37); ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(cx - 26, cy - 4, 54, 0, Math.PI * 2);
    ctx.fillStyle = '#eff6ff'; ctx.fill(); ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.fillStyle = '#1e3a8a'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('N', cx - 26, cy - 44); ctx.fillText('E', cx + 16, cy); ctx.fillText('S', cx - 26, cy + 44); ctx.fillText('W', cx - 68, cy);
    const ang = lerp(-2.2 + Math.sin(t * 12) * 0.6, 0, p2);
    ctx.save(); ctx.translate(cx - 26, cy - 4); ctx.rotate(ang);
    ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.moveTo(42, 0); ctx.lineTo(0, -8); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(0, -8); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill();
    ctx.restore();
    drawStamp(ctx, cx + 68, cy + 40, '定向适应', '#2563EB', p3, -0.10);
  },

  'husband'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 125, cy - 58, 96, 108, 12, '#ecfdf5', '#059669', 3);
    const level = lerp(88, 72, p2);
    rrect(ctx, cx - 120, cy + 46 - level, 86, level, 8, '#34d399', null, 0);
    drawTag(ctx, cx - 77, cy - 70, '储备粮仓', '#059669', '#fff', 11);
    for (let i = 0; i < 3; i++) {
      const drop = clamp01(p2 * 1.4 - i * 0.25);
      const px = lerp(cx - 24, cx + 48 + i * 34, drop);
      const py = cy - 18 + Math.sin(drop * Math.PI) * -22;
      ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
      rrect(ctx, cx + 34 + i * 34, cy + 12, 28, 34, 4, '#fef3c7', '#b45309', 2);
    }
    drawTag(ctx, cx + 84, cy - 42, '定量细算', '#d1fae5', '#065f46', 12);
    drawStamp(ctx, cx + 56, cy + 46, '勤俭节约', '#059669', p3, -0.10);
  },

  'oblique'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(cx - 135, cy + 36); ctx.lineTo(cx + 135, cy + 36);
    ctx.moveTo(cx - 90, cy - 78); ctx.lineTo(cx - 90, cy + 48); ctx.stroke();
    ctx.setLineDash([]);
    const tilt = lerp(0, 0.62, p2);
    ctx.save(); ctx.translate(cx - 90, cy + 36); ctx.rotate(-Math.PI / 2 + tilt);
    drawArrow(ctx, 0, 0, 140 * p1, 0, '#8b5cf6', 4.5, 13);
    ctx.restore();
    ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 90, cy + 36, 42, -Math.PI / 2, -Math.PI / 2 + tilt); ctx.stroke();
    drawTag(ctx, cx + 18, cy - 48, `${Math.round(tilt * 57)}° 倾斜`, '#ede9fe', '#6d28d9', 12);
    drawStamp(ctx, cx + 68, cy + 38, '倾斜侧击', '#8B5CF6', p3, -0.18);
  },

  'descend'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const labels = ['先代', '中代', '后世'];
    for (let i = 0; i < 3; i++) {
      const sx = cx - 128 + i * 86, sy = cy - 44 + i * 38;
      rrect(ctx, sx, sy, 78, 22, 5, '#dbeafe', '#2563eb', 2);
      ctx.fillStyle = '#1e40af'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(labels[i], sx + 39, sy + 15);
    }
    const px = lerp(cx - 92, cx + 82, p2);
    const py = lerp(cy - 68, cy + 8, p2) - Math.abs(Math.sin(p2 * Math.PI * 2)) * 18;
    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(px, py, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawArrow(ctx, cx - 110, cy - 78, cx + 102, cy - 4, '#3b82f6', 3, 10);
    drawStamp(ctx, cx - 64, cy + 44, '下行相传', '#3B82F6', p3, -0.10);
  },

  'somber'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 150, cy - 82, 300, 138, 12, `rgba(30,41,59,${lerp(0.12, 0.72, p2)})`, '#475569', 2);
    const cloudX = lerp(cx - 70, cx, p2);
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.arc(cloudX - 28, cy - 42, 24, 0, Math.PI * 2);
    ctx.arc(cloudX + 4, cy - 50, 30, 0, Math.PI * 2); ctx.arc(cloudX + 36, cy - 40, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(148,163,184,0.75)'; ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const rx = cx - 90 + i * 26, ry = cy - 16 + ((t * 90 + i * 19) % 58);
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 12); ctx.stroke();
    }
    drawPerson(ctx, cx - 64, cy + 28, 0.85, '#cbd5e1', { headFill: '#94a3b8', leftArm: 0.9, rightArm: 0.9 });
    drawStamp(ctx, cx + 52, cy + 34, '暗淡悲沉', '#334155', p3, -0.09);
  },

  'lush'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 135, cy + 36, 270, 20, 8, '#78350f', '#451a03', 2);
    for (let i = -3; i <= 3; i++) {
      const hLeaf = lerp(10, 74 - Math.abs(i) * 8, p2);
      const bx = cx + i * 32;
      ctx.strokeStyle = '#15803d'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(bx, cy + 38); ctx.quadraticCurveTo(bx + i * 6, cy + 38 - hLeaf * 0.5, bx + i * 12, cy + 38 - hLeaf); ctx.stroke();
      ctx.fillStyle = i % 2 === 0 ? '#22c55e' : '#16a34a';
      ctx.beginPath(); ctx.ellipse(bx + i * 12, cy + 38 - hLeaf, 16 * p2, 9 * p2, i * 0.25, 0, Math.PI * 2); ctx.fill();
      if (p2 > 0.55 && Math.abs(i) <= 2) {
        ctx.fillStyle = '#ec4899'; ctx.beginPath(); ctx.arc(bx + i * 10, cy + 26 - hLeaf * 0.85, 5.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (p2 > 0.5) drawSparkle(ctx, cx - 72, cy - 58, 10, '#4ade80', t * 3);
    drawStamp(ctx, cx + 56, cy - 48, '茂盛醇美', '#16A34A', p3, -0.10);
  },

  'canny'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 28, cy - 16, 56, 48, 8, '#fee2e2', '#dc2626', 2);
    drawCross(ctx, cx, cy + 8, 14, '#dc2626', 3.5);
    drawTag(ctx, cx, cy + 44, '陷阱', '#fecaca', '#991b1b', 11);
    ctx.strokeStyle = '#0891b2'; ctx.lineWidth = 3.5; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 115, cy + 12);
    ctx.quadraticCurveTo(cx, cy - 92, cx + 112, cy + 8); ctx.stroke(); ctx.setLineDash([]);
    const u = p2;
    const mx = (1 - u) * (1 - u) * (cx - 115) + 2 * (1 - u) * u * cx + u * u * (cx + 112);
    const my = (1 - u) * (1 - u) * (cy + 12) + 2 * (1 - u) * u * (cy - 92) + u * u * (cy + 8);
    ctx.fillStyle = '#0891b2'; ctx.beginPath(); ctx.arc(mx, my, 11 * p1, 0, Math.PI * 2); ctx.fill();
    drawLightbulb(ctx, cx - 112, cy - 48, 0.72, p2);
    drawSparkle(ctx, cx + 112, cy + 8, 14, '#f59e0b', t * 2);
    drawStamp(ctx, cx + 58, cy - 52, '精明机敏', '#0891B2', p3, -0.10);
  },

  'macabre'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 148, cy - 82, 296, 138, 12, '#1e1b4b', '#4c1d95', 2.5);
    ctx.fillStyle = '#fef08a'; ctx.beginPath(); ctx.arc(cx - 98, cy - 48, 18 * p1, 0, Math.PI * 2); ctx.fill();
    const sy = lerp(cy + 36, cy - 12, p2);
    ctx.save(); ctx.globalAlpha = p2;
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#6d28d9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, sy - 10, 26, Math.PI, 0); ctx.lineTo(cx + 18, sy + 18); ctx.lineTo(cx - 18, sy + 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath(); ctx.arc(cx - 9, sy - 10, 6, 0, Math.PI * 2); ctx.arc(cx + 9, sy - 10, 6, 0, Math.PI * 2); ctx.fill();
    for (let i = -1; i <= 1; i++) ctx.fillRect(cx + i * 8 - 2, sy + 8, 4, 10);
    ctx.restore();
    drawStamp(ctx, cx + 68, cy + 32, '死亡恐怖', '#7C3AED', p3, -0.12);
  },

  'uphold'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const tilt = lerp(0.18, 0, p2);
    ctx.save(); ctx.translate(cx, cy - 36); ctx.rotate(tilt);
    rrect(ctx, -118, -22, 236, 36, 6, '#dbeafe', '#1d4ed8', 3);
    ctx.fillStyle = '#1e3a8a'; ctx.font = '800 15px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('PRINCIPLE · 原则', 0, 1);
    ctx.restore();
    const pH = lerp(24, 68, p2);
    rrect(ctx, cx - 86, cy + 48 - pH, 24, pH, 4, '#2563eb', '#1e40af', 2);
    rrect(ctx, cx + 62, cy + 48 - pH, 24, pH, 4, '#2563eb', '#1e40af', 2);
    drawArrow(ctx, cx, cy + 48, cx, cy - 12, '#1d4ed8', 4, 12);
    rrect(ctx, cx - 130, cy + 46, 260, 12, 4, '#94a3b8', '#475569', 1.5);
    drawStamp(ctx, cx, cy + 28, '力挺支持', '#1D4ED8', p3, -0.08);
  },

  'overt'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = `rgba(254,243,199,${0.25 + 0.65 * p2})`;
    ctx.beginPath(); ctx.moveTo(cx, cy - 86); ctx.lineTo(cx - 88, cy + 52); ctx.lineTo(cx + 88, cy + 52); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 34, cy - 26, 68, 52, 8, '#fef3c7', '#d97706', 3);
    ctx.fillStyle = '#b45309'; ctx.font = '800 14px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('OPEN', cx, cy + 5);
    const curW = lerp(128, 28, p2);
    rrect(ctx, cx - 142, cy - 76, curW, 128, 4, '#475569', '#1e293b', 2);
    rrect(ctx, cx + 142 - curW, cy - 76, curW, 128, 4, '#475569', '#1e293b', 2);
    if (p2 > 0.5) drawSparkle(ctx, cx, cy - 52, 12, '#f59e0b', t * 3);
    drawStamp(ctx, cx, cy + 44, '公开明显', '#F59E0B', p3, -0.09);
  },

  'baffle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#6d28d9'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const walls = [[-52, -56, -52, 24], [0, -22, 0, 48], [52, -56, 52, 18]];
    walls.forEach(([x1, y1, x2, y2], idx) => {
      const shift = Math.sin(p2 * Math.PI + idx) * 14;
      ctx.beginPath(); ctx.moveTo(cx + x1, cy + y1 + shift); ctx.lineTo(cx + x2, cy + y2 + shift); ctx.stroke();
    });
    const bx = p2 < 0.5 ? lerp(cx - 128, cx - 64, p2 * 2) : lerp(cx - 64, cx - 96, (p2 - 0.5) * 2);
    drawPerson(ctx, bx, cy + 20, 0.9, '#312e81', { leftArm: -0.9, rightArm: -0.9 });
    ctx.fillStyle = '#7c3aed'; ctx.font = '800 22px Inter, sans-serif';
    if (p2 > 0.35) {
      ctx.fillText('?', bx - 22, cy - 38 - Math.sin(t * 8) * 5);
      ctx.fillText('?', bx + 14, cy - 48 + Math.cos(t * 8) * 5);
    }
    drawStamp(ctx, cx + 68, cy + 40, '阻挠难倒', '#7C3AED', p3, -0.11);
  },

  'colossal'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 52); ctx.lineTo(cx + 150, cy + 52); ctx.stroke();
    drawPerson(ctx, cx - 108, cy + 32, 0.52, '#334155', { rightArm: -1.1 });
    const hCol = lerp(34, 138, p2), wCol = lerp(28, 92, p2);
    rrect(ctx, cx - 18, cy + 52 - hCol, wCol, hCol, 8, '#ffe4e6', '#e11d48', 3.5);
    for (let r = 0; r < 5; r++) {
      if (cy + 52 - hCol + 16 + r * 24 < cy + 44) {
        rrect(ctx, cx - 4, cy + 52 - hCol + 14 + r * 24, wCol - 28, 12, 3, '#fda4af', null, 0);
      }
    }
    drawArrow(ctx, cx + 92, cy + 46, cx + 92, cy + 54 - hCol, '#e11d48', 3, 10);
    drawTag(ctx, cx + 124, cy - 12, '100x', '#e11d48', '#fff', 12);
    drawStamp(ctx, cx - 64, cy - 54, '极其巨大', '#E11D48', p3, -0.12);
  },

  'constrain'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const wallX = lerp(118, 42, p2);
    rrect(ctx, cx - wallX - 28, cy - 64, 28, 118, 6, '#991b1b', '#450a0a', 2.5);
    rrect(ctx, cx + wallX, cy - 64, 28, 118, 6, '#991b1b', '#450a0a', 2.5);
    drawArrow(ctx, cx - 156, cy - 6, cx - wallX - 32, cy - 6, '#dc2626', 3.5, 10);
    drawArrow(ctx, cx + 156, cy - 6, cx + wallX + 32, cy - 6, '#dc2626', 3.5, 10);
    const rx = lerp(42, 24, p2), ry = lerp(34, 46, p2);
    ctx.fillStyle = '#fecaca'; ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy - 4, rx * p1, ry * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#450a0a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - rx, cy - 18); ctx.lineTo(cx + rx, cy + 12);
    ctx.moveTo(cx + rx, cy - 18); ctx.lineTo(cx - rx, cy + 12); ctx.stroke();
    drawStamp(ctx, cx, cy + 44, '束缚限制', '#B91C1C', p3, -0.09);
  },

  'viscid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(cx, cy + 42, 92, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const rodY = lerp(cy + 20, cy - 62, p2);
    rrect(ctx, cx - 42, rodY - 12, 84, 14, 7, '#78350f', '#451a03', 2);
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
    ctx.fillStyle = '#0f766e'; ctx.beginPath(); ctx.moveTo(cx - 98 - gap, cy - 26); ctx.lineTo(cx - 46 - gap, cy - 64); ctx.lineTo(cx + 4 - gap, cy - 26); ctx.closePath(); ctx.fill();
    rrect(ctx, cx + gap, cy - 18, 92, 64, 4, '#fef3c7', '#d97706', 2.5);
    ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.moveTo(cx - 4 + gap, cy - 18); ctx.lineTo(cx + 46 + gap, cy - 54); ctx.lineTo(cx + 98 + gap, cy - 18); ctx.closePath(); ctx.fill();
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
    rrect(ctx, cx - 132 - split * 0.4, cy + 16, 128, 34, 4, '#64748b', '#334155', 2);
    rrect(ctx, cx + 4 + split * 0.4, cy + 16, 128, 34, 4, '#64748b', '#334155', 2);
    ctx.save(); ctx.translate(cx - 58 - split * 0.3, cy + 16); ctx.rotate(-0.22 * p2);
    rrect(ctx, -20, -52, 40, 52, 4, '#cbd5e1', '#475569', 2); ctx.restore();
    ctx.save(); ctx.translate(cx + 58 + split * 0.3, cy + 16); ctx.rotate(0.26 * p2);
    rrect(ctx, -20, -44, 40, 44, 4, '#cbd5e1', '#475569', 2); ctx.restore();
    if (p2 > 0.1) {
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx + 22, cy - 86); ctx.lineTo(cx - 10, cy - 34); ctx.lineTo(cx + 12, cy - 28);
      ctx.lineTo(cx - 6, lerp(cy - 28, cy + 32, p2)); ctx.stroke();
    }
    drawStamp(ctx, cx, cy - 52, '惨重大灾', '#DC2626', p3, -0.12);
  },

  'embrace'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = '#fce7f3'; ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 8, 28 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawSparkle(ctx, cx, cy - 8, 13 * p1, '#ec4899', t * 2);
    const wrap = lerp(0.55, 1.38, p2);
    ctx.strokeStyle = '#db2777'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy - 8, lerp(78, 44, p2), Math.PI - wrap, Math.PI + wrap); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 8, lerp(78, 44, p2), -wrap, wrap); ctx.stroke();
    if (p2 > 0.55) {
      drawSparkle(ctx, cx - 58, cy - 48, 9, '#f472b6', -t * 3);
      drawSparkle(ctx, cx + 58, cy - 48, 9, '#f472b6', t * 3);
    }
    drawStamp(ctx, cx, cy + 44, '欣然拥抱', '#EC4899', p3, -0.08);
  },

  'omniscient'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const eyeY = cy - 52;
    for (let i = -1; i <= 1; i++) {
      const tx = cx + i * 92, ty = cy + 24;
      ctx.strokeStyle = `rgba(99,102,241,${0.25 + 0.65 * p2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, eyeY + 12); ctx.lineTo(lerp(cx, tx, p2), lerp(eyeY + 12, ty - 18, p2)); ctx.stroke();
      ctx.fillStyle = p2 > 0.6 ? '#eef2ff' : '#e2e8f0'; ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(tx, ty, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#312e81'; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(['古今', '天地', '人心'][i + 1], tx, ty + 4);
    }
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 42, eyeY); ctx.quadraticCurveTo(cx, eyeY - 26, cx + 42, eyeY);
    ctx.quadraticCurveTo(cx, eyeY + 26, cx - 42, eyeY); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4f46e5'; ctx.beginPath(); ctx.arc(cx, eyeY, 11 * p1, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx, cy + 46, '无所不知', '#6366F1', p3, -0.08);
  },

  'caustic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 18, cy - 86, 36, 26, 6, '#fed7aa', '#c2410c', 2);
    const dy = lerp(cy - 54, cy + 16, (p2 * 2) % 1);
    if (p2 > 0.05 && p2 < 0.85) {
      ctx.fillStyle = '#ea580c'; ctx.beginPath(); ctx.arc(cx, dy, 6.5, 0, Math.PI * 2); ctx.fill();
    }
    const pit = lerp(0, 26, p2);
    ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 18); ctx.lineTo(cx - 32, cy + 18);
    ctx.quadraticCurveTo(cx, cy + 18 + pit * 1.5, cx + 32, cy + 18);
    ctx.lineTo(cx + 120, cy + 18); ctx.lineTo(cx + 120, cy + 52); ctx.lineTo(cx - 120, cy + 52); ctx.closePath();
    ctx.fill(); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = '#f97316'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx - 22 + i * 11, cy + 12 - ((t * 45 + i * 13) % 34) * p2, 4, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx + 88, cy - 44, '刻薄刺痛', '#ffedd5', '#c2410c', 12);
    drawStamp(ctx, cx - 64, cy - 46, '腐蚀刻薄', '#EA580C', p3, -0.11);
  },

  'nonsense'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    drawPerson(ctx, cx - 108, cy + 20, 0.9, '#475569', { rightArm: -0.4 });
    const syms = ['@', '?', '#', '§', '!', '%'];
    syms.forEach((s, i) => {
      const prog = clamp01(p2 * 1.3 - i * 0.1);
      const sx = lerp(cx - 72, cx + 92, prog);
      const sy = cy - 34 + Math.sin(prog * 8 + i) * 26;
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(prog * 4 + i);
      ctx.globalAlpha = 1 - prog * 0.75;
      ctx.fillStyle = '#64748b'; ctx.font = '800 18px Inter, sans-serif'; ctx.fillText(s, 0, 0);
      ctx.restore();
    });
    rrect(ctx, cx + 76, cy - 8, 56, 56, 6, '#f1f5f9', '#94a3b8', 2.5);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 94, cy + 4); ctx.lineTo(cx + 94, cy + 38);
    ctx.moveTo(cx + 114, cy + 4); ctx.lineTo(cx + 114, cy + 38); ctx.stroke();
    drawStamp(ctx, cx + 6, cy + 40, '无稽废话', '#94A3B8', p3, -0.10);
  },

  'retinue'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 152, cy + 38, 304, 16, 6, '#fef3c7', '#b45309', 2);
    const leadX = lerp(cx - 24, cx + 96, p2);
    drawPerson(ctx, leadX, cy + 8, 1.08, '#92400e', { headFill: '#fde68a', rightArm: -0.3 });
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.moveTo(leadX - 14, cy - 42); ctx.lineTo(leadX - 10, cy - 56); ctx.lineTo(leadX, cy - 46);
    ctx.lineTo(leadX + 10, cy - 56); ctx.lineTo(leadX + 14, cy - 42); ctx.closePath(); ctx.fill();
    for (let i = 1; i <= 4; i++) {
      const fx = leadX - i * 44;
      const bob = Math.abs(Math.sin(t * 14 + i)) * 5 * p2;
      drawPerson(ctx, fx, cy + 16 - bob, 0.76, '#475569', { headFill: '#e2e8f0' });
    }
    drawStamp(ctx, cx - 54, cy - 52, '随行侍从', '#B45309', p3, -0.10);
  },

  'eavesdrop'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 134, cy - 38, 128, 86, 4, '#eef2ff', '#4f46e5', 2.5);
    ctx.fillStyle = '#312e81';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy - 34); ctx.lineTo(cx - 70, cy - 82); ctx.lineTo(cx + 38, cy - 34); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 96, cy - 16, 46, 36, 4, '#fef08a', '#6366f1', 2);
    const sx = lerp(cx + 112, cx + 32, p2);
    drawPerson(ctx, sx, cy + 16, 0.92, '#1e1b4b', { leftArm: -1.1 });
    ctx.strokeStyle = '#6366f1'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath(); ctx.arc(cx - 48, cy, 24 + i * 22 * p2, -0.4, 0.4); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath(); ctx.arc(cx + 26, cy - 30 + ((t * 70) % 58), 3.5, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 68, cy - 52, '屋檐偷听', '#4F46E5', p3, -0.10);
  },

  'traverse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = '#bae6fd';
    ctx.beginPath(); ctx.moveTo(cx - 42, cy - 84); ctx.quadraticCurveTo(cx - 12, cy, cx - 34, cy + 62);
    ctx.lineTo(cx + 36, cy + 62); ctx.quadraticCurveTo(cx + 56, cy, cx + 28, cy - 84); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 152, cy - 10, 114, 22, 4, '#cbd5e1', '#475569', 2);
    rrect(ctx, cx + 38, cy - 10, 114, 22, 4, '#cbd5e1', '#475569', 2);
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 44, cy - 8); ctx.lineTo(cx + 44, cy - 8); ctx.stroke();
    const rx = lerp(cx - 128, cx + 124, p2);
    drawArrow(ctx, cx - 130, cy - 38, rx, cy - 38, '#0284c7', 3.5, 11);
    rrect(ctx, rx - 16, cy - 26, 32, 18, 6, '#0369a1', '#0c4a6e', 2);
    drawStamp(ctx, cx, cy + 42, '横穿跨越', '#0284C7', p3, -0.09);
  },

  'ennoble'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    if (p2 > 0.3) {
      const g = ctx.createRadialGradient(cx, cy - 10, 8, cx, cy - 10, 74 * p2);
      g.addColorStop(0, 'rgba(251,191,36,0.55)'); g.addColorStop(1, 'rgba(251,191,36,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 10, 74 * p2, 0, Math.PI * 2); ctx.fill();
    }
    rrect(ctx, cx - 64, cy + 36, 128, 18, 6, '#fef3c7', '#b45309', 2);
    drawPerson(ctx, cx, cy + 8, 1.05, p2 > 0.5 ? '#b45309' : '#475569', { headFill: p2 > 0.5 ? '#fde68a' : '#e2e8f0' });
    const crownY = lerp(cy - 88, cy - 42, p2);
    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 18, crownY); ctx.lineTo(cx - 14, crownY - 16); ctx.lineTo(cx - 4, crownY - 6);
    ctx.lineTo(cx, crownY - 19); ctx.lineTo(cx + 4, crownY - 6); ctx.lineTo(cx + 14, crownY - 16);
    ctx.lineTo(cx + 18, crownY); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawSparkle(ctx, cx - 52, cy - 36, 11 * p2, '#f59e0b', t * 3);
    drawSparkle(ctx, cx + 52, cy - 36, 11 * p2, '#f59e0b', -t * 3);
    drawStamp(ctx, cx + 76, cy + 34, '赋予尊贵', '#D97706', p3, -0.10);
  },

  'maneuver'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const obs = [[cx - 52, cy - 16], [cx + 8, cy + 16], [cx + 68, cy - 18]];
    obs.forEach(([ox, oy]) => {
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(ox, oy, 13 * p1, 0, Math.PI * 2); ctx.fill();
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
    ctx.fillStyle = '#2563eb'; ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-12, -9); ctx.lineTo(-7, 0); ctx.lineTo(-12, 9); ctx.closePath(); ctx.fill();
    ctx.restore();
    drawStamp(ctx, cx, cy + 46, '巧妙操纵', '#2563EB', p3, -0.09);
  },

  'minatory'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 148, cy - 84, 296, 138, 12, '#450a0a', '#991b1b', 2.5);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.moveTo(cx - 110, cy - 52); ctx.lineTo(cx - 48, cy - 34); ctx.lineTo(cx - 102, cy - 18); ctx.closePath(); ctx.fill();
    const loom = lerp(0.55, 1.15, p2);
    ctx.save(); ctx.translate(cx + 38, cy - 22); ctx.scale(loom, loom);
    ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fef2f2'; ctx.font = '900 28px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', 0, 10);
    ctx.restore();
    const shake = p2 * Math.sin(t * 40) * 3;
    rrect(ctx, cx - 108 + shake, cy + 4, 34, 44, 4, '#cbd5e1', '#475569', 2);
    drawArrow(ctx, cx + 10, cy - 14, cx - 64, cy + 16, '#f87171', 3.5, 11);
    drawStamp(ctx, cx + 64, cy + 36, '威胁凶兆', '#991B1B', p3, -0.11);
  },

  'haven'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      for (let x = -148; x <= -34; x += 12) {
        const y = cy - 16 + i * 24 + Math.sin(x * 0.12 + t * 12 + i) * 7;
        if (x === -148) ctx.moveTo(cx + x, y); else ctx.lineTo(cx + x, y);
      }
      ctx.stroke();
    }
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx + 52, cy + 6, 74, Math.PI * 0.75, Math.PI * 1.48); ctx.stroke();
    ctx.fillStyle = '#e0f2fe'; ctx.beginPath(); ctx.arc(cx + 56, cy + 10, 62, 0, Math.PI * 2); ctx.fill();
    const bx = lerp(cx - 88, cx + 56, p2);
    const by = cy + 16 + Math.sin(t * 4) * (1 - p2 * 0.75) * 6;
    ctx.fillStyle = '#0284c7'; ctx.beginPath(); ctx.moveTo(bx - 22, by); ctx.lineTo(bx + 22, by); ctx.lineTo(bx + 14, by + 12); ctx.lineTo(bx - 14, by + 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(bx, by - 28); ctx.lineTo(bx + 18, by - 2); ctx.lineTo(bx, by - 2); ctx.closePath(); ctx.fill();
    drawSparkle(ctx, cx + 106, cy - 36, 11 * p1, '#f59e0b', t * 2);
    drawStamp(ctx, cx - 58, cy - 52, '安全港湾', '#0EA5E9', p3, -0.09);
  },

  'ironclad'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 34, cy - 64, 118, 112, 10, '#64748b', '#1e293b', 4);
    ctx.fillStyle = '#cbd5e1';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      ctx.beginPath(); ctx.arc(cx - 18 + c * 42, cy - 46 + r * 38, 4, 0, Math.PI * 2); ctx.fill();
    }
    for (let i = 0; i < 3; i++) {
      const hit = clamp01(p2 * 1.4 - i * 0.2);
      const ax = hit < 0.55 ? lerp(cx - 150, cx - 40, hit / 0.55) : lerp(cx - 40, cx - 110, (hit - 0.55) / 0.45);
      const ay = cy - 36 + i * 32 + (hit >= 0.55 ? (hit - 0.55) * 65 : 0);
      drawArrow(ctx, ax - 24, ay, ax, ay, '#dc2626', 3, 8);
      if (hit >= 0.5 && hit <= 0.75) drawSparkle(ctx, cx - 36, cy - 36 + i * 32, 10, '#fbbf24', t * 6);
    }
    drawStamp(ctx, cx + 24, cy + 36, '铜墙铁壁', '#475569', p3, -0.10);
  },

  'indigenous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 128, cy + 4, 256, 48, 12, '#fef3c7', '#92400e', 2.5);
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3.5;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx, cy + 6);
      ctx.quadraticCurveTo(cx + i * 16, cy + 26, cx + i * 38 * p2, cy + 6 + 38 * p2); ctx.stroke();
    }
    ctx.strokeStyle = '#15803d'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, cy + 8); ctx.lineTo(cx, cy - 46 * p1); ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.arc(cx, cy - 54, 28 * p1, 0, Math.PI * 2);
    ctx.arc(cx - 24, cy - 38, 20 * p1, 0, Math.PI * 2); ctx.arc(cx + 24, cy - 38, 20 * p1, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 86, cy - 48, '深扎故土', '#dcfce7', '#166534', 11);
    drawStamp(ctx, cx + 76, cy - 42, '本土原生', '#15803D', p3, -0.10);
  },

  'ream'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    drawPerson(ctx, cx - 102, cy + 16, 1.05, '#991b1b', { headFill: '#fca5a5', rightArm: -0.25 });
    ctx.fillStyle = `rgba(239,68,68,${0.25 * p2})`;
    ctx.beginPath(); ctx.moveTo(cx - 82, cy - 18); ctx.lineTo(cx + 68 * p2, cy - 68); ctx.lineTo(cx + 68 * p2, cy + 32); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#dc2626'; ctx.font = '900 24px Inter, sans-serif';
    for (let i = 0; i < 3; i++) {
      const ex = lerp(cx - 64, cx + 28 + i * 18, p2);
      ctx.fillText('!', ex, cy - 22 + (i - 1) * 20);
    }
    const recoil = lerp(0, 22, p2);
    ctx.save(); ctx.translate(cx + 84 + recoil, cy + 20); ctx.rotate(0.22 * p2);
    drawPerson(ctx, 0, 0, 0.88, '#475569', { leftArm: -1.0, rightArm: -1.0 });
    ctx.restore();
    drawStamp(ctx, cx, cy + 44, '狠狠训斥', '#EF4444', p3, -0.10);
  },

  'humility'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 128, cy - 12, 64, 62, 6, '#e2e8f0', '#94a3b8', 2);
    ctx.fillStyle = '#64748b'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('虚名高台', cx - 96, cy + 24);
    const px = lerp(cx - 96, cx - 14, p2), py = lerp(cy - 44, cy + 16, p2);
    drawPerson(ctx, px, py, 0.92, '#0f766e', { leftArm: 0.7, rightArm: 0.7 });
    const bend = lerp(0, 56, p2);
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 82, cy + 48);
    ctx.quadraticCurveTo(cx + 82, cy - 38, cx + 82 - bend, cy - 42 + bend * 0.6); ctx.stroke();
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.ellipse(cx + 82 - bend, cy - 42 + bend * 0.6, 14, 7, 0.6, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 48, cy + 42, '谦卑内敛', '#14B8A6', p3, -0.09);
  },

  'sulk'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 135, cy - 72); ctx.lineTo(cx - 135, cy + 48); ctx.lineTo(cx + 135, cy + 48); ctx.stroke();
    const px = lerp(cx, cx - 84, p2);
    drawPerson(ctx, px, cy + 14, 0.95, '#312e81', { headFill: '#c7d2fe', leftArm: 1.2, rightArm: -1.2 });
    ctx.save(); ctx.globalAlpha = p2;
    ctx.fillStyle = '#6366f1';
    ctx.beginPath(); ctx.arc(px - 14, cy - 52, 15, 0, Math.PI * 2); ctx.arc(px + 4, cy - 58, 19, 0, Math.PI * 2); ctx.arc(px + 22, cy - 52, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(px + 4, cy - 40); ctx.lineTo(px - 2, cy - 28); ctx.lineTo(px + 6, cy - 24); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx + 56, cy - 26, '闷声赌气...', '#e0e7ff', '#3730a3', 12);
    drawStamp(ctx, cx + 58, cy + 36, '独自生闷气', '#6366F1', p3, -0.10);
  },

  'conservatory'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.fillStyle = 'rgba(209,250,229,0.45)'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 92, Math.PI, 0); ctx.lineTo(cx + 92, cy + 48); ctx.lineTo(cx - 92, cy + 48); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(5,150,105,0.45)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx, cy - 80); ctx.lineTo(cx, cy + 48);
    ctx.moveTo(cx - 92, cy + 12); ctx.lineTo(cx + 92, cy + 12); ctx.stroke();
    const grow = lerp(8, 42, p2);
    ctx.strokeStyle = '#15803d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 44, cy + 44); ctx.lineTo(cx - 44, cy + 44 - grow); ctx.stroke();
    ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.ellipse(cx - 56, cy + 40 - grow, 14, 8, -0.4, 0, Math.PI * 2);
    ctx.ellipse(cx - 32, cy + 40 - grow, 14, 8, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0f766e'; ctx.font = '800 28px Georgia, serif';
    ctx.fillText('♪', cx + 28, cy + 28 - 24 * p2); ctx.fillText('♫', cx + 52, cy + 12 - 18 * p2);
    drawStamp(ctx, cx, cy + 46, '温室艺苑', '#10B981', p3, -0.08);
  },

  'arrest'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const move = p2 < 0.45 ? p2 / 0.45 : 1;
    const gx = lerp(cx - 118, cx - 22, move);
    const rot = move * 4.5;
    drawGear(ctx, gx, cy - 4, 34, 8, rot, '#bfdbfe', '#1e40af');
    const barY = lerp(cy - 88, cy - 48, clamp01((p2 - 0.3) / 0.35));
    rrect(ctx, cx + 26, barY, 72, 72, 14, '#1e40af', '#1e3a8a', 3);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('STOP', cx + 62, barY + 42);
    if (p2 > 0.48) {
      drawSparkle(ctx, cx + 18, cy - 8, 14, '#ef4444', 0);
      drawTag(ctx, cx - 64, cy - 58, '瞬间定格', '#dbeafe', '#1e40af', 11);
    }
    drawStamp(ctx, cx + 48, cy + 46, '骤然停住', '#1E40AF', p3, -0.10);
  },

  'gear'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    const g2x = lerp(cx + 96, cx + 44, p2);
    const rot1 = t * 3.2;
    const rot2 = p2 > 0.65 ? -rot1 * (10 / 7) + 0.32 : 0.1;
    drawGear(ctx, cx - 44, cy - 6, 48, 10, rot1, '#99f6e4', '#0f766e');
    drawGear(ctx, g2x, cy - 6, 35, 7, rot2, '#fde68a', '#b45309');
    if (p2 < 0.7) drawArrow(ctx, cx + 128, cy - 6, g2x + 42, cy - 6, '#0f766e', 3, 9);
    if (p2 > 0.7) drawSparkle(ctx, cx + 4, cy - 42, 12, '#14b8a6', t * 3);
    drawTag(ctx, cx, cy - 66, p2 > 0.7 ? '精准咬合' : '调档对齐', '#ccfbf1', '#0f766e', 12);
    drawStamp(ctx, cx, cy + 48, '调档配合', '#0F766E', p3, -0.09);
  },

  'scurvy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    drawPerson(ctx, cx - 76, cy + 16, 0.92, '#475569', { headFill: '#e2e8f0' });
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
    rrect(ctx, cx + 38, cy + 8, 76, 40, 6, '#fef3c7', '#d97706', 2.5);
    drawPerson(ctx, cx + 76, cy - 22, 0.85, '#b45309', { leftArm: -0.9, rightArm: -0.9 });
    drawSparkle(ctx, cx + 76, cy - 66, 13 * p1, '#f59e0b', t * 2);
    drawPerson(ctx, cx - 84, cy + 16, 0.92, '#581c87', { headFill: '#e9d5ff' });
    ctx.strokeStyle = '#9333ea'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]);
    drawArrow(ctx, cx - 58, cy - 12, lerp(cx - 58, cx + 36, p2), cy - 26, '#9333ea', 3, 10);
    ctx.setLineDash([]);
    if (p2 > 0.4) drawTag(ctx, cx - 84, cy - 52, '不公引妒!', '#f3e8ff', '#7e22ce', 12);
    drawStamp(ctx, cx, cy + 44, '招怨引妒', '#9333EA', p3, -0.10);
  },

  'denude'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 24, cy + 48); ctx.lineTo(cx - 24, cy - 28);
    ctx.moveTo(cx - 24, cy - 6); ctx.lineTo(cx - 56, cy - 34);
    ctx.moveTo(cx - 24, cy - 12); ctx.lineTo(cx + 12, cy - 38); ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const lx = cx - 64 + i * 16 + p2 * (95 + i * 14);
      const ly = cy - 42 + (i % 3) * 14 + p2 * 38;
      ctx.save(); ctx.globalAlpha = 1 - p2 * 0.85;
      ctx.fillStyle = i % 2 === 0 ? '#22c55e' : '#16a34a';
      ctx.beginPath(); ctx.ellipse(lx, ly, 16, 10, p2 * 2 + i, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 142, cy - 32); ctx.lineTo(cx - 88 + p2 * 60, cy - 32); ctx.stroke();
    drawStamp(ctx, cx + 68, cy + 36, '剥光赤裸', '#D97706', p3, -0.10);
  },

  'shallow'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 1.0));
    rrect(ctx, cx - 142, cy - 44, 114, 96, 6, '#0c4a6e', '#0369a1', 2.5);
    ctx.fillStyle = '#bae6fd'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('深邃 100m', cx - 85, cy + 6);
    rrect(ctx, cx + 16, cy - 44, 126, 96, 6, '#e2e8f0', '#64748b', 2.5);
    const depth = lerp(66, 18, p2);
    rrect(ctx, cx + 18, cy - 42, 122, depth, 4, '#7dd3fc', null, 0);
    rrect(ctx, cx + 18, cy - 42 + depth, 122, 92 - depth, 4, '#d6d3d1', '#78716c', 1.5);
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(cx + 79, cy - 42 + depth - 6, 6, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx + 79, cy - 62, '一眼见底', '#e0f2fe', '#0284c7', 12);
    drawStamp(ctx, cx + 76, cy + 32, '浅薄浮表', '#38BDF8', p3, -0.10);
  }
});

// --- Bespoke Scenes 251-300 ---
Object.assign(SCENES, {
  'immemorial'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    // Ancient timeline stretching back into prehistoric mist
    ctx.save();
    ctx.strokeStyle = '#C4B5FD'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 44); ctx.lineTo(cx + 150 * p1, cy + 44); ctx.stroke();
    ctx.setLineDash([]);
    // Mist veil on the far left (beyond memory)
    const mistG = ctx.createLinearGradient(cx - 155, cy, cx - 20, cy);
    mistG.addColorStop(0, 'rgba(139,92,246,0.28)'); mistG.addColorStop(1, 'rgba(139,92,246,0)');
    rrect(ctx, cx - 155, cy - 78, 135, 118, 12, mistG, null, 0);
    // Ammonite fossil spiral emerging in ancient mist
    ctx.save(); ctx.translate(cx - 102, cy - 10); ctx.globalAlpha = 0.35 + 0.55 * p2;
    ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 2; ctx.beginPath();
    for (let a = 0; a < Math.PI * 4.5 * p1; a += 0.15) {
      const r = 2 + a * 1.9; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.stroke(); ctx.restore();
    // Giant stone hourglass centered slightly right, sand draining past memory boundary
    const hx = cx + 18, hy = cy - 14;
    rrect(ctx, hx - 34, hy - 54, 68, 8, 3, '#6D28D9', '#4C1D95', 1.5);
    rrect(ctx, hx - 34, hy + 46, 68, 8, 3, '#6D28D9', '#4C1D95', 1.5);
    ctx.strokeStyle = '#8B5CF6'; ctx.lineWidth = 2; ctx.fillStyle = 'rgba(237,233,254,0.55)';
    ctx.beginPath(); ctx.moveTo(hx - 26, hy - 46); ctx.lineTo(hx + 26, hy - 46); ctx.lineTo(hx + 4, hy);
    ctx.lineTo(hx + 26, hy + 46); ctx.lineTo(hx - 26, hy + 46); ctx.lineTo(hx - 4, hy); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Flowing golden-violet sand
    const sandTop = lerp(34, 6, p2), sandBot = lerp(6, 36, p2);
    ctx.fillStyle = '#A78BFA';
    ctx.beginPath(); ctx.moveTo(hx - sandTop * 0.65, hy - sandTop); ctx.lineTo(hx + sandTop * 0.65, hy - sandTop); ctx.lineTo(hx, hy - 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hx - sandBot * 0.68, hy + 45); ctx.lineTo(hx + sandBot * 0.68, hy + 45); ctx.lineTo(hx, hy + 45 - sandBot * 0.9); ctx.closePath(); ctx.fill();
    if (p2 > 0.05 && p2 < 0.98) { ctx.strokeStyle = '#8B5CF6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx, hy + 44); ctx.stroke(); }
    // Backward arrow into antiquity
    drawArrow(ctx, cx + 115, cy + 44, cx - 45 - 65 * p2, cy + 44, '#7C3AED', 2.2, 8);
    drawTag(ctx, cx + 112, cy - 54, '记忆起点', '#EDE9FE', '#5B21B6', 11);
    drawTag(ctx, cx - 102, cy - 60, '太古洪荒', '#7C3AED', '#FFFFFF', 11);
    if (p3 > 0) drawStamp(ctx, cx + 88, cy + 16, '远古无从记忆', '#6D28D9', p3, -0.09);
    ctx.restore();
  },

  'truce'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two opposing figures on left and right
    drawPerson(ctx, cx - 110, cy + 10, 0.95 * p1, '#DC2626', {});
    drawPerson(ctx, cx + 110, cy + 10, 0.95 * p1, '#0284C7', {});
    // Crossed swords that lower down as p2 progresses
    const swAng = lerp(0.55, 1.42, p2);
    for (const dir of [-1, 1]) {
      ctx.save(); ctx.translate(cx + dir * 72, cy + 18); ctx.rotate(dir * swAng);
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-dir * 52, -48); ctx.stroke();
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-dir * 8, -16); ctx.lineTo(dir * 8, 2); ctx.stroke();
      ctx.restore();
    }
    // White truce flag rising in the center
    const flagY = lerp(cy + 42, cy - 62, p2);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy + 44); ctx.lineTo(cx, flagY); ctx.stroke();
    if (p2 > 0.1) {
      const fw = 52 * p2, wave = Math.sin(t * 14) * 3;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, flagY);
      ctx.quadraticCurveTo(cx + fw * 0.5, flagY - 6 + wave, cx + fw, flagY + wave);
      ctx.lineTo(cx + fw, flagY + 28 + wave);
      ctx.quadraticCurveTo(cx + fw * 0.5, flagY + 22 + wave, cx, flagY + 28);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Parchment truce treaty unfurling at bottom center
    const pw = 110 * p2;
    if (pw > 8) {
      rrect(ctx, cx - pw * 0.5, cy + 12, pw, 32, 5, '#FEF3C7', '#D97706', 1.6);
      ctx.fillStyle = '#0EA5E9'; ctx.beginPath(); ctx.arc(cx, cy + 28, 6 * p2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 108, cy - 58, '战火对峙', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 108, cy - 58, '停火握手', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 12, '立约暂止干戈', '#0284C7', p3, -0.06);
    ctx.restore();
  },

  'secluded'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left side: noisy city skyline + jagged sound arcs
    const bldgs = [[-148, 42, 20], [-124, 62, 22], [-98, 48, 20]];
    bldgs.forEach(([bx, bh, bw]) => rrect(ctx, cx + bx, cy + 48 - bh * p1, bw, bh * p1, 2, '#94A3B8', '#64748B', 1.2));
    ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(cx - 78, cy - 10, 12 + i * 9, -0.6, 0.6); ctx.stroke();
    }
    // Center: tall stone garden wall rising to block noise
    const wallH = 112 * p2;
    rrect(ctx, cx - 22, cy + 50 - wallH, 24, wallH, 4, '#475569', '#334155', 1.8);
    // Ivy leaves clinging to the wall
    if (p2 > 0.3) {
      ctx.fillStyle = '#10B981';
      for (let i = 0; i < 5; i++) {
        ctx.beginPath(); ctx.ellipse(cx - 8 + (i % 2) * 8, cy + 36 - i * 20, 6, 3.5, 0.4, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Right side: tranquil pine forest + secluded cabin with warm glowing window
    const trees = [[42, 34], [126, 40], [148, 28]];
    trees.forEach(([tx, th]) => {
      ctx.fillStyle = '#059669'; ctx.beginPath();
      ctx.moveTo(cx + tx, cy + 48 - th * p1); ctx.lineTo(cx + tx - 14, cy + 48); ctx.lineTo(cx + tx + 14, cy + 48); ctx.closePath(); ctx.fill();
    });
    rrect(ctx, cx + 56, cy + 8, 56, 40, 3, '#FEF3C7', '#92400E', 1.8);
    ctx.fillStyle = '#047857'; ctx.beginPath();
    ctx.moveTo(cx + 48, cy + 10); ctx.lineTo(cx + 84, cy - 22); ctx.lineTo(cx + 120, cy + 10); ctx.closePath(); ctx.fill();
    rrect(ctx, cx + 76, cy + 20, 16, 16, 2, '#FBBF24', '#B45309', 1.2);
    if (p2 > 0.5) drawSparkle(ctx, cx + 104, cy - 32, 6, '#34D399', t * 3);
    drawTag(ctx, cx - 112, cy - 66, '闹市喧嚣', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 88, cy - 66, '幽林秘境', '#D1FAE5', '#065F46', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy - 28, '闭门隔绝尘嚣', '#059669', p3, 0.07);
    ctx.restore();
  },

  'dependable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Choppy sea waves across upper middle
    ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.4; ctx.beginPath();
    for (let x = -155; x <= 155; x += 6) {
      const y = cy - 34 + Math.sin(x * 0.06 + t * 8) * lerp(8, 3, p2);
      x === -155 ? ctx.moveTo(cx + x, y) : ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    // Boat rocking less and less as anchor locks onto seabed
    const rock = Math.sin(t * 10) * lerp(0.28, 0.02, p2);
    ctx.save(); ctx.translate(cx, cy - 42); ctx.rotate(rock);
    ctx.fillStyle = '#1D4ED8'; ctx.beginPath();
    ctx.moveTo(-36, -6); ctx.lineTo(36, -6); ctx.lineTo(24, 10); ctx.lineTo(-24, 10); ctx.closePath(); ctx.fill();
    rrect(ctx, -14, -20, 28, 14, 3, '#DBEAFE', '#1E40AF', 1.5);
    ctx.restore();
    // Seabed bedrock
    rrect(ctx, cx - 155, cy + 44, 310, 18, 4, '#CBD5E1', '#64748B', 1.4);
    // Heavy iron anchor dropping down and locking into bedrock
    const ay = lerp(cy - 18, cy + 32, p2);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.6; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 32); ctx.lineTo(cx, ay - 14); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, ay - 14); ctx.lineTo(cx, ay + 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 12, ay - 6); ctx.lineTo(cx + 12, ay - 6); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, ay - 2, 18, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
    // Stability glow ring when anchored
    if (p2 > 0.7) { drawSparkle(ctx, cx - 32, cy + 28, 6, '#2563EB', t * 2); drawSparkle(ctx, cx + 32, cy + 28, 6, '#2563EB', -t * 2); }
    drawTag(ctx, cx - 110, cy - 68, '风浪飘摇', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 106, cy + 18, '稳若磐石', '#DBEAFE', '#1E40AF', 11);
    if (p3 > 0) drawStamp(ctx, cx + 82, cy - 34, '稳重值得托付', '#1D4ED8', p3, -0.07);
    ctx.restore();
  },

  'coagulate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Petri dish / vessel ring
    ctx.fillStyle = '#FEF2F2'; ctx.strokeStyle = '#FCA5A5'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(cx, cy, 138 * p1, 64 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Scattered red liquid particles converging into a dense fibrin clot
    const pts = [
      [-105, -28], [-88, 22], [-64, -36], [-45, 34], [-96, 2],
      [104, -22], [86, 28], [62, -32], [44, 30], [95, 4],
      [-28, -42], [26, -38], [-18, 40], [22, 36]
    ];
    const cur = pts.map(([ox, oy], i) => {
      const tx = Math.cos(i * 1.1) * 18, ty = Math.sin(i * 1.1) * 14;
      return [cx + lerp(ox, tx, p2), cy + lerp(oy, ty, p2)];
    });
    // Fibrin web strands pulling droplets together
    if (p2 > 0.15) {
      ctx.strokeStyle = `rgba(185,28,28,${0.25 + 0.6 * p2})`; ctx.lineWidth = 1.6;
      for (let i = 0; i < cur.length; i++) {
        const [x1, y1] = cur[i], [x2, y2] = cur[(i + 3) % cur.length];
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
    }
    // Particles + coalesced clot core
    cur.forEach(([x, y]) => {
      ctx.fillStyle = p2 > 0.65 ? '#991B1B' : '#EF4444';
      ctx.beginPath(); ctx.arc(x, y, lerp(6.5, 8.5, p2), 0, Math.PI * 2); ctx.fill();
    });
    if (p2 > 0.45) {
      ctx.fillStyle = `rgba(127,29,29,${(p2 - 0.45) * 1.4})`;
      ctx.beginPath(); ctx.ellipse(cx, cy, 26 * p2, 20 * p2, 0.2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 112, cy - 68, '散漫流动', '#FEE2E2', '#DC2626', 11);
    drawTag(ctx, cx + 112, cy - 68, '聚拢凝块', '#991B1B', '#FFFFFF', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '微粒聚拢凝结', '#B91C1C', p3, -0.05);
    ctx.restore();
  },

  'castigate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Faulty target block on the right
    const shake = p2 > 0.55 && p2 < 0.9 ? Math.sin(t * 70) * 4 : 0;
    rrect(ctx, cx + 38 + shake, cy - 12, 76, 56, 8, '#FEE2E2', '#991B1B', 2.2);
    drawTag(ctx, cx + 76 + shake, cy + 16, '过错失职', '#991B1B', '#FFFFFF', 11);
    // Heavy judge gavel swinging down from top-left
    const swing = lerp(-1.05, 0.18, p2);
    ctx.save(); ctx.translate(cx - 58, cy + 28); ctx.rotate(swing);
    rrect(ctx, -6, -78, 12, 78, 4, '#78350F', '#451A03', 1.4);
    rrect(ctx, -28, -94, 56, 24, 6, '#B91C1C', '#7F1D1D', 2);
    ctx.restore();
    // Impact shockwave bolts when gavel lands
    if (p2 > 0.55) {
      const imp = (p2 - 0.55) / 0.45;
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.6;
      for (let i = -2; i <= 2; i++) {
        const ang = i * 0.35;
        ctx.beginPath();
        ctx.moveTo(cx + 12, cy - 16);
        ctx.lineTo(cx + 12 + Math.cos(ang) * (24 + 28 * imp), cy - 16 + Math.sin(ang) * (24 + 28 * imp));
        ctx.stroke();
      }
    }
    // Podium base on left
    rrect(ctx, cx - 128, cy + 28, 108, 22, 4, '#334155', '#1E293B', 1.6);
    drawTag(ctx, cx - 96, cy - 68, '公开严惩', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx - 18, cy + 44, '重锤严厉谴责', '#B91C1C', p3, -0.07);
    ctx.restore();
  },

  'allay'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Background calm horizon frame
    rrect(ctx, cx - 150, cy - 58, 300, 106, 12, '#F0FDFA', '#99F6E4', 1.6);
    // Jagged red anxiety wave gradually damped into smooth teal wave as soothing sweep passes
    const sweepX = lerp(cx - 142, cx + 142, p2);
    ctx.lineWidth = 3; ctx.beginPath();
    for (let x = cx - 140; x <= cx + 140; x += 4) {
      const calmed = clamp01((sweepX - x) / 48);
      const amp = lerp(34, 4, calmed) * p1;
      const freq = lerp(0.18, 0.05, calmed);
      const y = cy - 4 + Math.sin(x * freq + t * 8) * amp;
      x === cx - 140 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    const wg = ctx.createLinearGradient(cx - 140, cy, cx + 140, cy);
    wg.addColorStop(0, '#0D9488');
    wg.addColorStop(clamp01(p2), '#14B8A6');
    wg.addColorStop(clamp01(p2 + 0.08), '#EF4444');
    wg.addColorStop(1, '#EF4444');
    ctx.strokeStyle = wg; ctx.stroke();
    // Soothing teal breeze/wave cursor
    ctx.fillStyle = 'rgba(20,184,166,0.22)';
    ctx.beginPath(); ctx.arc(sweepX, cy - 4, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sweepX, cy - 48); ctx.lineTo(sweepX, cy + 40); ctx.stroke();
    drawTag(ctx, cx - 105, cy - 72, '焦灼剧痛', '#FEE2E2', '#DC2626', 11);
    drawTag(ctx, cx + 105, cy - 72, '平静缓和', '#CCFBF1', '#0F766E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '柔波抚平焦虑', '#0F766E', p3, 0.05);
    ctx.restore();
  },

  'misdemeanor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central courtroom balance scale pillar
    rrect(ctx, cx - 28, cy + 40, 56, 10, 4, '#64748B', '#334155', 1.4);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy + 40); ctx.lineTo(cx, cy - 48 * p1); ctx.stroke();
    // Beam tilts only slightly (minor offense, not heavy felony)
    const tilt = lerp(0, 0.14, p2);
    ctx.save(); ctx.translate(cx, cy - 42); ctx.rotate(tilt);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(-98, 0); ctx.lineTo(98, 0); ctx.stroke();
    // Left pan (empty baseline law)
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-98, 0); ctx.lineTo(-114, 38); ctx.moveTo(-98, 0); ctx.lineTo(-82, 38); ctx.stroke();
    rrect(ctx, -120, 38, 44, 9, 4, '#E2E8F0', '#64748B', 1.4);
    // Right pan (small amber misdemeanor pebble dropping in)
    ctx.beginPath(); ctx.moveTo(98, 0); ctx.lineTo(82, 38); ctx.moveTo(98, 0); ctx.lineTo(114, 38); ctx.stroke();
    rrect(ctx, 76, 38, 44, 9, 4, '#FEF3C7', '#D97706', 1.4);
    const dropY = lerp(-24, 30, p2);
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(98, dropY, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Citation ticket slip appearing on right
    if (p2 > 0.5) {
      rrect(ctx, cx + 108, cy - 72, 46, 26, 4, '#FEF3C7', '#D97706', 1.5);
      ctx.fillStyle = '#B45309'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('罚单', cx + 131, cy - 55);
    }
    drawTag(ctx, cx - 102, cy - 70, '轻微越界', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 14, '法秤轻度失衡', '#D97706', p3, -0.06);
    ctx.restore();
  },

  'ludicrous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Comically wobbling tiny broken bicycle carrying a giant luxury crown/price tag
    const wobble = Math.sin(t * 16) * 0.16 * p2;
    ctx.save(); ctx.translate(cx - 18, cy + 16); ctx.rotate(wobble);
    // Tiny mismatched wheels
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(-26, 18, 14 * p1, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, 22, 10 * p1, 0, Math.PI * 2); ctx.stroke();
    // Crooked frame
    ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-26, 18); ctx.lineTo(-4, -8); ctx.lineTo(24, 22); ctx.moveTo(-4, -8); ctx.lineTo(14, -18); ctx.stroke();
    // Absurdly oversized top hat perched on handlebars
    rrect(ctx, -22, -52 * p1, 44, 34 * p1, 4, '#831843', '#EC4899', 1.8);
    rrect(ctx, -32, -22, 64, 7, 3, '#BE185D', '#831843', 1.4);
    ctx.restore();
    // Ridiculous "$10,000" price tag popping out on the right
    if (p2 > 0.2) {
      const s = easeBack(seg(t, 0.35, 0.65));
      ctx.save(); ctx.translate(cx + 88, cy - 22); ctx.scale(s, s);
      rrect(ctx, -46, -20, 92, 40, 8, '#FCE7F3', '#DB2777', 2);
      ctx.fillStyle = '#BE185D'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('$10,000!', 0, 6);
      ctx.restore();
      // Bouncing laughter arcs
      ctx.fillStyle = '#EC4899'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('HA!', cx - 108, cy - 36 - Math.sin(t * 14) * 5);
      ctx.fillText('HAHA!', cx + 96, cy - 58 + Math.cos(t * 14) * 5);
    }
    drawTag(ctx, cx - 106, cy + 44, '荒唐可笑', '#FCE7F3', '#BE185D', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy + 36, '离谱如演闹剧', '#DB2777', p3, 0.08);
    ctx.restore();
  },

  'scrutable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Parchment manuscript sheet
    rrect(ctx, cx - 118, cy - 58, 176, 108, 8, '#F8FAFC', '#94A3B8', 1.8);
    // Magnifying glass gliding across the manuscript
    const lx = lerp(cx - 86, cx + 16, p2), ly = cy - 4;
    // Blurred cipher squiggles outside lens
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
    for (let r = 0; r < 4; r++) {
      const y = cy - 34 + r * 22;
      ctx.beginPath();
      for (let x = cx - 98; x <= cx + 38; x += 8) {
        const dy = Math.sin(x * 0.3 + r) * 4;
        x === cx - 98 ? ctx.moveTo(x, y + dy) : ctx.lineTo(x, y + dy);
      }
      ctx.stroke();
    }
    // Clipped lens interior: crisp cyan decoded lines
    ctx.save();
    ctx.beginPath(); ctx.arc(lx, ly, 34 * p1, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#ECFEFF'; ctx.fillRect(lx - 40, ly - 40, 80, 80);
    ctx.strokeStyle = '#0891B2'; ctx.lineWidth = 2.6;
    for (let r = 0; r < 4; r++) {
      const y = cy - 34 + r * 22;
      ctx.beginPath(); ctx.moveTo(cx - 98, y); ctx.lineTo(cx + 38, y); ctx.stroke();
    }
    ctx.restore();
    // Magnifying glass rim & handle
    ctx.strokeStyle = '#06B6D4'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(lx, ly, 34 * p1, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lx + 24, ly + 24); ctx.lineTo(lx + 46, ly + 46); ctx.stroke();
    // Comprehension lightbulb lighting up on the right
    drawLightbulb(ctx, cx + 114, cy - 18, 0.95, p2);
    drawTag(ctx, cx - 102, cy - 72, '细察纹理', '#CFFAFE', '#0E7490', 11);
    if (p3 > 0) drawStamp(ctx, cx + 82, cy + 40, '细察即可读懂', '#0891B2', p3, -0.06);
    ctx.restore();
  },

  'vessel'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central hollow urn/container icon linking both meanings
    rrect(ctx, cx - 22, cy - 68, 44, 24, 6, '#E0F2FE', '#0284C7', 1.6);
    ctx.fillStyle = '#0369A1'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('盛载之器', cx, cy - 52);
    drawArrow(ctx, cx - 18, cy - 42, cx - 64, cy - 22, '#DC2626', 2, 7);
    drawArrow(ctx, cx + 18, cy - 42, cx + 64, cy - 22, '#0284C7', 2, 7);
    // Left half: blood vessel tube with flowing red blood cells
    rrect(ctx, cx - 150, cy - 16, 122, 40, 18, '#FEE2E2', '#DC2626', 2.4);
    for (let i = 0; i < 4; i++) {
      const bx = cx - 134 + ((i * 30 + t * 90) % 98);
      ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.ellipse(bx, cy + 4 + Math.sin(i + t * 6) * 4, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 90, cy + 42, '血管 / 导管', '#FEE2E2', '#B91C1C', 11);
    // Right half: iron ship gliding across waves
    const sx = cx + 88 + Math.sin(t * 5) * 6 * p2;
    ctx.fillStyle = '#0369A1'; ctx.beginPath();
    ctx.moveTo(sx - 44, cy + 2); ctx.lineTo(sx + 48, cy + 2); ctx.lineTo(sx + 34, cy + 22); ctx.lineTo(sx - 36, cy + 22); ctx.closePath(); ctx.fill();
    rrect(ctx, sx - 20, cy - 16, 36, 18, 3, '#BAE6FD', '#0284C7', 1.5);
    rrect(ctx, sx - 8, cy - 28, 12, 12, 2, '#0EA5E9', '#0369A1', 1.2);
    ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 32, cy + 24); ctx.lineTo(cx + 150, cy + 24); ctx.stroke();
    drawTag(ctx, cx + 90, cy + 42, '船只 / 舰艇', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 4, '盛载之器双义', '#0284C7', p3, -0.05);
    ctx.restore();
  },

  'diversity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Single incoming path from left
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy); ctx.lineTo(cx - 56, cy); ctx.stroke();
    // Five diverging colorful branches fanning out to right
    const branches = [
      { dy: -60, col: '#16A34A', shape: 'circle' },
      { dy: -30, col: '#0EA5E9', shape: 'square' },
      { dy: 0, col: '#F59E0B', shape: 'diamond' },
      { dy: 30, col: '#EC4899', shape: 'tri' },
      { dy: 60, col: '#8B5CF6', shape: 'star' }
    ];
    branches.forEach((b) => {
      const ex = lerp(cx - 56, cx + 108, p2), ey = lerp(cy, cy + b.dy, p2);
      ctx.strokeStyle = b.col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 56, cy);
      ctx.quadraticCurveTo(cx + 12, cy + b.dy * 0.25, ex, ey); ctx.stroke();
      if (p2 > 0.35) {
        const s = (p2 - 0.35) / 0.65;
        ctx.fillStyle = b.col;
        if (b.shape === 'circle') { ctx.beginPath(); ctx.arc(ex + 12, ey, 9 * s, 0, Math.PI * 2); ctx.fill(); }
        else if (b.shape === 'square') { rrect(ctx, ex + 4, ey - 8 * s, 16 * s, 16 * s, 3, b.col, null, 0); }
        else if (b.shape === 'diamond') { ctx.beginPath(); ctx.moveTo(ex + 12, ey - 10 * s); ctx.lineTo(ex + 22, ey); ctx.lineTo(ex + 12, ey + 10 * s); ctx.lineTo(ex + 2, ey); ctx.closePath(); ctx.fill(); }
        else if (b.shape === 'tri') { ctx.beginPath(); ctx.moveTo(ex + 12, ey - 9 * s); ctx.lineTo(ex + 22, ey + 8 * s); ctx.lineTo(ex + 2, ey + 8 * s); ctx.closePath(); ctx.fill(); }
        else { drawSparkle(ctx, ex + 12, ey, 11 * s, b.col, t * 2); }
      }
    });
    drawTag(ctx, cx - 108, cy - 32, '单一路径', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 44, cy - 72, '多元分支', '#DCFCE7', '#15803D', 11);
    if (p3 > 0) drawStamp(ctx, cx - 34, cy + 44, '各向分展多元', '#15803D', p3, -0.06);
    ctx.restore();
  },

  'ravel'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Center woven wool swatch
    rrect(ctx, cx - 34, cy - 34, 68, 68, 8, '#EDE9FE', '#7C3AED', 2.2);
    ctx.strokeStyle = '#A78BFA'; ctx.lineWidth = 1.6;
    for (let i = -20; i <= 20; i += 10) {
      ctx.beginPath(); ctx.moveTo(cx - 28, cy + i); ctx.lineTo(cx + 28, cy + i); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + i, cy - 28); ctx.lineTo(cx + i, cy + 28); ctx.stroke();
    }
    // Left side: thread cleanly separating into 3 neat parallel lines (解开阐明)
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.4;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 34, cy + i * 12);
      ctx.lineTo(cx - 34 - 102 * p2, cy + i * 22); ctx.stroke();
    }
    drawTag(ctx, cx - 98, cy - 58, '解开 / 阐明', '#D1FAE5', '#065F46', 11);
    // Right side: thread curling into a chaotic tangled knot (纠缠复杂化)
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.2; ctx.beginPath();
    ctx.moveTo(cx + 34, cy);
    for (let a = 0; a < Math.PI * 7 * p2; a += 0.2) {
      const rx = cx + 88 + Math.cos(a * 1.7) * 28 + Math.sin(a * 2.3) * 10;
      const ry = cy + Math.sin(a * 1.3) * 26;
      ctx.lineTo(rx, ry);
    }
    ctx.stroke();
    drawTag(ctx, cx + 98, cy - 58, '纠缠 / 复杂化', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 46, '抽丝解结双面', '#6D28D9', p3, 0.04);
    ctx.restore();
  },

  'aspersion'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Clean white marble reputation plaque on the right
    rrect(ctx, cx + 22, cy - 54, 114, 96, 10, '#FFFFFF', '#CBD5E1', 2.2);
    ctx.fillStyle = '#334155'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('清白名誉', cx + 79, cy - 22);
    // Malicious purple bucket / hand flinging mud arc from left
    ctx.save(); ctx.translate(cx - 108, cy + 4); ctx.rotate(lerp(-0.4, 0.55, p2));
    rrect(ctx, -22, -18, 44, 34, 6, '#581C87', '#9333EA', 2);
    ctx.restore();
    // Flying dark purple mud droplets arcing across
    const drops = [[0.2, -38], [0.45, -24], [0.7, -46], [0.85, -14]];
    drops.forEach(([d, arcH], i) => {
      const dp = clamp01((p2 - d * 0.3) / 0.55);
      if (dp > 0 && dp < 1) {
        const dx = lerp(cx - 86, cx + 52 + i * 16, dp);
        const dy = lerp(cy - 6, cy - 10 + (i - 1.5) * 18, dp) + Math.sin(dp * Math.PI) * arcH;
        ctx.fillStyle = '#6B21A8'; ctx.beginPath(); ctx.arc(dx, dy, 6.5, 0, Math.PI * 2); ctx.fill();
      }
    });
    // Splatter stains accumulating on the clean plaque
    if (p2 > 0.45) {
      const sp = (p2 - 0.45) / 0.55;
      const stains = [[54, -18, 12], [88, -4, 15], [68, 18, 11], [106, 14, 9]];
      stains.forEach(([sx, sy, sr]) => {
        ctx.fillStyle = 'rgba(107,33,168,0.75)';
        ctx.beginPath(); ctx.arc(cx + sx, cy + sy, sr * sp, 0, Math.PI * 2); ctx.fill();
      });
    }
    drawTag(ctx, cx - 104, cy - 66, '恶意泼污', '#F3E8FF', '#6B21A8', 11);
    if (p3 > 0) drawStamp(ctx, cx - 18, cy + 44, '泼脏水中伤人', '#7E22CE', p3, -0.06);
    ctx.restore();
  },

  'untold'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Mechanical tally counter box on the left trying to count
    rrect(ctx, cx - 142, cy - 30, 96, 54, 8, '#1E293B', '#3B82F6', 2);
    ctx.fillStyle = '#60A5FA'; ctx.font = 'bold 20px monospace'; ctx.textAlign = 'center';
    const countTxt = p2 < 0.7 ? String(Math.floor(p2 * 9999)).padStart(4, '0') : '∞ ∞ ∞';
    ctx.fillText(countTxt, cx - 94, cy + 4);
    // Overflowing stream of countless golden stars & coins flooding the right side
    const num = Math.floor(8 + 38 * p2);
    for (let i = 0; i < num; i++) {
      const ang = i * 2.39996;
      const dist = 10 + (i * 2.1) * p2;
      const px = cx + 48 + Math.cos(ang) * dist * 1.25;
      const py = cy - 4 + Math.sin(ang) * dist * 0.72;
      if (px > cx - 38 && px < cx + 158 && py > cy - 78 && py < cy + 56) {
        ctx.fillStyle = i % 3 === 0 ? '#F59E0B' : (i % 3 === 1 ? '#3B82F6' : '#38BDF8');
        ctx.beginPath(); ctx.arc(px, py, 3.5 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }
    }
    drawArrow(ctx, cx - 42, cy - 4, cx - 8, cy - 4, '#2563EB', 2.2, 7);
    drawTag(ctx, cx - 94, cy - 58, '逐一点算', '#DBEAFE', '#1D4ED8', 11);
    drawTag(ctx, cx + 68, cy - 70, '浩瀚无数', '#1D4ED8', '#FFFFFF', 11);
    if (p3 > 0) drawStamp(ctx, cx + 36, cy + 40, '浩瀚难以计数', '#1D4ED8', p3, 0.06);
    ctx.restore();
  },

  'dank'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark stone cellar arch
    ctx.fillStyle = '#1E293B'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 86 * p1, Math.PI, 0);
    ctx.lineTo(cx + 86 * p1, cy + 48); ctx.lineTo(cx - 86 * p1, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Dripping water drops from the arch ceiling
    const drips = [-44, -8, 36];
    drips.forEach((dx, i) => {
      const dy = cy - 62 + ((t * 110 + i * 38) % 98);
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath(); ctx.arc(cx + dx, dy, 3.5, 0, Math.PI * 2); ctx.fill();
    });
    // Creeping damp moss/mold patches spreading along walls
    const molds = [[-66, 26, 18], [58, 30, 20], [-48, -14, 12], [44, -8, 14]];
    molds.forEach(([mx, my, mr]) => {
      ctx.fillStyle = `rgba(77,124,15,${0.25 + 0.55 * p2})`;
      ctx.beginPath(); ctx.arc(cx + mx, cy + my, mr * p2, 0, Math.PI * 2); ctx.fill();
    });
    // Heavy cold mist pooling at cellar floor
    rrect(ctx, cx - 122, cy + 32, 244, 22, 10, `rgba(148,163,184,${0.3 + 0.35 * p2})`, null, 0);
    drawTag(ctx, cx - 118, cy - 62, 'dark 阴暗', '#334155', '#E2E8F0', 11);
    drawTag(ctx, cx + 118, cy - 62, 'damp 潮湿', '#0F766E', '#CCFBF1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 8, '暗冷潮湿发霉', '#334155', p3, -0.05);
    ctx.restore();
  },

  'rile'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Glass vessel of water turning from calm blue to agitated murky orange-red
    rrect(ctx, cx - 76, cy - 30, 152, 82, 14, '#F8FAFC', '#64748B', 2.4);
    const fillCol = p2 < 0.4 ? '#38BDF8' : (p2 < 0.7 ? '#F59E0B' : '#EA580C');
    ctx.save();
    ctx.beginPath(); ctx.rect(cx - 72, cy - 10, 144, 58); ctx.clip();
    ctx.fillStyle = fillCol; ctx.beginPath(); ctx.moveTo(cx - 74, cy + 52);
    for (let x = -74; x <= 74; x += 6) {
      const wy = cy - 2 + Math.sin(x * 0.14 + t * 18) * lerp(2, 14, p2);
      ctx.lineTo(cx + x, wy);
    }
    ctx.lineTo(cx + 74, cy + 52); ctx.closePath(); ctx.fill(); ctx.restore();
    // Stirring stick churning the liquid
    const stirX = cx + Math.sin(t * 20) * 34 * p2;
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(stirX + 26, cy - 72); ctx.lineTo(stirX, cy + 28); ctx.stroke();
    // Anger sparks bursting above when riled up
    if (p2 > 0.5) {
      const sp = (p2 - 0.5) * 2;
      drawSparkle(ctx, cx - 54, cy - 52, 9 * sp, '#DC2626', t * 5);
      drawSparkle(ctx, cx + 62, cy - 48, 8 * sp, '#EA580C', -t * 5);
    }
    drawTag(ctx, cx - 118, cy - 64, '搅浑水', '#FFEDD5', '#C2410C', 11);
    drawTag(ctx, cx + 116, cy - 64, '怒火翻涌', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 16, '搅乱情绪点爆', '#EA580C', p3, 0.06);
    ctx.restore();
  },

  'jocund'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Warm sunlit halo behind joyous leaping figure
    const sunR = 54 * p1 + 14 * p2;
    ctx.fillStyle = 'rgba(251,191,36,0.22)'; ctx.beginPath(); ctx.arc(cx, cy - 10, sunR, 0, Math.PI * 2); ctx.fill();
    // Joyful bouncing person leaping upward
    const jumpY = cy + 16 - Math.abs(Math.sin(t * 8)) * 22 * p2;
    drawPerson(ctx, cx, jumpY, 1.05 * p1, '#D97706', {});
    // Cheerful floating musical notes & colorful sparkles arcing outward
    const notes = [[-92, -32, '#EC4899'], [-56, -54, '#F59E0B'], [58, -50, '#10B981'], [96, -24, '#3B82F6']];
    notes.forEach(([nx, ny, col], i) => {
      const np = clamp01((p2 - i * 0.1) / 0.55);
      if (np > 0) {
        const px = cx + nx * np, py = cy + ny * np + Math.sin(t * 10 + i) * 5;
        ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(px, py, 6, 4.5, -0.3, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(px + 5, py); ctx.lineTo(px + 5, py - 16); ctx.lineTo(px + 13, py - 12); ctx.stroke();
      }
    });
    drawSparkle(ctx, cx - 116, cy + 12, 8 * p2, '#F59E0B', t * 3);
    drawSparkle(ctx, cx + 116, cy + 10, 8 * p2, '#EC4899', -t * 3);
    drawTag(ctx, cx - 108, cy - 68, 'joc 欢乐', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '笑语盈盈欢快', '#D97706', p3, -0.05);
    ctx.restore();
  },

  'polemic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two opposing debate podiums & speakers
    rrect(ctx, cx - 146, cy + 10, 38, 40, 4, '#FEE2E2', '#DC2626', 1.8);
    drawPerson(ctx, cx - 127, cy - 8, 0.8 * p1, '#DC2626', {});
    rrect(ctx, cx + 108, cy + 10, 38, 40, 4, '#DBEAFE', '#1D4ED8', 1.8);
    drawPerson(ctx, cx + 127, cy - 8, 0.8 * p1, '#1D4ED8', {});
    // Word-spears / fiery argument arrows clashing in the center
    const reach = lerp(18, 92, p2);
    drawArrow(ctx, cx - 102, cy - 18, cx - 102 + reach, cy - 18, '#DC2626', 3.4, 10);
    drawArrow(ctx, cx + 102, cy - 18, cx + 102 - reach, cy - 18, '#1D4ED8', 3.4, 10);
    drawArrow(ctx, cx - 102, cy + 6, cx - 102 + reach * 0.9, cy + 6, '#EF4444', 2.4, 8);
    drawArrow(ctx, cx + 102, cy + 6, cx + 102 - reach * 0.9, cy + 6, '#3B82F6', 2.4, 8);
    // Clash sparks at the verbal battlefield center
    if (p2 > 0.6) {
      const sp = (p2 - 0.6) / 0.4;
      drawSparkle(ctx, cx, cy - 18, 16 * sp, '#F59E0B', t * 6);
      drawSparkle(ctx, cx, cy + 6, 11 * sp, '#DC2626', -t * 6);
    }
    drawTag(ctx, cx, cy - 66, 'polemos = 战争', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '唇枪舌剑争执', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'epic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Grand golden sunrise backdrop inside a wide cinema frame
    const sky = ctx.createLinearGradient(cx, cy - 78, cx, cy + 48);
    sky.addColorStop(0, '#451A03'); sky.addColorStop(0.55, '#D97706'); sky.addColorStop(1, '#FEF3C7');
    rrect(ctx, cx - 152, cy - 74, 304, 122, 10, sky, '#B45309', 1.8);
    // Rising colossal sun & radiant epic rays
    const sunY = lerp(cy + 36, cy - 18, p2);
    ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(cx, sunY, 32 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(254,243,199,0.55)'; ctx.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI + (i + 1) * (Math.PI / 8);
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 36, sunY + Math.sin(a) * 36);
      ctx.lineTo(cx + Math.cos(a) * (54 + 28 * p2), sunY + Math.sin(a) * (54 + 28 * p2)); ctx.stroke();
    }
    // Sweeping mountain range silhouettes
    ctx.fillStyle = '#78350F'; ctx.beginPath();
    ctx.moveTo(cx - 150, cy + 46); ctx.lineTo(cx - 94, cy - 8); ctx.lineTo(cx - 32, cy + 22);
    ctx.lineTo(cx + 42, cy - 22); ctx.lineTo(cx + 112, cy + 12); ctx.lineTo(cx + 150, cy - 4);
    ctx.lineTo(cx + 150, cy + 46); ctx.closePath(); ctx.fill();
    // Tiny hero silhouette on left cliff emphasizing epic scale
    drawPerson(ctx, cx - 94, cy - 20, 0.55 * p1, '#FEF3C7', {});
    drawTag(ctx, cx - 102, cy - 60, '荷马史诗气魄', '#FEF3C7', '#92400E', 10);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy + 16, '波澜壮阔超凡', '#B45309', p3, -0.07);
    ctx.restore();
  },

  'paramount'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Side minor peaks (subordinate priorities)
    ctx.fillStyle = '#CBD5E1';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 48); ctx.lineTo(cx - 88, cy - 10 * p1); ctx.lineTo(cx - 28, cy + 48); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 28, cy + 48); ctx.lineTo(cx + 88, cy - 6 * p1); ctx.lineTo(cx + 148, cy + 48); ctx.closePath(); ctx.fill();
    // Towering central mountain peak
    ctx.fillStyle = '#1E293B'; ctx.beginPath();
    ctx.moveTo(cx - 66, cy + 48); ctx.lineTo(cx, cy - 46 * p1); ctx.lineTo(cx + 66, cy + 48); ctx.closePath(); ctx.fill();
    // Snow cap
    ctx.fillStyle = '#F8FAFC'; ctx.beginPath();
    ctx.moveTo(cx, cy - 46 * p1); ctx.lineTo(cx - 18, cy - 20 * p1); ctx.lineTo(cx + 18, cy - 20 * p1); ctx.closePath(); ctx.fill();
    // Golden crown descending onto the summit (par amont = above the mountain)
    const crownY = lerp(cy - 92, cy - 64, p2);
    ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx - 20, crownY + 14); ctx.lineTo(cx - 24, crownY - 4);
    ctx.lineTo(cx - 10, crownY + 5); ctx.lineTo(cx, crownY - 10); ctx.lineTo(cx + 10, crownY + 5);
    ctx.lineTo(cx + 24, crownY - 4); ctx.lineTo(cx + 20, crownY + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (p2 > 0.6) drawSparkle(ctx, cx, crownY - 16, 8, '#F59E0B', t * 3);
    drawTag(ctx, cx - 108, cy + 28, '次要事项', '#F1F5F9', '#64748B', 10);
    drawTag(ctx, cx + 108, cy - 54, '至高首位', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 22, '高居山巅首位', '#CA8A04', p3, -0.05);
    ctx.restore();
  },

  'philanthropic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Generous giver & glowing heart on left
    drawPerson(ctx, cx - 116, cy + 6, 0.95 * p1, '#E11D48', {});
    const hx = cx - 46, hy = cy - 18;
    ctx.fillStyle = '#F43F5E'; ctx.beginPath();
    ctx.moveTo(hx, hy + 14);
    ctx.bezierCurveTo(hx - 24, hy - 4, hx - 14, hy - 24, hx, hy - 10);
    ctx.bezierCurveTo(hx + 14, hy - 24, hx + 24, hy - 4, hx, hy + 14);
    ctx.fill();
    // Three charitable gift arcs reaching community beneficiaries on right
    const targets = [
      { y: -44, lbl: '乡村诊所', col: '#10B981' },
      { y: 0, lbl: '公共书馆', col: '#3B82F6' },
      { y: 42, lbl: '助学基金', col: '#F59E0B' }
    ];
    targets.forEach((tg, i) => {
      const tp = clamp01((p2 - i * 0.14) / 0.65);
      if (tp > 0) {
        const ex = lerp(hx + 16, cx + 62, tp), ey = lerp(hy, cy + tg.y, tp);
        ctx.strokeStyle = tg.col; ctx.lineWidth = 2.4; ctx.setLineDash([5, 3]);
        ctx.beginPath(); ctx.moveTo(hx + 16, hy); ctx.quadraticCurveTo(cx + 12, cy + tg.y * 0.4, ex, ey); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = tg.col; ctx.beginPath(); ctx.arc(ex, ey, 5, 0, Math.PI * 2); ctx.fill();
      }
      drawTag(ctx, cx + 108, cy + tg.y, tg.lbl, '#FFF1F2', '#9F1239', 11);
    });
    drawTag(ctx, cx - 94, cy - 66, 'phil 爱 + anthrop 人', '#FFE4E6', '#BE123C', 10);
    if (p3 > 0) drawStamp(ctx, cx - 22, cy + 44, '爱人济世博爱', '#E11D48', p3, -0.05);
    ctx.restore();
  },

  'understate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: towering actual magnitude bar (100% reality)
    const realH = 104 * p1;
    rrect(ctx, cx - 124, cy + 46 - realH, 52, realH, 6, '#EF4444', '#991B1B', 1.8);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('真实', cx - 98, cy + 46 - realH * 0.5);
    // Downward compression arrow in center
    drawArrow(ctx, cx - 54, cy - 32, cx + 22, cy + 16, '#64748B', 2.4, 8);
    // Right: deliberately lowered understated bar shrinking down
    const lowH = lerp(104, 24, p2) * p1;
    rrect(ctx, cx + 44, cy + 46 - lowH, 52, lowH, 6, '#94A3B8', '#475569', 1.8);
    // Dashed ghost outline of true height above the understated bar
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
    ctx.strokeRect(cx + 44, cy + 46 - 104, 52, 104); ctx.setLineDash([]);
    // Calm speech tag
    if (p2 > 0.4) drawTag(ctx, cx + 98, cy - 28, '“只是小事”', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx - 98, cy - 72, '真实分量', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 70, cy - 72, '轻描淡写', '#E2E8F0', '#334155', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 42, '克制低调陈述', '#475569', p3, -0.06);
    ctx.restore();
  },

  'deadlock'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two interlocking gears rotating initially, then jamming dead still with micro-tremor
    const rot = p2 < 0.45 ? t * 3.5 : 1.57 + Math.sin(t * 75) * 0.03;
    drawGear(ctx, cx - 44, cy - 4, 38 * p1, 10, rot, '#CBD5E1', '#475569');
    drawGear(ctx, cx + 44, cy - 4, 38 * p1, 10, -rot + 0.31, '#CBD5E1', '#475569');
    // Heavy steel padlock slamming down right between their meshing teeth
    const lockY = lerp(cy - 86, cy - 12, p2);
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, lockY - 6, 13, Math.PI, 0); ctx.stroke();
    rrect(ctx, cx - 18, lockY - 6, 36, 30, 5, '#475569', '#0F172A', 2);
    ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.arc(cx, lockY + 8, 4, 0, Math.PI * 2); ctx.fill();
    // Red jam tension marks
    if (p2 > 0.5) {
      drawCross(ctx, cx - 96, cy - 4, 9, '#DC2626', 2.4);
      drawCross(ctx, cx + 96, cy - 4, 9, '#DC2626', 2.4);
    }
    drawTag(ctx, cx - 100, cy - 66, '双方咬死', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 100, cy - 66, '寸步难行', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '互锁停滞僵局', '#334155', p3, 0.05);
    ctx.restore();
  },

  'abstract'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: thick verbose multi-page document stack
    rrect(ctx, cx - 144, cy - 52, 84, 98, 6, '#F1F5F9', '#64748B', 1.8);
    for (let i = 0; i < 8; i++) {
      ctx.strokeStyle = i % 3 === 1 ? '#6366F1' : '#CBD5E1'; ctx.lineWidth = i % 3 === 1 ? 2.8 : 1.6;
      ctx.beginPath(); ctx.moveTo(cx - 132, cy - 36 + i * 10); ctx.lineTo(cx - 72, cy - 36 + i * 10); ctx.stroke();
    }
    // Extraction funnel arrow pulling out the 3 indigo highlights (abs + tract = pull away)
    drawArrow(ctx, cx - 50, cy - 2, cx + 22, cy - 2, '#6366F1', 3, 9);
    // Right: compact summary card receiving extracted key lines
    rrect(ctx, cx + 36, cy - 30, 108, 56, 8, '#EEF2FF', '#4F46E5', 2);
    for (let i = 0; i < 3; i++) {
      const lw = 76 * clamp01((p2 - i * 0.18) / 0.5);
      if (lw > 0) {
        ctx.strokeStyle = '#4F46E5'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx + 50, cy - 12 + i * 12); ctx.lineTo(cx + 50 + lw, cy - 12 + i * 12); ctx.stroke();
      }
    }
    // Secondary meaning: drifting thought bubble pulled away upward (分心)
    const driftY = lerp(cy - 38, cy - 68, p2);
    ctx.globalAlpha = 0.75 * p2;
    drawTag(ctx, cx + 10, driftY, '抽走心神(分心)', '#E0E7FF', '#4338CA', 10);
    ctx.globalAlpha = 1;
    drawTag(ctx, cx - 102, cy - 70, '40页原稿', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 90, cy - 52, '提炼摘要', '#EEF2FF', '#4338CA', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 44, '抽丝剥茧提炼', '#4F46E5', p3, -0.05);
    ctx.restore();
  },

  'ratify'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Official treaty parchment unrolling horizontally
    const sw = 216 * p1;
    rrect(ctx, cx - sw * 0.5, cy - 48, sw, 92, 6, '#FFFBEB', '#D97706', 2);
    // Scroll rollers at left and right ends
    rrect(ctx, cx - sw * 0.5 - 8, cy - 54, 14, 104, 6, '#B45309', '#78350F', 1.4);
    rrect(ctx, cx + sw * 0.5 - 6, cy - 54, 14, 104, 6, '#B45309', '#78350F', 1.4);
    // Treaty text lines
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 82, cy - 28 + i * 14); ctx.lineTo(cx + 12, cy - 28 + i * 14); ctx.stroke();
    }
    // Official brass wax-seal stamp pressing down onto bottom-right of treaty
    const pressY = p2 < 0.5 ? lerp(cy - 82, cy + 6, p2 * 2) : lerp(cy + 6, cy - 46, (p2 - 0.5) * 2);
    if (p2 > 0.45) {
      // Embossed emerald official seal + ribbon
      ctx.fillStyle = '#059669'; ctx.beginPath(); ctx.arc(cx + 58, cy + 12, 20, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#A7F3D0'; ctx.lineWidth = 2.6; ctx.beginPath();
      ctx.moveTo(cx + 50, cy + 12); ctx.lineTo(cx + 56, cy + 18); ctx.lineTo(cx + 68, cy + 6); ctx.stroke();
    }
    rrect(ctx, cx + 44, pressY - 26, 28, 20, 5, '#047857', '#064E3B', 1.5);
    rrect(ctx, cx + 52, pressY - 42, 12, 18, 4, '#78350F', '#451A03', 1.2);
    drawTag(ctx, cx - 96, cy - 70, '草案待审', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx - 22, cy + 32, '官方盖章批准', '#059669', p3, -0.07);
    ctx.restore();
  },

  'worship'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Elevated radiant temple altar at top center
    const glowR = 36 + 18 * p2;
    ctx.fillStyle = 'rgba(245,158,11,0.22)'; ctx.beginPath(); ctx.arc(cx, cy - 42, glowR, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx - 34, cy - 22, 68, 12, 3, '#D97706', '#92400E', 1.5);
    drawSparkle(ctx, cx, cy - 44, 16 * p1, '#F59E0B', t * 1.5);
    // Three reverent figures below bowing/raising arms toward the altar
    const pos = [-82, 0, 82];
    pos.forEach((dx, i) => {
      const bow = lerp(0, dx < 0 ? 0.22 : (dx > 0 ? -0.22 : 0), p2);
      ctx.save(); ctx.translate(cx + dx, cy + 32); ctx.rotate(bow);
      drawPerson(ctx, 0, 0, 0.82 * p1, '#92400E', {});
      ctx.restore();
      // Rising reverence light dots
      if (p2 > 0.25) {
        const ly = lerp(cy + 16, cy - 34, (p2 + i * 0.15) % 1);
        ctx.fillStyle = '#FBBF24'; ctx.beginPath(); ctx.arc(cx + dx * 0.55, ly, 3, 0, Math.PI * 2); ctx.fill();
      }
    });
    drawTag(ctx, cx - 108, cy - 66, 'worth 尊贵', '#FEF3C7', '#B45309', 11);
    drawTag(ctx, cx + 108, cy - 66, '虔诚膜拜', '#FDE68A', '#78350F', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '奉若神明敬仰', '#B45309', p3, -0.04);
    ctx.restore();
  },

  'gratuitous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Base table & one clean needed box
    rrect(ctx, cx - 138, cy + 42, 276, 10, 4, '#CBD5E1', '#64748B', 1.4);
    rrect(ctx, cx - 44, cy + 8, 88, 34, 6, '#DBEAFE', '#2563EB', 1.8);
    ctx.fillStyle = '#1E40AF'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('原本刚好够用', cx, cy + 29);
    // Unwanted "FREE / $0" pink boxes piling on top and spilling over unnecessarily
    const extras = [
      { x: -30, y: -22, rot: -0.06, d: 0.1 },
      { x: 14, y: -50, rot: 0.14, d: 0.32 },
      { x: 64, y: -10, rot: 0.42, d: 0.55 }
    ];
    extras.forEach((ex) => {
      const ep = easeOut(clamp01((p2 - ex.d) / 0.42));
      if (ep > 0) {
        ctx.save();
        ctx.translate(cx + ex.x, lerp(cy - 88, cy + ex.y, ep));
        ctx.rotate(ex.rot * ep);
        rrect(ctx, -28, -14, 56, 28, 5, '#FCE7F3', '#EC4899', 1.8);
        ctx.fillStyle = '#BE185D'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('$0 多余', 0, 4);
        ctx.restore();
      }
    });
    drawTag(ctx, cx - 110, cy - 64, '免费白送', '#FCE7F3', '#BE185D', 11);
    drawTag(ctx, cx + 108, cy - 64, '无端多余', '#EC4899', '#FFFFFF', 11);
    if (p3 > 0) drawStamp(ctx, cx - 64, cy - 16, '无端硬塞多余', '#DB2777', p3, -0.08);
    ctx.restore();
  },

  'vault'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Ground track & high jump bar standards
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 152, cy + 46); ctx.lineTo(cx + 152, cy + 46); ctx.stroke();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 18, cy + 46); ctx.lineTo(cx + 18, cy - 36); ctx.stroke();
    ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 4, cy - 26); ctx.lineTo(cx + 42, cy - 26); ctx.stroke();
    // Parabolic vault arc trajectory
    ctx.strokeStyle = '#93C5FD'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 28);
    ctx.quadraticCurveTo(cx + 10, cy - 108, cx + 124, cy + 20); ctx.stroke(); ctx.setLineDash([]);
    // Pole vaulter position along parabolic leap
    const vx = lerp(cx - 120, cx + 118, p2);
    const vy = cy + 28 - Math.sin(p2 * Math.PI) * 86;
    // Bending vault pole anchored at plant box during takeoff
    if (p2 < 0.78) {
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 12, cy + 46);
      ctx.quadraticCurveTo(lerp(cx - 46, cx - 2, p2), cy - 14, vx, vy + 4); ctx.stroke();
    }
    drawPerson(ctx, vx, vy, 0.85 * p1, '#2563EB', {});
    drawTag(ctx, cx - 108, cy - 66, '撑杆起跳', '#DBEAFE', '#1D4ED8', 11);
    if (p3 > 0) drawStamp(ctx, cx + 76, cy - 52, '撑杆一跃而至', '#2563EB', p3, 0.06);
    ctx.restore();
  },

  'insubordinate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Authority figure on raised platform on the left issuing downward command
    rrect(ctx, cx - 148, cy + 8, 56, 40, 4, '#334155', '#0F172A', 1.8);
    drawPerson(ctx, cx - 120, cy - 16, 0.9 * p1, '#1E293B', {});
    drawArrow(ctx, cx - 84, cy - 22, cx - 22, cy - 10, '#64748B', 2.4, 8);
    // Obedient subordinates bowing in line
    drawPerson(ctx, cx - 18, cy + 26, 0.78 * p1, '#94A3B8', {});
    drawPerson(ctx, cx + 32, cy + 26, 0.78 * p1, '#94A3B8', {});
    // Defiant red subordinate stepping UP and out of line, rejecting the command
    const rx = lerp(cx + 82, cx + 72, p2), ry = lerp(cy + 26, cy + 4, p2);
    drawPerson(ctx, rx, ry, 0.98 * p1, '#DC2626', {});
    if (p2 > 0.35) {
      drawCross(ctx, cx + 32, cy - 26, 12 * ((p2 - 0.35) / 0.65), '#DC2626', 3);
      drawArrow(ctx, rx - 14, ry - 18, cx - 72, cy - 36, '#DC2626', 2.2, 8);
    }
    drawTag(ctx, cx - 114, cy - 68, '权威号令', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 104, cy - 68, '抗命顶撞', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 44, '公然抗命不驯', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'inferno'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark charred backdrop box
    rrect(ctx, cx - 148, cy - 72, 296, 122, 10, '#1C1917', '#7C2D12', 2);
    // Multi-layered roaring flame tongues surging upward
    const layers = [
      { col: '#DC2626', h: 92, cnt: 7, spd: 9 },
      { col: '#EA580C', h: 70, cnt: 6, spd: 12 },
      { col: '#FACC15', h: 44, cnt: 5, spd: 15 }
    ];
    layers.forEach((L, li) => {
      ctx.fillStyle = L.col; ctx.beginPath(); ctx.moveTo(cx - 142, cy + 48);
      for (let i = 0; i <= L.cnt; i++) {
        const fx = cx - 130 + (260 / L.cnt) * i;
        const fh = L.h * (0.35 + 0.65 * p2) + Math.sin(t * L.spd + i * 1.9 + li) * 12;
        ctx.quadraticCurveTo(fx - 12, cy + 48 - fh * 0.6, fx, cy + 48 - fh);
        ctx.quadraticCurveTo(fx + 12, cy + 48 - fh * 0.6, fx + 20, cy + 48);
      }
      ctx.lineTo(cx + 142, cy + 48); ctx.closePath(); ctx.fill();
    });
    // Rising glowing embers
    for (let i = 0; i < 8; i++) {
      const ex = cx - 110 + i * 32 + Math.sin(t * 7 + i) * 8;
      const ey = cy + 30 - ((t * 90 + i * 27) % 94);
      ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(ex, ey, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 96, cy - 56, '但丁《地狱篇》', '#7C2D12', '#FED7AA', 10);
    if (p3 > 0) drawStamp(ctx, cx + 44, cy - 28, '烈焰滔天炼狱', '#EA580C', p3, 0.06);
    ctx.restore();
  },

  'conspicuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // 5x2 uniform gray crowd grid
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 5; c++) {
        const px = cx - 112 + c * 56, py = cy - 12 + r * 44;
        if (r === 1 && c === 3) continue; // reserve conspicuous target
        drawPerson(ctx, px, py, 0.72 * p1, '#94A3B8', {});
      }
    }
    // Sweeping amber spotlight cone landing directly on the target (r=1, c=3 -> cx+56, cy+32)
    const tx = cx + 56, ty = cy + 28;
    const beamX = lerp(cx - 112, tx, p2);
    ctx.fillStyle = 'rgba(245,158,11,0.22)';
    ctx.beginPath(); ctx.moveTo(cx, cy - 82); ctx.lineTo(beamX - 34, cy + 56); ctx.lineTo(beamX + 34, cy + 56); ctx.closePath(); ctx.fill();
    // Target figure stands out in vivid scarlet-gold with pulsing ring
    drawPerson(ctx, tx, ty, lerp(0.75, 1.05, p2) * p1, p2 > 0.5 ? '#DC2626' : '#94A3B8', {});
    if (p2 > 0.6) {
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(tx, ty - 4, 24 + Math.sin(t * 14) * 3, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx - 102, cy - 68, 'con 共同 + spic 看', '#FEF3C7', '#B45309', 10);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy + 44, '众目聚焦显眼', '#D97706', p3, -0.05);
    ctx.restore();
  },

  'supplant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Pedestal throne in center
    rrect(ctx, cx - 46, cy + 16, 92, 32, 6, '#E2E8F0', '#64748B', 2);
    ctx.fillStyle = '#475569'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('核心宝座', cx, cy + 36);
    // Old incumbent piece knocked off to the right from underneath
    const oldX = lerp(cx, cx + 106, p2), oldY = lerp(cy - 14, cy + 12, p2);
    ctx.save(); ctx.translate(oldX, oldY); ctx.rotate(p2 * 1.1);
    rrect(ctx, -26, -26, 52, 52, 8, '#CBD5E1', '#64748B', 1.8);
    ctx.fillStyle = '#475569'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('旧主', 0, 4);
    ctx.restore();
    // New purple challenger sliding in from bottom-left (sup + plant = trip from under)
    const newX = lerp(cx - 114, cx, p2), newY = lerp(cy + 14, cy - 14, p2);
    rrect(ctx, newX - 28, newY - 28, 56, 56, 8, '#7C3AED', '#4C1D95', 2);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('新者', newX, newY + 4);
    drawArrow(ctx, cx - 102, cy - 42, cx - 22, cy - 42, '#7C3AED', 2.4, 8);
    drawTag(ctx, cx - 104, cy - 68, '从下顶替', '#EDE9FE', '#5B21B6', 11);
    if (p3 > 0) drawStamp(ctx, cx + 68, cy - 52, '顶替旧位篡夺', '#7C3AED', p3, 0.07);
    ctx.restore();
  },

  'frowsy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rumpled crooked shirt silhouette on the left-center
    ctx.save(); ctx.translate(cx - 28, cy + 6); ctx.rotate(-0.08 * p2);
    ctx.fillStyle = '#D6D3D1'; ctx.strokeStyle = '#57534E'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-36, -34); ctx.lineTo(-14, -44); ctx.lineTo(14, -44); ctx.lineTo(36, -34);
    ctx.lineTo(44, -10); ctx.lineTo(28, -4); ctx.lineTo(30, 38); ctx.lineTo(-30, 38);
    ctx.lineTo(-28, -4); ctx.lineTo(-44, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Messy wrinkle & stain marks appearing
    ctx.strokeStyle = '#78716C'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-18, -10); ctx.lineTo(8, -2); ctx.lineTo(-10, 12); ctx.lineTo(16, 20); ctx.stroke();
    ctx.restore();
    // Wavy olive-brown unpleasant stink fumes rising upward
    for (let i = 0; i < 4; i++) {
      const fx = cx - 64 + i * 24;
      ctx.strokeStyle = `rgba(101,163,13,${0.25 + 0.65 * p2})`; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let y = 0; y <= 42 * p2; y += 5) {
        const wx = fx + Math.sin(y * 0.25 + t * 8 + i) * 5;
        y === 0 ? ctx.moveTo(wx, cy - 34) : ctx.lineTo(wx, cy - 34 - y);
      }
      ctx.stroke();
    }
    // Frowning face on right reacting to smell
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#78716C'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 96, cy - 8, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#44403C'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 84, cy - 16); ctx.lineTo(cx + 92, cy - 12); ctx.moveTo(cx + 108, cy - 16); ctx.lineTo(cx + 100, cy - 12); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 96, cy + 10, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 68, '邋遢发臭', '#E7E5E4', '#44403C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy + 42, '邋遢异味皱眉', '#57534E', p3, -0.06);
    ctx.restore();
  },

  'obstreperous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Wooden restraint pen cracking open as unruly noisemaker blasts outward
    const breakOff = p2 * 24;
    rrect(ctx, cx - 72 - breakOff, cy + 2, 14, 46, 3, '#94A3B8', '#475569', 1.6);
    rrect(ctx, cx + 58 + breakOff, cy + 2, 14, 46, 3, '#94A3B8', '#475569', 1.6);
    // Wild bouncing red figure in center yelling loudly
    const jx = Math.sin(t * 22) * 8 * p2, jy = -Math.abs(Math.sin(t * 14)) * 18 * p2;
    drawPerson(ctx, cx + jx, cy + 18 + jy, 0.95 * p1, '#E11D48', {});
    // Jagged loud noise bursts radiating in all directions
    ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2.6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t * 2;
      const r1 = 30, r2 = 42 + 34 * p2 + Math.sin(t * 18 + i) * 6;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy - 4 + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy - 4 + Math.sin(a) * r2); ctx.stroke();
    }
    ctx.fillStyle = '#BE123C'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    if (p2 > 0.25) { ctx.fillText('NO!!', cx - 104, cy - 32); ctx.fillText('BLAH!!', cx + 106, cy - 36); }
    drawTag(ctx, cx - 108, cy - 68, 'ob 反抗 + strep 喧闹', '#FFE4E6', '#9F1239', 10);
    if (p3 > 0) drawStamp(ctx, cx, cy + 46, '喧哗任性难驯', '#E11D48', p3, 0.05);
    ctx.restore();
  },

  'hegemony'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Expanding imperial hegemony dominance ring
    ctx.fillStyle = `rgba(180,83,9,${0.08 + 0.12 * p2})`;
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.ellipse(cx, cy - 2, 132 * p2, 62 * p2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    // Five smaller surrounding city-state nodes
    const nodes = [[-116, -24], [-86, 38], [0, 48], [88, 36], [116, -24]];
    nodes.forEach(([nx, ny]) => {
      ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx + nx, cy + ny, 11 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (p2 > 0.2) drawArrow(ctx, cx + nx * 0.28, cy - 6 + ny * 0.28, cx + nx * 0.82, cy + ny * 0.82, '#B45309', 2, 7);
    });
    // Central supreme hegemon citadel with crown
    ctx.fillStyle = '#B45309'; ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy - 10, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FEF3C7'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('霸主', cx, cy - 6);
    drawTag(ctx, cx - 106, cy - 68, '群雄并立', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 106, cy - 68, '一强称霸', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 58, '独揽主导霸权', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'prairie'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Vast open sky + flat treeless horizon
    rrect(ctx, cx - 152, cy - 72, 304, 122, 10, '#E0F2FE', '#38BDF8', 1.6);
    // Distant warm sun
    ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(cx + 98, cy - 44, 16 * p1, 0, Math.PI * 2); ctx.fill();
    // Flat rolling green grassland layers (strictly treeless)
    ctx.fillStyle = '#4ADE80'; ctx.fillRect(cx - 151, cy - 6, 302, 55);
    ctx.fillStyle = '#16A34A'; ctx.fillRect(cx - 151, cy + 16, 302, 33);
    // Swaying tall prairie grass blades rippling in the wind
    ctx.strokeStyle = '#15803D'; ctx.lineWidth = 2;
    for (let x = -138; x <= 138; x += 12) {
      const sway = Math.sin(t * 7 + x * 0.04) * (6 + 8 * p2);
      ctx.beginPath(); ctx.moveTo(cx + x, cy + 44);
      ctx.quadraticCurveTo(cx + x + sway * 0.5, cy + 20, cx + x + sway, cy + 4); ctx.stroke();
    }
    // Wind sweep lines across open sky
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2;
    const wx = lerp(cx - 130, cx + 60, p2);
    ctx.beginPath(); ctx.moveTo(wx, cy - 34); ctx.lineTo(wx + 68, cy - 34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wx - 24, cy - 20); ctx.lineTo(wx + 36, cy - 20); ctx.stroke();
    drawTag(ctx, cx - 98, cy - 54, '无树大草原', '#DCFCE7', '#166534', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 16, '广袤无树草原', '#15803D', p3, -0.04);
    ctx.restore();
  },

  'sanctify'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Golden sacred light beam descending from above
    if (p2 > 0.05) {
      const g = ctx.createLinearGradient(cx, cy - 84, cx, cy + 48);
      g.addColorStop(0, `rgba(250,204,21,${0.55 * p2})`); g.addColorStop(1, `rgba(250,204,21,${0.05 * p2})`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(cx - 24, cy - 82); ctx.lineTo(cx + 24, cy - 82);
      ctx.lineTo(cx + 96, cy + 48); ctx.lineTo(cx - 96, cy + 48); ctx.closePath(); ctx.fill();
    }
    // Plain stone chapel transforming into luminous golden sanctuary
    const bodyCol = p2 > 0.5 ? '#FEF3C7' : '#E2E8F0';
    const edgeCol = p2 > 0.5 ? '#D97706' : '#64748B';
    rrect(ctx, cx - 44, cy - 4, 88, 52, 4, bodyCol, edgeCol, 2.2);
    ctx.fillStyle = p2 > 0.5 ? '#F59E0B' : '#94A3B8';
    ctx.beginPath(); ctx.moveTo(cx - 52, cy - 4); ctx.lineTo(cx, cy - 48 * p1); ctx.lineTo(cx + 52, cy - 4); ctx.closePath(); ctx.fill();
    // Stained-glass arched doorway
    ctx.fillStyle = p2 > 0.5 ? '#FACC15' : '#CBD5E1';
    ctx.beginPath(); ctx.arc(cx, cy + 24, 14, Math.PI, 0); ctx.lineTo(cx + 14, cy + 48); ctx.lineTo(cx - 14, cy + 48); ctx.closePath(); ctx.fill();
    // Halo ring & sparkles around spire
    if (p2 > 0.4) {
      ctx.strokeStyle = '#EAB308'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.ellipse(cx, cy - 58, 22 * p2, 6 * p2, 0, 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, cx - 64, cy - 22, 8 * p2, '#EAB308', t * 3);
      drawSparkle(ctx, cx + 64, cy - 22, 8 * p2, '#EAB308', -t * 3);
    }
    drawTag(ctx, cx - 108, cy - 66, 'sanct 神圣', '#FEF9C3', '#A16207', 11);
    if (p3 > 0) drawStamp(ctx, cx + 76, cy + 32, '圣光加身神圣', '#CA8A04', p3, 0.06);
    ctx.restore();
  },

  'tarnish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Gleaming silver trophy / mirror disc in center
    ctx.fillStyle = p2 < 0.5 ? '#F8FAFC' : '#CBD5E1';
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 52 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Bright metallic sheen fading out as tarnish spreads
    if (p2 < 0.7) {
      ctx.globalAlpha = 1 - p2 / 0.7;
      drawSparkle(ctx, cx - 22, cy - 28, 12, '#38BDF8', t * 3);
      drawSparkle(ctx, cx + 26, cy - 16, 9, '#0EA5E9', -t * 3);
      ctx.globalAlpha = 1;
    }
    // Dark oxidation blotches creeping over the silver surface
    const spots = [[-18, -14, 24], [14, 8, 28], [-6, 18, 20], [22, -20, 18]];
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy - 6, 50 * p1, 0, Math.PI * 2); ctx.clip();
    spots.forEach(([sx, sy, sr], i) => {
      const sp = clamp01((p2 - i * 0.12) / 0.6);
      if (sp > 0) {
        ctx.fillStyle = 'rgba(55,65,81,0.72)';
        ctx.beginPath(); ctx.arc(cx + sx, cy - 6 + sy, sr * sp, 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.restore();
    drawTag(ctx, cx - 108, cy - 66, '银器无瑕', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 108, cy - 66, '氧化蒙尘', '#374151', '#F9FAFB', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '光泽蒙尘玷污', '#4B5563', p3, -0.05);
    ctx.restore();
  },

  'verbose'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Chatterbox speaker on the far left
    drawPerson(ctx, cx - 128, cy + 12, 0.9 * p1, '#7C3AED', {});
    // Giant expanding speech scroll overflowing with endless text lines
    const boxW = lerp(48, 224, p2), boxH = lerp(26, 108, p2);
    rrect(ctx, cx - 84, cy - 56, boxW, boxH, 10, '#F5F3FF', '#8B5CF6', 2);
    const lines = Math.floor(1 + 7 * p2);
    ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 2.2;
    for (let i = 0; i < lines; i++) {
      const ly = cy - 42 + i * 13;
      const lw = Math.min(boxW - 24, 30 + ((i * 53 + 90) % 165));
      ctx.beginPath(); ctx.moveTo(cx - 72, ly); ctx.lineTo(cx - 72 + lw, ly); ctx.stroke();
    }
    drawTag(ctx, cx - 114, cy - 68, 'verb 词 + ose 多', '#EDE9FE', '#5B21B6', 10);
    drawTag(ctx, cx + 102, cy - 70, '长篇啰嗦', '#7C3AED', '#FFFFFF', 11);
    if (p3 > 0) drawStamp(ctx, cx + 32, cy + 42, '辞藻堆砌冗长', '#6D28D9', p3, 0.05);
    ctx.restore();
  },

  'procure'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Winding procurement route with 3 checkpoints leading from rare source to home vault
    ctx.strokeStyle = '#99F6E4'; ctx.lineWidth = 4; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 122, cy - 26); ctx.bezierCurveTo(cx - 42, cy - 66, cx + 32, cy + 42, cx + 114, cy + 4); ctx.stroke();
    ctx.setLineDash([]);
    // Left: rare supply crate / glowing gear source
    rrect(ctx, cx - 148, cy - 46, 48, 38, 6, '#FEF3C7', '#D97706', 1.8);
    ctx.fillStyle = '#B45309'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('稀缺物资', cx - 124, cy - 23);
    // Right: buyer's vault receiving the procured crate
    rrect(ctx, cx + 96, cy - 16, 52, 46, 6, '#CCFBF1', '#0D9488', 2);
    ctx.fillStyle = '#0F766E'; ctx.fillText('稳妥入库', cx + 122, cy + 12);
    // Moving parcel traveling along the curve into the vault
    const bx = lerp(cx - 118, cx + 112, p2);
    const by = lerp(cy - 26, cy + 4, p2) - Math.sin(p2 * Math.PI * 2) * 22;
    rrect(ctx, bx - 14, by - 12, 28, 24, 5, '#0D9488', '#115E59', 1.8);
    drawSparkle(ctx, bx, by - 18, 6 * p2, '#F59E0B', t * 4);
    drawTag(ctx, cx - 10, cy - 68, 'pro 向前 + cure 操办', '#CCFBF1', '#0F766E', 10);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 42, '费心筹措取得', '#0D9488', p3, -0.05);
    ctx.restore();
  },

  'babble'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Chattering speaker at bottom-left
    drawPerson(ctx, cx - 116, cy + 20, 0.92 * p1, '#EA580C', {});
    // Chaotic flock of jumbled nonsense speech bubbles drifting & colliding
    const bubbles = [
      { x: -44, y: -26, txt: 'ba-ba~', w: 60 },
      { x: 24, y: -52, txt: 'blah?!', w: 58 },
      { x: 86, y: -18, txt: '叽里咕噜', w: 68 },
      { x: -2, y: 10, txt: '~?~...', w: 54 },
      { x: 76, y: 26, txt: '吧啦吧啦', w: 68 }
    ];
    bubbles.forEach((b, i) => {
      const bp = easeBack(clamp01((p2 - i * 0.12) / 0.45));
      if (bp > 0) {
        const bx = cx + b.x + Math.sin(t * 7 + i * 2) * 5;
        const by = cy + b.y + Math.cos(t * 6 + i) * 4;
        ctx.save(); ctx.translate(bx, by); ctx.scale(bp, bp);
        rrect(ctx, -b.w * 0.5, -14, b.w, 28, 12, '#FFEDD5', '#F97316', 1.8);
        ctx.fillStyle = '#C2410C'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(b.txt, 0, 4);
        ctx.restore();
      }
    });
    drawTag(ctx, cx - 108, cy - 68, '拟声 ba-ba', '#FFEDD5', '#C2410C', 11);
    if (p3 > 0) drawStamp(ctx, cx - 16, cy + 46, '吧啦含糊闲聊', '#EA580C', p3, -0.05);
    ctx.restore();
  },

  'stock'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Warehouse shelf rack frame
    rrect(ctx, cx - 126, cy - 54, 174, 102, 6, '#F8FAFC', '#64748B', 2.2);
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx - 126, cy - 4); ctx.lineTo(cx + 48, cy - 4); ctx.stroke();
    // Uniform blue inventory crates stacking neatly onto shelves
    const crates = 8;
    const shown = Math.floor(crates * p2 + 0.99);
    for (let i = 0; i < shown; i++) {
      const col = i % 4, row = Math.floor(i / 4);
      const x = cx - 116 + col * 40, y = cy + 6 - row * 48;
      rrect(ctx, x, y, 34, 34, 4, '#BAE6FD', '#0284C7', 1.8);
      ctx.strokeStyle = '#0369A1'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x + 8, y + 17); ctx.lineTo(x + 26, y + 17); ctx.stroke();
    }
    // Right side callout showing secondary meaning: "常规常备款"
    if (p2 > 0.4) {
      drawArrow(ctx, cx + 52, cy - 4, cx + 82, cy - 4, '#0284C7', 2.2, 7);
      rrect(ctx, cx + 86, cy - 30, 66, 52, 8, '#E0F2FE', '#0284C7', 2);
      ctx.fillStyle = '#0369A1'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('常备常规', cx + 119, cy - 8);
      ctx.fillText('(adj.)', cx + 119, cy + 10);
    }
    drawTag(ctx, cx - 40, cy - 72, '货架库存 (n.)', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy + 44, '常备库存常规', '#0284C7', p3, -0.06);
    ctx.restore();
  },

  'endemic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stylized broader world grid in muted slate
    rrect(ctx, cx - 148, cy - 64, 296, 114, 10, '#F8FAFC', '#CBD5E1', 1.8);
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1.2;
    for (let x = -100; x <= 100; x += 50) { ctx.beginPath(); ctx.moveTo(cx + x, cy - 64); ctx.lineTo(cx + x, cy + 50); ctx.stroke(); }
    // Highlighted specific endemic highland island encircled by dashed boundary
    ctx.fillStyle = '#D1FAE5'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.4; ctx.setLineDash([5, 3]);
    ctx.beginPath(); ctx.ellipse(cx - 10, cy - 4, 62 * p1, 42 * p1, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    // Rare blue-emerald orchid blooming strictly inside this region
    const blooms = [[-28, -10], [8, 8], [-6, -22]];
    blooms.forEach(([bx, by], i) => {
      const bp = clamp01((p2 - i * 0.16) / 0.55);
      if (bp > 0) {
        ctx.fillStyle = '#059669'; ctx.beginPath(); ctx.arc(cx + bx, cy + by, 8 * bp, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(cx + bx, cy + by, 4 * bp, 0, Math.PI * 2); ctx.fill();
      }
    });
    // Blocked outward spread cross outside border
    drawCross(ctx, cx + 88, cy - 12, 10 * p2, '#94A3B8', 2.2);
    drawTag(ctx, cx - 98, cy - 72, 'en 在内 + dem 地域', '#D1FAE5', '#065F46', 10);
    if (p3 > 0) drawStamp(ctx, cx + 68, cy + 32, '特定地域独有', '#059669', p3, 0.06);
    ctx.restore();
  },

  'impede'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Forward progress road
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 44); ctx.lineTo(cx + 148, cy + 44); ctx.stroke();
    // Runner straining forward from left to center, slowed by ankle chain
    const px = lerp(cx - 98, cx + 18, p2 * 0.65);
    drawPerson(ctx, px, cy + 12, 1.0 * p1, '#DC2626', {});
    drawArrow(ctx, px + 26, cy - 12, px + 88, cy - 12, '#94A3B8', 2.2, 8);
    // Heavy iron ball & taut chain locked onto runner's foot (im + ped = foot trapped)
    const ballX = cx - 118, ballY = cy + 32;
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3; ctx.setLineDash([5, 3]);
    ctx.beginPath(); ctx.moveTo(ballX + 14, ballY); ctx.lineTo(px - 6, cy + 36); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(ballX, ballY, 16 * p1, 0, Math.PI * 2); ctx.fill();
    // Red resistance barrier lines in front
    if (p2 > 0.3) {
      ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(px + 20, cy + 16); ctx.lineTo(px + 20, cy + 44); ctx.stroke();
    }
    drawTag(ctx, cx - 102, cy - 66, 'im 陷入 + ped 脚', '#FEE2E2', '#991B1B', 10);
    if (p3 > 0) drawStamp(ctx, cx + 68, cy - 42, '锁脚拖慢进程', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'parody'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: solemn classic framed portrait (原作)
    rrect(ctx, cx - 144, cy - 52, 92, 98, 6, '#F8FAFC', '#475569', 2.4);
    ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.arc(cx - 98, cy - 12, 22 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 108, cy - 18); ctx.lineTo(cx - 102, cy - 18); ctx.moveTo(cx - 94, cy - 18); ctx.lineTo(cx - 88, cy - 18);
    ctx.moveTo(cx - 105, cy - 2); ctx.lineTo(cx - 91, cy - 2); ctx.stroke();
    // Copying arrow
    drawArrow(ctx, cx - 44, cy - 4, cx + 22, cy - 4, '#EC4899', 2.6, 9);
    // Right: cheeky exaggerated parody easel with clown nose & crooked grin
    rrect(ctx, cx + 34, cy - 52, 96, 98, 6, '#FDF2F8', '#EC4899', 2.4);
    ctx.fillStyle = '#FCE7F3'; ctx.beginPath(); ctx.arc(cx + 82, cy - 12, 24 * p2, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.35) {
      // Goofy big red clown nose & wild eyes
      ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(cx + 82, cy - 10, 8 * p2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#BE185D'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx + 72, cy - 20, 4, 0, Math.PI * 2); ctx.arc(cx + 92, cy - 20, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 82, cy + 2, 11, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    }
    drawTag(ctx, cx - 98, cy - 68, '严肃原作', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 82, cy - 68, '恶搞戏仿', '#FCE7F3', '#BE185D', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '夸张模仿嘲弄', '#DB2777', p3, 0.05);
    ctx.restore();
  },

  'sartorial'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Bespoke navy wool cloth with white tailor chalk pattern for a sharp jacket lapel
    rrect(ctx, cx - 126, cy - 56, 252, 102, 8, '#312E81', '#4F46E5', 2);
    ctx.strokeStyle = '#E0E7FF'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 72, cy - 42); ctx.lineTo(cx - 24, cy + 32);
    ctx.lineTo(cx + 24, cy + 32); ctx.lineTo(cx + 72, cy - 42); ctx.stroke();
    // Crisp tailored lapel lines emerging as scissors glide along the chalk path
    ctx.setLineDash([]); ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 2.8;
    const cutX = lerp(cx - 72, cx - 24, p2), cutY = lerp(cy - 42, cy + 32, p2);
    ctx.beginPath(); ctx.moveTo(cx - 72, cy - 42); ctx.lineTo(cutX, cutY); ctx.stroke();
    // Gleaming tailor shears snipping along the cut point
    const snip = Math.abs(Math.sin(t * 18)) * 0.35;
    ctx.save(); ctx.translate(cutX, cutY);
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(24, -10 - snip * 14); ctx.moveTo(0, 0); ctx.lineTo(24, 10 + snip * 14); ctx.stroke();
    ctx.beginPath(); ctx.arc(-10, -7, 5, 0, Math.PI * 2); ctx.arc(-10, 7, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // Measuring tape bar at bottom
    rrect(ctx, cx - 110, cy + 34, 220, 10, 3, '#FEF08A', '#CA8A04', 1.2);
    drawTag(ctx, cx - 96, cy - 72, 'sartor = 裁缝', '#E0E7FF', '#3730A3', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy - 16, '金剪裁衣讲究', '#4F46E5', p3, -0.07);
    ctx.restore();
  },

  'canonize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Tall marble pedestal rising from bottom
    const pedH = 56 * p2;
    rrect(ctx, cx - 44, cy + 48 - pedH, 88, pedH, 4, '#FEF3C7', '#D97706', 2);
    // Ordinary figure lifted up onto the high pedestal
    const py = lerp(cy + 22, cy - 14, p2);
    drawPerson(ctx, cx, py, 0.92 * p1, '#B45309', {});
    // Golden saint's halo & radiating glorification beams appearing above head
    if (p2 > 0.3) {
      const hp = (p2 - 0.3) / 0.7;
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx, py - 34, 20 * hp, 6 * hp, 0, 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, cx - 56, py - 24, 10 * hp, '#F59E0B', t * 3);
      drawSparkle(ctx, cx + 56, py - 24, 10 * hp, '#F59E0B', -t * 3);
    }
    // Open sacred canon ledger on the left
    rrect(ctx, cx - 146, cy - 22, 62, 48, 5, '#FFFBEB', '#B45309', 1.8);
    ctx.fillStyle = '#92400E'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('圣徒名录', cx - 115, cy + 6);
    drawTag(ctx, cx + 104, cy - 66, '神化推崇', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 72, cy + 36, '奉上神坛封圣', '#D97706', p3, -0.06);
    ctx.restore();
  },

  'aberrant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Clean straight normal track heading due east
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 3; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 144, cy + 16); ctx.lineTo(cx + 144, cy + 16); ctx.stroke(); ctx.setLineDash([]);
    // Regular blue data nodes staying faithfully on track
    for (let i = 0; i < 6; i++) {
      if (i === 4) continue;
      ctx.fillStyle = '#3B82F6';
      ctx.beginPath(); ctx.arc(cx - 120 + i * 48, cy + 16, 7 * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Aberrant vivid purple node veering sharply upward off the normal track
    const ax = cx + 72, ay = lerp(cy + 16, cy - 48, p2);
    ctx.strokeStyle = '#9333EA'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx + 24, cy + 16); ctx.quadraticCurveTo(cx + 56, cy + 10, ax, ay); ctx.stroke();
    ctx.fillStyle = '#9333EA'; ctx.beginPath(); ctx.arc(ax, ay, 9.5, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.5) {
      ctx.strokeStyle = '#C084FC'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ax, ay, 16 + Math.sin(t * 14) * 3, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx - 96, cy + 44, '常规轨道', '#DBEAFE', '#1D4ED8', 11);
    drawTag(ctx, cx - 96, cy - 68, 'ab 偏离 + err 走偏', '#F3E8FF', '#6B21A8', 10);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 44, '偏轨异于常规', '#9333EA', p3, -0.05);
    ctx.restore();
  },

  'appreciable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Precision semicircular dial gauge on left-center
    const gx = cx - 22, gy = cy + 28;
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(gx, gy, 68 * p1, Math.PI, 0); ctx.stroke();
    // Highlighted cyan "perceptible / appreciable" arc zone
    ctx.strokeStyle = '#0EA5E9'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(gx, gy, 68 * p1, Math.PI, Math.PI + Math.PI * 0.78 * p2); ctx.stroke();
    // Swinging needle from imperceptible zero to unmistakably clear zone
    const ang = Math.PI + lerp(0.08, Math.PI * 0.78, p2);
    ctx.strokeStyle = '#0369A1'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(ang) * 56, gy + Math.sin(ang) * 56); ctx.stroke();
    ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(gx, gy, 7, 0, Math.PI * 2); ctx.fill();
    // Rising mercury bar indicator on right confirming appreciable change
    rrect(ctx, cx + 88, cy - 54, 24, 92, 12, '#F1F5F9', '#64748B', 1.8);
    const mh = lerp(10, 74, p2);
    rrect(ctx, cx + 92, cy + 34 - mh, 16, mh, 8, '#0EA5E9', null, 0);
    drawTag(ctx, cx - 114, cy + 44, '微不可察', '#F1F5F9', '#64748B', 10);
    drawTag(ctx, cx + 98, cy - 70, '清晰可感', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx + 44, cy + 44, '分量足可感知', '#0284C7', p3, -0.05);
    ctx.restore();
  }
});

// --- Bespoke Scenes 301-350 ---
Object.assign(SCENES, {
  // 301. persecute — 迫害，折磨：per-(一直)+secut(跟随) 阴影紧追不舍
  'persecute'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 42); ctx.lineTo(cx + 155, cy + 42); ctx.stroke();
    const runnerX = lerp(cx - 40, cx + 105, p2);
    const chaserX = lerp(cx - 125, cx + 48, p2);
    ctx.save(); ctx.globalAlpha = p1;
    for (let i = 0; i < 3; i++) {
      const sx = chaserX - i * 26;
      ctx.fillStyle = `rgba(127,29,29,${0.25 - i * 0.06})`;
      ctx.beginPath(); ctx.ellipse(sx, cy + 42, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    drawPerson(ctx, chaserX, cy + 8, 1.05, '#991b1b', { armL: -0.4, armR: -1.1 });
    drawArrow(ctx, chaserX + 20, cy + 4, runnerX - 24, cy + 6, '#dc2626', 2.5, 8);
    drawPerson(ctx, runnerX, cy + 12, 0.9, '#334155', { armL: 0.7, armR: -0.6 });
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const a = -0.5 + i * 0.45, r = 18 + Math.sin(t * 20 + i) * 3;
      ctx.beginPath(); ctx.moveTo(runnerX + Math.cos(a) * 14, cy - 18 + Math.sin(a) * 10);
      ctx.lineTo(runnerX + Math.cos(a) * (r + 8), cy - 22 + Math.sin(a) * 14); ctx.stroke();
    }
    drawTag(ctx, cx - 95, cy - 68, 'per- 一直紧追', '#fee2e2', '#991b1b', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 52, '迫害折磨', '#b91c1c', 0.8 + 0.2 * p3, -0.08);
  },

  // 302. align — 使排成一行；调准，校准
  'align'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy); ctx.lineTo(cx - 150 + 300 * p1, cy); ctx.stroke();
    ctx.restore();
    const offsets = [-46, 38, -32, 44, -26], rots = [-0.35, 0.42, -0.28, 0.31, -0.22];
    const colors = ['#38bdf8', '#0284c7', '#0ea5e9', '#0369a1', '#0284c7'];
    for (let i = 0; i < 5; i++) {
      const x = cx - 108 + i * 54, y = cy + lerp(offsets[i], 0, p2);
      const rot = lerp(rots[i], 0, p2);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = p1;
      rrect(ctx, -17, -17, 34, 34, 6, colors[i], '#0c4a6e', 1.8);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (p2 > 0.85) {
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 140, cy); ctx.lineTo(cx + 140, cy); ctx.stroke();
      drawSparkle(ctx, cx + 142, cy, 8 * p3, '#10b981', t * 3);
    }
    drawTag(ctx, cx - 85, cy - 68, '基准线对齐', '#e0f2fe', '#0369a1', 11);
    if (p3 > 0.02) drawStamp(ctx, cx + 78, cy - 52, '排齐校准', '#0369a1', 0.8 + 0.2 * p3, -0.06);
  },

  // 303. prude — 过分正经的人：看到露脚踝就捂眼脸红大惊小怪
  'prude'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧小画框（普通艺术剪影）
    rrect(ctx, cx - 140, cy - 42, 74, 88, 6, '#fef3c7', '#b45309', 2);
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 103, cy - 14, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 103, cy - 2); ctx.lineTo(cx - 103, cy + 24);
    ctx.moveTo(cx - 118, cy + 12); ctx.lineTo(cx - 88, cy + 12); ctx.stroke();
    // 右侧过分正经的人：高领、紧绷、脸红、举扇遮眼
    const px = cx + 45, py = cy + 6;
    ctx.fillStyle = '#1e293b';
    ctx.beginPath(); ctx.moveTo(px - 28, py + 45); ctx.lineTo(px - 18, py - 8); ctx.lineTo(px + 18, py - 8); ctx.lineTo(px + 28, py + 45); ctx.closePath(); ctx.fill();
    rrect(ctx, px - 12, py - 18, 24, 14, 3, '#f8fafc', '#334155', 1.5);
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(px, py - 34, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = `rgba(239,68,68,${0.15 + 0.65 * p2})`;
    ctx.beginPath(); ctx.arc(px - 9, py - 30, 5, 0, Math.PI * 2); ctx.arc(px + 9, py - 30, 5, 0, Math.PI * 2); ctx.fill();
    // 遮眼折扇随 p2 抬起
    const fanY = lerp(py + 12, py - 36, p2);
    ctx.fillStyle = '#a855f7'; ctx.beginPath(); ctx.moveTo(px - 16, fanY + 12);
    ctx.arc(px - 16, fanY + 12, 26, -Math.PI * 0.95, -Math.PI * 0.25); ctx.closePath(); ctx.fill();
    if (p2 > 0.35) drawTag(ctx, px + 56, cy - 66, '有伤风化!', '#fee2e2', '#b91c1c', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 10, cy + 44, '过分正经', '#7e22ce', 0.8 + 0.2 * p3, -0.05);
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
    drawGem(realX, cy - 8, '#38bdf8', '#0284c7');
    drawTag(ctx, realX, cy + 28, '真品', '#e0f2fe', '#0369a1', 10);
    if (p2 > 0.05) {
      ctx.save(); ctx.globalAlpha = p2;
      drawGem(fakeX, cy - 8, '#bae6fd', '#64748b');
      drawTag(ctx, fakeX, cy + 28, '复制品', '#f1f5f9', '#475569', 10);
      ctx.restore();
    }
    drawArrow(ctx, fakeX + 28, cy - 8, cx + 78, cy - 8, '#f59e0b', 2.2, 7);
    drawPerson(ctx, cx + 108, cy + 2, 0.95, '#475569', { armL: -0.7 });
    if (p2 > 0.55) drawTag(ctx, cx + 108, cy - 52, '上当了!', '#fef3c7', '#b45309', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 15, cy - 64, '欺骗/仿品', '#d97706', 0.8 + 0.2 * p3, -0.06);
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
      drawSparkle(ctx, rx, ry, 4 + (i % 3) * 2, i % 2 ? '#a78bfa' : '#38bdf8', t * 2 + i);
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy + 36, '空灵飘逸', '#6d28d9', 0.8 + 0.2 * p3, -0.07);
  },

  // 306. grieve — （使）感到悲伤：心头压巨石+蓝雨滴落
  'grieve'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 沉重乌云
    ctx.fillStyle = '#64748b';
    ctx.beginPath(); ctx.arc(cx - 28, cy - 62, 22, 0, Math.PI * 2); ctx.arc(cx, cy - 68, 28, 0, Math.PI * 2); ctx.arc(cx + 30, cy - 62, 20, 0, Math.PI * 2); ctx.fill();
    // 坠落的沉重石块压向心形
    const stoneY = lerp(cy - 54, cy - 6, p2);
    rrect(ctx, cx - 34, stoneY - 18, 68, 30, 6, '#334155', '#0f172a', 2);
    ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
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
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 42, '深感悲痛', '#1d4ed8', 0.8 + 0.2 * p3, 0.07);
  },

  // 307. impetuous — 冲动的，猛烈的：不顾警示红灯直接撞破护栏
  'impetuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 警示栏杆（在 cx + 10）
    const broken = clamp01((p2 - 0.45) / 0.35);
    ctx.save(); ctx.translate(cx + 12, cy + 40); ctx.rotate(broken * 1.15);
    rrect(ctx, -5, -72, 10, 72, 3, '#ef4444', '#7f1d1d', 1.6);
    ctx.restore();
    drawTag(ctx, cx + 12, cy - 52, 'STOP', '#fee2e2', '#dc2626', 11);
    // 猛冲的火箭箭头/冲锋体
    const ox = lerp(cx - 135, cx + 95, p2);
    for (let i = 1; i <= 4; i++) {
      ctx.strokeStyle = `rgba(249,115,22,${0.65 - i * 0.13})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox - 24 - i * 14, cy + (i % 2 ? -8 : 8)); ctx.lineTo(ox - 10, cy + (i % 2 ? -8 : 8)); ctx.stroke();
    }
    ctx.fillStyle = '#ea580c'; ctx.strokeStyle = '#7c2d12'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ox + 26, cy); ctx.lineTo(ox - 16, cy - 18); ctx.lineTo(ox - 8, cy); ctx.lineTo(ox - 16, cy + 18); ctx.closePath();
    ctx.fill(); ctx.stroke();
    if (broken > 0.1) {
      for (let i = 0; i < 4; i++) drawSparkle(ctx, cx + 22 + broken * (18 + i * 9), cy - 14 + i * 10, 6 * (1 - broken * 0.4), '#f59e0b', i + t * 5);
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 72, cy - 56, '冲动猛烈', '#c2410c', 0.8 + 0.2 * p3, -0.08);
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
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + t * 0.8;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 28, cy - 16 + Math.sin(a) * 28);
      ctx.lineTo(cx + Math.cos(a) * (36 + 26 * p2), cy - 16 + Math.sin(a) * (36 + 26 * p2)); ctx.stroke();
    }
    // 台座与核心杰出人物，周围仰望的小人物
    rrect(ctx, cx - 28, cy + 20, 56, 24, 4, '#fef3c7', '#d97706', 1.8);
    drawPerson(ctx, cx, cy - 12, 1.05, '#b45309', { armL: -0.6, armR: -0.6 });
    drawPerson(ctx, cx - 92, cy + 16, 0.72, '#94a3b8');
    drawPerson(ctx, cx + 92, cy + 16, 0.72, '#94a3b8');
    drawSparkle(ctx, cx, cy - 58, 10 * p2, '#eab308', t * 2);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 54, '杰出泰斗', '#b45309', 0.8 + 0.2 * p3, -0.06);
  },

  // 309. scuff — 磨损；脚步拖沓：皮鞋贴粗糙地面拖行留下刮痕
  'scuff'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 粗糙地板
    rrect(ctx, cx - 150, cy + 24, 300, 26, 4, '#e2e8f0', '#94a3b8', 1.5);
    const sx = lerp(cx - 105, cx + 65, p2);
    // 拖行留下的深色磨损刮痕
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 110, cy + 28 + i * 5); ctx.lineTo(sx - 10, cy + 28 + i * 5); ctx.stroke();
    }
    // 拖沓前进的皮鞋
    ctx.fillStyle = '#78350f'; ctx.strokeStyle = '#451a03'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx - 34, cy + 22); ctx.lineTo(sx - 34, cy - 12); ctx.lineTo(sx - 4, cy - 12);
    ctx.quadraticCurveTo(sx + 18, cy - 6, sx + 34, cy + 10); ctx.lineTo(sx + 34, cy + 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 鞋头擦花斑纹与飞溅碎屑
    if (p2 > 0.2) {
      ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(sx + 14, cy + 6); ctx.lineTo(sx + 26, cy + 16);
      ctx.moveTo(sx + 18, cy + 4); ctx.lineTo(sx + 29, cy + 12); ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      for (let i = 0; i < 4; i++) ctx.fillRect(sx - 20 - i * 8, cy + 16 - (i % 2) * 5, 3, 3);
    }
    drawTag(ctx, cx - 88, cy - 58, '拖脚蹭地→磨损', '#fef3c7', '#92400e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 52, '磨损拖沓', '#78350f', 0.8 + 0.2 * p3, 0.06);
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
    drawPerson(ctx, cx + 88 + p2 * 16, cy + 12, 0.92, '#475569', { armL: -1.2 });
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
    rrect(ctx, oldX - 52, oldY - 22, 104, 44, 8, '#cbd5e1', '#64748b', 2);
    ctx.fillStyle = '#475569'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('OLD v1.0', oldX, oldY + 5);
    if (p2 > 0.6) drawCross(ctx, oldX + 36, oldY, 10, '#ef4444', 2.2);
    ctx.restore();
    // 新版 v2.0 从上方降落稳坐其上
    const newY = lerp(cy - 78, cy - 12, easeBack(p2));
    rrect(ctx, cx - 58, newY - 24, 116, 48, 8, '#2563eb', '#1e3a8a', 2.2);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('NEW v2.0', cx, newY + 5);
    drawArrow(ctx, cx, cy - 66, cx, newY - 28, '#3b82f6', 2, 7);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy + 36, '取代替代', '#1d4ed8', 0.8 + 0.2 * p3, -0.06);
  },

  // 312. stupor — 迟钝，麻痹，无知觉：头顶暂停符号与昏沉螺旋，感官离线
  'stupor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 呆坐人影
    ctx.fillStyle = '#94a3b8';
    rrect(ctx, cx - 32, cy + 8, 64, 42, 14, '#cbd5e1', '#64748b', 2);
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy - 18, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 螺旋迷糊双眼
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.6;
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
    rrect(ctx, cx - 22, cy - 76, 44, 24, 6, `rgba(100,116,139,${0.25 + 0.65 * pauseAlpha})`, '#475569', 1.6);
    ctx.fillStyle = '#fff'; ctx.fillRect(cx - 7, cy - 70, 5, 12); ctx.fillRect(cx + 2, cy - 70, 5, 12);
    drawTag(ctx, cx - 96, cy - 28, '感官宕机', '#f1f5f9', '#475569', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 28, '昏沉麻痹', '#475569', 0.8 + 0.2 * p3, 0.07);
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
      ctx.fillStyle = i % 2 ? '#eff6ff' : '#dbeafe'; ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x2, y2 + 76); ctx.lineTo(x1, y1 + 76); ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (p2 > 0.45) {
        ctx.strokeStyle = `rgba(30,64,175,${(p2 - 0.45) / 0.55})`; ctx.lineWidth = 2;
        for (let l = 0; l < 3; l++) {
          ctx.beginPath(); ctx.moveTo(x1 + 8, y1 + 20 + l * 18); ctx.lineTo(x2 - 8, y2 + 20 + l * 18); ctx.stroke();
        }
      }
    }
    drawArrow(ctx, cx - 30, cy - 58, cx - 115, cy - 58, '#2563eb', 2, 7);
    drawArrow(ctx, cx + 30, cy - 58, cx + 115, cy - 58, '#2563eb', 2, 7);
    drawTag(ctx, cx, cy - 72, 'ex-展开 plic-褶皱', '#dbeafe', '#1e40af', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy + 44, '详细阐释', '#1d4ed8', 0.8 + 0.2 * p3, -0.05);
  },

  // 314. dismay — 使失去勇气；使不安：dis(剥夺)+may(力量) 能量盾裂开、勇气条骤降
  'dismay'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧勇气能量柱骤降
    rrect(ctx, cx - 125, cy - 52, 26, 94, 6, '#f1f5f9', '#475569', 2);
    const fillH = lerp(86, 12, p2);
    rrect(ctx, cx - 121, cy + 38 - fillH, 18, fillH, 4, p2 < 0.5 ? '#10b981' : '#ef4444');
    drawTag(ctx, cx - 112, cy - 68, '勇气/力量', '#f1f5f9', '#334155', 10);
    // 中央盾牌出现裂缝并错开
    const gap = p2 * 10;
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - gap, cy - 42); ctx.lineTo(cx - 38 - gap, cy - 26); ctx.lineTo(cx - 30 - gap, cy + 20); ctx.lineTo(cx - gap, cy + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + gap, cy - 42); ctx.lineTo(cx + 38 + gap, cy - 26); ctx.lineTo(cx + 30 + gap, cy + 20); ctx.lineTo(cx + gap, cy + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 右侧惊愕垂头人物
    drawPerson(ctx, cx + 92, cy + 8, 0.95, '#475569', { armL: 0.4, armR: 0.4 });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 76, cy - 54, '沮丧惊愕', '#b91c1c', 0.8 + 0.2 * p3, -0.07);
  },

  // 315. drawl — 慢吞吞地说：语音气泡像拉面一样被缓慢拉长
  'drawl'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    drawPerson(ctx, cx - 115, cy + 12, 0.95, '#334155');
    // 被拉长的对话气泡
    const bw = lerp(58, 206, p2);
    rrect(ctx, cx - 78, cy - 34, bw, 46, 16, '#fef3c7', '#d97706', 2);
    // 拖长的低频舒缓声波
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= bw - 24; x += 4) {
      const y = cy - 11 + Math.sin(x * lerp(0.24, 0.07, p2) - t * 3) * 10;
      if (x === 0) ctx.moveTo(cx - 66 + x, y); else ctx.lineTo(cx - 66 + x, y);
    }
    ctx.stroke();
    // 蜗牛小图标提示慢速
    const sx = lerp(cx - 50, cx + 60, p2);
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(sx, cy + 38, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#92400e'; ctx.fillRect(sx - 12, cy + 44, 28, 6);
    drawTag(ctx, cx + 10, cy - 62, 'draw 拉长语调', '#fef3c7', '#92400e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy + 38, '慢吞吞说', '#b45309', 0.8 + 0.2 * p3, -0.05);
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
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx - 115, cy); ctx.quadraticCurveTo(cx - 70, cy - 32, cx - 25, cy);
    ctx.quadraticCurveTo(cx - 70, cy + 32, cx - 115, cy); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0369a1'; ctx.beginPath(); ctx.arc(cx - 70 + Math.cos(ang) * 7, cy + Math.sin(ang) * 6, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx - 67, cy - 3, 3.5, 0, Math.PI * 2); ctx.fill();
    // 右侧被清晰识别的3个风险/事实节点
    const pts = [[cx + 55, cy - 42], [cx + 88, cy + 4], [cx + 46, cy + 40]];
    pts.forEach(([px, py], i) => {
      const lit = p2 > i * 0.28 + 0.15;
      ctx.fillStyle = lit ? '#10b981' : '#cbd5e1';
      ctx.beginPath(); ctx.arc(px, py, lit ? 10 : 7, 0, Math.PI * 2); ctx.fill();
      if (lit) drawSparkle(ctx, px + 14, py - 10, 5, '#0ea5e9', t * 3 + i);
    });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 64, cy - 58, '清晰意识到', '#0369a1', 0.8 + 0.2 * p3, -0.06);
  },

  // 317. perilous — 危险的：悬崖间摇晃的独木窄桥+下方尖石与闪电
  'perilous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左右峭壁
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.moveTo(cx - 160, cy + 62); ctx.lineTo(cx - 160, cy + 4); ctx.lineTo(cx - 82, cy + 4); ctx.lineTo(cx - 95, cy + 62); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 160, cy + 62); ctx.lineTo(cx + 160, cy + 4); ctx.lineTo(cx + 82, cy + 4); ctx.lineTo(cx + 95, cy + 62); ctx.closePath(); ctx.fill();
    // 深渊尖石
    ctx.fillStyle = '#334155';
    for (let i = 0; i < 5; i++) {
      const rx = cx - 64 + i * 32;
      ctx.beginPath(); ctx.moveTo(rx - 14, cy + 62); ctx.lineTo(rx, cy + 32 + (i % 2) * 8); ctx.lineTo(rx + 14, cy + 62); ctx.closePath(); ctx.fill();
    }
    // 摇晃的窄桥与行走者
    const sag = Math.sin(t * 14) * 5 * p2;
    ctx.strokeStyle = '#92400e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 84, cy + 4); ctx.quadraticCurveTo(cx, cy + 16 + sag, cx + 84, cy + 4); ctx.stroke();
    const wx = lerp(cx - 68, cx + 18, p2), wy = cy - 16 + sag * 0.7;
    drawPerson(ctx, wx, wy, 0.78, '#dc2626', { armL: -0.9, armR: -0.9 });
    // 上方警示三角
    ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 82); ctx.lineTo(cx - 18, cy - 50); ctx.lineTo(cx + 18, cy - 50); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dc2626'; ctx.font = 'bold 15px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', cx, cy - 56);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 86, cy - 56, '危机四伏', '#b91c1c', 0.8 + 0.2 * p3, 0.07);
  },

  // 318. twig — 了解（熟词僻义）：抓住一根小树枝线索，灯泡豁然点亮
  'twig'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧小树枝 (twig) 化作线索箭头
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 135, cy + 28); ctx.quadraticCurveTo(cx - 82, cy + 8, cx - 38, cy - 22); ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 88, cy + 8); ctx.lineTo(cx - 102, cy - 16); ctx.stroke();
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.ellipse(cx - 34, cy - 26, 10, 5, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx - 105, cy - 20, 8, 4, -0.9, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 90, cy + 46, 'n.小树枝(线索)', '#dcfce7', '#166534', 10);
    // 右侧人物头顶灯泡瞬间点亮
    drawArrow(ctx, cx - 20, cy - 6, cx + 32, cy - 6, '#f59e0b', 2.2, 7);
    drawPerson(ctx, cx + 72, cy + 18, 0.9, '#334155');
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
    rrect(ctx, cx - 118, cy - 46, 236, 98, 6, '#78350f', '#451a03', 2);
    rrect(ctx, cx - 110, cy - 40, 108, 86, 3, '#fef9c3', '#ca8a04', 1.6);
    rrect(ctx, cx + 2, cy - 40, 108, 86, 3, '#f8fafc', '#cbd5e1', 1.5);
    // 左页文字逐行显现
    ctx.fillStyle = '#b45309'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('PROLOGUE', cx - 56, cy - 20);
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      const len = clamp01((p2 - i * 0.16) / 0.25) * 74;
      if (len > 0) { ctx.beginPath(); ctx.moveTo(cx - 94, cy - 4 + i * 12); ctx.lineTo(cx - 94 + len, cy - 4 + i * 12); ctx.stroke(); }
    }
    ctx.fillStyle = '#94a3b8'; ctx.font = '11px sans-serif'; ctx.fillText('Chapter 1 ...', cx + 56, cy + 4);
    drawArrow(ctx, cx - 56, cy - 66, cx - 56, cy - 44, '#d97706', 2.2, 7);
    drawTag(ctx, cx - 56, cy - 78, '正文之前(pro-)', '#fef3c7', '#92400e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 68, cy - 60, '开场序言', '#b45309', 0.8 + 0.2 * p3, 0.06);
  },

  // 320. loquacious — 话多的：一人滔滔不绝涌出满屏对话气泡，听众招架不住
  'loquacious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    drawPerson(ctx, cx - 108, cy + 16, 0.95, '#0284c7', { armR: -0.9 + Math.sin(t * 16) * 0.25 });
    drawPerson(ctx, cx + 115, cy + 16, 0.9, '#64748b', { armL: -1.1 });
    // 源源不断涌出的气泡群
    const bubbles = [
      [-62, -26, 46, 22, 'blah..'], [-18, -54, 54, 24, 'and then'], [32, -30, 48, 22, 'also!'],
      [-36, 4, 52, 22, 'listen'], [22, 6, 56, 22, 'blah blah'], [-6, -24, 44, 20, 'wait!']
    ];
    bubbles.forEach(([bx, by, bw, bh, txt], i) => {
      const k = clamp01((p2 - i * 0.11) / 0.25);
      if (k <= 0) return;
      ctx.save(); ctx.translate(cx + bx, cy + by); ctx.scale(easeBack(k), easeBack(k));
      rrect(ctx, -bw / 2, -bh / 2, bw, bh, 10, i % 2 ? '#e0f2fe' : '#bae6fd', '#0284c7', 1.5);
      ctx.fillStyle = '#0369a1'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(txt, 0, 3);
      ctx.restore();
    });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 62, '滔滔不绝', '#0369a1', 0.8 + 0.2 * p3, 0.07);
  },

  // 321. peel — 剥去...的皮；脱去衣服：香蕉皮向两侧卷曲剥开露出果肉
  'peel'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 内部淡黄果肉
    rrect(ctx, cx - 16, cy - 54, 32, 96, 15, '#fef9c3', '#ca8a04', 1.8);
    // 左瓣剥开的果皮
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2;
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
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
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
    rrect(ctx, 4, -5, 58, 10, 2, '#f97316', '#9a3412', 1.5);
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.moveTo(4, -5); ctx.lineTo(-8, 0); ctx.lineTo(4, 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(-7, 0, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 92, cy - 42, '简要速记', '#b45309', 0.8 + 0.2 * p3, 0.08);
  },

  // 323. evict — 赶出，逐出：房屋门口贴驱逐令，房客与行李被推出门外
  'evict'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧房屋轮廓与大门
    rrect(ctx, cx - 142, cy - 32, 96, 82, 4, '#f1f5f9', '#475569', 2);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.moveTo(cx - 152, cy - 32); ctx.lineTo(cx - 94, cy - 72); ctx.lineTo(cx - 36, cy - 32); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 80, cy - 6, 30, 56, 2, '#94a3b8', '#334155', 1.8);
    // 门上红色驱逐通知
    rrect(ctx, cx - 76, cy + 4, 22, 16, 2, '#fee2e2', '#dc2626', 1.2);
    // 房客和纸箱被赶出向右移动
    const tx = lerp(cx - 24, cx + 92, p2);
    drawArrow(ctx, cx - 42, cy + 16, tx - 26, cy + 16, '#dc2626', 2.8, 8);
    drawPerson(ctx, tx, cy + 12, 0.9, '#334155');
    rrect(ctx, tx + 18, cy + 24, 24, 22, 3, '#d97706', '#78350f', 1.6);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 74, cy - 56, '强制逐出', '#b91c1c', 0.8 + 0.2 * p3, -0.07);
  },

  // 324. prosaic — 单调的，常见的：色彩与星星褪去，变成灰白单调的横格流水账
  'prosaic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧残余诗意星星渐隐
    ctx.save(); ctx.globalAlpha = 1 - p2 * 0.85;
    drawSparkle(ctx, cx - 108, cy - 34, 14, '#ec4899', t * 2);
    drawSparkle(ctx, cx - 84, cy + 20, 10, '#8b5cf6', -t * 2);
    drawTag(ctx, cx - 105, cy - 64, '诗意', '#fce7f3', '#be185d', 10);
    ctx.restore();
    // 中右：平铺直叙的灰白单调散文表格纸
    rrect(ctx, cx - 48, cy - 54, 168, 108, 6, '#f8fafc', '#94a3b8', 2);
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const y = cy - 36 + i * 16;
      const wLine = lerp(40 + (i % 3) * 28, 136, p2);
      ctx.beginPath(); ctx.moveTo(cx - 32, y); ctx.lineTo(cx - 32 + wLine, y); ctx.stroke();
    }
    drawTag(ctx, cx + 36, cy - 68, 'prose 平淡流水账', '#f1f5f9', '#475569', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 76, cy + 40, '平淡单调', '#64748b', 0.8 + 0.2 * p3, -0.05);
  },

  // 325. euphonious — 悦耳的：五线谱上和谐柔美的金色声波与跳动音符
  'euphonious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 五线谱
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.2;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 145, cy + i * 11); ctx.lineTo(cx + 145, cy + i * 11); ctx.stroke();
    }
    // 和谐金色正弦乐声波
    ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.8;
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
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath(); ctx.ellipse(cx + nx, cy + ny + bob, 7, 5, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx + nx + 6, cy + ny + bob); ctx.lineTo(cx + nx + 6, cy + ny - 26 + bob); ctx.stroke();
      drawSparkle(ctx, cx + nx + 14, cy + ny - 24 + bob, 4, '#f59e0b', t * 3 + i);
    });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 58, '悦耳动听', '#0284c7', 0.8 + 0.2 * p3, -0.06);
  },

  // 326. banish — 驱逐出境：城堡国界外立起禁令牌，人被放逐到边境之外
  'banish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧城墙与国界线
    rrect(ctx, cx - 150, cy - 28, 72, 76, 3, '#cbd5e1', '#475569', 2);
    for (let i = 0; i < 4; i++) ctx.fillRect(cx - 148 + i * 18, cy - 38, 12, 10);
    ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 32, cy - 72); ctx.lineTo(cx - 32, cy + 56); ctx.stroke();
    ctx.restore();
    // 红色禁令标志 (ban)
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 32, cy - 42, 14, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 42, cy - 52); ctx.lineTo(cx - 22, cy - 32); ctx.stroke();
    // 人物被驱逐跨越国界远去
    const px = lerp(cx - 58, cx + 112, p2);
    drawArrow(ctx, cx - 14, cy + 12, px - 22, cy + 12, '#dc2626', 2.4, 8);
    drawPerson(ctx, px, cy + 12, lerp(0.95, 0.72, p2), '#64748b');
    drawTag(ctx, cx + 68, cy + 48, '境外流放', '#fee2e2', '#991b1b', 10);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 72, cy - 56, '驱逐出境', '#b91c1c', 0.8 + 0.2 * p3, 0.06);
  },

  // 327. hack — 乱砍开辟；雇佣文人；搞定/忍受：重刃劈开荆棘丛开辟通道
  'hack'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 茂密荆棘丛随劈砍向左右分开露出中间道路
    const spread = p2 * 56;
    ctx.fillStyle = '#15803d'; ctx.strokeStyle = '#14532d'; ctx.lineWidth = 1.8;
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
    rrect(ctx, -4, -52, 12, 42, 3, '#cbd5e1', '#334155', 1.8);
    rrect(ctx, -3, -10, 8, 22, 2, '#92400e', '#451a03', 1.5);
    ctx.restore();
    drawTag(ctx, cx - 94, cy - 66, '劈砍开辟/雇佣文人', '#dcfce7', '#166534', 10);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 54, '乱砍开辟', '#15803d', 0.8 + 0.2 * p3, -0.07);
  },

  // 328. hodgepodge — 大杂烩：齿轮、胡萝卜、时钟、音符全倒进摇晃大炖锅
  'hodgepodge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    const shake = Math.sin(t * 22) * 3 * p2;
    // 飞入锅里的风马牛不相及物件
    const items = [[-78, -68, '#ef4444'], [-26, -78, '#3b82f6'], [32, -74, '#f59e0b'], [80, -64, '#10b981']];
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
    ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, -58, -8, 116, 12, 5, '#475569', '#0f172a', 1.8);
    ctx.restore();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 50, '大杂烩', '#b45309', 0.8 + 0.2 * p3, 0.07);
  },

  // 329. specious — 似是而非的，欺骗性的：金光外壳滑开，露出空心虚假内里
  'specious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 内层：空心且打满红叉的虚假核心
    rrect(ctx, cx - 58, cy - 42, 116, 84, 10, '#fef2f2', '#dc2626', 2);
    drawCross(ctx, cx, cy, 22, '#ef4444', 3.5);
    drawTag(ctx, cx, cy + 32, '逻辑空洞', '#fee2e2', '#991b1b', 10);
    // 外层：金光闪闪看似完美的“真理”壳，随 p2 向左滑开露馅
    const slideX = lerp(0, -86, p2);
    ctx.save(); ctx.translate(slideX, 0);
    rrect(ctx, cx - 60, cy - 44, 120, 88, 10, '#fde047', '#ca8a04', 2.4);
    ctx.fillStyle = '#854d0e'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('看似完美', cx, cy + 4);
    drawSparkle(ctx, cx - 44, cy - 30, 7, '#f59e0b', t * 3);
    ctx.restore();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 86, cy - 52, '似是而非', '#b91c1c', 0.8 + 0.2 * p3, -0.07);
  },

  // 330. lank — 细长瘦弱的；柔软松弛的：细长茎干与湿发在微风中软塌下垂
  'lank'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 花盆与细长软塌弯曲的茎
    ctx.fillStyle = '#b45309';
    ctx.beginPath(); ctx.moveTo(cx - 58, cy + 52); ctx.lineTo(cx - 66, cy + 20); ctx.lineTo(cx - 22, cy + 20); ctx.lineTo(cx - 30, cy + 52); ctx.closePath(); ctx.fill();
    const droop = p2 * 64 + Math.sin(t * 4) * 4;
    ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 44, cy + 20);
    ctx.bezierCurveTo(cx - 44, cy - 68, cx + 12, cy - 72 + droop * 0.4, cx + 32, cy - 46 + droop); ctx.stroke();
    // 下垂叶片
    ctx.fillStyle = '#4ade80';
    ctx.beginPath(); ctx.ellipse(cx + 34, cy - 38 + droop, 14, 5, 1.1, 0, Math.PI * 2); ctx.fill();
    // 右侧软塌垂顺长发轮廓
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const hx = cx + 76 + i * 9;
      ctx.beginPath(); ctx.moveTo(hx, cy - 52); ctx.quadraticCurveTo(hx + p2 * 8, cy - 6, hx + p2 * 4, cy + 38); ctx.stroke();
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 86, cy - 58, '瘦长软塌', '#15803d', 0.8 + 0.2 * p3, -0.06);
  },

  // 331. charade — 装模作样；动作字谜：聚光灯下举起笑脸假面具，移开后露出冷漠真相
  'charade'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 顶部红色舞台幕布
    ctx.fillStyle = '#991b1b';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy - 86); ctx.quadraticCurveTo(cx - 75, cy - 46, cx, cy - 86);
    ctx.quadraticCurveTo(cx + 75, cy - 46, cx + 148, cy - 86); ctx.lineTo(cx + 148, cy - 92); ctx.lineTo(cx - 148, cy - 92); ctx.closePath(); ctx.fill();
    // 真实冷漠的脸
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 12, cy + 2, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#334155'; ctx.fillRect(cx - 24, cy - 6, 8, 3); ctx.fillRect(cx - 4, cy - 6, 8, 3);
    ctx.beginPath(); ctx.moveTo(cx - 22, cy + 14); ctx.lineTo(cx - 2, cy + 14); ctx.stroke();
    // 浮夸笑脸面具随 p2 向右移开
    const mx = cx - 12 + p2 * 76;
    ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(mx, cy + 2, 33, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#854d0e'; ctx.beginPath(); ctx.arc(mx - 11, cy - 6, 3.5, 0, Math.PI * 2); ctx.arc(mx + 11, cy - 6, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#854d0e'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(mx, cy + 4, 14, 0.15, Math.PI - 0.15); ctx.stroke();
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(mx + 22, cy + 26); ctx.lineTo(mx + 42, cy + 54); ctx.stroke();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 92, cy + 44, '装模作样', '#b91c1c', 0.8 + 0.2 * p3, -0.06);
  },

  // 332. asperity — 粗暴；艰苦：锯齿尖刺状的粗暴言辞气泡与寒风冰棱
  'asperity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧人物发出锯齿尖刺状话语
    drawPerson(ctx, cx - 112, cy + 14, 0.92, '#991b1b', { armR: -0.9 });
    const spikes = 14, rOut = lerp(24, 52, p2), rIn = lerp(18, 28, p2);
    ctx.fillStyle = '#fee2e2'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i / (spikes * 2)) * Math.PI * 2 + t * 0.6;
      const r = i % 2 === 0 ? rOut : rIn;
      const x = cx - 4 + Math.cos(a) * r, y = cy - 4 + Math.sin(a) * (r * 0.78);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#991b1b'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ROUGH!', cx - 4, cy);
    // 右侧被扎退缩的人物与寒风线
    drawPerson(ctx, cx + 98 + p2 * 14, cy + 16, 0.88, '#475569');
    ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(cx + 68, cy - 52 + i * 12); ctx.lineTo(cx + 124, cy - 52 + i * 12); ctx.stroke();
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 62, '粗暴艰苦', '#b91c1c', 0.8 + 0.2 * p3, 0.07);
  },

  // 333. restive — 急躁的，难以管束的：缰绳拉扯下原地倔强扬蹄的烈马轮廓
  'restive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧拉缰绳的人
    drawPerson(ctx, cx - 108, cy + 12, 0.92, '#334155', { armR: -0.4 });
    // 右侧倔强摇晃/扬蹄的烈马简笔轮廓
    const kick = Math.sin(t * 20) * 8 * p2, rear = Math.sin(t * 14) * 0.14 * p2;
    ctx.save(); ctx.translate(cx + 42, cy + 16); ctx.rotate(rear);
    rrect(ctx, -32, -20, 64, 30, 12, '#92400e', '#451a03', 2);
    ctx.fillStyle = '#92400e';
    ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(-42, -48); ctx.lineTo(-24, -52); ctx.lineTo(-8, -18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#451a03'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, 10); ctx.lineTo(-30 - kick, 36); ctx.moveTo(22, 10); ctx.lineTo(28 + kick, 36); ctx.stroke();
    ctx.restore();
    // 紧绷抖动的缰绳
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx - 90, cy + 4); ctx.quadraticCurveTo(cx - 42, cy - 18 + kick * 0.5, cx + 6, cy - 26); ctx.stroke();
    drawTag(ctx, cx - 72, cy - 66, '≠ 爱休息! 倔马难驯', '#fef3c7', '#92400e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 56, '焦躁难驯', '#b45309', 0.8 + 0.2 * p3, -0.06);
  },

  // 334. profusion — 丰富，大量；挥霍：倾斜丰饶角倾泻出满地金币与鲜花
  'profusion'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧倾斜的丰饶角/巨罐
    ctx.fillStyle = '#d97706'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy - 52); ctx.lineTo(cx - 56, cy - 34); ctx.lineTo(cx - 72, cy + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#451a03'; ctx.beginPath(); ctx.ellipse(cx - 64, cy - 7, 10, 28, 0.28, 0, Math.PI * 2); ctx.fill();
    // 大量倾泻而出的彩色花果与金币
    const colors = ['#facc15', '#ec4899', '#22c55e', '#f97316', '#a855f7', '#eab308'];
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
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 34, cy + 44); ctx.lineTo(cx + 34, cy + 32);
    ctx.moveTo(cx - 34, cy + 32); ctx.lineTo(cx + 34, cy + 44); ctx.stroke();
    // 火焰随 p2 被浇灭缩小
    const fireS = clamp01(1 - (p2 - 0.35) / 0.45);
    if (fireS > 0.02) {
      ctx.save(); ctx.translate(cx, cy + 32); ctx.scale(fireS, fireS);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.moveTo(-24, 0); ctx.quadraticCurveTo(-18, -36, 0, -56); ctx.quadraticCurveTo(18, -36, 24, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-8, -22, 0, -34); ctx.quadraticCurveTo(8, -22, 12, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // 左上方倾斜水桶与泼出的水流
    ctx.save(); ctx.translate(cx - 82, cy - 52); ctx.rotate(lerp(0, 1.05, Math.min(1, p2 * 1.8)));
    rrect(ctx, -18, -16, 36, 32, 4, '#64748b', '#1e293b', 2);
    ctx.restore();
    if (p2 > 0.12 && p2 < 0.85) {
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 64, cy - 42); ctx.quadraticCurveTo(cx - 18, cy - 26, cx, cy + 28); ctx.stroke();
    }
    // 熄灭后的湿润水洼与白烟
    if (p2 > 0.55) {
      ctx.fillStyle = 'rgba(56,189,248,0.45)'; ctx.beginPath(); ctx.ellipse(cx, cy + 46, 54 * p2, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(148,163,184,0.5)';
      ctx.beginPath(); ctx.arc(cx - 8, cy - 10 * p2, 12, 0, Math.PI * 2); ctx.arc(cx + 10, cy - 22 * p2, 15, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 48, '浇湿熄灭', '#0284c7', 0.8 + 0.2 * p3, 0.07);
  },

  // 336. expedition — 动作迅速：ex(摆脱)+ped(脚) 挣脱脚镣长出飞翼疾驰
  'expedition'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧断开的脚镣
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 112, cy + 32, 12, 0.5, Math.PI * 1.7); ctx.stroke();
    // 疾驰的带翼跑鞋
    const sx = lerp(cx - 82, cx + 88, p2);
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = `rgba(14,165,233,${0.7 - i * 0.15})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx - 34 - i * 16, cy - 4 + i * 10); ctx.lineTo(sx - 18, cy - 4 + i * 10); ctx.stroke();
    }
    ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#0c4a6e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sx - 24, cy + 28); ctx.lineTo(sx - 24, cy + 4); ctx.lineTo(sx, cy + 4);
    ctx.quadraticCurveTo(sx + 24, cy + 12, sx + 28, cy + 28); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 飞翼
    ctx.fillStyle = '#fef08a'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(sx - 14, cy + 4); ctx.lineTo(sx - 44, cy - 22 - Math.sin(t * 24) * 6);
    ctx.lineTo(sx - 18, cy - 12); ctx.lineTo(sx - 36, cy - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    drawTag(ctx, cx - 88, cy - 66, 'ex-摆脱 ped-脚', '#e0f2fe', '#0369a1', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 80, cy - 56, '动作迅速', '#0284c7', 0.8 + 0.2 * p3, -0.07);
  },

  // 337. enlighten — 启发，启蒙：一束金光照入暗处头脑，点亮心灯驱散迷雾
  'enlighten'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 暗沉迷雾背景渐消
    rrect(ctx, cx - 140, cy - 72, 280, 128, 14, `rgba(30,41,59,${0.85 - p2 * 0.65})`, '#475569', 1.5);
    // 从左上方射入的金光束
    ctx.fillStyle = `rgba(253,224,71,${0.15 + 0.45 * p2})`;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy - 72); ctx.lineTo(cx - 60, cy - 72);
    ctx.lineTo(cx + 60, cy + 56); ctx.lineTo(cx - 50, cy + 56); ctx.closePath(); ctx.fill();
    // 中央被点亮的人物与灯泡
    drawPerson(ctx, cx, cy + 20, 0.92, p2 > 0.4 ? '#eab308' : '#94a3b8');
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
    rrect(ctx, cx - 148, cy - 74, 296, 128, 12, '#0f172a', '#334155', 2);
    // 远景微弱小星
    ctx.fillStyle = '#94a3b8';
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
    if (p2 > 0.85) drawTag(ctx, cx, cy + 28, '一闪而过，已消失', '#1e293b', '#94a3b8', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 78, cy - 48, '稍纵即逝', '#f59e0b', 0.8 + 0.2 * p3, -0.06);
  },

  // 339. cozen — 诱骗：套近乎递甜言糖果，暗手悄悄顺走钱包地契
  'cozen'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧笑面骗子递出“表亲”甜言，右侧受害者
    drawPerson(ctx, cx - 86, cy + 12, 0.95, '#7c3aed', { armR: -0.5 });
    drawPerson(ctx, cx + 82, cy + 12, 0.95, '#475569');
    drawTag(ctx, cx - 86, cy - 58, '表亲(cousin)~', '#f3e8ff', '#6b21a8', 11);
    // 上方明面递出笑脸甜言
    const giftX = lerp(cx - 52, cx + 44, p2);
    rrect(ctx, giftX - 18, cy - 30, 36, 22, 8, '#fce7f3', '#db2777', 1.6);
    ctx.fillStyle = '#be185d'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('甜言', giftX, cy - 16);
    // 下方暗度陈仓偷走钱袋
    const bagX = lerp(cx + 62, cx - 44, p2);
    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(bagX, cy + 32, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('$', bagX, cy + 36);
    drawArrow(ctx, cx + 44, cy + 32, bagX + 16, cy + 32, '#dc2626', 2, 6);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 56, '花言诱骗', '#9333ea', 0.8 + 0.2 * p3, 0.06);
  },

  // 340. particularize — 详述：放大镜聚焦一个笼统圆点，展开成树状逐项细节清单
  'particularize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧笼统主题球 + 放大镜
    ctx.fillStyle = '#dbeafe'; ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx - 102, cy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1e40af'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('总述', cx - 102, cy + 4);
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 82, cy + 20); ctx.lineTo(cx - 64, cy + 40); ctx.stroke();
    // 展开成4条具体细节分支
    const labels = ['细节 1：时间', '细节 2：地点', '细节 3：数据', '细节 4：证据'];
    labels.forEach((lbl, i) => {
      const k = clamp01((p2 - i * 0.16) / 0.35);
      if (k <= 0) return;
      const ty = cy - 48 + i * 32, tx = lerp(cx - 60, cx + 16, k);
      ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(cx - 72, cy); ctx.lineTo(tx, ty); ctx.stroke();
      rrect(ctx, tx, ty - 11, 108 * k, 22, 5, '#eff6ff', '#2563eb', 1.4);
      if (k > 0.6) {
        ctx.fillStyle = '#1e3a8a'; ctx.font = '11px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(lbl, tx + 8, ty + 4);
      }
    });
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx - 92, cy - 58, '逐一详述', '#1d4ed8', 0.8 + 0.2 * p3, -0.06);
  },

  // 341. quarantine — 隔离：挂黄旗的帆船被警戒浮标圈孤立海湾外，标注40天
  'quarantine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 海面
    ctx.fillStyle = '#bae6fd'; ctx.fillRect(cx - 150, cy + 16, 300, 42);
    // 红色隔离警戒圈随 p2 合拢
    ctx.save(); ctx.setLineDash([7, 5]); ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, cy - 2, lerp(92, 62, p2), 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // 挂黄旗的帆船
    const bob = Math.sin(t * 5) * 3;
    ctx.fillStyle = '#78350f';
    ctx.beginPath(); ctx.moveTo(cx - 32, cy + 14 + bob); ctx.lineTo(cx + 32, cy + 14 + bob); ctx.lineTo(cx + 22, cy + 30 + bob); ctx.lineTo(cx - 22, cy + 30 + bob); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy + 14 + bob); ctx.lineTo(cx, cy - 38 + bob); ctx.stroke();
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(cx, cy - 38 + bob); ctx.lineTo(cx + 28, cy - 28 + bob); ctx.lineTo(cx, cy - 18 + bob); ctx.closePath(); ctx.fill();
    // 40天计数牌
    rrect(ctx, cx - 140, cy - 66, 68, 34, 6, '#fef3c7', '#d97706', 1.8);
    ctx.fillStyle = '#92400e'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(Math.round(lerp(1, 40, p2)) + ' 天', cx - 106, cy - 44);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 54, '检疫隔离', '#dc2626', 0.8 + 0.2 * p3, 0.06);
  },

  // 342. misconstrue — 误解，曲解：左侧圆润善意经过扭曲棱镜，折射成右侧带刺曲解
  'misconstrue'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧原意（绿色微笑圆）
    ctx.fillStyle = '#dcfce7'; ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx - 106, cy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#166534'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('原意', cx - 106, cy + 4);
    // 中央扭曲棱镜
    ctx.fillStyle = 'rgba(148,163,184,0.35)'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 52); ctx.lineTo(cx + 26, cy + 44); ctx.lineTo(cx - 26, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 光线折射偏折
    drawArrow(ctx, cx - 76, cy, cx - 14, cy, '#16a34a', 2.4, 7);
    if (p2 > 0.25) {
      drawArrow(ctx, cx + 14, cy, cx + 74, cy + 16 * p2, '#dc2626', 2.4, 7);
      // 右侧被曲解的红色尖刺星形
      ctx.fillStyle = '#fee2e2'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const r = (i % 2 === 0 ? 28 : 14) * p2;
        const x = cx + 106 + Math.cos(a) * r, y = cy + 16 + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#991b1b'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('曲解', cx + 106, cy + 20);
    }
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 76, cy - 56, '误解曲解', '#b91c1c', 0.8 + 0.2 * p3, -0.06);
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
    ctx.fillStyle = '#0ea5e9'; ctx.fillRect(cx - 74, cy + 38, 16, 16);
    drawTag(ctx, cx - 68, cy - 72, 'n.深邃峡谷', '#ffedd5', '#9a3412', 10);
    // 右侧“喉咙”意象：大嘴狼吞虎咽食物
    const bite = Math.abs(Math.sin(t * 14)) * 0.55;
    ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 96, cy + 4); ctx.arc(cx + 96, cy + 4, 30, bite, Math.PI * 2 - bite); ctx.closePath(); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const fx = lerp(cx + 148, cx + 104, (p2 * 2 + i * 0.33) % 1);
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(fx, cy + 4, 5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx + 96, cy + 48, 'v.狼吞虎咽', '#fef3c7', '#92400e', 10);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 56, '峡谷/大吃', '#b45309', 0.8 + 0.2 * p3, -0.05);
  },

  // 344. seminal — 有发展性的，开创性的：黄金种子破土生长出繁茂大树与星芽
  'seminal'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 土壤线与黄金种子
    ctx.fillStyle = '#78350f'; ctx.fillRect(cx - 135, cy + 36, 270, 18);
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(cx, cy + 42, 11, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 树干与多分支向上生长
    const stemH = lerp(6, 78, p2);
    ctx.strokeStyle = '#15803d'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 36); ctx.lineTo(cx, cy + 36 - stemH); ctx.stroke();
    if (p2 > 0.3) {
      const b = (p2 - 0.3) / 0.7;
      const branches = [[-52, -32], [52, -32], [-34, -64], [34, -64], [0, -78]];
      branches.forEach(([bx, by], i) => {
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(cx, cy + 36 - stemH * 0.65); ctx.lineTo(cx + bx * b, cy + 36 + by * b); ctx.stroke();
        ctx.fillStyle = i === 4 ? '#facc15' : '#4ade80';
        ctx.beginPath(); ctx.arc(cx + bx * b, cy + 36 + by * b, 10 * b, 0, Math.PI * 2); ctx.fill();
        if (b > 0.7) drawSparkle(ctx, cx + bx * b, cy + 36 + by * b - 12, 5, '#eab308', t * 3 + i);
      });
    }
    drawTag(ctx, cx - 96, cy - 64, 'semin 思想种子', '#fef9c3', '#854d0e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 84, cy - 56, '开创深远', '#15803d', 0.8 + 0.2 * p3, -0.06);
  },

  // 345. censure — 公开表示反对，谴责：法槌重重敲下+众人齐举红牌谴责
  'censure'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 议事台与底座
    rrect(ctx, cx - 125, cy + 28, 250, 20, 4, '#cbd5e1', '#475569', 1.8);
    // 举起的三张反对红牌
    for (let i = -1; i <= 1; i++) {
      const ry = lerp(cy + 16, cy - 38, clamp01((p2 - (i + 1) * 0.12) / 0.45));
      rrect(ctx, cx + i * 58 - 18, ry, 36, 48, 4, '#ef4444', '#991b1b', 2);
      drawCross(ctx, cx + i * 58, ry + 24, 9, '#fff', 2.4);
    }
    // 左侧敲下的法槌
    const ang = lerp(-0.9, 0.05, easeBack(clamp01(p2 * 1.4)));
    ctx.save(); ctx.translate(cx - 102, cy + 22); ctx.rotate(ang);
    rrect(ctx, -6, -42, 12, 42, 3, '#92400e', '#451a03', 1.6);
    rrect(ctx, -20, -52, 40, 16, 4, '#78350f', '#451a03', 1.8);
    ctx.restore();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 58, '公开谴责', '#b91c1c', 0.8 + 0.2 * p3, 0.07);
  },

  // 346. sloth — 怠惰，懒惰：树懒倒挂树枝一动不动，闹钟走过却冒出 Zzz
  'sloth'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 横向树枝
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 145, cy - 34); ctx.lineTo(cx + 95, cy - 22); ctx.stroke();
    // 倒挂的圆滚滚树懒
    const sway = Math.sin(t * 2) * 2;
    ctx.fillStyle = '#a8a29e'; ctx.strokeStyle = '#57534e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx - 24 + sway, cy + 6, 36, 20, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - 56 + sway, cy + 4, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 挂在树枝上的四肢
    ctx.strokeStyle = '#57534e'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 42 + sway, cy - 8); ctx.lineTo(cx - 42, cy - 30);
    ctx.moveTo(cx - 4 + sway, cy - 6); ctx.lineTo(cx - 4, cy - 28); ctx.stroke();
    // 漂浮的 Zzz
    ctx.fillStyle = '#64748b'; ctx.font = 'bold 14px sans-serif';
    for (let i = 0; i < 3; i++) {
      ctx.fillText('Z', cx - 78 - i * 14, cy - 8 - i * 16 - ((t * 16) % 10));
    }
    // 右侧飞速走动的时钟对比一动不动的树懒
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 104, cy + 16, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 104, cy + 16); ctx.lineTo(cx + 104 + Math.cos(p2 * 10) * 14, cy + 16 + Math.sin(p2 * 10) * 14); ctx.stroke();
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 82, cy - 56, '怠惰懒散', '#57534e', 0.8 + 0.2 * p3, -0.06);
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
    ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(cx + 22, cy + 6, 15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 48, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 上方随 p2 饱满跳动的健康心形
    const pulse = (0.75 + 0.25 * p2) + Math.sin(t * 10) * 0.04;
    ctx.save(); ctx.translate(cx, cy - 44); ctx.scale(pulse, pulse);
    ctx.fillStyle = '#10b981';
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.bezierCurveTo(-24, 0, -20, -18, 0, -6); ctx.bezierCurveTo(20, -18, 24, 0, 0, 14); ctx.fill();
    ctx.restore();
    drawSparkle(ctx, cx - 54, cy - 46, 7 * p2, '#22c55e', t * 3);
    drawSparkle(ctx, cx + 54, cy - 46, 7 * p2, '#eab308', -t * 3);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy + 36, '有益健康', '#15803d', 0.8 + 0.2 * p3, -0.06);
  },

  // 348. fraught — 充满的；令人忧虑的：满载危险与雷电的超载货船在风浪中摇晃
  'fraught'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 摇晃的货船 (freight同源)
    const tilt = Math.sin(t * 8) * 0.14 * p2;
    ctx.save(); ctx.translate(cx, cy + 18 + p2 * 8); ctx.rotate(tilt);
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-66, 0); ctx.lineTo(66, 0); ctx.lineTo(48, 24); ctx.lineTo(-48, 24); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 船上不断堆满的红色危险箱
    const crates = [[-42, -22], [-14, -22], [14, -22], [-28, -44], [0, -44], [-14, -66]];
    crates.forEach(([bx, by], i) => {
      if (p2 < i * 0.12) return;
      rrect(ctx, bx, by, 26, 20, 3, '#ef4444', '#7f1d1d', 1.6);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', bx + 13, by + 14);
    });
    ctx.restore();
    // 波涛汹涌的海浪
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = -145; x <= 145; x += 10) {
      const y = cy + 44 + Math.sin(x * 0.08 + t * 8) * 5;
      if (x === -145) ctx.moveTo(cx + x, y); else ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 96, cy - 66, '满载风险忧虑', '#fee2e2', '#991b1b', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 52, '充满忧虑', '#b91c1c', 0.8 + 0.2 * p3, 0.07);
  },

  // 349. mite — 微小的东西，很少的钱：大钱袋对比放大镜下才看清的一枚极小铜币
  'mite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeOut(seg(t, 0.72, 1));
    ctx.save(); ctx.globalAlpha = p1;
    // 左侧巨型钱袋对比
    ctx.fillStyle = '#cbd5e1'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 98, cy + 16, 36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#475569'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$$$', cx - 98, cy + 23);
    // 右侧极微小铜币，放大镜靠近聚焦
    ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.arc(cx + 38, cy + 20, 4, 0, Math.PI * 2); ctx.fill();
    const gx = lerp(cx + 108, cx + 38, p2), gy = lerp(cy - 34, cy + 20, p2);
    ctx.fillStyle = 'rgba(224,242,254,0.55)'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(gx, gy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx + 24, gy + 24); ctx.lineTo(gx + 46, gy + 46); ctx.stroke();
    // 放大镜内显现的微尘铜币细节
    if (p2 > 0.65) {
      ctx.fillStyle = '#f59e0b'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx + 38, cy + 20, 11 * ((p2 - 0.65) / 0.35), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    drawTag(ctx, cx - 22, cy - 64, '微小铜币/微尘', '#fef3c7', '#92400e', 11);
    ctx.restore();
    if (p3 > 0.02) drawStamp(ctx, cx + 88, cy - 52, '微小一点', '#b45309', 0.8 + 0.2 * p3, -0.06);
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
    ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx, cy - 36); ctx.lineTo(cx + 46, cy - 20); ctx.lineTo(cx + 36, cy + 28);
    ctx.lineTo(cx, cy + 48); ctx.lineTo(cx - 36, cy + 28); ctx.lineTo(cx - 46, cy - 20); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // 皇冠降临加冕
    const crownY = lerp(cy - 84, cy - 52, easeBack(p2));
    ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2;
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

// --- Bespoke Scenes 351-400 ---
Object.assign(SCENES, {
  'abjure'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stone altar on left holding a golden crown (old allegiance)
    rrect(ctx, cx - 148, cy + 16, 68, 36 * p1, 4, '#CBD5E1', '#64748B', 1.6);
    ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 134, cy + 14); ctx.lineTo(cx - 138, cy - 10 * p1); ctx.lineTo(cx - 124, cy + 2);
    ctx.lineTo(cx - 114, cy - 16 * p1); ctx.lineTo(cx - 104, cy + 2); ctx.lineTo(cx - 90, cy - 10 * p1);
    ctx.lineTo(cx - 94, cy + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Red renunciation cross over the crown
    if (p2 > 0.15) {
      const cr = clamp01((p2 - 0.15) / 0.5);
      drawCross(ctx, cx - 114, cy - 2, 24 * cr, '#DC2626', 3.5);
    }
    // Oath scroll at center bottom
    rrect(ctx, cx - 54, cy + 20, 48, 28, 4, '#FEF3C7', '#D97706', 1.4);
    ctx.strokeStyle = '#92400E'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cx - 46, cy + 30); ctx.lineTo(cx - 14, cy + 30); ctx.moveTo(cx - 46, cy + 38); ctx.lineTo(cx - 22, cy + 38); ctx.stroke();
    // Person raising oath hand then walking away to the right (ab- + jur)
    const px = lerp(cx - 12, cx + 106, p2);
    drawPerson(ctx, px, cy + 10, 0.95 * p1, '#1E40AF', {});
    // Raised solemn hand
    ctx.strokeStyle = '#1E40AF'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px - 8, cy + 4); ctx.lineTo(px - 22, cy - 22 - 6 * Math.sin(p2 * Math.PI)); ctx.stroke();
    if (p2 > 0.1) drawArrow(ctx, cx + 8, cy + 46, cx + 112 * p2, cy + 46, '#2563EB', 2.2, 8);
    drawTag(ctx, cx - 114, cy - 58, '旧誓/旧物', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 92, cy - 58, '立誓远离', '#DBEAFE', '#1E40AF', 11);
    if (p3 > 0) drawStamp(ctx, cx + 16, cy - 22, '发誓放弃', '#DC2626', p3, -0.08);
    ctx.restore();
  },

  'dispose'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left zone: orderly arrangement on shelves
    rrect(ctx, cx - 156, cy - 38, 86, 86, 6, '#F0FDF4', '#16A34A', 1.6);
    for (let i = 0; i < 4; i++) {
      const sx = cx - 144 + (i % 2) * 34, sy = cy - 24 + Math.floor(i / 2) * 34;
      const ox = lerp(sx + (i % 2 ? -10 : 12), sx, p2), oy = lerp(sy + 14, sy, p2);
      rrect(ctx, ox, oy, 26, 22, 3, '#4ADE80', '#15803D', 1.3);
    }
    // Center zone: inclined plank tilting a ball (tendency / incline)
    ctx.save(); ctx.translate(cx - 2, cy + 10); ctx.rotate(lerp(0, 0.32, p2));
    rrect(ctx, -46, -4, 92, 8, 3, '#F59E0B', '#B45309', 1.4);
    ctx.fillStyle = '#0284C7'; ctx.beginPath(); ctx.arc(lerp(-24, 30, p2), -13, 9, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#94A3B8'; ctx.beginPath(); ctx.moveTo(cx - 12, cy + 44); ctx.lineTo(cx - 2, cy + 16); ctx.lineTo(cx + 8, cy + 44); ctx.closePath(); ctx.fill();
    // Right zone: trash bin receiving tossed scrap (dispose of)
    rrect(ctx, cx + 88, cy - 4, 52, 52, 5, '#E2E8F0', '#475569', 1.8);
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.6;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(cx + 100 + k * 14, cy + 6); ctx.lineTo(cx + 100 + k * 14, cy + 38); ctx.stroke(); }
    const arcX = lerp(cx + 56, cx + 114, p2), arcY = lerp(cy - 18, cy + 4, p2) - Math.sin(p2 * Math.PI) * 36;
    ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(arcX, arcY, 8 * (1 - 0.3 * p2), 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 114, cy - 62, '有序布置', '#DCFCE7', '#166534', 11);
    drawTag(ctx, cx - 2, cy - 62, '使倾向于', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 114, cy - 62, '处理掉', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '布置·倾向·处置', '#0F766E', p3, -0.05);
    ctx.restore();
  },

  'crest'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: rooster head silhouette with crimson comb (Latin crista)
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#92400E'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx - 114, cy + 10, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.moveTo(cx - 94, cy + 6); ctx.lineTo(cx - 80, cy + 12); ctx.lineTo(cx - 94, cy + 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#EF4444'; ctx.beginPath();
    ctx.moveTo(cx - 128, cy - 8); ctx.quadraticCurveTo(cx - 126, cy - 32 * p1, cx - 116, cy - 16);
    ctx.quadraticCurveTo(cx - 110, cy - 36 * p1, cx - 104, cy - 16);
    ctx.quadraticCurveTo(cx - 96, cy - 28 * p1, cx - 96, cy - 6); ctx.closePath(); ctx.fill();
    // Center: curling ocean wave rising to a white foam crest
    const wy = lerp(cy + 26, cy - 22, p2);
    ctx.fillStyle = '#0EA5E9'; ctx.beginPath();
    ctx.moveTo(cx - 64, cy + 48); ctx.quadraticCurveTo(cx - 26, wy - 24, cx + 8, wy);
    ctx.quadraticCurveTo(cx - 14, wy + 12, cx + 22, cy + 48); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 22, wy - 6); ctx.quadraticCurveTo(cx - 4, wy - 14, cx + 10, wy); ctx.stroke();
    // Right: mountain peak with snow cap & summit flag
    ctx.fillStyle = '#475569'; ctx.beginPath();
    ctx.moveTo(cx + 32, cy + 48); ctx.lineTo(cx + 96, cy - 42 * p1); ctx.lineTo(cx + 156, cy + 48); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F8FAFC'; ctx.beginPath();
    ctx.moveTo(cx + 96, cy - 42 * p1); ctx.lineTo(cx + 76, cy - 12 * p1); ctx.lineTo(cx + 96, cy - 20 * p1); ctx.lineTo(cx + 116, cy - 12 * p1); ctx.closePath(); ctx.fill();
    if (p2 > 0.3) {
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx + 96, cy - 42); ctx.lineTo(cx + 96, cy - 64); ctx.stroke();
      ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.moveTo(cx + 96, cy - 64); ctx.lineTo(cx + 116, cy - 57); ctx.lineTo(cx + 96, cy - 50); ctx.closePath(); ctx.fill();
      drawSparkle(ctx, cx + 96, cy - 66, 6, '#F59E0B', t * 4);
    }
    drawTag(ctx, cx - 112, cy - 60, '鸟冠 crista', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx - 8, cy - 60, '浪尖', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 16, '山顶 · 浪尖', '#0369A1', p3, -0.07);
    ctx.restore();
  },

  'gloomy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dimming sky backdrop box
    const dim = lerp(0.15, 0.72, p2);
    rrect(ctx, cx - 156, cy - 72, 312, 128, 12, `rgba(30,41,59,${dim})`, '#475569', 1.6);
    // Pale sun eclipsed by dark storm clouds sliding in
    ctx.fillStyle = `rgba(253,224,71,${1 - 0.85 * p2})`;
    ctx.beginPath(); ctx.arc(cx - 56, cy - 36, 18 * p1, 0, Math.PI * 2); ctx.fill();
    const clX = lerp(cx + 76, cx - 22, p2);
    ctx.fillStyle = '#334155';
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
    rrect(ctx, cx + 36, cy + 28, 84, 8, 2, '#64748B', '#334155', 1.2);
    drawPerson(ctx, cx + 78, cy + 12, 0.9 * p1, '#94A3B8', {});
    // Droopy sigh arc
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx + 78, cy - 16, 12, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    drawTag(ctx, cx - 102, cy - 66, '黯淡无光', '#334155', '#E2E8F0', 11);
    drawTag(ctx, cx + 102, cy - 66, '情绪忧郁', '#475569', '#F1F5F9', 11);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy + 16, '阴暗忧郁', '#64748B', p3, -0.08);
    ctx.restore();
  },

  'sunder'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    const split = 46 * p2;
    // Left half of cleaved stone monolith
    ctx.save(); ctx.translate(cx - split, cy + 4); ctx.rotate(-0.16 * p2);
    ctx.fillStyle = '#64748B'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-58 * p1, -36); ctx.lineTo(0, -36); ctx.lineTo(-8, -12); ctx.lineTo(6, 10); ctx.lineTo(-4, 38); ctx.lineTo(-58 * p1, 38);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Right half of cleaved stone monolith
    ctx.save(); ctx.translate(cx + split, cy + 4); ctx.rotate(0.16 * p2);
    ctx.fillStyle = '#64748B'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -36); ctx.lineTo(58 * p1, -36); ctx.lineTo(58 * p1, 38); ctx.lineTo(-4, 38); ctx.lineTo(6, 10); ctx.lineTo(-8, -12);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Jagged lightning bolt striking down the fracture
    if (p2 > 0.05 && p2 < 0.85) {
      ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + 6, cy - 82); ctx.lineTo(cx - 10, cy - 36); ctx.lineTo(cx + 8, cy - 8); ctx.lineTo(cx - 6, cy + 32);
      ctx.stroke();
    }
    // Outward separation arrows & flying debris
    if (p2 > 0.25) {
      drawArrow(ctx, cx - 18, cy + 52, cx - 94, cy + 52, '#DC2626', 2.2, 8);
      drawArrow(ctx, cx + 18, cy + 52, cx + 94, cy + 52, '#DC2626', 2.2, 8);
      ctx.fillStyle = '#94A3B8';
      [[-18, -24], [20, -18], [-12, 26], [16, 20]].forEach(([dx, dy]) => {
        ctx.fillRect(cx + dx * p2 * 2, cy + dy * p2 * 1.5, 5, 5);
      });
    }
    drawTag(ctx, cx - 108, cy - 64, '一分为二', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 108, cy - 64, '彻底割裂', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 6, '劈裂分离', '#DC2626', p3, -0.07);
    ctx.restore();
  },

  'smuggling'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Night sky & harbor water band
    rrect(ctx, cx - 156, cy - 70, 312, 82, 8, '#0F172A', '#334155', 1.4);
    rrect(ctx, cx - 156, cy + 12, 312, 46, 6, '#1E3A8A', '#1E40AF', 1.4);
    // Customs checkpoint tower & sweeping yellow searchlight cone
    rrect(ctx, cx - 22, cy - 52, 26, 64 * p1, 3, '#475569', '#94A3B8', 1.4);
    const beamAng = Math.sin(t * 7) * 0.45 - 0.35;
    ctx.save(); ctx.translate(cx - 9, cy - 42); ctx.rotate(beamAng);
    ctx.fillStyle = 'rgba(250,204,21,0.22)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-42, 74); ctx.lineTo(42, 74); ctx.closePath(); ctx.fill();
    ctx.restore();
    // Dashed secret route under/around checkpoint
    ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 142, cy + 36); ctx.quadraticCurveTo(cx, cy + 54, cx + 140, cy + 36); ctx.stroke();
    ctx.setLineDash([]);
    // Dark stealth boat carrying shrouded contraband crates sneaking left -> right
    const bx = lerp(cx - 122, cx + 106, p2), by = cy + 32 + Math.sin(p2 * Math.PI) * 8;
    ctx.fillStyle = '#334155'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(bx - 28, by); ctx.lineTo(bx + 28, by); ctx.lineTo(bx + 18, by + 14); ctx.lineTo(bx - 18, by + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, bx - 16, by - 14, 16, 14, 2, '#B45309', '#F59E0B', 1.2);
    rrect(ctx, bx + 2, by - 10, 14, 10, 2, '#991B1B', '#FCA5A5', 1.2);
    drawTag(ctx, cx - 10, cy - 64, '海关稽查', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 106, cy - 46, '暗夜夹带', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 52, cy - 6, '走私私运', '#F59E0B', p3, 0.08);
    ctx.restore();
  },

  'saccharine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Tilted sugar/saccharin shaker on the left pouring pink cubes
    ctx.save(); ctx.translate(cx - 94, cy - 18); ctx.rotate(lerp(0, 0.92, p2));
    rrect(ctx, -18, -28, 36, 52, 6, '#FCE7F3', '#DB2777', 1.8);
    rrect(ctx, -14, -36, 28, 10, 3, '#94A3B8', '#475569', 1.4);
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
    ctx.fillStyle = '#FFF1F2'; ctx.strokeStyle = '#EC4899'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(mx, my, 42 * p1, 48 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Dripping pink syrup on top of mask
    ctx.fillStyle = '#F472B6';
    ctx.beginPath(); ctx.arc(mx - 14, my - 32, 8 * p2, 0, Math.PI * 2); ctx.arc(mx + 4, my - 36, 10 * p2, 0, Math.PI * 2); ctx.arc(mx + 20, my - 30, 7 * p2, 0, Math.PI * 2); ctx.fill();
    // Cold narrowed eyes + exaggerated wide smile
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(mx - 22, my - 8); ctx.lineTo(mx - 8, my - 8); ctx.moveTo(mx + 8, my - 8); ctx.lineTo(mx + 22, my - 8); ctx.stroke();
    ctx.strokeStyle = '#DB2777'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(mx, my + 8, 20, 0.15, Math.PI - 0.15); ctx.stroke();
    drawTag(ctx, cx - 98, cy - 64, '过量糖精', '#FCE7F3', '#9D174D', 11);
    drawTag(ctx, cx + 78, cy - 64, '甜腻假笑', '#FDF2F8', '#BE185D', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 28, '甜腻矫情', '#DB2777', p3, -0.07);
    ctx.restore();
  },

  'smug'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: neatly aligned tidy shelf (original meaning: good order)
    rrect(ctx, cx - 150, cy + 22, 92, 8, 2, '#92400E', '#78350F', 1.4);
    ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'].forEach((c, i) => {
      rrect(ctx, cx - 142 + i * 20, cy - 16 * p1, 14, 38 * p1, 2, c, '#1E293B', 1.2);
    });
    // Right: ornate oval vanity mirror
    ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(cx + 96, cy - 4, 38 * p1, 52 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Self-satisfied face puffing up with tilted chin & smirk
    const puff = 1 + 0.14 * p2;
    ctx.save(); ctx.translate(cx - 4, cy + 2); ctx.scale(puff, puff);
    ctx.fillStyle = '#FDE68A'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -10, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Half-closed smug eyes + one-sided smirk
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-12, -14); ctx.lineTo(-4, -12); ctx.moveTo(4, -12); ctx.lineTo(12, -14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(6, 4, 14, -4); ctx.stroke();
    // Crisp red bow tie
    ctx.fillStyle = '#DC2626'; ctx.beginPath();
    ctx.moveTo(0, 18); ctx.lineTo(-12, 12); ctx.lineTo(-12, 24); ctx.closePath();
    ctx.moveTo(0, 18); ctx.lineTo(12, 12); ctx.lineTo(12, 24); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (p2 > 0.35) drawSparkle(ctx, cx + 96, cy - 26, 8, '#F59E0B', t * 4);
    drawTag(ctx, cx - 104, cy - 58, '整洁有序', '#DBEAFE', '#1E40AF', 11);
    drawTag(ctx, cx + 96, cy - 66, '顾影自大', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 12, cy + 36, '自鸣得意', '#D97706', p3, -0.06);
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
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 120, cy - 66); ctx.quadraticCurveTo(cx - 40, cy - 54, cx + 24, cy - 60); ctx.stroke();
    // Walking person moving right
    const px = lerp(cx - 110, cx - 16, p2);
    drawPerson(ctx, px, cy + 16, 0.92 * p1, '#1D4ED8', {});
    // Unexpected red apple falling straight down (ac- + cid) onto the path
    const ay = lerp(cy - 54, cy + 34, clamp01(p2 * 1.25));
    const bounce = p2 > 0.8 ? Math.abs(Math.sin((p2 - 0.8) * 20)) * 12 : 0;
    ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#991B1B'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx + 12, ay - bounce, 11 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (p2 > 0.72) {
      drawSparkle(ctx, cx + 12, cy + 28, 12, '#F59E0B', t * 5);
    }
    // Secondary minor/incidental side note box drifting off on right
    rrect(ctx, cx + 68, cy - 22, 78, 34, 6, '#F1F5F9', '#94A3B8', 1.4);
    ctx.fillStyle = '#64748B'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('非核心附带', cx + 107, cy - 1);
    drawTag(ctx, cx - 96, cy - 42, '原定路线', '#DBEAFE', '#1E40AF', 11);
    drawTag(ctx, cx + 88, cy - 58, '意外落下', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx + 38, cy + 24, '偶然 · 附带', '#DC2626', p3, 0.06);
    ctx.restore();
  },

  'anesthetic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Nerve signal line: jagged red pain spikes on left -> flat calm blue line on right
    ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.strokeStyle = '#EF4444'; ctx.beginPath();
    for (let x = -148; x <= -16; x += 12) {
      const spike = (Math.abs(x) % 24 === 0 ? -24 : 22) * (1 - 0.55 * p2);
      if (x === -148) ctx.moveTo(cx + x, cy + 12); else ctx.lineTo(cx + x, cy + 12 + spike);
    }
    ctx.stroke();
    // Medical syringe descending from top center
    const syY = lerp(cy - 68, cy - 24, p2);
    rrect(ctx, cx - 10, syY - 22, 20, 34, 3, '#E0F2FE', '#0284C7', 1.8);
    rrect(ctx, cx - 7, syY - 12 + 12 * p2, 14, 22 * (1 - 0.5 * p2), 2, '#38BDF8', null, 0);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, syY + 12); ctx.lineTo(cx, syY + 28); ctx.stroke();
    // Numbing translucent cyan bubble expanding over the right half of nerve
    const shieldR = 64 * p2;
    if (shieldR > 4) {
      rrect(ctx, cx + 8, cy - 26, shieldR * 2.1, 76, 14, 'rgba(56,189,248,0.22)', '#0284C7', 1.8);
    }
    ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy + 12); ctx.lineTo(cx + 148 * p1, cy + 12); ctx.stroke();
    drawTag(ctx, cx - 96, cy - 58, '痛觉脉冲', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 96, cy - 58, '阻断无感', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx + 56, cy + 28, '止痛 · 麻木', '#0284C7', p3, -0.06);
    ctx.restore();
  },

  'outgrowth'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Soil horizon & root seed at bottom center
    rrect(ctx, cx - 150, cy + 26, 300, 32, 6, '#78350F', '#451A03', 1.4);
    ctx.fillStyle = '#D97706'; ctx.strokeStyle = '#FEF3C7'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(cx, cy + 36, 24 * p1, 14 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Main trunk growing upward from root
    const trunkH = 66 * p2;
    ctx.strokeStyle = '#15803D'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 26); ctx.lineTo(cx, cy + 26 - trunkH); ctx.stroke();
    // Outward branches sprouting left, center, right
    if (p2 > 0.25) {
      const bp = clamp01((p2 - 0.25) / 0.75);
      const branches = [[-78, -36], [0, -68], [78, -36]];
      branches.forEach(([bx, by]) => {
        const ex = cx + bx * bp, ey = cy + 26 - trunkH * 0.75 + (by + 20) * bp;
        ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(cx, cy + 26 - trunkH * 0.75); ctx.quadraticCurveTo(cx + bx * 0.4, ey + 10, ex, ey); ctx.stroke();
        ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(ex, ey, 14 * bp, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(ex, ey, 5 * bp, 0, Math.PI * 2); ctx.fill();
      });
    }
    drawTag(ctx, cx - 108, cy + 40, '最初根源', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 108, cy - 58, '衍生后果', '#DCFCE7', '#166534', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 16, '自然衍生结果', '#15803D', p3, -0.05);
    ctx.restore();
  },

  'stray'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Marked straight trail on upper half
    rrect(ctx, cx - 152, cy - 42, 304, 24, 12, '#DCFCE7', '#16A34A', 1.6);
    // Three orderly sheep staying on the trail
    for (let i = 0; i < 3; i++) {
      const sx = cx - 96 + i * 52 + 34 * p2;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(sx, cy - 30, 10 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(sx + 9, cy - 31, 4 * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Winding dashed stray path meandering off the trail
    ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - 48, cy - 18);
    ctx.bezierCurveTo(cx - 48, cy + 28, cx + 32, cy - 6, cx + 56, cy + 36);
    ctx.stroke(); ctx.setLineDash([]);
    // One stray sheep wandering aimlessly along the curve
    const lx = lerp(cx - 48, cx + 62, p2), ly = lerp(cy - 18, cy + 34, p2) + Math.sin(p2 * Math.PI * 2) * 12;
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(lx, ly, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#B45309'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
    if (p2 > 0.3) ctx.fillText('?', lx, ly - 18);
    drawTag(ctx, cx - 104, cy - 64, '既定步道', '#DCFCE7', '#166534', 11);
    drawTag(ctx, cx + 98, cy + 50, '漫无目的', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy + 28, '离群迷途', '#D97706', p3, -0.07);
    ctx.restore();
  },

  'presumptuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Red velvet rope & brass stanchion boundary at center
    for (const sx of [cx - 12, cx + 44]) {
      rrect(ctx, sx - 3, cy - 14, 6, 62, 2, '#D97706', '#92400E', 1.2);
      ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(sx, cy - 16, 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 6); ctx.quadraticCurveTo(cx + 16, cy + 16, cx + 44, cy - 6); ctx.stroke();
    // Pedestal with golden trophy on the right (VIP area)
    rrect(ctx, cx + 78, cy + 12, 54, 38, 4, '#E2E8F0', '#475569', 1.6);
    ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx + 105, cy - 6, 15 * p1, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(cx + 101, cy - 2, 8, 14);
    // Strutting figure stepping brazenly over the rope and reaching ahead (pre- + sumpt)
    const px = lerp(cx - 98, cx + 14, p2);
    drawPerson(ctx, px, cy + 8, 0.96 * p1, '#7C3AED', {});
    // Overreaching arm grabbing the trophy before permission
    ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px + 8, cy + 2); ctx.lineTo(lerp(px + 20, cx + 92, p2), cy - 6); ctx.stroke();
    drawTag(ctx, cx - 102, cy - 58, '越界抢先', '#F3E8FF', '#6B21A8', 11);
    drawTag(ctx, cx + 102, cy - 58, '未经许可', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy - 32, '冒昧放肆', '#DC2626', p3, -0.08);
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
    rrect(ctx, cx - 72, cy + 12, 88, 38, 10, '#CBD5E1', '#64748B', 1.6);
    drawPerson(ctx, cx - 28, cy + 6, 0.92 * p1, '#64748B', {});
    // Wavy discomfort lines above head
    ctx.strokeStyle = '#65A30D'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      const yy = cy - 36 - i * 9;
      ctx.moveTo(cx - 52, yy); ctx.quadraticCurveTo(cx - 38, yy - 6 * Math.sin(t * 8 + i), cx - 26, yy);
      ctx.quadraticCurveTo(cx - 14, yy + 6 * Math.sin(t * 8 + i), cx - 2, yy); ctx.stroke();
    }
    // Draining energy battery gauge on the right (mal- + aise)
    rrect(ctx, cx + 74, cy - 38, 38, 80, 6, '#F8FAFC', '#475569', 2);
    rrect(ctx, cx + 85, cy - 46, 16, 8, 2, '#475569', null, 0);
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
    rrect(ctx, cx - 96, cy + 32, 192, 22, 4, '#334155', '#0F172A', 2);
    // Impact progress: hammer slams down at p2 = 0.55
    const hit = clamp01(p2 / 0.55), after = clamp01((p2 - 0.52) / 0.48);
    // Solid granite rock shrinking into powder pile upon impact
    if (after < 0.5) {
      const sc = (1 - after * 1.8) * p1;
      ctx.fillStyle = '#64748B'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 42 * sc, cy + 32); ctx.lineTo(cx - 32 * sc, cy - 12 * sc);
      ctx.lineTo(cx + 6 * sc, cy - 24 * sc); ctx.lineTo(cx + 42 * sc, cy - 4 * sc);
      ctx.lineTo(cx + 38 * sc, cy + 32); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Expanding conical pile of fine dust + airborne powder particles
    if (after > 0) {
      ctx.fillStyle = '#D6D3D1'; ctx.strokeStyle = '#78716C'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx - 76 * after, cy + 32); ctx.quadraticCurveTo(cx, cy + 4 - 10 * after, cx + 76 * after, cy + 32);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#A8A29E';
      for (let i = 0; i < 16; i++) {
        const ang = (i / 15) * Math.PI;
        const dist = 24 + 86 * after * (0.6 + (i % 3) * 0.2);
        ctx.beginPath(); ctx.arc(cx - Math.cos(ang) * dist, cy + 26 - Math.sin(ang) * dist * 0.65, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Descending heavy hydraulic pestle/hammer
    const hy = lerp(cy - 82, cy - 12, hit < 1 ? hit * hit : 1 - after * 0.6);
    rrect(ctx, cx - 28, hy - 18, 56, 30, 4, '#DC2626', '#7F1D1D', 2);
    rrect(ctx, cx - 8, hy - 48, 16, 32, 2, '#94A3B8', '#475569', 1.4);
    drawTag(ctx, cx - 106, cy - 60, '坚硬岩块', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 106, cy - 60, '化为齑粉', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 26, '研磨粉碎', '#DC2626', p3, -0.07);
    ctx.restore();
  },

  'chasm'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    const gap = lerp(8, 62, p2);
    // Deep dark abyss background
    rrect(ctx, cx - gap - 8, cy - 12, (gap + 8) * 2, 72, 4, '#0F172A', null, 0);
    // Left cliff plateau
    ctx.fillStyle = '#78716C'; ctx.strokeStyle = '#44403C'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 156, cy - 12); ctx.lineTo(cx - gap, cy - 12); ctx.lineTo(cx - gap + 12, cy + 16);
    ctx.lineTo(cx - gap - 6, cy + 58); ctx.lineTo(cx - 156, cy + 58); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, cx - 156, cy - 16, 156 - gap, 8, 2, '#16A34A', null, 0);
    // Right cliff plateau
    ctx.fillStyle = '#78716C';
    ctx.beginPath();
    ctx.moveTo(cx + gap, cy - 12); ctx.lineTo(cx + 156, cy - 12); ctx.lineTo(cx + 156, cy + 58);
    ctx.lineTo(cx + gap + 6, cy + 58); ctx.lineTo(cx + gap - 12, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, cx + gap, cy - 16, 156 - gap, 8, 2, '#16A34A', null, 0);
    // Two opposing figures on opposite cliff edges
    drawPerson(ctx, cx - gap - 36, cy - 34, 0.85 * p1, '#2563EB', {});
    drawPerson(ctx, cx + gap + 36, cy - 34, 0.85 * p1, '#DC2626', {});
    // Double-headed width arrow showing widening divide
    if (p2 > 0.2) {
      drawArrow(ctx, cx - 6, cy + 18, cx - gap + 8, cy + 18, '#FACC15', 2, 7);
      drawArrow(ctx, cx + 6, cy + 18, cx + gap - 8, cy + 18, '#FACC15', 2, 7);
    }
    drawTag(ctx, cx - 110, cy - 66, '立场 A', '#DBEAFE', '#1E40AF', 11);
    drawTag(ctx, cx + 110, cy - 66, '立场 B', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 36, '深刻鸿沟分歧', '#0F172A', p3, -0.05);
    ctx.restore();
  },

  'obtuse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: geometric angle opening from sharp acute (35°) to wide obtuse (145°)
    const vx = cx - 76, vy = cy + 32;
    const ang = lerp(-Math.PI * 0.22, -Math.PI * 0.82, p2);
    ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(vx + 68, vy); ctx.lineTo(vx, vy); ctx.lineTo(vx + Math.cos(ang) * 68, vy + Math.sin(ang) * 68); ctx.stroke();
    ctx.fillStyle = 'rgba(245,158,11,0.28)'; ctx.beginPath(); ctx.moveTo(vx, vy); ctx.arc(vx, vy, 30, ang, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#B45309'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(Math.round(lerp(40, 148, p2)) + '°', vx + 8, vy - 36);
    // Right: bright idea dart bouncing harmlessly off a thick dull head/helmet
    const hx = cx + 88, hy = cy + 6;
    ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(hx, hy, 28 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Blank uncomprehending eyes
    ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.arc(hx - 10, hy - 4, 3, 0, Math.PI * 2); ctx.arc(hx + 10, hy - 4, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hx - 8, hy + 10); ctx.lineTo(hx + 8, hy + 10); ctx.stroke();
    // Idea lightbulb arrow rebounding
    const bx = p2 < 0.5 ? lerp(cx + 4, hx - 34, p2 * 2) : lerp(hx - 34, cx + 16, (p2 - 0.5) * 2);
    const by = p2 < 0.5 ? cy - 22 : lerp(cy - 22, cy - 52, (p2 - 0.5) * 2);
    drawLightbulb(ctx, bx, by, 0.72 * p1, 0.9);
    drawTag(ctx, cx - 96, cy - 62, '钝角变钝', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 88, cy - 62, '提示弹开', '#F1F5F9', '#334155', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy + 28, '迟钝愚钝', '#B45309', p3, -0.06);
    ctx.restore();
  },

  'ascendant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rising golden arc & glowing sun/star ascending from lower left to upper right
    ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.6; ctx.setLineDash([5, 4]);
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
    ctx.fillStyle = '#FBBF24'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, 19 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Ascending bar columns underneath showing dominant rise
    for (let i = 0; i < 5; i++) {
      const bh = (16 + i * 14) * clamp01(p2 * 1.4 - i * 0.12);
      rrect(ctx, cx - 122 + i * 48, cy + 52 - bh, 26, bh, 3, i === 4 ? '#F59E0B' : '#FDE68A', '#D97706', 1.2);
    }
    drawTag(ctx, cx - 102, cy - 60, '势头攀升', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 102, cy + 44, '占据主宰', '#F59E0B', '#FFFFFF', 11);
    if (p3 > 0) drawStamp(ctx, cx - 18, cy - 28, '上升主宰', '#D97706', p3, -0.07);
    ctx.restore();
  },

  'swear'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Vertical divider splitting solemn oath (left) vs angry cursing (right)
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 64); ctx.lineTo(cx, cy + 54); ctx.stroke(); ctx.setLineDash([]);
    // Left: solemn hand on law book with golden oath radiance
    rrect(ctx, cx - 128, cy + 16, 76, 26, 4, '#1E3A8A', '#1E40AF', 1.8);
    ctx.fillStyle = '#FDE68A'; ctx.fillRect(cx - 120, cy + 20, 60, 4);
    const handY = lerp(cy - 18, cy + 10, p2);
    rrect(ctx, cx - 108, handY - 12, 36, 18, 6, '#FDBA74', '#C2410C', 1.4);
    if (p2 > 0.4) drawSparkle(ctx, cx - 90, cy - 28, 9, '#F59E0B', t * 3);
    // Right: fuming red face shouting jagged curse bubble (#@!*)
    const sh = Math.sin(t * 28) * 2.5 * p2;
    ctx.fillStyle = '#FCA5A5'; ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 58 + sh, cy + 20, 20 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Angry V eyebrows
    ctx.strokeStyle = '#7F1D1D'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx + 48 + sh, cy + 12); ctx.lineTo(cx + 56 + sh, cy + 16); ctx.moveTo(cx + 68 + sh, cy + 12); ctx.lineTo(cx + 60 + sh, cy + 16); ctx.stroke();
    // Comic curse speech bubble
    if (p2 > 0.2) {
      rrect(ctx, cx + 66, cy - 42, 82 * p2, 34 * p2, 8, '#FEE2E2', '#DC2626', 1.8);
      ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('#@!*', cx + 107, cy - 20);
    }
    drawTag(ctx, cx - 90, cy - 60, '庄严宣誓', '#DBEAFE', '#1E40AF', 11);
    drawTag(ctx, cx + 90, cy - 60, '怒极咒骂', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '宣誓 / 咒骂', '#B91C1C', p3, -0.05);
    ctx.restore();
  },

  'compendium'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: stack of 4 thick encyclopedias
    const cols = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];
    cols.forEach((c, i) => {
      const bx = lerp(cx - 148, cx - 84, p2 * 0.6);
      rrect(ctx, bx, cy + 28 - i * 18, 66 * (1 - 0.25 * p2), 15, 3, c, '#1E293B', 1.2);
    });
    // Center: golden compression funnel
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 32, cy - 36); ctx.lineTo(cx + 22, cy - 12); ctx.lineTo(cx + 22, cy + 16); ctx.lineTo(cx - 32, cy + 40);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    drawArrow(ctx, cx - 24, cy + 2, cx + 16, cy + 2, '#B45309', 2.4, 7);
    // Right: single sleek pocket compendium handbook with ribbon bookmark
    const bw = 72 * clamp01(p1 + 0.3 * p2);
    rrect(ctx, cx + 44, cy - 34, bw, 78, 6, '#1E40AF', '#1E3A8A', 2);
    rrect(ctx, cx + 52, cy - 26, bw - 16, 62, 3, '#EFF6FF', '#93C5FD', 1);
    ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath(); ctx.moveTo(cx + 60, cy - 14 + k * 12); ctx.lineTo(cx + 60 + 36 * p2, cy - 14 + k * 12); ctx.stroke();
    }
    ctx.fillStyle = '#EF4444'; ctx.fillRect(cx + 92, cy + 44, 7, 14 * p2);
    drawTag(ctx, cx - 108, cy - 60, '海量典籍', '#EDE9FE', '#5B21B6', 11);
    drawTag(ctx, cx + 82, cy - 60, '浓缩精华', '#DBEAFE', '#1E40AF', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 36, '摘要 · 汇编', '#1E40AF', p3, -0.06);
    ctx.restore();
  },

  'preternatural'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dashed dome representing normal natural order
    ctx.fillStyle = 'rgba(226,232,240,0.45)'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.arc(cx - 48, cy + 46, 78 * p1, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    // Ordinary little pine tree grounded inside the natural dome
    ctx.fillStyle = '#10B981'; ctx.beginPath();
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
      drawSparkle(ctx, fx + 26, fy + 16, 6, '#F59E0B', -t * 4);
    }
    drawTag(ctx, cx - 56, cy - 58, '自然常态', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 86, cy - 64, '超越边界', '#EDE9FE', '#6D28D9', 11);
    if (p3 > 0) drawStamp(ctx, cx + 32, cy + 32, '超乎寻常', '#7C3AED', p3, -0.06);
    ctx.restore();
  },

  'disinter'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Underground earth cross-section + green turf
    rrect(ctx, cx - 152, cy + 2, 304, 54, 4, '#78350F', '#451A03', 1.6);
    rrect(ctx, cx - 152, cy - 4, 304, 8, 2, '#16A34A', null, 0);
    // Stone tombstone on left
    ctx.fillStyle = '#94A3B8'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx - 118, cy - 4); ctx.lineTo(cx - 118, cy - 44 * p1);
    ctx.arc(cx - 98, cy - 44 * p1, 20, Math.PI, 0); ctx.lineTo(cx - 78, cy - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Excavated cavity in the soil
    ctx.fillStyle = '#451A03'; ctx.fillRect(cx - 24, cy + 2, 56, 42 * p2);
    // Buried golden relic chest rising upward out of the earth (dis- + in- + ter)
    const boxY = lerp(cy + 26, cy - 40, p2);
    rrect(ctx, cx - 18, boxY, 44, 24, 4, '#D97706', '#FEF3C7', 1.8);
    ctx.fillStyle = '#FEF3C7'; ctx.fillRect(cx - 2, boxY + 8, 12, 8);
    // Shovel lifting alongside
    ctx.strokeStyle = '#92400E'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx + 58, cy - 52); ctx.lineTo(cx + 34, boxY + 12); ctx.stroke();
    drawArrow(ctx, cx + 4, cy + 44, cx + 4, cy - 54 * p2, '#F59E0B', 2.4, 8);
    drawTag(ctx, cx - 98, cy + 36, '入土深埋', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 96, cy - 56, '掘土而出', '#DCFCE7', '#166534', 11);
    if (p3 > 0) drawStamp(ctx, cx + 76, cy + 28, '从墓中掘出', '#B45309', p3, 0.06);
    ctx.restore();
  },

  'postulate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Foundational cornerstone block dropping firmly into base (postulate = starting point)
    const baseY = lerp(cy - 18, cy + 22, p1);
    rrect(ctx, cx - 108, baseY, 216, 30, 6, '#1D4ED8', '#1E3A8A', 2);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('假定前提 P₀ (Axiom)', cx, baseY + 19);
    // Logical theorem blocks rising step-by-step atop the postulate
    const t1 = clamp01(p2 * 2), t2 = clamp01((p2 - 0.45) / 0.55);
    if (t1 > 0) {
      rrect(ctx, cx - 84, cy - 16 * t1, 74, 28 * t1, 5, '#DBEAFE', '#2563EB', 1.6);
      rrect(ctx, cx + 10, cy - 16 * t1, 74, 28 * t1, 5, '#DBEAFE', '#2563EB', 1.6);
      drawArrow(ctx, cx - 47, cy + 20, cx - 47, cy + 12, '#1D4ED8', 2, 6);
      drawArrow(ctx, cx + 47, cy + 20, cx + 47, cy + 12, '#1D4ED8', 2, 6);
    }
    if (t2 > 0) {
      rrect(ctx, cx - 52, cy - 56 * t2, 104, 28 * t2, 6, '#EFF6FF', '#1D4ED8', 1.8);
      ctx.fillStyle = '#1E40AF'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText('推演结论 Q', cx, cy - 38 * t2);
      drawArrow(ctx, cx, cy - 16, cx, cy - 26, '#2563EB', 2, 6);
    }
    drawTag(ctx, cx - 114, cy - 58, '假定为真', '#DBEAFE', '#1E40AF', 11);
    drawTag(ctx, cx + 114, cy - 58, '立论基石', '#E0E7FF', '#3730A3', 11);
    if (p3 > 0) drawStamp(ctx, cx + 88, cy + 2, '前提假定', '#1D4ED8', p3, 0.08);
    ctx.restore();
  },

  'terminus'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Railway track stretching from left to end buffer on right
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 154, cy + 38); ctx.lineTo(cx + 116, cy + 38); ctx.stroke();
    for (let x = -146; x <= 108; x += 18) { ctx.fillStyle = '#94A3B8'; ctx.fillRect(cx + x, cy + 38, 6, 6); }
    // Bold red-and-white railway buffer stop & Roman boundary pillar
    rrect(ctx, cx + 112, cy - 28 * p1, 28, 68 * p1, 4, '#E2E8F0', '#475569', 2);
    rrect(ctx, cx + 102, cy + 12, 12, 26, 2, '#DC2626', '#7F1D1D', 1.6);
    ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.arc(cx + 126, cy - 38 * p1, 14 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(cx + 117, cy - 41 * p1, 18, 6);
    // Train gliding from left and braking smoothly to a complete stop at buffer
    const tx = lerp(cx - 134, cx + 22, easeOut(p2));
    rrect(ctx, tx, cy - 2, 74, 34, 8, '#0284C7', '#0369A1', 2);
    rrect(ctx, tx + 44, cy + 4, 22, 14, 3, '#BAE6FD', '#0369A1', 1);
    rrect(ctx, tx + 10, cy + 4, 24, 14, 3, '#BAE6FD', '#0369A1', 1);
    [tx + 16, tx + 58].forEach(wx => { ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(wx, cy + 34, 7, 0, Math.PI * 2); ctx.fill(); });
    // Brake puff when halted
    if (p2 > 0.7) {
      ctx.fillStyle = 'rgba(148,163,184,0.6)';
      ctx.beginPath(); ctx.arc(tx + 78, cy - 14, 8 * (p2 - 0.6), 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 102, cy - 58, '行进终点', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 96, cy - 64, '界碑止步', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx - 26, cy - 34, '终点站', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'soak'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Clear glass water basin
    const waterTop = cy + 6 + 6 * p2;
    rrect(ctx, cx - 98, waterTop, 196, 46 - 6 * p2, 6, 'rgba(56,189,248,0.45)', '#0284C7', 1.6);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.6;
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
        ctx.fillStyle = '#0284C7'; ctx.beginPath(); ctx.arc(cx + i * 24, sy + sh + 6 + dy, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx - 114, cy - 60, '浸入吸水', '#FEF9C3', '#854D0E', 11);
    drawTag(ctx, cx + 114, cy - 60, '充分湿透', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 42, '彻底湿透', '#0284C7', p3, -0.05);
    ctx.restore();
  },

  'deplorable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dilapidated crooked shack leaking rain on the left
    ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 48); ctx.lineTo(cx - 138, cy - 4); ctx.lineTo(cx - 64, cy + 4); ctx.lineTo(cx - 68, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 146, cy - 2); ctx.lineTo(cx - 102, cy - 32 * p1); ctx.lineTo(cx - 56, cy + 6); ctx.stroke();
    // Weeping face / teardrops in center (de- + plor = weep bitterly)
    ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 6, cy + 2, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 6, cy + 16, 10, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    // Falling blue tears
    if (p2 > 0.1) {
      for (const dir of [-1, 1]) {
        const ty = cy + 6 + ((t * 60) % 28);
        ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(cx + 6 + dir * 9, ty, 4, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Red condemnation gavel striking on right (reproach)
    ctx.save(); ctx.translate(cx + 98, cy + 18); ctx.rotate(lerp(-0.7, 0.15, p2));
    rrect(ctx, -18, -32, 36, 16, 3, '#DC2626', '#7F1D1D', 1.6);
    rrect(ctx, -3, -16, 6, 36, 2, '#92400E', null, 0);
    ctx.restore();
    rrect(ctx, cx + 74, cy + 36, 48, 10, 3, '#78350F', null, 0);
    drawTag(ctx, cx - 100, cy - 60, '惨状可悲', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 98, cy - 60, '令人斥责', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy - 36, '可悲 · 可鄙', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'unimpeachable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Gleaming crystalline emerald shield at center-right
    const sx = cx + 24, sy = cy + 2;
    ctx.fillStyle = '#ECFDF5'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 50 * p1); ctx.lineTo(sx + 42 * p1, sy - 34 * p1);
    ctx.lineTo(sx + 34 * p1, sy + 18 * p1); ctx.lineTo(sx, sy + 48 * p1);
    ctx.lineTo(sx - 34 * p1, sy + 18 * p1); ctx.lineTo(sx - 42 * p1, sy - 34 * p1);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Bold checkmark inside shield
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(sx - 16, sy + 2); ctx.lineTo(sx - 4, sy + 14); ctx.lineTo(sx + 18, sy - 14); ctx.stroke();
    // Three red accusation darts flying from left and bouncing/shattering off the shield
    [-26, 2, 28].forEach((dy, i) => {
      const tp = clamp01((p2 - i * 0.12) / 0.65);
      const hitX = sx - 44;
      const dx = tp < 0.65 ? lerp(cx - 148, hitX, tp / 0.65) : lerp(hitX, hitX - 38, (tp - 0.65) / 0.35);
      const yOff = tp < 0.65 ? dy : dy + (tp - 0.65) * (i === 1 ? -45 : 35);
      drawArrow(ctx, dx - 28, cy + yOff, dx, cy + yOff, '#EF4444', 2.2, 7);
      if (tp > 0.6 && tp < 0.85) drawSparkle(ctx, hitX, cy + dy, 8, '#10B981', t * 6);
    });
    drawTag(ctx, cx - 102, cy - 60, '挑刺弹劾', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 96, cy - 60, '无懈可击', '#D1FAE5', '#065F46', 11);
    if (p3 > 0) drawStamp(ctx, cx + 24, cy + 32, '无可置疑', '#059669', p3, -0.05);
    ctx.restore();
  },

  'insensible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Muted stone-grey unresponsive figure inside a thick grey isolation bubble
    ctx.fillStyle = 'rgba(148,163,184,0.22)'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(cx, cy + 6, 48 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx, cy + 12, 0.92 * p1, '#64748B', {});
    ctx.fillStyle = '#475569'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('...', cx, cy - 26);
    // Left stimulus: ringing red alarm bell bouncing off
    const bellShake = Math.sin(t * 22) * 3 * p2;
    ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(cx - 108 + bellShake, cy - 6, 14 * p1, Math.PI, 0); ctx.lineTo(cx - 90 + bellShake, cy + 12); ctx.lineTo(cx - 126 + bellShake, cy + 12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#FCA5A5'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 82, cy + 2, 12 + 8 * p2, -0.6, 0.6); ctx.stroke();
    // Right stimulus: glowing pink heart / rose ignored
    ctx.fillStyle = '#EC4899';
    ctx.beginPath(); ctx.arc(cx + 98, cy - 4, 10 * p1, 0, Math.PI * 2); ctx.arc(cx + 114, cy - 4, 10 * p1, 0, Math.PI * 2);
    ctx.moveTo(cx + 89, cy); ctx.lineTo(cx + 106, cy + 20); ctx.lineTo(cx + 123, cy); ctx.fill();
    if (p2 > 0.3) drawCross(ctx, cx + 64, cy + 4, 10, '#64748B', 2.4);
    drawTag(ctx, cx - 104, cy - 58, '外界刺激', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 104, cy - 58, '毫无感应', '#F1F5F9', '#475569', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '无知觉·冷漠', '#475569', p3, -0.05);
    ctx.restore();
  },

  'reconvene'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central round conference table
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(cx, cy + 10, 44 * p1, 28 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Summoning radar rings radiating from table
    if (p2 > 0.05 && p2 < 0.85) {
      ctx.strokeStyle = `rgba(37,99,235,${1 - p2})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx, cy + 10, 46 + 74 * p2, 30 + 44 * p2, 0, 0, Math.PI * 2); ctx.stroke();
    }
    // 5 delegates scattered at perimeter converging back around the table (re- + con- + vene)
    const cols = ['#2563EB', '#059669', '#D97706', '#7C3AED', '#DC2626'];
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
      const rX = lerp(132, 66, p2), rY = lerp(68, 42, p2);
      const px = cx + Math.cos(ang) * rX, py = cy + 8 + Math.sin(ang) * rY;
      ctx.fillStyle = cols[i]; ctx.beginPath(); ctx.arc(px, py, 10 * p1, 0, Math.PI * 2); ctx.fill();
      if (p2 < 0.75) drawArrow(ctx, cx + Math.cos(ang) * 112, cy + 8 + Math.sin(ang) * 58, cx + Math.cos(ang) * 84, cy + 8 + Math.sin(ang) * 48, cols[i], 1.6, 5);
    }
    drawTag(ctx, cx - 108, cy - 64, '休会分散', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 108, cy - 64, '再次聚齐', '#DBEAFE', '#1E40AF', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 10, '重新召集', '#1D4ED8', p3, -0.05);
    ctx.restore();
  },

  'anachronistic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Medieval stone castle battlement on left
    rrect(ctx, cx - 148, cy - 26, 78, 76 * p1, 3, '#94A3B8', '#475569', 1.8);
    for (let i = 0; i < 3; i++) rrect(ctx, cx - 148 + i * 28, cy - 40, 20, 16, 2, '#94A3B8', '#475569', 1.4);
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(cx - 109, cy + 50, 16, Math.PI, 0); ctx.fill();
    // Knight helmet figure in center
    ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 6, cy - 8, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B'; ctx.fillRect(cx - 18, cy - 12, 24, 6);
    // Glowing modern smartphone popping into the knight's hand + Wi-Fi arcs
    const phX = lerp(cx + 128, cx + 44, p2);
    rrect(ctx, phX, cy - 18, 26, 46, 5, '#0F172A', '#38BDF8', 2);
    rrect(ctx, phX + 3, cy - 12, 20, 34, 2, '#38BDF8', null, 0);
    if (p2 > 0.4) {
      ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(phX + 13, cy - 26, 7 + i * 7, -Math.PI * 0.8, -Math.PI * 0.2); ctx.stroke();
      }
    }
    // Reverse spinning clock icon on far right (ana- + chron)
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 114, cy + 8, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const handA = -t * 10;
    ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx + 114, cy + 8); ctx.lineTo(cx + 114 + Math.cos(handA) * 14, cy + 8 + Math.sin(handA) * 14); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 64, '1300 古堡', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 104, cy - 64, '2026 手机', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx + 8, cy + 34, '时代错误', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'mordant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Speech bubble morphing into snapping metallic jagged jaws (mord = bite)
    const jawGap = lerp(22, 4, Math.abs(Math.sin(p2 * Math.PI * 2)));
    ctx.fillStyle = '#FEE2E2'; ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.2;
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
    rrect(ctx, cx + 66, cy - 26, 72, 54, 8, '#F8FAFC', '#64748B', 2);
    if (p2 > 0.2) {
      ctx.fillStyle = '#84CC16';
      for (let i = 0; i < 4; i++) {
        const ax = lerp(cx + 10, cx + 82 + i * 10, (p2 + i * 0.15) % 1);
        const ay = cy - 12 + i * 11;
        ctx.beginPath(); ctx.arc(ax, ay, 5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx - 72, cy - 66, 'mord 啃咬', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 100, cy - 60, '苛刻刺痛', '#ECFCCB', '#3F6212', 11);
    if (p3 > 0) drawStamp(ctx, cx + 28, cy + 32, '尖酸刻薄', '#DC2626', p3, -0.07);
    ctx.restore();
  },

  'royalty'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: royal golden crown resting on purple velvet cushion
    rrect(ctx, cx - 144, cy + 16, 92, 26, 12, '#7E22CE', '#581C87', 1.8);
    ctx.fillStyle = '#FBBF24'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 128, cy + 14); ctx.lineTo(cx - 134, cy - 20 * p1); ctx.lineTo(cx - 114, cy - 2);
    ctx.lineTo(cx - 98, cy - 28 * p1); ctx.lineTo(cx - 82, cy - 2); ctx.lineTo(cx - 62, cy - 20 * p1);
    ctx.lineTo(cx - 68, cy + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Right: published book / vinyl record sending golden % royalty coins
    rrect(ctx, cx + 52, cy - 26, 56, 68, 5, '#DBEAFE', '#1D4ED8', 2);
    ctx.fillStyle = '#1E40AF'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('©', cx + 80, cy + 12);
    // Stream of golden % coins arcing from book toward royal coffer
    for (let i = 0; i < 3; i++) {
      const cp = clamp01((p2 * 1.4 - i * 0.22));
      const coinX = lerp(cx + 50, cx - 42, cp), coinY = lerp(cy + 4, cy - 18, cp) - Math.sin(cp * Math.PI) * 26;
      ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(coinX, coinY, 10 * (cp > 0 ? 1 : 0), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (cp > 0.05) { ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('%', coinX, coinY + 3.5); }
    }
    drawTag(ctx, cx - 98, cy - 60, '皇家身份', '#F3E8FF', '#6B21A8', 11);
    drawTag(ctx, cx + 82, cy - 60, '作品版税', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 32, '皇室 · 版税', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'effusive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Goblet/vessel at center rapidly filling and overflowing wildly (ef- + fus = pour out)
    ctx.fillStyle = '#FDF2F8'; ctx.strokeStyle = '#DB2777'; ctx.lineWidth = 2.4;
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
          ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
        } else {
          drawSparkle(ctx, px, py, 7, '#F59E0B', t * 5 + i);
        }
      }
      ctx.fillStyle = '#BE185D'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!!!', cx, cy - 42 - 10 * Math.sin(t * 10));
    }
    drawTag(ctx, cx - 104, cy - 60, '情感倾泻', '#FCE7F3', '#9D174D', 11);
    drawTag(ctx, cx + 104, cy - 60, '溢于言表', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '感情泛滥', '#DB2777', p3, -0.06);
    ctx.restore();
  },

  'gainsay'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left debater making an affirmative claim
    drawPerson(ctx, cx - 118, cy + 16, 0.92 * p1, '#2563EB', {});
    rrect(ctx, cx - 92, cy - 42, 76, 34, 8, '#DBEAFE', '#2563EB', 1.8);
    ctx.fillStyle = '#1E40AF'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('YES / 真', cx - 54, cy - 20);
    // Right debater leaning in and firing bold opposing claim (gain- = against + say)
    drawPerson(ctx, cx + 118, cy + 16, 0.92 * p1, '#DC2626', {});
    const bx = lerp(cx + 42, cx - 14, p2);
    rrect(ctx, bx, cy - 42, 78, 34, 8, '#FEE2E2', '#DC2626', 2);
    ctx.fillStyle = '#991B1B'; ctx.fillText('NO! / 假', bx + 39, cy - 20);
    // Collision spark & red X over left claim
    if (p2 > 0.6) {
      drawSparkle(ctx, cx - 14, cy - 24, 11, '#F59E0B', t * 6);
      drawCross(ctx, cx - 54, cy - 25, 16 * ((p2 - 0.6) / 0.4), '#DC2626', 3.2);
    }
    drawTag(ctx, cx - 102, cy - 66, '提出断言', '#DBEAFE', '#1E40AF', 11);
    drawTag(ctx, cx + 102, cy - 66, '针锋唱反调', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '否认 · 反对', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'dissemble'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // True anxious/secretive face at center
    ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 38 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx, cy + 18, 12, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(cx + 22, cy - 16, 4.5, 0, Math.PI * 2); ctx.fill();
    // Cheerful golden theater mask sliding smoothly from right to cover the true face
    const mx = lerp(cx + 106, cx + 6, p2);
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(mx, cy, 36 * p1, 42 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#92400E';
    ctx.beginPath(); ctx.arc(mx - 12, cy - 8, 3.5, 0, Math.PI * 2); ctx.arc(mx + 12, cy - 8, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(mx, cy + 4, 15, 0.15, Math.PI - 0.15); ctx.stroke();
    // Stick handle holding the mask
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(mx + 26, cy + 28); ctx.lineTo(mx + 44, cy + 54); ctx.stroke();
    drawTag(ctx, cx - 98, cy - 58, '隐藏真相', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 98, cy - 58, '假面伪装', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx - 26, cy + 34, '假象掩饰', '#D97706', p3, -0.07);
    ctx.restore();
  },

  'apt'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: puzzle frame with a cutout slot and matching piece snapping right in (aptus = fitted)
    rrect(ctx, cx - 144, cy - 28, 86, 68, 6, '#DBEAFE', '#2563EB', 1.8);
    rrect(ctx, cx - 114, cy - 8, 30, 30, 4, '#FFFFFF', '#93C5FD', 1.5);
    const px = lerp(cx - 42, cx - 114, p2), py = lerp(cy - 44, cy - 8, p2);
    rrect(ctx, px, py, 30, 30, 4, '#2563EB', '#1E3A8A', 1.8);
    if (p2 > 0.85) drawSparkle(ctx, cx - 99, cy + 7, 12, '#F59E0B', t * 5);
    // Right: quick-minded student with glowing lightbulb flashing on (intelligent / responsive)
    drawPerson(ctx, cx + 76, cy + 20, 0.92 * p1, '#059669', {});
    drawLightbulb(ctx, cx + 76, cy - 36, 0.95 * p1, p2);
    if (p2 > 0.4) {
      drawArrow(ctx, cx + 16, cy + 16, cx + 48, cy + 4, '#10B981', 2.2, 7);
    }
    drawTag(ctx, cx - 100, cy - 60, '恰当贴合', '#DBEAFE', '#1E40AF', 11);
    drawTag(ctx, cx + 86, cy - 66, '一点就通', '#D1FAE5', '#065F46', 11);
    if (p3 > 0) drawStamp(ctx, cx + 4, cy + 32, '恰当 · 聪敏', '#059669', p3, -0.06);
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
    ctx.fillStyle = '#FDA4AF'; ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2.4;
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
    if (p3 > 0) drawStamp(ctx, cx - 8, cy + 36, '撇嘴 · 起褶', '#E11D48', p3, -0.06);
    ctx.restore();
  },

  'harbor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Calm turquoise harbor bay enclosed by a curved stone breakwater
    rrect(ctx, cx - 152, cy - 20, 304, 74, 8, '#E0F2FE', '#0284C7', 1.4);
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx - 26, cy + 14, 62 * p1, Math.PI * 0.35, Math.PI * 1.65); ctx.stroke();
    // Small sailboat sailing from stormy right waters into the sheltered cove
    const bx = lerp(cx + 114, cx - 32, p2);
    ctx.fillStyle = '#92400E';
    ctx.beginPath(); ctx.moveTo(bx - 18, cy + 20); ctx.lineTo(bx + 18, cy + 20); ctx.lineTo(bx + 12, cy + 30); ctx.lineTo(bx - 12, cy + 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(bx, cy - 8); ctx.lineTo(bx + 16, cy + 16); ctx.lineTo(bx, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Metaphorical heart silhouette on right keeping a secret flame inside (harbor a thought)
    const hx = cx + 96, hy = cy - 36;
    ctx.fillStyle = '#FCE7F3'; ctx.strokeStyle = '#DB2777'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(hx - 10, hy, 12 * p1, 0, Math.PI * 2); ctx.arc(hx + 10, hy, 12 * p1, 0, Math.PI * 2);
    ctx.moveTo(hx - 21, hy + 4); ctx.lineTo(hx, hy + 26); ctx.lineTo(hx + 21, hy + 4); ctx.fill(); ctx.stroke();
    if (p2 > 0.3) drawSparkle(ctx, hx, hy + 6, 7, '#F59E0B', t * 4);
    drawTag(ctx, cx - 96, cy - 60, '避风庇护', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 96, cy - 66, '心怀暗藏', '#FCE7F3', '#9D174D', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 28, '隐匿 · 心怀', '#0369A1', p3, -0.05);
    ctx.restore();
  },

  'plastic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: soft clay lump morphing smoothly into a sculpted vase (pliable / moldable)
    rrect(ctx, cx - 134, cy + 34, 88, 10, 3, '#94A3B8', '#475569', 1.4);
    const neckW = lerp(30, 12, p2), bellyW = lerp(30, 34, p2);
    ctx.fillStyle = '#FB923C'; ctx.strokeStyle = '#C2410C'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 90 - neckW, cy - 28 * p1); ctx.lineTo(cx - 90 + neckW, cy - 28 * p1);
    ctx.quadraticCurveTo(cx - 90 + bellyW, cy + 4, cx - 90 + 20, cy + 34);
    ctx.lineTo(cx - 90 - 20, cy + 34); ctx.quadraticCurveTo(cx - 90 - bellyW, cy + 4, cx - 90 - neckW, cy - 28 * p1);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Right: shiny neon artificial flower in a pot (artificial / fake)
    rrect(ctx, cx + 64, cy + 16, 44, 30, 4, '#CBD5E1', '#475569', 1.6);
    ctx.strokeStyle = '#22C55E'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx + 86, cy + 16); ctx.lineTo(cx + 86, cy - 20); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + p2 * 0.4;
      ctx.fillStyle = '#F472B6'; ctx.strokeStyle = '#DB2777'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(cx + 86 + Math.cos(a) * 14, cy - 22 + Math.sin(a) * 14, 9, 5, a, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx + 82, cy - 26, 3.5, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 90, cy - 60, '随手可塑', '#FFEDD5', '#9A3412', 11);
    drawTag(ctx, cx + 86, cy - 60, '虚假塑料感', '#FCE7F3', '#9D174D', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '可塑 · 虚假', '#C2410C', p3, -0.05);
    ctx.restore();
  },

  'deify'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rising marble temple pedestal elevating an ordinary person to divine status
    const lift = 34 * p2;
    rrect(ctx, cx - 38, cy + 44 - lift, 76, 12 + lift, 4, '#F1F5F9', '#94A3B8', 1.8);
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
    drawPerson(ctx, cx, cy + 14 - lift, 0.92 * p1, '#D97706', {});
    // Two admirers bowing on left and right below
    drawPerson(ctx, cx - 102, cy + 26, 0.75 * p1, '#475569', {});
    drawPerson(ctx, cx + 102, cy + 26, 0.75 * p1, '#475569', {});
    drawArrow(ctx, cx - 76, cy + 16, cx - 44, cy - 8, '#F59E0B', 2, 6);
    drawArrow(ctx, cx + 76, cy + 16, cx + 44, cy - 8, '#F59E0B', 2, 6);
    drawTag(ctx, cx - 104, cy - 60, 'dei- 神明', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 104, cy - 60, '顶礼崇拜', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 26, '奉若神明', '#D97706', p3, -0.05);
    ctx.restore();
  },

  'scorn'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Offered scroll/gift pushed away toward left
    const gx = lerp(cx - 28, cx - 122, p2), gRot = -0.35 * p2;
    ctx.save(); ctx.translate(gx, cy + 22); ctx.rotate(gRot);
    rrect(ctx, -20, -16, 40, 32, 4, '#FEF3C7', '#D97706', 1.6);
    ctx.fillStyle = '#EF4444'; ctx.fillRect(-3, -16, 6, 32);
    ctx.restore();
    // Haughty figure on the right turning nose up and waving dismissively
    const hx = cx + 68, hy = cy - 6;
    ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(hx, hy, 26 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Raised arrogant eyebrow + downturned sneer mouth
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(hx - 14, hy - 8); ctx.lineTo(hx - 4, hy - 6); ctx.moveTo(hx + 4, hy - 10); ctx.lineTo(hx + 14, hy - 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hx - 10, hy + 10); ctx.quadraticCurveTo(hx, hy + 4, hx + 10, hy + 12); ctx.stroke();
    // Dismissive sweeping hand pushing left
    drawArrow(ctx, cx + 32, cy + 16, cx - 68 * p2, cy + 16, '#64748B', 3, 9);
    if (p2 > 0.25) {
      rrect(ctx, cx + 100, cy - 42, 44, 24, 6, '#F1F5F9', '#64748B', 1.4);
      ctx.fillStyle = '#334155'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('哼!', cx + 122, cy - 26);
    }
    drawTag(ctx, cx - 102, cy - 60, '推开拒斥', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, cx + 68, cy - 60, '嗤之以鼻', '#F1F5F9', '#334155', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy - 22, '轻蔑不屑', '#475569', p3, -0.07);
    ctx.restore();
  },

  'absent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: empty dashed seat outline at desk (身不在 / not present)
    rrect(ctx, cx - 144, cy + 20, 88, 12, 3, '#92400E', '#78350F', 1.4);
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx - 100, cy - 18, 14 * p1, 0, Math.PI * 2); ctx.stroke();
    rrect(ctx, cx - 118, cy - 2, 36, 22, 6, 'rgba(148,163,184,0.1)', '#94A3B8', 1.6);
    ctx.setLineDash([]);
    // Right: student at desk whose mind-cloud drifts upward (神不在 / lost in thought)
    rrect(ctx, cx + 32, cy + 20, 88, 12, 3, '#92400E', '#78350F', 1.4);
    drawPerson(ctx, cx + 76, cy + 4, 0.85 * p1, '#2563EB', {});
    const cloudY = lerp(cy - 18, cy - 48, p2), cloudX = lerp(cx + 76, cx + 114, p2);
    ctx.fillStyle = 'rgba(224,242,254,0.88)'; ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cloudX - 12, cloudY, 12 * p2, 0, Math.PI * 2); ctx.arc(cloudX + 4, cloudY - 4, 15 * p2, 0, Math.PI * 2); ctx.arc(cloudX + 18, cloudY, 11 * p2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0284C7'; ctx.beginPath(); ctx.arc(cx + 88, cy - 18, 3, 0, Math.PI * 2); ctx.arc(cx + 96, cy - 28, 4.5, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 100, cy - 60, '空位缺席', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 76, cy - 64, '心不在焉', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 36, '缺席 · 走神', '#0284C7', p3, -0.05);
    ctx.restore();
  },

  'sophisticated'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: crude simple wooden wheel
    ctx.fillStyle = '#D6D3D1'; ctx.strokeStyle = '#78716C'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 106, cy + 4, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 130, cy + 4); ctx.lineTo(cx - 82, cy + 4); ctx.moveTo(cx - 106, cy - 20); ctx.lineTo(cx - 106, cy + 28); ctx.stroke();
    drawArrow(ctx, cx - 72, cy + 4, cx - 34, cy + 4, '#6366F1', 2.4, 8);
    // Right: intricate interlocking Swiss watch gearwork (complex & refined)
    rrect(ctx, cx - 22, cy - 42, 168, 92, 14, '#EEF2FF', '#4F46E5', 2);
    drawGear(ctx, cx + 22, cy + 6, 26 * p1, 10, t * 2.4, '#C7D2FE', '#4338CA');
    drawGear(ctx, cx + 68, cy - 10, 18 * p2, 8, -t * 3.4, '#FDE68A', '#B45309');
    drawGear(ctx, cx + 82, cy + 24, 16 * p2, 8, t * 3.8, '#A5F3FC', '#0E7490');
    // Sleek monocle/ruby jewel pivot
    ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.arc(cx + 22, cy + 6, 6, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.5) drawSparkle(ctx, cx + 124, cy - 24, 8, '#4F46E5', t * 4);
    drawTag(ctx, cx - 106, cy - 58, '简陋初级', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 66, cy - 62, '精密老练', '#E0E7FF', '#3730A3', 11);
    if (p3 > 0) drawStamp(ctx, cx + 64, cy + 32, '精密 · 老于世故', '#4338CA', p3, -0.05);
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
    rrect(ctx, fx - 20 - cuffGap, cy + 2, 18, 18, 4, '#475569', '#0F172A', 2);
    rrect(ctx, fx - 2 + cuffGap, cy + 2, 18, 18, 4, '#475569', '#0F172A', 2);
    // Iron chain links stretching to a heavy iron ball on the right
    if (p2 > 0.25) {
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath(); ctx.ellipse(fx + 28 + i * 20, cy + 16 + i * 5, 11, 5, 0.2, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = '#1E293B'; ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + 96, cy + 26, 24 * clamp01((p2 - 0.2) / 0.5), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    drawTag(ctx, cx - 98, cy - 58, '足部迈步', '#FFEDD5', '#9A3412', 11);
    drawTag(ctx, cx + 96, cy - 58, '铁镣束缚', '#E2E8F0', '#1E293B', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy - 26, '枷锁束缚', '#334155', p3, -0.07);
    ctx.restore();
  },

  'distain'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Crisp white silk banner / certificate of honor
    rrect(ctx, cx - 72, cy - 44, 144, 92 * p1, 6, '#FFFFFF', '#94A3B8', 2);
    // Golden honor ribbon seal at top right of banner
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(cx + 42, cy - 18, 14 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#334155'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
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
    ctx.strokeStyle = '#581C87'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(bx - 32, cy - 26); ctx.lineTo(bx + 12, cy + 8); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 60, '洁白声誉', '#F8FAFC', '#334155', 11);
    drawTag(ctx, cx + 108, cy - 60, '墨渍玷污', '#F3E8FF', '#581C87', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 30, '玷污贬损', '#6B21A8', p3, -0.06);
    ctx.restore();
  },

  'emulate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Twin-lane running track + checkered finish line on right
    rrect(ctx, cx - 152, cy - 28, 304, 72, 8, '#FFF7ED', '#EA580C', 1.6);
    ctx.strokeStyle = '#FB923C'; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 8); ctx.lineTo(cx + 148, cy + 8); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx + 114, cy - 28); ctx.lineTo(cx + 114, cy + 44); ctx.stroke();
    // Lane 1: Golden mentor/rival running steadily ahead
    const r1x = lerp(cx - 76, cx + 72, p2);
    drawPerson(ctx, r1x, cy - 12, 0.8 * p1, '#D97706', {});
    // Lane 2: Determined emulator starting behind, matching stride, then surging past!
    const r2x = lerp(cx - 126, cx + 118, p2 * p2 * 0.65 + p2 * 0.35);
    drawPerson(ctx, r2x, cy + 24, 0.85 * p1, '#2563EB', {});
    if (p2 > 0.3) drawArrow(ctx, r2x - 36, cy + 24, r2x - 14, cy + 24, '#2563EB', 2.4, 7);
    if (p2 > 0.85) drawSparkle(ctx, cx + 118, cy + 4, 10, '#F59E0B', t * 5);
    drawTag(ctx, cx - 96, cy - 60, '榜样领跑', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 96, cy - 60, '追赶超越', '#DBEAFE', '#1E40AF', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 32, '效仿并超越', '#2563EB', p3, -0.05);
    ctx.restore();
  },

  'pedestrian'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Bottom: zebra crosswalk with a walking pedestrian (ped = foot)
    rrect(ctx, cx - 150, cy + 22, 300, 32, 4, '#475569', '#334155', 1.4);
    for (let i = 0; i < 7; i++) ctx.fillStyle = '#F8FAFC', ctx.fillRect(cx - 134 + i * 42, cy + 32, 24, 10);
    const wx = lerp(cx - 118, cx + 98, p2);
    drawPerson(ctx, wx, cy + 12, 0.86 * p1, '#0F172A', {});
    // Top: flat monotonous grey line (dull/uninspired) vs crossed-out exciting spark
    rrect(ctx, cx - 144, cy - 48, 288, 36, 6, '#F8FAFC', '#CBD5E1', 1.4);
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 128, cy - 30); ctx.lineTo(cx + 128 * p1, cy - 30); ctx.stroke();
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('平淡无起伏 ... Zzz', cx, cy - 36);
    drawTag(ctx, cx - 102, cy - 66, '徒步行人', '#E2E8F0', '#334155', 11);
    drawTag(ctx, cx + 102, cy - 66, '平庸无奇', '#F1F5F9', '#64748B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 2, '行人 · 平庸', '#475569', p3, -0.05);
    ctx.restore();
  },

  'applause'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rhythmic clapping hands at center
    const clap = Math.abs(Math.sin(t * 18)) * 18 * p2;
    ctx.save(); ctx.translate(cx - 6 - clap, cy - 8); ctx.rotate(-0.28);
    rrect(ctx, -18, -24, 24, 42, 8, '#FDBA74', '#C2410C', 2);
    ctx.restore();
    ctx.save(); ctx.translate(cx + 6 + clap, cy - 8); ctx.rotate(0.28);
    rrect(ctx, -6, -24, 24, 42, 8, '#FDBA74', '#C2410C', 2);
    ctx.restore();
    // Golden acoustic clap bursts radiating out
    if (p2 > 0.1) {
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.6;
      for (let i = -2; i <= 2; i++) {
        const a = -Math.PI * 0.5 + i * 0.42;
        ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 26, cy - 18 + Math.sin(a) * 26);
        ctx.lineTo(cx + Math.cos(a) * (42 + 10 * Math.sin(t * 18)), cy - 18 + Math.sin(a) * (42 + 10 * Math.sin(t * 18))); ctx.stroke();
      }
      drawSparkle(ctx, cx - 58, cy - 36, 7, '#F59E0B', t * 5);
      drawSparkle(ctx, cx + 58, cy - 36, 7, '#F59E0B', -t * 5);
    }
    // Row of cheering audience silhouettes along bottom
    for (let i = -2; i <= 2; i++) {
      const bob = Math.sin(t * 14 + i) * 3 * p2;
      ctx.fillStyle = '#3B82F6'; ctx.beginPath(); ctx.arc(cx + i * 54, cy + 36 + bob, 11 * p1, 0, Math.PI * 2); ctx.fill();
      rrect(ctx, cx + i * 54 - 16, cy + 48 + bob, 32, 12, 6, '#2563EB', null, 0);
    }
    drawTag(ctx, cx - 104, cy - 60, '齐声拍手', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 104, cy - 60, '热烈认可', '#DBEAFE', '#1E40AF', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 20, '鼓掌认可', '#D97706', p3, -0.05);
    ctx.restore();
  },

  'taper'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: slender tapering wax candle narrowing gracefully toward the tip (Old English tapor)
    const topW = lerp(18, 4, p2);
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 104 - topW, cy - 34 * p1); ctx.lineTo(cx - 104 + topW, cy - 34 * p1);
    ctx.lineTo(cx - 82, cy + 46); ctx.lineTo(cx - 126, cy + 46); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Warm flickering flame at candle tip
    ctx.fillStyle = '#F97316'; ctx.beginPath();
    ctx.ellipse(cx - 104, cy - 46 * p1, 6, 11 + Math.sin(t * 16) * 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(cx - 104, cy - 43 * p1, 3.5, 0, Math.PI * 2); ctx.fill();
    // Right: 6 descending teal bars tapering smoothly down to near zero (diminish gradually)
    for (let i = 0; i < 6; i++) {
      const hBar = lerp(74, 8, i / 5) * clamp01(p2 * 1.4 - i * 0.08);
      rrect(ctx, cx - 22 + i * 28, cy + 46 - hBar, 18, hBar, 3, '#0D9488', '#115E59', 1.2);
    }
    if (p2 > 0.2) drawArrow(ctx, cx - 14, cy - 36, cx + 132, cy + 28, '#0F766E', 2.2, 8);
    drawTag(ctx, cx - 104, cy - 66, '锥形细烛', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 76, cy - 60, '逐渐减弱', '#CCFBF1', '#115E59', 11);
    if (p3 > 0) drawStamp(ctx, cx + 32, cy + 12, '渐细 · 渐弱', '#0F766E', p3, -0.06);
    ctx.restore();
  },

  'gawky'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Gangly tall figure with awkward bent elbows/knees tripping over oversized feet
    const wob = Math.sin(p2 * Math.PI * 3) * 0.18;
    ctx.save(); ctx.translate(cx - 14, cy + 4); ctx.rotate(wob);
    ctx.strokeStyle = '#0F766E'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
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
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath(); ctx.ellipse(16, 44, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-14, 44, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Tilted tray & flying teacup slipping off the right hand
    const cupX = lerp(cx + 42, cx + 104, p2), cupY = lerp(cy - 12, cy + 28, p2) - Math.sin(p2 * Math.PI) * 32;
    ctx.save(); ctx.translate(cupX, cupY); ctx.rotate(p2 * 2.2);
    rrect(ctx, -10, -8, 20, 16, 3, '#FFFFFF', '#0284C7', 1.8);
    ctx.restore();
    drawTag(ctx, cx - 104, cy - 60, '手脚不协调', '#CCFBF1', '#115E59', 11);
    drawTag(ctx, cx + 102, cy - 60, '踉跄打翻', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 32, '举止笨拙', '#D97706', p3, 0.07);
    ctx.restore();
  }
});

// --- Bespoke Scenes 401-450 ---
Object.assign(SCENES, {
  'vitiate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Pristine golden contract parchment
    rrect(ctx, cx - 58, cy - 58, 116, 112, 8, '#FFFBEB', '#D97706', 2);
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 40, cy - 36 + i * 16); ctx.lineTo(cx + 38, cy - 36 + i * 16); ctx.stroke();
    }
    // Integrity bar on right dropping as taint spreads
    rrect(ctx, cx + 82, cy - 52, 16, 98, 6, '#F1F5F9', '#CBD5E1', 1.5);
    const barH = lerp(90, 22, p2);
    rrect(ctx, cx + 85, cy + 43 - barH, 10, barH, 4, p2 < 0.5 ? '#10B981' : '#9333EA', null, 0);
    // Tilting dark vial on top-left dripping "vice"
    ctx.save(); ctx.translate(cx - 102, cy - 48); ctx.rotate(lerp(-0.2, 0.75, p1));
    rrect(ctx, -12, -20, 24, 34, 6, '#581C87', '#3B0764', 1.6);
    rrect(ctx, -6, -28, 12, 10, 2, '#7E22CE', '#3B0764', 1.4);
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
    drawTag(ctx, cx + 106, cy - 68, '效力大损', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 12, '侵蚀削弱堕落', '#6B21A8', p3, -0.07);
    ctx.restore();
  },

  'collapse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Ground line
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 52); ctx.lineTo(cx + 150, cy + 52); ctx.stroke();
    // Left-center classical temple/building collapsing inward as pillars slip out
    const slip = 28 * p2, roofY = lerp(cy - 54, cy + 12, p2);
    for (const dir of [-1, 1]) {
      ctx.save(); ctx.translate(cx - 32 + dir * (46 + slip * 0.5), cy + 50); ctx.rotate(dir * p2 * 0.85);
      rrect(ctx, -7, -86 * p1, 14, 86 * p1, 2, '#CBD5E1', '#475569', 1.6);
      ctx.restore();
    }
    // Buckling roof beams splitting at center
    for (const dir of [-1, 1]) {
      ctx.save(); ctx.translate(cx - 32 + dir * 32, roofY); ctx.rotate(-dir * p2 * 0.45);
      rrect(ctx, -34, -8, 68, 14, 3, '#64748B', '#334155', 1.6);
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
    drawPerson(ctx, cx + 102, cy + 18 + p2 * 18, 0.85 * p1, '#DC2626', {});
    rrect(ctx, cx + 82, cy - 58, 42, 16, 4, '#F8FAFC', '#64748B', 1.5);
    const stW = lerp(36, 4, p2);
    rrect(ctx, cx + 85, cy - 55, stW, 10, 2, p2 < 0.5 ? '#22C55E' : '#EF4444', null, 0);
    drawTag(ctx, cx - 108, cy - 72, '承重滑脱', '#E2E8F0', '#334155', 11);
    drawTag(ctx, cx + 104, cy - 72, '体力耗尽', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx - 10, cy - 16, '骤然坍塌虚脱', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'unassailable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Towering fortress wall on right-center with battlements
    const wallX = cx + 18;
    rrect(ctx, wallX, cy - 64 * p1, 78, 118 * p1, 4, '#E2E8F0', '#334155', 2.2);
    for (let i = 0; i < 3; i++) rrect(ctx, wallX + 6 + i * 26, cy - 78 * p1, 16, 16 * p1, 2, '#CBD5E1', '#334155', 1.6);
    // Glowing blue energy shield curve in front of wall
    ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(wallX + 18, cy - 4, 68 * p1, Math.PI * 0.68, Math.PI * 1.32); ctx.stroke();
    // Volley of 3 red arrows flying in and deflecting harmlessly
    const rows = [-38, -4, 30];
    rows.forEach((dy, idx) => {
      const hitT = clamp01((p2 - idx * 0.1) * 1.6);
      if (hitT < 0.55) {
        const ax = lerp(cx - 150, wallX - 54, hitT / 0.55);
        drawArrow(ctx, ax - 24, cy + dy, ax, cy + dy, '#DC2626', 2.4, 7);
      } else {
        const bounce = (hitT - 0.55) / 0.45;
        const bx = lerp(wallX - 54, cx - 118, bounce), by = cy + dy + bounce * 28;
        ctx.save(); ctx.translate(bx, by); ctx.rotate(bounce * 1.9);
        ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(10, 0); ctx.stroke();
        ctx.restore();
        if (bounce < 0.4) drawSparkle(ctx, wallX - 48, cy + dy, 9 * (1 - bounce * 2), '#38BDF8', bounce * 2);
      }
    });
    drawTag(ctx, cx - 102, cy - 72, '猛烈抨击', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 76, cy - 78, '坚城无损', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 4, '无可争辩攻不破', '#0369A1', p3, -0.05);
    ctx.restore();
  },

  'assent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two council delegates leaning/nodding gently inward
    const nod = Math.sin(p2 * Math.PI * 2) * 4;
    drawPerson(ctx, cx - 108, cy + 16 + nod * 0.4, 0.95 * p1, '#0F766E', {});
    drawPerson(ctx, cx + 108, cy + 16 + nod * 0.4, 0.95 * p1, '#0284C7', {});
    // Two thought/opinion arrows converging to central consensus seal
    drawArrow(ctx, cx - 80, cy - 18, lerp(cx - 58, cx - 34, p2), cy - 18, '#0D9488', 2.4, 7);
    drawArrow(ctx, cx + 80, cy - 18, lerp(cx + 58, cx + 34, p2), cy - 18, '#0284C7', 2.4, 7);
    // Central glowing emerald agreement badge with checkmark
    const r = 30 * (0.4 + 0.6 * p2);
    ctx.fillStyle = '#ECFDF5'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(cx, cy - 18, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (p2 > 0.2) {
      const cp = clamp01((p2 - 0.2) / 0.6);
      ctx.strokeStyle = '#059669'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 12, cy - 18); ctx.lineTo(cx - 3, cy - 9);
      ctx.lineTo(cx - 3 + 18 * cp, cy - 9 - 20 * cp); ctx.stroke();
    }
    drawTag(ctx, cx - 108, cy - 64, 'as- 朝向', '#CCFBF1', '#0F766E', 11);
    drawTag(ctx, cx + 108, cy - 64, 'sent 想法', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '一致点头同意', '#059669', p3, -0.05);
    ctx.restore();
  },

  'nip'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Pocket pewter flask tilting from upper-left
    ctx.save(); ctx.translate(cx - 56, cy - 30); ctx.rotate(lerp(-0.15, 0.95, p1 * 0.5 + p2 * 0.5));
    rrect(ctx, -28, -22, 56, 44, 10, '#CBD5E1', '#475569', 2);
    rrect(ctx, 26, -7, 12, 14, 2, '#94A3B8', '#475569', 1.6);
    ctx.restore();
    // Single tiny amber drop falling into miniature thimble glass
    const dropY = lerp(cy - 6, cy + 28, clamp01(p2 * 1.3));
    if (p2 > 0.05 && p2 < 0.8) {
      ctx.fillStyle = '#D97706';
      ctx.beginPath(); ctx.moveTo(cx + 4, dropY - 8);
      ctx.quadraticCurveTo(cx + 10, dropY + 2, cx + 4, dropY + 6);
      ctx.quadraticCurveTo(cx - 2, dropY + 2, cx + 4, dropY - 8); ctx.fill();
    }
    // Tiny shot/thimble glass on table
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 2; ctx.fillStyle = 'rgba(254,243,199,0.55)';
    ctx.beginPath(); ctx.moveTo(cx - 12, cy + 16); ctx.lineTo(cx + 20, cy + 16);
    ctx.lineTo(cx + 15, cy + 48); ctx.lineTo(cx - 7, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Tiny liquid sliver at bottom
    const liqH = lerp(2, 10, p2);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(cx - 6, cy + 47 - liqH, 20, liqH);
    // Warm cozy sparkles rising from tiny sip
    if (p2 > 0.5) drawSparkle(ctx, cx + 38, cy + 4 - (p2 - 0.5) * 20, 8, '#F59E0B', t * 3);
    drawTag(ctx, cx - 102, cy + 36, '仅取一丁点', '#FEF3C7', '#B45309', 11);
    drawTag(ctx, cx + 96, cy - 42, '小口轻抿', '#FFF7ED', '#C2410C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 82, cy + 24, '少量小口抿', '#D97706', p3, -0.08);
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
    ctx.fillStyle = '#FDBA74'; ctx.strokeStyle = '#C2410C'; ctx.lineWidth = 1.8;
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
      ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 1.6;
      for (const s of [-1, 1]) {
        ctx.beginPath(); ctx.arc(fx + 22, fy - 18, 22, s < 0 ? 2.5 : -0.5, s < 0 ? 3.5 : 0.5); ctx.stroke();
      }
    }
    drawTag(ctx, cx + 96, cy - 68, '风吹草动', '#DCFCE7', '#15803D', 11);
    drawTag(ctx, cx - 96, cy - 62, '瑟瑟发抖', '#FFEDD5', '#C2410C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 38, cy + 16, '胆小畏缩不安', '#EA580C', p3, -0.07);
    ctx.restore();
  },

  'supplement'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Graduated beaker centered slightly right
    const bx = cx + 20, bw = 84, bh = 112, by = cy - 56;
    rrect(ctx, bx - bw / 2, by, bw, bh, 8, '#F8FAFC', '#334155', 2.2);
    // Dashed deficiency zone at top half
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
    ctx.strokeRect(bx - bw / 2 + 5, by + 6, bw - 10, 48); ctx.setLineDash([]);
    // Rising liquid filling from 50% to 96%
    const fillH = lerp(52, 102, p2);
    rrect(ctx, bx - bw / 2 + 4, by + bh - 4 - fillH, bw - 8, fillH, 5, '#0EA5E9', null, 0);
    // Side pipe feeding from below ("sup- 从下往上")
    ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 122, cy + 44); ctx.lineTo(bx - bw / 2 - 12, cy + 44);
    ctx.lineTo(bx - bw / 2 - 12, cy + 28); ctx.lineTo(bx - bw / 2 + 2, cy + 28); ctx.stroke();
    drawArrow(ctx, cx - 126, cy + 20, cx - 64, cy + 20, '#0284C7', 2.2, 7);
    // Rising bubbles inside beaker
    if (p2 > 0.05) {
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      for (let i = 0; i < 4; i++) {
        const yy = by + bh - 14 - ((p2 * 90 + i * 24) % Math.max(20, fillH - 10));
        ctx.beginPath(); ctx.arc(bx - 16 + i * 11, yy, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx - 102, cy - 46, 'sup- 底部补入', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 112, cy - 46, '填满缺口', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy - 8, '增补充实缺口', '#0284C7', p3, -0.06);
    ctx.restore();
  },

  'wrangle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two figures arguing fiercely from opposite sides
    const tug = Math.sin(t * 24) * 5 * p2;
    drawPerson(ctx, cx - 118 + tug, cy + 14, 0.9 * p1, '#DC2626', {});
    drawPerson(ctx, cx + 118 + tug, cy + 14, 0.9 * p1, '#2563EB', {});
    // Two braided/twisted speech ropes wringing together in the middle
    for (let k = 0; k < 2; k++) {
      ctx.strokeStyle = k === 0 ? '#EF4444' : '#3B82F6'; ctx.lineWidth = 3.2;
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
      drawSparkle(ctx, cx + tug, cy - 36, 9 * p2, '#F59E0B', t * 5);
      drawSparkle(ctx, cx - 18 + tug, cy + 18, 7 * p2, '#EF4444', -t * 4);
    }
    drawTag(ctx, cx - 108, cy - 66, '各执一词', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 108, cy - 66, '言语拧扯', '#DBEAFE', '#1D4ED8', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '缠斗争吵纷争', '#DC2626', p3, -0.05);
    ctx.restore();
  },

  'bustle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Striped market awnings across top
    for (let i = 0; i < 6; i++) {
      rrect(ctx, cx - 144 + i * 48, cy - 76, 46, 20 * p1, 4, i % 2 === 0 ? '#F97316' : '#FEF3C7', '#EA580C', 1.2);
    }
    // Ground walkway
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 154, cy + 52); ctx.lineTo(cx + 154, cy + 52); ctx.stroke();
    // 4 bustling pedestrians zipping left and right with speed lines
    const walkers = [
      { x0: -130, x1: 120, y: 18, c: '#0284C7', d: 1 },
      { x0: 130, x1: -110, y: 24, c: '#EA580C', d: -1 },
      { x0: -60, x1: 140, y: 10, c: '#059669', d: 1 },
      { x0: 65, x1: -135, y: 20, c: '#7C3AED', d: -1 }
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
    drawTag(ctx, cx - 104, cy - 42, '步履生风', '#FFEDD5', '#C2410C', 11);
    drawTag(ctx, cx + 104, cy - 42, '人声鼎沸', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 10, '熙攘喧嚣奔忙', '#EA580C', p3, -0.05);
    ctx.restore();
  },

  'enunciate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Speaker behind podium on left
    drawPerson(ctx, cx - 116, cy - 4, 0.9 * p1, '#1D4ED8', {});
    rrect(ctx, cx - 138, cy + 12, 44, 42, 4, '#475569', '#1E293B', 1.6);
    // Microphone stem
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 102, cy + 12); ctx.lineTo(cx - 94, cy - 12); ctx.stroke();
    // Crisp separated syllable pills projecting clearly rightward
    const syls = ['E', 'NUN', 'CI', 'ATE'];
    syls.forEach((s, i) => {
      const sp = easeOut(clamp01((p2 - i * 0.14) * 2.2));
      if (sp > 0.02) {
        const sx = lerp(cx - 86, cx - 42 + i * 50, sp);
        const sy = cy - 22 + Math.sin(i * 1.1) * 8;
        rrect(ctx, sx - 20, sy - 14, 40, 28, 14, '#EFF6FF', '#2563EB', 1.8);
        ctx.fillStyle = '#1E40AF'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(s, sx, sy);
      }
    });
    // Concentric clear sound arcs
    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = `rgba(37,99,235,${0.45 * p2})`; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx - 88, cy - 16, 20 + i * 24 * p2, -0.55, 0.55); ctx.stroke();
    }
    drawTag(ctx, cx - 106, cy - 66, '字字清晰', '#DBEAFE', '#1D4ED8', 11);
    drawTag(ctx, cx + 102, cy - 66, '公开宣示', '#E0E7FF', '#4338CA', 11);
    if (p3 > 0) drawStamp(ctx, cx + 38, cy + 32, '清晰吐字宣称', '#1D4ED8', p3, -0.05);
    ctx.restore();
  },

  'chorale'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Gothic cathedral pointed arch backdrop
    ctx.fillStyle = 'rgba(237,233,254,0.55)'; ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 90, cy + 48); ctx.lineTo(cx - 90, cy - 12);
    ctx.quadraticCurveTo(cx - 90, cy - 72, cx, cy - 86 * p1);
    ctx.quadraticCurveTo(cx + 90, cy - 72, cx + 90, cy - 12);
    ctx.lineTo(cx + 90, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 4 robed choir singers standing in arc
    const xs = [-60, -20, 20, 60];
    xs.forEach((dx, i) => {
      const sy = cy + 20 + Math.abs(dx) * 0.08;
      drawPerson(ctx, cx + dx, sy, 0.78 * p1, i % 2 === 0 ? '#6D28D9' : '#4F46E5', {});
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
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.ellipse(nx, ny, 5.5, 4, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(nx + 4, ny); ctx.lineTo(nx + 4, ny - 16); ctx.lineTo(nx + 12, ny - 13); ctx.stroke();
    }
    drawTag(ctx, cx - 116, cy - 64, '教堂圣咏', '#EDE9FE', '#5B21B6', 11);
    drawTag(ctx, cx + 116, cy - 64, '四部和声', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 6, '赞美诗合唱团', '#6D28D9', p3, -0.05);
    ctx.restore();
  },

  'implode'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Vacuum glass hull shrinking violently inward under pressure
    const r = lerp(56 * p1, 16, p2);
    ctx.fillStyle = 'rgba(14,165,233,0.16)'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy - 6, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 6 external high-pressure arrows driving inward
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const r1 = lerp(108, 66, p2), r2 = lerp(68, 24, p2);
      drawArrow(ctx, cx + Math.cos(a) * r1, cy - 6 + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy - 6 + Math.sin(a) * r2, '#DC2626', 2.4, 7);
    }
    // Inward-collapsing glass shards & dark dense singularity core
    if (p2 > 0.25) {
      const sp = (p2 - 0.25) / 0.75;
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(cx, cy - 6, 12 * sp, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 8; i++) {
        const a = i * 0.785 + 0.2, dist = lerp(52, 12, sp);
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * dist, cy - 6 + Math.sin(a) * dist, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx - 112, cy - 68, 'im- 向内', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 112, cy - 68, '≠ explode', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '向内剧烈坍塌', '#DC2626', p3, -0.05);
    ctx.restore();
  },

  'sprawl'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central neat city core
    rrect(ctx, cx - 22, cy - 24, 44, 40, 6, '#334155', '#0F172A', 1.8);
    // Chaotic irregular roads & creeping vine/suburban sprawl radiating outward
    const branches = [
      [0, -1, -78, -58], [1, -0.6, 122, -52], [1, 0.3, 134, 34],
      [-1, 0.4, -132, 42], [-0.4, 1, -54, 56], [0.5, 1, 74, 54]
    ];
    branches.forEach(([dx, dy, tx, ty], i) => {
      const bp = clamp01((p2 - i * 0.06) * 1.5);
      const ex = cx + tx * bp, ey = cy + ty * bp;
      ctx.strokeStyle = i % 2 === 0 ? '#64748B' : '#16A34A'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, cy - 4);
      ctx.quadraticCurveTo(cx + tx * 0.4 + dy * 18, cy - 4 + ty * 0.4 - dx * 16, ex, ey); ctx.stroke();
      if (bp > 0.25) {
        rrect(ctx, ex - 10, ey - 8, 20, 16, 2, i % 2 === 0 ? '#FDBA74' : '#86EFAC', '#475569', 1.2);
      }
      if (bp > 0.55) {
        rrect(ctx, lerp(cx, ex, 0.62) - 7, lerp(cy - 4, ey, 0.62) - 6, 14, 12, 2, '#CBD5E1', '#64748B', 1);
      }
    });
    drawTag(ctx, cx - 110, cy - 72, '失控藤蔓', '#DCFCE7', '#15803D', 11);
    drawTag(ctx, cx + 110, cy - 72, '无序扩张', '#FFEDD5', '#C2410C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 4, '杂乱蔓延发展', '#15803D', p3, -0.06);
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
      ctx.fillStyle = '#92400E'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(dir * 26, 0); ctx.lineTo(dir * 22, -92 * p1);
      ctx.lineTo(0, -92 * p1); ctx.lineTo(dir * 4, -62 * p1); ctx.lineTo(-dir * 3, -32 * p1);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Foliage canopy half
      ctx.fillStyle = '#15803D';
      ctx.beginPath(); ctx.arc(dir * 20, -96 * p1, 24 * p1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // Electric lightning bolt tearing straight down the center rift
    if (p2 > 0.04) {
      ctx.strokeStyle = '#FACC15'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx + 8, cy - 88); ctx.lineTo(cx - 10, cy - 44);
      ctx.lineTo(cx + 8, cy - 16); ctx.lineTo(cx - 6, cy + 28 * p2); ctx.stroke();
      drawSparkle(ctx, cx, cy - 10, 12 * (1 - p2 * 0.3), '#FEF08A', t * 6);
    }
    drawTag(ctx, cx - 108, cy - 64, 'rift 裂缝', '#FEF9C3', '#A16207', 11);
    drawTag(ctx, cx + 108, cy - 64, '雷劈撕开', '#FFEDD5', '#9A3412', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 16, '强力撕开劈裂', '#B45309', p3, -0.06);
    ctx.restore();
  },

  'disgruntle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Notice board on left announcing bonus cut
    rrect(ctx, cx - 142, cy - 56, 84, 72, 6, '#FEF2F2', '#DC2626', 1.8);
    ctx.fillStyle = '#991B1B'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('奖金取消', cx - 100, cy - 28);
    drawCross(ctx, cx - 100, cy - 4, 12 * p1, '#DC2626', 2.5);
    // Disgruntled employee walking away to the right, widening cold alienation gap
    const ex = lerp(cx - 12, cx + 96, p2);
    drawPerson(ctx, ex, cy + 12, 0.95 * p1, '#64748B', {});
    // Grumpy steam puffs ("哼!") near head
    if (p2 > 0.1) {
      ctx.fillStyle = '#EF4444'; ctx.font = 'bold 13px sans-serif';
      ctx.fillText('哼!', ex - 22, cy - 36 - p2 * 10);
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ex - 16, cy - 22, 7 + p2 * 6, 2.2, 4.1); ctx.stroke();
    }
    // Cold alienation dashed rift between board and employee
    if (p2 > 0.25) {
      drawArrow(ctx, cx - 44, cy + 28, ex - 26, cy + 28, '#94A3B8', 2, 7);
    }
    drawTag(ctx, cx - 100, cy + 36, '引发不满', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 96, cy - 66, '怨气疏远', '#F1F5F9', '#475569', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy - 16, '使不满发怒疏远', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'mutter'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Waiting queue line of 3 calm people on the right
    for (let i = 0; i < 3; i++) {
      drawPerson(ctx, cx + 24 + i * 44, cy + 16, 0.82 * p1, '#94A3B8', {});
    }
    // Impatient muttering person at tail of queue on left
    const mx = cx - 72;
    drawPerson(ctx, mx, cy + 16, 0.95 * p1, '#7C3AED', {});
    // Low compressed grumbling speech cloud right by mouth
    const wobble = Math.sin(t * 28) * 2 * p2;
    rrect(ctx, mx - 58, cy - 48 + wobble, 92, 30, 14, '#F5F3FF', '#7C3AED', 1.8);
    ctx.strokeStyle = '#6D28D9'; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= 64 * p2; x += 4) {
      const y = Math.sin(x * 0.45 + t * 18) * 4;
      if (x === 0) ctx.moveTo(mx - 44 + x, cy - 33 + wobble + y);
      else ctx.lineTo(mx - 44 + x, cy - 33 + wobble + y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 94, cy - 72, '压低嗓门', '#EDE9FE', '#5B21B6', 11);
    drawTag(ctx, cx + 92, cy - 66, '排队长龙', '#F1F5F9', '#475569', 11);
    if (p3 > 0) drawStamp(ctx, cx + 16, cy - 22, '含糊低声抱怨', '#6D28D9', p3, -0.06);
    ctx.restore();
  },

  'stricture'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Report document pinched tightly in the middle by a tightening rope ("strict" = draw tight)
    const pinch = 16 * p2;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 46, cy - 58); ctx.lineTo(cx + 46, cy - 58);
    ctx.quadraticCurveTo(cx + 46 - pinch, cy - 4, cx + 46, cy + 50);
    ctx.lineTo(cx - 46, cy + 50);
    ctx.quadraticCurveTo(cx - 46 + pinch, cy - 4, cx - 46, cy - 58);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Tightening crimson strap + inward arrows
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 48 + pinch, cy - 4); ctx.lineTo(cx + 48 - pinch, cy - 4); ctx.stroke();
    drawArrow(ctx, cx - 112, cy - 4, cx - 56 + pinch, cy - 4, '#DC2626', 2.4, 7);
    drawArrow(ctx, cx + 112, cy - 4, cx + 56 - pinch, cy - 4, '#DC2626', 2.4, 7);
    // Harsh red criticism marks on document
    if (p2 > 0.35) {
      drawCross(ctx, cx - 14, cy - 30, 8, '#DC2626', 2.2);
      ctx.fillStyle = '#DC2626'; ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('!', cx + 16, cy + 32);
    }
    drawTag(ctx, cx - 108, cy - 64, 'strict 勒紧', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 108, cy - 64, '严苛指责', '#FEF2F2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 24, '严厉责难批评', '#B91C1C', p3, -0.07);
    ctx.restore();
  },

  'fable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Open storybook at bottom
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2;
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
    ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(tx, ty, 13 * p2, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#86EFAC'; ctx.beginPath(); ctx.arc(tx + 15, ty - 2, 5 * p2, 0, Math.PI * 2); ctx.fill();
    // Crescent moon & stars (myth/legend) on right arc
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath(); ctx.arc(cx + 46, cy - 36, 13 * p2, 0.4, Math.PI * 1.8); ctx.fill();
    drawSparkle(ctx, cx + 10, cy - 62, 8 * p2, '#F59E0B', t * 3);
    drawTag(ctx, cx - 112, cy - 58, '寓言哲理', '#DCFCE7', '#15803D', 11);
    drawTag(ctx, cx + 112, cy - 58, '神话虚构', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 8, '寓言传说虚构', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'glower'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark brooding shadow panel framing the fierce eyes
    rrect(ctx, cx - 118, cy - 68, 236, 118, 16, '#1E293B', '#0F172A', 2);
    // Two glowing angry eyes + sharply lowering eyebrows ("glow + lower")
    for (const dir of [-1, 1]) {
      const ex = cx + dir * 44, ey = cy - 14;
      // Glowing fiery iris
      ctx.fillStyle = '#FEF2F2'; ctx.beginPath(); ctx.ellipse(ex, ey, 22 * p1, 11 * p1, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = p2 > 0.2 ? '#EF4444' : '#F97316';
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
    drawTag(ctx, cx - 108, cy - 78, 'lower 沉眉', '#334155', '#F8FAFC', 11);
    drawTag(ctx, cx + 108, cy - 78, 'glow 怒火', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '阴沉怒目而视', '#EF4444', p3, -0.05);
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
    rrect(ctx, cx - 96, cy + 12, 86, 36, 5, '#78350F', '#451A03', 2);
    rrect(ctx, cx - 90, cy + 18, 74, 24, 3, '#FEF3C7', '#D97706', 1.2);
    // Left hand pressing firmly onto law book
    const lhY = lerp(cy - 18, cy + 6, p1);
    rrect(ctx, cx - 72, lhY, 38, 16, 6, '#FDBA74', '#C2410C', 1.6);
    // Right hand raised solemnly upward
    const rhY = lerp(cy + 24, cy - 42, p2);
    rrect(ctx, cx + 28, rhY, 34, 38, 8, '#FDBA74', '#C2410C', 1.6);
    for (let i = 0; i < 4; i++) {
      rrect(ctx, cx + 29 + i * 8.5, rhY - 20, 7, 22, 3, '#FDBA74', '#C2410C', 1.4);
    }
    // Wax seal ribbon of solemn vow
    if (p2 > 0.4) {
      ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.arc(cx - 53, cy + 30, 8 * p2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 102, cy - 62, '手按法典', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 104, cy - 62, '举手宣誓', '#DBEAFE', '#1D4ED8', 11);
    if (p3 > 0) drawStamp(ctx, cx + 8, cy + 6, '庄严正式誓言', '#B45309', p3, -0.06);
    ctx.restore();
  },

  'heckle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Speaker at podium on left looking rattled
    const shake = p2 > 0.3 ? Math.sin(t * 45) * 3 : 0;
    drawPerson(ctx, cx - 106 + shake, cy - 2, 0.88 * p1, '#2563EB', {});
    rrect(ctx, cx - 126, cy + 16, 40, 36, 4, '#64748B', '#334155', 1.5);
    // Heckling crowd silhouettes on right
    for (let i = 0; i < 3; i++) {
      drawPerson(ctx, cx + 76 + i * 28, cy + 20, 0.72 * p1, '#DC2626', {});
    }
    // Sharp barbed speech-spikes ("BOO!", "嘘!") shooting across at speaker
    const barbs = [-42, -14, 14];
    barbs.forEach((dy, i) => {
      const bp = clamp01((p2 - i * 0.12) * 1.5);
      if (bp > 0.05) {
        const bx = lerp(cx + 62, cx - 54, bp);
        ctx.fillStyle = '#FEE2E2'; ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(bx - 16, cy + dy); ctx.lineTo(bx + 10, cy + dy - 10);
        ctx.lineTo(bx + 4, cy + dy); ctx.lineTo(bx + 10, cy + dy + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    });
    drawTag(ctx, cx - 106, cy - 68, '演讲受阻', '#DBEAFE', '#1D4ED8', 11);
    drawTag(ctx, cx + 104, cy - 68, '喝倒彩起哄', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '起哄插话使难堪', '#DC2626', p3, -0.05);
    ctx.restore();
  },

  'distill'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left boiling flask over blue flame
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 94, cy + 16, 26 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F97316';
    ctx.beginPath(); ctx.moveTo(cx - 102, cy + 54); ctx.quadraticCurveTo(cx - 94, cy + 36 - Math.sin(t * 20) * 3, cx - 86, cy + 54); ctx.fill();
    // Angled glass condenser tube from left flask to right beaker
    ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 94, cy - 10); ctx.lineTo(cx - 94, cy - 48);
    ctx.lineTo(cx + 88, cy - 16); ctx.stroke();
    // Moving vapor beads along condenser
    for (let i = 0; i < 3; i++) {
      const vp = (p2 * 1.4 + i * 0.33) % 1;
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath(); ctx.arc(lerp(cx - 88, cx + 82, vp), lerp(cy - 46, cy - 17, vp), 3.5, 0, Math.PI * 2); ctx.fill();
    }
    // Pure crystal droplet falling into collection flask on right
    const dy = lerp(cy - 12, cy + 34, (p2 * 2) % 1);
    ctx.fillStyle = '#06B6D4'; ctx.beginPath(); ctx.arc(cx + 90, dy, 4.5, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx + 66, cy + 6, 48, 44, 8, '#ECFEFF', '#0891B2', 2);
    const pureH = lerp(6, 30, p2);
    rrect(ctx, cx + 70, cy + 46 - pureH, 40, pureH, 4, '#22D3EE', null, 0);
    drawTag(ctx, cx - 96, cy - 72, '加热汽化', '#FFEDD5', '#C2410C', 11);
    drawTag(ctx, cx + 92, cy - 64, '滴滤提纯', '#CFFAFE', '#0E7490', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 20, '蒸馏滴下提纯', '#0891B2', p3, -0.05);
    ctx.restore();
  },

  'viable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rich soil cross-section at bottom
    rrect(ctx, cx - 134, cy + 16, 268, 40, 8, '#78350F', '#451A03', 1.8);
    // Seed buried in soil sprouting roots & sturdy green stem
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.ellipse(cx, cy + 28, 12 * p1, 8 * p1, 0, 0, Math.PI * 2); ctx.fill();
    // Roots growing down
    ctx.strokeStyle = '#FDE68A'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy + 34); ctx.lineTo(cx - 14 * p2, cy + 50);
    ctx.moveTo(cx, cy + 34); ctx.lineTo(cx + 16 * p2, cy + 50); ctx.stroke();
    // Stem rising upward into thriving leaves + turning mini gear blossom
    const stemTop = lerp(cy + 16, cy - 48, p2);
    ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 22); ctx.quadraticCurveTo(cx - 6, (cy + 22 + stemTop) * 0.5, cx, stemTop); ctx.stroke();
    if (p2 > 0.25) {
      const lp = (p2 - 0.25) / 0.75;
      ctx.fillStyle = '#22C55E';
      ctx.beginPath(); ctx.ellipse(cx - 18 * lp, stemTop + 20, 16 * lp, 7 * lp, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 18 * lp, stemTop + 14, 16 * lp, 7 * lp, 0.5, 0, Math.PI * 2); ctx.fill();
      drawGear(ctx, cx, stemTop - 10, 14 * lp, 8, t * 3, '#FEF08A', '#15803D');
    }
    drawTag(ctx, cx - 108, cy - 62, 'vi 生命力', '#DCFCE7', '#15803D', 11);
    drawTag(ctx, cx + 108, cy - 62, '落地运转', '#FEF9C3', '#A16207', 11);
    if (p3 > 0) drawStamp(ctx, cx + 76, cy - 8, '能成活可行', '#15803D', p3, -0.06);
    ctx.restore();
  },

  'contiguous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two map territories sliding together to lock flush along shared border
    const gap = lerp(38, 0, p2);
    // Left territory (amber)
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.2;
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
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 4 * gp;
      ctx.beginPath(); ctx.moveTo(cx, cy - 48); ctx.lineTo(cx + 12, cy - 16);
      ctx.lineTo(cx - 10, cy + 16); ctx.lineTo(cx, cy + 46); ctx.stroke();
      drawSparkle(ctx, cx + 6, cy - 16, 9 * gp, '#F59E0B', t * 4);
    }
    drawTag(ctx, cx - 96, cy - 68, '区域 A', '#FEF3C7', '#B45309', 11);
    drawTag(ctx, cx + 96, cy - 68, '区域 B', '#CCFBF1', '#0F766E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 2, '共边接壤相邻', '#0F766E', p3, -0.05);
    ctx.restore();
  },

  'metaphysical'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Lower physical realm (solid tabletop & cube)
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 144, cy + 44); ctx.lineTo(cx + 144, cy + 44); ctx.stroke();
    rrect(ctx, cx - 22, cy + 12, 44, 32, 4, '#CBD5E1', '#475569', 1.8);
    // Upper cosmic/metaphysical dome beyond physical horizon
    const domeR = 76 * p1;
    const g = ctx.createRadialGradient(cx, cy - 36, 8, cx, cy - 36, domeR);
    g.addColorStop(0, 'rgba(99,102,241,0.35)'); g.addColorStop(1, 'rgba(30,27,75,0.05)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 28, domeR, Math.PI, 0); ctx.fill();
    // Ascending wireframe geometric mind-orb rising above the physical cube
    const oy = lerp(cy + 14, cy - 42, p2);
    ctx.save(); ctx.translate(cx, oy); ctx.rotate(p2 * 1.6);
    ctx.strokeStyle = '#6366F1'; ctx.lineWidth = 2;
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
    drawTag(ctx, cx - 108, cy + 28, 'physical 物质', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 108, cy - 64, 'meta- 超越', '#E0E7FF', '#4338CA', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 4, '形而上哲思', '#4F46E5', p3, -0.05);
    ctx.restore();
  },

  'protean'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Morphing central emblem smoothly transforming between wave -> flame -> star
    const pts = 12;
    ctx.fillStyle = p2 < 0.35 ? '#0EA5E9' : p2 < 0.7 ? '#F97316' : '#8B5CF6';
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 2;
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
      { ang: 0, c: '#0284C7', lbl: '水' },
      { ang: 2.09, c: '#EA580C', lbl: '火' },
      { ang: 4.18, c: '#7C3AED', lbl: '剧' }
    ];
    icons.forEach((ic) => {
      const a = ic.ang + p2 * 2.4;
      const ix = cx + Math.cos(a) * 78, iy = cy - 6 + Math.sin(a) * 44;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = ic.c; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ix, iy, 15 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = ic.c; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ic.lbl, ix, iy);
    });
    drawTag(ctx, cx - 114, cy - 68, '海神幻化', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 114, cy - 68, '多才多艺', '#EDE9FE', '#5B21B6', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '善变多才多艺', '#7C3AED', p3, -0.05);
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
      ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(bx, cy + 52); ctx.quadraticCurveTo(bx + sway, cy - 10, bx + sway * 1.5, cy - 72 * p1); ctx.stroke();
    }
    // White-bearded sage figure seated serenely center-left
    drawPerson(ctx, cx - 22, cy + 12, 0.95 * p1, '#0F766E', {});
    // Long white beard triangle
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx - 29, cy - 6); ctx.lineTo(cx - 15, cy - 6); ctx.lineTo(cx - 22, cy + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Radiant golden lightbulb/insight illuminating tangled '?' cloud on right
    drawLightbulb(ctx, cx + 56, cy - 28, 0.95 * p1, p2);
    if (p2 < 0.75) {
      ctx.fillStyle = `rgba(100,116,139,${1 - p2 * 1.2})`; ctx.font = 'bold 24px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('?', cx + 114, cy + 6);
    } else {
      drawSparkle(ctx, cx + 114, cy + 2, 12, '#F59E0B', t * 4);
    }
    drawTag(ctx, cx - 106, cy - 72, '深山长者', '#DCFCE7', '#15803D', 11);
    drawTag(ctx, cx + 106, cy - 66, '一言点津', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx + 38, cy + 36, '明智通达智者', '#0F766E', p3, -0.05);
    ctx.restore();
  },

  'salutary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Refreshing blue raincloud above
    ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 22, cy - 58, 18 * p1, 0, Math.PI * 2);
    ctx.arc(cx + 4, cy - 64, 22 * p1, 0, Math.PI * 2);
    ctx.arc(cx + 30, cy - 56, 16 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crisp raindrops falling onto reviving sprout & strong heartbeat line
    for (let i = 0; i < 5; i++) {
      const rx = cx - 34 + i * 18, ry = lerp(cy - 36, cy + 20, (p2 * 1.6 + i * 0.2) % 1);
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 3, ry + 10); ctx.stroke();
    }
    // Left sprout lifting from drooping to upright vibrant green
    const lift = lerp(0.55, 0, p2);
    ctx.save(); ctx.translate(cx - 46, cy + 48); ctx.rotate(lift);
    ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -42 * p1); ctx.stroke();
    ctx.fillStyle = '#22C55E';
    ctx.beginPath(); ctx.ellipse(-10, -34, 10, 5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10, -34, 10, 5, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Right healthy green heart/ECG pulse
    rrect(ctx, cx + 18, cy - 4, 96, 52, 8, '#ECFDF5', '#059669', 1.8);
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx + 26, cy + 22); ctx.lineTo(cx + 46, cy + 22);
    ctx.lineTo(cx + 56, cy + 22 - 18 * p2); ctx.lineTo(cx + 66, cy + 22 + 14 * p2);
    ctx.lineTo(cx + 76, cy + 22); ctx.lineTo(cx + 106, cy + 22); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 62, '及时甘霖', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 106, cy - 62, '有益身心', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 12, '有益健康利好', '#059669', p3, -0.05);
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
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx - 116, cy - 6, 22 * p1, 13 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#B45309'; ctx.beginPath(); ctx.arc(cx - 116, cy - 6, 6 * p1, 0, Math.PI * 2); ctx.fill();
    // Laser beam piercing straight through fog to exact diamond core on right
    const beamX = lerp(cx - 94, cx + 92, p2);
    ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 94, cy - 6); ctx.lineTo(beamX, cy - 6); ctx.stroke();
    // Glowing diamond core + precision crosshair on right
    const dx = cx + 102, dy = cy - 6;
    ctx.fillStyle = p2 > 0.7 ? '#38BDF8' : '#CBD5E1'; ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(dx, dy - 16); ctx.lineTo(dx + 14, dy); ctx.lineTo(dx, dy + 16); ctx.lineTo(dx - 14, dy); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (p2 > 0.7) {
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(dx, dy, 22, 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, dx, dy - 22, 9, '#F59E0B', t * 4);
    }
    drawTag(ctx, cx - 106, cy - 64, 'acu- 尖锐', '#FEF3C7', '#B45309', 11);
    drawTag(ctx, cx + 104, cy - 64, '直击症结', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '敏锐洞察鉴别', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'creek'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Green meadow banks
    rrect(ctx, cx - 148, cy - 62, 296, 114, 14, '#ECFDF5', '#86EFAC', 1.6);
    // Narrow winding S-curved creek flowing gently across
    ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 22 * p1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 134, cy - 42);
    ctx.bezierCurveTo(cx - 40, cy - 42, cx - 50, cy + 32, cx + 22, cy + 22);
    ctx.bezierCurveTo(cx + 82, cy + 14, cx + 88, cy - 26, cx + 136, cy - 18); ctx.stroke();
    // Animated white water ripples gliding downstream
    ctx.strokeStyle = '#E0F2FE'; ctx.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) {
      const f = (p2 * 0.8 + i * 0.25) % 1;
      const rx = lerp(cx - 110, cx + 115, f);
      const ry = cy - 10 + Math.sin(f * Math.PI * 2.2) * 24;
      ctx.beginPath(); ctx.moveTo(rx - 8, ry); ctx.lineTo(rx + 8, ry); ctx.stroke();
    }
    // Smooth gray pebbles & grass tufts along edges
    const pebbles = [[-82, 26], [-28, -32], [58, 36], [98, -38]];
    pebbles.forEach(([px, py]) => {
      ctx.fillStyle = '#94A3B8'; ctx.beginPath(); ctx.ellipse(cx + px, cy + py, 9 * p1, 6 * p1, 0.2, 0, Math.PI * 2); ctx.fill();
    });
    drawTag(ctx, cx - 106, cy - 72, '清浅细流', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 106, cy - 72, '窄于大河', '#DCFCE7', '#15803D', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '潺潺小溪小河', '#0284C7', p3, -0.05);
    ctx.restore();
  },

  'vaporize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Red-hot glowing iron plate at bottom
    const plateG = ctx.createLinearGradient(cx - 110, cy + 36, cx + 110, cy + 36);
    plateG.addColorStop(0, '#991B1B'); plateG.addColorStop(0.5, '#EF4444'); plateG.addColorStop(1, '#991B1B');
    rrect(ctx, cx - 112, cy + 32, 224, 16, 6, plateG, '#7F1D1D', 1.8);
    // 3 water droplets falling and instantly bursting into rising vapor wisps
    const xs = [-54, 0, 54];
    xs.forEach((dx, i) => {
      const dp = clamp01((p2 - i * 0.1) * 1.6);
      if (dp < 0.42) {
        const dy = lerp(cy - 64, cy + 28, dp / 0.42);
        ctx.fillStyle = '#0EA5E9'; ctx.beginPath(); ctx.arc(cx + dx, dy, 8 * p1, 0, Math.PI * 2); ctx.fill();
      } else {
        const vp = (dp - 0.42) / 0.58;
        ctx.strokeStyle = `rgba(148,163,184,${0.85 * (1 - vp * 0.75)})`; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let y = 0; y < 56 * vp; y += 6) {
          const sx = cx + dx + Math.sin(y * 0.18 + i + t * 12) * 8;
          if (y === 0) ctx.moveTo(sx, cy + 28 - y); else ctx.lineTo(sx, cy + 28 - y);
        }
        ctx.stroke();
        if (vp < 0.4) drawSparkle(ctx, cx + dx, cy + 26, 9 * (1 - vp * 2), '#FACC15', t * 5);
      }
    });
    drawTag(ctx, cx - 108, cy - 68, '炽热铁板', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 108, cy - 68, '瞬间化烟', '#F1F5F9', '#475569', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 16, '蒸发彻底消灭', '#DC2626', p3, -0.05);
    ctx.restore();
  },

  'unctuous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Overly slick bowing salesperson on left
    ctx.save(); ctx.translate(cx - 72, cy + 26); ctx.rotate(0.28 * p2);
    drawPerson(ctx, 0, -14, 0.92 * p1, '#D97706', {});
    ctx.restore();
    // Dripping glossy oil drops & syrupy flattery bubbles floating right
    for (let i = 0; i < 4; i++) {
      const bp = clamp01((p2 - i * 0.12) * 1.7);
      if (bp > 0.05) {
        const bx = lerp(cx - 42, cx + 22 + i * 24, bp);
        const by = cy - 26 + Math.sin(i * 1.5 + t * 6) * 14;
        ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 13 * bp, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        // Oily drip hanging beneath bubble
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.ellipse(bx, by + 16 * bp, 3, 6 * bp, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Uncomfortable listener stepping back on right
    drawPerson(ctx, cx + 112 + p2 * 12, cy + 16, 0.85 * p1, '#64748B', {});
    drawTag(ctx, cx - 102, cy - 68, '满嘴抹油', '#FEF3C7', '#B45309', 11);
    drawTag(ctx, cx + 104, cy - 68, '谄媚做作', '#FCE7F3', '#BE185D', 11);
    if (p3 > 0) drawStamp(ctx, cx + 10, cy + 36, '油嘴滑舌谄媚', '#D97706', p3, -0.05);
    ctx.restore();
  },

  'raffish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dim neon tavern backdrop
    rrect(ctx, cx - 134, cy - 66, 268, 118, 12, '#1E1B4B', '#4338CA', 1.8);
    // Flickering pink neon BAR sign
    const flick = Math.sin(t * 32) > -0.6 ? 1 : 0.35;
    ctx.globalAlpha = flick;
    rrect(ctx, cx - 118, cy - 52, 54, 24, 5, 'transparent', '#EC4899', 2);
    ctx.fillStyle = '#F472B6'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('BAR', cx - 91, cy - 40);
    ctx.globalAlpha = 1;
    // Jauntily tilted raffish fedora hat in center
    ctx.save(); ctx.translate(cx - 4, cy - 8); ctx.rotate(lerp(0, -0.34, p2));
    ctx.fillStyle = '#475569'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 12, 46 * p1, 10 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rrect(ctx, -26, -22, 52, 34, 8, '#334155', '#94A3B8', 1.6);
    ctx.fillStyle = '#EC4899'; ctx.fillRect(-26, 2, 52, 6);
    ctx.restore();
    // Scattered playing cards & tumbling die on right
    const rx = cx + 76, ry = cy + 16;
    ctx.save(); ctx.translate(rx, ry); ctx.rotate(0.4 * p2);
    rrect(ctx, -12, -16, 24, 32, 3, '#FFFFFF', '#DC2626', 1.5);
    ctx.fillStyle = '#DC2626'; ctx.font = 'bold 13px sans-serif'; ctx.fillText('♥', 0, 2);
    ctx.restore();
    rrect(ctx, rx + 18, ry + 2, 18, 18, 3, '#FEF3C7', '#D97706', 1.4);
    drawTag(ctx, cx - 102, cy + 36, '斜帽轻佻', '#FCE7F3', '#BE185D', 11);
    drawTag(ctx, cx + 102, cy - 56, '粗俗不羁', '#EDE9FE', '#6D28D9', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '低俗粗俗放荡', '#EC4899', p3, -0.06);
    ctx.restore();
  },

  'anemic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: pale washed-out red blood cell losing its crimson color
    ctx.fillStyle = p2 < 0.5 ? '#FCA5A5' : '#FEE2E2'; ctx.strokeStyle = '#F87171'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 88, cy - 8, 34 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx - 88, cy - 8, 12 * p1, 0, Math.PI * 2); ctx.fill();
    // Right: lifeless flatlining growth/pulse chart
    rrect(ctx, cx - 22, cy - 50, 152, 92, 8, '#F8FAFC', '#CBD5E1', 1.8);
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx - 10, cy + 22);
    for (let x = 0; x <= 128 * p2; x += 8) {
      const amp = lerp(14, 1.5, x / 128);
      const y = cy + 20 - Math.sin(x * 0.16) * amp;
      ctx.lineTo(cx - 10 + x, y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 90, cy - 64, '苍白贫血', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 62, cy - 64, '毫无生气', '#F1F5F9', '#475569', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy - 6, '缺乏力量活力', '#64748B', p3, -0.05);
    ctx.restore();
  },

  'prolix'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rambling speaker on left
    drawPerson(ctx, cx - 122, cy + 12, 0.88 * p1, '#EA580C', {});
    // Endless unrolling accordion paper scroll flooding across the scene
    const scrollW = lerp(24, 168, p2);
    rrect(ctx, cx - 92, cy - 42, scrollW, 74, 4, '#FFFBEB', '#D97706', 1.8);
    ctx.strokeStyle = '#92400E'; ctx.lineWidth = 1.6;
    for (let row = 0; row < 6; row++) {
      const lw = Math.max(0, scrollW - 18);
      ctx.beginPath(); ctx.moveTo(cx - 84, cy - 30 + row * 10); ctx.lineTo(cx - 84 + lw, cy - 30 + row * 10); ctx.stroke();
    }
    // Sleepy listener on right nodding off with Zzz
    drawPerson(ctx, cx + 114, cy + 16, 0.86 * p1, '#64748B', {});
    if (p2 > 0.35) {
      ctx.fillStyle = '#6366F1'; ctx.font = 'bold 13px sans-serif';
      ctx.fillText('Zzz...', cx + 116, cy - 32 - (p2 - 0.35) * 18);
    }
    drawTag(ctx, cx - 102, cy - 68, '滔滔不绝', '#FFEDD5', '#C2410C', 11);
    drawTag(ctx, cx + 106, cy - 68, '听众困倦', '#E0E7FF', '#4338CA', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '啰嗦冗长繁琐', '#D97706', p3, -0.05);
    ctx.restore();
  },

  'nitpick'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Large neat report with big green checkmark on left-center
    rrect(ctx, cx - 104, cy - 58, 126, 108, 6, '#FFFFFF', '#94A3B8', 1.8);
    for (let i = 0; i < 4; i++) {
      ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 88, cy - 36 + i * 18); ctx.lineTo(cx - 10, cy - 36 + i * 18); ctx.stroke();
    }
    // Tiny stray speck/comma in bottom-right corner of document
    const sx = cx + 6, sy = cy + 28;
    ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.arc(sx, sy, 2.8, 0, Math.PI * 2); ctx.fill();
    // Oversized magnifying glass zooming aggressively onto that tiny speck
    const mx = lerp(cx + 84, sx + 12, p2), my = lerp(cy - 36, sy - 6, p2);
    ctx.fillStyle = 'rgba(254,226,226,0.55)'; ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(mx, my, 32 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#7F1D1D'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(mx + 22, my + 22); ctx.lineTo(mx + 46, my + 46); ctx.stroke();
    if (p2 > 0.6) {
      ctx.fillStyle = '#DC2626'; ctx.font = 'bold 20px serif'; ctx.textAlign = 'center';
      ctx.fillText(',', mx - 6, my + 4);
    }
    drawTag(ctx, cx - 96, cy - 72, '大局完好', '#DCFCE7', '#15803D', 11);
    drawTag(ctx, cx + 98, cy - 68, '专揪小逗号', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx - 26, cy - 8, '吹毛求疵挑刺', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'palatable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Steaming ceramic bowl centered
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 46 * p1, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Seasoning shaker sprinkling golden sparkles in phase 2
    if (p2 > 0.1 && p2 < 0.7) {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.arc(cx - 18 + i * 12, lerp(cy - 54, cy + 6, (p2 * 2 + i * 0.15) % 1), 3, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Steam shifting from jagged bitter purple to smooth pleasant amber curls
    for (let i = -1; i <= 1; i++) {
      ctx.strokeStyle = p2 < 0.45 ? '#7C3AED' : '#10B981'; ctx.lineWidth = 2.4;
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
      ctx.fillStyle = '#ECFDF5'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + 96, cy - 8, 22 * sp, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 96, cy - 6, 10 * sp, 0.2, Math.PI - 0.2); ctx.stroke();
    }
    drawTag(ctx, cx - 106, cy - 64, '苦涩难咽', '#EDE9FE', '#6D28D9', 11);
    drawTag(ctx, cx + 104, cy - 64, '顺口宜人', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy - 18, '可口愉悦满足', '#059669', p3, -0.06);
    ctx.restore();
  },

  'windbag'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Inflating balloon-like torso/bag on left blasting wind
    const inflate = lerp(24, 42, p2);
    ctx.fillStyle = '#FED7AA'; ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(cx - 88, cy + 2, inflate * p1, inflate * 0.88 * p1, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FDBA74'; ctx.beginPath(); ctx.arc(cx - 88, cy - 42, 14 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Gusts of empty hot-air speech bubbles blowing rightward
    for (let i = 0; i < 4; i++) {
      const f = (p2 * 1.4 + i * 0.25) % 1;
      const bx = lerp(cx - 56, cx + 108, f);
      const by = cy - 28 + Math.sin(f * 6 + i) * 18;
      ctx.fillStyle = 'rgba(255,247,237,0.85)'; ctx.strokeStyle = '#F97316'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(bx, by, 8 + f * 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Wind lines blowing back a tiny silent listener on right
    ctx.save(); ctx.translate(cx + 114, cy + 20); ctx.rotate(0.22 * p2);
    drawPerson(ctx, 0, -6, 0.8 * p1, '#64748B', {});
    ctx.restore();
    drawTag(ctx, cx - 96, cy - 72, '鼓风皮袋', '#FFEDD5', '#C2410C', 11);
    drawTag(ctx, cx + 102, cy - 68, '插不上嘴', '#F1F5F9', '#475569', 11);
    if (p3 > 0) drawStamp(ctx, cx + 12, cy + 36, '滔滔不绝健谈者', '#EA580C', p3, -0.05);
    ctx.restore();
  },

  'conserve'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Faucet & rotating shut-off valve on upper-left
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 122, cy - 34); ctx.lineTo(cx - 64, cy - 34); ctx.lineTo(cx - 64, cy - 16); ctx.stroke();
    ctx.save(); ctx.translate(cx - 90, cy - 52); ctx.rotate(p2 * Math.PI);
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.stroke();
    ctx.restore();
    // Dripping stops as valve closes; saved water stays protected in glass tank on right
    if (p2 < 0.55) {
      ctx.fillStyle = '#0EA5E9'; ctx.beginPath(); ctx.arc(cx - 64, lerp(cy - 8, cy + 38, (p2 * 3) % 1), 4.5, 0, Math.PI * 2); ctx.fill();
    }
    // Shielded reservoir tank on right staying full
    rrect(ctx, cx + 22, cy - 48, 86, 94, 10, '#F0F9FF', '#0284C7', 2.2);
    const waterH = lerp(52, 78, p2);
    rrect(ctx, cx + 26, cy + 42 - waterH, 78, waterH, 6, '#38BDF8', null, 0);
    // Protective green shield ring around tank
    if (p2 > 0.4) {
      ctx.strokeStyle = '#10B981'; ctx.lineWidth = 2.4; ctx.setLineDash([5, 4]);
      rrect(ctx, cx + 14, cy - 56, 102, 110, 14, null, '#10B981', 2.2); ctx.setLineDash([]);
    }
    drawTag(ctx, cx - 96, cy + 36, '拧紧防漏', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 66, cy - 72, '珍贵蓄水', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx - 22, cy + 6, '保存避免浪费', '#0284C7', p3, -0.05);
    ctx.restore();
  },

  'steep'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left half: near-vertical steep cliff face
    ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 142, cy + 50); ctx.lineTo(cx - 56, cy + 50);
    ctx.lineTo(cx - 72, cy - 58 * p1); ctx.lineTo(cx - 142, cy - 58 * p1); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Tiny climber scaling up the steep cliff
    drawPerson(ctx, cx - 54, lerp(cy + 34, cy - 26, p2), 0.58 * p1, '#DC2626', {});
    // Right half: teacup where tea leaves steep & infuse rich amber color
    rrect(ctx, cx + 26, cy - 20, 82, 68, 12, '#FFFBEB', '#92400E', 2.2);
    ctx.strokeStyle = '#92400E'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + 108, cy + 14, 14, -1.3, 1.3); ctx.stroke();
    // Deepening amber tea color + submerged tea leaf
    ctx.fillStyle = `rgba(217,119,6,${0.18 + 0.58 * p2})`;
    rrect(ctx, cx + 30, cy - 6, 74, 50, 8, ctx.fillStyle, null, 0);
    const leafY = lerp(cy - 44, cy + 28, p2);
    ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.ellipse(cx + 67, leafY, 10, 5, 0.3, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 102, cy - 72, '近乎垂直陡峭', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 76, cy - 72, '茶叶浸泡', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 6, '陡峭过高浸泡', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'ruthless'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stark chessboard strip along bottom
    for (let i = 0; i < 6; i++) {
      rrect(ctx, cx - 132 + i * 44, cy + 32, 44, 18, 2, i % 2 === 0 ? '#1E293B' : '#E2E8F0', '#475569', 1);
    }
    // Cold steel chess rook advancing mercilessly from left to right
    const rx = lerp(cx - 104, cx + 48, p2);
    rrect(ctx, rx - 18, cy - 24, 36, 56, 4, '#0F172A', '#38BDF8', 2);
    rrect(ctx, rx - 22, cy - 34, 44, 12, 2, '#334155', '#38BDF8', 1.6);
    // Icy slash trail behind rook
    ctx.strokeStyle = 'rgba(56,189,248,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 122, cy + 4); ctx.lineTo(rx - 22, cy + 4); ctx.stroke();
    // Fragile white pawn knocked over ruthlessly on right
    const hit = clamp01((p2 - 0.55) / 0.45);
    ctx.save(); ctx.translate(cx + 88 + hit * 24, cy + 28); ctx.rotate(hit * 1.45);
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.lineTo(5, -24); ctx.lineTo(-5, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -30, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 102, cy - 68, '冷酷推进', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 102, cy - 68, '毫无怜悯', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 36, '残忍无情冷酷', '#0F172A', p3, -0.05);
    ctx.restore();
  },

  'accede'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Three ascending marble steps leading up to an office podium/crown
    for (let i = 0; i < 3; i++) {
      rrect(ctx, cx - 36 + i * 38, cy + 32 - i * 20, 44, 20 + i * 20, 3, '#E2E8F0', '#64748B', 1.6);
    }
    // Golden crown / office badge atop highest step
    ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx + 52, cy - 28); ctx.lineTo(cx + 56, cy - 44); ctx.lineTo(cx + 66, cy - 34);
    ctx.lineTo(cx + 76, cy - 44); ctx.lineTo(cx + 80, cy - 28); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Person stepping smoothly upward to take office ("ac-走向 + cede-走")
    const px = lerp(cx - 88, cx + 14, p2), py = lerp(cy + 14, cy - 24, p2);
    drawPerson(ctx, px, py, 0.88 * p1, '#059669', {});
    // Agreement checkmark scroll on left
    rrect(ctx, cx - 134, cy - 48, 56, 36, 6, '#ECFDF5', '#059669', 1.6);
    ctx.strokeStyle = '#059669'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 116, cy - 30); ctx.lineTo(cx - 108, cy - 22); ctx.lineTo(cx - 94, cy - 38); ctx.stroke();
    drawTag(ctx, cx - 104, cy - 68, '赞成应允', '#ECFDF5', '#047857', 11);
    drawTag(ctx, cx + 96, cy - 68, '登阶就任', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx - 18, cy + 22, '赞成就任就职', '#059669', p3, -0.05);
    ctx.restore();
  },

  'wane'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Deep twilight night sky card
    rrect(ctx, cx - 136, cy - 68, 272, 122, 14, '#0F172A', '#334155', 2);
    // Glowing full moon progressively shadowed into a thin waning crescent
    const mx = cx, my = cy - 10, mr = 42 * p1;
    ctx.fillStyle = '#FEF08A'; ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2); ctx.fill();
    // Shadow disk gliding in from left to pare the moon down
    const sx = lerp(mx - mr * 2.1, mx - mr * 0.38, p2);
    ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(sx, my, mr * 1.03, 0, Math.PI * 2); ctx.fill();
    // Dimming stars on sides
    const starA = lerp(1, 0.25, p2);
    ctx.globalAlpha = starA;
    drawSparkle(ctx, cx - 94, cy - 36, 7, '#FDE047', 0.2);
    drawSparkle(ctx, cx + 96, cy - 30, 8, '#FDE047', 0.5);
    ctx.globalAlpha = 1;
    // Downward decline curve at bottom right
    drawArrow(ctx, cx + 56, cy + 16, cx + 114, cy + 40, '#94A3B8', 2.2, 7);
    drawTag(ctx, cx - 98, cy + 36, '满月渐瘦', '#1E293B', '#FEF08A', 11);
    drawTag(ctx, cx + 98, cy - 58, '光芒衰退', '#334155', '#CBD5E1', 11);
    if (p3 > 0) drawStamp(ctx, cx - 14, cy + 28, '渐亏减少衰退', '#F59E0B', p3, -0.05);
    ctx.restore();
  },

  'indispensable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Three interlocking precision clockwork gears; center master gear is indispensable
    const pull = Math.sin(p2 * Math.PI) * 32; // briefly lifted out then snapped back
    const spin = pull > 10 ? 0.8 : t * 4.5;
    drawGear(ctx, cx - 64, cy + 6, 30 * p1, 10, spin, '#CBD5E1', '#475569');
    drawGear(ctx, cx + 64, cy + 6, 30 * p1, 10, spin, '#CBD5E1', '#475569');
    drawGear(ctx, cx, cy - 10 - pull, 34 * p1, 12, -spin, '#FEF08A', '#D97706');
    // Stall warning icons when center gear is pulled out
    if (pull > 12) {
      drawCross(ctx, cx - 64, cy + 6, 10, '#DC2626', 2.5);
      drawCross(ctx, cx + 64, cy + 6, 10, '#DC2626', 2.5);
    } else if (p2 > 0.7) {
      drawSparkle(ctx, cx, cy - 10, 10, '#F59E0B', t * 4);
    }
    drawTag(ctx, cx - 104, cy - 66, '抽离即停摆', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 104, cy - 66, '核心主齿', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '必不可少不可或缺', '#B45309', p3, -0.04);
    ctx.restore();
  },

  'equity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Classical brass balance pillar & base
    rrect(ctx, cx - 34, cy + 42, 68, 10, 4, '#B45309', '#78350F', 1.6);
    ctx.strokeStyle = '#B45309'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy + 42); ctx.lineTo(cx, cy - 42 * p1); ctx.stroke();
    // Beam oscillating smoothly from tilted to perfectly horizontal level
    const tilt = Math.cos(p2 * Math.PI * 1.5) * 0.28 * (1 - p2);
    ctx.save(); ctx.translate(cx, cy - 34); ctx.rotate(tilt);
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-88, 0); ctx.lineTo(88, 0); ctx.stroke();
    // Left and right hanging pans
    for (const dir of [-1, 1]) {
      const px = dir * 82;
      ctx.strokeStyle = '#92400E'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px - 16, 36); ctx.moveTo(px, 0); ctx.lineTo(px + 16, 36); ctx.stroke();
      ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, 36, 20, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    // Glowing equilibrium halo at fulcrum once balanced
    if (p2 > 0.7) drawSparkle(ctx, cx, cy - 48, 10, '#059669', t * 3);
    drawTag(ctx, cx - 106, cy - 68, '不偏不倚', '#FEF3C7', '#B45309', 11);
    drawTag(ctx, cx + 106, cy - 68, '左右齐平', '#ECFDF5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 16, '公平公正不偏袒', '#059669', p3, -0.05);
    ctx.restore();
  },

  'entangle'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Wooden boat oar angled across water
    ctx.save(); ctx.translate(cx, cy - 2); ctx.rotate(-0.42);
    rrect(ctx, -108 * p1, -4, 150 * p1, 8, 4, '#B45309', '#78350F', 1.6);
    rrect(ctx, 36 * p1, -14, 62 * p1, 28, 10, '#D97706', '#78350F', 1.8);
    ctx.restore();
    // Tangled green seaweed & net cords wrapping tighter in confusing loops
    const colors = ['#15803D', '#0D9488', '#475569'];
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
    drawTag(ctx, cx - 108, cy - 66, '网藻死结', '#DCFCE7', '#15803D', 11);
    drawTag(ctx, cx + 108, cy - 66, '深陷复杂', '#F1F5F9', '#334155', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '卷入纠缠变复杂', '#0F766E', p3, -0.05);
    ctx.restore();
  },

  'temerity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Imposing towering stone authority pedestal/crown on right
    rrect(ctx, cx + 56, cy - 62 * p1, 68, 114 * p1, 6, '#334155', '#0F172A', 2.2);
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath(); ctx.moveTo(cx + 70, cy - 62); ctx.lineTo(cx + 76, cy - 78); ctx.lineTo(cx + 90, cy - 68);
    ctx.lineTo(cx + 104, cy - 78); ctx.lineTo(cx + 110, cy - 62); ctx.closePath(); ctx.fill();
    // Two cautious people shrinking back on far left
    drawPerson(ctx, cx - 122 - p2 * 8, cy + 20, 0.75 * p1, '#94A3B8', {});
    drawPerson(ctx, cx - 94 - p2 * 6, cy + 20, 0.75 * p1, '#94A3B8', {});
    // One tiny reckless bold figure marching straight up to confront the giant authority
    const bx = lerp(cx - 56, cx + 28, p2);
    drawPerson(ctx, bx, cy + 16, 0.82 * p1, '#EF4444', {});
    drawArrow(ctx, bx + 12, cy - 4, cx + 52, cy - 18, '#EF4444', 2.4, 7);
    if (p2 > 0.65) drawSparkle(ctx, cx + 52, cy - 22, 10, '#F59E0B', t * 6);
    drawTag(ctx, cx - 108, cy - 66, '众人噤声', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 92, cy + 36, '威严权威', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx - 16, cy - 28, '鲁莽胆大冒失', '#DC2626', p3, -0.06);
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
    ctx.strokeStyle = '#EA580C'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 56, cy + 20); ctx.quadraticCurveTo(cx - 26, cy + 44, cx - 4, cy + 36);
    ctx.moveTo(cx + 56, cy + 20); ctx.quadraticCurveTo(cx + 26, cy + 44, cx + 4, cy + 36); ctx.stroke();
    // Floating tender sparkles
    drawSparkle(ctx, cx - 58, cy - 36, 8 * p2, '#FB7185', t * 3);
    drawSparkle(ctx, cx + 60, cy - 32, 9 * p2, '#F59E0B', -t * 3);
    drawTag(ctx, cx - 108, cy - 64, '满心欢喜', '#FFE4E6', '#BE123C', 11);
    drawTag(ctx, cx + 108, cy - 64, '深情宠爱', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '深深喜爱宠爱', '#E11D48', p3, -0.05);
    ctx.restore();
  },

  'probity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark touchstone slab beneath
    rrect(ctx, cx - 96, cy + 26, 192, 22, 6, '#1E293B', '#0F172A', 1.8);
    // Pure gleaming gold ingot resting solidly on touchstone
    ctx.fillStyle = '#FACC15'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.2;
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
      drawSparkle(ctx, cx - 24, cy - 26, 10, '#F59E0B', t * 4);
      drawSparkle(ctx, cx + 28, cy - 20, 8, '#FEF08A', -t * 3);
    }
    drawTag(ctx, cx - 108, cy - 66, 'prob- 检验', '#FFEDD5', '#C2410C', 11);
    drawTag(ctx, cx + 108, cy - 66, '真金无瑕', '#FEF9C3', '#A16207', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 42, '正直廉洁高尚', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'crumple'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Flat crisp paper sheet collapsing inward into sharp crumpled creases
    const hw = lerp(74 * p1, 30, p2), hh = lerp(52 * p1, 32, p2);
    const jag = 14 * p2;
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - hw, cy - hh + jag); ctx.lineTo(cx - hw * 0.3, cy - hh - jag * 0.6);
    ctx.lineTo(cx + hw * 0.35, cy - hh + jag * 0.8); ctx.lineTo(cx + hw, cy - hh - jag * 0.4);
    ctx.lineTo(cx + hw - jag * 0.5, cy + hh * 0.2); ctx.lineTo(cx + hw, cy + hh);
    ctx.lineTo(cx + hw * 0.2, cy + hh - jag * 0.7); ctx.lineTo(cx - hw * 0.4, cy + hh + jag * 0.4);
    ctx.lineTo(cx - hw, cy + hh - jag * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Internal sharp fold lines appearing as paper crumples
    if (p2 > 0.2) {
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx - hw * 0.5, cy - hh * 0.5); ctx.lineTo(cx + hw * 0.4, cy + hh * 0.3);
      ctx.moveTo(cx + hw * 0.4, cy - hh * 0.6); ctx.lineTo(cx - hw * 0.3, cy + hh * 0.5); ctx.stroke();
    }
    // Crushing inward force arrows from left and right
    drawArrow(ctx, cx - 134, cy, lerp(cx - 88, cx - 44, p2), cy, '#DC2626', 2.6, 8);
    drawArrow(ctx, cx + 134, cy, lerp(cx + 88, cx + 44, p2), cy, '#DC2626', 2.6, 8);
    drawTag(ctx, cx - 106, cy - 68, '外力挤压', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 106, cy - 68, '褶皱垮塌', '#F1F5F9', '#334155', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 46, '弄皱受压垮塌', '#DC2626', p3, -0.05);
    ctx.restore();
  }
});

// --- Bespoke Scenes 451-500 ---
Object.assign(SCENES, {
  'forge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left smithy anvil and glowing hot blade being hammered
    const ax = cx - 72, ay = cy + 28;
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(ax - 44, ay - 14); ctx.lineTo(ax + 38, ay - 14); ctx.lineTo(ax + 52, ay - 2);
    ctx.lineTo(ax + 24, ay + 6); ctx.lineTo(ax + 30, ay + 24); ctx.lineTo(ax - 30, ay + 24);
    ctx.lineTo(ax - 24, ay + 6); ctx.closePath(); ctx.fill();
    rrect(ctx, ax - 36, ay - 22, 68 * p1, 8, 3, p2 > 0.4 ? '#F97316' : '#EF4444', '#7C2D12', 1.2);
    // Swinging blacksmith hammer
    const strike = Math.sin(p2 * Math.PI * 3);
    ctx.save(); ctx.translate(ax + 12, ay - 52); ctx.rotate(-0.65 + Math.abs(strike) * 0.95);
    rrect(ctx, -4, 0, 8, 36, 3, '#92400E', '#451A03', 1.2);
    rrect(ctx, -18, 28, 36, 14, 3, '#475569', '#1E293B', 1.5);
    ctx.restore();
    if (p2 > 0.1 && p2 < 0.95) {
      for (let i = 0; i < 5; i++) {
        const a = -2.6 + i * 0.55, d = 14 + ((p2 * 3 + i * 0.2) % 1) * 26;
        drawSparkle(ctx, ax + Math.cos(a) * d, ay - 22 + Math.sin(a) * d, 4, '#F59E0B', t * 8 + i);
      }
    }
    // Right dual-meaning: forged counterfeit document with fake signature & wax seal
    const dx = cx + 78, dy = cy - 6;
    drawArrow(ctx, cx - 12, cy - 4, cx + 22, cy - 4, '#EA580C', 2, 7);
    rrect(ctx, dx - 44, dy - 42, 88, 86, 6, '#FFFBEB', '#D97706', 1.6);
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(dx - 32, dy - 24 + i * 14); ctx.lineTo(dx + 32, dy - 24 + i * 14); ctx.stroke(); }
    // Squiggly forged signature drawing itself
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i <= 14 * p2; i++) {
      const sx = dx - 28 + i * 3.8, sy = dy + 22 + Math.sin(i * 1.4) * 5;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    drawTag(ctx, cx - 72, cy - 64, '炽火锻打', '#FFEDD5', '#C2410C', 11);
    drawTag(ctx, cx + 78, cy - 64, '仿刻伪造', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 28, '锻造铸就/伪造', '#C2410C', p3, -0.07);
    ctx.restore();
  },

  'hardy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Steep snowy alpine ridge
    ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 54); ctx.lineTo(cx - 25, cy - 42 * p1);
    ctx.lineTo(cx + 62, cy - 58 * p1); ctx.lineTo(cx + 155, cy + 54); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Snow cap
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath(); ctx.moveTo(cx + 30, cy - 34 * p1); ctx.lineTo(cx + 62, cy - 58 * p1);
    ctx.lineTo(cx + 92, cy - 22 * p1); ctx.lineTo(cx + 68, cy - 28 * p1); ctx.lineTo(cx + 50, cy - 20 * p1); ctx.closePath(); ctx.fill();
    // Howling freezing wind streaks & sleet
    ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      const wy = cy - 62 + i * 24, wx = cx - 150 + ((t * 260 + i * 55) % 240);
      ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 34, wy + 7); ctx.stroke();
    }
    // Hardy evergreen shrub flexing in wind on rock ledge, never breaking
    const bend = Math.sin(t * 16) * 5 * p2;
    ctx.strokeStyle = '#065F46'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 65, cy + 8); ctx.quadraticCurveTo(cx - 65 + bend, cy - 16, cx - 60 + bend * 1.4, cy - 32); ctx.stroke();
    for (const [ox, oy, r] of [[-12, -24, 11], [6, -28, 12], [-2, -38, 10]]) {
      ctx.fillStyle = '#10B981'; ctx.beginPath(); ctx.arc(cx - 62 + ox + bend, cy + oy, r * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Fearless climber advancing up the ridge into the gale
    const px = lerp(cx - 12, cx + 56, p2), py = lerp(cy - 18, cy - 64, p2);
    drawPerson(ctx, px, py, 0.78 * p1, '#0F766E', {});
    drawTag(ctx, cx - 98, cy - 68, '刺骨寒风', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 102, cy - 68, '迎险而上', '#D1FAE5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx + 4, cy + 28, '顽强敢冒险', '#047857', p3, -0.06);
    ctx.restore();
  },

  'vaunt'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Boastful speaker standing on a small podium blowing into a megaphone
    rrect(ctx, cx - 134, cy + 28, 52, 26, 4, '#FDE68A', '#D97706', 1.6);
    drawPerson(ctx, cx - 108, cy + 2, 0.95 * p1, '#B45309', {});
    // Giant megaphone
    ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#92400E'; ctx.lineWidth = 1.6;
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
      ctx.fillStyle = 'rgba(254,243,199,0.45)'; ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#B45309'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(b.lbl, b.x, b.y + 4);
    }
    // Rightmost bubble popping at p3
    if (p3 > 0.3) drawSparkle(ctx, cx + 128, cy - 42, 10 * p3, '#EF4444', t * 6);
    drawTag(ctx, cx - 102, cy - 68, 'vanus 空虚', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 82, cy - 72, '大话泡泡', '#FFEDD5', '#C2410C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 32, cy + 32, '空口大肆吹嘘', '#D97706', p3, -0.07);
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
    rrect(ctx, gx - 42, cy - 34, 84, 42, 10, '#FEE2E2', '#DC2626', 1.5);
    ctx.fillStyle = '#991B1B'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('泄密失言', gx, cy - 9);
    drawCross(ctx, gx, cy - 13, 16 * p2, '#DC2626', 2.5);
    // Right side: folded sealed confidential letter sliding safely under a desk blotter
    rrect(ctx, cx + 28, cy + 12, 114, 34, 6, '#CCFBF1', '#0F766E', 1.8);
    const lx = cx + 85, ly = lerp(cy - 34, cy - 4, p2);
    rrect(ctx, lx - 36, ly - 22, 72, 42, 5, '#FFFFFF', '#0D9488', 1.8);
    ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(lx - 36, ly - 22); ctx.lineTo(lx, ly); ctx.lineTo(lx + 36, ly - 22); ctx.stroke();
    // Wax seal intact
    ctx.fillStyle = '#0F766E'; ctx.beginPath(); ctx.arc(lx, ly + 2, 7 * p1, 0, Math.PI * 2); ctx.fill();
    // Brass padlock icon on the divider
    rrect(ctx, cx - 11, cy - 16, 22, 18, 4, '#0F766E', '#115E59', 1.4);
    ctx.strokeStyle = '#0F766E'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy - 16, 7, Math.PI, 0); ctx.stroke();
    drawTag(ctx, cx - 96, cy - 66, '轻率越界', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 86, cy - 66, '严守分寸', '#CCFBF1', '#0F766E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '谨慎分辨自制', '#0F766E', p3, -0.05);
    ctx.restore();
  },

  'barrage'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Speaker at podium on the right bracing against an overwhelming curtain of incoming projectiles
    rrect(ctx, cx + 92, cy + 12, 34, 38, 4, '#475569', '#1E293B', 1.6);
    drawPerson(ctx, cx + 110, cy - 4, 0.9 * p1, '#1E293B', {});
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
        rrect(ctx, bx - 16, by - 9, 32, 18, 9, i % 2 === 0 ? '#EF4444' : '#F97316', '#991B1B', 1.2);
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(i % 2 === 0 ? '?!' : '???', bx, by + 4);
      }
    }
    // Impact shockwave arc near the speaker
    if (p2 > 0.55) {
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + 82, cy - 4, 24 + 12 * (p2 - 0.55), Math.PI * 0.65, Math.PI * 1.35); ctx.stroke();
    }
    drawTag(ctx, cx - 96, cy - 76, '密集炮火/提问', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 102, cy - 68, '应接不暇', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx - 10, cy + 32, '弹幕密集袭来', '#DC2626', p3, -0.08);
    ctx.restore();
  },

  'profligate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Tilted ornate money chest pouring out an extravagant cascade of gold coins into a dark chasm
    ctx.save(); ctx.translate(cx - 88, cy - 26); ctx.rotate(lerp(0, 0.62, p2));
    rrect(ctx, -34, -22, 68, 44, 6, '#B45309', '#78350F', 2);
    rrect(ctx, -34, -4, 68, 8, 2, '#F59E0B', '#78350F', 1.2);
    ctx.restore();
    // Dark bottomless pit / drain at bottom right
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.ellipse(cx + 42, cy + 48, 68 * p1, 13, 0, 0, Math.PI * 2); ctx.fill();
    // Waterfall of gold coins and banknotes tumbling down
    for (let i = 0; i < 9; i++) {
      const f = clamp01(p2 * 1.5 - i * 0.09);
      if (f <= 0) continue;
      const gx = lerp(cx - 54, cx + 22 + (i % 3) * 22, f);
      const gy = lerp(cy - 22, cy + 44, f * f);
      if (i % 2 === 0) {
        ctx.fillStyle = '#FBBF24'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(gx, gy, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#92400E'; ctx.font = 'bold 9px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$', gx, gy + 3);
      } else {
        ctx.save(); ctx.translate(gx, gy); ctx.rotate(f * 4 + i);
        rrect(ctx, -10, -5, 20, 10, 2, '#86EFAC', '#15803D', 1.2);
        ctx.restore();
      }
    }
    // Wealth bar draining to zero on far right
    rrect(ctx, cx + 124, cy - 46, 18, 84, 5, '#F1F5F9', '#64748B', 1.5);
    const bh = Math.max(4, 78 * (1 - p2 * 0.92));
    rrect(ctx, cx + 127, cy + 35 - bh, 12, bh, 3, p2 > 0.6 ? '#EF4444' : '#F59E0B', null, 0);
    drawTag(ctx, cx - 88, cy - 72, '家财散尽', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 122, cy - 64, '余额归零', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 12, cy - 12, '挥金如土堕落', '#DC2626', p3, -0.07);
    ctx.restore();
  },

  'corrosive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Lab glass dropper above an iron plate
    const dx = cx - 44;
    rrect(ctx, dx - 10, cy - 82, 20, 22, 8, '#16A34A', '#14532D', 1.4);
    ctx.fillStyle = '#DCFCE7'; ctx.strokeStyle = '#15803D'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(dx - 8, cy - 60); ctx.lineTo(dx + 8, cy - 60);
    ctx.lineTo(dx + 3, cy - 32); ctx.lineTo(dx - 3, cy - 32); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Dripping neon-green acid drop
    const dropY = lerp(cy - 28, cy + 16, (p2 * 2) % 1);
    if (p2 > 0.05) {
      ctx.fillStyle = '#84CC16'; ctx.beginPath(); ctx.arc(dx, dropY, 6, 0, Math.PI * 2); ctx.fill();
    }
    // Iron bar being slowly eaten away (jagged corrosion pit growing with p2)
    const pit = 28 * p2;
    ctx.fillStyle = '#64748B'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.8;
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
    drawPerson(ctx, cx - 98 + jitter, cy + 10, 1.0 * p1, '#DC2626', {});
    // Red blush / flustered sweat drops
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath(); ctx.arc(cx - 118, cy - 28 + jitter * 0.5, 4, 0, Math.PI * 2); ctx.fill();
    // Erratic spray of broken incoherent syllables and spit droplets
    const frags = ['呃..', '我-我', '不是!', '那个..', '噗-'];
    for (let i = 0; i < frags.length; i++) {
      const prog = clamp01(p2 * 1.4 - i * 0.12);
      if (prog <= 0) continue;
      const fx = lerp(cx - 64, cx + 18 + (i % 3) * 44, prog);
      const fy = cy - 44 + i * 22 + Math.sin(t * 25 + i * 2) * 5;
      ctx.save(); ctx.translate(fx, fy); ctx.rotate((i - 2) * 0.14);
      rrect(ctx, -22, -11, 44, 22, 8, i % 2 === 0 ? '#FEF2F2' : '#FFF7ED', '#EF4444', 1.4);
      ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(frags[i], 0, 4);
      ctx.restore();
      // Tiny spray droplets
      ctx.fillStyle = '#93C5FD';
      ctx.beginPath(); ctx.arc(fx - 26, fy + 6, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 96, cy - 68, 'spit + stutter', '#FEE2E2', '#B91C1C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 42, cy + 34, '急切语无伦次', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'cacophony'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Three clashing sound sources on the left emitting jagged sawtooth waves
    const sources = [
      { y: cy - 42, col: '#EF4444', lbl: '喇叭' },
      { y: cy - 2, col: '#F59E0B', lbl: '警铃' },
      { y: cy + 38, col: '#9333EA', lbl: '尖叫' }
    ];
    for (let s = 0; s < sources.length; s++) {
      const src = sources[s];
      rrect(ctx, cx - 148, src.y - 12, 42, 24, 6, src.col, '#1E293B', 1.3);
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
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
    drawPerson(ctx, cx + 114, cy + 12, 0.95 * p1, '#475569', {});
    // Chaotic spiky collision burst in front of listener
    if (p2 > 0.4) {
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2;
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
    rrect(ctx, tx - 46, ty - 44, 92, 88, 8, '#FEE2E2', '#DC2626', 1.8);
    // Outer "skin" layer peeling away to the right-top as p2 increases
    ctx.save(); ctx.translate(tx - 46, ty - 44);
    const peel = 92 * (1 - p2 * 0.72);
    rrect(ctx, 0, 0, peel, 88, 6, '#F1F5F9', '#64748B', 1.6);
    if (p2 > 0.08) {
      ctx.fillStyle = '#CBD5E1'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(peel, 0); ctx.quadraticCurveTo(peel + 24 * p2, 22, peel + 18 * p2, 88);
      ctx.lineTo(peel, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    // Stern critic on left slashing downward with a blazing red editorial pen/whip
    drawPerson(ctx, cx - 108, cy + 12, 0.95 * p1, '#991B1B', {});
    ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    const slashX = lerp(cx - 72, tx + 22, p2), slashY = lerp(cy - 34, ty + 18, p2);
    ctx.beginPath(); ctx.moveTo(cx - 82, cy - 12); ctx.quadraticCurveTo(cx - 18, cy - 52, slashX, slashY); ctx.stroke();
    // Harsh critique slash marks on exposed red core
    if (p2 > 0.45) {
      ctx.strokeStyle = '#991B1B'; ctx.lineWidth = 2.5;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(tx + 8, ty - 20 + i * 16); ctx.lineTo(tx + 34, ty - 10 + i * 16); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 96, cy - 68, 'ex(去)+cori(皮)', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx - 8, cy + 32, '剥皮式严厉痛批', '#B91C1C', p3, -0.07);
    ctx.restore();
  },

  'temporize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two firm YES / NO decision doors on the far right
    rrect(ctx, cx + 92, cy - 58, 52, 42, 6, '#DCFCE7', '#16A34A', 1.6);
    rrect(ctx, cx + 92, cy + 6, 52, 42, 6, '#FEE2E2', '#DC2626', 1.6);
    ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = '#15803D'; ctx.fillText('同意', cx + 118, cy - 33);
    ctx.fillStyle = '#B91C1C'; ctx.fillText('拒绝', cx + 118, cy + 31);
    // Spinning pocket watch in the background (tempor = time)
    ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 4, cy - 6, 40 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const ang = -Math.PI / 2 + p2 * Math.PI * 4;
    ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 4, cy - 6); ctx.lineTo(cx - 4 + Math.cos(ang) * 28, cy - 6 + Math.sin(ang) * 28); ctx.stroke();
    // Evasive zigzag dashed path dodging both doors to stall for time
    ctx.strokeStyle = '#6366F1'; ctx.lineWidth = 2.2; ctx.setLineDash([4, 3]);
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
    drawPerson(ctx, px, py, 0.78 * p1, '#4F46E5', {});
    drawTag(ctx, cx - 102, cy - 68, 'tempor 时间', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 34, '躲闪拖延买时间', '#4338CA', p3, -0.06);
    ctx.restore();
  },

  'pallid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: vivid warm rose & bright sun; Right: drained, pale lifeless grey-blue winter sun & drooping rose
    const lx = cx - 82, rx = cx + 76;
    // Vivid sun on left
    ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(lx, cy - 44, 16 * p1, 0, Math.PI * 2); ctx.fill();
    // Vivid standing rose on left
    ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(lx, cy + 44); ctx.lineTo(lx, cy - 4); ctx.stroke();
    ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(lx, cy - 10, 14 * p1, 0, Math.PI * 2); ctx.fill();
    // Draining transition arrow
    drawArrow(ctx, cx - 36, cy - 8, cx + 22, cy - 8, '#94A3B8', 2.2, 8);
    // Pallid sun on right (washed-out pale mist)
    ctx.fillStyle = `rgba(226,232,240,${0.4 + 0.5 * p2})`; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(rx, cy - 44, 16 * p2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Drooping pallid rose on right
    const droop = 18 * p2;
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(rx, cy + 44); ctx.quadraticCurveTo(rx + 6, cy + 8, rx + droop, cy + 6); ctx.stroke();
    ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(rx + droop, cy + 12, 12 * p2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Pale mist veil drifting across right side
    rrect(ctx, cx + 22, cy - 64, 118, 114, 10, `rgba(241,245,249,${0.35 * p2})`, '#CBD5E1', 1.2);
    drawTag(ctx, lx, cy - 76, '红润生机', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, rx, cy - 76, '苍白失色', '#F1F5F9', '#475569', 11);
    if (p3 > 0) drawStamp(ctx, cx + 2, cy + 32, '苍白毫无生气', '#64748B', p3, -0.05);
    ctx.restore();
  },

  'cloying'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Multi-tier pink cake drowning in overflowing thick syrup frosting
    const kx = cx - 44, ky = cy + 36;
    rrect(ctx, kx - 52, ky - 24, 104, 28, 6, '#FBCFE8', '#DB2777', 1.6);
    rrect(ctx, kx - 36, ky - 50, 72, 26, 6, '#F9A8D4', '#DB2777', 1.6);
    // Overflowing syrupy drips lengthening with p2
    ctx.fillStyle = '#EC4899';
    for (let i = -2; i <= 2; i++) {
      const drip = (10 + (Math.abs(i) % 2) * 8) * p2;
      rrect(ctx, kx + i * 16 - 5, ky - 50, 10, 12 + drip, 5, '#EC4899', null, 0);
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
    if (p3 > 0) drawStamp(ctx, cx + 18, cy + 32, '甜得发腻矫情', '#DB2777', p3, -0.06);
    ctx.restore();
  },

  'repugnant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two clashing blocks repelling each other (re-pugn = fight back with fists)
    const gap = lerp(12, 68, p2);
    rrect(ctx, cx - gap - 54, cy - 26, 54, 52, 8, '#E0E7FF', '#4338CA', 1.8);
    rrect(ctx, cx + gap, cy - 26, 54, 52, 8, '#ECFCCB', '#4D7C0F', 1.8);
    // Clenched red fists pushing apart in the center
    ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#991B1B'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx - gap * 0.45 - 8, cy, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + gap * 0.45 + 8, cy, 12 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Repulsion lightning zigzags between them
    if (p2 > 0.15) {
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cx, cy - 32); ctx.lineTo(cx - 7, cy - 12); ctx.lineTo(cx + 7, cy + 8); ctx.lineTo(cx, cy + 28); ctx.stroke();
      drawArrow(ctx, cx - 18, cy - 42, cx - 72, cy - 42, '#DC2626', 2, 7);
      drawArrow(ctx, cx + 18, cy - 42, cx + 72, cy - 42, '#DC2626', 2, 7);
    }
    ctx.fillStyle = '#312E81'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('本能排斥', cx - gap - 27, cy + 4);
    ctx.fillStyle = '#365314'; ctx.fillText('令人作呕', cx + gap + 27, cy + 4);
    drawTag(ctx, cx, cy - 72, 're(反) + pugn(拳打)', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '厌恶格格不入', '#B91C1C', p3, -0.06);
    ctx.restore();
  },

  'demanding'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rising perfection bar / checklist on right that keeps raising its threshold
    const bx = cx + 74;
    rrect(ctx, bx - 48, cy - 58, 96, 102, 7, '#FFFBEB', '#D97706', 1.8);
    const barY = lerp(cy + 14, cy - 44, p2);
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(bx - 42, barY); ctx.lineTo(bx + 42, barY); ctx.stroke();
    ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('标准再提高!', bx, barY - 5);
    // Exhausted meticulous worker on left pouring sweat & time under ticking clock
    drawPerson(ctx, cx - 98, cy + 16, 0.95 * p1, '#1D4ED8', {});
    // Ticking clock overhead
    ctx.fillStyle = '#EFF6FF'; ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 28, cy - 36, 20 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const ca = -Math.PI / 2 + p2 * Math.PI * 6;
    ctx.beginPath(); ctx.moveTo(cx - 28, cy - 36); ctx.lineTo(cx - 28 + Math.cos(ca) * 14, cy - 36 + Math.sin(ca) * 14); ctx.stroke();
    // Magnifying glass inspecting fine work
    ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx - 24, cy + 14, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 13, cy + 25); ctx.lineTo(cx - 2, cy + 36); ctx.stroke();
    drawArrow(ctx, cx - 72, cy + 14, cx + 18, barY + 12, '#2563EB', 2, 7);
    drawTag(ctx, cx - 98, cy - 68, '费时费心', '#DBEAFE', '#1D4ED8', 11);
    drawTag(ctx, bx, cy - 74, '极难取悦', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx - 4, cy + 34, '苛刻费时费心', '#B45309', p3, -0.06);
    ctx.restore();
  },

  'paragon'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark slate touchstone (Greek parakonan) in center
    rrect(ctx, cx - 64, cy + 10, 128, 34, 8, '#1E293B', '#475569', 2);
    // Pure gold streak rubbed across the touchstone
    ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 46, cy + 27); ctx.lineTo(cx - 46 + 92 * p2, cy + 27); ctx.stroke();
    // Gleaming golden crown / benchmark model rising above the touchstone
    const ky = lerp(cy - 4, cy - 32, p2);
    ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 28, ky + 16); ctx.lineTo(cx - 32, ky - 14);
    ctx.lineTo(cx - 12, ky + 2); ctx.lineTo(cx, ky - 22); ctx.lineTo(cx + 12, ky + 2);
    ctx.lineTo(cx + 32, ky - 14); ctx.lineTo(cx + 28, ky + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Radiant benchmark rays & sparkles
    if (p2 > 0.3) {
      for (let i = 0; i < 4; i++) {
        const a = -Math.PI * 0.85 + i * 0.56;
        drawSparkle(ctx, cx + Math.cos(a) * 58, ky + Math.sin(a) * 32, 6 * p2, '#FBBF24', t * 5 + i);
      }
    }
    // Comparison arrows pointing from side items to the paragon standard
    drawArrow(ctx, cx - 132, cy - 8, cx - 54, cy - 18, '#D97706', 1.8, 7);
    drawArrow(ctx, cx + 132, cy - 8, cx + 54, cy - 18, '#D97706', 1.8, 7);
    drawTag(ctx, cx - 108, cy - 64, '试金石比对', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 108, cy - 64, '纯金标杆', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 26, '优秀典范/比拟', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'hasten'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Track and checkered finish flag on the right
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 34); ctx.lineTo(cx + 148, cy + 34); ctx.stroke();
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 128, cy + 34); ctx.lineTo(cx + 128, cy - 42); ctx.stroke();
    rrect(ctx, cx + 128, cy - 42, 26, 18, 2, '#10B981', '#047857', 1.2);
    // Rolling wheel / project capsule accelerating sharply with turbo jet flame
    const rx = lerp(cx - 110, cx + 92, p2 * p2);
    rrect(ctx, rx - 26, cy + 2, 52, 24, 12, '#0284C7', '#0369A1', 1.8);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('进度', rx, cy + 18);
    // Flame jet + horizontal wind speed lines behind it
    if (p2 > 0.08) {
      ctx.fillStyle = '#F97316';
      ctx.beginPath(); ctx.moveTo(rx - 28, cy + 8); ctx.lineTo(rx - 54 - 22 * p2, cy + 14);
      ctx.lineTo(rx - 28, cy + 20); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) {
        const sy = cy - 26 + i * 16;
        ctx.beginPath(); ctx.moveTo(rx - 38 - i * 12, sy); ctx.lineTo(rx - 74 - i * 16, sy); ctx.stroke();
      }
    }
    drawArrow(ctx, cx - 102, cy - 34, cx + 78, cy - 34, '#0EA5E9', 2.6, 9);
    drawTag(ctx, cx - 96, cy - 68, 'haste 急促', '#E0F2FE', '#0369A1', 11);
    drawTag(ctx, cx + 96, cy - 68, '提速抵达', '#D1FAE5', '#047857', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 6, '加快进程促进', '#0284C7', p3, -0.06);
    ctx.restore();
  },

  'gangly'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Standard height doorframe on the left for scale comparison
    rrect(ctx, cx - 128, cy - 26, 48, 76, 3, '#F1F5F9', '#94A3B8', 1.8);
    // Gangly teenager whose limbs stretch tall and lanky with a slight awkward wobble
    const grow = lerp(0.55, 1.0, p2), sway = Math.sin(t * 7) * 5 * p2;
    const gx = cx + 8, gy = cy + 50;
    const hipY = gy - 54 * grow, shY = hipY - 36 * grow, headY = shY - 14;
    ctx.strokeStyle = '#0F766E'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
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
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx + 88, cy + 50); ctx.lineTo(cx + 88, headY - 6); ctx.stroke();
    drawArrow(ctx, cx + 88, cy + 10, cx + 88, headY - 6, '#D97706', 2, 7);
    drawTag(ctx, cx - 104, cy - 58, '普通门框', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 102, cy - 64, '四肢修长', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 64, cy + 24, '身材瘦长高挑', '#0F766E', p3, -0.06);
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
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx - 94 - split, cy + 20, 14 * p1, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx - 82 + split, cy + 20, 14 * p1, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    if (p2 > 0.1 && p2 < 0.6) drawSparkle(ctx, cx - 88, cy + 6, 8, '#F59E0B', t * 9);
    // Express green lane
    rrect(ctx, cx - 142, cy + 36, 284, 12, 6, '#D1FAE5', '#10B981', 1.4);
    // Freed boot/runner sprinting forward
    ctx.fillStyle = '#059669'; ctx.strokeStyle = '#064E3B'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(fx - 16, cy + 2); ctx.lineTo(fx + 2, cy + 2); ctx.lineTo(fx + 6, cy + 20);
    ctx.lineTo(fx + 24, cy + 22); ctx.lineTo(fx + 24, cy + 34); ctx.lineTo(fx - 16, cy + 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Speed chevrons
    for (let i = 0; i < 3; i++) {
      const chx = fx - 34 - i * 16;
      if (chx > cx - 135) {
        ctx.strokeStyle = '#10B981'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(chx - 6, cy + 10); ctx.lineTo(chx + 2, cy + 18); ctx.lineTo(chx - 6, cy + 26); ctx.stroke();
      }
    }
    drawArrow(ctx, cx - 70, cy - 28, cx + 92, cy - 28, '#059669', 2.4, 8);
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
    drawGear(ctx, cx, cy - 6, 38 * p1, 10, t * 1.4, '#DBEAFE', '#1D4ED8');
    ctx.fillStyle = '#1E3A8A'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('核心主体', cx, cy - 2);
    // Two smaller ancillary helper gears sliding in from sides to assist
    const off = lerp(128, 72, p2);
    drawGear(ctx, cx - off, cy + 14, 21 * p1, 8, -t * 2.4, '#FEF3C7', '#D97706');
    drawGear(ctx, cx + off, cy - 26, 21 * p1, 8, -t * 2.4, '#FEF3C7', '#D97706');
    // Dotted support arrows from ancillary nodes feeding into core
    drawArrow(ctx, cx - off + 22, cy + 8, cx - 42, cy - 2, '#D97706', 1.8, 6);
    drawArrow(ctx, cx + off - 22, cy - 20, cx + 42, cy - 10, '#D97706', 1.8, 6);
    drawTag(ctx, cx - 96, cy - 66, 'ancilla 女仆辅助', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 96, cy + 36, '补充配角', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 38, '辅助次要补充', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'fringe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Woven central carpet / mainstream zone
    rrect(ctx, cx - 84, cy - 38, 168, 70, 6, '#EEF2FF', '#4F46E5', 2);
    ctx.fillStyle = '#3730A3'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('中心主流区', cx, cy + 2);
    // Swaying golden tassels (fimbria) lining both outer edges
    const sway = Math.sin(t * 9) * 4 * p2;
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      const ty = cy - 30 + i * 11;
      ctx.beginPath(); ctx.moveTo(cx - 84, ty); ctx.lineTo(cx - 84 - 24 * p2, ty + sway); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 84, ty); ctx.lineTo(cx + 84 + 24 * p2, ty - sway); ctx.stroke();
    }
    // Glowing outer border ring highlighting the fringe / adjacent zone
    ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]);
    rrect(ctx, cx - 118, cy - 52, 236, 98, 12, null, '#F59E0B', 2);
    ctx.setLineDash([]);
    // Small adjacent dots sitting right on the fringe
    for (const [fx, fy] of [[cx - 128, cy - 10], [cx + 128, cy + 12]]) {
      ctx.fillStyle = '#F59E0B'; ctx.beginPath(); ctx.arc(fx, fy, 6 * p2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 102, cy - 72, '流苏穗边', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 102, cy - 72, '边缘接壤', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '外围边缘接壤', '#B45309', p3, -0.05);
    ctx.restore();
  },

  'clandestine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark midnight backdrop curtain with a narrow illuminated keyhole/slit
    rrect(ctx, cx - 148, cy - 64, 296, 118, 12, '#0F172A', '#334155', 1.8);
    // Warm tiny lantern glow in center
    const g = ctx.createRadialGradient(cx, cy - 4, 4, cx, cy - 4, 72 * p1);
    g.addColorStop(0, 'rgba(251,191,36,0.32)'); g.addColorStop(1, 'rgba(15,23,42,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 4, 72 * p1, 0, Math.PI * 2); ctx.fill();
    // Two shadowy figures quietly meeting under cover
    drawPerson(ctx, cx - 64, cy + 12, 0.9 * p1, '#64748B', {});
    drawPerson(ctx, cx + 64, cy + 12, 0.9 * p1, '#64748B', {});
    // Secret envelope sliding quietly from left hand to right hand
    const ex = lerp(cx - 38, cx + 38, p2);
    rrect(ctx, ex - 16, cy - 6, 32, 20, 3, '#FEF3C7', '#F59E0B', 1.5);
    ctx.fillStyle = '#DC2626'; ctx.beginPath(); ctx.arc(ex, cy + 4, 3.5, 0, Math.PI * 2); ctx.fill();
    // "SHH" eye-avoidance dashed arc at top
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.arc(cx, cy - 10, 54, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 92, cy - 72, '避开耳目', '#1E293B', '#E2E8F0', 11);
    drawTag(ctx, cx + 92, cy - 72, '暗中接头', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 30, '暗中隐秘进行', '#F59E0B', p3, -0.06);
    ctx.restore();
  },

  'exquisite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Delicate blue-and-white porcelain vase on a velvet plinth
    rrect(ctx, cx - 44, cy + 36, 88, 12, 4, '#1E3A8A', '#172554', 1.4);
    ctx.fillStyle = '#F8FAFC'; ctx.strokeStyle = '#1D4ED8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 14, cy - 48); ctx.lineTo(cx + 14, cy - 48);
    ctx.quadraticCurveTo(cx + 10, cy - 28, cx + 28, cy - 10);
    ctx.quadraticCurveTo(cx + 36, cy + 16, cx + 18, cy + 36);
    ctx.lineTo(cx - 18, cy + 36); ctx.quadraticCurveTo(cx - 36, cy + 16, cx - 28, cy - 10);
    ctx.quadraticCurveTo(cx - 10, cy - 28, cx - 14, cy - 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Fine cobalt filigree lines emerging with p2
    ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 1.5;
    if (p2 > 0.15) {
      ctx.beginPath(); ctx.arc(cx, cy + 2, 14 * p2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 22 * p2, cy - 16); ctx.lineTo(cx + 22 * p2, cy - 16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 18 * p2, cy + 22); ctx.lineTo(cx + 18 * p2, cy + 22); ctx.stroke();
    }
    // Jeweler's loupe orbiting / inspecting the fine pattern
    const lx = cx + 44 - 24 * p2, ly = cy - 14;
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.4; ctx.fillStyle = 'rgba(219,234,254,0.35)';
    ctx.beginPath(); ctx.arc(lx, ly, 18 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crisp sparkles around the masterpiece
    for (const [sx, sy, i] of [[-58, -32, 0], [58, -36, 1], [-52, 18, 2], [62, 14, 3]]) {
      if (p2 > 0.3) drawSparkle(ctx, cx + sx, cy + sy, 6 * p2, '#3B82F6', t * 5 + i);
    }
    drawTag(ctx, cx - 98, cy - 68, '万里挑一', '#DBEAFE', '#1D4ED8', 11);
    drawTag(ctx, cx + 98, cy - 68, '精巧极致', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 26, '精致绝伦/剧烈', '#1D4ED8', p3, -0.05);
    ctx.restore();
  },

  'stitch'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Ground track
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy + 46); ctx.lineTo(cx + 145, cy + 46); ctx.stroke();
    // Runner stopping suddenly and clutching right ribcage
    const rx = lerp(cx - 88, cx - 14, Math.min(1, p1 * 1.2 + p2 * 0.25));
    drawPerson(ctx, rx, cy + 12, 1.05 * p1, '#334155', {});
    // Sharp silver sewing needle jabbing into the runner's side (literal needle -> side stitch pain)
    const nx = lerp(cx + 112, rx + 14, p2), ny = cy - 4;
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx + 58, ny - 18); ctx.stroke();
    // Thread trailing from needle eye
    ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(nx + 58, ny - 18); ctx.quadraticCurveTo(nx + 78, ny - 32, nx + 88, ny - 8); ctx.stroke();
    // Sharp red lightning pain spikes erupting at the rib on impact
    if (p2 > 0.6) {
      const sp = (p2 - 0.6) / 0.4;
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.4;
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3 + 0.3;
        ctx.beginPath(); ctx.moveTo(rx + 8 + Math.cos(a) * 6, ny + Math.sin(a) * 6);
        ctx.lineTo(rx + 8 + Math.cos(a) * (14 + 16 * sp), ny + Math.sin(a) * (14 + 16 * sp)); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 96, cy - 68, '跑步岔气', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 92, cy - 68, '如针猛刺', '#F1F5F9', '#334155', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 30, '肋部突然剧痛', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'avid'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Eager figure leaning sharply forward with magnetic pull lines toward books & gold
    const lean = lerp(cx - 102, cx - 54, p2);
    drawPerson(ctx, lean, cy + 12, 1.0 * p1, '#7C3AED', {});
    // Sparkling eager eyes / star rays from figure
    drawSparkle(ctx, lean + 14, cy - 22, 6 * p2, '#F59E0B', t * 7);
    // Top-right target: glowing stack of open books (avid reader)
    rrect(ctx, cx + 48, cy - 56, 74, 34, 5, '#EDE9FE', '#7C3AED', 1.8);
    ctx.fillStyle = '#5B21B6'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('热切求知', cx + 85, cy - 35);
    // Bottom-right target: glittering treasure chest (avid for wealth)
    rrect(ctx, cx + 48, cy + 4, 74, 36, 5, '#FEF3C7', '#D97706', 1.8);
    ctx.fillStyle = '#B45309'; ctx.fillText('贪婪逐利', cx + 85, cy + 26);
    // Strong magnetic arrows pulling eager figure toward both desires
    drawArrow(ctx, lean + 26, cy - 10, cx + 42, cy - 36, '#7C3AED', 2.2, 8);
    drawArrow(ctx, lean + 26, cy + 6, cx + 42, cy + 20, '#D97706', 2.2, 8);
    if (p2 > 0.4) {
      drawSparkle(ctx, cx + 132, cy - 42, 6 * p2, '#7C3AED', t * 6);
      drawSparkle(ctx, cx + 132, cy + 18, 6 * p2, '#F59E0B', -t * 6);
    }
    drawTag(ctx, cx - 96, cy - 68, 'av 渴望', '#EDE9FE', '#5B21B6', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 34, '急切渴望/贪婪', '#6D28D9', p3, -0.06);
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
    rrect(ctx, 0, -4, 46, 8, 3, '#92400E', '#451A03', 1.2);
    rrect(ctx, 36, -16, 16, 32, 4, '#78350F', '#451A03', 1.5);
    ctx.restore();
    rrect(ctx, gx - 24, gy + 26, 56, 10, 3, '#B45309', '#78350F', 1.2);
    // Authority command arrow flying right
    drawArrow(ctx, cx - 34, cy - 6, cx + 22, cy - 6, '#DC2626', 2.4, 8);
    // Defiant puffed-up figure (con-tum = swollen pride) on right blocking command with a red X shield
    const bounce = Math.sin(p2 * Math.PI * 3) * 3;
    drawPerson(ctx, cx + 92 + bounce, cy + 12, 1.05 * p1, '#1E293B', {});
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + 48, cy - 6, 22 * p2, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke();
    rrect(ctx, cx + 62, cy - 58, 62, 24, 8, '#FEE2E2', '#DC2626', 1.5);
    ctx.fillStyle = '#991B1B'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('绝不低头!', cx + 93, cy - 42);
    drawTag(ctx, cx - 88, cy - 68, '权威命令', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx - 4, cy + 34, '倔强拒不服从', '#B91C1C', p3, -0.06);
    ctx.restore();
  },

  'vignette'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Open vintage book page
    rrect(ctx, cx - 108, cy - 60, 216, 114, 10, '#FFFBEB', '#D97706', 1.8);
    // Soft oval vignette frame in center revealing a miniature vivid harbor sunset
    ctx.save();
    ctx.beginPath(); ctx.ellipse(cx, cy - 6, 72 * p1, 42 * p1, 0, 0, Math.PI * 2); ctx.clip();
    const sky = ctx.createLinearGradient(cx, cy - 48, cx, cy + 36);
    sky.addColorStop(0, '#FDE68A'); sky.addColorStop(0.55, '#FCA5A5'); sky.addColorStop(1, '#93C5FD');
    ctx.fillStyle = sky; ctx.fillRect(cx - 80, cy - 52, 160, 96);
    // Tiny sailboat gliding inside the vignette
    const bx = lerp(cx - 32, cx + 24, p2);
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.moveTo(bx, cy + 8); ctx.lineTo(bx, cy - 18); ctx.lineTo(bx + 18, cy + 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1E3A8A'; ctx.fillRect(bx - 12, cy + 8, 30, 6);
    ctx.restore();
    // Soft border + curling grapevine tendrils (vigne = vine) in the corners
    ctx.strokeStyle = '#15803D'; ctx.lineWidth = 2;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx.beginPath(); ctx.moveTo(cx + sx * 92, cy - 4 + sy * 44);
      ctx.quadraticCurveTo(cx + sx * 68, cy - 4 + sy * 48, cx + sx * 62 * p2, cy - 4 + sy * 28 * p2); ctx.stroke();
      ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.arc(cx + sx * 76, cy - 4 + sy * 40, 4 * p2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 108, cy - 76, 'vigne 藤蔓小画', '#DCFCE7', '#166534', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 34, '传神短文素描', '#15803D', p3, -0.06);
    ctx.restore();
  },

  'pointer'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: gleaming brass barometer / dial gauge with crimson needle swinging cleanly
    const gx = cx - 72, gy = cy - 4;
    ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(gx, gy, 44 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI * 0.8 + i * (Math.PI * 1.4 / 6);
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * 32, gy + Math.sin(a) * 32);
      ctx.lineTo(gx + Math.cos(a) * 40, gy + Math.sin(a) * 40); ctx.stroke();
    }
    const na = lerp(Math.PI * 0.9, Math.PI * 1.95, p2);
    ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(na) * 34, gy + Math.sin(na) * 34); ctx.stroke();
    ctx.fillStyle = '#B45309'; ctx.beginPath(); ctx.arc(gx, gy, 5, 0, Math.PI * 2); ctx.fill();
    // Right: mentor's glowing wooden signpost offering practical advice/hints
    const sx = cx + 76;
    ctx.strokeStyle = '#78350F'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(sx, cy + 44); ctx.lineTo(sx, cy - 38); ctx.stroke();
    rrect(ctx, sx - 44, cy - 34, 88 * p2, 24, 5, '#DBEAFE', '#1D4ED8', 1.6);
    if (p2 > 0.4) {
      ctx.fillStyle = '#1E40AF'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('实用忠告 →', sx, cy - 18);
    }
    drawLightbulb(ctx, sx + 38, cy - 52, 0.7 * p2, p2);
    drawTag(ctx, gx, cy - 68, '仪表指针', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, sx, cy - 72, '指点门道', '#DBEAFE', '#1D4ED8', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 32, '仪表指针/忠告', '#1D4ED8', p3, -0.05);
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
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#7C3AED'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(cx + ex, cy + ey, 18 * sc, 10 * sc, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Pupil staring straight at center person
      const ang = Math.atan2(-ey, -ex);
      ctx.fillStyle = '#DC2626';
      ctx.beginPath(); ctx.arc(cx + ex + Math.cos(ang) * 5, cy + ey + Math.sin(ang) * 3, 4.5 * sc, 0, Math.PI * 2); ctx.fill();
      // Dashed suspicion beam
      ctx.strokeStyle = 'rgba(124,58,237,0.3)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(cx + ex, cy + ey); ctx.lineTo(cx + glance, cy - 4); ctx.stroke(); ctx.setLineDash([]);
    }
    drawTag(ctx, cx - 102, cy - 72, 'para(偏)+noia(心智)', '#EDE9FE', '#5B21B6', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '草木皆兵多疑', '#6D28D9', p3, -0.06);
    ctx.restore();
  },

  'impugn'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Marble credibility pillar labeled "诚信/证词" on right
    const px = cx + 76;
    rrect(ctx, px - 34, cy - 44, 68, 86, 5, '#F8FAFC', '#475569', 2);
    rrect(ctx, px - 42, cy - 52, 84, 10, 3, '#CBD5E1', '#475569', 1.5);
    rrect(ctx, px - 42, cy + 40, 84, 10, 3, '#CBD5E1', '#475569', 1.5);
    ctx.fillStyle = '#1E293B'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('可信度', px, cy + 4);
    // Flying red fist projectile (im-pugn = strike at) launching from left to strike the pillar
    const fx = lerp(cx - 118, px - 44, p2);
    drawArrow(ctx, cx - 134, cy - 4, fx - 14, cy - 4, '#DC2626', 3, 9);
    ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#991B1B'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(fx, cy - 4, 16 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('?!', fx, cy);
    // Cracks radiating across the pillar on impact
    if (p2 > 0.72) {
      ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(px - 34, cy - 4); ctx.lineTo(px - 12, cy - 16); ctx.lineTo(px + 8, cy - 6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px - 34, cy - 4); ctx.lineTo(px - 8, cy + 14); ctx.lineTo(px + 16, cy + 20); ctx.stroke();
    }
    drawTag(ctx, cx - 92, cy - 68, 'im(向)+pugn(拳)', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 32, '出拳责难抨击', '#B91C1C', p3, -0.06);
    ctx.restore();
  },

  'spurn'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Proud figure on left kicking away an approaching gilded offer (spurnan = kick away)
    drawPerson(ctx, cx - 92, cy + 12, 1.0 * p1, '#1E293B', {});
    // Kicking boot swinging forward
    const kick = Math.sin(clamp01(p2 * 1.6) * Math.PI);
    ctx.save(); ctx.translate(cx - 78, cy + 22); ctx.rotate(-kick * 0.85);
    rrect(ctx, 0, -6, 32, 12, 4, '#334155', '#0F172A', 1.4);
    ctx.restore();
    // Gilded offer envelope/box kicked flying away in a high parabolic arc to the far right
    const ox = lerp(cx - 26, cx + 118, p2);
    const oy = lerp(cy + 14, cy - 28, p2) - Math.sin(p2 * Math.PI) * 34;
    ctx.save(); ctx.translate(ox, oy); ctx.rotate(p2 * 3.2);
    rrect(ctx, -22, -14, 44, 28, 5, '#FEF3C7', '#D97706', 1.8);
    ctx.fillStyle = '#B45309'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('丰厚邀约', 0, 4);
    ctx.restore();
    // Dashed kick trajectory arc
    ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(cx - 32, cy + 16); ctx.quadraticCurveTo(cx + 42, cy - 58, ox, oy); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 92, cy - 68, 'spurnan 脚踢', '#F1F5F9', '#334155', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 32, '轻蔑摒弃拒绝', '#DC2626', p3, -0.07);
    ctx.restore();
  },

  'daredevil'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Deep canyon cliffs on left & right with a thin steel tightrope stretched high above
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 56); ctx.lineTo(cx - 155, cy - 28); ctx.lineTo(cx - 102, cy - 28); ctx.lineTo(cx - 88, cy + 56); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 155, cy + 56); ctx.lineTo(cx + 155, cy - 28); ctx.lineTo(cx + 102, cy - 28); ctx.lineTo(cx + 88, cy + 56); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 102, cy - 26); ctx.lineTo(cx + 102, cy - 26); ctx.stroke();
    // Fearless tightrope walker striding across without harness, balancing a pole
    const wx = lerp(cx - 76, cx + 64, p2), tilt = Math.sin(t * 9) * 0.14;
    drawPerson(ctx, wx, cy - 42, 0.72 * p1, '#EA580C', {});
    ctx.save(); ctx.translate(wx, cy - 46); ctx.rotate(tilt);
    ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-36, 0); ctx.lineTo(36, 0); ctx.stroke();
    ctx.restore();
    // Cheeky little horned devil silhouette watching in disbelief down in the canyon
    ctx.fillStyle = '#DC2626';
    ctx.beginPath(); ctx.arc(cx, cy + 32, 12 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 9, cy + 23); ctx.lineTo(cx - 14, cy + 12); ctx.lineTo(cx - 3, cy + 20); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 9, cy + 23); ctx.lineTo(cx + 14, cy + 12); ctx.lineTo(cx + 3, cy + 20); ctx.fill();
    drawTag(ctx, cx - 106, cy - 72, 'dare + devil', '#FFEDD5', '#C2410C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 6, '大胆鲁莽不顾后果', '#DC2626', p3, -0.06);
    ctx.restore();
  },

  'rouse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: drowsy sleeping state fading out (crescent moon + Zzz)
    ctx.globalAlpha = 1 - p2 * 0.75;
    ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Z z z...', cx - 92, cy - 28);
    rrect(ctx, cx - 134, cy + 16, 84, 18, 8, '#E2E8F0', '#94A3B8', 1.5);
    ctx.globalAlpha = 1;
    // Ringing golden bell / dawn rays at top center rousing energy
    const shake = Math.sin(t * 36) * 0.22 * p2;
    ctx.save(); ctx.translate(cx, cy - 52); ctx.rotate(shake);
    ctx.fillStyle = '#F59E0B'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 16 * p1, Math.PI, 0); ctx.lineTo(20 * p1, 14); ctx.lineTo(-20 * p1, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Rising wide-awake figure leaping up with rallying flames/sparkles on right
    const ry = lerp(cy + 26, cy + 4, p2);
    drawPerson(ctx, cx + 76, ry, 1.0 * p1, '#EA580C', {});
    if (p2 > 0.25) {
      for (let i = 0; i < 4; i++) {
        const a = -Math.PI * 0.8 + i * 0.52;
        drawSparkle(ctx, cx + 76 + Math.cos(a) * 44, ry - 12 + Math.sin(a) * 34, 6 * p2, '#F97316', t * 6 + i);
      }
    }
    drawArrow(ctx, cx - 44, cy + 8, cx + 32, cy - 8, '#EA580C', 2.4, 8);
    drawTag(ctx, cx - 96, cy - 68, '沉睡蛰伏', '#F1F5F9', '#475569', 11);
    drawTag(ctx, cx + 88, cy - 68, '振奋激起', '#FFEDD5', '#C2410C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 2, cy + 32, '唤醒激起斗志', '#EA580C', p3, -0.05);
    ctx.restore();
  },

  'homily'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stern lecturer behind a tall pulpit on left
    rrect(ctx, cx - 128, cy + 4, 42, 44, 4, '#78350F', '#451A03', 1.6);
    drawPerson(ctx, cx - 107, cy - 12, 0.85 * p1, '#475569', {});
    // Endless cascading parchment scroll of tedious moral lines unrolling to the right
    const sw = 136 * p2;
    if (sw > 6) {
      rrect(ctx, cx - 72, cy - 52, sw, 68, 5, '#FEF3C7', '#B45309', 1.6);
      ctx.strokeStyle = '#92400E'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath(); ctx.moveTo(cx - 62, cy - 40 + i * 10); ctx.lineTo(cx - 62 + Math.max(0, sw - 22), cy - 40 + i * 10); ctx.stroke();
      }
    }
    // Bored sleepy listener on right with floating Zzz bubbles
    drawPerson(ctx, cx + 108, cy + 16, 0.9 * p1, '#64748B', {});
    if (p2 > 0.4) {
      ctx.fillStyle = '#64748B'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Zzz', cx + 124, cy - 26 - ((t * 28) % 16));
    }
    drawTag(ctx, cx - 98, cy - 72, '老调重弹', '#FEF3C7', '#92400E', 11);
    drawTag(ctx, cx + 104, cy - 68, '昏昏欲睡', '#F1F5F9', '#475569', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 32, '冗长乏味说教', '#92400E', p3, -0.05);
    ctx.restore();
  },

  'hale'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Divider for dual etymology: Adj (vigorous/healthy) vs Verb (haul/drag)
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 66); ctx.lineTo(cx, cy + 50); ctx.stroke(); ctx.setLineDash([]);
    // Left: hale elder lifting a heavy crate easily with a vibrant green vitality aura
    drawPerson(ctx, cx - 84, cy + 16, 0.92 * p1, '#059669', {});
    const liftY = lerp(cy + 12, cy - 44, p2);
    rrect(ctx, cx - 106, liftY, 44, 24, 4, '#D97706', '#92400E', 1.6);
    drawSparkle(ctx, cx - 50, liftY + 6, 6 * p2, '#10B981', t * 6);
    // Right: taut rope hauling a reluctant figure toward a courthouse column
    rrect(ctx, cx + 106, cy - 38, 36, 82, 4, '#E2E8F0', '#475569', 1.6);
    const hx = lerp(cx + 30, cx + 82, p2);
    drawPerson(ctx, hx, cy + 16, 0.85 * p1, '#DC2626', {});
    ctx.strokeStyle = '#92400E'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(hx + 12, cy + 6); ctx.lineTo(cx + 106, cy + 6); ctx.stroke();
    drawArrow(ctx, cx + 38, cy - 26, cx + 98, cy - 26, '#B45309', 2, 7);
    drawTag(ctx, cx - 84, cy - 68, '老当益壮', '#D1FAE5', '#065F46', 11);
    drawTag(ctx, cx + 84, cy - 68, '强行拖拉', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '健壮硬朗/拖拉', '#047857', p3, -0.05);
    ctx.restore();
  },

  'laudatory'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Honored book / trophy on velvet pedestal in center
    rrect(ctx, cx - 54, cy + 28, 108, 16, 5, '#7C3AED', '#4C1D95', 1.6);
    rrect(ctx, cx - 28, cy - 26, 56, 54, 6, '#FEF3C7', '#D97706', 2);
    ctx.fillStyle = '#B45309'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('佳作', cx, cy + 5);
    // Golden laurel wreath arcs blooming around the pedestal
    ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 56 * p1, Math.PI * 0.65, Math.PI * (0.65 + 0.7 * p2)); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 56 * p1, Math.PI * 0.35, Math.PI * (0.35 - 0.7 * p2), true); ctx.stroke();
    // Five glowing golden stars lighting up across the top
    for (let i = 0; i < 5; i++) {
      const sp = clamp01(p2 * 5 - i);
      if (sp <= 0) continue;
      drawSparkle(ctx, cx - 68 + i * 34, cy - 54, 9 * sp, '#F59E0B', i * 0.3);
    }
    // Floating praise tags from left and right
    drawTag(ctx, cx - 108, cy - 10, '盛赞!', '#FEF3C7', '#B45309', 11);
    drawTag(ctx, cx + 108, cy - 10, '绝佳!', '#FEF3C7', '#B45309', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 24, '充满赞扬褒奖', '#D97706', p3, -0.05);
    ctx.restore();
  },

  'prosecution'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Blueprint execution roadmap with 3 sequential milestone gates (pro-secut = follow through)
    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 6); ctx.lineTo(cx + 134, cy + 6); ctx.stroke();
    // Active blue execution beam advancing steadily through every gate
    const bx = lerp(cx - 134, cx + 128, p2);
    ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(cx - 134, cy + 6); ctx.lineTo(bx, cy + 6); ctx.stroke();
    const gates = [{ x: cx - 88, lbl: '立项' }, { x: cx, lbl: '推进' }, { x: cx + 88, lbl: '落地' }];
    for (let i = 0; i < gates.length; i++) {
      const done = bx >= gates[i].x - 4;
      rrect(ctx, gates[i].x - 28, cy - 34, 56, 26, 6, done ? '#DBEAFE' : '#F8FAFC', done ? '#2563EB' : '#94A3B8', 1.8);
      ctx.fillStyle = done ? '#1D4ED8' : '#64748B'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(gates[i].lbl, gates[i].x, cy - 17);
      ctx.fillStyle = done ? '#2563EB' : '#CBD5E1';
      ctx.beginPath(); ctx.arc(gates[i].x, cy + 6, 8 * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Leading arrow head
    drawArrow(ctx, Math.max(cx - 130, bx - 16), cy + 6, bx + 4, cy + 6, '#1D4ED8', 3, 9);
    drawTag(ctx, cx - 94, cy - 68, 'pro(前)+secut(跟)', '#DBEAFE', '#1D4ED8', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '一贯贯彻执行', '#1D4ED8', p3, -0.05);
    ctx.restore();
  },

  'expansive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Sweeping sunlit valley horizon revealed as two side curtains slide wide open
    rrect(ctx, cx - 142, cy - 56, 284, 98, 10, '#E0F2FE', '#0284C7', 1.8);
    // Distant mountains & bright sun
    ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(cx, cy - 30, 14 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 40); ctx.lineTo(cx - 64, cy - 12); ctx.lineTo(cx, cy + 16);
    ctx.lineTo(cx + 68, cy - 18); ctx.lineTo(cx + 140, cy + 40); ctx.closePath(); ctx.fill();
    // Sliding curtains pulling outward to edges
    const cw = Math.max(10, lerp(136, 16, p2));
    rrect(ctx, cx - 142, cy - 56, cw, 98, 6, '#1E3A8A', '#172554', 1.4);
    rrect(ctx, cx + 142 - cw, cy - 56, cw, 98, 6, '#1E3A8A', '#172554', 1.4);
    // Outward expansion arrows & warm open-armed talkative ripples
    drawArrow(ctx, cx - 22, cy - 68, cx - 118 * p2, cy - 68, '#0284C7', 2.2, 7);
    drawArrow(ctx, cx + 22, cy - 68, cx + 118 * p2, cy - 68, '#0284C7', 2.2, 7);
    drawPerson(ctx, cx, cy + 16, 0.85 * p1, '#0369A1', {});
    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = `rgba(2,132,199,${0.6 - i * 0.16})`; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy + 2, 18 + i * 16 * p2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    }
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '视野广阔/健谈', '#0369A1', p3, -0.05);
    ctx.restore();
  },

  'barbarous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: neat classical Greek temple columns (civilization)
    rrect(ctx, cx - 144, cy - 42, 72, 10, 2, '#E2E8F0', '#475569', 1.5);
    rrect(ctx, cx - 144, cy + 34, 72, 10, 2, '#E2E8F0', '#475569', 1.5);
    for (const x of [-134, -108, -84]) rrect(ctx, x, cy - 32, 12, 66, 2, '#F8FAFC', '#64748B', 1.4);
    // Boundary wall
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 48, cy - 62); ctx.lineTo(cx - 48, cy + 50); ctx.stroke(); ctx.setLineDash([]);
    // Right: rough spiked wooden club swinging + jagged "BAR-BAR!" bursts
    const swing = Math.sin(p2 * Math.PI * 3) * 0.45;
    ctx.save(); ctx.translate(cx + 38, cy + 24); ctx.rotate(-0.6 + swing);
    ctx.fillStyle = '#78350F'; ctx.strokeStyle = '#451A03'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-14, -56); ctx.lineTo(14, -56); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Spikes on club
    ctx.fillStyle = '#DC2626';
    for (const sy of [-46, -32]) { ctx.beginPath(); ctx.arc(-14, sy, 4, 0, Math.PI * 2); ctx.arc(14, sy, 4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    // Jagged chaotic "BAR-BAR!" speech burst
    const sc = 0.6 + 0.4 * p2;
    rrect(ctx, cx + 62, cy - 46, 78 * sc, 30, 4, '#FEE2E2', '#B91C1C', 1.8);
    ctx.fillStyle = '#991B1B'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('BAR-BAR!', cx + 101, cy - 27);
    drawTag(ctx, cx - 108, cy - 68, '城邦文明', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 88, cy - 68, '蛮荒凶残', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx + 18, cy + 32, '野蛮未开化', '#B91C1C', p3, -0.07);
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
    rrect(ctx, cx - 88, cy - 58, 176, 38, 8, solid > 0.3 ? '#DBEAFE' : '#F8FAFC', solid > 0.3 ? '#1D4ED8' : '#94A3B8', 2);
    ctx.setLineDash([]); ctx.restore();
    ctx.fillStyle = solid > 0.3 ? '#1E3A8A' : '#64748B'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(solid > 0.5 ? '已证实论断 ✓' : '待证实猜想 ?', cx, cy - 35);
    // Three solid stone evidence pillars sliding up from below (sub-stant = stand underneath)
    const labels = ['数据', '物证', '记录'];
    for (let i = 0; i < 3; i++) {
      const f = clamp01(p2 * 1.4 - i * 0.18);
      const px = cx - 64 + i * 64, py = lerp(cy + 62, cy - 18, f);
      rrect(ctx, px - 22, py, 44, 62, 5, '#0F766E', '#115E59', 1.6);
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(labels[i], px, py + 34);
    }
    if (solid > 0.4) drawSparkle(ctx, cx + 98, cy - 52, 8 * solid, '#2563EB', t * 5);
    drawTag(ctx, cx - 102, cy - 76, 'sub(下)+stant(立)', '#CCFBF1', '#0F766E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 28, '实体证据证实', '#1D4ED8', p3, -0.05);
    ctx.restore();
  },

  'amicable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Low garden fence in center that softens as two neighbors step closer and shake hands
    rrect(ctx, cx - 4, cy + 4, 8, 42, 2, '#D97706', '#92400E', 1.2);
    const dist = lerp(96, 36, p2);
    drawPerson(ctx, cx - dist, cy + 12, 0.95 * p1, '#0284C7', {});
    drawPerson(ctx, cx + dist, cy + 12, 0.95 * p1, '#059669', {});
    // Clasped handshake glow in center when close
    if (p2 > 0.45) {
      const g = (p2 - 0.45) / 0.55;
      ctx.fillStyle = `rgba(251,191,36,${0.45 * g})`;
      ctx.beginPath(); ctx.arc(cx, cy + 2, 22 * g, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 18, cy + 2); ctx.lineTo(cx + 18, cy + 2); ctx.stroke();
      // Rising olive branch / warm smile badge
      rrect(ctx, cx - 44, cy - 56, 88, 28, 14, '#DCFCE7', '#16A34A', 1.6);
      ctx.fillStyle = '#15803D'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('和平协议 ♥', cx, cy - 38);
      drawSparkle(ctx, cx - 58, cy - 44, 6 * g, '#10B981', t * 5);
      drawSparkle(ctx, cx + 58, cy - 44, 6 * g, '#10B981', -t * 5);
    }
    drawTag(ctx, cx - 104, cy - 68, 'amic 朋友', '#DBEAFE', '#1D4ED8', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '友善平和相处', '#059669', p3, -0.05);
    ctx.restore();
  },

  'submerge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Wooden footbridge & small yellow submarine sinking beneath rising water
    const subY = lerp(cy - 34, cy + 22, p2);
    // Submarine body
    rrect(ctx, cx - 34, subY - 12, 68, 24, 12, '#F59E0B', '#B45309', 1.8);
    rrect(ctx, cx - 10, subY - 24, 20, 14, 3, '#F59E0B', '#B45309', 1.5);
    ctx.fillStyle = '#E0F2FE';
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
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(cx - 20 + i * 11, by, 3.5, 0, Math.PI * 2); ctx.stroke();
      }
    }
    drawArrow(ctx, cx + 96, cy - 44, cx + 96, cy + 24 * p2, '#0284C7', 2.4, 8);
    drawTag(ctx, cx - 96, cy - 68, 'sub(下)+merg(沉)', '#E0F2FE', '#0369A1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 42, '沉入水下淹没', '#0369A1', p3, -0.05);
    ctx.restore();
  },

  'censor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Document sheet in center with text lines
    rrect(ctx, cx - 78, cy - 58, 156, 108, 7, '#FFFFFF', '#475569', 2);
    const rows = [
      { y: -36, redact: false }, { y: -16, redact: true },
      { y: 4, redact: false }, { y: 24, redact: true }
    ];
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 58, cy + r.y); ctx.lineTo(cx + 58, cy + r.y); ctx.stroke();
      // Bold black redaction bar sweeping across sensitive lines
      if (r.redact) {
        const bw = 120 * clamp01(p2 * 1.8 - (i === 1 ? 0 : 0.45));
        if (bw > 2) rrect(ctx, cx - 60, cy + r.y - 7, bw, 14, 2, '#0F172A', null, 0);
      }
    }
    // Scanning red-handled marker pen moving across the redacted rows
    const penRow = p2 < 0.5 ? -16 : 24;
    const penX = lerp(cx - 60, cx + 60, (p2 * 2) % 1);
    if (p2 > 0.05 && p2 < 0.98) {
      ctx.save(); ctx.translate(penX, cy + penRow); ctx.rotate(-0.6);
      rrect(ctx, 0, -5, 42, 10, 3, '#DC2626', '#7F1D1D', 1.4);
      ctx.restore();
    }
    drawTag(ctx, cx - 108, cy - 72, '审查核验', '#F1F5F9', '#334155', 11);
    drawTag(ctx, cx + 108, cy - 72, '涂黑删减', '#0F172A', '#F8FAFC', 11);
    if (p3 > 0) drawStamp(ctx, cx + 44, cy + 30, '审查删改禁播', '#DC2626', p3, -0.08);
    ctx.restore();
  },

  'hearten'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Weary figure on left transitioning from grey slump to rosy energized stance on right
    drawPerson(ctx, cx - 86, cy + 18, 0.9 * p1, '#94A3B8', {});
    // Warm glowing golden-red heart descending/beaming courage into the traveler
    const hx = lerp(cx - 86, cx + 76, p2), hy = cy - 38;
    const g = ctx.createRadialGradient(hx, hy, 4, hx, hy, 44 * p2);
    g.addColorStop(0, 'rgba(244,63,94,0.38)'); g.addColorStop(1, 'rgba(244,63,94,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hx, hy, 44 * p2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F43F5E'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('♥', hx, hy + 8);
    // Energized uplifted figure on right
    const lift = 10 * p2;
    drawPerson(ctx, cx + 76, cy + 16 - lift, 1.0 * p1, '#E11D48', {});
    if (p2 > 0.35) {
      drawSparkle(ctx, cx + 42, cy - 26, 7 * p2, '#F59E0B', t * 6);
      drawSparkle(ctx, cx + 112, cy - 22, 7 * p2, '#F43F5E', -t * 6);
    }
    drawArrow(ctx, cx - 52, cy + 6, cx + 38, cy + 6, '#F43F5E', 2.4, 8);
    drawTag(ctx, cx - 88, cy - 68, '疲惫低落', '#F1F5F9', '#64748B', 11);
    drawTag(ctx, cx + 88, cy - 68, '重燃心气', '#FFE4E6', '#BE123C', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 32, '注入勇气鼓舞', '#E11D48', p3, -0.05);
    ctx.restore();
  },

  'fail-safe'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Vertical elevator guide rails
    rrect(ctx, cx - 58, cy - 68, 8, 122, 2, '#94A3B8', '#475569', 1.2);
    rrect(ctx, cx + 50, cy - 68, 8, 122, 2, '#94A3B8', '#475569', 1.2);
    // Top cable snaps at p2 > 0.35
    const snapped = p2 > 0.35;
    ctx.strokeStyle = snapped ? '#DC2626' : '#334155'; ctx.lineWidth = 3;
    if (!snapped) {
      ctx.beginPath(); ctx.moveTo(cx, cy - 72); ctx.lineTo(cx, cy - 26); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.moveTo(cx, cy - 72); ctx.lineTo(cx - 6, cy - 52); ctx.stroke();
      drawSparkle(ctx, cx, cy - 48, 8, '#EF4444', t * 10);
    }
    // Elevator cab drops slightly on snap, then immediately locks steady!
    const drop = snapped ? 14 * Math.min(1, (p2 - 0.35) * 4) : 0;
    const cabY = cy - 26 + drop;
    rrect(ctx, cx - 36, cabY, 72, 54, 6, snapped ? '#DCFCE7' : '#EFF6FF', snapped ? '#16A34A' : '#2563EB', 2);
    // Side fail-safe spring brake clamps engaging onto rails on snap
    const clamp = snapped ? 14 : 0;
    rrect(ctx, cx - 36 - clamp, cabY + 18, 14, 16, 3, '#16A34A', '#14532D', 1.4);
    rrect(ctx, cx + 22 + clamp, cabY + 18, 14, 16, 3, '#16A34A', '#14532D', 1.4);
    ctx.fillStyle = snapped ? '#15803D' : '#1E40AF'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(snapped ? '自动锁死 ✓' : '正常运行', cx, cabY + 31);
    drawTag(ctx, cx - 108, cy - 54, '缆绳故障', '#FEE2E2', '#B91C1C', 11);
    drawTag(ctx, cx + 108, cy - 54, '兜底制动', '#DCFCE7', '#15803D', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '故障自锁万无一失', '#15803D', p3, -0.05);
    ctx.restore();
  },

  'hierarchical'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // 3-tier pyramid org hierarchy assembling strictly top-to-bottom
    const tiers = [
      { y: cy - 54, xs: [0], bg: '#FEF3C7', bd: '#D97706', lbl: '顶层' },
      { y: cy - 10, xs: [-58, 58], bg: '#DBEAFE', bd: '#2563EB', lbl: '中层' },
      { y: cy + 34, xs: [-106, -36, 36, 106], bg: '#F1F5F9', bd: '#64748B', lbl: '基层' }
    ];
    // Connecting lines first
    if (p2 > 0.15) {
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.8;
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
    drawTag(ctx, cx - 108, cy - 66, '层层管辖', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 68, cy - 52, '金字塔等级制', '#1D4ED8', p3, -0.06);
    ctx.restore();
  },

  'simpleton'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Goofy figure on left with a mostly empty head-bubble containing one tiny lone spinning gear
    drawPerson(ctx, cx - 76, cy + 16, 0.95 * p1, '#6366F1', {});
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx - 76, cy - 44, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawGear(ctx, cx - 76, cy - 44, 10 * p1, 6, t * 2, '#E0E7FF', '#6366F1');
    // Foolish trade: handing over a gleaming gold coin in exchange for a worthless painted rock
    const gx = lerp(cx - 42, cx + 76, p2);
    const rx = lerp(cx + 76, cx - 42, p2);
    // Gold coin going away to sly trickster on right
    ctx.fillStyle = '#FBBF24'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(gx, cy - 12, 11 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#92400E'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$', gx, cy - 8);
    // Worthless grey rock coming back
    ctx.fillStyle = '#94A3B8'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(rx, cy + 20, 14 * p1, 9 * p1, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx + 96, cy + 16, 0.9 * p1, '#475569', {});
    drawTag(ctx, cx - 112, cy - 72, '头脑简单', '#E0E7FF', '#4338CA', 11);
    drawTag(ctx, cx + 96, cy - 68, '轻松被骗', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx + 12, cy - 44, '缺乏常识笨蛋', '#4338CA', p3, -0.06);
    ctx.restore();
  },

  'scrupulous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: etymology—a tiny sharp pebble (scrupulus) spotted under a magnifying glass
    const sx = cx - 84, sy = cy + 8;
    ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#92400E'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(sx, sy + 16, 38 * p1, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Tiny sharp pebble inside the sandal
    ctx.fillStyle = '#DC2626';
    ctx.beginPath(); ctx.moveTo(sx - 4, sy + 18); ctx.lineTo(sx + 2, sy + 9); ctx.lineTo(sx + 7, sy + 18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx + 2, sy + 14, 16 * p1, 0, Math.PI * 2); ctx.stroke();
    // Right: precision ethical balance scale settling to dead-level horizontal perfection
    const bx = cx + 68, by = cy - 6;
    ctx.strokeStyle = '#0F766E'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(bx, by + 44); ctx.lineTo(bx, by - 26); ctx.stroke();
    const tilt = lerp(0.32, 0, p2);
    ctx.save(); ctx.translate(bx, by - 22); ctx.rotate(tilt);
    ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(48, 0); ctx.stroke();
    for (const d of [-44, 44]) {
      ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d, 22); ctx.stroke();
      ctx.fillStyle = '#CCFBF1'; ctx.beginPath(); ctx.arc(d, 22, 12, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    if (p2 > 0.8) drawSparkle(ctx, bx, by - 36, 7, '#10B981', t * 5);
    drawTag(ctx, sx, cy - 68, '鞋中砾石不安', '#FEE2E2', '#991B1B', 11);
    drawTag(ctx, bx, cy - 68, '分毫不差正直', '#CCFBF1', '#0F766E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '一丝不苟正直', '#0F766E', p3, -0.05);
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
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('☠', vx, vy + 2);
    // Creeping toxic fume clouds drifting right toward a healthy leaf
    for (let i = 0; i < 5; i++) {
      const f = clamp01(p2 * 1.3 - i * 0.1);
      const fx = lerp(vx + 16, cx + 48, f), fy = cy - 26 + Math.sin(t * 6 + i * 1.5) * 14;
      ctx.fillStyle = `rgba(147,51,234,${0.28 * f})`;
      ctx.beginPath(); ctx.arc(fx, fy, 12 + (i % 2) * 6, 0, Math.PI * 2); ctx.fill();
    }
    // Right: healthy green leaf gradually withering and turning sickly purple-grey
    const lx = cx + 82, ly = cy + 4;
    ctx.fillStyle = p2 > 0.55 ? '#94A3B8' : '#22C55E';
    ctx.strokeStyle = p2 > 0.55 ? '#6B21A8' : '#15803D'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(lx, ly, 34 * p1, 20 * p1, -0.35 + 0.3 * p2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Eroding "DELETE" bite marks on leaf
    if (p2 > 0.45) {
      drawCross(ctx, lx, ly, 16 * (p2 - 0.45) * 1.8, '#9333EA', 2.4);
    }
    drawTag(ctx, vx, cy - 68, 'dele 损毁删除', '#F3E8FF', '#6B21A8', 11);
    drawTag(ctx, lx, cy - 68, '健康受损', '#FEE2E2', '#991B1B', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 34, '有害侵蚀健康', '#7E22CE', p3, -0.06);
    ctx.restore();
  },

  'irreducible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Unbreakable diamond-hard prime fraction 7 / 11 glowing in the center
    const coreR = 34 * p1;
    ctx.fillStyle = '#DBEAFE'; ctx.strokeStyle = '#1D4ED8'; ctx.lineWidth = 2.6;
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
    rrect(ctx, cx - jOff - 28, cy - 30, 28, 48, 4, '#64748B', '#334155', 1.8);
    rrect(ctx, cx + jOff, cy - 30, 28, 48, 4, '#64748B', '#334155', 1.8);
    // Sparks when jaws bounce off
    if (press > 0.75) {
      drawSparkle(ctx, cx - 44, cy - 18, 7, '#F59E0B', t * 10);
      drawSparkle(ctx, cx + 44, cy + 6, 7, '#F59E0B', -t * 10);
    }
    drawTag(ctx, cx - 98, cy - 68, 'ir(不)+reduce(约简)', '#DBEAFE', '#1D4ED8', 11);
    drawTag(ctx, cx + 98, cy - 68, '最简原子核', '#FEF3C7', '#92400E', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '不可约分拆解', '#1D4ED8', p3, -0.05);
    ctx.restore();
  }
});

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
    drawSparkle(ctx, cx, cy - 58, 18, '#f59e0b', t * 1.5);
    // Three believers linked by golden luminous threads
    [-85, 0, 85].forEach(dx => {
      drawPerson(ctx, cx + dx, cy + 30, 0.82, '#4f46e5');
      ctx.save(); ctx.strokeStyle = 'rgba(245,158,11,0.75)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + dx, cy - 6);
      ctx.lineTo(lerp(cx + dx, cx, link), lerp(cy - 6, cy - 42, link)); ctx.stroke(); ctx.restore();
    });
    drawTag(ctx, cx - 108, cy - 58, 're+lig(重新连结)', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 52, '宗教 · 虔诚信仰', '#d97706', p3);
  },

  // 502. farce: serious theater mask stuffed with goofy clown hat & laughing "HA!"
  'farce'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.25, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Stage curtain top
    rrect(ctx, cx - 140, cy - 76, 280, 18, 6, '#dc2626');
    // Goofy jester cap popping onto serious drama mask
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy + 6, 44, 52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Silly wide laughing mouth + jester bells
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath(); ctx.moveTo(cx - 38, cy - 36); ctx.lineTo(cx - 58, cy - 70 * pop); ctx.lineTo(cx - 10, cy - 46); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.moveTo(cx + 38, cy - 36); ctx.lineTo(cx + 58, cy - 70 * pop); ctx.lineTo(cx + 10, cy - 46); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx, cy + 12, 22 * pop, 0.1, Math.PI - 0.1); ctx.stroke();
    ctx.fillStyle = '#dc2626'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    if (pop > 0.4) { ctx.fillText('HA!', cx - 95, cy - 10 + Math.sin(t * 10) * 6); ctx.fillText('HA!', cx + 95, cy + 8 - Math.sin(t * 10) * 6); }
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 52, '滑稽戏 · 闹剧', '#d97706', p3);
  },

  // 503. camaraderie: two comrades clinking arms under tent roof with warm heart
  'camaraderie'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const join = easeInOut(seg(t, 0.2, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Barracks / tent outline
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 110, cy + 44); ctx.lineTo(cx - 110, cy - 22); ctx.lineTo(cx, cy - 78); ctx.lineTo(cx + 110, cy - 22); ctx.lineTo(cx + 110, cy + 44); ctx.stroke();
    // Two friends moving shoulder-to-shoulder
    const d = lerp(64, 24, join);
    drawPerson(ctx, cx - d, cy + 14, 1.0, '#2563eb', { rightArm: -0.2 });
    drawPerson(ctx, cx + d, cy + 14, 1.0, '#059669', { leftArm: -0.2 });
    // Warm golden glow between them
    if (join > 0.5) drawSparkle(ctx, cx, cy - 36, 16 * seg(join, 0.5, 1), '#f59e0b', t * 3);
    drawTag(ctx, cx - 102, cy - 60, '同住一室(camera)', '#d97706', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 58, '深厚友情', '#059669', p3);
  },

  // 504. ponderous: massive 10-ton iron weight denting the floor + sluggish snail pace
  'ponderous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const drop = easeInOut(seg(t, 0.2, 0.62)), p3 = easeBack(seg(t, 0.72, 0.92));
    const dent = drop * 16;
    // Sagging floor beam
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 36); ctx.quadraticCurveTo(cx, cy + 36 + dent * 2, cx + 150, cy + 36); ctx.stroke();
    // Giant iron weight trapezoid
    const wy = lerp(cy - 68, cy - 12 + dent, drop);
    ctx.fillStyle = '#334155'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 46, wy + 44); ctx.lineTo(cx - 32, wy - 18); ctx.lineTo(cx + 32, wy - 18); ctx.lineTo(cx + 46, wy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, wy - 24, 12, Math.PI, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '800 16px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('10 TON', cx, wy + 20);
    drawTag(ctx, cx - 110, cy - 48, 'pond(重量)', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 100, cy - 52, '沉重 · 沉闷乏味', '#475569', p3);
  },

  // 505. predecessor: earlier figure stepping off office podium, successor stepping on
  'predecessor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const step = easeInOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Office podium in center
    rrect(ctx, cx - 44, cy + 8, 88, 36, 8, '#e2e8f0', '#475569', 2.5);
    ctx.fillStyle = '#334155'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('职位 / 席位', cx, cy + 30);
    // Predecessor stepping ahead/off to the right (fading slightly)
    const px = lerp(cx, cx + 108, step);
    ctx.save(); ctx.globalAlpha = lerp(1, 0.55, step);
    drawPerson(ctx, px, cy - 26, 0.95, '#4f46e5');
    ctx.restore();
    // Successor arriving from left
    const nx = lerp(cx - 112, cx, step);
    drawPerson(ctx, nx, cy - 26, 0.95, '#059669');
    drawTag(ctx, px, cy - 72, '前任 (pre+de+cess)', '#4f46e5', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx - 88, cy - 68, '前任 · 先辈', '#4f46e5', p3);
  },

  // 506. vehement: fiery emotions bursting straight through a cracked calm dam
  'vehement'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const burst = easeOut(seg(t, 0.26, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Cracked gray dam wall splitting open
    rrect(ctx, cx - 18, cy - 52 - burst * 20, 18, 44, 4, '#64748b');
    rrect(ctx, cx - 18, cy + 8 + burst * 20, 18, 44, 4, '#64748b');
    // Fiery red/orange surge roaring rightward
    const len = lerp(40, 145, burst);
    const g = ctx.createLinearGradient(cx - 130, cy, cx + len, cy);
    g.addColorStop(0, '#f59e0b'); g.addColorStop(1, '#dc2626');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(cx - 125, cy - 18); ctx.lineTo(cx + len, cy - 36 * burst - 6); ctx.lineTo(cx + len + 18, cy); ctx.lineTo(cx + len, cy + 36 * burst + 6); ctx.lineTo(cx - 125, cy + 18); ctx.closePath(); ctx.fill();
    drawTag(ctx, cx - 95, cy - 52, '冲破理智堤坝', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 60, '激烈 · 情绪强烈', '#dc2626', p3);
  },

  // 507. watershed: mountain ridge splitting rain into two diverging rivers
  'watershed'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.58;
    const flow = easeOut(seg(t, 0.2, 0.75)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Mountain ridge peak
    ctx.fillStyle = '#94a3b8'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy + 44); ctx.lineTo(cx, cy - 56); ctx.lineTo(cx + 120, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Raindrop hitting exact peak
    ctx.fillStyle = '#0284c7';
    const ry = lerp(cy - 98, cy - 62, (t * 3) % 1);
    ctx.beginPath(); ctx.arc(cx, ry, 5, 0, Math.PI * 2); ctx.fill();
    // Diverging left & right rivers
    ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 2, cy - 52); ctx.lineTo(lerp(cx, cx - 145, flow), lerp(cy - 52, cy + 42, flow)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 2, cy - 52); ctx.lineTo(lerp(cx, cx + 145, flow), lerp(cy - 52, cy + 42, flow)); ctx.stroke();
    drawTag(ctx, cx - 115, cy - 18, '命运分支 A', '#0284c7', '#fff', 11);
    drawTag(ctx, cx + 115, cy - 18, '命运分支 B', '#059669', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 76, '分水岭 · 重要关头', '#059669', p3);
  },

  // 508. narcissism: figure gazing into pond reflection blooming into narcissus flower
  'narcissism'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const gaze = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Pond water ellipse
    ctx.fillStyle = '#bae6fd'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx + 25, cy + 36, 98, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Person leaning over water staring at reflection
    drawPerson(ctx, cx - 64, cy - 4, 0.95, '#7c3aed');
    // Reflected smiling face inside pond
    ctx.fillStyle = 'rgba(124,58,237,0.35)';
    ctx.beginPath(); ctx.arc(cx + 18, cy + 36, 16, 0, Math.PI * 2); ctx.fill();
    // Narcissus flower blooming at edge
    const fx = cx + 106, fy = cy - 10;
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(fx, cy + 28); ctx.lineTo(fx, fy); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(fx + Math.cos(a) * 12 * gaze, fy + Math.sin(a) * 12 * gaze, 7 * gaze, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(fx, fy, 7 * gaze, 0, Math.PI * 2); ctx.fill();
    if (p3 > 0.05) drawStamp(ctx, cx + 18, cy - 64, '水仙神话 · 自恋', '#7c3aed', p3);
  },

  // 509. undergird: strong golden girders & hull cables bracing boat from underneath
  'undergird'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const brace = easeOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Ship hull / structure above
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 115, cy - 24); ctx.lineTo(cx + 115, cy - 24); ctx.lineTo(cx + 85, cy + 16); ctx.lineTo(cx - 85, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Thick golden support bands wrapping UNDER the hull
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    [-55, 0, 55].forEach(dx => {
      const yStart = lerp(cy + 74, cy + 20, brace);
      ctx.beginPath(); ctx.moveTo(cx + dx, yStart + 34); ctx.lineTo(cx + dx, yStart); ctx.stroke();
    });
    rrect(ctx, cx - 95, lerp(cy + 68, cy + 16, brace), 190, 14, 7, '#f59e0b', '#92400e', 2);
    drawTag(ctx, cx - 96, cy - 52, 'under(底部)+gird(箍紧)', '#059669', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 56, '加固底部 · 巩固', '#d97706', p3);
  },

  // 510. seduce: straight green road vs glowing pink lure curving walker off-path
  'seduce'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const drift = easeInOut(seg(t, 0.22, 0.75)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Straight green path
    ctx.strokeStyle = '#10b981'; ctx.lineWidth = 6; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 28); ctx.lineTo(cx + 135, cy + 28); ctx.stroke();
    ctx.setLineDash([]);
    // Curving pink temptation path upward
    ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx - 60, cy + 28); ctx.quadraticCurveTo(cx + 10, cy + 20, cx + 95, cy - 42); ctx.stroke();
    drawSparkle(ctx, cx + 108, cy - 48, 16, '#ec4899', t * 4);
    // Person lured off straight road
    const px = lerp(cx - 110, cx + 68, drift);
    const py = drift < 0.35 ? cy + 8 : lerp(cy + 8, cy - 44, (drift - 0.35) / 0.65);
    drawPerson(ctx, px, py, 0.85, '#db2777');
    drawTag(ctx, cx - 108, cy - 48, 'se(离开)+duce(引)', '#ec4899', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 78, cy + 52, '引诱 · 误入歧途', '#ec4899', p3);
  },

  // 511. waylay: figure jumping out from roadside bush to ambush passing traveler
  'waylay'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const walk = easeInOut(seg(t, 0.12, 0.55)), jump = easeBack(seg(t, 0.45, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Road
    rrect(ctx, cx - 155, cy + 24, 310, 14, 7, '#cbd5e1');
    // Traveler walking right
    drawPerson(ctx, lerp(cx - 125, cx - 15, walk), cy - 4, 0.95, '#3b82f6');
    // Ambush figure leaping out of green bush on right
    const bx = cx + 62;
    drawPerson(ctx, lerp(bx + 12, cx + 28, jump), lerp(cy - 6, cy - 22, jump), 0.95, '#dc2626', { leftArm: -0.9 });
    // Bush foreground
    ctx.fillStyle = '#16a34a';
    ctx.beginPath(); ctx.arc(bx, cy + 16, 26, 0, Math.PI * 2); ctx.arc(bx + 26, cy + 20, 22, 0, Math.PI * 2); ctx.arc(bx - 22, cy + 22, 18, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 95, cy - 58, 'way(路)+lay(埋伏)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 60, '埋伏 · 伏击', '#dc2626', p3);
  },

  // 512. magnitude: tiny dot expanding into colossal planetary scale + seismic rings
  'magnitude'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const grow = easeOut(seg(t, 0.18, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Tiny reference dot on left
    ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(cx - 120, cy + 24, 6, 0, Math.PI * 2); ctx.fill();
    drawArrow(ctx, cx - 104, cy + 24, cx - 54, cy + 10, '#4f46e5', 3.5, 10);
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
    if (p3 > 0.05) drawStamp(ctx, cx - 95, cy - 56, '巨大 · 重大震级', '#4f46e5', p3);
  },

  // 513. glut: warehouse/funnel overflowing with falling crates piling out the top
  'glut'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const pile = easeOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Container box
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 64, cy - 34); ctx.lineTo(cx - 64, cy + 44); ctx.lineTo(cx + 64, cy + 44); ctx.lineTo(cx + 64, cy - 34); ctx.stroke();
    // Overstuffed crates spilling over the rim
    const boxes = [[-42,20],[0,20],[42,20],[-32,-8],[12,-8],[44,-14],[-18,-36],[24,-38],[0,-62],[-58,-54],[66,-50]];
    const count = Math.floor(pile * boxes.length);
    for (let i = 0; i < count; i++) {
      const [bx, by] = boxes[i];
      rrect(ctx, cx + bx - 16, cy + by - 12, 32, 24, 5, i > 7 ? '#ef4444' : '#f59e0b', '#78350f', 2);
    }
    drawTag(ctx, cx - 115, cy - 32, '塞爆 150%', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 106, cy - 48, '过量 · 供过于求', '#dc2626', p3);
  },

  // 514. disciple: mentor holding glowing lamp leading 3 faithful followers in step
  'disciple'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const march = easeInOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    const shift = lerp(-36, 26, march);
    // Mentor on right holding light
    drawPerson(ctx, cx + 78 + shift * 0.5, cy + 8, 1.08, '#4f46e5', { rightArm: -1.1 });
    drawLightbulb(ctx, cx + 102 + shift * 0.5, cy - 28, 0.75, 1);
    // 3 disciples following closely behind
    [-95, -45, 5].forEach((dx, i) => {
      const bob = Math.sin(t * 14 + i) * 3;
      drawPerson(ctx, cx + dx + shift, cy + 16 + bob, 0.85, '#059669');
    });
    drawTag(ctx, cx - 96, cy - 56, '紧随导师求学', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 75, cy - 64, '门徒 · 追随者', '#4f46e5', p3);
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
    ctx.strokeStyle = sync > 0.85 ? '#10b981' : '#f97316'; ctx.lineWidth = 4;
    ctx.beginPath();
    const phaseOff = lerp(2.2, 0, sync), freq = lerp(0.075, 0.045, sync);
    for (let x = -145; x <= 145; x += 4) {
      const y = Math.sin(x * freq + t * 5 + phaseOff) * 34;
      if (x === -145) ctx.moveTo(cx + x, cy + y); else ctx.lineTo(cx + x, cy + y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 102, cy - 64, 'at+tune(调音合拍)', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 94, cy - 60, '使协调 · 使和谐', '#059669', p3);
  },

  // 516. apprehensive: nervous person looking up at looming dark storm cloud ahead
  'apprehensive'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const loom = easeInOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    const shake = Math.sin(t * 28) * 2.5 * loom;
    // Looming storm cloud on upper right
    const clX = lerp(cx + 115, cx + 52, loom), clY = cy - 48;
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.arc(clX - 20, clY, 22, 0, Math.PI * 2); ctx.arc(clX + 8, clY - 10, 26, 0, Math.PI * 2); ctx.arc(clX + 34, clY + 2, 20, 0, Math.PI * 2); ctx.fill();
    // Sweating apprehensive person on left
    drawPerson(ctx, cx - 64 + shake, cy + 16, 1.05, '#4f46e5', { leftArm: -0.9, rightArm: -0.9 });
    // Sweat drop
    ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(cx - 42, cy - 22 + (t * 25) % 12, 4, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 88, cy - 64, '提前担忧坏事', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 44, '忐忑害怕 · 知晓', '#4f46e5', p3);
  },

  // 517. accommodate: puzzle block reshaping smoothly to fit guest slot warmly
  'accommodate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fit = easeInOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Left host frame expanding smoothly to make room
    const slotH = lerp(42, 74, fit);
    rrect(ctx, cx - 125, cy - slotH / 2 - 14, 118, slotH + 28, 12, '#eef2ff', '#4f46e5', 3);
    rrect(ctx, cx - 68, cy - slotH / 2, 62, slotH, 8, '#fff', '#4f46e5', 2);
    // Guest block sliding snugly into adapted slot
    const gx = lerp(cx + 85, cx - 64, fit);
    rrect(ctx, gx, cy - 32, 54, 64, 8, '#10b981', '#065f46', 2.5);
    ctx.fillStyle = '#fff'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('新需求', gx + 27, cy + 4);
    drawTag(ctx, cx - 66, cy - 68, '腾出空间 · 适配', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 54, '提供 · 适应 · 和谐', '#059669', p3);
  },

  // 518. annul: judge gavel striking contract turning it into giant VOID = 0
  'annul'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const strike = easeInOut(seg(t, 0.25, 0.56)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Contract paper
    rrect(ctx, cx - 75, cy - 58, 118, 122, 10, '#fff', '#475569', 3);
    for (let i = 0; i < 4; i++) rrect(ctx, cx - 56, cy - 38 + i * 18, 80, 6, 3, '#cbd5e1');
    // Big red 0 / VOID over contract after strike
    if (strike > 0.75) {
      drawCross(ctx, cx - 16, cy + 4, 34, '#dc2626', 5);
      drawTag(ctx, cx - 16, cy + 48, 'NULL = 0', '#dc2626', '#fff', 13);
    }
    // Gavel swinging on right
    ctx.save(); ctx.translate(cx + 84, cy + 16); ctx.rotate(lerp(-0.9, 0.3, strike));
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-56, -40); ctx.stroke();
    rrect(ctx, -74, -56, 36, 22, 5, '#b45309', '#451a03', 2); ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 56, '宣告无效 · 取消', '#dc2626', p3);
  },

  // 519. footloose: snapped ankle chain + winged shoe leaping joyfully across sky
  'footloose'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const leap = easeOut(seg(t, 0.22, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Broken chain on left ground
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(cx - 135, cy + 36, 24, 12, 6); ctx.roundRect(cx - 105, cy + 36, 24, 12, 6); ctx.stroke();
    drawCross(ctx, cx - 96, cy + 28, 10, '#ef4444', 3);
    // Winged sneaker flying freely in arc
    const sx = lerp(cx - 80, cx + 88, leap);
    const sy = cy + 20 - Math.sin(leap * Math.PI * 0.85) * 76;
    ctx.save(); ctx.translate(sx, sy); ctx.rotate(-0.2);
    rrect(ctx, -26, -10, 52, 22, 9, '#059669', '#065f46', 2.5);
    // Wing on heel
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-18, -8); ctx.quadraticCurveTo(-44, -26 - Math.sin(t * 16) * 8, -32, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 84, cy + 48, '无拘无束 · 自由', '#059669', p3);
  },

  // 520. mint: shiny unscratched gold coin popping out of coin press beside stack of bills
  'mint'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.22, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Stack of bills on left (巨额)
    for (let i = 0; i < 4; i++) {
      rrect(ctx, cx - 130, cy + 22 - i * 12, 82, 26, 5, '#86efac', '#15803d', 2);
    }
    drawTag(ctx, cx - 89, cy - 42, '① 巨额财富', '#15803d', '#fff', 11);
    // Gleaming brand-new coin on right (无损坏)
    ctx.save(); ctx.translate(cx + 68, cy + 4); ctx.scale(pop, pop);
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#78350f'; ctx.font = '800 15px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('MINT', 0, 5);
    ctx.restore();
    drawSparkle(ctx, cx + 106, cy - 30, 12, '#f59e0b', t * 4);
    drawTag(ctx, cx + 68, cy + 62, '② 崭新无损', '#d97706', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 68, cy - 64, '巨额 · 无损坏', '#d97706', p3);
  },

  // 521. rudimentary: simple stick-figure blueprint next to unfinished log sketch
  'rudimentary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeOut(seg(t, 0.18, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Blueprint grid sheet
    rrect(ctx, cx - 125, cy - 58, 250, 118, 12, '#eef2ff', '#4f46e5', 3);
    // Basic Level 1 primitive shapes (triangle, circle, square)
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3.5;
    if (p2 > 0.1) { ctx.beginPath(); ctx.arc(cx - 72, cy, 22, 0, Math.PI * 2); ctx.stroke(); }
    if (p2 > 0.4) { ctx.strokeRect(cx - 22, cy - 22, 44, 44); }
    if (p2 > 0.7) { ctx.beginPath(); ctx.moveTo(cx + 72, cy - 24); ctx.lineTo(cx + 48, cy + 22); ctx.lineTo(cx + 96, cy + 22); ctx.closePath(); ctx.stroke(); }
    drawTag(ctx, cx, cy - 72, 'LV.1 最基础雏形', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 48, '初始的 · 基础的', '#4f46e5', p3);
  },

  // 522. fervor: boiling red cauldron bubbling furiously over glowing flames
  'fervor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const boil = seg(t, 0.14, 0.85), p3 = easeBack(seg(t, 0.72, 0.92));
    // Flames underneath
    for (let dx of [-32, 0, 32]) {
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.moveTo(cx + dx - 12, cy + 46); ctx.quadraticCurveTo(cx + dx, cy + 16 - Math.sin(t * 18 + dx) * 8, cx + dx + 12, cy + 46); ctx.fill();
    }
    // Boiling pot
    rrect(ctx, cx - 64, cy - 18, 128, 56, 16, '#dc2626', '#7f1d1d', 3);
    // Rising hot bubbles
    for (let i = 0; i < 6; i++) {
      const bx = cx - 44 + i * 18;
      const by = cy - 20 - ((t * 90 + i * 19) % 58);
      ctx.fillStyle = 'rgba(251,146,60,0.85)';
      ctx.beginPath(); ctx.arc(bx, by, 6 + (i % 2) * 3, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 108, cy - 42, 'ferv(沸腾滚烫)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 54, '热情 · 狂热', '#dc2626', p3);
  },

  // 523. misanthropic: lone hermit inside red X bubble pushing crowd of people away
  'misanthropic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const push = easeOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Hermit in center with red barrier ring
    ctx.fillStyle = 'rgba(239,68,68,0.12)'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    drawPerson(ctx, cx, cy + 10, 0.85, '#1e293b');
    // People repelled outward on both sides
    const d = lerp(74, 128, push);
    drawPerson(ctx, cx - d, cy + 14, 0.8, '#64748b');
    drawPerson(ctx, cx + d, cy + 14, 0.8, '#64748b');
    drawArrow(ctx, cx - 50, cy, cx - d + 24, cy, '#dc2626', 3, 8);
    drawArrow(ctx, cx + 50, cy, cx + d - 24, cy, '#dc2626', 3, 8);
    drawTag(ctx, cx, cy - 68, 'mis(厌恶)+anthrop(人类)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 58, '反人类 · 厌世', '#dc2626', p3);
  },

  // 524. coerce: shrinking iron cage walls cornering a figure to comply
  'coerce'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const press = easeInOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    const gap = lerp(115, 42, press);
    drawPerson(ctx, cx, cy + 12, 0.95, '#334155', { leftArm: -0.9, rightArm: -0.9 });
    // Closing red pressure walls
    rrect(ctx, cx - gap - 22, cy - 52, 22, 106, 5, '#dc2626');
    rrect(ctx, cx + gap, cy - 52, 22, 106, 5, '#dc2626');
    drawArrow(ctx, cx - 155, cy, cx - gap - 26, cy, '#dc2626', 4, 10);
    drawArrow(ctx, cx + 155, cy, cx + gap + 26, cy, '#dc2626', 4, 10);
    drawTag(ctx, cx, cy - 68, 'co+erce(围堵逼迫)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 60, '武力强制 · 胁迫', '#dc2626', p3);
  },

  // 525. palpable: outstretched hand tapping solid glowing aura rings you can feel
  'palpable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const touch = easeInOut(seg(t, 0.2, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Solid glowing orb on right
    ctx.fillStyle = '#dcfce7'; ctx.strokeStyle = '#059669'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx + 56, cy, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Ripple on contact
    if (touch > 0.7) {
      const r = 42 + seg(touch, 0.7, 1) * 32;
      ctx.strokeStyle = 'rgba(5,150,105,0.6)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx + 56, cy, r, 0, Math.PI * 2); ctx.stroke();
    }
    // Approaching pointing hand/bar from left
    const hx = lerp(cx - 125, cx - 18, touch);
    rrect(ctx, hx - 32, cy - 12, 56, 24, 12, '#fbbf24', '#b45309', 2.5);
    drawTag(ctx, cx - 88, cy - 54, 'palp(伸手触摸)', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 62, '可触知的 · 明显的', '#059669', p3);
  },

  // 526. adumbrate: hidden object casting faint silhouette shadow on wall ahead
  'adumbrate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const cast = easeOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Light source left
    drawLightbulb(ctx, cx - 125, cy - 18, 0.95, 1);
    // Faint translucent shadow silhouette on right screen
    rrect(ctx, cx + 22, cy - 62, 118, 116, 10, '#f8fafc', '#cbd5e1', 2.5);
    ctx.save(); ctx.globalAlpha = 0.28 * cast; ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.arc(cx + 80, cy - 18, 20, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx + 62, cy + 4, 36, 36, 8, '#334155');
    ctx.restore();
    // Light rays
    ctx.strokeStyle = 'rgba(250,204,21,0.45)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(cx - 102, cy - 18); ctx.lineTo(cx + 55, cy - 42);
    ctx.moveTo(cx - 102, cy - 18); ctx.lineTo(cx + 55, cy + 36); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 64, cy + 48, 'umbr(阴影轮廓)', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 80, cy - 72, '预示 · 隐约揭露', '#4f46e5', p3);
  },

  // 527. enthusiasm: ecstatic figure jumping with arms raised amid golden burst
  'enthusiasm'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.58;
    const jump = Math.abs(Math.sin(t * 7)) * 24 * seg(t, 0.15, 0.85), p3 = easeBack(seg(t, 0.72, 0.92));
    // Radiant golden aura
    const g = ctx.createRadialGradient(cx, cy - 16 - jump, 6, cx, cy - 16 - jump, 76);
    g.addColorStop(0, 'rgba(251,191,36,0.55)'); g.addColorStop(1, 'rgba(251,191,36,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - 16 - jump, 76, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy - jump, 1.15, '#d97706', { leftArm: -1.2, rightArm: -1.2 });
    [[-85,-56],[85,-52],[-100,6],[100,8]].forEach(([dx,dy], i) => drawSparkle(ctx, cx + dx, cy + dy, 10, i % 2 ? '#f59e0b' : '#ec4899', t * 5 + i));
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 82, '满怀热情 · 兴趣', '#d97706', p3);
  },

  // 528. perfidy: handshake on front while dagger/broken trust splits heart behind
  'perfidy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const split = easeInOut(seg(t, 0.25, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Trust badge splitting right down the middle
    const gap = split * 28;
    rrect(ctx, cx - 72 - gap, cy - 34, 68, 68, 12, '#fee2e2', '#dc2626', 3);
    rrect(ctx, cx + 4 + gap, cy - 34, 68, 68, 12, '#fee2e2', '#dc2626', 3);
    ctx.fillStyle = '#991b1b'; ctx.font = '800 14px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FID', cx - 38 - gap, cy + 5); ctx.fillText('ELITY', cx + 38 + gap, cy + 5);
    // Jagged fracture lightning between halves
    if (split > 0.1) {
      ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx - 8, cy - 10); ctx.lineTo(cx + 8, cy + 10); ctx.lineTo(cx, cy + 42); ctx.stroke();
    }
    drawTag(ctx, cx, cy + 56, 'per(毁掉)+fid(忠诚)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 66, '背信弃义 · 不忠', '#dc2626', p3);
  },

  // 529. sermon: preacher at wooden pulpit delivering long moral speech lines
  'sermon'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const talk = seg(t, 0.16, 0.78), p3 = easeBack(seg(t, 0.72, 0.92));
    // Pulpit & speaker on left
    drawPerson(ctx, cx - 88, cy - 18, 0.95, '#334155', { rightArm: -0.7 });
    rrect(ctx, cx - 114, cy - 4, 52, 52, 6, '#92400e', '#451a03', 2.5);
    // Long speech bubble expanding with text lines on right
    const bw = lerp(55, 168, easeOut(talk));
    rrect(ctx, cx - 34, cy - 58, bw, 92, 14, '#fff', '#4f46e5', 3);
    const lines = Math.min(4, Math.floor(talk * 5));
    for (let i = 0; i < lines; i++) rrect(ctx, cx - 18, cy - 38 + i * 18, Math.max(20, bw - 36 - (i % 2) * 20), 6, 3, '#818cf8');
    if (p3 > 0.05) drawStamp(ctx, cx + 68, cy - 72, '布道 · 长篇说教', '#4f46e5', p3);
  },

  // 530. lugubrious: over-the-top melodramatic face pouring twin waterfalls of tears
  'lugubrious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const cry = easeOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Big mournful face
    ctx.fillStyle = '#e0e7ff'; ctx.strokeStyle = '#312e81'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 48, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Twin dramatic waterfall tear streams
    ctx.fillStyle = '#38bdf8';
    const th = cry * 72;
    rrect(ctx, cx - 24, cy - 8, 12, th, 6, '#38bdf8');
    rrect(ctx, cx + 12, cy - 8, 12, th, 6, '#38bdf8');
    // Puddle at bottom
    if (cry > 0.5) {
      ctx.beginPath(); ctx.ellipse(cx, cy + 66, 72 * cry, 12, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Exaggerated frown
    ctx.strokeStyle = '#312e81'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy + 26, 16, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 54, '故作夸张的悲哀', '#4f46e5', p3);
  },

  // 531. quixotic: knight charging with lance toward a spinning windmill
  'quixotic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const charge = easeInOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Giant windmill on right
    const wx = cx + 86, wy = cy - 28;
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#475569'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(wx - 22, cy + 44); ctx.lineTo(wx - 12, wy); ctx.lineTo(wx + 12, wy); ctx.lineTo(wx + 22, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(wx, wy); ctx.rotate(t * 3.5);
    ctx.strokeStyle = '#b45309'; ctx.lineWidth = 5;
    for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -44); ctx.stroke(); }
    ctx.restore();
    // Little knight charging with long lance from left
    const kx = lerp(cx - 120, cx - 18, charge);
    drawPerson(ctx, kx, cy + 12, 0.9, '#d97706', { rightArm: 0 });
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(kx + 8, cy + 2); ctx.lineTo(kx + 68, cy - 12); ctx.stroke();
    drawTag(ctx, cx - 88, cy - 60, '大战风车堂吉诃德', '#d97706', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 76, cy + 54, '不切实际 · 空想', '#d97706', p3);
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
    drawTag(ctx, cx - 108, cy - 52, '尖刺怒火 → 揉软', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 52, '平息 · 抚慰缓和', '#059669', p3);
  },

  // 533. pigment: artist palette squeezing colorful drops onto blank canvas
  'pigment'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const paint = easeOut(seg(t, 0.18, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Wooden palette on left
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx - 72, cy + 4, 56, 44, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const cols = ['#ef4444', '#3b82f6', '#10b981', '#a855f7'];
    cols.forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx - 96 + i * 18, cy - 12 + (i % 2) * 24, 9, 0, Math.PI * 2); ctx.fill();
    });
    // Canvas on right receiving vivid color strokes
    rrect(ctx, cx + 18, cy - 48, 118, 98, 10, '#fff', '#475569', 3);
    cols.forEach((c, i) => {
      const sw = clamp01((paint - i * 0.15) * 2.5) * 90;
      if (sw > 2) rrect(ctx, cx + 32, cy - 32 + i * 20, sw, 12, 6, c);
    });
    if (p3 > 0.05) drawStamp(ctx, cx + 76, cy - 68, '颜料 · 上色', '#7c3aed', p3);
  },

  // 534. foreground: blurred distant trees receding while subject zooms crisp into front
  'foreground'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const zoom = easeOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Faded background mountains & frame
    ctx.save(); ctx.globalAlpha = lerp(0.8, 0.25, zoom);
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.moveTo(cx - 140, cy + 44); ctx.lineTo(cx - 70, cy - 34); ctx.lineTo(cx, cy + 44); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 20, cy + 44); ctx.lineTo(cx + 68, cy - 44); ctx.lineTo(cx + 145, cy + 44); ctx.fill();
    ctx.restore();
    // Focal star / card zooming to sharp foreground
    const s = lerp(0.55, 1.25, zoom);
    ctx.save(); ctx.translate(cx, cy + 4); ctx.scale(s, s);
    rrect(ctx, -38, -28, 76, 56, 12, '#eef2ff', '#4f46e5', 3.5);
    drawSparkle(ctx, 0, 0, 16, '#4f46e5', t * 2);
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 60, '推至前景 · 强调', '#4f46e5', p3);
  },

  // 535. vulnerable: unshielded red target with cracked armor open to incoming arrows
  'vulnerable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const hit = easeInOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Broken shield pieces falling away
    ctx.save(); ctx.globalAlpha = lerp(1, 0.25, hit);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx - 10, cy, 52, Math.PI * 0.7, Math.PI * 1.3); ctx.stroke();
    ctx.restore();
    // Exposed heart/target
    ctx.fillStyle = '#fee2e2'; ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx + 36, cy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(cx + 36, cy, 12, 0, Math.PI * 2); ctx.fill();
    // Incoming arrow piercing directly
    drawArrow(ctx, lerp(cx - 145, cx - 55, hit), cy, lerp(cx - 85, cx + 18, hit), cy, '#dc2626', 4.5, 12);
    drawTag(ctx, cx - 88, cy - 54, '无盾暴露软肋', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 62, '脆弱 · 易受攻击', '#dc2626', p3);
  },

  // 536. denouement: tangled knot of mystery threads untying into straight clean line
  'denouement'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const untie = easeInOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Tangled loops shrinking into straight smooth ribbon
    ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let x = -135; x <= 135; x += 4) {
      const k = Math.exp(-x * x / 2800) * (1 - untie);
      const y = Math.sin(x * 0.16) * 44 * k + Math.cos(x * 0.09) * 26 * k;
      if (x === -135) ctx.moveTo(cx + x, cy + y); else ctx.lineTo(cx + x, cy + y);
    }
    ctx.stroke();
    if (untie > 0.65) drawTag(ctx, cx, cy + 44, '悬念死结解开 · 真相大白', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 64, '小说结局 · 尾声', '#7c3aed', p3);
  },

  // 537. edible: crisp green apple with fork/knife & green checkmark vs X'd rock
  'edible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.2, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Fresh apple on left
    ctx.save(); ctx.translate(cx - 58, cy + 6); ctx.scale(pop, pop);
    ctx.fillStyle = '#22c55e'; ctx.strokeStyle = '#15803d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.ellipse(10, -38, 12, 6, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    drawTag(ctx, cx - 58, cy + 56, '可食用 ✓', '#059669', '#fff', 12);
    // Inedible stone on right with X
    ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.ellipse(cx + 82, cy + 12, 30, 22, 0.2, 0, Math.PI * 2); ctx.fill();
    drawCross(ctx, cx + 82, cy + 12, 18, '#ef4444', 4);
    if (p3 > 0.05) drawStamp(ctx, cx + 72, cy - 58, '可食用的', '#059669', p3);
  },

  // 538. encompass: compass drawing a sweeping circle enclosing scattered icons
  'encompass'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const sweep = easeInOut(seg(t, 0.18, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Scattered elements inside
    [[-34,-18,'#ef4444'],[28,-22,'#3b82f6'],[-24,24,'#f59e0b'],[32,20,'#10b981'],[0,0,'#7c3aed']].forEach(([dx,dy,c]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 9, 0, Math.PI * 2); ctx.fill();
    });
    // Sweeping compass ring
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, 66, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * sweep); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 60, 'en+compass(画圈)', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 56, '包含 · 包围', '#4f46e5', p3);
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
    g.addColorStop(0, 'rgba(56,189,248,0)'); g.addColorStop(1, '#0284c7');
    ctx.strokeStyle = g; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx - 75, sy + 18); ctx.lineTo(sx, sy); ctx.stroke();
    drawSparkle(ctx, sx, sy, 14, '#f59e0b', t * 6);
    ctx.restore();
    drawTag(ctx, cx, cy + 52, 'trans(穿过)+i(走) → 转瞬即逝', '#0284c7', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '短暂的 · 瞬时的', '#0284c7', p3);
  },

  // 540. threadbare: cloth patch wearing thin until bare crisscross threads show
  'threadbare'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const wear = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Cloth square fading to reveal bare grid threads
    rrect(ctx, cx - 72, cy - 52, 144, 104, 10, `rgba(99,102,241,${lerp(0.85, 0.12, wear)})`, '#475569', 3);
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
    for (let x = cx - 56; x <= cx + 56; x += 14) { ctx.beginPath(); ctx.moveTo(x, cy - 46); ctx.lineTo(x, cy + 46); ctx.stroke(); }
    for (let y = cy - 38; y <= cy + 38; y += 14) { ctx.beginPath(); ctx.moveTo(cx - 66, y); ctx.lineTo(cx + 66, y); ctx.stroke(); }
    drawTag(ctx, cx - 96, cy - 66, 'thread(线)+bare(露出)', '#64748b', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 56, '破烂 · 贫穷 · 陈腐', '#d97706', p3);
  },

  // 541. wicked: purple witch hat with sneaky grin & dark purple lightning
  'wicked'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const pop = easeBack(seg(t, 0.18, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    ctx.save(); ctx.translate(cx, cy); ctx.scale(pop, pop);
    // Witch hat brim + tall pointed cone
    ctx.fillStyle = '#581c87'; ctx.strokeStyle = '#3b0764'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(0, 12, 72, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-40, 8); ctx.lineTo(8, -72); ctx.lineTo(38, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glowing mischievous yellow eyes underneath
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.ellipse(-18, 34, 9, 5, 0.25, 0, Math.PI * 2); ctx.ellipse(18, 34, 9, 5, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 54, '邪恶的 · 缺德的', '#7e22ce', p3);
  },

  // 542. camouflage: chameleon body shifting color & stripes to vanish into leafy branch
  'camouflage'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const blend = easeInOut(seg(t, 0.22, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Jungle foliage backdrop
    rrect(ctx, cx - 140, cy - 56, 280, 114, 14, '#bbf7d0', '#16a34a', 3);
    [[-90,-18],[-30,22],[40,-24],[95,18]].forEach(([dx,dy]) => {
      ctx.fillStyle = '#4ade80'; ctx.beginPath(); ctx.ellipse(cx + dx, cy + dy, 34, 18, 0.4, 0, Math.PI * 2); ctx.fill();
    });
    // Chameleon blending from bright orange to exact leaf green!
    const r = Math.round(lerp(249, 74, blend)), g = Math.round(lerp(115, 222, blend)), b = Math.round(lerp(22, 128, blend));
    ctx.fillStyle = `rgb(${r},${g},${b})`; ctx.strokeStyle = `rgba(22,163,74,${lerp(1, 0.3, blend)})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, cy + 4, 48, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(cx + 32, cy - 2, 4, 0, Math.PI * 2); ctx.fill();
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '伪装 · 迷彩隐身', '#059669', p3);
  },

  // 543. psychology: glowing Greek Psi (Ψ) symbol over mind silhouette with thought waves
  'psychology'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pulse = easeOut(seg(t, 0.18, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    ctx.fillStyle = '#eef2ff'; ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy, 56, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Psi symbol Ψ
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy - 32); ctx.lineTo(cx, cy + 34); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy - 8, 26, 0, Math.PI); ctx.stroke();
    // Mind signal rings
    ctx.strokeStyle = `rgba(124,58,237,${0.55 * pulse})`; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx, cy, 56 + ((t * 48) % 34), 0, Math.PI * 2); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 100, cy - 56, '心理学 · 心理战术', '#4f46e5', p3);
  },

  // 544. lapse: foot slipping on banana peel / calendar card sliding past expiry line
  'lapse'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const slip = easeInOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Red deadline vertical line
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(cx + 12, cy - 64); ctx.lineTo(cx + 12, cy + 62); ctx.stroke(); ctx.setLineDash([]);
    // Card sliding past deadline & tilting
    const cxCard = lerp(cx - 88, cx + 68, slip);
    ctx.save(); ctx.translate(cxCard, cy); ctx.rotate(slip * 0.28);
    rrect(ctx, -44, -30, 88, 60, 10, slip > 0.55 ? '#fee2e2' : '#dbeafe', slip > 0.55 ? '#dc2626' : '#2563eb', 3);
    ctx.fillStyle = slip > 0.55 ? '#dc2626' : '#1e40af'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(slip > 0.55 ? 'EXPIRED' : 'ACTIVE', 0, 5);
    ctx.restore();
    drawTag(ctx, cx - 95, cy - 58, 'laps(滑落/滑过)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 58, '小过失 · 失效终止', '#dc2626', p3);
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
    ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(fx, cy, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    rrect(ctx, fx - 30, cy - 16, 26, 14, 4, '#0f172a');
    rrect(ctx, fx + 4, cy - 16, 26, 14, 4, '#0f172a');
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(fx - 14, cy + 18); ctx.quadraticCurveTo(fx + 4, cy + 10, fx + 18, cy + 16); ctx.stroke();
    if (scoff > 0.4) drawTag(ctx, fx, cy - 60, '“哼，都是自私！”', '#475569', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 62, '愤世嫉俗者', '#475569', p3);
  },

  // 546. profundity: submarine diving straight down into glowing deep-ocean trench
  'profundity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const dive = easeInOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Deep ocean gradient column
    const g = ctx.createLinearGradient(0, cy - 68, 0, cy + 68);
    g.addColorStop(0, '#bae6fd'); g.addColorStop(0.5, '#0369a1'); g.addColorStop(1, '#0f172a');
    rrect(ctx, cx - 125, cy - 66, 250, 132, 14, g);
    // Diving glowing probe descending to 10,000m
    const py = lerp(cy - 48, cy + 44, dive);
    ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(cx, py, 22, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(`-${Math.round(dive * 10000)}m`, cx + 34, py + 5);
    if (p3 > 0.05) drawStamp(ctx, cx - 82, cy - 58, '深奥 · 思想深邃', '#0284c7', p3);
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
      rrect(ctx, -28, -96, 56, 84, 8, c.col, '#334155', 2.5);
      ctx.fillStyle = '#0f172a'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(c.lbl, 0, -56);
      ctx.restore();
    });
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '全部剧目 · 详单', '#4f46e5', p3);
  },

  // 548. vindicate: courtroom evidence spotlight clearing dark cloud into NOT GUILTY
  'vindicate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const clear = easeInOut(seg(t, 0.24, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Accused figure moving from dark shadow into golden light
    ctx.fillStyle = `rgba(15,23,42,${lerp(0.65, 0.05, clear)})`;
    ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy + 12, 1.05, clear > 0.5 ? '#059669' : '#475569');
    if (clear > 0.45) drawSparkle(ctx, cx - 54, cy - 36, 14, '#f59e0b', t * 4);
    drawTag(ctx, cx - 102, cy + 52, '铁证申辩洗冤', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 58, '平反 · 证明无罪', '#059669', p3);
  },

  // 549. figurative: literal clock morphing into winged flying time metaphor
  'figurative'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const morph = easeInOut(seg(t, 0.22, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Clock on left
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx - 88, cy, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 88, cy); ctx.lineTo(cx - 88, cy - 18); ctx.moveTo(cx - 88, cy); ctx.lineTo(cx - 72, cy + 4); ctx.stroke();
    drawTag(ctx, cx - 88, cy + 50, '字面: 时钟', '#64748b', '#fff', 11);
    drawArrow(ctx, cx - 44, cy, cx + 12, cy, '#7c3aed', 3.5, 10);
    // Winged flying clock on right ("Time flies!")
    const fy = cy - Math.sin(t * 8) * 10 * morph;
    ctx.fillStyle = '#f3e8ff'; ctx.strokeStyle = '#7c3aed'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + 76, fy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Wings
    ctx.fillStyle = '#c084fc';
    ctx.beginPath(); ctx.ellipse(cx + 40, fy - 8, 18 * morph, 8, -0.4, 0, Math.PI * 2); ctx.ellipse(cx + 112, fy - 8, 18 * morph, 8, 0.4, 0, Math.PI * 2); ctx.fill();
    if (p3 > 0.05) drawStamp(ctx, cx + 76, cy - 60, '比喻的 · 象征性', '#7c3aed', p3);
  },

  // 550. sequester: glass dome descending to isolate jury group from noisy crowd
  'sequester'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const drop = easeInOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Group inside center
    drawPerson(ctx, cx - 18, cy + 12, 0.78, '#4f46e5');
    drawPerson(ctx, cx + 18, cy + 12, 0.78, '#4f46e5');
    // Glass isolation dome lowering over them
    const dy = lerp(cy - 92, cy + 40, drop);
    ctx.fillStyle = 'rgba(56,189,248,0.18)'; ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, dy, 62, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Outside noise bounced away
    drawPerson(ctx, cx - 122, cy + 14, 0.78, '#94a3b8');
    drawPerson(ctx, cx + 122, cy + 14, 0.78, '#94a3b8');
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 76, '隔离 · 隐退隔绝', '#0284c7', p3);
  }
});

// --- Bespoke Scenes 551-600 ---
Object.assign(SCENES, {
  // 551. requite: bidirectional boomerang exchange — kindness returned with gold, injury with lightning
  'requite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const go = easeInOut(seg(t, 0.16, 0.48)), back = easeInOut(seg(t, 0.48, 0.78)), p3 = easeBack(seg(t, 0.72, 0.92));
    drawPerson(ctx, cx - 108, cy + 12, 0.95, '#334155');
    drawPerson(ctx, cx + 108, cy + 12, 0.95, '#4f46e5');
    // Top arc: favor -> repayment
    drawArrow(ctx, cx - 72, cy - 26, lerp(cx - 72, cx + 72, go), cy - 26, '#10b981', 3.5, 10);
    // Bottom return arc: requital back
    if (back > 0.02) drawArrow(ctx, cx + 72, cy + 20, lerp(cx + 72, cx - 72, back), cy + 20, '#d97706', 4, 11);
    drawTag(ctx, cx, cy - 50, '恩 → 报答 / 怨 → 报仇', '#d97706', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy + 56, '酬谢报答 · 报仇', '#d97706', p3);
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
        ctx.fillStyle = lit ? '#4f46e5' : '#cbd5e1';
        ctx.beginPath(); ctx.arc(cx + c * 36, cy + r * 34, lit ? 12 : 9, 0, Math.PI * 2); ctx.fill();
        idx++;
      }
    }
    drawTag(ctx, cx - 102, cy - 66, 'pre+val(占据上风)', '#4f46e5', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 64, '流行 · 普遍盛行', '#4f46e5', p3);
  },

  // 553. irritate: buzzing mosquito poking face until cheeks turn steaming red
  'irritate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const heat = easeInOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Face turning flushed red
    const r = Math.round(lerp(253, 248, heat)), g = Math.round(lerp(230, 113, heat)), b = Math.round(lerp(138, 113, heat));
    ctx.fillStyle = `rgb(${r},${g},${b})`; ctx.strokeStyle = '#991b1b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Furrowed angry brows
    ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 24, cy - 12); ctx.lineTo(cx - 8, cy - 4); ctx.moveTo(cx + 24, cy - 12); ctx.lineTo(cx + 8, cy - 4); ctx.stroke();
    // Annoying buzzing bug orbiting closely
    const bx = cx + Math.cos(t * 14) * 68, by = cy - 10 + Math.sin(t * 20) * 28;
    ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, bx, by - 18, '嗡嗡挑衅!', '#dc2626', '#fff', 10);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 58, '刺激 · 惹恼', '#dc2626', p3);
  },

  // 554. peculiarity: row of identical gray circles with 1 vivid star-shaped oddball
  'peculiarity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.24, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    [-110, -55, 55, 110].forEach(dx => {
      ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.arc(cx + dx, cy + 8, 18, 0, Math.PI * 2); ctx.fill();
    });
    // Unique glowing star in the middle jumping out
    drawSparkle(ctx, cx, cy - 10 * pop, 28 * pop, '#f59e0b', t * 2);
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(cx, cy - 10 * pop, 34, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '独特特征 · 奇异点', '#d97706', p3);
  },

  // 555. assert: speaker slamming fist on podium with bold "YES!" exclamation banner
  'assert'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const slam = easeBack(seg(t, 0.24, 0.62)), p3 = easeBack(seg(t, 0.72, 0.92));
    drawPerson(ctx, cx - 88, cy + 6, 1.05, '#1e293b', { rightArm: lerp(-1.1, 0.1, slam) });
    rrect(ctx, cx - 54, cy + 12, 48, 36, 6, '#94a3b8');
    // Bold speech declaration card expanding
    ctx.save(); ctx.translate(cx + 58, cy - 14); ctx.scale(slam, slam);
    rrect(ctx, -68, -32, 136, 64, 12, '#4f46e5', '#1e1b4b', 3);
    ctx.fillStyle = '#fff'; ctx.font = '800 20px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ASSERT !', 0, 7);
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 62, cy - 68, '断言 · 坚定宣称', '#4f46e5', p3);
  },

  // 556. remiss: slackened reins letting duty ball roll right off the edge
  'remiss'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const slip = easeInOut(seg(t, 0.22, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Slack curved rope drooping downward
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 120, cy - 14); ctx.quadraticCurveTo(cx - 20, cy + 14 + slip * 42, cx + 40, cy - 14); ctx.stroke();
    // Rolling duty ball slipping off shelf
    rrect(ctx, cx - 135, cy + 22, 190, 12, 5, '#cbd5e1');
    const bx = lerp(cx - 20, cx + 102, slip);
    const by = slip < 0.5 ? cy + 8 : lerp(cy + 8, cy + 62, (slip - 0.5) * 2);
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(bx, by, 14, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx - 72, cy - 48, 're(放回)+miss(松手)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 52, '疏忽的 · 懈怠的', '#dc2626', p3);
  },

  // 557. harmonious: three musical notes floating in smooth chord waves
  'harmonious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Musical staff lines
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(cx - 140, cy + i * 16); ctx.lineTo(cx + 140, cy + i * 16); ctx.stroke(); }
    // 3 colorful musical notes dancing harmoniously
    const notes = [[-80, 16, '#4f46e5'], [0, 0, '#10b981'], [80, -16, '#f59e0b']];
    notes.forEach(([dx, dy, col], i) => {
      const ny = cy + dy + Math.sin(t * 7 + i * 1.2) * 8 * p2;
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(cx + dx, ny, 13, 9, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx + dx + 11, ny); ctx.lineTo(cx + dx + 11, ny - 36); ctx.stroke();
    });
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '和谐一致 · 融洽', '#059669', p3);
  },

  // 558. confine: 4 glowing boundary walls closing tightly into a locked cell
  'confine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const shut = easeInOut(seg(t, 0.18, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    const rad = lerp(108, 48, shut);
    drawPerson(ctx, cx, cy + 8, 0.85, '#334155');
    // Closing square boundary + prison bars
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 5;
    ctx.strokeRect(cx - rad, cy - rad * 0.85, rad * 2, rad * 1.7);
    if (shut > 0.5) {
      ctx.strokeStyle = 'rgba(220,38,38,0.45)'; ctx.lineWidth = 3;
      for (let dx = -rad + 18; dx < rad; dx += 18) {
        ctx.beginPath(); ctx.moveTo(cx + dx, cy - rad * 0.85); ctx.lineTo(cx + dx, cy + rad * 0.85); ctx.stroke();
      }
    }
    drawTag(ctx, cx - 108, cy - 62, 'con+fine(边界圈住)', '#dc2626', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 58, '禁闭 · 限制范围', '#dc2626', p3);
  },

  // 559. smart: razor-sharp glowing pencil tip + neat bow-tie & bright spark
  'smart'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pop = easeBack(seg(t, 0.2, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Crisp glowing lightbulb + bowtie emblem
    drawLightbulb(ctx, cx - 45, cy - 6, 1.35 * pop, pop);
    // Crisp neat bowtie on right
    ctx.save(); ctx.translate(cx + 68, cy + 6); ctx.scale(pop, pop);
    ctx.fillStyle = '#4f46e5';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-34, -20); ctx.lineTo(-34, 20); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(34, -20); ctx.lineTo(34, 20); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1e1b4b'; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    drawTag(ctx, cx - 45, cy + 48, '聪颖敏捷', '#d97706', '#fff', 12);
    drawTag(ctx, cx + 68, cy + 48, '整洁利落', '#4f46e5', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 10, cy - 68, '聪颖 · 整洁 · 刺痛', '#4f46e5', p3);
  },

  // 560. ecstasy: luminous spirit silhouette floating upward out of body in pure bliss
  'ecstasy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.60;
    const floatUp = easeOut(seg(t, 0.18, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Grounded figure below
    ctx.save(); ctx.globalAlpha = 0.4; drawPerson(ctx, cx, cy + 6, 0.9, '#64748b'); ctx.restore();
    // Joyful glowing soul floating skyward
    const sy = lerp(cy + 6, cy - 48, floatUp);
    drawPerson(ctx, cx, sy, 1.0, '#ec4899', { leftArm: -1.1, rightArm: -1.1 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + t * 2;
      drawSparkle(ctx, cx + Math.cos(a) * 68 * floatUp, sy - 16 + Math.sin(a) * 34 * floatUp, 8, i % 2 ? '#f59e0b' : '#ec4899', t * 5);
    }
    drawTag(ctx, cx - 108, cy - 54, 'ec(出)+stasis(灵魂)', '#ec4899', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 68, '狂喜 · 忘我入迷', '#ec4899', p3);
  },

  // 561. regimen: strict ruled timetable & scepter enforcing orderly daily columns
  'regimen'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const check = easeOut(seg(t, 0.18, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    rrect(ctx, cx - 115, cy - 58, 230, 118, 12, '#fff', '#334155', 3);
    const items = ['06:00 晨练 · 制度', '12:00 规程 · 执行', '22:00 秩序 · 统治'];
    items.forEach((lbl, i) => {
      const y = cy - 30 + i * 32;
      const done = check > (i + 1) * 0.28;
      rrect(ctx, cx - 96, y - 10, 20, 20, 5, done ? '#059669' : '#e2e8f0');
      ctx.fillStyle = '#0f172a'; ctx.font = '700 13px Inter, "PingFang SC", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(lbl, cx - 64, y + 5);
    });
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 64, '统治 · 严格制度', '#4f46e5', p3);
  },

  // 562. content: cozy box filled neatly to 100% smiling contentedly
  'content'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fill = easeInOut(seg(t, 0.18, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Box filled warmly
    rrect(ctx, cx - 72, cy - 48, 144, 96, 14, '#fff', '#334155', 3.5);
    const fh = fill * 84;
    rrect(ctx, cx - 66, cy + 42 - fh, 132, fh, 10, '#fef08a');
    // Smiling happy face once full
    if (fill > 0.6) {
      ctx.fillStyle = '#92400e';
      ctx.beginPath(); ctx.arc(cx - 22, cy - 6, 4.5, 0, Math.PI * 2); ctx.arc(cx + 22, cy - 6, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(cx, cy + 4, 18, 0.15, Math.PI - 0.15); ctx.stroke();
    }
    drawTag(ctx, cx - 112, cy - 52, '装满即知足', '#d97706', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 56, '满足 · 内容主题', '#059669', p3);
  },

  // 563. depravity: straight upright moral pillar twisting crooked & turning dark purple
  'depravity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const twist = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Straight dashed reference line
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 64); ctx.lineTo(cx, cy + 54); ctx.stroke(); ctx.setLineDash([]);
    // Crooked twisted dark beam bending away from uprightness
    ctx.strokeStyle = twist > 0.5 ? '#7e22ce' : '#3b82f6'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 52);
    ctx.bezierCurveTo(cx - 55 * twist, cy + 12, cx + 75 * twist, cy - 22, cx + 48 * twist, cy - 60); ctx.stroke();
    drawTag(ctx, cx - 102, cy - 48, 'de+prav(彻底走歪)', '#7e22ce', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 56, '道德败坏 · 堕落', '#7e22ce', p3);
  },

  // 564. importune: grand glowing classical facade + persistent knocking wave (matching Excel & etym)
  'importune'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const rise = easeOut(seg(t, 0.18, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Grand towering arch pillars rising impressively
    const ph = lerp(24, 88, rise);
    rrect(ctx, cx - 105, cy + 36, 210, 14, 4, '#475569');
    [-76, -26, 26, 76].forEach(dx => rrect(ctx, cx + dx - 10, cy + 36 - ph, 20, ph, 4, '#e2e8f0', '#475569', 2));
    // Pediment roof
    ctx.fillStyle = '#4f46e5';
    ctx.beginPath(); ctx.moveTo(cx - 108, cy + 36 - ph); ctx.lineTo(cx, cy - 2 - ph); ctx.lineTo(cx + 108, cy + 36 - ph); ctx.closePath(); ctx.fill();
    drawSparkle(ctx, cx - 96, cy - 52, 10, '#f59e0b', t * 4);
    drawSparkle(ctx, cx + 96, cy - 52, 10, '#f59e0b', -t * 4);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '宏伟壮丽 · 再三恳求', '#4f46e5', p3);
  },

  // 565. dissension: two halves of a team pulling apart in opposite directions with spark gap
  'dissension'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const split = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    const d = lerp(26, 92, split);
    drawPerson(ctx, cx - d, cy + 10, 0.95, '#2563eb');
    drawPerson(ctx, cx + d, cy + 10, 0.95, '#dc2626');
    drawArrow(ctx, cx - d + 20, cy - 42, cx - d - 34, cy - 42, '#2563eb', 3.5, 9);
    drawArrow(ctx, cx + d - 20, cy - 42, cx + d + 34, cy - 42, '#dc2626', 3.5, 9);
    // Crack symbol in middle
    if (split > 0.25) {
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx - 8, cy); ctx.lineTo(cx + 8, cy + 14); ctx.lineTo(cx, cy + 40); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '意见不合 · 分歧争执', '#dc2626', p3);
  },

  // 566. churl: grumpy figure clutching coin bag tightly while slamming door shut
  'churl'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const grab = easeInOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    drawPerson(ctx, cx - 45, cy + 10, 1.05, '#78350f', { leftArm: 0.4, rightArm: 0.2 });
    // Clutched coin sack pulled tight
    const bx = lerp(cx + 42, cx - 10, grab);
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(bx, cy + 8, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#78350f'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$', bx, cy + 14);
    drawTag(ctx, cx + 82, cy - 12, '“一毛不拔！滚开！”', '#dc2626', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 68, cy - 62, '粗野之人 · 吝啬鬼', '#92400e', p3);
  },

  // 567. aboveboard: open cards & hands placed transparently ON TOP of wooden table
  'aboveboard'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const raise = easeOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Table board line
    rrect(ctx, cx - 145, cy + 8, 290, 16, 6, '#92400e');
    // Two glowing transparent cards rising ABOVE the board
    const cyCards = lerp(cy + 44, cy - 28, raise);
    rrect(ctx, cx - 64, cyCards - 24, 52, 48, 8, '#fff', '#059669', 3);
    rrect(ctx, cx + 12, cyCards - 24, 52, 48, 8, '#fff', '#059669', 3);
    ctx.fillStyle = '#059669'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('A♠', cx - 38, cyCards + 6); ctx.fillText('K♥', cx + 38, cyCards + 6);
    drawTag(ctx, cx, cy + 46, '摆在桌面之上 (above board)', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '光明正大 · 无欺诈', '#059669', p3);
  },

  // 568. unwitting: blindfolded walker accidentally stepping onto glowing button
  'unwitting'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const walk = easeInOut(seg(t, 0.16, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    const px = lerp(cx - 110, cx + 22, walk);
    drawPerson(ctx, px, cy + 8, 1.0, '#475569');
    // Blindfold band over eyes
    rrect(ctx, px - 14, cy - 30, 28, 7, 3, '#1e293b');
    // Trigger switch on ground right under foot
    rrect(ctx, cx + 10, cy + 38, 42, 12, 4, walk > 0.8 ? '#ef4444' : '#f59e0b');
    if (walk > 0.8) drawTag(ctx, cx + 78, cy - 20, '咦？我踩了啥？', '#64748b', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 64, '未觉察 · 无心的', '#475569', p3);
  },

  // 569. influx: many blue streams & arrows rushing into one central gate/funnel
  'influx'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const rush = seg(t, 0.12, 0.85), p3 = easeBack(seg(t, 0.72, 0.92));
    // Central receiving hub on right
    rrect(ctx, cx + 42, cy - 54, 96, 108, 14, '#dbeafe', '#2563eb', 3.5);
    ctx.fillStyle = '#1e40af'; ctx.font = '800 15px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('INFLUX', cx + 90, cy + 5);
    // Multiple rushing streams pouring in from left
    [-40, -14, 14, 40].forEach((dy, i) => {
      const ox = lerp(cx - 155, cx + 18, (rush * 1.4 + i * 0.22) % 1);
      drawArrow(ctx, ox - 36, cy + dy, ox, cy + dy * 0.45, '#0284c7', 4, 9);
    });
    if (p3 > 0.05) drawStamp(ctx, cx - 72, cy - 62, '大量涌入 · 流入', '#0284c7', p3);
  },

  // 570. incite: struck match lighting a powder keg / crowd into roaring orange fire
  'incite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const ignite = easeOut(seg(t, 0.34, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Moving matchstick approaching from left
    const mx = lerp(cx - 125, cx - 28, easeInOut(seg(t, 0.12, 0.42)));
    ctx.strokeStyle = '#92400e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mx - 42, cy + 16); ctx.lineTo(mx, cy); ctx.stroke();
    ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(mx, cy, 7, 0, Math.PI * 2); ctx.fill();
    // Roaring flames flaring up on right
    const s = 0.25 + ignite * 1.1;
    ctx.save(); ctx.translate(cx + 42, cy + 32); ctx.scale(s, s);
    ctx.fillStyle = '#ea580c';
    ctx.beginPath(); ctx.moveTo(0, 12); ctx.bezierCurveTo(-48, 0, -38, -56, 0, -86); ctx.bezierCurveTo(38, -56, 48, 0, 0, 12); ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.bezierCurveTo(-22, -2, -18, -32, 0, -52); ctx.bezierCurveTo(18, -32, 22, -2, 0, 6); ctx.fill();
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 62, '煽动 · 点火激起', '#ea580c', p3);
  },

  // 571. smattering: tiny shallow 10% surface skim on top of deep ocean of knowledge
  'smattering'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Deep knowledge tank
    rrect(ctx, cx - 105, cy - 56, 210, 114, 12, '#e2e8f0', '#475569', 3);
    // Tiny thin shallow top layer highlighted
    rrect(ctx, cx - 101, cy - 52, 202, 18 * p2 + 4, 8, '#38bdf8');
    ctx.fillStyle = '#64748b'; ctx.font = '700 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('深层知识 (未触及 90%)', cx, cy + 16);
    drawTag(ctx, cx, cy - 68, '仅懂皮毛 10%', '#0284c7', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 48, '一知半解 · 少量', '#0284c7', p3);
  },

  // 572. instill: precision pipette dropping glowing golden ideas one-by-one into mind
  'instill'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fill = easeInOut(seg(t, 0.16, 0.78)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Pipette top
    rrect(ctx, cx - 8, cy - 88, 16, 36, 4, '#4f46e5');
    // Falling glowing drop
    const dy = lerp(cy - 48, cy + 16, (t * 2.6) % 1);
    ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.arc(cx, dy, 6, 0, Math.PI * 2); ctx.fill();
    // Mind flask slowly filling with warm gold
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy + 22, 40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy + 22, 37, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#fbbf24'; ctx.fillRect(cx - 40, cy + 60 - fill * 76, 80, fill * 76);
    ctx.restore();
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 52, '慢慢滴入 · 灌输', '#d97706', p3);
  },

  // 573. genial: warm smiling sun radiating cozy golden rays over friendly waving figure
  'genial'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const glow = easeOut(seg(t, 0.16, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Warm smiling sun
    ctx.fillStyle = 'rgba(251,191,36,0.28)'; ctx.beginPath(); ctx.arc(cx, cy, 72 * glow, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fbbf24'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Warm smile
    ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.arc(cx - 14, cy - 8, 4, 0, Math.PI * 2); ctx.arc(cx + 14, cy - 8, 4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy + 2, 16, 0.15, Math.PI - 0.15); ctx.stroke();
    // Sunbeams rotating gently
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t * 1.2;
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 50, cy + Math.sin(a) * 50); ctx.lineTo(cx + Math.cos(a) * 64, cy + Math.sin(a) * 64); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 100, cy - 58, '和蔼亲切 · 温暖', '#d97706', p3);
  },

  // 574. domineer: giant crowned boss towering & pointing down at tiny shrinking staff
  'domineer'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const tower = easeOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Giant boss growing on left
    const bs = lerp(0.95, 1.45, tower);
    drawPerson(ctx, cx - 64, cy + 8, bs, '#dc2626', { rightArm: 0.35 });
    // Tiny subordinate shrinking on right
    drawPerson(ctx, cx + 82, cy + 28, lerp(0.9, 0.55, tower), '#64748b');
    drawArrow(ctx, cx - 18, cy - 26, cx + 62, cy + 4, '#dc2626', 4, 11);
    drawTag(ctx, cx - 64, cy - 76, 'domin(霸主专横)', '#dc2626', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 58, '专制统治 · 颐指气使', '#dc2626', p3);
  },

  // 575. reprehend: strict hand grabbing runaway collar back with stern red exclamation
  'reprehend'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const yank = easeInOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    const px = lerp(cx + 88, cx - 10, yank);
    drawPerson(ctx, px, cy + 12, 1.0, '#475569');
    // Red grab-back arrow pulling culprit back
    drawArrow(ctx, cx + 75, cy - 24, px - 22, cy - 24, '#dc2626', 4.5, 12);
    drawTag(ctx, cx - 96, cy - 52, 're(揪回)+prehend(抓)', '#dc2626', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 84, cy - 58, '谴责 · 严厉批评', '#dc2626', p3);
  },

  // 576. germinate: brown seed cracking open in soil & sprouting twin green leaves
  'germinate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.64;
    const sprout = easeOut(seg(t, 0.2, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Soil mound
    ctx.fillStyle = '#92400e'; ctx.beginPath(); ctx.ellipse(cx, cy + 14, 78, 16, 0, 0, Math.PI * 2); ctx.fill();
    // Seed pod
    ctx.fillStyle = '#b45309'; ctx.beginPath(); ctx.ellipse(cx, cy + 4, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Growing green stem + twin leaves
    const topY = lerp(cy, cy - 82, sprout);
    ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, topY); ctx.stroke();
    if (sprout > 0.35) {
      const ls = seg(sprout, 0.35, 1);
      ctx.fillStyle = '#22c55e';
      ctx.beginPath(); ctx.ellipse(cx - 18 * ls, topY + 6, 20 * ls, 9 * ls, -0.45, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 18 * ls, topY + 6, 20 * ls, 9 * ls, 0.45, 0, Math.PI * 2); ctx.fill();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 86, '发芽 · 萌生出现', '#059669', p3);
  },

  // 577. lionize: celebrity figure hoisted onto red carpet pedestal amid flashing cameras
  'lionize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const lift = easeBack(seg(t, 0.2, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Red carpet pedestal
    rrect(ctx, cx - 54, cy + 6, 108, 42, 8, '#dc2626', '#7f1d1d', 2.5);
    // Star celebrity with golden mane halo
    ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(cx, cy - 42 * lift, 26 * lift, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy - 10 * lift, 0.95, '#1e293b', { leftArm: -1.1, rightArm: -1.1 });
    // Flashing star spotlights from adoring fans
    [[-95,-30],[95,-28],[-88,28],[88,26]].forEach(([dx,dy], i) => drawSparkle(ctx, cx + dx, cy + dy, 12, '#f59e0b', t * 6 + i));
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 84, '众星捧月 · 捧为名人', '#d97706', p3);
  },

  // 578. craven: trembling coward turning tail & sprinting away from tiny shadow
  'craven'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const flee = easeInOut(seg(t, 0.22, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Tiny harmless mouse/bug on left
    ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.ellipse(cx - 105, cy + 32, 12, 8, 0, 0, Math.PI * 2); ctx.fill();
    // Coward fleeing right with dust puffs
    const px = lerp(cx - 35, cx + 108, flee);
    drawPerson(ctx, px, cy + 10 + Math.sin(t * 25) * 3, 1.0, '#64748b', { leftArm: -1.2, rightArm: -1.2 });
    if (flee > 0.1) {
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath(); ctx.arc(px - 28, cy + 34, 8, 0, Math.PI * 2); ctx.arc(px - 44, cy + 36, 5, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 88, cy - 44, '临阵脱逃', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 64, cy - 60, '极其懦弱 · 胆小鬼', '#dc2626', p3);
  },

  // 579. fraudulent: fake gold coin peeling back to reveal cheap gray lead + FAKE stamp
  'fraudulent'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const peel = easeInOut(seg(t, 0.24, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Underlying cheap gray fake layer
    rrect(ctx, cx - 72, cy - 46, 144, 92, 12, '#cbd5e1', '#475569', 3);
    ctx.fillStyle = '#dc2626'; ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('FAKE !', cx, cy + 8);
    // Sliding fake gold facade peeling away
    rrect(ctx, cx - 72 + peel * 104, cy - 46, 144 * (1 - peel * 0.55), 92, 12, '#fbbf24', '#b45309', 3);
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 64, '欺诈的 · 伪造的', '#dc2626', p3);
  },

  // 580. tactile: fingertip touching textured bumpy surface emitting sensory ripples
  'tactile'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const press = easeInOut(seg(t, 0.2, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Textured bumpy surface below
    rrect(ctx, cx - 135, cy + 20, 270, 26, 8, '#e2e8f0', '#475569', 2.5);
    for (let x = cx - 110; x <= cx + 110; x += 22) {
      ctx.fillStyle = '#4f46e5'; ctx.beginPath(); ctx.arc(x, cy + 20, 6, Math.PI, Math.PI * 2); ctx.fill();
    }
    // Descending fingertip
    const fy = lerp(cy - 68, cy - 8, press);
    rrect(ctx, cx - 16, fy - 42, 32, 62, 16, '#fde68a', '#b45309', 3);
    if (press > 0.7) {
      ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy + 16, 16 + seg(press, 0.7, 1) * 34, Math.PI, Math.PI * 2); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 58, '触觉的 · 可触知', '#4f46e5', p3);
  },

  // 581. roisterer: clinking frothy beer mugs & musical shout waves in tavern party
  'roisterer'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const clink = Math.abs(Math.sin(seg(t, 0.16, 0.8) * Math.PI * 3)), p3 = easeBack(seg(t, 0.72, 0.92));
    const d = lerp(48, 20, clink);
    // Left mug
    ctx.save(); ctx.translate(cx - d, cy); ctx.rotate(0.18 * clink);
    rrect(ctx, -20, -24, 40, 52, 6, '#f59e0b', '#92400e', 3);
    rrect(ctx, -22, -32, 44, 14, 7, '#fff'); ctx.restore();
    // Right mug
    ctx.save(); ctx.translate(cx + d, cy); ctx.rotate(-0.18 * clink);
    rrect(ctx, -20, -24, 40, 52, 6, '#f59e0b', '#92400e', 3);
    rrect(ctx, -22, -32, 44, 14, 7, '#fff'); ctx.restore();
    if (clink > 0.7) drawSparkle(ctx, cx, cy - 42, 14, '#ef4444', t * 6);
    drawTag(ctx, cx, cy + 52, '干杯！喧闹狂欢！', '#ea580c', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '喝酒喧闹者', '#ea580c', p3);
  },

  // 582. bombast: tiny word balloon inflating absurdly huge & hollow with hot air
  'bombast'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const puff = easeOut(seg(t, 0.18, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Huge inflated hollow speech balloon
    const rx = lerp(26, 108, puff), ry = lerp(18, 56, puff);
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(cx, cy - 8, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b45309'; ctx.font = `800 ${Math.round(lerp(12, 26, puff))}px Inter, sans-serif`; ctx.textAlign = 'center';
    ctx.fillText('BLAH!!', cx, cy);
    drawTag(ctx, cx, cy + 58, '棉絮塞满 · 虚胖空洞', '#d97706', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 66, '夸大的言辞', '#d97706', p3);
  },

  // 583. tangy: fresh squeezed citrus slice spraying zesty electric sparkles
  'tangy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const zing = easeOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Vibrant orange/lemon slice
    ctx.fillStyle = '#fb923c'; ctx.strokeStyle = '#ea580c'; ctx.lineWidth = 5;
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
      drawSparkle(ctx, cx + Math.cos(a) * d, cy + 4 + Math.sin(a) * d, 8, i % 2 ? '#facc15' : '#ea580c', t * 6);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 58, '酸爽 · 刺激扑鼻', '#ea580c', p3);
  },

  // 584. beige: vivid rainbow cards desaturating into plain flat beige monotone
  'beige'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fade = easeInOut(seg(t, 0.2, 0.74)), p3 = easeBack(seg(t, 0.72, 0.92));
    const orig = [[239,68,68],[59,130,246],[16,185,129],[168,85,247]];
    orig.forEach(([r, g, b], i) => {
      const nr = Math.round(lerp(r, 229, fade)), ng = Math.round(lerp(g, 217, fade)), nb = Math.round(lerp(b, 195, fade));
      rrect(ctx, cx - 126 + i * 66, cy - 38, 54, 78, 10, `rgb(${nr},${ng},${nb})`, '#a8a29e', 2.5);
    });
    drawTag(ctx, cx, cy + 56, '褪成千篇一律的米黄', '#78716c', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 64, '平淡 · 缺乏特征', '#78716c', p3);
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
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx + 56, cy - 4, 34, -Math.PI * 0.65, Math.PI * 0.55); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 52, cy, 18, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 64, cy - 64, '倾听 · 专注听从', '#4f46e5', p3);
  },

  // 586. eternal: glowing luminous infinity loop (∞) with orbiting light bead
  'eternal'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p3 = easeBack(seg(t, 0.72, 0.92));
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 8; ctx.lineCap = 'round';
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
    drawSparkle(ctx, bx, by, 14, '#f59e0b', t * 5);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '永恒的 · 永存不朽', '#4f46e5', p3);
  },

  // 587. palaver: two figures bouncing endless overlapping chat bubbles back and forth
  'palaver'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const p2 = seg(t, 0.14, 0.8), p3 = easeBack(seg(t, 0.72, 0.92));
    drawPerson(ctx, cx - 108, cy + 12, 0.95, '#2563eb');
    drawPerson(ctx, cx + 108, cy + 12, 0.95, '#059669');
    // Endless chain of chat bubbles popping between them
    const bubbles = [[-45,-40,'#dbeafe'],[32,-26,'#dcfce7'],[-28,2,'#dbeafe'],[42,14,'#dcfce7'],[-10,-58,'#fef3c7']];
    const n = Math.min(bubbles.length, Math.floor(p2 * 6) + 1);
    for (let i = 0; i < n; i++) {
      const [bx, by, col] = bubbles[i];
      rrect(ctx, cx + bx - 28, cy + by - 12, 56, 24, 12, col, '#64748b', 2);
      ctx.fillStyle = '#475569'; ctx.font = '700 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('• • •', cx + bx, cy + by + 4);
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy + 56, '对话交流 · 闲聊', '#059669', p3);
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
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 7, 0, Math.PI * 2); ctx.fill();
      });
    }
    // Scanning magnifying glass / seeker
    const gx = lerp(cx - 95, cx + 6, seek);
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(gx, cy + 6, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx + 19, cy + 25); ctx.lineTo(gx + 38, cy + 44); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 56, '翻找 · 觅食搜寻', '#059669', p3);
  },

  // 589. staunch: unyielding stone ship hull standing rock-solid against crashing waves
  'staunch'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const wave = seg(t, 0.15, 0.8), p3 = easeBack(seg(t, 0.72, 0.92));
    // Crashing waves hitting from left
    const wx = lerp(cx - 150, cx - 54, (wave * 2) % 1);
    ctx.strokeStyle = '#0ea5e9'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(wx, cy + 12, 26, -1.1, 1.1); ctx.stroke();
    // Rock-solid steel pillar/hull standing motionless with emerald badge
    rrect(ctx, cx - 34, cy - 48, 72, 96, 12, '#334155', '#0f172a', 3.5);
    ctx.fillStyle = '#10b981'; ctx.beginPath(); ctx.arc(cx + 2, cy, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 6, cy); ctx.lineTo(cx, cy + 7); ctx.lineTo(cx + 10, cy - 7); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 56, '忠诚坚定 · 牢靠', '#059669', p3);
  },

  // 590. faction: one large circle splitting into 3 rival colored cliques arguing
  'faction'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const split = easeInOut(seg(t, 0.22, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    const groups = [[-90, -18, '#ef4444', '派系 A'], [90, -18, '#3b82f6', '派系 B'], [0, 44, '#f59e0b', '派系 C']];
    groups.forEach(([dx, dy, col, lbl]) => {
      const gx = cx + dx * split, gy = cy + dy * split;
      ctx.fillStyle = `${col}22`; ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(gx, gy, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; ctx.font = '800 12px Inter, "PingFang SC", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(lbl, gx, gy + 4);
    });
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '内部派系 · 小集团', '#dc2626', p3);
  },

  // 591. crease: crisp flat paper folding in half to leave a sharp crease line
  'crease'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const fold = easeInOut(seg(t, 0.2, 0.65)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Left half of sheet
    rrect(ctx, cx - 105, cy - 54, 105, 108, 4, '#fff', '#475569', 2.5);
    // Right half folding inward then reopening leaving crisp crease
    const wRight = lerp(105, 38, Math.sin(fold * Math.PI));
    rrect(ctx, cx, cy - 54, wRight, 108, 4, '#f1f5f9', '#475569', 2.5);
    // Sharp vertical crease line glowing
    ctx.strokeStyle = '#4f46e5'; ctx.lineWidth = 4; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 58); ctx.lineTo(cx, cy + 58); ctx.stroke(); ctx.setLineDash([]);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 58, '折痕 · 褶皱', '#4f46e5', p3);
  },

  // 592. rivulet: wide blue river narrowing gently into a delicate meandering brook
  'rivulet'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const flow = easeOut(seg(t, 0.16, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Green meadow background
    rrect(ctx, cx - 145, cy - 56, 290, 114, 14, '#dcfce7', '#86efac', 2.5);
    // Thin winding sky-blue brook
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath();
    const endX = lerp(-125, 125, flow);
    for (let x = -125; x <= endX; x += 5) {
      const y = Math.sin(x * 0.045 + t * 3) * 26;
      if (x === -125) ctx.moveTo(cx + x, cy + y); else ctx.lineTo(cx + x, cy + y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 96, cy - 66, 'river + -ulet(指小)', '#0284c7', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 60, '小河 · 涓涓小溪', '#0284c7', p3);
  },

  // 593. reprieve: falling guillotine/countdown clock paused mid-air by emerald PAUSE
  'reprieve'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const halt = easeBack(seg(t, 0.35, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Countdown clock halted at 00:01
    rrect(ctx, cx - 86, cy - 42, 172, 84, 14, '#1e293b', '#059669', 4);
    ctx.fillStyle = halt > 0.3 ? '#34d399' : '#f87171';
    ctx.font = '800 32px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(halt > 0.3 ? 'PAUSED' : '00:01', cx, cy + 12);
    if (halt > 0.3) drawTag(ctx, cx, cy + 58, '危急关头暂缓执行 ✓', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 66, '缓刑 · 暂缓维持', '#059669', p3);
  },

  // 594. trespass: bold shoe stepping straight across glowing red "NO ENTRY" fence line
  'trespass'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const cross = easeInOut(seg(t, 0.2, 0.72)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Red fence line in center
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 4; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 64); ctx.lineTo(cx, cy + 56); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx, cy - 72, 'PRIVATE 私人领地', '#dc2626', '#fff', 11);
    // Person stepping right over the red line
    const px = lerp(cx - 88, cx + 68, cross);
    drawPerson(ctx, px, cy + 10, 0.95, cross > 0.5 ? '#dc2626' : '#334155');
    if (cross > 0.55) drawCross(ctx, cx + 68, cy - 48, 12, '#dc2626', 3.5);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy + 52, '非法入侵 · 冒犯', '#dc2626', p3);
  },

  // 595. inch: ruler markings with little green inchworm creeping 1 tiny tick forward
  'inch'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const creep = seg(t, 0.14, 0.8), p3 = easeBack(seg(t, 0.72, 0.92));
    // Yellow ruler bar
    rrect(ctx, cx - 145, cy + 16, 290, 32, 6, '#fde68a', '#b45309', 2.5);
    for (let x = cx - 125; x <= cx + 125; x += 25) {
      ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, cy + 16); ctx.lineTo(x, cy + 28); ctx.stroke();
    }
    // Inchworm slowly arching forward 1 inch at a time
    const wx = lerp(cx - 95, cx + 35, creep);
    const arch = Math.abs(Math.sin(t * 10)) * 16;
    ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(wx - 24, cy + 8); ctx.quadraticCurveTo(wx, cy - 10 - arch, wx + 24, cy + 8); ctx.stroke();
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 58, '一寸 · 缓慢挪动', '#059669', p3);
  },

  // 596. rite: ceremonial glowing candles arranged in sacred symmetry around chalice
  'rite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const light = easeOut(seg(t, 0.18, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Ceremonial altar table
    rrect(ctx, cx - 115, cy + 24, 230, 18, 6, '#78350f');
    // 3 tall white candles lighting up solemnly
    [-68, 0, 68].forEach((dx, i) => {
      const ch = i === 1 ? 66 : 48;
      rrect(ctx, cx + dx - 10, cy + 24 - ch, 20, ch, 4, '#fff', '#cbd5e1', 2);
      if (light > i * 0.25) {
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.ellipse(cx + dx, cy + 10 - ch, 6, 11 + Math.sin(t * 12 + i) * 2, 0, 0, Math.PI * 2); ctx.fill();
      }
    });
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '庄重仪式 · 惯例', '#d97706', p3);
  },

  // 597. revolt: raised banner & arrow flipping 180° backwards in rebellion
  'revolt'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const flip = easeInOut(seg(t, 0.22, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Curved 180-degree U-turn rebellion arrow
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(flip * Math.PI);
    drawArrow(ctx, -78, 0, 78, 0, flip > 0.5 ? '#dc2626' : '#64748b', 7, 16);
    ctx.restore();
    // Circular turn track
    ctx.strokeStyle = 'rgba(220,38,38,0.28)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.arc(cx, cy, 78, 0, Math.PI * flip); ctx.stroke(); ctx.setLineDash([]);
    drawTag(ctx, cx - 102, cy - 58, 're(反)+volt(转)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 58, '反叛 · 令人作呕', '#dc2626', p3);
  },

  // 598. immaculate: spotless white diamond gleaming with 0 dust specks & crisp sparkles
  'immaculate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const clean = easeOut(seg(t, 0.2, 0.7)), p3 = easeBack(seg(t, 0.72, 0.92));
    // Pure white diamond crystal
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy - 58); ctx.lineTo(cx + 58, cy); ctx.lineTo(cx, cy + 58); ctx.lineTo(cx - 58, cy); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Gleaming spotless sparkles
    [[-46,-36],[52,-32],[-42,38],[46,36]].forEach(([dx,dy], i) => {
      drawSparkle(ctx, cx + dx, cy + dy, 10 * clean, '#0ea5e9', t * 4 + i);
    });
    drawTag(ctx, cx - 105, cy - 62, 'im(无)+macula(污点)', '#0284c7', '#fff', 11);
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 56, '一尘不染 · 完美', '#0284c7', p3);
  },

  // 599. unanimous: 5 voters all raising emerald green "YES ✓" paddles together
  'unanimous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const vote = easeBack(seg(t, 0.2, 0.68)), p3 = easeBack(seg(t, 0.72, 0.92));
    [-112, -56, 0, 56, 112].forEach((dx, i) => {
      drawPerson(ctx, cx + dx, cy + 16, 0.72, '#334155', { rightArm: lerp(0.5, -1.2, vote) });
      // Green YES paddle raised in unison
      const py = lerp(cy + 10, cy - 34, vote);
      if (vote > 0.1) {
        rrect(ctx, cx + dx - 14, py - 14, 28, 24, 6, '#10b981');
        ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('✓', cx + dx, py + 3);
      }
    });
    drawTag(ctx, cx - 96, cy - 68, 'uni(一)+anim(心)', '#059669', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 68, '5/5 一致同意', '#059669', p3);
  },

  // 600. escalate: stepped red escalator climbing higher and higher from level 1 to 5
  'escalate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.64;
    const climb = easeOut(seg(t, 0.14, 0.76)), p3 = easeBack(seg(t, 0.72, 0.92));
    const cols = ['#fde047', '#fbbf24', '#fb923c', '#f87171', '#dc2626'];
    for (let i = 0; i < 5; i++) {
      const show = easeOut(seg(climb, i * 0.15, i * 0.15 + 0.3));
      const bh = (24 + i * 24) * show;
      rrect(ctx, cx - 125 + i * 52, cy + 16 - bh, 40, bh, 6, cols[i]);
    }
    // Escalating arrow shooting diagonally up
    drawArrow(ctx, cx - 115, cy - 18, lerp(cx - 115, cx + 115, climb), lerp(cy - 18, cy - 122, climb), '#dc2626', 4.5, 13);
    drawTag(ctx, cx - 92, cy - 84, 'scala(扶梯攀升)', '#dc2626', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx - 64, cy - 114, '升级 · 不断扩大', '#dc2626', p3);
  }
});


