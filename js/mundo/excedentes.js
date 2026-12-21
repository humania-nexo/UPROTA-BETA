/**
 * Excedentes de comida: dar, conservar o perder (idea del Director, 20 dic 2026).
 *
 * «Si en algún momento sobra comida… que el jugador decida si dona a personas que lleguen
 * necesitadas… y si no dona y no ha aprendido [a conservar], que se dañen algunas comidas
 * para que le pese.»
 *
 * Reglas:
 * - La despensa guarda bien hasta LIMITE_BASE raciones. Cada saber de conservación la
 *   agranda: la alacena colgante (lejos de los ratones), el horno solar (secar al sol) y
 *   el deshidratador del invernadero (nivel 8).
 * - Cada 7 días, si hay más comida de la que se puede guardar, se pierde la mitad de lo
 *   que sobra. Nunca toca lo que sí cabe: no deja a nadie sin comer. Para no repetir el
 *   mismo aviso cada semana, se cuenta como mucho cada DIAS_ENTRE_AVISOS (suma lo perdido).
 * - Cuando hay comida de más (UMBRAL_VISITA), desde el nivel 3 y cada 14 días como mucho,
 *   llega alguien necesitado (js/data/visitas_necesitadas.js). Dar mucho, poco o nada es
 *   libre. Dar deja un eco en la radio; dar mucho, además, una secuela: esa persona vuelve.
 */

import { VISITAS_NECESITADAS } from '../data/visitas_necesitadas.js';
import { ProyectosEngine } from './proyectos_engine.js';
import { EcosRadioEngine } from './ecos_radio.js';

export const LIMITE_BASE = 20;
export const EXTRA_ALACENA = 12;
export const EXTRA_HORNO = 12;
export const EXTRA_DESHIDRATADOR = 12;
export const EXTRA_SALAZON = 8;    // Conservas (Director, 21 dic): salar y secar
export const EXTRA_ENCURTIDOS = 8; // frascos sellados con vinagre
export const UMBRAL_VISITA = 14;
export const NIVEL_VISITAS = 3;
export const DIAS_ENTRE_VISITAS = 14;
export const DAR_MUCHO = 5;
export const DAR_POCO = 2;
export const DIAS_ENTRE_AVISOS = 21;

const hecho = (datos, id) => ProyectosEngine.estaCompletado(datos, { id });

export class ExcedentesEngine {
  static normalizar(datos) {
    if (!datos.excedentes || typeof datos.excedentes !== 'object') datos.excedentes = {};
    const x = datos.excedentes;
    if (!x.ultimaRevision) x.ultimaRevision = datos.perfil?.diaSupervivencia || 1;
    if (x.ultimaVisita === undefined) x.ultimaVisita = 0;
    if (x.visitas === undefined) x.visitas = 0;       // cuántas han llegado (rota la lista)
    if (x.pendiente === undefined) x.pendiente = null; // id de la visita que espera decisión
    if (x.ultimoNo === undefined) x.ultimoNo = 0;     // día en que se dijo «esta vez no»
    if (x.ultimoAviso === undefined) x.ultimoAviso = 0;
    if (x.perdidoSinAviso === undefined) x.perdidoSinAviso = 0;
    return x;
  }

  /** Cuánta comida se puede guardar sin que se eche a perder. */
  static limite(datos) {
    return LIMITE_BASE
      + (hecho(datos, 'proy_alacena_letrina') ? EXTRA_ALACENA : 0)
      + (hecho(datos, 'proy_horno_solar') ? EXTRA_HORNO : 0)
      + (hecho(datos, 'proy_salazon') ? EXTRA_SALAZON : 0)
      + (hecho(datos, 'proy_encurtidos') ? EXTRA_ENCURTIDOS : 0)
      + (hecho(datos, 'proy_invernadero') ? EXTRA_DESHIDRATADOR : 0);
  }

  /** Al cambiar de día: revisa lo que se echa a perder y si llega alguien. Devuelve avisos. */
  static procesar(datos) {
    const x = this.normalizar(datos);
    const r = datos.recursos;
    const dia = datos.perfil?.diaSupervivencia || 1;
    const avisos = [];

    // 1. Lo que sobra y no se sabe guardar, se pierde (revisión semanal)
    if (dia - x.ultimaRevision >= 7) {
      x.ultimaRevision = dia;
      const sobra = (r.provisiones || 0) - this.limite(datos);
      if (sobra > 0) {
        const se = Math.max(1, Math.ceil(sobra / 2));
        r.provisiones -= se;
        x.perdidoSinAviso += se;
      }
      if (x.perdidoSinAviso > 0 && (!x.ultimoAviso || dia - x.ultimoAviso >= DIAS_ENTRE_AVISOS)) {
        const pierde = x.perdidoSinAviso;
        x.perdidoSinAviso = 0;
        x.ultimoAviso = dia;
        const dijoNo = x.ultimoNo && dia - x.ultimoNo <= 14;
        const sabeSecar = hecho(datos, 'proy_horno_solar') || hecho(datos, 'proy_salazon') || hecho(datos, 'proy_encurtidos');
        avisos.push({
          id: 'excedente_perdido_' + dia,
          titulo: 'La comida que sobró',
          npc: 'El refugio',
          icono: 'assets/sprites/emojis/objetos/emoji_mochila.png',
          desc: `Había más comida de la que cabe en tu despensa. Al abrir los costales, ${pierde} ${pierde === 1 ? 'ración se había echado' : 'raciones se habían echado'} a perder: moho, gorgojos, olor agrio.`
            + (dijoNo ? ' Te acordaste de quienes pasaron hace unos días con el morral vacío.' : ''),
          cambios: `−${pierde} ${pierde === 1 ? 'ración' : 'raciones'}`,
          leccion: sabeSecar
            ? 'Lo que no se come ni se comparte, se pierde. Guarda solo lo que puedes cuidar.'
            : 'Lo que no se come ni se comparte, se pierde. Salar, secar al sol o encurtir en frascos hace que la comida dure meses (mira los saberes de la despensa en la Mesa de trabajo).'
        });
      }
    }

    // 2. Alguien necesitado llega cuando sobra comida
    if (!x.pendiente && (datos.nivelRefugio || 0) >= NIVEL_VISITAS
        && (r.provisiones || 0) >= UMBRAL_VISITA
        && dia - x.ultimaVisita >= DIAS_ENTRE_VISITAS) {
      const v = VISITAS_NECESITADAS[x.visitas % VISITAS_NECESITADAS.length];
      x.pendiente = v.id;
      x.ultimaVisita = dia;
      x.visitas++;
    }
    return avisos;
  }

  static visitaPendiente(datos) {
    const x = this.normalizar(datos);
    return x.pendiente ? VISITAS_NECESITADAS.find(v => v.id === x.pendiente) || null : null;
  }

  /** Opciones posibles según lo que hay en la despensa. */
  static opciones(datos) {
    const p = datos.recursos?.provisiones || 0;
    const ops = [];
    if (p >= DAR_MUCHO + 2) ops.push({ id: 'mucho', cantidad: DAR_MUCHO, etiqueta: `Llenarles el morral (${DAR_MUCHO} raciones)` });
    if (p >= DAR_POCO + 1) ops.push({ id: 'poco', cantidad: DAR_POCO, etiqueta: `Darles algo para el camino (${DAR_POCO} raciones)` });
    ops.push({ id: 'no', cantidad: 0, etiqueta: 'Esta vez no puedo' });
    return ops;
  }

  /** Aplica la decisión y devuelve el texto de lo que pasó. */
  static decidir(datos, idOpcion) {
    const x = this.normalizar(datos);
    const v = this.visitaPendiente(datos);
    if (!v) return null;
    const op = this.opciones(datos).find(o => o.id === idOpcion) || { id: 'no', cantidad: 0 };
    const r = datos.recursos;
    const dia = datos.perfil?.diaSupervivencia || 1;
    x.pendiente = null;

    if (op.id === 'no') {
      x.ultimoNo = dia;
      return 'Les explicaste que esta vez no podías. Asintieron sin reproche y siguieron caminando. Nadie te obliga: tú sabes lo que tu refugio necesita.';
    }
    r.provisiones = Math.max(0, (r.provisiones || 0) - op.cantidad);
    r.moral = (r.moral || 0) + (op.id === 'mucho' ? 2 : 1);
    EcosRadioEngine.registrarDelCatalogo(datos, `visita_${v.id}_${op.id}`);
    return op.id === 'mucho'
      ? `Les llenaste el morral con ${op.cantidad} raciones. Se fueron despacio, mirando hacia atrás para despedirse con la mano. (+2 de ánimo)`
      : `Les diste ${op.cantidad} raciones para el camino. «Dios se lo pague», dijeron, y siguieron. (+1 de ánimo)`;
  }
}
