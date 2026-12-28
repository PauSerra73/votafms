const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 /* liga ficticia: A,B,C empatados a puntos; directo A>B, B>C, C>A no -> probamos resultado directo */
 const lg='cl';CAL.splice(0,CAL.length,{i:lg,n:'T',dt:'2026-10-01',k:'done',st:'Finalizada',b:[
  {a:'Nitro',b:'Kaiser',sa:5,sb:0,pa:100,pb:90},
  {a:'Kaiser',b:'Drose',sa:5,sb:0,pa:100,pb:90},
  {a:'Drose',b:'Nitro',sa:5,sb:0,pa:300,pb:10}]});
 /* ciclo: todos 3 pts; h2h 3 cada uno -> desempata PTB */
 const v=realVotes(lg,'2026');o.n=v.length;o.rl=v.every(x=>x.rl&&x.pa!=null);
 const t=standings(lg,v,'2026');o.orden=t.map(x=>x.n+':'+x.pts+':'+x.ptb).slice(0,3).join(',');
 const top=t[0];o.top=top.n;o.ptbReal=t.find(x=>x.n==='Drose')?.ptb;
 /* resultado directo antes que PTB: A bate B, B bate C, A pierde con C?? */
 CAL.splice(0,CAL.length,{i:lg,n:'T',dt:'2026-10-01',k:'done',st:'Finalizada',b:[
  {a:'Nitro',b:'Kaiser',sa:5,sb:0,pa:100,pb:90},
  {a:'Drose',b:'Nitro',sa:5,sb:0,pa:101,pb:50},
  {a:'Kaiser',b:'Drose',sa:5,sb:0,pa:100,pb:90},
  {a:'Teorema',b:'Nitro',sa:0,sb:5,pa:10,pb:500},
  {a:'Teorema',b:'Kaiser',sa:0,sb:5,pa:10,pb:500},
  {a:'Teorema',b:'Drose',sa:0,sb:5,pa:10,pb:500}]});
 const t2=standings(lg,realVotes(lg,'2026'),'2026');o.o2=t2.map(x=>x.n+':'+x.pts+':'+x.h2h).join(',');
 return o});
console.log(JSON.stringify(r));
const ok=r.n===3&&r.rl&&r.ptbReal===390&&/^Drose/.test(r.o2)&&/^Nitro|^Kaiser|^Drose/.test(r.top);
console.log('ERRORS:',errs.length?errs.join('|'):'none',ok?'OK':'FALLO');
await b.close()})()
