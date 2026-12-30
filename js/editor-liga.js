/* ===== Ediciones sobre los datos (0.19.7 → 0.20.1) =====
   Capa que aplica lo que edita el «Editor de jornadas» (js/editor-jornadas.js):
   - ED.names: alias de nombres de MC por liga (valen para todas las temporadas, votos y vídeos).
   - ED.jor: jornadas de temporadas pasadas editadas (fecha, ciudad y batallas completas, con su exhibición).
   - ED.res: resultados reales de temporadas pasadas (puntos + PTB) por encima de SCORES_ES.
   - ED.ex: exhibiciones sueltas (0.19.7, jornadas sin editar).
   Las ediciones de 2026 viven en el calendario (config/calendar) y el resto en config/edits. */
(function(){
 if(typeof lgv!=='function'||typeof ED==='undefined')return;
 const ED_O={};
 const rn=lg=>n=>edRen(lg,n);
 function edApply(){try{
  Object.keys(ED.jor||{}).forEach(k=>{const [lg,t,ji]=k.split('|'),j=(SEASON_JOR[lg+'|'+t]||[])[+ji],o=ED.jor[k];if(!j||!o)return;
   if(o.fecha!=null)j.fecha=o.fecha;if(o.ciudad!=null)j.ciudad=o.ciudad;if(Array.isArray(o.b))j.b=o.b.map(x=>x.slice())});
  const lgs=Object.keys(ED.names).filter(k=>Object.keys(ED.names[k]||{}).length);
  lgs.forEach(lg=>{const f=rn(lg);
   Object.keys(SEASON_JOR).filter(k=>k.split('|')[0]===lg).forEach(k=>SEASON_JOR[k].forEach(j=>(j.b||[]).forEach(b=>{b[0]=f(b[0]);b[1]=f(b[1])})));
   [LINEUP,LINEUP19,LINEUP20,LINEUP21,LINEUP24,LINEUP25].forEach(o=>{if(o&&Array.isArray(o[lg]))o[lg]=o[lg].map(f)});
   [LINEUP17,LINEUP18es,LINEUP18ar].forEach((arr,i)=>{const w=i<2?'es':'ar';if(w===lg&&Array.isArray(arr))arr.splice(0,arr.length,...arr.map(f))});
   if(typeof GRP23!=='undefined'&&GRP23[lg]){['A','B'].forEach(g=>{if(Array.isArray(GRP23[lg][g]))GRP23[lg][g]=GRP23[lg][g].map(f)})}
   CAL.forEach(e=>{if(e.i!==lg)return;if(Array.isArray(e.lu))e.lu=e.lu.map(f);
    (e.b||[]).forEach((b,j)=>{if(typeof b==='string'){const p=b.split(/ vs /i);if(p.length===2){const x=f(p[0].trim()),y=f(p[1].trim());e.b[j]=x+' vs '+y}}
     else if(b&&typeof b==='object'){b.a=f(b.a);b.b=f(b.b);if(b.xa)b.xa=f(b.xa);if(b.xb)b.xb=f(b.xb)}})})});
  Object.keys(ED.ex||{}).forEach(k=>{if(ED.jor&&ED.jor[k.split('|').slice(0,3).join('|')])return;const [lg,t,ji,bi]=k.split('|'),J=SEASON_JOR[lg+'|'+t],b=J&&J[+ji]&&J[+ji].b[+bi];if(!b)return;
   if(!(k in ED_O))ED_O[k]=b[2];b[2]=ED.ex[k]?true:(ED_O[k]===true?false:ED_O[k])});
 }catch(e){console.error('edApply',e)}}
 window.edApply=edApply;
 /* 0.20.1: los marcadores del jurado (sa/sb) desaparecen; el resultado real son puntos (qa/qb) + PTB (pa/pb). Convierte lo que haya guardado con el formato anterior */
 window.calMig=()=>{let n=0;CAL.forEach(e=>(e.b||[]).forEach(b=>{if(!b||typeof b!=='object'||!('sa' in b||'sb' in b||'rp' in b))return;
   if(b.qa==null&&b.sa!=null&&b.sb!=null&&b.sa!==b.sb){const rep=b.rp||(b.pa==null&&Math.abs(b.sa-b.sb)<3);b.qa=b.sa>b.sb?(rep?2:3):(rep?1:0);b.qb=3-b.qa}
   delete b.sa;delete b.sb;delete b.rp;n++}));return n};

 /* ---------- Persistencia ---------- */
 B.loadEdits=async()=>{const fm=FB.fm,d=await fm.getDoc(fm.doc(FB.db,'config','edits'));return d.exists()&&d.data().ed?JSON.parse(d.data().ed):null};
 B.saveEdits=async()=>{const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','edits'),{ed:JSON.stringify(ED),ts:Date.now(),by:S.me.uid})};
 window.edSync=async()=>{try{const o=await B.loadEdits();if(o){ED.names=o.names||{};ED.ex=o.ex||{};ED.jor=o.jor||{};ED.res=o.res||{};edApply();R()}}catch(e){}};
 const _cs=window.calSync;
 window.calSync=async function(){const r=await _cs.apply(this,arguments);calMig();edApply();try{R()}catch(e){}return r};

 /* Los vídeos ya guardados con el nombre antiguo siguen saliendo con el nombre nuevo */
 const edLinks=o=>{try{Object.keys(ED.names).forEach(lg=>{const m=ED.names[lg];if(!m||!Object.keys(m).length)return;
  Object.keys(o).forEach(k=>{const p=k.split('|');if(!(p[1]===lg||(p[0]==='2017'&&lg==='es')))return;let ch=false;
   const q=p.map((x,i)=>{if(i<(p[0]==='2017'?1:2))return x;const r=m[nrm(x)];if(r&&r[0]!==x){ch=true;return r[0]}return x});
   if(ch){const k2=q.join('|');if(!(k2 in o))o[k2]=o[k]}})})}catch(e){}return o};
 window.edLinks=edLinks;
 const _gl=B.getLinks;B.getLinks=async function(){return edLinks(await _gl.apply(this,arguments))};


 const clearCaches=()=>{try{[_KC,_LC].forEach(c=>Object.keys(c).forEach(k=>delete c[k]))}catch(e){}};
 window.edClear=clearCaches;
 window.edAddName=function(lg,old,nw){const m=ED.names[lg]=ED.names[lg]||{};
  Object.keys(m).forEach(k=>{if(nrm(m[k][0])===nrm(old))m[k][0]=nw});
  if(m[nrm(old)])m[nrm(old)][0]=nw;else m[nrm(old)]=[nw,old]};
 window.edOrig=ED_O;
 window.edSync();
})();
