
(function(){
const NAME='Salón de la Historia',IC='🏛️';window.HX_NAME=NAME;window.HX_IC=IC;
const H={rooms:[],room:null,add:false,inRoom:false,showMem:false,owner:null,members:{},season:null,lg:null,votes:[],loaded:'',loading:0,up:null,msg:'',err:'',det:false,detB:{}};
try{let rs=JSON.parse(localStorage.getItem('vfms_hxrooms')||'null');if(!Array.isArray(rs))rs=[];const o=JSON.parse(localStorage.getItem('vfms_hxroom')||'null');if(o&&o.code&&!rs.some(x=>x&&x.code===o.code))rs.push(o);H.rooms=rs.filter(x=>x&&x.code);const c=localStorage.getItem('vfms_hxcur');H.room=H.rooms.find(x=>x.code===c)||H.rooms[0]||null}catch(e){}
const saveRooms=()=>{if(synced&&S.me)F().updateDoc(F().doc(D(),'users',S.me.uid),{hx:H.rooms.map(x=>({code:x.code,n:x.n}))}).catch(e=>console.error(e));try{localStorage.setItem('vfms_hxrooms',JSON.stringify(H.rooms));localStorage.removeItem('vfms_hxroom');if(H.room)localStorage.setItem('vfms_hxcur',H.room.code);else localStorage.removeItem('vfms_hxcur')}catch(e){}};
const canHx=()=>!!S.me;window.canHx=canHx;
const synced=true;
const F=()=>FB.fm,D=()=>FB.db,rref=c=>F().doc(D(),'hx_rooms',c);
const gen=()=>{const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<6;i++)s+=A[Math.floor(Math.random()*A.length)];return s};
const num=x=>{const n=parseFloat(String(x==null?'':x).replace(',','.'));return isNaN(n)?null:n};
const hxLgs=()=>L.filter(l=>(SEASON_OPTS[l.i]||[]).length).map(l=>l.i);
const hxSeas=lg=>(SEASON_OPTS[lg]||[]).map(o=>o[0]).sort((a,b)=>b-a);
const hxSL=y=>y==='2021'?'2021/22':y;
function pick(){const lgs=hxLgs();if(!H.lg||!lgs.includes(H.lg))H.lg=lgs[0];const s=hxSeas(H.lg);if(!H.season||!s.includes(H.season))H.season=s[0];return {s,lgs}}
/* --- tabla: promedio del grupo, igual que Comunidad (directa 3/0 · réplica 2/1 · empate 1/1 · PTB desempata) --- */
function table(vs){const B={};vs.forEach(v=>(B[v.bk]=B[v.bk]||[]).push(v));const T={};
 const add=n=>T[nrm(n)]=T[nrm(n)]||{n,pts:0,w:0,l:0,ptb:0,j:0};
 Object.values(B).forEach(g=>{const f=g[0];if(nrm(f.a)===nrm(f.b))return;const A=add(f.a),Z=add(f.b),ka=nrm(f.a);let sa=0,sb=0,wa=0,wb=0,d=0,r=0;
  g.forEach(v=>{const fl=nrm(v.a)!==ka;sa+=fl?v.tb:v.ta;sb+=fl?v.ta:v.tb;const w=v.w==='a'?(fl?'b':'a'):v.w==='b'?(fl?'a':'b'):'';if(w==='a')wa++;else if(w==='b')wb++;v.k==='r'?r++:d++});
  const n=g.length,pa=sa/n,pb=sb/n;A.j++;Z.j++;A.ptb+=pa;Z.ptb+=pb;
  const w=wa!==wb?(wa>wb?'a':'b'):pa!==pb?(pa>pb?'a':'b'):'';if(!w){A.pts++;Z.pts++;return}
  const W=w==='a'?A:Z,Q=w==='a'?Z:A,dir=d>r;W.w++;W.pts+=dir?3:2;Q.l++;Q.pts+=dir?0:1});
 return Object.values(T).sort((x,y)=>y.pts-x.pts||y.w-x.w||y.ptb-x.ptb||x.n.localeCompare(y.n))}

/* --- subir votación: captura -> IA lee -> revisas -> guardas --- */
window.hxUp=()=>{H.up={rows:[{a:'',b:'',ta:null,tb:null,k:'d',w:''}],busy:false,err:''};R()};window.hxCancel=()=>{H.up=null;R()};
window.hxAdd=()=>{H.up.rows.push({a:'',b:'',ta:null,tb:null,k:'d',w:''});R()};
window.hxRow=(i,f,v)=>{const r=H.up.rows[i];r[f]=(f==='ta'||f==='tb')?num(v):v;if((f==='ta'||f==='tb')&&r.ta!=null&&r.tb!=null&&r.ta!==r.tb)r.w=r.ta>r.tb?'a':'b'};
window.hxSet=(i,f,v)=>{H.up.rows[i][f]=v;R()};window.hxDrop=i=>{H.up.rows.splice(i,1);R()};
window.hxSave=async()=>{const u=H.up;if(!u||u.busy)return;const rows=u.rows.filter(r=>r.a.trim()&&r.b.trim()&&r.ta!=null&&r.tb!=null);
 if(!rows.length){u.err='Añade al menos una batalla con los dos nombres y los PTB.';return R()}
 if(rows.some(r=>!r.w)){u.err='Hay empates de PTB: marca quién ganó en la réplica.';return R()}
 u.busy=true;R();const sl=H.season+'|'+H.lg;
 try{await Promise.all(rows.map(r=>{const a=r.a.trim().slice(0,30),b=r.b.trim().slice(0,30),bk=[nrm(a),nrm(b)].sort().join('-').replace(/[^a-z0-9-]/g,'')||'x';
   return F().setDoc(F().doc(D(),'hx_rooms',H.room.code,'votes',S.me.uid+'__'+H.season+'_'+H.lg+'__'+bk),{uid:S.me.uid,u:S.me.u||'?',sl,bk,a,b,ta:r.ta,tb:r.tb,k:r.k,w:r.w,ts:Date.now()})}));
  H.msg='✓ Se subieron '+rows.length+(rows.length===1?' batalla':' batallas')+'. La tabla ya se actualizó.';H.up=null;await load()}
 catch(e){u.busy=false;u.err='No se pudo guardar. Inténtalo de nuevo.';R()}};
window.hxDel=async id=>{if(!confirm('¿Quitar tu votación de esta batalla?'))return;try{await F().deleteDoc(F().doc(D(),'hx_rooms',H.room.code,'votes',id));H.votes=H.votes.filter(v=>v.id!==id)}catch(e){H.err='No se pudo quitar.'}R()};
/* --- detalle de votos por batalla: solo para el creador de la sala; se actualiza en vivo mientras está abierto --- */
let W=null;
function stopW(){if(W){try{W.u()}catch(e){}W=null}}
function watch(k){if(!H.room)return;const key=H.room.code+'|'+k;if(W&&W.k===key)return;stopW();
 try{const u=F().onSnapshot(F().query(F().collection(D(),'hx_rooms',H.room.code,'votes'),F().where('sl','==',k)),q=>{if(!W||W.k!==key)return;if(S.v!=='hx'||!H.inRoom||!H.det){stopW();return}H.votes=q.docs.map(d=>({id:d.id,...d.data()}));H.loaded=k;R()},()=>{});W={k:key,u}}catch(e){}}
window.hxDet=()=>{H.det=!H.det;if(!H.det)stopW();R()};
window.hxDetB=bk=>{H.detB[bk]=!H.detB[bk];R()};
function detH(bats){const open=H.det;
 const head=`<button class="hxdt ${open?'on':''}" onclick="hxDet()"><span>🔎 Detalle de votos</span><small>de todos</small><span>${open?'▴':'▾'}</span></button>`;
 if(!open)return head;
 const es=Object.entries(bats);
 if(!es.length)return head+'<div class="card mu" style="text-align:center">Todavía nadie subió votos en esta temporada.</div>';
 const cards=es.map(([bk,g])=>{const f=g[0];let wa=0,wb=0,d=0,r=0;
  const rows=g.map(v=>{const fl=nrm(v.a)!==nrm(f.a),pa=fl?v.tb:v.ta,pb=fl?v.ta:v.tb,sd=v.w?(fl?(v.w==='a'?'b':'a'):v.w):'';
   if(sd==='a')wa++;else if(sd==='b')wb++;v.k==='r'?r++:d++;
   const gan=sd==='a'?f.a:sd==='b'?f.b:'';
   return `<div class="hxvr"><b>@${esc(v.u||'?')}</b><span>${gan?'🏆 <em>'+esc(gan)+'</em> · '+(v.k==='r'?'Réplica':'Directa'):'Sin ganador marcado'}</span><span>PTB: ${esc(f.a)} <em>${fmt(pa)}</em> – <em>${fmt(pb)}</em> ${esc(f.b)}</span></div>`}).join('');
  const op=!!H.detB[bk];
  return `<div class="hxdb"><button class="hxdh" onclick="hxDetB('${esc(bk)}')"><div><b>${esc(f.a)} vs ${esc(f.b)}</b><small>${esc(f.a)} ${wa} – ${wb} ${esc(f.b)} · ${d} directa${d===1?'':'s'} · ${r} réplica${r===1?'':'s'} · ${g.length} voto${g.length===1?'':'s'}</small></div><span>${op?'▴':'▾'}</span></button>${op?`<div class="hxdv">${rows}</div>`:''}</div>`}).join('');
 return head+`<div class="card" style="padding:0">${cards}</div>`}
/* --- pantalla --- */
function upH(){const u=H.up;if(!u)return `<button class="hxup" onclick="hxUp()">✍️ Añadir mi votación</button>`;
 return `<div class="card"><b style="font-size:16px;display:block;margin-bottom:10px">✍️ Añade tu votación</b>
 <div class="sg" style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn s sm" ${u.busy?'disabled':''} onclick="hxAdd()">＋ Añadir otra batalla</button></div>
 ${u.err?`<div class="hxm e" style="margin-top:10px">${esc(u.err)}</div>`:''}
 <div style="margin-top:12px">${u.rows.map((r,i)=>`<div class="hxr"><div class="g2"><input value="${esc(r.a)}" placeholder="MC 1" onchange="hxRow(${i},'a',this.value)"><input value="${r.ta==null?'':r.ta}" inputmode="decimal" placeholder="PTB" onchange="hxRow(${i},'ta',this.value);R()"></div><div class="g2"><input value="${esc(r.b)}" placeholder="MC 2" onchange="hxRow(${i},'b',this.value)"><input value="${r.tb==null?'':r.tb}" inputmode="decimal" placeholder="PTB" onchange="hxRow(${i},'tb',this.value);R()"></div>
 <div class="sg"><button class="hxc ${r.k==='d'?'on':''}" onclick="hxSet(${i},'k','d')">Directa</button><button class="hxc ${r.k==='r'?'on':''}" onclick="hxSet(${i},'k','r')">Réplica</button><button class="hxc ${r.w==='a'?'on':''}" onclick="hxSet(${i},'w','a')">Gana ${esc(r.a||'MC 1')}</button><button class="hxc ${r.w==='b'?'on':''}" onclick="hxSet(${i},'w','b')">Gana ${esc(r.b||'MC 2')}</button><button class="hxc" onclick="hxDrop(${i})">🗑</button></div></div>`).join('')}</div>
 <div style="display:flex;gap:8px;margin-top:6px"><button class="btn" style="flex:1" ${u.busy||!u.rows.length?'disabled':''} onclick="hxSave()">Guardar ${u.rows.length||''}</button><button class="btn s" onclick="hxCancel()">Cancelar</button></div></div>`}
function roomsH(){const rs=H.rooms,cur=H.room&&H.room.code,open=H.add||!rs.length;
 const list=rs.length?`<div class="sec"><span>Mis salas</span><span>${rs.length}</span></div><div class="hxl">${rs.map(r=>{return `<div class="hxk" onclick="hxGo('${esc(r.code)}')"><div><b>${esc(r.n)}</b><small>${esc(r.code)}</small></div><button onclick="event.stopPropagation();hxCopy('${esc(r.code)}')" aria-label="Copiar código">📋</button><button onclick="event.stopPropagation();hxLeave('${esc(r.code)}')" aria-label="Salir de la sala">✕</button></div>`}).join('')}</div>`:'';
 const form=open?`<div class="card hxad"><div class="g2"><input id="hxn" maxlength="24" placeholder="Nombre de tu sala"><button class="btn sm" onclick="hxMake()">Crear</button></div><div class="g2"><input id="hxj" maxlength="8" autocapitalize="characters" placeholder="Código" style="text-transform:uppercase;letter-spacing:3px"><button class="btn s sm" onclick="hxJoin()">Unirme</button></div></div>`:'';
 const tog=rs.length?`<button class="btn s" style="width:100%;margin-bottom:12px" onclick="hxAddT()">${H.add?'Cerrar':'＋ Crear o unirme a una sala'}</button>`:'';
 return list+form+tog}
function view(){const hero=`<div class="hxh"><h2>${IC} ${NAME}</h2></div>`;
 if(!S.me)return hero+'<div class="card mu">Inicia sesión para entrar.</div>';
 const msg=(H.msg?`<div class="hxm">${esc(H.msg)}</div>`:'')+(H.err?`<div class="hxm e">${esc(H.err)}</div>`:'');H.msg='';
 if(!H.room||!H.inRoom)return hero+msg+roomsH();
 const {s,lgs}=pick(),k=H.season+'|'+H.lg;if(H.loaded!==k&&!H.loading)setTimeout(load,0);if(!H.members||!Object.keys(H.members).length)setTimeout(loadRoom,0);
 const l=L.find(x=>x.i===H.lg)||L[0],vs=H.loaded===k?H.votes:[],rows=table(vs),voters=new Set(vs.map(v=>v.uid)).size,bats={};vs.forEach(v=>(bats[v.bk]=bats[v.bk]||[]).push(v));
 const [a1,a2]=accentOf(l),mem=Object.values(H.members||{});
 const roomHero=`<div class="hxh"><button class="hxcode" style="letter-spacing:0" onclick="hxBack()" aria-label="Volver a mis salas">‹</button><h2>${IC} ${esc(H.room.n)}</h2><button class="hxcode" onclick="hxCopy()">${esc(H.room.code)} 📋</button><button class="hxcode" style="letter-spacing:0" onclick="hxMem()">👥 ${mem.length} ${H.showMem?'▴':'▾'}</button></div>`;
 const iOwn=H.owner&&H.owner===S.me.uid;
 const memH=H.showMem?`<div class="card" style="padding:0;margin-bottom:12px">${Object.keys(H.members||{}).map(uid=>`<div class="hxb"><div><b>${esc(H.members[uid])}${uid===H.owner?' 👑':''}${uid===S.me.uid?' (tú)':''}</b></div>${(iOwn||S.admin)&&uid!==S.me.uid?`<button onclick="hxKick('${esc(uid)}')" aria-label="Sacar de la sala">✕</button>`:''}</div>`).join('')||'<div class="hxb"><div>Sin miembros</div></div>'}${(iOwn||S.admin)?`<div class="hxb"><button class="btn s sm" style="width:100%" onclick="hxClean()">🧹 Quitar votos de quienes ya no están en la sala</button></div>`:''}</div>`:'';
 const bl=Object.values(bats).map(g=>{const f=g[0],avg=x=>g.reduce((t,v)=>t+(nrm(v.a)===nrm(f.a)?v[x]:v[x==='ta'?'tb':'ta']),0)/g.length,mine=g.find(v=>v.uid===S.me.uid);
  return `<div class="hxb"><div><b>${esc(f.a)} vs ${esc(f.b)}</b><small>PTB medio ${fmt(Math.round(avg('ta')*10)/10)} – ${fmt(Math.round(avg('tb')*10)/10)} · ${g.length}/${mem.length||g.length} votaron: ${g.map(v=>esc(v.u)).join(', ')}</small></div>${mine?`<button onclick="hxDel('${esc(mine.id)}')" aria-label="Quitar mi voto">✕</button>`:''}</div>`}).join('');
 return roomHero+msg+memH+`<div class="hxs">${lgs.map(i=>{const q=L.find(x=>x.i===i);return `<button class="hxc ${i===H.lg?'on':''}" style="--ac:${accentOf(q)[0]};--ac2:${accentOf(q)[1]}" onclick="hxLg('${i}')">${esc(q.n)}</button>`}).join('')}</div><div class="hxs">${s.map(y=>`<button class="hxc ${y===H.season?'on':''}" style="--ac:${a1};--ac2:${a2}" onclick="hxSeason('${y}')">${hxSL(y)}</button>`).join('')}</div>
 <div class="clg" style="--lc:${a1};--ac:${a1};--ac2:${a2}"><div class="clh"><b>${esc(l.n)} · ${H.season}</b><span>${Object.keys(bats).length} batallas · ${voters} ${voters===1?'votante':'votantes'}</span></div>${rows.length?tablaHTML(rows,l,{noTags:true}):`<div class="card mu" style="text-align:center">${H.loaded===k?'Aún no hay votaciones.':'Cargando…'}</div>`}</div>
 <div style="--ac:${a1};--ac2:${a2}">${upH()}</div>${bl?`<div class="sec"><span>Batallas de esta temporada</span></div><div class="card" style="padding:0">${bl}</div>`:''}${(()=>{if(H.det)setTimeout(()=>watch(k),0);else if(W)setTimeout(stopW,0);return `<div style="--ac:${a1};--ac2:${a2}">${detH(bats)}</div>`})()}`}
/* --- salas: crear, unirse, salir, miembros --- */
const myName=()=>(S.me&&S.me.u)||'?';
const mm=k=>'members.'+k;
async function hxSync(){if(!S.me)return;try{const s=await F().getDoc(F().doc(D(),'users',S.me.uid)),arr=(s.data()||{}).hx;
  if(Array.isArray(arr))arr.forEach(x=>{if(x&&x.code&&!H.rooms.some(r=>r.code===x.code))H.rooms.push({code:x.code,n:x.n||x.code})});
  if(!H.room)H.room=H.rooms[0]||null;try{localStorage.setItem('vfms_hxrooms',JSON.stringify(H.rooms))}catch(e){}}catch(e){console.error(e)}R()}
async function loadRoom(){if(!H.room)return;try{const s=await F().getDoc(rref(H.room.code));
  if(!s.exists()){H.err='Esa sala ya no existe.';H.rooms=H.rooms.filter(r=>r.code!==H.room.code);H.room=H.rooms[0]||null;H.inRoom=false;saveRooms();return R()}
  const d=s.data();H.owner=d.owner||null;H.members=d.members&&Object.keys(d.members).length?d.members:{[S.me.uid]:myName()};
  if(!H.members[S.me.uid]){H.members[S.me.uid]=myName();F().updateDoc(rref(H.room.code),{[mm(S.me.uid)]:myName()}).catch(()=>{})}}
 catch(e){console.error(e);H.members={[S.me.uid]:myName()}}R()}
async function load(){if(!H.room)return;const k=H.season+'|'+H.lg;H.loading++;
 try{const q=await F().getDocs(F().query(F().collection(D(),'hx_rooms',H.room.code,'votes'),F().where('sl','==',k)));H.votes=q.docs.map(d=>({id:d.id,...d.data()}))}
 catch(e){console.error(e);H.votes=[];H.err='No se pudo cargar la tabla.'}
 H.loaded=k;H.loading--;R()}
window.hxGo=code=>{const r=H.rooms.find(x=>x.code===code);if(!r)return;H.room=r;H.inRoom=true;H.members={};H.owner=null;H.votes=[];H.loaded='';H.det=false;H.up=null;stopW();saveRooms();R()};
window.hxBack=()=>{H.inRoom=false;H.up=null;stopW();R()};
window.hxCopy=code=>{const c=code||(H.room&&H.room.code);if(!c)return;try{navigator.clipboard.writeText(c);H.msg='✓ Código '+c+' copiado. Compártelo con tus amigos.'}catch(e){H.msg='Código de la sala: '+c}R()};
window.hxAddT=()=>{H.add=!H.add;R()};
window.hxMem=()=>{H.showMem=!H.showMem;R()};
window.hxMake=async()=>{const n=((document.getElementById('hxn')||{}).value||'').trim();if(!n){H.err='Ponle un nombre a la sala.';return R()}
 try{let code=gen();for(let i=0;i<5&&(await F().getDoc(rref(code))).exists();i++)code=gen();
  await F().setDoc(rref(code),{n:n.slice(0,24),owner:S.me.uid,members:{[S.me.uid]:myName()},ts:Date.now()});
  const r={code,n:n.slice(0,24)};H.rooms.push(r);H.add=false;H.err='';hxGo(code)}catch(e){console.error(e);H.err='No se pudo crear la sala.';R()}};
window.hxJoin=async()=>{const code=((document.getElementById('hxj')||{}).value||'').trim().toUpperCase();if(!code){H.err='Escribe el código de la sala.';return R()}
 try{const s=await F().getDoc(rref(code));if(!s.exists()){H.err='No existe ninguna sala con ese código.';return R()}
  await F().updateDoc(rref(code),{[mm(S.me.uid)]:myName()});
  if(!H.rooms.some(r=>r.code===code))H.rooms.push({code,n:(s.data()||{}).n||code});H.add=false;H.err='';hxGo(code)}catch(e){console.error(e);H.err='No se pudo entrar en la sala.';R()}};
window.hxLeave=async code=>{if(!confirm('¿Salir de esta sala? Tus votos subidos se quedan en ella.'))return;
 try{await F().updateDoc(rref(code),{[mm(S.me.uid)]:F().deleteField()})}catch(e){}
 H.rooms=H.rooms.filter(r=>r.code!==code);if(H.room&&H.room.code===code){H.room=H.rooms[0]||null;H.inRoom=false}saveRooms();R()};
window.hxKick=async uid=>{if(!confirm('¿Sacar a este miembro de la sala?'))return;
 try{await F().updateDoc(rref(H.room.code),{[mm(uid)]:F().deleteField()});delete H.members[uid]}catch(e){H.err='No se pudo sacar al miembro.'}R()};
window.hxClean=async()=>{if(!confirm('¿Borrar los votos de quienes ya no están en la sala?'))return;
 try{const q=await F().getDocs(F().collection(D(),'hx_rooms',H.room.code,'votes'));let n=0;
  for(const d of q.docs){if(!H.members[(d.data()||{}).uid]){await F().deleteDoc(d.ref?F().doc(D(),'hx_rooms',H.room.code,'votes',d.id):null);n++}}
  H.msg='✓ Se quitaron '+n+(n===1?' voto':' votos');H.loaded=''}catch(e){H.err='No se pudo limpiar.'}R()};
window.hxLg=i=>{H.lg=i;H.season=null;H.loaded='';stopW();R()};
window.hxSeason=y=>{H.season=y;H.loaded='';stopW();R()};
VIEW.hx=view;
/* --- enganche con la página --- */
window.hxOpen=()=>{if(!canHx())return;go('hx');hxSync()};
window.hxSync=hxSync;

})();
