/**
 * Modo Fiesta: la gran celebración del refugio (confeti de píxeles, fanfarria y rebote).
 *
 * Decisión del Director (19 dic 2026): "Lo bonito del modo fiesta es que sea poco."
 * Solo se activa en cuatro logros, y cada uno se ve distinto:
 *   senda     → una senda afianzada a los 66 días (Cimiento).
 *   cadena    → 21 días libre de una Cadena.
 *   faro      → un Faro de ahorro cumplido (trofeo del farol de Pix).
 *   despedida → la despedida del año 1 (pendiente del modo historia).
 * Subir de nivel se celebra con el refugio más grande y su mensaje, y la Torta Dorada
 * con su destello (css/torta.css), no con fiesta.
 * El confeti dura DURACION_MS y, si el celular pide reducir movimiento, no hay rebote
 * y cae mucho menos confeti.
 */
import { audioProcedural } from '../core/audio_procedural.js';

const DURACION_MS = 8000;

/** Cómo se ve cada fiesta: etiqueta, colores del marco y del confeti, botón. */
const ESTILOS = {
  senda: {
    etiqueta: 'CIMIENTO FORJADO • 66 DÍAS', borde: '#4ade80', brillo: 'rgba(74, 222, 128, 0.45)',
    colores: ['#4ade80', '#22c55e', '#fbbf24', '#f59e0b', '#ffffff'], boton: 'Seguir construyendo'
  },
  cadena: {
    etiqueta: 'LIBERTAD • 21 DÍAS', borde: '#38bdf8', brillo: 'rgba(56, 189, 248, 0.45)',
    colores: ['#38bdf8', '#7dd3fc', '#ffffff', '#a855f7', '#e0f2fe'], boton: 'Seguir libre'
  },
  faro: {
    etiqueta: 'FARO CUMPLIDO • TU META', borde: '#f59e0b', brillo: 'rgba(245, 158, 11, 0.5)',
    colores: ['#fbbf24', '#f59e0b', '#fde68a', '#ffffff', '#d97706'], boton: 'Seguir adelante'
  },
  despedida: {
    etiqueta: 'UN AÑO EN EL YERMO', borde: '#f472b6', brillo: 'rgba(244, 114, 182, 0.45)',
    colores: ['#f59e0b', '#38bdf8', '#4ade80', '#f472b6', '#fbbf24', '#a855f7', '#ffffff', '#ef4444'], boton: 'Gracias'
  },
  general: {
    etiqueta: 'FESTIVAL DEL REFUGIO • VICTORIA PERSONAL', borde: 'var(--oro-torta)', brillo: 'rgba(245, 158, 11, 0.45)',
    colores: ['#f59e0b', '#38bdf8', '#4ade80', '#f472b6', '#fbbf24', '#a855f7', '#ffffff', '#ef4444'], boton: 'Honor y Fuerza • Continuar la Marcha'
  }
};

const menosMovimiento = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export class ModoFiestaEngine {
  static activo = false;
  static canvasConfeti = null;
  static ctxConfeti = null;
  static animFrame = null;
  static particulas = [];

  static activar(config = {}) {
    const {
      tipo = 'general',
      titulo = '¡VICTORIA EN EL YERMO!',
      subtitulo = '¡Un Hito Histórico ha sido Conquistado!',
      detalle = 'Tu constancia diaria ha dejado una huella imborrable en la reconstrucción del Refugio.'
    } = config;

    ModoFiestaEngine.activo = true;
    if (typeof audioProcedural.playChiptuneTrack === 'function') {
      audioProcedural.playChiptuneTrack('modo_fiesta');
    } else {
      audioProcedural.playModoFiestaFanfarria();
    }

    const estilo = ESTILOS[tipo] || ESTILOS.general;
    const calma = menosMovimiento();
    if (!calma) document.body.classList.add('modo-fiesta-activo');
    ModoFiestaEngine.iniciarConfetiPixel(estilo.colores, calma ? 25 : 110);
    ModoFiestaEngine.mostrarModalCelebracion({ tipo, titulo, subtitulo, detalle });

    clearTimeout(ModoFiestaEngine.temporizador);
    ModoFiestaEngine.temporizador = setTimeout(() => {
      document.body.classList.remove('modo-fiesta-activo');
      ModoFiestaEngine.detenerConfetiPixel();
    }, DURACION_MS);
  }

  static iniciarConfetiPixel(colores = ESTILOS.general.colores, cantidad = 110) {
    ModoFiestaEngine.detenerConfetiPixel();

    const canvas = document.createElement('canvas');
    canvas.id = 'canvas-confeti-fiesta';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '99999';
    document.body.appendChild(canvas);

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const particulas = [];

    for (let i = 0; i < cantidad; i++) {
      particulas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        size: Math.floor(Math.random() * 5) + 4,
        color: colores[Math.floor(Math.random() * colores.length)],
        velX: (Math.random() - 0.5) * 4,
        velY: Math.random() * 3.5 + 2,
        rot: Math.random() * 360,
        velRot: (Math.random() - 0.5) * 8
      });
    }

    ModoFiestaEngine.canvasConfeti = canvas;
    ModoFiestaEngine.ctxConfeti = ctx;
    ModoFiestaEngine.particulas = particulas;

    function animar() {
      if (!ModoFiestaEngine.canvasConfeti) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particulas.forEach(p => {
        p.x += p.velX;
        p.y += p.velY;
        p.rot += p.velRot;

        if (p.y > canvas.height) {
          p.y = -10;
          p.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      ModoFiestaEngine.animFrame = requestAnimationFrame(animar);
    }

    animar();
  }

  static detenerConfetiPixel() {
    if (ModoFiestaEngine.animFrame) {
      cancelAnimationFrame(ModoFiestaEngine.animFrame);
      ModoFiestaEngine.animFrame = null;
    }
    const canvas = document.getElementById('canvas-confeti-fiesta');
    if (canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
    ModoFiestaEngine.canvasConfeti = null;
    ModoFiestaEngine.ctxConfeti = null;
  }

  static mostrarModalCelebracion({ tipo, titulo, subtitulo, detalle }) {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return;

    const iconosPorTipo = {
      faro: 'assets/sprites/ui/ui_trofeo_festival_farol.png',
      cadena: 'assets/sprites/ui/ui_emblema_cadena_rota_fiesta.png',
      senda: 'assets/sprites/pilares/torta_dorada_badge.png',
      despedida: 'assets/sprites/emojis/emociones/emoji_estrella_victoria.png',
      general: 'assets/sprites/emojis/emociones/emoji_estrella_victoria.png'
    };

    const spriteIcono = iconosPorTipo[tipo] || 'assets/sprites/emojis/emociones/emoji_estrella_victoria.png';
    const est = ESTILOS[tipo] || ESTILOS.general;

    modalContent.innerHTML = `
      <div class="info-modal-wrap fiesta-modal-card" style="text-align: center; padding: 24px 16px; border: 3px solid ${est.borde}; box-shadow: 0 0 35px ${est.brillo}; background: #12100e; border-radius: var(--radius-md);">
        <div style="margin-bottom: 8px;" class="fiesta-icono-rebotante">
          <img src="${spriteIcono}" alt="Logro" class="pixel-icon icon-48" style="width: 48px; height: 48px; image-rendering: pixelated;">
        </div>
        
        <span style="font-size: 0.72rem; font-family: var(--font-mono); color: var(--oro-torta); text-transform: uppercase; letter-spacing: 2px; font-weight: bold;">
          ${est.etiqueta}
        </span>

        <h2 style="color: var(--oro-torta-glow); font-size: 1.35rem; margin-top: 4px; margin-bottom: 4px; font-family: var(--font-serif);">
          ${titulo}
        </h2>
        
        <div style="font-size: 0.92rem; color: #fff; font-weight: bold; margin-bottom: 14px;">
          ${subtitulo}
        </div>

        <div class="card-yermo" style="background: rgba(0,0,0,0.5); border-left: 3px solid var(--oro-torta); text-align: left; padding: 12px; margin-bottom: 18px;">
          <p style="font-size: 0.82rem; color: #e7e5e4; line-height: 1.55; margin: 0;">
            ${detalle}
          </p>
        </div>

        <button id="btn-cerrar-modo-fiesta" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.92rem; font-weight: bold; cursor: pointer; border: none; border-radius: var(--radius-sm); background: var(--oro-torta); color: #000;">
          ${est.boton}
        </button>
      </div>
    `;

    modalContainer.classList.remove('hidden');

    modalContent.querySelector('#btn-cerrar-modo-fiesta')?.addEventListener('click', () => {
      modalContainer.classList.add('hidden');
      clearTimeout(ModoFiestaEngine.temporizador);
      ModoFiestaEngine.detenerConfetiPixel();
      document.body.classList.remove('modo-fiesta-activo');
      audioProcedural.playClick();
    });
  }
}
