import {box,txt,group,svg} from './pixels.mjs';
export function summarize(days){
  if(!Array.isArray(days)||!days.length)throw Error('Empty calendar.');
  let total=0,best=0,streak=0,end=-1,previous;
  days.forEach(({date,contributionCount:n},i)=>{
    const time=Date.parse(date+'T00:00:00Z');
    if(!Number.isFinite(time)||(i&&time-previous!==86400000)||!Number.isSafeInteger(n)||n<0)
      throw Error('Incomplete calendar or invalid count.');
    total+=n; streak=n?streak+1:0;previous=time;
    if(streak>best){best=streak; end=i}
  });
  return {total,best,end};
}
// GitHub groups activity by week. Trim the extra days at either edge.
export function recentDays(rows,through){
  const days=rows.filter(row=>row.date<=through).slice(-365);
  summarize(days);
  return days;
}
export function activity(days,day){
  const {total,best,end}=summarize(days);
  const colors=day?['#e9e6f3','#d6bef1','#a279db','#7451b2','#413687']:['#26263f','#493870','#7f5bab','#b67fd1','#ffd2a3'];
  const fg=day?'#1d2143':'#faf4ff',secondary=day?'#584173':'#dfc4ff',accent=day?'#bd4235':'#ffab7f';
  const first=new Date(days[0].date+'T00:00:00Z').getUTCDay(),columns=Math.ceil((days.length+first)/7);
  const pitch=1212/Math.max(columns,52),cell=pitch-4,max=Math.max(1,...days.map(d=>d.contributionCount));
  const grid=days.map(({contributionCount:n},i)=>{
    const index=i+first,col=Math.floor(index/7),row=index%7;
    const tone=n?1+Math.round(Math.log(n)/Math.log(Math.max(max,2))*3):0;
    const top=end>=i&&i>end-best;
    return group(box(36+col*pitch,82+row*pitch,cell,cell,top?accent:colors[tone],3),
       'style="animation:light 12s ease-out '+(col*.03+row*.008).toFixed(3)+'s infinite backwards"');
  }).join('');
  const heading=total.toLocaleString('en-US')+' contributions';
  const caption='Best streak in view · '+best+(best===1?' day':' days');
  return svg(heading+' · '+caption+' · '+days[0].date+' to '+days.at(-1).date,1280,311,
    box(0,0,1280,311,day?'#f8f7fc':'#171725',19)+txt(36,54,34,heading,fg,'head')+
    txt(1244,53,24,caption,accent,'mono','text-anchor="end"')+grid+
    txt(36,282,22,days[0].date+'  /  '+days.at(-1).date,secondary,'mono')+
    txt(1244,282,22,'GitHub activity',secondary,'mono','text-anchor="end"'),
   '@keyframes light{0%,100%{opacity:.28}5%,95%{opacity:1}}',19);
}
