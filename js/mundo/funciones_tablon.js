/**
 * Funciones del Tablón que aparecen con la constancia (Director, 19 dic 2026):
 * «que ni siquiera se vean las otras opciones... que se vea todo limpio. Y cuando salga,
 * que se sienta como que algo ha surgido. Has ganado una nueva funcionalidad por haber
 * sido constante con lo otro».
 *
 * El día 1 el Tablón solo tiene las Sendas. Lo demás no se anuncia ni sale con candado:
 * aparece cuando llega su momento, con una ventana de celebración (ModalFuncionNueva).
 *   - torta:   3 días distintos con al menos una senda cumplida
 *   - cadenas: 7 días distintos con al menos una senda cumplida
 *   - faros:   después de El Rincón Roído (día 7), cuando el refugio ya permite un faro
 * Una vez desbloqueada, una función no se vuelve a ocultar.
 */

export const ORDEN_FUNCIONES = ['torta', 'cadenas', 'faros'];

export const DIAS_CONSTANCIA = { torta: 3, cadenas: 7 };

export const PRESENTACION_FUNCION = {
  torta: {
    titulo: 'La Torta de Equilibrio',
    icono: 'assets/sprites/pilares/torta_dorada_badge.png',
    texto: 'Tres días cuidando tus sendas. Desde hoy ves tu Torta de Equilibrio: cómo se reparte tu esfuerzo entre el cuerpo, la mente, el espíritu y el taller. No hace falta que sea perfecta, solo que ninguna parte se quede sola.',
    boton: 'Ver mi Torta'
  },
  cadenas: {
    titulo: 'Las Cadenas',
    icono: 'assets/sprites/mecanicas/cadena_firme.png',
    texto: 'Una semana entera sosteniendo tus sendas. Eso es fuerza, y ya puedes usarla para algo más difícil: las Cadenas son los hábitos que quieres soltar. Cada día limpio cuenta, y un tropiezo nunca borra lo que ya avanzaste.',
    boton: 'Atar mi primera cadena',
    accion: 'crearCadena'
  },
  faros: {
    titulo: 'Los Faros',
    icono: 'assets/sprites/mecanicas/faro_encendido.png',
    texto: 'Después de lo de los ratones, Don Chui te enseña algo: «Lo que guardas hoy te salva mañana». Los Faros son tus metas de ahorro en la vida real, como juntar un poco cada semana para un fondo de emergencia.',
    boton: 'Encender mi primer faro',
    accion: 'crearFaro'
  }
};

export class FuncionesTablonEngine {
  /**
   * Partidas que ya existían: quien ya veía todo no pierde nada de golpe.
   * En una partida nueva (sin onboarding) se empieza limpio.
   */
  static normalizarEstado(datos) {
    if (!Array.isArray(datos.funcionesDesbloqueadas)) {
      datos.funcionesDesbloqueadas = datos.perfil?.onboardingCompletado ? [...ORDEN_FUNCIONES] : [];
    }
    if (!Array.isArray(datos.funcionesPresentadas)) {
      datos.funcionesPresentadas = [...datos.funcionesDesbloqueadas];
    }
    return datos;
  }

  /** Días distintos en que se cumplió al menos una senda (según el historial guardado). */
  static diasDeConstancia(datos) {
    const dias = new Set();
    (datos.sendas || []).forEach(s => Object.keys(s.historial || {}).forEach(f => { if (s.historial[f]) dias.add(f); }));
    return dias.size;
  }

  static cumpleCondicion(datos, funcion, nivelInfo) {
    if (funcion in DIAS_CONSTANCIA) return this.diasDeConstancia(datos) >= DIAS_CONSTANCIA[funcion];
    if (funcion === 'faros') {
      return (datos.eventosCumplidos || []).includes('rincon_royido') && (nivelInfo?.maxFaros || 0) > 0;
    }
    return true;
  }

  /** ¿Se muestra la sección en el Tablón? */
  static visible(datos, funcion) {
    return (datos.funcionesDesbloqueadas || []).includes(funcion);
  }

  /**
   * Revisa y desbloquea lo que ya se ganó. Devuelve las funciones nuevas.
   * Si la persona ya tenía cadenas o faros (por ejemplo, de una versión vieja), se respetan.
   */
  static actualizar(datos, nivelInfo) {
    this.normalizarEstado(datos);
    const nuevas = [];
    ORDEN_FUNCIONES.forEach(f => {
      if (datos.funcionesDesbloqueadas.includes(f)) return;
      const yaUsa = (f === 'cadenas' && datos.cadenas?.length) || (f === 'faros' && datos.faros?.length);
      if (yaUsa || this.cumpleCondicion(datos, f, nivelInfo)) {
        datos.funcionesDesbloqueadas.push(f);
        nuevas.push(f);
      }
    });
    return nuevas;
  }

  /** Funciones ya ganadas que todavía no se celebraron con su ventana. */
  static pendientesDePresentar(datos) {
    this.normalizarEstado(datos);
    return ORDEN_FUNCIONES.filter(f => datos.funcionesDesbloqueadas.includes(f) && !datos.funcionesPresentadas.includes(f));
  }
}
