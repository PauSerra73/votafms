/* ===== Planillas, colores de la app y boost (recuperado del historial) ===== */
const PL_D=[
 {id:'asfalto',n:'Asfalto',c:['#64748B','#94A3B8'],r:6,m:14,h:'linear-gradient(90deg,#334155,#64748B)'},
 {id:'cemento',n:'Cemento',c:['#A8A29E','#FACC15'],r:4,m:14,h:'linear-gradient(rgba(0,0,0,.58),rgba(0,0,0,.58)),repeating-linear-gradient(-45deg,#FACC15 0 12px,#1C1917 12px 24px)'},
 {id:'neon',n:'Neón Callejero',c:['#22D3EE','#E879F9'],r:10,m:18,h:'linear-gradient(90deg,#0F172A,#1E1B4B)',p:'linear-gradient(color-mix(in srgb,var(--ac) 9%,transparent) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,color-mix(in srgb,var(--ac2) 9%,transparent) 1px,transparent 1px) 0 0/24px 24px',fx:'fx-glow'},
 {id:'barrio',n:'Barrio',c:['#B45309','#F59E0B'],r:10,m:22,h:'linear-gradient(90deg,#7C2D12,#B45309)',p:'repeating-linear-gradient(0deg,transparent 0 17px,color-mix(in srgb,var(--ac) 14%,transparent) 17px 18px)'},
 {id:'graffiti',n:'Graffiti',c:['#A855F7','#EC4899'],r:14,m:24,h:'radial-gradient(circle at 18% 30%,rgba(255,255,255,.28) 0 6px,transparent 7px),radial-gradient(circle at 72% 72%,rgba(255,255,255,.2) 0 10px,transparent 11px),radial-gradient(circle at 90% 20%,rgba(255,255,255,.18) 0 5px,transparent 6px),linear-gradient(90deg,#7E22CE,#DB2777)',p:'radial-gradient(circle,color-mix(in srgb,var(--ac2) 16%,transparent) 1.5px,transparent 2px) 0 0/16px 16px'},
 {id:'vinilo',n:'Vinilo',c:['#6366F1','#A78BFA'],r:18,m:24,h:'repeating-radial-gradient(circle at 88% 50%,rgba(255,255,255,.12) 0 2px,transparent 2px 7px),linear-gradient(90deg,#1E1B4B,#4338CA)'},
 {id:'plata',n:'Plata Fría',c:['#94A3B8','#7DD3FC'],r:12,m:20,hx:'#0F172A',lh:1,h:'linear-gradient(135deg,#E2E8F0,#94A3B8 45%,#F1F5F9 60%,#94A3B8)'},
 {id:'cypher',n:'Cypher',c:['#14B8A6','#4ADE80'],r:8,m:20,h:'linear-gradient(90deg,#0F766E,#16A34A)',p:'linear-gradient(color-mix(in srgb,var(--ac) 12%,transparent) 1px,transparent 1px) 0 0/22px 22px,linear-gradient(90deg,color-mix(in srgb,var(--ac) 12%,transparent) 1px,transparent 1px) 0 0/22px 22px'},
 {id:'sunset',n:'Sunset Flow',c:['#F97316','#EC4899'],r:16,m:26,h:'linear-gradient(90deg,#F97316,#EC4899,#8B5CF6)'},
 {id:'oro',n:'Oro Sólido',c:['#EAB308','#FDE047'],r:12,m:26,hx:'#1A1300',lh:1,h:'linear-gradient(135deg,#CA8A04,#FDE047 42%,#EAB308 58%,#A16207)',fx:'fx-gold'},
 {id:'escenario',n:'Rojo Escenario',c:['#DC2626','#F87171'],r:12,m:24,h:'radial-gradient(ellipse at 50% -45%,rgba(255,255,255,.4),transparent 62%),linear-gradient(90deg,#7F1D1D,#DC2626)',p:'radial-gradient(ellipse 75% 38% at 50% 0,rgba(255,255,255,.09),transparent)'},
 {id:'ambar',n:'Ámbar Premium',c:['#F59E0B','#FCD34D'],r:6,m:22,hx:'#FDE68A',h:'repeating-linear-gradient(135deg,rgba(255,255,255,.06) 0 2px,transparent 2px 8px),linear-gradient(90deg,#1C1917,#44403C)',fx:'fx-gold'},
 {id:'cristal',n:'Cristal',c:['#22D3EE','#A5F3FC'],r:14,m:24,h:'linear-gradient(135deg,rgba(255,255,255,.32),rgba(255,255,255,.04)),linear-gradient(90deg,#0E7490,#06B6D4)',fx:'fx-shine'},
 {id:'aurora',n:'Aurora',c:['#34D399','#A78BFA'],r:16,m:26,h:'linear-gradient(110deg,#059669,#6366F1,#DB2777,#059669)',fx:'fx-aur'},
 {id:'rey',n:'Rey del Freestyle',c:['#FACC15','#C084FC'],r:14,m:28,h:'linear-gradient(110deg,#6D28D9,#FACC15,#6D28D9)',fx:'fx-aur fx-shine fx-crown'},
 {id:'nx-cian',n:'Neón Cian',c:['#22D3EE','#A5F3FC'],r:12,m:22,h:'linear-gradient(90deg,#042F3A,#0E7490)',fx:'fx-glow'},
 {id:'nx-rosa',n:'Neón Rosa',c:['#F472B6','#FBCFE8'],r:12,m:22,h:'linear-gradient(90deg,#500724,#BE185D)',fx:'fx-glow'},
 {id:'nx-lima',n:'Neón Lima',c:['#A3E635','#ECFCCB'],r:12,m:22,h:'linear-gradient(90deg,#1A2E05,#4D7C0F)',hx:'#0b1400',fx:'fx-glow'},
 {id:'nx-naranja',n:'Neón Naranja',c:['#FB923C','#FED7AA'],r:12,m:22,h:'linear-gradient(90deg,#431407,#C2410C)',fx:'fx-glow'}];
const plOk=(d,i)=>shopOwns('pl_'+d.id);
const plVars=d=>`--ac:${d.c[0]};--ac2:${d.c[1]};--plh:${d.h};--plr:${d.r}px;--plm:${d.m}%;--plx:${d.hx||'#fff'};${d.p?`--plp:${d.p};`:''}`;
const plCls=d=>`pld pld-${d.id}${d.lh?' lh':''}${d.fx?' '+d.fx:''}`;
function plSpec(){const id=S.me&&S.me.pl;if(!id)return {cls:'',style:''};
 const i=PL_D.findIndex(x=>x.id===id);if(i<0||!plOk(PL_D[i],i))return {cls:'',style:''};
 return {cls:plCls(PL_D[i]),style:plVars(PL_D[i])}}
function plAttr(){const sp=plSpec();return sp.cls?` class="${sp.cls}" style="${sp.style}"`:''}
function plBtnH(){if(!S.me)return '';const id=S.me.pl,i=PL_D.findIndex(x=>x.id===id),ok=i>=0&&plOk(PL_D[i],i);
 return `<button class="btn s plbtn" onclick="plOpen()">🎨 <span>Diseño de planilla</span><em>${ok?esc(PL_D[i].n):'Base'}</em></button>`}
function plOpen(){S.plSel=(S.me&&S.me.pl)||'';S.plSheet=true;R()}
function plSelD(){const id=S.plSel==null?((S.me&&S.me.pl)||''):S.plSel;const i=id?PL_D.findIndex(x=>x.id===id):-1;return {i,d:i<0?null:PL_D[i]}}
function plPvH(){const l=curL(),[a1,a2]=accentOf(l),{d}=plSelD();
 const vars=d?plVars(d):`--ac:${a1};--ac2:${a2};--plh:linear-gradient(90deg,${a1},${a2});--plx:${l.tx||'#fff'}`;
 return `<div class="${d?plCls(d):'pld'}" style="${vars}">${d&&d.id==='kratos'?plvHTML(d):`<div class="plv"><div class="plvh"><span>${esc(d?d.n:'Base')}</span></div><div class="plvb"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="plvt"><b></b><b></b></div></div>`}</div>`}
function plFoH(){const cur=(S.me&&S.me.pl)||'',{i,d}=plSelD(),id=d?d.id:'';
 const ok=!d||plOk(d,i),on=cur===id,pr=d?shopP('pl_'+d.id):0;
 const st=d?(ok?(on?'En uso':'Tuyo'):'Se compra en la tienda · '+pr+' monedas'):(on?'En uso':'Color de tu liga');
 return `<div class="plin"><b>${esc(d?d.n:'Base')}</b><em>${esc(st)}</em></div><button class="btn" style="margin:0"${ok&&!on?` onclick="setPl('${id}')"`:(!ok&&d?` onclick="S.plSheet=false;go('tienda')"`:' disabled')}>${on?'En uso':(ok?'Usar este diseño':'Ir a la tienda · <i class="coin"></i> '+pr)}</button>`}
function plPick(id){S.plSel=id;const pv=document.getElementById('plpv'),fo=document.getElementById('plfo');if(!pv||!fo)return R();
 pv.innerHTML=plPvH();fo.innerHTML=plFoH();
 document.querySelectorAll('.pls').forEach(e=>e.classList.toggle('sel',e.dataset.id===id))}
function plSheetH(){const l=curL(),[a1,a2]=accentOf(l),cur=(S.me&&S.me.pl)||'',sd=plSelD().d,sel=sd?sd.id:'';
 const dot=(d,i)=>{const ok=plOk(d,i),on=cur===d.id;
  return `<button class="pls${sel===d.id?' sel':''}${ok?'':' lk'}" data-id="${d.id}" style="--ac:${d.c[0]};--ac2:${d.c[1]}" onclick="plPick('${d.id}')" aria-label="${esc(d.n)}">${ok?(on?'<u>\u2713</u>':''):'<u>\u{1F512}</u>'}</button>`};
 const base=`<button class="pls${sel?'':' sel'}" data-id="" style="--ac:${a1};--ac2:${a2};color:${l.tx||'#fff'}" onclick="plPick('')" aria-label="Base">${cur?'':'<u>\u2713</u>'}Base</button>`;
 return `<div class="ov" onclick="S.plSheet=false;R()"><div class="sh" onclick="event.stopPropagation()"><div class="plh2"><b>Diseño de planilla</b><button class="plx" onclick="S.plSheet=false;R()" aria-label="Cerrar">\u2715</button></div><div id="plpv">${plPvH()}</div><div class="plsw">${base}${PL_D.map(dot).join('')}</div><div id="plfo">${plFoH()}</div></div></div>`}
function plQuickH(){return S.me?`<button class="tbtn plq" onclick="plOpen()" aria-label="Diseño de planilla">🎨</button>`:''}
async function setPl(id){if(!S.me)return;
 if(id){const i=PL_D.findIndex(x=>x.id===id);if(i<0)return;if(!plOk(PL_D[i],i)){S.plSheet=false;go('tienda');return}}
 const prev=S.me.pl||'';S.me={...S.me,pl:id};S.plSheet=false;R();
 try{await B.updateUser(S.me.uid,{pl:id})}catch(e){S.me={...S.me,pl:prev};R();try{achFail('No se pudo guardar el diseño.')}catch(_){}}}
const THEMES=[
 {id:'co',n:'FMS Colombia',c:'#EAB308',c2:'#FDE047',ac:'#EAB308',ac2:'#FDE047',need:0},
 {id:'pe',n:'FMS Perú',c:'#EF4444',c2:'#B91C1C',ac:'#EF4444',ac2:'#FCA5A5',need:2},
 {id:'cl',n:'FMS Chile',c:'#3B82F6',c2:'#1D4ED8',ac:'#3B82F6',ac2:'#93C5FD',need:4},
 {id:'ar',n:'FMS Argentina',c:'#38BDF8',c2:'#2563EB',ac:'#38BDF8',ac2:'#7DD3FC',need:6},
 {id:'mx',n:'FMS México',c:'#22C55E',c2:'#15803D',ac:'#22C55E',ac2:'#86EFAC',need:9},
 {id:'ca',n:'FMS Caribe',c:'#14B8A6',c2:'#0EA5E9',ac:'#14B8A6',ac2:'#5EEAD4',need:12},
 {id:'es',n:'FMS España',c:'#E8334A',c2:'#FDE047',ac:'#F43F5E',ac2:'#FDE047',need:15},
 {id:'in',n:'FMS Internacional',c:'#111113',c2:'#52525B',ac:'#FACC15',ac2:'#FEF08A',tint:'#9CA3AF',need:19},
 {id:'ws',n:'FMS World Series',c:'#7C3AED',c2:'#C084FC',ac:'#8B5CF6',ac2:'#C4B5FD',need:24},
 {id:'nar',n:'Atardecer',c:'#F97316',c2:'#FDBA74',ac:'#F97316',ac2:'#FDBA74',need:0},
 {id:'lim',n:'Lima Neón',c:'#84CC16',c2:'#D9F99D',ac:'#84CC16',ac2:'#D9F99D',need:0},
 {id:'neb',n:'Nebulosa',c:'#DB2777',c2:'#4F46E5',ac:'#EC4899',ac2:'#A5B4FC',need:0},
 {id:'wc',n:'FMS World Cup',c:'#0EA5E9',c2:'#E2E8F0',ac:'#22D3EE',ac2:'#F1F5F9',tint:'#38BDF8',need:0}
];
const themeOk=t=>t.id==='co'||shopOwns('th_'+t.id);
const themeOf=u=>{const t=u&&THEMES.find(x=>x.id===u.tema);if(!t)return THEMES[0];if(S.me&&u.uid&&u.uid===S.me.uid&&!themeOk(t))return THEMES[0];return t};
const _hx=h=>{h=h.replace('#','');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))};
const _mix=(a,b,p)=>{const A=_hx(a),B=_hx(b);return '#'+A.map((v,i)=>Math.round(v*p+B[i]*(1-p)).toString(16).padStart(2,'0')).join('')};
const _hsl=(h,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return '#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')};
const _hue=hx=>{const [r,g,b]=_hx(hx).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}const l=(mx+mn)/2;return [h,d?d/(1-Math.abs(2*l-1))*100:0]};
let _THM=null;
function applyTheme(){
 const id=S.me?themeOf(S.me).id:'co';
 if(id===_THM)return;_THM=id;
 let el=document.getElementById('thm');if(!el){el=document.createElement('style');el.id='thm';document.head.appendChild(el)}
 if(id==='co'){el.textContent='';return}
 const t=THEMES.find(x=>x.id===id),tn=t.tint||t.ac,k='#060606',r=_hx(t.ac).join(','),r2=_hx(t.ac2).join(',');
 const _hs=_hue(tn),_sa=Math.max(20,Math.min(80,_hs[1]*.9));
 const dark=`--bg:${_hsl(_hs[0],_sa,11)};--bg2:${_hsl(_hs[0],_sa,14.5)};--cd:${_hsl(_hs[0],_sa,18)};--cd2:${_hsl(_hs[0],_sa,23)};--navbg:${_hsl(_hs[0],_sa,9)};`;
 el.textContent=`:root{--ac:${t.ac};--ac2:${t.ac2};--acr:${r};--acr2:${r2};--bd:rgba(${r},.24);${dark}}`+(id==='wc'?`.btn:not(.s){animation:wcG 2.4s ease-in-out infinite}@keyframes wcG{50%{box-shadow:0 0 22px rgba(34,211,238,.75),0 8px 20px rgba(${r},.35)}}.hero{background:linear-gradient(115deg,#0369A1,#0EA5E9 22%,#22D3EE 40%,#F8FAFC 50%,#22D3EE 60%,#0EA5E9 78%,#0369A1)!important;background-size:260% 100%!important;animation:wcS 5.5s linear infinite}@keyframes wcS{to{background-position:-260% 0}}.card{border-color:rgba(34,211,238,.28)}body::after{content:'';position:fixed;left:0;right:0;top:0;height:3px;z-index:60;pointer-events:none;background:linear-gradient(90deg,transparent,#22D3EE,#F8FAFC,#22D3EE,transparent);background-size:200% 100%;animation:wcS 3.2s linear infinite}`:'')}
const themeStyle=u=>{const t=themeOf(u);return `--c:${t.c};--c2:${t.c2}`};
function colorTeaser(n){return ''}
async function setTema(id){const t=THEMES.find(x=>x.id===id);if(!t||!S.me)return;
 if(!themeOk(t)){go('tienda');return}
 const prev=S.me.tema;S.me={...S.me,tema:id==='co'?'':id};R();
 try{await B.updateUser(S.me.uid,{tema:id==='co'?'':id})}catch(e){S.me={...S.me,tema:prev};R();achFail('No se pudo guardar el color.')}}

/* ---- boost x2 ---- */
function boostEnd(){const l=shopS().boostLog;return Array.isArray(l)&&l.length?(+l[l.length-1].e||0):0}
function boostOn(){return boostEnd()>Date.now()}
function boostAt(ts){const l=shopS().boostLog;if(!Array.isArray(l))return false;ts=+ts||0;return l.some(w=>ts>=w.s&&ts<w.e)}
function boostLeft(){const t=Math.max(0,Math.ceil((boostEnd()-Date.now())/1000)),d=Math.floor(t/86400),h=Math.floor(t%86400/3600),m=Math.floor(t%3600/60),sc=t%60,P=(n,a,b)=>n+' '+(n===1?a:b);
 if(d)return P(d,'día','días')+(h?' y '+P(h,'hora','horas'):'');if(h)return P(h,'hora','horas')+(m?' y '+m+' min':'');return m?m+' min '+String(sc).padStart(2,'0')+' s':sc+' s'}
function boostBuy(s,it){const hr=3600000*(it.bh||1),now=Date.now(),lg=Array.isArray(s.boostLog)?s.boostLog.slice():[],last=lg[lg.length-1];
 if(last&&last.e>now)lg[lg.length-1]={s:last.s,e:last.e+hr};else lg.push({s:now,e:now+hr});return lg}
/* ---- catálogo de la tienda: colores, planillas y boost ---- */
{const TP={th_pe:80,th_cl:80,th_ar:100,th_mx:100,th_ca:120,th_es:140,th_in:170,th_ws:200,th_wc:260,th_nar:110,th_lim:130,th_neb:320,
 pl_asfalto:60,pl_cemento:80,pl_barrio:100,'pl_nx-cian':120,'pl_nx-rosa':120,'pl_nx-lima':120,'pl_nx-naranja':120,pl_cypher:120,pl_plata:130,pl_neon:140,pl_vinilo:150,pl_graffiti:160,pl_sunset:180,pl_escenario:200,pl_oro:260,pl_ambar:280,pl_cristal:300,pl_aurora:340,pl_rey:450};
 const fix=(id,p)=>/^th_(nar|lim|neb|wc)$/.test(id)?p:Math.round(p*1.1);
 SHOP.push({id:'boost',k:'boost',n:'Boost x2',d:'Durante 1 hora todas tus monedas por votar van al doble. Lo puedes comprar las veces que quieras; si lo compras con el Boost activo, se suma otra hora.',p:275},
  {id:'boost3',k:'boost',n:'Boost x2 · 3 horas',d:'Durante 3 horas todas tus monedas por votar van al doble. Si lo compras con un Boost activo, se suman las 3 horas.',p:660,bh:3});
 THEMES.filter(t=>t.id!=='co').forEach(t=>SHOP.push({id:'th_'+t.id,k:'color',n:t.n,d:'Cambia el color de toda la app. Los demás ven tu tarjeta de perfil con este color.',p:fix('th_'+t.id,TP['th_'+t.id]||100),th:t.id}));
 PL_D.forEach(d=>SHOP.push({id:'pl_'+d.id,k:'pack',n:d.n,d:'Diseño para tu planilla de votación. Solo cambia cómo se ve, no tus puntos.',p:fix('pl_'+d.id,TP['pl_'+d.id]||150),pl:d.id}))}
function persPv(it){
 if(it.k==='boost')return `<div class="shpv"><div style="font-size:42px;line-height:1">⚡</div><b style="font-size:13px">x2 · ${it.bh||1} h</b></div>`;
 if(it.k==='pboost')return `<div class="shpv"><div style="font-size:42px;line-height:1">🏆</div><b style="font-size:13px">Puntos x2 · ${it.bh||1} h</b></div>`;
 if(it.k==='color'){const t=THEMES.find(x=>x.id===it.th);return `<div class="shpv"><i style="display:block;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,${t.c},${t.c2})"></i></div>`}
 const d=PL_D.find(x=>x.id===it.pl);return `<div class="shpv"><div class="${plCls(d)}" style="${plVars(d)}"><div class="plv"><div class="plvh"><span>${esc(d.n)}</span></div><div class="plvb"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="plvt"><b></b><b></b></div></div></div></div>`}
/* ---- ajustes en la app: colores, planilla y hoja de diseño ---- */
{const _r=R;R=function(){try{applyTheme()}catch(e){console.error(e)}_r()}}
const shopP=id=>{const it=SHOP.find(x=>x.id===id);return it?it.p:0};
