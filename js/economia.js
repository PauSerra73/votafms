/* ===== Monedas, tienda y álbum (recuperado del historial; sin moneda voladora ni pase) =====
   Las monedas se calculan con tus votos de liga: World Series 100, Internacional 90, España 85 y las demás 80.
   Cada batalla cuenta una vez, hay un máximo de 20 al día y hay que dejar 5 minutos entre una votación y la siguiente.
   Las batallas libres compartidas dan 50 (una vez por batalla y con los mismos límites). No cuentan las votaciones importadas ni los puntos del ranking común (son cosas distintas).
   Lo gastado y lo comprado se guarda en tu perfil (campo «shop»). */
const COIN_L={ws:100,in:90,es:85},COIN_DEF=80,COIN_FREE=50,COIN_GAP=300,COIN_DAY=20;
const penAmt=n=>+n||0;
function shopS(){const s=S.me&&S.me.shop;return s&&typeof s==='object'?s:{own:[],spent:0}}
function shopOwns(id){const s=shopS();return Array.isArray(s.own)&&s.own.includes(id)}
function coinOf(v){if(!v||v.imp||v.noc||(v.free&&!v.lb))return 0;const b=v.free?COIN_FREE:(COIN_L[v.l]||COIN_DEF);return (typeof boostAt==='function'&&boostAt(v.ts))?b*2:b}
function coinPass(list){const out=new Map();let prev=-1e15,day='',cnt=0;
 const lbs=new Set();
 [...(list||[])].filter(v=>v&&(!v.free||v.lb)).sort((a,b)=>(a.ts||0)-(b.ts||0)).forEach(v=>{
  if(v.free){if(lbs.has(v.lb)){out.set(v,{c:0});return}lbs.add(v.lb)}
  const base=coinOf(v);if(!base){out.set(v,{c:0});return}
  const t=+v.ts||0,d=new Date(t).toDateString();if(d!==day){day=d;cnt=0}
  let ok=true;if(t-prev<COIN_GAP*1000)ok=false;else if(cnt>=COIN_DAY)ok=false;else cnt++;
  prev=t;out.set(v,{c:ok?base:0})});
 return out}
function coinsEarned(){const bn=Math.max(0,+(shopS().bonus)||0),mv=S.myVotes;if(!mv)return (S._ce||0)+bn;if(S._cev===mv)return S._ce+bn;
 let t=0;try{coinPass(splitDups(mv).keep).forEach(x=>{t+=x.c})}catch(e){mv.forEach(v=>{t+=coinOf(v)})}S._cev=mv;S._ce=t;return t+bn}
function coinBal(){return Math.max(0,coinsEarned()-(shopS().spent||0))}
function coinCount(from,to){S.coinShow=from;R();const t0=performance.now(),dur=700;
 const step=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));S.coinShow=k<1?v:null;document.querySelectorAll('.coinv').forEach(e=>{e.textContent=v});if(k<1)requestAnimationFrame(step);else R()};
 requestAnimationFrame(step)}
const SHQ={p:Promise.resolve()};
async function shopSave(nx,msg){const prev=S.me.shop,uid=S.me.uid;S.me={...S.me,shop:nx};try{R()}catch(e){console.error('shopSave R',e)}
 const job=SHQ.p.then(()=>B.updateUser(uid,{shop:nx}));SHQ.p=job.catch(()=>{});
 try{await job;return true}catch(e){S.me={...S.me,shop:prev};try{R()}catch(_){}console.error('shopSave',e);try{achFail(msg)}catch(_){}return false}}
/* ---- cartas: elegir una al azar (los legendarios salen menos) ---- */
function albPick(own){const w=ALBP.map(c=>c.r==='his'?.5:c.r==='leg'?1:c.r==='epi'?2:c.r==='esp'?3:c.r==='rar'?4:8),tot=w.reduce((a,b)=>a+b,0);let k=Math.random()*tot;for(let i=0;i<ALBP.length;i++){if((k-=w[i])<0)return ALBP[i]}return ALBP[0]}
/* ---- tienda: marcos de foto y títulos ---- */
const FRAME_IDS=['gold','purple','neon','fire','rainbow','crown','holo'];
const TT_TIER={estricto:'com',ojo:'com',duelista:'com',racha:'rar',leyenda:'epi',rey:'leg'};
const TITLES={estricto:{t:'Jurado estricto',ic:'⚖️'},duelista:{t:'Duelista',ic:'⚔️'},ojo:{t:'Ojo de águila',ic:'🦅'},racha:{t:'Racha infernal',ic:'🔥'},leyenda:{t:'Leyenda',ic:'👑'},rey:{t:'Rey del freestyle',ic:'🎤'}};
const SHOP=[
 {id:'frame_purple',k:'frame',n:'Marco morado',d:'Borde morado brillante en tu foto de perfil.',p:120,fr:'purple'},
 {id:'frame_gold',k:'frame',n:'Marco dorado',d:'Borde dorado animado en tu foto.',p:150,fr:'gold'},
 {id:'frame_neon',k:'frame',n:'Marco neón',d:'Aro celeste que late como un letrero de neón.',p:200,fr:'neon'},
 {id:'frame_fire',k:'frame',n:'Marco de fuego',d:'Un aro de fuego animado alrededor de tu foto.',p:300,fr:'fire'},
 {id:'frame_rainbow',k:'frame',n:'Marco arcoíris',d:'Aro con todos los colores girando sin parar.',p:400,fr:'rainbow'},
 {id:'frame_holo',k:'frame',n:'Marco holográfico',d:'Aro con reflejos de colores cambiantes, como una carta legendaria.',p:500,fr:'holo'},
 {id:'frame_crown',k:'frame',n:'Corona legendaria',d:'El marco más exclusivo: aro dorado y violeta con una corona flotando sobre tu foto.',p:800,fr:'crown'},
 {id:'title_estricto',k:'title',n:'Jurado estricto',d:'Un título que aparece debajo de tu nombre en tu perfil.',p:100,tt:'estricto'},
 {id:'title_ojo',k:'title',n:'Ojo de águila',d:'Para quien no se le escapa ni una rima.',p:130,tt:'ojo'},
 {id:'title_duelista',k:'title',n:'Duelista',d:'El título de quien no le teme a ningún rival.',p:130,tt:'duelista'},
 {id:'title_racha',k:'title',n:'Racha infernal',d:'Un título en llamas para quienes nunca fallan un día.',p:250,tt:'racha'},
 {id:'title_leyenda',k:'title',n:'Leyenda',d:'Solo para quienes ya lo han visto todo.',p:400,tt:'leyenda'},
 {id:'title_rey',k:'title',n:'Rey del freestyle',d:'El título más alto de la tienda.',p:600,tt:'rey'}];
SHOP.find=f=>Array.prototype.find.call(SHOP,f);
const isBst=it=>!!it&&(it.k==='boost'||it.k==='pboost');
const SHOP_NM={boost:'⚡ Boost de monedas',pboost:'🏆 Boost de puntos',color:'🎨 Colores de la app',pack:'📋 Diseños de planilla',frame:'🖼️ Marcos de perfil',title:'🏷️ Títulos'};
const shopRar=p=>p>=500?['leg','Legendario']:p>=300?['epi','Épico']:p>=150?['rar','Raro']:['com','Común'];
const coinI='<i class="coin"></i>';
function frOf(u){if(!u)return '';let f='';const sh=u.shop;if(sh&&typeof sh==='object')f=sh.frame||'';else if(u.uid&&S.me&&S.me.uid===u.uid&&S.me.shop)f=S.me.shop.frame||'';return FRAME_IDS.includes(f)?f:''}
function ttOf(u){if(!u)return '';const sh=u.shop;const t=(sh&&typeof sh==='object')?(sh.title||''):'';return TITLES[t]?t:''}
function ttH(u){const t=ttOf(u);return t?`<div class="ptt pt-${t} tr-${TT_TIER[t]||'com'}"><span>${TITLES[t].ic}</span>${esc(TITLES[t].t)}</div>`:''}
/* El marco se añade a la foto de quien lo tenga puesto (tu perfil, comunidad y ranking) */
{const _av=avU;avU=function(u,cls=''){const h=_av(u,cls),fr=frOf(u&&(u.uid===(S.me&&S.me.uid)?S.me:u));
 if(!fr)return h;const g=/(^|\s)lg(\s|$)/.test(cls||'');return g?`<span class="frw frw-${fr}">${h}</span>`:h.replace(/class="av /,'class="av fr-'+fr+' ')}}
function shopPv(it){if(it.k==='color'||it.k==='pack'||isBst(it))return persPv(it);if(it.k==='frame'){const f=`<span class="av ${/./.test(it.fr)?'fr-'+it.fr:''}" style="width:54px;height:54px;display:inline-flex;align-items:center;justify-content:center;font-weight:900">${esc(String((S.me&&S.me.u)||'?')[0].toUpperCase())}</span>`;return `<div class="shpv">${/crown|holo/.test(it.fr)?`<span class="frw frw-${it.fr}">${f}</span>`:f}</div>`}
 const t=TITLES[it.tt];return `<div class="shpv"><div class="ptt pt-${it.tt} tr-${TT_TIER[it.tt]||'com'}"><span>${t.ic}</span>${esc(t.t)}</div></div>`}
function shopBtn(it){const own=shopOwns(it.id)&&!isBst(it);
 if(own){if(it.k==='color'||it.k==='pack'){const on=it.k==='color'?(S.me.tema||'')===it.th:(S.me.pl||'')===it.pl;return `<button class="shbuy${on?' no':''}" onclick="${it.k==='color'?`setTema('${on?'co':it.th}')`:`setPl('${on?'':it.pl}')`}">${on?'Quitar':'Usar'}</button>`}
  const on=it.k==='frame'?shopS().frame===it.fr:shopS().title===it.tt;return `<button class="shbuy${on?' no':''}" onclick="shopEq('${it.k}','${it.k==='frame'?it.fr:it.tt}',${on})">${on?'Quitar':'Equipar'}</button>`}
 const ok=coinBal()>=it.p;return `<button class="shbuy${ok?'':' no'}" onclick="shopOpen('${it.id}')">${coinI}${it.p}</button>`}
function shopCard(it,i){const own=shopOwns(it.id)&&!isBst(it),r=shopRar(it.p);
 return `<div class="shi${own?' own':''}" style="--i:${i}">${own?'<span class="shtag">Tuyo</span>':''}<span class="shrar r-${r[0]}">${r[1]}</span>${shopPv(it)}<div class="shbd"><b>${esc(it.n)}</b>${shopBtn(it)}</div></div>`}
function shopOpen(id){S.shopSheet=id;S.shopDone=false;R()}
function shopClose(){S.shopSheet=null;S.shopDone=false;R()}
async function shopEq(kind,id,off){if(!S.me)return;await shopSave({...shopS(),[kind]:off?'':id},'No se pudo guardar el cambio.')}
async function shopBuy(){const it=SHOP.find(x=>x.id===S.shopSheet);if(!it||it.off||!S.me||S.shopBusy)return;if(shopOwns(it.id)&&!isBst(it))return shopClose();
 const bal=coinBal();if(bal<it.p){try{achFail('Te faltan '+(it.p-bal)+' monedas.')}catch(e){}return}
 S.shopBusy=true;const s=shopS();let ok=false,nx;
 if(isBst(it))nx={...s,spent:(s.spent||0)+it.p,...(it.k==='pboost'?{pboostLog:pbBuy(s,it)}:{boostLog:boostBuy(s,it)})};else nx={...s,own:[...(Array.isArray(s.own)?s.own:[]),it.id],spent:(s.spent||0)+it.p};
 try{ok=await shopSave(nx,'No se pudo completar la compra.')}catch(e){console.error('shopBuy',e)}
 S.shopBusy=false;if(ok){S.shopDone=true;coinCount(bal,coinBal())}}
async function shopEqNow(){const it=SHOP.find(x=>x.id===S.shopSheet);S.shopSheet=null;S.shopDone=false;if(!it)return R();if(it.k==='color')await setTema(it.th);else if(it.k==='pack')await setPl(it.pl);else await shopEq(it.k,it.k==='frame'?it.fr:it.tt,false)}
function shopSheetH(){const it=SHOP.find(x=>x.id===S.shopSheet);if(!it)return '';const bal=coinBal(),done=!!S.shopDone,ok=bal>=it.p;
 const act=done?(isBst(it)?`<button class="btn" style="margin:0" onclick="shopClose()">Listo</button>`:`<button class="btn" style="margin:0" onclick="shopEqNow()">Equipar ahora</button><button class="btn s" style="margin:8px 0 0" onclick="shopClose()">Más tarde</button>`)
  :`<button class="shbuy big${ok?'':' no'}" ${ok?'onclick="shopBuy()"':'disabled'}>${ok?`Comprar por ${coinI}${it.p}`:`Te faltan ${it.p-bal} monedas`}</button><button class="btn s" style="margin:8px 0 0" onclick="shopClose()">Cancelar</button>`;
 return `<div class="ov" onclick="shopClose()"><div class="sh shsh" onclick="event.stopPropagation()">${shopPv(it)}<div class="shsc"><h3>${done?(isBst(it)?(it.k==='pboost'?'¡Boost de puntos activado! 🏆':'¡Boost activado! ⚡'):'¡Es tuyo! 🎉'):esc(it.n)}</h3><p>${done?(isBst(it)?(it.k==='pboost'?'Tus puntos del ranking van al doble. Te quedan '+pbLeft()+'.':'Todo va al doble. Te quedan '+boostLeft()+'.'):esc(it.n)+' ya está en tu cuenta.'):esc(it.d)}</p>${done?'':`<div class="shcalc"><span>Saldo</span><b>${coinI}${bal}</b><span>→</span><b class="${ok?'':'neg'}">${coinI}${bal-it.p}</b></div>`}${act}</div></div></div>`}
function shopHowH(){const r=[['ws','World Series',COIN_L.ws],['in','Internacional',COIN_L.in],['es','España',COIN_L.es]],lg=i=>L.find(x=>x.i===i);
 return `<div class="shhow">${r.map(([i,n,c])=>`<div class="shr">${lg(i)?logo(lg(i),26):''}<span>${n}</span><b>+${c}</b></div>`).join('')}<div class="shr"><span class="shall">🌎</span><span>Las demás ligas</span><b>+${COIN_DEF}</b></div><div class="shr"><span class="shall">🎲</span><span>Batalla libre</span><b>+${COIN_FREE}</b></div><div class="shnote" style="grid-column:1/-1;text-align:left">Con el Boost x2 (en la tienda) todo se duplica durante 1 o 3 horas. Cada batalla de liga cuenta una sola vez, con un máximo de ${COIN_DAY} batallas con monedas al día y al menos ${COIN_GAP/60} minutos entre una votación y la siguiente. Las batallas libres compartidas suman +${COIN_FREE} (una vez por batalla y con los mismos límites); las votaciones importadas no suman. Las monedas son independientes de los puntos del ranking común.</div></div>`}
const SHOP_TABS=['boost','album','color','pack','frame','title'];
function shopTab(d){const n=SHOP_TABS.length;S.shTab=(((S.shTab||0)+d)%n+n)%n;R()}
function shopGrid(k){const l=SHOP.filter(x=>x.k===k&&!x.off).sort((a,b)=>a.p-b.p);return `<div class="shg">${l.map((it,i)=>shopCard(it,Math.min(i,8))).join('')}</div>`}
function shopTabs(){const t=SHOP_TABS[S.shTab||0],tt={boost:'⚡ Boosts',album:ALBIC(16)+' Álbum de cartas',color:SHOP_NM.color,pack:SHOP_NM.pack,frame:SHOP_NM.frame,title:SHOP_NM.title}[t];
 const own=k=>{const l=SHOP.filter(x=>x.k===k&&!x.off);return l.filter(x=>shopOwns(x.id)).length+'/'+l.length+' tuyos'};
 const sub={boost:'Duplican tus monedas o tus puntos',album:'Abre sobres y colecciona',color:own('color'),pack:own('pack'),frame:own('frame'),title:own('title')}[t];
 const head=`<div class="shpg"><button class="shar" onclick="shopTab(-1)" aria-label="Apartado anterior"><i class="arl"></i></button><div class="shpt"><b>${tt}</b><em>${sub}</em><span class="shdots">${SHOP_TABS.map((x,i)=>`<i class="${i===(S.shTab||0)?'on':''}"></i>`).join('')}</span></div><button class="shar" onclick="shopTab(1)" aria-label="Apartado siguiente"><i class="arr"></i></button></div>`;
 let body='';
 if(t==='boost')body=`<div class="shhd"><div class="shh"><b>Monedas x2</b><em>Por cada votación de liga</em></div></div>${shopGrid('boost')}<div class="shhd"><div class="shh"><b>Puntos x2</b><em>Puntos del ranking común</em></div></div>${shopGrid('pboost')}`;
 else if(t==='album')body=albTile()+`<button class="btn s" style="margin-top:12px" onclick="go('album')">${ALBIC(16)} Ver mi álbum</button>`;
 else body=shopGrid(t);
 return head+body}
function tiendaV(){
 if(!S.me)return `<div class="hero"><span class="kicker">Tienda</span><h1>Monedas VotaFMS</h1><p>Crea una cuenta para ganar monedas votando y canjearlas por marcos y títulos.</p></div><div style="height:14px"></div><button class="btn" onclick="openAuth('create')">Crear cuenta</button><button class="btn s" onclick="openAuth('in')">Ya tengo cuenta</button>`;
 const bal=coinBal(),sp=shopS().spent||0;
 return `<button class="back" onclick="go('home')">${ico('back',18)} Inicio</button>
 <div class="shp"><div class="shbal"><i class="coin bigc"></i><div style="flex:1;min-width:0"><small>Tu saldo</small><b class="n coinv">${S.coinShow!=null?S.coinShow:bal}</b><div class="sub">${S.myVotes?`Ganadas ${coinsEarned()} · Gastadas ${sp}`:'Calculando tus monedas…'}</div></div></div>
 <button class="shhw${S.shopHow?' on':''}" onclick="S.shopHow=!S.shopHow;R()"><span>💡 ¿Cómo gano monedas?</span><i>${S.shopHow?'▴':'▾'}</i></button>${S.shopHow?shopHowH():''}
 ${boostOn()?`<span class="bstp" style="display:inline-block;margin:0 0 10px">⚡ Boost x2 activo · ${boostLeft()}</span>`:''}
 ${pbOn()?`<span class="bstp" style="display:inline-block;margin:0 0 10px">🏆 Boost de puntos x2 activo · ${pbLeft()}</span>`:''}
 ${shopTabs()}
  </div>`}
VIEW.tienda=tiendaV;
/* el álbum vuelve a la tienda / inicio */
{const _a=albumV;albumV=function(){return `<button class="back" onclick="go('tienda')">${ico('back',18)} Tienda</button>`+_a()};VIEW.album=albumV}
/* los votos se cargan al entrar en la tienda o en el álbum */
{const _lf=loadFor;loadFor=async function(v){if((v==='tienda'||v==='album'||v==='liga')&&S.me&&!S.myVotes){try{S.myVotes=await cleanMine();R()}catch(e){}return}return _lf(v)}}
/* accesos: tarjeta de monedas en Inicio y entrada en el perfil */
function monedasCard(){const mas=`<button class="card libre sm" onclick="go('cal')"><div class="row"><div class="lbi">📅</div><div style="flex:1;min-width:0"><b style="font-size:16px">Calendario</b><div class="mu">Próximas jornadas</div></div></div></button><button class="card libre sm" onclick="go('comunidad')"><div class="row"><div class="lbi">🌐</div><div style="flex:1;min-width:0"><b style="font-size:16px">Comunidad</b><div class="mu">Usuarios y ranking</div></div></div></button>`;if(!S.me)return `<div class="sec"><span>Más</span></div><div class="hm-acts">${mas}</div>`;return `<div class="sec"><span>Monedas y cartas</span></div><div class="hm-acts"><button class="card libre" onclick="go('tienda')"><div class="row"><div class="lbi"><i class="coin" style="width:28px;height:28px"></i></div><div style="flex:1;min-width:0"><b style="font-size:16px">Tienda</b><div class="mu"><b class="coinv">${S.coinShow!=null?S.coinShow:coinBal()}</b> monedas</div></div></div></button><button class="card libre" onclick="go('album')"><div class="row"><div class="lbi">${ALBIC(26)}</div><div style="flex:1;min-width:0"><b style="font-size:16px">Álbum</b><div class="mu">Sobres y cartas</div></div></div></button>${mas}</div>`}
{const _h=homeV;homeV=function(){const h=_h();if(!S.me)return h;const i=h.indexOf('<div class="sec"><span>Ligas</span>');return i<0?h+monedasCard():h.slice(0,i)+monedasCard()+h.slice(i)};VIEW.home=homeV}
{const _p=perfilV;perfilV=function(){let h=_p();if(!S.me)return h;const t=ttH(S.me);if(t)h=h.replace(/(<h1[^>]*>[^<]*<\/h1>)/,'$1'+t);return h};VIEW.perfil=perfilV}

/* ---- Boost de puntos: los votos de liga hechos con él valen el doble en el ranking común ---- */
const pbEnd=()=>{const l=shopS().pboostLog;return Array.isArray(l)&&l.length?(+l[l.length-1].e||0):0};
const pbOn=()=>pbEnd()>Date.now();
function pbLeft(){const t=Math.max(0,Math.ceil((pbEnd()-Date.now())/1000)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),sc=t%60;return h?h+(h===1?' hora':' horas')+(m?' y '+m+' min':''):m?m+' min '+String(sc).padStart(2,'0')+' s':sc+' s'}
function pbBuy(s,it){const hr=3600000*(it.bh||1),now=Date.now(),lg=Array.isArray(s.pboostLog)?s.pboostLog.slice():[],last=lg[lg.length-1];
 if(last&&last.e>now)lg[lg.length-1]={s:last.s,e:last.e+hr};else lg.push({s:now,e:now+hr});return lg}
{const _av=B.addVote;B.addVote=async function(v){try{if(v&&!v.free&&!v.imp&&pbOn())v.px=2}catch(e){}return _av.apply(this,arguments)}}
{const _s=window.persPv;SHOP.push({id:'pboost',k:'pboost',n:'Boost de puntos x2',d:'Durante 1 hora cada votación de liga que hagas vale el doble en el ranking común de puntos. Si lo compras con el Boost activo, se suma otra hora.',p:275},
 {id:'pboost3',k:'pboost',n:'Boost de puntos x2 · 3 horas',d:'Durante 3 horas cada votación de liga que hagas vale el doble en el ranking común. Si lo compras con un Boost activo, se suman las 3 horas.',p:660,bh:3})}
