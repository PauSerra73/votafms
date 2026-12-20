/* Cliente supabase-js simulado (solo lo que usa js/supabase-backend.js) para probar sin red. Guarda en localStorage. */
(function(){
 const K='mock_sb_docs',A='mock_sb_users',S='mock_sb_session';
 const rd=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
 const wr=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 const getByPath=(o,p)=>p.split('.').reduce((a,k)=>a==null?undefined:a[k],o);
 const contains=(d,sub)=>Object.keys(sub).every(k=>sub[k]&&typeof sub[k]==='object'?(d&&d[k]&&contains(d[k],sub[k])):(d&&d[k]===sub[k]));
 function qb(mode,payload){
  const f={eq:[],ct:[]};let rng=null,single=false;
  const run=async()=>{
   let rows=rd(K,[]);
   if(mode==='upsert'){const i=rows.findIndex(r=>r.col===payload.col&&r.id===payload.id);const row={col:payload.col,id:payload.id,data:payload.data};i>=0?rows[i]=row:rows.push(row);wr(K,rows);return {data:null,error:null}}
   const m=rows.filter(r=>f.eq.every(([k,v])=>r[k]===v)&&f.ct.every(c=>contains(r.data,c)));
   if(mode==='delete'){wr(K,rows.filter(r=>!m.includes(r)));return {data:null,error:null}}
   let out=m;if(rng)out=m.slice(rng[0],rng[1]+1);
   if(single)return {data:out[0]||null,error:null};
   return {data:out.map(r=>({id:r.id,data:r.data})),error:null}};
  const b={eq(k,v){f.eq.push([k,v]);return b},contains(k,v){f.ct.push(v);return b},range(a,z){rng=[a,z];return b},maybeSingle(){single=true;return b},select(){return b},
   then(res,rej){return run().then(res,rej)}};
  return b}
 window.supabase={createClient(){
  const subs=new Set();
  const cur=()=>{const e=localStorage.getItem(S);if(!e)return null;const u=rd(A,{})[e];return u?{id:u.id,email:e}:null};
  const emit=()=>{const u=cur();subs.forEach(f=>f('SIGNED',u?{user:u}:null))};
  return {
   from(){return {select:()=>qb('select'),upsert:r=>qb('upsert',r),delete:()=>qb('delete')}},
   auth:{
    onAuthStateChange(cb){subs.add(cb);setTimeout(()=>{const u=cur();cb('INITIAL_SESSION',u?{user:u}:null)},0);return {data:{subscription:{unsubscribe(){subs.delete(cb)}}}}},
    async signUp({email,password}){const us=rd(A,{});if(us[email])return {data:{},error:{message:'User already registered'}};if(password.length<6)return {data:{},error:{message:'Password should be at least 6 characters'}};
     const id=crypto.randomUUID();us[email]={id,pw:password};wr(A,us);
     const docs=rd(K,[]);if(!docs.some(r=>r.col==='admins')){docs.push({col:'admins',id,data:{ts:Date.now()}});wr(K,docs)}
     localStorage.setItem(S,email);const u={id,email};setTimeout(emit,0);return {data:{user:u,session:{user:u}},error:null}},
    async signInWithPassword({email,password}){const u=rd(A,{})[email];if(!u||u.pw!==password)return {data:{},error:{message:'Invalid login credentials'}};localStorage.setItem(S,email);setTimeout(emit,0);return {data:{user:{id:u.id,email}},error:null}},
    async signOut(){localStorage.removeItem(S);setTimeout(emit,0);return {error:null}},
    async resetPasswordForEmail(){return {error:null}}}}}};
})();
