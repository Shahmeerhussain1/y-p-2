import {useEffect,useRef,useState} from 'react';
const N=18,COL=[[169,123,255],[79,227,181],[238,114,230],[255,190,85]];
const rgb=(c,k=1)=>`rgb(${c.map(v=>Math.min(255,v*k)|0)})`;
/* a shaded isometric cube with container ridges and a status light */
function cube(x,px,py,s,c,ghost){
 const P=(a,b)=>[px+a*s,py+b*s],T=P(0,-1),R=P(.87,-.5),M=P(0,0),L=P(-.87,-.5),BR=P(.87,.5),B=P(0,1),BL=P(-.87,.5);
 const poly=(p,f)=>{x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();if(!ghost){x.fillStyle=f;x.fill()}x.stroke()};
 x.lineWidth=1;x.setLineDash(ghost?[3,3]:[]);x.strokeStyle=ghost?'#ff6b7d':rgb(c,1.45);
 poly([T,R,M,L],rgb(c,1.15));poly([L,M,B,BL],rgb(c,.62));poly([M,R,BR,B],rgb(c,.4));x.setLineDash([]);
 if(ghost)return;
 x.strokeStyle='rgba(255,255,255,.22)';x.beginPath();
 for(const f of[.25,.5,.75]){x.moveTo(px-.87*s*(1-f),py-.5*s*(1-f));x.lineTo(px-.87*s*(1-f),py-.5*s*(1-f)+s);x.moveTo(px+.87*s*f,py-.5*s*f);x.lineTo(px+.87*s*f,py-.5*s*f+s)}
 x.moveTo(...P(-.43,-.75));x.lineTo(...P(.43,-.25));x.stroke();
 x.fillStyle='#eafff6';x.beginPath();x.arc(px+.62*s,py+.33*s,Math.max(1,s*.09),0,7);x.fill();
}
export default function Cluster(){
 const ref=useRef(),api=useRef({}),[msg,setMsg]=useState('Demo cluster: 18 of 18 pods healthy. Click a cube to break it.'),[up,setUp]=useState(N);
 useEffect(()=>{
  const c=ref.current,x=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let w,h,raf,t=0,mx=0,my=0,rolling=false,seen=true,timers=[];
  const pods=Array.from({length:N},(_,i)=>({a:(i%(N/2))/(N/2)*6.283+(i<N/2?0:.35),ring:i<N/2?0:1,dead:false,born:-999,v:0,x:0,y:0}));
  const later=(f,ms)=>timers.push(setTimeout(f,ms)),redraw=()=>calm&&draw(t),count=()=>setUp(pods.filter(p=>!p.dead).length);
  const kill=p=>{if(rolling||p.dead)return;p.dead=true;count();setMsg(`pod-${pods.indexOf(p)+1} deleted. The controller is replacing it.`);redraw();
   later(()=>{p.dead=false;p.born=t;count();if(!pods.some(q=>q.dead))setMsg('Self-healed: 18 of 18 pods healthy.');redraw()},1500)};
  api.current.kill=()=>{const l=pods.filter(p=>!p.dead);l.length&&kill(l[Math.random()*l.length|0])};
  api.current.roll=()=>{if(rolling||pods.some(p=>p.dead))return;rolling=true;const v=pods[0].v+1;let d=0;
   [[2,'Canary: 2 pods on the new version. Watching metrics.'],[9,'Metrics healthy. Half the fleet updated.'],[18,'Rollout complete: 18 of 18 updated.']].forEach(([n,m],i)=>later(()=>{for(;d<n;d++){pods[d].v=v;pods[d].born=t}setMsg(m);redraw();if(n===18)rolling=false},i*1100))};
  function draw(now){
   t=now;x.clearRect(0,0,w,h);const cx=w/2,cy=h/2+4,R=Math.min(w*.45,h*.56),u=Math.min(w,h)/430;
   const g=x.createRadialGradient(cx,cy,0,cx,cy,R*1.1);g.addColorStop(0,'rgba(122,71,232,.34)');g.addColorStop(1,'rgba(122,71,232,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
   const rings=[R*.6,R];rings.forEach((r,i)=>{x.strokeStyle='rgba(169,123,255,.28)';x.setLineDash(i?[2,7]:[10,6]);x.lineDashOffset=(i?1:-1)*t/90;x.beginPath();x.ellipse(cx+mx*8,cy+my*8,r,r*.55,0,0,7);x.stroke()});x.setLineDash([]);
   for(const p of pods){const a=p.a+t/(p.ring?16000:-12000),r=rings[p.ring];p.x=cx+Math.cos(a)*r+mx*(p.ring?22:12);p.y=cy+Math.sin(a)*r*.55+my*(p.ring?18:10)}
   const core=()=>{const s=46*u;cube(x,cx,cy+s*.15,s,[122,71,232]);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font=`700 ${15*u}px "JetBrains Mono"`;x.fillText('EKS',cx,cy-s*.3);};
   let done=false;
   for(const p of[...pods].sort((a,b)=>a.y-b.y)){
    if(!done&&p.y>cy){core();done=true}
    const col=COL[p.v%4],d=(p.y-cy)/R+.55,s=(13+d*8)*u,grow=Math.min(1,(t-p.born)/450);
    x.strokeStyle=rgb(col).replace('rgb','rgba').replace(')',',.22)');x.lineWidth=1;x.beginPath();x.moveTo(cx,cy);x.lineTo(p.x,p.y);x.stroke();
    if(!p.dead&&!calm){const f=(t/1700+p.a)%1;x.fillStyle=rgb(col,1.3);x.fillRect(cx+(p.x-cx)*f-1.5,cy+(p.y-cy)*f-1.5,3,3)}
    cube(x,p.x,p.y,s*Math.max(.15,grow),col,p.dead)}
   if(!done)core();
  }
  const loop=n=>{if(seen)draw(n);raf=requestAnimationFrame(loop)};
  const size=()=>{const r=Math.min(devicePixelRatio||1,2);w=c.clientWidth;h=c.clientHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);redraw()};
  const move=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};
  c.onclick=e=>{const b=c.getBoundingClientRect();const p=pods.find(p=>Math.hypot(p.x-e.clientX+b.left,p.y-e.clientY+b.top)<22);p&&kill(p)};
  const io=new IntersectionObserver(([e])=>seen=e.isIntersecting);io.observe(c);
  size();addEventListener('resize',size);addEventListener('pointermove',move);
  if(calm)document.fonts.ready.then(()=>draw(0));else raf=requestAnimationFrame(loop);
  return()=>{cancelAnimationFrame(raf);timers.forEach(clearTimeout);io.disconnect();removeEventListener('resize',size);removeEventListener('pointermove',move)};
 },[]);
 return <div>
  <div className="panel overflow-hidden">
   <div className="flex justify-between border-b border-white/10 px-4 py-2.5 font-mono text-[11px] text-[#aaa0cc]"><span>cluster: demo / namespace: portfolio</span><span className={up<N?'text-rose-400':'text-emerald-300'}>● {up}/{N} ready</span></div>
   <canvas ref={ref} className="block h-[340px] w-full cursor-pointer md:h-[420px]" role="img" aria-label="Cube pods orbiting a control plane"/>
   <p aria-live="polite" className="min-h-[52px] border-t border-white/10 px-4 py-3 font-mono text-xs text-[#aaa0cc]">{msg}</p>
  </div>
  <div className="mt-3 flex flex-wrap justify-center gap-3"><button className="btn" onClick={()=>api.current.kill()}>Delete a pod</button><button className="btn" onClick={()=>api.current.roll()}>Run a canary rollout</button></div>
 </div>;
}
