const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:900}});
 await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
 const p=await ctx.newPage();const errs=[];
 p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
 await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
 const r=await p.evaluate(()=>{
  const V=(uid,a,bb,temp,x={})=>({uid,l:'es',a,b:bb,temp,...x});
  S.comm5={es:[V('u1','A','B','2026'),V('u1','A','B','2026'),V('u1','C','D','2019'),V('u1','E','F','2025',{free:true}),V('u1','G','H','2024',{imp:1,x:1}),V('u2','A','B','2023'),V('u2','C','D','2018')],ar:[],mx:[],cl:[],co:[],rl:[],wc:[]};
  S.users=[{uid:'u1',u:'Ana'},{uid:'u2',u:'Beto'}];
  return {rank:ptsRank().map(x=>x.u+':'+x.pts+'/'+x.n),html:ptsCard().includes('Ranking de puntos')}});
 console.log(JSON.stringify(r));
 console.log('ERRORS:',errs.length?errs.join('\n'):'none');await b.close()})();
