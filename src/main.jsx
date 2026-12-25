import './one.css';
import {createRoot} from 'react-dom/client';
import {useEffect,useMemo,useState} from 'react';
import Cluster from './Cluster.jsx';
import {EMAIL,JOBS,SKILLS,CERTS,copy} from './data.js';

const STAGES=[
['Provision','Infrastructure as code','Terraform modules and Ansible build networks, compute, databases and IAM the same way every time.','70%','less manual provisioning time',['Terraform','Ansible','CloudFormation'],['terraform plan','terraform apply','ansible-playbook site.yml'],'M4 7h16M4 12h16M4 17h10'],
['Harden','Secure by default','Packer images and pre-hardened AMIs, least-privilege IAM, SSH hardening and host firewalls.','90%','fewer post-provisioning tasks',['Packer','IAM','iptables','firewalld'],['packer build base.pkr.hcl','review IAM policies','PasswordAuthentication no'],'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'],
['Build','Pipelines teams trust','CI/CD for 15+ services, and a JDK 21 migration across 20 microservices.','~25%','fewer deployment errors',['Harness','Jenkins','GitLab CI','GitHub Actions'],['checkout','unit tests','publish artifact'],'M9 6l-6 6 6 6M15 6l6 6-6 6'],
['Package','Small, clean images','Optimized Docker builds, taking average image size from 1.2 GB to about 750 MB.','~40%','smaller images',['Docker','Helm'],['docker build -t app .','docker push app','helm package chart/'],'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9'],
['Release','Canary, then everyone','Zero-downtime canary rollouts for 20+ microservices, with GitOps-style Helm repositories.','3','AWS regions',['Kubernetes','EKS','ArgoCD','Helm'],['send canary traffic','check error rate','promote to all regions'],'M5 19l4-9 10-6-6 10zM9 10l5 5'],
['Observe','Find it before users do','50+ critical metrics with dashboards and alerts.','30%','lower time to recovery',['Prometheus','Grafana','OpenTelemetry','Fluent Bit'],['scrape /metrics','evaluate alert rules','page on-call'],'M3 12h4l3-8 4 16 3-8h4']];
const Icon=({d})=><svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d}/></svg>;

function Pipeline(){
 const[i,set]=useState(4),s=STAGES[i];
 return <>
  <div className="relative">
   <div className="flow absolute left-[8%] right-[8%] top-7 hidden h-0.5 md:block"/>
   <div className="relative grid grid-cols-3 gap-3 md:grid-cols-6">{STAGES.map((st,j)=>
    <button key={st[0]} onClick={()=>set(j)} aria-pressed={i===j} className="group flex flex-col items-center gap-2 rounded-2xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
     <span className={`grid h-14 w-14 place-items-center rounded-2xl ring-1 transition ${i===j?'bg-emerald-300 text-[#0e0a1f] ring-emerald-200 shadow-[0_0_34px_-4px_#4fe3b5] -translate-y-1':'bg-[#1b1438] text-violet-300 ring-white/15 group-hover:ring-violet-400'}`}><Icon d={st[7]}/></span>
     <span className={`text-sm font-semibold ${i===j?'':'text-[#aaa0cc]'}`}>{st[0]}</span></button>)}
   </div>
  </div>
  <div className="panel mt-7 grid overflow-hidden lg:grid-cols-[1.2fr_.8fr_1fr]" aria-live="polite">
   <div className="p-7"><p className="font-mono text-xs text-emerald-300">stage {i+1} of 6</p><h3 className="mt-2 text-2xl font-extrabold">{s[1]}</h3><p className="mt-3 leading-relaxed text-[#cfc8ea]">{s[2]}</p>
    <ul className="mt-5 flex flex-wrap gap-2">{s[5].map(t=><li key={t} className="rounded-full bg-violet-400/10 px-3 py-1 text-xs text-violet-200 ring-1 ring-inset ring-violet-400/30">{t}</li>)}</ul></div>
   <div className="grid place-content-center border-t border-white/10 p-7 text-center lg:border-x lg:border-t-0"><b className="bg-gradient-to-br from-white to-violet-400 bg-clip-text font-display text-6xl font-extrabold text-transparent">{s[3]}</b><span className="mt-1 text-sm text-[#aaa0cc]">{s[4]}</span></div>
   <div className="bg-black/30 p-7 font-mono text-[13px] leading-8"><p className="mb-2 text-xs text-[#7d73a3]">example steps</p>{s[6].map(l=><p key={l} className="break-words"><span className="text-emerald-300">✓ </span>{l}</p>)}</div>
  </div>
 </>;
}
function Job({j}){const[o,set]=useState(false);
 return <article className="grid gap-4 md:grid-cols-[200px_1fr]">
  <div className="pt-6 font-mono text-xs leading-6 text-[#aaa0cc]"><p>{j.when}</p><p className="text-emerald-300">Release v{j.v}</p><p>{j.place}</p></div>
  <div className="panel p-6 md:p-8"><h3 className="text-3xl font-extrabold">{j.co}</h3><p className="mb-4 font-semibold text-fuchsia-400">{j.role}</p>
   <ul className="max-w-[72ch] space-y-2.5">{j.items.slice(0,o?99:3).map(t=><li key={t} className="relative pl-5 leading-relaxed text-[#ddd7f3] before:absolute before:left-0 before:top-[.6em] before:h-2 before:w-2 before:rotate-45 before:bg-violet-400">{t}</li>)}</ul>
   <button className="btn mt-5" aria-expanded={o} onClick={()=>set(!o)}>{o?'Show fewer':`Show all ${j.items.length} highlights`}</button></div>
 </article>}
function Skills(){const[g,set]=useState('All');
 return <><div className="mb-6 flex flex-wrap gap-2.5">{['All',...Object.keys(SKILLS)].map(k=><button key={k} aria-pressed={g===k} onClick={()=>set(k)} className={`btn ${g===k?'on':''}`}>{k}</button>)}</div>
  <ul className="flex flex-wrap gap-2.5">{Object.entries(SKILLS).flatMap(([k,l])=>l.map(s=><li key={s} className={`rounded-lg px-4 py-2 ring-1 ring-inset transition ${g==='All'||g===k?'bg-white/[.05] ring-white/15':'opacity-20 ring-white/5'}`}>{s}</li>))}</ul></>}
function Terminal(){
 const run=useMemo(()=>({help:()=>'whoami, skills, experience, impact, certs, contact, clear',whoami:()=>'Yasir Hussain, Senior Platform Engineer (DevOps), Bay Area. 8+ years.',skills:()=>Object.entries(SKILLS).map(([g,l])=>g+': '+l.join(', ')).join('\n'),experience:()=>JOBS.map(j=>`${j.when}  ${j.co}, ${j.role}`).join('\n'),impact:()=>'-70% manual provisioning time\n-30% mean time to recovery\n-40% Docker image size\n-25% deployment errors',certs:()=>CERTS.map(c=>c[0]).join('\n'),contact:()=>EMAIL}),[]);
 const[log,setLog]=useState(['Type "help" to start.']),[v,setV]=useState('');
 const go=c=>{c=c.trim().toLowerCase();if(!c)return;setLog(l=>c==='clear'?[]:[...l,`$ ${c}\n${Object.hasOwn(run,c)?run[c]():'Unknown command. Try "help".'}`])};
 return <><div className="panel overflow-hidden font-mono text-[13px]"><div className="border-b border-white/10 px-4 py-2 text-[#aaa0cc]">visitor@yasir: ~</div>
  <div ref={e=>{if(e)e.scrollTop=e.scrollHeight}} aria-live="polite" className="h-64 space-y-3 overflow-auto whitespace-pre-wrap break-words p-4 leading-6">{log.map((l,i)=><p key={i}>{l}</p>)}</div>
  <form className="flex gap-2 border-t border-white/10 px-4 py-3 text-emerald-300" onSubmit={e=>{e.preventDefault();go(v);setV('')}}>$<input id="cmd" value={v} onChange={e=>setV(e.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck="false" placeholder="help" className="min-w-0 flex-1 bg-transparent text-white outline-none"/></form></div>
  <div className="mt-3 flex flex-wrap gap-2">{Object.keys(run).map(c=><button key={c} className="btn font-mono font-normal" onClick={()=>go(c)}>{c}</button>)}</div></>}

function Resume(){
 const[dl,set]=useState(null),[label,setL]=useState('Download résumé');
 useEffect(()=>{let live=true;(async()=>{const d=window.claude?.use?await window.claude.use('downloads'):false;if(live&&d!==null)set(()=>d)})();return()=>{live=false}},[]);
 if(dl===null)return null;
 const go=async()=>{try{setL('Preparing…');
  if(!window.jspdf)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=ok;s.onerror=()=>{s.remove();no()};document.head.append(s)});
  const d=new window.jspdf.jsPDF({unit:'pt',format:'letter'});let y=54;
  const line=(t,size=10,b=false)=>{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(size);for(const l of d.splitTextToSize(t.replace(/–/g,'-'),504)){if(y>740){d.addPage();y=54}d.text(l,54,y);y+=size*1.35}};
  line('YASIR HUSSAIN',20,true);line('Senior Platform Engineer (DevOps)',12);line('Bay Area, CA | '+EMAIL);y+=10;line('SKILLS',12,true);Object.entries(SKILLS).forEach(([g,l])=>line(g+': '+l.join(', ')));y+=10;line('EXPERIENCE',12,true);
  JOBS.forEach(j=>{line(`${j.co} | ${j.role}`,11,true);line(`${j.when} | ${j.place}`);j.items.forEach(t=>line('• '+t));y+=8});line('EDUCATION AND CERTIFICATIONS',12,true);CERTS.forEach(c=>line(c.join(', ')));
  const data=d.output('blob'),filename='Yasir Hussain Resume.pdf';
  if(dl)await dl.save({filename,data});else{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click()}setL('Download résumé')}catch{setL('Not saved, try again')}};
 return <button className="btn" onClick={go}>{label}</button>}

const PHR=['Kubernetes on AWS EKS','terraform apply, not click-ops','zero-downtime canary releases','metrics, alerts, faster recovery'];
function Typed(){const[[p,n,d],set]=useState([0,PHR[0].length,-1]);
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t=setTimeout(()=>set(n+d<0?[(p+1)%PHR.length,0,1]:n+d>PHR[p].length?[p,n,-1]:[p,n+d,d]),d>0&&n===PHR[p].length?1800:d>0?55:28);return()=>clearTimeout(t)},[p,n,d]);
 return <p className="mt-4 min-h-[26px] font-mono text-[15px] text-emerald-300">{PHR[p].slice(0,n)}<span className="animate-pulse">▍</span></p>}

const stars=Array.from({length:90},(_,i)=>`${(i*73.7)%100}vw ${(i*41.3+(i%7)*9)%100}vh 0 ${i%9?0:1}px rgba(233,226,255,${.2+(i%5)/10})`).join(',');
const Sec=({id,title,lead,children})=><section id={id} className="mx-auto max-w-6xl px-5 pt-24"><h2 className="h2">{title}</h2><p className="lead">{lead}</p>{children}</section>;
function App(){const[c,setC]=useState('Copy email');
 return <>
  <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 -z-10 h-px w-px rounded-full" style={{boxShadow:stars}}/>
  <nav className="sticky top-0 z-10 border-b border-white/10 bg-[#0e0a1f]/85 backdrop-blur"><div className="mx-auto flex h-16 max-w-6xl items-center gap-5 px-5"><b className="mr-auto font-display text-2xl font-extrabold text-fuchsia-400">yh.</b>
   <div className="flex gap-4 overflow-x-auto text-sm text-[#aaa0cc] sm:gap-7">{[['about','About'],['pipeline','Pipeline'],['work','Experience'],['skills','Skills'],['terminal','Terminal'],['contact','Contact']].map(([h,l])=><a key={h} href={'#'+h} className="whitespace-nowrap hover:text-white">{l}</a>)}</div></div></nav>
  <header className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
   <div><p className="text-lg text-[#aaa0cc]">Hi there 👋 I'm</p><h1 className="mb-4 mt-2 text-[clamp(52px,8vw,96px)] font-extrabold leading-[.95] tracking-[-.035em]">Yasir<br/><span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-400 bg-clip-text text-transparent">Hussain</span></h1>
    <p className="font-display text-2xl text-violet-400">Senior Platform Engineer (DevOps)</p><Typed/><p className="mt-3 max-w-[52ch] leading-relaxed text-[#aaa0cc]">8+ years building the platforms that let engineering teams ship faster and with more confidence. Based in the Bay Area.</p>
    <div className="mt-7 flex flex-wrap gap-3"><a className="btn hot" href="#work">See my work</a><Resume/><a className="btn" href="#contact">Get in touch</a></div></div>
   <Cluster/></header>
  <Sec id="about" title="I remove the manual work between code and production" lead="I design, automate and run infrastructure for high-availability environments, mostly Kubernetes, Terraform and AWS, with engineering, security and product teams.">
   <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{[['70%','less manual provisioning time'],['50+','microservices on EKS clusters I built'],['~40%','smaller Docker images'],['30%','lower mean time to recovery']].map(([n,l])=><div key={n} className="panel p-6"><b className="font-display text-5xl font-extrabold">{n}</b><p className="mt-2 text-sm text-[#aaa0cc]">{l}</p></div>)}</div></Sec>
  <Sec id="pipeline" title="How I ship" lead="Pick a stage to see what I've done there."><Pipeline/></Sec>
  <Sec id="work" title="Experience" lead="My rollout history, newest release first."><div className="space-y-5">{JOBS.map(j=><Job key={j.v} j={j}/>)}</div></Sec>
  <Sec id="skills" title="Skills" lead="Filter by area."><Skills/><h3 className="mb-4 mt-16 text-3xl font-extrabold">Certifications and education</h3><ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{CERTS.map(([a,b])=><li key={a} className="panel p-4">{a}<small className="block text-[#aaa0cc]">{b}</small></li>)}</ul></Sec>
  <Sec id="terminal" title="Prefer a terminal?" lead="Type a command, or tap one below."><Terminal/></Sec>
  <section id="contact" className="mx-auto max-w-6xl px-5 py-24 text-center"><h2 className="h2">Let's build something reliable</h2><p className="my-4 text-[#aaa0cc]">Open to conversations about platform and DevOps work.</p><span id="mail" className="mb-6 block break-words font-display text-[clamp(20px,4.6vw,44px)] font-extrabold">{EMAIL}</span><button className="btn hot" onClick={e=>copy(e,setC)}>{c}</button></section>
  <footer className="border-t border-white/10 p-5 text-center text-sm text-[#aaa0cc]">Yasir Hussain, 2026</footer>
 </>}
createRoot(document.getElementById('root')).render(<App/>);
