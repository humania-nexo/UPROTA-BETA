/**
 * Motor de eventos semanales del refugio (Modo historia, fase 2).
 * Datos: js/data/eventos_semanales.js. Guion aprobado por el Director el 19 dic 2026.
 *
 * Cómo funciona (un evento por semana, nunca más):
 *  1. El día antes de que empiece una semana nueva (días 13, 20, 27…) se elige el siguiente
 *     evento: el primero no vivido cuyo nivel sea <= al nivel del refugio, en orden.
 *     Si no queda ninguno, es una semana de calma (reflexión corta, sin costo).
 *  2. Si el evento tiene aviso, se muestra con una preparación opcional (botón).
 *  3. Al día siguiente se resuelve: preparado (o con el proyecto que protege) = sin costo;
 *     si no, un costo chico y una lección. Los recursos nunca bajan de 0.
 *  4. Si la persona no abrió la app el día del aviso, el aviso se le muestra al volver y el
 *     evento se resuelve al día siguiente: nadie pierde la oportunidad de prepararse por
 *     haber faltado, y por muchos días ausente solo llega un evento.
 * El día 7 lo ocupa "El Rincón Roído" (cronologia_npcs.js); el motor empieza en el día 13.
 */
import { DonesEngine } from './dones_pilares.js';
import { EVENTOS_SEMANALES, SEMANAS_DE_CALMA } from '../data/eventos_semanales.js';
import { conoceA } from '../core/conocidos.js';
import { LazosEngine } from './lazos.js';
import { escaparHtml } from '../core/nombre.js';
import { EcosRadioEngine } from './ecos_radio.js';

const PRIMER_DIA_AVISO = 13;
const RECURSOS = ['aguaLitros', 'provisiones', 'moral', 'tablas', 'clavos', 'lena', 'energia'];

/** La «energia» (nivel 5) es la carga del bici-generador, en %, y vive en datos.bioenergia. */
function leer(datos, k) { return k === 'energia' ? (datos.bioenergia?.nivelCarga || 0) : (datos.recursos?.[k] || 0); }
function escribir(datos, k, v) {
  if (k === 'energia') { if (datos.bioenergia) datos.bioenergia.nivelCarga = Math.max(0, Math.min(100, v)); }
  else datos.recursos[k] = v;
}

const NOMBRE_RECURSO = {
  aguaLitros: ['litro de agua', 'litros de agua'],
  provisiones: ['ración', 'raciones'],
  moral: ['de ánimo', 'de ánimo'],
  tablas: ['tabla', 'tablas'],
  clavos: ['clavo', 'clavos'],
  lena: ['haz de leña', 'haces de leña'],
  energia: ['% de carga', '% de carga']
};

export class EventosSemanalesEngine {
  /** Crea o completa el sub-estado del motor (partidas viejas incluidas). */
  static normalizar(datos) {
    // Se completa en el mismo objeto (no se reemplaza) para que las referencias sigan vivas
    const e = datos.eventosSemanales || (datos.eventosSemanales = {});
    if (e.ultimaSemana == null) e.ultimaSemana = 1; // semana ya resuelta (la 1 es la del Rincón Roído)
    if (!Array.isArray(e.vividos)) e.vividos = [];  // ids de eventos ya resueltos
    if (typeof e.calmas !== 'number') e.calmas = 0; // cuántas semanas de calma hubo
    if (e.enCurso === undefined) e.enCurso = null;  // { id, diaAviso, preparado } o null
    return e;
  }

  static buscar(id) {
    return EVENTOS_SEMANALES.find(ev => ev.id === id) || null;
  }

  /** Siguiente evento disponible para este nivel, o null (semana de calma). */
  static siguiente(datos) {
    const st = this.normalizar(datos);
    const nivel = datos.nivelRefugio || 0;
    return EVENTOS_SEMANALES.find(ev => ev.nivel <= nivel && !st.vividos.includes(ev.id)) || null;
  }

  static proyectoListo(datos, idProyecto) {
    return !!idProyecto && (datos.taller?.proyectosCompletados || []).includes(idProyecto);
  }

  /** ¿Lo construido (o el compañero) ya protege de este evento? */
  static protegido(datos, ev) {
    return this.proyectoListo(datos, ev?.protege) || (!!ev?.protegeCompanero && LazosEngine.tieneCompanero(datos));
  }

  /**
   * Se llama una vez por cambio de día (EstadoApp.verificarCambioDeDia).
   * Devuelve ventanas para la cola de eventos de la historia (ModalEventoHistoria).
   */
  static evaluar(datos) {
    const st = this.normalizar(datos);
    const dia = datos.perfil?.diaSupervivencia || 1;
    const ventanas = [];

    // 1. ¿Hay un evento avisado ayer (o antes)? Se resuelve hoy.
    if (st.enCurso && dia > st.enCurso.diaAviso) {
      ventanas.push(this.resolver(datos));
      st.ultimaSemana = Math.max(st.ultimaSemana, Math.floor(dia / 7));
      return ventanas;
    }

    // 2. ¿Empieza mañana una semana nueva sin evento? Se elige y se avisa hoy.
    if (!st.enCurso && dia >= PRIMER_DIA_AVISO && Math.floor((dia + 1) / 7) > st.ultimaSemana) {
      const ev = this.siguiente(datos);
      if (!ev) {
        ventanas.push(this.semanaDeCalma(datos));
        st.ultimaSemana = Math.floor((dia + 1) / 7);
        return ventanas;
      }
      st.enCurso = { id: ev.id, diaAviso: dia, preparado: false };
      if (ev.aviso) ventanas.push(this.ventanaAviso(datos, ev));
    }
    return ventanas;
  }

  /** Ventana del aviso, con el botón de preparación si alcanza. */
  static ventanaAviso(datos, ev) {
    const protegido = this.protegido(datos, ev);
    const frase = ev.protegeCompanero && LazosEngine.tieneCompanero(datos) && !this.proyectoListo(datos, ev.protege)
      ? `${escaparHtml(LazosEngine.nombreCompanero(datos))} ya olfateó el rastro y esta noche va a vigilar.`
      : (ev.aviso.siProtege || 'Por suerte, lo que ya construiste te protege.');
    return {
      id: 'aviso_' + ev.id,
      titulo: 'Se avecina: ' + ev.titulo,
      npc: ev.npc,
      icono: ev.icono,
      desc: ev.aviso.texto + (protegido ? ' ' + frase : ''),
      // Lo lee ModalEventoHistoria para pintar el botón de preparación
      preparacion: protegido ? null : {
        eventoId: ev.id,
        etiqueta: ev.aviso.accion,
        alcanza: this.alcanza(datos, ev.aviso.costo)
      }
    };
  }

  static alcanza(datos, costo = {}) {
    return Object.entries(costo).every(([k, n]) => leer(datos, k) >= n);
  }

  /** La persona tocó "prepararme". Devuelve true si se pudo. */
  static preparar(datos, eventoId) {
    const st = this.normalizar(datos);
    const ev = this.buscar(eventoId);
    if (!ev || !st.enCurso || st.enCurso.id !== eventoId || st.enCurso.preparado) return false;
    const costo = ev.aviso?.costo || {};
    if (!this.alcanza(datos, costo)) return false;
    Object.entries(costo).forEach(([k, n]) => escribir(datos, k, leer(datos, k) - n));
    st.enCurso.preparado = true;
    return true;
  }

  /** Aplica el resultado del evento en curso y lo marca como vivido. */
  static resolver(datos) {
    const st = this.normalizar(datos);
    const ev = this.buscar(st.enCurso.id);
    let preparado = st.enCurso.preparado || this.protegido(datos, ev);
    st.enCurso = null;
    if (!ev) return this.semanaDeCalma(datos);
    // Suerte: el ánimo del Espíritu (y la "Alerta Perimetral" de la Torta en las
    // adversidades) puede hacer que algo que te agarró sin preparar salga bien
    let conSuerte = false;
    if (!preparado && ev.preparado && Math.random() < DonesEngine.suerteEvento(datos, ev)) {
      preparado = true; conSuerte = true;
    }

    const resultado = (preparado && ev.preparado) ? ev.preparado : ev.sinPreparar;
    // El asedio del nivel 9: si no se prepara, vuelve la semana siguiente
    if (!(ev.repetirSiNoPrepara && !preparado)) st.vividos.push(ev.id);
    // El bebedero cambia la historia: se guarda para los finales (A, B o C)
    if (ev.id === 'ev_bebedero' && preparado) {
      datos.verdes = { ...(datos.verdes || {}), bebedero: true, diaBebedero: datos.perfil?.diaSupervivencia || 1 };
    }
    const cambios = this.aplicar(datos, resultado.efecto || {});
    if (resultado.eco) EcosRadioEngine.registrarDelCatalogo(datos, resultado.eco);

    let desc = (conSuerte ? '🍀 No te dio tiempo de prepararte, pero la calma te ayudó a reaccionar a tiempo. ' : '') + resultado.texto;
    if (ev.libro && !datos.objetosSabiduriaInventario.includes(ev.libro)) {
      datos.objetosSabiduriaInventario.push(ev.libro);
      desc += ' 📖 El libro ya está en tu inventario de sabiduría.';
    }
    // ModalEventoHistoria pinta "cambios" y "leccion" en líneas aparte, bajo el relato
    return { id: ev.id, titulo: ev.titulo, npc: ev.npc, icono: ev.icono, desc, cambios, leccion: ev.leccion || '' };
  }

  /** Quien ayudaste puede volver: aplica las secuelas maduras y las devuelve como avisos. */
  static procesarSecuelas(datos) {
    return EcosRadioEngine.tomarSecuelas(datos).map(({ id, secuela }) => ({
      id: 'secuela_' + id,
      titulo: secuela.titulo,
      npc: secuela.npc,
      icono: secuela.icono,
      desc: secuela.texto,
      cambios: this.aplicar(datos, secuela.efecto || {})
    }));
  }

  /** Suma o resta recursos sin bajar de 0. Devuelve un resumen legible. */
  static aplicar(datos, efecto) {
    const partes = [];
    RECURSOS.forEach(k => {
      const n = efecto[k];
      if (!n) return;
      const antes = leer(datos, k);
      escribir(datos, k, Math.max(0, antes + n));
      const real = leer(datos, k) - antes;
      if (real === 0) return;
      const [uno, varios] = NOMBRE_RECURSO[k];
      const signo = real > 0 ? '+' : '−';
      partes.push(k === 'moral' || k === 'energia' ? `${signo}${Math.abs(real)}${k === 'energia' ? '' : ' '}${uno}` : `${signo}${Math.abs(real)} ${Math.abs(real) === 1 ? uno : varios}`);
    });
    return partes.join(', ');
  }

  static semanaDeCalma(datos) {
    const st = this.normalizar(datos);
    const posibles = SEMANAS_DE_CALMA.filter(x => conoceA(datos, x.npc));
    const lista = posibles.length ? posibles : SEMANAS_DE_CALMA;
    const c = lista[st.calmas % lista.length];
    st.calmas++;
    return { id: 'calma_' + st.calmas, titulo: 'Semana de calma', npc: c.npc, icono: c.icono, desc: c.texto };
  }
}
