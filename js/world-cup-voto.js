
/* ===== World Cup: tarjetas ordenadas del voto + video fijo que no se reinicia entre batallas ===== */
(function(){
 const st=document.createElement('style');
 st.textContent='.fbl{margin-top:12px}.fbt{padding:14px;margin-bottom:10px}.fbt .fh{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}.fbt .fh b{font-size:16px;font-weight:900}.fbt .pp{font-size:11px;font-weight:800;padding:3px 10px;border-radius:999px;background:color-mix(in srgb,var(--ac) 18%,transparent);color:var(--ac);white-space:nowrap}.fbt .fs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px}.fbt .fm{min-width:0}.fbt .fm small{display:block;font-size:11px;font-weight:900;letter-spacing:.4px;color:var(--ac);margin-bottom:3px}.fbt .fm.r{text-align:right}.fbt .fm.r small{color:var(--b2,var(--ac2))}.fbt .fm span{display:block;font-size:12px;line-height:1.35;color:var(--mu);font-weight:700;overflow-wrap:anywhere}.fbt .fn{display:flex;align-items:center;gap:6px;font-size:26px;font-weight:900}.fbt .fn i{font-style:normal;opacity:.5;font-size:18px}.fbt .fn b{opacity:.6}.fbt .fn b.w{opacity:1;color:var(--ac)}.fbt .ft{margin-top:12px;padding-top:8px;border-top:1px solid var(--bd)}.fbt .fr{display:grid;grid-template-columns:1fr 52px 52px;gap:6px;padding:5px 0;font-size:12px;align-items:center}.fbt .fl{font-weight:800;letter-spacing:.3px;text-transform:uppercase;color:var(--mu)}.fbt .fv{text-align:center;font-weight:800;padding:3px 0;border-radius:8px;background:color-mix(in srgb,var(--cd) 70%,transparent)}.fbt .fv.w{background:color-mix(in srgb,var(--ac) 22%,var(--cd));color:var(--ac)}';
 document.head.appendChild(st);
 window.wcBC=function(name,pts,e,A,B,rows){
  if(!e)return '';const W=e.w==='a'?A:B,lu=e.lu||{a:[],b:[]};
  const rs=(rows||[]).map(r=>`<div class="fr"><span class="fl">${esc(r.r)}</span><span class="fv${+r.ta>+r.tb?' w':''}">${fmt(r.ta)}</span><span class="fv${+r.tb>+r.ta?' w':''}" style="${+r.tb>+r.ta?'':''}">${fmt(r.tb)}</span></div>`).join('');
  const hd=rs?`<div class="fr" style="padding-bottom:0"><span></span><span class="fv" style="background:none;color:var(--ac)">${A.cd}</span><span class="fv" style="background:none;color:var(--b2,var(--ac2))">${B.cd}</span></div>`:'';
  return `<div class="card fbt"><div class="fh"><b>${esc(name)}</b><span class="pp">${W.f} ${W.cd}${pts?' +'+pts:''}</span></div><div class="fs"><div class="fm"><small>${A.f} ${A.cd}</small><span>${esc((lu.a||[]).join(' + '))}</span></div><div class="fn"><b class="${e.w==='a'?'w':''}">${fmt(e.ta)}</b><i>–</i><b class="${e.w==='b'?'w':''}">${fmt(e.tb)}</b></div><div class="fm r"><small>${B.cd} ${B.f}</small><span>${esc((lu.b||[]).join(' + '))}</span></div></div>${rs?`<div class="ft">${hd}${rs}</div>`:''}</div>`};
 /* video fijo: vive fuera de la página que se redibuja, así no vuelve al inicio al cambiar de batalla */
 const host=document.createElement('div');host.id='wcvid';host.style.cssText='position:fixed;z-index:4;display:none;border-radius:16px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.35);background:#000;border:1px solid var(--bd)';document.body.appendChild(host);
 let key='';
 const want=()=>{if(!(window.wcOn&&window.wcOn()&&S.v==='vote'&&S.bt))return null;const ids=ytIds(S.bt.y);if(!ids.length)return null;const vpi=(S.vpart&&S.vpart.y===S.bt.y&&ids[S.vpart.i])?S.vpart.i:0;return {ids,vpi}};
 function sync(){const w=want();
  if(!w){if(key){host.innerHTML='';key='';host._p=0}host.style.display='none';return}
  const k=S.bt.a+'|'+S.bt.b+'|'+S.bt.y;
  if(k!==key){key=k;host.innerHTML='<iframe id="vpf" src="https://www.youtube-nocookie.com/embed/'+w.ids[w.vpi]+ytQ(S.bt.y,w.vpi)+'" title="Video de la batalla" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0"></iframe>'+vfsBtn()}
  const slot=document.getElementById('wcslot');
  if(!slot){host.style.display='none';if(!host._p){host._p=1;try{const f=host.firstChild;f&&f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}),'*')}catch(e){}}return}
  host._p=0;const r=slot.getBoundingClientRect();
  host.style.display='';host.style.left=r.left+'px';host.style.top=r.top+'px';host.style.width=r.width+'px';host.style.height=r.height+'px'}
 (function loop(){try{sync()}catch(e){}requestAnimationFrame(loop)})();
})();

/* ===== Video grande + planilla flotante (todas las ligas y temporadas) ===== */
(function(){
 const st=document.createElement('style');
 st.textContent='.fp .fp-c{flex:1 1 auto;min-height:0}'
 +'.fp-e{position:absolute;z-index:4;touch-action:none}.fp-e.l,.fp-e.r{top:34px;bottom:30px;width:16px;cursor:ew-resize}.fp-e.l{left:0}.fp-e.r{right:0}'
 +'.fp-e.b{left:30px;right:30px;bottom:0;height:16px;cursor:ns-resize}.fp-e.t{left:30px;right:30px;top:0;height:7px;cursor:ns-resize}'
 +'.fp-e.tl,.fp-e.tr,.fp-e.bl{width:28px;height:28px}.fp-e.tl{left:0;top:0;cursor:nwse-resize}.fp-e.tr{right:0;top:0;cursor:nesw-resize}.fp-e.bl{left:0;bottom:0;cursor:nesw-resize}'
 +'.fp-e.l::after,.fp-e.r::after{content:"";position:absolute;top:50%;width:4px;height:38px;margin-top:-19px;border-radius:4px;background:color-mix(in srgb,var(--ac) 75%,transparent)}.fp-e.l::after{left:3px}.fp-e.r::after{right:3px}'
 +'.fp-e.b::after{content:"";position:absolute;left:50%;bottom:3px;width:38px;height:4px;margin-left:-19px;border-radius:4px;background:color-mix(in srgb,var(--ac) 75%,transparent)}'
 +'.fp-rs{position:absolute;right:0;bottom:0;width:30px;height:30px;cursor:nwse-resize;touch-action:none;z-index:5;background:linear-gradient(135deg,transparent 52%,color-mix(in srgb,var(--ac) 80%,transparent) 52% 60%,transparent 60% 70%,color-mix(in srgb,var(--ac) 80%,transparent) 70% 78%,transparent 78%);border-bottom-right-radius:16px}'
 +'.vfs{position:fixed!important;inset:0!important;width:100%!important;height:100%!important;left:0!important;top:0!important;max-width:none!important;max-height:none!important;margin:0!important;border-radius:0!important;aspect-ratio:auto!important;z-index:1200!important;display:flex!important;background:#000!important;border:0!important;box-shadow:none!important}.vfs iframe{width:100%;height:100%}'
 +'body.vfs-on{overflow:hidden}body.vfs-on .fp{z-index:1210}body.vfs-on .fcoin{z-index:1230}body.vfs-on .ov{z-index:1300}'
 +'.vfsg{position:absolute;top:8px;right:8px;z-index:6;display:none;gap:6px}.vfs .vfsg{display:flex;top:calc(8px + env(safe-area-inset-top,0px));right:calc(8px + env(safe-area-inset-right,0px))}'
 +'.vfsb{border:0;border-radius:999px;padding:7px 12px;font:800 12px/1 inherit;background:rgba(0,0,0,.62);color:#fff;cursor:pointer;backdrop-filter:blur(4px);white-space:nowrap}'
 +'.vfsb .o{display:none}.vfsp{display:none}.vfs .vfsp{display:inline-block}.fl-on .vfsp{display:none!important}';
 document.head.appendChild(st);
 try{S.floatSz=JSON.parse(localStorage.getItem('vfms_fsz')||'{}')||{}}catch(e){S.floatSz={}}
 let on=false,prev=false,native=false;
 const FS=()=>document.fullscreenElement||document.webkitFullscreenElement;
 const el=()=>{const f=document.getElementById('vpf');return f?f.parentElement:null};
 window.vfsBtn=()=>'<span class="vfsg"><button type="button" class="vfsb" onclick="vfsToggle()" aria-label="Salir del video grande"><span class="o">⛶</span><span class="c">✕ Salir</span></button><button type="button" class="vfsb vfsp" onclick="openFloat()" aria-label="Mostrar planilla">📋 Planilla</button></span>';
 function goNative(){const d=document.documentElement,rq=d.requestFullscreen||d.webkitRequestFullscreen;
  if(rq&&!FS()){native=true;try{const p=rq.call(d);if(p&&p.catch)p.catch(()=>{native=false})}catch(x){native=false}}}
 function enter(){const e=el();if(!e)return;prev=!!S.float;e.classList.add('vfs');document.body.classList.add('vfs-on');on=true;
  if(!S.float){S.float=true;S.floatMin=false;R()}else renderFloat();
  goNative()}
 function exit(){if(!on)return;on=false;
  document.querySelectorAll('.vfs').forEach(x=>x.classList.remove('vfs'));document.body.classList.remove('vfs-on');
  if(native){native=false;try{if(FS())(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(x){}}
  if(!prev&&S.float)S.float=false;R()}
 window.vfsToggle=()=>on?exit():enter();
 /* Botón normal de YouTube: si la planilla flotante está activa, el video grande la conserva encima */
 function fsc(){const fe=FS();
  if(fe&&fe.id==='vpf'&&S.v==='vote'){
   const e=fe.parentElement;if(!e)return;
   if(!on)prev=!!S.float;
   on=true;native=false;e.classList.add('vfs');document.body.classList.add('vfs-on');if(S.float)renderFloat();
   let ex;try{ex=(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(x){}
   if(ex&&ex.then)ex.then(goNative,()=>{});else setTimeout(goNative,60);
   return}
  if(!fe&&on&&native){native=false;exit()}}
 document.addEventListener('fullscreenchange',fsc);document.addEventListener('webkitfullscreenchange',fsc);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&on&&!FS())exit()});
 setInterval(()=>{if(!on)return;const e=el();if(!e||!e.classList.contains('vfs')||S.v!=='vote')exit()},600);
 window.addEventListener('resize',()=>{if(S.float)renderFloat()});
})();
