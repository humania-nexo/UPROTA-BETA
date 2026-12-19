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

export class DioramaEngine {
  static render(estado) {
    const nivel = estado.nivelRefugio || 0;
    const modulos = estado.modulosRefugioConstruidos || [];
    const bioenergia = estado.bioenergia || {};
    const radioActiva = estado.comunicacion?.fase >= 1;

    // Sprite de estructura base según nivel (Nivel 0 al 10)
    const spritesBase = [
      'assets/sprites/refugio/refugio_lvl0_punto_cero.png',
      'assets/sprites/refugio/refugio_lvl1_cajones.png',
      'assets/sprites/refugio/refugio_lvl2_techo.png',
      'assets/sprites/refugio/refugio_lvl3_huerto.png',
      'assets/sprites/refugio/refugio_lvl4_taller.png',
      'assets/sprites/refugio/refugio_lvl5_fortaleza.png',
      'assets/sprites/refugio/refugio_lvl6_taller_restauracion.png',
      'assets/sprites/refugio/refugio_lvl7_enclave_comercial.png',
      'assets/sprites/refugio/refugio_lvl8_complejo_autosustentable.png',
      'assets/sprites/refugio/refugio_lvl9_santuario_comunitario.png',
      'assets/sprites/refugio/refugio_lvl10_ciudadela_libre.png'
    ];
    const spriteBase = spritesBase[Math.min(spritesBase.length - 1, Math.max(0, nivel))];

    // Módulos activos
    const tieneFogon = nivel >= 1 || modulos.includes('fogon');
    const tieneHuerto = nivel >= 3 || modulos.includes('huerto_cajones');
    const tieneGallinero = nivel >= 4 || modulos.includes('gallinero_vertical');
    const tieneTaller = nivel >= 4 || modulos.includes('mesa_taller');
    const tieneEnergia = bioenergia.biciGeneradorConstruido || nivel >= 5 || modulos.includes('bici_generador');
    const tieneAntena = radioActiva || nivel >= 2 || modulos.includes('antena_radio');

    // Fase horaria dinámica (Amanecer, Mediodía, Crepúsculo, Noche)
    const fase = DioramaEngine.obtenerFaseHoraria();

    return `
      <div class="diorama-stage-container diorama-${fase.id}">
        <!-- BADGE FLOTANTE DE HORA LOCAL & FASE AMBIENTAL -->
        <div class="diorama-fase-badge">
          <span>${fase.icono}</span>
          <span>${fase.etiqueta}</span>
        </div>

        <!-- CAPA 1: ESTRUCTURA BASE -->
        <img src="${spriteBase}" alt="Estructura Base Refugio" class="diorama-layer diorama-base-layer">

        <!-- SLOT SUPERIOR: ANTENA DE TELECOMUNICACIONES -->
        ${tieneAntena ? `
          <div class="diorama-slot slot-antena" title="Antena de Radio Onda Corta (104.5 MHz)">
            <img src="assets/sprites/refugio/modulo_antena_mutil.png" alt="Antena" class="diorama-sprite-modulo sprite-antena">
          </div>
        ` : ''}

        <!-- SLOT IZQUIERDO: GALLINERO VERTICAL CON GALLINA ANIMADA -->
        ${tieneGallinero ? `
          <div class="diorama-slot slot-gallinero" title="Gallinero Vertical">
            <img src="assets/sprites/refugio/modulo_gallinero.png" alt="Gallinero" class="diorama-sprite-modulo">
            <div class="gallina-animada-frame" title="Gallina ponedora"></div>
          </div>
        ` : ''}

        <!-- SLOT INFERIOR IZQUIERDO: HUERTO EN CAJONES -->
        ${tieneHuerto ? `
          <div class="diorama-slot slot-huerto" title="Cajones de Cultivo y Siembra">
            <img src="assets/sprites/refugio/modulo_huerto_cajones.png" alt="Huerto" class="diorama-sprite-modulo">
          </div>
        ` : ''}

        <!-- SLOT DERECHO: MESA DE TRABAJO Y TALLER -->
        ${tieneTaller ? `
          <div class="diorama-slot slot-taller" title="Mesa de Carpintería y Herramientas">
            <img src="assets/sprites/refugio/modulo_mesa_taller.png" alt="Taller" class="diorama-sprite-modulo">
          </div>
        ` : ''}

        <!-- SLOT MEDIO DERECHO: BICI-GENERADOR -->
        ${tieneEnergia ? `
          <div class="diorama-slot slot-energia" title="Bici-Generador y Acumulador">
            <img src="assets/sprites/refugio/modulo_bici_generador.png" alt="Bici-Generador" class="diorama-sprite-modulo ${bioenergia.nivelCarga > 0 ? 'energia-activa' : ''}">
          </div>
        ` : ''}

        <!-- SLOT FRONTAL: FOGÓN CON LLAMA ANIMADA -->
        ${tieneFogon ? `
          <div class="diorama-slot slot-fogon" title="Fogón de Supervivencia">
            <img src="assets/sprites/refugio/modulo_fogon_piedras.png" alt="Fogón" class="diorama-sprite-modulo">
            <div class="fuego-animado-frame" title="Llama encendida"></div>
          </div>
        ` : ''}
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

