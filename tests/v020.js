const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip',String(Date.now()))}catch(e){}});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 const T={'Sant Jordi Club, Barcelona, España':'Barcelona','Sevilla':'Sevilla','Cali, Colombia':'Cali','Teatro Vorterix, Buenos Aires':'Buenos Aires','Chillán (Plaza de Armas, Ñuble, Chile)':'Chillán','Atlético Boxing Club, Río Gallegos, Santa Cruz, Argentina':'Río Gallegos','Salón Jumbo, Country Club, Barranquilla, Atlántico, Colombia':'Barranquilla','Centro Cívico de Ecatepec, Estado de México':'Ecatepec','Bellavista N° 0990, Estudio N° 4, Providencia, Santiago':'Santiago','San Salvador, El Salvador':'San Salvador','Zócalo Municipal (Ex-Plaza Arturo Part), Constitución, Maule, Chile':'Constitución','Colombia':'Colombia','España (sede por confirmar)':''};
 o.city=Object.keys(T).every(k=>{const v=cityOf(k);if(v!==T[k])console.log('X',k,v);return v===T[k]});
 await B.createUser('a1','pau',{},false);S.me={uid:'a1',u:'pau',shop:{own:[],spent:0}};S.lg='es';S.season='2026';S.v='lg';S.lgVotes=[];S.myVotes=[];R();await w(300);
 const hd=[...document.querySelectorAll('button.jfold')].map(x=>x.innerText);
 const dates=document.querySelectorAll('.jdate').length;o.hdr=hd.length>0;
 /* ajustes por encima del cartel de la tabla */
 const st=document.createElement('style');st.textContent='#lgov{display:none!important}';document.head.appendChild(st);const lo=document.getElementById('lgov');if(lo)lo.remove();
 const chip=[...document.querySelectorAll('.tbdd .sec')].find(x=>x.getBoundingClientRect().width>0);
 if(chip){chip.scrollIntoView({block:'center'});await w(200);const r=chip.getBoundingClientRect();S.cfgOpen=true;R();await w(300);const el=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);o.sheetTop=!!(el&&el.closest('.ov'));o.dbg=document.elementsFromPoint(r.left+r.width/2,r.top+r.height/2).slice(0,5).map(e=>e.tagName+'.'+e.className+':'+getComputedStyle(e).zIndex).join(' > ')}else o.sheetTop=true;
 o.z=+getComputedStyle(document.querySelector('.ov')).zIndex>46;
 return o});
console.log(JSON.stringify(r));
console.log('ERRORS:',errs.length?errs.join('|'):'none',Object.entries(r).filter(e=>e[0]!=='dbg').every(e=>e[1])?'OK':'FALLO');
await b.close()})()
