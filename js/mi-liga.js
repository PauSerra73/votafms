/* VotaFMS · Cajón Desastre con modos.
   - Modo carrera (beta, solo admin): empiezas con una carta común y compites en torneos por fases (js/carrera.js).
   - Modo CEO: ligas nacionales con todas las cartas que quieras (máx. 2 extranjeros por liga). La primera es gratis y el resto se desbloquea con monedas.
   - Liga Rápida: la liga de 10 de siempre, sin cupos.
   - Torneo Rápido: eliminatoria de 8 o de 16 con tus cartas (y 🤖 si faltan), sin cupos. */
(function(){
 const _lv=window.ligaV,E=s=>esc(s);
 const coinI=()=>'<i class="coin"></i>';
 const back=(to,t)=>`<button class="back" onclick="${to}">${ico('back',18)} ${t}</button>`;
 const modeCard=(ic,t,d,tag,on,dis)=>`<button class="card libre sm mlc${dis?' dis':''}" ${dis?'disabled':`onclick="${on}"`}><div class="row"><div class="lbi">${ic}</div><div style="flex:1;min-width:0;text-align:left"><b style="font-size:16px">${t}</b><div class="mu">${d}</div></div>${tag?`<span class="mlt${dis?' fu':''}">${tag}</span>`:''}</div></button>`;
 /* iconos oscuros (los emojis amarillos no se ven sobre el degradado amarillo) */
 const svgI=p=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#2a2008" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
 const BOLT=svgI('<path d="M13 2 4 14h6l-1 8 9-12h-6z" fill="#2a2008"/>'),BRK=svgI('<path d="M3 5h5v4H3zM3 15h5v4H3zM16 10h5v4h-5zM8 7h3v10H8M11 12h5"/>');
 function homeH(){const n=nlgUnlocked().length;
  return `<h1 class="pg">⭐ Cajón Desastre</h1><div class="mu" style="margin:-8px 2px 14px">Elige cómo quieres jugar.</div>
  ${window.lgLogrosCard?lgLogrosCard():''}
  ${modeCard('🏁','Modo carrera','Empiezas con una carta común y creces como freestyler: torneos regionales, nacionales e internacionales.',isAdmin()?'Beta':'Próximamente',isAdmin()?"S.lgMode='carrera';R();window.scrollTo(0,0)":'',!isAdmin())}
  ${modeCard('🧪','Modo CEO','Monta tu liga nacional con todas las cartas que quieras. Máximo 2 extranjeros por liga.',`${n}/${nlgList().length} ligas`,"S.lgMode='sandbox';S.lgSel=null;R();window.scrollTo(0,0)")}
  ${modeCard(BOLT,'Liga Rápida','Tu liga de 10 con cualquier carta, sin cupos ni ligas. Simula una FMS al momento.','',"S.lgMode='rapida';S.lgSel=null;R();window.scrollTo(0,0)")}
  ${modeCard(BRK,'Torneo Rápido','Eliminatoria de 8 o de 16 con tus cartas, sin cupos. Cuartos u octavos, semifinales y final.','',"S.lgMode='torneo';S.lgSel=null;R();window.scrollTo(0,0)")}`}
 const rule=d=>d.i==='ca'?'Caribe: caben sin límite todos los MCs de países sin liga propia; los limitados son los de las otras 6 ligas.':d.i==='ar'?'Los uruguayos no cuentan como extranjeros.':d.i==='co'?'Los venezolanos no cuentan como extranjeros.':'';
 function sandboxH(){const un=nlgUnlocked(),first=un.length===0,price=nlgPrice(),bal=coinBal(),can=nlgList().length>un.length;
  const row=d=>{const has=un.includes(d.i),ids=nlgLineup(d.i),n=ids.filter(Boolean).length,f=nlgFcount(d,ids),r=rule(d),ok=first||bal>=price;
   return `<div class="mls${has?' on':''}"><div class="row" style="gap:10px;align-items:center">${logo(L.find(l=>l.i===d.i),34)}<div style="flex:1;min-width:0;text-align:left"><b>${E(d.n)}</b><div class="mu" style="font-size:12px">${has?`${n}/10 cartas · ${f}/${NLG_MAXF} extranjeros`:E(r||'Máximo '+NLG_MAXF+' extranjeros.')}</div></div>
    ${has?`<button class="btn sm" style="margin:0;width:auto" onclick="S.lgSel='${d.i}';R();window.scrollTo(0,0)">Jugar</button>`:`<button class="btn s sm${ok?'':' no'}" style="margin:0;width:auto" ${ok?`onclick="nlgUnlock('${d.i}')"`:'disabled'}>${first?'Elegir gratis':`${coinI()} ${price}`}</button>`}</div>
    ${has&&r?`<div class="mu" style="font-size:11.5px;margin-top:6px">${E(r)}</div>`:''}${!has&&!first&&!ok?`<div class="mu" style="font-size:11.5px;margin-top:6px">Te faltan ${price-bal} monedas.</div>`:''}</div>`};
  const inter=un.length>=NLG_INTER_MIN;
  return `${back("S.lgMode=null;R()",'Cajón Desastre')}<h1 class="pg">🧪 Modo CEO</h1>
  <div class="mu" style="margin:-8px 2px 12px">${first?'<b>Elige tu liga gratuita.</b> Las demás se desbloquean con monedas, cada una más cara que la anterior.':'Cada liga tiene su propia alineación de 10. Máximo '+NLG_MAXF+' extranjeros por liga.'}</div>
  <div class="mlbal"><span>Tu saldo</span><b>${coinI()} ${bal}</b>${!first&&can?`<span style="margin-left:auto">Próxima liga: <b>${coinI()} ${price}</b></span>`:''}</div>
  ${window.mlCardH?mlCardH():''}
  ${nlgList().map(row).join('')}
  <div class="mls inter${inter?'':' lk'}"><div class="row" style="gap:10px;align-items:center"><div class="lbi" style="flex:0 0 auto">${logo(L.find(l=>l.i==='in'),34)}</div><div style="flex:1;min-width:0;text-align:left"><b>FMS Inter</b><div class="mu" style="font-size:12px">${inter?'Con 4 ligas listas, la temporada multiliga incluye 2 cortes internacionales (tras la J4 y la J9) y la FMS Inter de 16.':`Desbloquea ${NLG_INTER_MIN} ligas nacionales (${Math.min(un.length,NLG_INTER_MIN)}/${NLG_INTER_MIN}).`}</div></div><span class="mlt${inter?'':' fu'}">${inter?'Activa':'🔒'}</span></div></div>`}
 function leagueHead(d){const ids=nlgLineup(d.i),f=nlgFcount(d,ids),ext=ids.map(id=>id&&ALB.find(c=>c.id===id)).filter(c=>c&&nlgForeign(d,c));
  return `${back("S.lgSel=null;R();window.scrollTo(0,0)",'Ligas')}<div class="mlh">${logo(L.find(l=>l.i===d.i),44)}<div style="flex:1;min-width:0"><h1 class="pg" style="margin:0">${E(d.n)}</h1><div class="mu" style="font-size:12px">${rule(d)?E(rule(d)):'Máximo '+NLG_MAXF+' extranjeros.'}</div></div></div>
  <div class="mlf${f>=NLG_MAXF?' full':''}"><span>Extranjeros</span><b>${f}/${NLG_MAXF}</b>${ext.map(c=>`<em>${albFlag(c.p0||c.p)} ${E(c.n)}</em>`).join('')}</div>`}
 /* viralidad: se calcula con tu line up y sube con medias altas, cartas de más rareza y variedad de estilos */
 function vlBoxH(){const ids=S.lgSel?nlgLineup(S.lgSel):(shopS().xi||[]).slice(0,10),r=vlOfIds(ids),cs=ids.map(id=>id&&ALB.find(c=>c.id===id)).filter(Boolean),
  avgOv=cs.length?cs.reduce((t,c)=>t+cardOvr(c),0)/cs.length:0,avgFm=cs.length?r.fam*10/cs.length:0,typ=cs.length?vlViews({ov:avgOv,fm:avgFm,tp:''},{ov:avgOv,fm:avgFm,tp:''},r.v,{},0):0,
  m=(t,v)=>`<div class="vlm"><span>${t}</span><i><u style="width:${v}%"></u></i><b>${v}</b></div>`,tips=[];
  if(r.n<10)tips.push(S.lgSel?`Completa los 10 huecos: los vacíos puntúan 0 (${r.n}/10).`:`Tienes ${r.n}/10 cartas: los huecos vacíos puntúan 0 y la simulación los rellena con cartas al azar.`);
  if(r.rep.length)tips.push(`Tienes 4 o más cartas del mismo estilo (${esc(r.rep.join(', '))}): repetir tanto un estilo resta ${r.pen}.`);
  else if(r.n>=5&&r.nst<6)tips.push(`Tienes ${r.nst} estilo${r.nst===1?'':'s'} distinto${r.nst===1?'':'s'}: con 7 la variedad es máxima.`);
  if(r.n>=5&&r.niv<60)tips.push('Cartas con más media suben el nivel.');
  const lvl=r.v>=75?'🔥 Liga viral':r.v>=50?'📈 Liga con tirón':r.v>=25?'🙂 Liga normal':'😴 Liga fría';
  return `<div class="vlb"><div class="vlh"><b>📈 Viralidad de la liga</b><span class="vln">${r.v}<small>/100</small></span></div><div class="vlbar"><i style="width:${r.v}%"></i></div><div class="vlq">${lvl}${typ?` · visitas típicas por batalla ≈ <b>${fmtViews(typ)}</b>`:''}</div>
  ${m('Nivel',r.niv)}${m('Fama',r.fam)}${m('Variedad',r.va)}
  <div class="mu" style="font-size:12px;margin-top:8px">Más viralidad, más visitas: se revelan junto a los puntos de cada batalla, y al acabar cada liga cobras monedas según las visitas totales (una vez al día por liga).${tips.length?'<br>'+tips.join('<br>'):''}</div></div>`}
 const withVl=h=>typeof h==='string'&&h.indexOf('<div class="smw">')>=0?h.replace('<div class="smw">',vlBoxH()+'<div class="smw">'):h;
 window.ligaV=function(){
  if(!S.me||S.alView||(S.simOn&&S.simR))return _lv.apply(this,arguments);
  const m=S.lgMode;
  if(m==='sandbox'&&S.lgSel){const d=nlgDef(S.lgSel);if(d&&nlgHas(d.i)){const h=_lv.apply(this,arguments);return typeof h==='string'?withVl(h.replace(/<h1 class="pg">[^<]*<\/h1>/,leagueHead(d))):h}S.lgSel=null}
  if(m==='sandbox')return sandboxH();
  if(m==='rapida'){S.lgSel=null;const h=_lv.apply(this,arguments);return typeof h==='string'?(h.replace(/<h1 class="pg">[^<]*<\/h1>/,`${back("S.lgMode=null;R();window.scrollTo(0,0)",'Cajón Desastre')}<h1 class="pg">Liga Rápida</h1>`)):h}
  if(m==='torneo'){S.lgSel=null;const h=_lv.apply(this,arguments);return typeof h==='string'?h.replace(/<h1 class="pg">[^<]*<\/h1>/,`${back("S.lgMode=null;R();window.scrollTo(0,0)",'Cajón Desastre')}<h1 class="pg">🏆 Torneo Rápido</h1>`):h}
  if(m==='carrera'&&window.carreraH&&isAdmin()){S.lgSel=null;return carreraH()}
  S.lgSel=null;return homeH()};
 try{VIEW.liga=ligaV}catch(e){}
 /* tocar «Cajón Desastre» en la barra estando ya dentro vuelve al menú de modos */
 const _go=go;go=function(v){if(v==='liga'&&S.v==='liga'&&!S.simOn){S.lgMode=null;S.lgSel=null}return _go.apply(this,arguments)};
})();
