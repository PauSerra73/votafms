const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();
await p.addInitScript('window.__V='+require('fs').readFileSync('/tmp/myvotes.json','utf8'));
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{const o={};
 try{const r=splitDups(window.__V);o.keep=r.keep.length;o.dups=r.dups.length}catch(e){o.splitErr=e.message+' '+(e.stack||'').split('\n')[1]}
 try{S.me={uid:'c8b7bac9',u:'x',shop:{own:[],spent:0}};B.votesOfUser=async()=>window.__V;const m=await cleanMine();o.mine=m.length}catch(e){o.cleanErr=e.message}
 try{await refreshFriends();o.fr='ok'}catch(e){o.frErr=e.message}
 return o});
console.log(JSON.stringify(r));await b.close()})()
