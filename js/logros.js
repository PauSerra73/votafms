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
 /* ajustes del admin (config/logros): monedas por nivel, umbrales por logro y logros ocultos */
 const CFG=window.LGCFG={coin:[50,120,300],ov:{},loaded:false,msg:'',busy:false};
 const LG_DEF=[50,120,300];
 const posN=x=>{x=Math.round(+x);return isFinite(x)&&x>0?x:0};
 const fixT=(t,def)=>{const a=(Array.isArray(t)?t:[]).map(posN);return a.length===def.length&&a.every((x,i)=>x>0&&(i===0||x>a[i-1]))?a:def};
 const fixC=c=>{const a=(Array.isArray(c)?c:[]).map(x=>{x=Math.round(+x);return isFinite(x)&&x>=0?Math.min(x,100000):0});return a.length===3?a:LG_DEF.slice()};
 const ajusta=g=>{const o=CFG.ov[g.n]||{};return {...g,t:fixT(o.t,g.t),off:!!o.off,cc:o.c?fixC(o.c):null,t0:g.t}};
 const rawAll=()=>({sims:sims(),col:albLogros(albOwn()),vot:S.myVotes?votes():[]});
 const all=()=>{const a=rawAll(),f=L=>L.map(ajusta).filter(g=>!g.off);return {sims:f(a.sims),col:f(a.col),vot:f(a.vot)}};
 const coinOf=(g,i)=>(g.cc||CFG.coin)[i]||0;
 async function loadCfg(){try{const fm=FB.fm,d=await fm.getDoc(fm.doc(FB.db,'config','logros'));if(d.exists()){const x=d.data();try{CFG.coin=fixC(JSON.parse(x.coin||'null'))}catch(e){}try{CFG.ov=JSON.parse(x.ov||'{}')||{}}catch(e){CFG.ov={}}}CFG.loaded=true;try{R()}catch(e){}}catch(e){console.error('logros cfg',e)}}
 setTimeout(loadCfg,1800);
 const stats=L=>{let g=0,t=0;L.filter(x=>!x.lock).forEach(x=>{g+=albTier(x.v,x.t);t+=x.t.length});return [g,t]};
 window.lgLogrosStats=()=>{const a=all(),x=stats(a.sims),y=stats(a.col),z=stats(a.vot);return [x[0]+y[0]+z[0],x[1]+y[1]+z[1]]};
 /* los votos se cargan una vez para poder contar los logros de votaciones */
 const loadV=async()=>{if(!S.me||S.alView||S.myVotes||S.lgVL)return;S.lgVL=1;try{S.myVotes=await cleanMine()}catch(e){S.lgVL=0;return}try{R()}catch(e){}};
 /* monedas por nivel: bronce, plata y oro. Lo cobrado se guarda en shop.lgc = {nombre: niveles cobrados} */
 
 const lgHechos=g=>{const c=(shopS().lgc||{})[g.n];return Math.min(+c||0,g.t.length)};
 const cobrable=g=>{let m=0;if(g.lock)return 0;for(let i=lgHechos(g);i<albTier(g.v,g.t);i++)m+=coinOf(g,i);return m};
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
  <div class="mu" style="margin:-8px 2px 12px">Tres niveles por logro (bronce, plata y oro). Llevas <b>${g}/${t}</b> niveles. Cada nivel da monedas: ${CFG.coin.join(' / ')}.</div>${lgCobrable()>0?`<button class="btn" style="margin:0 0 12px;width:100%" onclick="lgCobrar(null)">🪙 Cobrar todo (${lgCobrable().toLocaleString('es-ES')} monedas)</button>`:''}
  <div class="sec"><span>Modo CEO y simulaciones</span></div><div class="allg">${a.sims.map(card).join('')}</div>
  <div class="sec"><span>Votaciones</span></div>${a.vot.length?`<div class="allg">${a.vot.map(card).join('')}</div>`:'<div class="mu" style="margin:0 2px 12px">Cargando tus votos…</div>'}
  <div class="sec"><span>Colección de cartas</span></div><div class="allg">${a.col.map(card).join('')}</div>`}
 /* aviso al subir de nivel: shop.lgn guarda el último nivel avisado (la primera vez se fija en silencio) */
 const toast=(g,k)=>{const el=document.createElement('div');el.className='ach-toast';el.innerHTML=`<div class="tm">${g.i||'🏆'}</div><div><b style="font-size:13px;font-weight:700">¡Logro conseguido!</b><div style="font-size:12px;opacity:.85">${E(g.n)} · nivel ${['bronce','plata','oro'][k-1]||k} · ${coinOf(g,k-1)} monedas</div></div>`;document.body.appendChild(el);setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),320)},5200)};
 let chkBusy=false;
 window.lgCheck=async()=>{if(chkBusy||!S.me||S.alView||S.lgBusy||!CFG.loaded)return;const sh=shopS();if(!sh)return;let L;try{L=lgTodos().filter(g=>!g.lock)}catch(e){return}
  const cur={};L.forEach(g=>{cur[g.n]=albTier(g.v,g.t)});
  if(!sh.lgn){chkBusy=true;try{const lgn={...cur};Object.keys(sh.lgc||{}).forEach(k=>{lgn[k]=Math.max(lgn[k]||0,+sh.lgc[k]||0)});await shopSave({...sh,lgn},'')}finally{chkBusy=false}return}
  const up=L.filter(g=>cur[g.n]>(+sh.lgn[g.n]||0));if(!up.length)return;chkBusy=true;
  try{const lgn={...sh.lgn};up.forEach(g=>{lgn[g.n]=cur[g.n]});const ok=await shopSave({...sh,lgn},'');if(ok!==false)up.forEach((g,i)=>setTimeout(()=>toast(g,cur[g.n]),i*1400))}finally{chkBusy=false}};
 setInterval(()=>{try{lgCheck()}catch(e){}},5000);
 window.lgCheck.toast=toast;
 window.lgLogrosCard=()=>{if(!S.me||S.alView)return '';loadV();let g=0,t=0;try{[g,t]=lgLogrosStats()}catch(e){}
  return `<button class="card libre sm mlc" onclick="S.lgMode='logros';R();window.scrollTo(0,0)"><div class="row"><div class="lbi">🏆</div><div style="flex:1;min-width:0;text-align:left"><b style="font-size:16px">Logros</b><div class="mu">Colección, simulaciones, votaciones, visitas, ligas… Cada nivel da monedas.</div></div><span class="mlt">${g}/${t}</span></div></button>`};
 const _lv=window.ligaV;
 window.ligaV=function(){if(S.lgMode==='logros'&&S.me&&!S.alView&&!(S.simOn&&S.simR)&&!(S.mlOn&&S.mlR)){loadV();return screen()}return _lv.apply(this,arguments)};
 try{VIEW.liga=ligaV}catch(e){}

 /* ===== Admin · Logros ===== */
 if(typeof ADM_TABS!=='undefined'&&!ADM_TABS.some(x=>x[0]==='lgr'))ADM_TABS.push(['lgr','🏆 Logros']);
 const inp=(v,on,w)=>`<input type="number" min="0" value="${v}" onchange="${on}" style="width:${w||62}px;padding:6px;border-radius:8px;border:1px solid var(--bd,#3333);background:var(--bg2);color:inherit;text-align:center">`;
 const lgO=n=>{CFG.ov[n]=CFG.ov[n]||{};return CFG.ov[n]};
 const NL=()=>{const a=rawAll();return [...a.sims,...a.col,...a.vot].filter(g=>!g.lock)};
 LGCFG.setCoin=(i,v)=>{CFG.coin=CFG.coin.slice();CFG.coin[i]=Math.max(0,Math.min(100000,Math.round(+v)||0));R()};
 LGCFG.setT=(n,i,v)=>{const g=NL().find(x=>x.n===n);if(!g)return;const o=lgO(n),t=(o.t||g.t).slice();t[i]=posN(v)||t[i];o.t=fixT(t,g.t);if(o.t.join()===g.t.join())delete o.t;R()};
 LGCFG.setC=(n,i,v)=>{const o=lgO(n),c=(o.c||CFG.coin).slice();c[i]=Math.max(0,Math.min(100000,Math.round(+v)||0));o.c=c;R()};
 LGCFG.off=(n,v)=>{lgO(n).off=!!v;R()};
 LGCFG.reset=n=>{delete CFG.ov[n];R()};
 LGCFG.save=async()=>{if(!isAdmin()||CFG.busy)return;CFG.busy=true;CFG.msg='';R();
  try{Object.keys(CFG.ov).forEach(k=>{const o=CFG.ov[k];if(!o.t&&!o.c&&!o.off)delete CFG.ov[k]});const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','logros'),{coin:JSON.stringify(CFG.coin),ov:JSON.stringify(CFG.ov),ts:Date.now(),by:(S.me&&S.me.uid)||null});CFG.msg='Guardado. Se aplica a todos.'}
  catch(e){CFG.msg='No se pudo guardar: '+((e&&(e.code||e.message))||'error')}
  CFG.busy=false;R()};
 window.logrosAdminV=function(){if(!isAdmin())return '';const L=NL();
  return `<div class="sec"><span>Logros</span></div><div class="card" style="text-align:left"><b>Monedas por nivel (por defecto)</b><div class="row" style="gap:8px;margin:8px 0;align-items:center">🥉 ${inp(CFG.coin[0],'LGCFG.setCoin(0,this.value)')} 🥈 ${inp(CFG.coin[1],'LGCFG.setCoin(1,this.value)')} 🥇 ${inp(CFG.coin[2],'LGCFG.setCoin(2,this.value)')}</div>
   <div class="mu" style="font-size:12px">Cada logro puede tener sus propios umbrales y monedas. Lo ya cobrado no se toca. Las casillas marcadas «ocultar» quitan el logro para todos.</div></div>
   ${L.map(g=>{const o=CFG.ov[g.n]||{},t=fixT(o.t,g.t),c=o.c?fixC(o.c):CFG.coin,nm=JSON.stringify(g.n).replace(/"/g,'&quot;');
    return `<div class="card" style="text-align:left;${o.off?'opacity:.55':''}"><div class="row" style="gap:8px;align-items:center"><div style="flex:1;min-width:0"><b>${g.i} ${E(g.n)}</b><div class="mu" style="font-size:12px">${E(g.d)}</div></div><label class="mu" style="font-size:12px"><input type="checkbox" ${o.off?'checked':''} onchange="LGCFG.off(${nm},this.checked)"> ocultar</label></div>
    <div class="mu" style="font-size:12px;margin-top:6px">Umbrales (bronce / plata / oro)</div><div class="row" style="gap:6px">${t.map((x,i)=>inp(x,`LGCFG.setT(${nm},${i},this.value)`,78)).join('')}</div>
    <div class="mu" style="font-size:12px;margin-top:6px">Monedas</div><div class="row" style="gap:6px">${c.map((x,i)=>inp(x,`LGCFG.setC(${nm},${i},this.value)`,78)).join('')}${CFG.ov[g.n]?`<button class="btn sm s" style="margin:0;width:auto" onclick="LGCFG.reset(${nm})">Restablecer</button>`:''}</div></div>`}).join('')}
   <button class="btn" style="width:100%;margin-top:10px" ${CFG.busy?'disabled':''} onclick="LGCFG.save()">${CFG.busy?'Guardando…':'Guardar cambios'}</button>${CFG.msg?`<div class="mu" style="margin:8px 2px">${E(CFG.msg)}</div>`:''}`};
})();
