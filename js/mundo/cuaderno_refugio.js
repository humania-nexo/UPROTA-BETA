/**
 * Motor del Cuaderno del refugio (idea del Director, dic 2026): una «Pokédex» de
 * lo que la persona consigue. Lo no conseguido se muestra en silueta con una pista;
 * lo conseguido, con su dibujo y lo que abre en el juego.
 *
 * Arma las entradas desde los catálogos que ya existen (equipo y compañía en
 * js/data/cuaderno_refugio.js; herramientas y obras en proyectos_refugio.js;
 * libros en sabiduria_textos.js), así nada se repite.
 *
 * Estado propio: datos.cuaderno = { vistos: [ids] } para marcar lo «nuevo».
 */

import { SECCIONES_CUADERNO, ENTRADAS_EQUIPO, ENTRADAS_COMPANIA } from '../data/cuaderno_refugio.js';
import { HERRAMIENTAS, MESA_TRABAJO, PROYECTOS_POR_NIVEL } from '../data/proyectos_refugio.js';
import { OBJETOS_SABIDURIA } from '../data/sabiduria_textos.js';

/** Qué hace cada herramienta en el juego (lo que «abre»). */
const USO_HERRAMIENTA = {
  her_cuchillo: 'Corta cuerda, tela y astillas para las obras.',
  her_martillo: 'Lo piden la Mesa de trabajo y casi todas las obras de madera.',
  her_alicate: 'Dobla y corta alambre: filtro, amarres y cercos.',
  her_destornillador: 'Desarma aparatos y saca tornillos para las obras.',
  her_hacha: 'En el bosque ya no juntas solo ramas: traes troncos.',
  her_serrucho: 'Corta tablas a medida para la Mesa y las repisas.'
};

const IMG_OBRA = {
  proy_mesa_trabajo: 'assets/sprites/emojis/habitos/emoji_caja_herramientas.png',
  proy_fogon: 'assets/sprites/emojis/emociones/emoji_fuego_ardiente.png',
  proy_alacena_letrina: 'assets/sprites/emojis/objetos/emoji_letrina_higiene.png',
  proy_filtro_agua: 'assets/sprites/emojis/objetos/emoji_botella_filtro.png',
  proy_horno_solar: 'assets/sprites/emojis/objetos/emoji_horno_barro.png'
};

export class CuadernoEngine {
  static normalizarEstado(datos) {
    if (!datos.cuaderno || !Array.isArray(datos.cuaderno.vistos)) datos.cuaderno = { vistos: [] };
    return datos;
  }

  /** Todas las entradas, por sección, ya evaluadas contra la partida. */
  static entradas(datos) {
    const herramientas = datos.taller?.herramientas || {};
    const obrasHechas = datos.taller?.proyectosCompletados || [];
    const libros = datos.objetosSabiduriaInventario || [];
    const listas = {
      equipo: ENTRADAS_EQUIPO.map(e => ({ ...e, conseguido: !!e.tiene(datos) })),
      herramientas: Object.entries(HERRAMIENTAS).map(([id, h]) => ({
        id, nombre: h.nombre, img: h.img,
        pista: `Se encuentra ${h.lugares?.includes('quebrada') ? 'en el bosque o en las ruinas' : 'en las ruinas'}.`,
        abre: USO_HERRAMIENTA[id] || h.desc, conseguido: !!herramientas[id]
      })),
      obras: [MESA_TRABAJO, ...Object.values(PROYECTOS_POR_NIVEL)].map(p => ({
        id: p.id, nombre: p.nombre, img: IMG_OBRA[p.id] || null, icono: p.icono,
        pista: 'Una obra que tu refugio todavía espera.',
        abre: p.beneficio || '', conseguido: obrasHechas.includes(p.id), ficha: true
      })),
      compania: ENTRADAS_COMPANIA.map(e => ({ ...e, nombre: (e.nombreDe && e.nombreDe(datos)) || e.nombre, conseguido: !!e.tiene(datos) })),
      libros: Object.values(OBJETOS_SABIDURIA).map(l => ({
        id: l.id, nombre: l.nombre, img: 'assets/sprites/emojis/habitos/emoji_libro.png',
        pista: 'Alguien en el camino te lo dará cuando llegue su momento.',
        abre: 'Puedes leerlo completo en El Hogar y llevarlo contigo (suma a tu Torta).',
        conseguido: libros.includes(l.id)
      }))
    };
    return SECCIONES_CUADERNO.map(s => ({ ...s, entradas: listas[s.id] || [] }));
  }

  static resumen(datos) {
    const todas = this.entradas(datos).flatMap(s => s.entradas);
    const vistos = datos.cuaderno?.vistos || [];
    const conseguidas = todas.filter(e => e.conseguido);
    return {
      total: todas.length,
      conseguidas: conseguidas.length,
      nuevas: conseguidas.filter(e => !vistos.includes(e.id)).map(e => e.id)
    };
  }

  /** Al abrir el cuaderno, lo conseguido deja de marcarse como nuevo. */
  static marcarVistos(datos) {
    this.normalizarEstado(datos);
    const ids = this.entradas(datos).flatMap(s => s.entradas).filter(e => e.conseguido).map(e => e.id);
    datos.cuaderno.vistos = Array.from(new Set([...datos.cuaderno.vistos, ...ids]));
  }

  /** La Calma (paisajes de sonido) llega con la radio (decisión del Director). */
  static calmaDisponible(datos) {
    return (datos?.comunicacion?.fase || 0) >= 1;
  }
}
