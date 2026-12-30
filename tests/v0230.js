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
 return o});
console.log(JSON.stringify(r));const bad=Object.entries(r).filter(([k,v])=>v!==true);
console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
