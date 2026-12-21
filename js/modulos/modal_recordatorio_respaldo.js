/**
 * Recordatorio mensual de guardar una copia de la partida (Claudia, 21 dic 2026,
 * recomendación aprobada por el Director: "Dale a la 3").
 * Por qué: la partida vive solo en este celular. Si alguien cambia de teléfono o limpia
 * el navegador, perdería meses de esfuerzo. Una vez al mes, con calma, se ofrece
 * descargar la copia (la misma de Ayuda → Respaldo). Nunca obliga: "Más tarde" basta.
 * - No aparece antes del día 30 de la historia.
 * - datos.respaldo.ultimaCopia: cuándo se descargó la última copia (desde aquí o desde Ayuda).
 * - datos.respaldo.ultimoAviso: cuándo se avisó por última vez (para no insistir).
 */
import { estadoApp } from '../core/estado.js';

const DIA_MINIMO = 30;
const CADA_DIAS = 30;
const DIA_MS = 24 * 60 * 60 * 1000;

function diasDesde(iso) {
  if (!iso) return Infinity;
  return (Date.now() - new Date(iso).getTime()) / DIA_MS;
}

export class ModalRecordatorioRespaldo {
  static corresponde(datos) {
    if ((datos.perfil?.diaSupervivencia || 1) < DIA_MINIMO) return false;
    const r = datos.respaldo || {};
    return diasDesde(r.ultimaCopia) >= CADA_DIAS && diasDesde(r.ultimoAviso) >= CADA_DIAS;
  }

  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    if (!this.corresponde(datos)) return false;
    const cont = document.getElementById('modal-container');
    const content = document.getElementById('modal-content');
    if (!cont || !content) return false;
    datos.respaldo = { ...(datos.respaldo || {}), ultimoAviso: new Date().toISOString() };
    estadoApp.guardar();
    content.innerHTML = `
      <div class="info-modal-wrap" style="text-align: center;">
        <div style="font-size: 2rem; margin-bottom: 6px;">🗄️</div>
        <h3 style="color: var(--oro-torta-glow); font-size: 1.05rem; margin: 0 0 8px;">Guarda una copia de tu refugio</h3>
        <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5; text-align: left; margin: 0 0 10px;">
          Todo lo que has construido vive solo en este celular. Si un día cambias de teléfono o se borra el navegador, con una copia lo recuperas tal cual.
        </p>
        <p style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.4; text-align: left; margin: 0 0 14px;">
          Se guarda como un archivo pequeño en tus Descargas. Para volver a cargarlo: Ayuda → Respaldo.
        </p>
        <div id="msg-copia-respaldo" style="display: none; font-size: 0.8rem; color: #4ade80; margin-bottom: 10px;"></div>
        <button id="btn-descargar-copia" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold; margin-bottom: 8px;">Descargar copia ahora</button>
        <button id="btn-copia-luego" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.88rem;">Más tarde</button>
      </div>`;
    cont.classList.remove('hidden');
    const cerrar = () => cont.classList.add('hidden');
    const btn = content.querySelector('#btn-descargar-copia');
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      try {
        const archivo = await estadoApp.exportarRespaldoJSON();
        const msg = content.querySelector('#msg-copia-respaldo');
        msg.style.display = 'block';
        msg.textContent = `✅ Copia guardada: ${archivo}`;
        content.querySelector('#btn-copia-luego').textContent = 'Listo';
      } catch (e) {
        btn.disabled = false;
      }
    });
    content.querySelector('#btn-copia-luego').addEventListener('click', cerrar);
    return true;
  }
}
