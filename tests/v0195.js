const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:1000}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','pau',{},false);S.me={uid:'a1',u:'pau',shop:{own:[],spent:0}};S.myVotes=[];
 const e=CAL.find(x=>x.i==='cl'&&(x.b||[]).length);S.lg='cl';startBat(CAL.indexOf(e),0);await w(200);
 const t=document.body.innerText;o.start=/qué planilla/i.test(t);o.imp=/votación de otro sitio/i.test(t);o.sub=/Una sola tabla/i.test(t);
 impOpen();await w(300);impSetDif(3);o.set=S.dif===3&&S.difUser['cl|2026']===1;impManual();await w(300);o.chips=/diferencia es menor que/i.test(document.getElementById('impov').innerText);o.noLong=!/medio punto \(3,5\)/.test(document.getElementById('impov').innerText);impClose();
 chooseFmt('actual');await w(200);const t2=document.body.innerText;o.noImpVote=!/votación de otro sitio/i.test(t2);o.keeps=S.dif===3;
 return o});
console.log(JSON.stringify(r));
console.log('ERRORS:',errs.length?errs.join('|'):'none',Object.values(r).every(Boolean)?'OK':'FALLO');
await b.close()})()
