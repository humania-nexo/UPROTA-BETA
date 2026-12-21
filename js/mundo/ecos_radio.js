/**
 * Ecos de Radio (Director, dic 2026): lo que la persona decide en el Yermo se oye días
 * después en la Radio 104.5, sin decir nunca que fue ella. «Un maestro lutier llevó música
 * a muchos lugares gracias a una donación…». Así se aprende que las decisiones dejan huella.
 *
 * - registrar(): guarda un eco con el día en que debería sonar.
 * - procesar(): al pasar los días, los ecos maduros suenan, pero solo si ya hay radio
 *   (día 180). Si aún no hay, esperan y suenan el día en que la radio despierta.
 * Los ecos emitidos quedan en el archivo de la radio y llegan como aviso al abrir la app.
 */

import { ecoDelCatalogo } from '../data/ecos_catalogo.js';

export class EcosRadioEngine {
  static normalizar(datos) {
    if (!datos.ecosRadio || typeof datos.ecosRadio !== 'object') datos.ecosRadio = {};
    const e = datos.ecosRadio;
    if (!Array.isArray(e.pendientes)) e.pendientes = [];
    if (!Array.isArray(e.emitidos)) e.emitidos = [];
    if (!Array.isArray(e.secuelas)) e.secuelas = [];
    return e;
  }

  static hayRadio(datos) {
    return (datos.comunicacion?.fase || 0) >= 1;
  }

  /** id único por decisión: no se registra dos veces el mismo eco. */
  static registrar(datos, id, texto, diaDesfase = 15) {
    const e = this.normalizar(datos);
    if (e.pendientes.some(x => x.id === id) || e.emitidos.some(x => x.id === id)) return;
    const dia = datos.perfil?.diaSupervivencia || 1;
    e.pendientes.push({ id, texto, diaEmision: dia + Math.max(1, diaDesfase) });
  }

  /** Registra un eco usando su partitura del catálogo (js/data/ecos_catalogo.js). */
  static registrarDelCatalogo(datos, id) {
    const eco = ecoDelCatalogo(id);
    if (!eco) return;
    this.registrar(datos, id, eco.texto, eco.dias);
    // La secuela (alguien que vuelve) llega haya radio o no
    if (eco.secuela) {
      const e = this.normalizar(datos);
      if (!e.secuelas.some(x => x.id === id)) {
        const dia = datos.perfil?.diaSupervivencia || 1;
        e.secuelas.push({ id, dia: dia + Math.max(1, eco.secuela.dias) });
      }
    }
  }

  /** Secuelas maduras: devuelve [{ secuela, id }] y las quita de la lista. Quien las
   *  aplica (EventosSemanalesEngine.procesarSecuelas) suma su efecto a los recursos. */
  static tomarSecuelas(datos) {
    const e = this.normalizar(datos);
    const dia = datos.perfil?.diaSupervivencia || 1;
    const maduras = e.secuelas.filter(x => x.dia <= dia);
    e.secuelas = e.secuelas.filter(x => x.dia > dia);
    return maduras.map(x => ({ id: x.id, secuela: ecoDelCatalogo(x.id)?.secuela })).filter(x => x.secuela);
  }

  /** Devuelve los avisos de los ecos que suenan hoy (para la cola de eventos). */
  static procesar(datos) {
    const e = this.normalizar(datos);
    if (!this.hayRadio(datos)) return [];
    const dia = datos.perfil?.diaSupervivencia || 1;
    // Un eco por día como mucho: los que esperaban la radio suenan uno tras otro
    const maduros = e.pendientes.filter(x => x.diaEmision <= dia)
      .sort((a, b) => a.diaEmision - b.diaEmision).slice(0, 1);
    if (!maduros.length) return [];
    e.pendientes = e.pendientes.filter(x => !maduros.includes(x));
    return maduros.map(x => {
      e.emitidos.push({ id: x.id, texto: x.texto, dia });
      return {
        id: 'eco_' + x.id,
        titulo: 'Se escucha en Pakari Radio',
        npc: 'Pakari Radio 104.5',
        icono: 'assets/sprites/npcs/npc_elena_radio_idle.png',
        desc: x.texto
      };
    });
  }
}
