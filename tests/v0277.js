const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','gerard',{},true);await B.createUser('b2','otro',{},true);
 const docs=async c=>{const fm=FB.fm;const s=await fm.getDocs(fm.collection(FB.db,c));return s.docs.map(d=>Object.assign({id:d.id},d.data()))};
 const add=async(cq,y,a,b2)=>{lbNew();S.lb.f.nc={n:cq,c:'España',lg:'',img:''};Object.assign(S.lb.f,{y,fs:'Nacional',r:'Final',a,b:b2});
  const ex=(S.lb.data.comps||[]).find(c=>c.n===cq);if(ex){S.lb.f.nc=null;S.lb.f.cid=ex.id}
  await lbSave();await w(250);S.v='libre';S.lb.mode='list'};
 // usuario normal crea datos
 S.me={uid:'b2',u:'otro',shop:{own:[],spent:0,alb:{}}};S.admin=false;
 go('libre');await w(400);
 await add('Red Bull','2024','Aczino','Chuty');await add('Red Bull Batalla','2023','Skone','Mnak');await add('Red Bull Batalla','2024','Sweet Pain','Gazir');
 let cs=await docs('comps'),ls=await docs('libres');o.base=cs.length===2&&ls.length===3;
 // no admin: sin botones y acciones bloqueadas
 go('libre');await w(300);const rb=cs.find(c=>c.n==='Red Bull');lbComp(rb.id);R();await w(50);
 o.noAdminUI=!document.querySelector('button[title="Editar batalla"]')&&!/editar competición/i.test(document.body.innerText);
 lbEdC(rb.id);o.noAdminBloq=S.lb.mode!=='edc';
 // admin
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,alb:{}}};go('libre');await w(300);S.admin=true;S.lb.comp=rb.id;R();await w(50);
 o.adminUI=!!document.querySelector('button[title="Editar batalla"]')&&/editar competición/i.test(document.body.innerText);
lbEdC(rb.id);await w(50);o.edcVista=S.lb.mode==='edc'&&/fusionar con otra competición/i.test(document.body.innerText);
 S.lb.ec.n='Red Bull Internacional';S.lb.ec.c='México';await lbEdCSave();await w(100);
 cs=await docs('comps');ls=await docs('libres');const rc=cs.find(c=>c.id===rb.id);
 o.renombra=rc.n==='Red Bull Internacional'&&rc.c==='México'&&ls.filter(x=>x.comp===rb.id).every(x=>x.cn==='Red Bull Internacional')&&S.lb.mode==='list';
 // nombre duplicado rechazado
 const rbb=cs.find(c=>c.n==='Red Bull Batalla');lbEdC(rb.id);S.lb.ec.n='Red Bull Batalla';await lbEdCSave();o.dupNo=/Ya existe/.test(S.lb.ec.err)&&(await docs('comps')).find(c=>c.id===rb.id).n==='Red Bull Internacional';
 // borrar con batallas: rechazado
 await lbEdCDel();o.delConBat=/Tiene batallas/.test(S.lb.ec.err)&&(await docs('comps')).length===2;
 // fusionar
 S.lb.ec.mg=rbb.id;await lbEdCMerge();await w(100);
 cs=await docs('comps');ls=await docs('libres');o.fusiona=cs.length===1&&cs[0].id===rbb.id&&ls.length===3&&ls.every(x=>x.comp===rbb.id&&x.cn==='Red Bull Batalla');
 // editar batalla
 const bt=ls.find(x=>x.a==='Aczino');lbEdB(bt.id);await w(50);o.edbVista=S.lb.mode==='edb'&&S.lb.eb.a==='Aczino';
 Object.assign(S.lb.eb,{a:'Aczino G',fs:'Repesca',y:'2022',yt:'dQw4w9WgXcQ',r:'Octavos'});await lbEdBSave();await w(100);
 let n=(await docs('libres')).find(x=>x.id===bt.id);o.editaBat=n.a==='Aczino G'&&n.fs==='Repesca'&&n.y===2022&&n.yt==='dQw4w9WgXcQ'&&n.r==='Octavos';
 lbEdB(bt.id);S.lb.eb.fs='';await lbEdBSave();o.valFase=/Elige la fase/.test(S.lb.eb.err);S.lb.eb.fs='Otro';S.lb.eb.y='12';await lbEdBSave();o.valAnio=/año válido/.test(S.lb.eb.err);
 S.lb.eb.y='2022';S.lb.eb.yt='http://x.com';await lbEdBSave();o.valYt=/YouTube/.test(S.lb.eb.err);
 // admin puede cambiar fase de ajena y borrar ajena
 S.lb.mode='list';await lbFase(bt.id,'Regional');o.faseAjena=(await docs('libres')).find(x=>x.id===bt.id).fs==='Regional';
 await lbDel(bt.id);ls=await docs('libres');o.borraAjena=ls.length===2;
 // borrar competición vacía
 const e2={n:'Vacía',nk:'vacia',c:'',lg:'',img:'',uid:'a1',u:'gerard',ts:1};const ref=await FB.fm.addDoc(FB.fm.collection(FB.db,'comps'),e2);S.lb.data.comps.push(Object.assign({id:ref.id},e2));
 lbEdC(ref.id);await lbEdCDel();await w(100);o.borraVacia=(await docs('comps')).length===1&&S.lb.mode==='list';
 // no admin no borra ajena
 S.admin=false;S.me={uid:'zz',u:'z',shop:{own:[],spent:0,alb:{}}};const id2=ls[0].id;await lbDel(id2);o.noBorraAjena=(await docs('libres')).length===2;
 // monedas por batallas libres compartidas: 50 (una vez por batalla, mismos límites)
 {S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0}};const T=1e12,m=400000;
  const mk=(id,ex)=>Object.assign({id,uid:'a1',a:'A'+id,b:'B'+id,temp:'2026',ts:T,free:true,lb:'L'+id},ex||{});
  S.myVotes=[mk('1',{ts:T}),mk('2',{ts:T+m}),mk('2b',{ts:T+2*m,lb:'L2'}),mk('3',{ts:T+3*m,lb:''}),{id:'l1',uid:'a1',l:'es',a:'Z',b:'Y',temp:'2026',ts:T+4*m,free:false}];
  o.coinLibre=coinOf(mk('9'))===50&&coinOf(mk('9',{lb:''}))===0&&coinOf(mk('9',{imp:1}))===0;
  S._cev=null;o.coinTotal=coinsEarned()===50+50+85;   // L1 + L2 (la repetida no) + liga; la libre sin lb no
  o.coinBoost=(()=>{const _b=window.boostAt;window.boostAt=()=>true;const r=coinOf(mk('9'));window.boostAt=_b;return r===100})();
  const many=[];for(let i=0;i<25;i++)many.push(mk('d'+i,{ts:T+i*m}));S.myVotes=many;S._cev=null;o.coinTope=coinsEarned()===20*50;
  S.shopHow=true;go('tienda');await w(200);o.coinTexto=/Batalla libre/i.test(document.body.innerText)&&/\+50/.test(document.body.innerText)}
 window.__o=o;return o});
console.log('KEYS',JSON.stringify(o));
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
