/* VotaFMS · Modo Carrera (primerísima versión · solo admin mientras se prueba)
   - Empiezas con una carta común (la que quieras) y creces como freestyler compitiendo en torneos.
   - El año tiene 12 periodos; en cada uno haces UNA cosa: jugar una fase de torneo que te toque, una exhibición de FU Monster (3 fechas al año, por invitación y con cartelera según tu Fama), descansar, rapear en TikTok o bajar al Parque.
   - Cada ronda tiene dos formatos y cada cruce se juega en los dos (gana quien suma más).
   - Cada torneo tiene tres fases (Regional → Nacional → Internacional), eliminatoria de 16 con rivales reales del álbum (desbloqueados o no).
     El nivel de los rivales es ABSOLUTO (lo fija la competición y la fase). Si tu carta ya está muy por encima, ganas menos (puntos decrecientes).
     Regional → Nacional: según la competición sirve llegar a semifinales («podio») o solo ganar. Nacional → Internacional: solo ganando.
   - Recompensas: puntos de estilo (PE, suben stats), Fama y puntos de ranking del año (multiplicados por el prestigio de la competición).
   - FU Monster es una exhibición por invitación (probabilidad según Fama): una batalla, sin ganador, da Fama.
   - De momento solo España: tu carta y los rivales de regional y nacional son españoles (la internacional admite de fuera). Regionales por podio (con 3er puesto); Street Warriors solo campeón y su regional es de 8.
   - Red Bull regional: no hay bloqueo, hay una «prueba» con probabilidad según Fama. Si tienes una fase clasificada y descansas, pierdes la plaza (y Fama).
   - Guardado en shop.car (una sola partida). Pendiente: polémica, ascenso a FMS, cambio de tipo, ranking con bots, editor de admin. */
(function(){
 const E=s=>esc(s),C=()=>window.SIM_CORE,U=()=>window.SIM_UI;
 const SK=['flow','ing','ski','sho','con','pun'],SL=['Flow','Ingenio','Skills','Show','Contenido','Punchline'];
 const MES=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],PH=['Regional','Nacional','Internacional'];
 const PHM=[1,1.5,2.2],baseOf=pl=>pl===1?12:pl===2?7:pl===3?5:pl===4?4:pl<=8?2:1,OP={alea:'media',estilo:true,novis:true,fb:false};
 /* competiciones de España (luego se editarán desde el panel de admin). b = nivel medio de los rivales en la regional, s = subida por fase,
    adv = qué hace falta en la regional para pasar a la nacional ('sem' = llegar a semifinales, 'win' = ganar), pm = prestigio, sc = periodo (0-11) de cada fase */
 const COMPS=[
  {id:'sup',n:'Supremacía MC',t:'t',b:60,s:5,adv:'pod',pm:1,sc:[0,4,8]},
  {id:'gold',n:'Gold Battle',t:'t',b:61,s:5,adv:'pod',pm:1,sc:[1,5,9]},
  {id:'bdm',n:'BDM',t:'t',b:63,s:5,adv:'pod',pm:1.2,sc:[2,6,10]},
  {id:'sw',n:'Street Warriors',t:'t',b:62,s:5,adv:'win',pm:1.1,n0:8,sc:[3,7,11]},
  {id:'dra',n:'Dragones del Freestyle',t:'t',b:60,s:5,adv:'pod',pm:1,sc:[1,6,11]},
  {id:'rb',n:'Red Bull Batalla',t:'e',b:68,s:7,adv:'pod',pm:2.5,sc:[3,7,10]},
  {id:'fu',n:'FU Monster',t:'x',pers:[2,6,10],pm:1}];
 const BILL={r:'Rookie',p:'Batalla preliminar',m:'Cartelera principal'},FU_PER=COMPS.find(c=>c.id==='fu').pers;
 /* FU Monster: en cada una de sus fechas puede que te inviten (según tu Fama) y en qué cartelera (según tu Fama, con algo de azar) */
 const fuRoll=c=>{c.fu=0;if(!FU_PER.includes(c.per)||Math.random()>=Math.min(.85,.05+c.fame/60))return c;const v=c.fame+Math.random()*30-15;c.fu=v<25?'r':v<55?'p':'m';return c};
 const rbP=f=>Math.max(.08,Math.min(.95,.08+f*.009)); /* probabilidad de entrar en la regional de Red Bull */
 const cmp=id=>COMPS.find(c=>c.id===id);
 const shop=()=>shopS(),car=()=>shop().car||null;
 const save=async(c,msg)=>shopSave({...shop(),car:c},msg||'No se pudo guardar la carrera.');
 const plOf=(c,cpu)=>({id:c.id,n:c.n,p:c.p0||c.p,ov:cardOvr(c),tp:cardTipo(c),st:cardSt(c),r:c.r,cpu:!!cpu});
 const base=c=>ALB.find(x=>x.id===c.cid);
 /* tu MC: la carta + los puntos invertidos */
 const mine=(c,up)=>{const b=base(c),st=cardSt(b).map((v,i)=>Math.min(99,v+((up||c.up)[i]||0)));return {id:b.id,n:b.n,p:b.p0||b.p,ov:cardOvr({...b,st}),tp:cardTipo(b),st,r:b.r,cpu:false}};
 const newCar=cid=>({v:1,cid,up:[0,0,0,0,0,0],pe:10,fame:0,y:1,per:0,rk:0,done:{},fu:0,cur:null,pal:[],hist:[]});
 /* rivales del álbum: el nivel objetivo manda; mismo país pesa ×3; rara vez (6%) aparece uno de rango especial (mucho más alto) */
 const rivals=(target,me,r,n,es)=>{let pool=ALBP.filter(c=>c.id!==me.id&&(!es||(c.p0||c.p)==='España')).map(c=>{const o=cardOvr(c);return {c,o,w:Math.exp(-Math.pow(o-target,2)/18)*((c.p0||c.p)==='España'?3:1)}}),out=[];
  while(out.length<n&&pool.length){let x;if(r()<.06){const hi=pool.filter(q=>q.o>=target+8);x=hi.length?hi[Math.floor(r()*hi.length)]:null}
   if(!x){const t=pool.reduce((s,q)=>s+q.w,0);let k=r()*t;x=pool.find(q=>(k-=q.w)<0)||pool[0]}
   out.push(x.c);pool=pool.filter(q=>q!==x)}
  return out};
 /* torneo de 16: se simula entero con una semilla (se puede reconstruir) y se va revelando ronda a ronda */
 const simT=(c,cur)=>{const co=cmp(cur.c),r=C().mul(cur.seed>>>0),me=mine(c,cur.up),tg=co.b+co.s*cur.ph,n=(cur.ph===0&&co.n0)||16,rv=rivals(tg,me,r,n-1,cur.ph<2).map(x=>plOf(x,0)),avg=rv.reduce((s,p)=>s+p.ov,0)/rv.length;
  let list=C().shuf([me,...rv],r);const R=[],NM=C().MODOS.length;
  /* cada ronda tiene DOS formatos y cada cruce se juega en los dos: gana quien suma más */
  const fm2=()=>{const a=Math.floor(r()*NM);let b=Math.floor(r()*NM);if(NM>1)while(b===a)b=Math.floor(r()*NM);return [a,b]};
  const duel=(x,y,f)=>{const b1=C().battle(x,y,f[0],r,OP),b2=C().battle(x,y,f[1],r,OP);let qa=b1.qa+b2.qa,qb=b1.qb+b2.qb;if(qa===qb){qa=b2.qa;qb=b2.qb}return {...b1,qa,qb,bs:[b1,b2],fm:f}};
  let semiL=[];
  (n===16?['Octavos','Cuartos','Semifinales']:['Cuartos','Semifinales']).forEach(t=>{const f=fm2(),bat=[],nx=[],ls=[];for(let i=0;i<list.length;i+=2){const b=duel(list[i],list[i+1],f);bat.push(b);const w=b.qa>b.qb?list[i]:list[i+1];nx.push(w);ls.push(w===list[i]?list[i+1]:list[i])}R.push({t,bat,fm:f});list=nx;semiL=ls});
  {const f=fm2();R.push({t:'Tercer puesto',bat:[duel(semiL[0],semiL[1],f)],fm:f})}{const f=fm2();R.push({t:'Final',bat:[duel(list[0],list[1],f)],fm:f})}
  const byId={};[me,...rv].forEach(p=>byId[p.id]=p);
  /* puesto: 1 campeón, 2 subcampeón, 3 tercero, 4 cuarto, 5 cuartos, 9 octavos */
  const mb=ro=>ro.bat.find(b=>b.a===me.id||b.b===me.id),won=b=>(b.a===me.id&&b.qa>b.qb)||(b.b===me.id&&b.qb>b.qa);let place=0,lastK=0;
  R.forEach((ro,i)=>{const b=mb(ro);if(!b)return;lastK=i;const w=won(b);if(ro.t==='Final')place=w?1:2;else if(ro.t==='Tercer puesto')place=w?3:4;else if(!w)place=ro.t==='Octavos'?9:ro.t==='Cuartos'?5:place});
  return {me,R,byId,avg,place,lastK,tg,n}};
 /* ranking del año: tú contra 40 MCs españoles del álbum que puntúan de forma simulada (según su nivel y lo avanzado que va el año) */
 const hsh=t=>{let h=7;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return (h%1000)/1000};
 const ranking=c=>{const me=mine(c),fr=c.per/12,bots=ALBP.filter(x=>x.id!==c.cid&&(x.p0||x.p)==='España').sort((a,b)=>cardOvr(b)-cardOvr(a)).slice(0,40).map(x=>({id:x.id,n:x.n,ov:cardOvr(x),pts:Math.round(Math.max(0,cardOvr(x)-52)*6*fr*(.75+.5*hsh(x.id+c.y)))}));
  const all=[...bots,{id:'yo',n:me.n,ov:me.ov,pts:c.rk,me:1}].sort((a,b)=>b.pts-a.pts||b.ov-a.ov);return all.map((x,i)=>({...x,pos:i+1}))};
 const factor=(me,avg)=>Math.max(.15,Math.min(1.2,1-(me.ov-avg)/25));
 const reward=(c,cur,T)=>{const co=cmp(cur.c),f=factor(T.me,T.avg),b=baseOf(T.place)*co.pm*PHM[cur.ph]*f;
  return {f,rk:Math.round(b*5),pe:Math.max(1,Math.round(baseOf(T.place)*PHM[cur.ph]*f*.5)),fame:Math.round(b*.6*10)/10,
   ok:cur.ph<2&&(cur.ph===0?(co.adv==='win'?T.place===1:T.place<=3):T.place===1)}};
 const resTxt=pl=>pl===1?'¡Campeón!':pl===2?'Subcampeón':pl===3?'Tercer puesto (podio)':pl===4?'Cuarto puesto':pl<=8?'Eliminado en cuartos':'Eliminado en octavos';
 /* qué se puede hacer en este periodo */
 const offers=c=>{const o=[];COMPS.forEach(co=>{if(co.t==='x'){if(FU_PER.includes(c.per)&&c.fu&&!c.done['fu'+c.per])o.push({k:'x',c:co.id,bill:c.fu});return}
   co.sc.forEach((p,ph)=>{if(p!==c.per)return;const d=c.done[co.id];if(ph===0?d:!(d&&d.ph===ph-1&&d.ok&&d.ph<ph))return;
    o.push({k:'t',c:co.id,ph,prueba:ph===0&&co.t==='e'?Math.round(rbP(c.fame)*100):0})})});return o};
 const nOf=(co,ph)=>(ph===0&&co.n0)||16;
 const stCost=v=>v>=90?4:v>=80?3:2;
 const mkP=(a)=>`<span class="smn mi">${a}</span>`;
 const bar=(v,mx,cl)=>`<div style="height:8px;border-radius:4px;background:#0001;overflow:hidden"><div style="height:100%;width:${Math.max(0,Math.min(100,v/mx*100))}%;background:${cl}"></div></div>`;
 const back=(to,t)=>`<button class="back" onclick="${to}">${ico('back',18)} ${t}</button>`;
 const head=()=>`${back("S.lgMode=null;R();window.scrollTo(0,0)",'Cajón Desastre')}<h1 class="pg">🏁 Modo carrera <span class="mlt fu" style="font-size:11px;vertical-align:middle">beta</span></h1>`;
 /* ---------- elegir carta ---------- */
 const nrm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const esCom=()=>ALB.filter(c=>c.r==='com'&&(c.p0||c.p)==='España');
 const gift=()=>{if(!S.carGift){const l=esCom();S.carGift=l[Math.floor(Math.random()*l.length)].id}return ALB.find(x=>x.id===S.carGift)};
 const startList=()=>{const own=albOwn(),q=nrm(S.carQ);return esCom().filter(c=>own[c.id]>0).filter(c=>!q||nrm(c.n).includes(q)).sort((a,b)=>cardOvr(b)-cardOvr(a))};
 const startGrid=()=>{const l=startList();return l.length?l.map(c=>`<div class="alw" onclick="carPick('${c.id}')" style="cursor:pointer;${S.carSel===c.id?'outline:3px solid #b9871f;border-radius:12px':''}">${albCard(c,0)}<div class="mu" style="text-align:center;font-size:12px">${E(cardTipo(c))} · media ${cardOvr(c)}</div></div>`).join(''):'<div class="mu" style="grid-column:1/-1">Ninguna carta con ese nombre.</div>'};
 function startH(){const own=albOwn(),mis=esCom().filter(c=>own[c.id]>0);
  if(!mis.length){const g=gift();return `${head()}<div class="mu" style="margin:-8px 2px 12px">No tienes ninguna carta común española, así que <b>te regalamos una al azar</b> para empezar.</div>
   <div class="algr c3" style="justify-content:center"><div class="alw" style="grid-column:2">${albCard(g,0)}<div class="mu" style="text-align:center;font-size:12px">${E(cardTipo(g))} · media ${cardOvr(g)}</div></div></div>
   <button class="btn" style="margin-top:12px" onclick="carStart('${g.id}',true)">Empezar con ${E(g.n)} ▶</button>`}
  const sel=S.carSel&&mis.some(c=>c.id===S.carSel)?ALB.find(c=>c.id===S.carSel):null;
  return `${head()}<div class="mu" style="margin:-8px 2px 12px">Empiezas con una <b>carta común española</b> y creces como freestyler. Toca la que quieras.</div>
  <input class="alq" id="carq" placeholder="Buscar freestyler…" value="${E(S.carQ||'')}" oninput="S.carQ=this.value;document.getElementById('cargr').innerHTML=carGrid()">
  <div id="carbtn" style="margin:8px 0">${sel?`<button class="btn" onclick="carStart('${sel.id}')">Empezar con ${E(sel.n)} (${cardOvr(sel)}) ▶</button>`:'<div class="mu">Elige una carta.</div>'}</div>
  <div class="algr c3" id="cargr">${startGrid()}</div>`}
 window.carGrid=startGrid;
 window.carPick=id=>{S.carSel=id;R()};
 /* ---------- menú de la carrera ---------- */
 function hubH(c){const b=base(c),me=mine(c),on=S.carMsg;S.carMsg='';
  const rows=SK.map((k,i)=>{const v=me.st[i],cost=stCost(v),can=c.pe>=cost&&v<99;return `<div class="row" style="gap:8px;align-items:center;margin:6px 0"><span style="width:78px;font-size:13px">${SL[i]}</span><div style="flex:1">${bar(v,99,'#b9871f')}</div><b style="width:28px;text-align:right">${v}</b><button class="btn s sm${can?'':' no'}" style="margin:0;width:auto;padding:2px 10px" ${can?`onclick="carUp(${i})"`:'disabled'}>+1 · ${cost} PE</button></div>`}).join('');
  const ofs=offers(c),forced=ofs.some(o=>o.k==='t'&&o.ph>0),cal=COMPS.map(co=>{if(co.t==='x')return `<div class="row" style="gap:8px;margin:4px 0"><span style="flex:1"><b>${E(co.n)}</b> <span class="mu">exhibición · ${FU_PER.map(p=>MES[p]).join(', ')}</span></span><span class="mu">${FU_PER.includes(c.per)?(c.done['fu'+c.per]?'✔ jugada':c.fu?'Invitado ('+BILL[c.fu]+')':'Sin invitación'):FU_PER.filter(p=>p<c.per&&c.done['fu'+p]).length+'/3 jugadas'}</span></div>`;
   const d=c.done[co.id];return `<div class="row" style="gap:8px;margin:4px 0"><span style="flex:1;min-width:0"><b>${E(co.n)}</b> <span class="mu">${co.t==='e'?'élite':''}</span></span>${PH.map((p,ph)=>{const st=d&&d.ph>ph?'✔':d&&d.ph===ph?(ph===2||d.ok?'✔':'✘'):d&&d.ph===ph-1&&d.ok?'▶':'·';return `<span class="mu" style="font-size:11.5px;min-width:74px;text-align:center">${st} ${p.slice(0,3)} ${MES[co.sc[ph]]}</span>`}).join('')}</div>`}).join('');
  return `${head()}
  <div class="card" style="text-align:left"><div class="row" style="gap:10px;align-items:center"><div style="flex:1;min-width:0"><b style="font-size:17px">${albFlag(me.p)} ${E(me.n)}</b><div class="mu">${E(me.tp)} · media <b>${me.ov}</b> · ${E(base(c).r==='com'?'Común':'')}</div></div><div style="text-align:right"><div class="mu">Año ${c.y} · <b>${MES[c.per]}</b></div><div class="mu">PE <b>${c.pe}</b> · ranking <b>${c.rk}</b></div></div></div>
   <div style="margin-top:8px"><div class="row" style="gap:8px;align-items:center"><span style="width:78px;font-size:13px">Fama</span><div style="flex:1">${bar(c.fame,100,'#7c3aed')}</div><b style="width:28px;text-align:right">${Math.round(c.fame)}</b></div></div></div>
  ${on?`<div class="card mu" style="text-align:left">${E(on)}</div>`:''}
  <div class="card" style="text-align:left"><b>Este periodo (${MES[c.per]})</b>${ofs.length?ofs.map((o,i)=>{const co=cmp(o.c);return `<div class="row" style="gap:8px;align-items:center;margin:8px 0"><div style="flex:1;min-width:0"><b>${E(co.n)}${o.k==='t'?' · '+PH[o.ph]:' · exhibición'}</b><div class="mu" style="font-size:12px">${o.k==='t'?`Eliminatoria de ${nOf(co,o.ph)} · rivales de media ~${co.b+co.s*o.ph}${o.ph>0?' · clasificado':co.adv==='win'?' · solo pasa el campeón':' · pasa el podio'}${o.prueba?` · hay que pasar una prueba (${o.prueba}%)`:''}`:'Una batalla sin ganador · da Fama'}</div></div><button class="btn sm" style="margin:0;width:auto" onclick="${o.prueba?`carTry(${i})`:`carPlay(${i})`}">${o.prueba?'Tirar prueba':o.k==='t'?'Competir':'Ir'}</button></div>`}).join(''):'<div class="mu" style="margin:6px 0">No hay nada que jugar este periodo.</div>'}
   ${forced?'<div class="mu" style="font-size:12px;margin-top:8px">⚠️ Si no juegas la fase a la que te has clasificado, la pierdes (−8 Fama).</div>':''}
   <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button class="btn s${forced?' no':''}" style="margin:0;flex:1 1 100%" onclick="carAct('rest')">😴 Descansar y entrenar (+2 PE, −1 Fama)</button><button class="btn s${forced?' no':''}" style="margin:0;flex:1" onclick="carAct('tiktok')">📱 Rapear en TikTok<br><small>+1 PE · +2 Fama · a veces viral</small></button><button class="btn s${forced?' no':''}" style="margin:0;flex:1" onclick="carAct('parque')">🌳 Bajar al Parque<br><small>+2 PE</small></button></div>
   <button class="btn s" style="margin-top:8px" onclick="S.carRk=true;R();window.scrollTo(0,0)">🏅 Ver ranking</button></div>
  <div class="card" style="text-align:left"><b>Mejorar stats</b><div class="mu" style="font-size:12px">Cuestan 2 PE hasta 79, 3 hasta 89 y 4 desde 90.</div>${rows}</div>
  <div class="card" style="text-align:left"><b>Calendario del año</b>${cal}</div>
  ${c.pal.length?`<div class="card" style="text-align:left"><b>Palmarés</b>${c.pal.slice().reverse().slice(0,12).map(x=>`<div class="mu" style="margin:3px 0">Año ${x.y} · ${E(x.n)} · ${x.ph} · ${E(x.r)}</div>`).join('')}</div>`:''}
  ${c.hist.length?`<div class="card" style="text-align:left"><b>Años anteriores</b>${c.hist.slice().reverse().slice(0,6).map(x=>`<div class="mu" style="margin:3px 0">Año ${x.y}: ${x.rk} puntos de ranking · Fama ${Math.round(x.fame)}</div>`).join('')}</div>`:''}
  <button class="btn s no" style="margin-top:6px" onclick="carReset()">Reiniciar carrera</button>`}
 /* ---------- torneo ---------- */
 function tourH(c){const cur=c.cur,co=cmp(cur.c),T=simT(c,cur),lastK=T.lastK,k=Math.min(S.carK||0,lastK),ro=T.R[k],lf=U().lineF;
  const myB=ro.bat.find(b=>b.a===T.me.id||b.b===T.me.id),alive=k<lastK;
  const list=(myB?[myB,...ro.bat.filter(b=>b!==myB)]:ro.bat).map(b=>{const a=T.byId[b.a],bb=T.byId[b.b],m=b===myB;return `<div style="${m?'background:#facc1533;border-radius:8px;padding:2px 4px;margin:2px 0':''}">${m?b.bs.map((x,i)=>`<div class="mu" style="font-size:11px">Formato ${i+1}: ${E(C().MODOS[b.fm[i]][0])}</div>${lf(a,bb,x)}`).join('')+`<div style="text-align:center;font-size:13px"><b>Global ${b.qa>b.qb?'✔ ':''}${b.qa.toFixed?Math.round(b.qa*10)/10:b.qa} – ${Math.round(b.qb*10)/10}${b.qb>b.qa?' ✔':''}</b></div>`:lf(a,bb,b)}</div>`}).join('');
  const done=S.carEnd,rw=reward(c,cur,T);
  if(done)return `${head()}<div class="card" style="text-align:left"><b style="font-size:17px">${E(co.n)} · ${PH[cur.ph]}</b><div style="font-size:18px;margin:8px 0"><b>${resTxt(T.place)}</b></div>
   <div class="mu">Rivales de media ${Math.round(T.avg)} · tu media ${T.me.ov}${rw.f<.99?` · <b>puntos reducidos a ${Math.round(rw.f*100)}%</b> (tu nivel supera al de los rivales)`:''}</div>
   <div style="margin:10px 0">+<b>${rw.pe}</b> PE · +<b>${rw.fame}</b> Fama · +<b>${rw.rk}</b> puntos de ranking</div>
   ${cur.ph<2?`<div class="mu">${rw.ok?`✔ Te clasificas para la ${PH[cur.ph+1].toLowerCase()}.`:`✘ No te clasificas para la ${PH[cur.ph+1].toLowerCase()} (${cur.ph===0&&co.adv==='pod'?'hacía falta quedar en el podio':'hacía falta ganar'}).`}</div>`:''}
   <button class="btn" style="margin-top:12px" onclick="carFinish()">Continuar</button></div>`;
  return `${head()}<div class="card" style="text-align:left"><b>${E(co.n)} · ${PH[cur.ph]}</b><div class="mu">Tu MC: ${E(T.me.n)} (${T.me.ov}) · rivales de media ${Math.round(T.avg)}</div></div>
  <div class="smw"><h3>${ro.t}</h3><div class="mu" style="font-size:12px;margin:-4px 0 6px">Dos formatos: ${ro.fm.map(i=>E(C().MODOS[i][0])).join(' + ')}</div>${list}${alive?`<button class="btn" style="margin-top:10px" onclick="S.carK=${k+1};R()">Siguiente: ${T.R[k+1].t} ▶</button>`:`<button class="btn" style="margin-top:10px" onclick="S.carEnd=true;R()">Ver resultado ▶</button>`}</div>`}
 const FU_B={r:{o:-4,f:3,pe:2},p:{o:0,f:5,pe:3},m:{o:6,f:8,pe:4}};
 const fuSim=(c,cur)=>{const me=mine(c),r=C().mul(cur.seed>>>0),bl=FU_B[cur.bill]||FU_B.r,riv=rivals(me.ov+bl.o,me,r,1).map(x=>plOf(x,0))[0],b=C().battle(me,riv,Math.floor(r()*C().MODOS.length),r,OP),f=Math.max(.3,Math.min(1.3,1-(me.ov-riv.ov)/25)),win=b.qa>b.qb;
  return {me,riv,b,bl,win,fm:Math.round((bl.f+(win?2:0))*f*10)/10,pe:bl.pe}};
 function exhH(c){const cur=c.cur,X=fuSim(c,cur);
  if(!S.carEnd)return `${head()}<div class="card" style="text-align:left"><b>FU Monster · ${BILL[cur.bill]||'exhibición'}</b><div class="mu">Una batalla contra ${albFlag(X.riv.p)} ${E(X.riv.n)} (${X.riv.ov}). Sin ganador oficial: lo que importa es el espectáculo.</div><div style="margin:10px 0">${U().lineF(X.me,X.riv,X.b)}</div><button class="btn" onclick="S.carEnd=true;R()">Continuar</button></div>`;
  return `${head()}<div class="card" style="text-align:left"><b>FU Monster · ${BILL[cur.bill]||'exhibición'}</b><div class="mu">Una batalla muy comentada. Te ganas un nombre${X.win?' (y la gente te aplaude)':''}.</div><div style="margin:10px 0">+<b>${X.fm}</b> Fama · +<b>${X.pe}</b> PE</div><button class="btn" onclick="carFinish()">Continuar</button></div>`}
 /* ---------- ranking ---------- */
 function rankH(c){const L=ranking(c),yo=L.find(x=>x.me),top=L.slice(0,20);if(!top.includes(yo))top.push(yo);
  return `${back("S.carRk=false;R()",'Modo carrera')}<h1 class="pg">🏅 Ranking ${c.y>1?'· año '+c.y:''}</h1><div class="mu" style="margin:-8px 2px 12px">Puntos del año. Llevas <b>${yo.pts}</b> y estás el <b>#${yo.pos}</b> de ${L.length}. Los demás puntúan de forma simulada según su nivel.</div>
  <div class="card" style="text-align:left">${top.map(x=>`<div class="row" style="gap:8px;align-items:center;margin:4px 0;${x.me?'background:#facc1533;border-radius:8px;padding:3px 4px':''}"><b style="width:30px">#${x.pos}</b><span style="flex:1;min-width:0">${x.me?'⭐ ':''}${E(x.n)}</span><span class="mu">${x.ov}</span><b style="width:50px;text-align:right">${x.pts}</b></div>`).join('')}</div>`}
 window.carreraH=()=>{const c=car();S.carMsg=S.carMsg||'';if(!c)return startH();if(S.carRk&&!c.cur)return rankH(c);if(c.cur){if(!S.carEnd&&S.carK==null)S.carK=0;return c.cur.c==='fu'?exhH(c):tourH(c)}return hubH(c)};
 /* ---------- acciones ---------- */
 const adv=c=>{c.pe+=1;c.per++;if(c.per>=12){c.hist=[...c.hist,{y:c.y,rk:c.rk,fame:c.fame}].slice(-20);c.y++;c.per=0;c.rk=0;c.done={}}return fuRoll(c)};
 window.carStart=async(id,regalo)=>{if(!isAdmin()||car())return;const b=ALB.find(x=>x.id===id&&x.r==='com'&&(x.p0||x.p)==='España');if(!b)return;const own=albOwn();if(!regalo&&!(own[id]>0))return;S.carK=null;S.carEnd=false;S.carSel=null;S.carQ='';
  if(regalo){const al={...(shop().alb||{})};al[id]=(al[id]||0)+1;S.carMsg='Te hemos regalado a '+b.n+' para empezar.';return shopSave({...shop(),alb:al,car:newCar(id)},'No se pudo guardar la carrera.')}
  await save(newCar(id))};
 window.carUp=async i=>{const c=car();if(!c||c.cur)return;const me=mine(c),v=me.st[i],cost=stCost(v);if(c.pe<cost||v>=99)return;const up=c.up.slice();up[i]=(up[i]||0)+1;await save({...c,up,pe:c.pe-cost})};
 /* acciones de un periodo que no son torneo: descansar, rapear en TikTok o bajar al parque. Si tenías una fase clasificada, perderla cuesta Fama */
 const ACTS={rest:{pe:1,f:-1,t:'Has descansado y entrenado: +2 PE.'},parque:{pe:1,f:0,t:'Has bajado al parque a rapear con la gente: +2 PE.'},tiktok:{pe:0,f:2,t:'Has rapeado en TikTok: +1 PE y +2 Fama.'}};
 window.carAct=async k=>{const c=car(),A=ACTS[k];if(!c||c.cur||!A)return;const fo=offers(c).filter(o=>o.k==='t'&&o.ph>0);
  if(fo.length){if(!confirm('Tienes una fase a la que te has clasificado ('+fo.map(o=>cmp(o.c).n+' · '+PH[o.ph]).join(', ')+'). Si haces otra cosa, PIERDES la plaza y −8 de Fama. ¿Renunciar?'))return;
   const done={...c.done};fo.forEach(o=>{done[o.c]={ph:o.ph,ok:false,pl:9,skip:1}});S.carMsg='Has renunciado a '+fo.map(o=>cmp(o.c).n+' · '+PH[o.ph]).join(', ')+': pierdes la plaza y 8 de Fama.';return save(adv({...c,done,fame:Math.max(0,c.fame-8)}))}
  let fm=A.f,msg=A.t;if(k==='tiktok'&&Math.random()<.15){fm=8;msg='¡Tu vídeo de TikTok se ha hecho viral! +1 PE y +8 Fama.'}
  S.carMsg=msg;await save(adv({...c,pe:c.pe+A.pe,fame:Math.max(0,Math.min(100,c.fame+fm))}))};
 window.carRest=()=>carAct('rest');
 window.carPlay=async i=>{const c=car();if(!c||c.cur)return;const o=offers(c)[i];if(!o||o.prueba)return;S.carK=0;S.carEnd=false;await save({...c,cur:{c:o.c,ph:o.ph||0,seed:Math.floor(Math.random()*4294967295),up:c.up.slice(),bill:o.bill||0}})};
 /* Red Bull regional: no se entra por defecto, hay que pasar una prueba (probabilidad según Fama). Si fallas, pierdes el periodo */
 window.carTry=async i=>{const c=car();if(!c||c.cur)return;const o=offers(c)[i];if(!o||!o.prueba)return;const co=cmp(o.c);S.carK=0;S.carEnd=false;
  if(Math.random()*100<o.prueba)return save({...c,cur:{c:o.c,ph:0,seed:Math.floor(Math.random()*4294967295),up:c.up.slice()}});
  const n={...c,done:{...c.done,[o.c]:{ph:0,ok:false,pl:9,fail:1}}};S.carMsg=`${co.n}: no has pasado la prueba (${o.prueba}% de probabilidad). Pierdes el periodo.`;await save(adv(n))};
 window.carFinish=async()=>{const c=car();if(!c||!c.cur)return;const cur=c.cur,co=cmp(cur.c);let n={...c,cur:null,done:{...c.done}};
  if(cur.c==='fu'){const X=fuSim(c,cur);n.fame=Math.min(100,n.fame+X.fm);n.pe+=X.pe;n.done['fu'+c.per]=1;S.carMsg='FU Monster ('+(BILL[cur.bill]||'exhibición')+'): +'+X.fm+' Fama.'}
  else{const T=simT(c,cur),rw=reward(c,cur,T);n.pe+=rw.pe;n.fame=Math.min(100,n.fame+rw.fame);n.rk+=rw.rk;n.done[cur.c]={ph:cur.ph,ok:rw.ok,pl:T.place};n.pal=[...n.pal,{y:c.y,n:co.n,ph:PH[cur.ph],r:resTxt(T.place)}].slice(-60);
   S.carMsg=`${co.n} · ${PH[cur.ph]}: ${resTxt(T.place)}`}
  S.carK=null;S.carEnd=false;await save(adv(n))};
 window.carReset=async()=>{if(!car()||!confirm('¿Reiniciar la carrera? Se borra tu progreso.'))return;S.carK=null;S.carEnd=false;await save(null)};
})();
