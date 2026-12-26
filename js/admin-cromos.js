/* ===== Admin · Cromos: cambiar foto, nombre o rareza de cualquier cromo =====
   Los cambios se guardan en config/cards y se aplican encima de la lista base (ALB) al cargar la app. */
(function(){
 if(typeof ALB==='undefined'||typeof ADM_TABS==='undefined')return;
 const CR=window.CR={ov:{},ts:0,orig:{},sel:'',q:'',d:null,busy:false,msg:'',loaded:false};
 const RK=Object.keys(ALB_RAR);
 ALB.forEach(c=>{CR.orig[c.id]={n:c.n,r:c.r,img:c.img}});
 if(!ADM_TABS.some(x=>x[0]==='crm'))ADM_TABS.push(['crm','🃏 Cromos']);
 const okImg=u=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u)||/^(https:\/\/|img\/)[^\s"'()<>]+$/.test(u);
 function apply(){
  ALB.forEach(c=>{const o=CR.orig[c.id];if(!o)return;c.n=o.n;c.r=o.r;c.img=o.img});
  Object.keys(CR.ov).forEach(id=>{const c=ALB.find(x=>x.id===id),v=CR.ov[id];if(!c||!v)return;
   if(v.n&&String(v.n).trim())c.n=String(v.n).trim().slice(0,40);
   if(v.r&&ALB_RAR[v.r])c.r=v.r;
   if(v.img&&okImg(v.img))c.img=v.img});
  try{_albFotoMap=null}catch(e){}}
 async function load(){try{const fm=FB.fm,d=await fm.getDoc(fm.doc(FB.db,'config','cards'));
   if(d.exists()){const x=d.data();CR.ov=JSON.parse(x.ov||'{}')||{};CR.ts=+x.ts||0}
   CR.loaded=true;apply();R()}catch(e){console.error('cromos',e)}}
 CR.load=load;
 if(typeof calSync==='function'){const _cs=calSync;calSync=async function(){const r=await _cs.apply(this,arguments);load();return r}}
 else setTimeout(load,1500);

 const orig=id=>CR.orig[id]||{};
 const thumb=c=>{const im=c.img||'img/cartas/'+c.id+'.jpg';return `<img src="${esc(im)}" alt="" loading="lazy" style="width:44px;height:44px;border-radius:10px;object-fit:cover;background:var(--bg2);flex:0 0 auto" onerror="this.style.visibility='hidden'">`};
 CR.pick=id=>{const c=ALB.find(x=>x.id===id);if(!c)return;CR.sel=id;CR.msg='';CR.d={n:c.n,r:c.r,img:c.img||'',up:false};R()};
 CR.close=()=>{CR.sel='';CR.d=null;CR.msg='';R()};
 CR.set=(k,v)=>{if(CR.d)CR.d[k]=v};
 CR.q_=v=>{CR.q=v;R()};
 CR.file=inp=>{const f=inp.files&&inp.files[0];if(!f||!CR.d)return;
  if(!/^image\//.test(f.type)){CR.msg='Ese archivo no es una imagen.';return R()}
  const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{const s=Math.min(im.width,im.height),cv=document.createElement('canvas');cv.width=cv.height=300;
   cv.getContext('2d').drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,300,300);URL.revokeObjectURL(u);
   CR.d.img=cv.toDataURL('image/jpeg',.82);CR.d.up=true;CR.msg='Foto lista (recortada a cuadrado). Toca Guardar.';R()};
  im.onerror=()=>{URL.revokeObjectURL(u);CR.msg='No se pudo leer la imagen.';R()};im.src=u};
 async function write(){const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','cards'),{ov:JSON.stringify(CR.ov),ts:Date.now(),by:(S.me&&S.me.uid)||null})}
 CR.save=async()=>{if(!isAdmin()||CR.busy||!CR.d)return;const id=CR.sel,o=orig(id),d=CR.d,n=String(d.n||'').trim();
  if(!n){CR.msg='El nombre no puede estar vacío.';return R()}
  const img=String(d.img||'').trim();if(img&&!okImg(img)){CR.msg='La foto debe ser una imagen subida o un link https.';return R()}
  const v={};if(n!==o.n)v.n=n;if(d.r!==o.r)v.r=d.r;if(img&&img!==(o.img||''))v.img=img;
  const prev=JSON.stringify(CR.ov);if(Object.keys(v).length)CR.ov[id]=v;else delete CR.ov[id];
  CR.busy=true;R();
  try{await write();apply();CR.msg='Guardado.';CR.sel='';CR.d=null}catch(e){CR.ov=JSON.parse(prev);CR.msg='No se pudo guardar: '+((e&&(e.code||e.message))||'error');console.error(e)}
  CR.busy=false;R()};
 CR.reset=async()=>{if(!isAdmin()||CR.busy||!CR.sel||!CR.ov[CR.sel])return;const prev=JSON.stringify(CR.ov);delete CR.ov[CR.sel];CR.busy=true;R();
  try{await write();apply();CR.msg='Cromo devuelto a su versión original.';CR.sel='';CR.d=null}catch(e){CR.ov=JSON.parse(prev);CR.msg='No se pudo guardar.'}
  CR.busy=false;R()};
 const IN='width:100%;margin:0 0 8px;padding:10px;border-radius:12px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit;box-sizing:border-box';
 window.cromosAdminV=function(){
  const q=String(CR.q||'').toLowerCase().trim(),nrm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),Q=nrm(q);
  const list=ALB.filter(c=>!Q||nrm(c.n).includes(Q)||nrm(c.id).includes(Q)||nrm(c.p).includes(Q));
  const ed=CR.sel&&CR.d?(()=>{const c=ALB.find(x=>x.id===CR.sel),d=CR.d,pv=d.img||('img/cartas/'+c.id+'.jpg');
   return `<div class="card" style="border:1px solid var(--ac)"><div class="row" style="gap:12px;align-items:center;margin-bottom:10px"><img src="${esc(pv)}" alt="" style="width:84px;height:84px;border-radius:14px;object-fit:cover;background:var(--bg2)" onerror="this.style.visibility='hidden'"><div style="min-width:0"><b>${esc(c.n)}</b><div class="mu" style="font-size:12px">${esc(c.p)} · id ${esc(c.id)}${CR.ov[c.id]?' · <span style="color:var(--ac)">editado</span>':''}</div></div></div>
    <div class="mu" style="margin:0 0 4px;font-size:12px">Nombre</div><input value="${esc(d.n)}" maxlength="40" oninput="CR.set('n',this.value)" style="${IN}">
    <div class="mu" style="margin:0 0 4px;font-size:12px">Rareza (cambia su valor de venta y su aparición en sobres)</div><select onchange="CR.set('r',this.value)" style="${IN}">${RK.map(k=>`<option value="${k}" ${d.r===k?'selected':''}>${esc(ALB_RAR[k][0])}</option>`).join('')}</select>
    <div class="mu" style="margin:0 0 4px;font-size:12px">Foto: sube una imagen (se recorta a cuadrado) o pega un link https</div><input type="file" accept="image/*" onchange="CR.file(this)" style="${IN}">
    <input placeholder="https://… (opcional)" value="${esc(d.up?'':(/^data:/.test(d.img)?'':d.img))}" oninput="CR.set('img',this.value);CR.set('up',false)" style="${IN}">
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" style="margin:0;flex:1" ${CR.busy?'disabled':''} onclick="CR.save()">${CR.busy?'Guardando…':'Guardar'}</button>${CR.ov[c.id]?`<button class="btn s" style="margin:0" ${CR.busy?'disabled':''} onclick="CR.reset()">Volver al original</button>`:''}<button class="btn s" style="margin:0" onclick="CR.close()">Cancelar</button></div></div>`})():'';
  return `<div class="sec"><span>Cromos</span></div><div class="mu" style="margin:0 0 8px">Cambia la foto, el nombre o la rareza de un cromo. Se aplica a todo el mundo al guardar. ${ALB.length} cromos${Object.keys(CR.ov).length?' · '+Object.keys(CR.ov).length+' editados':''}.</div>
   ${CR.msg?`<div class="card" style="padding:10px 12px;margin-bottom:8px">${esc(CR.msg)}</div>`:''}${ed}
   <input id="cr-q" placeholder="Buscar por nombre, país o id…" value="${esc(CR.q)}" oninput="CR.q=this.value;clearTimeout(CR._t);CR._t=setTimeout(()=>R(),250)" style="${IN}">
   ${list.slice(0,60).map(c=>`<div class="card" style="padding:8px 12px;margin-bottom:6px;cursor:pointer" onclick="CR.pick('${esc(c.id)}')"><div class="row" style="gap:10px;align-items:center">${thumb(c)}<div style="flex:1;min-width:0"><b>${esc(c.n)}</b>${CR.ov[c.id]?' <span style="color:var(--ac);font-size:11px">editado</span>':''}<div class="mu" style="font-size:12px">${esc(c.p)}</div></div><span style="font-size:12px;font-weight:800;color:${ALB_RAR[c.r]?ALB_RAR[c.r][1]:'inherit'}">${esc(ALB_RAR[c.r]?ALB_RAR[c.r][0]:c.r)}</span></div></div>`).join('')}${list.length>60?`<div class="mu" style="text-align:center">Mostrando 60 de ${list.length}. Afina la búsqueda.</div>`:''}${list.length?'':'<div class="mu" style="text-align:center">Sin resultados.</div>'}`};
})();
