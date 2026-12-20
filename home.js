var EN=document.documentElement.lang==='en';
{


const still=document.documentElement.classList.contains('still')||/ibraStill.?1/.test(JSON.stringify(localStorage))||matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.rv,#cmp').forEach(el=>still?el.classList.add('on'):io.observe(el));
// count-up
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;nio.unobserve(e.target);const b=e.target,to=+b.dataset.to,d=String(to).includes('.')?1:0,t0=performance.now();
 const f=t=>{const p=Math.min(1,(t-t0)/1200),v=(to*(1-Math.pow(1-p,3))).toFixed(d);b.textContent=(b.dataset.pre||'')+v+(b.dataset.suf||'');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.5});
if(!still)document.querySelectorAll('[data-to]').forEach(b=>nio.observe(b));
// sticky phone
const imgs=document.querySelectorAll('.sticky img'),sts=document.querySelectorAll('.aw-steps .aw-st');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=+e.target.dataset.i;sts.forEach(s=>s.classList.toggle('on',s===e.target));imgs.forEach((m,k)=>m.classList.toggle('on',k===i))}),{rootMargin:'-48% 0px -48% 0px'});
sts.forEach(s=>sio.observe(s));

}
{

(()=>{
const still=document.documentElement.classList.contains('still')||/ibraStill.?1/.test(JSON.stringify(localStorage))||matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
/* hero: phone + delta follow the pointer */
const stage=document.getElementById('stage');
if(stage&&fine&&!still)addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 stage.style.setProperty('--ry',((EN?8:-8)-x*14)+'deg');stage.style.setProperty('--rx',(4+y*8)+'deg');
 stage.style.setProperty('--dy',((EN?-24:24)-x*30)+'deg');stage.style.setProperty('--dx',(-10+y*14)+'deg')},{passive:true});

/* the body builds: rings sampled from Avi's real silhouette */
const cv=document.getElementById('body3d');
if(cv){const ctx=cv.getContext('2d'),img=new Image();const go=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){go.disconnect();img.src=cv.dataset.src}},{rootMargin:'800px 0px'});go.observe(cv);
 const pin=document.querySelector('#proof .pin'),wk=document.getElementById('wk'),
  nums=[...document.querySelectorAll('#proof [data-v]')],tS=document.getElementById('tS'),tW=document.getElementById('tW'),
  tagS=document.querySelector('.tag.ts'),tagW=document.querySelector('.tag.tw'),tagF=document.querySelector('.tag.tf'),tF=document.getElementById('tF');
 let rings=[],W=450,H=600,top=0,bot=H,shY=0,waY=0,hiY=0,drag=0,yaw=0,t=still?1:0;
 img.onload=()=>{const o=document.createElement('canvas');o.width=W=img.naturalWidth;o.height=H=img.naturalHeight;const c=o.getContext('2d');c.drawImage(img,0,0);
  const d=c.getImageData(0,0,W,H).data,on=(x,y)=>{const i=(y*W+x)*4;return d[i]+d[i+1]+d[i+2]>3*42};
  let rows=[];for(let y=0;y<H;y+=9){let segs=[],a=-1;for(let x=0;x<W;x++){const v=on(x,y);if(v&&a<0)a=x;if(!v&&a>=0){if(x-a>3)segs.push([a,x-1]);a=-1}}if(a>=0)segs.push([a,W-1]);if(segs.length)rows.push([y,segs])}
  top=rows[0][0];bot=rows[rows.length-1][0];const fh=bot-top;
  // fixed anatomical fractions of the figure (head-top to feet): shoulders .2, waist .58
  const near=f=>rows.reduce((m,[y])=>Math.abs(y-(top+fh*f))<Math.abs(m-(top+fh*f))?y:m,top);shY=near(.265);waY=near(.58);hiY=near(.68);
  rings=rows.flatMap(([y,s])=>{const wmax=Math.max(...s.map(([a,b])=>b-a));return s.map(([a,b])=>({y,c:(a+b)/2,h:(b-a)/2,torso:b-a===wmax}))});draw()};
 // honest growth: +5.5cm on ~120cm shoulders = +4.6%, −4cm on ~85cm waist = −4.7% (cut −2.7% + waist −2%)
 const scaleAt=(y,tt=t,torso=true)=>{const cut=-.027*Math.min(1,Math.max(0,(y-shY)/(H*.08))),sh=Math.exp(-(((y-shY)/(H*.07))**2))*.046,wa=torso?Math.exp(-(((y-waY)/(H*.06))**2))*-.02:0;return 1+tt*(sh+wa+cut)};
 function draw(){if(!rings.length)return;const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);
  if(cv.width!==Math.round(r.width*dpr)){cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr)}
  const Wc=cv.width,Hc=cv.height,sc=Math.min(Wc/(W*.9),Hc/((bot-top)*1.08)),cx=Wc/2,cy=Hc/2,mid=(top+bot)/2;
  const tor=rings.filter(g=>g.torso&&g.y>shY&&g.y<waY),ax=tor.reduce((a,g)=>a+g.c,0)/(tor.length||1);
  const wr=rings.find(g=>g.y===waY&&g.torso),dep=wr?wr.h:W*.12;
  // honest, row by row: shoulders +4.6%, waist −4.7%, hips −2.5%. Nothing below the waist grows.
  const g2=(y,c,s)=>Math.exp(-(((y-c)/(H*s))**2)),S=y=>{const ch=shY+H*.08,k=y<shY?.18*g2(y,shY,.06):y<ch?.18:y<waY?.18-.34*(y-ch)/(waY-ch):y<hiY?-.16+.04*(y-waY)/(hiY-waY):-.12+.06*Math.min(1,(y-hiY)/(H*.15));return 1+t*k};
  ctx.clearRect(0,0,Wc,Hc);const ang=Math.max(-.7,Math.min(.7,yaw-.3)),ca=Math.cos(ang),sa=Math.sin(ang);
  if(t>.02){const gl=ctx.createRadialGradient(cx,cy+(shY-mid)*sc,0,cx,cy+(shY-mid)*sc,W*.4*sc);gl.addColorStop(0,`rgba(232,255,60,${.14*t})`);gl.addColorStop(1,'rgba(232,255,60,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,Wc,Hc)}
  // 4 light levels × (steel, lime) for the front, one faint path for the back
  const F=[0,1,2,3].map(()=>[new Path2D(),new Path2D()]),B=new Path2D(),E={},G={};
  const lx=-.55,lz=.83;// light from the upper left, toward the viewer
  for(const g of rings){const s=S(g.y),lime=Math.abs(g.y-shY)<H*.04&&t>.02,d=Math.min(g.h,dep)*.62,n=Math.max(12,Math.round(g.h/2)),ox=g.c-ax;let prev=null,mn=1e9,mx=-1e9,gm=1e9,gM=-1e9;
   for(let k=0;k<=n;k++){const th=k/n*Math.PI*2,c=Math.cos(th),si=Math.sin(th);
    const P=(sc2)=>{const X=(ox+g.h*c)*sc2,Z=d*si*sc2,x2=X*ca-Z*sa,z2=X*sa+Z*ca,f=1400/(1400-z2*sc);return[cx+x2*sc*f,cy+(g.y-mid)*sc*f]};
    const[px,py]=P(s),[qx]=P(1);mn=Math.min(mn,px);mx=Math.max(mx,px);gm=Math.min(gm,qx);gM=Math.max(gM,qx);
    const nx=c*ca-si*sa,nz=c*sa+si*ca,front=nz>=-.05,lit=Math.max(0,nx*lx+nz*lz),lv=Math.min(3,Math.floor(lit*4));
    if(prev){if(front&&prev[2]){const p=F[lv][lime?1:0];p.moveTo(prev[0],prev[1]);p.lineTo(px,py)}else{B.moveTo(prev[0],prev[1]);B.lineTo(px,py)}}prev=[px,py,front]}
   const e=E[g.y]||(E[g.y]=[1e9,-1e9]);e[0]=Math.min(e[0],mn);e[1]=Math.max(e[1],mx);
   const q=G[g.y]||(G[g.y]=[1e9,-1e9]);q[0]=Math.min(q[0],gm);q[1]=Math.max(q[1],gM);
   if(g.torso&&(g.y===shY||g.y===waY))(g.y===shY?shE=[mn,mx,gm,gM]:waE=[mn,mx,gm,gM])}
  ctx.lineWidth=1.1*dpr;ctx.strokeStyle='rgba(167,173,182,.07)';ctx.stroke(B);
  const al=[.22,.45,.72,.98];F.forEach(([st,li],i)=>{ctx.strokeStyle=`rgba(226,228,234,${al[i]})`;ctx.stroke(st);ctx.strokeStyle=`rgba(232,255,60,${al[i]*(.4+.6*t)})`;ctx.lineWidth=1.4*dpr;ctx.stroke(li);ctx.lineWidth=1.1*dpr});
  const ys=Object.keys(G).map(Number).sort((a,b)=>a-b),Y=y=>cy+(y-mid)*sc;
  // week 0 as a dashed ghost, projected the same way: the gap is the real change, nothing else
  if(t>.03){ctx.save();ctx.setLineDash([3*dpr,5*dpr]);ctx.lineWidth=1*dpr;ctx.strokeStyle=`rgba(255,255,255,${.42*Math.min(1,t*4)})`;
   for(const side of[0,1]){ctx.beginPath();ys.forEach((y,i)=>{const px=G[y][side];i?ctx.lineTo(px,Y(y)):ctx.moveTo(px,Y(y))});ctx.stroke()}ctx.restore();
   for(const[e,yy]of[[shE,shY],[waE,waY]]){if(!e)continue;const T=10*dpr,py=Y(yy);ctx.lineCap='butt';
    for(const side of[0,1]){const b=e[side],a=e[side+2],out=side?1:-1;
     ctx.lineWidth=1*dpr;ctx.strokeStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(b,py);ctx.lineTo(b+out*26*dpr,py);ctx.stroke();
     ctx.lineWidth=2*dpr;ctx.strokeStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.moveTo(a,py-T);ctx.lineTo(a,py+T);ctx.stroke();
     ctx.strokeStyle='#E8FF3C';ctx.beginPath();ctx.moveTo(b,py-T);ctx.lineTo(b,py+T);ctx.stroke()}}}
  if(tagS){tagS.style.top=Y(shY)/dpr+'px';tagW.style.top=Y(waY)/dpr+'px'}}
 let shE=null,waE=null;
 function frame(){if(!pin)return;const r=pin.getBoundingClientRect(),span=r.height-innerHeight;t=still?1:Math.min(1,Math.max(0,-r.top/(span*.85)));
  const e=1-Math.pow(1-t,2);wk.textContent=Math.round(t*7);
  nums.forEach(b=>{const v=+b.dataset.v,d=String(v).includes('.')?1:0;b.textContent=(b.dataset.pre||'')+(v*e).toFixed(d)+(b.dataset.suf||'')});
  tS.textContent=EN?'+'+(2.2*e).toFixed(1)+' in':'\u2066+'+(5.5*e).toFixed(1)+'\u2069 ס״מ';tW.textContent=EN?'−'+(1.6*e).toFixed(1)+' in':'\u2066−'+(4*e).toFixed(1).replace(/\.0$/,'')+'\u2069 ס״מ';if(tF)tF.textContent='−'+Math.round(3*e)+'% שומן';draw()}
 let qd=0;const q=()=>{if(qd||!rings.length)return;const r=pin.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;qd=1;requestAnimationFrame(()=>{qd=0;frame()})};addEventListener('scroll',q,{passive:true});addEventListener('resize',q);
 let x0=null,y0=0;cv.parentNode.addEventListener('pointerdown',e=>{x0=e.clientX;y0=yaw});addEventListener('pointerup',()=>x0=null);
 addEventListener('pointermove',e=>{if(x0===null)return;yaw=y0+(e.clientX-x0)/180;requestAnimationFrame(draw)},{passive:true});
 img.addEventListener('load',frame)}

/* the staircase rises with scroll */
const st=document.getElementById('stair');
if(st&&!still){const f=()=>{const r=st.getBoundingClientRect();st.style.setProperty('--p',Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight*.55))).toFixed(3))};addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f()}
})();
(()=>{const d=document.getElementById('day2');if(!d)return;const still=document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sl=[...d.querySelectorAll('.slot')],n=sl.length;
 const f=()=>{const r=d.getBoundingClientRect(),p=still?1:Math.min(1,Math.max(0,(innerHeight*.7-r.top)/(r.height+innerHeight*.15)));d.style.setProperty('--p',p.toFixed(3));
  const i=Math.min(n-1,Math.floor(p*(n-1)+.5));sl.forEach((s,k)=>{s.classList.toggle('on',k===i);s.classList.toggle('past',k<i)})};
 addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f()})();
(()=>{const hd=document.querySelector('.hd');if(!hd)return;const links=[...hd.querySelectorAll('nav a')],secs=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 const f=()=>{hd.classList.toggle('sm',scrollY>40);let cur=-1,best=-1e9;secs.forEach((s,i)=>{const t=s.getBoundingClientRect().top;if(t<innerHeight*.4&&t>best){best=t;cur=i}});links.forEach((a,i)=>a.classList.toggle('cur',i===cur))};
 addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f()})();


}
{
addEventListener("load",()=>setTimeout(()=>{const b=document.createElement("script");b.src="https://static.cloudflareinsights.com/beacon.min.js";b.dataset.cfBeacon='{"token": "fe5b6108d110456cb948bc678babeaf3"}';document.body.appendChild(b)},2500))
}
{

(()=>{
const still=document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const prog=el=>{const r=el.getBoundingClientRect(),span=r.height-innerHeight;return span<=0?1:Math.min(1,Math.max(0,-r.top/span))};
const seg=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a)));
/* one coach: four strands converge into the delta */
const one=document.getElementById('one');
if(one){const sds=[...one.querySelectorAll('.sd')],nds=[...one.querySelectorAll('.nd')],hs=[...one.querySelectorAll('.one-h')],sub=one.querySelector('.one-sub'),svg=one.querySelector('.one-svg');
 sds.forEach(s=>s.style.setProperty('--L',s.getTotalLength().toFixed(0)));
 const f=()=>{const p=still?1:prog(one);
  sds.forEach((s,i)=>{const d=seg(p,.06+i*.06,.42+i*.04);s.style.setProperty('--d',d.toFixed(3));s.classList.toggle('in',d>=1);nds[i].classList.toggle('in',d>0)});
  const a=seg(p,.55,.78);svg.style.setProperty('--o',a.toFixed(3));svg.style.setProperty('--s',(1-a).toFixed(3));svg.classList.toggle('done',a>=1&&!still);
  const k=p<.3?0:p<.58?1:2;hs.forEach((h,i)=>h.classList.toggle('on',i===k));sub.classList.toggle('on',k===2)};
 addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});addEventListener('resize',f);f()}
/* the season: a plan that keeps going */
const lf=document.getElementById('lf');
 if(lf){const L=w=>34+w*5.2,W=[];
  // the weights over the cut as one step line: a missed week stays flat, vacation waits, the return dips and climbs back
  [1,2,3].forEach(w=>W.push({n:w,h:L(w)}));
  W.push({n:4,h:L(3),c:'fell',tg:EN?'Sick':'חולה',k:'fell'});
  [4,5,6,7].forEach((w,i)=>W.push({n:w,h:L(w),k:i?'go':'fell',tg:i?'':(EN?'Again':'שוב'),m:1}));
  W.push({n:'',h:L(7),c:'off',tg:EN?'Vacation':'חופשה',k:'off'},{n:'',h:L(7),c:'off',k:'off'});
  [[8,.85],[9,.9],[10,.95]].forEach(([w,r])=>W.push({n:w,h:L(7)*r,tg:Math.round(r*100)+'%',m:1,k:'ramp'}));
  W.push({n:11,h:L(7),k:'ramp'},{n:12,h:L(8),k:'end'});[0,1,2].forEach(i=>W.push({n:'',h:L(8)+2+i*3,c:'next',tg:i?'':'Lean Bulk',m:1,k:'end'}));
  const life=document.getElementById('life'),caps=[...document.querySelectorAll('.lf-cap span')],rtl=getComputedStyle(lf).direction==='rtl';
  const lo=Math.min(...W.map(w=>w.h)),hi=Math.max(...W.map(w=>w.h));
  const build=()=>{const w=lf.clientWidth,h=lf.clientHeight,top=34,bot=30,n=W.length,sw=w/n;
   const X=i=>rtl?w-i*sw:i*sw,Y=v=>top+(.92-(v-lo)/(hi-lo||1)*.85)*(h-top-bot);
   let o=`<svg width="${w}" height="${h}" aria-hidden="true"><line class="ax" x1="0" x2="${w}" y1="${h-bot}" y2="${h-bot}"/>`;o+=`<text class="yl" x="${rtl?w:0}" y="12">${EN?'↑ The weights you lift':'↑ המשקלים שאתה מרים'}</text>`;
   let dt='';W.forEach((d,i)=>{const p=i?W[i-1].h:d.h,a=X(i),b=X(i+1),y=Y(d.h),cx=(a+b)/2;
    o+=`<path data-i="${i}" class="sg ${d.c||''}" pathLength="1" d="M${a},${Y(p)} L${a},${y} L${b},${y}"/>`;
    if(!d.c)dt+=`<circle data-i="${i}" class="dt" cx="${b}" cy="${y}" r="4"/>`;
    if(d.tg)o+=`<text data-i="${i}" class="tg${d.m?' m':''}${d.c?' q':''}" x="${cx}" y="${d.c==='fell'?y+26:y-(d.c?20:14)}">${d.tg}</text>`;
    if(d.n!=='')o+=`<text class="wn" x="${cx}" y="${h-8}"><tspan class="wl">${EN?'Week ':'שבוע '}</tspan>${d.n}</text>`});
   lf.innerHTML=o+dt+'</svg>';f()};
  const f=()=>{const p=still?1:prog(life),n=Math.round(seg(p,.04,.9)*W.length);let head=-1;
   for(let i=0;i<n;i++)if(!W[i].c)head=i;
   lf.querySelectorAll('[data-i]').forEach(e=>{const i=+e.dataset.i;e.classList.toggle('in',i<n);e.classList.toggle('head',i===head)});
   const k=n?W[n-1].k||'go':'go';caps.forEach(c=>c.classList.toggle('on',c.dataset.k===k))};
  new ResizeObserver(build).observe(lf);
 addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f()}
})();

}
{

(()=>{
const still=document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
try{sessionStorage.setItem('ibraIntro','1')}catch(e){}
const it=document.getElementById('intro');if(it)setTimeout(()=>it.remove(),1200);
/* the thread */
const ch=[['one',EN?'All in one place':'הכל במקום אחד'],['how',EN?'Updates every week':'מתעדכן כל שבוע'],['life',EN?'Missed? Keep going':'פספסת? ממשיכים'],['proof',EN?'The result':'התוצאה'],['crew',EN?'With friends':'עם החברים'],['rank',EN?'Three ranks':'שלוש דרגות']].map(([id,t])=>[document.getElementById(id),t]).filter(c=>c[0]);
const rail=document.createElement('div');rail.className='rail';rail.setAttribute('aria-hidden','true');
rail.innerHTML='<div class="fill"></div>'+ch.map((c,i)=>`<i style="top:${i/(ch.length-1)*100}%"></i><b style="top:${i/(ch.length-1)*100}%">${c[1]}</b>`).join('')+'<svg viewBox="14 26 92 74"><path d="M14,26 L56.5,26 L56.5,100 L51,100 Z M63.5,26 L106,26 L69,100 L63.5,100 Z"/></svg>';
const tl=document.createElement('div');tl.className='topline';tl.setAttribute('aria-hidden','true');tl.innerHTML='<i></i>';
document.body.append(rail,tl);const hd=document.querySelector('.hd');if(hd)hd.appendChild(tl);
const dots=[...rail.querySelectorAll('i')],labs=[...rail.querySelectorAll('b')];
const f=()=>{const y=scrollY+innerHeight*.5,tops=ch.map(c=>c[0].offsetTop),end=tops.at(-1)+ch.at(-1)[0].offsetHeight;
 let u=0;for(let i=0;i<ch.length;i++){const a=tops[i],b=i<ch.length-1?tops[i+1]:end;if(y>=a)u=i+Math.min(1,(y-a)/(b-a))*(i<ch.length-1?1:0)}
 const k=Math.min(ch.length-1,u)/(ch.length-1);rail.style.setProperty('--y',(k*100).toFixed(2)+'%');
 rail.classList.toggle('on',y>tops[0]&&scrollY<end);dots.forEach((d,i)=>d.classList.toggle('on',i<=u));labs.forEach((l,i)=>l.classList.toggle('cur',i===Math.min(ch.length-1,Math.floor(u))&&y>tops[0]));
 tl.style.setProperty('--p',(Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight)))*100).toFixed(2)+'%')};
addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});addEventListener('resize',f);f();
})();

}
{

(()=>{const still=document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;if(still)return;
const els=[...document.querySelectorAll('[data-fill]')];
const f=()=>els.forEach(e=>{const r=e.getBoundingClientRect(),H=innerHeight,end=Math.max(H*.35,r.top-(document.documentElement.scrollHeight-H-scrollY)),v=end>=H*.9?1:(H*.9-r.top)/(H*.9-end);e.style.setProperty('--f',Math.min(1,Math.max(0,v)).toFixed(3))});
addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f()})();

// 20.12 — במחשב: "להורדה" וכפתורי החנויות ⇒ QR. בטלפון/מגע ⇒ הקישור כמו שהוא.
{const qd=document.getElementById('qd');
 if(qd&&qd.showModal&&matchMedia('(hover:hover) and (pointer:fine) and (min-width:900px)').matches){
  document.querySelectorAll('.aw-dl,.badge').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();qd.showModal();qd.querySelector('.x').focus()}));
  qd.querySelector('.x').addEventListener('click',()=>qd.close());
  qd.addEventListener('click',e=>{if(e.target===qd)qd.close()})}}
// 20.12 — דרך אחת להוריד בכל רגע: "להורדה" בסרגל נעלם כשתגי החנות על המסך.
{const dl=document.querySelector('.hd .aw-dl'),on=new Set();
 if(dl&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target));dl.classList.toggle('away',on.size>0)});
  document.querySelectorAll('.cta').forEach(c=>io.observe(c))}else dl&&dl.classList.remove('away')}
}
