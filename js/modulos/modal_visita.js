/**
 * Ventana de la visita necesitada (ver js/mundo/excedentes.js).
 * Sale en la cola de apertura cuando sobra comida y llega alguien. Dar mucho, poco o
 * nada: la persona decide, sin opción «correcta» marcada.
 */

import { estadoApp } from '../core/estado.js';
import { ExcedentesEngine } from '../mundo/excedentes.js';

export class ModalVisitaNecesitada {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    const v = ExcedentesEngine.visitaPendiente(datos);
    if (!v) return false;
    const cont = document.getElementById('modal-container');
    const content = document.getElementById('modal-content');
    if (!cont || !content) return false;

    const despensa = datos.recursos?.provisiones || 0;
    content.innerHTML = `
      <div class="info-modal-wrap" style="text-align: left;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
          <img src="${v.icono}" alt="" class="pixel-icon" style="width: 40px; height: 40px;">
          <div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Alguien en tu cerca</div>
            <h3 style="color: var(--oro-torta-glow); font-size: 1.1rem; margin: 0; line-height: 1.3;">${v.quien}</h3>
          </div>
        </div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5; margin: 0 0 10px;">${v.texto}</p>
        <p style="font-size: 0.9rem; color: var(--text-primary); line-height: 1.5; margin: 0 0 10px; font-style: italic;">${v.pide}</p>
        <p style="font-size: 0.78rem; color: var(--text-muted); margin: 0 0 10px;">En tu despensa hay ${despensa} raciones; guardas bien hasta ${ExcedentesEngine.limite(datos)}.</p>
        ${ExcedentesEngine.opciones(datos).map(o => `
          <button class="btn-yermo-secondary btn-opcion-visita" data-op="${o.id}" style="display: block; width: 100%; text-align: left; padding: 10px 12px; margin-bottom: 8px; font-size: 0.88rem;">${o.etiqueta}</button>`).join('')}
      </div>`;
    cont.classList.remove('hidden');

    content.querySelectorAll('.btn-opcion-visita').forEach(btn => btn.addEventListener('click', async () => {
      const texto = ExcedentesEngine.decidir(estadoApp.datos, btn.dataset.op);
      await estadoApp.guardar();
      content.innerHTML = `
        <div class="info-modal-wrap" style="text-align: left;">
          <h3 style="color: var(--oro-torta-glow); font-size: 1.05rem; margin: 0 0 10px;">${v.quien}</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 14px;">${texto || ''}</p>
          <button id="btn-cerrar-visita" class="btn-yermo-primary" style="width: 100%; padding: 12px;">Continuar</button>
        </div>`;
      content.querySelector('#btn-cerrar-visita').addEventListener('click', () => cont.classList.add('hidden'));
    }));
    return true;
  }
}
