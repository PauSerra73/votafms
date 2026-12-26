const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 o.chuty=mcFoto('Chuty');o.eros=mcFoto('Eros EQ');o.jb=mcFoto('Jony B');o.nada=mcFoto('Argentina');
 o.sinFoto=/<span class="av lg">Z<\/span>/.test(mcAv('Zzzz','lg'));
 o.img=/<img class="av lg" src="img\/alb_base_00\.jpg/.test(mcAv('Chuty','lg'));
 const ci=CAL.findIndex(e=>e.i==='es'&&(e.b||[]).length);S.lg='es';startBat(ci,0);await w(400);S.firstSet=true;R();await w(300);o.st=S.v;
 o.dom=document.querySelectorAll('.vmatch img.av').length;
 return o});
console.log(JSON.stringify(r));
const ok=r.chuty&&r.eros&&r.jb&&!r.nada&&r.sinFoto&&r.img&&r.dom===2;
console.log('ERRORS:',errs.length?errs.join('|'):'none',ok?'OK':'FALLO');
await p.screenshot({path:'/tmp/ec/vote187.png'});await b.close()})()
