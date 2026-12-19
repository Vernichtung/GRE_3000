// Drawn in a 64-unit square. Keeping all props in one palette avoids dependence
// on platform emoji fonts, glyph metrics or separate picture downloads.
function drawPictureObject(c,name,effect,t) {
  const {shape,stroke,ellipse,star}=memoryArt;
  const navy='#293563',dark='#14234e',blue='#376cc7',azure='#28b9dd',cyan='#91f0ee';
  const violet='#7650b8',lilac='#b59cee',paper='#fff4d6',white='#fffefd',pink='#ec6393';
  const gold='#ffb637',yellow='#ffe58c',orange='#ed7a3b',red='#d94a52',wine='#a13758';
  const brown='#925034',wood='#bd7140',sand='#f7b76a',green='#138864',mint='#77d683',teal='#066a6c';
  const fill=(path,colour)=>shape(c,path,colour);
  const line=(path,colour,width)=>stroke(c,path,colour,width);
  const rect=(x,y,w,h,r,colour)=>rrect(c,x,y,w,h,r,colour);
  const spot=(x,y,r,colour)=>ellipse(c,x,y,r,r,colour);
  const oval=(x,y,rx,ry,colour,a=0)=>ellipse(c,x,y,rx,ry,colour,a);
  if(name.startsWith('card:')){
    const label=name.slice(5);
    rect(-2,14,68,39,7,navy);rect(-1,13,66,36,7,paper);
    rect(6,15,13,3,1,orange);rect(21,15,5,3,1,red);
    c.font='bold '+Math.min(21,Math.floor(57/label.length))+'px "Microsoft YaHei",sans-serif';
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=navy;c.fillText(label,32,33,60);return;
  }
  if(name==='fulcrum'){fill('M32 30 L52 63 H12Z',navy);spot(32,30,6,gold);return}
  if(name==='beam'){line('M3 57 H61',brown,3);spot(32,57,2,gold);return}
  if(name==='thought'){oval(39,33,36,24,'#ffffffdb');spot(8,54,5,white);spot(3,61,2,white);return}
  function spokes(count,draw) {
    c.save();c.translate(32,32);
    for(let i=0;i<count;i++){draw(i);c.rotate(Math.PI*2/count);}
    c.restore();
  }
  function coin(x,y,r) {
    spot(x,y,r,orange);spot(x,y-1,r*.95,gold);spot(x,y-1,r*.72,yellow);
    oval(x,y-2,r*.30,r*.51,gold);
  }
  function wheels(){
    for(const x of [15,49]){spot(x,53,8,navy);spot(x,53,3,white);}
  }
  function paperLines(){
    line('M18 24 H44 M18 32 H44 M18 40 H37 M18 48 H30',blue,3.2);
  }
  function leafPair(){
    fill('M31 42 Q6 41 8 22 Q30 20 31 42Z',mint);
    fill('M32 52 Q52 49 56 31 Q34 30 32 52Z',green);
  }
  switch(name){
    case 'dawnbeam':{
      const k=easeInOut(seg(t,.16,.87));
      const g=c.createRadialGradient(47,15,0,47,15,5+95*k);
      g.addColorStop(0,'#fff691d1');g.addColorStop(.69,'#ffad39a0');g.addColorStop(1,'#ffc44800');
      c.globalAlpha*=k;rect(-85,-50,220,164,0,g);
      for(let i=0;i<5;i++)star(c,57-i*11,40+i%3*6,k*3,yellow);break;
    }
    case 'sunspots':
      for(let i=0;i<9;i++)spot(17+i*4,43-i*3+(i%3-1)*8,seg(t,.13+i*.06,.3+i*.06)*3.6,'#fffaaad9');break;
    case 'counter':
      rect(6,53,5,11,1,brown);rect(52,53,5,11,1,brown);rect(1,51,62,5,1,wood);rect(1,51,62,2,1,sand);break;
    case 'aroma':{
      for(let i=0;i<4;i++){
        c.save();const k=seg(t,.15+i*.07,.7+i*.07);c.translate(30-i*14*k,58);c.scale(.42+k,.06+k);
        c.globalAlpha*=k;line('M2 0 C22 -14 -33 -24 -3 -38 S-11 -60 -21 -56','#fff3d5cf',3.5);c.restore();
      }break;
    }
    case 'meander':{
      fill('M0 12 Q13 4 29 12 T63 13 V58 H0Z',mint);
      const d='M17 10 C62 12 63 23 29 26 S0 43 35 43 S56 59 26 59';
      line(d,blue,8);line(d,azure,5);c.setLineDash([2,7]);c.lineDashOffset=-t*110;line(d,cyan,1.6);break;
    }
    case 'throne':
      rect(10,4,44,48,10,gold);rect(15,9,34,40,8,wine);rect(8,43,48,11,4,red);
      for(const x of [8,49]){rect(x,35,7,27,3,brown);spot(x+4,34,6,gold)}
      star(c,32,24,11,yellow);break;
    case 'vase':
      fill('M21 5 H43 Q34 22 47 26 C61 34 51 56 44 61 H20 C12 55 3 34 17 26 Q30 22 21 5Z',blue);
      oval(32,5,12,3,cyan);line('M15 33 Q32 40 49 33 M16 48 Q32 55 48 48',cyan,4);star(c,32,43,6,yellow);break;
    case 'cart':
      rect(4,16,46,28,6,wood);line('M3 25 H47 M3 35 H47 M46 30 L57 11 H62',brown,4);wheels();break;
    case 'crate':
      rect(3,6,58,53,4,brown);rect(8,10,48,44,3,wood);
      line('M21 10 V54 M43 10 V54',brown,2);line('M8 11 L55 54 M8 54 L55 11',sand,5);
      for(const x of [9,54])for(const y of [11,54])spot(x,y,2,navy);break;
    case 'blush':
      spot(32,32,28,gold);oval(17,39,8,5,pink);oval(47,39,8,5,pink);
      line('M13 31 Q19 21 25 31 M39 31 Q45 21 51 31 M25 42 Q32 49 39 42',wine,3);break;
    case 'ship':
      fill('M1 37 H63 L51 55 H14Z',blue);rect(17,20,34,17,3,paper);
      rect(22,10,8,10,1,red);rect(37,10,8,10,1,red);
      for(let j=0;j<3;j++)spot(24+10*j,28,3,navy);line('M7 60 Q14 54 23 60 T41 60 T59 60',azure,4);break;
    case 'knot':
      for(const [col,w] of [[brown,9],[gold,5]])line('M4 54 Q52 43 53 21 C54 -2 2 19 16 43 C26 65 62 38 34 20 L7 9',col,w);
      line('M18 50 L32 44',yellow,3);break;
    case 'slackline':
      line('M4 11 Q27 106 60 11',brown,7);line('M4 9 Q27 104 60 9',gold,3);break;
    case 'cave':
      fill('M0 60 L5 30 20 8 47 12 58 31 64 60Z',violet);fill('M0 60 L5 30 20 8 47 12 32 24 17 30Z',lilac);
      fill('M13 60 C13 10 52 15 52 60Z',dark);fill('M25 27 L30 42 35 25Z',violet);break;
    case 'cage': case 'gate':
      if(name==='cage'){line('M7 56 V26 Q7 5 32 5 Q57 5 57 26 V56',navy,5);line('M32 5 V57',blue,3);}
      else{rect(3,6,9,56,2,brown);rect(51,6,9,56,2,brown);line('M8 19 H57',orange,8)}
      line('M7 20 H56 M7 54 H57 M19 21 V55 M43 21 V55',navy,4);
      rect(4,56,56,6,2,blue);break;
    case 'chicktoy':
      oval(30,41,24,16,gold);spot(38,24,17,yellow);spot(44,21,3,navy);
      fill('M50 23 L63 28 50 33Z',orange);oval(20,41,13,8,orange);line('M23 55 V61 M37 55 V61',brown,4);break;
    case 'cane':
      line('M21 60 V19 C21 2 49 3 49 21',brown,9);line('M20 57 V20 Q21 9 30 9',sand,3);break;
    case 'knife':
      fill('M6 58 Q2 37 37 14 L49 26Z',navy);fill('M7 56 Q4 41 36 15 L43 22Z',cyan);line('M41 20 L56 6',wine,10);spot(53,9,2,white);break;
    case 'tear':
      fill('M33 4 C42 23 55 30 51 46 Q47 61 32 61 Q10 60 12 39 Q14 30 33 4Z',blue);
      oval(28,37,9,16,azure,.4);spot(24,32,4,white);break;
    case 'tremolo':
      c.save();c.translate(0,Math.sin(t*45)*4);line('M3 33 L11 24 18 46 25 12 34 56 44 9 52 36 62 29',wine,5);c.restore();break;
    case 'bug':
      line('M20 26 L8 16 M17 38 H6 M21 45 L9 56 M43 25 L56 17 M44 38 H58 M43 46 L55 57',navy,4);
      spot(32,15,12,navy);oval(32,37,18,21,green);line('M32 19 V57',teal,3);spot(24,32,4,mint);spot(40,43,4,mint);break;
    case 'butterfly':
      for(const s of [-1,1]){
        c.save();c.translate(32,31);c.scale(s*(.78+Math.sin(t*37)*.21),1);
        oval(15,-10,12,19,pink,.75);oval(13,14,12,13,violet);spot(18,-12,6,gold);spot(14,14,5,lilac);
        line('M0 -6 Q0 -20 9 -22',navy,2);c.restore();
      }oval(32,34,4,17,navy);break;
    case 'blanket':
      rect(4,12,56,45,6,wine);rect(4,7,56,44,6,pink);
      for(let i=0;i<3;i++)line('M'+(14+18*i)+' 9 v40 M6 '+(14+14*i)+' h52',yellow,3);
      line('M9 52 v8 M20 52 v8 M31 52 v8 M43 52 v8 M54 52 v8',wine,3);break;
    case 'silk':
      fill('M2 11 C25 32 46 0 62 15 L52 56 C35 46 18 68 5 51Z','#faeeffc9');
      line('M5 17 Q18 25 38 17 T59 17 M7 47 Q21 52 35 48 T51 49',lilac,2);break;
    case 'ghost':
      fill('M9 58 V27 C8 -4 56 -3 55 28 V59 L43 51 33 61 23 50Z',white);oval(25,27,4,7,navy);oval(43,27,4,7,navy);spot(35,42,4,violet);break;
    case 'bandage':
      c.save();c.translate(32,32);c.rotate(-.68);rect(-32,-12,64,24,10,brown);rect(-32,-14,64,23,10,sand);rect(-10,-12,20,19,3,paper);
      line('M-6 -3 H6 M0 -9 V3',red,3);c.restore();break;
    case 'spear':
      line('M7 58 L48 17',wood,6);fill('M37 11 L62 2 53 30 46 18Z',navy);fill('M37 11 L62 2 46 18Z',cyan);break;
    case 'frame':
      rect(3,6,58,52,3,brown);rect(6,9,52,46,2,gold);rect(10,13,44,38,1,cyan);
      spot(24,24,7,yellow);fill('M10 44 L23 33 30 40 44 27 54 37 V51 H10Z',green);break;
    case 'journal':
      rect(8,6,48,54,4,teal);rect(13,6,40,49,3,mint);rect(19,14,28,15,2,paper);line('M23 20 H42 M23 24 H34',teal,2);fill('M36 42 H43 V63 L39 58 36 62Z',wine);break;
    case 'slope':
      fill('M0 63 Q17 61 29 57 C40 54 39 50 48 51 Q61 52 64 64Z','#4ca76f');
      fill('M0 63 Q17 60 29 56 C40 53 39 50 48 51 Q60 51 64 63 Q58 54 48 54 C40 53 39 57 29 58 Q15 62 0 63Z','#b2e05e');
      break;
    case 'glass': {
      const level=effect==='tint'?easeInOut(seg(t,.48,.83)):0;
      const tint='rgb('+Math.round(119+level*129)+','+Math.round(214-level*60)+','+Math.round(242-level*48)+')';
      fill('M10 7 H54 L49 61 H15Z','#def6ff');
      fill('M13 21 H51 L47 58 H17Z',tint);oval(32,21,19,4,tint);
      line('M10 7 L15 61 H49 L54 7',blue,2.5);line('M18 13 L20 42',white,3);break;
    }
    case 'barebranch':case 'taperbranch':
      if(name==='barebranch')line('M31 62 L32 39 17 22 M31 47 L48 29 48 13 M32 39 L29 7 M17 22 L9 20',brown,4);
      else fill('M11 62 Q23 21 53 3 Q29 28 27 62Z',brown);
      break;
    case 'stripe': rect(4,38,56,9,4,navy);break;
    case 'lifering':
      c.beginPath();c.arc(32,32,23,0,Math.PI*2);c.lineWidth=12;c.strokeStyle=red;c.stroke();
      spokes(4,()=>rect(-6,-29,12,12,2,white));break;
    case 'mud':
      oval(32,53,30,9,brown);oval(32,51,28,8,wood);
      oval(19,48,8,1.5,sand);oval(43,54,5,1.2,brown);break;
    case 'pillar': rect(19,7,26,51,2,blue);rect(21,7,14,51,3,azure);
      rect(11,2,42,9,3,navy);rect(10,55,44,9,3,navy);break;
    case 'powder':
      fill('M1 59 Q15 56 23 43 Q30 34 41 44 Q50 55 63 59Z',paper);
      for(let i=0;i<16;i++)spot(9+i*3,50+(i*29)%12,1.4,sand);break;
    case 'straightrope': line('M0 44 H64',brown,5);line('M0 43 H64',sand,2);break;
    case 'yardstick':
      rect(26,1,12,62,2,gold);for(let i=0;i<10;i++)rect(26,5+i*6,i%2?5:8,1.7,0,brown);break;
    case 'seed':
      oval(32,39,16,22,brown,.67);oval(30,35,14,20,wood,.67);oval(23,31,4,10,sand,.67);break;
    case 'sprout':
      line('M31 59 Q29 36 36 23',green,5);fill('M34 27 Q33 3 58 6 Q57 29 34 27Z',green);
      fill('M32 39 Q4 39 5 14 Q32 13 32 39Z',mint);oval(32,59,17,4,brown);break;
    case 'tree':
      rect(27,27,10,37,4,brown);line('M32 51 L18 38 M33 46 L44 34',brown,5);
      spot(20,31,16,green);spot(44,29,16,teal);spot(33,20,19,green);spot(25,17,12,mint);
      spot(14,28,7,mint);spot(40,28,4,'#46b782');break;
    case 'flower':
      line('M32 60 V24',green,4);leafPair();c.save();c.translate(8,-4);c.scale(.75,.75);
      spokes(6,()=>oval(0,-16,10,14,pink));spot(32,32,12,gold);spot(30,29,7,yellow);c.restore();break;
    case 'leaf':
      fill('M9 54 Q-1 8 58 5 Q62 61 9 54Z',green);fill('M10 53 Q6 8 58 5Z',mint);
      line('M5 60 L48 16 M24 39 V26 M24 39 H38',teal,3);break;
    case 'branch':
      if(effect==='flex') {
        line('M32 63 Q29 36 35 10 M32 29 L18 16 M33 36 L49 28',brown,4);
        oval(17,15,6,11,mint,-.6);oval(48,27,11,6,green,-.5);oval(36,9,5,8,green,.5);break;
      }
      line('M5 59 L55 8 M26 39 L16 17 M36 28 L54 32',brown,6);
      oval(15,15,6,12,green,-.67);oval(52,32,11,6,mint,-.3);break;
    case 'log':
      fill('M4 38 L44 15 Q62 13 62 39 L21 61Z',brown);
      line('M13 38 L47 20 M28 43 L55 27',wood,5);
      spot(17,47,15,sand);spot(17,47,11,wood);spot(17,47,7,sand);spot(17,47,3,brown);break;
    case 'bush':
      spot(17,47,15,teal);spot(47,47,15,green);spot(32,37,18,green);spot(19,40,12,mint);
      spot(29,28,8,mint);rect(12,45,41,17,6,green);spot(43,34,3,red);spot(19,47,3,gold);break;
    case 'cactus':
      line('M33 58 V10 M33 40 H13 V25 M33 30 H52 V15',teal,14);
      line('M30 59 V10 M30 39 H11 V23 M30 29 H50 V15',green,10);
      line('M28 53 V12 M11 33 V25',mint,3);spot(32,6,5,pink);break;
    case 'apple': case 'pear': case 'berry':
      line('M31 21 Q30 10 36 4',brown,4);oval(42,9,10,5,green,-.3);
      if(name==='berry'){for(const [x,y] of [[18,28],[32,23],[45,29],[23,44],[39,44],[31,53]])spot(x,y,11,violet);spot(18,26,4,lilac);}
      else if(name==='apple'){fill('M31 18 C6 7 -2 40 17 58 Q23 64 32 59 Q44 65 51 54 C70 21 48 9 31 18Z',red);oval(18,29,5,9,'#ff9682',.34);}
      else {fill('M31 12 C42 10 40 22 49 32 C72 62 4 76 10 42 C14 29 20 33 22 20 Q24 12 31 12Z','#8dc538');oval(23,40,6,10,yellow,.35);}
      break;
    case 'mushroom':
      rect(22,24,20,38,9,paper);fill('M3 36 C2 0 60 -11 61 36Z',red);
      spot(20,22,5,white);spot(39,14,6,paper);spot(48,28,4,white);break;
    case 'rock':
      fill('M3 53 L10 29 25 17 45 20 60 39 59 56 40 62 12 61Z',navy);
      fill('M3 52 L10 29 25 17 45 20 37 40 16 50Z','#8999bb');fill('M10 29 L25 17 45 20 27 29Z','#ced7ea');break;
    case 'gem':
      fill('M2 23 L15 7 H48 L62 23 32 60Z',blue);fill('M2 23 L15 7 H48 L62 23Z',cyan);
      fill('M15 7 L23 24 32 7 43 23 48 7Z',azure);fill('M22 23 H43 L32 60Z',azure);star(c,49,13,9,white);break;
    case 'gold': case 'coinpile':
      for(const [x,y] of [[3,48],[31,48],[16,32],[15,16]]){rect(x,y,28,13,5,orange);rect(x,y,28,8,4,gold);rect(x+4,y+1,10,3,1,yellow);}
      if(name==='coinpile')coin(45,43,16);break;
    case 'coin': coin(32,33,27);break;
    case 'pearl': spot(32,36,24,'#a385c4');spot(31,33,22,'#fbe2ef');spot(22,24,8,white);star(c,48,17,8,white);break;
    case 'crown':
      fill('M5 17 L20 30 32 8 44 30 59 17 52 54 H12Z',gold);
      fill('M5 17 L20 30 32 8 31 54 H12Z',yellow);rect(10,50,44,8,3,orange);
      for(const [x,y] of [[5,17],[32,8],[59,17]])spot(x,y,4,pink);
      fill('M32 28 L39 37 32 46 25 37Z',red);break;
    case 'star':
      fill('M32 3 L41 22 62 25 46 40 50 61 32 51 13 61 17 40 2 25 23 22Z',gold);
      fill('M32 3 L32 35 2 25 23 22Z',yellow);break;
    case 'sun': case 'light':
      spokes(10,()=>line('M0 -24 V-29',orange,4));spot(32,32,19,gold);spot(28,29,13,yellow);break;
    case 'moon':
      fill('M37 3 C1 0 -9 57 33 61 Q54 61 61 43 Q24 50 37 3Z',yellow);
      star(c,48,17,10,gold);star(c,56,27,5,white);break;
    case 'cloud': case 'rain': case 'storm': case 'smoke':
      {const colour=name==='smoke'?'#9793b7':name==='cloud'?'#fffaf2':'#6678b2';
      oval(32,32,29,12,colour);spot(19,25,13,colour);spot(39,22,17,colour);
      if(name==='rain'||name==='storm')line('M14 49 L10 59 M29 49 L25 59 M44 49 L40 59 M58 49 L54 59',azure,4);
      if(name==='smoke')spot(32,49,9,'#bab3d6');}break;
    case 'snowflake':
      spokes(6,()=>line('M0 0 V-27 M-7 -20 L0 -14 7 -20',azure,3.6));break;
    case 'snowball':spot(32,35,26,'#98c8ed');spot(30,31,24,white);spot(21,23,5,'#e5effe');break;
    case 'flame':
      fill('M31 1 Q58 20 56 42 Q51 65 28 62 Q2 57 10 25 Q15 32 19 30 Q28 23 31 1Z',red);
      fill('M31 16 Q43 31 41 38 L48 32 Q52 58 29 61 Q12 54 19 37 Q23 42 25 40Z',gold);
      fill('M32 37 Q47 56 31 61 Q20 55 32 37Z',yellow);break;
    case 'lightning':
      fill('M28 2 H53 L36 26 55 24 14 63 25 36 8 39Z',orange);fill('M28 2 H48 L29 27 49 27 14 63 25 34 8 37Z',yellow);break;
    case 'wind':
      line('M3 25 H41 C64 25 55 0 40 11 M14 36 H50 C66 36 60 57 48 52 M4 45 H26',blue,5);break;
    case 'wave': case 'pool': case 'puddle':
      if(name==='wave'){fill('M1 56 Q15 52 19 30 C26 5 52 5 62 23 C39 13 31 43 62 49 V61 H1Z',blue);
        fill('M3 56 Q21 48 24 27 C32 6 54 12 62 23 Q42 17 36 39 Q24 55 3 56Z',cyan);}
      else {oval(32,51,31,10,blue);oval(32,48,30,9,azure);oval(25,46,14,2,cyan);}
      break;
    case 'drop': fill('M32 2 C26 18 11 25 11 42 A21 21 0 0 0 53 42 C53 28 39 17 32 2Z',blue);
      fill('M32 2 Q29 26 44 39 Q41 58 23 54 Q10 48 15 33Z',azure);oval(23,38,4,9,cyan,.4);break;
    case 'ice':rect(7,12,50,48,8,blue);rect(7,10,43,43,7,azure);fill('M9 45 L35 11 H44 L15 51Z',cyan);line('M14 33 V19 H26',white,3);break;
    case 'bubble':spot(32,34,26,'#9de6ff82');line('M10 43 A24 24 0 1 1 49 51',azure,3);
      line('M15 27 Q18 18 27 17',white,5);spot(50,28,3,white);break;
    case 'hill': case 'mountain':case 'cliff':case 'island':
      if(name==='island'){oval(32,53,30,8,azure);oval(32,47,24,7,yellow);line('M31 45 Q37 30 26 16',brown,5);
        fill('M26 17 Q5 6 7 29 Q12 21 26 17 Q45 3 51 21 Q31 16 26 17 Q41 19 34 31Z',green);}
      else if(name==='cliff'){fill('M2 15 H47 L43 27 35 27 31 62 H2Z',brown);rect(1,11,48,8,4,green);}
      else {fill('M1 60 L26 6 44 35 50 24 64 60Z',name==='hill'?green:navy);
        fill('M1 60 L26 6 34 60Z',name==='hill'?mint:blue);if(name==='mountain')fill('M16 28 L26 6 39 27 29 23 25 28 22 23Z',white);}break;
    case 'planet':case 'globe':
      spot(32,33,24,blue);spot(29,29,20,azure);
      if(name==='planet'){line('M10 26 Q-12 48 32 40 Q77 30 55 21',yellow,5);spot(28,19,4,cyan);}
      else {fill('M13 20 L27 11 30 18 23 24 33 33 25 38 15 33Z M43 35 L51 32 46 49 37 54 35 43Z',mint);line('M32 57 V61 M18 62 H47',navy,3);}break;
    case 'comet': fill('M5 39 L62 4 44 34 58 28 28 60Z',orange);spot(21,44,17,gold);spot(19,43,10,yellow);break;
    case 'heart':case 'brokenheart':
      fill('M32 16 C6 -12 -13 28 32 59 C77 28 58 -12 32 16Z',red);fill('M32 16 C8 -8 -5 27 32 52Z',pink);
      if(name==='brokenheart')line('M34 14 L26 28 38 35 31 55',paper,4.5);break;
    case 'spark':star(c,28,32,28,gold);star(c,51,13,10,orange);star(c,50,51,7,yellow);break;
    case 'question':case 'alert':case 'check':case 'cross':
      spot(32,32,28,({question:violet,alert:orange,check:green,cross:red})[name]);
      if(name==='check')line('M16 32 L28 43 49 19',white,7);
      if(name==='cross')line('M20 20 L44 44 M44 20 L20 44',white,7);
      if(name==='question'){line('M21 23 C21 10 43 10 43 23 Q43 28 35 33 Q31 35 31 38',white,6);spot(31,48,3.8,white);}
      if(name==='alert'){line('M32 15 V35',white,7);spot(32,46,4,white);}break;
    case 'lock':
      line('M17 34 V20 C17 1 47 1 47 20 V34',navy,7);
      rect(8,25,48,36,7,gold);rect(8,49,48,12,5,orange);spot(32,38,6,navy);line('M32 40 V49',navy,5);break;
    case 'key':
      line('M26 35 L53 8 M42 19 L50 27 M50 11 L57 18',orange,8);
      line('M24 34 L52 6 M42 17 L49 24 M50 9 L57 16',gold,6);
      spot(18,45,16,orange);spot(18,44,14,gold);spot(18,44,7,paper);break;
    case 'shield':
      fill('M31 3 L57 13 Q60 50 32 63 Q3 51 6 13Z',navy);fill('M32 9 L51 17 Q53 46 32 56 Q10 45 12 17Z',azure);
      fill('M32 9 V56 Q11 45 12 17Z',blue);line('M21 31 L29 39 43 23',white,4.5);break;
    case 'flag':case 'banner':
      line('M10 60 V5',navy,5);fill('M12 7 Q24 2 37 9 Q48 14 60 7 V33 Q47 41 35 34 Q21 27 12 34Z',red);
      fill('M12 7 Q24 2 37 9 L35 34 Q21 27 12 34Z',pink);break;
    case 'trophy':
      line('M18 14 H5 Q7 35 26 34 M46 14 H59 Q57 35 38 34',orange,5);
      fill('M13 7 H51 Q51 43 32 43 Q13 43 13 7Z',gold);line('M32 39 V54 M20 55 H44',orange,6);
      rect(14,54,36,8,3,navy);star(c,30,22,10,yellow);break;
    case 'medal':fill('M7 2 H24 L44 38 31 48Z',red);fill('M55 2 H40 L21 37 33 48Z',blue);
      coin(32,43,18);star(c,32,43,12,orange);break;
    case 'watch':case 'clock':
      if(name==='watch')rect(21,0,22,64,5,wood);spot(32,32,28,navy);spot(32,32,23,paper);
      line('M32 13 V17 M49 32 H52 M32 48 V52 M12 32 H15',navy,3);
      c.save();c.translate(32,32);if(effect==='tick')c.rotate(seg(t,.14,.85)*Math.PI*5);
      line('M0 -16 V0',red,3);c.restore();line('M32 32 L43 40',red,4);spot(32,32,3,navy);break;
    case 'hourglass':
      fill('M13 8 H51 Q50 23 36 32 Q51 41 51 57 H13 Q13 43 28 32 Q13 23 13 8Z',cyan);
      fill('M18 17 H46 L32 33Z M18 56 L32 43 46 56Z',orange);line('M32 30 V44',orange,2);
      line('M11 7 H53 M11 58 H53',brown,7);break;
    case 'calendar':
      rect(5,9,54,51,6,blue);rect(7,11,50,44,5,white);rect(5,8,54,16,5,red);
      line('M18 5 V14 M46 5 V14',navy,5);
      for(const x of [17,31,45])for(const y of [32,44])rect(x-3,y-3,7,7,2,x===31&&y===44?red:blue);break;
    case 'map':
      fill('M3 14 L22 5 43 13 61 5 V51 L43 61 22 52 3 60Z',yellow);
      fill('M22 5 L43 13 V61 L22 52Z',sand);line('M9 45 Q14 21 27 34 Q41 46 48 21',blue,4);
      line('M40 18 L52 30 M52 18 L40 30',red,4);break;
    case 'compass':
      spot(32,33,29,navy);spot(32,33,24,paper);fill('M46 12 L37 39 17 53 26 27Z',blue);
      fill('M46 12 L37 39 26 27Z',red);spot(32,33,3,navy);break;
    case 'lens':
      line('M29 36 L8 58',brown,10);line('M29 35 L8 56',orange,6);
      spot(38,26,23,navy);spot(38,26,18,'#9eebf7');line('M26 25 Q28 16 37 15',white,4);break;
    case 'telescope':
      line('M31 34 L13 60 M31 34 L49 60',navy,4);line('M8 39 L53 16',blue,14);
      line('M33 26 L51 17',azure,21);line('M47 7 L57 27 M5 33 L11 45',navy,5);break;

    case 'book':
      fill('M1 14 Q16 6 32 17 Q47 6 63 14 V57 Q50 52 32 62 Q16 52 1 57Z',blue);
      fill('M4 9 Q19 5 31 15 V55 Q18 46 4 50Z',paper);fill('M60 9 Q47 5 33 15 V55 Q47 46 60 50Z',white);
      line('M10 21 L25 24 M10 29 L25 32 M39 24 L54 21 M39 32 L54 29',wood,2.4);break;
    case 'books':
      for(const [i,col] of [red,violet,teal].entries()){const x=i===1?10:4,y=46-17*i;
        rect(x,y,50,16,5,col);rect(x+6,y+4,44,8,3,paper);rect(x+4,y+2,5,12,2,col);}break;
    case 'page':case 'scroll':
      rect(8,5,48,57,4,sand);rect(10,4,43,54,3,white);rect(15,10,22,6,2,red);paperLines();
      if(name==='scroll'){line('M7 6 H58 M7 58 H58',brown,6);spot(42,46,7,red);}break;
    case 'letter':
      rect(3,15,58,43,6,sand);fill('M3 15 H61 L32 44Z',white);
      fill('M3 56 L24 35 32 43 40 35 61 56Z',paper);spot(32,39,6,red);break;
    case 'pen':case 'brush':case 'paintbrush':
      line('M17 47 L53 11',orange,13);line('M18 45 L52 10',gold,7);
      if(name==='pen'){fill('M4 61 L11 41 24 53Z',navy);line('M47 7 L57 17',red,7);}
      else {fill('M3 61 Q12 56 10 47 Q9 36 19 38 L28 46 Q25 62 3 61Z',blue);line('M16 36 L29 49',navy,5);}break;
    case 'measure':
      rect(2,48,60,14,2,gold);rect(2,48,60,4,1,yellow);
      for(let i=0;i<15;i++)rect(4+i*4,49,.95,i%2?4:8,.4,brown);break;
    case 'ruler':
      rect(2,24,60,21,3,gold);rect(3,26,58,7,2,yellow);
      for(let i=0;i<10;i++)rect(5+i*5.7,25,2,i%2?7:12,1,brown);break;
    case 'scissors':
      line('M19 41 L51 6 M46 41 L13 6',navy,5);spot(32,27,4,gold);
      for(const x of [17,47]){spot(x,47,13,red);spot(x,47,7,paper);}break;
    case 'stamp':spot(32,17,14,red);rect(24,19,16,23,3,wine);rect(7,35,50,17,5,red);rect(5,48,54,10,3,navy);break;
    case 'sign':rect(27,26,10,38,3,brown);rect(2,10,60,34,4,wood);
      line('M11 27 H50 M42 17 L52 27 42 37',paper,4.5);break;
    case 'note':case 'music':case 'sing':
      line('M20 45 V16 L51 8 V38',violet,6);line('M21 23 L50 15',pink,4);
      oval(13,49,11,8,violet,-.4);oval(44,42,11,8,blue,-.4);break;
    case 'horn':
      fill('M7 29 H24 Q44 27 55 9 V56 Q42 41 22 40 H7Z',gold);line('M55 10 V54 M9 28 V41',orange,6);
      line('M15 39 L19 52 H31 L30 39',navy,4);break;
    case 'drum':
      rect(6,22,52,36,7,red);line('M8 29 L18 52 27 29 37 52 46 29 55 52',yellow,3.3);
      oval(32,23,26,9,orange);oval(32,20,25,8,paper);line('M5 5 L22 21 M58 4 L40 21',brown,4);
      spot(22,21,4,brown);spot(40,21,4,brown);break;
    case 'bell':
      spot(32,54,7,orange);spot(32,11,7,orange);
      fill('M7 51 Q13 45 14 29 C15 3 49 3 50 29 Q51 45 57 51Z',gold);line('M8 51 H56',orange,6);
      line('M22 35 Q22 19 31 19',yellow,5);break;
    case 'mic':
      line('M32 54 V40 M17 59 H47 M11 27 C11 54 53 54 53 27',navy,5);
      rect(19,3,26,38,13,blue);line('M20 14 H30 M20 22 H30 M36 14 H44 M36 22 H44',cyan,3);break;
    case 'mask':
      fill('M4 11 Q32 22 60 11 Q62 51 32 60 Q1 51 4 11Z',violet);
      fill('M4 11 Q18 18 31 17 V59 Q1 51 4 11Z',pink);
      line('M12 26 Q19 21 24 28 M40 28 Q46 21 52 25 M21 39 Q32 51 43 39',paper,4);break;
    case 'balloon':
      line('M34 41 Q39 52 30 62',navy,2.3);oval(32,23,20,22,pink);oval(24,15,5,9,'#ffa6a4',.53);
      fill('M32 40 L26 49 H38Z',red);break;
    case 'kite':
      fill('M32 2 L60 23 32 53 4 23Z',yellow);fill('M32 2 V53 L4 23Z',red);
      line('M32 5 V52 Q48 63 61 57 M5 23 H58',orange,2.4);break;
    case 'gift':
      rect(7,23,50,38,4,red);rect(3,17,58,15,4,pink);rect(27,17,10,44,1,yellow);
      line('M31 17 C7 16 16 -3 31 17 C47 -4 57 16 31 17',gold,5);break;
    case 'toy':
      for(const x of [14,50]){spot(x,17,10,wood);spot(x,17,5,sand);oval(x,54,10,8,brown);}
      oval(32,44,16,18,wood);spot(32,26,19,sand);oval(32,33,9,7,paper);
      for(const x of [24,40])spot(x,24,2.5,navy);spot(32,30,3,navy);break;
    case 'ball':
      spot(32,34,28,red);spot(30,31,25,gold);fill('M16 11 Q44 33 22 59 Q39 64 49 53 Q61 23 40 8 Q29 3 16 11Z',white);
      line('M12 15 Q22 33 58 40',red,4);oval(20,21,5,8,yellow,.6);break;
    case 'puzzle':case 'puzzlepiece':
      fill('M6 15 H24 C13 -4 50 -4 39 15 H56 V31 C33 16 33 55 56 41 V59 H37 C51 39 13 39 25 59 H6Z',name==='puzzle'?violet:azure);
      line('M12 22 V45',name==='puzzle'?lilac:cyan,4);break;
    case 'block':case 'brick':
      rect(3,6,58,56,6,name==='brick'?red:blue);fill('M4 7 L16 1 H62 L52 13 H4Z',name==='brick'?sand:cyan);
      fill('M4 12 H51 V61 H4Z',name==='brick'?orange:azure);rect(10,18,27,5,2,'#ffffff56');break;
    case 'wall':
      for(let r=0;r<4;r++)for(let i=0;i<3;i++){const x=i*21+(r%2?0:-9);rect(Math.max(0,x),5+r*14,x<0?10:20,13,2,(i+r)%2?red:orange);}
      break;
    case 'ladder':
      line('M14 62 V3 M50 62 V3',brown,6);line('M17 12 H47 M17 26 H47 M17 40 H47 M17 54 H47',wood,5);break;
    case 'bridge':
      fill('M0 33 H64 V55 H54 Q48 26 32 43 Q15 26 10 55 H0Z',wood);
      line('M3 34 V16 M19 34 V16 M45 34 V16 M61 34 V16 M3 19 H61',brown,3);line('M1 34 H63',sand,4);break;
    case 'door':
      rect(8,2,48,62,3,brown);rect(14,8,36,56,1,wood);rect(19,14,26,20,3,sand);spot(42,42,3.7,yellow);break;
    case 'window':
      rect(4,4,56,56,4,navy);rect(9,9,46,46,2,cyan);line('M9 9 L30 30 M33 8 L54 29',white,4);
      line('M32 7 V56 M8 32 H56',navy,5);break;
    case 'house':case 'shop':
      rect(9,24,46,38,3,paper);rect(16,33,14,14,3,azure);rect(36,35,13,27,2,brown);
      if(name==='house'){rect(42,6,8,20,1,wood);fill('M0 29 L32 2 64 29Z',red);}
      else {rect(5,8,54,19,4,red);for(let i=0;i<5;i++)rect(4+11*i,12,11,19,5,i%2?white:red);}break;
    case 'castle':case 'tower':
      for(const x of name==='castle'?[4,23,42]:[23]){
        const y=x===23?14:28;rect(x,y,18,63-y,2,blue);rect(x+4,y+4,6,13,2,navy);
        fill('M'+(x-3)+' '+y+' l12 -14 12 14Z',red);
      }rect(26,47,11,16,4,navy);break;
    case 'tent':
      fill('M2 59 L28 10 43 11 62 59Z',orange);fill('M2 59 L28 10 53 59Z',gold);fill('M15 59 L28 28 41 59Z',wine);
      line('M24 3 L30 14 M33 3 L26 14',brown,3);break;
    case 'boat':case 'sail':
      fill('M2 44 H62 L50 59 H13Z',red);line('M30 44 V5',navy,3);fill('M33 5 L58 40 H33Z',paper);
      fill('M26 14 L7 40 H26Z',gold);line('M4 61 H60',blue,3);break;
    case 'train':case 'car':case 'bus':
      rect(3,28,58,24,6,blue);rect(9,name==='car'?16:8,45,29,6,azure);
      for(const x of [14,34])rect(x,20-(name==='car'?0:6),15,12,3,cyan);
      rect(51,38,9,7,2,yellow);wheels();
      if(name==='train'){rect(7,2,16,10,2,navy);rect(53,15,7,19,2,red);}break;
    case 'wheel':case 'gear':
      if(name==='gear')spokes(8,()=>rect(-4,-31,8,13,2,navy));
      spot(32,32,name==='gear'?24:29,navy);spot(32,32,19,azure);
      spokes(6,()=>line('M0 0 V-18',navy,3.3));spot(32,32,8,gold);break;
    case 'rope':
      line('M3 53 C13 33 47 59 51 26 C54 1 10 8 11 30 C12 58 53 28 61 55',brown,8);
      line('M3 52 C13 32 47 58 51 25 C54 0 10 7 11 29 C12 57 53 27 61 54',sand,4);break;
    case 'anchor':
      line('M32 15 V59 M16 25 H48 M7 38 Q10 58 32 59 Q56 54 58 38',navy,6);
      spot(32,11,10,navy);spot(32,11,5,azure);break;
    case 'hammer':case 'tool':case 'wrench':
      line('M10 56 L45 20',name==='wrench'?blue:brown,11);
      if(name==='wrench'){fill('M58 8 L47 20 39 14 49 3 Q26 1 29 21 Q33 39 51 33 Q65 29 58 8Z',navy);spot(11,55,3,cyan);}
      else {line('M23 7 L55 30',navy,15);line('M19 13 L27 2 M48 37 L59 21',blue,6);}break;
    case 'lamp':
      line('M31 33 V59 M16 60 H48',navy,6);fill('M7 38 L18 7 H45 L57 38Z',gold);fill('M7 38 L18 7 H31 L27 38Z',yellow);break;
    case 'battery':
      rect(2,16,56,35,6,navy);rect(56,25,6,17,2,navy);rect(6,20,48,27,3,paper);
      for(let i=0;i<3;i++)if(effect!=='dissolve'||t<.83-i*.22)rect(9+i*15,23,12,21,2,t>.54&&effect==='dissolve'?red:green);break;
    case 'bulb':
      spot(32,25,22,gold);spot(29,22,16,yellow);
      line('M24 28 L31 40 39 28',orange,3);rect(22,43,21,15,4,navy);line('M23 49 H41 M27 60 H38',blue,3);break;
    case 'magnet':
      line('M13 12 V36 C13 62 51 62 51 36 V12',red,17);rect(4,4,18,15,2,navy);rect(42,4,18,15,2,navy);break;
    case 'chain':
      line('M16 32 C-3 47 17 68 31 50 L41 38 Q46 30 37 24 M47 33 C68 12 44 -4 32 13 L22 25 Q15 36 26 43 M24 40 L40 24',navy,6);break;
    case 'spring':
      line('M13 7 C88 3 21 30 13 20 C5 7 81 9 45 28 C1 49 -2 20 38 26 C86 34 8 58 12 41 C19 29 86 45 25 58',blue,4);break;
    case 'box':case 'chest':case 'suitcase':case 'bag':
      if(name==='suitcase'||name==='bag')line('M19 25 V10 H45 V25',brown,6);
      rect(5,18,54,43,7,brown);rect(8,16,50,39,5,wood);
      if(name==='chest'){rect(3,13,58,22,9,orange);rect(3,30,58,6,1,brown);rect(26,29,12,13,2,gold);}
      if(name==='box'){rect(2,13,60,13,3,sand);rect(26,13,11,46,1,gold);}
      if(name==='suitcase'||name==='bag'){line('M16 17 V56 M47 17 V56',sand,5);rect(23,30,17,11,2,paper);}break;
    case 'basket':
      line('M13 41 C10 0 54 0 51 41',brown,5);fill('M3 28 H61 L53 59 H12Z',wood);
      line('M19 35 L23 54 M32 35 V54 M45 35 L41 54 M8 42 H56 M6 29 H58',sand,4);break;
    case 'jar':case 'bottle':case 'flask':case 'testtube':
      if(name==='testtube'){rect(20,5,24,56,11,azure);rect(24,12,16,45,7,cyan);rect(24,36,16,21,7,pink);line('M18 6 H46',blue,5);}
      else if(name==='flask'){fill('M23 4 H41 V25 L59 57 Q60 61 56 61 H9 Q5 60 7 54 L23 25Z',blue);
        fill('M10 56 L21 35 H44 L54 56Z',cyan);line('M20 5 H44',violet,5);spot(28,45,4,white);}
      else {rect(name==='jar'?11:16,19,name==='jar'?42:32,43,9,azure);rect(22,6,20,20,4,azure);
        rect(19,7,26,8,3,navy);rect(20,35,24,23,6,blue);line('M23 29 V42',cyan,4);}break;
    case 'cup':
      line('M43 26 C69 21 62 50 43 47',orange,6);rect(7,19,41,41,10,gold);oval(27.5,20,20.5,5,brown);line('M16 30 V47',yellow,4);break;
    case 'bucket':case 'flowerpot':case 'pot':
      if(name==='bucket')line('M10 26 C8 -1 56 -1 54 26',navy,4);
      fill('M9 25 H55 L49 60 H15Z',name==='bucket'?blue:wood);
      rect(5,20,54,11,3,name==='bucket'?azure:orange);oval(32,22,26,4,name==='bucket'?navy:brown);break;
    case 'bowl':case 'plate':
      if(name==='bowl'){fill('M3 31 Q5 61 32 61 Q59 61 61 31Z',blue);oval(32,32,29,8,cyan);oval(32,33,23,5,white);}
      else {oval(32,52,31,10,blue);oval(32,49,30,9,white);oval(32,49,23,5,cyan);}break;
    case 'cake':
      rect(6,27,52,33,5,pink);rect(6,39,52,7,1,paper);rect(4,20,56,14,6,white);
      for(const x of [16,32,48])spot(x,21,6,red);line('M32 17 V8',blue,4);oval(32,6,3,5,gold);break;
    case 'bread':
      rect(4,21,56,36,17,wood);rect(4,16,56,35,17,gold);line('M17 22 L23 31 M29 20 L35 29 M41 21 L47 30',brown,4);break;
    case 'honey':
      rect(10,17,44,44,11,orange);rect(8,11,48,12,3,brown);rect(14,30,36,19,3,paper);
      fill('M12 20 H51 Q52 40 45 38 Q42 37 41 29 H33 Q33 49 24 43 Q21 34 21 29 H12Z',gold);break;
    case 'fish':
      fill('M40 34 L62 14 V54Z',red);oval(27,34,24,17,orange);
      fill('M20 20 L36 9 39 22 M26 32 L39 26 Q39 47 26 40Z',gold);spot(14,31,4,navy);break;
    case 'feather':
      fill('M11 51 Q7 18 57 3 Q57 21 41 29 H48 Q40 49 11 51Z',violet);
      fill('M11 51 Q7 18 57 3Z',lilac);line('M5 60 L45 16',navy,3);break;
    case 'shell':fill('M31 61 Q-4 40 3 25 Q5 13 16 17 Q31 -10 47 17 Q61 11 61 31 Q57 51 31 61Z',pink);
      line('M30 55 L15 23 M32 53 V16 M36 54 L48 25',paper,3);break;

    case 'umbrella':
      line('M32 5 V51 Q31 64 21 55',navy,4);
      fill('M1 32 Q5 3 32 5 Q61 5 63 32 Q52 26 43 32 Q32 26 21 32 Q12 26 1 32Z',red);
      fill('M20 32 Q21 10 32 5 Q44 15 44 32 Q31 26 20 32Z',gold);break;
    case 'hat':
      rect(13,14,38,34,10,navy);rect(13,32,38,9,1,red);oval(32,48,31,7,navy);break;
    case 'glasses':
      line('M1 24 H60 M26 31 Q32 25 38 31',navy,4);
      for(const x of [17,47]){spot(x,34,14,navy);spot(x,34,10,cyan);line('M12 30 L18 36',white,2);}break;
    case 'bench':case 'chair':case 'bed':case 'table':
      if(name==='chair'||name==='bench')rect(6,7,52,22,3,sand);
      if(name==='bed'){rect(4,14,6,44,3,brown);rect(6,28,55,22,4,azure);rect(6,24,19,10,4,paper);}
      for(const x of [9,49])rect(x,35,6,28,2,brown);
      rect(2,name==='bed'?44:36,60,9,3,wood);rect(2,name==='bed'?42:34,60,6,3,sand);
      if(name==='chair'||name==='bench')line('M11 23 V36 M53 23 V36',brown,4);break;
    case 'mirror':
      oval(31,27,22,25,gold);oval(31,27,18,21,cyan);
      line('M20 27 L30 13 M24 37 L39 16',white,4);line('M31 50 V60 M21 60 H42',orange,5);break;
    case 'scale':
      line('M32 7 V57 M19 59 H45 M9 16 H55',navy,4.5);spot(32,15,5,gold);
      for(const x of [12,52]){c.save();c.translate(x,16);line('M-10 23 L0 0 10 23',wood,2);
        fill('M-12 22 H12 Q10 33 0 33 Q-9 33 -12 22Z',gold);c.restore();}break;
    case 'crack':line('M38 1 L23 24 40 31 25 61',navy,5);break;
    case 'ticket':
      fill('M4 15 H60 V24 Q47 33 60 41 V50 H4 V40 Q17 32 4 24Z',pink);
      line('M44 18 V23 M44 29 V35 M44 42 V47',white,3);star(c,28,32,13,yellow);break;
    case 'candle':
      oval(32,60,24,3,wood);rect(21,23,22,37,4,orange);rect(22,22,17,36,4,yellow);
      line('M32 23 V15',navy,2);fill('M34 1 Q16 20 33 20 Q44 18 34 1Z',orange);oval(32,14,3,6,yellow);break;
    case 'tag':
      fill('M3 38 L33 8 57 7 57 31 28 61Z',gold);spot(46,18,6,paper);line('M46 18 Q49 2 62 3',brown,3);break;
    case 'watercan':
      line('M21 33 Q-1 7 7 45 Q14 56 24 48',teal,5);
      fill('M38 39 L60 19 48 47 36 52Z',green);rect(13,25,32,33,5,green);rect(11,23,36,8,3,mint);
      line('M52 16 L62 24',teal,5);break;
    case 'torch':
      line('M10 54 L39 25',navy,15);fill('M22 25 L35 37 55 23 37 5Z',blue);
      line('M36 6 L55 24',gold,7);spot(24,40,3,orange);break;
    case 'speaker':
      fill('M5 24 H20 L40 9 V55 L20 41 H5Z',blue);rect(4,23,16,19,3,navy);
      line('M46 22 Q55 32 46 42 M53 13 Q68 32 53 51',violet,3.5);break;
    case 'camera':
      rect(17,8,26,15,4,navy);rect(3,15,58,41,6,navy);rect(4,17,56,11,2,blue);
      spot(32,36,16,paper);spot(32,36,12,azure);spot(32,36,8,navy);spot(35,32,3,white);spot(51,22,3,gold);break;
    case 'phone':case 'tablet':case 'screen':
      if(name==='screen'){line('M32 47 V60 M18 61 H46',navy,4);rect(2,8,60,44,5,navy);rect(6,12,52,34,2,azure);line('M11 32 L26 17 M23 39 L43 19',cyan,3);}
      else {rect(13,1,38,62,7,navy);rect(17,7,30,44,3,azure);rect(20,14,19,9,3,paper);
        rect(25,28,18,9,3,cyan);spot(32,56,3,white);}break;
    case 'ring':
      spot(32,40,21,orange);spot(32,40,17,gold);spot(32,40,13,paper);
      fill('M16 12 L24 3 H40 L48 12 32 27Z',azure);fill('M24 3 H40 L32 27Z',cyan);break;
    case 'paperplane':
      fill('M1 30 L63 6 39 59 29 39Z',white);fill('M20 35 L63 6 30 39 22 55Z',blue);fill('M30 39 L39 59 63 6Z',cyan);break;
    case 'arrow':line('M5 32 H56 M40 15 L57 32 40 49',red,8);break;
    case 'footprint':
      for(const [x,y] of [[19,37],[45,21]]){oval(x,y,8,11,brown,.18);for(const d of [-1,0,1])oval(x+d*7,y-12-Math.abs(d)*-2,3.3,4,brown,d*.36);}break;
    case 'paint':
      oval(33,33,29,24,sand,-.38);spot(39,40,8,paper);spot(17,25,6,red);spot(32,17,6,blue);spot(48,24,6,green);spot(18,43,6,gold);break;
    case 'ribbon':
      fill('M22 27 L11 61 23 56 29 63 35 33 46 63 50 55 61 59 43 25Z',red);
      fill('M29 21 Q-2 -4 6 31 Q14 41 30 29 Q61 50 59 16 Q55 4 30 21Z',pink);spot(32,25,9,gold);break;
    case 'target':
      for(const [r,col] of [[29,red],[22,white],[15,red],[8,white],[4,red]])spot(32,32,r,col);break;
    case 'fence':
      rect(1,27,62,8,2,brown);rect(1,43,62,8,2,brown);
      for(const x of [6,26,46]){rect(x,15,12,46,2,wood);fill('M'+x+' 15 l6 -8 6 8Z',sand);}break;
    case 'net':
      c.save();c.beginPath();c.arc(33,23,20,0,Math.PI*2);c.clip();
      for(let i=-20;i<81;i+=10){line('M'+i+' 0 l45 45 M'+i+' 0 l-45 45',azure,2);}c.restore();
      c.beginPath();c.arc(33,23,20,0,Math.PI*2);c.lineWidth=4;c.strokeStyle=navy;c.stroke();line('M20 40 L5 60',brown,6);break;
    case 'floor':
      rect(1,53,62,11,2,wood);line('M2 54 H62',sand,5);break;
    case 'barrel':
      rect(9,9,46,50,8,wood);oval(32,9,21,6,brown);
      line('M11 19 H53 M11 48 H53',navy,5);line('M22 25 V41 M43 25 V41',sand,3);break;
    case 'broom':
      line('M49 3 L27 40',brown,5);fill('M20 31 L37 39 33 61 3 52Z',gold);
      line('M19 32 L37 39',red,6);line('M16 45 L12 54 M24 46 L21 56',orange,3);break;
    case 'tissue':
      fill('M7 14 L20 19 38 5 59 14 51 47 36 57 8 50Z',white);
      fill('M7 14 L20 19 17 47 36 57 8 50Z',cyan);break;
    case 'podium':
      rect(11,26,42,35,4,brown);rect(5,21,54,10,3,wood);rect(16,35,32,18,2,sand);
      line('M39 20 Q38 4 24 8',navy,3);spot(22,8,4,navy);break;
    default: throw Error('Missing illustration: '+name);
  }
}
