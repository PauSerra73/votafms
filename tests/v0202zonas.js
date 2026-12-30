const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={};
 const mk=(n,tv)=>Array.from({length:n},(_,i)=>({n:'M'+i,pts:30-i,w:3,l:1,ptb:5,j:4}));
 const zs=(n,tv,g)=>Array.from({length:n},(_,i)=>zoneOf(tv,n,i,g)||'0').join('');
 o.z10=zs(10,'2025')==='c000000pdd';
 o.z12=zs(12,'2021')==='c0000000ppdd';
 o.z6=zs(6,'2023',true)==='c0000d';
 const l=L.find(x=>x.i==='es');
 const h=tablaHTML(mk(10),l,{tv:'2025'}),d=document.createElement('div');d.innerHTML=h;
 o.html=/campeón/i.test(d.textContent)&&/play off(?! camp)/i.test(d.textContent.replace(/play off campeonato/ig,''))&&/descenso/i.test(d.textContent)&&d.querySelectorAll('.std.n.ch').length===1&&d.querySelectorAll('.std.n.pl').length===1&&d.querySelectorAll('.std.n.dn').length===2&&!/última oportunidad|play off campeonato/i.test(d.textContent);
 const g=document.createElement('div');g.innerHTML=tablaHTML(mk(6),l,{noTags:true,grp:1,tv:'2023'});o.grp=/play off campeonato/i.test(g.textContent)&&/última oportunidad/i.test(g.textContent)&&g.querySelectorAll('.std.n.ch').length===1&&g.querySelectorAll('.std.n.dn').length===1&&g.querySelectorAll('.std.n.pl').length===0;
 const n=document.createElement('div');n.innerHTML=tablaHTML(mk(10),l,{noTags:true,tv:'2025'});o.noTags=n.querySelectorAll('.std.ch,.std.pl,.std.dn').length===0;
 /* 2019: puntos de oficio */
 const t=standings('es',[],'2019'),by=Object.fromEntries(t.map(x=>[x.n,x]));
 o.wo=by.Chuty.pts===3&&by.Walls.pts===3&&by.Zasko.pts===0&&by.Bnet.pts===0&&by.Chuty.w===1;
 o.other=standings('es',[],'2025').every(x=>x.pts===0);
 return o});
console.log(JSON.stringify(r));
const bad=Object.entries(r).filter(x=>!x[1]).map(x=>x[0]);console.log('FALLAN:',bad.join(',')||'ninguno');
console.log('ERRORS:',errs.length?errs.join('|'):'none',bad.length?'FALLO':'OK');await b.close()})()
