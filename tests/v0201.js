const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:1100},permissions:[]});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip',String(Date.now()))}catch(e){}});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 const st=document.createElement('style');st.textContent='#lgov{display:none!important}';document.head.appendChild(st);
 await B.createUser('a1','pau',{},false);S.me={uid:'a1',u:'pau',shop:{own:[],spent:0}};S.myVotes=[];S.lgVotes=[];
 const l=L.find(x=>x.i==='es');
 const names=['Gazir','Sati','Chuty','Sweet Pain','Arkano','Bélico','Navas','Babi','Marithea','Pirry'];
 const rows=names.map((n,i)=>({n,pts:20-i*2,w:10-i,l:i,ptb:200-i*7,j:5}));
 document.getElementById('app').innerHTML='<div id="tt">'+tablaHTML(rows,l)+'</div>';await w(200);
 const cells=[...document.querySelectorAll('#tt .std.n')];const hs=cells.map(c=>Math.round(c.getBoundingClientRect().height));
 o.alturas=Math.max(...hs)-Math.min(...hs)<=2;o._hs=hs.join();o.pdm=document.querySelectorAll('#tt .pdm').length===3;
 o.tags=/play off campeonato/i.test(document.querySelector('#tt .stg.c').textContent)&&document.querySelectorAll('#tt .stg.d').length===1&&document.querySelectorAll('#tt .stg.p').length===1;
 o.sinPildora=!document.querySelector('#tt .stag');
 /* menú exportar */
 R();await w(200);
 const k=impReg({k:'t',lg:l,title:'',rows,live:true,last:'PTB'});
 impMenu(k);await w(200);const tx=document.body.innerText;o.menu=/descargar/i.test(tx)&&/Copiar imagen/i.test(tx);
 /* copiar con portapapeles simulado */
 let got=null;Object.defineProperty(navigator,'clipboard',{value:{write:async items=>{const it=items[0];const bl=await it.getType('image/png');got=bl}},configurable:true});
 window.ClipboardItem=window.ClipboardItem||class{constructor(o){this.o=o}async getType(t){return this.o[t]}};
 await impCopy(k);await w(600);o.copia=!!got&&got.type==='image/png'&&got.size>5000;o.cerrado=!S.impMenu;o.toast=!!document.querySelector('.cptoast');
 /* sin soporte */
 Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true});impMenu(k);await impCopy(k);await w(100);o.sinSoporte=/no permite/.test(S.impMsg||'');
 S.impMenu=null;
 /* descarga cierra el menú */
 impMenu(k);const orig=window.impGo;let called=0;window.impGo=async()=>{called++};impDl(k);o.dl=called===1&&!S.impMenu;
 /* venta de repetidas ligada al sobre */
 o.venta=ALB_P===100&&ALB_SELL.com===25&&ALB_SELL.rar===50&&ALB_SELL.epi===125&&ALB_SELL.leg===250&&ALB_SELL.his===500;
 const pp=ALB_P;ALB_P=60;o.ventaDin=ALB_SELL.com===15&&ALB_SELL.his===300;ALB_P=pp;
 S.me.shop={own:[],spent:0,bonus:0,alb:{[ALB[0].id]:3}};const rr=albReps();o.reps=rr.k===2&&rr.pr===2*ALB_SELL[ALB[0].r];
 return o});
console.log(JSON.stringify(r));
console.log('ERRORS:',errs.length?errs.join('|'):'none',Object.values(r).every(Boolean)?'OK':'FALLO');
await b.close()})()
