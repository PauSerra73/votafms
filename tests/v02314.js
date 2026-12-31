const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
let msgs=[],resp=true;p.on('dialog',d=>{msgs.push(d.message());resp?d.accept():d.dismiss()});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const setup=()=>p.evaluate(async()=>{await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 const own=ALBP.slice().sort((a,b)=>cardOvr(b)-cardOvr(a)),es=nlgDef('es'),cl=nlgDef('cl');
 const ext=ALBP.find(c=>nlgForeign(cl,c)&&nlgForeign(es,c)&&c.p!=='Argentina')||ALBP.find(c=>nlgForeign(es,c));
 const lgx={es:[null,null,null,null,null,null,null,null,ext.id,null],cl:Array(10).fill(null)};
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:al,xi:[],lgu:['es','cl'],lgx}};window.__ext=ext;window.__cl=cl;
 S.v='liga';S.lgMode='sandbox';S.lgSel='cl';R();return {ext:ext.id,n:ext.n,foreignCl:nlgForeign(cl,ext)}});
const s=await setup();
// 1) cancelar: no se traspasa
resp=false;msgs=[];
let o1=await p.evaluate(async(id)=>{await xiSet(8,id);return {es:nlgLineup('es').includes(id),cl:nlgLineup('cl').includes(id)}},s.ext);
const o={};o.aviso=msgs.length===1&&/está en el line up de FMS España/.test(msgs[0])&&/traspasarlo/i.test(msgs[0]);
o.cancela=o1.es&&!o1.cl;
// 2) aceptar: se traspasa (sale de España, entra en Chile)
resp=true;msgs=[];
let o2=await p.evaluate(async(id)=>{await xiSet(8,id);return {es:nlgLineup('es').includes(id),cl:nlgLineup('cl').includes(id),lx:JSON.stringify(shopS().lgx)}},s.ext);
o.traspasa=!o2.es&&o2.cl&&msgs.length===1;
// 3) sin conflicto no avisa
msgs=[];await p.evaluate(async(id)=>{await xiSet(8,id)},s.ext);o.sinAviso=msgs.length===0;
// 4) Mis mejores en una liga no roba cartas de otras
const o4=await p.evaluate(async()=>{S.lgSel='es';await xiAuto();const e=nlgLineup('es'),c=nlgLineup('cl');return e.filter(Boolean).every(x=>!c.includes(x))&&e.filter(Boolean).length>=8});o.autoSinRobar=o4;
// 5) nombres nuevos
await p.evaluate(()=>{S.lgSel=null;S.lgMode=null;R()});const t=await p.evaluate(()=>document.body.innerText);
o.nombres=/Cajón Desastre/.test(t)&&/Modo CEO/.test(t)&&!/Sandbox|Mi Liga/.test(t);
// 6) multiliga ignora ligas con MCs repetidos
const o6=await p.evaluate(async()=>{const sh=shopS(),id0=nlgLineup('es').find(Boolean);const lx={...sh.lgx};const a=Array(10).fill(null);a[0]=id0;lx.cl=a;S.me.shop={...sh,lgx:lx};const own=ALBP.filter(c=>!nlgForeign(nlgDef('es'),c)).slice(0,10);lx.es=own.map(c=>c.id);const ownCl=ALBP.filter(c=>!nlgForeign(nlgDef('cl'),c)).slice(0,10).map(c=>c.id);lx.cl=ownCl;S.me.shop={...S.me.shop,lgx:lx};R();const rd=nlgUnlocked().length;return rd});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
