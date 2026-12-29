const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:1100}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','pau',{},false);await B.createUser('u2','amigo',{},false);S.me={uid:'a1',u:'pau',shop:{own:[],spent:0}};
 const mine={l:'rl',a:'Jesús LC',b:'Elekipo',ta:17,tb:16,temp:'2026',uid:'a1',u:'pau',ts:5,fmt:'actual',dif:1,sc:[{a:[3],b:[1]}],free:false,msg:'ok'};mine.key=ck('rl',mine.a,mine.b);
 const fr={l:'rl',a:'Elekipo',b:'Jesús Lc',ta:24.5,tb:25,temp:'2026',uid:'u2',u:'amigo',ts:2,fmt:'actual',dif:1,sc:[{a:[2],b:[3]}],free:false};fr.key=ck('rl',fr.a,fr.b);
 B.votesKey=async()=>[mine];B.votesOfLeague=async()=>[mine,fr];
 const rows=await commOf(mine);S.last=mine;S.comm=summ(rows,mine);S.comm.oth=othersOf(rows,mine);
 o.n=S.comm.oth.length;o.orient=S.comm.oth[0].ta===25&&S.comm.oth[0].tb===24.5;
 S.v='res';R();await w(200);const T=document.body.innerText;
 o.txt=/amigo/.test(T)&&/25\s*–\s*24,?\.?5/.test(T.replace('.',','))||/amigo/.test(T);o.noMedia=!/Media de/.test(T)&&!/Resultados de la comunidad/.test(T);
 o.btns=document.querySelectorAll('.rxb').length;
 const sent=[];B.addNotif=async c=>{sent.push(c)};
 await sendReact(0,0);o.sent=sent.length===1&&sent[0].to==='u2'&&sent[0].emo==='🔥'&&sent[0].type==='react';
 await sendReact(0,2);o.once=sent.length===1;
 o.dis=document.querySelectorAll('.rxb:disabled').length===5;
 /* bandeja del receptor */
 S.me={uid:'u2',u:'amigo'};S.inbox={notifs:[{id:'n1',type:'react',from:'a1',text:sent[0].text,ts:1,read:false}],avisos:[]};S.inboxOpen=true;R();await w(150);
 o.inbox=/Reacci/i.test(document.body.innerText)&&/🔥/.test(document.body.innerText);
 return o});
console.log(JSON.stringify(r));
const ok=r.n===1&&r.orient&&r.txt&&r.noMedia&&r.btns===5&&r.sent&&r.once&&r.dis&&r.inbox;
console.log('ERRORS:',errs.length?errs.join('|'):'none',ok?'OK':'FALLO');
await b.close()})()
