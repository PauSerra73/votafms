/* VotaFMS · service worker. La versión viene en la URL de registro (sw.js?v=X): cada versión nueva usa una caché nueva y borra las viejas.
   - Solo guarda archivos de la propia web (HTML, JS, CSS, imágenes, iconos). Supabase, YouTube y fuentes pasan siempre por la red.
   - Páginas (navegación): primero red, y si no hay conexión, la última copia guardada.
   - Archivos con ?v=: primero caché (la URL cambia en cada versión, así que nunca están desfasados).
   - Resto de archivos propios (fotos, iconos): caché al instante y se refrescan en segundo plano. */
const V=new URL(self.location).searchParams.get('v')||'0';
const CACHE='votafms-'+V;
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
/* Al instalar guarda también los JS y CSS que enlaza index.html, para que la app abra aunque no haya conexión desde la primera visita */
const pre=async c=>{await c.addAll(CORE).catch(()=>{});try{const t=await (await fetch('index.html',{cache:'reload'})).text();const u=[...new Set([...t.matchAll(/(?:src|href)="((?:js|css|img)\/[^"]+)"/g)].map(m=>m[1]))];await Promise.all(u.map(x=>c.add(x).catch(()=>{})))}catch(e){}};
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(pre).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('votafms-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(u.origin!==self.location.origin)return;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const c=x.clone();caches.open(CACHE).then(k=>k.put('index.html',c))}return x}).catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));return}
 const net=()=>fetch(r).then(x=>{if(x&&x.ok&&x.type==='basic'){const c=x.clone();caches.open(CACHE).then(k=>k.put(r,c))}return x});
 const ver=u.searchParams.has('v');
 e.respondWith(caches.match(r).then(h=>h?(ver?h:(net().catch(()=>0),h)):net()))});
