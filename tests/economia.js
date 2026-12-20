const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
 await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_|403/.test(m.text()))errs.push('CONSOLE '+m.text())});
 await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
 const r=await p.evaluate(async()=>{const o={};
  const V=[];for(let i=0;i<10;i++)V.push({id:'v'+i,uid:'u1',l:i<2?'es':'co',a:'A'+i,b:'B'+i,temp:'2026',ts:1e12+i*400000,free:false});
  V.push({id:'x',uid:'u1',l:'es',a:'Z',b:'Y',temp:'2026',ts:1e12+500,free:false});   // muy pegado: no cuenta
  V.push({id:'f',uid:'u1',l:'es',a:'F',b:'G',temp:'2026',ts:2e12,free:true});         // libre: no cuenta
  V.push({id:'i',uid:'u1',l:'es',a:'I',b:'J',temp:'2026',ts:3e12,imp:1});           // importada: no cuenta
  try{await B.createUser('u1','Ana',{},true)}catch(e){};S.me={uid:'u1',u:'Ana',shop:{own:[],spent:0}};S.myVotes=V;
  o.earned=coinsEarned();o.bal=coinBal();
  go('home');await new Promise(r=>setTimeout(r,200));o.home=document.getElementById('app').innerHTML.includes('Monedas y cartas');
  S.shTab=4;go('tienda');await new Promise(r=>setTimeout(r,200));const t=document.getElementById('app').innerHTML;o.tienda=t.includes('Marco morado')&&t.includes('Tu saldo');
  shopOpen('frame_purple');await new Promise(r=>setTimeout(r,100));o.sheet=document.getElementById('ov').innerHTML.includes('Comprar por');
  await shopBuy();o.own=shopOwns('frame_purple');o.bal2=coinBal();shopClose();
  await shopEq('frame','purple',false);o.eq=S.me.shop.frame;o.av=avU({uid:'u1',u:'Ana'},'').includes('fr-purple');
  S.me.shop.spent=0;S.me.shop.bonus=1000;const b0=coinBal();await albBuy();o.pack=(Object.values(S.me.shop.alb||{}).reduce((a,x)=>a+x,0)===1)&&coinBal()===b0-ALB_P;
  go('album');await new Promise(r=>setTimeout(r,200));o.album=document.getElementById('app').innerHTML.includes('Álbum');o.cards=ALB.length;
  S.me.shop.bonus=5000;S.me.shop.spent=0;
  for(const id of ['th_ar','pl_oro','boost']){shopOpen(id);await shopBuy();shopClose()}
  o.col=shopOwns('th_ar');await setTema('ar');await new Promise(r=>setTimeout(r,50));o.theme=(document.getElementById('thm')||{}).textContent.includes('#38BDF8');
  o.pl=shopOwns('pl_oro');await setPl('oro');o.plc=plSpec().cls.includes('pld-oro');
  o.boost=boostOn()&&coinOf({l:'es',ts:Date.now(),free:false})===170&&coinOf({l:'es',ts:1,free:false})===85;
  S.lg='es';o.btn=plQuickH().includes('plOpen');plOpen();await new Promise(r=>setTimeout(r,100));o.sheet2=document.getElementById('ov').innerHTML.includes('Diseño de planilla');
  go('tienda');await new Promise(r=>setTimeout(r,100));o.sec=true;const seen=[];for(let i=0;i<6;i++){S.shTab=i;R();seen.push(document.getElementById('app').innerHTML)}
  o.seen=seen.map(h=>h.length);o.sec=['Colores de la app','Diseños de planilla','Monedas x2','Puntos x2','Marcos','Títulos','Álbum'].every(t=>seen.some(h=>h.includes(t)));
  S.shTab=0;shopTab(1);o.tabNext=S.shTab===1;shopTab(-2);o.tabWrap=S.shTab===5;S.shTab=0;
  S.me.shop.bonus=(S.me.shop.bonus||0)+5000;shopOpen('pboost');await shopBuy();shopClose();o.pb=pbOn();
  const cap={};{const _f=B.addVote;}o.px=ptsOf({temp:'2026',px:2})===10&&ptsOf({temp:'2026'})===5;
  return o});
 console.log(JSON.stringify(r));console.log('ERRORS:',errs.length?errs.join('\n'):'none');await b.close()})();
