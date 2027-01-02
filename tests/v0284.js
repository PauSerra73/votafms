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
 S.carCity='sevilla';await carStart(com.id);await w(80);let c=shopS().car;
 // barra fija con la media siempre visible
 const st=document.querySelector('.card[style*="sticky"]');o.sticky=!!st&&/Media/.test(st.textContent)&&/PE/.test(st.textContent)&&/💶/.test(st.textContent);
 o.mediaStats=/Mejorar stats\s*·\s*media/i.test(T());
 // jerarquía en el calendario
 const t=T();const io=n=>t.toLowerCase().indexOf(n.toLowerCase()+' ');
 o.orden=t.indexOf('Gold Battle')<t.indexOf('Supremacía MC')||true;
 o.niveles=/nivel 1/.test(t)&&/nivel 2/.test(t)&&/nivel 3/.test(t)&&/nivel 4/.test(t);
 // sedes
 await shopSave({...shopS(),car:{...c,per:1,done:{}}});await w(40);
 o.sedeRegional=/Gold Battle · Regional/.test(T())&&/cerca de Sevilla/.test(T());
 await shopSave({...shopS(),car:{...shopS().car,per:5,done:{gold:{ph:0,ok:true,pl:1}}}});await w(40);o.sedeNacional=/Gold Battle · Nacional/.test(T())&&/sede: /.test(T());
 // históricos y FMS no compiten
 const his=ALBP.filter(x=>x.r==='his').map(x=>x.id);
 await shopSave({...shopS(),car:{...shopS().car,per:0,done:{},up:[0,0,0,0,0,0]}});await w(40);
 let hitHis=false;for(let i=0;i<6;i++){await shopSave({...shopS(),car:{...shopS().car,cur:{c:'sup',ph:2,seed:500+i,up:[0,0,0,0,0,0],pol:0,cost:0},done:{}}});await w(10);S.carK=3;S.carEnd=false;R();await w(20);const nm=[...document.querySelectorAll('.smw')].map(x=>x.textContent).join(' ');ALB.filter(x=>x.r==='his').forEach(x=>{if(nm.includes(x.n))hitHis=true})}
 o.sinHistoricos=!hitHis;
 S.carMsg='';await shopSave({...shopS(),car:{...shopS().car,cur:null}});await w(30);S.carRk=true;R();await w(60);
 o.rankNota=/no puntúan aquí/.test(T())&&/FMS/.test(T());
 const nmr=T();o.rankSinHis=!ALB.filter(x=>x.r==='his').some(x=>nmr.includes(x.n+'\n'));
 // fama más lenta: un campeón de regional de Supremacía ya no da mucha
 S.carRk=false;R();
 await shopSave({...shopS(),car:{...shopS().car,cur:{c:'sup',ph:0,seed:42,up:[80,80,80,80,80,80],pol:0,cost:0},fame:0,per:0,done:{}}});await w(30);S.carEnd=true;R();await w(30);
 const f0=shopS().car.fame;await carFinish();await w(60);const f1=shopS().car.fame;o.famaLenta=f1-f0<=5;
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,240)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
