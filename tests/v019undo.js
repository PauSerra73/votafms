const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','admin',{},true);S.me={uid:'a1',u:'admin',shop:{own:[],spent:0}};S.admin=true;S.adm=[];
 const ci=CAL.findIndex(e=>e.i==='cl'&&(e.b||[]).length>2),e=CAL[ci],n0=e.b.length,first=JSON.stringify(e.b[0]);
 S.v='admin';S.admTab='cal';S.a18=S.a18||{dr:{},lg:'es',open:null};R();await w(100);a18Open(ci);await w(150);
 a18DelB(ci,0);await w(100);o.del=e.b.length===n0-1;o.btns=!!document.querySelector('button[onclick="a18Undo()"]')&&!!document.querySelector('button[onclick="a18Discard()"]');
 a18Undo();await w(100);o.undo=e.b.length===n0&&JSON.stringify(e.b[0])===first;
 a18DelB(ci,0);a18DelB(ci,0);o.dos=e.b.length===n0-2;a18Undo();a18Undo();o.dos_u=e.b.length===n0&&JSON.stringify(e.b[0])===first;
 /* descartar: vuelve a lo publicado */
 await B.saveCal();a18DelB(ci,1);o.pend=CAL[ci].b.length===n0-1;await a18Discard();await w(300);o.disc=CAL[ci].b.length===n0&&!S.a18.dirty;
 /* jornada */
 const nj=CAL.length;a18DelJ(ci);o.dj=CAL.length===nj-1;a18Undo();o.dju=CAL.length===nj&&CAL[ci]&&CAL[ci].n===e.n;
 return o});
console.log(JSON.stringify(r));
const ok=Object.values(r).every(Boolean);console.log('ERRORS:',errs.length?errs.join('|'):'none',ok?'OK':'FALLO');await b.close()})()
