const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:1000}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','pau',{},false);S.me={uid:'a1',u:'pau',shop:{own:[],spent:0}};
 /* 1 likes fuera */
 S.myVotes=[];S.pfTab='resumen';S.v='perfil';R();await w(100);o.noLikes=!/likes? en tu perfil/i.test(document.body.innerText)&&!document.querySelector('.likebar');
 /* 2 veredictos */
 const e=CAL.find(x=>x.i==='cl'&&(x.b||[]).length),x=batOf(e,e.b[0]);
 const mk=(uid,u,ta,tb,fl)=>({l:'cl',a:fl?x.b:x.a,b:fl?x.a:x.b,ta:fl?tb:ta,tb:fl?ta:tb,temp:'2026',uid,u,ts:1,fmt:'actual',dif:1,sc:[{a:[ta],b:[tb]}],free:false});
 S.lgComm={cl:[mk('u1','Sati',30,15,false),mk('u2','cmpanto',26,27,true),mk('u3','Gerard',28,26,false)]};S.tbSrc={'cl|2026':'comm'};S.lg='cl';S.v='lg';S.lgVotes=[];R();await w(300);
 const cv=commVerd('cl','2026',x.a,x.b);o.n=cv&&cv.rows.length;o.avg=cv&&cv.avg;
 const t=document.body.innerText;o.vdl=document.querySelectorAll('.vdl').length>0&&/Sati/.test(t)&&/cmpanto/.test(t);
 /* 3 campana + tarjeta */
 S.inbox={notifs:[{id:'n1',type:'react',from:'u2',text:'cmpanto reaccionó 💀 a tu voto en A vs B',ts:2,read:false}],avisos:[]};S.unread=1;
 o.bell=/bdg/.test(topH());S.v='perfil';R();await w(100);o.card=/reaccionó/.test(document.body.innerText);
 /* 4 instalar */
 let called=0;window.__pwaEv={prompt(){called++},userChoice:Promise.resolve({outcome:'accepted'})};S.ipOpen=true;R();await w(100);
 o.ipBtn=/instalar app/i.test(document.body.innerText);await ipInstall();o.called=called===1&&!S.ipOpen;
 window.__pwaEv=null;S.ipOpen=true;R();await w(100);o.ipHelp=/Añadir a pantalla de inicio|Instalar aplicación/.test(document.body.innerText);ipClose();o.dis=ipDismissed();
 {const mk2=(u,ta,tb)=>({l:'cl',a:'Nitro',b:'Kaiser',ta,tb,temp:'2026',uid:u,u,ts:1,fmt:'actual',dif:.5,sc:[{a:[ta],b:[tb]}],free:false});S.lgComm={cl:[mk2('a',20.5,20),mk2('b',21,20)]};S.tbSrc={'cl|2026':'comm'};S.lg='cl';S.v='lg';S.lgVotes=[];R();await w(300);const c=document.body.innerText;o.bar1=/NITRO[\s\S]{0,40}2\b/i.test(c)}
 return o});
console.log(JSON.stringify(r));
const ok=r.noLikes&&r.n===3&&r.avg&&r.avg[0]===28&&r.vdl&&r.bell&&r.card&&r.ipBtn&&r.called&&r.ipHelp&&r.dis;
console.log('ERRORS:',errs.length?errs.join('|'):'none',ok?'OK':'FALLO');
await b.close()})()
