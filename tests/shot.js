const {chromium}=require('playwright');
(async()=>{const out=process.argv[2]||'/tmp/s.png',js=process.argv[3]||'';const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900},deviceScaleFactor:2});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();p.on('pageerror',e=>console.log('PAGEERR',e.message));p.on('console',m=>{if(/DBG/.test(m.text()))console.log(m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
await p.evaluate(async(js)=>{const w=ms=>new Promise(r=>setTimeout(r,ms));await B.createUser('a1','admin',{},true);S.me={uid:'a1',u:'admin',shop:{own:[],spent:0,bonus:5000,alb:{},xi:[]}};S.admin=true;S.unread=3;R();await w(300);if(js)await eval('(async()=>{'+js+'})()');await w(400)},js);
p.on('console',m=>{if(/DBG/.test(m.text()))console.log(m.text())});await p.screenshot({path:out});await b.close()})();
