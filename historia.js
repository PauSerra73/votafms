/* ===== VotaFMS · Modo Historia "El Último Cypher" (vista previa SOLO para admin · funciona sin internet) =====
   Se carga después de arena.js. Usa: S, R, go, navH, VIEW, isAdmin, albCard, shopS, shopSave y window.ARX (de arena.js).
   Prefijo hq (antes hx): hx ya lo usa el apartado de salas en grupo de index.html (hxOpen) y varios estilos.
   El progreso se guarda en el teléfono (localStorage). Solo se escribe en la nube al reclamar monedas. */
(function(){
const isA=()=>{try{return typeof isAdmin==='function'&&!!isAdmin()}catch(e){return false}};
const BASE_={com:60,rar:70,epi:80,leg:90};
const fbk=()=>{const al=()=>{try{return window.ALB||ALB||[]}catch(e){return[]}};
 return {own:()=>{let o={};try{o=albOwn()||{}}catch(e){}return al().filter(c=>o[c.id]>0)},byId:id=>al().find(c=>c.id===id),st:c=>({m:BASE_[c.r]||90,a:''}),nm:c=>String(c.n||''),BG:{sfx:{round(){}},say(){}}}};
const AX=()=>{const a=window.ARX;return a&&a.own&&a.byId&&a.st&&a.BG?a:fbk()};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>(S.me&&S.me.uid)||'anon';
const blank=()=>({card:'',done:{},pend:0,flags:{},items:[],pow:0,pro:0,ch:{},sm:0});
let H=null,Hu=null,busy=0;
const lo=()=>{const u=uid();if(H&&Hu===u)return H;Hu=u;try{H={...blank(),...JSON.parse(localStorage.getItem('vfms_hist_'+u)||'{}')}}catch(e){H=blank()}return H};
const sv=()=>{try{localStorage.setItem('vfms_hist_'+uid(),JSON.stringify(H))}catch(e){}};
const HS=()=>S.hs||(S.hs={scr:'home'});
const up=()=>{R();try{window.scrollTo(0,0)}catch(e){}};
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);

/* ---------- personajes y rivales ---------- */
const SP={narr:['🎙️','Narradora','#94a3b8'],kora:['👵','Mamá Kora','#f59e0b'],chispa:['⚡','Chispa','#22d3ee'],pelusa:['🧢','Pelusa','#f97316'],mudo:['🤐','El Mudo','#a78bfa'],cuchillo:['🔪','Tito Cuchillo','#ef4444'],valk:['🦅','Valkiria','#c084fc'],luna:['🌙','Luna','#60a5fa'],pixel:['🎧','DJ Pixel','#2dd4bf'],reina:['👑','La Reina del Neón','#ec4899'],cobra:['💼','El Cobrador','#a3a3a3'],hierro:['⚙️','Hierro','#94a3b8'],maestro:['🎤','Maestro Lírico','#fbbf24'],vacio:['🕳️','Don Vacío','#e2e8f0'],yo:['','','#38bdf8']};
const RV={
 pelusa:{n:'Pelusa',e:'🧢',p:56,w:'Flow',s:'Punchline',c:'#f97316',a:'El de la esquina',t:'Ese micro es de mi hermano, {n}.'},
 mudo:{n:'El Mudo',e:'🤐',p:62,w:'Ingenio',s:'Doble tempo',c:'#a78bfa',a:'El que no habla',t:'(levanta un cartel) «Te reto, {n}.»'},
 cuchillo:{n:'Tito Cuchillo',e:'🔪',p:70,w:'Flow',s:'Punchline',c:'#ef4444',a:'Rey del Callejón',boss:1,t:'Aquí se paga por hablar, {n}.'},
 sombra:{n:'La Sombra de Eco',e:'🌫️',p:77,w:'Coherencia',s:'Puesta en escena',c:'#64748b',a:'Pasos en la oscuridad',t:'...'},
 valk:{n:'Valkiria',e:'🦅',p:84,w:'Doble tempo',s:'Respuesta',c:'#c084fc',a:'La rapera brillante',boss:1,t:'{n}, esta vez no te vas a esconder.'},
 toro:{n:'Toro',e:'🐂',p:84,w:'Ingenio',s:'Flow',c:'#f43f5e',a:'Portero del Eclipse',t:'Sin lista no pasas, {n}.'},
 reina:{n:'La Reina del Neón',e:'👑',p:94,w:'Puesta en escena',s:'Ingenio',c:'#ec4899',a:'Dueña de la noche',boss:1,t:'La noche es mía, {n}. Pídeme permiso.'},
 mudo2:{n:'El Mudo',e:'🤐',p:96,w:'Coherencia',s:'Doble tempo',c:'#8b5cf6',a:'Más fuerte que nunca',t:'{n}, esta vez no me vas a ganar.'},
 cobra:{n:'El Cobrador',e:'💼',p:101,w:'Respuesta',s:'Métricas',c:'#a3a3a3',a:'La mano de Don Vacío',t:'Todo tiene precio, {n}. Hasta tu nombre.'},
 pixel:{n:'DJ Pixel',e:'🎧',p:103,w:'Métricas',s:'Puesta en escena',c:'#14b8a6',a:'El Traidor',boss:1,t:'Lo siento, {n}. De verdad.'},
 hierro:{n:'Hierro',e:'⚙️',p:103,w:'Flow',s:'Métricas',c:'#94a3b8',a:'Primera arena',t:'El Maestro me enseñó todo, {n}. Y me lo quitaron.'},
 gelido:{n:'Gélido',e:'🧊',p:107,w:'Ingenio',s:'Coherencia',c:'#38bdf8',a:'Sangre fría',t:'No siento nada, {n}. Ni tus barras.'},
 sombra2:{n:'La Sombra del Maestro',e:'🌑',p:111,w:'Respuesta',s:'Puesta en escena',c:'#475569',a:'Guardiana de la séptima arena',boss:1,t:'Aprendí del Maestro lo que tú nunca sabrás, {n}.'},
 cuchillo2:{n:'Tito Cuchillo',e:'🔪',p:109,w:'Doble tempo',s:'Punchline',c:'#dc2626',a:'La revancha',t:'Me debes una, {n}.'},
 guardia:{n:'Guardia de la Arena',e:'🛡️',p:113,w:'Punchline',s:'Métricas',c:'#64748b',a:'Muro de la Arena Central',t:'Por aquí no pasa nadie, {n}.'},
 vacio:{n:'Don Vacío',e:'🕳️',p:118,w:'Coherencia',s:'Respuesta',c:'#e2e8f0',a:'Dueño de la Arena Central',boss:1,t:'Todo el mundo se vende, {n}. Tú también.'}};
const NA=['Métricas','Respuesta','Ingenio','Punchline','Flow','Coherencia','Puesta en escena','Doble tempo'];

/* ---------- constructores de escenas ---------- */
const sy=(w,t,o)=>({k:'say',w,t,...o});
const q=(t,o,x)=>({k:'q',t,o:o.map(a=>({t:a[0],ok:!!a[1],why:a[2]||'',fl:a[3]})),...x});
const rm=(t,ok,b1,b2,x)=>q(t,[[ok,1],[b1,0,'No rima. Una barra que no cierra pierde la ronda.'],[b2,0,'Suena bien, pero no rima con la barra.']],{tipo:'Freestyle',...x});
const fi=(r,x)=>({k:'f',r:RV[r],...x});
const be=(t,rd,need,sp)=>({k:'b',t,rd,need,sp});
const fd=(t,item,coins)=>({k:'find',t,item,coins});
const gv=(item,t)=>({k:'give',item,t});
const ls=(item,t)=>({k:'lose',item,t});
const IF=(f,v,s)=>({...s,if:[f,v]});
const NOT=(f,v,s)=>({...s,ifnot:[f,v]});

/* ---------- la historia ---------- */
const CH=[
{n:'Barrio Bajo',ic:'🏚️',lugar:'Calle',ti:'Voz del Barrio',b:'Sin crew, sin nombre y con un micrófono prestado.',c:['#475569','#1e293b'],ms:[
 {t:'Micrófono prestado',pay:40,steps:[
  sy('narr','Barrio Bajo. Aquí las luces de la ciudad no llegan, pero las rimas sí. {n}, una carta legendaria que nadie quiere mirar de frente, lleva tres noches durmiendo bajo un puente con un micrófono que no es suyo.'),
  sy('pelusa','Ey, {n}. Ese micro es de mi hermano. ¿Lo devuelves o lo hablamos en rima?'),
  q('Pelusa y su gente te rodean. ¿Qué haces?',[['Devuelvo el micro y salgo corriendo',0,'En el barrio, quien corre el primer día corre toda la vida. Perdiste el respeto antes de empezar.'],['Acepto el reto: si gano, el micro es mío',1],['Les digo que me confundieron con otra persona',0,'Nadie te creyó. Una carta legendaria no pasa desapercibida.']]),
  sy('pelusa','Tú lo pediste. ¡Que suene el beat!'),
  fi('pelusa',{hint:1}),
  sy('pelusa','Está bien, está bien... quédate el micro. Pero Cuchillo se va a enterar de ti, {n}.'),
  sy('narr','Primera noche, primera victoria. El barrio ya sabe tu nombre.')]},
 {t:'La esquina de Mamá Kora',pay:45,steps:[
  sy('narr','Con el estómago vacío, sigues el olor a sopa hasta una esquina donde una señora grita más fuerte que cualquier parlante.'),
  sy('kora','¿Tú eres {n}? Vi lo que hiciste con Pelusa. Siéntate, que nadie rapea con la barriga vacía.'),
  sy('kora','Dos reglas del barrio: no hables mal de quien te da de comer, y nunca le des la espalda a quien te reta.'),
  q('Un vecino se burla de la sopa de Mamá Kora delante de todos. ¿Qué haces?',[['Me río con él para caerle bien',0,'Reírte de quien te dio de comer rompe la primera regla.'],['Defiendo a Mamá Kora con una rima, sin faltarle el respeto a él',1,'','kora|fiel'],['Hago como que no oigo nada',0,'Quedarte callado también es una forma de traicionar.']]),
  q('Pelusa aparece y te reta otra vez, pero esta vez de espaldas, para humillarte. ¿Cómo respondes?',[['Me doy la vuelta y sigo comiendo',0,'Segunda regla: nunca le des la espalda a quien te reta.'],['Lo miro de frente y acepto el reto',1],['Le tiro la sopa encima',0,'Eso no es rap, es un desastre. Y Mamá Kora no te lo perdona.']]),
  fd('👀 Bajo la mesa hay un papel doblado con letras desordenadas.','Nota de Mamá Kora',15),
  sy('kora','Era de mi marido, que en paz descanse... guárdala, {n}. Duerme en el cuarto de atrás. En este barrio, la familia se elige.')]},
 {t:'Chispa y el teléfono roto',pay:50,steps:[
  sy('narr','Del otro lado de la pared, alguien graba rimas con un teléfono que tiene la pantalla rota.'),
  sy('chispa','¡Eh! ¿Tú eres {n}? ¡Soy Chispa! Grabo todo lo que pasa en el barrio. Necesito una barra tuya para mi canal.'),
  be('Chispa te pone un beat de prueba. Toca ¡Ahora! cuando la barra esté en lo verde.',3,2,1.1),
  rm('Chispa te da el principio: «Tengo la rima, tengo el control, levanto el micro y brilla el ___»','sol','luna','pared'),
  q('Chispa te pide tu mejor barra para su video, pero así tus rivales podrían aprendérsela. ¿Qué haces?',[['Se la presto: un amigo vale más que una barra',1,'','chispa|amigo'],['No se la presto: mis barras son mías',1,'','chispa|frio']],{tipo:'Decisión'}),
  IF('chispa','amigo',sy('chispa','¡Te debo una, {n}! Mi canal llega a toda la ciudad. Si necesitas algo, solo dime.')),
  IF('chispa','frio',sy('chispa','Está bien... pero no se me olvida que dijiste que no, {n}.')),
  sy('narr','Alguien acaba de ver tu cara en una pantalla rota. Pronto la verá toda la ciudad.')]},
 {t:'El Mudo no perdona',pay:55,steps:[
  sy('narr','Al caer la noche, un tipo con capucha sale de la oscuridad. No dice una palabra. Solo te entrega una nota.'),
  sy('mudo','«Soy El Mudo. Ya no hablo, pero mis rimas gritan. Te reto, {n}.»'),
  q('El Mudo no habla; solo escribe y levanta carteles. Para ganarle, ¿qué haces primero?',[['Gritarle más fuerte que él',0,'Contra quien no habla, el ruido no impresiona.'],['Mantener la calma y responderle con barras precisas',1],['Taparle el micrófono',0,'Hacer trampa no es ganar, es perder con otro nombre.']]),
  fi('mudo',{hint:1}),
  sy('mudo','(levanta un cartel) «No fue suerte. Lo reconozco.»'),
  q('El Mudo perdió. ¿Cómo cierras la pelea?',[['Le aplaudo: fue un gran rival',1,'','mudo|respeto'],['Me burlo de él delante de todos',1,'','mudo|rencor']],{tipo:'Decisión'}),
  IF('mudo','respeto',sy('narr','El Mudo asiente despacio. En esta ciudad hay alguien que te respeta, aunque no hable.')),
  IF('mudo','rencor',sy('narr','El Mudo te mira sin parpadear. Vas a volver a verlo, y no será una charla amistosa.'))]},
 {t:'Rey del Callejón',boss:1,pay:120,steps:[
  sy('narr','Todo el Barrio Bajo se reúne en el Callejón Rojo. Tito Cuchillo, el rey de las esquinas, quiere conocer a la carta legendaria que sacudió su territorio.'),
  sy('cuchillo','{n}... mucho ruido para ser nueva. Esto no es un juego, {n}: aquí se paga por hablar.'),
  IF('chispa','amigo',sy('chispa','¡Estoy grabando todo, {n}! ¡Toda la ciudad lo va a ver!')),
  sy('kora','Respira, {n}. Ya eres de este barrio.'),
  q('Cuchillo domina el Punchline, pero se desespera cuando le aceleran el ritmo. ¿Qué estrategia usas?',[['Responderle punchline contra punchline',0,'Es jugar en su terreno. Cuchillo lleva años ganando así.'],['Atacarlo con Flow y Doble tempo',1],['Quedarme callado esperando que se canse',0,'Contra un rey de esquina, el silencio es rendirse.']],{tipo:'Estrategia'}),
  fi('cuchillo',{hint:1,bo:5}),
  sy('cuchillo','No... no puede ser. Nadie me había... {n}.'),
  gv('Dirección: Estudio Fantasma, Calle Eco 12','Del bolsillo de Cuchillo cae un papel arrugado. Algo mucho más grande que el barrio te está esperando.')]}],
 sum:()=>'El barrio ya sabe tu nombre. Ganaste tu micrófono, tu cuarto en casa de Mamá Kora y a un rey de esquina. '+(lo().flags.chispa==='amigo'?'Chispa grabó todo y ahora es tu amigo. ':'Chispa quedó con la espina de tu «no». ')+(lo().flags.mudo==='respeto'?'El Mudo te respeta.':'El Mudo te guarda rencor.')},

{n:'El Estudio Fantasma',ic:'🎚️',lugar:'Estudio',ti:'Sombra del Estudio',b:'Una cinta rota, pasos en la oscuridad y una rival que no perdona.',c:['#7c3aed','#2e1065'],ms:[
 {t:'Puertas cerradas',pay:60,steps:[
  sy('narr','Calle Eco 12. Un cartel descolorido dice «Estudio Fantasma». Tres puertas, ninguna cede, y alguien acaba de apagar la luz de la calle.'),
  IF('chispa','amigo',sy('chispa','¡Te seguí, {n}! Dije que te debía una. Si te atoras, te soplo la respuesta.')),
  IF('chispa','frio',sy('chispa','No vine a ayudarte, {n}. Vine a grabar. Ni se te ocurra pedirme nada.')),
  q('Una puerta tiene la chapa oxidada, otra un candado nuevo y la tercera está entreabierta con luz. El polvo cubre las dos de los lados. ¿Cuál abres?',[['La entreabierta: la luz invita',0,'Es una trampa: tiene polvo en el marco. Nadie la usa hace años.'],['La del candado nuevo: alguien entra por ahí',1],['La oxidada: nadie la vigila',0,'Está soldada por el óxido. Perdiste el tiempo y alguien te vio.']],{tipo:'Observación',tm:20}),
  fd('👀 Detrás del candado hay una caja con una llave y un recorte de periódico.','Llave del Estudio Fantasma',20),
  be('El panel de seguridad suena a compás. Sigue el ritmo para desactivarlo.',3,2,1.0),
  sy('narr','Dentro huele a cinta vieja y a polvo. En la pared, un afiche: «Cypher Eterno». Alguien arrancó la esquina donde aparecía el micrófono dorado del Maestro Lírico.')]},
 {t:'La cinta rota',pay:65,steps:[
  sy('narr','En la cabina de grabación hay un reproductor con una cinta partida a la mitad. La voz que sale es grave, cansada, y es la del Maestro Lírico.'),
  sy('maestro','«...si alguien escucha esto, el micrófono no está perdido. Lo escondí donde solo suena lo que no se vende. Busca... el último cypher...» (se corta)'),
  fd('👀 En el suelo hay un trozo de cinta con un número escrito a mano: 7.','Fragmento de cinta «7»',20),
  rm('Para reparar la cinta debes completar la barra que dejó el Maestro: «La palabra no se compra, la palabra se gana, no la vende el dinero ni la guardan en una ___»','ventana','caja','moneda',{tm:16}),
  q('Para pegar la cinta tienes un solo intento. ¿Qué haces?',[['La pego a toda prisa para no perder tiempo',0,'Se arrugó y la voz se perdió. La cinta no se arregla con prisa.'],['Alineo los dos bordes con cuidado y la pego despacio',1],['La tiro: seguro que no sirve',0,'Era la única pista del Maestro. No podías tirarla.']],{tipo:'Decisión'}),
  be('La cinta suena con un compás cada vez más rápido. ¡Mantén el ritmo!',4,3,0.95),
  sy('narr','La grabación se oye completa por un segundo. Después, en el pasillo, se oye algo que no es la cinta: pasos. Alguien más está en el estudio.')]},
 {t:'Pasos en la oscuridad',pay:70,steps:[
  sy('narr','Apagas las luces. Los pasos se detienen cuando tú te detienes. Alguien te sigue desde que entraste.'),
  q('No ves nada. Los pasos vienen de la izquierda, pero el eco los hace sonar de la derecha. ¿Hacia dónde te giras?',[['A la derecha, porque ahí suena',0,'Era el eco. Te golpeaste con un amplificador.'],['A la izquierda, donde el aire se mueve',1],['No me giro: espero a que se acerque',0,'Esperó a que bajaras la guardia. Te tiró al suelo.']],{tipo:'Observación',tm:14}),
  sy('narr','Una figura sin rostro salta desde la oscuridad con un micrófono en la mano. No dice quién es. Solo rima.'),
  fi('sombra',{hint:1}),
  sy('narr','La figura retrocede y se deshace entre las sombras. En el suelo queda un guante negro con un símbolo: un ave con las alas abiertas.'),
  gv('Guante negro con un ave','Quien te seguía trabajaba para alguien que usa un ave como firma. Y sabe exactamente quién eres.')]},
 {t:'Valkiria',pay:75,steps:[
  sy('narr','Al día siguiente, en la Plaza de las Rimas, todos hablan de ti. Y en el escenario central te espera alguien con alas pintadas en la chaqueta.'),
  sy('valk','Soy Valkiria. Mi gente te estuvo siguiendo. Dicen que eres la carta legendaria que nadie vio venir, {n}. Demuéstralo aquí, delante de todos.'),
  q('Si dices que no, el público te abuchea. Si aceptas, ella tiene la ventaja del escenario. ¿Qué haces?',[['Acepto, aunque sea su casa',1,'','valk|humillada'],['Acepto, pero pido que cambien el beat',1,'','valk|humillada']],{tipo:'Decisión'}),
  sy('narr','Valkiria no improvisa: ya conocía cada una de tus barras. Gana ronda tras ronda, y la plaza entera ríe cuando tu micrófono se apaga a mitad de verso.'),
  sy('valk','Eso fue todo, {n}. Un nombre grande para tan poco micrófono.'),
  IF('chispa','amigo',sy('chispa','(en voz baja) Tranquila, {n}, no grabé nada. Yo no hago eso con los míos.')),
  IF('chispa','frio',sy('chispa','Lo tengo todo grabado, {n}. Y creo que va a gustarle a mucha gente.')),
  q('Humillada delante de todos, Valkiria se acerca y te dice algo en voz baja: «Don Vacío me ofreció un contrato. Lo rompí.» ¿Qué le respondes?',[['«Entonces tú y yo no somos tan distintas»',1,'','valk|respeto'],['«Mentirosa: todos se venden»',1,'','valk|desprecio']],{tipo:'Decisión'}),
  sy('valk','Veremos si en verdad eres una leyenda. Ven a buscarme cuando estés lista.')]},
 {t:'Reto en vivo: Valkiria',boss:1,pay:150,steps:[
  sy('narr','Una semana después, la plaza se llena otra vez. Esta vez es transmisión en vivo: Chispa, Pelusa y media ciudad miran.'),
  sy('valk','Mismo escenario, {n}. Esta vez trae algo mejor que tu orgullo.'),
  IF('valk','desprecio',sy('valk','Me llamaste mentirosa, {n}. Esta ronda es por eso.')),
  IF('valk','respeto',sy('valk','Dijiste que tú y yo éramos parecidas. Vamos a comprobarlo, {n}.')),
  q('Valkiria domina la Respuesta, pero pierde el hilo cuando la obligan a improvisar con doble tempo. ¿Qué haces?',[['Contestarle barra por barra',0,'Es su especialidad. Te devolvió cada una mejorada.'],['Cambiar el compás y obligarla a seguirte',1],['Insultarla para desconcentrarla',0,'El público te abucheó. Perdiste el respeto de la plaza.']],{tipo:'Estrategia',tm:18}),
  fi('valk',{hint:1,bo:5}),
  sy('valk','(aplaude lento) Bien. Ahora sí eres una rival. Pero el Maestro no es el único que desapareció, {n}.'),
  gv('Cinta «Estudio Fantasma, sala B»','Valkiria deja caer una cinta. Alguien en la ciudad no quiere que encuentres el micrófono dorado.')]}],
 sum:()=>'El Estudio Fantasma te dio las primeras pistas del micrófono dorado y una rival de verdad. '+(lo().flags.valk==='respeto'?'Valkiria te respeta, aunque te lo haga difícil.':'Valkiria te guarda rencor desde la plaza.')},

{n:'Noche de Neón',ic:'🪩',lugar:'Club',ti:'Reina de la Noche',b:'Clubes, favores, deudas y un crew que armar.',c:['#db2777','#500724'],ms:[
 {t:'Lista de invitados',pay:75,steps:[
  sy('narr','La pista te lleva al Club Eclipse, el centro de la noche. Hay fila hasta la esquina y un portero del tamaño de una puerta.'),
  sy('toro','Soy Toro. Sin nombre en la lista no entras, {n}.'),
  q('Tu nombre no está en la lista. Detrás de ti, Valkiria y su gente miran. ¿Cómo entras?',[['Me cuelo por la parte de atrás',0,'Toro lo vio venir. Te sacó del club delante de todos.'],['Le pido que me deje demostrar con una ronda quién soy',1],['Le ofrezco monedas para que me deje pasar',0,'En el Eclipse, quien compra la entrada compra la deuda. Perdiste respeto.']],{tipo:'Decisión'}),
  fi('toro',{hint:1}),
  sy('toro','No hay lista que valga contra eso. Pasa, {n}. Pero cuida tu espalda: la noche cobra caro.'),
  sy('luna','(desde la barra) Ey, tú. La que acaba de tumbar a Toro. Si quieres sobrevivir esta noche, ven aquí.')]},
 {t:'El club Eclipse',pay:80,steps:[
  sy('narr','Dentro, el Eclipse es luces, humo y un escenario donde se baten los mejores. En un rincón, una chica de pelo azul discute con un hombre de traje.'),
  sy('luna','Soy Luna. Canto, rimo y toco lo que haga falta. Ese del traje quiere que firme con Don Vacío. Si no firmo, me cierran los clubes.'),
  q('Luna te mira esperando una respuesta. El del traje te observa. ¿Qué haces?',[['La ayudo: le pido al DJ que corte la música y expongo al del traje',1,'','luna|leal'],['Me alejo: no es mi problema',1,'','luna|fria']],{tipo:'Decisión'}),
  IF('luna','leal',sy('luna','¡Nadie había dado la cara por mí, {n}! Cuando me necesites, mi voz es tuya.')),
  IF('luna','fria',sy('luna','Lo entiendo. Todos tienen sus problemas. Pero yo no olvido quién se queda y quién se va, {n}.')),
  rm('El DJ te lanza la barra: «Entró la leyenda a la pista, aquí nadie la para, el ritmo la sigue y la noche se ___»','prepara','termina','oscurece',{tm:15}),
  be('El escenario te espera. Sigue el compás del DJ sin fallar.',4,3,0.9),
  sy('narr','El público se pone de pie. Un tipo de gafas oscuras, detrás de la cabina, te mira. Es DJ Pixel, y sonríe como si ya te conociera.')]},
 {t:'Favores y deudas',pay:85,steps:[
  sy('narr','En el Eclipse nada es gratis. Todo lo que ganaste esta noche tiene un precio.'),
  sy('pixel','Soy Pixel, el DJ de la casa. Me gusta ver a quien sube rápido. Pero la noche tiene reglas: aquí se pagan los favores.'),
  q('Alguien del club te ofrece pagar una deuda con un favor: llevar un sobre cerrado a Don Vacío. No sabes qué hay dentro. ¿Qué haces?',[['Lo llevo: una deuda menos',1,'','sobre|acepto'],['No lo llevo: no sé qué es',1,'','sobre|rechazo']],{tipo:'Decisión'}),
  IF('sobre','acepto',sy('narr','Llevas el sobre. Cuando lo entregas, nadie te da las gracias. Pero alguien anota tu nombre en una libreta.')),
  IF('sobre','rechazo',sy('narr','Dejas el sobre en la barra. Quien lo ofreció se aleja molesto. Tienes un enemigo menos amable... pero las manos limpias.')),
  q('Pelusa aparece borracho en la puerta: te debe un favor, pero tú ahora le debes uno a Mamá Kora. ¿A quién ayudas primero?',[['A Mamá Kora: quien da de comer va primero',1,'','kora|fiel'],['A Pelusa: así nos quitamos de enemigos',1,'','pelusa|aliado']],{tipo:'Decisión',tm:15}),
  q('Valkiria te desafía a una ronda relámpago. Para mantener tu fama, tienes que contestar rápido: la mejor respuesta a «¿quién eres?»',[['«Soy quien no vende su voz»',1],['«Soy la carta que nadie pidió»',0,'Es una respuesta a medias. No cierra la barra.'],['«Soy lo que tú quieras»',0,'Eso es venderte. El público lo notó.']],{tipo:'Relámpago',tm:8}),
  sy('narr','Al salir, el aire de la noche te pesa. Todos quieren algo de ti, y tú aún no sabes quién eres en esta ciudad.')]},
 {t:'Armando el crew',pay:90,steps:[
  sy('narr','Amaneció. Ya no puedes seguir sola: necesitas un crew de verdad. En una mesa del fondo del Eclipse, las opciones te miran.'),
  sy('pixel','Yo me apunto, {n}. Pongo los beats, tú pones la leyenda. Con eso no hay quien nos pare.'),
  q('Tu segundo integrante pondrá el estilo del crew. ¿A quién reclutas?',[['A Pelusa: ya no es enemigo y conoce el barrio',1,'','crew|pelusa'],['A Chispa: grabará todo lo que hagamos',1,'','crew|chispa'],['A Luna: su voz abre cualquier puerta',1,'','crew|luna']],{tipo:'Decisión'}),
  IF('crew','pelusa',sy('pelusa','¡Nadie me había ofrecido un lugar en un crew! Hasta me dan ganas de devolver el micro de mi hermano.')),
  IF('crew','chispa',sy('chispa','¡Voy a grabar la historia del crew que cambió la ciudad!')),
  IF('crew','luna',sy('luna','Tu voz y la mía, {n}. Con eso hacemos temblar el Eclipse.')),
  rm('Ensayo del crew: «Somos tres voces y suenan como una sola, ni el miedo nos frena ni el dinero nos ___»','controla','mueve','vence',{tm:14}),
  be('El crew ensaya la primera canción. ¡Que todos entren a tiempo!',5,4,0.85),
  sy('narr','El crew tiene nombre. Esa misma noche, la ciudad empieza a cantarlo. Y alguien, desde una mesa en penumbra, anota cada nombre en una lista.')]},
 {t:'La Reina del Neón',boss:1,pay:170,steps:[
  sy('narr','La noche termina con un reto que no puedes rechazar. La dueña de las pistas, La Reina del Neón, baja de su palco para enfrentarte.'),
  sy('reina','Todos dicen que eres leyenda, {n}. Aquí solo hay una reina. Pídeme permiso para seguir en mi ciudad.'),
  IF('luna','leal',sy('luna','¡Puedes con ella, {n}! ¡Todo el club está contigo!')),
  q('La Reina del Neón domina la Puesta en escena, pero se desconcentra cuando le contestan con Ingenio. ¿Qué haces?',[['Superarla en espectáculo: luces más fuertes',0,'En su club, su espectáculo siempre gana.'],['Dejarla hablar y contestarle con Ingenio',1],['Pedirle al DJ que baje el sonido',0,'Hacer trampa en su casa es perder dos veces.']],{tipo:'Estrategia',tm:16}),
  fi('reina',{hint:1,bo:5}),
  sy('reina','(se quita la corona un segundo) Eres buena, {n}. Muy buena. Por eso te lo digo: en tu crew hay alguien que le canta a Don Vacío.'),
  gv('Advertencia de La Reina','No sabes quién es. Pero a partir de ahora, cada sonrisa del crew parece tener doble sentido.')]}],
 sum:()=>'Entraste al Eclipse, hiciste crew y tumbaste a la Reina. '+(lo().flags.luna==='leal'?'Luna es tu amiga de verdad. ':'Luna quedó con distancia. ')+'Pero la Reina te avisó: alguien de tu círculo trabaja para Don Vacío.'},

{n:'La Traición',ic:'🗡️',lugar:'Calle oscura',ti:'Sin Miedo a la Traición',b:'Alguien de tu círculo trabaja para Don Vacío.',c:['#b91c1c','#450a0a'],ms:[
 {t:'Un micro menos',pay:95,steps:[
  sy('narr','El crew celebra hasta el amanecer. Cuando despiertas, el micrófono que ganaste en el Barrio Bajo, el primero que fue tuyo, ya no está.'),
  ls('Micrófono del Barrio','Alguien entró mientras dormían. Se llevó el micrófono, y con él, la primera prueba de que empezaste desde abajo.'),
  sy('kora','Lo siento, {n}. Anoche escuché pasos en la escalera y pensé que eran del crew.'),
  IF('kora','fiel',sy('kora','Me defendiste cuando nadie lo hizo. Ahora yo te defiendo a ti: voy a hablar con todo el barrio. Alguien vio algo.')),
  q('Ves tres posibles caminos. ¿Qué haces primero?',[['Gritarle al crew que alguien me traicionó',0,'Rompiste la confianza del grupo sin pruebas. Ahora todos se miran con sospecha.'],['Hablar con el crew uno por uno, en calma',1],['Callarme y vigilar sola',0,'Sin el crew, no tienes ojos suficientes. El traidor aprovechó para escapar.']],{tipo:'Decisión',tm:18}),
  be('Persigues un rastro de pisadas por el callejón. ¡Sigue el ritmo de la carrera!',4,3,0.85),
  sy('narr','Al final del callejón, un papel clavado en la pared: «Uno menos, {n}. Quedan tus amigos.» Sin firma.')]},
 {t:'Sospechosos',pay:100,steps:[
  sy('narr','Reúnes a los cuatro que estaban esa noche en el estudio. Todos juran inocencia. Pero alguien miente.'),
  sy('pelusa','Yo estaba con Mamá Kora, {n}. Pregúntale, pregúntale a quien quieras.'),
  sy('luna','Yo estaba en el escenario del Eclipse. Hay doscientas personas que me vieron.'),
  sy('chispa','Yo estaba grabando una transmisión. El video tiene la hora.'),
  sy('pixel','Yo... estaba solo en la cabina, {n}. Dormí ahí. Nadie me vio, es verdad. Pero nunca te haría eso.'),
  q('La puerta no fue forzada y el micrófono estaba sobre el amplificador, no dentro de una caja. ¿Qué te dice eso?',[['Que fue un desconocido muy hábil',0,'Un desconocido no habría sabido dónde estaba el micrófono.'],['Que alguien de dentro lo tomó con llave',1],['Que fue Pelusa por venganza',0,'Pelusa estaba con Mamá Kora. Acusaste a quien tenía coartada.']],{tipo:'Deducción',tm:20}),
  fd('👀 En el amplificador hay una huella de aceite de consola de mezclas.','Huella de aceite de consola',20),
  q('Esa huella solo puede venir de alguien que trabaja con equipos de mezcla. ¿A quién miras?',[['A Pixel, pero sin acusarlo todavía',1,'','pixel|sospecha'],['A Luna, porque tiene los mismos equipos',0,'Luna no toca la consola. Falló tu deducción.']],{tipo:'Deducción'}),
  sy('narr','No tienes pruebas, solo una huella y una sospecha. Pero necesitas más antes de acusar a alguien de tu propio crew.')]},
 {t:'El regreso del Mudo',pay:105,steps:[
  sy('narr','Esa noche, en la entrada del Eclipse, una figura con capucha te espera. No habla. Pero levanta un cartel.'),
  IF('mudo','rencor',sy('mudo','(cartel) «Te burlaste de mí, {n}. Entrené cada noche desde entonces.»')),
  IF('mudo','respeto',sy('mudo','(cartel) «Me trataste con respeto, {n}. Por eso te quiero ver con tu mejor nivel.»')),
  IF('mudo','rencor',sy('mudo','{n}, esta vez no me vas a ganar.')),
  q('El Mudo ahora domina la Coherencia, pero pierde el ritmo cuando le meten Doble tempo. ¿Qué haces?',[['Atacarlo con Coherencia: mejor que él',0,'Entrenó meses en eso. Te superó en cada barra.'],['Acelerar con Doble tempo y mantener tu línea',1],['Quedarte callada como él',0,'El silencio ya no te sirve contra alguien que habló por fin.']],{tipo:'Estrategia',tm:16}),
  fi('mudo2',{hint:1}),
  IF('mudo','respeto',sy('mudo','(cartel) «Buen combate. Si necesitas ayuda, avísame. Sé quién fue el que entró al estudio.»')),
  IF('mudo','rencor',sy('mudo','(cartel) «Ganaste otra vez. Pero no te debo nada. Lo que sé, me lo guardo.»')),
  sy('narr','Algo en el aire cambió. El Mudo no es el único que te vigilaba esta noche.')]},
 {t:'Cara a cara',pay:110,steps:[
  sy('narr','En un estacionamiento vacío, un hombre de traje gris te espera apoyado en un auto negro. No lleva micrófono. Lleva un maletín.'),
  sy('cobra','Me llaman El Cobrador. Vengo de parte de Don Vacío. Tu fama le interesa, {n}.'),
  q('El Cobrador abre el maletín: contratos, monedas y un micrófono dorado falso. «Todo es tuyo si firmas». ¿Qué haces?',[['Firmo: nadie me va a ofrecer algo así otra vez',0,'La palabra no se compra. Firmaste y perdiste tu voz. La historia termina aquí.'],['Rompo el contrato delante de él',1],['Pido tiempo para pensarlo',0,'En el mundo de Don Vacío, pensar es aceptar.']],{tipo:'Decisión',tm:15}),
  sy('cobra','Entonces lo haremos a la manera difícil. Todo tiene precio, {n}.'),
  fi('cobra',{hint:1}),
  sy('cobra','(guarda el maletín) Un consejo gratis: alguien de tu crew ya firmó. Mírale el bolsillo.'),
  gv('Recorte de contrato con tinta fresca','En el suelo queda una hoja rota. Reconoces la firma: alguien de tu crew vendió su voz.')]},
 {t:'El Traidor',boss:1,pay:190,steps:[
  sy('narr','En la cabina del Eclipse, a oscuras, solo brilla la consola de mezclas. Frente a ella, DJ Pixel, de espaldas.'),
  q('Tienes la huella de aceite, el contrato y la advertencia de La Reina. ¿Cómo lo confrontas?',[['Le grito delante de todos',0,'Se defendió con el público a su favor. Perdiste la ventaja.'],['Le muestro el contrato y espero a ver cómo reacciona',1],['Me voy y finjo que no sé nada',0,'Pixel supo que lo habías descubierto. Cerró la cabina con llave.']],{tipo:'Confrontación',tm:18}),
  sy('pixel','Lo siento, {n}. De verdad. Me dijeron que si no te entregaba, cerraban el club donde crecí.'),
  IF('luna','leal',sy('luna','(desde la puerta) No, Pixel... ¿cómo pudiste?')),
  sy('pixel','Pero ya firmé, y hay una deuda que pagar. Si quieres que te perdone, gáname.'),
  fi('pixel',{hint:1,bo:5}),
  sy('pixel','Gané lo que quería: saber que sí eres de verdad. Lo hice por miedo. No por maldad.'),
  q('Pixel está de rodillas, sin micrófono. ¿Qué haces?',[['Lo perdono, pero que deje de trabajar para Don Vacío',1,'','pixel|perdon'],['Lo expulso del crew para siempre',1,'','pixel|expulsado']],{tipo:'Decisión'}),
  IF('pixel','perdon',sy('pixel','Juro que voy a compensarlo. Voy a hacerles ver a todos qué hay detrás de Don Vacío.')),
  IF('pixel','expulsado',sy('narr','Pixel se marcha sin mirar atrás. El crew se queda en silencio. Algunas heridas tardan en curarse.')),
  sy('narr','El traidor ya no es un secreto. Y tu historia apenas empieza.')]}],
 sum:()=>'El traidor era Pixel, y tu crew casi se rompe. '+(lo().flags.pixel==='perdon'?'Lo perdonaste y ahora te debe una. ':'Lo expulsaste y el crew quedó marcado. ')+'Don Vacío ya sabe quién eres, y sigue tras el micrófono dorado.'},

{n:'Las Siete Arenas',ic:'🏟️',lugar:'Arena',ti:'Campeón de las Arenas',b:'El torneo clandestino donde se esconde la verdad del Maestro.',c:['#d97706','#431407'],ms:[
 {t:'La invitación negra',pay:110,steps:[
  sy('narr','Una mañana, un sobre negro aparece bajo la puerta de Mamá Kora. Dentro, una sola tarjeta: «Las Siete Arenas. Invitación única. Los vencedores conocerán la verdad.»'),
  sy('kora','No me gusta esto, {n}. Los sobres negros nunca traen cosas buenas. Pero tampoco puedes quedarte quieta.'),
  q('Las reglas del torneo: siete arenas, siete jefes, y quien pierde queda eliminado. Debes elegir cómo prepararte.',[['Entrenar sola, para que nadie conozca mis barras',1,'','prep|sola'],['Entrenar con el crew, para que me ayuden a corregir',1,'','prep|crew']],{tipo:'Decisión'}),
  IF('chispa','amigo',sy('chispa','Te grabé las rondas del Estudio. Ya vi cómo respiras antes de cada barra. Lo uso para entrenarte.')),
  IF('mudo','respeto',sy('mudo','(cartel) «Voy contigo. Sé de qué lado estás.»')),
  rm('Práctica: «Siete arenas, siete jefes, siete historias que contar, y yo sin miedo vengo a ___»','ganar','rendirme','huir'),
  be('El primer ensayo es contra reloj. Mantén el ritmo del metrónomo.',5,4,0.8),
  sy('narr','La ciudad despierta con rumores: el torneo clandestino existe, y está a punto de empezar.')]},
 {t:'Primera arena',pay:115,steps:[
  sy('narr','Una nave industrial abandonada. En el centro, un ring de acero, y sobre él, un hombre enorme con un micrófono en forma de martillo.'),
  sy('hierro','Soy Hierro. Fui alumno del Maestro Lírico. Me enseñó que la palabra no se compra... y luego Don Vacío me quitó hasta el nombre.'),
  q('Hierro domina el Flow, pero sus Métricas son lentas. ¿Cómo lo enfrentas?',[['Ganar en Flow: es su mejor arma',0,'Ahí no tienes ventaja. Hierro lleva años perfeccionándolo.'],['Cortarlo con Métricas rápidas y precisas',1],['Quedarte en un solo ritmo',0,'Un ritmo repetido es un blanco fácil para su martillo.']],{tipo:'Estrategia',tm:16}),
  fi('hierro',{hint:1}),
  sy('hierro','Perdí... pero no me siento derrotado. Te voy a contar algo: el Maestro no desapareció. Alguien lo escondió.'),
  fd('👀 En el micrófono de Hierro hay una inscripción: «Para el que no se vende».','Micrófono de Hierro (grabado)',25),
  sy('narr','Una arena menos. Seis para llegar a la verdad.')]},
 {t:'Sangre fría',pay:120,steps:[
  sy('narr','Las arenas 3, 4 y 5 son un solo corredor. No hay tiempo de pensar: cada decisión se paga con segundos.'),
  q('Arena 3: tres puertas, tres rivales. Solo una está desprotegida. «La que más ruido hace es la más débil.» ¿Cuál eliges?',[['La que suena más fuerte',1],['La que está en silencio',0,'El silencio era una trampa. Te encerraron.'],['La del medio, por equilibrio',0,'No existía el equilibrio. Cayó una reja.']],{tipo:'Relámpago',tm:8}),
  rm('Arena 4: el rival lanza «Soy hielo en tu cuello, soy frío en tu pared, no hay quien me derrite ni quien me haga ___»','ceder','volar','dormir',{tm:9}),
  be('Arena 5: el compás se acelera. ¡Un fallo y quedas fuera!',5,4,0.62),
  sy('gelido','Soy Gélido. Lo que sientes aquí no es miedo, es frío. Ni una barra tuya me llega, {n}.'),
  fi('gelido',{hint:1}),
  sy('gelido','Tu rima... me recordó a alguien. Al Maestro.'),
  sy('narr','Tres arenas en una sola noche. Tus manos siguen firmes. Lo que viene será peor.')]},
 {t:'El pasado del Maestro',pay:125,steps:[
  sy('narr','En la arena 6 no hay rival. Solo una sala oscura con un proyector antiguo y una cinta con un solo nombre: «Maestro Lírico».'),
  sy('maestro','«Fundé el Cypher Eterno para que nadie vendiera su palabra. Don Vacío fue mi mejor alumno. Cuando le dije que no a su contrato, me encerró en el sótano de la Arena Central.»'),
  q('El video se detiene. Una voz te susurra: «Ahora sabes demasiado. Puedes irte o seguir.» ¿Qué haces?',[['Me voy: es demasiado peligroso',0,'Te rendiste a mitad de camino. La ciudad sigue sin voz.'],['Sigo: el Maestro necesita ayuda',1],['Rompo el proyector para que nadie lo vea',0,'Destruiste la única prueba que tenías.']],{tipo:'Decisión',tm:15}),
  fd('👀 Debajo del proyector hay una llave oxidada con un número: 7.','Llave oxidada «7»',30),
  IF('pixel','perdon',sy('pixel','(por radio) {n}, esa llave abre el sótano de la Arena Central. Don Vacío la guarda... y yo conozco el camino.')),
  q('El video termina: «La palabra no se compra. Si alguien lo escucha, que busque el último cypher.» ¿Qué haces con la cinta?',[['La guardo: puede salvar al Maestro',1,'','cinta|guardada'],['La envío a Chispa para que la difunda',1,'','cinta|difundida']],{tipo:'Decisión'}),
  be('El proyector se acelera. ¡Sigue el ritmo antes de que se apague!',5,4,0.7),
  sy('narr','El Maestro Lírico no desapareció. Lo encerraron. Y la séptima arena guarda el resto.')]},
 {t:'La sombra del Maestro',boss:1,pay:220,steps:[
  sy('narr','La séptima arena es un teatro vacío, con una sola luz en el escenario. De la penumbra sale una figura encapuchada con un micrófono idéntico al dorado.'),
  sy('maestro','(en grabación) «Mi mejor alumna cuida esta arena. Se llama La Sombra. Fue la única que no se vendió... pero Don Vacío la convenció de que yo la había abandonado.»'),
  sy('narr','La Sombra no es un monstruo: es una alumna herida, y quiere pelear con la última persona que cree en el Maestro.'),
  q('La Sombra domina la Puesta en escena, pero se desarma cuando le contestan con Respuesta directa. ¿Qué haces?',[['Superarla en show: luces y gestos',0,'En su arena, su espectáculo siempre gana.'],['Contestarle cada barra de frente, sin adornos',1],['Pedirle piedad antes de empezar',0,'No hay piedad en la séptima arena. Perdiste.']],{tipo:'Estrategia',tm:16}),
  fi('sombra2',{hint:1,bo:5}),
  sy('narr','La Sombra baja el micrófono. Detrás de la capucha, una voz entrecortada.'),
  sy('maestro','(La Sombra) «Yo pensaba que el Maestro me había dejado. Si tú crees en él, yo también.»'),
  gv('Llave del sótano de la Arena Central','La Sombra te entrega la llave. Todo lo que queda es subir al trono y enfrentarte a Don Vacío.')]}],
 sum:()=>'Pasaste las siete arenas y descubriste la verdad: el Maestro Lírico está encerrado en el sótano de la Arena Central. '+(lo().flags.cinta==='difundida'?'La ciudad ya escuchó su voz.':'Guardas su cinta como un secreto.')},

{n:'El Último Cypher',ic:'🌆',lugar:'Arena Central',ti:'Leyenda del Último Cypher',b:'Todos los hilos se juntan en la Arena Central.',c:['#0ea5e9','#082f49'],ms:[
 {t:'Aliados',pay:130,steps:[
  sy('narr','La víspera de la batalla final. En la casa de Mamá Kora, la mesa está llena. Los que quedaron de tu lado se juntan.'),
  IF('chispa','amigo',sy('chispa','¡Estoy listo, {n}! Voy a transmitir la batalla a toda la ciudad. Nadie lo va a poder apagar.')),
  IF('mudo','respeto',sy('mudo','(cartel) «Aquí estoy. Esta vez, a tu lado.»')),
  IF('luna','leal',sy('luna','Mi voz es tuya, {n}. Aunque me cueste los clubes.')),
  IF('kora','fiel',sy('kora','Yo preparo la sopa. Y si alguien se mete contigo, lo saco a escobazos, {n}.')),
  IF('pixel','perdon',sy('pixel','Yo pongo los beats. Esta vez sin traiciones, {n}.')),
  q('Mamá Kora te pregunta cómo quieres dividir las tareas. ¿Qué haces?',[['Cada quien hace lo suyo, y yo me enfoco en Don Vacío',1],['Doy órdenes a todos, para controlar cada detalle',0,'Un crew no se maneja con órdenes. Se dividió y perdiste confianza.']],{tipo:'Decisión'}),
  be('Último ensayo del crew. ¡Que no falle nadie!',5,4,0.7),
  sy('narr','Mañana, el último cypher. Esta noche, la ciudad entera contiene el aliento.')]},
 {t:'Rivales que cambian de bando',pay:135,steps:[
  sy('narr','En el camino a la Arena Central, tus viejos rivales salen a tu paso. Algunos quieren detenerte. Otros quieren acompañarte.'),
  IF('pelusa','aliado',sy('pelusa','Aunque no lo creas, {n}, yo te debo una. Voy contigo.')),
  sy('cuchillo','Hace tiempo que no nos vemos, {n}. Don Vacío me prometió lo que tú me quitaste: mi corona.'),
  q('Tito Cuchillo te bloquea el paso. Puedes retarlo o intentar convencerlo. ¿Qué haces?',[['Lo reto: no hay otra manera',1],['Intento convencerlo con palabras',0,'No quiso escuchar. Te empujó fuera del camino.']],{tipo:'Decisión',tm:14}),
  fi('cuchillo2',{hint:1}),
  sy('cuchillo','Don Vacío me mintió. Me prometió todo y no me dio nada. No voy a estorbarte más, {n}.'),
  IF('mudo','rencor',sy('mudo','(cartel) «Aún te guardo rencor. Pero no soy de Don Vacío. Pasa.»')),
  sy('narr','Algunos rivales se quedaron en el camino. Otros ya no son enemigos. En esta ciudad, todos eligen de qué lado están.')]},
 {t:'Valkiria decide',pay:140,steps:[
  sy('narr','Frente a la Arena Central, Valkiria te espera con las alas pintadas y una mirada que no sabes leer.'),
  IF('valk','respeto',sy('valk','Me dijiste que éramos parecidas. Todavía no sé si me gustó.')),
  IF('valk','desprecio',sy('valk','Me llamaste mentirosa. Todavía lo recuerdo, {n}.')),
  sy('valk','Don Vacío me ofreció la corona si te detenía. O puedo ayudarte y perder todo lo que tengo.'),
  q('Valkiria duda entre su orgullo y la ciudad. ¿Qué le dices?',[['«No te pido que me ayudes. Te pido que elijas lo que te haga sentir limpia»',1,'','valk|perdon'],['«Si te quedas con él, te vas a arrepentir toda la vida»',1,'','valk|orgullo']],{tipo:'Decisión'}),
  IF('valk','perdon',sy('valk','(baja el micrófono) Nadie me había hablado así. Voy contigo, {n}. Pero que quede claro: esta vez, no pierdas.')),
  IF('valk','orgullo',sy('valk','No necesito tu sermón. Voy a pensarlo. Si entras sola, no me esperes.')),
  rm('Antes de entrar, Valkiria te reta a una barra final: «Dos voces suben al trono sin pedir perdón, y lo que no se compra se llama ___»','corazón','dinero','ciudad',{tm:12}),
  be('Último duelo de práctica con Valkiria.',5,4,0.65),
  sy('narr','Valkiria eligió. Ahora solo falta Don Vacío.')]},
 {t:'Subida al trono',pay:150,steps:[
  sy('narr','La Arena Central. Miles de personas esperan. La escalera hacia el trono está llena de guardias, cada uno con su propio micrófono.'),
  q('Los guardias están en tres filas. La fila de la izquierda es la más fuerte, la del centro, la más ruidosa, y la de la derecha, la más lenta. ¿Por dónde subes?',[['Por la izquierda, para impresionar',0,'Eran los más fuertes. Te arrasaron.'],['Por el centro, a pesar del ruido',0,'El ruido te desorientó. Perdiste el ritmo.'],['Por la derecha, aprovechando que son lentos',1]],{tipo:'Relámpago',tm:9}),
  be('Los guardias aceleran el compás. ¡Mantén el ritmo!',6,5,0.58),
  fi('guardia',{hint:1}),
  q('El último guardia te ofrece una salida: «Si te rindes, te dejo ir con todos tus amigos». ¿Qué haces?',[['Me rindo: así salvo a mis amigos',0,'La ciudad no necesita una salvadora que huye.'],['Rechazo: mis amigos y yo ganamos juntos',1]],{tipo:'Decisión',tm:10}),
  sy('narr','El público ruge. Las luces se encienden. Allá arriba, en el trono más alto, alguien sonríe con una corona vacía.')]},
 {t:'El Último Cypher',boss:1,pay:400,steps:[
  sy('narr','La Arena Central. Miles de voces. En el centro, un trono, y en él, Don Vacío, con el micrófono dorado en las manos.'),
  sy('vacio','Llegaste, {n}. Una carta legendaria con tanta fama y tan poca suerte. Todo el mundo se vende. Tú también.'),
  IF('chispa','amigo',sy('chispa','(por altavoz) ¡La ciudad entera te está viendo, {n}!')),
  q('Don Vacío domina la Respuesta, pero pierde el hilo cuando le contestan con Coherencia. ¿Qué haces?',[['Contestarle a su ritmo',0,'Tiene demasiada experiencia en eso.'],['Ordenar mis barras y mantener una sola línea',1],['Insultarlo para desconcentrarlo',0,'Don Vacío lo esperaba. Te devolvió el golpe.']],{tipo:'Estrategia',tm:16}),
  fi('vacio',{hint:1,bo:5}),
  sy('vacio','(lanza el micrófono dorado a tus pies) Con esto la ciudad rima a tu orden. Tómalo. Seremos socios.'),
  q('El micrófono dorado está a tus pies. Todos esperan. ¿Qué haces?',[['Lo tomo: con él puedo cambiar la ciudad',0,'La palabra no se compra, ni siquiera cuando es de oro. Don Vacío ganó.'],['Lo rompo: la palabra no se compra',1]],{tipo:'Decisión final',tm:20}),
  sy('narr','El micrófono dorado se hace pedazos. Y en el sótano de la Arena Central, una puerta se abre.'),
  sy('maestro','{n}... tú me liberaste. La palabra no se compra. Y tu voz, desde el primer día, fue la única que no cobró.'),
  sy('narr','Ahora el Cypher Eterno vuelve a encenderse. Y esa noche, la ciudad entera canta tu nombre.')]}],
 sum:()=>'Venciste a Don Vacío y el Cypher Eterno volvió a encenderse.'}];

const ALL=[];CH.forEach((c,ci)=>c.ms.forEach((m,i)=>{m.id=ALL.length+1;m.ch=ci;m.i=i;m.ready=1;ALL.push(m)}));
const M_=id=>ALL[id-1];
const PRO=['Hace años, la ciudad tenía un círculo de rap llamado el Cypher Eterno. Su regla era una sola: la palabra no se compra. Su fundador, el Maestro Lírico, lo cuidaba como a un templo.','Una noche, el Cypher se apagó. El Maestro desapareció y su micrófono dorado se perdió. Dicen que quien lo tenga puede hacer que todas las voces de la ciudad rimen a su orden.','Desde entonces manda Don Vacío, dueño de la Arena Central. Compra artistas, silencia a los que no se venden y convirtió las batallas en negocio.','Y ahora llegas tú: {n}, una carta legendaria que nadie vio venir. Sin crew, sin nombre y con un solo don: tu voz.'];
const MS=[[15,100],[30,150],[45,200],[60,250],[75,300],[90,500]];

/* ---------- ayudas ---------- */
const card=()=>{try{return AX().byId(lo().card)}catch(e){return null}};
const cname=()=>{const c=card();return c?c.n:'Leyenda'};
const plain=t=>String(t).split('{n}').join(cname());
const T=t=>esc(plain(t));
const legs=()=>{try{return (AX().own()||[]).filter(c=>c.r==='leg')}catch(e){return[]}};
const AL=[['chispa','amigo','Chispa','⚡','Pista gratis en cada misión'],['mudo','respeto','El Mudo','🤐','+2 de poder'],['luna','leal','Luna','🌙','+2 de poder'],['kora','fiel','Mamá Kora','👵','+2 de poder'],['valk','perdon','Valkiria','🦅','+2 de poder'],['pixel','perdon','DJ Pixel','🎧','+2 de poder']];
const allies=()=>AL.filter(a=>lo().flags[a[0]]===a[1]);
const pow=()=>{const c=card();if(!c)return 0;let b=0;try{b=AX().st(c).m}catch(e){b=90}return b+Math.round(lo().pow)+allies().filter(a=>a[0]!=='chispa').length*2};
const done=id=>lo().done[id]||0;
const open_=id=>{const m=M_(id);return !!m&&m.ready&&(id===1||!!done(id-1))};
const nDone=()=>Object.keys(lo().done).length;
const nextId=()=>{for(let i=1;i<=ALL.length;i++)if(!done(i))return i;return 0};
const star=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const stars=()=>Object.values(lo().done).reduce((a,b)=>a+b,0);
const fmt1=n=>(Math.round(n*10)/10);
const speak=(t,nar)=>{try{if(nar&&AX().BG&&AX().BG.say)AX().BG.say(plain(t),1)}catch(e){}};
const clr=()=>{const h=HS();if(h.tmr){clearTimeout(h.tmr);h.tmr=0}};

/* ---------- flujo ---------- */
const stp=()=>{const m=M_(HS().mi);while(HS().si<m.steps.length){const s=m.steps[HS().si];if(s.if&&lo().flags[s.if[0]]!==s.if[1]){HS().si++;continue}if(s.ifnot&&lo().flags[s.ifnot[0]]===s.ifnot[1]){HS().si++;continue}return s}return null};
function enter(){const h=HS(),s=stp();clr();if(!s)return win();h.opts=null;h.fight=null;h.hid=[];
 if(s.k==='q'){h.opts=shuf(s.o.map((_,i)=>i));if(s.tm){h.t0=Date.now();h.tmr=setTimeout(()=>{if(HS().scr==='play'&&stp()===s)fail('Se acabó el tiempo. Una buena respuesta no espera.')},s.tm*1000)}}
 if(s.k==='f'){h.fight={r:s.r,w:0,l:0,need:s.bo?3:2,ph:'intro',opts:pick(s.r),lost:0,rd:1,hint:!!s.hint}}
 if(s.k==='say')speak(s.t,s.w==='narr');
 if(s.k==='lose'){const D=lo();D.items=D.items.filter(x=>x!==s.item);sv()}
 up()}
const nxt=()=>{clr();HS().si++;enter()};
window.hqOpen=id=>{if(!isA()||!open_(id))return;Object.assign(HS(),{scr:'intro',mi:id,si:0,lost:0,found:0,coins:0,hu:0});up()};
window.hqStart=()=>{HS().scr='play';HS().si=0;enter()};
window.hqNext=()=>nxt();
window.hqExit=()=>{if(confirm('¿Salir de la misión? Tendrás que empezarla de nuevo.')){clr();HS().scr='home';up()}};
window.hqRetry=()=>{const h=HS();Object.assign(h,{scr:'play',si:0,lost:0,found:0,coins:0,hu:0});enter()};
window.hqMap=()=>{clr();HS().scr='home';up()};
function fail(why){clr();HS().scr='fail';HS().why=why;try{AX().BG.sfx.round(false)}catch(e){}up()}
function win(){clr();const h=HS(),m=M_(h.mi),D=lo(),first=!D.done[m.id],st=h.lost===0?3:h.lost===1?2:1,s0=stars();
 let c=Math.round(m.pay*(first?1:.4))+(st-1)*5+(h.coins||0);h.reward=c;h.stars=st;h.first=first;
 D.done[m.id]=Math.max(D.done[m.id]||0,st);const s1=stars();h.ms=[];
 while(D.sm<MS.length&&s1>=MS[D.sm][0]){h.ms.push(MS[D.sm]);c+=MS[D.sm][1];D.sm++}
 D.pend+=c;h.reward=c;if(first)D.pow=fmt1(D.pow+.6);
 h.chEnd=m.i===4&&!D.ch[m.ch];if(h.chEnd){D.ch[m.ch]=1;D.pend+=100}
 sv();h.scr='win';try{AX().BG.sfx.round(true)}catch(e){}up()}
window.hqAns=i=>{const s=stp();if(!s||s.k!=='q')return;const o=s.o[i];if(!o.ok)return fail(o.why||'Esa no era la respuesta correcta.');if(o.fl){const f=o.fl.split('|');lo().flags[f[0]]=f[1];sv()}nxt()};
window.hqHint=()=>{const h=HS(),s=stp();if(!s||s.k!=='q')return;const free=lo().flags.chispa==='amigo'&&!h.hu,D=lo();
 if(!free&&D.pend<10)return;const bad=s.o.map((o,i)=>o.ok?-1:i).filter(i=>i>=0&&!h.hid.includes(i));if(!bad.length)return;
 h.hid.push(shuf(bad)[0]);if(free)h.hu=1;else{D.pend-=10;sv()}up()};
window.hqFind=y=>{const s=stp();if(!s||s.k!=='find')return;if(y){const D=lo();if(s.item&&!D.items.includes(s.item))D.items.push(s.item);HS().coins=(HS().coins||0)+(s.coins||0);HS().found=1;sv()}nxt()};
window.hqGive=()=>{const s=stp();if(s&&s.k==='give'){const D=lo();if(!D.items.includes(s.item))D.items.push(s.item);sv()}nxt()};

/* ---------- pelea ---------- */
function pick(r){const o=NA.filter(a=>a!==r.w);const set=shuf(o).slice(0,2);if(Math.random()<.8)set.push(r.w);else set.push(shuf(o.filter(a=>!set.includes(a)))[0]);return shuf(set)}
function odds(r,a){const c=card();let ab='';try{ab=AX().st(c).a}catch(e){}return Math.max(10,Math.min(90,Math.round(50+(pow()-r.p)*1.6+(a===r.w?14:0)-(a===r.s?14:0)+(a===ab?6:0))))}
const WL=['¡{a} le pega fuerte a {r}!','¡Qué barra de {a}! {r} no supo qué responder.','¡{a} la rompe! Ronda para {n}.','¡Directo al blanco con {a}!'],LL=['{r} contraataca con todo y se lleva la ronda.','Esa barra de {a} no alcanzó. ¡Cuidado, {n}!','{r} lo vio venir y te frena en seco.'];
window.hqGo=()=>{const f=HS().fight;if(f){f.ph='pick';up()}};
window.hqPick=i=>{const f=HS().fight;if(!f||f.ph!=='pick')return;const a=f.opts[i],p=odds(f.r,a),w=Math.random()*100<p;f.a=a;f.p=p;f.win=w;f.ph='res';if(w)f.w++;else{f.l++;f.lost++;HS().lost=(HS().lost||0)+1}
 const L=shuf(w?WL:LL)[0].split('{a}').join(a).split('{r}').join(f.r.n).split('{n}').join(cname());f.line=L;try{AX().BG.say(L,1,'hot')}catch(e){}up()};
window.hqRound=()=>{const f=HS().fight;if(!f)return;if(f.w>=f.need)return nxt();if(f.l>=f.need)return fail('Perdiste la pelea contra '+f.r.n+'. Repite la misión y prueba otras barras.');f.rd++;f.opts=pick(f.r);f.ph='pick';up()};

/* ---------- minijuego de ritmo ---------- */
window.hqBeat=()=>{const s=stp();if(!s||s.k!=='b')return;const o=document.createElement('div');o.className='hqbo';
 o.innerHTML=`<div class="hqbb"><b>🎧 Ritmo</b><div id="hqbt" class="hqbt">Toca ¡Ahora! cuando la barra blanca esté en lo verde</div><div class="hqbk" style="--sp:${s.sp||1}s"><i class="z"></i><i class="c"></i></div><button id="hqbn" class="hqbtn">¡Ahora!</button><small id="hqbr">Ronda 1 / ${s.rd}</small></div>`;document.body.appendChild(o);
 let r=0,hit=0;const Q=x=>o.querySelector(x);
 Q('#hqbn').onclick=()=>{const a=Q('.c').getBoundingClientRect(),z=Q('.z').getBoundingClientRect(),m=a.left+a.width/2,ok=m>=z.left&&m<=z.right;if(ok)hit++;r++;Q('#hqbt').textContent=ok?'¡En el beat! 🔥':'Fallaste 😅';
  if(r<s.rd){Q('#hqbr').textContent='Ronda '+(r+1)+' / '+s.rd;return}
  Q('#hqbn').disabled=true;setTimeout(()=>{o.remove();if(hit>=s.need){HS().lost=(HS().lost||0)+(s.rd-hit);nxt()}else fail('Perdiste el ritmo: '+hit+' de '+s.rd+' aciertos. Necesitabas '+s.need+'.')},650)}};

/* ---------- reclamar monedas (única escritura en la nube) ---------- */
window.hqClaim=async()=>{const D=lo();if(!D.pend||busy||!S.me)return;busy=1;try{const sh=shopS(),n=D.pend;const ok=await shopSave({...sh,bonus:Math.max(0,+(sh.bonus)||0)+n},'No se pudieron guardar las monedas.');if(ok){D.pend=Math.max(0,D.pend-n);sv()}}catch(e){console.error(e)}busy=0;R()};
window.hqPickCard=id=>{const D=lo();D.card=id;D.done={};D.flags={};D.items=[];D.pend=D.pend||0;D.pow=0;D.ch={};D.pro=0;D.sm=0;sv();Object.assign(HS(),{scr:'pro',pi:0});up()};
window.hqPro=()=>{const h=HS();h.pi=(h.pi||0)+1;if(h.pi>=PRO.length){lo().pro=1;sv();h.scr='home'}up()};
window.hqChange=()=>{if(!confirm('Cambiar de protagonista borra todo tu progreso de la historia. ¿Seguro?'))return;const D=lo();D.card='';D.done={};D.flags={};D.items=[];D.pow=0;D.ch={};D.pro=0;D.sm=0;sv();HS().scr='home';up()};

/* ---------- pantallas ---------- */
const av=(w)=>{if(w==='yo'){const c=card();return `<div class="hqav" style="background-image:url('${esc(c&&c.img||'')}')"></div>`}const p=SP[w]||SP.narr;return `<div class="hqav" style="background:${p[2]}33;border-color:${p[2]}">${p[0]}</div>`};
const who=w=>w==='yo'?cname():(SP[w]||SP.narr)[1];
const dots=m=>`<div class="hqdt">${m.steps.map((_,i)=>`<i class="${i<HS().si?'d':i===HS().si?'c':''}"></i>`).join('')}</div>`;
function vPick(){const l=legs();
 return `<div class="hqw"><div class="hqh"><h2>📖 Modo Historia</h2><p>Elige a tu protagonista. <b>Tiene que ser una carta legendaria</b>: su nombre aparecerá en toda la historia.</p><small class="hqpv">🔒 Vista previa solo para admin</small></div>`
 +(l.length?`<div class="hqg">${l.map(c=>`<div class="hqpc" onclick="hqPickCard('${c.id}')">${albCard(c,1,{})}<div class="hqpn">Elegir</div></div>`).join('')}</div>`:`<div class="hqh"><b>Aún no tienes ninguna carta legendaria.</b><p>Consigue una en los sobres o la tienda para desbloquear el modo historia.</p><small class="hqpv">Cartas detectadas: ${(()=>{try{return (AX().own()||[]).length}catch(e){return 'error: '+esc(e.message)}})()} · ARX: ${window.ARX?'sí':'no'}</small></div>`)+'</div>'}
function vPro(){const h=HS();return `<div class="hqw"><div class="hqs hqpr" style="--c1:#1e1b4b;--c2:#020617"><div class="hqpt">PRÓLOGO · ${h.pi+1}/${PRO.length}</div><p class="hqpro">${T(PRO[h.pi])}</p><button class="hqbtn" onclick="hqPro()">${h.pi+1<PRO.length?'Continuar ▶':'Comenzar la historia ▶'}</button></div></div>`}
function vHome(){const D=lo(),c=card(),nx=nextId(),tot=ALL.length,al=allies(),ts=stars(),nm=MS[D.sm];
 let h=`<div class="hqw"><div class="hqh"><div class="hqtop"><div class="hqcw">${albCard(c,1,{})}</div><div class="hqin"><h2>📖 Modo Historia</h2><b>${esc(c.n)}</b><small>Poder ${pow()}${D.pow?` (+${D.pow} de historia)`:''}</small><div class="hqbar"><i style="width:${Math.round(nDone()/tot*100)}%"></i></div><small>${nDone()}/${tot} misiones · ★ ${ts}/90${nm?` · próximo premio a las ${nm[0]} ★ (+${nm[1]} 🪙)`:' · ¡todos los premios!'}</small></div></div>`
 +(D.pend?`<button class="hqbtn gold" onclick="hqClaim()">💰 Reclamar ${D.pend} monedas</button>`:'')
 +(nx?`<button class="hqbtn" onclick="hqOpen(${nx})">▶ Seguir: Misión ${nx} · ${esc(M_(nx).t)}</button>`:'<div class="hqmu">🏆 ¡Terminaste la historia! Puedes repetir misiones para mejorar tus estrellas.</div>')
 +(D.items.length?`<div class="hqit">🎒 ${D.items.map(esc).join(' · ')}</div>`:'')
 +(al.length?`<div class="hqit">🤝 Contactos: ${al.map(a=>`${a[3]} ${esc(a[2])} (${esc(a[4])})`).join(' · ')}</div>`:'')
 +(Object.keys(D.ch).length?`<div class="hqit">🏅 Títulos: ${CH.filter((_,i)=>D.ch[i]).map(x=>esc(x.ti)).join(' · ')}</div>`:'')
 +`<small class="hqpv">🔒 Vista previa solo para admin · sin internet</small></div>`;
 CH.forEach((ch,ci)=>{const okc=ch.ms.every(m=>done(m.id)),lk=!open_(ch.ms[0].id);h+=`<div class="hqch${lk?' lk':''}" style="--c1:${ch.c[0]};--c2:${ch.c[1]}"><div class="hqcn"><span class="hqci">${ch.ic}</span><div><b>Capítulo ${ci+1} · ${esc(ch.n)}</b>${okc?' ✅':''}<small>${esc(ch.lugar)} · ${esc(ch.b)}</small></div></div><div class="hqml">`
  +ch.ms.map(m=>{const d=done(m.id),op=open_(m.id),cur=op&&!d;return `<button class="hqm${d?' ok':''}${cur?' cur':''}${m.boss?' boss':''}" ${op?`onclick="hqOpen(${m.id})"`:'disabled'}><span class="hqn">${m.boss?'👑':m.id}</span><span class="hqt"><b>${esc(m.t)}</b><small>${d?star(d):op?'Disponible':'🔒 Bloqueada'}</small></span><span class="hqr">${d?'✔':op?'▶':'🔒'}</span></button>`}).join('')+'</div></div>'});
 h+=`<button class="hqlk" onclick="hqChange()">↺ Cambiar de protagonista / reiniciar</button></div>`;return h}
function vIntro(){const h=HS(),m=M_(h.mi),ch=CH[m.ch];return `<div class="hqw"><div class="hqs hqin2" style="--c1:${ch.c[0]};--c2:${ch.c[1]}"><div class="hqpt">${ch.ic} CAPÍTULO ${m.ch+1} · ${esc(ch.n).toUpperCase()}</div><div class="hqbig">${m.boss?'👑 JEFE':'MISIÓN '+m.id}</div><h1 class="hqttl">${esc(m.t)}</h1><div class="hqsub">${m.boss?'Misión final del capítulo':'Misión '+(m.i+1)+' de 5'} · Recompensa: ${m.pay} 🪙</div><div class="hqsub">${esc(ch.b)}</div><button class="hqbtn" onclick="hqStart()">Comenzar ▶</button><button class="hqlk" onclick="hqMap()">← Volver</button></div></div>`}
function vQ(s,h){const free=lo().flags.chispa==='amigo'&&!h.hu,can=s.o.some(o=>!o.ok)&&s.o.length>2&&(free||lo().pend>=10)&&h.hid.length<s.o.length-2,el=h.t0?(Date.now()-h.t0)/1000:0;
 return (s.tm?`<div class="hqtm"><i style="animation-duration:${s.tm}s;animation-delay:-${el.toFixed(1)}s"></i></div>`:'')+`<div class="hqqt"><span class="hqtag">${esc(s.tipo||'Situación')}</span><p>${T(s.t)}</p></div>`
 +h.opts.filter(i=>!h.hid.includes(i)).map(i=>`<button class="hqo" onclick="hqAns(${i})">${T(s.o[i].t)}</button>`).join('')
 +(s.o.some(o=>!o.ok)&&s.o.length>2?`<button class="hqhn" ${can?'':'disabled'} onclick="hqHint()">${free?'💡 Pista gratis (Chispa)':'💡 Pista (−10 🪙)'}</button>`:'')}
function vPlay(){const h=HS(),m=M_(h.mi),ch=CH[m.ch],s=stp();if(!s){h.scr='home';return vHome()}let b='';
 const top=`<div class="hqbr"><button onclick="hqExit()">✕</button><div><small>${ch.ic} ${esc(ch.lugar)} · Misión ${m.id}</small><b>${esc(m.t)}</b></div></div>${dots(m)}`;
 if(s.k==='say')b=`<div class="hqsay"><div class="hqwho" style="color:${(SP[s.w]||SP.narr)[2]}">${av(s.w)}<b>${esc(who(s.w))}</b></div><div class="hqbub${s.w==='narr'?' nar':''}">${T(s.t)}</div></div><button class="hqbtn" onclick="hqNext()">Continuar ▶</button>`;
 else if(s.k==='q')b=vQ(s,h);
 else if(s.k==='b')b=`<div class="hqqt"><span class="hqtag">Minijuego</span><p>${T(s.t)}</p><small>Necesitas ${s.need} de ${s.rd} aciertos.</small></div><button class="hqbtn" onclick="hqBeat()">🎧 Empezar</button>`;
 else if(s.k==='find')b=`<div class="hqqt"><span class="hqtag">Secreto</span><p>${T(s.t)}</p></div><button class="hqbtn gold" onclick="hqFind(1)">🔎 Revisar</button><button class="hqlk" onclick="hqFind(0)">Seguir de largo</button>`;
 else if(s.k==='give')b=`<div class="hqqt"><span class="hqtag">Objeto nuevo</span><p>🎒 <b>${esc(s.item)}</b></p><small>${T(s.t)}</small></div><button class="hqbtn" onclick="hqGive()">Continuar ▶</button>`;
 else if(s.k==='lose')b=`<div class="hqqt"><span class="hqtag lose">Pérdida</span><p>💔 <b>${esc(s.item)}</b></p><small>${T(s.t)}</small></div><button class="hqbtn" onclick="hqNext()">Continuar ▶</button>`;
 else if(s.k==='f')b=vFight();
 return `<div class="hqw"><div class="hqs" style="--c1:${ch.c[0]};--c2:${ch.c[1]}">${top}${b}</div></div>`}
function vFight(){const f=HS().fight,r=f.r,c=card();const pips=(n,t)=>Array.from({length:t},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('');
 if(f.ph==='intro')return `<div class="hqrvi" style="--rc:${r.c}"><div class="hqrvt">${r.boss?'👑 JEFE':'RIVAL'}</div><div class="hqrve">${r.e}</div><h2>${esc(r.n)}</h2><div class="hqrva">${esc(r.a)}</div><p class="hqrvq">«${T(r.t)}»</p><div class="hqrvs"><span>Poder ${r.p}</span><span>Primero a ${f.need}</span></div></div><button class="hqbtn" onclick="hqGo()">⚔️ ¡A pelear!</button>`;
 let b=`<div class="hqfg"><div class="hqfp"><div class="hqfc">${albCard(c,1,{})}</div><b>${esc(c.n)}</b><div class="hqpips">${pips(f.w,f.need)}</div></div><div class="hqvs">VS</div><div class="hqfp"><div class="hqrv" style="background:linear-gradient(150deg,${r.c},#0f172a)">${r.e}</div><b>${esc(r.n)}</b><div class="hqpips r">${pips(f.l,f.need)}</div></div></div>`
 +`<div class="hqrd">Ronda ${f.rd} · primero a ${f.need}${r.boss?' · 👑 JEFE':''}</div>`;
 if(f.hint)b+=`<div class="hqhin">✅ Débil: <b>${esc(r.w)}</b> &nbsp; ⚠️ Fuerte: <b>${esc(r.s)}</b></div>`;
 if(f.ph==='pick')b+=`<div class="hqqt"><p>Elige tu barra:</p></div>`+f.opts.map((a,i)=>`<button class="hqo" onclick="hqPick(${i})">${esc(a)}${f.hint?(a===r.w?' ✅':a===r.s?' ⚠️':''):''}</button>`).join('');
 else b+=`<div class="hqres ${f.win?'w':'l'}"><b>${f.win?'¡RONDA TUYA!':'RONDA PERDIDA'}</b><span>Usaste ${esc(f.a)} · ${f.p}% de ganar</span><p>${esc(f.line)}</p></div><button class="hqbtn" onclick="hqRound()">${f.w>=f.need?'¡Ganaste la pelea! Continuar ▶':f.l>=f.need?'Ver resultado ▶':'Siguiente ronda ▶'}</button>`;
 return b}
function ending(){const al=allies(),g=al.length>=3,n=cname();
 return `<div class="hqqt hqend"><span class="hqtag">${g?'FINAL: REINAS CON TODA TU GENTE':'FINAL: REINAS SOLA'}</span><p>${g?`Cuando ${esc(n)} levanta el micrófono, no está sola: ${al.map(a=>a[3]+' '+esc(a[2])).join(', ')} suben con ella al escenario. La Arena Central canta en coro, y el Cypher Eterno vuelve a ser de todos. Esa noche entiendes por qué tu carta era legendaria: nunca fue por tu voz, sino por todas las voces que supo juntar.`:`${esc(n)} sube sola al trono. Don Vacío cae, el Maestro Lírico sale del sótano y la ciudad canta su nombre. Pero cuando las luces se apagan, el escenario está vacío. Ganaste, pero por el camino dejaste a demasiada gente atrás. ¿Y si la próxima vez no vas sola?`}</p><small>Aliados logrados: ${al.length}/6. Con 3 o más, el final es compartido. Repite misiones para cambiar tus decisiones (reiniciar borra todo).</small></div>`}
function vWin(){const h=HS(),m=M_(h.mi),D=lo(),nx=m.id+1,okn=ALL[nx-1]&&open_(nx),ch=CH[m.ch];return `<div class="hqw"><div class="hqs hqwn" style="--c1:#16a34a;--c2:#052e16"><div class="hqpt">MISIÓN SUPERADA</div><h1 class="hqttl">${esc(m.t)}</h1><div class="hqstr">${star(h.stars)}</div><div class="hqsub">+${h.reward} 🪙${h.first?'':' (repetida)'}${h.chEnd?' · +100 🪙 cofre del capítulo':''}${h.first?` · Poder +0.6`:''}</div>${(h.ms||[]).map(x=>`<div class="hqsub gold">⭐ ¡Premio por ${x[0]} estrellas! +${x[1]} 🪙</div>`).join('')}${h.chEnd?`<div class="hqqt"><span class="hqtag">Capítulo ${m.ch+1} completo · ${ch.ic}</span><p><b>${esc(ch.n)}</b> terminó. Título ganado: <b>${esc(ch.ti)}</b>.</p><small>${esc(ch.sum())}</small></div>`:''}${m.id===ALL.length?ending():''}${D.pend?`<button class="hqbtn gold" onclick="hqClaim()">💰 Reclamar ${D.pend} monedas</button>`:''}${okn?`<button class="hqbtn" onclick="hqOpen(${nx})">Siguiente misión ▶</button>`:''}<button class="hqlk" onclick="hqMap()">← Mapa de misiones</button></div></div>`}
function vFail(){const h=HS(),m=M_(h.mi);return `<div class="hqw"><div class="hqs hqwn" style="--c1:#b91c1c;--c2:#2a0a0a"><div class="hqpt">MISIÓN FALLIDA</div><h1 class="hqttl">${esc(m.t)}</h1><div class="hqqt"><p>${T(h.why||'')}</p></div><button class="hqbtn" onclick="hqRetry()">↻ Repetir misión</button><button class="hqlk" onclick="hqMap()">← Mapa de misiones</button></div></div>`}
function view(){if(!isA())return `<div class="hqw"><div class="hqh"><b>Modo Historia</b><p>Todavía no está disponible.</p></div></div>`;lo();const h=HS();
 if(!lo().card||!card())return vPick();
 if(!lo().pro&&h.scr!=='pro')h.scr='pro';
 if(h.scr==='pro'){h.pi=h.pi||0;return vPro()}
 if(h.scr==='intro')return vIntro();if(h.scr==='play')return vPlay();if(h.scr==='win')return vWin();if(h.scr==='fail')return vFail();
 return vHome()}
VIEW.historia=function(){try{return view()}catch(e){console.error(e);return `<div class="card" style="padding:14px;margin:10px 0;word-break:break-word"><b>⚠️ Error en Modo Historia</b><p>Toma una captura y mándala.</p><small>${esc(String(e&&(e.message+' | '+(e.stack||''))).slice(0,500))}</small></div>`}};

/* ---------- barra de abajo (solo admin) y navegación ---------- */
{const _n=navH;navH=function(){let h=_n();if(!isA())return h;const on=S.v==='historia';if(on)h=h.replace(/ class="on"/g,' class=""').replace(/ aria-current="page"/g,'');
 const b=`<button class="${on?'on':''}" onclick="go('historia')" aria-label="Historia"${on?' aria-current="page"':''}><span class="ni" style="font-size:18px;line-height:20px">📖</span><span class="nl">Historia</span></button>`;
 return /onclick="go\('arena'\)"[^>]*>[\s\S]*?<\/button>/.test(h)?h.replace(/(<button[^>]*onclick="go\('arena'\)"[^>]*>[\s\S]*?<\/button>)/,'$1'+b):h+b}}
{const _g=go;go=function(v){if(v==='historia'){if(!isA())return;S.hs={scr:'home'}}else clr();return _g.apply(this,arguments)}}

/* ---------- estilos ---------- */
const stl=document.createElement('style');stl.textContent=`
.hqw{max-width:720px;margin:0 auto;padding:12px 12px 130px;color:#fff;font-family:system-ui,sans-serif}
.hqh{background:linear-gradient(135deg,#312e81,#4c1d95);border-radius:20px;padding:16px;margin-bottom:12px;box-shadow:0 8px 24px #0006,inset 0 0 0 1px #ffffff25}
.hqh h2{margin:0 0 4px;font-size:21px}.hqh p{margin:6px 0;font-size:14px;opacity:.9}
.hqpv{display:block;margin-top:8px;opacity:.6;font-size:11px}.hqmu{margin-top:12px;padding:12px;border-radius:12px;background:#fde04722;font-weight:800;font-size:14px;text-align:center}
.hqtop{display:flex;gap:14px;align-items:center}.hqcw{width:104px;flex:none}.hqin{min-width:0;display:flex;flex-direction:column;gap:3px}
.hqbar{height:8px;border-radius:99px;background:#0006;overflow:hidden;margin-top:4px}.hqbar i{display:block;height:100%;background:linear-gradient(90deg,#fde047,#f59e0b);border-radius:99px;transition:width .6s}
.hqbtn{display:block;width:100%;border:0;border-radius:14px;padding:14px;margin:12px 0 0;background:linear-gradient(135deg,#8b5cf6,#6d28d9);color:#fff;font:900 15px system-ui;box-shadow:0 6px 16px #0005;cursor:pointer;transition:transform .12s}.hqbtn:active{transform:scale(.97)}
.hqbtn.gold{background:linear-gradient(135deg,#fde047,#f59e0b);color:#3b2300}.hqbtn:disabled{opacity:.5}
.hqlk{display:block;width:100%;background:none;border:0;color:#fff;opacity:.7;padding:12px;margin-top:6px;font:700 13px system-ui;cursor:pointer}
.hqit{margin-top:10px;font-size:12px;background:#0004;border-radius:10px;padding:8px 10px;line-height:1.5}
.hqch{border-radius:20px;padding:12px;margin:12px 0;background:linear-gradient(160deg,var(--c1),var(--c2));box-shadow:0 8px 20px #0006,inset 0 0 0 1px #ffffff22}.hqch.lk{filter:saturate(.45) brightness(.8)}
.hqcn{display:flex;gap:10px;align-items:center;margin-bottom:8px}.hqci{font-size:30px;width:48px;height:48px;border-radius:14px;background:#0005;display:flex;align-items:center;justify-content:center;flex:none}.hqcn b{font-size:16px}.hqcn small{display:block;opacity:.8;margin-top:2px;font-size:12px}
.hqml{display:flex;flex-direction:column;gap:8px}
.hqm{display:flex;align-items:center;gap:10px;text-align:left;border:0;border-radius:14px;padding:10px 12px;background:#00000055;color:#fff;font-family:system-ui}
.hqm:not(:disabled){cursor:pointer}.hqm.cur{background:#ffffff26;box-shadow:0 0 0 2px #fde047;animation:hqp 1.8s ease-in-out infinite}.hqm.ok{background:#16a34a55}.hqm.boss .hqn{background:#fde047;color:#3b2300}
.hqn{width:34px;height:34px;border-radius:50%;background:#ffffff30;display:flex;align-items:center;justify-content:center;font:900 14px system-ui;flex:none}
.hqt{flex:1;min-width:0}.hqt b{display:block;font-size:14px}.hqt small{opacity:.8;font-size:11px}.hqr{font-size:15px}
.hqg{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}.hqpc{cursor:pointer;text-align:center}.hqpn{margin-top:6px;font:900 12px system-ui;background:#8b5cf6;border-radius:10px;padding:6px}
.hqs{border-radius:22px;padding:14px;background:linear-gradient(160deg,var(--c1),var(--c2));box-shadow:0 10px 28px #0007,inset 0 0 0 1px #ffffff22;min-height:60vh;display:flex;flex-direction:column;gap:10px}
.hqbr{display:flex;align-items:center;gap:10px}.hqbr button{border:0;border-radius:10px;background:#0005;color:#fff;width:34px;height:34px;font-size:16px}.hqbr small{display:block;opacity:.7;font-size:11px}.hqbr b{font-size:15px}
.hqdt{display:flex;gap:4px}.hqdt i{flex:1;height:4px;border-radius:4px;background:#ffffff30}.hqdt i.d{background:#fde047}.hqdt i.c{background:#fff}
.hqsay{flex:1;display:flex;flex-direction:column;gap:12px;justify-content:center;animation:hqin .35s ease-out}
.hqwho{display:flex;align-items:center;gap:10px}.hqwho b{font-size:16px}
.hqav{width:60px;height:60px;border-radius:50%;border:3px solid #fff5;display:flex;align-items:center;justify-content:center;font-size:30px;background:#334155 center 18%/cover no-repeat;flex:none}
.hqbub{background:#0006;border-radius:6px 20px 20px 20px;padding:16px;font-size:17px;line-height:1.5;box-shadow:inset 0 0 0 1px #ffffff20}.hqbub.nar{font-style:italic;background:#0008}
.hqqt{background:#0005;border-radius:16px;padding:14px;animation:hqin .35s ease-out}.hqqt p{margin:6px 0 2px;font-size:17px;line-height:1.45}.hqqt small{opacity:.75;display:block;margin-top:6px;line-height:1.45}
.hqtag{display:inline-block;background:#fde047;color:#3b2300;border-radius:8px;padding:2px 9px;font:900 11px system-ui}.hqtag.lose{background:#f87171;color:#450a0a}
.hqend{border:2px solid #fde047;margin-top:4px}
.hqo{display:block;width:100%;text-align:left;border:0;border-radius:14px;padding:14px;background:#ffffff1f;color:#fff;font:700 15px/1.35 system-ui;box-shadow:inset 0 0 0 1px #ffffff30;cursor:pointer;animation:hqin .35s ease-out}.hqo:active{transform:scale(.98);background:#ffffff38}
.hqhn{display:block;width:100%;border:0;border-radius:12px;padding:10px;background:#fde04722;color:#fde047;font:800 13px system-ui;cursor:pointer}.hqhn:disabled{opacity:.35}
.hqtm{height:6px;border-radius:6px;background:#0006;overflow:hidden}.hqtm i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#22c55e,#fde047,#ef4444);transform-origin:left;animation:hqtm linear forwards}
.hqpt{font:900 11px system-ui;letter-spacing:2px;opacity:.8;text-align:center}.hqpro{flex:1;display:flex;align-items:center;font-size:19px;line-height:1.6;animation:hqin .6s ease-out;margin:0}
.hqpr{justify-content:center}
.hqin2,.hqwn{align-items:stretch;justify-content:center;text-align:center}.hqbig{font:900 18px system-ui;letter-spacing:4px;color:#fde047;animation:hqz .6s ease-out}.hqttl{margin:0;font:400 38px/1.05 Anton,Impact,system-ui;letter-spacing:1px;text-shadow:0 4px 0 #0007;animation:hqz .8s ease-out}.hqsub{opacity:.85;font-size:13px}.hqsub.gold{color:#fde047;font-weight:800;opacity:1}.hqstr{font-size:42px;color:#fde047;letter-spacing:6px;animation:hqz .8s ease-out}
.hqrvi{text-align:center;padding:18px 12px;border-radius:18px;background:radial-gradient(circle at 50% 30%,var(--rc),#0b1020 75%);box-shadow:inset 0 0 0 2px #fff3;animation:hqz .55s ease-out}.hqrvt{font:900 11px system-ui;letter-spacing:4px;color:#fde047}.hqrve{font-size:78px;margin:6px 0;filter:drop-shadow(0 6px 10px #000a)}.hqrvi h2{margin:0;font:400 32px Anton,Impact,system-ui;letter-spacing:1px}.hqrva{opacity:.85;font-size:13px;margin-top:2px}.hqrvq{font-style:italic;font-size:16px;margin:12px 6px 8px}.hqrvs{display:flex;gap:8px;justify-content:center}.hqrvs span{background:#0007;border-radius:99px;padding:4px 12px;font:800 11px system-ui}
.hqfg{display:grid;grid-template-columns:1fr auto 1fr;gap:8px;align-items:center}.hqfp{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;font-size:13px}.hqfc{width:92px}.hqvs{font:900 22px Anton,Impact,system-ui;color:#fde047}
.hqrv{width:92px;height:122px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:50px;box-shadow:inset 0 0 0 2px #fff4}
.hqpips{display:flex;gap:5px}.hqpips i{width:14px;height:14px;border-radius:50%;background:#0006;box-shadow:inset 0 0 0 2px #fff4}.hqpips i.on{background:#22c55e}.hqpips.r i.on{background:#ef4444}
.hqrd{text-align:center;font:900 13px system-ui;opacity:.85}.hqhin{text-align:center;font-size:12px;background:#0005;border-radius:10px;padding:6px}
.hqres{border-radius:16px;padding:14px;text-align:center;animation:hqz .45s ease-out}.hqres.w{background:#16a34a66}.hqres.l{background:#dc262666}.hqres b{display:block;font-size:20px}.hqres span{font-size:12px;opacity:.85}.hqres p{margin:8px 0 0;font-size:15px}
.hqbo{position:fixed;inset:0;background:#000b;z-index:99;display:flex;align-items:center;justify-content:center}.hqbb{background:#1e1b4b;border-radius:18px;padding:18px;width:min(92vw,360px);text-align:center;color:#fff}
.hqbt{margin-top:8px;font-size:14px}.hqbk{position:relative;height:26px;border-radius:13px;background:#334155;margin:14px 0;overflow:hidden}.hqbk .z{position:absolute;left:38%;width:24%;top:0;bottom:0;background:#22c55e88}.hqbk .c{position:absolute;top:2px;bottom:2px;width:10px;border-radius:5px;background:#fff;animation:hqm var(--sp,1s) linear infinite alternate}
@keyframes hqm{from{left:0}to{left:calc(100% - 10px)}}@keyframes hqin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes hqz{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:none}}@keyframes hqtm{from{transform:scaleX(1)}to{transform:scaleX(0)}}@keyframes hqp{50%{box-shadow:0 0 0 4px #fde04755}}
@media(min-width:700px){.hqw{padding-top:24px}.hqbub{font-size:19px}.hqttl{font-size:52px}}`;
document.head.appendChild(stl);
})();
