/* ===== Admin · Tienda: precios, nombres, ocultar artículos y precio de los sobres =====
   Se guarda en config/shop y se aplica encima del catálogo base (SHOP) y de los precios del álbum al cargar la app. */
(function(){
 if(typeof SHOP==='undefined'||typeof ADM_TABS==='undefined'||typeof ALB_P==='undefined')return;
 const TN=window.TN={ov:{},alb:{},orig:{},d:{},da:{},loaded:false,busy:false,msg:'',open:{}};
 if(!ADM_TABS.some(x=>x[0]==='tnd'))ADM_TABS.push(['tnd','🛒 Tienda']);
 const num=(v,mn,mx)=>{const n=Math.round(+v);return isFinite(n)&&n>=mn&&n<=mx?n:null};
 function apply(){
  SHOP.forEach(it=>{if(!it||!it.id)return;if(!TN.orig[it.id])TN.orig[it.id]={p:it.p,n:it.n};const o=TN.orig[it.id],v=TN.ov[it.id]||{};
   it.p=v.p!=null?v.p:o.p;it.n=v.n?String(v.n).slice(0,40):o.n;it.off=!!v.off});
  const a=TN.alb||{};ALB_P=num(a.p,1,100000)||ALB_P0;ALB_P10=num(a.p10,1,1000000)||ALB_P10_0}
 async function load(){try{const fm=FB.fm,d=await fm.getDoc(fm.doc(FB.db,'config','shop'));
   if(d.exists()){const x=d.data();TN.ov=JSON.parse(x.ov||'{}')||{};TN.alb=JSON.parse(x.alb||'{}')||{}}
   TN.loaded=true;apply();R()}catch(e){console.error('tienda',e)}}
 TN.load=load;TN.apply=apply;
 if(typeof calSync==='function'){const _cs=calSync;calSync=async function(){const r=await _cs.apply(this,arguments);load();return r}}
 else setTimeout(load,1500);
 const write=async()=>{const fm=FB.fm;await fm.setDoc(fm.doc(FB.db,'config','shop'),{ov:JSON.stringify(TN.ov),alb:JSON.stringify(TN.alb),ts:Date.now(),by:(S.me&&S.me.uid)||null})};
 const items=()=>SHOP.filter(x=>x&&x.id);
 TN.set=(id,k,v)=>{(TN.d[id]=TN.d[id]||{})[k]=v};
 TN.seta=(k,v)=>{TN.da[k]=v};
 TN.tog=k=>{TN.open[k]=!TN.open[k];R()};
 TN.off=(id,on)=>{(TN.d[id]=TN.d[id]||{}).off=on};
 TN.save=async()=>{if(!isAdmin()||TN.busy)return;
  const ov=JSON.parse(JSON.stringify(TN.ov)),alb=JSON.parse(JSON.stringify(TN.alb));
  try{
   Object.keys(TN.d).forEach(id=>{const o=TN.orig[id];if(!o)return;const d=TN.d[id],v=Object.assign({},ov[id]||{});
    if('p' in d){const p=num(d.p,1,100000);if(p==null)throw new Error('Precio no válido en «'+o.n+'» (entre 1 y 100000).');if(p!==o.p)v.p=p;else delete v.p}
    if('n' in d){const n=String(d.n||'').trim();if(!n)throw new Error('El nombre no puede estar vacío.');if(n!==o.n)v.n=n.slice(0,40);else delete v.n}
    if('off' in d){if(d.off)v.off=1;else delete v.off}
    if(Object.keys(v).length)ov[id]=v;else delete ov[id]});
   if('p' in TN.da||'p10' in TN.da){const p=num('p' in TN.da?TN.da.p:ALB_P,1,100000),p10=num('p10' in TN.da?TN.da.p10:ALB_P10,1,1000000);
    if(p==null||p10==null)throw new Error('Precio de sobres no válido.');
    const a={};if(p!==ALB_P0)a.p=p;if(p10!==ALB_P10_0)a.p10=p10;Object.keys(alb).forEach(k=>delete alb[k]);Object.assign(alb,a)}
  }catch(e){TN.msg=e.message;return R()}
  const pv=[TN.ov,TN.alb];TN.ov=ov;TN.alb=alb;TN.busy=true;TN.msg='';
  try{await write();apply();TN.d={};TN.da={};TN.msg='Guardado. Ya lo ven todos.'}catch(e){TN.ov=pv[0];TN.alb=pv[1];apply();TN.msg='No se pudo guardar: '+((e&&(e.code||e.message))||'error')}
  TN.busy=false;R()};
 TN.reset=async()=>{if(!isAdmin()||TN.busy||!confirm('¿Devolver TODA la tienda (precios, nombres y artículos ocultos) a los valores originales?'))return;
  const pv=[TN.ov,TN.alb];TN.ov={};TN.alb={};TN.busy=true;
  try{await write();apply();TN.d={};TN.da={};TN.msg='Tienda restaurada.'}catch(e){TN.ov=pv[0];TN.alb=pv[1];apply();TN.msg='No se pudo guardar.'}
  TN.busy=false;R()};
 const IN='padding:8px;border-radius:10px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit;box-sizing:border-box';
 const row=it=>{const o=TN.orig[it.id]||{p:it.p,n:it.n},ch=TN.ov[it.id]&&Object.keys(TN.ov[it.id]).length;
  return `<div style="display:flex;gap:8px;align-items:center;padding:8px 0;border-top:1px dashed var(--bd)"><input value="${esc(it.n)}" onchange="TN.set('${esc(it.id)}','n',this.value)" style="${IN};flex:1 1 auto;min-width:0" aria-label="Nombre"><input type="number" min="1" max="100000" inputmode="numeric" value="${it.p}" onchange="TN.set('${esc(it.id)}','p',this.value)" style="${IN};width:78px;flex:0 0 auto" aria-label="Precio"><label style="display:flex;flex-direction:column;align-items:center;font-size:10px;gap:2px;flex:0 0 auto"><input type="checkbox" ${it.off?'checked':''} onchange="TN.off('${esc(it.id)}',this.checked)" style="width:20px;height:20px;margin:0">oculto</label></div>${ch?`<div class="mu" style="font-size:11px;margin:-4px 0 4px">Original: ${esc(o.n)} · ${o.p}</div>`:''}`};
 window.tiendaAdminV=function(){
  const cats=Object.keys(SHOP_NM||{}),by=k=>items().filter(x=>x.k===k);
  const alb=`<div class="card"><b>🃏 Sobres de cromos</b><div class="mu" style="font-size:12px;margin:4px 0 10px">Precio de abrir 1 sobre y del pack de 10 (con épica o mejor garantizada).</div>
   <div style="display:flex;gap:10px"><label style="flex:1;font-size:12px">1 sobre<input type="number" min="1" value="${ALB_P}" onchange="TN.seta('p',this.value)" style="${IN};width:100%;margin-top:4px"></label><label style="flex:1;font-size:12px">Pack de 10<input type="number" min="1" value="${ALB_P10}" onchange="TN.seta('p10',this.value)" style="${IN};width:100%;margin-top:4px"></label></div></div>`;
  const secs=cats.map(k=>{const l=by(k);if(!l.length)return '';const op=!!TN.open[k];
   return `<div class="card"><button class="btn s" style="margin:0;width:100%;text-align:left" onclick="TN.tog('${k}')" aria-expanded="${op}">${esc(SHOP_NM[k])} · ${l.length} ${op?'▴':'▾'}</button>${op?l.map(row).join(''):''}</div>`}).join('');
  return `<div class="sec"><span>Tienda</span></div>
   <div class="mu" style="margin:0 2px 10px;font-size:12.5px">Cambia precios y nombres, u oculta un artículo (lo que ya compraron los usuarios se lo quedan). Los cambios se aplican a todos al guardar.</div>
   ${alb}${secs}
   ${TN.msg?`<div class="card" style="color:var(--ac)">${esc(TN.msg)}</div>`:''}
   <button class="btn" onclick="TN.save()" ${TN.busy?'disabled':''}>${TN.busy?'Guardando…':'Guardar cambios'}</button>
   <button class="btn s" style="margin-top:8px" onclick="TN.reset()">Restaurar tienda original</button>`};
})();
