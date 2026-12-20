
/* ===== World Cup: Jornada + Grupo en cada batalla, voto guardado claro, progreso, y arreglo del guardado/2 vs 2 ===== */
(function(){
 const st=document.createElement('style');
 st.textContent='.wcgt{display:flex;align-items:center;gap:8px;margin:12px 2px 6px}.wcgt b{font-size:11px;font-weight:900;letter-spacing:.4px;color:var(--ac);padding:3px 9px;border-radius:999px;background:color-mix(in srgb,var(--ac) 16%,transparent);border:1px solid color-mix(in srgb,var(--ac) 42%,transparent)}.wcgt span{font-size:12px;font-weight:700;color:var(--mu)}.wcgt i{margin-left:auto;font-style:normal;font-size:15px}';
 const st2=document.createElement('style');st2.textContent='.wcst{display:block;margin-top:10px;padding:14px}.wcst .h{display:flex;justify-content:space-between;align-items:center;gap:8px}.wcst .n{font-weight:900;font-size:17px}.wcst .pp{font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;background:color-mix(in srgb,var(--ac) 18%,transparent);color:var(--ac)}.wcst .d{margin:8px 0 12px;font-size:13px;color:var(--mu);line-height:1.5}.wcst .d b{color:var(--ac)}.wcst.ok{border-color:var(--ac)}';document.head.appendChild(st2);
document.head.appendChild(st);
 const wcOnNow=()=>!!(S.lg==='wc'&&S.wcf&&!S.libre);
 const jor=s=>{const m=String(s||'').match(/Jornada\s*(\d+)/i);return m?'Jornada '+m[1]:''};
 const grp=(a,b)=>{const A=window.wcInfo&&wcInfo(a),B=window.wcInfo&&wcInfo(b);return A&&(!B||A.g===B.g)?A.g:(B?B.g:'')};
 window.wcTag=v=>{const g=grp(v.a,v.b),j=jor(v.j);return [g?'Grupo '+g:'',j].filter(Boolean).join(' · ')};
 window.wcNm=v=>{const A=wcInfo(v.a),B=wcInfo(v.b);return (A?A.f+' ':'')+esc(v.a)+' vs '+esc(v.b)+(B?' '+B.f:'')};
 const pq=v=>{let P=0,Q=0;((v.wc&&v.wc.b)||[]).forEach((e,i)=>{if(e.w==='a')P+=i+1;else if(e.w==='b')Q+=i+1});return [P,Q]};
 window.wcPQ=v=>{if(!v.wc)return fmt(v.ta)+' – '+fmt(v.tb);const [P,Q]=pq(v);return P+' – '+Q};
 {const _bo=batOf;batOf=function(e,b){const r=_bo.apply(this,arguments);if(e&&e.i==='wc'){const g=grp(r.a,r.b),t=[g?'Grupo '+g:'',jLabel(e)].filter(Boolean).join(' · ');if(t)r.j=t}return r}}
 {const _lg=VIEW.lg;VIEW.lg=function(){const h=_lg.apply(this,arguments);if(S.lg!=='wc'||typeof h!=='string')return h;
   return h.replace(/<button class="bat" onclick="startBat\((\d+),(\d+)\)">/g,(m,ci,bi)=>{try{const e=CAL[+ci],x=batOf(e,e.b[+bi]),A=wcInfo(x.a),B=wcInfo(x.b),g=grp(x.a,x.b);if(!g)return m;return `<div class="wcgt"><b>GRUPO ${g}</b><span>${esc(jLabel(e))}</span><i>${A?A.f:''} ${B?B.f:''}</i></div>`+m}catch(_){return m}})}}
 {const _vd=VIEW.vd;VIEW.vd=function(){const v=S.viewList[S.vi];if(!v||v.l!=='wc'||!v.wc||!v.wc.b)return _vd.apply(this,arguments);
   const l=L.find(x=>x.i==='wc'),[a1,a2]=accentOf(l),A=wcInfo(v.a)||{f:'',cd:'A',n:v.a},B=wcInfo(v.b)||{f:'',cd:'B',n:v.b},[P,Q]=pq(v),o=outcomeOf(v),w=outcomeText(v,o);
   const nm=['1 vs 1','2 vs 2','3 vs 3'];
   const bl=v.wc.b.map((e,i)=>wcBC(nm[i],i+1,e,A,B,e.rw)).join('')+(v.wc.r?wcBC('Réplica',0,v.wc.r,A,B,v.wc.r.rw):'');
   const rp='';
   return `<div class="lgwrap vw wcv" style="--ac:${a1};--ac2:${a2};--lc:${l.c}"><button class="back" onclick="go('${S.vb==='perfil'?'perfil':'user'}')">${ico('back',18)} Volver</button>
 <div class="card wch"><div class="t"><div class="c"><i>${A.f}</i>${esc(v.a)}</div><div class="s">${P} – ${Q}</div><div class="c"><i>${B.f}</i>${esc(v.b)}</div></div><div class="mu" style="margin-top:8px">${esc(wcTag(v)||l.n)} · ${esc(v.date||'')}</div></div>
 <div class="win" style="margin-top:12px">${w}</div>
 <div class="fbl">${bl}${rp}</div>
 <div class="wcn" style="margin:10px 0 0">PTB del enfrentamiento: ${esc(v.a)} ${fmt(v.ta)} – ${fmt(v.tb)} ${esc(v.b)}</div>
 ${S.vb==='perfil'?`<div class="row" style="gap:8px;margin-top:12px"><button class="btn" style="margin:0" onclick="editMine()">Editar voto</button><button class="btn s" style="margin:0" onclick="deleteMine()">Borrar voto</button></div>`:'<div class="mu" style="text-align:center;margin-top:12px">Solo lectura: este voto no se puede modificar.</div>'}</div>`}}
 {const _se=startEdit;startEdit=function(v){if(v&&v.l==='wc'&&!v.free){S.lg='wc';S.libre=false;S.temp='2026';S.msgP='';start({a:v.a,b:v.b,j:v.j||'',y:v.y||null});return}return _se.apply(this,arguments)}}
 {const _mv=myVoteOf;myVoteOf=function(lg,x){const r=_mv.apply(this,arguments);return lg==='wc'&&r&&!r.wc?null:r}}
 {const _lp=lgProg;lgProg=function(l){if(!l||l.i!=='wc')return _lp.apply(this,arguments);let tot=0,done=0;const n0=new Date(),hoy=n0.getFullYear()+'-'+String(n0.getMonth()+1).padStart(2,'0')+'-'+String(n0.getDate()).padStart(2,'0');
   CAL.filter(e=>e.i==='wc'&&(e.k==='done'||!e.dt||e.dt<=hoy)).forEach(e=>(e.b||[]).forEach(b=>{tot++;try{if(myVoteOf('wc',batOf(e,b)))done++}catch(_){}}));return {tot,done}}}
 {const _fs=fmtSeg;fmtSeg=function(){return wcOnNow()?'':_fs.apply(this,arguments)}}
 {const _sf=setFmt;setFmt=function(){if(wcOnNow())return;return _sf.apply(this,arguments)}}
 {const _sv=saveVote;saveVote=function(){if(S.lg==='wc'&&S.bt&&!S.libre&&!S.duelOn&&S.wcf){if(S.wcf.ph==='fin')return wcSave();try{drToast('Falta terminar los 3 enfrentamientos (1 vs 1, 2 vs 2 y 3 vs 3) antes de guardar')}catch(e){}return}return _sv.apply(this,arguments)}}
 {const _pv=pushVote;pushVote=async function(v){if(v&&v.l==='wc'&&!v.free&&!v.wc){try{drToast('Ese voto estaba incompleto y no se guardó')}catch(e){}return}return _pv.apply(this,arguments)}}
 const PK=()=>'vfms_wcp_'+((S.me&&S.me.uid)||'x'),pkey=()=>S.bt?bkey({l:'wc',temp:'2026',a:S.bt.a,b:S.bt.b}):'';
 const pGet=()=>{try{return JSON.parse(localStorage.getItem(PK())||'{}')||{}}catch(e){return {}}};
 const pSave=()=>{try{const f=S.wcf;if(!f||!S.bt||S.editId)return;const m=pGet();m[pkey()]={ts:Date.now(),f:{fmt:f.fmt,hf:f.hf||0,k:f.k,res:f.res,first:f.first,tie:f.tie,om:f.om,ph:f.ph==='fin'?'fin':'hub',lu:f.ph==='fin'?f.lu:{a:[],b:[]}}};localStorage.setItem(PK(),JSON.stringify(m))}catch(e){}};
 ['wcNext','wcRep','wcRepEnd','wcDel'].forEach(n=>{const o=window[n];window[n]=function(){const r=o.apply(this,arguments);pSave();return r}});
 {const o=window.wcSave;window.wcSave=async function(){const k=pkey();await o.apply(this,arguments);if(S.last&&S.last.l==='wc'&&S.v==='res'){try{const m=pGet();delete m[k];localStorage.setItem(PK(),JSON.stringify(m))}catch(e){}}}}
 const adv=()=>{return;const f=S.wcf;if(!wcOnNow()||f.ph!=='vote'||S.ri<S.rounds.length)return;const ta=mainTot(0),tb=mainTot(1);if(ta===tb&&!f.tie[f.k])return;if(f.k===3)wcRepEnd();else wcNext()};
 {const _gs=goStep;goStep=function(){const r=_gs.apply(this,arguments);try{adv()}catch(e){}return r}}
 {const _wt=window.wcTie;window.wcTie=function(){const r=_wt.apply(this,arguments);try{adv()}catch(e){}return r}}
 {const _s=start;start=function(b){const r=_s.apply(this,arguments);try{if(S.lg==='wc'&&S.wcf&&S.editId){const ex=(S.myVotes||[]).find(x=>x.id===S.editId);if(ex&&ex.wc&&ex.wc.fm!=='actual')S.wcf.fmt='antigua';if(ex&&ex.wc&&ex.wc.fm==='actual'&&ex.wc.hf)S.wcf.hf=1}}catch(e){}try{if(S.lg==='wc'&&S.wcf&&!S.editId&&S.me&&b&&!b.libre&&S.wcf.k===0&&!S.wcf.res.length){const d=pGet()[pkey()];if(d&&Date.now()-d.ts<864e5&&d.f&&d.f.res&&d.f.res.some(Boolean)){Object.assign(S.wcf,d.f,{warn:0});R();try{drToast('Retomaste tu votación donde la dejaste ▶')}catch(e){}}}}catch(e){}return r}}
})();

 /* ===== Panel admin: Estadísticas + Taller de atuendos con IA (usa la IA de Firebase que ya tiene la página) ===== */

