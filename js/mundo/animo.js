/**
 * Ánimo del refugio (recurso "moral").
 *
 * Por qué existe (idea del Director, 19 dic 2026): las sendas regalaban 1 tabla
 * cada una, y eso no es verosímil: nadie junta tablas sin salir a buscarlas.
 * Ahora las tablas salen de ir al bosque, y las sendas dan ÁNIMO: cuidarte en la
 * vida real te da fuerza para salir al Yermo, y con buen ánimo cada salida rinde más.
 * - Cada senda marcada suma 1 de ánimo (desmarcarla lo quita).
 * - Cada noche el ánimo baja un poco (DESCANSO_NOCTURNO): hay que sostenerlo.
 * - Nunca pasa de ANIMO_MAX ni baja de 0. El ánimo bajo NO castiga: solo no hay bono.
 */

export const ANIMO_MAX = 20;
export const DESCANSO_NOCTURNO = 3;
/** Desde cuánto ánimo la salida rinde más, y cuánto. */
export const UMBRALES_ANIMO = [
  { desde: 18, bono: 2, frase: 'Con el ánimo en alto rendiste de sobra' },
  { desde: 10, bono: 1, frase: 'Con buen ánimo rendiste un poco más' }
];

export class AnimoEngine {
  static valor(datos) { return datos.recursos?.moral || 0; }

  static sumar(datos, n) {
    datos.recursos.moral = Math.max(0, Math.min(ANIMO_MAX, this.valor(datos) + n));
  }

  /** Al pasar la noche (una sola vez aunque hayan pasado varios días). */
  static descansar(datos) { this.sumar(datos, -DESCANSO_NOCTURNO); }

  static nivel(datos) {
    return UMBRALES_ANIMO.find(u => this.valor(datos) >= u.desde) || null;
  }

  /**
   * Bono a una misión ya resuelta, según el ánimo con que salió.
   * Bosque: más tablas. Casas: más comida. Riachuelo: sin bono (el agua no se acaba).
   */
  static aplicarBono(datos, informe, animoAlSalir) {
    const u = UMBRALES_ANIMO.find(x => animoAlSalir >= x.desde);
    if (!u || !informe?.recursosGanados) return;
    const g = informe.recursosGanados;
    let que = '';
    if (informe.nombreDestino === 'Bosquecito tras el cerro') { g.tablas = (g.tablas || 0) + u.bono; que = `+${u.bono} ${u.bono === 1 ? 'tabla' : 'tablas'}`; }
    else if (informe.tipo === 'tipo_a') { g.provisiones = (g.provisiones || 0) + u.bono; que = `+${u.bono} ${u.bono === 1 ? 'provisión' : 'provisiones'}`; }
    if (que) informe.logNarrativo = [...(informe.logNarrativo || []), `💪 ${u.frase}: ${que}.`];
  }
}
