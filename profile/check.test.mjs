import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {summarize,activity,recentDays} from './calendar.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const cfg=JSON.parse(read('config.json'));
const md=read('../README.md');
const names=['hero',...cfg.projects.map(p=>p.id)];
if(md.includes('activity-'))names.push('activity');
test('Public targets and image alternatives',()=>{
  assert.equal([...md.matchAll(/<img alt="[^"]+"/g)].length,[...md.matchAll(/<picture>/g)].length);
  for(const p of cfg.projects){
    assert.ok(md.includes('href="'+p.url+'"'));
    assert.equal(new URL(p.url).origin,'https://github.com');
  }
});
test('Paired, self-contained SVGs with motion preferences',()=>{
  for(const name of names)for(const theme of ['light','dark']){
    const file=name+'-'+theme+'.svg';
    assert.ok(md.includes(file));
    const s=read('cards/'+file).replace(/data:font[/]woff;base64,[^)]+/g,'embedded-font');
    assert.match(s,/prefers-reduced-motion/);
    assert.match(s,/<title>[^<]+<\/title>/);
    assert.doesNotMatch(s,/<script|<foreignObject|href=|url\(['"]?http|NaN|undefined/i);
  }
});
const fixtures=counts=>counts.map((n,i)=>({date:new Date(Date.UTC(2024,0,i+1)).toISOString().slice(0,10),contributionCount:n}));
test('Calendar counts consecutive days across week and month boundaries',()=>{
  const rows=fixtures([1,1,0,0,2,1,4,1,0,0,1]);
  assert.deepEqual(summarize(rows),{total:11,best:4,end:7});
  assert.deepEqual(summarize(fixtures(Array(366).fill(1))),{total:366,best:366,end:365});
  assert.deepEqual(summarize(fixtures([0,0,0])),{total:0,best:0,end:-1});
  assert.throws(()=>summarize(rows.slice(0,2).concat(rows.slice(3))));
  assert.throws(()=>summarize(fixtures([1,-2])));
});
test('Yearly activity renders one square for every calendar day',()=>{
  for(const day of [true,false]){
    const graph=activity(fixtures(Array.from({length:365},(_,i)=>i%4)),day);
    assert.equal([...graph.matchAll(/style="animation:light/g)].length,365);
    assert.doesNotMatch(graph,/NaN|undefined/);
  }
});

test('Trim week padding and ignore later dates without inventing missing days',()=>{
  const rows=fixtures(Array(371).fill(1));
  assert.deepEqual(recentDays(rows,rows[370].date),rows.slice(6));
  assert.deepEqual(recentDays(rows,rows[368].date),rows.slice(4,369));
  assert.deepEqual(recentDays(rows.slice(0,70),rows[80].date),rows.slice(0,70));
  assert.throws(()=>recentDays([],rows[0].date));
  assert.throws(()=>recentDays(rows.slice(0,60).concat(rows.slice(61)),rows[370].date));
});
