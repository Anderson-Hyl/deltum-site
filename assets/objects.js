// A miniature print studio. All artwork is drawn here in a 760 × 680 space.
const art = document.querySelector('#object');
const c = art.getContext('2d');
const tau = Math.PI * 2;
const ink = '#191916';
const paper = '#f8f4e9';
const orange = '#f14920';
let seed;
function rand() {
  seed = seed * 16807 % 2147483647;
  return seed / 2147483647;
}
function oval(x,y,r,h,color,stroke,width = 1) {
  c.beginPath();
  c.ellipse(x,y,r,h,0,0,tau);
  if (color) { c.fillStyle = color; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
}
function path(pts,fill,stroke,width = 1) {
  c.beginPath();
  for(let i=0;i<pts.length;i+=2) c.lineTo(pts[i],pts[i+1]);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
}
function rect(x,y,w,h,color) {
  c.fillStyle = color;
  c.fillRect(x,y,w,h);
}
function gradient(g, colors) {
  colors.forEach((color,i) => g.addColorStop(i/(colors.length-1),color));
  return g;
}
function vertical(y,end,colors) {
  return gradient(c.createLinearGradient(0,y,0,end),colors);
}
function shadow(x,y,r,h,strength) {
  c.save();
  c.translate(x,y);
  c.scale(r,h);
  const g = c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,'rgba(38,22,8,'+strength+')');
  g.addColorStop(.76,'rgba(51,31,12,'+strength*.5+')');
  g.addColorStop(1,'rgba(51,31,12,0)');
  rect(-1,-1,2,2,g);
  c.restore();
}
function grain(x,y,w,h,count) {
  for(let i=0;i<count;i++){
    rect(x+w*rand(),y+h*rand(),rand()*2+.5,rand()*1.5+.4,rand()<.5?'#fff8cf30':'#271b1128');
  }
}
function sky() {
  seed = 120;
  const x=421, y=263, r=210;
  c.save();
  oval(x,y,r,r,vertical(54,468,['#ff3920','#ff5a24','#ff982f']));
  c.clip();
  grain(211,53,420,420,36000);
  for(let i=0;i<38;i++) {
    const start=rand()*420+211;
    rect(start,140+rand()*260,10+rand()*92,rand()*1.6,'#ffe9b671');
  }
  // Distant silhouettes recede into the sun.
  for(let band=0;band<3;band++){
    for(let a=210;a<632;) {
      const w=rand()*21+5, h=65+rand()*93-band*25;
      rect(a,423-h,w,h+60,['#c22f164f','#96231c63','#91352199'][band]);
      a+=w+rand()*5;
    }
  }
  c.restore();
  for(const [a,b,s] of [[153,228,.8],[194,191,1],[212,214,.6],[579,134,.66],[612,116,1],[645,137,.55]]) {
    c.save();
    c.translate(a,b);
    c.rotate(-.25);
    c.scale(s,s);
    path([-16,-6,-6,-5,0,-1,8,-6,17,-6,6,-3,0,3,-7,-2],ink);
    c.restore();
  }
}
function record() {
  seed=2;
  shadow(371,504,380,166,.37);
  shadow(381,490,346,150,.6);
  oval(380,477,335,145,'#141414');
  oval(380,473,335,145,'#494743');
  oval(380,470,335,145,'#101010');
  c.save();
  c.translate(380,470);
  c.scale(1,145/335);
  const sheen = c.createConicGradient(.28,0,0);
  ['#0e0f10','#282728','#696969','#202020','#070708','#181819','#454440','#090a0b','#252423','#0b0b0c','#63615e','#141414','#0e0f10'].forEach((color,i)=>sheen.addColorStop(i/12,color));
  oval(0,0,333,333,sheen);
  for(let r=330;r>126;r-=1.78) {
    oval(0,0,r,r,null,rand()>.48?'#fff9d53f':'#030304d1',rand()*.64+.43);
  }
  for(const r of [328,297,250,197,152]) oval(0,0,r,r,null,'#0009',3);
  oval(0,0,135,135,orange,ink,4);
  oval(0,0,113,113,null,'#ffc294');
  oval(0,0,104,104,null,'#171614');
  c.restore();
  // The light on the record follows the grooves.
  for(let i=0;i<1150;i++) {
    const a=rand()*Math.PI, r=136+rand()*190;
    c.beginPath();
    c.ellipse(380,470,r,r*.433,0,a,a+rand()*.05);
    c.lineWidth=rand()*1.6+.2;
    c.strokeStyle=rand()>.6?'#ff7a384f':'#ffd8af33';
    c.stroke();
  }
}
// A block projects onto two sloping faces. The same seed preserves its
// windows and crown as the melody brings it up through the grooves.
function tower(x,y,w,h,style) {
  const d=w*.38, top=y-h;
  const [left,right,roof,glass] = [
    ['#f1ddba','#262527','#fff6db','#292625'],
    ['#242427','#111217','#87867b','#ffeacc'],
    ['#ed5025','#8a2d1f','#ffad61','#3e211a'],
    ['#bbb7a9','#3d3c3b','#fff1d2','#131417'],
    ['#393a3e','#141417','#b8ad96','#f9ad71']
  ][style];
  path([x-w,y-d,x,y,x,top,x-w,top-d],left);
  path([x+w,y-d,x,y,x,top,x+w,top-d],right);
  const pitch=style===1?4.3:5.7;
  for(const side of [-1,1]) {
    c.save();
    c.transform(side,-.38,0,1,x,top);
    for(let a=2;a<w-2;a+=pitch) {
      if(style===3 || style===4) {
        rect(a,3,2,h-4,side===-1?glass:'#0009');
        if (rand()<.42) rect(a,3,1,h-5,'#ffce8b61');
      } else {
        for(let b=4;b<h-3;b+=6){
          const on=rand();
          rect(a,b,Math.min(w-a-1,pitch*.56),3.25,side===-1?(on<.18?'#ab785e':glass):(on<.29?'#ffb062':'#08080cba'));
        }
      }
    }
    if(h>95) {
      rect(0,h*.27,w,2,'#0b0b0b77');
      rect(0,h*.28,w,1,'#fffadc99');
    }
    c.restore();
  }
  path([x-w,top-d,x,top,x+w,top-d,x,top-2*d],roof);
  if(w>12) {
    rect(x-w*.45,top-d-4,w*.6,5,'#343131');
    rect(x-w*.45,top-d-5,w*.6,1.5,paper);
  }
  if(h>162) {
    path([x,top-d,x,top-d-34],null,ink,1.5);
    rect(x-1.5,top-d-36,3,3,orange);
  }
}
const notes = [7,12,16,9,14,19,21,24,16,7,14,19,12,7,9,4];
const blocks=[];
for(let j=-5;j<=5;j++) {
  for(let i=-5;i<=5;i++) {
    const x = 380 + (i-j)*34;
    const y = 473 + (i+j)*13;
    if(((x-380)/266)**2+((y-473)/91)**2>1) continue;
    seed=1123+(i+8)*207+(j+8)*3571;
    rand();
    const column = i-j+7;
    const w=13+rand()*18;
    const h=(notes[column]*11+15)*(1-Math.abs(y-454)/144)*(.65+.47*rand());
    blocks.push({x,y,w,h,style:Math.floor(rand()*5),column,seed});
  }
}
blocks.sort((a,b)=>a.y-b.y);
let base;
function drawCity(position=notes.length) {
  if (!base) {
    sky();
    record();
    base=document.createElement('canvas');
    base.width=art.width;
    base.height=art.height;
    base.getContext('2d').drawImage(art,0,0);
  }
  c.clearRect(0,0,760,680);
  c.drawImage(base,0,0,760,680);
  for (const block of blocks) {
    const amount = Math.min(1,Math.max(0,position-block.column));
    seed=block.seed;
    tower(block.x,block.y,block.w,6+(block.h-6)*(1-(1-amount)**3),block.style);
  }
}

function printLabel(text,x,y,size,color,font='Helvetica, Arial, sans-serif') {
  c.font='600 '+size+'px '+font;
  c.fillStyle=color;
  c.textAlign='center';
  c.fillText(text,x,y);
}
function drawClock(value) {
  c.clearRect(0,0,760,680);
  seed=214;
  shadow(370,360,346,320,.55);
  c.save();
  c.translate(380,332);
  const metal=gradient(c.createConicGradient(1.03,0,0),
    ['#777367','#fffdf2','#a9a793','#252520','#dfdbcd','#656460','#fffefa','#88867e','#f6f2de','#363530','#fdfdf9','#777367']);
  rect(266,-35,35,70,vertical(-35,35,['#333','#ddd','#555','#232323']));
  for(let x=278;x<300;x+=3) rect(x,-35,1.5,70,'#0e0e0e9a');
  oval(0,5,285,285,ink);
  oval(0,0,285,285,metal,ink,2);
  oval(0,0,275,275,'#24241e',paper,1.5);
  oval(0,0,266,266,paper,metal,6);
  const night=value<12 || value>=36;
  oval(0,0,214,214,vertical(-214,214,night ? ['#070f39','#163aa5','#7297fd']:['#1447da','#65bcff','#ffd8a7']),ink,3);
  c.save();
  c.clip();
  grain(-214,-214,428,428,14500);
  for(let i=0;i<128;i++) {
    const x=rand()*430-215,y=rand()*390-195,r=rand()**4*2+.5;
    oval(x,y,r,r,paper);
    if(r>1.9) {
      rect(x-5,y-.5,10,1,paper);
      rect(x-.5,y-5,1,10,paper);
    }
  }
  c.rotate((value-24)/48*tau);
  oval(0,0,148,148,null,'#ffffff73');
  oval(0,-148,35,35,'#ff9520','#ffce70',2);
  oval(0,148,31,31,paper);
  oval(-10,139,27,27,'#1a3590');
  c.restore();
  for(let k=0;k<120;k++){
    c.save();
    c.rotate(tau*k/120);
    rect(-1,-259,k%10?1.5:3,k%10?8:17,ink);
    c.restore();
  }
  for(let k=1;k<=12;k++) {
    printLabel(k,Math.sin(k*tau/12)*230,8-Math.cos(k*tau/12)*230,19,ink);
  }
  printLabel('TOKYO',0,-65,19,paper,'monospace');
  function hand(angle,length,w,fill) {
    c.save();
    c.rotate(angle);
    path([-w,27,-w,-length+19,0,-length,w,-length+19,w,27,-w,27],fill,ink,2);
    c.restore();
  }
  hand(value/24*tau,124,10,'#f4e7c4');
  hand(value/2*tau,192,6,paper);
  oval(0,0,16,16,ink);
  oval(0,0,9,9,orange);
  c.restore();
}

function drawDinner(count) {
  c.clearRect(0,0,760,680);
  seed=231;
  shadow(365,352,345,322,.4);
  c.save();
  c.translate(380,330);
  const china=vertical(-280,280,['#fffff7','#eeeadd','#fffcf3','#cdc9bc']);
  oval(0,4,282,282,'#bbb6a4');
  oval(0,0,282,282,china,'#fcfbf3',3);
  for(const r of [270,265,215,211]) oval(0,0,r,r,null,'#1c5f48',r===265?4:1.7);
  for(let i=0;i<48;i++) {
    c.rotate(tau/48);
    path([-6,-238,0,-248,6,-238,0,-229],'#17513e');
    oval(0,-239,2.5,2.5,'#fcf4dc');
  }
  oval(0,0,204,204,vertical(-202,202,['#aaa393','#eee9d9','#fffef9']));
  // One slice for each guest, with a cap on the number of visible cuts.
  const pieces=Math.min(12,Math.max(1,count));
  for(let i=0;i<pieces;i++) {
    c.save();
    c.rotate(-.35+i*tau/pieces);
    const arc=tau/pieces;
    if(i===0 && pieces>1) c.translate(21*Math.cos(arc/2),21*Math.sin(arc/2));
    c.beginPath();
    c.moveTo(0,0);
    c.arc(0,0,181,0,arc);
    c.closePath();
    c.fillStyle='#542516';
    c.shadowColor='#49290fcc';
    c.shadowBlur=14;
    c.shadowOffsetY=6;
    c.fill();
    c.shadowColor='transparent';
    c.clip();
    c.rotate(.35-i*tau/pieces);
    seed=191307;
    oval(0,0,179,179,'#da772c');
    oval(0,0,170,170,'#efa447');
    for(let n=0;n<290;n++) {
      const a=rand()*tau;
      oval(Math.sin(a)*168,Math.cos(a)*168,rand()*9+1,rand()*7+1,['#ffb949','#984119','#61281c','#ed8c31'][n%4]);
    }
    oval(0,0,154,154,'#c73010');
    for(let n=0;n<120;n++) {
      const a=rand()*tau, r=rand()**.5*133;
      oval(Math.sin(a)*r,Math.cos(a)*r,rand()*17+10,rand()*17+12,['#ff9323','#f7cb65','#ffdc8e','#f95522'][n%4]);
    }
    for(const [x,y] of [[0,0],[18,86],[-80,70],[-63,-70],[50,-70],[119,12],[-95,-15],[85,72],[-27,127],[0,-120]]){
      oval(x,y,27,27,'#ee4b1d','#b32b12',3);
      oval(x,y,19,20,'#d92b12','#ff8535',2);
      for(let j=0;j<14;j++){
        const a=rand()*tau;
        oval(x+15*Math.sin(a),y+15*Math.cos(a),1.8,2.5,'#ffc05c');
      }
    }
    for(const [x,y] of [[-110,33],[34,32],[68,-98],[-22,-79],[78,84],[-42,96],[-105,-57],[113,-27]]) {
      c.save();
      c.translate(x,y);
      c.rotate(rand()*tau);
      path([0,0,-13,-13,-12,-29,0,-46,12,-31,13,-16],'#145136');
      path([0,0,0,-46,12,-31,13,-16],'#527828');
      path([0,2,0,-43],null,'#95ae4c',1.7);
      c.restore();
    }
    if(i===0) {
      // Reuse the stippling across all slices.
      texture=document.createElement('canvas');
      texture.width=texture.height=360;
      const t=texture.getContext('2d');
      for(let k=0;k<16000;k++) {
        t.fillStyle=rand()<.5?'#fff2ba49':'#58120742';
        t.fillRect(rand()*360,rand()*360,rand()*3,rand()*3);
      }
    }
    c.drawImage(texture,-180,-180);
    c.rotate(-.35+i*tau/pieces);
    if(pieces>1) {
      path([0,0,180,0],null,'#471b13',6);
      path([0,0,180*Math.cos(arc),180*Math.sin(arc)],null,'#471b13',6);
    }
    c.restore();
  }
  c.restore();
}
let texture;
