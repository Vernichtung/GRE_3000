// --- Bespoke Scenes 151-200 ---
Object.assign(SCENES, {
  // 151. grudge: years pass while a dark ember of resentment smolders inside
  'grudge'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 56); ctx.lineTo(cx + 155, cy + 56); ctx.stroke();
    // Person on right walks away peacefully
    drawPerson(ctx, lerp(cx + 20, cx + 125, p2), cy + 20, 0.95, '#6d748b', { leftArm: 0.4, rightArm: -0.4 });
    // Person on left stays stewing with smoldering ember in chest
    const lx = cx - 78;
    drawPerson(ctx, lx, cy + 20, 1.05, '#31354c', { headFill: '#fecaca', leftArm: -0.9, rightArm: 0.9 });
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
    rrect(ctx, cx - 28, cy - 82, 58, 30, 6, '#fff', '#ce5463', 2);
    ctx.fillStyle = '#873448'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(String(yr), cx + 1, cy - 62);
    drawTag(ctx, lx, cy - 68, '旧怨未消', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 68, cy - 42, '耿耿于怀', '#ce5463', p3, -0.14);
  },

  // 152. futile: pouring water into a leaky bucket that drains to zero
  'futile'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Tilting pitcher on upper left
    ctx.save(); ctx.translate(cx - 72, cy - 58); ctx.rotate(lerp(-0.1, 0.55, p1));
    rrect(ctx, -20, -14, 38, 28, 7, '#98a1b9', '#52566e', 2);
    ctx.beginPath(); ctx.moveTo(18, -6); ctx.lineTo(28, -12); ctx.lineTo(18, 4); ctx.fillStyle = '#98a1b9'; ctx.fill();
    ctx.restore();
    // Pouring water stream
    if (p1 > 0.4) {
      ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 46, cy - 48); ctx.quadraticCurveTo(cx - 10, cy - 42, cx - 6, cy + 28); ctx.stroke();
    }
    // Leaky wooden bucket in center
    ctx.fillStyle = '#ce8837'; ctx.strokeStyle = '#714731'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 38, cy - 18); ctx.lineTo(cx + 38, cy - 18);
    ctx.lineTo(cx + 28, cy + 36); ctx.lineTo(cx - 28, cy + 36); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Three holes & leaking streams out bottom
    [-16, 0, 16].forEach((ox, idx) => {
      ctx.fillStyle = '#31354c'; ctx.beginPath(); ctx.arc(cx + ox, cy + 34, 3.5, 0, Math.PI * 2); ctx.fill();
      if (p2 > 0.05) {
        const dropY = cy + 36 + ((t * 90 + idx * 14) % 24);
        ctx.strokeStyle = '#56a2bf'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx + ox, cy + 36); ctx.lineTo(cx + ox, cy + 54); ctx.stroke();
        ctx.fillStyle = '#468cae'; ctx.beginPath(); ctx.arc(cx + ox, dropY, 2.5, 0, Math.PI * 2); ctx.fill();
      }
    });
    // Spreading puddle below & empty level indicator
    ctx.fillStyle = 'rgba(56,189,248,0.45)';
    ctx.beginPath(); ctx.ellipse(cx, cy + 56, lerp(12, 82, p2), 7, 0, 0, Math.PI * 2); ctx.fill();
    drawTag(ctx, cx + 82, cy + 6, '水量: 0%', '#6d748b', '#fff', 12);
    drawStamp(ctx, cx + 80, cy - 44, '徒劳无功', '#6d748b', p3, -0.12);
  },

  // 153. revoke: megaphone shouts back an issued license and cancels it
  'revoke'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Megaphone on left (voke = shout)
    ctx.save(); ctx.translate(cx - 115, cy - 6);
    ctx.fillStyle = '#c24f72'; ctx.strokeStyle = '#881337'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-18, -6); ctx.lineTo(18, -22); ctx.lineTo(18, 22); ctx.lineTo(-18, 6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    rrect(ctx, -26, -7, 10, 14, 3, '#52566e', '#31354c', 1.5);
    ctx.restore();
    // Sound arcs shouting "re-voke"
    for (let i = 0; i < 3; i++) {
      const r = 24 + i * 16 + Math.sin(t * 16) * 3;
      ctx.strokeStyle = `rgba(225,29,72,${(1 - i * 0.25) * p2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx - 96, cy - 6, r, -0.5, 0.5); ctx.stroke();
    }
    // License card flies out in p1, then gets pulled back & crossed out in p2
    const cardX = p2 > 0 ? lerp(cx + 85, cx + 10, p2) : lerp(cx - 40, cx + 85, p1);
    rrect(ctx, cardX - 44, cy - 36, 88, 64, 8, '#fffbeb', '#ad6a33', 2);
    ctx.fillStyle = '#895533'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('LICENSE', cardX, cy - 16);
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(cardX + 22, cy + 10, 9, 0, Math.PI * 2); ctx.fill();
    if (p2 > 0.15) {
      drawArrow(ctx, cardX - 48, cy - 6, cx - 72, cy - 6, '#c24f72', 3, 9);
      drawCross(ctx, cardX, cy - 4, 24 * seg(p2, 0.35, 0.85), '#c24f72', 4.5);
    }
    drawTag(ctx, cx - 102, cy + 44, 're-回 + voke-喊', '#881337', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 54, '撤回作废', '#c24f72', p3, -0.15);
  },

  // 154. overwhelm: towering curling tsunami wave crashes over a tiny desk
  'overwhelm'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Small person at desk on right
    rrect(ctx, cx + 48, cy + 28, 66, 10, 3, '#895533', '#714731', 1.5);
    drawPerson(ctx, cx + 80, cy + 24, 0.85, '#31354c', { leftArm: lerp(-0.4, -1.3, p2), rightArm: lerp(0.4, 1.3, p2) });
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
    ctx.strokeStyle = '#def2f5'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(crestX - 4, crestY + 12, 14, -1.2, 1.4); ctx.stroke();
    ctx.restore();
    // Rising water overlay in late p2
    ctx.fillStyle = `rgba(37,99,235,${0.32 * p2})`;
    ctx.fillRect(cx - 160, lerp(cy + 62, cy - 10, p2), 320, lerp(0, 72, p2));
    drawStamp(ctx, cx - 72, cy - 52, '势不可挡', '#3e659d', p3, -0.12);
  },

  // 155. supine: person lying flat face-up ignoring a ringing alarm clock
  'supine'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Sofa / cot
    rrect(ctx, cx - 125, cy + 16, 175, 22, 8, '#ced5e2', '#6d748b', 2);
    rrect(ctx, cx - 120, cy + 38, 12, 18, 3, '#52566e'); rrect(ctx, cx + 32, cy + 38, 12, 18, 3, '#52566e');
    // Person rotating from sitting to completely flat supine on back
    const rot = lerp(-0.55, 0, p1);
    ctx.save(); ctx.translate(cx - 38, cy + 12); ctx.rotate(rot);
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-42, 0); ctx.lineTo(54, 0); ctx.stroke(); // torso & legs flat
    ctx.fillStyle = '#fde68a'; ctx.beginPath(); ctx.arc(-56, -4, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#41455d'; ctx.fillRect(-59, -9, 5, 2); // closed eye facing sky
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
    ctx.fillStyle = '#fef2f2'; ctx.strokeStyle = '#eb6b6f'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -11); ctx.moveTo(0, 0); ctx.lineTo(9, 4); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx + 108, cy - 24, '紧急事务!', '#eb6b6f', '#fff', 11);
    drawStamp(ctx, cx + 15, cy - 52, '消极倦怠', '#6d748b', p3, -0.12);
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
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 34, Math.sin(a) * 34); ctx.stroke();
    }
    ctx.fillStyle = '#714731'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Thick mud pit covering bottom half of wheel
    ctx.fillStyle = '#5c2d0c';
    ctx.beginPath(); ctx.ellipse(cx, cy + 44, 145, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#714731';
    ctx.beginPath(); ctx.ellipse(cx - 10, cy + 36, 95, 13, 0, 0, Math.PI * 2); ctx.fill();
    // Popping mud bubbles
    [-55, 25, 72].forEach((ox, i) => {
      const br = 3 + ((t * 14 + i * 3) % 6);
      ctx.strokeStyle = '#a16207'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx + ox, cy + 36, br, 0, Math.PI * 2); ctx.stroke();
    });
    drawArrow(ctx, wx + 44, wy - 8, wx + 82, wy - 8, '#ad6a33', 2.5, 8);
    drawCross(ctx, wx + 66, wy - 8, 9 * p2, '#ce5463', 3);
    drawStamp(ctx, cx + 68, cy - 48, '泥足深陷', '#714731', p3, -0.14);
  },

  // 157. unlettered: brick wall separates person from glowing book & letters turn to '?'
  'unlettered'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Person on left looking puzzled
    drawPerson(ctx, cx - 95, cy + 20, 1.0, '#41455d', { leftArm: -0.3, rightArm: 0.2 });
    // Open book on right with letters A B C
    rrect(ctx, cx + 44, cy + 4, 44, 34, 4, '#fff', '#52566e', 2);
    rrect(ctx, cx + 88, cy + 4, 44, 34, 4, '#f8fafc', '#52566e', 2);
    ['A', 'B', 'C'].forEach((ch, i) => {
      const fx = cx + 62 + i * 26;
      const fy = cy - 16 - Math.sin(t * 6 + i) * 5;
      ctx.fillStyle = '#468cae'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(ch, fx, fy);
    });
    // Brick barrier rising in middle
    const wallH = lerp(6, 94, p2);
    rrect(ctx, cx - 14, cy + 52 - wallH, 28, wallH, 4, '#6d748b', '#41455d', 2);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 1.5;
    for (let y = cy + 44; y > cy + 54 - wallH; y -= 16) {
      ctx.beginPath(); ctx.moveTo(cx - 14, y); ctx.lineTo(cx + 14, y); ctx.stroke();
    }
    // Scrambled '?' marks over left person
    if (p2 > 0.3) {
      ctx.fillStyle = '#52566e'; ctx.font = '800 18px Inter, sans-serif';
      ['?', '?', '?'].forEach((q, i) => ctx.fillText(q, cx - 120 + i * 24, cy - 38 - (i % 2) * 10));
    }
    drawStamp(ctx, cx + 10, cy - 58, '未受教化', '#52566e', p3, -0.12);
  },

  // 158. blemish: magnifying glass reveals a dark spot on a pristine white porcelain vase
  'blemish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Porcelain vase silhouette
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy - 58); ctx.lineTo(cx + 22, cy - 58);
    ctx.bezierCurveTo(cx + 16, cy - 34, cx + 48, cy - 12, cx + 40, cy + 32);
    ctx.lineTo(cx + 26, cy + 54); ctx.lineTo(cx - 26, cy + 54); ctx.lineTo(cx - 40, cy + 32);
    ctx.bezierCurveTo(cx - 48, cy - 12, cx - 16, cy - 34, cx - 22, cy - 58);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Glossy white shine on left
    ctx.strokeStyle = '#fffdf9'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 24, cy - 8); ctx.quadraticCurveTo(cx - 30, cy + 12, cx - 22, cy + 30); ctx.stroke();
    // Tiny dark blemish spot on right belly of vase
    const spotR = lerp(2.5, 9.5, p2);
    ctx.fillStyle = '#714731';
    ctx.beginPath(); ctx.arc(cx + 14, cy + 6, spotR, 0, Math.PI * 2); ctx.fill();
    // Magnifying glass gliding onto the blemish
    const mx = lerp(cx + 95, cx + 16, p2), my = lerp(cy - 35, cy + 6, p2);
    ctx.save(); ctx.translate(mx, my);
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(19, 19); ctx.lineTo(38, 38); ctx.stroke();
    ctx.fillStyle = 'rgba(254,243,199,0.35)'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 92, cy - 18, '光洁瓷面', '#6d748b', '#fff', 11);
    drawStamp(ctx, cx + 82, cy - 52, '白璧微瑕', '#ad6a33', p3, -0.14);
  },

  // 159. curmudgeon: grumpy elder under personal thundercloud despite bright sunshine
  'curmudgeon'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Bright cheerful sun in upper right corner
    ctx.fillStyle = '#f3c65d'; ctx.beginPath(); ctx.arc(cx + 115, cy - 58, 18, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + t * 1.5;
      ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx + 115 + Math.cos(a) * 23, cy - 58 + Math.sin(a) * 23);
      ctx.lineTo(cx + 115 + Math.cos(a) * 30, cy - 58 + Math.sin(a) * 30); ctx.stroke();
    }
    // Grumpy elder on left with walking cane
    const gx = cx - 42 + Math.sin(t * 28) * 1.5 * p2;
    drawPerson(ctx, gx, cy + 20, 1.05, '#7f1d1d', { headFill: '#fca5a5', leftArm: -0.2, rightArm: 0.7 });
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(gx + 22, cy + 16); ctx.lineTo(gx + 22, cy + 56); ctx.stroke();
    // Personal dark thundercloud hovering right over his head
    ctx.fillStyle = '#52566e';
    [[-22, -52, 16], [0, -60, 20], [22, -52, 15]].forEach(([ox, oy, r]) => {
      ctx.beginPath(); ctx.arc(gx + ox, cy + oy, r * p1, 0, Math.PI * 2); ctx.fill();
    });
    // Miniature lightning bolt & grumble speech bubble
    if (p2 > 0.2) {
      ctx.strokeStyle = '#f3cc64'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(gx, cy - 42); ctx.lineTo(gx - 6, cy - 30); ctx.lineTo(gx + 3, cy - 28); ctx.lineTo(gx - 3, cy - 18); ctx.stroke();
      drawTag(ctx, gx + 76, cy - 18, '#!@ 唠叨抱怨!', '#873448', '#fff', 12);
    }
    drawStamp(ctx, cx + 76, cy + 32, '暴躁怨夫', '#873448', p3, -0.14);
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
        ctx.fillStyle = '#714731'; ctx.beginPath(); ctx.arc(cx + ox, my, 6.5, 0, Math.PI * 2); ctx.fill();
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
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 60, cy - 36); ctx.lineTo(cx - 56, cy + 54);
    ctx.lineTo(cx + 56, cy + 54); ctx.lineTo(cx + 60, cy - 36); ctx.stroke();
    drawTag(ctx, cx - 108, cy - 48, '清水→泥水', '#714731', '#fff', 11);
    drawStamp(ctx, cx + 82, cy - 46, '浑浊不清', '#714731', p3, -0.13);
  },

  // 161. marsh: low-lying wetland with water pools, swaying cattail reeds, and mist
  'marsh'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Layered wetland water pools
    ctx.fillStyle = '#0d9488'; ctx.beginPath(); ctx.ellipse(cx, cy + 40, 148 * p1, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#047857'; ctx.beginPath(); ctx.ellipse(cx - 45, cy + 36, 52, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#468c73'; ctx.beginPath(); ctx.ellipse(cx + 58, cy + 44, 48, 9, 0, 0, Math.PI * 2); ctx.fill();
    // Swaying cattail reeds
    const sway = Math.sin(t * 7) * 9;
    [-105, -72, -32, 42, 86, 112].forEach((ox, i) => {
      const hReed = (52 + (i % 3) * 16) * p1;
      ctx.strokeStyle = '#4f8658'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + ox, cy + 40);
      ctx.quadraticCurveTo(cx + ox + sway * 0.5, cy + 40 - hReed * 0.5, cx + ox + sway, cy + 40 - hReed); ctx.stroke();
      if (i % 2 === 0 && p1 > 0.5) {
        ctx.strokeStyle = '#714731'; ctx.lineWidth = 7; ctx.lineCap = 'round';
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
    ctx.strokeStyle = '#edaa44'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 140, cy - 48); ctx.lineTo(lerp(cx - 140, cx - 10, p1), lerp(cy - 48, cy - 4, p1)); ctx.stroke();
    // Diffused soft light cone emerging on right side of pane
    if (p2 > 0.05) {
      const g = ctx.createLinearGradient(cx + 8, cy, cx + 145, cy + 28);
      g.addColorStop(0, `rgba(56,189,248,${0.65 * p2})`); g.addColorStop(1, 'rgba(250,204,21,0.05)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(cx + 8, cy - 22); ctx.lineTo(cx + 145, cy - 42);
      ctx.lineTo(cx + 145, cy + 56); ctx.lineTo(cx + 8, cy + 16); ctx.closePath(); ctx.fill();
      drawSparkle(ctx, cx + 96, cy + 8, 13 * p2, '#56a2bf', t * 3);
    }
    // Tilted frosted glass pane in center
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.16);
    rrect(ctx, -14, -56, 28, 112, 8, 'rgba(224,242,254,0.75)', '#468cae', 2.5);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-4, -40); ctx.lineTo(-4, 36); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 94, cy + 36, 'trans穿过 + luc光', '#468cae', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 52, '透光澄澈', '#56a2bf', p3, -0.12);
  },

  // 163. jog: rhythmic runner nudges a sleeping memory gear into spinning & lighting up
  'jog'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Jogging figure bobbing along left path
    const rx = lerp(cx - 135, cx - 42, p1);
    const bob = Math.abs(Math.sin(t * 22)) * 8;
    const swing = Math.sin(t * 22) * 0.7;
    drawPerson(ctx, rx, cy + 22 - bob, 0.95, '#5a9e68', { leftArm: swing, rightArm: -swing });
    ctx.strokeStyle = '#bbf7d0'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 56); ctx.lineTo(cx - 18, cy + 56); ctx.stroke();
    // Gentle nudge arrow hitting sleeping memory gear
    if (p1 > 0.7) drawArrow(ctx, cx - 18, cy + 4, lerp(cx - 18, cx + 22, p2), cy + 4, '#5a9e68', 3, 9);
    // Memory gear & lightbulb on right waking up
    const gearRot = p2 * 3.8;
    drawGear(ctx, cx + 62, cy + 16, 28, 8, gearRot, p2 > 0.25 ? '#86efac' : '#ced5e2', '#4f8658');
    drawLightbulb(ctx, cx + 62, cy - 42, 0.9, p2);
    drawTag(ctx, cx - 88, cy - 48, '慢跑 / 轻推', '#4f8658', '#fff', 11);
    drawStamp(ctx, cx + 78, cy + 48, '轻推唤起', '#5a9e68', p3, -0.10);
  },

  // 164. restless: figure paces rapidly back and forth past an empty chair with jitter wave
  'restless'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Empty chair in center
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 16, cy - 8); ctx.lineTo(cx - 16, cy + 46);
    ctx.moveTo(cx - 16, cy + 20); ctx.lineTo(cx + 16, cy + 20); ctx.lineTo(cx + 16, cy + 46); ctx.stroke();
    // Pacing person oscillating rapidly left and right with motion ghosts
    const px = cx + Math.sin(t * 18) * 95 * (0.3 + 0.7 * p2);
    ctx.globalAlpha = 0.22;
    drawPerson(ctx, cx + Math.sin(t * 18 - 0.5) * 95 * (0.3 + 0.7 * p2), cy + 14, 0.95, '#d46c42');
    ctx.globalAlpha = 1;
    drawPerson(ctx, px, cy + 14, 0.95, '#d46c42', { leftArm: Math.cos(t * 18) * 0.7, rightArm: -Math.cos(t * 18) * 0.7 });
    // Spiky jitter waveform along bottom
    ctx.strokeStyle = '#e9874c'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = -140; x <= 140; x += 10) {
      const y = cy + 56 + Math.sin(x * 0.35 + t * 30) * 6 * (0.3 + 0.7 * p2);
      if (x === -140) ctx.moveTo(cx + x, y); else ctx.lineTo(cx + x, y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 88, cy - 56, '坐立不安', '#d46c42', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 52, '躁动难安', '#d46c42', p3, -0.14);
  },

  // 165. serendipity: straying off a path chasing a butterfly reveals a glowing treasure chest
  'serendipity'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Straight planned dashed path vs curved accidental detour
    ctx.save(); ctx.setLineDash([6, 6]); ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2.5;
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
    rrect(ctx, cx + 62, cy - 2, 50, 32, 5, '#ce8837', '#714731', 2);
    ctx.save(); ctx.translate(cx + 62, cy - 2); ctx.rotate(-0.65 * p2);
    rrect(ctx, 0, -14, 50, 14, 5, '#edaa44', '#714731', 2); ctx.restore();
    if (p2 > 0.35) {
      drawSparkle(ctx, cx + 87, cy - 24, 14 * p2, '#f3c65d', t * 4);
      drawSparkle(ctx, cx + 114, cy - 12, 9 * p2, '#a855f7', -t * 3);
      drawSparkle(ctx, cx + 62, cy - 20, 8 * p2, '#79bfd5', t * 5);
    }
    drawStamp(ctx, cx - 55, cy - 52, '意外之喜', '#8b5cf6', p3, -0.12);
  },

  // 166. striate: glacier ice chisel carves parallel grooves across a smooth rock slab
  'striate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Smooth rock slab
    rrect(ctx, cx - 135, cy - 16, 270, 68, 10, '#e6e8f0', '#6d748b', 2.5);
    // Parallel striated grooves carved left-to-right
    const cutX = lerp(cx - 122, cx + 122, p2);
    [-4, 10, 24, 38].forEach((oy) => {
      ctx.strokeStyle = '#468cae'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx - 122, cy + oy); ctx.lineTo(cutX, cy + oy); ctx.stroke();
    });
    // Moving glacier block / comb chisel on top
    ctx.save(); ctx.translate(cutX, cy - 32);
    ctx.fillStyle = 'rgba(186,230,253,0.9)'; ctx.strokeStyle = '#377997'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-22, -26); ctx.lineTo(20, -26); ctx.lineTo(14, 20); ctx.lineTo(-16, 20); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    // Flying frost chips while carving
    if (p2 > 0.05 && p2 < 0.95) {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = '#79bfd5';
        ctx.beginPath(); ctx.arc(cutX + 10 + i * 7, cy - 6 - ((t * 40 + i * 9) % 18), 2.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawStamp(ctx, cx - 64, cy - 58, '刻画条纹', '#468cae', p3, -0.12);
  },

  // 167. relish: steaming golden tart with aroma ribbons & blooming delight rings
  'relish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Plate & golden pie slice
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#ced5e2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(cx - 32, cy + 36, 62, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#edaa44'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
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
    drawPerson(ctx, cx + 74, cy + 16, 1.0, '#895533', { headFill: '#fde68a', leftArm: -0.9, rightArm: 0.9 });
    if (p2 > 0.15) {
      ctx.strokeStyle = `rgba(245,158,11,${0.55 * (1 - p2 * 0.3)})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx + 74, cy - 18, lerp(16, 42, p2), 0, Math.PI * 2); ctx.stroke();
      drawSparkle(ctx, cx + 38, cy - 38, 10 * p2, '#edaa44', t * 3);
      drawSparkle(ctx, cx + 110, cy - 34, 10 * p2, '#d46c42', -t * 3);
    }
    drawStamp(ctx, cx - 52, cy - 52, '津津乐道', '#ce8837', p3, -0.12);
  },

  // 168. check: charging red arrow abruptly halted by a slammed-down barrier wall
  'check'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Checkered floor strip (chess reference)
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#e6e8f0' : '#98a1b9';
      ctx.fillRect(cx - 140 + i * 35, cy + 44, 35, 12);
    }
    // Charging red arrow rushing from left toward center
    const tipX = p2 < 0.35 ? lerp(cx - 145, cx - 10, clamp01(p1 * 0.7 + p2 * 1.1)) : cx - 10 - Math.sin((p2 - 0.35) * 14) * 5 * (1 - p2);
    drawArrow(ctx, cx - 150, cy + 6, tipX, cy + 6, '#ce5463', 6, 15);
    // Heavy steel barrier slamming down abruptly
    const wallY = lerp(cy - 105, cy - 42, easeBack(seg(t, 0.28, 0.50)));
    rrect(ctx, cx - 4, wallY, 24, 86, 5, '#31354c', '#ce5463', 2.5);
    // Impact shockwave ring on collision
    const hit = seg(t, 0.45, 0.72);
    if (hit > 0 && hit < 1) {
      ctx.strokeStyle = `rgba(220,38,38,${1 - hit})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx - 4, cy + 6, 10 + hit * 34, 0, Math.PI * 2); ctx.stroke();
    }
    drawTag(ctx, cx + 82, cy + 6, '骤然逼停!', '#ce5463', '#fff', 12);
    drawStamp(ctx, cx + 76, cy - 50, '立墙遏制', '#ce5463', p3, -0.14);
  },

  // 169. excavate: shovel scoops earth out of layered soil revealing a buried amphora
  'excavate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Layered soil ground
    rrect(ctx, cx - 150, cy + 4, 300, 56, 6, '#a16207', '#714731', 2);
    // Dug-out cavity growing deeper
    const pitD = lerp(6, 46, p2);
    ctx.fillStyle = '#fff1c8';
    ctx.beginPath(); ctx.moveTo(cx - 68, cy + 3); ctx.lineTo(cx + 22, cy + 3);
    ctx.lineTo(cx + 8, cy + 4 + pitD); ctx.lineTo(cx - 52, cy + 4 + pitD); ctx.closePath(); ctx.fill();
    // Buried ancient vase revealed inside pit
    if (p2 > 0.35) {
      ctx.fillStyle = '#ce8837'; ctx.strokeStyle = '#714731'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx - 22, cy + 34, 13, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      rrect(ctx, cx - 28, cy + 15, 12, 8, 2, '#ce8837', '#714731', 1.5);
    }
    // Growing dirt mound piled on the right
    ctx.fillStyle = '#714731';
    ctx.beginPath(); ctx.moveTo(cx + 42, cy + 4);
    ctx.quadraticCurveTo(cx + 90, cy + 4 - lerp(4, 42, p2), cx + 138, cy + 4); ctx.closePath(); ctx.fill();
    // Swinging shovel arm scooping soil out
    const armAng = lerp(-0.5, 0.75, Math.sin(p2 * Math.PI));
    ctx.save(); ctx.translate(cx + 28, cy - 48); ctx.rotate(armAng);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-42, 46); ctx.stroke();
    rrect(ctx, -56, 40, 20, 14, 4, '#6d748b', '#31354c', 2);
    ctx.restore();
    drawStamp(ctx, cx - 78, cy - 52, '掘土成洞', '#ad6a33', p3, -0.12);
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
      drawSparkle(ctx, cx + 18, cy - 32, 11 * p2, '#f3cc64', t * 5);
      drawSparkle(ctx, cx + 44, cy + 28, 9 * p2, '#edaa44', -t * 4);
    }
    // Bystander on right covering ears
    drawPerson(ctx, cx + 106, cy + 20, 0.95, '#52566e', { leftArm: -1.2, rightArm: 1.2 });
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
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#6a53a5'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(0, -openH, 34, 0);
    ctx.quadraticCurveTo(0, openH, -34, 0); ctx.fill(); ctx.stroke();
    if (openH > 5) {
      ctx.fillStyle = '#312e81'; ctx.beginPath(); ctx.arc(0, 0, Math.min(9, openH * 0.6), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // Sneaking figure slipping past with illicit bag on right
    const sx = lerp(cx + 12, cx + 112, p2);
    drawPerson(ctx, sx, cy + 20, 0.9, '#312e81', { leftArm: 0.4, rightArm: -0.3 });
    rrect(ctx, sx + 14, cy + 12, 20, 22, 6, '#edaa44', '#895533', 2);
    // Covert dashed wink/handshake line linking them
    ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 18); ctx.quadraticCurveTo(cx + 38, cy - 28, sx - 8, cy - 8); ctx.stroke();
    ctx.restore();
    drawTag(ctx, cx - 64, cy + 36, '闭眼假装不见', '#6a53a5', '#fff', 11);
    drawStamp(ctx, cx + 62, cy - 54, '纵容共谋', '#6a53a5', p3, -0.14);
  },

  // 172. inundate: multi-layered flood waves surge over valley rooftops
  'inundate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Three little valley houses
    [-78, 0, 78].forEach((ox) => {
      rrect(ctx, cx + ox - 20, cy + 12, 40, 38, 2, '#f8fafc', '#6d748b', 2);
      ctx.fillStyle = '#ce5463';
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
    drawTag(ctx, cx - 88, cy - 54, 'in涌入 + und波浪', '#3e659d', '#fff', 11);
    drawStamp(ctx, cx + 74, cy - 50, '如潮淹没', '#517baa', p3, -0.12);
  },

  // 173. detour: roadblock forces a moving car onto an arched bypass loop
  'detour'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Main straight road
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 150, cy + 32); ctx.lineTo(cx + 150, cy + 32); ctx.stroke();
    // Orange roadblock barrier in center
    rrect(ctx, cx - 18, cy + 12, 36, 26, 4, '#e9874c', '#9a3412', 2);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 10, cy + 16); ctx.lineTo(cx - 10, cy + 34); ctx.moveTo(cx + 10, cy + 16); ctx.lineTo(cx + 10, cy + 34); ctx.stroke();
    // Arched amber detour bypass curve
    ctx.save(); ctx.setLineDash([7, 6]); ctx.strokeStyle = '#ce8837'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx - 95, cy + 32); ctx.quadraticCurveTo(cx, cy - 68, cx + 95, cy + 32); ctx.stroke();
    ctx.restore();
    // Little moving car dot traveling along the detour arc
    const u = clamp01(p1 * 0.2 + p2 * 0.8);
    const carX = (1 - u) * (1 - u) * (cx - 95) + 2 * (1 - u) * u * cx + u * u * (cx + 95);
    const carY = (1 - u) * (1 - u) * (cy + 32) + 2 * (1 - u) * u * (cy - 68) + u * u * (cy + 32);
    rrect(ctx, carX - 12, carY - 8, 24, 14, 5, '#517baa', '#1e3a8a', 2);
    drawTag(ctx, cx, cy - 52, 'DETOUR 绕行', '#ce8837', '#fff', 11);
    drawStamp(ctx, cx + 78, cy - 48, '绕道偏离', '#ce8837', p3, -0.13);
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
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 42); ctx.stroke();
    ctx.strokeStyle = '#468cae'; ctx.fillStyle = '#79bfd5'; ctx.lineWidth = 2.5;
    const bend = lerp(-26, 22, p2);
    ctx.beginPath(); ctx.moveTo(-36, 4); ctx.quadraticCurveTo(0, bend, 36, 4); ctx.stroke();
    ctx.restore();
    // Swirling blown leaves
    for (let i = 0; i < 5; i++) {
      const lx = lerp(cx - 110, cx + 135, clamp01(p2 * 1.15 - i * 0.08));
      const ly = cy - 28 + i * 16 + Math.sin(t * 14 + i) * 10;
      ctx.fillStyle = i % 2 === 0 ? '#edaa44' : '#d46c42';
      ctx.beginPath(); ctx.ellipse(lx, ly, 7, 3.5, t * 8 + i, 0, Math.PI * 2); ctx.fill();
    }
    drawStamp(ctx, cx - 64, cy - 52, '情绪骤发', '#468cae', p3, -0.14);
  },

  // 175. residual: flask pours out its main stream, leaving a stubborn glowing residue at bottom
  'residual'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glass beaker in center draining out via side spout
    const level = lerp(64, 12, p2); // never hits 0 — residual remains!
    rrect(ctx, cx - 44, cy + 48 - level, 88, level, 4, p2 > 0.5 ? '#6d748b' : '#98a1b9');
    // Stubborn bottom residue ring highlighted in amber-slate
    rrect(ctx, cx - 44, cy + 36, 88, 12, 4, '#52566e');
    ctx.strokeStyle = '#41455d'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 46, cy - 36); ctx.lineTo(cx - 46, cy + 48);
    ctx.lineTo(cx + 46, cy + 48); ctx.lineTo(cx + 46, cy - 36); ctx.stroke();
    // Main departing arrow flowing away to right
    if (p2 > 0.1 && p2 < 0.9) {
      drawArrow(ctx, cx + 52, cy + 4, cx + 128, cy + 4, '#98a1b9', 3.5, 10);
    }
    // Magnified pointer to remaining residue
    if (p2 > 0.55) {
      drawArrow(ctx, cx - 108, cy + 42, cx - 54, cy + 42, '#25283e', 2.5, 8);
      drawTag(ctx, cx - 108, cy + 20, '残存余量', '#52566e', '#fff', 11);
    }
    drawStamp(ctx, cx + 72, cy - 48, '余韵残存', '#6d748b', p3, -0.12);
  },

  // 176. contrite: pestle grinds pride inside mortar into soft indigo tears while figure bows
  'contrite'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Stone mortar on left (con + trit = completely crushed/ground)
    ctx.fillStyle = '#e0e7ff'; ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(cx - 56, cy + 12, 34, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Pestle pressing down & grinding
    const pressY = lerp(-24, 4, Math.sin(p2 * Math.PI));
    ctx.save(); ctx.translate(cx - 56, cy + pressY); ctx.rotate(0.28);
    rrect(ctx, -6, -34, 12, 42, 6, '#9983d4', '#312e81', 2); ctx.restore();
    // Cracked heart inside mortar dissolving into indigo teardrops
    ctx.fillStyle = '#7664bd';
    for (let i = 0; i < 4; i++) {
      const dy = cy + 20 + ((t * 45 + i * 10) % 28) * p2;
      ctx.beginPath(); ctx.arc(cx - 68 + i * 8, dy, 3 * p2, 0, Math.PI * 2); ctx.fill();
    }
    // Remorseful figure bowing head deeply on right
    ctx.save(); ctx.translate(cx + 58, cy + 20);
    drawPerson(ctx, 0, 0, 1.0, '#312e81', { headFill: '#c7d2fe', leftArm: 0.7, rightArm: -0.7 });
    ctx.restore();
    drawTag(ctx, cx - 56, cy - 52, 'con完全 + trit碾碎', '#7664bd', '#fff', 11);
    drawStamp(ctx, cx + 68, cy - 48, '深切痛悔', '#7664bd', p3, -0.13);
  },

  // 177. toy: casual yo-yo string bounces a serious glowing contract/heart like a plaything
  'toy'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Casual hand / finger loop at top
    rrect(ctx, cx - 22, cy - 72, 44, 16, 8, '#fde68a', '#ad6a33', 2);
    // Bouncing yo-yo string
    const dropY = cy - 46 + (0.5 - 0.5 * Math.cos(t * 16)) * 78 * (0.25 + 0.75 * p2);
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 56); ctx.lineTo(cx, dropY); ctx.stroke();
    // Serious contract/heart treated as a spinning yo-yo toy
    ctx.save(); ctx.translate(cx, dropY); ctx.rotate(t * 12 * p2);
    ctx.fillStyle = '#fbcfe8'; ctx.strokeStyle = '#d8759c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#be185d'; ctx.font = '800 11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('正事', 0, 4);
    ctx.restore();
    drawTag(ctx, cx - 96, cy + 16, '当玩具随意拨弄', '#bc578a', '#fff', 11);
    drawStamp(ctx, cx + 78, cy - 44, '草率摆弄', '#d8759c', p3, -0.14);
  },

  // 178. inalienable: emerald rights shield welded to chest resists a pulling claw
  'inalienable'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Person on left holding unmovable emerald RIGHTS shield
    drawPerson(ctx, cx - 76, cy + 20, 1.0, '#065f46');
    ctx.fillStyle = '#65ae84'; ctx.strokeStyle = '#064e3b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 32, cy - 22); ctx.lineTo(cx + 8, cy - 22);
    ctx.lineTo(cx + 8, cy + 12); ctx.lineTo(cx - 12, cy + 32); ctx.lineTo(cx - 32, cy + 12); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Welded chain links connecting person to shield
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx - 64, cy + 4); ctx.lineTo(cx - 32, cy + 4); ctx.stroke();
    // Pulling claw from right strains to yank it, then snaps back empty
    const pull = Math.sin(p2 * Math.PI);
    const clawX = lerp(cx + 128, cx + 14, pull);
    ctx.strokeStyle = '#ce5463'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx + 152, cy + 4); ctx.lineTo(clawX, cy + 4);
    ctx.moveTo(clawX + 10, cy - 12); ctx.lineTo(clawX, cy + 4); ctx.lineTo(clawX + 10, cy + 20); ctx.stroke();
    if (p2 > 0.65) drawCross(ctx, cx + 62, cy + 4, 14, '#ce5463', 3.5);
    drawTag(ctx, cx - 12, cy + 48, '天赋权利', '#468c73', '#fff', 11);
    drawStamp(ctx, cx + 66, cy - 50, '不可剥夺', '#468c73', p3, -0.12);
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
    ctx.fillStyle = '#ede9fe'; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 48, cy - 28); ctx.lineTo(cx, cy - 62); ctx.lineTo(cx + 48, cy - 28); ctx.closePath();
    ctx.fill(); ctx.stroke();
    [-32, 0, 32].forEach(ox => rrect(ctx, cx + ox - 5, cy - 28, 10, 44, 2, '#ddd6fe', '#906bc1', 1.8));
    rrect(ctx, cx - 54, cy + 16, 108, 10, 3, '#c4b5fd', '#8560b2', 2);
    // Two figures bowing on left and right
    drawPerson(ctx, cx - 96, cy + 28, 0.85, '#4c1d95', { rightArm: -0.6 });
    drawPerson(ctx, cx + 96, cy + 28, 0.85, '#4c1d95', { leftArm: 0.6 });
    drawSparkle(ctx, cx, cy - 72, 11 * p2, '#edaa44', t * 3);
    drawStamp(ctx, cx + 74, cy - 48, '敬畏尊崇', '#906bc1', p3, -0.12);
  },

  // 180. husky: jagged rough soundwave (raspy voice) paired with a broad muscular frame
  'husky'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left: rough jagged sawtooth sound wave (sandpaper voice)
    rrect(ctx, cx - 148, cy - 28, 134, 56, 8, '#fff1c8', '#895533', 2);
    ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 22; i++) {
      const x = cx - 138 + i * 5.2;
      const y = cy + (i % 2 === 0 ? -14 : 14) * (0.4 + 0.6 * Math.sin(t * 18 + i)) * p1;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    drawTag(ctx, cx - 82, cy + 44, '沙哑粗糙嗓音', '#895533', '#fff', 11);
    // Right: broad-shouldered muscular silhouette flexing
    const sx = cx + 68, s = lerp(0.85, 1.25, p2);
    ctx.save(); ctx.translate(sx, cy + 6); ctx.scale(s, s);
    ctx.fillStyle = '#fde68a'; ctx.strokeStyle = '#714731'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, -32, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#895533';
    ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(24, -18); ctx.lineTo(14, 18); ctx.lineTo(-14, 18); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-22, -14); ctx.lineTo(-34, -4); ctx.lineTo(-28, -22);
    ctx.moveTo(22, -14); ctx.lineTo(34, -4); ctx.lineTo(28, -22); ctx.stroke();
    ctx.restore();
    drawStamp(ctx, cx + 68, cy - 54, '低沉威猛', '#895533', p3, -0.12);
  },

  // 181. epithet: descriptive purple ribbon label swoops down and pins onto a portrait
  'epithet'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Portrait plaque in center
    rrect(ctx, cx - 64, cy - 36, 128, 86, 10, '#f8fafc', '#6d748b', 2.5);
    ctx.fillStyle = '#ced5e2'; ctx.beginPath(); ctx.arc(cx, cy - 6, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#41455d'; ctx.font = '800 13px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ALEXANDER', cx, cy + 32);
    // Descriptive epithet ribbon swooping down from above and sticking on
    const tagY = lerp(cy - 92, cy - 42, easeBack(seg(t, 0.25, 0.62)));
    ctx.save(); ctx.translate(cx, tagY); ctx.rotate(lerp(-0.22, -0.04, p2));
    rrect(ctx, -68, -14, 136, 28, 14, '#9a71b8', '#654278', 2);
    ctx.fillStyle = '#fff'; ctx.font = '800 12px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('★ "THE GREAT" ★', 0, 4);
    ctx.restore();
    if (p2 > 0.65) drawSparkle(ctx, cx + 74, cy - 42, 11 * p2, '#a855f7', t * 4);
    drawStamp(ctx, cx - 78, cy - 54, '特征绰号', '#9a71b8', p3, -0.14);
  },

  // 182. chary: explorer carefully taps each stepping stone across a ravine before stepping
  'chary'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Ravine gap with stepping stones
    ctx.fillStyle = '#ccfbf1'; ctx.fillRect(cx - 110, cy + 38, 220, 22);
    [-60, 0, 60].forEach((ox, i) => {
      const tested = p2 > i * 0.3 + 0.1;
      rrect(ctx, cx + ox - 22, cy + 28, 44, 16, 6, tested ? '#14b8a6' : '#ced5e2', '#387e77', 2);
      ctx.fillStyle = tested ? '#fff' : '#52566e'; ctx.font = '800 11px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(tested ? '✓' : '?', cx + ox, cy + 40);
    });
    // Cautious explorer inching forward with testing stick
    const px = lerp(cx - 115, cx - 12, p2);
    drawPerson(ctx, px, cy + 4, 0.95, '#387e77', { rightArm: 0.35 + Math.sin(t * 14) * 0.15 });
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px + 16, cy - 2); ctx.lineTo(px + 54, cy + 28 - Math.abs(Math.sin(t * 14)) * 10); ctx.stroke();
    drawTag(ctx, cx - 96, cy - 52, '反复试探', '#387e77', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 48, '步步为营', '#387e77', p3, -0.12);
  },

  // 183. archetype: glowing master blueprint '#01' stamps out derivative copies
  'archetype'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Glowing master blueprint #01 on left
    rrect(ctx, cx - 142, cy - 36, 66, 76, 10, '#eef2ff', '#7664bd', 3);
    ctx.strokeStyle = '#7664bd'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 109, cy - 20); ctx.lineTo(cx - 88, cy + 16); ctx.lineTo(cx - 130, cy + 16); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = '#6a53a5'; ctx.font = '800 11px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('原型 #01', cx - 109, cy + 32);
    // Derivative copies marching rightward
    for (let i = 0; i < 3; i++) {
      const k = easeBack(seg(t, 0.30 + i * 0.13, 0.48 + i * 0.13));
      if (k <= 0.01) continue;
      const bx = cx - 32 + i * 62;
      ctx.save(); ctx.translate(bx, cy + 4); ctx.scale(k, k);
      rrect(ctx, -22, -26, 44, 52, 7, '#f8fafc', '#98a1b9', 2);
      ctx.strokeStyle = '#9983d4'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(13, 10); ctx.lineTo(-13, 10); ctx.closePath(); ctx.stroke();
      ctx.restore();
      drawArrow(ctx, cx - 72, cy + 4, bx - 26, cy + 4, '#818cf8', 2, 7);
    }
    drawStamp(ctx, cx + 68, cy - 52, '鼻祖原型', '#9983d4', p3, -0.12);
  },

  // 184. convoke: ringing bell at round table pulls scattered people inward to convene
  'convoke'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Central conference table
    ctx.fillStyle = '#e0ecf7'; ctx.strokeStyle = '#517baa'; ctx.lineWidth = 2.5;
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
    drawTag(ctx, cx - 88, cy - 58, 'con一起 + voke喊', '#517baa', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 52, '召集开会', '#517baa', p3, -0.12);
  },

  // 185. intangible: reaching hand sweeps straight through a translucent glowing cloud prism
  'intangible'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Ethereal glowing cyan cloud/diamond floating in center
    const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 46);
    g.addColorStop(0, 'rgba(6,182,212,0.75)'); g.addColorStop(1, 'rgba(6,182,212,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 46 * p1, 0, Math.PI * 2); ctx.fill();
    ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#4a929f'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx + 32, cy); ctx.lineTo(cx, cy + 34); ctx.lineTo(cx - 32, cy); ctx.closePath(); ctx.stroke();
    ctx.restore();
    // Reaching hand/arrow passing cleanly through without resistance
    const hx = lerp(cx - 135, cx + 110, p2);
    drawArrow(ctx, hx - 40, cy, hx, cy, '#52566e', 4, 11);
    // Shimmering stardust ripples when hand passes through center
    if (p2 > 0.35 && p2 < 0.85) {
      drawSparkle(ctx, cx + 14, cy - 18, 10, '#80cad2', t * 5);
      drawSparkle(ctx, cx - 16, cy + 16, 8, '#65b0b9', -t * 4);
    }
    drawTag(ctx, cx - 86, cy + 48, '触碰穿透·无实体', '#0e7490', '#fff', 11);
    drawStamp(ctx, cx + 74, cy - 52, '无形资产', '#65b0b9', p3, -0.12);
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
    ctx.fillStyle = '#def2f5'; ctx.strokeStyle = '#468cae'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx + 35, cy + 16);
    ctx.quadraticCurveTo(cx + 75, cy - 34, cx + 135, cy - 4);
    ctx.quadraticCurveTo(cx + 88, cy + 12, cx + 35, cy + 16); ctx.fill(); ctx.stroke();
    // Matching bridge arc & equivalence sign
    if (p2 > 0.1) {
      ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#0d9488'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 85, cy - 22); ctx.quadraticCurveTo(cx, cy - 72 * p2, cx + 85, cy - 22); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#387e77'; ctx.font = '800 22px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('≈', cx, cy + 8);
    }
    drawTag(ctx, cx - 88, cy + 44, '鸟翼', '#0d9488', '#fff', 11);
    drawTag(ctx, cx + 88, cy + 44, '机翼', '#468cae', '#fff', 11);
    drawStamp(ctx, cx, cy - 56, '结构相似', '#0d9488', p3, -0.08);
  },

  // 187. vaccinate: syringe injects green droplet forming a hex shield that deflects viruses
  'vaccinate'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Syringe sliding in from upper-left
    const sx = lerp(cx - 135, cx - 64, p1);
    ctx.save(); ctx.translate(sx, cy - 12); ctx.rotate(0.25);
    rrect(ctx, -28, -9, 44, 18, 4, '#ecfdf5', '#468c73', 2);
    rrect(ctx, -26 + p2 * 22, -6, 16, 12, 2, '#65ae84');
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(36, 0); ctx.stroke();
    ctx.restore();
    // Healthy cell in center + hexagonal green immunity shield
    ctx.fillStyle = '#d1fae5'; ctx.strokeStyle = '#65ae84'; ctx.lineWidth = 2.5;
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
    ctx.fillStyle = '#eb6b6f'; ctx.beginPath(); ctx.arc(vx, vy, 9, 0, Math.PI * 2); ctx.fill();
    drawStamp(ctx, cx + 68, cy - 52, '接种免疫', '#65ae84', p3, -0.12);
  },

  // 188. rash: red figure sprints blindly past a THINK warning sign right off a cliff
  'rash'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Cliff ledge on left
    ctx.fillStyle = '#ced5e2'; ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 155, cy + 28); ctx.lineTo(cx + 18, cy + 28);
    ctx.lineTo(cx + 8, cy + 62); ctx.lineTo(cx - 155, cy + 62); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Blinking yellow warning sign at cliff edge
    ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 8); ctx.lineTo(cx - 12, cy + 28); ctx.stroke();
    ctx.fillStyle = Math.sin(t * 24) > 0 ? '#f3cc64' : '#fef08a'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 34); ctx.lineTo(cx + 6, cy - 4); ctx.lineTo(cx - 30, cy - 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#895533'; ctx.font = '800 14px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', cx - 12, cy - 10);
    // Impulsive figure sprinting straight past sign off ledge
    const rx = lerp(cx - 125, cx + 92, p2);
    const ry = rx > cx + 18 ? cy - 2 + Math.pow((rx - (cx + 18)) / 24, 1.8) * 14 : cy - 2;
    drawPerson(ctx, rx, ry, 0.9, '#eb6b6f', { leftArm: -0.9, rightArm: 0.9 });
    drawTag(ctx, cx - 88, cy - 52, '不顾警告猛冲', '#eb6b6f', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 48, '轻率冲动', '#eb6b6f', p3, -0.14);
  },

  // 189. fictitious: whimsical purple unicorn cutout lifts off an open storybook
  'fictitious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Open storybook at bottom
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#8560b2'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx, cy + 48); ctx.quadraticCurveTo(cx - 52, cy + 32, cx - 96, cy + 48);
    ctx.lineTo(cx - 86, cy + 20); ctx.quadraticCurveTo(cx - 42, cy + 8, cx, cy + 22);
    ctx.quadraticCurveTo(cx + 42, cy + 8, cx + 86, cy + 20); ctx.lineTo(cx + 96, cy + 48);
    ctx.quadraticCurveTo(cx + 52, cy + 32, cx, cy + 48); ctx.fill(); ctx.stroke();
    // Floating cardboard cloud/castle cutout lifting from pages with dashed outline
    const liftY = lerp(cy + 10, cy - 32, p2);
    ctx.save(); ctx.translate(cx, liftY);
    ctx.setLineDash([5, 4]); ctx.fillStyle = `rgba(139,92,246,${0.25 + 0.5 * p2})`; ctx.strokeStyle = '#906bc1'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-36, 20); ctx.lineTo(-36, -12); ctx.lineTo(-18, -28); ctx.lineTo(0, -12);
    ctx.lineTo(18, -28); ctx.lineTo(36, -12); ctx.lineTo(36, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    drawSparkle(ctx, cx - 54, liftY - 12, 9 * p2, '#a855f7', t * 4);
    drawTag(ctx, cx - 88, cy - 52, '纸上虚构城堡', '#906bc1', '#fff', 11);
    drawStamp(ctx, cx + 76, cy - 48, '纯属虚构', '#8b5cf6', p3, -0.14);
  },

  // 190. extraction: deep glowing underground roots trace ancestry up to one descendant leaf
  'extraction'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Soil horizon line
    ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 145, cy + 16); ctx.lineTo(cx + 145, cy + 16); ctx.stroke();
    // Deep glowing emerald ancestry roots underground
    ctx.strokeStyle = '#468c73'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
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
      ctx.fillStyle = '#65ae84'; ctx.beginPath(); ctx.arc(cx, cy - 52, 11, 0, Math.PI * 2); ctx.fill();
    }
    drawTag(ctx, cx - 96, cy + 44, '根系渊源', '#468c73', '#fff', 11);
    drawStamp(ctx, cx + 82, cy - 48, '血统出身', '#468c73', p3, -0.12);
  },

  // 191. clout: heavy pendulum strikes a gong sending shockwaves that topple pillars
  'clout'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Heavy iron pendulum swinging into gong on left
    const ang = lerp(-1.05, -0.05, easeOut(seg(t, 0, 0.36)));
    ctx.save(); ctx.translate(cx - 102, cy - 72); ctx.rotate(ang);
    ctx.strokeStyle = '#52566e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 68); ctx.stroke();
    ctx.fillStyle = '#ab3d52'; ctx.beginPath(); ctx.arc(0, 72, 13, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Gong disc
    ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#895533'; ctx.lineWidth = 3;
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
      rrect(ctx, -6, -46, 12, 46, 3, '#ced5e2', '#52566e', 2); ctx.restore();
    }
    drawStamp(ctx, cx + 68, cy - 52, '权势影响', '#ab3d52', p3, -0.14);
  },

  // 192. paraphrase: speech bubble of shapes passes through prism into reworded equivalent shapes
  'paraphrase'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left bubble: original phrasing (square, circle, triangle)
    rrect(ctx, cx - 150, cy - 36, 102, 54, 12, '#def2f5', '#468cae', 2.5);
    ctx.fillStyle = '#377997';
    ctx.fillRect(cx - 134, cy - 18, 16, 16);
    ctx.beginPath(); ctx.arc(cx - 98, cy - 10, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 68, cy - 19); ctx.lineTo(cx - 58, cy - 1); ctx.lineTo(cx - 78, cy - 1); ctx.closePath(); ctx.fill();
    // Center transformation arrows + equals sign
    drawArrow(ctx, cx - 42, cy - 9, lerp(cx - 42, cx + 42, p2), cy - 9, '#468cae', 3.5, 10);
    ctx.fillStyle = '#468cae'; ctx.font = '800 18px Inter, sans-serif'; ctx.textAlign = 'center';
    if (p2 > 0.3) ctx.fillText('=', cx, cy + 20);
    // Right bubble: reworded equivalent phrasing (diamond, star, hex)
    if (p2 > 0.35) {
      const k = easeBack(seg(t, 0.45, 0.72));
      ctx.save(); ctx.translate(cx + 99, cy - 9); ctx.scale(k, k);
      rrect(ctx, -51, -27, 102, 54, 12, '#f0f9ff', '#56a2bf', 2.5);
      drawSparkle(ctx, -28, 0, 10, '#468cae', 0);
      ctx.fillStyle = '#56a2bf';
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(10, 0); ctx.lineTo(0, 10); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fill();
      rrect(ctx, 20, -8, 16, 16, 5, '#377997');
      ctx.restore();
    }
    drawTag(ctx, cx - 99, cy + 38, '原句措辞', '#377997', '#fff', 11);
    drawTag(ctx, cx + 99, cy + 38, '换词同义', '#56a2bf', '#fff', 11);
    drawStamp(ctx, cx, cy - 58, '意译改写', '#468cae', p3, -0.10);
  },

  // 193. paradise: Persian garden arch opens to a fountain, blooming flowers, and rainbow
  'paradise'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Soft rainbow arc overhead
    ['#f43f5e', '#edaa44', '#65ae84', '#79bfd5'].forEach((col, i) => {
      ctx.strokeStyle = col; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy + 44, 108 - i * 6, Math.PI, Math.PI + Math.PI * p2); ctx.stroke();
    });
    // Walled garden meadow & sparkling central fountain
    ctx.fillStyle = '#a7f3d0'; ctx.beginPath(); ctx.ellipse(cx, cy + 48, 138, 18, 0, 0, Math.PI * 2); ctx.fill();
    rrect(ctx, cx - 22, cy + 32, 44, 16, 6, '#e6e8f0', '#6d748b', 2);
    if (p1 > 0.3) {
      ctx.strokeStyle = '#79bfd5'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy + 32); ctx.quadraticCurveTo(cx - 22, cy - 18, cx - 34, cy + 28);
      ctx.moveTo(cx, cy + 32); ctx.quadraticCurveTo(cx + 22, cy - 18, cx + 34, cy + 28); ctx.stroke();
    }
    // Blooming flowers around fountain
    [-86, -54, 54, 86].forEach((ox, i) => {
      const fr = 8 * p2;
      ctx.fillStyle = i % 2 === 0 ? '#f472b6' : '#f3c65d';
      ctx.beginPath(); ctx.arc(cx + ox, cy + 38, Math.max(0.5, fr), 0, Math.PI * 2); ctx.fill();
    });
    drawSparkle(ctx, cx, cy - 12, 11 * p2, '#f3c65d', t * 3);
    drawStamp(ctx, cx + 72, cy - 52, '极乐天堂', '#65ae84', p3, -0.12);
  },

  // 194. nil: digital counter ticks down to 0 while stack of coins evaporates into emptiness
  'nil'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Digital scoreboard on left counting down 5 -> 0
    rrect(ctx, cx - 135, cy - 34, 94, 72, 10, '#25283e', '#52566e', 2.5);
    const val = Math.max(0, Math.round(lerp(5, 0, p2)));
    ctx.fillStyle = val === 0 ? '#98a1b9' : '#79bfd5';
    ctx.font = '800 40px Inter, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(String(val), cx - 88, cy + 16);
    // Stack of coins on right shrinking and evaporating into dotted zero circle
    const remain = Math.round(lerp(5, 0, p2));
    for (let i = 0; i < remain; i++) {
      ctx.fillStyle = '#f3c65d'; ctx.strokeStyle = '#ad6a33'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx + 58, cy + 38 - i * 11, 28, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    if (remain === 0) {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#6d748b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx + 58, cy + 4, 28, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#6d748b'; ctx.font = '800 14px Inter, sans-serif'; ctx.fillText('NIL', cx + 58, cy + 9);
    }
    drawStamp(ctx, cx + 68, cy - 52, '归零虚无', '#52566e', p3, -0.12);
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
    ctx.fillStyle = '#52566e';
    ctx.beginPath(); ctx.moveTo(cx - 46, cy + 56); ctx.lineTo(cx - 26, cy + 34); ctx.lineTo(cx + 28, cy + 34); ctx.lineTo(cx + 46, cy + 56); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#3e659d'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(cx - 16, cy + 34); ctx.lineTo(cx - 10, cy - 44); ctx.lineTo(cx + 10, cy - 44); ctx.lineTo(cx + 16, cy + 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ce5463'; ctx.fillRect(cx - 12, cy - 18, 24, 14);
    ctx.fillStyle = '#f3cc64'; ctx.beginPath(); ctx.arc(cx, cy - 52, 8, 0, Math.PI * 2); ctx.fill();
    // Fierce diagonal storm wind & crashing waves slamming from left
    for (let i = 0; i < 4; i++) {
      const wx = cx - 150 + ((t * 180 + i * 35) % 130);
      ctx.strokeStyle = `rgba(30,64,175,${0.65 * p2})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(wx, cy - 35 + i * 22); ctx.lineTo(wx + 28, cy - 24 + i * 22); ctx.stroke();
    }
    drawStamp(ctx, cx - 82, cy - 52, '坚定不移', '#3e659d', p3, -0.12);
  },

  // 196. varnish: wide brush coats a scarred wooden plank with a glossy amber sheen
  'varnish'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Rough wooden plank with dark blemishes/knots
    rrect(ctx, cx - 135, cy - 12, 270, 56, 6, '#d6d3d1', '#736c70', 2.5);
    [-85, -18, 48, 96].forEach(ox => {
      ctx.strokeStyle = '#5c5355'; ctx.lineWidth = 2;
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
    rrect(ctx, bx - 12, cy - 32, 24, 24, 3, '#edaa44', '#895533', 2);
    rrect(ctx, bx - 5, cy - 64, 10, 32, 4, '#714731');
    drawStamp(ctx, cx - 72, cy - 56, '涂漆粉饰', '#ce8837', p3, -0.12);
  },

  // 197. licentious: wild figure snaps the RULES velvet rope & leaps into confetti chaos
  'licentious'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Stanchion posts & velvet rope marked LIMITS
    rrect(ctx, cx - 110, cy + 4, 8, 48, 3, '#52566e'); rrect(ctx, cx - 18, cy + 4, 8, 48, 3, '#52566e');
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
      ['#f43f5e', '#edaa44', '#a855f7', '#65b0b9'].forEach((c, i) => {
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
    ctx.fillStyle = '#edaa44'; ctx.beginPath(); ctx.arc(cx - 106, cy - 54, 19, 0, Math.PI * 2); ctx.fill();
    // Parched cracked desert ground
    rrect(ctx, cx - 150, cy + 20, 300, 40, 4, '#fff1c8', '#a16207', 2);
    ctx.strokeStyle = '#895533'; ctx.lineWidth = 2;
    [[-110, 20, -90, 48], [-45, 20, -62, 54], [32, 20, 52, 52], [95, 20, 80, 56]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath(); ctx.moveTo(cx + x1, cy + y1); ctx.lineTo(cx + (x1 + x2) / 2 + 8, cy + 36); ctx.lineTo(cx + x2, cy + y2); ctx.stroke();
    });
    // Lone leafless dead twig in center
    ctx.strokeStyle = '#714731'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy + 20); ctx.lineTo(cx, cy - 22);
    ctx.moveTo(cx, cy - 4); ctx.lineTo(cx - 18, cy - 18); ctx.moveTo(cx, cy - 10); ctx.lineTo(cx + 18, cy - 26); ctx.stroke();
    // Falling water drop evaporating into steam mid-air
    const dy = lerp(cy - 68, cy - 2, p2);
    if (p2 < 0.75) {
      ctx.fillStyle = '#79bfd5'; ctx.beginPath(); ctx.arc(cx + 42, dy, 5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = '#98a1b9'; ctx.lineWidth = 2;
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
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#654278'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(cx + ox, cy + 4, 24, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      const pupilX = cx + ox + lerp(0, 12, p2);
      ctx.fillStyle = '#855fa0'; ctx.beginPath(); ctx.arc(pupilX, cy + 4, 7.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#25283e'; ctx.beginPath(); ctx.arc(pupilX + 1, cy + 4, 3.5, 0, Math.PI * 2); ctx.fill();
      // Lowered sly eyebrow
      ctx.strokeStyle = '#3b0764'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + ox - 24, cy - 12); ctx.lineTo(cx + ox + 22, cy - 18 + 6 * p2); ctx.stroke();
    });
    // Sneaky dotted purple sightline beam toward target on right
    if (p2 > 0.25) {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = '#9a71b8'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx - 8, cy + 4); ctx.lineTo(lerp(cx - 8, cx + 96, p2), cy + 12); ctx.stroke();
      ctx.restore();
    }
    drawPerson(ctx, cx + 114, cy + 20, 0.9, '#52566e');
    drawStamp(ctx, cx + 56, cy - 52, '斜眼偷瞥', '#855fa0', p3, -0.14);
  },

  // 200. lash: braided rope-whip snaps with a crimson strike, then coils tightly to bind crates
  'lash'(ctx, w, h, t) {
    const cx = w * 0.5, cy = h * 0.52;
    const p1 = easeOut(seg(t, 0, 0.30)), p2 = easeInOut(seg(t, 0.30, 0.72)), p3 = easeBack(seg(t, 0.72, 0.94));
    // Left half: whipping strike with impact spark
    ctx.strokeStyle = '#873448'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const whipEnd = lerp(cx - 125, cx - 22, p1);
    ctx.beginPath(); ctx.moveTo(cx - 148, cy + 24);
    ctx.bezierCurveTo(cx - 110, cy - 44 * p1, cx - 64, cy + 36, whipEnd, cy - 8); ctx.stroke();
    if (p1 > 0.75) drawSparkle(ctx, cx - 18, cy - 8, 13 * (1 - p2 * 0.4), '#eb6b6f', t * 6);
    drawTag(ctx, cx - 88, cy + 46, '① 猛力鞭击', '#ab3d52', '#fff', 11);
    // Right half: wooden crate being tightly bound by 3 rope coils
    rrect(ctx, cx + 38, cy - 16, 82, 52, 6, '#fde68a', '#895533', 2.5);
    const wraps = Math.ceil(p2 * 3);
    ctx.strokeStyle = '#ab3d52'; ctx.lineWidth = 4;
    for (let i = 0; i < wraps; i++) {
      const rx = cx + 54 + i * 25;
      ctx.beginPath(); ctx.moveTo(rx, cy - 19); ctx.lineTo(rx, cy + 39); ctx.stroke();
    }
    drawTag(ctx, cx + 79, cy + 48, '② 紧绳捆扎', '#895533', '#fff', 11);
    drawStamp(ctx, cx + 68, cy - 52, '鞭击捆扎', '#ab3d52', p3, -0.12);
  }
});
