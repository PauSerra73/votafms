/* ===== PANEL DE ADMINISTRADOR · navegación por categorías + subpestañas =====
   No cambia el contenido de ninguna pestaña: solo reemplaza la barra de botones por categorías. */
(function(){
 if(typeof adminV!=='function'||typeof ADM_TABS==='undefined'||typeof S==='undefined')return;
 
 const CATS=[
  ['cont','📅','Contenido',['cal','vid','plan','crm','tnd']],
  ['com','👥','Comunidad',['reg','col','ban','msg','com']],
  ['sys','⚙️','Sistema',['mnt','avi','ver']]
 ];
 const lab=t=>{const m=String(t).match(/^([^\p{L}\p{N}]+)\s*(.*)$/u);return m?[m[1].trim(),m[2]]:['',String(t)]};
 const cats=()=>{const have=new Set(ADM_TABS.map(x=>x[0])),known=new Set();CATS.forEach(c=>c[3].forEach(k=>known.add(k)));
  const out=CATS.map(c=>({i:c[0],ic:c[1],n:c[2],ks:c[3].filter(k=>have.has(k))})).filter(c=>c.ks.length);
  const more=ADM_TABS.map(x=>x[0]).filter(k=>!known.has(k));if(more.length)out.push({i:'mas',ic:'✨',n:'Más',ks:more});return out};
 const catOf=k=>{const c=cats().find(x=>x.ks.includes(k));return c?c.i:'cont'};

 if(!document.getElementById('pn-css')){const st=document.createElement('style');st.id='pn-css';
  st.textContent='.pn-cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(66px,1fr));gap:8px;margin:6px 0 10px}'
  +'.pn-cats button{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 4px;border-radius:14px;border:1px solid var(--bd,rgba(255,255,255,.14));background:var(--bg2,rgba(255,255,255,.05));color:var(--tx,inherit);font:inherit;cursor:pointer}'
  +'.pn-cats i{font-style:normal;font-size:22px;line-height:1}.pn-cats b{font-size:12px;font-weight:800}'
  +'.pn-cats button.on{background:var(--ac);color:#111;border-color:transparent}'
  +'.pn-subs{display:flex;gap:6px;overflow-x:auto;padding:2px 0 12px;scrollbar-width:none}.pn-subs::-webkit-scrollbar{display:none}'
  +'.pn-subs button{flex:none;padding:9px 13px;border-radius:999px;border:1px solid var(--bd,rgba(255,255,255,.14));background:transparent;color:var(--tx,inherit);font:700 12.5px/1 inherit;cursor:pointer;white-space:nowrap}'
  +'.pn-subs button.on{background:color-mix(in srgb,var(--ac) 22%,transparent);border-color:var(--ac)}';
  document.head.appendChild(st)}

 function nav(tab){const cs=cats(),cur=cs.find(c=>c.ks.includes(tab))||cs[0],L=Object.fromEntries(ADM_TABS),last=S.admLast||{};
  const top='<div class="pn-cats">'+cs.map(c=>{const go=(last[c.i]&&c.ks.includes(last[c.i]))?last[c.i]:c.ks[0];
   return '<button class="'+(c===cur?'on':'')+'" onclick="pnGo(\''+go+'\')"><i>'+c.ic+'</i><b>'+c.n+'</b></button>'}).join('')+'</div>';
  const sub=cur.ks.length>=1?'<div class="pn-subs">'+cur.ks.map(k=>{const t=lab(L[k]);
   return '<button class="'+(k===tab?'on':'')+'" onclick="pnGo(\''+k+'\')">'+t[0]+' '+esc(t[1])+'</button>'}).join('')+'</div>':'';
  return top+sub}
 window.pnGo=k=>{S.admTab=k;S.admLast=S.admLast||{};S.admLast[catOf(k)]=k;R();try{window.scrollTo(0,0)}catch(e){}};

 /* ---------- el panel ---------- */
 const _prev=adminV;
 adminV=function(){
  const real=S.admTab;
  const h=_prev.apply(this,arguments);
  if(typeof isAdmin==='function'&&!isAdmin())return h;
  const tp=document.createElement('template');tp.innerHTML=h;const kids=[...tp.content.children];
  const bi=kids.findIndex(k=>k.classList&&k.classList.contains('seg')&&String(k.innerHTML).indexOf('admTab(')>=0);
  if(bi<0)return h;
  const tab=ADM_TABS.some(x=>x[0]===real)?real:'cal';
  return kids.slice(0,bi).map(k=>k.outerHTML).join('')+nav(tab)+kids.slice(bi+1).map(k=>k.outerHTML).join('')};
 try{VIEW.admin=adminV}catch(e){}
})();
