/* ===== Copia de seguridad automática de la votación en curso (30 min) =====
   Mientras votas se guarda sola en este dispositivo. Si se cierra la app o la pestaña, al volver a Inicio sale
   «Recupera tu votación donde la dejaste» y, si abres esa batalla, se retoma sola. Se borra al guardar el voto. */
let _drLast='';
function drAuto(){
 if(S.v!=='vote'||!S.me||!S.bt||S.editId||S.duelOn||!S.sc||!S.rounds||!S.firstSet)return;
 if(window.wcOn&&window.wcOn())return;
 if(typeof hasScores==='function'&&!hasScores())return;
 const k=drKeyNow();if(S.drDone===drId(k))return;
 const rec={k,l:S.lg,free:!!S.libre,temp:S.temp||'2026',a:S.bt.a,b:S.bt.b,j:S.bt.j||'',y:S.bt.y||null,sc:JSON.stringify(S.sc),rep:S.rep||null,hf:S.hf?1:0,dif:S.dif||null,first:S.first||0,fmt:S.fmt==='actual'?'actual':'antigua',ri:S.ri||0,pi:S.pi||0,ts:0};
 const j=JSON.stringify(rec);if(j===_drLast)return;_drLast=j;rec.ts=Date.now();
 const m=drMap();m[drId(k)]=rec;drStore(true)}
const _R_rec=R;R=function(){const r=_R_rec.apply(this,arguments);try{drAuto()}catch(e){}return r};
setInterval(()=>{try{drAuto()}catch(e){}},4000);
document.addEventListener('visibilitychange',()=>{try{drAuto()}catch(e){}});
window.addEventListener('pagehide',()=>{try{drAuto()}catch(e){}});
