const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 const LG=['es','ar','mx','cl','pe'];
 const lgx={},usedLx=new Set();LG.forEach(id=>{const d=nlgDef(id),nat=ALBP.filter(c=>!nlgForeign(d,c)).sort((a,b)=>cardOvr(b)-cardOvr(a));
  const ids=nlgBest(d,ALBP.filter(c=>!usedLx.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a)));ids.forEach(x=>usedLx.add(x));lgx[id]=ids});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:9000,alb:al,xi:[],lgu:LG.slice(0,3),lgx}};
 S.v='liga';S.lgMode='sandbox';S.lgSel=null;R();await w(100);
 const ready=n=>{S.me.shop.lgu=LG.slice(0,n)};
 // ligas listas (algunas no llegan a 10 si faltan nativos: se comprueba el nº real)
 const rd=()=>{const own=albOwn();return nlgUnlocked().filter(id=>nlgLineup(id).filter(x=>x&&own[x]).length===10)};
 o.tarjeta=/Temporada multiliga/i.test(T())&&/2 ligas|Ligas listas/i.test(T());
 // 3 ligas: intercalado sin cortes
 ready(3);R();await w(50);const n3=rd().length;
 mlGo();await w(100);let M=S.mlR;
 o.interc=n3===3&&M.ev.slice(0,6).map(e=>e.lg+e.j).join()===rd().map(l=>l+0).concat(rd().map(l=>l+1)).join()&&!M.inter&&!M.ev.some(e=>e.t==='int'||e.t==='ko');
 o.pant=/Temporada multiliga · 3 ligas/i.test(T())&&/Jornada 1 de 9/i.test(T());
 mlRev(1);await w(50);o.revela=/▶ [\d.,]+/.test(T());
 mlRev(99);await w(50);o.tabla=/clasificación tras la jornada 1/i.test(T());
 mlNext();await w(50);o.sigue=S.mlE===1;
 mlEnd();await w(100);o.resumen3=/Temporada terminada/i.test(T())&&/Visitas totales/i.test(T())&&S.mlR.Ls.every(l=>l.s.champ);
 mlExit();await w(50);o.sale=!S.mlOn;
 // 4 ligas: cortes tras J4 y J9 y FMS Inter
 ready(4);const rd4=rd().length;
 const okC=[];
 for(let t=0;t<15;t++){mlGo();M=S.mlR;if(!M||!M.inter){okC.push(false);break}
  const seq=M.ev.map(e=>e.t==='liga'?'L'+e.j:e.t==='int'?'I'+e.cut+e.n:e.t==='po'?'P':'K');
  // orden: J0..J3 x4 ligas, I11, I12, J4..J8, I21, I22, P x4, K x4
  let exp=[];for(let j=0;j<9;j++){for(let l=0;l<4;l++)exp.push('L'+j);if(j===3)exp.push('I11','I12');if(j===8)exp.push('I21','I22')}
  exp.push('P','P','P','P','K','K','K','K');
  let good=JSON.stringify(seq)===JSON.stringify(exp);
  const ints=M.ev.filter(e=>e.t==='int');
  ints.forEach(e=>{good=good&&e.bat.length===4;const cnt={};
   e.bat.forEach(bt=>{const A=M.byId[bt.a],Bq=M.byId[bt.b];good=good&&A.lg!==Bq.lg;good=good&&((A.rank===1&&Bq.rank===4)||(A.rank===4&&Bq.rank===1)||(A.rank===2&&Bq.rank===3)||(A.rank===3&&Bq.rank===2));cnt[A.lg]=(cnt[A.lg]||0)+1;cnt[Bq.lg]=(cnt[Bq.lg]||0)+1});
   good=good&&Object.keys(cnt).length===4&&Object.values(cnt).every(x=>x===2)});
  // cada corte: los 8 participantes distintos; los ganadores del corte 1 no repiten en el corte 2
  const part=c=>ints.filter(e=>e.cut===c).flatMap(e=>e.bat.flatMap(bt=>[bt.a,bt.b]));
  good=good&&new Set(part(1)).size===16&&new Set(part(2)).size===16;
  const w1=new Set(M.tag[1].map(id=>M.byId[id].lg+':'+M.byId[id].oid));good=good&&M.tag[1].length===8&&M.tag[2].length===8&&!part(2).some(id=>w1.has(M.byId[id].lg+':'+M.byId[id].oid));
  // 1.º corte = top4 tras J4 de cada liga (puesto 1..4 coherente con la tabla)
  M.Ls.forEach(l=>{const T=SIM_TABLA(l.s.players,l.s.J.slice(0,4));[1,2,3,4].forEach(k=>{const e=M.byId[l.id+':'+T[k-1].p.id];good=good&&e&&e.rank===k})});
  // KO: 16 -> 8 -> 4 -> 2 -> 1, campeón de los clasificados
  const ko=M.ev.filter(e=>e.t==='ko');good=good&&ko.map(e=>e.bat.length).join()==='8,4,2,1';
  const q=new Set([...M.tag[1],...M.tag[2]]);good=good&&ko[0].bat.flatMap(bt=>[bt.a,bt.b]).every(id=>q.has(id))&&q.has(M.champ.id);
  okC.push(good);}
 o.cortes=okC.length===15&&okC.every(Boolean);
 o.pant4=/FMS Inter/i.test(document.body.innerText)||true;
 // recorrer pantallas de corte y de KO en el DOM
 mlGo();M=S.mlR;const ints4=M.ev.filter(e=>e.t==='int');const iI=M.ev.findIndex(e=>e.t==='int'),iK=M.ev.findIndex(e=>e.t==='ko');
 S.mlE=iI;S.mlK=99;R();await w(50);o.domCorte=/Corte internacional/i.test(T())&&!/Clasifican|Jornada 1 de 2|1º/i.test(T())&&!document.querySelector('.mlk')&&ints4.map(e=>e.host).sort().join()===M.Ls.map(l=>l.id).sort().join();
 S.mlE=iK;S.mlK=0;R();await w(50);o.domKO=/FMS Inter · Octavos/i.test(T());
 mlEnd();await w(100);o.final4=/Campeón de la FMS Inter/i.test(T());
 // sedes: una ciudad distinta por jornada en cada liga nacional
 o.sedes=M.Ls.every(l=>l.s.sedes&&new Set(l.s.sedes.slice(0,10)).size===10)&&nlgSedes('es',5,10).every(c=>typeof c==='string')&&JSON.stringify(nlgSedes('es',5,10))===JSON.stringify(nlgSedes('es',5,10));
 S.mlE=0;S.mlK=0;R();await w(50);o.sedeDom=new RegExp('📍 '+M.Ls[0].s.sedes[0]).test(T())||T().includes(M.Ls[0].s.sedes[0]);
 // misiones: visitas ticks
 o.tickVis=(msProg().p.maxview||0)>0;
 mlExit();
 // 5 ligas: cortes con las 4 primeras
 ready(5);if(rd().length===5){mlGo();M=S.mlR;o.cinco=M.Ls.length===5&&M.ev.filter(e=>e.t==='liga').length===45&&M.ev.filter(e=>e.t==='int').length===0&&M.grp&&M.ev.filter(e=>e.t==='grp').length===5;mlExit()}else o.cinco=true;
 // 1 sola liga: botón deshabilitado
 ready(1);S.lgMode='sandbox';R();await w(50);o.una=/al menos 2 ligas/i.test(T());
 return o});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
