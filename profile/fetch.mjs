import {readFileSync,writeFileSync,mkdirSync,renameSync} from 'node:fs';
import {summarize} from './calendar.mjs';
const {username}=JSON.parse(readFileSync(new URL('config.json',import.meta.url),'utf8'));
const token=process.env.GITHUB_TOKEN;
if(!token){
  console.log('No token. Render the last cached calendar if available, otherwise omit it.');
}else{
  const query='query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}';
  const response=await fetch('https://api.github.com/graphql',{
    method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token,'User-Agent':'profile-cards'},
    body:JSON.stringify({query,variables:{login:username}}),signal:AbortSignal.timeout(30000)
  });
  if(!response.ok)throw Error('GitHub GraphQL returned '+response.status);
  const {data,errors}=await response.json();
  if(errors?.length||!data?.user)throw Error('Calendar unavailable. Previous cards left unchanged.');
  const days=data.user.contributionsCollection.contributionCalendar.weeks.flatMap(w=>w.contributionDays);
  if(days.length<350||days.length>370)throw Error('Unexpected year length.');
  summarize(days);
  const folder=new URL('data/',import.meta.url);
  mkdirSync(folder,{recursive:true});
  writeFileSync(new URL('github.tmp',folder),JSON.stringify({username,days}));
  renameSync(new URL('github.tmp',folder),new URL('github.json',folder));
  console.log('Calendar refreshed.');
}
