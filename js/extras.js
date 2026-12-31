
/* ===== POLISH-3 (solo visual): brasas flotantes + chispas al tocar. No toca ninguna función de la app ===== */

/* ===== Duelo: video solo del anfitrión · planilla 0,5 · borradores · nombres en el chat ===== */

const drId=k=>String(k).replace(/[^a-z0-9|]/gi,'_').slice(0,120);
const drKeyNow=()=>bkey({free:!!S.libre,l:S.lg,temp:S.temp,a:S.bt.a,b:S.bt.b,lx:S.bt.lx,lb:S.bt.lb});
function drToast(t){try{const el=document.createElement('div');el.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:99999;background:var(--cd);color:var(--tx);border:1px solid var(--ac);border-radius:14px;padding:10px 16px;font:700 13px/1.3 inherit;box-shadow:var(--sh);max-width:86vw;text-align:center';el.textContent=t;document.body.appendChild(el);setTimeout(()=>el.remove(),3800)}catch(e){}}
const DR_TTL=18e5; /* 30 min */
function drPurge(){const D=S.dr;if(!D)return false;let ch=false;Object.keys(D.m).forEach(k=>{const d=D.m[k];if(!d||!(Date.now()-(d.ts||0)<=DR_TTL)){delete D.m[k];ch=true}});if(ch)drStore();return ch}
function drMap(){if(!S.me)return {};if(!S.dr||S.dr.uid!==S.me.uid){let m={};try{m=JSON.parse(localStorage.getItem('vfms_dr_'+S.me.uid)||'{}')||{}}catch(e){}S.dr={uid:S.me.uid,m,sync:0};drSync()}drPurge();return S.dr.m}
async function drSync(){const D=S.dr;if(!D||D.sync||!FB||!S.me)return;D.sync=1;try{const fm=FB.fm,sn=await fm.getDoc(fm.doc(FB.db,'users',D.uid)),r=(sn.exists()&&sn.data().drafts)||{};let ch=false;Object.keys(r).forEach(k=>{if(r[k]&&(!D.m[k]||(r[k].ts||0)>(D.m[k].ts||0))){D.m[k]=r[k];ch=true}});if(ch){drPurge();drStore(true);R()}}catch(e){}}
function drStore(localOnly){const D=S.dr;if(!D)return;try{localStorage.setItem('vfms_dr_'+D.uid,JSON.stringify(D.m))}catch(e){}if(localOnly)return;try{FB.fm.updateDoc(FB.fm.doc(FB.db,'users',D.uid),{drafts:D.m}).catch(()=>{})}catch(e){}}
const drList=()=>Object.values(drMap()).sort((x,y)=>(y.ts||0)-(x.ts||0));
function saveDraft(){if(!S.me)return openAuth('create');if(!S.bt||S.fmt!=='actual'||!hasScores()||S.duelOn)return;const m=drMap(),k=drKeyNow();
 m[drId(k)]={k,l:S.lg,free:!!S.libre,lb:(S.bt&&S.bt.lb)||'',temp:S.temp||'2026',a:S.bt.a,b:S.bt.b,j:S.bt.j||'',y:S.bt.y||null,sc:JSON.stringify(S.sc),rep:S.rep||null,hf:S.hf?1:0,dif:S.dif||null,first:S.first||0,fmt:'actual',ri:S.ri||0,pi:S.pi||0,ts:Date.now()};
 drStore();S.drOn=false;drToast('Votación guardada ⏸ Tienes 30 minutos para retomarla desde Inicio o abriendo esa batalla');go('home')}
function drApply(){S.drOn=false;if(S.v!=='vote'||S.editId||S.duelOn||!S.me||!S.bt)return;const k=drKeyNow(),d=drMap()[drId(k)];if(!d||d.k!==k)return;
 let sc;try{sc=JSON.parse(d.sc)}catch(e){return}if(!Array.isArray(sc)||!sc[0])return;
 if(S.libre&&d.fmt!=='antigua')S.lrN=Math.max(1,sc[0][0].length);const l=curL();
 if(d.fmt==='antigua'){
  const rds=fmtRounds('antigua',l);let n=rds.length;
  if(d.rep==='voted'&&sc.length===n+1){rds.push(REP);n++}
  if(sc.length!==n||!rds.every((rd,i)=>sc[i]&&sc[i][0]&&sc[i][1]&&sc[i][0].length===szOf(rd)&&sc[i][1].length===szOf(rd)))return;
  S.fmt='antigua';S.hf=0;S.rounds=rds}
 else{
  {const _n=(fmtRounds('actual',l),ACT.length);if(sc[0][0].length!==_n)return}
  S.fmt='actual';S.hf=d.hf?1:0;S.rounds=fmtRounds('actual',l);if(d.rep==='voted'&&sc[1]&&sc[1][0])S.rounds.push(sc[1][0].length===1?REPA:REPA6)}
 S.sc=sc;S.rep=d.rep||null;S.dif=d.dif||S.dif;S.first=d.first||0;S.firstSet=true;
 S.ri=Math.max(0,Math.min(S.rounds.length-1,d.ri|0));S.pi=Math.max(0,d.pi|0);
 if(S.fmt!=='actual'&&S.rounds[S.ri]&&S.pi>=S.rounds[S.ri].p.length)S.pi=0;
 S.sheet=null;S.selA=null;S.selB=null;S.drOn=true;S.drDone=null;VKEY=null;R();drToast('Retomaste tu votación donde la dejaste ▶')}
function drDiscard(){if(!confirm('¿Descartar lo que llevabas y empezar de cero?'))return;const m=drMap();delete m[drId(drKeyNow())];drStore();S.drOn=false;start(S.bt)}
function drResume(i){const d=drList()[i];if(!d)return;S.lg=d.l;S.err='';start({a:d.a,b:d.b,j:d.j,y:d.y,libre:!!d.free,temp:d.temp,first:d.first,lb:d.lb||''})}
const _start0=start;start=function(b){S.drDone=null;_start0(b);try{drApply()}catch(e){}};
const _pv0=pushVote;pushVote=async function(v){await _pv0(v);try{if(S.last===v){const m=drMap(),i=drId(bkey(v));S.drDone=i;if(m[i]){delete m[i];drStore()}}}catch(e){}};
const _rm0=refreshMine;refreshMine=async function(){await _rm0.apply(this,arguments);try{S.dr=null;drMap()}catch(e){}};
const _homeV5=homeV;homeV=function(){let h=_homeV5();try{const ks=S.me?drList():[];if(ks.length){const mk='<div class="sec"><span>Ligas</span>',card=(d,i)=>{const l=L.find(x=>x.i===d.l);let sc=[];try{sc=JSON.parse(d.sc)}catch(e){}const t=[].concat(...sc.map(rd=>[].concat((rd&&rd[0])||[],(rd&&rd[1])||[]))),fl=t.filter(x=>x!=null).length,mn=Math.max(1,Math.ceil((DR_TTL-(Date.now()-(d.ts||0)))/6e4));return `<button class="card nxr" onclick="drResume(${i})">${l?logo(l,40):''}<span style="flex:1;min-width:0;text-align:left"><b style="display:block">${esc(d.a)} vs ${esc(d.b)}</b><span class="mu" style="font-size:12.5px">${d.free?'Batalla libre':esc(l?l.n:'')} · ${fl} de ${t.length} casillas · te quedan ${mn} min</span></span><span class="nxc">›</span></button>`},blk='<div class="sec"><span>⏸ Recupera tu votación donde la dejaste</span><span>'+(ks.length>1?ks.length:'')+'</span></div><div class="nxl hs">'+ks.map(card).join('')+'</div>';h=h.includes(mk)?h.replace(mk,blk+mk):blk+h}}catch(e){}return h};

/* ===== Video: latido del anfitrión (mantiene a todos juntos) ===== */

/* ===== Voz del duelo con varias personas (malla WebRTC: cada par se conecta entre sí) ===== */

/* ===== Duelos: traspaso de anfitrión · invitar a varios · reconexión · avisos y límite · reacciones · más orden ===== */

/* 1) Si el anfitrión sale, el mando pasa al siguiente jugador (la sala solo se cierra si queda solo) */

/* 3) Invitar a varios a la vez + enlace de WhatsApp */

/* 4) Reconexión: si se cayó el internet o cerraste la app, vuelves a tu sala */

/* Mensajes especiales por el mismo chat de la sala (sin campos nuevos en Firestore) */

/* 5) Avisar a los que faltan + límite de tiempo (lo pone el anfitrión) */

/* 6) Reacciones rápidas con emojis (flotan en la pantalla de todos) */

/* Más orden: lo secundario va en bloques que se abren, las funciones son las mismas */

/* ===== Álbum de freestylers: sobre misterioso en la tienda, cartas por temporada y animación de apertura ===== */

/* Color de la carta: sin color propio (o con el color suelto viejo de su liga) usa el degradado original de la liga, igual que las cartas 2017-2020 */

/* ===== Arreglo de la carta del álbum (ya siempre se puede cerrar) + Tienda animada en Inicio ===== */

/* ===== Álbum: cartas coleccionables rediseñadas + venta de repetidas ===== */

/* ===== Horario de las jornadas en la hora de cada país ===== */
const KICK={'es|2026-11-14':'2026-11-14T15:00:00-04:00','co|2026-11-14':'2026-11-14T19:30:00-04:00','ar|2026-11-21':'2026-11-21T17:30:00-04:00'};
const TZS=[['🇩🇴','Rep. Dominicana','America/Santo_Domingo'],['🇦🇷','Argentina','America/Argentina/Buenos_Aires'],['🇨🇱','Chile','America/Santiago'],['🇨🇴','Colombia','America/Bogota'],['🇲🇽','México','America/Mexico_City'],['🇵🇪','Perú','America/Lima'],['🇪🇸','España','Europe/Madrid'],['🇻🇪','Venezuela','America/Caracas'],['🇺🇾','Uruguay','America/Montevideo'],['🇪🇨','Ecuador','America/Guayaquil'],['🇵🇦','Panamá','America/Panama'],['🇨🇷','Costa Rica','America/Costa_Rica'],['🇧🇴','Bolivia','America/La_Paz'],['🇵🇾','Paraguay','America/Asuncion'],['🇺🇸','Miami (EE. UU.)','America/New_York']];
/* Hora de inicio: el panel la escribe en hora de Madrid (e.zn); las antiguas llevan su propio desfase (e.tz, por defecto -04:00) */
const madOff=dt=>{try{const h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',hour12:false}).formatToParts(new Date(dt+'T12:00:00Z')).find(x=>x.type==='hour').value;return h>=14?'+02:00':'+01:00'}catch(x){return '+01:00'}};
const tmMad=e=>{if(!e)return '';if(e.zn||!e.tm||!e.dt)return e.tm||'';const k=kickOf(e);if(!k)return e.tm;try{const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(k);let h=p.find(x=>x.type==='hour').value;if(h==='24')h='00';return h+':'+p.find(x=>x.type==='minute').value}catch(x){return e.tm}};
const setTmMad=(e,v)=>{e.tm=v;if(v){e.zn='Europe/Madrid';delete e.tz}else{delete e.zn;delete e.tz}};
/* El estado sale de la fecha: antes de hoy (hora de Madrid) = finalizada, hoy o después = próxima, sin fecha = sin confirmar */
function calNorm(){let hoy;try{hoy=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid'}).format(Date.now())}catch(x){return}
 CAL.forEach(e=>{if(!e)return;let k;if(e.dt)k=e.dt<hoy?'done':'next';else if(e.k==='done')k='done';else k='none';
  if(e.k!==k||!e.st){e.k=k;e.st=k==='next'?'Próxima':k==='done'?'Finalizada':'Sin fecha confirmada'}if(k==='done')delete e.live})}
calNorm();
function kickOf(e){if(!e)return 0;if(e.tm&&e.dt){const t=Date.parse(e.dt+'T'+e.tm+':00'+(e.zn?madOff(e.dt):(e.tz||'-04:00')));if(t)return t}const k=KICK[e.i+'|'+e.dt];return k?Date.parse(k):0}
const myTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'America/Santo_Domingo'}catch(e){return 'America/Santo_Domingo'}};
function fmtT(ms,tz){try{return new Intl.DateTimeFormat('es',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:tz}).format(ms).replace(/\s/g,' ')}catch(e){return ''}}
function dayT(ms,tz){try{return new Intl.DateTimeFormat('en-CA',{timeZone:tz}).format(ms)}catch(e){return ''}}
function cdZones(k){const base=dayT(k,'America/Santo_Domingo');
 const row=z=>{const dd=dayT(k,z[2]),sh=dd>base?' <small>(+1 día)</small>':dd<base?' <small>(−1 día)</small>':'';return `<div class="ktr"><span>${z[0]} ${esc(z[1])}</span><span class="cdz"><b>${esc(fmtT(k,z[2]))}${sh}</b><small>ahora <i class="cdnow" data-tz="${z[2]}">${esc(fmtT(Date.now(),z[2]))}</i></small></span></div>`};
 const mine=myTz(),mr=`<div class="ktr me"><span>📍 Tu hora</span><span class="cdz"><b>${esc(fmtT(k,mine))}</b><small>ahora <i class="cdnow" data-tz="${mine}">${esc(fmtT(Date.now(),mine))}</i></small></span></div>`;
 return `<details class="cdzs"><summary>🌎 Hora de inicio y hora actual en cada país</summary><div class="ktab" style="border:0;margin:6px 0 0">${mr}${TZS.map(row).join('')}</div></details>`}
function kickLeft(ms){const d=ms-Date.now();if(d<=0)return d>-6*3600e3?'🔴 En directo ahora':'';const h=Math.floor(d/3600e3),m=Math.floor(d%3600e3/60e3);return h>=48?'':'Empieza en '+(h?h+' h ':'')+m+' min'}
function kickTable(k){const base=dayT(k,'America/Santo_Domingo'),mine=myTz();
 const row=(f,n,tz,me)=>{const dd=dayT(k,tz),sh=dd>base?' <small>(+1 día)</small>':dd<base?' <small>(−1 día)</small>':'';return `<div class="ktr${me?' me':''}"><span>${f} ${esc(n)}</span><b>${esc(fmtT(k,tz))}${sh}</b></div>`};
 return `<div class="ktab"><div class="mu" style="margin:10px 0 6px;font-weight:700">🕒 Horario en cada país</div>${row('📍','Tu hora',mine,true)}${TZS.map(z=>row(z[0],z[1],z[2],false)).join('')}</div>`}
{const _cc=calCard;calCard=function(e,ci){let h=_cc(e,ci);const k=kickOf(e);if(!k)return h;
 let lf=kickLeft(k);if(e.live===true)lf='🔴 En directo ahora';else if(e.live===false&&/^🔴/.test(lf))lf='';const chip=`<div class="ckick"><span>🕒 ${esc(fmtT(k,myTz()))} <small>tu hora</small></span><span class="ksep">·</span><span>${esc(fmtT(k,'America/Santo_Domingo'))} <small>RD</small></span>${lf?`<em>${esc(lf)}</em>`:''}</div>`;
 h=h.replace('<div style="margin-top:6px"><span class="pill',chip+'<div style="margin-top:6px"><span class="pill');
 return h.replace('<div class="cdet">','<div class="cdet">'+kickTable(k))}}
{const st=document.createElement('style');st.textContent=`.cdzs{margin-top:10px;border-top:1px dashed var(--bd);padding-top:8px}.cdzs summary{cursor:pointer;font-size:12.5px;font-weight:800;list-style:none}.cdzs summary::-webkit-details-marker{display:none}.cdz{display:flex;flex-direction:column;align-items:flex-end;line-height:1.25}.cdz small{opacity:.7;font-weight:600;font-size:11px}.cdz i{font-style:normal;font-variant-numeric:tabular-nums}.ckick{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin-top:6px;font-size:12.5px;font-weight:800}.ckick small{font-weight:600;opacity:.65}.ckick .ksep{opacity:.4}.ckick em{font-style:normal;font-size:11px;font-weight:800;padding:2px 8px;border-radius:99px;background:rgba(var(--acr),.18);color:var(--ac)}.ktab{border-top:1px dashed var(--bd);margin-top:10px}.ktr{display:flex;justify-content:space-between;gap:10px;padding:7px 10px;border-radius:10px;font-size:13px}.ktr:nth-child(even){background:rgba(127,127,127,.07)}.ktr.me{background:rgba(var(--acr),.18);font-weight:800}.ktr b{font-variant-numeric:tabular-nums;white-space:nowrap}.ktr small{opacity:.7;font-weight:600}`;document.head.appendChild(st)}

/* ===== Navegación rediseñada: dock flotante de cristal (móvil) y menú lateral limpio (PC) ===== */
{const st=document.createElement('style');st.textContent=`
@media not all and (min-width:1100px) and (hover:hover) and (pointer:fine){
.nav{width:min(calc(100% - 20px),500px)!important;padding:6px!important;gap:2px!important;border-radius:30px!important;border:1px solid color-mix(in srgb,var(--ac) 30%,transparent)!important;background:linear-gradient(180deg,rgba(255,255,255,.07),transparent 45%),color-mix(in srgb,var(--navbg) 78%,transparent)!important;backdrop-filter:blur(22px) saturate(1.5)!important;-webkit-backdrop-filter:blur(22px) saturate(1.5)!important;box-shadow:0 18px 38px -10px rgba(0,0,0,.6),0 0 28px -12px rgba(var(--acr),.7),inset 0 1px 0 rgba(255,255,255,.08)!important;justify-content:space-between!important;align-items:center!important}
.nav button,.nav button.on{flex:0 1 38px!important;min-width:32px!important;height:46px!important;padding:0!important;flex-direction:row!important;justify-content:center!important;align-items:center!important;gap:0!important;border:0!important;border-radius:23px!important;background:none!important;box-shadow:none!important;color:color-mix(in srgb,var(--tx) 60%,transparent)!important;transition:flex .35s var(--spring,ease),background .25s ease,color .2s ease,transform .12s ease!important}
.nav button:active{transform:scale(.9)!important}
.nav button .ni,.nav button.on .ni{flex:0 0 auto!important;width:38px!important;height:46px!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:inherit!important}
.nav button .ni svg{width:22px;height:22px}
.nav button .nl{display:none!important}
.nav button.on{flex:1 1 auto!important;padding:0 16px 0 0!important;background:linear-gradient(135deg,var(--ac),var(--ac2))!important;color:#1A1300!important;box-shadow:0 10px 24px -6px rgba(var(--acr),.75),inset 0 1px 0 rgba(255,255,255,.45)!important}
.nav button.on .ni{width:36px!important;color:#1A1300!important}
.nav button.on .nl{display:inline!important;font:800 12.5px/1 system-ui,-apple-system,sans-serif!important;letter-spacing:0!important;text-transform:none!important;white-space:nowrap;animation:navnl .25s ease-out both}
}
@media (min-width:1100px) and (hover:hover) and (pointer:fine){
.nav{border-radius:0!important;border:0!important;border-right:1px solid var(--bd)!important;box-shadow:none!important;background:color-mix(in srgb,var(--navbg) 90%,transparent)!important}
.nav button,.nav button.on{border-radius:14px!important;border:0!important}
.nav button.on{background:linear-gradient(135deg,var(--ac),var(--ac2))!important;box-shadow:0 10px 22px -8px rgba(var(--acr),.7)!important;color:#1A1300!important}
.nav button.on .nl{font-family:inherit!important;text-transform:none!important;letter-spacing:0!important;font-size:14.5px!important}
}`;document.head.appendChild(st)}

/* ===== PASE DE BATALLA mensual: La Familia (noviembre 2026) ===== */

/* --- estilos del pase de Navidad --- */

/* ===== FMS World Series 2025: ronda extra 12x12 (6 patrones por MC) + insignia de micrófono del equipo ===== */
{
let ACT_BASE=null;
const WS12=()=>[{k:'12x12',max:10}];
/* Planilla actual de temporadas viejas: mismas rondas que su planilla antigua (todas de 0 a 10, la acapela de 0 a 4) */
const A10=(...n)=>n.map(k=>({k,max:10}));
const AC4={k:'ACAPELLA',max:4};
const ACT_OLD={'2017':[...A10('EASY','HARD','TEMÁTICA 1','TEMÁTICA 2','RANDOM','IDA','VUELTA'),AC4,...A10('DELUXE')]};
['2018','2019','2020','2021'].forEach(y=>{ACT_OLD[y]=ACT_OLD['2017'].map(x=>({...x}))});
ACT_OLD['2023']=[...A10('INCREMENTAL','RANDOM','IDA','VUELTA'),AC4,...A10('DELUXE')];
function actSync(l,t){let rows=null;const base=ACT_BASE||ACT.map(x=>({...x}));
 if(l&&l.i==='ws'&&t==='2025')rows=WS12().concat(base);
 else if(l&&l.i==='rl'&&!S.libre)rows=A10('ESTÍMULOS 1','ESTÍMULOS 2','IDA','VUELTA','DELUXE');
 else if(l&&l.i==='in'&&t==='2020'&&!S.libre&&!S.duelOn&&S.bt&&/Fase de grupos/.test(S.bt.j||''))rows=A10('INCREMENTAL','8X8');
 else if(!S.libre&&!S.duelOn&&ACT_OLD[t])rows=ACT_OLD[t];
 {const po=window.plAct&&window.plAct(l,t);if(po)rows=po}
 if(S.libre&&S.lrN)rows=libreActRows();
 const ov=window.__actOvr;
 if(ov&&ov.join('|')!==(rows||base).map(x=>x.k).join('|'))rows=ov.map(k=>({k:String(k),max:/^ACAPELLA/i.test(k)?4:10}));
 if(rows){if(!ACT_BASE)ACT_BASE=base;ACT.splice(0,ACT.length,...rows.map(x=>({...x})))}
 else if(ACT_BASE){ACT.splice(0,ACT.length,...ACT_BASE);ACT_BASE=null}}
window.actRestore=function(){if(ACT_BASE){ACT.splice(0,ACT.length,...ACT_BASE);ACT_BASE=null}};
{const _fr=fmtRounds;fmtRounds=function(f,l){actSync(l,S.temp);const r=_fr(f,l);return(f!=='actual'&&!S.libre&&!S.duelOn&&l&&l.i==='ws'&&S.temp==='2025')?[{n:'12x12',p:[{c:6}]}].concat(r):r}}
}

/* Insignia también en la foto grande del perfil (ahí el perfil público no trae el uid dentro del usuario, pero sí se conoce por el punto de «activo ahora») */

/* ===== LUCK RAP + MASCOTA EVOLUTIVA + VITRINA ===== */

/* ===== Probabilidades de cartas (panel admin > Cartas): rareza y repetidas. Se guarda en config/economia (campos pk y pkTs), sin reglas nuevas de Firestore ===== */
const PK={ts:0,c:null};
function pkClean(c){if(!c||typeof c!=='object')return null;const r={};let s=0;for(const k of ['com','rar','esp','epi','leg']){const v=k==='esp'&&!(c.r&&c.r.esp!==undefined)?0:+(c.r&&c.r[k]);if(!(v>=0&&v<=100))return null;r[k]=v;s+=v}if(!(s>0))return null;const p=c.p==null||c.p===''?null:+c.p;if(p!=null&&!(p>=0&&p<=100))return null;return {r,p}}
function pkSync(d){if(!d||d.pkTs===undefined||d.pkTs===PK.ts)return;let c=null;try{c=pkClean(JSON.parse(d.pk||'null'))}catch(e){}PK.ts=d.pkTs;PK.c=c;if(S.v==='admin')try{R()}catch(e){}}
/* Primero se elige la rareza (según los % del admin) y dentro de esa rareza se decide si sale repetida o nueva (según el % de repetidas). Si no hay nuevas (o no tienes ninguna de esa rareza) sale de lo que haya. */

/* ---- Luck Rap: tablero cuadrado estilo Free Fire (premios reales de la tienda, recompensa sale por fuera) ---- */

/* ---- Luck Rap v2: ruleta circular, un solo botón de giro, atajo nuevo y objetos con diseño propio ---- */

/* ---- Baúl: cartas de ruleta + vitrina ---- */

/* ---- Estilos ---- */

/* ===== Tipo límite de eventos: el administrador cambia cuándo sale y cuándo se va cada artículo limitado ===== */

/* ===== Modo rendimiento: quita lo que más hace lag en celular ===== */

/* ===== Misiones diarias (en Ligas) + Recompensa diaria de 7 días al entrar ===== */

/* ===== Economía: subir o bajar el % de todos los precios de un apartado a la vez ===== */

/* ===== Planilla rediseñada (patrón a patrón + flotante) y modo manual al importar ===== */
/* Importar: elegir el tipo de planilla dentro de la propia importación (así cualquier temporada, también la World Series, se puede rellenar por rondas o por casillas) */
function impFmtSeg(){const lock=hasScores(),cur=S.fmt==='actual'?'actual':'antigua';
 const bt=(k,t)=>`<button class="${cur===k?'on':''}${lock&&cur!==k?' dis':''}" ${lock&&cur!==k?'disabled aria-disabled="true"':''} onclick="impFmt(${k==='actual'&&S.fmt==='actual'&&S.hf?"'actual5'":"'"+k+"'"})">${t}</button>`;
 const half=cur==='actual'?`<div style="margin-top:8px"><button class="hfchip${S.hf?' on':''}" ${lock?'disabled':''} onclick="impFmt(S.hf?'actual':'actual5')">½ Medios puntos</button></div>`:'';
 return `<div style="margin:12px 0 0"><div style="font-weight:800;font-size:13px;margin-bottom:6px">Tipo de planilla de esta batalla</div><div class="seg" style="margin:0">${bt('antigua','Antigua')}${bt('actual','Actual')}</div>${half}<div class="mu" style="font-size:12px;margin-top:6px;line-height:1.4">${cur==='antigua'?'Por rondas: escribes el total de cada ronda o casilla por casilla, con medios puntos y todos los máximos.':'5 casillas por MC: Random, Ida, Vuelta, Acapella y Deluxe.'}${lock?' Ya empezaste a puntuar esta batalla, por eso no se puede cambiar.':''}</div></div>`}
function impFmt(f){const I=S.imp;if(!I||I.busy||!I.sc||hasScores())return;const hf=f==='actual5'?1:0,ff=hf?'actual':f;if(S.fmt===ff&&!!S.hf===!!hf)return;
 setFmt(f);
 if(I.manual||!I.res||!I.res.a){impFillGrid({a:[],b:[]});I.found=[0,0];I.doubt={}}else{try{impApply(I.res)}catch(e){impFillGrid({a:[],b:[]})}}
 I.warn='';impRender()}
function impManual(){const I=S.imp;if(!I||I.busy)return;impFillGrid({a:[],b:[]});I.res={};I.found=[0,0];I.hints=[];I.doubt={};I.manual=true;I.view='casilla';I.thumb='';I.step='edit';impRender()}
{const st=document.createElement('style');st.textContent=`
.arow:not(.pld *){grid-template-columns:76px 1fr 1fr;gap:6px;padding:6px;margin-bottom:6px;border-radius:14px;background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,0))}
.arow:not(.pld *) .alab{font:800 10.5px/1.15 inherit;letter-spacing:.12em;text-transform:uppercase;color:var(--mu);padding-left:8px;border-left:3px solid var(--ac)}
.arow .cell:not(.pld .cell){height:54px;border:0;border-radius:10px 10px 5px 5px;background:rgba(255,255,255,.07);border-bottom:4px solid color-mix(in srgb,var(--ac) 40%,transparent);box-shadow:none;font:900 22px/1 Impact,'Arial Black',sans-serif;letter-spacing:.02em;color:var(--mu)}
.arow .cell.b:not(.pld .cell){border-bottom-color:color-mix(in srgb,var(--ac2) 40%,transparent)}
.arow .cell.set:not(.pld .cell){background:color-mix(in srgb,var(--ac) 30%,var(--bg2));border-bottom-color:var(--ac);color:var(--tx)}
.arow .cell.set.b:not(.pld .cell){background:color-mix(in srgb,var(--ac2) 30%,var(--bg2));border-bottom-color:var(--ac2)}
.arow .cell.sel:not(.pld .cell){outline:2px dashed var(--ac);outline-offset:2px;box-shadow:none}
.arow .cell.sel.b:not(.pld .cell){outline-color:var(--ac2)}
.arow .tot:not(.pld .tot){height:54px;border-radius:10px;background:var(--bg);box-shadow:none;border:2px solid var(--ac);color:var(--ac);font:900 24px/1 Impact,'Arial Black',sans-serif;letter-spacing:.04em}
.arow .tot:nth-child(3):not(.pld .tot){border-color:var(--ac2);color:var(--ac2)}
.fp{width:min(92vw,360px);border:0;border-radius:16px;background:var(--bg);box-shadow:0 0 0 2px var(--ac),0 14px 34px rgba(0,0,0,.55)}
.fp-h{background:var(--bg);color:var(--tx);padding:8px 10px;gap:10px;border-bottom:2px dashed color-mix(in srgb,var(--ac) 55%,transparent)}
.fp-h::before{content:'⠿';color:var(--ac);font-size:20px;line-height:1}
.fp-t{flex:1;min-width:0;font:900 11.5px/1 Impact,'Arial Black',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:var(--ac)}
.fp-b button{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.08);color:var(--tx);border:1px solid color-mix(in srgb,var(--ac) 55%,transparent)}
.fp.min{width:auto;max-width:80vw;border-radius:999px}.fp.min .fp-h{border-bottom:0}
`;document.head.appendChild(st)}
