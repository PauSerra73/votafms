/* ===== Backend Supabase (sustituye a Firebase) =====
   Misma API de Firestore/Auth que usa la app, sobre una tabla `docs(col,id,data jsonb)` y Supabase Auth.
   La seguridad la ponen las políticas RLS de la base de datos (ver supabase/schema.sql).
   Los listeners (onSnapshot) se refrescan por sondeo cada POLL_MS y tras cada escritura propia. */
(function(){
 const POLL_MS=5000,PAGE=1000;
 const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
 const getF=(o,p)=>String(p).split('.').reduce((a,k)=>a==null?undefined:a[k],o);
 const setF=(o,p,v)=>{const k=String(p).split('.');let c=o;for(let i=0;i<k.length-1;i++){if(c[k[i]]==null||typeof c[k[i]]!=='object')c[k[i]]={};c=c[k[i]]}c[k[k.length-1]]=v};
 const delF=(o,p)=>{const k=String(p).split('.');let c=o;for(let i=0;i<k.length-1;i++){if(c==null)return;c=c[k[i]]}if(c)delete c[k[k.length-1]]};
 const isOp=v=>v&&typeof v==='object'&&v.__op;
 function applyVal(o,path,v){
  if(!isOp(v)){setF(o,path,clone(v));return}
  const cur=getF(o,path);
  if(v.__op==='inc')setF(o,path,(+cur||0)+v.n);
  else if(v.__op==='union'){const a=Array.isArray(cur)?cur.slice():[];v.els.forEach(e=>{if(!a.some(x=>JSON.stringify(x)===JSON.stringify(e)))a.push(clone(e))});setF(o,path,a)}
  else if(v.__op==='del')delF(o,path)}
 function applyMerge(o,obj){Object.keys(obj).forEach(k=>{const v=obj[k];if(!isOp(v)&&v&&typeof v==='object'&&!Array.isArray(v)){if(o[k]==null||typeof o[k]!=='object')o[k]={};applyMerge(o[k],v)}else applyVal(o,k,v)})}
 const aerr=(code,msg)=>{const e=new Error(msg||code);e.code=code;return e};
 const uuid=()=>(crypto.randomUUID?crypto.randomUUID():'l'+Date.now().toString(36)+Math.random().toString(36).slice(2,10));

 window.initSupabaseFB=function(){
  const cfg=window.VFMS_SUPABASE;
  if(!cfg||!cfg.url||!cfg.key||!window.supabase)throw new Error('Supabase no configurado');
  const sb=window.supabase.createClient(cfg.url,cfg.key,{auth:{persistSession:true,autoRefreshToken:true}});
  const T=()=>sb.from('docs');
  const fail=(error)=>{if(error){const e=new Error(error.message||'supabase');e.code=error.code==='42501'?'permission-denied':(error.code||'unavailable');throw e}};
  const snap=(c,id,d)=>({id,ref:{c,id},exists:()=>d!==undefined&&d!==null,data:()=>clone(d)});
  const docRef=(c,id)=>({type:'doc',c,id,path:c+'/'+id});
  const colRef=c=>({type:'col',c,cons:[]});

  /* ---- lectura ---- */
  const nest=(f,v)=>{const k=String(f).split('.');return k.reverse().reduce((a,key)=>({[key]:a}),v)};
  async function fetchRows(q){
   /* empuja al servidor los where '==' de valores simples; el resto se evalúa aquí */
   const eq=q.cons.filter(k=>k.t==='where'&&k.op==='=='&&(['string','number','boolean'].includes(typeof k.v)));
   const out=[];
   for(let from=0;;from+=PAGE){
    let r=T().select('id,data').eq('col',q.c);
    eq.forEach(k=>{r=r.contains('data',nest(k.f,k.v))});
    const {data,error}=await r.range(from,from+PAGE-1);fail(error);
    (data||[]).forEach(x=>out.push({id:x.id,d:x.data}));
    if(!data||data.length<PAGE)break}
   return out}
  function runQuery(rows,q){
   let lim=Infinity,ord=null;
   q.cons.forEach(k=>{
    if(k.t==='where')rows=rows.filter(r=>{const v=getF(r.d,k.f);switch(k.op){
     case '==':return v===k.v||JSON.stringify(v)===JSON.stringify(k.v);
     case '!=':return v!==k.v;case '>':return v>k.v;case '>=':return v>=k.v;case '<':return v<k.v;case '<=':return v<=k.v;
     case 'in':return Array.isArray(k.v)&&k.v.includes(v);
     case 'array-contains':return Array.isArray(v)&&v.some(x=>JSON.stringify(x)===JSON.stringify(k.v));
     default:return true}});
    else if(k.t==='order')ord=k;else if(k.t==='limit')lim=k.n});
   if(ord)rows=rows.slice().sort((a,b)=>{const x=getF(a.d,ord.f),y=getF(b.d,ord.f);const r=x<y?-1:x>y?1:0;return ord.dir==='desc'?-r:r});
   return rows.slice(0,lim).map(r=>snap(q.c,r.id,r.d))}
  const qsnap=async q=>{const docs=runQuery(await fetchRows(q),q);return {docs,empty:!docs.length,size:docs.length,forEach:f=>docs.forEach(f)}};
  async function getRow(c,id){const {data,error}=await T().select('data').eq('col',c).eq('id',id).maybeSingle();fail(error);return data?data.data:undefined}
  async function putRow(c,id,d){const {error}=await T().upsert({col:c,id,data:d});fail(error)}

  /* ---- listeners ---- */
  const listeners=new Set();
  const refresh=c=>{listeners.forEach(l=>{if(l.c===c)l.run()})};
  setInterval(()=>{if(typeof document!=='undefined'&&document.hidden)return;listeners.forEach(l=>l.run())},POLL_MS);

  const fm={
   doc:(db,...p)=>docRef(p.slice(0,-1).join('/'),p[p.length-1]),
   collection:(db,...p)=>colRef(p.join('/')),
   query:(q,...cons)=>({type:'col',c:q.c,cons:q.cons.concat(cons)}),
   where:(f,op,v)=>({t:'where',f,op,v}),orderBy:(f,dir)=>({t:'order',f,dir:dir||'asc'}),limit:n=>({t:'limit',n}),
   increment:n=>({__op:'inc',n}),arrayUnion:(...els)=>({__op:'union',els}),deleteField:()=>({__op:'del'}),serverTimestamp:()=>Date.now(),
   FieldPath:class{constructor(...p){this.p=p.join('.')}},
   async getDoc(r){return snap(r.c,r.id,await getRow(r.c,r.id))},
   async getDocs(q){return qsnap(q)},
   async getCountFromServer(q){const n=runQuery(await fetchRows(q),q).length;return {data:()=>({count:n})}},
   async setDoc(r,obj,opt){
    let o;
    if(opt&&opt.merge){o=(await getRow(r.c,r.id))||{};applyMerge(o,obj)}
    else{o={};Object.keys(obj).forEach(k=>applyVal(o,k,obj[k]))}
    await putRow(r.c,r.id,o);refresh(r.c)},
   async addDoc(q,obj){const id=uuid();await fm.setDoc(docRef(q.c,id),obj);return {id}},
   async updateDoc(r,a,...rest){
    const o=await getRow(r.c,r.id);if(o===undefined){const e=new Error('not-found');e.code='not-found';throw e}
    if(a&&a.constructor===fm.FieldPath){const args=[a].concat(rest);for(let i=0;i<args.length;i+=2)applyVal(o,args[i].p,args[i+1])}
    else Object.keys(a).forEach(k=>applyVal(o,k,a[k]));
    await putRow(r.c,r.id,o);refresh(r.c)},
   async deleteDoc(r){const {error}=await T().delete().eq('col',r.c).eq('id',r.id);fail(error);refresh(r.c)},
   async runTransaction(db,fn){const t={get:async r=>fm.getDoc(r),set:(r,o,op)=>fm.setDoc(r,o,op),update:(r,...a)=>fm.updateDoc(r,...a),delete:r=>fm.deleteDoc(r)};return fn(t)},
   onSnapshot(ref,cb,err){
    let last,dead=false,busy=false;
    const run=async()=>{if(dead||busy)return;busy=true;
     try{const s=ref.type==='doc'?snap(ref.c,ref.id,await getRow(ref.c,ref.id)):await qsnap(ref);
      const key=ref.type==='doc'?JSON.stringify(s.data()):JSON.stringify(s.docs.map(d=>[d.id,d.data()]));
      if(!dead&&key!==last){last=key;cb(s)}}
     catch(e){if(err)err(e);else console.error(e)}finally{busy=false}};
    const l={c:ref.c,run};listeners.add(l);run();return()=>{dead=true;listeners.delete(l)}}
  };

  /* ---- Auth ---- */
  const auth={currentUser:null,languageCode:'es'};
  const toUser=u=>u?{uid:u.id,email:u.email}:null;
  const mapErr=e=>{const m=String((e&&e.message)||'').toLowerCase();
   if(m.includes('already registered')||m.includes('already been registered'))return aerr('auth/email-already-in-use');
   if(m.includes('invalid login'))return aerr('auth/wrong-password');
   if(m.includes('password')&&m.includes('least'))return aerr('auth/weak-password');
   if(m.includes('not confirmed'))return aerr('auth/email-not-verified','Confirma tu correo antes de entrar');
   if(m.includes('rate limit')||m.includes('too many'))return aerr('auth/too-many-requests');
   if(m.includes('invalid')&&m.includes('email'))return aerr('auth/invalid-email');
   return aerr('auth/network-request-failed',e&&e.message)};
  const am={
   onAuthStateChanged(a,cb){
    const {data}=sb.auth.onAuthStateChange((ev,session)=>{auth.currentUser=toUser(session&&session.user);setTimeout(()=>cb(auth.currentUser),0)});
    return()=>{try{data.subscription.unsubscribe()}catch(e){}}},
   async createUserWithEmailAndPassword(a,email,pw){
    const {data,error}=await sb.auth.signUp({email:String(email).trim().toLowerCase(),password:pw});
    if(error)throw mapErr(error);
    if(!data.session)throw aerr('auth/email-not-verified','Cuenta creada. Confirma tu correo y vuelve a entrar.');
    auth.currentUser=toUser(data.user);return {user:auth.currentUser}},
   async signInWithEmailAndPassword(a,email,pw){
    const {data,error}=await sb.auth.signInWithPassword({email:String(email).trim().toLowerCase(),password:pw});
    if(error)throw mapErr(error);auth.currentUser=toUser(data.user);return {user:auth.currentUser}},
   async signOut(){await sb.auth.signOut();auth.currentUser=null},
   async deleteUser(u){await sb.auth.signOut();auth.currentUser=null},
   async sendPasswordResetEmail(a,email){const {error}=await sb.auth.resetPasswordForEmail(String(email).trim().toLowerCase());if(error)throw mapErr(error)},
   async confirmPasswordReset(){throw aerr('auth/operation-not-allowed')},
   async verifyPasswordResetCode(){throw aerr('auth/operation-not-allowed')},
   GoogleAuthProvider:class{},FacebookAuthProvider:class{},
   async signInWithPopup(){throw aerr('auth/operation-not-allowed')}};
  return {am,fm,auth,db:{supabase:true}};
 };
})();
