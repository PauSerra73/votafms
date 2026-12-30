/* ===== 0.22.0 · Stats, media y tipo de MC por cromo + simulador de FMS en Mi Liga =====
   - 6 stats por cromo (Flow, Ingenio, Skills, Show, Contenido, Punchline). Por defecto salen de la rareza con una
     variación fija por cromo (siempre las mismas); el admin puede fijarlas a mano (c.st) desde el editor de cromos.
   - Media (como en el FIFA, sin contar la stat más baja) en la esquina del cromo; las stats y el tipo de MC, al tocar la carta (reverso).
   - Tipo de MC: se calcula de qué stats destacan; el admin puede forzarlo (c.tp).
   - Mi Liga: simulación de una FMS (liga de 10, formato 2023 de 12 en 2 grupos, o eliminatoria) según las stats,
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
 const ADM=()=>{try{return typeof isAdmin==='function'&&!!isAdmin()}catch(e){return false}};
 window.statsVisible=ADM;
 /* ---------- Cromo: media delante, stats detrás ---------- */
 const esc2=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 const _ac=albCard;
 albCard=function(c,n,o){const h=_ac.apply(this,arguments);if(!ADM()||(o&&o.locked))return h;const i=h.indexOf('<div class="alk-bar">');if(i<0)return h;
  const s=cardSt(c),ov=cardOvr(c),tp=cardTipo(c);
  const front=`<span class="alk-ov"><b>${ov}</b><i>${TAB[tp]||String(tp).slice(0,3).toUpperCase()}</i></span>`;
  const back=`<div class="alk-back"><b class="alk-bn">${esc2(c.n)}</b><em>${tp}</em><div class="alk-bs">${SL.map((l,k)=>`<span>${l}</span><u><i style="width:${s[k]}%"></i></u><b>${s[k]}</b>`).join('')}</div><div class="alk-bo">MEDIA <b>${ov}</b></div></div>`;
  return h.slice(0,i)+front+back+h.slice(i)};
 document.addEventListener('click',e=>{const k=e.target&&e.target.closest&&e.target.closest('#algrid .alk');if(k&&ADM()&&!k.classList.contains('lock'))k.classList.toggle('flip')});

 /* ---------- Simulador ---------- */
 const FORMS={l10:['Liga de 10',10],l12:['Formato 2023 (2 grupos de 6)',12],e8:['Eliminatoria de 8',8],e16:['Eliminatoria de 16',16]};
 const MODOS=[['Libre',{flow:.3,ski:.25,sho:.25,pun:.2}],['Temática',{con:.35,ing:.3,pun:.25,flow:.1}],['Sangre',{pun:.4,ing:.3,sho:.2,flow:.1}],
  ['Personajes',{sho:.35,ing:.3,con:.2,pun:.15}],['Objetos',{ing:.4,ski:.2,pun:.2,flow:.2}]];
 const ALEA={baja:['Baja',5],media:['Media',9],alta:['Alta',16]};
 const GRP={'Métrico':0,'Disónantico':0,'Rapero':0,'Showman':1,'Teatral':1,'Poético':2,'Punchliner':2};
 const beats=(a,b)=>GRP[a]!==undefined&&GRP[b]!==undefined&&(GRP[a]+1)%3===GRP[b];
 const gauss=r=>{let u=0,v=0;while(!u)u=r();v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
 const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const mk=(c,cpu)=>({id:c.id,n:c.n,p:c.p0||c.p,ov:cardOvr(c),tp:cardTipo(c),st:cardSt(c),cpu:!!cpu});
 function battle(a,b,mode,r,op){const w=MODOS[mode][1],sd=ALEA[op.alea][1],ef=x=>SK.reduce((s,k,i)=>s+(w[k]||0)*x.st[i],0);
  const ea=ef(a)+(op.estilo?(beats(a.tp,b.tp)?2:beats(b.tp,a.tp)?-2:0):0),eb=ef(b)+(op.estilo?(beats(b.tp,a.tp)?2:beats(a.tp,b.tp)?-2:0):0),fa=gauss(r)*sd*.5,fb=gauss(r)*sd*.5;
  let qa=0,qb=0,pa=0,pb=0;for(let j=0;j<3;j++){const sa=ea+fa+gauss(r)*sd,sb=eb+fb+gauss(r)*sd;pa+=Math.max(0,Math.round(sa/10));pb+=Math.max(0,Math.round(sb/10));if(sa>sb)qa++;else qb++}
  return {a:a.id,b:b.id,qa,qb,pa,pb,m:mode}}
 function robin(P,r,op){const n=P.length,arr=P.map((_,i)=>i),J=[];
  for(let j=0;j<n-1;j++){const md=Math.floor(r()*MODOS.length),bt=[];for(let i=0;i<n/2;i++){const x=P[arr[i]],y=P[arr[n-1-i]];bt.push(battle(x,y,md,r,op))}J.push({m:md,bat:bt});arr.splice(1,0,arr.pop())}
  return J}
 function tabla(P,J){const T={};P.forEach(p=>T[p.id]={p,pj:0,g:0,pts:0,pt:0,pc:0});
  J.forEach(j=>j.bat.forEach(b=>{const A=T[b.a],B=T[b.b];A.pj++;B.pj++;A.pts+=b.qa;B.pts+=b.qb;A.pt+=b.pa;B.pt+=b.pb;A.pc+=b.pb;B.pc+=b.pa;if(b.qa>b.qb)A.g++;else B.g++}));
  return Object.values(T).sort((x,y)=>y.pts-x.pts||y.g-x.g||(y.pt-y.pc)-(x.pt-x.pc)||y.p.ov-x.p.ov||x.p.n.localeCompare(y.p.n,'es'))}
 /* ids: cartas de Mi Liga; devuelve la simulación completa (determinista con la misma semilla) */
 function fmsSim(fmt,op,seed,ids){op={alea:ALEA[op&&op.alea]?op.alea:'media',estilo:!op||op.estilo!==false};if(!FORMS[fmt])fmt='l10';
  const r=mul(seed>>>0),N=FORMS[fmt][1],mine=(ids||[]).map(id=>ALB.find(c=>c.id===id)).filter(Boolean);
  let sel=mine.map(c=>mk(c,0));if(sel.length>N)sel=sel.sort((a,b)=>b.ov-a.ov).slice(0,N);
  const used=new Set(sel.map(p=>p.id)),pool=shuf(ALBP.filter(c=>!used.has(c.id)),r);
  while(sel.length<N&&pool.length){const c=pool.shift();sel.push(mk(c,1))}
  const S0={fmt,op,seed,N,players:sel,mine:mine.length},byId={};sel.forEach(p=>byId[p.id]=p);
  if(fmt==='l10'){const J=robin(shuf(sel,r),r,op),T=tabla(sel,J),asp=pool.shift(),po8=asp?mk(asp,1):null;
   let po=null;if(T[7]&&po8){const md=Math.floor(r()*MODOS.length),b=battle(T[7].p,po8,md,r,op);po={a:T[7].p,b:po8,res:b,ok:b.qa>b.qb}}
   return {...S0,J,T:[T],po,champ:T[0].p}}
  if(fmt==='l12'){const s=sel.slice().sort((a,b)=>b.ov-a.ov),A=[],B=[];[0,3,4,7,8,11].forEach(i=>A.push(s[i]));[1,2,5,6,9,10].forEach(i=>B.push(s[i]));
   const JA=robin(shuf(A,r),r,op),JB=robin(shuf(B,r),r,op),mods=JA.map(j=>j.m);JB.forEach((j,i)=>{j.m=mods[i];j.bat=j.bat.map(b=>({...b,m:mods[i]}))});
   const TA=tabla(A,JA),TB=tabla(B,JB),fin=battle(TA[0].p,TB[0].p,Math.floor(r()*MODOS.length),r,op),ult=battle(TA[5].p,TB[5].p,Math.floor(r()*MODOS.length),r,op);
   return {...S0,J:JA.map((j,i)=>({m:j.m,bat:j.bat.concat(JB[i].bat)})),T:[TA,TB],g:['Grupo A','Grupo B'],
    fin:{a:TA[0].p,b:TB[0].p,res:fin},ult:{a:TA[5].p,b:TB[5].p,res:ult},champ:fin.qa>fin.qb?TA[0].p:TB[0].p}}
  let cur=shuf(sel,r);const R=[],nm={16:['Octavos','Cuartos','Semifinales','Final'],8:['Cuartos','Semifinales','Final']}[N];
  nm.forEach(t=>{const md=Math.floor(r()*MODOS.length),bat=[],nx=[];for(let i=0;i<cur.length;i+=2){const b=battle(cur[i],cur[i+1],md,r,op);bat.push(b);nx.push(b.qa>b.qb?cur[i]:cur[i+1])}R.push({t,m:md,bat});cur=nx});
  return {...S0,R,champ:cur[0]}}
 Object.assign(window,{fmsSim,SIM_FORMS:FORMS});

 /* ---------- Interfaz en Mi Liga ---------- */
 const lig=()=>{const own=albOwn();return ((shopS().xi||[]).slice(0,10)).filter(id=>id&&own[id])};
 const ne=p=>`<span class="smn${p.cpu?' cpu':' mi'}">${albFlag(p.p)} <b>${esc2(p.n)}</b> <i>${p.ov}</i>${p.cpu?' 🤖':''}</span>`;
 const ZT=(n,f,i)=>f==='l10'?(i===0?['c','Campeón']:i===7?['p','Play Off']:i>=n-2?['d','Descenso']:['','']):(i===0?['c','Play Off Campeonato']:i===n-1?['d','Última oportunidad']:['','']);
 function resH(s){if(!s)return '';s._x={};[s.po&&s.po.b,s.fin&&s.fin.b].forEach(p=>{if(p)s._x[p.id]=p});
  const pl=id=>s.players.find(p=>p.id===id)||s._x[id],line=(a,b,rs)=>`<div class="smb"><span class="${rs.qa>rs.qb?'w':''}">${ne(a)}</span><b>${rs.qa}-${rs.qb}</b><span class="${rs.qb>rs.qa?'w':''}">${ne(b)}</span></div>`;
  let h=`<div class="smc"><div class="smcm">🏆 Campeón</div>${ne(s.champ)}</div>`;
  if(s.T)h+=s.T.map((T,gi)=>`<div class="smt">${s.g?`<b>${s.g[gi]}</b>`:''}<table><tr><th>#</th><th>MC</th><th>PJ</th><th>G</th><th>Pts</th><th>PTB</th></tr>${T.map((x,i)=>{const z=ZT(T.length,s.fmt,i);return `<tr class="z${z[0]}"><td>${i+1}</td><td>${ne(x.p)}${z[1]?`<small>${z[1]}</small>`:''}</td><td>${x.pj}</td><td>${x.g}</td><td><b>${x.pts}</b></td><td>${x.pt}</td></tr>`}).join('')}</table></div>`).join('');
  if(s.po)h+=`<div class="smt"><b>Play Off (8º contra un aspirante)</b>${line(s.po.a,s.po.b,s.po.res)}<div class="mu" style="font-size:12px">${s.po.ok?s.po.a.n+' mantiene la categoría.':s.po.a.n+' desciende.'}</div></div>`;
  if(s.fin)h+=`<div class="smt"><b>Play Off Campeonato</b>${line(s.fin.a,s.fin.b,s.fin.res)}<b style="display:block;margin-top:8px">Última oportunidad</b>${line(s.ult.a,s.ult.b,s.ult.res)}<div class="mu" style="font-size:12px">Pierde: ${(s.ult.res.qa>s.ult.res.qb?s.ult.b:s.ult.a).n} (descenso).</div></div>`;
  if(s.J)h+=`<details class="smt"><summary><b>Jornadas</b></summary>${s.J.map((j,i)=>`<div class="smj"><em>Jornada ${i+1} · ${MODOS[j.m][0]}</em>${j.bat.map(b=>line(pl(b.a),pl(b.b),b)).join('')}</div>`).join('')}</details>`;
  if(s.R)h+=s.R.map(x=>`<div class="smt"><b>${x.t} · ${MODOS[x.m][0]}</b>${x.bat.map(b=>line(pl(b.a),pl(b.b),b)).join('')}</div>`).join('');
  return h}
 window.simSet=(k,v)=>{S[k]=v;S.simR=null;R()};
 window.simGo=()=>{if(!ADM())return;S.simR=fmsSim(S.simF||'l10',{alea:S.simA||'media',estilo:S.simE!==false},Math.floor(Math.random()*4294967295),lig());R()};
 function simH(){const ids=lig(),cs=ids.map(id=>ALB.find(c=>c.id===id)).filter(Boolean),av=cs.length?Math.round(cs.reduce((a,c)=>a+cardOvr(c),0)/cs.length):0,f=FORMS[S.simF]?S.simF:'l10',a=ALEA[S.simA]?S.simA:'media',ch=(k,v,t,on)=>`<button class="${on?'on':''}" onclick="simSet('${k}','${v}')">${t}</button>`;
  return `<div class="smw"><h3>🏟️ Simular una FMS</h3><div class="mu" style="font-size:12.5px">${cs.length?`Tu liga: ${cs.length} cartas · media <b>${av}</b>.`:'Aún no has elegido cartas.'} Si faltan para el formato, se completa con cartas al azar (🤖). Gana el que mejor encaja con el modo de cada batalla, con un punto de azar.</div>
  <div class="albar" style="flex-wrap:wrap"><span>Formato</span>${Object.keys(FORMS).map(k=>ch('simF',k,FORMS[k][0],f===k)).join('')}</div>
  <div class="albar"><span>Azar</span>${Object.keys(ALEA).map(k=>ch('simA',k,ALEA[k][0],a===k)).join('')}<button class="${S.simE===false?'':'on'}" style="margin-left:auto" onclick="S.simE=${S.simE===false};S.simR=null;R()">Ventaja de estilo</button></div>
  <button class="btn" onclick="simGo()">${S.simR?'🔁 Repetir simulación':'▶️ Simular'}</button>${resH(S.simR)}</div>`}
 const _av=window.albumV;
 window.albumV=function(){let h=_av.apply(this,arguments);const T=S.alT||'cartas';
  if(!ADM())return h;
  if(T==='xi'&&!S.alView)h+=simH();
  else if(T==='cartas'&&typeof h==='string')h=h.replace('<div class="albar">','<div class="mu" style="margin:0 2px 6px;font-size:12px">💡 Toca una carta para ver sus stats.</div><div class="albar">');
  return h};
 try{VIEW.album=albumV}catch(e){}
})();
