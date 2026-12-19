// New environments use the same stage coordinates as the earlier chapters.
const places={
  market: ['#65cbc8','#ffe3ac','#e47e68','#c75353','#ffd69a','#ec9673','#8a4449'],
  gallery:['#bdb0eb','#fff3df','#9987be','#604a95','#ffcda4','#da95a3','#543877'],
  court:  ['#efa36c','#fff0b6','#c97d55','#995049','#edc297','#c98876','#562c47'],
  cafe:   ['#eda594','#ffe5ae','#cf6861','#b24f62','#fccc90','#e39378','#764050'],
  archive:['#a1c7c8','#fbe1a9','#bf845c','#9b5a41','#f3c78d','#cf8666','#754151'],
  harbor: ['#55b7e2','#ffe5b4','#637db8','#48589a','#9ee6e7','#3087bd','#384385'],
  lab:    ['#88d3e1','#d5faf4','#5eb5d0','#397ab1','#def7ef','#80d2dc','#2f5e91'],
  cave:   ['#232458','#7664a0','#574785','#453873','#796295','#433966','#211e50'],
  autumn: ['#95cbdf','#ffe8ac','#f5a04c','#de6352','#f9c46f','#d98956','#a34446'],
  dawn:   ['#8466b7','#ffbc87','#b3689b','#7e538c','#eb958e','#a0689b','#623870'],
  factory:['#809fca','#edcea5','#778db5','#4c668a','#beb6b5','#85879d','#3b4970'],
  theater:['#302257','#a04587','#ab3173','#831b50','#d6827e','#974977','#4b245a'],
  palace: ['#9269ca','#ffdcad','#af5dab','#844fa1','#efb188','#d27883','#593373'],
  station:['#78b3da','#fff2cb','#789ac4','#4a6c90','#e9c699','#c69274','#34466c'],
  farm:   ['#69cddf','#fff6af','#9ece74','#52a67e','#e1d471','#96c562','#3d7161']
};
Object.assign(memoryWorlds,places);
function drawPlace(c,key,width,height,t) {
  const [sky,haze,far,near,ground,shade,edge]=places[key];
  const {shape,stroke,ellipse,star,gradient}=memoryArt;
  const l=250-width/2,r=l+width,y=115-height/2;
  const box=(x,z,w,h,col)=>{c.fillStyle=col;c.fillRect(x,z,w,h)};
  const oval=(x,z,w,h,col,ang=0)=>ellipse(c,x,z,w,h,col,ang);
  const circle=(x,z,rad,col)=>oval(x,z,rad,rad,col);
  const sides=fn=>{for(const s of [1,-1]){c.save();c.translate(s===1?0:500,0);c.scale(s,1);fn(s);c.restore()}};
  const ivory='#fff4d9',sun='#ffcd54',drift=mnemonicReducedMotion?0:Math.sin(t*Math.PI*2);
  c.save();box(l-1,y-1,width+2,height+3,gradient(c,y,155,sky,haze));
  if(['dawn','farm','harbor','autumn'].includes(key)){
    const sunrise=key==='dawn';
    circle(355,sunrise?92:57,45,'#fff4c548');circle(355,sunrise?92:57,30,'#fff6bc');
    for(let i=0;i<6;i++)oval(l+i*width/5+drift*6,49+i%3*14,36,4,'#ffffff82');
    for(let i=0;i<3;i++)oval(l+width*i/2,161,175,69-i%2*33,far);
    if(key==='harbor'){
      box(l,129,width,33,near);
      for(let i=0;i<23;i++)box(l+i*31,132+i%6*5,15,1.8,'#e9ffff70');
      c.save();c.translate(66,133);
      shape(c,'M-17 0 L-9 -66 H9 L17 0Z',ivory);
      shape(c,'M-12 -46 H12 L14 -28 H-14Z M-18 -69 L0 -83 L18 -69Z','#ed6262');
      box(-8,-68,16,11,sun);box(-16,-58,32,4,edge);
      shape(c,'M9 -67 L166 -86 L150 -44 L9 -58Z','#ffffbb67');c.restore();
      for(let i=0;i<4;i++) {c.save();c.translate(399+i*33,140);shape(c,'M-12 0 L0 -5 V-43 H5 V-9 L19 0Z',near);c.restore()}
    }else{
      sides(()=>{oval(14,159,184,44,near);oval(l,180,208,69,near)});
      if(key==='dawn')for(let i=0;i<7;i++){c.save();c.translate(i*31,5+Math.sin(i)*11);stroke(c,'M52 53 Q57 50 61 55 Q65 49 70 51',edge,1.5);c.restore()}
      if(key==='farm'){
        box(1,106,89,48,'#d66450');shape(c,'M-13 109 L3 81 44 67 83 83 104 109Z','#694769');box(28,121,33,33,'#88404a');
        stroke(c,'M29 121 L60 152 M60 121 L29 152',ivory,3);
        for(let i=0;i<11;i++)box(340+i*18,129+i%3,6,27,ivory);box(320,136,260,5,ivory);
      }
      if(key==='autumn'){
        sides(()=>{for(let i=0;i<4;i++){box(-49+44*i,77,8,81,edge);oval(-43+44*i,51+i*11,40-i*3,64-i*8,i%2?near:far)}});
        for(let i=0;i<9;i++)oval(50+i*52+drift*12,41+(t*79+i*29)%110,6,2.6,i%2?near:far,t*7+i);
      }
    }
  }else if(key==='cave'){
    for(let i=-2;i<width/28+2;i++){
      const x=l+i*28; c.save();c.translate(x,0);
      shape(c,'M-31 179 L0 '+(87+i%5*11)+' L54 179Z',far);
      shape(c,'M-29 '+(y-1)+' H42 L0 '+(27+i%4*8)+'Z',near);c.restore();
    }
    sides(()=>{for(let i=0;i<7;i++){c.save();c.translate(19+i*9,161);c.rotate(i*.22-.68);c.scale(1,1-i%3*.28);
      shape(c,'M-12 0 V-55 L0 -78 12 -55 V0Z','#408fc1');shape(c,'M-12 -55 L0 -78 V0 H-12Z','#53dcca');c.restore()}});
    for(let i=0;i<15;i++)star(c,35+i*31,44+(i*63)%99,2.4+drift,'#b4fafa');
  }else if(key==='theater'){
    sides(()=>{box(l,y,104-l,160-y,near);for(let i=-2;i<4;i++)oval(8+28*i,20,27,88-i*9,i%2?far:near);
      shape(c,'M10 -10 L75 -10 316 164 H161Z','#fff3b82d')});
    for(let i=0;i<18;i++)circle(i*30,21,4,sun);
  }else if(['factory','station'].includes(key)){
    for(let i=-4;i<10;i++){
      c.save();c.translate(86*i,0);
      if(key==='factory'){
        shape(c,'M0 118 L86 82 V162 H0Z',far);box(61,65+i%2*18,16,62,near);
        box(61,65+i%2*18,16,8,edge);for(let j=0;j<3;j++)box(8+j*19,125,12,19,'#f8cf8d96');
      }else{
        box(0,33,7,122,near);stroke(c,'M2 89 Q2 37 46 37 H87',near,6);
        box(10,111,70,36,far);for(let j=0;j<3;j++)box(13+j*24,115,16,20,'#b9f2ff');
      }c.restore();
    }
    box(l,22,width,16,edge);box(l,146,width,11,edge);
    if(key==='station'){circle(94,60,26,edge);circle(94,60,21,ivory);stroke(c,'M94 42 V60 L104 65',edge,3)}
  }else if(['market','cafe'].includes(key)){
    for(let i=-11;i<22;i++){box(i*30,y,30,40-y,i%2?near:ivory);oval(i*30+15,40,15,12,i%2?near:ivory)}
    sides(()=>{box(l,59,94-l,100,near);box(l,65,87-l,65,edge);
      if(key==='cafe'){
        box(l,72,79-l,50,'#a5ddda');box(39,71,4,58,ivory);
        stroke(c,'M141 49 V66',edge,2);circle(141,82,10,ivory);oval(141,79,18,8,near);
      }else{
        for(let i=0;i<3;i++){for(let j=0;j<6;j++)circle(7+j*14,84+i*21,7,[sun,'#a6eb74','#f46767'][i]);box(0,89+i*21,90,5,far)}
      }});
  }else if(['palace','court'].includes(key)){
    sides(()=>{for(let i=0;i<3;i++){box(2+i*45,16,24,134,ivory);box(16+i*45,16,10,134,'#ebba98');
      box(-4+i*45,35,36,9,sun);box(-3+i*45,143,35,10,sun)}
      box(l,y,4-l,155-y,edge)});
    box(l,y,width,35-y,near);box(l,32,width,5,sun);
    if(key==='palace'){shape(c,'M192 37 H308 V95 L250 123 192 95Z',far);star(c,250,71,19,sun)}
    else{box(l,124,width,34,far);box(l,120,width,6,near)}
  }else {
    sides(()=>{box(l,y,128-l,156-y,far);
      for(let i=0;i<3;i++){
        const base=52+i*47;box(l,base,131-l,6,near);
        for(let j=0;j<9;j++){
          const x=5+13*j;
          if(key==='archive'){box(x,base-36+j%3*5,11,36-j%3*5,[edge,'#277c83','#e69856',near][(j+i)%4]);box(x,base-10,10,2,sun)}
          if(key==='lab'){box(x,base-14,10,14,ivory);box(x+2,base-21,6,8,ivory);box(x,base-9,10,9,[near,'#12b49a','#f08a7f'][(i+j)%3])}
        }
      }
      if(key==='gallery'){box(17,43,96,79,edge);box(23,49,84,67,ivory);circle(49,72,13,sun);shape(c,'M24 111 L66 79 76 90 91 69 106 89 V115Z',near)}
    });
    box(l,150,width,8,near);
  }
  box(l-1,156,width+2,115+height/2-155,gradient(c,156,232,ground,shade));
  if(key==='palace')shape(c,'M176 156 H324 L430 290 H70Z','#be3564');
  if(key==='theater')oval(250,186,179,26,'#ffe79244');
  if(key==='station')for(let i=-10;i<28;i++)box(28*i,161,21,4,'#fff3a1');
  if(key==='harbor'||key==='farm')for(let i=0;i<22;i++)oval(l+(i*127)%width,167+i%8*8,14,2.2,'#ffffff69');
  c.restore();
}

function wearCostume(c,setting,role){
  const {shape,stroke,ellipse}=memoryArt;
  if(role==='pal')return;
  const line='#29356b',ivory='#fff4dc',red='#da4572',sun='#ffca4b';
  const cap=(body,band)=>{
    shape(c,'M-28 -80 Q-27 -104 -1 -102 Q21 -102 24 -82Z',body);
    stroke(c,'M-25 -82 Q-2 -86 35 -80',band,5);
  };
  switch(setting){
    case 'workshop':case 'factory':
      cap(sun,'#da793a');stroke(c,'M-2 -100 L-2 -86','#fff5aa',4);break;
    case 'harbor':case 'station':
      shape(c,'M-27 -85 Q-37 -103 -12 -103 Q17 -104 28 -90 L22 -81Z',ivory);
      stroke(c,'M-25 -84 H27',line,6);ellipse(c,7,-91,4,4,sun);break;
    case 'lab':case 'archive':
      ellipse(c,11,-63,12,12,'#e0faff24');c.beginPath();c.arc(11,-63,12,0,Math.PI*2);c.lineWidth=2.8;c.strokeStyle=line;c.stroke();
      stroke(c,'M-23 -69 L-1 -64',line,3);break;
    case 'farm':case 'market':
      cap('#f9bb59','#c17447');ellipse(c,0,-83,44,6,'#f3b451');break;
    case 'school':
      shape(c,'M-36 -92 L0 -103 34 -92 1 -80Z',line);stroke(c,'M-26 -91 V-75',sun,3);break;
    case 'stage':case 'court':case 'theater':case 'palace':
      shape(c,'M12 -35 Q-6 -50 -6 -26 L12 -32 Q27 -23 28 -44Z',red);ellipse(c,11,-34,4,4,sun);break;
    case 'gallery':
      ellipse(c,-4,-89,31,11,red,-.12);stroke(c,'M-7 -99 L-9 -103',line,4);break;
    case 'snow':case 'mountain':
      stroke(c,'M-19 -39 Q3 -31 28 -42',red,7);shape(c,'M-15 -40 L-40 -27 -21 -24Z',red);break;
    case 'cave':
      cap('#496485',line);ellipse(c,13,-92,8,8,sun);ellipse(c,13,-92,5,5,ivory);break;
  }
}
