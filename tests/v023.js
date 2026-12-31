const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('u1','jugador',{},false);const al={};ALB.forEach(c=>al[c.id]=1);
 S.me={uid:'u1',u:'jugador',shop:{own:[],spent:0,bonus:0,alb:al,xi:[]}};S.admin=false;S.v='home';R();await w(300);
 /* misiones: 4 diarias (1 de Cajón Desastre) y 3 semanales */
 const d=msToday();o.diarias=d.length===4&&d.filter(m=>m.g==='l').length===1&&d.filter(m=>m.g==='a').length===1&&d.filter(m=>m.g==='v').length===2;
 const wk=mwToday();o.semanales=wk.length===3&&new Set(wk.map(m=>m.id)).size===3;
 o.cajas=document.querySelectorAll('.msbox').length>=2&&/n\/4|\/4/.test(document.body.innerText)&&/Misiones semanales de Cajón Desastre/.test(document.body.innerText);
 /* progreso: simular, girar, rellenar liga */
 localStorage.removeItem('vfms_ms_u1');localStorage.removeItem('vfms_mw_u1');
 S.v='liga';S.lgMode='rapida';R();await w(200);o.vJugador=!!document.querySelector('.smw');
 simGo();simGo();await w(100);
 let dp=msProg().p,wp=mwProg().p;o.simTick=dp.sim===2&&wp.sim===2&&dp.v_liga===undefined;
 S.v='album';S.alT='cartas';R();await w(200);document.querySelector('#algrid .alk:not(.lock)').click();await w(100);
 albZoomFlip();albZoomFlip();albZoomFlip();albZoomFlip();albZoomFlip();await w(100);
 dp=msProg().p;wp=mwProg().p;o.flipTick=dp.flip===3&&wp.flip===3;
 albZoomFlip();o.unflipNo=msProg().p.flip===3;albZoomClose();await w(50);
 const ids=ALBP.slice(0,10).map(c=>c.id);S.me.shop.xi=ids.slice(0,9).concat([null]);
 S.v='liga';S.lgMode='rapida';R();await w(100);await xiSet(9,ids[9]);await w(200);dp=msProg().p;wp=mwProg().p;o.xiTick=dp.xiset===1&&wp.xiset===1&&wp.xi10===1;
 go('home');await w(100);go('liga');await w(100);o.visitTick=msProg().p.v_liga>=1;
 /* reclamar una misión semanal completada */
 const w0=mwToday()[0];const pr=mwProg();pr.p[w0.ev]=w0.n;localStorage.setItem(mwLS(),JSON.stringify(pr));
 S.v='home';R();await w(200);const bal=coinBal();
 await mwClaim(w0.id);await w(300);o.claim=mwDone().includes(w0.id)&&coinBal()>bal;
 await mwClaim(w0.id);await w(200);o.claim1=mwDone().filter(x=>x===w0.id).length===1;
 /* otra semana: progreso a cero */
 const k=JSON.parse(localStorage.getItem(mwLS()));k.k='2000-01-03';localStorage.setItem(mwLS(),JSON.stringify(k));o.semNueva=Object.keys(mwProg().p).length===0;
 /* el editor sigue siendo solo de admin */
 o.noAdmin=!isAdmin();
 return o});
console.log(JSON.stringify(r));const bad=Object.entries(r).filter(([k,v])=>v!==true);
console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
