const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:1700}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);S.me={uid:'a1',u:'gerard',shop:{bonus:100}};S.myVotes=[{l:'fms-es',a:'A',b:'B',ts:Date.now(),sc:[]}];S.v='home';R();await w(300);
 o.tres=msToday().length===3;
 o.unPanel=document.querySelectorAll('.msbox').length===1&&/retos y misiones/i.test(T());
 const t=T(),iR=t.search(/Racha:/i),iD=t.search(/Misiones diarias/i),iS=t.search(/Misión semanal de Cajón|Reto semanal/i);
 o.orden=iR>0&&iR<iD&&iD<iS;
 o.alterna=(/Misión semanal de Cajón/i.test(t))!==(/Reto semanal/i.test(t));
 // la semana siguiente toca la otra
 const a0=wkAlt(),k=wkKey,dk=dKey;const nx=()=>{const d=new Date(k()+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+7);return d.toISOString().slice(0,10)};
 const n=nx();wkKey=()=>n;o.alt2=wkAlt()!==a0;wkKey=k;
 // pliegue conjunto
 foldTog('mp');await w(60);o.plegado=!/Misiones diarias/i.test(T())&&!/Racha:/i.test(T())&&/retos y misiones/i.test(T());foldTog('mp');await w(60);o.abre=/Misiones diarias/i.test(T());
 // tarjetas en fila (icono a la izquierda)
 const c=document.querySelector('.hm-acts .card.libre .row');o.fila=!c||getComputedStyle(c).flexDirection==='row';
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(o);const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno',errs.join('|'));await b.close()})();
