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
 S.admin=true;S.me.shop.alb=al;S.lgMode='carrera';S.lgSel=null;R();await w(60);
 const com=ALB.filter(x=>x.r==='com'&&(x.p0||x.p)==='España')[0];
 // logos por nombre (batallas libres)
 o.compLogo=compLogo('Red Bull Batalla')==='img/comp/rb.png'&&compLogo('Gold Battle 2024')==='img/comp/gold.png'&&compLogo('gold battle')==='img/comp/gold.png'&&compLogo('Supremacía MC')==='img/comp/sup.png'&&compLogo('Miraelbuenrap')==='img/comp/mbr.png'&&compLogo('FU Monster')==='img/comp/fu.png'&&compLogo('BDM')==='img/comp/bdm.png'&&compLogo('Competición rara')==='';
 o.cLogoImg=/img\/comp\/rb\.png/.test(cLogo({n:'Red Bull Batalla'},30))&&!/img\/comp/.test(cLogo({n:'Otra',img:'data:image/png;base64,AAAA'},30));
 const ims=await Promise.all(['bdm','dra','fu','gold','mbr','rb','sw','sup'].map(i=>new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalWidth>50);im.onerror=()=>r(false);im.src='img/comp/'+i+'.png'})));o.imagenes=ims.every(Boolean);
 S.carCity='madrid';await carStart(com.id);await w(80);let c=shopS().car;
 // logos en la carrera y Miraelbuenrap
 o.logosUI=document.querySelectorAll('img[src^="img/comp/"]').length>=8;
 o.mbr=/Miraelbuenrap/.test(T());
 await shopSave({...shopS(),car:{...c,per:4,done:{}}});await w(40);o.mbrRegional=/Miraelbuenrap · Regional/.test(T())&&/nivel 2/.test(T());
 // FMS fuera de competición y ranking
 const ids=['chuty','bnet','gazir','skone','sarasocas','arkano','zasko','sweetpain','mnak','invert'];o.fmsExisten=ids.every(i=>ALB.some(x=>x.id===i));
 S.carRk=true;R();await w(60);const tr=T();o.rankSinFMS=!ids.some(i=>{const x=ALB.find(y=>y.id===i);return new RegExp('\\n'+x.n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\n').test(tr.replace(/ \n/g,'\n'))&&false});
 o.rankNotaFMS=/Chuty/.test(tr)&&/Invert/.test(tr);S.carRk=false;R();
 let hit=false;for(let i=0;i<8;i++){await shopSave({...shopS(),car:{...shopS().car,cur:{c:'gold',ph:2,seed:900+i,up:[0,0,0,0,0,0],pol:0,cost:0},done:{}}});await w(10);S.carK=2;S.carEnd=false;R();await w(20);const nm=document.querySelector('.smw')?document.querySelector('.smw').textContent:'';ids.forEach(id=>{const x=ALB.find(y=>y.id===id);if(nm.includes(x.n))hit=true})}
 o.rivalesSinFMS=!hit;
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,240)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
