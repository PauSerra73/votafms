
/* ===== PANEL DE ADMINISTRADOR · PLANILLAS POR LIGA Y TEMPORADA =====
   Independiente del Modo editor. Eliges liga > temporada > planilla (antigua / actual)
   y editas rondas, nombres, casillas, puntos máximos y la diferencia para réplica.
   Se guarda en config/economia (campo «pl»), así que no necesita reglas nuevas de Firestore. */
const PL={cfg:{},work:{},ts:0,lg:'es',tp:null,vr:'',fm:'a',op:{a:null,c:null},dirty:false,busy:false,msg:'',bypass:false};
const plClone=o=>JSON.parse(JSON.stringify(o));
const plSame=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const plSan=(s,n)=>String(s==null?'':s).replace(/[<>&"`\\]/g,'').replace(/'/g,'’').slice(0,n||28);
const plSeasons=lg=>SEASON_OPTS[lg]||[['2026','Temporada 2026 (la actual)']];
const plKey=(lg,tp,vr)=>lg+'|'+tp+(vr?'|'+vr:'');
const plKeyNow=(lg,tp)=>plKey(lg,tp,(lg==='in'&&tp==='2020'&&S.bt&&/Fase de grupos/.test(S.bt.j||''))?'g':'');
/* --- limpieza / validación --- */
function plCleanA(a){if(!Array.isArray(a)||!a.length||a.length>16)return null;const out=[];
 for(const r of a){if(!r||!Array.isArray(r.p)||!r.p.length||r.p.length>6)return null;const o={n:plSan(r.n,28)||'Ronda',p:[]};
  for(const p of r.p){if(!p)return null;const q={c:Math.min(20,Math.max(1,Math.round(+p.c)||1))};
   if(p.t!=null&&String(p.t).trim())q.t=plSan(p.t,28);
   const m=Math.round(+p.max);if(p.max!=null&&m>=1&&m<=10&&m!==4)q.max=m;if(p.rv)q.rv=1;o.p.push(q)}
  out.push(o)}return out}
function plCleanC(a){if(!Array.isArray(a)||!a.length||a.length>14)return null;
 const out=a.filter(x=>x&&x.k!=null).map(x=>({k:plSan(x.k,24).toUpperCase()||'RONDA',max:Math.min(10,Math.max(1,Math.round(+x.max)||10))}));return out.length?out:null}
function plCleanCfg(c){const out={};if(!c||typeof c!=='object')return out;
 Object.keys(c).forEach(k=>{const m=/^([a-z]{2})\|(\d{4})(\|g)?$/.exec(k);if(!m||!L.some(l=>l.i===m[1]))return;const v=c[k],o={};if(!v||typeof v!=='object')return;
  const a=plCleanA(v.a),ct=plCleanC(v.c);if(a)o.a=a;if(ct)o.c=ct;
  if(v.d!=null&&+v.d>=0&&+v.d<=6&&(+v.d*2)%1===0)o.d=+v.d;
  if(Object.keys(o).length)out[k]=o});return out}
/* --- cómo está hoy cada planilla (lo calcula la propia página, sin mis cambios) --- */
function plDefault(lg,tp,vr){const l=L.find(x=>x.i===lg);if(!l)return {a:[],c:[],d:0};
 const sv={temp:S.temp,libre:S.libre,duelOn:S.duelOn,bt:S.bt,lg:S.lg,hf:S.hf,fmt:S.fmt};let a=[],c=[],d=0;PL.bypass=true;
 try{S.temp=tp;S.libre=false;S.duelOn=false;S.lg=lg;S.hf=0;S.fmt='antigua';S.bt=vr==='g'?{j:'Fase de grupos'}:null;
  a=plClone(fmtRounds('antigua',l));fmtRounds('actual',l);c=ACT.map(x=>({k:x.k,max:x.max}));d=defDif()||0}
 catch(e){console.error(e)}
 finally{Object.assign(S,sv);PL.bypass=false;try{window.actRestore&&window.actRestore()}catch(e){}}
 return {a,c,d}}
/* --- aplicar a la página --- */
window.plAct=function(l,t){if(PL.bypass||!l||S.libre||S.duelOn)return null;const o=PL.cfg[plKeyNow(l.i,t)];if(!o)return null;const r=o.c;return r?r.map(x=>({k:x.k,max:x.max})):null};
{const _f=fmtRounds;fmtRounds=function(f,l){const r=_f(f,l);if(f==='actual'||PL.bypass||S.libre||S.duelOn||!l)return r;const o=PL.cfg[plKeyNow(l.i,S.temp)];return(o&&o.a)?plClone(o.a):r}}
{const _d=defDif;defDif=function(){const r=_d();if(PL.bypass||S.libre||S.duelOn)return r;const o=PL.cfg[plKeyNow(S.lg,S.temp)];if(!o||o.d==null)return r;let d=o.d||null;if(d&&S.fmt==='actual'&&!S.hf&&d%1)d=Math.ceil(d);return d}}
window.plApplyDoc=function(x){if(!x||!x.plTs||x.plTs===PL.ts||PL.dirty)return;try{PL.cfg=plCleanCfg(JSON.parse(x.pl||'{}'));PL.work=plClone(PL.cfg);PL.ts=x.plTs;if(S.v==='admin'&&S.admTab==='plan')R()}catch(e){}};
{const _pa=window.plApplyDoc;window.plApplyDoc=function(x){try{pkSync(x)}catch(e){}return _pa(x)}}
/* --- edición --- */
const plK=()=>plKey(PL.lg,PL.tp||plSeasons(PL.lg)[0][0],PL.vr);
function plDef(){const k=plK().split('|');return plDefault(k[0],k[1],k[2]||'')}
function plEff(fm){const w=PL.work[plK()]||{},d=plDef();return fm==='a'?(w.a||d.a):(w.c||d.c)}
function plList(fm){const k=plK(),w=PL.work[k]||(PL.work[k]={});if(!w[fm])w[fm]=plClone(plEff(fm));PL.dirty=true;return w[fm]}
function plLg(id){PL.lg=id;PL.tp=plSeasons(id)[0][0];PL.vr='';R()}
function plTp(t){PL.tp=t;PL.vr=(PL.lg==='in'&&t==='2020')?(PL.vr||'g'):'';R()}
function plVr(v){PL.vr=v;R()}
function plFm(f){PL.fm=f;R()}
function plRound(f,i){PL.op[f]=PL.op[f]===i?null:i;R()}
const plMv=(a,i,d)=>{const j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]]};
/* antigua */
function plRN(i,v){plList('a')[i].n=plSan(v,28)||'Ronda'}
function plPT(i,j,v){const p=plList('a')[i].p[j],t=plSan(v,28).trim();if(t)p.t=t;else delete p.t}
function plPC(i,j,d){const p=plList('a')[i].p[j];p.c=Math.min(20,Math.max(1,p.c+d));R()}
function plPM(i,j,d){const p=plList('a')[i].p[j],m=Math.min(10,Math.max(1,(p.max||4)+d));if(m===4)delete p.max;else p.max=m;R()}
function plPRv(i,j){const p=plList('a')[i].p[j];if(p.rv)delete p.rv;else p.rv=1;R()}
function plPAdd(i){const r=plList('a')[i];if(r.p.length>=6)return;r.p.forEach((p,j)=>{if(!p.t)p.t='Parte '+(j+1)});r.p.push({t:'Parte '+(r.p.length+1),c:6});R()}
function plPDel(i,j){const r=plList('a')[i];if(r.p.length<2)return;r.p.splice(j,1);R()}
function plRAdd(){const a=plList('a');if(a.length>=16)return;a.push({n:'Ronda '+(a.length+1),p:[{c:6}]});PL.op.a=a.length-1;R()}
function plRDel(i){const a=plList('a');if(a.length<2||!confirm('¿Quitar la ronda «'+a[i].n+'»?'))return;a.splice(i,1);PL.op.a=null;R()}
function plRMv(i,d){plMv(plList('a'),i,d);const j=i+d;if(j>=0&&j<plList('a').length)PL.op.a=j;R()}
/* actual */
function plAN(i,v){plList(PL.fm)[i].k=plSan(v,24).toUpperCase()||'RONDA'}
function plAM(i,d){const x=plList(PL.fm)[i];x.max=Math.min(10,Math.max(1,x.max+d));R()}
function plAAdd(){const a=plList(PL.fm);if(a.length>=14)return;a.push({k:'RONDA '+(a.length+1),max:10});PL.op.c=a.length-1;R()}
function plADel(i){const a=plList(PL.fm);if(a.length<2||!confirm('¿Quitar la ronda «'+a[i].k+'»?'))return;a.splice(i,1);PL.op.c=null;R()}
function plAMv(i,d){plMv(plList(PL.fm),i,d);const j=i+d;if(j>=0&&j<plList(PL.fm).length)PL.op.c=j;R()}
/* diferencia */
function plDd(d){const w=PL.work[plK()]||(PL.work[plK()]={}),cur=w.d!=null?w.d:plDef().d;w.d=Math.min(6,Math.max(0,cur+d));PL.dirty=true;R()}
/* restablecer */
function plResetFm(){const w=PL.work[plK()];if(!w||!confirm('¿Volver esta planilla a como estaba originalmente?'))return;
 if(PL.fm==='a')delete w.a;else{delete w.c;delete w.c5}PL.dirty=true;R()}
function plResetSeason(){if(!PL.work[plK()]||!confirm('¿Quitar TODAS las personalizaciones de esta temporada?'))return;delete PL.work[plK()];PL.dirty=true;R()}
function plBuild(){const out={};Object.keys(PL.work).forEach(k=>{const p=k.split('|'),d=plDefault(p[0],p[1],p[2]||''),w=PL.work[k],o={};
 const a=plCleanA(w.a);if(a&&!plSame(a,d.a))o.a=a;
 const c=plCleanC(w.c);if(c&&!plSame(c,d.c))o.c=c;
 if(w.d!=null&&+w.d!==d.d)o.d=+w.d;
 if(Object.keys(o).length)out[k]=o});return out}
async function plSave(){if(!isAdmin()||PL.busy)return;const out=plBuild(),js=JSON.stringify(out);
 PL.busy=true;PL.msg='Guardando…';R();
 try{const fm=FB.fm,ts=Date.now();await fm.setDoc(fm.doc(FB.db,'config','economia'),{pl:js,plTs:ts,plBy:S.me.uid},{merge:true});
  PL.cfg=out;PL.work=plClone(out);PL.ts=ts;PL.dirty=false;PL.msg='✓ Publicado. Ya lo ven todos los usuarios (en las votaciones nuevas).'}
 catch(e){PL.msg='No se pudo guardar ('+((e&&e.code)||'error')+'). Revisa tu conexión y que seas administrador.'}
 PL.busy=false;R()}
/* --- pantalla --- */
const plSt=(m,p,v)=>`<div class="edst"><button onclick="${m}" aria-label="Menos">−</button><b>${v}</b><button onclick="${p}" aria-label="Más">+</button></div>`;
const plBtns=(u,d,x,i,n)=>`<button class="edmv" onclick="${u}" ${i?'':'disabled'} aria-label="Subir">↑</button><button class="edmv" onclick="${d}" ${i<n-1?'':'disabled'} aria-label="Bajar">↓</button><button class="edx" onclick="${x}" ${n<2?'disabled':''} aria-label="Quitar">✕</button>`;
const plRow=(f,i,nm,sub)=>`<button class="card plrow" onclick="plRound('${f}',${i})" aria-expanded="false"><span class="edn">${i+1}</span><b>${nm}</b><small>${sub}</small><i>▾</i></button>`;
const plClose=(f,i)=>`<button class="edmv" onclick="plRound('${f}',${i})" aria-label="Cerrar ronda">▴</button>`;
function plBodyA(){const rd=plEff('a');
 return `<div class="mu" style="margin:0 2px 10px">Cada ronda se divide en partes (por ejemplo Minuto 1 y Minuto 2) y cada parte tiene sus casillas. Toca una ronda para editarla.</div>`
 +rd.map((r,i)=>{if(PL.op.a!==i)return plRow('a',i,esc(r.n),r.p.length+' parte'+(r.p.length>1?'s':'')+' · '+r.p.reduce((t,p)=>t+p.c,0)+' casillas');
 return `<div class="card edr"><div class="edrow"><span class="edn">${i+1}</span><input value="${esc(r.n)}" maxlength="28" placeholder="Nombre de la ronda" oninput="plRN(${i},this.value)">${plBtns(`plRMv(${i},-1)`,`plRMv(${i},1)`,`plRDel(${i})`,i,rd.length)}${plClose('a',i)}</div>
${r.p.map((p,j)=>`<div class="edpt"><div class="edrow"><input value="${esc(p.t||'')}" maxlength="28" placeholder="Título de la parte (opcional)" oninput="plPT(${i},${j},this.value)"><button class="edx" onclick="plPDel(${i},${j})" ${r.p.length<2?'disabled':''} aria-label="Quitar parte">✕</button></div>
<div class="edrow"><span class="mu">Casillas por MC</span>${plSt(`plPC(${i},${j},-1)`,`plPC(${i},${j},1)`,p.c)}</div>
<div class="edrow"><span class="mu">Puntos máx. por casilla</span>${plSt(`plPM(${i},${j},-1)`,`plPM(${i},${j},1)`,p.max||4)}</div>
<div class="edrow" style="margin-bottom:0"><span class="mu">Orden invertido (tipo Hard)</span><button class="edchip${p.rv?' on':''}" style="margin-left:auto" onclick="plPRv(${i},${j})">${p.rv?'Sí':'No'}</button></div></div>`).join('')}
<button class="btn s sm" style="margin:0" onclick="plPAdd(${i})" ${r.p.length>=6?'disabled':''}>+ Añadir parte</button></div>`}).join('')
 +`<button class="btn s" onclick="plRAdd()" ${rd.length>=16?'disabled':''}>+ Añadir ronda</button>`}
function plBodyC(){const rd=plEff('c');
 return `<div class="mu" style="margin:0 2px 10px">Cada fila es una ronda con una casilla por MC. El medio punto es un interruptor de esta misma planilla: no necesita rondas propias. Toca una ronda para editarla.</div>`
 +rd.map((x,i)=>PL.op.c!==i?plRow('c',i,esc(x.k),'máx. '+x.max)
 :`<div class="card edr"><div class="edrow"><span class="edn">${i+1}</span><input value="${esc(x.k)}" maxlength="24" placeholder="Nombre de la ronda" oninput="plAN(${i},this.value)">${plBtns(`plAMv(${i},-1)`,`plAMv(${i},1)`,`plADel(${i})`,i,rd.length)}${plClose('c',i)}</div><div class="edrow" style="margin-bottom:0"><span class="mu">Puntaje máximo de la casilla</span>${plSt(`plAM(${i},-1)`,`plAM(${i},1)`,x.max)}</div></div>`).join('')
 +`<button class="btn s" onclick="plAAdd()" ${rd.length>=14?'disabled':''}>+ Añadir ronda</button>`}
function planV(){if(!isAdmin())return '';
 if(PL.fm!=='a'&&PL.fm!=='c')PL.fm='c';
 if(!PL.tp||!plSeasons(PL.lg).some(o=>o[0]===PL.tp))PL.tp=plSeasons(PL.lg)[0][0];
 const l=L.find(x=>x.i===PL.lg)||L[0],ss=plSeasons(PL.lg),key=plK(),w=PL.work[key]||{},has=k=>!!PL.work[k]&&Object.keys(PL.work[k]).length>0;
 const lgSel=L.map(x=>{const n=Object.keys(PL.work).filter(k=>k.startsWith(x.i+'|')&&Object.keys(PL.work[k]).length).length;return `<option value="${x.i}" ${PL.lg===x.i?'selected':''}>${esc(x.n)}${n?' ●':''}</option>`}).join('');
 const tpSel=ss.map(o=>`<option value="${o[0]}" ${PL.tp===o[0]?'selected':''}>${esc(o[0]==='2026'?'2026 (actual)':o[1].replace('Temporada ',''))}${(has(PL.lg+'|'+o[0])||has(PL.lg+'|'+o[0]+'|g'))?' ●':''}</option>`).join('');
 const vr=(PL.lg==='in'&&PL.tp==='2020')?`<label class="v18l"><span>Parte de la temporada</span><select onchange="plVr(this.value)" style="width:100%;margin:0;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit"><option value="g" ${PL.vr==='g'?'selected':''}>Fase de grupos${has('in|2020|g')?' ●':''}</option><option value="" ${PL.vr===''?'selected':''}>Resto de la temporada${has('in|2020')?' ●':''}</option></select></label>`:'';
 const sel=(lab,fn,opts)=>`<label class="v18l"><span>${lab}</span><select onchange="${fn}(this.value)" style="width:100%;margin:0;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit">${opts}</select></label>`;
 const seg=`<div class="seg">${[['a','Antigua'],['c','Actual']].map(([k,t])=>`<button class="${PL.fm===k?'on':''}" onclick="plFm('${k}')">${t}${w[k]?' ●':''}</button>`).join('')}</div>`;
 const d=w.d!=null?w.d:plDef().d;
 const dirty=PL.dirty?'<span style="color:var(--ac);font-size:12px;font-weight:800">● Sin publicar</span>':'';
 return `<div class="sec"><span>Planillas por liga y temporada</span>${dirty}</div>
<div class="card"><div class="v18sel">${sel('1 · Liga','plLg',lgSel)}${sel('2 · Temporada','plTp',tpSel)}${vr}</div><div class="mu" style="font-size:12px;margin-top:8px">● marca lo que ya personalizaste. Los cambios afectan a las votaciones nuevas; las ya guardadas no se tocan.</div></div>
<div class="sec"><span>3 · Planilla</span><span>${esc(l.n.replace('FMS ',''))} ${esc(PL.tp)}${PL.vr==='g'?' · grupos':''}</span></div>${seg}
${PL.fm==='a'?plBodyA():plBodyC()}
<div class="card"><div class="edrow" style="margin-bottom:4px"><b>Diferencia para réplica</b>${plSt('plDd(-0.5)','plDd(0.5)',d?String(d).replace('.',','):'Auto')}</div><div class="mu" style="font-size:12px">Si la diferencia entre los dos MCs es menor, va a réplica. «Auto» = la página decide sola.</div></div>
<details class="card a18det"><summary>Restablecer</summary><div class="row" style="gap:8px;margin-top:8px"><button class="btn s" style="flex:1;margin:0" onclick="plResetFm()">Esta planilla</button><button class="btn s" style="flex:1;margin:0" onclick="plResetSeason()">Toda la temporada</button></div></details>
<div class="card"><button class="btn" style="margin:0" onclick="plSave()" ${PL.busy?'disabled':''}>${PL.busy?'Guardando…':'Guardar y publicar para todos'}</button>${PL.msg?`<div class="mu" style="margin-top:8px">${esc(PL.msg)}</div>`:''}</div>`}

/* ===== AUTOGUARDADO DE LA VOTACIÓN EN CURSO =====
   Cada punto que pones se guarda solo (en el teléfono al instante y en tu cuenta unos segundos después).
   Si sales sin querer, tienes 1 hora (desde tu último cambio) para volver a esa batalla y seguir donde ibas.
   Pasada la hora, el borrador se borra y la votación empieza de cero. */
{let _t=0,_sig='',_fs=0;
 const okNow=()=>!!(S.me&&S.v==='vote'&&S.bt&&S.sc&&!S.editId&&!S.duelOn&&!S.saving&&!(S.lg==='wc'&&S.wcf)&&hasScores());
 function snap(){const m=drMap(),k=drKeyNow(),id=drId(k);if(S.drDone===id)return;
  const sc=JSON.stringify(S.sc),sig=id+'|'+sc+'|'+S.fmt+'|'+(S.hf?1:0)+'|'+(S.rep||'')+'|'+(S.dif||'')+'|'+S.ri+'|'+S.pi;
  if(sig===_sig)return;_sig=sig;
  m[id]={k,l:S.lg,free:!!S.libre,temp:S.temp||'2026',a:S.bt.a,b:S.bt.b,j:S.bt.j||'',y:S.bt.y||null,sc,rep:S.rep||null,hf:S.hf?1:0,dif:S.dif||null,first:S.first||0,fmt:S.fmt==='actual'?'actual':'antigua',ri:S.ri||0,pi:S.pi||0,ts:Date.now()};
  drStore(true);clearTimeout(_fs);_fs=setTimeout(()=>{try{drStore()}catch(e){}},6000)}
 function sched(){if(!okNow())return;clearTimeout(_t);_t=setTimeout(()=>{try{if(okNow())snap()}catch(e){}},350)}
 const _R=R;R=function(){const r=_R.apply(this,arguments);try{sched()}catch(e){}return r};
 /* al salir de la app o cambiar de pestaña, se manda a tu cuenta enseguida */
 const flush=()=>{try{if(okNow())snap();clearTimeout(_fs);if(S.dr)drStore()}catch(e){}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});window.addEventListener('pagehide',flush);
 /* limpieza de borradores vencidos cada minuto */
 setInterval(()=>{try{if(S.dr&&drPurge()&&S.v==='home')R()}catch(e){}},60000);
 window.addEventListener('pageshow',()=>{_sig=''});
}

/* ===== MODO MANTENIMIENTO =====
   El administrador escribe el texto en Panel de administrador → 🛠️ Mantenimiento y lo activa.
   Se guarda en Firestore: config/mantenimiento = {on, t (título), b (mensaje), ts, by}.
   Mientras esté activo, TODOS ven una pantalla completa que no deja hacer nada; solo entran los administradores.
   Se activa y se quita en vivo (onSnapshot), sin recargar la página. */
(function(){
const MN={on:false,t:'',b:'',ts:0};window.MN=MN;
const DT='Estamos en mantenimiento',DB='La página está en mantenimiento.\nVuelve más tarde.';
const lo=s=>String(s||'').toLowerCase();
const isDev=()=>!!(S.me&&S.admin);
/* Mantenimiento programado: config/mantprog = {on, s (inicio ms), e (fin ms), t, b, ts, by}. Entra y sale solo a esa hora. */
const MP={on:false,s:0,e:0,t:'',b:''};window.MNP=MP;
const progOn=()=>!!(MP.on&&MP.s&&MP.e&&Date.now()>=MP.s&&Date.now()<MP.e);
const active=()=>MN.on||progOn();
const cur=()=>MN.on?MN:{t:MP.t,b:MP.b,ts:MP.s};
const blocked=()=>active()&&!isDev();window.mntBlocked=blocked;

/* ---------- estilos ---------- */
{const st=document.createElement('style');st.textContent=`
@property --mna{syntax:'<angle>';initial-value:0deg;inherits:false}
body.mnton .ov{z-index:2147483600!important}
#mntov,#mntpv{position:fixed;inset:0;z-index:2147483200;display:flex;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;box-sizing:border-box;color:#fff;background:#04040c;isolation:isolate;padding:max(24px,env(safe-area-inset-top)) 20px max(24px,env(safe-area-inset-bottom));animation:mnIn .6s ease both}
#mntpv{z-index:2147483300}
.mn-bg{position:fixed;inset:0;z-index:-1;overflow:hidden;background:radial-gradient(120% 90% at 50% -10%,#1b1450 0%,#080818 52%,#03030a 100%)}
.mn-bl{position:absolute;border-radius:50%;filter:blur(80px);opacity:.5;mix-blend-mode:screen;will-change:transform}
.mn-b1{width:62vmax;height:62vmax;left:-18vmax;top:-20vmax;background:#7c5cff;animation:mnB1 19s ease-in-out infinite alternate}
.mn-b2{width:54vmax;height:54vmax;right:-16vmax;top:12vmax;background:#06b6d4;opacity:.38;animation:mnB2 23s ease-in-out infinite alternate}
.mn-b3{width:48vmax;height:48vmax;left:18vmax;bottom:-24vmax;background:#ff3d9a;opacity:.34;animation:mnB3 27s ease-in-out infinite alternate}
.mn-gr{position:absolute;left:-60%;right:-60%;bottom:-6%;height:52%;background-image:linear-gradient(rgba(139,108,255,.55) 1px,transparent 1px),linear-gradient(90deg,rgba(139,108,255,.55) 1px,transparent 1px);background-size:60px 60px;transform:perspective(520px) rotateX(64deg);transform-origin:50% 100%;-webkit-mask-image:linear-gradient(to top,#000 0%,transparent 80%);mask-image:linear-gradient(to top,#000 0%,transparent 80%);animation:mnGr 2.4s linear infinite;opacity:.55}
.mn-sp{position:absolute;inset:0;background:radial-gradient(460px circle at var(--mx,50%) var(--my,38%),rgba(139,108,255,.24),transparent 62%)}
.mn-st{position:absolute;inset:0}
.mn-st i{position:absolute;border-radius:50%;background:#fff;opacity:.2;animation:mnTw 3.4s ease-in-out infinite}
.mn-c{position:relative;margin:auto;width:min(100%,580px);box-sizing:border-box;text-align:center;padding:38px 28px 28px;border-radius:34px;background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.03) 70%);border:1px solid rgba(255,255,255,.15);-webkit-backdrop-filter:blur(24px) saturate(1.5);backdrop-filter:blur(24px) saturate(1.5);box-shadow:0 34px 100px rgba(0,0,0,.7),0 0 0 1px rgba(124,92,255,.22),inset 0 1px 0 rgba(255,255,255,.28),0 0 140px rgba(124,92,255,.28);animation:mnUp .95s cubic-bezier(.2,1,.3,1) both}
.mn-c::before{content:'';position:absolute;inset:-1px;border-radius:inherit;padding:2px;background:conic-gradient(from var(--mna),transparent 0 62%,#a78bfa 76%,#22d3ee 88%,#ff4fa3 95%,transparent 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);pointer-events:none;animation:mnSp 6s linear infinite}
.mn-ic{position:relative;width:170px;height:140px;margin:0 auto 4px}
.mn-ic::before{content:'';position:absolute;left:50%;top:50%;width:190px;height:190px;margin:-95px 0 0 -95px;border-radius:50%;background:radial-gradient(circle,rgba(139,108,255,.55),rgba(34,211,238,.18) 45%,transparent 70%);filter:blur(10px);animation:mnPu 3.4s ease-in-out infinite}
.mn-ic svg{position:relative;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 0 14px rgba(139,108,255,.75))}
.mn-g1,.mn-g2{transform-box:fill-box;transform-origin:center}
.mn-g1{animation:mnG1 16s linear infinite}
.mn-g2{animation:mnG2 10.67s linear infinite}
.mn-bd{display:inline-flex;align-items:center;gap:9px;padding:8px 16px;border-radius:99px;font-size:11.5px;font-weight:900;letter-spacing:.18em;text-transform:uppercase;color:#fde68a;background:rgba(251,191,36,.12);border:1px solid rgba(251,191,36,.38);box-shadow:0 0 28px rgba(251,191,36,.18)}
.mn-bd i{width:9px;height:9px;border-radius:50%;background:#fbbf24;box-shadow:0 0 0 0 rgba(251,191,36,.7);animation:mnDot 1.6s ease-out infinite}
.mn-h{margin:20px 0 0;font-size:clamp(30px,7vw,46px);line-height:1.08;font-weight:900;letter-spacing:-.025em;word-break:break-word;background:linear-gradient(90deg,#fff 0%,#c4b5fd 30%,#67e8f9 55%,#fff 80%);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:mnSh 7s linear infinite}
.mn-t{margin:18px auto 0;max-width:46ch;font-size:clamp(16px,2.7vw,19.5px);line-height:1.62;font-weight:500;color:rgba(255,255,255,.84);white-space:pre-wrap;word-break:break-word}
.mn-t a,.mn-t .mga{color:#67e8f9}
.mn-pr{position:relative;width:min(100%,330px);height:6px;margin:30px auto 0;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}
.mn-pr::after{content:'';position:absolute;top:0;bottom:0;width:40%;border-radius:inherit;background:linear-gradient(90deg,transparent,#8b6cff,#22d3ee,transparent);animation:mnPr 1.9s ease-in-out infinite}
.mn-cp{margin-top:14px;font-size:11.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.5)}
.mn-sb{margin-top:6px;font-size:12.5px;color:rgba(255,255,255,.4)}
.mn-ft{margin-top:24px;padding-top:16px;border-top:1px solid rgba(255,255,255,.1);font-size:12.5px;line-height:1.5;color:rgba(255,255,255,.55);display:flex;flex-direction:column;align-items:center;gap:10px}
.mn-ft button,.mn-adm{font:inherit;font-weight:800;font-size:13px;color:rgba(255,255,255,.8);background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.2);border-radius:12px;padding:10px 16px;cursor:pointer;transition:.2s}
.mn-ft button:hover,.mn-adm:hover{background:rgba(139,108,255,.3);border-color:rgba(167,139,250,.7);color:#fff}
.mn-adm{display:block;margin:24px auto 0;opacity:.75}
.mn-x{position:absolute;top:14px;right:14px;z-index:3;width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,255,255,.12);color:#fff;font-size:16px;cursor:pointer}
.mn-pv{position:fixed;left:0;right:0;top:0;z-index:3;text-align:center;padding:max(8px,env(safe-area-inset-top)) 56px 8px;font-size:12px;font-weight:800;letter-spacing:.06em;color:#fde68a;background:rgba(251,191,36,.14)}
@keyframes mnIn{from{opacity:0}to{opacity:1}}
@keyframes mnUp{from{opacity:0;transform:translateY(34px) scale(.95)}to{opacity:1;transform:none}}
@keyframes mnSp{to{--mna:360deg}}
@keyframes mnB1{to{transform:translate(16vmax,10vmax) scale(1.18)}}
@keyframes mnB2{to{transform:translate(-14vmax,16vmax) scale(.86)}}
@keyframes mnB3{to{transform:translate(-16vmax,-12vmax) scale(1.22)}}
@keyframes mnGr{to{background-position:0 60px,60px 0}}
@keyframes mnTw{50%{opacity:.95;transform:scale(1.7)}}
@keyframes mnG1{to{transform:rotate(360deg)}}
@keyframes mnG2{from{transform:rotate(22.5deg)}to{transform:rotate(-337.5deg)}}
@keyframes mnPu{50%{transform:scale(1.18);opacity:.75}}
@keyframes mnDot{70%{box-shadow:0 0 0 10px rgba(251,191,36,0)}100%{box-shadow:0 0 0 0 rgba(251,191,36,0)}}
@keyframes mnSh{to{background-position:-300% 0}}
@keyframes mnPr{0%{left:-40%}100%{left:100%}}
@media (prefers-reduced-motion:reduce){#mntov *,#mntpv *,#mntov,#mntpv{animation-duration:.01ms!important;animation-iteration-count:1!important}}
`;document.head.appendChild(st)}

/* ---------- engranajes SVG ---------- */
function gear(cx,cy,ro,ri,n,h){const p=[],s=Math.PI*2/n;for(let i=0;i<n;i++){const a=i*s;[[ri,a-s*.29],[ro,a-s*.14],[ro,a+s*.14],[ri,a+s*.29]].forEach(([r,t])=>p.push((cx+r*Math.cos(t)).toFixed(1)+' '+(cy+r*Math.sin(t)).toFixed(1)))}
 return 'M'+p.join('L')+'Z M'+(cx-h)+' '+cy+'a'+h+' '+h+' 0 1 0 '+(2*h)+' 0a'+h+' '+h+' 0 1 0 -'+(2*h)+' 0Z'}
const GEARS=`<svg viewBox="0 0 150 125" aria-hidden="true"><defs><linearGradient id="mng1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#22d3ee"/></linearGradient><linearGradient id="mng2" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6fb5"/><stop offset="1" stop-color="#8b6cff"/></linearGradient></defs><path class="mn-g1" d="${gear(62,62,46,37,12,15)}" fill="url(#mng1)" fill-rule="evenodd" stroke="rgba(255,255,255,.5)" stroke-width="1.2"/><path class="mn-g2" d="${gear(118,92,25,19,8,8)}" fill="url(#mng2)" fill-rule="evenodd" stroke="rgba(255,255,255,.5)" stroke-width="1.2"/></svg>`;
function stars(){let h='';for(let i=0;i<64;i++){const z=(Math.random()*2.2+.8).toFixed(1);h+=`<i style="left:${(Math.random()*100).toFixed(1)}%;top:${(Math.random()*100).toFixed(1)}%;width:${z}px;height:${z}px;animation-delay:-${(Math.random()*4).toFixed(2)}s;animation-duration:${(2.6+Math.random()*3).toFixed(1)}s"></i>`}return h}
const body=b=>{try{return typeof msgFmt==='function'?msgFmt(b):esc(b)}catch(e){return esc(b)}};

/* ---------- pantalla ---------- */
function mk(pre,t,b){
 const o=document.createElement('div');o.id=pre?'mntpv':'mntov';o.setAttribute('role','alertdialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Página en mantenimiento');
 o.innerHTML=`<div class="mn-bg"><i class="mn-bl mn-b1"></i><i class="mn-bl mn-b2"></i><i class="mn-bl mn-b3"></i><div class="mn-gr"></div><div class="mn-st">${stars()}</div><div class="mn-sp"></div></div>${pre?'<div class="mn-pv">VISTA PREVIA · así lo verán todos</div><button class="mn-x" aria-label="Cerrar vista previa" onclick="mntPvClose()">✕</button>':''}<div class="mn-c"><div class="mn-ic">${GEARS}</div><div class="mn-bd"><i></i>Mantenimiento en curso</div><h1 class="mn-h">${esc(t||DT)}</h1><div class="mn-t">${body(b||DB)}</div><div class="mn-pr"></div><div class="mn-cp">Estamos mejorando la página</div><div class="mn-sb">${pre?'':'Esta pantalla se quitará sola cuando terminemos.'}</div><div id="mntft">${pre?'':foot()}</div></div>`;
 o.addEventListener('pointermove',e=>{o.style.setProperty('--mx',e.clientX+'px');o.style.setProperty('--my',e.clientY+'px')},{passive:true});
 return o}
function foot(){if(!S.me)return `<button class="mn-adm" onclick="mntAdm()">🔐 Acceso administrador</button>`;
 const u=!!S.admin;
 return `<div class="mn-ft"><span>${u?'Verificando acceso de administrador…':'Sesión iniciada como <b>@'+esc(S.me.u||'usuario')+'</b>. Esta cuenta no tiene acceso mientras dure el mantenimiento.'}</span><button onclick="mntOut()">Cerrar sesión</button></div>`}
function render(){
 let o=document.getElementById('mntov');
 if(!blocked()){if(o){o.remove();document.body.classList.remove('mnton');if(!S.banned)document.body.style.overflow=''}if(S.me&&S._mntP){S._mntP=null;try{startPresence()}catch(e){}}return}
 const c=cur(),k=c.ts+'|'+c.t+'|'+c.b;
 if(o&&o.dataset.k!==k){o.remove();o=null}
 if(!o){o=mk(false,c.t,c.b);o.dataset.k=k;document.body.appendChild(o)}
 document.body.classList.add('mnton');document.body.style.overflow='hidden';
 const f=o.querySelector('#mntft');if(f){const h=foot();if(f._h!==h){f.innerHTML=h;f._h=h}}
 if(S.me&&S._mntP!==S.me.uid){S._mntP=S.me.uid;try{B.beat(S.me.uid,false).catch(()=>{})}catch(e){}try{stopPresence(true)}catch(e){}}}
window.mntAdm=()=>{try{openAuth('in')}catch(e){console.error(e)}};
window.mntOut=()=>{try{logout()}catch(e){console.error(e)}};

/* ---------- lectura en vivo ---------- */
function apply(d){MN.on=!!(d&&d.on);MN.t=(d&&d.t)||'';MN.b=(d&&d.b)||'';MN.ts=(d&&+d.ts)||0;MN.by=(d&&d.by)||'';render();if(S.v==='admin'&&S.admTab==='mnt')R()}
function start(){if(MN._un||typeof FB==='undefined'||!FB||!FB.fm)return;
 try{const fm=FB.fm;MN._un=fm.onSnapshot(fm.doc(FB.db,'config','mantenimiento'),sn=>apply(sn.exists()?sn.data():null),e=>console.error('mantenimiento',e));
  MN._up=fm.onSnapshot(fm.doc(FB.db,'config','mantprog'),sn=>applyP(sn.exists()?sn.data():null),e=>console.error('mantprog',e));
  setInterval(()=>{try{render();const st=progOn();if(MP._st!==st){MP._st=st;if(S.v==='admin'&&S.admTab==='mnt')R()}}catch(e){}},10000)}catch(e){console.error(e)}}
function applyP(d){MP.on=!!(d&&d.on);MP.s=(d&&+d.s)||0;MP.e=(d&&+d.e)||0;MP.t=(d&&d.t)||'';MP.b=(d&&d.b)||'';MP._st=progOn();render();if(S.v==='admin'&&S.admTab==='mnt')R()}
{const _w=watchAuth;watchAuth=function(){const r=_w.apply(this,arguments);try{start()}catch(e){console.error(e)}return r}}
{const _R=R;R=function(){const r=_R.apply(this,arguments);try{render()}catch(e){console.error(e)}return r}}

/* ---------- panel de administrador ---------- */
window.mntAdminV=function(){if(!isAdmin())return '';
 const dev=isDev(),t=S.mnT===undefined?(MN.t||DT):S.mnT,b=S.mnB===undefined?(MN.b||DB):S.mnB,ist='width:100%;box-sizing:border-box;margin-bottom:8px';
 const st=MN.on?'<div style="padding:12px 14px;border-radius:14px;background:rgba(229,72,77,.14);border:1px solid rgba(229,72,77,.5);font-weight:800;margin-bottom:12px">🔴 La página está EN MANTENIMIENTO<div class="mu" style="font-weight:500;font-size:13px;margin-top:2px">Todos los usuarios ven la pantalla de bloqueo. Solo entran los administradores.</div></div>':'<div style="padding:12px 14px;border-radius:14px;background:rgba(34,197,94,.14);border:1px solid rgba(34,197,94,.5);font-weight:800;margin-bottom:12px">🟢 La página está abierta para todos</div>';
 return `<div class="sec"><span>Modo mantenimiento</span></div><div class="card"><b style="display:block;margin-bottom:4px">🛠️ Pantalla de mantenimiento</b><div class="mu" style="margin:0 0 12px;font-size:13px">Al activarlo, a todos los usuarios les sale una pantalla grande que no deja hacer nada, con el texto que escribas aquí. Solo pueden entrar los administradores (entra con el botón «Acceso administrador» de esa pantalla). Se activa y se quita al instante, sin que nadie recargue.</div>${st}<label class="f">Título</label><input class="alq" maxlength="60" placeholder="${esc(DT)}" value="${esc(t)}" oninput="S.mnT=this.value" style="${ist}"><label class="f">Mensaje</label><textarea class="alq" rows="5" maxlength="600" placeholder="Escribe lo que verán los usuarios…" oninput="S.mnB=this.value" style="${ist};resize:vertical;font:inherit">${esc(b)}</textarea><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn s" style="flex:1;min-width:130px" onclick="mntPreview()">👁 Vista previa</button>${MN.on?`<button class="btn s" style="flex:1;min-width:130px" ${dev?'':'disabled'} onclick="mntSet(true)">💾 Actualizar texto</button>`:''}${MN.on?`<button class="btn" style="flex:1;min-width:130px;background:#22c55e;color:#fff" ${dev?'':'disabled'} onclick="mntSet(false)">🟢 Abrir la página</button>`:`<button class="btn" style="flex:1;min-width:130px;background:#E5484D;color:#fff" ${dev?'':'disabled'} onclick="mntSet(true)">🔴 Activar mantenimiento</button>`}</div>${dev?'':`<div class="mu" style="font-size:12.5px;margin-top:8px">Solo los administradores pueden activar o quitar el mantenimiento.</div>`}${S.mnMsg?`<div class="mu" style="margin-top:8px">${esc(S.mnMsg)}</div>`:''}</div>`};
window.mntPreview=function(){const t=((S.mnT===undefined?(MN.t||DT):S.mnT)||'').trim()||DT,b=((S.mnB===undefined?(MN.b||DB):S.mnB)||'').trim()||DB;
 const old=document.getElementById('mntpv');if(old)old.remove();document.body.appendChild(mk(true,t,b));document.body.style.overflow='hidden'};
window.mntPvClose=function(){const o=document.getElementById('mntpv');if(o)o.remove();if(!S.banned&&!document.getElementById('mntov'))document.body.style.overflow=''};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('mntpv'))mntPvClose()});
window.mntSet=async function(on){if(!isDev())return;
 const t=((S.mnT===undefined?(MN.t||DT):S.mnT)||'').trim().slice(0,60)||DT,b=((S.mnB===undefined?(MN.b||DB):S.mnB)||'').trim().slice(0,600)||DB,upd=on&&MN.on;
 if(on&&!upd&&!confirm('¿Poner la página en mantenimiento?\n\nTodos los usuarios quedarán bloqueados y solo los administradores podrán entrar.\n\n'+t+'\n'+b))return;
 if(!on&&!confirm('¿Abrir la página de nuevo para todos los usuarios?'))return;
 try{const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','mantenimiento'),{on:!!on,t,b,ts:Date.now(),by:S.me.uid});
  S.mnMsg=on?(upd?'✓ Texto actualizado.':'✓ Mantenimiento activado. Los usuarios ya ven la pantalla.'):'✓ Página abierta para todos.'}
 catch(e){S.mnMsg=/permission|insufficient/i.test(String(e&&(e.code||e.message)))?'Firestore no te deja escribir en config/mantenimiento: falta publicar la regla nueva.':'No se pudo: '+((e&&e.message)||'error desconocido')}
 R()};

/* ---------- mantenimiento programado: panel de administrador ---------- */
const pad=n=>String(n).padStart(2,'0');
const toInp=ms=>{if(!ms)return '';const d=new Date(ms);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'T'+pad(d.getHours())+':'+pad(d.getMinutes())};
const fmtD=ms=>new Date(ms).toLocaleString('es',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
const box=(c,h)=>`<div style="padding:12px 14px;border-radius:14px;background:rgba(${c},.14);border:1px solid rgba(${c},.5);font-weight:800;margin-bottom:12px">${h}</div>`;
function progV(){const now=Date.now(),vS=S.mpS===undefined?toInp(MP.s):S.mpS,vE=S.mpE===undefined?toInp(MP.e):S.mpE,vT=S.mpT===undefined?(MP.t||''):S.mpT,vB=S.mpB===undefined?(MP.b||''):S.mpB,dev=isDev(),ist='width:100%;box-sizing:border-box;margin-bottom:8px';
 let st=box('148,163,184','⚪ No hay ningún mantenimiento programado');
 if(MP.on&&MP.e){if(now<MP.s)st=box('245,158,11','🗓️ Programado: empieza el '+fmtD(MP.s)+' y termina el '+fmtD(MP.e));else if(now<MP.e)st=box('229,72,77','🔴 En curso ahora · termina el '+fmtD(MP.e));else st=box('148,163,184','⚪ El último mantenimiento programado ya terminó ('+fmtD(MP.e)+')')}
 return `<div class="sec"><span>Mantenimiento programado</span></div><div class="card"><b style="display:block;margin-bottom:4px">🗓️ Programar un mantenimiento</b><div class="mu" style="margin:0 0 12px;font-size:13px">Elige cuándo empieza y cuándo termina. La pantalla de mantenimiento aparece y se quita sola a esas horas, sin que tengas que estar. Un rato antes los usuarios ven un aviso. Se usa la hora de tu dispositivo.</div>${st}<label class="f">Empieza</label><input class="alq" type="datetime-local" value="${esc(vS)}" oninput="S.mpS=this.value" style="${ist}"><label class="f">Termina</label><input class="alq" type="datetime-local" value="${esc(vE)}" oninput="S.mpE=this.value" style="${ist}"><label class="f">Título (opcional)</label><input class="alq" maxlength="60" placeholder="${esc(DT)}" value="${esc(vT)}" oninput="S.mpT=this.value" style="${ist}"><label class="f">Mensaje (opcional)</label><textarea class="alq" rows="4" maxlength="600" placeholder="${esc(DB)}" oninput="S.mpB=this.value" style="${ist};resize:vertical;font:inherit">${esc(vB)}</textarea><div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn s" style="flex:1;min-width:130px" onclick="mpPreview()">👁️ Vista previa</button>${MP.on?`<button class="btn s" style="flex:1;min-width:130px" ${dev?'':'disabled'} onclick="mpSet(false)">✖ Cancelar</button>`:''}<button class="btn" style="flex:1;min-width:130px;background:#f59e0b;color:#111" ${dev?'':'disabled'} onclick="mpSet(true)">🗓️ ${MP.on?'Actualizar':'Programar'}</button></div>${dev?'':`<div class="mu" style="font-size:12.5px;margin-top:8px">Solo los administradores pueden programar o cancelar.</div>`}${S.mpMsg?`<div class="mu" style="margin-top:8px">${esc(S.mpMsg)}</div>`:''}</div>`}
const _av=window.mntAdminV;window.mntAdminV=function(){const h=_av();return h?h+progV():''};
window.mpPreview=function(){const t=((S.mpT===undefined?(MP.t||''):S.mpT)||'').trim()||DT,b=((S.mpB===undefined?(MP.b||''):S.mpB)||'').trim()||DB;
 const old=document.getElementById('mntpv');if(old)old.remove();document.body.appendChild(mk(true,t,b));document.body.style.overflow='hidden'};
window.mpSet=async function(on){if(!isDev())return;
 const t=((S.mpT===undefined?(MP.t||''):S.mpT)||'').trim().slice(0,60),b=((S.mpB===undefined?(MP.b||''):S.mpB)||'').trim().slice(0,600);let s=0,e=0;
 if(on){s=new Date(S.mpS===undefined?toInp(MP.s):S.mpS).getTime();e=new Date(S.mpE===undefined?toInp(MP.e):S.mpE).getTime();
  if(!(s>0)||!(e>0)){S.mpMsg='Elige la fecha y hora de inicio y de fin.';return R()}
  if(e<=s){S.mpMsg='El fin tiene que ser después del inicio.';return R()}
  if(e<=Date.now()){S.mpMsg='El fin ya pasó. Elige una hora futura.';return R()}
  if(!confirm('¿Programar el mantenimiento?\n\nDesde: '+fmtD(s)+'\nHasta: '+fmtD(e)+'\n\nEn ese rato todos quedarán bloqueados y solo los administradores podrán entrar.'))return}
 else if(!confirm('¿Cancelar el mantenimiento programado?'))return;
 try{const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','mantprog'),{on:!!on,s,e,t,b,ts:Date.now(),by:S.me.uid});
  S.mpMsg=on?'✓ Mantenimiento programado.':'✓ Programación cancelada.'}
 catch(err){S.mpMsg=/permission|insufficient/i.test(String(err&&(err.code||err.message)))?'Firestore no te deja escribir en config/mantprog: falta publicar la regla nueva.':'No se pudo: '+((err&&err.message)||'error desconocido')}
 R()};
})();

/* ===== BANNER DE AVISO + VERSIÓN MÍNIMA =====
   config/banner  = {on, t (texto), k (info|warn|ok|alert), d (se puede cerrar), exp (ms, 0 = sin límite), id, ts, by}
   config/version = {min (versión mínima), t (mensaje), ts, by}
   APP_VER es la versión de ESTE archivo: súbela cada vez que publiques cambios en GitHub.
   Se editan en Panel de administrador → 📣 Aviso y 🔄 Versión. Cambian en vivo, sin recargar. */
(function(){
/* La versión que se exige es la real de la página (APP_VERSION, p. ej. 0.18.0). Se guarda como número: 0.18.0 → 18000 */
const verNum=t=>{const m=/^\s*v?(\d+)\.(\d+)(?:\.(\d+))?\s*$/.exec(String(t));return m?(+m[1])*1e6+(+m[2])*1e3+(+m[3]||0):0};
const verStr=n=>Math.floor(n/1e6)+'.'+Math.floor(n%1e6/1e3)+'.'+(n%1e3);
const APP_VER=verNum(typeof APP_VERSION!=='undefined'?APP_VERSION:'0.0.0');window.APP_VER=APP_VER;window.verNum=verNum;
const BN={on:false,t:'',k:'info',d:true,exp:0,id:'',ts:0},VR={min:0,t:'',ts:0};window.BN=BN;window.VR=VR;
const KD={info:['ℹ️','Información','#3b82f6'],warn:['⚠️','Aviso','#f59e0b'],ok:['✅','Buena noticia','#22c55e'],alert:['🚨','Importante','#ef4444']};
const DUR={'0':['Sin límite',0],'1h':['1 hora',36e5],'6h':['6 horas',216e5],'24h':['24 horas',864e5],'3d':['3 días',2592e5],'7d':['7 días',6048e5]};
const ADM=()=>{try{return typeof isAdmin==='function'&&!!isAdmin()}catch(e){return false}};
const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const hm=ms=>new Date(ms).toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'});
const dm=ms=>new Date(ms).toLocaleString('es',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
const safeId=x=>String(x||'').replace(/[^\w-]/g,'');
const ist='width:100%;box-sizing:border-box;margin-bottom:8px';
const box=(c,h)=>`<div style="padding:12px 14px;border-radius:14px;background:rgba(${c},.14);border:1px solid rgba(${c},.5);font-weight:800;margin-bottom:12px">${h}</div>`;

{const st=document.createElement('style');st.textContent=`
#vfbn{display:grid;gap:8px;width:min(calc(100% - 24px),680px);margin:10px auto 0;box-sizing:border-box;position:relative;z-index:5}
#vfbn:empty{display:none}
body.mnton #vfbn{display:none}
.vbn{--c:#3b82f6;position:relative;overflow:hidden;display:flex;align-items:flex-start;gap:10px;padding:11px 12px 11px 16px;border-radius:16px;border:1px solid color-mix(in srgb,var(--c) 55%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--c) 24%,transparent),color-mix(in srgb,var(--c) 7%,transparent));box-shadow:0 8px 22px -10px var(--c);animation:vbnIn .45s cubic-bezier(.2,1.2,.4,1) both}
.vbn:before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--c)}
.vbn i{font-style:normal;font-size:20px;line-height:1.25;flex:none}
.vbn p{margin:0;flex:1;min-width:0;font-size:14px;line-height:1.45;font-weight:600;white-space:pre-wrap;word-break:break-word}
.vbn button{flex:none;width:28px;height:28px;border-radius:50%;border:0;background:rgba(127,127,127,.22);color:inherit;font-size:13px;line-height:1;cursor:pointer}
@keyframes vbnIn{from{opacity:0;transform:translateY(-8px) scale(.97)}}
.noanim .vbn{animation:none}
#verov{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:max(20px,env(safe-area-inset-top)) 20px max(20px,env(safe-area-inset-bottom));background:rgba(4,6,16,.94);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#fff;animation:vvIn .4s ease both}
.vvc{width:min(100%,400px);box-sizing:border-box;text-align:center;padding:30px 24px 24px;border-radius:28px;background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.18);box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 90px rgba(59,130,246,.25)}
.vvi{font-size:54px;line-height:1;display:inline-block;animation:vvSp 2.4s ease-in-out infinite}
.vvc h2{margin:14px 0 0;font-size:24px;font-weight:900;letter-spacing:-.01em}
.vvc p{margin:12px 0 0;font-size:15.5px;line-height:1.55;color:rgba(255,255,255,.84);white-space:pre-wrap;word-break:break-word}
.vvb{margin-top:22px;width:100%;padding:14px 18px;border:0;border-radius:16px;font:inherit;font-weight:900;font-size:16px;color:#fff;background:linear-gradient(135deg,#3b82f6,#8b5cf6);box-shadow:0 10px 26px -8px rgba(99,102,241,.9);cursor:pointer}
.vvc small{display:block;margin-top:12px;font-size:12.5px;line-height:1.4;color:rgba(255,255,255,.55)}
@keyframes vvIn{from{opacity:0}}
@keyframes vvSp{0%,100%{transform:rotate(0)}50%{transform:rotate(180deg) scale(1.1)}}
.noanim .vvi{animation:none}
`;document.head.appendChild(st)}

/* ---------- banner ---------- */
const stripH=(t,k,x,id)=>{const d=KD[k]||KD.info;return `<div class="vbn" style="--c:${d[2]}"><i>${d[0]}</i><p>${esc(t)}</p>${x?`<button aria-label="Cerrar aviso" onclick="vbnX('${safeId(id)}')">✕</button>`:''}</div>`};
function mount(){let e=document.getElementById('vfbn');if(!e){const h=document.getElementById('top');if(!h||!h.parentNode)return null;e=document.createElement('div');e.id='vfbn';h.insertAdjacentElement('afterend',e)}return e}
let lastH=null;
function draw(){const e=mount();if(!e)return;const now=Date.now();let h='';
 const p=window.MNP;
 if(p&&p.on&&p.s>now&&p.s-now<72e5)h+=stripH('🛠️ Mantenimiento programado hoy a las '+hm(p.s)+(p.e>p.s?' (hasta las '+hm(p.e)+')':'')+'. Durante ese rato no se podrá usar la página.','warn',false,'');
 if(BN.on&&BN.t&&(!BN.exp||now<BN.exp)&&!(BN.d&&lsGet('vfms_bnx')===BN.id))h+=stripH(BN.t,BN.k,BN.d,BN.id);
 if(h!==lastH){lastH=h;e.innerHTML=h}}
window.vbnX=function(id){lsSet('vfms_bnx',id);draw()};

/* ---------- versión mínima ---------- */
const verNeed=()=>VR.min>=1000&&VR.min>APP_VER&&!ADM();
function verDraw(){let o=document.getElementById('verov');
 if(!verNeed()){if(o){o.remove();if(!document.getElementById('mntov')&&!S.banned)document.body.style.overflow=''}return}
 const k=VR.ts+'|'+VR.min+'|'+VR.t;if(o&&o.dataset.k!==k){o.remove();o=null}
 if(!o){let retry=false;try{retry=sessionStorage.getItem('vfms_vgo')==='1'}catch(e){}
  o=document.createElement('div');o.id='verov';o.dataset.k=k;o.setAttribute('role','alertdialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Hay una versión nueva');
  o.innerHTML=`<div class="vvc"><div class="vvi">🔄</div><h2>Hay una versión nueva</h2><p>${esc(VR.t||'Actualiza para seguir usando VotaFMS con las últimas mejoras.')}</p><button class="vvb" onclick="verGo()">Actualizar ahora</button>${retry?'<small>Si este aviso vuelve a salir, cierra la app por completo y ábrela otra vez.</small>':''}</div>`;
  document.body.appendChild(o)}
 document.body.style.overflow='hidden'}
window.verGo=function(){try{sessionStorage.setItem('vfms_vgo','1')}catch(e){}
 try{const u=new URL(location.href);u.searchParams.set('v',String(Date.now()));location.replace(u.toString())}catch(e){location.reload()}};

/* ---------- lectura en vivo ---------- */
function start(){if(window._avU||typeof FB==='undefined'||!FB||!FB.fm)return;window._avU=1;
 try{const fm=FB.fm,db=FB.db;
  fm.onSnapshot(fm.doc(db,'config','banner'),sn=>{const d=sn.exists()?sn.data():{};BN.on=!!d.on;BN.t=String(d.t||'');BN.k=KD[d.k]?d.k:'info';BN.d=d.d!==false;BN.exp=+d.exp||0;BN.id=safeId(d.id);BN.ts=+d.ts||0;draw();if(S.v==='admin'&&S.admTab==='avi')R()},e=>console.error('banner',e));
  fm.onSnapshot(fm.doc(db,'config','version'),sn=>{const d=sn.exists()?sn.data():{};VR.min=+d.min||0;VR.t=String(d.t||'');VR.ts=+d.ts||0;verDraw();if(S.v==='admin'&&S.admTab==='ver')R()},e=>console.error('version',e));
  setInterval(()=>{try{draw();verDraw()}catch(e){}},20000)}catch(e){console.error(e)}}
{const _w=watchAuth;watchAuth=function(){const r=_w.apply(this,arguments);try{start()}catch(e){console.error(e)}return r}}
{const _R=R;R=function(){const r=_R.apply(this,arguments);try{draw();verDraw()}catch(e){}return r}}

/* ---------- panel: 📣 Aviso ---------- */
window.bnPv=function(){const e=document.getElementById('bnpv');if(!e)return;const t=(S.bnT===undefined?BN.t:S.bnT)||'',k=S.bnK||BN.k||'info',d=S.bnD===undefined?BN.d:S.bnD;e.innerHTML=t.trim()?stripH(t.trim(),k,d,'pv'):'<div class="mu" style="font-size:13px">Escribe el texto para ver cómo queda.</div>'};
window.avisoAdminV=function(){if(!ADM())return '';
 const t=S.bnT===undefined?BN.t:S.bnT,k=S.bnK||BN.k||'info',d=S.bnD===undefined?BN.d:S.bnD,du=S.bnU||'0',now=Date.now(),live=BN.on&&BN.t&&(!BN.exp||now<BN.exp);
 const st=live?box('34,197,94','📣 Hay un aviso publicado'+(BN.exp?' · se quita solo el '+dm(BN.exp):'')):box('148,163,184','⚪ Ahora no hay ningún aviso');
 const kinds=Object.keys(KD).map(x=>`<button class="${k===x?'on':''}" onclick="S.bnK='${x}';R()" style="font-size:12px;padding:9px 6px;flex:1 1 45%">${KD[x][0]} ${KD[x][1]}</button>`).join('');
 const durs=Object.keys(DUR).map(x=>`<option value="${x}"${du===x?' selected':''}>${DUR[x][0]}</option>`).join('');
 return `<div class="sec"><span>Banner de aviso</span></div><div class="card"><b style="display:block;margin-bottom:4px">📣 Aviso en la parte de arriba</b><div class="mu" style="margin:0 0 12px;font-size:13px">Una franja que ven todos los usuarios debajo de la cabecera, sin bloquear nada. Sirve para avisar de eventos, novedades o problemas. Aparece y se quita al instante, sin que nadie recargue.</div>${st}<label class="f">Texto</label><textarea class="alq" rows="3" maxlength="300" placeholder="Ej: Esta noche hay evento, ¡no te lo pierdas!" oninput="S.bnT=this.value;bnPv()" style="${ist};resize:vertical;font:inherit">${esc(t||'')}</textarea><label class="f">Tipo</label><div class="seg" style="flex-wrap:wrap;gap:4px;margin-bottom:10px">${kinds}</div><label class="f">Se quita solo después de</label><select class="alq" onchange="S.bnU=this.value" style="${ist}">${durs}</select><label style="display:flex;gap:8px;align-items:center;margin:2px 0 12px;font-size:13.5px"><input type="checkbox" ${d?'checked':''} onchange="S.bnD=this.checked;bnPv()"> Los usuarios pueden cerrarlo con la ✕</label><label class="f">Así se verá</label><div id="bnpv" style="margin-bottom:12px"></div><div class="row" style="gap:8px;flex-wrap:wrap">${live?`<button class="btn s" style="flex:1;min-width:130px" onclick="bnSet(false)">✖ Quitar aviso</button>`:''}<button class="btn" style="flex:1;min-width:130px;background:#3b82f6;color:#fff" onclick="bnSet(true)">📣 ${live?'Actualizar aviso':'Publicar aviso'}</button></div>${S.bnMsg?`<div class="mu" style="margin-top:8px">${esc(S.bnMsg)}</div>`:''}</div>`};
window.bnSet=async function(on){if(!ADM())return;
 const t=((S.bnT===undefined?BN.t:S.bnT)||'').trim().slice(0,300),k=S.bnK||BN.k||'info',d=S.bnD===undefined?BN.d:!!S.bnD,du=S.bnU||'0';
 if(on&&!t){S.bnMsg='Escribe el texto del aviso.';return R()}
 if(!on&&!confirm('¿Quitar el aviso para todos?'))return;
 const exp=on&&DUR[du]&&DUR[du][1]?Date.now()+DUR[du][1]:0;
 try{const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','banner'),{on:!!on,t:on?t:(BN.t||t),k:KD[k]?k:'info',d:!!d,exp:on?exp:0,id:on?String(Date.now()):String(BN.id||''),ts:Date.now(),by:S.me.uid});
  S.bnMsg=on?'✓ Aviso publicado. Los usuarios ya lo ven.':'✓ Aviso quitado.'}
 catch(e){S.bnMsg=/permission|insufficient/i.test(String(e&&(e.code||e.message)))?'Firestore no te deja escribir en config/banner: falta publicar la regla nueva.':'No se pudo: '+((e&&e.message)||'error desconocido')}
 R()};

/* ---------- panel: 🔄 Versión ---------- */
window.versionAdminV=function(){if(!ADM())return '';
 const act=VR.min>=1000,m=S.vrMin===undefined?(act?verStr(VR.min):APP_VERSION):S.vrMin,t=S.vrT===undefined?VR.t:S.vrT;
 const st=act?box('245,158,11','🔒 Versión mínima exigida: '+verStr(VR.min)+(VR.min>APP_VER?' (más alta que tu página)':'')):box('148,163,184','⚪ No se exige ninguna versión mínima');
 return `<div class="sec"><span>Versión mínima</span></div><div class="card"><b style="display:block;margin-bottom:4px">🔄 Obligar a actualizar</b><div class="mu" style="margin:0 0 12px;font-size:13px">Escribe la versión mínima que quieres exigir (por ejemplo la última que publiques). Quien tenga una más vieja verá una pantalla con el botón «Actualizar ahora» y no podrá seguir hasta recargar. Los administradores nunca se bloquean. La página ya lleva su propio número de versión: no hay que tocar nada más.</div>${st}<div class="mu" style="margin:0 0 10px;font-size:13.5px">Versión de esta página: <b>v${APP_VERSION}</b></div><label class="f">Exigir versión mínima</label><input class="alq" type="text" inputmode="decimal" placeholder="${esc(APP_VERSION)}" value="${esc(String(m))}" oninput="S.vrMin=this.value" style="${ist}"><label class="f">Mensaje (opcional)</label><textarea class="alq" rows="3" maxlength="300" placeholder="Actualiza para seguir usando VotaFMS con las últimas mejoras." oninput="S.vrT=this.value" style="${ist};resize:vertical;font:inherit">${esc(t||'')}</textarea><div class="row" style="gap:8px;flex-wrap:wrap">${act?`<button class="btn s" style="flex:1;min-width:130px" onclick="verSet(0)">✖ Quitar exigencia</button>`:''}<button class="btn" style="flex:1;min-width:130px;background:#8b5cf6;color:#fff" onclick="verSet(1)">🔒 Exigir esta versión</button></div>${S.vrMsg?`<div class="mu" style="margin-top:8px">${esc(S.vrMsg)}</div>`:''}</div>`};
window.verSet=async function(on){if(!ADM())return;
 const t=((S.vrT===undefined?VR.t:S.vrT)||'').trim().slice(0,300);let n=0;
 if(on){const raw=S.vrMin===undefined?(VR.min>=1000?verStr(VR.min):APP_VERSION):S.vrMin;n=verNum(raw);
  if(!n){S.vrMsg='Escribe la versión así: 0.18.0';return R()}
  if(n>APP_VER){S.vrMsg='Tu página es la v'+APP_VERSION+'. Publica primero la versión '+verStr(n)+' en GitHub, entra desde ahí y vuelve a intentarlo. Si no, todos quedarían bloqueados.';return R()}
  if(!confirm('¿Exigir la versión '+verStr(n)+'?\n\nQuien tenga una versión más vieja quedará bloqueado hasta que actualice.'))return}
 else if(!confirm('¿Quitar la versión mínima?'))return;
 try{const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','version'),{min:n,t,ts:Date.now(),by:S.me.uid});
  S.vrMsg=on?'✓ Versión mínima: v'+n+'.':'✓ Ya no se exige ninguna versión.'}
 catch(e){S.vrMsg=/permission|insufficient/i.test(String(e&&(e.code||e.message)))?'Firestore no te deja escribir en config/version: falta publicar la regla nueva.':'No se pudo: '+((e&&e.message)||'error desconocido')}
 R()};
})();

