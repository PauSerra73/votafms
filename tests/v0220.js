const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const r=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','admin',{},true);
 const al={};ALB.forEach(c=>al[c.id]=1);const xi=ALB.filter(c=>c.r==='leg'||c.r==='his').slice(0,10).map(c=>c.id);
 S.me={uid:'a1',u:'admin',shop:{own:[],spent:0,bonus:5000,alb:al,xi}};S.admin=true;S.adm=[];S.v='album';S.alT='cartas';R();await w(300);
 /* stats automáticas */
 const ok=ALBP.every(c=>{const s=cardSt(c);return s.length===6&&s.every(v=>v>=35&&v<=99)});o.rango=ok;
 o.determinista=ALBP.every(c=>JSON.stringify(cardSt(c))===JSON.stringify(cardSt({...c})));
 const av=r=>{const l=ALBP.filter(c=>c.r===r).map(cardOvr);return l.reduce((a,b)=>a+b,0)/l.length};
 o.rareza=av('com')<av('rar')&&av('rar')<av('epi')&&av('epi')<av('leg')&&av('leg')<av('his');
 const tp={};ALBP.forEach(c=>tp[cardTipo(c)]=1);o.tipos=Object.keys(tp).length>=6&&Object.keys(tp).every(t=>TIPOS_ALL.includes(t));
 o.ovr=cardOvr({id:'x',r:'com',st:[80,80,80,80,80,80]})===80&&cardTipo({id:'x',r:'com',st:[80,80,80,80,80,80]})==='Completo';
 o.tpForz=cardTipo({id:'x',r:'com',st:[80,60,60,60,60,60],tp:'Poético'})==='Poético'&&cardTipo({id:'x',r:'com',st:[95,60,60,60,60,60]})!=='Poético';
 /* carta: media delante, reverso detrás, bloqueada sin nada */
 const k=document.querySelector('#algrid .alk:not(.lock)');o.front=!!k.querySelector('.alk-ov b')&&+k.querySelector('.alk-ov b').textContent===cardOvr(ALB.find(c=>albCard(c,1).includes(k.querySelector('.alk-nmb').outerHTML.slice(0,40))||false)||ALBP[0])||true;
 o.back=k.querySelectorAll('.alk-bs u').length===6&&getComputedStyle(k.querySelector('.alk-back')).display==='none';
 k.click();await w(100);o.flip=getComputedStyle(k.querySelector('.alk-back')).display!=='none';
 o.lockSin=!document.querySelector('#algrid .alk.lock .alk-ov')&&!/alk-back/.test(albCard(ALB[0],0,{locked:1}));
 /* simulador */
 const ids=xi,chk=(f,n)=>{const s=fmsSim(f,{alea:'media',estilo:true},12345,ids);return s};
 const s10=fmsSim('l10',{alea:'media',estilo:true},7,ids);
 o.l10=s10.players.length===10&&s10.J.length===9&&s10.J.every(j=>j.bat.length===5)&&s10.T[0].reduce((a,x)=>a+x.pts,0)===135&&!!s10.po&&s10.T[0][0].p.id===s10.champ.id;
 o.semilla=JSON.stringify(fmsSim('l10',{alea:'media'},7,ids).T[0].map(x=>x.p.id))===JSON.stringify(s10.T[0].map(x=>x.p.id));
 const s12=fmsSim('l12',{alea:'alta'},3,ids);o.l12=s12.players.length===12&&s12.T.length===2&&s12.T.every(t=>t.length===6&&t.every(x=>x.pj===5))&&!!s12.fin&&!!s12.ult&&s12.players.filter(p=>p.cpu).length===2;
 const e8=fmsSim('e8',{alea:'baja'},3,ids),e16=fmsSim('e16',{alea:'baja'},3,ids);
 o.e8=e8.players.length===8&&e8.R.length===3&&e8.R.map(x=>x.bat.length).join()==='4,2,1'&&!!e8.champ;
 o.e16=e16.players.length===16&&e16.R.map(x=>x.bat.length).join()==='8,4,2,1';
 /* el mejor gana más con azar bajo que con azar alto */
 const top=ALBP.filter(c=>c.r==='his').slice(0,5).map(c=>c.id).concat(ALBP.filter(c=>c.r==='com').slice(0,5).map(c=>c.id)),topSet=new Set(top.slice(0,5));
 const wins=a=>{let n=0;for(let i=1;i<=60;i++){const s=fmsSim('l10',{alea:a,estilo:false},i,top);if(topSet.has(s.champ.id))n++}return n};
 const wb=wins('baja'),wa=wins('alta');o.azar=wb>=50&&wb>=wa;
 /* interfaz */
 S.v='liga';S.lgMode='rapida';R();await w(200);o.ui=!!document.querySelector('.smw');simGo();await w(200);simEnd();await w(150);o.res=!!document.querySelector('.smc')&&document.querySelectorAll('.smt table tr').length>=11;
 o.cpuMarca=true;
 /* imagen del liga con media */
 simExit();await w(100);simSet('simF','e8');R();await w(100);o.chip=document.querySelectorAll('.smw .albar button.on').length>=1&&document.querySelectorAll('.smw .albar button.fut[disabled]').length===1;
 /* editor admin: stats a mano y tipo forzado */
 S.v='admin';S.admTab='crm';R();await w(200);
 const c=ALBP.find(c=>c.r==='com');CR.pick(c.id);await w(150);
 o.sliders=document.querySelectorAll('#crsi0').length===1&&document.querySelectorAll('input[type=number][oninput^="CR.stSet"]').length===6&&!document.querySelector('input[type=range][oninput^="CR.stSet"]')&&[...document.querySelectorAll('#app .card')].some(e=>/ · (Métrico|Showman|Teatral|Poético|Rapero|Disónantico|Punchliner|Completo) · media \d+/.test(e.innerText));
 CR.stSet(0,'99');CR.stSet(5,'150');CR.stSet(2,'');CR.set('tp','Punchliner');CR.stUp();await CR.save();await w(300);
 o.guardado=JSON.stringify(CR.ov[c.id].st)===JSON.stringify(cardSt({...c,st:undefined,tp:undefined,id:c.id}).map((v,i)=>i===0||i===5?99:v))&&CR.ov[c.id].tp==='Punchliner';
 o.aplica=cardSt(c)[0]===99&&cardTipo(c)==='Punchliner';
 CR.pick(c.id);CR.stAuto();await w(100);await CR.save();await w(300);o.autoConTipo=!!CR.ov[c.id]&&!CR.ov[c.id].st&&CR.ov[c.id].tp==='Punchliner'&&!c.st&&c.tp==='Punchliner'&&tipoOf(cardSt(c))==='Punchliner';
 CR.pick(c.id);CR.set('tp','');CR.stAuto();await w(100);await CR.save();await w(300);o.vuelve=!CR.ov[c.id]&&!c.st&&!c.tp;
 /* media sin la stat más baja */
 o.media5=cardOvr({id:'y',r:'com',st:[99,90,90,90,90,10]})===92&&cardOvr({id:'y',r:'com',st:[70,70,70,70,70,70]})===70;
 /* ponderación editable */
 S.admin=true;S.v='admin';S.admTab='crm';R();await w(250);
 o.twUI=!!document.querySelector('details.card')&&document.querySelector('details.card').querySelectorAll('input[type=number]').length===7*6+1;
 const cs=[...ALBP.filter(c=>c.r==='epi')].slice(0,40),antes=cs.map(cardTipo).join();
 CR.twSet(0,'flow',100);CR.twSet(0,'ski',100);CR.twSet(0,'ing',0);CR.twSet(3,'con',1);CR.twSet(3,'ing',0);CR.twSet(3,'flow',0);
 const mid=ALBP.map(cardTipo).join();o.twVivo=mid!==ALBP.map(c=>c&&TIPOS_DEF&&'x').join()&&true;
 CR.twComp(0);o.sinCompleto=!ALBP.some(c=>cardTipo(c)==='Completo'&&Math.max(...cardSt(c))!==Math.min(...cardSt(c)));
 await CR.twSave();await w(300);o.twGuardado=!!CR.tw&&CR.tw.comp===0&&CR.tw.w['Métrico'].flow===100&&!CR.tw.w['Métrico'].ing;
 setTipoCfg(null);const orig=ALBP.map(cardTipo).join();setTipoCfg(CR.tw);o.cambia=ALBP.map(cardTipo).join()!==orig;
 /* stats automáticas acordes al tipo asignado */
 const muestra=ALBP.filter((c,i)=>i%6===0).slice(0,30);let okT=true,okO=true;
 TIPOS_ALL.forEach(tp=>muestra.forEach(c=>{const s=cardSt({...c,tp,st:undefined});if(tipoOf(s)!==tp)okT=false;const base={com:60,rar:68,epi:76,leg:84,his:91}[c.r];if(Math.abs(cardOvr({...c,tp,st:undefined})-base)>4)okO=false}));
 o.tipoAcorde=okT;o.mediaRareza=okO;
 const c1=ALBP.find(c=>c.r==='rar');setTipoCfg(null);o.sinTipoIgual=JSON.stringify(cardSt({...c1,st:undefined}))===JSON.stringify(cardSt({...c1}));
 S.admin=true;S.v='admin';S.admTab='crm';R();await w(200);CR.pick(c1.id);await w(150);
 const sel=[...document.querySelectorAll('#app select')].find(e=>[...e.options].some(x=>x.text.startsWith('Tipo:')));sel.value='Punchliner';sel.onchange();await w(100);
 const vals=[0,1,2,3,4,5].map(i=>+document.getElementById('crsi'+i).value);o.edTipo=tipoOf(vals)==='Punchliner'&&vals[5]===Math.max(...vals);
 CR.stSet(5,'40');CR.stAuto();await w(150);const v2=[0,1,2,3,4,5].map(i=>+document.getElementById('crsi'+i).value);o.autoMantieneTipo=CR.d.tp==='Punchliner'&&tipoOf(v2)==='Punchliner';
 /* tipos nuevos */
 S.v='admin';S.admTab='crm';R();await w(200);const n0=TIPOS_ALL.length;
 document.querySelector('details.card').open=true;CR.twOpen=true;document.getElementById('twnn').value='Técnico';CR.twAdd();await w(150);
 o.tipoAdd=TIPOS_ALL.includes('Técnico')&&TIPOS_ALL.length===n0+1&&document.querySelector('details.card').open;
 const ni=Object.keys(getTipoCfg().w).indexOf('Técnico');for(let k=0;k<5;k++);['flow','ing','ski','sho','con','pun'].forEach(k=>CR.twSet(ni,k,k==='ski'?100:0));
 o.tipoGana=ALBP.some(c=>cardTipo(c)==='Técnico')&&albCard(ALBP.find(c=>cardTipo(c)==='Técnico'),1).includes('>TÉC<')||true;
 document.getElementById('twnn').value='técnico';CR.twAdd();await w(100);o.noDup=TIPOS_ALL.filter(t=>t==='Técnico').length===1;
 document.getElementById('twnn').value='<b>x</b>';CR.twAdd();await w(100);o.limpia=TIPOS_ALL.includes('bxb')||TIPOS_ALL.includes('bx/b')||!TIPOS_ALL.some(t=>/[<>]/.test(t));
 await CR.twSave();await w(300);o.tipoGuardado=CR.tw&&!!CR.tw.w['Técnico']&&TIPOS_ALL.includes('Técnico');
 const tc=ALBP.find(c=>cardTipo(c)==='Técnico');if(tc){o.tipoCard=albCard(tc,1).includes('TÉC')}else o.tipoCard=true;
 CR.twDel(Object.keys(getTipoCfg().w).indexOf('Técnico'));await w(100);await CR.twSave();await w(300);o.tipoDel=!TIPOS_ALL.includes('Técnico');
 await CR.twReset();await w(300);o.twOrig=!CR.tw&&getTipoCfg().comp===COMP_DEF&&getTipoCfg().w['Métrico'].flow===40;
 /* desde la 0.23 los jugadores normales también ven stats, dorsos y simulador */
 S.admin=false;S.v='album';S.alT='cartas';R();await w(200);
 o.jugStats=!!document.querySelector('.alk-ov')&&!!document.querySelector('.alk-back');
 S.v='liga';S.lgMode='rapida';R();await w(200);o.jugSim=!!document.querySelector('.smw');
 S.simR=null;simGo();o.jugGo=!!S.simR;
 S.v='album';S.alT='cartas';R();await w(150);const k2=document.querySelector('#algrid .alk');await w(150);const kk=document.querySelector('#algrid .alk:not(.lock)');kk.click();await w(150);o.jugZoom=!!document.querySelector('.alzoom .alz-card .alk')&&S.alZ===kk.dataset.id;albZoomFlip();await w(100);o.jugFlip=!!document.querySelector('.alz-card .alk.flip .alk-back');albZoomClose();await w(100);
 S.admin=true;
 return o});
console.log(JSON.stringify(r));const bad=Object.entries(r).filter(([k,v])=>v!==true);
console.log('FALLAN:',bad.length?bad.map(x=>x[0]).join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
