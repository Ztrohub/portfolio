'use strict';
const $=s=>document.querySelector(s),root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
/* ---------- unplug switch ---------- */
const net={on:true};
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),3200)}
function setNet(on,msg){
  if(on===net.on)return;net.on=on;root.classList.toggle('off',!on);toast(msg);
  $('meta[name=theme-color]').content=on?'#fdfdfb':'#131a5e';
  $('#plug').setAttribute('aria-pressed',!on);$('#plugText').textContent=on?'Unplug this site':'Plug back in';wake();
}
$('#plug').onclick=()=>{if(!net.on&&!navigator.onLine){toast('Your device is really offline. The page still works.');return}setNet(!net.on,net.on?'Unplugged. Everything still works.':'Back online.')};
addEventListener('offline',()=>setNet(false,'Your connection dropped. This page keeps working.'));
addEventListener('online',()=>setNet(true,'Back online.'));

/* ---------- autoscaling name ---------- */
const nameEl=$('#name');let rows=[],fs=100,target=null,raf=0;
const W=[50,75,100,125,150];
// Past the font's widest setting (150) the letter is stretched, so wide screens still have room to scale
const MAX=360;
const adv=(l,w)=>{if(w>150)return l.a[4]*w/150;const i=Math.min(3,Math.max(0,Math.floor((w-50)/25))),t=(w-W[i])/25;return l.a[i]+(l.a[i+1]-l.a[i])*t};
function measure(){
  const p=document.createElement('span');p.style.cssText='position:absolute;visibility:hidden;font:900 200px Anybody';document.body.append(p);
  rows=['LUKAS','BUDI','SALEH'].map(word=>{
    const el=document.createElement('div');el.className='row';
    const ls=[...word].map(c=>{const s=document.createElement('span'),g=document.createElement('i');g.textContent=c;s.append(g);el.append(s);p.textContent=c;
      return{el:s,g,load:0,w:100,a:W.map(w=>{p.style.fontStretch=w+'%';return p.getBoundingClientRect().width/200})}});
    return{el,ls}});
  p.remove();nameEl.replaceChildren(...rows.map(r=>r.el));fit();
}
function fit(){
  if(!rows.length)return;
  const cw=nameEl.clientWidth,h1=nameEl.parentElement;nameEl.style.fontSize='10px';
  const hh=h1.clientHeight;
  // tallest type that fits the space and still leaves every row room to grow and shrink
  const byW=Math.min(...rows.map(r=>cw/r.ls.reduce((s,l)=>s+adv(l,66),0)));
  fs=Math.min(byW,hh/3/.8);nameEl.style.fontSize=fs+'px';draw(true);
}
const want=(l,b)=>Math.min(MAX,Math.max(50,b*(1+l.load*1.3)));
function solve(ls,cw){
  // binary search the base width so the row always fills the container exactly
  let lo=10,hi=MAX;const width=b=>ls.reduce((s,l)=>s+adv(l,want(l,b))*fs,0);
  for(let i=0;i<22;i++){const m=(lo+hi)/2;width(m)<cw?lo=m:hi=m}
  return lo;
}
function draw(now){
  const cw=nameEl.clientWidth;let moving=false;
  const box=nameEl.getBoundingClientRect();
  for(const r of rows){
    const ry=(r.el.offsetTop+r.el.offsetHeight/2-nameEl.offsetTop)/Math.max(1,box.height);
    r.ls.forEach((l,i)=>{
      const x=(i+.5)/r.ls.length;let g=0;
      if(target&&net.on){const dx=(x-target.x)*r.ls.length*.75,dy=(ry-target.y)*2.4;g=Math.exp(-dx*dx-dy*dy)}
      const d=g-l.load;l.load+=now||calm.matches?d:d*.16;if(Math.abs(d)>.004)moving=true;
    });
    const b=solve(r.ls,cw);let sum=0;
    r.ls.forEach(l=>{const goal=net.on?want(l,b):50;const d=goal-l.w;l.w+=now||calm.matches?d:d*.28;if(Math.abs(d)>.2)moving=true;sum+=adv(l,l.w)*fs});
    const pad=net.on?Math.max(0,cw-sum)/r.ls.length:0;
    r.ls.forEach(l=>{const k=Math.max(1,l.w/150),w=adv(l,l.w)*fs+pad;l.el.style.fontStretch=Math.min(150,l.w).toFixed(1)+'%';l.el.style.width=w.toFixed(1)+'px';l.g.style.width=(w/k).toFixed(1)+'px';l.g.style.transform=k>1?`scaleX(${k.toFixed(3)})`:''});
  }
  return moving;
}
function tick(){raf=0;if(draw())wake()}
function wake(){if(!raf&&rows.length)raf=requestAnimationFrame(tick)}
const aim=e=>{const b=nameEl.getBoundingClientRect();target={x:(e.clientX-b.left)/b.width,y:(e.clientY-b.top)/b.height};touched=true;wake()};
let touched=false;
nameEl.addEventListener('pointermove',aim);nameEl.addEventListener('pointerdown',aim);
nameEl.addEventListener('pointerleave',()=>{target=null;wake()});nameEl.addEventListener('pointercancel',()=>{target=null;wake()});
function sweep(){ // one pass of traffic on load, so the idea is visible without a pointer
  if(calm.matches)return;const t0=performance.now();
  (function go(t){if(touched)return;const k=(t-t0)/2200;if(k>1){target=null;wake();return}target={x:k*1.3-.15,y:.15+k*.7};wake();requestAnimationFrame(go)})(t0);
}
document.fonts.load('900 100px Anybody').then(()=>{measure();sweep();let w=0;new ResizeObserver(()=>{const k=nameEl.clientWidth+'x'+innerHeight;if(k!==w){w=k;fit()}}).observe(nameEl.parentElement)});
new IntersectionObserver(e=>$('.who').classList.toggle('show',!e[0].isIntersecting),{rootMargin:'-70px 0px 0px'}).observe($('#name'));

/* ---------- experience ---------- */
$('#xp').innerHTML=[
  ['Software Development Staff','PT Japfa Comfeed Indonesia Tbk, Sidoarjo','Jul 2024 to Apr 2026',54,22,['Led end-to-end backend development, from complex requirements to deployment, and guided the team through releases.','Improved features and performance of large-scale national applications with Node.js, Express, PostgreSQL and Redis.','Built and maintained secure internal applications with deep ERP integrations.','Managed scaling and security on AWS, with DevOps practices and automated testing.']],
  ['Cloud Researcher','Snamcolab (iSTTS), Surabaya','Mar 2023 to Jan 2024',38,11,['Designed and deployed scalable cloud architectures for machine learning workloads on Google Cloud.','Wrote technical documentation on cloud laboratory methods and engineering decisions.']],
  ['Site Reliability Engineer Intern','PT Data Sinergitama Jaya Tbk (Elitery), Jakarta','Nov to Dec 2022',34,2,['Built secure cloud architectures to strict client requirements.','Delivered several infrastructure projects on AWS and Google Cloud.']],
  ['Freelance Software Developer','CV Asia Teknik Sejahtera, Surabaya','Jun to Aug 2022',29,3,['Built a C# desktop point of sale with Crystal Reports.','Built a Laravel web app for client service records.','Designed the MySQL databases behind both.']],
  ['Junior Laboratory Teaching Assistant','iSTTS, Surabaya','Jul 2021 to Jun 2022',18,12,['Tutored students in C++, MySQL, Java and Laravel.','Marked assignments and tests, and followed up on progress.']],
  ['Bachelor in Informatics Engineering','Institut Sains dan Teknologi Terpadu Surabaya','2020 to 2024',0,60,['Graduated with a GPA of 3.95.'],1]
].map(([r,c,d,s,l,b,st],i)=>`<details class="${st?'study':''}" ${i?'':'open'}><summary><span class="bar" style="margin-left:${s/.84}%;width:${l/.84}%"></span><span class="job-t"><b>${r}</b><span>${c}</span><span class="d">${d}</span></span></summary><ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul></details>`).join('');

/* ---------- 3D stages: layers separate as they scroll in, and lean towards the pointer ---------- */
{
  const stages=[...document.querySelectorAll('.stage')].map(el=>({el,x:0,y:0,tx:0,ty:0,o:1,near:false}));let id=0;
  const step=()=>{
    id=0;let again=false;
    for(const s of stages){
      if(!s.near)continue;
      const r=s.el.getBoundingClientRect(),goal=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.75)));
      for(const [k,t] of [['x',s.tx],['y',s.ty],['o',goal]]){const d=t-s[k];if(Math.abs(d)>.002){s[k]+=d*.12;again=true}else s[k]=t}
      s.el.style.setProperty('--x',s.x.toFixed(3));s.el.style.setProperty('--y',s.y.toFixed(3));s.el.style.setProperty('--o',s.o.toFixed(3));
    }
    if(again)go();
  };
  const go=()=>{if(!id)id=requestAnimationFrame(step)};
  if(!calm.matches){
    const io=new IntersectionObserver(es=>{es.forEach(e=>{stages.find(s=>s.el===e.target).near=e.isIntersecting});go()},{rootMargin:'100px'});
    for(const s of stages){io.observe(s.el);
      s.el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=s.el.getBoundingClientRect();s.tx=(e.clientX-r.left)/r.width*2-1;s.ty=(e.clientY-r.top)/r.height*2-1;go()});
      s.el.addEventListener('pointerleave',()=>{s.tx=s.ty=0;go()})}
    addEventListener('scroll',go,{passive:true});addEventListener('resize',go);
  }
  const box=$('#zoom');
  document.addEventListener('click',e=>{const b=e.target.closest('.shot');if(!b)return;const i=b.querySelector('img');$('#zoomImg').src=i.src;$('#zoomImg').alt=i.alt;$('#zoomCap').textContent=i.alt;box.showModal()});
  $('#zoomX').onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};
}
if(!navigator.onLine)setNet(false,'You are offline. This page still works.');
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
