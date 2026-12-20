const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});const p=await ctx.newPage();
 const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' @ '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/ERR_TUNNEL|fonts.g/.test(m.text()))errs.push('CONSOLE '+m.text())});
 await p.goto('file:///home/claude/votafms/index.html');await p.waitForTimeout(1500);
 const step=async(n,f)=>{try{const r=await f();console.log('OK  ',n,r===undefined?'':JSON.stringify(r).slice(0,300))}catch(e){console.log('FAIL',n,String(e.message).slice(0,300))}};
 await step('crear cuenta',async()=>{await p.evaluate(()=>{openAuth('create');S.auth.email='ana@test.es';S.auth.un='ana';S.auth.pw='secreto1';S.auth.pw2='secreto1';authSubmit()});await p.waitForTimeout(1500);return p.evaluate(()=>({me:S.me&&S.me.u,admin:S.admin,err:S.auth&&S.auth.err}))});
 await step('abrir liga es',async()=>{await p.evaluate(()=>openLg('es'));await p.waitForTimeout(600);return p.evaluate(()=>({v:S.v,txt:document.getElementById('app').innerText.slice(0,200).replace(/\n+/g,' | ')}))});
 await step('listar batallas 2026',async()=>p.evaluate(()=>CAL.filter(e=>e.i==='es').map((e,ci)=>({n:e.n,k:e.k,b:(e.b||[]).length})).slice(0,4)));
 await step('iniciar batalla',async()=>{const r=await p.evaluate(()=>{const ci=CAL.findIndex(e=>e.i==='es'&&(e.b||[]).length);if(ci<0)return 'sin batallas';startBat(ci,0);return {v:S.v,bt:S.bt&&[S.bt.a,S.bt.b],rounds:S.rounds&&S.rounds.length}});await p.waitForTimeout(500);return r});
 await step('rellenar y votar',async()=>{return p.evaluate(async()=>{ // rellena todas las casillas con valores
   const cnt=()=>JSON.stringify(S.sc).length;
   S.sc=S.sc.map(rd=>rd.map(side=>side.map(()=>7)));
   const v=buildVote();return {keys:Object.keys(v||{}).slice(0,14),ta:v&&v.ta,tb:v&&v.tb}})});
 await step('guardar voto',async()=>{await p.evaluate(()=>saveVote&&saveVote());await p.waitForTimeout(1500);return p.evaluate(()=>({v:S.v,last:S.last&&{ta:S.last.ta,tb:S.last.tb,msg:S.last.msg},msgP:S.msgP}))});
 await step('votos en perfil',async()=>{await p.evaluate(()=>go('perfil'));await p.waitForTimeout(1200);return p.evaluate(()=>({n:(S.myVotes||[]).length,txt:document.getElementById('app').innerText.slice(0,160).replace(/\n+/g,' | ')}))});
 await step('clasificación liga',async()=>{await p.evaluate(()=>openLg('es'));await p.waitForTimeout(1200);return p.evaluate(()=>document.getElementById('app').innerText.slice(0,500).replace(/\n+/g,' | '))});
 await step('comunidad',async()=>{await p.evaluate(()=>go('comunidad'));await p.waitForTimeout(2000);return p.evaluate(()=>document.getElementById('app').innerText.slice(0,300).replace(/\n+/g,' | '))});
 await step('salon: abrir',async()=>{await p.evaluate(()=>hxOpen());await p.waitForTimeout(800);return p.evaluate(()=>document.getElementById('app').innerText.slice(0,200).replace(/\n+/g,' | '))});
 await step('salon: crear sala',async()=>{await p.evaluate(()=>{document.getElementById('hxn').value='Los panas';hxMake()});await p.waitForTimeout(1500);return p.evaluate(()=>document.getElementById('app').innerText.slice(0,300).replace(/\n+/g,' | '))});
 await step('salon: subir voto a mano',async()=>{await p.evaluate(()=>hxUp());await p.waitForTimeout(300);await p.evaluate(()=>{hxRow(0,'a','Chuty');hxRow(0,'b','Skone');hxRow(0,'ta','55');hxRow(0,'tb','52');});await p.evaluate(()=>hxSave());await p.waitForTimeout(1500);return p.evaluate(()=>document.getElementById('app').innerText.slice(0,500).replace(/\n+/g,' | '))});
 await step('admin panel',async()=>{await p.evaluate(()=>go('admin'));await p.waitForTimeout(800);return p.evaluate(()=>({admin:S.admin,txt:document.getElementById('app').innerText.slice(0,300).replace(/\n+/g,' | ')}))});
 await step('amigos sheet',async()=>{await p.evaluate(()=>openFriends());await p.waitForTimeout(500);return p.evaluate(()=>document.getElementById('ov').innerText.slice(0,200).replace(/\n+/g,' | '))});
 await step('ajustes',async()=>{await p.evaluate(()=>{closeFriends&&closeFriends();openCfg()});await p.waitForTimeout(400);return p.evaluate(()=>document.getElementById('ov').innerText.slice(0,200).replace(/\n+/g,' | '))});
 console.log('ERRORS:',errs.length?'\n'+errs.join('\n'):'none');
 await p.screenshot({path:'/tmp/claude-0/e2e.png'});await b.close()})();
