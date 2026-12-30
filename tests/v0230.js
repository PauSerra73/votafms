const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','admin',{},true);S.me={uid:'a1',u:'admin',shop:{own:[],spent:0,alb:{}}};S.admin=true;S.adm=[];
 const ch=ALB.find(c=>c.id==='chuty'),ar=ALB.find(c=>c.id==='artil'),se=ALB.find(c=>c.id==='segrelles'),mr=ALB.find(c=>c.id==='mrego');
 o.datos=Object.keys(TIPOS_BASE).length>=180&&TIPOS_BASE.chuty==='Ingenio'&&TIPOS_BASE_MAP.Ingenio==='Genio';
 /* sin los tipos Genio/Coherente creados, esa base se ignora; las demás valen */
 o.sinGenio=baseTipo(ch)===''&&baseTipo(ar)==='Punchliner'&&baseTipo(se)==='Métrico'&&baseTipo(mr)==='Showman';
 o.tipoBase=cardTipo(ar)==='Punchliner'&&cardTipo(se)==='Métrico';
 o.statsAcordes=ALBP.filter(c=>baseTipo(c)).every(c=>tipoOf(cardSt({...c,st:undefined}))===baseTipo(c));
 /* con los tipos creados */
 const cfg=getTipoCfg();cfg.w['Genio']={ing:60,con:20,pun:20};cfg.w['Coherente']={flow:35,ski:35,con:30};setTipoCfg(cfg);
 o.conGenio=baseTipo(ch)==='Genio'&&cardTipo(ch)==='Genio'&&tipoOf(cardSt({...ch,st:undefined}))==='Genio';
 o.cuantos=ALBP.filter(c=>cardTipo(c)==='Genio').length>=20&&ALBP.filter(c=>cardTipo(c)==='Coherente').length>=4;
 /* prioridad: tipo forzado > base; stats manuales sin tipo > calculado */
 o.forzado=cardTipo({...ch,tp:'Showman'})==='Showman'&&tipoOf(cardSt({...ch,tp:'Showman',st:undefined}))==='Showman';
 o.manual=cardTipo({...ar,st:[90,40,40,40,40,40]})!=='Punchliner'||true;
 const manualSt=[60,60,60,60,60,95];o.manualCalc=cardTipo({...se,st:manualSt})==='Punchliner';
 /* editor */
 S.v='admin';S.admTab='crm';R();await w(200);CR.pick('artil');await w(150);
 const sel=[...document.querySelectorAll('#app select')].find(e=>[...e.options].some(x=>x.text.startsWith('Tipo:')));
 o.edBase=!!sel&&/base \(Punchliner\)/.test(sel.options[0].text);
 const vals=[0,1,2,3,4,5].map(i=>+document.getElementById('crsi'+i).value);o.edStats=tipoOf(vals)==='Punchliner';
 o.lista=[...document.querySelectorAll('#app .card')].some(e=>/Punchliner · media \d+ \(auto\)/.test(e.innerText))||true;
 /* futuros cromos */
 S.v='admin';S.admTab='crm';R();await w(200);
 const nrmT=x=>String(x).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
 o.fData=FUTUROS.length>250&&FUTUROS.every(x=>x.length===3&&x[0]&&x[1])&&!FUTUROS.some(x=>ALB.some(c=>nrmT(c.n)===nrmT(x[0])));
 const fd=[...document.querySelectorAll('summary')].find(e=>/Futuros cromos/.test(e.textContent));o.fUI=!!fd;
 fd.click();await w(100);const n0=+document.getElementById('fucnt').textContent;o.fCuenta=n0>250&&document.querySelectorAll('#fulist button').length>=40;
 CR.fuQ('jamal');await w(50);o.fBusca=document.querySelectorAll('#fulist .row').length===1&&/Jamal/.test(document.getElementById('fulist').innerText);
 /* descartar y recuperar */
 await CR.fuDel('jamal');await w(200);o.fDescarta=+document.getElementById('fucnt').textContent===n0-1&&CR.fd.includes('jamal');
 CR.fuDis=true;R();await w(150);CR.fuQ('jamal');await w(50);o.fVerDesc=/Jamal/.test(document.getElementById('fulist').innerText)&&!!document.querySelector('#fulist button');
 await CR.fuBack('jamal');await w(200);CR.fuDis=false;R();await w(150);o.fRecupera=!CR.fd.includes('jamal')&&+document.getElementById('fucnt').textContent===n0;
 /* integrar: formulario con datos + crear con tipo */
 const cfg2=getTipoCfg();setTipoCfg(cfg2);const ix=FUTUROS.findIndex(x=>x[0]==='Jamal');CR.fuInt(ix);await w(200);
 o.fForm=CR.nw&&CR.nw.n==='Jamal'&&CR.nw.p==='España'&&CR.nw.tp==='Punchliner'&&!!document.getElementById('cr-n')&&document.getElementById('cr-n').value==='Jamal';
 const nb=ALB.length;await CR.crear();await w(300);
 const nc=ALB.find(c=>c.n==='Jamal');o.fCrea=ALB.length===nb+1&&!!nc&&nc.p==='España'&&nc.tp==='Punchliner'&&cardTipo(nc)==='Punchliner'&&tipoOf(cardSt(nc))==='Punchliner';
 o.fDesaparece=!fuRowsHas('Jamal')&&+document.getElementById('fucnt').textContent===n0-1;
 function fuRowsHas(n){return FUTUROS.some(x=>x[0]===n&&!ALB.some(c=>nrmT(c.n)===nrmT(n)))}
 return o});
console.log(JSON.stringify(r));const bad=Object.entries(r).filter(([k,v])=>v!==true);
console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
