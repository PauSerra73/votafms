const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','admin',{},true);S.me={uid:'a1',u:'admin',shop:{own:[],spent:0}};S.admin=true;S.adm=[];
 const ci=CAL.findIndex(e=>e.i==='cl'&&(e.b||[]).length>1&&e.k!=='done')>=0?CAL.findIndex(e=>e.i==='cl'&&(e.b||[]).length>1&&e.k!=='done'):CAL.findIndex(e=>e.i==='cl'&&(e.b||[]).length>1);
 const e=CAL[ci],ob=batOf(e,e.b[0]);o.ob=ob.a+' vs '+ob.b;
 /* editor admin */
 S.v='admin';S.admTab='cal';S.a18=S.a18||{dr:{},lg:'es',open:null};R();await w(100);a18Open(ci);await w(200);
 o.btn=!!document.querySelector('.a18b .ib[title="Añadir sustituto"]');
 a18SubT(ci,0);await w(150);o.inputs=document.querySelectorAll('input[placeholder^="Sustituto de"]').length;
 a18Sub(ci,0,'xa','Zample');await w(150);
 o.set=batOf(e,e.b[0]).xa==='Zample'&&batOf(e,e.b[0]).a===ob.a;o.dirty=S.a18.dirty===true;
 a18Sub(ci,0,'xb',ob.a);await w(100);o.rechaza=!batOf(e,e.b[0]).xb&&/distinto/.test(S.a18.msg||'');
 o.fila=T().includes('Zample ('+ob.a+')');
 /* vista de la jornada y votación */
 S.lg='cl';S.v='lg';R();await w(100);o.lista=/Zample/.test(T());
 startBat(ci,0);await w(300);S.firstSet=true;R();await w(300);
 o.vote=T().includes('Zample ('+ob.a+')');o.bt=S.bt.a===ob.a&&S.bt.xa==='Zample';
 /* quitar */
 a18Sub(ci,0,'xa','');o.quita=!('xa' in e.b[0])||!e.b[0].xa;
 return o});
console.log(JSON.stringify(r));
const ok=r.btn&&r.inputs===2&&r.set&&r.dirty&&r.rechaza&&r.fila&&r.vote&&r.bt&&r.quita;
console.log('ERRORS:',errs.length?errs.join('|'):'none',ok?'OK':'FALLO');
await b.close()})()
