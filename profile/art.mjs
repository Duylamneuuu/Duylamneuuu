import {Grid,random,motion,place,group,txt,box,svg,glimmer,xml} from './pixels.mjs';

const layer=()=>new Grid(160,46);
function sparks(coords,colour){
  const a=layer(),b=layer();
  coords.forEach(([x,y,s],i)=>(i%2?a:b).star(x,y,colour,s));
  return motion(a.svg(),'shine 3s steps(4) infinite')+motion(b.svg(),'shine 3s steps(4) -1.5s infinite');
}
function sushi(){
  const g=layer(),d=layer(),ink='#30162d',gold='#ffcb73',salmon='#fc694a';
  g.gradient([[0,'#471931'],[27,'#d25344'],[46,'#ff9b59']]);
  for(let x=0;x<160;x+=10){g.r(x,0,1,31,'#7d2d40');g.r(x+3,19,4,9,'#c45043')}
  g.r(0,26,160,3,'#682037');g.r(0,27,160,1,'#fc8662');
  g.r(0,0,160,3,ink);
  for(let i=0;i<7;i++){
    let x=i*24-3,h=10-Math.min(5,2*(3-Math.abs(i-3)));
    g.r(x,0,23,h,'#7a1c3c');g.r(x+1,0,20,h-1,'#b92b45');g.r(x+1,h-2,20,1,'#f76452');g.r(x+2,0,2,h-2,'#cb4047');
    g.r(x+8,h-5,6,1,'#ffa56a');g.r(x+10,h-6,2,3,'#ffa56a');
  }
  for(let x of [13,147]){
    g.r(x-2,0,4,29,ink);g.r(x-3,6,7,4,ink);
    g.oval(x,16,7,9,ink);g.oval(x,16,6,8,'#f54238');g.oval(x,16,4,8,'#ff8549');
    for(let y=11;y<23;y+=3)g.r(x-6,y,13,1,'#bd3342');
    g.r(x-3,24,7,2,ink);d.r(x-2,10,2,13,'#ffcb62');d.r(x,10,1,13,'#fff6ad');
  }
  g.r(0,29,160,17,ink);g.r(0,30,160,10,'#e8774e');g.r(0,31,160,7,'#923540');
  g.r(0,40,160,1,'#ffc17b');g.r(0,43,160,3,'#60203a');
  for(let x=-2;x<166;x+=12){g.line(x,38,x+3,31,'#632439');g.r(x+3,44,3,1,'#b04447')}
  const dish=layer();
  dish.oval(79,36,39,3,'#582039');dish.oval(79,33,38,4,ink);
  dish.oval(79,32,38,4,'#ff8848');dish.oval(79,31,38,4,'#fff1b8');dish.oval(79,30,35,3,'#ca6053');
  for(let xx of [90,101]){
    let y=xx===90?14:18;
    dish.r(xx-7,y+1,15,11,ink);dish.oval(xx,y+12,7,2,ink);
    dish.r(xx-6,y,12,12,'#163343');dish.r(xx-5,y+3,2,9,'#377064');
    dish.oval(xx,y,7,4,ink);dish.oval(xx,y,6,3,'#fff9d5');dish.oval(xx,y,4,2,'#ff9144');
    dish.r(xx-2,y,4,2,'#f14346');dish.r(xx+2,y-1,2,2,'#85c747');
    dish.r(xx-5,y-1,2,2,'#ffffff');
  }
  dish.stamp(53,16,`
......kkkkkkkkkkkkkk.....
....kkppppppppppppppkk...
...kppwwwppwwpppwwppprk..
..kpwwpwwppwwwppwwwprrrk.
.kppprppwwprpwwprpwwrrrk.
.kppprrrpwwrrpwwrrrwwrrk.
krrrddddrppddrppddrrdddk.
kddddkkkddddddddddkkkkk..
.kkkwwwwkkkkkkkkkkwwwwk..
..kwwwwwwwwwwwwwwwwwwwwk.
..kwvwvwwvwwwwvwwwvwwvwk.
..kvvwwwwwwvwwwwwvwwvvvk.
...kvvvvvvvvvvvvvvvvvvk..
....kkkkkkkkkkkkkkkkkk...`,{p:'#ff986c',w:'#fff7d9',k:ink,v:'#ffc793',r:salmon,d:'#c6333e'});
  dish.r(59,25,2,2,ink);dish.r(70,25,2,2,ink);dish.r(63,27,4,1,ink);
  dish.r(56,27,2,1,'#ff8e78');dish.r(73,27,2,1,'#ff8e78');
  return g.svg()+motion(d.svg(),'shine 4s steps(4) infinite')+
    motion(dish.svg(),'serve 12s steps(16) infinite')+
    sparks([[35,17,2],[42,22,0],[121,12,1],[128,24,2],[31,24,0],[113,18,0]],'#ffe086');
}
function sprite(){
  const g=layer(),rings=layer(),robot=layer(),ink='#141438';
  g.gradient([[0,'#171845'],[30,'#4355a2'],[46,'#172353']]);
  for(let x=0;x<160;x+=8)g.r(x,0,1,30,'#34346c');
  for(let y=4;y<30;y+=8)g.r(0,y,160,1,'#383e79');
  for(let x=-110;x<275;x+=17)g.line(80+Math.round((x-80)*.42),29,x,46,'#4274b1');
  for(let y of [29,31,34,39,45])g.r(0,y,160,1,'#536dc4');
  for(let x of [11,140])for(let y of [7,35]){
    const u=x===11?0:7;
    g.r(x,y,8,1,'#60b8e0');g.r(x+u,y===7?y:y-4,1,5,'#60b8e0');
  }
  for(let [y,w,h,c] of [[38,30,6,ink],[36,30,6,'#226aa4'],[35,30,6,'#6bfaff'],[35,27,5,'#162f69'],[35,22,4,'#23518a'],[35,13,2,ink]])g.oval(80,y,w,h,c);
  for(let i=0;i<30;i++){
    let y=Math.floor(6*Math.sqrt(1-((30-i)/30)**2));
    for(let [x,k] of [[42+i,1],[118-i,-1]]){
      if(i<23)rings.r(x,21-y,1,1,'#3ad6f3');
      if(i<19)rings.r(x,21+y,1,2,'#b8ffff');
    }
  }
  rings.stamp(57,23,'a..... aaa... aaaaa. aaaaaa aaaa.. aa....',{a:'#c9ffff'});
  rings.stamp(97,12,'.....a ...aaa .aaaaa aaaaaa ..aaaa ....aa',{a:'#73edff'});
  // A separate little floating robot, drawn at three angles.
  const frames=[];
  for(let t of [-1,0,1]){
    let r=layer();
    r.stamp(70,7,`
.........kk.........
........kcck........
.........kk.........
.....kkkkkkkkkk.....
...kkhwwwwwwwwbkk...
..khwwwwwwwwwwwbbk..
..khwwwwwwwwwwwbbk..
.khwwwwwwwwwwwwbbbk.
kbbwwwwwwwwwwwwbbbdk
kbbwwwwwwwwwwwwbbbdk
kbbwwwwwwwwwwwwbbbdk
.kbbbbbbbbbbbbbbbkk.
..kddddddddddddddk..
...kkkkkkkkkkkkkk...
......kbbbbbbk......
.....khhwwwbbbk.....
.....khwkhhkbbk.....
.....khwkcakbbk.....
.....kbwkkkkbdk.....
......kbbbbbdk......
.......kkkkkk.......
......kbbkkbbk......
......kddkkddk......
.......kk..kk.......`,{k:ink,w:'#d4faff',c:'#6bfff0',b:'#749fe1',d:'#5254ac',h:'#ffffff',a:'#00beea'});
    let x=73+2*t;
    r.r(x,14,14,5,ink);r.r(x+1,13,12,7,ink);
    r.r(x+3+t,15,2,3,'#71fff6');r.r(x+9+t,15,2,3,'#71fff6');
    r.r(x+3+t,15,2,1,'#fffdeb');r.r(x+9+t,15,2,1,'#fffdeb');
    r.r(79,5,2,3,'#76fff6');r.r(79,6,2,1,'#ffffff');
    for(let i of [69,86]){let k=i+t;r.r(k,22,5,5,ink);r.r(k+1,22,3,5,'#6579cb');r.r(k+1,22,3,3,'#e4fcff');r.r(k+1,27,3,1,ink)}
    frames.push(group(r.svg(),'class="pose'+(t+1)+'"'));
  }
  return g.svg()+motion(rings.svg(),'shine 3s steps(4) -1s infinite')+motion(frames.join(''),'floaty 3s steps(2) infinite')+
   sparks([[29,13,1],[53,8,2],[130,27,1],[107,11,1],[64,19,1],[39,29,0],[99,31,1],[123,8,0],[33,23,0]],'#b3feff');
}
function marstreak(){
  const g=layer(), light=layer(), fire=layer(), ash=layer(), rng=random(533);
  const ink='#211537',shadow='#381e49',sun='#ff9a48';
  g.gradient([[0,'#221b51'],[11,'#563577'],[23,'#c64e76'],[32,'#ff8d61'],[46,'#6c3055']]);
  for(let i=0;i<62;i++)g.dot(rng(160),rng(18),['#df92be','#9e6cbd','#ffdbaa'][rng(3)]);
  g.oval(30,10,5,5,'#ffdd9c');g.oval(32,8,4,4,'#533476');
  for(let i=0;i<12;i++)g.r(rng(160),15+rng(10),rng(15)+3,1,'#ea727e');
  for(let x=0;x<160;x++){
    const m=Math.min(...[0,41,100,141].map(px=>Math.round(Math.abs(x-px)*.59)));
    const y=14+Math.min(m,15)+Math.floor(Math.sin(x*.56)*1.1);
    g.r(x,y,1,32-y,'#723965');
    if(x>=41&&x<64||x>=100&&x<119)g.r(x,y,1,1,'#eb7978');
  }
  function pine(x,y,h,col){
    g.r(x-1,y-h,2,h,col);
    for(let i=1;i<h-2;i++){
      const w=Math.floor((i+(i%Math.ceil(h/4))*2)/5);
      g.r(x-w,y-h+i,w*2+1,1,col);
    }
  }
  for(let x=0;x<160;x+=5)pine(x,32,rng(10)+6,'#4a275b');
  for(let [x,h] of [[1,27],[12,32],[21,20],[49,14],[117,15],[150,31],[157,23],[138,20]])pine(x,34,h,ink);
  g.r(0,31,160,15,shadow);g.r(0,31,160,2,'#512448');
  for(let [w,h,c] of [[55,8,'#5d264b'],[41,6,'#913949'],[31,4,'#c65042'],[21,3,'#f67939']])g.oval(80,36,w,h,c);
  for(let i=0;i<68;i++)g.r(rng(160),33+rng(13),1+rng(4),1,i%2?shadow:'#974048');
  // Tent with an open flap facing the fire.
  for(let i=0;i<16;i++){
    const w=Math.round(i*.78);
    g.r(117-w,20+i,17+w*2,1,ink);
    if(i>0&&i<15){
      g.r(118-w,20+i,14,1,'#9e3954');
      g.r(118-w,20+i,2,1,'#d05256');
      g.r(132-w,20+i,2*w+1,1,'#fa7846');
      g.r(132-w,20+i,2,1,'#ffc86b');
      if(i>4)g.r(132-w+3,20+i,2*w-5,1,'#67213b');
    }
  }
  g.line(117,20,100,35,'#f88556');g.r(100,34,1,3,ink);
  g.r(132,24,1,11,'#ffae52');g.r(111,28,5,4,ink);g.r(112,29,3,2,'#ffb24b');
  for(const x of [4,18,145,158])pine(x,47,12+rng(12),ink);
  // Firewood and ember reflections.
  g.oval(80,39,19,2,ink);
  for(const dir of [-1,1]){
    const x=80+dir*13;
    g.line(80-dir*13,32,x,37,ink,4);
    g.line(80-dir*13,32,x,37,'#9f4140',2);
    g.line(80-dir*13,32,x,37,'#ed7850');
    g.oval(x,37,3,3,ink);g.oval(x,37,2,2,'#ff9756');g.dot(x,37,'#b84542');
  }
  light.oval(80,26,23,10,'#ff653c');light.oval(80,22,16,13,'#ff7638');
  fire.stamp(66,5,`
................r............
...............rr............
..............rro............
.............rroo............
............rrooor...........
...........rroooyor..........
..........rroooyyor..........
.....r....rooooyyoor.........
.....rr..rroooyyyyoor........
.....ror.roooyyyyyoor...r....
....roorrroooyywyyoor..rr....
....rooorrrooyywwyyorrroo....
...rroooooooyyywwyyooooor....
...roooooooyyywwwyyyoooor....
..rroooyyyyyywwwwwyyyyyoor...
..rooyyyyyyywwwwwwwyyyyoorr..
..rooyywwwwwwwwwwwwwwwyoorr..
..rooywwwwwwwwwwwwwwwwwyoor..
..rooywwwwwwwwwwwwwwwwwyoor..
..rooywwwwwwwwwwwwwwwwwyoor..
..rroywwwwwwwwwwwwwwwwwyorr..
...royywwwwwwwwwwwwwwwyyor...
...rooyywwwwwwwwwwwwwyyoor...
....rooyyywwwwwwwwwyyyoor....
.....roooyyyyyyyyyyyyooor....
......rrooooooooooooorr......
........rrrrrrrrrrrrr........`,{r:'#ff4028',o:'#ff862a',y:'#ffcf42',w:'#fff6ab'});
  fire.r(74,22,2,3,ink);fire.r(85,22,2,3,ink);fire.r(79,25,3,1,ink);
  fire.r(72,25,3,1,'#ff8960');fire.r(86,25,3,1,'#ff8960');
  for(let [x,y] of [[59,26],[65,18],[76,6],[88,11],[98,18],[104,24],[99,31]])ash.r(x,y,1,2,'#ffcf76');
  return g.svg()+group(motion(light.svg(),'shine 2s steps(3) infinite'),'opacity=".26"')+
    motion(fire.svg(),'floaty 1.6s steps(2) infinite')+
    motion(ash.svg(),'steam 2s steps(6) infinite')+
    sparks([[43,7,1],[61,13,2],[92,5,1],[107,14,1],[127,8,2],[34,28,1],[56,30,1]],'#ffde8e');
}
function books(){
  const g=layer(),p=layer(),ink='#18334b',rng=random(101);
  g.gradient([[0,'#1c7289'],[23,'#77d5b5'],[36,'#ffe5a7'],[46,'#f5b27e']]);
  for(let i=0;i<6;i++){
    let x=rng(130)+10,y=7+rng(12);
    g.r(x-12,y,24,2,'#c5f3cf');g.oval(x,y,7,2,'#c5f3cf');
  }
  for(let x=0;x<160;x+=3)g.r(x,22+rng(7),3,13,'#4ba697');
  for(let x of [13,47,111,145]){g.r(x,0,4,35,'#215169');g.r(x+4,0,1,35,'#e6eeb5')}
  g.r(0,3,160,3,'#23556c');g.r(0,6,160,1,'#80cab3');g.r(0,32,160,3,ink);
  g.r(0,35,160,1,'#fff1b7');g.r(0,37,160,9,'#c27652');g.r(0,40,160,1,'#e89b65');g.r(0,44,160,2,'#854252');
  for(let x of [2,8,15,140,148,155]){
    let y=12+rng(10);
    g.r(x,y,7,24,ink);g.r(x+1,y+1,5,35-y,x%2?'#bd5c5b':'#3d6380');
    g.r(x+1,y+4,5,1,'#ffd893');g.r(x+1,32,5,1,'#ffd893');
  }
  g.oval(80,40,35,2,'#884551');
  for(let [x,y,w,c,d] of [[54,29,53,'#7671d6','#50489e'],[59,19,42,'#ff754a','#be4051'],[55,9,44,'#3eb899','#207685']]){
    g.r(x,y,w,11,ink);g.r(x-2,y+2,2,7,ink);
    g.r(x,y+1,w-1,9,d);g.r(x,y+1,w-1,2,c);g.r(x+2,y+3,5,5,c);
    g.r(x+9,y+2,w-11,6,'#ffd191');g.r(x+10,y+2,w-12,3,'#fff7cb');
    g.r(x+w-13,y+6,11,1,'#ed976f');g.r(x+1,y+1,1,8,'#ffda78');g.r(x+5,y+1,1,8,'#ffda78');
  }
  g.r(87,13,4,11,'#c03444');g.r(87,13,3,10,'#ff6946');g.dot(88,23,'#ffe690');
  g.r(119,28,13,11,ink);g.r(118,27,15,4,ink);g.r(120,28,11,9,'#d55344');g.r(120,28,11,3,'#ffac6a');
  for(let [x,y,t] of [[114,19,1],[125,13,1],[133,18,-1],[118,24,1],[129,23,-1]]){
    g.line(125,26,x,y,ink,2);g.oval(x,y,4,3,ink);g.oval(x,y-1,3,2,'#329563');g.r(x-1,y-2,3,1,'#bdea76');
  }
  g.r(31,28,11,11,ink);g.r(32,29,9,8,'#ffeead');g.r(42,29,3,6,ink);g.r(42,30,2,4,'#ffac78');
  p.stamp(34,18,'.w...w ..w..w ..w.w. .w.w.. w..w.. .w..w. .w..w.',{w:'#fffbd0'});
  return g.svg()+motion(p.svg(),'steam 3s steps(4) infinite')+sparks([[53,8,1],[108,16,2],[118,11,1],[27,13,1],[42,22,1]],'#fff6b6');
}
const art={sushi,sprite,marstreak,books};
const effects=glimmer+`
@keyframes serve{0%,100%{transform:translateX(-8px)}50%{transform:translateX(8px)}}
@keyframes steam{0%{opacity:0;transform:translateY(2px)}30%{opacity:1}100%{opacity:0;transform:translateY(-4px)}}
.pose0,.pose2{opacity:0}
.pose0{animation:left 6s steps(1) infinite}.pose1{animation:middle 6s steps(1) infinite}.pose2{animation:right 6s steps(1) infinite}
@keyframes left{0%,75%,100%{opacity:0}50%{opacity:1}}
@keyframes middle{0%,50%{opacity:0}25%,75%{opacity:1}}
@keyframes right{0%{opacity:1}25%,100%{opacity:0}}`;
export function project(info,day){
  const {id,title,description,meta}=info;
  const color=day?{sushi:'#b23a28',sprite:'#2358af',marstreak:'#a74217',books:'#107460'}[id]:
   {sushi:'#ffa687',sprite:'#87dffc',marstreak:'#ffb671',books:'#71dbb7'}[id];
  const edge=day?'#d0d7de':'#343349',paper=day?'#f9fafc':'#171725',fg=day?'#1c2033':'#faf7ff',dim=day?'#394457':'#c7c8dc';
  const icon=new Grid(11,11);
  icon.stamp(1,1,'..aaaaaa ..aaaaaa .....aaa ....aaaa ...aa.aa ..aa..aa .aa..... aa......',{a:color});
  return svg(title+' • '+description.join(' '),640,390,box(0,0,640,390,paper)+place(art[id](),0,0,4)+
    txt(29,235,38,title,fg,'head')+place(icon.svg(),573,203,3.9)+
    txt(30,278,26,description[0],dim)+txt(30,311,26,description[1],dim)+
    txt(30,359,21,meta,color,'mono','letter-spacing="1.25"')+
    box(1,1,638,388,'none',18,'stroke="'+edge+'" stroke-width="2"'),effects,19);
}
