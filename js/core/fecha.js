/**
 * Utilidades de fecha en HORA LOCAL del dispositivo.
 * Antes se usaba new Date().toISOString() recortado, que da la fecha en UTC:
 * en América el "día nuevo" empezaba por la tarde (p. ej. 18:00 en México).
 */

/** Fecha local en formato YYYY-MM-DD. */
export function fechaLocal(fecha = new Date()) {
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
