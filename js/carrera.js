/* VotaFMS · Modo Carrera (primerísima versión · solo admin mientras se prueba)
   - Empiezas con una carta común (la que quieras) y creces como freestyler compitiendo en torneos.
   - El año tiene 12 periodos; en cada uno haces UNA cosa: jugar una fase de torneo que te toque, una exhibición (si te invitan) o descansar.
   - Cada torneo tiene tres fases (Regional → Nacional → Internacional), eliminatoria de 16 con rivales reales del álbum (desbloqueados o no).
     El nivel de los rivales es ABSOLUTO (lo fija la competición y la fase). Si tu carta ya está muy por encima, ganas menos (puntos decrecientes).
     Regional → Nacional: según la competición sirve llegar a semifinales («podio») o solo ganar. Nacional → Internacional: solo ganando.
   - Recompensas: puntos de estilo (PE, suben stats), Fama y puntos de ranking del año (multiplicados por el prestigio de la competición).
   - Red Bull pide Fama mínima. FU Monster es una exhibición por invitación (probabilidad según Fama): una batalla, sin ganador, da Fama.
   - Guardado en shop.car (una sola partida). Pendiente: polémica, ascenso a FMS, cambio de tipo, ranking con bots, editor de admin. */
(function(){
 const E=s=>esc(s),C=()=>window.SIM_CORE,U=()=>window.SIM_UI;
 const SK=['flow','ing','ski','sho','con','pun'],SL=['Flow','Ingenio','Skills','Show','Contenido','Punchline'];
 const MES=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],PH=['Regional','Nacional','Internacional'],RN=['Octavos','Cuartos','Semifinales','Final'];
 const PHM=[1,1.5,2.2],BASEP=[1,2,4,7,12],RB_FAMA=20,OP={alea:'media',estilo:true,novis:true,fb:false};
 /* competiciones de España (luego se editarán desde el panel de admin). b = nivel medio de los rivales en la regional, s = subida por fase,
    adv = qué hace falta en la regional para pasar a la nacional ('sem' = llegar a semifinales, 'win' = ganar), pm = prestigio, sc = periodo (0-11) de cada fase */
 const COMPS=[
  {id:'sup',n:'Supremacía MC',t:'t',b:60,s:5,adv:'sem',pm:1,sc:[0,4,8]},
  {id:'gold',n:'Gold Battle',t:'t',b:61,s:5,adv:'sem',pm:1,sc:[1,5,9]},
  {id:'bdm',n:'BDM',t:'t',b:63,s:5,adv:'win',pm:1.2,sc:[2,6,10]},
  {id:'sw',n:'Street Warriors',t:'t',b:62,s:5,adv:'win',pm:1.1,sc:[3,7,11]},
  {id:'dra',n:'Dragones del Freestyle',t:'t',b:60,s:5,adv:'sem',pm:1,sc:[1,6,11]},
  {id:'rb',n:'Red Bull Batalla',t:'e',b:68,s:7,adv:'win',pm:2.5,sc:[3,7,10]},
  {id:'fu',n:'FU Monster',t:'x',per:7,pm:1}];
 const cmp=id=>COMPS.find(c=>c.id===id);
 const shop=()=>shopS(),car=()=>shop().car||null;
 const save=async(c,msg)=>shopSave({...shop(),car:c},msg||'No se pudo guardar la carrera.');
 const plOf=(c,cpu)=>({id:c.id,n:c.n,p:c.p0||c.p,ov:cardOvr(c),tp:cardTipo(c),st:cardSt(c),r:c.r,cpu:!!cpu});
 const base=c=>ALB.find(x=>x.id===c.cid);
 /* tu MC: la carta + los puntos invertidos */
 const mine=(c,up)=>{const b=base(c),st=cardSt(b).map((v,i)=>Math.min(99,v+((up||c.up)[i]||0)));return {id:b.id,n:b.n,p:b.p0||b.p,ov:cardOvr({...b,st}),tp:cardTipo(b),st,r:b.r,cpu:false}};
 const newCar=cid=>({v:1,cid,up:[0,0,0,0,0,0],pe:10,fame:0,y:1,per:0,rk:0,done:{},fu:Math.random()<.15,cur:null,pal:[],hist:[]});
 /* rivales del álbum: el nivel objetivo manda; mismo país pesa ×3; rara vez (6%) aparece uno de rango especial (mucho más alto) */
 const rivals=(target,me,r,n)=>{let pool=ALBP.filter(c=>c.id!==me.id).map(c=>{const o=cardOvr(c);return {c,o,w:Math.exp(-Math.pow(o-target,2)/18)*((c.p0||c.p)==='España'?3:1)}}),out=[];
  while(out.length<n&&pool.length){let x;if(r()<.06){const hi=pool.filter(q=>q.o>=target+8);x=hi.length?hi[Math.floor(r()*hi.length)]:null}
   if(!x){const t=pool.reduce((s,q)=>s+q.w,0);let k=r()*t;x=pool.find(q=>(k-=q.w)<0)||pool[0]}
   out.push(x.c);pool=pool.filter(q=>q!==x)}
  return out};
 /* torneo de 16: se simula entero con una semilla (se puede reconstruir) y se va revelando ronda a ronda */
 const simT=(c,cur)=>{const co=cmp(cur.c),r=C().mul(cur.seed>>>0),me=mine(c,cur.up),tg=co.b+co.s*cur.ph,rv=rivals(tg,me,r,15).map(x=>plOf(x,0)),avg=rv.reduce((s,p)=>s+p.ov,0)/rv.length;
  let list=C().shuf([me,...rv],r);const R=[];
  RN.forEach(t=>{const md=Math.floor(r()*C().MODOS.length),bat=[],nx=[];for(let i=0;i<list.length;i+=2){const b=C().battle(list[i],list[i+1],md,r,OP);bat.push(b);nx.push(b.qa>b.qb?list[i]:list[i+1])}R.push({t,bat});list=nx});
  const byId={};[me,...rv].forEach(p=>byId[p.id]=p);
  /* hasta dónde llegas: 0 = caes en octavos … 3 = subcampeón, 4 = campeón */
  let pl=0;for(let i=0;i<4;i++){if(R[i].bat.some(b=>(b.a===me.id&&b.qa>b.qb)||(b.b===me.id&&b.qb>b.qa)))pl=i+1;else break}
  return {me,R,byId,avg,pl,tg}};
 const factor=(me,avg)=>Math.max(.15,Math.min(1.2,1-(me.ov-avg)/25));
 const reward=(c,cur,T)=>{const co=cmp(cur.c),f=factor(T.me,T.avg),b=BASEP[T.pl]*co.pm*PHM[cur.ph]*f;
  return {f,rk:Math.round(b*5),pe:Math.max(1,Math.round(BASEP[T.pl]*PHM[cur.ph]*f*1.5)),fame:Math.round(b*.6*10)/10,
   ok:cur.ph<2&&(cur.ph===0?(co.adv==='win'?T.pl===4:T.pl>=2):T.pl===4)}};
 const resTxt=pl=>['Eliminado en octavos','Eliminado en cuartos','Eliminado en semifinales','Subcampeón','¡Campeón!'][pl];
 /* qué se puede hacer en este periodo */
 const offers=c=>{const o=[];COMPS.forEach(co=>{if(co.t==='x'){if(co.per===c.per&&c.fu&&!(c.done.fu))o.push({k:'x',c:co.id});return}
   co.sc.forEach((p,ph)=>{if(p!==c.per)return;const d=c.done[co.id];if(ph===0?d:!(d&&d.ph===ph-1&&d.ok&&d.ph<ph))return;
    const lock=ph===0&&co.t==='e'&&c.fame<RB_FAMA?`Necesitas ${RB_FAMA} de Fama`:null;o.push({k:'t',c:co.id,ph,lock})})});return o};
 const stCost=v=>v>=90?4:v>=80?3:2;
 const mkP=(a)=>`<span class="smn mi">${a}</span>`;
 const bar=(v,mx,cl)=>`<div style="height:8px;border-radius:4px;background:#0001;overflow:hidden"><div style="height:100%;width:${Math.max(0,Math.min(100,v/mx*100))}%;background:${cl}"></div></div>`;
 const back=(to,t)=>`<button class="back" onclick="${to}">${ico('back',18)} ${t}</button>`;
 const head=()=>`${back("S.lgMode=null;R();window.scrollTo(0,0)",'Cajón Desastre')}<h1 class="pg">🏁 Modo carrera <span class="mlt fu" style="font-size:11px;vertical-align:middle">beta</span></h1>`;
 /* ---------- elegir carta ---------- */
 function startH(){const own=albOwn(),all=ALB.filter(c=>c.r==='com'),mi=all.filter(c=>own[c.id]>0),L=(mi.length?mi:all).slice().sort((a,b)=>cardOvr(b)-cardOvr(a));
  return `${head()}<div class="mu" style="margin:-8px 2px 12px">Empiezas con una <b>carta común</b> y creces como freestyler. Elige tu MC${mi.length?'':' (no tienes comunes: salen todas)'}.</div>
  ${L.map(c=>`<button class="card libre sm mlc" onclick="carStart('${c.id}')"><div class="row"><div style="flex:1;min-width:0;text-align:left"><b>${albFlag(c.p0||c.p)} ${E(c.n)}</b><div class="mu">${E(cardTipo(c))} · media ${cardOvr(c)}</div></div><span class="mlt">Elegir</span></div></button>`).join('')}`}
 /* ---------- menú de la carrera ---------- */
 function hubH(c){const b=base(c),me=mine(c),on=S.carMsg;S.carMsg='';
  const rows=SK.map((k,i)=>{const v=me.st[i],cost=stCost(v),can=c.pe>=cost&&v<99;return `<div class="row" style="gap:8px;align-items:center;margin:6px 0"><span style="width:78px;font-size:13px">${SL[i]}</span><div style="flex:1">${bar(v,99,'#b9871f')}</div><b style="width:28px;text-align:right">${v}</b><button class="btn s sm${can?'':' no'}" style="margin:0;width:auto;padding:2px 10px" ${can?`onclick="carUp(${i})"`:'disabled'}>+1 · ${cost} PE</button></div>`}).join('');
  const ofs=offers(c),cal=COMPS.map(co=>{if(co.t==='x')return `<div class="row" style="gap:8px;margin:4px 0"><span style="flex:1"><b>${E(co.n)}</b> <span class="mu">exhibición · ${MES[co.per]}</span></span><span class="mu">${c.done.fu?'✔ jugada':c.fu?'Invitado':'Sin invitación'}</span></div>`;
   const d=c.done[co.id];return `<div class="row" style="gap:8px;margin:4px 0"><span style="flex:1;min-width:0"><b>${E(co.n)}</b> <span class="mu">${co.t==='e'?'élite':''}</span></span>${PH.map((p,ph)=>{const st=d&&d.ph>ph?'✔':d&&d.ph===ph?(ph===2||d.ok?'✔':'✘'):d&&d.ph===ph-1&&d.ok?'▶':'·';return `<span class="mu" style="font-size:11.5px;min-width:74px;text-align:center">${st} ${p.slice(0,3)} ${MES[co.sc[ph]]}</span>`}).join('')}</div>`}).join('');
  return `${head()}
  <div class="card" style="text-align:left"><div class="row" style="gap:10px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:17px">${albFlag(me.p)} ${E(me.n)}</b><div class="mu">${E(me.tp)} · media <b>${me.ov}</b> · ${E(base(c).r==='com'?'Común':'')}</div></div><div style="text-align:right"><div class="mu">Año ${c.y} · <b>${MES[c.per]}</b></div><div class="mu">PE <b>${c.pe}</b> · ranking <b>${c.rk}</b></div></div></div>
   <div style="margin-top:8px"><div class="row" style="gap:8px;align-items:center"><span style="width:78px;font-size:13px">Fama</span><div style="flex:1">${bar(c.fame,100,'#7c3aed')}</div><b style="width:28px;text-align:right">${Math.round(c.fame)}</b></div></div></div>
  ${on?`<div class="card mu" style="text-align:left">${E(on)}</div>`:''}
  <div class="card" style="text-align:left"><b>Este periodo (${MES[c.per]})</b>${ofs.length?ofs.map((o,i)=>{const co=cmp(o.c);return `<div class="row" style="gap:8px;align-items:center;margin:8px 0"><div style="flex:1;min-width:0"><b>${E(co.n)}${o.k==='t'?' · '+PH[o.ph]:' · exhibición'}</b><div class="mu" style="font-size:12px">${o.k==='t'?`Eliminatoria de 16 · rivales de media ~${co.b+co.s*o.ph}`:'Una batalla sin ganador · da Fama'}${o.lock?` · 🔒 ${o.lock}`:''}</div></div><button class="btn sm${o.lock?' no':''}" style="margin:0;width:auto" ${o.lock?'disabled':`onclick="carPlay(${i})"`}>${o.k==='t'?'Competir':'Ir'}</button></div>`}).join(''):'<div class="mu" style="margin:6px 0">No hay nada que jugar este periodo.</div>'}
   <button class="btn s" style="margin-top:8px" onclick="carRest()">😴 Descansar y entrenar (+5 PE, −1 Fama)</button></div>
  <div class="card" style="text-align:left"><b>Mejorar stats</b><div class="mu" style="font-size:12px">Cuestan 2 PE hasta 79, 3 hasta 89 y 4 desde 90.</div>${rows}</div>
  <div class="card" style="text-align:left"><b>Calendario del año</b>${cal}</div>
  ${c.pal.length?`<div class="card" style="text-align:left"><b>Palmarés</b>${c.pal.slice().reverse().slice(0,12).map(x=>`<div class="mu" style="margin:3px 0">Año ${x.y} · ${E(x.n)} · ${x.ph} · ${E(x.r)}</div>`).join('')}</div>`:''}
  ${c.hist.length?`<div class="card" style="text-align:left"><b>Años anteriores</b>${c.hist.slice().reverse().slice(0,6).map(x=>`<div class="mu" style="margin:3px 0">Año ${x.y}: ${x.rk} puntos de ranking · Fama ${Math.round(x.fame)}</div>`).join('')}</div>`:''}
  <button class="btn s no" style="margin-top:6px" onclick="carReset()">Reiniciar carrera</button>`}
 /* ---------- torneo ---------- */
 function tourH(c){const cur=c.cur,co=cmp(cur.c),T=simT(c,cur),pl=T.pl,lastK=Math.min(pl,3),k=Math.min(S.carK||0,lastK),ro=T.R[k],lf=U().lineF;
  const myB=ro.bat.find(b=>b.a===T.me.id||b.b===T.me.id),alive=k<lastK;
  const list=(myB?[myB,...ro.bat.filter(b=>b!==myB)]:ro.bat).map(b=>{const a=T.byId[b.a],bb=T.byId[b.b],m=b===myB;return `<div style="${m?'background:#facc1533;border-radius:8px;padding:2px 4px;margin:2px 0':''}">${lf(a,bb,b)}</div>`}).join('');
  const done=S.carEnd,rw=reward(c,cur,T);
  if(done)return `${head()}<div class="card" style="text-align:left"><b style="font-size:17px">${E(co.n)} · ${PH[cur.ph]}</b><div style="font-size:18px;margin:8px 0"><b>${resTxt(pl)}</b></div>
   <div class="mu">Rivales de media ${Math.round(T.avg)} · tu media ${T.me.ov}${rw.f<.99?` · <b>puntos reducidos a ${Math.round(rw.f*100)}%</b> (tu nivel supera al de los rivales)`:''}</div>
   <div style="margin:10px 0">+<b>${rw.pe}</b> PE · +<b>${rw.fame}</b> Fama · +<b>${rw.rk}</b> puntos de ranking</div>
   ${cur.ph<2?`<div class="mu">${rw.ok?`✔ Te clasificas para la ${PH[cur.ph+1].toLowerCase()}.`:`✘ No te clasificas para la ${PH[cur.ph+1].toLowerCase()} (${cur.ph===0&&co.adv==='sem'?'hacía falta llegar a semifinales':'hacía falta ganar'}).`}</div>`:''}
   <button class="btn" style="margin-top:12px" onclick="carFinish()">Continuar</button></div>`;
  return `${head()}<div class="card" style="text-align:left"><b>${E(co.n)} · ${PH[cur.ph]}</b><div class="mu">Tu MC: ${E(T.me.n)} (${T.me.ov}) · rivales de media ${Math.round(T.avg)}</div></div>
  <div class="smw"><h3>${ro.t}</h3>${list}${alive?`<button class="btn" style="margin-top:10px" onclick="S.carK=${k+1};R()">Siguiente: ${RN[k+1]} ▶</button>`:`<button class="btn" style="margin-top:10px" onclick="S.carEnd=true;R()">Ver resultado ▶</button>`}</div>`}
 function exhH(c){const cur=c.cur,me=mine(c),r=C().mul(cur.seed>>>0),riv=rivals(me.ov+4,me,r,1).map(x=>plOf(x,0))[0],b=C().battle(me,riv,Math.floor(r()*C().MODOS.length),r,OP),f=Math.max(.3,Math.min(1.2,1-(me.ov-riv.ov)/25)),fm=Math.round((5+(b.qa>b.qb?2:0))*f*10)/10;
  if(!S.carEnd)return `${head()}<div class="card" style="text-align:left"><b>FU Monster · exhibición</b><div class="mu">Una batalla contra ${albFlag(riv.p)} ${E(riv.n)} (${riv.ov}). Sin ganador: lo que importa es el espectáculo.</div><div style="margin:10px 0">${U().lineF(me,riv,b)}</div><button class="btn" onclick="S.carEnd=true;R()">Continuar</button></div>`;
  return `${head()}<div class="card" style="text-align:left"><b>FU Monster</b><div class="mu">Una batalla muy comentada. Te ganas un nombre.</div><div style="margin:10px 0">+<b>${fm}</b> Fama · +<b>3</b> PE</div><button class="btn" onclick="carFinish()">Continuar</button></div>`}
 window.carreraH=()=>{const c=car();S.carMsg=S.carMsg||'';if(!c)return startH();if(c.cur){if(!S.carEnd&&S.carK==null)S.carK=0;return c.cur.c==='fu'?exhH(c):tourH(c)}return hubH(c)};
 /* ---------- acciones ---------- */
 const adv=c=>{c.pe+=2;c.per++;if(c.per>=12){c.hist=[...c.hist,{y:c.y,rk:c.rk,fame:c.fame}].slice(-20);c.y++;c.per=0;c.rk=0;c.done={};c.fu=Math.random()<Math.min(.85,c.fame/60)}return c};
 window.carStart=async id=>{if(!isAdmin()||car())return;const b=ALB.find(x=>x.id===id&&x.r==='com');if(!b)return;S.carK=null;S.carEnd=false;await save(newCar(id))};
 window.carUp=async i=>{const c=car();if(!c||c.cur)return;const me=mine(c),v=me.st[i],cost=stCost(v);if(c.pe<cost||v>=99)return;const up=c.up.slice();up[i]=(up[i]||0)+1;await save({...c,up,pe:c.pe-cost})};
 window.carRest=async()=>{const c=car();if(!c||c.cur)return;const n={...c,pe:c.pe+3,fame:Math.max(0,c.fame-1)};S.carMsg='Has descansado y entrenado: +5 PE.';await save(adv(n))};
 window.carPlay=async i=>{const c=car();if(!c||c.cur)return;const o=offers(c)[i];if(!o||o.lock)return;S.carK=0;S.carEnd=false;await save({...c,cur:{c:o.c,ph:o.ph||0,seed:Math.floor(Math.random()*4294967295),up:c.up.slice()}})};
 window.carFinish=async()=>{const c=car();if(!c||!c.cur)return;const cur=c.cur,co=cmp(cur.c);let n={...c,cur:null,done:{...c.done}};
  if(cur.c==='fu'){const me=mine(c),r=C().mul(cur.seed>>>0),riv=rivals(me.ov+4,me,r,1).map(x=>plOf(x,0))[0],b=C().battle(me,riv,Math.floor(r()*C().MODOS.length),r,OP),f=Math.max(.3,Math.min(1.2,1-(me.ov-riv.ov)/25));
   n.fame=Math.min(100,n.fame+Math.round((5+(b.qa>b.qb?2:0))*f*10)/10);n.pe+=3;n.done.fu=1;S.carMsg='FU Monster: exhibición jugada.'}
  else{const T=simT(c,cur),rw=reward(c,cur,T);n.pe+=rw.pe;n.fame=Math.min(100,n.fame+rw.fame);n.rk+=rw.rk;n.done[cur.c]={ph:cur.ph,ok:rw.ok,pl:T.pl};n.pal=[...n.pal,{y:c.y,n:co.n,ph:PH[cur.ph],r:resTxt(T.pl)}].slice(-60);
   S.carMsg=`${co.n} · ${PH[cur.ph]}: ${resTxt(T.pl)}`}
  S.carK=null;S.carEnd=false;await save(adv(n))};
 window.carReset=async()=>{if(!car()||!confirm('¿Reiniciar la carrera? Se borra tu progreso.'))return;S.carK=null;S.carEnd=false;await save(null)};
})();
