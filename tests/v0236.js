const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:430,height:900}});
await ctx.addInitScript(()=>{try{localStorage.setItem('vfms_ip','1')}catch(e){}});
await ctx.route('**/supabase.min.js',r=>r.fulfill({contentType:'application/javascript',path:__dirname+'/mock-supabase.js'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'..','index.html'));await p.waitForTimeout(1200);
await p.addStyleTag({content:'#lgov{display:none!important}'});
const o=await p.evaluate(async()=>{const o={},w=ms=>new Promise(r=>setTimeout(r,ms));
 await B.createUser('a1','gerard',{},true);await B.createUser('b2','cmpantovi',{},true);
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,alb:{}}};
 go('libre');await w(400);
 o.lista=/añadir batalla/i.test(document.body.innerText)&&/Todavía no hay batallas/.test(document.body.innerText);
 lbNew();await w(100);o.form=S.lb.mode==='form'&&/añadir batalla/i.test(document.body.innerText)&&/competición/i.test(document.body.innerText);
 // competición nueva
 S.lb.f.cq='Red Bull Batalla';R();await w(50);o.ofreceCrear=/Añadir «Red Bull Batalla»/.test(document.body.innerText);
 lbCompNew();await w(50);S.lb.f.nc.c='España';S.lb.f.nc.lg='es';Object.assign(S.lb.f,{y:'2024',fs:'Internacional',r:'Final',a:'Aczino',b:'Chuty',yt:'dQw4w9WgXcQ',lg:'mx'});R();o.formFase=['Regional','Nacional','Internacional','Repesca','Otro'].every(x=>new RegExp(x).test(document.body.innerText));
 o.formNueva=/Nombre de la competición/.test(document.body.innerText)&&/País/.test(document.body.innerText);
 await lbSave();await w(300);
 o.vota=S.v==='vote'&&S.libre&&!!S.bt.lb&&S.bt.j==='Red Bull Batalla · 2024 · Internacional · Final'&&S.lg==='mx'&&S.bt.y==='dQw4w9WgXcQ';
 const lb=S.bt.lb;
 const docs=async c=>{const fm=FB.fm;const s=await fm.getDocs(fm.collection(FB.db,c));return s.docs.map(d=>Object.assign({id:d.id},d.data()))};
 let cs=await docs('comps'),ls=await docs('libres');
 o.docs=cs.length===1&&cs[0].n==='Red Bull Batalla'&&cs[0].c==='España'&&cs[0].lg==='es'&&ls.length===1&&ls[0].comp===cs[0].id&&ls[0].y===2024&&ls[0].r==='Final'&&ls[0].fs==='Internacional'&&ls[0].yt==='dQw4w9WgXcQ'&&ls[0].uid==='a1';
 // planilla antigua: 2 rounds y 6 casillas
 chooseFmt('antigua');await w(100);
 o.antigua=S.rounds.length===2&&S.rounds.every(r=>r.p.length===1&&r.p[0].c===6)&&S.sc.length===2&&S.sc[0][0].length===szOf(S.rounds[0]);
 o.btnAntigua=!!document.querySelector('.stepbar .sbtn .sdot')&&/\+/.test(document.querySelector('.stepbar').innerText)&&/Round/.test(document.querySelector('.stepbar').innerText);
 addRound();await w(50);o.antigua3=S.rounds.length===3&&S.sc.length===3&&S.rounds[2].n==='Round 3'&&S.lrN===3;
 delRound();await w(50);o.antiguaDel=S.rounds.length===2&&S.sc.length===2&&S.lrN===2;
 // planilla actual
 S.v='vote';S.fmt='actual';S.hf=0;S.rounds=fmtRounds('actual',curL());S.sc=S.rounds.map(rd=>[Array(szOf(rd)).fill(null),Array(szOf(rd)).fill(null)]);S.ri=0;R();await w(100);
 o.actual=ACT.length===2&&ACT[0].k==='ROUND 1'&&ACT[1].k==='ROUND 2'&&S.sc[0][0].length===2;
 o.btnActual=/\+ Round/i.test(document.body.innerText);
 addRound();await w(50);o.actual3=ACT.length===3&&ACT[2].k==='ROUND 3'&&S.sc[0][0].length===3&&S.sc[0][1].length===3;
 // votar
 S.sc[0][0]=[8,7,9];S.sc[0][1]=[6,5,7];R();await w(50);
 await saveVote();await w(400);
 let vs=await docs('votes');
 o.voto=vs.length===1&&vs[0].lb===lb&&vs[0].free===true&&/\|L/.test(vs[0].key)&&vs[0].al.join()==='ROUND 1,ROUND 2,ROUND 3'&&vs[0].j==='Red Bull Batalla · 2024 · Internacional · Final';
 o.res=S.v==='res';
 // otro usuario vota la misma batalla
 S.me={uid:'b2',u:'cmpantovi',shop:{own:[],spent:0,alb:{}}};S.myVotes=[];S.lb.data=null;lbLoad(true);await w(400);
 o.otroVe=!!S.lb.data&&S.lb.data.bats.length===1&&S.lb.data.bats[0].id===lb;
 go('libre');await w(400);o.otroLista=/Aczino vs Chuty/.test(document.body.innerText)&&/Red Bull Batalla/.test(document.body.innerText);
 lbVote(lb);await w(100);
 o.otroStart=S.v==='vote'&&S.bt.lb===lb&&S.lrN===2&&S.lg==='mx'&&!S.editId;
 chooseFmt('actual');await w(50);S.sc[0][0]=[5,5];S.sc[0][1]=[9,9];await saveVote();await w(500);
 o.comunidad=S.comm&&S.comm.oth&&S.comm.oth.length===1&&S.comm.oth[0].u==='gerard';
 vs=await docs('votes');o.dosVotos=vs.length===2&&new Set(vs.map(v=>v.key)).size===1;
 // volver a abrirla: edita su voto
 S.myVotes=await B.votesOfUser('b2');lbVote(lb);await w(100);
 o.reabre=!!S.editId&&S.lrN===2&&S.bt.lb===lb;
 // no duplica batalla ni competición
 S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,alb:{}}};lbNew();Object.assign(S.lb.f,{cq:'',cid:cs[0].id,y:'2024',fs:'Internacional',r:'final',a:'Chuty',b:'Aczino'});await lbSave();await w(300);
 cs=await docs('comps');ls=await docs('libres');o.sinDup=cs.length===1&&ls.length===1&&S.bt.lb===lb;
 // validaciones
 S.v='libre';S.lb.mode='form';S.lb.f=Object.assign({},S.lb.f,{cid:null,nc:null,a:'x',b:'y',y:'2024'});await lbSave();o.valComp=/Elige la competición/.test(S.lb.f.err);
 S.lb.f.cid=cs[0].id;S.lb.f.fs='';await lbSave();o.valFase=/Elige la fase/.test(S.lb.f.err);S.lb.f.fs='Regional';S.lb.f.y='12';await lbSave();o.valAnio=/año válido/.test(S.lb.f.err);
 S.lb.f.y='2024';S.lb.f.yt='http://x.com';await lbSave();o.valYt=/no parece de YouTube/.test(S.lb.f.err);
 // editar fase de una batalla ya guardada
 {const fm=FB.fm;const bt=S.lb.data.bats[0];await fm.setDoc(fm.doc(FB.db,'libres',bt.id),{fs:''},{merge:true});bt.fs='';bt.uid='zz';
  S.me={uid:'a1',u:'gerard',shop:{own:[],spent:0,alb:{}}};S.v='libre';S.lb.mode='list';R();await w(50);
  o.selFase=!!document.querySelector('select.lbfs');
  await lbFase(bt.id,'Nacional');let d1=(await docs('libres'))[0];o.faseAnade=bt.fs==='Nacional'&&d1.fs==='Nacional';
  await lbFase(bt.id,'Regional');o.faseAjenaBloq=bt.fs==='Nacional';
  bt.uid='a1';await lbFase(bt.id,'Regional');d1=(await docs('libres'))[0];o.faseAutor=bt.fs==='Regional'&&d1.fs==='Regional';
  await lbFase(bt.id,'Regional');await lbFase(bt.id,'Bogus');o.faseInv=bt.fs==='Regional';await lbFase(bt.id,'Repesca');o.faseRepesca=bt.fs==='Repesca';await lbFase(bt.id,'Otro');o.faseOtro=bt.fs==='Otro'}
 // voto libre antiguo (sin lb) se edita con el formato viejo
 const old={id:'old1',uid:'a1',u:'gerard',l:'es',a:'A',b:'B',free:true,fmt:'antigua',temp:'2026',date:today(),ta:5,tb:3,rows:[],sc:RF.libre.map(rd=>({a:Array(szOf(rd)).fill(1),b:Array(szOf(rd)).fill(0)}))};
 startEdit(old);await w(50);o.viejo=S.lrN===0&&S.rounds.length===RF.libre.length;
 // una votación de liga no se ve afectada
 S.libre=false;S.lg='es';start({a:'Chuty',b:'Aczino',j:'x',y:null,libre:false,temp:'2025'});chooseFmt('actual');await w(50);o.liga=ACT.length===5&&!/\+ Round/i.test(document.body.innerText);
 return o});
const bad=Object.keys(o).filter(k=>!o[k]);
console.log('FALLAN:',bad.length?bad.join(','):'ninguno');console.log('ERRORS:',errs.length?errs.join('|'):'none');await b.close()})();
