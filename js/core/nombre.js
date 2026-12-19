/**
 * Nombres que da la persona: el suyo, el del cachorro y los de sus dos personas especiales.
 * Idea del Director (19 dic 2026): «Si alguien pone María, y en el juego Don Chui le dice:
 * hola María, ¿cómo te sientes hoy? Tal vez es lo que quería escuchar».
 * Todo nombre escrito por la persona pasa por limpiarNombre() y se muestra con escaparHtml().
 */

export const LARGO_MAX_NOMBRE = 24;

/** Quita espacios de más y recorta. */
export function limpiarNombre(texto) {
  return String(texto || '').replace(/\s+/g, ' ').trim().slice(0, LARGO_MAX_NOMBRE);
}

/** Para pintar texto de la persona dentro de HTML sin riesgo. */
export function escaparHtml(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** El nombre de la persona, o '' si no dio uno (nunca se le saluda con "Prota"). */
export function nombrePersona(datos) {
  const n = datos?.perfil?.nombre;
  if (!n || n === 'Prota') return '';
  return datos.perfil.nombreElegido === false ? '' : n;
}

/** ", María" para cerrar una frase, o '' si no hay nombre. Ya escapado. */
export function vocativo(datos) {
  const n = nombrePersona(datos);
  return n ? ', ' + escaparHtml(n) : '';
}
