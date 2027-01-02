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
 const run=async(n,f)=>{setup(n);if(f)S.me.shop.im=f;R();await w(120);mlGo();await w(250);const M=S.mlR,ev=M.ev;const k=`${f||'def'}${n}`;
  const tot=(f||'g')==='g'?25:16,base=Math.floor(tot/n),ex=tot-base*n;
  const prev=ev.filter(e=>e.t==='prev'),grp=ev.filter(e=>e.t==='grp'),ko=ev.filter(e=>e.t==='ko');
  o[k+'modo']=M.inter&&M.Iid.length===n&&M.fmt===(f||'g')&&M.base===base&&M.ex===ex&&(f==='d'?M.dir:M.grp);
  // previas: solo si faltan plazas; el nº de plazas que cubren = ex
  o[k+'previa']=ex?prev.length>=1&&prev.every((e,i)=>e.n===i+1&&e.bat.length>=1):prev.length===0;
  const lastAlive=ex?(()=>{let alive=n,sum=0;prev.forEach(e=>{alive-=e.bat.length;sum+=e.bat.length});return alive})():0;
  o[k+'plazasPrevia']=ex?lastAlive===ex:true;
  if((f||'g')==='g'){
   o[k+'grupos']=M.grupos.length===5&&M.grupos.every(g=>g.length===5)&&new Set(M.grupos.flat().map(x=>x.id)).size===25;
   o[k+'cupos']=M.Iid.every(id=>M.grupos.flat().filter(x=>x.lg===id&&x.rank<=base).length===base)&&M.grupos.flat().filter(x=>x.rank===base+1).length===ex;
   o[k+'sinRepetirLiga']=M.grupos.every(g=>new Set(g.map(x=>x.lg)).size===5);
   o[k+'jornadas']=grp.length===5&&grp.every(e=>e.bat.length===10);
   o[k+'todosContraTodos']=M.grupos.every((g,gx)=>{const seen=new Set();grp.forEach(e=>e.bat.forEach((b,i)=>{if(e.gi[i]===gx)seen.add([b.a,b.b].sort().join('|'))}));return seen.size===10});
   const oct=new Set(ko[0].bat.flatMap(b=>[b.a,b.b]));
   const tops=M.grupos.map((g,gx)=>SIM_TABLA(g,grp.map(e=>({bat:e.bat.filter((_,i)=>e.gi[i]===gx)}))));
   const exp=new Set();tops.forEach(T=>T.slice(0,3).forEach(x=>exp.add(x.p.id)));exp.add(M.b4);
   o[k+'clasifican']=exp.size===16&&[...exp].every(id=>oct.has(id));
   const c4=tops.map(T=>T[3]).sort((a,b)=>b.pts-a.pts||(b.pt-b.pc)-(a.pt-a.pc)||b.p.ov-a.p.ov);o[k+'mejor4']=M.b4===c4[0].p.id;
  }else{
   o[k+'sinGrupos']=grp.length===0&&!M.grupos;
   const oct=ko[0].bat.flatMap(b=>[b.a,b.b]).map(id=>M.byId[id]);
   o[k+'cuposDir']=M.Iid.every(id=>oct.filter(x=>x.lg===id&&x.rank<=base).length===base)&&oct.filter(x=>x.rank===base+1).length===ex;
  }
  o[k+'ko']=ko.map(e=>e.nm).join()==='Octavos,Cuartos,Semifinales,Final'&&ko[0].bat.length===8&&!!M.champ&&new Set(ko[0].bat.flatMap(b=>[b.a,b.b])).size===16;
  let steps=0,txt=[];while((S.mlE||0)<ev.length&&steps<200){mlRev(99);await w(5);txt.push(T());mlNext();steps++}
  o[k+'recorre']=steps===ev.length&&/Campeón de la FMS Inter/.test(T());
  o[k+'pantallas']=txt.some(t=>/Octavos/.test(t))&&(!ex||txt.some(t=>/Previa de la FMS Inter · ronda 1/.test(t)))&&((f||'g')!=='g'||txt.some(t=>/Fase de grupos · Jornada 2 de 5/.test(t)));
  mlExit();await w(250)};
 for(const n of [5,6,7]){await run(n,null);await run(n,'g');await run(n,'d')}
 // franjas a la izquierda: azul (directo) y azul pastel (previa / mejor 4º)
 {setup(6);S.me.shop.im='g';R();await w(100);mlGo();await w(250);const M=S.mlR;
  let i=0;while(!(M.ev[i].t==='liga'&&M.ev[i].j===2))i++;S.mlE=i;S.mlK=99;R();await w(60);
  o.campSoloAmarillo=(()=>{const r=document.querySelector('.smcur tr.zc');return !r||getComputedStyle(r.querySelector('td')).boxShadow.indexOf('37, 99, 235')<0})();o.ligaFranjas=document.querySelectorAll('.smcur tr.qd').length===M.base&&document.querySelectorAll('.smcur tr.qp').length===1&&!document.querySelector('.smcur tr.qq');
  o.ligaLeyenda=!!document.querySelector('.smcur .smlg i.qd')&&!!document.querySelector('.smcur .smlg i.qp');
  const st=getComputedStyle(document.querySelector('.smcur tr.qd td:first-child')).boxShadow;o.izquierda=/inset/.test(st)&&!/-\d/.test(st.replace(/rgb[^)]*\)/g,''));
  let g=0;while(M.ev[g].t!=='grp')g++;S.mlE=g;S.mlK=99;R();await w(60);
  o.grupoFranjas=document.querySelectorAll('.smcur tr.qd').length===15&&document.querySelectorAll('.smcur tr.qp').length===5;
  window.__shot=1;mlExit();await w(250)}
 // 4 ligas: cortes de siempre
 setup(4);R();await w(100);mlGo();await w(250);{const M=S.mlR;o.cuatro=M.inter&&!M.grp&&M.ev.some(e=>e.t==='int')&&!M.ev.some(e=>e.t==='grp')&&!!M.champ;mlExit();await w(250)}
 // elegir: 6 listas pero marcamos 5 -> 5 en grupos; marcamos 3 -> sin Inter
 setup(6);S.me.shop.ix=LG.slice(0,5);R();await w(100);mlGo();await w(250);{const M=S.mlR;o.cinco=M.grp&&M.Iid.length===5&&M.n===6;mlExit();await w(250)}
 S.me.shop.ix=LG.slice(0,3);mlGo();await w(250);{const M=S.mlR;o.tres=!M.inter&&!M.grp&&M.champ===null;mlExit();await w(250)}
 // texto de la tarjeta
 setup(6);R();await w(100);o.tarjeta=/fase de grupos/i.test(T())&&/4 por liga/.test(T())&&/16 a octavos/.test(T())&&document.querySelectorAll('.mls .albar button.on').length>=7;
 await mlFmt('d');await w(60);o.tarjetaD=/clasificación directa/i.test(T())&&/2 por liga/.test(T())&&shopS().im==='d';await mlFmt('g');await w(60);
 S.me.shop.ix=LG.slice(0,4);R();await w(60);o.cortes4=shopS().ix.length===4&&!document.querySelector('.mls .albar button[onclick*="mlFmt(\'c\')"]').disabled;
 o.cortes4Modo=(()=>{const b=[...document.querySelectorAll('.mls .albar button')].filter(x=>/mlFmt/.test(x.getAttribute('onclick')));return b.length===3&&b.every(x=>!x.disabled)})();S.me.shop.ix=LG.slice(0,5);R();await w(60);o.cortesBloq=document.querySelector('.mls .albar button[onclick*="mlFmt(\'c\')"]').disabled;
 // chips: se pueden marcar más de 4
 await mlInterTog('es');await w(60);o.quita=shopS().ix.length===4&&!shopS().ix.includes('es');
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(JSON.stringify(o));const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]+'='+String(x[1]).slice(0,200)).join(' | '):'ninguno',errs.join('|'));await b.close()})();
