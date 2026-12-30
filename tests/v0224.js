const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','admin',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 S.me={uid:'a1',u:'admin',shop:{own:[],spent:0,bonus:5000,alb:al}};S.admin=true;S.adm=[];
 o.orden=Object.keys(ALB_RAR).join()==='com,rar,esp,epi,leg,his'&&ALB_RAR.esp[0]==='Especial'&&ALB_ST.rar<ALB_ST.esp&&ALB_ST.esp<ALB_ST.epi&&ALB_ST.leg===5;
 o.venta=ALB_SELL.rar<ALB_SELL.esp&&ALB_SELL.esp<ALB_SELL.epi;
 /* carta especial */
 const c={...ALB.find(x=>x.r==='com'),r:'esp'},h=albCard(c,1);
 o.carta=/alk k-esp/.test(h)&&/ESPECIAL|Especial/i.test(h)&&(h.match(/★/g)||[]).length===5&&h.includes('<u>★★</u>');
 o.media=cardOvr(c)>=68&&cardOvr(c)<=76;
 /* rareza en el editor */
 S.v='admin';S.admTab='crm';R();await w(200);const x=ALBP.find(q=>q.r==='com');CR.pick(x.id);await w(100);
 const sel=[...document.querySelectorAll('#app select')].find(e=>[...e.options].some(q=>q.text==='Especial'));o.edSel=!!sel&&[...sel.options].map(q=>q.text).join().includes('Raro,Especial,Épico');
 CR.set('r','esp');await CR.save();await w(300);o.edGuarda=x.r==='esp'&&CR.ov[x.id].r==='esp';
 /* filtro y orden en el álbum */
 S.v='album';S.alT='cartas';S.admin=true;R();await w(200);S.alR='esp';R();await w(150);
 o.filtro=document.querySelectorAll('#algrid .alk').length===ALB.filter(q=>q.r==='esp').length&&document.querySelectorAll('#algrid .alk.k-esp').length>=1;S.alR='';
 /* sobres */
 let okE=true,okD=true,okP=true;
 for(let i=0;i<300;i++){const e=albRollPk('elite');if(!e.some(q=>ALB_ST[q.r]>=4))okE=false;const d=albRollPk('dorado');if(!d.every(q=>q.r==='leg'||q.r==='his'))okD=false;const pa=albRollPk('pais','España');if(!pa.some(q=>ALB_ST[q.r]>=2))okP=false}
 o.packs=okE&&okD&&okP;
 /* tienda: multiplicador propio */
 S.v='admin';S.admTab='tnd';R();await w(300);o.tienda=document.querySelectorAll('input[onchange^="TN.setr"]').length===6;
 return o});
console.log(JSON.stringify(r));const bad=Object.entries(r).filter(([k,v])=>v!==true);
console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
