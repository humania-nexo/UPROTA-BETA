/**
 * Ventana para avanzar un Faro de ahorro (Claudia, 19 dic 2026).
 *
 * Por qué existe: el botón "+ Aportar" de cada Faro se mostraba pero no hacía nada,
 * así que ningún Faro podía avanzar ni cumplirse. Ahora:
 * - Faro por monto: anotas cuánto apartaste (y una nota opcional).
 * - Faro de ahorro regular (6 meses; semanal, quincenal o mensual según cobres): reportas cada periodo con honestidad
 *   y sin castigo: "aparté", "esta vez no hubo ingreso" o "esta vez no pude".
 * Al cumplirse, el Faro se celebra con el Modo Fiesta (uno de sus cuatro momentos,
 * decisión del Director) y su trofeo.
 */

import { estadoApp } from '../core/estado.js';
import { FarosEngine } from '../core/faros_engine.js';
import { ModoFiestaEngine } from './modo_fiesta.js';
import { escaparHtml } from '../core/nombre.js';

export class ModalAporteFaro {
  static abrir(idx) {
    const faro = estadoApp.datos.faros?.[idx];
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!faro || faro.completado || !modalContainer || !modalContent) return;

    const porTiempo = faro.tipoModalidad === 'tiempo';
    const nombre = escaparHtml(faro.nombre || 'Faro');
    const periodo = ({ semanal: ['Semana', 'esta semana'], mensual: ['Mes', 'este mes'] })[faro.frecuenciaCobro] || ['Quincena', 'esta quincena'];

    modalContent.innerHTML = `
      <div class="modal-crear-wrap">
        <button class="modal-close-btn" id="btn-cerrar-modal">&times;</button>
        <h3 style="margin-bottom: 6px; color: var(--text-primary);">🕯️ ${nombre}</h3>
        ${porTiempo ? `
          <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5; margin: 0 0 12px 0;">
            ${periodo[0]} ${(faro.checkpointsRegistrados || 0) + 1} de ${faro.checkpointsTotales || 12}. ¿Pudiste apartar tu 5% esta vez? Responde con honestidad: aquí nadie te castiga.
          </p>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <button class="btn-yermo-primary btn-reporte-faro" data-estado="logrado" style="width: 100%; padding: 10px;">💰 Sí, lo aparté</button>
            <button class="btn-yermo-secondary btn-reporte-faro" data-estado="sin_ingreso" style="width: 100%; padding: 10px;">${periodo[1][0].toUpperCase() + periodo[1].slice(1)} no hubo ingreso</button>
            <button class="btn-yermo-secondary btn-reporte-faro" data-estado="compromiso" style="width: 100%; padding: 10px;">Esta vez no pude, pero sigo</button>
          </div>
        ` : `
          <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5; margin: 0 0 10px 0;">
            Llevas $${faro.montoAcumulado} de $${faro.montoMeta}. ¿Cuánto apartaste hoy?
          </p>
          <input type="number" id="input-aporte-faro" min="1" inputmode="decimal" class="card-yermo" style="width: 100%; padding: 8px; color: #fff; background: var(--bg-surface);" placeholder="Monto (ej. 50)">
          <input type="text" id="input-nota-faro" maxlength="80" class="card-yermo" style="width: 100%; margin-top: 6px; padding: 8px; color: #fff; background: var(--bg-surface);" placeholder="Nota opcional (ej. vendí unas tortas)">
          <div id="aviso-aporte-faro" style="font-size: 0.74rem; color: var(--accent-rust-light, #f87171); min-height: 1em; margin-top: 4px;"></div>
          <button id="btn-guardar-aporte-faro" class="btn-yermo-primary" style="width: 100%; padding: 12px; margin-top: 6px;">Guardar aporte</button>
        `}
      </div>
    `;

    const cerrar = () => modalContainer.classList.add('hidden');
    modalContent.querySelector('#btn-cerrar-modal').addEventListener('click', cerrar);

    const guardar = async (nuevo) => {
      const yaEstaba = !!faro.completado;
      estadoApp.datos.faros[idx] = nuevo;
      await estadoApp.guardar();
      cerrar();
      if (nuevo.completado && !yaEstaba) {
        ModoFiestaEngine.activar({
          tipo: 'faro',
          titulo: '¡FARO CUMPLIDO!',
          subtitulo: nuevo.nombre,
          detalle: porTiempo
            ? `Sostuviste tu Faro seis meses, reporte tras reporte (${nuevo.checkpointsLogrados} con ahorro). Lo que guardas hoy te salva mañana, y tú lo hiciste.`
            : `Juntaste $${nuevo.montoAcumulado} de tu meta de $${nuevo.montoMeta}. Aporte tras aporte, tu Faro llegó a puerto.`
        });
      }
    };

    if (porTiempo) {
      modalContent.querySelectorAll('.btn-reporte-faro').forEach(btn => {
        btn.addEventListener('click', () => guardar(FarosEngine.registrarCheckpointTiempo(faro, btn.getAttribute('data-estado'))));
      });
    } else {
      modalContent.querySelector('#btn-guardar-aporte-faro').addEventListener('click', () => {
        const monto = Number(modalContent.querySelector('#input-aporte-faro').value);
        if (!(monto > 0)) {
          modalContent.querySelector('#aviso-aporte-faro').textContent = 'Escribe cuánto apartaste.';
          return;
        }
        const nota = modalContent.querySelector('#input-nota-faro').value.trim();
        guardar(FarosEngine.aportarFaroMonto(faro, monto, nota));
      });
    }

    modalContainer.classList.remove('hidden');
  }
}
