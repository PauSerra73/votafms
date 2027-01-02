/* VotaFMS · Temporada multiliga y FMS Inter (Modo CEO).
   - Con 2 o más ligas listas (10 cartas), las jornadas van intercaladas: España J1 · Argentina J1 · México J1 · España J2 ...
   - Con 4 ligas hay cortes internacionales: tras la J4 y tras la J9, los 4 primeros de cada liga juegan 2 jornadas internacionales
     (4 batallas cada una; 1º vs 4º y 2º vs 3º, nunca del mismo país, 2 MCs de cada país por jornada). El ganador de cada batalla se clasifica.
   - En el 2º corte, si un MC de los 4 primeros ya se clasificó en el 1º, su puesto pasa al siguiente de la tabla (5º, 6º…).
   - Los 16 clasificados (8 + 8) juegan la FMS Inter: eliminatoria directa (octavos, cuartos, semis y final).
   - Formato de la Inter (shop.im), con las ligas marcadas en shop.ix (por defecto todas las listas, mínimo 4):
     · 'c' Cortes internacionales: solo con 4 ligas (lo de arriba).
     · 'd' Clasificación directa: 16 plazas; cada liga manda a sus ⌊16/N⌋ primeros y las plazas que faltan se juegan en PREVIAS entre los siguientes
       de cada liga (eliminatoria por rondas, los mejores descansan si sobra gente). Los 16 van a octavos.
     · 'g' Grupos: 25 plazas (⌊25/N⌋ por liga + previa entre los siguientes para las que falten), 5 grupos de 5 por bombos de nivel (sin dos de la misma
       liga si se puede), todos contra todos; pasan 3 por grupo + el mejor 4º = 16 a octavos.
     Por defecto: 4 ligas → cortes; 5 o más → grupos.
   - Con 4 ligas exactas se mantienen los cortes internacionales de siempre; con menos de 4 no hay Inter. */
(function(){
 const ILG=sz=>typeof logo==='function'?logo(L.find(l=>l.i==='in'),sz||22):'🌎',INTV=(a,b)=>Math.min(100,Math.round((a+b)/2+15)),CUTS=[3,8],NJ=9,SHORT=id=>{const l=L.find(x=>x.i===id);return l&&l.t?l.t:String(id).toUpperCase()},E=s=>esc(s);
 const C=()=>window.SIM_CORE,UI=()=>window.SIM_UI,GN=['A','B','C','D','E'];
 const readyIds=()=>{const own=albOwn(),used=new Set(),o=[];nlgUnlocked().forEach(id=>{const l=nlgLineup(id).filter(x=>x&&own[x]);if(l.length===10&&!l.some(x=>used.has(x))){o.push(id);l.forEach(x=>used.add(x))}});return o};
 /* ligas que alimentan la Inter: las que marcó el usuario (máx. 4); sin elección, las 4 primeras listas */
 const interIds=rd=>{const ix=shopS().ix;return (Array.isArray(ix)?ix.filter(id=>rd.includes(id)):rd).slice(0,16)};
 const ids10=id=>{const own=albOwn();return nlgLineup(id).filter(x=>x&&own[x])};
 /* sorteo de un corte: E[c][k] = MC con puesto k+1 de la liga c (4x4). Devuelve 2 jornadas de 4 cruces [a,b] */
 function derange(n,r){for(;;){const a=C().shuf([...Array(n).keys()],r);if(a.every((x,i)=>x!==i))return a}}
 function pairCut(E,r){
  for(let t=0;t<400;t++){
   const pi=derange(4,r),sg=derange(4,r),B=[];
   for(let c=0;c<4;c++){B.push([E[c][0],E[pi[c]][3]]);B.push([E[c][1],E[sg[c]][2]])}
   const ok=[];
   for(let m=0;m<256;m++){let k=0;for(let i=0;i<8;i++)if(m>>i&1)k++;if(k!==4)continue;const n=[0,0,0,0];
    for(let i=0;i<8;i++)if(m>>i&1){n[B[i][0].lgi]++;n[B[i][1].lgi]++}
    if(n.every(x=>x===2))ok.push(m)}
   if(ok.length){const m=ok[Math.floor(r()*ok.length)],J1=[],J2=[];B.forEach((b,i)=>(m>>i&1?J1:J2).push(b));return [C().shuf(J1,r),C().shuf(J2,r)]}}
  return null}
 const cl=(p,lg,lgi,rank,sfx)=>({...p,id:lg+':'+p.id+(sfx||''),oid:p.id,lg,lgi,rank});
 function build(opt){
  const ids=readyIds(),seed0=Math.floor(Math.random()*4294967295),r=C().mul(seed0^0x9e3779b9),ev=[],byId={},won=new Set();
  const Ls=ids.map((id,i)=>{const d=nlgDef(id),s=fmsSim('l10',{...opt,...(window.plgOpt?plgOpt(id):{})},(seed0+i*7919)>>>0,ids10(id),id);s.players.forEach(p=>byId[id+':'+p.id]=cl(p,id,i,0));return {id,n:d.n,s}});
  const Iid=interIds(ids),I=Iid.map(id=>Ls.find(l=>l.id===id)).filter(Boolean),fmtK=(()=>{const n=I.length,im=shopS().im;if(n<4)return null;if(im==='c'&&n===4)return 'c';if((im==='d'||im==='g'))return im;return n===4?'c':'g'})(),inter=fmtK==='c',grp=fmtK==='g',dir=fmtK==='d',virOf=lg=>{const l=Ls.find(x=>x.id===lg);return l&&l.s.vir?l.s.vir.v:null};
  const fight=(a,b)=>{const va=virOf(a.lg),vb=virOf(b.lg),op={...opt,vir:va==null||vb==null?null:INTV(va,vb)};return C().battle(a,b,Math.floor(r()*C().MODOS.length),r,op)};
  const tag={},hosts=C().shuf(Ls.map(l=>l.id),r);let hi=0;
  const cut=n=>{
   const E=I.map((l,c)=>{const T=n===1?C().tabla(l.s.players,l.s.J.slice(0,CUTS[0]+1)):l.s.T[0],o=[];
    for(const x of T){if(n===2&&won.has(l.id+':'+x.p.id))continue;o.push(x)}
    return o.slice(0,4).map((x,k)=>{const e=cl(x.p,l.id,c,k+1,n===2?'#2':'');byId[e.id]=e;return e})});
   const J=pairCut(E,r)||[E.map(a=>[a[0],a[3]]).concat(E.map(a=>[a[1],a[2]])).slice(0,4),[]];
   J.forEach((jn,k)=>{const bat=jn.map(([a,b])=>fight(a,b));bat.forEach(b=>{const w=b.qa>b.qb?b.a:b.b;won.add(byId[w].lg+':'+byId[w].oid);(tag[n]=tag[n]||[]).push(w)});
    ev.push({t:'int',cut:n,n:k+1,bat,seeds:jn,host:hosts[hi++%hosts.length]})});
  };
  /* FMS Inter 'd' (directa) y 'g' (grupos): cupos por liga, previas y sorteo */
  let GR=null,gko=null,gJ=0,gb4=null,qbase=0,qex=0;const GK=5;
  const seedKo=Q=>{Q.sort((a,b)=>a.pos-b.pos||b.x.pts-a.x.pts||(b.x.pt-b.x.pc)-(a.x.pt-a.x.pc)||b.e.ov-a.e.ov);
   const top=Q.slice(0,8),bot=Q.slice(8);let pr=bot;
   for(let t=0;t<400;t++){const b2=C().shuf(bot,r),ok=b2.every((q,i)=>q.e.lg!==top[i].e.lg&&(q.gx<0||q.gx!==top[i].gx));pr=b2;if(ok)break}
   const o=[];top.forEach((q,i)=>{o.push(q.e,pr[i].e)});return o};
  /* previa: eliminatoria por rondas hasta quedar E; los mejores (por media) descansan si sobra gente */
  const previa=(cs,E)=>{let alive=cs.slice().sort((a,b)=>b.mer-a.mer),rd=0;
   while(alive.length>E){rd++;const m=Math.min(Math.floor(alive.length/2),alive.length-E),byes=alive.slice(0,alive.length-2*m);let F=alive.slice(alive.length-2*m);
    for(let t=0;t<300;t++){const a=C().shuf(F,r),ok=a.every((x,i)=>i%2||x.lg!==a[i+1].lg);F=a;if(ok)break}
    const seeds=[];for(let i=0;i<F.length;i+=2)seeds.push([F[i],F[i+1]]);
    const bat=seeds.map(([a,b])=>fight(a,b));ev.push({t:'prev',n:rd,bat,seeds,bye:byes.map(x=>x.id),host:hosts[hi++%hosts.length]});
    alive=byes.concat(bat.map(b=>byId[b.qa>b.qb?b.a:b.b])).sort((a,b)=>b.mer-a.mer)}
   return alive};
  const qstage=()=>{const N=I.length,tot=grp?25:16,mer=x=>x.pj?x.pts/x.pj:0,Tl=I.map(l=>l.s.T[0]);qbase=Math.floor(tot/N);qex=tot-qbase*N;
   const mk=(x,c,rk)=>{const e=cl(x.p,I[c].id,c,rk);e.mer=mer(x);byId[e.id]=e;return e};
   const Q=[];I.forEach((l,c)=>Tl[c].slice(0,qbase).forEach((x,k)=>Q.push(mk(x,c,k+1))));
   if(qex>0){const cand=I.map((l,c)=>Tl[c][qbase]?mk(Tl[c][qbase],c,qbase+1):null).filter(Boolean);Q.push(...previa(cand,qex))}
   if(Q.length!==tot)return;
   if(dir){gko=seedKo(Q.map(e=>({e,pos:e.rank,gx:-1,x:{pts:e.mer,pt:0,pc:0}})));return}
   Q.sort((a,b)=>a.rank-b.rank||b.mer-a.mer);const pots=[0,1,2,3,4].map(i=>Q.slice(i*5,i*5+5));let best=null,bc=1e9;
   for(let t=0;t<300&&bc>0;t++){const G=Array.from({length:GK},()=>[]);let cf=0;
    for(const pot of pots){let pick=null,pc=1e9;for(let a=0;a<80&&pc>0;a++){const pm=C().shuf(pot,r),c=pm.reduce((sm,e,g)=>sm+(G[g].some(f=>f.lg===e.lg)?1:0),0);if(c<pc){pc=c;pick=pm}}
     pick.forEach((e,g)=>G[g].push(e));cf+=pc}
    if(cf<bc){bc=cf;best=G}}
   GR=best;const G=GR,M2=6;gJ=5;
   const rounds=[];{const idx=[...Array(M2).keys()];for(let t=0;t<gJ;t++){const pr=[];for(let i=0;i<M2/2;i++){const x=idx[i],y=idx[M2-1-i];if(x<5&&y<5)pr.push([x,y])}rounds.push(pr);idx.splice(1,0,idx.pop())}}
   const gev=[];rounds.forEach((pr,k)=>{const bat=[],gi=[];G.forEach((g,gx)=>pr.forEach(([a,b])=>{bat.push(fight(g[a],g[b]));gi.push(gx)}));const e={t:'grp',n:k+1,bat,gi,host:hosts[hi++%hosts.length]};gev.push(e);ev.push(e)});
   const Ts=G.map((g,gx)=>SIM_TABLA(g,gev.map(e=>({bat:e.bat.filter((_,i)=>e.gi[i]===gx)}))));
   const P=[];Ts.forEach((T,gx)=>T.slice(0,3).forEach((x,k)=>P.push({e:x.p,pos:k,gx,x})));
   const c4=Ts.map((T,gx)=>({e:T[3].p,pos:3,gx,x:T[3]})).sort((a,b)=>b.x.pts-a.x.pts||(b.x.pt-b.x.pc)-(a.x.pt-a.x.pc)||b.e.ov-a.e.ov);
   P.push(c4[0]);gb4=c4[0].e.id;gko=seedKo(P)};
  for(let j=0;j<NJ;j++){Ls.forEach(l=>ev.push({t:'liga',lg:l.id,j}));
   if(inter&&j===CUTS[0])cut(1);if(inter&&j===CUTS[1])cut(2);if((grp||dir)&&j===NJ-1)qstage()}
  Ls.forEach(l=>{if(l.s.po)ev.push({t:'po',lg:l.id})});
  let champ=null;
  if(inter){const Q=[...(tag[1]||[]),...(tag[2]||[])].map(id=>byId[id]);
   let cur=null;for(let t=0;t<300;t++){const a=C().shuf(Q,r);if(a.every((x,i)=>i%2||x.lg!==a[i+1].lg)||t===299){cur=a;break}}
   ['Octavos','Cuartos','Semifinales','Final'].forEach(nm=>{const bat=[],nx=[],md=Math.floor(r()*C().MODOS.length);
    for(let i=0;i<cur.length;i+=2){const va=virOf(cur[i].lg),vb=virOf(cur[i+1].lg),b=C().battle(cur[i],cur[i+1],md,r,{...opt,vir:INTV(va,vb)});bat.push(b);nx.push(b.qa>b.qb?cur[i]:cur[i+1])}
    ev.push({t:'ko',nm,bat});cur=nx});champ=cur[0]}
  else if((grp||dir)&&gko){let cur=gko;
   ['Octavos','Cuartos','Semifinales','Final'].forEach(nm=>{const bat=[],nx=[],md=Math.floor(r()*C().MODOS.length);
    for(let i=0;i<cur.length;i+=2){const va=virOf(cur[i].lg),vb=virOf(cur[i+1].lg),b=C().battle(cur[i],cur[i+1],md,r,{...opt,vir:INTV(va,vb)});bat.push(b);nx.push(b.qa>b.qb?cur[i]:cur[i+1])}
    ev.push({t:'ko',nm,bat});cur=nx});champ=cur[0]}
  return {Ls,ev,byId,inter:inter||((grp||dir)&&!!gko),grp:grp&&!!gko,dir:dir&&!!gko,fmt:fmtK,base:qbase,ex:qex,gJ,b4:gb4,grupos:GR,Iid:fmtK?Iid:[],champ,opt,tag,n:Ls.length,seed:seed0}}
 const pl=(M,id)=>M.byId[id]||null;
 const lgOf=(M,id)=>M.Ls.find(l=>l.id===id);
 const allBat=M=>{const o=[];M.ev.forEach(e=>{if(e.t==='liga')o.push(...lgOf(M,e.lg).s.J[e.j].bat);else if(e.t==='po'){o.push(lgOf(M,e.lg).s.po.res)}else o.push(...e.bat)});return o};
 const evBat=(M,e)=>e.t==='liga'?lgOf(M,e.lg).s.J[e.j].bat:e.t==='po'?[lgOf(M,e.lg).s.po.res]:e.bat;
 /* visitas: misión «visitas en una batalla» con lo ya revelado */
 const tickViews=(M,upto)=>{try{let m=0;M.ev.forEach((e,i)=>{if(i>upto)return;const b=evBat(M,e),k=i<upto?b.length:Math.min(S.mlK||0,b.length);b.slice(0,k).forEach(x=>{m=Math.max(m,x.vw||0)})});if(m>=1000)msMax('maxview',Math.floor(m/1000))}catch(_){}};
 window.mlGo=()=>{if(readyIds().length<2)return;
  const M=build({alea:S.simA||'media',estilo:S.simE!==false});S.mlR=M;S.mlE=0;S.mlK=0;S.mlOn=true;
  try{history.pushState({vml:1},'')}catch(_){}
  try{msTick('sim');msTick('win',M.Ls.length);M.Ls.forEach(l=>{vlMissionTick(ids10(l.id));if(l.s.vir&&l.s.vir.v>=60)msTick('winvir')})}catch(_){}R();window.scrollTo(0,0)};
 window.mlRev=n=>{S.mlK=(S.mlK||0)+n;tickViews(S.mlR,S.mlE||0);R()};
 /* estadísticas de la temporada para los logros: cada liga cuenta como una simulación y la FMS Inter suma aparte */
 const mlRec=M=>{let r={};M.Ls.forEach(l=>{r=lgStMerge(r,lgRec(l.s))});r.seasons=1;if(M.champ){r.inter=1;const c=ALB.find(x=>x.id===M.champ.oid),d=nlgDef(M.champ.lg);if(c&&d&&nlgForeign(d,c))r.interExt=1}return r};
 const mlPayCheck=()=>{const M=S.mlR;if(!M||M.pay||(S.mlE||0)<M.ev.length)return;M.pay={busy:1};vrPay(M.Ls.map(l=>({k:l.id,v:SIM_VW(l.s)})),mlRec(M)).then(r=>{if(S.mlR===M){M.pay=r;R()}})};
 window.mlNext=()=>{S.mlE=(S.mlE||0)+1;S.mlK=0;mlPayCheck();R();setTimeout(()=>{const e=document.querySelector('.smw h3');if(e)e.scrollIntoView({block:'start'})},40)};
 window.mlEnd=()=>{const M=S.mlR;S.mlE=M.ev.length;S.mlK=0;tickViews(M,M.ev.length);mlPayCheck();R();window.scrollTo(0,0)};
 const mlClose=()=>{S.mlOn=false;S.mlR=null;S.mlE=0;S.mlK=0};
 window.mlExit=()=>{const M=S.mlR;if(M&&(S.mlE||0)<M.ev.length&&!confirm('¿Salir? Se perderá la temporada en curso.'))return;mlClose();try{if(history.state&&history.state.vml)history.back()}catch(_){}R();window.scrollTo(0,0)};
 window.addEventListener('popstate',()=>{if(!S.mlOn)return;mlClose();R()});
 const tg=()=>'';
 const lineT=(M,a,b,rs,seedsTag)=>{const A=pl(M,rs.a),B=pl(M,rs.b),U=UI();return `<div class="smb"><span class="${rs.qa>rs.qb?'w':''}">${tg(seedsTag&&A)}${U.ne(A)}</span>${U.mid(rs)}<span class="${rs.qb>rs.qa?'w':''}">${tg(seedsTag&&B)}${U.ne(B)}</span></div>`};
 const fxT=(M,b,seedsTag)=>{const A=pl(M,b.a),B=pl(M,b.b),U=UI();return `<div class="smb fx"><span>${tg(seedsTag&&A)}${U.ne(A)}</span><b>vs</b><span>${tg(seedsTag&&B)}${U.ne(B)}</span></div>`};
 const lgTag=(M,e)=>{const l=lgOf(M,e.lg);return `${logo(L.find(x=>x.i===e.lg),22)} ${E(l.n)}`};
 const grpTs=(M,upto,live)=>{if(!M.grupos)return '';const U=UI(),gev=M.ev.filter((x,i)=>x.t==='grp'&&i<upto),fin=gev.length===M.gJ&&!live;
  return M.grupos.map((g,gx)=>{const J=gev.map(e=>({bat:e.bat.filter((_,i)=>e.gi[i]===gx)}));if(live&&live.bat.length)J.push({bat:live.bat.filter((_,i)=>live.gi[i]===gx)});if(!J.some(x=>x.bat.length))return '';
   const T=window.SIM_TABLA(g,J),mk=new Map();T.slice(0,3).forEach(x=>mk.set(x.p.id,'d'));if(T[3]&&(!fin||!M.b4||T[3].p.id===M.b4))mk.set(T[3].p.id,'p');return U.tblH(T,false,'l10','Grupo '+GN[gx]+' · clasificación',mk)}).join('')+'<div class="mu smlg"><i class="qd"></i>Pasan a octavos<i class="qp"></i>'+(fin?'Mejor 4º (también pasa)':'4º: solo pasa el mejor')+'</div>'};
 function summaryH(M){const U=UI(),bs=allBat(M).filter(b=>b.vw),top=bs.reduce((m,b)=>b.vw>m.vw?b:m,bs[0]||{vw:0});
  const nm=id=>{const p=M.byId[id]||(M.Ls.flatMap(l=>l.s.players).find(x=>x.id===id));return p?p.n:''};
  let h=`<div class="smc"><div class="smcm">${ILG()} ${M.champ?'Campeón de la FMS Inter':'Temporada terminada'}</div>${M.champ?U.ne(M.champ)+` <small class="mlk">${E(nlgDef(M.champ.lg).n)}</small>`:'<div class="mu">Con 4 o más ligas listas se juega la FMS Inter.</div>'}</div>`;
  h+=`<div class="vlr"><div><small>Visitas totales</small><b>${fmtViews(U.vwSum(bs))}</b></div><div><small>Batallas</small><b>${bs.length}</b></div>${top&&top.vw?`<div class="vlt"><small>Batalla más vista</small><b>${E(nm(top.a))} vs ${E(nm(top.b))}</b><em>▶ ${fmtViews(top.vw)}</em></div>`:''}</div>`;
  h+=M.Ls.map(l=>`<div class="smt"><b>${logo(L.find(x=>x.i===l.id),22)} ${E(l.n)} · campeón: ${E(l.s.champ.n)}</b> <span class="mu" style="font-size:12px">viralidad ${l.s.vir?l.s.vir.v:'–'}</span>${(()=>{const q=Array.isArray(M.pay)&&M.pay.find(x=>x.k===l.id);return q&&q.coins>0?`<div class="vrp${q.paid?'':' off'}">${q.paid?`💰 <b>+${q.coins}</b> monedas por ${fmtViews(q.v)} visitas`:`💰 Ya cobrado hoy (${q.coins})`}</div>`:''})()}${l.s.po?`<div class="mu" style="font-size:12px">Play Off: ${E(l.s.po.a.n)} ${l.s.po.ok?'mantiene la categoría':'desciende'}.</div>`:''}</div>`).join('');
  if(M.grp)h+=grpTs(M,M.ev.length,null);
  h+=M.Ls.map(l=>U.tblH(l.s.T[0],true,'l10',E(l.n)+' · clasificación final')).join('');
  return h}
 /* puestos que dan acceso a la FMS Inter en la tabla que se está viendo (j = jornada en curso, base 0):
    antes del 1er corte, los 4 primeros; después, los 4 primeros que aún no se han clasificado (los ya clasificados se marcan con otro color) */
 const qual=(M,l,T,j)=>{if(M.grp||M.dir){if(!(M.Iid||[]).includes(l.id)||j>NJ-1||!M.base)return null;const mk=new Map();T.slice(0,M.base).forEach(x=>mk.set(x.p.id,'d'));if(M.ex&&T[M.base])mk.set(T[M.base].p.id,'p');return mk}
  if(!M.inter||!(M.Iid||[]).includes(l.id)||j>CUTS[1])return null;
  const mk=new Map();if(j<=CUTS[0]){T.slice(0,4).forEach(x=>mk.set(x.p.id,'q'));return mk}
  const won=new Set((M.tag[1]||[]).map(id=>M.byId[id]).filter(x=>x&&x.lg===l.id).map(x=>x.oid));
  won.forEach(id=>mk.set(id,'ok'));T.filter(x=>!won.has(x.p.id)).slice(0,4).forEach(x=>mk.set(x.p.id,'q'));return mk};
 window.mlQual=qual;
 function stepI(M){const U=UI(),ev=M.ev,st=Math.max(0,Math.min(S.mlE||0,ev.length));
  if(st>=ev.length)return summaryH(M);
  const e=ev[st],bats=evBat(M,e),K=Math.max(0,Math.min(S.mlK||0,bats.length)),done=K>=bats.length,isI=e.t==='int';
  let title,sub='',rows,after='';
  if(e.t==='liga'){const l=lgOf(M,e.lg);title=`${lgTag(M,e)} · Jornada ${e.j+1} de ${NJ}${l.s.sedes&&l.s.sedes[e.j]?' · 📍 '+E(l.s.sedes[e.j]):''}`;
   const P=id=>l.s.players.find(p=>p.id===id);
   rows=bats.map((b,i)=>i<K?`<div class="smb"><span class="${b.qa>b.qb?'w':''}">${U.ne(P(b.a))}</span>${U.mid(b)}<span class="${b.qb>b.qa?'w':''}">${U.ne(P(b.b))}</span></div>`:`<div class="smb fx"><span>${U.ne(P(b.a))}</span><b>vs</b><span>${U.ne(P(b.b))}</span></div>`).join('');
   const live=K>0&&!done,comp=done?e.j+1:e.j;
   if(comp>0||live){const T=window.SIM_TABLA(l.s.players,live?l.s.J.slice(0,e.j).concat([{bat:bats.slice(0,K)}]):l.s.J.slice(0,comp)),mk=qual(M,l,T,e.j);
    after=U.tblH(T,true,'l10',live?`${E(l.n)} · clasificación en directo (${K}/${bats.length})`:`${E(l.n)} · clasificación tras la jornada ${comp}`,mk)+(mk&&(M.grp||M.dir)?`<div class="mu smlg"><i class="qd"></i>Acceso directo${M.ex?'<i class="qp"></i>Previa':''}</div>`:mk?`<div class="mu smlg"><i class="qq"></i>Acceso a la FMS Inter${[...mk.values()].includes('ok')?'<i class="qo"></i>Ya clasificado':''}</div>`:'')}}
  else if(e.t==='po'){const l=lgOf(M,e.lg),po=l.s.po;title=`${lgTag(M,e)} · Play Off${l.s.sedes&&l.s.sedes[NJ]?' · 📍 '+E(l.s.sedes[NJ]):''}`;sub='El 8º contra un aspirante.';
   rows=K>0?`<div class="smb"><span class="${po.res.qa>po.res.qb?'w':''}">${U.ne(po.a)}</span>${U.mid(po.res)}<span class="${po.res.qb>po.res.qa?'w':''}">${U.ne(po.b)}</span></div>`:`<div class="smb fx"><span>${U.ne(po.a)}</span><b>vs</b><span>${U.ne(po.b)}</span></div>`;
   if(done)after=`<div class="mu" style="font-size:12.5px;margin-top:8px">${E(po.a.n)} ${po.ok?'mantiene la categoría.':'desciende.'}</div>`}
  else if(e.t==='prev'){const nm=id=>{const q=M.byId[id];return q?q.n:''};title=`${ILG()} Previa de la FMS Inter · ronda ${e.n}`;sub=(e.n===1?`Quedan ${M.ex} plaza${M.ex===1?'':'s'} por cubrir: juegan los siguientes de cada liga. `:'')+(e.bye.length?`Descansan: ${e.bye.map(nm).join(', ')}.`:'');
   rows=bats.map((b,i)=>i<K?lineT(M,0,0,b,true):fxT(M,b,true)).join('')}
  else if(e.t==='grp'){title=`${ILG()} Fase de grupos · Jornada ${e.n} de ${M.gJ}`;sub=e.n===1?'5 grupos de 5, sorteados por bombos de nivel. Pasan los 3 primeros de cada grupo y el mejor 4º (16 a octavos).':'';
   rows=M.grupos.map((g,gx)=>`<div class="mu" style="font-size:12px;margin:8px 0 2px"><b>Grupo ${GN[gx]}</b></div>`+bats.map((b,i)=>e.gi[i]!==gx?'':i<K?lineT(M,0,0,b,true):fxT(M,b,true)).join('')).join('');
   after=grpTs(M,st,K>0?{bat:bats.slice(0,K),gi:e.gi.slice(0,K)}:null)}
  else if(isI){title=`${ILG()} Corte internacional · ${lgTag(M,{lg:e.host})}`;
   rows=bats.map((b,i)=>i<K?lineT(M,0,0,b,true):fxT(M,b,true)).join('');
   }
  else{title=`${ILG()} FMS Inter · ${e.nm}`;rows=bats.map((b,i)=>i<K?lineT(M,0,0,b,false):fxT(M,b,false)).join('')}
  const nxt=st+1>=ev.length?'🏁 Ver resumen final':(()=>{const n=ev[st+1];return n.t==='liga'?`${E(lgOf(M,n.lg).n)} · J${n.j+1} ▶`:n.t==='int'?`Corte internacional ▶`:n.t==='prev'?'Previa de la FMS Inter ▶':n.t==='grp'?`Fase de grupos · J${n.n} ▶`:n.t==='po'?'Play Offs ▶':`FMS Inter · ${n.nm} ▶`})();
  return `<div class="smt smcur"><div class="smprog"><i style="width:${Math.round((st+(done?1:K/bats.length))*100/ev.length)}%"></i></div><b>${title}</b>${sub?`<div class="mu" style="font-size:12px">${sub}</div>`:''}${rows}${K>0?U.vwLine(bats.slice(0,K),done?'Visitas de la jornada:':'Visitas hasta ahora:'):''}${after}
   <div style="margin-top:10px">${done?`<button class="btn" style="margin:0" onclick="mlNext()">${nxt}</button>`:`<div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1" onclick="mlRev(1)">Ver ${K?'siguiente ':''}resultado</button><button class="btn s" style="margin:0;width:auto" onclick="mlRev(99)">Todos</button></div>`}</div>
   <div style="text-align:center;margin-top:10px"><button class="smskip" onclick="mlEnd()">Saltar al final</button></div></div>`}
 window.mlPantalla=()=>{const M=S.mlR;return `<div class="smw"><div class="row" style="gap:8px;margin-bottom:8px"><button class="btn s sm" style="margin:0" onclick="mlExit()">← Volver a Modo CEO</button></div><h3>🗓️ Temporada multiliga · ${M.n} ligas</h3><div class="mu" style="font-size:12px;margin-bottom:8px">Las jornadas van intercaladas entre ligas${M.grp?`; tras la J9, FMS Inter con fase de grupos (${M.base} por liga${M.ex?' + previa':''}) y 16 a octavos`:M.dir?`; tras la J9, clasificación directa a la FMS Inter (${M.base} por liga${M.ex?' + previa':''})`:M.inter?'; cortes internacionales tras la J4 y la J9 y FMS Inter con los 16 clasificados':''}. Tus line ups quedan bloqueados hasta que salgas.</div>${stepI(M)}</div>`};
 /* tarjeta en Modo CEO */
 window.mlInterTog=async id=>{if(S.mlBusy)return;const rd=readyIds();if(!rd.includes(id))return;const sh=shopS();let ix=interIds(rd);if(ix.includes(id))ix=ix.filter(x=>x!==id);else ix=[...ix,id];
  S.mlBusy=true;try{await shopSave({...sh,ix},'No se pudo guardar las ligas de la FMS Inter.')}catch(e){console.error('ix',e)}S.mlBusy=false;try{R()}catch(e){}};
 window.mlFmt=async f=>{if(S.mlBusy||!['c','d','g'].includes(f))return;const sh=shopS();S.mlBusy=true;try{await shopSave({...sh,im:f},'No se pudo guardar el formato de la FMS Inter.')}catch(e){console.error('im',e)}S.mlBusy=false;try{R()}catch(e){}};
 const fmtOf=n=>{const im=shopS().im;if(n<4)return null;if(im==='c'&&n===4)return 'c';if(im==='d'||im==='g')return im;return n===4?'c':'g'};
 window.mlCardH=()=>{const rd=readyIds(),un=nlgUnlocked(),n=rd.length,ok=n>=2,ix=interIds(rd),nI=ix.length,f=fmtOf(nI);
  const names=rd.map(id=>E(nlgDef(id).n)).join(', ');
  const fd={c:' Cortes internacionales tras la J4 y la J9 con las 4 ligas y FMS Inter de 16.',
   d:` Clasificación directa: ${Math.floor(16/nI)} por liga${16%nI?` y ${16-Math.floor(16/nI)*nI} plaza${16-Math.floor(16/nI)*nI===1?'':'s'} por previa`:''} → 16 a octavos.`,
   g:` Fase de grupos: ${Math.floor(25/nI)} por liga${25%nI?` y ${25-Math.floor(25/nI)*nI} plaza${25-Math.floor(25/nI)*nI===1?'':'s'} por previa`:''} → 5 grupos de 5; pasan 3 por grupo + el mejor 4º (16 a octavos).`};
  const t=ok?`Ligas listas (10 cartas): ${names}.${n<4?` Con 4 ligas listas se abre la FMS Inter (${n}/4).`:nI<4?` Marca al menos 4 ligas para la FMS Inter (${nI} marcadas).`:fd[f]}`:
   `Necesitas al menos 2 ligas con sus 10 cartas completas (${n} lista${n===1?'':'s'}${un.length<2?`; solo has desbloqueado ${un.length}`:''}).`;
  const pick=n>4?`<div class="albar" style="flex-wrap:wrap;margin:8px 0 0"><span>${ILG(16)} Ligas</span>${rd.map(id=>`<button class="${ix.includes(id)?'on':''}" ${S.mlBusy?'disabled':''} onclick="mlInterTog('${id}')">${E(nlgDef(id).n)}</button>`).join('')}</div>`:'';
  const fb=n>=4&&nI>=4?`<div class="albar" style="flex-wrap:wrap;margin:8px 0 0"><span>${ILG(16)} Formato</span>${[['c','Cortes'],['d','Directa'],['g','Grupos']].map(([k,nm])=>`<button class="${f===k?'on':''}" ${S.mlBusy||(k==='c'&&nI!==4)?'disabled':''} onclick="mlFmt('${k}')">${nm}</button>`).join('')}</div>`:'';
  return `<div class="mls${ok?' on':''}"><div class="row" style="gap:10px;align-items:center"><div class="lbi" style="flex:0 0 auto">🗓️</div><div style="flex:1;min-width:0;text-align:left"><b>Temporada multiliga</b><div class="mu" style="font-size:12px">${t}</div></div><button class="btn sm${ok?'':' no'}" style="margin:0;width:auto" ${ok?'onclick="mlGo()"':'disabled'}>▶️ Simular</button></div>${pick}${fb}</div>`};
 const _lv=window.ligaV;
 window.ligaV=function(){if(S.mlOn&&S.mlR&&S.me&&!S.alView)return mlPantalla();S.mlOn=false;return _lv.apply(this,arguments)};
 try{VIEW.liga=ligaV}catch(e){}
})();
