/**
 * Eventos semanales del refugio (Modo historia, fase 2).
 * Fuente: guion del año 1 aprobado por el Director (19 dic 2026) y el catálogo archivado
 * docs/archivo/diseno/UPROTA_Eventos_Semanales_Refugio.md. Aquí solo van los niveles 0 a 4;
 * los niveles 5 a 10 se suman cuando se programen sus proyectos.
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
 *  libro:       id de libro que se entrega siempre (nunca se pierde)
 *  leccion:     la enseñanza para la vida real, una línea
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
      efecto: { tablas: 2, moral: 2 }
    },
    sinPreparar: {
      texto: 'Discutieron un rato por la bobina y al final él se la llevó. Nadie salió herido, y aprendiste que el cobre no vale una pelea.',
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
      efecto: { moral: 3 }
    },
    sinPreparar: {
      texto: 'Era un joven exhausto, sin nada para cambiar. No tenías caldo listo, pero le diste agua de tu botella y un lugar a la sombra. Antes de irse te dejó un libro gastado: «Me enseñó a separar lo que depende de mí de lo que no». Era el Enquiridión de Epicteto.',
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
  }
];

/** Semanas de calma: no pasa nada malo y alguien deja una reflexión corta. */
export const SEMANAS_DE_CALMA = [
  { npc: 'Don Chui', icono: NPC + 'don_chui_neutral.png', texto: 'Una semana tranquila. Don Chui se sienta contigo junto al fuego y dice: «No todos los días hay que pelear. Hoy toca descansar, y eso también es trabajo».' },
  { npc: 'El refugio', icono: EMO + 'naturaleza/emoji_pajaro_paloma.png', texto: 'Nada malo pasó esta semana. Una paloma hizo nido cerca del techo. Si se queda, es porque aquí se está seguro.' },
  { npc: 'Don Chui', icono: NPC + 'don_chui_orgulloso.png', texto: 'Semana de calma. Don Chui revisa lo que construiste y asiente: «Mira todo lo que hiciste. Hace unas semanas aquí no había nada».' },
  { npc: 'El refugio', icono: EMO + 'naturaleza/emoji_arcoiris_paz.png', texto: 'Una semana sin sobresaltos. En la tarde salió un arcoíris sobre la quebrada. Guárdalo en tu bitácora: los días buenos también cuentan.' },
  { npc: 'Doña Concha', icono: NPC + 'npc_dona_concha_idle.png', texto: 'Semana de calma. Doña Concha pasó a dejarte una infusión de manzanilla: «Para que duermas. El cuerpo sana mientras descansa».' },
  { npc: 'El refugio', icono: EMO + 'naturaleza/emoji_fogata_exterior.png', texto: 'No pasó nada esta semana, y eso está bien. El fuego crepita, el agua está guardada y tú sigues aquí.' }
];
