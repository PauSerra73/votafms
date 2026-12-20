/* ===== Backend local (sustituye a Firebase) =====
   Implementa solo la parte de la API de Firestore/Auth que usa la app y guarda todo en localStorage.
   Los datos viven en ESTE navegador: no hay sincronización entre dispositivos ni entre amigos.
   La primera cuenta que se crea queda como administradora. Para volver a un backend real, basta con
   reemplazar window.initLocalFB por una función que devuelva {am, fm, auth, db} de Firebase. */
(function(){
 const DB_KEY='votafms_local_db',AUTH_KEY='votafms_local_auth',SESSION_KEY='votafms_local_session';
 let data={};try{data=JSON.parse(localStorage.getItem(DB_KEY)||'{}')||{}}catch(e){data={}}
 let timer=0;
 const persist=()=>{clearTimeout(timer);timer=setTimeout(()=>{try{localStorage.setItem(DB_KEY,JSON.stringify(data))}catch(e){console.error('Almacenamiento lleno',e)}},150)};
 addEventListener('pagehide',()=>{try{localStorage.setItem(DB_KEY,JSON.stringify(data))}catch(e){}});
 const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
 const col=n=>data[n]||(data[n]={});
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
 const snap=(c,id)=>{const d=data[c]&&data[c][id];return {id,ref:{c,id},exists:()=>d!==undefined,data:()=>clone(d)}};
 const listeners=new Set();
 const notify=c=>{listeners.forEach(l=>{if(l.c===c)l.run()})};
 const docRef=(c,id)=>({type:'doc',c,id,path:c+'/'+id});
 const colRef=c=>({type:'col',c,cons:[]});
 function runQuery(q){
  let rows=Object.keys(col(q.c)).map(id=>({id,d:data[q.c][id]}));
  let lim=Infinity,ord=null;
  q.cons.forEach(k=>{
   if(k.t==='where')rows=rows.filter(r=>{const v=getF(r.d,k.f);switch(k.op){case '==':return v===k.v||JSON.stringify(v)===JSON.stringify(k.v);case '!=':return v!==k.v;case '>':return v>k.v;case '>=':return v>=k.v;case '<':return v<k.v;case '<=':return v<=k.v;case 'in':return k.v.includes(v);case 'array-contains':return Array.isArray(v)&&v.includes(k.v);default:return true}});
   else if(k.t==='order')ord=k;else if(k.t==='limit')lim=k.n});
  if(ord)rows.sort((a,b)=>{const x=getF(a.d,ord.f),y=getF(b.d,ord.f);const r=x<y?-1:x>y?1:0;return ord.dir==='desc'?-r:r});
  return rows.slice(0,lim).map(r=>snap(q.c,r.id))}
 const qsnap=q=>{const docs=runQuery(q);return {docs,empty:!docs.length,size:docs.length,forEach:f=>docs.forEach(f)}};
 const fm={
  doc:(db,...p)=>docRef(p.slice(0,-1).join('/'),p[p.length-1]),
  collection:(db,...p)=>colRef(p.join('/')),
  query:(q,...cons)=>({type:'col',c:q.c,cons:q.cons.concat(cons)}),
  where:(f,op,v)=>({t:'where',f,op,v}),orderBy:(f,dir)=>({t:'order',f,dir:dir||'asc'}),limit:n=>({t:'limit',n}),
  increment:n=>({__op:'inc',n}),arrayUnion:(...els)=>({__op:'union',els}),deleteField:()=>({__op:'del'}),serverTimestamp:()=>Date.now(),
  FieldPath:class{constructor(...p){this.p=p.join('.')}},
  async getDoc(r){return snap(r.c,r.id)},
  async getDocs(q){return qsnap(q)},
  async getCountFromServer(q){const n=runQuery(q).length;return {data:()=>({count:n})}},
  async setDoc(r,obj,opt){const c=col(r.c);if(opt&&opt.merge){const o=c[r.id]||(c[r.id]={});applyMerge(o,obj)}else{const o={};Object.keys(obj).forEach(k=>applyVal(o,k,obj[k]));c[r.id]=o}persist();notify(r.c)},
  async addDoc(q,obj){const id='l'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);await fm.setDoc(docRef(q.c,id),obj);return {id}},
  async updateDoc(r,a,...rest){const o=col(r.c)[r.id];if(!o){const e=new Error('not-found');e.code='not-found';throw e}
   if(a&&a.constructor===fm.FieldPath){const args=[a].concat(rest);for(let i=0;i<args.length;i+=2)applyVal(o,args[i].p,args[i+1])}
   else Object.keys(a).forEach(k=>applyVal(o,k,a[k]));persist();notify(r.c)},
  async deleteDoc(r){if(data[r.c])delete data[r.c][r.id];persist();notify(r.c)},
  async runTransaction(db,fn){const t={get:async r=>snap(r.c,r.id),set:(r,o,op)=>fm.setDoc(r,o,op),update:(r,...a)=>fm.updateDoc(r,...a),delete:r=>fm.deleteDoc(r)};return fn(t)},
  onSnapshot(ref,cb,err){const run=()=>{try{cb(ref.type==='doc'?snap(ref.c,ref.id):qsnap(ref))}catch(e){if(err)err(e);else console.error(e)}};const l={c:ref.c,run};listeners.add(l);setTimeout(run,0);return()=>listeners.delete(l)}
 };
 /* ---- Auth: correo + contraseña, en local ---- */
 let accts={};try{accts=JSON.parse(localStorage.getItem(AUTH_KEY)||'{}')||{}}catch(e){}
 const saveA=()=>{try{localStorage.setItem(AUTH_KEY,JSON.stringify(accts))}catch(e){}};
 const hash=async s=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return s}};
 const aerr=code=>{const e=new Error(code);e.code=code;return e};
 const subs=new Set();
 const auth={currentUser:null,languageCode:'es'};
 const setUser=email=>{auth.currentUser=email?{uid:accts[email].uid,email}:null;try{email?localStorage.setItem(SESSION_KEY,email):localStorage.removeItem(SESSION_KEY)}catch(e){}subs.forEach(f=>{try{f(auth.currentUser)}catch(e){console.error(e)}})};
 const am={
  onAuthStateChanged(a,cb){subs.add(cb);let e=null;try{e=localStorage.getItem(SESSION_KEY)}catch(_){}if(e&&accts[e])auth.currentUser={uid:accts[e].uid,email:e};setTimeout(()=>cb(auth.currentUser),0);return()=>subs.delete(cb)},
  async createUserWithEmailAndPassword(a,email,pw){email=String(email).toLowerCase();if(accts[email])throw aerr('auth/email-already-in-use');if(String(pw).length<6)throw aerr('auth/weak-password');
   const uid='u'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);const first=!Object.keys(accts).length;accts[email]={uid,h:await hash(pw)};saveA();
   if(first){col('admins')[uid]={ts:Date.now()};persist()}
   auth.currentUser={uid,email};setTimeout(()=>setUser(email),0);return {user:{uid,email}}},
  async signInWithEmailAndPassword(a,email,pw){email=String(email).toLowerCase();const x=accts[email];if(!x)throw aerr('auth/user-not-found');if(x.h!==await hash(pw))throw aerr('auth/wrong-password');setUser(email);return {user:{uid:x.uid,email}}},
  async signOut(){setUser(null)},
  async deleteUser(u){const e=Object.keys(accts).find(k=>accts[k].uid===(u&&u.uid));if(e){delete accts[e];saveA()}setUser(null)},
  async sendPasswordResetEmail(){throw aerr('auth/operation-not-allowed')},
  async confirmPasswordReset(){throw aerr('auth/operation-not-allowed')},
  async verifyPasswordResetCode(){throw aerr('auth/operation-not-allowed')},
  GoogleAuthProvider:class{},FacebookAuthProvider:class{},
  async signInWithPopup(){throw aerr('auth/operation-not-allowed')}};
 window.initLocalFB=()=>({am,fm,auth,db:{local:true}});
 /* Utilidades de consola: copia de seguridad y restauración de todos los datos */
 window.vfmsExport=()=>JSON.stringify({db:data,auth:accts});
 window.vfmsImport=s=>{const o=JSON.parse(s);data=o.db||{};accts=o.auth||{};persist();saveA();location.reload()};
})();
