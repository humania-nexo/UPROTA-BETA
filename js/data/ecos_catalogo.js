/**
 * Partituras de los Ecos de Radio (idea del Director, dic 2026).
 *
 * Una lista única con TODOS los ecos posibles: por cada evento con decisión, qué eco suena
 * según la opción elegida (A, B, C…), a cuántos días y qué dice la radio. La persona solo
 * escucha el de la opción que tomó; el resto existe pero nunca suena en su partida.
 *
 * Campos:
 * - id:        'evento_opcion', único. Es el que se guarda en la partida.
 * - evento:    nombre legible del evento.
 * - opcion:    letra y nombre corto de la decisión.
 * - dias:      a cuántos días de la decisión suena (si aún no hay radio, espera a que la haya).
 * - texto:     lo que dice la radio. Nunca nombra a la persona.
 * - grabacion: ruta del audio cuando el Director lo grabe (null = solo texto).
 * - despues:   (opcional) en palabras, qué más cambia en la historia por esa decisión.
 * - secuela:   (opcional) lo que vuelve después, suene o no la radio:
 *              { dias, titulo, npc, icono, texto, efecto { recurso: n } }.
 *              Así «si ayudas, esas personas pueden volver y ayudarte» (Director, 20 dic).
 *
 * Para sumar un evento nuevo: agregar sus opciones aquí. En un evento semanal basta con
 * poner `eco: '<id>'` en su rama preparado/sinPreparar (js/data/eventos_semanales.js);
 * en otro tipo de decisión, llamar a EcosRadioEngine.registrarDelCatalogo(datos, id).
 */

import { DIALOGOS_LUTIER } from './dialogos_lutier.js';
import { VISITAS_NECESITADAS } from './visitas_necesitadas.js';

const LETRAS = ['A', 'B', 'C', 'D'];
const NOMBRE_CORTO_LUTIER = {
  opcion_a_rigor: 'Entregarlo a la patrulla',
  opcion_b_justicia_restaurativa: 'Pedirle trabajo a cambio',
  opcion_c_gracia_donacion: 'Perdonarlo y regalarle la madera'
};

/** El Lutier (día 150): sus ecos viven en su propio diálogo; aquí se listan. */
const ecosLutier = (DIALOGOS_LUTIER.opciones || [])
  .map((op, i) => op.ecoRadio && {
    id: 'lutier_' + op.id,
    evento: 'El Lutier en el patio (día 150)',
    opcion: `${LETRAS[i]} · ${NOMBRE_CORTO_LUTIER[op.id] || op.etiqueta}`,
    dias: op.ecoRadio.diaDesfase,
    texto: op.ecoRadio.texto,
    grabacion: null,
    despues: op.regresoOrquesta
      ? 'A los 55 días vuelve con cinco músicos y toca El Lago de los Cisnes en el patio. Se queda a vivir: +1 de ánimo cada 3 días.'
      : null
  })
  .filter(Boolean);

const EMO = 'assets/sprites/emojis/';

/** Eventos semanales con decisión. «A» = te preparaste / ofreciste; «B» = no. */
const ecosSemanales = [
  // ── Los rastreadores (nivel 6) ──
  {
    id: 'rastreadores_no', evento: 'Los rastreadores (nivel 6)', opcion: 'A · Decir que en tu refugio no se caza a nadie', dias: 14,
    texto: '«[estática] Pakari Radio, 104.5, con una noticia que nos dio gusto. La patrulla del valle dice que varios refugios de la quebrada se negaron a poner trampas en el arroyo. Así nomás: no, gracias. Y desde entonces, cuentan, el monte se oye más tranquilo. A veces la paz empieza con un no bien dicho.»',
    grabacion: null
  },
  {
    id: 'rastreadores_silencio', evento: 'Los rastreadores (nivel 6)', opcion: 'B · No decir nada', dias: 14,
    texto: '«Pakari Radio, 104.5. Elena nos manda un reporte raro desde Sierra-Uno: en el arroyo aparecieron trampas cerradas, con fibras verdes atoradas en los dientes. Nadie sabe qué cayó. [pausa] Elena deja una pregunta, y yo se las paso: antes de poner una trampa, pregúntate qué quieres atrapar.»',
    grabacion: null
  },
  // ── La Caravana de la Sal (nivel 7) ──
  {
    id: 'caravana_trueque', evento: 'La Caravana de la Sal (nivel 7)', opcion: 'A · Preparar comida para el trueque', dias: 10,
    texto: '«Noticias de la Caravana de la Sal, que pasó por la estación y nos dejó un costalito, gracias. Dicen los caravaneros que en la quebrada hay un refugio que ya tiene comida de sobra para cambiar. ¡De sobra, gente! Recomiendan llegar con sal y con paciencia. Y yo agrego: con hambre, que dicen que ahí se come bien.»',
    grabacion: null
  },
  // ── El chatarreo disputado (nivel 2) ──
  {
    id: 'chatarreo_compartir',
    evento: 'El chatarreo disputado (nivel 2)',
    opcion: 'A · Ofrecerle agua y comida primero',
    dias: 12,
    texto: '«Desde el mercado del cruce, una historia que me alegró el café. Hay un chatarrero que anda dando cobre a mitad de precio a quien le ofrezca agua antes de regatear. Dice que alguien se lo enseñó en la quebrada. Así se contagian las cosas buenas: de vaso en vaso.»',
    grabacion: null,
    despues: 'A los 25 días el chatarrero vuelve con clavos y un rollo de alambre.',
    secuela: {
      dias: 25,
      titulo: 'El chatarrero vuelve',
      npc: 'Un chatarrero',
      icono: EMO + 'objetos/emoji_cable_empalme.png',
      texto: 'El chatarrero del cruce se asomó a tu cerca con su carrito. «No me olvido de un vaso de agua», dijo, y te dejó una bolsa de clavos y un rollo de alambre. No quiso nada a cambio.',
      efecto: { clavos: 8, moral: 1 }
    }
  },
  {
    id: 'chatarreo_disputa',
    evento: 'El chatarreo disputado (nivel 2)',
    opcion: 'B · Discutir por la bobina',
    dias: 12,
    texto: '«Aviso de la caravana: en el cruce hubo pleito por chatarra. Gritos, empujones, un carrito volteado. Los comerciantes piden resolver con trueque y no a gritos. Y desde aquí lo firmamos: nadie gana una pelea por cobre. Todos pierden el día.»',
    grabacion: null
  },
  // ── El caminante hambriento (nivel 3) ──
  {
    id: 'caminante_caldo',
    evento: 'El caminante hambriento (nivel 3)',
    opcion: 'A · Dejarle listo un caldo',
    dias: 20,
    texto: '«[cortina] Noticias de Los Sauces, y esta me la guardé para el final porque es de las buenas. Llegó un muchacho que cruzó la quebrada descalzo. Hoy camina con sandalias de tela y enseña a leer a los niños a la sombra del molino. [pausa] Un plato de caldo, gente. A veces eso es todo lo que hace falta para que alguien siga caminando.»',
    grabacion: null,
    despues: 'A los 40 días te manda, con alguien de la caravana, una bolsita de semillas.',
    secuela: {
      dias: 40,
      titulo: 'Un encargo desde Los Sauces',
      npc: 'La caravana',
      icono: EMO + 'objetos/emoji_mochila.png',
      texto: 'Una mujer de la caravana se detuvo en tu puerta: «Te manda esto un muchacho de Los Sauces, el de las sandalias». Era una bolsita de semillas y una nota: «Gracias por el caldo».',
      efecto: { provisiones: 3, moral: 2 }
    }
  },
  {
    id: 'caminante_agua',
    evento: 'El caminante hambriento (nivel 3)',
    opcion: 'B · Sin caldo, solo agua y sombra',
    dias: 20,
    texto: '«Noticias de Los Sauces: un caminante llegó contando que en el camino alguien le dio agua de su propia botella. De la suya, no de la que le sobraba. Hasta en el Yermo hay quien comparte lo poco que tiene. Y eso, aquí, es noticia de primera plana.»',
    grabacion: null
  },
  // ── La lona rasgada (nivel 5, primera visita de los Verdes) ──
  {
    id: 'lona_luz',
    evento: 'La lona rasgada (nivel 5)',
    opcion: 'A · Dejar la luz encendida',
    dias: 10,
    texto: '«Pakari Radio, 104.5. Elena reporta desde Sierra-Uno algo que no nos deja de dar vueltas: varios refugios del valle vieron siluetas que se detienen justo donde empieza la luz. Ahí se paran. Ni un paso más. Nadie ha salido herido. [pausa] Elena pregunta, y yo con ella: ¿y si no vienen por nosotros?»',
    grabacion: null
  },
  {
    id: 'lona_oscuro',
    evento: 'La lona rasgada (nivel 5)',
    opcion: 'B · Sin luz esa noche',
    dias: 10,
    texto: '«Pakari Radio, 104.5. Reporte de Elena: en varios refugios amanecieron tanques abiertos, con cortes como de ramas. Y aquí viene lo raro: solo falta agua. La comida, intacta. [pausa] ¿Qué andan buscando de verdad? Si alguien tiene una idea, la radio escucha.»',
    grabacion: null
  }
];

/** Visitas necesitadas (excedentes): dar mucho trae eco y secuela; dar poco, solo eco;
 *  decir que no, nada (no se castiga: lo que pesa es la comida que se echa a perder). */
const ecosVisitas = VISITAS_NECESITADAS.flatMap(v => [
  {
    id: `visita_${v.id}_mucho`, evento: `${v.quien} (excedentes)`, opcion: 'A · Llenarles el morral',
    dias: v.ecoMucho.dias, texto: v.ecoMucho.texto, grabacion: null,
    despues: v.secuela ? `A los ${v.secuela.dias} días: ${v.secuela.titulo.toLowerCase()}.` : null,
    secuela: v.secuela || null
  },
  {
    id: `visita_${v.id}_poco`, evento: `${v.quien} (excedentes)`, opcion: 'B · Darles algo para el camino',
    dias: v.ecoPoco.dias, texto: v.ecoPoco.texto, grabacion: null
  }
]);

/** El asedio y la red (niveles 9 y 10). */
const ecosFinales = [
  {
    id: 'bebedero_si', evento: 'El bebedero (nivel 9)', opcion: 'A · Dejarles agua afuera de la cerca', dias: 7,
    texto: '«[estática] Mensaje extraño en la red, y se los leo tal cual: un refugio de la quebrada dejó de ser molestado. Dicen que les dejaron agua afuera de la cerca. Y que desde entonces, cerca de la cerca, se oye cantar algo parecido a una canción de cuna. [pausa] Yo no sé ustedes, pero a mí se me enchinó la piel.»',
    grabacion: null,
    despues: 'Termina el asedio: los Verdes ya no fuerzan el muro. La decisión queda guardada para los finales.'
  },
  {
    id: 'vecino_ayuda', evento: 'El refugio del otro lado (nivel 10)', opcion: 'A · Mandarles agua y semillas', dias: 5,
    texto: '«Reporte de la red de refugios: el refugio de la loma ya tiene cisterna nueva y sembró las semillas que le llegaron de la quebrada. Dicen que al primer jitomate le van a poner nombre. Yo propongo uno, pero me lo guardo. Gracias a quien mandó esas semillas. La red se nota cuando alguien la jala.»',
    grabacion: null
  },
  {
    id: 'vecino_red', evento: 'El refugio del otro lado (nivel 10)', opcion: 'B · No alcanzaste a mandar nada', dias: 5,
    texto: '«Reporte de la red de refugios: el refugio de la loma salió adelante con lo que mandaron entre todos. Un poquito de aquí, un poquito de allá, y alcanzó. Eso es una red, gente: nadie carga solo. Nunca más.»',
    grabacion: null
  }
];

export const ECOS_CATALOGO = [
  ...ecosLutier,
  ...ecosSemanales,
  ...ecosFinales,
  ...ecosVisitas
];

export function ecoDelCatalogo(id) {
  return ECOS_CATALOGO.find(e => e.id === id) || null;
}
