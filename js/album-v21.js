/* ===== 0.21.0 · Álbum: más cómodo, logros, Mi XI y sobres de varios tipos =====
   - Botón que rota Todos / Tengo / Faltan.
   - «Álbum de…»: ver el álbum de otro usuario (solo lectura).
   - Logros del álbum (se calculan con lo que tienes; no se guardan).
   - Cajón Desastre: tu liga ideal de 10 cartas, exportable como imagen (shop.xi).
   - Sobres: élite (3 cartas, 1 épica o mejor), de país (3 cartas de un país, 1 rara o mejor) y dorado (1 legendaria o histórica).
     Todos los precios son múltiplos del precio del sobre (ALB_P), así que la venta de repetidas nunca los hace rentables. */
(function(){
 if(typeof albumV!=='function'||typeof ALB==='undefined')return;
 const _albumV=albumV;
 const MODES=[['todos','Todos'],['tengo','Tengo'],['faltan','Faltan']];
 const albNorm=a=>{const r={};if(!a||typeof a!=='object')return r;Object.keys(a).forEach(k=>{const id=ALB.some(c=>c.id===k)?k:ALB_OLD[k.replace('es17_walls','es17_bta')];if(id)r[id]=(r[id]||0)+(+a[k]||0)});return r};
 const cur=()=>S.alView?S.alView.own:albOwn();
 window.albCur=cur;

 /* ---------- Tipos de sobre ---------- */
 const PK={
  elite:{n:'Sobre élite',m:3.6,cards:3,min:4,txt:'3 cartas · una épica o mejor garantizada'},
  pais:{n:'Sobre de país',m:2.4,cards:3,min:2,pais:1,txt:'3 cartas de un país a tu elección · una rara o mejor'},
  dorado:{n:'Sobre dorado',m:4.9,cards:1,min:5,only:5,txt:'1 carta legendaria o histórica'}};
 window.ALB_PK=PK;
 const pkCost=k=>Math.max(1,Math.round(ALB_P*PK[k].m));
 window.albPkCost=pkCost;
 const W=c=>c.r==='his'?.5:c.r==='leg'?1:c.r==='epi'?2:c.r==='esp'?3:c.r==='rar'?4:8;
 const pickFrom=pool=>{const t=pool.reduce((s,c)=>s+W(c),0);let k=Math.random()*t;for(const c of pool){if((k-=W(c))<0)return c}return pool[0]};
 const paisesPk=()=>{const m={};ALBP.forEach(c=>m[c.p]=(m[c.p]||0)+1);return Object.keys(m).filter(p=>m[p]>=6).sort((a,b)=>m[b]-m[a]).map(p=>[p,m[p]])};
 function rollPk(k,pais){const d=PK[k];let pool=ALBP;if(d.pais)pool=ALBP.filter(c=>c.p===pais);if(!pool.length)return [];
  const base=d.only?pool.filter(c=>ALB_ST[c.r]>=d.only):pool,out=[];
  for(let i=0;i<d.cards;i++)out.push(pickFrom(base.length?base:pool));
  if(d.min&&!out.some(c=>ALB_ST[c.r]>=d.min)){const hp=pool.filter(c=>ALB_ST[c.r]>=d.min);if(hp.length)out[Math.floor(Math.random()*out.length)]=pickFrom(hp)}
  return out}
 window.albRollPk=rollPk;
 window.albBuyPk=async(k,pais)=>{if(!S.me||S.albBusy||S.alView)return;const d=PK[k];if(!d)return;if(d.pais&&!paisesPk().some(x=>x[0]===pais))return;
  const cost=pkCost(k),bal=coinBal();if(bal<cost){try{achFail('Te faltan '+(cost-bal)+' monedas.')}catch(e){}return}
  const s=shopS(),al={...albOwn()},list=rollPk(k,pais);if(!list.length)return;
  const got=list.map(c=>{const had=al[c.id]||0;al[c.id]=had+1;return {c,nw:had===0}});
  S.albBusy=true;const ok=await shopSave({...s,alb:al,spent:(s.spent||0)+cost},'No se pudo abrir el sobre.');S.albBusy=false;
  if(ok){S.alPKo=false;try{coinCount(bal,coinBal())}catch(e){}albReveal10(got,al,['Carta','cartas'])}};
 window.albPkOpen=()=>{S.alPKo=!S.alPKo;R()};
 /* sobres: cuadrícula de 4 al estilo de Le Porré (dibujo del sobre con su nº de cartas, nombre, «⋯» con la info y botón con el precio) */
 const PKT=[['x10','10','b','Pack de 10','10 cartas al azar · una épica o mejor garantizada'],['elite','3','e','Sobre élite',PK.elite.txt],['dorado','1','t','Sobre dorado',PK.dorado.txt],['pais','3','p','Sobre de país',PK.pais.txt]];
 window.pkInfo=b=>{const t=b.closest('.pkt'),i=t.querySelector('.pkinfo'),was=!i.hidden;document.querySelectorAll('.pkinfo').forEach(x=>{x.hidden=true;x.closest('.pkt').classList.remove('op')});if(!was){i.hidden=false;t.classList.add('op')}};
 document.addEventListener('click',e=>{if(!e.target.closest('.pkinfo,.pki'))document.querySelectorAll('.pkinfo').forEach(x=>{x.hidden=true;x.closest('.pkt').classList.remove('op')})},true);
 function packsH(){const bal=coinBal(),pc=pkCost('pais');
  const tile=([k,n,cl,nm,tx])=>{const c=k==='x10'?ALB_P10:pkCost(k),ok=bal>=c,on=k==='x10'?'albBuyN(10)':k==='pais'?'albPkOpen()':`albBuyPk('${k}')`;
   return `<div class="pkt"><button class="pki" onclick="pkInfo(this)" aria-label="Información de ${nm}">⋯</button><div class="pkimg ${cl}">${n}</div><h3>${nm}</h3><div class="pkinfo" hidden><p>${tx}</p></div><button class="openb${ok?'':' no'}${k==='pais'&&S.alPKo?' on':''}" ${ok?`onclick="${on}"`:'disabled'}><i class="coin"></i> ${c}</button></div>`};
  return `<div class="pkgrid">${PKT.map(tile).join('')}</div>${S.alPKo?`<div class="alpaises">${paisesPk().map(([p,n])=>`<button class="${bal>=pc?'':'no'}" ${bal>=pc?`onclick="albBuyPk('pais','${esc(p).replace(/'/g,"\\'")}')"`:'disabled'}>${albFlag(p)} ${esc(p)} <small style="opacity:.6">${n}</small></button>`).join('')}</div>`:''}`}
 window.albTile=packsH;

 /* ---------- Rejilla (con modo Todos/Tengo/Faltan y álbum ajeno) ---------- */
 const mode=()=>MODES.some(m=>m[0]===S.alM)?S.alM:'todos';
 window.albCyc=()=>{const i=MODES.findIndex(m=>m[0]===mode());S.alM=MODES[(i+1)%MODES.length][0];R()};
 const ovr=c=>{try{return window.cardOvr?cardOvr(c):0}catch(e){return 0}},byMed=(a,b)=>(ovr(b)-ovr(a))||albByName(a,b),SORTS={az:['A-Z',albByName],med:['Media',byMed],pais:['País',(a,b)=>(PO(a.p)-PO(b.p))||byMed(a,b)],rar:['Rareza',(a,b)=>(rank(b)-rank(a))||byMed(a,b)]},PO=p=>{const k=Object.keys(ALB_PAIS),i=k.indexOf(p);return i<0?99:(p==='Internacional'?98:i)},sortM=()=>SORTS[S.alO]?S.alO:'az',colsN=()=>{let v=+S.alC;if(!v){try{v=+localStorage.getItem('vfms_alc')}catch(e){}}return [2,3,5].includes(v)?v:3};
 window.albSort=k=>{S.alO=k;R()};window.albCols=n=>{S.alC=n;try{localStorage.setItem('vfms_alc',n)}catch(e){}R()};
 window.albGrid=function(){const own=cur(),f=S.alF||'all',q=(S.alQ||'').trim().toLowerCase(),md=mode(),mine=!S.alView;
  const l=ALB.filter(c=>f==='all'||c.p===f).filter(c=>!q||(own[c.id]&&c.n.toLowerCase().includes(q))).filter(c=>!S.alR||c.r===S.alR).filter(c=>md==='todos'||(md==='tengo'?!!own[c.id]:!own[c.id]));
  const so=sortM();l.sort(SORTS[so][1]);S._zl=l.filter(c=>own[c.id]).map(c=>c.id);
  return l.length?l.map(c=>own[c.id]?`<div class="alw">${albCard(c,own[c.id])}${mine&&own[c.id]>1?`<button class="alsell" onclick="albSell('${c.id}')">Vender ${own[c.id]>2?'repetidas ('+(own[c.id]-1)+')':'repetida'} · <i class="coin"></i>${penAmt(ALB_SELL[c.r])*(own[c.id]-1)}</button>`:''}</div>`:(q?'':`<div class="alw">${albCard(c,0,{locked:1})}</div>`)).join(''):'<div class="mu" style="grid-column:1/-1">No hay cartas con ese filtro.</div>'};

 /* ---------- Álbum de otro usuario ---------- */
 window.albWho=async()=>{if(document.getElementById('alwho'))return;
  const el=document.createElement('div');el.id='alwho';el.className='ov';el.onclick=e=>{if(e.target===el)el.remove()};
  el.innerHTML='<div class="sh" onclick="event.stopPropagation()"><b style="font-size:18px">Álbum de…</b><input id="alwq" class="alq" placeholder="Buscar usuario" oninput="albWhoF(this.value)" autocomplete="off"><div class="alusr" id="alusr"><div class="mu">Cargando…</div></div><button class="btn s" onclick="document.getElementById(\'alwho\').remove()">Cerrar</button></div>';
  document.body.appendChild(el);
  try{S._alU=(await B.listUsers()).filter(u=>u&&u.u&&(!S.me||u.uid!==S.me.uid)).sort((a,b)=>String(a.u).localeCompare(String(b.u),'es'))}catch(e){S._alU=[]}albWhoF('')};
 window.albWhoF=q=>{const box=document.getElementById('alusr');if(!box)return;q=String(q||'').trim().toLowerCase().replace(/^@/,'');
  const l=(S._alU||[]).filter(u=>!q||String(u.u).toLowerCase().includes(q)).slice(0,60);
  box.innerHTML=l.length?l.map(u=>`<button data-u="${esc(u.uid)}" onclick="albViewUser(this.dataset.u)">@${esc(u.u)}</button>`).join(''):'<div class="mu">Sin resultados.</div>'};
 window.albViewUser=async uid=>{const u=(S._alU||[]).find(x=>x.uid===uid),el=document.getElementById('alwho');
  try{const d=await B.getUser(uid);S.alView={uid,u:(u&&u.u)||(d&&d.u)||'usuario',own:albNorm(d&&d.shop&&d.shop.alb)};S.alF='all';S.alR='';S.alQ='';S.alM='todos'}catch(e){try{achFail('No se pudo abrir ese álbum.')}catch(_){}}
  if(el)el.remove();R();try{window.scrollTo(0,0)}catch(e){}};
 window.albViewClear=()=>{S.alView=null;S.alM='todos';R()};

 /* ---------- Logros del álbum (se calculan al momento) ---------- */
 function logros(own){const have=c=>(own[c.id]||0)>0,n=f=>ALBP.filter(f).filter(have).length,tot=ALBP.reduce((s,c)=>s+(own[c.id]||0),0);
  const ps={};ALBP.forEach(c=>{(ps[c.p]=ps[c.p]||[0,0]);ps[c.p][1]++;if(have(c))ps[c.p][0]++});
  const full=Object.keys(ps).filter(p=>ps[p][1]>=5&&ps[p][0]===ps[p][1]).length;
  const nr=r=>ALBP.filter(c=>c.r===r).length;
  return [
   {i:'📚',n:'Coleccionista',d:'Cartas distintas en tu álbum',v:ALBP.filter(have).length,t:[30,100,ALBP.length]},
   {i:'🃏',n:'Acumulador',d:'Cartas conseguidas en total (con repetidas)',v:tot,t:[50,250,1000]},
   {i:'💜',n:'Épicas',d:'Cartas épicas distintas',v:n(c=>c.r==='epi'),t:[5,15,nr('epi')]},
   {i:'🏅',n:'Legendarias',d:'Cartas legendarias distintas',v:n(c=>c.r==='leg'),t:[1,6,nr('leg')]},
   {i:'🏛️',n:'Históricas',d:'Cartas históricas distintas',v:n(c=>c.r==='his'),t:[1,3,nr('his')]},
   {i:'🌍',n:'País completo',d:'Países con todas sus cartas (de 5 o más)',v:full,t:[1,2,4]}]}
 const tier=(v,t)=>t.filter(x=>v>=x).length;
 window.albLogros=logros;window.albTier=tier;
 function logrosV(own){const L=logros(own);
  return `<div class="allg">${L.map(g=>{const k=tier(g.v,g.t),nx=g.t[k],pr=nx?Math.min(100,Math.round(g.v*100/nx)):100;
   return `<div class="alg"><div class="alh"><i>${g.i}</i><div><b>${g.n}</b><span>${g.d}</span></div><div class="alt3"><u class="${k>0?'b':''}"></u><u class="${k>1?'p':''}"></u><u class="${k>2?'o':''}"></u></div></div><div class="alcn" style="margin:8px 0 0!important"><span class="alpb"><i style="width:${pr}%"></i></span><span class="mu" style="font-size:12px">${g.v}${nx?' / '+nx:' · ¡completo!'}</span></div></div>`}).join('')}</div>`}

 /* ---------- Mi XI ---------- */
 const rank=c=>ALB_ST[c.r]*10+({com:0,rar:1,esp:2,epi:3,leg:4,his:5})[c.r];
 const xiLg=()=>S.lgSel&&!S.alView?nlgDef(S.lgSel):null;
 const xiIds=()=>{const lg=xiLg();if(lg)return nlgLineup(lg.i);const a=(shopS().xi||[]).slice(0,10);while(a.length<10)a.push(null);return a};
 const xiHave=(own)=>xiIds().map(id=>id&&own[id]?id:null);
 async function xiSave(ids){const lg=xiLg();await shopSave(lg?nlgLxPut(shopS(),{...nlgLx(),[lg.i]:ids}):{...shopS(),xi:ids},'No se pudo guardar tu XI.')}
 window.xiSlot=i=>{if(S.alView)return;S.xiPick=i;S.xiQ='';R()};
 window.xiClose=()=>{S.xiPick=null;R()};
 window.xiSet=async(i,id)=>{const a=xiIds(),lg=xiLg();if(lg&&id&&window.plgVet&&plgVet(lg.i,id)){try{achFail((ALB.find(c=>c.id===id)||{n:'Este MC'}).n+' descendió y está vetado en '+lg.n+' esta temporada.')}catch(e){}return}if(lg&&id&&!nlgCan(lg,a,i,id)){try{achFail('En '+lg.n+' los extranjeros solo pueden ir en los '+NLG_MAXF+' últimos huecos.')}catch(e){}return}const old=a[i];if(lg&&old&&old!==id&&window.plgLeave&&!(await plgLeave(lg.i,old,false))){S.xiPick=null;R();return}
  const j=a.indexOf(id);if(id&&j>=0&&j!==i)a[j]=null;a[i]=id||null;S.xiPick=null;
  const oth=lg&&id?nlgWhere(id,lg.i):null;
  if(oth){const cd=ALB.find(c=>c.id===id),od=nlgDef(oth);if(!confirm(`${cd?cd.n:'Este MC'} está en el line up de ${od?od.n:'otra liga'}. ¿Quieres traspasarlo a ${lg.n}?`)){R();return}
   if(window.plgLeave&&!(await plgLeave(oth,id,true))){R();return}
   const sh=shopS(),lx={...nlgLx()};lx[oth]=nlgLineup(oth).map(x=>x===id?null:x);lx[lg.i]=a;await shopSave(nlgLxPut(sh,lx),'No se pudo traspasar el MC.')}
  else await xiSave(a);try{vlMissionTick(xiIds())}catch(_){}try{if(id){msTick('xiset');if(a.filter(Boolean).length>=10)msTick('xi10')}}catch(_){}R()};
 window.xiAuto=async()=>{const own=albOwn(),lg=xiLg(),srt=ALBP.filter(c=>own[c.id]).sort((a,b)=>rank(b)-rank(a)||albByName(a,b)),best=lg?nlgBest(lg,srt.filter(c=>!nlgWhere(c.id,lg.i)&&!(window.plgVet&&plgVet(lg.i,c.id)))):srt.slice(0,10).map(c=>c.id);while(best.length<10)best.push(null);await xiSave(best);try{vlMissionTick(xiIds())}catch(_){}R()};
 window.xiClear=async()=>{if(!confirm('¿Vaciar tu liga?'))return;await xiSave(Array(10).fill(null));R()};
 function xiV(own){const ids=xiHave(own),mine=!S.alView,n=ids.filter(Boolean).length;
  const sp={k:'xi',title:xiLg()?xiLg().n:'Cajón Desastre',user:S.alView?S.alView.u:(S.me&&S.me.u)||'',ids,lg:null,avg:(()=>{try{if(!statsVisible())return 0;const cs=ids.map(id=>id&&ALB.find(c=>c.id===id)).filter(Boolean);return cs.length?Math.round(cs.reduce((a,c)=>a+cardOvr(c),0)/cs.length):0}catch(e){return 0}})()};
  return `<div class="mu" style="margin:0 2px 8px">Monta tu liga ideal de 10 con las cartas que tienes.${mine?' Toca un hueco para elegir.':''}${xiLg()?` Los ${NLG_NAT} primeros huecos son de ${esc(xiLg().n.replace('FMS ',''))}; los ${NLG_MAXF} últimos (resaltados) son para extranjeros, aunque no es obligatorio.`:''}</div>
  <div class="xiw">${ids.map((id,i)=>{const c=id&&ALB.find(x=>x.id===id);return `<button class="xis${c?' on':''}${xiLg()&&i>=NLG_NAT?' xf':''}" ${mine?`onclick="xiSlot(${i})"`:'disabled'} aria-label="Hueco ${i+1}">${c?albCard(c,0):'+'}</button>`}).join('')}</div>
  <div class="albb" style="flex-wrap:wrap">${mine?'<button class="btn s sm" style="flex:1" onclick="xiAuto()">✨ Mis mejores</button>':''}${mine&&n?'<button class="btn s sm" style="flex:1" onclick="xiClear()">Vaciar</button>':''}</div>
  ${n?`<div style="margin-top:10px">${impBtn(sp,'Exportar mi liga')}</div>`:''}`}
 const nq=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function xiListH(q){const own=albOwn(),ids=xiIds(),i=S.xiPick;q=nq(q);let l=ALBP.filter(c=>own[c.id]&&(!q||nq(c.n).includes(q))).sort((a,b)=>rank(b)-rank(a)||albByName(a,b));
  const lg=xiLg();if(lg&&i<NLG_NAT)l=l.filter(c=>nlgCan(lg,ids,i,c.id));return l.length?l.map(c=>{const bl=lg&&(!nlgCan(lg,ids,i,c.id)||(window.plgVet&&plgVet(lg.i,c.id)));return `<button class="${(ids.includes(c.id)&&ids[i]!==c.id)||(lg&&nlgWhere(c.id,lg.i))?'used':''}${bl?' blk':''}" ${bl?'disabled':`onclick="xiSet(${i},'${c.id}')"`}>${albCard(c,0)}</button>`}).join(''):'<div class="mu" style="grid-column:1/-1;margin:10px 0">'+(q?'Ninguna carta tuya coincide.':'Aún no tienes cartas.')+'</div>'}
 window.xiFind=v=>{S.xiQ=v;const e=document.getElementById('xipick');if(e)e.innerHTML=xiListH(v)};
 function xiSheetH(){if(S.xiPick==null||S.alView)return '';const ids=xiIds(),i=S.xiPick;
  return `<div class="ov" onclick="xiClose()"><div class="sh" onclick="event.stopPropagation()" role="dialog" aria-label="Elegir carta"><b style="font-size:18px">Hueco ${i+1}${xiLg()?(i>=NLG_NAT?' · extranjero':' · '+esc(xiLg().n.replace('FMS ',''))):''}</b><input class="alq" id="xiq" placeholder="Escribe para buscar…" value="${esc(S.xiQ||'')}" oninput="xiFind(this.value)" autocomplete="off"><div class="xipick" id="xipick">${xiListH(S.xiQ)}</div>${ids[i]?`<button class="btn s" onclick="xiSet(${i},null)">Quitar de este hueco</button>`:''}<button class="btn s" style="margin-top:8px" onclick="xiClose()">Cerrar</button></div></div>`}

 /* imagen del XI */
 const _impDraw=impDraw;
 impDraw=async function(sp){if(!sp||sp.k!=='xi')return _impDraw.apply(this,arguments);
  const W=1080,P=56,G=16,cw=Math.floor((W-P*2-G*4)/5),ch=Math.round(cw*1.4),H=300+ch*2+G+130,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
  const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#2a1236');g.addColorStop(.5,'#12131c');g.addColorStop(1,'#0a0b12');x.fillStyle=g;x.fillRect(0,0,W,H);
  impTxt(x,(sp.title||'Cajón Desastre').toUpperCase(),W/2,112,W-P*2,84,900,'#fff','center',40);impTxt(x,(sp.user?'@'+sp.user:'VotaFMS')+(sp.avg?'  ·  Media '+sp.avg:''),W/2,184,W-P*2,34,700,'rgba(255,255,255,.65)','center',22);
  const cards=sp.ids.map(id=>id&&ALB.find(c=>c.id===id)),imgs=await Promise.all(cards.map(c=>c?impImg(c.img||'img/cartas/'+c.id+'.jpg'):null)),flgs=await Promise.all(cards.map(c=>c&&ALB_FLG[c.p0||c.p]?impImg('img/flags/'+ALB_FLG[c.p0||c.p]+'.svg'):null));
  cards.forEach((c,i)=>{const X=P+(i%5)*(cw+G),Y=250+Math.floor(i/5)*(ch+G);
   if(!c){impRR(x,X,Y,cw,ch,18);x.fillStyle='rgba(255,255,255,.05)';x.fill();x.setLineDash([8,8]);x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.2)';x.stroke();x.setLineDash([]);return}
   const rc=ALB_RAR[c.r][1],[fl,a1,a2]=albPs(c);
   impRR(x,X,Y,cw,ch,18);x.fillStyle=rc;x.fill();
   x.save();impRR(x,X+5,Y+5,cw-10,ch-10,14);x.clip();
   const bg=x.createLinearGradient(X,Y,X+cw,Y+ch);bg.addColorStop(0,a1);bg.addColorStop(1,a2);x.fillStyle=bg;x.fillRect(X,Y,cw,ch);
   const im=imgs[i];if(im){const ps=Array.isArray(c.pos)?c.pos:[50,18,1],r=Math.max((cw-10)/im.width,(ch-10)/im.height)*ps[2],w=im.width*r,h=im.height*r;x.drawImage(im,X+5+((cw-10)-w)*ps[0]/100,Y+5+((ch-10)-h)*ps[1]/100,w,h)}
   const sh=x.createLinearGradient(0,Y+ch*.5,0,Y+ch);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.88)');x.fillStyle=sh;x.fillRect(X,Y+ch*.5,cw,ch*.5);
   x.restore();
   if(flgs[i]){const fw=46,fh=31;x.save();x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=8;impRR(x,X+14,Y+16,fw,fh,5);x.fillStyle='#000';x.fill();x.restore();x.save();impRR(x,X+14,Y+16,fw,fh,5);x.clip();x.drawImage(flgs[i],X+14,Y+16,fw,fh);x.restore()}
   try{if(!statsVisible())throw 0;impTxt(x,String(cardOvr(c)),X+14+23,Y+92,60,44,900,'#fff','center',24);impTxt(x,cardTipo(c).slice(0,3).toUpperCase(),X+14+23,Y+112,60,16,800,rc,'center',10)}catch(e){}
   impTxt(x,c.n.toUpperCase(),X+cw/2,Y+ch-36,cw-16,30,800,'#fff','center',14);});
  impTxt(x,'VotaFMS',W/2,H-52,W-P*2,30,700,'rgba(255,255,255,.45)','center',18);return cv};

 /* ---------- Pantalla ---------- */
 window.albumV=function(){if(!S.me)return _albumV.apply(this,arguments);albFix();
  const T='cartas',own=cur(),other=S.alView,
  nav='',
  who=other?`<div class="alwho"><span>👥</span><b>Álbum de @${esc(other.u)}</b><button onclick="albWho()">Cambiar</button><button onclick="albViewClear()">Volver al mío</button></div>`:'';
  if(T==='logros')return `<h1 class="pg">${ALBIC(34)} Álbum</h1>${nav}${who}${logrosV(own)}`;
  const fl=[...new Set(ALB.map(c=>c.p))].sort((a,b)=>ALB.filter(c=>c.p===b).length-ALB.filter(c=>c.p===a).length),f=fl.includes(S.alF)?S.alF:'all',
   inS=ALB.filter(c=>f==='all'||c.p===f),have=inS.filter(c=>own[c.id]).length,chip=(k,v,t,on)=>`<button class="${on?'on':''}" onclick="albF('${k}','${v}')">${t}</button>`,md=mode(),
   miss=inS.length-have;
  return `<h1 class="pg">${ALBIC(34)} Álbum</h1>${nav}${who}${other?'':packsH()}
  <div class="alcn"><b>${have}/${inS.length}</b> cartas${f==='all'?'':' · '+esc(f)}<span class="alpb"><i style="width:${inS.length?Math.round(have*100/inS.length):0}%"></i></span></div>
  <div class="alch">${chip('alF','all','Todos los países',f==='all')}${fl.map(p=>chip('alF',p,albFlag(p)+' '+esc(p),f===p)).join('')}</div>
  ${other?'':albSellBar()}
  ${other?'':'<button class="alcyc" style="margin-top:0" onclick="albWho()"><span>👥 Ver el álbum de otro usuario</span><b>›</b></button>'}
  <input class="alq" placeholder="Buscar freestyler…" value="${esc(S.alQ||'')}" oninput="S.alQ=this.value;document.getElementById('algrid').innerHTML=albGrid()">
  ${rarH(S.alR,S.alRo,'S.alRo=!S.alRo;R()',k=>`S.alR='${k}';S.alRo=false;R()`)}
  <button class="alcyc" onclick="albCyc()"><span>Mostrar: <b>${MODES.find(m=>m[0]===md)[1]}</b></span><span>${have} tengo · ${miss} faltan</span></button>
  <div class="albar"><span>Orden</span>${Object.keys(SORTS).map(k=>`<button class="${sortM()===k?'on':''}" onclick="albSort('${k}')">${SORTS[k][0]}</button>`).join('')}<div style="margin-left:auto;display:flex;align-items:center;gap:6px"><span>Por fila</span>${[2,3,5].map(n=>`<button class="${colsN()===n?'on':''}" onclick="albCols(${n})">${n}</button>`).join('')}</div></div>
  <div class="algr c${colsN()}" id="algrid">${albGrid()}</div>`};
 window.ligaV=function(){if(!S.me)return _albumV.apply(this,arguments);albFix();const other=S.alView,who=other?`<div class="alwho"><span>👥</span><b>Liga de @${esc(other.u)}</b><button onclick="albWho()">Cambiar</button><button onclick="albViewClear()">Volver a la mía</button></div>`:'';return `<h1 class="pg">⭐ Cajón Desastre</h1>${who}${xiV(cur())}`};
 try{VIEW.album=albumV;VIEW.liga=ligaV}catch(e){}

 /* hoja de elegir carta del XI dentro de la cadena de overlays */
 /* se añade a la cadena existente de overlays sin tocarla: se pinta como un nodo aparte tras cada render */
 const _rr=R;
 R=function(){const r=_rr.apply(this,arguments);try{const old=document.getElementById('xisheet');if(old)old.remove();const h=xiSheetH();if(h){const d=document.createElement('div');d.id='xisheet';d.innerHTML=h;document.body.appendChild(d)}}catch(e){console.error('xi',e)}return r};
})();
