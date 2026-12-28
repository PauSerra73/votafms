/* ===== 0.18 · Panel de administración renovado =====
   1) Calendario: crear jornada en un paso y añadir batallas a mano (una a una o en lista).
   2) Vídeos: Liga → Temporada → Jornada y un campo de link por batalla.
   3) Regalos: dar o quitar monedas, objetos de la tienda y cartas a cualquier usuario.
   Todo se apoya en lo que ya existía (CAL, docs 'videos' y users/{uid}.shop). */
(function(){
 if(typeof adminV!=='function'||typeof CAL==='undefined'||typeof S==='undefined')return;
 const WD=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
 const fecha=dt=>{const [y,m,d]=String(dt).split('-').map(Number);return WD[new Date(y,m-1,d).getDay()]+' '+d+' de '+MES_L[m-1].toLowerCase()+' de '+y};
 const inp='width:100%;margin:0 0 8px;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit';
 const lgName=i=>{const l=L.find(x=>x.i===i);return l?l.n:i};
 const lgOpts=sel=>L.map(l=>`<option value="${l.i}" ${l.i===sel?'selected':''}>${esc(l.n)}</option>`).join('');
 const gcal=()=>S.a18=S.a18||{dr:{},lg:'es',dt:'',tm:'',s:'',n:'',open:null,msg:'',busy:false,dirty:false};
 const nextN=lg=>{let m=0;CAL.forEach(e=>{if(e.i!==lg)return;const x=String(e.n).match(/Jornada (\d+)/);if(x)m=Math.max(m,+x[1])});return m+1};
 const names=e=>{const s=new Set(((typeof LINEUP!=='undefined'&&LINEUP[e.i])||[]));(e.lu||[]).forEach(x=>s.add(x));
  CAL.filter(x=>x.i===e.i).forEach(x=>(x.b||[]).forEach(b=>{const o=batOf(x,b);if(o.a)s.add(o.a);if(o.b)s.add(o.b)}));return [...s].sort((a,b)=>a.localeCompare(b,'es'))};
 const mkObj=(e,j)=>{const b=e.b[j];if(b&&typeof b==='object')return b;const o=batOf(e,b),n={a:o.a,b:o.b};e.b[j]=n;return n};
 const dirty=()=>{gcal().dirty=true;gcal().msg='Cambios sin publicar. Pulsa «Guardar calendario».'};

 /* ---------- CALENDARIO ---------- */
 function jRow(e,i){const D=gcal(),l=L.find(x=>x.i===e.i),n=(e.b||[]).length,open=D.open===i,done=e.k==='done';
  return `<div class="card a18j${open?' open':''}" style="padding:12px 14px">
  <button class="a18h" onclick="a18Open(${i})" aria-expanded="${open}"><span class="a18lg">${l?logo(l,34):''}</span><span class="a18t"><b>${esc(e.n)}</b><small>${esc(e.d||'Sin fecha')}${e.tm?' · '+esc(e.tm):''} · ${n} batalla${n===1?'':'s'}</small></span><em class="a18p ${done?'d':e.k==='next'?'n':'x'}">${done?'Finalizada':e.k==='next'?'Próxima':'Sin fecha'}</em><i>${open?'▴':'▾'}</i></button>${open?jPanel(e,i):''}</div>`}
 function jPanel(e,i){const dr=(gcal().dr=gcal().dr||{})[i]||{},nm=names(e),bs=(e.b||[]).map((b,j)=>{const o=batOf(e,b);
   const sc=f=>`<input class="a18sc" type="number" min="0" max="9" inputmode="numeric" value="${o[f]==null?'':o[f]}" onchange="a18Sc(${i},${j},'${f}',this.value)" aria-label="Puntos">`,pt=f=>`<input class="a18sc" type="number" min="0" max="999" step="1" inputmode="numeric" style="width:54px" placeholder="PTB" value="${o[f]==null?'':o[f]}" onchange="a18Sc(${i},${j},'${f}',this.value)" aria-label="PTB">`;
   const sbo=(gcal().sb||{})[i+'.'+j]||o.xa||o.xb,si=(f,t)=>`<input list="a18mc" value="${esc(o[f]||'')}" placeholder="Sustituto de ${esc(t)}" autocomplete="off" onchange="a18Sub(${i},${j},'${f}',this.value)" style="${inp}margin:0;flex:1;min-width:0" aria-label="Sustituto de ${esc(t)}">`;
   return `<div class="a18b"><span class="a18n">${esc(nmX(o,'a'))}</span>${sc('sa')}<b>–</b>${sc('sb')}<span class="a18n r">${esc(nmX(o,'b'))}</span>${pt('pa')}<b>–</b>${pt('pb')}<button class="ib" onclick="a18Rp(${i},${j})" aria-label="Réplica" title="Resultado en réplica (2-1 puntos)" style="${o.rp?'color:var(--ac)':'opacity:.5'}">½</button><button class="ib" onclick="a18SubT(${i},${j})" aria-label="Añadir sustituto" title="Añadir sustituto" style="${o.xa||o.xb?'color:var(--ac)':''}">🔁</button><button class="ib" onclick="a18DelB(${i},${j})" aria-label="Quitar batalla">✕</button></div>${sbo?`<div class="row" style="gap:8px;margin:-2px 0 10px"><div style="flex:1;min-width:0;display:flex;gap:8px">${si('xa',o.a)}${si('xb',o.b)}</div></div><div class="mu" style="margin:-4px 0 10px;font-size:11.5px">Si un MC no pudo ir y otro disputa la batalla por él, escribe aquí quién (saldrá «Sustituto (Titular)»). Los votos y la tabla siguen contando para el titular.</div>`:''}`}).join('');
  return `<div style="margin-top:12px"><input value="${esc(e.n)}" oninput="a18Set(${i},'n',this.value)" style="${inp}font-weight:700" aria-label="Nombre de la jornada">
  <div class="row" style="gap:8px"><input type="date" value="${esc(e.dt||'')}" onchange="a18Date(${i},this.value)" style="${inp}flex:1"><input type="time" value="${esc(tmMad(e))}" onchange="a18Tm(${i},this.value)" style="${inp}flex:1" aria-label="Hora de inicio"></div>
  <div class="mu" style="margin:-2px 0 8px;font-size:11.5px">La hora es la de Madrid (España). El estado (próxima o finalizada) sale solo de la fecha.</div>
  <input value="${esc(e.s||'')}" placeholder="Sede (ej: Madrid, España)" oninput="a18Set(${i},'s',this.value)" style="${inp}">
  <div class="a18sec">Batallas de esta jornada <span>${(e.b||[]).length}</span></div>
  ${bs||'<div class="mu" style="margin:0 0 8px">Todavía no hay batallas. Añade la primera aquí abajo.</div>'}
  <datalist id="a18mc">${nm.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
  <div class="a18add"><input id="a18-a" list="a18mc" placeholder="MC A" autocomplete="off" value="${esc(dr.a||'')}" oninput="a18Dr(${i},'a',this.value)" onkeydown="if(event.key==='Enter'){document.getElementById('a18-b').focus()}"><b>vs</b><input id="a18-b" list="a18mc" placeholder="MC B" autocomplete="off" value="${esc(dr.b||'')}" oninput="a18Dr(${i},'b',this.value)" onkeydown="if(event.key==='Enter'){a18AddB(${i})}"></div>
  <div class="row" style="gap:8px;align-items:center;margin:0 0 8px"><span class="mu" style="font-size:12px">Resultado (opcional)</span><input id="a18-sa" class="a18sc" type="number" min="0" max="9" inputmode="numeric" value="${esc(dr.sa||'')}" oninput="a18Dr(${i},'sa',this.value)"><b>–</b><input id="a18-sb" class="a18sc" type="number" min="0" max="9" inputmode="numeric" value="${esc(dr.sb||'')}" oninput="a18Dr(${i},'sb',this.value)"><button class="btn sm" style="width:auto;margin:0 0 0 auto" onclick="a18AddB(${i})">+ Añadir batalla</button></div>
  <details class="a18det" ${dr.bo||dr.bulk?'open':''} ontoggle="a18Dr(${i},'bo',this.open)"><summary>Pegar una lista de batallas</summary><textarea id="a18-bulk" rows="4" placeholder="Una por línea:&#10;Sweet Pain vs Arkano&#10;Gazir vs Ibán 3-0" oninput="a18Dr(${i},'bulk',this.value)" style="${inp}margin-top:8px">${esc(dr.bulk||'')}</textarea><button class="btn s sm" style="width:100%" onclick="a18Bulk(${i})">Añadir lista</button></details>
  <div class="row" style="gap:8px;margin-top:12px"><button class="btn sm" style="flex:1;margin:0" onclick="a18Save()" ${gcal().busy?'disabled':''}>Guardar calendario</button><button class="btn s sm" style="width:auto;margin:0;color:#FF6B7A" onclick="a18DelJ(${i})">Quitar jornada</button></div>
  <div class="mu" style="margin-top:8px;font-size:12px">Los links de vídeo de cada batalla se ponen en la pestaña Vídeos.</div></div>`}
 function calH(){const D=gcal(),ord=CAL.map((e,i)=>({e,i})).sort((x,y)=>(x.e.k==='done')-(y.e.k==='done')||(x.e.k==='done'?String(y.e.dt||'').localeCompare(String(x.e.dt||'')):String(x.e.dt||'9').localeCompare(String(y.e.dt||'9'))));
  const l=L.find(x=>x.i===D.lg);
  return `<div class="sec"><span>Jornadas del calendario</span><span>${CAL.length}</span></div>
  <div class="card"><b>➕ Nueva jornada</b>
  <div class="row" style="gap:8px;margin-top:10px"><select onchange="gcal18('lg',this.value)" style="${inp}flex:1">${lgOpts(D.lg)}</select></div>
  <input id="a18-n" value="${esc(D.n)}" placeholder="${esc((l?l.n:'')+' · Jornada '+nextN(D.lg))}" oninput="gcal18('n',this.value,1)" style="${inp}">
  <div class="row" style="gap:8px"><input type="date" value="${esc(D.dt)}" onchange="gcal18('dt',this.value,1)" style="${inp}flex:1"><input type="time" value="${esc(D.tm)}" onchange="gcal18('tm',this.value,1)" style="${inp}flex:1" aria-label="Hora"></div>
  <input value="${esc(D.s)}" placeholder="Sede (opcional)" oninput="gcal18('s',this.value,1)" style="${inp}">
  <button class="btn sm" style="width:100%" onclick="a18Create()">Crear jornada</button></div>
  ${D.msg?`<div class="card${D.dirty?'':' mu'}" style="${D.dirty?'border-color:var(--ac)':''}">${esc(D.msg)}${D.dirty?`<div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">${(D.undo||[]).length?`<button class="btn sm" style="margin:0;width:auto" onclick="a18Undo()">↩ Deshacer (${D.undo.length})</button>`:''}<button class="btn s sm" style="margin:0;width:auto" onclick="a18Discard()">Descartar cambios</button></div>`:''}</div>`:''}
  ${ord.map(({e,i})=>jRow(e,i)).join('')||'<div class="card mu" style="text-align:center">Aún no hay jornadas.</div>'}`}
 window.gcal18=(f,v,quiet)=>{gcal()[f]=v;if(!quiet)R()};
 window.a18Open=i=>{const D=gcal();D.open=D.open===i?null:i;R()};
 window.a18Tm=(i,v)=>{const e=CAL[i];if(!e)return;setTmMad(e,v);dirty();R()};
 window.a18Set=(i,f,v)=>{const e=CAL[i];if(!e)return;e[f]=v;dirty()};
 window.a18Date=(i,v)=>{const e=CAL[i];if(!e)return;if(v){e.dt=v;e.d=fecha(v)}else{delete e.dt;e.d=''}calNorm();dirty();R()};
 window.a18Create=()=>{const D=gcal(),l=L.find(x=>x.i===D.lg);if(!l||!canCal())return;const n=(D.n||'').trim()||l.n+' · Jornada '+nextN(l.i);
  const e={i:l.i,n,d:D.dt?fecha(D.dt):'',s:(D.s||'').trim(),st:D.dt?'Próxima':'Sin fecha confirmada',k:D.dt?'next':'none',lu:[],b:[],note:''};if(D.dt)e.dt=D.dt;if(D.tm)setTmMad(e,D.tm);calNorm();
  CAL.push(e);D.open=CAL.length-1;D.n=D.dt=D.tm=D.s='';dirty();D.msg='Jornada creada. Añade las batallas y pulsa «Guardar calendario».';R()};
 const addB=(e,a,b,sa,sb)=>{a=String(a||'').trim();b=String(b||'').trim();if(!a||!b||nrm(a)===nrm(b))return 'bad';
  if((e.b||[]).some(x=>{const o=batOf(e,x);return (nrm(o.a)===nrm(a)&&nrm(o.b)===nrm(b))||(nrm(o.a)===nrm(b)&&nrm(o.b)===nrm(a))}))return 'dup';
  const o={a,b};if(sa!==''&&sa!=null&&sb!==''&&sb!=null){o.sa=+sa;o.sb=+sb}(e.b=e.b||[]).push(o);return 'ok'};
 window.a18Cl=o=>{gcal().clO=o};
 window.a18Dr=(i,k,v)=>{const D=gcal();D.dr=D.dr||{};(D.dr[i]=D.dr[i]||{})[k]=v};
 window.a18AddB=i=>{const e=CAL[i];if(!e)return;const g=id=>document.getElementById(id),r=addB(e,g('a18-a').value,g('a18-b').value,g('a18-sa').value,g('a18-sb').value),D=gcal();
  if(r==='ok'){dirty();const d=(D.dr||{})[i];if(d){d.a=d.b=d.sa=d.sb=''}}else D.msg=r==='dup'?'Esa batalla ya está en la jornada.':'Escribe los dos MCs (distintos).';
  R();setTimeout(()=>{const x=document.getElementById('a18-a');if(x)x.focus({preventScroll:true})},60)};
 window.a18Bulk=i=>{const e=CAL[i],t=(document.getElementById('a18-bulk')||{}).value||'';if(!e)return;let ok=0,bad=0;const left=[];
  t.split(/\n/).map(x=>x.trim()).filter(Boolean).forEach(line=>{const m=line.match(/^(.+?)\s+vs\.?\s+(.+?)(?:\s+(\d)\s*[-–]\s*(\d))?$/i);if(!m){bad++;left.push(line);return}
   const r=addB(e,m[1],m[2],m[3]==null?'':m[3],m[4]==null?'':m[4]);if(r==='ok')ok++;else{bad++;left.push(line)}});
  {const d=((gcal().dr=gcal().dr||{})[i]=gcal().dr[i]||{});d.bulk=left.join('\n')}
  const D=gcal();if(ok)dirty();D.msg=(ok?'Añadidas '+ok+' batallas. ':'')+(bad?bad+' líneas ignoradas (formato «MC A vs MC B» o repetidas). ':'')+(ok?'Pulsa «Guardar calendario».':'');R()};
 window.a18Sc=(i,j,f,v)=>{const e=CAL[i];if(!e||!e.b[j])return;const o=mkObj(e,j);
  const mx=(f==='pa'||f==='pb')?999:9;if(v===''){delete o[f]}else o[f]=Math.max(0,Math.min(mx,+v||0));if(o.sa==null&&o.sb==null){delete o.sa;delete o.sb}if(o.pa==null&&o.pb==null){delete o.pa;delete o.pb}dirty();R()};
 window.a18Rp=(i,j)=>{const e=CAL[i];if(!e||!e.b[j])return;const o=mkObj(e,j);if(o.rp)delete o.rp;else o.rp=1;dirty();R()};
 window.a18SubT=(i,j)=>{const D=gcal();D.sb=D.sb||{};const k=i+'.'+j;D.sb[k]=!D.sb[k];R()};
 window.a18Sub=(i,j,f,v)=>{const e=CAL[i];if(!e||!e.b[j]||(f!=='xa'&&f!=='xb'))return;const o=mkObj(e,j);v=String(v||'').trim().slice(0,40);
  if(v&&(nrm(v)===nrm(o.a)||nrm(v)===nrm(o.b))){gcal().msg='El sustituto tiene que ser otro MC distinto de los dos de la batalla.';return R()}
  if(v)o[f]=v;else delete o[f];dirty();R()};
 window.a18DelB=(i,j)=>{const e=CAL[i];if(!e||!e.b[j])return;const b=e.b[j],o=batOf(e,b),D=gcal();(D.undo=D.undo||[]).push({t:'b',e,j,b});if(D.undo.length>30)D.undo.shift();e.b.splice(j,1);dirty();D.msg='Batalla quitada: '+nmX(o,'a')+' vs '+nmX(o,'b')+'. Todavía no está guardado: puedes deshacerlo o descartar los cambios.';R()};
 window.a18Undo=()=>{const D=gcal(),u=(D.undo||[]).pop();if(!u)return;
  if(u.t==='b'){if(!CAL.includes(u.e))return R();u.e.b.splice(Math.min(u.j,u.e.b.length),0,u.b);D.msg='Batalla recuperada.'}
  else{CAL.splice(Math.min(u.idx,CAL.length),0,u.e);D.msg='Jornada recuperada.'}
  D.dirty=true;R()};
 window.a18Discard=async()=>{const D=gcal();if(!D.dirty||D.busy)return;if(!confirm('¿Descartar todos los cambios sin guardar y volver a la versión publicada del calendario?'))return;
  D.busy=true;R();try{await calSync();D.dirty=false;D.undo=[];D.sb={};D.open=null;D.msg='Cambios descartados: vuelves a ver el calendario publicado.'}catch(e){D.msg='No se pudo recargar el calendario.'}D.busy=false;R()};
 window.addEventListener('beforeunload',ev=>{if(S.a18&&S.a18.dirty){ev.preventDefault();ev.returnValue=''}});
 window.a18DelJ=i=>{const e=CAL[i];if(!e||!canCal())return;if(!confirm('¿Quitar «'+e.n+'» del calendario?'))return;const D=gcal();(D.undo=D.undo||[]).push({t:'j',e,idx:i});CAL.splice(i,1);D.open=null;dirty();D.msg='Jornada «'+e.n+'» quitada. Todavía no está guardado: puedes deshacerlo.';R()};
 window.a18Save=async()=>{const D=gcal();if(!canCal()||D.busy)return;D.busy=true;D.msg='Guardando…';R();
  try{await B.saveCal();D.dirty=false;D.msg='✓ Calendario guardado. Ya lo ven todos.'}catch(e){D.msg='No se pudo guardar ('+((e&&e.code)||'error')+').'}D.busy=false;R()};
 const _old=typeof calEditV==='function'?calEditV:null;
 calEditV=function(){return calH()+(_old?`<details class="card a18det" ${gcal().clO?'open':''} ontoggle="a18Cl(this.open)"><summary>Editor clásico (avanzado)</summary>${_old()}</details>`:'')};

 /* ---------- VÍDEOS: Liga → Temporada → Jornada ---------- */
 const gv=()=>S.v18=S.v18||{lg:'',season:'',j:'',val:{},msg:'',busy:false};
 const jn=s=>{const m=String(s).match(/(\d+)/);return m?+m[1]:1e9};
 function vSel(){const D=gv(),rows=vidRows(S.links||{}),lgs=[...new Set(rows.map(r=>r.lg))];
  if(!lgs.includes(D.lg))D.lg=lgs.includes('es')?'es':(lgs[0]||'');
  const seasons=[...new Set(rows.filter(r=>r.lg===D.lg).map(r=>r.season))].sort((a,b)=>b-a);if(!seasons.includes(D.season))D.season=seasons[0]||'';
  const js=[];rows.filter(r=>r.lg===D.lg&&r.season===D.season).forEach(r=>{if(!js.includes(r.j))js.push(r.j)});js.sort((a,b)=>jn(a)-jn(b));if(!js.includes(D.j))D.j=js[0]||'';
  return {D,rows,lgs,seasons,js,cur:rows.filter(r=>r.lg===D.lg&&r.season===D.season&&r.j===D.j)}}
 const vcur=r=>ytIds(r.y).map(i=>'https://youtu.be/'+i).join(' | ');
 const vval=(D,r)=>D.val[r.key]!==undefined?D.val[r.key]:vcur(r);
 function vst(D,r){const v=String(vval(D,r)).trim();if(!v)return ['',''];const ids=ytParse(v);if(!ids.length)return ['bad','⚠'];return ytIds(r.y).join(',')===ids.join(',')?['ok','✓']:['new','●']}
 function vidH(){const {D,rows,lgs,seasons,js,cur}=vSel();
  if(!rows.length)return '<div class="sec"><span>Añadir vídeos por jornada</span></div><div class="card mu">No hay batallas todavía.</div>';
  const nw=cur.filter(r=>vst(D,r)[0]==='new').length,have=cur.filter(r=>r.y).length;
  const sel=(k,arr,lab)=>`<label class="v18l"><span>${lab}</span><select onchange="v18Pick('${k}',this.value)" style="${inp}margin:0">${arr.map(x=>`<option value="${esc(x[0])}" ${x[0]===D[k]?'selected':''}>${esc(x[1])}</option>`).join('')}</select></label>`;
  const jopt=js.map(j=>{const rs=rows.filter(r=>r.lg===D.lg&&r.season===D.season&&r.j===j);return [j,j+' ('+rs.filter(r=>r.y).length+'/'+rs.length+')']});
  return `<div class="sec"><span>Añadir vídeos por jornada</span><span>${have}/${cur.length}</span></div>
  <div class="card"><div class="v18sel">${sel('lg',lgs.map(x=>[x,lgName(x)]),'1 · Liga')}${sel('season',seasons.map(x=>[x,x]),'2 · Temporada')}${sel('j',jopt,'3 · Jornada')}</div>
  <div class="mu" style="margin:10px 0 6px;font-size:12.5px">Pega el link de YouTube de cada batalla. Si pegas varios links a la vez (uno por línea), se reparten solos en orden desde el campo donde pegues.</div>
  ${cur.map(r=>{const st=vst(D,r);return `<div class="v18r"><div class="v18n"><b>${esc(r.a)}</b> <span>vs</span> <b>${esc(r.b)}</b>${r.tipo?` <em>${esc(r.tipo)}</em>`:''}</div><div class="v18f"><input class="v18i" data-k="${esc(r.key)}" value="${esc(vval(D,r))}" placeholder="https://youtu.be/…" oninput="v18In(this)" onpaste="v18Paste(event,this)" autocomplete="off" inputmode="url"><span class="v18s ${st[0]}">${st[1]}</span></div></div>`}).join('')||'<div class="mu">Esta jornada no tiene batallas. Añádelas en la pestaña Calendario.</div>'}
  <button class="btn sm" style="width:100%;margin-top:10px" onclick="v18Save()" id="v18btn" ${D.busy||!nw?'disabled':''}>${D.busy?'Guardando…':nw?'Guardar '+nw+' link'+(nw===1?'':'s'):'Sin cambios'}</button>
  ${D.msg?`<div class="mu" style="margin-top:8px">${esc(D.msg)}</div>`:''}
  <div class="mu" style="margin-top:8px;font-size:12px">¿Falta una jornada de 2026? Si aún no tiene batallas, créalas antes en Calendario.</div></div>`}
 window.v18Pick=(k,v)=>{const D=gv();D[k]=v;if(k==='lg'){D.season='';D.j=''}if(k==='season')D.j='';D.msg='';R()};
 function v18Badge(el){const D=gv(),r=vSel().cur.find(x=>x.key===el.dataset.k);if(!r)return;const st=vst(D,r),b=el.parentNode.querySelector('.v18s');if(b){b.className='v18s '+st[0];b.textContent=st[1]}
  const nw=vSel().cur.filter(x=>vst(D,x)[0]==='new').length,bt=document.getElementById('v18btn');if(bt){bt.disabled=!nw||D.busy;bt.textContent=nw?'Guardar '+nw+' link'+(nw===1?'':'s'):'Sin cambios'}}
 window.v18In=el=>{gv().val[el.dataset.k]=el.value;v18Badge(el)};
 window.v18Paste=(ev,el)=>{const t=(ev.clipboardData||window.clipboardData).getData('text')||'',ls=t.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(ls.length<2)return;
  ev.preventDefault();const all=[...document.querySelectorAll('.v18i')],i0=all.indexOf(el);ls.forEach((l,n)=>{const x=all[i0+n];if(!x)return;x.value=l;gv().val[x.dataset.k]=l;v18Badge(x)})};
 window.v18Save=async()=>{const D=gv();if(D.busy||!isAdmin())return;const {cur}=vSel(),todo=cur.filter(r=>vst(D,r)[0]==='new'),bad=cur.filter(r=>vst(D,r)[0]==='bad').length;if(!todo.length)return;
  D.busy=true;D.msg='';R();let ok=0,fail=0;
  const rs=await Promise.allSettled(todo.map(r=>B.setLink(r.key,ytParse(String(vval(D,r)).trim()).join(','))));
  rs.forEach((x,n)=>{const r=todo[n];if(x.status==='fulfilled'){const y=ytParse(String(vval(D,r)).trim()).join(',');S.links=S.links||{};S.links[r.key]=y;delete D.val[r.key];ok++}else{console.error('v18Save',r.key,x.reason);fail++}});
  window._LKc=null;try{localStorage.removeItem('vfms_links')}catch(e){}
  D.busy=false;D.msg=(ok?'✓ '+ok+' link'+(ok===1?'':'s')+' guardado'+(ok===1?'':'s')+'. ':'')+(fail?fail+' no se pudieron guardar. ':'')+(bad?bad+' con link no reconocido (revísalos).':'');R()};

 /* ---------- USUARIOS: ficha con regalos, colaborador y baneo ---------- */
 const gr=()=>S.rg=S.rg||{q:'',uid:null,u:'',shop:null,ban:null,collab:null,adm:false,votes:0,joined:'',msg:'',busy:false,mode:'give',log:[]};
 const giftItems=()=>SHOP.filter(x=>x&&x.id&&!(typeof isBst==='function'&&isBst(x))&&x.k!=='album');
 const KN=(typeof SHOP_NM!=='undefined')?SHOP_NM:{};
 const fdate=t=>{try{return new Date(t).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'})}catch(e){return ''}};
 function regH(){const D=gr(),s=D.shop;
  if(S.rgU===undefined){S.rgU=null;try{B.listUsersFull().then(us=>{S.rgU=us.map(x=>x.u).filter(Boolean).sort((a,b)=>a.localeCompare(b,'es'));R()}).catch(()=>{S.rgU=[]})}catch(e){S.rgU=[]}}
  const head=`<div class="sec"><span>Ficha de usuario</span></div><div class="card"><div class="mu" style="margin:0 0 8px">Busca a alguien por su nombre de usuario y gestiona todo desde aquí: regalos, acceso de colaborador y baneo.</div><div class="row" style="gap:8px"><input id="rg-q" list="rg-dl" value="${esc(D.q)}" placeholder="usuario" autocapitalize="none" autocomplete="off" oninput="S.rg.q=this.value" onkeydown="if(event.key==='Enter')rgFind()" style="${inp}flex:1;margin:0"><button class="btn sm" style="width:auto;margin:0" onclick="rgFind()">Buscar</button></div><datalist id="rg-dl">${(S.rgU||[]).map(u=>`<option value="${esc(u)}">`).join('')}</datalist>${D.msg&&!s?`<div class="mu" style="margin-top:8px">${esc(D.msg)}</div>`:''}</div>`;
  if(!s)return head;
  const own=Array.isArray(s.own)?s.own:[],alb=s.alb&&typeof s.alb==='object'?s.alb:{},nAlb=Object.values(alb).reduce((a,b)=>a+(+b||0),0);
  const items=giftItems(),groups=[...new Set(items.map(x=>x.k))],mode=D.mode==='take'?'take':'give',me=S.me&&S.me.uid===D.uid;
  const tags=[D.adm?'<em class="a18p n">Administrador</em>':'',D.collab?'<em class="a18p n">Colaborador'+(D.collab.cal?' + calendario':'')+'</em>':'',D.ban?'<em class="a18p" style="background:rgba(229,72,77,.25)">Baneado</em>':''].join('');
  const sec=(k,t,body)=>`<details class="card a18det" ${S.rgO&&S.rgO[k]?'open':''} ontoggle="(S.rgO=S.rgO||{})['${k}']=this.open"><summary style="font-size:14.5px">${t}</summary><div style="margin-top:10px">${body}</div></details>`;
  const gifts=`<div class="seg" style="margin:0 0 8px"><button class="${mode==='give'?'on':''}" onclick="S.rg.mode='give';R()">Dar monedas</button><button class="${mode==='take'?'on':''}" onclick="S.rg.mode='take';R()">Quitar monedas</button></div>
  <div class="row" style="gap:8px;margin-bottom:12px"><input id="rg-c" type="number" min="1" inputmode="numeric" placeholder="Cantidad" style="${inp}flex:1;margin:0"><button class="btn sm" style="width:auto;margin:0" onclick="rgCoins()" ${D.busy?'disabled':''}>${mode==='give'?'Dar':'Quitar'}</button></div>
  <div class="mu" style="margin:0 0 4px;font-size:12px">🛍️ Objeto de la tienda</div><div class="row" style="gap:8px;margin-bottom:12px"><select id="rg-i" style="${inp}flex:1;margin:0">${groups.map(g=>`<optgroup label="${esc(KN[g]||g)}">${items.filter(x=>x.k===g).map(x=>`<option value="${esc(x.id)}" ${own.includes(x.id)?'disabled':''}>${esc(x.n)}${own.includes(x.id)?' (ya lo tiene)':''}</option>`).join('')}</optgroup>`).join('')}</select><button class="btn sm" style="width:auto;margin:0" onclick="rgItem()" ${D.busy?'disabled':''}>Dar</button></div>
  <div class="mu" style="margin:0 0 4px;font-size:12px">🃏 Carta del álbum</div><select id="rg-a" style="${inp}margin:0 0 8px">${ALB.map(c=>`<option value="${esc(c.id)}">${esc(c.n)} · ${esc(({com:'Común',rar:'Rara',epi:'Épica',leg:'Legendaria',his:'Histórica'})[c.r]||c.r)}${c.p?' · '+esc(c.p):''}${alb[c.id]?' (tiene '+alb[c.id]+')':''}</option>`).join('')}</select>
  <div class="row" style="gap:8px"><input id="rg-n" type="number" min="1" max="20" value="1" inputmode="numeric" style="${inp}width:80px;flex:none;margin:0" aria-label="Cantidad"><button class="btn sm" style="flex:1;margin:0;white-space:nowrap" onclick="rgCard()" ${D.busy?'disabled':''}>Dar carta</button></div>
  <div class="mu" style="margin-top:10px;font-size:12px">Si el usuario tiene la app abierta, que la recargue para ver el cambio (si guarda algo antes de recargar, puede pisarlo).</div>`;
  const collab=D.adm?'<div class="mu">Es administrador: ya puede hacerlo todo.</div>':`<div class="row" style="gap:8px;align-items:center;margin-bottom:8px"><span style="flex:1">${D.collab?'Es colaborador de vídeos.':'No es colaborador.'}</span><button class="btn s sm" style="width:auto;margin:0" onclick="rgCollab(${D.collab?0:1})" ${D.busy?'disabled':''}>${D.collab?'Quitar acceso':'Dar acceso'}</button></div>${D.collab?`<div class="row" style="gap:8px;align-items:center"><span style="flex:1">Puede editar el calendario.</span><button class="btn s sm" style="width:auto;margin:0" onclick="rgCollabCal(${D.collab.cal?0:1})" ${D.busy?'disabled':''}>${D.collab.cal?'Quitar':'Permitir'}</button></div>`:''}<div class="mu" style="margin-top:8px;font-size:12px">Los colaboradores añaden y corrigen links de vídeos; no ven nada más del panel.</div>`;
  const ban=D.adm?'<div class="mu">No se puede banear a un administrador.</div>':me?'<div class="mu">No puedes banearte a ti mismo.</div>':D.ban?`<div style="margin-bottom:8px">Motivo: <b>${esc(D.ban.r||'')}</b><div class="mu" style="font-size:12px">${D.ban.ts?fdate(D.ban.ts)+' · ':''}por ${esc(D.ban.by||'admin')}</div></div><button class="btn s sm" style="width:100%;margin:0" onclick="rgUnban()" ${D.busy?'disabled':''}>Desbanear</button>`:`<textarea id="rg-br" rows="2" maxlength="300" placeholder="Motivo del baneo (lo verá la persona)" style="${inp}"></textarea><button class="btn sm" style="width:100%;margin:0;background:#E5484D;color:#fff" onclick="rgBan()" ${D.busy?'disabled':''}>🚫 Banear usuario</button>`;
  return head+`<div class="card" style="border-color:var(--ac)"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1;font-size:18px">@${esc(D.u)}</b>${tags}</div>
  <div class="mu" style="margin-top:8px;font-size:12.5px;line-height:1.7">${D.joined?'Desde '+esc(String(D.joined))+' · ':''}${D.votes} votos de liga<br>Monedas extra (regalos y ventas): <b>${(+s.bonus||0).toLocaleString('es')}</b> · Gastadas: <b>${(+s.spent||0).toLocaleString('es')}</b> · ${own.length} objeto${own.length===1?'':'s'} · ${nAlb} carta${nAlb===1?'':'s'}</div></div>
  ${sec('g','🎁 Regalos',gifts)}${sec('c','👥 Colaborador',collab)}${sec('b','🚫 Baneo',ban)}
  ${D.msg?`<div class="card" style="border-color:var(--ac)">${esc(D.msg)}</div>`:''}
  ${D.log.length?`<div class="card"><b>Esta sesión</b>${D.log.slice(-8).reverse().map(x=>`<div class="mu" style="margin-top:6px;font-size:12.5px">${esc(x)}</div>`).join('')}</div>`:''}`}
 window.rgFind=async()=>{const D=gr(),un=String(D.q||'').trim().toLowerCase().replace(/^@/,'');if(!un){D.msg='Escribe un usuario.';return R()}
  D.msg='Buscando…';D.shop=null;R();
  try{const uid=await B.usernameOwner(un);if(!uid||uid==='?'){D.msg='No encontré al usuario «'+un+'».';return R()}
   const [d,adm,cd,vs]=await Promise.all([B.getUser(uid),B.getAdmin(uid),FB.fm.getDoc(FB.fm.doc(FB.db,'collabs',uid)).catch(()=>null),B.votesOfUser(uid).catch(()=>[])]);
   D.uid=uid;D.u=(d&&d.u)||un;D.shop=(d&&d.shop&&typeof d.shop==='object')?d.shop:{own:[],spent:0};D.ban=(d&&d.ban)||null;D.adm=!!adm;D.joined=(d&&d.joined)||'';
   D.collab=cd&&cd.exists()?{cal:!!(cd.data()||{}).cal}:null;D.votes=(vs||[]).filter(v=>v&&!v.free).length;D.msg=''}catch(e){console.error(e);D.msg='No se pudo buscar (error de conexión).'}R()};
 const wrap=async(fn,okMsg)=>{const D=gr();if(!isAdmin()||!D.uid||D.busy)return;D.busy=true;R();
  try{await fn(D);D.msg='✓ '+okMsg;D.log.push('@'+D.u+': '+okMsg)}catch(e){console.error('rg',e);D.msg='No se pudo hacer el cambio ('+((e&&(e.code||e.message))||'error')+').'}D.busy=false;R()};
 async function rgApply(fn,okMsg){return wrap(async D=>{const d=await B.getUser(D.uid),cur=(d&&d.shop&&typeof d.shop==='object')?d.shop:{own:[],spent:0},nx=fn({...cur,own:Array.isArray(cur.own)?[...cur.own]:[]});if(!nx)throw new Error('sin cambios');
   await B.updateUser(D.uid,{shop:nx});D.shop=nx;if(S.me&&S.me.uid===D.uid)S.me={...S.me,shop:nx}},okMsg)}
 window.rgCoins=()=>{const D=gr(),n=Math.floor(+((document.getElementById('rg-c')||{}).value));if(!(n>0)){D.msg='Escribe una cantidad mayor que 0.';return R()}
  if(D.mode==='take'){if(!confirm('¿Quitar '+n+' monedas a @'+D.u+'?'))return;rgApply(s=>({...s,spent:(+s.spent||0)+n}),'Quitadas '+n+' monedas')}
  else rgApply(s=>({...s,bonus:Math.max(0,+s.bonus||0)+n}),'Dadas '+n+' monedas')};
 window.rgItem=()=>{const id=(document.getElementById('rg-i')||{}).value,it=giftItems().find(x=>x.id===id);if(!it)return;
  rgApply(s=>s.own.includes(id)?null:({...s,own:[...s.own,id]}),'Objeto «'+it.n+'» entregado')};
 window.rgCard=()=>{const id=(document.getElementById('rg-a')||{}).value,n=Math.max(1,Math.min(20,Math.floor(+((document.getElementById('rg-n')||{}).value))||1)),c=ALB.find(x=>x.id===id);if(!c)return;
  rgApply(s=>{const a={...(s.alb&&typeof s.alb==='object'?s.alb:{})};a[id]=(+a[id]||0)+n;return {...s,alb:a}},n+' × «'+c.n+'» entregada'+(n===1?'':'s'))};
 window.rgCollab=on=>{const D=gr();if(on)wrap(async D=>{const c=await B.grantCollab(D.u.toLowerCase(),S.me.uid);D.collab={cal:false};S.collabs=undefined},'@'+D.u+' ya es colaborador');
  else{if(!confirm('¿Quitar el acceso de colaborador a @'+D.u+'?'))return;wrap(async D=>{await B.revokeCollab(D.uid);D.collab=null;S.collabs=undefined},'Acceso de colaborador quitado')}};
 window.rgCollabCal=on=>wrap(async D=>{await FB.fm.setDoc(FB.fm.doc(FB.db,'collabs',D.uid),{cal:!!on},{merge:true});D.collab={cal:!!on};S.collabs=undefined},on?'Ahora puede editar el calendario':'Ya no puede editar el calendario');
 window.rgBan=()=>{const D=gr(),r=String((document.getElementById('rg-br')||{}).value||'').trim();if(r.length<3){D.msg='Escribe el motivo del baneo (mínimo 3 letras).';return R()}
  if(!confirm('¿Banear a @'+D.u+'?\n\nMotivo: '+r+'\n\nNo podrá usar la página hasta que lo desbanees.'))return;
  wrap(async D=>{const ban={r:r.slice(0,300),ts:Date.now(),by:(S.me&&S.me.u)||'admin'};await B.updateUser(D.uid,{ban});D.ban=ban;try{usersCacheClear()}catch(e){}S.banL=undefined},'@'+D.u+' fue baneado')};
 window.rgUnban=()=>{const D=gr();if(!confirm('¿Desbanear a @'+D.u+'?'))return;wrap(async D=>{await B.updateUser(D.uid,{ban:null});D.ban=null;try{usersCacheClear()}catch(e){}S.banL=undefined},'@'+D.u+' fue desbaneado')};
 window.regAdminV=()=>regH();

 /* ---------- enganches en el panel ---------- */
 const _p=adminV;
 adminV=function(){let h=_p.apply(this,arguments);if(typeof isAdmin==='function'&&!isAdmin())return h;
  const mk='<div class="sec"><span>Videos: pegar links y asignar solo</span></div>';
  try{if(h.includes(mk))h=h.replace(mk,vidH()+mk)}catch(e){console.error('vidH',e)}return h};
 try{VIEW.admin=adminV}catch(e){}

 if(!document.getElementById('a18-css')){const st=document.createElement('style');st.id='a18-css';st.textContent=
  '.a18h{display:flex;align-items:center;gap:10px;width:100%;background:none;border:0;padding:0;color:inherit;font:inherit;text-align:left;cursor:pointer}'
 +'.a18t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.a18t b{font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.a18t small{opacity:.65;font-size:12px}'
 +'.a18p{font-style:normal;font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.08)}.a18p.n{background:color-mix(in srgb,var(--ac) 25%,transparent)}.a18p.d{opacity:.7}'
 +'.a18sec{display:flex;justify-content:space-between;font-weight:800;font-size:13px;margin:14px 0 8px;opacity:.85}'
 +'.a18b{display:flex;align-items:center;gap:6px;padding:7px 0;border-top:1px solid var(--bd)}.a18n{flex:1;min-width:0;font-weight:700;font-size:13.5px;overflow:hidden;text-overflow:ellipsis}.a18n.r{text-align:right}'
 +'.a18sc{width:44px!important;margin:0!important;padding:8px 2px!important;text-align:center;border-radius:10px!important;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit}'
 +'.a18add{display:flex;align-items:center;gap:8px;margin:0 0 8px}.a18add input{flex:1;min-width:0;margin:0;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit}'
 +'.a18det{margin:0 0 4px}.a18det summary{cursor:pointer;font-weight:800;font-size:13px;padding:6px 0}'
 +'.v18sel{display:grid;gap:10px}.v18l span{display:block;font-size:12px;font-weight:800;opacity:.7;margin:0 0 4px}'
 +'.v18r{padding:9px 0;border-top:1px solid var(--bd)}.v18n{font-size:13.5px;margin:0 0 6px}.v18n span{opacity:.55}.v18n em{font-style:normal;font-size:11px;font-weight:800;opacity:.7}'
 +'.v18f{display:flex;align-items:center;gap:8px}.v18f input{flex:1;min-width:0;margin:0;padding:11px;border-radius:12px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit;font-size:13px}'
 +'.v18s{width:22px;text-align:center;font-weight:900}.v18s.ok{color:#4ade80}.v18s.new{color:var(--ac)}.v18s.bad{color:#fbbf24}';
  document.head.appendChild(st)}

 /* Al volver a pintar (sondeo, cambio de pestaña…) no se pierde el cursor: se devuelve el foco al campo que se estaba escribiendo */
 {let _lv=null,_lt=null;const _R=R;R=function(){const a=document.activeElement,ap=document.getElementById('app');let k=null,ss=0,se=0,st=0;const sy=window.scrollY,sx=window.scrollX,keep=S.v==='admin'&&_lv==='admin'&&_lt===S.admTab;
   const dm={};if(keep&&ap){const c={};ap.querySelectorAll('details').forEach(d=>{const sm=d.querySelector(':scope>summary'),t=(sm?sm.textContent:'').trim().slice(0,60);c[t]=(c[t]||0)+1;dm[t+'#'+c[t]]=d.open})}
   if(a&&ap&&ap.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)){const all=[...ap.querySelectorAll(a.tagName)];k={id:a.id||null,tag:a.tagName,n:all.indexOf(a),ph:a.getAttribute('placeholder')||''};try{ss=a.selectionStart;se=a.selectionEnd}catch(e){}st=a.scrollTop||0}
   const r=_R.apply(this,arguments);
   try{if(k){let n=k.id?document.getElementById(k.id):null;if(!n){n=[...document.getElementById('app').querySelectorAll(k.tag)][k.n];if(n&&(n.getAttribute('placeholder')||'')!==k.ph)n=null}
    if(n&&n!==document.activeElement){n.focus({preventScroll:true});try{if(ss!=null)n.setSelectionRange(ss,se)}catch(e){}if(st)n.scrollTop=st}}}catch(e){}
   if(keep){try{const c={};document.getElementById('app').querySelectorAll('details').forEach(d=>{const sm=d.querySelector(':scope>summary'),t=(sm?sm.textContent:'').trim().slice(0,60);c[t]=(c[t]||0)+1;const o=dm[t+'#'+c[t]];if(o!=null&&d.open!==o)d.open=o})}catch(e){}}
   if(keep){try{if(Math.abs(window.scrollY-sy)>2)window.scrollTo(sx,sy)}catch(e){}}_lv=S.v;_lt=S.admTab;
   return r}}
})();
