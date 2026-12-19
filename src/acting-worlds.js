// All landscapes extend beyond the nominal stage. The off-stage margin fills
// wide desktops while keeping the same camera framing and contact points.
const memoryWorlds={
  garden:['#79d8e0','#fff2b1','#93d2bb','#50b9a5','#bce38d','#87cb8a','#208777'],
  forest:['#7acad0','#f1eaa4','#74c2aa','#3ba497','#a9d47f','#61b58d','#125d65'],
  mountain:['#6cbbef','#ffdfb1','#9cafe1','#707fc0','#c6df83','#87c883','#347684'],
  city:['#7ca4e6','#ffd5b5','#a399d1','#7273ae','#f4c7a3','#e4a59d','#594b83'],
  night:['#242363','#6b68b2','#494798','#3d4083','#4c5796','#3d4883','#292760'],
  desert:['#65c9de','#ffedbf','#f2ad7b','#df8464','#ffda8e','#f6ac61','#a65949'],
  coast:['#6abce5','#ffebb9','#79bfd8','#39adc1','#ffe0a8','#fec17c','#257f98'],
  river:['#68cddd','#fcf2bf','#97cdb2','#4da88f','#6fd5d2','#36b5c3','#167080'],
  storm:['#4c579c','#c6c4e4','#838ac2','#5a689c','#6f98b2','#5579a4','#404b83'],
  snow:['#6eace0','#e2f9ff','#a0c5e4','#6197c7','#fffdf2','#c0dff5','#5876a2'],
  space:['#1d1852','#493684','#654699','#473987','#7255a1','#553c85','#272658'],
  room:['#f3b68c','#ffe3a4','#efa37b','#ce7663','#ffce8c','#e6a079','#b36367'],
  workshop:['#7b9cca','#ccd3f2','#7896c2','#486994','#efbd91','#d19779','#434778'],
  stage:['#382065','#7b4688','#713579','#713579','#b7789a','#9d527e','#441d62'],
  school:['#7bc8be','#c6e3bd','#69ac9d','#43918a','#f6d78b','#e0ac75','#356b78']
};
function drawPictureWorld(c,setting,width,height,t) {
  if(places[setting])return drawPlace(c,setting,width,height,t);
  const {shape,stroke,ellipse,star,gradient}=memoryArt;
  const [sky,glow,far,near,ground,shade,edge]=memoryWorlds[setting];
  const left=250-width/2,top=115-height/2,right=left+width,bottom=top+height;
  const dark=['night','space','storm'].includes(setting);
  const inside=['room','school','workshop'].includes(setting);
  const drift=mnemonicReducedMotion?0:Math.sin(t*2*Math.PI);
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
  const oval=(x,y,rx,ry,col,angle)=>ellipse(c,x,y,rx,ry,col,angle);
  const dot=(x,y,r,col)=>oval(x,y,r,r,col);
  function hill(x,y,rx,ry,colour) {
    oval(x,y,rx,ry,colour);
  }
  function cloud(x,y,size,col){
    c.save();c.translate(x,y);c.scale(size,size);
    shape(c,'M-44 0 Q-43 -7 -29 -7 Q-21 -20 -10 -17 C-6 -33 20 -30 23 -14 Q34 -15 39 -6 Q54 -6 54 0Z',col);
    c.restore();
  }
  function pine(x,y,s,col){
    c.save();c.translate(x,y);c.scale(s,s);
    rect(-2,-19,4,20,col);
    shape(c,'M0 -67 L-16 -35 H-10 L-22 -13 H22 L10 -35 H16Z',col);
    if(setting==='snow')shape(c,'M0 -67 L-11 -46 L-2 -50 4 -46 10 -48Z','#f1faff');c.restore();
  }
  function foliage(x,y,s,dir){
    c.save();c.translate(x,y);c.scale(dir*s,s);
    shape(c,'M0 2 Q-30 -15 -26 -47 Q1 -38 0 2Z',edge);
    shape(c,'M-1 3 Q-11 -33 12 -59 Q29 -32 -1 3Z',near);
    shape(c,'M0 4 Q3 -19 35 -23 Q37 -6 0 4Z',edge);
    stroke(c,'M0 2 Q10 -12 25 -17 M1 0 L10 -40','#ffffff36',1.5);
    c.restore();
  }
  function peak(x,y,s,col){
    c.save();c.translate(x,y);c.scale(s,s);
    shape(c,'M-98 0 L-56 -40 -48 -38 -9 -91 7 -85 33 -54 41 -57 97 0Z',col);
    shape(c,'M-9 -91 L7 -85 33 -54 41 -57 97 0 26 0 -16 -46 -2 -49Z','#41398530');
    shape(c,'M-33 -59 L-9 -91 7 -85 22 -66 5 -72 2 -64 -10 -74Z','#fffaf3bd');
    c.restore();
  }
  c.save();
  rect(left-1,top-2,width+2,height+4,gradient(c,top,166,sky,glow));
  if(inside){
    // Two banks of light on a back wall, kept clear of the cast.
    const trim=setting==='room'?'#b36665':edge;
    for(let i=0;i<2;i++){
      c.save();c.translate(i?right-4:left+4,0);if(i)c.scale(-1,1);
      if((setting==='school'&&i===1)||(setting==='workshop'&&i===0)){
        rrect(c,-12,38,97,104,8,trim);rrect(c,-6,43,86,94,5,setting==='school'?'#227574':'#536197');
        if(setting==='school'){
          stroke(c,'M8 59 H45 M8 68 H33 M10 118 L24 91 53 118Z M38 110 H59','#aee4c6',2);
          dot(59,68,9,'#ffe297');
        }else{
          for(let x=5;x<70;x+=13)for(let y=53;y<130;y+=13)dot(x,y,1.3,'#a297c5');
          rect(4,119,64,5,trim);for(let j=0;j<4;j++)rect(8+j*15,95-5*(j%2),10,24+5*(j%2),[far,'#f5d17b',near,'#e88174'][j]);
        }
      }else{
        rrect(c,-11,28,86,107,38,trim);rrect(c,-6,33,76,99,34,'#84daed');
        cloud(27,85,.52,'#f5f5da');dot(25,56,11,'#ffe18f');
        rect(28,31,5,101,trim);rect(-8,88,80,5,trim);rect(-12,124,95,10,trim);
        shape(c,'M0 134 H70 L137 189 H38Z','#fff69a33');
      }
      c.restore();
    }
    rect(left,145,width,13,near);rect(left,145,width,4,far);
  }else if(setting==='stage'){
    c.save();c.globalAlpha=.17;shape(c,'M130 0 L168 0 309 170 85 170Z M350 0 L380 0 429 170 197 170Z','#fffac3');c.restore();
    for(const sign of [1,-1]){
      c.save();c.translate(sign===1?left:right,0);c.scale(sign,1);
      for(let j=0;j<3;j++){
        const w=82-j*23;c.save();c.scale(w/80,1);
        shape(c,'M-5 -70 H99 Q82 72 33 96 L53 169 H-5Z',['#8f255c','#c23463','#e34b63'][j]);
        c.restore();
      }
      stroke(c,'M0 97 L35 94','#ffb950',7);c.restore();
    }
  }else {
    if(dark) {
      if(setting!=='storm'){
        for(let i=0;i<46;i++){
          const x=left+((i*97+11)%463)/463*width, y=top+((i*43+19)%133);
          if(i%7===0)star(c,x,y,2.6+drift*.5,'#fff9e4');else dot(x,y,i%3===0?1.2:.65,'#ffffffc4');
        }
        dot(397,52,31,'#ffdbac29');dot(397,52,21,'#ffdfac');
        if(setting==='space'){
          stroke(c,'M365 58 Q341 76 400 59 Q455 42 421 44','#ff9387',4);
          dot(78,101,10,'#b3a9e7');dot(75,96,4,'#ece0ff');
        }else{
          dot(390,46,4,'#efbd9e');dot(405,59,6,'#efbd9e');
        }
      }else{
        for(let i=0;i<9;i++)cloud(left+i*width/8,33+i%3*11,1.1,'#475589');
        for(let i=0;i<52;i++){
          const x=left+(i*47)%width,y=(i*83+(mnemonicReducedMotion?0:240*t))%150;
          c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+8);c.strokeStyle='#ccedfa70';c.lineWidth=1.5;c.stroke();
        }
      }
    }else {
      const sunX=setting==='mountain'?125:392;
      dot(sunX,54,46,'#fff8ba38');dot(sunX,54,35,'#fff7ae4f');dot(sunX,54,25,'#fff2ae');
      cloud(74+4*drift,68,.77,'#ffffffbb');cloud(329-4*drift,39,.48,'#ffffff9c');
      cloud(449-3*drift,86,.78,'#fff9eac9');
      for(let i=0;i<3;i++){c.save();c.translate(190+i*16,45-i%2*8);c.scale(.62,.62);stroke(c,'M-6 0 Q-2 -1 0 3 Q2 -2 7 -2','#42678c80',2);c.restore();}
    }
    if(setting==='city'){
      c.save();c.globalAlpha=.61;
      for(let layer=0;layer<2;layer++){
        for(let i=0;i<width/34+2;i++){
          const x=left-22+i*34+layer*12,y=66+(i*67+9)%45+layer*31;
          rect(x,y,33,175-y,layer?near:far);
          if(i%3===0){rect(x+5,y-7,15,9,far);rect(x+11,y-18,2,14,near);}
          for(let j=0;j<2;j++)for(let row=0;row<3;row++)rect(x+5+j*12,y+6+row*11,6,6,(i+j+row)%3?'#ffdd9d7d':'#9169a285');
        }
      }
      c.restore();
    }else if(setting==='space'){
      hill(250,214,width*.78,83,far);
      for(let i=0;i<10;i++)oval(left+(i*149)%width,155+i%4*13,19,4,near);
    }else if(['mountain','snow','storm'].includes(setting)){
      peak(46,173,1.5,far);peak(224,170,.76,far);peak(401,165,1.17,near);
      peak(left+18,171,1.28,near);peak(right-8,173,1.26,far);
    }else if(setting==='coast'){
      hill(55,148,123,52,far);hill(452,147,91,39,far);
      rect(left,121,width,50,near);
      for(let i=0;i<15;i++)rect(left+(i*79)%width,127+i%5*7,12+i%3*8,2,'#c2f9ed92');
    }else{
      hill(left+66,186,212,91,far);hill(right-30,184,276,88,far);
      hill(254,193,width*.49,75,far);hill(left+28,167,149,43,near);hill(right-58,172,200,45,near);
    }
    if(['garden','forest','night','river','snow','mountain'].includes(setting)){
      for(let i=0;i<7;i++){
        const heightFactor=setting==='forest'?1.85:.97;
        const s=(1-i*.105)*heightFactor;
        pine(left+i*22,165,s,i%2?near:edge);pine(right-i*23,162,s*.93,i%2?edge:near);
      }
    }
  }
  const floorY=inside?158:setting==='stage'?160:154;
  rect(left-1,floorY,width+2,bottom-floorY+1,gradient(c,floorY,bottom,ground,shade));
  if(inside||setting==='stage'){
    for(let i=-8;i<=8;i++){
      c.beginPath();c.moveTo(250+i*52,floorY);c.lineTo(250+i*87,bottom);
      c.lineWidth=1.2;c.strokeStyle='#59416721';c.stroke();
    }
    rect(left,178,width,1.5,'#59416718');rect(left,211,width,1.5,'#59416718');
    if(setting==='stage')oval(250,187,171,23,'#fff3ba38');
  }else {
    if(setting==='river'||setting==='coast'){
      for(let i=0;i<12;i++)oval(left+(i*107)%width+drift*3,162+i%5*12,11+i%3*7,1.5,'#ffffff77');
    }else{
      for(let i=0;i<24;i++)oval(left+(i*109+18)%width,165+(i*17)%60,i%4*2+2,1.2,'#33226e19');
    }
    if(['garden','forest','river','mountain','snow','storm','night','desert','coast'].includes(setting)){
      for(const sign of [-1,1]){
        const x=sign===1?left:right;
        hill(x,bottom+12,Math.min(137,width*.3),41,near);
        foliage(x+sign*20,bottom-12,.94,sign);foliage(x+sign*70,bottom,.63,sign);
        if(!dark)for(let i=0;i<4;i++)dot(x+sign*(15+i*14),bottom-21+i%2*10,2.7,i%2?'#ff8771':'#ffea9a');
      }
    }
  }
  c.restore();
}
