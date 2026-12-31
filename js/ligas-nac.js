/* VotaFMS · ligas nacionales de Cajón Desastre (modo Modo CEO).
   - 7 ligas: España, Argentina, México, Chile, Perú, Colombia y Caribe.
   - En cada liga solo caben 2 extranjeros. Excepciones: en Argentina los uruguayos no cuentan, en Colombia los venezolanos tampoco,
     y en Caribe cuentan como nacionales todos los MCs cuyo país no tiene liga propia (los limitados son los de las otras 6 ligas).
   - La primera liga es gratis (la eliges tú); el resto se desbloquea con monedas, cada una más cara que la anterior.
   - Con 4 ligas desbloqueadas se abrirá la FMS Inter (próximamente).
   Se guarda en shop: lgu (ligas desbloqueadas) y lgx (alineación de 10 de cada liga). La alineación libre de siempre sigue en shop.xi. */
(function(){
 const SIX=['España','Argentina','México','Chile','Perú','Colombia'];
 const DEF=[{i:'es',h:['España']},{i:'ar',h:['Argentina','Uruguay']},{i:'mx',h:['México']},{i:'cl',h:['Chile']},{i:'pe',h:['Perú']},{i:'co',h:['Colombia','Venezuela']},{i:'ca',h:null}];
 const MAXF=2,PRECIOS=[0,500,1000,1500,2000,2500,3000],INTER_MIN=4;
 const ctry=c=>c.p0||c.p;
 window.NLG_MAXF=MAXF;window.NLG_INTER_MIN=INTER_MIN;
 window.nlgList=()=>DEF.map(d=>Object.assign({n:(L.find(l=>l.i===d.i)||{n:d.i}).n,home:d.h},d));
 window.nlgDef=id=>nlgList().find(x=>x.i===id)||null;
 /* país de la carta que no cuenta como extranjero en esa liga */
 window.nlgForeign=(lg,c)=>{if(!lg||!c)return false;const k=ctry(c);return lg.h===null?SIX.includes(k):!lg.h.includes(k)};
 window.nlgNative=(lg,c)=>!nlgForeign(lg,c);
 const cardOf=id=>id&&ALB.find(c=>c.id===id);
 window.nlgFcount=(lg,ids)=>ids.filter(Boolean).reduce((n,id)=>n+(nlgForeign(lg,cardOf(id))?1:0),0);
 /* Los 8 primeros huecos son de la nacionalidad de la liga; los 2 últimos (huecos de extranjeros) admiten cualquier carta */
 const NAT=10-MAXF;window.NLG_NAT=NAT;
 window.nlgCan=(lg,ids,i,id)=>{const c=cardOf(id);return !!c&&(i>=NAT||!nlgForeign(lg,c))};
 /* alineaciones guardadas antes de esta regla: los extranjeros pasan a los últimos huecos */
 window.nlgNorm=(lg,ids)=>{const a=ids.slice(0,10);while(a.length<10)a.push(null);
  if(a.every((id,i)=>i>=NAT||!id||!nlgForeign(lg,cardOf(id))))return a;
  const nat=a.filter(id=>id&&!nlgForeign(lg,cardOf(id))),ext=a.filter(id=>id&&nlgForeign(lg,cardOf(id))).slice(0,MAXF),o=Array(10).fill(null);
  nat.slice(0,NAT).forEach((id,i)=>o[i]=id);ext.forEach((id,i)=>o[NAT+i]=id);nat.slice(NAT,NAT+MAXF-ext.length).forEach((id,i)=>o[NAT+ext.length+i]=id);return o};
 window.nlgUnlocked=()=>{const u=shopS().lgu;return Array.isArray(u)?u.filter(i=>DEF.some(d=>d.i===i)):[]};
 window.nlgHas=id=>nlgUnlocked().includes(id);
 window.nlgPrice=()=>{const n=nlgUnlocked().length;return PRECIOS[Math.min(n,PRECIOS.length-1)]};
 /* un MC solo puede estar en la alineación de una liga: devuelve la otra liga que lo tiene (o null) */
 window.nlgWhere=(cid,except)=>{if(!cid)return null;for(const id of nlgUnlocked()){if(id!==except&&nlgLineup(id).includes(cid))return id}return null};
 /* alineaciones: las de la partida corta (shop.lgx) o, en la partida larga, las suyas propias (shop.pl.lx) */
 window.nlgLx=()=>{const s=shopS();return window.plgOn&&plgOn()&&s.pl?(s.pl.lx||{}):(s.lgx||{})};
 window.nlgLxPut=(sh,lx)=>window.plgOn&&plgOn()&&sh.pl?{...sh,pl:{...sh.pl,lx}}:{...sh,lgx:lx};
 window.nlgLineup=id=>nlgNorm(nlgDef(id),nlgLx()[id]||[]);
 /* desbloquear: la primera es gratis, las demás cuestan monedas */
 window.nlgUnlock=async id=>{if(!S.me||S.alView||S.lgBusy)return;const d=nlgDef(id);if(!d||nlgHas(id))return;
  const price=nlgPrice(),bal=coinBal(),first=nlgUnlocked().length===0;
  if(!first&&bal<price){try{achFail('Te faltan '+(price-bal)+' monedas.')}catch(e){}return}
  if(!confirm(first?`Esta será tu liga gratuita: ${d.n}. Las demás se desbloquean con monedas. ¿Elegirla?`:`¿Desbloquear ${d.n} por ${price} monedas?`))return;
  S.lgBusy=true;const s=shopS(),nx={...s,lgu:[...nlgUnlocked(),id],spent:(s.spent||0)+(first?0:price)};let ok=false;
  try{ok=await shopSave(nx,'No se pudo desbloquear la liga.')}catch(e){console.error('nlgUnlock',e)}
  S.lgBusy=false;if(ok){try{coinCount(bal,coinBal())}catch(e){}}R()};
 /* mejores cartas: 8 de la nacionalidad y, en los 2 últimos huecos, las 2 mejores que queden (de cualquier país). cards ya viene ordenado de mejor a peor */
 window.nlgBest=(lg,cards)=>{const nat=cards.filter(c=>!nlgForeign(lg,c)).slice(0,NAT),used=new Set(nat.map(c=>c.id)),ext=cards.filter(c=>!used.has(c.id)).slice(0,MAXF),o=Array(10).fill(null);
  nat.forEach((c,i)=>o[i]=c.id);ext.forEach((c,i)=>o[NAT+i]=c.id);return o};
/* sedes: cada jornada de una liga nacional se disputa en una ciudad distinta (sorteo determinista por semilla) */
 const SEDES={es:['Madrid','Barcelona','Valencia','Sevilla','Zaragoza','Bilbao','Málaga','A Coruña','Salamanca','Granada','Murcia','Valladolid','Palma','Alicante'],
  ar:['Buenos Aires','Córdoba','Rosario','Mendoza','La Plata','Mar del Plata','Tucumán','Salta','Neuquén','Bahía Blanca','Santa Fe','Ushuaia'],
  mx:['Ciudad de México','Guadalajara','Monterrey','Puebla','Tijuana','León','Mérida','Querétaro','Cancún','Oaxaca','Veracruz','Chihuahua'],
  cl:['Santiago','Valparaíso','Concepción','Viña del Mar','Antofagasta','Temuco','La Serena','Iquique','Rancagua','Puerto Montt','Valdivia','Punta Arenas'],
  pe:['Lima','Arequipa','Cusco','Trujillo','Chiclayo','Piura','Iquitos','Huancayo','Tacna','Callao','Cajamarca','Ayacucho'],
  co:['Bogotá','Medellín','Cali','Barranquilla','Cartagena','Bucaramanga','Pereira','Manizales','Cúcuta','Santa Marta','Ibagué','Pasto'],
  ca:['Santo Domingo','San Juan','La Habana','Caracas','Ciudad de Panamá','Quito','Guayaquil','La Paz','Maracaibo','Punta Cana','Santiago de los Caballeros','Santa Cruz']};
 window.nlgSedes=(id,seed,n)=>{const a=(SEDES[id]||[]).slice();let x=((seed>>>0)^0x5bd1e995)>>>0;const r=()=>{x=(Math.imul(x^x>>>15,0x2c1b3c6d)+0x6D2B79F5)>>>0;return (x>>>8)/16777216};
  for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,n||10)};
})();
