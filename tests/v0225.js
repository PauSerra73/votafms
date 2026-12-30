const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','admin',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 const xi=ALB.filter(c=>c.r==='leg'||c.r==='his').slice(0,10).map(c=>c.id);
 S.me={uid:'a1',u:'admin',shop:{own:[],spent:0,bonus:5000,alb:al,xi}};S.admin=true;S.adm=[];S.v='album';S.alT='xi';R();await w(250);
 /* solo liga de 10; el resto, próximamente */
 o.chips=document.querySelectorAll('.smw .albar button.fut[disabled]').length===2&&/próximamente/.test(document.querySelector('.smw').innerText);
 simSet('simF','l12');o.soloL10=(S.simF||'l10')==='l10';
 /* jornada a jornada */
 simGo();await w(200);
 o.cruces=document.querySelectorAll('.smcur .smb.fx').length===5&&/Jornada 1 de 9/.test(document.querySelector('.smcur').innerText)&&!document.querySelector('.smt table')&&!document.querySelector('.smc');
 o.botones=!!document.querySelector('.smcur button[onclick="simRev(1)"]')&&!!document.querySelector('.smcur button[onclick="simRev(99)"]');
 simRev(1);await w(100);o.uno=document.querySelectorAll('.smcur .smb:not(.fx)').length===1&&document.querySelectorAll('.smcur .smb.fx').length===4&&!document.querySelector('.smt table');
 simRev(99);await w(100);o.todos=document.querySelectorAll('.smcur .smb:not(.fx)').length===5&&!!document.querySelector('.smcur button[onclick="simNext()"]')&&/Clasificación tras la jornada 1/.test(document.body.innerText)&&document.querySelectorAll('.smt table tr').length===11;
 simNext();await w(100);o.sig=/Jornada 2 de 9/.test(document.querySelector('.smcur').innerText)&&document.querySelectorAll('.smcur .smb.fx').length===5&&/Clasificación tras la jornada 1/.test(document.body.innerText)&&!!document.querySelector('details.smt');
 /* recorrer hasta el final */
 let guard=0;while(!document.querySelector('.smc')&&guard++<30){const cur=document.querySelector('.smcur');if(!cur)break;simRev(99);await w(30);simNext();await w(30)}
 o.final=!!document.querySelector('.smc')&&document.querySelectorAll('.smt table tr.zc').length===1&&document.querySelectorAll('.smt table tr.zd').length===2&&document.querySelectorAll('.smt table tr.zp').length===1&&/Play Off/.test(document.body.innerText);
 o.pasos=guard<=12;
 simGo();await w(100);simEnd();await w(100);o.saltar=!!document.querySelector('.smc');
 /* ventajas de estilo editables */
 o.svDef=getStyleRules().length===16&&STYLE_BONUS('Métrico','Showman')===2&&STYLE_BONUS('Showman','Métrico')===-2&&STYLE_BONUS('Métrico','Poético')===-2&&STYLE_BONUS('Genio','Showman')===0;
 S.v='admin';S.admTab='crm';R();await w(250);
 o.svUI=[...document.querySelectorAll('summary')].some(e=>/Ventajas de estilo \(16\)/.test(e.textContent));
 const cfg=getTipoCfg();cfg.w['Genio']={ing:60,con:20,pun:20};setTipoCfg(cfg);R();await w(100);
 CR.svAdd();await w(100);const n=getStyleRules().length;o.svAdd=n===17;
 CR.svSet(16,0,'Genio');CR.svSet(16,1,'Showman');CR.svSet(16,2,'3.5');o.svEdit=STYLE_BONUS('Genio','Showman')===3.5&&STYLE_BONUS('Showman','Genio')===-3.5;
 await CR.svSave();await w(300);o.svGuarda=Array.isArray(CR.sv)&&CR.sv.length===17&&CR.sv.some(r=>r[0]==='Genio'&&r[1]==='Showman'&&r[2]===3.5);
 const doc=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','cards'));o.svDoc=doc.exists()&&JSON.parse(doc.data().sv).length===17;
 CR.svDel(0);CR.svDel(0);await w(100);o.svDel=getStyleRules().length===15;
 /* la regla cambia el resultado: Genio con ventaja enorme gana más */
 setStyleRules([['Genio','Showman',15]]);
 setTipoCfg(cfg);const gens=ALBP.filter(c=>cardTipo(c)==='Genio').slice(0,5).map(c=>c.id),shws=ALBP.filter(c=>cardTipo(c)==='Showman').slice(0,5).map(c=>c.id);
 const gw=(est)=>{let n=0;for(let i=1;i<=40;i++){const s=fmsSim('l10',{alea:'media',estilo:est},i,gens.concat(shws)),tpOf={};s.players.forEach(q=>tpOf[q.id]=q.tp);s.J.forEach(j=>j.bat.forEach(q=>{const A=tpOf[q.a],B=tpOf[q.b];if(A==='Genio'&&B==='Showman'&&q.qa>q.qb||B==='Genio'&&A==='Showman'&&q.qb>q.qa)n++}))}return n};
 const wCon=gw(true),wSin=gw(false);
 o.svEfecto=wCon>wSin+15;
 await CR.svReset();await w(300);o.svReset=CR.sv===null&&getStyleRules().length===16;
 return o});
console.log(JSON.stringify(r));const bad=Object.entries(r).filter(([k,v])=>v!==true);
console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
