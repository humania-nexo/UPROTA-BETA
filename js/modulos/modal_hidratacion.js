/**
 * Aviso amable de agua baja: una vez al día, dentro de la cola de apertura.
 */

import { estadoApp } from '../core/estado.js';
import { fechaLocal } from '../core/fecha.js';
import { HidratacionEngine } from '../mundo/hidratacion.js';
import { ModulosEngine } from '../mundo/modulos_desbloqueo.js';

export class ModalHidratacion {
  static mostrarSiCorresponde() {
    const estado = estadoApp.datos;
    if (!estado.perfil?.onboardingCompletado) return false;
    const nivel = HidratacionEngine.nivel(estado);
    const hoy = fechaLocal();
    if (nivel === 'ok' || estado.avisoAguaFecha === hoy) return false;

    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return false;

    const misionesAbiertas = ModulosEngine.disponible(estado, 'misiones');
    const misionOcupada = !!estado.misionDespachadaHoy || !!estado.informeMisionPendiente;
    const litros = estado.recursos.aguaLitros || 0;

    let pista;
    if (!misionesAbiertas) pista = 'Pronto podrás salir al riachuelo desde las Misiones.';
    else if (misionOcupada) pista = 'Ya saliste al Yermo hoy; mañana puedes ir al riachuelo por agua.';
    else pista = 'En Misiones, el Riachuelo cercano trae 8 litros sin ningún riesgo.';

    modalContent.innerHTML = `
      <div class="info-modal-wrap" style="text-align: left;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
          <img src="assets/sprites/recursos/recurso_agua.png" alt="" class="pixel-icon" style="width: 36px; height: 36px;">
          <div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Reserva de agua: ${litros} L</div>
            <h3 style="color: #7dd3fc; font-size: 1.15rem; margin: 0;">${nivel === 'vacio' ? 'El bidón está vacío' : 'El agua se está acabando'}</h3>
          </div>
        </div>
        <p style="font-size: 1rem; color: var(--text-primary); line-height: 1.55; margin-bottom: 8px;">${HidratacionEngine.mensaje(estado, hoy)}</p>
        <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 16px;">${pista}</p>
        <div class="modal-actions" style="flex-direction: column;">
          ${misionesAbiertas && !misionOcupada ? '<button id="btn-agua-misiones" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">Ir por agua al riachuelo</button>' : ''}
          <button id="btn-agua-ok" class="${misionesAbiertas && !misionOcupada ? 'btn-yermo-secondary' : 'btn-yermo-primary'}" style="width: 100%; padding: 11px; font-size: 0.92rem;">💧 Ya tomé agua</button>
        </div>
      </div>
    `;

    const cerrar = async (irMisiones) => {
      estadoApp.datos.avisoAguaFecha = hoy;
      await estadoApp.guardar();
      modalContainer.classList.add('hidden');
      if (irMisiones && window.app) window.app.cambiarTab('misiones');
    };
    modalContent.querySelector('#btn-agua-misiones')?.addEventListener('click', () => cerrar(true));
    modalContent.querySelector('#btn-agua-ok').addEventListener('click', () => cerrar(false));

    modalContainer.classList.remove('hidden');
    return true;
  }
}
