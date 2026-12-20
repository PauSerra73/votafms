const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:880},deviceScaleFactor:1});const p=await ctx.newPage();
 await p.goto('file:///home/claude/votafms/index.html');await p.waitForTimeout(1000);
 await p.evaluate(()=>{openAuth('create');S.auth.email='ana@t.es';S.auth.un='ana';S.auth.pw='secreto1';S.auth.pw2='secreto1';authSubmit()});await p.waitForTimeout(1500);
 const shot=async(n)=>{await p.waitForTimeout(700);await p.screenshot({path:`/tmp/claude-0/s_${n}.png`})};
 await p.evaluate(()=>{openLg('es')});await shot('liga');
 await p.evaluate(()=>{const ci=CAL.findIndex(e=>e.i==='es'&&(e.b||[]).length);startBat(ci,0)});await shot('votar');
 await p.evaluate(()=>{S.sc=S.sc.map(rd=>rd.map(side=>side.map(()=>8)));saveVote()});await p.waitForTimeout(1200);await shot('res');
 await p.evaluate(()=>{S.commTab='amigos';go('comunidad')});await p.waitForTimeout(1500);await shot('comunidad');
 await p.evaluate(()=>go('perfil'));await shot('perfil');
 await p.evaluate(()=>{hxOpen()});await shot('salon');
 await b.close()})();
