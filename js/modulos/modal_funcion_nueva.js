/**
 * Ventana de celebración cuando aparece una función nueva del Tablón por constancia
 * (Torta, Cadenas, Faros). Ver js/mundo/funciones_tablon.js. Una por apertura.
 */

import { estadoApp } from '../core/estado.js';
import { FuncionesTablonEngine, PRESENTACION_FUNCION } from '../mundo/funciones_tablon.js';

export class ModalFuncionNueva {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    FuncionesTablonEngine.actualizar(datos, estadoApp.infoNivelRefugio);
    const pendientes = FuncionesTablonEngine.pendientesDePresentar(datos);
    if (pendientes.length === 0) return false;

    const funcion = pendientes[0];
    const info = PRESENTACION_FUNCION[funcion];
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!info || !modalContainer || !modalContent) return false;

    modalContent.innerHTML = `
      <div class="info-modal-wrap funcion-nueva" style="text-align: left;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
          <img src="${info.icono}" alt="" class="pixel-icon funcion-nueva-icono" style="width: 44px; height: 44px;">
          <div>
            <div style="font-size: 0.8rem; color: var(--oro-torta-glow);">✨ Algo ha surgido por tu constancia</div>
            <h3 style="color: var(--oro-torta-glow); font-size: 1.15rem; margin: 0;">${info.titulo}</h3>
          </div>
        </div>
        <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.55; margin-bottom: 16px;">${info.texto}</p>
        <div class="modal-actions" style="flex-direction: column;">
          <button id="btn-funcion-ver" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">${info.boton}</button>
          <button id="btn-funcion-despues" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.88rem;">Más tarde</button>
        </div>
      </div>
    `;

    const cerrar = async (irAhora) => {
      datos.funcionesPresentadas = [...new Set([...(datos.funcionesPresentadas || []), funcion])];
      await estadoApp.guardar();
      modalContainer.classList.add('hidden');
      if (!irAhora || !window.app) return;
      window.app.cambiarTab('tablon');
      const tablon = window.app.vistas?.tablon;
      if (info.accion === 'crearCadena') setTimeout(() => tablon?.abrirModalCrearCadena(), 60);
      else if (info.accion === 'crearFaro') setTimeout(() => tablon?.abrirModalCrearFaro(), 60);
    };
    modalContent.querySelector('#btn-funcion-ver').addEventListener('click', () => cerrar(true));
    modalContent.querySelector('#btn-funcion-despues').addEventListener('click', () => cerrar(false));

    modalContainer.classList.remove('hidden');
    return true;
  }
}
