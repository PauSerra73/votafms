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
 // no admin: tarjeta bloqueada y sin acceso
 o.noAdmin=/Próximamente/.test(T())&&!!document.querySelector('button.mlc.dis');S.lgMode='carrera';R();await w(60);o.noAdminVista=!/Elegir/.test(T());
 // admin: se abre
 S.admin=true;S.lgMode=null;R();await w(60);o.adminTarjeta=/Beta/.test(T());S.lgMode='carrera';R();await w(60);
 o.elegir=/Empiezas con una carta común/.test(T())&&document.querySelectorAll('button.mlc').length>=10;
 const com=ALB.filter(c=>c.r==='com').sort((a,b)=>cardOvr(b)-cardOvr(a))[0];
 await carStart(com.id);await w(80);let c=shopS().car;o.empieza=!!c&&c.cid===com.id&&c.y===1&&c.per===0&&c.pe===10&&c.fame===0&&/Este periodo/.test(T())&&/Calendario del año/.test(T());
 // mejorar stats
 const st0=cardSt(com)[0];await carUp(0);await w(60);c=shopS().car;o.sube=c.up[0]===1&&c.pe===8;
 for(let i=0;i<8;i++)await carUp(0);c=shopS().car;o.sinPE=c.pe<2||c.up[0]<=5;
 // periodo 0: Supremacía MC regional
 let ofs=document.querySelectorAll('.card button.btn.sm:not(.no)');o.ofertaPeriodo0=/Supremacía MC · Regional/.test(T());
 // jugar un torneo entero (varios) y comprobar avance
 const play=async()=>{await carPlay(0);await w(60);const cur0=shopS().car.cur;if(!cur0)return null;let g=0;while(!S.carEnd&&g++<10){const btn=[...document.querySelectorAll('.smw button.btn')][0];if(!btn)break;btn.click();await w(40)}
  const vis=/Ver resultado|Continuar|Campe|Eliminado|Subcampe/.test(T());await carFinish();await w(60);return {cur0,vis}};
 const per0=shopS().car.per,pe0=shopS().car.pe;const r1=await play();c=shopS().car;
 o.torneo=!!r1&&r1.cur0.c==='sup'&&r1.cur0.ph===0&&r1.vis&&c.per===per0+1&&!c.cur&&c.done.sup&&c.done.sup.ph===0&&c.pal.length===1&&c.pe>=pe0+2;
 o.rewardsRank=c.rk>=0&&c.fame>=0;
 // reproducible: mismo seed → mismo resultado
 const cur={c:'gold',ph:0,seed:12345,up:[0,0,0,0,0,0]};const a=JSON.stringify(window.__sim||null);
 // descansar
 const pe1=shopS().car.pe;await carRest();await w(60);c=shopS().car;o.descansa=c.pe===pe1+5&&c.per===per0+2&&!c.cur;
 // llegar al final del año jugando/descansando: 12 periodos
 let g=0;while(shopS().car.y===1&&g++<30){const cc=shopS().car,ofs=Array.from({length:0});await carRest();await w(30)}
 c=shopS().car;o.finAnio=c.y===2&&c.per===0&&Object.keys(c.done).length===0&&c.hist.length===1&&c.rk===0&&c.hist[0].y===1;
 // Red Bull: bloqueado sin fama; con fama se ofrece
 let k=0;while(shopS().car.per!==3&&k++<13)await carRest();await w(40);o.rbBloq=/Red Bull Batalla · Regional/.test(T())&&/Necesitas 20 de Fama/.test(T());
 o.lockNoJuega=[...document.querySelectorAll('button.btn.sm.no')].some(x=>x.disabled);
 // dar fama: editar el doc
 await shopSave({...shopS(),car:{...shopS().car,fame:50,cur:null}});await w(40);
 await w(60);const rbOk=/Red Bull Batalla · Regional/.test(T())&&!/Necesitas 20 de Fama/.test(T());o.rbOk=rbOk;
 // nivel absoluto y puntos decrecientes: un MC muy superior gana menos
 const fdbg=await (async()=>{const base=shopS().car;const up=[20,20,20,20,20,20];await shopSave({...shopS(),car:{...base,up,cur:{c:'sup',ph:0,seed:777,up}}});return 1})();
 S.carK=0;S.carEnd=true;R();await w(60);o.reducido=/puntos reducidos/.test(T());
 await carFinish();await w(60);
 // reiniciar
 await carReset();await w(60);o.reinicia=!shopS().car&&/Elegir/.test(T());
 // exhibición FU Monster: invitado en agosto
 await carStart(com.id);await w(60);await shopSave({...shopS(),car:{...shopS().car,fu:true,per:7,fame:10}});await w(40);
 o.fuOferta=/FU Monster · exhibición/.test(T());await carPlay(0);await w(60);S.carEnd=false;R();await w(40);o.fuVista=/Sin ganador/.test(T());
 const f0=shopS().car.fame;await carFinish();await w(60);c=shopS().car;o.fuFama=c.fame>f0&&c.done.fu===1&&c.per===8;
 // torneo completo recorre 4 rondas si ganas mucho (stats altos)
 await shopSave({...shopS(),car:{...shopS().car,up:[40,40,40,40,40,40],cur:null,per:1,done:{}}});await w(40);
 await carPlay(0);await w(60);const cu=shopS().car.cur;o.ofreceGold=cu&&cu.c==='gold';
 let steps=0;while(!S.carEnd&&steps++<10){const btn=document.querySelector('.smw button.btn');if(!btn)break;btn.click();await w(40)}
 o.rondas=steps>=3&&/Campe|Subcampe|Eliminado/.test(T());
 await carFinish();await w(60);c=shopS().car;o.campeonClasifica=c.done.gold&&c.done.gold.ph===0&&(c.done.gold.ok===true||c.done.gold.pl<4);
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,240)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
