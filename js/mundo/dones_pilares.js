/**
 * Dones de los pilares: lo que te dan tus sendas en el Yermo.
 *
 * Por qué existe (decisiones del Director, 19 dic 2026):
 * - Las sendas regalaban una tabla cada una, y eso no es verosímil ("cuando leo un
 *   libro no me aparece una tabla de la nada"). Ahora los materiales, el agua y la
 *   comida salen de las salidas, y cada pilar da algo que de verdad te da cuidarte.
 * - "Si una persona quiere tener sendas más que todo deportivas, su personaje tiene
 *   que poder cargar más cosas… Si tiene un equilibrio, va a tener el empujón, pero
 *   más pequeño. Si está más direccionado a algo, va a tener mayor beneficio en ese
 *   pilar." Por eso cada don tiene una FUERZA según el peso de su pilar en la Torta.
 *
 *   Cuerpo   → FUERZA:   cargas más, te hieres menos y con mucha fuerza llegas más lejos.
 *   Mente    → INGENIO:  detectas lo valioso: más piezas y más botín raro.
 *   Espíritu → ÁNIMO:    aguantas la carencia (comes menos, el hambre no te tumba)
 *                        y la suerte te ayuda en los eventos.
 *   Taller   → DESTREZA: construyes con menos material.
 *
 * Reglas:
 * - ENCENDIDO: las sendas del pilar se cumplieron DIAS_PARA_DON de los últimos 7 días.
 * - FUERZA del don = peso del pilar en tu Torta × 4 (25% = 1, en equilibrio; 50% = 2;
 *   75% = 3, el máximo). Pesan las sendas y los libros equipados de ese pilar.
 * - TORTA DORADA (los cuatro pilares entre 20% y 30%): premio "Armonía", +0,5 de
 *   fuerza a los cuatro dones encendidos. Especializarse da mucho en una cosa;
 *   equilibrarse da un poco de todo y un premio que nadie especializado tiene.
 * - Sin castigo: un don apagado deja todo igual que siempre.
 */

import { fechaLocal } from '../core/fecha.js';
import { PilaresEngine } from '../core/pilares_engine.js';
import { evaluarSendaTorta } from '../core/sendas_engine.js';
import { OBJETOS_SABIDURIA } from '../data/sabiduria_textos.js';

export const DIAS_PARA_DON = 3;
export const FUERZA_MAX = 3;
export const BONO_ARMONIA = 0.5;
export const PILARES = ['cuerpo', 'mente', 'espiritu', 'taller'];

export const DONES = {
  cuerpo:   { id: 'fuerza',   nombre: 'Fuerza',   icono: '💪', efecto: f => `Cargas ${kgExtra(f)} kg más y te hieres menos.${f >= 2 ? ' Llegas más lejos: un hallazgo más en las ruinas.' : ''}` },
  mente:    { id: 'ingenio',  nombre: 'Ingenio',  icono: '💡', efecto: f => `Detectas lo valioso: piezas más rápido y más botín raro.${f >= 1.5 ? ' Reconoces una pieza más por salida.' : ''}` },
  espiritu: { id: 'animo',    nombre: 'Ánimo',    icono: '🕊️', efecto: f => `Comes menos (una ración menos cada ${cadaCuantos(f)} días) y el hambre no te tumba. Más suerte en los eventos.` },
  taller:   { id: 'destreza', nombre: 'Destreza', icono: '🛠️', efecto: f => `Construyes con un ${Math.round(ahorro(f) * 100)}% menos de material.` }
};

// Cómo crece cada efecto con la fuerza del don (f entre 0 y 3,5)
const kgExtra = f => Math.round(2 * f);                     // 1 → 2 kg, 2 → 4 kg, 3 → 6 kg
const cadaCuantos = f => (f >= 2 ? 2 : 3);                  // ración ahorrada
const ahorro = f => Math.min(0.45, 0.15 * f);               // 1 → 15%, 2 → 30%, 3 → 45%
const suerte = f => Math.min(0.5, 0.15 * f);                // evento mal llevado que sale bien
const probIngenio = f => Math.min(0.35, 0.1 * f);           // más probabilidad de hallar piezas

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

  static encendido(datos, pilar) {
    return this.diasDelPilar(datos, pilar) >= DIAS_PARA_DON;
  }

  /**
   * La Torta, calculada igual que en el Tablón (estado.infoPilares): sendas sostenidas
   * y libros equipados. Las reliquias están en pausa y no suman.
   */
  static torta(datos) {
    const hoy = fechaLocal();
    const sendas = (datos.sendas || []).filter(s => evaluarSendaTorta(s, hoy).suma);
    const libros = (datos.objetosSabiduriaActivos || []).map(id => {
      const o = Object.values(OBJETOS_SABIDURIA).find(x => x.id === id);
      return { id, pilar: o ? o.pilar : 'espiritu' };
    });
    return PilaresEngine.calcularEquilibrio(sendas, libros);
  }

  /**
   * Peso de cada pilar (0 a 1). Mientras la Torta no tiene puntos (los primeros días de
   * gracia), se usa el reparto de las sendas que la persona eligió.
   */
  static pesos(datos, torta = this.torta(datos)) {
    if (torta.totalPuntos > 0) {
      return Object.fromEntries(PILARES.map(p => [p, (torta.porcentajes[p] || 0) / 100]));
    }
    const sendas = datos.sendas || [];
    const total = sendas.length || 1;
    return Object.fromEntries(PILARES.map(p => [p, sendas.filter(s => s.pilar === p).length / total]));
  }

  /** Fuerza del don de un pilar: 0 si está apagado. */
  static fuerza(datos, pilar, torta = this.torta(datos)) {
    if (!this.encendido(datos, pilar)) return 0;
    const base = Math.min(FUERZA_MAX, Math.max(0.5, this.pesos(datos, torta)[pilar] * 4));
    return base + (torta.esDorado ? BONO_ARMONIA : 0);
  }

  /** Para la tarjeta del Refugio: los cuatro dones con su estado y su fuerza. */
  static resumen(datos) {
    const torta = this.torta(datos);
    const pesos = this.pesos(datos, torta);
    return {
      armonia: !!torta.esDorado,
      dones: PILARES.map(pilar => {
        const d = DONES[pilar];
        const f = this.fuerza(datos, pilar, torta);
        const fVista = f || Math.min(FUERZA_MAX, Math.max(0.5, pesos[pilar] * 4));
        return {
          pilar, id: d.id, nombre: d.nombre, icono: d.icono,
          efecto: d.efecto(fVista),
          dias: this.diasDelPilar(datos, pilar),
          activo: f > 0,
          fuerza: f,
          peso: Math.round(pesos[pilar] * 100)
        };
      })
    };
  }

  // ───── Efectos (los usan misiones, sustento, proyectos y eventos) ─────

  /** Kilos que puedes cargar: la bolsa más la fuerza del Cuerpo. */
  static capacidadCarga(datos) {
    const base = datos.bolsa?.capacidadKg || 8;
    return base + kgExtra(this.fuerza(datos, 'cuerpo'));
  }

  /** Opciones para resolver una misión (ver MisionesEngine.resolverMision). */
  static opcionesMision(datos) {
    const torta = this.torta(datos);
    const fCuerpo = this.fuerza(datos, 'cuerpo', torta);
    const fMente = this.fuerza(datos, 'mente', torta);
    const nivel = torta.nivelEquilibrio;
    return {
      capacidadKg: (datos.bolsa?.capacidadKg || 8) + kgExtra(fCuerpo),
      tieneHacha: !!datos.taller?.herramientas?.her_hacha,
      // Fuerza: menos heridas; "Paso Firme" (Torta alineada) quita un 20% más
      menosHeridas: Math.min(0.6, 0.15 * fCuerpo) + ((nivel === 'alineado' || nivel === 'perfecto') ? 0.2 : 0),
      hallazgoExtra: fCuerpo >= 2,
      // Ingenio: el botín raro aparece más (como la Torta Dorada, pero en menor medida)
      ingenio: fMente
    };
  }

  /** Ingenio para buscar piezas: { probExtra, piezaExtra }. */
  static ingenioPiezas(datos) {
    const f = this.fuerza(datos, 'mente');
    return { probExtra: probIngenio(f), piezaExtra: f >= 1.5 ? 1 : 0 };
  }

  static tieneIngenio(datos) { return this.fuerza(datos, 'mente') > 0; }

  /** Raciones que se ahorran por el ánimo (lleva la cuenta en datos.sustento). */
  static racionesAhorradas(datos, dias) {
    const f = this.fuerza(datos, 'espiritu');
    if (!f) return 0;
    datos.sustento = datos.sustento || {};
    const cada = cadaCuantos(f);
    const cuenta = (datos.sustento.diasAnimo || 0) + dias;
    datos.sustento.diasAnimo = cuenta % cada;
    return Math.floor(cuenta / cada);
  }

  /** Con el ánimo encendido, el hambre no baja la moral. */
  static aguantaHambre(datos) { return this.fuerza(datos, 'espiritu') > 0; }

  /**
   * Suerte en un evento que te agarró sin preparar: probabilidad de que salga bien
   * igual. Ánimo del Espíritu, más "Alerta Perimetral" (Torta aproximada o mejor)
   * en las adversidades.
   */
  static suerteEvento(datos, ev) {
    const torta = this.torta(datos);
    const alerta = ev?.tipo === 'adversidad' && ['aproximado', 'alineado', 'perfecto'].includes(torta.nivelEquilibrio) ? 0.15 : 0;
    return Math.min(0.6, suerte(this.fuerza(datos, 'espiritu', torta)) + alerta);
  }

  /** Costo real de una obra en materiales, con la destreza del Taller. */
  static costoMateriales(datos, recursos = {}) {
    const f = this.fuerza(datos, 'taller');
    if (!f) return { ...recursos };
    const res = {};
    Object.entries(recursos).forEach(([k, n]) => {
      res[k] = ['tablas', 'clavos', 'lena'].includes(k) ? Math.max(1, Math.ceil(n * (1 - ahorro(f)))) : n;
    });
    return res;
  }
}
