/**
 * Componente: Modal de Sabiduría Diaria (Don Chui y Biblia)
 * Aparece en el Paso 1 de apertura de la app si hay objetos activos.
 */

import { ilustracionEvento } from '../data/ilustraciones_eventos.js';
import { EventosSemanalesEngine } from '../mundo/eventos_semanales.js';
import { SabiduriaDiariaEngine } from '../mundo/sabiduria_diaria.js';
import { estadoApp } from '../core/estado.js';
import { CadenasEngine } from '../core/cadenas_engine.js';
import { fechaLocal } from '../core/fecha.js';
import { registrarHistorial, fechaMenos, esDiaria, tocaEnFecha, metaSemanal, hechasEnSemana, textoFrecuencia } from '../core/sendas_engine.js';
import { ModulosEngine } from '../mundo/modulos_desbloqueo.js';

export class ModalSabiduria {
  /**
   * Muestra la lectura del día de cada libro equipado (máx. 3), una por una.
   * Cada libro se muestra una sola vez por día local. Devuelve true si abrió la ventana.
   */
  static mostrarSiCorresponde() {
    const estado = estadoApp.datos;
    const activos = estado.objetosSabiduriaActivos || [];
    if (activos.length === 0) return false;

    const hoy = fechaLocal();
    const vistas = estado.sabiduriaVistaPorLibro || {};
    const items = activos
      .filter(id => vistas[id] !== hoy)
      .map(id => SabiduriaDiariaEngine.obtenerMensajeDelDia(id))
      .filter(Boolean);

    if (items.length === 0) return false;

    return this.abrirModal(items);
  }

  static abrirModal(items) {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return false;

    let indice = 0;

    const marcarVisto = async (objetoId) => {
      const hoy = fechaLocal();
      estadoApp.datos.sabiduriaVistaPorLibro = {
        ...(estadoApp.datos.sabiduriaVistaPorLibro || {}),
        [objetoId]: hoy
      };
      estadoApp.datos.sabiduriaVistoHoy = true;
      await estadoApp.guardar();
    };

    const cerrarTodo = () => modalContainer.classList.add('hidden');

    const pintar = () => {
      const data = items[indice];
      const colorPilar = data.pilar === 'espiritu' ? '#c084fc' : '#60a5fa';
      const progreso = items.length > 1 ? `Lectura ${indice + 1} de ${items.length}` : 'Lectura de hoy';

      modalContent.innerHTML = `
        <div class="sabiduria-modal-wrap" style="max-height: 85vh; overflow-y: auto;">
          <button class="modal-close-btn" id="btn-cerrar-sabiduria" aria-label="Saltar lectura">&times;</button>

          <div class="sabiduria-header" style="margin-bottom: 14px; display: flex; align-items: center; gap: 10px;">
            <div style="font-size: 2rem; line-height: 1;" aria-hidden="true">${data.icono}</div>
            <div class="sabiduria-titulos">
              <h2 style="margin: 0;">${data.nombreObjeto}</h2>
              <span style="font-size: 0.8rem; color: var(--text-muted);">${progreso}</span>
            </div>
          </div>

          <div class="card-yermo" style="background: rgba(0,0,0,0.45); border: 1px solid ${colorPilar}66; padding: 16px; margin-bottom: 16px;">
            <div class="sabiduria-referencia" style="font-size: 0.85rem; color: var(--oro-torta); font-family: var(--font-mono); margin-bottom: 8px;">
              ${data.mensaje.referencia}
            </div>
            <div class="sabiduria-texto" style="font-size: 1.05rem; color: #f8fafc; line-height: 1.6;">
              ${data.mensaje.texto}
            </div>
          </div>

          <button id="btn-confirmar-sabiduria" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 1rem; font-weight: bold;">
            ${data.botonTexto}
          </button>
          <button id="btn-ajustar-libros" class="btn-yermo-secondary" style="width: 100%; margin-top: 8px; padding: 8px; font-size: 0.85rem; background: transparent;">
            ⚙️ Elegir qué libros llevo
          </button>
        </div>
      `;

      // Confirmar (Amén / Leído…) y X cierran igual: la diferencia es de ritual, no de mecánica.
      const siguiente = async () => {
        await marcarVisto(data.objetoId);
        indice++;
        if (indice < items.length) {
          pintar();
        } else {
          cerrarTodo();
        }
      };

      modalContent.querySelector('#btn-confirmar-sabiduria')?.addEventListener('click', siguiente);
      modalContent.querySelector('#btn-cerrar-sabiduria')?.addEventListener('click', siguiente);
      modalContent.querySelector('#btn-ajustar-libros')?.addEventListener('click', async () => {
        await marcarVisto(data.objetoId);
        cerrarTodo();
        if (window.app && typeof window.app.cambiarTab === 'function' && estadoApp.datos.hogarDesbloqueado) {
          window.app.cambiarTab('hogar');
        }
      });
    };

    pintar();
    modalContainer.classList.remove('hidden');
    return true;
  }
}

/**
 * Ventana de visitas de NPC y eventos de la historia (CronologiaEngine).
 * Antes los eventos se calculaban pero nunca se mostraban.
 */
export class ModalEventoHistoria {
  static mostrarSiCorresponde() {
    const pendientes = estadoApp.datos.eventosPendientes || [];
    if (pendientes.length === 0) return false;

    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return false;

    let indice = 0;

    const pintar = () => {
      const ev = pendientes[indice];
      const ilustracion = ilustracionEvento(ev.id);
      modalContent.innerHTML = `
        <div class="info-modal-wrap" style="max-height: 85vh; overflow-y: auto; text-align: left;">
          ${ilustracion ? `<img src="${ilustracion}" alt="" style="display: block; width: 100%; aspect-ratio: 4 / 3; image-rendering: pixelated; border-radius: var(--radius-sm); margin-bottom: 12px; border: 1px solid var(--border-subtle);">` : ''}
          <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
            ${ev.icono ? `<img src="${ev.icono}" alt="" class="pixel-icon" style="width: 48px; height: 48px;">` : ''}
            <div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">${ev.npc || 'El Yermo'}</div>
              <h3 style="color: var(--oro-torta-glow); font-size: 1.1rem; margin: 0;">${ev.titulo}</h3>
            </div>
          </div>
          <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.55; margin-bottom: ${ev.cambios || ev.leccion ? '10px' : '16px'};">${ev.desc}</p>
          ${ev.cambios ? `<p style="font-size: 0.85rem; color: var(--oro-torta-glow); margin: 0 0 8px;">${ev.cambios}</p>` : ''}
          ${ev.leccion ? `<p style="font-size: 0.85rem; color: var(--text-muted); font-style: italic; margin: 0 0 16px;">${ev.leccion}</p>` : ''}
          ${ev.preparacion ? `
            <button id="btn-preparar-evento" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold; margin-bottom: 8px;" ${ev.preparacion.alcanza ? '' : 'disabled'}>
              ${ev.preparacion.etiqueta}
            </button>
            ${ev.preparacion.alcanza ? '' : '<p style="font-size: 0.8rem; color: var(--text-muted); margin: 0 0 8px;">Hoy no te alcanza para prepararte. No pasa nada: mañana lo enfrentas como puedas.</p>'}
          ` : ''}
          <button id="btn-continuar-evento" class="${ev.preparacion ? 'btn-yermo-secondary' : 'btn-yermo-primary'}" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">
            ${ev.preparacion ? 'Ahora no' : 'Continuar'}
          </button>
        </div>
      `;
      // Eventos semanales: la preparación se paga hoy y evita el costo de mañana
      modalContent.querySelector('#btn-preparar-evento')?.addEventListener('click', async () => {
        if (EventosSemanalesEngine.preparar(estadoApp.datos, ev.preparacion.eventoId)) {
          ev.preparacion = null;
          ev.desc += ' ✅ Listo, te preparaste. Mañana verás cómo te fue.';
          await estadoApp.guardar();
          pintar();
        }
      });
      modalContent.querySelector('#btn-continuar-evento')?.addEventListener('click', async () => {
        indice++;
        if (indice < pendientes.length) {
          pintar();
        } else {
          estadoApp.datos.eventosPendientes = [];
          await estadoApp.guardar();
          modalContainer.classList.add('hidden');
        }
      });
    };

    pintar();
    modalContainer.classList.remove('hidden');
    return true;
  }
}

export class TourGuiado {
  static pasoActual = 0;
  static overlayEl = null;

  static pasos = [];

  static todosLosPasos = [
    {
      selector: '.torta-container',
      titulo: 'Torta de Equilibrio',
      icono: 'assets/sprites/pilares/torta_dorada_badge.png',
      texto: 'Mide la armonía entre tus 4 pilares en las últimas 3 semanas. Sostener los cuatro activos desbloquea la Torta Dorada y bonos de expedición.'
    },
    {
      selector: '.sendas-list',
      titulo: 'Sendas Activas',
      icono: 'assets/sprites/mecanicas/mecanica_senda.png',
      texto: 'Tus hábitos positivos diarios. Toca el botón de check cada día. Cada pilar te da un don en el Yermo: fuerza, ingenio, ánimo o destreza.'
    },
    {
      selector: '.cadenas-list',
      titulo: 'Cadenas a Romper',
      icono: 'assets/sprites/mecanicas/cadena_firme.png',
      texto: 'Los malos hábitos a erradicar en 21 días. Toca la tarjeta cada noche para tu reporte sincero: día limpio o recaída con puente que tiembla.'
    },
    {
      selector: '.recursos-strip',
      titulo: 'Almacén de Recursos',
      icono: 'assets/sprites/recursos/recurso_provisiones.png',
      texto: 'Arriba ves lo vital: tu agua y tu comida. Los materiales (tablas, clavos, leña) están en el Refugio, y se consiguen saliendo a buscarlos.'
    },
    {
      selector: '.app-bottom-nav',
      titulo: 'Un Paso a la Vez',
      icono: 'assets/sprites/ui/tab_refugio.png',
      texto: () => ModulosEngine.textoGuiaNavegacion(estadoApp.datos)
    },
    {
      // Sugerir instalarla (idea del Director, dic 2026): desde el ícono no hay pestañas
      // repetidas que se pisen la partida, y el navegador cuida mejor los datos.
      selector: '#btn-centro-ayuda',
      condicion: () => !TourGuiado.estaInstalada(),
      titulo: 'Tenla en tu pantalla de inicio',
      icono: 'assets/sprites/ui/ico_info.png',
      texto: 'Instala UPROTA como una app: en Ayuda → Instalar. Se abre a pantalla completa, funciona sin internet y tu partida queda mejor protegida. Desde entonces ábrela solo con su ícono, no en pestañas del navegador.'
    }
  ];

  static async verificarYIniciar() {
    const perfil = estadoApp.datos.perfil;
    if (perfil.onboardingCompletado && !perfil.tourCompletado) {
      setTimeout(() => {
        this.iniciar();
      }, 700);
    }
  }

  static iniciar() {
    this.pasoActual = 0;
    if (window.app && typeof window.app.cambiarTab === 'function') {
      window.app.cambiarTab('tablon');
    }
    // Esperar a que no haya ninguna ventana abierta encima y contar solo los pasos
    // que existen hoy en pantalla (al empezar, la Torta y las Cadenas aún no están):
    // antes la guía saltaba de golpe al «4 / 5» (Director, dic 2026).
    let espera = 0;
    const arrancar = () => {
      const modal = document.getElementById('modal-container');
      if (modal && !modal.classList.contains('hidden') && espera < 40) {
        espera++;
        setTimeout(arrancar, 300);
        return;
      }
      this.pasos = TourGuiado.todosLosPasos.filter(p => (!p.condicion || p.condicion()) && document.querySelector(p.selector));
      this.pasoActual = 0;
      this.crearOverlay();
      this.mostrarPaso(this.pasoActual);
    };
    setTimeout(arrancar, 300);
  }

  static crearOverlay() {
    if (this.overlayEl) this.overlayEl.remove();

    this.overlayEl = document.createElement('div');
    this.overlayEl.className = 'tour-overlay';
    this.overlayEl.style.opacity = '1';
    this.overlayEl.innerHTML = `
      <div class="tour-spotlight-box" id="tour-spotlight"></div>
      <div class="tour-tooltip-card" id="tour-tooltip"></div>
    `;
    document.body.appendChild(this.overlayEl);
  }

  static mostrarPaso(index, reintentos = 0) {
    if (index >= this.pasos.length) {
      this.finalizar();
      return;
    }

    if (!this.overlayEl) {
      this.crearOverlay();
    }

    const paso = this.pasos[index];
    const targetEl = document.querySelector(paso.selector);
    const spotlight = this.overlayEl.querySelector('#tour-spotlight');
    const tooltip = this.overlayEl.querySelector('#tour-tooltip');

    if (!targetEl) {
      if (reintentos < 3) {
        setTimeout(() => this.mostrarPaso(index, reintentos + 1), 300);
        return;
      }
      this.pasoActual++;
      this.mostrarPaso(this.pasoActual);
      return;
    }

    try {
      // Salto inmediato (no "smooth"): así la medición de abajo ya ve la posición final
      targetEl.scrollIntoView({ behavior: 'auto', block: 'center' });
    } catch (e) {}

    setTimeout(() => {
      const rect = targetEl.getBoundingClientRect();
      const padding = 8;
      const altoVisible = window.visualViewport ? window.visualViewport.height : window.innerHeight;

      // Recortar el recuadro a la pantalla (hay elementos más altos que el celular)
      const top = Math.max(4, rect.top - padding);
      const bottom = Math.min(altoVisible - 4, rect.bottom + padding);
      spotlight.style.top = `${top}px`;
      spotlight.style.left = `${Math.max(4, rect.left - padding)}px`;
      spotlight.style.width = `${Math.min(window.innerWidth - 8, rect.width + padding * 2)}px`;
      spotlight.style.height = `${Math.max(0, bottom - top)}px`;

      // La tarjeta se ancla arriba o abajo de la pantalla, del lado contrario al elemento,
      // respetando las barras del sistema. Nunca queda fuera de la vista.
      const centroElemento = (top + bottom) / 2;
      const tooltipArriba = centroElemento > altoVisible / 2;
      const esUltimo = index === this.pasos.length - 1;

      tooltip.innerHTML = `
        <div class="tour-tooltip-header">
          <div class="tour-tooltip-title">
            <img src="${paso.icono}" alt="" class="pixel-icon icon-20">
            <span>${paso.titulo}</span>
          </div>
          <span class="tour-tooltip-step">${index + 1} / ${this.pasos.length}</span>
        </div>
        <p class="tour-tooltip-body">${typeof paso.texto === 'function' ? paso.texto() : paso.texto}</p>
        <div class="tour-tooltip-actions">
          <button id="btn-tour-saltar" class="btn-yermo-secondary" style="padding: 8px 12px; font-size: 0.8rem; color: var(--text-muted);">
            Saltar guía
          </button>
          <button id="btn-tour-siguiente" class="btn-yermo-primary" style="padding: 10px 16px; font-size: 0.9rem;">
            ${esUltimo ? '¡Comenzar! ➔' : 'Siguiente ➔'}
          </button>
        </div>
      `;

      tooltip.style.left = '50%';
      tooltip.style.transform = 'translateX(-50%)';

      if (tooltipArriba) {
        tooltip.style.bottom = 'auto';
        tooltip.style.top = 'calc(env(safe-area-inset-top) + 12px)';
      } else {
        tooltip.style.top = 'auto';
        tooltip.style.bottom = 'calc(env(safe-area-inset-bottom) + 12px)';
      }

      tooltip.querySelector('#btn-tour-saltar').addEventListener('click', () => this.finalizar());
      tooltip.querySelector('#btn-tour-siguiente').addEventListener('click', () => {
        this.pasoActual++;
        this.mostrarPaso(this.pasoActual);
      });
    }, 60);
  }

  /** ¿Se abrió desde el ícono instalado y no desde una pestaña del navegador? */
  static estaInstalada() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }

  static async finalizar() {
    if (this.overlayEl) {
      this.overlayEl.style.opacity = '0';
      setTimeout(() => {
        if (this.overlayEl) this.overlayEl.remove();
        this.overlayEl = null;
      }, 300);
    }

    estadoApp.datos.perfil.tourCompletado = true;
    await estadoApp.guardar();
  }
}

if (typeof window !== 'undefined') {
  window.TourGuiado = TourGuiado;
}

export class ModalBitacoraMatutina {
  static mostrarSiCorresponde() {
    const estado = estadoApp.datos;
    const hoy = fechaLocal();

    // Solo si completó onboarding y hay bitácora pendiente o cambió el día
    if (!estado.perfil.onboardingCompletado) return false;

    if (estado.bitacoraPendienteAyer || (estado.fechaUltimaBitacora && estado.fechaUltimaBitacora < hoy)) {
      // Solo preguntamos por lo que quedó sin marcar ayer. Si no hay nada, se sella solo.
      const pendientes = (estado.sendas || []).filter(s => ModalBitacoraMatutina.preguntarPor(s));
      if (pendientes.length === 0) {
        this.sellar({}, {});
        return false;
      }
      this.abrirModal();
      return true;
    }
    return false;
  }

  static abrirModal() {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return;

    const estado = estadoApp.datos;
    const sendas = estado.sendas || [];
    const cadenas = estado.cadenas || [];

    // Respuestas temporales
    const respuestasSendas = {};
    sendas.forEach((s, idx) => {
      // Si ya la marcó en el Tablón ayer, viene marcada
      respuestasSendas[idx] = !!s.cumplidaHoy;
    });

    const respuestasCadenas = {};
    cadenas.forEach((c, idx) => {
      respuestasCadenas[idx] = 'libre';
    });

    modalContent.innerHTML = `
      <div class="modal-crear-wrap" style="max-height: 85vh; overflow-y: auto;">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
          <img src="assets/sprites/pilares/pilar_mente.png" alt="Bitácora" class="pixel-icon icon-24">
          <h3 style="font-size: 1.15rem; color: var(--oro-torta-glow); margin: 0;">
            ¿Se te olvidó marcar algo ayer?
          </h3>
        </div>
        <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 14px; line-height: 1.4;">
          Amanecer en el Refugio. Estas sendas quedaron sin marcar ayer: si las hiciste, tócalas. Si no, no pasa nada, hoy es un día nuevo.
        </p>

        <!-- SECCIÓN 1: SENDAS DE AYER -->
        <div style="margin-bottom: 16px;">
          <div style="font-size: 0.82rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
            <img src="assets/sprites/mecanicas/mecanica_senda.png" alt="Sendas" class="pixel-icon icon-16">
            <span>Sendas sin marcar:</span>
          </div>
          
          <div style="display: flex; flex-direction: column; gap: 8px;">
            ${sendas.map((s, idx) => !ModalBitacoraMatutina.preguntarPor(s) ? '' : `
              <div class="card-yermo item-senda-bitacora" data-sidx="${idx}" style="display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; cursor: pointer; border: 1px solid var(--border-subtle);">
                <div style="display: flex; align-items: center; gap: 8px;">
                  <img src="${s.icono || 'assets/sprites/mecanicas/mecanica_senda.png'}" alt="Icono" class="emoji-pixel" style="width: 20px; height: 20px;">
                  <div>
                    <div style="font-size: 0.82rem; color: var(--text-primary); font-weight: 600;">${s.nombreLore || s.nombre}</div>
                    ${s.accionReal ? `<div style="font-size: 0.72rem; color: #fed7aa;">${s.accionReal}</div>` : ''}
                    ${esDiaria(s) ? '' : `<div style="font-size: 0.7rem; color: #93c5fd;">🗓️ ${textoFrecuencia(s)}: solo si la hiciste</div>`}
                  </div>
                </div>
                <button type="button" class="btn-check-item btn-toggle-senda-bitacora ${respuestasSendas[idx] ? 'checked' : ''}" data-sidx="${idx}" style="width: 28px; height: 28px;">${respuestasSendas[idx] ? '<img src="assets/sprites/ui/ico_check_ok.png" alt="OK" class="pixel-icon icon-16">' : ''}</button>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- SECCIÓN 2: CADENAS DE AYER (solo si ya hay Cadenas: antes de desbloquearlas
             no se mencionan, para no confundir a quien empieza; Director, dic 2026) -->
        ${cadenas.length === 0 ? '' : `<div style="margin-bottom: 18px;">
          <div style="font-size: 0.82rem; font-weight: 700; color: var(--text-primary); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
            <img src="assets/sprites/mecanicas/cadena_firme.png" alt="Cadenas" class="pixel-icon icon-16">
            <span>Cadenas (opcional):</span>
          </div>
          <p style="font-size: 0.74rem; color: var(--text-muted); margin: 0 0 8px; line-height: 1.4;">Ayer cuenta como día libre. Solo si tuviste un tropiezo, márcalo con honestidad: un tropiezo no es una caída.</p>

          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${cadenas.every(c => c.reportadaHoy) ? '<div style="font-size: 0.76rem; color: var(--text-muted);">Nada pendiente.</div>' : cadenas.map((c, idx) => c.reportadaHoy ? '' : `
              <div class="card-yermo" style="padding: 8px 10px; border: 1px solid var(--border-subtle);">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                  <img src="${c.icono || 'assets/sprites/mecanicas/cadena_firme.png'}" alt="Icono" class="emoji-pixel" style="width: 20px; height: 20px;">
                  <div>
                    <div style="font-size: 0.82rem; color: var(--text-primary); font-weight: 600;">${c.nombreLore || c.nombre}</div>
                    ${c.accionReal ? `<div style="font-size: 0.72rem; color: #fca5a5;">${c.accionReal}</div>` : ''}
                  </div>
                </div>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn-opcion-cadena-bitacora active-libre" data-cidx="${idx}" data-val="libre" style="flex: 1; padding: 6px 4px; font-size: 0.74rem; border-radius: var(--radius-sm); border: 1px solid #22c55e; background: rgba(34, 197, 94, 0.2); color: #86efac; cursor: pointer;">
                    ✅ Día Libre (+1)
                  </button>
                  <button type="button" class="btn-opcion-cadena-bitacora" data-cidx="${idx}" data-val="recaida" style="flex: 1; padding: 6px 4px; font-size: 0.74rem; border-radius: var(--radius-sm); border: 1px solid rgba(239, 68, 68, 0.4); background: rgba(0,0,0,0.3); color: var(--text-muted); cursor: pointer;">
                    ⚠️ Tuve un tropiezo
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>`}

        <button id="btn-sellar-bitacora" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.9rem; display: flex; align-items: center; justify-content: center; gap: 8px;">
          <img src="assets/sprites/ui/ico_check_ok.png" alt="OK" class="pixel-icon icon-16">
          <span>Listo, empezar el día</span>
        </button>
      </div>
    `;

    // Vincular toggle de Sendas
    modalContent.querySelectorAll('.item-senda-bitacora, .btn-toggle-senda-bitacora').forEach(el => {
      el.addEventListener('click', () => {
        const sidx = el.getAttribute('data-sidx');
        const btn = modalContent.querySelector(`.btn-toggle-senda-bitacora[data-sidx="${sidx}"]`);
        respuestasSendas[sidx] = !respuestasSendas[sidx];
        if (respuestasSendas[sidx]) {
          btn.classList.add('checked');
          btn.innerHTML = '<img src="assets/sprites/ui/ico_check_ok.png" alt="OK" class="pixel-icon icon-16">';
        } else {
          btn.classList.remove('checked');
          btn.innerHTML = '';
        }
      });
    });

    // Vincular opciones de Cadenas
    modalContent.querySelectorAll('.btn-opcion-cadena-bitacora').forEach(btn => {
      btn.addEventListener('click', () => {
        const cidx = btn.getAttribute('data-cidx');
        const val = btn.getAttribute('data-val');
        respuestasCadenas[cidx] = val;

        const container = btn.closest('.card-yermo');
        container.querySelectorAll('.btn-opcion-cadena-bitacora').forEach(b => {
          b.style.background = 'rgba(0,0,0,0.3)';
          b.style.borderColor = 'var(--border-subtle)';
          b.style.color = 'var(--text-muted)';
        });

        if (val === 'libre') {
          btn.style.background = 'rgba(34, 197, 94, 0.2)';
          btn.style.borderColor = '#22c55e';
          btn.style.color = '#86efac';
        } else {
          btn.style.background = 'rgba(239, 68, 68, 0.2)';
          btn.style.borderColor = '#ef4444';
          btn.style.color = '#fca5a5';
        }
      });
    });

    // Sellar Bitácora
    modalContent.querySelector('#btn-sellar-bitacora').addEventListener('click', async () => {
      await ModalBitacoraMatutina.sellar(respuestasSendas, respuestasCadenas);
      modalContainer.classList.add('hidden');
      // El informe de expedición pendiente lo abre la cola de apertura (app.js) después de esta ventana.
    });

    modalContainer.classList.remove('hidden');
  }
  /**
   * Cierra el día anterior. respuestasSendas[idx] = true si la hizo; las sendas ya marcadas en el Tablón
   * cuentan aunque no vengan en respuestas. Las cadenas cuentan como día libre salvo tropiezo declarado.
   */
  /**
   * ¿Preguntar por esta senda en el repaso? Las diarias y las de día fijo que tocaban
   * ayer, sí. Las flexibles (N por semana), solo si aún no llegan a su meta semanal.
   */
  static preguntarPor(s) {
    if (s.cumplidaHoy) return false;
    if (esDiaria(s)) return true;
    const ayer = fechaMenos(fechaLocal(), 1);
    if ((s.tipoFrecuencia || s.frecuencia) === 'dias_fijos' && Array.isArray(s.diasFijos) && s.diasFijos.length) return tocaEnFecha(s, ayer);
    return hechasEnSemana(s, ayer) < metaSemanal(s);
  }

  static async sellar(respuestasSendas, respuestasCadenas) {
    const sendas = estadoApp.datos.sendas || [];
    const cadenas = estadoApp.datos.cadenas || [];
    sendas.forEach((s, idx) => { if (s.cumplidaHoy) respuestasSendas[idx] = true; });
      // 1. Procesar Sendas
      const ayer = fechaMenos(fechaLocal(), 1);
      sendas.forEach((s, idx) => {
        const cumplida = !!respuestasSendas[idx];
        const yaContada = !!s.cumplidaHoy; // marcada en el Tablón: ya sumó su día
        registrarHistorial(s, ayer, cumplida);
        if (cumplida && yaContada) {
          // Nada que sumar: ya se contó al marcarla
        } else if (cumplida) {
          s.diasCumplidos = (s.diasCumplidos || 0) + 1;
          s.diasTotales = (s.diasTotales || 0) + 1;
          s.rachaActual = (s.rachaActual || 0) + 1;
          s.mejorRacha = Math.max(s.mejorRacha || 0, s.rachaActual);
          s.fallosSeguidos = 0; // las sendas ya no regalan materiales (ver js/mundo/dones_pilares.js)
        } else if (!esDiaria(s) && !tocaEnFecha(s, ayer)) {
          // Senda de pocas veces por semana: un día sin hacerla no es una falla (Director, dic 2026)
          if (yaContada) {
            s.diasCumplidos = Math.max(0, (s.diasCumplidos || 1) - 1);
            s.diasTotales = Math.max(0, (s.diasTotales || 1) - 1);
          }
        } else {
          if (yaContada) {
            // La marcó, pero al final no la hizo: deshacer lo sumado
            s.diasCumplidos = Math.max(0, (s.diasCumplidos || 1) - 1);
            s.diasTotales = Math.max(0, (s.diasTotales || 1) - 1);
          }
          s.diasFallados = (s.diasFallados || 0) + 1;
          s.diasTotales = (s.diasTotales || 0) + 1;
          // Nunca fallar dos veces: la primera falla se perdona, la segunda seguida reinicia la racha
          const primeraFalla = (s.fallosSeguidos || 0) === 0;
          s.fallosSeguidos = (s.fallosSeguidos || 0) + 1;
          if (!primeraFalla) s.rachaActual = 0;
        }
        s.tasaFallos = s.diasTotales > 0 ? (s.diasFallados || 0) / s.diasTotales : 0;
        s.cumplidaHoy = false;
        s.bonoRegreso = false;
        delete s.fallosPrevios;
      });

      // 2. Procesar Cadenas
      let activarHogar = false;
      cadenas.forEach((c, idx) => {
        if (c.reportadaHoy) { c.reportadaHoy = false; return; } // ya se registró en el Tablón
        const huboRecaida = respuestasCadenas[idx] === 'recaida';
        const res = CadenasEngine.registrarDia(c, huboRecaida);
        estadoApp.datos.cadenas[idx] = res.cadena;
        c.reportadaHoy = false;
        if (res.activarHogar) activarHogar = true;
      });

      if (activarHogar) {
        estadoApp.datos.hogarDesbloqueado = true;
      }

      // 3. Marcar bitácora completada
      const hoy = fechaLocal();
      estadoApp.datos.bitacoraPendienteAyer = false;
      estadoApp.datos.fechaUltimaBitacora = hoy;
      estadoApp.datos.ultimaFechaAcceso = hoy;

      await estadoApp.guardar();
  }
}



