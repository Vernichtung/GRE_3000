Object.assign(SCENES, {
  // 1. puerile: adult in suit putting on paper crown & stacking ABC blocks
  puerile(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.28));
    const p2 = easeInOut(seg(t, 0.28, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Floor line
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w * 0.15, cy + 56); ctx.lineTo(w * 0.85, cy + 56); ctx.stroke();

    // Adult figure on left
    const ax = cx - 95;
    drawPerson(ctx, ax, cy + 18, 1.15, '#31354c', { rightArm: lerp(0.5, -0.4, p2) });
    // Suit tie
    ctx.fillStyle = '#7664bd';
    ctx.beginPath(); ctx.moveTo(ax, cy - 4); ctx.lineTo(ax - 5, cy + 16); ctx.lineTo(ax, cy + 23); ctx.lineTo(ax + 5, cy + 16); ctx.closePath(); ctx.fill();

    // Crooked paper crown dropping onto adult's head
    const crownY = lerp(cy - 110, cy - 41, easeBack(seg(t, 0.25, 0.52)));
    ctx.save();
    ctx.translate(ax + 3, crownY);
    ctx.rotate(0.18 * p2);
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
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
      rrect(ctx, -18, -18, 36, 36, 6, b.c, '#31354c', 2);
      ctx.fillStyle = '#fff'; ctx.font = '800 18px Inter, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(b.ch, 0, 1);
      ctx.restore();
    });

    if (p1 > 0.1) drawTag(ctx, ax, cy - 75, 'puer = 男孩', '#ce8837', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 100, cy - 60, '幼稚 · 不成熟', '#ce8837', p3);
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
    g.addColorStop(0, '#fef08a'); g.addColorStop(0.6, '#a855f7'); g.addColorStop(1, '#7664bd');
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
    drawSparkle(ctx, px - 5, cy - 22, 5, '#edaa44', t * 6);
    drawSparkle(ctx, px + 5, cy - 22, 5, '#edaa44', -t * 6);
    drawSparkle(ctx, ox + 40, cy - 42, 9, '#a855f7', t * 4);
    drawSparkle(ctx, cx, cy + 44, 7, '#edaa44', -t * 5);

    drawTag(ctx, ox, cy + 68, '魔咒吸引', '#906bc1', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 95, cy - 66, '迷住 · 俘获心神', '#906bc1', p3);
  },

  // 3. emboss: flat gold sheet pressed upward into 3D raised relief
  emboss(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.50;
    const press = easeInOut(seg(t, 0.28, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Flat metal plate in perspective
    ctx.save();
    rrect(ctx, cx - 130, cy - 28, 260, 76, 14, '#fff1c8', '#ce8837', 3);

    // Rising piston arrow from beneath
    const py = lerp(cy + 82, cy + 48, press);
    drawArrow(ctx, cx, py + 24, cx, py - 4, '#468c73', 4, 10);

    // Embossed 3D emblem popping up
    const lift = press * 18;
    // Shadow underneath
    if (press > 0.05) {
      ctx.fillStyle = `rgba(180, 83, 9, ${0.28 * press})`;
      ctx.beginPath(); ctx.ellipse(cx, cy + 14, 54, 16, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Raised 3D boss
    const grd = ctx.createLinearGradient(cx - 48, cy - 10 - lift, cx + 48, cy + 20 - lift);
    grd.addColorStop(0, '#fde68a'); grd.addColorStop(0.5, '#edaa44'); grd.addColorStop(1, '#ad6a33');
    rrect(ctx, cx - 54, cy - 14 - lift, 108, 44, 22, grd, '#895533', 2.5);
    ctx.fillStyle = '#fffbeb';
    ctx.font = '800 17px Inter, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('★ BOSS', cx, cy + 8 - lift);
    ctx.restore();

    drawTag(ctx, cx, cy - 72, 'em(使) + boss(凸起) → 立体浮雕', '#468c73', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 110, cy - 35, '浮雕装饰', '#ce8837', p3);
  },

  // 4. supercilious: arched eyebrow looking down diagonal sightline
  supercilious(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const arch = easeInOut(seg(t, 0.25, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Big aristocratic face on left
    const fx = cx - 80, fy = cy - 10;
    ctx.save();
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#31354c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(fx, fy, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Eyes looking down-right
    ctx.fillStyle = '#25283e';
    ctx.beginPath(); ctx.arc(fx - 13, fy + 2, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(fx + 17, fy + 2, 4.5, 0, Math.PI * 2); ctx.fill();
    // Smug mouth
    ctx.beginPath(); ctx.moveTo(fx - 10, fy + 22); ctx.quadraticCurveTo(fx + 6, fy + 16, fx + 18, fy + 20); ctx.stroke();
    // Arched super-eyebrow!
    const lift = arch * 20;
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 5; ctx.lineCap = 'round';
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
    if (arch > 0.1) drawArrow(ctx, fx + 44, fy - 10, fx + 44, fy - 42, '#7664bd', 3, 9);

    // Diagonal looking-down sightline to tiny person on right
    const tx = cx + 115, ty = cy + 44;
    ctx.save();
    ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(fx + 22, fy + 6); ctx.lineTo(lerp(fx + 22, tx - 14, arch), lerp(fy + 6, ty - 24, arch)); ctx.stroke();
    ctx.restore();
    drawPerson(ctx, tx, ty, 0.65, '#6d748b');

    drawTag(ctx, fx, fy - 72, 'super(上) + cilium(眉)', '#7664bd', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 52, '高傲 · 傲慢', '#7664bd', p3);
  },

  // 5. sparing: eyedropper releasing single careful drops into cup
  sparing(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = seg(t, 0.22, 0.75);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Dropper at top
    rrect(ctx, cx - 14, cy - 92, 28, 30, 12, '#468c73');
    rrect(ctx, cx - 7, cy - 64, 14, 34, 4, '#e6e8f0', '#52566e', 2);
    // Single slow falling drop
    const dropPhase = (p2 * 2.5) % 1;
    if (p2 > 0 && p2 < 1) {
      const dy = lerp(cy - 24, cy + 40, dropPhase);
      ctx.fillStyle = '#56a2bf';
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
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 44, cy + 4); ctx.lineTo(cx - 44, cy + 58); ctx.lineTo(cx + 44, cy + 58); ctx.lineTo(cx + 44, cy + 4); ctx.stroke();

    drawTag(ctx, cx - 118, cy - 10, '一滴一滴省着用', '#468c73', '#fff', 13);
    drawTag(ctx, cx + 112, cy + 32, '水量很少 (不足)', '#6d748b', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 48, '节俭 · 缺乏', '#468c73', p3);
  },

  // 6. vigorous: strong ECG heartbeat + charging battery to 100%
  vigorous(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = easeOut(seg(t, 0.2, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // ECG pulse line
    ctx.save();
    ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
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
    rrect(ctx, bx - 12, by - 10, 24, 10, 3, '#41455d');
    rrect(ctx, bx - 32, by, 64, 96, 10, '#fff', '#31354c', 3.5);
    const pct = Math.round(lerp(15, 100, p2));
    const bh = (pct / 100) * 84;
    rrect(ctx, bx - 26, by + 90 - bh, 52, bh, 6, pct > 70 ? '#65ae84' : '#edaa44');
    ctx.fillStyle = '#25283e'; ctx.font = '800 15px Inter, sans-serif';
    ctx.textAlign = 'center'; ctx.fillText(`${pct}%`, bx, by + 52);

    // Lightning bolt
    if (p2 > 0.4) {
      ctx.fillStyle = '#edaa44';
      ctx.beginPath();
      ctx.moveTo(bx + 54, by + 8); ctx.lineTo(bx + 38, by + 34); ctx.lineTo(bx + 50, by + 34);
      ctx.lineTo(bx + 40, by + 60); ctx.lineTo(bx + 66, by + 26); ctx.lineTo(bx + 53, by + 26);
      ctx.closePath(); ctx.fill();
    }
    if (p3 > 0.05) drawStamp(ctx, cx - 70, cy - 58, '精力旺盛 · 强健', '#468c73', p3);
  },

  // 7. pore: magnifying glass scanning closely over dense book lines
  pore(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = seg(t, 0.2, 0.74);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Open book
    rrect(ctx, cx - 135, cy - 58, 270, 126, 10, '#fff', '#41455d', 3);
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 58); ctx.lineTo(cx, cy + 68); ctx.stroke();

    // Text lines
    for (let side = 0; side < 2; side++) {
      const lx = side === 0 ? cx - 115 : cx + 18;
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i === 2 && side === 1 && p2 > 0.4 ? '#7664bd' : '#98a1b9';
        rrect(ctx, lx, cy - 40 + i * 17, 94 - (i % 3) * 14, 6, 3, ctx.fillStyle);
      }
    }

    // Moving magnifying glass
    const gx = lerp(cx - 80, cx + 72, easeInOut(p2));
    const gy = cy - 10 + Math.sin(p2 * Math.PI * 3) * 20;
    ctx.save();
    ctx.fillStyle = 'rgba(99, 102, 241, 0.14)';
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(gx, gy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(gx + 24, gy + 24); ctx.lineTo(gx + 52, gy + 52); ctx.stroke();
    ctx.restore();

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '仔细研究 · 钻研', '#468c73', p3);
  },

  // 8. retard: speeding rocket/arrow pulled back & slowed by brake rope
  retard(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.25, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Road/track
    rrect(ctx, cx - 165, cy + 16, 330, 12, 6, '#ced5e2');
    // Moving block slowed down
    const bx = lerp(cx + 85, cx - 10, p2);
    // Elastic rope pulling left (re-)
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy - 4); ctx.lineTo(bx - 36, cy - 4); ctx.stroke();
    // Anchor post
    rrect(ctx, cx - 162, cy - 28, 16, 56, 4, '#41455d');
    // Vehicle/box
    rrect(ctx, bx - 36, cy - 28, 72, 42, 10, '#7664bd', '#1e1b4b', 2.5);
    ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif';
    ctx.textAlign = 'center';
    const spd = Math.round(lerp(120, 20, p2));
    ctx.fillText(`${spd} km/h`, bx, cy - 3);

    // Pull-back arrow
    drawArrow(ctx, bx - 44, cy - 42, bx - 105, cy - 42, '#eb6b6f', 3.5, 10);
    drawTag(ctx, bx - 74, cy - 64, 're(回) + tard(慢)', '#eb6b6f', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 90, cy - 62, '减速 · 延迟', '#7664bd', p3);
  },

  // 9. flexible: bamboo/rod flexing gracefully left and right without breaking
  flexible(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.66;
    const bend = Math.sin(seg(t, 0.18, 0.8) * Math.PI * 2.5) * 82;
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Base clamp
    rrect(ctx, cx - 34, cy, 68, 18, 6, '#41455d');
    // Flexible rod
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.quadraticCurveTo(cx + bend * 0.25, cy - 65, cx + bend, cy - 122);
    ctx.stroke();
    // Tip circle
    ctx.fillStyle = '#65ae84';
    ctx.beginPath(); ctx.arc(cx + bend, cy - 122, 11, 0, Math.PI * 2); ctx.fill();

    // Push force arrow
    if (Math.abs(bend) > 15) {
      const dir = bend > 0 ? 1 : -1;
      drawArrow(ctx, cx + bend - dir * 56, cy - 122, cx + bend - dir * 18, cy - 122, '#edaa44', 3.5, 9);
    }
    drawTag(ctx, cx - 105, cy - 26, 'flex(弯曲)不断', '#7664bd', '#fff', 13);
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 92, '灵活 · 易受影响', '#7664bd', p3);
  },

  // 10. deplete: glowing tank draining from 100% down to 0%
  deplete(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.48;
    const drain = easeInOut(seg(t, 0.22, 0.74));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    const pct = Math.round(lerp(100, 0, drain));
    // Tank frame
    rrect(ctx, cx - 58, cy - 68, 116, 126, 14, '#fff', '#41455d', 3.5);
    const fillH = (pct / 100) * 114;
    if (fillH > 1) {
      rrect(ctx, cx - 52, cy + 52 - fillH, 104, fillH, 8, pct > 30 ? '#3b82f6' : '#eb6b6f');
    }
    // Pouring stream out the bottom
    if (drain > 0.02 && drain < 0.98) {
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(cx - 5, cy + 58, 10, 34);
    }
    ctx.fillStyle = pct > 50 ? '#fff' : '#25283e';
    ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${pct}%`, cx, cy + 4);

    drawArrow(ctx, cx - 95, cy - 35, cx - 95, cy + 35, '#eb6b6f', 4, 11);
    drawTag(ctx, cx - 105, cy - 56, 'de(抽空)', '#eb6b6f', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 112, cy - 42, '耗尽 · 衰竭', '#eb6b6f', p3);
  },

  // 11. unavailing: pouring water into leaky bucket -> level stays 0
  unavailing(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = seg(t, 0.2, 0.78);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Top faucet pouring water
    rrect(ctx, cx - 70, cy - 84, 70, 14, 6, '#52566e');
    if (p2 > 0) {
      ctx.fillStyle = '#79bfd5';
      ctx.fillRect(cx - 5, cy - 70, 10, 74);
    }
    // Leaky bucket
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 46, cy - 8); ctx.lineTo(cx - 38, cy + 44); ctx.lineTo(cx + 38, cy + 44); ctx.lineTo(cx + 46, cy - 8); ctx.stroke();
    // Holes leaking out the bottom
    if (p2 > 0.05) {
      for (let dx of [-18, 0, 18]) {
        const dropY = cy + 46 + ((t * 140 + Math.abs(dx) * 3) % 34);
        ctx.fillStyle = '#56a2bf';
        ctx.beginPath(); ctx.arc(cx + dx, dropY, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.fillStyle = '#6d748b'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('结果 = 0', cx, cy + 24);

    drawTag(ctx, cx - 115, cy + 8, '桶底漏空', '#6d748b', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 46, '徒劳无果', '#eb6b6f', p3);
  },

  // 12. plunge: sharp vertical crash diving straight into water
  plunge(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const dive = easeInOut(seg(t, 0.25, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Water surface at bottom
    ctx.fillStyle = 'rgba(14, 165, 233, 0.22)';
    ctx.fillRect(cx - 170, cy + 22, 340, 62);
    ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 170, cy + 22); ctx.lineTo(cx + 170, cy + 22); ctx.stroke();

    // Chart line plunging straight down
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 140, cy - 54);
    ctx.lineTo(cx - 30, cy - 58);
    const tipY = lerp(cy - 58, cy + 56, dive);
    ctx.lineTo(cx - 10, tipY);
    ctx.stroke();

    // Arrowhead at tip
    drawArrow(ctx, cx - 10, tipY - 18, cx - 10, tipY + 6, '#eb6b6f', 4.5, 13);

    // Splash when hitting water
    if (dive > 0.65) {
      const sp = seg(dive, 0.65, 1);
      ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - 10, cy + 22, 12 + sp * 34, Math.PI, Math.PI * 2); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 96, cy - 42, '骤降 · 猛然刺入', '#eb6b6f', p3);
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
    rrect(ctx, -44, -34, 88, 68, 12, '#ffe4df', '#eb6b6f', 3);
    ctx.fillStyle = '#ce5463'; ctx.font = '800 28px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('! ! !', 0, 0);
    ctx.restore();

    // Crossed gaze line
    drawCross(ctx, cx - 20, cy - 8, 14, '#98a1b9', 3.5);

    // Person facing right, ignoring
    const px = lerp(cx + 55, cx + 85, p2);
    drawPerson(ctx, px, cy + 16, 1.15, '#41455d', { leftArm: 0.7, rightArm: 0.9 });
    drawTag(ctx, px + 18, cy - 52, '不看 · 不管', '#6d748b', '#fff', 12);

    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy + 62, '漠视 · 不关心', '#7664bd', p3);
  },

  // 14. dolt: head with jammed rusty gears and dim lightbulb + ?
  dolt(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const wobble = Math.sin(t * 24) * 0.08;
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Head silhouette
    ctx.fillStyle = '#f5f4f6'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Two jammed gears inside head
    drawGear(ctx, cx - 22, cy - 12, 22, 8, wobble, '#ced5e2', '#6d748b');
    drawGear(ctx, cx + 18, cy + 4, 20, 8, -wobble + 0.2, '#ced5e2', '#6d748b');
    drawCross(ctx, cx, cy - 4, 12, '#eb6b6f', 3.5);

    // Dim lightbulb above
    drawLightbulb(ctx, cx + 86, cy - 54, 0.95, 0);
    ctx.fillStyle = '#6d748b'; ctx.font = '800 28px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('?', cx - 84, cy - 48 + Math.sin(t * 8) * 6);

    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy + 46, '迟钝 · 笨蛋', '#468c73', p3);
  },

  // 15. unkempt: crossed-out comb vs wild messy hair & flying papers
  unkempt(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.25, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Comb on left with red X
    const combX = cx - 105, combY = cy - 6;
    rrect(ctx, combX - 36, combY - 12, 72, 12, 5, '#6d748b');
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = '#6d748b';
      ctx.fillRect(combX - 30 + i * 8.5, combY, 4, 18);
    }
    drawCross(ctx, combX, combY + 2, 24, '#eb6b6f', 4.5);
    drawTag(ctx, combX, combY + 46, 'un(没梳过)', '#eb6b6f', '#fff', 12);

    // Wild tangled hair head on right
    const hx = cx + 48, hy = cy + 6;
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#31354c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(hx, hy, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Wild zig-zag hair spikes
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = -Math.PI + (i / 11) * Math.PI;
      const len = 22 + (i % 3) * 14 * p2;
      const jiggle = Math.sin(t * 10 + i) * 5;
      ctx.beginPath();
      ctx.moveTo(hx + Math.cos(a) * 26, hy + Math.sin(a) * 26);
      ctx.lineTo(hx + Math.cos(a) * (26 + len) + jiggle, hy + Math.sin(a) * (26 + len));
      ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 115, cy - 58, '凌乱 · 无序', '#ce8837', p3);
  },

  // 16. jejune: empty dry bowl -> yawning Zzz
  jejune(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const p2 = seg(t, 0.25, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Empty gray bowl
    ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx - 50, cy - 6, 48, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx - 50, cy - 6, 48, 12, 0, 0, Math.PI * 2); ctx.fillStyle = '#f8fafc'; ctx.fill(); ctx.stroke();
    drawTag(ctx, cx - 50, cy + 62, '空碗无料 (jejunus)', '#6d748b', '#fff', 12);

    // Yawning face on right
    const fx = cx + 82, fy = cy - 6;
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(fx, fy, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Closed sleepy eyes
    ctx.beginPath(); ctx.moveTo(fx - 15, fy - 6); ctx.lineTo(fx - 5, fy - 6); ctx.moveTo(fx + 5, fy - 6); ctx.lineTo(fx + 15, fy - 6); ctx.stroke();
    // Yawning O mouth
    ctx.fillStyle = '#41455d';
    ctx.beginPath(); ctx.ellipse(fx, fy + 12, 7, 10 * (0.6 + 0.4 * Math.sin(t * 6)), 0, 0, Math.PI * 2); ctx.fill();
    // Floating Zzz
    if (p2 > 0) {
      ctx.fillStyle = '#6d748b'; ctx.font = '800 18px Inter, sans-serif';
      ctx.fillText('Z', fx + 34, fy - 24 - (p2 * 18));
      ctx.font = '800 14px Inter, sans-serif';
      ctx.fillText('z', fx + 48, fy - 38 - (p2 * 22));
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 10, cy - 72, '乏味 · 幼稚', '#ce8837', p3);
  },

  // 17. attest: witness raising hand + stamping VERIFIED seal on doc
  attest(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const stampP = easeBack(seg(t, 0.35, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Witness on left raising right hand
    drawPerson(ctx, cx - 100, cy + 16, 1.15, '#31354c', { rightArm: -1.2 });
    drawTag(ctx, cx - 100, cy - 58, 'test = 证人', '#7664bd', '#fff', 12);

    // Document on right
    rrect(ctx, cx - 10, cy - 64, 125, 134, 10, '#fff', '#41455d', 3);
    for (let i = 0; i < 4; i++) rrect(ctx, cx + 8, cy - 42 + i * 16, 86 - (i % 2) * 20, 6, 3, '#ced5e2');

    // Emerald VERIFIED stamp slamming down
    if (stampP > 0.05) drawStamp(ctx, cx + 52, cy + 36, 'VERIFIED ✓', '#468c73', stampP, -0.15);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 58, '证实 · 作证', '#7664bd', p3);
  },

  // 18. dwindle: 5 bars shrinking step-by-step down to tiny sliver
  dwindle(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.64;
    const p2 = seg(t, 0.18, 0.74);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    const heights = [120, 92, 64, 36, 12];
    const colors = ['#7664bd', '#9983d4', '#818cf8', '#a5b4fc', '#ced5e2'];
    for (let i = 0; i < 5; i++) {
      const show = easeOut(seg(p2, i * 0.16, i * 0.16 + 0.25));
      const bh = heights[i] * show;
      const bx = cx - 135 + i * 62;
      rrect(ctx, bx, cy - bh, 38, bh, 6, colors[i]);
    }
    // Downward trend arrow
    if (p2 > 0.2) {
      drawArrow(ctx, cx - 120, cy - 134, lerp(cx - 120, cx + 135, p2), lerp(cy - 134, cy - 26, p2), '#eb6b6f', 3.5, 11);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 90, cy - 110, '逐渐减少 ↘', '#468c73', p3);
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
    rrect(ctx, cx - 96, cy - 8, 76, 56, 4, '#ce8837', '#714731', 3);
    ctx.fillStyle = '#895533';
    ctx.beginPath(); ctx.moveTo(cx - 108, cy - 6); ctx.lineTo(cx - 58, cy - 48); ctx.lineTo(cx - 8, cy - 6); ctx.closePath(); ctx.fill();
    rrect(ctx, cx - 68, cy + 16, 20, 32, 3, '#fff1c8', '#714731', 2);

    // Crossed-out city skyscraper on right
    rrect(ctx, cx + 74, cy - 58, 56, 108, 4, '#e6e8f0', '#6d748b', 2.5);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) rrect(ctx, cx + 84 + c * 22, cy - 46 + r * 22, 12, 12, 2, '#98a1b9');
    if (p2 > 0.3) drawCross(ctx, cx + 102, cy - 4, 34, '#eb6b6f', 4.5);

    drawTag(ctx, cx - 58, cy - 66, 'rus = 乡村田园', '#468c73', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 92, cy - 66, '乡村的 · 质朴粗俗', '#ce8837', p3);
  },

  // 20. luxurious: velvet cushion with gleaming golden crown & diamonds
  luxurious(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const rise = easeBack(seg(t, 0.2, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Velvet pillow
    rrect(ctx, cx - 105, cy + 12, 210, 44, 22, '#855fa0', '#654278', 3);
    // Golden crown rising
    ctx.save();
    ctx.translate(cx, cy - 16);
    ctx.scale(rise, rise);
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-54, 24); ctx.lineTo(-64, -26); ctx.lineTo(-26, 2); ctx.lineTo(0, -40); ctx.lineTo(26, 2); ctx.lineTo(64, -26); ctx.lineTo(54, 24); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Jewels
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(0, 6, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#79bfd5'; ctx.beginPath(); ctx.arc(-28, 8, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(28, 8, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Sparkles
    drawSparkle(ctx, cx - 88, cy - 42, 10, '#edaa44', t * 4);
    drawSparkle(ctx, cx + 92, cy - 36, 12, '#edaa44', -t * 5);
    drawSparkle(ctx, cx, cy - 78, 9, '#f3c65d', t * 6);
    if (p3 > 0.05) drawStamp(ctx, cx + 104, cy + 48, '豪华 · 奢侈', '#ce8837', p3);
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
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 56, cy - 32); ctx.lineTo(cx - 56, cy + 62); ctx.lineTo(cx + 56, cy + 62); ctx.lineTo(cx + 56, cy - 32); ctx.stroke();

    // Falling single pink drop
    if (drop > 0 && drop < 1) {
      const dy = lerp(cy - 86, cy + 4, drop);
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(cx, dy, 7, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 115, cy - 42, '仅 1 滴微染', '#f43f5e', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 105, cy - 46, '着少量色彩', '#468c73', p3);
  },

  // 22. propensity: balance beam tipping forward, ball rolling naturally
  propensity(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const tilt = easeInOut(seg(t, 0.22, 0.65));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Fulcrum triangle
    ctx.fillStyle = '#52566e';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 24, cy + 42); ctx.lineTo(cx + 24, cy + 42); ctx.closePath(); ctx.fill();

    // Tilting beam
    const ang = tilt * 0.28;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    rrect(ctx, -125, -7, 250, 14, 7, '#7664bd');
    // Rolling ball accelerating down the slope
    const bx = lerp(-15, 92, easeInOut(seg(t, 0.32, 0.72)));
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(bx, -20, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    drawTag(ctx, cx - 102, cy - 68, 'pro(前) + pens(倾)', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 98, cy - 68, '倾向 · 癖好', '#7664bd', p3);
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
      ctx.fillStyle = '#79bfd5';
      ctx.beginPath(); ctx.arc(rx, ry, 4, 0, Math.PI * 2); ctx.fill();
    }
    // Sponge shifting from dry yellow to soaked deep blue
    const sw = 136 + soak * 16, sh = 66 + soak * 10;
    const r = Math.round(lerp(253, 14, soak));
    const g = Math.round(lerp(224, 165, soak));
    const b = Math.round(lerp(71, 233, soak));
    rrect(ctx, cx - sw / 2, cy - sh / 2, sw, sh, 16, `rgb(${r},${g},${b})`, '#377997', 3);
    // Sponge pores
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    [[-34, -10], [0, 8], [32, -8], [-16, 14], [22, 12]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 5, 0, Math.PI * 2); ctx.fill();
    });

    // Overflow drips once saturated
    if (soak > 0.75) {
      for (let dx of [-32, 0, 32]) {
        const dy = cy + sh / 2 + ((t * 140 + Math.abs(dx)) % 36);
        ctx.fillStyle = '#468cae';
        ctx.beginPath(); ctx.arc(cx + dx, dy, 5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawTag(ctx, cx, cy - 78, `含水量 ${Math.round(soak * 100)}%`, '#468cae', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 112, cy - 42, '饱和 · 浸透', '#468c73', p3);
  },

  // 24. secular: clouds/church fading out, worldly city lighting up
  secular(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.25, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Left: faded temple/church with X
    ctx.save();
    ctx.globalAlpha = lerp(1, 0.35, p2);
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 125, cy - 46); ctx.lineTo(cx - 95, cy - 10); ctx.lineTo(cx - 155, cy - 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    rrect(ctx, cx - 148, cy - 10, 46, 56, 3, '#e6e8f0', '#6d748b', 2.5);
    ctx.restore();
    if (p2 > 0.3) drawCross(ctx, cx - 125, cy + 10, 22, '#eb6b6f', 4);
    drawTag(ctx, cx - 125, cy + 66, '非宗教', '#6d748b', '#fff', 12);

    // Arrow to right
    drawArrow(ctx, cx - 58, cy + 10, cx - 8, cy + 10, '#ce8837', 3.5, 10);

    // Right: sunlit worldly city
    const buildings = [[cx + 15, 56], [cx + 52, 84], [cx + 90, 68], [cx + 126, 48]];
    buildings.forEach(([bx, bh], i) => {
      const hNow = bh * (0.4 + 0.6 * p2);
      rrect(ctx, bx, cy + 48 - hNow, 30, hNow, 4, i % 2 === 0 ? '#edaa44' : '#3b82f6', '#31354c', 2);
    });
    drawTag(ctx, cx + 84, cy + 66, '尘世人间 ✓', '#ce8837', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 64, '世俗的 · 尘世的', '#ce8837', p3);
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
    rrect(ctx, -36, -36, 72, 72, 8, '#41455d', '#25283e', 3);
    ctx.fillStyle = '#fff'; ctx.font = '700 14px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('SOLID', 0, 5);
    ctx.restore();

    drawArrow(ctx, cx - 42, cy + 12, cx + 12, cy + 12, '#e9874c', 4, 11);
    drawTag(ctx, cx - 16, cy - 14, '加热', '#e9874c', '#fff', 11);

    // Floating translucent gas particles on right
    for (let i = 0; i < 10; i++) {
      const px = cx + 45 + (i % 4) * 28 + Math.sin(t * 7 + i) * 10;
      const py = cy + 40 - p2 * 85 - (i % 3) * 18 + Math.cos(t * 6 + i) * 8;
      ctx.fillStyle = `rgba(56, 189, 248, ${0.25 + p2 * 0.55})`;
      ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 48, 'GAS 气化', '#468cae', p3);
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
        rrect(ctx, -16, -16, 32, 32, 5, blast > 0.2 ? '#fca5a5' : '#93c5fd', '#31354c', 2);
        ctx.restore();
      }
    }
    // Shockwave ring
    if (blast > 0.02 && blast < 0.85) {
      ctx.strokeStyle = `rgba(239, 68, 68, ${1 - blast})`;
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, blast * 130, 0, Math.PI * 2); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy, '大混乱 · 大破坏', '#ce5463', p3);
  },

  // 27. delegate: leader passing glowing task baton down to representative
  delegate(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const pass = easeInOut(seg(t, 0.25, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    drawPerson(ctx, cx - 105, cy + 8, 1.15, '#31354c', { rightArm: -0.2 });
    drawTag(ctx, cx - 105, cy - 60, '主管 / 委派方', '#52566e', '#fff', 12);

    drawPerson(ctx, cx + 105, cy + 8, 1.15, '#7664bd', { leftArm: -0.2 });
    drawTag(ctx, cx + 105, cy - 60, '代理人 (delegate)', '#7664bd', '#fff', 12);

    // Moving task card/baton
    const tx = lerp(cx - 72, cx + 72, pass);
    const ty = cy - 12 - Math.sin(pass * Math.PI) * 34;
    rrect(ctx, tx - 32, ty - 16, 64, 32, 8, '#f3c65d', '#ad6a33', 2.5);
    ctx.fillStyle = '#714731'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('权力/任务', tx, ty + 4);

    drawArrow(ctx, cx - 55, cy + 36, cx + 55, cy + 36, '#7664bd', 3, 10);
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 68, '移交 · 代表', '#7664bd', p3);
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
    ctx.fillStyle = '#6d748b';
    ctx.beginPath(); ctx.moveTo(cx - 160, cy - 64); ctx.lineTo(cx - gap, cy - 18); ctx.lineTo(cx - gap, cy + 18); ctx.lineTo(cx - 160, cy + 64); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 160, cy - 64); ctx.lineTo(cx + gap, cy - 18); ctx.lineTo(cx + gap, cy + 18); ctx.lineTo(cx + 160, cy + 64); ctx.closePath(); ctx.fill();

    // Red inward pressure arrows
    drawArrow(ctx, cx - 135, cy, cx - gap - 10, cy, '#eb6b6f', 3.5, 9);
    drawArrow(ctx, cx + 135, cy, cx + gap + 10, cy, '#eb6b6f', 3.5, 9);

    // Tiny boat squeezing through
    ctx.fillStyle = '#edaa44';
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 6); ctx.lineTo(cx + 12, cy - 6); ctx.lineTo(cx + 8, cy + 8); ctx.lineTo(cx - 8, cy + 8); ctx.closePath(); ctx.fill();

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 58, '狭窄海峡 → 窘境痛苦', '#468c73', p3);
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
    rrect(ctx, cx - 150, cy - 52, 126, 102, 10, '#fff1c8', '#ad6a33', 3);
    drawSparkle(ctx, cx - 87, cy - 10, 22, '#edaa44', t * 2);
    drawTag(ctx, cx - 87, cy + 32, '① 传奇传说', '#ad6a33', '#fff', 12);
    ctx.restore();

    // Right: Map Legend box
    ctx.save();
    ctx.globalAlpha = p2;
    rrect(ctx, cx + 22, cy - 52, 132, 102, 10, '#fff', '#517baa', 3);
    const items = [['#eb6b6f', '▲ 山峰'], ['#3b82f6', '≈ 河流'], ['#65ae84', '● 森林']];
    items.forEach(([col, lbl], i) => {
      ctx.fillStyle = col; ctx.font = '700 13px Inter, "PingFang SC", sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(lbl, cx + 40, cy - 26 + i * 22);
    });
    drawTag(ctx, cx + 88, cy + 32, '② 地图图例', '#517baa', '#fff', 12);
    ctx.restore();

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 70, 'legenda = 必读之物', '#ce8837', p3);
  },

  // 30. exuberant: joyful fountain bursting with colorful confetti & stars
  exuberant(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.62;
    const burst = easeOut(seg(t, 0.2, 0.74));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Overflowing bowl/cup
    rrect(ctx, cx - 44, cy - 8, 88, 52, 12, '#7664bd', '#1e1b4b', 3);
    ctx.fillStyle = '#fff'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('UBER', cx, cy + 22);

    // Bursting particles
    const cols = ['#edaa44', '#d8759c', '#65ae84', '#3b82f6', '#8b5cf6'];
    for (let i = 0; i < 14; i++) {
      const ang = -Math.PI * 0.88 + (i / 13) * Math.PI * 0.76;
      const dist = burst * (65 + (i % 3) * 35);
      const px = cx + Math.cos(ang) * dist;
      const py = cy - 10 + Math.sin(ang) * dist + burst * burst * 28;
      drawSparkle(ctx, px, py, 7 + (i % 3) * 3, cols[i % cols.length], t * 5 + i);
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 82, '热情洋溢 · 大量充分', '#7664bd', p3);
  },

  // 31. frail: thin delicate glass goblet swaying in breeze with hairline crack
  frail(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const sway = Math.sin(t * 10) * 0.12 * seg(t, 0.2, 0.8);
    const crack = seg(t, 0.45, 0.72);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Breeze lines from left
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const wx = cx - 150 + ((t * 140 + i * 35) % 85);
      ctx.beginPath(); ctx.moveTo(wx, cy - 45 + i * 24); ctx.lineTo(wx + 32, cy - 45 + i * 24); ctx.stroke();
    }

    // Thin fragile glass
    ctx.save();
    ctx.translate(cx, cy + 52);
    ctx.rotate(sway);
    ctx.strokeStyle = '#79bfd5'; ctx.fillStyle = 'rgba(224, 242, 254, 0.7)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-26, -104); ctx.lineTo(-22, -58); ctx.quadraticCurveTo(0, -40, 22, -58); ctx.lineTo(26, -104); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(0, 0); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke();
    // Hairline crack
    if (crack > 0.1) {
      ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(6, -98); ctx.lineTo(-2, -82); ctx.lineTo(8, -70); ctx.stroke();
    }
    ctx.restore();

    if (p3 > 0.05) drawStamp(ctx, cx + 104, cy - 48, '虚弱 · 易碎渺茫', '#468c73', p3);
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
    ctx.strokeStyle = heal > 0.55 ? '#468c73' : '#ce5463';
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

    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 52, '治疗的 · 有疗效', '#468c73', p3);
  },

  // 33. resourceful: brick wall blocked -> spare planks assemble into ladder
  resourceful(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.58;
    const build = easeOut(seg(t, 0.24, 0.56));
    const climb = easeInOut(seg(t, 0.56, 0.78));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Tall brick wall in center
    rrect(ctx, cx + 10, cy - 92, 42, 134, 4, '#f87171', '#873448', 3);
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = '#873448'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx + 10, cy - 68 + i * 24); ctx.lineTo(cx + 52, cy - 68 + i * 24); ctx.stroke();
    }
    // Ladder assembling
    if (build > 0.05) {
      ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 5;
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
    drawPerson(ctx, px, py, 0.95, '#468c73');
    drawLightbulb(ctx, px - 28, py - 46, 0.7, build);

    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 62, '机智 · 有创造力', '#468c73', p3);
  },

  // 34. iconoclast: hammer smashing old statue on pedestal
  iconoclast(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const swing = easeInOut(seg(t, 0.25, 0.50));
    const shatter = easeOut(seg(t, 0.48, 0.78));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Pedestal
    rrect(ctx, cx + 12, cy + 6, 78, 42, 4, '#ced5e2', '#52566e', 2.5);
    // Statue (intact before hit, shards after)
    if (shatter < 0.08) {
      rrect(ctx, cx + 32, cy - 58, 38, 64, 10, '#e6e8f0', '#52566e', 2.5);
      ctx.fillStyle = '#52566e'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('ICON', cx + 51, cy - 24);
    } else {
      const shards = [[-30, -40], [35, -45], [55, -10], [-10, -65], [20, 12]];
      shards.forEach(([dx, dy], i) => {
        ctx.save();
        ctx.translate(cx + 51 + dx * shatter, cy - 28 + dy * shatter);
        ctx.rotate(shatter * (i - 2));
        rrect(ctx, -10, -10, 20, 20, 3, '#ced5e2', '#52566e', 2);
        ctx.restore();
      });
    }
    // Rebel swinging hammer
    drawPerson(ctx, cx - 72, cy + 12, 1.1, '#7664bd', { rightArm: lerp(-1.3, 0.2, swing) });
    ctx.save();
    ctx.translate(cx - 50, cy - 12);
    ctx.rotate(lerp(-1.4, 0.5, swing));
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(54, -22); ctx.stroke();
    rrect(ctx, 44, -36, 22, 18, 4, '#eb6b6f', '#7f1d1d', 2);
    ctx.restore();

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 78, '打破偶像 · 特立独行', '#7664bd', p3);
  },

  // 35. reticent: zipper zipping cleanly across mouth -> quiet "..."
  reticent(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const zip = easeInOut(seg(t, 0.24, 0.66));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Face circle
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#31354c'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 62, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#31354c';
    ctx.beginPath(); ctx.arc(cx - 20, cy - 20, 5, 0, Math.PI * 2); ctx.arc(cx + 20, cy - 20, 5, 0, Math.PI * 2); ctx.fill();

    // Mouth line with zipper teeth
    const mx1 = cx - 32, mx2 = cx + 32, my = cy + 18;
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(mx1, my); ctx.lineTo(mx2, my); ctx.stroke();
    const curX = lerp(mx1, mx2, zip);
    for (let x = mx1 + 4; x < curX; x += 8) {
      ctx.fillStyle = '#7664bd';
      ctx.fillRect(x, my - 6, 4, 12);
    }
    // Zipper pull tab
    rrect(ctx, curX - 5, my - 8, 12, 18, 3, '#7664bd');

    // Quiet ellipsis bubble
    if (zip > 0.6) drawTag(ctx, cx + 96, cy - 42, '. . .', '#41455d', '#fff', 18);
    if (p3 > 0.05) drawStamp(ctx, cx - 102, cy - 52, '沉默不语', '#7664bd', p3);
  },

  // 36. precipice: steep sheer cliff edge dropping into deep chasm
  precipice(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.22, 0.70));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Sheer cliff on left
    ctx.fillStyle = '#6d748b'; ctx.strokeStyle = '#31354c'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 170, cy - 26); ctx.lineTo(cx - 8, cy - 26);
    ctx.lineTo(cx + 4, cy + 78); ctx.lineTo(cx - 170, cy + 78); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Person peeking over edge
    drawPerson(ctx, cx - 36, cy - 60, 0.95, '#31354c');
    // Steep downward arrow into abyss
    const ay2 = lerp(cy - 20, cy + 68, p2);
    drawArrow(ctx, cx + 34, cy - 24, cx + 34, ay2, '#eb6b6f', 4.5, 12);
    drawTag(ctx, cx + 98, cy + 20, '90° 绝壁深渊', '#eb6b6f', '#fff', 12);

    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy - 60, '悬崖峭壁', '#7664bd', p3);
  },

  // 37. fad: viral hype spike shooting straight up then crashing flat
  fad(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.62;
    const p2 = seg(t, 0.16, 0.76);
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Axes
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 20); ctx.lineTo(cx + 150, cy + 20);
    ctx.moveTo(cx - 150, cy + 20); ctx.lineTo(cx - 150, cy - 110); ctx.stroke();

    // Spike curve
    const pts = [
      [cx - 140, cy + 14], [cx - 75, cy + 12], [cx - 25, cy - 98],
      [cx + 25, cy + 12], [cx + 135, cy + 14]
    ];
    ctx.strokeStyle = '#d8759c'; ctx.lineWidth = 4.5; ctx.lineJoin = 'round';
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

    if (p2 > 0.45) drawTag(ctx, cx - 25, cy - 118, '🔥 瞬间爆火', '#d8759c', '#fff', 12);
    if (p2 > 0.75) drawTag(ctx, cx + 92, cy - 8, '❄️ 迅速过气', '#6d748b', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy - 72, '短暂流行', '#468c73', p3);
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
    drawSparkle(ctx, sx, sy, 22, '#edaa44', t * 2);

    // Devoted person on left
    drawPerson(ctx, cx - 72, cy + 16, 1.15, '#895533', { rightArm: -0.9 });
    // Beams of devotion
    ctx.save();
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.lineDashOffset = -t * 50;
    ctx.beginPath(); ctx.moveTo(cx - 42, cy - 12); ctx.lineTo(sx - 24, sy + 14); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 72, cy - 58, 'vot = 虔诚誓言', '#ce8837', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 85, cy + 40, '崇拜者 · 信徒', '#ce8837', p3);
  },

  // 39. self-absorbed: all arrows pointing inward to "ME" in mirror
  'self-absorbed'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p2 = easeInOut(seg(t, 0.2, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Faded others on edges
    ctx.save(); ctx.globalAlpha = lerp(0.8, 0.22, p2);
    drawPerson(ctx, cx - 135, cy + 12, 0.85, '#98a1b9');
    drawPerson(ctx, cx + 135, cy + 12, 0.85, '#98a1b9');
    ctx.restore();

    // Central spotlight & mirror bubble
    ctx.fillStyle = 'rgba(79, 70, 229, 0.12)';
    ctx.beginPath(); ctx.arc(cx, cy, 56, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx - 34, cy - 34, 68, 68, 34, '#eef2ff', '#7664bd', 3.5);
    ctx.fillStyle = '#7664bd'; ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('ME', cx, cy + 1);

    // 4 arrows pointing inward to ME
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      const r1 = lerp(92, 74, p2), r2 = 44;
      drawArrow(ctx, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, '#7664bd', 3, 9);
    }
    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '自恋 · 自私', '#468c73', p3);
  },

  // 40. crow: proud rooster on #1 podium broadcasting sound waves
  crow(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.58;
    const hop = easeBack(seg(t, 0.18, 0.5));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // #1 Podium
    rrect(ctx, cx - 50, cy + 4, 100, 48, 8, '#f3c65d', '#ad6a33', 3);
    ctx.fillStyle = '#714731'; ctx.font = '800 24px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('#1', cx, cy + 36);

    // Stylized proud bird/rooster
    const by = lerp(cy - 10, cy - 26, hop);
    ctx.fillStyle = '#e9874c'; ctx.strokeStyle = '#9a3412'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx - 4, by, 26, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 16, by - 16, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Red comb
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(cx + 14, by - 31, 6, 0, Math.PI * 2); ctx.fill();
    // Beak
    ctx.fillStyle = '#f3cc64';
    ctx.beginPath(); ctx.moveTo(cx + 28, by - 19); ctx.lineTo(cx + 42, by - 15); ctx.lineTo(cx + 28, by - 11); ctx.closePath(); ctx.fill();

    // Sound waves
    for (let i = 1; i <= 3; i++) {
      const r = 14 + i * 14 + (t * 24) % 10;
      ctx.strokeStyle = `rgba(234, 88, 12, ${0.85 - i * 0.22})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx + 42, by - 16, r, -0.6, 0.6); ctx.stroke();
    }
    if (p3 > 0.05) drawStamp(ctx, cx - 96, cy - 64, '自鸣得意 · 高兴', '#ce8837', p3);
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
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -64); ctx.lineTo(54, -44); ctx.lineTo(48, 18); ctx.quadraticCurveTo(0, 62, 0, 62);
    ctx.quadraticCurveTo(0, 62, -48, 18); ctx.lineTo(-54, -44); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Big checkmark
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-20, 2); ctx.lineTo(-4, 18); ctx.lineTo(24, -18); ctx.stroke();
    ctx.restore();

    drawTag(ctx, cx - 112, cy - 44, '挺身背书', '#ce8837', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy + 44, '担保 · 声称为真', '#468c73', p3);
  },

  // 42. ineffable: glowing aurora sky + dissolving speech bubbles "???"
  ineffable(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const p2 = easeInOut(seg(t, 0.2, 0.75));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Starburst / aurora backdrop
    const g = ctx.createRadialGradient(cx - 58, cy - 10, 8, cx - 58, cy - 10, 85);
    g.addColorStop(0, '#bea0db'); g.addColorStop(0.5, 'rgba(56, 189, 248, 0.4)'); g.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx - 58, cy - 10, 85, 0, Math.PI * 2); ctx.fill();
    drawSparkle(ctx, cx - 58, cy - 10, 26, '#fff', t * 2);
    drawSparkle(ctx, cx - 95, cy - 38, 10, '#fde047', -t * 3);

    // Speech bubble fading & crossed out
    const bx = cx + 82, by = cy - 12;
    ctx.save();
    ctx.globalAlpha = lerp(1, 0.45, p2);
    rrect(ctx, bx - 52, by - 28, 104, 52, 16, '#fff', '#7664bd', 3);
    ctx.fillStyle = '#7664bd'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Words...', bx, by + 4);
    ctx.restore();
    if (p2 > 0.35) drawCross(ctx, bx, by, 22, '#eb6b6f', 4);

    if (p3 > 0.05) drawStamp(ctx, cx + 52, cy + 56, '难以言表', '#7664bd', p3);
  },

  // 43. stigmatize: hot red branding stamp pressing "污名" onto clean figure
  stigmatize(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const press = easeInOut(seg(t, 0.25, 0.58));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Clean card/person silhouette
    rrect(ctx, cx - 72, cy - 58, 144, 118, 14, '#fff', '#ced5e2', 3);
    drawPerson(ctx, cx, cy + 8, 1.0, '#6d748b');

    // Descending red stamp
    const sy = lerp(cy - 105, cy + 4, press);
    if (press < 0.98) {
      rrect(ctx, cx - 44, sy - 22, 88, 22, 6, '#873448');
    }
    if (press > 0.7) {
      drawStamp(ctx, cx, cy + 4, 'STIGMA 污名', '#ce5463', easeBack(seg(press, 0.7, 1)), -0.12);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy - 56, '使蒙上污名', '#ce5463', p3);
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
      drawArrow(ctx, x1, y, x1 + 95, y, '#98a1b9', 3.5, 10);
    }
    drawTag(ctx, cx + 105, cy - 44, '主流正统 →', '#6d748b', '#fff', 12);

    // Lone rebel crimson arrow going left!
    const rx1 = lerp(cx + 40, cx + 10, split);
    drawArrow(ctx, rx1, cy + 10, rx1 - 125 * Math.max(0.3, split), cy + 10, '#ce5463', 5, 13);
    drawTag(ctx, cx - 92, cy + 42, '← 逆流异见', '#ce5463', '#fff', 12);

    if (p3 > 0.05) drawStamp(ctx, cx + 88, cy + 52, '异教 · 异端观点', '#ce8837', p3);
  },

  // 45. insight: X-ray lens sweeping over opaque box revealing golden gears inside
  insight(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const scan = easeInOut(seg(t, 0.2, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Opaque dark box
    rrect(ctx, cx - 92, cy - 56, 184, 112, 14, '#31354c', '#25283e', 3);

    // X-ray circular lens revealing inner golden gears
    const lx = lerp(cx - 72, cx + 64, scan);
    ctx.save();
    ctx.beginPath(); ctx.arc(lx, cy, 46, 0, Math.PI * 2); ctx.clip();
    rrect(ctx, cx - 92, cy - 56, 184, 112, 14, '#eef2ff');
    drawGear(ctx, cx - 18, cy - 6, 26, 9, t * 3, '#f3c65d', '#ad6a33');
    drawGear(ctx, cx + 26, cy + 12, 20, 8, -t * 3.8, '#79bfd5', '#468cae');
    ctx.restore();

    // Lens ring
    ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(lx, cy, 46, 0, Math.PI * 2); ctx.stroke();
    drawTag(ctx, cx - 110, cy - 68, 'in(内) + sight(看)', '#7664bd', '#fff', 12);
    if (p3 > 0.05) drawStamp(ctx, cx + 102, cy - 64, '深刻洞察', '#7664bd', p3);
  },

  // 46. ascetic: temptations pushed away with X while meditating calmly
  ascetic(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.54;
    const repel = easeOut(seg(t, 0.24, 0.7));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Serene halo & meditating figure in center
    ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
    ctx.beginPath(); ctx.arc(cx, cy - 12, 46 + Math.sin(t * 5) * 4, 0, Math.PI * 2); ctx.fill();
    drawPerson(ctx, cx, cy + 12, 1.05, '#714731', { leftArm: 0.9, rightArm: -0.9 });

    // Temptations pushed outward with red X
    const d = lerp(65, 118, repel);
    // Gold coin left
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - d, cy - 12, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#714731'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('$', cx - d, cy - 6);
    drawCross(ctx, cx - d, cy - 12, 18, '#eb6b6f', 3.5);

    // Cake/feast right
    rrect(ctx, cx + d - 20, cy - 28, 40, 32, 6, '#f472b6', '#be185d', 2.5);
    drawCross(ctx, cx + d, cy - 12, 18, '#eb6b6f', 3.5);

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '苦行 · 禁欲克己', '#ce8837', p3);
  },

  // 47. shred: paper feeding into shredder -> isolating 1 tiny sliver
  shred(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.5;
    const feed = easeInOut(seg(t, 0.2, 0.68));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Paper sheet going down
    rrect(ctx, cx - 42, lerp(cy - 82, cy - 28, feed), 84, 58, 4, '#fff', '#6d748b', 2.5);
    // Shredder bar
    rrect(ctx, cx - 68, cy - 10, 136, 26, 8, '#41455d');
    // Shredded thin strips falling out
    for (let i = 0; i < 7; i++) {
      const sx = cx - 36 + i * 12;
      const sh = feed * (38 + (i % 2) * 14);
      ctx.fillStyle = i === 3 ? '#65ae84' : '#ced5e2';
      ctx.fillRect(sx, cy + 16, 5, sh);
    }
    // Highlight circle around 1 tiny sliver
    if (feed > 0.65) {
      ctx.strokeStyle = '#468c73'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx + 2, cy + 42, 18, 0, Math.PI * 2); ctx.stroke();
      drawTag(ctx, cx + 88, cy + 44, '仅一丝碎屑', '#468c73', '#fff', 12);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 104, cy - 52, '极少量', '#468c73', p3);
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
    ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 3.5; ctx.setLineDash([7, 7]);
    ctx.beginPath();
    ctx.moveTo(stops[0][0], stops[0][1]);
    for (let i = 1; i < stops.length; i++) ctx.lineTo(stops[i][0], stops[i][1]);
    ctx.stroke();
    ctx.restore();

    stops.forEach(([sx, sy, lbl]) => {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(sx, sy, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#41455d'; ctx.font = '700 12px Inter, "PingFang SC", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(lbl, sx, sy + 24);
    });

    // Moving walker along segments
    const segIdx = Math.min(2, Math.floor(walk * 3));
    const localT = (walk * 3) - segIdx;
    const wx = lerp(stops[segIdx][0], stops[segIdx + 1][0], localT);
    const wy = lerp(stops[segIdx][1], stops[segIdx + 1][1], localT) - 24;
    drawPerson(ctx, wx, wy, 0.78, '#7664bd');

    if (p3 > 0.05) drawStamp(ctx, cx, cy - 72, '巡游 · 四处游历', '#7664bd', p3);
  },

  // 49. interdict: moving arrow stopped dead by red barrier stepping in between
  interdict(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const stopP = easeBack(seg(t, 0.28, 0.58));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Target box on right
    rrect(ctx, cx + 92, cy - 28, 62, 56, 10, '#e6e8f0', '#6d748b', 2.5);
    ctx.fillStyle = '#52566e'; ctx.font = '700 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('目标', cx + 123, cy + 4);

    // Arrow rushing from left, stopped at center
    const ax2 = lerp(cx - 125, cx - 28, easeOut(seg(t, 0.12, 0.42)));
    drawArrow(ctx, cx - 155, cy, ax2, cy, '#3b82f6', 5, 12);

    // Red barrier dropping RIGHT in the middle (inter-)
    if (stopP > 0.05) {
      rrect(ctx, cx - 10, cy - 62 * stopP, 20, 124 * stopP, 8, '#eb6b6f');
      drawTag(ctx, cx, cy - 72, '⛔ STOP! (inter+dict)', '#ce5463', '#fff', 12);
    }
    if (p3 > 0.05) drawStamp(ctx, cx + 82, cy + 56, '禁止 · 阻止', '#ce5463', p3);
  },

  // 50. ingenious: head with spinning gears launching 3 bright golden lightbulbs
  ingenious(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.56;
    const p2 = easeOut(seg(t, 0.22, 0.72));
    const p3 = easeBack(seg(t, 0.72, 0.92));

    // Head outline
    ctx.fillStyle = '#eef2ff'; ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 54, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Fast spinning gears inside
    drawGear(ctx, cx - 16, cy, 20, 8, t * 5, '#818cf8', '#312e81');
    drawGear(ctx, cx + 18, cy + 14, 16, 7, -t * 6.2, '#f3c65d', '#ad6a33');

    // 3 lightbulbs popping out above
    const bulbs = [[-76, -68, 0.25], [0, -86, 0.4], [76, -68, 0.55]];
    bulbs.forEach(([dx, dy, start]) => {
      const k = easeBack(seg(t, start, start + 0.22));
      if (k > 0.05) drawLightbulb(ctx, cx + dx * k, cy + dy * k, 0.9 * k, k);
    });
    if (p3 > 0.05) drawStamp(ctx, cx + 108, cy + 48, '聪明 · 有创造力', '#7664bd', p3);
  }
});
