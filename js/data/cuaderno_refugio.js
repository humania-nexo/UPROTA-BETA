/**
 * Cuaderno del refugio: catálogo de lo que la persona puede conseguir en el año 1.
 * Idea del Director (dic 2026): «como la Pokédex», que se vaya llenando con lo que
 * consigues con tu esfuerzo (nunca pagando) y que cada cosa abra algo del juego.
 *
 * Cada entrada tiene:
 *  - id, seccion, nombre, img (sprite de Pix o de Claudia)
 *  - pista: qué ve la persona mientras no lo tiene (la silueta con «???»)
 *  - abre: qué te da en el juego cuando ya es tuyo
 *  - tiene(datos): true cuando ya se consiguió
 * Las herramientas, obras y libros se arman desde sus propios catálogos para no
 * duplicar datos (ver js/mundo/cuaderno_refugio.js).
 */

export const SECCIONES_CUADERNO = [
  { id: 'equipo', titulo: '🎒 Equipo de carga' },
  { id: 'herramientas', titulo: '🧰 Herramientas' },
  { id: 'obras', titulo: '🏗️ Obras del refugio' },
  { id: 'compania', titulo: '📻 Compañía' },
  { id: 'libros', titulo: '📚 Libros de sabiduría' }
];

const kg = n => d => (d.bolsa?.capacidadKg || 0) >= n;

/** Formas de cargar: cada una llega con la historia y te deja traer más de cada salida. */
export const ENTRADAS_EQUIPO = [
  { id: 'eq_bolsa', nombre: 'Bolsa ecológica rota', img: 'assets/sprites/ui/ui_bolsa_08kg_rota.png',
    pista: 'Con lo que empezaste.', abre: 'Cargas hasta 8 kg por salida.', tiene: kg(8) },
  { id: 'eq_bolso', nombre: 'Bolso reforzado', img: 'assets/sprites/ui/ui_bolso_12kg_reforzado.png',
    pista: 'Alguien que sabe coser podría ayudarte.', abre: 'Cargas hasta 12 kg.', tiene: kg(12) },
  { id: 'eq_mochila', nombre: 'Mochila costal', img: 'assets/sprites/ui/ui_mochila_18kg_costal.png',
    pista: 'Unas correas de auto, un costal y paciencia.', abre: 'Cargas hasta 18 kg.', tiene: kg(18) },
  { id: 'eq_bici', nombre: 'Bicicleta de acero', img: 'assets/sprites/ui/item_bici_expedicion.png',
    pista: 'Dos ruedas que te llevarían más lejos.', abre: 'Cargas hasta 35 kg y llegas más lejos.', tiene: kg(35) },
  { id: 'eq_remolque', nombre: 'Bicicleta con remolque', img: 'assets/sprites/ui/ui_transporte_bici_trailer_combo.png',
    pista: 'Si la bici tuviera un carrito…', abre: 'Cargas hasta 85 kg para las obras pesadas.', tiene: kg(85) }
];

/** Lo que te acompaña: la radio (con la Calma) y el cachorro. */
export const ENTRADAS_COMPANIA = [
  { id: 'co_radio', nombre: 'Radio de onda corta 104.5', img: 'assets/sprites/emojis/objetos/emoji_radio_portatil.png',
    pista: 'Entre la estática, algún día, una voz.',
    abre: 'Abre la Radio y el botón 🔊 Calma: paisajes de sonido para meditar, leer o dormir.',
    tiene: d => (d.comunicacion?.fase || 0) >= 1 },
  { id: 'co_cachorro', nombre: 'Tu compañero', img: 'assets/sprites/emojis/habitos/emoji_perro.png',
    pista: 'Algo se queja cerca del riachuelo…',
    abre: 'Te recibe cada día y te avisa cuando algo ronda el refugio.',
    tiene: d => !!d.lazos?.companero?.nombre,
    nombreDe: d => d.lazos?.companero?.nombre ? `${d.lazos.companero.nombre}, tu compañero` : null }
];
