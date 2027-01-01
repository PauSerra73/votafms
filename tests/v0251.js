const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:850}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{window.LARGA_BETA=true;const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=3);
 const nat=(lg,used)=>ALBP.filter(c=>!nlgForeign(nlgDef(lg),c)&&!used.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a));
 const used=new Set(),lx={};['es'].forEach(lg=>{const l=nat(lg,used).slice(0,10).map(c=>c.id);l.forEach(x=>used.add(x));lx[lg]=l});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:9000,alb:al,xi:[],lgu:['es'],lgx:lx}};
 S.v='liga';S.lgMode='sandbox';S.cmT='larga';R();S.plRl=true;await plgNew();await w(100);
 // temporada 1: sin play-off al final
 S.lgSel='es';R();simGo();simEnd();await w(300);
 o.sinPo=S.simR.po===null&&!/contra un aspirante/i.test(T());
 const T0=S.simR.T[0].map(x=>x.p.id),ocho=T0[7],desc=T0.slice(-2);
 await plgClose();await w(300);let pl=shopS().pl;
 o.pend=pl.po.es&&pl.po.es.a===ocho;
 S.simOn=false;S.simR=null;S.lgSel='es';R();await w(100);
 o.panel=/Vida o Muerte/i.test(T())&&/Ascensos/i.test(T());
 // bloqueo de simulación
 simGo();await w(100);o.bloq=!S.simR;
 // rellenar huecos con los mejores libres (ascensos)
 {const cur=nlgLineup('es').slice(),ex=new Set(cur);cur.forEach((x,i)=>{if(x)return;const c=ALBP.filter(z=>!ex.has(z.id)&&!nlgWhere(z.id,'__')&&!plgVet('es',z.id)&&nlgCan(nlgDef('es'),cur,i,z.id)).sort((p,q)=>cardOvr(q)-cardOvr(p))[0];cur[i]=c.id;ex.add(c.id)});await shopSave(nlgLxPut(shopS(),{...nlgLx(),es:cur}))}await w(200);o.llena=nlgLineup('es').filter(Boolean).length===10&&desc.every(id=>!nlgLineup('es').includes(id));
 // aspirante: candidatos válidos
 const cand=ALBP.filter(c=>!nlgLineup('es').includes(c.id)&&!plgVet('es',c.id)&&nlgCan(nlgDef('es'),nlgLineup('es'),nlgLineup('es').indexOf(ocho),c.id));
 plgPick('es');await w(80);o.sheet=/Aspirante/i.test(T());plgPickClose();
 // forzamos que gane el aspirante (stub del combate) y luego que gane el 8º
 const rv=cand[0].id,sp=window.simPlayoff;
 window.simPlayoff=(a,b2)=>({a:{id:a},b:{id:b2},res:{qa:0,qb:1,pa:50,pb:60},ok:false});
 plgRival('es',rv);await plgPlay('es');await w(200);pl=shopS().pl;
 o.rivalGana=!pl.po.es&&nlgLineup('es').includes(rv)&&!nlgLineup('es').includes(ocho)&&pl.vet.es[ocho]===pl.t&&plgVet('es',ocho);
 o.hp=pl.hp.length===1&&pl.hp[0].w===rv;o.msg=/sale de la liga/i.test(T());
 // sin bloqueo ya
 simGo();await w(150);o.simOk=!!S.simR&&S.simR.po===null;
 S.simOn=false;S.simR=null;
 S.simOn=false;S.simR=null;
 // reglas de liga: la casilla está en la pantalla de inicio y por defecto apagada
 await plgDrop();await w(100);S.lgSel=null;S.cmT='larga';R();await w(100);
 S.plRl=false;R();await w(50);o.casilla=/Reglas de liga/i.test(T())&&!document.querySelector('input[type=checkbox]:checked');
 // sin reglas de liga: temporadas encadenadas sin descensos, vetos ni Vida o Muerte
 S.plRl=false;await plgNew();await w(100);o.rlOff=shopS().pl.rl===false;
 const L0=JSON.stringify(nlgLineup('es'));S.lgSel='es';R();simGo();simEnd();await w(300);
 o.poFinal=S.simR&&S.simR.po!==null&&/contra un aspirante/i.test(T());
 await plgClose();await w(300);pl=shopS().pl;
 o.sinDescenso=pl.t===2&&JSON.stringify(nlgLineup('es'))===L0&&!pl.po&&Object.keys(pl.vet||{}).length===0||(pl.t===2&&JSON.stringify(nlgLineup('es'))===L0&&Object.keys(pl.po||{}).length===0&&Object.keys(pl.vet||{}).length===0);
 o.hist=pl.h.length===1&&!!pl.h[0].r.es.c;
 S.simOn=false;S.simR=null;S.lgSel='es';R();await w(100);o.sinPanel=!document.querySelector('[onclick^="plgPlay"]')&&!document.querySelector('[onclick^="plgPick"]');o.dbgT=(T().match(/.{0,60}Vida o Muerte.{0,60}/i)||[''])[0];
 simGo();await w(100);o.simLibre=!!S.simR;S.simOn=false;S.simR=null;
 o.optOff=Object.keys(plgOpt('es')).length===0&&!plgVet('es',desc[0]);
 
 // Vida o Muerte opcional también sin reglas de liga
 S.simOn=false;S.simR=null;S.lgSel='es';R();await w(100);
 o.btnOpc=!!document.querySelector('[onclick^="plgVoOpen"]');
 plgVoOpen('es',true);await w(50);o.pideDef=!!document.querySelector('[onclick^="plgPickDef"]');
 const def=nlgLineup('es')[4];plgDef('es',def);await w(50);o.pickAsp=!!document.querySelector('[onclick^="plgPick("]');
 const cand2=ALBP.filter(c=>!nlgLineup('es').includes(c.id)&&!nlgWhere(c.id,'__')&&nlgCan(nlgDef('es'),nlgLineup('es'),4,c.id));
 const sp0=window.simPlayoff;window.simPlayoff=(a,b2)=>({a:{id:a},b:{id:b2},res:{qa:0,qb:1,pa:40,pb:70},ok:false});
 plgRival('es',cand2[0].id);await plgPlay('es');await w(200);window.simPlayoff=sp0;
 o.opcGana=nlgLineup('es')[4]===cand2[0].id&&!nlgLineup('es').includes(def)&&shopS().pl.hp.length===1&&!shopS().pl.vet.es;
 o.sinBloqueo=!(S.plgVo&&S.plgVo.es)&&!(S.plgDef&&S.plgDef.es);
 // defensor gana
 plgVoOpen('es',true);const def2=nlgLineup('es')[2];plgDef('es',def2);const c3=ALBP.filter(c=>!nlgLineup('es').includes(c.id)&&!nlgWhere(c.id,'__')&&nlgCan(nlgDef('es'),nlgLineup('es'),2,c.id))[0];
 window.simPlayoff=(a,b2)=>({a:{id:a},b:{id:b2},res:{qa:1,qb:0,pa:70,pb:40},ok:true});plgRival('es',c3.id);await plgPlay('es');await w(200);window.simPlayoff=sp0;
 o.opcPierde=nlgLineup('es')[2]===def2&&!nlgLineup('es').includes(c3.id);
 // en corta nada aplica
 S.cmT='corta';o.cortaOpt=Object.keys(plgOpt('es')).length===0;
 }catch(e){o.EXC=String(e.stack).slice(0,400)}
 return o});
if(o.EXC)console.log('EXC',o.EXC);console.log('DBG',o.dbgT);
const bad=Object.keys(o).filter(k=>k!=='EXC'&&!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
