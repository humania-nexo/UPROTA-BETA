/**
 * Dones de los pilares: lo que te dan tus sendas en el Yermo.
 *
 * Por qué existe (decisión del Director, 19 dic 2026): las sendas regalaban una
 * tabla cada una, y eso no es verosímil ("cuando leo un libro no me aparece una
 * tabla de la nada"). Ahora los materiales, el agua y la comida salen de las
 * salidas, y cada pilar da algo que de verdad te da cuidarte en la vida real:
 *   Cuerpo   → FUERZA:   cargas más en cada salida.
 *   Mente    → INGENIO:  reconoces mejor lo que buscas y encuentras las piezas antes.
 *   Espíritu → ÁNIMO:    con calma comes menos (el estrés da hambre).
 *   Taller   → DESTREZA: construyes con menos material.
 * Un don está activo si las sendas de su pilar se marcaron al menos DIAS_PARA_DON
 * de los últimos 7 días. No hay castigo: sin don, todo funciona igual que siempre.
 */

import { fechaLocal } from '../core/fecha.js';

export const DIAS_PARA_DON = 3;
export const FUERZA_KG_EXTRA = 4;          // kilos más que puedes cargar
export const ANIMO_CADA_CUANTOS_DIAS = 3;  // con ánimo, cada 3 días te saltas una ración
export const DESTREZA_AHORRO = 0.25;       // 25% menos tablas, clavos y leña en las obras

export const DONES = {
  cuerpo:   { id: 'fuerza',   nombre: 'Fuerza',   icono: '💪', efecto: `Cargas ${FUERZA_KG_EXTRA} kg más en cada salida.` },
  mente:    { id: 'ingenio',  nombre: 'Ingenio',  icono: '💡', efecto: 'Encuentras más rápido las piezas que buscas.' },
  espiritu: { id: 'animo',    nombre: 'Ánimo',    icono: '🕊️', efecto: 'Con calma comes menos: una ración menos cada 3 días.' },
  taller:   { id: 'destreza', nombre: 'Destreza', icono: '🛠️', efecto: 'Construyes con un 25% menos de material.' }
};

/** Las últimas 7 fechas del juego, de hoy hacia atrás. */
function ultimos7() {
  const hoy = new Date(fechaLocal() + 'T12:00:00');
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(hoy); d.setDate(d.getDate() - i);
    return fechaLocal(d);
  });
}

export class DonesEngine {
  /** Días (de los últimos 7) en que se marcó al menos una senda de ese pilar. */
  static diasDelPilar(datos, pilar) {
    const fechas = ultimos7();
    const sendas = (datos.sendas || []).filter(s => s.pilar === pilar);
    return fechas.filter(f => sendas.some(s => s.historial?.[f])).length;
  }

  static activo(datos, pilar) {
    return this.diasDelPilar(datos, pilar) >= DIAS_PARA_DON;
  }

  /** Para la tarjeta del Refugio: los cuatro dones con su estado. */
  static resumen(datos) {
    return Object.entries(DONES).map(([pilar, d]) => ({
      pilar, ...d, dias: this.diasDelPilar(datos, pilar), activo: this.activo(datos, pilar)
    }));
  }

  // ───── Efectos ─────
  static capacidadCarga(datos) {
    const base = datos.bolsa?.capacidadKg || 8;
    return this.activo(datos, 'cuerpo') ? base + FUERZA_KG_EXTRA : base;
  }

  static tieneIngenio(datos) { return this.activo(datos, 'mente'); }

  /** Raciones que se ahorran hoy por el ánimo (lleva la cuenta en datos.sustento). */
  static racionesAhorradas(datos, dias) {
    if (!this.activo(datos, 'espiritu')) return 0;
    datos.sustento = datos.sustento || {};
    const cuenta = (datos.sustento.diasAnimo || 0) + dias;
    const ahorro = Math.floor(cuenta / ANIMO_CADA_CUANTOS_DIAS);
    datos.sustento.diasAnimo = cuenta % ANIMO_CADA_CUANTOS_DIAS;
    return ahorro;
  }

  /** Costo real de una obra en materiales, con la destreza del Taller. */
  static costoMateriales(datos, recursos = {}) {
    if (!this.activo(datos, 'taller')) return { ...recursos };
    const res = {};
    Object.entries(recursos).forEach(([k, n]) => {
      res[k] = ['tablas', 'clavos', 'lena'].includes(k) ? Math.max(1, Math.ceil(n * (1 - DESTREZA_AHORRO))) : n;
    });
    return res;
  }
}
