/**
 * Motor de Cadenas (Documento A - Sección 4)
 * Romper malos hábitos a los 21 días continuos.
 * Manejo de tropiezos: "El puente que tiembla" (1-2 tropiezos seguidos no borran la racha)
 * vs. activación de El Hogar (3+ seguidos: la racha vuelve a empezar, nunca el total).
 * Un tropiezo no es una caída: los días limpios totales y la mejor racha nunca se pierden.
 */

const MAX_TROPIEZOS_GUARDADOS = 20;

export class CadenasEngine {
  /** Días limpios totales (con compatibilidad para cadenas antiguas). */
  static totalLimpios(c) {
    return c.diasLimpiosTotales ?? c.diasLimpiosConsecutivos ?? 0;
  }

  /** Mejor racha alcanzada (con compatibilidad para cadenas antiguas). */
  static mejorRacha(c) {
    return Math.max(c.mejorRacha || 0, c.diasLimpiosConsecutivos || 0);
  }

  /**
   * Registra el estado diario de una cadena ("me mantuve libre" vs "tuve un tropiezo").
   */
  static registrarDia(cadena, recaidaHoy, notaContexto = '') {
    const c = { ...cadena };
    c.diasRegistrados = (c.diasRegistrados || 0) + 1;

    if (!recaidaHoy) {
      const regreso = (c.recaidasConsecutivas || 0) > 0;
      c.diasLimpiosTotales = CadenasEngine.totalLimpios(c) + 1;
      c.diasLimpiosConsecutivos = (c.diasLimpiosConsecutivos || 0) + 1;
      c.mejorRacha = CadenasEngine.mejorRacha(c);
      c.recaidasConsecutivas = 0;
      c.estadoPuente = 'firme';

      if (c.diasLimpiosConsecutivos >= 21) {
        return {
          cadena: c,
          rotaDefinitiva: true,
          mensaje: `⛓️✨ ¡Has roto la cadena de "${c.nombre}"! 21 días de constancia. El aire del refugio es más puro.`
        };
      }

      return {
        cadena: c,
        rotaDefinitiva: false,
        regreso,
        estadoPuente: 'firme',
        mensaje: regreso
          ? `Volviste a pisar firme con "${c.nombre}". Levantarse es lo que cuenta.`
          : `Día ${c.diasLimpiosConsecutivos}/21 libre de "${c.nombre}". Paso firme.`
      };
    }

    // Tropiezo honesto (sin castigo de recursos)
    c.mejorRacha = CadenasEngine.mejorRacha(c);
    c.diasLimpiosTotales = CadenasEngine.totalLimpios(c);
    c.recaidasConsecutivas = (c.recaidasConsecutivas || 0) + 1;
    c.totalRecaidas = (c.totalRecaidas || 0) + 1;
    c.ultimaNota = notaContexto;
    const tropiezos = Array.isArray(c.tropiezos) ? [...c.tropiezos] : [];
    tropiezos.push({ fecha: new Date().toISOString(), nota: notaContexto || '' });
    c.tropiezos = tropiezos.slice(-MAX_TROPIEZOS_GUARDADOS);

    if (c.recaidasConsecutivas <= 2) {
      c.estadoPuente = 'tiembla';
      return {
        cadena: c,
        rotaDefinitiva: false,
        estadoPuente: 'tiembla',
        mensaje: `El puente tiembla con "${c.nombre}", pero no se cae. Tu racha de ${c.diasLimpiosConsecutivos || 0} días sigue en pie. Mañana puedes volver a pisar firme.`
      };
    }

    // 3+ tropiezos seguidos: la racha vuelve a empezar (el total y la mejor racha se quedan) y se abre El Hogar
    c.diasLimpiosConsecutivos = 0;
    c.estadoPuente = 'requiere_hogar';
    return {
      cadena: c,
      rotaDefinitiva: false,
      estadoPuente: 'requiere_hogar',
      activarHogar: true,
      mensaje: `El camino está pesado con "${c.nombre}". Tu racha vuelve a empezar, pero tus ${c.diasLimpiosTotales} días limpios siguen siendo tuyos. El Hogar te espera con calor y sin juicio.`
    };
  }
}
