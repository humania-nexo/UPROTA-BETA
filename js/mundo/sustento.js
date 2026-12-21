/**
 * Sustento diario del refugio: lo que se come y se bebe cada día, y lo que dan
 * las obras ya construidas.
 *
 * Por qué existe (Claudia, etapa 1 de la hoja de ruta, 19 dic 2026): al simular
 * 130 días, ni la persona más constante pasaba del nivel 2. El agua y la comida
 * apenas alcanzaban para el día a día, y una ausencia larga lo vaciaba todo.
 * Reglas:
 * - Cada día se gastan 2 L de agua y 1 ración, como siempre.
 * - Si la persona faltó varios días, en el refugio se raciona: se cobran como
 *   mucho DIAS_RACIONADOS días. Volver nunca debe sentirse como un castigo.
 * - Las obras dan su mejora real: con el fogón una olla de frijol rinde dos días
 *   (se come una ración cada dos días), el filtro junta agua de lluvia y el horno
 *   solar seca fruta y frijol.
 * - El ánimo del Espíritu (sendas de ese pilar, ver dones_pilares.js) ahorra una
 *   ración cada pocos días: el estrés da hambre, la calma no.
 */

import { ProyectosEngine } from './proyectos_engine.js';
import { DonesEngine } from './dones_pilares.js';

export const DIAS_RACIONADOS = 2;    // Máximo de días que se cobran al volver de una ausencia
export const AGUA_POR_DIA = 2;
export const COMIDA_POR_DIA = 1;

/**
 * Cuánta agua cabe en el refugio (Claudia, balance de la segunda mitad del año, 21 dic 2026).
 * Al simular el año, el agua crecía sin fin (156 L al día 365) y dejaba de importar.
 * Ahora los bidones tienen tope y las obras de agua lo agrandan. Lo que no cabe
 * se desborda y riega la tierra: nunca se quita agua que ya tenías guardada.
 * Los topes están por encima de lo que pide cada nivel (50 L el nivel 10).
 */
export const AGUA_TOPE_BASE = 30;
export const AGUA_TOPE_FILTRO = 60;
export const AGUA_TOPE_CISTERNA = 100;

const hecho = (datos, id) => ProyectosEngine.estaCompletado(datos, { id });

export class SustentoEngine {
  /** Litros que caben en el refugio según las obras de agua construidas. */
  static capacidadAgua(datos) {
    if (hecho(datos, 'proy_cisterna')) return AGUA_TOPE_CISTERNA;
    if (hecho(datos, 'proy_filtro_agua')) return AGUA_TOPE_FILTRO;
    return AGUA_TOPE_BASE;
  }

  /**
   * Aplica los días que pasaron. Devuelve líneas para contar lo que pasó
   * (se muestran en la bitácora del día si hay algo que decir).
   */
  static pasarDias(datos, diasPasados) {
    const r = datos.recursos;
    const dias = Math.max(0, diasPasados);
    const cobrados = Math.min(dias, DIAS_RACIONADOS);
    const lineas = [];
    const aguaAlEmpezar = r.aguaLitros || 0;   // para el tope: nunca quitar lo ya guardado

    // Mejoras de las obras (cuentan todos los días, también los de ausencia)
    if (hecho(datos, 'proy_filtro_agua')) {
      const lluvia = Math.min(dias, 7); // la reserva de lluvia se llena hasta una semana
      r.aguaLitros += lluvia;
      lineas.push(`El filtro juntó ${lluvia} L de lluvia.`);
    }
    if (hecho(datos, 'proy_horno_solar')) {
      datos.sustento = datos.sustento || { diasHorno: 0 };
      datos.sustento.diasHorno = (datos.sustento.diasHorno || 0) + dias;
      const raciones = Math.floor(datos.sustento.diasHorno / 2);
      if (raciones > 0) {
        datos.sustento.diasHorno -= raciones * 2;
        r.provisiones += raciones;
        lineas.push(`El horno solar secó fruta y frijol: +${raciones} ${raciones === 1 ? 'ración' : 'raciones'}.`);
      }
    }

    // Obras de los niveles 6 a 10 (js/data/proyectos_refugio.js). Las ausencias cuentan
    // hasta una semana, como el filtro: el refugio trabaja solo, pero no infinito.
    const diasObra = Math.min(dias, 7);
    datos.sustento = datos.sustento || {};
    const st = datos.sustento;
    const cada = (clave, periodo) => {
      st[clave] = (st[clave] || 0) + diasObra;
      const veces = Math.floor(st[clave] / periodo);
      st[clave] -= veces * periodo;
      return veces;
    };
    if (diasObra > 0 && hecho(datos, 'proy_electrolisis')) {
      const n = cada('diasBanco', 7);
      if (n > 0) { r.clavos = (r.clavos || 0) + 3 * n; lineas.push(`En el banco enderezaste y desoxidaste clavos viejos: +${3 * n} clavos.`); }
    }
    if (diasObra > 0 && hecho(datos, 'proy_aerogenerador') && datos.bioenergia) {
      datos.bioenergia.nivelCarga = Math.min(100, (datos.bioenergia.nivelCarga || 0) + 10 * diasObra);
      lineas.push('El molino de tambo cargó la batería con el viento.');
    }
    if (diasObra > 0 && hecho(datos, 'proy_invernadero')) {
      const n = cada('diasInvernadero', 2);
      if (n > 0) { r.provisiones += n; lineas.push(`El invernadero dio verdura fresca: +${n} ${n === 1 ? 'ración' : 'raciones'}.`); }
    }
    if (diasObra > 0 && hecho(datos, 'proy_cisterna')) {
      r.aguaLitros += 2 * diasObra;
      lineas.push(`La cisterna y el biofiltro te ahorraron ${2 * diasObra} L de agua.`);
    }
    if (diasObra > 0 && hecho(datos, 'proy_red_refugios')) {
      const n = cada('diasRed', 3);
      if (n > 0) { r.moral = (r.moral || 0) + n; lineas.push('Anoche hablaste por radio con otros refugios. Nadie está solo.'); }
    }

    // Consumo
    const agua = cobrados * AGUA_POR_DIA;
    r.aguaLitros = Math.max(0, r.aguaLitros - agua);
    let comida = cobrados * COMIDA_POR_DIA;
    if (hecho(datos, 'proy_fogon')) {
      // La olla rinde dos días: se lleva la cuenta de medias raciones
      datos.sustento = datos.sustento || {};
      const medias = (datos.sustento.mediasRaciones || 0) + cobrados;
      comida = Math.floor(medias / 2);
      datos.sustento.mediasRaciones = medias % 2;
    }
    const ahorro = Math.min(comida, DonesEngine.racionesAhorradas(datos, cobrados));
    if (ahorro > 0) {
      comida -= ahorro;
      lineas.push('🕊️ Con el ánimo en calma comiste menos: te ahorraste una ración.');
    }
    if (r.provisiones >= comida) {
      r.provisiones -= comida;
    } else {
      r.provisiones = 0;
      // hambre: baja el ánimo, nunca más; con el ánimo del Espíritu encendido, aguantas
      if (!DonesEngine.aguantaHambre(datos)) r.moral = Math.max(0, (r.moral || 0) - 2);
    }
    // Tope de agua: lo que no cabe en los bidones se desborda (aviso como mucho una vez por semana).
    const tope = this.capacidadAgua(datos);
    if (r.aguaLitros > tope) {
      // Si ya había más que el tope (partidas de antes), se conserva, pero no crece.
      r.aguaLitros = Math.max(tope, Math.min(r.aguaLitros, aguaAlEmpezar));
      const dia = datos.perfil?.diaSupervivencia || 0;
      if (dia - (st.ultimoAvisoLleno ?? -99) >= 7) {
        st.ultimoAvisoLleno = dia;
        lineas.push(`💧 Tus bidones están llenos (${tope} L). El agua que no cupo regó la tierra.`);
      }
    }
    if (dias > cobrados) lineas.push('Mientras no estabas, el refugio racionó el agua y la comida.');
    return lineas;
  }
}
