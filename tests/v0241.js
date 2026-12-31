const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:400,height:850}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','gerard',{},true);S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:3000,alb:{},xi:[],lgu:['es']}};S.v='album';R();await w(100);
 o.cuatro=document.querySelectorAll('.pkgrid .pkt').length===4&&!/Abrir 1/.test(T())&&/pack de 10/i.test(T())&&/sobre élite/i.test(T())&&/sobre dorado/i.test(T())&&/sobre de país/i.test(T());
 o.sinSuelto=!document.querySelector('[onclick="albBuy()"]');
 // info
 const inf=[...document.querySelectorAll('.pkinfo')];o.infoOculta=inf.length===4&&inf.every(i=>i.hidden);
 document.querySelectorAll('.pki')[0].click();o.infoAbre=!document.querySelectorAll('.pkinfo')[0].hidden&&/épica o mejor/.test(document.querySelectorAll('.pkinfo')[0].innerText);
 document.querySelectorAll('.pki')[1].click();o.soloUna=document.querySelectorAll('.pkinfo:not([hidden])').length===1;
 document.body.click();o.cierra=document.querySelectorAll('.pkinfo:not([hidden])').length===0;
 // compra del pack de 10 y élite
 const b0=coinBal();document.querySelector('.pkt .openb').click();await w(400);const n=Object.values(shopS().alb).reduce((a,b)=>a+b,0);
 o.pack10=n===10&&coinBal()===b0-ALB_P10;document.getElementById('alov')&&document.getElementById('alov').remove();const o10=document.getElementById('al10');if(o10)o10.remove();
 const b1=coinBal();document.querySelectorAll('.pkt .openb')[1].click();await w(400);o.elite=Object.values(shopS().alb).reduce((a,b)=>a+b,0)===13&&coinBal()<b1;
 // país: abre selector
 R();await w(50);document.querySelectorAll('.pkt .openb')[3].click();await w(60);o.pais=!!document.querySelector('.alpaises button');
 // tienda: pestaña álbum sigue funcionando
 S.v='tienda';S.shTab=SHOP_TABS.indexOf('album');R();await w(80);o.tienda=document.querySelectorAll('.pkgrid .pkt').length===4;
 // orden por nombre (números primero) en ALB, ALBP y editor
 const nm=ALB.map(c=>c.n),srt=nm.slice().sort((a,b)=>a.localeCompare(b,'es',{numeric:true}));o.orden=JSON.stringify(nm)===JSON.stringify(srt)&&nm[0]==='99'&&nm.indexOf('Acertijo')>nm.indexOf('99');
 o.albp=JSON.stringify(ALBP.map(c=>c.n))===JSON.stringify(nm.filter(n=>ALBP.some(c=>c.n===n)));
 return o});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
