import {random,mix,Grid,group,place,motion,txt,box,svg,glimmer} from './pixels.mjs';

const letters={
  A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],
  D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],
  G:[15,16,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],
  J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],
  M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],
  P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],
  S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],
  V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],
  Y:[17,17,17,10,4,4,4],Z:[31,1,2,4,8,16,31]
};
function title(name,day){
  const rng=random(64), cells=[];let x=0;
  for(const l of name.toUpperCase()){
    if(l===' '){x+=2;continue}
    if(!letters[l])throw Error('Name must use letters A-Z and spaces.');
    for(let i=0;i<5;i++)for(let j=0;j<7;j++)if(letters[l][j]&(16>>i))cells.push([x+i,j]);
    x+=6;
  }
  const pitch=Math.min(4.52,176/(x-1));
  const items=cells.map(([i,j])=>{
    const fill=mix(day?'#202153':'#fffff0',day?'#413676':'#ffe1a3',j/6);
    const tile=box(.15,.75,.97,1.01,day?'#ffc197':'#26103d',.08)+box(0,.42,.98,.96,day?'#fff0ce':'#a84753',.07)+box(0,.2,.96,.93,day?'#a47295':'#ff985f',.07)+box(0,0,.951,.94,fill,.07)+box(.07,.035,.8,.1,day?'#60518a':'#fffbe1',.03);
    return place(motion(tile,'spell 12s ease-in-out '+(i*.024+rng(8)*.029).toFixed(3)+'s infinite backwards'),i,j);
  }).join('');
  return place(items,17,27,pitch);
}

function cloud(g,x,y,w,h,light,mid,shade,rng){
  const lobes=[];
  for(let i=0;i<9;i++){
    const t=i/8,ry=1+Math.floor(h*(.1+.9*Math.sin(Math.PI*t))*(.54+rng(46)/100));
    lobes.push([x+Math.round(t*w),y-Math.floor(ry*.38),Math.ceil(w/10)+rng(4),ry]);
  }
  for(const [cx,cy,rx,ry] of lobes)g.oval(cx,cy,rx,ry,light);
  for(const [cx,cy,rx,ry] of lobes)g.oval(cx-2,cy+2,rx,ry,mid);
  for(const [cx,cy,rx,ry] of lobes)g.oval(cx-3,cy+Math.ceil(ry*.62)+2,rx,Math.ceil(ry*.67),shade);
  g.r(x-11,y+2,w+22,15,'');
  for(let i=0;i<9;i++){
    let k=x+rng(w+28)-14;
    g.r(k,y+rng(6)-1,rng(11)+3,1,i%3===1?light:shade);
  }
}
function sky(day){
  const g=new Grid(),rng=random(386),a=new Grid(),b=new Grid(),c=new Grid();
  g.gradient(day?[[0,'#529ee2'],[33,'#84cff1'],[64,'#ffdebf'],[87,'#ffd49b'],[112,'#dfadab']]:
      [[0,'#16143f'],[28,'#373077'],[56,'#82529d'],[73,'#e27789'],[84,'#ffac78'],[112,'#9b5e9c']]);
  for(let y=0;y<92;y++)for(let x=0;x<320;x++){
    const d=Math.hypot(x-244,y-32);
    const halo=Math.max(0,1-d/57)**2;
    const hill=Math.max(0,1-Math.hypot((x-240)/132,(y-68)/48));
    const k=Math.max(0,Math.min(1,(x-100)/115));
    let hue=mix(g.p[y][x],day?'#fffac4':'#ff9669',Math.round(22*(.8*halo+hill*.68))/22);
    if(!day)hue=mix(hue,'#211951',.52*(1-k)*Math.max(0,Math.min(1,(y-24)/26))*Math.max(0,Math.min(1,(87-y)/14)));
    g.dot(x,y,hue);
  }
  const cols=day?['#fff9dc','#fff1df','#dfdef3']:['#ffbf91','#ed8499','#aa5b99'];
  const far=day?['#fff4d9','#ffe8d4','#ffcfac']:['#ffcf8c','#ff9b77','#ed7881'];
  for(let i=0;i<124;i++){
    let x=rng(320),y=rng(62);
    if(x<190&&x>13&&y>8)continue;
    const col=day?'#fffdeb':['#fff3c6','#b4a9ee','#f2c2f1','#9587d6'][rng(4)];
    (i%2?a:b).dot(x,y,col);
  }
  for(let [x,y] of [[9,43],[103,13],[166,20],[201,9],[215,33],[189,45],[282,20],[261,8],[316,51],[302,31],[138,6],[68,5]]){
    (x%2?a:b).star(x,y,day?'#fffce1':'#ffefa8',x===215||x===103?2:1);
  }
  g.oval(244,32,18,18,day?'#ffeaab':'#ffcb94');g.oval(244,31,18,17,day?'#fffed8':'#fff2bc');
  g.oval(244,29,17,15,day?'#fffef2':'#fff8d2');
  if(!day)for(let [x,y,r] of [[233,26,2],[249,40,3],[255,37,2],[246,43,1],[238,19,2],[235,22,1],[252,31,1],[230,31,1]])g.oval(x,y,r,r,'#ffe9ac');
  cloud(c,264,46,65,14,...cols,rng);
  cloud(c,202,56,24,6,...cols,rng);
  cloud(c,225,63,63,5,...far,rng);
  cloud(c,119,81,64,5,...cols,rng);
  cloud(c,-21,81,51,4,...cols,rng);
  cloud(c,273,24,21,3,...cols,rng);
  c.r(219,43,20,1,cols[0]);c.r(224,44,24,1,cols[1]);c.r(238,45,19,1,cols[2]);c.r(198,38,10,1,cols[1]);
  const tail=new Grid();
  for(let j=0;j<14;j++)tail.r(177+j*2,13-j,2,1,mix('#fffdcc',day?'#67baf1':'#211847',j/14));
  tail.star(177,13,'#fffacd');
  return g.svg()+motion(a.svg(),'shine 3s steps(4) infinite')+motion(b.svg(),'shine 4s steps(4) -1s infinite')+
   motion(tail.svg(),'shoot 12s linear infinite')+motion(c.svg(),'drift 24s steps(12) infinite alternate');
}
function buildings(day){
  const g=new Grid(),rng=random(877),lit=new Grid();
  for(let i=0;i<3;i++){
    const [body,side,top,window]= (day?[
      ['#c695ad','#ffcab3','#ffeebd','#ffebc3'],['#8a80ab','#dca0ab','#f6c696','#ffde9e'],['#4e5793','#a47899','#ffc595','#ffd49f']
    ]:[
      ['#a35789','#da7986','#ffb68d','#ffd48f'],['#573b77','#ab5282','#f6898d','#ffb574'],['#24204c','#633566','#b7567e','#ff9b66']
    ])[i];
    for(let x=-5;x<320;){
      const w=4+rng(8+5*i),y=79+6*i+rng(11)-Math.round(Math.max(0,1-Math.abs(203-x)/55)*rng(17))-(x>294?rng(18):0);
      const face=1+rng(Math.ceil(w/3));
      g.r(x,y,w,112-y,body);g.r(x+w-face,y,face,104-y,side);g.r(x,y,w,1,top);
      g.r(x+2,y-2,Math.floor(w/2),2,body);
      if(rng(3)===0){let h=rng(9)+3;g.r(x+2,y-h,1,h,body);lit.dot(x+2,y-h,'#ff9b61')}
      for(let yy=y+2;yy<104;yy+=3)for(let xx=x+1;xx<x+w-face-1;xx+=3)
        if(rng(3)!==1)(rng(8)===0?lit:g).r(xx,yy,1+rng(2),1,rng(4)===0?window:side);
      x+=w+rng(3)-1;
    }
  }
  // Radio mast with a signal light.
  const dark=day?'#555380':'#302155',trim=day?'#dc949d':'#fc957a';
  for(let i=0;i<=30;i++){const k=Math.floor(i*i/185);
    g.r(199-k,51+i,1,1,dark);g.r(200+k,51+i,1,1,dark);
    if(i%4===2)g.r(198-k,51+i,5+2*k,1,dark);
    if(i%6===0)g.dot(200+k,51+i,trim);
    if(k>0&&i%4===0)g.line(199-k,51+i,200+k,55+i,dark);
  }
  g.r(199,43,1,11,dark);g.r(197,53,6,2,dark);g.r(196,63,8,2,dark);
  lit.star(199,43,'#ffc98d');g.r(199,43,1,1,'#ff645a');
  g.r(191,78,17,7,dark);g.r(194,75,12,7,dark);
  for(let i=192;i<207;i+=3)g.r(i,80,2,1,'#ffb085');
  return g.svg()+motion(lit.svg(),'shine 3s steps(6) -2s infinite');
}
function railway(day){
  const g=new Grid(),train=new Grid(123,14),ink=day?'#333869':'#120f30',rail=day?'#625885':'#25183e';
  for(let x=0;x<320;x+=38){
    g.r(x,101,5,11,ink);g.r(x-2,102,9,4,ink);g.r(x-6,101,17,3,ink);
    g.r(x,106,1,6,rail);g.r(x+1,107,1,5,rail);
    g.line(x+4,110,x+11,103,ink,2);
  }
  g.r(0,98,320,5,ink);g.r(0,99,320,2,rail);g.r(0,98,320,1,day?'#ffc585':'#bd5775');
  for(let x=0;x<320;x+=5)g.r(x,100,2,1,ink);
  for(let x=0;x<=80;x+=40){
    train.r(x+1,1,37,10,ink);train.r(x,3,39,7,ink);
    train.r(x+2,1,35,1,'#fb9c7e');train.r(x+1,2,37,1,'#9f5480');
    train.r(x+1,4,37,4,'#54376c');train.r(x+1,8,37,1,'#eb655e');
    train.r(x+1,9,37,1,'#934b72');
    train.r(x+7,0,12,1,ink);train.r(x+29,0,6,1,ink);
    for(let j=2;j<37;j+=6){train.r(x+j,4,5,3,'#ffb069');train.r(x+j,4,4,2,'#ffe5a3');train.r(x+j+2,4,1,3,'#935373')}
    for(let j of [7,25]){train.r(x+j,3,2,8,ink);train.r(x+j,4,1,5,'#ef9580')}
    train.r(x+2,11,6,1,ink);train.r(x+29,11,6,1,ink);
  }
  train.r(118,7,2,1,'#fffec4');train.r(0,7,2,1,'#fe4263');
  return g.svg()+motion(place(train.svg(),0,86),'train 12s linear infinite');
}

function roof(day){
  const g=new Grid(),back=new Grid(),rng=random(123),s=new Grid();
  const ink=day?'#24244c':'#100e29',rim=day?'#7c6490':'#3d285b',post=day?'#44436d':'#221637',light=day?'#ffcf86':'#f88176';
  for(let [left,right,bend] of [[-26,11,16],[-14,12,14],[-40,22,17],[18,17,12]]){
    for(let x=186;x<320;x++){
      const t=(x-186)/117;
      const y=Math.round((1-t)*left+right*t+4*bend*t*(1-t));
      if(left!==18||x>301)back.dot(x,y,post);
    }
  }
  for(let x=302;x<320;x++)back.dot(x,Math.round(44-(x-302)*.8),ink);
  g.r(302,3,4,95,ink);g.r(302,5,1,87,rim);g.r(302,6,1,41,light);
  for(let y of [13,23,38]){
    g.r(291,y,25,2,ink);g.r(292,y,13,1,rim);
    for(let x of [292,297,310,314]){g.r(x,y-3,1,4,ink);g.r(x-1,y-2,3,1,ink)}
    g.line(294,y+1,302,y+8,ink);g.line(314,y+1,306,y+9,ink);
  }
  g.r(305,30,6,12,ink);g.r(300,43,3,9,ink);g.r(300,43,3,1,rim);
  g.r(307,47,2,18,ink);g.r(299,49,7,2,post);
  g.r(236,95,84,19,ink);g.r(233,94,87,5,ink);g.r(234,94,86,1,light);g.r(233,95,87,1,rim);
  g.r(234,97,86,1,post);g.r(237,99,83,2,'#0f0d27');
  for(let y=101;y<112;y+=4)for(let x=238-(y%8?4:0);x<320;x+=11){
    if(rng(3))g.r(Math.max(x,237),y,9,3,rng(2)?post:rim);
  }
  for(let x of [240,243,247,249,289,291,292,296,300,305,306,310,314,319,1,6,11,16,18,24,35]){
    const y=x<50?113:94;
    const h=2+rng(x>299?17:x<50?10:6);
    g.line(x,y,x-1,y-h,ink);
    for(let i=0;i<h;i+=2){
      let v=(rng(2)?1:-1);
      g.line(x-1,y-i,x+v*(1+rng(4)),y-i-2,ink,2);
      if(rng(4)===0)g.dot(x+v*2,y-i-3,rim);
    }
  }
  const cat=new Grid();
  cat.stamp(255,62,`
....h...........h....
....ha.........ha....
....haa.......haa....
....haaahhhhhhaaa....
....haaaaaaaaaaaa....
...haaaaaaaaaaaaaa...
..haaaaaaaaaaaaaaa...
..haaaaaaaaaaaaaaa...
..haaaaaaaabaaaaaa...
..haaaaaaaabaaaaaa...
.haaaaaaaaaaaaaaaa...
.haaaaaaaaaaaaaaaa...
..haaaaaaaaaaaaaa....
...haaaaaaaaaaaa.....
....hrrrrrrrrrrr.....
....hyyyyyyyrrrra....
....haaaaaaaaaraa....
....haaaaaaaaaaaaa...
....haaaaaaaaaaaaaa..
....haaaaaaaaaaaaaaa.
....haaaaaaaaaaaaaaa.
....haaaaaaaaaaaaaaaa
....haaaaaaaaaaaaaaaa
....haaaaaaaaaaaaaaaa
....haaaaaaaaaaaaaaaa
....haaaaaaaaaaaaaaaa
....haaaabaaaaaaaaaaa
....haaaabaaaaaaaaaaa
....haaaabaaaaaaaaaaa
....haaaabaaaaaaaaaa.
..hhaaaaabaaaaaaaaaa.
..haaaaaaaaaaaaaaaa..`,{a:ink,h:light,b:rim,r:'#e74053',y:'#ff872f'});
  cat.r(259,70,2,3,'#fff5b4');cat.dot(260,72,'#ffad55');
  cat.r(256,76,2,1,ink);cat.r(254,73,3,1,ink);cat.r(259,75,4,1,'#ffb154');
  cat.r(267,80,2,3,post);cat.r(273,90,7,4,ink);cat.r(278,89,5,4,ink);
  cat.r(281,85,4,6,ink);cat.r(280,84,4,4,ink);cat.r(278,82,4,4,ink);cat.r(278,81,3,1,light);
  for(let x=270;x<295;x++){
    const y=Math.round(77+Math.sin((x-270)/3)*1.5-(x-270)*.17);
    s.r(x,y,1,x>285?2:3,'#ce3351');s.r(x,y-1,1,1,'#ff654b');if(x<279)s.r(x,y-1,1,1,'#ffb54c');
  }
  const blink=box(259,70,2,3,ink)+box(259,71,2,1,'#ffe393');
  return back.svg()+g.svg()+cat.svg()+motion(group(blink,'opacity="0" class="eyelid"'),'blink 6s steps(1) infinite')+motion(s.svg(),'flutter 2s steps(2) infinite');
}
const css=glimmer+`
@keyframes spell{0%{opacity:.05;transform:translateY(-1.55px)}5%,89%{opacity:1;transform:translateY(0)}94%{opacity:1;transform:translateY(-.15px)}100%{opacity:.05;transform:translateY(-1.55px)}}
@keyframes train{0%{transform:translateX(-125px)}90%,100%{transform:translateX(330px)}}
@keyframes drift{from{transform:translateX(-6px)}to{transform:translateX(6px)}}
.eyelid{opacity:1}@media(prefers-reduced-motion:reduce){.eyelid{opacity:0}}@keyframes blink{0%,48%,52%,100%{opacity:0}49%,51%{opacity:1}}
@keyframes flutter{0%,100%{transform:translateY(0)}50%{transform:translateY(-1px)}}
@keyframes shoot{0%,58%{opacity:0;transform:translate(30px,-15px)}59%{opacity:.95}64%{opacity:0;transform:translate(-26px,13px)}100%{opacity:0}}
@keyframes heart{0%,30%,100%{transform:translateY(0)}15%{transform:translateY(-1px)}}`;

export function hero(config,day){
  let hearts='';
  for(let i=0;i<3;i++){
    const h=new Grid(10,9);
    h.stamp(0,0,'.pp...pp. phhp.phhp phrrrrrrp prrrrrrrp .prrrrrp. ..prrrp.. ...prp... ....p....',{p:day?'#b92e56':'#ec425f',h:'#ffdfbd',r:'#ff7664'});
    hearts+=place(motion(h.svg(),'heart 4s steps(2) '+(i*.21)+'s infinite'),17+i*11,12,.91);
  }
  const fg=day?'#242354':'#fff2da';
  let scene=sky(day)+buildings(day)+railway(day)+roof(day)+hearts+title(config.name,day);
  const copy=txt(211,77,26,'@'+config.username,fg,'mono')+
    txt(68,289,31,config.byline,fg,'head');
  return svg(config.name+' • '+config.byline,1280,448,place(scene,0,0,4)+copy,css,24);
}
