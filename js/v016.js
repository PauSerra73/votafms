/* ===== 0.16: rachas, reto semanal, historial con filtros y destacados del perfil público ===== */
const dPrev=k=>{const d=new Date(k+'T00:00:00Z');d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10)};
/* ---- Racha: días seguidos votando (no cuentan batalla libre, mundial ni votos importados) ---- */
const SK_R=[[3,900],[7,2200],[14,5000],[21,8500],[30,15000]];
const skOk=v=>v&&!v.free&&!v.imp&&!v.noc&&v.ts&&v.l!=='wc';
function skCalc(votes){const days=new Set((votes||[]).filter(skOk).map(v=>dKey(+v.ts))),t=dKey();
 let best=0,run=0;[...days].sort().forEach((d,i,a)=>{run=(i&&a[i-1]===dPrev(d))?run+1:1;if(run>best)best=run});
 let c=days.has(t)?t:(days.has(dPrev(t))?dPrev(t):null),n=0,start=null;
 while(c&&days.has(c)){n++;start=c;c=dPrev(c)}
 return {n,start,today:days.has(t),best:Math.max(best,n)}}
function skClaimed(st){const s=shopS().sk;return s&&st.start&&s.s===st.start?(s.c||[]):[]}
async function skClaim(m){if(!S.me||S.skBusy)return;const st=skCalc(S.myVotes),r=SK_R.find(x=>x[0]===m);if(!r||st.n<m)return;
 const cl=skClaimed(st);if(cl.includes(m))return;S.skBusy=true;const s=shopS(),bal=coinBal();
 const ok=await shopSave({...s,bonus:Math.max(0,+s.bonus||0)+penAmt(r[1]),sk:{s:st.start,c:[...cl,m]}},'No se pudo reclamar la racha. Revisa tu conexión.');
 S.skBusy=false;if(ok){try{SFX.coin()}catch(e){}try{coinCount(bal,coinBal())}catch(e){}}}
/* ---- Reto semanal: votar en 4 ligas distintas de la semana (lunes a domingo) y ganar una carta ---- */
const WK_N=4;
function wkKey(ms){const d=new Date((ms==null?Date.now():ms));const k=dKey(+d),x=new Date(k+'T00:00:00Z'),w=(x.getUTCDay()+6)%7;x.setUTCDate(x.getUTCDate()-w);return x.toISOString().slice(0,10)}
function wkLgs(){const k=wkKey(),pool=[...new Set(Object.keys(SEASON_JOR).map(x=>x.split('|')[0]).concat(CAL.filter(e=>e.k==='done').map(e=>e.i)))].filter(i=>L.find(x=>x.i===i)&&i!=='wc'&&i!=='rl').sort();
 if(pool.length<=WK_N)return pool;const r=msRnd('wk'+k);return pool.map(x=>[r(),x]).sort((a,b)=>a[0]-b[0]).slice(0,WK_N).map(x=>x[1])}
function wkProg(){const k=wkKey(),days=new Set(),b=new Date(k+'T12:00:00Z').getTime(),got=new Set();for(let i=0;i<7;i++)days.add(dKey(b+i*864e5));
 (S.myVotes||[]).filter(skOk).forEach(v=>{if(days.has(dKey(+v.ts)))got.add(v.l)});return got}
function wkDone(){const w=shopS().wk;return !!(w&&w.k===wkKey()&&w.ok)}
async function wkClaim(){if(!S.me||S.wkBusy||wkDone())return;const L4=wkLgs(),g=wkProg();if(!L4.length||!L4.every(i=>g.has(i)))return;
 S.wkBusy=true;const s=shopS(),al={...albOwn()},got=albRoll(10,al);/* premio: un sobre x10 gratis (con épica o mejor garantizada) */
 const ok=await shopSave({...s,alb:al,wk:{k:wkKey(),ok:1}},'No se pudo reclamar el reto semanal.');S.wkBusy=false;if(ok)albReveal10(got,al)}
/* Panel unificado de la portada: 1) Racha, 2) Misiones diarias, 3) Misión semanal o Reto semanal (una semana toca una y a la siguiente la otra). Un solo pliegue. */
const wkAlt=()=>Math.floor(new Date(wkKey()+'T00:00:00Z').getTime()/604800000)%2?'wk':'mw';
function v16Box(){if(!S.me)return '';
 if(!S.myVotes&&!S._v16l){S._v16l=1;cleanMine().then(v=>{S.myVotes=v}).catch(()=>{S.myVotes=[]}).then(()=>{S._v16l=0;if(S.v==='home')R()})}
 const ld=!!S.myVotes,fo=foldOf('mp'),D=msInfo(0),alt=wkAlt();let sk='',skSub='Cargando…',rdyS=0,wk='',wkSub='',wkRdy=0,wkT='';
 if(ld){const st=skCalc(S.myVotes),cl=skClaimed(st),next=SK_R.find(r=>r[0]>st.n),ready=SK_R.filter(r=>st.n>=r[0]&&!cl.includes(r[0]));rdyS=ready.length;
  const chips=SK_R.map(([m,r])=>{const got=cl.includes(m),ok=st.n>=m;return ready.length&&ok&&!got?`<button class="skc ok" onclick="skClaim(${m})"><b>${m} días</b><span><i class="coin"></i>${r}</span></button>`:`<span class="skc${got?' got':ok?' ok':''}"><b>${m} días</b><span>${got?'✓ reclamado':'<i class="coin"></i>'+r}</span></span>`}).join('');
  skSub=rdyS?'🎁 ¡Reclama!':(st.n?(st.today?'¡Hoy ya cuenta!':'Vota hoy para mantenerla'):'Vota hoy para empezarla');
  sk=`<div class="skr">${chips}</div>${next?`<div class="cnote" style="margin:4px 0 0">Te faltan ${next[0]-st.n} día${next[0]-st.n===1?'':'s'} para ${next[1]} monedas.</div>`:''}`;
  sk=`<div class="mpt"><b>🔥 Racha: ${st.n}${st.n===1?' día':' días'}</b><span>${skSub}${st.best>st.n?' · mejor '+st.best:''}</span></div>${sk}`}
 else sk=`<div class="mpt"><b>🔥 Racha</b><span>${skSub}</span></div>`;
 if(alt==='mw'){const W=msInfo(1);wkRdy=W.rdy?1:0;wkT=`<div class="mpt"><b>⭐ Misión semanal de Cajón Desastre</b><span>${W.rdy?'🎁 ¡Reclama!':W.n+'/'+W.tot+' · cambia cada lunes'}</span></div>${W.rows}`;wk=wkT}
 else if(ld){const L4=wkLgs(),g=wkProg(),all=L4.length&&L4.every(i=>g.has(i)),wd=wkDone(),nOk=[...g].filter(i=>L4.includes(i)).length;wkRdy=all&&!wd?1:0;
  const lc=L4.map(i=>{const l=L.find(x=>x.i===i),on=g.has(i);return `<button class="wkl${on?' on':''}" onclick="openLg('${i}')">${logo(l,38)}<small>${esc(l.n.replace('FMS ','').replace('Internacional','Intern.').replace('World Series','W. Series'))}</small>${on?'<em>✓</em>':''}</button>`}).join('');
  wk=`<div class="mpt"><b>🏆 Reto semanal</b><span>${all&&!wd?'🎁 ¡Reclama!':wd?'Completado':nOk+'/'+L4.length}</span></div><div class="cnote" style="margin:0 0 8px">Vota al menos una batalla en cada una de estas ligas y gana un sobre x10 gratis. Cambia cada lunes.</div><div class="wkr">${lc}${wd?'<span class="msd">✓ Reclamado</span>':all?'<button class="msc" onclick="wkClaim()">'+ALBIC(16)+' Reclamar sobre x10</button>':`<span class="msp">${nOk}/${L4.length}</span>`}</div>`}
 const any=rdyS||D.rdy||wkRdy,sum=any?'🎁 ¡Reclama!':`Diarias ${D.n}/${D.tot}`;
 return `<div class="msbox v16"><button class="mshd foldh" onclick="foldTog('mp')" aria-expanded="${!fo}"${fo?' style="margin-bottom:0"':''}><b>🎯 Retos y misiones</b><span>${sum}</span><em class="fch${fo?'':' open'}">▾</em></button>${fo?'':`<div class="mps">${sk}</div><div class="mps"><div class="mpt"><b>🎯 Misiones diarias</b><span>${D.rdy?'🎁 ¡Reclama!':D.n+'/'+D.tot+' · cambian cada día'}</span></div>${D.rows}</div><div class="mps">${wk}</div>`}</div>`}
{const _h=VIEW.home;VIEW.home=function(){const h=_h();try{const b=v16Box();if(!b)return h;let i=h.indexOf('<div class="sec"><span>Monedas y cartas</span>');if(i<0)i=h.indexOf('<div class="sec"><span>Ligas</span>');return i<0?h+b:h.slice(0,i)+b+h.slice(i)}catch(e){return h}}}
/* ---- Historial de votos con filtros (Perfil > Votos) ---- */
function histF(){return S.hf||(S.hf={l:'',t:'',q:'',o:'rec'})}
function histSet(k,v){histF()[k]=v;R()}
function histV(){const all=(S.myVotes||[]);if(S.myVotes===null)return voteList(null,'perfil');const f=histF(),ls=[...new Set(all.map(v=>v.l))].map(i=>L.find(x=>x.i===i)).filter(Boolean),ts=[...new Set(all.map(v=>v.temp||'2026'))].sort().reverse();
 const q=nrm(f.q);let l=all.filter(v=>(!f.l||v.l===f.l)&&(!f.t||(v.temp||'2026')===f.t)&&(!q||nrm(v.a+' '+v.b).includes(q)));
 l=[...l].sort((a,b)=>f.o==='ant'?(a.ts||0)-(b.ts||0):(b.ts||0)-(a.ts||0));S._hl=l;
 const sel=(k,o,t)=>`<select onchange="histSet('${k}',this.value)"><option value="">${t}</option>${o.map(([v,n])=>`<option value="${v}"${f[k]===v?' selected':''}>${esc(n)}</option>`).join('')}</select>`;
 return `<div class="hfb">${sel('l',ls.map(x=>[x.i,x.n.replace('FMS ','')]),'Todas las ligas')}${sel('t',ts.map(t=>[t,seasonLabel(t).replace('Temporada ','Temp. ')]),'Todas las temporadas')}<input type="search" placeholder="Buscar MC…" value="${esc(f.q)}" onchange="histSet('q',this.value)"><select onchange="histSet('o',this.value)"><option value="rec"${f.o!=='ant'?' selected':''}>Más recientes</option><option value="ant"${f.o==='ant'?' selected':''}>Más antiguos</option></select></div><div class="cnote" style="margin:0 0 8px">${l.length} de ${all.length} votos · toca uno para verlo, editarlo o borrarlo.</div>${l.length?l.map((v,i)=>histRow(v,i)).join(''):'<div class="card mu">No hay votos con esos filtros.</div>'}`}
function histRow(v,i){const l=L.find(x=>x.i===v.l);return `<button class="vrow" onclick="histOpen(${i})">${l?logo(l,34):''}<div style="flex:1;min-width:0"><span class="pill ${v.free?'':'next'}">${v.free?'Batalla libre':(v.l==='wc'?'Mundial':'Batalla de liga')} · ${esc(seasonLabel(v.temp||'2026',v.l).replace('Temporada ','Temp. '))}</span><b style="display:block;margin-top:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(v.a)} vs ${esc(v.b)}</b><div class="mu" style="font-size:12px">${esc(l?l.n:'')} · ${esc(v.date||'')}</div></div>${v.noc?'<span class="mu" title="Voto antiguo: sin monedas" style="font-size:11px">sin 🪙</span>':''}<span class="nxc">›</span></button>`}
function histOpen(i){S.viewList=S._hl;S.vi=i;S.vb='perfil';go('vd')}
/* ---- Perfil público: racha, liga favorita y última batalla ---- */
{const _u=userV;userV=function(){let h=_u();try{const vs=S.uVotes;if(!S.uProf||!vs||!vs.length)return h;const st=skCalc(vs),cnt={};vs.forEach(v=>{if(!v.free&&v.l!=='wc')cnt[v.l]=(cnt[v.l]||0)+1});
 const fav=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0],fl=fav&&L.find(x=>x.i===fav),last=[...vs].filter(v=>v.ts).sort((a,b)=>b.ts-a.ts)[0];
 const tile=(ic,t,v)=>`<div class="ph-t"><i>${ic}</i><span><small>${t}</small><b>${v}</b></span></div>`;
 const box=`<div class="ph-g">${tile('🔥','Racha actual',st.n+(st.n===1?' día':' días'))}${tile('🏅','Mejor racha',st.best+(st.best===1?' día':' días'))}${fl?tile('🏟️','Liga favorita',esc(fl.n.replace('FMS ',''))):''}${last?tile('🕒','Último voto',esc(last.a)+' vs '+esc(last.b)):''}</div>`;
 return h.replace('<div class="sec"><span>Historial de batallas</span>',box+'<div class="sec"><span>Historial de batallas</span>')}catch(e){return h}};VIEW.user=userV}
{const st=document.createElement('style');st.textContent=`.mps{margin-top:12px;padding-top:10px;border-top:1px solid rgba(127,127,127,.22)}.mpt{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}.mpt b{font-size:14px}.mpt span{font-size:11px;opacity:.7;text-align:right}.v16 .skr{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.skc{font:700 11px/1.2 inherit;padding:8px 2px;border-radius:12px;background:rgba(127,127,127,.16);display:flex;flex-direction:column;align-items:center;gap:3px;border:0;color:inherit;text-align:center}.skc b{font-size:12px}.skc span{display:inline-flex;align-items:center;gap:3px;font-size:10.5px}.skc.ok{background:rgba(34,197,94,.2);color:#4ade80}.skc.got{opacity:.55}button.skc.ok{background:linear-gradient(180deg,#FDE047,#F59E0B);color:#422006;box-shadow:0 3px 0 #92400E;cursor:pointer}
.wkr{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.wkl{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;width:62px;padding:6px 2px;border-radius:12px;border:1.5px solid rgba(127,127,127,.35);background:transparent;color:inherit;cursor:pointer}.wkl small{font:700 10px/1.1 inherit;text-align:center}.wkl.on{border-color:#22c55e;background:rgba(34,197,94,.12)}.wkl.on small{opacity:.7}.wkl em{position:absolute;right:-5px;top:-5px;font-style:normal;font-size:11px;background:#22c55e;color:#fff;border-radius:99px;width:18px;height:18px;display:grid;place-items:center}.wkr .msc,.wkr .msp,.wkr .msd{margin-left:auto}
.hfb{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}.hfb select,.hfb input{min-width:0;padding:9px 10px;border-radius:12px;border:1.5px solid rgba(127,127,127,.35);background:rgba(127,127,127,.18);color:var(--tx,inherit);font:600 13px inherit}
.ph-g{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}.ph-t{display:flex;gap:9px;align-items:center;padding:10px;border-radius:14px;border:1px solid rgba(127,127,127,.25);min-width:0}.ph-t i{font-style:normal;font-size:22px}.ph-t span{min-width:0}.ph-t small{display:block;opacity:.65;font-size:11px}.ph-t b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;document.head.appendChild(st)}
