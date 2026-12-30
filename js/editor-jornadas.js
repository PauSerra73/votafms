/* ===== 0.20.1 · Editor de jornadas (único) =====
   Sustituye al editor de calendario, al de vídeos por jornada y al editor suelto de la pantalla de liga.
   Liga + temporada → jornadas. En cada jornada: fecha y ciudad, y por batalla: enlace, resultado real
   (puntos 3–0 / 2–1 / 1–2 / 0–3 + PTB), exhibición y sustituto (2026). También añadir/quitar batallas y renombrar MCs.
   - 2026: se guarda en el calendario (config/calendar).
   - Temporadas pasadas: se guarda en config/edits (ED.jor / ED.res), encima de los datos de la app.
   - Los enlaces de vídeo se guardan al momento (docs «videos»). */
(function(){
 if(typeof CAL==='undefined'||typeof ED==='undefined'||typeof S==='undefined'||typeof adminV!=='function')return;
 const WD=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
 const fechaTxt=dt=>{const [y,m,d]=String(dt).split('-').map(Number);return WD[new Date(y,m-1,d).getDay()]+' '+d+' de '+MES_L[m-1].toLowerCase()+' de '+y};
 const inp='width:100%;margin:0 0 8px;padding:10px 12px;border-radius:12px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit';
 const G=()=>S.jed=S.jed||{lg:'es',season:'2026',open:null,msg:'',busy:false,dc:false,de:false,sub:{},lk:{}};
 const is26=()=>G().season==='2026';
 const lgName=i=>{const l=L.find(x=>x.i===i);return l?l.n:i};
 const seasonsOf=lg=>{const o=(SEASON_OPTS[lg]||[]).map(x=>x[0]);if(!o.includes('2026')&&CAL.some(e=>e.i===lg))o.unshift('2026');if(!o.length)o.push('2026');return o};
 const dirty=(c)=>{const D=G();if(c)D.dc=true;else D.de=true;D.msg='Cambios sin publicar. Pulsa «Guardar cambios».'};
 const PT=[['','—'],['3-0','3–0'],['2-1','2–1'],['1-2','1–2'],['0-3','0–3']];
 const num=v=>{if(v===''||v==null)return null;const n=+String(v).replace(',','.');return isFinite(n)&&n>=0?Math.round(n*100)/100:undefined};

 /* ---------- Modelo común: la misma lista de jornadas para 2026 y para las pasadas ---------- */
 function jlist(){const D=G();
  if(is26())return CAL.map((e,i)=>({e,i})).filter(x=>x.e.i===D.lg).map(({e,i})=>({id:i,name:e.n,date:e.dt||'',dtxt:e.d||'',city:e.s&&!/confirmar/i.test(e.s)?e.s:'',tm:typeof tmMad==='function'?tmMad(e):'',
   bats:(e.b||[]).map((b,j)=>{const o=batOf(e,b);return {j,a:o.a,b:o.b,lx:null,qa:o.qa,qb:o.qb,pa:o.pa,pb:o.pb,ex:!!o.ex,xa:o.xa,xb:o.xb,key:linkKeyV(D.lg,'2026',o.a,o.b)}})}));
  return (SEASON_JOR[D.lg+'|'+D.season]||[]).map((j,i)=>({id:i,name:j.lab||('Jornada '+j.n),date:((ED.jor[D.lg+'|'+D.season+'|'+i]||{}).dt)||'',dtxt:j.fecha||'',city:j.ciudad||'',tm:'',
   bats:j.b.map((b,k)=>{const r=resPast(D.lg,D.season,b[0],b[1],b[3])||{};return {j:k,a:b[0],b:b[1],lx:b[3],qa:r.qa==null?null:r.qa,qb:r.qb==null?null:r.qb,pa:r.pa==null?null:r.pa,pb:r.pb==null?null:r.pb,ex:b[2]===true,xa:'',xb:'',key:linkKeyV(D.lg,D.season,b[0],b[1],b[3])}})}))}

 const pj=(id)=>{const D=G();return (SEASON_JOR[D.lg+'|'+D.season]||[])[id]};
 /* Temporada pasada: guarda una foto de la jornada editada (fecha, ciudad y batallas) para que no dependa de posiciones */
 function snap(id,dt){const D=G(),k=D.lg+'|'+D.season+'|'+id,j=pj(id);if(!j)return;
  Object.keys(ED.ex||{}).forEach(x=>{if(x.split('|').slice(0,3).join('|')===k)delete ED.ex[x]});
  const o=ED.jor[k]=ED.jor[k]||{};if(dt!==undefined){if(dt)o.dt=dt;else delete o.dt}
  o.fecha=j.fecha||'';o.ciudad=j.ciudad||'';o.b=JSON.parse(JSON.stringify(j.b));dirty(false);try{edClear()}catch(e){}};
 const mkObj=(e,j)=>{const b=e.b[j];if(b&&typeof b==='object')return b;const o=batOf(e,b),n={a:o.a,b:o.b};e.b[j]=n;return n};

 /* ---------- Acciones ---------- */
 window.jedSet=(k,v)=>{const D=G();D[k]=v;if(k==='lg'){D.season=seasonsOf(v).includes(D.season)?D.season:seasonsOf(v)[0];D.open=null}if(k==='season')D.open=null;D.msg='';R()};
 window.jedOpen=i=>{const D=G();D.open=D.open===i?null:i;R()};
 window.jedDate=(id,v)=>{if(!canCal())return;const D=G();
  if(is26()){const e=CAL[id];if(!e)return;ceSet(id,'dt',v);dirty(true)}
  else{const j=pj(id);if(!j)return;j.fecha=v?fechaTxt(v):'';snap(id,v||'');}
  R()};
 window.jedTm=(id,v)=>{const e=CAL[id];if(!e||!is26())return;setTmMad(e,v);dirty(true);R()};
 window.jedCity=(id,v)=>{v=String(v||'').trim();if(is26()){const e=CAL[id];if(!e)return;e.s=v;dirty(true)}else{const j=pj(id);if(!j)return;j.ciudad=v;snap(id)}R()};
 window.jedName=(id,v)=>{v=String(v||'').trim();if(!v||!is26())return;const e=CAL[id];if(e){e.n=v;dirty(true);R()}};
 window.jedEx=(id,j,on)=>{const D=G();
  if(is26()){const e=CAL[id];if(!e||!e.b[j])return;const o=mkObj(e,j);if(on)o.ex=1;else delete o.ex;dirty(true)}
  else{const x=pj(id);if(!x||!x.b[j])return;x.b[j][2]=on?true:0;snap(id)}
  R()};
 window.jedRes=(id,j,v)=>{const D=G();const q=v?v.split('-').map(Number):[null,null];
  if(is26()){const e=CAL[id];if(!e||!e.b[j])return;const o=mkObj(e,j);if(q[0]==null){delete o.qa;delete o.qb}else{o.qa=q[0];o.qb=q[1]}dirty(true)}
  else{const x=pj(id);if(!x||!x.b[j])return;const b=x.b[j],k=linkKey(D.lg,D.season,b[0],b[1],b[3]),cur=resPast(D.lg,D.season,b[0],b[1],b[3])||{};
   ED.res[k]=[q[0],q[1],cur.pa==null?null:cur.pa,cur.pb==null?null:cur.pb];dirty(false)}
  R()};
 window.jedPtb=(id,j,pa,pb)=>{const D=G(),A=num(pa),B2=num(pb);if(A===undefined||B2===undefined){D.msg='El PTB tiene que ser un número (por ejemplo 7,5).';R();return}
  if((A==null)!==(B2==null)){D.msg='Pon el PTB de los dos MCs (o deja los dos vacíos).';R();return}
  if(is26()){const e=CAL[id];if(!e||!e.b[j])return;const o=mkObj(e,j);if(A==null){delete o.pa;delete o.pb}else{o.pa=A;o.pb=B2}dirty(true)}
  else{const x=pj(id);if(!x||!x.b[j])return;const b=x.b[j],k=linkKey(D.lg,D.season,b[0],b[1],b[3]),cur=resPast(D.lg,D.season,b[0],b[1],b[3])||{};
   ED.res[k]=[cur.qa==null?null:cur.qa,cur.qb==null?null:cur.qb,A,B2];dirty(false)}
  R()};
 window.jedSubT=(id,j)=>{const D=G(),k=id+'.'+j;D.sub[k]=!D.sub[k];R()};
 window.jedSub=(id,j,f,v)=>{if(!is26()||(f!=='xa'&&f!=='xb'))return;const e=CAL[id];if(!e||!e.b[j])return;const o=mkObj(e,j);v=String(v||'').trim();
  if(v&&[o.a,o.b].some(n=>nrm(n)===nrm(v))){G().msg='El sustituto tiene que ser otro MC distinto de los dos de la batalla.';R();return}
  if(v)o[f]=v;else delete o[f];dirty(true);R()};
 window.jedLink=async(id,j,key,v)=>{const D=G();v=String(v||'').trim();const ids=v?ytParse(v):[];if(v&&!ids.length){D.lk[key]='bad';R();return}
  try{await B.setLink(key,ids.join(','));S.links=S.links||{};if(ids.length)S.links[key]=ids.join(',');else delete S.links[key];D.lk[key]='ok';const e=is26()?CAL[id]:null;if(e){const b=e.b[j];if(b&&typeof b==='object')delete b.y}}
  catch(e){D.lk[key]='err'}R()};
 window.jedAdd=id=>{if(!canCal())return;const D=G(),g=x=>((document.getElementById(x)||{}).value||'').trim();
  const lines=g('jed-bulk').split(/\n/).map(x=>x.trim()).filter(Boolean),a=g('jed-a'),b=g('jed-b');if(a&&b)lines.push(a+' vs '+b);
  if(!lines.length){D.msg='Escribe los dos MCs, o varias batallas (MC A vs MC B) una por línea.';R();return}
  const bad=lines.filter(x=>{const p=x.split(/ vs /i);return p.length!==2||!p[0].trim()||!p[1].trim()||nrm(p[0])===nrm(p[1])});
  if(bad.length){D.msg='Formato: «MC A vs MC B». Revisa: '+bad[0];R();return}
  let n=0,dup=0;
  lines.forEach(x=>{const p=x.split(/ vs /i),a1=edRen(D.lg,p[0].trim()),b1=edRen(D.lg,p[1].trim());
   if(is26()){const e=CAL[id];if(!e)return;if((e.b||[]).some(y=>{const o=batOf(e,y);return (nrm(o.a)===nrm(a1)&&nrm(o.b)===nrm(b1))||(nrm(o.a)===nrm(b1)&&nrm(o.b)===nrm(a1))})){dup++;return}(e.b=e.b||[]).push({a:a1,b:b1});n++}
   else{const j=pj(id);if(!j)return;if(j.b.some(y=>(nrm(y[0])===nrm(a1)&&nrm(y[1])===nrm(b1))||(nrm(y[0])===nrm(b1)&&nrm(y[1])===nrm(a1)))){dup++;return}j.b.push([a1,b1]);n++}});
  if(n){if(is26())dirty(true);else snap(id)}
  D.msg=n?(n+' batalla'+(n===1?'':'s')+' añadida'+(n===1?'':'s')+(dup?' ('+dup+' ya estaba'+(dup===1?'':'n')+')':'')+'. Pulsa «Guardar cambios».'):'Esa batalla ya está en la jornada.';R()};
 window.jedDel=(id,j)=>{if(!canCal())return;const D=G();let nm;
  if(is26()){const e=CAL[id];if(!e||!e.b[j])return;const o=batOf(e,e.b[j]);nm=o.a+' vs '+o.b;if(!confirm('¿Quitar «'+nm+'» de la jornada?'))return;e.b.splice(j,1);dirty(true)}
  else{const x=pj(id);if(!x||!x.b[j])return;nm=x.b[j][0]+' vs '+x.b[j][1];if(!confirm('¿Quitar «'+nm+'» de la jornada?'))return;x.b.splice(j,1);snap(id)}
  D.msg='Batalla quitada. Pulsa «Guardar cambios».';R()};
 window.jedNewJ=()=>{if(!canCal()||!is26())return;const D=G(),l=L.find(x=>x.i===D.lg);if(!l)return;let m=0;CAL.forEach(e=>{if(e.i!==l.i)return;const x=String(e.n).match(/Jornada (\d+)/);if(x)m=Math.max(m,+x[1])});
  CAL.push({i:l.i,n:l.n+' · Jornada '+(m+1),d:'',s:'',st:'Sin fecha confirmada',k:'none',lu:[],b:[],note:''});D.open=CAL.length-1;dirty(true);R()};
 window.jedDelJ=id=>{if(!canCal()||!is26())return;const e=CAL[id];if(!e||!confirm('¿Quitar «'+e.n+'» del calendario, con todas sus batallas?'))return;CAL.splice(id,1);G().open=null;dirty(true);R()};
 window.jedRename=()=>{if(!canCal())return;const D=G(),g=x=>((document.getElementById(x)||{}).value||'').trim(),o=g('jed-ro'),n=g('jed-rn');
  if(!o||!n||nrm(o)===nrm(n)){D.msg='Escribe el nombre actual y el nuevo (distintos).';R();return}
  if(!confirm('«'+o+'» → «'+n+'»\n\nEl cambio vale para toda la liga (todas las temporadas), con sus votos y vídeos. ¿Seguir?'))return;
  edAddName(D.lg,o,n);edApply();edClear();D.de=true;if(CAL.some(e=>e.i===D.lg))D.dc=true;D.msg='Nombre cambiado. Pulsa «Guardar cambios».';R()};
 window.jedSave=async()=>{const D=G();if(!canCal()||D.busy)return;D.busy=true;D.msg='Guardando…';R();
  try{if(D.dc)await B.saveCal();if(D.de)await B.saveEdits();D.dc=D.de=false;D.msg='✓ Guardado. Ya lo ven todos.'}
  catch(e){D.msg='No se pudo guardar ('+((e&&e.code)||'error')+').'}D.busy=false;R()};
 window.jedDiscard=async()=>{const D=G();if(!(D.dc||D.de)||D.busy)return;if(!confirm('¿Descartar todos los cambios sin guardar?'))return;D.busy=true;R();
  try{if(D.dc)await calSync();if(D.de){const o=await B.loadEdits();ED.names=(o&&o.names)||{};ED.ex=(o&&o.ex)||{};ED.jor=(o&&o.jor)||{};ED.res=(o&&o.res)||{};location.reload();return}}catch(e){}
  D.dc=D.de=false;D.busy=false;D.msg='Cambios descartados.';R()};
 /* Desde la pantalla de liga: abre el editor en esa liga y temporada */
 window.jedGo=()=>{const D=G();if(S.lg)D.lg=S.lg;const t=curSeason(D.lg);D.season=seasonsOf(D.lg).includes(t)?t:'2026';D.open=null;go(isAdmin()?'admin':'cal');if(isAdmin()){S.admTab='jor'}};

 /* ---------- Vista ---------- */
 const sel=(k,arr,cur)=>`<select onchange="jedSet('${k}',this.value)" style="${inp}margin:0;flex:1;min-width:0">${arr.map(x=>`<option value="${esc(x[0])}" ${x[0]===cur?'selected':''}>${esc(x[1])}</option>`).join('')}</select>`;
 function batH(id,t){const D=G(),sk=id+'.'+t.j,sub=D.sub[sk]||t.xa||t.xb,st=D.lk[t.key],y=(S.links||{})[t.key]||'',cur=ytIds(y).map(i=>'https://youtu.be/'+i).join(' | '),
  pt=t.qa!=null&&t.qb!=null?t.qa+'-'+t.qb:'';
  return `<div class="jedb${t.ex?' ex':''}"><div class="jedn"><b>${esc(nmX(t,'a'))}</b><span>vs</span><b>${esc(nmX(t,'b'))}</b>${t.ex?'<em>EXH</em>':''}<button class="ib" onclick="jedDel(${id},${t.j})" aria-label="Quitar batalla" title="Quitar batalla">✕</button></div>
  <div class="jedr"><label><span>Puntos</span><select class="jed-q" onchange="jedRes(${id},${t.j},this.value)">${PT.map(p=>`<option value="${p[0]}" ${p[0]===pt?'selected':''}>${p[1]}</option>`).join('')}</select></label>
  <label><span>PTB ${esc(t.a)}</span><input class="jed-pa" inputmode="decimal" value="${t.pa==null?'':fmt(t.pa)}" placeholder="—" onchange="jedPtb(${id},${t.j},this.value,this.closest('.jedr').querySelector('.jed-pb').value)"></label>
  <label><span>PTB ${esc(t.b)}</span><input class="jed-pb" inputmode="decimal" value="${t.pb==null?'':fmt(t.pb)}" placeholder="—" onchange="jedPtb(${id},${t.j},this.closest('.jedr').querySelector('.jed-pa').value,this.value)"></label></div>
  <div class="jedl"><input class="jed-y" value="${esc(cur)}" placeholder="Enlace de YouTube" autocomplete="off" inputmode="url" onchange="jedLink(${id},${t.j},'${esc(t.key).replace(/'/g,"\\'")}',this.value)"><span class="jeds ${st||(y?'ok':'')}">${st==='bad'?'⚠':st==='err'?'✕':y?'✓':''}</span></div>
  <div class="jedx"><label class="jedck"><input type="checkbox" class="jed-ex" ${t.ex?'checked':''} onchange="jedEx(${id},${t.j},this.checked)"> Exhibición</label>${is26()?`<button class="btn s sm" onclick="jedSubT(${id},${t.j})">🔁 Sustituto${t.xa||t.xb?' ✓':''}</button>`:''}</div>
  ${is26()&&sub?`<div class="jedr"><label><span>Sustituto de ${esc(t.a)}</span><input class="jed-xa" value="${esc(t.xa||'')}" placeholder="Nadie" onchange="jedSub(${id},${t.j},'xa',this.value)"></label><label><span>Sustituto de ${esc(t.b)}</span><input class="jed-xb" value="${esc(t.xb||'')}" placeholder="Nadie" onchange="jedSub(${id},${t.j},'xb',this.value)"></label></div>`:''}</div>`}
 function jorH(j){const D=G(),open=D.open===j.id,n=j.bats.length,done=j.bats.filter(b=>b.qa!=null).length;
  const head=`<button class="jedh${open?' on':''}" onclick="jedOpen(${j.id})"><b>${esc(j.name)}</b><span>${esc(cityOf(j.city)||'Sin ciudad')} · ${esc(j.dtxt||'sin fecha')}</span><i>${done}/${n}</i></button>`;
  if(!open)return `<div class="jedj">${head}</div>`;
  return `<div class="jedj open">${head}<div class="jedbody">
   ${is26()?`<label class="jedf"><span>Nombre</span><input class="jed-n" value="${esc(j.name)}" onchange="jedName(${j.id},this.value)"></label>`:''}
   <div class="jedr"><label><span>Fecha</span><input class="jed-d" type="date" value="${esc(j.date)}" onchange="jedDate(${j.id},this.value)"></label>${is26()?`<label><span>Hora (Madrid)</span><input class="jed-t" type="time" value="${esc(j.tm)}" onchange="jedTm(${j.id},this.value)"></label>`:''}</div>
   ${!is26()&&j.dtxt?`<div class="mu" style="margin:-4px 0 8px;font-size:12px">Ahora: ${esc(j.dtxt)}</div>`:''}
   <label class="jedf"><span>Ciudad / sede</span><input class="jed-c" value="${esc(j.city)}" placeholder="Ciudad o recinto" onchange="jedCity(${j.id},this.value)"></label>
   ${j.bats.map(t=>batH(j.id,t)).join('')||'<div class="mu" style="margin:6px 0">Sin batallas todavía.</div>'}
   <div class="jedadd"><b>Añadir batallas</b><div class="jedr"><input id="jed-a" placeholder="MC A"><input id="jed-b" placeholder="MC B"></div><textarea id="jed-bulk" rows="2" placeholder="O varias, una por línea: MC A vs MC B"></textarea><button class="btn s sm" onclick="jedAdd(${j.id})">＋ Añadir</button></div>
   ${is26()?`<button class="btn s sm" style="margin-top:8px" onclick="jedDelJ(${j.id})">Quitar esta jornada</button>`:''}</div></div>`}
 window.jedV=function(){const D=G();if(!canCal())return '<div class="card mu">No tienes permiso para editar jornadas.</div>';
  const lgs=L.filter(l=>l.i!=='wc'&&l.i!=='libre'),J=jlist(),pend=D.dc||D.de;
  return `<div class="sec"><span>Editor de jornadas</span><span>${J.length}</span></div>
  <div class="card"><div class="row" style="gap:8px">${sel('lg',lgs.map(l=>[l.i,l.n]),D.lg)}${sel('season',seasonsOf(D.lg).map(x=>[x,x==='2026'?'2026 (actual)':seasonLabel(x)]),D.season)}</div>
  <div class="mu" style="margin:8px 2px 0;font-size:12.5px">Puntos y PTB son el resultado real de cada batalla. Los enlaces se guardan al momento; lo demás al pulsar «Guardar cambios».</div></div>
  ${D.msg?`<div class="card jedmsg">${esc(D.msg)}</div>`:''}
  ${J.map(jorH).join('')||'<div class="card mu" style="text-align:center">No hay jornadas en esta temporada.</div>'}
  ${is26()?`<button class="btn s" style="width:100%;margin:8px 0" onclick="jedNewJ()">＋ Nueva jornada</button>`:''}
  <details class="card"><summary>✏️ Corregir el nombre de un MC (toda la liga)</summary><div class="mu" style="margin:8px 0;font-size:12.5px">Vale para todas las temporadas de ${esc(lgName(D.lg))}, con sus votos y vídeos.</div><div class="jedr"><input id="jed-ro" placeholder="Nombre actual"><input id="jed-rn" placeholder="Nombre correcto"></div><button class="btn s sm" onclick="jedRename()">Cambiar nombre</button></details>
  ${typeof vidH==='function'?`<details class="card"><summary>🎬 Pegar enlaces en bloque</summary>${vidH()}</details>`:''}
  <div class="jedfoot"><button class="btn" id="jed-save" onclick="jedSave()" ${pend&&!D.busy?'':'disabled'}>${D.busy?'Guardando…':pend?'Guardar cambios':'Sin cambios'}</button>${pend?'<button class="btn s" onclick="jedDiscard()">Descartar</button>':''}</div>`};

 /* ---------- Integración: pestaña del panel, calendario de colaboradores y pantalla de liga ---------- */
 const i=ADM_TABS.findIndex(x=>x[0]==='cal');if(i>=0)ADM_TABS.splice(i,1,['jor','📅 Jornadas']);
 const j2=ADM_TABS.findIndex(x=>x[0]==='vid');if(j2>=0)ADM_TABS.splice(j2,1);
 try{calEditV=function(){return jedV()}}catch(e){}
 const _lgv=lgv;
 window.lgv=lgv=function(){let h=_lgv.apply(this,arguments);if(!canCal())return h;
  return h.replace('<div class="lgmain">','<div class="lgmain"><div class="edbar"><button class="btn s sm" onclick="jedGo()">✏️ Editar jornadas</button></div>')};
 try{VIEW.lg=lgv}catch(e){}
 if(!document.getElementById('jed-css')){const st=document.createElement('style');st.id='jed-css';
  st.textContent='.jedj{margin:0 0 8px;border:1px solid var(--bd);border-radius:16px;background:var(--cd);overflow:hidden}.jedh{display:flex;align-items:center;gap:10px;width:100%;padding:13px 14px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}'
  +'.jedh b{flex:none}.jedh span{flex:1;min-width:0;font-size:12px;opacity:.65;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.jedh i{font-style:normal;font-size:12px;font-weight:800;opacity:.7}.jedbody{padding:4px 12px 14px}'
  +'.jedf,.jedr label{display:block;min-width:0}.jedf span,.jedr label span{display:block;font-size:11.5px;opacity:.65;margin:0 0 3px}.jedr{display:flex;gap:8px;margin:0 0 8px}.jedr>*{flex:1;min-width:0}'
  +'.jedbody input:not([type=checkbox]),.jedbody select,.jedbody textarea,.jedr input,.jedr select{width:100%;box-sizing:border-box;padding:9px 10px;border-radius:12px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit;margin:0 0 8px}'
  +'.jedb{margin:10px 0;padding:10px;border-radius:14px;background:color-mix(in srgb,var(--tx) 5%,transparent)}.jedb.ex{opacity:.85}.jedn{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px}.jedn span{opacity:.5;font-size:12px}.jedn em{font-style:normal;font-size:10.5px;font-weight:800;background:var(--ac);color:#111;border-radius:6px;padding:2px 6px}.jedn .ib{margin-left:auto;width:30px;height:30px}'
  +'.jedl{display:flex;align-items:center;gap:6px}.jedl input{flex:1}.jeds{width:18px;text-align:center;font-weight:900}.jeds.ok{color:#22c55e}.jeds.bad,.jeds.err{color:#ef4444}.jedx{display:flex;align-items:center;justify-content:space-between;gap:8px}.jedck{display:flex;align-items:center;gap:8px;font-size:13px}.jedck input{width:20px;height:20px;margin:0}'
  +'.jedadd{margin-top:12px;padding-top:10px;border-top:1px dashed var(--bd)}.jedmsg{margin:0 0 10px;font-size:13px}.jedfoot{position:sticky;bottom:8px;display:flex;gap:8px;margin:12px 0}.jedfoot .btn{flex:1}';
  document.head.appendChild(st)}
})();
