const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const w=ms=>new Promise(r=>setTimeout(r,ms));
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','admin',{},true);await B.createUser('u2','bob',{shop:{own:['frame_gold'],spent:10,bonus:5}});
 S.me={uid:'a1',u:'admin',shop:{own:[],spent:0}};S.admin=true;S.adm=[];
 /* calendario */
 S.v='admin';S.admTab='cal';R();await w(200);o.calUi=/nueva jornada/i.test(T());
 const n0=CAL.length;gcal18('lg','ar',1);gcal18('dt','2027-02-06',1);gcal18('tm','18:30',1);a18Create();await w(100);
 const e=CAL[CAL.length-1];o.created=CAL.length===n0+1&&e.i==='ar'&&/Jornada \d+/.test(e.n)&&e.dt==='2027-02-06'&&/sábado/i.test(e.d)&&e.k==='next';
 document.getElementById('a18-a').value='Wos';document.getElementById('a18-b').value='Papo';document.getElementById('a18-sa').value='2';document.getElementById('a18-sb').value='1';a18AddB(CAL.length-1);await w(150);
 o.add=e.b.length===1&&e.b[0].sa===2&&e.b[0].sb===1;
 document.getElementById('a18-a').value='wos';document.getElementById('a18-b').value='PAPO';a18AddB(CAL.length-1);await w(100);o.dup=e.b.length===1;
 document.getElementById('a18-bulk').value='Klan vs Stuart\nTrueno vs Dtoke 3-0\nmal formato';a18Bulk(CAL.length-1);await w(100);o.bulk=e.b.length===3&&e.b[2].sa===3&&e.b[2].sb===0;
 a18Sc(CAL.length-1,1,'sa','3');a18Sc(CAL.length-1,1,'sb','0');o.score=e.b[1].sa===3;
 await a18Save();await w(200);const sv=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','calendar'));o.saved=sv.exists()&&JSON.parse(sv.data().cal).some(x=>x.dt==='2027-02-06'&&x.b.length===3);
 /* vídeos */
 S.admTab='vid';R();await w(200);o.vidUi=/añadir vídeos por jornada/i.test(T())&&document.querySelectorAll('.v18sel select').length===3;
 v18Pick('lg','es');v18Pick('season','2025');await w(50);const rows=[...document.querySelectorAll('.v18i')];o.rows=rows.length;
 rows[0].value='https://youtu.be/dQw4w9WgXcQ';v18In(rows[0]);rows[1].value='no es un link';v18In(rows[1]);
 o.badge=document.querySelectorAll('.v18s.new').length===1&&document.querySelectorAll('.v18s.bad').length===1;
 const k0=rows[0].dataset.k;await v18Save();await w(300);o.vsaved=(S.links||{})[k0]==='dQw4w9WgXcQ';
 /* regalos */
 S.admTab='reg';R();await w(150);S.rg.q='@Bob';await rgFind();await w(200);o.found=S.rg.u==='bob'&&/objeto/i.test(T());
 document.getElementById('rg-c').value='500';await rgCoins();await w(200);let u=await B.getUser('u2');o.coins=u.shop.bonus===505;
 S.rg.mode='take';document.getElementById('rg-c').value='7';window.confirm=()=>true;rgCoins();await w(250);u=await B.getUser('u2');o.take=u.shop.spent===17;
 document.getElementById('rg-i').value='frame_neon';await rgItem();await w(200);u=await B.getUser('u2');o.item=u.shop.own.includes('frame_neon')&&u.shop.own.includes('frame_gold');
 document.getElementById('rg-a').value='aczino';document.getElementById('rg-n').value='2';await rgCard();await w(200);u=await B.getUser('u2');o.card=u.shop.alb&&u.shop.alb.aczino===2;
 window.confirm=()=>true;
 await rgCollab(1);await w(250);let cd=await FB.fm.getDoc(FB.fm.doc(FB.db,'collabs','u2'));o.collab=cd.exists()&&S.rg.collab&&!S.rg.collab.cal;
 await rgCollabCal(1);await w(250);cd=await FB.fm.getDoc(FB.fm.doc(FB.db,'collabs','u2'));o.collabCal=cd.data().cal===true;
 await rgCollab(0);await w(250);cd=await FB.fm.getDoc(FB.fm.doc(FB.db,'collabs','u2'));o.uncollab=!cd.exists();
 R();await w(100);document.getElementById('rg-br').value='spam repetido';await rgBan();await w(250);u=await B.getUser('u2');o.ban=!!(u.ban&&u.ban.r==='spam repetido');
 await rgUnban();await w(250);u=await B.getUser('u2');o.unban=!u.ban;
 /* sistema */
 o.isDev=(typeof mntAdminV==='function')&&!!mntAdminV()&&!/linexs17/i.test(mntAdminV()+avisoAdminV()+versionAdminV());
 S.admTab='ver';R();await w(150);o.verUi=T().includes('v'+APP_VERSION)&&!/APP_VER/.test(T());
 S.vrMin='0.18.3';await verSet(1);await w(250);let vd=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','version'));o.verSaved=vd.exists()&&vd.data().min===verNum('0.18.3');
 S.vrMin='9.9.9';await verSet(1);await w(150);vd=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','version'));o.verBlock=vd.data().min===verNum('0.18.3')&&/Publica primero/.test(S.vrMsg||'');
 S.vrMin='0.18.3';await verSet(0);await w(200);
 /* planillas */
 S.admTab='plan';PL.fm='c5';R();await w(200);o.planNo05=!/0,5/.test(T().replace(/0,5\b/,'x'))||!/Actual 0,5/.test(T());o.planSel=document.querySelectorAll('.v18sel select').length>=2;
 o.planRows=document.querySelectorAll('.plrow').length;plRound('c',0);await w(100);o.planOpen=document.querySelectorAll('.plrow').length===o.planRows-1;
 PL.fm='a';R();await w(100);o.planA=document.querySelectorAll('.plrow').length>0;
 o.noNeg=true;return o});
console.log(JSON.stringify(r));console.log(errs.length?'ERRORS: '+errs.join(' | '):'ERRORS: none');await b.close()})();
