/**
 * Módulo de Objetos de Sabiduría Diaria (docs/archivo/diseno/UPROTA_Objetos_Sabiduria_Diaria.md)
 * Gestiona: libros entregados por NPCs, tope de 3 activos y mensajes del día.
 *
 * Reglas (Director, dic 2026):
 * - Son 10 libros. Se desbloquean por historia (inventario), nunca desde el inicio.
 * - El primero es la Biblia de Don Chui (Día 60) y con ella se activan los mensajes diarios.
 * - Máximo 3 equipados; tener solo 1 o 2 también es válido.
 */

import { OBJETOS_SABIDURIA } from '../data/sabiduria_textos.js';

export const MAX_LIBROS_ACTIVOS = 3;

/** Ids heredados de versiones anteriores → id del catálogo. */
const IDS_HEREDADOS = {
  obj_biblia_chui: 'obj_biblia',
  obj_arte_guerra_elena: 'obj_arte_guerra_sun_tzu'
};

export class SabiduriaDiariaEngine {
  static obtenerLibro(objetoId) {
    return Object.values(OBJETOS_SABIDURIA).find(o => o.id === objetoId) || null;
  }

  /** Libros del catálogo que la persona ya recibió en la historia. */
  static librosEnInventario(estado) {
    const inv = estado.objetosSabiduriaInventario || [];
    return Object.values(OBJETOS_SABIDURIA).filter(l => inv.includes(l.id));
  }

  /**
   * Corrige ids viejos y deja equipados solo libros que estén en el inventario,
   * respetando el tope. Muta y devuelve el estado.
   */
  static normalizarEstado(estado) {
    const mapear = (ids) => [...new Set((ids || []).map(id => IDS_HEREDADOS[id] || id))];
    estado.objetosSabiduriaInventario = mapear(estado.objetosSabiduriaInventario);
    const inv = estado.objetosSabiduriaInventario;
    estado.objetosSabiduriaActivos = mapear(estado.objetosSabiduriaActivos)
      .filter(id => inv.includes(id) && this.obtenerLibro(id))
      .slice(0, MAX_LIBROS_ACTIVOS);
    if (!estado.sabiduriaVistaPorLibro || typeof estado.sabiduriaVistaPorLibro !== 'object') {
      estado.sabiduriaVistaPorLibro = {};
    }
    return estado;
  }

  /**
   * Obtiene el mensaje del día para un objeto de sabiduría activo.
   */
  static obtenerMensajeDelDia(objetoId, fecha = new Date()) {
    const obj = this.obtenerLibro(objetoId);
    if (!obj || !obj.mensajes || obj.mensajes.length === 0) return null;

    // Día del año (hora local) como índice para consistencia diaria
    const inicioAnio = new Date(fecha.getFullYear(), 0, 0);
    const diaDelAnio = Math.floor((fecha - inicioAnio) / 86400000);
    const index = diaDelAnio % obj.mensajes.length;

    return {
      objetoId: obj.id,
      nombreObjeto: obj.nombre,
      icono: obj.icono,
      pilar: obj.pilar,
      botonTexto: obj.botonTexto || 'Leído',
      mensaje: obj.mensajes[index]
    };
  }

  /**
   * Valida la activación de un nuevo objeto de sabiduría respetando el tope de 3 libros activos
   * y que el libro ya haya sido entregado en la historia.
   */
  static intentarActivarObjeto(objetosActivos, nuevoObjetoId, inventario = null) {
    if (objetosActivos.includes(nuevoObjetoId)) {
      return { exito: true, objetosActivos };
    }

    if (inventario && !inventario.includes(nuevoObjetoId)) {
      return { exito: false, razon: 'Ese libro todavía no ha llegado a tus manos.' };
    }

    if (objetosActivos.length >= MAX_LIBROS_ACTIVOS) {
      return {
        exito: false,
        razon: `Ya llevas ${MAX_LIBROS_ACTIVOS} libros contigo, Prota. Pocas lecturas bien leídas valen más que muchas a medias. Guarda uno en el estante para equipar este.`
      };
    }

    return {
      exito: true,
      objetosActivos: [...objetosActivos, nuevoObjetoId]
    };
  }
}
