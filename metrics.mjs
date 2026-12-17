import {readFileSync,writeFileSync} from "node:fs";
import {execFileSync} from "node:child_process";

const query = `query($after:String){
  user(login:"Manuelgnz05"){
    pullRequests(first:3,orderBy:{field:UPDATED_AT,direction:DESC}){nodes{number url updatedAt repository{nameWithOwner isPrivate}}}
    contributionsCollection{
      totalCommitContributions totalPullRequestContributions totalIssueContributions
      contributionCalendar{totalContributions weeks{contributionDays{weekday contributionCount date}}}
    }
    repositories(first:50, after:$after, privacy:PUBLIC, ownerAffiliations:[OWNER], isFork:false){
      pageInfo{endCursor hasNextPage}
      nodes{nameWithOwner pushedAt url releases(first:3){nodes{url publishedAt isDraft}} languages(first:50,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}
    }
  }
}`;
const bytes = new Map();
const projects=[];let prs=[];let after=null, stats;
do {
  const args=["api","graphql","-f","query="+query];
  if(after) args.push("-f","after="+after);
  const {data:{user}}=JSON.parse(execFileSync("gh",args,{encoding:"utf8",maxBuffer:5000000}));
  stats=user.contributionsCollection;
  projects.push(...user.repositories.nodes);
  prs=user.pullRequests.nodes.filter(p=>!p.repository.isPrivate);
  for(const repo of user.repositories.nodes) for(const {node,size} of repo.languages.edges)
    bytes.set(node.name,(bytes.get(node.name)||0)+size);
  const p=user.repositories.pageInfo;
  after=p.hasNextPage?p.endCursor:null;
} while(after);
const cal=stats.contributionCalendar;
const last=cal.weeks.at(-1).contributionDays.at(-1).date;
const xml=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const rect=(x,y,w,h,c,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const label=(x,y,s,size=18,c="currentColor")=>`<text x="${x}" y="${y}" fill="${c}" font-size="${size}">${xml(s)}</text>`;
const save=(name,h,body)=>writeFileSync(name+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="${h}" viewBox="0 0 1000 ${h}">
<style>svg{color:#102b48;font:600 18px Arial,sans-serif}.panel{fill:#eff6fc}.empty{fill:#d7e5ef}
@media(prefers-color-scheme:dark){svg{color:#ecf6ff}.panel{fill:#0b1c34}.empty{fill:#213957}}
@media(prefers-reduced-motion:reduce){.snake{display:none}}</style>
<rect class="panel" width="1000" height="${h}" rx="18"/>${body}</svg>\n`);
let chart="";
[["Contributions",cal.totalContributions],["Commits",stats.totalCommitContributions],["Pull requests",stats.totalPullRequestContributions],["Issues",stats.totalIssueContributions]].forEach(([name,n],i)=>{
  chart+=label(36+i*244,55,n,37)+label(36+i*244,84,name,19);
});
const total=[...bytes.values()].reduce((a,b)=>a+b,0);
if(!total) throw Error("No public language data");
const langs=[...bytes].sort((a,b)=>b[1]-a[1]);
const top=langs.slice(0,5);
if(langs.length>5)top.push(["Other",langs.slice(5).reduce((a,b)=>a+b[1],0)]);
let x=36;
chart+=label(36,143,"Languages by code size",22);
top.forEach(([name,n],i)=>{
  const w=n/total*928,c=["#2184e8","#0bbca9","#8874ea","#ec9947","#dd6093","#859db7"][i];
  const a=36+i%3*312,b=218+Math.floor(i/3)*36;
  chart+=rect(x,163,w,18,c,0)+rect(a,b-14,14,14,c)+label(a+23,b,name.slice(0,17)+"   "+(100*n/total).toFixed(1)+"%");
  x+=w;
});
save("stats",284,chart);
let grid=label(30,40,"Contribution calendar",22)+label(838,40,last,18);
const path=[];
cal.weeks.forEach(({contributionDays:days},i)=>{
  const x=32+i*936/(cal.weeks.length-1);
  for(const d of i%2?[...days].reverse():days){
    const y=70+d.weekday*18,n=d.contributionCount;
    if(n) grid+=rect(x-7,y-7,14,14,n>15?"#078985":n>7?"#0ebcb3":n>3?"#2789db":"#77b6f3",3);
    else grid+=`<rect class="empty" x="${x-7}" y="${y-7}" width="14" height="14" rx="3"/>`;
    if(n||d.weekday===0||d.weekday===6)path.push(x+" "+y);
  }
});
grid+='<g class="snake">';
for(let i=0;i<8;i++)grid+=`<g><circle r="${4+i*.6}" fill="${i===7?"#ffbb44":"#3473e8"}" opacity="${.3+i*.1}"/>${i===7?'<circle cx="3" cy="-3" r="1.7"/><circle cx="3" cy="3" r="1.7"/>':''}<animateMotion dur="22s" begin="-${i*.075}s" rotate="auto" repeatCount="indefinite" path="M${path.join(" L")}"/></g>`;
save("activity",210,grid+"</g>");

const days=cal.weeks.flatMap(w=>w.contributionDays);
let streak=0,longest=0;
for(const d of days){
  streak=d.contributionCount?streak+1:0;
  longest=Math.max(streak,longest);
}
const month=days.slice(-30), peak=Math.max(1,...month.map(d=>d.contributionCount));
let bars=label(30,40,"30 days / 30 días",22)+label(375,40,"Streak / Racha: "+streak,20)+label(675,40,"Best / Récord (12m): "+longest,20);
month.forEach((d,i)=>{
  const h=100*d.contributionCount/peak;
  bars+=rect(32+i*31.4,184-h,21,h+3,h?"#0ca593":"#7493b6",2);
  if(h) bars+=label(32+i*31.4,176-h,d.contributionCount,14);
});
save("month",228,bars+label(32,212,month[0].date,15)+label(865,212,last,15));
const api=path=>JSON.parse(execFileSync("gh",["api",path],{encoding:"utf8"}));
for(const part of ["astro","backend","react","despliegue"]){
  const name="Student-Pocket-Loop/palcole-"+part;
  const r=api("repos/"+name);
  if(r.private)continue;
  const nodes=api("repos/"+name+"/releases?per_page=3").filter(x=>!x.draft).map(x=>({url:x.html_url,publishedAt:x.published_at}));
  projects.push({nameWithOwner:name,pushedAt:r.pushed_at,url:r.html_url,releases:{nodes}});
}
const releases=projects.flatMap(r=>r.releases.nodes.filter(x=>!x.isDraft&&x.publishedAt).map(x=>[x.publishedAt,r.nameWithOwner,x.url]));
const recent=projects.filter(r=>r.pushedAt&&r.nameWithOwner!=="Manuelgnz05/Manuelgnz05").map(r=>[r.pushedAt,r.nameWithOwner,r.url]);
const pulls=prs.map(p=>[p.updatedAt,p.repository.nameWithOwner+" #"+p.number,p.url]);
for(const file of ["README.md","README.es.md"]){
  const es=file.includes(".es.");
  const list=a=>a.sort((a,b)=>b[0].localeCompare(a[0])).slice(0,3).map(([date,name,url])=>"- "+date.slice(0,10)+" · ["+name+"]("+encodeURI(url).replaceAll(")","%29")+")").join("\n")||(es?"Sin publicaciones públicas.":"No public entries.");
  const block=["<!-- feed -->","![30 days / 30 días](./month.svg)",es?"### Proyectos actualizados":"### Recently updated",list(recent),es?"### Últimas versiones":"### Latest releases",list(releases),"### Pull requests",list(pulls),"<!-- /feed -->"].join("\n\n");
  const old=readFileSync(file,"utf8");
  writeFileSync(file,old.replace(/<!-- feed -->[\s\S]*?<!-- \/feed -->/,()=>block));
}
