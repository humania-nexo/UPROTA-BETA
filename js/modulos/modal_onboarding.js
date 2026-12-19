/**
 * Componente: Onboarding Inicial Guiado (2 Pasos)
 * Paso 1: Prólogo del Colapso y Puente Vida Real.
 * Paso 2: Configuración Inicial de los 4 Pilares (Piso Mínimo 1-1-1-8).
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

        <button id="btn-onb-ir-paso-2" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.92rem; display: flex; align-items: center; justify-content: center; gap: 8px;">
          <span>Entendido &bull; Trazar Mis 4 Sendas Iniciales</span>
          <img src="assets/sprites/mecanicas/mecanica_senda.png" alt="Sendas" class="pixel-icon icon-16">
        </button>
      </div>
    `;

    modalContent.querySelector('#btn-onb-ir-paso-2').addEventListener('click', () => {
      estadoApp.datos.perfil.nombre = 'Prota';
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
          <span>Siguiente: Atar 2 Cadenas Iniciales</span>
          <img src="assets/sprites/mecanicas/cadena_firme.png" alt="Cadenas" class="pixel-icon icon-16">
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

      this.abrirPaso3(sendasConfig);
    });
  }

  static abrirPaso3(sendasConfig) {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return;

    modalContent.innerHTML = `
      <div class="onboarding-wrap">
        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 2px;">
          <img src="assets/sprites/mecanicas/cadena_firme.png" alt="Cadenas" class="pixel-icon icon-24">
          <h3 style="font-size: 1.15rem; color: var(--text-primary); margin: 0;">
            Atar 2 Cadenas (Malos Hábitos a Romper)
          </h3>
        </div>
        <p style="font-size: 0.78rem; color: var(--text-muted); margin-bottom: 14px; line-height: 1.4;">
          Una <strong>Cadena</strong> representa un hábito negativo que drena tu energía y deseas erradicar de tu vida real. Necesitas <strong>21 días continuos</strong> sin recaer para romper cada una.
        </p>

        <!-- CADENA 1 -->
        <div style="margin-bottom: 14px; border-left: 3px solid #ef4444; padding-left: 10px;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <img src="assets/sprites/mecanicas/cadena_firme.png" alt="Cadena" class="pixel-icon icon-16">
            <label style="font-size: 0.84rem; font-weight: 700; color: #fca5a5;">1. Primera Cadena a Romper:</label>
          </div>
          <div style="display: flex; gap: 4px; flex-wrap: wrap; margin: 6px 0;">
            <button type="button" class="chip-sug" data-target="input-cadena-1" data-val="Desvelarme con el teléfono en la cama">Desvelarme con teléfono</button>
            <button type="button" class="chip-sug" data-target="input-cadena-1" data-val="Fumar cigarrillos o vapear">Fumar / Vapear</button>
            <button type="button" class="chip-sug" data-target="input-cadena-1" data-val="Tomar refrescos dulces / gaseosas">Tomar refrescos</button>
            <button type="button" class="btn-toggle-mas" data-target-extra="extra-cadena-1">+ Más</button>
          </div>
          <div id="extra-cadena-1" class="extra-chips-box hidden" style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-cadena-1" data-val="Comer comida chatarra / ultraprocesados">Comida chatarra</button>
            <button type="button" class="chip-sug" data-target="input-cadena-1" data-val="Consumir pornografía / dopamina rápida">Pornografía</button>
            <button type="button" class="chip-sug" data-target="input-cadena-1" data-val="Alcohol / Bebidas embriagantes">Consumir alcohol</button>
          </div>
          <input type="text" id="input-cadena-1" class="card-yermo" style="width: 100%; padding: 6px 8px; color: #fff; background: var(--bg-surface); margin-bottom: 0;" placeholder="Escribe tu mal hábito...">
        </div>

        <!-- CADENA 2 -->
        <div style="margin-bottom: 18px; border-left: 3px solid #f97316; padding-left: 10px;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <img src="assets/sprites/mecanicas/cadena_tiembla.png" alt="Cadena" class="pixel-icon icon-16">
            <label style="font-size: 0.84rem; font-weight: 700; color: #fdba74;">2. Segunda Cadena a Romper:</label>
          </div>
          <div style="display: flex; gap: 4px; flex-wrap: wrap; margin: 6px 0;">
            <button type="button" class="chip-sug" data-target="input-cadena-2" data-val="Procrastinar y aplazar tareas difíciles">Procrastinar tareas</button>
            <button type="button" class="chip-sug" data-target="input-cadena-2" data-val="Ver redes sociales al despertar">Redes al despertar</button>
            <button type="button" class="chip-sug" data-target="input-cadena-2" data-val="Gastos impulsivos innecesarios">Gastos impulsivos</button>
            <button type="button" class="btn-toggle-mas" data-target-extra="extra-cadena-2">+ Más</button>
          </div>
          <div id="extra-cadena-2" class="extra-chips-box hidden" style="display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 6px;">
            <button type="button" class="chip-sug" data-target="input-cadena-2" data-val="Comer por ansiedad sin hambre">Comer por ansiedad</button>
            <button type="button" class="chip-sug" data-target="input-cadena-2" data-val="Quejarme sin proponer soluciones">Quejas continuas</button>
            <button type="button" class="chip-sug" data-target="input-cadena-2" data-val="Quedarme sentado más de 2 horas">Sedentarismo largo</button>
          </div>
          <input type="text" id="input-cadena-2" class="card-yermo" style="width: 100%; padding: 6px 8px; color: #fff; background: var(--bg-surface); margin-bottom: 0;" placeholder="Escribe tu segundo mal hábito...">
        </div>

        <button id="btn-onb-guardar-todo" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.92rem; display: flex; align-items: center; justify-content: center; gap: 8px;">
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

    modalContent.querySelector('#btn-onb-guardar-todo').addEventListener('click', async () => {
      const c1 = modalContent.querySelector('#input-cadena-1').value.trim() || 'Desvelarme con el teléfono en la cama';
      const c2 = modalContent.querySelector('#input-cadena-2').value.trim() || 'Procrastinar y aplazar tareas difíciles';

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

      // Helper para detectar Lore e Icono según texto de Cadena
      const obtenerLoreCadena = (texto) => {
        const t = (texto || '').toLowerCase();
        if (t.includes('fumar') || t.includes('vapear') || t.includes('cigarro') || t.includes('tabaco')) {
          return { lore: 'Inhalar polvo rojo y vapores tóxicos', icon: 'assets/sprites/emojis/habitos/emoji_cadena_cigarro.png' };
        }
        if (t.includes('teléfono') || t.includes('celular') || t.includes('redes') || t.includes('pantalla') || t.includes('desvelar')) {
          return { lore: 'Atadura a la pantalla lumínica', icon: 'assets/sprites/emojis/habitos/emoji_cadena_celular.png' };
        }
        if (t.includes('procrastinar') || t.includes('aplazar') || t.includes('postergar') || t.includes('inercia')) {
          return { lore: 'Trampa de la inercia y desidia', icon: 'assets/sprites/emojis/habitos/emoji_cadena_reloj_arena.png' };
        }
        if (t.includes('chatarra') || t.includes('dulce') || t.includes('azúcar') || t.includes('refresco') || t.includes('gaseosa') || t.includes('comida')) {
          return { lore: 'Consumo de raciones adulteradas', icon: 'assets/sprites/emojis/habitos/emoji_cadena_dulce.png' };
        }
        if (t.includes('alcohol') || t.includes('beber') || t.includes('cerveza') || t.includes('licor')) {
          return { lore: 'Trago embriagante del desierto', icon: 'assets/sprites/emojis/habitos/emoji_cadena_copa.png' };
        }
        if (t.includes('gasto') || t.includes('comprar') || t.includes('dinero')) {
          return { lore: 'Fuga de recursos y chatarra', icon: 'assets/sprites/emojis/habitos/emoji_alcancia.png' };
        }
        return { lore: texto, icon: 'assets/sprites/mecanicas/cadena_firme.png' };
      };

      // Agregar las 2 cadenas con Lore y figuras dinámicas
      await estadoApp.agregarCadena(c1);
      const cad1 = estadoApp.datos.cadenas[estadoApp.datos.cadenas.length - 1];
      if (cad1) {
        const info1 = obtenerLoreCadena(c1);
        cad1.nombreLore = info1.lore;
        cad1.accionReal = c1;
        cad1.icono = info1.icon;
      }

      await estadoApp.agregarCadena(c2);
      const cad2 = estadoApp.datos.cadenas[estadoApp.datos.cadenas.length - 1];
      if (cad2) {
        const info2 = obtenerLoreCadena(c2);
        cad2.nombreLore = info2.lore;
        cad2.accionReal = c2;
        cad2.icono = info2.icon;
      }

      estadoApp.datos.perfil.onboardingCompletado = true;
      await estadoApp.guardar();

      modalContainer.classList.add('hidden');

      // Lanzar el Tour Guiado interactivo de reconocimiento
      setTimeout(() => {
        TourGuiado.iniciar();
      }, 300);
    });
  }
}
