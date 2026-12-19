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
    ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 2; ctx.beginPath();
    for (let a = 0; a < Math.PI * 4.5 * p1; a += 0.15) {
      const r = 2 + a * 1.9; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.stroke(); ctx.restore();
    // Giant stone hourglass centered slightly right, sand draining past memory boundary
    const hx = cx + 18, hy = cy - 14;
    rrect(ctx, hx - 34, hy - 54, 68, 8, 3, '#8560b2', '#4C1D95', 1.5);
    rrect(ctx, hx - 34, hy + 46, 68, 8, 3, '#8560b2', '#4C1D95', 1.5);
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
    drawArrow(ctx, cx + 115, cy + 44, cx - 45 - 65 * p2, cy + 44, '#906bc1', 2.2, 8);
    drawTag(ctx, cx + 112, cy - 54, '记忆起点', '#EDE9FE', '#5B21B6', 11);
    drawTag(ctx, cx - 102, cy - 60, '太古洪荒', '#906bc1', '#fffdf9', 11);
    if (p3 > 0) drawStamp(ctx, cx + 88, cy + 16, '远古无从记忆', '#8560b2', p3, -0.09);
    ctx.restore();
  },

  'truce'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two opposing figures on left and right
    drawPerson(ctx, cx - 110, cy + 10, 0.95 * p1, '#ce5463', {});
    drawPerson(ctx, cx + 110, cy + 10, 0.95 * p1, '#468cae', {});
    // Crossed swords that lower down as p2 progresses
    const swAng = lerp(0.55, 1.42, p2);
    for (const dir of [-1, 1]) {
      ctx.save(); ctx.translate(cx + dir * 72, cy + 18); ctx.rotate(dir * swAng);
      ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-dir * 52, -48); ctx.stroke();
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-dir * 8, -16); ctx.lineTo(dir * 8, 2); ctx.stroke();
      ctx.restore();
    }
    // White truce flag rising in the center
    const flagY = lerp(cy + 42, cy - 62, p2);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy + 44); ctx.lineTo(cx, flagY); ctx.stroke();
    if (p2 > 0.1) {
      const fw = 52 * p2, wave = Math.sin(t * 14) * 3;
      ctx.fillStyle = '#fffdf9'; ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, flagY);
      ctx.quadraticCurveTo(cx + fw * 0.5, flagY - 6 + wave, cx + fw, flagY + wave);
      ctx.lineTo(cx + fw, flagY + 28 + wave);
      ctx.quadraticCurveTo(cx + fw * 0.5, flagY + 22 + wave, cx, flagY + 28);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Parchment truce treaty unfurling at bottom center
    const pw = 110 * p2;
    if (pw > 8) {
      rrect(ctx, cx - pw * 0.5, cy + 12, pw, 32, 5, '#fff1c8', '#ce8837', 1.6);
      ctx.fillStyle = '#56a2bf'; ctx.beginPath(); ctx.arc(cx, cy + 28, 6 * p2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 108, cy - 58, '战火对峙', '#ffe4df', '#ab3d52', 11);
    drawTag(ctx, cx + 108, cy - 58, '停火握手', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 12, '立约暂止干戈', '#468cae', p3, -0.06);
    ctx.restore();
  },

  'secluded'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left side: noisy city skyline + jagged sound arcs
    const bldgs = [[-148, 42, 20], [-124, 62, 22], [-98, 48, 20]];
    bldgs.forEach(([bx, bh, bw]) => rrect(ctx, cx + bx, cy + 48 - bh * p1, bw, bh * p1, 2, '#98a1b9', '#6d748b', 1.2));
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 1.8;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.arc(cx - 78, cy - 10, 12 + i * 9, -0.6, 0.6); ctx.stroke();
    }
    // Center: tall stone garden wall rising to block noise
    const wallH = 112 * p2;
    rrect(ctx, cx - 22, cy + 50 - wallH, 24, wallH, 4, '#52566e', '#41455d', 1.8);
    // Ivy leaves clinging to the wall
    if (p2 > 0.3) {
      ctx.fillStyle = '#65ae84';
      for (let i = 0; i < 5; i++) {
        ctx.beginPath(); ctx.ellipse(cx - 8 + (i % 2) * 8, cy + 36 - i * 20, 6, 3.5, 0.4, 0, Math.PI * 2); ctx.fill();
      }
    }
    // Right side: tranquil pine forest + secluded cabin with warm glowing window
    const trees = [[42, 34], [126, 40], [148, 28]];
    trees.forEach(([tx, th]) => {
      ctx.fillStyle = '#468c73'; ctx.beginPath();
      ctx.moveTo(cx + tx, cy + 48 - th * p1); ctx.lineTo(cx + tx - 14, cy + 48); ctx.lineTo(cx + tx + 14, cy + 48); ctx.closePath(); ctx.fill();
    });
    rrect(ctx, cx + 56, cy + 8, 56, 40, 3, '#fff1c8', '#895533', 1.8);
    ctx.fillStyle = '#047857'; ctx.beginPath();
    ctx.moveTo(cx + 48, cy + 10); ctx.lineTo(cx + 84, cy - 22); ctx.lineTo(cx + 120, cy + 10); ctx.closePath(); ctx.fill();
    rrect(ctx, cx + 76, cy + 20, 16, 16, 2, '#f3c65d', '#ad6a33', 1.2);
    if (p2 > 0.5) drawSparkle(ctx, cx + 104, cy - 32, 6, '#34D399', t * 3);
    drawTag(ctx, cx - 112, cy - 66, '闹市喧嚣', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 88, cy - 66, '幽林秘境', '#D1FAE5', '#065F46', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy - 28, '闭门隔绝尘嚣', '#468c73', p3, 0.07);
    ctx.restore();
  },

  'dependable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Choppy sea waves across upper middle
    ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 2.4; ctx.beginPath();
    for (let x = -155; x <= 155; x += 6) {
      const y = cy - 34 + Math.sin(x * 0.06 + t * 8) * lerp(8, 3, p2);
      x === -155 ? ctx.moveTo(cx + x, y) : ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    // Boat rocking less and less as anchor locks onto seabed
    const rock = Math.sin(t * 10) * lerp(0.28, 0.02, p2);
    ctx.save(); ctx.translate(cx, cy - 42); ctx.rotate(rock);
    ctx.fillStyle = '#3e659d'; ctx.beginPath();
    ctx.moveTo(-36, -6); ctx.lineTo(36, -6); ctx.lineTo(24, 10); ctx.lineTo(-24, 10); ctx.closePath(); ctx.fill();
    rrect(ctx, -14, -20, 28, 14, 3, '#e0ecf7', '#3b5684', 1.5);
    ctx.restore();
    // Seabed bedrock
    rrect(ctx, cx - 155, cy + 44, 310, 18, 4, '#ced5e2', '#6d748b', 1.4);
    // Heavy iron anchor dropping down and locking into bedrock
    const ay = lerp(cy - 18, cy + 32, p2);
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2.6; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(cx, cy - 32); ctx.lineTo(cx, ay - 14); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#1E3A8A'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, ay - 14); ctx.lineTo(cx, ay + 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 12, ay - 6); ctx.lineTo(cx + 12, ay - 6); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, ay - 2, 18, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
    // Stability glow ring when anchored
    if (p2 > 0.7) { drawSparkle(ctx, cx - 32, cy + 28, 6, '#517baa', t * 2); drawSparkle(ctx, cx + 32, cy + 28, 6, '#517baa', -t * 2); }
    drawTag(ctx, cx - 110, cy - 68, '风浪飘摇', '#def2f5', '#377997', 11);
    drawTag(ctx, cx + 106, cy + 18, '稳若磐石', '#e0ecf7', '#3b5684', 11);
    if (p3 > 0) drawStamp(ctx, cx + 82, cy - 34, '稳重值得托付', '#3e659d', p3, -0.07);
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
      ctx.fillStyle = p2 > 0.65 ? '#873448' : '#eb6b6f';
      ctx.beginPath(); ctx.arc(x, y, lerp(6.5, 8.5, p2), 0, Math.PI * 2); ctx.fill();
    });
    if (p2 > 0.45) {
      ctx.fillStyle = `rgba(127,29,29,${(p2 - 0.45) * 1.4})`;
      ctx.beginPath(); ctx.ellipse(cx, cy, 26 * p2, 20 * p2, 0.2, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 112, cy - 68, '散漫流动', '#ffe4df', '#ce5463', 11);
    drawTag(ctx, cx + 112, cy - 68, '聚拢凝块', '#873448', '#fffdf9', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '微粒聚拢凝结', '#ab3d52', p3, -0.05);
    ctx.restore();
  },

  'castigate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Faulty target block on the right
    const shake = p2 > 0.55 && p2 < 0.9 ? Math.sin(t * 70) * 4 : 0;
    rrect(ctx, cx + 38 + shake, cy - 12, 76, 56, 8, '#ffe4df', '#873448', 2.2);
    drawTag(ctx, cx + 76 + shake, cy + 16, '过错失职', '#873448', '#fffdf9', 11);
    // Heavy judge gavel swinging down from top-left
    const swing = lerp(-1.05, 0.18, p2);
    ctx.save(); ctx.translate(cx - 58, cy + 28); ctx.rotate(swing);
    rrect(ctx, -6, -78, 12, 78, 4, '#714731', '#451A03', 1.4);
    rrect(ctx, -28, -94, 56, 24, 6, '#ab3d52', '#7F1D1D', 2);
    ctx.restore();
    // Impact shockwave bolts when gavel lands
    if (p2 > 0.55) {
      const imp = (p2 - 0.55) / 0.45;
      ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.6;
      for (let i = -2; i <= 2; i++) {
        const ang = i * 0.35;
        ctx.beginPath();
        ctx.moveTo(cx + 12, cy - 16);
        ctx.lineTo(cx + 12 + Math.cos(ang) * (24 + 28 * imp), cy - 16 + Math.sin(ang) * (24 + 28 * imp));
        ctx.stroke();
      }
    }
    // Podium base on left
    rrect(ctx, cx - 128, cy + 28, 108, 22, 4, '#41455d', '#31354c', 1.6);
    drawTag(ctx, cx - 96, cy - 68, '公开严惩', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx - 18, cy + 44, '重锤严厉谴责', '#ab3d52', p3, -0.07);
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
    wg.addColorStop(clamp01(p2 + 0.08), '#eb6b6f');
    wg.addColorStop(1, '#eb6b6f');
    ctx.strokeStyle = wg; ctx.stroke();
    // Soothing teal breeze/wave cursor
    ctx.fillStyle = 'rgba(20,184,166,0.22)';
    ctx.beginPath(); ctx.arc(sweepX, cy - 4, 22, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0D9488'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sweepX, cy - 48); ctx.lineTo(sweepX, cy + 40); ctx.stroke();
    drawTag(ctx, cx - 105, cy - 72, '焦灼剧痛', '#ffe4df', '#ce5463', 11);
    drawTag(ctx, cx + 105, cy - 72, '平静缓和', '#CCFBF1', '#387e77', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 36, '柔波抚平焦虑', '#387e77', p3, 0.05);
    ctx.restore();
  },

  'misdemeanor'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central courtroom balance scale pillar
    rrect(ctx, cx - 28, cy + 40, 56, 10, 4, '#6d748b', '#41455d', 1.4);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy + 40); ctx.lineTo(cx, cy - 48 * p1); ctx.stroke();
    // Beam tilts only slightly (minor offense, not heavy felony)
    const tilt = lerp(0, 0.14, p2);
    ctx.save(); ctx.translate(cx, cy - 42); ctx.rotate(tilt);
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(-98, 0); ctx.lineTo(98, 0); ctx.stroke();
    // Left pan (empty baseline law)
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-98, 0); ctx.lineTo(-114, 38); ctx.moveTo(-98, 0); ctx.lineTo(-82, 38); ctx.stroke();
    rrect(ctx, -120, 38, 44, 9, 4, '#e6e8f0', '#6d748b', 1.4);
    // Right pan (small amber misdemeanor pebble dropping in)
    ctx.beginPath(); ctx.moveTo(98, 0); ctx.lineTo(82, 38); ctx.moveTo(98, 0); ctx.lineTo(114, 38); ctx.stroke();
    rrect(ctx, 76, 38, 44, 9, 4, '#fff1c8', '#ce8837', 1.4);
    const dropY = lerp(-24, 30, p2);
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(98, dropY, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Citation ticket slip appearing on right
    if (p2 > 0.5) {
      rrect(ctx, cx + 108, cy - 72, 46, 26, 4, '#fff1c8', '#ce8837', 1.5);
      ctx.fillStyle = '#ad6a33'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('罚单', cx + 131, cy - 55);
    }
    drawTag(ctx, cx - 102, cy - 70, '轻微越界', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 14, '法秤轻度失衡', '#ce8837', p3, -0.06);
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
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(-26, 18, 14 * p1, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, 22, 10 * p1, 0, Math.PI * 2); ctx.stroke();
    // Crooked frame
    ctx.strokeStyle = '#d8759c'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(-26, 18); ctx.lineTo(-4, -8); ctx.lineTo(24, 22); ctx.moveTo(-4, -8); ctx.lineTo(14, -18); ctx.stroke();
    // Absurdly oversized top hat perched on handlebars
    rrect(ctx, -22, -52 * p1, 44, 34 * p1, 4, '#831843', '#d8759c', 1.8);
    rrect(ctx, -32, -22, 64, 7, 3, '#BE185D', '#831843', 1.4);
    ctx.restore();
    // Ridiculous "$10,000" price tag popping out on the right
    if (p2 > 0.2) {
      const s = easeBack(seg(t, 0.35, 0.65));
      ctx.save(); ctx.translate(cx + 88, cy - 22); ctx.scale(s, s);
      rrect(ctx, -46, -20, 92, 40, 8, '#FCE7F3', '#bc578a', 2);
      ctx.fillStyle = '#BE185D'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('$10,000!', 0, 6);
      ctx.restore();
      // Bouncing laughter arcs
      ctx.fillStyle = '#d8759c'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('HA!', cx - 108, cy - 36 - Math.sin(t * 14) * 5);
      ctx.fillText('HAHA!', cx + 96, cy - 58 + Math.cos(t * 14) * 5);
    }
    drawTag(ctx, cx - 106, cy + 44, '荒唐可笑', '#FCE7F3', '#BE185D', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy + 36, '离谱如演闹剧', '#bc578a', p3, 0.08);
    ctx.restore();
  },

  'scrutable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Parchment manuscript sheet
    rrect(ctx, cx - 118, cy - 58, 176, 108, 8, '#F8FAFC', '#98a1b9', 1.8);
    // Magnifying glass gliding across the manuscript
    const lx = lerp(cx - 86, cx + 16, p2), ly = cy - 4;
    // Blurred cipher squiggles outside lens
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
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
    ctx.fillStyle = '#e7f7f4'; ctx.fillRect(lx - 40, ly - 40, 80, 80);
    ctx.strokeStyle = '#4a929f'; ctx.lineWidth = 2.6;
    for (let r = 0; r < 4; r++) {
      const y = cy - 34 + r * 22;
      ctx.beginPath(); ctx.moveTo(cx - 98, y); ctx.lineTo(cx + 38, y); ctx.stroke();
    }
    ctx.restore();
    // Magnifying glass rim & handle
    ctx.strokeStyle = '#65b0b9'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(lx, ly, 34 * p1, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lx + 24, ly + 24); ctx.lineTo(lx + 46, ly + 46); ctx.stroke();
    // Comprehension lightbulb lighting up on the right
    drawLightbulb(ctx, cx + 114, cy - 18, 0.95, p2);
    drawTag(ctx, cx - 102, cy - 72, '细察纹理', '#CFFAFE', '#0E7490', 11);
    if (p3 > 0) drawStamp(ctx, cx + 82, cy + 40, '细察即可读懂', '#4a929f', p3, -0.06);
    ctx.restore();
  },

  'vessel'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Central hollow urn/container icon linking both meanings
    rrect(ctx, cx - 22, cy - 68, 44, 24, 6, '#def2f5', '#468cae', 1.6);
    ctx.fillStyle = '#377997'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('盛载之器', cx, cy - 52);
    drawArrow(ctx, cx - 18, cy - 42, cx - 64, cy - 22, '#ce5463', 2, 7);
    drawArrow(ctx, cx + 18, cy - 42, cx + 64, cy - 22, '#468cae', 2, 7);
    // Left half: blood vessel tube with flowing red blood cells
    rrect(ctx, cx - 150, cy - 16, 122, 40, 18, '#ffe4df', '#ce5463', 2.4);
    for (let i = 0; i < 4; i++) {
      const bx = cx - 134 + ((i * 30 + t * 90) % 98);
      ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.ellipse(bx, cy + 4 + Math.sin(i + t * 6) * 4, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 90, cy + 42, '血管 / 导管', '#ffe4df', '#ab3d52', 11);
    // Right half: iron ship gliding across waves
    const sx = cx + 88 + Math.sin(t * 5) * 6 * p2;
    ctx.fillStyle = '#377997'; ctx.beginPath();
    ctx.moveTo(sx - 44, cy + 2); ctx.lineTo(sx + 48, cy + 2); ctx.lineTo(sx + 34, cy + 22); ctx.lineTo(sx - 36, cy + 22); ctx.closePath(); ctx.fill();
    rrect(ctx, sx - 20, cy - 16, 36, 18, 3, '#BAE6FD', '#468cae', 1.5);
    rrect(ctx, sx - 8, cy - 28, 12, 12, 2, '#56a2bf', '#377997', 1.2);
    ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 32, cy + 24); ctx.lineTo(cx + 150, cy + 24); ctx.stroke();
    drawTag(ctx, cx + 90, cy + 42, '船只 / 舰艇', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 4, '盛载之器双义', '#468cae', p3, -0.05);
    ctx.restore();
  },

  'diversity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Single incoming path from left
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy); ctx.lineTo(cx - 56, cy); ctx.stroke();
    // Five diverging colorful branches fanning out to right
    const branches = [
      { dy: -60, col: '#5a9e68', shape: 'circle' },
      { dy: -30, col: '#56a2bf', shape: 'square' },
      { dy: 0, col: '#edaa44', shape: 'diamond' },
      { dy: 30, col: '#d8759c', shape: 'tri' },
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
    drawTag(ctx, cx - 108, cy - 32, '单一路径', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 44, cy - 72, '多元分支', '#DCFCE7', '#4f8658', 11);
    if (p3 > 0) drawStamp(ctx, cx - 34, cy + 44, '各向分展多元', '#4f8658', p3, -0.06);
    ctx.restore();
  },

  'ravel'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Center woven wool swatch
    rrect(ctx, cx - 34, cy - 34, 68, 68, 8, '#EDE9FE', '#906bc1', 2.2);
    ctx.strokeStyle = '#A78BFA'; ctx.lineWidth = 1.6;
    for (let i = -20; i <= 20; i += 10) {
      ctx.beginPath(); ctx.moveTo(cx - 28, cy + i); ctx.lineTo(cx + 28, cy + i); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + i, cy - 28); ctx.lineTo(cx + i, cy + 28); ctx.stroke();
    }
    // Left side: thread cleanly separating into 3 neat parallel lines (解开阐明)
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 2.4;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 34, cy + i * 12);
      ctx.lineTo(cx - 34 - 102 * p2, cy + i * 22); ctx.stroke();
    }
    drawTag(ctx, cx - 98, cy - 58, '解开 / 阐明', '#D1FAE5', '#065F46', 11);
    // Right side: thread curling into a chaotic tangled knot (纠缠复杂化)
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 2.2; ctx.beginPath();
    ctx.moveTo(cx + 34, cy);
    for (let a = 0; a < Math.PI * 7 * p2; a += 0.2) {
      const rx = cx + 88 + Math.cos(a * 1.7) * 28 + Math.sin(a * 2.3) * 10;
      const ry = cy + Math.sin(a * 1.3) * 26;
      ctx.lineTo(rx, ry);
    }
    ctx.stroke();
    drawTag(ctx, cx + 98, cy - 58, '纠缠 / 复杂化', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 46, '抽丝解结双面', '#8560b2', p3, 0.04);
    ctx.restore();
  },

  'aspersion'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Clean white marble reputation plaque on the right
    rrect(ctx, cx + 22, cy - 54, 114, 96, 10, '#fffdf9', '#ced5e2', 2.2);
    ctx.fillStyle = '#41455d'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('清白名誉', cx + 79, cy - 22);
    // Malicious purple bucket / hand flinging mud arc from left
    ctx.save(); ctx.translate(cx - 108, cy + 4); ctx.rotate(lerp(-0.4, 0.55, p2));
    rrect(ctx, -22, -18, 44, 34, 6, '#654278', '#9a71b8', 2);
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
    if (p3 > 0) drawStamp(ctx, cx - 18, cy + 44, '泼脏水中伤人', '#855fa0', p3, -0.06);
    ctx.restore();
  },

  'untold'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Mechanical tally counter box on the left trying to count
    rrect(ctx, cx - 142, cy - 30, 96, 54, 8, '#31354c', '#3B82F6', 2);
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
        ctx.fillStyle = i % 3 === 0 ? '#edaa44' : (i % 3 === 1 ? '#3B82F6' : '#79bfd5');
        ctx.beginPath(); ctx.arc(px, py, 3.5 + (i % 3), 0, Math.PI * 2); ctx.fill();
      }
    }
    drawArrow(ctx, cx - 42, cy - 4, cx - 8, cy - 4, '#517baa', 2.2, 7);
    drawTag(ctx, cx - 94, cy - 58, '逐一点算', '#e0ecf7', '#3e659d', 11);
    drawTag(ctx, cx + 68, cy - 70, '浩瀚无数', '#3e659d', '#fffdf9', 11);
    if (p3 > 0) drawStamp(ctx, cx + 36, cy + 40, '浩瀚难以计数', '#3e659d', p3, 0.06);
    ctx.restore();
  },

  'dank'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Dark stone cellar arch
    ctx.fillStyle = '#31354c'; ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 86 * p1, Math.PI, 0);
    ctx.lineTo(cx + 86 * p1, cy + 48); ctx.lineTo(cx - 86 * p1, cy + 48); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Dripping water drops from the arch ceiling
    const drips = [-44, -8, 36];
    drips.forEach((dx, i) => {
      const dy = cy - 62 + ((t * 110 + i * 38) % 98);
      ctx.fillStyle = '#79bfd5';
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
    drawTag(ctx, cx - 118, cy - 62, 'dark 阴暗', '#41455d', '#e6e8f0', 11);
    drawTag(ctx, cx + 118, cy - 62, 'damp 潮湿', '#387e77', '#CCFBF1', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 8, '暗冷潮湿发霉', '#41455d', p3, -0.05);
    ctx.restore();
  },

  'rile'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Glass vessel of water turning from calm blue to agitated murky orange-red
    rrect(ctx, cx - 76, cy - 30, 152, 82, 14, '#F8FAFC', '#6d748b', 2.4);
    const fillCol = p2 < 0.4 ? '#79bfd5' : (p2 < 0.7 ? '#edaa44' : '#d46c42');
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
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(stirX + 26, cy - 72); ctx.lineTo(stirX, cy + 28); ctx.stroke();
    // Anger sparks bursting above when riled up
    if (p2 > 0.5) {
      const sp = (p2 - 0.5) * 2;
      drawSparkle(ctx, cx - 54, cy - 52, 9 * sp, '#ce5463', t * 5);
      drawSparkle(ctx, cx + 62, cy - 48, 8 * sp, '#d46c42', -t * 5);
    }
    drawTag(ctx, cx - 118, cy - 64, '搅浑水', '#FFEDD5', '#ad5639', 11);
    drawTag(ctx, cx + 116, cy - 64, '怒火翻涌', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 16, '搅乱情绪点爆', '#d46c42', p3, 0.06);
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
    drawPerson(ctx, cx, jumpY, 1.05 * p1, '#ce8837', {});
    // Cheerful floating musical notes & colorful sparkles arcing outward
    const notes = [[-92, -32, '#d8759c'], [-56, -54, '#edaa44'], [58, -50, '#65ae84'], [96, -24, '#3B82F6']];
    notes.forEach(([nx, ny, col], i) => {
      const np = clamp01((p2 - i * 0.1) / 0.55);
      if (np > 0) {
        const px = cx + nx * np, py = cy + ny * np + Math.sin(t * 10 + i) * 5;
        ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(px, py, 6, 4.5, -0.3, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(px + 5, py); ctx.lineTo(px + 5, py - 16); ctx.lineTo(px + 13, py - 12); ctx.stroke();
      }
    });
    drawSparkle(ctx, cx - 116, cy + 12, 8 * p2, '#edaa44', t * 3);
    drawSparkle(ctx, cx + 116, cy + 10, 8 * p2, '#d8759c', -t * 3);
    drawTag(ctx, cx - 108, cy - 68, 'joc 欢乐', '#fff1c8', '#ad6a33', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '笑语盈盈欢快', '#ce8837', p3, -0.05);
    ctx.restore();
  },

  'polemic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two opposing debate podiums & speakers
    rrect(ctx, cx - 146, cy + 10, 38, 40, 4, '#ffe4df', '#ce5463', 1.8);
    drawPerson(ctx, cx - 127, cy - 8, 0.8 * p1, '#ce5463', {});
    rrect(ctx, cx + 108, cy + 10, 38, 40, 4, '#e0ecf7', '#3e659d', 1.8);
    drawPerson(ctx, cx + 127, cy - 8, 0.8 * p1, '#3e659d', {});
    // Word-spears / fiery argument arrows clashing in the center
    const reach = lerp(18, 92, p2);
    drawArrow(ctx, cx - 102, cy - 18, cx - 102 + reach, cy - 18, '#ce5463', 3.4, 10);
    drawArrow(ctx, cx + 102, cy - 18, cx + 102 - reach, cy - 18, '#3e659d', 3.4, 10);
    drawArrow(ctx, cx - 102, cy + 6, cx - 102 + reach * 0.9, cy + 6, '#eb6b6f', 2.4, 8);
    drawArrow(ctx, cx + 102, cy + 6, cx + 102 - reach * 0.9, cy + 6, '#3B82F6', 2.4, 8);
    // Clash sparks at the verbal battlefield center
    if (p2 > 0.6) {
      const sp = (p2 - 0.6) / 0.4;
      drawSparkle(ctx, cx, cy - 18, 16 * sp, '#edaa44', t * 6);
      drawSparkle(ctx, cx, cy + 6, 11 * sp, '#ce5463', -t * 6);
    }
    drawTag(ctx, cx, cy - 66, 'polemos = 战争', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 40, '唇枪舌剑争执', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'epic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Grand golden sunrise backdrop inside a wide cinema frame
    const sky = ctx.createLinearGradient(cx, cy - 78, cx, cy + 48);
    sky.addColorStop(0, '#451A03'); sky.addColorStop(0.55, '#ce8837'); sky.addColorStop(1, '#fff1c8');
    rrect(ctx, cx - 152, cy - 74, 304, 122, 10, sky, '#ad6a33', 1.8);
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
    ctx.fillStyle = '#714731'; ctx.beginPath();
    ctx.moveTo(cx - 150, cy + 46); ctx.lineTo(cx - 94, cy - 8); ctx.lineTo(cx - 32, cy + 22);
    ctx.lineTo(cx + 42, cy - 22); ctx.lineTo(cx + 112, cy + 12); ctx.lineTo(cx + 150, cy - 4);
    ctx.lineTo(cx + 150, cy + 46); ctx.closePath(); ctx.fill();
    // Tiny hero silhouette on left cliff emphasizing epic scale
    drawPerson(ctx, cx - 94, cy - 20, 0.55 * p1, '#fff1c8', {});
    drawTag(ctx, cx - 102, cy - 60, '荷马史诗气魄', '#fff1c8', '#895533', 10);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy + 16, '波澜壮阔超凡', '#ad6a33', p3, -0.07);
    ctx.restore();
  },

  'paramount'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Side minor peaks (subordinate priorities)
    ctx.fillStyle = '#ced5e2';
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 48); ctx.lineTo(cx - 88, cy - 10 * p1); ctx.lineTo(cx - 28, cy + 48); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 28, cy + 48); ctx.lineTo(cx + 88, cy - 6 * p1); ctx.lineTo(cx + 148, cy + 48); ctx.closePath(); ctx.fill();
    // Towering central mountain peak
    ctx.fillStyle = '#31354c'; ctx.beginPath();
    ctx.moveTo(cx - 66, cy + 48); ctx.lineTo(cx, cy - 46 * p1); ctx.lineTo(cx + 66, cy + 48); ctx.closePath(); ctx.fill();
    // Snow cap
    ctx.fillStyle = '#F8FAFC'; ctx.beginPath();
    ctx.moveTo(cx, cy - 46 * p1); ctx.lineTo(cx - 18, cy - 20 * p1); ctx.lineTo(cx + 18, cy - 20 * p1); ctx.closePath(); ctx.fill();
    // Golden crown descending onto the summit (par amont = above the mountain)
    const crownY = lerp(cy - 92, cy - 64, p2);
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(cx - 20, crownY + 14); ctx.lineTo(cx - 24, crownY - 4);
    ctx.lineTo(cx - 10, crownY + 5); ctx.lineTo(cx, crownY - 10); ctx.lineTo(cx + 10, crownY + 5);
    ctx.lineTo(cx + 24, crownY - 4); ctx.lineTo(cx + 20, crownY + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (p2 > 0.6) drawSparkle(ctx, cx, crownY - 16, 8, '#edaa44', t * 3);
    drawTag(ctx, cx - 108, cy + 28, '次要事项', '#f5f4f6', '#6d748b', 10);
    drawTag(ctx, cx + 108, cy - 54, '至高首位', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 22, '高居山巅首位', '#CA8A04', p3, -0.05);
    ctx.restore();
  },

  'philanthropic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Generous giver & glowing heart on left
    drawPerson(ctx, cx - 116, cy + 6, 0.95 * p1, '#c24f72', {});
    const hx = cx - 46, hy = cy - 18;
    ctx.fillStyle = '#F43F5E'; ctx.beginPath();
    ctx.moveTo(hx, hy + 14);
    ctx.bezierCurveTo(hx - 24, hy - 4, hx - 14, hy - 24, hx, hy - 10);
    ctx.bezierCurveTo(hx + 14, hy - 24, hx + 24, hy - 4, hx, hy + 14);
    ctx.fill();
    // Three charitable gift arcs reaching community beneficiaries on right
    const targets = [
      { y: -44, lbl: '乡村诊所', col: '#65ae84' },
      { y: 0, lbl: '公共书馆', col: '#3B82F6' },
      { y: 42, lbl: '助学基金', col: '#edaa44' }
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
    if (p3 > 0) drawStamp(ctx, cx - 22, cy + 44, '爱人济世博爱', '#c24f72', p3, -0.05);
    ctx.restore();
  },

  'understate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: towering actual magnitude bar (100% reality)
    const realH = 104 * p1;
    rrect(ctx, cx - 124, cy + 46 - realH, 52, realH, 6, '#eb6b6f', '#873448', 1.8);
    ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('真实', cx - 98, cy + 46 - realH * 0.5);
    // Downward compression arrow in center
    drawArrow(ctx, cx - 54, cy - 32, cx + 22, cy + 16, '#6d748b', 2.4, 8);
    // Right: deliberately lowered understated bar shrinking down
    const lowH = lerp(104, 24, p2) * p1;
    rrect(ctx, cx + 44, cy + 46 - lowH, 52, lowH, 6, '#98a1b9', '#52566e', 1.8);
    // Dashed ghost outline of true height above the understated bar
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 3]);
    ctx.strokeRect(cx + 44, cy + 46 - 104, 52, 104); ctx.setLineDash([]);
    // Calm speech tag
    if (p2 > 0.4) drawTag(ctx, cx + 98, cy - 28, '“只是小事”', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx - 98, cy - 72, '真实分量', '#ffe4df', '#873448', 11);
    drawTag(ctx, cx + 70, cy - 72, '轻描淡写', '#e6e8f0', '#41455d', 11);
    if (p3 > 0) drawStamp(ctx, cx + 6, cy + 42, '克制低调陈述', '#52566e', p3, -0.06);
    ctx.restore();
  },

  'deadlock'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Two interlocking gears rotating initially, then jamming dead still with micro-tremor
    const rot = p2 < 0.45 ? t * 3.5 : 1.57 + Math.sin(t * 75) * 0.03;
    drawGear(ctx, cx - 44, cy - 4, 38 * p1, 10, rot, '#ced5e2', '#52566e');
    drawGear(ctx, cx + 44, cy - 4, 38 * p1, 10, -rot + 0.31, '#ced5e2', '#52566e');
    // Heavy steel padlock slamming down right between their meshing teeth
    const lockY = lerp(cy - 86, cy - 12, p2);
    ctx.strokeStyle = '#31354c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, lockY - 6, 13, Math.PI, 0); ctx.stroke();
    rrect(ctx, cx - 18, lockY - 6, 36, 30, 5, '#52566e', '#25283e', 2);
    ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.arc(cx, lockY + 8, 4, 0, Math.PI * 2); ctx.fill();
    // Red jam tension marks
    if (p2 > 0.5) {
      drawCross(ctx, cx - 96, cy - 4, 9, '#ce5463', 2.4);
      drawCross(ctx, cx + 96, cy - 4, 9, '#ce5463', 2.4);
    }
    drawTag(ctx, cx - 100, cy - 66, '双方咬死', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 100, cy - 66, '寸步难行', '#ffe4df', '#873448', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '互锁停滞僵局', '#41455d', p3, 0.05);
    ctx.restore();
  },

  'abstract'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: thick verbose multi-page document stack
    rrect(ctx, cx - 144, cy - 52, 84, 98, 6, '#f5f4f6', '#6d748b', 1.8);
    for (let i = 0; i < 8; i++) {
      ctx.strokeStyle = i % 3 === 1 ? '#9983d4' : '#ced5e2'; ctx.lineWidth = i % 3 === 1 ? 2.8 : 1.6;
      ctx.beginPath(); ctx.moveTo(cx - 132, cy - 36 + i * 10); ctx.lineTo(cx - 72, cy - 36 + i * 10); ctx.stroke();
    }
    // Extraction funnel arrow pulling out the 3 indigo highlights (abs + tract = pull away)
    drawArrow(ctx, cx - 50, cy - 2, cx + 22, cy - 2, '#9983d4', 3, 9);
    // Right: compact summary card receiving extracted key lines
    rrect(ctx, cx + 36, cy - 30, 108, 56, 8, '#EEF2FF', '#7664bd', 2);
    for (let i = 0; i < 3; i++) {
      const lw = 76 * clamp01((p2 - i * 0.18) / 0.5);
      if (lw > 0) {
        ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx + 50, cy - 12 + i * 12); ctx.lineTo(cx + 50 + lw, cy - 12 + i * 12); ctx.stroke();
      }
    }
    // Secondary meaning: drifting thought bubble pulled away upward (分心)
    const driftY = lerp(cy - 38, cy - 68, p2);
    ctx.globalAlpha = 0.75 * p2;
    drawTag(ctx, cx + 10, driftY, '抽走心神(分心)', '#E0E7FF', '#6a53a5', 10);
    ctx.globalAlpha = 1;
    drawTag(ctx, cx - 102, cy - 70, '40页原稿', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 90, cy - 52, '提炼摘要', '#EEF2FF', '#6a53a5', 11);
    if (p3 > 0) drawStamp(ctx, cx + 22, cy + 44, '抽丝剥茧提炼', '#7664bd', p3, -0.05);
    ctx.restore();
  },

  'ratify'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Official treaty parchment unrolling horizontally
    const sw = 216 * p1;
    rrect(ctx, cx - sw * 0.5, cy - 48, sw, 92, 6, '#FFFBEB', '#ce8837', 2);
    // Scroll rollers at left and right ends
    rrect(ctx, cx - sw * 0.5 - 8, cy - 54, 14, 104, 6, '#ad6a33', '#714731', 1.4);
    rrect(ctx, cx + sw * 0.5 - 6, cy - 54, 14, 104, 6, '#ad6a33', '#714731', 1.4);
    // Treaty text lines
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(cx - 82, cy - 28 + i * 14); ctx.lineTo(cx + 12, cy - 28 + i * 14); ctx.stroke();
    }
    // Official brass wax-seal stamp pressing down onto bottom-right of treaty
    const pressY = p2 < 0.5 ? lerp(cy - 82, cy + 6, p2 * 2) : lerp(cy + 6, cy - 46, (p2 - 0.5) * 2);
    if (p2 > 0.45) {
      // Embossed emerald official seal + ribbon
      ctx.fillStyle = '#468c73'; ctx.beginPath(); ctx.arc(cx + 58, cy + 12, 20, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#A7F3D0'; ctx.lineWidth = 2.6; ctx.beginPath();
      ctx.moveTo(cx + 50, cy + 12); ctx.lineTo(cx + 56, cy + 18); ctx.lineTo(cx + 68, cy + 6); ctx.stroke();
    }
    rrect(ctx, cx + 44, pressY - 26, 28, 20, 5, '#047857', '#064E3B', 1.5);
    rrect(ctx, cx + 52, pressY - 42, 12, 18, 4, '#714731', '#451A03', 1.2);
    drawTag(ctx, cx - 96, cy - 70, '草案待审', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx - 22, cy + 32, '官方盖章批准', '#468c73', p3, -0.07);
    ctx.restore();
  },

  'worship'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Elevated radiant temple altar at top center
    const glowR = 36 + 18 * p2;
    ctx.fillStyle = 'rgba(245,158,11,0.22)'; ctx.beginPath(); ctx.arc(cx, cy - 42, glowR, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx - 34, cy - 22, 68, 12, 3, '#ce8837', '#895533', 1.5);
    drawSparkle(ctx, cx, cy - 44, 16 * p1, '#edaa44', t * 1.5);
    // Three reverent figures below bowing/raising arms toward the altar
    const pos = [-82, 0, 82];
    pos.forEach((dx, i) => {
      const bow = lerp(0, dx < 0 ? 0.22 : (dx > 0 ? -0.22 : 0), p2);
      ctx.save(); ctx.translate(cx + dx, cy + 32); ctx.rotate(bow);
      drawPerson(ctx, 0, 0, 0.82 * p1, '#895533', {});
      ctx.restore();
      // Rising reverence light dots
      if (p2 > 0.25) {
        const ly = lerp(cy + 16, cy - 34, (p2 + i * 0.15) % 1);
        ctx.fillStyle = '#f3c65d'; ctx.beginPath(); ctx.arc(cx + dx * 0.55, ly, 3, 0, Math.PI * 2); ctx.fill();
      }
    });
    drawTag(ctx, cx - 108, cy - 66, 'worth 尊贵', '#fff1c8', '#ad6a33', 11);
    drawTag(ctx, cx + 108, cy - 66, '虔诚膜拜', '#FDE68A', '#714731', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '奉若神明敬仰', '#ad6a33', p3, -0.04);
    ctx.restore();
  },

  'gratuitous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Base table & one clean needed box
    rrect(ctx, cx - 138, cy + 42, 276, 10, 4, '#ced5e2', '#6d748b', 1.4);
    rrect(ctx, cx - 44, cy + 8, 88, 34, 6, '#e0ecf7', '#517baa', 1.8);
    ctx.fillStyle = '#3b5684'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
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
        rrect(ctx, -28, -14, 56, 28, 5, '#FCE7F3', '#d8759c', 1.8);
        ctx.fillStyle = '#BE185D'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('$0 多余', 0, 4);
        ctx.restore();
      }
    });
    drawTag(ctx, cx - 110, cy - 64, '免费白送', '#FCE7F3', '#BE185D', 11);
    drawTag(ctx, cx + 108, cy - 64, '无端多余', '#d8759c', '#fffdf9', 11);
    if (p3 > 0) drawStamp(ctx, cx - 64, cy - 16, '无端硬塞多余', '#bc578a', p3, -0.08);
    ctx.restore();
  },

  'vault'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Ground track & high jump bar standards
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 152, cy + 46); ctx.lineTo(cx + 152, cy + 46); ctx.stroke();
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 18, cy + 46); ctx.lineTo(cx + 18, cy - 36); ctx.stroke();
    ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 3;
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
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 12, cy + 46);
      ctx.quadraticCurveTo(lerp(cx - 46, cx - 2, p2), cy - 14, vx, vy + 4); ctx.stroke();
    }
    drawPerson(ctx, vx, vy, 0.85 * p1, '#517baa', {});
    drawTag(ctx, cx - 108, cy - 66, '撑杆起跳', '#e0ecf7', '#3e659d', 11);
    if (p3 > 0) drawStamp(ctx, cx + 76, cy - 52, '撑杆一跃而至', '#517baa', p3, 0.06);
    ctx.restore();
  },

  'insubordinate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Authority figure on raised platform on the left issuing downward command
    rrect(ctx, cx - 148, cy + 8, 56, 40, 4, '#41455d', '#25283e', 1.8);
    drawPerson(ctx, cx - 120, cy - 16, 0.9 * p1, '#31354c', {});
    drawArrow(ctx, cx - 84, cy - 22, cx - 22, cy - 10, '#6d748b', 2.4, 8);
    // Obedient subordinates bowing in line
    drawPerson(ctx, cx - 18, cy + 26, 0.78 * p1, '#98a1b9', {});
    drawPerson(ctx, cx + 32, cy + 26, 0.78 * p1, '#98a1b9', {});
    // Defiant red subordinate stepping UP and out of line, rejecting the command
    const rx = lerp(cx + 82, cx + 72, p2), ry = lerp(cy + 26, cy + 4, p2);
    drawPerson(ctx, rx, ry, 0.98 * p1, '#ce5463', {});
    if (p2 > 0.35) {
      drawCross(ctx, cx + 32, cy - 26, 12 * ((p2 - 0.35) / 0.65), '#ce5463', 3);
      drawArrow(ctx, rx - 14, ry - 18, cx - 72, cy - 36, '#ce5463', 2.2, 8);
    }
    drawTag(ctx, cx - 114, cy - 68, '权威号令', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 104, cy - 68, '抗命顶撞', '#ffe4df', '#ab3d52', 11);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 44, '公然抗命不驯', '#ce5463', p3, -0.06);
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
      { col: '#ce5463', h: 92, cnt: 7, spd: 9 },
      { col: '#d46c42', h: 70, cnt: 6, spd: 12 },
      { col: '#f3cc64', h: 44, cnt: 5, spd: 15 }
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
    if (p3 > 0) drawStamp(ctx, cx + 44, cy - 28, '烈焰滔天炼狱', '#d46c42', p3, 0.06);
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
        drawPerson(ctx, px, py, 0.72 * p1, '#98a1b9', {});
      }
    }
    // Sweeping amber spotlight cone landing directly on the target (r=1, c=3 -> cx+56, cy+32)
    const tx = cx + 56, ty = cy + 28;
    const beamX = lerp(cx - 112, tx, p2);
    ctx.fillStyle = 'rgba(245,158,11,0.22)';
    ctx.beginPath(); ctx.moveTo(cx, cy - 82); ctx.lineTo(beamX - 34, cy + 56); ctx.lineTo(beamX + 34, cy + 56); ctx.closePath(); ctx.fill();
    // Target figure stands out in vivid scarlet-gold with pulsing ring
    drawPerson(ctx, tx, ty, lerp(0.75, 1.05, p2) * p1, p2 > 0.5 ? '#ce5463' : '#98a1b9', {});
    if (p2 > 0.6) {
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(tx, ty - 4, 24 + Math.sin(t * 14) * 3, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx - 102, cy - 68, 'con 共同 + spic 看', '#fff1c8', '#ad6a33', 10);
    if (p3 > 0) drawStamp(ctx, cx - 44, cy + 44, '众目聚焦显眼', '#ce8837', p3, -0.05);
    ctx.restore();
  },

  'supplant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Pedestal throne in center
    rrect(ctx, cx - 46, cy + 16, 92, 32, 6, '#e6e8f0', '#6d748b', 2);
    ctx.fillStyle = '#52566e'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('核心宝座', cx, cy + 36);
    // Old incumbent piece knocked off to the right from underneath
    const oldX = lerp(cx, cx + 106, p2), oldY = lerp(cy - 14, cy + 12, p2);
    ctx.save(); ctx.translate(oldX, oldY); ctx.rotate(p2 * 1.1);
    rrect(ctx, -26, -26, 52, 52, 8, '#ced5e2', '#6d748b', 1.8);
    ctx.fillStyle = '#52566e'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('旧主', 0, 4);
    ctx.restore();
    // New purple challenger sliding in from bottom-left (sup + plant = trip from under)
    const newX = lerp(cx - 114, cx, p2), newY = lerp(cy + 14, cy - 14, p2);
    rrect(ctx, newX - 28, newY - 28, 56, 56, 8, '#906bc1', '#4C1D95', 2);
    ctx.fillStyle = '#fffdf9'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('新者', newX, newY + 4);
    drawArrow(ctx, cx - 102, cy - 42, cx - 22, cy - 42, '#906bc1', 2.4, 8);
    drawTag(ctx, cx - 104, cy - 68, '从下顶替', '#EDE9FE', '#5B21B6', 11);
    if (p3 > 0) drawStamp(ctx, cx + 68, cy - 52, '顶替旧位篡夺', '#906bc1', p3, 0.07);
    ctx.restore();
  },

  'frowsy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Rumpled crooked shirt silhouette on the left-center
    ctx.save(); ctx.translate(cx - 28, cy + 6); ctx.rotate(-0.08 * p2);
    ctx.fillStyle = '#D6D3D1'; ctx.strokeStyle = '#5c5355'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-36, -34); ctx.lineTo(-14, -44); ctx.lineTo(14, -44); ctx.lineTo(36, -34);
    ctx.lineTo(44, -10); ctx.lineTo(28, -4); ctx.lineTo(30, 38); ctx.lineTo(-30, 38);
    ctx.lineTo(-28, -4); ctx.lineTo(-44, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Messy wrinkle & stain marks appearing
    ctx.strokeStyle = '#736c70'; ctx.lineWidth = 1.6;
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
    ctx.fillStyle = '#fff1c8'; ctx.strokeStyle = '#736c70'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 96, cy - 8, 22 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#44403C'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx + 84, cy - 16); ctx.lineTo(cx + 92, cy - 12); ctx.moveTo(cx + 108, cy - 16); ctx.lineTo(cx + 100, cy - 12); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 96, cy + 10, 9, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 68, '邋遢发臭', '#E7E5E4', '#44403C', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy + 42, '邋遢异味皱眉', '#5c5355', p3, -0.06);
    ctx.restore();
  },

  'obstreperous'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Wooden restraint pen cracking open as unruly noisemaker blasts outward
    const breakOff = p2 * 24;
    rrect(ctx, cx - 72 - breakOff, cy + 2, 14, 46, 3, '#98a1b9', '#52566e', 1.6);
    rrect(ctx, cx + 58 + breakOff, cy + 2, 14, 46, 3, '#98a1b9', '#52566e', 1.6);
    // Wild bouncing red figure in center yelling loudly
    const jx = Math.sin(t * 22) * 8 * p2, jy = -Math.abs(Math.sin(t * 14)) * 18 * p2;
    drawPerson(ctx, cx + jx, cy + 18 + jy, 0.95 * p1, '#c24f72', {});
    // Jagged loud noise bursts radiating in all directions
    ctx.strokeStyle = '#c24f72'; ctx.lineWidth = 2.6;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + t * 2;
      const r1 = 30, r2 = 42 + 34 * p2 + Math.sin(t * 18 + i) * 6;
      ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy - 4 + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy - 4 + Math.sin(a) * r2); ctx.stroke();
    }
    ctx.fillStyle = '#BE123C'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
    if (p2 > 0.25) { ctx.fillText('NO!!', cx - 104, cy - 32); ctx.fillText('BLAH!!', cx + 106, cy - 36); }
    drawTag(ctx, cx - 108, cy - 68, 'ob 反抗 + strep 喧闹', '#FFE4E6', '#9F1239', 10);
    if (p3 > 0) drawStamp(ctx, cx, cy + 46, '喧哗任性难驯', '#c24f72', p3, 0.05);
    ctx.restore();
  },

  'hegemony'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Expanding imperial hegemony dominance ring
    ctx.fillStyle = `rgba(180,83,9,${0.08 + 0.12 * p2})`;
    ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 1.8; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.ellipse(cx, cy - 2, 132 * p2, 62 * p2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    // Five smaller surrounding city-state nodes
    const nodes = [[-116, -24], [-86, 38], [0, 48], [88, 36], [116, -24]];
    nodes.forEach(([nx, ny]) => {
      ctx.fillStyle = '#e6e8f0'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx + nx, cy + ny, 11 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (p2 > 0.2) drawArrow(ctx, cx + nx * 0.28, cy - 6 + ny * 0.28, cx + nx * 0.82, cy + ny * 0.82, '#ad6a33', 2, 7);
    });
    // Central supreme hegemon citadel with crown
    ctx.fillStyle = '#ad6a33'; ctx.strokeStyle = '#714731'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy - 10, 24 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff1c8'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('霸主', cx, cy - 6);
    drawTag(ctx, cx - 106, cy - 68, '群雄并立', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 106, cy - 68, '一强称霸', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy - 58, '独揽主导霸权', '#ad6a33', p3, -0.05);
    ctx.restore();
  },

  'prairie'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Vast open sky + flat treeless horizon
    rrect(ctx, cx - 152, cy - 72, 304, 122, 10, '#def2f5', '#79bfd5', 1.6);
    // Distant warm sun
    ctx.fillStyle = '#FDE047'; ctx.beginPath(); ctx.arc(cx + 98, cy - 44, 16 * p1, 0, Math.PI * 2); ctx.fill();
    // Flat rolling green grassland layers (strictly treeless)
    ctx.fillStyle = '#4ADE80'; ctx.fillRect(cx - 151, cy - 6, 302, 55);
    ctx.fillStyle = '#5a9e68'; ctx.fillRect(cx - 151, cy + 16, 302, 33);
    // Swaying tall prairie grass blades rippling in the wind
    ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 2;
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
    if (p3 > 0) drawStamp(ctx, cx, cy + 16, '广袤无树草原', '#4f8658', p3, -0.04);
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
    const bodyCol = p2 > 0.5 ? '#fff1c8' : '#e6e8f0';
    const edgeCol = p2 > 0.5 ? '#ce8837' : '#6d748b';
    rrect(ctx, cx - 44, cy - 4, 88, 52, 4, bodyCol, edgeCol, 2.2);
    ctx.fillStyle = p2 > 0.5 ? '#edaa44' : '#98a1b9';
    ctx.beginPath(); ctx.moveTo(cx - 52, cy - 4); ctx.lineTo(cx, cy - 48 * p1); ctx.lineTo(cx + 52, cy - 4); ctx.closePath(); ctx.fill();
    // Stained-glass arched doorway
    ctx.fillStyle = p2 > 0.5 ? '#f3cc64' : '#ced5e2';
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
    ctx.fillStyle = p2 < 0.5 ? '#F8FAFC' : '#ced5e2';
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy - 6, 52 * p1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Bright metallic sheen fading out as tarnish spreads
    if (p2 < 0.7) {
      ctx.globalAlpha = 1 - p2 / 0.7;
      drawSparkle(ctx, cx - 22, cy - 28, 12, '#79bfd5', t * 3);
      drawSparkle(ctx, cx + 26, cy - 16, 9, '#56a2bf', -t * 3);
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
    drawTag(ctx, cx - 108, cy - 66, '银器无瑕', '#f5f4f6', '#52566e', 11);
    drawTag(ctx, cx + 108, cy - 66, '氧化蒙尘', '#374151', '#F9FAFB', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '光泽蒙尘玷污', '#4B5563', p3, -0.05);
    ctx.restore();
  },

  'verbose'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Chatterbox speaker on the far left
    drawPerson(ctx, cx - 128, cy + 12, 0.9 * p1, '#906bc1', {});
    // Giant expanding speech scroll overflowing with endless text lines
    const boxW = lerp(48, 224, p2), boxH = lerp(26, 108, p2);
    rrect(ctx, cx - 84, cy - 56, boxW, boxH, 10, '#F5F3FF', '#8B5CF6', 2);
    const lines = Math.floor(1 + 7 * p2);
    ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 2.2;
    for (let i = 0; i < lines; i++) {
      const ly = cy - 42 + i * 13;
      const lw = Math.min(boxW - 24, 30 + ((i * 53 + 90) % 165));
      ctx.beginPath(); ctx.moveTo(cx - 72, ly); ctx.lineTo(cx - 72 + lw, ly); ctx.stroke();
    }
    drawTag(ctx, cx - 114, cy - 68, 'verb 词 + ose 多', '#EDE9FE', '#5B21B6', 10);
    drawTag(ctx, cx + 102, cy - 70, '长篇啰嗦', '#906bc1', '#fffdf9', 11);
    if (p3 > 0) drawStamp(ctx, cx + 32, cy + 42, '辞藻堆砌冗长', '#8560b2', p3, 0.05);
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
    rrect(ctx, cx - 148, cy - 46, 48, 38, 6, '#fff1c8', '#ce8837', 1.8);
    ctx.fillStyle = '#ad6a33'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('稀缺物资', cx - 124, cy - 23);
    // Right: buyer's vault receiving the procured crate
    rrect(ctx, cx + 96, cy - 16, 52, 46, 6, '#CCFBF1', '#0D9488', 2);
    ctx.fillStyle = '#387e77'; ctx.fillText('稳妥入库', cx + 122, cy + 12);
    // Moving parcel traveling along the curve into the vault
    const bx = lerp(cx - 118, cx + 112, p2);
    const by = lerp(cy - 26, cy + 4, p2) - Math.sin(p2 * Math.PI * 2) * 22;
    rrect(ctx, bx - 14, by - 12, 28, 24, 5, '#0D9488', '#115E59', 1.8);
    drawSparkle(ctx, bx, by - 18, 6 * p2, '#edaa44', t * 4);
    drawTag(ctx, cx - 10, cy - 68, 'pro 向前 + cure 操办', '#CCFBF1', '#387e77', 10);
    if (p3 > 0) drawStamp(ctx, cx - 12, cy + 42, '费心筹措取得', '#0D9488', p3, -0.05);
    ctx.restore();
  },

  'babble'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Chattering speaker at bottom-left
    drawPerson(ctx, cx - 116, cy + 20, 0.92 * p1, '#d46c42', {});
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
        rrect(ctx, -b.w * 0.5, -14, b.w, 28, 12, '#FFEDD5', '#e9874c', 1.8);
        ctx.fillStyle = '#ad5639'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(b.txt, 0, 4);
        ctx.restore();
      }
    });
    drawTag(ctx, cx - 108, cy - 68, '拟声 ba-ba', '#FFEDD5', '#ad5639', 11);
    if (p3 > 0) drawStamp(ctx, cx - 16, cy + 46, '吧啦含糊闲聊', '#d46c42', p3, -0.05);
    ctx.restore();
  },

  'stock'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Warehouse shelf rack frame
    rrect(ctx, cx - 126, cy - 54, 174, 102, 6, '#F8FAFC', '#6d748b', 2.2);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(cx - 126, cy - 4); ctx.lineTo(cx + 48, cy - 4); ctx.stroke();
    // Uniform blue inventory crates stacking neatly onto shelves
    const crates = 8;
    const shown = Math.floor(crates * p2 + 0.99);
    for (let i = 0; i < shown; i++) {
      const col = i % 4, row = Math.floor(i / 4);
      const x = cx - 116 + col * 40, y = cy + 6 - row * 48;
      rrect(ctx, x, y, 34, 34, 4, '#BAE6FD', '#468cae', 1.8);
      ctx.strokeStyle = '#377997'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(x + 8, y + 17); ctx.lineTo(x + 26, y + 17); ctx.stroke();
    }
    // Right side callout showing secondary meaning: "常规常备款"
    if (p2 > 0.4) {
      drawArrow(ctx, cx + 52, cy - 4, cx + 82, cy - 4, '#468cae', 2.2, 7);
      rrect(ctx, cx + 86, cy - 30, 66, 52, 8, '#def2f5', '#468cae', 2);
      ctx.fillStyle = '#377997'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('常备常规', cx + 119, cy - 8);
      ctx.fillText('(adj.)', cx + 119, cy + 10);
    }
    drawTag(ctx, cx - 40, cy - 72, '货架库存 (n.)', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy + 44, '常备库存常规', '#468cae', p3, -0.06);
    ctx.restore();
  },

  'endemic'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Stylized broader world grid in muted slate
    rrect(ctx, cx - 148, cy - 64, 296, 114, 10, '#F8FAFC', '#ced5e2', 1.8);
    ctx.strokeStyle = '#e6e8f0'; ctx.lineWidth = 1.2;
    for (let x = -100; x <= 100; x += 50) { ctx.beginPath(); ctx.moveTo(cx + x, cy - 64); ctx.lineTo(cx + x, cy + 50); ctx.stroke(); }
    // Highlighted specific endemic highland island encircled by dashed boundary
    ctx.fillStyle = '#D1FAE5'; ctx.strokeStyle = '#468c73'; ctx.lineWidth = 2.4; ctx.setLineDash([5, 3]);
    ctx.beginPath(); ctx.ellipse(cx - 10, cy - 4, 62 * p1, 42 * p1, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.setLineDash([]);
    // Rare blue-emerald orchid blooming strictly inside this region
    const blooms = [[-28, -10], [8, 8], [-6, -22]];
    blooms.forEach(([bx, by], i) => {
      const bp = clamp01((p2 - i * 0.16) / 0.55);
      if (bp > 0) {
        ctx.fillStyle = '#468c73'; ctx.beginPath(); ctx.arc(cx + bx, cy + by, 8 * bp, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#79bfd5'; ctx.beginPath(); ctx.arc(cx + bx, cy + by, 4 * bp, 0, Math.PI * 2); ctx.fill();
      }
    });
    // Blocked outward spread cross outside border
    drawCross(ctx, cx + 88, cy - 12, 10 * p2, '#98a1b9', 2.2);
    drawTag(ctx, cx - 98, cy - 72, 'en 在内 + dem 地域', '#D1FAE5', '#065F46', 10);
    if (p3 > 0) drawStamp(ctx, cx + 68, cy + 32, '特定地域独有', '#468c73', p3, 0.06);
    ctx.restore();
  },

  'impede'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Forward progress road
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 44); ctx.lineTo(cx + 148, cy + 44); ctx.stroke();
    // Runner straining forward from left to center, slowed by ankle chain
    const px = lerp(cx - 98, cx + 18, p2 * 0.65);
    drawPerson(ctx, px, cy + 12, 1.0 * p1, '#ce5463', {});
    drawArrow(ctx, px + 26, cy - 12, px + 88, cy - 12, '#98a1b9', 2.2, 8);
    // Heavy iron ball & taut chain locked onto runner's foot (im + ped = foot trapped)
    const ballX = cx - 118, ballY = cy + 32;
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3; ctx.setLineDash([5, 3]);
    ctx.beginPath(); ctx.moveTo(ballX + 14, ballY); ctx.lineTo(px - 6, cy + 36); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#31354c'; ctx.beginPath(); ctx.arc(ballX, ballY, 16 * p1, 0, Math.PI * 2); ctx.fill();
    // Red resistance barrier lines in front
    if (p2 > 0.3) {
      ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(px + 20, cy + 16); ctx.lineTo(px + 20, cy + 44); ctx.stroke();
    }
    drawTag(ctx, cx - 102, cy - 66, 'im 陷入 + ped 脚', '#ffe4df', '#873448', 10);
    if (p3 > 0) drawStamp(ctx, cx + 68, cy - 42, '锁脚拖慢进程', '#ce5463', p3, -0.06);
    ctx.restore();
  },

  'parody'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Left: solemn classic framed portrait (原作)
    rrect(ctx, cx - 144, cy - 52, 92, 98, 6, '#F8FAFC', '#52566e', 2.4);
    ctx.fillStyle = '#e6e8f0'; ctx.beginPath(); ctx.arc(cx - 98, cy - 12, 22 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 108, cy - 18); ctx.lineTo(cx - 102, cy - 18); ctx.moveTo(cx - 94, cy - 18); ctx.lineTo(cx - 88, cy - 18);
    ctx.moveTo(cx - 105, cy - 2); ctx.lineTo(cx - 91, cy - 2); ctx.stroke();
    // Copying arrow
    drawArrow(ctx, cx - 44, cy - 4, cx + 22, cy - 4, '#d8759c', 2.6, 9);
    // Right: cheeky exaggerated parody easel with clown nose & crooked grin
    rrect(ctx, cx + 34, cy - 52, 96, 98, 6, '#FDF2F8', '#d8759c', 2.4);
    ctx.fillStyle = '#FCE7F3'; ctx.beginPath(); ctx.arc(cx + 82, cy - 12, 24 * p2, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.35) {
      // Goofy big red clown nose & wild eyes
      ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(cx + 82, cy - 10, 8 * p2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#BE185D'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(cx + 72, cy - 20, 4, 0, Math.PI * 2); ctx.arc(cx + 92, cy - 20, 5, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 82, cy + 2, 11, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    }
    drawTag(ctx, cx - 98, cy - 68, '严肃原作', '#f5f4f6', '#41455d', 11);
    drawTag(ctx, cx + 82, cy - 68, '恶搞戏仿', '#FCE7F3', '#BE185D', 11);
    if (p3 > 0) drawStamp(ctx, cx, cy + 44, '夸张模仿嘲弄', '#bc578a', p3, 0.05);
    ctx.restore();
  },

  'sartorial'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Bespoke navy wool cloth with white tailor chalk pattern for a sharp jacket lapel
    rrect(ctx, cx - 126, cy - 56, 252, 102, 8, '#312E81', '#7664bd', 2);
    ctx.strokeStyle = '#E0E7FF'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 72, cy - 42); ctx.lineTo(cx - 24, cy + 32);
    ctx.lineTo(cx + 24, cy + 32); ctx.lineTo(cx + 72, cy - 42); ctx.stroke();
    // Crisp tailored lapel lines emerging as scissors glide along the chalk path
    ctx.setLineDash([]); ctx.strokeStyle = '#f3c65d'; ctx.lineWidth = 2.8;
    const cutX = lerp(cx - 72, cx - 24, p2), cutY = lerp(cy - 42, cy + 32, p2);
    ctx.beginPath(); ctx.moveTo(cx - 72, cy - 42); ctx.lineTo(cutX, cutY); ctx.stroke();
    // Gleaming tailor shears snipping along the cut point
    const snip = Math.abs(Math.sin(t * 18)) * 0.35;
    ctx.save(); ctx.translate(cutX, cutY);
    ctx.strokeStyle = '#e6e8f0'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(24, -10 - snip * 14); ctx.moveTo(0, 0); ctx.lineTo(24, 10 + snip * 14); ctx.stroke();
    ctx.beginPath(); ctx.arc(-10, -7, 5, 0, Math.PI * 2); ctx.arc(-10, 7, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    // Measuring tape bar at bottom
    rrect(ctx, cx - 110, cy + 34, 220, 10, 3, '#FEF08A', '#CA8A04', 1.2);
    drawTag(ctx, cx - 96, cy - 72, 'sartor = 裁缝', '#E0E7FF', '#3730A3', 11);
    if (p3 > 0) drawStamp(ctx, cx + 62, cy - 16, '金剪裁衣讲究', '#7664bd', p3, -0.07);
    ctx.restore();
  },

  'canonize'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Tall marble pedestal rising from bottom
    const pedH = 56 * p2;
    rrect(ctx, cx - 44, cy + 48 - pedH, 88, pedH, 4, '#fff1c8', '#ce8837', 2);
    // Ordinary figure lifted up onto the high pedestal
    const py = lerp(cy + 22, cy - 14, p2);
    drawPerson(ctx, cx, py, 0.92 * p1, '#ad6a33', {});
    // Golden saint's halo & radiating glorification beams appearing above head
    if (p2 > 0.3) {
      const hp = (p2 - 0.3) / 0.7;
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx, py - 34, 20 * hp, 6 * hp, 0, 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, cx - 56, py - 24, 10 * hp, '#edaa44', t * 3);
      drawSparkle(ctx, cx + 56, py - 24, 10 * hp, '#edaa44', -t * 3);
    }
    // Open sacred canon ledger on the left
    rrect(ctx, cx - 146, cy - 22, 62, 48, 5, '#FFFBEB', '#ad6a33', 1.8);
    ctx.fillStyle = '#895533'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('圣徒名录', cx - 115, cy + 6);
    drawTag(ctx, cx + 104, cy - 66, '神化推崇', '#fff1c8', '#895533', 11);
    if (p3 > 0) drawStamp(ctx, cx + 72, cy + 36, '奉上神坛封圣', '#ce8837', p3, -0.06);
    ctx.restore();
  },

  'aberrant'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Clean straight normal track heading due east
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 3; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(cx - 144, cy + 16); ctx.lineTo(cx + 144, cy + 16); ctx.stroke(); ctx.setLineDash([]);
    // Regular blue data nodes staying faithfully on track
    for (let i = 0; i < 6; i++) {
      if (i === 4) continue;
      ctx.fillStyle = '#3B82F6';
      ctx.beginPath(); ctx.arc(cx - 120 + i * 48, cy + 16, 7 * p1, 0, Math.PI * 2); ctx.fill();
    }
    // Aberrant vivid purple node veering sharply upward off the normal track
    const ax = cx + 72, ay = lerp(cy + 16, cy - 48, p2);
    ctx.strokeStyle = '#9a71b8'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx + 24, cy + 16); ctx.quadraticCurveTo(cx + 56, cy + 10, ax, ay); ctx.stroke();
    ctx.fillStyle = '#9a71b8'; ctx.beginPath(); ctx.arc(ax, ay, 9.5, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.5) {
      ctx.strokeStyle = '#bea0db'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ax, ay, 16 + Math.sin(t * 14) * 3, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx - 96, cy + 44, '常规轨道', '#e0ecf7', '#3e659d', 11);
    drawTag(ctx, cx - 96, cy - 68, 'ab 偏离 + err 走偏', '#F3E8FF', '#6B21A8', 10);
    if (p3 > 0) drawStamp(ctx, cx + 48, cy + 44, '偏轨异于常规', '#9a71b8', p3, -0.05);
    ctx.restore();
  },

  'appreciable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.74, 0.94));
    ctx.save();
    // Precision semicircular dial gauge on left-center
    const gx = cx - 22, gy = cy + 28;
    ctx.strokeStyle = '#e6e8f0'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(gx, gy, 68 * p1, Math.PI, 0); ctx.stroke();
    // Highlighted cyan "perceptible / appreciable" arc zone
    ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(gx, gy, 68 * p1, Math.PI, Math.PI + Math.PI * 0.78 * p2); ctx.stroke();
    // Swinging needle from imperceptible zero to unmistakably clear zone
    const ang = Math.PI + lerp(0.08, Math.PI * 0.78, p2);
    ctx.strokeStyle = '#377997'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(ang) * 56, gy + Math.sin(ang) * 56); ctx.stroke();
    ctx.fillStyle = '#25283e'; ctx.beginPath(); ctx.arc(gx, gy, 7, 0, Math.PI * 2); ctx.fill();
    // Rising mercury bar indicator on right confirming appreciable change
    rrect(ctx, cx + 88, cy - 54, 24, 92, 12, '#f5f4f6', '#6d748b', 1.8);
    const mh = lerp(10, 74, p2);
    rrect(ctx, cx + 92, cy + 34 - mh, 16, mh, 8, '#56a2bf', null, 0);
    drawTag(ctx, cx - 114, cy + 44, '微不可察', '#f5f4f6', '#6d748b', 10);
    drawTag(ctx, cx + 98, cy - 70, '清晰可感', '#def2f5', '#377997', 11);
    if (p3 > 0) drawStamp(ctx, cx + 44, cy + 44, '分量足可感知', '#468cae', p3, -0.05);
    ctx.restore();
  }
});
