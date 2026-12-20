
/* Diagnóstico: si la página se queda en negro, muestra el error real en pantalla para poder arreglarlo */
(function(){var E=[];window.__verr=E;function add(m){try{E.push(String(m).slice(0,300))}catch(e){}}
window.addEventListener('error',function(e){add((e.message||'Error')+(e.filename?' · '+String(e.filename).split('/').pop()+':'+e.lineno+':'+e.colno:''))});
window.addEventListener('unhandledrejection',function(e){var r=e.reason;add('Promesa: '+((r&&(r.message||r.code))||r))});
function show(){var a=document.getElementById('app');if(a&&(a.innerText||'').replace(/\s/g,'').length>15)return;if(document.getElementById('vdiag'))return;
var d=document.createElement('div');d.id='vdiag';d.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#0b0b0b;color:#fff;padding:20px;font:14px/1.45 system-ui,sans-serif;overflow:auto';
var t=(E.length?E.join('\n'):'Sin errores de JavaScript registrados (puede ser un problema de conexión o de caché).')+'\n\n'+navigator.userAgent;
d.innerHTML='<h2 style="margin:0 0 8px">VotaFMS no pudo cargar</h2><p style="margin:0 0 12px;color:#bbb">Toca «Reintentar». Si sigue igual, toca «Copiar error» y mándaselo al desarrollador.</p><pre id="vdt" style="white-space:pre-wrap;background:#1a1a1a;border-radius:10px;padding:12px;font-size:12px"></pre><button id="vdr" style="padding:12px 18px;border:0;border-radius:12px;background:#22c55e;font-weight:800;margin:6px 8px 0 0">Reintentar</button><button id="vdc" style="padding:12px 18px;border:0;border-radius:12px;background:#333;color:#fff;font-weight:800;margin-top:6px">Copiar error</button>';
document.body.appendChild(d);document.getElementById('vdt').textContent=t;
document.getElementById('vdr').onclick=function(){var p=[];try{if(window.caches)p.push(caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x)}))}))}catch(e){}try{if(navigator.serviceWorker)p.push(navigator.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(x){return x.unregister()}))}))}catch(e){}Promise.all(p).catch(function(){}).then(function(){location.reload()})};
document.getElementById('vdc').onclick=function(){try{navigator.clipboard.writeText(t);this.textContent='Copiado ✓'}catch(e){}}}
window.addEventListener('load',function(){setTimeout(show,7000);setTimeout(show,15000)})})();
