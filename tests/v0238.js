const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:al,xi:[],lgu:['es']}};
 const rank=c=>ALB_ST[c.r]*10+({com:0,rar:1,esp:2,epi:3,leg:4,his:5})[c.r];
 const srt=ALBP.slice().sort((a,b)=>rank(b)-rank(a)||cardOvr(b)-cardOvr(a)),worst=ALBP.slice().sort((a,b)=>rank(a)-rank(b)||cardOvr(a)-cardOvr(b));
 // modelo de viralidad
 const vNone=vlOfIds([]),vBest=vlOfIds(srt.slice(0,10).map(c=>c.id)),vWorst=vlOfIds(worst.slice(0,10).map(c=>c.id));
 o.rango=vNone.v===0&&vBest.v>vWorst.v+40&&vBest.v<=100&&vWorst.v>=0;
 const tp=c=>cardTipo(c),t0=tp(srt[0]);
 const same=ALBP.filter(c=>tp(c)===t0).sort((a,b)=>rank(b)-rank(a)).slice(0,6).map(c=>c.id);
 const vSame=vlOfIds(same),vSame3=vlOfIds(same.slice(0,3));
 o.penaliza=vSame.rep.length===1&&vSame.pen>0&&vSame3.pen===0;
 const bt={};srt.forEach(c=>{if(!bt[tp(c)])bt[tp(c)]=c});const varied=Object.values(bt).slice(0,7).map(c=>c.id);
 o.variedad=vlOfIds(varied).va>vlOfIds(srt.filter(c=>tp(c)===t0).slice(0,3).map(c=>c.id)).va;
 o.vacios=vlOfIds(srt.slice(0,5).map(c=>c.id)).v<vBest.v;
 // visitas: más fama, nivel y viralidad = más visitas; la variación no baja de 1000
 const A={ov:90,r:'his',tp:'Métrico'},Bq={ov:88,r:'leg',tp:'Rapero'},Cq={ov:60,r:'com',tp:'Métrico'};
 o.visitas=vlViews(A,Bq,80,{},0)>vlViews(Cq,Cq,80,{},0)*10&&vlViews(A,Bq,90,{},0)>vlViews(A,Bq,20,{},0)&&vlViews(Cq,Cq,0,{},-3)>=1000;
 o.mods=vlViews(A,Bq,60,{rep:true},0)>vlViews(A,Bq,60,{},0)&&vlViews(A,Bq,60,{up:true},0)>vlViews(A,Bq,60,{},0)&&vlViews(A,{ov:88,r:'leg',tp:'Showman'},60,{},0)>vlViews(A,Bq,60,{},0);
 o.fmt=fmtViews(999)==='999'&&/^12\d? K$/.test(fmtViews(125000))&&/M$/.test(fmtViews(2500000));
 // la simulación lleva viralidad y visitas por batalla (deterministas con la misma semilla)
 const ids=srt.slice(0,10).map(c=>c.id),r1=fmsSim('l10',{alea:'media'},99,ids),r2=fmsSim('l10',{alea:'media'},99,ids);
 const bats=r1.J.flatMap(j=>j.bat).concat([r1.po.res]);
 o.sim=r1.vir&&r1.vir.v===vBest.v&&r1.op.vir===vBest.v&&bats.every(x=>x.vw>=1000)&&JSON.stringify(r1.J)===JSON.stringify(r2.J);
 const lo=fmsSim('l10',{alea:'media'},99,worst.slice(0,10).map(c=>c.id)),med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
 o.masViral=med(bats.map(x=>x.vw))>med(lo.J.flatMap(j=>j.bat).map(x=>x.vw))*20;
 // pantalla de Modo CEO con el medidor
 S.v='liga';S.lgMode='sandbox';S.lgSel='es';R();await w(100);
 o.cajaSb=/viralidad de la liga/i.test(T())&&/0<small>\/100|0\s*\/100/.test(document.body.innerHTML.replace(/\s+/g,' '))||/viralidad de la liga/i.test(T());
 const es=nlgDef('es');await xiAuto();await w(100);
 const vl=vlOfIds(nlgLineup('es'));
 o.cajaValor=document.querySelector('.vln')&&parseInt(document.querySelector('.vln').innerText)===vl.v&&vl.v>0&&/visitas típicas/i.test(T());
 o.tickVir=msProg().p.maxvir===vl.v&&mwProg().p.maxvir===vl.v;
 // quitar cartas no baja el máximo alcanzado
 await xiClear();await w(100);o.maxSigue=msProg().p.maxvir===vl.v&&parseInt(document.querySelector('.vln').innerText)===0;
 await xiAuto();
 // simulación: las visitas se revelan junto con los puntos
 simGo();await w(100);
 o.antes=/Jornada 1 de/.test(T())&&!/▶ \d/.test(T());
 simRev(1);await w(100);o.revela=/▶ [\d.,]+ ?[KM]?/.test(T())&&/Visitas hasta ahora/i.test(T());
 const first=S.simR.J[0].bat[0].vw;o.tickView=msProg().p.maxview===Math.floor(first/1000);
 simRev(99);await w(100);o.jornada=/Visitas de la jornada/i.test(T());
 const mx=Math.max(...S.simR.J[0].bat.map(x=>x.vw));o.tickMax=msProg().p.maxview===Math.floor(mx/1000);
 simEnd();await w(150);
 const all=S.simR.J.flatMap(j=>j.bat).concat([S.simR.po.res]),top=Math.max(...all.map(x=>x.vw));
 o.final=/Visitas totales/i.test(T())&&/Batalla más vista/i.test(T())&&document.querySelector('.vlr')&&new RegExp(String(S.simR.vir.v)).test(document.querySelector('.vlr').innerText);
 o.tickFin=msProg().p.maxview>=Math.floor(top/1000)&&mwProg().p.maxview>=Math.floor(top/1000)&&msProg().p.maxvir>=S.simR.vir.v;
 simExit();
 // Simulación rápida también
 S.lgSel=null;S.lgMode='rapida';S.me.shop.xi=srt.slice(0,6).map(c=>c.id);R();await w(100);
 o.cajaRapida=!/viralidad de la liga/i.test(T())&&/tu liga: 6 cartas/i.test(T());
 simGo();await w(100);o.simRap=!S.simR.vir&&S.simR.J[0].bat[0].vw===0&&S.simR.players.length===10;simExit();
 // misiones
 const ids2=['dvir','dview'].map(i=>MS_POOL.find(x=>x.id===i)),ws=['wvir','wview'].map(i=>MW_POOL.find(x=>x.id===i));
 o.pool=ids2.every(x=>x&&x.g==='l'&&x.r>0)&&ws.every(Boolean)&&ids2[1].u===' K'&&ws[1].u===' K';
 msMax('maxvir',40);msMax('maxvir',30);o.msMax=msProg().p.maxvir>=40;
 const _mt=msToday;msToday=()=>[MS_POOL.find(x=>x.id==='dview'),MS_POOL.find(x=>x.id==='dvir')];
 const bx=msBox();msToday=_mt;o.unidad=/\/100 K/.test(bx)&&/\/50</.test(bx)&&/viralidad/i.test(bx)&&/visitas en una batalla/i.test(bx);
 return o});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
