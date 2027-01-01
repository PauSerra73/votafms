const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms)),T=()=>document.body.innerText;
 await B.createUser('a1','gerard',{},true);const al={};ALB.forEach(c=>al[c.id]=1);const LG=['es','ar','mx'],lgx={},usedLx=new Set();LG.forEach(id=>{const ids=nlgBest(nlgDef(id),ALBP.filter(c=>!usedLx.has(c.id)).sort((a,b)=>cardOvr(b)-cardOvr(a)));ids.forEach(x=>usedLx.add(x));lgx[id]=ids});
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,bonus:0,alb:al,xi:[],lgu:LG,lgx}};
 o.curva=vrCoins(0)===0&&vrCoins(1e5)===25&&vrCoins(4e6)===158&&vrCoins(1e12)===800&&vrCoins(-5)===0;
 // liga única: cobra 1 vez al día
 S.v='liga';S.lgMode='sandbox';S.lgSel='es';R();await w(50);
 const b0=coinBal();simGo();simEnd();await w(150);
 const r1=S.simR,c1=vrCoins(SIM_VW(r1));
 o.cobra=r1.pay&&r1.pay.paid===true&&r1.pay.coins===c1&&c1>0&&coinBal()===b0+c1&&/monedas por las visitas/i.test(T())&&shopS().vr.l.join()==='es';
 const b1=coinBal();simGo();simEnd();await w(150);
 o.unaVez=S.simR.pay.paid===false&&S.simR.pay.already===true&&coinBal()===b1&&/ya has cobrado/i.test(T());
 simExit();
 // otra liga sí cobra
 S.lgSel='ar';R();await w(50);const b2=coinBal();simGo();simEnd();await w(150);
 o.otra=S.simR.pay.paid&&coinBal()===b2+S.simR.pay.coins&&shopS().vr.l.join()==='es,ar';simExit();
 // rápida
 S.lgSel=null;S.lgMode='rapida';S.me.shop.xi=ALBP.slice(0,10).map(c=>c.id);R();await w(50);const b3=coinBal();simGo();simEnd();await w(150);
 o.rapida=(S.simR.pay?S.simR.pay.coins===0:true)&&coinBal()===b3&&!(shopS().vr.l||[]).includes('rapida');simExit();
 // al día siguiente vuelve a cobrar
 S.me.shop={...S.me.shop,vr:{d:'2000-01-01',l:['es','ar','rapida']}};S.lgMode='sandbox';S.lgSel='es';R();await w(50);const b4=coinBal();simGo();simEnd();await w(150);
 o.dia=S.simR.pay.paid&&coinBal()===b4+S.simR.pay.coins&&shopS().vr.d!=='2000-01-01'&&shopS().vr.l.join()==='es';simExit();
 // multiliga: cobra solo las ligas no cobradas hoy (es ya cobrada)
 S.lgSel=null;R();await w(50);const b5=coinBal();mlGo();mlEnd();await w(300);
 const P=S.mlR.pay;o.multi=Array.isArray(P)&&P.length===3&&P.find(x=>x.k==='es').already&&P.filter(x=>x.paid).length===2&&coinBal()===b5+P.filter(x=>x.paid).reduce((t,x)=>t+x.coins,0)&&/monedas por/i.test(T())&&/Ya cobrado hoy/i.test(T());
 mlExit();
 // paso a paso hasta el final también cobra
 S.me.shop={...S.me.shop,vr:{d:'2000-01-01',l:[]}};S.lgMode='sandbox';S.lgSel='mx';R();await w(50);const b6=coinBal();simGo();for(let i=0;i<10;i++){simRev(99);simNext()}await w(150);
 o.pasoAPaso=S.simR.pay&&S.simR.pay.paid&&coinBal()===b6+S.simR.pay.coins;
 return o});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
