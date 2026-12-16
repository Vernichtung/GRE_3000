// High-resolution, self-contained illustration. The guide also appears in the
// vocabulary scenes so the learner meets the same character on every stage.
(() => {
  const atlas = document.getElementById('studioAtlas');
  const ctx = atlas.getContext('2d');
  if (ctx) {
    ctx.scale(atlas.width / 400, atlas.height / 280);
    ctx.lineJoin = ctx.lineCap = 'round';
    function shape(path, fill, stroke, width = 1.5) {
      const outline = new Path2D(path);
      if (fill) { ctx.fillStyle = fill; ctx.fill(outline); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(outline); }
    }
    const ink = '#384e57', leaf = '#7eae89', milk = '#fff7db';
    // A cloudbank and a winding stepping-stone trail frame the field guide.
    puppetOval(ctx,275,64,38,38,'#ffe198');
    shape('M42 77Q42 66 53 65Q55 47 68 49Q81 49 85 60Q96 57 104 66Q113 65 116 77Z', '#ffffff');
    shape('M289 112Q291 102 303 103Q308 88 322 93Q332 95 334 101Q350 99 353 112Z','#fbfff4');
    shape('M19 222Q51 176 87 186Q129 126 177 158Q215 116 250 123Q300 76 347 104Q383 118 409 103L408 242L3 259Z','#afd5bc');
    shape('M-7 243Q42 210 61 221Q132 164 179 182Q218 143 271 148Q334 107 402 127L403 234Q351 228 330 237Q274 266 182 258Q126 256 77 268Q29 279 -7 259Z','#85b79d');
    shape('M46 252C71 236 73 239 103 229C144 216 164 224 191 204S240 187 259 174S302 165 319 153C334 143 338 136 351 132',
      null, '#f7e8bd', 12);
    shape('M46 252C71 236 73 239 103 229C144 216 164 224 191 204S240 187 259 174S302 165 319 153C334 143 338 136 351 132',
      null, '#d49d75', 1.4);
    for (const [x,y,s] of [[61,241,.7],[119,222,.8],[195,198,1],[261,172,.65],[311,153,.55]]) {
      puppetOval(ctx,x,y+4*s,11*s,4.5*s,'#64967c');
      puppetOval(ctx,x,y,12*s,4.5*s,'#fff1c7');
    }
    // A tiny leaf flag marks the next destination.
    shape('M342 136L342 71',null,ink,3);
    shape('M343 71Q355 70 362 75Q371 80 380 72L376 89Q366 94 355 88Q349 84 343 86Z','#f29783',ink,1.5);
    drawSproutGuide(ctx,192,155,1.95,.85);
    for(const [x,y,s] of [[68,202,.77],[311,197,.6],[350,179,.8],[102,250,.48],[264,221,.50]]){
      puppetLeaf(ctx,x,y,s,-.75,leaf);puppetLeaf(ctx,x+2,y,s*.82,.98,'#487b6a');
    }
    for (const [x,y,s] of [[86,192,.75],[287,189,.52],[354,166,.70]]) {
      ctx.strokeStyle='#679678';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y+11*s);ctx.lineTo(x,y);ctx.stroke();
      for(let n=0;n<5;n++){const a=n*Math.PI*2/5;puppetOval(ctx,x+Math.cos(a)*4*s,y+Math.sin(a)*4*s,3.1*s,3.1*s,milk);}
      puppetOval(ctx,x,y,1.8*s,1.8*s,'#df9674');
    }
    drawSparkle(ctx,123,101,6,'#efa95e'); drawSparkle(ctx,271,96,4.7,'#f2ac76',.18);
  }

  // Present actual local dates and stored review counts, including overdue words today.
  function refreshCalendar() {
    const today = new Date();
    const dateLabel = document.getElementById('studioDate');
    dateLabel.dateTime = localDateKey(today);
    dateLabel.textContent = today.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });
    const countByDate = new Map();
    for (const { due } of Object.values(reviewData.words).filter(Boolean)) {
      if (typeof due !== 'string') continue;
      const key = due < dateLabel.dateTime ? dateLabel.dateTime : due;
      countByDate.set(key, (countByDate.get(key) || 0) + 1);
    }
    const week = document.getElementById('reviewWeek');
    week.replaceChildren();
    for (let offset = 0; offset < 7; offset++) {
      const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
      const count = countByDate.get(localDateKey(date)) || 0;
      const day = document.createElement('span');
      day.className = 'review-day' + (offset === 0 ? ' is-today' : '') + (count ? ' has-review' : '');
      const label = offset ? '日一二三四五六'[date.getDay()] : '今';
      day.title = date.toLocaleDateString('zh-CN') + ' · ' + count + ' 词待复习';
      day.setAttribute('aria-label', day.title);
      day.innerHTML = '<span>' + label + '</span><strong>' + date.getDate() + '</strong>';
      week.append(day);
    }
  }
  window.studioArt = { refreshCalendar };
})();
