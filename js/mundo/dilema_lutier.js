/**
 * El dilema del Lutier (día 150; datos en js/data/dialogos_lutier.js).
 * Llega con su visita; la persona elige entre la patrulla, el trabajo compensatorio
 * o el perdón con donación. Cada opción deja su eco en la radio (ecos_radio.js).
 * Si lo perdona, el Lutier vuelve con su orquesta 55 días después y se queda:
 * +1 de ánimo cada 3 días mientras viva en el refugio.
 */

import { DIALOGOS_LUTIER } from '../data/dialogos_lutier.js';
import { EcosRadioEngine } from './ecos_radio.js';

const RECURSO_ITEM = { item_clavos: 'clavos', item_tablas: 'tablas' };

export class DilemaLutierEngine {
  static normalizar(datos) {
    if (!datos.lutier || typeof datos.lutier !== 'object') datos.lutier = {};
    return datos.lutier;
  }

  static pendiente(datos) {
    const l = this.normalizar(datos);
    return (datos.npcsConocidos || []).includes('lutier_anciano') && !l.decision;
  }

  static opciones() {
    return DIALOGOS_LUTIER.opciones;
  }

  /** Aplica la opción elegida y devuelve el texto de resolución. */
  static decidir(datos, idOpcion) {
    const op = DIALOGOS_LUTIER.opciones.find(o => o.id === idOpcion);
    if (!op) return null;
    const l = this.normalizar(datos);
    if (l.decision) return null;
    const r = datos.recursos;
    const dia = datos.perfil?.diaSupervivencia || 1;
    l.decision = op.id;
    l.diaDecision = dia;

    // Costo (lo que regalas; si no tienes tanto, das lo que tienes)
    (op.coste?.items || []).forEach(it => {
      const k = RECURSO_ITEM[it.id];
      if (k) r[k] = Math.max(0, (r[k] || 0) - it.cantidad);
    });
    // Recompensa inmediata
    (op.recompensaInmediata?.items || []).forEach(it => {
      const k = RECURSO_ITEM[it.id];
      if (k) r[k] = (r[k] || 0) + it.cantidad;
    });
    const moral = (op.recompensaInmediata?.moral || 0) + (op.recompensaInmediata?.espiritu || 0);
    if (moral) r.moral = Math.max(0, (r.moral || 0) + moral);

    // El Tao Te Ching llega con el Lutier pase lo que pase (guion del año 1)
    let tao = '';
    const inv = datos.objetosSabiduriaInventario || (datos.objetosSabiduriaInventario = []);
    if (!inv.includes('obj_tao_te_ching')) {
      inv.push('obj_tao_te_ching');
      tao = op.id === 'opcion_a_rigor'
        ? ' Cuando se lo llevan, ves en el suelo un librito que se le cayó del chaleco. En la primera página dice: «Lo más blando del mundo vence a lo más duro.» Es el Tao Te Ching.'
        : ' Antes de irse saca de su morral un librito gastado: «Lo más blando del mundo vence a lo más duro. El agua no pelea, y aun así gasta la piedra.» Es el Tao Te Ching.';
      tao += ' 📖 Ya está en tu inventario de sabiduría.';
    }

    if (op.ecoRadio) EcosRadioEngine.registrarDelCatalogo(datos, 'lutier_' + op.id);
    if (op.regresoOrquesta) l.diaRegreso = dia + (op.diaRegresoOrquesta || 55);
    return op.textoResolucion + tao;
  }

  /** Al pasar los días: regreso de la orquesta y su ánimo cada 3 días. Devuelve eventos. */
  static procesar(datos) {
    const l = this.normalizar(datos);
    const dia = datos.perfil?.diaSupervivencia || 1;
    const eventos = [];
    if (l.diaRegreso && !l.habita && dia >= l.diaRegreso) {
      l.habita = true;
      l.ultimoAnimo = dia;
      const op = DIALOGOS_LUTIER.opciones.find(o => o.id === l.decision);
      const ret = op?.eventoRetorno;
      eventos.push({
        id: 'evento_lutier_concierto',
        titulo: ret?.titulo || 'El Concierto',
        npc: 'El Lutier Anciano',
        icono: 'assets/sprites/npcs/npc_lutier_anciano_idle.png',
        desc: (ret?.descripcion || '') + ' El Lutier se queda a vivir en tu refugio: +1 de ánimo cada 3 días.'
      });
    }
    if (l.habita && dia - (l.ultimoAnimo || dia) >= 3) {
      const veces = Math.floor((dia - l.ultimoAnimo) / 3);
      datos.recursos.moral = (datos.recursos.moral || 0) + veces;
      l.ultimoAnimo += veces * 3;
    }
    return eventos;
  }
}
