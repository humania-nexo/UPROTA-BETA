/**
 * Ventana del dilema del Lutier (ver js/mundo/dilema_lutier.js).
 * Sale en la cola de apertura después de su visita. Tres opciones, sin «correcta»
 * marcada: la persona decide y luego, días después, la radio cuenta lo que pasó.
 */

import { estadoApp } from '../core/estado.js';
import { DIALOGOS_LUTIER } from '../data/dialogos_lutier.js';
import { DilemaLutierEngine } from '../mundo/dilema_lutier.js';

export class ModalDilemaLutier {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    if (!DilemaLutierEngine.pendiente(datos)) return false;
    const cont = document.getElementById('modal-container');
    const content = document.getElementById('modal-content');
    if (!cont || !content) return false;

    content.innerHTML = `
      <div class="info-modal-wrap" style="text-align: left;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
          <img src="assets/sprites/npcs/npc_lutier_anciano_idle.png" alt="" class="pixel-icon" style="width: 48px; height: 48px;">
          <div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Un anciano en tu patio</div>
            <h3 style="color: var(--oro-torta-glow); font-size: 1.1rem; margin: 0; line-height: 1.3;">${DIALOGOS_LUTIER.titulo}</h3>
          </div>
        </div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5; margin: 0 0 10px;">${DIALOGOS_LUTIER.contexto}</p>
        <p style="font-size: 0.9rem; color: var(--text-primary); line-height: 1.5; margin: 0 0 14px; font-style: italic;">${DIALOGOS_LUTIER.dialogoInicial}</p>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">¿Qué haces?</div>
        ${DilemaLutierEngine.opciones().map(o => `
          <button class="btn-yermo-secondary btn-opcion-lutier" data-op="${o.id}" style="display: block; width: 100%; text-align: left; padding: 10px 12px; margin-bottom: 8px; line-height: 1.4;">
            <strong style="display: block; font-size: 0.88rem;">${o.etiqueta}</strong>
            <span style="font-size: 0.78rem; color: var(--text-muted);">${o.descripcion}</span>
          </button>`).join('')}
      </div>`;
    cont.classList.remove('hidden');

    content.querySelectorAll('.btn-opcion-lutier').forEach(btn => btn.addEventListener('click', async () => {
      const texto = DilemaLutierEngine.decidir(estadoApp.datos, btn.dataset.op);
      await estadoApp.guardar();
      content.innerHTML = `
        <div class="info-modal-wrap" style="text-align: left;">
          <h3 style="color: var(--oro-torta-glow); font-size: 1.05rem; margin: 0 0 10px;">${DIALOGOS_LUTIER.titulo}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 14px;">${texto || ''}</p>
          <button id="btn-cerrar-lutier" class="btn-yermo-primary" style="width: 100%; padding: 12px;">Continuar</button>
        </div>`;
      content.querySelector('#btn-cerrar-lutier').addEventListener('click', () => {
        cont.classList.add('hidden');
      });
    }));
    return true;
  }
}
