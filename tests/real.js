const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
 await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>{const o={};
  for(const [lg,tv] of [['es','2026'],['es','2025'],['co','2026'],['ar','2026']]){
   try{const rv=realVotes(lg,tv);const st=standings(lg,rv,tv);o[lg+tv]={n:rv.length,top:st.slice(0,3).map(x=>x.n+':'+x.pts+'/'+x.w+'-'+x.l)}}catch(e){o[lg+tv]='ERR '+e.message}}
  S.me={uid:'u',u:'x'};S.lgVotes=[];S.lg='es';S.tbSrc={};S.tbSrc['es|'+curSeason('es')]='real';S.tbSrcO=true;
  o.html=standingsCard(L.find(x=>x.i==='es')).includes('Tabla real');return o});
 console.log(JSON.stringify(r));console.log('ERRORS:',errs.length?errs.join('\n'):'none');await b.close()})();
