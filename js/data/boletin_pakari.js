/**
 * Boletín semanal de Pakari Radio (Director, dic 2026; guía de voz:
 * https://claude.ai/artifact/Lti6JSuMAMAmDqBQrRGB5M).
 *
 * Textos de Claudia (IA del equipo de SAPIENSIA Clan) con las reglas del Director:
 * - "Lo pequeño es noticia": el parte cuenta lo que la persona hizo esa semana, sin nombrarla.
 * - Sirve a cualquier hora (nada de "buenas noches" ni "esta mañana").
 * - Sirve a cualquier persona (nada de "muchachos", "señoras y señores"; sí "gente", "amigo o amiga").
 * - Al menos una buena noticia de la comunidad por boletín: gente que ayuda a gente.
 * - Anuncios falsos como pausa cómica. Nada de frases de coach ni de regaños.
 *
 * El motor que arma el boletín vive en js/mundo/boletin_semanal.js.
 */

/** Día del año en que suena el primer boletín (la radio despierta el día 180). */
export const DIA_PRIMER_BOLETIN = 185;

export const ENTRADAS = [
  '[cortina] Sea la hora que sea en tu refugio, aquí el café ya se enfrió otra vez. Esto es Pakari Radio, 104.5, la frecuencia de los que siguen en pie.',
  '[estática] Aquí Pakari Radio, 104.5. La única estación con una antena amarrada con alambre y unas ganas que no se amarran con nada.',
  '[cortina] Pakari Radio, 104.5. Si nos estás oyendo, la antena aguantó otra semana. Y tú también.',
  '[estática] …¿se oye? ¿Sí? Perfecto. Pakari Radio, 104.5, transmitiendo desde una cabina que huele a leña y a café de olla.'
];

export const PASO_AL_PARTE = 'Y ahora, el parte. Las noticias que no salen en ningún lado porque ya no hay ningún lado. [pausa]';

/**
 * El parte: una línea por cada cosa que la persona hizo esa semana.
 * {veces} = "una vez" o "N veces". Nunca dicen "tú": siempre "alguien", "un refugio", "quien".
 */
export const PARTE_PILAR = {
  cuerpo: [
    'Última hora: en el valle reportan a alguien que se movió {veces} esta semana. Las piernas protestaron. La cabeza dio las gracias.',
    'Se confirma: hubo quien sacó el cuerpo a pasear {veces}. Los zopilotes, decepcionados, se fueron a otro lado.'
  ],
  mente: [
    'Noticia de la sección cultural: alguien le dio de comer a la cabeza {veces} esta semana. Leer, aprender, pensar. Ya no se ve mucho de eso, y por eso es noticia.',
    'Reportan desde un refugio que ahí se estudió {veces} esta semana. Los expertos, que somos yo y mi café, lo consideran un avance histórico.'
  ],
  espiritu: [
    'En las noticias del alma: alguien buscó un rato de paz {veces} esta semana. Rezar, respirar, quedarse quieto. En un mundo que corre, eso es valentía.',
    'Se reporta calma en un refugio: alguien se sentó a estar en paz {veces}. Sin ruido, sin prisa. La radio se quita el sombrero.'
  ],
  taller: [
    'Del taller nos llega esto: alguien puso las manos a trabajar {veces} esta semana. Las manos ocupadas hacen refugios. Y los refugios hacen gente.',
    'Movimiento en el Sector Norte: martillos, trapos y cucharas. Esta semana hubo quien hizo algo con sus manos {veces}. El polvo está preocupado.'
  ]
};

export const PARTE_OBRA = [
  'Y en construcción: un refugio del valle estrenó {obra}. Dicen que quedó firme. Dicen también que alguien se machucó un dedo, pero eso no lo confirmamos.',
  'Noticia de obra: por ahí ya funciona {obra}. Ladrillo a ladrillo, clavo a clavo. Así se levanta lo que el Colapso tiró.'
];

export const PARTE_EVENTO = [
  'Y un refugio aguantó lo suyo esta semana: {evento}. Nadie dijo que fuera fácil. Pero ahí sigue la puerta, y ahí sigue la gente.',
  'Reporte del Yermo: {evento}. Hubo un refugio que lo pasó y sigue en pie. Aquí lo contamos porque lo que se aguanta también es noticia.'
];

/** Cuando la semana fue quieta: nunca regaño. */
export const PARTE_QUIETO = [
  'El parte de esta semana viene ligerito. Semana tranquila en el valle. Y descansar, gente, también es noticia: los árboles no dan fruta todo el año.',
  'Pocas noticias esta semana. A veces el Yermo pide pausa. Si fue tu semana de juntar fuerzas, la radio lo entiende. Aquí la esperamos.'
];

export const PASO_COMUNIDAD = 'Y ahora, gente ayudando a gente. La sección favorita de esta cabina. [pausa]';

/**
 * Buenas noticias de la comunidad (idea del Director: que se sienta que hay gente buena y que
 * ayudar es normal). Vecinos inventados de la radio. `requiere` = personaje que la persona
 * ya debe conocer (ver js/core/conocidos.js).
 */
export const BUENAS_NOTICIAS = [
  { texto: 'Antes que nada, gracias a don Rigoberto, que caminó dos días con un bidón de combustible para que esta antena siguiera viva. Si hoy nos escuchas, es en parte por él.' },
  { texto: 'Esta semana juntamos frazadas y latas para el refugio de niños de Los Sauces. Las maestras de ahí hacen milagros con cuatro paredes y mucho cariño. Lo que sobró, ya va en camino.' },
  { texto: 'Fuimos con seis voluntarios a la casa de los abuelos Ochoa, en el Sector Norte. Les reparamos la reja y limpiamos el terreno. Ellos pusieron el café. Salimos ganando.' },
  { texto: 'Una caravana nos dejó semillas de maíz y frijol para repartir. Si tu refugio necesita, pásate por la estación. Y si te sobran, aquí las recibimos para el siguiente.' },
  { texto: 'Se busca: alguien que sepa de bombas de agua. El pozo comunitario del Valle Bajo dejó de jalar. No pagamos, pero hay comida caliente y la gratitud de cuarenta familias.' },
  { texto: 'Gracias a la persona que dejó un costal de leña seca en la puerta de la estación sin decir su nombre. No sabemos quién eres, pero esta semana transmitimos calientitos gracias a ti.' },
  { texto: 'El taller de los martes ya juntó doce bicicletas viejas. Las estamos arreglando para que los recolectores del sur no tengan que cargar todo a pie.' },
  { texto: 'Doña Concha dará una plática de remedios en la plaza. Lleva lo que tengas de hierbas; ella te dice para qué sirven. Y lleva un vaso, que siempre hay té.', requiere: 'Doña Concha' },
  { texto: 'Reporte de la red de refugios: esta semana tres refugios compartieron agua con uno que se quedó seco. Nadie lo pidió dos veces.' },
  { texto: 'Se hizo la primera boda en el Yermo desde el Colapso. Hubo guitarra, pan de elote y nadie se acordó de la tormenta. Felicidades a los novios.' },
  { texto: 'Un grupo de chavos del Sector Sur arregló el techo de la escuelita con láminas que rescataron. Ya no llueve adentro. Ahora solo llueven preguntas, que es como debe ser.' },
  { texto: 'Gracias a quien nos trajo una batería de carro medio viva. Con ella pasamos los días nublados sin perder la señal. La radio también se alimenta de gente buena.' }
];

export const PASO_ANUNCIO = 'Y ahora, unas palabras de nuestros patrocinadores. Que no existen. Pero si existieran, dirían esto.';

export const ANUNCIOS = [
  '¿Cansado de cargar agua en cubetas? Llegó la Cubeta. Ahora con asa. Disponible en cualquier ruina cercana.',
  'Clavos Doblados del Norte: ya vienen doblados, para que usted no tenga que hacerlo.',
  '¿Ruidos raros afuera? Pruebe la lata con piedritas. No cura nada, pero avisa.',
  'Café de olla recalentado: el sabor de la tercera vez. Solo en Pakari Radio.',
  'Cinta Gris Universal: si no la arregla, es que no le pusiste suficiente.',
  'Zapatos Dos Izquierdos: para el que ya no sabe pa’ dónde va, al menos va parejo.'
];

/** Clima sin hora: se dice por "días" y "semana", nunca por la mañana o la noche. */
export const CLIMA = [
  'El clima: viento del sur unos días, de ese que levanta polvo. Amarren la lona y no tiendan ropa blanca.',
  'El clima: nubes que amenazan y no cumplen. Pongan la cubeta afuera por si acaso; si llueve, agua gratis.',
  'El clima: sol parejo toda la semana. Buen tiempo para el horno solar y para secar fruta. Y para tomar agua, que el sol no perdona.',
  'El clima: refresca. Una cobija de más y la leña bajo techo. El frío se aguanta mejor con algo caliente en la panza.'
];

export const CIERRES = [
  'Si esta semana no pudiste con todo, la radio no se apaga. La próxima vez que la prendas, aquí seguimos, amigo o amiga. Tomen agua, cierren bien la puerta. Esto fue Pakari Radio. [estática]',
  'Esto fue Pakari Radio. Lo que hiciste esta semana cuenta, aunque nadie lo viera. Tomen agua y nos volvemos a encontrar. Aquí seguimos. [estática]',
  'Se nos acaba la señal por hoy. Gracias por la compañía, gente. La próxima vez que la prendas, aquí estará el café, frío como siempre. Pakari Radio. [estática]'
];
