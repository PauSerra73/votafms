const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:1000}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','pau',{},false);S.me={uid:'a1',u:'pau',shop:{own:[],spent:0}};S.myVotes=[];
 /* 1 temporadas: la clave se repite pero cada temporada va aparte */
 const v25={l:'es',a:'Chuty',b:'Sweet Pain',ta:26,tb:28,temp:'2025',uid:'a1',u:'pau',ts:5,fmt:'actual',key:'es|Chuty|Sweet Pain'};
 const v23={...v25,ta:37,tb:33.5,temp:'2023',uid:'u2',u:'cmpanto',ts:1};
 B.votesKey=async()=>[v25,v23];B.votesOfLeague=async()=>[v25,v23];
 o.solo=(await commOf(v25)).length===1;
 /* 2 importador: modos */
 const e=CAL.find(x=>x.i==='cl'&&(x.b||[]).length);S.lg='cl';startBat(CAL.indexOf(e),0);await w(200);
 impOpen();await w(200);impManual();await w(300);
 const ov=()=>document.getElementById('impov').innerText;
 o.modos=/por casilla/i.test(ov())&&/por round/i.test(ov())&&/global/i.test(ov());
 o.sinPlanilla=!/Tipo de planilla/i.test(ov())&&!/Medios puntos/i.test(ov());
 impMode('r');await w(200);o.act=S.fmt==='actual';impMode('c');await w(200);o.ant=S.fmt!=='actual';
 impMode('g');await w(200);o.glob=impView(S.imp)==='global';
 /* 3 réplica a mano alzada con empate */
 S.imp.sc=S.imp.sc.map(r=>[r[0].map(()=>1),r[1].map(()=>1)]);impMode('c');S.imp.sc=S.imp.sc.map(r=>[r[0].map(()=>1),r[1].map(()=>1)]);impRender();await w(200);
 o.pide=/quién gana/i.test(ov());impRep('b');o.rw=S.imp.rw==='b';
 let saved=null;window.pushVote=async v=>{saved=v};
 const _pv=pushVote;impSave();await w(300);o.vote=!!saved&&saved.rep==='voted'&&saved.ra===0&&saved.rb===1;
 return o});
console.log(JSON.stringify(r));
console.log('ERRORS:',errs.length?errs.join('|'):'none',Object.values(r).every(Boolean)?'OK':'FALLO');
await b.close()})()
