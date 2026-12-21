/**
 * Archivo Principal de Entrada (Bootstrap y Orquestación) — UPROTA (versión en js/core/version.js)
 */

import { estadoApp } from './core/estado.js';
import { UPROTA_VERSION } from './core/version.js';
import { audioProcedural } from './core/audio_procedural.js';
import { VistaTablon } from './modulos/vista_tablon.js';
import { VistaRefugio } from './modulos/vista_refugio.js';
import { VistaMisiones } from './modulos/vista_misiones.js';
import { VistaComunicacion } from './modulos/vista_comunicacion.js';
import { VistaHogar } from './modulos/vista_hogar.js';
import { ModalSabiduria, TourGuiado, ModalBitacoraMatutina, ModalEventoHistoria } from './modulos/modal_sabiduria.js';
import { ModalSaludo, ModalCachorro, ModalPersonasEspeciales } from './modulos/modal_lazos.js';
import { ModalDilemaLutier } from './modulos/modal_lutier.js';
import { ModalLibro } from './modulos/modal_libro.js';
import { ModalRecordatorioRespaldo } from './modulos/modal_recordatorio_respaldo.js';
import { modoPrueba } from './core/modo_prueba.js';
import { ModalDespedida } from './modulos/modal_despedida.js';
import { ModalVisitaNecesitada } from './modulos/modal_visita.js';
import { ModalPaqueteAyuda, ModalVendedorEnclave } from './modulos/modal_tratos.js';
import { ModalFuncionNueva } from './modulos/modal_funcion_nueva.js';
import { ColaModales } from './modulos/cola_modales.js';
import { ModalModuloNuevo } from './modulos/modal_modulo_nuevo.js';
import { ModalHidratacion } from './modulos/modal_hidratacion.js';
import { HidratacionEngine } from './mundo/hidratacion.js';
import { ModulosEngine } from './mundo/modulos_desbloqueo.js';
import { CuadernoEngine } from './mundo/cuaderno_refugio.js';
import { ModalOnboarding } from './modulos/modal_onboarding.js';
import { ModalCentroAyuda } from './modulos/modal_centro_ayuda.js';
import { SplashScreen } from './modulos/splash_screen.js';

class App {
  constructor() {
    this.tabActual = 'tablon';
    this.vistas = {};
  }

  async iniciar() {
    console.log(`Iniciando UPROTA v${UPROTA_VERSION} (SAPIENSIA Clan)...`);

    // Inicializar listener de instalación PWA
    ModalCentroAyuda.init();
    // Pedir al navegador que no borre los datos de la partida por falta de espacio
    try { navigator.storage?.persist?.(); } catch (e) {}

    // Instanciar vistas
    this.vistas = {
      tablon: new VistaTablon(document.getElementById('vista-tablon')),
      refugio: new VistaRefugio(document.getElementById('vista-refugio')),
      misiones: new VistaMisiones(document.getElementById('vista-misiones')),
      comunicacion: new VistaComunicacion(document.getElementById('vista-comunicacion')),
      hogar: new VistaHogar(document.getElementById('vista-hogar'))
    };

    // Exponer app globalmente
    window.app = this;

    // Vincular navegación
    this.vincularNavegacion();

    // Inicializar IndexedDB y suscribir vistas al estado central
    await estadoApp.inicializar();
    estadoApp.suscribir((estado) => this.actualizarVistas(estado));

    // Sonido: respetar el silencio guardado y pausar al pasar a segundo plano
    audioProcedural.setSilenciado(!!estadoApp.datos.audioSilenciado);
    audioProcedural.vincularVisibilidad();
    window.addEventListener('uprota-audio-cambio', () => this.actualizarBotonesAudio());
    this.actualizarBotonesAudio();

    // Desplegar Secuencia Cinemática de Apertura (SAPIENSIA Clan + UPROTA)
    SplashScreen.mostrarSiEsNecesario(() => {
      this.secuenciaDeApertura().then(() => {
        // Verificar si corresponde el Tour Guiado (usa su propio overlay)
        TourGuiado.verificarYIniciar();
      });
    });

    // Si la app queda abierta (o en segundo plano) y cambia el día, procesarlo al volver
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.revisarCambioDeDia();
    });
    setInterval(() => {
      if (document.visibilityState === 'visible') this.revisarCambioDeDia();
    }, 60 * 1000);

    // Registrar Service Worker
    this.registrarServiceWorker();
  }

  /**
   * Ventanas al abrir la app, una por una (antes se abrían todas a la vez y se pisaban).
   * Orden: onboarding → saludo de Don Chui → bitácora de ayer → informe de expedición → visitas de NPC
   * → cachorro → personas especiales → pestaña nueva → función nueva → agua → lecturas del día.
   */
  secuenciaDeApertura() {
    return ColaModales.ejecutar([
      () => ModalOnboarding.mostrarSiEsNecesario(),
      () => ModalSaludo.mostrarSiCorresponde(),
      () => ModalBitacoraMatutina.mostrarSiCorresponde(),
      () => {
        const informe = estadoApp.datos.informeMisionPendiente;
        const vistaMisiones = this.vistas.misiones;
        if (!informe || !vistaMisiones) return false;
        vistaMisiones.mostrarModalInforme(informe);
        return true;
      },
      () => ModalEventoHistoria.mostrarSiCorresponde(),
      () => ModalDilemaLutier.mostrarSiCorresponde(),
      () => ModalLibro.mostrarSiCorresponde(),
      () => ModalDespedida.mostrarSiCorresponde(),
      () => ModalVisitaNecesitada.mostrarSiCorresponde(),
      () => ModalVendedorEnclave.mostrarSiCorresponde(),
      () => ModalPaqueteAyuda.mostrarSiCorresponde(),
      () => ModalCachorro.mostrarSiCorresponde(),
      () => ModalPersonasEspeciales.mostrarSiCorresponde(),
      () => ModalModuloNuevo.mostrarSiCorresponde(),
      () => ModalFuncionNueva.mostrarSiCorresponde(),
      () => ModalRecordatorioRespaldo.mostrarSiCorresponde(),
      () => ModalHidratacion.mostrarSiCorresponde(),
      () => ModalSabiduria.mostrarSiCorresponde()
    ]);
  }

  revisarCambioDeDia() {
    if (ColaModales.enCurso) return;
    if (estadoApp.verificarCambioDeDia()) {
      this.secuenciaDeApertura();
    }
  }

  vincularNavegacion() {
    const botones = document.querySelectorAll('[data-tab]');
    botones.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        this.cambiarTab(tab);
      });
    });

    const btnHogarTop = document.getElementById('btn-ir-hogar-top');
    if (btnHogarTop) {
      btnHogarTop.addEventListener('click', () => this.cambiarTab('hogar'));
    }

    const btnPortalClan = document.getElementById('btn-portal-clan-top');
    if (btnPortalClan) {
      btnPortalClan.addEventListener('click', () => {
        audioProcedural.playClick();
      });
    }

    const btnAmbiente = document.getElementById('btn-ambiente-top');
    if (btnAmbiente) {
      btnAmbiente.addEventListener('click', async () => {
        // La Calma (paisajes de sonido) llega con la radio (Director, dic 2026).
        // Antes de eso el botón solo enciende o silencia los sonidos de la app.
        if (!CuadernoEngine.calmaDisponible(estadoApp.datos)) {
          await this.alternarSilencio(!audioProcedural.silenciado);
          if (!audioProcedural.silenciado) audioProcedural.playClick();
          return;
        }
        this.mostrarModalAmbienteSonoro();
      });
    }

    const btnCentroAyuda = document.getElementById('btn-centro-ayuda');
    if (btnCentroAyuda) {
      btnCentroAyuda.addEventListener('click', () => {
        ModalCentroAyuda.abrir('sobre');
      });
    }

    const btnGuia = document.getElementById('btn-abrir-guia');
    if (btnGuia) {
      btnGuia.addEventListener('click', () => {
        TourGuiado.iniciar();
      });
    }
  }

  mostrarModalAmbienteSonoro() {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return;

    const activo = audioProcedural.getAmbienteActivo();

    modalContent.innerHTML = `
      <div class="info-modal-wrap" style="text-align: left; padding: 18px 14px;">
        <button class="modal-close-btn" id="btn-cerrar-modal-ambiente" style="position: absolute; top: 12px; right: 12px;">&times;</button>
        
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
          <img src="assets/sprites/emojis/emociones/emoji_fuego_ardiente.png" alt="Ambiente" class="pixel-icon icon-24">
          <h3 style="color: var(--oro-torta-glow); font-size: 1.05rem; margin: 0;">Sonido y Paisajes de Calma</h3>
        </div>
        <p style="font-size: 0.78rem; color: var(--text-secondary); line-height: 1.4; margin-bottom: 12px;">
          Tu radio también sintoniza paisajes tranquilos: para meditar, leer, estudiar o calmar la mente antes de dormir.
        </p>

        <!-- SELECCIÓN DE PAISAJE -->
        <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 14px;">
          <button class="btn-ambiente-card" data-tipo="fogon" style="display: flex; align-items: center; gap: 10px; padding: 10px; background: ${activo === 'fogon' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(0,0,0,0.4)'}; border: 1px solid ${activo === 'fogon' ? '#f59e0b' : 'var(--border-subtle)'}; border-radius: var(--radius-sm); color: #fff; cursor: pointer; text-align: left; width: 100%;">
            <span style="font-size: 1.4rem;">🪵</span>
            <div>
              <strong style="font-size: 0.84rem; color: #fef08a; display: block;">El Fogón de Mezquite</strong>
              <span style="font-size: 0.72rem; color: var(--text-muted);">Zumbido térmico cálido y crepitar estocástico de brasas.</span>
            </div>
          </button>

          <button class="btn-ambiente-card" data-tipo="lluvia" style="display: flex; align-items: center; gap: 10px; padding: 10px; background: ${activo === 'lluvia' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(0,0,0,0.4)'}; border: 1px solid ${activo === 'lluvia' ? '#38bdf8' : 'var(--border-subtle)'}; border-radius: var(--radius-sm); color: #fff; cursor: pointer; text-align: left; width: 100%;">
            <span style="font-size: 1.4rem;">🌧️</span>
            <div>
              <strong style="font-size: 0.84rem; color: #bae6fd; display: block;">Lluvia en Techo de Lámina</strong>
              <span style="font-size: 0.72rem; color: var(--text-muted);">Cortina continua y gotas suaves amortiguadas.</span>
            </div>
          </button>

          <button class="btn-ambiente-card" data-tipo="radio_portadora" style="display: flex; align-items: center; gap: 10px; padding: 10px; background: ${activo === 'radio_portadora' ? 'rgba(168, 85, 247, 0.2)' : 'rgba(0,0,0,0.4)'}; border: 1px solid ${activo === 'radio_portadora' ? '#a855f7' : 'var(--border-subtle)'}; border-radius: var(--radius-sm); color: #fff; cursor: pointer; text-align: left; width: 100%;">
            <span style="font-size: 1.4rem;">📻</span>
            <div>
              <strong style="font-size: 0.84rem; color: #e9d5ff; display: block;">Portadora Calma 104.5 MHz</strong>
              <span style="font-size: 0.72rem; color: var(--text-muted);">Zumbido analógico de onda corta y aislamiento total.</span>
            </div>
          </button>
        </div>

        <!-- TEMPORIZADOR POMODORO -->
        <div style="margin-bottom: 14px; background: rgba(0,0,0,0.3); padding: 10px; border-radius: var(--radius-sm);">
          <label style="font-size: 0.74rem; color: var(--text-secondary); display: block; margin-bottom: 6px;">
            ⏱️ Temporizador de Apagado Automático:
          </label>
          <div style="display: flex; gap: 6px;">
            <button class="btn-timer-opt" data-min="0" style="flex: 1; padding: 6px 4px; font-size: 0.72rem; background: var(--bg-surface); border: 1px solid var(--oro-torta); color: #fff; border-radius: var(--radius-sm); cursor: pointer;">Continuo</button>
            <button class="btn-timer-opt" data-min="25" style="flex: 1; padding: 6px 4px; font-size: 0.72rem; background: var(--bg-surface); border: 1px solid var(--border-subtle); color: #fff; border-radius: var(--radius-sm); cursor: pointer;">25 min (Pomodoro)</button>
            <button class="btn-timer-opt" data-min="45" style="flex: 1; padding: 6px 4px; font-size: 0.72rem; background: var(--bg-surface); border: 1px solid var(--border-subtle); color: #fff; border-radius: var(--radius-sm); cursor: pointer;">45 min (Estudio)</button>
          </div>
        </div>

        <button id="btn-silencio-general" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.9rem; margin-bottom: 10px; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; border-radius: var(--radius-sm);" aria-pressed="${audioProcedural.silenciado ? 'true' : 'false'}">
          ${audioProcedural.silenciado ? '🔊 Activar el sonido de la app' : '🔇 Silenciar todo (efectos y paisajes)'}
        </button>

        ${activo ? `
          <button id="btn-detener-ambiente" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.82rem; border-color: #ef4444; color: #fca5a5; font-weight: bold; cursor: pointer; border-radius: var(--radius-sm);">
            ⏹️ Detener Paisaje Sonoro
          </button>
        ` : ''}
      </div>
    `;

    modalContainer.classList.remove('hidden');

    let duracionSeleccionada = 0;

    modalContent.querySelectorAll('.btn-timer-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        modalContent.querySelectorAll('.btn-timer-opt').forEach(b => b.style.borderColor = 'var(--border-subtle)');
        btn.style.borderColor = 'var(--oro-torta)';
        duracionSeleccionada = parseInt(btn.dataset.min || '0', 10);
      });
    });

    modalContent.querySelectorAll('.btn-ambiente-card').forEach(card => {
      card.addEventListener('click', () => {
        const tipo = card.dataset.tipo;
        // Elegir un paisaje es pedir sonido: si estaba silenciado, se reactiva
        if (audioProcedural.silenciado) this.alternarSilencio(false);
        audioProcedural.startAmbienteProcedural(tipo, duracionSeleccionada);
        modalContainer.classList.add('hidden');
        audioProcedural.playClick();
      });
    });

    modalContent.querySelector('#btn-silencio-general')?.addEventListener('click', async () => {
      await this.alternarSilencio(!audioProcedural.silenciado);
      modalContainer.classList.add('hidden');
    });

    modalContent.querySelector('#btn-detener-ambiente')?.addEventListener('click', () => {
      audioProcedural.stopAmbienteProcedural();
      modalContainer.classList.add('hidden');
    });

    modalContent.querySelector('#btn-cerrar-modal-ambiente')?.addEventListener('click', () => {
      modalContainer.classList.add('hidden');
      audioProcedural.playClick();
    });
  }

  actualizarBotonesAudio() {
    const silenciado = audioProcedural.silenciado;
    const ambiente = audioProcedural.getAmbienteActivo();
    const ico = document.getElementById('ico-sonido-top');
    if (ico) ico.textContent = silenciado ? '🔇' : '🔊';
    const nombres = { fogon: 'Fogón', lluvia: 'Lluvia', radio_portadora: 'Radio' };
    const txt = document.getElementById('txt-ambiente-top');
    const calma = CuadernoEngine.calmaDisponible(estadoApp.datos);
    if (txt) {
      txt.textContent = ambiente ? `${nombres[ambiente] || 'Sonando'} ⏹` : (silenciado ? 'Silencio' : 'Calma');
      // Sin radio todavía: solo el icono (encender o silenciar), sin la palabra Calma
      txt.style.display = (calma || ambiente) ? '' : 'none';
    }
    const btn = document.getElementById('btn-ambiente-top');
    if (btn) {
      const etiqueta = calma ? 'Sonido: paisajes de calma (fogón, lluvia, radio) y silenciar' : (silenciado ? 'Activar el sonido de la app' : 'Silenciar los sonidos de la app');
      btn.title = etiqueta;
      btn.setAttribute('aria-label', etiqueta);
    }
  }

  async alternarSilencio(valor) {
    audioProcedural.setSilenciado(valor);
    estadoApp.datos.audioSilenciado = valor;
    await estadoApp.guardar();
    this.avisarSonido(valor);
  }

  /**
   * Aviso breve al silenciar o activar el sonido. El silencio se guarda y apaga
   * también la música de la apertura, así que la persona debe saber que lo hizo
   * (el Director notó la apertura muda sin saber por qué, dic 2026).
   */
  avisarSonido(silenciado) {
    document.getElementById('aviso-sonido')?.remove();
    const aviso = document.createElement('div');
    aviso.id = 'aviso-sonido';
    aviso.setAttribute('role', 'status');
    aviso.textContent = silenciado
      ? '🔇 Sonido apagado. Toca 🔇 arriba para volver a encenderlo.'
      : '🔊 Sonido encendido.';
    aviso.style.cssText = 'position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:9999;' +
      'background:#1c1917;color:#fafaf9;border:1px solid #57534e;border-radius:8px;padding:8px 14px;' +
      'font-size:0.85rem;max-width:90vw;text-align:center;box-shadow:0 4px 12px rgba(0,0,0,.4)';
    document.body.appendChild(aviso);
    setTimeout(() => aviso.remove(), 3500);
  }

  /** Resalta una pestaña recién abierta hasta que la persona la visite. */
  marcarTabNueva(tab) {
    document.querySelector(`.nav-tab-btn[data-tab="${tab}"]`)?.classList.add('tab-nueva');
  }

  cambiarTab(nuevoTab) {
    // Pestañas aún no abiertas por la historia: quedarse en el Tablón
    if (!ModulosEngine.disponible(estadoApp.datos, nuevoTab)) nuevoTab = 'tablon';
    document.querySelector(`.nav-tab-btn[data-tab="${nuevoTab}"]`)?.classList.remove('tab-nueva');
    this.tabActual = nuevoTab;

    // Actualizar botones inferiores
    document.querySelectorAll('.nav-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === nuevoTab);
    });

    // Actualizar paneles visibles
    document.querySelectorAll('.vista-panel').forEach(panel => {
      panel.classList.remove('active');
    });

    const panelActivo = document.getElementById(`vista-${nuevoTab}`);
    if (panelActivo) {
      panelActivo.classList.add('active');
      if (this.vistas[nuevoTab]) {
        this.vistas[nuevoTab].render(estadoApp.datos);
      }
    }
  }

  actualizarVistas(estado) {
    // Actualizar barra de cabecera
    const nombreElem = document.getElementById('header-prota-nombre');
    const nivelElem = document.getElementById('header-refugio-nivel');
    // Antes de decirle su nombre a Don Chui, la cabecera no dice "Prota"
    if (nombreElem) nombreElem.textContent = estado.perfil?.nombreElegido ? estado.perfil.nombre : 'Sobreviviente';
    if (nivelElem) nivelElem.textContent = `Nivel ${estado.nivelRefugio} - ${estadoApp.infoNivelRefugio.nombre}`;
    this.actualizarBotonesAudio();

    // Actualizar chips de recursos
    const resProv = document.getElementById('res-provisiones');
    const resAgua = document.getElementById('res-agua');
    if (resProv) resProv.textContent = estado.recursos.provisiones;
    if (resAgua) {
      resAgua.textContent = `${estado.recursos.aguaLitros}L`;
      const nivelAgua = HidratacionEngine.nivel(estado);
      const chip = resAgua.closest('.recurso-chip');
      if (chip) {
        chip.classList.toggle('agua-baja', nivelAgua !== 'ok');
        chip.title = nivelAgua === 'ok' ? 'Agua pura' : 'Queda poca agua: ¿ya tomaste un vaso hoy?';
      }
    }

    // Visibilidad paulatina de pestañas (sin spoilers): ver js/mundo/modulos_desbloqueo.js
    document.querySelectorAll('.app-bottom-nav .nav-tab-btn[data-tab]').forEach(btn => {
      btn.classList.toggle('hidden', !ModulosEngine.disponible(estado, btn.getAttribute('data-tab')));
    });
    const btnHogarTop = document.getElementById('btn-ir-hogar-top');
    if (btnHogarTop) btnHogarTop.classList.toggle('hidden', !ModulosEngine.disponible(estado, 'hogar'));
    // La barra de pestañas solo aparece cuando hay más de una
    const nav = document.querySelector('.app-bottom-nav');
    const abiertas = document.querySelectorAll('.app-bottom-nav .nav-tab-btn:not(.hidden)').length;
    if (nav) nav.classList.toggle('nav-una-sola', abiertas <= 1);
    if (!ModulosEngine.disponible(estado, this.tabActual)) this.tabActual = 'tablon';

    // Renderizar vista actual activa
    if (this.vistas[this.tabActual]) {
      this.vistas[this.tabActual].render(estado);
    }
  }

  registrarServiceWorker() {
    if ('serviceWorker' in navigator) {
      // Cuando llega una versión nueva, recargar una vez para no mezclar archivos viejos
      // y nuevos (el Director vio cambios que no aparecían por la caché, dic 2026).
      const habiaControlador = !!navigator.serviceWorker.controller;
      let recargado = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!habiaControlador || recargado) return;
        recargado = true;
        window.location.reload();
      });
      navigator.serviceWorker.register('./sw.js')
        .then((reg) => {
          console.log('Service Worker de UPROTA registrado con éxito.');
          if (reg) reg.update();
          // La app instalada (ícono) casi nunca se recarga: Android la deja
          // dormida y la despierta tal cual. Por eso, cada vez que vuelve a
          // verse, preguntamos si hay versión nueva (visto por el Director, 21 dic).
          // Si la hay, el SW nuevo toma el control y 'controllerchange' recarga.
          if (reg) {
            const buscar = () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); };
            document.addEventListener('visibilitychange', buscar);
            window.addEventListener('focus', buscar);
            setInterval(buscar, 30 * 60 * 1000);
          }
        })
        .catch(err => console.warn('Fallo al registrar Service Worker:', err));
    }

    // Herramientas de prueba para el equipo y el Director: solo en modo de prueba
    // (uprota.com/?prueba=1 lo enciende en ese celular; ver js/core/modo_prueba.js).
    if (modoPrueba()) window.UPROTA_TEST = {
      avanzarDias: async (n = 1) => {
        estadoApp.datos.perfil.diaSupervivencia = (estadoApp.datos.perfil.diaSupervivencia || 1) + n;
        await estadoApp.guardar();
        console.log(`⏩ Avanzados ${n} días. Día actual de supervivencia: ${estadoApp.datos.perfil.diaSupervivencia}`);
      },
      darRecursos: async (tablas = 50, clavos = 40, prov = 25, agua = 30) => {
        estadoApp.datos.recursos.tablas += tablas;
        estadoApp.datos.recursos.clavos += clavos;
        estadoApp.datos.recursos.provisiones += prov;
        estadoApp.datos.recursos.aguaLitros += agua;
        await estadoApp.guardar();
        console.log('📦 Recursos de prueba agregados al almacén.');
      },
      desbloquearRadio: async () => {
        estadoApp.datos.comunicacion.fase = 1;
        await estadoApp.guardar();
        console.log('📻 Radio 104.5 MHz desbloqueada.');
      },
      desbloquearHogar: async () => {
        estadoApp.datos.hogarDesbloqueado = true;
        await estadoApp.guardar();
        console.log('🔥 El Hogar desbloqueado.');
      }
    };
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.iniciar();
});
