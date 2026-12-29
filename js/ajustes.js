
/* Ajustes de la app: sin animaciones/brillos, límite de FPS y accesibilidad (se guardan en este dispositivo) */
(function(){
 var H=document.documentElement,D=document,KEY='vfms_cfg';
 var C={noAnim:false,lite:false,perf:'mid',big:false,hc:false,font:false,focus:false,sound:true,vol:70,haptic:true,xmas:true,mvol:35,abgm:true};
 try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');for(var k in C)if(k in o)C[k]=o[k]}catch(e){}
 if(!(o&&'perf' in o))C.perf=(o&&o.fps===30)?'lo':'mid';if(['hi','mid','lo'].indexOf(C.perf)<0)C.perf='mid';if(typeof C.vol!=='number'||C.vol<0||C.vol>100)C.vol=70;
 window.VCFG=C;
 function eff(){return C.noAnim?60:(C.perf==='lo'?30:60)}
 window.vcfgEff=eff;
 /* requestAnimationFrame limitado a los FPS elegidos (afecta a todo lo que se dibuja por JavaScript) */
 var raf0=window.requestAnimationFrame.bind(window),q=[],id=0,loop=0,due=0;
 function tick(t){loop=0;var f=eff();
  if(q.length&&(f>=60||t>=due-1)){var iv=1000/f;due=(t-due>iv)?t+iv:due+iv;var c=q;q=[];
   for(var i=0;i<c.length;i++){try{c[i].f(t)}catch(e){try{console.error(e)}catch(_){}}}}
  if(q.length&&!loop)loop=raf0(tick)}
 window.requestAnimationFrame=function(f){var i=++id;q.push({i:i,f:f});if(!loop)loop=raf0(tick);return i};
 window.cancelAnimationFrame=function(i){for(var j=0;j<q.length;j++)if(q[j].i===i){q.splice(j,1);break}};
 /* Animaciones CSS a menos de 60 FPS: se pausan y se avanzan a mano al ritmo elegido (siguen, pero menos fluidas) */
 var M=new WeakMap(),sv=0;
 function stepA(t){sv=0;
  return;
  var as;try{as=D.getAnimations()}catch(e){return}
  for(var i=0;i<as.length;i++){var a=as[i];
   if(a.timeline!==D.timeline)continue;
   var s=M.get(a);
   if(!s){var ps=a.playState;if(ps==='finished'||ps==='idle')continue;s={t:a.currentTime||0,l:t};M.set(a,s);try{a.pause()}catch(e){}continue}
   var d=t-s.l;if(d<=0)continue;s.l=t;s.t+=d*(a.playbackRate||1);
   try{var en=a.effect?a.effect.getComputedTiming().endTime:Infinity;
    if(isFinite(en)&&s.t>=en){M.delete(a);a.finish();continue}
    a.currentTime=s.t}catch(e){}}
  sv=window.requestAnimationFrame(stepA)}
 function resume(){if(!D.getAnimations)return;try{D.getAnimations().forEach(function(a){if(M.has(a)){M.delete(a);try{a.play()}catch(e){}}})}catch(e){}}
 /* Pausa las animaciones de lo que no se ve en pantalla (no se nota y quita mucha carga). Al volver a verse, siguen solas. */
 var OFF={io:null,mo:null,seen:null,tm:0},OSEL='.shi,.pl-card,.plv,.suitb,.frw,.ptt,.vrow,.ccard,.bat,.card';
 function offScan(){OFF.tm=0;if(!OFF.io)return;var n=D.querySelectorAll(OSEL);for(var i=0;i<n.length;i++){var e=n[i];if(!OFF.seen.has(e)){OFF.seen.add(e);OFF.io.observe(e)}}}
 function offOn(){if(OFF.io||!window.IntersectionObserver)return;OFF.seen=new WeakSet();
  OFF.io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)es[i].target.classList.toggle('vz-off',!es[i].isIntersecting)},{rootMargin:'160px 0px'});
  OFF.mo=new MutationObserver(function(){if(!OFF.tm)OFF.tm=setTimeout(offScan,250)});OFF.mo.observe(D.body,{childList:true,subtree:true});offScan()}
 function offOff(){if(!OFF.io)return;OFF.io.disconnect();OFF.mo.disconnect();OFF.io=OFF.mo=OFF.seen=null;clearTimeout(OFF.tm);OFF.tm=0;var n=D.querySelectorAll('.vz-off');for(var i=0;i<n.length;i++)n[i].classList.remove('vz-off')}
 function apply(){
  var T=function(c,v){H.classList.toggle(c,!!v)};
  T('noanim',C.noAnim);T('lite',C.lite&&!C.noAnim);T('perf-hi',C.perf==='hi');T('perf-mid',C.perf==='mid');T('perf-lo',C.perf==='lo');T('a-big',C.big);T('a-hc',C.hc);T('a-font',C.font);T('a-focus',C.focus);
  resume();
  if(!C.noAnim&&C.perf!=='hi'){if(D.body)offOn();else D.addEventListener('DOMContentLoaded',function(){if(!C.noAnim&&C.perf!=='hi')offOn()})}else offOff();
  try{D.dispatchEvent(new Event('vcfg'))}catch(e){}}
 window.vcfgSet=function(k,v){C[k]=v;try{localStorage.setItem(KEY,JSON.stringify(C))}catch(e){}apply();try{window.SFX.sync()}catch(e){}};
 D.addEventListener('visibilitychange',function(){H.classList.toggle('vhid',D.hidden)});
 apply();

 /* ===== Sonidos (sintetizados con Web Audio: no hay archivos que cargar) ===== */
 var AC=null,MG=null,LT={};
 function volv(){var v=(C.vol==null?70:C.vol)/100;return v*v*.9}
 function actx(){if(AC)return AC;var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
  try{AC=new A();var cp=AC.createDynamicsCompressor();MG=AC.createGain();MG.gain.value=volv();MG.connect(cp);cp.connect(AC.destination)}catch(e){AC=null}return AC}
 function unlock(){if(C.sound===false)return;var a=actx();if(a&&a.state==='suspended'){try{a.resume()}catch(e){}}}
 ['pointerdown','touchstart','keydown'].forEach(function(e){D.addEventListener(e,unlock,{capture:true,passive:true})});
 function ok(n,gap){if(C.sound===false||D.hidden)return false;var t=performance.now();if(LT[n]&&t-LT[n]<(gap||0))return false;LT[n]=t;var a=actx();if(!a)return false;if(a.state==='suspended'){try{a.resume()}catch(e){}}return true}
 function tone(f,t,d,ty,g,f2){var a=AC,o=a.createOscillator(),e=a.createGain(),t0=a.currentTime+Math.max(0,t);o.type=ty||'sine';o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+d);
  e.gain.setValueAtTime(.0001,t0);e.gain.exponentialRampToValueAtTime(g,t0+.008);e.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(e);e.connect(MG);o.start(t0);o.stop(t0+d+.03)}
 function buzz(p){if(C.haptic===false)return;try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
 function noiseB(t,d,g,fc){var a=AC,n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(var i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);var sr=a.createBufferSource();sr.buffer=b;var f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=fc;f.Q.value=.9;var e=a.createGain();e.gain.value=g;sr.connect(f);f.connect(e);e.connect(MG);sr.start(a.currentTime+t)}
 window.SFX={
  sync:function(){if(MG)MG.gain.value=volv()},
  tap:function(){if(!ok('tap',45))return;tone(560,0,.05,'triangle',.07,420)},
  toggle:function(on){if(!ok('tg',60))return;if(on){tone(660,0,.07,'sine',.12);tone(990,.06,.1,'sine',.1)}else{tone(520,0,.07,'sine',.1);tone(330,.06,.1,'sine',.08)}buzz(8)},
  vote:function(){if(!ok('vote',200))return;tone(110,0,.16,'sine',.35,55);tone(330,.05,.1,'triangle',.08);tone(523,.14,.14,'triangle',.12);tone(784,.24,.3,'sine',.13);buzz(18)},
  coin:function(){if(!ok('coin',150))return;tone(1319,0,.4,'sine',.16);tone(1976,.07,.5,'sine',.14);tone(2637,.07,.3,'triangle',.05);buzz(12)},
  hit:function(k){if(!ok('hit',30))return;var f=880*Math.pow(2,(k||0)*1);tone(f,0,.11,'triangle',.1);tone(f*1.5,0,.07,'sine',.05)},
  done:function(){if(!ok('done',200))return;[1047,1319,1568,2093].forEach(function(f,i){tone(f,i*.06,.35,'sine',.1)});tone(2093,.24,.6,'triangle',.05);buzz([15,40,25])},
  spend:function(){if(!ok('spend',200))return;tone(880,0,.08,'triangle',.12);tone(660,.07,.1,'triangle',.12);tone(440,.14,.2,'sine',.14);tone(1760,0,.05,'sine',.05);buzz(15)},
  ach:function(){if(!ok('ach',300))return;tone(880,0,.4,'sine',.14);tone(1319,.1,.6,'sine',.12);tone(1760,.2,.7,'sine',.07);buzz([20,40,20])},
  notif:function(){if(!ok('notif',500))return;tone(1175,0,.2,'sine',.14);tone(1568,.1,.3,'sine',.11);buzz(25)},
  error:function(){if(!ok('err',400))return;tone(220,0,.14,'sawtooth',.08,180);tone(165,.13,.2,'sawtooth',.08,130);buzz([40,40,40])},
  clap:function(){if(!ok('clap',600))return;for(var i=0;i<26;i++){noiseB(Math.random()*1.5+i*.02,.07,.55*(1-i/42),1400+Math.random()*1800)}buzz([20,30,20])},
  boo:function(){if(!ok('boo',600))return;tone(210,0,1,'sawtooth',.09,140);tone(216,0,1,'sawtooth',.07,146);tone(105,0,1,'sine',.1,70);buzz([60,40,60])},
  horn:function(){if(!ok('horn',600))return;[0,.55].forEach(function(d){tone(311,d,.45,'sawtooth',.11);tone(466,d,.45,'sawtooth',.09);tone(622,d,.45,'square',.05)});tone(311,1.1,.9,'sawtooth',.12);tone(466,1.1,.9,'sawtooth',.1);tone(622,1.1,.9,'square',.05);buzz([80,40,120])},
  spray:function(){if(!ok('spray',600))return;for(var i=0;i<18;i++){noiseB(i*.04,.07,.3,4200+Math.random()*2600)}tone(210,.78,.2,'sine',.09,110);buzz([12,20,12])},
  pop:function(){if(!ok('pop',300))return;noiseB(0,.12,.8,900);tone(520,0,.1,'triangle',.12,900);noiseB(.06,.25,.35,3000);tone(1568,.1,.15,'sine',.07);tone(2093,.16,.22,'sine',.06);buzz([15,30,15])},
  sparkle:function(){if(!ok('sparkle',300))return;[1760,2349,2637,3136,2794].forEach(function(f,i){tone(f,i*.07,.28,'sine',.06)});tone(3520,.32,.45,'triangle',.04);buzz(12)}
 };
 /* Sonido suave al tocar botones y tarjetas */
 D.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var b=t.closest('button,a[href],[role="button"],.cell,.lt2,.shi,.card[onclick],.bat[onclick]');if(!b||b.disabled||b.closest('.sw,.cfgr'))return;window.SFX.tap()},true);
})();

/* ===== Rendimiento: pausa las animaciones infinitas de lo que no está en pantalla ===== */
(function(){
 if(!('IntersectionObserver' in window))return;
 var SEL='.lt2,.btn,.hero,.shbal,.coin,svg[class*="stk"]',io=null,tm=0;
 function cb(es){for(var i=0;i<es.length;i++){var e=es[i];e.target.classList.toggle('voff',!e.isIntersecting)}}
 function scan(){tm=0;try{if(io)io.disconnect();io=new IntersectionObserver(cb,{rootMargin:'120px 0px'});
  var a=document.querySelectorAll('#app '+SEL.split(',').join(',#app '));for(var i=0;i<a.length;i++)io.observe(a[i])}catch(e){}}
 function later(){if(tm)return;tm=setTimeout(function(){if(window.requestIdleCallback)requestIdleCallback(scan,{timeout:600});else scan()},250)}
 var _R=window.R;
 document.addEventListener('DOMContentLoaded',later);
 window.__perfScan=later;
})();
