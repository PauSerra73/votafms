const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','admin',{},true);S.me={uid:'a1',u:'admin',shop:{own:[],spent:0}};
 /* misma batalla, distinto orden y mayúsculas: se juntan */
 const mine={l:'rl',a:'Jesús Lc',b:'Sawi Elekipo',ta:17,tb:16,temp:'2026',uid:'a1',ts:1,fmt:'actual',dif:1,sc:[{a:[3],b:[1]}],free:false};
 const fr={l:'rl',a:'Sawi Elekipo',b:'Jesús LC',ta:24.5,tb:25,temp:'2026',uid:'u2',ts:2,fmt:'actual',dif:1,sc:[{a:[2],b:[3]}],free:false};
 mine.key=ck('rl',mine.a,mine.b);
 B.votesKey=async()=>[mine];B.votesOfLeague=async()=>[mine,fr,{...mine,ts:99}];
 const c=summ(await commOf(mine),mine);o.n=c.n;o.sa=c.sa;o.sb=c.sb;
 /* el amigo (Elekipo 24,5 – Jesús 25) suma para Jesús: orientadas ambas a «Jesús Lc» */
 o.orient=Math.abs(c.sa-(17+25))<1e-9&&Math.abs(c.sb-(16+24.5))<1e-9;
 /* perfil propio: tablas y aviso */
 S.myVotes=[{l:'cl',a:'Nitro',b:'Kaiser',ts:1,temp:'2026',uid:'a1',ta:20,tb:15,fmt:'actual',dif:1,sc:[{a:[3],b:[1]}]}];S.pfTab='resumen';S.v='perfil';R();await w(200);
 o.misTablas=/mis tablas/i.test(document.body.innerText);
 /* etiqueta real de 2026: PTB */
 S.lg='cl';S.v='lg';S.tbSrc={'cl|2026':'real'};S.lgVotes=[];R();await w(300);
 o.ptb=!/Marc\./.test(document.body.innerText);
 return o});
console.log(JSON.stringify(r));
const ok=r.n===2&&r.orient&&r.misTablas&&r.ptb;
console.log('ERRORS:',errs.length?errs.join('|'):'none',ok?'OK':'FALLO');
await b.close()})()
