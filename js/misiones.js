/* ===== Misiones diarias y recompensa diaria de 7 días (recuperadas) ===== */
const dKey=ms=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santo_Domingo'}).format(ms==null?Date.now():ms);
const MS_POOL=[
 {id:'vote1',g:'a',ic:'🗳️',t:'Vota 1 batalla',ev:'vote',n:1,r:180},{id:'vote3',g:'a',ic:'🗳️',t:'Vota 3 batallas',ev:'vote',n:3,r:260},
 {id:'libre',g:'a',ic:'🎤',t:'Entra a Batalla libre',ev:'v_libre',n:1,r:200},{id:'vote2',g:'a',ic:'🗳️',t:'Vota 2 batallas',ev:'vote',n:2,r:220},
 {id:'comu',g:'v',ic:'🌐',t:'Entra a Comunidad',ev:'v_comunidad',n:1,r:150},{id:'tienda',g:'v',ic:'🛍️',t:'Visita la Tienda',ev:'v_tienda',n:1,r:150},
 {id:'cal',g:'v',ic:'📅',t:'Revisa el Calendario',ev:'v_cal',n:1,r:150},{id:'album',g:'v',ic:'{alb}',t:'Abre tu Álbum',ev:'v_album',n:1,r:150},
 {id:'search',g:'v',ic:'🔎',t:'Busca a un usuario',ev:'v_search',n:1,r:150},
 {id:'dliga',g:'l',ic:'⭐',t:'Abre Cajón Desastre',ev:'v_liga',n:1,r:150},{id:'dsim',g:'l',ic:'🏟️',t:'Simula una liga',ev:'sim',n:1,r:200},{id:'dsim2',g:'l',ic:'🏟️',t:'Simula 2 ligas',ev:'sim',n:2,r:260},
 {id:'dvir',g:'l',ic:'📈',t:'Alcanza 50 de viralidad en tu liga',ev:'maxvir',n:50,r:200},{id:'dview',g:'l',ic:'▶️',t:'Obtén 100 K visitas en una batalla',ev:'maxview',n:100,u:' K',r:220},
 {id:'dflip',g:'l',ic:'🔄',t:'Gira 3 cartas para ver su dorso',ev:'flip',n:3,r:180},{id:'dxi',g:'l',ic:'🧩',t:'Cambia una carta de tu Cajón Desastre',ev:'xiset',n:1,r:180}];
/* semanales de Cajón Desastre: 3 por semana (lunes a domingo) */
const MW_POOL=[
 {id:'wvir',ic:'📈',t:'Alcanza 80 de viralidad en tu liga',ev:'maxvir',n:80,r:650},
 {id:'wview',ic:'▶️',t:'Consigue 1 M de visitas en una sola batalla',ev:'maxview',n:1000,u:' K',r:700},
 {id:'wtipos',ic:'🎭',t:'Monta un line up de 10 con 7 tipos de MC distintos',ev:'maxtipos',n:7,r:650},
 {id:'wmed',ic:'💪',t:'Monta un line up de 10 con media 85 o más',ev:'maxmedia',n:85,r:650},
 {id:'wwin3',ic:'🏆',t:'Gana 3 ligas simuladas',ev:'win',n:3,r:700},
 {id:'wwinvir',ic:'🔥',t:'Gana una liga con 60 o más de viralidad',ev:'winvir',n:1,r:800},
 {id:'wcobro',ic:'💰',t:'Cobra monedas por visitas en 2 ligas distintas',ev:'vrpaid',n:2,r:550},
 {id:'wtot',ic:'🌍',t:'Llega a 10 M de visitas totales en una liga',ev:'maxtot',n:10,u:' M',r:750}];
function msRnd(seed){let a=0;for(const c of seed)a=(a*31+c.charCodeAt(0))>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function msToday(){const r=msRnd('fms'+dKey()),sh=a=>a.map(x=>[r(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
 const A=sh(MS_POOL.filter(x=>x.g==='a')),V=sh(MS_POOL.filter(x=>x.g==='v')),G=sh(MS_POOL.filter(x=>x.g==='l'));return [A[0],V[0],V[1],G[0]]}
function mwToday(){const r=msRnd('mw'+wkKey());return MW_POOL.map(x=>[r(),x]).sort((p,q)=>p[0]-q[0]).slice(0,3).map(x=>x[1])}
const mwLS=()=>'vfms_mw_'+(S.me&&S.me.uid);
function mwProg(){try{const o=JSON.parse(localStorage.getItem(mwLS())||'null');if(o&&o.k===wkKey())return o}catch(e){}return {k:wkKey(),p:{}}}
const msLS=()=>'vfms_ms_'+(S.me&&S.me.uid);
function msProg(){try{const o=JSON.parse(localStorage.getItem(msLS())||'null');if(o&&o.k===dKey())return o}catch(e){}return {k:dKey(),p:{}}}
/* misiones de «llega a X»: se guarda el máximo alcanzado, no la suma */
function msMax(ev,v){if(!S.me||!S.me.uid||!(v>0))return;try{const o=msProg();if((o.p[ev]||0)<v){o.p[ev]=v;localStorage.setItem(msLS(),JSON.stringify(o))}}catch(e){}try{const w=mwProg();if((w.p[ev]||0)<v){w.p[ev]=v;localStorage.setItem(mwLS(),JSON.stringify(w))}}catch(e){}}
function msTick(ev,n){if(!S.me||!S.me.uid)return;try{const o=msProg();o.p[ev]=(o.p[ev]||0)+(n||1);localStorage.setItem(msLS(),JSON.stringify(o))}catch(e){}try{const w=mwProg();w.p[ev]=(w.p[ev]||0)+(n||1);localStorage.setItem(mwLS(),JSON.stringify(w))}catch(e){}}
{const _go=go;go=function(v){const r=_go.apply(this,arguments);try{if(v!=='home'&&v!=='lg'&&v!=='vote')msTick('v_'+v)}catch(e){}return r};
 const _av=B.addVote;B.addVote=async function(v){const r=await _av.apply(this,arguments);try{if(!(v&&v.imp))msTick('vote')}catch(e){}return r};
 }
function msDone(){const s=shopS();return (s.ms&&s.ms.k===dKey())?(s.ms.c||[]):[]}
async function msClaim(id){if(!S.me||S.msBusy)return;const m=msToday().find(x=>x.id===id);if(!m)return;const k=dKey(),s=shopS(),cl=msDone();if((msProg().p[m.ev]||0)<m.n||cl.includes(id))return;
 S.msBusy=true;const bal=coinBal(),pr=penAmt(m.r);
 const ok=await shopSave({...s,bonus:Math.max(0,+s.bonus||0)+pr,ms:{k,c:[...cl,id]}},'No se pudo reclamar la misión. Revisa tu conexión.');
 S.msBusy=false;if(ok){try{SFX.coin()}catch(e){}try{coinCount(bal,coinBal())}catch(e){}}}
function mwDone(){const s=shopS();return (s.mw&&s.mw.k===wkKey())?(s.mw.c||[]):[]}
async function mwClaim(id){if(!S.me||S.msBusy)return;const m=mwToday().find(x=>x.id===id);if(!m)return;const k=wkKey(),s=shopS(),cl=mwDone();if((mwProg().p[m.ev]||0)<m.n||cl.includes(id))return;
 S.msBusy=true;const bal=coinBal(),pr=penAmt(m.r);
 const ok=await shopSave({...s,bonus:Math.max(0,+s.bonus||0)+pr,mw:{k,c:[...cl,id]}},'No se pudo reclamar la misión. Revisa tu conexión.');
 S.msBusy=false;if(ok){try{SFX.coin()}catch(e){}try{coinCount(bal,coinBal())}catch(e){}}}
const FOLDK='vfms_fold';
function foldOf(k){try{return !!(JSON.parse(localStorage.getItem(FOLDK)||'{}')[k])}catch(e){return false}}
function foldTog(k){try{const o=JSON.parse(localStorage.getItem(FOLDK)||'{}');o[k]=o[k]?0:1;localStorage.setItem(FOLDK,JSON.stringify(o))}catch(e){}R()}
function msBox(){if(!S.me)return '';const pg=msProg().p,cl=msDone(),L=msToday(),n=L.filter(m=>cl.includes(m.id)).length;
 const rows=L.map(m=>{const v=Math.min(m.n,pg[m.ev]||0),ok=v>=m.n,got=cl.includes(m.id);
  return `<div class="msr${got?' got':ok?' ok':''}"><span class="msi">${m.ic==='{alb}'?ALBIC(22):m.ic}</span><div class="msm"><b>${m.t}</b><div class="msb"><i style="width:${v*100/m.n}%"></i></div><small>${v}/${m.n}${m.u||''}</small></div>${got?'<span class="msd">✓</span>':ok?`<button class="msc" onclick="msClaim('${m.id}')"><i class="coin"></i>+${m.r}</button>`:`<span class="msp"><i class="coin"></i>${m.r}</span>`}</div>`}).join('');
 const fo=foldOf('ms'),rdy=L.some(x=>(pg[x.ev]||0)>=x.n&&!cl.includes(x.id));
 return `<div class="msbox"><button class="mshd foldh" onclick="foldTog('ms')" aria-expanded="${!fo}"${fo?' style="margin-bottom:0"':''}><b>🎯 Misiones diarias</b><span>${n}/${L.length}${rdy?' · 🎁 ¡Reclama!':fo?'':' · cambian cada día'}</span><em class="fch${fo?'':' open'}">▾</em></button>${fo?'':rows}</div>`}
function mwBox(){if(!S.me)return '';const pg=mwProg().p,cl=mwDone(),L=mwToday(),n=L.filter(m=>cl.includes(m.id)).length;
 const rows=L.map(m=>{const v=Math.min(m.n,pg[m.ev]||0),ok=v>=m.n,got=cl.includes(m.id);
  return `<div class="msr${got?' got':ok?' ok':''}"><span class="msi">${m.ic==='{alb}'?ALBIC(22):m.ic}</span><div class="msm"><b>${m.t}</b><div class="msb"><i style="width:${v*100/m.n}%"></i></div><small>${v}/${m.n}${m.u||''}</small></div>${got?'<span class="msd">✓</span>':ok?`<button class="msc" onclick="mwClaim('${m.id}')"><i class="coin"></i>+${m.r}</button>`:`<span class="msp"><i class="coin"></i>${m.r}</span>`}</div>`}).join('');
 const fo=foldOf('mw'),rdy=L.some(x=>(pg[x.ev]||0)>=x.n&&!cl.includes(x.id));
 return `<div class="msbox"><button class="mshd foldh" onclick="foldTog('mw')" aria-expanded="${!fo}"${fo?' style="margin-bottom:0"':''}><b>⭐ Misiones semanales de Cajón Desastre</b><span>${n}/${L.length}${rdy?' · 🎁 ¡Reclama!':fo?'':' · cambian cada lunes'}</span><em class="fch${fo?'':' open'}">▾</em></button>${fo?'':rows}</div>`}
{const _h=VIEW.home;VIEW.home=function(){const h=_h();try{const b=msBox()+mwBox();if(!b)return h;let i=h.indexOf('<div class="sec"><span>Monedas y cartas</span>');if(i<0)i=h.indexOf('<div class="sec"><span>Ligas</span>');return i<0?h+b:h.slice(0,i)+b+h.slice(i)}catch(e){return h}}}
{const st=document.createElement('style');st.textContent=`.msbox{margin:12px 0;padding:12px;border-radius:18px;border:1.5px solid color-mix(in srgb,var(--ac,#22c55e) 55%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--ac,#22c55e) 12%,var(--cd,#14110a)),var(--cd,#14110a))}
.mshd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px}.foldh{width:100%;background:none;border:0;padding:0;color:inherit;font:inherit;text-align:left;cursor:pointer}.foldh span{margin-left:auto}.fch{font-style:normal;font-size:14px;opacity:.7;transition:transform .2s;transform:rotate(-90deg)}.fch.open{transform:none}.msbox .foldh:has(+*){}.mshd b{font-size:15px}.mshd span{font-size:11px;opacity:.7}
.msr{display:flex;align-items:center;gap:10px;padding:8px 6px;border-top:1px solid rgba(127,127,127,.18)}.msi{font-size:22px;width:34px;height:34px;display:grid;place-items:center;border-radius:10px;background:rgba(127,127,127,.14)}
.msm{flex:1;min-width:0}.msm b{display:block;font-size:13px}.msb{height:6px;border-radius:9px;background:rgba(127,127,127,.25);margin:5px 0 2px;overflow:hidden}.msb i{display:block;height:100%;background:var(--ac,#22c55e);border-radius:9px}.msm small{font-size:10.5px;opacity:.7}
.msp,.msc,.msd{flex:0 0 auto;font:800 12px/1 inherit;padding:8px 10px;border-radius:99px;display:flex;align-items:center;gap:4px;border:0}.msp{background:rgba(127,127,127,.16)}.msd{background:rgba(34,197,94,.2);color:#4ade80}
.msc{background:linear-gradient(180deg,#FDE047,#F59E0B);color:#422006;box-shadow:0 3px 0 #92400E;cursor:pointer}.msc:active{transform:translateY(2px);box-shadow:0 1px 0 #92400E}.msr.got{opacity:.6}`;document.head.appendChild(st)}

const LG_R=[60,90,120,160,220,300,500];
function lgNext(){if(!S.me)return 0;const lg=shopS().lg||{};if(lg.k===dKey())return 0;return lg.k===dKey(Date.now()-864e5)?((+lg.d||0)%7)+1:1}
function lgShow(){const d=lgNext();if(!d||document.getElementById('lgov'))return;const el=document.createElement('div');el.id='lgov';
 const t=LG_R.map((r,i)=>{const n=i+1,c=n<d?'past':n===d?'cur':'fut';return `<div class="lgt ${c}${n===7?' big':''}"><small>Día ${n}</small><span>${n===7?'🎁':'<i class="coin"></i>'}</span><b>${r}</b>${n<d?'<em>✓</em>':''}</div>`}).join('');
 el.innerHTML=`<div class="lgc"><div class="lgh">🎁 Recompensa diaria</div><div class="lgs">Día ${d} de 7 · entra todos los días y la recompensa sube</div><div class="lgg">${t}</div><button class="lgb" id="lgbtn" onclick="lgClaim()"><i class="coin"></i> Reclamar +${LG_R[d-1]}</button><button class="lgx" onclick="lgClose()">Más tarde</button></div>`;document.body.appendChild(el)}
function lgClose(){const e=document.getElementById('lgov');if(e)e.remove()}
async function lgClaim(){const d=lgNext();if(!d||S.lgBusy)return;S.lgBusy=true;const b=document.getElementById('lgbtn');if(b)b.disabled=true;
 const s=shopS(),bal=coinBal(),pr=penAmt(LG_R[d-1]);
 const ok=await shopSave({...s,bonus:Math.max(0,+s.bonus||0)+pr,lg:{k:dKey(),d}},'No se pudo reclamar la recompensa diaria. Revisa tu conexión.');
 S.lgBusy=false;if(!ok){if(b)b.disabled=false;return}
 try{SFX.coin()}catch(e){}try{coinCount(bal,coinBal())}catch(e){}
 const c=document.querySelector('#lgov .lgc');if(c)c.innerHTML=`<div class="lgw"><div class="lgwc">🪙</div><b>+${pr}</b><small>¡Recompensa del día ${d} reclamada!</small></div>`;setTimeout(lgClose,1500)}
{const _R=R;R=function(){const r=_R.apply(this,arguments);try{if(!S._lgSeen&&S.me&&S.me.uid){S._lgSeen=true;setTimeout(lgShow,600)}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`#lgov{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:16px;background:rgba(0,0,0,.72)}.lgc{width:min(94vw,420px);padding:18px 14px;border-radius:24px;text-align:center;color:var(--tx,#fff);background:linear-gradient(170deg,#2a2208,#0f0c03);border:2px solid #FACC15;box-shadow:0 0 40px -8px #FACC15;animation:lgp .35s ease-out}
.lgh{font:900 22px/1.1 Impact,'Arial Black',sans-serif;color:#FDE047;letter-spacing:.03em}.lgs{font-size:12px;opacity:.8;margin:6px 0 12px}.lgg{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-bottom:14px}
.lgt{position:relative;padding:8px 2px;border-radius:12px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.12);display:flex;flex-direction:column;align-items:center;gap:3px}.lgt small{font-size:10px;opacity:.8}.lgt span{font-size:20px;line-height:1}.lgt b{font-size:14px}.lgt.big{grid-column:span 2;background:linear-gradient(160deg,#78350f,#b45309)}
.lgt.past{opacity:.55}.lgt em{position:absolute;top:3px;right:6px;font-style:normal;color:#4ade80;font-size:12px}.lgt.cur{border-color:#FDE047;background:rgba(250,204,21,.22);transform:scale(1.06)}.lgt.fut{opacity:.8}
.lgb{width:100%;border:0;border-radius:14px;padding:14px;font:900 16px/1 inherit;display:flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(180deg,#FDE047,#F59E0B);color:#422006;box-shadow:0 4px 0 #92400E;cursor:pointer}.lgb:disabled{opacity:.6}.lgx{margin-top:10px;background:none;border:0;color:inherit;opacity:.65;font-size:12px;cursor:pointer}
.lgw{padding:18px 0}.lgwc{font-size:54px;animation:lgb .6s ease-out}.lgw b{display:block;font:900 34px/1.1 inherit;color:#FDE047}.lgw small{opacity:.8}
@keyframes lgp{from{opacity:0;transform:scale(.88)}}@keyframes lgb{0%{transform:translateY(20px) scale(.5);opacity:0}60%{transform:translateY(-10px) scale(1.15)}}`;document.head.appendChild(st)}
