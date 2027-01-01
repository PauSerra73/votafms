/* VotaFMS · Modo CEO: partida larga.
   - Modo CEO tiene dos tipos de partida: corta (como siempre) y larga (temporadas encadenadas, una sola ranura de guardado, alineaciones propias).
   - Cada temporada se simula como siempre y se cierra: queda guardado el campeón de cada liga y se pasa a la siguiente.
   - Vida o Muerte opcional (con o sin reglas de liga): una batalla antes de la liga por un cupo. Eliges quién defiende su plaza y el aspirante; el ganador se queda el cupo.
   - Opcional («Reglas de liga», se elige al empezar): descensos y Vida o Muerte obligatorio del 8º.
       · Al cerrar, los 2 últimos de cada liga descienden: salen de su alineación y quedan vetados en esa liga la temporada siguiente. Los huecos los rellenas tú.
       · El 8º juega un Vida o Muerte al inicio de la siguiente temporada, antes de simular: contra un aspirante que eliges tú; el ganador se queda el cupo, el perdedor desciende (vetado).
   shop.pl = {t, lx (alineaciones), rl (reglas de liga), h (historial), vet:{liga:{carta:última temporada vetada}}, po:{liga:{a}} (pendientes), hp} */
(function(){
 const E=s=>esc(s),cn=id=>{const c=ALB.find(x=>x.id===id);return c?c.n:'?'};
 /* PARTIDA LARGA CERRADA hasta nuevo aviso («Próximamente»): sin window.LARGA_BETA no hay partida, ni reglas, ni vetos, ni Vida o Muerte. Lo guardado en shop.pl no se toca. */
 const LARGA_ON=()=>window.LARGA_BETA===true; /* solo los tests lo activan */
 const P=()=>{if(!LARGA_ON())return null;const p=shopS().pl;return p&&typeof p==='object'&&p.t>0?p:null};
 const isL=()=>S.lgMode==='sandbox'&&S.cmT==='larga'&&!!P();
 const RL=()=>{const p=P();return !!(isL()&&p&&p.rl)};
 window.plgOn=isL;
 const nm=lg=>(nlgDef(lg)||{}).n||lg;
 /* ¿está vetada esa carta en esa liga en la temporada actual? (solo con reglas de liga) */
 window.plgVet=(lg,cid)=>{const p=P();return !!(RL()&&p.vet&&p.vet[lg]&&p.vet[lg][cid]>=p.t)};
 const vetList=lg=>{const p=P();return RL()&&p.vet&&p.vet[lg]?Object.keys(p.vet[lg]).filter(k=>p.vet[lg][k]>=p.t):[]};
 window.plgSetT=t=>{S.cmT=(LARGA_ON()&&t==='larga')?'larga':'corta';R()};
 window.plgRl=v=>{S.plRl=!!v};
 window.plgNew=async()=>{if(!S.me||S.alView||S.plBusy||P())return;S.plBusy=true;await shopSave({...shopS(),pl:{t:1,rl:!!S.plRl,vet:{},h:[],lx:JSON.parse(JSON.stringify(shopS().lgx||{}))}},'No se pudo crear la partida.');S.plBusy=false;R()};
 window.plgDrop=async()=>{const p=P();if(!p||S.plBusy)return;if(!confirm(`¿Abandonar la partida larga? Pierdes el historial (vas por la temporada ${p.t}). Tus cartas y las alineaciones de la partida corta no se tocan.`))return;
  const s={...shopS()};delete s.pl;S.plBusy=true;await shopSave(s,'No se pudo abandonar la partida.');S.plBusy=false;R()};
 const ids10=lg=>nlgLineup(lg).filter(Boolean);
 /* opciones extra de la simulación de una liga: con reglas de liga el Vida o Muerte se juega al inicio de la temporada y no al final */
 window.plgOpt=lg=>RL()?{nopo:true}:{};
 /* ---------- Vida o Muerte al inicio de la temporada ---------- */
 const pend=()=>{const p=P();return RL()&&p.po?Object.keys(p.po).filter(lg=>nlgHas(lg)&&p.po[lg]&&p.po[lg].a&&nlgLineup(lg).includes(p.po[lg].a)):[]};
 const rivales=(lg,a)=>{const ids=nlgLineup(lg),i=ids.indexOf(a),own=albOwn();
  return ALBP.filter(c=>own[c.id]&&c.id!==a&&!ids.includes(c.id)&&!nlgWhere(c.id,'__')&&!plgVet(lg,c.id)&&i>=0&&nlgCan(nlgDef(lg),ids,i,c.id)).sort((x,y)=>cardOvr(y)-cardOvr(x))};
 /* quién defiende: el 8º obligatorio (reglas de liga) o el que elijas en un Vida o Muerte opcional */
 const poA=lg=>{const p=P();if(RL()&&p.po&&p.po[lg]&&p.po[lg].a&&nlgLineup(lg).includes(p.po[lg].a))return {a:p.po[lg].a,f:true};const d=(S.plgDef||{})[lg];return d&&S.plgVo&&S.plgVo[lg]&&nlgLineup(lg).includes(d)?{a:d,f:false}:null};
 window.plgVoOpen=(lg,v)=>{S.plgVo=S.plgVo||{};S.plgVo[lg]=!!v;if(!v){if(S.plgDef)delete S.plgDef[lg];if(S.plgRv)delete S.plgRv[lg]}R()};
 window.plgPickDef=lg=>{S.plgPd=lg;R()};window.plgPickDefClose=()=>{S.plgPd=null;R()};
 window.plgDef=(lg,id)=>{S.plgDef=S.plgDef||{};S.plgDef[lg]=id;if(S.plgRv)delete S.plgRv[lg];S.plgPd=null;R()};
 window.plgPick=lg=>{S.plgPk=lg;R()};window.plgPickClose=()=>{S.plgPk=null;R()};
 window.plgRival=(lg,id)=>{S.plgRv=S.plgRv||{};S.plgRv[lg]=id;S.plgPk=null;R()};
 window.plgPlay=async lg=>{const p=P(),pa=p&&poA(lg);if(!p||!pa||S.plBusy)return;const a=pa.a,b=(S.plgRv||{})[lg];
  const cand=rivales(lg,a);if(b&&!cand.some(c=>c.id===b))return;
  const sh=shopS();let w=a,res=null;const vet={...(p.vet||{})},lx={...nlgLx()};
  if(b){const o=simPlayoff(a,b,Math.floor(Math.random()*4294967295));res={qa:o.res.qa,qb:o.res.qb,pa:o.res.pa,pb:o.res.pb};if(!o.ok)w=b}
  if(w===b&&b){lx[lg]=nlgLineup(lg).map(x=>x===a?b:x);if(RL())vet[lg]={...(vet[lg]||{}),[a]:p.t}}
  const po={...(p.po||{})};if(pa.f)delete po[lg];
  const np={...p,lx,vet,po,hp:[...(p.hp||[]),{t:p.t,lg,a,b:b||null,w,r:res}].slice(-30)};
  /* para los logros: batallas de Vida o Muerte jugadas, aspirantes que quitan el cupo y (las obligatorias) 8º salvados o descendidos */
  const rc=b?{vom:1,...(w===b?{vomUp:1}:{}),...(pa.f?(w===a?{poSaved:1}:{poDesc:1}):{})}:{};
  S.plBusy=true;const ok=await shopSave({...sh,pl:np,st:lgStMerge(sh.st,rc)},'No se pudo guardar la batalla.');S.plBusy=false;
  if(ok){S.plgRes=S.plgRes||{};S.plgRes[lg]={a,b:b||null,w,r:res};if(S.plgRv)delete S.plgRv[lg];if(S.plgVo)delete S.plgVo[lg];if(S.plgDef)delete S.plgDef[lg]}R()};
 const poH=lg=>{const p=P(),res=(S.plgRes||{})[lg],pa=poA(lg);let h='';
  if(res)h+=`<div class="mls on" style="margin-bottom:10px"><b>⚔️ Vida o Muerte · ${E(nm(lg))}</b><div class="mu" style="font-size:12.5px;margin-top:4px">${res.b?`${E(cn(res.a))} ${res.r?res.r.qa+'-'+res.r.qb:''} ${E(cn(res.b))}. `:''}${res.w===res.a?`${E(cn(res.a))} mantiene su cupo${res.b?'':' (sin rival)'}.`:`${E(cn(res.b))} se queda el cupo y ${E(cn(res.a))} sale de la liga${RL()?' (vetado esta temporada)':''}.`}</div></div>`;
  if(!pa){if(!ids10(lg).length)return h;
   if(S.plgVo&&S.plgVo[lg])return h+`<div class="mls" style="margin-bottom:10px"><b>⚔️ Vida o Muerte · ${E(nm(lg))}</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Una batalla antes de la liga por un cupo. Elige quién defiende su plaza.</div><button class="btn" style="margin:0 0 6px" onclick="plgPickDef('${lg}')">Elegir MC que defiende</button><button class="btn s sm" style="margin:0" onclick="plgVoOpen('${lg}',false)">Cancelar</button></div>`;
   return h+`<button class="btn s sm" style="margin:0 0 10px" onclick="plgVoOpen('${lg}',true)">⚔️ Vida o Muerte (opcional)</button>`}
  const a=pa.a,b=(S.plgRv||{})[lg],cand=rivales(lg,a),okb=b&&cand.some(c=>c.id===b);
  return h+`<div class="mls" style="margin-bottom:10px"><b>⚔️ Vida o Muerte · ${E(nm(lg))}</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">${pa.f?'Una batalla antes de la liga por un cupo: el 8º del año pasado contra un aspirante que eliges tú.':'Una batalla antes de la liga por un cupo: tu MC contra un aspirante que eliges tú.'} El ganador se queda el cupo esta temporada.</div>
   <div class="row" style="gap:10px;align-items:center;justify-content:center"><div style="width:30%">${albCard(ALB.find(c=>c.id===a),0)}</div><b>vs</b><div style="width:30%">${okb?albCard(ALB.find(c=>c.id===b),0):`<button class="xis" style="width:100%;aspect-ratio:3/4" onclick="plgPick('${lg}')" ${cand.length?'':'disabled'}>+</button>`}</div></div>
   ${okb?`<button class="btn s sm" style="margin:8px 0 0" onclick="plgPick('${lg}')">Cambiar aspirante</button>`:''}
   ${pa.f?'':`<button class="btn s sm" style="margin:8px 0 0" onclick="plgPickDef('${lg}')">Cambiar defensor</button>`}
   ${cand.length?'':'<div class="mu" style="font-size:12px;margin-top:6px">No tienes ninguna carta libre que pueda ocupar ese cupo.</div>'}
   <button class="btn" style="margin:10px 0 0" ${S.plBusy||!cand.length||!okb?'disabled':''} onclick="plgPlay('${lg}')">Jugar Vida o Muerte</button>${pa.f&&!cand.length?`<button class="btn s" style="margin:6px 0 0" onclick="plgPlay('${lg}')">Mantener sin batalla</button>`:''}${pa.f?'':`<button class="btn s sm" style="margin:6px 0 0" onclick="plgVoOpen('${lg}',false)">Cancelar</button>`}</div>`};
 const pickSheet=()=>{const lg=S.plgPk||S.plgPd,p=P();if(!lg||!p)return '';
  if(S.plgPd){return `<div class="ov" onclick="plgPickDefClose()"><div class="sh" onclick="event.stopPropagation()" role="dialog" aria-label="Elegir defensor"><b style="font-size:18px">Defensor · ${E(nm(lg))}</b><div class="mu" style="font-size:12px;margin:4px 0">MC de tu liga que defiende su plaza.</div><div class="xipick">${ids10(lg).map(id=>`<button onclick="plgDef('${lg}','${id}')">${albCard(ALB.find(c=>c.id===id),0)}</button>`).join('')}</div><button class="btn s" style="margin-top:8px" onclick="plgPickDefClose()">Cerrar</button></div></div>`}
  const pa=poA(lg);if(!pa)return '';
  return `<div class="ov" onclick="plgPickClose()"><div class="sh" onclick="event.stopPropagation()" role="dialog" aria-label="Elegir aspirante"><b style="font-size:18px">Aspirante · ${E(nm(lg))}</b><div class="mu" style="font-size:12px;margin:4px 0">Cartas tuyas que no están en ninguna alineación.</div><div class="xipick">${rivales(lg,pa.a).map(c=>`<button onclick="plgRival('${lg}','${c.id}')">${albCard(c,0)}</button>`).join('')}</div><button class="btn s" style="margin-top:8px" onclick="plgPickClose()">Cerrar</button></div></div>`};
 /* no se puede simular una liga con el Vida o Muerte sin jugar */
 const _sg=window.simGo,_mg=window.mlGo;
 const block=lgs=>{const pd=pend().filter(l=>lgs.includes(l));if(!pd.length)return false;try{achFail('Antes juega el Vida o Muerte de '+pd.map(nm).join(', ')+'.')}catch(e){}return true};
 if(_sg)window.simGo=function(){if(isL()&&S.lgSel&&block([S.lgSel]))return;return _sg.apply(this,arguments)};
 if(_mg)window.mlGo=function(){if(isL()&&block(nlgUnlocked()))return;return _mg.apply(this,arguments)};
 /* resultados de la temporada que acaba de terminar (una liga o la multiliga) */
 const fin=()=>{const M=S.mlR;if(S.mlOn&&M&&M.ev&&(S.mlE||0)>=M.ev.length)return {src:M,list:M.Ls.map(l=>({lg:l.id,s:l.s}))};
  const s=S.simR;if(S.simOn&&s&&s.lg&&s.J&&(S.simJ||0)>=s.J.length+(s.po?1:0))return {src:s,list:[{lg:s.lg,s}]};return null};
 window.plgClose=async()=>{const p=P(),r=fin();if(!p||!r||r.src.plDone||S.plBusy)return;
  const rl=!!p.rl,dsc=rl?r.list.map(({s})=>s.T[0].slice(-2).filter(x=>!x.p.cpu).map(x=>x.p.n)).flat():[];
  if(!confirm(`¿Cerrar la temporada ${p.t}?${dsc.length?` Descienden: ${dsc.join(', ')}. Quedan fuera de su liga y vetados la temporada siguiente. El 8º juega el Vida o Muerte al inicio de la siguiente.`:''}`))return;
  const sh=shopS(),lx={...nlgLx()},vet=JSON.parse(JSON.stringify(p.vet||{})),rec={},po={...(p.po||{})};
  r.list.forEach(({lg,s})=>{const T=s.T[0];rec[lg]={c:s.champ&&s.champ.id,d:[],p:null};
   if(!rl)return;
   const desc=T.slice(-2).filter(x=>!x.p.cpu).map(x=>x.p.id);
   lx[lg]=nlgLineup(lg).map(id=>desc.includes(id)?null:id);
   vet[lg]={...(vet[lg]||{})};Object.keys(vet[lg]).forEach(k=>{if(vet[lg][k]<=p.t)delete vet[lg][k]});desc.forEach(id=>vet[lg][id]=p.t+1);
   const e8=T[7]&&!T[7].p.cpu?T[7].p.id:null;if(e8)po[lg]={a:e8};else delete po[lg];
   rec[lg].d=desc;rec[lg].p=e8});
  const np={...p,lx,t:p.t+1,vet,po,h:[...(p.h||[]),{t:p.t,r:rec}].slice(-30)};
  S.plBusy=true;const ok=await shopSave({...sh,pl:np,st:lgStMerge(sh.st,{lgSeasons:1})},'No se pudo cerrar la temporada.');S.plBusy=false;
  if(ok){S.plgRes=null;S.plgRv=null;r.src.plDone={t:p.t,rl,d:r.list.map(({lg})=>({lg,n:nm(lg),c:rec[lg].c,d:rec[lg].d,p:rec[lg].p}))}}R()};
 const closeH=()=>{const p=P(),r=fin();if(!p||!r)return '';
  if(r.src.plDone){const d=r.src.plDone;return `<div class="mls on" style="margin-top:12px"><b>✅ Temporada ${d.t} cerrada</b><div class="mu" style="font-size:12.5px;margin-top:4px">${d.d.map(x=>`${E(x.n)}: campeón ${E(x.c?cn(x.c):'–')}${d.rl?`; ${x.d.length?'descienden '+x.d.map(cn).map(E).join(' y '):'sin descensos'}${x.p?`; ${E(cn(x.p))} juega el Vida o Muerte`:''}`:''}`).join('<br>')}<br>Ya estás en la temporada ${d.t+1}.${d.rl?' Juega los Vida o Muerte y rellena los huecos de tus ligas.':''}</div></div>`}
  return `<div class="mls" style="margin-top:12px"><b>Partida larga · temporada ${p.t}</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Cierra la temporada para guardar el campeón y pasar a la siguiente.</div><button class="btn" style="margin:0" ${S.plBusy?'disabled':''} onclick="plgClose()">🏁 Cerrar temporada ${p.t}</button></div>`};
 const stripH=lg=>{const p=P(),v=vetList(lg),vac=10-ids10(lg).length;
  return `${poH(lg)}<div class="mlf"><span>Partida larga</span><b>Temporada ${p.t}</b>${v.map(id=>`<em>🚫 ${E(cn(id))}</em>`).join('')}</div>${v.length?`<div class="mu" style="font-size:12px;margin:-4px 2px 10px">Vetados esta temporada por descender: no pueden jugar aquí (sí en otra liga). Vuelven la temporada siguiente.</div>`:''}
  ${RL()&&vac>0&&p.t>1?`<div class="mu" style="font-size:12.5px;margin:0 2px 10px">Ascensos: te faltan ${vac} ${vac===1?'plaza':'plazas'}. Elige quién sube.</div>`:''}`};
 const typeH=()=>{const p=P(),l=LARGA_ON()&&S.cmT==='larga';
  const tabs=`<div class="albar" style="margin-top:0"><button class="${l?'':'on'}" onclick="plgSetT('corta')">Partida corta</button>${LARGA_ON()?`<button class="${l?'on':''}" onclick="plgSetT('larga')">Partida larga</button>`:`<button disabled style="opacity:.55">🔒 Partida larga · Próximamente</button>`}</div>`;
  if(!l)return tabs+`<div class="mu" style="margin:-4px 2px 12px;font-size:12.5px">Una liga (o multiliga) y hasta el final.</div>`;
  if(!p)return tabs+`<div class="mls"><b>Partida larga</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Temporadas encadenadas con una ranura de guardado y alineaciones propias: simulas, cierras la temporada y sigues con la siguiente. Antes de cada liga puedes jugar un Vida o Muerte por un cupo.</div>
   <label style="display:flex;gap:8px;align-items:flex-start;text-align:left;font-size:12.5px;margin-bottom:10px"><input type="checkbox" ${S.plRl?'checked':''} onchange="plgRl(this.checked)" style="width:auto;flex:none;margin:2px 0 0"><span><b>Reglas de liga</b> (opcional): los 2 últimos descienden y quedan vetados una temporada; el 8º juega un Vida o Muerte contra un aspirante antes de la liga.</span></label>
   <button class="btn" style="margin:0" ${S.plBusy?'disabled':''} onclick="plgNew()">Empezar partida larga</button></div>`;
  const h=(p.h||[]).slice(-3).reverse().map(x=>`T${x.t}: ${Object.keys(x.r).map(lg=>`${E(nm(lg))} · ${E(x.r[lg].c?cn(x.r[lg].c):'–')}`).join(' · ')}`).join('<br>');
  const pd=pend();
  return tabs+`<div class="mls on"><div class="row" style="gap:10px;align-items:center"><div style="flex:1;min-width:0;text-align:left"><b>Temporada ${p.t}</b> <span class="mu" style="font-size:12px">· ${p.rl?'con reglas de liga':'sin reglas de liga'}</span><div class="mu" style="font-size:12px">${h?'Campeones recientes:<br>'+h:'Aún no has cerrado ninguna temporada.'}</div></div><button class="btn s sm" style="margin:0;width:auto" onclick="plgDrop()">Abandonar</button></div>
   ${pd.length?`<div class="mu" style="font-size:12.5px;margin-top:8px">⚔️ Vida o Muerte pendiente: ${pd.map(l=>E(nm(l))).join(', ')}. Entra en la liga para jugarlo.</div>`:''}</div>`};
 const _lv=window.ligaV;
 window.ligaV=function(){const h=_lv.apply(this,arguments);if(typeof h!=='string'||!S.me||S.alView)return h;
  if(S.mlOn&&S.mlR||S.simOn&&S.simR){return isL()?h.replace(/<button class="btn s" style="margin-top:12px" onclick="simGo\(\)">[^<]*<\/button>/,'')+closeH():h}
  if(S.lgMode!=='sandbox')return h;
  if(S.lgSel)return isL()?h.replace('<div class="mlf',stripH(S.lgSel)+'<div class="mlf')+pickSheet():h;
  return h.replace(/(<h1 class="pg">🧪 Modo CEO<\/h1>)/,'$1'+typeH())};
 try{VIEW.liga=ligaV}catch(e){}
})();
