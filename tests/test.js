const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:900}});
 const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message+' '+(e.stack||'').split('\n')[1]));p.on('console',m=>{if(m.type()==='error'&&!/ERR_TUNNEL|fonts.g/.test(m.text()))errs.push('CONSOLE '+m.text())});
 await p.goto('file:///home/claude/votafms/index.html');await p.waitForTimeout(2500);
 const txt=await p.evaluate(()=>document.getElementById('app').innerText.slice(0,400));
 console.log('APP TEXT:',txt.replace(/\n+/g,' | '));console.log('ERRORS:',errs.length?errs.join('\n'):'none');
 await p.screenshot({path:'/tmp/claude-0/shot.png'});await b.close()})();
