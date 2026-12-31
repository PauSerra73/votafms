/* VotaFMS · Modo CEO: partida larga (fase 1).
   - Modo CEO tiene dos tipos de partida: corta (como siempre: una liga o multiliga y se acabó) y larga (temporadas encadenadas, una sola ranura de guardado).
   - Al cerrar la temporada, los 2 últimos de cada liga descienden: salen de su alineación y quedan vetados en esa liga durante la temporada siguiente (pueden volver a la otra).
     Puedes traspasarlos a otra liga. Los huecos los rellenas tú a mano.
   - La partida larga tiene sus propias alineaciones (shop.pl.lx): al empezar copia las de la corta y desde ahí son independientes.
   - Se guarda en shop.pl = {t: temporada actual, lx: alineaciones, vet: {liga: {carta: último nº de temporada en que está vetada}}, h: historial}.
   - Pendiente (fases siguientes): play-off al inicio de la siguiente temporada, público (hype/rechazo/cansancio) y enfados. */
(function(){
 const E=s=>esc(s),cn=id=>{const c=ALB.find(x=>x.id===id);return c?c.n:'?'};
 const P=()=>{const p=shopS().pl;return p&&typeof p==='object'&&p.t>0?p:null};
 const isL=()=>S.lgMode==='sandbox'&&S.cmT==='larga'&&!!P();
 window.plgOn=isL;
 /* ¿está vetada esa carta en esa liga en la temporada actual? */
 window.plgVet=(lg,cid)=>{const p=P();return !!(isL()&&p&&p.vet&&p.vet[lg]&&p.vet[lg][cid]>=p.t)};
 const vetList=lg=>{const p=P();return p&&p.vet&&p.vet[lg]?Object.keys(p.vet[lg]).filter(k=>p.vet[lg][k]>=p.t):[]};
 window.plgSetT=t=>{S.cmT=t==='larga'?'larga':'corta';R()};
 window.plgNew=async()=>{if(!S.me||S.alView||S.plBusy||P())return;S.plBusy=true;await shopSave({...shopS(),pl:{t:1,vet:{},h:[],lx:JSON.parse(JSON.stringify(shopS().lgx||{}))}},'No se pudo crear la partida.');S.plBusy=false;R()};
 window.plgDrop=async()=>{const p=P();if(!p||S.plBusy)return;if(!confirm(`¿Abandonar la partida larga? Pierdes el historial y los vetos (vas por la temporada ${p.t}). Tus cartas y las alineaciones de la partida corta no se tocan.`))return;
  const s={...shopS()};delete s.pl;S.plBusy=true;await shopSave(s,'No se pudo abandonar la partida.');S.plBusy=false;R()};
 /* resultados de la temporada que acaba de terminar (una liga o la multiliga) */
 const fin=()=>{const M=S.mlR;if(S.mlOn&&M&&M.ev&&(S.mlE||0)>=M.ev.length)return {src:M,list:M.Ls.map(l=>({lg:l.id,s:l.s}))};
  const s=S.simR;if(S.simOn&&s&&s.lg&&s.J&&(S.simJ||0)>=s.J.length+(s.po?1:0))return {src:s,list:[{lg:s.lg,s}]};return null};
 window.plgClose=async()=>{const p=P(),r=fin();if(!p||!r||r.src.plDone||S.plBusy)return;
  const dsc=r.list.map(({s})=>s.T[0].slice(-2).filter(x=>!x.p.cpu).map(x=>x.p.n)).flat();
  if(!confirm(`¿Cerrar la temporada ${p.t}?${dsc.length?` Descienden: ${dsc.join(', ')}. Quedan fuera de su liga y vetados la temporada siguiente.`:''}`))return;
  const sh=shopS(),lx={...nlgLx()},vet=JSON.parse(JSON.stringify(p.vet||{})),rec={};
  r.list.forEach(({lg,s})=>{const T=s.T[0],desc=T.slice(-2).filter(x=>!x.p.cpu).map(x=>x.p.id);
   lx[lg]=nlgLineup(lg).map(id=>desc.includes(id)?null:id);
   vet[lg]={...(vet[lg]||{})};Object.keys(vet[lg]).forEach(k=>{if(vet[lg][k]<=p.t)delete vet[lg][k]});desc.forEach(id=>vet[lg][id]=p.t+1);
   rec[lg]={c:s.champ&&s.champ.id,d:desc,p:T[7]&&!T[7].p.cpu?T[7].p.id:null}});
  const np={...p,lx,t:p.t+1,vet,h:[...(p.h||[]),{t:p.t,r:rec}].slice(-30)};
  S.plBusy=true;const ok=await shopSave({...sh,pl:np},'No se pudo cerrar la temporada.');S.plBusy=false;
  if(ok){r.src.plDone={t:p.t,d:r.list.map(({lg,s})=>({lg,n:(nlgDef(lg)||{}).n||lg,d:rec[lg].d}))}}R()};
 const closeH=()=>{const p=P(),r=fin();if(!p||!r)return '';
  if(r.src.plDone){const d=r.src.plDone;return `<div class="mls on" style="margin-top:12px"><b>✅ Temporada ${d.t} cerrada</b><div class="mu" style="font-size:12.5px;margin-top:4px">${d.d.map(x=>`${E(x.n)}: ${x.d.length?'descienden '+x.d.map(cn).map(E).join(' y '):'sin descensos'}`).join('<br>')}<br>Ya estás en la temporada ${d.t+1}: rellena los huecos vacíos de tus ligas (los descendidos están vetados en la suya).</div></div>`}
  return `<div class="mls" style="margin-top:12px"><b>Partida larga · temporada ${p.t}</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Cierra la temporada para aplicar los descensos y pasar a la siguiente.</div><button class="btn" style="margin:0" ${S.plBusy?'disabled':''} onclick="plgClose()">🏁 Cerrar temporada ${p.t}</button></div>`};
 const stripH=lg=>{const p=P(),v=vetList(lg);return `<div class="mlf"><span>Partida larga</span><b>Temporada ${p.t}</b>${v.map(id=>`<em>🚫 ${E(cn(id))}</em>`).join('')}</div>${v.length?`<div class="mu" style="font-size:12px;margin:-4px 2px 10px">Vetados esta temporada por descender: no pueden jugar aquí (sí en otra liga). Vuelven la temporada siguiente.</div>`:''}`};
 const typeH=()=>{const p=P(),l=S.cmT==='larga';
  const tabs=`<div class="albar" style="margin-top:0"><button class="${l?'':'on'}" onclick="plgSetT('corta')">Partida corta</button><button class="${l?'on':''}" onclick="plgSetT('larga')">Partida larga</button></div>`;
  if(!l)return tabs+`<div class="mu" style="margin:-4px 2px 12px;font-size:12.5px">Una liga (o multiliga) y hasta el final.</div>`;
  if(!p)return tabs+`<div class="mls"><b>Partida larga</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Temporadas encadenadas con una ranura de guardado. Al acabar cada temporada, los 2 últimos de cada liga descienden y quedan vetados en ella la temporada siguiente. Tú eliges quién los sustituye.</div><button class="btn" style="margin:0" ${S.plBusy?'disabled':''} onclick="plgNew()">Empezar partida larga</button></div>`;
  const h=(p.h||[]).slice(-3).reverse().map(x=>`T${x.t}: ${Object.keys(x.r).map(lg=>`${E((nlgDef(lg)||{}).n||lg)} · ${E(x.r[lg].c?cn(x.r[lg].c):'–')}`).join(' · ')}`).join('<br>');
  return tabs+`<div class="mls on"><div class="row" style="gap:10px;align-items:center"><div style="flex:1;min-width:0;text-align:left"><b>Temporada ${p.t}</b><div class="mu" style="font-size:12px">${h?'Campeones recientes:<br>'+h:'Aún no has cerrado ninguna temporada.'}</div></div><button class="btn s sm" style="margin:0;width:auto" onclick="plgDrop()">Abandonar</button></div></div>`};
 const _lv=window.ligaV;
 window.ligaV=function(){const h=_lv.apply(this,arguments);if(typeof h!=='string'||!S.me||S.alView)return h;
  if(S.mlOn&&S.mlR||S.simOn&&S.simR){return isL()?h.replace(/<button class="btn s" style="margin-top:12px" onclick="simGo\(\)">[^<]*<\/button>/,'')+closeH():h}
  if(S.lgMode!=='sandbox')return h;
  if(S.lgSel)return isL()?h.replace('<div class="mlf',stripH(S.lgSel)+'<div class="mlf'):h;
  return h.replace(/(<h1 class="pg">🧪 Modo CEO<\/h1>)/,'$1'+typeH())};
 try{VIEW.liga=ligaV}catch(e){}
})();
