/* ===== Admin · Cromos: cambiar foto, nombre o rareza de cualquier cromo =====
   Los cambios se guardan en config/cards y se aplican encima de la lista base (ALB) al cargar la app. */
(function(){
 if(typeof ALB==='undefined'||typeof ADM_TABS==='undefined')return;
 const CR=window.CR={sv:null,mf:null,mfd:null,fd:[],fq:'',tw:null,ov:{},add:[],nw:null,ts:0,orig:{},sel:'',q:'',d:null,busy:false,msg:'',loaded:false};
 const RK=Object.keys(ALB_RAR),ALB_PAISES=Object.keys(ALB_PAIS).filter(k=>k!=='Internacional'),setP=(c,k)=>{c.p0=k;c.p=ALB_MAINP.includes(k)?k:'Internacional'};
 ALB.forEach(c=>{CR.orig[c.id]={n:c.n,r:c.r,img:c.img,p0:c.p0||c.p}});
 if(!ADM_TABS.some(x=>x[0]==='crm'))ADM_TABS.push(['crm','🃏 Cromos']);
 const okImg=u=>/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u)||/^(https:\/\/|img\/)[^\s"'()<>]+$/.test(u);
 const POS0=[50,18,1],posOk=p=>Array.isArray(p)&&p.length===3&&p.every(x=>isFinite(+x))&&+p[0]>=0&&+p[0]<=100&&+p[1]>=0&&+p[1]<=100&&+p[2]>=1&&+p[2]<=4,posDef=p=>!posOk(p)||(+p[0]===50&&+p[1]===18&&+p[2]===1);
 function apply(){
  try{setTipoCfg(CR.tw);setStyleRules(CR.sv);setFormatRules(CR.mf)}catch(e){}
  for(let i=ALB.length-1;i>=0;i--)if(!CR.orig[ALB[i].id])ALB.splice(i,1);
  ALB.forEach(c=>{const o=CR.orig[c.id];if(!o)return;c.n=o.n;c.r=o.r;c.img=o.img;setP(c,o.p0);delete c.pos;delete c.st;delete c.tp});
  Object.keys(CR.ov).forEach(id=>{const c=ALB.find(x=>x.id===id),v=CR.ov[id];if(!c||!v)return;
   if(v.n&&String(v.n).trim())c.n=String(v.n).trim().slice(0,40);
   if(v.r&&ALB_RAR[v.r])c.r=v.r;
   if(v.img&&okImg(v.img))c.img=v.img;
   if(v.p0&&ALB_PAISES.includes(v.p0))setP(c,v.p0);
   if(stOk(v.st))c.st=v.st.map(Number);if(v.tp==='Punchilner')v.tp='Punchliner';if(TIPOS_ALL.includes(v.tp))c.tp=v.tp;
   if(posOk(v.pos))c.pos=v.pos.map(Number)});
  CR.add.forEach(a=>{if(!a||!a.id||ALB.some(x=>x.id===a.id)||!ALB_RAR[a.r])return;const nc={id:a.id,n:String(a.n||'').slice(0,40),r:a.r,p:'Internacional',img:okImg(a.img||'')?a.img:'',...(posOk(a.pos)?{pos:a.pos.map(Number)}:{})};if(stOk(a.st))nc.st=a.st.map(Number);if(TIPOS_ALL.includes(a.tp))nc.tp=a.tp;setP(nc,ALB_PAISES.includes(a.p)?a.p:'Internacional');ALB.push(nc)});
  ALB.sort(albByName);ALBP.length=0;ALB.filter(c=>!c.x).forEach(c=>ALBP.push(c));
  try{_albFotoMap=null}catch(e){}}
 async function load(){try{const fm=FB.fm,d=await fm.getDoc(fm.doc(FB.db,'config','cards'));
   if(d.exists()){const x=d.data();CR.ov=JSON.parse(x.ov||'{}')||{};CR.add=JSON.parse(x.add||'[]')||[];CR.ts=+x.ts||0;try{CR.fd=JSON.parse(x.fd||'[]')||[]}catch(e){CR.fd=[]}try{CR.sv=x.sv&&x.sv!=='null'?JSON.parse(x.sv):null}catch(e){CR.sv=null}try{CR.tw=x.tw&&x.tw!=='null'?JSON.parse(x.tw):null}catch(e){CR.tw=null}try{CR.mf=x.mf&&x.mf!=='null'?JSON.parse(x.mf):null}catch(e){CR.mf=null}}
   CR.twd=null;CR.svd=null;CR.mfd=null;CR.loaded=true;apply();R()}catch(e){console.error('cromos',e)}}
 CR.load=load;
 if(typeof albFix==='function'){const _af=albFix;albFix=function(){if(!CR.loaded)return;return _af.apply(this,arguments)}}
 if(typeof calSync==='function'){const _cs=calSync;calSync=async function(){const r=await _cs.apply(this,arguments);load();return r}}
 else setTimeout(load,1500);

 const orig=id=>CR.orig[id]||{};
 const thumb=c=>{const im=c.img||'img/cartas/'+c.id+'.jpg';return `<img src="${esc(im)}" alt="" loading="lazy" style="width:44px;height:44px;border-radius:10px;object-fit:cover;background:var(--bg2);flex:0 0 auto" onerror="this.style.visibility='hidden'">`};
 CR.pick=id=>{const c=ALB.find(x=>x.id===id);if(!c)return;CR.sel=id;CR.msg='';CR.nw=null;CR.d={n:c.n,r:c.r,p:c.p0||c.p,st:stOk(c.st)?c.st.map(Number):null,tp:TIPOS_ALL.includes(c.tp)?c.tp:'',img:c.img||'',up:false,pos:posOk(c.pos)?c.pos.map(Number):POS0.slice()};R()};
 CR.close=()=>{CR.sel='';CR.d=null;CR.msg='';R()};
 CR.set=(k,v)=>{if(CR.d)CR.d[k]=v};
 CR.q_=v=>{CR.q=v;R()};
 CR.file=(inp,t)=>{const D=t==='nw'?CR.nw:CR.d,f=inp.files&&inp.files[0];if(!f||!D)return;
  if(!/^image\//.test(f.type)){CR.msg='Ese archivo no es una imagen.';return R()}
  const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{const k=Math.min(1,640/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
   cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);
   D.img=cv.toDataURL('image/jpeg',.82);D.up=true;D.pos=POS0.slice();CR.msg='Foto lista. Ajusta el encuadre con los controles y toca Guardar.';R()};
  im.onerror=()=>{URL.revokeObjectURL(u);CR.msg='No se pudo leer la imagen.';R()};im.src=u};
 async function write(){const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','cards'),{ov:JSON.stringify(CR.ov),add:JSON.stringify(CR.add),tw:JSON.stringify(CR.tw||null),fd:JSON.stringify(CR.fd||[]),sv:JSON.stringify(CR.sv===null||CR.sv===undefined?null:CR.sv),mf:JSON.stringify(CR.mf===null||CR.mf===undefined?null:CR.mf),ts:Date.now(),by:(S.me&&S.me.uid)||null})}
 CR.save=async()=>{if(!isAdmin()||CR.busy||!CR.d)return;const id=CR.sel,o=orig(id),d=CR.d,n=String(d.n||'').trim();
  if(!n){CR.msg='El nombre no puede estar vacío.';return R()}
  const img=String(d.img||'').trim();if(img&&!okImg(img)){CR.msg='La foto debe ser una imagen subida o un link https.';return R()}
  if(!CR.orig[id]){const k=CR.add.findIndex(a=>a.id===id);if(k<0)return;const pa=JSON.stringify(CR.add);CR.add[k]={id,n,r:d.r,p:d.p,img,...(stOk(d.st)?{st:d.st.map(Number)}:{}),...(TIPOS_ALL.includes(d.tp)?{tp:d.tp}:{}),...(posDef(d.pos)?{}:{pos:d.pos.map(Number)})};CR.busy=true;R();
   try{await write();apply();CR.msg='Guardado.';CR.sel='';CR.d=null}catch(e){CR.add=JSON.parse(pa);CR.msg='No se pudo guardar: '+((e&&(e.code||e.message))||'error')}
   CR.busy=false;return R()}
  const v={};if(n!==o.n)v.n=n;if(d.r!==o.r)v.r=d.r;if(img&&img!==(o.img||''))v.img=img;if(!posDef(d.pos))v.pos=d.pos.map(Number);if(ALB_PAISES.includes(d.p)&&d.p!==o.p0)v.p0=d.p;if(stOk(d.st))v.st=d.st.map(Number);if(TIPOS_ALL.includes(d.tp))v.tp=d.tp;
  const prev=JSON.stringify(CR.ov);if(Object.keys(v).length)CR.ov[id]=v;else delete CR.ov[id];
  CR.busy=true;R();
  try{await write();apply();CR.msg='Guardado.';CR.sel='';CR.d=null}catch(e){CR.ov=JSON.parse(prev);CR.msg='No se pudo guardar: '+((e&&(e.code||e.message))||'error');console.error(e)}
  CR.busy=false;R()};
 CR.reset=async()=>{if(!isAdmin()||CR.busy||!CR.sel||!CR.ov[CR.sel])return;const prev=JSON.stringify(CR.ov);delete CR.ov[CR.sel];CR.busy=true;R();
  try{await write();apply();CR.msg='Cromo devuelto a su versión original.';CR.sel='';CR.d=null}catch(e){CR.ov=JSON.parse(prev);CR.msg='No se pudo guardar.'}
  CR.busy=false;R()};
 CR.nuevo=()=>{CR.sel='';CR.d=null;CR.msg='';CR.nw={n:'',p:ALB_PAISES[0],r:'com',img:'',up:false,pos:POS0.slice()};R()};
 CR.nwSet=(k,v)=>{if(CR.nw)CR.nw[k]=v;if(k==='r'||k==='p'||k==='img'||k==='n')CR.pvUp()};
 CR.pvUp=()=>{const e=document.getElementById('cr-pv');if(e&&CR.nw)e.innerHTML=pvH()};
 CR.nwClose=()=>{CR.nw=null;CR.msg='';R()};
 const slug=n=>String(n).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'');
 CR.crear=async()=>{if(!isAdmin()||CR.busy||!CR.nw)return;const d=CR.nw,n=String(d.n||'').trim(),img=String(d.img||'').trim();
  if(!n){CR.msg='Pon el aka del MC.';return R()}
  if(img&&!okImg(img)){CR.msg='La foto debe ser una imagen subida o un link https.';return R()}
  let id=slug(n)||'cromo',k=id,i=2;while(ALB.some(c=>c.id===k)||CR.add.some(c=>c.id===k))k=id+(i++);id=k;
  const pa=JSON.stringify(CR.add);CR.add.push({id,n:n.slice(0,40),r:d.r,p:d.p,img,...(TIPOS_ALL.includes(d.tp)?{tp:d.tp}:{}),...(posDef(d.pos)?{}:{pos:d.pos.map(Number)})});CR.busy=true;R();
  try{await write();apply();CR.msg='Cromo «'+n+'» creado (id '+id+'). Ya está en el álbum y en los sobres.';CR.nw=null}catch(e){CR.add=JSON.parse(pa);CR.msg='No se pudo crear: '+((e&&(e.code||e.message))||'error')}
  CR.busy=false;R()};
 const pvC=(d,c)=>({...(c||{id:'nuevo'}),n:d.n||(c&&c.n)||'Aka',r:d.r,p0:d.p||(c&&(c.p0||c.p)),p:ALB_MAINP.includes(d.p)?d.p:'Internacional',img:okImg(d.img||'')?d.img:'',pos:posOk(d.pos)?d.pos:POS0,st:stOk(d.st)?d.st:undefined,tp:TIPOS_ALL.includes(d.tp)?d.tp:undefined});
 const pvH=()=>{const d=CR.nw||{};try{return albCard(pvC(d),1,{})}catch(e){return ''}};
 const pvD=()=>{const c=ALB.find(x=>x.id===CR.sel);try{return albCard(pvC(CR.d,c),1,{})}catch(e){return ''}};
 const posUI=k=>{const d=k==='nw'?CR.nw:CR.d,p=posOk(d.pos)?d.pos:POS0,sl=(i,l,mn,mx,st)=>`<label>${l}: <b id="crv${i}">${(+p[i]).toFixed(i===2?2:0)}</b></label><input type="range" min="${mn}" max="${mx}" step="${st}" value="${p[i]}" oninput="CR.posSet('${k}',${i},this.value)">`;
  return `<div class="crs">${sl(0,'← Horizontal →',0,100,1)}${sl(1,'↑ Vertical ↓',0,100,1)}${sl(2,'Zoom',1,3,.05)}<button class="btn s sm" style="margin:0" onclick="CR.posReset('${k}')">Centrar</button><div class="mu" style="font-size:11.5px;margin-top:6px">También puedes arrastrar la foto en la carta.</div></div>`};
 const TWN={flow:'Flow',ing:'Ingenio',ski:'Skills',sho:'Show',con:'Contenido',pun:'Punchline'};
 const twD=()=>CR.twd||(CR.twd=getTipoCfg());
 const twCnt=()=>{const m={};ALBP.forEach(c=>{const t=cardTipo(c);m[t]=(m[t]||0)+1});return TIPOS_ALL.map(t=>t+': '+(m[t]||0)).join(' · ')};
 /* ---------- Futuros cromos: MCs que aún no están en el álbum ---------- */
 const nrmF=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const fuAll=()=>{const have=new Set(ALB.map(c=>nrmF(c.n)));return (window.FUTUROS||[]).map((x,i)=>({i,n:x[0],p:x[1],st:x[2],k:nrmF(x[0])})).filter(x=>!have.has(x.k))};
 const fuTipo=x=>{const t=window.TIPOS_BASE_MAP&&TIPOS_BASE_MAP[x.st];return t&&TIPOS_ALL.includes(t)?t:''};
 const fuRows=()=>{const q=nrmF(CR.fq||''),dis=new Set(CR.fd||[]),all=fuAll(),vis=all.filter(x=>!dis.has(x.k)),hid=all.filter(x=>dis.has(x.k)),src=CR.fuDis?hid:vis,l=src.filter(x=>!q||x.k.includes(q)||nrmF(x.p).includes(q));
  return {vis,hid,l,html:l.slice(0,40).map(x=>`<div class="row" style="gap:8px;align-items:center;padding:6px 0;border-top:1px solid rgba(255,255,255,.08)"><div style="flex:1;min-width:0"><b>${esc(x.n)}</b><div class="mu" style="font-size:11.5px">${albFlag(x.p)} ${esc(x.p)}${fuTipo(x)?' · '+esc(fuTipo(x)):''}</div></div>${CR.fuDis?`<button class="btn s sm" style="margin:0" onclick="CR.fuBack('${x.k}')">Recuperar</button>`:`<button class="btn sm" style="margin:0;width:auto" onclick="CR.fuInt(${x.i})">Integrar</button><button class="btn s sm" style="margin:0" onclick="CR.fuDel('${x.k}')">Descartar</button>`}</div>`).join('')+(l.length>40?`<div class="mu" style="text-align:center;font-size:12px">Mostrando 40 de ${l.length}. Usa el buscador.</div>`:'')||'<div class="mu" style="font-size:12px">Nada por aquí.</div>'}};
 const fuUI=()=>{const r=fuRows();return `<details class="card" style="margin-bottom:8px" ${CR.fuOpen?'open':''}><summary style="cursor:pointer;font-weight:800" onclick="CR.fuOpen=!this.parentNode.open">📁 Futuros cromos (<span id="fucnt">${r.vis.length}</span>)</summary><div class="mu" style="margin:8px 0;font-size:12px">MCs reales que aún no están en tu juego (nombre, país y tipo orientativo; sin fotos). <b>Integrar</b> abre el formulario de cromo nuevo con sus datos para que pongas la foto y la rareza; <b>Descartar</b> lo oculta.</div><input placeholder="Buscar MC o país…" value="${esc(CR.fq||'')}" oninput="CR.fuQ(this.value)" style="${IN}"><div id="fulist">${r.html}</div><button class="btn s sm" style="margin:8px 0 0" onclick="CR.fuDis=!CR.fuDis;R()">${CR.fuDis?'← Volver a los futuros':'Ver descartados ('+r.hid.length+')'}</button></details>`};
 CR.fuQ=v=>{CR.fq=v;const e=document.getElementById('fulist');if(e)e.innerHTML=fuRows().html};
 CR.fuInt=i=>{const x=(window.FUTUROS||[])[i];if(!x)return;CR.sel='';CR.d=null;CR.msg='«'+x[0]+'» listo para integrar: elige la rareza, sube su foto y pulsa «Crear cromo».';CR.nw={n:x[0],p:ALB_PAISES.includes(x[1])?x[1]:'Internacional',r:'com',img:'',up:false,pos:POS0.slice(),tp:fuTipo({st:x[2]})};CR.fuOpen=false;R();setTimeout(()=>{const e=document.getElementById('cr-n');if(e)e.scrollIntoView({block:'center'})},60)};
 CR.fuDel=async k=>{if(!isAdmin()||CR.busy)return;const prev=CR.fd||[];CR.fd=prev.concat([k]);CR.fuOpen=true;CR.busy=true;try{await write()}catch(e){CR.fd=prev;CR.msg='No se pudo descartar.'}CR.busy=false;R()};
 CR.fuBack=async k=>{if(!isAdmin()||CR.busy)return;const prev=CR.fd||[];CR.fd=prev.filter(x=>x!==k);CR.fuOpen=true;CR.busy=true;try{await write()}catch(e){CR.fd=prev;CR.msg='No se pudo recuperar.'}CR.busy=false;R()};
 /* ---------- Ventajas de estilo: tabla de todas las combinaciones (fila gana a columna si es positivo) ---------- */
 const svD=()=>CR.svd||(CR.svd=getStyleRules());
 const SV_PT=2;
 const svNet=(d,a,b)=>d.reduce((s,r)=>s+(r[0]===a&&r[1]===b?r[2]:r[0]===b&&r[1]===a?-r[2]:0),0);
 const svUI=()=>{const d=svD(),T=TIPOS_ALL;return `<details class="card" style="margin-bottom:8px" ${CR.svOpen?'open':''}><summary style="cursor:pointer;font-weight:800" onclick="CR.svOpen=!this.parentNode.open">⚔️ Ventajas de estilo (${d.length})</summary><div class="mu" style="margin:8px 0;font-size:12px">Marca ✔ cuando la <b>fila</b> gana a la <b>columna</b> (la casilla opuesta se marca sola con ✘). Toca de nuevo para quitarla. Cada tipo puede tener como máximo ${SV_MAX} ventajas y ${SV_MAX} desventajas. Se aplican si el simulador tiene activada la «Ventaja de estilo».</div>${CR.svMsg?`<div class="err" style="margin:6px 0;font-size:12px">${esc(CR.svMsg)}</div>`:''}<div style="overflow-x:auto"><table class="svt"><tr><th></th>${T.map(t=>`<th title="${esc(t)}">${esc(t.slice(0,3))}</th>`).join('')}<th title="Ventajas / desventajas">+/−</th></tr>${T.map(a=>{const ad=d.filter(r=>r[0]===a).length,ds=d.filter(r=>r[1]===a).length;return `<tr><td>${esc(a)}</td>${T.map(b=>{if(a===b)return '<td class="dg">·</td>';const v=svNet(d,a,b);return `<td class="${v>0?'pos':v<0?'neg':''}"><button type="button" class="svc" onclick="CR.svTog(${JSON.stringify(a).replace(/"/g,'&quot;')},${JSON.stringify(b).replace(/"/g,'&quot;')})" aria-label="${esc(a)} contra ${esc(b)}: ${v>0?'gana':v<0?'pierde':'igualados'}" title="${v?(v>0?'+':'−')+Math.abs(v)+' puntos':'Igualados'}">${v>0?'✔':v<0?'✘':''}</button></td>`}).join('')}<td><b>${ad}</b>/<b>${ds}</b></td></tr>`}).join('')}</table></div><div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button class="btn s" style="margin:0;width:auto" onclick="CR.svClear()">Vaciar</button><button class="btn s" style="margin:0;width:auto" onclick="CR.svRestore()">Restablecer</button><button class="btn s" style="margin:0;width:auto" onclick="CR.svRand()">🎲 Randomizar</button><button class="btn" style="margin:0;flex:1;min-width:140px" ${CR.busy?'disabled':''} onclick="CR.svSave()">Guardar</button></div></details>`};
 CR.svCell=(a,b,v)=>{v=Math.max(-15,Math.min(15,Math.round((+v||0)*2)/2));const d=svD().filter(r=>!((r[0]===a&&r[1]===b)||(r[0]===b&&r[1]===a)));const w=v>0?a:b,l=v>0?b:a;CR.svOpen=true;
  if(v!==0){if(d.filter(r=>r[0]===w).length>=SV_MAX)CR.svMsg=`${w} ya tiene ${SV_MAX} ventajas: quita una antes.`;else if(d.filter(r=>r[1]===l).length>=SV_MAX)CR.svMsg=`${l} ya tiene ${SV_MAX} desventajas: quita una antes.`;else{CR.svMsg='';d.push([w,l,Math.abs(v)]);CR.svd=d}}else{CR.svMsg='';CR.svd=d}
  setStyleRules(CR.svd);R()};
 CR.svTog=(a,b)=>{const v=svNet(svD(),a,b);CR.svCell(a,b,v>0||v<0?0:SV_PT)};
 CR.svClear=()=>{CR.svd=[];CR.svMsg='';CR.svOpen=true;setStyleRules([]);R()};
 CR.svRestore=()=>{CR.svd=null;CR.svMsg='';CR.svOpen=true;setStyleRules(CR.sv);R()};
 CR.svRand=()=>{const T=TIPOS_ALL.slice(),pairs=[];T.forEach(a=>T.forEach(b=>{if(a!==b)pairs.push([a,b,SV_PT])}));for(let i=pairs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pairs[i],pairs[j]]=[pairs[j],pairs[i]]}CR.svd=SV_FIX(pairs);CR.svMsg='';CR.svOpen=true;setStyleRules(CR.svd);R()};
 CR.svSave=async()=>{if(!isAdmin()||CR.busy)return;const d=svD().filter(r=>TIPOS_ALL.includes(r[0])&&TIPOS_ALL.includes(r[1])&&r[0]!==r[1]);const prev=CR.sv;CR.sv=d;CR.busy=true;R();try{await write();apply();CR.svd=null;CR.svMsg='';CR.msg='Ventajas de estilo guardadas.'}catch(e){CR.sv=prev;apply();CR.msg='No se pudo guardar: '+((e&&(e.code||e.message))||'error')}CR.busy=false;R()};
 /* ---------- Ventajas por formato: cuánto suma o resta cada tipo en cada modo de batalla (y formatos nuevos) ---------- */
 const mfD=()=>CR.mfd||(CR.mfd=getFormatRules());
 const mfW=(d,i)=>i<MF_NBASE?(d.w&&d.w[i])||MF_WDEF()[i]:((d.c||[])[i-MF_NBASE]||{}).w||{};
 const mfPos=(d,t)=>((d.b||{})[t]||[]).filter(x=>x>0).length,mfNeg=(d,t)=>((d.b||{})[t]||[]).filter(x=>x<0).length;
 const mfUI=()=>{const d=mfD(),M=SIM_MODOS(),T=TIPOS_ALL,ks=STATS_K,cu=d.c||[],jq=x=>JSON.stringify(x).replace(/"/g,'&quot;');
  return `<details class="card" style="margin-bottom:8px" ${CR.mfOpen?'open':''}><summary style="cursor:pointer;font-weight:800" onclick="CR.mfOpen=!this.parentNode.open">🎭 Formatos (modos de batalla)</summary>
  <div class="mu" style="margin:8px 0;font-size:12px"><b>1. Tipos por formato.</b> Marca ✔ cuando el <b>tipo</b> (fila) rinde mejor en ese formato y ✘ cuando rinde peor (toca de nuevo para cambiar o quitar). Vale ±2 puntos, como una ventaja de estilo, y cada tipo puede tener como máximo ${SV_MAX} ✔ y ${SV_MAX} ✘. Se aplica con la «Ventaja de estilo» activada, solo en el Torneo Rápido.</div>${CR.mfMsg?`<div class="err" style="margin:6px 0;font-size:12px">${esc(CR.mfMsg)}</div>`:''}
  <div style="overflow-x:auto"><table class="svt"><tr><th></th>${M.map(m=>`<th title="${esc(m)}">${esc(m.slice(0,4))}</th>`).join('')}<th title="Ventajas / desventajas">+/−</th></tr>${T.map(t=>`<tr><td>${esc(t)}</td>${M.map((m,k)=>{const v=((d.b||{})[t]||[])[k]||0;return `<td class="${v>0?'pos':v<0?'neg':''}"><button type="button" class="svc" onclick="CR.mfTog(${jq(t)},${k})" aria-label="${esc(t)} en ${esc(m)}: ${v>0?'mejor':v<0?'peor':'igual'}" title="${v?(v>0?'+':'−')+Math.abs(v)+' puntos':'Sin efecto'}">${v>0?'✔':v<0?'✘':''}</button></td>`}).join('')}<td><b>${mfPos(d,t)}</b>/<b>${mfNeg(d,t)}</b></td></tr>`).join('')}</table></div>
  <div class="mu" style="margin:14px 0 6px;font-size:12px"><b>2. Stats por formato.</b> Peso (0–100) de cada stat en ese formato; se reparte en proporción. Las ligas no usan formatos (en una batalla real se mezclan varios y se cancelan entre sí), así que nada de esto les afecta.</div>
  <div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px"><tr><th></th>${ks.map(k=>`<th style="padding:2px">${TWN[k]}</th>`).join('')}<th></th></tr>${M.map((m,i)=>`<tr><td style="padding:3px 4px;font-weight:700;white-space:nowrap">${esc(m)}</td>${ks.map(k=>`<td style="padding:2px"><input type="number" min="0" max="100" value="${mfW(d,i)[k]||0}" oninput="CR.mfW(${i},'${k}',this.value)" style="width:100%;min-width:44px;padding:6px 2px;text-align:center;border-radius:8px"></td>`).join('')}<td>${i>=MF_NBASE?`<button class="btn s sm" style="margin:0;width:auto;padding:4px 8px" title="Quitar formato" onclick="CR.mfDel(${i-MF_NBASE})">🗑️</button>`:''}</td></tr>`).join('')}</table></div>
  <div class="row" style="gap:8px;align-items:center;margin:10px 0"><input id="mfnn" maxlength="20" placeholder="Nuevo formato (ej: Acapella) · ${cu.length}/${MF_NEW}" style="flex:1;min-width:0;padding:8px;border-radius:8px"><button class="btn s sm" style="margin:0" ${cu.length>=MF_NEW?'disabled':''} onclick="CR.mfAdd()">➕ Crear formato</button></div>
  <div class="row" style="gap:8px;margin-top:8px"><button class="btn" style="margin:0;flex:1" ${CR.busy?'disabled':''} onclick="CR.mfSave()">Guardar formatos</button><button class="btn s" style="margin:0;width:auto" ${CR.busy?'disabled':''} onclick="CR.mfReset()">Valores originales</button></div></details>`};
 CR.mfTog=(t,k)=>{const d=mfD();d.b=d.b||{};const a=(d.b[t]||[]).slice();while(a.length<=k)a.push(0);const v=a[k]||0;CR.mfOpen=true;CR.mfMsg='';
  if(v===0){if(mfPos(d,t)>=SV_MAX){CR.mfMsg=`${t} ya tiene ${SV_MAX} formatos con ✔: quita uno antes.`;return R()}a[k]=2}
  else if(v>0){if(mfNeg(d,t)>=SV_MAX){CR.mfMsg=`${t} ya tiene ${SV_MAX} formatos con ✘: quita uno antes.`;return R()}a[k]=-2}
  else a[k]=0;d.b[t]=a;setFormatRules(d);CR.mfd=getFormatRules();R()};
 CR.mfW=(i,k,v)=>{const d=mfD();v=Math.max(0,Math.min(100,Math.round(+v)||0));if(i<MF_NBASE){d.w=d.w||{};const w={...mfW(d,i)};if(v>0)w[k]=v;else delete w[k];d.w[i]=w}else{const x=(d.c||[])[i-MF_NBASE];if(!x)return;x.w=x.w||{};if(v>0)x.w[k]=v;else delete x.w[k]}setFormatRules(d)};
 CR.mfAdd=()=>{const d=mfD(),el=document.getElementById('mfnn'),n=String((el&&el.value)||'').replace(/[<>"'&\\]/g,'').trim().slice(0,20);CR.mfOpen=true;
  if(!n){CR.mfMsg='Escribe un nombre para el formato.';return R()}
  if(SIM_MODOS().some(m=>m.toLowerCase()===n.toLowerCase())){CR.mfMsg='Ya existe un formato con ese nombre.';return R()}
  d.c=(d.c||[]).concat([{n,w:{...MF_WDEF()[0]}}]);CR.mfMsg='';setFormatRules(d);CR.mfd=getFormatRules();R()};
 CR.mfDel=i=>{const d=mfD();if(!d.c||!d.c[i])return;d.c.splice(i,1);Object.keys(d.b||{}).forEach(t=>{const a=(d.b[t]||[]).slice();a.splice(MF_NBASE+i,1);d.b[t]=a});CR.mfOpen=true;CR.mfMsg='';setFormatRules(d);CR.mfd=getFormatRules();R()};
 CR.mfSave=async()=>{if(!isAdmin()||CR.busy)return;const prev=CR.mf;CR.mf=MF_FIX(mfD());CR.busy=true;R();try{await write();apply();CR.mfd=null;CR.msg='Ventajas por formato guardadas.'}catch(e){CR.mf=prev;apply();CR.msg='No se pudo guardar: '+((e&&(e.code||e.message))||'error')}CR.busy=false;R()};
 CR.mfReset=async()=>{if(!isAdmin()||CR.busy||!confirm('¿Volver a las ventajas por formato originales? Se borran también los formatos creados.'))return;const prev=CR.mf;CR.mf=null;CR.mfd=null;CR.busy=true;R();try{await write();apply();CR.msg='Formatos originales restaurados.'}catch(e){CR.mf=prev;apply();CR.msg='No se pudo guardar.'}CR.busy=false;CR.mfd=null;R()};
 const twUI=()=>{const d=twD(),ks=STATS_K,ts=Object.keys(d.w);return `<details class="card" style="margin-bottom:8px" ${CR.twOpen?'open':''} ><summary style="cursor:pointer;font-weight:800" onclick="CR.twOpen=!this.parentNode.open">⚖️ Ponderación de los tipos de MC</summary><div class="mu" style="margin:8px 0;font-size:12px">Cada tipo puntúa según el peso de cada stat (0 = no cuenta; se reparte en proporción). Gana el tipo que más destaca respecto a la media del cromo. Si la diferencia entre su stat más alta y la más baja es pequeña, es «Completo». Puedes añadir tipos nuevos o quitar los que no quieras.</div><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px"><tr><th></th>${ks.map(k=>`<th style="padding:2px">${TWN[k]}</th>`).join('')}<th></th></tr>${ts.map((t,i)=>`<tr><td style="padding:3px 4px;font-weight:700;white-space:nowrap">${esc(t)}</td>${ks.map(k=>`<td style="padding:2px"><input type="number" min="0" max="100" value="${d.w[t][k]||0}" oninput="CR.twSet(${i},'${k}',this.value)" style="width:100%;min-width:44px;padding:6px 2px;text-align:center;border-radius:8px"></td>`).join('')}<td><button class="btn s sm" style="margin:0;padding:4px 8px" ${ts.length<2?'disabled':''} onclick="CR.twDel(${i})" aria-label="Quitar ${esc(t)}">✕</button></td></tr>`).join('')}</table></div>
  <div class="row" style="gap:8px;align-items:center;margin:8px 0"><input id="twnn" maxlength="20" placeholder="Nuevo tipo (ej: Técnico)" style="flex:1;min-width:0;padding:8px;border-radius:8px"><button class="btn s sm" style="margin:0" onclick="CR.twAdd()">➕ Añadir tipo</button></div>
  <div class="row" style="gap:8px;align-items:center;margin:8px 0"><span style="font-size:12px;flex:1">Completo si máx − mín ≤</span><input type="number" min="0" max="40" value="${d.comp}" oninput="CR.twComp(this.value)" style="width:70px;padding:6px;text-align:center;border-radius:8px"></div>
  <div class="mu" id="twcnt" style="font-size:11.5px;margin-bottom:8px">${twCnt()}</div><div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1" ${CR.busy?'disabled':''} onclick="CR.twSave()">Guardar ponderación</button><button class="btn s" style="margin:0;width:auto" ${CR.busy?'disabled':''} onclick="CR.twReset()">Valores originales</button></div></details>`};
 CR.twUp=()=>{setTipoCfg(CR.twd);const e=document.getElementById('twcnt');if(e)e.textContent=twCnt()};
 CR.twSet=(i,k,v)=>{const d=twD(),t=Object.keys(d.w)[i];if(!t)return;v=Math.max(0,Math.min(100,Math.round(+v)||0));if(v>0)d.w[t][k]=v;else delete d.w[t][k];CR.twUp()};
 CR.twAdd=()=>{const d=twD(),el=document.getElementById('twnn'),n=String((el&&el.value)||'').replace(/[<>"'&\\]/g,'').trim().slice(0,20);
  if(!n||n.toLowerCase()==='completo'||Object.keys(d.w).some(t=>t.toLowerCase()===n.toLowerCase())){CR.msg=!n?'Escribe un nombre para el tipo.':'Ya existe un tipo con ese nombre.';return R()}
  if(Object.keys(d.w).length>=24){CR.msg='Máximo 24 tipos.';return R()}
  d.w[n]={flow:10,ing:10,ski:10,sho:10,con:10,pun:10};CR.twOpen=true;CR.msg='Tipo «'+n+'» añadido: ajusta sus pesos y guarda.';CR.twUp();R()};
 CR.twDel=i=>{const d=twD(),t=Object.keys(d.w)[i];if(!t||Object.keys(d.w).length<2)return;delete d.w[t];CR.twOpen=true;CR.twUp();R()};
 CR.twComp=v=>{const d=twD();d.comp=Math.max(0,Math.min(40,Math.round(+v)||0));CR.twUp()};
 CR.twSave=async()=>{if(!isAdmin()||CR.busy)return;const d=twD();if(Object.keys(d.w).some(t=>!Object.keys(d.w[t]).length)){CR.msg='Cada tipo necesita al menos una stat con peso.';return R()}
  const prev=CR.tw;CR.tw=JSON.parse(JSON.stringify(d));CR.busy=true;R();try{await write();apply();CR.msg='Ponderación guardada.'}catch(e){CR.tw=prev;apply();CR.msg='No se pudo guardar: '+((e&&(e.code||e.message))||'error')}CR.busy=false;R()};
 CR.twReset=async()=>{if(!isAdmin()||CR.busy||!confirm('¿Volver a la ponderación original?'))return;const prev=CR.tw;CR.tw=null;CR.twd=null;CR.busy=true;R();try{await write();apply();CR.msg='Ponderación original restaurada.'}catch(e){CR.tw=prev;apply();CR.msg='No se pudo guardar.'}CR.busy=false;CR.twd=null;R()};
 const stUI=()=>{const d=CR.d,c=ALB.find(x=>x.id===CR.sel);if(!d||!c)return '';const cc={...c,r:d.r,st:stOk(d.st)?d.st:undefined,tp:TIPOS_ALL.includes(d.tp)?d.tp:undefined},s=cardSt(cc),ov=cardOvr(cc);
  return `<div class="mu" style="margin:8px 0 4px;font-size:12px">Stats · media (sin la peor) <b id="crov">${ov}</b> · tipo <b id="crtp">${cardTipo({...cc,tp:d.tp||undefined})}</b> ${stOk(d.st)?'(manual)':'(automáticas)'}</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px 8px;margin:0 0 8px">${STATS_L.map((l,i)=>`<label style="font-size:12px;opacity:.85">${l}<input id="crsi${i}" type="number" inputmode="numeric" min="1" max="99" value="${s[i]}" oninput="CR.stSet(${i},this.value)" style="${IN};margin:2px 0 0;text-align:center"></label>`).join('')}</div><div class="crs" style="margin:0 0 6px"><div class="row" style="gap:8px;align-items:center"><select onchange="CR.set('tp',this.value);CR.posUp('d');CR.stUp()" style="${IN};flex:1"><option value="">Tipo: ${baseTipo(c)?'base ('+baseTipo(c)+')':'automático'}</option>${TIPOS_ALL.map(t=>`<option ${d.tp===t?'selected':''}>${t}</option>`).join('')}</select><button class="btn s sm" style="margin:0" onclick="CR.stAuto()">Stats automáticas (según el tipo)</button></div></div>`};
 CR.stUp=()=>{const d=CR.d,c=ALB.find(x=>x.id===CR.sel);if(!d||!c)return;const cc={...c,r:d.r,st:stOk(d.st)?d.st:undefined,tp:TIPOS_ALL.includes(d.tp)?d.tp:undefined},s=cardSt(cc);s.forEach((v,i)=>{const e=document.getElementById('crsi'+i);if(e&&document.activeElement!==e)e.value=v});const o=document.getElementById('crov'),t=document.getElementById('crtp');if(o)o.textContent=cardOvr(cc);if(t)t.textContent=cardTipo({...cc,tp:d.tp||undefined})};
 CR.stSet=(i,v)=>{const d=CR.d,c=ALB.find(x=>x.id===CR.sel);if(!d||!c||v===''||!isFinite(+v))return;v=Math.max(1,Math.min(99,Math.round(+v)));if(!stOk(d.st))d.st=cardSt({...c,r:d.r,st:undefined,tp:TIPOS_ALL.includes(d.tp)?d.tp:undefined});d.st=d.st.slice();d.st[i]=v;CR.posUp('d');CR.stUp()};
 CR.stAuto=()=>{if(CR.d){CR.d.st=null;R()}};
 CR.posUp=k=>{const e=document.getElementById(k==='nw'?'cr-pv':'cr-pv2');if(!e)return;const c=e.querySelector('.alk');e.innerHTML=k==='nw'?pvH():pvD();const d=k==='nw'?CR.nw:CR.d;[0,1,2].forEach(i=>{const v=document.getElementById('crv'+i);if(v)v.textContent=(+d.pos[i]).toFixed(i===2?2:0)})};
 CR.posSet=(k,i,v)=>{const d=k==='nw'?CR.nw:CR.d;if(!d)return;d.pos=posOk(d.pos)?d.pos.slice():POS0.slice();d.pos[i]=+v;CR.posUp(k)};
 CR.posReset=k=>{const d=k==='nw'?CR.nw:CR.d;if(!d)return;d.pos=POS0.slice();R()};
 /* arrastrar la foto dentro de la carta */
 CR.dn=(ev,k)=>{const d=k==='nw'?CR.nw:CR.d;if(!d)return;const box=ev.currentTarget.querySelector('.alk');if(!box)return;ev.preventDefault();const W=box.getBoundingClientRect(),st={x:ev.clientX,y:ev.clientY,p:(posOk(d.pos)?d.pos:POS0).slice(),W:W.width,H:W.height};
  const mv=e=>{const z=st.p[2],nx=Math.max(0,Math.min(100,st.p[0]-(e.clientX-st.x)/st.W*100*1.6/z)),ny=Math.max(0,Math.min(100,st.p[1]-(e.clientY-st.y)/st.H*100*1.6/z));d.pos=[Math.round(nx),Math.round(ny),st.p[2]];CR.posUp(k);document.querySelectorAll('.crs input[type=range]').forEach((r,i)=>{if(i<2)r.value=d.pos[i]})},
   up=()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerup',up)};window.addEventListener('pointermove',mv);window.addEventListener('pointerup',up)};
 const IN='width:100%;margin:0 0 8px;padding:10px;border-radius:12px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit;box-sizing:border-box';
 window.cromosAdminV=function(){
  const q=String(CR.q||'').toLowerCase().trim(),nrm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),Q=nrm(q);
  const list=ALB.filter(c=>!Q||nrm(c.n).includes(Q)||nrm(c.id).includes(Q)||nrm(c.p).includes(Q)||nrm(c.p0||'').includes(Q));
  const ed=CR.sel&&CR.d?(()=>{const c=ALB.find(x=>x.id===CR.sel),d=CR.d,pv=d.img||('img/cartas/'+c.id+'.jpg');
   return `<div class="card" style="border:1px solid var(--ac)"><div style="margin-bottom:8px"><b>${esc(c.n)}</b><div class="mu" style="font-size:12px">${esc(c.p0||c.p)} · id ${esc(c.id)}${CR.ov[c.id]?' · <span style="color:var(--ac)">editado</span>':''}${CR.orig[c.id]?'':' · <span style="color:var(--ac)">creado por ti</span>'}</div></div><div class="crp"><div id="cr-pv2" style="width:132px;flex:0 0 auto" onpointerdown="CR.dn(event,'d')">${pvD()}</div>${posUI('d')}</div>
    <div class="mu" style="margin:0 0 4px;font-size:12px">Nombre</div><input value="${esc(d.n)}" maxlength="40" oninput="CR.set('n',this.value)" style="${IN}">
    <div class="mu" style="margin:0 0 4px;font-size:12px">País (la bandera de la carta)</div><select onchange="CR.set('p',this.value);CR.posUp('d')" style="${IN}">${ALB_PAISES.map(k=>`<option ${d.p===k?'selected':''}>${esc(k)}</option>`).join('')}</select><div class="mu" style="margin:0 0 4px;font-size:12px">Rareza (cambia su valor de venta y su aparición en sobres)</div><select onchange="CR.set('r',this.value);CR.posUp('d');CR.stUp()" style="${IN}">${RK.map(k=>`<option value="${k}" ${d.r===k?'selected':''}>${esc(ALB_RAR[k][0])}</option>`).join('')}</select>
    ${stUI()}<div class="mu" style="margin:0 0 4px;font-size:12px">Foto: sube una imagen o pega un link https</div><input type="file" accept="image/*" onchange="CR.file(this)" style="${IN}">
    <input placeholder="https://… (opcional)" value="${esc(d.up?'':(/^data:/.test(d.img)?'':d.img))}" oninput="CR.set('img',this.value);CR.set('up',false)" style="${IN}">
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" style="margin:0;flex:1 1 0;width:auto;min-width:0" ${CR.busy?'disabled':''} onclick="CR.save()">${CR.busy?'Guardando…':'Guardar'}</button>${CR.orig[c.id]&&CR.ov[c.id]?`<button class="btn s" style="margin:0;width:auto" ${CR.busy?'disabled':''} onclick="CR.reset()">Volver al original</button>`:''}<button class="btn s" style="margin:0;width:auto" onclick="CR.close()">Cancelar</button></div></div>`})():'';
  const nw=CR.nw?`<div class="card" style="border:1px solid var(--ac)"><b>Crear cromo nuevo</b><div class="mu" style="margin:4px 0 10px;font-size:12px">Aparecerá en el álbum, en los sobres y en el regalo de cartas.</div>
    <div class="row" style="gap:12px;align-items:flex-start"><div id="cr-pv" style="width:132px;flex:0 0 auto" onpointerdown="CR.dn(event,'nw')">${pvH()}</div><div style="flex:1;min-width:0">
    <div class="mu" style="margin:0 0 4px;font-size:12px">Aka</div><input id="cr-n" value="${esc(CR.nw.n)}" maxlength="40" placeholder="Ej: Chuty" oninput="CR.nwSet('n',this.value)" style="${IN}">
    <div class="mu" style="margin:0 0 4px;font-size:12px">País</div><select onchange="CR.nwSet('p',this.value)" style="${IN}">${ALB_PAISES.concat(['Internacional']).map(k=>`<option ${CR.nw.p===k?'selected':''}>${esc(k)}</option>`).join('')}</select>
    <div class="mu" style="margin:0 0 4px;font-size:12px">Tipo de MC</div><select onchange="CR.nwSet('tp',this.value)" style="${IN}"><option value="">Tipo: automático</option>${TIPOS_ALL.map(t=>`<option ${CR.nw.tp===t?'selected':''}>${esc(t)}</option>`).join('')}</select>
    <div class="mu" style="margin:0 0 4px;font-size:12px">Rareza</div><select onchange="CR.nwSet('r',this.value)" style="${IN}">${RK.map(k=>`<option value="${k}" ${CR.nw.r===k?'selected':''}>${esc(ALB_RAR[k][0])}</option>`).join('')}</select></div></div>
    <div class="mu" style="margin:0 0 4px;font-size:12px">Foto: sube una imagen o pega un link https</div><input type="file" accept="image/*" onchange="CR.file(this,'nw')" style="${IN}"><div class="crp">${posUI('nw')}</div>
    <input placeholder="https://… (opcional)" value="${esc(CR.nw.up||/^data:/.test(CR.nw.img)?'':CR.nw.img)}" oninput="CR.nwSet('img',this.value);CR.nw.up=false" style="${IN}">
    <div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1 1 0;width:auto;min-width:0" ${CR.busy?'disabled':''} onclick="CR.crear()">${CR.busy?'Creando…':'Crear cromo'}</button><button class="btn s" style="margin:0;width:auto" onclick="CR.nwClose()">Cancelar</button></div></div>`:`<button class="btn" style="margin:0 0 10px" onclick="CR.nuevo()">➕ Crear cromo nuevo</button>`;
  return `<div class="sec"><span>Cromos</span></div><div class="mu" style="margin:0 0 8px">Cambia la foto, el nombre o la rareza de un cromo, o crea uno nuevo. Se aplica a todo el mundo al guardar. ${ALB.length} cromos${Object.keys(CR.ov).length?' · '+Object.keys(CR.ov).length+' editados':''}.</div>
   ${CR.msg?`<div class="card" style="padding:10px 12px;margin-bottom:8px">${esc(CR.msg)}</div>`:''}${twUI()}${svUI()}${mfUI()}${fuUI()}${nw}${ed}
   <input id="cr-q" placeholder="Buscar por nombre, país o id…" value="${esc(CR.q)}" oninput="CR.q=this.value;clearTimeout(CR._t);CR._t=setTimeout(()=>R(),250)" style="${IN}">
   ${list.slice(0,60).map(c=>`<div class="card" style="padding:8px 12px;margin-bottom:6px;cursor:pointer" onclick="CR.pick('${esc(c.id)}')"><div class="row" style="gap:10px;align-items:center">${thumb(c)}<div style="flex:1;min-width:0"><b>${esc(c.n)}</b>${CR.ov[c.id]?' <span style="color:var(--ac);font-size:11px">editado</span>':''}<div class="mu" style="font-size:12px">${esc(c.p0||c.p)} · ${esc(cardTipo(c))} · media ${cardOvr(c)}${stOk(c.st)?'':' (auto)'}</div></div><span style="font-size:12px;font-weight:800;color:${ALB_RAR[c.r]?ALB_RAR[c.r][1]:'inherit'}">${esc(ALB_RAR[c.r]?ALB_RAR[c.r][0]:c.r)}</span></div></div>`).join('')}${list.length>60?`<div class="mu" style="text-align:center">Mostrando 60 de ${list.length}. Afina la búsqueda.</div>`:''}${list.length?'':'<div class="mu" style="text-align:center">Sin resultados.</div>'}`};
})();
