const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 const LG=['es','ar','mx','cl'],used=new Set(),lgx={};
 LG.forEach(id=>{const d=nlgDef(id),ids=nlgBest(d,ALBP.filter(c=>!used.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a)));ids.forEach(x=>used.add(x));lgx[id]=ids});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:9000,alb:al,xi:[],lgu:LG,lgx}};
 S.v='liga';S.lgMode='sandbox';S.lgSel=null;R();await w(100);
 mlGo();await w(200);const M=S.mlR;o.inter=!!M&&M.inter&&M.n===4;
 const bad='[title="Puesto de acceso a la FMS Inter"]';
 // J1 de la primera liga: sin tabla al empezar, tabla en directo al revelar
 o.sinTabla0=!/clasificación en directo/i.test(T());
 mlRev(1);await w(60);o.directo=/clasificación en directo/i.test(T());
 const tbl=()=>document.querySelector('.smcur').parentElement.querySelectorAll('.smt table');
 const n1=document.querySelectorAll('table td').length;
 const pj=()=>[...document.querySelectorAll('.smw table')].pop().innerText.replace(/\s+/g,' ');
 const t1=pj();mlRev(1);await w(60);o.cambia=pj()!==t1;
 o.marcas4=document.querySelectorAll('.smw table '+bad).length===4&&document.querySelectorAll('.smw .smlg '+bad).length===1;
 // 1er corte: tras la J4 de cada liga; marcas = 4 primeros
 const idxJ=(lgI,j)=>M.ev.findIndex(e=>e.t==='liga'&&e.lg===LG[lgI]&&e.j===j);
 S.mlE=idxJ(0,3);S.mlK=99;R();await w(80);o.antesCorte=document.querySelectorAll('.smw table '+bad).length===4;
 // tras el corte: ganadores ya clasificados (✓) y los 4 primeros que faltan
 const l=M.Ls[0],won=new Set((M.tag[1]||[]).map(id=>M.byId[id]).filter(x=>x&&x.lg===l.id).map(x=>x.oid));
 S.mlE=idxJ(0,5);S.mlK=99;R();await w(80);
 const T5=SIM_TABLA(l.s.players,l.s.J.slice(0,6)),mk=mlQual(M,l,T5,5);
 const q=[...mk].filter(([id,k])=>k==='q').map(x=>x[0]),ok=[...mk].filter(([id,k])=>k==='ok').map(x=>x[0]);
 o.dosCuatro=q.length===4;o.sinSolape=q.every(id=>!won.has(id));o.okGanadores=ok.length===won.size&&ok.every(id=>won.has(id));
 o.primerosLibres=JSON.stringify(q)===JSON.stringify(T5.filter(x=>!won.has(x.p.id)).slice(0,4).map(x=>x.p.id));
 o.dom=document.querySelectorAll('.smw table '+bad).length===4&&document.querySelectorAll('.smw table td span[title="Ya clasificado"]').length===won.size;
 // el puesto se corre: si un ganador está entre los 4 primeros, se marca un 5º
 const T0=T5.slice();const wi=T0.findIndex(x=>won.has(x.p.id));
 o.corre=wi<0||wi>=4?true:(q.includes(T5[4].p.id));
 // ligas 5+ y partidas sin Inter no marcan
 o.sinMarcaSinInter=mlQual({inter:false,Ls:M.Ls,tag:{},byId:{}},l,T5,0)===null;
 o.finTodo=mlQual(M,l,T5,9)===null;
 }catch(e){o.EXC=String(e.stack).slice(0,400)}
 return o});
if(o.EXC)console.log('EXC',o.EXC);
const bad=Object.keys(o).filter(k=>k!=='EXC'&&!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
