// Draw in integer pixels, then merge each colour into one SVG path.
import {readFileSync} from 'node:fs';
export const xml=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function random(seed) {
  return (n=1)=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor((seed/4294967296)*n)};
}
export function mix(a,b,t){
  return '#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
}
export class Grid {
  constructor(w=320,h=112){this.w=w;this.h=h;this.p=Array.from({length:h},()=>Array(w).fill(''))}
  r(x,y,w,h,c){for(let j=Math.max(0,y);j<Math.min(y+h,this.h);j++)if(x<this.w&&x+w>0)this.p[j].fill(c,Math.max(0,x),Math.min(x+w,this.w));}
  dot(x,y,c){this.r(x,y,1,1,c)}
  line(x,y,X,Y,c,th=1){
    let n=Math.max(Math.abs(X-x),Math.abs(Y-y),1);
    for(let i=0;i<=n;i++)this.r(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),th,th,c);
  }
  oval(x,y,rx,ry,c){
    for(let j=-ry;j<=ry;j++){const d=Math.floor(rx*Math.sqrt(1-(j/(ry+.35))**2)+.35);this.r(x-d,y+j,d*2+1,1,c)}
  }
  gradient(stops){
    for(let i=1;i<stops.length;i++){
      const [y1,c1]=stops[i-1],[y2,c2]=stops[i];
      for(let y=y1;y<y2;y++)this.r(0,y,this.w,1,mix(c1,c2,(y-y1)/(y2-y1)));
    }
  }
  stamp(x,y,s,palette,scale=1){
    const rows=s.trim().split(/\s+/);
    rows.forEach((row,dy)=>[...row].forEach((k,dx)=>{
      if(palette[k])this.r(x+dx*scale,y+dy*scale,scale,scale,palette[k]);
    }));
  }
  star(x,y,c,n=1){this.r(x-n,y,n*2+1,1,c);this.r(x,y-n,1,2*n+1,c)}
  svg(attr=''){
    let paths=new Map();
    this.p.forEach((row,y)=>{
      for(let i=0;i<this.w;){
        const c=row[i]; let j=i+1; while(row[j]===c)j++;
        if(c)paths.set(c,(paths.get(c)||'')+'M'+i+' '+y+'h'+(j-i)+'v1H'+i+'z');
        i=j;
      }
    });
    return '<g shape-rendering="crispEdges" '+attr+'>'+[...paths].map(([k,v])=>'<path fill="'+k+'" d="'+v+'"/>').join('')+'</g>';
  }
}
export const group=(inside,attr='')=>'<g '+attr+'>'+inside+'</g>';
export const place=(s,x,y,scale=1)=>group(s,'transform="translate('+x+' '+y+') scale('+scale+')"');
export const motion=(s,spec)=>group(s,'style="animation:'+spec+'"');
export const txt=(x,y,size,s,c,font='body',attrs='')=>'<text x="'+x+'" y="'+y+'" font-family="'+font+','+(font==='mono'?'monospace':'sans-serif')+'" font-size="'+size+'" fill="'+c+'" '+attrs+'>'+xml(s)+'</text>';
export const box=(x,y,w,h,c,r=0,extra='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" '+extra+'/>';
const fonts={mono:'DMMono_400Regular',body:'DMSans_400Regular',head:'SpaceGrotesk_700Bold'};
const cssFonts=Object.fromEntries(Object.entries(fonts).map(([k,v])=>[k,'@font-face{font-family:'+k+';src:url(data:font/woff;base64,'+readFileSync(new URL('fonts/'+v+'.woff',import.meta.url)).toString('base64')+') format("woff")}']));
export function svg(title,w,h,body,css='',r=0){
  const type=Object.keys(fonts).filter(k=>body.includes('"'+k+',')).map(k=>cssFonts[k]).join('');
  const clip=r?'<defs><clipPath id="frame">'+box(0,0,w,h,'white',r)+'</clipPath></defs>':'';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img"><title>'+xml(title)+'</title>'+clip+
  '<style>'+type+css+'@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}</style>'+
  (r?group(body,'clip-path="url(#frame)"'):body)+'</svg>\n';
}
export const glimmer='@keyframes shine{0%,100%{opacity:.2}35%,70%{opacity:1}}@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}';
