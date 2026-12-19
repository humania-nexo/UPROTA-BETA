/**
 * Motor del Refugio y Bioenergía (Documento B - Secciones 2.2, 2.3, 12)
 * Bioenergía a Pedal/Manivela: El esfuerzo físico real carga la batería del refugio.
 * Restauración de herramientas (30% -> 80% con vinagre -> 100% con electrólisis).
 */

import { NIVELES_REFUGIO } from '../data/niveles_refugio.js';
import { ProyectosEngine } from './proyectos_engine.js';

export class RefugioMundoEngine {
  /**
   * Carga la batería del refugio cuando el jugador cumple una Senda de Cuerpo (o giro de manivela Taller).
   */
  static recargarBioenergia(estadoBioenergia, incremento = 35) {
    const nuevaCarga = Math.min(100, estadoBioenergia.nivelCarga + incremento);
    return {
      ...estadoBioenergia,
      nivelCarga: nuevaCarga
    };
  }

  /**
   * Valida si el refugio puede subir al siguiente nivel: recursos, proyecto construido y día mínimo.
   * `datos` (el estado completo) es opcional; sin él solo se revisan los recursos.
   */
  static puedeSubirNivel(nivelActual, recursos, datos = null) {
    const sigNivel = nivelActual + 1;
    if (sigNivel >= NIVELES_REFUGIO.length) return { posible: false, razon: 'Nivel máximo alcanzado.' };

    const req = NIVELES_REFUGIO[sigNivel].requisitos;
    const falta = [];

    if (req.tablas && (recursos.tablas || 0) < req.tablas) {
      falta.push(`${req.tablas - (recursos.tablas || 0)} Tablas`);
    }
    if (req.clavos && (recursos.clavos || 0) < req.clavos) {
      falta.push(`${req.clavos - (recursos.clavos || 0)} Clavos`);
    }
    if (req.provisiones && (recursos.provisiones || 0) < req.provisiones) {
      falta.push(`${req.provisiones - (recursos.provisiones || 0)} Provisiones`);
    }
    if (req.aguaLitros && (recursos.aguaLitros || 0) < req.aguaLitros) {
      falta.push(`${req.aguaLitros - (recursos.aguaLitros || 0)}L Agua`);
    }

    let faltaProyecto = null;
    let faltaDia = null;
    if (datos) {
      const proyecto = ProyectosEngine.proyectoSiguiente(datos);
      if (proyecto && !ProyectosEngine.estaCompletado(datos, proyecto)) faltaProyecto = proyecto;
      const diaMin = NIVELES_REFUGIO[sigNivel].diaMinimo || 0;
      const dia = datos.perfil?.diaSupervivencia || 1;
      if (dia < diaMin) faltaDia = diaMin;
    }

    return {
      posible: falta.length === 0 && !faltaProyecto && !faltaDia,
      siguienteInfo: NIVELES_REFUGIO[sigNivel],
      faltantes: falta,
      faltaProyecto,
      faltaDia
    };
  }

  /**
   * Ejecuta la subida de nivel, descuenta los recursos y actualiza beneficios.
   */
  static ejecutarSubidaNivel(estado) {
    const evaluacion = this.puedeSubirNivel(estado.nivelRefugio, estado.recursos, estado);
    if (!evaluacion.posible) return null;

    const sigNivel = estado.nivelRefugio + 1;
    const req = NIVELES_REFUGIO[sigNivel].requisitos;

    // Descontar recursos
    if (req.tablas) estado.recursos.tablas -= req.tablas;
    if (req.clavos) estado.recursos.clavos -= req.clavos;
    if (req.provisiones) estado.recursos.provisiones -= req.provisiones;
    if (req.aguaLitros) estado.recursos.aguaLitros -= req.aguaLitros;

    // Aplicar nuevo nivel
    estado.nivelRefugio = sigNivel;
    const infoNuevoNivel = NIVELES_REFUGIO[sigNivel];

    // La carga ya no cambia con el nivel: la entrega la historia (decisión del Director).

    // Desbloqueos automáticos de módulos clave
    if (sigNivel >= 5) {
      estado.bioenergia.biciGeneradorConstruido = true;
    }

    return infoNuevoNivel;
  }
}

/**
 * DioramaEngine — el dibujo del refugio que crece a la vista (Claudia, 19 dic 2026).
 *
 * Idea del Director: lo que construyes se ve, y a medida que el refugio crece la
 * cámara se aleja para captar más (patio, y luego el perímetro con sus defensas).
 *
 * Cómo funciona:
 *  - Hay un "mundo" de 320x176 px lógicos. Al centro va la escena de nivel de Pix
 *    (128x96), extendida a los lados y abajo: assets/sprites/refugio/mundo/mundo_lvlN.png.
 *    En los niveles 0 a 4 esas escenas están limpias de objetos sueltos, porque ahora
 *    esos objetos aparecen cuando la persona los construye.
 *  - Cada objeto tiene un lugar fijo en el mundo (OBJETOS_DIORAMA) y aparece si su
 *    proyecto está terminado, o si el nivel ya lo implica (partidas anteriores a los proyectos).
 *  - La cámara (PLANOS) elige qué parte del mundo se ve según el nivel. Todo se mide en
 *    porcentajes, así que el pixel art escala parejo sin JavaScript extra.
 */
const MUNDO_W = 320;
const MUNDO_H = 176;

/** Planos de cámara: x, y = esquina superior izquierda de lo que se ve; w x h en 16:9. */
const PLANOS = [
  { id: 'cerca', desdeNivel: 0, x: 96, y: 68, w: 128, h: 72 },
  { id: 'patio', desdeNivel: 4, x: 64, y: 48, w: 192, h: 108 },
  { id: 'perimetro', desdeNivel: 8, x: 8, y: 5, w: 304, h: 171 }
];

/**
 * Objetos del refugio. x = borde izquierdo y pie = línea del suelo donde se apoya
 * (coordenadas del mundo). w x h = tamaño del sprite en px.
 * proyecto: id de la receta (js/data/proyectos_refugio.js); nivel: nivel que ya lo implica.
 */
const OBJETOS_DIORAMA = [
  { id: 'letrina', img: 'modulo_letrina_alacena.png', titulo: 'Alacena y letrina seca', x: 97, pie: 116, w: 24, h: 16, proyecto: 'proy_alacena_letrina', nivel: 2 },
  { id: 'filtro', img: 'modulo_filtro_agua.png', titulo: 'Filtro de agua con captación de lluvia', x: 204, pie: 118, w: 16, h: 16, proyecto: 'proy_filtro_agua', nivel: 3 },
  { id: 'horno', img: 'modulo_horno_solar.png', titulo: 'Horno solar', x: 104, pie: 136, w: 20, h: 11, proyecto: 'proy_horno_solar', nivel: 4 },
  { id: 'fogon', img: 'modulo_fogon_piedras.png', titulo: 'Fogón de piedras', x: 148, pie: 134, w: 24, h: 16, proyecto: 'proy_fogon', nivel: 1, fuego: true },
  { id: 'mesa', img: 'modulo_mesa_taller.png', titulo: 'Mesa de trabajo', x: 184, pie: 137, w: 32, h: 20, proyecto: 'proy_mesa_trabajo', nivel: 1 },
  // Patio (se ven cuando la cámara se aleja). Aún sin receta propia: los trae el nivel.
  { id: 'gallinero', img: 'modulo_gallinero.png', titulo: 'Gallinero vertical', x: 70, pie: 128, w: 24, h: 32, nivel: 5, gallina: true },
  { id: 'huerto', img: 'modulo_huerto_cajones.png', titulo: 'Cajones de cultivo', x: 68, pie: 150, w: 32, h: 16, nivel: 5 },
  { id: 'energia', img: 'modulo_bici_generador.png', titulo: 'Bici-generador', x: 220, pie: 150, w: 32, h: 24, nivel: 6, energia: true }
];

export class DioramaEngine {
  /** % de una medida del mundo. */
  static pct(v, total) { return `${(v / total * 100).toFixed(3)}%`; }

  static planoPara(nivel) {
    return [...PLANOS].reverse().find(p => nivel >= p.desdeNivel) || PLANOS[0];
  }

  /** ¿Se dibuja este objeto? Por proyecto terminado o por nivel alcanzado. */
  static objetoVisible(obj, estado, nivel) {
    if (obj.id === 'energia' && estado.bioenergia?.biciGeneradorConstruido) return true;
    if (obj.proyecto && (estado.taller?.proyectosCompletados || []).includes(obj.proyecto)) return true;
    return nivel >= obj.nivel;
  }

  static sprite(obj, estado) {
    const estilo = `left:${this.pct(obj.x, MUNDO_W)};top:${this.pct(obj.pie - obj.h, MUNDO_H)};width:${this.pct(obj.w, MUNDO_W)};`;
    const extraClase = obj.energia && estado.bioenergia?.nivelCarga > 0 ? ' energia-activa' : '';
    let html = `<img src="assets/sprites/refugio/${obj.img}" alt="${obj.titulo}" title="${obj.titulo}" class="diorama-objeto diorama-sprite-modulo${extraClase}" style="${estilo}">`;
    if (obj.fuego) {
      html += `<div class="diorama-objeto fuego-animado-frame" title="Llama encendida" style="left:${this.pct(obj.x + 6, MUNDO_W)};top:${this.pct(obj.pie - obj.h - 6, MUNDO_H)};width:${this.pct(12, MUNDO_W)};"></div>`;
    }
    if (obj.gallina) {
      html += `<div class="diorama-objeto gallina-animada-frame" title="Gallina ponedora" style="left:${this.pct(obj.x + obj.w + 1, MUNDO_W)};top:${this.pct(obj.pie - 16, MUNDO_H)};width:${this.pct(16, MUNDO_W)};"></div>`;
    }
    return html;
  }

  static render(estado) {
    const nivel = Math.min(10, Math.max(0, estado.nivelRefugio || 0));
    const plano = this.planoPara(nivel);
    const fase = DioramaEngine.obtenerFaseHoraria();
    const radioActiva = estado.comunicacion?.fase >= 1;

    const objetos = OBJETOS_DIORAMA.filter(o => this.objetoVisible(o, estado, nivel)).map(o => this.sprite(o, estado)).join('');
    // La antena aparece solo cuando la radio existe en la historia.
    const antena = radioActiva
      ? this.sprite({ id: 'antena', img: 'modulo_antena_mutil.png', titulo: 'Antena de radio (104.5 MHz)', x: 172, pie: 80, w: 16, h: 32 }, estado)
      : '';

    // El mundo se agranda y se corre para que solo se vea el plano elegido.
    const estiloMundo = `width:${(MUNDO_W / plano.w * 100).toFixed(3)}%;left:${(-plano.x / plano.w * 100).toFixed(3)}%;top:${(-plano.y / plano.h * 100).toFixed(3)}%;`;

    return `
      <div class="diorama-stage-container diorama-${fase.id} diorama-plano-${plano.id}">
        <div class="diorama-fase-badge">
          <span>${fase.icono}</span>
          <span>${fase.etiqueta}</span>
        </div>
        <div class="diorama-mundo" style="${estiloMundo}">
          <img src="assets/sprites/refugio/mundo/mundo_lvl${nivel}.png" alt="Refugio nivel ${nivel}" class="diorama-mundo-fondo">
          ${antena}
          ${objetos}
        </div>
      </div>
    `;
  }

  static obtenerFaseHoraria() {
    const hora = new Date().getHours();
    if (hora >= 6 && hora < 11) {
      return { id: 'amanecer', nombre: 'Amanecer', icono: '🌅', etiqueta: 'Luz Dorada del Alba' };
    }
    if (hora >= 11 && hora < 18) {
      return { id: 'mediodia', nombre: 'Mediodía', icono: '☀️', etiqueta: 'Sol Cenital del Yermo' };
    }
    if (hora >= 18 && hora < 21) {
      return { id: 'crepusculo', nombre: 'Atardecer', icono: '🌇', etiqueta: 'Crepúsculo & Brasas' };
    }
    return { id: 'noche', nombre: 'Noche', icono: '🌌', etiqueta: 'Noche Profunda & Estrellas' };
  }

  /**
   * Genera el residuo de código transmedia de Universo Proiectio (Palabras Gemelas).
   * Formato de polaridad: PG-A-XXX:palabra (Niveles 0 al 10 en UPROTA).
   * Conecta con la contraparte PG-B-XXX:palabra en el libro/plataformas externas.
   */
  static obtenerCodigoTransmedia(nivel = 0) {
    const codigos = [
      'PG-A-084:uprota',       // Nivel 0: Punto Cero (Par: uprota / refugio)
      'PG-A-079:chui',         // Nivel 1: Cajones de Madera (Par: chui / fogon)
      'PG-A-080:elena',        // Nivel 2: Techo de Chapa (Par: elena / frecuencia)
      'PG-A-081:tuerto',       // Nivel 3: Huerto en Cajones (Par: tuerto / panel)
      'PG-A-085:deva',         // Nivel 4: Taller de Reparación (Par: deva / consola)
      'PG-A-086:cloto',        // Nivel 5: Fortaleza Energética (Par: cloto / hilo)
      'PG-A-089:rigel',        // Nivel 6: Taller de Restauración (Par: rigel / pandora)
      'PG-A-090:thorne',       // Nivel 7: Enclave Comercial (Par: thorne / vance)
      'PG-A-093:templarios',   // Nivel 8: Complejo Autosustentable (Par: templarios / juramento)
      'PG-A-096:sapiensia',    // Nivel 9: Santuario Comunitario (Par: sapiensia / mito)
      'PG-A-094:anigami'       // Nivel 10: Ciudadela Libre (Par: anigami / agadni)
    ];
    const idx = Math.min(codigos.length - 1, Math.max(0, nivel));
    return codigos[idx];
  }
}

