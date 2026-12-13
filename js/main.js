const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){}
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}};
const EMAIL='neha.nasir923@gmail.com';
function toast(t){const o=$('#toast');o.textContent=t;o.classList.add('show');setTimeout(()=>o.classList.remove('show'),2200)}

/* role typewriter */
const roles=['Python Web Developer','Odoo ERP Developer','Django & REST APIs','Exploring Generative AI'];
(function(){const el=$('#role');if(rm)return;let i=0,j=0,del=false;
(function tick(){const w=roles[i];el.textContent=w.slice(0,j);
if(!del&&j===w.length){del=true;return setTimeout(tick,1600)}
if(del&&j===0){del=false;i=(i+1)%roles.length}
j+=del?-1:1;setTimeout(tick,del?35:70)})()})();

/* contribution grid with snake */
const cv=$('#grid'),cx=cv.getContext('2d'),C=53,R=7,G=3,lv=[],heat=[],path=[],cnt=[],dts=[];let cs=10,sn=0,last=0;
for(let c=0;c<C;c++)for(let r=0;r<R;r++)path.push(c*R+(c%2?R-1-r:r));
for(let i=0;i<C*R;i++){lv.push(0);heat.push(0);cnt.push(0);dts.push('')}
const css=n=>getComputedStyle(root).getPropertyValue(n).trim();
function size(){const w=cv.parentElement.clientWidth-36;cs=Math.max(4,Math.floor((w-G*(C-1))/C));const d=devicePixelRatio||1,W=cs*C+G*(C-1),H=cs*R+G*(R-1);
cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';cx.setTransform(d,0,0,d,0,0);draw()}
function draw(){const L=['--c0','--c1','--c2','--c3','--vio'].map(css),rose=css('--rose'),body=new Set();
for(let k=0;k<7;k++)body.add(path[(sn-k+path.length)%path.length]);cx.clearRect(0,0,9999,9999);
for(let i=0;i<C*R;i++){const c=Math.floor(i/R),r=i%R,x=c*(cs+G),y=r*(cs+G);
cx.fillStyle=L[lv[i]];cx.fillRect(x,y,cs,cs);
if(heat[i]>.04){cx.globalAlpha=heat[i];cx.fillStyle=rose;cx.fillRect(x,y,cs,cs);cx.globalAlpha=1}
if(body.has(i)){cx.fillStyle=rose;cx.fillRect(x,y,cs,cs)}}}
function loop(t){let dirty=false;if(t-last>85){sn=(sn+1)%path.length;last=t;dirty=true}
for(let i=0;i<heat.length;i++)if(heat[i]>0){heat[i]*=.93;dirty=true}
if(dirty)draw();requestAnimationFrame(loop)}
cv.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect(),c=Math.floor((e.clientX-b.left)/(cs+G)),r=Math.floor((e.clientY-b.top)/(cs+G));
for(let dc=-1;dc<=1;dc++)for(let dr=-1;dr<=1;dr++){const cc=c+dc,rr=r+dr;if(cc>=0&&cc<C&&rr>=0&&rr<R)heat[cc*R+rr]=Math.max(heat[cc*R+rr],dc||dr?.5:1)}
if(rm)draw()});
addEventListener('resize',size);size();if(!rm)requestAnimationFrame(loop);
new MutationObserver(draw).observe(root,{attributes:true});

/* scroll spy */
const links=$$('#nav a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id]').forEach(s=>spy.observe(s));

/* about tabs */
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));
$$('.panel').forEach(p=>p.hidden=p.id!=='p-'+b.dataset.t)});

/* projects */
const GH='https://github.com/nehanasir987';
const projects=[
{t:'LinkedIn Content Automation Platform',y:'Apr 2026 – May 2026',tech:['Python','OpenAI API','PostgreSQL'],tags:['AI','PostgreSQL'],img:'',repo:GH+'?tab=repositories',
 d:['AI-powered platform for automated LinkedIn content generation.','Integrates OpenAI APIs to generate and optimize professional LinkedIn posts.','Uses PostgreSQL for data management and storage.']},
{t:'Integrity: E-Learning and Career Support',y:'Sep 2024 – May 2025',tech:['Python','Django','HTML','CSS','PostgreSQL','Git'],tags:['AI','Django','PostgreSQL'],img:'assets/elearning.png',repo:GH+'/OUR_FYP',
 d:['Complete e-learning system where users enroll, attempt quizzes and receive certifications.','Includes a resume builder and a Google Gemini chatbot for personalized student support.']},
{t:'Blogify: Personal Blog Platform',y:'Jun 2025 – Present',tech:['Python','Django','HTML','CSS','JavaScript','PostgreSQL'],tags:['Django','PostgreSQL'],img:'assets/blogify.png',repo:GH+'/blogify-django',
 d:['Admin-moderated blogging system with category filtering and post submission.','Interactive templates and responsive views for a better reading experience.']},
{t:'Personal Portfolio Website',y:'Jan 2024 – May 2024',tech:['Python','Django','HTML','CSS','PostgreSQL'],tags:['Django','PostgreSQL'],img:'assets/portfolio.png',repo:GH+'?tab=repositories',
 d:['Portfolio built with Django templates to showcase skills and projects.','Secure contact form for message submissions and dynamic project updates.']}];
const fl=['All','AI','Django','PostgreSQL'],LIM=6,HUE={Python:210,'OpenAI API':275,PostgreSQL:225,Django:150,HTML:15,CSS:195,JavaScript:48,Git:8};let cur='All',all=false;
const tg=a=>`<div class="tags">${a.map(x=>`<span style="--h:${HUE[x]??300}">${x}</span>`).join('')}</div>`;
function cards(){const l=projects.map((p,i)=>({p,i})).filter(o=>cur==='All'||o.p.tags.includes(cur)),v=all?l:l.slice(0,LIM);
$('#cards').innerHTML=v.map(({p,i})=>`<article class="card"><div class="im"><em class="dt"><i class="fa-regular fa-calendar"></i> ${p.y}</em>${p.img?`<img src="${p.img}" alt="Screenshot of ${p.t}" loading="lazy">`:'<i class="fa-solid fa-robot"></i>'}</div><div class="t"><h3>${p.t}</h3>${tg(p.tech)}<button class="btn ghost" data-i="${i}">Read details</button></div></article>`).join('');
const m=$('#more');m.hidden=l.length<=LIM;m.textContent=all?'Show fewer projects':`Show all ${l.length} projects`}
$('#more').onclick=()=>{all=!all;cards()};
$('#filters').innerHTML=fl.map(f=>`<button aria-pressed="${f===cur}">${f}</button>`).join('');
$('#filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;cur=b.textContent;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));cards()};
$('#cards').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const p=projects[b.dataset.i];
$('#dc').innerHTML=`<h3>${p.t}</h3><p>${p.y}</p>${p.img?`<img src="${p.img}" alt="Screenshot of ${p.t}">`:''}<ul>${p.d.map(x=>`<li>${x}</li>`).join('')}</ul>${tg(p.tech)}<p><a class="btn" href="${p.repo}" target="_blank" rel="noopener">View on GitHub</a></p>`;$('#dlg').showModal()};
$('#x').onclick=()=>$('#dlg').close();$('#dlg').onclick=e=>{if(e.target.id==='dlg')e.target.close()};cards();

/* skills */
const SC={Backend:'--rose',Database:'--vio',Frontend:'--teal',AI:'--rose',Tools:'--vio'};
const sk=[['fa-brands fa-python','Python','Backend','HST Odoo ERP, LinkedIn automation, Integrity e-learning, Blogify'],
['fa-solid fa-cubes','Odoo','Backend','Developer and intern at HST Odoo ERP: custom modules, views and workflows'],
['fa-solid fa-leaf','Django','Backend','Integrity e-learning, Blogify and my portfolio'],
['fa-solid fa-plug','REST APIs','Backend','Connecting systems and the OpenAI and Gemini APIs'],
['fa-solid fa-database','PostgreSQL','Database','Odoo work at HST and all my projects'],
['fa-brands fa-html5','HTML5','Frontend','All web projects and Odoo views'],
['fa-brands fa-css3-alt','CSS3','Frontend','Responsive layouts in Blogify and Integrity'],
['fa-solid fa-code','XML','Frontend','Odoo views and templates'],
['fa-solid fa-robot','OpenAI API','AI','LinkedIn Content Automation Platform'],
['fa-solid fa-wand-magic-sparkles','Google Gemini','AI','Student support chatbot in Integrity'],
['fa-brands fa-git-alt','Git and GitHub','Tools','Version control for every project'],
['fa-solid fa-cloud-arrow-up','Render and Netlify','Tools','Deploying and hosting my projects']];
const CK={Backend:'--rose',Database:'--vio',Frontend:'--teal',AI:'--rose',Tools:'--vio'};let sc='All';
function skills(){$('#flips').innerHTML=sk.filter(r=>sc==='All'||r[2]===sc).map(([i,n,c,u])=>`<button class="flip" style="--k:var(${CK[c]})" aria-label="${n}: ${u}"><span class="f"><i class="${i}"></i><b>${n}</b></span><span class="b">${u}</span></button>`).join('')}
$('#sf').innerHTML=['All',...Object.keys(SC)].map(f=>`<button aria-pressed="${f===sc}">${f}</button>`).join('');
$('#sf').onclick=e=>{const b=e.target.closest('button');if(!b)return;sc=b.textContent;$$('#sf button').forEach(x=>x.setAttribute('aria-pressed',x===b));skills()};
$('#flips').onclick=e=>{const b=e.target.closest('.flip');if(b)b.classList.toggle('on')};skills();

/* live GitHub data */
const U='nehanasir987',J=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()});
cv.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect(),c=Math.floor((e.clientX-b.left)/(cs+G)),r=Math.floor((e.clientY-b.top)/(cs+G)),i=c*R+r;
$('#tip').textContent=c>=0&&c<C&&r>=0&&r<R&&dts[i]?`${cnt[i]} contribution${cnt[i]===1?'':'s'} on ${new Date(dts[i]+'T00:00').toDateString()}`:''});
Promise.allSettled([J(`https://api.github.com/users/${U}`),J(`https://api.github.com/users/${U}/repos?per_page=100`),J(`https://github-contributions-api.jogruber.de/v4/${U}?y=last`)]).then(([u,r,c])=>{
const t=[];let ok=0;
if(c.status==='fulfilled'&&c.value.contributions){ok++;const d=c.value.contributions,off=new Date(d[0].date+'T00:00').getDay(),cols=Math.ceil((off+d.length)/7),sh=Math.max(0,cols-C);
d.forEach((x,k)=>{const idx=off+k,col=Math.floor(idx/7)-sh;if(col<0)return;const j=col*R+idx%7;lv[j]=Math.min(4,x.level);cnt[j]=x.count;dts[j]=x.date});
t.push([d.reduce((a,x)=>a+x.count,0),'Contributions in the last year','--rose']);draw()}
if(u.status==='fulfilled'){ok++;t.push([u.value.public_repos,'Public repositories','--vio'],[u.value.followers,'Followers','--teal'])}
if(r.status==='fulfilled'&&Array.isArray(r.value)){ok++;t.push([r.value.reduce((a,x)=>a+x.stargazers_count,0),'Stars earned','--rose']);
const L={};r.value.forEach(x=>x.language&&(L[x.language]=(L[x.language]||0)+1));$('#langs').innerHTML=Object.entries(L).sort((a,b)=>b[1]-a[1]).map(([n,v])=>`<span style="--h:${HUE[n]??300}">${n} · ${v}</span>`).join('')}
$('#ghstats').innerHTML=t.map(([v,l,k])=>`<div style="--k:var(${k})"><b>${v}</b><span>${l}</span></div>`).join('');
$('#ghs').textContent=ok?'Live numbers from my public GitHub profile.':'Live data could not load (offline or GitHub limit). Open my GitHub to see it.'});

/* contact */
$('#copy').onclick=()=>{(navigator.clipboard?navigator.clipboard.writeText(EMAIL):Promise.reject()).then(()=>toast('Email address copied')).catch(()=>toast(EMAIL))};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#n').value.trim(),m=$('#e').value.trim(),t=$('#m').value.trim();
if(!n||!/^\S+@\S+\.\S+$/.test(m)||!t){$('#err').textContent='Enter your name, a valid email address and a message.';return}
$('#err').textContent='';location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio message from '+n)}&body=${encodeURIComponent(t+'\n\n'+n+' ('+m+')')}`;toast('Opening your email app')};

/* wavy section edges that move as you scroll, progress bar, dot navigator, reveal */
$('.hero').id='hero';
const WP='M0 25Q180 0 360 25T720 25T1080 25T1440 25V50H0Z';
const wave=(cls,fill)=>{const d=document.createElement('div');d.className='wv '+cls;
d.innerHTML=`<svg viewBox="0 0 1440 50" preserveAspectRatio="none" style="fill:${fill};opacity:.45"><path d="${WP}"/></svg><svg viewBox="0 0 1440 50" preserveAspectRatio="none" style="fill:${fill}"><path d="${WP}"/></svg>`;return d};
$('.hero').append(wave('hero','var(--bg)'));
$$('.band').forEach(b=>{b.prepend(wave('top','var(--band)'));b.append(wave('bot','var(--band)'))});
const bar=document.createElement('div');bar.id='bar';document.body.append(bar);
const up=document.createElement('button');up.id='up';up.setAttribute('aria-label','Back to top');
up.innerHTML='<svg viewBox="0 0 54 54" aria-hidden="true"><circle class="tr" cx="27" cy="27" r="24"/><circle class="pg" cx="27" cy="27" r="24"/></svg><i class="fa-solid fa-arrow-up"></i>';document.body.append(up);
const pg=$('.pg',up);up.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?y/h*100:0)+'%';up.classList.toggle('show',y>500);pg.style.strokeDashoffset=151*(1-(h>0?y/h:0));
if(!rm)$$('.wv svg').forEach((v,i)=>{const p=(y*(i%2?.03:.05))%50;v.style.transform=`translateX(${i%2?-p:p-50}%)`})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const DN=[['hero','Home'],['about','About'],['skills','Skills'],['work','Experience'],['education','Education'],['projects','Projects'],['github','GitHub'],['contact','Contact']];
const dn=document.createElement('nav');dn.className='dots';dn.setAttribute('aria-label','Page sections');
dn.innerHTML=DN.map(([id,l])=>`<button data-id="${id}" data-l="${l}" aria-label="${l}"></button>`).join('');document.body.append(dn);
dn.onclick=e=>{const b=e.target.closest('button');if(b)document.getElementById(b.dataset.id).scrollIntoView({behavior:rm?'auto':'smooth'})};
const dspy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('button',dn).forEach(b=>b.classList.toggle('on',b.dataset.id===e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
DN.forEach(([id])=>dspy.observe(document.getElementById(id)));
if(!rm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('main>section.wrap>*,main>section.band>.wrap>*').forEach(el=>{el.classList.add('rv');io.observe(el)})}

/* waving cat */
const cat=$('#cat'),pp=$$('.pp',cat),say=['Thanks for visiting! 💜','Meow! 😸','Let\'s work together!','Hire Neha 🌸','Click me!'];let ci=-1,tm;
addEventListener('pointermove',e=>{if(rm)return;const r=cat.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(3,d/60);pp.forEach(p=>p.style.transform=`translate(${dx/d*k}px,${dy/d*k}px)`)});
function heart(){const e=document.createElement('i');e.className='ht';e.textContent='♥';e.style.setProperty('--dx',(Math.random()*40-20)+'px');e.style.left=(25+Math.random()*50)+'%';cat.append(e);setTimeout(()=>e.remove(),1000)}
function hi(){heart();ci=(ci+1)%say.length;$('#bub').textContent=say[ci];cat.classList.add('say');clearTimeout(tm);tm=setTimeout(()=>cat.classList.remove('say'),2300)}
cat.onclick=hi;cat.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hi()}};
