/* ===== Misiones diarias (recuperadas) ===== */
const dKey=ms=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santo_Domingo'}).format(ms==null?Date.now():ms);
const MS_POOL=[
 {id:'vote1',g:'a',ic:'🗳️',t:'Vota 1 batalla',ev:'vote',n:1,r:180},{id:'vote3',g:'a',ic:'🗳️',t:'Vota 3 batallas',ev:'vote',n:3,r:260},
 {id:'libre',g:'a',ic:'🎤',t:'Entra a Batalla libre',ev:'v_libre',n:1,r:200},{id:'vote2',g:'a',ic:'🗳️',t:'Vota 2 batallas',ev:'vote',n:2,r:220},
 {id:'comu',g:'v',ic:'🌐',t:'Entra a Comunidad',ev:'v_comunidad',n:1,r:150},{id:'tienda',g:'v',ic:'🛍️',t:'Visita la Tienda',ev:'v_tienda',n:1,r:150},
 {id:'cal',g:'v',ic:'📅',t:'Revisa el Calendario',ev:'v_cal',n:1,r:150},{id:'album',g:'v',ic:'🎴',t:'Abre tu Álbum',ev:'v_album',n:1,r:150},
 {id:'search',g:'v',ic:'🔎',t:'Busca a un usuario',ev:'v_search',n:1,r:150}];
function msRnd(seed){let a=0;for(const c of seed)a=(a*31+c.charCodeAt(0))>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function msToday(){const r=msRnd('fms'+dKey()),sh=a=>a.map(x=>[r(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
 const A=sh(MS_POOL.filter(x=>x.g==='a')),V=sh(MS_POOL.filter(x=>x.g==='v'));return [A[0],V[0],V[1]]}
const msLS=()=>'vfms_ms_'+(S.me&&S.me.uid);
function msProg(){try{const o=JSON.parse(localStorage.getItem(msLS())||'null');if(o&&o.k===dKey())return o}catch(e){}return {k:dKey(),p:{}}}
function msTick(ev,n){if(!S.me||!S.me.uid)return;try{const o=msProg();o.p[ev]=(o.p[ev]||0)+(n||1);localStorage.setItem(msLS(),JSON.stringify(o))}catch(e){}}
{const _go=go;go=function(v){const r=_go.apply(this,arguments);try{if(v!=='home'&&v!=='lg'&&v!=='vote')msTick('v_'+v)}catch(e){}return r};
 const _av=B.addVote;B.addVote=async function(v){const r=await _av.apply(this,arguments);try{if(!(v&&(v.free||v.imp)))msTick('vote')}catch(e){}return r};
 }
function msDone(){const s=shopS();return (s.ms&&s.ms.k===dKey())?(s.ms.c||[]):[]}
async function msClaim(id){if(!S.me||S.msBusy)return;const m=msToday().find(x=>x.id===id);if(!m)return;const k=dKey(),s=shopS(),cl=msDone();if((msProg().p[m.ev]||0)<m.n||cl.includes(id))return;
 S.msBusy=true;const bal=coinBal(),pr=penAmt(m.r);
 const ok=await shopSave({...s,bonus:Math.max(0,+s.bonus||0)+pr,ms:{k,c:[...cl,id]}},'No se pudo reclamar la misión. Revisa tu conexión.');
 S.msBusy=false;if(ok){try{SFX.coin()}catch(e){}try{coinCount(bal,coinBal())}catch(e){}}}
function msBox(){if(!S.me)return '';const pg=msProg().p,cl=msDone(),L=msToday(),n=L.filter(m=>cl.includes(m.id)).length;
 const rows=L.map(m=>{const v=Math.min(m.n,pg[m.ev]||0),ok=v>=m.n,got=cl.includes(m.id);
  return `<div class="msr${got?' got':ok?' ok':''}"><span class="msi">${m.ic}</span><div class="msm"><b>${m.t}</b><div class="msb"><i style="width:${v*100/m.n}%"></i></div><small>${v}/${m.n}</small></div>${got?'<span class="msd">✓</span>':ok?`<button class="msc" onclick="msClaim('${m.id}')"><i class="coin"></i>+${m.r}</button>`:`<span class="msp"><i class="coin"></i>${m.r}</span>`}</div>`}).join('');
 return `<div class="msbox"><div class="mshd"><b>🎯 Misiones diarias</b><span>${n}/3 · cambian cada día</span></div>${rows}</div>`}
{const _h=VIEW.home;VIEW.home=function(){const h=_h();try{const b=msBox();if(!b)return h;let i=h.indexOf('<div class="sec"><span>Monedas y cartas</span>');if(i<0)i=h.indexOf('<div class="sec"><span>Ligas</span>');return i<0?h+b:h.slice(0,i)+b+h.slice(i)}catch(e){return h}}}
{const st=document.createElement('style');st.textContent=`.msbox{margin:12px 0;padding:12px;border-radius:18px;border:1.5px solid color-mix(in srgb,var(--ac,#22c55e) 55%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--ac,#22c55e) 12%,var(--cd,#14110a)),var(--cd,#14110a))}
.mshd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.mshd b{font-size:15px}.mshd span{font-size:11px;opacity:.7}
.msr{display:flex;align-items:center;gap:10px;padding:8px 6px;border-top:1px solid rgba(127,127,127,.18)}.msi{font-size:22px;width:34px;height:34px;display:grid;place-items:center;border-radius:10px;background:rgba(127,127,127,.14)}
.msm{flex:1;min-width:0}.msm b{display:block;font-size:13px}.msb{height:6px;border-radius:9px;background:rgba(127,127,127,.25);margin:5px 0 2px;overflow:hidden}.msb i{display:block;height:100%;background:var(--ac,#22c55e);border-radius:9px}.msm small{font-size:10.5px;opacity:.7}
.msp,.msc,.msd{flex:0 0 auto;font:800 12px/1 inherit;padding:8px 10px;border-radius:99px;display:flex;align-items:center;gap:4px;border:0}.msp{background:rgba(127,127,127,.16)}.msd{background:rgba(34,197,94,.2);color:#4ade80}
.msc{background:linear-gradient(180deg,#FDE047,#F59E0B);color:#422006;box-shadow:0 3px 0 #92400E;cursor:pointer}.msc:active{transform:translateY(2px);box-shadow:0 1px 0 #92400E}.msr.got{opacity:.6}`;document.head.appendChild(st)}
