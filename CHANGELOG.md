# Versiones de VotaFMS

La versión actual y las novedades se ven en Ajustes (engranaje de arriba). Al subir versión, actualiza también `CHANGELOG` en `js/app.js`. Cada PR fusionado sube el número y se etiqueta en GitHub como `v0.N`.

## 0.28.5
- Batallas libres: las competiciones conocidas (Red Bull Batalla, Gold Battle, BDM, Street Warriors, Supremacía MC, Dragones del Freestyle, Miraelbuenrap y FU Monster) muestran su logo automáticamente.

## 0.28.4
- Mejoras internas.

## 0.28.3
- Mejoras internas.

## 0.28.2
- Torneo rápido: al elegir participantes ahora se ven los cromos en cuadrícula, con buscador.

## 0.28.1
- Logros: ahora dan menos monedas, avisan con una notificación al conseguir un nivel y el admin puede editarlos.

## 0.28.0
- Mejoras internas.

## 0.27.10
- FMS Inter: el campeón de cada liga solo lleva la franja amarilla; el azul queda para el resto de clasificados.

## 0.27.9
- FMS Inter (directa y grupos): franjas de las tablas a la izquierda; azul = acceso directo, azul pastel = previa o mejor 4º.

## 0.27.8
- FMS Inter con tres formatos elegibles: Cortes (solo 4 ligas), Clasificación directa (⌊16/N⌋ por liga + previas si faltan plazas) y Grupos (5 grupos de 5 con ⌊25/N⌋ por liga + previa si sobra gente; pasan 3 por grupo + el mejor 4º). Siempre 16 a octavos. Por defecto: 4 ligas → cortes, 5 o más → grupos.

## 0.27.7
- Batallas libres, solo admin: editar competiciones (nombre, país, logo), fusionar duplicados, borrar competiciones vacías, y editar o borrar cualquier batalla.
- Las batallas libres compartidas dan 50 monedas (una vez por batalla; mismos límites de 20 al día y 5 min entre votos que las de liga).

## 0.27.6
- Batalla libre: al añadir una batalla se elige la fase clasificatoria (Regional, Nacional, Internacional, Repesca u Otro).
- Las batallas ya guardadas se pueden editar desde la lista para añadirles la fase (cualquiera si aún no tiene; el autor siempre).

## 0.27.5
- Con más de 4 ligas listas, eliges cuáles 4 alimentan los cortes internacionales y la FMS Inter.

## 0.27.4
- Ventajas por formato sin tope de ✔ y ✘ por tipo.

## 0.27.3
- Formatos: «Libre» y «Sangre» se unen en «Minutos»; quedan Minutos, Temática, Personajes y Objetos. Las ligas no usan formatos ni ventajas por formato: solo el Torneo Rápido.
- Formatos totalmente editables (stats de todos los formatos y tipos con ✔/✘ por formato).
- Portada más compacta: Tienda, Álbum, Calendario y Comunidad con el texto a la derecha del icono.
- Un solo panel plegable «Retos y misiones»: Racha, Misiones diarias (3) y Misión semanal o Reto semanal (una semana cada uno).

## 0.27.2
- Torneo Rápido: eliges a los participantes; ventajas por formato con formatos creables desde el panel de admin.
- Torneo Rápido con modos de batalla al azar, sin modos o elegidos por ronda; Liga Rápida y Torneo Rápido sin visitas.
- Ventajas por formato (tipo × modo de batalla), editables en el panel de admin y visibles en la ventana «i».
- «Simulación rápida» pasa a «Liga Rápida» y nace el «Torneo Rápido» (eliminatoria de 8 o 16, ronda a ronda, con guardado).
- Partida larga cerrada («Próximamente») y sus logros bloqueados.
- Los logros pasan arriba del todo de Cajón Desastre.
- Cada nivel de un logro da monedas (300 / 800 / 2000), que se cobran con un botón.
- Nueva sección de logros: Votaciones.
- Logros de Modo CEO y simulación rápida revisados (Palmarés variado, Vida o Muerte, Aspirante sorpresa, Partida larga).
- Los Vida o Muerte de la partida larga cuentan para Salvado por los pelos y Play Off fatal.

## 0.27.1
- Multiliga: la clasificación de cada liga se actualiza batalla a batalla, como en una liga suelta.
- Se marcan los puestos con acceso a la FMS Inter (escudo) y los MCs ya clasificados (✓); los puestos se corren cuando alguien ya está clasificado.

## 0.27.0
- Partida larga simplificada: simulas, cierras la temporada y sigues, con el campeón de cada liga guardado. Se quitan el público (hype, rechazo, cansancio) y los enfados.
- «Reglas de liga» opcional al empezar: descensos (los 2 últimos, vetados una temporada) y «Vida o Muerte» del 8º contra un aspirante elegido por ti, antes de la liga. Sin ellas no hay descensos ni vetos.
- El «Vida o Muerte» también se puede jugar sin reglas de liga, de forma opcional antes de la liga (eliges quién defiende su plaza y el aspirante).
- Misiones semanales: 1 por semana (antes 3) y sin las de «ganar» ligas.

## 0.26.0
- Partida larga: el play-off se juega al inicio de la temporada siguiente, antes de la primera batalla (8º contra un aspirante elegido por ti; el ganador se queda el puesto, el perdedor desciende y queda vetado). Los ascensos los eliges tú.
- Público: hype, rechazo o cansancio según tus cambios de alineación (visitas entre −20% y +15%), y arrastre por un buen año anterior.
- Enfados: al echar a un MC que se mantuvo puede negarse y rendir menos esa temporada (según su fama; menos probable si lo traspasas).
- En la partida larga «Mis mejores» solo rellena huecos y no se puede vaciar la liga.

## 0.25.0
- Modo CEO: partida larga con una ranura de guardado y alineaciones propias (al empezar copia las de la corta; después son independientes). En la larga no se puede repetir la simulación de una temporada. Al cerrar la temporada descienden los 2 últimos de cada liga: salen de la alineación y quedan vetados en esa liga la temporada siguiente. Los huecos se rellenan a mano. La partida corta no cambia.
- Pendiente de las siguientes fases: play-off al inicio de la temporada, ascensos, público (hype/rechazo/cansancio) y enfados.

## 0.24.2
- El álbum se puede ordenar por media. Al ordenar por país o por rareza, dentro de cada grupo las cartas van por media (de mayor a menor).

## 0.24.1
- Sobres del álbum rediseñados al estilo de Le Porré: cuadrícula de 4 (Pack de 10, élite, dorado y de país) con «⋯» para la información. Se quita el sobre de una sola carta.
- Las cartas se ordenan por nombre por defecto (los números primero: 99 antes que Acertijo), también en el editor de cartas.
- Precios de los sobres ajustados a la calidad del pack de 10: élite 360, dorado 490 y de país 240 (antes 350, 500 y 300).

## 0.24.0
- Los logros pasan a Cajón Desastre (pestaña «Logros» del menú): los 6 de colección de siempre y 17 nuevos del Modo CEO y las simulaciones, todos con 3 niveles (bronce, plata, oro). El Álbum se queda solo con las cartas.
- Nuevos logros: simulador, campeón, extranjero campeón, pasaporte (ligas nacionales distintas ganadas), campeón humilde, caída de un grande (legendaria o histórica que desciende), Play Offs, viralidad, visitas en una batalla y en una liga, monedas cobradas por visitas, temporadas multiliga, FMS Inter, ligas desbloqueadas y alineaciones completas. Los contadores se guardan al terminar cada liga (shop.st).
- Icono nuevo del álbum (dos cartas doradas) en lugar del emoji de la carta roja, y sobre del álbum dorado y negro.
- Incluye lo que quedó sin fusionar de la 0.23.11 y la 0.23.12: Mi Liga → Cajón Desastre, Modo Sandbox → Modo CEO, un MC solo puede estar en una liga (con aviso para traspasarlo) y misiones semanales más difíciles.

## 0.23.11
- Misiones semanales de Mi Liga rehechas (ya no piden girar 15 dorsos ni simular 5 ligas): viralidad 80, 1 M de visitas en una batalla, line up de 10 con 7 tipos distintos, line up con media 85, ganar 3 ligas, ganar una liga con 60 de viralidad, cobrar visitas en 2 ligas distintas y llegar a 10 M de visitas totales. Recompensas de 550 a 800 monedas.
- Las diarias siguen siendo las sencillas (girar cartas, simular una liga, etc.).

## 0.23.10
- Simulaciones más limpias: sin estrellas ni posiciones en los cruces; el corte internacional muestra solo la sede (una liga distinta en cada jornada) y tiene más viralidad (+15) por defecto.
- Sedes en las ligas nacionales: cada jornada (y el Play Off) se disputa en una ciudad distinta de ese país.
- Cromos: el tipo de MC se ve más grande, entre el nombre y las estrellas.
- Sandbox: la temporada multiliga va arriba y la FMS Inter usa su escudo.
- Botón «i» junto a «Ventaja de estilo»: una ventana con una página por tipo (descripción, ventajas y desventajas).
- Los PTB se escalan como si hubiera 3 jurados (totales entre 40 y 120); el azar sigue actuando sobre el resultado de la batalla y los puntos se derivan de él.
- Regalo de bienvenida: las cuentas nuevas empiezan con 1.000 monedas.
- Monedas por visitas: al terminar la simulación de una liga cobras según las visitas totales (25·√(visitas/100 K), tope 800), una vez al día por liga (Simulación rápida cuenta como una más).

## 0.23.9
- Sandbox: temporada multiliga con las jornadas intercaladas entre las ligas listas (10 cartas cada una).
- Con 4 ligas: 2 cortes internacionales (tras la J4 y la J9; 4 primeros de cada liga, 1º vs 4º y 2º vs 3º, nunca del mismo país, 2 de cada país por jornada). En el 2º corte, quien ya se clasificó cede su puesto al siguiente de la tabla.
- FMS Inter: los 16 clasificados (8 + 8) juegan una eliminatoria directa (octavos, cuartos, semis y final). Con más de 4 ligas los cortes usan las 4 primeras.

## 0.23.8
- Viralidad de la liga (0–100) en Sandbox y Simulación rápida: nivel 40 %, fama por rareza 30 %, variedad de estilos 30 %; 4 o más cartas del mismo estilo restan 20.
- Las visitas de cada batalla se revelan junto a los puntos; resumen de visitas por jornada y al final (total y batalla más vista).
- Misiones nuevas (diarias y semanales): alcanza X de viralidad / obtén X K visitas en una batalla.

## 0.23.7
- Ligas nacionales: los 8 primeros huecos solo admiten cartas de esa nacionalidad y los 2 últimos (resaltados) son para extranjeros, aunque no es obligatorio.
- Mi Liga con modos: Modo carrera (próximamente), Sandbox (ligas nacionales con cupo de 2 extranjeros, desbloqueo con monedas) y Simulación rápida.
- En Sandbox no hay bots: la liga la forman tus 10 cartas (los bots serán del Modo carrera). La FMS Inter se abre con 4 ligas (próximamente).

## 0.23.6
- Batalla libre compartida: se guardan en la base de datos (colecciones `libres` y `comps`), con competición (país, logo), año, ronda y link; cualquiera puede votarlas.
- Planillas libres: 2 rounds + «+ Round»; planilla antigua con 6 casillas por round.

## 0.23.5
- Ajustes: botón «Limpiar caché» (borra caché y service worker y recarga, sin perder sesión ni datos).
- El vídeo de YouTube se retoma desde el último punto visto al volver a una batalla.

## 0.23.4
- Simulador: batallas decididas por 3 jurados con ptb (voto directo si el ptb difiere en 2 o más, réplica con 1 o menos). 2 de 3 votos = victoria 3-0; sin mayoría = réplica sin reparto de ptb y marcador 2-1.
- Botón para exportar la tabla final de la simulación (descargar o copiar imagen).

## 0.23.3
- Álbum: zoom del cromo al tocarlo, con flechas para navegar entre tus cartas y giro para ver el dorso.
- Simulador: puntos entre 11 y 36, réplica solo con 1 punto de diferencia (~15%), resultado coherente con los puntos, textos más limpios y «Saltar al final» discreto.
- Botón central del menú más grande.

## 0.23.2
- Simulador de Mi Liga: tabla sin etiquetas de zona (solo colores y leyenda) y opción de guardar la simulación a medias para continuarla después (en este dispositivo).

## 0.23.1
- Simulador de Mi Liga: desempate por puntos → enfrentamiento directo → PTB, y colores provisionales en la clasificación de cada jornada.
- La simulación sustituye a Mi Liga en pantalla (no se puede cambiar el XI durante la simulación; se vuelve con "atrás"), las batallas de cada jornada se ordenan de menor a mayor media de medias y la clasificación se actualiza batalla a batalla.

## 0.23.0
- Mi Liga, medias, tipos, dorsos de las cartas y simulador de liga disponibles para todos los jugadores.
- Misiones: 1 diaria nueva relacionada con Mi Liga (ahora son 4 al día) y 3 semanales de Mi Liga (cambian cada lunes).

## 0.22.7
- Barra superior: monedas a la izquierda de notificaciones y ajustes, con nuevo fondo.
- Barra principal: Álbum · Mi Liga · Menú · Tienda · Perfil. Calendario y Comunidad pasan al Menú (bajo Tienda y Álbum). Mi Liga sale del Álbum y tiene su propia pantalla.
- (Solo admin de momento) Ventajas de estilo con casillas simples y botones Vaciar, Restablecer y Randomizar.

## 0.22.6
- (Solo admin de momento) Ventajas de estilo en tabla de todas las combinaciones, máximo 2 ventajas y 2 desventajas por tipo (nuevos valores originales).
- (Solo admin de momento) La liga simulada ya no cambia de modalidad entre jornadas.

## 0.22.5
- (Solo admin de momento) Ventajas de estilo editables en Admin → Cromos (reglas «A gana a B por n puntos»).
- (Solo admin de momento) Simulador de Mi Liga jornada a jornada (cruces, resultados uno a uno o todos, clasificación tras cada jornada); solo liga de 10, el resto marcado como próximamente.

## 0.22.4
- Nueva rareza «Especial» entre Rara y Épica (3 estrellas; las estrellas pasan a escala de 5). Se asigna desde el editor de cromos; en la Tienda tiene su multiplicador de venta.

## 0.22.3
- (Solo admin de momento) Carpeta «Futuros cromos» en Admin → Cromos: MCs reales que aún no están en el álbum, para integrarlos, editarlos o descartarlos.
- (Solo admin de momento) Tipo de MC de partida para 187 cromos, tomado de la clasificación de estilos del juego FMS CEO; las stats automáticas se generan acordes a él y el tipo asignado a mano manda sobre él.

## 0.22.2
- (Solo admin de momento) Las stats automáticas de un cromo con tipo de MC asignado a mano se generan acordes a ese tipo.

## 0.22.1
- (Solo admin de momento) La media no cuenta la stat más baja; la ponderación de los tipos de MC y el umbral de «Completo» son editables en Admin → Cromos, donde también se pueden añadir y quitar tipos.

## 0.22.0
- (Solo admin de momento) Cromos con stats y media (esquina de la carta), reverso con las 6 stats y el tipo de MC; todo editable en el editor de cromos.
- Mi Liga: simulador de FMS (liga de 10, formato 2023, eliminatoria de 8 o 16) con azar ajustable; la imagen exportada incluye la media.

## 0.21.2
- Editor de cromos: elegir el país real de cualquier cromo, también los de «Internacional» (cambia su bandera).

## 0.21.1
- Álbum: orden A-Z por defecto (o por país / rareza) y 2, 3 o 5 cartas por fila; «Mi XI» → «Mi Liga» con buscador en los huecos; banderas reales en Internacionales; sin diagonales sobre las fotos.

## 0.21.0
- Cromos con estilo nuevo (foto a sangre, bandera plana, sin el país bajo el nombre, cinta de rareza, barra con el nombre) y brillo holográfico en Legendarias e Históricas (se apaga en Ligeras/Apagadas).
- Editor de cromos del panel: mover y hacer zoom a la foto (sliders o arrastrando) para encuadrarla; funciona también en las cartas nuevas y en el XI.
- Álbum: botón Todos/Tengo/Faltan, ver el álbum de otro usuario, logros del álbum y Mi XI exportable como imagen.
- Sobres élite, de país y dorado (precios = múltiplos del precio del sobre).

## 0.20.2
- Clasificaciones: zona Play Off (morado rosado) en el 8º de las ligas de 10 y en el 9º y 10º de 2021/2022; Campeón y Descenso (dos últimos) como siempre. En 2023, por grupo: «Play Off Campeonato» (1º) y «Última oportunidad» (último).
- FMS España 2019: Chuty–Zasko y Walls–Bnet no disputadas, 3 puntos de oficio para Chuty y Walls.

## 0.20.1
- Clasificaciones con el aspecto de la imagen exportada (filas uniformes, podio en círculos, campeón/descenso resaltados).
- Exportar: menú con «Descargar» y «Copiar imagen».
- Venta de cromos repetidos proporcional al precio del sobre.
- Editor de jornadas único en el panel (📅 Jornadas): liga + temporada, fecha y ciudad (también de temporadas pasadas), y por batalla enlace, resultado real (puntos + PTB), exhibición y sustituto; añadir/quitar batallas y renombrar MCs. Sustituye al editor de calendario, al de vídeos por jornada y al editor de la pantalla de liga.
- Se eliminan los marcadores del jurado y la columna «Marc.».

## 0.20.0
- Los carteles de la tabla ya no se superponen a Ajustes ni a otras ventanas.
- Jornadas: cabecera con la ciudad (solo ciudad) y fecha discreta debajo.
- Sobres de cromos: 100 monedas (1) y 800 (pack de 10).
- Animaciones «Ligeras» en Ajustes (menos repintado, conserva la apertura de sobres).
- Panel de admin: editor de tienda (precios, nombres, ocultar artículos, precio de sobres).

## 0.19.7
- Editar liga desde su pantalla (admin/colaboradores de calendario): corregir nombres de MC (alias para toda la liga y todas las temporadas), sustitutos, exhibiciones y jornadas/batallas de 2026.
- Exhibición con etiqueta EXH, sin puntuar en tablas.

## 0.19.6
- Importar: modos Por casilla / Por round / Global, sin selector de planilla ni medios puntos; réplica a mano alzada en empate o margen.
- Resultados al votar: solo votos de la misma temporada (antes se mezclaban temporadas con la misma clave).
- Jornadas: cabecera simple como antes y plegables.

## 0.19.5
- «Importar votación» pasa a la pantalla de elegir planilla.
- Importar votación: margen de réplica elegible y textos recortados.

## 0.19.4
- Likes del perfil eliminados.
- Tabla conjunta: veredicto de cada usuario bajo cada batalla de la liga (media en el centro).
- Tabla conjunta: barrera de réplica fija en 1 punto (diferencia de medias < 1 → réplica) en vez de la media de las barreras de los votantes.
- Notificaciones: campana con contador y tarjeta en el perfil (reacciones recibidas).
- Invitación a instalar la app al entrar desde el navegador (`beforeinstallprompt`; instrucciones en iOS).

## 0.19.3
- Resultados al votar: lista de lo que votó cada usuario en la batalla (puntuaciones exactas) en vez de media y porcentaje.
- Reacciones 🔥👍🏻😐😂💀 a esos votos, enviadas como notificación (`notifs`, `type:'react'`) a la bandeja del otro usuario.
- Modo noche: texto de botones, totales y nombres de planilla legible en Royale League, Chile y Perú.
- Un voto por usuario al contar los votos de una batalla (corrige el voto duplicado en Jesús LC vs Elekipo).

## 0.19.2
- Tabla real 2026: columna PTB en lugar de «Marc.».
- Perfil propio: «Mis tablas» en Inicio y aviso con «Reintentar» si no cargan los votos (antes quedaba vacío).
- Modo noche: colores de Chile y Royale League aclarados en texto y pastilla VS.
- Resultados de la comunidad: se agrupan los votos de la misma batalla con distinto orden o mayúsculas de los MC.

## 0.19.1
- Marcadores con PTB (`pa`/`pb`, `rp` para réplica) en las batallas del calendario; la tabla real usa los PTB y desempata Puntos → Resultado directo → PTB. Editor admin con casillas de PTB. Resultados de 2026 cargados desde fms.tv.
- Al subir de versión se renueva la caché de la PWA (`sw.js?v=`), para que las actualizaciones lleguen solas a quien ya la tenga instalada.

## 0.19.0
- Sustitutos en batallas del calendario: botón 🔁 en el editor de jornadas (colaboradores). Se muestra «Sustituto (Titular)» y todo sigue contando para el titular.
- Editor de jornadas: deshacer al quitar batallas o jornadas, botón «Descartar cambios» y aviso al salir con cambios sin guardar.
- App instalable (PWA): manifiesto, service worker y logo nuevo (micrófono dentro de un escudo). Funciona desde Chrome y «Añadir a pantalla de inicio»; abre sin conexión lo ya cargado.

## 0.18.7
- Al votar, el círculo de cada MC muestra su foto (la del cromo del álbum); sin foto, la inicial.
- Vuelve el botón de diseño de planilla (paleta junto al ojo) al votar.
- Admin · Cromos: editar foto, nombre y rareza de cualquier cromo y crear cromos nuevos (aka, país, rareza, foto). Se guarda en `config/cards`.
- Videos por minuto de directos: Caribe 2024, Perú 2024 y Argentina 2020.

## 0.18.6

- FMS Argentina 2024: el nombre del MC es Rife, no Rifa.
- FMS México 2025: el MC es Terry, no Tarry, y se quita la exhibición Zticma vs Adán Cruz de las Finals.
- FMS Colombia 2021: el MC es Big Killa (no Big Killah).
- Se quitan Red One vs Lancer Lirical (México 2020 J6) y la exhibición doble Locura / Maquiavélico vs Artil / Mc Cupido (México 2023 J5), que no tienen vídeo.

## 0.18.5

- Vídeos: los duelos que se repiten en una temporada (la revancha de la misma pareja) ahora tienen cada uno su propio vídeo, en lugar de compartir el del primero.
- FMS España 2017: se quita la batalla Blon vs Skone de la Jornada 6, que no existió.

## 0.18.4

- Calendario del panel: la hora de inicio se escribe en hora de Madrid (España) en lugar de la de República Dominicana. Las horas ya guardadas se muestran convertidas y no cambian.
- Calendario: se quita el selector de Próxima/Finalizada; el estado sale solo de la fecha (antes de hoy es finalizada, hoy o después es próxima, sin fecha queda sin confirmar).
- Panel de administración: al repintarse ya no vuelve arriba de la pantalla; se mantiene la posición y los desplegables abiertos.

## 0.18.3

- Panel de administración: si la pantalla se repinta mientras escribes (por ejemplo al pegar la lista de batallas), el cursor y el foco se quedan donde estaban y puedes seguir escribiendo.

## 0.18.2

- Calendario del panel: la lista de batallas pegada (y lo escrito en MC A/MC B) ya no se pierde ni se cierra al cambiar de página; al añadir solo quedan las líneas con error.

## 0.18.1
- Panel de administración · Usuarios (en Comunidad): la pestaña Regalos pasa a ser una ficha de usuario: regalarle monedas, objetos y cartas, darle o quitarle acceso de colaborador y banearlo o desbanearlo.
- Panel de administración · Planillas: más corto y al día. Liga, temporada y planilla se eligen con desplegables, cada ronda se pliega y se edita al tocarla, y desaparece «Actual 0,5» (el medio punto ya es un interruptor de la planilla actual). Los votos ya guardados no se tocan.
- Panel de administración · Sistema: mantenimiento, aviso y versión mínima los puede usar cualquier administrador (antes solo una cuenta concreta). La versión mínima usa ya la versión real de la página (por ejemplo 0.18.1).
- Ajustes: las novedades se agrupan por versión principal (0.18, 0.17…), con las actualizaciones intermedias dentro de la misma pestaña.
- Se quitan los enlaces de directo (link por jornada y herramienta de directo con minutos); los vídeos se ponen por batalla.

## 0.18.0
- Panel de administración · Calendario: crear una jornada en un paso (liga, fecha, hora, sede) y añadir batallas a mano una a una o pegando una lista, con resultado opcional. El editor anterior queda como «Editor clásico (avanzado)».
- Panel de administración · Vídeos: elige Liga → Temporada → Jornada y pega el link de cada batalla en su propio campo (si pegas varios links a la vez, se reparten solos).
- Panel de administración · Regalos (en Comunidad): busca a un usuario y dale o quítale monedas, objetos de la tienda y cartas del álbum.
- Tienda: las tarjetas recuperan la etiqueta de rareza (Común, Raro, Épico, Legendario), la marca «Tuyo» y el espaciado del nombre y el botón, que salían sin estilo.
- Perfil de otros usuarios: «Sus tablas» muestra una pastilla por liga y, debajo, un deslizador con solo las temporadas que han votado.

## 0.17.4
- Tabla real de la temporada 2026: ya sale con los marcadores oficiales del calendario (FMS España y el resto de ligas con resultados cargados).

## 0.17.3
- Perfil de otros usuarios: nueva sección «Sus tablas» con la tabla de cada liga y temporada que han votado (calculada solo con sus votos).
- Liga de 2026: las batallas que has votado ahora muestran tu resultado (por ejemplo 3–1) en vez de «VS».
- Tabla de la comunidad: indica con cuántos votos y de cuántos usuarios está hecha.

## 0.17.2
- Inicio: se quita «Elige tu FMS y puntúa ronda por ronda» de la tarjeta de bienvenida (se mantiene el número de votos).
- Inicio: las misiones diarias, la racha y el reto semanal se pueden plegar (se recuerda lo que dejes plegado).
- Recompensas mucho mayores: la racha da 900 monedas a los 3 días, 2200 a los 7, 5000 a los 14, 8500 a los 21 y 15000 a los 30. El reto semanal da un sobre x10 gratis, con una épica o mejor garantizada.
- Inicio: «Batalla libre» pasa a ser una tarjeta más de la rejilla y ocupa el hueco junto a World Cup.

## 0.17.1
- Inicio: las ligas pasan a tarjetas verticales, cuatro por fila, con el logo, el nombre y tu porcentaje de progreso. Se quita la tira «Tu progreso 2026», que repetía esos porcentajes.
- Votar: arriba va la cabecera de la planilla con un ojo (mostrar u ocultar totales) y el engranaje de Opciones; después la diferencia para réplica con el interruptor ½ a su derecha; justo debajo, el video dentro de la planilla y a continuación las casillas.
- Opciones queda en «¿Quién empieza?» y, en otra fila, «Planilla flotante» y «Abrir en YouTube». Se quitan el marcador de arriba, «Ocultar totales» y los botones de diseño y video grande de la pantalla de votar.
- Votar en ordenador: pasa a una sola columna, con el video dentro de la planilla.

## 0.17
- Pantalla de votar: «Cambiar link del video» y «Importar una votación de otro sitio» pasan debajo de la planilla, para que planilla y video se vean a la vez sin planilla flotante.
- Medios puntos: ahora es un interruptor (½) en la misma fila que la diferencia para réplica.
- Activar o quitar los medios puntos ya no reinicia el video ni lo que llevas puntuado; al quitarlos, los decimales bajan al entero anterior (4,5 → 4).

## 0.16.3
- Batallas repetidas: cuando el mismo duelo aparece dos veces en una misma temporada (por ejemplo, fase de grupos y Gran Final de 2023), ahora cuentan como dos batallas distintas. Votar una ya no marca la otra como votada.

## 0.16.2
- Votar: la pregunta inicial ahora es «¿Qué planilla vas a usar?» (actual o antigua) en lugar de quién empieza, y el selector de planilla ya no aparece dentro de la batalla.
- «¿Quién empieza?» (en Opciones) ahora también funciona en la planilla actual: cambia el orden de las columnas sin perder ni reiniciar lo puntuado.

## 0.16.1
- Reto semanal: los escudos de las ligas ahora se ven en color y con su nombre, y al tocar uno vas a esa liga.
- Racha y reto semanal visibles al abrir la app directamente en Inicio.
- Los archivos de la web se descargan de nuevo en cada versión (evita ver cosas viejas).

## 0.16
- Racha de votos: cuenta los días seguidos votando y da monedas extra a los 3, 7, 14, 21 y 30 días (Inicio).
- Reto semanal: cada lunes, 4 ligas distintas; vota una batalla en cada una y ganas una carta gratis.
- Sobres x10: ahora se abren de uno en uno, de las cartas más comunes a las más raras, tocando para pasar a la siguiente. Garantizada una épica o mejor en cada x10.
- Álbum: los jugadores de países que no son España, Argentina, Chile, México, Perú, Colombia o Venezuela pasan a «Internacional».
- Batalla recomendada: ahora incluye batallas de 2026, tiene botón «Otra» y selector de liga.
- Perfil > Votos: historial con filtros por liga, temporada y MC, y orden por fecha.
- Perfil público: racha actual, mejor racha, liga favorita y último voto.
- Los votos importados del sitio antiguo (de antes del 20 de diciembre) ya no dan monedas.

## 0.15
- Inicio: nueva sección «Última batalla votada» con la batalla, quién la votó y cuándo; al tocarla vas a votarla.
- Votar: al acabar una batalla, los botones pasan a «Volver a la liga» (vuelves a la misma temporada y a esa batalla/jornada) y «Volver al menú».

## 0.14
- Votaciones: se guardan solas mientras votas. Si se cierra la app, tienes 30 minutos para volver y, en Inicio, «Recupera tu votación donde la dejaste».
- Ligas: el selector de tabla (Solo tus votos, Votos comunidad, Tabla real) ahora cuelga del cartel y se despliega hacia abajo sin mover la página.
- Quitados los apartados plegables (la flechita ▾ en cada título): daban más problemas que ventajas.

## 0.13
- Tienda: sin salto al cambiar de apartado y flecha izquierda centrada.
- Álbum: menú de rareza con el estilo de la app, interruptor «Solo las que ya tengo», máximo 4 estrellas y Históricas con fondo gris dorado.
- Menú inferior: iconos de Álbum y Tienda; la barra pasa a su propia capa para que los iconos no desaparezcan.
- Fotos de cartas con versión en la URL para evitar fotos viejas en caché.
- Inicio: Tienda y Álbum en dos columnas y Batalla libre junto a las ligas, debajo de World Cup.
- Ajustes: nueva sección «Novedades» con el historial de versiones.
- Inicio: quitada la tarjeta suelta de la próxima jornada (Stuart vs Destello) y «Más batallas» pasa a ser «Batalla recomendada»: una al azar cada día, con video y sin votar.

## 0.12
- Cartas: una por MC (198), con país, rareza Histórico y fotos.
- Tienda por apartados con flechas, boost de puntos x2 y tarjetas a media anchura.
- Misiones diarias y recompensa de 7 días; monedas en la cabecera.
- Los votos importados nuevos no suman puntos ni monedas; el logo lleva al inicio.

## 0.11 y anteriores
- Marcadores y videos, comunidad y ranking común, tablas, monedas y álbum, colores y planillas, backend Supabase y limpieza del código heredado.
