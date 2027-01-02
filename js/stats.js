/* ===== 0.22.0 · Stats, media y tipo de MC por cromo + simulador de FMS en Cajón Desastre =====
   - 6 stats por cromo (Flow, Ingenio, Skills, Show, Contenido, Punchline). Por defecto salen de la rareza con una
     variación fija por cromo (siempre las mismas); el admin puede fijarlas a mano (c.st) desde el editor de cromos.
   - Media (como en el FIFA, sin contar la stat más baja) en la esquina del cromo; las stats y el tipo de MC, al tocar la carta (reverso).
   - Tipo de MC: se calcula de qué stats destacan; el admin puede forzarlo (c.tp).
   - Cajón Desastre: simulación de una FMS (liga de 10, formato 2023 de 12 en 2 grupos, o eliminatoria) según las stats,
     con un punto de aleatoriedad ajustable. Nada de esto toca puntos, monedas ni cartas. */
(function(){
 if(typeof ALB==='undefined'||typeof albCard!=='function')return;
 const SK=['flow','ing','ski','sho','con','pun'],SL=['Flow','Ingenio','Skills','Show','Contenido','Punchline'];
 /* Ponderación de cada tipo (en %, por stat). Editable desde el panel de admin (config/cards → tw). */
 const TIPOS_DEF={'Métrico':{flow:40,ski:40,ing:20},'Showman':{sho:55,flow:15,pun:15,ski:15},'Teatral':{sho:50,con:40,ing:10},'Poético':{con:50,ing:30,flow:20},
  'Rapero':{flow:45,con:30,sho:25},'Disónantico':{ing:50,ski:30,con:20},'Punchliner':{pun:60,ing:25,sho:15}};
 const COMP_DEF=8;
 const cp=o=>JSON.parse(JSON.stringify(o));
 let CFG={w:cp(TIPOS_DEF),comp:COMP_DEF};
 const cfgFix=c=>{const src=c&&c.w&&typeof c.w==='object'?c.w:TIPOS_DEF,w={};
  Object.keys(src).slice(0,24).forEach(t=>{const nm=String(t).replace(/[<>"'&\\]/g,'').trim().slice(0,20);if(!nm||nm==='Completo'||w[nm])return;const x=src[t]||{},o={};SK.forEach(k=>{const v=Math.round(+x[k]);if(isFinite(v)&&v>0)o[k]=Math.min(100,v)});if(Object.keys(o).length)w[nm]=o});
  if(!Object.keys(w).length)Object.assign(w,cp(TIPOS_DEF));const cm=Math.round(+(c&&c.comp));return {w,comp:isFinite(cm)&&cm>=0&&cm<=40&&c&&c.comp!==undefined&&c.comp!==null?cm:COMP_DEF}};
 const syncAll=()=>{TIPOS_ALL.length=0;Object.keys(CFG.w).forEach(t=>TIPOS_ALL.push(t));TIPOS_ALL.push('Completo')};
 const setTipoCfg=c=>{CFG=c?cfgFix(c):{w:cp(TIPOS_DEF),comp:COMP_DEF};cfgV++;syncAll()};
 const getTipoCfg=()=>cp(CFG);
 const TIPOS_ALL=Object.keys(TIPOS_DEF).concat(['Completo']),TAB={'Métrico':'MÉT','Showman':'SHO','Teatral':'TEA','Poético':'POE','Rapero':'RAP','Disónantico':'DIS','Punchliner':'PUN','Completo':'COM'};
 const BASE={com:60,rar:68,esp:72,epi:76,leg:84,his:91};
 const stOk=a=>Array.isArray(a)&&a.length===6&&a.every(v=>isFinite(+v)&&+v>=1&&+v<=99);
 const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
 const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const _au={};let cfgV=0;
 /* tipo de partida (js/tipos-base.js) si existe en los tipos actuales */
 const baseTipo=c=>{const b=window.TIPOS_BASE&&window.TIPOS_BASE_MAP&&window.TIPOS_BASE_MAP[window.TIPOS_BASE[c.id]];return b&&TIPOS_ALL.includes(b)?b:''};
 const effTp=c=>c.tp&&TIPOS_ALL.includes(c.tp)?c.tp:baseTipo(c);
 /* Stats automáticas. Si el cromo tiene un tipo forzado a mano (c.tp), se generan acordes a ese tipo:
    suben las stats con más peso en ese tipo (y «Completo» las deja parejas). Sin tipo, perfil aleatorio fijo por cromo. */
 function stAuto(c){const tp=effTp(c),k=c.id+'|'+c.r+'|'+tp+'|'+cfgV;if(_au[k])return _au[k].slice();
  const base=BASE[c.r]||60,h0=hash(String(c.id));let v;
  if(!tp){const r=mul(h0),bal=r()<.14,p1=Math.floor(r()*6);let p2=Math.floor(r()*5);if(p2>=p1)p2++;
   v=SK.map((_,i)=>(r()-.5)*8+(bal?0:i===p1?13:i===p2?6:0));const tg=base+(r()-.5)*4,m=ovrOf(v);v=v.map(x=>Math.max(35,Math.min(99,Math.round(x-m+tg))))}
  else{const w=CFG.w[tp]||{},mx=Math.max(1,...SK.map(q=>w[q]||0));
   for(let t=0;t<30&&!(t>0&&tipoOf(v)===tp);t++){const r=mul(h0+t*7919),tg=base+(r()-.5)*4,ns=tp==='Completo'?Math.min(2,CFG.comp/2):4;
    v=SK.map(q=>(r()-.5)*2*ns+(tp==='Completo'?0:(w[q]||0)/mx*(14+t)));const m=ovrOf(v);v=v.map(x=>Math.max(35,Math.min(99,Math.round(x-m+tg))))}}
  _au[k]=v;return v.slice()}
 const cardSt=c=>stOk(c.st)?c.st.map(x=>Math.round(+x)):stAuto(c);
 /* media = promedio de las 5 stats más altas (no cuenta la más baja) */
 const ovrOf=s=>{const t=s.slice().sort((a,b)=>b-a).slice(0,5);return t.reduce((a,b)=>a+b,0)/5};
 const cardOvr=c=>Math.round(ovrOf(cardSt(c)));
 function tipoOf(s){const o=ovrOf(s);if(Math.max(...s)-Math.min(...s)<=CFG.comp)return 'Completo';
  let best='',bv=-1e9;Object.keys(CFG.w).forEach(t=>{const w=CFG.w[t],tot=Object.keys(w).reduce((a,k)=>a+w[k],0);let sc=0;Object.keys(w).forEach(k=>sc+=w[k]/tot*s[SK.indexOf(k)]);sc-=o;if(sc>bv){bv=sc;best=t}});return best}
 const cardTipo=c=>(c.tp&&TIPOS_ALL.includes(c.tp))?c.tp:(!stOk(c.st)&&baseTipo(c))||tipoOf(cardSt(c));
 Object.assign(window,{baseTipo,setTipoCfg,getTipoCfg,TIPOS_DEF,COMP_DEF,STATS_K:SK,cardSt,cardOvr,cardTipo,cardStAuto:stAuto,STATS_L:SL,TIPOS_ALL,stOk,tipoOf});

 /* De momento solo lo ve el admin: el resto de jugadores no ve stats, medias, reverso ni simulador. */
 const ADM=()=>true; /* desde la 0.23: stats, dorsos, Cajón Desastre y simulador son para todos */
 window.statsVisible=ADM;
 /* ---------- Cromo: media delante, stats detrás ---------- */
 const esc2=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 const _ac=albCard;
 albCard=function(c,n,o){let h=_ac.apply(this,arguments);if(c&&c.id&&!(o&&o.locked))h=h.replace('<div class="alk ','<div data-id="'+c.id+'" class="alk ');if(!ADM()||(o&&o.locked))return h;const i=h.indexOf('<div class="alk-bar">');if(i<0)return h;
  const s=cardSt(c),ov=cardOvr(c),tp=cardTipo(c);
  const front=`<span class="alk-ov"><b>${ov}</b><i>${TAB[tp]||String(tp).slice(0,3).toUpperCase()}</i></span>`;
  const back=`<div class="alk-back"><b class="alk-bn">${esc2(c.n)}</b><em>${tp}</em><div class="alk-bs">${SL.map((l,k)=>`<span>${l}</span><u><i style="width:${s[k]}%"></i></u><b>${s[k]}</b>`).join('')}</div><div class="alk-bo">MEDIA <b>${ov}</b></div></div>`;
  h=h.replace('<span class="alk-st">',`<span class="alk-tpn">${esc2(tp)}</span><span class="alk-st">`);return h.slice(0,i)+front+back+h.slice(i)};
 /* ---------- Zoom de cromo: al tocar una carta del álbum se ve grande y centrada, con flechas para pasar a las demás; ahí se gira para ver el dorso ---------- */
 document.addEventListener('click',e=>{const k=e.target&&e.target.closest&&e.target.closest('#algrid .alk:not(.lock)');if(k&&k.dataset.id){S.alZ=k.dataset.id;S.alZf=false;R()}});
 window.albZoomClose=()=>{S.alZ=null;S.alZf=false;R()};
 window.albZoomGo=d=>{const l=S._zl||[],i=l.indexOf(S.alZ);if(i<0||!l.length)return;S.alZ=l[(i+d+l.length)%l.length];S.alZf=false;R()};
 window.albZoomFlip=()=>{S.alZf=!S.alZf;if(S.alZf)try{msTick('flip')}catch(_){}R()};
 function zoomH(){const id=S.alZ;if(!id)return '';const c=ALB.find(x=>x.id===id),own=albOwnV();if(!c||!own[id])return '';const l=S._zl||[id],i=Math.max(0,l.indexOf(id)),many=l.length>1;
  let card=albCard(c,own[id],{big:1});if(S.alZf)card=card.replace('class="alk ','class="alk flip ');
  return `<div class="alzoom" onclick="albZoomClose()" role="dialog" aria-label="${esc2(c.n)}"><div class="alz-in" onclick="event.stopPropagation()"><button class="alz-x" onclick="albZoomClose()" aria-label="Cerrar">✕</button>
   <div class="alz-row">${many?'<button class="alz-arr" onclick="albZoomGo(-1)" aria-label="Carta anterior">‹</button>':''}<div class="alz-card" onclick="albZoomFlip()">${card}</div>${many?'<button class="alz-arr" onclick="albZoomGo(1)" aria-label="Carta siguiente">›</button>':''}</div>
   <div class="alz-i">${i+1} / ${l.length} · toca la carta para girarla</div></div></div>`}
 const albOwnV=()=>{try{return typeof cur==='function'?cur():albOwn()}catch(e){return albOwn()}};
 document.addEventListener('keydown',e=>{if(!S.alZ)return;if(e.key==='ArrowLeft')albZoomGo(-1);else if(e.key==='ArrowRight')albZoomGo(1);else if(e.key==='Escape')albZoomClose()});
 {let tx=null;document.addEventListener('touchstart',e=>{tx=S.alZ&&e.target.closest&&e.target.closest('.alz-in')?e.touches[0].clientX:null},{passive:true});
  document.addEventListener('touchend',e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>60)albZoomGo(dx<0?1:-1)},{passive:true})}

 /* ---------- Simulador ---------- */
 const FORMS={l10:['Liga de 10',10],l12:['Formato 2023 (2 grupos de 6)',12],e8:['Eliminatoria de 8',8],e16:['Eliminatoria de 16',16]};
 /* «Minutos» agrupa el minuto libre y el minuto a sangre (son lo mismo) y es un formato más. Las ligas no usan formatos (en una batalla real se mezclan varios y se cancelan entre sí): pesos generales fijos y sin ventajas por formato. */
 const MODOS=[['Minutos',{flow:.3,ski:.25,sho:.25,pun:.2}],['Temática',{con:.35,ing:.3,pun:.25,flow:.1}],
  ['Personajes',{sho:.35,ing:.3,con:.2,pun:.15}],['Objetos',{ing:.4,ski:.2,pun:.2,flow:.2}]];
 const ALEA={baja:['Baja',5],media:['Media',9],alta:['Alta',16]};
 /* Ventajas de estilo: reglas «A gana a B por n puntos» (editables en el panel, config/cards → sv). A cobra +n y B −n. */
 const SV_MAX=2;
 /* Círculo técnicos > escénicos > de contenido > técnicos, con tope de 2 ventajas y 2 desventajas por tipo */
 const svDef=()=>[['Métrico','Showman',2],['Métrico','Teatral',2],['Disónantico','Teatral',2],['Rapero','Showman',2],
  ['Showman','Poético',2],['Showman','Punchliner',2],['Teatral','Poético',2],['Teatral','Punchliner',2],
  ['Poético','Métrico',2],['Poético','Disónantico',2],['Punchliner','Disónantico',2],['Punchliner','Rapero',2]];
 const svBuild=a=>{const m={};a.forEach(([x,y,v])=>{(m[x]=m[x]||{})[y]=(m[x][y]||0)+v});return m};
 const svFix=a=>{const o=[],adv={},dis={},par={};(Array.isArray(a)?a:[]).slice(0,150).forEach(r=>{if(!Array.isArray(r))return;const x=String(r[0]||'').slice(0,20),y=String(r[1]||'').slice(0,20),v=Math.round(+r[2]*2)/2;
  if(!x||!y||x===y||!isFinite(v)||v<=0||v>15)return;const k=[x,y].sort().join('|');if(par[k]||(adv[x]||0)>=SV_MAX||(dis[y]||0)>=SV_MAX)return;par[k]=1;adv[x]=(adv[x]||0)+1;dis[y]=(dis[y]||0)+1;o.push([x,y,v])});return o};
 let SVR=svDef(),SVM=svBuild(SVR);
 const setStyleRules=a=>{SVR=a===null||a===undefined?svDef():svFix(a);SVM=svBuild(SVR)};
 const getStyleRules=()=>SVR.map(r=>r.slice());
 const sBonus=(x,y)=>((SVM[x]||{})[y]||0)-((SVM[y]||{})[x]||0);
 /* Ventajas por formato (modo de batalla): a cada tipo le suma o resta puntos según el modo. Se pueden crear formatos nuevos (nombre + pesos de stats).
    Editable en el panel (config/cards → mf = {b:{tipo:[bonus por modo]}, c:[{n,w:{stat:%}}]}). Las ligas no usan formatos. */
 const MF_MAX=5,MF_NEW=8,NBASE=MODOS.length;
 const MW_DEF=MODOS.slice(0,NBASE).map(m=>{const o={};Object.keys(m[1]).forEach(k=>o[k]=Math.round(m[1][k]*100));return o});
 const mfDef=()=>({b:{'Poético':[-2,2,0,-2],'Métrico':[0,-2,0,0],'Punchliner':[2,0,0,2],'Disónantico':[0,0,0,2],'Teatral':[0,0,2,0],'Showman':[0,0,2,0],'Rapero':[2,0,-2,0]},c:[],w:{}});
 const mfPct=x=>{const w={};SK.forEach(k=>{const v=Math.max(0,Math.min(100,Math.round(+(x||{})[k])||0));if(v>0)w[k]=v});return Object.keys(w).length?w:null};
 const mfCus=c=>{const o=[],seen=new Set(MODOS.slice(0,NBASE).map(m=>m[0].toLowerCase()));(Array.isArray(c)?c:[]).slice(0,MF_NEW).forEach(x=>{if(!x||typeof x!=='object')return;const n=String(x.n||'').replace(/[<>"'&\\]/g,'').trim().slice(0,20);if(!n||seen.has(n.toLowerCase()))return;seen.add(n.toLowerCase());
   o.push({n,w:mfPct(x.w)||{flow:30,ski:25,sho:25,pun:20}})});return o};
 const mfFix=o=>{const r={b:{},c:[],w:{}};if(!o||typeof o!=='object')return r;const src=o.b!==undefined||o.c!==undefined||o.w!==undefined?o:{b:o,c:[]};r.c=mfCus(src.c);const nM=NBASE+r.c.length;
  if(src.w&&typeof src.w==='object')for(let i=0;i<NBASE;i++){const w=mfPct(src.w[i]);if(w&&JSON.stringify(w)!==JSON.stringify(MW_DEF[i]))r.w[i]=w}
  if(src.b&&typeof src.b==='object')Object.keys(src.b).slice(0,60).forEach(t=>{const a=src.b[t];if(!Array.isArray(a))return;const v=Array.from({length:nM},(_,i)=>{const x=Math.round(+a[i]*2)/2;return isFinite(x)?Math.max(-MF_MAX,Math.min(MF_MAX,x)):0});if(v.some(x=>x))r.b[String(t).slice(0,20)]=v});return r};
 let MFR=mfDef();
 const mfNorm=x=>{const t=SK.reduce((u,k)=>u+(x[k]||0),0)||1,w={};SK.forEach(k=>{if(x[k])w[k]=x[k]/t});return w};
 const setFormatRules=o=>{MFR=o===null||o===undefined?mfDef():mfFix(o);MODOS.length=NBASE;for(let i=0;i<NBASE;i++)MODOS[i][1]=mfNorm(MFR.w[i]||MW_DEF[i]);MFR.c.forEach(x=>MODOS.push([x.n,mfNorm(x.w)]))};
 const getFormatRules=()=>JSON.parse(JSON.stringify(MFR));
 const mfB=(t,m)=>((MFR.b[t]||[])[m])||0;
 const gauss=r=>{let u=0,v=0;while(!u)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
 const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const mk=(c,cpu)=>({id:c.id,n:c.n,p:c.p0||c.p,ov:cardOvr(c),tp:cardTipo(c),st:cardSt(c),r:c.r,cpu:!!cpu});
 /* Batalla con 3 jurados. Cada jurado da ptb a cada MC (los ptb de la batalla son la suma de los 3). Un jurado vota a un MC si le saca 2+ ptb;
    con 1 ptb o menos de diferencia vota réplica. Si algún MC suma 2 de 3 votos gana directo (3-0); si no, réplica: sin reparto de ptb y el marcador es 2-1 para quien gana la réplica. */
 const PSD={baja:2,media:3,alta:5},PRJ=.12;
 const PTB_LO=40,PTB_HI=120,PTBS=(PTB_HI-PTB_LO)/3/12,PTBF=v=>Math.round(PTB_LO/3+(v-2)*PTBS),PTB_JV=Math.round(2*PTBS);
 /* mode -1 = sin formato (ligas y «sin modos»): pesos generales fijos y sin ventajas por formato */
 const LIGA_W={flow:.3,ski:.25,sho:.25,pun:.2};
 function battle(a,b,mode,r,op){const w=mode<0?LIGA_W:MODOS[mode][1],ef=x=>SK.reduce((s,k,i)=>s+(w[k]||0)*x.st[i],0);
  const ea=ef(a)+(op.estilo?sBonus(a.tp,b.tp)+(op.fb&&mode>=0?mfB(a.tp,mode):0):0),eb=ef(b)+(op.estilo?sBonus(b.tp,a.tp)+(op.fb&&mode>=0?mfB(b.tp,mode):0):0),A=ALEA[op.alea||'media'][1],mu=e=>(24+(e-70)*.8)/3;
  const F=gauss(r)*A*.45,pA=1/(1+Math.exp(-(ea-eb+F)/A)),c0=(mu(ea)+mu(eb))/2;
  const jp=[0,1,2].map(()=>{const u=r(),v=u<PRJ?'r':(r()<pA?'a':'b');let d=v==='r'?Math.floor(r()*3)-1:2+Math.floor(Math.abs(gauss(r))*2.4);if(v==='b')d=-d;d=Math.max(-10,Math.min(10,d));
   const base=Math.round(c0+gauss(r)*.9);let pa=base+Math.ceil(d/2),pb=base-Math.floor(d/2);const lo=Math.min(pa,pb),hi=Math.max(pa,pb);if(lo<2){pa+=2-lo;pb+=2-lo}else if(hi>14){pa-=hi-14;pb-=hi-14}return [pa,pb]});
  /* PTB como si hubiera 3 jurados: los 12 puntos de recorrido de cada jurado se reparten entre 13 y 40 (totales entre 40 y 120); el azar actúa sobre el resultado, los puntos se derivan de él */
  jp.forEach(x=>{x[0]=PTBF(x[0]);x[1]=PTBF(x[1])});
  const fit=k=>{let t=jp.reduce((u,x)=>u+x[k],0),g=0;while((t<PTB_LO||t>PTB_HI)&&g++<300){const i=t<PTB_LO?jp.reduce((m,x,j)=>x[k]<jp[m][k]?j:m,0):jp.reduce((m,x,j)=>x[k]>jp[m][k]?j:m,0);jp[i][k]+=t<PTB_LO?1:-1;t+=t<PTB_LO?1:-1}};fit(0);fit(1);
  const pa=jp.reduce((t,x)=>t+x[0],0),pb=jp.reduce((t,x)=>t+x[1],0),jv=jp.map(x=>x[0]-x[1]>=PTB_JV?'a':x[1]-x[0]>=PTB_JV?'b':'r'),na=jv.filter(v=>v==='a').length,nb=jv.filter(v=>v==='b').length;
  let aw,rep=false;if(na>=2||nb>=2)aw=na>=2;else{rep=true;aw=(ea-eb)+gauss(r)*A>0}
  const qw=rep?2:3,ql=rep?1:0;
  /* visitas de la batalla: se revelan junto a los puntos */
  const W=aw?a:b,Lo=aw?b:a,vw=window.vlViews&&op.vir!=null?vlViews(a,b,op.vir,{rep,up:W.ov<=Lo.ov-6},gauss(r)):0;
  return {a:a.id,b:b.id,qa:aw?qw:ql,qb:aw?ql:qw,pa,pb,rep,jv,jp,m:Math.max(0,mode),vw}}
 function robin(P,r,op){const n=P.length,arr=P.map((_,i)=>i),J=[];
  for(let j=0;j<n-1;j++){const md=0,bt=[];for(let i=0;i<n/2;i++){const x=P[arr[i]],y=P[arr[n-1-i]];bt.push(battle(x,y,-1,r,op))}{const ov={};P.forEach(q=>ov[q.id]=q.ov);const av=b=>ov[b.a]+ov[b.b];bt.sort((u,v)=>av(u)-av(v)||(u.a<v.a?-1:1))}J.push({m:md,bat:bt});arr.splice(1,0,arr.pop())}
  return J}
 /* Clasificación: puntos -> enfrentamiento directo (mini-liga entre los empatados) -> PTB (puntos totales de batalla) */
 function tabla(P,J){const T={},H={};P.forEach(p=>{T[p.id]={p,pj:0,g:0,pts:0,pt:0,pc:0};H[p.id]={}});
  J.forEach(j=>j.bat.forEach(b=>{const A=T[b.a],B=T[b.b];A.pj++;B.pj++;A.pts+=b.qa;B.pts+=b.qb;A.pt+=b.pa;B.pt+=b.pb;A.pc+=b.pb;B.pc+=b.pa;if(b.qa>b.qb)A.g++;else B.g++;H[b.a][b.b]=(H[b.a][b.b]||0)+b.qa;H[b.b][b.a]=(H[b.b][b.a]||0)+b.qb}));
  const L=Object.values(T).sort((x,y)=>y.pts-x.pts),o=[];
  for(let i=0;i<L.length;){let j=i;while(j<L.length&&L[j].pts===L[i].pts)j++;const g=L.slice(i,j);
   if(g.length>1){g.forEach(x=>{x.h2h=g.reduce((s,y)=>s+(y===x?0:(H[x.p.id][y.p.id]||0)),0)});g.sort((x,y)=>y.h2h-x.h2h||y.pt-x.pt||y.p.ov-x.p.ov||x.p.n.localeCompare(y.p.n,'es'))}
   o.push(...g);i=j}
  return o}
 /* ids: cartas de Cajón Desastre; devuelve la simulación completa (determinista con la misma semilla) */
 function fmsSim(fmt,op,seed,ids,lgid){const NL=lgid&&window.nlgDef?nlgDef(lgid):null;op={alea:ALEA[op&&op.alea]?op.alea:'media',estilo:!op||op.estilo!==false,nopo:!!(op&&op.nopo),novis:!!(op&&op.novis),fb:!!(op&&op.fb),modes:op&&Array.isArray(op.modes)?op.modes.slice(0,4).map(x=>Math.max(-1,Math.min(MODOS.length-1,(+x)|0))):null};if(!FORMS[fmt])fmt='l10';
  const r=mul(seed>>>0),N=FORMS[fmt][1],mine=(ids||[]).map(id=>ALB.find(c=>c.id===id)).filter(Boolean);
  let sel=mine.map(c=>mk(c,0));if(sel.length>N)sel=sel.sort((a,b)=>b.ov-a.ov).slice(0,N);
  const used=new Set(sel.map(p=>p.id));let pool=shuf(ALBP.filter(c=>!used.has(c.id)),r);
  if(NL)pool=pool.filter(c=>!nlgForeign(NL,c))
  else while(sel.length<N&&pool.length){const c=pool.shift();sel.push(mk(c,1))}
  const vir=window.vlVir&&!op.novis?vlVir(sel):null;op.vir=vir?vir.v:null;
  const S0={fmt,op,seed,N,players:sel,vir,mine:mine.length,lg:NL?NL.i:null,lgn:NL?NL.n:null,sedes:NL&&window.nlgSedes?nlgSedes(NL.i,seed,10):null},byId={};sel.forEach(p=>byId[p.id]=p);
  if(fmt==='l10'){const J=robin(shuf(sel,r),r,op),T=tabla(sel,J),asp=pool.shift(),po8=asp?mk(asp,1):null;
   let po=null;if(T[7]&&po8&&!op.nopo){const md=0,b=battle(T[7].p,po8,-1,r,op);po={a:T[7].p,b:po8,res:b,ok:b.qa>b.qb}}
   return {...S0,J,T:[T],po,champ:T[0].p}}
  if(fmt==='l12'){const s=sel.slice().sort((a,b)=>b.ov-a.ov),A=[],B=[];[0,3,4,7,8,11].forEach(i=>A.push(s[i]));[1,2,5,6,9,10].forEach(i=>B.push(s[i]));
   const JA=robin(shuf(A,r),r,op),JB=robin(shuf(B,r),r,op),mods=JA.map(j=>j.m);JB.forEach((j,i)=>{j.m=mods[i];j.bat=j.bat.map(b=>({...b,m:mods[i]}))});
   const TA=tabla(A,JA),TB=tabla(B,JB),fin=battle(TA[0].p,TB[0].p,-1,r,op),ult=battle(TA[5].p,TB[5].p,-1,r,op);
   return {...S0,J:JA.map((j,i)=>({m:j.m,bat:j.bat.concat(JB[i].bat)})),T:[TA,TB],g:['Grupo A','Grupo B'],
    fin:{a:TA[0].p,b:TB[0].p,res:fin},ult:{a:TA[5].p,b:TB[5].p,res:ult},champ:fin.qa>fin.qb?TA[0].p:TB[0].p}}
  let cur=shuf(sel,r);const R=[],nm={16:['Octavos','Cuartos','Semifinales','Final'],8:['Cuartos','Semifinales','Final']}[N];
  nm.forEach((t,ri)=>{const md0=Math.floor(r()*MODOS.length),md=op.modes&&op.modes[ri]!=null?op.modes[ri]:md0,bat=[],nx=[];for(let i=0;i<cur.length;i+=2){const b=battle(cur[i],cur[i+1],md,r,op);bat.push(b);nx.push(b.qa>b.qb?cur[i]:cur[i+1])}R.push({t,m:md,bat});cur=nx});
  return {...S0,R,champ:cur[0]}}
 window.simPlayoff=(ida,idb,seed)=>{const ca=ALB.find(c=>c.id===ida),cb=ALB.find(c=>c.id===idb);if(!ca||!cb)return null;const a=mk(ca,0),b=mk(cb,0),res=battle(a,b,-1,mul(seed>>>0),{alea:S.simA||'media',estilo:S.simE!==false,vir:null});return {a,b,res,ok:res.qa>res.qb}};
 Object.assign(window,{fmsSim,SIM_FORMS:FORMS,setFormatRules,getFormatRules,MF_DEF:mfDef,MF_FIX:mfFix,MF_MAX,MF_NEW,FMT_BONUS:mfB,SIM_MODOS:()=>MODOS.map(m=>m[0]),MF_NBASE:NBASE,MF_WDEF:()=>MW_DEF.map(x=>({...x})),setStyleRules,getStyleRules,SV_DEF:svDef,STYLE_BONUS:sBonus,SV_MAX,SV_FIX:svFix,SIM_TABLA:tabla});

 /* ---------- Interfaz en Cajón Desastre ---------- */
 const lig=()=>{const own=albOwn(),d=S.lgSel&&!S.alView?nlgDef(S.lgSel):null;return ((d?(nlgLx()[d.i]||[]):(shopS().xi||[])).slice(0,10)).filter(id=>id&&own[id])};
 const ne=p=>`<span class="smn${p.cpu?' cpu':' mi'}">${albFlag(p.p)} <b>${esc2(p.n)}</b> <i>${p.ov}</i>${p.cpu?' 🤖':''}</span>`;
 const ZT=(n,f,i)=>f==='l10'?(i===0?['c','Campeón']:i===7?['p','Play Off']:i>=n-2?['d','Descenso']:['','']):(i===0?['c','Play Off Campeonato']:i===n-1?['d','Última oportunidad']:['','']);
 const mid=rs=>`<b>${rs.qa}-${rs.qb}<small>${rs.pa}-${rs.pb}${rs.rep?' · R':''}</small>${rs.vw?`<small class="vw">▶ ${fmtViews(rs.vw)}</small>`:''}</b>`;
 function simExpSp(s){const T=s.T[0];return {k:'simt',title:s.lgn||'Liga simulada',user:S.me&&S.me.u||'',champ:s.champ&&s.champ.n||'',po:s.po?{n:s.po.a.n,ok:!!s.po.ok}:null,
   rows:T.map((x,i)=>({n:x.p.n,p:x.p.p,ov:x.p.ov,cpu:x.p.cpu,pj:x.pj,g:x.g,pts:x.pts,pt:x.pt,z:ZT(T.length,'l10',i)[0]}))}}
 window.simExpSp=simExpSp;
 const _impDraw=impDraw;
 impDraw=async function(sp){if(!sp||sp.k!=='simt')return _impDraw.apply(this,arguments);
  const W=1080,P=48,RH=84,n=sp.rows.length,top=330,H=top+n*RH+(sp.po?60:0)+200,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2a2208');g.addColorStop(.5,'#12131c');g.addColorStop(1,'#0a0b12');x.fillStyle=g;x.fillRect(0,0,W,H);
  impTxt(x,(sp.title||'Liga simulada').toUpperCase(),W/2,112,W-P*2,84,900,'#FDE047','center',40);
  impTxt(x,(sp.user?'@'+sp.user+'  ·  ':'')+(sp.champ?'Campeón: '+sp.champ:'VotaFMS'),W/2,176,W-P*2,34,700,'rgba(255,255,255,.7)','center',22);
  const flgs=await Promise.all(sp.rows.map(r=>ALB_FLG[r.p]?impImg('img/flags/'+ALB_FLG[r.p]+'.svg'):null)),ZC={c:'#facc15',p:'#d946ef',d:'#ef4444'},CX={pj:620,g:700,pts:800,pt:930,ov:1030};
  const hy=top-32;[['MC',150,'left'],['MED',CX.ov,'right'],['PJ',CX.pj,'right'],['G',CX.g,'right'],['PTS',CX.pts,'right'],['PTB',CX.pt,'right']].forEach(([t,X,al])=>impTxt(x,t,X,hy,200,22,800,'rgba(255,255,255,.5)',al,14));
  sp.rows.forEach((r,i)=>{const Y=top+i*RH;impRR(x,P,Y,W-P*2,RH-8,16);x.fillStyle=i%2?'rgba(255,255,255,.04)':'rgba(255,255,255,.08)';x.fill();
   if(ZC[r.z]){x.save();impRR(x,P,Y,W-P*2,RH-8,16);x.clip();x.fillStyle=ZC[r.z];x.fillRect(P,Y,10,RH-8);x.restore()}
   impTxt(x,String(i+1),P+52,Y+RH/2+6,60,32,900,'#fff','center',18);
   if(flgs[i]){const fw=46,fh=31,fx=P+86,fy=Y+(RH-8-fh)/2;x.save();impRR(x,fx,fy,fw,fh,5);x.clip();x.drawImage(flgs[i],fx,fy,fw,fh);x.restore()}
   impTxt(x,(r.cpu?'🤖 ':'')+r.n,P+150,Y+RH/2+6,330,32,800,'#fff','left',18);
   impTxt(x,String(r.ov),CX.ov,Y+RH/2+5,80,28,700,'rgba(255,255,255,.6)','right',16);impTxt(x,String(r.pj),CX.pj,Y+RH/2+5,80,28,600,'rgba(255,255,255,.8)','right',16);impTxt(x,String(r.g),CX.g,Y+RH/2+5,80,28,600,'rgba(255,255,255,.8)','right',16);
   impTxt(x,String(r.pts),CX.pts,Y+RH/2+7,90,34,900,'#fff','right',18);impTxt(x,String(r.pt),CX.pt,Y+RH/2+5,110,28,600,'rgba(255,255,255,.8)','right',16)});
  let y=top+n*RH+34;
  if(sp.po){impTxt(x,'Play Off: '+sp.po.n+(sp.po.ok?' mantiene la categoría':' desciende'),W/2,y+12,W-P*2,28,700,'rgba(255,255,255,.7)','center',16);y+=50}
  [['c','Campeón'],['p','Play Off'],['d','Descenso']].forEach(([k,t],i)=>{const X=P+80+i*300;x.fillStyle=ZC[k];impRR(x,X,y,22,22,5);x.fill();impTxt(x,t,X+34,y+19,220,26,700,'rgba(255,255,255,.75)','left',16)});
  impTxt(x,'Desempate: puntos → enfrentamiento directo → PTB',W/2,y+66,W-P*2,24,600,'rgba(255,255,255,.45)','center',14);
  impTxt(x,'VotaFMS',W/2,H-34,W-P*2,30,700,'rgba(255,255,255,.45)','center',18);return cv};
 const legH=prov=>`<div class="mu smlg">${prov?'Colores provisionales: ':'Colores: '}<i class="zc"></i>Campeón <i class="zp"></i>Play Off <i class="zd"></i>Descenso · Desempate: puntos → enfrentamiento directo → PTB</div>`;
 const vwSum=bs=>bs.reduce((t,b)=>t+(b.vw||0),0);
 const vwLine=(bs,t)=>{const v=vwSum(bs);return v?`<div class="vwt">▶ ${t} <b>${fmtViews(v)}</b> visitas</div>`:''};
 function resH(s){if(!s)return '';s._x={};[s.po&&s.po.b,s.fin&&s.fin.b].forEach(p=>{if(p)s._x[p.id]=p});
  const pl=id=>s.players.find(p=>p.id===id)||s._x[id],line=(a,b,rs)=>`<div class="smb"><span class="${rs.qa>rs.qb?'w':''}">${ne(a)}</span>${mid(rs)}<span class="${rs.qb>rs.qa?'w':''}">${ne(b)}</span></div>`;
  let h=`<div class="smc"><div class="smcm">🏆 Campeón</div>${ne(s.champ)}</div>`;
  {const all=[...(s.J||[]).flatMap(j=>j.bat),s.po&&s.po.res,s.fin&&s.fin.res,s.ult&&s.ult.res,...(s.R||[]).flatMap(x=>x.bat)].filter(b=>b&&b.vw);
   if(all.length){const top=all.reduce((m,b)=>b.vw>m.vw?b:m,all[0]),A=pl(top.a),B=pl(top.b);
    h+=`<div class="vlr"><div><small>Viralidad</small><b>${s.vir?s.vir.v:'–'}<i>/100</i></b></div><div><small>Visitas totales</small><b>${fmtViews(vwSum(all))}</b></div><div class="vlt"><small>Batalla más vista</small><b>${A?esc2(A.n):''} vs ${B?esc2(B.n):''}</b><em>▶ ${fmtViews(top.vw)}</em></div></div>`}}
  if(s.pay&&!s.pay.busy&&s.pay.coins>0)h+=`<div class="vrp${s.pay.paid?'':' off'}">${s.pay.paid?`💰 <b>+${s.pay.coins}</b> monedas por las visitas de la liga`:`💰 Hoy ya has cobrado por esta liga (te habrían dado ${s.pay.coins}). Vuelve mañana.`}</div>`;
  if(s.fmt==='l10'&&s.T&&s.T[0])h+=`<div style="margin:0 0 10px">${impBtn(simExpSp(s),'Exportar tabla','btn s')}</div>`;
  if(s.T)h+=s.T.map((T,gi)=>`<div class="smt">${s.g?`<b>${s.g[gi]}</b>`:''}<table><tr><th>#</th><th>MC</th><th>PJ</th><th>G</th><th>Pts</th><th>PTB</th></tr>${T.map((x,i)=>{const z=ZT(T.length,s.fmt,i);return `<tr class="z${z[0]}"><td>${i+1}</td><td>${ne(x.p)}</td><td>${x.pj}</td><td>${x.g}</td><td><b>${x.pts}</b></td><td>${x.pt}</td></tr>`}).join('')}</table></div>${s.fmt==='l10'?legH(false):''}`).join('');
  if(s.po)h+=`<div class="smt"><b>Play Off (8º contra un aspirante)</b>${line(s.po.a,s.po.b,s.po.res)}<div class="mu" style="font-size:12px">${s.po.ok?s.po.a.n+' mantiene la categoría.':s.po.a.n+' desciende.'}</div></div>`;
  if(s.fin)h+=`<div class="smt"><b>Play Off Campeonato</b>${line(s.fin.a,s.fin.b,s.fin.res)}<b style="display:block;margin-top:8px">Última oportunidad</b>${line(s.ult.a,s.ult.b,s.ult.res)}<div class="mu" style="font-size:12px">Pierde: ${(s.ult.res.qa>s.ult.res.qb?s.ult.b:s.ult.a).n} (descenso).</div></div>`;
  if(s.J)h+=`<details class="smt"><summary><b>Jornadas</b></summary>${s.J.map((j,i)=>`<div class="smj"><em>Jornada ${i+1}${s.sedes&&s.sedes[i]?' · '+esc2(s.sedes[i]):''}</em>${j.bat.map(b=>line(pl(b.a),pl(b.b),b)).join('')}</div>`).join('')}</details>`;
  if(s.R)h+=s.R.map(x=>`<div class="smt"><b>${x.t}${x.m>=0?' · '+(MODOS[x.m]||MODOS[0])[0]:''}</b>${x.bat.map(b=>line(pl(b.a),pl(b.b),b)).join('')}</div>`).join('');
  return h}
 const lineF=(a,b,rs)=>`<div class="smb"><span class="${rs.qa>rs.qb?'w':''}">${ne(a)}</span>${mid(rs)}<span class="${rs.qb>rs.qa?'w':''}">${ne(b)}</span></div>`;
 const tblH=(T,zones,fmt,tit,mk)=>`<div class="smt">${tit?`<b>${tit}</b>`:''}<table><tr><th>#</th><th>MC</th><th>PJ</th><th>G</th><th>Pts</th><th>PTB</th></tr>${T.map((x,i)=>{const z=zones?ZT(T.length,fmt,i):['',''],q=mk&&mk.get?mk.get(x.p.id):null;return `<tr class="z${z[0]}${q?q==='ok'?' qo':q==='d'?' qd':q==='p'?' qp':' qq':''}"><td>${i+1}</td><td>${ne(x.p)}</td><td>${x.pj}</td><td>${x.g}</td><td><b>${x.pts}</b></td><td>${x.pt}</td></tr>`}).join('')}</table></div>`;
 /* Liga de 10 jornada a jornada: primero los cruces, luego los resultados (uno a uno o todos), y a la siguiente */
 function torH(s){s._x={};const pl=id=>s.players.find(p=>p.id===id)||s._x[id],nR=s.R.length,st=Math.max(0,Math.min(S.simJ||0,nR));
  if(st>=nR)return resH(s);
  const rd=s.R[st],bats=rd.bat,K=Math.max(0,Math.min(S.simK||0,bats.length)),done=K>=bats.length,title=rd.m>=0?`${rd.t} · ${(MODOS[rd.m]||MODOS[0])[0]}`:rd.t;
  const rows=bats.map((b,i)=>i<K?lineF(pl(b.a),pl(b.b),b):`<div class="smb fx"><span>${ne(pl(b.a))}</span><b>vs</b><span>${ne(pl(b.b))}</span></div>`).join('');
  const nxt=st+1>=nR?'🏆 Ver campeón y cuadro completo':`${s.R[st+1].t} ▶`;
  return `<div class="smt smcur"><div class="smprog"><i style="width:${Math.round((st+(done?1:K/bats.length))*100/nR)}%"></i></div><b>${title}</b>${rows}${K>0?vwLine(bats.slice(0,K),done?'Visitas de la ronda:':'Visitas hasta ahora:'):''}
   <div style="margin-top:10px">${done?`<button class="btn" style="margin:0" onclick="simNext()">${nxt}</button>`:`<div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1" onclick="simRev(1)">Ver ${K?'siguiente ':''}resultado</button><button class="btn s" style="margin:0;width:auto" onclick="simRev(99)">Todos</button></div>`}</div>
   <div style="text-align:center;margin-top:10px"><button class="smskip" onclick="simEnd()">Saltar al final</button></div></div>
  ${st>0?`<details class="smt" open><summary><b>Rondas anteriores</b></summary>${s.R.slice(0,st).map(x=>`<div class="smj"><em>${x.t}${x.m>=0?' · '+(MODOS[x.m]||MODOS[0])[0]:''}</em>${x.bat.map(b=>lineF(pl(b.a),pl(b.b),b)).join('')}</div>`).join('')}</details>`:''}`}
 function stepH(s){if(s.R&&!s.J)return torH(s);if(s.fmt!=='l10'||!s.J)return resH(s);
  s._x={};if(s.po)s._x[s.po.b.id]=s.po.b;
  const pl=id=>s.players.find(p=>p.id===id)||s._x[id],nJ=s.J.length,tot=nJ+(s.po?1:0),st=Math.max(0,Math.min(S.simJ||0,tot));
  if(st>=tot)return resH(s);
  const isPo=st>=nJ,bats=isPo?[s.po.res]:s.J[st].bat,K=Math.max(0,Math.min(S.simK||0,bats.length)),done=K>=bats.length;
  const sd=s.sedes&&s.sedes[st]?` · 📍 ${esc2(s.sedes[st])}`:'',title=isPo?'Play Off · el 8º contra un aspirante'+sd:`Jornada ${st+1} de ${nJ}`+sd;
  const rows=bats.map((b,i)=>i<K?lineF(pl(b.a),pl(b.b),b):`<div class="smb fx"><span>${ne(pl(b.a))}</span><b>vs</b><span>${ne(pl(b.b))}</span></div>`).join('');
  const nxt=st+1>=tot?'🏆 Ver clasificación final y campeón':(st+1===nJ&&s.po)?'Siguiente: Play Off ▶':`Jornada ${st+2} ▶`;
  const comp=isPo?nJ:(done?st+1:st),prev=Math.min(st,nJ);
  const live=!isPo&&K>0&&!done,JL=live?s.J.slice(0,st).concat([{bat:bats.slice(0,K)}]):s.J.slice(0,comp);
  return `<div class="smt smcur"><div class="smprog"><i style="width:${Math.round((st+(done?1:K/bats.length))*100/tot)}%"></i></div><b>${title}</b>${rows}${K>0?vwLine(bats.slice(0,K),done?'Visitas de la jornada:':'Visitas hasta ahora:'):''}
   <div style="margin-top:10px">${done?`<button class="btn" style="margin:0" onclick="simNext()">${nxt}</button>`:`<div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1" onclick="simRev(1)">Ver ${K?'siguiente ':''}resultado</button><button class="btn s" style="margin:0;width:auto" onclick="simRev(99)">Todos</button></div>`}</div>
   <div style="text-align:center;margin-top:10px"><button class="smskip" onclick="simEnd()">Saltar al final</button></div></div>
  ${comp>0||live?tblH(tabla(s.players,JL),true,'l10',live?`Clasificación en directo · jornada ${st+1} (${K}/${bats.length})`:`Clasificación tras la jornada ${comp}`)+legH(true):''}
  ${prev>0?`<details class="smt"><summary><b>Jornadas anteriores</b></summary>${s.J.slice(0,prev).map((j,i)=>`<div class="smj"><em>Jornada ${i+1}${s.sedes&&s.sedes[i]?' · '+esc2(s.sedes[i]):''}</em>${j.bat.map(b=>lineF(pl(b.a),pl(b.b),b)).join('')}</div>`).join('')}</details>`:''}`}
 /* ventana «i»: una página por tipo con su descripción y sus ventajas / desventajas de estilo */
 const TP_DESC={'Métrico':'Dominan la métrica y las multisilábicas, aunque a veces dicen cosas sinsentido.','Showman':'Carismáticos y rentables. Eso sí, venderían a su madre por un par de visitas.','Teatral':'Interpretan: personajes, voces y puesta en escena. Su psicólogo pensando que tenían esquizofrenia.','Poético':'Contenido y sensibilidad dignos de un tema. Parece que ensayen los minutos.','Rapero':'Sonido OG, muy naturales sobre cualquier base. Les importa poco ganar, solo vienen a rapear.','Disónantico':'QUE QUIERES QUE RIMEE??? CON TU PADRE HAGO ESGRIMA.','Punchliner':'Un remate por patrón. Sabes que ya vengo porque vengo ya sarasa.','Genio':'Salidos de una partida de trivial. Se quejan si no pillas una referencia a una película clásica libanesa.','Coherente':'No tienen ni una barra de relleno, aunque a veces pueden aburrir.','Completo':'Buenos en todo. O malos.'};
 window.svInfo=i=>{const T=TIPOS_ALL.slice(),n=T.length;if(!n)return;i=((i%n)+n)%n;const t=T[i],R_=SVR||[],adv=R_.filter(r=>r[0]===t),dis=R_.filter(r=>r[1]===t),f=(a,k,sg)=>a.length?a.map(r=>`<b>${esc2(r[k])}</b> <i>${sg}${r[2]}</i>`).join(' · '):'<span class="mu">Ninguna</span>';
  const w=(CFG.w[t]||{}),ws=Object.keys(w).sort((a,b)=>w[b]-w[a]).slice(0,3).map(k=>(SL[SK.indexOf(k)]||k)).join(' · ');
  let o=document.getElementById('svov');if(!o){o=document.createElement('div');o.id='svov';o.className='svov';o.onclick=e=>{if(e.target===o)o.remove()};document.body.appendChild(o)}
  o.innerHTML=`<div class="svbox"><button class="svx" onclick="document.getElementById('svov').remove()" aria-label="Cerrar">✕</button><div class="svh">Ventajas de estilo</div><div class="svt">${esc2(t)}</div><div class="svd">${esc2(TP_DESC[t]||'Tipo personalizado.')}</div>${ws?`<div class="svw">Pesa sobre todo: ${esc2(ws)}</div>`:''}<div class="svr ok"><span>Ventaja</span><div>${f(adv,1,'+')}</div></div><div class="svr no"><span>Desventaja</span><div>${f(dis,0,'−')}</div></div>${(()=>{const mf=(MFR.b[t]||[]),L=mf.map((v,k)=>v?`<b>${esc2(MODOS[k][0])}</b> <i>${v>0?'+':'−'}${Math.abs(v)}</i>`:'').filter(Boolean);return `<div class="svr"><span>Formatos</span><div>${L.length?L.join(' · '):'<span class="mu">Ninguno</span>'}</div></div>`})()}<div class="svn"><button onclick="svInfo(${i-1})" aria-label="Anterior">‹</button><span>${i+1} / ${n}</span><button onclick="svInfo(${i+1})" aria-label="Siguiente">›</button></div></div>`};
 window.simSet=(k,v)=>{if(k==='simF'&&v!=='l10')return;S[k]=v;S.simR=null;R()};
 /* ---- guardar / continuar simulación (en este dispositivo) ---- */
 const SVK=()=>'vfms_simsave_'+(S.me&&S.me.uid||'');
 const simTot=r=>r.J?r.J.length+(r.po?1:0):r.R.length;
 const simLoad=()=>{try{const o=JSON.parse(localStorage.getItem(SVK())||'null');return o&&o.r&&(o.r.J||o.r.R)&&o.j<simTot(o.r)&&!!o.r.J===(S.lgMode!=='torneo')?o:null}catch(e){return null}};
 const simSig=()=>(S.simJ||0)+'.'+(S.simK||0);
 window.simSave=()=>{if(!S.simR)return false;try{localStorage.setItem(SVK(),JSON.stringify({r:S.simR,j:S.simJ||0,k:S.simK||0,ts:Date.now()}));S.simSig=simSig();return true}catch(e){return false}};
 const simUnsaved=()=>!!S.simR&&(S.simJ||0)<simTot(S.simR)&&S.simSig!==simSig();
 const simClose=()=>{S.simOn=false;S.simR=null;S.simJ=0;S.simK=0;S.simSig=null};
 window.simExit=save=>{if(save===true){if(!simSave()){alert('No se pudo guardar la simulación en este dispositivo.');return}}else if(simUnsaved()&&!confirm('¿Salir sin guardar? Se perderá la simulación en curso.'))return;
  simClose();try{if(history.state&&history.state.vsim)history.back()}catch(_){}R();window.scrollTo(0,0)};
 window.simResume=()=>{const o=simLoad();if(!o)return;S.simR=o.r;S.simJ=o.j;S.simK=o.k;S.simSig=simSig();S.simFromSave=true;if(!S.simOn){S.simOn=true;try{history.pushState({vsim:1},'')}catch(_){}}R();window.scrollTo(0,0)};
 window.simDrop=()=>{try{localStorage.removeItem(SVK())}catch(e){}R()};
 window.simGo=()=>{if(!ADM())return;if(S.lgSel&&!S.alView&&lig().length<10){try{achFail('Completa las 10 cartas de la liga para simular.')}catch(e){}return}S.simSig=null;S.simFromSave=false;if(!S.simOn){S.simOn=true;try{history.pushState({vsim:1},'')}catch(_){}}const TOR=S.lgMode==='torneo'&&!S.lgSel;const QK=!S.lgSel||S.alView,NR=S.torF==='e16'?4:3,modes=TOR?(S.torM==='sin'?Array(NR).fill(-1):S.torM==='elegir'?Array.from({length:NR},(_,i)=>(S.torMs&&S.torMs[i])||0):null):null;S.simR=fmsSim(TOR?(S.torF==='e16'?'e16':'e8'):'l10',{alea:S.simA||'media',estilo:S.simE!==false,novis:QK,modes,fb:TOR,...(!TOR&&window.plgOpt&&S.lgSel&&!S.alView?plgOpt(S.lgSel):{})},Math.floor(Math.random()*4294967295),TOR?torIds():lig(),S.lgSel&&!S.alView?S.lgSel:null);if(!TOR)try{msTick('sim');if(S.simR.champ&&!S.simR.champ.cpu)msTick('win')}catch(_){}S.simJ=0;S.simK=0;if(!TOR)try{if(S.simR.vir)msMax('maxvir',S.simR.vir.v);if(S.simR.mine>=10)vlMissionTick(lig());if(S.simR.champ&&!S.simR.champ.cpu&&S.simR.vir&&S.simR.vir.v>=60)msTick('winvir')}catch(_){}R();window.scrollTo(0,0)};
 /* misión «visitas en una batalla»: cuenta el máximo de las batallas ya reveladas (en K) */
 const simViewTick=()=>{try{const s=S.simR;if(!s||!s.J)return;const tot=simTot(s),st=S.simJ||0;let b=[];
   if(st>=tot)b=s.J.flatMap(j=>j.bat).concat(s.po?[s.po.res]:[]);else{const isPo=st>=s.J.length,bs=isPo?[s.po.res]:s.J[st].bat;b=bs.slice(0,Math.min(S.simK||0,bs.length))}
   const m=Math.max(0,...b.map(x=>x.vw||0));if(m>=1000)msMax('maxview',Math.floor(m/1000))}catch(_){}};
 /* monedas por visitas: cada liga paga una vez al día según las visitas totales de su simulación (sube con la raíz de las visitas, tope 800) */
 window.vrCoins=v=>Math.max(0,Math.min(800,Math.round(25*Math.sqrt(Math.max(0,v)/1e5))));
 /* estadísticas para los logros de Cajón Desastre (se guardan en shop.st). Contadores: suman; máximos: se quedan con el mayor; winLgs: unión */
 const ST_SUM=['sims','wins','winsExt','winCom','relegLeg','poSaved','poDesc','vom','vomUp','lgSeasons','seasons','inter','interExt','vrCoins'],ST_MAX=['maxVir','maxView','maxTot'];
 window.lgStMerge=(a,b)=>{a=a||{};b=b||{};const o={...a};ST_SUM.forEach(k=>{if(b[k])o[k]=(+a[k]||0)+(+b[k])});ST_MAX.forEach(k=>{if(b[k]>(+a[k]||0))o[k]=b[k]});
  ['winLgs','champs'].forEach(k=>{if(Array.isArray(b[k])&&b[k].length)o[k]=[...new Set([...(Array.isArray(a[k])?a[k]:[]),...b[k]])]});return o};
 /* lo que cuenta una liga simulada para los logros */
 window.lgRec=s=>{if(!s||!s.T||!s.T[0])return null;const T=s.T[0],card=p=>p&&ALB.find(c=>c.id===p.id),ch=s.champ,cc=ch&&!ch.cpu?card(ch):null,NL=s.lg&&window.nlgDef?nlgDef(s.lg):null;
  const bats=(s.J||[]).flatMap(j=>j.bat).concat(s.po?[s.po.res]:[]),r={sims:1};
  if(cc){r.wins=1;r.champs=[cc.id];if(NL&&nlgForeign(NL,cc))r.winsExt=1;if(cc.r==='com')r.winCom=1;if(s.lg)r.winLgs=[s.lg]}
  r.relegLeg=T.filter((x,i)=>i>=T.length-2&&!x.p.cpu&&(x.p.r==='leg'||x.p.r==='his')).length;
  if(s.po&&!s.po.a.cpu){if(s.po.ok)r.poSaved=1;else r.poDesc=1}
  r.maxVir=s.vir?s.vir.v:0;r.maxView=Math.max(0,...bats.map(b=>b.vw||0));r.maxTot=bats.reduce((t,b)=>t+(b.vw||0),0);return r};
 window.vrPay=async(list,rec)=>{try{list.forEach(x=>msMax('maxtot',Math.floor(x.v/1e6)))}catch(_){}const s=shopS(),d=typeof dKey==='function'?dKey():new Date().toISOString().slice(0,10),done=s.vr&&s.vr.d===d&&Array.isArray(s.vr.l)?s.vr.l:[],res=[],pay=[];
  list.forEach(x=>{const c=vrCoins(x.v),al=done.includes(x.k)||pay.includes(x.k);res.push({k:x.k,v:x.v,coins:c,already:al,paid:false});if(!al&&c>0)pay.push(x.k)});
  if((!pay.length&&!rec)||!S.me||S.alView)return res;
  const sum=res.filter(r=>pay.includes(r.k)).reduce((t,r)=>t+r.coins,0),bal=coinBal();
  const nx={...s};if(pay.length){nx.bonus=Math.max(0,+(s.bonus)||0)+sum;nx.vr={d,l:[...done,...pay]}}
  if(rec)nx.st=lgStMerge(s.st,{...rec,vrCoins:sum});
  let ok=false;try{ok=await shopSave(nx,'No se pudieron guardar las monedas y los logros.')}catch(e){console.error('vrPay',e)}
  if(ok&&pay.length){res.forEach(r=>{if(pay.includes(r.k))r.paid=true});try{msTick('vrpaid',pay.length)}catch(_){}try{coinCount(bal,coinBal())}catch(e){}try{SFX.coin()}catch(e){}}
  return res};
 const vwAll=s=>(s.J||[]).flatMap(j=>j.bat).concat(s.po?[s.po.res]:[]).reduce((t,b)=>t+(b.vw||0),0);
 const simPayCheck=()=>{const s=S.simR;if(!s||!s.J||s.pay||(S.simJ||0)<simTot(s))return;s.pay={busy:1};const k=s.lg||'rapida',v=vwAll(s);vrPay([{k,v}],lgRec(s)).then(r=>{if(S.simR===s){s.pay=r[0];R()}})};
 window.simRev=n=>{S.simK=(S.simK||0)+n;simViewTick();R()};
 window.simNext=()=>{S.simJ=(S.simJ||0)+1;simPayCheck();if(S.simFromSave&&S.simR&&S.simJ>=simTot(S.simR)){try{localStorage.removeItem(SVK())}catch(e){}S.simFromSave=false}S.simK=0;R();setTimeout(()=>{const e=document.querySelector('.smw h3');if(e)e.scrollIntoView({block:'start'})},40)};
 window.simEnd=()=>{S.simJ=999;simViewTick();simPayCheck();if(S.simFromSave){try{localStorage.removeItem(SVK())}catch(e){}S.simFromSave=false}S.simK=0;R()};
 /* Torneo Rápido: entra quien tú elijas (shop.tor = ids). Si faltan para 8 o 16, se completan con cartas al azar (🤖) */
 const torN=()=>S.torF==='e16'?16:8;
 const torSel=()=>{if(!S.torSel)S.torSel=(Array.isArray(shopS().tor)?shopS().tor:[]).slice(0,16);const own=albOwn();return S.torSel.filter(id=>own[id]>0&&ALB.some(c=>c.id===id))};
 const torIds=()=>torSel().slice(0,torN());
 window.torOpen=()=>{S.torSel=torSel();S.torPk=true;S.torQ='';R()};
 window.torTog=id=>{const a=torSel(),i=a.indexOf(id);if(i>=0)a.splice(i,1);else if(a.length<torN())a.push(id);else return;S.torSel=a;S.simR=null;R();const e=document.getElementById('torq');if(e){e.focus();try{e.setSelectionRange(e.value.length,e.value.length)}catch(_){}}};
 window.torQ=v=>{S.torQ=v;const e=document.getElementById('torlist');if(e)e.innerHTML=torRows()};
 window.torBest=()=>{const own=albOwn();S.torSel=ALBP.filter(c=>own[c.id]>0).sort((a,b)=>cardOvr(b)-cardOvr(a)).slice(0,torN()).map(c=>c.id);S.simR=null;R()};
 window.torClear=()=>{S.torSel=[];S.simR=null;R()};
 window.torClose=async()=>{S.torPk=false;const a=torSel().slice(0,16);R();const sh=shopS();if(JSON.stringify(sh.tor||[])!==JSON.stringify(a)){try{await shopSave({...sh,tor:a},'No se pudo guardar tu selección del torneo.')}catch(e){console.error('tor',e)}}};
 const torRows=()=>{const own=albOwn(),sel=torSel(),nrm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),q=nrm(S.torQ).trim();
  const l=ALBP.filter(c=>own[c.id]>0&&(!q||nrm(c.n).includes(q))).sort((a,b)=>cardOvr(b)-cardOvr(a)||a.n.localeCompare(b.n,'es')).slice(0,80);
  return l.length?`<div class="algr c3">${l.map(c=>{const on=sel.includes(c.id);return `<div class="alw" onclick="torTog('${c.id}')" style="cursor:pointer;position:relative;${on?'outline:3px solid #b9871f;border-radius:12px':''}">${albCard(c,0)}${on?'<span style="position:absolute;top:4px;right:6px;background:#b9871f;color:#fff;border-radius:50%;width:22px;height:22px;display:grid;place-items:center;font-size:13px">✔</span>':''}<div class="mu" style="text-align:center;font-size:12px">${cardOvr(c)}</div></div>`}).join('')}</div>`:'<div class="mu">No hay cartas.</div>'};
 const torPickH=()=>{const n=torN(),sel=torSel();return `<div class="ov" onclick="torClose()"><div class="sh" onclick="event.stopPropagation()" role="dialog" aria-label="Elegir participantes"><b style="font-size:18px">Participantes · ${Math.min(sel.length,n)}/${n}</b><div class="row" style="gap:8px;margin:8px 0"><button class="btn s sm" style="margin:0;flex:1" onclick="torBest()">Mis mejores ${n}</button><button class="btn s sm" style="margin:0;flex:1" onclick="torClear()">Vaciar</button></div><input class="alq" id="torq" placeholder="Buscar carta…" value="${esc2(S.torQ||'')}" oninput="torQ(this.value)"><div id="torlist" style="max-height:52vh;overflow:auto;margin-top:8px">${torRows()}</div><button class="btn" style="margin-top:10px" onclick="torClose()">Listo</button></div></div>`};
 function simH(){const ids=lig(),cs=ids.map(id=>ALB.find(c=>c.id===id)).filter(Boolean),av=cs.length?Math.round(cs.reduce((a,c)=>a+cardOvr(c),0)/cs.length):0,a=ALEA[S.simA]?S.simA:'media',ch=(k,v,t,on)=>`<button class="${on?'on':''}" onclick="simSet('${k}','${v}')">${t}</button>`;
  const TO=S.lgMode==='torneo'&&!S.lgSel,tf=S.torF==='e16'?'e16':'e8',nT=tf==='e16'?16:8;const NM=nT===16?['Octavos','Cuartos','Semifinales','Final']:['Cuartos','Semifinales','Final'],tm=S.torM==='sin'||S.torM==='elegir'?S.torM:'azar';
  const tcs=TO?torIds().map(id=>ALB.find(c=>c.id===id)).filter(Boolean):[],tav=tcs.length?Math.round(tcs.reduce((x,c)=>x+cardOvr(c),0)/tcs.length):0;
  if(TO)return `<div class="smw"><h3>🏆 Simular un torneo</h3><div class="mu" style="font-size:12.5px">Entra quien tú elijas: <b>${tcs.length}/${nT}</b> participantes${tcs.length?` · media <b>${tav}</b>`:''}. Si faltan, se completan con cartas al azar (🤖). Eliminatoria directa: cada ronda tiene su modo de batalla y gana el que mejor encaja, con un punto de azar.</div>
  <div class="smt" style="margin:8px 0">${tcs.length?tcs.map(c=>`<span class="smn mi" style="display:inline-block;margin:2px 6px 2px 0">${albFlag(c.p0||c.p)} <b>${esc2(c.n)}</b> <i>${cardOvr(c)}</i></span>`).join(''):'<div class="mu" style="font-size:12.5px">Aún no has elegido participantes.</div>'}<button class="btn s sm" style="margin:8px 0 0" onclick="torOpen()">🧑‍🎤 Elegir participantes</button></div>${S.torPk?torPickH():''}
  <div class="albar" style="flex-wrap:wrap"><span>Formato</span>${ch('torF','e8','Cuartos (8)',tf==='e8')}${ch('torF','e16','Octavos (16)',tf==='e16')}</div>
  <div class="albar" style="flex-wrap:wrap"><span>Modos de batalla</span>${ch('torM','azar','Al azar',tm==='azar')}${ch('torM','sin','Sin modos',tm==='sin')}${ch('torM','elegir','Elegir',tm==='elegir')}</div>
  <div class="mu" style="font-size:12px;margin:-2px 2px 8px">${tm==='azar'?'Cada ronda sale con un modo distinto al azar.':tm==='sin'?'Todas las rondas sin formato (sin ventajas de tipo por formato, como en las ligas).':'Elige el modo de cada ronda.'} Cada modo favorece a unos tipos de MC (con «Ventaja de estilo» activada).</div>
  ${tm==='elegir'?NM.map((r,i)=>`<div class="albar" style="flex-wrap:wrap"><span>${r}</span>${SIM_MODOS().map((m,k)=>`<button class="${((S.torMs&&S.torMs[i])||0)===k?'on':''}" onclick="S.torMs=(S.torMs||[]).slice();S.torMs[${i}]=${k};S.simR=null;R()">${m}</button>`).join('')}</div>`).join(''):''}
  <div class="albar"><span>Azar</span>${Object.keys(ALEA).map(k=>ch('simA',k,ALEA[k][0],a===k)).join('')}<button class="${S.simE===false?'':'on'}" style="margin-left:auto" onclick="S.simE=${S.simE===false};S.simR=null;R()">Ventaja de estilo</button><button class="svi" aria-label="Información sobre las ventajas de estilo" onclick="svInfo(0)">i</button></div>
  ${(()=>{const o=simLoad();if(!o)return '';return `<div class="smt" style="margin-top:10px"><b>💾 Torneo guardado</b><div class="mu" style="font-size:12px;margin:2px 0 8px">${o.r.R[Math.min(o.j,o.r.R.length-1)].t} · ${new Date(o.ts).toLocaleString('es-ES',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</div><div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1" onclick="simResume()">▶️ Continuar</button><button class="btn s" style="margin:0;width:auto" onclick="simDrop()">Descartar</button></div></div>`})()}<button class="btn" style="margin-top:10px" onclick="simGo()">▶️ Simular torneo</button></div>`;
  return `<div class="smw"><h3>🏟️ Simular una FMS</h3><div class="mu" style="font-size:12.5px">${cs.length?`Tu liga: ${cs.length} cartas · media <b>${av}</b>.`:'Aún no has elegido cartas.'} ${S.lgSel&&!S.alView?(cs.length<10?`Necesitas las 10 cartas de la liga para simular (te faltan ${10-cs.length}).`:'La liga la formas tú con tus 10 cartas.'):'Si faltan para los 10, se completa con cartas al azar (🤖).'} Gana el que mejor encaja con el modo de cada batalla, con un punto de azar.</div>
  <div class="albar" style="flex-wrap:wrap"><span>Formato</span><button class="on">Liga de 10</button>${['Formato 2023 (12)'].map(t=>`<button disabled class="fut" title="Próxima actualización">${t} · 🚧 próximamente</button>`).join('')}</div>
  <div class="albar"><span>Azar</span>${Object.keys(ALEA).map(k=>ch('simA',k,ALEA[k][0],a===k)).join('')}<button class="${S.simE===false?'':'on'}" style="margin-left:auto" onclick="S.simE=${S.simE===false};S.simR=null;R()">Ventaja de estilo</button><button class="svi" aria-label="Información sobre las ventajas de estilo" onclick="svInfo(0)">i</button></div>
  ${(()=>{const o=simLoad();if(!o)return '';const t=simTot(o.r),jn=o.j>=o.r.J.length?'Play Off':`Jornada ${o.j+1} de ${o.r.J.length}`;return `<div class="smt" style="margin-top:10px"><b>💾 Simulación guardada</b><div class="mu" style="font-size:12px;margin:2px 0 8px">${jn} · ${new Date(o.ts).toLocaleString('es-ES',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</div><div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1" onclick="simResume()">▶️ Continuar</button><button class="btn s" style="margin:0;width:auto" onclick="simDrop()">Descartar</button></div></div>`})()}<button class="btn${S.lgSel&&!S.alView&&cs.length<10?' no':''}" style="margin-top:10px" onclick="simGo()">▶️ Simular</button></div>`}
 window.addEventListener('popstate',()=>{if(!S.simOn)return;if(simUnsaved()){try{history.pushState({vsim:1},'')}catch(_){}if(!confirm('¿Salir sin guardar? Se perderá la simulación en curso.'))return;simClose();R();return}simClose();R()});
 function simPantalla(){return `<div class="smw"><div class="row" style="gap:8px;margin-bottom:8px"><button class="btn s sm" style="margin:0" onclick="simExit()">← Volver a Cajón Desastre</button>${(S.simJ||0)<simTot(S.simR)?`<button class="btn sm" style="margin:0" onclick="simExit(true)">💾 Guardar y salir</button>`:''}</div><h3>${S.simR&&S.simR.R&&!S.simR.J?'🏆 Torneo en curso':'🏟️ Simulación en curso'}${S.simR&&S.simR.lgn?' · '+esc2(S.simR.lgn):''}</h3><div class="mu" style="font-size:12px;margin-bottom:8px">Tu Line Up queda bloqueado hasta que vuelvas atrás.</div>${stepH(S.simR)}<button class="btn s" style="margin-top:12px" onclick="simGo()">🔁 Repetir simulación</button></div>`}
 const _av=window.albumV;
 window.albumV=function(){let h=_av.apply(this,arguments);const T=S.alT||'cartas';
  if(!ADM())return h;
  if(T==='cartas'&&typeof h==='string')h=h.replace('<div class="albar">','<div class="mu" style="margin:0 2px 6px;font-size:12px">💡 Toca una carta para verla en grande y girarla.</div><div class="albar">');
  if(T==='cartas'&&typeof h==='string')h+=zoomH();
  return h};
 const _lv=window.ligaV;
 window.ligaV=function(){if(S.simOn&&S.simR&&S.me&&!S.alView)return simPantalla();S.simOn=false;if(S.lgMode==='torneo'&&!S.lgSel&&ADM()&&S.me&&!S.alView)return '<h1 class="pg"></h1>'+simH();let h=_lv.apply(this,arguments);if(ADM()&&!S.alView&&S.me&&typeof h==='string'&&h.indexOf('class="pg"')>=0)h+=simH();return h};
 Object.assign(window,{SIM_VW:vwAll,SIM_CORE:{battle,mul,shuf,MODOS,tabla},SIM_UI:{ne,lineF,tblH,vwLine,vwSum,legH,mid}});
 try{VIEW.album=albumV;VIEW.liga=ligaV}catch(e){}
})();
