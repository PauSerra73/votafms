/* VotaFMS · Logros de Cajón Desastre.
   - Colección de cartas (los de siempre, que antes estaban en el Álbum) + logros del Modo CEO y las simulaciones.
   - Los logros de simulaciones se alimentan de shop.st (estadísticas que se guardan al terminar cada liga). Los de colección y ligas se calculan al momento. */
(function(){
 const E=s=>esc(s);
 const fv=n=>fmtViews(n);
 function sims(){const st=(shopS().st)||{},num=k=>+st[k]||0,own=albOwn();
  const ready=nlgUnlocked().filter(id=>nlgLineup(id).filter(x=>x&&own[x]).length===10).length;
  return [
   {i:'🏟️',n:'Simulador',d:'Ligas simuladas hasta el final',v:num('sims'),t:[5,25,100]},
   {i:'🏆',n:'Palmarés variado',d:'Cartas distintas que han acabado campeonas',v:(Array.isArray(st.champs)?st.champs:[]).length,t:[3,10,30]},
   {i:'🛂',n:'Intruso',d:'Ligas nacionales que acaban con un extranjero campeón',v:num('winsExt'),t:[1,5,20]},
   {i:'🌐',n:'Pasaporte',d:'Ligas nacionales distintas con campeón',v:(Array.isArray(st.winLgs)?st.winLgs:[]).length,t:[1,3,7]},
   {i:'🥉',n:'Campeón humilde',d:'Ligas que acaban con un campeón de rareza común',v:num('winCom'),t:[1,3,10]},
   {i:'📉',n:'Caída de un grande',d:'Cartas legendarias o históricas que descienden',v:num('relegLeg'),t:[1,5,15]},
   {i:'😮‍💨',n:'Salvado por los pelos',d:'Play Offs que salva el 8º',v:num('poSaved'),t:[1,5,15]},
   {i:'⬇️',n:'Play Off fatal',d:'Descensos en el Play Off',v:num('poDesc'),t:[1,5,15]},
   {i:'⚔️',lock:1,n:'Vida o Muerte',d:'Batallas de Vida o Muerte jugadas',v:num('vom'),t:[1,5,15]},
   {i:'🌱',lock:1,n:'Aspirante sorpresa',d:'Aspirantes que le quitan el cupo a un titular',v:num('vomUp'),t:[1,3,10]},
   {i:'📆',lock:1,n:'Partida larga',d:'Temporadas cerradas en partidas largas',v:num('lgSeasons'),t:[1,5,20]},
   {i:'📈',n:'Viral',d:'Máxima viralidad de una liga',v:num('maxVir'),t:[50,80,95]},
   {i:'▶️',n:'Pelotazo',d:'Visitas en una sola batalla',v:num('maxView'),t:[100000,1000000,5000000],f:fv},
   {i:'🌍',n:'Fenómeno',d:'Visitas totales de una sola liga',v:num('maxTot'),t:[1e6,1e7,5e7],f:fv},
   {i:'💰',n:'Cobrador',d:'Monedas cobradas por las visitas',v:num('vrCoins'),t:[500,5000,25000]},
   {i:'🗓️',n:'Temporadas',d:'Temporadas multiliga completadas',v:num('seasons'),t:[1,5,20]},
   {i:'🌎',n:'FMS Inter',d:'Ediciones de la FMS Inter jugadas',v:num('inter'),t:[1,5,15]},
   {i:'🎭',n:'Intruso internacional',d:'FMS Inter ganadas por un extranjero de su liga',v:num('interExt'),t:[1,3,10]},
   {i:'🔓',n:'Magnate',d:'Ligas nacionales desbloqueadas',v:nlgUnlocked().length,t:[2,4,7]},
   {i:'📋',n:'Alineaciones',d:'Ligas con sus 10 cartas completas',v:ready,t:[1,3,7]}]}
 /* logros de votaciones: se calculan con tus votos (no cuentan los importados) */
 const fmtN=n=>String(n);
 function votes(){const vs=(S.myVotes||[]).filter(v=>v&&!v.imp&&!v.noc),real=vs.filter(v=>!v.free&&v.l!=='wc'),num=(f)=>vs.filter(f).length;
  const days=new Set(real.filter(v=>v.ts).map(v=>dKey(+v.ts))),lgs=new Set(real.filter(v=>v.l).map(v=>v.l+'|'+(v.temp||'2026'))),rounds=vs.reduce((t,v)=>t+(Array.isArray(v.sc)?v.sc.length:0),0);
  let best=0;try{best=skCalc(vs).best}catch(e){}
  return [
   {i:'🗳️',n:'Jurado',d:'Batallas puntuadas',v:real.length,t:[10,100,500]},
   {i:'📅',n:'Constante',d:'Días distintos votando',v:days.size,t:[7,30,100]},
   {i:'🔥',n:'Racha',d:'Mejor racha de días seguidos votando',v:best,t:[3,14,30]},
   {i:'🧭',n:'Viajero',d:'Ligas distintas votadas, contando cada temporada aparte',v:lgs.size,t:[5,15,40]},
   {i:'🎤',n:'Ronda a ronda',d:'Rondas puntuadas en total',v:rounds,t:[50,500,2000]},
   {i:'🔁',n:'Réplicas',d:'Réplicas puntuadas',v:num(v=>v.rep==='voted'),t:[3,15,50]},
   {i:'🎲',n:'Batallas libres',d:'Batallas libres puntuadas',v:num(v=>v.free&&!v.lb),t:[5,25,100]},
   {i:'🌍',n:'Mundialista',d:'Batallas del Mundial puntuadas',v:num(v=>!v.free&&v.l==='wc'),t:[5,25,100]}]}
 window.lgLogrosVotes=votes;
 const all=()=>({sims:sims(),col:albLogros(albOwn()),vot:S.myVotes?votes():[]});
 const stats=L=>{let g=0,t=0;L.filter(x=>!x.lock).forEach(x=>{g+=albTier(x.v,x.t);t+=x.t.length});return [g,t]};
 window.lgLogrosStats=()=>{const a=all(),x=stats(a.sims),y=stats(a.col),z=stats(a.vot);return [x[0]+y[0]+z[0],x[1]+y[1]+z[1]]};
 /* los votos se cargan una vez para poder contar los logros de votaciones */
 const loadV=async()=>{if(!S.me||S.alView||S.myVotes||S.lgVL)return;S.lgVL=1;try{S.myVotes=await cleanMine()}catch(e){S.lgVL=0;return}try{R()}catch(e){}};
 /* monedas por nivel: bronce, plata y oro. Lo cobrado se guarda en shop.lgc = {nombre: niveles cobrados} */
 const LG_COIN=[300,800,2000];
 const lgHechos=g=>{const c=(shopS().lgc||{})[g.n];return Math.min(+c||0,g.t.length)};
 const cobrable=g=>{let m=0;if(g.lock)return 0;for(let i=lgHechos(g);i<albTier(g.v,g.t);i++)m+=LG_COIN[i]||0;return m};
 const lgTodos=()=>{const a=all();return [...a.sims,...a.col,...a.vot]};
 window.lgCobrar=async n=>{if(!S.me||S.alView||S.lgBusy)return;const L=n===null?lgTodos():lgTodos().filter(g=>g.n===n);const sh=shopS(),lgc={...(sh.lgc||{})};let m=0;
  L.forEach(g=>{const c=cobrable(g);if(c>0){m+=c;lgc[g.n]=albTier(g.v,g.t)}});if(m<=0)return;
  S.lgBusy=true;try{await shopSave({...sh,bonus:(+sh.bonus||0)+m,lgc},'No se pudieron guardar las monedas de los logros.')}catch(e){console.error('lgCobrar',e)}S.lgBusy=false;try{R()}catch(e){}};
 window.lgCobrable=()=>lgTodos().reduce((t,g)=>t+cobrable(g),0);
 const cardLock=g=>`<div class="alg" style="opacity:.55"><div class="alh"><i>🔒</i><div><b>${E(g.n)}</b><span>${E(g.d)}</span></div></div><div class="alcn" style="margin:8px 0 0!important"><span class="mu" style="font-size:12px">Próximamente</span></div></div>`;
 const card0=g=>{const k=albTier(g.v,g.t),nx=g.t[k],f=g.f||(x=>x),pr=nx?Math.min(100,Math.round(g.v*100/nx)):100;
  return `<div class="alg"><div class="alh"><i>${g.i}</i><div><b>${E(g.n)}</b><span>${E(g.d)}</span></div><div class="alt3"><u class="${k>0?'b':''}"></u><u class="${k>1?'p':''}"></u><u class="${k>2?'o':''}"></u></div></div><div class="alcn" style="margin:8px 0 0!important"><span class="alpb"><i style="width:${pr}%"></i></span><span class="mu" style="font-size:12px">${f(g.v)}${nx?' / '+f(nx):' · ¡completo!'}</span></div>${cobrable(g)?`<button class="btn s" style="margin-top:8px;width:100%" onclick="lgCobrar(${JSON.stringify(g.n).replace(/"/g,'&quot;')})">🪙 Cobrar ${cobrable(g).toLocaleString('es-ES')} monedas</button>`:''}</div>`};
 const card=g=>g.lock?cardLock(g):card0(g);
 function screen(){const a=all(),[g,t]=lgLogrosStats();
  return `<button class="back" onclick="S.lgMode=null;R();window.scrollTo(0,0)">${ico('back',18)} Cajón Desastre</button><h1 class="pg">🏆 Logros</h1>
  <div class="mu" style="margin:-8px 2px 12px">Tres niveles por logro (bronce, plata y oro). Llevas <b>${g}/${t}</b> niveles. Cada nivel da monedas: ${LG_COIN.join(' / ')}.</div>${lgCobrable()>0?`<button class="btn" style="margin:0 0 12px;width:100%" onclick="lgCobrar(null)">🪙 Cobrar todo (${lgCobrable().toLocaleString('es-ES')} monedas)</button>`:''}
  <div class="sec"><span>Modo CEO y simulaciones</span></div><div class="allg">${a.sims.map(card).join('')}</div>
  <div class="sec"><span>Votaciones</span></div>${a.vot.length?`<div class="allg">${a.vot.map(card).join('')}</div>`:'<div class="mu" style="margin:0 2px 12px">Cargando tus votos…</div>'}
  <div class="sec"><span>Colección de cartas</span></div><div class="allg">${a.col.map(card).join('')}</div>`}
 window.lgLogrosCard=()=>{if(!S.me||S.alView)return '';loadV();let g=0,t=0;try{[g,t]=lgLogrosStats()}catch(e){}
  return `<button class="card libre sm mlc" onclick="S.lgMode='logros';R();window.scrollTo(0,0)"><div class="row"><div class="lbi">🏆</div><div style="flex:1;min-width:0;text-align:left"><b style="font-size:16px">Logros</b><div class="mu">Colección, simulaciones, votaciones, visitas, ligas… Cada nivel da monedas.</div></div><span class="mlt">${g}/${t}</span></div></button>`};
 const _lv=window.ligaV;
 window.ligaV=function(){if(S.lgMode==='logros'&&S.me&&!S.alView&&!(S.simOn&&S.simR)&&!(S.mlOn&&S.mlR)){loadV();return screen()}return _lv.apply(this,arguments)};
 try{VIEW.liga=ligaV}catch(e){}
})();
