/**
 * Motor de Proyectos del Refugio (Modo historia, fase 1)
 * - El proyecto del siguiente nivel tiene una lista de piezas (se gastan) y herramientas (se quedan).
 * - Las misiones de siempre traen piezas de la lista cuando el Prota sabe qué busca.
 * - Juntar todo toma varias salidas; ninguna pieza se vuelve imposible (la segunda búsqueda la asegura).
 */

import { PROYECTOS_POR_NIVEL, MESA_TRABAJO, DEFENSAS, CONSERVAS, PIEZAS, HERRAMIENTAS, LUGARES, LUGAR_POR_MISION, MATERIALES } from '../data/proyectos_refugio.js';
import { fechaLocal } from '../core/fecha.js';
import { DonesEngine } from './dones_pilares.js';

const PROB_HALLAZGO = 0.55;

export class ProyectosEngine {
  static normalizarEstado(datos) {
    const t = datos.taller || {};
    datos.taller = {
      piezas: t.piezas || {},                // { piezaId: true }
      herramientas: t.herramientas || { her_cuchillo: { desde: datos.perfil?.fechaInicio || fechaLocal() } },
      proyectosCompletados: t.proyectosCompletados || [], // ids de proyecto
      lugaresVisitados: t.lugaresVisitados || {},          // { lugar: true }
      intentosFallidos: t.intentosFallidos || {}           // { itemId: n }
    };
    return datos.taller;
  }

  /** Proyecto que hace falta para subir al siguiente nivel (o null si ese nivel no pide proyecto). */
  static proyectoSiguiente(datos) {
    return PROYECTOS_POR_NIVEL[(datos.nivelRefugio || 0) + 1] || null;
  }

  static tieneMesa(datos) {
    return (datos.taller?.proyectosCompletados || []).includes(MESA_TRABAJO.id);
  }

  /** Recetas de la Mesa de trabajo: la mesa (si falta) y el proyecto del siguiente nivel. */
  static recetasActivas(datos) {
    const recetas = [];
    if (!this.tieneMesa(datos)) recetas.push(MESA_TRABAJO);
    const p = this.proyectoSiguiente(datos);
    if (p && !this.estaCompletado(datos, p)) recetas.push(p);
    // Defensas sin armas: una a la vez, desde su nivel (opcionales, no suben de nivel)
    const d = DEFENSAS.find(x => (datos.nivelRefugio || 0) >= x.desdeNivel && !this.estaCompletado(datos, x));
    if (d && this.tieneMesa(datos)) recetas.push(d);
    // Conservas (saber guardar comida sin frío): también una a la vez, opcionales
    const c = CONSERVAS.find(x => (datos.nivelRefugio || 0) >= x.desdeNivel && !this.estaCompletado(datos, x));
    if (c && this.tieneMesa(datos)) recetas.push(c);
    return recetas;
  }

  static estaCompletado(datos, proyecto) {
    return !!proyecto && (datos.taller?.proyectosCompletados || []).includes(proyecto.id);
  }

  static infoItem(id) {
    if (PIEZAS[id]) return { id, tipo: 'pieza', ...PIEZAS[id] };
    if (HERRAMIENTAS[id]) return { id, tipo: 'herramienta', ...HERRAMIENTAS[id] };
    return null;
  }

  static tieneItem(datos, id) {
    return PIEZAS[id] ? !!datos.taller.piezas[id] : !!datos.taller.herramientas[id];
  }

  /** Lista de piezas y herramientas del proyecto con su estado (conseguida o no). */
  static checklist(datos, proyecto) {
    if (!proyecto) return [];
    const extras = [];
    // Materiales con la destreza del Taller ya aplicada (25% menos si está activa)
    const costo = DonesEngine.costoMateriales(datos, proyecto.recursos || {});
    Object.entries(costo).forEach(([k, n]) => {
      const tengo = datos.recursos?.[k] || 0;
      const m = MATERIALES[k] || { nombre: k, img: '' };
      extras.push({ id: `rec_${k}`, tipo: 'recurso', img: m.img, nombre: `${m.nombre} ×${n}`, conseguido: tengo >= n, dondeBuscar: `tienes ${tengo} · ${m.donde || ''}`, lugares: [] });
    });
    if (proyecto.requiereMesa) {
      extras.push({ id: 'mesa', tipo: 'mesa', img: 'assets/sprites/emojis/habitos/emoji_caja_herramientas.png', nombre: MESA_TRABAJO.nombre, conseguido: this.tieneMesa(datos), dondeBuscar: 'constrúyela primero', lugares: [] });
    }
    return [...extras, ...[...proyecto.piezas, ...proyecto.herramientas].map(id => {
      const info = this.infoItem(id);
      return {
        ...info,
        conseguido: this.tieneItem(datos, id),
        dondeBuscar: info.lugares.map(l => LUGARES[l].nombre).join(' o ')
      };
    })];
  }

  static listoParaConstruir(datos, proyecto) {
    return !!proyecto && !this.estaCompletado(datos, proyecto) && this.checklist(datos, proyecto).every(i => i.conseguido);
  }

  /**
   * ¿Hace falta buscar tablas o clavos? (Director, 20 dic: «no voy a recoger cada tabla que
   * vea… las voy a empezar a buscar cuando sienta que vaya a hacer algo con tablas»).
   * Se buscan si lo que tienes no cubre lo que piden tus obras activas más un colchón
   * pequeño para la que viene. Lo usa MisionesEngine al explorar ruinas.
   */
  static materialesQueFaltan(datos) {
    const pedido = { tablas: 0, clavos: 0 };
    this.recetasActivas(datos).forEach(r => {
      const costo = DonesEngine.costoMateriales(datos, r.recursos || {});
      pedido.tablas += costo.tablas || 0;
      pedido.clavos += costo.clavos || 0;
    });
    return {
      buscaTablas: (datos.recursos?.tablas || 0) < pedido.tablas + 6,
      buscaClavos: (datos.recursos?.clavos || 0) < pedido.clavos + 10
    };
  }

  /** Todo lo que falta, de todas las recetas activas, que se puede buscar en el Yermo (sin repetir). */
  static faltantesBuscables(datos) {
    const vistos = new Set();
    const res = [];
    this.recetasActivas(datos).forEach(r => this.checklist(datos, r).forEach(i => {
      if (!i.conseguido && (i.tipo === 'pieza' || i.tipo === 'herramienta') && !vistos.has(i.id)) { vistos.add(i.id); res.push(i); }
    }));
    return res;
  }

  /** Lo que falta del proyecto activo y se puede encontrar en el lugar de esta misión. */
  static buscablesEn(datos, misionTipo) {
    const lugar = LUGAR_POR_MISION[misionTipo];
    if (!lugar || !datos.taller) return [];
    return this.faltantesBuscables(datos).filter(i => i.lugares.includes(lugar));
  }

  /**
   * Al resolver una misión: el Prota busca con intención lo que le falta.
   * Exploración (casas) trae hasta 2 cosas; recolección hasta 1. No se deposita aquí:
   * se deposita al reclamar el informe (depositarHallazgos).
   */
  static buscarEnMision(datos, mision) {
    this.normalizarEstado(datos);
    const lugar = LUGAR_POR_MISION[mision?.tipo];
    if (!lugar) return { hallazgos: [], lineas: [] };
    const yaVisitado = !!datos.taller.lugaresVisitados[lugar];
    datos.taller.lugaresVisitados[lugar] = true;

    // El hacha no la pide ninguna obra, pero cambia el bosque: aparece en las ruinas
    // (una de cada cuatro salidas, y segura a la cuarta) para que la madera natural rinda.
    const extra = [];
    if (lugar === 'casas' && !datos.taller.herramientas.her_hacha) {
      const f = datos.taller.intentosFallidos.her_hacha || 0;
      if (f >= 3 || Math.random() < 0.25) {
        extra.push({ id: 'her_hacha', tipo: 'herramienta', nombre: HERRAMIENTAS.her_hacha.nombre });
        delete datos.taller.intentosFallidos.her_hacha;
      } else datos.taller.intentosFallidos.her_hacha = f + 1;
    }
    const lineasExtra = extra.length ? ['🪓 Bajo un tejado caído encontraste un hacha de mango corto. Ahora el bosque te dará troncos, no solo ramas.'] : [];

    const candidatos = this.buscablesEn(datos, mision.tipo);
    if (candidatos.length === 0) return { hallazgos: extra, lineas: lineasExtra };

    // El ingenio de la Mente (sendas) te hace reconocer una pieza más por salida
    const ingenio = DonesEngine.ingenioPiezas(datos);
    const max = (lugar === 'casas' ? 2 : 1) + ingenio.piezaExtra;
    const hallazgos = [];
    for (const item of candidatos) {
      if (hallazgos.length >= max) break;
      const fallos = datos.taller.intentosFallidos[item.id] || 0;
      const prob = PROB_HALLAZGO + ingenio.probExtra;
      if (fallos >= 1 || Math.random() < prob) {
        hallazgos.push({ id: item.id, tipo: item.tipo, nombre: item.nombre });
        delete datos.taller.intentosFallidos[item.id];
      } else {
        datos.taller.intentosFallidos[item.id] = fallos + 1;
      }
    }

    const lineas = [];
    if (hallazgos.length > 0) {
      lineas.push(yaVisitado
        ? '🔎 Ya habías pasado por aquí sin fijarte. Hoy sabías qué buscar.'
        : '🔎 Llevabas el proyecto en la cabeza y buscaste con intención.');
      hallazgos.forEach(h => lineas.push(`${h.tipo === 'herramienta' ? '🧰' : '🧩'} Encontraste: ${h.nombre}.`));
    } else {
      lineas.push('🔎 Buscaste lo que te falta para el proyecto, pero hoy no apareció. Mañana sabrás mejor dónde mirar.');
    }
    return { hallazgos: [...extra, ...hallazgos], lineas: [...lineasExtra, ...lineas] };
  }

  static depositarHallazgos(datos, hallazgos = []) {
    this.normalizarEstado(datos);
    hallazgos.forEach(h => {
      if (h.tipo === 'herramienta') {
        if (!datos.taller.herramientas[h.id]) datos.taller.herramientas[h.id] = { desde: fechaLocal() };
      } else {
        datos.taller.piezas[h.id] = true;
      }
    });
  }

  static recetaPorId(id) {
    if (id === MESA_TRABAJO.id) return MESA_TRABAJO;
    return [...Object.values(PROYECTOS_POR_NIVEL), ...DEFENSAS, ...CONSERVAS].find(p => p.id === id) || null;
  }

  /** Construye una receta activa: gasta recursos y piezas; las herramientas se quedan. */
  static construir(datos, recetaId) {
    const proyecto = this.recetasActivas(datos).find(r => r.id === recetaId);
    if (!this.listoParaConstruir(datos, proyecto)) return null;
    Object.entries(DonesEngine.costoMateriales(datos, proyecto.recursos || {})).forEach(([k, n]) => { datos.recursos[k] = (datos.recursos[k] || 0) - n; });
    proyecto.piezas.forEach(id => { delete datos.taller.piezas[id]; });
    datos.taller.proyectosCompletados.push(proyecto.id);
    // El bici-generador empieza a guardar energía desde que se construye
    if (proyecto.id === 'proy_bici_generador' && datos.bioenergia) datos.bioenergia.biciGeneradorConstruido = true;
    return proyecto;
  }

  /** Proyectos ya construidos, en orden, para el Cuaderno de Taller. */
  static proyectosConstruidos(datos) {
    const ids = datos.taller?.proyectosCompletados || [];
    return [MESA_TRABAJO, ...Object.values(PROYECTOS_POR_NIVEL), ...DEFENSAS, ...CONSERVAS].filter(p => ids.includes(p.id));
  }

  static herramientasConseguidas(datos) {
    return Object.keys(datos.taller?.herramientas || {}).map(id => ({ id, ...HERRAMIENTAS[id] })).filter(h => h.nombre);
  }
}
