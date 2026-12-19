/**
 * Ventana breve que presenta una pestaña recién abierta (Refugio, Misiones, Radio, Hogar).
 * Se muestra una sola vez por pestaña, dentro de la cola de apertura.
 */

import { estadoApp } from '../core/estado.js';
import { ModulosEngine, PRESENTACION_MODULO } from '../mundo/modulos_desbloqueo.js';

export class ModalModuloNuevo {
  static mostrarSiCorresponde() {
    const pendientes = ModulosEngine.pendientesDePresentar(estadoApp.datos);
    if (pendientes.length === 0) return false;

    const modulo = pendientes[0]; // uno por apertura: sin desfile de ventanas
    const info = PRESENTACION_MODULO[modulo];
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!info || !modalContainer || !modalContent) return false;

    modalContent.innerHTML = `
      <div class="info-modal-wrap" style="text-align: left;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
          <img src="${info.icono}" alt="" class="pixel-icon" style="width: 40px; height: 40px;">
          <div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Nueva pestaña abierta</div>
            <h3 style="color: var(--oro-torta-glow); font-size: 1.15rem; margin: 0;">${info.titulo}</h3>
          </div>
        </div>
        <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.55; margin-bottom: 16px;">${info.texto}</p>
        <div class="modal-actions" style="flex-direction: column;">
          <button id="btn-modulo-ver" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">Ver ${info.titulo.replace(/^(Tu|Las|La|El) /, '')}</button>
          <button id="btn-modulo-despues" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.88rem;">Más tarde</button>
        </div>
      </div>
    `;

    const cerrar = async (irAhora) => {
      estadoApp.datos.modulosPresentados = [...new Set([...(estadoApp.datos.modulosPresentados || []), modulo])];
      await estadoApp.guardar();
      modalContainer.classList.add('hidden');
      if (window.app) {
        if (irAhora) window.app.cambiarTab(modulo);
        else window.app.marcarTabNueva(modulo);
      }
    };
    modalContent.querySelector('#btn-modulo-ver').addEventListener('click', () => cerrar(true));
    modalContent.querySelector('#btn-modulo-despues').addEventListener('click', () => cerrar(false));

    modalContainer.classList.remove('hidden');
    return true;
  }
}
