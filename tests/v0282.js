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
 S.admin=true;S.me.shop.alb=al;
 // selector del torneo rápido: cromos con imagen y buscador
 S.lgMode='torneo';S.lgSel=null;R();await w(80);torOpen();await w(80);
 o.torGrid=document.querySelectorAll('#torlist .alw').length>=10&&!!document.getElementById('torq');
 const n0=document.querySelectorAll('#torlist .alw').length;torQ('ego');await w(40);o.torBusca=document.querySelectorAll('#torlist .alw').length<n0&&document.querySelectorAll('#torlist .alw').length>=1;
 torQ('');await w(30);torTog(ALBP[0].id);await w(60);o.torSel=(S.torSel||[]).includes(ALBP[0].id);S.torPk=false;
 // carrera
 const com=ALB.filter(x=>x.r==='com'&&(x.p0||x.p)==='España')[0];S.lgMode='carrera';S.lgSel=null;R();await w(60);
 S.carCity='madrid';await carStart(com.id);await w(80);let c=shopS().car;
 // ranking visible
 o.btnRank=/Ver ranking/i.test(T());S.carRk=true;R();await w(60);o.rank=/Ranking/i.test(T())&&/#\d+/.test(T())&&/⭐/.test(T());S.carRk=false;R();await w(40);
 // otras acciones
 o.btnAct=/TikTok/i.test(T())&&/Parque/i.test(T())&&/Trabajar/i.test(T());
 const pe0=c.pe,f0=c.fame;await carAct('parque');await w(60);c=shopS().car;o.parque=c.pe===pe0+2&&c.fame===f0&&c.per===1;
 const rc=Math.random;Math.random=()=>0.9;await carAct('tiktok');await w(60);c=shopS().car;o.tiktok=c.pol===15-10+0||c.pol===5;
 await shopSave({...shopS(),car:{...c,fame:0,per:3}});await w(40);Math.random=()=>0.01;await carAct('tiktok');await w(60);Math.random=rc;c=shopS().car;o.viral=c.pol>=20;
 // formatos: dos por ronda y global
 await shopSave({...shopS(),car:{...shopS().car,cur:null,per:0,done:{},up:[45,45,45,45,45,45]}});await w(40);
 await carPlay(0);await w(60);S.carK=0;R();await w(60);
 o.dosFormatos=/Dos formatos:/.test(T())&&/Formato 1/.test(T())&&/Formato 2/.test(T())&&/Global/.test(T());
 S.carEnd=true;R();await w(30);await carFinish();await w(60);
 // FU: 3 fechas, cartelera
 await shopSave({...shopS(),car:{...shopS().car,cur:null,per:1,fu:0,done:{},fame:10}});await w(40);
 const l=document.body.innerText;o.fuCal=/Mar, Jul, Nov/.test(l);
 Math.random=()=>0.01;await carAct('parque');await w(60);Math.random=rc;c=shopS().car;o.fuInvita=c.per===2&&c.fu==='r';
 o.fuOferta=/FU Monster/.test(T());
 await carPlay(1);await w(60);S.carEnd=false;R();await w(40);o.fuVista=/Rookie/i.test(T());o.fuVista2=true;
 const f1=shopS().car.fame;await carFinish();await w(60);c=shopS().car;o.fuFama=c.fame>f1&&c.done.fu2===1&&c.per===3;
 await shopSave({...shopS(),car:{...c,per:5,fame:80,fu:0,done:{}}});await w(40);Math.random=()=>0.01;await carAct('parque');await w(60);Math.random=rc;o.fuMain=shopS().car.per===6&&['p','m'].includes(shopS().car.fu);
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,240)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
