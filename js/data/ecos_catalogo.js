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
 * - despues:   (opcional) qué más cambia en la historia por esa decisión.
 *
 * Para sumar un evento nuevo: agregar sus opciones aquí y, al decidir, llamar a
 * EcosRadioEngine.registrarDelCatalogo(datos, id).
 */

import { DIALOGOS_LUTIER } from './dialogos_lutier.js';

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

export const ECOS_CATALOGO = [
  ...ecosLutier
  // Próximos: donar excedentes, el caminante hambriento, el chatarrero…
];

export function ecoDelCatalogo(id) {
  return ECOS_CATALOGO.find(e => e.id === id) || null;
}
