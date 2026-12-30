/* ===== 0.18 · Panel de administración renovado =====
   1) (El calendario pasó al Editor de jornadas, editor-jornadas.js.)
   2) Vídeos: Liga → Temporada → Jornada y un campo de link por batalla.
   3) Regalos: dar o quitar monedas, objetos de la tienda y cartas a cualquier usuario.
   Todo se apoya en lo que ya existía (CAL, docs 'videos' y users/{uid}.shop). */
(function(){
 if(typeof adminV!=='function'||typeof CAL==='undefined'||typeof S==='undefined')return;
 const inp='width:100%;margin:0 0 8px;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit';
 const lgName=i=>{const l=L.find(x=>x.i===i);return l?l.n:i};
 const lgOpts=sel=>L.map(l=>`<option value="${l.i}" ${l.i===sel?'selected':''}>${esc(l.n)}</option>`).join('');

 /* ---------- VÍDEOS: Liga → Temporada → Jornada ---------- */
 const gv=()=>S.v18=S.v18||{lg:'',season:'',j:'',val:{},msg:'',busy:false};
 const jn=s=>{const m=String(s).match(/(\d+)/);return m?+m[1]:1e9};
 function vSel(){const D=gv(),rows=vidRows(S.links||{}),lgs=[...new Set(rows.map(r=>r.lg))];
  if(!lgs.includes(D.lg))D.lg=lgs.includes('es')?'es':(lgs[0]||'');
  const seasons=[...new Set(rows.filter(r=>r.lg===D.lg).map(r=>r.season))].sort((a,b)=>b-a);if(!seasons.includes(D.season))D.season=seasons[0]||'';
  const js=[];rows.filter(r=>r.lg===D.lg&&r.season===D.season).forEach(r=>{if(!js.includes(r.j))js.push(r.j)});js.sort((a,b)=>jn(a)-jn(b));if(!js.includes(D.j))D.j=js[0]||'';
  return {D,rows,lgs,seasons,js,cur:rows.filter(r=>r.lg===D.lg&&r.season===D.season&&r.j===D.j)}}
 const vcur=r=>ytIds(r.y).map(i=>'https://youtu.be/'+i).join(' | ');
 const vval=(D,r)=>D.val[r.key]!==undefined?D.val[r.key]:vcur(r);
 function vst(D,r){const v=String(vval(D,r)).trim();if(!v)return ['',''];const ids=ytParse(v);if(!ids.length)return ['bad','⚠'];return ytIds(r.y).join(',')===ids.join(',')?['ok','✓']:['new','●']}
 function vidH(){const {D,rows,lgs,seasons,js,cur}=vSel();
  if(!rows.length)return '<div class="sec"><span>Añadir vídeos por jornada</span></div><div class="card mu">No hay batallas todavía.</div>';
  const nw=cur.filter(r=>vst(D,r)[0]==='new').length,have=cur.filter(r=>r.y).length;
  const sel=(k,arr,lab)=>`<label class="v18l"><span>${lab}</span><select onchange="v18Pick('${k}',this.value)" style="${inp}margin:0">${arr.map(x=>`<option value="${esc(x[0])}" ${x[0]===D[k]?'selected':''}>${esc(x[1])}</option>`).join('')}</select></label>`;
  const jopt=js.map(j=>{const rs=rows.filter(r=>r.lg===D.lg&&r.season===D.season&&r.j===j);return [j,j+' ('+rs.filter(r=>r.y).length+'/'+rs.length+')']});
  return `<div class="sec"><span>Añadir vídeos por jornada</span><span>${have}/${cur.length}</span></div>
  <div class="card"><div class="v18sel">${sel('lg',lgs.map(x=>[x,lgName(x)]),'1 · Liga')}${sel('season',seasons.map(x=>[x,x]),'2 · Temporada')}${sel('j',jopt,'3 · Jornada')}</div>
  <div class="mu" style="margin:10px 0 6px;font-size:12.5px">Pega el link de YouTube de cada batalla. Si pegas varios links a la vez (uno por línea), se reparten solos en orden desde el campo donde pegues.</div>
  ${cur.map(r=>{const st=vst(D,r);return `<div class="v18r"><div class="v18n"><b>${esc(r.a)}</b> <span>vs</span> <b>${esc(r.b)}</b>${r.tipo?` <em>${esc(r.tipo)}</em>`:''}</div><div class="v18f"><input class="v18i" data-k="${esc(r.key)}" value="${esc(vval(D,r))}" placeholder="https://youtu.be/…" oninput="v18In(this)" onpaste="v18Paste(event,this)" autocomplete="off" inputmode="url"><span class="v18s ${st[0]}">${st[1]}</span></div></div>`}).join('')||'<div class="mu">Esta jornada no tiene batallas. Añádelas en la pestaña Jornadas.</div>'}
  <button class="btn sm" style="width:100%;margin-top:10px" onclick="v18Save()" id="v18btn" ${D.busy||!nw?'disabled':''}>${D.busy?'Guardando…':nw?'Guardar '+nw+' link'+(nw===1?'':'s'):'Sin cambios'}</button>
  ${D.msg?`<div class="mu" style="margin-top:8px">${esc(D.msg)}</div>`:''}
  <div class="mu" style="margin-top:8px;font-size:12px">¿Falta una jornada de 2026? Si aún no tiene batallas, créalas antes en Jornadas.</div></div>`}
 window.v18Pick=(k,v)=>{const D=gv();D[k]=v;if(k==='lg'){D.season='';D.j=''}if(k==='season')D.j='';D.msg='';R()};
 function v18Badge(el){const D=gv(),r=vSel().cur.find(x=>x.key===el.dataset.k);if(!r)return;const st=vst(D,r),b=el.parentNode.querySelector('.v18s');if(b){b.className='v18s '+st[0];b.textContent=st[1]}
  const nw=vSel().cur.filter(x=>vst(D,x)[0]==='new').length,bt=document.getElementById('v18btn');if(bt){bt.disabled=!nw||D.busy;bt.textContent=nw?'Guardar '+nw+' link'+(nw===1?'':'s'):'Sin cambios'}}
 window.v18In=el=>{gv().val[el.dataset.k]=el.value;v18Badge(el)};
 window.v18Paste=(ev,el)=>{const t=(ev.clipboardData||window.clipboardData).getData('text')||'',ls=t.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(ls.length<2)return;
  ev.preventDefault();const all=[...document.querySelectorAll('.v18i')],i0=all.indexOf(el);ls.forEach((l,n)=>{const x=all[i0+n];if(!x)return;x.value=l;gv().val[x.dataset.k]=l;v18Badge(x)})};
 window.v18Save=async()=>{const D=gv();if(D.busy||!isAdmin())return;const {cur}=vSel(),todo=cur.filter(r=>vst(D,r)[0]==='new'),bad=cur.filter(r=>vst(D,r)[0]==='bad').length;if(!todo.length)return;
  D.busy=true;D.msg='';R();let ok=0,fail=0;
  const rs=await Promise.allSettled(todo.map(r=>B.setLink(r.key,ytParse(String(vval(D,r)).trim()).join(','))));
  rs.forEach((x,n)=>{const r=todo[n];if(x.status==='fulfilled'){const y=ytParse(String(vval(D,r)).trim()).join(',');S.links=S.links||{};S.links[r.key]=y;delete D.val[r.key];ok++}else{console.error('v18Save',r.key,x.reason);fail++}});
  window._LKc=null;try{localStorage.removeItem('vfms_links')}catch(e){}
  D.busy=false;D.msg=(ok?'✓ '+ok+' link'+(ok===1?'':'s')+' guardado'+(ok===1?'':'s')+'. ':'')+(fail?fail+' no se pudieron guardar. ':'')+(bad?bad+' con link no reconocido (revísalos).':'');R()};

 /* ---------- USUARIOS: ficha con regalos, colaborador y baneo ---------- */
 const gr=()=>S.rg=S.rg||{q:'',uid:null,u:'',shop:null,ban:null,collab:null,adm:false,votes:0,joined:'',msg:'',busy:false,mode:'give',log:[]};
 const giftItems=()=>SHOP.filter(x=>x&&x.id&&!(typeof isBst==='function'&&isBst(x))&&x.k!=='album');
 const KN=(typeof SHOP_NM!=='undefined')?SHOP_NM:{};
 const fdate=t=>{try{return new Date(t).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'})}catch(e){return ''}};
 function regH(){const D=gr(),s=D.shop;
  if(S.rgU===undefined){S.rgU=null;try{B.listUsersFull().then(us=>{S.rgU=us.map(x=>x.u).filter(Boolean).sort((a,b)=>a.localeCompare(b,'es'));R()}).catch(()=>{S.rgU=[]})}catch(e){S.rgU=[]}}
  const head=`<div class="sec"><span>Ficha de usuario</span></div><div class="card"><div class="mu" style="margin:0 0 8px">Busca a alguien por su nombre de usuario y gestiona todo desde aquí: regalos, acceso de colaborador y baneo.</div><div class="row" style="gap:8px"><input id="rg-q" list="rg-dl" value="${esc(D.q)}" placeholder="usuario" autocapitalize="none" autocomplete="off" oninput="S.rg.q=this.value" onkeydown="if(event.key==='Enter')rgFind()" style="${inp}flex:1;margin:0"><button class="btn sm" style="width:auto;margin:0" onclick="rgFind()">Buscar</button></div><datalist id="rg-dl">${(S.rgU||[]).map(u=>`<option value="${esc(u)}">`).join('')}</datalist>${D.msg&&!s?`<div class="mu" style="margin-top:8px">${esc(D.msg)}</div>`:''}</div>`;
  if(!s)return head;
  const own=Array.isArray(s.own)?s.own:[],alb=s.alb&&typeof s.alb==='object'?s.alb:{},nAlb=Object.values(alb).reduce((a,b)=>a+(+b||0),0);
  const items=giftItems(),groups=[...new Set(items.map(x=>x.k))],mode=D.mode==='take'?'take':'give',me=S.me&&S.me.uid===D.uid;
  const tags=[D.adm?'<em class="a18p n">Administrador</em>':'',D.collab?'<em class="a18p n">Colaborador'+(D.collab.cal?' + calendario':'')+'</em>':'',D.ban?'<em class="a18p" style="background:rgba(229,72,77,.25)">Baneado</em>':''].join('');
  const sec=(k,t,body)=>`<details class="card a18det" ${S.rgO&&S.rgO[k]?'open':''} ontoggle="(S.rgO=S.rgO||{})['${k}']=this.open"><summary style="font-size:14.5px">${t}</summary><div style="margin-top:10px">${body}</div></details>`;
  const gifts=`<div class="seg" style="margin:0 0 8px"><button class="${mode==='give'?'on':''}" onclick="S.rg.mode='give';R()">Dar monedas</button><button class="${mode==='take'?'on':''}" onclick="S.rg.mode='take';R()">Quitar monedas</button></div>
  <div class="row" style="gap:8px;margin-bottom:12px"><input id="rg-c" type="number" min="1" inputmode="numeric" placeholder="Cantidad" style="${inp}flex:1;margin:0"><button class="btn sm" style="width:auto;margin:0" onclick="rgCoins()" ${D.busy?'disabled':''}>${mode==='give'?'Dar':'Quitar'}</button></div>
  <div class="mu" style="margin:0 0 4px;font-size:12px">🛍️ Objeto de la tienda</div><div class="row" style="gap:8px;margin-bottom:12px"><select id="rg-i" style="${inp}flex:1;margin:0">${groups.map(g=>`<optgroup label="${esc(KN[g]||g)}">${items.filter(x=>x.k===g).map(x=>`<option value="${esc(x.id)}" ${own.includes(x.id)?'disabled':''}>${esc(x.n)}${own.includes(x.id)?' (ya lo tiene)':''}</option>`).join('')}</optgroup>`).join('')}</select><button class="btn sm" style="width:auto;margin:0" onclick="rgItem()" ${D.busy?'disabled':''}>Dar</button></div>
  <div class="mu" style="margin:0 0 4px;font-size:12px">🃏 Carta del álbum</div><select id="rg-a" style="${inp}margin:0 0 8px">${ALB.map(c=>`<option value="${esc(c.id)}">${esc(c.n)} · ${esc(({com:'Común',rar:'Rara',epi:'Épica',leg:'Legendaria',his:'Histórica'})[c.r]||c.r)}${c.p?' · '+esc(c.p):''}${alb[c.id]?' (tiene '+alb[c.id]+')':''}</option>`).join('')}</select>
  <div class="row" style="gap:8px"><input id="rg-n" type="number" min="1" max="20" value="1" inputmode="numeric" style="${inp}width:80px;flex:none;margin:0" aria-label="Cantidad"><button class="btn sm" style="flex:1;margin:0;white-space:nowrap" onclick="rgCard()" ${D.busy?'disabled':''}>Dar carta</button></div>
  <div class="mu" style="margin-top:10px;font-size:12px">Si el usuario tiene la app abierta, que la recargue para ver el cambio (si guarda algo antes de recargar, puede pisarlo).</div>`;
  const collab=D.adm?'<div class="mu">Es administrador: ya puede hacerlo todo.</div>':`<div class="row" style="gap:8px;align-items:center;margin-bottom:8px"><span style="flex:1">${D.collab?'Es colaborador de vídeos.':'No es colaborador.'}</span><button class="btn s sm" style="width:auto;margin:0" onclick="rgCollab(${D.collab?0:1})" ${D.busy?'disabled':''}>${D.collab?'Quitar acceso':'Dar acceso'}</button></div>${D.collab?`<div class="row" style="gap:8px;align-items:center"><span style="flex:1">Puede editar el calendario.</span><button class="btn s sm" style="width:auto;margin:0" onclick="rgCollabCal(${D.collab.cal?0:1})" ${D.busy?'disabled':''}>${D.collab.cal?'Quitar':'Permitir'}</button></div>`:''}<div class="mu" style="margin-top:8px;font-size:12px">Los colaboradores añaden y corrigen links de vídeos; no ven nada más del panel.</div>`;
  const ban=D.adm?'<div class="mu">No se puede banear a un administrador.</div>':me?'<div class="mu">No puedes banearte a ti mismo.</div>':D.ban?`<div style="margin-bottom:8px">Motivo: <b>${esc(D.ban.r||'')}</b><div class="mu" style="font-size:12px">${D.ban.ts?fdate(D.ban.ts)+' · ':''}por ${esc(D.ban.by||'admin')}</div></div><button class="btn s sm" style="width:100%;margin:0" onclick="rgUnban()" ${D.busy?'disabled':''}>Desbanear</button>`:`<textarea id="rg-br" rows="2" maxlength="300" placeholder="Motivo del baneo (lo verá la persona)" style="${inp}"></textarea><button class="btn sm" style="width:100%;margin:0;background:#E5484D;color:#fff" onclick="rgBan()" ${D.busy?'disabled':''}>🚫 Banear usuario</button>`;
  return head+`<div class="card" style="border-color:var(--ac)"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1;font-size:18px">@${esc(D.u)}</b>${tags}</div>
  <div class="mu" style="margin-top:8px;font-size:12.5px;line-height:1.7">${D.joined?'Desde '+esc(String(D.joined))+' · ':''}${D.votes} votos de liga<br>Monedas extra (regalos y ventas): <b>${(+s.bonus||0).toLocaleString('es')}</b> · Gastadas: <b>${(+s.spent||0).toLocaleString('es')}</b> · ${own.length} objeto${own.length===1?'':'s'} · ${nAlb} carta${nAlb===1?'':'s'}</div></div>
  ${sec('g','🎁 Regalos',gifts)}${sec('c','👥 Colaborador',collab)}${sec('b','🚫 Baneo',ban)}
  ${D.msg?`<div class="card" style="border-color:var(--ac)">${esc(D.msg)}</div>`:''}
  ${D.log.length?`<div class="card"><b>Esta sesión</b>${D.log.slice(-8).reverse().map(x=>`<div class="mu" style="margin-top:6px;font-size:12.5px">${esc(x)}</div>`).join('')}</div>`:''}`}
 window.rgFind=async()=>{const D=gr(),un=String(D.q||'').trim().toLowerCase().replace(/^@/,'');if(!un){D.msg='Escribe un usuario.';return R()}
  D.msg='Buscando…';D.shop=null;R();
  try{const uid=await B.usernameOwner(un);if(!uid||uid==='?'){D.msg='No encontré al usuario «'+un+'».';return R()}
   const [d,adm,cd,vs]=await Promise.all([B.getUser(uid),B.getAdmin(uid),FB.fm.getDoc(FB.fm.doc(FB.db,'collabs',uid)).catch(()=>null),B.votesOfUser(uid).catch(()=>[])]);
   D.uid=uid;D.u=(d&&d.u)||un;D.shop=(d&&d.shop&&typeof d.shop==='object')?d.shop:{own:[],spent:0};D.ban=(d&&d.ban)||null;D.adm=!!adm;D.joined=(d&&d.joined)||'';
   D.collab=cd&&cd.exists()?{cal:!!(cd.data()||{}).cal}:null;D.votes=(vs||[]).filter(v=>v&&!v.free).length;D.msg=''}catch(e){console.error(e);D.msg='No se pudo buscar (error de conexión).'}R()};
 const wrap=async(fn,okMsg)=>{const D=gr();if(!isAdmin()||!D.uid||D.busy)return;D.busy=true;R();
  try{await fn(D);D.msg='✓ '+okMsg;D.log.push('@'+D.u+': '+okMsg)}catch(e){console.error('rg',e);D.msg='No se pudo hacer el cambio ('+((e&&(e.code||e.message))||'error')+').'}D.busy=false;R()};
 async function rgApply(fn,okMsg){return wrap(async D=>{const d=await B.getUser(D.uid),cur=(d&&d.shop&&typeof d.shop==='object')?d.shop:{own:[],spent:0},nx=fn({...cur,own:Array.isArray(cur.own)?[...cur.own]:[]});if(!nx)throw new Error('sin cambios');
   await B.updateUser(D.uid,{shop:nx});D.shop=nx;if(S.me&&S.me.uid===D.uid)S.me={...S.me,shop:nx}},okMsg)}
 window.rgCoins=()=>{const D=gr(),n=Math.floor(+((document.getElementById('rg-c')||{}).value));if(!(n>0)){D.msg='Escribe una cantidad mayor que 0.';return R()}
  if(D.mode==='take'){if(!confirm('¿Quitar '+n+' monedas a @'+D.u+'?'))return;rgApply(s=>({...s,spent:(+s.spent||0)+n}),'Quitadas '+n+' monedas')}
  else rgApply(s=>({...s,bonus:Math.max(0,+s.bonus||0)+n}),'Dadas '+n+' monedas')};
 window.rgItem=()=>{const id=(document.getElementById('rg-i')||{}).value,it=giftItems().find(x=>x.id===id);if(!it)return;
  rgApply(s=>s.own.includes(id)?null:({...s,own:[...s.own,id]}),'Objeto «'+it.n+'» entregado')};
 window.rgCard=()=>{const id=(document.getElementById('rg-a')||{}).value,n=Math.max(1,Math.min(20,Math.floor(+((document.getElementById('rg-n')||{}).value))||1)),c=ALB.find(x=>x.id===id);if(!c)return;
  rgApply(s=>{const a={...(s.alb&&typeof s.alb==='object'?s.alb:{})};a[id]=(+a[id]||0)+n;return {...s,alb:a}},n+' × «'+c.n+'» entregada'+(n===1?'':'s'))};
 window.rgCollab=on=>{const D=gr();if(on)wrap(async D=>{const c=await B.grantCollab(D.u.toLowerCase(),S.me.uid);D.collab={cal:false};S.collabs=undefined},'@'+D.u+' ya es colaborador');
  else{if(!confirm('¿Quitar el acceso de colaborador a @'+D.u+'?'))return;wrap(async D=>{await B.revokeCollab(D.uid);D.collab=null;S.collabs=undefined},'Acceso de colaborador quitado')}};
 window.rgCollabCal=on=>wrap(async D=>{await FB.fm.setDoc(FB.fm.doc(FB.db,'collabs',D.uid),{cal:!!on},{merge:true});D.collab={cal:!!on};S.collabs=undefined},on?'Ahora puede editar el calendario':'Ya no puede editar el calendario');
 window.rgBan=()=>{const D=gr(),r=String((document.getElementById('rg-br')||{}).value||'').trim();if(r.length<3){D.msg='Escribe el motivo del baneo (mínimo 3 letras).';return R()}
  if(!confirm('¿Banear a @'+D.u+'?\n\nMotivo: '+r+'\n\nNo podrá usar la página hasta que lo desbanees.'))return;
  wrap(async D=>{const ban={r:r.slice(0,300),ts:Date.now(),by:(S.me&&S.me.u)||'admin'};await B.updateUser(D.uid,{ban});D.ban=ban;try{usersCacheClear()}catch(e){}S.banL=undefined},'@'+D.u+' fue baneado')};
 window.rgUnban=()=>{const D=gr();if(!confirm('¿Desbanear a @'+D.u+'?'))return;wrap(async D=>{await B.updateUser(D.uid,{ban:null});D.ban=null;try{usersCacheClear()}catch(e){}S.banL=undefined},'@'+D.u+' fue desbaneado')};
 window.regAdminV=()=>regH();

 /* ---------- enganches en el panel ---------- */
 window.vidH=vidH;/* lo muestra el Editor de jornadas (pegar enlaces en bloque) */

 if(!document.getElementById('a18-css')){const st=document.createElement('style');st.id='a18-css';st.textContent=
  '.a18h{display:flex;align-items:center;gap:10px;width:100%;background:none;border:0;padding:0;color:inherit;font:inherit;text-align:left;cursor:pointer}'
 +'.a18t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.a18t b{font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.a18t small{opacity:.65;font-size:12px}'
 +'.a18p{font-style:normal;font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.08)}.a18p.n{background:color-mix(in srgb,var(--ac) 25%,transparent)}.a18p.d{opacity:.7}'
 +'.a18sec{display:flex;justify-content:space-between;font-weight:800;font-size:13px;margin:14px 0 8px;opacity:.85}'
 +'.a18b{display:flex;align-items:center;gap:6px;padding:7px 0;border-top:1px solid var(--bd)}.a18n{flex:1;min-width:0;font-weight:700;font-size:13.5px;overflow:hidden;text-overflow:ellipsis}.a18n.r{text-align:right}'
 +'.a18sc{width:44px!important;margin:0!important;padding:8px 2px!important;text-align:center;border-radius:10px!important;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit}'
 +'.a18add{display:flex;align-items:center;gap:8px;margin:0 0 8px}.a18add input{flex:1;min-width:0;margin:0;padding:12px;border-radius:14px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit}'
 +'.a18det{margin:0 0 4px}.a18det summary{cursor:pointer;font-weight:800;font-size:13px;padding:6px 0}'
 +'.v18sel{display:grid;gap:10px}.v18l span{display:block;font-size:12px;font-weight:800;opacity:.7;margin:0 0 4px}'
 +'.v18r{padding:9px 0;border-top:1px solid var(--bd)}.v18n{font-size:13.5px;margin:0 0 6px}.v18n span{opacity:.55}.v18n em{font-style:normal;font-size:11px;font-weight:800;opacity:.7}'
 +'.v18f{display:flex;align-items:center;gap:8px}.v18f input{flex:1;min-width:0;margin:0;padding:11px;border-radius:12px;background:var(--bg2);color:var(--tx);border:1px solid var(--bd);font:inherit;font-size:13px}'
 +'.v18s{width:22px;text-align:center;font-weight:900}.v18s.ok{color:#4ade80}.v18s.new{color:var(--ac)}.v18s.bad{color:#fbbf24}';
  document.head.appendChild(st)}

 /* Al volver a pintar (sondeo, cambio de pestaña…) no se pierde el cursor: se devuelve el foco al campo que se estaba escribiendo */
 {let _lv=null,_lt=null;const _R=R;R=function(){const a=document.activeElement,ap=document.getElementById('app');let k=null,ss=0,se=0,st=0;const sy=window.scrollY,sx=window.scrollX,keep=S.v==='admin'&&_lv==='admin'&&_lt===S.admTab;
   const dm={};if(keep&&ap){const c={};ap.querySelectorAll('details').forEach(d=>{const sm=d.querySelector(':scope>summary'),t=(sm?sm.textContent:'').trim().slice(0,60);c[t]=(c[t]||0)+1;dm[t+'#'+c[t]]=d.open})}
   if(a&&ap&&ap.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)){const all=[...ap.querySelectorAll(a.tagName)];k={id:a.id||null,tag:a.tagName,n:all.indexOf(a),ph:a.getAttribute('placeholder')||''};try{ss=a.selectionStart;se=a.selectionEnd}catch(e){}st=a.scrollTop||0}
   const r=_R.apply(this,arguments);
   try{if(k){let n=k.id?document.getElementById(k.id):null;if(!n){n=[...document.getElementById('app').querySelectorAll(k.tag)][k.n];if(n&&(n.getAttribute('placeholder')||'')!==k.ph)n=null}
    if(n&&n!==document.activeElement){n.focus({preventScroll:true});try{if(ss!=null)n.setSelectionRange(ss,se)}catch(e){}if(st)n.scrollTop=st}}}catch(e){}
   if(keep){try{const c={};document.getElementById('app').querySelectorAll('details').forEach(d=>{const sm=d.querySelector(':scope>summary'),t=(sm?sm.textContent:'').trim().slice(0,60);c[t]=(c[t]||0)+1;const o=dm[t+'#'+c[t]];if(o!=null&&d.open!==o)d.open=o})}catch(e){}}
   if(keep){try{if(Math.abs(window.scrollY-sy)>2)window.scrollTo(sx,sy)}catch(e){}}_lv=S.v;_lt=S.admTab;
   return r}}
})();
