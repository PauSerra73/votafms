const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;try{
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);
 const LG=['es','ar','mx','cl','pe'],used=new Set(),lgx={};
 LG.forEach(id=>{const d=nlgDef(id),ids=nlgBest(d,ALBP.filter(c=>!used.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a)));ids.forEach(x=>used.add(x));lgx[id]=ids});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:9000,alb:al,xi:[],lgu:LG,lgx}};
 S.v='liga';S.lgMode='sandbox';S.lgSel=null;R();await w(150);
 o.chips=/FMS Inter/.test(T())&&document.querySelectorAll('.mls .albar button[onclick*=mlInterTog]').length===5&&document.querySelectorAll('.mls .albar button.on[onclick*=mlInterTog]').length===5;
 // por defecto entran las 5 (fase de grupos, ver v0278); quitamos la 1ª y quedan las 4 de los cortes clásicos
 await mlInterTog('es');await w(60);o.quitar=document.querySelectorAll('.mls .albar button.on[onclick*=mlInterTog]').length===4;
 o.eleg=JSON.stringify(shopS().ix)===JSON.stringify(['ar','mx','cl','pe']);
 mlGo();await w(200);const M=S.mlR;
 o.inter=M.inter&&M.n===5&&JSON.stringify(M.Iid)===JSON.stringify(['ar','mx','cl','pe'])&&!!M.champ;
 const L0=M.Ls.find(l=>l.id==='es'),L1=M.Ls.find(l=>l.id==='pe'),T4=SIM_TABLA(L1.s.players,L1.s.J.slice(0,2));
 o.marcaElegida=!!mlQual(M,L1,T4,1)&&mlQual(M,L0,SIM_TABLA(L0.s.players,L0.s.J.slice(0,2)),1)===null;
 o.campeonDeElegidas=M.Iid.includes(M.champ.lg);
 o.clasificados=[...(M.tag[1]||[]),...(M.tag[2]||[])].every(id=>M.Iid.includes(M.byId[id].lg))&&[...(M.tag[1]||[]),...(M.tag[2]||[])].length===16;
 mlExit();await w(250);
 await mlInterTog('ar');await w(60);mlGo();await w(150);o.sinInter=!S.mlR.inter&&S.mlR.champ===null;mlExit();await w(250);
 await mlInterTog('es');await mlInterTog('ar');await w(60);o.sinTope=shopS().ix.length===5;
}catch(e){o.ERR=e.message+e.stack}return o});
console.log(o);const bad=Object.entries(o).filter(([k,v])=>v!==true);console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno',errs.join('|'));await b.close()})();
