const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:al,xi:[]}};
 // reglas de cupos
 const es=nlgDef('es'),ar=nlgDef('ar'),co=nlgDef('co'),ca=nlgDef('ca'),cl=nlgDef('cl');
 const by=p=>ALB.filter(c=>(c.p0||c.p)===p);
 const aES=by('España'),aAR=by('Argentina'),aCO=by('Colombia'),aVE=by('Venezuela'),aCL=by('Chile'),aCu=by('Cuba'),aMX=by('México');
 o.reglas=!nlgForeign(es,aES[0])&&nlgForeign(es,aAR[0])&&nlgForeign(es,aCu[0])&&!nlgForeign(ar,aAR[0])&&nlgForeign(ar,aES[0])&&!nlgForeign(co,aVE[0])&&nlgForeign(co,aAR[0])&&nlgForeign(cl,aVE[0]);
 o.caribe=!nlgForeign(ca,aCu[0])&&!nlgForeign(ca,aVE[0])&&nlgForeign(ca,aES[0])&&nlgForeign(ca,aMX[0])&&nlgForeign(ca,aCL[0]);
 const ids=Array(10).fill(null);ids[0]=aAR[0].id;ids[1]=aMX[0].id;
 o.cupoOk=nlgFcount(es,ids)===2&&!nlgCan(es,ids,2,aCL[0].id)&&nlgCan(es,ids,2,aES[0].id)&&nlgCan(es,ids,8,aCL[0].id)&&nlgCan(es,ids,9,aES[0].id);
 o.precios=nlgPrice()===0;
 // menú de modos
 S.v='liga';S.lgMode=null;R();await w(100);
 o.menu=/modo carrera/i.test(T())&&/próximamente/i.test(T())&&/modo ceo/i.test(T())&&/simulación rápida/i.test(T())&&!/simular una fms/i.test(T());
 // Modo CEO: elegir liga gratis
 S.lgMode='sandbox';R();await w(100);
 o.sbLista=/elige tu liga gratuita/i.test(T())&&/FMS Caribe/i.test(T())&&/FMS Inter/i.test(T())&&/Elegir gratis/i.test(T())&&/Desbloquea 4 ligas/i.test(T());
 await nlgUnlock('es');await w(100);
 o.gratis=JSON.stringify(nlgUnlocked())==='["es"]'&&(S.me.shop.spent||0)===0&&nlgPrice()===500;
 R();await w(50);o.sbDesp=/500/.test(T())&&/Jugar/i.test(T());
 // desbloquear con monedas: sin saldo no deja
 S.me.shop.bonus=0;await nlgUnlock('ar');o.sinSaldo=!nlgHas('ar');
 S.me.shop.bonus=5000;await nlgUnlock('ar');o.compra=nlgHas('ar')&&S.me.shop.spent===500&&nlgPrice()===1000;
 await nlgUnlock('ar');o.noRepite=S.me.shop.spent===500&&nlgUnlocked().length===2;
 await nlgUnlock('mx');await nlgUnlock('cl');o.cuatro=nlgUnlocked().length===4&&S.me.shop.spent===500+1000+1500;
 R();await w(50);o.interAbre=/FMS Inter/i.test(T())&&/activa/i.test(T())&&!/desbloquea 4 ligas/i.test(T());
 // dentro de una liga
 S.lgSel='es';R();await w(100);
 o.cabecera=/FMS España/i.test(T())&&/Extranjeros/i.test(T())&&/0\/2/.test(T());
 // poner cartas: 2 extranjeros ok, el tercero se bloquea
 await xiSet(0,aES[0].id);await xiSet(1,aAR[0].id);await xiSet(8,aAR[0].id);await xiSet(9,aMX[0].id);await xiSet(7,aCL[0].id);
 let lu=nlgLineup('es');o.cupo=lu[0]===aES[0].id&&lu[1]===null&&lu[8]===aAR[0].id&&lu[9]===aMX[0].id&&lu[7]===null;
 o.separada=(S.me.shop.xi||[]).length===0&&!!S.me.shop.lgx.es;
 xiSlot(3);R();await w(100);const nPick=document.querySelectorAll('#xipick button').length;
 o.soloNac=nPick>0&&nPick<=ALBP.filter(c=>!nlgForeign(es,c)).length&&nPick===ALBP.filter(c=>!nlgForeign(es,c)).length;
 xiClose();xiSlot(9);R();await w(100);o.extHueco=document.querySelectorAll('#xipick button').length>nPick&&/extranjero/i.test(document.body.innerText);xiClose();
 o.resalte=document.querySelectorAll('.xis.xf').length===2&&[...document.querySelectorAll('.xis')].slice(8).every(e=>e.classList.contains('xf'))&&/resaltados/i.test(document.body.innerText);
 // mis mejores respeta cupo
 await xiAuto();lu=nlgLineup('es');o.auto=lu.filter(Boolean).length===10&&nlgFcount(es,lu)<=2&&lu.slice(0,8).every(id=>!nlgForeign(es,ALB.find(c=>c.id===id)));

 S.me.shop.lgx.es=[aAR[0].id,aES[0].id,aMX[0].id,aES[1].id];const mg=nlgLineup('es');o.migra=mg.slice(0,8).every(id=>!id||!nlgForeign(es,ALB.find(c=>c.id===id)))&&mg.filter(Boolean).length===4&&mg[8]&&mg[9];
 S.me.shop.lgx.es=[];await xiAuto();
 // simulación de liga de la nacionalidad
 simGo();await w(100);const r=S.simR;
 const pl=r.players,fo=pl.filter(x=>nlgForeign(es,ALB.find(c=>c.id===x.id)));
 o.sim=r.lg==='es'&&r.lgn==='FMS España'&&pl.length===10&&fo.length<=2;
 o.sinBots=pl.every(x=>!x.cpu)&&r.po&&r.po.b.cpu&&!nlgForeign(es,ALB.find(c=>c.id===r.po.b.id));
 simEnd();await w(100);o.exporta=/exportar tabla/i.test(T())&&/FMS España/i.test(T());
 simExit();await w(100);o.vuelve=S.v==='liga'&&S.lgSel==='es'&&/Extranjeros/i.test(T());
 // un voto de otra liga sin desbloquear no se puede abrir
 S.lgSel='co';R();await w(50);o.cerrada=S.lgSel===null&&/modo ceo/i.test(T());
 // con menos de 10 cartas no se puede simular en Modo CEO
 S.me.shop.lgx.es=[aES[0].id,aES[1].id];S.lgSel='es';S.simOn=false;S.simR=null;R();await w(100);
 o.faltan=/te faltan 8/i.test(T());simGo();await w(50);o.pocos=!S.simOn&&!S.simR;
 // Caribe con 10 cartas: 8 caribeñas + 2 de otras ligas
 const nat=ALB.filter(c=>!nlgForeign(ca,c)).slice(0,8),ext=[aES[0],aMX[0]];S.me.shop.lgx.ca=nat.concat(ext).map(c=>c.id);S.me.shop.lgu=[...S.me.shop.lgu,'ca'];S.lgSel='ca';R();await w(100);
 simGo();await w(100);const rc=S.simR;o.caribe10=!!rc&&rc.lg==='ca'&&rc.players.length===10&&rc.players.every(x=>!x.cpu)&&rc.po.b.cpu;simExit();
 // simulación rápida: sin cupos
 S.lgSel=null;S.lgMode='rapida';S.me.shop.xi=[aES[0].id,aAR[0].id,aMX[0].id,aCL[0].id,aCO[0].id];R();await w(100);
 o.rapida=/simulación rápida/i.test(T())&&/simular una fms/i.test(T())&&document.querySelectorAll('.xis.on').length===5;
 simGo();await w(100);o.rapSim=!S.simR.lg&&S.simR.players.filter(x=>!x.cpu).length===5;simExit();
 // volver al menú tocando la pestaña
 S.simOn=false;S.simR=null;go('liga');await w(100);o.alMenu=S.lgMode===null&&/modo carrera/i.test(T());
 // otro usuario viendo mi liga no pasa por los modos
 return o});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
