const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:850}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{window.LARGA_BETA=true;const o={};const w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=3);
 const nat=(lg,used)=>ALBP.filter(c=>!nlgForeign(nlgDef(lg),c)&&!used.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a));
 const used=new Set(),lx={};['es','ar'].forEach(lg=>{const l=nat(lg,used).slice(0,10).map(c=>c.id);l.forEach(x=>used.add(x));lx[lg]=l});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:9000,alb:al,xi:[],lgu:['es','ar'],lgx:lx}};
 S.v='liga';S.lgMode='sandbox';S.lgSel=null;R();await w(100);
 o.tabs=/Partida corta/i.test(T())&&/Partida larga/i.test(T());
 plgSetT('larga');await w(50);o.empezar=/Empezar partida larga/i.test(T());
 S.plRl=true;await plgNew();await w(100);o.nuevo=shopS().pl&&shopS().pl.t===1&&/Temporada 1/i.test(T());
 plgSetT('corta');await w(50);o.corta=!/Temporada 1/i.test(T());plgSetT('larga');
 // temporada 1: liga España
 S.lgSel='es';R();await w(100);o.strip=/Partida larga/i.test(T())&&/Temporada 1/i.test(T());
 simGo();await w(100);o.sinCierre=!/Cerrar temporada/i.test(T());
 simEnd();await w(300);o.cierraBtn=/Cerrar temporada 1/i.test(T());o.sinRepetir=!/Repetir simulación/i.test(T());if(!o.cierraBtn)return {dbg:1,lm:S.lgMode,cmT:S.cmT,pl:!!shopS().pl,o:JSON.stringify(o),simOn:S.simOn,hasR:!!S.simR,lg:S.simR&&S.simR.lg,j:S.simJ,tot:S.simR&&S.simR.J.length,po:S.simR&&!!S.simR.po,t:T().slice(0,300)};
 const T0=S.simR.T[0].map(x=>x.p.id),desc=T0.slice(-2),camp=S.simR.champ.id;
 o.dbgF=JSON.stringify([S.simOn,!!S.simR,S.simR&&S.simR.lg,S.simJ,S.plBusy,!!shopS().pl,S.mlOn,!!S.mlR]);const _cf=window.confirm;let cfm=null;window.confirm=m=>{cfm=m;return true};await plgClose();window.confirm=_cf;o.cfm=cfm;await w(300);const pl=shopS().pl;o.plt=pl.t;
 o.t2=pl.t===2;o.msg=/Temporada 1 cerrada/i.test(T());
 o.indep=JSON.stringify(shopS().lgx)===JSON.stringify(lx)&&JSON.stringify(shopS().pl.lx.ar)===JSON.stringify(lx.ar);o.huecos=shopS().pl.lx.es.filter(x=>!x).length===2&&desc.every(id=>!shopS().pl.lx.es.includes(id));
 o.otraIntacta=JSON.stringify(shopS().pl.lx.ar)===JSON.stringify(lx.ar);
 o.vet=desc.every(id=>pl.vet.es[id]===2);o.hist=pl.h.length===1&&pl.h[0].r.es.c===camp&&JSON.stringify(pl.h[0].r.es.d)===JSON.stringify(desc);
 o.plgVet=desc.every(id=>plgVet('es',id))&&!plgVet('ar',desc[0]);
 // no se puede meter un vetado; Mis mejores tampoco
 S.simOn=false;S.simR=null;S.lgSel='es';R();await w(50);
 const before=JSON.stringify(shopS().pl.lx.es);const i=shopS().pl.lx.es.indexOf(null);await xiSet(i,desc[0]);o.xiBloq=JSON.stringify(shopS().pl.lx.es)===before;
 o.strip2=/🚫/.test(T());
 await xiAuto();await w(100);o.autoSin=desc.every(id=>!shopS().pl.lx.es.includes(id))&&shopS().pl.lx.es.filter(Boolean).length>=9;
 // en modo corto el veto no aplica
 o.x=1;plgSetT('corta');o.cortaLibre=!plgVet('es',desc[0]);plgSetT('larga');
 // rellenar y temporada 2 con multiliga
 const nl=shopS().pl.lx.es.slice();const usedA=new Set([...shopS().pl.lx.es.filter(Boolean),...shopS().pl.lx.ar]);
 const fill=nat('es',usedA).filter(c=>!desc.includes(c.id));nl.forEach((x,k)=>{if(!x){const c=fill.shift();nl[k]=c.id}});
 await shopSave({...shopS(),pl:{...shopS().pl,lx:{...shopS().pl.lx,es:nl}}});
 S.lgSel=null;R();await w(50);
 for(const lg of Object.keys(shopS().pl.po||{}))await plgPlay(lg);await w(100);mlGo();await w(150);mlEnd();await w(500);o.mlBtn=/Cerrar temporada 2/i.test(T());
 await plgClose();await w(300);const p2=shopS().pl;
 o.t3=p2.t===3;o.vetCaduca=desc.every(id=>!(p2.vet.es&&p2.vet.es[id]));o.dosLigas=Object.keys(p2.h[1].r).sort().join()==='ar,es';
 o.vet2=Object.keys(p2.vet.es).length===2&&Object.keys(p2.vet.ar).length===2;
 // abandonar
 S.mlOn=false;S.mlR=null;S.lgSel=null;R();await w(50);await plgDrop();await w(100);o.drop=!shopS().pl&&JSON.stringify(shopS().lgx)===JSON.stringify(lx);
 }catch(e){o.EXC=String(e.stack).slice(0,400)}
 return o});
if(o.dbg){console.log(JSON.stringify(o));await b.close();return}if(o.EXC)console.log('EXC',o.EXC);const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
