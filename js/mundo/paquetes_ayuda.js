/**
 * Paquetes de ayuda con Don Chui y el vendedor del Enclave (idea del Director, 21 dic 2026;
 * textos en js/data/paquetes_ayuda.js).
 *
 * PAQUETES DE AYUDA
 * - Cuando Don Chui pasa a saludar (como mucho cada DIAS_ENTRE_PAQUETES), el juego revisa
 *   qué sobra de verdad: comida y agua por encima de la reserva que pide el siguiente nivel
 *   (más un margen), y tablas o clavos que ninguna obra activa está pidiendo.
 * - Elige lo que más sobra (hasta dos cosas), arma un paquete pequeño y Don Chui ofrece
 *   llevarlo a una causa que la radio ya anunció. Donar o no es libre.
 * - Nunca deja corto: solo ofrece lo que sobra después de guardar reserva y margen.
 * - Donar sube el ánimo y deja un eco: días después la radio cuenta en qué se usó.
 * - La radio anuncia en el boletín la colecta de la causa que viene (boletin_semanal.js).
 *
 * VENDEDOR DEL ENCLAVE (nivel 7, la Caravana de la Sal)
 * - Cada DIAS_ENTRE_VENDEDOR, si sobra comida, un comerciante compra solo una parte
 *   (hasta VENDEDOR.compraMax raciones) y paga con una pieza o herramienta que te falta
 *   para tus obras. Lo demás que sobre se puede regalar o se echa a perder.
 *
 * Código de Claudia (IA del equipo de SAPIENSIA Clan).
 */

import { DONABLES, CAUSAS, VENDEDOR } from '../data/paquetes_ayuda.js';
import { NIVELES_REFUGIO } from '../data/niveles_refugio.js';
import { ProyectosEngine } from './proyectos_engine.js';
import { ExcedentesEngine } from './excedentes.js';
import { EcosRadioEngine } from './ecos_radio.js';
import { DonesEngine } from './dones_pilares.js';

export const DIA_PRIMER_PAQUETE = 20;
export const NIVEL_PAQUETES = 2;
export const DIAS_ENTRE_PAQUETES = 10;
export const NIVEL_VENDEDOR = 7;
export const DIAS_ENTRE_VENDEDOR = 14;
export const ORDEN_CAUSAS = ['sauces', 'valle_bajo', 'escuelita', 'ochoa'];

const plural = (n, [uno, varios]) => `${n} ${n === 1 ? uno : varios}`;

export class PaquetesAyudaEngine {
  static normalizar(datos) {
    if (!datos.paquetes || typeof datos.paquetes !== 'object') datos.paquetes = {};
    const p = datos.paquetes;
    if (p.ultimo === undefined) p.ultimo = 0;          // día del último ofrecimiento
    if (p.donados === undefined) p.donados = 0;        // cuántos paquetes se donaron
    if (p.colecta === undefined) p.colecta = 0;        // índice de la causa que anuncia la radio
    if (p.ultimoVendedor === undefined) p.ultimoVendedor = 0;
    return p;
  }

  /** Reserva que el refugio guarda siempre: la que pide el siguiente nivel (o el actual). */
  static reserva(datos, recurso) {
    const nivel = datos.nivelRefugio || 0;
    const sig = NIVELES_REFUGIO.find(n => n.nivel === nivel + 1) || NIVELES_REFUGIO.find(n => n.nivel === nivel);
    return sig?.requisitos?.[recurso] || 0;
  }

  /** Material que piden las obras activas (con la destreza del Taller aplicada). */
  static materialPedido(datos, recurso) {
    return ProyectosEngine.recetasActivas(datos)
      .reduce((t, r) => t + (DonesEngine.costoMateriales(datos, r.recursos || {})[recurso] || 0), 0);
  }

  /** Cuánto sobra de verdad de cada recurso donable (0 si nada). */
  static sobrante(datos, recurso) {
    const cfg = DONABLES[recurso];
    const tengo = datos.recursos?.[recurso] || 0;
    const guardar = (recurso === 'tablas' || recurso === 'clavos')
      ? this.materialPedido(datos, recurso)
      : this.reserva(datos, recurso);
    return Math.max(0, tengo - guardar - cfg.margen);
  }

  /** El algoritmo: lo que más sobra (en proporción a su mínimo), hasta dos cosas. */
  static armarPaquete(datos) {
    const items = Object.entries(DONABLES)
      .map(([recurso, cfg]) => ({ recurso, cfg, sobra: this.sobrante(datos, recurso) }))
      .filter(i => i.sobra >= i.cfg.minimo)
      .sort((a, b) => b.sobra / b.cfg.minimo - a.sobra / a.cfg.minimo)
      .slice(0, 2)
      .map(i => ({ recurso: i.recurso, cantidad: Math.min(i.cfg.maximo, i.sobra), unidad: i.cfg.unidad, causa: i.cfg.causa }));
    if (!items.length) return null;
    return { items, causa: items[0].causa };
  }

  /** ¿Don Chui ofrece hoy un paquete? Solo el día en que pasó a saludar. */
  static paqueteDeHoy(datos, hoy) {
    const p = this.normalizar(datos);
    const dia = datos.perfil?.diaSupervivencia || 1;
    if (!datos.donChuiConocido || dia < DIA_PRIMER_PAQUETE || (datos.nivelRefugio || 0) < NIVEL_PAQUETES) return null;
    if (datos.lazos?.ultimoSaludo !== hoy) return null;
    if (p.ultimo && dia - p.ultimo < DIAS_ENTRE_PAQUETES) return null;
    const paquete = this.armarPaquete(datos);
    if (!paquete) return null;
    return { ...paquete, ...CAUSAS[paquete.causa] };
  }

  static describir(items) {
    return items.map(i => plural(i.cantidad, i.unidad)).join(' y ');
  }

  /** Aplica la decisión. Devuelve el texto de lo que pasó. */
  static decidir(datos, paquete, donar) {
    const p = this.normalizar(datos);
    p.ultimo = datos.perfil?.diaSupervivencia || 1;
    if (!donar) return 'Don Chui asiente. «Tú sabes lo que tu refugio necesita. Otro día será.» Y se va silbando.';
    paquete.items.forEach(i => { datos.recursos[i.recurso] = Math.max(0, (datos.recursos[i.recurso] || 0) - i.cantidad); });
    datos.recursos.moral = (datos.recursos.moral || 0) + 1;
    p.donados++;
    // Cada cosa va a su causa, y cada causa deja su eco en la radio
    paquete.items.forEach((i, k) => EcosRadioEngine.registrar(datos, `paquete_${p.donados}_${i.causa}`, CAUSAS[i.causa].eco, 7 + k * 3));
    const a = q => q.replace(/^el /, 'al ').replace(/^(?!al )/, 'a ');
    const destinos = paquete.items.map(i => `${DONABLES[i.recurso].destino} ${a(CAUSAS[i.causa].quien)}`);
    const frase = destinos.join(', y ');
    return `Don Chui carga ${this.describir(paquete.items)} en su carretilla. «${frase.charAt(0).toUpperCase() + frase.slice(1)}. Dios te lo multiplique.» (+1 de ánimo)`;
  }

  /** Causa que anuncia la radio esta semana (va rotando). */
  static colectaDeLaSemana(datos) {
    const p = this.normalizar(datos);
    const id = ORDEN_CAUSAS[p.colecta % ORDEN_CAUSAS.length];
    p.colecta++;
    return CAUSAS[id].colecta;
  }

  // ───────── Vendedor del Enclave ─────────

  /** Comida que el comerciante puede comprar: lo que pasa de la despensa o de la reserva. */
  static comidaVendible(datos) {
    const tengo = datos.recursos?.provisiones || 0;
    const guardar = Math.max(this.reserva(datos, 'provisiones') + DONABLES.provisiones.margen, 0);
    return Math.min(VENDEDOR.compraMax, Math.max(0, tengo - guardar));
  }

  /** ¿Pasa hoy el comerciante? Paga con algo que te falta para tus obras. */
  static vendedorDeHoy(datos) {
    const p = this.normalizar(datos);
    const dia = datos.perfil?.diaSupervivencia || 1;
    if ((datos.nivelRefugio || 0) < NIVEL_VENDEDOR) return null;
    if (p.ultimoVendedor && dia - p.ultimoVendedor < DIAS_ENTRE_VENDEDOR) return null;
    const cantidad = this.comidaVendible(datos);
    const pago = ProyectosEngine.faltantesBuscables(datos)[0];
    if (cantidad < 4 || !pago) return null;
    return { ...VENDEDOR, cantidad, pago, sobraDespues: Math.max(0, (datos.recursos.provisiones || 0) - cantidad - ExcedentesEngine.limite(datos)) };
  }

  static decidirVendedor(datos, trato, acepta) {
    const p = this.normalizar(datos);
    p.ultimoVendedor = datos.perfil?.diaSupervivencia || 1;
    if (!acepta) return '«Como quieras. La caravana vuelve en un par de semanas.» El comerciante desamarra la mula y sigue su camino.';
    datos.recursos.provisiones = Math.max(0, (datos.recursos.provisiones || 0) - trato.cantidad);
    if (trato.pago.tipo === 'herramienta') datos.taller.herramientas[trato.pago.id] = true;
    else datos.taller.piezas[trato.pago.id] = true;
    return `Trato hecho: ${trato.cantidad} raciones por ${trato.pago.nombre}. «Buen negocio para los dos», dice, y te da la mano. Ya está en tu Mesa de trabajo.`;
  }
}
