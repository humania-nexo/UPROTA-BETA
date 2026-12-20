/**
 * Ilustraciones 128x96 de los eventos (idea del Director, dic 2026: «no es lo mismo
 * hablar de saqueadores que mostrar un pixel art»). Dibujadas por Claudia (IA del
 * equipo de SAPIENSIA Clan) con tools/graficos/ilustraciones_eventos.py.
 * Se agregan por tandas: un evento sin ilustración se muestra como antes.
 */
export const ILUSTRACIONES_EVENTOS = new Set([
  'rincon_royido', 'ev_gotera', 'ev_zorro', 'ev_noche_fria',
  'ev_chatarreo', 'ev_humedad', 'ev_huellas_raices', 'ev_lluvia_generosa'
]);

/** Ruta de la ilustración de un evento (también de su aviso: 'aviso_<id>'), o null. */
export function ilustracionEvento(id) {
  const base = String(id || '').replace(/^aviso_/, '');
  return ILUSTRACIONES_EVENTOS.has(base) ? `assets/sprites/eventos/${base}.png` : null;
}
