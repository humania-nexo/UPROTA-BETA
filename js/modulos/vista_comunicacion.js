/**
 * Vista: Sistema de Comunicación (Fases 0, 1 y 2)
 * Incluye Radio 104.5 MHz con reproductor de audio, botón de descarga directa
 * y transcripción completa legible para lectura sin audio o en silencio.
 */

import { estadoApp, RELIQUIAS_ACTIVAS } from '../core/estado.js';
import { ComunicacionEngine } from '../mundo/comunicacion.js';
import { TRANSMISIONES_RADIO, transmisionDisponible } from '../data/radio_transmisiones.js';
import { conoceA } from '../core/conocidos.js';
import { vocativo, escaparHtml } from '../core/nombre.js';

export class VistaComunicacion {
  constructor(contenedor) {
    this.contenedor = contenedor;
    this.transmisionSeleccionadaId = 'rad_001';
  }

  /** Archivo de Ecos del Yermo: lo que la radio ha contado de tus decisiones (sin nombrarte). */
  htmlEcos(estado) {
    const emitidos = (estado.ecosRadio?.emitidos || []).slice().reverse();
    if (!emitidos.length) return '';
    return `
        <div class="card-yermo" style="border-left: 3px solid var(--oro-torta);">
          <h4 style="font-size: 0.88rem; color: var(--text-primary); margin-bottom: 6px;">📡 Ecos del Yermo</h4>
          <p style="font-size: 0.74rem; color: var(--text-muted); margin-bottom: 8px;">Noticias que llegaron por la radio. Nadie dice quién, pero algunas suenan conocidas.</p>
          ${emitidos.map(e => `
            <div style="padding: 6px 0; border-top: 1px solid var(--border-subtle);">
              <div style="font-size: 0.7rem; color: var(--oro-torta); font-family: var(--font-mono);">Día ${Number(e.dia) || '?'}</div>
              <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.45; font-style: italic;">${escaparHtml(e.texto)}</p>
            </div>`).join('')}
        </div>`;
  }

  /** Archivo del boletín semanal de Pakari Radio (desde el día 185). El último, abierto. */
  htmlBoletines(estado) {
    const lista = (estado.radio?.boletines || []).slice().reverse();
    if (!lista.length) return '';
    const limpiar = t => escaparHtml(t).replace(/\[(cortina|pausa|estática)\]/g, '<span style="color: var(--text-muted); font-size: 0.72rem;">[$1]</span>');
    return `
        <div class="card-yermo" style="border-left: 3px solid var(--oro-torta);">
          <h4 style="font-size: 0.88rem; color: var(--text-primary); margin-bottom: 6px;">📻 Pakari Radio: el boletín de la semana</h4>
          <p style="font-size: 0.74rem; color: var(--text-muted); margin-bottom: 8px;">Cada semana, el parte, la gente que ayuda a gente, los anuncios que no existen y el clima.</p>
          ${lista.map((b, i) => `
            <details ${i === 0 ? 'open' : ''} style="padding: 6px 0; border-top: 1px solid var(--border-subtle);">
              <summary style="font-size: 0.78rem; color: var(--oro-torta); font-family: var(--font-mono); cursor: pointer;">Boletín n.º ${Number(b.numero) || '?'} · Día ${Number(b.dia) || '?'}</summary>
              ${(b.parrafos || []).map(p => `<p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5; margin-top: 6px;">${limpiar(p)}</p>`).join('')}
              ${b.cita ? `<p style="font-size: 0.68rem; color: var(--text-muted); margin-top: 4px;">Nombre de Dios: ${escaparHtml(b.cita)}</p>` : ''}
            </details>`).join('')}
        </div>`;
  }

  render(estado) {
    const faseInfo = ComunicacionEngine.getInfoFase(estado.comunicacion.fase);
    const transmisiones = TRANSMISIONES_RADIO.filter(t => transmisionDisponible(t, estado, { conoceA, reliquiasActivas: RELIQUIAS_ACTIVAS }));
    const transmisionActual = transmisiones.find(t => t.id === this.transmisionSeleccionadaId) || transmisiones[0];

    this.contenedor.innerHTML = `
      <div class="card-yermo">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <h3 style="font-size: 1rem; color: var(--text-primary);">${faseInfo.icono} ${faseInfo.nombre}</h3>
          <span style="font-size: 0.72rem; font-family: var(--font-mono); color: var(--oro-torta);">${faseInfo.tipoFlujo}</span>
        </div>
        <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.45;">
          ${faseInfo.desc}
        </p>
      </div>

      ${estado.comunicacion.fase === 0 ? `
        <!-- FASE 0: ENCUENTROS PRESENCIALES CON DON CHUI -->
        <div class="card-yermo" style="border-left: 3px solid var(--pilar-espiritu); background: #1a1714;">
          <div style="display: flex; gap: 14px; align-items: flex-start;">
            <img src="assets/sprites/npcs/don_chui_hablando.png" alt="Don Chui" class="pixel-icon icon-48" style="width: 48px; height: 48px; border: 2px solid var(--oro-torta); border-radius: var(--radius-sm); background: #000;">
            <div>
              <h4 style="color: var(--text-primary); font-size: 0.95rem; margin-bottom: 2px;">Don Chui (El Caminante)</h4>
              <div style="font-size: 0.75rem; color: var(--oro-torta); margin-bottom: 8px;">Mensajero del Yermo &bull; Portador de Sabiduría</div>
              <p style="font-size: 0.84rem; color: var(--text-secondary); line-height: 1.5; font-style: italic;">
                "El día que esté con Dios, ya no me van a reclamar. El Padre no me va a decir '¿por qué no me los ayudaste?'. Ten paciencia${vocativo(estado)}. El Yermo premia las manos firmes."
              </p>
            </div>
          </div>
        </div>

        <div class="card-yermo" style="background: rgba(0, 0, 0, 0.4); border: 1px dashed var(--border-subtle);">
          <div style="display: flex; gap: 10px; align-items: center;">
            <span style="font-size: 1.4rem;">📻</span>
            <div>
              <h4 style="font-size: 0.85rem; color: var(--text-primary); margin-bottom: 2px;">Próximo Hito: Radio de Onda Corta (104.5 MHz)</h4>
              <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.4;">
                Se desbloquea al avanzar en tu refugio. Podrás escuchar y leer las transmisiones nocturnas de Elena y los supervivientes del valle.
              </p>
            </div>
          </div>
        </div>
      ` : `
        <!-- FASE 1 / 2: RECEPTOR DE RADIO 104.5 MHz -->
        <div class="card-yermo" style="background: #171513; border: 1px solid var(--border-strong);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid var(--border-subtle);">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span class="sprite-radio-onda-anim"></span>
              <div>
                <div style="font-family: var(--font-mono); color: var(--oro-torta-glow); font-size: 1.05rem; font-weight: bold; display: flex; align-items: center; gap: 6px;">
                  104.5 MHz YERMO LIBRE
                </div>
                <div style="font-size: 0.72rem; color: #a8a29e;">Sierra-Uno / Estación del Risco</div>
              </div>
            </div>
            <span style="font-size: 0.72rem; color: #4ade80; font-weight: bold; display: flex; align-items: center; gap: 4px;">
              <span style="width: 8px; height: 8px; background: #4ade80; border-radius: 50%; display: inline-block;"></span>
              RECEPTOR ACTIVO
            </span>
          </div>

          <!-- Selector de Emisiones de Radio -->
          <div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.05em;">
            Emisiones en Memoria:
          </div>
          <div style="display: flex; gap: 6px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 14px;">
            ${transmisiones.map(t => `
              <button 
                class="btn-radio-tab ${t.id === transmisionActual.id ? 'active' : ''}" 
                data-id="${t.id}"
                style="padding: 6px 12px; font-size: 0.78rem; border-radius: var(--radius-sm); border: 1px solid ${t.id === transmisionActual.id ? 'var(--oro-torta)' : 'var(--border-subtle)'}; background: ${t.id === transmisionActual.id ? '#78350f' : '#1f1c19'}; color: #fff; cursor: pointer; white-space: nowrap;">
                #${t.numero} ${t.locutor.split(' ')[0]}
              </button>
            `).join('')}
          </div>

          <!-- Ficha de la Transmisión Seleccionada -->
          <div style="background: #11100e; padding: 14px; border-radius: var(--radius-sm); border: 1px solid #2d2925; margin-bottom: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
              <div>
                <h4 style="font-size: 0.95rem; color: #fff; font-weight: 700; margin-bottom: 2px;">
                  ${transmisionActual.titulo}
                </h4>
                <div style="font-size: 0.75rem; color: var(--oro-torta);">
                  Voz: ${transmisionActual.locutor} &bull; Duración: ${transmisionActual.duracionAprox}
                </div>
              </div>
              <a href="${transmisionActual.archivoAudio}" download="${transmisionActual.archivoAudio.split('/').pop()}" class="btn-yermo-subtle" style="font-size: 0.75rem; padding: 6px 10px; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--oro-torta);" title="Descargar archivo de audio para escuchar offline">
                📥 Descargar
              </a>
            </div>

            <!-- Reproductor de Audio Nativo -->
            <audio controls style="width: 100%; margin: 8px 0 12px 0; height: 36px;">
              <source src="${transmisionActual.archivoAudio}" type="audio/mpeg">
              Tu navegador no soporta reproducción de audio.
            </audio>

            <!-- Transcripción Legible en Pantalla -->
            <div style="margin-top: 10px; border-top: 1px dashed var(--border-subtle); padding-top: 10px;">
              <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; margin-bottom: 6px; font-weight: bold;">
                📜 Transcripción en Pantalla (Lectura en Silencio):
              </div>
              <div style="font-size: 0.84rem; color: #e7e5e4; line-height: 1.55; white-space: pre-line; background: #171513; padding: 12px; border-radius: var(--radius-sm); border-left: 3px solid var(--oro-torta); font-family: sans-serif;">
                ${transmisionActual.transcripcion}
              </div>
            </div>
          </div>
        </div>
        ${this.htmlBoletines(estado)}
        ${this.htmlEcos(estado)}
      `}
    `;

    // Eventos de botones de emisión
    this.contenedor.querySelectorAll('.btn-radio-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        this.transmisionSeleccionadaId = btn.dataset.id;
        this.render(estadoApp.datos);
      });
    });
  }
}