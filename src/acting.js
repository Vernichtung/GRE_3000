// The same picture book runs in the word browser, quiz, cover and alchemy reward.
// Each track uses three bottom-centre anchors. Decode once, never during playback.
const actingCards = new Map();
const birdColours = {
  bird: ['#138fbf','#173d94','#4de4d4','#fbf7df','#ff8d61'],
  pal: ['#9551bc','#56339a','#fa95aa','#fff0d8','#ff9078'],
  chick: ['#e88735','#b24746','#ffdc68','#fff6d2','#e87254']
};
const birdRoles = new Set(['bird','lead','pal','friend','chick']);
const storyEffects = new Set(['wobble','shake','arc','fall','spin','glow','pulse','pour','sound','crack',
  'fade','bob','tilt','bend','flash','bounce','pop','dissolve','tint','flex']);
const birdPoses = new Set(['calm','walk','run','jump','reach','raise','push','bow','sit','read','peer','think','proud',
  'angry','sad','scared','glad','surprised','tired','laugh','shout','hush','refuse','hide','listen','sleep','strain',
  'cheer','fly','point','sing','eat','dismiss']);
function decodeStoryTrack(source) {
  const tokens=source.trim().split(/\s+/);
  const name=tokens.shift(), bird=birdRoles.has(name);
  const effect=storyEffects.has(tokens.at(-1)) ? tokens.pop() : '';
  const x=Number(tokens.shift()), y=Number(tokens.shift()), size=Number(tokens.shift());
  const frames=[{x,y,size,pose:bird ? tokens.shift() : ''}];
  while(tokens.length>=3) {
    const [left,top,value]=tokens.splice(0,3);
    frames.push({x:+left,y:+top,size:bird?size:+value,pose:bird ? value : ''});
  }
  if(tokens.length || frames.length>3 || frames.some(f=>![f.x,f.y,f.size].every(Number.isFinite)
    || f.size<0 || (bird && !birdPoses.has(f.pose)))) throw Error('Invalid memory track '+source);
  while(frames.length<3) frames.push(frames.at(-1));
  return {name,bird,frames,effect};
}

function registerStories(rows) {
  for (const [word,setting,setup,action,result,...tracks] of rows) {
    if(actingCards.has(word)) throw Error('Repeated memory story '+word);
    actingCards.set(word,{setting,beats:[setup,action,result],tracks:tracks.map(decodeStoryTrack)});
  }
}

const memoryArt = (() => {
  const paths = new Map();
  function path(d) {
    if (!paths.has(d)) paths.set(d,new Path2D(d));
    return paths.get(d);
  }
  function shape(c,d,colour) {
    c.fillStyle=colour;c.fill(path(d));
  }
  function stroke(c,d,colour,width=3) {
    c.lineWidth=width;c.strokeStyle=colour;c.stroke(path(d));
  }
  function ellipse(c,x,y,rx,ry,colour,a=0) {
    c.beginPath();c.ellipse(x,y,rx,ry,a,0,Math.PI*2);c.fillStyle=colour;c.fill();
  }
  function gradient(c,y1,y2,...colours) {
    const g=c.createLinearGradient(0,y1,0,y2);
    colours.forEach((col,i)=>g.addColorStop(i/(colours.length-1),col));
    return g;
  }
  function star(c,x,y,s,colour) {
    c.save();c.translate(x,y);c.scale(s/10,s/10);
    shape(c,'M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10Z',colour);
    c.restore();
  }
  return {shape,stroke,ellipse,gradient,star};
})();

// Angles are in radians. Feet stay on the ground as the body tilts, bends or rises.
function birdGesture(pose) {
  switch(pose) {
    case 'reach': return [-.73,.06,0];
    case 'raise': return [-2.25,-.06,0];
    case 'point': return [-.91,-.02,0];
    case 'read': return [-.55,.17,2];
    case 'peer': return [.50,.28,3];
    case 'push': return [-.71,.21,1];
    case 'bow': return [.74,.54,7];
    case 'sit': return [.22,0,10];
    case 'think': return [-.89,-.10,0];
    case 'proud': case 'dismiss': return [.54,-.26,0];
    case 'sad': return [.05,.17,6];
    case 'scared': return [-.82,-.19,3];
    case 'angry': return [.35,.14,1];
    case 'glad': case 'sing': return [.46,-.09,0];
    case 'surprised': return [-.54,-.14,0];
    case 'tired': return [.22,.20,6];
    case 'laugh': return [-.24,-.12,1];
    case 'shout': return [-.77,-.09,0];
    case 'hush': return [-1.01,.04,0];
    case 'refuse': return [-.95,-.07,0];
    case 'hide': return [-1.48,.11,5];
    case 'listen': return [.16,.06,0];
    case 'sleep': return [.35,.16,9];
    case 'strain': return [-.7,.18,4];
    case 'cheer': return [-2.53,-.09,0];
    case 'fly': return [1.12,.24,-3];
    case 'run': return [1.15,.21,0];
    case 'walk': return [.62,.06,0];
    case 'jump': return [1.65,-.12,0];
    case 'eat': return [-.46,.31,3];
    default: return [.42,0,0];
  }
}
function drawStoryBird(c,track,x,y,size,start,end,u,t) {
  const {shape,stroke,ellipse,gradient,star}=memoryArt;
  const {name}=track;
  const key=name==='lead'?'bird':name==='friend'?'pal':name;
  const [body,deep,highlight,cream,blush]=birdColours[key];
  const pose=u<.34 ? start.pose : end.pose, travel=Math.abs(end.x-start.x);
  const active=Math.sin(Math.PI*u);
  const cycle=t*2*Math.PI, beat=Math.sin(cycle*6), wingBeat=Math.sin(cycle*9);
  const animate=!mnemonicReducedMotion || state.isPlaying;
  const left=name==='pal'||name==='lead'||name==='chick';
  const turning=start.pose!==end.pose && (end.pose==='dismiss'||start.pose==='dismiss');
  const turnaround=(pose==='dismiss' ? -1:1)*(turning?1-.45*Math.exp(-Math.pow((u-.34)*11,2)):1);
  const from=birdGesture(start.pose),to=birdGesture(end.pose);
  const [wing,lean,crouch]=from.map((v,i)=>lerp(v,to[i],u));
  const running=pose==='run'||pose==='walk', flying=pose==='fly';
  const stride=flying ? 0 : (travel>8 || running ? Math.sin(u*Math.PI*4)*active : 0);
  const hop=pose==='jump' ? 14*Math.abs(Math.sin(cycle*3)) : pose==='cheer'?8*active:0;
  const ink='#142457';
  c.save();c.translate(x,y);c.scale(size/100,size/100);
  if(track.rest)c.rotate(Math.PI*.45*easeInOut(seg(t,.6,.88)));
  if(y>147)ellipse(c,0,0,31,4.3,'#25276229');
  c.scale((left?-1:1)*turnaround,1);
  c.translate(0,-hop-(flying ? beat*2.4:0));
  // Short legs and two separately planted feet.
  for(const side of [-1,1]){
    c.save();c.translate(side*10,-15);
    c.rotate((flying?.55:0)+side*stride*.69);
    stroke(c,'M0 0 V11 H7','#c45644',4.8);
    stroke(c,'M-2 11 H8','#ffa337',4.4);c.restore();
  }
  const breath=animate?Math.sin(cycle*3+(left?1:0)):0;
  c.translate(0,-41+crouch-Math.abs(stride)*3+breath*.8);
  c.rotate(lean+Math.sin(cycle*8)*(pose==='refuse'?.12:pose==='laugh'?.06:0));
  c.translate(0,41);
  shape(c,'M-21 -44 Q-46 -48 -54 -40 Q-52 -31 -37 -29 Q-47 -27 -44 -22 Q-31 -15 -17 -25Z',deep);
  shape(c,'M-21 -43 Q-45 -51 -54 -40 Q-45 -36 -23 -36Z',highlight);
  if(pose==='cheer'||pose==='fly'||pose==='raise'){
    c.save(); c.translate(15,-41);c.rotate(-.9+wingBeat*.18);
    shape(c,'M0 0 Q15 -8 33 0 Q35 10 19 14 Q7 15 0 7Z',body); c.restore();
  }
  // A solid silhouette, soft bib and overlapping feathers keep the face readable at 40px.
  shape(c,'M-32 -54 C-34 -73 -20 -87 0 -88 C25 -90 35 -74 34 -51 C34 -26 28 -10 2 -10 C-23 -10 -39 -28 -32 -54Z',gradient(c,-88,-12,highlight,body,deep));
  shape(c,'M-31 -52 Q-40 -18 -5 -12 Q-24 -20 -23 -45Z',deep);
  shape(c,'M-12 -83 Q-25 -95 -16 -97 Q-8 -99 -2 -86 Q-3 -101 8 -98 Q17 -95 6 -84Z',body);
  shape(c,'M-6 -88 Q0 -101 8 -98 Q10 -92 0 -86Z',highlight);
  shape(c,'M-7 -70 C-1 -80 21 -84 30 -68 C40 -49 28 -17 10 -14 C-5 -12 -15 -23 -13 -38 C-11 -49 -16 -59 -7 -70Z',cream);
  shape(c,'M-3 -18 Q14 -10 28 -32 Q25 -14 5 -12Z','#ffc18a');
  // A two-colour beak, expressive eye and cheek distinguish the direction of attention.
  const speaking=['sing','laugh','shout','surprised','scared','eat'].includes(pose);
  c.save();c.translate(27,-56);
  c.rotate(speaking?.26+beat*.10:0);
  shape(c,'M0 1 L15 2 Q4 15 -2 5Z','#dc5352');c.restore();
  shape(c,'M25 -55 Q28 -69 47 -55 L47 -54 L24 -52Z','#ffa826');
  shape(c,'M29 -60 Q37 -63 47 -55 L34 -56Z','#ffd365');
  ellipse(c,0,-51,5.8,3.7,blush,.08);
  const blink=animate && Math.sin(cycle*2+(left?.6:0))>.996;
  if(pose==='sleep'||pose==='tired'||blink)stroke(c,'M4 -62 Q11 -56 17 -62',ink,3.4);
  else if(['glad','laugh','sing','cheer','strain'].includes(pose))stroke(c,'M4 -60 Q10 -70 17 -60',ink,3.8);
  else {
    ellipse(c,11,-63,6,pose==='surprised'||pose==='scared'?9:7.5,ink);
    ellipse(c,13,-66,2.2,2.6,'#fff');
    if(['sad','scared','tired'].includes(pose))stroke(c,'M3 -72 Q9 -72 13 -77',ink,2.8);
    if(pose==='angry')stroke(c,'M2 -72 L17 -68',ink,3.6);
    if(pose==='proud'||pose==='dismiss')stroke(c,'M5 -73 L16 -75',ink,2.4);
  }
  if(track.costume)wearCostume(c,track.costume,name);
  // Rounded wing pivots at the shoulder, with its long edge reaching the object.
  c.save();c.translate(-13,-44);
  const flightAngle=flying ? wingBeat*.72 : pose==='cheer'?beat*.21:0;
  c.rotate(wing+.25+flightAngle);
  const extended=['reach','raise','push','point','strain','refuse','read','hush','hide','think','cheer'];
  const stretch=lerp(+extended.includes(start.pose),+extended.includes(end.pose),u);
  c.scale(1+.34*stretch,1+.13*stretch);
  shape(c,'M-9 -9 C-1 -19 11 -12 19 -3 Q24 6 29 13 Q28 19 18 20 C4 22 -20 11 -9 -9Z',gradient(c,-13,18,body,deep));
  shape(c,'M-8 -9 Q-1 -16 10 -10 Q17 -6 22 4 Q7 -9 -8 -4Z',highlight);
  stroke(c,'M4 9 Q8 13 14 13',body,2.8);c.restore();
  if(pose==='listen') {
    stroke(c,'M40 -78 Q49 -77 52 -69 M43 -86 Q57 -83 61 -71',deep,2.8);
  } else if(pose==='sleep'){
    stroke(c,'M33 -74 h8 l-8 8 h8 M43 -87 h10 l-10 10 h10',deep,2.7);
  } else if(pose==='scared'||pose==='strain'){
    shape(c,'M-28 -84 Q-44 -66 -31 -65 Q-23 -65 -28 -84Z','#46c8ef');
  } else if(pose==='glad'||pose==='cheer'){
    star(c,-35,-75,6+breath,'#ffad37');star(c,-44,-66,3.5,'#fff2ac');
  } else if(pose==='angry'||pose==='shout'){
    stroke(c,'M42 -73 l8 -6 M47 -66 l10 -1','#dc4860',3.3);
  } else if(pose==='think'){
    ellipse(c,-23,-90,2,2,cream);ellipse(c,-29,-96,3,3,cream);
  }
  c.restore();
}

function drawMemoryItem(c,track,x,y,size,u,t) {
  if(size<.8)return;
  const {name,effect}=track;
  const {star,stroke,ellipse}=memoryArt;
  const cycle=t*Math.PI*2,wiggle=Math.sin(cycle*5),ease=seg(t,.20,.60);
  if(name.startsWith('say:')){
    const label=name.slice(4);
    c.save();c.translate(x,y);
    const fontSize=size*.61;
    c.font='bold '+fontSize+'px "Microsoft YaHei UI","PingFang SC",sans-serif';
    c.textAlign='center';c.textBaseline='middle';
    const width=Math.max(size*1.36,c.measureText(label).width+size*.79);
    rrect(c,-width/2,-size,width,size,size*.46,'#ffffff','#34345d',1.3);
    c.beginPath();c.moveTo(-size*.12,-1);c.lineTo(-size*.28,size*.22);c.lineTo(size*.15,-1);c.fillStyle='#fff';c.fill();
    c.fillStyle='#19244c';c.fillText(label,0,-size*.47);
    c.restore();return;
  }
  let angle=0;
  if(effect==='wobble')angle=wiggle*.16;
  if(effect==='shake')x+=Math.sin(cycle*14)*2;
  if(effect==='bob')y+=Math.sin(cycle*3)*3;
  if(effect==='tilt')angle=ease*.52;
  if(effect==='bend')angle=-ease*.56;
  if(effect==='spin')angle=easeInOut(ease)*Math.PI*2;
  if(effect==='pulse')size*=1+wiggle*.07;
  if(effect==='bounce')y-=Math.abs(Math.sin(cycle*3))*size*.25;
  if(effect==='pop')size*=1+Math.sin(u*Math.PI)*.11;
  const work=seg(t,.26,.72),force=Math.sin(work*Math.PI);
  if(effect==='scan')y+=Math.sin(work*14)*11*force;
  if(effect==='sweep'||effect==='scribble'){x+=Math.cos(work*18)*14*force;y+=Math.sin(work*14)*9*force;angle=force*.48}
  if(effect==='snip')angle=force*Math.sin(work*24)*.23;
  if(effect==='tap'){const lift=Math.abs(Math.sin(work*Math.PI*3));y-=lift*24;angle=-lift*.7}
  if(effect==='stop'||effect==='recoil')angle=(t<.56?0:1)*Math.sin(u*9)*.25*(1-u);
  if(effect==='shatter')angle=ease*.85;
  if(effect==='drive'||effect==='driven')angle=(effect==='drive'?1:-1)*seg(t,.54,.97)*Math.PI+(effect==='driven'?Math.PI/8:0);
  if(effect==='leftHalf'||effect==='rightHalf')angle=(effect==='leftHalf'?-1:1)*seg(t,.63,.89)*.38;
  if(effect==='heavy'||effect==='even'){
    const angle0=lerp(.23,.04,easeInOut(seg(t,.17,.56)));
    angle=lerp(angle0,effect==='heavy'?-.34:0,easeInOut(seg(t,.63,.89)));
  }
  c.save();c.translate(x,y);
  if(effect==='fade')c.globalAlpha*=1-seg(t,.65,.87);
  if(effect==='flash')c.globalAlpha*=.65+.35*wiggle;
  if(y>=175 && size>18 && name!=='slope')ellipse(c,0,0,size*.39,size*.047,'#2525561f');
  if(effect==='flex') {
    const bend=easeInOut(seg(t,.19,.52))-easeInOut(seg(t,.60,.83));
    c.rotate(bend*.70+.07*Math.sin(t*43)*seg(t,.72,.82)*(1-seg(t,.83,.98)));
  }
  c.scale(size/64,size/64);
  c.translate(0,-32);c.rotate(angle);c.translate(-32,-32);
  if(effect==='leftHalf'||effect==='rightHalf'){
    c.beginPath();c.rect(effect==='leftHalf'?-10:32,-10,42,84);c.clip();
  }
  drawPictureObject(c,name,effect,t);
  if(effect==='expired'&&t>.61){
    const opacity=seg(t,.61,.75);c.globalAlpha*=opacity;
    stroke(c,'M13 16 L51 48 M13 48 L51 16','#991d45',6);
  }
  if(effect==='shatter'&&t>.52||effect==='mend'&&t<.6){
    stroke(c,'M33 8 L23 26 38 30 25 54','#fff',5);
    stroke(c,'M33 8 L23 26 38 30 25 54','#442956',2.7);
  }
  if(effect==='mend'&&t>=.6)star(c,42,20,8+wiggle*3,'#ffbc26');
  if(effect==='ink'&&t>.34){
    c.save();c.beginPath();c.rect(10,5,44*seg(t,.34,.72),54);c.clip();
    stroke(c,'M14 42 Q22 20 24 41 T36 41 L45 35 L50 39','#bc2649',3);c.restore();
  }
  if(effect==='crack'&&t>.44)stroke(c,'M34 8 L23 26 38 30 25 51','#383051',3);
  if(effect==='sound'){
    c.globalAlpha*=.7+.22*wiggle;
    stroke(c,'M62 15 Q79 32 62 48 M70 9 Q91 32 70 55','#784899',3.8);
  }
  if(effect==='pour')for(let i=0;i<3;i++)ellipse(c,42+i*6,57+((t*110+i*9)%26),2.5,4.5,'#268ed7');
  if(effect==='glow'&&t>.44) {
    star(c,53,9,8+wiggle*2,'#ffab34');star(c,9,21,5-wiggle,'#fffdf0');
  }
  c.restore();
}

function drawPerformance(c,width,height,w,t) {
  const card=actingCards.get(w.word);
  const scale=Math.min(width/500,height/230);
  c.save();
  c.translate(width/2,height/2);c.scale(scale,scale);c.translate(-250,-115);
  c.lineJoin='round';c.lineCap='round';
  drawPictureWorld(c,card.setting,width/scale,height/scale,t);
  // Hold the setup, then let the action and its consequence settle before advancing.
  const part=t<.61 ? 0:1;
  const elapsed=part===0 ? seg(t,.17,.56) : seg(t,.63,.89);
  for(const track of card.tracks){
    const start=track.frames[part],end=track.frames[part+1];
    const u=track.effect==='fall'?elapsed*elapsed:easeInOut(elapsed);
    const x=lerp(start.x,end.x,u);
    let y=lerp(start.y,end.y,u);
    const size=lerp(start.size,end.size,u);
    if(track.effect==='arc'&&start!==end)y-=Math.sin(Math.PI*u)*Math.min(39,Math.abs(start.x-end.x)*.27+8);
    if(track.bird)drawStoryBird(c,track,x,y,size,start,end,u,t);
    else drawMemoryItem(c,track,x,y,size,u,t);
  }
  c.restore();
}
