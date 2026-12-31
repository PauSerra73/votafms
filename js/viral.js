/* VotaFMS · viralidad de la liga (0-100) y visitas por batalla. Para Modo CEO y Simulación rápida.
   Basado en FMS CEO: las visitas dependen de la fama de los dos MCs (aquí, la rareza de la carta), del hype (aquí, la viralidad de la liga) y del nivel (la media).
   La viralidad sube con medias altas, cartas de más rareza y variedad de estilos; repetir mucho un mismo estilo la penaliza. */
(function(){
 const FAMA={com:15,rar:35,esp:50,epi:65,leg:85,his:100};
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const fama=x=>x&&x.fm!=null?x.fm:(FAMA[x&&x.r]||15);
 const VBASE=2000,KEXP=2.7,MIN_OV=58,SPAN_OV=30,REP_N=4,REP_PEN=20;
 /* list: hasta 10 jugadores {ov,r,tp} (null = hueco vacío). Los huecos vacíos puntúan 0. */
 window.vlVir=function(list,N){N=N||10;const a=(list||[]).filter(Boolean),c={};
  a.forEach(x=>{c[x.tp||'-']=(c[x.tp||'-']||0)+1});
  const nst=Object.keys(c).length,rep=Object.entries(c).filter(([k,v])=>v>=REP_N).map(([k])=>k),
   niv=a.reduce((s,x)=>s+clamp((x.ov-MIN_OV)/SPAN_OV,0,1),0)/N*100,
   fam=a.reduce((s,x)=>s+fama(x),0)/N,
   va=a.length?clamp((nst-1)/6,0,1)*100:0,pen=rep.length?REP_PEN:0,
   v=Math.round(clamp(.4*niv+.3*fam+.3*va-pen,0,100));
  return {v,niv:Math.round(niv),fam:Math.round(fam),va:Math.round(va),nst,rep,pen,n:a.length,counts:c}};
 window.vlOfIds=ids=>vlVir((ids||[]).map(id=>{const c=id&&ALB.find(x=>x.id===id);return c?{ov:cardOvr(c),r:c.r,tp:cardTipo(c)}:null}));
 /* visitas de una batalla: a y b = jugadores, V = viralidad de la liga, o = {rep, up}, z = número gaussiano para la variación */
 window.vlViews=function(a,b,V,o,z){o=o||{};const sc=.55*(fama(a)+fama(b))/2+.30*V+.15*(a.ov+b.ov)/2,lvl=(a.ov+b.ov)/2,lf=clamp(.5+(lvl-64)/36,.5,1.1);
  let v=VBASE*Math.pow(10,clamp((sc-25)/70,0,1.25)*KEXP)*Math.exp((z||0)*.35)*lf;
  [a,b].forEach(x=>{if(x.tp==='Showman')v*=1.15});if(o.rep)v*=1.15;if(o.up)v*=1.25;return Math.max(1000,Math.round(v))};
 /* misiones de line up: viralidad siempre; tipos distintos y media solo con las 10 cartas */
 window.vlMissionTick=ids=>{try{const r=vlOfIds(ids);if(!r)return;msMax('maxvir',r.v);if(r.n>=10){msMax('maxtipos',r.nst);const cs=ids.map(id=>ALB.find(c=>c.id===id)).filter(Boolean);if(cs.length>=10)msMax('maxmedia',Math.round(cs.reduce((t,c)=>t+cardOvr(c),0)/cs.length))}}catch(_){}};
 window.fmtViews=n=>n>=1e6?(n/1e6).toLocaleString('es-ES',{maximumFractionDigits:1})+' M':n>=1e3?Math.round(n/1e3).toLocaleString('es-ES')+' K':String(n);
})();
