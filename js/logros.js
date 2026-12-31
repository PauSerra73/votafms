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
   {i:'🏆',n:'Campeón',d:'Ligas ganadas con una de tus cartas',v:num('wins'),t:[3,15,50]},
   {i:'🛂',n:'Intruso',d:'Ligas nacionales ganadas por un extranjero',v:num('winsExt'),t:[1,5,20]},
   {i:'🌐',n:'Pasaporte',d:'Ligas nacionales distintas ganadas',v:(Array.isArray(st.winLgs)?st.winLgs:[]).length,t:[1,3,7]},
   {i:'🥉',n:'Campeón humilde',d:'Ligas ganadas por un MC de rareza común',v:num('winCom'),t:[1,3,10]},
   {i:'📉',n:'Caída de un grande',d:'Cartas legendarias o históricas que descienden',v:num('relegLeg'),t:[1,5,15]},
   {i:'😮‍💨',n:'Salvado por los pelos',d:'Play Offs ganados por el 8º',v:num('poSaved'),t:[1,5,15]},
   {i:'⬇️',n:'Play Off fatal',d:'Descensos en el Play Off',v:num('poDesc'),t:[1,5,15]},
   {i:'📈',n:'Viral',d:'Máxima viralidad de una liga',v:num('maxVir'),t:[50,80,95]},
   {i:'▶️',n:'Pelotazo',d:'Visitas en una sola batalla',v:num('maxView'),t:[100000,1000000,5000000],f:fv},
   {i:'🌍',n:'Fenómeno',d:'Visitas totales de una sola liga',v:num('maxTot'),t:[1e6,1e7,5e7],f:fv},
   {i:'💰',n:'Cobrador',d:'Monedas cobradas por las visitas',v:num('vrCoins'),t:[500,5000,25000]},
   {i:'🗓️',n:'Temporadas',d:'Temporadas multiliga completadas',v:num('seasons'),t:[1,5,20]},
   {i:'🌎',n:'FMS Inter',d:'Ediciones de la FMS Inter jugadas',v:num('inter'),t:[1,5,15]},
   {i:'🎭',n:'Intruso internacional',d:'FMS Inter ganadas por un extranjero de su liga',v:num('interExt'),t:[1,3,10]},
   {i:'🔓',n:'Magnate',d:'Ligas nacionales desbloqueadas',v:nlgUnlocked().length,t:[2,4,7]},
   {i:'📋',n:'Alineaciones',d:'Ligas con sus 10 cartas completas',v:ready,t:[1,3,7]}]}
 const all=()=>({sims:sims(),col:albLogros(albOwn())});
 const stats=L=>{let g=0,t=0;L.forEach(x=>{g+=albTier(x.v,x.t);t+=x.t.length});return [g,t]};
 window.lgLogrosStats=()=>{const a=all(),x=stats(a.sims),y=stats(a.col);return [x[0]+y[0],x[1]+y[1]]};
 const card=g=>{const k=albTier(g.v,g.t),nx=g.t[k],f=g.f||(x=>x),pr=nx?Math.min(100,Math.round(g.v*100/nx)):100;
  return `<div class="alg"><div class="alh"><i>${g.i}</i><div><b>${E(g.n)}</b><span>${E(g.d)}</span></div><div class="alt3"><u class="${k>0?'b':''}"></u><u class="${k>1?'p':''}"></u><u class="${k>2?'o':''}"></u></div></div><div class="alcn" style="margin:8px 0 0!important"><span class="alpb"><i style="width:${pr}%"></i></span><span class="mu" style="font-size:12px">${f(g.v)}${nx?' / '+f(nx):' · ¡completo!'}</span></div></div>`};
 function screen(){const a=all(),[g,t]=lgLogrosStats();
  return `<button class="back" onclick="S.lgMode=null;R();window.scrollTo(0,0)">${ico('back',18)} Cajón Desastre</button><h1 class="pg">🏆 Logros</h1>
  <div class="mu" style="margin:-8px 2px 12px">Tres niveles por logro (bronce, plata y oro). Llevas <b>${g}/${t}</b> niveles.</div>
  <div class="sec"><span>Modo CEO y simulaciones</span></div><div class="allg">${a.sims.map(card).join('')}</div>
  <div class="sec"><span>Colección de cartas</span></div><div class="allg">${a.col.map(card).join('')}</div>`}
 window.lgLogrosCard=()=>{if(!S.me||S.alView)return '';let g=0,t=0;try{[g,t]=lgLogrosStats()}catch(e){}
  return `<button class="card libre sm mlc" onclick="S.lgMode='logros';R();window.scrollTo(0,0)"><div class="row"><div class="lbi">🏆</div><div style="flex:1;min-width:0;text-align:left"><b style="font-size:16px">Logros</b><div class="mu">Colección, simulaciones, visitas, ligas… Cada logro tiene 3 niveles.</div></div><span class="mlt">${g}/${t}</span></div></button>`};
 const _lv=window.ligaV;
 window.ligaV=function(){if(S.lgMode==='logros'&&S.me&&!S.alView&&!(S.simOn&&S.simR)&&!(S.mlOn&&S.mlR))return screen();return _lv.apply(this,arguments)};
 try{VIEW.liga=ligaV}catch(e){}
})();
