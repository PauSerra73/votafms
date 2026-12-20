
/* ===== World Cup: sustituciones SOLO en la Jornada 3 ===== */
(function(){
 const SUB={yenkyone:'Adonys',skone:'Force',punch:'Frank',abel:'Giorgio MasPlatino'};
 const key=s=>String(s||'').toLowerCase().replace(/[^a-z]/g,'');
 const sw=n=>SUB[key(n)]||n;
 const j3=s=>/Jornada\s*3(?!\d)/i.test(String(s||''));
 const base={};
 const roster=on=>Object.values(window.WC_C||{}).forEach(c=>{base[c.id]=base[c.id]||c.m;c.m=on?base[c.id].map(sw):base[c.id]});
 const fixE=e=>{if(e&&e.lu)['a','b'].forEach(s=>{if(e.lu[s])e.lu[s]=e.lu[s].map(sw)})};
 const fixV=v=>{if(v&&v.l==='wc'&&v.wc&&j3(v.j)){(v.wc.b||[]).forEach(fixE);fixE(v.wc.r)}};
 const fixF=()=>{if(S.wcf&&S.bt&&j3(S.bt.j)){(S.wcf.res||[]).forEach(fixE);fixE(S.wcf)}};
 {const _s=start;start=function(b){(S.myVotes||[]).forEach(fixV);const r=_s.apply(this,arguments);if(S.wcf&&b&&j3(b.j)){fixF();R()}return r}}
 {const _v=VIEW.vote;VIEW.vote=function(){if(S.wcf){roster(!!(S.bt&&j3(S.bt.j)));fixF()}return _v.apply(this,arguments)}}
 {const _d=VIEW.vd;VIEW.vd=function(){fixV(S.viewList&&S.viewList[S.vi]);return _d.apply(this,arguments)}}
})();

/* ===== World Cup: Formato Gran Final ===== */
(function(){
 const BASE={};Object.values(window.WC_C||{}).forEach(c=>BASE[c.id]=(c.m||[]).map(n=>String(n).replace('*','')));
 const FS=['1 vs 1 · 100 s','2 vs 2 · 140 s','3 vs 3 · 180 s','3 vs 3 · 180 s','2 vs 2 · 140 s'],FF=['1 vs 1 · Ida y vuelta 40 s + Libre 4x4 120 s','2 vs 2 · Rematador 60 s + Vuelta 60 s + Libre 4x4 120 s','3 vs 3 · Objetos 120 s + Ida y vuelta 60 s + Deluxe'];
 const PH={oct:'Octavos',cua:'Cuartos',sem:'Semis',fin:'Final'};
 const lines=(v,d)=>{const l=String(v||'').split('\n').map(x=>x.trim()).filter(Boolean);return l.length?l:d};
 {const _b=batOf;batOf=function(e,p){const r=_b.apply(this,arguments);if(e&&e.i==='wc'&&e.wcf==='gf'&&r){const i=(e.b||[]).indexOf(p);r.gf={ph:i<8?'oct':i<12?'cua':i<14?'sem':'fin',s:lines(e.gfs,FS),f:lines(e.gff,FF),m:e.gfm||'sum'}}return r}}
 const find=b=>{for(const e of CAL){if(e.i!=='wc'||e.wcf!=='gf')continue;for(const p of e.b||[]){const r=batOf(e,p);if(r.a===b.a&&r.b===b.b&&r.j===b.j)return r}}return null};
 {const _s=start;start=function(b){const g=b&&(b.gf?b:find(b));if(g)return open(g);return _s.apply(this,arguments)}}
 let M=null;
 const key=()=>(M.b.a+'_'+M.b.b+'_'+(M.b.y||'')+'_'+M.ph).replace(/[^\w]/g,'');
 async function open(b){if(!S.me){achFail('Inicia sesión para votar.');return}if(!wcInfo(b.a)||!wcInfo(b.b)){achFail('Escribe el cruce con nombres de países, ej.: España vs México');return}M={b,ph:b.gf.ph,log:[],sel:{},pts:[[],[]],rep:null};draw();load()}
 async function load(){const k=key();try{const d=await FB.fm.getDoc(FB.fm.doc(FB.db,'users',S.me.uid));const v=((d.data()||{}).gf||{})[k];if(M&&key()===k&&v){const x=JSON.parse(v);Object.assign(M,{log:x.log,pts:x.pts,rep:x.rep});draw()}}catch(e){console.error(e)}}
 function state(){const A=wcInfo(M.b.a),B=wcInfo(M.b.b),C=[A,B],r=BASE[A.id]||[],t=BASE[B.id]||[],m=[r,t],s={C,m,out:[[],[]],sc:[0,0],win:null};
  if(M.ph==='oct'||M.ph==='cua'){M.log.forEach(([w,n])=>{s.out[1-w].push(n);s.sc[w]++});[0,1].forEach(i=>{if(s.sc[i]>=3)s.win=i})}
  else if(M.ph==='sem'){M.log.forEach(w=>s.sc[w]++);[0,1].forEach(i=>{if(s.sc[i]>=3)s.win=i})}
  else{const p=M.pts,full=[0,1,2].every(i=>p[0][i]!=null&&p[1][i]!=null);
   if(full){const t2=[0,1].map(j=>p[j].reduce((a,b)=>a+b,0)),two=[0,1].map(j=>p[j].filter((v,i)=>v>p[1-j][i]).length),c=M.b.gf.m==='2de3'?two:t2;s.sc=c;s.win=c[0]>c[1]?0:c[1]>c[0]?1:M.rep;s.tie=c[0]===c[1]}}
  return s}
 window.gfX=()=>{const o=document.getElementById('gfov');if(o)o.remove();M=null};
 window.gfPh=p=>{Object.assign(M,{ph:p,log:[],sel:{},pts:[[],[]],rep:null});draw();load()};
 window.gfSel=(j,n)=>{M.sel[j]=state().m[j][n];draw()};
 window.gfWin=w=>{if(M.ph==='oct'){const l=M.sel[1-w];if(!M.sel[0]||!M.sel[1])return achFail('Elige un MC de cada país.');M.log.push([w,l]);delete M.sel[1-w]}else M.log.push(w);draw()};
 window.gfW=w=>{M.sel.w=w;draw()};
 window.gfOut=(j,n)=>{M.log.push([1-j,state().m[j][n]]);delete M.sel.w;draw()};
 window.gfUndo=()=>{M.log.pop();M.sel={};draw()};
 window.gfPt=(j,i,v)=>{const x=parseFloat(String(v).replace(',','.'));M.pts[j][i]=isNaN(x)?null:x;M.rep=null;draw()};
 window.gfRep=w=>{M.rep=w;draw()};
 window.gfSave=async()=>{const s=state();if(s.win==null)return;try{await FB.fm.updateDoc(FB.fm.doc(FB.db,'users',S.me.uid),{['gf.'+key()]:JSON.stringify({log:M.log,pts:M.pts,rep:M.rep,win:s.C[s.win].id})});achFail('Voto guardado ✅');gfX()}catch(e){console.error(e);achFail('No se pudo guardar.')}};
 function draw(){let o=document.getElementById('gfov');if(!o){o=document.createElement('div');o.id='gfov';o.style.cssText='position:fixed;inset:0;z-index:9000;overflow:auto;background:var(--bg,#0b0b14);padding:calc(env(safe-area-inset-top,0px) + 14px) 14px 40px';document.body.appendChild(o)}
  const s=state(),N=s.C.map(c=>esc(c.n||c.id)),el=M.ph==='oct'||M.ph==='cua';
  const btn=(t,f,on,dis)=>`<button class="btn s" style="flex:1;width:auto${on?';outline:2px solid var(--ac)':''}${dis?';opacity:.35':''}" ${dis?'disabled':`onclick="${f}"`}>${t}</button>`,row=h=>`<div style="display:flex;gap:8px;margin:8px 0">${h}</div>`;
  let h=row(btn('✕','gfX()'))+row(Object.keys(PH).map(p=>btn(PH[p],`gfPh('${p}')`,p===M.ph)).join(''))+`<h2 style="text-align:center">${N[0]} ${s.sc[0]} - ${s.sc[1]} ${N[1]}</h2>`;
  if(el){const q=M.ph==='cua',w=M.sel.w,left=j=>3-s.out[j].length;
   if(s.win==null)h+=`<div style="text-align:center;font-weight:800">${q?'Ronda':'Batalla'} ${M.log.length+1} · ${q?left(0)+' vs '+left(1):'1 vs 1'} · 120 s</div>`;
   [0,1].forEach(j=>h+=`<div class="mu">${N[j]}</div>`+row(s.m[j].map((n,k)=>{const dead=s.out[j].includes(n);return btn(esc(n),M.ph==='oct'?`gfSel(${j},${k})`:`gfOut(${j},${k})`,M.sel[j]===n&&!dead,dead||s.win!=null||(q&&w!==1-j))}).join('')));
   if(q&&s.win==null)h+=row(btn('Gana '+N[0],'gfW(0)',w===0)+btn('Gana '+N[1],'gfW(1)',w===1))+`<div class="mu">${w==null?'Marca quién gana la ronda':'Toca al MC que '+N[w]+' elimina'}</div>`;
   if(M.ph==='oct'&&s.win==null)h+=row(btn('Gana '+esc(M.sel[0]||N[0]),'gfWin(0)')+btn('Gana '+esc(M.sel[1]||N[1]),'gfWin(1)'))}
  else if(M.ph==='sem'){M.b.gf.s.slice(0,Math.min(M.log.length+1,5)).forEach((t,i)=>{if(i<M.log.length||s.win==null)h+=`<div class="mu">${esc(t)}</div>`+row([0,1].map(j=>btn(N[j],`gfWin(${j})`,M.log[i]===j,i!==M.log.length)).join(''))})}
  else{M.b.gf.f.slice(0,3).forEach((t,i)=>h+=`<div class="mu">${esc(t)}</div>`+row([0,1].map(j=>`<input class="alq" type="number" step="0.5" inputmode="decimal" placeholder="${N[j]}" value="${M.pts[j][i]??''}" onchange="gfPt(${j},${i},this.value)">`).join('')));
   if(s.tie)h+='<div class="mu">Empate · Réplica 4x4 160 s</div>'+row([0,1].map(j=>btn(N[j],`gfRep(${j})`,M.rep===j)).join(''))}
  if(M.log.length)h+=row(btn('↩ Deshacer','gfUndo()'));
  if(s.win!=null)h+=`<h2 style="text-align:center">Pasa ${N[s.win]}</h2><button class="btn" style="width:100%" onclick="gfSave()">Guardar voto</button>`.replace('Pasa',M.ph==='fin'?'Campeón':'Pasa');
  o.innerHTML=h}
 {const _a=VIEW.admin;if(_a)VIEW.admin=function(){return _a.apply(this,arguments).replace(/(<select onchange="ceSet\((\d+),'wcf'[\s\S]*?)<\/select>/g,(m,head,i)=>{const e=CAL[+i]||{},on=e.wcf==='gf',ta=(f,d,l)=>`<div class="mu">${l}</div><textarea class="alq" rows="${d.length}" onchange="ceSet(${i},'${f}',this.value)">${esc(lines(e[f],d).join('\n'))}</textarea>`;
  return head+`<option value="gf"${on?' selected':''}>Formato Gran Final</option></select>`+(on?`<div class="mu">Cruces en orden: 8 de octavos, 4 de cuartos, 2 de semis y la final.</div>`+ta('gfs',FS,'Batallas de semis')+ta('gff',FF,'Duelos de la final')+`<select class="alq" onchange="ceSet(${i},'gfm',this.value)"><option value="sum">Final: suma de puntos</option><option value="2de3"${e.gfm==='2de3'?' selected':''}>Final: gana 2 de 3</option></select>`:'')})}}
})();

/* ===== Historial de monedas ===== */

