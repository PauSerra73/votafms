const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:al,xi:[],lgu:['es']}};
 // PTB como 3 jurados: totales entre 40 y 120
 const ids=ALBP.filter((c,i)=>i%19===0).slice(0,10).map(c=>c.id);let agree0=0,mn=999,mx=0,ok=true,tot=0,nb=0;
 for(let s=1;s<=60;s++){const r=fmsSim('l10',{alea:'media'},s*977,ids);r.J.flatMap(j=>j.bat).forEach(b=>{[b.pa,b.pb].forEach(v=>{mn=Math.min(mn,v);mx=Math.max(mx,v);tot+=v;nb++});ok=ok&&b.jp.length===3&&b.pa===b.jp.reduce((t,x)=>t+x[0],0)&&b.pb===b.jp.reduce((t,x)=>t+x[1],0)&&b.jv.length===3})}
 o.dbg=[mn,mx,Math.round(tot/nb),ok];o.rango=mn>=40&&mx<=120&&mx-mn>50&&tot/nb>60&&tot/nb<100;o.suma=ok;
 // el ganador sale del resultado (azar sobre el resultado, no sobre los PTB): puede ganar quien suma menos PTB en alguna batalla, pero la mayoría coincide
 let agree=0,all=0;for(let s=1;s<=40;s++)fmsSim('l10',{alea:'media'},s*31,ids).J.flatMap(j=>j.bat).forEach(b=>{all++;if((b.qa>b.qb)===(b.pa>b.pb))agree++});o.coherencia=agree/all>.8;
 // botón i y ventana
 S.v='liga';S.lgMode='rapida';R();await w(100);
 o.boton=!!document.querySelector('button.svi');
 document.querySelector('button.svi').click();await w(50);
 const ov=document.getElementById('svov');o.ventana=!!ov&&/Ventajas de estilo/i.test(ov.innerText)&&/ventaja/i.test(ov.innerText)&&/desventaja/i.test(ov.innerText);
 const n=TIPOS_ALL.filter(t=>t!=='Completo').length;o.paginas=new RegExp('1 / '+n).test(ov.innerText);
 const seen=[];for(let i=0;i<n;i++){svInfo(i);seen.push(document.querySelector('.svt').innerText.toLowerCase())}
 o.todos=new Set(seen).size===n&&TIPOS_ALL.filter(t=>t!=='Completo').every(t=>seen.includes(t.toLowerCase()));
 svInfo(0);const t0=document.querySelector('.svt').innerText;svInfo(-1);o.ciclo=document.querySelector('.svt').innerText!==t0&&/ \/ /.test(ov.innerText);
 // Métrico: ventaja Showman y Teatral; desventaja Poético
 svInfo(0);o.reglas=/Métrico/i.test(T())&&/Showman/.test(document.querySelector('.svr.ok').innerText)&&/Poético/.test(document.querySelector('.svr.no').innerText);
 document.querySelector('.svx').click();o.cierra=!document.getElementById('svov');
 // tipos del panel: Genio y Coherente
 setTipoCfg({w:{...getTipoCfg().w,'Genio':{ing:60,pun:20,flow:20},'Coherente':{con:50,flow:25,ing:25}},comp:8});svInfo(0);
 const n2=TIPOS_ALL.filter(t=>t!=='Completo').length;let cog='';for(let i=0;i<n2;i++){svInfo(i);if(/Coherente/i.test(document.querySelector('.svt').innerText))cog=document.querySelector('.svd').innerText}
 o.nueve=n2===9&&/ni una barra de relleno/.test(cog);
 return o});
console.log(JSON.stringify(o.dbg));const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
