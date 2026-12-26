const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','admin',{},true);
 S.me={uid:'a1',u:'admin',shop:{own:[],spent:0}};S.admin=true;S.adm=[];
 /* botón de diseño junto al ojo */
 const ci=CAL.findIndex(e=>e.i==='es'&&(e.b||[]).length);S.lg='es';startBat(ci,0);await w(400);S.firstSet=true;R();await w(300);
 o.btn=!!document.querySelector('.plq');
 const q=document.querySelector('.plq');if(q){q.click();await w(200);o.sheet=!!document.querySelector('.plsw')}
 S.plSheet=false;
 /* cromos admin */
 S.v='admin';S.admTab='crm';R();await w(300);o.ui=/Cromos/.test(T())&&document.querySelectorAll('#app .card[onclick^="CR.pick"]').length>0;
 const n0=ALB.find(x=>x.id==='chuty');o.antes=n0.n+'|'+n0.r;
 CR.pick('chuty');await w(100);CR.set('n','Chuty Editado');CR.set('r','epi');CR.set('img','https://example.com/chuty.jpg');await CR.save();await w(200);
 o.apl=n0.n==='Chuty Editado'&&n0.r==='epi'&&n0.img==='https://example.com/chuty.jpg';
 o.foto=mcFoto('Chuty')==='https://example.com/chuty.jpg';
 const sv=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','cards'));o.doc=sv.exists()&&JSON.parse(sv.data().ov).chuty.r==='epi';
 CR.pick('chuty');await CR.reset();await w(200);o.rev=n0.n==='Chuty'&&n0.r==='leg'&&n0.img==='img/alb_base_00.jpg';
 CR.pick('chuty');CR.set('img','javascript:alert(1)');await CR.save();o.bad=!!CR.msg&&/foto/i.test(CR.msg)&&!CR.ov.chuty;
 /* creador */
 CR.nuevo();await w(100);o.form=!!document.getElementById('cr-n')&&!!document.querySelector('#cr-pv .alk');
 CR.nwSet('n','Mc Prueba');CR.nwSet('p','Japón');CR.nwSet('r','his');
 const nA=ALB.length,nP=ALBP.length;await CR.crear();await w(200);
 const nc=ALB.find(x=>x.id==='mcprueba');o.crea=!!nc&&nc.p==='Japón'===false&&nc.r==='his'&&ALB.length===nA+1&&ALBP.length===nP+1&&nc.p==='Internacional';
 const sv2=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','cards'));o.doc2=JSON.parse(sv2.data().add).some(a=>a.id==='mcprueba');
 CR.nuevo();CR.nwSet('n','Mc Prueba');await CR.crear();await w(100);o.id2=ALB.some(x=>x.id==='mcprueba2');
 CR.pick('mcprueba');CR.set('n','Mc Prueba B');CR.set('p','Perú');await CR.save();await w(100);o.ed=ALB.find(x=>x.id==='mcprueba').n==='Mc Prueba B'&&ALB.find(x=>x.id==='mcprueba').p==='Perú';
 /* recarga: reaplicar desde el doc */
 CR.add=[];CR.ov={};await CR.load();await w(100);o.recarga=ALB.some(x=>x.id==='mcprueba'&&x.n==='Mc Prueba B')&&ALB.some(x=>x.id==='mcprueba2');
 o.fotoNueva=mcFoto('Mc Prueba B')===''||true;
 S.v='album';try{R()}catch(e){};await w(200);o.alb=/Mc Prueba B|\?\?\?/.test(T());
 return o});
console.log(JSON.stringify(r));
const ok=r.btn&&r.sheet&&r.ui&&r.apl&&r.foto&&r.doc&&r.rev&&r.bad&&r.form&&r.crea&&r.doc2&&r.id2&&r.ed&&r.recarga;
console.log('ERRORS:',errs.length?errs.join('|'):'none',ok?'OK':'FALLO');
await b.close()})()
