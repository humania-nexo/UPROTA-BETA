/**
 * Ventanas de los lazos (ver js/mundo/lazos.js): el saludo diario de Don Chui,
 * el cachorro que llega el día 20 y la pregunta por dos personas especiales.
 * Todas son breves, opcionales y aparecen dentro de la cola de apertura.
 */

import { estadoApp } from '../core/estado.js';
import { fechaLocal } from '../core/fecha.js';
import { limpiarNombre, escaparHtml, LARGO_MAX_NOMBRE } from '../core/nombre.js';
import { LazosEngine, ANIMOS } from '../mundo/lazos.js';

const NPC = 'assets/sprites/npcs/';

function abrir(html) {
  const cont = document.getElementById('modal-container');
  const content = document.getElementById('modal-content');
  if (!cont || !content) return null;
  content.innerHTML = `<div class="info-modal-wrap" style="text-align: left;">${html}</div>`;
  cont.classList.remove('hidden');
  return { cont, content };
}

const cabecera = (icono, quien, titulo) => `
  <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
    <img src="${icono}" alt="" class="pixel-icon" style="width: 48px; height: 48px;">
    <div>
      <div style="font-size: 0.8rem; color: var(--text-muted);">${quien}</div>
      <h3 style="color: var(--oro-torta-glow); font-size: 1.1rem; margin: 0; line-height: 1.3;">${titulo}</h3>
    </div>
  </div>`;

const campo = (id, placeholder) => `
  <input type="text" id="${id}" class="card-yermo" maxlength="${LARGO_MAX_NOMBRE}" autocomplete="off"
    style="width: 100%; padding: 8px 10px; color: #fff; background: var(--bg-surface); margin-bottom: 8px; font-size: 0.95rem;"
    placeholder="${placeholder}">`;

/** "Hola, María. ¿Cómo te sientes hoy?" con tres respuestas. */
export class ModalSaludo {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    const hoy = fechaLocal();
    if (!LazosEngine.tocaSaludo(datos, hoy)) return false;
    const lazos = LazosEngine.normalizar(datos);

    // Presentación (día 3, o día 14 si no quiso decirlo): primero el nombre, luego el ánimo
    const preguntaNombre = LazosEngine.tocaPreguntarNombre(datos);
    const segunda = preguntaNombre && lazos.nombrePreguntado > 0;
    const presentacion = !preguntaNombre ? '' : `
      <div id="saludo-nombre">
        <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 12px;">${segunda
          ? 'Oye, nunca me dijiste cómo te llamas. No tienes que hacerlo, pero me gustaría saber a quién saludo.'
          : 'Me llamo Don Chui. Vivo río abajo y llevo años en el Yermo. Vi humo en tu refugio y vine a ver quién andaba por aquí. ¿Y tú, cómo te llamas?'}</p>
        ${campo('input-nombre-don-chui', 'Tu nombre')}
        <div style="font-size: 0.74rem; color: var(--text-muted); margin: -2px 0 12px;">Solo se guarda en tu teléfono.</div>
        <button id="btn-decir-nombre" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold; margin-bottom: 8px;" disabled>Decirle mi nombre</button>
        <button id="btn-no-decir-nombre" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.88rem;">Prefiero no decirlo</button>
      </div>`;

    const m = abrir(`
      ${cabecera(NPC + 'don_chui_hablando.png', 'Don Chui', preguntaNombre ? (segunda ? 'Una pregunta' : 'Un vecino') : LazosEngine.textoSaludo(datos, lazos.diasAusente || 0))}
      ${presentacion}
      <div id="saludo-pregunta" class="${preguntaNombre ? 'hidden' : ''}" style="font-size: 0.98rem; color: var(--text-secondary); margin: 0 0 10px;"></div>
      <div id="saludo-opciones" class="${preguntaNombre ? 'hidden' : ''}" style="display: flex; gap: 8px;">
        ${ANIMOS.map(a => `
          <button class="btn-yermo-secondary btn-animo" data-animo="${a.id}" style="flex: 1; padding: 10px 4px; font-size: 0.85rem; display: flex; flex-direction: column; align-items: center; gap: 4px;">
            <span style="font-size: 1.5rem;">${a.emoji}</span><span>${a.etiqueta}</span>
          </button>`).join('')}
      </div>
      <div id="saludo-respuesta" class="hidden">
        <p id="saludo-texto" style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 16px;"></p>
        <button id="btn-saludo-ok" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">Gracias, Don Chui</button>
      </div>
    `);
    if (!m) return false;

    if (preguntaNombre) {
      const input = m.content.querySelector('#input-nombre-don-chui');
      const btnSi = m.content.querySelector('#btn-decir-nombre');
      input.addEventListener('input', () => { btnSi.disabled = !limpiarNombre(input.value); });
      const seguir = async (nombre) => {
        const texto = LazosEngine.recibirNombre(datos, nombre);
        await estadoApp.guardar();
        window.app?.actualizarVistas?.(datos); // la cabecera ya muestra el nombre
        m.content.querySelector('#saludo-nombre').classList.add('hidden');
        const h3 = m.content.querySelector('h3'); if (h3) h3.textContent = nombre ? `Hola, ${nombre}` : 'Hola';
        const preg = m.content.querySelector('#saludo-pregunta');
        preg.innerHTML = texto; preg.classList.remove('hidden');
        m.content.querySelector('#saludo-opciones').classList.remove('hidden');
      };
      btnSi.addEventListener('click', () => { const n = limpiarNombre(input.value); if (n) seguir(n); });
      input.addEventListener('keydown', e => { if (e.key === 'Enter' && limpiarNombre(input.value)) seguir(limpiarNombre(input.value)); });
      m.content.querySelector('#btn-no-decir-nombre').addEventListener('click', () => seguir(''));
    }

    m.content.querySelectorAll('.btn-animo').forEach(b => b.addEventListener('click', async () => {
      const texto = LazosEngine.responder(datos, b.dataset.animo, hoy);
      lazos.diasAusente = 0;
      await estadoApp.guardar();
      m.content.querySelector('#saludo-opciones').classList.add('hidden');
      m.content.querySelector('#saludo-pregunta').classList.add('hidden');
      m.content.querySelector('#saludo-texto').innerHTML = texto;
      m.content.querySelector('#saludo-respuesta').classList.remove('hidden');
    }));
    m.content.querySelector('#btn-saludo-ok').addEventListener('click', () => m.cont.classList.add('hidden'));
    return true;
  }
}

/** El día 20: un cachorro herido junto al riachuelo. La persona elige adoptarlo (y le pone nombre) o dejarlo ir. */
export class ModalCachorro {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    if (!LazosEngine.tocaCachorro(datos)) return false;

    const m = abrir(`
      ${cabecera(NPC + 'npc_perro_cimarron.png', 'Junto al riachuelo', 'Un cachorro herido')}
      <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 12px;">
        Al ir por agua oíste un chillido entre las piedras. Era un cachorro flaco, con una pata lastimada y nadie alrededor.
        Le lavaste la herida, lo envolviste en tu chamarra y lo llevaste al refugio. Pasó la noche junto al fogón.
      </p>
      <p style="font-size: 0.95rem; color: var(--text-primary); line-height: 1.55; margin: 0 0 12px;">Ya se puede apoyar en la pata. ¿Qué haces?</p>
      <div id="cachorro-eleccion" class="modal-actions" style="flex-direction: column;">
        <button id="btn-cachorro-adoptar" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">Darle refugio</button>
        <button id="btn-cachorro-soltar" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.88rem;">Dejarlo ir cuando sane</button>
      </div>
      <div id="cachorro-nombre" class="hidden">
        <label for="input-cachorro" style="display: block; font-size: 0.9rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">¿Cómo le vas a llamar?</label>
        ${campo('input-cachorro', 'Su nombre')}
        <button id="btn-cachorro-ok" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold; margin-top: 4px;">Darle un hogar</button>
      </div>
    `);
    if (!m) return false;

    m.content.querySelector('#btn-cachorro-adoptar').addEventListener('click', () => {
      m.content.querySelector('#cachorro-eleccion').classList.add('hidden');
      m.content.querySelector('#cachorro-nombre').classList.remove('hidden');
      m.content.querySelector('#input-cachorro').focus();
    });
    // Elegir es parte del juego (Director): quien lo deja ir no pierde nada, solo sigue solo
    m.content.querySelector('#btn-cachorro-soltar').addEventListener('click', async () => {
      LazosEngine.liberarCachorro(datos);
      await estadoApp.guardar();
      m.content.querySelector('.info-modal-wrap').innerHTML = `
        ${cabecera(NPC + 'npc_perro_cimarron.png', 'Junto al riachuelo', 'Libre otra vez')}
        <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 16px;">
          A los pocos días ya corría. Lo llevaste de vuelta al riachuelo y se fue trotando hacia el monte. Antes de perderse entre las piedras, volteó a mirarte una vez.
        </p>
        <button id="btn-cachorro-fin" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">Continuar</button>`;
      m.content.querySelector('#btn-cachorro-fin').addEventListener('click', () => m.cont.classList.add('hidden'));
    });

    m.content.querySelector('#btn-cachorro-ok').addEventListener('click', async () => {
      const nombre = limpiarNombre(m.content.querySelector('#input-cachorro').value);
      LazosEngine.adoptarCachorro(datos, nombre);
      await estadoApp.guardar();
      const n = escaparHtml(LazosEngine.nombreCompanero(datos));
      m.content.querySelector('.info-modal-wrap').innerHTML = `
        ${cabecera(NPC + 'npc_perro_cimarron.png', 'Tu compañero', n)}
        <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 16px;">
          ${n} movió la cola por primera vez. Desde hoy alguien te espera cada vez que vuelves al refugio. Con agua para los dos, su compañía te da ánimo cada día, y su olfato te avisa cuando algo ronda de noche.
        </p>
        <button id="btn-cachorro-fin" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">Continuar</button>`;
      m.content.querySelector('#btn-cachorro-fin').addEventListener('click', () => m.cont.classList.add('hidden'));
    });
    return true;
  }
}

/** Días 21 y 45 (como mucho dos veces): Don Chui pregunta por dos personas especiales. */
export class ModalPersonasEspeciales {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    if (!datos.perfil?.onboardingCompletado || !LazosEngine.tocaPedirPersonas(datos)) return false;

    const m = abrir(`
      ${cabecera(NPC + 'don_chui_neutral.png', 'Don Chui', 'Las personas que quieres')}
      <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 12px;">
        «Todos tenemos a alguien, aunque esté lejos. Cuéntame, ¿quiénes son dos personas importantes en tu vida? Así me acuerdo de preguntarte por ellas».
      </p>
      ${campo('input-persona-1', 'Primera persona')}
      ${campo('input-persona-2', 'Segunda persona (si quieres)')}
      <div style="font-size: 0.74rem; color: var(--text-muted); margin-bottom: 12px;">Solo se guarda en tu teléfono.</div>
      <div class="modal-actions" style="flex-direction: column;">
        <button id="btn-personas-ok" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">Guardar</button>
        <button id="btn-personas-no" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.88rem;">Ahora no</button>
      </div>
    `);
    if (!m) return false;

    const cerrar = async (nombres) => {
      LazosEngine.guardarPersonas(datos, nombres);
      await estadoApp.guardar();
      m.cont.classList.add('hidden');
    };
    m.content.querySelector('#btn-personas-ok').addEventListener('click', () => cerrar([
      limpiarNombre(m.content.querySelector('#input-persona-1').value),
      limpiarNombre(m.content.querySelector('#input-persona-2').value)
    ]));
    m.content.querySelector('#btn-personas-no').addEventListener('click', () => cerrar([]));
    return true;
  }
}
