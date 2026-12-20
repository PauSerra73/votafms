const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={};
 await B.createUser('u1','Ana',{},true);S.me={uid:'u1',u:'Ana',shop:{own:[],spent:0}};S.myVotes=[];
 S.v='home';R();await new Promise(r=>setTimeout(r,300));
 const top=document.querySelector('.top,header')||document.body;const html=document.getElementById('app').parentElement.innerHTML;
 o.coinb=!!document.getElementById('coinb');o.noFb=!html.includes('Enviar comentarios');o.brandGo=html.includes("class=\"brand\" onclick=\"go('home')\"");
 o.noProx=!document.body.innerText.includes('Próxima jornada');o.box=document.body.innerText.includes('Misiones diarias');
 const m=msToday();o.n=m.length;
 go('tienda');go('cal');go('comunidad');go('album');go('search');go('libre');
 const pg=msProg().p;o.prog=Object.keys(pg);
 const t=msToday().find(x=>x.g==='v'&&(msProg().p[x.ev]||0)>=x.n);
 if(t){const bal=coinBal();await msClaim(t.id);o.claim=coinBal()-bal===penAmt(t.r)}
 o.lg=lgNext();if(o.lg){const bal=coinBal();await lgClaim();o.lgOk=coinBal()-bal===penAmt(LG_R[o.lg-1]);o.lg2=lgNext()}
 o.noBell=!document.getElementById('app').parentElement.innerHTML.includes('Bandeja de entrada');
 return o});
console.log(JSON.stringify(r));console.log('ERRORS:',errs.length?errs.join('\n'):'none');await b.close()})();
