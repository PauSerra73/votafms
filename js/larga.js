/* VotaFMS · Modo CEO: partida larga.
   - Modo CEO tiene dos tipos de partida: corta (como siempre) y larga (temporadas encadenadas, una sola ranura de guardado, alineaciones propias).
   - Al cerrar la temporada, los 2 últimos de cada liga descienden: salen de su alineación y quedan vetados en esa liga la temporada siguiente.
     Los huecos los rellenas tú a mano (ascensos). El 8º queda pendiente de play-off.
   - Play-off: se juega al inicio de la temporada siguiente, antes de simular. El 8º contra un aspirante que eliges tú; el ganador se queda el puesto.
     El perdedor se trata como un descendido (vetado esa temporada en esa liga).
   - Público: según los cambios de alineación respecto a la temporada anterior hay hype, rechazo o cansancio, que sube o baja las visitas. Un buen año anterior da un pequeño arrastre.
   - Enfados: al intentar echar a un MC que se mantuvo, puede negarse y enfadarse (rinde menos esa temporada). Más probable cuanto más famoso; menos si lo traspasas.
   shop.pl = {t, lx (alineaciones), vet:{liga:{carta:última temporada vetada}}, h (historial), po:{liga:{a}} (play-offs pendientes), prev:{liga:[ids]}, pv:{liga:viralidad}, rep:{liga:n}, ang:{carta:temporada}, hp (play-offs jugados)} */
(function(){
 const E=s=>esc(s),cn=id=>{const c=ALB.find(x=>x.id===id);return c?c.n:'?'};
 const P=()=>{const p=shopS().pl;return p&&typeof p==='object'&&p.t>0?p:null};
 const isL=()=>S.lgMode==='sandbox'&&S.cmT==='larga'&&!!P();
 window.plgOn=isL;
 const nm=lg=>(nlgDef(lg)||{}).n||lg;
 /* ¿está vetada esa carta en esa liga en la temporada actual? */
 window.plgVet=(lg,cid)=>{const p=P();return !!(isL()&&p&&p.vet&&p.vet[lg]&&p.vet[lg][cid]>=p.t)};
 const vetList=lg=>{const p=P();return p&&p.vet&&p.vet[lg]?Object.keys(p.vet[lg]).filter(k=>p.vet[lg][k]>=p.t):[]};
 window.plgSetT=t=>{S.cmT=t==='larga'?'larga':'corta';R()};
 window.plgNew=async()=>{if(!S.me||S.alView||S.plBusy||P())return;S.plBusy=true;await shopSave({...shopS(),pl:{t:1,vet:{},h:[],lx:JSON.parse(JSON.stringify(shopS().lgx||{}))}},'No se pudo crear la partida.');S.plBusy=false;R()};
 window.plgDrop=async()=>{const p=P();if(!p||S.plBusy)return;if(!confirm(`¿Abandonar la partida larga? Pierdes el historial y los vetos (vas por la temporada ${p.t}). Tus cartas y las alineaciones de la partida corta no se tocan.`))return;
  const s={...shopS()};delete s.pl;S.plBusy=true;await shopSave(s,'No se pudo abandonar la partida.');S.plBusy=false;R()};
 const ids10=lg=>nlgLineup(lg).filter(Boolean);
 const avg=ids=>ids.length?ids.reduce((t,id)=>{const c=ALB.find(x=>x.id===id);return t+(c?cardOvr(c):0)},0)/ids.length:0;
 /* ---------- público: cambios respecto a la temporada anterior ---------- */
 const chg=lg=>{const p=P(),prev=p&&p.prev&&p.prev[lg];if(!prev)return null;const cur=ids10(lg),ps=new Set(prev),cs=new Set(cur),nw=cur.filter(x=>!ps.has(x)),dep=prev.filter(x=>!cs.has(x)),f=prev.filter(x=>plgVet(lg,x)).length;
  return {c:nw.length,v:Math.max(0,nw.length-f),f,nw,dep,n:cur.length}};
 const MOOD={rech:['😬','Al público no le ha gustado tanto cambio','las visitas bajarán',.85],cans:['🥱','El público está cansado de las mismas batallas','las visitas bajarán',.88],hype:['🔥','El público tiene hype para este año','las visitas subirán',1.10]};
 window.plgMood=lg=>{const p=P(),x=chg(lg),r={k:null,mult:1,arr:0,ang:[]};if(!p)return r;
  if(x&&x.n>=10){const rep=(p.rep&&p.rep[lg])||0;
   if(x.c>=6)r.k='rech';else if(x.v===0&&rep>=2)r.k='cans';else if(x.c>=1&&x.v<=2&&avg(x.nw)>=avg(x.dep))r.k='hype'}
  const pv=(p.pv&&p.pv[lg])||0;r.arr=pv>=70?.06:pv>=50?.03:0;
  r.mult=Math.max(.8,Math.min(1.15,(r.k?MOOD[r.k][3]:1)*(1+r.arr)));
  r.ang=ids10(lg).filter(id=>p.ang&&p.ang[id]===p.t);return r};
 /* opciones extra de la simulación de una liga en partida larga */
 window.plgOpt=lg=>{if(!isL())return {};const m=plgMood(lg);return {nopo:true,vmul:m.mult,angry:m.ang}};
 const moodH=lg=>{const m=plgMood(lg),o=[];if(m.k)o.push(`${MOOD[m.k][0]} ${MOOD[m.k][1]}: ${MOOD[m.k][2]}.`);if(m.arr)o.push('📈 Buen año pasado: algo más de público.');m.ang.forEach(id=>o.push(`😤 ${E(cn(id))} está molest@: rendirá menos.`));return o};
 /* ---------- enfados ---------- */
 const FAME={com:.1,rar:.2,esp:.3,epi:.45,leg:.65,his:.75};
 /* ¿deja el MC la liga? Un MC que se mantuvo puede negarse y enfadarse. moving: lo traspasas a otra liga (se niega menos) */
 window.plgLeave=async(lg,cid,moving)=>{const p=P();if(!isL()||!p||!p.prev||!(p.prev[lg]||[]).includes(cid))return true;
  if(p.ang&&p.ang[cid]===p.t)return true;
  const c=ALB.find(x=>x.id===cid),q=(FAME[c&&c.r]||.2)*(moving?.4:1);
  if(Math.random()>=q)return true;
  await shopSave({...shopS(),pl:{...p,ang:{...(p.ang||{}),[cid]:p.t}}},'No se pudo guardar.');
  try{achFail(`Has intentado echar a ${cn(cid)} y está molest@. Va a rendir menos esta temporada.`)}catch(e){}return false};
 /* ---------- play-off al inicio de la temporada ---------- */
 const pend=()=>{const p=P();return p&&p.po?Object.keys(p.po).filter(lg=>nlgHas(lg)&&p.po[lg]&&p.po[lg].a&&nlgLineup(lg).includes(p.po[lg].a)):[]};
 const rivales=lg=>{const p=P(),a=p.po[lg].a,ids=nlgLineup(lg),i=ids.indexOf(a),own=albOwn();
  return ALBP.filter(c=>own[c.id]&&c.id!==a&&!ids.includes(c.id)&&!nlgWhere(c.id,'__')&&!plgVet(lg,c.id)&&i>=0&&nlgCan(nlgDef(lg),ids,i,c.id)).sort((x,y)=>cardOvr(y)-cardOvr(x))};
 window.plgPick=lg=>{S.plgPk=lg;R()};window.plgPickClose=()=>{S.plgPk=null;R()};
 window.plgRival=(lg,id)=>{S.plgRv=S.plgRv||{};S.plgRv[lg]=id;S.plgPk=null;R()};
 window.plgPlay=async lg=>{const p=P();if(!p||!p.po||!p.po[lg]||S.plBusy)return;const a=p.po[lg].a,b=(S.plgRv||{})[lg];
  const cand=rivales(lg);if(b&&!cand.some(c=>c.id===b))return;
  const sh=shopS();let w=a,res=null;const vet={...(p.vet||{})},lx={...nlgLx()};
  if(b){const o=simPlayoff(a,b,Math.floor(Math.random()*4294967295));res={qa:o.res.qa,qb:o.res.qb,pa:o.res.pa,pb:o.res.pb};if(!o.ok)w=b}
  if(w===b&&b){lx[lg]=nlgLineup(lg).map(x=>x===a?b:x);vet[lg]={...(vet[lg]||{}),[a]:p.t}}
  const po={...p.po};delete po[lg];
  const np={...p,lx,vet,po,hp:[...(p.hp||[]),{t:p.t,lg,a,b:b||null,w,r:res}].slice(-30)};
  S.plBusy=true;const ok=await shopSave({...sh,pl:np},'No se pudo guardar el play-off.');S.plBusy=false;
  if(ok){S.plgRes=S.plgRes||{};S.plgRes[lg]={a,b:b||null,w,r:res};if(S.plgRv)delete S.plgRv[lg]}R()};
 const poH=lg=>{const p=P(),res=(S.plgRes||{})[lg];
  if(res){return `<div class="mls on" style="margin-bottom:10px"><b>🏟️ Play-off · ${E(nm(lg))}</b><div class="mu" style="font-size:12.5px;margin-top:4px">${res.b?`${E(cn(res.a))} ${res.r?res.r.qa+'-'+res.r.qb:''} ${E(cn(res.b))}. `:''}${res.w===res.a?`${E(cn(res.a))} mantiene su puesto${res.b?'':' (sin rival)'}.`:`${E(cn(res.b))} se queda el puesto y ${E(cn(res.a))} desciende (vetado esta temporada).`}</div></div>`}
  if(!p||!p.po||!p.po[lg]||!nlgLineup(lg).includes(p.po[lg].a))return '';
  const a=p.po[lg].a,b=(S.plgRv||{})[lg],cand=rivales(lg);
  return `<div class="mls" style="margin-bottom:10px"><b>🏟️ Play-off · ${E(nm(lg))}</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Antes de la primera batalla: el 8º del año pasado contra un aspirante que eliges tú. El ganador se queda el puesto esta temporada.</div>
   <div class="row" style="gap:10px;align-items:center;justify-content:center"><div style="width:30%">${albCard(ALB.find(c=>c.id===a),0)}</div><b>vs</b><div style="width:30%">${b&&cand.some(c=>c.id===b)?albCard(ALB.find(c=>c.id===b),0):`<button class="xis" style="width:100%;aspect-ratio:3/4" onclick="plgPick('${lg}')" ${cand.length?'':'disabled'}>+</button>`}</div></div>
   ${b&&cand.some(c=>c.id===b)?`<button class="btn s sm" style="margin:8px 0 0" onclick="plgPick('${lg}')">Cambiar aspirante</button>`:''}
   ${cand.length?'':'<div class="mu" style="font-size:12px;margin-top:6px">No tienes ninguna carta libre que pueda ocupar ese puesto: se mantiene sin play-off.</div>'}
   <button class="btn" style="margin:10px 0 0" ${S.plBusy||(cand.length&&!(b&&cand.some(c=>c.id===b)))?'disabled':''} onclick="plgPlay('${lg}')">${cand.length?'Jugar play-off':'Mantener'}</button></div>`};
 const pickSheet=()=>{const lg=S.plgPk,p=P();if(!lg||!p||!p.po||!p.po[lg])return '';
  return `<div class="ov" onclick="plgPickClose()"><div class="sh" onclick="event.stopPropagation()" role="dialog" aria-label="Elegir aspirante"><b style="font-size:18px">Aspirante · ${E(nm(lg))}</b><div class="mu" style="font-size:12px;margin:4px 0">Cartas tuyas que no están en ninguna alineación.</div><div class="xipick">${rivales(lg).map(c=>`<button onclick="plgRival('${lg}','${c.id}')">${albCard(c,0)}</button>`).join('')}</div><button class="btn s" style="margin-top:8px" onclick="plgPickClose()">Cerrar</button></div></div>`};
 /* no se puede simular una liga con el play-off sin jugar */
 const _sg=window.simGo,_mg=window.mlGo;
 const block=lgs=>{const pd=pend().filter(l=>lgs.includes(l));if(!pd.length)return false;try{achFail('Antes juega el play-off de '+pd.map(nm).join(', ')+'.')}catch(e){}return true};
 if(_sg)window.simGo=function(){if(isL()&&S.lgSel&&block([S.lgSel]))return;return _sg.apply(this,arguments)};
 if(_mg)window.mlGo=function(){if(isL()&&block(nlgUnlocked()))return;return _mg.apply(this,arguments)};
 /* en la partida larga no se vacía ni se reordena la liga de golpe: «Mis mejores» solo rellena huecos */
 const _xc=window.xiClear,_xa=window.xiAuto;
 window.xiClear=function(){if(isL()&&S.lgSel){try{achFail('En la partida larga no se puede vaciar la liga: échalos de uno en uno.')}catch(e){}return}return _xc.apply(this,arguments)};
 window.xiAuto=async function(){if(!(isL()&&S.lgSel))return _xa.apply(this,arguments);
  const lg=S.lgSel,d=nlgDef(lg),ids=nlgLineup(lg).slice(),own=albOwn(),srt=ALBP.filter(c=>own[c.id]&&!ids.includes(c.id)&&!nlgWhere(c.id,lg)&&!plgVet(lg,c.id)).sort((x,y)=>cardOvr(y)-cardOvr(x));
  ids.forEach((x,i)=>{if(x)return;const c=srt.find(z=>nlgCan(d,ids,i,z.id));if(c){ids[i]=c.id;srt.splice(srt.indexOf(c),1)}});
  await shopSave(nlgLxPut(shopS(),{...nlgLx(),[lg]:ids}),'No se pudo guardar tu liga.');R()};
 /* resultados de la temporada que acaba de terminar (una liga o la multiliga) */
 const fin=()=>{const M=S.mlR;if(S.mlOn&&M&&M.ev&&(S.mlE||0)>=M.ev.length)return {src:M,list:M.Ls.map(l=>({lg:l.id,s:l.s}))};
  const s=S.simR;if(S.simOn&&s&&s.lg&&s.J&&(S.simJ||0)>=s.J.length+(s.po?1:0))return {src:s,list:[{lg:s.lg,s}]};return null};
 window.plgClose=async()=>{const p=P(),r=fin();if(!p||!r||r.src.plDone||S.plBusy)return;
  const dsc=r.list.map(({s})=>s.T[0].slice(-2).filter(x=>!x.p.cpu).map(x=>x.p.n)).flat();
  if(!confirm(`¿Cerrar la temporada ${p.t}?${dsc.length?` Descienden: ${dsc.join(', ')}. Quedan fuera de su liga y vetados la temporada siguiente.`:''} El 8º juega el play-off al inicio de la siguiente.`))return;
  const sh=shopS(),lx={...nlgLx()},vet=JSON.parse(JSON.stringify(p.vet||{})),rec={},po={...(p.po||{})},prev={...(p.prev||{})},pv={...(p.pv||{})},rep={...(p.rep||{})};
  r.list.forEach(({lg,s})=>{const T=s.T[0],desc=T.slice(-2).filter(x=>!x.p.cpu).map(x=>x.p.id),x=chg(lg);
   rep[lg]=x&&x.n>=10&&x.v===0?(rep[lg]||0)+1:0;
   prev[lg]=nlgLineup(lg).filter(Boolean);pv[lg]=s.vir?s.vir.v:0;
   lx[lg]=nlgLineup(lg).map(id=>desc.includes(id)?null:id);
   vet[lg]={...(vet[lg]||{})};Object.keys(vet[lg]).forEach(k=>{if(vet[lg][k]<=p.t)delete vet[lg][k]});desc.forEach(id=>vet[lg][id]=p.t+1);
   const e8=T[7]&&!T[7].p.cpu?T[7].p.id:null;if(e8)po[lg]={a:e8};else delete po[lg];
   rec[lg]={c:s.champ&&s.champ.id,d:desc,p:e8}});
  const ang={};Object.keys(p.ang||{}).forEach(k=>{if(p.ang[k]>p.t)ang[k]=p.ang[k]});
  const np={...p,lx,t:p.t+1,vet,po,prev,pv,rep,ang,h:[...(p.h||[]),{t:p.t,r:rec}].slice(-30)};
  S.plBusy=true;const ok=await shopSave({...sh,pl:np},'No se pudo cerrar la temporada.');S.plBusy=false;
  if(ok){S.plgRes=null;S.plgRv=null;r.src.plDone={t:p.t,d:r.list.map(({lg})=>({lg,n:nm(lg),d:rec[lg].d,p:rec[lg].p}))}}R()};
 const closeH=()=>{const p=P(),r=fin();if(!p||!r)return '';
  if(r.src.plDone){const d=r.src.plDone;return `<div class="mls on" style="margin-top:12px"><b>✅ Temporada ${d.t} cerrada</b><div class="mu" style="font-size:12.5px;margin-top:4px">${d.d.map(x=>`${E(x.n)}: ${x.d.length?'descienden '+x.d.map(cn).map(E).join(' y '):'sin descensos'}${x.p?`; ${E(cn(x.p))} juega el play-off`:''}`).join('<br>')}<br>Ya estás en la temporada ${d.t+1}: juega los play-offs y rellena los huecos de tus ligas (los descendidos están vetados en la suya).</div></div>`}
  return `<div class="mls" style="margin-top:12px"><b>Partida larga · temporada ${p.t}</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Cierra la temporada para aplicar los descensos y pasar a la siguiente.</div><button class="btn" style="margin:0" ${S.plBusy?'disabled':''} onclick="plgClose()">🏁 Cerrar temporada ${p.t}</button></div>`};
 const stripH=lg=>{const p=P(),v=vetList(lg),vac=10-ids10(lg).length,mo=moodH(lg);
  return `${poH(lg)}<div class="mlf"><span>Partida larga</span><b>Temporada ${p.t}</b>${v.map(id=>`<em>🚫 ${E(cn(id))}</em>`).join('')}</div>${v.length?`<div class="mu" style="font-size:12px;margin:-4px 2px 10px">Vetados esta temporada por descender: no pueden jugar aquí (sí en otra liga). Vuelven la temporada siguiente.</div>`:''}
  ${vac>0&&p.prev&&p.prev[lg]?`<div class="mu" style="font-size:12.5px;margin:0 2px 10px">Ascensos: te faltan ${vac} ${vac===1?'plaza':'plazas'}. Elige quién sube.</div>`:''}
  ${mo.length?`<div class="mls" style="margin-bottom:10px;font-size:13px">${mo.join('<br>')}</div>`:''}`};
 const typeH=()=>{const p=P(),l=S.cmT==='larga';
  const tabs=`<div class="albar" style="margin-top:0"><button class="${l?'':'on'}" onclick="plgSetT('corta')">Partida corta</button><button class="${l?'on':''}" onclick="plgSetT('larga')">Partida larga</button></div>`;
  if(!l)return tabs+`<div class="mu" style="margin:-4px 2px 12px;font-size:12.5px">Una liga (o multiliga) y hasta el final.</div>`;
  if(!p)return tabs+`<div class="mls"><b>Partida larga</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Temporadas encadenadas con una ranura de guardado y alineaciones propias. Al acabar cada temporada, los 2 últimos de cada liga descienden y quedan vetados la siguiente; el 8º juega un play-off. Tú eliges quién sube. El público reacciona a tus cambios.</div><button class="btn" style="margin:0" ${S.plBusy?'disabled':''} onclick="plgNew()">Empezar partida larga</button></div>`;
  const h=(p.h||[]).slice(-3).reverse().map(x=>`T${x.t}: ${Object.keys(x.r).map(lg=>`${E(nm(lg))} · ${E(x.r[lg].c?cn(x.r[lg].c):'–')}`).join(' · ')}`).join('<br>');
  const pd=pend(),mo=nlgUnlocked().map(lg=>({lg,m:moodH(lg)})).filter(x=>x.m.length).map(x=>`<b>${E(nm(x.lg))}</b>: ${x.m.join(' ')}`);
  return tabs+`<div class="mls on"><div class="row" style="gap:10px;align-items:center"><div style="flex:1;min-width:0;text-align:left"><b>Temporada ${p.t}</b><div class="mu" style="font-size:12px">${h?'Campeones recientes:<br>'+h:'Aún no has cerrado ninguna temporada.'}</div></div><button class="btn s sm" style="margin:0;width:auto" onclick="plgDrop()">Abandonar</button></div>
   ${pd.length?`<div class="mu" style="font-size:12.5px;margin-top:8px">🏟️ Play-offs pendientes: ${pd.map(l=>E(nm(l))).join(', ')}. Entra en la liga para jugarlo.</div>`:''}${mo.length?`<div class="mu" style="font-size:12px;margin-top:8px">${mo.join('<br>')}</div>`:''}</div>`};
 const _lv=window.ligaV;
 window.ligaV=function(){const h=_lv.apply(this,arguments);if(typeof h!=='string'||!S.me||S.alView)return h;
  if(S.mlOn&&S.mlR||S.simOn&&S.simR){return isL()?h.replace(/<button class="btn s" style="margin-top:12px" onclick="simGo\(\)">[^<]*<\/button>/,'')+closeH():h}
  if(S.lgMode!=='sandbox')return h;
  if(S.lgSel)return isL()?h.replace('<div class="mlf',stripH(S.lgSel)+'<div class="mlf')+pickSheet():h;
  return h.replace(/(<h1 class="pg">🧪 Modo CEO<\/h1>)/,'$1'+typeH())};
 try{VIEW.liga=ligaV}catch(e){}
})();
