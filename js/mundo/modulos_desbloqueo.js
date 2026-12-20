/**
 * Desbloqueo paulatino de las pestañas (Director, dic 2026):
 * el primer día solo existe el Tablón, para que la persona elija sus metas sin
 * perderse entre ventanas. Luego se presentan el Refugio, las Misiones y, más
 * adelante, El Hogar y la Radio, cada uno con una breve explicación.
 */

export const ORDEN_MODULOS = ['tablon', 'refugio', 'misiones', 'comunicacion', 'hogar'];

/** Día de Supervivencia a partir del cual se abre cada pestaña basada en tiempo. */
export const DIA_MODULO = {
  tablon: 1,
  refugio: 2,
  misiones: 3
};

export const PRESENTACION_MODULO = {
  refugio: {
    titulo: 'Tu Refugio',
    icono: 'assets/sprites/ui/tab_refugio.png',
    texto: 'Aquí ves crecer tu refugio. Con lo que traes de tus salidas construyes cada obra, y tus sendas de la vida real te dan dones (fuerza, ingenio, ánimo y destreza). Cada nivel abre espacio para nuevas metas.'
  },
  misiones: {
    titulo: 'Las Misiones',
    icono: 'assets/sprites/ui/tab_misiones.png',
    texto: 'Una vez por día real puedes salir al Yermo a buscar madera, agua o lo que haga falta para construir. Al día siguiente vuelve con el informe. Nada de jugar horas: tu vida real va primero.'
  },
  comunicacion: {
    titulo: 'La Radio 104.5',
    icono: 'assets/sprites/ui/tab_radio.png',
    texto: 'Entre la estática se escucha una voz. Desde ahora la Radio te traerá noticias del Yermo y saberes útiles, sin saturarte: pocas transmisiones, bien escogidas. Y algo más: arriba aparece el botón 🔊 Calma. La radio también sintoniza paisajes tranquilos (el fogón, la lluvia en la lámina, el zumbido de la onda corta) para meditar, leer, estudiar o dormir, con apagado automático si lo quieres.'
  },
  hogar: {
    titulo: 'El Hogar',
    icono: 'assets/sprites/ui/tab_hogar.png',
    texto: 'Un rincón de resguardo. Aquí guardas tus libros de sabiduría y eliges cuáles llevar contigo, escribes en tu cuaderno y encuentras luz cuando el camino se pone difícil.'
  }
};

export class ModulosEngine {
  static disponible(estado, modulo) {
    const dia = estado?.perfil?.diaSupervivencia || 1;
    switch (modulo) {
      case 'tablon': return true;
      case 'refugio': return dia >= DIA_MODULO.refugio;
      case 'misiones': return dia >= DIA_MODULO.misiones;
      case 'comunicacion': return (estado?.comunicacion?.fase || 0) >= 1;
      case 'hogar': return !!estado?.hogarDesbloqueado;
      default: return true;
    }
  }

  /** Módulos disponibles que aún no se le han presentado a la persona. */
  static pendientesDePresentar(estado) {
    const presentados = estado.modulosPresentados || [];
    return ORDEN_MODULOS.filter(m => m !== 'tablon' && this.disponible(estado, m) && !presentados.includes(m));
  }

  /**
   * Migración: quien ya usaba la app antes de este cambio no recibe presentaciones
   * de lo que ya conocía.
   */
  static normalizarEstado(estado) {
    if (!Array.isArray(estado.modulosPresentados)) {
      estado.modulosPresentados = ORDEN_MODULOS.filter(m => this.disponible(estado, m));
    }
    return estado;
  }

  /** Texto del último paso de la guía según lo que ya está abierto. */
  static textoGuiaNavegacion(estado) {
    const abiertos = ORDEN_MODULOS.filter(m => this.disponible(estado, m));
    if (abiertos.length <= 1) {
      return 'Hoy solo necesitas el Tablón: elige tus metas y cúmplelas en tu vida real. Mañana se abrirá tu Refugio y después las Misiones. El Yermo se descubre poco a poco.';
    }
    if (!abiertos.includes('misiones')) {
      return 'Ya tienes el Tablón y tu Refugio. Mañana se abrirán las Misiones para salir a buscar materiales.';
    }
    return 'Abajo están las pestañas que ya descubriste. Otras se abrirán con la historia, cuando llegue su momento.';
  }
}
