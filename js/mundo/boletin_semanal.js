/**
 * Boletín semanal de Pakari Radio (Director, dic 2026; guion del año 1: radio semanal desde
 * el día 185). Cada 7 días, si ya hay radio, se arma un boletín con:
 *   entrada → presentación del locutor (un nombre de Dios distinto cada vez) → el parte
 *   (lo que la persona hizo esa semana, sin nombrarla) → una buena noticia de la comunidad
 *   → un anuncio falso → el clima → el cierre.
 *
 * El parte sale de datos reales de la semana:
 *   - sendas marcadas en los últimos 7 días, agrupadas por pilar;
 *   - obras terminadas desde el boletín anterior;
 *   - eventos semanales superados desde el boletín anterior.
 * Si la semana fue quieta, el parte lo dice con cariño (nunca regaña).
 *
 * Los boletines se guardan en datos.radio.boletines (los últimos 12) para releerlos en la Radio.
 * Textos en js/data/boletin_pakari.js. Código de Claudia (IA del equipo de SAPIENSIA Clan).
 */

import {
  DIA_PRIMER_BOLETIN, ENTRADAS, PASO_AL_PARTE, PARTE_PILAR, PARTE_OBRA, PARTE_EVENTO,
  PARTE_QUIETO, PASO_COMUNIDAD, BUENAS_NOTICIAS, PASO_ANUNCIO, ANUNCIOS, CLIMA, CIERRES
} from '../data/boletin_pakari.js';
import { presentacionLocutor } from '../data/nombres_de_dios.js';
import { MESA_TRABAJO, PROYECTOS_POR_NIVEL, DEFENSAS, CONSERVAS } from '../data/proyectos_refugio.js';
import { EVENTOS_SEMANALES } from '../data/eventos_semanales.js';
import { conoceA } from '../core/conocidos.js';
import { fechaLocal } from '../core/fecha.js';
import { PaquetesAyudaEngine, NIVEL_PAQUETES } from './paquetes_ayuda.js';

const MAX_ARCHIVO = 12;

export class BoletinSemanalEngine {
  static normalizar(datos) {
    if (!datos.radio || typeof datos.radio !== 'object') datos.radio = {};
    const r = datos.radio;
    if (!Array.isArray(r.boletines)) r.boletines = [];
    if (!r.boletin || typeof r.boletin !== 'object') {
      r.boletin = {
        proximo: DIA_PRIMER_BOLETIN,
        numero: 0,
        // Lo que ya se contó: así el parte solo habla de lo nuevo
        obrasContadas: (datos.taller?.proyectosCompletados || []).length,
        eventosContados: (datos.eventosSemanales?.vividos || []).length,
        noticia: 0, anuncio: 0, clima: 0
      };
    }
    return r.boletin;
  }

  static hayRadio(datos) {
    return (datos.comunicacion?.fase || 0) >= 1;
  }

  /** Toma el siguiente elemento de una lista rotando un índice guardado (no repite seguido). */
  static rotar(b, clave, lista) {
    const i = (b[clave] || 0) % lista.length;
    b[clave] = i + 1;
    return lista[i];
  }

  /** Marcas de cada pilar en los últimos 7 días de UPROTA. */
  static marcasPorPilar(datos) {
    const hoy = new Date(Date.now() - 4 * 3600000);
    const fechas = new Set();
    for (let k = 0; k < 7; k++) fechas.add(fechaLocal(new Date(hoy.getTime() - k * 86400000)));
    const cuenta = {};
    (datos.sendas || []).forEach(s => {
      const n = Object.keys(s.historial || {}).filter(f => s.historial[f] && fechas.has(f)).length;
      if (n > 0 && s.pilar) cuenta[s.pilar] = (cuenta[s.pilar] || 0) + n;
    });
    return cuenta;
  }

  /** Arma las líneas del parte con lo que de verdad pasó esa semana. */
  static armarParte(datos, b) {
    const lineas = [];
    const numero = b.numero;

    const marcas = this.marcasPorPilar(datos);
    Object.entries(marcas).sort((a, c) => c[1] - a[1]).slice(0, 3).forEach(([pilar, n]) => {
      const opciones = PARTE_PILAR[pilar];
      if (opciones) lineas.push(opciones[numero % opciones.length].replace('{veces}', n === 1 ? 'una vez' : `${n} veces`));
    });

    const obras = datos.taller?.proyectosCompletados || [];
    const nuevasObras = obras.slice(b.obrasContadas || 0);
    b.obrasContadas = obras.length;
    const catalogo = [MESA_TRABAJO, ...Object.values(PROYECTOS_POR_NIVEL), ...DEFENSAS, ...CONSERVAS];
    const obra = catalogo.find(p => p.id === nuevasObras[nuevasObras.length - 1]);
    if (obra) lineas.push(PARTE_OBRA[numero % PARTE_OBRA.length].replace('{obra}', obra.nombre.toLowerCase()));

    const vividos = datos.eventosSemanales?.vividos || [];
    const nuevos = vividos.slice(b.eventosContados || 0);
    b.eventosContados = vividos.length;
    const ev = EVENTOS_SEMANALES.find(e => e.id === nuevos[nuevos.length - 1]);
    if (ev) lineas.push(PARTE_EVENTO[numero % PARTE_EVENTO.length].replace('{evento}', ev.titulo.toLowerCase()));

    if (!lineas.length) lineas.push(PARTE_QUIETO[numero % PARTE_QUIETO.length]);
    return lineas;
  }

  /** Arma el boletín completo (lista de párrafos) y avanza las rotaciones. */
  static armar(datos) {
    const b = this.normalizar(datos);
    b.numero += 1;
    const entrada = ENTRADAS[(b.numero - 1) % ENTRADAS.length];
    const presentacion = presentacionLocutor(datos);
    const noticias = BUENAS_NOTICIAS.filter(n => !n.requiere || conoceA(datos, n.requiere));
    const noticia = this.rotar(b, 'noticia', noticias);
    const parte = this.armarParte(datos, b);
    return {
      parte,
      numero: b.numero,
      cita: presentacion.cita,
      parrafos: [
        `${entrada} ${presentacion.texto}`,
        PASO_AL_PARTE,
        ...parte,
        PASO_COMUNIDAD,
        noticia.texto,
        // Idea del Director: la radio promueve las colectas que Don Chui recoge en los refugios
        ...((datos.nivelRefugio || 0) >= NIVEL_PAQUETES ? [PaquetesAyudaEngine.colectaDeLaSemana(datos)] : []),
        `${PASO_ANUNCIO} ${this.rotar(b, 'anuncio', ANUNCIOS)}`,
        `${this.rotar(b, 'clima', CLIMA)} [pausa]`,
        CIERRES[(b.numero - 1) % CIERRES.length]
      ]
    };
  }

  /**
   * Al pasar el día: si ya toca boletín (y hay radio), lo arma, lo guarda y devuelve el
   * aviso para la cola de eventos. Si la app estuvo cerrada varias semanas, suena uno solo.
   */
  static procesar(datos) {
    const dia = datos.perfil?.diaSupervivencia || 1;
    if (dia < DIA_PRIMER_BOLETIN || !this.hayRadio(datos)) return [];
    const b = this.normalizar(datos);
    if (dia < b.proximo) return [];
    const boletin = this.armar(datos);
    boletin.dia = dia;
    const parteAviso = boletin.parte;
    delete boletin.parte; // en el archivo basta con los párrafos
    b.proximo = dia + 7;
    datos.radio.boletines.push(boletin);
    if (datos.radio.boletines.length > MAX_ARCHIVO) datos.radio.boletines.splice(0, datos.radio.boletines.length - MAX_ARCHIVO);
    // El aviso trae un adelanto (el parte); el boletín completo se lee en la pestaña Radio
    const parte = parteAviso.map(p => p.replace(/\s*\[(cortina|pausa|estática)\]\s*/g, ' ').trim());
    return [{
      id: 'boletin_' + boletin.numero,
      titulo: `Pakari Radio: boletín n.º ${boletin.numero}`,
      npc: 'Pakari Radio 104.5',
      icono: 'assets/sprites/ui/tab_radio.png',
      desc: `📻 «${parte.join(' ')}» <br><br><span style="font-size:0.85em;color:var(--text-muted)">El boletín completo, con las buenas noticias y los anuncios, está en la Radio.</span>`
    }];  }
}
