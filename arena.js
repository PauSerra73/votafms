/* ===== VotaFMS · Modo Arena (cartas online) =====
   Se carga después de clanes.js. Usa: S, R, FB, B, ALB, ALB_RAR, albCard, albOwn, VIEW, navH, go, ADM_TABS, isAdmin.
   Firestore nuevo: config/arenaModo, arenaQ/{uid}, arenaM/{código}, arenaDecks/{uid}. Datos del usuario: arc (copas), arn (partidas), arl (cartas usadas), ard (mazo). */
(function(){
const ATR={Métricas:4,Respuesta:3,Ingenio:2.5,Punchline:2,Flow:1.5,Coherencia:1,'Puesta en escena':1,'Doble tempo':.5};
const ARS=[['Callejón del Barrio',0,30,0,'#64748b','#1e293b','🧱'],['Plaza de la Rueda',300,30,10,'#22c55e','#14532d','⭕'],['Sótano del Beat',700,32,14,'#a855f7','#3b0764','🔊'],['Parque Cypher',1200,34,18,'#06b6d4','#164e63','🌀'],['Teatro Clandestino',1800,36,22,'#ef4444','#450a0a','🎭'],['Estadio Local',2500,38,26,'#f97316','#431407','🏟️'],['Coliseo de Leyendas',3300,40,30,'#eab308','#422006','🏛️'],['Arena Internacional',4200,42,34,'#3b82f6','#172554','🌎'],['Templo del Micrófono',5200,44,38,'#ec4899','#500724','🎤'],['Trono Dorado',6500,46,42,'#fde047','#713f12','👑']];
/* Regla de cada arena: esa característica gana +4 de fuerza. En la 10 el bono de capitán vale doble. */
const REG=['','Respuesta','Flow','Ingenio','Puesta en escena','Punchline','Métricas','Coherencia','Doble tempo','cap'];
const regla=i=>!REG[i]?'Sin regla especial':REG[i]==='cap'?'👑 El capitán vale doble':'⚡ '+REG[i]+': +4 de fuerza';
const BASE={com:60,rar:70,epi:80,leg:90};
let CFG=null,X={k:{cap:5,quim:5,min:5},c:{}},ld=0,M=null,unsub=null,qun=null,tmr=null,fightRun=0,FN=null;
const VER=8,$=id=>document.getElementById(id),fm=()=>FB.fm,me=()=>S.me&&S.me.uid,sleep=ms=>new Promise(r=>setTimeout(r,ms));
const A=()=>S.ar||(S.ar={scr:'home',r:'',y:'',sel:null,msg:''});
const cfg=()=>CFG||(CFG={pts:{...ATR},ar:ARS.map(a=>({n:a[0],f:a[1],w:a[2],l:a[3]})),bl:45,pk:60,wait:2,ghost:30,pw:{}});
const st=c=>{const x=X.c[c.id]||{};return{m:Math.min((BASE[c.r]||60)+9,Math.max(BASE[c.r]||60,Math.round(+x.m)||BASE[c.r]||60)),a:x.a||''}};
const cards=()=>window.ALB||ALB,byId=id=>cards().find(c=>c.id===id),own=()=>{let o={};try{o=albOwn()||{}}catch(e){}return cards().filter(c=>o[c.id]>0).sort((a,b)=>st(b).m-st(a).m||String(a.n).localeCompare(String(b.n)))};
const cups=()=>+(S.me&&S.me.arc)||0,arIdx=c=>{let i=0;cfg().ar.forEach((a,k)=>{if(c>=a.f)i=k});return i};
const lockN=id=>{const u=S.me||{};return(u.arl&&u.arl[id]!=null&&(+u.arn||0)-u.arl[id]<cfg().wait)};
const nm=c=>String(c.n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
/* ===== Reglas de mazo por arena: cada mazo son 10 cartas y en partida se juegan 5 ===== */
const RK=['leg','epi','rar','com'];
const DECK=[{com:8,rar:2},{com:7,rar:3},{com:6,rar:3,epi:1},{com:5,rar:3,epi:2},{com:4,rar:4,epi:2},{com:4,rar:3,epi:2,leg:1},{com:3,rar:3,epi:3,leg:1},{com:3,rar:3,epi:2,leg:2},{com:2,rar:3,epi:3,leg:2},{com:2,rar:2,epi:3,leg:3}];
const PICK=[{com:4,rar:1},{com:3,rar:2},{com:2,rar:2,epi:1},{com:1,rar:2,epi:2},{rar:3,epi:2},{com:1,rar:1,epi:2,leg:1},{rar:2,epi:2,leg:1},{com:1,rar:1,epi:1,leg:2},{rar:1,epi:2,leg:2},{epi:2,leg:3}];
let cfgOk=0,mig=0;
const ci=i=>Math.max(0,Math.min(9,(+i)|0)),DK=i=>i==='free'?{leg:10,epi:10,rar:10,com:10}:({leg:0,epi:0,rar:0,com:0,...DECK[ci(i)]}),PK=i=>i==='free'?{leg:5,epi:5,rar:5,com:5}:({leg:0,epi:0,rar:0,com:0,...PICK[ci(i)]}),myAr=()=>arIdx(cups());
/* arena de un jugador dentro de la partida (m.ars); si no existe, la de la sala */
const arOf=(u,m=M)=>m?(m.mode==='amigo'?'free':((m.ars&&m.ars[u]!=null)?m.ars[u]:(m.ar||0))):myAr();
/* arena con la que se edita el mazo (en la revancha manda la arena de la partida que acabas de jugar) */
const edAr=()=>{const a=S.ar;return a&&a.room?'free':a&&a.scr==='redeck'&&a.dar!=null?a.dar:myAr()};
const LIMS=i=>i==='free'?[]:RK.filter(r=>DK(i)[r]).map(r=>[r,DK(i)[r]]);
const needTxt=i=>i==='free'?'10 cartas cualesquiera':LIMS(i).map(([r,n])=>n+'× '+ALB_RAR[r][0]).join(', ');
const pkTxt=i=>i==='free'?'5 cartas cualesquiera':RK.filter(r=>PK(i)[r]).map(r=>PK(i)[r]+'× '+ALB_RAR[r][0]).join(', ');
const dkMsg=()=>{const i=myAr();return 'Tu mazo no cumple la Arena '+(i+1)+' ('+cfg().ar[i].n+'). Necesitas 10 cartas distintas: '+needTxt(i)+'. Toca «Cambiar cartas» o «Mazo aleatorio».'};
const okDeck=(a,ai)=>{if(ai==='free'){const q=a.map(byId).filter(Boolean);return a.length===10&&q.length===10&&new Set(q.map(nm)).size===10}const L=DK(ai==null?myAr():ai),cs=a.map(byId).filter(Boolean),n=r=>cs.filter(c=>c.r===r).length;return cs.length===10&&new Set(cs.map(nm)).size===10&&RK.every(r=>n(r)===L[r])};
const okPick=(a,ai)=>{if(ai==='free'){const q=a.map(byId);return q.length===5&&q.every(Boolean)&&new Set(a).size===5}const L=PK(ai),cs=a.map(byId),n=r=>cs.filter(c=>c&&c.r===r).length;return cs.length===5&&RK.every(r=>n(r)===L[r])};
function rndDeck(pool,L){const seen=new Set(),out=[],miss=[],pow=c=>st(c).m+(cfg().pts[st(c).a]||0);
for(const r of RK){if(!L[r])continue;const l=pool.filter(c=>c.r===r).sort((x,y)=>pow(x)-pow(y)),cut=Math.floor(l.length/4),mid=l.slice(cut,l.length-cut),mix=x=>x.map(c=>[Math.random(),c]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);let n=0;
for(const c of [...mix(mid),...mix(l.filter(c=>!mid.includes(c)))]){if(n<L[r]&&!seen.has(nm(c))){seen.add(nm(c));out.push(c.id);n++}}
if(n<L[r])miss.push((L[r]-n)+' de rareza '+ALB_RAR[r][0])}
return{out,miss}}
function rndBal(pool){const g={};RK.forEach(r=>g[r]=[]);pool.map(c=>[Math.random(),c]).sort((p,q)=>p[0]-q[0]).forEach(([,c])=>{if(g[c.r])g[c.r].push(c)});const seen=new Set(),out=[],ord=RK.slice().sort(()=>Math.random()-.5);let more=1;while(out.length<10&&more){more=0;for(const r of ord){if(out.length>=10)break;let c;while((c=g[r].shift())&&seen.has(nm(c)));if(c){seen.add(nm(c));out.push(c.id);more=1}}}return{out,miss:out.length<10?[(10-out.length)+' cartas']:[]}}
function rndFree(pool){const seen=new Set(),out=[];for(const c of pool.map(c=>[Math.random(),c]).sort((p,q)=>p[0]-q[0]).map(p=>p[1])){if(out.length>=10)break;if(!seen.has(nm(c))){seen.add(nm(c));out.push(c.id)}}return{out,miss:out.length<10?[(10-out.length)+' cartas']:[]}}
/* migración: una sola vez por jugador, 5 mazos aleatorios para los 5 slots según su arena */
async function migrate(){const u=S.me;if(!u||mig||+u.ardv>=2||!FB||!FB.db)return;mig=1;
try{const o=own();if(!o.length){mig=0;return}const L=DK(myAr()),ds={};for(let k=0;k<5;k++)ds[k]=rndDeck(o,L).out;
const p={ard:ds[0].slice(),ards:ds,ardn:0,ardv:2};await B.updateUser(me(),p);Object.assign(u,p);
fm().setDoc(fm().doc(FB.db,'arenaDecks',me()),{n:u.u,d:p.ard,ts:Date.now()}).catch(()=>{});R()}catch(e){console.error(e);mig=0}}
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ---- carga de ajustes ---- */
async function load(){if(ld||!FB||!FB.db)return;ld=1;try{const f=fm(),d=await f.getDoc(f.doc(FB.db,'config','arenaModo'));if(d.exists()&&d.data().c){const o=JSON.parse(d.data().c);CFG={...cfg(),...o,pts:{...ATR,...o.pts},ar:cfg().ar.map((a,i)=>({...a,...((o.ar||[])[i]||{})}))}}
const e=await f.getDoc(f.doc(FB.db,'config','economia'));if(e.exists()&&e.data().arena){const s=JSON.parse(e.data().arena);X={k:{...X.k,...s.k},c:s.c||{}}}}catch(x){console.error(x)}cfg();cfgOk=1;migrate();R()}
/* ---- combate determinista (los dos clientes calculan lo mismo con la misma semilla) ---- */
function team(ids,cap,pu){const cs=ids.map(byId),cnt={};cs.forEach(c=>cnt[c.lg]=(cnt[c.lg]||0)+1);return cs.map(c=>({c,cap:c.id===cap,q:cnt[c.lg]>=3,pu:pu&&pu.c===c.id?pu:null}))}
function pw(t,ai){const s=st(t.c),g=REG[ai||0];return s.m+(cfg().pts[s.a]||0)+(g&&s.a===g?4:0)+(t.cap?+X.k.cap*(g==='cap'?2:1):0)+(t.q?+X.k.quim:0)}
function sim(m){const ks=Object.keys(cfg().pts),ta=team(m.pk[m.host],m.cp[m.host],(m.pu||{})[m.host]),tb=team(m.pk[m.guest],m.cp[m.guest],(m.pu||{})[m.guest]),mn=+X.k.min||5;let wa=0,wb=0;const rs=[];
for(let i=0;i<5;i++){const r=rng(m.seed+i*97),A_=ta[i],B_=tb[i],ba0=pw(A_,m.ar),bb0=pw(B_,m.ar),pvA=i?(rs[i-1].aw?1:0):-1,pvB=i?(rs[i-1].aw?0:1):-1,ea_=pbon(A_,i,wa,wb,pvA,ba0,bb0),eb_=pbon(B_,i,wb,wa,pvB,bb0,ba0),xa=ea_-pdeb(B_),xb=eb_-pdeb(A_),p=Math.min(100-mn,Math.max(mn,50+((ba0+xa)-(bb0+xb))*2.5)),aw=r()*100<p;aw?wa++:wb++;
const n=5+Math.floor(r()*3),won=ks.map(k=>({k,v:r()+(ea((aw?A_:B_))===k?2:0)-(ea((aw?B_:A_))===k?1:0)})).sort((x,y)=>y.v-x.v).slice(0,n).map(x=>x.k);
rs.push({a:A_,b:B_,aw,p,ea:ea_,eb:eb_,cs:ks.map(k=>({k,aw:won.includes(k)?aw:!aw,s:56+Math.floor(r()*20)}))})}
return{rs,wa,wb,win:wa>wb?m.host:m.guest}}
/* ---- partida ---- */
const mref=c=>fm().doc(FB.db,'arenaM',c),CODE='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',mkCode=()=>Array.from({length:6},()=>CODE[Math.floor(Math.random()*32)]).join('');
function stop(){if(unsub){try{unsub()}catch(e){}unsub=null}if(qun){try{qun()}catch(e){}qun=null}clearInterval(tmr);fightRun++;FN=null;BG.stop()}
function listen(code){emoSeen=null;if(unsub)unsub();unsub=fm().onSnapshot(mref(code),s=>{if(!s.exists()){if(M&&A().scr!=='res'&&A().scr!=='fight'){A().msg='La sala se cerró.';leave(1)}return}M={code,...s.data()};emoCheck();sync()},()=>{A().msg='Se perdió la conexión.';leave(1)})}
async function put(p){if(M.local){for(const k in p){const q=k.split('.');if(q.length>1){M[q[0]]=M[q[0]]||{};M[q[0]][q[1]]=p[k]}else M[k]=p[k]}ghost();sync();return}try{await fm().updateDoc(mref(M.code),p)}catch(e){console.error(e);A().msg='No se pudo enviar.';R()}}
function rival(){return M.host===me()?M.guest:M.host}
function ghost(){if(!M.local)return;const g=M.guest,r=cards().filter(c=>!!M.d[me()]);const dk=M.d[g];if(!M.bl[g]&&M.d[me()])M.bl[g]=autoBlock(M.d[me()],arOf(me()));if(M.bl[me()]&&!M.pk[g]){const av=dk.filter(i=>!M.bl[me()].includes(i));const p=autoPick(av,arOf(g));M.pk[g]=p.ids;M.cp[g]=p.cap}}
function autoBlock(deck,ai){const out=[];const left=deck.slice();for(const id of left.slice().sort(()=>Math.random()-.5)){if(out.length>=3)break;if(canBlock(deck,out,id,ai))out.push(id)}return out}
function canBlock(deck,bl,id,ai){const c=byId(id);if(!c||(c.r==='leg'&&ai!=='free')||bl.includes(id))return false;const left=deck.filter(i=>!bl.includes(i)&&i!==id).map(byId);return left.filter(x=>x.r===c.r).length>=(ai==='free'?0:(PK(ai)[c.r]||0))}
function autoPick(av,ai){const cs=av.map(byId).sort((a,b)=>st(b).m-st(a).m),need={...PK(ai)},o=[];for(const c of cs)if(o.length<5&&need[c.r]>0){o.push(c);need[c.r]--}o.sort(()=>Math.random()-.5);return{ids:o.map(c=>c.id),cap:cs[0].id}}
function sync(){if(!M)return;const a=A(),m=M,me_=me(),rv=rival();
if(a.scr==='fight'||a.scr==='res')return;
if(!m.d||!m.d[me_]){put({['d.'+me_]:a.deck});a.scr=!m.guest&&!m.local&&m.host===me_?'room':'wait';a.code=m.code;return R()}
if(!m.guest||!m.d[rv]){a.scr=!m.guest&&!m.local&&m.host===me_?'room':'wait';a.code=m.code;return R()}
if((!m.local&&m.v!==VER)||!okDeck(m.d[rv],arOf(rv,m))){const t='Tu rival tiene un mazo o versión antigua. Busca otra partida.';leave();A().msg=t;return R()}
if(!m.bl||!m.bl[me_]){if(a.scr!=='block'){a.scr='block';a.sel=[];a.t=Date.now()+cfg().bl*1000;timer()}return R()}
if(!m.pk||!m.pk[me_]){if(!m.bl[rv]){a.scr='wait';botWait();return R()}if(a.scr!=='pick'){a.scr='pick';a.sel=[];a.cap='';a.pu=null;a.t=Date.now()+cfg().pk*1000;timer()}return R()}
if(!m.pk[rv]){a.scr='wait';botWait();return R()}
clearTimeout(T.fill);
a.scr='fight';a.t=0;R();setTimeout(fight,50)}
function timer(){clearInterval(tmr);tmr=setInterval(()=>{const a=A(),e=$('artm');if(!M||(a.scr!=='block'&&a.scr!=='pick')){clearInterval(tmr);return}const s=Math.max(0,Math.ceil((a.t-Date.now())/1000));if(e)e.textContent=s+'s';if(s<=0){clearInterval(tmr);a.scr==='block'?arOkBlock(1):arOkPick(1)}},400)}
const left=id=>cfg().wait-((+((S.me||{}).arn)||0)-S.me.arl[id]);
const canRest=()=>{const free=own().filter(c=>!lockN(c.id));return RK.every(r=>new Set(free.filter(c=>c.r===r).map(nm)).size>=DK(edAr())[r])};
async function startQ(mode){const a=A();if(!S.me)return openAuth('create');if(!okDeck(S.me.ard||[]))return(a.msg=dkMsg(),R());
{const used=S.me.ard.filter(id=>byId(id)&&lockN(id));if(used.length&&canRest()){a.scr='deck';a.slot=null;a.sel=S.me.ard.filter(id=>byId(id)&&!lockN(id));a.r=a.y='';a.msg='⏳ Ya usaste '+used.map(id=>byId(id).n).join(', ')+'. Cámbialas por otras; vuelven después de '+cfg().wait+' batallas.';return R()}}
if(!FB||!FB.db)return;a.mode=mode;a.deck=S.me.ard;a.scr='search';a.t=Date.now();a.msg='';R();stop();const f=fm(),qc=f.collection(FB.db,'arenaQ'),ai=arIdx(cups());
try{const q=await f.getDocs(f.query(qc,f.where('m','==',mode),f.limit(12))),now=Date.now(),c=q.docs.map(d=>d.data()).filter(x=>x.uid!==me()&&x.st==='w'&&x.v===VER&&now-x.ts<60000&&Math.abs((x.ar||0)-ai)<=2)[0];
if(c){const code=mkCode(),seed=Math.floor(Math.random()*1e9);await f.setDoc(mref(code),{host:c.uid,hu:c.n,guest:me(),gu:S.me.u,v:VER,mode,seed,ar:ai,ars:{[c.uid]:c.ar||0,[me()]:ai},d:{},bl:{},pk:{},cp:{},ts:now});await f.setDoc(f.doc(FB.db,'arenaQ',c.uid),{...c,st:'m',code});M={code};listen(code);return}
await f.setDoc(f.doc(FB.db,'arenaQ',me()),{uid:me(),n:S.me.u,m:mode,ar:ai,v:VER,ts:Date.now(),st:'w'});
qun=f.onSnapshot(f.doc(FB.db,'arenaQ',me()),s=>{const d=s.data();if(d&&d.st==='m'){if(qun){qun();qun=null}M={code:d.code};listen(d.code);f.deleteDoc(s.ref).catch(()=>{})}});
const t0=Date.now();tmr=setInterval(()=>{if(A().scr!=='search'){clearInterval(tmr);return}const e=$('arqs');if(e)e.textContent=Math.floor((Date.now()-t0)/1000)+'s';if(Date.now()-t0>cfg().ghost*1000){clearInterval(tmr);vsGhost(mode)}},500)}catch(e){console.error(e);a.msg='No se pudo buscar rival. Revisa las reglas de Firebase (arenaQ / arenaM).';a.scr='home';R()}}
async function vsGhost(mode){stop();try{const f=fm(),ai=arIdx(cups());await f.deleteDoc(f.doc(FB.db,'arenaQ',me())).catch(()=>{});let g=null;try{const c0=cups(),q0=await f.getDocs(f.query(f.collection(FB.db,'users'),f.where('arc','>=',Math.max(0,c0-300)),f.where('arc','<=',c0+300),f.orderBy('arc'),f.limit(20))),l0=q0.docs.map(d=>({uid:d.id,...d.data()})).filter(x=>x.uid!==me()).map(x=>({x,d:botDeckOf(x,ai)})).filter(o=>o.d);if(l0.length){const o=l0[Math.floor(Math.random()*l0.length)];g={uid:o.x.uid,n:o.x.u||'Jugador',d:o.d,bot:1}}}catch(e){}
if(!g)try{const q=await f.getDocs(f.query(f.collection(FB.db,'arenaDecks'),f.limit(30)));const l=q.docs.map(d=>({uid:d.id,...d.data()})).filter(x=>x.uid!==me()&&okDeck(x.d||[],ai));g=l[Math.floor(Math.random()*l.length)]}catch(e){}
if(!g){const cs=cards().filter(c=>!c.x),pick=(r,n)=>cs.filter(c=>c.r===r).sort(()=>Math.random()-.5).slice(0,n),seen=new Set(),d=RK.flatMap(r=>cs.filter(c=>c.r===r).sort(()=>Math.random()-.5).filter(c=>!seen.has(nm(c))&&seen.add(nm(c))).slice(0,DK(ai)[r])).map(c=>c.id);g={uid:'sombra',n:'Sombra',d}}
A().ghostN=g.n;M={local:1,gb:g.bot?g.uid:'',code:'local',host:me(),hu:S.me.u,guest:'sombra:'+g.uid,gu:g.n,mode,seed:Math.floor(Math.random()*1e9),ar:ai,ars:{[me()]:ai,['sombra:'+g.uid]:ai},d:{[me()]:A().deck,['sombra:'+g.uid]:g.d},bl:{},pk:{},cp:{},ts:Date.now()};A().scr='botintro';R()}catch(e){console.error(e);A().scr='home';R()}}
/* ===== Bots: cada usuario con cartas juega por sí solo (admin abierto) y puede ser rival fantasma ===== */
const BOT={every:60000,pairs:1,reload:6*36e5};let botBusy=0,botAll=[],botQ=[],botAt=0;
function botDeckOf(u,ai){try{const al=(u.shop&&u.shop.alb)||{},pool=cards().filter(c=>!c.x&&+al[c.id]>0);
if(Array.isArray(u.ard)&&u.ard.length===10&&okDeck(u.ard,ai))return u.ard;
/* sin mazo guardado válido: mazo aleatorio nuevo con sus cartas; si no le alcanzan, con todo el catálogo */
for(const p of[pool,cards().filter(c=>!c.x)]){const r=rndDeck(p,DK(ai));if(!r.miss.length&&r.out.length===10&&okDeck(r.out,ai))return r.out}return null}catch(e){return null}}
function botFight(a,b){const iA=arIdx(+a.arc||0),iB=arIdx(+b.arc||0),dA=botDeckOf(a,iA),dB=botDeckOf(b,iB);if(!dA||!dB)return null;
const blA=autoBlock(dB,iB),blB=autoBlock(dA,iA),pA=autoPick(dA.filter(i=>!blB.includes(i)),iA),pB=autoPick(dB.filter(i=>!blA.includes(i)),iB);
if(pA.ids.length<5||pB.ids.length<5)return null;
const m={host:a.uid,guest:b.uid,seed:Math.floor(Math.random()*1e9),ar:iA,pk:{[a.uid]:pA.ids,[b.uid]:pB.ids},cp:{[a.uid]:pA.cap,[b.uid]:pB.cap},pu:{}};
const r=sim(m);return r.win===a.uid?[a,b]:[b,a]}
async function botApply(uid,won){const f=fm(),ref=f.doc(FB.db,'users',uid);return f.runTransaction(FB.db,async tx=>{const d=await tx.get(ref);if(!d.exists())return;const u=d.data(),se=seasonNo(),up={};let c=+u.arc||0;if(!(+u.arse))up.arse=se;else if(+u.arse!==se){c=Math.floor(c*.7);up.arse=se}const ar=cfg().ar[arIdx(c)];tx.update(ref,{...up,arc:won?c+ar.w:Math.max(0,c-ar.l),arbot:(+u.arbot||0)+1})})}
/* lee a todos los usuarios cada 6 h y pone 0 copas a los que no tienen, para que salgan en el Top */
const BOTST={t:0,m:'sin ejecutar',n:0,u:0,sk:0,e:''};const botEr=e=>String((e&&(e.code||e.message))||e||'error').slice(0,60);
async function botLoad(){const f=fm(),q=await f.getDocs(f.collection(FB.db,'users'));botAll=q.docs.map(d=>({uid:d.id,...d.data()})).filter(x=>x.uid!==me());botQ=[];botAt=Date.now();BOTST.u=botAll.length;let bad=0;
for(const u of botAll){if(typeof u.arc==='number')continue;try{await f.updateDoc(f.doc(FB.db,'users',u.uid),{arc:0});u.arc=0}catch(e){console.error(e);BOTST.e='no se puede escribir copas de otros usuarios: '+botEr(e);if(++bad>=3)break}}}
/* cola barajada: todos pelean por turnos, contra alguien con copas parecidas */
function botPair(){if(botQ.length<2)botQ=botAll.map(u=>[Math.random(),u]).sort((a,b)=>a[0]-b[0]).map(p=>p[1]);
const a=botQ.shift();if(!a||!botQ.length)return null;let k=0;const gap=u=>Math.abs((+u.arc||0)-(+a.arc||0));botQ.forEach((u,i)=>{if(gap(u)<gap(botQ[k]))k=i});return[a,botQ.splice(k,1)[0]]}
async function botTick(){if(botBusy)return;const why=typeof FB==='undefined'||!FB||!FB.db||!FB.fm||!S.me?'sin sesión':typeof isAdmin!=='function'||!isAdmin()?'tu cuenta no es admin':M?'estás en una pelea':!cards().length?'cartas sin cargar':'';if(why){BOTST.m=why;return}botBusy=1;BOTST.m='corriendo…';
try{const f=fm();BOTST.e='';if(Date.now()-botAt>BOT.reload||!botAll.length)await botLoad();
for(let n=0;n<BOT.pairs;n++){const p=botPair();if(!p)break;
for(const u of p){const d=await f.getDoc(f.doc(FB.db,'users',u.uid));if(d.exists())Object.assign(u,d.data())}
const x=botFight(p[0],p[1]);if(!x){BOTST.sk++;continue}await botApply(x[0].uid,true);await botApply(x[1].uid,false);BOTST.n++}
BOTST.m='ok';BOTST.t=Date.now()}catch(e){console.error('bots',e);BOTST.e=botEr(e);BOTST.m='falló'}botBusy=0}
window.arBotNow=async()=>{if(botBusy)return;const p=BOT.pairs;BOT.pairs=15;BOTST.m='corriendo…';R();try{await botTick()}finally{BOT.pairs=p}await arTop()};
const botLine=()=>{try{if(typeof isAdmin!=='function'||!isAdmin())return'';const h=BOTST.t?new Date(BOTST.t).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'—';return `<div class="vxwarn" style="margin:0 0 8px;display:flex;gap:8px;align-items:center;justify-content:space-between"><span>🤖 ${esc(BOTST.m)} · ${BOTST.u} usuarios · ${BOTST.n} peleas · sin mazo ${BOTST.sk} · ${h}${BOTST.e?'<br>⚠ '+esc(BOTST.e):''}</span><button class="btn s sm" style="width:auto;margin:0" onclick="arBotNow()">▶ Probar</button></div>`}catch(e){return''}};
setInterval(botTick,BOT.every);setTimeout(botTick,20000);
async function mkRoom(deck){const a=A();if(!S.me)return openAuth('create');if(!okDeck(deck||[],'free'))return(a.msg='Elige 10 cartas distintas para la sala.',R());stop();const code=mkCode();a.deck=deck;a.mode='amigo';a.code=code;
try{await fm().setDoc(mref(code),{host:me(),hu:S.me.u,guest:'',gu:'',v:VER,mode:'amigo',seed:Math.floor(Math.random()*1e9),ar:arIdx(cups()),ars:{[me()]:arIdx(cups())},d:{},bl:{},pk:{},cp:{},ts:Date.now()});M={code};a.scr='room';listen(code);R()}catch(e){a.msg='No se pudo crear la sala.';R()}}
async function joinRoom(deck){const a=A(),c=a.jc||'';if(!S.me)return openAuth('create');if(!okDeck(deck||[],'free'))return(a.msg='Elige 10 cartas distintas para la sala.',R());if(c.length<4)return;stop();
try{const s=await fm().getDoc(mref(c));if(s.exists()&&s.data().v!==VER){a.msg='Versiones distintas: los dos deben recargar la página.';return R()}if(!s.exists()||(s.data().guest&&s.data().guest!==me())||s.data().host===me()){a.msg='Código no válido o sala llena.';return R()}await fm().updateDoc(mref(c),{guest:me(),gu:S.me.u,['ars.'+me()]:arIdx(cups())});a.deck=deck;a.mode='amigo';M={code:c};listen(c)}catch(e){a.msg='No se pudo entrar a la sala.';R()}}
function leave(silent){rmQuit();stop();clearTimeout(T.fill);const code=M&&M.mode!=='torneo'&&M.code,host=M&&M.host===me();if(code&&A().re===code&&A().scr!=='res'&&A().scr!=='fight')fm().deleteDoc(mref(code)).catch(()=>{});if(M&&!M.local&&host&&A().scr!=='res'&&A().scr!=='fight')fm().deleteDoc(mref(code)).catch(()=>{});if(!silent&&FB&&FB.db&&me())fm().deleteDoc(fm().doc(FB.db,'arenaQ',me())).catch(()=>{});M=null;A().scr='home';R()}
/* ---- revancha (solo contra rivales reales) ---- */
let RM=null;
function rmQuit(){const a=A(),f=fm();if(RM){const r=RM;RM=null;if(r.un)r.un();if(r.gone)f.deleteDoc(mref(r.code)).catch(()=>{});else f.updateDoc(mref(r.code),{['out.'+me()]:true}).catch(()=>{})}if(a.next){clearInterval(tmr);f.deleteDoc(mref(a.next)).catch(()=>{});a.next=null}}
function rmStart(r){RM=r;r.un=fm().onSnapshot(mref(r.code),s=>{if(RM!==r)return;if(!s.exists()){r.gone=1;return R()}const d=s.data();r.theirs=!!(d.rm&&d.rm[r.rv]);r.gone=!!(d.out&&d.out[r.rv]);if(d.nx)return rmDeck(d.nx);if(r.mine&&r.theirs&&!r.gone&&r.host===me()&&!r.making){r.making=1;rmMake(r)}R()},()=>{r.gone=1;R()})}
async function rmMake(r){const f=fm(),code=mkCode();try{await f.setDoc(mref(code),{host:me(),hu:S.me.u,guest:r.rv,gu:r.name,v:VER,mode:r.mode,seed:Math.floor(Math.random()*1e9),ar:r.ar,ars:r.ars||{},d:{},bl:{},pk:{},cp:{},ts:Date.now()});await f.updateDoc(mref(r.code),{nx:code});if(RM===r)rmDeck(code)}catch(e){console.error(e);r.making=0;A().msg='No se pudo crear la revancha.';R()}}
function rmDeck(code){const r=RM,a=A();RM=null;if(r.un)r.un();if(r.host!==me())fm().deleteDoc(mref(r.code)).catch(()=>{});const rest=canRest();a.scr='redeck';a.slot=null;a.next=code;a.mode=r.mode;a.rar=r.ar;a.dar=r.mode==='amigo'?'free':((r.ars&&r.ars[me()]!=null)?r.ars[me()]:myAr());a.r=a.y='';a.msg='';a.sel=(r.mode==='amigo'?rdk():((S.me&&S.me.ard)||[])).filter(id=>byId(id)&&!(r.mode!=='amigo'&&rest&&lockN(id)));a.t=Date.now()+90000;clearInterval(tmr);tmr=setInterval(()=>{if(a.scr!=='redeck'){clearInterval(tmr);return}const n=Math.max(0,Math.ceil((a.t-Date.now())/1000)),e=$('artm');if(e)e.textContent=n+'s';if(n<=0){clearInterval(tmr);arReOk(1)}},400);R()}
window.arRe=()=>{const r=RM;if(!r||r.gone||r.mine)return;r.mine=1;fm().updateDoc(mref(r.code),{['rm.'+me()]:true}).catch(e=>{console.error(e);r.mine=0;A().msg='No se pudo pedir la revancha.';R()});R()};
window.arReOk=auto=>{const a=A(),code=a.next;if(!code)return;if(!okDeck(a.sel||[],edAr())){if(!auto)return;arRandom();if(!okDeck(a.sel,edAr()))a.sel=(S.me.ard||[]).slice()}const d=a.sel.slice();clearInterval(tmr);if(a.mode!=='amigo'){keep(d,cur()).catch(()=>{});S.me.ard=d}else keepRoom(d);a.slot=null;a.deck=d;a.re=code;a.next=null;a.scr='wait';a.msg='';M={code};listen(code);R()};
/* ---- 5 mazos guardados (ards es un mapa: Firestore no admite listas dentro de listas) ---- */
const sn=()=>+((S.me||{}).ardn)||0,cur=()=>A().slot??sn(),decks=()=>{const u=S.me||{};return u.ards||{0:u.ard||[]}};
async function keep(d,i){const p={ard:d.slice(),ards:{...decks(),[i]:d.slice()},ardn:i};await B.updateUser(me(),p);Object.assign(S.me,p);fm().setDoc(fm().doc(FB.db,'arenaDecks',me()),{n:S.me.u,d:p.ard,ts:Date.now()}).catch(()=>{})}
const tabs=i=>`<div class="vxtabs">${[0,1,2,3,4].map(k=>`<button class="${k===i?'on':''}" onclick="arSlot(${k})">Mazo ${k+1}<small>${(decks()[k]||[]).length?(okDeck(decks()[k],edAr())?'✔':'⚠'):'vacío'}</small></button>`).join('')}</div>`;
window.arSlot=async i=>{if(!S.me)return openAuth('create');const a=A(),d=(decks()[i]||[]).filter(byId);a.msg='';if(a.scr==='deck'||a.scr==='redeck'){a.slot=i;a.sel=d.filter(id=>!(a.scr==='redeck'&&a.mode!=='amigo'&&canRest()&&lockN(id)));return R()}try{await keep(d,i)}catch(e){a.msg='No se pudo cambiar de mazo.'}R()};
/* ---- acciones de pantalla ---- */
window.arGo=s=>{fxClear();if(s==='home')rmQuit();A().room=null;A().scr=s;A().msg='';A().sel=null;R()};window.arLeave=()=>leave();window.arMode=m=>{try{BG.prime()}catch(e){}startQ(m)};window.arMusic=()=>{try{if(BG.isOn())vcfgSet('abgm',false);else{const v=(window.VCFG||{}).sound;if(v===false||v==='false'||v===0||v==='0')vcfgSet('sound',true);vcfgSet('abgm',true)}}catch(e){}try{BG.prime()}catch(e){}R()};const rdk=()=>((S.me&&S.me.ardr)||[]).filter(byId),keepRoom=d=>{const p={ardr:d.slice()};Object.assign(S.me,p);return B.updateUser(me(),p).catch(e=>console.error(e))};
const roomDeck=k=>{const a=A();a.room=k;a.scr='deck';a.slot=null;a.sel=rdk();a.r=a.y='';a.msg='';R()};window.arRoom=()=>{if(!S.me)return openAuth('create');roomDeck('create')};window.arJoin=()=>{const a=A(),c=(($('arcode')||{}).value||'').trim().toUpperCase();if(!S.me)return openAuth('create');if(c.length<4)return;a.jc=c;roomDeck('join')};
window.arF=(k,v)=>{A()[k]=v;R()};
window.arT=id=>{const a=A(),c=byId(id);if(!c)return;a.sel=a.sel||[];const i=a.sel.indexOf(id);
if(a.scr==='deck'||a.scr==='redeck'){if(i>=0)a.sel.splice(i,1);else{if(a.sel.length>=10)return;if(a.sel.map(byId).some(x=>nm(x)===nm(c)))return(a.msg='No puedes repetir freestyler: '+c.n+' ya está en tu mazo.',R());if(lockN(id)&&canRest()&&!a.room){const t=c.n+' está descansando. Elige otra carta.';if(window.drToast)drToast(t);return(a.msg=t,R())}const L_=DK(edAr())[c.r],full=a.sel.filter(x=>byId(x).r===c.r).length>=L_;if(full){const t=L_?'Ya tienes '+L_+' cartas de rareza '+ALB_RAR[c.r][0]+'. Quita una para cambiarla.':'En la Arena '+(edAr()+1)+' no se permiten cartas de rareza '+ALB_RAR[c.r][0]+'.';if(window.drToast)drToast(t);return(a.msg=t,R())}a.sel.push(id)}a.msg=''}
else if(a.scr==='block'){const rv=M.d[rival()];if(i>=0)a.sel.splice(i,1);else{if(a.sel.length>=3)return;if(!canBlock(rv,a.sel,id,arOf(rival())))return(a.msg=c.r==='leg'?'La legendaria no se puede bloquear.':'No puedes dejar al rival sin una rareza obligatoria.',R());a.sel.push(id)}a.msg=''}
else if(a.scr==='pick'){if(i>=0)a.sel.splice(i,1);else{if(a.sel.length>=5)return;a.sel.push(id)}if(a.cap&&!a.sel.includes(a.cap))a.cap=''}R()};
window.arRandom=()=>{if(!S.me)return openAuth('create');const a=A(),fr=edAr()==='free',rest=canRest(),pool=own().filter(c=>fr||!rest||!lockN(c.id)),{out,miss}=fr?rndBal(pool):rndDeck(pool,DK(edAr()));
a.scr=a.scr==='redeck'?'redeck':'deck';a.sel=out;a.r=a.y='';a.msg=miss.length?'Te faltan cartas en el Álbum: '+miss.join(', ')+'.':(fr?'🎲 Mazo equilibrado de sala listo (mezcla todas las rarezas). Revísalo y entra a la sala.':'🎲 Mazo equilibrado listo. Revísalo y toca Guardar mazo.');R()};
const rbtn=`<button class="vxardn" style="background:linear-gradient(135deg,#f59e0b,#b45309)" onclick="arRandom()">🎲 Mazo aleatorio</button>`;
window.arBot=()=>{if(!M)return;A().scr='wait';sync()};
window.arCap=id=>{A().cap=id;R()};
window.arSaveDeck=async()=>{const a=A();if(a.room&&okDeck(a.sel||[],'free')){const k=a.room,d=a.sel.slice();keepRoom(d);a.room=null;a.scr='home';a.msg='';return k==='create'?mkRoom(d):joinRoom(d)}if(!okDeck(a.sel||[],edAr()))return(a.msg='Mazo inválido: 10 freestylers distintos: '+needTxt(edAr())+'.',R());const i=cur();try{await keep(a.sel,i);a.slot=null;a.scr='home';a.msg='Mazo '+(i+1)+' guardado ✅'}catch(e){a.msg='No se pudo guardar el mazo.'}R()};
window.arOkBlock=async auto=>{const a=A();if(!M)return;const rv=M.d[rival()];let b=(a.sel||[]).slice();if(auto)while(b.length<3){const id=rv.slice().sort(()=>Math.random()-.5).find(i=>canBlock(rv,b,i,arOf(rival())));if(!id)break;b.push(id)}if(b.length<3&&!auto)return;clearInterval(tmr);await put({['bl.'+me()]:b})};
window.arOkPick=async auto=>{const a=A();if(!M)return;let s=(a.sel||[]).slice(),cap=a.cap;if(auto||!okPick(s,arOf(me()))){if(!auto)return(a.msg='Elige '+pkTxt(arOf(me()))+' (en el orden que quieras pelear).',R());const av=avail(),p=autoPick(av,arOf(me()));s=okPick(s,arOf(me()))?s:p.ids}if(!cap||!s.includes(cap))cap=s.map(byId).sort((x,y)=>st(y).m-st(x).m)[0].id;clearInterval(tmr);const q={['pk.'+me()]:s,['cp.'+me()]:cap},pq=a.pu;a.pu=null;
if(pq&&pq.i&&M.mode!=='torneo'){const D=pwC(pq.i);if(D&&D.on&&(+pwInv()[pq.i]||0)>0){try{const sh=shopS(),inv={...(sh.pw||{})};inv[pq.i]=Math.max(0,(+inv[pq.i]||0)-1);if(await shopSave({...sh,pw:inv},'No se pudo usar el poder.'))q['pu.'+me()]={i:pq.i,c:s.includes(pq.c)?pq.c:cap,v:D.v}}catch(e){console.error(e)}}}
await put(q)};
function avail(){const bl=(M.bl&&M.bl[rival()])||[],mine=M.d[me()].filter(i=>!bl.includes(i)),free=M.mode==='amigo'||M.mode==='torneo'?mine:mine.filter(i=>!lockN(i)),ai_=arOf(me()),ok=autoPick(free,ai_).ids.length===5&&okPick(autoPick(free,ai_).ids,ai_);return ok?free:mine}
/* ===== Sonido de pelea: música épica + efectos (Web Audio, sin archivos). Se quita en Ajustes (clave abgm) o con el botón 🎵 ===== */
const BG=(()=>{const C=()=>window.VCFG||{},N=m=>440*Math.pow(2,(m-69)/12),off=v=>v===false||v==='false'||v===0||v==='0',musOn=()=>!off(C().abgm)&&!off(C().sound),fxOn=()=>!off(C().sound),
vm=()=>Math.pow((C().mvol==null?35:C().mvol)/100,1.5)*.55,sv=()=>Math.pow((C().vol==null?70:C().vol)/100,2)*.9+.02;
let ac=null,mus=null,fx=null,nb=null,tm=0,on=0,live=0,lv=0,t=0,st=0;
const ctx=()=>{if(ac)return ac;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{ac=new A();const cp=ac.createDynamicsCompressor();cp.connect(ac.destination);mus=ac.createGain();mus.gain.value=0;mus.connect(cp);fx=ac.createGain();fx.connect(cp)}catch(e){ac=null}return ac};
const osc=(bus,f,at,d,ty,g,o)=>{o=o||{};const x=ac.createOscillator(),e=ac.createGain();x.type=ty;x.frequency.setValueAtTime(f,at);if(o.to)x.frequency.exponentialRampToValueAtTime(o.to,at+d);
if(o.lp){const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(o.lp,at);l.frequency.exponentialRampToValueAtTime(Math.max(150,o.lp*.35),at+d);x.connect(l);l.connect(e)}else x.connect(e);
e.gain.setValueAtTime(.0001,at);e.gain.exponentialRampToValueAtTime(g,at+(o.a||.01));e.gain.exponentialRampToValueAtTime(.0001,at+d);e.connect(bus);x.start(at);x.stop(at+d+.05)};
const nz=(bus,at,d,g,fc,ty)=>{if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const x=nb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}
const s=ac.createBufferSource();s.buffer=nb;const f=ac.createBiquadFilter();f.type=ty||'bandpass';f.frequency.value=fc;const e=ac.createGain();e.gain.setValueAtTime(g,at);e.gain.exponentialRampToValueAtTime(.0001,at+d);s.connect(f);f.connect(e);e.connect(bus);s.start(at,Math.random()*.5,d+.05)};
const kick=(a,g)=>osc(mus,150,a,.22,'sine',g,{to:42}),snare=(a,g)=>{nz(mus,a,.16,g,1900);osc(mus,200,a,.1,'triangle',g*.5,{to:120})},hat=(a,g)=>nz(mus,a,.04,g,7500,'highpass'),tom=(a,f,g)=>osc(mus,f,a,.3,'sine',g,{to:f*.5});
/* 4 compases en La menor: Am · F · C · G. 16 pasos por compás; la intensidad (lv 0-2) va sumando capas y tempo */
const ROOT=[45,41,48,43],MEL=[[69,0,0,0,72,0,0,0,76,0,0,0,72,0,74,0],[72,0,0,0,69,0,0,0,77,0,0,0,76,0,72,0],[76,0,0,0,79,0,0,0,76,0,0,0,72,0,67,0],[74,0,0,0,71,0,0,0,74,0,76,0,74,0,71,0]];
const STY=i=>i<3?'bb':i<6?'trap':i<8?'dem':'epic',PR={bb:[45,41,48,43],trap:[38,34,41,36],dem:[45,43,41,43],epic:[40,36,43,38],lofi:[45,41,48,43],synth:[45,41,48,43],rock:[40,36,43,38]},BP={bb:86,trap:140,dem:96,epic:104,lofi:74,synth:118,rock:110};let sy='bb';
const pump=()=>{if(!on||!ac||ac.state!=='running')return;while(t<ac.currentTime+.5){const sp=60/(BP[sy]*(1+lv*.07))/4,s=st%16,b=Math.floor(st/16)%4,R=PR[sy][b],ch=b?[0,4,7]:[0,3,7],sh=PR[sy][0]-45;
if(sy==='bb'){if(s===0||s===10||(lv>0&&s===7))kick(t,.55);if(s===4||s===12)snare(t,.3);if(s%2===0)hat(t,.09);if(lv>0&&s%4===3)hat(t+sp*.3,.05);if(s===0||s===10||(lv>0&&s===6))osc(mus,N(R),t,sp*3,'sawtooth',.17,{lp:600})}
else if(sy==='trap'){if(s===0||s===10||(lv>0&&(s===7||s===14)))kick(t,.6);if(s===8)snare(t,.34);hat(t,s%2?.05:.08);if(lv>0&&s>=12)hat(t+sp*.5,.05);if(s===0||s===10||(lv>0&&s===6))osc(mus,N(R),t,sp*5,'sine',.55,{to:N(R)*.96})}
else if(sy==='dem'){if(s%4===0)kick(t,.5);if(s===3||s===7||s===10||s===14)snare(t,.22);if(lv>0||s%2===0)hat(t,.07);if(s%8===0||s===6||s===14)osc(mus,N(s===6||s===14?R+7:R),t,sp*3,'sawtooth',.17,{lp:650})}
else if(sy==='lofi'){if(s===0||s===10)kick(t,.4);if(s===4||s===12)snare(t,.14);if(s%2===0)hat(t+(s%4?sp*.2:0),.04);if(s===0||s===10)osc(mus,N(R),t,sp*4,'sine',.2);if(s===0||s===6||s===10)ch.forEach(c=>osc(mus,N(R+12+c),t,sp*3,'triangle',.06,{lp:1500}))}
else if(sy==='synth'){if(s%4===0)kick(t,.5);if(s===4||s===12)snare(t,.25);if(s%4===2)hat(t,.1);if(s%2===0)osc(mus,N(R),t,sp*1.6,'sawtooth',.14,{lp:500+lv*400});osc(mus,N(R+24+ch[s%3]),t,sp*1.1,'square',.04,{lp:2600})}
else if(sy==='rock'){if(s===0||s===6||s===8||(lv>0&&s===14))kick(t,.55);if(s===4||s===12)snare(t,.32);if(s%2===0)hat(t,.09);if(s%8===0||s===6){osc(mus,N(R+12),t,sp*3.5,'sawtooth',.11,{lp:1400});osc(mus,N(R+19),t,sp*3.5,'sawtooth',.09,{lp:1400});osc(mus,N(R),t,sp*3.5,'square',.08,{lp:900})}}
else{if(s===0||s===8||(lv>0&&s===10))kick(t,.6);if(s===12)snare(t,.3);if(b===3&&s>=12)tom(t,s%2?110:150,.4);if(b===0&&s===0)tom(t,70,.6);if(s%4===0)osc(mus,N(R),t,sp*3.6,'sawtooth',.17,{lp:700});if(s===0||s===8){ch.forEach(c=>{osc(mus,N(R+24+c),t,sp*7.5,'sawtooth',.03,{lp:1800,a:.35});osc(mus,N(R+24+c)*1.005,t,sp*7.5,'triangle',.035,{a:.35});if(lv>0)osc(mus,N(R+36+c),t,sp*7.5,'triangle',.02,{a:.4})})}}
if(sy!=='epic'&&s===0)ch.forEach(c=>osc(mus,N(R+12+c),t,sp*16,'sawtooth',.03,{lp:1200,a:.5}));
const m=lv>0&&MEL[b][s];if(m){const mm=m+sh+(sy==='trap'?12:0);osc(mus,N(mm),t,sp*3.4,sy==='trap'?'triangle':'sawtooth',sy==='trap'?.14:.1,{lp:2800});if(sy!=='trap')osc(mus,N(mm)*1.006,t,sp*3.4,'square',.04,{lp:2200});if(lv>1)osc(mus,N(mm+12),t,sp*2.4,'triangle',.06)}
if(lv>1&&s%2===1)osc(mus,N(R+24+ch[(s>>1)%3]),t,sp*1.2,'square',.03,{lp:3200});
t+=sp;st++}};
const ramp=(v,sec)=>{if(!ac||!mus)return;const n=ac.currentTime;try{mus.gain.cancelScheduledValues(n);mus.gain.setValueAtTime(mus.gain.value,n);mus.gain.linearRampToValueAtTime(v,n+sec)}catch(e){}};
const duck=b=>{try{if(window.xmasDuck)window.xmasDuck(b)}catch(e){}};
const play=()=>{if(on||!live||!musOn())return;const a=ctx();if(!a)return;on=1;st=0;const go=()=>{if(!on)return;t=a.currentTime+.1;clearInterval(tm);tm=setInterval(pump,150);ramp(vm(),1.2);duck(1)};
if(a.state==='suspended'){try{a.resume().then(go).catch(()=>{on=0})}catch(e){on=0}}else go()};
const halt=()=>{if(on){on=0;clearInterval(tm);ramp(0,.8)}duck(0)};
document.addEventListener('vcfg',()=>{if(!live)return;if(musOn()){if(on)ramp(vm(),.3);else play()}else halt()});
['pointerdown','touchend','keydown'].forEach(e=>document.addEventListener(e,()=>{if(!ac&&!document.querySelector('.vxarw'))return;const c=ctx();if(c&&c.state==='suspended')c.resume().catch(()=>{})},true));
document.addEventListener('visibilitychange',()=>{if(!ac)return;try{document.hidden?ac.suspend():(on||live)&&ac.resume()}catch(e){}});
/* efectos: cada uno recibe el tiempo de inicio; respetan el interruptor de sonido y el volumen de Ajustes */
const F=(fn,dl)=>(...x)=>{if(!fxOn())return;const c=ctx();if(!c)return;if(c.state==='suspended'){try{c.resume()}catch(e){}}fx.gain.value=sv();try{fn(c.currentTime+.01+(dl||0),...x)}catch(e){console.error(e)}};
const sfx={
emo:F(a=>{osc(fx,880,a,.12,'sine',.18,{to:1300})}),
scratch:F(a=>{[0,1,2,3].forEach(i=>{osc(fx,i%2?900:350,a+i*.075,.07,'sawtooth',.1,{to:i%2?300:1000,lp:2400});nz(fx,a+i*.075,.06,.12,2200)})}),
drop:F(a=>{osc(fx,130,a,.6,'sine',.95,{to:28});nz(fx,a,.12,.3,300)}),
bomb:F(a=>{osc(fx,160,a,.55,'sine',1,{to:36});nz(fx,a,.08,.4,200)}),
roar:F((a,k)=>{k=k||1;nz(fx,a,.9,.12,800);nz(fx,a+.25,.9,.16+.06*k,1100);nz(fx,a+.5,1.1,.2+.1*k,1600)}),
whistle:F(a=>{osc(fx,2200,a,.5,'sine',.12,{to:3000});osc(fx,2900,a+.05,.5,'sine',.08,{to:2400})}),
boom:F(a=>{osc(fx,110,a,.5,'sine',.8,{to:38});nz(fx,a,.25,.35,400)}),
thunder:F(a=>{nz(fx,a,.5,.6,1400);osc(fx,70,a+.05,.7,'sine',.9,{to:32})}),
heart:F(a=>{[0,.24].forEach(d=>osc(fx,75,a+d,.22,'sine',.95,{to:38}))}),
whoosh:F(a=>{nz(fx,a,.4,.35,1100);nz(fx,a+.12,.35,.25,2200)}),
clash:F(a=>{osc(fx,90,a,.55,'sine',.9,{to:35});nz(fx,a,.3,.7,3500);osc(fx,1300,a,.3,'square',.14,{to:600});osc(fx,2600,a,.2,'triangle',.08,{to:1500})}),
tick:F((a,n)=>{const l=n==='1';osc(fx,l?1320:880,a,.13,'square',.18);if(l)osc(fx,1760,a+.01,.2,'sine',.1)}),
cat:F((a,w,k)=>{if(w){osc(fx,600+k*90,a,.2,'triangle',.22);osc(fx,(600+k*90)*1.5,a+.05,.18,'sine',.12)}else osc(fx,210,a,.2,'sawtooth',.1,{to:150,lp:900})}),
crit:F(a=>{[880,1175,1568].forEach((f,i)=>osc(fx,f,a+i*.05,.3,'sine',.14))}),
round:F((a,w)=>{if(w){[57,64,69,73].forEach(m=>osc(fx,N(m),a,.5,'sawtooth',.11,{lp:2400}));nz(fx,a,.25,.3,2500)}else{osc(fx,150,a,.7,'sawtooth',.2,{to:65,lp:700});nz(fx,a,.2,.2,500)}},.35),
ban:F((a,sen)=>{if(sen){osc(fx,110,a,1.8,'sine',.7);osc(fx,165,a,1.4,'triangle',.3);osc(fx,55,a,1.8,'sine',.6);nz(fx,a,.5,.5,300)}else{[60,64,67,72,76].forEach((m,i)=>osc(fx,N(m),a+i*.07,.4,'sawtooth',.1,{lp:2600}))}}),
win:F(a=>{[[60,0],[64,.14],[67,.28],[72,.42]].forEach(([m,d])=>{osc(fx,N(m),a+d,.35,'sawtooth',.14,{lp:3000});osc(fx,N(m+12),a+d,.35,'square',.05,{lp:3000})});[60,64,67,72,76].forEach(m=>osc(fx,N(m),a+.6,1.6,'sawtooth',.12,{lp:2600}));osc(fx,N(36),a+.6,1.6,'sine',.5);osc(fx,70,a+.6,.5,'sine',.8,{to:35})}),
lose:F(a=>{[69,65,62,57].forEach((m,i)=>osc(fx,N(m),a+i*.3,.7,'triangle',.16));[57,60,64].forEach(m=>osc(fx,N(m-12),a+1.3,1.8,'sawtooth',.08,{lp:600}))})};
let VOX=null;try{if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{VOX=null}}catch(e){}
const voz=()=>{try{const vs=speechSynthesis.getVoices()||[];if(VOX&&vs.includes(VOX))return VOX;const sc=v=>{const n=(v.name||'').toLowerCase();let s=0;if(/neural|natural|online|premium|enhanced|mejorad/.test(n))s+=6;if(/google/.test(n))s+=3;if(/elvira|dalia|helena|paulina|m[oó]nica|sabina|laura|marisol|luc[ií]a|paloma|camila|salom[eé]|female|mujer/.test(n))s+=4;if(/^es-(mx|us|419|co|ar)/i.test(v.lang))s+=1;if(v.localService===false)s+=1;return s};VOX=vs.filter(v=>/^es/i.test(v.lang)).sort((x,y)=>sc(y)-sc(x))[0]||null;return VOX}catch(e){return null}};
return{sfx,isOn:musOn,
prime:()=>{const c=ctx();if(c&&c.state==='suspended')c.resume().catch(()=>{})},
begin:(i,pk)=>{live=1;lv=0;sy=(pk&&PR[pk])?pk:STY(i|0);play()},say:(t,nr,mood)=>{if(!fxOn()||!window.speechSynthesis)return;if(nr&&C().narr===false)return;try{const ss=speechSynthesis,v=voz(),vol=Math.min(1,(C().vol==null?70:C().vol)/100);
if(!nr){const u=new SpeechSynthesisUtterance(t);if(v)u.voice=v;u.lang=v?v.lang:'es-ES';u.rate=1;u.pitch=.7;u.volume=vol;ss.speak(u);return}
const hot=mood==='hot',fr=String(t).match(/[^!?.]+[!?.]*/g)||[String(t)];
return new Promise(res=>{let done=0;const fin=()=>{if(!done){done=1;clearTimeout(tmo);res()}},tmo=setTimeout(fin,Math.min(11000,2000+String(t).length*95));
fr.forEach((s,i)=>{const u=new SpeechSynthesisUtterance(s.trim()),ex=/[!¡]/.test(s),last=i===fr.length-1&&fr.length>1;if(v)u.voice=v;u.lang=v?v.lang:'es-ES';u.rate=(hot?1.14:1.08)+(ex?.05:0)-(last?.04:0);u.pitch=Math.max(.8,Math.min(1.3,(hot?1.05:1)+(ex?.06:0)+(i%2?.03:-.02)-(last?.05:0)));u.volume=vol;if(i===fr.length-1){u.onend=fin;u.onerror=fin}ss.speak(u)});if(!fr.length)fin()})}catch(e){}},
lvl:n=>{lv=n},
end:w=>{live=0;halt();setTimeout(()=>{sfx[w?'win':'lose']();try{window.SFX&&(w?SFX.clap():SFX.boo())}catch(e){}},350)},
stop:()=>{live=0;halt();try{speechSynthesis.cancel()}catch(e){}},hush:s=>{ramp(0,.2);setTimeout(()=>{if(on)ramp(vm(),.6)},s*1000)}}})();
const bgmBtn=()=>`<div style="text-align:right;margin-bottom:4px"><button onclick="arMusic()" style="border:0;border-radius:99px;padding:5px 12px;font:800 12px system-ui,sans-serif;background:#0003;color:inherit">${BG.isOn()?'🎵 Música':'🔇 Música'}</button></div>`;
/* ---- pelea (animaciones propias con Web Animations: salen igual con o sin «Desactivar animaciones») ---- */
const an=(e,k,o)=>{try{return e&&e.animate(k,{fill:'both',...o}).finished}catch(x){return Promise.resolve()}};
const tag=c=>{const a=st(c).a;return a?`<div class="vxtag">${esc(a)} +${cfg().pts[a]||0}</div>`:''};
async function fight(){const m=M;if(!m)return;try{await fightGo()}catch(e){console.error(e);if(M===m&&A().scr==='fight'){FN=null;try{finish(sim(m),m.host===me()).catch(x=>{console.error(x);stop();M=null;A().msg='La pelea terminó, pero hubo un error al mostrar el resultado.';A().scr='home';R()})}catch(x){console.error(x);stop();M=null;A().msg='Hubo un error en la pelea.';A().scr='home';R()}}}}
async function fightGo(){const my=++fightRun,m=M;if(!m)return;fxClear();const r=sim(m),mi=m.host===me(),f=$('arf');if(!f)return;FN=f;let sa=0,sb=0,stk=0,dn=0;BG.begin((()=>{try{const v=arOf(me());return typeof v==='number'?v:myAr()}catch(e){return 0}})(),cosEq('mu'));
for(let i=0;i<5;i++){if(my!==fightRun)return;const R_=r.rs[i],e=$('arf');if(!e)break;
const pp=Math.round(mi?R_.p:100-R_.p),close=Math.abs(R_.p-50)<=10,SL=close?1.7:1;BG.lvl(i===4||sa===3||sb===3?2:(close||sa>=2||sb>=2||i>=3?1:0));
e.innerHTML=`<div class="vxarrd">Ronda ${i+1} / 5 · <b>${mi?sa:sb}</b> - <b>${mi?sb:sa}</b></div><div class="vxarvs"><div class="vxarc${pwOn(R_.a,R_.ea,R_.b)}" id="arA">${albCard(R_.a.c,1,{})}<div class="vxarn">${esc(R_.a.c.n)}${R_.a.cap?' ©':''}</div>${tag(R_.a.c)}${pbadge(R_.a,R_.ea)}</div><div class="vxarx" id="arX">VS</div><div class="vxarc${pwOn(R_.b,R_.eb,R_.a)}" id="arB">${albCard(R_.b.c,1,{})}<div class="vxarn">${esc(R_.b.c.n)}${R_.b.cap?' ©':''}</div>${tag(R_.b.c)}${pbadge(R_.b,R_.eb)}</div></div><div id="arcs"></div>`;
const A_=$('arA'),B_=$('arB'),X_=$('arX');cosFr(mi?A_:B_);emoOn();
BG.sfx.whoosh();BG.sfx.scratch();trailFx(mi?A_:B_);await Promise.all([an(A_,[{transform:'translateX(-120%) rotate(-12deg)',opacity:0},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.9,.3,1.2)'}),an(B_,[{transform:'translateX(120%) rotate(12deg)',opacity:0},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.9,.3,1.2)'})]);
aura(A_,R_.a.c);aura(B_,R_.b.c);rarFx(A_,R_.a.c);rarFx(B_,R_.b.c);
setTimeout(()=>{BG.sfx.drop();BG.hush(.4)},330);await an(X_,[{transform:'translateY(-170px) scale(3.2)',opacity:0},{transform:'translateY(0) scale(1)',opacity:1,offset:.6},{transform:'scale(1.5)',offset:.8},{transform:'scale(1)'}],{duration:560,easing:'ease-in'});
impact(A_,B_);await sleep(320);if(my!==fightRun)return;
const nI=narr(NIN(i,R_),'hot');await Promise.all([pwFx(A_,R_.a,R_.ea,B_),pwFx(B_,R_.b,R_.eb,A_)]);if(my!==fightRun)return;await nI;if(my!==fightRun)return;
crowd(4+(close?5:0)+(sa>=2||sb>=2?3:0));
const t0=$('arcs');if(!t0)break;
t0.innerHTML=`<div class="vxodds">Tu probabilidad de ganar esta ronda: <b id="arpn">0</b>%${close?' · ¡PAREJA!':''}</div><div class="vxodb" id="arodb"><i style="background:#38bdf8;width:${pp}%"></i><i style="background:#ef4444;width:${100-pp}%"></i></div>`;
const bars=t0.querySelectorAll('.vxodb i');an(bars[0],[{width:'50%'},{width:pp+'%'}],{duration:800,easing:'ease-out'});an(bars[1],[{width:'50%'},{width:(100-pp)+'%'}],{duration:800,easing:'ease-out'});
an($('arodb'),[{transform:'scaleY(1)'},{transform:'scaleY(1.7)'}],{duration:520,iterations:Infinity,direction:'alternate'});
numTw('arpn',0,pp,800);
const decR=(sa===2&&sb===2)||(close&&i>=3);if(decR){const nD=narr(NPK('dc',['¡Ronda decisiva! ¡Aquí se define todo! ¡Respiren hondo, señores!','¡Llegó el momento! ¡Una ronda lo cambia todo! ¡Qué tensión!','¡Ronda decisiva! ¡Esto no es para cardíacos!']),'hot');await decisiveFx();await nD}if(my!==fightRun)return;if(close||decR)await countdown();else await sleep(650);
for(const c of R_.cs){if(my!==fightRun)return;const t=$('arcs');if(!t)break;const w=c.aw===mi,mine=st((mi?R_.a:R_.b).c).a===c.k,tw=w?c.s:100-c.s;BG.sfx.cat(w,R_.cs.indexOf(c));
t.insertAdjacentHTML('beforeend',`<div class="vxarcat${mine?' mine':''}"><span>${mine?'★ ':''}${esc(c.k)}</span><div class="vxarbar"><i style="width:0;background:${w?'#22c55e':'#ef4444'}"></i></div><em style="color:${w?'#4ade80':'#fca5a5'}">${w?'✔ tú':'✘ rival'}</em></div>`);
const row=t.lastElementChild,bar=row.querySelector('i'),box=row.querySelector('.vxarbar');
an(bar,[{width:'0%'},{width:Math.min(100,tw+9)+'%',offset:.7},{width:tw+'%'}],{duration:480*SL,easing:'ease-out'});
setTimeout(()=>{try{const q=box.getBoundingClientRect();parts(q.left+q.width*tw/100,q.top+q.height/2,w?['#4ade80','#bbf7d0','#fff']:['#f87171','#fecaca','#fff'],8,{d:34,s:3,t:500})}catch(x){}},430*SL);
const wc=c.aw?R_.a:R_.b;if(ea(wc)===c.k){setTimeout(()=>{try{const q=box.getBoundingClientRect();BG.sfx.crit();popTxt('¡'+String(c.k).toUpperCase()+'!',q.left+q.width/2,q.top-6,'#fde047')}catch(x){}},380*SL)}
await sleep(600*SL)}
await sleep(450*SL);if(my!==fightRun)return;
const mw=R_.aw===mi;aw=R_.aw;const preMs=mi?sa:sb,preOs=mi?sb:sa;aw?sa++:sb++;const ms=mi?sa:sb,os=mi?sb:sa;stk=mw?stk+1:0;if(os>=2&&ms===0)dn=1;
const W=$(aw?'arA':'arB'),Lo=$(aw?'arB':'arA');
vgOff();BG.sfx.round(mw);BG.sfx.roar(Math.max(sa,sb));if((preMs<preOs&&ms>=os)||(preOs<preMs&&os>=ms))BG.sfx.whistle();await strike(W,Lo,aw?1:-1);
const rd=document.querySelector('.vxarrd');if(rd)rd.innerHTML=`Ronda ${i+1} / 5 · ${mw?'¡La ganas!':'La pierdes'} · <b>${mi?sa:sb}</b> - <b>${mi?sb:sa}</b>`;
let bn=null;if(mw&&ms===3&&dn)bn=['¡REMONTADA ÉPICA!','#f59e0b','#b91c1c'];else if((ms===3&&os===0)||(os===3&&ms===0))bn=mw?['¡PERFECTO 3-0!','#eab308','#a16207']:['¡K.O.!','#dc2626','#450a0a'];else if(i<4&&(sa===3||sb===3))bn=['¡SENTENCIADO!','#7c3aed','#db2777'];else if(mw&&preMs<preOs&&ms>=os)bn=['¡REMONTADA!','#16a34a','#065f46'];else if(mw&&stk>=3)bn=['🔥 RACHA x'+stk,'#f97316','#b91c1c'];
const nW=aw?R_.a.c.n:R_.b.c.n,nL=aw?R_.b.c.n:R_.a.c.n,nWins=R_.cs.filter(c=>c.aw===aw).length;let nBk='',nBm=-1;R_.cs.forEach(c=>{if(c.aw===aw&&c.s>nBm){nBm=c.s;nBk=String(c.k).toLowerCase()}});const nR=narr(bn?NBN(bn[0],nW,nL):NRL(nW,nL,close,nBk,nWins,R_.cs.length,i>=1?(sa===sb?'Todo igualado, '+sa+' a '+sa+'.':'Va '+Math.max(sa,sb)+' a '+Math.min(sa,sb)+'.'):''),'hot');crowd(mw?6:3);if(bn){vib([40,30,40]);BG.sfx.ban(/SENTENCIADO|K\.O\./.test(bn[0]));if(/SENTENCIADO/.test(bn[0]))BG.sfx.bomb();if(/PERFECTO|ÉPICA/.test(bn[0]))parts(innerWidth/2,innerHeight*.38,['#fde047','#f59e0b','#fff'],40,{d:140});await fxBanner(bn[0],bn[1],bn[2])}
await nR;if(my!==fightRun)return;await sleep(bn?300:1000)}
if(my!==fightRun)return;FN=null;crowd(14);finish(r,mi).catch(e=>{console.error(e);try{const a=A();stop();M=null;a.msg='La pelea terminó, pero hubo un error al mostrar el resultado.';a.scr='home';R()}catch(x){}})}
var aw;
/* Si algo llama R() durante la pelea, se reinserta la pelea en curso en vez de borrarla (antes saltaba directo al resultado) */
{const _Rf=R;R=function(){const old=FN&&FN.isConnected?FN:null;const r=_Rf.apply(this,arguments);try{if(old){const n=$('arf');if(n&&n!==old)n.replaceWith(old)}}catch(e){}return r}}
async function finish(r,mi){emoOff();try{const dd=await fm().getDoc(fm().doc(FB.db,'users',me()));if(dd.exists()&&dd.data().arc!=null)S.me.arc=+dd.data().arc||0}catch(e){}const a=A(),won=(r.win===me()),ai=M.ar!=null?arIdx(cups()):0,ar=cfg().ar[ai];let d=0,shd=0;BG.end(won);const u=S.me,used=M.pk[me()],ranked=M.mode==='comp';
const arl={...(u.arl||{})},tor=M.mode==='torneo',n=(+u.arn||0)+(tor?0:1);if(M.mode!=='amigo'&&!tor)used.forEach(i=>arl[i]=n);
if(ranked)d=won?ar.w:-Math.min(ar.l,cups());if(ranked&&!won&&d<0&&(+shopS().arsh||0)>0){shd=1;d=0}const nc=Math.max(0,cups()+d);let cn=null;try{cn=coinCalc(won,ai,(mi?r.wb:r.wa)===0,u,M.mode,!!M.local)}catch(x){console.error(x)}
const cnt=M.mode==='comp'||M.mode==='clas',sk0=+u.arsk||0,sk1=cnt?(won?sk0+1:0):sk0,sb1=Math.max(+u.arsb||0,sk1);
a.res={shd,cn,sk:cnt?sk1:null,skOld:sk0,sb:sb1,bot:!!M.local,won,wa:mi?r.wa:r.wb,wb:mi?r.wb:r.wa,d,nc,old:ai,nw:arIdx(nc),ranked,rv:M.local?M.gu:(M.host===me()?M.gu:M.hu)};
const p={arn:n,arl,arw:(+u.arw||0)+(won?1:0),arx:(+u.arx||0)+(won?0:1),arsk:sk1,arsb:sb1,arh:[{w:won?1:0,d,m:M.mode,rv:a.res.rv||'',bot:M.local?1:0},...(u.arh||[])].slice(0,5)};if(ranked)p.arc=nc;Object.assign(u,p);try{await Promise.race([B.updateUser(me(),p),new Promise(r=>setTimeout(r,4000))])}catch(e){console.error(e);if(window.drToast)drToast('No se pudo guardar la partida')}
if(shd)shopSave({...shopS(),arsh:Math.max(0,(+shopS().arsh||0)-1)}).catch(()=>{});if(tor)setWin(M.tid,M.k,r.win).catch(e=>console.error(e));const re=M.local||tor?null:{code:M.code,host:M.host,rv:rival(),name:a.res.rv,mode:M.mode,ar:M.ar||0,ars:M.ars||{}};if(M.local&&ranked&&M.gb)botApply(M.gb,!won).catch(e=>console.error(e));stop();M=null;a.re=null;a.msg='';a.scr='res';if(cn&&cn.day){try{const sh=shopS();await shopSave({...sh,bonus:Math.max(0,+(sh.bonus)||0)+cn.t,arc:cn.day},'No se pudieron guardar las monedas.')}catch(x){console.error(x)}}if(re)rmStart(re);R();setTimeout(resFx,80)}
/* ---- vistas ---- */
const css=`.vxarw{padding:4px 0 90px}.vxarh{border-radius:22px;padding:18px;color:#fff;position:relative;overflow:hidden;box-shadow:0 12px 34px #0007}.vxarh:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 80% 0,#fff3,transparent 55%)}.vxarh>*{position:relative}.vxarh h2{margin:0;font:400 28px Anton,Impact,sans-serif;letter-spacing:.5px}.vxarem{position:absolute!important;right:10px;top:-6px;font-size:84px;opacity:.28}.vxarpb{height:10px;border-radius:9px;background:#0006;margin-top:10px;overflow:hidden}.vxarpb i{display:block;height:100%;background:linear-gradient(90deg,#fde047,#f59e0b)}
.vxarm{display:grid;gap:10px;margin:14px 0}.vxarb{border:0;border-radius:16px;padding:14px;font-family:inherit;font-weight:800;font-size:15px;color:#fff;text-align:left;cursor:pointer;display:flex;gap:12px;align-items:center;box-shadow:0 6px 16px #0005}.vxarb small{display:block;font-weight:600;opacity:.85;font-size:12px}.vxarb span{font-size:26px}
.vxarsc{display:flex;gap:8px;overflow:auto;padding:4px 2px 10px}.vxarsc>div{flex:0 0 112px;border-radius:14px;padding:10px;color:#fff;font-size:12px;font-weight:700;text-align:center}.vxarsc b{display:block;font-size:22px}
.vxargr{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.vxargr button{border:0;background:none;padding:0;border-radius:12px;position:relative}.vxargr .on{outline:3px solid #22c55e;outline-offset:1px}.vxargr .lk{opacity:.4}.vxarrw{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.vxarrw button,.vxarrw select{padding:6px 10px;border-radius:99px;border:1px solid var(--bd);background:var(--bg2);color:var(--tx);font-weight:700;font-size:12px}.vxarrw .on{background:var(--ac,#22c55e);color:#fff}
.vxarvs{display:flex;align-items:center;justify-content:center;gap:6px}.vxarc{width:38%;max-width:150px;text-align:center}.vxarn{font-weight:800;font-size:12px;margin-top:4px}.vxarx{font:400 30px Anton,Impact,sans-serif;color:#f59e0b;text-shadow:0 0 14px #f59e0b}.vxarrd{text-align:center;font-weight:800;margin:6px 0 10px}.vxarcat{display:grid;grid-template-columns:90px 1fr 50px;gap:8px;align-items:center;margin:8px 0;font-size:12px;font-weight:700}.vxarbar{display:flex;height:12px;border-radius:9px;overflow:hidden;background:#0004}.vxarbar i,.vxarbar u{display:block}
.vxarfx{border-radius:20px;padding:12px;color:#fff;min-height:380px}.vxarbig{text-align:center;padding:26px 12px}.vxarbig h2{font:400 44px Anton,Impact,sans-serif;margin:6px 0}.vxardot{display:inline-block;width:10px;height:10px;border-radius:50%;background:#fde047;margin:0 3px}.vxardn{border:0;border-radius:14px;padding:13px;width:100%;font-family:inherit;font-weight:800;font-size:15px;color:#fff;background:linear-gradient(135deg,#22c55e,#15803d);margin-top:10px}.vxardn[disabled]{opacity:.45}
html:not(.noanim) .vxarh:after{content:"";position:absolute;inset:-40%;background:conic-gradient(from 0deg,transparent,#fff2,transparent 30%);animation:arsp 9s linear infinite}@keyframes arsp{to{transform:rotate(360deg)}}html:not(.noanim) .vxarem{animation:arfl 3s ease-in-out infinite}@keyframes arfl{50%{transform:translateY(-8px) rotate(6deg)}}
.vxarb{font-family:system-ui,sans-serif}.vxsc{display:block;width:100%;height:auto}
.vxhero{border-radius:22px;overflow:hidden;color:#fff;box-shadow:0 14px 34px #0008;border:3px solid #fbbf24}.vxhi{padding:12px 16px 14px;background:#0b0620}.vxhi h2{margin:0;font:400 26px Anton,Impact,sans-serif}
.vxroad{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 0}.vxroad>div{flex:0 0 72%;max-width:250px;scroll-snap-align:start;border-radius:16px;overflow:hidden;background:#0b0620;color:#fff;border:2px solid #ffffff22;font-size:12px}.vxroad .now{border-color:#fbbf24}.vxroad .off svg{filter:grayscale(.9) brightness(.55)}.vxroad p{margin:0;padding:8px 10px;font-weight:700}
.vxslots{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:8px 0}.vxm{position:relative;aspect-ratio:3/4;border-radius:10px;border:2px solid #ffffff40;background:#1a1040 center top/cover;overflow:hidden;padding:0;color:#fff;font:800 9px system-ui,sans-serif}.vxm.empty{border-style:dashed;font-size:22px;opacity:.6}.vxm b{position:absolute;left:0;top:0;background:#000b;padding:1px 4px;border-radius:0 0 8px 0;font-size:11px}.vxm span{position:absolute;left:0;right:0;bottom:0;background:#000c;padding:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vxtop{position:sticky;top:0;z-index:8;background:#140a33;color:#fff;border-radius:16px;padding:10px;box-shadow:0 8px 20px #0009}.vxreq{display:flex;gap:6px;flex-wrap:wrap;font:800 11px system-ui}.vxreq i{font-style:normal;padding:3px 8px;border-radius:99px;background:#ffffff1c}.vxreq i.ok{background:#15803d}
.vxslots.three{grid-template-columns:repeat(3,64px);justify-content:center}.vxwarn{background:#450a0a;color:#fff;border:2px solid #ef4444;border-radius:16px;padding:12px;margin-bottom:10px;text-align:center;font-size:13px}
.vxargr .vxban{outline:4px solid #ef4444;background:#ef444440}.vxargr .vxban .vxarn{color:#ef4444}.vxargr .vxsafe{opacity:.55}
.vxtag{font:800 11px system-ui;color:#fde047}.vxodds{text-align:center;font-weight:800;font-size:13px;margin:8px 0}.vxarfx .vxarcat{margin:4px 0;padding:2px 6px;border-radius:8px}.vxarfx .vxarcat.mine{background:#fde04730}
.vxbot{background:repeating-linear-gradient(45deg,#facc15 0 14px,#111 14px 28px);color:#fff;text-shadow:0 0 5px #000,0 0 5px #000,0 0 5px #000;font:400 19px Anton,Impact,sans-serif;text-align:center;padding:13px 6px;border-radius:12px;margin-bottom:8px}.vxbotbig{background:#b91c1c}
.vxreal{background:#14532d;color:#fff;text-align:center;font-weight:800;font-size:12px;padding:6px;border-radius:10px;margin-bottom:8px}.vxsteps{display:flex;gap:4px;justify-content:center;margin-bottom:8px;font:800 11px system-ui}.vxsteps i{font-style:normal;padding:4px 8px;border-radius:99px;background:#ffffff1c}.vxsteps i.ok{background:#f59e0b;color:#111}
.vxm em{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;background:#000b;color:#fde047;font:800 9px system-ui;font-style:normal}
.vxstats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:8px}.vxstats div{color:#fff;border-radius:14px;padding:8px;text-align:center;font:700 12px system-ui}.vxstats b{display:block;font:400 28px Anton,Impact,sans-serif}
.vxhist{background:#140a33;color:#fff;border-radius:14px;padding:10px;margin-bottom:10px;font-size:13px}.vxhist p{display:flex;justify-content:space-between;gap:8px;margin:6px 0 0;padding:6px 8px;border-radius:8px;background:#ffffff0f}.vxhist p.w{border-left:4px solid #22c55e}.vxhist p.l{border-left:4px solid #ef4444}
.vxtabs{display:flex;gap:4px;margin:8px 0}.vxtabs button{flex:1;border:0;border-radius:10px;padding:7px 2px;background:#374151;color:#fff;font:800 12px system-ui}.vxtabs small{display:block;font-weight:600;font-size:10px;opacity:.75}.vxtabs .on{background:#f59e0b;color:#111}
.vxreg{background:#fde047;color:#111;font:800 12px system-ui;border-radius:10px;padding:6px 8px;margin:8px 0;text-align:center}.vxpide{background:#fff;color:#b91c1c;font-weight:800;border-radius:12px;padding:10px;margin-top:12px}
.vxpath{position:relative;display:grid;gap:12px;justify-items:center}.vxpath:before{content:"";position:absolute;top:0;bottom:0;width:6px;background:#8884;border-radius:6px}.vxpath>div{position:relative}.vxnode{width:100%;max-width:320px;border-radius:16px;overflow:hidden;background:#0b0620;color:#fff;border:3px solid #ffffff22}.vxnode p{margin:0;padding:8px 10px;font-weight:800}.vxnode:not(.ok) svg{filter:grayscale(.9) brightness(.55)}.vxnode.now{border-color:#fbbf24}.vxstop{background:#374151;color:#fff;border-radius:99px;padding:8px 14px;font-weight:800}.vxstop.ok{background:#15803d}.vxyo{background:#f59e0b;color:#111;border-radius:99px;padding:6px 14px;font-weight:800}
/* rediseño v13: más compacto en móvil, dos columnas y tamaños contenidos en PC */
.vxarw{max-width:1040px;margin:0 auto}.vxhome{display:grid;grid-template-columns:minmax(0,1fr);gap:10px}.vxhl,.vxhr{min-width:0}
.vxarh{padding:14px}.vxarh h2{font-size:24px}.vxarem{font-size:60px}
.vxarm{grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 0}.vxarb{flex-direction:column;align-items:flex-start;gap:2px;padding:12px;font-size:14px}.vxarb span{font-size:22px}.vxarb small{font-size:11px;line-height:1.25}
.vxarm>.vxarb:nth-child(3){grid-column:1/-1;flex-direction:row;align-items:center;gap:12px}.vxarm>div{grid-column:1/-1}
.vxarq{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.vxarq button{border:0;border-radius:12px;padding:11px 4px;color:#fff;font:800 13px system-ui}
.vxargr{grid-template-columns:repeat(3,minmax(0,1fr))}.vxargr .alk,.vxarc .alk{width:100%!important;height:auto!important;aspect-ratio:auto!important;display:flex!important;flex-direction:column}.vxargr .alk .alk-in,.vxarc .alk .alk-in{height:auto!important;flex:1 0 auto;position:relative;padding:5px!important}.vxargr .alk .alk-ph,.vxarc .alk .alk-ph{flex:none!important;height:auto!important;aspect-ratio:1/1!important}.vxslots{max-width:520px}.vxardn{margin-top:8px}
@media(min-width:900px){.vxhome{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:18px;align-items:start}
.vxarm{grid-template-columns:repeat(3,1fr)}.vxarm>.vxarb:nth-child(3){grid-column:auto;flex-direction:column;align-items:flex-start;gap:2px}
.vxargr{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}.vxarbig h2{font-size:36px}.vxarfx{min-height:300px;max-width:760px;margin-left:auto;margin-right:auto}
.vxtop,.vxwarn{max-width:760px;margin-left:auto;margin-right:auto}.vxroad>div{flex-basis:220px}.vxarw{padding-bottom:30px}}
/* muñeco */
.vxpet{order:-1;display:grid;grid-template-columns:112px minmax(0,1fr);gap:8px 12px;align-items:center;background:linear-gradient(160deg,#1e1b4b,#0f172a);border:1px solid #6d28d966;border-radius:20px;padding:12px;color:#fff}
.vxpm{height:150px;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}.vxpm .pt{--b:.62;flex:none}.vxpi{min-width:0}.vxpi b{font-size:16px}.vxpi small{display:block;opacity:.8;font-size:12px;margin:2px 0 6px}
.vxpl{font-size:11px;opacity:.85}.vxpbar{height:8px;border-radius:9px;background:#fff2;overflow:hidden;margin:3px 0 6px}.vxpbar i{display:block;height:100%;border-radius:9px;transition:width .5s}
.vxpf,.vxpt,.vxpa{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.vxpa{grid-template-columns:1fr}
.vxpf button,.vxpt button,.vxpa button,.vxpb{border:0;border-radius:11px;padding:8px 4px;background:#334155;color:#fff;font:800 12px system-ui;display:flex;flex-direction:column;align-items:center;gap:2px}.vxpf button span,.vxpt button span{font-size:21px}.vxpa button{flex-direction:row;justify-content:center;background:#1e293b}.vxpf button:disabled,.vxpt button:disabled,.vxpa button:disabled{opacity:.45}.vxpb{background:#7c3aed;padding:10px 14px;flex-direction:row;margin-top:6px}
.vxpch{display:flex;gap:5px;margin:2px 0 6px}.vxpch button{width:30px;height:30px;border-radius:50%;border:2px solid #fff3;background:#334155 center/cover;padding:0}.vxpch .on{border-color:#facc15}
.vxpc{position:relative;cursor:pointer}.vxpc.tk{opacity:.4;filter:grayscale(1);cursor:default}
.pt{position:relative;width:170px;height:210px;margin:30px auto 0;transform:scale(calc(var(--s,1)*var(--b,1)));transform-origin:50% 100%}
.pt-w{position:absolute;inset:0;transform-origin:50% 100%}.pt-sh{position:absolute;bottom:0;left:50%;width:90px;height:14px;margin-left:-45px;border-radius:50%;background:#0007;filter:blur(3px)}
.pt-bd{position:absolute;bottom:30px;left:50%;width:70px;height:76px;margin-left:-35px;border-radius:26px 26px 18px 18px;background:linear-gradient(160deg,var(--c),#000a 150%);transform-origin:50% 100%;animation:ptbr 2.4s ease-in-out infinite;box-shadow:inset 0 -8px 12px #0004}
.pt-bd:after{content:"★";position:absolute;left:0;right:0;top:22px;text-align:center;color:#fff9;font-size:22px}
.pt-ar{position:absolute;top:6px;width:16px;height:52px;border-radius:9px;background:var(--c);filter:brightness(.85);transform-origin:50% 8px}.pt-ar.l{left:-12px}.pt-ar.r{right:-12px}
.pt-lg{position:absolute;bottom:-26px;width:22px;height:30px;border-radius:8px 8px 10px 10px;background:#1e293b}.pt-lg.l{left:8px}.pt-lg.r{right:8px}
.pt-ch{position:absolute;left:12px;right:12px;top:4px;height:8px;border-radius:0 0 12px 12px;border-bottom:4px solid #facc15}
.pt-h{position:absolute;bottom:92px;left:50%;width:118px;height:118px;margin-left:-59px;border-radius:50%;border:4px solid var(--c);background:#334155 center 18%/cover;display:flex;align-items:center;justify-content:center;font-size:48px;box-shadow:0 6px 16px #0007,inset 0 0 0 2px #fff3;animation:pth 2.4s ease-in-out infinite;transform-origin:50% 90%}
.pt-hat{position:absolute;bottom:190px;left:50%;margin-left:-22px;font-size:44px;line-height:1;animation:pth 2.4s ease-in-out infinite}
.pt-fx{position:absolute;top:70px;left:50%;margin-left:-16px;font-size:30px;opacity:0;pointer-events:none;white-space:nowrap}
.pt[data-mood=sad] .pt-h{animation:ptsad 3s ease-in-out infinite}.pt[data-mood=sad] .pt-bd{animation-duration:4s}
.pt[data-an=eat] .pt-h{animation:pteat .5s ease-in-out infinite}.pt[data-an=happy] .pt-w{animation:ptjump .45s ease-out 2}
.pt[data-an=dance] .pt-w{animation:ptsw .6s ease-in-out infinite}.pt[data-an=dance] .pt-ar.l{animation:ptau .6s ease-in-out infinite}.pt[data-an=dance] .pt-ar.r{animation:ptau .6s ease-in-out infinite reverse}
.pt[data-an=rap] .pt-h{animation:pteat .4s ease-in-out infinite}.pt[data-an=rap] .pt-ar.l{animation:ptar .5s ease-in-out infinite}.pt[data-an=rap] .pt-ar.r{animation:ptar .5s ease-in-out infinite reverse}
.pt[data-an=flip] .pt-w{animation:ptfl .9s ease-in-out}
.pt-fx.eat{animation:ptfood 1.2s ease-out}.pt-fx.happy{animation:ptnt .9s ease-out}.pt-fx.dance,.pt-fx.rap{animation:ptnt 1s ease-out infinite}.pt-fx.flip{animation:ptnt .9s ease-out}
@keyframes ptbr{50%{transform:scaleY(1.04) scaleX(.98)}}@keyframes pth{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-4px) rotate(2deg)}}
@keyframes ptjump{0%,100%{transform:translateY(0)}40%{transform:translateY(-34px)}}@keyframes pteat{0%,100%{transform:translateY(0)}50%{transform:translateY(9px) rotate(5deg)}}
@keyframes ptsad{0%,100%{transform:translateY(6px) rotate(7deg)}50%{transform:translateY(9px) rotate(9deg)}}@keyframes ptsw{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}
@keyframes ptau{0%,100%{transform:rotate(155deg)}50%{transform:rotate(-155deg)}}@keyframes ptar{0%,100%{transform:rotate(-70deg)}50%{transform:rotate(70deg)}}
@keyframes ptfl{0%{transform:translateY(0) rotate(0)}50%{transform:translateY(-50px) rotate(180deg)}100%{transform:translateY(0) rotate(360deg)}}
@keyframes ptfood{0%{opacity:0;transform:translate(70px,-30px) scale(1.4)}20%{opacity:1}80%{opacity:1;transform:translate(0,10px) scale(.8)}100%{opacity:0;transform:translate(0,14px) scale(.2)}}
@keyframes ptnt{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(-60px) rotate(20deg)}}
@media(min-width:900px){.vxhome{grid-template-columns:270px minmax(0,1fr)}.vxpet{order:0;grid-column:1;grid-row:1/3;grid-template-columns:1fr;text-align:center;position:sticky;top:70px;align-self:start}.vxhl,.vxhr{grid-column:2}.vxpm{height:270px}.vxpm .pt{--b:1}.vxpi{text-align:left}}
@media(min-width:1200px){.vxarw{max-width:1320px}.vxhome{grid-template-columns:300px minmax(0,1.1fr) minmax(0,.9fr)}.vxpet,.vxhl,.vxhr{grid-row:auto}.vxhl{grid-column:2}.vxhr{grid-column:3}}
.vxpm{position:relative;border-radius:14px}.vxpm:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;border-radius:14px}.vxpm .pt{z-index:1}
.vxpm[data-b=b_noche]:before{opacity:1;background:radial-gradient(2px 2px at 20% 30%,#fff,transparent),radial-gradient(2px 2px at 70% 20%,#fff,transparent),radial-gradient(1.5px 1.5px at 50% 60%,#fff,transparent),radial-gradient(2px 2px at 85% 50%,#fff,transparent);animation:pttw 2.5s infinite alternate}
.vxpm[data-b=b_neon]:before{opacity:1;background:linear-gradient(90deg,#f0abfc66,transparent 40%,#67e8f966);animation:pttw 1.5s infinite alternate}
@keyframes pttw{from{opacity:.25}to{opacity:1}}
.vxpg2{display:grid;grid-template-columns:1fr 1fr;gap:0 8px}
.vxptb{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,1fr);gap:4px}.vxptb button{border:0;border-radius:10px;padding:7px 2px;background:#1e293b;color:#fff;font:700 11px system-ui}.vxptb .on{background:#7c3aed}
.vxpt4{grid-template-columns:repeat(4,1fr)}.vxpt button em{font-style:normal;font-size:10px;opacity:.8}.vxpt4 button{font-size:11px}
.pt-nk{position:absolute;left:0;right:0;top:-6px;text-align:center;font-size:26px}
.pt-fc{position:absolute;bottom:124px;left:50%;margin-left:-28px;font-size:56px;line-height:1;animation:pth 2.4s ease-in-out infinite}
.pt[data-mood=sleep]{filter:brightness(.75)}.pt[data-mood=sleep] .pt-h,.pt[data-mood=sleep] .pt-fc,.pt[data-mood=sleep] .pt-hat{animation:none;transform:rotate(10deg) translateY(8px)}
.pt[data-mood=sleep] .pt-w:after{content:"💤";position:absolute;top:30px;right:-6px;font-size:30px;animation:ptnt 2s infinite}
.pt.dirty .pt-w:before{content:"🪰";position:absolute;top:40px;left:-8px;font-size:22px;animation:ptfly 1.4s infinite linear}
@keyframes ptfly{0%{transform:translate(0,0)}25%{transform:translate(14px,-10px)}50%{transform:translate(4px,8px)}75%{transform:translate(-8px,-4px)}100%{transform:translate(0,0)}}
.vxpts{display:flex;gap:6px;align-items:center;margin:10px 0}.vxpts button{border:0;border-radius:10px;padding:8px 10px;background:#1e293b;color:#fff;font:800 12px system-ui}.vxpts .on{background:#7c3aed}.vxpts b{margin-left:auto}
.vxpsg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.vxpsi{background:#1e293b;border-radius:14px;padding:10px 6px;text-align:center;color:#fff;display:flex;flex-direction:column;align-items:center;gap:6px}.vxpse{font-size:34px}.vxpsw{width:52px;height:34px;border-radius:8px;display:block}
.vxpsi button{border:0;border-radius:9px;padding:6px 8px;background:#7c3aed;color:#fff;font:800 12px system-ui}.vxpsi button.on{background:#475569}.vxpsi button:disabled{opacity:.45}
.vxpg{position:fixed;inset:0;background:#000b;z-index:99;display:flex;align-items:center;justify-content:center}.vxpgb{background:#1e1b4b;border-radius:18px;padding:18px;width:min(92vw,360px);text-align:center;color:#fff}
.vxpgk{position:relative;height:26px;border-radius:13px;background:#334155;margin:14px 0;overflow:hidden}.vxpgk .z{position:absolute;left:38%;width:24%;top:0;bottom:0;background:#22c55e88}.vxpgk .c{position:absolute;top:2px;bottom:2px;width:10px;border-radius:5px;background:#fff;animation:pgm 1s linear infinite alternate}@keyframes pgm{from{left:0}to{left:calc(100% - 10px)}}
.vxpwh{text-align:center;margin:4px 0 12px}.vxpwh h2{margin:0}.vxpwbal{display:inline-flex;align-items:center;gap:6px;background:#1e293b;color:#fde047;font:800 15px system-ui;border-radius:999px;padding:6px 14px;margin:8px 0}.vxpwbal .coin{width:20px;height:20px}
.vxpwg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.vxpw{position:relative;overflow:hidden;border-radius:18px;padding:12px 10px 10px;color:#fff;background:linear-gradient(150deg,var(--c1),var(--c2));box-shadow:0 8px 20px #0006,inset 0 0 0 1px #ffffff30;display:flex;flex-direction:column;gap:6px}
.vxpw:after{content:"";position:absolute;top:-30%;left:-60%;width:40%;height:160%;background:linear-gradient(90deg,transparent,#ffffff40,transparent);transform:rotate(20deg);animation:pwsh 4.5s ease-in-out infinite;pointer-events:none}
.vxpwr{position:absolute;top:8px;left:8px;background:#000a;border-radius:8px;padding:2px 7px;font:900 10px system-ui;letter-spacing:.5px}
.vxpwi{width:76px;height:76px;margin:10px auto 0;border-radius:20px;background:#00000040;display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 0 2px #ffffff30;animation:pwfl 3s ease-in-out infinite}.vxpwi svg{width:58px;height:58px;filter:drop-shadow(0 3px 4px #0008)}
.vxpwn{text-align:center;font:900 14px system-ui;line-height:1.15}.vxpwd{margin:0;text-align:center;font:600 11px/1.3 system-ui;opacity:.92;flex:1}
.vxpwf{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:2px}.vxpwp{display:inline-flex;align-items:center;gap:4px;background:#000a;border-radius:999px;padding:4px 9px;font:900 13px system-ui;color:#fde047}.vxpwp .coin{width:16px;height:16px}
.vxpw button{border:0;border-radius:10px;padding:7px 10px;background:#fff;color:#111;font:900 12px system-ui}.vxpw button:disabled{opacity:.45}
.vxpwo{text-align:center;font:800 11px system-ui;background:#000a;border-radius:8px;padding:3px}
.vxpwblk{background:#1e1b4b;border-radius:14px;padding:10px;margin:10px 0;color:#fff}
.vxpb{display:block;margin:4px auto 0;max-width:100%;border-radius:8px;padding:3px 6px;font:800 10px system-ui;color:#fff;background:#475569;animation:pwpop .5s ease-out}.vxpb.on{background:linear-gradient(135deg,#f59e0b,#dc2626);box-shadow:0 0 12px #f59e0bcc}
.vxarc.pwon{animation:pwglow 1.2s ease-out}.vxarc.pwhit{animation:pwhit .6s ease-out}
@keyframes pwfl{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes pwsh{0%{left:-60%}55%,100%{left:130%}}
@keyframes pwpop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.15)}100%{transform:scale(1);opacity:1}}
@keyframes pwglow{0%{filter:brightness(1)}30%{filter:brightness(1.8) drop-shadow(0 0 16px #fbbf24);transform:scale(1.08)}100%{filter:none;transform:none}}
@keyframes pwhit{0%,100%{transform:none}20%{transform:translateX(-7px);filter:hue-rotate(-40deg) brightness(1.3)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}}
.vxarc{position:relative}
.vxodb{display:flex;height:14px;border-radius:9px;overflow:hidden;background:#0005;margin:0 0 8px}.vxodb i{display:block;height:100%}
.vxrco{margin-top:10px}.vxrcl{display:flex;flex-wrap:wrap;justify-content:center}.vxrcl span{display:inline-block;background:#0006;border-radius:999px;padding:3px 9px;margin:3px;font:700 11px system-ui}
html .vxarw .vxpwi{animation:pwfl 3s ease-in-out infinite!important}
html .vxarw .vxpw:after{animation:pwsh 4.5s ease-in-out infinite!important}
html .vxarw .vxpb{animation:pwpop .5s ease-out!important}
html .vxarw .vxarc.pwon{animation:pwglow 1.2s ease-out!important}

/* ===== Rediseño pantalla principal (estilo juego de cartas) ===== */
.crh{position:relative;border-radius:24px;overflow:hidden;color:#fff;padding:12px 12px 14px;box-shadow:0 14px 34px #0008,inset 0 0 0 2px #ffffff25;isolation:isolate}
.crh:before{content:"";position:absolute;inset:-60%;background:conic-gradient(from 0deg,transparent,#ffffff26 7%,transparent 14%,transparent 50%,#ffffff1c 57%,transparent 64%);z-index:-1}
.crt{display:flex;justify-content:space-between;align-items:center;gap:8px}.crt h2{margin:0;font:400 22px Anton,Impact,sans-serif;letter-spacing:.5px;text-shadow:0 2px 0 #0006}.crt small{display:block;font:800 11px system-ui;opacity:.85}
.crp{display:inline-flex;align-items:center;gap:6px;background:#0008;border-radius:999px;padding:5px 12px;font:900 15px system-ui;box-shadow:inset 0 0 0 1px #fbbf2466}
.crd{position:relative;margin:10px auto 0;max-width:330px;border-radius:20px;overflow:hidden;border:3px solid #0f172a;box-shadow:0 10px 24px #0008,0 0 0 2px #ffffff30;background:#0b1220}
.crd .vxsc{display:block}
.crn{position:absolute;right:6px;top:8px;width:88px;border-radius:12px;overflow:hidden;text-align:center;box-shadow:0 4px 10px #0007;border:2px solid #fff}.crn i{display:block;background:#fbbf24;color:#451a03;font:400 10px Anton,Impact,sans-serif;font-style:normal;padding:2px 0}.crn b{display:block;background:#fff;color:#111;font:900 11px/1.1 system-ui;padding:4px 3px}
.crbar{display:flex;align-items:center;gap:6px;padding:7px 10px;background:#0f172a}.crbar span{font-size:18px}.crbar div{flex:1;height:11px;border-radius:9px;background:#334155;overflow:hidden}.crbar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#38bdf8,#2563eb)}.crbar small{font:800 11px system-ui;opacity:.9}
.crfx{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden}.crfx span{position:absolute;opacity:0;font-size:20px}
html:not(.noanim) .crh:before{animation:arsp 16s linear infinite}
html:not(.noanim) .crd{animation:crfl 4.2s ease-in-out infinite}
html:not(.noanim) .crfx span{animation:crup 7s linear infinite}
html:not(.noanim) .crfx span.k{animation:crco 3.6s ease-in infinite}
@keyframes crfl{50%{transform:translateY(-5px)}}
@keyframes crup{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:.9}100%{transform:translateY(-190px) scale(1.15) rotate(25deg);opacity:0}}
@keyframes crco{0%{transform:translateY(-30px) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(260px) rotate(540deg);opacity:0}}
.crb{display:flex;align-items:center;margin:12px 0 0;border-radius:44px;background:linear-gradient(#ef4444,#991b1b);border:3px solid #7f1d1d;padding:7px;box-shadow:0 6px 0 #5b1111,0 14px 24px #0008}
.crb .go{flex:1;border:0;border-radius:18px;background:linear-gradient(#fde047,#f59e0b);color:#fff;font:400 34px Anton,Impact,sans-serif;letter-spacing:1px;text-shadow:0 3px 0 #b45309,0 0 8px #0005;padding:13px 0;box-shadow:inset 0 -6px 0 #d97706,0 3px 0 #92400e;cursor:pointer}
.crb .go:active{transform:translateY(3px)}
.crb .sd{flex:none;width:64px;height:64px;margin:0 6px;border-radius:50%;border:3px solid #fff9;background:radial-gradient(circle at 35% 30%,#7dd3fc,#1d4ed8);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:26px;line-height:1;box-shadow:0 4px 0 #1e3a8a;cursor:pointer;padding:0}
.crb .sd.g{background:radial-gradient(circle at 35% 30%,#86efac,#15803d);box-shadow:0 4px 0 #14532d}
.crb .sd small{font:800 9px system-ui;margin-top:2px}
.crb .sd:active{transform:translateY(2px)}
html:not(.noanim) .crb .go{animation:crpu 1.9s ease-in-out infinite}
@keyframes crpu{50%{transform:scale(1.035);filter:brightness(1.12)}}

/* ===== Fondo animado de la pelea según la arena ===== */
.vxarfx.fa{position:relative;overflow:hidden}.vxarfx.fa>*{position:relative;z-index:1}
.fa:before,.fa:after{content:"";position:absolute;inset:0;pointer-events:none;z-index:0}
.fa0:after,.fa3:after,.fa6:after,.fa9:after{inset:-20% 0;background-image:radial-gradient(2px 2px at 20% 30%,var(--fc),transparent),radial-gradient(3px 3px at 70% 60%,#fff,transparent),radial-gradient(2px 2px at 45% 82%,var(--fc),transparent),radial-gradient(2px 2px at 86% 18%,#fff,transparent),radial-gradient(3px 3px at 8% 70%,var(--fc),transparent),radial-gradient(2px 2px at 58% 12%,#fff,transparent)}
.fa0:after{opacity:.35}.fa3:after{opacity:.8}.fa6:after{opacity:.9}.fa9:after{opacity:1;filter:drop-shadow(0 0 3px #fde047)}
.fa1:before,.fa8:before{background:radial-gradient(circle,transparent 38%,var(--fc) 41%,transparent 45%);opacity:0}
.fa2:before{background:radial-gradient(ellipse at 50% 105%,var(--fc),transparent 62%);opacity:.15}
.fa4:before{background:linear-gradient(100deg,transparent 38%,#ffffff40 50%,transparent 62%);width:60%;opacity:.8}
.fa7:before{inset:-60%;background:conic-gradient(from 0deg,transparent,var(--fc) 6%,transparent 12%,transparent 50%,var(--fc) 56%,transparent 62%);opacity:.22}
.fa5:after{background:radial-gradient(70px 70px at 14% 18%,#fff,transparent),radial-gradient(60px 60px at 82% 26%,#fff,transparent),radial-gradient(80px 80px at 50% 8%,#fffc,transparent),radial-gradient(60px 60px at 30% 70%,#fff8,transparent),radial-gradient(70px 70px at 90% 78%,#fff8,transparent);opacity:0}
html:not(.noanim) .fa0:after{animation:faU 14s linear infinite}html:not(.noanim) .fa3:after{animation:faU 9s linear infinite}html:not(.noanim) .fa6:after{animation:faU 6s linear infinite}html:not(.noanim) .fa9:after{animation:faD 8s linear infinite}
html:not(.noanim) .fa1:before,html:not(.noanim) .fa8:before{animation:faR 3.2s ease-out infinite}
html:not(.noanim) .fa2:before{animation:faB .555s ease-out infinite}
html:not(.noanim) .fa4:before{animation:faS 5s ease-in-out infinite alternate}
html:not(.noanim) .fa7:before{animation:arsp 22s linear infinite}
html:not(.noanim) .fa5:after{animation:faF 3.4s steps(1) infinite}
@keyframes faU{from{transform:translateY(14%)}to{transform:translateY(-14%)}}
@keyframes faD{from{transform:translateY(-14%)}to{transform:translateY(14%)}}
@keyframes faR{0%{transform:scale(.2);opacity:.7}100%{transform:scale(1.9);opacity:0}}
@keyframes faB{0%{transform:scale(.85);opacity:.55}100%{transform:scale(1.15);opacity:.1}}
@keyframes faS{from{transform:translateX(-30%)}to{transform:translateX(100%)}}
@keyframes faF{0%,88%,100%{opacity:0}90%{opacity:1}93%{opacity:.1}96%{opacity:.8}98%{opacity:0}}

/* ===== Marcos de carta ===== */
.fr{position:relative}.fr:after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:3;padding:4px;background:var(--fg);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.fr-oro{--fg:linear-gradient(135deg,#fde047,#b45309,#fde047);box-shadow:0 0 14px #fbbf24aa}
.fr-neo{--fg:linear-gradient(135deg,#22d3ee,#e879f9);box-shadow:0 0 14px #22d3eeaa}
.fr-fue{--fg:linear-gradient(0deg,#ef4444,#f97316,#fde047);box-shadow:0 0 16px #f97316aa}
.fr-hie{--fg:linear-gradient(135deg,#e0f2fe,#38bdf8,#bae6fd);box-shadow:0 0 14px #38bdf8aa}
.fr-arc{--fg:linear-gradient(135deg,#f43f5e,#f59e0b,#22c55e,#3b82f6,#a855f7)}
html:not(.noanim) .fr-fue{animation:frfl 1.2s ease-in-out infinite}
html:not(.noanim) .fr-neo:after,html:not(.noanim) .fr-arc:after{animation:frhue 3s linear infinite}
@keyframes frfl{50%{box-shadow:0 0 24px #fde047cc}}
@keyframes frhue{to{filter:hue-rotate(360deg)}}

/* ===== Camino de copas ===== */
.rdhd{display:flex;align-items:baseline;justify-content:space-between;gap:8px}.rdhd h2{margin:0}.rdhd small{opacity:.8;font-weight:800}
.rdp{position:relative;padding:6px 0 30px;background:radial-gradient(circle at 20% 10%,#1e3a8a55,transparent 50%),repeating-linear-gradient(45deg,#0b1a3a 0 22px,#0d2147 22px 44px);border-radius:18px;margin-top:8px;overflow:hidden}
.rdp:before{content:"";position:absolute;left:50%;top:0;bottom:0;width:6px;margin-left:-3px;background:#334155;border-radius:4px}
.rdr{position:relative;display:flex;align-items:center;min-height:104px;padding:6px 10px}.rdr.r{justify-content:flex-end;padding-right:12%}.rdr.l{justify-content:flex-start;padding-left:12%}
.rdr:after{content:"";position:absolute;left:50%;top:0;bottom:0;width:6px;margin-left:-3px;background:#334155}.rdr.ok:after{background:linear-gradient(#fde047,#f59e0b)}
.rdcp{position:absolute;left:8px;top:50%;transform:translateY(-50%);font:900 13px system-ui;color:#fff;text-shadow:0 2px 0 #000a;z-index:2}
.rdn{position:relative;z-index:2;width:104px;min-height:92px;border-radius:16px;border:3px solid var(--q,#64748b);background:linear-gradient(#e2e8f0,#94a3b8);color:#0f172a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 4px;cursor:pointer;box-shadow:0 5px 0 #0006,0 0 14px #0004}
.rdn .rdi{font-size:34px;line-height:1}.rdn small{font:800 10px/1.1 system-ui;text-align:center}.rdst{position:absolute;bottom:-10px;font:900 11px system-ui;font-style:normal;background:#0f172a;color:#fff;border-radius:999px;padding:2px 8px}.rdst.go{background:linear-gradient(#fde047,#f59e0b);color:#451a03}
.rdn.lk{filter:grayscale(.85) brightness(.8)}.rdn.dn{opacity:.6}.rdn.rd{box-shadow:0 5px 0 #0006,0 0 22px var(--q)}
html:not(.noanim) .rdn.rd{animation:rdpu 1.4s ease-in-out infinite}html:not(.noanim) .rdn.rd .rdst.go{animation:rdbo .8s ease-in-out infinite}
@keyframes rdpu{50%{transform:scale(1.07)}}@keyframes rdbo{50%{transform:translateY(-3px)}}
.rdb{position:relative;z-index:2;margin:10px 8px;border-radius:20px;padding:10px;background:linear-gradient(180deg,var(--a2),var(--a1)bb);border:3px solid #0f172a;box-shadow:0 8px 20px #0008;text-align:center}.rdb.now{box-shadow:0 0 0 3px #fde047,0 8px 20px #0008}
.rdsc{max-width:230px;margin:0 auto;border-radius:14px;overflow:hidden}.rdsc .vxsc{display:block}
.rdrb{margin:8px auto 0;display:inline-flex;gap:8px;align-items:center;background:linear-gradient(#38bdf8,#1d4ed8);border:2px solid #fff6;border-radius:12px;padding:4px 12px;color:#fff;font:900 13px system-ui}.rdrb b{font:400 16px Anton,Impact,sans-serif}.rdrb em{font-style:normal;background:#0006;border-radius:8px;padding:1px 7px}
html:not(.noanim) .rdb .rdsc{animation:crfl 4.2s ease-in-out infinite}
.rdyo{position:relative;z-index:3;margin:6px auto;width:max-content;max-width:90%;background:#fde047;color:#451a03;border-radius:999px;padding:5px 14px;font:900 13px system-ui}html:not(.noanim) .rdyo{animation:rdbo 1.2s ease-in-out infinite}
.rddot{display:inline-block;margin-left:6px;min-width:18px;padding:0 5px;border-radius:999px;background:#ef4444;color:#fff;font:900 11px/18px system-ui;text-align:center}
.rdmo{position:fixed;inset:0;z-index:200;background:#000b;display:flex;align-items:center;justify-content:center;padding:18px}
.rdmc{width:min(330px,100%);border-radius:22px;padding:16px;text-align:center;color:#fff;background:linear-gradient(180deg,#1e293b,#0f172a);border:3px solid var(--q);box-shadow:0 0 34px var(--q);display:flex;flex-direction:column;gap:10px;position:relative}
.rdmc b{font:400 22px Anton,Impact,sans-serif;letter-spacing:.5px}.rdmc p{margin:0;opacity:.85;font-size:13px}.rdmc em{font:400 20px Anton,Impact,sans-serif;font-style:normal;color:#fde047}
.rdrar{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--q);color:#fff;border-radius:999px;padding:2px 12px;font:900 11px system-ui;text-transform:uppercase}
.rdpv{min-height:110px;display:flex;align-items:center;justify-content:center}.rdcoin{font-size:60px;display:flex;flex-direction:column;align-items:center;line-height:1.1;color:#fff}.rdcoin b{font:400 24px Anton,Impact,sans-serif;font-size:24px}
.rdshi{width:190px}.rdok{color:#4ade80;font-weight:900}.rdlk{color:#fbbf24;font-weight:900}
html:not(.noanim) .rdwin .rdpv{animation:rdpop .7s cubic-bezier(.2,1.4,.4,1)}@keyframes rdpop{0%{transform:scale(.2) rotate(-12deg);opacity:0}100%{transform:none;opacity:1}}
/* ===== Exclusivos del Camino de copas (solo se ganan en el Camino) ===== */
@property --rda{syntax:"<angle>";inherits:true;initial-value:0deg}
@keyframes rdspin{to{--rda:360deg}}
@keyframes rdfloat{50%{transform:translateY(-6px)}}
@keyframes rdsh{from{transform:translateX(-130%)}to{transform:translateX(130%)}}
@keyframes rdflk{50%{opacity:.65}}
@keyframes rdhr{50%{filter:hue-rotate(-45deg) brightness(1.35)}}
@keyframes rdge{50%{box-shadow:0 0 30px #fde047cc,0 0 62px #f59e0b66}}
@keyframes rdgc{50%{box-shadow:0 0 26px #fff,0 0 56px #38bdf8bb}}
@keyframes rdgt{50%{box-shadow:0 0 28px #c4b5fd,0 0 54px #7c3aedaa}}
@keyframes rdgd{50%{box-shadow:0 0 32px #fb923c,0 0 58px #ef4444aa}}
@keyframes rdgs{50%{box-shadow:0 0 38px #d8b4fe,0 0 74px #7e22cebb,inset 0 0 42px #000}}
.rdpv{min-height:160px}
.rdn .rdi{display:flex;align-items:center;justify-content:center;height:46px;font-size:34px}
.rdn .rdi svg{display:block}
.rdcn{display:flex;flex-direction:column;align-items:center;gap:4px;color:#fff}.rdcn b{font:400 28px Anton,Impact,sans-serif;text-shadow:0 2px 0 #0008}
html:not(.noanim) .rdcn svg{animation:rdfloat 2.2s ease-in-out infinite;filter:drop-shadow(0 0 12px #fbbf24aa)}
.rdcardpv{position:relative;width:104px;height:140px;border-radius:14px;margin:auto;background:radial-gradient(circle at 50% 26%,#52627a,#0f172a 72%);display:flex;align-items:center;justify-content:center}
.rdcardpv svg{width:58%;height:auto;opacity:.92}
.rdmini{position:relative;width:32px;height:44px;border-radius:8px;display:block;background:radial-gradient(circle at 50% 26%,#52627a,#0f172a 72%)}
.rdmini.fr:after{padding:3px!important}
.rdxpv>*{zoom:.62;flex:none}.rdxpv .rdtrpv,.rdxpv .rdfxpv{zoom:.5}.rdxpv .rdbn.pv{width:150px;height:46px;font-size:17px;letter-spacing:1px}.rdxpv .rdbn.pv{margin:0}
.rdxh{margin:16px 0 0;padding:12px 14px;border-radius:16px;background:linear-gradient(135deg,#312e81,#1e1b4b);color:#fff;border:2px solid #818cf8}.rdxh small{display:block;opacity:.8;margin-top:2px}
.rdxc .vxpwr{background:#0009;color:#fff}
/* marcos de carta */
.fr.fr-cristal{box-shadow:0 0 16px #67e8f9aa,0 0 34px #a5f3fc44}
.fr.fr-cristal:after{padding:5px;background:conic-gradient(from var(--rda),#e0f2fe,#38bdf8,#fff,#7dd3fc,#0ea5e9,#fff,#bae6fd,#e0f2fe)}
html:not(.noanim) .fr.fr-cristal:after{animation:rdspin 7s linear infinite}
html:not(.noanim) .fr.fr-cristal{animation:rdgc 2.4s ease-in-out infinite}
.fr.fr-eclipse{box-shadow:0 0 18px #fbbf2488,0 0 40px #f59e0b33}
.fr.fr-eclipse:after{padding:6px;background:conic-gradient(from var(--rda),#05050a 0deg,#7c2d12 50deg,#fde68a 100deg,#fff 118deg,#fbbf24 135deg,#05050a 190deg,#05050a 360deg)}
html:not(.noanim) .fr.fr-eclipse:after{animation:rdspin 3.4s linear infinite}
html:not(.noanim) .fr.fr-eclipse{animation:rdge 2.2s ease-in-out infinite}
.fr.fr-torm{box-shadow:0 0 16px #8b5cf6aa}
.fr.fr-torm:after{padding:5px;background:repeating-conic-gradient(from var(--rda),#1e1b4b 0 10deg,#6d28d9 10deg 13deg,#e9d5ff 13deg 14deg,#1e1b4b 14deg 26deg)}
html:not(.noanim) .fr.fr-torm:after{animation:rdspin 2.6s linear infinite reverse,rdflk .9s steps(2,end) infinite}
html:not(.noanim) .fr.fr-torm{animation:rdgt 1.5s ease-in-out infinite}
.fr.fr-dragon{box-shadow:0 0 18px #f9731688}
.fr.fr-dragon:after{padding:6px;background:repeating-linear-gradient(135deg,#052e16 0 5px,#16a34a 5px 7px,#fde047 7px 8px,#052e16 8px 13px)}
html:not(.noanim) .fr.fr-dragon:after{animation:rdhr 2.2s ease-in-out infinite}
html:not(.noanim) .fr.fr-dragon{animation:rdgd 1.6s ease-in-out infinite}
.fr.fr-singu{box-shadow:0 0 22px #a855f7aa,inset 0 0 26px #000c;outline:2px solid #c084fc44;outline-offset:3px}
.fr.fr-singu:after{padding:6px;background:conic-gradient(from var(--rda),#000,#3b0764,#c084fc,#fff,#c084fc,#3b0764,#000)}
html:not(.noanim) .fr.fr-singu:after{animation:rdspin 2s linear infinite}
html:not(.noanim) .fr.fr-singu{animation:rdgs 2.4s ease-in-out infinite}
/* títulos de arena */
.rdtw{display:flex;justify-content:center;margin:0 0 10px}
.rdtt{position:relative;display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:8px;font:400 15px/1 Anton,Impact,sans-serif;letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;color:#fff;text-shadow:0 2px 0 #0007;overflow:hidden;vertical-align:middle}
.rdtt i{width:8px;height:8px;transform:rotate(45deg);background:currentColor;opacity:.9;flex:none}
.rdtt.big{font-size:19px;padding:9px 22px}.rdtt.mini{font-size:10px;padding:3px 8px;gap:5px;margin-top:3px}.rdtt.mini i{width:5px;height:5px}
.rdtt-t1{background:linear-gradient(180deg,#94a3b8,#475569 55%,#334155);border:2px solid #cbd5e1;box-shadow:0 3px 0 #0f172a,inset 0 1px 0 #fff6}
.rdtt-t2{background:linear-gradient(180deg,#f59e0b,#b45309 55%,#78350f);border:2px solid #fcd34d;box-shadow:0 3px 0 #451a03,inset 0 1px 0 #fff6;color:#fff7ed}
.rdtt-t3{background:linear-gradient(180deg,#7dd3fc,#2563eb 55%,#1e3a8a);border:2px solid #e0f2fe;box-shadow:0 3px 0 #172554,0 0 14px #38bdf877,inset 0 1px 0 #fff8}
.rdtt-t4{background:linear-gradient(180deg,#fde047,#ca8a04 55%,#854d0e);border:2px solid #fff3a3;color:#422006;text-shadow:0 1px 0 #fff8;box-shadow:0 3px 0 #451a03,0 0 18px #fbbf24aa,inset 0 1px 0 #fffa}
.rdtt-t5{background:linear-gradient(#1a0b2e,#2e1065) padding-box,conic-gradient(from var(--rda),#fde047,#f43f5e,#a855f7,#22d3ee,#fde047) border-box;border:3px solid transparent;box-shadow:0 0 20px #a855f799;text-shadow:0 0 10px #fde047,0 2px 0 #000}
html:not(.noanim) .rdtt-t5{animation:rdspin 3s linear infinite}
.rdtt-t3:after,.rdtt-t4:after,.rdtt-t5:after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,#fffa 50%,transparent 70%);transform:translateX(-130%)}
html:not(.noanim) .rdtt-t3:after,html:not(.noanim) .rdtt-t4:after,html:not(.noanim) .rdtt-t5:after{animation:rdsh 2.6s ease-in-out infinite}
/* banners de victoria */
.rdbn{position:absolute;left:0;right:0;top:34%;height:96px;display:flex;align-items:center;justify-content:center;gap:10px;overflow:hidden;color:#fff;font:400 38px Anton,Impact,sans-serif;letter-spacing:4px;text-shadow:0 3px 0 #0008,0 0 18px #0009;pointer-events:none}
.rdbn.pv{position:relative;top:0;width:270px;height:64px;font-size:24px;letter-spacing:2px;margin:auto}
.rdbn span{position:relative;z-index:2;white-space:nowrap}.rdbn svg{position:relative;z-index:2;flex:none}
.rdbn:before,.rdbn:after{content:"";position:absolute;inset:0}
.rdbn-rug{background:linear-gradient(100deg,#450a0a,#b91c1c 40%,#ef4444 50%,#b91c1c 60%,#450a0a);clip-path:polygon(0 14%,100% 0,100% 86%,0 100%)}
.rdbn-rug:before{background:repeating-linear-gradient(100deg,transparent 0 14px,#0004 14px 18px)}
.rdbn-rug:after{background:linear-gradient(0deg,#fde04766,transparent 45%)}
.rdbn-sob{background:linear-gradient(180deg,#78350f,#fbbf24 18%,#fff3a3 50%,#fbbf24 82%,#78350f);color:#431407;text-shadow:0 1px 0 #fff9;border-top:3px solid #fff3a3;border-bottom:3px solid #fff3a3}
.rdbn-sob:before{background:linear-gradient(100deg,transparent 35%,#fffc 50%,transparent 65%);transform:translateX(-130%)}
.rdbn-imp{background:linear-gradient(90deg,#082f49,#0369a1 30%,#0ea5e9 50%,#0369a1 70%,#082f49);clip-path:polygon(4% 0,100% 0,96% 100%,0 100%)}
.rdbn-imp:before{background:repeating-linear-gradient(90deg,transparent 0 30px,#fff4 30px 34px,transparent 34px 80px);background-size:160px 100%}
html:not(.noanim) .rdbn.pv.rdbn-sob:before,.rdbn.live.rdbn-sob:before{animation:rdsh 1.8s ease-in-out infinite}
@keyframes rdsl{to{background-position:-160px 0}}
html:not(.noanim) .rdbn.pv.rdbn-imp:before,.rdbn.live.rdbn-imp:before{animation:rdsl .5s linear infinite}
/* estelas (vista previa) */
.rdtrpv{position:relative;width:190px;height:140px;margin:auto;display:flex;align-items:center;justify-content:center}
.rdtrpv .rdcardpv{width:78px;height:106px}
.rdtrpv i{position:absolute;left:50%;top:50%;display:block;pointer-events:none}
.rdtrpv i.r{width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:3px solid #67e8f9;box-shadow:0 0 12px #22d3ee;transform:scale(var(--s));opacity:calc(1.1 - var(--s)/2.4)}
.rdtrpv i.sh{width:10px;height:20px;margin:-10px 0 0 -5px;background:linear-gradient(135deg,#fff,#7dd3fc);clip-path:polygon(50% 0,100% 55%,50% 100%,0 55%);filter:drop-shadow(0 0 4px #38bdf8);transform:rotate(var(--a)) translateY(calc(var(--d) * -1)) rotate(var(--q))}
.rdtrpv i.cm{width:64px;height:5px;margin:-2px 0 0 -32px;border-radius:5px;background:linear-gradient(90deg,transparent,#fbbf24,#fff);filter:drop-shadow(0 0 5px #f59e0b);transform:rotate(var(--a)) translateX(var(--d))}
@keyframes rdrg{from{transform:scale(.4);opacity:1}to{transform:scale(2.3);opacity:0}}
@keyframes rdsq{from{transform:rotate(var(--a)) translateY(-26px) rotate(var(--q));opacity:1}to{transform:rotate(var(--a)) translateY(calc(var(--d) * -1.5)) rotate(calc(var(--q) + 200deg));opacity:0}}
@keyframes rdcmk{from{transform:rotate(var(--a)) translateX(30px) scaleX(.3);opacity:1}to{transform:rotate(var(--a)) translateX(calc(var(--d) * 1.7)) scaleX(1);opacity:0}}
html:not(.noanim) .rdtrpv i.r{animation:rdrg 1.9s ease-out infinite var(--dl)}
html:not(.noanim) .rdtrpv i.sh{animation:rdsq 1.6s ease-out infinite var(--dl)}
html:not(.noanim) .rdtrpv i.cm{animation:rdcmk 1.4s ease-out infinite var(--dl)}
/* efectos de victoria (vista previa) */
.rdfxpv{position:relative;width:200px;height:150px;margin:auto;overflow:hidden;border-radius:14px;background:radial-gradient(circle at 50% 120%,#3b0764,#0f172a 70%)}
.rdfxpv .tf{position:absolute;top:var(--y);left:var(--x);width:26px;height:26px;transform:rotate(var(--q))}
@keyframes rdfall{from{transform:translateY(-40px) rotate(var(--q))}to{transform:translateY(190px) rotate(calc(var(--q) + 220deg))}}
html:not(.noanim) .rdfxpv .tf{animation:rdfall 2.4s linear infinite var(--dl)}
.rdfxpv .bs{position:absolute;left:var(--x);top:var(--y);width:0;height:0}
.rdfxpv .bs i{position:absolute;left:-1.5px;top:0;width:3px;height:20px;border-radius:3px;background:var(--c);box-shadow:0 0 6px var(--c);transform:rotate(var(--a)) translateY(-22px)}
@keyframes rdbst{0%{transform:scale(.2);opacity:1}100%{transform:scale(1.5);opacity:0}}
html:not(.noanim) .rdfxpv .bs{animation:rdbst 1.7s ease-out infinite var(--dl)}
.rdxbz{zoom:.62;display:flex;align-items:center;justify-content:center;min-height:100px}
html .vxarw .vxarc.pwhit{animation:pwhit .6s ease-out!important}
/* ===== Tienda · Estilo: vistas previas que caben en la tarjeta (celular y PC) ===== */
.vxpwi.cpv{width:100%;height:104px;margin:6px 0 0;padding:4px;box-sizing:border-box;border-radius:16px;overflow:hidden}
.vxpwi.cpv>span{white-space:nowrap;line-height:1;font-size:30px!important}
.vxpwi.cpv>span[style*="Anton"]{font-size:11px!important;padding:5px 8px!important;max-width:100%;overflow:hidden;text-overflow:ellipsis}
.vxpwi.cpv .fr{flex:none}
.vxpwf{flex-wrap:wrap}
.vxpwn{overflow-wrap:anywhere}
@media(min-width:700px){.vxpwg{grid-template-columns:repeat(auto-fill,minmax(190px,1fr))}.vxpwi.cpv{height:124px}}
`;
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:css}));
const R2=(x,y,w,h,f,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f}"/>`,CI=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,PO=(p,f)=>`<polygon points="${p}" fill="${f}"/>`,rp=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const PROP=[
()=>rp(24,i=>R2(62+(i%6)*30+(i/6&1)*12,34+(i/6|0)*13,27,10,'#b45309',2))+R2(150,45,50,9,'#22d3ee',4),
()=>`<ellipse cx="160" cy="112" rx="70" ry="20" fill="none" stroke="#fef08a" stroke-width="5"/>`+rp(9,i=>CI(64+i*24,76-(i%2)*7,9,'#052e16')+R2(55+i*24,83-(i%2)*7,18,22,'#052e16',7)),
()=>rp(2,s=>R2(62+s*154,36,42,76,'#111',5)+CI(83+s*154,58,11,'#a855f7')+CI(83+s*154,90,15,'#c084fc'))+rp(11,i=>R2(112+i*9,95-(i*37%40),6,(i*37%40)+8,'#e879f9',2)),
()=>rp(4,i=>R2(72+i*60,66,8,42,'#713f12')+CI(76+i*60,54,22,i%2?'#16a34a':'#22c55e'))+PO('130,108 160,70 190,108','#0e7490'),
()=>R2(70,24,180,14,'#7f1d1d',4)+PO('70,34 118,34 96,70 110,112 70,112','#dc2626')+PO('250,34 202,34 224,70 210,112 250,112','#dc2626')+PO('160,34 130,108 190,108','#fef9c344'),
()=>rp(3,i=>R2(64+i*8,62+i*14,192-i*16,11,['#fdba74','#fb923c','#ea580c'][i],3))+rp(2,s=>R2(72+s*170,18,5,60,'#cbd5e1')+R2(60+s*170,12,30,14,'#fef9c3',3)),
()=>R2(68,32,184,12,'#fde68a')+rp(6,i=>R2(76+i*32,44,13,66,'#fcd34d',3))+PO('68,32 160,8 252,32','#f59e0b'),
()=>CI(160,58,36,'#2563eb')+PO('140,40 168,34 176,56 154,66','#22c55e')+rp(6,i=>R2(62+i*38,70,3,40,'#e2e8f0')+PO(`${65+i*38},70 ${86+i*38},77 ${65+i*38},85`,['#ef4444','#facc15','#22c55e'][i%3])),
()=>PO('72,52 160,10 248,52','#be185d')+PO('92,66 160,34 228,66','#ec4899')+R2(104,66,112,46,'#831843')+R2(152,62,16,30,'#f1f5f9',8)+R2(158,90,4,20,'#f1f5f9'),
()=>rp(9,i=>PO(`160,66 ${20+i*35},0 ${38+i*35},0`,'#fde04733'))+R2(128,48,64,64,'#b91c1c',12)+R2(120,86,80,18,'#facc15',5)+PO('130,46 130,18 145,32 160,10 175,32 190,18 190,46','#fde047')];
const scene=i=>{const a=ARS[i];return `<svg class="vxsc" viewBox="0 0 320 180" aria-hidden="true">${R2(0,0,320,180,a[5])}${PO('20,0 70,0 190,180 90,180',a[4]+'33')}${PO('300,0 250,0 130,180 230,180',a[4]+'33')}${PO('40,116 160,76 280,116 160,156',a[4])}${PO('40,116 160,156 160,174 40,134','#0007')}${PO('280,116 160,156 160,174 280,134','#000a')}${PROP[i]()}${PO('108,128 160,111 212,128 160,145','#ffffff40')}${rp(14,k=>CI(10+k*23+(k%3)*4,8+k*53%40,1.6,'#fff9'))}</svg>`};
const mini=(c,fn)=>c?`<button class="vxm" style="background-image:url('${esc(c.img||'')}');border-color:${ALB_RAR[c.r][1]}" onclick="${fn}"><b>${st(c).m}</b>${lockN(c.id)?`<em>⏳<br>DESCANSA ${left(c.id)}</em>`:''}<span>${esc(c.n)}</span></button>`:`<button class="vxm empty" onclick="${fn}">+</button>`;
const slots=(ids,fn)=>`<div class="vxslots">${Array.from({length:10},(_,k)=>{const c=ids[k]&&byId(ids[k]);return mini(c,fn(c))}).join('')}</div>`;
/* ---- muñecos (mascotas): 1 por artista, se guardan en la tienda (shop.pets) ---- */
const PF=[['🍔','Hamburguesa',40,30,10],['🍕','Pizza',90,55,28],['🥩','Parrillada',160,80,60]],PTR=[['dance','💃','Baile',250],['rap','🎤','Rap',400],['flip','🤸','Mortal',300]],PST=[0,150,600],PSN=['Cría','Joven','Adulto'],PSC=[.7,.85,1],PMAX=1;
let pBusy=0,pTmr=0;
const pTt=t=>{try{drToast(t)}catch(e){A().msg=t;R()}},pBal=()=>{try{return coinBal()}catch(e){return 0}},pk=c=>nm(c).replace(/[^a-z0-9]+/g,'_')||'x';
const pPets=()=>{try{const o=shopS().pets||{},r={};for(const k in o)if(o[k])r[k]=o[k];return r}catch(e){return{}}};
const pAct=()=>{const p=pPets(),a=A().pa;return p[a]?a:Object.keys(p)[0]||''};
const pStg=x=>x>=PST[2]?2:x>=PST[1]?1:0,pFull=p=>Math.max(0,Math.min(100,(+p.e||0)-(Date.now()-(+p.t||Date.now()))/36e5*(100/48)));
const PIT=[['gorra','h','🧢','Gorra',150],['sombrero','h','🎩','Sombrero',300],['vaquero','h','🤠','Vaquero',350],['auri','h','🎧','Auriculares',250],['corona','h','👑','Corona',600],['gafas','f','🕶️','Gafas de sol',200],['vr','f','🥽','Gafas VR',400],['bufanda','n','🧣','Bufanda',180],['medalla','n','🏅','Medalla',350],['cadena','n','⛓️','Cadena',500],['b_estudio','b','linear-gradient(160deg,#4c1d95,#1e3a8a)','Estudio',200],['b_calle','b','linear-gradient(160deg,#292524,#57534e)','Calle',250],['b_estadio','b','linear-gradient(180deg,#0c4a6e,#15803d)','Estadio',400],['b_noche','b','radial-gradient(circle at 30% 20%,#312e81,#020617)','Noche',500],['b_neon','b','linear-gradient(135deg,#be185d,#4338ca)','Neón',700],['k_boom','k','🥁','Boom bap',300],['k_trap','k','🔊','Trap',400],['k_reg','k','🎶','Reggaetón',500]],PS=[['f','Flow'],['p','Punchline'],['r','Respuesta'],['i','Ingenio']],pDr={k_boom:[90,[0,8,10],[4,12],2],k_trap:[140,[0,7,10],[8],1],k_reg:[96,[0,4,8,12],[3,6,11,14],2]};
let pBeat='',pBt=0,pAC=null;
const pIt=id=>PIT.find(q=>q[0]===id)||[],pDy=()=>new Date().toLocaleDateString('en-CA'),pdn=p=>p.pd&&p.pd.d===pDy()?+p.pd.n||0:0;
const pSkn=p=>{if(!p.sk)return 0;const y=new Date(Date.now()-864e5).toLocaleDateString('en-CA');return p.sk.d===pDy()||p.sk.d===y?+p.sk.n||0:0};
const pNow=p=>{const h=(Date.now()-(+p.et||+p.t||Date.now()))/36e5;let en=p.en==null?80:+p.en;const z=!!p.sl;en=z?Math.min(100,en+h*25):Math.max(0,en-h*(100/36));const hy=Math.max(0,(p.hy==null?80:+p.hy)-(Date.now()-(+p.ht||+p.t||Date.now()))/36e5*(100/72));return{en,hy,sl:z&&en<100?1:0}};
const pGate=(p,hu)=>{const n=pNow(p);if(n.sl)return 'Está durmiendo 💤 Despiértalo primero';if(hu&&pFull(p)<20)return 'Tiene mucha hambre 🍔 Dale de comer primero';if(hu&&n.en<(hu===2?25:20))return 'Está muy cansado 😴 Déjalo dormir';return ''};
const pSet=async(fn,cost,msg)=>{const k=pAct(),p=pPets()[k];if(!p||pBusy)return 0;if(cost&&pBal()<cost){pTt('No te alcanzan las monedas');return 0}pBusy=1;const s=shopS(),np=fn({...p});const ok=await shopSave({...s,...(cost?{spent:(+s.spent||0)+cost}:{}),pets:{...(s.pets||{}),[k]:np}},msg||'No se pudo guardar. Revisa tu conexión.');pBusy=0;R();return ok?np:0};
const pHTML=(c,s_,mood,w,dn,dirty)=>{w=w||{};const col=c&&ALB_RAR[c.r]?ALB_RAR[c.r][1]:'#64748b',hd=w.h?pIt(w.h)[2]:(s_>1&&c?({leg:'👑',epi:'🎩',rar:'🧢',com:'🎧'}[c.r]||''):''),fc=w.f?pIt(w.f)[2]:'',nk=w.n?pIt(w.n)[2]:'';
return `<div class="pt${dirty?' dirty':''}" data-mood="${mood}" ${dn?'data-an="dance"':''} style="--c:${col};--s:${PSC[s_]}"><div class="pt-w"><i class="pt-sh"></i><div class="pt-bd"><i class="pt-ar l"></i><i class="pt-ar r"></i><i class="pt-lg l"></i><i class="pt-lg r"></i>${nk?`<span class="pt-nk">${nk}</span>`:s_>0?'<i class="pt-ch"></i>':''}</div><div class="pt-h" style="background-image:url('${c?esc(c.img||''):''}')">${c?'':'🐣'}</div>${fc?`<span class="pt-fc">${fc}</span>`:''}${hd?`<span class="pt-hat">${hd}</span>`:''}<span class="pt-fx"></span></div></div>`};
const pBar=(v,c)=>`<div class="vxpbar"><i style="width:${Math.max(0,Math.min(100,Math.round(v)))}%;background:${c}"></i></div>`;
const pPanel=()=>{if(!S.me)return '';const k=pAct(),p=pPets()[k];
if(!p)return `<div class="vxpet"><div class="vxpm">${pHTML(null,0,'')}</div><div class="vxpi"><b>🐣 Tu muñeco</b><small>Crea un muñeco animado con la foto de una carta tuya, aliméntalo, cuídalo y hazlo crecer.</small><button class="vxpb" onclick="arPets()">Crear muñeco</button></div></div>`;
const c=byId(p.c),x=+p.x||0,s_=pStg(x),f=pFull(p),n=pNow(p),bal=pBal(),nx=PST[s_+1],tab=A().pt||'eat',coin='<i class="coin"></i>',w=p.w||{},tr=p.a||[],bg=w.b?pIt(w.b)[2]:'',mood=n.sl?'sleep':f<25?'sad':'';
const st_=n.sl?'💤 Durmiendo':f<25?'😢 Tiene hambre':n.hy<30?'🪰 Está sucio':n.en<20?'🥱 Cansado':'🙂 Bien';
const bars=[['Llenura '+Math.round(f)+'%',f,f<25?'#ef4444':'#22c55e'],['Energía '+Math.round(n.en)+'%',n.en,'#38bdf8'],['Higiene '+Math.round(n.hy)+'%',n.hy,n.hy<30?'#ef4444':'#14b8a6'],[nx?'Crecer '+x+'/'+nx:'Crecer ⭐',nx?(x-PST[s_])*100/(nx-PST[s_]):100,'#a855f7']].map(q=>`<div><div class="vxpl">${q[0]}</div>${pBar(q[1],q[2])}</div>`).join('');
const sk=pSkn(p),got=p.sk&&p.sk.d===pDy(),ow=p.o||[];
const T={
eat:`<div class="vxpf">${PF.map((f_,i)=>`<button ${bal<f_[2]?'disabled':''} onclick="arPFeed(${i})"><span>${f_[0]}</span>${f_[2]} ${coin}</button>`).join('')}</div>`,
care:`<div class="vxpt"><button onclick="arPSleep()"><span>${n.sl?'☀️':'😴'}</span>${n.sl?'Despertar':'Dormir'}</button><button ${bal<30?'disabled':''} onclick="arPBath()"><span>🛁</span>Bañar 30 ${coin}</button><button onclick="arPLove()"><span>🤗</span>Cariño</button></div>`,
act:`<div class="vxpt"><button onclick="arPGame()"><span>🎤</span>Rimas ${3-pdn(p)}/3</button><button ${got?'disabled':''} onclick="arPStreak()"><span>🎁</span>Racha ${sk}${got?' ✅':''}</button><button onclick="arPTrick('flip')"><span>🤸</span>Mortal</button></div><div class="vxpt vxpt4">${PS.map(q=>`<button ${bal<20?'disabled':''} onclick="arPTrain('${q[0]}')"><span>🏋️</span>${q[1]} ${+((p.s||{})[q[0]])||0}/20<em>20 ${coin}</em></button>`).join('')}</div>`,
sty:`<div class="vxpt">${PTR.map(t=>tr.includes(t[0])?`<button onclick="arPTrick('${t[0]}')"><span>${t[1]}</span>${t[2]}</button>`:`<button ${bal<t[3]?'disabled':''} onclick="arPBuy('${t[0]}')"><span>🔒${t[1]}</span>${t[3]} ${coin}</button>`).join('')}</div>${PIT.filter(q=>q[1]==='k'&&ow.includes(q[0])).length?`<div class="vxpt">${PIT.filter(q=>q[1]==='k'&&ow.includes(q[0])).map(q=>`<button onclick="arPBeat('${q[0]}')"><span>${q[2]}</span>${pBeat===q[0]?'⏹️ Parar':q[3]}</button>`).join('')}</div>`:''}<button class="vxpb" style="grid-column:1/-1" onclick="arPShop()">🛍️ Tienda de estilo</button>`};
return `<div class="vxpet"><div class="vxpm" data-b="${w.b||''}" style="${bg?'background:'+bg:''}">${pHTML(c,s_,mood,w,!!pBeat,n.hy<30)}</div><div class="vxpi"><b>${esc(c?c.n:'Muñeco')}</b><small>${PSN[s_]} · ${st_}</small><div class="vxpg2">${bars}</div></div>
<div class="vxptb">${[['eat','🍔','Comer'],['care','💤','Cuidar'],['act','🎮','Jugar'],['sty','👕','Estilo']].map(q=>`<button class="${tab===q[0]?'on':''}" onclick="arPTab('${q[0]}')">${q[1]} ${q[2]}</button>`).join('')}</div>${T[tab]||T.eat}
<div class="vxpa"><button onclick="arPDel()">🗑️ Eliminar muñeco</button></div></div>`};
const pShopV=()=>{const k=pAct(),p=pPets()[k];if(!p)return `<div class="vxarw"><button class="btn s sm" onclick="arPetBack()">← Volver</button><p>Primero crea tu muñeco.</p></div>`;
const c=byId(p.c),w=p.w||{},o=p.o||[],tab=A().ps||'r',bal=pBal(),coin='<i class="coin"></i>',bg=w.b?pIt(w.b)[2]:'',ty=tab==='r'?['h','f','n']:tab==='b'?['b']:['k'];
return `<div class="vxarw"><button class="btn s sm" onclick="arPetBack()">← Volver</button><div class="vxtop"><div class="vxpm" data-b="${w.b||''}" style="margin-top:10px;${bg?'background:'+bg:'background:#1e1b4b'}">${pHTML(c,pStg(+p.x||0),'',w,!!pBeat)}</div><div class="vxpts">${[['r','👕 Ropa'],['b','🏙️ Fondos'],['k','🎵 Beats']].map(q=>`<button class="${tab===q[0]?'on':''}" onclick="arPSTab('${q[0]}')">${q[1]}</button>`).join('')}<b>${bal} ${coin}</b></div><div class="vxpsg">${PIT.filter(q=>ty.includes(q[1])).map(q=>{const ow=o.includes(q[0]),eq=w[q[1]]===q[0];return `<div class="vxpsi">${q[1]==='b'?`<i class="vxpsw" style="background:${q[2]}"></i>`:`<span class="vxpse">${q[2]}</span>`}<b>${q[3]}</b>${ow?(q[1]==='k'?`<button onclick="arPBeat('${q[0]}')">${pBeat===q[0]?'⏹️ Parar':'▶️ Escuchar'}</button>`:`<button class="${eq?'on':''}" onclick="arPEq('${q[0]}')">${eq?'Quitar':'Poner'}</button>`):`<button ${bal<q[4]?'disabled':''} onclick="arPBuyIt('${q[0]}')">${q[4]} ${coin}</button>`}</div>`}).join('')}</div></div></div>`};
const pStop=()=>{clearInterval(pBt);pBeat='';const e=document.querySelector('.vxpet .pt');if(e&&e.dataset.an==='dance')delete e.dataset.an};
window.arPTab=t=>{A().pt=t;R()};window.arPShop=()=>{A().scr='pshop';R()};window.arPSTab=t=>{A().ps=t;R()};
window.arPSleep=async()=>{const p=pPets()[pAct()];if(!p)return;const n=pNow(p);if(n.sl){await pSet(q=>({...q,en:n.en,et:Date.now(),sl:0}));return}if(n.en>=90)return pTt('No tiene sueño todavía 😎');await pSet(q=>({...q,en:n.en,et:Date.now(),sl:1}))};
window.arPBath=async()=>{const p=pPets()[pAct()];if(!p)return;const g=pGate(p);if(g)return pTt(g);if(pNow(p).hy>=85)return pTt('Ya está limpio ✨');if(await pSet(q=>({...q,hy:100,ht:Date.now(),x:(+q.x||0)+2}),30))pPlay('happy',950,'🫧')};
window.arPLove=async()=>{const p=pPets()[pAct()];if(!p)return;const g=pGate(p);if(g)return pTt(g);const n=p.lc&&p.lc.d===pDy()?+p.lc.n||0:0;if(n>=5){pPlay('happy',950,'❤️');return pTt('Hoy ya le diste suficiente cariño 🥰 (5 al día)')}if(await pSet(q=>({...q,x:(+q.x||0)+1,lc:{d:pDy(),n:n+1}})))pPlay('happy',950,'❤️')};
window.arPTrain=async id=>{const p=pPets()[pAct()];if(!p)return;const g=pGate(p,2);if(g)return pTt(g);const v=+((p.s||{})[id])||0;if(v>=20)return pTt('Ya está al máximo en eso 💪');const nw=pNow(p);if(await pSet(q=>({...q,s:{...(q.s||{}),[id]:v+1},x:(+q.x||0)+3,en:nw.en-25,et:Date.now(),sl:0}),20))pPlay('rap',1600,'💪')};
window.arPStreak=async()=>{const p=pPets()[pAct()];if(!p)return;if(p.sk&&p.sk.d===pDy())return pTt('Ya reclamaste la racha de hoy ✅');const nn=pSkn(p)+1,xp=3*Math.min(nn,7);if(await pSet(q=>({...q,x:(+q.x||0)+xp,sk:{d:pDy(),n:nn}}))){pPlay('happy',950,'🎁');pTt('Racha de '+nn+' día(s): +'+xp+' de crecimiento')}};
window.arPBuyIt=async id=>{const it=pIt(id),p=pPets()[pAct()];if(!it[0]||!p||(p.o||[]).includes(id))return;if(await pSet(q=>({...q,o:[...(q.o||[]),id],w:it[1]==='k'?q.w||{}:{...(q.w||{}),[it[1]]:id}}),it[4]))pTt('¡Comprado! '+it[3])};
window.arPEq=async id=>{const it=pIt(id);await pSet(q=>{const w={...(q.w||{})};w[it[1]]=w[it[1]]===id?null:id;return{...q,w}})};
window.arPGame=()=>{const p=pPets()[pAct()];if(!p||pBusy)return;const g=pGate(p,1);if(g)return pTt(g);if(pdn(p)>=3)return pTt('Hoy ya jugaste 3 veces. Vuelve mañana 🎤');
const o=document.createElement('div');o.className='vxpg';o.innerHTML='<div class="vxpgb"><b>🎤 Batalla de rimas</b><div id="pgt" style="font-size:13px;margin-top:6px">Toca ¡Ahora! cuando la barra blanca esté en lo verde</div><div class="vxpgk"><i class="z"></i><i class="c"></i></div><button id="pgb" class="vxpb" style="margin:0 auto">¡Ahora!</button><small id="pgr" style="display:block;margin-top:8px;opacity:.8">Ronda 1 / 5</small></div>';document.body.appendChild(o);
let r=0,hit=0;const Q=q=>o.querySelector(q),b=Q('#pgb');
b.onclick=async()=>{const a=Q('.c').getBoundingClientRect(),z=Q('.z').getBoundingClientRect(),m=a.left+a.width/2,ok=m>=z.left&&m<=z.right;if(ok)hit++;r++;Q('#pgt').textContent=ok?'¡En el beat! 🔥':'Fallaste 😅';if(r<5){Q('#pgr').textContent='Ronda '+(r+1)+' / 5';return}b.disabled=true;Q('#pgr').textContent='Guardando…';const nw=pNow(p),np=await pSet(q=>({...q,x:(+q.x||0)+hit*2,en:Math.max(0,nw.en-20),et:Date.now(),sl:0,pd:{d:pDy(),n:pdn(q)+1}}));o.remove();if(np){pPlay('rap',2000,'🎤');pTt(hit+'/5 aciertos: +'+hit*2+' de crecimiento')}};
o.onclick=e=>{if(e.target===o)o.remove()}};
window.arPBeat=id=>{if(pBeat===id){pStop();R();return}pStop();const d=pDr[id];if(!d)return;let ac;try{ac=pAC=pAC||new(window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume()}catch(e){return pTt('Tu navegador no puede reproducir el beat')}
const nz=ac.createBuffer(1,ac.sampleRate*.2,ac.sampleRate),dt=nz.getChannelData(0);for(let i=0;i<dt.length;i++)dt[i]=Math.random()*2-1;
const g=(v,du,t)=>{const o=ac.createGain();o.gain.setValueAtTime(v,t);o.gain.exponentialRampToValueAtTime(.001,t+du);o.connect(ac.destination);return o},
hit=(k,t)=>{if(k==='k'){const o=ac.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);o.connect(g(.9,.18,t));o.start(t);o.stop(t+.2)}else{const sr=ac.createBufferSource(),f=ac.createBiquadFilter();sr.buffer=nz;f.type='highpass';f.frequency.value=k==='s'?1500:7000;sr.connect(f);f.connect(g(k==='s'?.35:.12,k==='s'?.14:.04,t));sr.start(t);sr.stop(t+(k==='s'?.15:.05))}};
let n=0;pBeat=id;pBt=setInterval(()=>{if(S.v!=='arena'){pStop();return}const t=ac.currentTime+.05,i=n%16;if(d[1].includes(i))hit('k',t);if(d[2].includes(i))hit('s',t);if(i%d[3]===0)hit('h',t);n++},60/d[0]/4*1000);setTimeout(()=>{if(pBeat===id){pStop();R()}},45000);R()};
const pV=()=>{const ps=pPets();return `<div class="vxarw"><button class="btn s sm" onclick="arPetBack()">← Volver</button><div class="vxtop"><h3 style="margin:10px 0 2px">🐣 Crear muñeco</h3><div class="mu" style="font-size:13px;margin-bottom:8px">Elige una carta tuya: el muñeco usa su foto. Solo puedes tener <b>un muñeco</b>. Si quieres otro, tienes que eliminar el actual y pierdes todo su progreso.</div><input class="alq" placeholder="Buscar artista…" oninput="arPQ(this.value)" style="width:100%;margin-bottom:10px"></div><div class="vxargr">${own().map(c=>{const t=!!ps[pk(c)];return `<div class="vxpc${t?' tk':''}" data-n="${esc(nm(c))}" ${t?'':`onclick="arPNew('${c.id}')"`}>${albCard(c,1,{})}<div class="vxarn">${t?'🐾 Ya tienes muñeco':'Elegir'}</div></div>`}).join('')||'<p>Aún no tienes cartas.</p>'}</div></div>`};
const pPlay=(an_,ms,fx)=>{const e=document.querySelector('.vxpet .pt');if(!e)return;e.dataset.an=an_;const f=e.querySelector('.pt-fx');if(f){f.textContent=fx||'';f.className='pt-fx '+an_}clearTimeout(pTmr);pTmr=setTimeout(()=>{if(e.isConnected){delete e.dataset.an;if(f){f.className='pt-fx';f.textContent=''}}},ms)};
window.arPets=()=>{if(Object.keys(pPets()).length>=PMAX)return pTt('Solo puedes tener un muñeco. Elimina el actual para crear otro');A().scr='pets';R()};window.arPetBack=()=>{A().scr='home';R()};
window.arPQ=v=>{v=String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();document.querySelectorAll('.vxpc').forEach(e=>e.style.display=!v||e.dataset.n.includes(v)?'':'none')};
window.arPSel=i=>{const k=Object.keys(pPets())[i];if(k){A().pa=k;R()}};
window.arPTrick=id=>{const t=PTR.find(q=>q[0]===id);if(t)pPlay(id,id==='flip'?950:3200,t[1]+(id==='rap'?'🎵':''))};
window.arPNew=async id=>{const c=byId(id);if(!c||pBusy)return;const k=pk(c),s=shopS(),ps=pPets();if(ps[k])return pTt('Ya tienes un muñeco de '+c.n);if(Object.keys(ps).length>=PMAX)return pTt('Solo puedes tener un muñeco. Elimina el actual para crear otro');pBusy=1;const ok=await shopSave({...s,pets:{...(s.pets||{}),[k]:{c:id,x:0,e:70,t:Date.now(),a:[],en:80,et:Date.now(),hy:80,ht:Date.now()}}},'No se pudo crear el muñeco.');pBusy=0;if(ok){A().pa=k;A().scr='home';pTt('¡Muñeco de '+c.n+' creado! 🐣')}R()};
window.arPFeed=async i=>{const k=pAct(),p=pPets()[k],f=PF[i];if(!p||!f||pBusy)return;const cur=pFull(p);const gg=pGate(p);if(gg)return pTt(gg);if(cur>=80)return pTt('Está lleno 😋 Espera a que le dé hambre');if(pBal()<f[2])return pTt('No te alcanzan las monedas');pBusy=1;const s=shopS(),np={...p,x:(+p.x||0)+f[4],e:Math.min(100,cur+f[3]),t:Date.now(),en:pNow(p).en,et:Date.now(),hy:pNow(p).hy,ht:Date.now()};const ok=await shopSave({...s,spent:(+s.spent||0)+f[2],pets:{...(s.pets||{}),[k]:np}},'No se pudo alimentar. Revisa tu conexión.');pBusy=0;R();if(ok){pPlay('eat',1300,f[0]);setTimeout(()=>{pPlay('happy',950,'❤️');if(pStg(np.x)>pStg(p.x))pTt('¡Tu muñeco creció! 🎉')},1350)}};
window.arPBuy=async id=>{const k=pAct(),p=pPets()[k],t=PTR.find(q=>q[0]===id);if(!p||!t||pBusy)return;if(pBal()<t[3])return pTt('No te alcanzan las monedas');pBusy=1;const s=shopS(),ok=await shopSave({...s,spent:(+s.spent||0)+t[3],pets:{...(s.pets||{}),[k]:{...p,a:[...(p.a||[]),id]}}},'No se pudo comprar. Revisa tu conexión.');pBusy=0;R();if(ok)setTimeout(()=>arPTrick(id),150)};
window.arPDel=async()=>{const k=pAct(),p=pPets()[k];if(!p||pBusy)return;const c=byId(p.c);if(!confirm('¿Eliminar el muñeco de '+(c?c.n:'esta carta')+'? Se pierde todo su progreso.'))return;pBusy=1;const s=shopS();await shopSave({...s,pets:{...(s.pets||{}),[k]:null}},'No se pudo eliminar.');pBusy=0;A().pa='';R()};
window.arEdit=()=>{const x=A();x.scr='deck';x.slot=null;x.msg='';x.sel=((S.me&&S.me.ard)||[]).filter(byId);R()};
const record=()=>{const u=S.me||{},w=+u.arw||0,l=+u.arx||0,sk=+u.arsk||0,sb=Math.max(+u.arsb||0,sk);return `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-radius:16px;padding:10px 14px;margin-bottom:8px;color:#fff;background:${sk?'linear-gradient(135deg,#f97316,#b91c1c)':'linear-gradient(135deg,#475569,#1e293b)'}"><div><b style="font-size:15px">🔥 Racha de victorias</b><div style="font-size:11px;opacity:.85;font-weight:600">Mejor: ${sb} · se reinicia si pierdes (Competitivo y Clásico)</div></div><b style="font:400 32px Anton,Impact,sans-serif">${sk}</b></div><div class="vxstats"><div style="background:#15803d"><b>${w}</b>Victorias</div><div style="background:#b91c1c"><b>${l}</b>Derrotas</div><div style="background:#6d28d9"><b>${w+l?Math.round(w*100/(w+l)):0}%</b>Ganadas</div></div><button class="btn s sm" style="width:100%;margin:0 0 10px" onclick="arGo('hist')">🧾 Historial de partidas</button>`};
const skBox=r=>r.sk==null?'':r.won?`<div style="margin-top:10px;font-weight:800">🔥 Racha de victorias: ${r.sk}${r.sk>1&&r.sk>=r.sb?' · ¡récord!':''}</div>`:r.skOld>0?`<div style="margin-top:10px;font-weight:800">💔 Perdiste tu racha de ${r.skOld} victoria${r.skOld>1?'s':''}</div>`:'';
const histV=()=>{const h=(S.me&&S.me.arh)||[],MD={comp:'Competitivo',clas:'Clásico',amigo:'Amigos',torneo:'Torneo'};return `<div class="vxarw"><button class="btn s sm" style="width:auto;margin:0 0 10px" onclick="arGo('home')">← Volver</button><div class="vxhist"><b>🧾 Tus últimas 5 partidas</b>${h.length?h.map(x=>{const n=x.bot?'🤖 Bot'+(x.rv&&x.rv!=='Sombra'?' (mazo de @'+esc(x.rv)+')':''):'@'+esc(x.rv||'rival');return `<p class="${x.w?'w':'l'}"><span>${x.w?'✔ Le ganaste a ':'✘ Te derrotó '}<b>${n}</b><br><small>${MD[x.m]||''}</small></span><b>${x.m==='comp'?(x.d>0?'+':'')+x.d+' 🏆':'sin copas'}</b></p>`}).join(''):'<p>Todavía no has jugado.</p>'}</div></div>`};
const resting=()=>{const l=((S.me&&S.me.ard)||[]).filter(id=>byId(id)&&lockN(id));return l.length?`<div class="vxwarn"><b>⏳ Descansando: ${l.map(id=>esc(byId(id).n)+' ('+left(id)+')').join(', ')}</b><br><small>El número es las batallas que faltan. ${canRest()?'Cámbialas para jugar Competitivo o Clásico.':'No tienes suficientes cartas para reemplazarlas, así que puedes jugar con ellas.'}</small></div>`:''};
const hd=(a,i)=>{const c=cfg().ar,nx=c[i+1],pc=nx?Math.min(100,Math.max(0,Math.round((cups()-c[i].f)/(nx.f-c[i].f)*100))):100,ic=ARS[i][6],fxs=Array.from({length:9},(_,k)=>`<span style="left:${6+k*11}%;bottom:${(k*17)%30}px;animation-delay:${(k*.8).toFixed(1)}s">${ic}</span>`).join('')+Array.from({length:6},(_,k)=>`<span class="k" style="left:${14+k*14}%;top:0;animation-delay:${(k*.6).toFixed(1)}s">🪙</span>`).join('');return `<div class="crh" style="background:linear-gradient(180deg,${a[5]},${a[4]}bb)"><div class="crfx">${fxs}</div><div class="crt"><div><small>Arena ${i+1} de 10</small><h2>${esc(c[i].n)}</h2></div><div class="crp">🏆 ${cups()}</div></div><div class="crd">${scene(i)}${nx?`<div class="crn"><i>SIGUIENTE ARENA</i><b>${esc(nx.n)}</b></div>`:''}<div class="crbar"><span>🏆</span><div><i style="width:${pc}%"></i></div><small>${nx?Math.max(0,nx.f-cups()):'MAX'}</small></div></div><div class="vxreg" style="margin:10px 0 0">${regla(i)}</div></div>`};
const grid=(list,sel,lock)=>`<div class="vxargr">${list.map(c=>`<button class="${sel.includes(c.id)?'on':''}${lock&&lock(c)?' lk':''}" onclick="arT('${c.id}')">${albCard(c,1,{})}<div class="vxarn">${st(c).m}${st(c).a?' · '+esc(st(c).a):''}</div></button>`).join('')}</div>`;
/* ===== Camino de copas: premios por copas, vista previa, reclamo al Baúl y temporadas ===== */
const rc_=n=>({t:'c',n}),ri_=id=>({t:'i',id}),rp_=(id,n)=>({t:'p',id,n}),rs_=()=>({t:'s',n:3}),rk_=(k,id)=>({t:'k',k,id});
const ROADT=[[rc_(150),rk_('ti','t1'),rs_()],[rk_('tr','onda'),rc_(250),rs_()],[rk_('fr','cristal'),rc_(400),rk_('ti','t2')],[rk_('bn','rug'),rc_(500),rk_('fx','lluvia')],[rk_('fr','eclipse'),rs_(),rk_('tr','esq')],[rk_('ti','t3'),rc_(700),rk_('bn','sob')],[rk_('fr','torm'),rs_(),rk_('tr','comet')],[rk_('fx','fuegos'),rc_(1000),rk_('ti','t4')],[rk_('fr','dragon'),rk_('bn','imp'),rc_(1500)],[rk_('fr','singu'),rc_(3000),rk_('ti','t5')]];
const SE0=Date.UTC(2026,11,1),SEL=30*864e5,seasonNo=()=>Math.floor((Date.now()-SE0)/SEL)+1,seasonLeft=()=>Math.max(1,Math.ceil((SE0+seasonNo()*SEL-Date.now())/864e5));
let rcBusy=0,seBusy=0;
const roadList=()=>{const c=cfg().ar,o=[];c.forEach((a,i)=>{const nx=c[i+1],L=nx?nx.f-a.f:900;[0,1,2].forEach(k=>{const r=(ROADT[i]||ROADT[9])[k];o.push({key:'x'+i+'abc'[k],i,k,at:a.f+Math.round(L*k/3),r})})});return o};
const rcDone=key=>!!((shopS().arcl||{})[key]);
const rcReady=()=>roadList().filter(x=>cups()>=x.at&&!rcDone(x.key)).length;
const rdDot=()=>{try{const n=S.me?rcReady():0;return n?`<span class="rddot">${n}</span>`:''}catch(e){return''}};
const rarOf=p=>p>=500?'leg':p>=300?'epi':p>=150?'rar':'com';
function rcInfo(r){const RC=k=>(window.ALB_RAR&&ALB_RAR[k])||['',''];
if(r.t==='c'){const q=rarOf(r.n/2);return{n:r.n+' monedas',q,ic:SV_COIN(40),d:'Se suman a tu saldo.',pv:`<div class="rdcn">${SV_COIN(96)}<b>${r.n}</b></div>`}}
if(r.t==='s')return{n:'Escudo de copas ×'+r.n,q:'epi',ic:SV_SHIELD(40),d:'No pierdes copas en tus próximas '+r.n+' derrotas.',pv:`<div class="rdcn">${SV_SHIELD(96)}<b>×${r.n}</b></div>`};
if(r.t==='p'){const D=PWD.find(x=>x.id===r.id)||{n:'Poder',g:['#64748b','#1e293b'],d:''};return{n:D.n+(r.n>1?' ×'+r.n:''),q:'rar',ic:'⚡',d:'Poder de la tienda: '+String(D.d||'').replace('{v}',D.v||''),pv:`<div class="rdcoin" style="background:linear-gradient(135deg,${D.g[0]},${D.g[1]});border-radius:16px;padding:14px 18px">⚡<b>${esc(D.n)}</b></div>`}}
if(r.t==='k'){const D=(COS[r.k]||[]).find(x=>x.id===r.id)||{n:'Estilo',q:'rar'};const KN={fr:'Marco de carta',tr:'Estela de entrada',bn:'Banner de victoria',ti:'Título de arena',fx:'Efecto de victoria',mu:'Música'};return{n:D.n,q:D.q||(r.k==='fr'?(r.id==='arc'?'leg':'epi'):'rar'),ic:rdIc(r.k,D),d:(KN[r.k]||'Estilo')+(D.d?'. '+D.d:''),pv:rdPv(r.k,D)}}
const it=(typeof SHOP!=='undefined')&&SHOP.find(x=>x.id===r.id);if(!it)return{n:'Objeto',q:'rar',ic:'🎁',d:'',pv:'<div class="rdcoin">🎁</div>'};
const q=(typeof shopRar==='function')?shopRar(it.p0||it.p)[0]:'rar',kic={frame:'🖼️',title:'🏷️',fx:'✨',extra:'🌌',color:'🎨',pack:'📋',suit:'🎽'};
return{n:it.n,q,ic:it.ic||kic[it.k]||'🎁',d:it.d||'',pv:(typeof shopPv==='function')?`<div class="shi own rdshi">${shopPv(it)}</div>`:`<div class="rdcoin">${it.ic||'🎁'}</div>`,item:1}}
function rdRow(x,side){const f=rcInfo(x.r),ok=cups()>=x.at,dn=rcDone(x.key),st=dn?'dn':ok?'rd':'lk',col=(window.ALB_RAR&&ALB_RAR[f.q]&&ALB_RAR[f.q][1])||'#64748b';
return `<div class="rdr ${side}${cups()>=x.at?' ok':''}"><span class="rdcp">${x.at}</span><button class="rdn ${st}" style="--q:${col}" onclick="arRoadOpen('${x.key}')"><span class="rdi">${f.ic}</span><small>${esc(f.n)}</small>${dn?'<i class="rdst">✓</i>':ok?'<i class="rdst go">¡Reclamar!</i>':'<i class="rdst">🔒</i>'}</button></div>`}
const roadV=()=>{const c=cfg().ar,k=cups(),L=roadList(),by={};L.forEach(x=>by[x.key]=x);const it=[];let side=0;
for(let i=c.length-1;i>=0;i--){[2,1].forEach(kk=>{it.push({th:by['x'+i+'abc'[kk]].at,h:rdRow(by['x'+i+'abc'[kk]],side++%2?'l':'r')})});
const a=ARS[i]||ARS[0];it.push({th:c[i].f,h:`<div class="rdb${i===arIdx(k)?' now':''}" style="--a1:${a[4]};--a2:${a[5]}"><div class="rdsc">${scene(i)}</div><div class="rdrb"><b>ARENA ${i+1}</b><span>${esc(c[i].n)}</span><em>🏆 ${c[i].f}</em></div></div>`});
it.push({th:c[i].f,h:rdRow(by['x'+i+'a'],side++%2?'l':'r')})}
let h='',put=0;it.forEach(x=>{if(!put&&x.th<=k){h+=`<div class="vxyo rdyo" id="vxyo">📍 Tú · ${k} 🏆</div>`;put=1}h+=x.h});if(!put)h+=`<div class="vxyo rdyo" id="vxyo">📍 Tú · ${k} 🏆</div>`;
return `<div class="vxarw"><button class="btn s sm" style="width:auto;margin:0 0 10px" onclick="arGo('home')">← Volver</button><div class="rdhd"><h2>🗺️ Camino de copas</h2><small>Temporada ${seasonNo()} · ${seasonLeft()} d</small></div><div class="rdp">${h}</div></div>`};
function rdModal(html){rdClose();const o=document.createElement('div');o.id='rdmo';o.className='rdmo';o.onclick=e=>{if(e.target===o)rdClose()};o.innerHTML=html;document.body.appendChild(o);return o}
window.rdClose=()=>{const o=document.getElementById('rdmo');if(o)o.remove()};
window.arRoadOpen=key=>{const x=roadList().find(y=>y.key===key);if(!x)return;const f=rcInfo(x.r),ok=cups()>=x.at,dn=rcDone(x.key),col=(window.ALB_RAR&&ALB_RAR[f.q]&&ALB_RAR[f.q][1])||'#64748b',rn=(window.ALB_RAR&&ALB_RAR[f.q]&&ALB_RAR[f.q][0])||'';
rdModal(`<div class="rdmc" style="--q:${col}"><span class="rdrar">${esc(rn)}</span><div class="rdpv">${f.pv}</div><b>${esc(f.n)}</b><p>${esc(f.d)}</p>${dn?'<div class="rdok">✓ Ya reclamado</div>':ok?`<button class="btn" onclick="arRoadClaim('${x.key}')">Reclamar</button>`:`<div class="rdlk">🔒 Te faltan ${x.at-cups()} 🏆</div>`}<button class="btn s sm" onclick="rdClose()">Cerrar</button></div>`)};
window.arRoadClaim=async key=>{if(rcBusy||!S.me)return;const x=roadList().find(y=>y.key===key);if(!x||cups()<x.at||rcDone(key))return;rcBusy=1;const s0=shopS(),r=x.r,ns={...s0,arcl:{...(s0.arcl||{}),[key]:1}};let dup=0;
if(r.t==='c')ns.bonus=Math.max(0,+(s0.bonus)||0)+r.n;
else if(r.t==='i'){const o=Array.isArray(s0.own)?s0.own:[],it=SHOP.find(y=>y.id===r.id);if(!it||o.includes(r.id)){dup=Math.round(((it&&(it.p0||it.p))||300)/2);ns.bonus=Math.max(0,+(s0.bonus)||0)+dup}else ns.own=[...o,r.id]}
else if(r.t==='p')ns.pw={...(s0.pw||{}),[r.id]:(+((s0.pw||{})[r.id])||0)+r.n};
else if(r.t==='s')ns.arsh=(+s0.arsh||0)+r.n;
else if(r.t==='k'){const c=s0.cos||{};ns.cos={own:{...(c.own||{}),[r.k+':'+r.id]:1},eq:{...(c.eq||{})}};if(!ns.cos.eq[r.k])ns.cos.eq[r.k]=r.id}
let ok=false;try{ok=await shopSave(ns,'No se pudo reclamar el premio.')}catch(e){console.error(e)}if(ok&&r.t==='k'&&r.k==='ti'&&ns.cos&&ns.cos.eq.ti===r.id){try{await B.updateUser(me(),{art:r.id});if(S.me)S.me.art=r.id}catch(e){}}rcBusy=0;rdClose();if(ok)rcReveal(x,dup);R()};
function rcReveal(x,dup){const f=rcInfo(x.r),col=(window.ALB_RAR&&ALB_RAR[f.q]&&ALB_RAR[f.q][1])||'#fbbf24',baul=x.r.t==='i'&&!dup;
const o=rdModal(`<div class="rdmc rdwin" style="--q:${col}"><em>¡Desbloqueaste!</em><div class="rdpv">${f.pv}</div><b>${esc(f.n)}</b>${dup?`<p>Ya lo tenías: te damos ${dup} monedas.</p>`:`<p>${baul?'Se guardó en tu Baúl 🎒':x.r.t==='k'?'Guardado en 🎨 Estilo. Equípalo cuando quieras.':x.r.t==='c'?'Monedas añadidas a tu saldo.':'Añadido a tu cuenta.'}</p>`}<button class="btn" onclick="rdClose()">Seguir</button>${baul?`<button class="btn s" onclick="rdClose();go('baul')">Ver mi baúl</button>`:''}${x.r.t==='k'?`<button class="btn s" onclick="rdClose();A().st='cs';arGo('shop')">Ver en Estilo</button>`:''}</div>`);
try{parts(innerWidth/2,innerHeight*.4,[col,'#fde047','#fff'],36,{d:150});BG.sfx.thunder&&0;if(window.SFX)SFX.ach&&SFX.ach()}catch(e){}}
async function seasonCheck(){if(seBusy||!ld||!S.me||!S.me.uid)return;const u=S.me,se=seasonNo(),ps=+u.arse||0;if(ps===se)return;seBusy=1;try{
if(!ps){u.arse=se;await B.updateUser(me(),{arse:se})}
else{const c=cups(),ai=arIdx(c),nc=Math.floor(c*.7),coins=100*(ai+1);u.arse=se;u.arc=nc;await B.updateUser(me(),{arse:se,arc:nc});const sh=shopS();await shopSave({...sh,bonus:Math.max(0,+(sh.bonus)||0)+coins},'');pTt('🏁 Terminó la Temporada '+ps+': llegaste a '+cfg().ar[ai].n+'. +'+coins+' monedas; tus copas bajan a '+nc)}
}catch(e){console.error(e)}seBusy=0}
window.arRoad=()=>{arGo('road');setTimeout(()=>{const e=$('vxyo');if(e)e.scrollIntoView({block:'center'})},60)};
const who=()=>esc(M.host===me()?M.gu:M.hu);
const vsb=bot=>bot?`<div class="vxbot">🤖 ESTÁS JUGANDO CONTRA UN BOT 🤖</div>`:`<div class="vxreal">🟢 Rival real conectado</div>`;
const steps=n=>`<div class="vxsteps">${['1. Prohibir','2. Tu equipo','3. Pelea'].map((t,i)=>`<i class="${i+1===n?'ok':''}">${t}</i>`).join('')}</div>`;
const tm=()=>`<div style="text-align:right;font-weight:800">⏱ <span id="artm">${Math.max(0,Math.ceil((A().t-Date.now())/1000))}s</span></div>`;
function arenaV(){if(!ld)load();cfg();if(cfgOk)migrate();const a=A(),ai=arIdx(cups()),AR=ARS[ai],msg=a.msg?`<div class="card" style="margin:10px 0;font-weight:700">${esc(a.msg)}</div>`:'';
const back=`<button class="btn s sm" style="width:auto;margin:0 0 10px" onclick="arLeave()">← Volver</button>`;
if(a.scr==='deck'){a.sel=a.sel||[];const ys=[...new Set(own().map(c=>c.y))].sort(),l=own().filter(c=>(!a.r||c.r===a.r)&&(!a.y||String(c.y)===a.y)),cnt=r=>a.sel.filter(id=>byId(id).r===r).length;
return `<div class="vxarw"><button class="btn s sm" style="width:auto;margin:0 0 10px" onclick="arGo('home')">← Volver</button><div class="vxtop">${a.room?'':tabs(cur())}<b>${a.room?'🤝 Sala: cualquier carta':'Mazo '+(cur()+1)}: ${a.sel.length}/10</b> <small>(toca una carta para quitarla)</small>${a.room?'<div class="mu" style="margin:4px 0">Este es tu mazo de salas: va aparte de Competitivo y Clásico y se guarda al entrar.</div>':''}${slots(a.sel,c=>c?`arT('${c.id}')`:'')}<div class="vxreq">${LIMS(edAr()).map(([r,n])=>`<i class="${cnt(r)===n?'ok':''}">${ALB_RAR[r][0]} ${cnt(r)}/${n}</i>`).join('')}</div><button class="vxardn" ${okDeck(a.sel,edAr())?'':'disabled'} onclick="arSaveDeck()">${a.room?'Entrar a la sala':'Guardar mazo'}</button>${rbtn}${msg}</div><div class="vxarrw">${['',...Object.keys(ALB_RAR)].map(r=>`<button class="${a.r===r?'on':''}" onclick="arF('r','${r}')">${r?ALB_RAR[r][0]:'Todas'}</button>`).join('')}<select onchange="arF('y',this.value)" aria-label="Temporada"><option value="">Todas las temporadas</option>${ys.map(y=>`<option value="${y}" ${a.y===String(y)?'selected':''}>${y}</option>`).join('')}</select></div>${l.length?`<div class="vxargr">${l.map(c=>`<button class="${a.sel.includes(c.id)?'on':lockN(c.id)?'vxsafe':''}" onclick="arT('${c.id}')">${albCard(c,1,{})}<div class="vxarn">${lockN(c.id)?'⏳ Descansa: '+left(c.id)+' batalla(s)':st(c).m+(st(c).a?' · '+esc(st(c).a):'')}</div></button>`).join('')}</div>`:'<div class="mu">No tienes cartas con ese filtro. Ábrelas en el Álbum.</div>'}</div>`}
if(a.scr==='hist')return histV();
if(a.scr==='road')return roadV();
if(a.scr==='pets')return pV(); if(a.scr==='pshop')return pShopV(); if(a.scr==='top')return topV();
if(a.scr==='tor')return torV();
if(a.scr==='shop')return shopV();
if(a.scr==='redeck'){const l=own(),lk=id=>a.mode!=='amigo'&&lockN(id);return `<div class="vxarw">${back}<div class="vxtop"><div style="text-align:right">⏱ <span id="artm">${Math.max(0,Math.ceil((a.t-Date.now())/1000))}s</span></div><b>🔁 Revancha: elige tu mazo ${a.sel.length}/10</b><div class="vxreg">${regla(a.rar)}</div>${a.mode==='amigo'?'<div class="mu" style="margin:4px 0">Mazo de sala: va aparte de Competitivo y Clásico.</div>':tabs(cur())}${slots(a.sel,c=>c?`arT('${c.id}')`:'')}<div class="vxreq">${LIMS(edAr()).map(([r,n])=>{const q=a.sel.filter(id=>byId(id).r===r).length;return `<i class="${q===n?'ok':''}">${ALB_RAR[r][0]} ${q}/${n}</i>`}).join('')}</div><button class="vxardn" ${okDeck(a.sel,edAr())?'':'disabled'} onclick="arReOk()">¡Listo!</button>${rbtn}${msg}</div><div class="vxargr">${l.map(c=>`<button class="${a.sel.includes(c.id)?'on':lk(c.id)?'vxsafe':''}" onclick="arT('${c.id}')">${albCard(c,1,{})}<div class="vxarn">${lk(c.id)?'⏳ Descansa: '+left(c.id):st(c).m+(st(c).a?' · '+esc(st(c).a):'')}</div></button>`).join('')}</div></div>`}
if(a.scr==='botintro'&&M)return `<div class="vxarw">${back}<div class="vxarfx vxarbig vxbotbig"><div style="font-size:90px">🤖</div><h2>¡ES UN BOT!</h2><p>No apareció ningún jugador. La máquina jugará con ${M.guest==='sombra:sombra'?'un mazo al azar':'el mazo de @'+esc(M.gu)}. Esa persona no está jugando.</p><button class="vxardn" style="background:#111" onclick="arBot()">Entendido, jugar contra el bot</button></div></div>`;
if(a.scr==='search')return `<div class="vxarw">${back}<div class="vxarfx vxarbig" style="background:linear-gradient(135deg,${AR[4]},${AR[5]})"><div style="font-size:60px">${AR[6]}</div><h2>BUSCANDO RIVAL</h2><div><span class="vxardot"></span><span class="vxardot"></span><span class="vxardot"></span></div><div id="arqs" style="font-weight:800;margin-top:8px">0s</div><div class="mu" style="color:#fff9">Si nadie aparece en ${cfg().ghost}s, jugarás contra el mazo de otro jugador.</div></div></div>`;
if(a.scr==='room')return `<div class="vxarw">${back}<div class="vxarfx vxarbig" style="background:linear-gradient(135deg,${AR[4]},${AR[5]})"><div class="mu" style="color:#fffb">Código de tu sala</div><h2 style="letter-spacing:8px">${esc(a.code||'')}</h2><div class="mu" style="color:#fffb">Pásaselo a tu amigo: él entra en Arena, escribe el código y toca Entrar. No suma copas.</div><button class="vxardn" onclick="navigator.clipboard&&navigator.clipboard.writeText('${esc(a.code||'')}')">Copiar código</button></div></div>`;
if(a.scr==='wait')return `<div class="vxarw">${back}<div class="vxarfx vxarbig" style="background:linear-gradient(135deg,${AR[4]},${AR[5]})"><div style="font-size:54px">⏳</div><h2>ESPERANDO</h2><div class="mu" style="color:#fffb">${M&&M.guest?'Tu rival está preparándose…':'Esperando a tu rival…'}</div></div></div>`;
if(a.scr==='block'&&M){const rv=M.d[rival()].map(byId),sel=a.sel||[],n=3-sel.length;return `<div class="vxarw">${vsb(M.local)}${steps(1)}${tm()}<div class="vxreg">${regla(M.ar||0)}</div><div class="vxwarn"><h2 style="margin:0 0 6px">Quítale 3 cartas a @${who()}</h2>Estas son las cartas <b>DE TU RIVAL</b>. La que toques <b>no podrá usarla</b> contra ti.<div class="vxslots three">${[0,1,2].map(k=>{const c=sel[k]&&byId(sel[k]);return mini(c,c?`arT('${c.id}')`:'')}).join('')}</div><b>${n>0?'Te faltan '+n+' por elegir':'Listo, confirma abajo'}</b></div>${msg}<div class="vxargr">${rv.map(c=>`<button class="${sel.includes(c.id)?'vxban':c.r==='leg'&&M.mode!=='amigo'?'vxsafe':''}" onclick="arT('${c.id}')">${albCard(c,1,{})}<div class="vxarn">${sel.includes(c.id)?'✖ SE LA QUITAS':c.r==='leg'&&M.mode!=='amigo'?'🔒 No se puede':'Quitar'}</div></button>`).join('')}</div><button class="vxardn" style="background:#b91c1c" ${n>0?'disabled':''} onclick="arOkBlock()">Quitarle estas cartas (${sel.length}/3)</button></div>`}
if(a.scr==='pick'&&M){const av=avail().map(byId),sel=a.sel||[],lk=M.mode!=='amigo'&&av.some(c=>lockN(c.id));return `<div class="vxarw">${vsb(M.local)}${steps(2)}${tm()}<div class="vxreg">${regla(M.ar||0)}</div><h2 style="margin:0">⚔️ Elige tu equipo (${sel.length}/5)</h2><div class="mu">${pkTxt(arOf(me()))}. El orden en que las toques es el orden de las peleas. Toca © para elegir capitán.</div><div class="vxwarn"><b>✖ @${who()} te quitó estas cartas</b><div class="vxslots three">${(M.bl[rival()]||[]).map(id=>mini(byId(id),'')).join('')}</div><small>Tú le quitaste: ${(M.bl[me()]||[]).map(id=>esc(byId(id).n)).join(', ')}</small></div>${msg}${grid(av,sel,c=>M.mode!=='amigo'&&lockN(c.id))}${sel.length?`<div class="vxarrw" style="margin-top:10px">${sel.map((id,i)=>`<button class="${a.cap===id?'on':''}" onclick="arCap('${id}')">${i+1}. ${esc(byId(id).n)} ${a.cap===id?'©':''}</button>`).join('')}</div>`:''}${pwBlock(sel)}<button class="vxardn" ${okPick(sel,arOf(me()))?'':'disabled'} onclick="arOkPick()">¡Listo para pelear!</button></div>`}
if(a.scr==='fight'){const FI=(()=>{try{const v=arOf(me());return typeof v==='number'?Math.max(0,Math.min(9,v)):ai}catch(e){return ai}})();return `<div class="vxarw">${bgmBtn()}${M?vsb(M.local):''}${steps(3)}<div class="vxarfx fa fa${FI}" id="arf" style="--fc:${ARS[FI][4]};background:linear-gradient(135deg,${ARS[FI][4]},${ARS[FI][5]})"><div class="vxarbig"><h2>¡A PELEAR!</h2></div></div></div>`}
if(a.scr==='res'&&a.res){const r=a.res,up=r.nw>r.old,dn=r.nw<r.old,Z=ARS[r.nw];return `<div class="vxarw"><div class="vxarfx vxarbig" style="background:linear-gradient(135deg,${r.won?'#16a34a,#14532d':'#b91c1c,#450a0a'})"><div style="font-size:64px">${r.won?'🏆':'💀'}</div><h2>${r.won?'¡VICTORIA!':(r.wb-r.wa<=1?'CASI…':'DERROTA')}</h2>${plateMe()}${vsb(r.bot)}<div style="font-weight:800;font-size:22px">${r.wa} - ${r.wb} vs @${esc(r.rv)}</div>${r.ranked?`<div style="font:400 34px Anton,Impact,sans-serif;margin-top:8px">${r.d>=0?'+':''}${r.d} 🏆</div><div><span id="arcn">${r.nc}</span> copas</div>`:'<div class="mu" style="color:#fffb;margin-top:8px">Partida sin copas</div>'}${skBox(r)}${r.cn?coinBox(r.cn):''}${up?`<div style="margin-top:10px;font-weight:800">⬆ ¡Subes a ${esc(cfg().ar[r.nw].n)}! ${Z[6]}</div>`:dn?`<div style="margin-top:10px;font-weight:800">⬇ Bajas a ${esc(cfg().ar[r.nw].n)}</div>`:''}<p>Las 5 cartas que usaste en Competitivo o Clásico descansan 2 batallas.</p>${RM?(RM.gone?'<p><b>El rival se fue.</b></p>':`${RM.theirs&&!RM.mine?`<div class="vxpide">🔥 ¡@${esc(RM.name)} quiere revancha!</div>`:''}<button class="vxardn" style="background:#f59e0b;color:#111" ${RM.mine?'disabled':''} onclick="arRe()">${RM.mine?'Esperando al rival…':RM.theirs?'✅ Aceptar revancha':'🔁 Revancha'}</button>`):''}${msg}<button class="vxardn" style="background:#fff;color:#111" onclick="arGo('home')">Continuar</button></div></div>`}
const dk=(S.me&&S.me.ard)||[],ok=okDeck(dk);
return `<div class="vxarw vxhome"><div class="vxhl">${plateMe()}${record()}${resting()}${hd(AR,ai)}${msg}<div class="crb"><button class="sd" onclick="arMode('clas')" aria-label="Clásico"><span>⚔️</span><small>Clásico</small></button><button class="go" onclick="arMode('comp')">BATALLA</button><button class="sd g" onclick="arRoom()" aria-label="Con amigos"><span>🤝</span><small>Amigos</small></button></div><div class="vxarm" style="margin-top:12px"><div style="display:flex;gap:8px"><input id="arcode" class="alq" maxlength="6" placeholder="Código de sala" style="flex:1;text-transform:uppercase;margin:0"><button class="btn s" style="width:auto;margin:0" onclick="arJoin()">Entrar</button></div></div><div class="vxhr"><div class="vxarq"><button style="background:#6d28d9" onclick="arRoad()">🗺️ Camino${rdDot()}</button><button style="background:#b45309" onclick="arTor()">🏆 Torneos</button><button style="background:#1d4ed8" onclick="arTop()">📊 Top</button></div><button class="vxardn" style="background:linear-gradient(135deg,#7c3aed,#db2777);margin:10px 0 0" onclick="arShop()">⚡ Tienda de poderes</button><div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px"><b>Tu mazo ${dk.length}/10</b><button class="btn s sm" style="width:auto;margin:0" onclick="arEdit()">${dk.length?'Cambiar cartas':'Armar mazo'}</button></div>${dk.length&&!ok?`<div class="vxwarn">⚠ ${esc(dkMsg())}</div>`:''}${tabs(sn())}${slots(dk,()=>'arEdit()')}${rbtn}</div>${pPanel()}</div>`}
/* ---- top de copas ---- */
const T={list:[],un:null,top:null,fill:null,told:'',f:{n:'',max:8,when:'',gap:5},msg:''};
window.arTop=async()=>{const a=A();a.scr='top';T.top=null;R();try{const f=fm(),q=await f.getDocs(f.query(f.collection(FB.db,'users'),f.orderBy('arc','desc'),f.limit(200)));T.top=q.docs.map(d=>({uid:d.id,...d.data()}));const mm=T.top.find(x=>x.uid===me());if(mm&&S.me)S.me.arc=+mm.arc||0}catch(e){console.error(e);T.top=[];a.msg='No se pudo cargar el top.'}R()};
const topV=()=>{const l=T.top;return `<div class="vxarw">${volver}${botLine()}<div class="vxhist"><b>📊 Top de copas</b>${!l?'<p>Cargando…</p>':l.length?l.map((u,i)=>`<p class="${u.uid===me()?'w':''}"><span>${['🥇','🥈','🥉'][i]||(i+1)+'.'} <b>@${esc(u.u||'?')}</b><br><small>${esc(cfg().ar[arIdx(+u.arc||0)].n)}</small>${u.art?'<br>'+rdTT(u.art,'mini'):''}</span><b>${+u.arc||0} 🏆</b></p>`).join(''):'<p>Todavía nadie tiene copas.</p>'}</div></div>`};
const volver=`<button class="btn s sm" style="width:auto;margin:0 0 10px" onclick="arGo('home')">← Volver</button>`;
/* ---- torneos (arenaT). El sorteo sale del id del torneo: todos los clientes calculan el mismo ---- */
const tref=id=>fm().doc(FB.db,'arenaT',id),hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const shuf=(a,s)=>{const r=rng(s),o=a.slice();for(let i=o.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o};
const players=t=>Object.keys(t.ins||{}).sort((x,y)=>t.ins[x].ts-t.ins[y].ts||x.localeCompare(y)).slice(0,t.max);
const at=(t,r)=>t.start+r*t.gap*60000,endR=(t,r)=>at(t,r+1)-20000,mid=(t,r,i)=>'T'+t.id+'_'+r+'_'+i;
const rname=n=>n===1?'Final':n===2?'Semifinales':n===4?'Cuartos de final':n===8?'Octavos de final':n+'avos de final';
function bracket(t){const p=shuf(players(t),hash(t.id));if(p.length<2)return[];let s=2;while(s<p.length)s*=2;let k=0;const rs=[[]];
for(let i=0;i<s/2;i++){const a=p[k++],b=i<s-p.length?null:p[k++];rs[0].push({a,b,w:b?((t.win||{})['0_'+i]||{}).w:a})}
for(let r=1;rs[r-1].length>1;r++){rs[r]=[];for(let i=0;i<rs[r-1].length/2;i++)rs[r].push({a:rs[r-1][2*i].w,b:rs[r-1][2*i+1].w,w:((t.win||{})[r+'_'+i]||{}).w})}return rs}
/* el bot: decisiones fijas según la semilla, así todos obtienen el mismo resultado */
function botBl(m,u){const o=u===m.host?m.guest:m.host,out=[];for(const id of shuf(m.d[o],hash(m.seed+u))){if(out.length>=3)break;if(canBlock(m.d[o],out,id,arOf(o,m)))out.push(id)}return out}
function botPk(m,u){const o=u===m.host?m.guest:m.host,av=m.d[u].filter(i=>!(m.bl[o]||[]).includes(i)),p=autoPick(av,arOf(u,m));return{ids:shuf(p.ids.slice().sort(),hash(m.seed+'p'+u)),cap:p.cap}}
async function ensure(t,r,i,x,fin){const f=fm(),ref=mref(mid(t,r,i));return f.runTransaction(FB.db,async tx=>{const s=await tx.get(ref),old=s.exists();
const m=old?s.data():{host:x.a,hu:t.ins[x.a].u,guest:x.b,gu:t.ins[x.b].u,v:VER,mode:'torneo',seed:hash(mid(t,r,i)),ar:0,ars:{[x.a]:t.ins[x.a].a||0,[x.b]:t.ins[x.b].a||0},d:{[x.a]:t.ins[x.a].d,[x.b]:t.ins[x.b].d},bl:{},pk:{},cp:{},tid:t.id,k:r+'_'+i,ts:Date.now()};
m.bl=m.bl||{};m.pk=m.pk||{};m.cp=m.cp||{};if(fin){for(const u of[m.host,m.guest])if(!m.bl[u])m.bl[u]=botBl(m,u);for(const u of[m.host,m.guest])if(!m.pk[u]){const p=botPk(m,u);m.pk[u]=p.ids;m.cp[u]=p.cap}}
if(!old||fin)tx.set(ref,m);return m})}
async function setWin(tid,k,w){const f=fm();await f.runTransaction(FB.db,async tx=>{const s=await tx.get(tref(tid));if(s.exists()&&!((s.data().win||{})[k]))tx.update(tref(tid),{['win.'+k]:{w}})})}
/* si el rival no responde, el bot juega por él */
function botWait(){clearTimeout(T.fill);const m=M;if(!m||m.mode!=='torneo')return;const rv=rival(),kind=!(m.bl||{})[rv]?'bl':'pk';
T.fill=setTimeout(()=>{if(!M||M.code!==m.code)return;if(kind==='bl'){if(!(M.bl||{})[rv])put({['bl.'+rv]:botBl(M,rv)})}else if(!(M.pk||{})[rv]&&(M.bl||{})[me()]){const p=botPk(M,rv);put({['pk.'+rv]:p.ids,['cp.'+rv]:p.cap})}},(cfg()[kind]+15)*1000)}
const myMatch=()=>{const now=Date.now();for(const t of T.list){const rs=bracket(t);for(let r=0;r<rs.length;r++)for(let i=0;i<rs[r].length;i++){const x=rs[r][i];if(x.a&&x.b&&!x.w&&(x.a===me()||x.b===me())&&now>=at(t,r)&&now<endR(t,r))return{t,r,i,x}}}return null};
window.arTPlay=async()=>{const q=myMatch();if(!q)return;try{const m=await ensure(q.t,q.r,q.i,q.x);if(M)leave(1);go('arena');stop();const a=A();a.mode='torneo';a.deck=m.d[me()];a.scr='wait';a.msg='';M={code:mid(q.t,q.r,q.i),...m};listen(M.code);banner();R()}catch(e){console.error(e);A().msg='No se pudo entrar a la partida.';R()}};
function banner(){const q=S.me&&myMatch(),mine=q&&M&&M.code===mid(q.t,q.r,q.i),busy=A().scr==='fight';let e=$('vxtb');if(!q||mine||busy){if(e)e.remove();return}
const k=mid(q.t,q.r,q.i),rv=q.t.ins[q.x.a===me()?q.x.b:q.x.a].u;if(!e){e=document.createElement('div');e.id='vxtb';e.style.cssText='position:fixed;left:10px;right:10px;bottom:90px;z-index:9999;background:#b91c1c;color:#fff;border-radius:16px;padding:12px;font:800 14px system-ui;box-shadow:0 8px 30px #000a;display:flex;gap:10px;align-items:center';document.body.appendChild(e)}
e.innerHTML=`<span style="flex:1">⚔️ ¡Tu partida de torneo comienza ahora contra @${esc(rv)}!</span><button style="border:0;border-radius:10px;padding:10px 14px;font-weight:800" onclick="arTPlay()">Jugar</button>`;if(T.told!==k){T.told=k;if(window.drToast)drToast('⚔️ Tu partida de torneo comienza ahora contra @'+rv)}}
let busyT=0;
async function tick(){if(busyT||!window.FB||!FB.db||!S.me)return;if(!ld){load();return}
if(!T.un){const f=fm();T.un=f.onSnapshot(f.query(f.collection(FB.db,'arenaT'),f.orderBy('start','desc'),f.limit(5)),s=>{T.list=s.docs.map(d=>({id:d.id,...d.data()}));if(S.v==='arena'&&A().scr==='tor')R();banner()},e=>{console.error(e);T.msg='No se pudieron leer los torneos ('+(e.code||e.message)+'). Revisa las reglas de Firebase (arenaT).';setTimeout(()=>{T.un=null},15000);if(S.v==='arena'||S.v==='admin')R()});return}
busyT=1;try{for(const t of T.list){const rs=bracket(t);for(let r=0;r<rs.length;r++)for(let i=0;i<rs[r].length;i++){const x=rs[r][i];if(x.a&&x.b&&!x.w&&Date.now()>=endR(t,r)){const m=await ensure(t,r,i,x,1);await setWin(t.id,r+'_'+i,sim(m).win)}}}}catch(e){console.error(e)}busyT=0;banner()}
setInterval(()=>{tick();if(S.v==='arena'&&A().scr==='tor')R()},5000);
window.arTor=()=>{A().scr='tor';T.msg='';tick();R()};
window.arTJoin=async(id,out)=>{if(!S.me)return openAuth('create');const d=(S.me.ard||[]).slice();if(!out&&!okDeck(d)){T.msg=dkMsg();return R()}
try{const f=fm();await f.runTransaction(FB.db,async tx=>{const s=await tx.get(tref(id)),t=s.data(),ins={...(t.ins||{})};if(Date.now()>=t.start)throw new Error('El torneo ya comenzó.');if(out)delete ins[me()];else{if(!ins[me()]&&Object.keys(ins).length>=t.max)throw new Error('El torneo está lleno.');ins[me()]={u:S.me.u,d,a:arIdx(cups()),ts:(ins[me()]||{}).ts||Date.now()}}tx.update(tref(id),{ins})});T.msg=out?'Saliste del torneo.':'Inscrito ✅ Juegas con tu mazo actual.'}catch(e){T.msg=e.message||'No se pudo.'}R()};
const hora=ms=>new Date(ms).toLocaleString('es',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
function torV(){const now=Date.now();return `<div class="vxarw">${volver}<h2>🏆 Torneos</h2>${T.msg?`<div class="card" style="margin:8px 0;font-weight:700">${esc(T.msg)}</div>`:''}${T.list.length?T.list.map(t=>{const p=players(t),inn=p.includes(me()),open=now<t.start,rs=open?[]:bracket(t),ch=rs.length&&rs[rs.length-1][0].w,nm_=u=>u?'@'+esc(t.ins[u].u):'Por definir';
return `<div class="card" style="padding:14px;margin:10px 0"><b>${esc(t.name)}</b><div class="mu">${open?'Comienza '+hora(t.start):ch?'Terminado':'En juego'} · ${p.length}/${t.max} inscritos</div>${ch?`<div class="vxreg">👑 Campeón: ${nm_(ch)}</div>`:''}
${open?`<div style="margin:8px 0">${p.map(u=>`<div>• ${nm_(u)}</div>`).join('')||'<div class="mu">Nadie inscrito todavía.</div>'}</div>${inn?`<button class="vxardn" onclick="arTJoin('${t.id}')">Actualizar mi mazo</button><button class="vxardn" style="background:#374151" onclick="arTJoin('${t.id}',1)">Salir del torneo</button>`:p.length<t.max?`<button class="vxardn" onclick="arTJoin('${t.id}')">Inscribirme</button>`:'<b>Torneo lleno</b>'}`
:rs.length?rs.map((m,r)=>`<div style="margin-top:10px"><b>${rname(m.length)}</b> <small>${hora(at(t,r))}</small>${m.map(x=>`<div style="padding:5px 0;border-bottom:1px solid #8883">${x.w===x.a&&x.w?'✔ ':''}${nm_(x.a)} <small>vs</small> ${x.b||r?(x.w===x.b&&x.w?'✔ ':'')+nm_(x.b):'<small>pasa directo</small>'}${x.a&&x.b&&!x.w&&(x.a===me()||x.b===me())&&now>=at(t,r)?' <button class="btn s sm" style="width:auto;margin:0" onclick="arTPlay()">Jugar</button>':''}</div>`).join('')}</div>`).join(''):'<p>No hubo suficientes inscritos.</p>'}</div>`}).join(''):'<p>No hay torneos abiertos.</p>'}</div>`}
/* ---- torneos en el panel de administrador ---- */
window.arTF=(k,v)=>{T.f[k]=v};
window.arTNew=async b=>{const g=(id,k)=>{const e=$(id);if(e)T.f[k]=e.value},f=T.f;g('atn','n');g('atx','max');g('atw','when');g('atg','gap');const start=new Date(f.when).getTime();
if(!f.n.trim()){b.textContent='Escribe el nombre del torneo';return}if(!(start>Date.now())){b.textContent='Elige una fecha y hora futura';return}
b.disabled=true;b.textContent='Abriendo…';try{await Promise.race([fm().setDoc(tref(mkCode()),{name:f.n.trim(),max:+f.max,start,gap:Math.max(5,+f.gap||5),ins:{},win:{},by:me()}),new Promise((_,j)=>setTimeout(()=>j(new Error('Firebase no responde: revisa las reglas de arenaT')),10000))]);T.msg='';b.textContent='Torneo abierto ✅ Míralo en Arena → Torneos'}catch(e){console.error(e);b.textContent='Error: '+(e.code||e.message)}b.disabled=false};
window.arTDel=async(b,id)=>{if(b.dataset.ok!=='1'){b.dataset.ok='1';b.textContent='¿Seguro? Toca otra vez';return}try{await fm().deleteDoc(tref(id))}catch(e){b.textContent='Error';return}b.parentNode.remove()};
function admT(){tick();const f=T.f;return `<div class="card" style="padding:14px;margin:10px 0"><b>🏆 Abrir torneo</b>${T.msg?`<div class="mu" style="color:#ef4444;font-weight:700">${esc(T.msg)}</div>`:''}<input class="alq" id="atn" placeholder="Nombre del torneo" value="${esc(f.n)}" oninput="arTF('n',this.value)"><label class="mu">Participantes<select id="atx" class="alq" onchange="arTF('max',this.value)">${[4,8,16,32,64].map(n=>`<option ${+f.max===n?'selected':''}>${n}</option>`).join('')}</select></label><label class="mu">Comienza<input id="atw" class="alq" type="datetime-local" value="${f.when}" onchange="arTF('when',this.value)"></label><label class="mu">Minutos por ronda (mínimo 5)<input id="atg" class="alq" type="number" min="5" value="${f.gap}" onchange="arTF('gap',this.value)"></label><button class="btn" style="width:100%" onclick="arTNew(this)">Abrir torneo</button>${T.list.map(t=>`<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><span style="flex:1">${esc(t.name)} · ${players(t).length}/${t.max}</span><button class="btn s sm" style="width:auto;margin:0" onclick="arTDel(this,'${t.id}')">Borrar</button></div>`).join('')}</div>`}
/* ---- enganche en menú, vistas y panel de administrador ---- */
/* si Arena falla al abrirse, muestra el error en pantalla en vez de no hacer nada */
const arErr=e=>String(e&&(e.message+' | '+(e.stack||''))||e).slice(0,600);
VIEW.arena=function(){try{return arenaV()}catch(e){console.error(e);return `<div class="card" style="padding:14px;margin:10px 0;word-break:break-word"><b>⚠️ Error al abrir Arena</b><p>Toma una captura de esto y mándala.</p><small>${arErr(e).replace(/</g,'&lt;')}</small></div>`}};
{const _g=go;go=function(v){let r;try{r=_g.apply(this,arguments)}catch(e){if(v==='arena')alert('Error Arena: '+arErr(e));throw e}if(v!=='arena'&&(RM||A().next)){rmQuit();A().scr='home'}if(v==='arena'){if(RM||A().next)return r;A().scr=M?A().scr:'home';load()}return r}}
{const _n=navH;navH=function(){let h=_n();const on=S.v==='arena';if(on)h=h.replace(/ class="on"/g,' class=""').replace(/ aria-current="page"/g,'');
const b=`<button class="${on?'on':''}" onclick="go('arena')" aria-label="Arena"${on?' aria-current="page"':''}><span class="ni" style="font-size:18px;line-height:20px">⚔️</span><span class="nl">Arena</span></button>`;
return /onclick="go\('album'\)"/.test(h)?h.replace(/(<button class="[^"]*" onclick="go\('album'\))/,b+'$1'):h+b}}
/* ===== PODERES (power-ups): se compran en la tienda y se usa 1 por partida ===== */
const PWD=[
{id:'mic',n:'Micrófono Dorado',t:'F',p:260,v:6,g:['#f59e0b','#92400e'],d:'+{v} de poder en su pelea.'},
{id:'cor',n:'Corona del Cypher',t:'CAP',p:230,v:2,g:['#a855f7','#4c1d95'],d:'+{v} de poder. Si es tu capitán, suma además su bono de capitán.'},
{id:'sab',n:'Sabotaje de Estudio',t:'DEB',p:210,v:5,g:['#64748b','#1e293b'],d:'La carta rival pierde {v} de poder en esa pelea.'},
{id:'caz',n:'Cazagigantes',t:'U',p:190,v:7,g:['#0ea5e9','#164e63'],d:'+{v} de poder si la carta rival es igual o más fuerte.'},
{id:'fin',n:'Última Rima',t:'FIN',p:170,v:8,g:['#f97316','#7c2d12'],d:'+{v} de poder si pelea de última (ronda 5).'},
{id:'rel',n:'Rima Relámpago',t:'FIRST',p:150,v:8,g:['#eab308','#713f12'],d:'+{v} de poder si pelea de primera (ronda 1).'},
{id:'rac',n:'Fuego del Público',t:'RACHA',p:130,v:6,g:['#ef4444','#7f1d1d'],d:'+{v} de poder si ganaste la ronda anterior.'},
{id:'rem',n:'Remontada de Barrio',t:'BEH',p:110,v:7,g:['#22c55e','#14532d'],d:'+{v} de poder si vas perdiendo en el marcador.'},
{id:'met',n:'Lupa de Métricas',t:'ATT',a:'Métricas',p:90,v:1,g:['#06b6d4','#164e63'],d:'Le da la característica Métricas (+{x} de ventaja) y +{v} extra.'},
{id:'pla',n:'Cadena de Plata',t:'F',p:70,v:4,g:['#94a3b8','#334155'],d:'+{v} de poder en su pelea.'},
{id:'ing',n:'Tinta de Ingenio',t:'ATT',a:'Ingenio',p:50,v:1,g:['#8b5cf6','#3b0764'],d:'Le da la característica Ingenio (+{x} de ventaja) y +{v} extra.'},
{id:'gor',n:'Gorra de la Suerte',t:'F',p:30,v:2,g:['#10b981','#064e3b'],d:'+{v} de poder en su pelea.'}];
const PWX={};PWD.forEach(d=>PWX[d.id]=d);
const PWI={
mic:()=>CI(32,22,13,'#fde68a')+'<path d="M20 22h24M32 9v26M24 14q8 8 16 0M24 30q8-8 16 0" stroke="#92400e" stroke-width="1.6" fill="none"/>'+R2(29,34,6,20,'#f59e0b',3)+R2(23,54,18,5,'#b45309',2)+PO('52,8 54,14 60,16 54,18 52,24 50,18 44,16 50,14','#fff'),
cor:()=>PO('8,48 12,18 24,32 32,10 40,32 52,18 56,48','#facc15')+R2(8,48,48,9,'#d97706',3)+CI(32,40,3.5,'#ef4444')+CI(17,41,2.5,'#22d3ee')+CI(47,41,2.5,'#22d3ee'),
sab:()=>R2(10,22,20,20,'#94a3b8',4)+PO('30,20 48,8 48,56 30,44','#cbd5e1')+'<path d="M14 12l36 40M50 12L14 52" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>',
caz:()=>CI(32,32,24,'#0ea5e9')+CI(32,32,17,'#e0f2fe')+CI(32,32,10,'#0ea5e9')+CI(32,32,4,'#ef4444')+'<path d="M32 32L54 10M54 10v10M54 10H44" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
fin:()=>R2(14,6,5,52,'#e2e8f0',2)+PO('19,8 54,17 19,30','#fb923c')+'<text x="30" y="24" font-size="13" font-weight="900" fill="#fff" font-family="system-ui">5</text>'+R2(8,56,18,4,'#94a3b8',2),
rel:()=>PO('38,4 14,36 28,36 22,60 50,24 34,24','#fde047')+'<path d="M38 4L14 36h14l-6 24 28-36H34z" fill="none" stroke="#a16207" stroke-width="2"/>',
rac:()=>'<path d="M32 4c5 12 18 16 18 32a18 18 0 0 1-36 0c0-9 6-12 7-20 5 3 8 7 11-12z" fill="#f97316"/><path d="M32 30c4 6 9 9 9 16a9 9 0 0 1-18 0c0-5 4-8 9-16z" fill="#fde047"/>',
rem:()=>rp(4,i=>R2(8+i*13,46-i*9,11,14+i*9,['#bbf7d0','#86efac','#4ade80','#22c55e'][i],2))+PO('40,6 58,6 58,24 52,18 36,34 30,28 46,12','#fff'),
met:()=>'<circle cx="27" cy="27" r="17" fill="#0e749066" stroke="#22d3ee" stroke-width="6"/>'+R2(19,28,5,9,'#a5f3fc',1)+R2(26,20,5,17,'#67e8f9',1)+R2(33,24,5,13,'#a5f3fc',1)+'<path d="M40 40l16 16" stroke="#22d3ee" stroke-width="8" stroke-linecap="round"/>',
pla:()=>'<circle cx="18" cy="24" r="10" fill="none" stroke="#e2e8f0" stroke-width="5"/><circle cx="32" cy="24" r="10" fill="none" stroke="#cbd5e1" stroke-width="5"/><circle cx="46" cy="24" r="10" fill="none" stroke="#e2e8f0" stroke-width="5"/>'+PO('32,32 44,46 32,60 20,46','#94a3b8')+CI(32,46,4,'#f8fafc'),
ing:()=>'<path d="M32 6C45 22 51 31 51 40a19 19 0 0 1-38 0c0-9 6-18 19-34z" fill="#a78bfa"/><path d="M24 38a9 9 0 0 0 7 9" stroke="#ede9fe" stroke-width="3" fill="none" stroke-linecap="round"/>'+CI(42,28,2.5,'#fff'),
gor:()=>'<path d="M10 40a22 22 0 0 1 44 0z" fill="#34d399"/>'+R2(30,38,28,7,'#059669',3)+CI(32,18,3.5,'#d1fae5')+R2(10,40,44,4,'#047857',2)};
const pwC=id=>{const d=PWX[id];if(!d)return null;const o=(cfg().pw||{})[id]||{};return{...d,...o,p:+(o.p!=null?o.p:d.p),v:+(o.v!=null?o.v:d.v),on:o.on==null?1:+o.on}};
const pwD=id=>{const D=pwC(id);return D.d.replace('{v}',D.v).replace('{x}',cfg().pts[D.a]||0)};
const pwInv=()=>{try{return shopS().pw||{}}catch(e){return{}}};
/* efecto en combate (lo calculan igual los dos jugadores con los datos de la partida) */
const ea=t=>(t.pu&&PWX[t.pu.i]&&PWX[t.pu.i].t==='ATT'&&PWX[t.pu.i].a)||st(t.c).a;
const pdeb=t=>{const u=t.pu,D=u&&PWX[u.i];return D&&D.t==='DEB'?(+u.v||0):0};
const pbon=(t,i,own,opp,pv,my,op)=>{const u=t.pu,D=u&&PWX[u.i];if(!D)return 0;const v=+u.v||0;switch(D.t){case'F':return v;case'CAP':return v+(t.cap?(+X.k.cap||0):0);case'U':return op>=my?v:0;case'FIN':return i===4?v:0;case'FIRST':return i===0?v:0;case'RACHA':return pv===1?v:0;case'BEH':return own<opp?v:0;case'ATT':return v+(st(t.c).a===D.a?0:(cfg().pts[D.a]||0));default:return 0}};
const pbadge=(t,e)=>{if(!t.pu||!PWX[t.pu.i])return '';const D=PWX[t.pu.i],n=esc(pwC(t.pu.i).n),v=+t.pu.v||0,on=D.t==='DEB'||e>0;return `<span class="vxpb${on?' on':''}">⚡ ${n}${D.t==='DEB'?' · rival −'+v:on?' +'+(Math.round(e*10)/10):' · sin efecto'}</span>`};
const pwOn=(t,e,o)=>((t.pu&&(PWX[t.pu.i]||{}).t==='DEB')||e>0?' pwon':'')+(o.pu&&(PWX[o.pu.i]||{}).t==='DEB'?' pwhit':'');
/* elegir poder y carta en la pantalla de equipo */
function pwBlock(sel){const a=A();if(M&&M.mode==='torneo')return '';const inv=pwInv(),ids=PWD.map(d=>d.id).filter(id=>(+inv[id]||0)>0&&pwC(id).on);if(!ids.length)return '';const cur=a.pu&&a.pu.i;
return `<div class="vxpwblk"><b>⚡ Power-up (1 por partida, opcional)</b><div class="vxarrw" style="margin-top:6px">${ids.map(id=>`<button class="${cur===id?'on':''}" onclick="arPwSel('${id}')">${esc(pwC(id).n)} ×${inv[id]}</button>`).join('')}</div>${cur?`<div class="mu" style="color:#fffb;margin-top:6px">${esc(pwD(cur))}</div><div class="mu" style="color:#fff;margin-top:6px"><b>¿A quién se lo das?</b></div><div class="vxarrw">${sel.map(id=>`<button class="${a.pu.c===id?'on':''}" onclick="arPwTo('${id}')">${esc(byId(id).n)}</button>`).join('')||'<small>Primero elige tus 5 cartas.</small>'}</div>`:''}</div>`}
window.arPwSel=id=>{const a=A();a.pu=(a.pu&&a.pu.i===id)?null:{i:id,c:''};R()};
window.arPwTo=cid=>{const a=A();if(!a.pu)return;a.pu.c=a.pu.c===cid?'':cid;R()};
/* tienda */
let pwBusy=0;
window.arShop=()=>arGo('shop');
window.arPwBuy=async id=>{const D=pwC(id);if(!S.me)return openAuth('create');if(pwBusy||!D||!D.on)return;if(pBal()<D.p)return pTt('No te alcanzan las monedas');pwBusy=1;let ok=false;try{const s=shopS(),inv={...(s.pw||{})};inv[id]=(+inv[id]||0)+1;ok=await shopSave({...s,spent:(+s.spent||0)+D.p,pw:inv},'No se pudo comprar el poder.')}catch(e){console.error(e)}pwBusy=0;if(ok)pTt('⚡ '+D.n+' comprado');R()};
/* ===== Cosméticos y packs de música (se compran con monedas, se guardan en shop.cos) ===== */
const COS={fr:[{id:'oro',n:'Marco Oro',p:400},{id:'neo',n:'Marco Neón',p:600},{id:'fue',n:'Marco Fuego',p:800},{id:'hie',n:'Marco Hielo',p:800},{id:'arc',n:'Marco Arcoíris',p:1500}],
tr:[{id:'chi',n:'Chispas',e:['⚡','✨'],p:300},{id:'not',n:'Notas',e:['🎵','🎶'],p:300},{id:'lla',n:'Llamas',e:['🔥'],p:450},{id:'est',n:'Estrellas',e:['⭐','✨'],p:450},{id:'cor',n:'Corazones',e:['💖','💜'],p:600}],
bn:[{id:'dom',n:'¡DOMINADO!',t:'¡DOMINADO!',g:['#ef4444','#7f1d1d'],p:350},{id:'rey',n:'Rey del micro',t:'👑 ¡REY DEL MICRO!',g:['#eab308','#a16207'],p:500},{id:'pie',n:'Sin piedad',t:'¡SIN PIEDAD!',g:['#a855f7','#4c1d95'],p:500},{id:'ley',n:'Leyenda viva',t:'⭐ ¡LEYENDA VIVA!',g:['#06b6d4','#164e63'],p:700}],
mu:[{id:'lofi',n:'Lo-fi Chill',p:500},{id:'synth',n:'Synthwave',p:500},{id:'rock',n:'Rock Duro',p:600}]};
/* ===== Exclusivos del Camino de copas: premios que NO están en ninguna tienda ===== */
const RDX={
fr:[{id:'cristal',n:'Marco Cristal',q:'rar',d:'Aro de hielo prismático que gira despacio y lanza destellos alrededor de tu carta.'},
{id:'eclipse',n:'Marco Eclipse',q:'epi',d:'Un eclipse dorado: la corona de luz da vueltas por el borde de tu carta.'},
{id:'torm',n:'Marco Tormenta',q:'epi',d:'Chispas eléctricas violetas que recorren el borde de tu carta.'},
{id:'dragon',n:'Marco Dragón',q:'leg',d:'Escamas de dragón con brasas que laten en el borde.'},
{id:'singu',n:'Marco Singularidad',q:'leg',d:'Un agujero negro que se traga la luz alrededor de tu carta.'}],
tr:[{id:'onda',n:'Ondas de choque',q:'rar',d:'Tres ondas de energía salen de tu carta al entrar a la pelea.'},
{id:'esq',n:'Esquirlas de cristal',q:'rar',d:'Tu carta entra rompiendo el cristal en mil pedazos.'},
{id:'comet',n:'Cometas',q:'epi',d:'Estelas de cometa que cruzan la arena detrás de tu carta.'}],
bn:[{id:'rug',n:'Rugido de la arena',t:'¡RUGE LA ARENA!',q:'rar',d:'Banner rojo con cortes de acero cuando ganas.'},
{id:'sob',n:'Soberano',t:'SOBERANO',q:'epi',d:'Banner de oro con corona y destello cuando ganas.'},
{id:'imp',n:'Imparable',t:'¡IMPARABLE!',q:'epi',d:'Banner azul con líneas de velocidad cuando ganas.'}],
ti:[{id:'t1',n:'Aprendiz del Camino',q:'com',d:'Título de hierro. Se muestra en tu Arena, en el resultado y en el Top.'},
{id:'t2',n:'Cazador de Copas',q:'rar',d:'Título de bronce. Se muestra en tu Arena, en el resultado y en el Top.'},
{id:'t3',n:'Señor de la Arena',q:'epi',d:'Título de acero azul con brillo. Se muestra en tu Arena y en el Top.'},
{id:'t4',n:'Gran Maestro del Verso',q:'epi',d:'Título de oro con destello. Se muestra en tu Arena y en el Top.'},
{id:'t5',n:'Leyenda del Camino',q:'leg',d:'El título más raro: borde de colores que gira sin parar.'}],
fx:[{id:'lluvia',n:'Lluvia de trofeos',q:'epi',d:'Cuando ganas llueven trofeos de oro en vez del confeti normal.'},
{id:'fuegos',n:'Fuegos del campeón',q:'epi',d:'Cuando ganas explotan fuegos artificiales en vez del confeti normal.'}]};
COS.ti=[];COS.fx=[];Object.keys(RDX).forEach(k=>RDX[k].forEach(d=>COS[k].push({...d,x:1,p:0})));
const rdN=q=>(window.ALB_RAR&&ALB_RAR[q]&&ALB_RAR[q][0])||q;
const rdAr=(k,id)=>ROADT.findIndex(row=>row.some(r=>r.t==='k'&&r.k===k&&r.id===id))+1;
const rdRand=(a,b)=>a+Math.random()*(b-a);
/* ---- iconos vectoriales (nada de emojis) ---- */
const SV_CUP=(w,u)=>`<svg viewBox="0 0 48 48" width="${w}" height="${w}"><defs><linearGradient id="rdcg${u||''}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7ae"/><stop offset=".5" stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs><path d="M14 8H6c0 8 3 12 9 13M34 8h8c0 8-3 12-9 13" fill="none" stroke="#b45309" stroke-width="2.6" stroke-linecap="round"/><path d="M13 5h22v11c0 7-5 12-11 12S13 23 13 16z" fill="url(#rdcg${u||''})" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/><rect x="21" y="28" width="6" height="8" fill="#b45309"/><rect x="14" y="36" width="20" height="7" rx="2" fill="url(#rdcg${u||''})" stroke="#78350f" stroke-width="1.6"/><path d="M18 9c0 6 1 10 3 13" stroke="#fff" stroke-opacity=".75" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`;
const SV_COIN=w=>{const d=y=>`<path d="M10 ${y}v8c0 4.4 9.8 8 22 8s22-3.6 22-8v-8z" fill="#b45309"/><ellipse cx="32" cy="${y}" rx="22" ry="8" fill="url(#rdcn)" stroke="#78350f" stroke-width="2"/>`;return `<svg viewBox="0 0 64 64" width="${w}" height="${w}"><defs><radialGradient id="rdcn" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff7ae"/><stop offset=".55" stop-color="#facc15"/><stop offset="1" stop-color="#b45309"/></radialGradient></defs>${d(42)}${d(32)}${d(22)}<ellipse cx="32" cy="22" rx="14" ry="4.6" fill="none" stroke="#b45309" stroke-width="1.6"/></svg>`};
const SV_SHIELD=w=>`<svg viewBox="0 0 64 64" width="${w}" height="${w}"><defs><linearGradient id="rdsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93c5fd"/><stop offset=".55" stop-color="#2563eb"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs><path d="M32 4l24 8v18c0 16-10 26-24 31C18 56 8 46 8 30V12z" fill="url(#rdsg)" stroke="#dbeafe" stroke-width="3" stroke-linejoin="round"/><path d="M32 12l16 5v13c0 11-7 18-16 22z" fill="#fff" fill-opacity=".14"/><path d="M32 20l3.6 7.4 8.1 1.1-5.9 5.7 1.5 8.1-7.3-3.9-7.3 3.9 1.5-8.1-5.9-5.7 8.1-1.1z" fill="#fde047" stroke="#a16207" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
const SV_CROWN=w=>`<svg viewBox="0 0 48 36" width="${w}" height="${Math.round(w*.75)}"><path d="M4 30L2 8l12 10L24 4l10 14L46 8l-2 22z" fill="#fde047" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/><rect x="4" y="30" width="40" height="5" rx="1.5" fill="#b45309" stroke="#78350f" stroke-width="1.6"/><circle cx="24" cy="23" r="2.6" fill="#ef4444"/></svg>`;
const SV_MIC=`<svg viewBox="0 0 48 64" fill="none" stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round"><rect x="16" y="4" width="16" height="30" rx="8" fill="#e2e8f0" fill-opacity=".18"/><path d="M8 28c0 9 7 15 16 15s16-6 16-15M24 43v14M15 58h18"/></svg>`;
const rdTrIc=id=>id==='onda'?`<svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke-linecap="round"><circle cx="24" cy="24" r="6" fill="#67e8f9"/><circle cx="24" cy="24" r="13" stroke="#22d3ee" stroke-width="3"/><circle cx="24" cy="24" r="20" stroke="#a5f3fc" stroke-width="2.4" stroke-opacity=".7"/></svg>`:id==='esq'?`<svg viewBox="0 0 48 48" width="40" height="40"><path d="M24 3l8 16-8 6-8-6z" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 26l9 3-3 14z" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.6" stroke-linejoin="round"/><path d="M38 24l-4 18-9-9z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6" stroke-linejoin="round"/></svg>`:`<svg viewBox="0 0 48 48" width="40" height="40" stroke-linecap="round"><path d="M6 40L30 16" stroke="#f59e0b" stroke-width="5" stroke-opacity=".5"/><path d="M12 42L36 18" stroke="#fbbf24" stroke-width="4"/><circle cx="38" cy="14" r="7" fill="#fff7ae" stroke="#f59e0b" stroke-width="2.4"/><path d="M4 30l16-14" stroke="#fde68a" stroke-width="2.4"/></svg>`;
const rdBnIc=id=>{const g={rug:['#fca5a5','#b91c1c','#450a0a'],sob:['#fff3a3','#fbbf24','#78350f'],imp:['#7dd3fc','#0284c7','#082f49']}[id]||['#fff','#888','#222'];return `<svg viewBox="0 0 64 40" width="46" height="30"><defs><linearGradient id="rdbg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset=".5" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient></defs><path d="M2 6h60l-7 14 7 14H2l7-14z" fill="url(#rdbg${id})" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/><path d="M14 20h36" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/></svg>`};
const rdFxIc=id=>id==='lluvia'?SV_CUP(38,'i'):`<svg viewBox="0 0 48 48" width="40" height="40" stroke-linecap="round"><g stroke="#fde047" stroke-width="3"><path d="M24 4v10M24 34v10M4 24h10M34 24h10M10 10l7 7M31 31l7 7M38 10l-7 7M17 31l-7 7"/></g><circle cx="24" cy="24" r="4" fill="#fff"/></svg>`;
/* tarjeta de muestra para ver cómo queda un marco */
const rdCard=cls=>`<div class="${cls}">${SV_MIC}</div>`;
/* icono pequeño del nodo del camino */
function rdIc(k,D){if(!D.x)return {fr:'🖼️',tr:'✨',bn:'🏁',mu:'🎵'}[k]||'🎁';
if(k==='fr')return `<span class="fr fr-${D.id} rdmini"></span>`;if(k==='tr')return rdTrIc(D.id);if(k==='bn')return rdBnIc(D.id);if(k==='fx')return rdFxIc(D.id);
return `<span class="rdtt rdtt-${D.id} mini"><i></i>${esc(D.n.split(' ')[0])}<i></i></span>`}
const rdTT=(id,cls)=>{const D=(COS.ti||[]).find(x=>x.id===id);return D?`<span class="rdtt rdtt-${D.id}${cls?' '+cls:''}"><i></i>${esc(D.n)}<i></i></span>`:''};
const plateMe=()=>{try{const id=cosEq('ti');return id?`<div class="rdtw">${rdTT(id)}</div>`:''}catch(e){return''}};
/* vista previa viva (se mueve, no es una imagen) */
function rdPv(k,D,sm){if(!D.x)return `<div class="rdcoin">${rdIc(k,D)}</div>`;
if(k==='fr')return rdCard(`rdcardpv fr fr-${D.id}`);
if(k==='ti')return rdTT(D.id,sm?'':'big');
if(k==='bn')return `<div class="rdbn pv rdbn-${D.id}">${D.id==='sob'?SV_CROWN(26):''}<span>${esc(D.t)}</span></div>`;
if(k==='tr'){let h='';if(D.id==='onda')h=[0,1,2].map(i=>`<i class="r" style="--s:${(.7+i*.55).toFixed(2)};--dl:${(-i*.62).toFixed(2)}s"></i>`).join('');
else if(D.id==='esq')h=Array.from({length:12},(_,i)=>`<i class="sh" style="--a:${i*30+(i%2)*9}deg;--d:${44+(i%3)*12}px;--q:${(i*47)%180}deg;--dl:${(-i*.13).toFixed(2)}s"></i>`).join('');
else h=Array.from({length:7},(_,i)=>`<i class="cm" style="--a:${-165+i*22}deg;--d:${52+(i%3)*10}px;--dl:${(-i*.2).toFixed(2)}s"></i>`).join('');
return `<div class="rdtrpv">${h}${rdCard('rdcardpv')}</div>`}
if(k==='fx'){if(D.id==='lluvia')return `<div class="rdfxpv">${Array.from({length:9},(_,i)=>`<span class="tf" style="--x:${6+i*10.5}%;--y:${(i*37)%100}px;--q:${(i*53)%90-45}deg;--dl:${(-i*.27).toFixed(2)}s">${SV_CUP(26,'p')}</span>`).join('')}</div>`;
const C=['#fde047','#f43f5e','#22d3ee','#a3e635','#c084fc'];return `<div class="rdfxpv">${[[28,46],[70,34],[52,98]].map((p,b)=>`<div class="bs" style="--x:${p[0]}%;--y:${p[1]}px;--dl:${(-b*.55).toFixed(2)}s">${Array.from({length:14},(_,i)=>`<i style="--a:${i*(360/14)}deg;--c:${C[(i+b)%5]}"></i>`).join('')}</div>`).join('')}</div>`}
return ''}
function rdPvS(k,D){return rdPv(k,D,1)}
/* ---- efectos en la pelea (Web Animations: salen igual con o sin «Desactivar animaciones») ---- */
function rdMk(css,html){const d=document.createElement('div');d.style.cssText='position:absolute;pointer-events:none;'+css;if(html)d.innerHTML=html;fxl().appendChild(d);return d}
function rdTrailTick(el,D,n){const q=el.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;
if(D.id==='onda'){if(n%3)return;const d=rdMk(`left:${cx}px;top:${cy}px;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:4px solid ${['#67e8f9','#a5f3fc','#fff'][(n/3)%3|0]};box-shadow:0 0 16px #22d3ee`);an(d,[{transform:'scale(.3)',opacity:.95},{transform:'scale(3.6)',opacity:0}],{duration:900,easing:'ease-out'}).then(()=>d.remove())}
else if(D.id==='esq'){for(let i=0;i<3;i++){const a=rdRand(0,6.283),dist=rdRand(50,150),w=rdRand(8,14),h=rdRand(16,30),c=['#e0f2fe','#7dd3fc','#fff','#38bdf8'][(n+i)%4];const d=rdMk(`left:${cx}px;top:${cy}px;width:${w}px;height:${h}px;margin:-${h/2}px 0 0 -${w/2}px;background:linear-gradient(135deg,#fff,${c});clip-path:polygon(50% 0,100% 55%,50% 100%,0 55%);filter:drop-shadow(0 0 4px #38bdf8)`);an(d,[{transform:'translate(0,0) rotate(0deg) scale(.5)',opacity:1},{transform:`translate(${Math.cos(a)*dist}px,${Math.sin(a)*dist+40}px) rotate(${rdRand(-540,540)}deg) scale(1)`,opacity:0}],{duration:rdRand(650,1000),easing:'cubic-bezier(.2,.7,.3,1)'}).then(()=>d.remove())}}
else{const side=cx<innerWidth/2?Math.PI:0;for(let i=0;i<2;i++){const a=side+rdRand(-.6,.6),d=rdMk(`left:${cx}px;top:${cy}px;width:76px;height:5px;margin:-2px 0 0 -38px;border-radius:5px;background:linear-gradient(90deg,transparent,#fbbf24,#fff);filter:drop-shadow(0 0 6px #f59e0b)`);an(d,[{transform:`rotate(${a+Math.PI}rad) translateX(10px) scaleX(.3)`,opacity:1},{transform:`rotate(${a+Math.PI}rad) translateX(${rdRand(110,190)}px) scaleX(1)`,opacity:0}],{duration:700,easing:'ease-out'}).then(()=>d.remove())}}}
function rdTrailFx(el,D){let n=0;const iv=setInterval(()=>{try{rdTrailTick(el,D,n)}catch(e){}if(++n>11)clearInterval(iv)},55)}
function rdBnFx(D){const b=document.createElement('div');b.className='rdbn live rdbn-'+D.id;b.innerHTML=(D.id==='sob'?SV_CROWN(40):'')+'<span>'+esc(D.t)+'</span>';fxl().appendChild(b);
an(b,[{transform:'translateX(-110%)',opacity:0},{transform:'translateX(3%)',opacity:1,offset:.22},{transform:'translateX(0)',opacity:1,offset:.3},{transform:'translateX(0)',opacity:1,offset:.78},{transform:'translateX(110%)',opacity:0}],{duration:2600,easing:'linear'}).then(()=>b.remove());
const t=b.querySelector('span');an(t,[{transform:'scale(.4)',opacity:0},{transform:'scale(1.25)',opacity:1,offset:.35},{transform:'scale(1)',opacity:1}],{duration:900,delay:420,easing:'cubic-bezier(.2,.9,.3,1.4)'})}
function rdFxRun(id){const W=innerWidth,H=innerHeight;
if(id==='lluvia'){for(let i=0;i<34;i++){const s=rdRand(22,44),d=rdMk(`left:${rdRand(0,W-s)}px;top:-60px;width:${s}px;height:${s}px;filter:drop-shadow(0 3px 5px #0007)`,SV_CUP(s,'l'));an(d,[{transform:'translate(0,0) rotate(0deg)',opacity:1},{transform:`translate(${rdRand(-80,80)}px,${H+120}px) rotate(${rdRand(-540,540)}deg)`,opacity:1}],{duration:rdRand(1700,2800),delay:i*55,easing:'cubic-bezier(.3,.1,.6,1)'}).then(()=>d.remove())}}
else{const C=['#fde047','#f43f5e','#22d3ee','#a3e635','#c084fc','#fff'];for(let b=0;b<6;b++){const cx=rdRand(W*.15,W*.85),cy=rdRand(H*.12,H*.5),col=C[b%C.length];setTimeout(()=>{try{for(let i=0;i<24;i++){const a=i*(360/24),len=rdRand(16,28),dist=rdRand(70,130),d=rdMk(`left:${cx}px;top:${cy}px;width:4px;height:${len}px;margin-left:-2px;border-radius:4px;background:${i%3?col:'#fff'};box-shadow:0 0 8px ${col}`);an(d,[{transform:`rotate(${a}deg) translateY(-8px) scaleY(.3)`,opacity:1},{transform:`rotate(${a}deg) translateY(-${dist}px) scaleY(1)`,opacity:1,offset:.6},{transform:`rotate(${a}deg) translateY(-${dist+26}px) scaleY(.4)`,opacity:0}],{duration:1100,easing:'ease-out'}).then(()=>d.remove())}parts(cx,cy,[col,'#fff'],10,{d:60,s:4})}catch(e){}},b*380)}}}
function cosFx(){const D=(COS.fx||[]).find(x=>x.id===cosEq('fx'));if(!D)return false;try{rdFxRun(D.id)}catch(e){console.error(e)}return true}
/* ---- sección «Exclusivos del Camino» dentro de Estilo ---- */
function rdSec(own,eq){const N={fr:'Marcos exclusivos',tr:'Estelas exclusivas',bn:'Banners exclusivos',ti:'Títulos de arena',fx:'Efectos de victoria'};
return `<div class="rdxh"><b>🗺️ Exclusivos del Camino de copas</b><small>No se compran: se ganan subiendo de arena.</small></div>`+Object.keys(N).map(k=>`<h3 style="margin:14px 0 8px">${N[k]}</h3><div class="vxpwg">${(COS[k]||[]).filter(d=>d.x).map(d=>{const has=own[k+':'+d.id],on=eq[k]===d.id&&has;return `<div class="vxpw rdxc" style="--c1:#334155;--c2:#0f172a"><span class="vxpwr">${esc(rdN(d.q))}</span><div class="vxpwi rdxpv" style="display:flex;align-items:center;justify-content:center">${rdPvS(k,d)}</div><b class="vxpwn">${esc(d.n)}</b><div class="vxpwf">${has?`<span class="vxpwp">${on?'✓':''}</span><button onclick="arCosEq('${k}','${on?'':d.id}')">${on?'Quitar':'Equipar'}</button>`:`<span class="vxpwp">🔒 Arena ${rdAr(k,d.id)}</span><button onclick="arRoad()">Ver camino</button>`}</div></div>`}).join('')}</div>`).join('')}
/* ---- Baúl: lo que ganes en el Camino también sale en tu colección ---- */
if(window.BZ_G&&!BZ_G.includes('ar')){BZ_G.push('ar');BZ_N.ar='🗺️ Camino de copas'}
if(typeof bzList==='function'){const _bzA=bzList;bzList=function(){const o=_bzA();try{const own=(cosS().own)||{};Object.keys(RDX).forEach(k=>RDX[k].forEach(d=>{if(!own[k+':'+d.id])return;o.push({g:'ar',r:d.q,n:d.n,h:i=>{const on=cosEq(k)===d.id;return `<div class="shi own" style="--i:${i}"><span class="shrar r-${d.q}">${esc((window.BZ_RN&&BZ_RN[d.q])||d.q)}</span><span class="shtag">Tuyo</span><div class="shpv"><div class="rdxbz">${rdPvS(k,d)}</div></div><div class="shbd"><b>${esc(d.n)}</b>${on?`<button class="shbuy eq" onclick="arCosEq('${k}','')">✓ En uso · Quitar</button>`:`<button class="shbuy own" onclick="arCosEq('${k}','${d.id}')">Equipar</button>`}</div></div>`}})}))}catch(e){}return o}}
const cosS=()=>{try{const c=shopS().cos;return c&&typeof c==='object'?c:{}}catch(e){return{}}};
const cosEq=k=>{const c=cosS(),id=(c.eq||{})[k]||'';return id&&(c.own||{})[k+':'+id]?id:''};
function cosFr(el){const id=cosEq('fr');if(el&&id)el.classList.add('fr','fr-'+id)}
function trailFx(el){const D=COS.tr.find(x=>x.id===cosEq('tr'));if(!D||!el)return;if(D.x)return rdTrailFx(el,D);let n=0;const iv=setInterval(()=>{try{const q=el.getBoundingClientRect(),d=document.createElement('div');d.textContent=D.e[n%D.e.length];d.style.cssText=`position:absolute;left:${q.left+q.width/2}px;top:${q.top+q.height/2}px;font-size:22px;opacity:0;pointer-events:none`;fxl().appendChild(d);an(d,[{transform:'translate(0,0) scale(.6)',opacity:1},{transform:`translate(${(Math.random()-.5)*70}px,${(Math.random()-.5)*70}px) scale(1.3)`,opacity:0}],{duration:700}).then(()=>d.remove())}catch(e){}if(++n>12)clearInterval(iv)},50)}
function cosBn(){const D=COS.bn.find(x=>x.id===cosEq('bn'));if(D)setTimeout(()=>{try{D.x?rdBnFx(D):fxBanner(D.t,D.g[0],D.g[1])}catch(e){}},450)}
let cosBusy=0;
async function cosSave(c,spent,msg){if(cosBusy)return;cosBusy=1;let ok=false;try{const s=shopS();ok=await shopSave({...s,spent:(+s.spent||0)+(spent||0),cos:c},msg)}catch(e){console.error(e)}cosBusy=0;return ok}
window.arCosBuy=async(k,id)=>{if(!S.me)return openAuth('create');const D=COS[k].find(x=>x.id===id);if(!D||D.x)return pTt('Este se gana en el Camino de copas');if(pBal()<D.p)return pTt('No te alcanzan las monedas');const c=cosS();if(await cosSave({own:{...(c.own||{}),[k+':'+id]:1},eq:{...(c.eq||{}),[k]:id}},D.p,'No se pudo comprar.'))pTt('🎨 '+D.n+' comprado');R()};
window.arCosEq=async(k,id)=>{const c=cosS();const ok=await cosSave({own:{...(c.own||{})},eq:{...(c.eq||{}),[k]:id}},0,'No se pudo equipar.');if(ok&&k==='ti'){try{await B.updateUser(me(),{art:id||''});if(S.me)S.me.art=id||''}catch(e){}}R()};
window.arShTab=t=>{A().st=t;R()};
const shopTabs=()=>{const t=A().st||'pw';return `<div class="vxtabs">${[['pw','⚡ Poderes'],['cs','🎨 Estilo'],['mu','🎵 Música']].map(([k,n])=>`<button class="${k===t?'on':''}" onclick="arShTab('${k}')">${n}</button>`).join('')}</div>`};
function cosV(){const bal=pBal(),C=cosS(),own=C.own||{},eq=C.eq||{},t=A().st;
const card=(k,d,pv)=>{const has=own[k+':'+d.id],on=eq[k]===d.id&&has;return `<div class="vxpw" style="--c1:#334155;--c2:#0f172a"><div class="vxpwi cpv" style="display:flex;align-items:center;justify-content:center">${pv}</div><b class="vxpwn">${esc(d.n)}</b><div class="vxpwf">${has?`<span class="vxpwp">${on?'✓':''}</span><button onclick="arCosEq('${k}','${on?'':d.id}')">${on?'Quitar':'Equipar'}</button>`:`<span class="vxpwp"><i class="coin"></i>${d.p}</span><button ${bal<d.p?'disabled':''} onclick="arCosBuy('${k}','${d.id}')">Comprar</button>`}</div></div>`};
const sec=(h,l)=>`<h3 style="margin:14px 0 8px">${h}</h3><div class="vxpwg">${l}</div>`;
let body='';
if(t==='cs')body=sec('Marcos de carta',COS.fr.filter(d=>!d.x).map(d=>card('fr',d,`<div class="fr fr-${d.id}" style="width:54px;height:72px;border-radius:10px;background:#1e293b"></div>`)).join(''))+sec('Estela de entrada',COS.tr.filter(d=>!d.x).map(d=>card('tr',d,`<span style="font-size:34px">${d.e.join('')}</span>`)).join(''))+sec('Banner de victoria',COS.bn.filter(d=>!d.x).map(d=>card('bn',d,`<span style="padding:6px 10px;border-radius:10px;background:linear-gradient(135deg,${d.g[0]},${d.g[1]});color:#fff;font:400 13px Anton,Impact,sans-serif;white-space:nowrap">${esc(d.t)}</span>`)).join(''))+rdSec(own,eq);
else{const none={id:'',n:'Por arena',p:0},cur=cosEq('mu');body=`<div class="vxpwg"><div class="vxpw" style="--c1:#334155;--c2:#0f172a"><div class="vxpwi cpv" style="display:flex;align-items:center;justify-content:center"><span style="font-size:34px">🎵</span></div><b class="vxpwn">Por arena</b><div class="vxpwf"><span class="vxpwp">${cur?'':'✓'}</span><button ${cur?`onclick="arCosEq('mu','')"`:'disabled'}>${cur?'Usar':'En uso'}</button></div></div>${COS.mu.map(d=>card('mu',d,`<span style="font-size:34px">${{lofi:'🌙',synth:'🌆',rock:'🎸'}[d.id]}</span>`)).join('')}</div>`}
return `<div class="vxarw"><button class="btn s sm" style="width:auto;margin:0 0 10px" onclick="arGo('home')">← Volver</button><div class="vxpwh"><h2>${t==='cs'?'🎨 Estilo':'🎵 Música'}</h2><div class="vxpwbal"><i class="coin"></i>${bal}</div></div>${shopTabs()}${body}</div>`}
function shopV(){if((A().st||'pw')!=='pw')return cosV();return shopV0()}
function shopV0(){const bal=pBal(),inv=pwInv(),T=i=>i<2?'S':i<5?'A':i<9?'B':'C';
return `<div class="vxarw"><button class="btn s sm" style="width:auto;margin:0 0 10px" onclick="arGo('home')">← Volver</button><div class="vxpwh"><h2>⚡ Tienda de Poderes</h2><div class="vxpwbal"><i class="coin"></i>${bal}</div><div class="mu">Se usa 1 poder por partida. Lo eliges en «Elige tu equipo», después del bloqueo, y se lo das a una de tus 5 cartas. Se gasta al usarlo.</div></div>${shopTabs()}<div class="vxpwg">${PWD.map((d,i)=>{const D=pwC(d.id);if(!D.on)return '';const n=+inv[d.id]||0;return `<div class="vxpw" style="--c1:${d.g[0]};--c2:${d.g[1]}"><span class="vxpwr">#${i+1} · ${T(i)}</span><div class="vxpwi"><svg viewBox="0 0 64 64">${PWI[d.id]()}</svg></div><b class="vxpwn">${esc(D.n)}</b><p class="vxpwd">${esc(pwD(d.id))}</p><div class="vxpwf"><span class="vxpwp"><i class="coin"></i>${D.p}</span><button ${bal<D.p?'disabled':''} onclick="arPwBuy('${d.id}')">Comprar</button></div>${n?`<div class="vxpwo">Tienes ×${n}</div>`:''}</div>`}).join('')}</div></div>`}
/* panel de administrador */
window.arPwAd=(id,f,v)=>{const c=cfg();c.pw=c.pw||{};c.pw[id]={...(c.pw[id]||{}),[f]:f==='n'?v:+v}};
function pwAdm(){return `<div class="card" style="padding:14px;margin:10px 0"><b>⚡ Poderes (tienda)</b><div class="mu" style="margin:4px 0 8px">Nombre · precio en monedas · valor del efecto · activo. Se guardan con el botón de abajo.</div>${PWD.map(d=>{const D=pwC(d.id);return `<div style="margin-top:10px"><div class="mu" style="font-size:11px">${esc(pwD(d.id))}</div><div style="display:grid;grid-template-columns:1fr 64px 52px 38px;gap:6px;margin-top:4px"><input class="alq" style="margin:0;min-width:0" value="${esc(D.n)}" onchange="arPwAd('${d.id}','n',this.value)"><input class="alq" style="margin:0;min-width:0" type="number" value="${D.p}" onchange="arPwAd('${d.id}','p',this.value)" aria-label="Precio"><input class="alq" style="margin:0;min-width:0" type="number" step="any" value="${D.v}" onchange="arPwAd('${d.id}','v',this.value)" aria-label="Valor"><input type="checkbox" ${D.on?'checked':''} onchange="arPwAd('${d.id}','on',this.checked?1:0)" aria-label="Activo" style="width:24px;height:24px;margin:auto"></div></div>`}).join('')}</div>`}
/* ===== EFECTOS DE PELEA (Web Animations: salen igual con o sin «Desactivar animaciones») ===== */
const SHK=[{transform:'translate(0,0)'},{transform:'translate(-9px,4px)'},{transform:'translate(8px,-5px)'},{transform:'translate(-5px,3px)'},{transform:'translate(3px,-2px)'},{transform:'none'}];
const CRK='<svg viewBox="0 0 100 140" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><path d="M50 0L44 30L58 52L40 80L56 104L46 140M44 30L22 44M58 52L80 60M40 80L18 98M56 104L78 118" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".92"/></svg>';
const AUR={rar:'#38bdf8',epi:'#a855f7',leg:'#fbbf24'};
function vib(n){try{if((window.VCFG||{}).haptic!==false&&navigator.vibrate)navigator.vibrate(n)}catch(e){}}
function fxl(){let l=document.getElementById('arfxl');if(!l){l=document.createElement('div');l.id='arfxl';l.style.cssText='position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:60';document.body.appendChild(l)}return l}
/* ===== Emotes rápidos durante la pelea ===== */
const EMO=['🔥','😂','👏','😎','😭','🤯'];let emoLast=0,emoSeen=null,emoOpen=0;
/* ===== Muñeco: baila en la pantalla de resultado si ganas (ya no sale durante la pelea) ===== */
function petEl(an,mood,sc){try{const k=pAct(),p=pPets()[k];if(!p)return null;const d=document.createElement('div');d.innerHTML=pHTML(byId(p.c),pStg(+p.x||0),mood||'',p.w||{},false,false);const t=d.firstChild;if(an)t.dataset.an=an;t.style.setProperty('--b',sc||'.5');return t}catch(e){return null}}
function petDance(){try{const t=petEl('dance','',.8);if(!t)return;const w=document.createElement('div');w.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:61;width:150px;height:170px;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;pointer-events:none';w.appendChild(t);document.body.appendChild(w);setTimeout(()=>w.remove(),5200)}catch(e){}}
function emoOff(){const e=document.getElementById('aremo');if(e)e.remove();emoOpen=0}
function emoOn(){if(!M||document.getElementById('aremo'))return;const d=document.createElement('div');d.id='aremo';d.style.cssText='position:fixed;left:10px;bottom:104px;z-index:61;display:flex;align-items:center;gap:6px;background:#0009;border-radius:999px;padding:4px;backdrop-filter:blur(4px)';document.body.appendChild(d);emoPaint()}
function emoPaint(){const d=document.getElementById('aremo');if(!d)return;const b='width:40px;height:40px;border-radius:50%;border:0;background:#ffffff1c;font-size:22px;line-height:1;cursor:pointer;padding:0';d.innerHTML=`<button style="${b}" onclick="arEmoTog()" aria-label="Emotes">${emoOpen?'✕':'😀'}</button>`+(emoOpen?EMO.map(e=>`<button style="${b}" onclick="arEmo('${e}')">${e}</button>`).join(''):'')}
window.arEmoTog=()=>{emoOpen=emoOpen?0:1;emoPaint()};
function emoShow(mine,e){if(!EMO.includes(e))return;try{const host=M&&M.host===me(),id=(mine?host:!host)?'arA':'arB',c=document.getElementById(id);let x=innerWidth/2,y=innerHeight/2;if(c){const q=c.getBoundingClientRect();x=q.left+q.width/2;y=q.top+8}
const d=document.createElement('div');d.textContent=e;d.style.cssText=`position:absolute;left:${x}px;top:${y}px;margin:-24px 0 0 -24px;font-size:44px;opacity:0;filter:drop-shadow(0 3px 6px #0008)`;fxl().appendChild(d);BG.sfx.emo();an(d,[{transform:'translateY(10px) scale(.3)',opacity:0},{transform:'translateY(-14px) scale(1.25)',opacity:1,offset:.25},{transform:'translateY(-30px) scale(1)',opacity:1,offset:.75},{transform:'translateY(-60px) scale(.9)',opacity:0}],{duration:1700}).then(()=>d.remove())}catch(x){}}
window.arEmo=e=>{const now=Date.now();if(now-emoLast<2500||!M)return;emoLast=now;emoOpen=0;emoPaint();emoShow(true,e);
if(M.local){setTimeout(()=>{if(M&&M.local&&document.getElementById('aremo'))emoShow(false,EMO[Math.floor(Math.random()*EMO.length)])},900+Math.random()*900)}
else if(M.code&&M.code!=='local'){try{fm().updateDoc(mref(M.code),{['em.'+me()]:{e,ts:now}}).catch(()=>{})}catch(x){}}};
function emoCheck(){try{if(!M||M.local)return;const r=rival(),x=M.em&&M.em[r];if(emoSeen===null){emoSeen=x?+x.ts||0:0;return}if(x&&+x.ts>emoSeen){emoSeen=+x.ts;if(Date.now()-x.ts<8000)emoShow(false,x.e)}}catch(e){}}
function fxClear(){try{speechSynthesis.cancel()}catch(e){}const l=document.getElementById('arfxl');if(l)l.remove();emoOff()}
const ce=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function parts(x,y,col,n,o={}){const l=fxl();for(let i=0;i<n;i++){const d=document.createElement('i'),sz=(o.s||6)+Math.random()*(o.s||6),ang=Math.random()*Math.PI*2,dist=(o.d||70)+Math.random()*(o.d||70);d.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;border-radius:50%;background:${Array.isArray(col)?col[i%col.length]:col}`;l.appendChild(d);an(d,[{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist+(o.g||0)}px) scale(.2)`,opacity:0}],{duration:(o.t||650)+Math.random()*300,easing:'cubic-bezier(.1,.7,.3,1)'}).then(()=>d.remove())}}
function popTxt(t,x,y,col){const d=document.createElement('b');d.textContent=t;d.style.cssText=`position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);font:400 26px Anton,Impact,sans-serif;color:${col};text-shadow:0 2px 0 #000a,0 0 12px ${col};white-space:nowrap`;fxl().appendChild(d);an(d,[{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:'translate(-50%,-70%) scale(1.35)',opacity:1,offset:.3},{transform:'translate(-50%,-150%) scale(1)',opacity:0}],{duration:900}).then(()=>d.remove())}
function numTw(id,from,to,dur){const t0=performance.now(),stp=t=>{const e=document.getElementById(id);if(!e)return;const k=Math.min(1,(t-t0)/dur);e.textContent=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(stp)};requestAnimationFrame(stp)}
function narr(t,mood){try{const C=window.VCFG||{};if(C.narr===false||!t)return;const l=fxl();let d=document.getElementById('arnr');if(d)d.remove();d=document.createElement('div');d.id='arnr';d.textContent='🎙 '+t;d.style.cssText='position:absolute;left:50%;bottom:15%;transform:translateX(-50%);max-width:88vw;text-align:center;padding:8px 16px;border-radius:12px;background:#000c;color:#fff;font:800 15px system-ui,sans-serif;box-shadow:0 4px 14px #0008;opacity:0';l.appendChild(d);an(d,[{opacity:0,transform:'translateX(-50%) translateY(10px)'},{opacity:1,transform:'translateX(-50%)',offset:.12},{opacity:1,transform:'translateX(-50%)',offset:.85},{opacity:0,transform:'translateX(-50%) translateY(-6px)'}],{duration:Math.max(2600,String(t).length*70)}).then(()=>{if(d.isConnected)d.remove()});return BG.say(t,1,mood)}catch(e){}}
const NK={};
const NPK=(id,a,o)=>{let k=Math.floor(Math.random()*a.length);if(a.length>1&&k===NK[id])k=(k+1)%a.length;NK[id]=k;let t=a[k];for(const q in o)t=t.split('{'+q+'}').join(o[q]);return t};
/* poder usado: lo cuenta con nombre de carta, nombre del poder y cuánto sube/baja */
const NPW=(t,e,o)=>{if(!t||!t.pu||!PWX[t.pu.i])return '';const D=PWX[t.pu.i],n=t.c.n,p=D.n,v=Math.round((+t.pu.v||0)*10)/10,ev=Math.round((+e||0)*10)/10;
if(D.t==='DEB')return NPK('pd',['¡Golpe bajo! ¡{n} suelta {p} y a {o} le quitan {v} de poder!','¡Sabotaje! ¡{n} usa {p} y le baja {v} a {o}!'],{n,p,o,v});
if(ev>0)return NPK('pw',['¡{n} activa {p}! ¡Sube +{e} de poder!','¡Ojo, que {n} saca {p}! ¡+{e} de poder!','¡{n} le mete {p}! ¡Se le sube el flow con +{e}!'],{n,p,e:ev});
return NPK('pn',['¡{n} lleva {p}, pero esta vez no le hace nada!','¡{n} intenta usar {p}, pero no le da efecto!'],{n,p})};
/* presentación de la ronda: quiénes pelean (o qué poder se usa) */
const NIN=(i,R_)=>{const A=R_.a.c.n,B=R_.b.c.n,pw=[NPW(R_.a,R_.ea,B),NPW(R_.b,R_.eb,A)].filter(Boolean).join(' ');
if(pw)return(i===0?'¡Arranca la pelea! ':i===4?'¡Ronda final! ':'¡Ronda '+(i+1)+'! ')+pw;
if(i===0)return NPK('r0',['¡En una esquina, {A}! ¡Y en la otra, {B}! ¡Que ruede el beat!','¡Arranca el show! ¡{A} contra {B}! ¡A rimar con todo!'],{A,B});
if(i===4)return NPK('r4',['¡RONDA FINAL! ¡{A} contra {B}! ¡Todo se decide aquí!','¡La última ronda, señores! ¡{A} frente a {B}! ¡Se acaba el tiempo!'],{A,B});
return NPK('ri',['¡Ronda {r}! ¡{A} contra {B}! ¡Esto se pone bueno!','¡Vamos con la ronda {r}! ¡{A} contra {B}! ¡Que no se mueva nadie!','¡Ronda {r}, señores! ¡{A} frente a {B}! ¡Se siente la tensión!','¡Ahora sí! ¡{A} contra {B}! ¡Ronda {r}, a rimar con todo!'],{A,B,r:i+1})};
/* resultado de la ronda: ganador, perdedor, mejor categoría y cuántas se llevó */
const NRL=(w,l,close,cat,n,t,sc)=>{const o={w,l,c:cat||'el flow',n,t};let L;
if(close)L=NPK('rc',['¡Uf, por un pelito! ¡{w} se la lleva ajustadísimo contra {l}!','¡Qué ronda, señores! ¡Se decidió por detalles y gana {w}! ¡Corazón en la boca!','¡Increíble! ¡Ni un suspiro de diferencia! ¡Punto para {w}!','¡Casi, {l}, casi! ¡Pero {w} la saca en la última barra!'],o);
else if(t>1&&n>=t)L=NPK('rs',['¡BARRIDA TOTAL! ¡{w} se llevó TODAS las categorías! ¡{l} no ganó ni una!','¡Qué paliza, señores! ¡{w} arrasó con las {t} categorías! ¡Pobre {l}!','¡Sin piedad! ¡{w} lo ganó todo y {l} se quedó mirando!'],o);
else{const P=['¡BOOM! ¡{w} se lleva la ronda con {c}! ¡{l} no supo ni qué le pegó!','¡Eso es! ¡{w} manda en {c} y se come a {l}! ¡Qué nivel, señores!','¡Increíble! ¡{w} pasó por encima de {l}! ¡Con {c} lo dejó sin respuesta!','¡Se prende la arena! ¡Punto para {w}, y {l} no lo vio venir!','¡Qué barbaridad, {w}! ¡Con {c} le cerró la boca a {l}!'];if(n*2>t)P.push('¡Madre mía! ¡{w} dominó {n} de {t} categorías! ¡{l} quedó temblando!');L=NPK('rw',P,o)}
return L+(sc?' '+sc:'')};
/* banners especiales: mismas ideas, con nombres y más ánimo */
const NBN=(t,w,l)=>/ÉPICA/.test(t)?NPK('bn1',['¡REMONTADA ÉPICA! ¡No me lo puedo creer! ¡{w} estaba perdido y le dio la vuelta a {l}!','¡Esto es historia, señores! ¡{w} remontó lo imposible contra {l}!'],{w,l}):/PERFECTO/.test(t)?NPK('bn2',['¡VICTORIA PERFECTA! ¡Tres a cero, {w} no dejó escapar ni una ronda! ¡Qué exhibición!','¡Perfecto, perfecto, perfecto! ¡{w} arrasó a {l} sin perder una sola ronda!'],{w,l}):/K\.O\./.test(t)?NPK('bn3',['¡K.O.! ¡Eso sí que dolió! ¡{w} dejó a {l} tirado en el suelo!','¡K.O., señores! ¡{w} no le dio ni una oportunidad a {l}!'],{w,l}):/SENTENCIADO/.test(t)?NPK('bn4',['¡Pelea sentenciada! ¡{w} ya casi la tiene y a {l} no le queda vuelta atrás!','¡Sentenciado! ¡{w} está a un paso de la gloria y {l} contra las cuerdas!'],{w,l}):/REMONTADA/.test(t)?NPK('bn5',['¡Qué remontada! ¡{w} se vuelve a meter en la pelea! ¡Esto está vivo, señores!','¡Ahí viene {w}! ¡Le está dando la vuelta a {l}! ¡Qué emoción!'],{w,l}):NPK('bn6',['¡{w} está en racha! ¡Van {x} seguidas! ¡Nadie lo frena!','¡Imparable! ¡{w} lleva {x} rondas seguidas! ¡Esto está que arde!'],{w,l,x:(String(t).match(/x(\d+)/)||[0,'varias'])[1]});
function bolts(x,y){const l=fxl();for(let k=0;k<3;k++){let cx=x+(Math.random()*140-70);const pts=[[cx,0]],n=7;for(let q=1;q<=n;q++){cx=cx+(x-cx)/(n-q+1)+(q<n?Math.random()*40-20:0);pts.push([cx,y*q/n])}
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('width',innerWidth);sv.setAttribute('height',innerHeight);sv.style.cssText='position:absolute;left:0;top:0;opacity:0;filter:drop-shadow(0 0 8px #fde047)';sv.innerHTML=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#fffbe0" stroke-width="3" stroke-linejoin="round"/>`;l.appendChild(sv);an(sv,[{opacity:0},{opacity:1,offset:.15},{opacity:.2,offset:.4},{opacity:1,offset:.55},{opacity:0}],{duration:420,delay:k*90}).then(()=>sv.remove())}}
function holo(el){const q=el.getBoundingClientRect(),d=document.createElement('div');d.style.cssText=`position:absolute;left:${q.left}px;top:${q.top}px;width:${q.width}px;height:${q.height}px;border-radius:12px;overflow:hidden;opacity:0`;d.innerHTML='<i style="position:absolute;inset:0;width:200%;background:linear-gradient(105deg,transparent 30%,#ff6ec7aa 40%,#7df9ffaa 50%,#fff176aa 60%,transparent 70%);mix-blend-mode:screen"></i>';fxl().appendChild(d);an(d,[{opacity:0},{opacity:1,offset:.1},{opacity:1,offset:.9},{opacity:0}],{duration:1000});an(d.firstChild,[{transform:'translateX(-60%)'},{transform:'translateX(10%)'}],{duration:1000,easing:'ease-in-out'}).then(()=>d.remove())}
function rarFx(el,c){if(!el||!c||(c.r!=='leg'&&c.r!=='epi'))return;try{BG.say(c.n);const[x,y]=ce(el),l=fxl();
an(el,[{transform:'perspective(520px) rotateY(0) rotateX(0)'},{transform:'perspective(520px) rotateY(-14deg) rotateX(7deg)',offset:.45},{transform:'perspective(520px) rotateY(0) rotateX(0)'}],{duration:620,easing:'ease-in-out'});holo(el);
if(c.r==='epi'){BG.sfx.boom();[0,1].forEach(k=>{const d=document.createElement('div');d.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;border:4px solid #c084fc;box-shadow:0 0 18px #a855f7;opacity:0`;l.appendChild(d);an(d,[{transform:'scale(.3)',opacity:.9},{transform:'scale(7)',opacity:0}],{duration:700,delay:k*160,easing:'ease-out'}).then(()=>d.remove())})}
else{BG.sfx.thunder();bolts(x,y);parts(x,y,['#f97316','#ef4444','#fde047'],30,{d:120});const f=document.createElement('div');f.style.cssText='position:absolute;inset:0;background:#fff;opacity:0';l.appendChild(f);an(f,[{opacity:.55},{opacity:0}],{duration:160,delay:120}).then(()=>f.remove())}
}catch(e){}}
function aura(el,c){const col=AUR[c.r];if(!el||!col)return;const[x,y]=ce(el),big=c.r==='leg'?24:c.r==='epi'?17:11;
an(el,[{filter:`drop-shadow(0 0 4px ${col})`},{filter:`drop-shadow(0 0 ${big}px ${col})`}],{duration:c.r==='leg'?700:1100,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
parts(x,y,c.r==='leg'?['#f59e0b','#ef4444','#fde047']:c.r==='epi'?['#a855f7','#e9d5ff','#fff']:['#38bdf8','#e0f2fe'],c.r==='leg'?18:c.r==='epi'?12:7,{d:55,g:c.r==='leg'?-50:0})}
function impact(A_,B_){if(!A_||!B_)return;BG.sfx.clash();const[ax,ay]=ce(A_),[bx,by]=ce(B_),l=fxl(),fl=document.createElement('div');fl.style.cssText='position:absolute;inset:0;background:#fff';l.appendChild(fl);an(fl,[{opacity:0},{opacity:.75,offset:.2},{opacity:0}],{duration:260}).then(()=>fl.remove());parts((ax+bx)/2,(ay+by)/2,['#fde047','#fff','#f97316'],26,{d:90});an($('arf'),SHK,{duration:380});vib([25,30,25])}
async function decisiveFx(){const l=fxl();let v=document.getElementById('arvg');if(v)v.remove();v=document.createElement('div');v.id='arvg';v.style.cssText='position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 35%,#000d 100%);opacity:0';l.appendChild(v);an(v,[{opacity:0},{opacity:1}],{duration:700});BG.hush(1.3);const z=document.querySelector('.vxarvs');if(z)an(z,[{transform:'scale(1)'},{transform:'scale(1.14)'}],{duration:2600,easing:'ease-out'});vib([30,60,30]);await sleep(350);BG.sfx.heart();await sleep(750);BG.sfx.heart();await sleep(500)}
function vgOff(){const v=document.getElementById('arvg');if(v){try{an(v,[{opacity:1},{opacity:0}],{duration:400}).then(()=>v.remove())}catch(e){v.remove()}}}
async function countdown(){const l=fxl();for(const n of['3','2','1']){BG.sfx.tick(n);const d=document.createElement('div');d.textContent=n;d.style.cssText='position:absolute;left:50%;top:45%;font:400 120px Anton,Impact,sans-serif;color:#fff;text-shadow:0 0 30px #f59e0b,0 6px 0 #0008;transform:translate(-50%,-50%)';l.appendChild(d);vib(15);await an(d,[{transform:'translate(-50%,-50%) scale(2.6)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.35},{transform:'translate(-50%,-50%) scale(.9)',opacity:0}],{duration:600});d.remove()}}
async function fxBanner(t,a,b){const d=document.createElement('div');d.textContent=t;d.style.cssText=`position:absolute;left:50%;top:38%;font:400 ${Math.min(38,Math.floor((innerWidth-60)/(t.length*.58)))}px Anton,Impact,sans-serif;letter-spacing:2px;color:#fff;white-space:nowrap;padding:8px 22px;border-radius:14px;background:linear-gradient(135deg,${a},${b});box-shadow:0 0 30px ${a};text-shadow:0 3px 0 #0006;transform:translate(-50%,-50%)`;fxl().appendChild(d);await an(d,[{transform:'translate(-50%,-50%) scale(.2) rotate(-8deg)',opacity:0},{transform:'translate(-50%,-50%) scale(1.25) rotate(2deg)',opacity:1,offset:.25},{transform:'translate(-50%,-50%) scale(1) rotate(0)',opacity:1,offset:.75},{transform:'translate(-50%,-80%) scale(1)',opacity:0}],{duration:1300});d.remove()}
function crowd(n){const l=fxl(),E=['🔥','👏','🙌','🎤','⚡','💥'];for(let i=0;i<n;i++){const d=document.createElement('span');d.textContent=E[Math.floor(Math.random()*E.length)];d.style.cssText=`position:absolute;left:${Math.random()*100}%;bottom:-40px;font-size:${20+Math.random()*18}px`;l.appendChild(d);an(d,[{transform:'translateY(0) rotate(0)',opacity:0},{opacity:1,offset:.15},{transform:`translateY(-${280+Math.random()*320}px) rotate(${Math.random()*50-25}deg)`,opacity:0}],{duration:1500+Math.random()*1200,delay:Math.random()*500,easing:'ease-out'}).then(()=>d.remove())}}
async function strike(W,Lo,dir){if(!W||!Lo)return;setTimeout(()=>{try{const[x,y]=ce(Lo);parts(x,y,['#ef4444','#f97316','#fde047'],22,{d:90});an($('arf'),SHK,{duration:420});Lo.insertAdjacentHTML('beforeend',CRK);an(Lo.lastElementChild,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'scale(1)'}],{duration:260});vib([40,30,60])}catch(x){}},400);
await Promise.all([an(W,[{transform:'translateX(0) scale(1)',filter:'brightness(1)'},{transform:`translateX(${-16*dir}px) scale(.95)`,offset:.22},{transform:`translateX(${58*dir}px) scale(1.22)`,filter:'brightness(1.7) drop-shadow(0 0 22px gold)',offset:.52},{transform:'translateX(0) scale(1.1)',filter:'brightness(1.2) drop-shadow(0 0 14px gold)'}],{duration:760}),an(Lo,[{transform:'translateX(0)'},{transform:'translateX(0)',offset:.5},{transform:`translateX(${22*dir}px) rotate(${8*dir}deg)`,offset:.62},{transform:'translateX(-10px)'},{transform:'translateX(0) scale(.88)',opacity:.45,filter:'grayscale(1)'}],{duration:900})])}
async function pwFx(el,t,e,opp){if(!el||!t.pu||!PWX[t.pu.i])return;const D=PWX[t.pu.i],on=D.t==='DEB'||e>0,[x,y]=ce(el),d=document.createElement('div');
d.style.cssText=`position:absolute;left:${x}px;top:${y-40}px;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:24px;background:linear-gradient(150deg,${D.g[0]},${D.g[1]});display:flex;align-items:center;justify-content:center;box-shadow:0 0 30px ${D.g[0]}`;
d.innerHTML=`<svg viewBox="0 0 64 64" width="62" height="62">${PWI[t.pu.i]()}</svg>`;fxl().appendChild(d);
await an(d,[{transform:'translateY(-120px) scale(.1) rotate(-30deg)',opacity:0},{transform:'translateY(0) scale(1.35) rotate(6deg)',opacity:1,offset:.55},{transform:'scale(1)',opacity:1}],{duration:650,easing:'cubic-bezier(.2,.8,.3,1)'});
parts(x,y-40,[D.g[0],'#fff','#fde047'],14,{d:60});vib(on?[20]:[10]);
const txt=D.t==='DEB'?'−'+(+t.pu.v||0)+' al rival':on?'+'+(Math.round(e*10)/10):'sin efecto';popTxt(txt,x,y-90,on?'#fde047':'#cbd5e1');
if(on)an(el,[{filter:'brightness(1)',transform:'scale(1)'},{filter:'brightness(1.8) drop-shadow(0 0 18px #fbbf24)',transform:'scale(1.08)'},{filter:'none',transform:'none'}],{duration:900});
if(D.t==='DEB'&&opp){an(opp,[{filter:'none'},{filter:'hue-rotate(-40deg) brightness(1.4)',transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(-4px)'},{filter:'none',transform:'none'}],{duration:600});const[ox,oy]=ce(opp);popTxt('−'+(+t.pu.v||0),ox,oy-30,'#f87171')}
await an(d,[{opacity:1},{opacity:0}],{duration:450,delay:350});d.remove()}
function confetti(n){const l=fxl(),C=['#fde047','#f43f5e','#22d3ee','#a3e635','#c084fc','#fb923c'];for(let i=0;i<n;i++){const d=document.createElement('i'),w=6+Math.random()*7;d.style.cssText=`position:absolute;left:${Math.random()*100}%;top:-20px;width:${w}px;height:${w*1.6}px;background:${C[i%6]};border-radius:2px`;l.appendChild(d);an(d,[{transform:'translateY(0) rotate(0)',opacity:1},{transform:`translateY(${innerHeight+40}px) translateX(${Math.random()*160-80}px) rotate(${Math.random()*900}deg)`,opacity:1,offset:.9},{opacity:0}],{duration:2200+Math.random()*1600,delay:Math.random()*700,easing:'cubic-bezier(.3,.1,.6,1)'}).then(()=>d.remove())}}
function coinRain(n){const l=fxl();for(let i=0;i<n;i++){const d=document.createElement('span');d.textContent='🪙';d.style.cssText=`position:absolute;left:${30+Math.random()*40}%;top:-30px;font-size:${20+Math.random()*10}px`;l.appendChild(d);an(d,[{transform:'translateY(0) rotate(0)',opacity:1},{transform:`translateY(${innerHeight*.55}px) rotate(${Math.random()*360}deg)`,opacity:1,offset:.6},{transform:`translateY(${innerHeight*.45}px) translateX(${innerWidth*.3}px) scale(.3)`,opacity:0}],{duration:1800,delay:i*70,easing:'ease-in'}).then(()=>d.remove())}}
function resFx(){const a=A();if(a.scr!=='res'||!a.res)return;const r=a.res,h=document.querySelector('.vxarbig h2');
if(h)an(h,[{transform:'scale(.3)',opacity:0},{transform:'scale(1.35)',opacity:1,offset:.5},{transform:'scale(1)'}],{duration:700,easing:'cubic-bezier(.2,.9,.3,1.3)'});
if(r.won){vib([60,40,60,40,120]);if(!cosFx())confetti(80);cosBn();petDance()}
if(r.ranked)numTw('arcn',r.nc-r.d,r.nc,1100);
if(r.cn&&r.cn.t>0){numTw('arcoin',0,r.cn.t,1000);coinRain(Math.min(24,6+Math.round(r.cn.t/10)));vib([20,30,20])}
setTimeout(fxClear,5000)}
/* ===== MONEDAS POR PARTIDA (editables en el panel de admin) ===== */
const CO0={w:[20,25,32,40,50,62,75,90,105,125],l:[5,6,8,10,12,15,18,22,26,30],f:2,s:10,sm:50,p:25,b:50,c:20};
const coC=()=>({...CO0,...(cfg().co||{})});
function coinCalc(won,ai,perfect,u,mode,bot){if(mode==='amigo'||mode==='torneo')return null;
const C=coC(),sh=shopS(),k=dkey(),day=sh.arc&&sh.arc.k===k?sh.arc:{k,n:0,f:0};
if(day.n>=C.c)return{t:0,l:[],capped:1};
const base=Math.round(+((won?C.w:C.l)[ci(ai)])||0),l=['Base '+base];let t=base,pc=0;
if(won){if(!day.f&&C.f>1){t*=C.f;l.push('Primera del día ×'+C.f)}
let sk=0;for(const h of(u.arh||[])){if(h.m==='amigo'||h.m==='torneo')continue;if(h.w)sk++;else break}
const sp=Math.min(C.sm,sk*C.s);if(sp>0){pc+=sp;l.push('Racha de '+sk+' · +'+sp+'%')}
if(perfect&&C.p>0){pc+=C.p;l.push('5-0 perfecto · +'+C.p+'%')}}
t=Math.round(t*(1+pc/100));if(bot&&C.b<100){t=Math.round(t*C.b/100);l.push('Contra sombra · '+C.b+'%')}
return{t,l,day:{k,n:day.n+1,f:day.f||(won?1:0)}}}
function coinBox(c){if(c.capped)return '<div class="vxrco mu" style="color:#fffb">Llegaste al tope diario de monedas. ¡Mañana vuelves a ganar!</div>';return `<div class="vxrco"><div style="font:400 30px Anton,Impact,sans-serif;color:#fde047">🪙 +<span id="arcoin">${c.t}</span></div><div class="vxrcl">${c.l.map(x=>`<span>${esc(x)}</span>`).join('')}</div></div>`}
window.arCoAd=(k,i,v)=>{const c=cfg();c.co=c.co||{};if(i>=0){c.co[k]=(c.co[k]||CO0[k]).slice();c.co[k][i]=+v}else c.co[k]=+v};
function coAdm(){const C=coC(),inp=(k,i,v)=>`<input class="alq" style="margin:0;min-width:0;width:100%" type="number" step="any" value="${v}" onchange="arCoAd('${k}',${i},this.value)">`,P=[['f','Primera victoria del día (multiplicador)'],['s','Racha: % extra por victoria seguida'],['sm','Racha: % extra máximo'],['p','5-0 perfecto: % extra'],['b','Contra sombra: % de la recompensa'],['c','Tope diario: partidas con pago']];
return `<div class="card" style="padding:14px;margin:10px 0"><b>🪙 Monedas por partida</b><div class="mu" style="margin:4px 0 8px">Se pagan en Competitivo y Clásico. Amigos y torneos no pagan. Se guardan con el botón de abajo.</div><div style="display:grid;grid-template-columns:1fr 70px 70px;gap:6px;align-items:center"><span class="mu">Arena</span><span class="mu">Ganar</span><span class="mu">Perder</span>${cfg().ar.map((a,i)=>`<span style="font-size:12px">${i+1}. ${esc(a.n)}</span>${inp('w',i,C.w[i])}${inp('l',i,C.l[i])}`).join('')}</div><div style="display:grid;grid-template-columns:1fr 80px;gap:6px;align-items:center;margin-top:10px">${P.map(([k,t])=>`<span style="font-size:12px">${t}</span>${inp(k,-1,C[k])}`).join('')}</div></div>`}
ADM_TABS.splice(ADM_TABS.length-1,0,['arenam','🏟️ Modo Arena']);
window.arAd=(k,v,i,f)=>{const c=cfg();if(k==='pts')c.pts[i]=+v;else if(k==='ar')c.ar[i][f]=f==='n'?v:+v;else c[k]=+v};
window.arAdSave=async b=>{b.disabled=true;b.textContent='Guardando…';try{await fm().setDoc(fm().doc(FB.db,'config','arenaModo'),{c:JSON.stringify(cfg()),by:me()});b.textContent='Guardado ✅'}catch(e){b.textContent='Error: '+(e.code||e.message)}b.disabled=false};
function admH(){load();const c=cfg(),n=(l,k,v,x)=>`<label class="mu" style="flex:1;min-width:90px">${l}<input class="alq" type="number" step="any" style="box-sizing:border-box;width:100%" value="${v}" onchange="${x}"></label>`;
return `<div class="card" style="padding:14px;margin:10px 0"><b>🏟️ Modo Arena</b><div class="mu">Puntos de ventaja por característica de la carta</div><div style="display:flex;gap:8px;flex-wrap:wrap">${Object.keys(c.pts).map(k=>n(k,k,c.pts[k],`arAd('pts',this.value,'${k}')`)).join('')}</div><div class="mu" style="margin-top:10px">Tiempos y reglas</div><div style="display:flex;gap:8px;flex-wrap:wrap">${n('Segundos para bloquear','bl',c.bl,"arAd('bl',this.value)")}${n('Segundos para elegir','pk',c.pk,"arAd('pk',this.value)")}${n('Partidas de espera','wait',c.wait,"arAd('wait',this.value)")}${n('Segundos antes de rival sombra','ghost',c.ghost,"arAd('ghost',this.value)")}</div><div class="mu" style="margin-top:6px">El bono capitán, el bono química y el % mínimo de ganar se cambian en la pestaña ⚔️ Arena.</div></div><div class="card" style="padding:14px;margin:10px 0"><b>Las 10 arenas</b>${c.ar.map((a,i)=>`<div style="display:grid;grid-template-columns:1fr 70px 56px 56px;gap:6px;margin-top:8px"><input class="alq" style="margin:0;min-width:0" value="${esc(a.n)}" onchange="arAd('ar',this.value,${i},'n')"><input class="alq" style="margin:0;min-width:0" type="number" value="${a.f}" onchange="arAd('ar',this.value,${i},'f')" aria-label="Copas desde"><input class="alq" style="margin:0;min-width:0" type="number" value="${a.w}" onchange="arAd('ar',this.value,${i},'w')" aria-label="Ganas"><input class="alq" style="margin:0;min-width:0" type="number" value="${a.l}" onchange="arAd('ar',this.value,${i},'l')" aria-label="Pierdes"></div>`).join('')}<div class="mu" style="font-size:11px;margin-top:6px">Nombre · copas desde · ganas · pierdes</div></div>${coAdm()}${pwAdm()}<button class="btn" style="width:100%;position:sticky;bottom:90px" onclick="arAdSave(this)">Guardar Modo Arena</button>`}
{const _a=VIEW.admin;if(_a)VIEW.admin=function(){const w=S.admTab,me_=w==='arenam';if(!isAdmin())return _a.apply(this,arguments);if(me_)S.admTab='cal';let h;try{h=_a.apply(this,arguments)}finally{S.admTab=w}
const tp=document.createElement('template');tp.innerHTML=h;const seg=tp.content.querySelector('.seg');if(!seg)return h;
if(!seg.querySelector("[onclick*=\"'arenam'\"]"))seg.insertAdjacentHTML('beforeend',`<button onclick="admTab('arenam')">🏟️ Modo Arena</button>`);if(!me_)return tp.innerHTML;
seg.querySelectorAll('button').forEach(b=>b.classList.toggle('on',/'arenam'/.test(b.getAttribute('onclick'))));
const kids=[...tp.content.children],i=kids.findIndex(k=>k===seg||k.contains(seg));return kids.slice(0,i+1).map(k=>k.outerHTML).join('')+admT()+admH()}}
setInterval(()=>{try{if(S.me&&FB&&FB.db){if(!ld)load();else{if(cfgOk)migrate();seasonCheck()}}}catch(e){}},4000);
/* para el Modo Historia (historia.js) */
try{window.ARX={own,byId,st,nm,BG}}catch(e){}
})();

/* Arena en PC: controles fijos a la izquierda, cartas a la derecha */
{const s=document.createElement('style');s.textContent=`
@media(min-width:1000px){
#app:has(.vxarw){max-width:1320px!important}
.vxarw:has(>.vxargr){display:grid;grid-template-columns:minmax(340px,420px) minmax(0,1fr);grid-template-rows:repeat(14,auto) 1fr;column-gap:24px;align-items:start;padding-bottom:0}
.vxarw:has(>.vxargr)>*{grid-column:1;min-width:0;max-width:100%}
.vxarw:has(>.vxargr)>button.btn{justify-self:start}
.vxarw:has(>.vxargr)>.vxtop,.vxarw:has(>.vxargr)>.vxwarn{margin:0 0 10px;padding:16px;border-radius:18px;background:var(--bg2);border:1px solid var(--bd)}
.vxarw>.vxargr{grid-column:2;grid-row:1/-1;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;align-content:start;max-height:calc(100vh - 150px);overflow-y:auto;padding:4px 10px 24px 4px;overscroll-behavior:contain}
.vxargr button{transition:transform .15s}.vxargr button:hover{transform:translateY(-4px)}
.vxslots{gap:8px}.vxm{cursor:pointer}
.vxarfx{max-width:1040px;min-height:420px}
.vxarvs{gap:48px;justify-content:center}.vxarc{max-width:230px}
}`;document.head.appendChild(s)}
