// One short score per headword. Distances are in stage units, anchored at the feet.
// A and B have explicit roles in the action (agent, obstacle, patient or outcome).
const visualNouns={'毛毯':'blanket','蝴蝶':'butterfly','害虫':'bug','薄纱':'silk','幽灵':'ghost','画框':'frame','长矛':'spear','伤口':'bandage','粉尘':'powder','刀刃':'knife','酒瓶':'bottle','铜钟':'bell','鲜花':'flower','面包':'bread','草莓':'berry','电线':'straightrope'};
function directVignette(w) {
  const [setting,action,A,B,first,last]=w.score;
  const tracks=[];
  const text=s=>!/^\w+$/.test(s);
  const prop=s=>visualNouns[s]||(text(s)?'card:'+s:s);
  const cast=(name,size,poses,x,y=[190,190,190])=>{
    tracks.push({name,bird:true,effect:'',costume:setting,frames:poses.map((pose,i)=>({pose,size,x:x[i],y:y[i]}))});
  };
  const add=(name,a,b=a,d=b,effect='')=>{
    const frames=[a,b,d].map(([x,y,size])=>({x,y,size,pose:''}));
    tracks.push({name,bird:false,frames,effect});
  };
  const a=prop(A),b=prop(B);
  const at=(x,y,s)=>[x,y,s];
  const show=(key,x,y,s,fx='pop')=>add(key,at(x,y,0),at(x,y,s),undefined,fx);
  const end=(key,x,y,s,fx='pop')=>add(key,at(x,y,0),undefined,at(x,y,s),fx);
  const still=(key,x,y,s,fx='')=>add(key,at(x,y,s),undefined,undefined,fx);
  const pair=(x1,x2,x3,middle='reach',size=84,name='bird')=>cast(name,size,[first,middle,last],[x1,x2,x3]);
  const mate=(x1,x2,x3,p,q,r,size=83)=>cast('pal',size,[p,q,r],[x1,x2,x3]);
  const fx=key=>['star','spark','light','bulb','gem','gold','sun','flame'].includes(key)?'glow':
    ['music','mic','speaker','horn','bell','drum'].includes(key)?'sound':
    ['smoke','wind','cloud','feather','balloon','bubble'].includes(key)?'bob':'';
  const heavy=['rock','pillar','wall','castle','tower','tree','house','mountain','bridge','cliff','shop','tent','hill','door','train','bus','car','bed','table','boat','slope'];
  const wide=key=>heavy.includes(key)?102:key.startsWith('card:')?82:72;
  const isFood=['eat'].includes(last);
  // Specific material changes and mechanical interactions need their own paths.
  const done=()=>({setting,beats:w.steps,tracks});
  switch(w.word){
    case 'suffuse':
      still('hill',305,200,147);
      still('dawnbeam',307,198,160);
      pair(132,162,141,'raise',92);return done();
    case 'dappled':
      still('leaf',301,203,152);
      still('sunspots',301,203,152);
      pair(130,186,154,'point',87);return done();
    case 'expire':
      add('train',[334,145,99],[427,146,65],[493,143,0]);
      pair(135,190,167,'surprised',85);
      still('clock',219,109,61,'tick');
      add('ticket',[180,181,68],[235,186,77],[234,189,90],'expired');return done();
    case 'dismantle':
      pair(141,200,160,'reach',95);
      add('clock',[304,191,112],[333,191,109],[366,191,105]);
      add('gear',[303,164,0],[248,171,65],[225,194,62],'spin');
      add('spring',[316,155,0],[326,157,0],[290,193,52],'arc');return done();
    case 'array':
      still('counter',303,197,217);
      pair(98,157,169,'reach');
      for(let i=0;i<3;i++){
        const placed=[370-i*67,158,58];
        add('bottle',i?[149,173,0]:placed,i>1?[199,167,49]:placed,placed,'arc');
      }return done();
    case 'coalesce':
      pair(112,164,148,'point');
      add('drop',[214,187,78],[290,184,81],[304,190,109]);
      add('drop',[396,187,76],[332,184,77],[305,181,0]);return done();
    case 'interlock':
      pair(100,158,137,'push');
      add('gear',[177,184,85],[254,184,85],[254,184,85],'drive');
      still('gear',325,184,85,'driven');return done();
    case 'pervade':
      pair(116,157,177,'peer');still('cup',326,196,95);
      still('aroma',317,127,96);return done();
    case 'effervesce':
      pair(140,175,148,'peer');still('flask',301,198,94);
      for(let i=0;i<6;i++)add('bubble',[300,151,0],[278+i*10,111+i%3*19,14+3*i],[240+27*i,69+i%3*16,22+i%2*8],'bob');
      return done();
    case 'asunder':
      pair(124,169,117,'jump');
      add('bridge',[302,193,149],[302,193,149],[259,202,149],'leftHalf');
      add('bridge',[302,193,149],[302,193,149],[354,202,149],'rightHalf');
      show('wave',303,202,102,'bob');return done();
    case 'prostrate':
      still('bed',325,212,145);
      cast('bird',82,[first,'strain',last],[143,218,293],[191,182,159]);
      tracks.at(-1).rest=true;return done();
    case 'precarious':
      pair(127,167,131,'point');
      still('cliff',316,218,146);
      add('rock',[282,104,52],[267,104,52],[250,104,52],'wobble');return done();
    case 'fragile':
      pair(162,193,145,'reach',92);
      add('cup',[213,169,62],[272,188,71],[282,195,72],'shatter');return done();
    case 'serpentine':
      pair(129,175,151,'point',90);still('meander',316,196,154);return done();
  }
  switch(action){
    case 'use': case 'fix': case 'write': case 'cut': {
      const tool=action==='cut'?'snip':action==='write'?'scribble':action==='fix'?'tap':
        ['brush','paintbrush','pen','broom'].includes(A)?'sweep':['hammer','stamp','tool','wrench'].includes(A)?'tap':
        ['bottle','bucket','watercan','flask'].includes(A)?'pour':'tilt';
      const size=Math.max(86,wide(b));
      pair(161,229,188,tool==='tap'?'strain':'reach',94);
      if(action==='cut'){
        add(b,[303,183,size],[303,183,size],[284,193,size],'leftHalf');
        add(b,[303,183,size],[303,183,size],[355,193,size],'rightHalf');
      }else add(b,[309,187,size],undefined,undefined,action==='fix'?'mend':action==='write'?'ink':fx(b));
      add(a,[202,168,51],[277,160,56],[230,168,51],tool);
      break;
    }
    case 'make':
      pair(145,221,173,'push',88);
      add(a,[283,186,wide(a)],[288,172,48],[288,181,0],'wobble');
      add(b,[291,184,0],[301,182,32],[312,189,wide(b)+15],'pop');
      add('spark',[300,134,0],[297,139,44],[318,94,0],'glow');
      break;
    case 'reveal':
      pair(136,174,200,'peer',89);
      add(b,[300,184,61],[300,185,69],[295,188,wide(b)+8],fx(b));
      add(a,[300,197,119],[384,174,74],[407,193,60],'tilt');
      break;
    case 'break':
      pair(165,209,157,'reach',90);
      add(a,[257,124,66],[287,188,76],[291,196,76],'shatter');
      if(B!=='crack')end(b,376,186,61,fx(b));
      break;
    case 'grow':case 'shrink': {
      const big=action==='grow';
      const s=big?[27,84,131]:[132,78,18];
      pair(140,172,big?137:191,big?'raise':isFood?'eat':'reach',87);
      if(B==='plate'||B==='bowl'||B==='pot'||B==='flowerpot'){
        still(b,299,207,82);
        add(a,[299,169,s[0]],[299,169,s[1]],[299,169,s[2]],fx(a));
      }else if(isFood){
        still(b,336,190,wide(b));
        add(a,[216,176,64],[214,157,37],[233,149,0]);
      }else{
        add(a,[290,192,s[0]],[290,192,s[1]],[290,192,s[2]],a==='battery'&&!big?'dissolve':fx(a));
        if(['bucket','watercan','flask','bottle','powder'].includes(B))
          add(b,[184,177,43],[219,137,50],[185,175,41],'pour');
        else still(b,401,191,Math.min(80,wide(b)),fx(b));
      }
      break;
    }
    case 'fill': case 'clear': {
      const filling=action==='fill';
      pair(124,168,138,filling?'raise':'push',85);
      const broad=['hill','mountain','island','planet','cloud','tree','wall','house','pool','wave','garden'].includes(B);
      still(b,306,198,broad?146:105,fx(b));
      for(let i=0;i<5;i++){
        const k=i%2?-1:1, x=307+k*Math.ceil(i/2)*50,y=143+(i%3)*17-(broad?27:0);
        const s=a.startsWith('card:')?42:i===0?50:38;
        const one=[x,y,s],two=[240+i*32,111+i%3*20,i%2?0:s*.92],three=[202,158,0];
        add(a,...(filling?[three,two,one]:[one,two,[393,90+i*17,0]]),fx(a)||'arc');
      }
      break;
    }
    case 'offer':case 'send':case 'take':case 'social':{
      const off=action==='offer',take=action==='take',both=action==='social';
      pair(103,take?158:174,off?127:take?132:166,take?'reach':off?'bow':both?first:'push',86);
      mate(384,344,off?398:take?378:339,'calm',off?'refuse':both?'listen':'reach',off?'dismiss':both?last:take?'calm':'glad');
      if(take)add(a,[344,168,47],[249,157,56],[174,170,54],'arc');
      else if(off)add(a,[144,174,49],[231,162,55],[183,177,47]);
      else if(both)add(a,[144,177,42],[216,160,49],[201,175,43],fx(a));
      else add(a,[142,172,49],[251,150,52],[300,169,50],'arc');
      if(both)end(b,269,118,60,fx(b)||'pop');
      else end(b,take?133:off?363:355,97,51,fx(b)||'pop');
      break;
    }
    case 'drop':case 'rise':{
      const up=action==='rise',hat=up&&A==='hat';
      pair(137,174,156,up?'raise':'surprised',88);
      if(hat){
        still(b,318,190,84);
        add(a,[137,124,60],[214,110,62],[206,162,54],'bend');
      }else{
        still(b,308,199,wide(b),fx(b));
        add(a,...(up?[[308,170,48],[310,131,62],[318,102,56]]:[[276,98,52],[307,154,55],[336,192,54]]),up?fx(a):'fall');
      }
      break;
    }
    case 'block':
      pair(102,167,155,'push',87);
      still(b,360,192,Math.max(92,wide(b)),fx(b));
      add(a,[156,181,56],[302,177,58],[267,190,57],'stop');
      break;
    case 'chase':
      still(b,409,188,74);
      pair(74,169,274,'run',78);
      add(a,[159,163,51],[259,140,55],[346,166,54],fx(a)||'arc');
      break;
    case 'flee':
      still(b,403,192,87,fx(b));
      add(a,[80,186,75],[139,190,75],[154,190,72],fx(a));
      pair(171,261,336,'run',78);
      break;
    case 'seek':
      pair(105,180,201,'peer',94);
      still(b,310,189,wide(b)+25);
      add(a,[153,174,54],[268,161,63],[337,143,73],A==='lens'?'scan':fx(a));
      break;
    case 'clash':
      pair(122,111,91,'scared',83);
      add(a,[176,162,66],[245,157,71],[176,193,60],'recoil');
      add(b,[404,164,67],[304,155,72],[390,190,64],'recoil');
      add('spark',[274,147,0],[274,150,70],[274,150,0],'glow');
      break;
    case 'compare':case 'choose': {
      const choose=action==='choose';
      const l=choose?151:129,r=choose?343:370;
      add(a,[l,187,72],[l,169,87],[choose?197:l,choose?157:188,choose?75:82],choose?'glow':fx(a));
      add(b,[r,187,72],[r,187,73],[r,190,choose?0:82],choose?'fade':fx(b));
      cast('lead',86,[first,'peer',last],[258,244,choose?270:258]);
      break;
    }
    case 'team':
      pair(98,168,150,'strain',85);
      mate(402,332,350,'walk','push',last);
      add(a,[244,189,71],[249,141,65],[251,109,0]);
      add(b,[250,194,0],[250,194,36],[250,194,109],fx(b)||'pop');
      break;
    case 'split': case 'join':case 'swap':{
      const split=action==='split',swap=action==='swap';
      pair(96,122,106,split?'push':'point',86);
      const space=text(A)||text(B)?45:28;
      add(a,[split?292-space:195,185,72],[292-space,swap?111:183,73],[split?195:swap?391:292-space,187,76],fx(a));
      add(b,[split?292+space:397,185,72],[292+space,184,73],[split?397:swap?194:292+space,187,76],fx(b));
      break;
    }
    case 'repeat':
      pair(95,140,154,'reach',81);
      still(b,303,203,74,fx(b));
      for(let i=0;i<3;i++){
        const x=217+i*84,y=132+i%2*9;
        const p=[x,y,62],z=[167,161,0];
        add(a,i?z:p,i>1?z:p,p,fx(a)||'pop');
      }
      break;
    case 'wait':
      pair(144,180,165,'sit',88);
      still(b,307,192,wide(b),fx(b));
      add(a,[219,106,57],[273,102,58],[356,102,57],A==='clock'||A==='watch'?'tick':['hourglass','compass','planet','star'].includes(A)?'spin':'bob');
      break;
    case 'sound':
      pair(127,167,153,'listen',91);
      still(a,258,182,76,'sound');
      add(b,[367,175,40],[372,154,62],[384,167,77],fx(b)||'pulse');
      break;
    case 'cover':
      pair(115,189,153,'push',89);
      still(b,320,189,69);
      add(a,[177,171,56],[277,179,88],[319,199,118],fx(a));
      break;
    case 'balance':case 'outweigh': {
      const tilt=action==='outweigh';
      pair(101,146,122,'point',83);
      still('fulcrum',302,196,83);
      add('beam',[302,170,169],[302,170,169],[302,170,169],tilt?'heavy':'even');
      const dy=tilt?22:0;
      add(a,[239,134,64],[239,146,72],[239,151+dy,73]);
      add(b,[365,164,64],[365,155,72],[365,151-dy,73]);
      break;
    }
    case 'toss':
      pair(111,172,183,'raise',86);
      still(b,361,197,104);
      add(a,[155,170,50],[246,127,49],[360,167,38],'arc');
      break;
    case 'think':
      pair(153,173,160,'think',88);
      still(b,324,190,wide(b)+12,fx(b));
      show('thought',207,111,95);
      show(a,218,100,62,fx(a)||'pop');
      break;
    case 'protect':
      still(b,393,189,82,fx(b));
      pair(319,283,288,'refuse',90,'lead');
      add('shield',[283,182,58],[239,183,85],[245,185,77]);
      add(a,[77,151,61],[183,164,62],[103,184,53],'recoil');
      break;
    case 'cross':
      still(b,409,193,79);
      still(a,241,205,['bridge','log','rope','floor'].includes(A)?144:60,fx(a));
      cast('bird',80,[first,'jump',last],[98,231,335],[192,136,191]);
      break;
    case 'talk':
      pair(127,163,151,first==='angry'?'shout':'listen',90);
      mate(389,341,353,'listen','think',last,88);
      add('say:'+A,[154,96,30],[164,91,30],[163,91,0]);
      add('say:'+B,[344,96,0],[344,91,29],[351,91,33]);
      break;
    case 'tell':
      pair(137,190,170,'point',92);
      still(b,325,187,wide(b)+15,fx(b));
      add('say:'+A,[196,91,0],[203,92,31],[184,85,32]);
      break;
    case 'label':
      pair(134,191,160,'read',86);
      add(a,[291,176,110],[316,115,76],[329,107,0]);
      add(b,[306,176,0],[306,191,86],[300,181,111],'pop');
      break;
    case 'avoid':
      pair(223,162,100,'refuse',85);
      add(a,[342,182,76],[293,183,83],[259,187,74],fx(a));
      end(b,374,174,69,fx(b)||'pop');
      break;
    default:throw Error('Unknown movement '+action+' for '+w.word);
  }
  return done();
}

// Optional diagram draws the two cause-and-effect cues independently of the story.
// Only Chinese hints are shown on the canvas so quiz answers stay hidden.
function drawVignetteMap(c,width,height,w,t){
  const {ellipse,stroke}=memoryArt;
  const [,verb,A,B]=w.score;
  const palette=memoryWorlds[w.score[0]];
  const play=easeInOut(seg(t,.24,.68));
  const item=(key,x,caption,progress)=>{
    c.save();c.translate(x,161+(1-progress)*18);
    ellipse(c,0,-14,71,71,'#2738581c');
    ellipse(c,0,-19,71,71,'#fffdf3');
    ellipse(c,0,-19,61,61,palette[1]+'b0');
    c.save();c.scale(.64+progress*.36,.64+progress*.36);
    const name=['talk','label'].includes(verb)||verb==='tell'&&key===A?'card:'+key:visualNouns[key]||(/^\w+$/.test(key)?key:'card:'+key);
    drawMemoryItem(c,{name,effect:''},0,24,92,1,t);
    c.restore();
    rrect(c,-102,64,204,35,16,'#203360');
    c.font='bold 17px "Microsoft YaHei",sans-serif';c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';
    c.fillText(caption,0,82,188);c.restore();
  };
  item(A,167,w.steps[0],easeInOut(seg(t,0,.28)));
  if(play>0){
    c.save();c.translate(252,143);c.scale(play,1);
    stroke(c,'M0 0 H89 M77 -10 L89 0 77 10','#304476',5);
    c.restore();
  }
  if(t>.29){c.save();c.globalAlpha=seg(t,.29,.53);item(B,433,w.steps[1],play);c.restore();}
}

function installVignetteMaps(){
  for(const word of WORDS) if(word.score) SCENES[word.word]=(c,w,h,t)=>drawVignetteMap(c,w,h,word,t);
}
for(const word of WORDS) if(word.score) actingCards.set(word.word,directVignette(word));
