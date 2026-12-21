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
    if (eco) this.registrar(datos, id, eco.texto, eco.dias);
  }

  /** Devuelve los avisos de los ecos que suenan hoy (para la cola de eventos). */
  static procesar(datos) {
    const e = this.normalizar(datos);
    if (!this.hayRadio(datos)) return [];
    const dia = datos.perfil?.diaSupervivencia || 1;
    const maduros = e.pendientes.filter(x => x.diaEmision <= dia);
    if (!maduros.length) return [];
    e.pendientes = e.pendientes.filter(x => x.diaEmision > dia);
    return maduros.map(x => {
      e.emitidos.push({ id: x.id, texto: x.texto, dia });
      return {
        id: 'eco_' + x.id,
        titulo: 'Se escucha en la Radio 104.5',
        npc: 'Radio 104.5 MHz',
        icono: 'assets/sprites/npcs/npc_elena_radio_idle.png',
        desc: x.texto
      };
    });
  }
}
