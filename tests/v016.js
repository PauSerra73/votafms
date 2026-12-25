const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={};
 await B.createUser('u1','Ana',{},true);S.me={uid:'u1',u:'Ana',shop:{own:[],spent:0}};
 S.myVotes=null;S.v='home';R();await new Promise(r=>setTimeout(r,800));o.lazy=document.body.innerText.includes('Reto semanal');const day=n=>Date.now()-n*864e5,mk=(n,l,a)=>({l,a:a||'X',b:'Y',ts:day(n),temp:'2025'});
 /* noc e imp no dan monedas */
 o.coin0=coinOf({l:'es',ts:1,noc:true})===0&&coinOf({l:'es',ts:1,imp:true})===0&&coinOf({l:'es',ts:1})>0;
 /* racha: hoy, ayer, anteayer = 3; un hueco antes */
 S.myVotes=[mk(0,'es'),mk(1,'ar'),mk(2,'cl'),mk(4,'es'),{...mk(3,'es'),noc:true}];
 const st=skCalc(S.myVotes);o.streak=st.n;o.best=st.best;
 S.v='home';R();await new Promise(r=>setTimeout(r,300));
 o.box=document.body.innerText.includes('Racha: 3 días');o.wk=document.body.innerText.includes('Reto semanal');
 const bal=coinBal();await skClaim(3);o.claim=coinBal()-bal===900;await skClaim(3);o.noDouble=coinBal()-bal===900;
 /* reto semanal: votar las 4 ligas */
 const L4=wkLgs();o.l4=L4.length;S.myVotes=L4.map(i=>mk(0,i));const bal2=coinBal();R();
 o.wkBtn=document.body.innerText.includes('Reclamar sobre x10');await wkClaim();o.wkDone=wkDone();
 try{document.getElementById('alov')&&document.getElementById('alov').remove()}catch(e){}
 /* sobre x10 carta a carta */
 const sh=shopS();await shopSave({...sh,bonus:5000},'x');
 await albBuyN(10);const st10=document.getElementById('al10s');o.step=!!st10;
 let n=0;const seen=[];while(document.getElementById('al10s')&&n<15){seen.push(S._r10&&S._r10.list[S._r10.i]&&S._r10.list[S._r10.i].c.r);albNext();n++}
 o.steps=n;const ord={com:0,rar:1,epi:2,leg:3,his:4};o.sorted=seen.filter(Boolean).every((x,i,a)=>!i||ord[a[i-1]]<=ord[x]);o.hasEpic=seen.some(x=>['epi','leg','his'].includes(x));o.sum=!!document.getElementById('al10');
 /* internacional */
 o.intl=ALB.filter(c=>c.p==='Internacional').length;o.pais=[...new Set(ALB.map(c=>c.p))].join(',');
 /* recomendada */
 S.links=S.links||{};const all=dailyAll();o.cal26=all.some(x=>x.cal);o.rc=typeof dailyBat==='function';S.v='home';R();
 /* historial */
 S.myVotes=[mk(0,'es','Aczino'),mk(1,'ar','Mecha')];S.pfTab='votos';S.v='perfil';R();o.hist=!!document.querySelector('.hfb');
 histSet('q','mecha');o.histF=S._hl.length===1;
 return o});
console.log(JSON.stringify(r));console.log('ERRORS:',errs.length?errs.join('\n'):'none');await b.close()})();
