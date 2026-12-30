const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText.toLowerCase();
 await B.createUser('a1','admin',{},true);S.me={uid:'a1',u:'admin',shop:{own:[],spent:0}};S.admin=true;S.adm=[];
 /* migración de marcadores antiguos a puntos */
 const ci=CAL.findIndex(e=>e.i==='es');const e=CAL[ci];
 e.b=[{a:'Aaa',b:'Bbb',sa:5,sb:2,pa:7,pb:6,rp:1},{a:'Ccc',b:'Ddd',sa:1,sb:4},{a:'Eee',b:'Fff',sa:3,sb:3},'Ggg vs Hhh'];
 calMig();
 o.mig=e.b[0].qa===2&&e.b[0].qb===1&&!('sa' in e.b[0])&&!('rp' in e.b[0])&&e.b[1].qa===0&&e.b[1].qb===3&&e.b[2].qa==null&&typeof e.b[3]==='string';
 o.batOf=batOf(e,e.b[0]).rp===1&&batOf(e,e.b[1]).rp===0&&!('sa' in batOf(e,e.b[0]));
 const rv=realVotes('es','2026');const r0=rv.find(x=>x.a==='Aaa'),r1=rv.find(x=>x.a==='Ccc');
 o.rv=rv.length>=2&&r0.rl===1&&r0.rw==='a'&&r0.rk==='r'&&r0.pa===7&&r1.rw==='b'&&r1.rk==='d'&&r1.pa===0&&!rv.some(x=>x.a==='Eee');
 /* pestañas: solo Jornadas (sin Calendario ni Videos) */
 o.tabs=ADM_TABS.some(x=>x[0]==='jor')&&!ADM_TABS.some(x=>x[0]==='cal'||x[0]==='vid');
 S.v='admin';S.admTab='jor';R();await w(150);
 o.ui=/editor de jornadas/.test(T())&&document.querySelectorAll('.jedj').length>=1;
 o.noMarc=!/marc\./.test(T());
 /* 2026: abrir jornada y editar */
 jedSet('lg','es');jedSet('season','2026');await w(50);jedOpen(ci);await w(100);
 o.body=!!document.querySelector('.jedbody')&&document.querySelectorAll('.jedb').length===4;
 jedDate(ci,'2027-03-20');jedCity(ci,'Valencia');jedRes(ci,3,'3-0');jedPtb(ci,3,'8','6,5');jedEx(ci,2,true);jedSub(ci,0,'xa','Zample');
 o.set=e.dt==='2027-03-20'&&e.s==='Valencia'&&e.b[3].qa===3&&e.b[3].pa===8&&e.b[3].pb===6.5&&e.b[2].ex===1&&e.b[0].xa==='Zample'&&G_()===true;
 function G_(){return S.jed.dc===true}
 jedSub(ci,0,'xb','Aaa');o.subBad=!e.b[0].xb&&/distinto/.test(S.jed.msg);
 o.exNoScore=!realVotes('es','2026').some(x=>x.a==='Eee');
 /* añadir y quitar batalla */
 document.getElementById('jed-a').value='Iii';document.getElementById('jed-b').value='Jjj';jedAdd(ci);await w(80);
 o.add=e.b.length===5&&e.b[4].a==='Iii';
 jedOpen(ci);jedOpen(ci);await w(50);
 jedDel(ci,4);o.del=e.b.length===4;
 await jedSave();await w(200);
 const sv=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','calendar'));const cal=JSON.parse(sv.data().cal);const sj=cal.find(x=>x.dt==='2027-03-20');
 o.saved=!!sj&&sj.b[3].qa===3&&sj.b[3].pb===6.5&&!JSON.stringify(sj).includes('"sa"')&&!S.jed.dc;
 /* temporada pasada */
 jedSet('season','2025');await w(50);const J=SEASON_JOR['es|2025'];jedOpen(0);await w(100);
 o.pastUi=document.querySelectorAll('.jedb').length===J[0].b.length&&!document.querySelector('.jed-xa')&&!!document.querySelector('.jed-c');
 const n0=J[0].b.length,b0=J[0].b[0];
 jedDate(0,'2025-02-15');jedCity(0,'Madrid');
 o.pdate=/15 de febrero de 2025/.test(J[0].fecha)&&J[0].ciudad==='Madrid'&&ED.jor['es|2025|0'].dt==='2025-02-15';
 jedRes(0,0,'2-1');jedPtb(0,0,'7,5','7');
 const pr=realVotes('es','2025').find(x=>x.a===b0[0]&&x.b===b0[1]);
 o.pres=!!pr&&pr.qa===undefined&&pr.ta===2&&pr.rw==='a'&&pr.rk==='r'&&pr.pa===7.5&&pr.pb===7;
 jedRes(0,0,'');jedPtb(0,0,'','');o.pclear=!realVotes('es','2025').some(x=>x.a===b0[0]&&x.b===b0[1]&&x.rw==='a'&&x.pa===7.5);
 jedEx(0,1,true);o.pex=J[0].b[1][2]===true;
 document.getElementById('jed-a').value='Nuevo1';document.getElementById('jed-b').value='Nuevo2';jedAdd(0);o.padd=J[0].b.length===n0+1;
 jedDel(0,n0);o.pdel=J[0].b.length===n0;
 /* un enlace se guarda al momento */
 const key=linkKeyV('es','2025',b0[0],b0[1],b0[3]);await jedLink(0,0,key,'https://youtu.be/dQw4w9WgXcQ');o.link=(S.links||{})[key]==='dQw4w9WgXcQ'&&S.jed.lk[key]==='ok';
 await jedLink(0,0,key,'no es un link');o.linkBad=S.jed.lk[key]==='bad';
 await jedSave();await w(200);
 const ev=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','edits'));const ed=JSON.parse(ev.data().ed);
 o.edSaved=!!ed.jor['es|2025|0']&&ed.jor['es|2025|0'].ciudad==='Madrid'&&ed.jor['es|2025|0'].b[1][2]===true&&Array.isArray(ed.res)===false;
 /* recargar edits: se aplican sobre SEASON_JOR */
 const keep=JSON.stringify(ED.jor['es|2025|0']);J[0].ciudad='X';J[0].b=[];ED.jor=ed.jor;ED.res=ed.res||{};edApply();
 o.reapply=J[0].ciudad==='Madrid'&&J[0].b.length===n0&&J[0].b[1][2]===true;
 /* renombrar MC */
 const cur=J[0].b[0][0];document.getElementById('jed-ro').value=cur;document.getElementById('jed-rn').value='Zzz Nuevo';jedRename();await w(80);
 o.ren=J[0].b[0][0]==='Zzz Nuevo'&&ED.names.es[nrm(cur)][0]==='Zzz Nuevo'&&S.jed.de===true;
 /* pantalla de liga: botón del editor */
 S.v='lg';S.lg='es';R();await w(150);o.lgBtn=!!document.querySelector('.edbar button[onclick="jedGo()"]');
 jedGo();await w(150);o.go=S.v==='admin'&&S.admTab==='jor'&&S.jed.lg==='es';
 /* un no-admin sin permiso no ve nada */
 S.admin=false;S.collabCal=false;o.perm=/no tienes permiso/i.test((()=>{const d=document.createElement('div');d.innerHTML=jedV();return d.textContent})());
 return o});
console.log(JSON.stringify(r));
const bad=Object.entries(r).filter(x=>!x[1]).map(x=>x[0]);console.log('FALLAN:',bad.join(',')||'ninguno');
console.log('ERRORS:',errs.length?errs.join('|'):'none',bad.length?'FALLO':'OK');await b.close()})()
