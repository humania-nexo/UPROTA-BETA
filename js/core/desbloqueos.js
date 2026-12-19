/**
 * Desbloqueo paulatino de módulos.
 * Para no abrumar a quien llega: el Día 1 solo existe el Tablón (elegir metas).
 * Cada día nuevo se abre una zona y se presenta con una ventana corta.
 *  - Día 1: Tablón
 *  - Día 2: Refugio
 *  - Día 3: Misiones
 *  - Día 4: El Hogar (o antes, si 3 recaídas seguidas lo encienden como resguardo)
 * La Radio sigue su propio desbloqueo por historia (comunicacion.fase).
 */

export const MODULOS_PAULATINOS = [
  {
    tab: 'refugio',
    dia: 2,
    titulo: 'Se abre tu Refugio',
    icono: 'assets/sprites/ui/tab_refugio.png',
    texto: 'Sobreviviste tu primer día. Ahora puedes ver tu Refugio: aquí se nota tu progreso. Con las tablas y clavos que ganas cumpliendo tus Sendas, lo vas mejorando nivel por nivel.',
    accion: 'Ver mi Refugio'
  },
  {
    tab: 'misiones',
    dia: 3,
    titulo: 'Se abren las Misiones',
    icono: 'assets/sprites/ui/tab_misiones.png',
    texto: 'Ya puedes salir al Yermo. Una vez al día envías una expedición a buscar los materiales que tu Refugio necesita, y al día siguiente recibes el informe de lo que encontró.',
    accion: 'Ver las Misiones'
  },
  {
    tab: 'hogar',
    dia: 4,
    titulo: 'Se enciende El Hogar',
    icono: 'assets/sprites/ui/tab_hogar.png',
    texto: 'El Hogar es tu lugar de resguardo: para cuando un día sale mal, para mirar la evidencia de lo que ya lograste y volver a empezar sin culpa.',
    accion: 'Entrar a El Hogar'
  }
];

const diaDe = (estado) => estado?.perfil?.diaSupervivencia || 1;

/** ¿La pestaña ya está disponible para esta persona? */
export function moduloDisponible(estado, tab) {
  if (tab === 'tablon') return true;
  if (tab === 'comunicacion') return (estado?.comunicacion?.fase || 0) >= 1;
  const mod = MODULOS_PAULATINOS.find(m => m.tab === tab);
  if (!mod) return true;
  if (tab === 'hogar' && estado?.hogarDesbloqueado) return true;
  return diaDe(estado) >= mod.dia;
}

/** Día en que se abre una pestaña (para el aviso de "se abre el Día N"). */
export function diaDeApertura(tab) {
  return MODULOS_PAULATINOS.find(m => m.tab === tab)?.dia || 1;
}

/** Primer módulo ya disponible que todavía no se le presentó a la persona. */
export function presentacionPendiente(estado) {
  if (!estado?.perfil?.onboardingCompletado) return null;
  const vistos = estado.perfil.modulosPresentados || [];
  return MODULOS_PAULATINOS.find(m => moduloDisponible(estado, m.tab) && !vistos.includes(m.tab)) || null;
}

/** Zona abierta que la persona todavía no visitó: su pestaña brilla. */
export function moduloSinVisitar(estado, tab) {
  if (!MODULOS_PAULATINOS.some(m => m.tab === tab)) return false;
  return moduloDisponible(estado, tab) && !(estado?.perfil?.modulosVisitados || []).includes(tab);
}

/**
 * Migración: partidas que ya pasaron el Día 1 antes de esta versión ya conocían
 * los módulos; no se les muestran presentaciones atrasadas.
 */
export function normalizarDesbloqueos(estado) {
  if (!estado?.perfil) return estado;
  if (!Array.isArray(estado.perfil.modulosPresentados)) {
    estado.perfil.modulosPresentados = diaDe(estado) > 1
      ? MODULOS_PAULATINOS.filter(m => moduloDisponible(estado, m.tab)).map(m => m.tab)
      : [];
  }
  if (!Array.isArray(estado.perfil.modulosVisitados)) {
    estado.perfil.modulosVisitados = [...estado.perfil.modulosPresentados];
  }
  return estado;
}
