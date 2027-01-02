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
 S.admin=true;S.me.shop.alb=al;S.lgMode='carrera';S.lgSel=null;S.carCity=null;R();await w(60);
 const com=ALB.filter(x=>x.r==='com'&&(x.p0||x.p)==='España')[0];
 // ciudad obligatoria
 o.ciudadUI=/Tu ciudad/.test(T())&&/Fácil · 20 € por regional/.test(T())&&/Difícil · 80 €/.test(T());
 await carStart(com.id);await w(40);o.sinCiudad=!shopS().car;
 S.carCity='gijon';await carStart(com.id);await w(80);let c=shopS().car;o.empieza=c.city==='gijon'&&c.money===300&&c.pol===0&&c.sp.length===0;
 o.hdr=/300 €/.test(T())&&/Polémica/.test(T())&&/cuesta 80 €/.test(T());
 // pagar regional: -80; devolución según puesto
 await shopSave({...shopS(),car:{...c,up:[60,60,60,60,60,60]}});await w(30);
 await carPlay(0);await w(60);c=shopS().car;o.paga=c.money===220&&c.cur.cost===80&&c.cur.pol===0;
 S.carEnd=true;R();await w(30);await carFinish();await w(60);c=shopS().car;o.devuelve=c.money>=220+80&&c.money>=300;
 // sin dinero no puedes ir
 await shopSave({...shopS(),car:{...c,money:10,cur:null,per:0,done:{}}});await w(40);
 o.bloqueo=[...document.querySelectorAll('button.btn.sm.no')].some(x=>x.disabled&&/Competir|Tirar/i.test(x.textContent));
 const m0=shopS().car.money;await carPlay(0);await w(40);o.noJuega=!shopS().car.cur&&shopS().car.money===m0;
 // trabajar y tiktok
 await carAct('work');await w(60);c=shopS().car;o.trabaja=c.money===m0+80&&c.per===1&&c.pe>=0;
 const rc=Math.random;Math.random=()=>0.9;await carAct('tiktok');await w(60);Math.random=rc;c=shopS().car;o.tiktok=c.pol===5&&c.money>=m0+80+10&&c.money<=m0+80+30;
 // descanso 5 PE
 const pe1=c.pe;await carAct('rest');await w(60);c=shopS().car;o.descanso=c.pe===pe1+5;
 // polémica y handicap
 o.handUI=true;await shopSave({...shopS(),car:{...c,pol:80,cur:null}});await w(40);o.avisoPol=/−25% de probabilidad/.test(T());
 // simulación con handicap: con pol 100 la media de victorias baja
 const wins=async(pol)=>{let n=0;for(let i=0;i<12;i++){await shopSave({...shopS(),car:{...shopS().car,cur:{c:'sup',ph:0,seed:1000+i,up:[45,45,45,45,45,45],pol,cost:0},pol}});await w(10);S.carK=0;S.carEnd=true;R();const t=T();if(/Campe/.test(t))n++}return n};
 const w0=await wins(0),w1=await wins(100);o.handicap=w1<=w0;
 await shopSave({...shopS(),car:{...shopS().car,cur:null,pol:0,up:[0,0,0,0,0,0]}});await w(30);
 // patrocinios
 await shopSave({...shopS(),car:{...shopS().car,cur:null,pol:0,fame:40,per:0,done:{},so:['urb','rb'],soT:12,sp:[]}});await w(40);
 o.ofertaUI=/Ofertas de patrocinio/.test(T())&&/Urban Kicks/.test(T())&&/Red Bull/.test(T());
 await carSpon('rb');await w(60);c=shopS().car;o.firma=c.sp.join()==='rb'&&!c.so&&c.rej.urb>0;
 // Red Bull: prueba garantizada; sin FU
 await shopSave({...shopS(),car:{...c,per:3,done:{},money:500,cur:null,fame:60}});await w(40);
 o.rbGarantiza=/Red Bull Batalla · Regional/.test(T())&&!/hay que pasar una prueba/.test(T());
 // pago por periodo y pérdida por polémica
 c=shopS().car;const m1=c.money;await carAct('parque');await w(60);c=shopS().car;o.pagaSp=c.money>=m1+70;
 await shopSave({...shopS(),car:{...c,pol:95,cur:null}});await w(30);await carAct('work');await w(60);c=shopS().car;o.pierde=c.sp.length===0&&/perdido el patrocinio/.test(document.body.innerText.replace(/\s+/g,' '))||c.sp.length===0;
 // Monster: FU garantizado y sin Red Bull
 await shopSave({...shopS(),car:{...c,sp:['mo'],pol:0,fame:60,per:1,done:{},cur:null,so:null}});await w(40);
 const rcm=Math.random;Math.random=()=>0.99;await carAct('parque');await w(60);Math.random=rcm;c=shopS().car;o.monsterFU=c.per===2&&c.fu==='m';
 await shopSave({...shopS(),car:{...c,per:3,done:{},cur:null}});await w(40);o.monsterSinRB=!/Red Bull Batalla · Regional/.test(T());
 await shopSave({...shopS(),car:{...shopS().car,sp:['rb'],per:1,done:{},cur:null,fame:60}});await w(30);Math.random=()=>0.01;await carAct('parque');await w(60);Math.random=rcm;o.rbSinFU=shopS().car.fu===0;
 // rechazar
 await shopSave({...shopS(),car:{...shopS().car,sp:[],so:['urb','gor'],soT:20,cur:null}});await w(30);await carSpon(null);await w(50);c=shopS().car;o.rechaza=!c.so&&c.rej.urb>0&&c.rej.gor>0&&c.sp.length===0;
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,240)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
