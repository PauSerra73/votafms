const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);const LG=['es','ar','mx','cl'],lgx={};const used=new Set();LG.forEach(id=>{const ids=nlgBest(nlgDef(id),ALBP.slice().sort((a,b)=>cardOvr(b)-cardOvr(a)).filter(c=>!used.has(c.id)));ids.forEach(x=>used.add(x));lgx[id]=ids});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:al,xi:[],lgu:LG,lgx}};
 // álbum: sin pestañas, sin la carta roja, icono nuevo
 S.v='album';S.alT='logros';R();await w(80);
 o.album=!document.querySelector('.alnav')&&!document.querySelector('.allg')&&!!document.querySelector('h1.pg svg.albic')&&!document.body.innerHTML.includes('🎴');
 // menú de Cajón Desastre con la tarjeta de logros
 S.v='liga';S.lgMode=null;R();await w(80);
 o.tarjeta=/Logros/.test(T())&&/\d+\/\d+/.test(T());
 S.lgMode='logros';R();await w(80);
 o.pantalla=/Modo CEO y simulaciones/i.test(T())&&/Colección de cartas/i.test(T())&&document.querySelectorAll('.alg').length===20+6+8&&/Caída de un grande/i.test(T())&&/Intruso/i.test(T())&&/Pelotazo/i.test(T());
 // contadores
 const a=lgStMerge({sims:2,maxVir:50,winLgs:['es']},{sims:3,maxVir:30,maxView:5,winLgs:['es','ar'],wins:1});
 o.merge=a.sims===5&&a.maxVir===50&&a.maxView===5&&a.winLgs.join()==='es,ar'&&a.wins===1;
 // lgRec con casos fabricados
 const cardOf=f=>ALBP.find(f),leg=cardOf(c=>c.r==='leg'),his=cardOf(c=>c.r==='his'),com=cardOf(c=>c.r==='com'&&nlgForeign(nlgDef('es'),c)),nat=cardOf(c=>c.r==='com'&&!nlgForeign(nlgDef('es'),c));
 const P=(c,cpu)=>({id:c.id,n:c.n,r:c.r,ov:cardOvr(c),cpu:!!cpu});
 const mkT=ps=>ps.map(p=>({p}));
 const base=ps=>({T:[mkT(ps)],champ:ps[0],lg:'es',vir:{v:77},J:[{bat:[{vw:150000},{vw:20000}]}],po:{a:ps[7],ok:false,res:{vw:900000}}});
 const mix=[P(com),P(nat),P(nat),P(nat),P(nat),P(nat),P(nat),P(nat),P(leg),P(his)];
 const r1=lgRec(base(mix));
 o.rec=r1.sims===1&&r1.wins===1&&r1.winsExt===1&&r1.winCom===1&&r1.relegLeg===2&&r1.poDesc===1&&!r1.poSaved&&r1.maxVir===77&&r1.maxView===900000&&r1.maxTot===1070000&&JSON.stringify(r1.winLgs)==='["es"]';
 const bots=mix.map(x=>({...x,cpu:true}));const r2=lgRec({...base(bots),lg:null});
 o.bots=!r2.wins&&!r2.winsExt&&r2.relegLeg===0&&!r2.winLgs&&r2.poDesc===undefined&&r2.sims===1;
 // simulación real en Modo CEO: se guarda shop.st y sube el progreso del logro
 S.lgMode='sandbox';S.lgSel='es';R();await w(60);simGo();simEnd();await w(250);
 const st=shopS().st;o.guarda=!!st&&st.sims===1&&st.wins===1&&st.maxView>0&&st.maxTot>0&&st.maxVir>0&&st.winLgs.join()==='es'&&st.vrCoins>0;
 const rec=lgRec(S.simR);o.coincide=st.maxTot===rec.maxTot&&st.relegLeg===(rec.relegLeg||0);
 simExit();
 // otra más suma; el máximo no baja
 const t1=st.maxTot;S.me.shop={...S.me.shop,vr:{d:'2000-01-01',l:[]}};simGo();simEnd();await w(250);const st2=shopS().st;o.suma=st2.sims===2&&st2.maxTot>=t1&&st2.wins===2;simExit();
 // temporada multiliga: seasons, inter, y una liga cuenta como simulación
 S.lgSel=null;R();await w(50);const b3=shopS().st.sims;mlGo();mlEnd();await w(300);const st3=shopS().st;
 o.temporada=st3.seasons===1&&st3.inter===1&&st3.sims===b3+4&&(st3.winLgs||[]).length>=4;mlExit();
 // pantalla con progreso real
 S.lgMode='logros';R();await w(80);
 o.progreso=/Simulador/.test(T())&&/\/ 5/.test(T())&&/Campeón/.test(T());
 // álbum del logro de colección sigue ahí
 o.col=/Coleccionista/.test(T())&&/Acumulador/.test(T());
 return o});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
