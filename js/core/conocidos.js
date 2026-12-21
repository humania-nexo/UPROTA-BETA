/**
 * ¿Ya conoce la persona a este personaje? (Director, dic 2026: «no sirve que hables de
 * Don Chui si todavía no se ha conocido a Don Chui»; nombrar antes a alguien es un spoiler).
 * Los textos que citan a un personaje deben preguntar aquí primero.
 */

export function conoceA(datos, npc) {
  if (!datos) return false;
  switch (npc) {
    case 'Don Chui': return !!datos.donChuiConocido;
    case 'Doña Concha': return (datos.npcsConocidos || []).includes('dona_concha');
    case 'Lutier': return (datos.npcsConocidos || []).includes('lutier_anciano');
    case 'Elena': return (datos.comunicacion?.fase || 0) >= 1;
    default: return true; // los demás solo aparecen en eventos de su propio momento
  }
}
