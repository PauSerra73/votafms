const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:860}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText.toLowerCase();
 await B.createUser('a1','admin',{},true);await B.createUser('b2','bob',{},false);
 const al={};ALB.forEach((c,i)=>{if(i%3!==1)al[c.id]=1+(i%4===0?1:0)});
 S.me={uid:'a1',u:'admin',shop:{own:[],spent:0,bonus:5000,alb:al}};S.admin=true;S.v='album';R();await w(200);
 /* sub-pestañas */
 o.nav=document.querySelectorAll('.alnav button').length===2;
 /* botón Todos/Tengo/Faltan */
 const n0=document.querySelectorAll('#algrid .alw').length,own=albOwn(),tengo=ALB.filter(c=>own[c.id]).length;
 o.todos=n0===ALB.length&&/mostrar:\s*todos/.test(T());
 albCyc();await w(100);o.tengo=document.querySelectorAll('#algrid .alw').length===tengo&&document.querySelectorAll('#algrid .alk.lock').length===0&&/mostrar:\s*tengo/.test(T());
 albCyc();await w(100);o.faltan=document.querySelectorAll('#algrid .alk.lock').length===ALB.length-tengo&&/mostrar:\s*faltan/.test(T());
 albCyc();await w(100);o.vuelta=/mostrar:\s*todos/.test(T());
 /* tarjeta nueva */
 const k=document.querySelector('#algrid .alk:not(.lock)');o.card=!!k&&!!k.querySelector('.alk-bar .alk-nmb')&&!!k.querySelector('.alk-holo')&&!!k.querySelector('.alk-fl')&&!!k.querySelector('.alk-rr');
 /* holo solo leg/his y se apaga en ligeras */
 const leg=document.querySelector('#algrid .alk.k-leg')||(()=>{const d=document.createElement('div');d.innerHTML=albCard(ALB.find(c=>c.r==='leg'),1);document.body.appendChild(d);return d.firstChild})();
 const cs=e=>getComputedStyle(e.querySelector('.alk-holo'));
 o.holoLeg=cs(leg).display!=='none'&&+cs(leg).opacity>0.15;
 const com=(()=>{const d=document.createElement('div');d.innerHTML=albCard(ALB.find(c=>c.r==='com'),1);document.body.appendChild(d);return d.firstChild})();
 o.holoCom=+cs(com).opacity===0;
 document.documentElement.classList.add('lite');o.holoLite=cs(leg).display==='none';document.documentElement.classList.remove('lite');
 /* álbum de otro */
 await B.updateUser('b2',{shop:{own:[],spent:0,alb:{[ALB[0].id]:3,[ALB[5].id]:1}}});
 await albWho();await w(300);o.who=!!document.getElementById('alwho');
 S._alU=[{uid:'b2',u:'bob'}];albWhoF('bo');o.whoList=document.querySelectorAll('#alusr button').length===1;
 await albViewUser('b2');await w(200);
 o.view=!!S.alView&&/álbum de @bob/i.test(T())&&document.querySelectorAll('#algrid .alk:not(.lock)').length===2&&!document.querySelector('#algrid .alsell')&&!document.querySelector('.alt');
 o.viewCnt=/2\/198/.test(T());
 S.alT='logros';R();await w(100);o.viewLogros=/coleccionista/.test(T());
 S.alT='cartas';albViewClear();await w(100);o.volver=!S.alView&&!!document.querySelector('.alt');
 /* logros */
 S.alT='logros';R();await w(100);o.logros=document.querySelectorAll('.alg').length===6&&/coleccionista/.test(T());
 const bars=[...document.querySelectorAll('.alg')].map(x=>x.textContent);o.logCnt=bars[0].includes(String(ALB.filter(c=>albOwn()[c.id]).length));
 /* XI */
 S.v='liga';S.lgMode='rapida';R();await w(100);o.xi=document.querySelectorAll('.xis').length===10;
 xiSlot(0);await w(100);o.xiPick=!!document.querySelector('#xisheet .xipick button');
 const id=ALBP.find(c=>albOwn()[c.id]).id;await xiSet(0,id);await w(100);o.xiSet=shopS().xi[0]===id&&!document.getElementById('xisheet');
 await xiSet(3,id);await w(50);o.xiUniq=shopS().xi[0]==null&&shopS().xi[3]===id;
 await xiAuto();await w(100);const xi=shopS().xi;o.xiAuto=xi.filter(Boolean).length===10&&new Set(xi).size===10;
 const ranks=xi.map(i=>ALB_ST[ALB.find(c=>c.id===i).r]);o.xiBest=ranks.every((v,i)=>i===0||ranks[i-1]>=v);
 o.xiBtn=!!document.querySelector('.impj');
 const cv=await impDraw({k:'xi',title:'Cajón Desastre',user:'admin',ids:xi,lg:null});o.xiImg=cv.width===1080&&cv.height>700;
 /* sobres */
 S.v='album';S.alT='cartas';R();await w(100);o.packs=document.querySelectorAll('.alpk3 button').length===3;
 o.prices=albPkCost('elite')===350&&albPkCost('pais')===300&&albPkCost('dorado')===500;
 const bal0=coinBal(),sp0=shopS().spent;await albBuyPk('elite');await w(200);
 o.elite=shopS().spent===sp0+350&&!!document.getElementById('al10s');
 document.getElementById('al10s')&&document.getElementById('al10s').remove();
 let ok=true;for(let i=0;i<300;i++){const l=albRollPk('elite');if(l.length!==3||!l.some(c=>ALB_ST[c.r]>=3))ok=false}o.eliteMin=ok;
 ok=true;for(let i=0;i<300;i++){const l=albRollPk('dorado');if(l.length!==1||ALB_ST[l[0].r]<4)ok=false}o.doradoMin=ok;
 const ps=[...new Set(ALBP.map(c=>c.p))];const big=ps.filter(x=>ALBP.filter(c=>c.p===x).length>=6);
 ok=true;big.forEach(pa=>{for(let i=0;i<80;i++){const l=albRollPk('pais',pa);if(l.length!==3||l.some(c=>c.p!==pa)||!(l.some(c=>ALB_ST[c.r]>=2)||ALBP.filter(c=>c.p===pa&&ALB_ST[c.r]>=2).length===0))ok=false}});o.paisOk=ok&&big.length>=3;
 albPkOpen();await w(100);o.paisUi=document.querySelectorAll('.alpaises button').length===big.length;
 const sp1=shopS().spent;await albBuyPk('pais','España');await w(200);o.paisBuy=shopS().spent===sp1+300&&!!document.getElementById('al10s');
 document.getElementById('al10s')&&document.getElementById('al10s').remove();
 /* rentabilidad: con todo repetido, vender lo que sale nunca supera el precio */
 const full={};ALB.forEach(c=>full[c.id]=1);const ev=(k,pa,N)=>{let t=0;for(let i=0;i<N;i++)albRollPk(k,pa).forEach(c=>t+=ALB_SELL[c.r]);return t/N};
 o.ev_elite=ev('elite',null,4000)<albPkCost('elite')*.9;o.ev_dorado=ev('dorado',null,4000)<albPkCost('dorado')*.9;
 o.ev_pais=big.every(pa=>ev('pais',pa,1500)<albPkCost('pais')*.95);
 o._ev=JSON.stringify({e:ev('elite',null,3000)/350,d:ev('dorado',null,3000)/500,p:Object.fromEntries(big.map(pa=>[pa,+(ev('pais',pa,1500)/300).toFixed(2)]))});
 S.alView={uid:'x',u:'x',own:{}};const sp2=shopS().spent;await albBuyPk('elite');o.noBuyView=shopS().spent===sp2;S.alView=null;
 return o});
console.log(JSON.stringify(r));
const bad=Object.entries(r).filter(x=>x[0][0]!=='_'&&!x[1]).map(x=>x[0]);console.log('FALLAN:',bad.join(',')||'ninguno');
console.log('ERRORS:',errs.length?errs.join('|'):'none',bad.length?'FALLO':'OK');await b.close()})()
