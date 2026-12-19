/**
 * Utilidades de fecha en HORA LOCAL del dispositivo.
 * Antes se usaba new Date().toISOString() recortado, que da la fecha en UTC:
 * en América el "día nuevo" empezaba por la tarde (p. ej. 18:00 en México).
 */

/**
 * Hora en que empieza el "día de UPROTA". Lo que marcas antes de las 4 AM cuenta para el día
 * que estás viviendo (los noctámbulos no pierden su día a medianoche).
 */
export const HORA_INICIO_DIA = 4;

/** Fecha local en formato YYYY-MM-DD. Sin argumento: el día de UPROTA (empieza a las 4 AM). */
export function fechaLocal(fecha) {
  if (!fecha) fecha = new Date(Date.now() - HORA_INICIO_DIA * 3600000);
  const y = fecha.getFullYear();
  const m = String(fecha.getMonth() + 1).padStart(2, '0');
  const d = String(fecha.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Días de calendario entre dos fechas YYYY-MM-DD (b - a). */
export function diasEntre(a, b) {
  if (!a || !b) return 0;
  const [ya, ma, da] = a.split('-').map(Number);
  const [yb, mb, db] = b.split('-').map(Number);
  const utcA = Date.UTC(ya, ma - 1, da);
  const utcB = Date.UTC(yb, mb - 1, db);
  return Math.round((utcB - utcA) / 86400000);
}
