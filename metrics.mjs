import {writeFileSync} from "node:fs";
import {execFileSync} from "node:child_process";

const query = `query($after:String){
  user(login:"Manuelgnz05"){
    contributionsCollection{
      totalCommitContributions totalPullRequestContributions totalIssueContributions
      contributionCalendar{totalContributions weeks{contributionDays{weekday contributionCount date}}}
    }
    repositories(first:50, after:$after, privacy:PUBLIC, ownerAffiliations:[OWNER], isFork:false){
      pageInfo{endCursor hasNextPage}
      nodes{languages(first:50,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}
    }
  }
}`;
const bytes = new Map();
let after=null, stats;
do {
  const args=["api","graphql","-f","query="+query];
  if(after) args.push("-f","after="+after);
  const {data:{user}}=JSON.parse(execFileSync("gh",args,{encoding:"utf8",maxBuffer:5000000}));
  stats=user.contributionsCollection;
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
