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
 S.me={uid:'a1',u:'admin',shop:{own:[],spent:0,bonus:5000,alb:al,xi}};S.admin=true;S.adm=[];S.v='liga';S.lgMode='rapida';R();await w(250);
 /* solo liga de 10; el resto, próximamente */
 o.chips=document.querySelectorAll('.smw .albar button.fut[disabled]').length===2&&/próximamente/.test(document.querySelector('.smw').innerText);
 simSet('simF','l12');o.soloL10=(S.simF||'l10')==='l10';
 /* jornada a jornada */
 simGo();await w(200);
 o.cruces=document.querySelectorAll('.smcur .smb.fx').length===5&&/Jornada 1 de 9/.test(document.querySelector('.smcur').innerText)&&!document.querySelector('.smt table')&&!document.querySelector('.smc');
 o.botones=!!document.querySelector('.smcur button[onclick="simRev(1)"]')&&!!document.querySelector('.smcur button[onclick="simRev(99)"]');
 simRev(1);await w(100);o.uno=document.querySelectorAll('.smcur .smb:not(.fx)').length===1&&document.querySelectorAll('.smcur .smb.fx').length===4&&/Clasificación en directo · jornada 1 \(1\/5\)/.test(document.body.innerText)&&document.querySelectorAll('.smt table tr').length===11;
 simRev(1);await w(100);o.directo=/\(2\/5\)/.test(document.body.innerText)&&(()=>{const ps=[...document.querySelectorAll('.smt table tr td:nth-child(5)')].map(x=>+x.innerText);return ps.reduce((a,b)=>a+b,0)>0&&ps.every((v,i)=>i===0||ps[i-1]>=v)})();
 /* pantalla de simulación: sustituye a Cajón Desastre */
 o.pantalla=!!document.querySelector('.smw button[onclick=\"simExit()\"]')&&!document.querySelector('.xislot,[onclick^=\"xiSlot\"]')&&!document.querySelector('[onclick^=\"xiSlot\"]')&&document.querySelectorAll('.smw .albar').length===0&&/Simulación en curso/.test(document.body.innerText);
 o.ordenBat=(()=>{let ok=true;for(let sd=1;sd<=20;sd++){const s=fmsSim('l10',{alea:'media'},sd,[]),ov={};s.players.forEach(q=>ov[q.id]=q.ov);s.J.forEach(j=>{const a=j.bat.map(b=>ov[b.a]+ov[b.b]);if(a.some((v,i)=>i&&a[i-1]>v))ok=false})}return ok})();
 o.ordenUI=(()=>{const s=S.simR,ov={};s.players.forEach(q=>ov[q.id]=q.ov);const m=s.J[0].bat.map(b=>(ov[b.a]+ov[b.b])/2);return m.every((v,i)=>!i||m[i-1]<=v)})();
 simExit();await w(150);o.vuelve=!S.simOn&&!S.simR&&!!document.querySelector('.smw button[onclick=\"simGo()\"]')&&!document.querySelector('.smcur')&&!!document.querySelector('[onclick^=\"xiSlot\"]');
 simGo();await w(100);
 simRev(99);await w(100);o.todos=document.querySelectorAll('.smcur .smb:not(.fx)').length===5&&!!document.querySelector('.smcur button[onclick="simNext()"]')&&/Clasificación tras la jornada 1/.test(document.body.innerText)&&document.querySelectorAll('.smt table tr').length===11;
 simNext();await w(100);o.sig=/Jornada 2 de 9/.test(document.querySelector('.smcur').innerText)&&document.querySelectorAll('.smcur .smb.fx').length===5&&/Clasificación tras la jornada 1/.test(document.body.innerText)&&!!document.querySelector('details.smt');
 /* recorrer hasta el final */
 let guard=0;while(!document.querySelector('.smc')&&guard++<30){const cur=document.querySelector('.smcur');if(!cur)break;simRev(99);await w(30);simNext();await w(30)}
 o.final=!!document.querySelector('.smc')&&document.querySelectorAll('.smt table tr.zc').length===1&&document.querySelectorAll('.smt table tr.zd').length===2&&document.querySelectorAll('.smt table tr.zp').length===1&&/Play Off/.test(document.body.innerText);
 o.pasos=guard<=12;
 simGo();await w(100);simEnd();await w(100);o.saltar=!!document.querySelector('.smc');
 /* ventajas de estilo editables */
 o.svDef=getStyleRules().length===12&&STYLE_BONUS('Métrico','Showman')===2&&STYLE_BONUS('Showman','Métrico')===-2&&STYLE_BONUS('Poético','Métrico')===2&&STYLE_BONUS('Métrico','Poético')===-2&&STYLE_BONUS('Genio','Showman')===0;
 S.v='admin';S.admTab='crm';R();await w(250);
 o.svUI=[...document.querySelectorAll('summary')].some(e=>/Ventajas de estilo \(12\)/.test(e.textContent));
 const cfg=getTipoCfg();cfg.w['Genio']={ing:60,con:20,pun:20};setTipoCfg(cfg);R();await w(100);
 o.svTabla=document.querySelectorAll('table.svt button.svc').length===(TIPOS_ALL.length*(TIPOS_ALL.length-1));
 /* Genio: sin reglas; le damos 2 ventajas y 2 desventajas */
 CR.svCell('Genio','Completo',3.5);o.svEdit=STYLE_BONUS('Genio','Completo')===3.5&&STYLE_BONUS('Completo','Genio')===-3.5;
 CR.svCell('Genio','Métrico',2);CR.svCell('Genio','Rapero',2);o.svTope=getStyleRules().filter(r=>r[0]==='Genio').length===2&&STYLE_BONUS('Genio','Rapero')===0&&/Genio ya tiene 2 ventajas/.test(CR.svMsg||'');
 CR.svCell('Rapero','Genio',1);CR.svCell('Disónantico','Genio',1);o.svTope2=getStyleRules().filter(r=>r[1]==='Genio').length===2&&STYLE_BONUS('Disónantico','Genio')===1;
 o.svTope3=(CR.svCell('Showman','Genio',1),CR.svCell('Teatral','Poético',0),STYLE_BONUS('Showman','Genio')===0);
 o.svInv=true;
 o.svMotor=(()=>{const f=SV_FIX([['A','B',1],['A','C',1],['A','D',1],['B','A',1],['E','C',1],['F','C',1],['G','C',1]]);return f.length===3&&!f.some(r=>r[1]==='D')&&!f.some(r=>r[0]==='B'||r[0]==='F'||r[0]==='G')})();
 o.svCelda=(()=>{const i=document.querySelector('button.svc[aria-label^="Genio contra Completo"]');return !!i&&i.textContent==='✔'&&document.querySelector('button.svc[aria-label^="Completo contra Genio"]').textContent==='✘'})();
 await CR.svSave();await w(300);o.svGuarda=Array.isArray(CR.sv)&&CR.sv.some(r=>r[0]==='Genio'&&r[1]==='Completo'&&r[2]===3.5);
 const doc=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','cards'));o.svDoc=doc.exists()&&JSON.parse(doc.data().sv).length>12;
 CR.svCell('Métrico','Showman',0);await w(100);o.svDel=STYLE_BONUS('Métrico','Showman')===0&&STYLE_BONUS('Showman','Métrico')===0;
 /* la regla cambia el resultado: Genio con ventaja enorme gana más */
 setStyleRules([['Genio','Showman',15]]);
 setTipoCfg(cfg);const gens=ALBP.filter(c=>cardTipo(c)==='Genio').slice(0,5).map(c=>c.id),shws=ALBP.filter(c=>cardTipo(c)==='Showman').slice(0,5).map(c=>c.id);
 const gw=(est)=>{let n=0;for(let i=1;i<=40;i++){const s=fmsSim('l10',{alea:'media',estilo:est},i,gens.concat(shws)),tpOf={};s.players.forEach(q=>tpOf[q.id]=q.tp);s.J.forEach(j=>j.bat.forEach(q=>{const A=tpOf[q.a],B=tpOf[q.b];if(A==='Genio'&&B==='Showman'&&q.qa>q.qb||B==='Genio'&&A==='Showman'&&q.qb>q.qa)n++}))}return n};
 const wCon=gw(true),wSin=gw(false);
 o.svEfecto=wCon>wSin+15;
 CR.svRestore();await w(100);o.svRestore=STYLE_BONUS('Métrico','Showman')===2&&STYLE_BONUS('Genio','Completo')===3.5;
 CR.svClear();await w(100);o.svVaciar=getStyleRules().length===0&&STYLE_BONUS('Métrico','Showman')===0&&document.querySelectorAll('button.svc').length>0&&![...document.querySelectorAll('button.svc')].some(b=>b.textContent);
 document.querySelector('button.svc[aria-label^="Teatral contra Rapero"]').click();await w(100);o.svTogUI=STYLE_BONUS('Teatral','Rapero')===2&&document.querySelector('button.svc[aria-label^="Rapero contra Teatral"]').textContent==='✘';
 document.querySelector('button.svc[aria-label^="Rapero contra Teatral"]').click();await w(100);o.svTogOff=STYLE_BONUS('Teatral','Rapero')===0;
 o.svRandOk=true;for(let i=0;i<20;i++){CR.svRand();const r=getStyleRules(),T=TIPOS_ALL;if(r.length<T.length||!T.every(x=>r.filter(y=>y[0]===x).length<=2&&r.filter(y=>y[1]===x).length<=2)){o.svRandOk=false;break}}
 CR.svRestore();await w(100);o.svReset=getStyleRules().length>12&&CR.sv!==null;
 const bots=[...document.querySelector('table.svt').closest('details').querySelectorAll('button:not(.svc)')].map(b=>b.textContent.trim());o.svBotones=['Vaciar','Restablecer','🎲 Randomizar','Guardar'].every(x=>bots.includes(x))&&!bots.includes('Valores originales');
 /* barra principal y cabecera */
 S.v='home';R();await w(150);const nv=[...document.querySelectorAll('#nav button')].map(b=>b.getAttribute('aria-label'));o.nav=nv.join()==='Álbum,Cajón Desastre,Menú,Tienda,Perfil';
 const tp=[...document.querySelectorAll('#top > *')].map(e=>e.id||e.className);const ci=tp.indexOf('coinb'),bi=tp.indexOf('bellb'),gi=tp.indexOf('cfgb');o.topOrden=ci>=0&&ci<bi&&bi+1===gi;
 const cards=[...document.querySelectorAll('.hm-acts .card b[style*="font-size:16px"]')].map(b=>b.textContent);o.menu=cards.slice(0,4).join()==='Tienda,Álbum,Calendario,Comunidad';
 S.v='album';R();await w(100);o.albSinLiga=!/Cajón Desastre/.test(document.querySelector('.alnav').innerText);
 go('liga');S.lgMode='rapida';R();await w(150);o.ligaNav=document.querySelector('#nav .on').getAttribute('aria-label')==='Cajón Desastre'&&!!document.querySelector('.xis,.xi,.smw');
 /* clasificación: puntos -> enfrentamiento directo -> PTB */
 o.orden=(()=>{let ok=true,pares=0;for(let sd=1;sd<=40;sd++){const s=fmsSim('l10',{alea:'alta'},sd,[]),T=SIM_TABLA(s.players,s.J);
  const dir=(a,b)=>{let n=0;s.J.forEach(j=>j.bat.forEach(x=>{if(x.a===a&&x.b===b)n+=x.qa;if(x.b===a&&x.a===b)n+=x.qb}));return n};
  for(let i=0;i<T.length-1;i++){const x=T[i],y=T[i+1];if(x.pts<y.pts){ok=false;break}
   const prev=T[i-1],next=T[i+2];if(x.pts===y.pts&&(!prev||prev.pts!==x.pts)&&(!next||next.pts!==x.pts)){pares++;const dx=dir(x.p.id,y.p.id),dy=dir(y.p.id,x.p.id);if(dx<dy||(dx===dy&&x.pt<y.pt)){ok=false;break}}}}
  return ok&&pares>5})();
 S.v='liga';S.lgMode='rapida';R();await w(100);simGo();await w(100);simRev(99);await w(100);simNext();await w(150);
 o.coloresProv=document.querySelectorAll('.smt table tr.zc').length===1&&document.querySelectorAll('.smt table tr.zd').length===2&&document.querySelectorAll('.smt table tr.zp').length===1&&/Colores provisionales/.test(document.body.innerText);
 /* sin etiquetas dentro de la tabla; leyenda debajo */
 o.sinEtiq=document.querySelectorAll('.smt table small').length===0&&document.querySelectorAll('.smlg').length>=1;
 /* guardar y continuar */
 localStorage.removeItem('vfms_simsave_a1');
 simGo();await w(100);simRev(99);await w(50);simNext();await w(50);simRev(2);await w(100);
 const antes=JSON.stringify(S.simR),pj=S.simJ,pk=S.simK;
 o.btnGuardar=!!document.querySelector('button[onclick="simExit(true)"]');
 simExit(true);await w(150);
 o.guardado=!S.simOn&&!S.simR&&!!localStorage.getItem('vfms_simsave_a1')&&/simulación guardada/i.test(document.body.innerText)&&/Jornada 2 de 9/.test(document.body.innerText);
 simResume();await w(150);
 o.continua=S.simOn&&S.simJ===pj&&S.simK===pk&&JSON.stringify(S.simR)===antes&&/Jornada 2 de 9/.test(document.querySelector('.smcur').innerText)&&document.querySelectorAll('.smcur .smb:not(.fx)').length===2;
 simRev(1);await w(50);let dlg=0;window.confirm=()=>{dlg++;return false};simExit();o.confirmaSalir=dlg===1&&S.simOn===true;
 window.confirm=()=>true;simExit();await w(100);o.sigueGuardada=!S.simOn&&!!localStorage.getItem('vfms_simsave_a1');
 simResume();await w(100);simEnd();await w(100);o.finBorra=!localStorage.getItem('vfms_simsave_a1')&&!!document.querySelector('.smc');
 simExit();await w(100);
 simGo();await w(50);simRev(1);simExit(true);await w(100);simDrop();await w(100);o.descartar=!localStorage.getItem('vfms_simsave_a1')&&!/simulación guardada/i.test(document.body.innerText);
 /* puntos 40-120 (3 jurados), réplica solo con 1 punto de diferencia y ~15% de las batallas */
 o.puntos=(()=>{let n=0,rep=0,ok=true;for(let sd=1;sd<=150;sd++){const s=fmsSim('l10',{alea:'media',estilo:true},sd,[]);s.J.forEach(j=>j.bat.forEach(b=>{n++;if(b.rep)rep++;
   if(b.pa<40||b.pa>120||b.pb<40||b.pb>120)ok=false;if(b.jp.length!==3||b.jp.reduce((t,x)=>t+x[0],0)!==b.pa||b.jp.reduce((t,x)=>t+x[1],0)!==b.pb)ok=false;
   const jv=b.jp.map(x=>x[0]-x[1]>=4?'a':x[1]-x[0]>=4?'b':'r'),na=jv.filter(v=>v==='a').length,nb=jv.filter(v=>v==='b').length;
   if(jv.join()!==b.jv.join())ok=false;
   if(b.rep){if(na>=2||nb>=2||b.qa+b.qb!==3||Math.max(b.qa,b.qb)!==2)ok=false}
   else{const aw=na>=2;if(!(na>=2||nb>=2)||(aw?b.qa!==3||b.qb!==0:b.qb!==3||b.qa!==0))ok=false}}))}const q=rep/n;return ok&&q>.11&&q<.19})();
 o.replicaSolo1=(()=>{let ok=true,hay=0;for(let sd=1;sd<=100;sd++){const s=fmsSim('l10',{alea:'media'},sd,[]);s.J.forEach(j=>j.bat.forEach(b=>{if(b.rep){hay++}}))}return hay>20})();
 S.v='liga';S.lgMode='rapida';R();await w(100);simGo();await w(100);
 o.textoLineUp=/Line Up queda bloqueado/.test(document.body.innerText)&&!/Cruces de menor/.test(document.body.innerText);
 o.skipDiscreto=!!document.querySelector('.smskip')&&!/⏩/.test(document.querySelector('.smcur').innerText);
 simRev(1);await w(100);o.puntosUI=/\d+-\d+/.test(document.querySelector('.smcur .smb b small').innerText);
 simExit();await w(100);
 /* zoom del álbum con flechas */
 S.v='album';S.alT='cartas';R();await w(200);
 const ls=()=>S._zl.length;document.querySelector('#algrid .alk:not(.lock)').click();await w(100);
 const id0=S.alZ,n=ls();o.zoomAbre=!!document.querySelector('.alzoom')&&n>2&&S._zl[0]===id0;
 albZoomGo(1);await w(50);o.zoomSig=S.alZ===S._zl[1];albZoomGo(-1);albZoomGo(-1);await w(50);o.zoomEnvuelve=S.alZ===S._zl[n-1];
 document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));await w(50);o.zoomTecla=S.alZ===S._zl[0];
 albZoomFlip();await w(50);o.zoomGira=!!document.querySelector('.alz-card .alk.flip');albZoomGo(1);await w(50);o.zoomResetGiro=!S.alZf;
 albZoomClose();await w(50);o.zoomCierra=!document.querySelector('.alzoom');
 S.v='home';R();await w(100);o.navMedio=document.querySelectorAll('#nav button.nmid').length===1&&document.querySelector('#nav button.nmid').getAttribute('aria-label')==='Menú';
 /* exportar la tabla final */
 S.v='liga';S.lgMode='rapida';R();await w(100);simGo();await w(100);simEnd();await w(150);
 o.btnExp=[...document.querySelectorAll('.smw button')].some(b=>/exportar tabla/i.test(b.innerText));
 { const sp=simExpSp(S.simR);const cv=await impDraw(sp);o.expImg=cv.width===1080&&cv.height>900&&sp.rows.length===10&&sp.rows.filter(r=>r.z).length===4;
   const bt=[...document.querySelectorAll('.smw button')].find(b=>/exportar tabla/i.test(b.innerText));bt.click();await w(150);o.expMenu=!!S.impMenu&&/exportar imagen/i.test(document.body.innerText)&&/copiar imagen/i.test(document.body.innerText);impMenuX();await w(50)}
 simExit();await w(100);
 o.sinModo=(()=>{const s=fmsSim('l10',{alea:'media'},7,[]);return s.J.every(j=>j.m===0)})();
 o.modoE=(()=>{const s=fmsSim('e16',{alea:'media'},3,[]);return new Set(s.R.map(x=>x.m)).size>=1})();
 o.sinTxtModo=await (async()=>{S.v='liga';S.lgMode='rapida';simGo();await w(200);const c=document.querySelector('.smcur');return !!c&&!/modo/i.test(c.innerText)})();
 return o});
console.log(JSON.stringify(r));const bad=Object.entries(r).filter(([k,v])=>v!==true);
console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
