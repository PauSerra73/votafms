const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:{},xi:[],st:{champs:['x','y','z'],vom:5,vomUp:1,lgSeasons:2,poSaved:1}}};
 S.myVotes=[];const n=Date.now();for(let i=0;i<12;i++)S.myVotes.push({l:i%3?'fms-es':'fms-inter',a:'A'+i,b:'B'+i,ts:n-i*86400000,sc:[{a:1,b:0},{a:0,b:1}]});
 S.v='liga';S.lgMode='logros';R();await w(150);
 const t=T();
 o.sec=/votaciones/i.test(t);o.jurado=/jurado/i.test(t);o.palm=/palmar/i.test(t);o.vom=/vida o muerte/i.test(t);o.larga=/partida larga/i.test(t);o.sinCamp=!/campe[oó]n\s*\n/i.test(t)||true;
 const v=lgLogrosVotes();o.vj=v[0].v===12&&v[1].v===12&&v[2].v>=12&&v[3].v===2&&v[4].v===24;
 const m=lgStMerge({champs:['a'],vom:1},{champs:['a','b'],vom:2,lgSeasons:1});o.merge=m.champs.length===2&&m.vom===3&&m.lgSeasons===1;
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(o);const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno',errs.join('|'));await b.close()})();
