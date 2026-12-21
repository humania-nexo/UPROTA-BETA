/**
 * La despedida del año 1 (guion del año 1, aprobado por el Director el 19 dic 2026).
 *
 * UPROTA nació para acompañar un momento difícil, no para quedarse para siempre
 * (Director: «acompañar y dejar ir»). Al cumplir el año:
 *   - Días 358 a 363, «la semana del balance»: cada día alguien que la persona conoce
 *     pasa a despedirse y le recuerda algo que logró, con sus datos reales.
 *     El día 358 se abren las cápsulas de tiempo que seguían selladas.
 *   - Día 364, la carta de Don Chui: «ya estás lista/o, ahora puedes ser refugio para
 *     otros», y dos caminos: despedirse o quedarse un tiempo más (ventana en
 *     js/modulos/modal_despedida.js).
 *   - Día 365, el Vivero Silenciado: solo para quien se queda (cronologia_npcs.js).
 *   Si quien se despidió vuelve otro día, todo sigue ahí: Don Chui le da la bienvenida
 *   y el camino sigue como si se hubiera quedado.
 *
 * Nunca se nombra a alguien que la persona no conoce (js/core/conocidos.js).
 * Código y textos de Claudia (IA del equipo de SAPIENSIA Clan).
 */

import { conoceA } from '../core/conocidos.js';
import { fechaLocal } from '../core/fecha.js';
import { CadenasEngine } from '../core/cadenas_engine.js';
import { OBJETOS_SABIDURIA } from '../data/sabiduria_textos.js';
import { MESA_TRABAJO, PROYECTOS_POR_NIVEL, DEFENSAS, CONSERVAS } from '../data/proyectos_refugio.js';
import { vocativo, escaparHtml } from '../core/nombre.js';

export const DIA_BALANCE = 358;
export const DIA_CARTA = 364;

const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

export class DespedidaEngine {
  static normalizar(datos) {
    if (!datos.despedida || typeof datos.despedida !== 'object') datos.despedida = {};
    const d = datos.despedida;
    if (!Array.isArray(d.vistos)) d.vistos = [];   // días de la semana del balance ya mostrados
    if (d.eleccion === undefined) d.eleccion = null; // 'irse' | 'quedarse' | null
    return d;
  }

  /** Lo que la persona hizo en su año, con lo que el juego guarda. */
  static resumen(datos) {
    const e = t => escaparHtml(String(t ?? ''));
    const sendas = (datos.sendas || []).map(s => ({
      nombre: e(s.nombre), pilar: s.pilar,
      veces: Math.max(s.totalMarcas || 0, Object.values(s.historial || {}).filter(Boolean).length)
    })).sort((a, b) => b.veces - a.veces);
    const cadenas = datos.cadenas || [];
    const faros = datos.faros || [];
    const catalogo = [MESA_TRABAJO, ...Object.values(PROYECTOS_POR_NIVEL), ...DEFENSAS, ...CONSERVAS];
    const obras = (datos.taller?.proyectosCompletados || []).map(id => catalogo.find(p => p.id === id)).filter(Boolean);
    const libros = (datos.objetosSabiduriaInventario || []).map(id => Object.values(OBJETOS_SABIDURIA).find(o => o.id === id)?.nombre).filter(Boolean);
    const semanasAhorro = faros.filter(f => f.tipoModalidad === 'tiempo')
      .reduce((t, f) => t + (f.checkpointsLogrados || 0) + (f.historialCiclos || []).reduce((s, c) => s + (c.checkpointsLogrados || 0), 0), 0);
    const metasMonto = faros.filter(f => f.tipoModalidad === 'monto');
    return {
      dias: datos.perfil?.diaSupervivencia || 1,
      nivel: datos.nivelRefugio || 0,
      sendaTop: sendas[0]?.veces ? sendas[0] : null,
      totalMarcas: sendas.reduce((t, s) => t + s.veces, 0),
      cadenas: cadenas.map(c => ({ nombre: e(c.nombre), limpios: CadenasEngine.totalLimpios(c), racha: CadenasEngine.mejorRacha(c) })),
      semanasAhorro,
      metasMonto: metasMonto.map(f => ({ nombre: e(f.nombre), monto: Number(f.montoAcumulado) || 0, moneda: e(f.moneda || '$'), completado: !!f.completado })),
      obras: obras.map(o => o.nombre),
      libros,
      companero: e(datos.lazos?.companero?.nombre || ''),
      personas: (datos.lazos?.personas || []).filter(Boolean).map(e),
      ecos: (datos.ecosRadio?.emitidos || []).length,
      diario: (datos.diarioNaufrago || []).length
    };
  }

  /**
   * Las seis visitas de la semana del balance. Cada una tiene un tema y quien la trae;
   * si la persona no conoce a ese personaje, la trae Pakari Radio o un vecino sin nombre.
   */
  static visitas(datos, r) {
    const radio = (datos.comunicacion?.fase || 0) >= 1;
    const quien = (npc, icono, alterno) => (conoceA(datos, npc) && (npc !== 'Elena' || radio))
      ? { npc, icono } : alterno;
    const vecino = { npc: 'Un vecino del valle', icono: 'assets/sprites/npcs/npc_don_chui_caminando.png' };
    const pakari = radio ? { npc: 'Pakari Radio 104.5', icono: 'assets/sprites/ui/tab_radio.png' } : vecino;
    const v = vocativo(datos);

    return [
      { dia: 358, ...pakari,
        titulo: 'La semana del balance',
        desc: `Falta una semana para que se cumpla tu año en el Yermo${v}. Esta semana, quienes te conocen van a pasar a despedirse. Empiezo yo: ${r.ecos ? `la radio contó ${plural(r.ecos, 'historia', 'historias')} que salieron de tus decisiones, aunque nunca dijimos tu nombre. ` : ''}${r.diario ? `Escribiste ${plural(r.diario, 'página', 'páginas')} en tu cuaderno. ` : ''}Y hoy se abren tus cápsulas de tiempo: búscalas en El Hogar.` },
      { dia: 359, ...quien('Doña Concha', 'assets/sprites/npcs/npc_dona_concha_idle.png', vecino),
        titulo: 'Lo que cuidaste',
        desc: r.sendaTop
          ? `Vine a verte antes de que se acabe el año${v}. ¿Sabes cuál fue la senda que más cuidaste? «${r.sendaTop.nombre}»: ${plural(r.sendaTop.veces, 'vez', 'veces')}. Y entre todas, ${plural(r.totalMarcas, 'marca', 'marcas')}. Eso no lo hace cualquiera. Eso se hace un día a la vez.`
          : `Vine a verte antes de que se acabe el año${v}. Llegaste hasta aquí, y eso ya dice mucho de ti. Lo que se cuida un día a la vez, dura.` },
      { dia: 360, ...quien('Lutier', 'assets/sprites/npcs/npc_lutier_anciano_idle.png', vecino),
        titulo: 'Lo que leíste',
        desc: r.libros.length
          ? `Traje el violín, pero primero escucha esto${v}: este año ${r.libros.length === 1 ? 'llegó a tus manos un libro' : `llegaron a tus manos ${r.libros.length} libros`}: ${r.libros.join(', ')}. Un libro es una voz que no se apaga. Guárdalos, que en un día difícil hablan.`
          : `Traje el violín${v}. Este año aprendiste más de lo que crees: a levantar paredes, a guardar agua, a esperar. Eso también es leer, nomás que en el libro del mundo.` },
      { dia: 361, ...(r.companero
          ? { npc: r.companero, icono: 'assets/sprites/npcs/npc_perro_cimarron.png' }
          : vecino),
        titulo: r.companero ? `${r.companero} no se despega de ti` : 'La gente que quieres',
        desc: r.companero
          ? `Hoy ${r.companero} no se despega de ti. Llegó como un cachorro flaco y ahora cuida la puerta. Los perros no cuentan los días: nomás saben quién se quedó. ${r.personas.length ? `Y ${r.personas.join(' y ')}, allá afuera, también cuentan contigo. Escríbeles.` : ''}`
          : r.personas.length
            ? `Pasé nomás a recordarte algo${v}: ${r.personas.join(' y ')}. Este año los tuviste presentes. Cuando cierres este capítulo, búscalos. Un refugio también es la gente.`
            : `Pasé nomás a recordarte algo${v}: un refugio no son las paredes. Es la gente. Busca a los tuyos.` },
      { dia: 362, ...quien('Elena', 'assets/sprites/npcs/npc_elena_radio_idle.png', pakari),
        titulo: 'Las cadenas y los faros',
        desc: [
          `Pasé a dejarte el último reporte del año${v}.`,
          r.cadenas.length
            ? `${r.cadenas.map(c => `«${c.nombre}»: ${plural(c.limpios, 'día libre', 'días libres')} (tu mejor racha fue de ${c.racha})`).join('; ')}. Cada día libre fue una pelea ganada en silencio.`
            : 'Este año no cargaste cadenas que romper. Bendito sea.',
          r.semanasAhorro ? `Y apartaste dinero ${plural(r.semanasAhorro, 'vez', 'veces')} para tu Faro de ahorro.` : '',
          r.metasMonto.length ? `Tus metas: ${r.metasMonto.map(m => `${m.nombre} (${m.moneda}${m.monto}${m.completado ? ', cumplida' : ''})`).join(', ')}.` : ''
        ].filter(Boolean).join(' ') },
      { dia: 363, ...quien('Don Chui', 'assets/sprites/npcs/don_chui_orgulloso.png', vecino),
        titulo: 'Lo que levantaste',
        desc: `Mira a tu alrededor${v}. Cuando llegaste, esto era un techo con goteras. Hoy tu refugio está en el nivel ${r.nivel}${r.obras.length ? `, y con tus manos hiciste ${plural(r.obras.length, 'obra', 'obras')}: ${r.obras.slice(-4).join(', ')}${r.obras.length > 4 ? ' y más' : ''}` : ''}. Mañana te traigo una carta. Léela con calma.` }
    ];
  }

  /**
   * Al pasar el día, durante la semana del balance: devuelve la visita de hoy (o la más
   * reciente que no se vio; las anteriores se dan por vistas para no amontonar avisos).
   * Abre también las cápsulas de tiempo selladas.
   */
  static procesar(datos) {
    const dia = datos.perfil?.diaSupervivencia || 1;
    if (dia < DIA_BALANCE) return [];
    const d = this.normalizar(datos);
    if (d.eleccion) return [];

    if (!d.capsulasAbiertas) {
      d.capsulasAbiertas = true;
      (datos.capsulasTiempo || []).forEach(c => { if (c.sellada) c.diaObjetivo = Math.min(c.diaObjetivo || dia, dia); });
    }

    const r = this.resumen(datos);
    const pendientes = this.visitas(datos, r).filter(v => v.dia <= dia && !d.vistos.includes(v.dia));
    if (!pendientes.length) return [];
    pendientes.forEach(v => d.vistos.push(v.dia));
    const v = pendientes[pendientes.length - 1];
    return [{ id: 'despedida_' + v.dia, titulo: v.titulo, npc: v.npc, icono: v.icono, desc: v.desc }];
  }

  /** ¿Toca mostrar la carta de Don Chui? */
  static cartaPendiente(datos) {
    const dia = datos.perfil?.diaSupervivencia || 1;
    return dia >= DIA_CARTA && !this.normalizar(datos).eleccion;
  }

  /** ¿Vuelve alguien que se despidió? (otro día distinto al de la despedida) */
  static regreso(datos) {
    const d = this.normalizar(datos);
    return d.eleccion === 'irse' && d.fecha !== fechaLocal();
  }

  static elegir(datos, eleccion) {
    const d = this.normalizar(datos);
    d.eleccion = eleccion;
    d.dia = datos.perfil?.diaSupervivencia || DIA_CARTA;
    d.fecha = fechaLocal();
  }

  /** Quien vuelve, se queda: el camino sigue y el Vivero llega. */
  static recibirDeVuelta(datos) {
    const d = this.normalizar(datos);
    d.eleccion = 'quedarse';
    d.regreso = fechaLocal();
  }

  /** «Mi año en el Yermo»: texto para descargar, con el recorrido y lo que escribió. */
  static textoBitacora(datos) {
    const r = this.resumen(datos);
    const nombre = datos.perfil?.nombre || 'Sobreviviente';
    const lineas = [
      'MI AÑO EN EL YERMO · UPROTA',
      `${nombre} · ${fechaLocal()}`,
      '',
      `Días en el Yermo: ${r.dias}`,
      `Nivel del refugio: ${r.nivel}`,
      `Marcas en tus sendas: ${r.totalMarcas}${r.sendaTop ? ` (la que más cuidaste: ${r.sendaTop.nombre}, ${r.sendaTop.veces})` : ''}`,
      ...r.cadenas.map(c => `Cadena «${c.nombre}»: ${c.limpios} días libres, mejor racha ${c.racha}`),
      r.semanasAhorro ? `Veces que apartaste para tu Faro de ahorro: ${r.semanasAhorro}` : '',
      ...r.metasMonto.map(m => `Meta «${m.nombre}»: ${m.moneda}${m.monto}${m.completado ? ' (cumplida)' : ''}`),
      r.obras.length ? `Obras: ${r.obras.join(', ')}` : '',
      r.libros.length ? `Libros: ${r.libros.join(', ')}` : '',
      r.companero ? `Compañero: ${r.companero}` : '',
      '',
      'SENDAS',
      ...(datos.sendas || []).map(s => `- ${s.nombre} (${s.pilar || 'sin pilar'})`),
      '',
      'CÁPSULAS DE TIEMPO',
      ...(datos.capsulasTiempo || []).map(c => `- Día ${c.diaCreacion}: ${c.texto}`),
      '',
      'CUADERNO DEL NÁUFRAGO',
      ...(datos.diarioNaufrago || []).slice().reverse().map(e => `- Día ${e.diaSupervivencia} (${e.fecha}): ${e.texto}`),
      '',
      'La puerta queda abierta.'
    ];
    const texto = lineas.filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
    // El resumen viene escapado para pantalla; el archivo va en texto plano
    return texto.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  }
}
