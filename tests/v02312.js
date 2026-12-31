const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.evaluate(()=>{openAuth('create');S.auth.email='nuevo@test.com';S.auth.un='nuevo1';S.auth.pw='secreto1';S.auth.pw2='secreto1';authSubmit()});await p.waitForTimeout(1800);
const o=await p.evaluate(()=>({me:!!S.me&&S.me.u==='nuevo1',saldo:S.me&&coinBal(),shop:S.me&&S.me.shop}));
const bad=[];if(!o.me)bad.push('cuenta');if(o.saldo!==1000)bad.push('saldo1000:'+o.saldo);if(!o.shop||o.shop.bonus!==1000)bad.push('bonus');
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
