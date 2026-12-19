/**
 * Motor de Sendas y Cimientos (Documento A - Secciones 3, 3.1, 4)
 * Gobierna: Asignación de 1 pilar absoluto, Piso 1-1-1-8, Forjado a 66 días y Barra de Integridad.
 */
import { fechaLocal } from './fecha.js';

export class SendasEngine {
  /**
   * Valida si el conjunto de sendas activas cumple con el piso mínimo (al menos 1 senda por cada pilar).
   */
  static verificarPisoMinimo(sendasActivas = []) {
    const pilaresCubiertos = {
      cuerpo: false,
      mente: false,
      espiritu: false,
      taller: false
    };

    sendasActivas.forEach(s => {
      if (pilaresCubiertos[s.pilar] !== undefined) {
        pilaresCubiertos[s.pilar] = true;
      }
    });

    const faltantes = Object.entries(pilaresCubiertos)
      .filter(([_, cubierto]) => !cubierto)
      .map(([pilar]) => pilar);

    return {
      cumplePiso: faltantes.length === 0,
      pilaresFaltantes: faltantes
    };
  }

  /**
   * Procesa el progreso diario de una senda.
   * A los 66 días con menos del 25% de fallos se forja en Cimiento.
   */
  static registrarCumplimiento(senda, cumplidoHoy) {
    const s = { ...senda };
    s.diasTotales = (s.diasTotales || 0) + 1;

    if (cumplidoHoy) {
      s.diasCumplidos = (s.diasCumplidos || 0) + 1;
      s.rachaActual = (s.rachaActual || 0) + 1;
      s.fallosSeguidos = 0;
    } else {
      s.diasFallados = (s.diasFallados || 0) + 1;
      s.fallosSeguidos = (s.fallosSeguidos || 0) + 1;
    }

    s.tasaFallos = s.diasFallados / s.diasTotales;

    // Verificar Forjado a Cimiento
    if (s.diasTotales >= 66 && s.tasaFallos <= 0.25) {
      return {
        senda: s,
        forjada: true,
        mensaje: `🔥 ¡La senda "${s.nombre}" ha sido forjada! Ahora es un Cimiento de tu vida.`
      };
    }

    return {
      senda: s,
      forjada: false,
      activarHogar: s.fallosSeguidos >= 3
    };
  }

  /**
   * Convierte una senda forjada en Cimiento con Barra de Integridad 100%.
   */
  static convertirACimiento(sendaForjada) {
    return {
      id: `cimiento_${sendaForjada.id}`,
      nombre: sendaForjada.nombre,
      pilar: sendaForjada.pilar,
      fechaForjado: fechaLocal(),
      integridad: 100, // 0 a 100%
      diasSinPracticar: 0,
      requiereMantenimientoSemanal: 2 // 2x/semana
    };
  }

  /**
   * Actualiza el desgaste de un Cimiento si pasa tiempo sin practicarse.
   * 14 días sin registrar baja a 85%, etc.
   */
  static evaluarIntegridadCimiento(cimiento, diasInactivo) {
    const c = { ...cimiento };
    c.diasSinPracticar += diasInactivo;

    if (c.diasSinPracticar >= 28) {
      c.integridad = 0;
      return { cimiento: c, resquebrajado: true };
    } else if (c.diasSinPracticar >= 21) {
      c.integridad = 50;
    } else if (c.diasSinPracticar >= 14) {
      c.integridad = 85;
    }

    return { cimiento: c, resquebrajado: false };
  }
}

/**
 * Validación de Sendas en la Torta (Director, dic 2026):
 * una senda suma su punto al pilar si se cumplió al menos el 70% de las veces
 * esperadas en los últimos 21 días. Los primeros 7 días de una senda nueva
 * siempre suman (beneficio de la duda): la idea es motivar, no castigar.
 */
export const VENTANA_TORTA_DIAS = 21;
export const UMBRAL_TORTA = 0.7;
export const DIAS_GRACIA_TORTA = 7;

/** Veces por día que se espera cumplir según la frecuencia elegida. */
export function ritmoEsperado(senda) {
  const f = senda.tipoFrecuencia || senda.frecuencia || 'diario';
  const m = /^(\d)x$/.exec(f);
  if (m) return Math.min(7, Number(m[1])) / 7;
  if (f === 'diario') return 1;
  return 3 / 7; // días fijos / veces por semana sin número: se asume 3 por semana
}

export function fechaMenos(fechaISO, dias) {
  const [y, mo, d] = fechaISO.split('-').map(Number);
  const dt = new Date(y, mo - 1, d - dias);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

/** Registra en el historial si la senda se cumplió en una fecha (YYYY-MM-DD). */
export function registrarHistorial(senda, fechaISO, cumplida) {
  if (!senda.historial || typeof senda.historial !== 'object') senda.historial = {};
  if (cumplida) senda.historial[fechaISO] = true;
  else delete senda.historial[fechaISO];
  // Guardar solo lo necesario (ventana + margen)
  const limite = fechaMenos(fechaISO, VENTANA_TORTA_DIAS + 7);
  Object.keys(senda.historial).forEach(f => { if (f < limite) delete senda.historial[f]; });
}

/**
 * Evalúa si la senda suma a la Torta hoy.
 * @returns {{ suma: boolean, enGracia: boolean, cumplidos: number, esperados: number, porcentaje: number }}
 */
export function evaluarSendaTorta(senda, hoyISO) {
  const inicio = senda.historialDesde || senda.fechaCreacion || hoyISO;
  const historial = senda.historial || {};
  const inicioVentana = fechaMenos(hoyISO, VENTANA_TORTA_DIAS - 1);
  const desde = inicio > inicioVentana ? inicio : inicioVentana;

  // Días transcurridos en la ventana (hoy cuenta solo si ya se cumplió, para no penalizar el día en curso)
  let diasVentana = 0;
  let cumplidos = 0;
  for (let i = 0; i < VENTANA_TORTA_DIAS; i++) {
    const f = fechaMenos(hoyISO, i);
    if (f < desde) break;
    const esHoy = i === 0;
    if (historial[f]) { cumplidos++; diasVentana++; }
    else if (!esHoy) diasVentana++;
  }

  const diasDeVida = (() => {
    let n = 0;
    for (let i = 0; i < 60; i++) { if (fechaMenos(hoyISO, i) < inicio) break; n++; }
    return n;
  })();

  const esperados = Math.max(1, Math.round(diasVentana * ritmoEsperado(senda)));
  const porcentaje = Math.min(1, cumplidos / esperados);
  const enGracia = diasDeVida <= DIAS_GRACIA_TORTA;
  return { suma: enGracia || porcentaje >= UMBRAL_TORTA, enGracia, cumplidos, esperados, porcentaje };
}
