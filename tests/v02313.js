const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 const LG=['es','ar'],lgx={},usedLx=new Set();LG.forEach(id=>{const ids=nlgBest(nlgDef(id),ALBP.filter(c=>!usedLx.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a)));ids.forEach(x=>usedLx.add(x));lgx[id]=ids});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:al,xi:[],lgu:LG,lgx}};
 const ids=MW_POOL.map(m=>m.id);o.pool=MW_POOL.length===6&&['wsim','wflip','wxi','wset','wwin3','wwinvir'].every(x=>!ids.includes(x))&&['wtipos','wmed','wcobro','wtot'].every(x=>ids.includes(x));
 o.todasMasDificiles=MW_POOL.every(m=>m.r>=550);
 // line up con 7 tipos distintos y media alta
 const best={};ALBP.slice().sort((a,b)=>cardOvr(b)-cardOvr(a)).forEach(c=>{const t=cardTipo(c);if(!best[t])best[t]=[];if(best[t].length<3)best[t].push(c)});
 const tipos=Object.keys(best);const pick=[];tipos.slice(0,7).forEach(t=>pick.push(best[t][0]));
 const rest=ALBP.filter(c=>!pick.includes(c)).sort((a,b)=>cardOvr(b)-cardOvr(a));while(pick.length<10)pick.push(rest.shift());
 const pid=pick.map(c=>c.id);vlMissionTick(pid);
 const pg=mwProg().p;o.tipos=pg.maxtipos>=7&&pg.maxmedia===Math.round(pick.reduce((t,c)=>t+cardOvr(c),0)/10)&&pg.maxvir>0;
 // con menos de 10 cartas no cuentan tipos ni media
 localStorage.removeItem(mwLS());localStorage.removeItem(msLS());vlMissionTick(pid.slice(0,6));const p2=mwProg().p;o.sin10=!p2.maxtipos&&!p2.maxmedia&&p2.maxvir>0;
 // simular una liga sandbox: win, winvir (solo si viralidad>=60), tipos/media, maxtot y cobro
 S.v='liga';S.lgMode='sandbox';S.lgSel='es';R();await w(50);localStorage.removeItem(mwLS());
 let g=0,tries=0;simGo();const vir=S.simR.vir.v;simEnd();await w(200);const q=mwProg().p;
 o.win=q.win===1;o.winvir=vir>=60?q.winvir===1:!q.winvir;o.vrpaid=q.vrpaid===1;
 o.maxtot=q.maxtot===Math.floor(SIM_VW(S.simR)/1e6);o.maxtipos=!!q.maxtipos;o.maxmedia=q.maxmedia>0;simExit();
 // segunda vez el mismo día: ya cobrado => no suma vrpaid
 simGo();simEnd();await w(200);o.nosuma=mwProg().p.vrpaid===1&&mwProg().p.win===2;simExit();
 // multiliga: una victoria por liga
 localStorage.removeItem(mwLS());S.me.shop={...S.me.shop,vr:{d:'2000-01-01',l:[]}};S.lgSel=null;R();await w(50);mlGo();mlEnd();await w(250);
 const q2=mwProg().p;o.multi=q2.win===2&&q2.vrpaid===2&&q2.sim===1&&q2.maxtot>=0;mlExit();
 // pantalla: progreso con unidades
 const _t=mwToday;const L=['wview','wtot','wtipos'].map(i=>MW_POOL.find(x=>x.id===i));window.mwToday=()=>L;try{mwToday=()=>L}catch(e){}
 const bx=mwBox();o.unidades=/\/1000 K/.test(bx)&&/\/10 M/.test(bx)&&/\/7</.test(bx)&&/1 M de visitas/i.test(bx);
 return o});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
