import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs';
import {xml} from './pixels.mjs';
import {hero} from './skyline.mjs';
import {project} from './art.mjs';
import {activity} from './calendar.mjs';
const path=name=>new URL(name,import.meta.url);
const config=JSON.parse(readFileSync(path('config.json'),'utf8'));
const {username,name,byline,intro,projects,more}=config;
const source=path('data/github.json');
const data=existsSync(source)?JSON.parse(readFileSync(source,'utf8')):null;
const days=data?.username===username?data.days:null;
const files=new Map();
function card(id,draw){
  for(const mode of ['light','dark'])files.set(id+'-'+mode+'.svg',draw(mode==='light'));
}
card('hero',day=>hero(config,day));
for(const p of projects)card(p.id,day=>project(p,day));
// An offline rebuild after a fresh clone should preserve the published calendar.
const cached=['activity-light.svg','activity-dark.svg'];
if(days){
  card('activity',day=>activity(days,day));
}else if(cached.every(file=>existsSync(path('cards/'+file)))){
  for(const file of cached)files.set(file,readFileSync(path('cards/'+file),'utf8'));
}
const code=(id,alt,width,url,mode)=>{
  const ref=t=>{
    const file=id+'-'+t+'.svg';
    return mode?'data:image/svg+xml;base64,'+Buffer.from(files.get(file)).toString('base64'):'./profile/cards/'+file;
  };
  const image='<img alt="'+xml(alt)+'" width="'+width+'" src="'+ref(mode||'light')+'">';
  const body=mode?image:'<picture><source media="(prefers-color-scheme: dark)" srcset="'+ref('dark')+'">'+image+'</picture>';
  return url?'<a href="'+xml(url)+'"'+(mode?' target="_blank" rel="noopener noreferrer"':'')+'>'+body+'</a>':body;
};
function content(mode){
  const markup=tag=>mode?'<p>'+tag+'</p>':tag;
  const sections=[
    markup(code('hero',name+' • '+byline,'100%',null,mode)),
    markup(xml(intro)),
    mode?'<h2>Selected work</h2>':'## Selected work'
  ];
  for(let i=0;i<projects.length;i+=2)sections.push('<p align="center">'+projects.slice(i,i+2).map(p=>
    code(p.id,p.title+' • '+p.description.join(' ')+' '+p.meta,390,p.url,mode)).join(mode?'':' &nbsp; ')+'</p>');
  const links=more.map(([label,url])=>'<a href="'+xml(url)+'"'+(mode?' target="_blank" rel="noopener noreferrer"':'')+'>'+xml(label)+'</a>');
  sections.push('<p align="center">'+links.join(' &nbsp; · &nbsp; ')+'</p>');
  if(files.has('activity-light.svg')){
    const title=files.get('activity-light.svg').match(/<title>([^<]+)<\/title>/)?.[1];
    sections.push(markup(code('activity',title||'GitHub activity for '+username,'100%',null,mode)));
  }
  return sections.join('\n\n')+'\n';
}
const preview=`<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${xml(name)} • Profile README</title>
<style>
*{box-sizing:border-box}body{margin:0;font:16px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;background:#0d1117}
input{position:absolute;width:1px;height:1px;opacity:0}
main{--fg:#e6edf3;--line:#30363d;--bg:#0d1117;--link:#73b9ff;--muted:#a5afbc;background:var(--bg);color:var(--fg);min-height:100vh;padding:25px 16px 48px}
#light:checked~main{--fg:#1f2328;--line:#d1d9e0;--bg:white;--link:#0969da;--muted:#59636e;color-scheme:light}
header,section{margin:auto;max-width:872px}
header{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px}
header span{font:13px monospace;color:var(--muted);overflow-wrap:anywhere}
nav{display:flex;gap:3px;flex-shrink:0;border-radius:9px;border:1px solid var(--line);padding:3px}
label{font-size:14px;line-height:24px;cursor:pointer;padding:2px 14px;border-radius:6px}
#dark:checked~main [for=dark],#light:checked~main [for=light]{color:var(--bg);background:var(--fg);font-weight:600}
#dark:focus-visible~main [for=dark],#light:focus-visible~main [for=light]{outline:2px solid var(--link)}
section{border:1px solid var(--line);border-radius:9px;padding:24px}
#dark:checked~main .light,#light:checked~main .dark{display:none}
h2{font-size:24px;line-height:1.25;margin:24px 0 16px;padding-bottom:.3em;border-bottom:1px solid var(--line)}
img{max-width:100%;height:auto;vertical-align:middle}
p{margin:0 0 16px}p:last-child{margin:0}p[align]{text-align:center}a{color:var(--link);text-decoration:none}a:hover{text-decoration:underline}
p[align]:has(img){display:flex;justify-content:center;gap:14px;font-size:0;flex-wrap:wrap}
p[align]:has(img) a{max-width:100%}
@media(max-width:856px){main{padding:16px 10px}section{padding:14px}header span{font-size:12px}label{padding:2px 10px}p[align]:has(img){font-size:0;gap:0}p[align]:has(img) a+a{margin-top:14px}}
@media(min-width:840px) and (max-width:856px){p[align]:has(img){gap:10px}p[align]:has(img) a+a{margin-top:0}}
</style></head><body>
<input id="dark" type="radio" name="theme" checked><input id="light" type="radio" name="theme">
<main><header><span>${xml(username)} / README.md</span><nav aria-label="Theme"><label for="dark">Dark</label><label for="light">Light</label></nav></header>
<section class="dark">${content('dark')}</section><section class="light">${content('light')}</section></main></body></html>`;
mkdirSync(path('cards/'),{recursive:true});
for(const [file,raw] of files)writeFileSync(path('cards/'+file),raw);
writeFileSync(path('../README.md'),content(null));
writeFileSync(path('../preview.html'),preview);
console.log('Rendered '+files.size+' SVGs, README.md and preview.html.');
