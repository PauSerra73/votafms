/* VotaFMS · Batalla libre compartida.
   Las batallas libres que se añaden se guardan en la base de datos (colección «libres») ligadas a una competición («comps»),
   así cualquiera puede buscarlas y votarlas. El voto lleva el id de la batalla (campo lb) y se agrupa por ese id. */
(function(){
 const ROUNDS=['Fase de grupos','Octavos','Cuartos','Semifinal','Final'];
 /* fase clasificatoria de la competición (obligatoria al añadir una batalla) */
 const FASES=['Regional','Nacional','Internacional','Repesca','Otro'];
 const thisYear=()=>new Date().getFullYear();
 const blank=()=>({cq:'',cid:null,nc:null,y:String(thisYear()),fs:'',r:'',a:'',b:'',yt:'',lg:'es',err:'',busy:false});
 S.lb=Object.assign({q:'',comp:null,mode:'list',f:blank(),data:null,load:0},S.lb||{});
 S.lb.f=S.lb.f&&S.lb.f.y?S.lb.f:blank();

 /* ---- datos ---- */
 async function getAll(col){const fm=FB.fm;const s=await fm.getDocs(fm.query(fm.collection(FB.db,col),fm.limit(1000)));return s.docs.map(d=>Object.assign({id:d.id},d.data()))}
 window.lbLoad=async function(force){const B2=S.lb;if(!S.me)return;if(B2.load||(B2.data&&!force&&Date.now()-B2.data.at<6e4))return;B2.load=1;
  try{const [comps,bats]=await Promise.all([getAll('comps'),getAll('libres')]);B2.data={at:Date.now(),comps,bats};B2.errL=''}
  catch(e){B2.errL='No se pudieron cargar las batallas. Revisa tu conexión.'}
  B2.load=0;if(S.v==='libre')R()};
 const _go=go;go=function(v){_go(v);if(v==='libre'){S.lb.mode='list';S.lb.f=blank();lbLoad(true)}};

 /* ---- logos de competición ---- */
 const ini=n=>esc((String(n||'?').trim()[0]||'?').toUpperCase());
 /* logos de las competiciones del circuito (img/comp): se usan solos si la competición no tiene logo propio */
 const CLG=[['bdm','bdm','batalla de maestros'],['dra','dragones del freestyle','dragones'],['fu','fu monster','fu'],['gold','gold battle','goldbattle'],['mbr','miraelbuenrap','mira el buen rap','mbr'],['rb','red bull batalla','red bull','redbull'],['sw','street warriors','streetwarriors'],['sup','supremacia mc','supremacia','supremacia mc']];
 const nrmC=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
 window.compLogo=n=>{const q=nrmC(n);if(!q)return '';const f=CLG.find(x=>x.slice(1).some(k=>q===k||(k.length>3&&q.startsWith(k+' '))));return f?'img/comp/'+f[0]+'.png':''};
 window.cLogo=function(c,w){w=w||36;const h=Math.round(w*1.15);
  if(c&&!c.img&&!(c.lg&&LOGO[c.lg])){const u=compLogo(c.n);if(u)c=Object.assign({},c,{img:u})}
  if(c&&c.lg&&LOGO[c.lg])return logo({i:c.lg,n:c.n||''},w);
  if(c&&c.img)return `<span style="display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;width:${w+10}px;height:${h+10}px;background:#fff;border-radius:14px;box-shadow:0 6px 14px rgba(0,0,0,.28)"><img src="${esc(c.img)}" style="max-width:${w}px;max-height:${h}px;object-fit:contain" alt="${esc(c&&c.n||'')}"></span>`;
  return `<div style="flex:0 0 auto;width:${w+10}px;height:${h+10}px;border-radius:14px;background:linear-gradient(135deg,#475569,#1e293b);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:${Math.round(w*.55)}px">${ini(c&&c.n)}</div>`};
 const flag=c=>(c&&ALB_FLG[c])?`<img src="img/flags/${ALB_FLG[c]}.svg" width="16" height="12" alt="" style="vertical-align:-1px;border-radius:2px;margin-right:4px">`:'';
 const ADM=()=>{try{return typeof isAdmin==='function'&&!!isAdmin()}catch(e){return false}};
 const compOf=id=>((S.lb.data||{}).comps||[]).find(x=>x.id===id);
 const meta=b=>[b.y,b.fs,b.r].filter(Boolean).join(' · ');

 /* ---- pantalla ---- */
 function votedSet(){const o={};(S.myVotes||[]).forEach(v=>{if(v.lb)o[v.lb]=1});return o}
 function listH(){const B2=S.lb,d=B2.data,q=nrm(B2.q);
  if(!S.me)return `<div class="card" style="text-align:center"><b>Inicia sesión para ver y añadir batallas</b><div class="mu" style="margin:6px 0 12px">Las batallas libres se comparten con toda la comunidad.</div><button class="btn" onclick="openAuth('in')">Iniciar sesión</button></div>`;
  if(!d)return B2.errL?`<div class="err">${esc(B2.errL)}</div><button class="btn s" onclick="lbLoad(true)">Reintentar</button>`:`<div class="mu" style="text-align:center;padding:24px">Cargando batallas…</div>`;
  const cnt={};d.bats.forEach(b=>{cnt[b.comp]=(cnt[b.comp]||0)+1});
  let cs=d.comps.filter(c=>!q||nrm(c.n).includes(q)||nrm(c.c||'').includes(q)).sort((x,y)=>(cnt[y.id]||0)-(cnt[x.id]||0)||String(x.n).localeCompare(y.n)).slice(0,24);
  let bs=d.bats.filter(b=>(!B2.comp||b.comp===B2.comp)&&(!q||nrm(b.a+b.b+(b.cn||'')+(b.fs||'')+(b.r||'')+(b.y||'')).includes(q))).sort((x,y)=>(y.ts||0)-(x.ts||0));
  const vs=votedSet(),me=S.me.uid;
  const chips=cs.length?`<div class="lbchips">${cs.map(c=>`<button class="lbchip${B2.comp===c.id?' on':''}" onclick="lbComp('${c.id}')">${cLogo(c,22)}<span>${esc(c.n)}</span><small>${cnt[c.id]||0}</small></button>`).join('')}</div>`:'';
  const rows=bs.slice(0,60).map(b=>{const c=compOf(b.comp)||{n:b.cn};return `<div class="lbrow"><button class="lbmain" onclick="lbVote('${b.id}')">${cLogo(c,30)}<span style="flex:1;min-width:0;text-align:left"><b class="lbvs">${esc(b.a)} vs ${esc(b.b)}</b><small class="mu">${flag(c.c)}${esc(b.cn||c.n||'')}${meta(b)?' · '+esc(meta(b)):''}</small></span>${vs[b.id]?'<span class="lbok">Votada</span>':''}</button>${(!b.fs||b.uid===me||ADM())?`<select class="lbfs" aria-label="Fase clasificatoria" title="Fase clasificatoria" style="flex:0 0 auto;width:auto;max-width:96px;margin:0 4px;padding:4px 2px;font-size:12px" onchange="lbFase('${b.id}',this.value)"><option value="">${b.fs?'Quitar':'+ Fase'}</option>${FASES.map(x=>`<option value="${x}"${b.fs===x?' selected':''}>${x}</option>`).join('')}</select>`:''}${ADM()?`<button class="ib" aria-label="Editar" title="Editar batalla" onclick="lbEdB('${b.id}')">✎</button>`:''}${(b.uid===me||ADM())?`<button class="ib" aria-label="Borrar" title="Borrar" onclick="lbDel('${b.id}')">🗑</button>`:''}</div>`}).join('');
  return `<input placeholder="Buscar competición, MC o año" value="${esc(B2.q)}" oninput="S.lb.q=this.value;R()" style="margin-bottom:10px">${chips}
  <button class="btn" style="margin:10px 0 12px" onclick="lbNew()">+ Añadir batalla</button>
  ${ADM()&&B2.comp&&compOf(B2.comp)?`<button class="btn s" style="margin:0 0 12px" onclick="lbEdC('${B2.comp}')">✎ Editar competición «${esc(compOf(B2.comp).n)}» (admin)</button>`:''}
  ${rows||`<div class="mu" style="text-align:center;padding:18px">${d.bats.length?'No hay batallas con ese filtro.':'Todavía no hay batallas. ¡Añade la primera!'}</div>`}
  ${bs.length>60?`<div class="mu" style="text-align:center;font-size:12px">Hay ${bs.length} batallas, afina la búsqueda para verlas.</div>`:''}`}

 function compPickH(f){
  const d=S.lb.data||{comps:[]},q=nrm(f.cq),sel=f.cid?compOf(f.cid):null;
  if(sel)return `<div class="lbsel">${cLogo(sel,26)}<span style="flex:1;min-width:0"><b>${esc(sel.n)}</b><small class="mu" style="display:block">${flag(sel.c)}${esc(sel.c||'')}</small></span><button class="btn s" style="margin:0;padding:6px 10px" onclick="lbCompClear()">Cambiar</button></div>`;
  if(f.nc)return newCompH(f);
  const hits=d.comps.filter(c=>q&&nrm(c.n).includes(q)).slice(0,6),exact=d.comps.some(c=>nrm(c.n)===q);
  return `<input placeholder="Busca la competición (p. ej. Red Bull, God Level…)" value="${esc(f.cq)}" oninput="S.lb.f.cq=this.value;R()">
  ${hits.map(c=>`<button class="lbhit" onclick="lbCompSet('${c.id}')">${cLogo(c,22)}<span>${esc(c.n)}</span><small class="mu">${flag(c.c)}${esc(c.c||'')}</small></button>`).join('')}
  ${f.cq.trim()&&!exact?`<button class="lbhit add" onclick="lbCompNew()">+ Añadir «${esc(f.cq.trim())}» como competición nueva</button>`:''}
  ${!f.cq.trim()&&!d.comps.length?'<div class="mu" style="font-size:12.5px;margin-top:6px">Aún no hay competiciones: escribe el nombre para crear la primera.</div>':''}`}

 function newCompH(f){const n=f.nc,fl=Object.keys(LOGO).map(i=>L.find(x=>x.i===i)).filter(Boolean);
  return `<div class="lbnew"><label class="f">Nombre de la competición</label><input value="${esc(n.n)}" oninput="S.lb.f.nc.n=this.value">
  <label class="f">País</label><select onchange="S.lb.f.nc.c=this.value;R()"><option value="">Sin país</option>${Object.keys(ALB_FLG).map(c=>`<option value="${esc(c)}"${n.c===c?' selected':''}>${esc(c)}</option>`).join('')}</select>
  <label class="f">Logo</label>
  <div class="lpick"><button class="${!n.lg&&!n.img?'on':''}" onclick="lbLogo('')"><span>Sin logo</span></button>${fl.map(l=>`<button class="${n.lg===l.i?'on':''}" onclick="lbLogo('${l.i}')">${logo(l,30)}<span>${esc(l.n.replace('FMS ',''))}</span></button>`).join('')}</div>
  <div class="row" style="gap:8px;align-items:center;margin-top:8px"><label class="btn s" style="margin:0;cursor:pointer">Subir imagen<input type="file" accept="image/*" style="display:none" onchange="lbImg(this)"></label>${n.img?`<span>${cLogo({n:n.n,img:n.img},26)}</span><button class="btn s" style="margin:0" onclick="lbLogo('')">Quitar</button>`:''}</div>
  <button class="btn s" style="margin-top:10px" onclick="S.lb.f.nc=null;R()">Cancelar</button></div>`}

 function formH(){const f=S.lb.f;
  return `<div class="card"><label class="f">Competición</label>${compPickH(f)}</div>
  <div class="card"><label class="f">Fase clasificatoria</label><div class="lbchips">${FASES.map(x=>`<button class="lbchip${f.fs===x?' on':''}" onclick="S.lb.f.fs='${x}';R()"><span>${x}</span></button>`).join('')}</div>
  <div class="row" style="gap:8px;align-items:flex-start;margin-top:8px"><div style="flex:1;min-width:0"><label class="f">Año</label><input inputmode="numeric" maxlength="4" value="${esc(f.y)}" oninput="S.lb.f.y=this.value.replace(/\\D/g,'')"></div><div style="flex:2;min-width:0"><label class="f">Ronda (si hay)</label><input placeholder="Final, Semifinal, Grupo A…" value="${esc(f.r)}" oninput="S.lb.f.r=this.value"></div></div>
  <div class="lbchips" style="margin-top:8px">${ROUNDS.map(x=>`<button class="lbchip${f.r===x?' on':''}" onclick="S.lb.f.r='${x}';R()"><span>${x}</span></button>`).join('')}</div></div>
  <div class="card"><div class="row" style="gap:8px;align-items:flex-start"><div style="flex:1;min-width:0"><label class="f">MC 1</label><input placeholder="Nombre" value="${esc(f.a)}" oninput="S.lb.f.a=this.value"></div><div style="flex:1;min-width:0"><label class="f">MC 2</label><input placeholder="Nombre" value="${esc(f.b)}" oninput="S.lb.f.b=this.value"></div></div>
  <label class="f">Link de YouTube (opcional)</label><input placeholder="https://youtube.com/watch?v=..." value="${esc(f.yt)}" oninput="S.lb.f.yt=this.value"></div>
  <div class="sec"><span>Color de la planilla</span><span>${esc((L.find(x=>x.i===f.lg)||{n:''}).n)}</span></div>
  <div class="lpick">${L.map(l=>`<button class="${f.lg===l.i?'on':''}" onclick="S.lb.f.lg='${l.i}';R()">${logo(l,34)}<span>${esc(l.n.replace('FMS ',''))}</span></button>`).join('')}</div>
  ${f.err?`<div class="err" style="margin-top:10px">${esc(f.err)}</div>`:''}
  <button class="btn" style="margin-top:14px" ${f.busy?'disabled':''} onclick="lbSave()">${f.busy?'Guardando…':'Guardar y votar'}</button>
  <button class="btn s" onclick="S.lb.mode='list';R()">Cancelar</button>`}

 /* ---- edición por el admin: competiciones y batallas ---- */
 function edCompH(){const e=S.lb.ec,d=S.lb.data||{comps:[],bats:[]},fl=Object.keys(LOGO).map(i=>L.find(x=>x.i===i)).filter(Boolean),nb=d.bats.filter(b=>b.comp===e.id).length,otros=d.comps.filter(c=>c.id!==e.id).sort((x,y)=>String(x.n).localeCompare(y.n));
  return `<div class="card"><label class="f">Nombre de la competición</label><input value="${esc(e.n)}" oninput="S.lb.ec.n=this.value">
  <label class="f">País</label><select onchange="S.lb.ec.c=this.value;R()"><option value="">Sin país</option>${Object.keys(ALB_FLG).map(c=>`<option value="${esc(c)}"${e.c===c?' selected':''}>${esc(c)}</option>`).join('')}</select>
  <label class="f">Logo</label>
  <div class="lpick"><button class="${!e.lg&&!e.img?'on':''}" onclick="lbLogo('')"><span>Sin logo</span></button>${fl.map(l=>`<button class="${e.lg===l.i?'on':''}" onclick="lbLogo('${l.i}')">${logo(l,30)}<span>${esc(l.n.replace('FMS ',''))}</span></button>`).join('')}</div>
  <div class="row" style="gap:8px;align-items:center;margin-top:8px"><label class="btn s" style="margin:0;cursor:pointer">Subir imagen<input type="file" accept="image/*" style="display:none" onchange="lbImg(this)"></label>${e.img?`<span>${cLogo({n:e.n,img:e.img},26)}</span><button class="btn s" style="margin:0" onclick="lbLogo('')">Quitar</button>`:''}</div>
  ${e.err?`<div class="err" style="margin-top:10px">${esc(e.err)}</div>`:''}
  <button class="btn" style="margin-top:14px" ${e.busy?'disabled':''} onclick="lbEdCSave()">${e.busy?'Guardando…':'Guardar cambios'}</button></div>
  <div class="card"><b>Fusionar con otra competición</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">Sus ${nb} batalla${nb===1?'':'s'} pasan a la competición que elijas y esta se elimina (útil para duplicados).</div>
  <select onchange="S.lb.ec.mg=this.value"><option value="">Elige la competición de destino…</option>${otros.map(c=>`<option value="${c.id}"${e.mg===c.id?' selected':''}>${esc(c.n)}</option>`).join('')}</select>
  <button class="btn s" style="margin-top:8px" ${e.busy?'disabled':''} onclick="lbEdCMerge()">Fusionar</button></div>
  <div class="card"><b>Borrar competición</b><div class="mu" style="font-size:12.5px;margin:4px 0 8px">${nb?'Solo se puede borrar cuando no tiene batallas (muévelas con «Fusionar» o bórralas antes).':'No tiene batallas.'}</div>
  <button class="btn s" ${nb||e.busy?'disabled':''} onclick="lbEdCDel()">Borrar competición</button></div>
  <button class="btn s" onclick="S.lb.mode='list';R()">Volver</button>`}
 function edBatH(){const e=S.lb.eb,d=S.lb.data||{comps:[]},cs=d.comps.slice().sort((x,y)=>String(x.n).localeCompare(y.n));
  return `<div class="card"><label class="f">Competición</label><select onchange="S.lb.eb.comp=this.value"><option value="">Elige…</option>${cs.map(c=>`<option value="${c.id}"${e.comp===c.id?' selected':''}>${esc(c.n)}</option>`).join('')}</select>
  <label class="f">Fase clasificatoria</label><div class="lbchips">${FASES.map(x=>`<button class="lbchip${e.fs===x?' on':''}" onclick="S.lb.eb.fs='${x}';R()"><span>${x}</span></button>`).join('')}</div>
  <div class="row" style="gap:8px;align-items:flex-start;margin-top:8px"><div style="flex:1;min-width:0"><label class="f">Año</label><input inputmode="numeric" maxlength="4" value="${esc(e.y)}" oninput="S.lb.eb.y=this.value.replace(/\\D/g,'')"></div><div style="flex:2;min-width:0"><label class="f">Ronda</label><input value="${esc(e.r)}" oninput="S.lb.eb.r=this.value"></div></div>
  <div class="lbchips" style="margin-top:8px">${ROUNDS.map(x=>`<button class="lbchip${e.r===x?' on':''}" onclick="S.lb.eb.r='${x}';R()"><span>${x}</span></button>`).join('')}</div></div>
  <div class="card"><div class="row" style="gap:8px;align-items:flex-start"><div style="flex:1;min-width:0"><label class="f">MC 1</label><input value="${esc(e.a)}" oninput="S.lb.eb.a=this.value"></div><div style="flex:1;min-width:0"><label class="f">MC 2</label><input value="${esc(e.b)}" oninput="S.lb.eb.b=this.value"></div></div>
  <label class="f">Link de YouTube (vacío = sin vídeo)</label><input value="${esc(e.yt)}" oninput="S.lb.eb.yt=this.value"></div>
  <div class="sec"><span>Color de la planilla</span><span>${esc((L.find(x=>x.i===e.lg)||{n:''}).n)}</span></div>
  <div class="lpick">${L.map(l=>`<button class="${e.lg===l.i?'on':''}" onclick="S.lb.eb.lg='${l.i}';R()">${logo(l,34)}<span>${esc(l.n.replace('FMS ',''))}</span></button>`).join('')}</div>
  ${e.err?`<div class="err" style="margin-top:10px">${esc(e.err)}</div>`:''}
  <button class="btn" style="margin-top:14px" ${e.busy?'disabled':''} onclick="lbEdBSave()">${e.busy?'Guardando…':'Guardar cambios'}</button>
  <button class="btn s" onclick="S.lb.mode='list';R()">Cancelar</button>`}

 libreV=function(){const m=S.lb.mode,form=m==='form',ed=(m==='edc'||m==='edb')&&ADM();
  return `<button class="back" onclick="${form||ed?"S.lb.mode='list';R()":"go('home')"}">${ico('back',18)} ${form||ed?'Batallas':'Inicio'}</button>
  <h1 class="pg">${form?'Añadir batalla':ed?(m==='edc'?'Editar competición':'Editar batalla'):'Batalla libre'}</h1><div class="mu" style="margin:-8px 2px 14px">${form?'Se guarda para que cualquiera pueda votarla.':ed?'Solo administradores. Los cambios los ve todo el mundo.':'Vota batallas de cualquier competición o añade la tuya para que también la voten los demás.'}</div>
  ${form?formH():ed?(m==='edc'?edCompH():edBatH()):listH()}`};
 VIEW.libre=libreV;

 /* ---- acciones ---- */
 window.lbComp=id=>{S.lb.comp=S.lb.comp===id?null:id;R()};
 window.lbNew=()=>{if(!S.me)return openAuth('in');const f=blank();if(S.lb.comp){f.cid=S.lb.comp}S.lb.f=f;S.lb.mode='form';R();window.scrollTo(0,0)};
 window.lbCompSet=id=>{const c=compOf(id);if(!c)return;S.lb.f.cid=id;S.lb.f.cq='';if(LOGO[c.lg])S.lb.f.lg=c.lg;R()};
 window.lbCompClear=()=>{S.lb.f.cid=null;R()};
 window.lbCompNew=()=>{S.lb.f.nc={n:S.lb.f.cq.trim(),c:'',lg:'',img:''};R()};
 const ncT=()=>S.lb.mode==='edc'&&S.lb.ec?S.lb.ec:S.lb.f.nc,errT=m=>{if(S.lb.mode==='edc'&&S.lb.ec)S.lb.ec.err=m;else S.lb.f.err=m};
 window.lbLogo=i=>{const t=ncT();t.lg=i;t.img='';R()};
 window.lbImg=inp=>{const file=inp.files&&inp.files[0];if(!file)return;const rd=new FileReader();
  rd.onload=()=>{const im=new Image();im.onload=()=>{const M=160,k=Math.min(1,M/Math.max(im.width,im.height)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.width*k));cv.height=Math.max(1,Math.round(im.height*k));cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
    let u=cv.toDataURL('image/webp',.85);if(!/^data:image\/webp/.test(u))u=cv.toDataURL('image/png');
    if(u.length>60000){errT('Esa imagen es demasiado pesada. Prueba con otra más sencilla.');return R()}
    const t=ncT();t.img=u;t.lg='';errT('');R()};im.onerror=()=>{errT('No se pudo leer esa imagen.');R()};im.src=rd.result};rd.readAsDataURL(file)};
 window.lbVote=id=>{const b=((S.lb.data||{}).bats||[]).find(x=>x.id===id);if(!b)return;if(!S.me)return openAuth('in');
  S.lg=b.lg&&L.find(x=>x.i===b.lg)?b.lg:'es';start({a:b.a,b:b.b,j:(b.cn||'Batalla libre')+(meta(b)?' · '+meta(b):''),y:b.yt||null,libre:true,lb:b.id})};
 /* añadir/corregir la fase de una batalla ya guardada (cualquiera si aún no tiene; el autor siempre) */
 window.lbFase=async(id,v)=>{const b=((S.lb.data||{}).bats||[]).find(x=>x.id===id);if(!b||!S.me)return;if(b.fs&&b.uid!==S.me.uid&&!ADM())return;if(v&&!FASES.includes(v))return;
  const old=b.fs||'';if(v===old)return;b.fs=v;
  try{const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'libres',id),{fs:v},{merge:true})}catch(e){b.fs=old;S.lb.errL='No se pudo guardar la fase.'}R()};
 /* acciones de admin */
 window.lbEdC=id=>{if(!ADM())return;const c=compOf(id);if(!c)return;S.lb.ec={id,n:c.n||'',c:c.c||'',lg:c.lg||'',img:c.img||'',mg:'',err:'',busy:false};S.lb.mode='edc';R();window.scrollTo(0,0)};
 window.lbEdB=id=>{if(!ADM())return;const b=((S.lb.data||{}).bats||[]).find(x=>x.id===id);if(!b)return;S.lb.eb={id,comp:b.comp||'',y:String(b.y||''),fs:b.fs||'',r:b.r||'',a:b.a||'',b:b.b||'',yt:b.yt?'https://youtu.be/'+b.yt:'',lg:b.lg||'es',err:'',busy:false};S.lb.mode='edb';R();window.scrollTo(0,0)};
 window.lbEdCSave=async()=>{const e=S.lb.ec;if(!ADM()||!e||e.busy)return;const n=String(e.n).trim(),d=S.lb.data;
  if(!n){e.err='El nombre no puede estar vacío.';return R()}
  if(d.comps.some(c=>c.id!==e.id&&nrm(c.n)===nrm(n))){e.err='Ya existe otra competición con ese nombre. Usa «Fusionar».';return R()}
  e.err='';e.busy=true;R();
  try{const fm=FB.fm,up={n,nk:nrm(n),c:e.c||'',lg:e.lg||'',img:e.img||''};await fm.setDoc(fm.doc(FB.db,'comps',e.id),up,{merge:true});
   const c=compOf(e.id);Object.assign(c,up);
   for(const b of d.bats.filter(x=>x.comp===e.id&&x.cn!==n)){await fm.setDoc(fm.doc(FB.db,'libres',b.id),{cn:n},{merge:true});b.cn=n}
   e.busy=false;S.lb.mode='list';R()}
  catch(x){e.busy=false;e.err='No se pudo guardar. Inténtalo de nuevo.';R()}};
 window.lbEdCMerge=async()=>{const e=S.lb.ec;if(!ADM()||!e||e.busy)return;const d=S.lb.data,t=compOf(e.mg);
  if(!t){e.err='Elige la competición de destino.';return R()}
  if(!confirm('¿Fusionar «'+(compOf(e.id)||{}).n+'» dentro de «'+t.n+'»? La competición actual se elimina.'))return;
  e.err='';e.busy=true;R();
  try{const fm=FB.fm;for(const b of d.bats.filter(x=>x.comp===e.id)){await fm.setDoc(fm.doc(FB.db,'libres',b.id),{comp:t.id,cn:t.n},{merge:true});b.comp=t.id;b.cn=t.n}
   await fm.deleteDoc(fm.doc(FB.db,'comps',e.id));d.comps=d.comps.filter(c=>c.id!==e.id);S.lb.comp=t.id;e.busy=false;S.lb.mode='list';R()}
  catch(x){e.busy=false;e.err='No se pudo fusionar del todo. Recarga e inténtalo de nuevo.';R()}};
 window.lbEdCDel=async()=>{const e=S.lb.ec;if(!ADM()||!e||e.busy)return;const d=S.lb.data;if(d.bats.some(b=>b.comp===e.id)){e.err='Tiene batallas: fusiónala o borra antes sus batallas.';return R()}
  if(!confirm('¿Borrar la competición «'+(compOf(e.id)||{}).n+'»?'))return;
  try{const fm=FB.fm;await fm.deleteDoc(fm.doc(FB.db,'comps',e.id));d.comps=d.comps.filter(c=>c.id!==e.id);S.lb.comp=null;S.lb.mode='list'}catch(x){e.err='No se pudo borrar.'}R()};
 window.lbEdBSave=async()=>{const e=S.lb.eb;if(!ADM()||!e||e.busy)return;const d=S.lb.data,c=compOf(e.comp),a=e.a.trim(),b=e.b.trim(),y=parseInt(e.y,10);
  if(!c){e.err='Elige la competición.';return R()}
  if(!FASES.includes(e.fs)){e.err='Elige la fase: '+FASES.join(', ')+'.';return R()}
  if(!a||!b){e.err='Escribe el nombre de los dos MCs.';return R()}
  if(!(y>=1990&&y<=thisYear()+1)){e.err='Escribe un año válido (de 4 cifras).';return R()}
  let yt='';if(e.yt.trim()){const m=e.yt.trim().match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)||e.yt.trim().match(/^([\w-]{11})$/);if(!m){e.err='Ese link no parece de YouTube.';return R()}yt=m[1]}
  e.err='';e.busy=true;R();
  try{const fm=FB.fm,up={a,b,comp:c.id,cn:c.n,y,fs:e.fs,r:e.r.trim(),yt,lg:e.lg||'es'};await fm.setDoc(fm.doc(FB.db,'libres',e.id),up,{merge:true});
   Object.assign(d.bats.find(x=>x.id===e.id),up);e.busy=false;S.lb.mode='list';R()}
  catch(x){e.busy=false;e.err='No se pudo guardar. Inténtalo de nuevo.';R()}};
 window.lbDel=async id=>{if(!confirm('¿Borrar esta batalla para todos? Los votos que ya tenga se quedan guardados en el perfil de quien votó.'))return;
  try{if(!ADM()&&((S.lb.data.bats.find(x=>x.id===id)||{}).uid!==(S.me||{}).uid))return;const fm=FB.fm;await fm.deleteDoc(fm.doc(FB.db,'libres',id));S.lb.data.bats=S.lb.data.bats.filter(x=>x.id!==id)}catch(e){S.lb.errL='No se pudo borrar.'}R()};
 const key=(c,y,r,a,b)=>[nrm(c),y,nrm(r),nrm(a),nrm(b)].join('|'),keyS=(c,y,r,a,b)=>[nrm(c),y,nrm(r),...[nrm(a),nrm(b)].sort()].join('|');
 window.lbSave=async function(){const B2=S.lb,f=B2.f;if(f.busy)return;if(!S.me)return openAuth('in');
  const a=f.a.trim(),b=f.b.trim(),y=parseInt(f.y,10),r=f.r.trim();
  const cn=f.cid?(compOf(f.cid)||{}).n:(f.nc?f.nc.n.trim():'');
  if(!cn){f.err='Elige la competición o añade una nueva.';return R()}
  if(!FASES.includes(f.fs)){f.err='Elige la fase: Regional, Nacional, Internacional, Repesca u Otro.';return R()}
  if(!a||!b){f.err='Escribe el nombre de los dos MCs.';return R()}
  if(!(y>=1990&&y<=thisYear()+1)){f.err='Escribe un año válido (de 4 cifras).';return R()}
  let yt='';if(f.yt.trim()){const m=f.yt.trim().match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)||f.yt.trim().match(/^([\w-]{11})$/);if(!m){f.err='Ese link no parece de YouTube. Déjalo vacío o revisa el link.';return R()}yt=m[1]}
  f.err='';f.busy=true;R();
  try{const fm=FB.fm,d=B2.data||{comps:[],bats:[]};let cid=f.cid;
   if(!cid){const ex=d.comps.find(c=>nrm(c.n)===nrm(cn));
    if(ex)cid=ex.id;else{const nc=f.nc,doc={n:cn,nk:nrm(cn),c:nc.c||'',lg:nc.lg||'',img:nc.img||'',uid:S.me.uid,u:S.me.u,ts:Date.now()};const ref=await fm.addDoc(fm.collection(FB.db,'comps'),doc);cid=ref.id;d.comps.push(Object.assign({id:cid},doc))}}
   const k=keyS(cn,y,r,a,b);let bat=d.bats.find(x=>keyS(x.cn,x.y,x.r,x.a,x.b)===k);
   if(!bat){const doc={a,b,comp:cid,cn,y,fs:f.fs,r,yt,lg:f.lg||'es',uid:S.me.uid,u:S.me.u,ts:Date.now()};const ref=await fm.addDoc(fm.collection(FB.db,'libres'),doc);bat=Object.assign({id:ref.id},doc);d.bats.push(bat)}
   else if(!bat.yt&&yt&&bat.uid===S.me.uid){bat.yt=yt;try{await fm.setDoc(fm.doc(FB.db,'libres',bat.id),{yt},{merge:true})}catch(e){}}
   B2.data=d;f.busy=false;B2.mode='list';lbVote(bat.id)}
  catch(e){f.busy=false;f.err='No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.';R()}};
})();
