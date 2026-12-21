# 📓 Bitácora UPROTA · Jornada 11 · 20 de diciembre de 2026

### 📍 [ENTRADA 1 - EL SONIDO DE LA APERTURA (CLAUDIA)]
- El Director notó que la animación de apertura ya no sonaba.
- Revisé el historial: el código del sonido de la apertura (Hertz) no cambió. Desde la v3.16.0, antes de la radio, el botón 🔊 de la cabecera solo enciende o apaga el sonido, y el silencio se guarda. Si se toca una vez, la app queda muda al abrirla, apertura incluida.
- Arreglo: al tocar el botón sale un aviso breve («Sonido apagado. Toca 🔇 arriba para volver a encenderlo» o «Sonido encendido»), para que nadie lo apague sin darse cuenta.
- Versión 3.18.1.

### 📍 [ENTRADA 2 - TABULA RASA QUE SÍ RENACE (CLAUDIA)]
- El Director quiso empezar de cero con Tabula Rasa (Centro de Ayuda). Escribió RENACER, tocó el botón y se quedó en «Purgando refugio y renaciendo…» sin hacer nada.
- Causa: el borrado esperaba a que el navegador eliminara la base de datos entera. En el celular, si el navegador no responde (por ejemplo, con otra pestaña de UPROTA abierta), se quedaba esperando para siempre. Lo reproduje y la partida seguía intacta.
- Arreglo (`js/core/db.js`, `js/core/estado.js`): primero se vacían todas las tiendas con una escritura normal, que no se bloquea. Luego se intenta borrar la base con un tiempo límite, y siempre se recarga. Mientras renace, la app no vuelve a guardar la partida vieja. Además, las otras pestañas sueltan la base cuando se les pide.
- Probado: con el borrado trabado, la partida vuelve al día 1 y la página se recarga.
- Versión 3.18.2.

### 📍 [ENTRADA 3 - EL REPASO DE LA MAÑANA NO HABLA DE CADENAS ANTES DE TIEMPO (IDEA DEL DIRECTOR)]
- El Director, ya jugando su partida nueva, notó que el repaso de la mañana («¿Se te olvidó marcar algo ayer?») mostraba la sección de Cadenas aunque aún no se habían desbloqueado. Para quien empieza, eso confunde. Pidió que no aparezca nada de Cadenas hasta que se abran, con su explicación.
- Arreglo (`js/modulos/modal_sabiduria.js`): la sección de Cadenas solo sale si ya existe alguna Cadena. La guía inicial ya se saltaba el paso de Cadenas cuando no están en el Tablón.
- Versión 3.18.3.

### 📍 [ENTRADA 4 - RESERVAS PARA LOS PRIMEROS DÍAS Y NADA DE NOMBRAR A QUIEN NO CONOCES (IDEA DEL DIRECTOR)]
- El Director, en el día 2 de su partida: «es alarmante que en el día 2 solo hayan 2 litros de agua y todavía no tienes desbloqueada la opción de las misiones». Y sobre el aviso de agua: «no sirve que hables de Don Chuy si todavía no se ha conocido a Don Chuy».
- **Reservas iniciales:** de 4 L y 3 latas a 12 L y 7 latas, que alcanzan sin salir hasta que abren las Misiones (día 3) y unos días más. Las partidas que aún van en los primeros 3 días se completan una vez (mínimo 10 L y 6 latas). Después vuelve a pesar la decisión: agua y comida primero, o materiales.
- **Nadie nombrado antes de tiempo** (nuevo `js/core/conocidos.js`, `conoceA(datos, npc)`):
  - El aviso de agua no cita a Don Chui hasta conocerlo.
  - La obra del Refugio dice «Piensas:» en vez de «Don Chui:» antes de conocerlo.
  - Las semanas de calma solo usan personajes ya conocidos.
  - La misión de agua da el consejo de filtrar y hervir sin nombrar a nadie.
  - La ayuda de la Radio ya no adelanta nombres.
- Versión 3.18.4.

### 📍 [ENTRADA 5 - SENDAS DE POCAS VECES POR SEMANA SIN PESO DE DIARIAS (IDEA DEL DIRECTOR)]
- El Director: una senda pautada para pocas veces por semana se veía igual que una diaria, con la casilla todos los días, y eso «genera como que esa ansiedad, como que una expectativa que te pone en los hombros que no debería». Propuso que se vea «1 de 3, 2 de 3, 3 de 3» y, si se hace más, «3 de 3 más 1».
- **Tarjeta del Tablón:** las sendas que no son diarias muestran «🗓️ 2 de 3 esta semana · Márcala cuando la hagas». Al cumplir: «¡Meta de la semana cumplida! Lo que sumes es extra», y después «3 de 3 +1». La casilla se ve punteada y tenue cuando no toca. Se puede marcar cualquier día.
- **Frecuencias:** al crear o editar una senda se elige «Todos los días», «1 a 6 veces por semana (los días que quieras)» o «Días fijos» con botones L M X J V S D. Antes «veces por semana» no tenía número (se suponía 3) y los días fijos no se podían elegir.
- **Sin fallas falsas:** un día sin hacer una senda que no tocaba ya no cuenta como falla ni rompe la racha. En el repaso de la mañana solo sale si tocaba ayer (días fijos) o si aún no llega a su meta de la semana, con la nota «solo si la hiciste».
- Código: `js/core/sendas_engine.js` (metaSemanal, tocaEnFecha, hechasEnSemana, textoFrecuencia), `js/modulos/vista_tablon.js`, `js/modulos/modal_sabiduria.js`.
- Versión 3.19.0.

### 📍 [ENTRADA 6 - TABULA RASA CON VARIAS PESTAÑAS Y VERSIONES QUE NO SE MEZCLAN (CLAUDIA)]
- El Director volvió a renacer: «tomó la orden, pero se quedó guindado», con tres pestañas del menú y la ventana vacía. Antes, el trote no se marcaba porque el celular aún tenía la versión anterior en caché.
- Lo reproduje: con dos pestañas de UPROTA abiertas, la que no se reinició volvía a guardar la partida vieja encima de la nueva. Por eso reaparecían el día y las pestañas de antes, a medio borrar.
- Arreglo (`js/core/estado.js`): Tabula Rasa deja una marca con la hora. Cualquier otra pestaña abierta antes de esa hora deja de guardar y se recarga, en cuanto se entera o cuando intenta guardar. Probado con dos pestañas: la partida queda en el día 1 y sale la bienvenida.
- Arreglo (`js/app.js`): cuando llega una versión nueva, la app se recarga una sola vez. Así no se mezclan archivos viejos y nuevos de la caché.
- Versión 3.19.1.

### 📍 [ENTRADA 7 - LA GUÍA CUENTA SOLO LO QUE HAY EN PANTALLA (CLAUDIA)]
- El Director empezó una partida nueva y la guía apareció de golpe en el paso «4 / 5» sin haber visto los anteriores.
- Causa: la guía tenía 5 pasos fijos, entre ellos la Torta y las Cadenas, que al empezar aún no están en el Tablón. Los saltaba sin ajustar el conteo, y podía arrancar mientras otra ventana seguía abierta encima.
- Arreglo (`js/modulos/modal_sabiduria.js`, TourGuiado): espera a que no haya ninguna ventana abierta y arma la lista solo con lo que existe en pantalla. Al empezar ahora dice 1 / 3, 2 / 3, 3 / 3 (Sendas, Almacén, Un paso a la vez).
- Versión 3.19.2.

### 📍 [ENTRADA 8 - SUGERIR INSTALARLA EN LA PANTALLA DE INICIO (IDEA DEL DIRECTOR)]
- El Director: para no tener la app abierta en varias pestañas, él la instaló y la abre desde el ícono. Propuso que la guía lo sugiera.
- La guía suma un último paso, solo si la app no está instalada: «Tenla en tu pantalla de inicio», que apunta a Ayuda → Instalar (pestaña que ya existía) y pide abrirla solo desde el ícono.
- Al arrancar, la app pide al navegador guardar los datos de forma persistente (`navigator.storage.persist`), para que no los borre si falta espacio.
- Versión 3.19.3.

### 📍 [ENTRADA 9 - LOS 10 LIBROS YA LLEGAN POR LA HISTORIA (CLAUDIA)]
- Siguiendo el guion del año 1 (tabla «Entregas de los 10 libros», aprobada por el Director), programé las cinco entregas que faltaban en `js/mundo/cronologia_npcs.js`:
  - Día 200, Doña Concha: el Dhammapada (la mente serena que observa a los Verdes sin miedo).
  - Día 225, Valeria: El arte de la prudencia, de Gracián (llega con el comercio de la caravana).
  - Día 255, Katia: El libro de los cinco anillos, de Musashi (el camino de la constancia).
  - Día 315, El Tuerto: Humano, demasiado humano, de Nietzsche (después de la verdad de Isla Clarión: aprender a preguntar).
  - Día 345, la red de refugios: El apoyo mutuo, de Kropotkin, en el Gran Tratado.
- Cada entrega pide haber conocido antes al personaje, y si ese día no se abre la app, espera a la próxima visita. Con las que ya existían (Biblia día 60, Epicteto y Séneca por evento, Tao día 150, Sun Tzu día 290) llegan los 10. Lo comprobé simulando del día 1 al 366.
- Idea del Director anotada para el balance de excedentes: cuando sobre comida, que lleguen personas necesitadas y el jugador decida si dona. Con el huerto, enseñar a conservar (secar al sol, vinagre). Si no dona ni aprendió a conservar, que parte de la comida se eche a perder, para que pese.
- Versión 3.20.0.

### 📍 [10. ECOS DE RADIO Y EL DILEMA DEL LUTIER (CLAUDIA)]
- Idea del Director: «hay eventos que pasan durante el juego y después en la radio se nombra… ni siquiera que se note que fue el jugador». Y luego: «Opción A del evento tal, opción B del evento tal… dentro de tantos días sale este eco… solo va a escuchar según la decisión que tomó».
- Hecho un sistema general de ecos (`js/mundo/ecos_radio.js`) con sus partituras en una sola lista (`js/data/ecos_catalogo.js`, resumida en `docs/ECOS_DE_RADIO.md`): por evento y opción, a cuántos días suena, qué dice y un lugar para la grabación futura del Director. Si el eco madura antes de que exista la radio (día 180), espera.
- La pantalla del dilema del Lutier (`js/modulos/modal_lutier.js`, lógica en `js/mundo/dilema_lutier.js`) ya existe: aparece la noche del día 150 con sus tres opciones (patrulla, trabajo, perdón con donación), cada una con su resultado, su eco y el Tao Te Ching. Si se le perdona, a los 55 días vuelve con cinco músicos (El Lago de los Cisnes) y se queda a vivir: +1 de ánimo cada 3 días.
- En la Radio, nueva sección «Ecos del Yermo» con lo que ya se escuchó. Corregido "Ten paciencia, Prota": ahora usa el nombre si la persona lo dio.
- Versión 3.21.0.

### 📍 [11. RUTAS DE DECISIÓN: ECOS POR OPCIÓN Y GENTE QUE VUELVE (CLAUDIA)]
- Pedido del Director: «hay que hacer como una ruta, un sistema de decisiones para que funcionen los ecos… Tomo la A, dentro de tantos días sale este eco. Tomo la B… Y de repente afecte otra cosa más adelante». Y antes: «Si ayudas a las personas… esas personas puede que vuelvan y te ayuden».
- Tres eventos semanales ya tienen eco por opción: el chatarreo disputado, el caminante hambriento y la lona rasgada (primera visita de los Verdes). Basta con poner `eco: '<id>'` en la rama del evento; el texto vive en `js/data/ecos_catalogo.js`.
- Nuevo en el catálogo: la «secuela», lo que vuelve después haya radio o no. Si compartiste con el chatarrero, a los 25 días vuelve con clavos y alambre; si le hiciste caldo al caminante, a los 40 días te manda semillas desde Los Sauces.
- Partituras actualizadas en `docs/ECOS_DE_RADIO.md`. Versión 3.22.0.

### 📍 [12. EXCEDENTES: DAR, CONSERVAR O PERDER (CLAUDIA)]
- Idea del Director: «si en algún momento sobra comida… que el jugador decida si dona a personas que lleguen necesitadas… que sea voluntariamente… y si no dona y no ha aprendido, que se dañen algunas comidas para que le pese… Si ayudas a las personas… esas personas puede que vuelvan y te ayuden».
- `js/mundo/excedentes.js`: la despensa guarda bien 20 raciones, 32 con la alacena colgante y 44 con el horno solar (secar al sol). Cada semana se pierde la mitad de lo que sobra por encima de eso; el aviso sale como mucho cada 21 días con lo perdido sumado y la lección de conservar (secar al sol, vinagre). Si hace poco se dijo «esta vez no» a alguien, el aviso lo recuerda sin regañar.
- Visitas necesitadas (`js/data/visitas_necesitadas.js`, ventana en `js/modulos/modal_visita.js`): desde el nivel 3, cuando hay 14 raciones o más, cada 14 días como mucho, llega una familia, una anciana, tres jornaleros o una maestra. Dar mucho, poco o nada es libre. Dar deja eco en la radio; dar mucho, además, una secuela: vuelven con agua, leña y conservas, tablas o una carta.
- Los ecos que esperaban la radio ahora suenan uno por día, para no amontonarse el día 180.
- Simulé 300 días: la comida se estabiliza en lugar de crecer sin fin. Queda pendiente el vendedor que solo compra una parte: llegará con el Enclave Comercial (nivel 7), porque hoy no hay comercio.
- Versión 3.23.0.

### 📍 [13. OBRAS DE LOS NIVELES 6 A 10 (CLAUDIA)]
- Siguiendo el plan por nivel aprobado por el Director («todo tiene que ir vinculado al avance… una especie de base real en la que una persona pueda tener cómo sembrar, cómo generar su propia electricidad, bancos de trabajo»), cada nivel del 6 al 10 ya pide su obra. Antes el refugio subía solo después del día 190.
- Nivel 6, banco de taller y baño de electrólisis para desoxidar herramientas (+3 clavos por semana). Nivel 7, aerogenerador de tambo tipo Savonius (+10% de carga al día con el viento). Nivel 8, invernadero con riego por goteo y deshidratador solar (+1 ración cada 2 días y 12 raciones más de despensa). Nivel 9, cisterna y biofiltro de aguas grises (+2 L al día). Nivel 10, red de refugios por radio y huerto compartido (+1 de ánimo cada 3 días).
- 24 piezas y 3 herramientas nuevas (segueta, pala de punta, cautín), todas con emoji que ya existía. Cada obra trae su ficha (qué es, cómo funciona, materiales, pasos, seguridad en la vida real) y su guion de radio para que el Director lo grabe.
- Las descripciones de los niveles 6 a 10 ahora hablan de su obra y no de la carga, que la da la historia.
- Simulé el año completo: la persona constante llega a cada nivel justo en su día mínimo (190, 225, 255, 290, 340); con ausencias, igual. Pendiente: defensas contra los Verdes (zanja, alambrado, torre de vigía, bebedero) con los eventos de los niveles 6 a 10, y ajustar las tablas y clavos que sobran.
- Versión 3.24.0.

### 📍 [14. DEFENSAS SIN ARMAS Y EVENTOS DE LOS NIVELES 6 A 10 (CLAUDIA)]
- Del plan aprobado y de las palabras del Director: «Misiones que te permitan crear un pozo alrededor del refugio, ponerle alambrado» y «llega un momento donde uno ya deja de reforzar ese muro y puede dejar agua afuera, sabiendo que solo se están llevando agua».
- Tres defensas opcionales en la Mesa de trabajo (`DEFENSAS` en `js/data/proyectos_refugio.js`), sin armas: zanja con agua y alambrado liso con latas (nivel 6), torre de vigía con luces del perímetro (nivel 7) y puerta reforzada con malla en el invernadero (nivel 8). Cada una con ficha y guion de radio.
- Nueve eventos nuevos: rondas nocturnas y los rastreadores (nivel 6); la Caravana de la Sal, que solo compra 5 raciones porque ya viene cargada, y prueban la cerca (nivel 7); el pulgón y la sequía (nivel 8); fuerzan el muro y el bebedero (nivel 9); el refugio del otro lado (nivel 10). Las pistas siguen: se detienen en la zanja con agua, pasan junto a la comida sin tocarla, solo tocan las plantas y el agua.
- El bebedero es el corazón del asedio: si no se deja agua afuera, vuelven a forzar el muro y el evento regresa cada semana. Si se deja, beben, cantan una canción de cuna y no vuelven a forzar; la decisión se guarda en `datos.verdes.bebedero` para los finales.
- Nuevos ecos por opción en el catálogo y en `docs/ECOS_DE_RADIO.md`. Simulé el año: los eventos y defensas llegan en su nivel. Las ilustraciones de estos eventos van al final, como se acordó.
- Versión 3.25.0.

### 📍 [CIERRE DE LA JORNADA 11 (CLAUDIA)]
- Jornada de prueba real: el Director empezó su partida nueva y fue reportando detalles uno por uno (v3.18.1 a v3.20.0). Después, el modo historia avanzó hasta cubrir el año: ecos de radio con partituras por opción, el dilema del Lutier, excedentes y visitas necesitadas, obras de los niveles 6 a 10 y defensas sin armas con el asedio y el bebedero (v3.21.0 a v3.25.0).
- Pendientes para la siguiente jornada: radio semanal desde el día 185, la despedida del día 365, ilustraciones de los eventos de los niveles 5 a 10, el balance de tablas y clavos que sobran, y lo que el Director encuentre en su partida.
