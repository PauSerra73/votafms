const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:1000}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','admin',{},true);S.me={uid:'a1',u:'admin',shop:{own:[],spent:0}};S.admin=true;
 o.sinEdit=true;
 const ci=CAL.findIndex(e=>e.i==='cl'&&(e.b||[]).length>1);const e=CAL[ci];
 S.lg='cl';S.season='2026';S.v='lg';S.lgVotes=[];S.myVotes=[];R();await w(300);
 o.btn=/editar liga/i.test(document.body.innerText);
 edToggle();await w(300);o.pens=document.querySelectorAll('.edpen').length>=2;
 o.jpen=document.querySelectorAll('.edjr').length>=1;
 /* exhibición 2026 */
 const b0=batOf(e,e.b[0]);const A=b0.a,Bn=b0.b;
 edBat('c',ci,0);await w(200);o.sheet=!!document.getElementById('edA');
 document.getElementById('edEx').checked=true;document.getElementById('edXA').value='Zample';
 await edSaveBat();await w(300);
 const nb=batOf(e,e.b[0]);o.ex=nb.ex===1&&nb.xa==='Zample';
 o.exh=exhSet('cl','2026').has([nrm(A),nrm(Bn)].sort().join('|'));
 o.tag=/EXH/.test(document.body.innerText);
 /* sustituto igual a rival se rechaza */
 edBat('c',ci,0);await w(150);document.getElementById('edXA').value=Bn;await edSaveBat();await w(150);o.subMal=/distinto/.test((document.getElementById('ederr')||{}).textContent||'');edClose();
 /* renombrar */
 edBat('c',ci,1);await w(150);const o1=batOf(e,e.b[1]);document.getElementById('edA').value='Zzmc Nuevo';await edSaveBat();await w(300);
 o.ren=batOf(CAL[ci],CAL[ci].b[1]).a==='Zzmc Nuevo'&&ED.names.cl[nrm(o1.a)][0]==='Zzmc Nuevo';
 const vf=vFix({l:'cl',temp:'2024',a:o1.a,b:'X',key:'cl|'+o1.a+'|X',uid:'u'});o.vfix=vf.a==='Zzmc Nuevo'&&vf.key==='cl|Zzmc Nuevo|X';
 o.alts=edAlts('cl|Zzmc Nuevo|X').includes('cl|'+o1.a+'|X');
 const sd=await FB.fm.getDoc(FB.fm.doc(FB.db,'config','edits'));o.saved=sd.exists()&&JSON.parse(sd.data().ed).names.cl[nrm(o1.a)][0]==='Zzmc Nuevo';
 /* temporada pasada: exhibición + alias en datos */
 const k=Object.keys(SEASON_JOR).find(x=>x.startsWith('cl|')&&SEASON_JOR[x].some(j=>j.b.length));const ji=SEASON_JOR[k].findIndex(j=>j.b.length);const bb=SEASON_JOR[k][ji].b[0];
 const [lg,tm]=k.split('|');S.season=tm;R();await w(200);
 edBat('s',lg,tm,ji,0);await w(150);document.getElementById('edEx').checked=true;await edSaveBat();await w(300);
 o.pastEx=SEASON_JOR[k][ji].b[0][2]===true&&ED.ex[k+'|'+ji+'|0']===1;
 edBat('s',lg,tm,ji,0);await w(150);document.getElementById('edEx').checked=false;await edSaveBat();await w(300);
 o.pastOff=SEASON_JOR[k][ji].b[0][2]!==true&&!(k+'|'+ji+'|0' in ED.ex);
 /* alias en vídeos */
 const lk={};lk['2026|cl|'+o1.a+'|'+o1.b]='https://youtu.be/x';edLinks(lk);o.link=lk['2026|cl|Zzmc Nuevo|'+o1.b]==='https://youtu.be/x';
 /* jornada */
 edJor(ci);await w(150);document.getElementById('edJn').value='Jornada Test';document.getElementById('edJb').value='Aa Uno vs Bb Dos';await edSaveJor();await w(300);
 o.jor=CAL[ci].n==='Jornada Test'&&CAL[ci].b.includes('Aa Uno vs Bb Dos');
 /* quitar */
 const n0=CAL[ci].b.length;edBat('c',ci,CAL[ci].b.length-1);await w(150);await edDelBat();await w(200);o.del=CAL[ci].b.length===n0-1;
 return o});
console.log(JSON.stringify(r));
console.log('ERRORS:',errs.length?errs.join('|'):'none',Object.values(r).every(Boolean)?'OK':'FALLO');
await b.close()})()
