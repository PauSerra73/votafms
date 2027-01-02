const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:al,xi:[]}};S.admin=false;S.v='liga';S.lgMode=null;R();await w(100);
 // no admin
 o.noAdmin=/Próximamente/.test(T())&&!!document.querySelector('button.mlc.dis');
 S.admin=true;S.lgMode=null;R();await w(60);o.adminTarjeta=/Beta/.test(T());
 // sin cartas: regalo de una común española
 S.me.shop.alb={};S.lgMode='carrera';R();await w(80);o.regalo=/te regalamos una al azar/.test(T())&&!!document.querySelector('.alw img,.alw .alc,.alw');
 const gid=S.carGift,gc=ALB.find(x=>x.id===gid);o.regaloEs=!!gc&&gc.r==='com'&&(gc.p0||gc.p)==='España';
 S.carCity='madrid';await carStart(gid,true);await w(80);let c=shopS().car;o.regaloGuardado=!!c&&c.cid===gid&&(shopS().alb[gid]||0)>=1;
 await carReset();await w(60);S.me.shop={...S.me.shop,alb:al};S.carGift=null;R();await w(60);
 // selector: buscador + cromos, solo comunes españolas
 const esCom=ALB.filter(x=>x.r==='com'&&(x.p0||x.p)==='España');o.nEs=esCom.length===12;
 o.elegir=/Empiezas con una carta común española/.test(T())&&!!document.getElementById('carq')&&document.querySelectorAll('#cargr .alw').length===12;
 const ESN=esCom.map(x=>x.n);const q=document.getElementById('carq');q.value='ego';q.dispatchEvent(new Event('input'));await w(40);o.busca=document.querySelectorAll('#cargr .alw').length===1;
 q.value='';q.dispatchEvent(new Event('input'));await w(40);
 const com=esCom.sort((a,b)=>cardOvr(b)-cardOvr(a))[0];
 // no se puede empezar con una que no tienes ni con una extranjera
 const ext=ALB.find(x=>x.r==='com'&&(x.p0||x.p)!=='España');await carStart(ext.id);await w(40);o.soloEs=!shopS().car;
 S.carCity='madrid';await carStart(com.id);await w(80);c=shopS().car;o.empieza=!!c&&c.cid===com.id&&c.y===1&&c.per===0&&c.pe===10&&c.fame===0&&/Este periodo/.test(T());
 await carUp(0);await w(60);c=shopS().car;o.sube=c.up[0]===1&&c.pe<10;
 // torneo regional de Supremacía: podio, con tercer puesto
 const play=async(i)=>{await carPlay(i);await w(60);const cur0=shopS().car.cur;if(!cur0)return null;const seen=[];let g=0;while(!S.carEnd&&g++<10){seen.push((document.querySelector('.smw h3')||{}).textContent);const btn=[...document.querySelectorAll('.smw button.btn')][0];if(!btn)break;btn.click();await w(40)}
  const vis=/Campe|Subcampe|Tercer puesto|Cuarto|Eliminado/.test(T());await carFinish();await w(60);return {cur0,vis,seen}};
 await shopSave({...shopS(),car:{...shopS().car,up:[45,45,45,45,45,45]}});await w(40);
 const per0=shopS().car.per,pe0=shopS().car.pe;const r1=await play(0);c=shopS().car;
 o.torneo=!!r1&&r1.cur0.c==='sup'&&r1.vis&&c.per===per0+1&&!c.cur&&c.done.sup&&c.pal.length===1;
 o.tercerPuesto=r1.seen.includes('Octavos')&&r1.seen.includes('Final');
 o.pocoPE=c.pe-pe0<=4;
 // descansar: +2 PE, sin fase clasificada
 await shopSave({...shopS(),car:{...shopS().car,cur:null,done:{},per:0,fame:5}});await w(40);
 const pe1=shopS().car.pe;await carRest();await w(60);c=shopS().car;o.descansa=c.pe===pe1+5&&c.per===1&&c.fame===3.5;
 // fin de año
 let g=0;while(shopS().car.y===1&&g++<30)await carRest();
 c=shopS().car;o.finAnio=c.y===2&&c.per===0&&Object.keys(c.done).length===0&&c.hist.length===1;
 // Red Bull regional (periodo 3): prueba con %
 let k=0;while(shopS().car.per!==3&&k++<13)await carRest();await w(40);
 o.rbPrueba=/Red Bull Batalla · Regional/.test(T())&&/Tirar prueba/i.test(T())&&/hay que pasar una prueba \(\d+%\)/.test(T());
 // fallar la prueba: pierde el periodo
 const rc=Math.random;Math.random=()=>0.999;const pr=shopS().car.per;await carTry(1);await w(60);c=shopS().car;Math.random=rc;
 o.rbFalla=c.per===pr+1&&c.done.rb&&c.done.rb.fail===1&&!c.cur&&/pasado la prueba/.test(T());
 // pasar la prueba: empieza el torneo
 await shopSave({...shopS(),car:{...shopS().car,per:3,done:{},cur:null}});await w(40);
 Math.random=()=>0.0001;await carTry(1);await w(60);Math.random=rc;c=shopS().car;o.rbPasa=!!c.cur&&c.cur.c==='rb'&&c.cur.ph===0;
 S.carEnd=true;R();await w(40);await carFinish();await w(60);
 // Street Warriors regional: cuadro de 8 (sin octavos)
 await shopSave({...shopS(),car:{...shopS().car,per:3,done:{},cur:null,up:[45,45,45,45,45,45]}});await w(40);
 const swI=[...document.querySelectorAll('.card .row')].findIndex(x=>/Street Warriors/.test(x.textContent));
 o.swTexto=/Street Warriors · Regional/.test(T())&&/Eliminatoria de 8/.test(T())&&/solo pasa el campeón/.test(T());
 const offs=[...document.querySelectorAll('.card .row')].filter(x=>/Competir|Tirar prueba/.test(x.textContent));const sw=offs.findIndex(x=>/Street Warriors/.test(x.textContent));
 const r2=await play(sw);o.sw8=!!r2&&!r2.seen.includes('Octavos')&&r2.seen[0]==='Cuartos';
 // descansar con una fase clasificada = renunciar
 await shopSave({...shopS(),car:{...shopS().car,per:5,done:{gold:{ph:0,ok:true,pl:1}},cur:null,fame:30}});await w(40);
 o.forzada=/Gold Battle · Nacional/.test(T())&&/la pierdes \(−8 Fama\)/.test(T());
 const pe2=shopS().car.pe;await carRest();await w(60);c=shopS().car;o.renuncia=c.fame===21.5&&c.pe===pe2+1&&c.done.gold&&c.done.gold.skip===1&&c.per===6;
 // nacional: primer nivel absoluto y reinicio
 await carReset();await w(60);o.reinicia=!shopS().car;
 // logros: monedas reducidas y avisos
 o.monedas=LGCFG.coin.join()==='50,120,300';
 S.me.shop={...S.me.shop,lgn:{}};
 const tsBefore=document.querySelectorAll('.ach-toast').length;lgCheck.toast({i:'🏆',n:'Prueba'},1);await w(40);o.toast=document.querySelectorAll('.ach-toast').length===tsBefore+1&&/Logro conseguido/.test(document.querySelector('.ach-toast').textContent);
 LGCFG.loaded=true;S.me.shop={...S.me.shop};delete S.me.shop.lgn;await lgCheck();await w(80);o.lgnInit=!!shopS().lgn;
 // admin de logros
 const hh=document.createElement('div');hh.innerHTML=logrosAdminV();o.adminLogros=/Monedas por nivel/.test(hh.textContent)&&hh.querySelectorAll('input[type=number]').length>=9;
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,240)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
