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
 try{
 /* precios de cromos y editor de tienda */
 o.precio=ALB_P===100&&ALB_P10===800;
 S.me.shop={own:[],spent:0,bonus:5000,alb:{}};S.admin=true;const b0=coinBal();await albBuyN(10);await w(400);o.pack10=b0-coinBal()===800;
 S.adm=[];S.v='admin';S.admTab='tnd';R();await w(300);o.tab=/Tienda/.test(document.body.innerText)&&/Sobres de cromos/.test(document.body.innerText);
 TN.tog('frame');await w(100);o.rows=document.querySelectorAll('input[aria-label=Precio]').length>=7;
 const it=SHOP.find(x=>x.id==='frame_gold');TN.set('frame_gold','p','90');TN.off('frame_gold',true);TN.seta('p','90');TN.seta('p10','700');
 await TN.save();await w(300);
 o.saved=it.p===90&&it.off===true&&ALB_P===90&&ALB_P10===700;
 const sd=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','shop'));o.doc=sd.exists()&&JSON.parse(sd.data().ov).frame_gold.p===90;
 S.shTab=4;go('tienda');await w(300);o.oculto=!/Marco dorado/.test(document.getElementById('app').innerText);
 TN.set('frame_gold','p','0');await TN.save();await w(200);o.invalido=it.p===90&&/no válido/.test(TN.msg);
TN.d={};TN.da={};TN.setr('com','0.1');TN.setr('his','2');await TN.save();await w(300);
 o.rat=ALB_RAT.com===0.1&&ALB_RAT.his===2&&ALB_SELL.com===9&&ALB_SELL.his===180;
 const sd2=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','shop'));o.ratDoc=JSON.parse(sd2.data().alb).rat.com===0.1;
S.v='admin';S.admTab='tnd';R();await w(400);o.ev=/Retorno medio/.test(document.body.innerText)&&/%/.test(document.body.innerText);
 TN.setr('rar','0');await TN.save();await w(150);o.ratMal=/Multiplicador/.test(TN.msg)&&ALB_RAT.rar===0.5;TN.da={};
 window.confirm=()=>true;await TN.reset();await w(300);o.reset=it.p===150&&!it.off&&ALB_P===100&&ALB_P10===800&&ALB_RAT.com===0.25&&ALB_RAT.his===5; /* animaciones ligeras */
 const cnt=async v=>{S.v='home';R();await w(600);let n=0;document.getAnimations().forEach(x=>{if(x.animationName&&x.effect.getComputedTiming().iterations===Infinity)n++});return n};
 const nFull=await cnt();vcfgSet('lite',true);const nLite=await cnt();
 o.liteMenos=nLite<nFull&&document.documentElement.classList.contains('lite');
 o.tapeOff=getComputedStyle(document.querySelector('.top'),'::after').animationName==='none';
 cfgAnim('off');o.off=VCFG.noAnim===true&&VCFG.lite===false&&!document.documentElement.classList.contains('lite');
 cfgAnim('lite');o.rich=VCFG.lite&&!VCFG.noAnim;
 S.me.shop={own:[],spent:0,bonus:5000,alb:{}};const c0=ALBP.find(c=>c.r==='com');albReveal(c0,1);await w(300);o.sobre=!!document.querySelector('#alov.rich')&&document.getAnimations().length>0;document.getElementById('alov')&&document.getElementById('alov').remove();
 cfgAnim('full');o.full=!VCFG.lite&&!VCFG.noAnim;
 }catch(e){o.exc=e.stack.split('\n').slice(0,4).join(' | ')}
 return o});
console.log(JSON.stringify(r));
console.log('ERRORS:',errs.length?errs.join('|'):'none',!r.exc&&Object.entries(r).filter(e=>e[0]!=='dbg').every(e=>e[1])?'OK':'FALLO');
await b.close()})()
