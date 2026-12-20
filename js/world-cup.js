
(function(){
/* ===== FMS World Cup: fase de grupos. Una votación = un enfrentamiento entre dos países (1vs1 + 2vs2 + 3vs3, y réplica si queda 3-3) ===== */
const T=[['A','esp','España','ESP','🇪🇸','Chuty*,Gazir,Skone'],['A','pur','Puerto Rico','PUR','🇵🇷','Knnon,RS,Xela'],['A','pan','Panamá','PAN','🇵🇦','Índico,Aldahir,Zoom'],['A','slv','El Salvador','SLV','🇸🇻','Zaki,Odil,Reos'],
['B','arg','Argentina','ARG','🇦🇷','Stuart*,Mecha,Larrix'],['B','per','Perú','PER','🇵🇪','KG,Almendrades,Vijay Kesh'],['B','par','Paraguay','PAR','🇵🇾','Darch,Argón,Drazer'],['B','dom','República Dominicana','DOM','🇩🇴','Éxodo Lirical,Yenky One,Numenosis'],
['C','mex','México','MEX','🇲🇽','Aczino*,Azuky,Jony Beltrán'],['C','ven','Venezuela','VEN','🇻🇪','Chang,Lancer Lirical,Letra'],['C','bol','Bolivia','BOL','🇧🇴','Armamente,Crispa,Vinns'],['C','uru','Uruguay','URU','🇺🇾','Naicen,Harry,Spektro'],
['D','chi','Chile','CHI','🇨🇱','Kaiser*,Teorema,El Menor'],['D','hon','Honduras','HON','🇭🇳','Androide,Norris,Wity'],['D','nic','Nicaragua','NIC','🇳🇮','Pseudocódigo,Blaze,Joss'],['D','crc','Costa Rica','CRC','🇨🇷','SNK,Eros EQ,Kenyari'],
['E','col','Colombia','COL','🇨🇴','Valles-T,Marithea,Fat N'],['E','gua','Guatemala','GUA','🇬🇹','Ghetto,Eight,Juanaalk'],['E','ecu','Ecuador','ECU','🇪🇨','Switch,Punch,Abel'],['E','cub','Cuba','CUB','🇨🇺','Reverse,Big Eme,Jorge Mauro']];
const C={},AL={},GR=['A','B','C','D','E'];
const wn=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
T.forEach(([g,id,n,cd,f,m])=>{C[id]={id,g,n,cd,f,m:m.split(',').map(x=>x.replace('*','')),cap:(m.split(',').find(x=>x.includes('*'))||'').replace('*','')};AL[wn(n)]=id;AL[cd.toLowerCase()]=id});
Object.assign(AL,{rd:'dom',repdominicana:'dom',rdominicana:'dom',salvador:'slv',pr:'pur'});
const wid=s=>AL[wn(s)]||null,info=s=>C[wid(s)]||null;window.WC_C=C;window.wcInfo=info;
const BT=[{n:'1 vs 1',p:1,k:1,f:['Minuto de ida · 40 s por MC','Minuto de vuelta · 40 s por MC','Libre 4x4 · 120 s']},{n:'2 vs 2',p:2,k:2,f:['Rematador · 60 s por MC','Libre 4x4 · 120 s']},{n:'3 vs 3',p:3,k:3,f:['Minuto de ida · 60 s por MC','Minuto de vuelta · 60 s por MC','Deluxe: 2 entradas a capela + 4x4 · 150 s']}];
const RP={n:'Réplica · 3 vs 3',p:2,k:3,f:['Se juega cuando el enfrentamiento acaba 3-3']};
const num=x=>{const n=parseFloat(String(x==null?'':x).replace(',','.'));return isNaN(n)?null:n};
const emp=()=>({w:'',ta:null,tb:null,lu:{a:[],b:[]}});
/* --- cálculo (sirve para tus votos y para el promedio de la comunidad) --- */
function dec(x,y,ax,ay){return x>y?'p':y>x?'q':ax>ay?'p':ay>ax?'q':''}
const side=(w,fl)=>w===''||w==null?'':((w==='a')!==fl?'p':'q');
const syn=w=>{const ta=(w.b||[]).reduce((t,e)=>t+e.ta,0),tb=(w.b||[]).reduce((t,e)=>t+e.tb,0);return {w:ta>tb?'a':tb>ta?'b':'',ta,tb}};
function calc(votes){const seen=new Set(),M={};
 (votes||[]).filter(v=>v&&v.l==='wc'&&v.wc&&!v.free).sort((x,y)=>(x.ts||0)-(y.ts||0)).forEach(v=>{const a=wid(v.a),b=wid(v.b);if(!a||!b||a===b||C[a].g!==C[b].g)return;
  const ps=[a,b].sort(),k=ps.join('|'),uk=(v.uid||'')+'#'+k;if(seen.has(uk))return;seen.add(uk);(M[k]=M[k]||{p:ps[0],q:ps[1],vs:[]}).vs.push({fl:a!==ps[0],w:v.wc});});
 const R={};T.forEach(t=>R[t[1]]={id:t[1],g:t[0],j:0,pts:0,w:0,l:0,ptb:0});const ms=[];
 Object.values(M).forEach(m=>{let P=0,Q=0,bp=0,bq=0;
  const agg=(get)=>{let cp=0,cq=0,sp=0,sq=0,n=0;m.vs.forEach(x=>{const e=get(x.w);if(!e)return;n++;const s=side(e.w,x.fl);if(s==='p')cp++;else if(s==='q')cq++;sp+=x.fl?e.tb:e.ta;sq+=x.fl?e.ta:e.tb});return n?{w:dec(cp,cq,sp/n,sq/n),p:sp/n,q:sq/n}:null};
  [0,1,2].forEach(i=>{const r=agg(w=>w.b&&w.b[i]);if(!r)return;bp+=r.p;bq+=r.q;if(r.w==='p')P+=i+1;else if(r.w==='q')Q+=i+1});
  let kind='e',win='';if(P!==Q){kind='d';win=P>Q?'p':'q'}else{const r=agg(w=>w.r||syn(w));if(r&&r.w){kind='r';win=r.w}}
  const p=R[m.p],q=R[m.q];p.j++;q.j++;p.ptb+=bp;q.ptb+=bq;
  if(!win){p.pts++;q.pts++}else{const W=win==='p'?p:q,Lo=win==='p'?q:p;W.w++;Lo.l++;W.pts+=kind==='d'?3:2;Lo.pts+=kind==='d'?0:1}
  ms.push({g:C[m.p].g,p:m.p,q:m.q,P,Q,kind,win,n:m.vs.length})});
 const tabs={};GR.forEach(g=>tabs[g]=Object.values(R).filter(r=>r.g===g).sort((x,y)=>y.pts-x.pts||y.ptb-x.ptb||y.w-x.w||C[x.id].n.localeCompare(C[y.id].n,'es')));
 return {tabs,ms}}
window.wcCalc=calc;
function wcOut(v){const w=v.wc;if(!w||!w.b)return null;let P=0,Q=0;w.b.forEach((e,i)=>{if(e.w==='a')P+=i+1;else if(e.w==='b')Q+=i+1});
 if(P!==Q)return {w:P>Q?'a':'b',k:'d',P,Q};const r=w.r||syn(w);if(r&&r.w)return {w:r.w,k:'r',P,Q};return {w:null,k:null,P,Q}}
{const _o=outcomeOf;outcomeOf=function(v){if(v&&v.l==='wc'&&v.wc){const o=wcOut(v);if(o)return {w:o.w,k:o.k}}return _o.apply(this,arguments)};
 const _t=outcomeText;outcomeText=function(v,o){if(v&&v.l==='wc'&&v.wc){const x=wcOut(v);if(!x||o.w==null)return 'Empate';const nm=o.w==='a'?v.a:v.b;return o.k==='d'?`Ganador directo: ${nm} (${x.P}–${x.Q} en puntos de batalla)`:`Ganador en réplica: ${nm} (3–3 en puntos de batalla)`}return _t.apply(this,arguments)}}
/* --- tablas con selector de grupo (flecha ‹ › y letras) --- */
S.wcG=S.wcG||{me:'A',com:'A'};
window.wcGo=(c,d)=>{const i=GR.indexOf(S.wcG[c]);S.wcG[c]=GR[(i+d+GR.length)%GR.length];R()};window.wcSet=(c,g)=>{S.wcG[c]=g;R()};
const nf=x=>fmt(Math.round(x*10)/10);
function tablesH(c,votes,l){const g=S.wcG[c]||'A',r=calc(votes),rows=r.tabs[g],[a1,a2]=accentOf(l);const ms=r.ms.filter(m=>m.g===g);
 const sel=`<div class="wcsel"><button onclick="wcGo('${c}',-1)" aria-label="Grupo anterior">‹</button><div class="wcg"><b>Grupo ${g}</b><small>${rows.map(x=>C[x.id].cd).join(' · ')}</small></div><button onclick="wcGo('${c}',1)" aria-label="Grupo siguiente">›</button></div><div class="wcd">${GR.map(x=>`<button class="${x===g?'on':''}" onclick="wcSet('${c}','${x}')">${x}</button>`).join('')}</div>`;
 const tb=`<div class="card" style="padding:12px 8px;overflow-x:auto;--ac:${a1};--ac2:${a2};border-color:color-mix(in srgb,var(--ac) 55%,transparent);background:linear-gradient(160deg,color-mix(in srgb,var(--ac) 18%,var(--cd)),var(--cd) 60%)"><div class="row" style="padding:0 6px 10px">${logo(l,34)}<b style="font-size:15px;color:var(--ac)">${esc(l.n)} · Grupo ${g}</b></div><div class="wct"><div class="h">POS</div><div class="h" style="text-align:left;padding-left:2px">PAÍS</div><div class="h">J</div><div class="h">PTS</div><div class="h">PTB</div><div class="h">VIC</div>${rows.map((x,i)=>{const k=C[x.id],z=x.j?'':' z';return `<div class="f${i<2?' t':''}">${i+1}</div><div class="n"><i>${k.f}</i><span>${esc(k.n)}</span></div><div class="f${z}">${x.j}</div><div class="p">${x.pts}</div><div class="${z.trim()}">${nf(x.ptb)}</div><div class="${z.trim()}">${x.w}</div>`}).join('')}</div></div>`;
 const mh=ms.length?`<div class="card" style="padding:0;margin-top:10px">${ms.map(m=>{const a=C[m.p],b=C[m.q];return `<div class="wcm"><b>${a.f} ${a.cd} ${m.P} – ${m.Q} ${b.cd} ${b.f}</b><span>${m.kind==='d'?'Directa':m.kind==='r'?'Réplica':'Empate'}${m.n>1?' · '+m.n+' votos':''}</span></div>`}).join('')}</div>`:'';
 return sel+tb+mh}
window.wcComH=(votes,l)=>tablesH('com',votes,l);
window.wcMineCard=l=>{const head=`<div class="sec"><span>Mi tabla de la liga</span><span>${S.me?'solo tus votos':'inicia sesión'}</span></div>`;if(!S.lgVotes)return head+'<div class="card mu">Cargando tabla…</div>';return head+tablesH('me',S.lgVotes.filter(v=>v.l==='wc'),l)};
/* --- planilla por casillas: 3 batallas seguidas (1vs1, 2vs2, 3vs3) y réplica si queda 3-3 --- */
const K=[{n:'1 vs 1',p:1,k:1,f:'Minuto de ida (40 s) · Minuto de vuelta (40 s) · Libre 4x4 (120 s)'},{n:'2 vs 2',p:2,k:2,f:'Rematador (60 s por MC) · Libre 4x4 (120 s)'},{n:'3 vs 3',p:3,k:3,f:'Minuto de ida (60 s) · Minuto de vuelta (60 s) · Deluxe: 2 entradas a capela + 4x4 (150 s)'}];
const RPL={n:'Réplica · 3 vs 3',p:2,k:3,f:'Mismo formato del 3 vs 3 · solo decide si el enfrentamiento acaba 3-3'};
const P3=(t)=>[0,1,2].map(i=>({t:t+' '+(i+1),c:6,sl:i}));
const RD=[
 [{n:'Minuto de ida',p:[{t:'Minuto de ida',c:4,sl:0}]},{n:'Minuto de vuelta',p:[{t:'Minuto de vuelta',c:4,sl:0}]},{n:'Libre 4x4',p:[{t:'Libre 4x4',c:6,sl:0}]}],
 [{n:'Rematador',p:[{t:'Rematador',c:6,sl:-1}]},{n:'Libre 4x4',p:[{t:'Libre 4x4',c:6,sl:-1}]}],
 [{n:'Ida',p:[{t:'Ida',c:6,sl:-1}]},{n:'Vuelta',p:[{t:'Vuelta',c:6,sl:-1}]},{n:'Deluxe',p:[{t:'Deluxe',c:10,sl:-1}]}]];
const A10=(...n)=>n.map(k=>({k,max:10}));
const ACTW=[A10('MINUTO IDA','MINUTO VUELTA','LIBRE 4X4'),A10('REMATADOR','LIBRE 4X4'),[...A10('IDA','VUELTA'),{k:'ACAPELLA',max:4},{k:'DELUXE 4X4',max:10}]];
const wcFo=b=>{if(!b)return'1';if(b.wcf)return String(b.wcf);const m=String(b.j||'').match(/Jornada\s*(\d+)/i),n=m?+m[1]:1;const e=CAL.find(x=>x.i==='wc'&&(String(jLabel(x)).match(/Jornada\s*(\d+)/i)||[])[1]===String(n));return e&&e.wcf?String(e.wcf):(n>=2?'2':'1')};window.wcFo=wcFo;
const W2=()=>!!(S.bt&&wcFo(S.bt)==='2');
const actRows=k=>{const f=S.wcf;if(f&&f.al&&f.alk===k)return f.al.map(x=>({k:x,max:/^ACAPELLA/i.test(x)?4:10}));return W2()&&(k===0||k===3)?[{k:'LIBRE 4X4',max:10}]:ACTW[k===3?2:k]};
function wcActApply(k){window.__actOvr=actRows(k).map(x=>x.k);try{fmtRounds('actual',curL())}finally{window.__actOvr=null}}
window.wcFmt=x=>{const f=S.wcf;if(!f||f.res.some(Boolean))return;f.fmt=x==='antigua'?'antigua':'actual';f.hf=x==='actual5'?1:0;R()};
const K2=[{...K[0],f:'Ronda única · Libre 4x4 (120 s en total)'},{...K[1],f:'Rematador: 3 frases + remate (60 s) · Libre 4x4 (120 s)'},{...K[2],f:'Minuto de ida (60 s por selección) · Minuto de vuelta (60 s por selección) · Deluxe: a capela 2 entradas + 4x4 con beat (120 s en total)'}],RPL2={...RPL,f:'Ronda única · Libre 4x4 (120 s en total) · solo decide si el enfrentamiento acaba 3-3'};
const L4=sl=>[{n:'Libre 4x4',p:[{t:'Libre 4x4',c:6,sl}]}];
const kd=k=>W2()?(k===3?RPL2:K2[k]):(k===3?RPL:K[k]),rdOf=k=>W2()&&k===0?L4(0):W2()&&k===3?L4(-1):RD[k===3?2:k].map(r=>({n:r.n,p:r.p.map(x=>({...x}))}));
const wcOn=()=>!!(S.lg==='wc'&&S.bt&&!S.libre&&S.wcf);window.wcOn=wcOn;
/* nombre que sale en cada fila de la planilla: el MC que le toca en ese paso */
window.wcPn=m=>{if(!wcOn()||S.wcf.ph!=='vote')return m?S.bt.b:S.bt.a;const lu=S.wcf.lu[m?'b':'a']||[],rd=S.rounds[S.ri],pt=rd&&rd.p[S.pi],sl=pt?pt.sl:-1;
 if(sl>=0&&lu[sl])return lu[sl];return lu.length?lu.join(' + '):(m?S.bt.b:S.bt.a)};
function initF(){return {fmt:'actual',hf:0,ph:'hub',k:0,res:[],lu:{a:[],b:[]},first:0,tie:{},om:false}}
{const _s=start;start=function(b){const A=b&&info(b.a),B=b&&info(b.b);
 if(S.lg==='wc'&&b&&!b.libre&&!S.duelOn&&A&&B&&A.g===B.g){S.bt=b;S.libre=false;S.temp='2026';S.firstSet=true;S.first=0;S.hf=0;S.dif=null;S.rep=null;S.fmt='antigua';S.rounds=[];S.sc=[];S.ri=0;S.pi=0;S.selB=null;
  const ex=(S.myVotes||[]).find(x=>!x.free&&x.l==='wc'&&bkey(x)===bkey({l:'wc',temp:'2026',a:b.a,b:b.b}));S.editId=ex?ex.id:null;S.wcf=initF();
  if(ex&&ex.wc&&Array.isArray(ex.wc.b)){const w=ex.wc,f=S.wcf,ld=e=>e?{sc:e.sc||null,w:e.w,ta:e.ta,tb:e.tb,lu:{a:(e.lu&&e.lu.a)||[],b:(e.lu&&e.lu.b)||[]},rows:e.rw||[]}:null;
   f.fmt=w.fm==='actual'?'actual':'antigua';f.hf=(w.fm==='actual'&&w.hf)?1:0;f.res=[0,1,2].map(i=>ld(w.b[i]));if(w.r)f.res[3]=ld(w.r);f.om=!!w.om;f.tie={};[0,1,2].forEach(i=>{if(f.res[i])f.tie[i]=f.res[i].w});if(f.res[3])f.tie[3]=f.res[3].w;
   if(f.res.slice(0,3).every(Boolean)){f.ph='hub'}}
  S.v='vote';R();window.scrollTo(0,0);return}
 S.wcf=null;return _s.apply(this,arguments)}}
const sc3=f=>{let P=0,Q=0;[0,1,2].forEach(i=>{const e=f.res[i];if(!e)return;if(e.w==='a')P+=i+1;else if(e.w==='b')Q+=i+1});return {P,Q}};
window.wcMc=(s,n)=>{const f=S.wcf,a=f.lu[s===0?'a':'b'],k=kd(f.k).k,x=a.indexOf(n);if(x>=0)a.splice(x,1);else if(a.length<k)a.push(n);else f.warn=1;R()};
window.wcFirst=i=>{S.wcf.first=i;R()};
window.wcGoVote=()=>{const f=S.wcf,k=kd(f.k).k;if(f.lu.a.length!==k||f.lu.b.length!==k)return;if(f.fmt==='actual'){S.fmt='actual';S.hf=f.hf?1:0;S.rep=null;S.dif=null;wcActApply(f.k);const n=actRows(f.k).length;S.rounds=[ACTR];S.sc=[[Array(n).fill(null),Array(n).fill(null)]];S.selA=null;S.sheet=null}else{S.fmt='antigua';S.hf=0;S.rounds=rdOf(f.k);S.sc=S.rounds.map(rd=>[Array(szOf(rd)).fill(null),Array(szOf(rd)).fill(null)])}S.ri=0;S.pi=0;S.first=f.first;S.firstSet=true;S._sbk=null;S.hideTot=false;f.ph='vote';f.warn=0;R();window.scrollTo(0,0)};
window.wcTie=w=>{const f=S.wcf;f.tie[f.k]=w;R()};
window.wcNext=()=>{const f=S.wcf,k=f.k,e=wcStage(f,k);if(!e.w)return;f.res[k]=e;const pend=[0,1,2].filter(i=>!f.res[i]);if(!pend.length){f.ph='fin'}else{f.k=pend.find(i=>i>k)??pend[0];f.lu={a:[],b:[]};f.ph='lu';f.warn=0}R();window.scrollTo(0,0)};
function wcStage(f,k){const ta=mainTot(0),tb=mainTot(1);return {ta,tb,sc:JSON.stringify(S.sc),w:ta>tb?'a':tb>ta?'b':(f.tie[k]||''),lu:{a:f.lu.a.slice(),b:f.lu.b.slice()},rows:f.fmt==='actual'?ACT.map((x,i)=>({r:x.k,ta:S.sc[0][0][i],tb:S.sc[0][1][i]})):S.rounds.map((r,i)=>({r:r.n,ta:sumR(i,0),tb:sumR(i,1)}))}}
window.wcRep=y=>{const f=S.wcf;if(y){f.k=3;f.lu={a:[],b:[]};f.ph='lu';f.om=false;f.warn=0}else{f.om=true;f.res[3]=null}R();window.scrollTo(0,0)};
window.wcRepEnd=()=>{const f=S.wcf,e=wcStage(f,3);if(!e.w){if(!f.tie[3])return;e.w=f.tie[3]}f.res[3]=e;f.ph='fin';R();window.scrollTo(0,0)};
window.wcBack=()=>{S.wcf=null;go('lg')};
function nxLab(f,k){const p=[0,1,2].filter(i=>i!==k&&!f.res[i]);return p.length?'Guardar '+K[k].n+' y seguir con '+K[p.find(i=>i>k)??p[0]].n:'Guardar '+K[k].n+' y ver el resultado'}
window.wcPick=i=>{const f=S.wcf;f.k=i;f.lu={a:[],b:[]};f.tie[i]='';f.ph='lu';f.warn=0;R();window.scrollTo(0,0)};
window.wcDel=i=>{const f=S.wcf;if(!f||!f.res[i])return;if(!confirm('¿Borrar tu voto del '+K[i].n+'?'))return;f.res[i]=null;f.tie[i]='';f.res[3]=null;f.om=false;R()};
window.wcHub=()=>{const f=S.wcf;f.ph='hub';f.warn=0;R();window.scrollTo(0,0)};
window.wcToFin=()=>{const f=S.wcf;if(![0,1,2].every(i=>f.res[i]))return;f.ph='fin';R();window.scrollTo(0,0)};
function hubH(){const f=S.wcf,b=S.bt,l=curL(),[a1,a2]=accentOf(l),A=info(b.a),B=info(b.b),sc=sc3(f),n=[0,1,2].filter(i=>!f.res[i]).length,started=f.res.some(Boolean);
 const fsel='';
 const cards=[0,1,2].map(i=>{const e=f.res[i],d=K[i];return `<div class="card wcst${e?' ok':''}"><div class="h"><span class="n">${d.n}</span><span class="pp">${d.p} ${d.p===1?'PUNTO':'PUNTOS'}</span></div><div class="d">${e?`<b>${(e.w==='a'?A:B).f} ${(e.w==='a'?A:B).cd} +${d.p}</b> · ${fmt(e.ta)} – ${fmt(e.tb)}<br>${esc(e.lu.a.join(', '))} vs ${esc(e.lu.b.join(', '))}`:'Aún sin votar'}</div><div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1" onclick="wcPick(${i})">${e?'Editar':'Votar'}</button>${e?`<button class="btn s" style="margin:0;flex:1" onclick="wcDel(${i})">Borrar</button>`:''}</div></div>`}).join('');
 return `<div class="lgwrap vw wcv" style="--ac:${a1};--ac2:${a2};--lc:${l.c}"><button class="back" onclick="wcBack()">${ico('back',18)} ${esc(l.n)}</button>
 <div class="card wch"><div class="t"><div class="c"><i>${A.f}</i>${esc(A.n)}</div><div class="s">${sc.P} – ${sc.Q}</div><div class="c"><i>${B.f}</i>${esc(B.n)}</div></div><div class="mu" style="margin-top:8px">${esc(b.j||('Grupo '+A.g))}</div></div>${fsel}${cards}
 <button class="btn" style="margin-top:14px" ${n?'disabled':''} onclick="wcToFin()">${n?'Faltan '+n+(n===1?' enfrentamiento':' enfrentamientos'):'Ver resultado y guardar mi voto'}</button></div>`}
function wcActV(){const f=S.wcf,k=f.k,A=info(S.bt.a),B=info(S.bt.b),d=kd(k),lb=actRows(k).map(x=>x.k);
 if(ACT.map(x=>x.k).join('|')!==lb.join('|'))wcActApply(k);
 if(!S.sc[0]||S.sc[0][0].length!==lb.length)S.sc=[[Array(lb.length).fill(null),Array(lb.length).fill(null)]];
 const c1=S.sc[0][0],c2=S.sc[0][1],full=c1.every(x=>x!=null)&&c2.every(x=>x!=null),ta=sum(c1),tb=sum(c2),tie=full&&ta===tb,w=full?(ta>tb?'a':tb>ta?'b':(f.tie[k]||'')):'';
 const cell=(m,i)=>{const v=S.sc[0][m][i],sl=S.selA&&S.selA.ri===0&&S.selA.m===m&&S.selA.idx===i;return `<button class="cell ${v==null?'empty':'set'}${m?' b':''}${sl?' sel':''}" onclick="pickA(0,${m},${i})">${v==null?'–':fmt(v)}</button>`};
 const rows=ACT.map((x,i)=>`<div class="arow"><span class="alab">${esc(x.k)}</span>${cell(0,i)}${cell(1,i)}</div>`).join('');
 const hd=(X,L,m)=>`<span class="ah" style="color:${m?'var(--ac2)':'var(--ac)'}">${X.f} ${esc(X.cd)}<small style="display:block;font-weight:600;opacity:.8">${esc(L.join(' + '))}</small></span>`;
 const tot=`<div class="arow atot"><span class="alab">TOTAL</span><div class="tot">${S.hideTot?'·':fmt(ta)}</div><div class="tot">${S.hideTot?'·':fmt(tb)}</div></div>`;
 const tieH=tie?`<div class="card" style="text-align:center;margin-top:12px"><div class="mu" style="margin-bottom:8px">Quedó igualado en PTB. ¿Quién ganó esta batalla?</div><div class="seg" style="margin:0"><button class="${f.tie[k]==='a'?'on':''}" onclick="wcTie('a')">${esc(A.n)}</button><button class="${f.tie[k]==='b'?'on':''}" onclick="wcTie('b')">${esc(B.n)}</button></div></div>`:'';
 const nx=k===3?'Ver resultado final':nxLab(f,k);
 return `<div class="pl-card"><div class="pl-head"><div><div class="pl-kicker">${k===3?'Réplica':'Batalla '+(k+1)+' de 3'} · Planilla actual${f.hf?' 0,5':''}</div><div class="pl-title">${d.n}</div></div><span class="tbg">${plQuickH()}<button class="tbtn" onclick="S.hideTot=!S.hideTot;R()">${S.hideTot?'Mostrar totales':'Ocultar totales'}</button></span></div><div class="pl-scroll"><div class="apl"><div class="arow ahead"><span class="alab"></span>${hd(A,f.lu.a,0)}${hd(B,f.lu.b,1)}</div>${rows}${tot}</div></div></div>${kbHint()}${full?'':'<div class="mu" style="text-align:center;margin:10px 0">Completa todas las casillas de cada país para continuar.</div>'}${tieH}<button class="btn" style="margin-top:12px" ${full&&w?'':'disabled'} onclick="wcActNext()">${nx}</button>`}
window.wcActNext=()=>{const f=S.wcf,k=f.k,e=wcStage(f,k);if(!e.w)return;if(k===3)wcRepEnd();else wcNext()};
/* pantalla previa a cada batalla: elegir quién sale (obligatorio) y quién empieza */
function luH(){const f=S.wcf,b=S.bt,l=curL(),[a1,a2]=accentOf(l),A=info(b.a),B=info(b.b),d=kd(f.k),sc=sc3(f),k=d.k;
 const chips=(X,s)=>{const a=f.lu[s===0?'a':'b'];return `<div><small>${X.f} ${esc(X.n.toUpperCase())} · elige ${k}</small>${X.m.map(n=>{const i=a.indexOf(n);return `<button class="ch ${i>=0?'on':''}" onclick="wcMc(${s},'${esc(n).replace(/'/g,"\\'")}')">${i>=0?`<b>${i+1}</b>`:''}${esc(n)}${n===X.cap?' ©':''}</button>`}).join('')}</div>`};
 const ok=f.lu.a.length===k&&f.lu.b.length===k;
 const fsel=0?`<div class="seg" style="margin:0 0 10px"><button class="${f.fmt==='actual'&&!f.hf?'on':''}" onclick="wcFmt('actual')">Planilla actual</button><button class="${f.fmt==='actual'&&f.hf?'on':''}" onclick="wcFmt('actual5')">Planilla actual 0,5</button><button class="${f.fmt==='actual'?'':'on'}" onclick="wcFmt('antigua')">Planilla antigua</button></div>`:'';
 const ns=(a)=>a.join(k===1?'':' + ');
 const st=ok?`<div class="wcok">✅ Ya elegiste a <b>${esc(f.lu.a.join(', '))}</b> y <b>${esc(f.lu.b.join(', '))}</b>. Elige quién empieza y ve a votar.</div>`:`<div class="wcn" style="margin:0 0 10px">Tienes que elegir ${k} MC${k===1?'':'s'} de cada país${k>1?' (el orden en que los toques es el orden en que salen)':''}.${f.warn?' <b style="color:#F59E0B">Ya elegiste el máximo: quita uno para cambiar.</b>':''}</div>`;
 const fi=ok?`<div class="mu" style="font-weight:800;margin:12px 0 6px">¿Quién empieza?</div><div class="seg" style="margin:0"><button class="${f.first===0?'on':''}" onclick="wcFirst(0)">${esc(f.lu.a.length===1?f.lu.a[0]:A.n)}</button><button class="${f.first===1?'on':''}" onclick="wcFirst(1)">${esc(f.lu.b.length===1?f.lu.b[0]:B.n)}</button></div>`:'';
 const steps=[...K,...(f.k===3?[RPL]:[])];
 return `<div class="lgwrap vw wcv" style="--ac:${a1};--ac2:${a2};--lc:${l.c}"><button class="back" onclick="wcBack()">${ico('back',18)} ${esc(l.n)}</button>
 <div class="card wch"><div class="t"><div class="c"><i>${A.f}</i>${esc(A.n)}</div><div class="s">${sc.P} – ${sc.Q}</div><div class="c"><i>${B.f}</i>${esc(B.n)}</div></div><div class="mu" style="margin-top:8px">${esc(b.j||('Grupo '+A.g))}</div><span class="k">${f.k===3?'Réplica':'Batalla '+(f.k+1)+' de 3'} · ${d.n} · ${d.p} ${d.p===1?'punto':'puntos'}</span></div>
 <div class="seg" style="margin:12px 0 0">${[0,1,2].map(i=>`<button class="${f.k===i?'on':''}" onclick="wcPick(${i})">${f.res[i]?'✓ ':''}${K[i].n}</button>`).join('')}</div><div class="card wcb"><div class="bh"><b>${d.n}</b><span class="pp">${d.p} ${d.p===1?'PUNTO':'PUNTOS'}</span></div>${fsel}<div class="ff">${esc(f.fmt==='actual'?actRows(f.k).map(x=>x.k).join(' · '):d.f)}</div>${st}<div class="lu">${chips(A,0)}${chips(B,1)}</div>${fi}</div>
 <button class="btn" style="margin-top:14px" ${ok?'':'disabled'} onclick="wcGoVote()">Ir a votar ${d.n}</button><button class="btn s" onclick="wcHub()">Mis 3 enfrentamientos</button></div>`}
/* resumen de una batalla (lo muestra la planilla al terminar las rondas) */
function wcSum(){const f=S.wcf,k=f.k,A=info(S.bt.a),B=info(S.bt.b),e=wcStage(f,k),d=kd(k),isR=k===3,tie=!e.w&&!f.tie[k];
 const w=e.w||f.tie[k],nm=w==='a'?A.n:w==='b'?B.n:'';
 const rows=e.rows.map(r=>`<span class="n">${esc(r.r)}</span><span class="c">${fmt(r.ta)}</span><span class="c">${fmt(r.tb)}</span>`).join('');
 const prev=sc3({res:f.res.map((x,i)=>i===k?e:x)});
 const acc=isR?'':`<div class="wcn" style="margin:0 0 12px">Acumulado del enfrentamiento: <b>${esc(A.n)} ${prev.P}</b> – <b>${prev.Q} ${esc(B.n)}</b></div>`;
 const next=isR?`<button class="btn" style="margin-top:12px" onclick="wcRepEnd()" ${w?'':'disabled'}>Ver resultado final</button>`:`<button class="btn" style="margin-top:12px" onclick="wcNext()" ${w?'':'disabled'}>${nxLab(f,k)}</button>`;
 return `<div class="win">${tie?'Empate de puntos en esta batalla':'Gana '+esc(nm)+(isR?' la réplica':' · +'+d.p+' '+(d.p===1?'punto':'puntos')+' acumulable'+(d.p===1?'':'s'))}</div>
 <div class="score"><span style="color:var(--ac);font-weight:800">${esc(A.n)}</span><b>${fmt(e.ta)} – ${fmt(e.tb)}</b><span style="color:var(--b2);font-weight:800">${esc(B.n)}</span></div>
 ${tie?`<div class="card" style="text-align:center"><div class="mu" style="margin-bottom:8px">Quedó igualado en PTB. ¿Quién ganó esta batalla?</div><div class="seg" style="margin:0"><button onclick="wcTie('a')">${esc(A.n)}</button><button onclick="wcTie('b')">${esc(B.n)}</button></div></div>`:''}
 ${acc}<div class="card"><div class="tbl"><span></span><span class="h" style="color:var(--ac)">${esc(A.n)}</span><span class="h" style="color:var(--b2)">${esc(B.n)}</span>${rows}<b>Total</b><span class="c">${fmt(e.ta)}</span><span class="c">${fmt(e.tb)}</span></div></div>
 ${next}<button class="btn s" onclick="goR(${S.rounds.length-1})">Volver a las rondas</button>`}
{const _b=bodyV;bodyV=function(){if(!(wcOn()&&S.wcf.ph==='vote'))return _b.apply(this,arguments);const f=S.wcf;if(f.fmt!=='actual'&&S.ri>=S.rounds.length)return wcSum();const lk=f.res.some(Boolean)||hasScores(),on=(a,h)=>f.fmt==='actual'?(a?!!f.hf===h:0):!a,bt=(x,t,a,h)=>`<button class="${on(a,h)?'on':''}" onclick="wcFmt2('${x}')">${t}</button>`;
 return `<div class="seg" style="margin:0 0 10px${lk?';opacity:.55':''}">${bt('actual','Planilla actual',1,false)}${bt('actual5','Planilla actual 0,5',1,true)}${bt('antigua','Planilla antigua',0,false)}</div>`+(f.fmt==='actual'?wcActV():roundV())}}
/* resultado final del enfrentamiento: directa, réplica o decisión por PTB */
const totals=f=>({ta:[0,1,2].reduce((t,i)=>t+f.res[i].ta,0),tb:[0,1,2].reduce((t,i)=>t+f.res[i].tb,0)});
function finH(){const f=S.wcf,b=S.bt,l=curL(),[a1,a2]=accentOf(l),A=info(b.a),B=info(b.b),{P,Q}=sc3(f),T2=totals(f),tie=P===Q;
 let kind,win='';if(!tie){win=P>Q?'a':'b';kind='Victoria directa · 3 puntos para '+(win==='a'?A.n:B.n)+' y 0 para el otro'}
 else if(f.res[3]){win=f.res[3].w;kind='Gana la réplica · 2 puntos para '+(win==='a'?A.n:B.n)+' y 1 para el otro'}
 else if(f.om){win=T2.ta>T2.tb?'a':T2.tb>T2.ta?'b':'';kind=win?'Sin réplica: gana por PTB total ('+(win==='a'?A.n:B.n)+') · 2 puntos y 1 para el otro':'Empate total · 1 punto para cada uno'}
 const bl=[0,1,2].map(i=>wcBC(K[i].n,K[i].p,f.res[i],A,B,f.res[i].rows)).join('')+(f.res[3]?wcBC('Réplica',0,f.res[3],A,B,f.res[3].rows):'');
 const rep=tie&&!f.res[3]&&!f.om?`<div class="card" style="text-align:center;margin-top:12px"><div style="font-weight:900;font-size:18px">Empate 3-3</div><div class="mu" style="margin:6px 0 12px">¿Fue a réplica? Si no la votas, gana quien hizo más PTB en total (2 puntos para él y 1 para el otro).</div><div class="row" style="gap:8px"><button class="btn" style="margin:0;flex:1" onclick="wcRep(true)">Votar réplica</button><button class="btn s" style="margin:0;flex:1" onclick="wcRep(false)">No votarla</button></div></div>`:'';
 const can=!(tie&&!f.res[3]&&!f.om);
 return `<div class="lgwrap vw wcv" style="--ac:${a1};--ac2:${a2};--lc:${l.c}"><button class="back" onclick="wcBack()">${ico('back',18)} ${esc(l.n)}</button>
 <div class="card wch"><div class="t"><div class="c"><i>${A.f}</i>${esc(A.n)}</div><div class="s">${P} – ${Q}</div><div class="c"><i>${B.f}</i>${esc(B.n)}</div></div>${win?`<span class="k">🏆 ${esc((win==='a'?A:B).n)}</span>`:''}<div class="mu" style="margin-top:10px">${kind||'Falta decidir la réplica'}</div></div>
 <div class="fbl">${bl}</div>
 <div class="wcn" style="margin:10px 0 0">PTB del enfrentamiento: ${esc(A.n)} ${fmt(T2.ta)} – ${fmt(T2.tb)} ${esc(B.n)}</div>${rep}
 <button class="btn" style="margin-top:14px" ${can?'':'disabled'} onclick="wcSave()">Guardar mi voto</button><button class="btn s" onclick="wcHub()">Volver a mis 3 enfrentamientos</button></div>`}
{const _v=VIEW.vote;VIEW.vote=function(){if(wcOn()){const p=S.wcf.ph;if(p==='hub')return hubH();if(p==='lu')return luH();if(p==='fin')return finH()}return _v.apply(this,arguments)}}
window.wcSave=async()=>{const f=S.wcf,b=S.bt;if(!f||f.ph!=='fin')return;const {P,Q}=sc3(f);if(P===Q&&!f.res[3]&&!f.om)return;const T2=totals(f);
 const cl=e=>({sc:e.sc||null,w:e.w,ta:e.ta,tb:e.tb,lu:e.lu,rw:f.fmt==='actual'?e.rows:null});
 const v={l:'wc',a:b.a,b:b.b,ta:T2.ta,tb:T2.tb,rows:[0,1,2].map(i=>({r:K[i].n,ta:f.res[i].ta,tb:f.res[i].tb,rep:false})),date:today(),free:false,j:b.j||'',y:b.y||null,rep:f.res[3]?'voted':'none',fmt:'antigua',temp:'2026',first:0,dif:null,sc:[],wc:{fm:f.fmt==='actual'?'actual':'antigua',hf:(f.fmt==='actual'&&f.hf)?1:0,b:[0,1,2].map(i=>cl(f.res[i])),r:f.res[3]?cl(f.res[3]):null,om:!!f.om}};
 if(f.res[3]){v.ra=f.res[3].ta;v.rb=f.res[3].tb}
 if(!S.me){S.pend=v;return openAuth('create')}await pushVote(v);try{wcClr(b)}catch(e){}if(S.v==='res')S.wcf=null};
/* --- cambiar de planilla ya dentro de la votación --- */
window.wcFmt2=x=>{const f=S.wcf;if(!f||f.ph!=='vote'||f.res.some(Boolean)||hasScores())return;const nf=x==='antigua'?'antigua':'actual',nh=x==='actual5'?1:0;if(f.fmt===nf&&(f.hf?1:0)===nh)return;f.fmt=nf;f.hf=nh;wcGoVote()};
/* --- editar un voto ya guardado: abre la planilla con tus puntajes --- */
{const _wp=window.wcPick;window.wcPick=i=>{const f=S.wcf,e=f&&f.res[i];if(f)f.al=null;if(!e||!e.lu||e.lu.a.length!==kd(i).k||e.lu.b.length!==kd(i).k)return _wp(i);
 if(f.fmt==='actual'){const lb=(e.rows||[]).map(x=>x.r);if(lb.length&&lb.join('|')!==actRows(i).map(x=>x.k).join('|')){f.al=lb;f.alk=i}}
 f.k=i;f.lu={a:e.lu.a.slice(),b:e.lu.b.slice()};f.tie[i]=e.w;window.wcGoVote();
 try{if(f.fmt==='actual'){const r=e.rows||[];if(r.length===S.sc[0][0].length)r.forEach((x,j)=>{S.sc[0][0][j]=x.ta;S.sc[0][1][j]=x.tb})}
  else if(e.sc){const sc=JSON.parse(e.sc);if(sc.length===S.sc.length&&sc.every((rd,j)=>rd[0].length===S.sc[j][0].length)){S.sc=sc;S.ri=S.rounds.length}}}catch(_){}
 R();window.scrollTo(0,0)}}
/* --- borrador automático: si sales de la votación sin guardar, al volver sigue donde la dejaste (1 hora) --- */
const WDK=()=>'vfms_wd_'+(S.me?S.me.uid:'anon'),wdKey=b=>bkey({l:'wc',temp:'2026',a:b.a,b:b.b});
const wdMap=()=>{try{return JSON.parse(localStorage.getItem(WDK())||'{}')||{}}catch(e){return{}}};
function wdPut(m){const n=Date.now();Object.keys(m).forEach(x=>{if(n-m[x].ts>36e5)delete m[x]});try{localStorage.setItem(WDK(),JSON.stringify(m))}catch(e){}}
function wcStash(){const f=S.wcf,b=S.bt;if(!f||!b||S.lg!=='wc'||S.libre)return;const m=wdMap(),k=wdKey(b),vt=f.ph==='vote';
 if((vt&&hasScores())||(f.ph==='lu'&&(f.lu.a.length||f.lu.b.length))||f.res.some(Boolean))m[k]={ts:Date.now(),f:{fmt:f.fmt,hf:f.hf,ph:f.ph,k:f.k,res:f.res,lu:f.lu,first:f.first,tie:f.tie,om:f.om},sc:vt?JSON.stringify(S.sc):null,ri:S.ri,pi:S.pi};else delete m[k];wdPut(m)}
function wcClr(b){const m=wdMap();delete m[wdKey(b)];wdPut(m)}
function wcRest(b){const d=wdMap()[wdKey(b)],f=S.wcf;if(!d||!d.f||!f||Date.now()-d.ts>36e5)return;
 Object.assign(f,{fmt:d.f.fmt,hf:d.f.hf,ph:d.f.ph,k:d.f.k,res:d.f.res||[],lu:d.f.lu||{a:[],b:[]},first:d.f.first||0,tie:d.f.tie||{},om:!!d.f.om});
 if(f.ph==='vote'){const kk=kd(f.k).k;if(!d.sc||f.lu.a.length!==kk||f.lu.b.length!==kk){f.ph='lu'}else{window.wcGoVote();try{const sc=JSON.parse(d.sc),ok=f.fmt==='actual'?sc[0]&&sc[0][0].length===S.sc[0][0].length:sc.length===S.sc.length&&sc.every((rd,j)=>rd[0].length===S.sc[j][0].length);if(ok){S.sc=sc;S.ri=Math.min(d.ri|0,S.rounds.length);S.pi=d.pi|0}}catch(_){}}}
 R()}
{const _st=start;start=function(b){try{if(S.wcf&&S.v==='vote')wcStash()}catch(e){}const r=_st.apply(this,arguments);try{if(S.wcf&&b&&S.lg==='wc'&&!b.libre)wcRest(b)}catch(e){}return r}}
{const _g=go;go=function(){try{if(S.v==='vote'&&S.wcf)wcStash()}catch(e){}return _g.apply(this,arguments)}}
{const _wb=window.wcBack;window.wcBack=()=>{try{wcStash()}catch(e){}return _wb()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)try{if(S.v==='vote'&&S.wcf)wcStash()}catch(e){}});window.addEventListener('pagehide',()=>{try{if(S.v==='vote'&&S.wcf)wcStash()}catch(e){}});
})();
