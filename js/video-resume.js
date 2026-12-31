/* VotaFMS · el vídeo de YouTube se retoma donde lo dejaste.
   Guarda en este dispositivo el segundo actual de cada vídeo (escuchando al reproductor con la API de iframe)
   y, al volver a abrir la batalla, el reproductor arranca en ese punto. */
(function(){
 var KEY='vfms_vpos',MAXN=60,TTL=30*864e5,last=0,cache=null;
 function load(){if(cache)return cache;try{cache=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){cache={}}
  var now=Date.now();Object.keys(cache).forEach(function(k){if(!cache[k]||now-cache[k][1]>TTL)delete cache[k]});return cache}
 function save(){var c=load(),ks=Object.keys(c);
  if(ks.length>MAXN){ks.sort(function(a,b){return c[a][1]-c[b][1]}).slice(0,ks.length-MAXN).forEach(function(k){delete c[k]})}
  try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}}
 window.vposGet=function(id){var r=load()[id];return r?r[0]:0};
 window.vposSet=function(id,s){var c=load();if(s>=5)c[id]=[Math.floor(s),Date.now()];else delete c[id];save()};
 window.vposClear=function(){cache={};try{localStorage.removeItem(KEY)}catch(e){}};
 /* ytQ: si hay un punto guardado, el reproductor empieza ahí (sin pasarse del final marcado) */
 var q0=ytQ;
 ytQ=function(y,i){var q=q0(y,i);try{var o=ytTok(y)[i];if(!o)return q;var p=vposGet(o.id);
   if(p>=5&&(!o.e||p<o.e-3)&&p>(o.t||0)){q=q.replace(/([?&])start=\d+&?/,'$1').replace(/[?&]$/,'');q+=(q.indexOf('?')<0?'?':'&')+'start='+p}}catch(e){}return q};
 /* Escucha al reproductor: al cargar el iframe se le avisa de que estamos escuchando y manda su estado cada ~medio segundo */
 document.addEventListener('load',function(e){var f=e.target;
  if(f&&f.id==='vpf'&&f.tagName==='IFRAME'){try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(_){}}},true);
 window.addEventListener('message',function(e){
  if(!/(^|\.)youtube(-nocookie)?\.com$/.test((e.origin||'').replace(/^https?:\/\//,'')))return;
  var f=document.getElementById('vpf');if(!f||e.source!==f.contentWindow)return;
  var d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(_){return}}if(!d)return;
  var m=/embed\/([\w-]{11})/.exec(f.src||'');if(!m)return;var id=m[1];
  if(d.event==='onStateChange'&&d.info===0){vposSet(id,0);return}
  var i=d.info;if(d.event!=='infoDelivery'||!i||typeof i.currentTime!=='number')return;
  if(i.playerState===0){vposSet(id,0);return}
  var t=i.currentTime,du=i.duration||0;
  if(du&&t>du-8){vposSet(id,0);return}
  var now=Date.now();if(now-last<2500)return;last=now;vposSet(id,t)});
 /* al salir de la página se asegura el último punto conocido */
 window.addEventListener('pagehide',function(){save()});
})();
