/**
 * Componente: Onboarding Inicial Guiado (2 Pasos)
 * Paso 1: Prólogo del Colapso, Puente Vida Real y el nombre de la persona.
 * Paso 2: Configuración Inicial de los 4 Pilares (Piso Mínimo 1-1-1-8).
 * Las Cadenas ya no se piden aquí (Director, 19 dic 2026): el día 1 solo existen las Sendas,
 * y las Cadenas surgen con la constancia (js/mundo/funciones_tablon.js).
 */

import { estadoApp } from '../core/estado.js';
import { TourGuiado } from './modal_sabiduria.js';

export class ModalOnboarding {
  static mostrarSiEsNecesario() {
    const estado = estadoApp.datos;
    if (!estado.perfil.onboardingCompletado && estado.sendas.length === 0) {
      this.abrirPaso1();
      return true;
    }
    return false;
  }

  static abrirPaso1() {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return;

    modalContent.innerHTML = `
      <div class="onboarding-wrap">
        <div style="display: inline-block; background: #451a03; border: 1px dashed var(--oro-torta); color: var(--oro-torta-glow); font-family: var(--font-mono); font-size: 0.72rem; padding: 2px 8px; border-radius: 4px; margin-bottom: 6px;">
          REGISTRO DE TRANSMISIÓN &bull; AÑO 3
        </div>

        <h2 style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--text-primary); margin-bottom: 2px;">
          El Yermo no Perdona la Desidia
        </h2>
        <div style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 12px;">
          Bienvenido a UPROTA &bull; Eres el Protagonista de tu Propia Historia
        </div>

        <div style="background: rgba(0, 0, 0, 0.4); border-left: 3px solid var(--accent-rust); padding: 12px 14px; border-radius: 0 var(--radius-sm) var(--radius-sm) 0; font-size: 0.84rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 14px;">
          <p>
            La civilización colapsó por múltiples motivos: sequías interminables, apagones globales y el silencio de las ciudades. Cada persona quedó por su cuenta, sobreviviendo desde su propio refugio.
          </p>
          <p style="margin-top: 8px; font-weight: 700; color: #fed7aa;">
            En este mundo, tu vida diaria real es tu fortaleza:
          </p>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 18px; font-size: 0.82rem;">
          <div style="display: flex; align-items: center; gap: 10px; background: var(--bg-surface); padding: 8px 10px; border-radius: var(--radius-sm); border-left: 3px solid var(--pilar-taller);">
            <img src="assets/sprites/emojis/habitos/emoji_platos.png" alt="Platos" class="emoji-pixel">
            <span><strong>Lavar los platos</strong> es <em>purificar utensilios</em> del refugio.</span>
          </div>
          <div style="display: flex; align-items: center; gap: 10px; background: var(--bg-surface); padding: 8px 10px; border-radius: var(--radius-sm); border-left: 3px solid var(--pilar-cuerpo);">
            <img src="assets/sprites/emojis/habitos/emoji_correr.png" alt="Correr" class="emoji-pixel">
            <span><strong>Hacer ejercicio</strong> es <em>patrullar tu perímetro</em> y generar energía.</span>
          </div>
          <div style="display: flex; align-items: center; gap: 10px; background: var(--bg-surface); padding: 8px 10px; border-radius: var(--radius-sm); border-left: 3px solid var(--pilar-mente);">
            <img src="assets/sprites/emojis/habitos/emoji_pergamino.png" alt="Estudiar" class="emoji-pixel">
            <span><strong>Estudiar o leer</strong> es <em>decodificar planos</em> de supervivencia.</span>
          </div>
          <div style="display: flex; align-items: center; gap: 10px; background: var(--bg-surface); padding: 8px 10px; border-radius: var(--radius-sm); border-left: 3px solid var(--pilar-espiritu);">
            <img src="assets/sprites/emojis/habitos/emoji_llama_calma.png" alt="Orar" class="emoji-pixel">
            <span><strong>Orar o meditar</strong> es <em>cuidar el fuego interior</em> y la calma.</span>
          </div>
        </div>

        <!-- El nombre de la persona (Director, 19 dic 2026): Don Chui la saluda por su nombre -->
        <label for="input-onb-nombre" style="display: block; font-size: 0.88rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">¿Cómo te llamas?</label>
        <input type="text" id="input-onb-nombre" class="card-yermo" maxlength="24" autocomplete="given-name" style="width: 100%; padding: 8px 10px; color: #fff; background: var(--bg-surface); margin-bottom: 4px; font-size: 0.95rem;" placeholder="Tu nombre o como te gusta que te digan">
        <div style="font-size: 0.74rem; color: var(--text-muted); margin-bottom: 14px;">Solo se guarda en tu teléfono. Puedes dejarlo en blanco.</div>

        <button id="btn-onb-ir-paso-2" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.92rem; display: flex; align-items: center; justify-content: center; gap: 8px;">
          <span>Entendido &bull; Trazar Mis 4 Sendas Iniciales</span>
          <img src="assets/sprites/mecanicas/mecanica_senda.png" alt="Sendas" class="pixel-icon icon-16">
        </button>
      </div>
    `;

    modalContent.querySelector('#btn-onb-ir-paso-2').addEventListener('click', () => {
      const nombre = (modalContent.querySelector('#input-onb-nombre')?.value || '').trim().slice(0, 24);
      estadoApp.datos.perfil.nombre = nombre || 'Prota';
      estadoApp.datos.perfil.nombreElegido = !!nombre; // si es false, el juego no saluda con "Prota"
      estadoApp.datos.perfil.ciudad = 'El Yermo';
      this.abrirPaso2();
    });

    modalContainer.classList.remove('hidden');
  }

  static abrirPaso2() {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return;

    modalContent.innerHTML = `
      <div class="onboarding-wrap">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 2px;">
          <img src="assets/sprites/pilares/torta_dorada_badge.png" alt="Pilares" class="pixel-icon icon-24">
          <h3 style="font-size: 1.15rem; color: var(--text-primary); margin: 0;">
            Configuración del Piso Mínimo (4 Pilares)
          </h3>
        </div>
        <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 14px; line-height: 1.4;">
          Para que ninguna dimensión quede abandonada, define 1 hábito real para cada pilar. Toca un ejemplo o escribe el tuyo.
        </p>

        <!-- PILAR 1: CUERPO -->
        <div style="margin-bottom: 14px; border-left: 3px solid var(--pilar-cuerpo); padding-left: 10px;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <img src="assets/sprites/pilares/pilar_cuerpo.png" alt="Cuerpo" class="pixel-icon icon-16">
            <label style="font-size: 0.84rem; font-weight: 700; color: var(--pilar-cuerpo-light);">1. CUERPO (Salud y Energía)</label>
          </div>
          <div style="font-size: 0.72rem; color: var(--text-secondary); margin: 2px 0 6px 0;">
            <strong>Propósito:</strong> Sacudirte el sedentarismo y generar energía física.
          </div>
          <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-pilar-cuerpo" data-val="Trotar 30 min al aire libre">Trotar 30 min</button>
            <button type="button" class="chip-sug" data-target="input-pilar-cuerpo" data-val="15 Flexiones y estiramientos">15 Flexiones</button>
            <button type="button" class="chip-sug" data-target="input-pilar-cuerpo" data-val="Caminar 25 min">Caminar 25 min</button>
            <button type="button" class="btn-toggle-mas" data-target-extra="extra-cuerpo">+ Más</button>
          </div>
          <div id="extra-cuerpo" class="extra-chips-box hidden" style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-pilar-cuerpo" data-val="Subir escaleras sin ascensor">Subir escaleras</button>
            <button type="button" class="chip-sug" data-target="input-pilar-cuerpo" data-val="Tomar 2L de agua pura hoy">Beber 2L agua</button>
            <button type="button" class="chip-sug" data-target="input-pilar-cuerpo" data-val="30 min de entrenamiento pesas">Pesas / Gym</button>
          </div>
          <input type="text" id="input-pilar-cuerpo" class="card-yermo" style="width: 100%; padding: 6px 8px; color: #fff; background: var(--bg-surface); margin-bottom: 6px;" placeholder="Escribe tu hábito de cuerpo...">
          
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 0.72rem; color: var(--text-muted);">
            <span>Meta:</span>
            <div class="frec-selector-group" data-pilar="cuerpo" style="display: flex; gap: 4px;">
              <button type="button" class="frec-pill active" data-val="diario">Diario</button>
              <button type="button" class="frec-pill" data-val="2x">2x/sem</button>
              <button type="button" class="frec-pill" data-val="3x">3x/sem</button>
              <button type="button" class="frec-pill" data-val="5x">5x/sem</button>
            </div>
          </div>
        </div>

        <!-- PILAR 2: MENTE -->
        <div style="margin-bottom: 14px; border-left: 3px solid var(--pilar-mente); padding-left: 10px;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <img src="assets/sprites/pilares/pilar_mente.png" alt="Mente" class="pixel-icon icon-16">
            <label style="font-size: 0.84rem; font-weight: 700; color: var(--pilar-mente-light);">2. MENTE (Nutrición Intelectual)</label>
          </div>
          <div style="font-size: 0.72rem; color: var(--text-secondary); margin: 2px 0 6px 0;">
            <strong>Propósito:</strong> Alimentar el intelecto con conocimiento útil.
          </div>
          <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-pilar-mente" data-val="Leer 10 páginas de un libro">Leer 10 págs libro</button>
            <button type="button" class="chip-sug" data-target="input-pilar-mente" data-val="Estudiar lección de idioma">Estudiar idioma</button>
            <button type="button" class="chip-sug" data-target="input-pilar-mente" data-val="Escuchar podcast educativo">Podcast educativo</button>
            <button type="button" class="btn-toggle-mas" data-target-extra="extra-mente">+ Más</button>
          </div>
          <div id="extra-mente" class="extra-chips-box hidden" style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-pilar-mente" data-val="Tomar notas de un curso técnico">Curso técnico</button>
            <button type="button" class="chip-sug" data-target="input-pilar-mente" data-val="Avanzar 20 min en programación">Estudiar código</button>
            <button type="button" class="chip-sug" data-target="input-pilar-mente" data-val="Partida de ajedrez / lógica">Ajedrez / Lógica</button>
          </div>
          <input type="text" id="input-pilar-mente" class="card-yermo" style="width: 100%; padding: 6px 8px; color: #fff; background: var(--bg-surface); margin-bottom: 6px;" placeholder="Escribe tu hábito de mente...">

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 0.72rem; color: var(--text-muted);">
            <span>Meta:</span>
            <div class="frec-selector-group" data-pilar="mente" style="display: flex; gap: 4px;">
              <button type="button" class="frec-pill active" data-val="diario">Diario</button>
              <button type="button" class="frec-pill" data-val="3x">3x/sem</button>
              <button type="button" class="frec-pill" data-val="5x">5x/sem</button>
            </div>
          </div>
        </div>

        <!-- PILAR 3: ESPÍRITU -->
        <div style="margin-bottom: 14px; border-left: 3px solid var(--pilar-espiritu); padding-left: 10px;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <img src="assets/sprites/pilares/pilar_espiritu.png" alt="Espíritu" class="pixel-icon icon-16">
            <label style="font-size: 0.84rem; font-weight: 700; color: var(--pilar-espiritu-light);">3. ESPÍRITU (Calma y Desconexión)</label>
          </div>
          <div style="font-size: 0.72rem; color: var(--text-secondary); margin: 2px 0 6px 0;">
            <strong>Propósito:</strong> Soltar el teléfono y reconectar con la calma interior.
          </div>
          <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-pilar-espiritu" data-val="Oración sincera y gratitud">Oración y gratitud</button>
            <button type="button" class="chip-sug" data-target="input-pilar-espiritu" data-val="5 min respiración consciente">5 min respiración</button>
            <button type="button" class="chip-sug" data-target="input-pilar-espiritu" data-val="Escribir en diario sin pantallas">Escribir en diario</button>
            <button type="button" class="btn-toggle-mas" data-target-extra="extra-espiritu">+ Más</button>
          </div>
          <div id="extra-espiritu" class="extra-chips-box hidden" style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-pilar-espiritu" data-val="Caminata en silencio sin audífonos">Caminata en silencio</button>
            <button type="button" class="chip-sug" data-target="input-pilar-espiritu" data-val="Tomar café/té con calma sin pantalla">Café sin teléfono</button>
            <button type="button" class="chip-sug" data-target="input-pilar-espiritu" data-val="Contemplar el cielo al atardecer">Contemplar atardecer</button>
          </div>
          <input type="text" id="input-pilar-espiritu" class="card-yermo" style="width: 100%; padding: 6px 8px; color: #fff; background: var(--bg-surface); margin-bottom: 6px;" placeholder="Escribe tu hábito de espíritu...">

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 0.72rem; color: var(--text-muted);">
            <span>Meta:</span>
            <div class="frec-selector-group" data-pilar="espiritu" style="display: flex; gap: 4px;">
              <button type="button" class="frec-pill active" data-val="diario">Diario</button>
              <button type="button" class="frec-pill" data-val="3x">3x/sem</button>
              <button type="button" class="frec-pill" data-val="5x">5x/sem</button>
            </div>
          </div>
        </div>

        <!-- PILAR 4: TALLER -->
        <div style="margin-bottom: 16px; border-left: 3px solid var(--pilar-taller); padding-left: 10px;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <img src="assets/sprites/pilares/pilar_taller.png" alt="Taller" class="pixel-icon icon-16">
            <label style="font-size: 0.84rem; font-weight: 700; color: var(--pilar-taller-light);">4. TALLER (Labor Manual y Cuidado)</label>
          </div>
          <div style="font-size: 0.72rem; color: var(--text-secondary); margin: 2px 0 6px 0;">
            <strong>Propósito:</strong> Usar tus manos para ordenar, reparar o cuidar algo real.
          </div>
          <div style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-pilar-taller" data-val="Regar las plantas / cuidar jardín">Regar plantas/jardín</button>
            <button type="button" class="chip-sug" data-target="input-pilar-taller" data-val="Bañar o cepillar a mi mascota">Cuidar mascota</button>
            <button type="button" class="chip-sug" data-target="input-pilar-taller" data-val="Dibujar / practicar instrumento">Dibujar / Música</button>
            <button type="button" class="btn-toggle-mas" data-target-extra="extra-taller">+ Más</button>
          </div>
          <div id="extra-taller" class="extra-chips-box hidden" style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-pilar-taller" data-val="Limpieza profunda de cocina/cuarto">Limpieza profunda</button>
            <button type="button" class="chip-sug" data-target="input-pilar-taller" data-val="Reparar o ajustar algo roto en casa">Reparar algo roto</button>
            <button type="button" class="chip-sug" data-target="input-pilar-taller" data-val="Cocinar comida fresca desde cero">Cocinar desde cero</button>
          </div>
          <input type="text" id="input-pilar-taller" class="card-yermo" style="width: 100%; padding: 6px 8px; color: #fff; background: var(--bg-surface); margin-bottom: 6px;" placeholder="Escribe tu labor manual...">

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 0.72rem; color: var(--text-muted);">
            <span>Meta:</span>
            <div class="frec-selector-group" data-pilar="taller" style="display: flex; gap: 4px;">
              <button type="button" class="frec-pill active" data-val="diario">Diario</button>
              <button type="button" class="frec-pill" data-val="2x">2x/sem</button>
              <button type="button" class="frec-pill" data-val="3x">3x/sem</button>
              <button type="button" class="frec-pill" data-val="5x">5x/sem</button>
            </div>
          </div>
        </div>

        <button id="btn-onb-ir-paso-3" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.92rem; display: flex; align-items: center; justify-content: center; gap: 8px;">
          <img src="assets/sprites/pilares/pilar_espiritu.png" alt="Fuego" class="pixel-icon icon-20">
          <span>Reclamar Punto Cero y Comenzar</span>
        </button>
      </div>
    `;

    // Vincular chips de sugerencias
    modalContent.querySelectorAll('.chip-sug').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const val = btn.getAttribute('data-val');
        const input = modalContent.querySelector(`#${targetId}`);
        if (input) {
          input.value = val;
          input.focus();
        }
      });
    });

    // Vincular selectores de frecuencia (pills)
    modalContent.querySelectorAll('.frec-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const group = pill.closest('.frec-selector-group');
        group.querySelectorAll('.frec-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });

    // Botones + Más
    modalContent.querySelectorAll('.btn-toggle-mas').forEach(btn => {
      btn.addEventListener('click', () => {
        const extraId = btn.getAttribute('data-target-extra');
        const box = modalContent.querySelector(`#${extraId}`);
        if (box) {
          box.classList.toggle('hidden');
          btn.textContent = box.classList.contains('hidden') ? '+ Más' : '− Menos';
        }
      });
    });

    modalContent.querySelector('#btn-onb-ir-paso-3').addEventListener('click', () => {
      const hCuerpo = modalContent.querySelector('#input-pilar-cuerpo').value.trim() || 'Trotar 30 min al aire libre';
      const hMente = modalContent.querySelector('#input-pilar-mente').value.trim() || 'Leer 10 páginas de un libro';
      const hEspiritu = modalContent.querySelector('#input-pilar-espiritu').value.trim() || 'Oración sincera y gratitud';
      const hTaller = modalContent.querySelector('#input-pilar-taller').value.trim() || 'Regar las plantas / cuidar jardín';

      const frecCuerpo = modalContent.querySelector('.frec-selector-group[data-pilar="cuerpo"] .frec-pill.active')?.getAttribute('data-val') || 'diario';
      const frecMente = modalContent.querySelector('.frec-selector-group[data-pilar="mente"] .frec-pill.active')?.getAttribute('data-val') || 'diario';
      const frecEspiritu = modalContent.querySelector('.frec-selector-group[data-pilar="espiritu"] .frec-pill.active')?.getAttribute('data-val') || 'diario';
      const frecTaller = modalContent.querySelector('.frec-selector-group[data-pilar="taller"] .frec-pill.active')?.getAttribute('data-val') || 'diario';

      const sendasConfig = [
        { nombre: hCuerpo, pilar: 'cuerpo', frecuencia: frecCuerpo },
        { nombre: hMente, pilar: 'mente', frecuencia: frecMente },
        { nombre: hEspiritu, pilar: 'espiritu', frecuencia: frecEspiritu },
        { nombre: hTaller, pilar: 'taller', frecuencia: frecTaller }
      ];

      this.finalizar(sendasConfig);
    });
  }

  /** Guarda las 4 sendas iniciales, cierra la bienvenida y lanza la guía. */
  static async finalizar(sendasConfig) {
    const modalContainer = document.getElementById('modal-container');

    const mapaLoreSendas = {
      cuerpo: { lore: 'Patrullar perímetro y forjar tracción', icon: 'assets/sprites/emojis/habitos/emoji_correr.png' },
      mente: { lore: 'Decodificar planos de supervivencia', icon: 'assets/sprites/emojis/habitos/emoji_pergamino.png' },
      espiritu: { lore: 'Cuidar el fuego interior y la calma', icon: 'assets/sprites/emojis/habitos/emoji_llama_calma.png' },
      taller: { lore: 'Purificar utensilios y sostener refugio', icon: 'assets/sprites/emojis/habitos/emoji_platos.png' }
    };

    // Agregar las 4 sendas con su frecuencia y dualidad Lore/Real
    for (const s of sendasConfig) {
      await estadoApp.agregarSenda(s.nombre, s.pilar, s.frecuencia || 'diario');
      const nueva = estadoApp.datos.sendas[estadoApp.datos.sendas.length - 1];
      if (nueva) {
        nueva.nombreLore = mapaLoreSendas[s.pilar]?.lore || s.nombre;
        nueva.accionReal = s.nombre;
        nueva.icono = mapaLoreSendas[s.pilar]?.icon || 'assets/sprites/mecanicas/mecanica_senda.png';
      }
    }

    estadoApp.datos.perfil.onboardingCompletado = true;
    await estadoApp.guardar();

    modalContainer?.classList.add('hidden');

    // Lanzar el Tour Guiado interactivo de reconocimiento
    setTimeout(() => {
      TourGuiado.iniciar();
    }, 300);
  }
}
