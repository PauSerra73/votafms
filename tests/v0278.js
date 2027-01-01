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
 const run=async n=>{setup(n);R();await w(120);mlGo();await w(250);const M=S.mlR,ev=M.ev;const k=`n${n}`;
  const grp=ev.filter(e=>e.t==='grp'),ko=ev.filter(e=>e.t==='ko'),J=n%2?n:n-1,per=5*Math.floor(n/2);
  o[k+'modo']=M.grp&&M.inter&&M.Iid.length===n&&M.gJ===J;
  o[k+'grupos']=M.grupos.length===5&&M.grupos.every(g=>g.length===n&&new Set(g.map(x=>x.lg)).size===n);   // uno por liga
  o[k+'jornadas']=grp.length===J&&grp.every(e=>e.bat.length===per);
  // todos contra todos: cada pareja de cada grupo se enfrenta exactamente una vez
  o[k+'todosContraTodos']=M.grupos.every((g,gx)=>{const seen=new Set();grp.forEach(e=>e.bat.forEach((b,i)=>{if(e.gi[i]===gx)seen.add([b.a,b.b].sort().join('|'))}));return seen.size===n*(n-1)/2});
  // puestos mezclados: cada liga pone 5 MCs de rangos 1..5, uno por grupo
  o[k+'rangos']=M.Iid.every(id=>{const rs=M.grupos.map(g=>g.find(x=>x.lg===id).rank).sort().join();return rs==='1,2,3,4,5'});
  o[k+'noPrevia']=!ev.some(e=>e.t==='prev');
  o[k+'ko']=ko.map(e=>e.nm).join()==='Octavos,Cuartos,Semifinales,Final'&&ko[0].bat.length===8&&!!M.champ;
  const oct=new Set(ko[0].bat.flatMap(b=>[b.a,b.b]));o[k+'16octavos']=oct.size===16;
  // 3 primeros de cada grupo + mejor 4º
  const tops=M.grupos.map((g,gx)=>SIM_TABLA(g,grp.map(e=>({bat:e.bat.filter((_,i)=>e.gi[i]===gx)}))));
  const exp=new Set();tops.forEach(T=>T.slice(0,3).forEach(x=>exp.add(x.p.id)));exp.add(M.b4);
  o[k+'clasifican']=exp.size===16&&[...exp].every(id=>oct.has(id));
  const c4=tops.map(T=>T[3]).sort((a,b)=>b.pts-a.pts||(b.pt-b.pc)-(a.pt-a.pc)||b.p.ov-a.p.ov);o[k+'mejor4']=M.b4===c4[0].p.id;
  // recorrer todos los eventos en pantalla sin errores
  let steps=0,txt=[];while((S.mlE||0)<ev.length&&steps<120){mlRev(99);await w(5);txt.push(T());mlNext();steps++}
  o[k+'recorre']=steps===ev.length&&/Campeón de la FMS Inter/.test(T())&&/Grupo E · clasificación/.test(T());
  o[k+'pantallas']=txt.some(t=>/Fase de grupos · Jornada 2 de /.test(t))&&txt.some(t=>/Octavos/.test(t));
  mlExit();await w(250)};
 await run(5);await run(6);await run(7);
 // 4 ligas: cortes de siempre
 setup(4);R();await w(100);mlGo();await w(250);{const M=S.mlR;o.cuatro=M.inter&&!M.grp&&M.ev.some(e=>e.t==='int')&&!M.ev.some(e=>e.t==='grp')&&!!M.champ;mlExit();await w(250)}
 // elegir: 6 listas pero marcamos 5 -> 5 en grupos; marcamos 3 -> sin Inter
 setup(6);S.me.shop.ix=LG.slice(0,5);R();await w(100);mlGo();await w(250);{const M=S.mlR;o.cinco=M.grp&&M.Iid.length===5&&M.n===6;mlExit();await w(250)}
 S.me.shop.ix=LG.slice(0,3);mlGo();await w(250);{const M=S.mlR;o.tres=!M.inter&&!M.grp&&M.champ===null;mlExit();await w(250)}
 // texto de la tarjeta
 setup(6);R();await w(100);o.tarjeta=/fase de grupos/i.test(T())&&/5 primeros/.test(T())&&/16 a octavos/.test(T());
 // chips: se pueden marcar más de 4
 await mlInterTog('es');await w(60);o.quita=shopS().ix.length===5;
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,200)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
