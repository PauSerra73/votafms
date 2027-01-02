const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1500);
const fail=[];const ck=(k,v)=>{if(!v)fail.push(k)};
const open=async()=>{await p.evaluate(()=>{S.lg='es';start({a:'Aczino',b:'Chuty',xa:'',xb:'',j:'',y:'dQw4w9WgXcQ'});chooseFmt('actual')});await p.waitForTimeout(400)};
await open();
ck('sinGuardado',await p.evaluate(()=>!/start=/.test(document.getElementById('vpf').src)));
// el reproductor manda su tiempo
const msg=(t,extra)=>p.evaluate(([t,extra])=>{const f=document.getElementById('vpf');window.dispatchEvent(new MessageEvent('message',{origin:'https://www.youtube-nocookie.com',source:f.contentWindow,data:JSON.stringify({event:'infoDelivery',info:Object.assign({currentTime:t,duration:600,playerState:1},extra||{})})}))},[t,extra]);
await msg(125.7);
ck('guarda',await p.evaluate(()=>vposGet('dQw4w9WgXcQ')===125));
// mensaje de otro origen se ignora
await p.evaluate(()=>{const f=document.getElementById('vpf');window.dispatchEvent(new MessageEvent('message',{origin:'https://evil.com',source:f.contentWindow,data:JSON.stringify({event:'infoDelivery',info:{currentTime:400,duration:600}})}))});
ck('origen',await p.evaluate(()=>vposGet('dQw4w9WgXcQ')===125));
// salir y volver
await p.evaluate(()=>go('home'));await p.waitForTimeout(300);
await open();
ck('retoma',await p.evaluate(()=>/[?&]start=125(&|$)/.test(document.getElementById('vpf').src)));
ck('unSoloStart',await p.evaluate(()=>(document.getElementById('vpf').src.match(/start=/g)||[]).length===1));
// persiste entre recargas
ck('ls',await p.evaluate(()=>/dQw4w9WgXcQ/.test(localStorage.getItem('vfms_vpos')||'')));
// al final del vídeo se borra
await p.waitForTimeout(2600);await msg(595);
ck('finBorra',await p.evaluate(()=>vposGet('dQw4w9WgXcQ')===0));
// respeta el start de la batalla si el guardado es menor
await p.evaluate(()=>vposSet('abcdefghijk',30));
ck('menorQueStart',await p.evaluate(()=>/start=90/.test(ytQ('abcdefghijk@90',0))&&!/start=30/.test(ytQ('abcdefghijk@90',0))));
ck('mayorQueStart',await p.evaluate(()=>/start=30/.test(ytQ('abcdefghijk@10',0))&&(ytQ('abcdefghijk@10',0).match(/start=/g)||[]).length===1));
ck('finMarcado',await p.evaluate(()=>!/start=30/.test(ytQ('abcdefghijk@10-32',0))));
// caché
await p.evaluate(()=>{S.cfgOpen=true;R()});await p.waitForTimeout(200);
ck('btnCache',await p.evaluate(()=>/limpiar cach[eé]/i.test(document.body.innerText)));
ck('fnCache',await p.evaluate(()=>typeof clearAppCache==='function'));
ck('version',await p.evaluate(()=>APP_VERSION==='0.27.10'));
console.log('FALLAN:',fail.length?fail.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
