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
  return metaSemanal(senda) / 7;
}

/*
 * Sendas que no son diarias (Director, dic 2026): «si yo marqué 3 veces a la semana,
 * que diga 1 de 3, 2 de 3, 3 de 3; y si hago más, 3 de 3 +1». Una senda de pocas veces
 * por semana no debe pesar como una diaria: los días que no tocan no son fallas.
 *   - 'diario'      → todos los días.
 *   - 'Nx'          → N veces por semana, los días que quieras (1x … 6x).
 *   - 'dias_fijos'  → los días elegidos en senda.diasFijos (1 = lunes … 7 = domingo).
 *   - 'veces_semana' (antiguo, sin número) → se toma como 3 por semana.
 */
export const DIAS_SEMANA = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

function tipoFrec(senda) {
  return senda.tipoFrecuencia || senda.frecuencia || 'diario';
}

export function esDiaria(senda) {
  return tipoFrec(senda) === 'diario';
}

/** Cuántas veces por semana se propuso la persona. */
export function metaSemanal(senda) {
  const f = tipoFrec(senda);
  if (f === 'diario') return 7;
  const m = /^(\d)x$/.exec(f);
  if (m) return Math.min(7, Math.max(1, Number(m[1])));
  if (f === 'dias_fijos' && Array.isArray(senda.diasFijos) && senda.diasFijos.length) return senda.diasFijos.length;
  return 3;
}

/** Día de la semana de una fecha YYYY-MM-DD: 1 = lunes … 7 = domingo. */
export function diaSemana(fechaISO) {
  const [y, mo, d] = fechaISO.split('-').map(Number);
  const n = new Date(y, mo - 1, d).getDay();
  return n === 0 ? 7 : n;
}

/** ¿Esa fecha es un día pautado? Las flexibles (Nx) no tienen día obligado. */
export function tocaEnFecha(senda, fechaISO) {
  const f = tipoFrec(senda);
  if (f === 'diario') return true;
  if (f === 'dias_fijos' && Array.isArray(senda.diasFijos) && senda.diasFijos.length) {
    return senda.diasFijos.includes(diaSemana(fechaISO));
  }
  return false;
}

/** Veces cumplidas en la semana (de lunes a la fecha dada, incluida). */
export function hechasEnSemana(senda, fechaISO) {
  const lunes = fechaMenos(fechaISO, diaSemana(fechaISO) - 1);
  return Object.keys(senda.historial || {}).filter(f => f >= lunes && f <= fechaISO && senda.historial[f]).length;
}

/** Texto corto de la frecuencia: «3 veces por semana», «L · X · V». */
export function textoFrecuencia(senda) {
  const f = tipoFrec(senda);
  if (f === 'diario') return 'Todos los días';
  if (f === 'dias_fijos' && Array.isArray(senda.diasFijos) && senda.diasFijos.length) {
    return [...senda.diasFijos].sort().map(d => DIAS_SEMANA[d - 1]).join(' · ');
  }
  const n = metaSemanal(senda);
  return n === 1 ? '1 vez por semana' : `${n} veces por semana`;
}

export function fechaMenos(fechaISO, dias) {
  const [y, mo, d] = fechaISO.split('-').map(Number);
  const dt = new Date(y, mo - 1, d - dias);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

/** Registra en el historial si la senda se cumplió en una fecha (YYYY-MM-DD). */
export function registrarHistorial(senda, fechaISO, cumplida) {
  if (!senda.historial || typeof senda.historial !== 'object') senda.historial = {};
  // Contador del año completo (el historial se recorta): lo usa la despedida del día 358+
  const antes = !!senda.historial[fechaISO];
  if (cumplida && !antes) senda.totalMarcas = (senda.totalMarcas || 0) + 1;
  if (!cumplida && antes) senda.totalMarcas = Math.max(0, (senda.totalMarcas || 0) - 1);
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
