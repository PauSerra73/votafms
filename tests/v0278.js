const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 const ALL=nlgUnlocked?null:null;
 const LG=['es','ar','mx','cl','pe','co','ca'].filter(id=>nlgDef(id)),used=new Set(),lgx={};
 LG.forEach(id=>{const d=nlgDef(id),ids=nlgBest(d,ALBP.filter(c=>!used.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a)));ids.forEach(x=>used.add(x));lgx[id]=ids});
 o.ligas=LG.length>=7;
 const setup=n=>{S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:9000,alb:al,xi:[],lgu:LG.slice(0,n),lgx}};S.v='liga';S.lgMode='sandbox';S.lgSel=null};
 const run=async(n,baseE,exE)=>{setup(n);R();await w(120);mlGo();await w(250);const M=S.mlR,ev=M.ev;const k=`n${n}`;
  const prev=ev.filter(e=>e.t==='prev'),grp=ev.filter(e=>e.t==='grp'),ko=ev.filter(e=>e.t==='ko');
  o[k+'modo']=M.grp&&M.inter&&M.Iid.length===n&&M.base===baseE&&M.ex===exE;
  o[k+'previa']=exE?(prev.length===1&&prev[0].bat.length===exE):prev.length===0;
  o[k+'grupos']=grp.length===3&&grp.every(e=>e.bat.length===8)&&M.grupos.length===4&&M.grupos.every(g=>g.length===4);
  const ids=M.grupos.flat().map(x=>x.id);o[k+'16unicos']=new Set(ids).size===16;
  const perLg={};M.grupos.flat().forEach(x=>perLg[x.lg]=(perLg[x.lg]||0)+1);
  o[k+'todasLigas']=Object.keys(perLg).length===n&&Object.values(perLg).every(v=>v>=baseE);
  o[k+'cupos']=Object.values(perLg).reduce((a,b)=>a+b,0)===16;
  o[k+'ko']=ko.map(e=>e.nm).join()==='Cuartos,Semifinales,Final'&&ko[0].bat.length===4&&!!M.champ;
  // sin dos de la misma liga en un grupo cuando hay de sobra (n>=4 ligas y cupos <= ...)
  if(n>=6)o[k+'sinRepetirLiga']=M.grupos.every(g=>new Set(g.map(x=>x.lg)).size===4);
  // recorrer todos los eventos en pantalla sin errores
  let steps=0,txt=[];while((S.mlE||0)<ev.length&&steps<80){mlRev(99);await w(5);txt.push(T());mlNext();steps++}
  o[k+'recorre']=steps===ev.length&&/Campeón de la FMS Inter/.test(T())&&/Grupo A · clasificación/.test(T());
  o[k+'pantallas']=txt.some(t=>/Fase de grupos · Jornada 2 de 3/.test(t))&&(!exE||txt.some(t=>/Previa de la FMS Inter/.test(t)));
  mlExit();await w(250)};
 await run(5,3,1);await run(6,2,4);await run(7,2,2);
 // 4 ligas: cortes de siempre
 setup(4);R();await w(100);mlGo();await w(250);{const M=S.mlR;o.cuatro=M.inter&&!M.grp&&M.ev.some(e=>e.t==='int')&&!M.ev.some(e=>e.t==='grp')&&!!M.champ;mlExit();await w(250)}
 // elegir: 6 listas pero marcamos 5 -> 5 en grupos; marcamos 3 -> sin Inter
 setup(6);S.me.shop.ix=LG.slice(0,5);R();await w(100);mlGo();await w(250);{const M=S.mlR;o.cinco=M.grp&&M.Iid.length===5&&M.n===6;mlExit();await w(250)}
 S.me.shop.ix=LG.slice(0,3);mlGo();await w(250);{const M=S.mlR;o.tres=!M.inter&&!M.grp&&M.champ===null;mlExit();await w(250)}
 // texto de la tarjeta
 setup(6);R();await w(100);o.tarjeta=/fase de grupos/i.test(T())&&/2 por liga/.test(T())&&/4 por batalla previa/.test(T());
 // chips: se pueden marcar más de 4
 await mlInterTog('es');await w(60);o.quita=shopS().ix.length===5;
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,200)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
