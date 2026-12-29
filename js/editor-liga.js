/* ===== 0.19.7 · Editar la liga desde su propia pantalla (admin y colaboradores de calendario) =====
   - Corregir el nombre de un MC: alias por liga que vale para todas las temporadas, los votos ya emitidos y los vídeos.
   - Sustituto (2026), exhibición (todas las temporadas), quitar batallas y editar/añadir batallas de una jornada de 2026.
   Las ediciones de 2026 se guardan en el calendario (config/calendar) y el resto en config/edits. */
(function(){
 if(typeof lgv!=='function'||typeof ED==='undefined')return;
 const ED_O={};
 const rn=lg=>n=>edRen(lg,n);
 function edApply(){try{
  const lgs=Object.keys(ED.names).filter(k=>Object.keys(ED.names[k]||{}).length);
  lgs.forEach(lg=>{const f=rn(lg);
   Object.keys(SEASON_JOR).filter(k=>k.split('|')[0]===lg).forEach(k=>SEASON_JOR[k].forEach(j=>(j.b||[]).forEach(b=>{b[0]=f(b[0]);b[1]=f(b[1])})));
   [LINEUP,LINEUP19,LINEUP20,LINEUP21,LINEUP24,LINEUP25].forEach(o=>{if(o&&Array.isArray(o[lg]))o[lg]=o[lg].map(f)});
   [LINEUP17,LINEUP18es,LINEUP18ar].forEach((arr,i)=>{const w=i<2?'es':'ar';if(w===lg&&Array.isArray(arr))arr.splice(0,arr.length,...arr.map(f))});
   if(typeof GRP23!=='undefined'&&GRP23[lg]){['A','B'].forEach(g=>{if(Array.isArray(GRP23[lg][g]))GRP23[lg][g]=GRP23[lg][g].map(f)})}
   CAL.forEach(e=>{if(e.i!==lg)return;if(Array.isArray(e.lu))e.lu=e.lu.map(f);
    (e.b||[]).forEach((b,j)=>{if(typeof b==='string'){const p=b.split(/ vs /i);if(p.length===2){const x=f(p[0].trim()),y=f(p[1].trim());e.b[j]=x+' vs '+y}}
     else if(b&&typeof b==='object'){b.a=f(b.a);b.b=f(b.b);if(b.xa)b.xa=f(b.xa);if(b.xb)b.xb=f(b.xb)}})})});
  Object.keys(ED.ex||{}).forEach(k=>{const [lg,t,ji,bi]=k.split('|'),J=SEASON_JOR[lg+'|'+t],b=J&&J[+ji]&&J[+ji].b[+bi];if(!b)return;
   if(!(k in ED_O))ED_O[k]=b[2];b[2]=ED.ex[k]?true:(ED_O[k]===true?false:ED_O[k])});
 }catch(e){console.error('edApply',e)}}
 window.edApply=edApply;

 /* ---------- Persistencia ---------- */
 B.loadEdits=async()=>{const fm=FB.fm,d=await fm.getDoc(fm.doc(FB.db,'config','edits'));return d.exists()&&d.data().ed?JSON.parse(d.data().ed):null};
 B.saveEdits=async()=>{const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','edits'),{ed:JSON.stringify(ED),ts:Date.now(),by:S.me.uid})};
 window.edSync=async()=>{try{const o=await B.loadEdits();if(o){ED.names=o.names||{};ED.ex=o.ex||{};edApply();R()}}catch(e){}};
 const _cs=window.calSync;
 window.calSync=async function(){const r=await _cs.apply(this,arguments);edApply();try{R()}catch(e){}return r};

 /* Los vídeos ya guardados con el nombre antiguo siguen saliendo con el nombre nuevo */
 const edLinks=o=>{try{Object.keys(ED.names).forEach(lg=>{const m=ED.names[lg];if(!m||!Object.keys(m).length)return;
  Object.keys(o).forEach(k=>{const p=k.split('|');if(!(p[1]===lg||(p[0]==='2017'&&lg==='es')))return;let ch=false;
   const q=p.map((x,i)=>{if(i<(p[0]==='2017'?1:2))return x;const r=m[nrm(x)];if(r&&r[0]!==x){ch=true;return r[0]}return x});
   if(ch){const k2=q.join('|');if(!(k2 in o))o[k2]=o[k]}})})}catch(e){}return o};
 window.edLinks=edLinks;
 const _gl=B.getLinks;B.getLinks=async function(){return edLinks(await _gl.apply(this,arguments))};

 /* ---------- Operaciones ---------- */
 const clearCaches=()=>{try{[_KC,_LC].forEach(c=>Object.keys(c).forEach(k=>delete c[k]))}catch(e){}};
 function edAddName(lg,old,nw){const m=ED.names[lg]=ED.names[lg]||{};
  Object.keys(m).forEach(k=>{if(nrm(m[k][0])===nrm(old))m[k][0]=nw});
  if(m[nrm(old)])m[nrm(old)][0]=nw;else m[nrm(old)]=[nw,old]}
 const mkO=(e,j)=>{const b=e.b[j];if(b&&typeof b==='object')return b;const o=batOf(e,b),n={a:o.a,b:o.b};e.b[j]=n;return n};
 const gv=id=>((document.getElementById(id)||{}).value||'').trim();
 const showErr=(s,m)=>{s.err=m;s.busy=false;const el=document.getElementById('ederr'),bt=document.getElementById('edGo');if(el){el.textContent=m;el.style.display=m?'block':'none'}if(bt){bt.disabled=false;bt.textContent='Guardar'}};
 const busy=s=>{s.busy=true;showErr(s,'');s.busy=true;const bt=document.getElementById('edGo');if(bt){bt.disabled=true;bt.textContent='Guardando…'}};
 const flash=m=>{S.edMsg=m;R();setTimeout(()=>{if(S.edMsg===m){S.edMsg='';try{R()}catch(e){}}},4000)};
 async function persist(cal,eds){if(cal)await B.saveCal();if(eds)await B.saveEdits()}

 window.edToggle=()=>{S.lgEdit=!S.lgEdit;R()};
 window.edClose=()=>{S.edSheet=null;R()};
 window.edBat=(t,x,y,z,w)=>{if(!canCal())return;S.edSheet=t==='c'?{t:'c',ci:+x,bi:+y}:{t:'s',lg:x,season:y,ji:+z,bi:+w};R()};
 window.edJor=ci=>{if(!canCal())return;S.edSheet={t:'j',ci:+ci};R()};

 window.edSaveBat=async()=>{const s=S.edSheet;if(!s||s.busy||!canCal())return;
  let lg,curA,curB;
  if(s.t==='c'){const e=CAL[s.ci],o=e&&batOf(e,e.b[s.bi]);if(!o)return;lg=e.i;curA=o.a;curB=o.b}
  else{const J=SEASON_JOR[s.lg+'|'+s.season],b=J&&J[s.ji]&&J[s.ji].b[s.bi];if(!b)return;lg=s.lg;curA=b[0];curB=b[1]}
  const nA=gv('edA'),nB=gv('edB'),xa=gv('edXA'),xb=gv('edXB'),ex=!!(document.getElementById('edEx')||{}).checked;
  if(!nA||!nB||nrm(nA)===nrm(nB))return showErr(s,'Pon dos MCs distintos.');
  const ren=[];if(nA!==curA)ren.push([curA,nA]);if(nB!==curB)ren.push([curB,nB]);
  if(ren.length&&!confirm(ren.map(r=>'«'+r[0]+'» → «'+r[1]+'»').join('\n')+'\n\nEl cambio vale para toda la liga (todas las temporadas), con sus votos y vídeos. ¿Seguir?'))return;
  busy(s);
  try{
   ren.forEach(r=>edAddName(lg,r[0],r[1]));
   let calD=false,edD=ren.length>0;
   if(ren.length){edApply();clearCaches();calD=CAL.some(e=>e.i===lg)}
   if(s.t==='c'){const e=CAL[s.ci],o=mkO(e,s.bi);
    if((xa&&(nrm(xa)===nrm(o.a)||nrm(xa)===nrm(o.b)))||(xb&&(nrm(xb)===nrm(o.a)||nrm(xb)===nrm(o.b)))){throw new Error('El sustituto tiene que ser otro MC distinto de los dos de la batalla.')}
    if(xa)o.xa=xa;else delete o.xa;if(xb)o.xb=xb;else delete o.xb;
    if(ex)o.ex=1;else delete o.ex;calD=true}
   else{const k=s.lg+'|'+s.season+'|'+s.ji+'|'+s.bi,b=SEASON_JOR[s.lg+'|'+s.season][s.ji].b[s.bi];
    if(!(k in ED_O))ED_O[k]=b[2];const was=b[2]===true;
    if(ex!==was){if(ex===(ED_O[k]===true)){delete ED.ex[k];b[2]=ED_O[k]}else ED.ex[k]=ex?1:0;edD=true}
    edApply()}
   await persist(calD,edD);
   S.edSheet=null;flash('✓ Guardado. Ya lo ven todos.');
  }catch(e){showErr(s,(e&&e.message)||'No se pudo guardar.')}};

 window.edDelBat=async()=>{const s=S.edSheet;if(!s||s.t!=='c'||s.busy||!canCal())return;const e=CAL[s.ci];if(!e||!e.b[s.bi])return;
  const o=batOf(e,e.b[s.bi]);if(!confirm('¿Quitar «'+o.a+' vs '+o.b+'» de la jornada?'))return;
  busy(s);try{e.b.splice(s.bi,1);await persist(true,false);S.edSheet=null;flash('✓ Batalla quitada.')}catch(x){showErr(s,'No se pudo guardar.')}};

 window.edSaveJor=async()=>{const s=S.edSheet;if(!s||s.t!=='j'||s.busy||!canCal())return;const e=CAL[s.ci];if(!e)return;
  const n=gv('edJn'),dt=(document.getElementById('edJd')||{}).value||'',sd=gv('edJs'),add=((document.getElementById('edJb')||{}).value||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
  if(!n)return showErr(s,'La jornada necesita un nombre.');
  const bad=add.filter(x=>x.split(/ vs /i).length!==2||x.split(/ vs /i).some(y=>!y.trim()));
  if(bad.length)return showErr(s,'Formato: «MC A vs MC B», una por línea. Revisa: '+bad[0]);
  busy(s);
  try{e.n=n;if(typeof ceSet==='function'){ceSet(s.ci,'dt',dt)}else{e.dt=dt}e.s=sd;
   const lg=e.i,f=rn(lg);add.forEach(x=>{const p=x.split(/ vs /i);e.b.push(f(p[0].trim())+' vs '+f(p[1].trim()))});
   await persist(true,false);S.edSheet=null;flash('✓ Jornada guardada.')}
  catch(x){showErr(s,'No se pudo guardar.')}};

 /* ---------- Pantalla de liga ---------- */
 const inp='width:100%;margin:0 0 8px;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit';
 const _lgv=lgv;
 window.lgv=lgv=function(){let h=_lgv.apply(this,arguments);if(!canCal())return h;
  const bar=`<div class="edbar"><button class="btn s sm${S.lgEdit?' on':''}" onclick="edToggle()" aria-pressed="${!!S.lgEdit}">${S.lgEdit?'✓ Terminar de editar':'✏️ Editar liga'}</button>${S.lgEdit?'<span class="mu">Toca ✏️ en una batalla o jornada.</span>':''}${S.edMsg?`<span class="edok">${esc(S.edMsg)}</span>`:''}</div>`;
  h=h.replace('<div class="lgmain">','<div class="lgmain">'+bar);
  if(S.lgEdit)h=h.replace(/(<button class="bat" onclick="(startBat|startSeasonBat)\(([^)]*)\)">[\s\S]*?<\/button>)/g,(m,btn,fn,args)=>`<div class="edwrap">${btn}<button class="edpen" onclick="edBat(${fn==='startBat'?"'c',"+args:"'s',"+args})" aria-label="Editar batalla">✏️</button></div>`);
  return h};
 try{VIEW.lg=lgv}catch(e){}
 const _jh=window.jHeadH;
 window.jHeadH=jHeadH=function(k,lab,fecha,sub){let h=_jh.apply(this,arguments);
  if(S.lgEdit&&canCal()){const p=String(k).split('|');if(p[1]==='2026'){const ci=CAL.map((e,i)=>({e,i})).filter(x=>x.e.i===p[0])[+p[2]];if(ci)h+=`<div class="edjr"><button class="btn s sm" onclick="edJor(${ci.i})">✏️ Editar jornada</button></div>`}}
  return h};

 /* ---------- Hoja de edición ---------- */
 window.edSheetH=function(){const s=S.edSheet;if(!s)return '';const err=`<div id="ederr" class="card" style="margin:0 0 10px;color:var(--ac);display:${s.err?'block':'none'}">${esc(s.err||'')}</div>`;
  const foot=(del)=>`${err}<button id="edGo" class="btn" onclick="${s.t==='j'?'edSaveJor()':'edSaveBat()'}">Guardar</button>${del?`<button class="btn s" style="margin-top:8px" onclick="edDelBat()">Quitar esta batalla</button>`:''}<button class="btn s" style="margin-top:8px" onclick="edClose()">Cancelar</button>`;
  if(s.t==='j'){const e=CAL[s.ci];if(!e)return '';
   return `<div class="ov" onclick="edClose()"><div class="sh" onclick="event.stopPropagation()" role="dialog" aria-label="Editar jornada"><b style="font-size:18px">Editar jornada</b>
   <div class="mu" style="margin:10px 0 4px">Nombre</div><input id="edJn" value="${esc(e.n)}" style="${inp}">
   <div class="mu" style="margin:0 0 4px">Fecha</div><input id="edJd" type="date" value="${esc(e.dt||'')}" style="${inp}">
   <div class="mu" style="margin:0 0 4px">Sede</div><input id="edJs" value="${esc(e.s&&!/confirmar/i.test(e.s)?e.s:'')}" placeholder="Ciudad o recinto" style="${inp}">
   <div class="mu" style="margin:0 0 4px">Añadir batallas (una por línea: MC A vs MC B)</div><textarea id="edJb" rows="3" style="${inp}"></textarea>
   ${foot(false)}</div></div>`}
  let a,b,xa='',xb='',ex=false,c26=s.t==='c',nt;
  if(c26){const e=CAL[s.ci],o=e&&batOf(e,e.b[s.bi]);if(!o)return '';a=o.a;b=o.b;xa=o.xa;xb=o.xb;ex=!!o.ex;nt='Si cambias un nombre se corrige en toda la liga, con sus votos y vídeos.'}
  else{const J=SEASON_JOR[s.lg+'|'+s.season],x=J&&J[s.ji]&&J[s.ji].b[s.bi];if(!x)return '';a=x[0];b=x[1];ex=x[2]===true;nt='Si cambias un nombre se corrige en toda la liga, con sus votos y vídeos. Los sustitutos solo se editan en la temporada en curso.'}
  return `<div class="ov" onclick="edClose()"><div class="sh" onclick="event.stopPropagation()" role="dialog" aria-label="Editar batalla"><b style="font-size:18px">Editar batalla</b>
  <div class="mu" style="margin:6px 0 12px;font-size:12.5px">${nt}</div>
  <div class="mu" style="margin:0 0 4px">MC A</div><input id="edA" value="${esc(a)}" style="${inp}">
  <div class="mu" style="margin:0 0 4px">MC B</div><input id="edB" value="${esc(b)}" style="${inp}">
  ${c26?`<div class="mu" style="margin:0 0 4px">Sustituto de A (si no pudo ir)</div><input id="edXA" value="${esc(xa||'')}" placeholder="Nadie" style="${inp}"><div class="mu" style="margin:0 0 4px">Sustituto de B</div><input id="edXB" value="${esc(xb||'')}" placeholder="Nadie" style="${inp}">`:''}
  <label class="row" style="gap:10px;align-items:center;margin:4px 0 14px"><input id="edEx" type="checkbox" ${ex?'checked':''} style="width:22px;height:22px;margin:0"><span><b>Exhibición</b><span class="mu" style="display:block;font-size:12px">Se puede votar, pero no suma en la tabla.</span></span></label>
  ${foot(c26)}</div></div>`};

 window.edSync();
})();
