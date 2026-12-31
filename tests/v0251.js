const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:850}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=3);
 const nat=(lg,used)=>ALBP.filter(c=>!nlgForeign(nlgDef(lg),c)&&!used.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a));
 const used=new Set(),lx={};['es'].forEach(lg=>{const l=nat(lg,used).slice(0,10).map(c=>c.id);l.forEach(x=>used.add(x));lx[lg]=l});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:9000,alb:al,xi:[],lgu:['es'],lgx:lx}};
 S.v='liga';S.lgMode='sandbox';S.cmT='larga';R();await plgNew();await w(100);
 // temporada 1: sin play-off al final
 S.lgSel='es';R();simGo();simEnd();await w(300);
 o.sinPo=S.simR.po===null&&!/contra un aspirante/i.test(T());
 const T0=S.simR.T[0].map(x=>x.p.id),ocho=T0[7],desc=T0.slice(-2);
 await plgClose();await w(300);let pl=shopS().pl;
 o.pend=pl.po.es&&pl.po.es.a===ocho;o.prev=pl.prev.es.length===10&&pl.pv.es>=0;
 S.simOn=false;S.simR=null;S.lgSel='es';R();await w(100);
 o.panel=/Play-off/i.test(T())&&/Ascensos/i.test(T());
 // bloqueo de simulación
 simGo();await w(100);o.bloq=!S.simR;
 // rellenar huecos con los mejores libres (ascensos)
 await xiAuto();await w(200);o.llena=nlgLineup('es').filter(Boolean).length===10&&desc.every(id=>!nlgLineup('es').includes(id));
 // aspirante: candidatos válidos
 const cand=ALBP.filter(c=>!nlgLineup('es').includes(c.id)&&!plgVet('es',c.id)&&nlgCan(nlgDef('es'),nlgLineup('es'),nlgLineup('es').indexOf(ocho),c.id));
 plgPick('es');await w(80);o.sheet=/Aspirante/i.test(T());plgPickClose();
 // forzamos que gane el aspirante (stub del combate) y luego que gane el 8º
 const rv=cand[0].id,sp=window.simPlayoff;
 window.simPlayoff=(a,b2)=>({a:{id:a},b:{id:b2},res:{qa:0,qb:1,pa:50,pb:60},ok:false});
 plgRival('es',rv);await plgPlay('es');await w(200);pl=shopS().pl;
 o.rivalGana=!pl.po.es&&nlgLineup('es').includes(rv)&&!nlgLineup('es').includes(ocho)&&pl.vet.es[ocho]===pl.t&&plgVet('es',ocho);
 o.hp=pl.hp.length===1&&pl.hp[0].w===rv;o.msg=/desciende/i.test(T());
 // sin bloqueo ya
 simGo();await w(150);o.simOk=!!S.simR&&S.simR.po===null;
 S.simOn=false;S.simR=null;
 // público: cambios respecto a la temporada anterior
 let m=plgMood('es');o.moodTipo=['hype',null,'rech','cans'].includes(m.k);
 const prev=nlgLineup('es').slice();
 const setPrev=ids=>{const q=shopS().pl;return shopSave({...shopS(),pl:{...q,prev:{...q.prev,es:ids},rep:{...(q.rep||{})}}})};
 await setPrev(prev);m=plgMood('es');o.sinCambios=m.k===null||m.k==='cans'||m.k==='hype';
 await setPrev(prev.map((x,i)=>i<7?'zz'+i:x));m=plgMood('es');o.rechazo=m.k==='rech'&&Math.abs(m.mult-.85)<.2;
 await shopSave({...shopS(),pl:{...shopS().pl,prev:{es:prev},rep:{es:2}}});m=plgMood('es');o.cansancio=m.k==='cans'&&m.mult<1;
 // hype: salen 2 peores (forzados por veto) y entran mejores → prev con dos flojos
 const weak=ALBP.filter(c=>!prev.includes(c.id)).sort((a,b)=>cardOvr(a)-cardOvr(b)).slice(0,1).map(c=>c.id);
 const pv2=prev.slice();const fo=pv2.indexOf(prev[9]);pv2[fo]=weak[0];
 await shopSave({...shopS(),pl:{...shopS().pl,prev:{es:pv2},rep:{es:0},pv:{es:75}}});m=plgMood('es');o.hype=m.k==='hype'&&m.mult>1;o.arr=m.arr===.06;
 o.clamp=m.mult<=1.15&&m.mult>=.8;
 // opciones de simulación
 const op=plgOpt('es');o.opt=op.nopo===true&&op.vmul===m.mult&&Array.isArray(op.angry);
 simGo();await w(100);o.vmulSim=S.simR.op.vmul===m.mult;S.simOn=false;S.simR=null;
 // enfado: negarse al echar a un MC que se mantuvo
 const q0=shopS().pl;const kept=nlgLineup('es')[1];await shopSave({...shopS(),pl:{...q0,prev:{es:nlgLineup('es').slice()},ang:{}}});
 const mr=Math.random;Math.random=()=>0;S.lgSel='es';const i1=nlgLineup('es').indexOf(kept);await xiSet(i1,null);Math.random=mr;await w(100);
 o.seNiega=nlgLineup('es')[i1]===kept&&shopS().pl.ang[kept]===shopS().pl.t;
 o.angryMood=plgMood('es').ang.includes(kept);
 simGo();await w(100);const pj=S.simR.players.find(x=>x.id===kept),cc=ALB.find(c=>c.id===kept);o.rinde=pj.ov<cardOvr(cc);S.simOn=false;S.simR=null;
 // ya enfadado: se va
 Math.random=()=>0;await xiSet(i1,null);Math.random=mr;await w(100);o.seVa=nlgLineup('es')[i1]==null;
 // probabilidad alta no se da con suerte
 const k2=nlgLineup('es')[3];const j2=nlgLineup('es').indexOf(k2);Math.random=()=>0.999;await xiSet(j2,null);Math.random=mr;await w(100);o.salePorBuenaSuerte=nlgLineup('es')[j2]==null&&!shopS().pl.ang[k2];
 // un MC recién fichado (no estaba antes) se echa sin problema
 const nuevo=ALBP.find(c=>!nlgLineup('es').includes(c.id)&&!plgVet('es',c.id)&&!(shopS().pl.prev.es||[]).includes(c.id)&&nlgCan(nlgDef('es'),nlgLineup('es'),j2,c.id));
 await xiSet(j2,nuevo.id);await w(100);Math.random=()=>0;await xiSet(j2,null);Math.random=mr;await w(100);o.nuevoLibre=nlgLineup('es')[j2]==null;
 // vaciar bloqueado
 const bf=JSON.stringify(nlgLineup('es'));await xiClear();o.vaciarNo=JSON.stringify(nlgLineup('es'))===bf;
 // en corta nada de esto aplica
 S.cmT='corta';o.cortaOpt=Object.keys(plgOpt('es')).length===0;
 }catch(e){o.EXC=String(e.stack).slice(0,400)}
 return o});
if(o.EXC)console.log('EXC',o.EXC);
const bad=Object.keys(o).filter(k=>k!=='EXC'&&!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
