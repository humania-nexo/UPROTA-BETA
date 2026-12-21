/**
 * Eventos semanales del refugio (Modo historia, fase 2).
 * Fuente: guion del año 1 aprobado por el Director (19 dic 2026) y el catálogo archivado
 * docs/archivo/diseno/UPROTA_Eventos_Semanales_Refugio.md. Aquí solo van los niveles 0 a 4;
 * los niveles 5 a 10 se sumaron con sus obras (dic 2026).
 *
 * Regla de oro: acompañar, no castigar. Un evento puede costar un poco de agua, comida o
 * ánimo, pero nunca destruye lo construido ni borra lo avanzado. "El Rincón Roído" (día 7)
 * vive en js/mundo/cronologia_npcs.js porque es fijo por día.
 *
 * Forma de cada evento:
 *  id, nivel (nivel mínimo del refugio), tipo, titulo, npc (quién lo cuenta), icono
 *  aviso:       lo que se ve el día antes; abre una preparación opcional.
 *    texto, accion (botón), costo { recurso: n } (lo que cuesta prepararse)
 *  protege:     id de proyecto que, si ya está construido, cuenta como preparado
 *               (aviso.siProtege es la frase que lo dice).
 *  protegeCompanero: si vive un compañero en el refugio (lazos.js), también protege.
 *  preparado:   { texto, efecto }  resultado si la persona se preparó (o tiene el proyecto)
 *  sinPreparar: { texto, efecto }  resultado si no; costo chico y una lección
 *  repetirSiNoPrepara: si no se prepara, vuelve la semana siguiente (el asedio del nivel 9).
 *  libro:       id de libro que se entrega siempre (nunca se pierde)
 *  leccion:     la enseñanza para la vida real, una línea
 *  eco (en preparado/sinPreparar): id de su partitura en js/data/ecos_catalogo.js;
 *               la radio lo cuenta días después, sin nombrar a la persona.
 * Recursos válidos en costo/efecto: aguaLitros, provisiones, moral, tablas, clavos, lena.
 */

const EMO = 'assets/sprites/emojis/';
const NPC = 'assets/sprites/npcs/';

export const EVENTOS_SEMANALES = [
  // ───────── NIVEL 0 · El Punto Cero ─────────
  {
    id: 'ev_gotera', nivel: 0, tipo: 'adversidad',
    titulo: 'La gotera sobre el saco de dormir',
    npc: 'El refugio', icono: EMO + 'naturaleza/emoji_lluvia_tormenta.png',
    aviso: {
      texto: 'El cielo se puso gris y huele a tierra mojada. Mañana llueve, y la lona del techo tiene una fisura justo encima de donde duermes.',
      accion: 'Parchar la lona (1 tabla, 2 clavos)',
      costo: { tablas: 1, clavos: 2 }
    },
    preparado: {
      texto: 'Llovió toda la noche. El parche cruzado sobre la viga desvió el agua y dormiste seco, oyendo la lluvia como quien oye música.',
      efecto: { moral: 2, aguaLitros: 2 }
    },
    sinPreparar: {
      texto: 'Llovió y la gotera empapó el saco de dormir. Pasaste una noche fría, pero en la mañana pusiste todo al sol y ya está seco.',
      efecto: { moral: -1 }
    },
    leccion: 'Arreglar lo pequeño a tiempo ahorra noches malas.'
  },

  // ───────── NIVEL 1 · El Refugio Rústico ─────────
  {
    id: 'ev_zorro', nivel: 1, tipo: 'adversidad',
    titulo: 'El zorro ladronzuelo',
    npc: 'Don Chui', icono: EMO + 'naturaleza/emoji_huella_animal.png',
    protegeCompanero: true,
    aviso: {
      texto: 'Junto al fogón hay huellas pequeñas, de cuatro dedos. Don Chui las mira y sonríe: «Es un zorro. Esta noche vuelve por los restos».',
      accion: 'Rodear el fogón con piedras y ramas espinosas (1 haz de leña)',
      costo: { lena: 1 }
    },
    preparado: {
      texto: 'El zorro llegó de noche, pero encontró el fogón protegido y se fue sin tocar nada. Desde lejos te miró un rato, curioso.',
      efecto: { moral: 1 }
    },
    sinPreparar: {
      texto: 'El zorro escarbó junto al fogón y se llevó media ración que había quedado afuera. No rompió nada importante.',
      efecto: { provisiones: -1 }
    },
    leccion: 'Lo que dejas a la vista invita a que se lo lleven.'
  },
  {
    id: 'ev_noche_fria', nivel: 1, tipo: 'adversidad',
    titulo: 'La noche más fría',
    npc: 'El refugio', icono: EMO + 'naturaleza/emoji_nieve_frio.png',
    protege: 'proy_fogon',
    aviso: {
      texto: 'El viento cambió y viene del norte. Esta noche va a helar fuerte.',
      accion: 'Juntar leña seca de reserva (2 haces de leña)',
      siProtege: 'Tu fogón de piedra, protegido del viento, va a aguantar.',
      costo: { lena: 2 }
    },
    preparado: {
      texto: 'Heló como nunca, pero el fuego no se apagó. Pasaste la noche tibio, con el agua a salvo de congelarse.',
      efecto: { moral: 2 }
    },
    sinPreparar: {
      texto: 'El viento apagó el fuego a medianoche y el agua de una botella se congeló y la reventó. Al amanecer volviste a prenderlo.',
      efecto: { aguaLitros: -1, moral: -1 }
    },
    leccion: 'Un fuego protegido del viento es la diferencia entre una mala noche y una buena.'
  },

  // ───────── NIVEL 2 · El Refugio Asegurado ─────────
  {
    id: 'ev_chatarreo', nivel: 2, tipo: 'encuentro',
    titulo: 'El chatarreo disputado',
    npc: 'Un chatarrero', icono: EMO + 'objetos/emoji_cable_empalme.png',
    aviso: {
      texto: 'En el cruce viste a un chatarrero con una bobina de cobre que tú habías marcado con una cruz. Mañana vuelve a pasar. Se ve cansado y con sed.',
      accion: 'Llevarle agua hervida y una ración (1 L, 1 ración)',
      costo: { aguaLitros: 1, provisiones: 1 }
    },
    preparado: {
      texto: 'Le ofreciste agua y comida antes de hablar de la bobina. Bebió despacio y luego partió el cobre en dos partes iguales. «Vuelve cuando quieras», te dijo. Te dejó también unas tablas.',
      eco: 'chatarreo_compartir',
      efecto: { tablas: 2, moral: 2 }
    },
    sinPreparar: {
      texto: 'Discutieron un rato por la bobina y al final él se la llevó. Nadie salió herido, y aprendiste que el cobre no vale una pelea.',
      eco: 'chatarreo_disputa',
      efecto: { moral: -1 }
    },
    leccion: 'Ofrecer primero abre más puertas que reclamar.'
  },
  {
    id: 'ev_humedad', nivel: 2, tipo: 'adversidad',
    titulo: 'La humedad en el almacén',
    npc: 'El refugio', icono: EMO + 'naturaleza/emoji_hongo_silvestre.png',
    aviso: {
      texto: 'Las paredes del almacén sudan y en una esquina apareció una mancha blanca. Si no se seca, mañana el moho llega a la comida.',
      accion: 'Poner ceniza seca en las esquinas (gratis)',
      costo: {}
    },
    preparado: {
      texto: 'La ceniza chupó la humedad y frotaste las herramientas con grasa. El almacén huele a seco otra vez.',
      efecto: { moral: 1 }
    },
    sinPreparar: {
      texto: 'El moho alcanzó una ración y hubo que tirarla. Ya pusiste la ceniza y no volverá a pasar.',
      efecto: { provisiones: -1 }
    },
    leccion: 'Lo que se guarda también hay que cuidarlo.'
  },
  {
    id: 'ev_huellas_raices', nivel: 2, tipo: 'verdes',
    titulo: 'Huellas que parecen raíces',
    npc: 'El refugio', icono: EMO + 'naturaleza/emoji_huella_animal.png',
    aviso: null,
    preparado: null,
    sinPreparar: {
      texto: 'Junto al arroyo encontraste huellas que no son de animal ni de persona: largas, ramificadas, como raíces que caminaran. Todas van hacia el agua. Esta noche cierras la puerta con tranca.',
      efecto: {}
    },
    leccion: 'No todo lo que asusta es una amenaza. A veces solo es algo que no entendemos todavía.'
  },
  {
    id: 'ev_lluvia_generosa', nivel: 2, tipo: 'oportunidad',
    titulo: 'La lluvia generosa',
    npc: 'El cielo', icono: EMO + 'naturaleza/emoji_gota_agua.png',
    protege: 'proy_filtro_agua',
    aviso: {
      texto: 'Nubes negras y pesadas vienen del poniente. Mañana cae un aguacero.',
      accion: 'Sacar todos los recipientes al patio (gratis)',
      siProtege: 'Tu filtro y la canaleta ya están listos para recibirla.',
      costo: {}
    },
    preparado: {
      texto: 'Cayó un aguacero de esos que limpian el aire. Llenaste todos los recipientes y el agua de lluvia pasó por el filtro. Hoy hay agua para varios días.',
      efecto: { aguaLitros: 10, moral: 2 }
    },
    sinPreparar: {
      texto: 'Cayó un aguacero. Alcanzaste a llenar una cubeta antes de que pasara.',
      efecto: { aguaLitros: 3 }
    },
    leccion: 'Las oportunidades también se preparan.'
  },

  // ───────── NIVEL 3 · El Punto de Encuentro ─────────
  {
    id: 'ev_caminante', nivel: 3, tipo: 'visita',
    titulo: 'El caminante hambriento',
    npc: 'Un caminante', icono: EMO + 'objetos/emoji_mochila.png',
    aviso: {
      texto: 'A lo lejos, por el camino de la quebrada, viene alguien caminando muy despacio. Va descalzo. Llegará mañana.',
      accion: 'Dejar listo un caldo caliente (1 L, 1 ración)',
      costo: { aguaLitros: 1, provisiones: 1 }
    },
    preparado: {
      texto: 'Era un joven exhausto, sin nada para cambiar. Le diste el caldo y le hiciste unas sandalias con tela vieja. Antes de irse sacó de su morral un libro gastado: «Me enseñó a separar lo que depende de mí de lo que no. Ahora te toca a ti». Era el Enquiridión de Epicteto.',
      eco: 'caminante_caldo',
      efecto: { moral: 3 }
    },
    sinPreparar: {
      texto: 'Era un joven exhausto, sin nada para cambiar. No tenías caldo listo, pero le diste agua de tu botella y un lugar a la sombra. Antes de irse te dejó un libro gastado: «Me enseñó a separar lo que depende de mí de lo que no». Era el Enquiridión de Epicteto.',
      eco: 'caminante_agua',
      efecto: { aguaLitros: -1, moral: 1 }
    },
    libro: 'obj_enquiridion_epicteto',
    leccion: 'Dar sin esperar nada también nos llena.'
  },
  {
    id: 'ev_avispas', nivel: 3, tipo: 'adversidad',
    titulo: 'El nido de avispas en la viga',
    npc: 'Don Chui', icono: EMO + 'naturaleza/emoji_insecto_abeja.png',
    aviso: {
      texto: 'Unas avispas hicieron un nido en la viga del almacén. Don Chui dice: «De noche duermen. Ahúmalas con salvia y bájalo con una vara larga, sin prisa».',
      accion: 'Ahumarlas esta noche (1 haz de leña para la vara y el humo)',
      costo: { lena: 1 }
    },
    preparado: {
      texto: 'Con el humo de salvia las avispas se fueron sin pelear y bajaste el nido entero. Quedó un poco de cera para sellar costuras.',
      efecto: { moral: 2 }
    },
    sinPreparar: {
      texto: 'Entraste de día al almacén y te picaron dos veces. Duele, pero nada grave. Mañana lo harás de noche, como dijo Don Chui.',
      efecto: { moral: -1 }
    },
    leccion: 'Escoger el momento correcto vale más que la fuerza.'
  },
  {
    id: 'ev_canto_noche', nivel: 3, tipo: 'verdes',
    titulo: 'Un canto en la noche',
    npc: 'Doña Concha', icono: EMO + 'naturaleza/emoji_viento_aire.png',
    aviso: null,
    preparado: null,
    sinPreparar: {
      texto: 'De madrugada se oyó a lo lejos un sonido largo, como un silbido que sube y baja. No es animal ni persona. Doña Concha, que pasaba al amanecer, solo dijo: «No tengas miedo de lo que canta». Y siguió su camino.',
      efecto: {}
    },
    leccion: 'El miedo crece en la oscuridad. Preguntar a quien sabe lo achica.'
  },

  // ───────── NIVEL 4 · Los Cimientos Firmes ─────────
  {
    id: 'ev_helada', nivel: 4, tipo: 'adversidad',
    titulo: 'La helada de la quebrada',
    npc: 'Don Chui', icono: EMO + 'objetos/emoji_huerto_cubeta.png',
    aviso: {
      texto: 'La veleta gira hacia el norte y el cielo está demasiado limpio. Don Chui avisa: «Esta noche hiela. Tapa los brotes».',
      accion: 'Cubrir los semilleros con paja y costal (gratis)',
      costo: {}
    },
    preparado: {
      texto: 'Amaneció todo blanco de escarcha, pero bajo la paja los brotes siguen verdes y vivos.',
      efecto: { moral: 2 }
    },
    sinPreparar: {
      texto: 'La helada quemó los brotes más tiernos. Volviste a sembrar con ceniza tibia en el fondo para que la raíz guarde calor. En unos días saldrán de nuevo.',
      efecto: { moral: -1, provisiones: -1 }
    },
    leccion: 'Lo que crece despacio también se vuelve a sembrar.'
  },
  {
    id: 'ev_pozo_enlodado', nivel: 4, tipo: 'verdes',
    titulo: 'El pozo enlodado',
    npc: 'El refugio', icono: EMO + 'naturaleza/emoji_rio_agua.png',
    aviso: {
      texto: 'Se derrumbó un pedazo de la ribera y el riachuelo bajó turbio. Mañana el punto donde sacas agua va a estar lleno de lodo.',
      accion: 'Levantar un murete de piedra para decantar (1 tabla)',
      costo: { tablas: 1 }
    },
    preparado: {
      texto: 'Detrás del murete el agua se asentó y salió clara. Al amanecer, del otro lado del arroyo, viste una silueta verde, alta e inmóvil, mirando el agua. Cuando parpadeaste ya no estaba.',
      efecto: { aguaLitros: 4, moral: 1 }
    },
    sinPreparar: {
      texto: 'El agua salió café y tuviste que dejarla reposar horas antes de filtrarla. Al amanecer, del otro lado del arroyo, viste una silueta verde, alta e inmóvil, mirando el agua. Cuando parpadeaste ya no estaba.',
      efecto: { aguaLitros: -1 }
    },
    leccion: 'El agua turbia se aclara si la dejas reposar. La mente también.'
  },
  {
    id: 'ev_termitas', nivel: 4, tipo: 'adversidad',
    titulo: 'Termitas en el apuntalamiento',
    npc: 'Don Chui', icono: EMO + 'naturaleza/emoji_madera_tronco.png',
    aviso: {
      texto: 'El poste principal de la casilla suena hueco al golpearlo y suelta un polvillo fino. Termitas.',
      accion: 'Untarlo con ceniza y aceite quemado (1 tabla de refuerzo)',
      costo: { tablas: 1 }
    },
    preparado: {
      texto: 'Saturaste el poste y le pusiste un refuerzo. Las termitas se fueron y la casilla quedó más firme que antes.',
      efecto: { moral: 2 }
    },
    sinPreparar: {
      texto: 'Las termitas siguieron comiendo y hubo que cambiar el poste. Costó dos tablas, pero la casilla sigue de pie.',
      efecto: { tablas: -2 }
    },
    leccion: 'Lo que no se ve también sostiene la casa. Revísalo de vez en cuando.'
  },
  {
    id: 'ev_biblioteca_inundada', nivel: 4, tipo: 'oportunidad',
    titulo: 'La biblioteca inundada',
    npc: 'El Yermo', icono: EMO + 'objetos/emoji_mapa_yermo.png',
    aviso: null,
    preparado: null,
    sinPreparar: {
      texto: 'En el sótano de una escuela, con el agua a los tobillos, encontraste una repisa que se salvó. Casi todos los libros estaban deshechos, menos uno envuelto en plástico: las Cartas a Lucilio de Séneca. Son cartas de un amigo a otro para animarlo a seguir.',
      efecto: { moral: 2 }
    },
    libro: 'obj_cartas_lucilio_seneca',
    leccion: 'Un buen consejo puede sobrevivir dos mil años.'
  },

  // ───────── NIVEL 5 · La Fortaleza de Adobe (bici-generador) ─────────
  // Guion del año 1 (aprobado por el Director): primera incursión de los Verdes con defensa
  // sin armas (luz), y lecciones de energía. La «energia» es la carga del bici-generador (%).
  {
    id: 'ev_lona_rasgada', nivel: 5, tipo: 'verdes',
    titulo: 'La lona rasgada',
    npc: 'Don Chui', icono: EMO + 'naturaleza/emoji_huella_animal.png',
    aviso: {
      texto: 'Al atardecer, junto al tanque de agua, hay otra vez huellas como raíces, frescas, y la lona tiene un corte largo que antes no estaba. Don Chui no bromea esta vez: «Esta noche deja la luz encendida». (Si te falta carga, cada senda de Cuerpo que cumplas hoy es pedalear.)',
      accion: 'Dejar el foco encendido toda la noche (20% de carga)',
      costo: { energia: 20 }
    },
    preparado: {
      texto: 'A medianoche se oyó algo arrastrándose junto al tanque, y luego ese canto que sube y baja. Se detuvieron justo donde termina la luz. Un rato después el canto se alejó. Al amanecer no faltaba nada.',
      eco: 'lona_luz',
      efecto: { moral: 2 }
    },
    sinPreparar: {
      texto: 'Al amanecer la lona del tanque estaba abierta con cortes largos, como de ramas. Faltan 6 litros de agua. No tocaron la comida, ni las herramientas, ni te despertaron.',
      eco: 'lona_oscuro',
      efecto: { aguaLitros: -6 }
    },
    leccion: 'Se llevaron agua, solo agua. Guarda ese detalle.'
  },
  {
    id: 'ev_pinon_trabado', nivel: 5, tipo: 'adversidad',
    titulo: 'El piñón trabado del bici-generador',
    npc: 'Don Chui', icono: EMO + 'objetos/emoji_aceitera.png',
    aviso: {
      texto: 'Al pedalear, la cadena del bici-generador truena y se atora en el piñón. Don Chui escucha y dice: «Eso es tierra y falta de grasa. Si sigues así, se bota».',
      accion: 'Limpiar la cadena con ceniza y engrasarla con manteca (1 ración)',
      costo: { provisiones: 1 }
    },
    preparado: {
      texto: 'Desarmaste la cadena, la tallaste con ceniza y la engrasaste eslabón por eslabón. Ahora corre suave y el motor gira más rápido con el mismo esfuerzo.',
      efecto: { energia: 10, moral: 1 }
    },
    sinPreparar: {
      texto: 'La cadena se botó a medio pedaleo y perdiste la carga de esa tarde. La limpiaste al día siguiente y volvió a correr.',
      efecto: { energia: -15 }
    },
    leccion: 'Lo que trabaja todos los días necesita cuidado todos los meses.'
  },
  {
    id: 'ev_tormenta_arena', nivel: 5, tipo: 'adversidad',
    titulo: 'La tormenta de arena',
    npc: 'Doña Concha', icono: NPC + 'npc_dona_concha_idle.png',
    aviso: {
      texto: 'Doña Concha pasa deprisa y señala el poniente: el cielo está amarillo y no se ve un solo pájaro. «Viene tierra. Tapa el agua y amarra bien la lona. La radio no te lo va a decir: el cielo sí».',
      accion: 'Tapar el agua y amarrar la lona (1 tabla, 2 clavos)',
      costo: { tablas: 1, clavos: 2 }
    },
    preparado: {
      texto: 'Sopló toda la tarde y el cielo se puso naranja. Al día siguiente barriste la arena de la puerta, pero el agua seguía limpia bajo su tapa.',
      efecto: { moral: 1 }
    },
    sinPreparar: {
      texto: 'La arena se metió por todas partes, también al agua. Hubo que dejarla reposar y pasarla dos veces por el filtro.',
      efecto: { aguaLitros: -3 }
    },
    leccion: 'Leer el cielo es la radio más antigua.'
  },
  {
    id: 'ev_apagon', nivel: 5, tipo: 'adversidad',
    titulo: 'El apagón',
    npc: 'El refugio', icono: EMO + 'objetos/emoji_foco_led.png',
    aviso: {
      texto: 'Vienen días nublados y fríos, de esos en que dan ganas de dejar la luz prendida todo el tiempo. La batería no es infinita.',
      accion: 'Apagar lo que no hace falta y guardar la carga (sin costo)',
      costo: {}
    },
    preparado: {
      texto: 'La noche más oscura del mes te encontró con la batería guardada. Cuando el viento golpeó la puerta, encendiste el foco, viste que no era nada y volviste a dormir tranquilo.',
      efecto: { energia: 10, moral: 2 }
    },
    sinPreparar: {
      texto: 'A medianoche el foco parpadeó y se apagó: la batería se vació. Pasaste la noche a oscuras, oyendo el viento. Al día siguiente pedaleaste y volvió la luz.',
      efecto: { energia: -100, moral: -1 }
    },
    leccion: 'La energía, como el agua, se guarda antes de necesitarla.'
  },

  // ───────── NIVEL 6 · Taller de Restauración ─────────
  {
    id: 'ev_rondas_nocturnas', nivel: 6, tipo: 'verdes',
    titulo: 'Rondas nocturnas',
    npc: 'Don Chui', icono: EMO + 'objetos/emoji_latas_alarma.png',
    protege: 'proy_zanja_alambrado',
    aviso: {
      texto: 'Tres noches seguidas sonaron las latas de la cerca vieja, siempre a la misma hora, siempre del lado del arroyo. Don Chui escupe al suelo: «Están dando vueltas. Buscan por dónde».',
      accion: 'Dejar el foco del patio encendido (20% de carga)',
      costo: { energia: 20 },
      siProtege: 'La zanja con agua y el alambrado con latas ya rodean el refugio.'
    },
    preparado: {
      texto: 'De madrugada se oyó el canto, cerca. Al amanecer había huellas de raíz hasta la orilla de la zanja… y ahí se detenían. El agua estancada de la zanja estaba más baja, como si alguien hubiera bebido.',
      efecto: { moral: 2 }
    },
    sinPreparar: {
      texto: 'Encontraron un hueco en la cerca vieja. Al amanecer faltaban 5 litros del tanque y había lodo verde en la tapa. Nada más: ni la comida ni las herramientas.',
      efecto: { aguaLitros: -5 }
    },
    leccion: 'Fíjate dónde se detienen. A veces el límite dice más que el ataque.'
  },
  {
    id: 'ev_rastreadores', nivel: 6, tipo: 'visita',
    titulo: 'Los rastreadores',
    npc: 'Dos rastreadores', icono: EMO + 'naturaleza/emoji_huella_animal.png',
    aviso: {
      texto: 'Pasaron dos hombres de la patrulla del valle con trampas de cepo al hombro. Cazan a «los verdes». Quieren poner trampas junto a tu arroyo y que les avises si ves uno. Mañana vuelven por tu respuesta.',
      accion: 'Decirles con calma que en tu refugio no se caza a nadie (sin costo)',
      costo: {}
    },
    preparado: {
      texto: 'Les diste agua y les dijiste que no. Se rieron un poco, se encogieron de hombros y siguieron río arriba. Esa noche el canto se oyó lejos, tranquilo.',
      efecto: { moral: 2 },
      eco: 'rastreadores_no'
    },
    sinPreparar: {
      texto: 'No dijiste nada y ellos lo tomaron como un sí. Pusieron dos cepos junto al arroyo. Al amanecer uno estaba cerrado, vacío, con fibras verdes como de raíz en los dientes. Lo quitaste tú.',
      efecto: { moral: -1 },
      eco: 'rastreadores_silencio'
    },
    leccion: 'No decir nada también es decidir.'
  },

  // ───────── NIVEL 7 · Enclave Comercial ─────────
  {
    id: 'ev_caravana_sal', nivel: 7, tipo: 'oportunidad',
    titulo: 'La Caravana de la Sal',
    npc: 'La Caravana de la Sal', icono: EMO + 'naturaleza/emoji_sal_salero.png',
    aviso: {
      texto: 'Mañana para en tu refugio la Caravana de la Sal: mulas, carretas y gente de muchos valles. Cambian sal, aceite y herramientas por comida, pero solo lo que les cabe: ya vienen cargados.',
      accion: 'Preparar 5 raciones para el trueque',
      costo: { provisiones: 5 }
    },
    preparado: {
      texto: 'Te cambiaron las 5 raciones por un costal de sal, una botella de aceite y una bolsa de clavos. «Más no podemos, las mulas ya no aguantan», dijo la jefa. Antes de irse te regaló semillas de su valle.',
      efecto: { clavos: 8, moral: 2 },
      eco: 'caravana_trueque'
    },
    sinPreparar: {
      texto: 'Pasaron al mediodía, saludaron y siguieron: no tenías nada listo para cambiar. Te quedaste mirando el polvo de las carretas.',
      efecto: {}
    },
    leccion: 'No todo se puede vender: lo que nadie compra, también se puede dar.'
  },
  {
    id: 'ev_prueban_cerca', nivel: 7, tipo: 'verdes',
    titulo: 'Prueban la cerca',
    npc: 'Don Chui', icono: EMO + 'objetos/emoji_torre_vigia.png',
    protege: 'proy_torre_vigia',
    aviso: {
      texto: 'Anoche no era uno: eran varios. Se oían cantos de un lado y del otro, como si se avisaran. Empujaron la cerca en tres lugares distintos. Mañana es luna nueva.',
      accion: 'Encender todas las luces del perímetro (30% de carga)',
      costo: { energia: 30 },
      siProtege: 'Desde la torre de vigía se ve todo el perímetro, y sus focos encienden con el molino.'
    },
    preparado: {
      texto: 'Con las luces encendidas se quedaron afuera, del otro lado de la zanja. Desde lo alto contaste seis siluetas altas, quietas. Cantaron un rato, unos a otros, y se fueron juntas hacia el arroyo.',
      efecto: { moral: 2 }
    },
    sinPreparar: {
      texto: 'Entraron por donde la cerca era más baja. Fueron directo al tanque: faltan 6 litros. Pasaron junto a la despensa abierta sin tocarla.',
      efecto: { aguaLitros: -6 }
    },
    leccion: 'Pasaron junto a la comida sin tocarla. ¿Qué buscan, entonces?'
  },

  // ───────── NIVEL 8 · Complejo Autosustentable ─────────
  {
    id: 'ev_pulgon', nivel: 8, tipo: 'adversidad',
    titulo: 'El pulgón',
    npc: 'Doña Concha', icono: EMO + 'naturaleza/emoji_tomate_huerto.png',
    aviso: {
      texto: 'Las hojas de los jitomates tienen bichitos verdes debajo, y se están enroscando. Doña Concha mira y dice: «Agua con jabón, al amanecer, y que no te dé flojera».',
      accion: 'Rociar agua con jabón en el invernadero (1 L)',
      costo: { aguaLitros: 1 }
    },
    preparado: {
      texto: 'Rociaste hoja por hoja al amanecer. A los dos días ya no había pulgón, y las mariquitas que viste en la malla se encargaron del resto.',
      efecto: { provisiones: 1, moral: 1 }
    },
    sinPreparar: {
      texto: 'El pulgón se comió media cosecha de jitomate. Lo que quedó lo rociaste con jabón, y se salvó.',
      efecto: { provisiones: -2 }
    },
    leccion: 'Revisar a tiempo es más fácil que salvar después.'
  },
  {
    id: 'ev_sequia_invernadero', nivel: 8, tipo: 'verdes',
    titulo: 'La sequía',
    npc: 'Elena', icono: EMO + 'objetos/emoji_invernadero.png',
    protege: 'proy_puerta_malla',
    aviso: {
      texto: 'Lleva tres semanas sin llover y el arroyo es un hilo. Anoche, alguien rasguñó el plástico del invernadero, justo donde está el bidón del goteo.',
      accion: 'Clavar tablas en la entrada del invernadero (2 tablas)',
      costo: { tablas: 2 },
      siProtege: 'La puerta reforzada y la malla del invernadero ya están puestas.'
    },
    preparado: {
      texto: 'La entrada aguantó. Al amanecer encontraste la tierra de afuera mojada, como si alguien hubiera llorado o regado. Junto a la puerta, un brote nuevo de algo que no sembraste.',
      efecto: { moral: 2 }
    },
    sinPreparar: {
      texto: 'Entraron al invernadero. No rompieron nada: vaciaron el bidón del goteo y tocaron las plantas, una por una, como si las saludaran. Faltan 4 litros.',
      efecto: { aguaLitros: -4 }
    },
    leccion: 'Solo tocaron las plantas y el agua. Como si fueran de los suyos.'
  },

  // ───────── NIVEL 9 · Santuario Comunitario ─────────
  {
    id: 'ev_fuerzan_muro', nivel: 9, tipo: 'verdes',
    titulo: 'Fuerzan el muro',
    npc: 'Don Chui', icono: EMO + 'objetos/emoji_puerta_madera.png',
    aviso: {
      texto: 'Ya no prueban: empujan. Anoche el muro del tanque crujió hasta el amanecer. Mañana van a volver.',
      accion: 'Reforzar el muro del tanque (4 tablas)',
      costo: { tablas: 4 }
    },
    preparado: {
      texto: 'El muro aguantó, pero amaneció arañado de arriba abajo, con savia verde en las grietas. Don Chui lo miró largo rato: «Así no se acaba esto, mijo. Ni ellos se cansan ni tú tienes tablas para siempre».',
      efecto: { moral: 1 }
    },
    sinPreparar: {
      texto: 'Forzaron el muro y entraron. Se llevaron 8 litros. Otra vez, solo agua.',
      efecto: { aguaLitros: -8 }
    },
    leccion: 'Reforzar una y otra vez cansa. A veces hay que cambiar la pregunta.'
  },
  {
    id: 'ev_bebedero', nivel: 9, tipo: 'verdes',
    titulo: 'El bebedero',
    npc: 'Doña Concha', icono: EMO + 'naturaleza/emoji_gota_agua.png',
    repetirSiNoPrepara: true,
    aviso: {
      texto: 'Doña Concha se sienta en tu escalón: «Nunca te han tocado la comida, ni las herramientas, ni a ti. Solo el agua. ¿Y si se la das antes de que la pidan?». Esta noche vuelven.',
      accion: 'Dejar un bebedero lleno afuera de la cerca (6 L)',
      costo: { aguaLitros: 6 }
    },
    preparado: {
      texto: 'A medianoche se acercaron, despacio. Se detuvieron en el bebedero y bebieron, uno por uno. Luego cantaron, bajito, algo que casi parecía una canción de cuna. Esa noche nadie tocó el muro. Ni la siguiente.',
      efecto: { moral: 4 },
      eco: 'bebedero_si'
    },
    sinPreparar: {
      texto: 'Forzaron el muro otra vez y se llevaron 8 litros. Doña Concha no dijo nada; solo dejó una cubeta vacía junto a la cerca, por si cambias de idea. Volverán la próxima semana.',
      efecto: { aguaLitros: -8 }
    },
    leccion: 'Lo que das sin que te lo arranquen deja de ser una pelea.'
  },

  // ───────── NIVEL 10 · La Ciudadela Libre ─────────
  {
    id: 'ev_refugio_vecino', nivel: 10, tipo: 'visita',
    titulo: 'El refugio del otro lado',
    npc: 'Elena', icono: EMO + 'objetos/emoji_antena.png',
    aviso: {
      texto: 'Por la radio de la red llega una voz cansada: al refugio del otro lado de la loma se le rompió la cisterna. Piden agua y semillas para empezar otra vez. Mañana pasa alguien a recoger lo que se pueda.',
      accion: 'Preparar agua y semillas para ellos (6 L y 2 raciones)',
      costo: { aguaLitros: 6, provisiones: 2 }
    },
    preparado: {
      texto: 'Pasó una muchacha con una carretilla. Cargó el agua y las semillas y se le quebró la voz al despedirse. Esa noche, en la radio, el refugio de la loma dijo tu frecuencia y un «gracias» que se oyó en todo el valle.',
      efecto: { moral: 4 },
      eco: 'vecino_ayuda'
    },
    sinPreparar: {
      texto: 'No alcanzaste a preparar nada. Otros refugios de la red mandaron lo suyo, y el de la loma salió adelante. En la radio, nadie te reclamó.',
      efecto: {},
      eco: 'vecino_red'
    },
    leccion: 'Un refugio sostiene a una persona. Una red sostiene a un valle.'
  }

];

export const SEMANAS_DE_CALMA = [
  { npc: 'Don Chui', icono: NPC + 'don_chui_neutral.png', texto: 'Una semana tranquila. Don Chui se sienta contigo junto al fuego y dice: «No todos los días hay que pelear. Hoy toca descansar, y eso también es trabajo».' },
  { npc: 'El refugio', icono: EMO + 'naturaleza/emoji_pajaro_paloma.png', texto: 'Nada malo pasó esta semana. Una paloma hizo nido cerca del techo. Si se queda, es porque aquí se está seguro.' },
  { npc: 'Don Chui', icono: NPC + 'don_chui_orgulloso.png', texto: 'Semana de calma. Don Chui revisa lo que construiste y asiente: «Mira todo lo que hiciste. Hace unas semanas aquí no había nada».' },
  { npc: 'El refugio', icono: EMO + 'naturaleza/emoji_arcoiris_paz.png', texto: 'Una semana sin sobresaltos. En la tarde salió un arcoíris sobre la quebrada. Guárdalo en tu bitácora: los días buenos también cuentan.' },
  { npc: 'Doña Concha', icono: NPC + 'npc_dona_concha_idle.png', texto: 'Semana de calma. Doña Concha pasó a dejarte una infusión de manzanilla: «Para que duermas. El cuerpo sana mientras descansa».' },
  { npc: 'El refugio', icono: EMO + 'naturaleza/emoji_fogata_exterior.png', texto: 'No pasó nada esta semana, y eso está bien. El fuego crepita, el agua está guardada y tú sigues aquí.' }
];
