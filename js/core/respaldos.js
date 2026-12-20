/**
 * Respaldos de la partida (Centro de Ayuda → Respaldo).
 *
 * Por qué existe este módulo: cada punto de restauración guardaba la partida
 * COMPLETA, incluida la lista de puntos anteriores. Así, cada punto contenía a
 * todos los anteriores, y el tamaño crecía al doble con cada uno (en un año,
 * decenas de MB dentro del celular). Desde la v3.11.1 un punto guarda la
 * partida sin la lista de puntos, y la copia manual descargada tampoco la lleva.
 */

/** La partida en texto JSON, sin los puntos de restauración internos. */
export function partidaSinRespaldos(datos, espacios = 0) {
  const { respaldosAutomaticos, ...resto } = datos || {};
  return JSON.stringify(resto, null, espacios);
}

/**
 * Migración: aplana los puntos viejos que traían dentro otros puntos.
 * Si un punto no se puede leer, se deja como estaba.
 */
export function aplanarRespaldos(datos) {
  (datos.respaldosAutomaticos || []).forEach(snap => {
    if (!snap || typeof snap.datosJSON !== 'string') return;
    if (!snap.datosJSON.includes('"respaldosAutomaticos"')) return;
    try {
      snap.datosJSON = partidaSinRespaldos(JSON.parse(snap.datosJSON));
    } catch (e) { /* punto dañado: no se toca */ }
  });
}
