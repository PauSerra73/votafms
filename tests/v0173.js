const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={};
 await B.createUser('u1','Ana',{},true);S.me={uid:'u1',u:'Ana',shop:{own:[],spent:0}};
 const e=CAL.find(x=>x.i==='es'&&(x.b||[]).length),bt=batOf(e,e.b[0]);
 const mk=(uid,sa,sb)=>({l:'es',temp:'2026',a:bt.a,b:bt.b,uid,u:uid,ts:Date.now(),ta:sa,tb:sb});
 /* 1) resultado en la liga */
 const v=buildVote?null:null;
 S.myVotes=[{...mk('u1',3,1)}];S.lgVotes=S.myVotes;S.lg='es';S.v='lg';R();await new Promise(r=>setTimeout(r,300));
 o.hasVote=!!myVoteOf('es',bt);o.vsTxt=(document.querySelector('.bat .vs')||{}).textContent;
 /* 2) tabla de comunidad con recuento */
 S.tbSrc={'es|2026':'comm'};S.lgComm={es:[mk('u1',3,1),mk('u2',2,1)]};R();await new Promise(r=>setTimeout(r,300));
 o.cnt=/Tabla hecha con 2 votos · 2 usuarios/.test(document.body.innerText);
 /* 3) perfil público con tablas */
 S.uid='u2';S.uProf={u:'Bob',p:'',m:'',a:'',joined:''};S.uVotes=[mk('u2',2,1),{...mk('u2',2,1),temp:'2025',a:'Zasko',b:'Jesús LC'}];S.v='user';R();await new Promise(r=>setTimeout(r,300));
 o.uTab=/sus tablas/i.test(document.body.innerText)&&!!document.querySelector('.uchip.on')&&!!document.querySelector('.stbl');
 o.lgChips=document.querySelectorAll('.uchips:not(.usx) .uchip').length;o.seasonChips=[...document.querySelectorAll('.usx .uchip')].map(x=>x.querySelector('span').textContent).join();uTabSeason('2025');await new Promise(r=>setTimeout(r,200));o.t25=/2025/.test((document.querySelector('.cnote+*')||document.body).parentNode.innerText)&&document.querySelector('.usx .uchip.on').textContent.startsWith('2025');return o});
console.log(JSON.stringify(r));console.log(errs.length?'ERRORS: '+errs.join(' | '):'ERRORS: none');await b.close()})();
