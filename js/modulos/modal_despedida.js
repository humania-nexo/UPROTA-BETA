/**
 * La carta de Don Chui del día 364 y la elección del final del año 1
 * (ver js/mundo/despedida.js). Sale en la cola de apertura.
 *
 * - «Me despido del refugio»: Modo Fiesta de despedida (uno de los cuatro momentos que el
 *   Director guardó para la fiesta), con el recorrido del año, la bitácora para descargar
 *   y «la puerta queda abierta». La app no insiste en que vuelva.
 * - «Me quedo un tiempo más»: el juego sigue y al día siguiente llega el Vivero Silenciado.
 * - Si quien se despidió vuelve otro día: Don Chui le da la bienvenida y el camino sigue.
 */

import { estadoApp } from '../core/estado.js';
import { DespedidaEngine } from '../mundo/despedida.js';
import { ModoFiestaEngine } from './modo_fiesta.js';
import { vocativo } from '../core/nombre.js';
import { fechaLocal } from '../core/fecha.js';

const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

export class ModalDespedida {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    if (DespedidaEngine.regreso(datos)) return this.mostrarRegreso();
    if (!DespedidaEngine.cartaPendiente(datos)) return false;
    return this.mostrarCarta();
  }

  static contenedores() {
    const cont = document.getElementById('modal-container');
    const content = document.getElementById('modal-content');
    return cont && content ? { cont, content } : null;
  }

  static mostrarCarta() {
    const c = this.contenedores();
    if (!c) return false;
    const datos = estadoApp.datos;
    const v = vocativo(datos);
    c.content.innerHTML = `
      <div class="info-modal-wrap" style="text-align: left;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
          <img src="assets/sprites/npcs/don_chui_orgulloso.png" alt="" class="pixel-icon" style="width: 48px; height: 48px;">
          <div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Una carta doblada en cuatro</div>
            <h3 style="color: var(--oro-torta-glow); font-size: 1.1rem; margin: 0; line-height: 1.3;">La carta de Don Chui</h3>
          </div>
        </div>
        <div style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.6; font-style: italic;">
          <p style="margin: 0 0 10px;">Hola${v}:</p>
          <p style="margin: 0 0 10px;">Hace casi un año llegaste a un techo con goteras, sin ganas ni de levantarte. Y mírate. Cada día que marcaste fue un ladrillo. Ya no eres quien llegó.</p>
          <p style="margin: 0 0 10px;">Ya estás listo o lista. Eres fuerte, aunque a veces no lo sientas, y aquí todos estamos orgullosos de ti. Lo que aprendiste ya no se te olvida. Ahora tú puedes ser refugio para otros.</p>
          <p style="margin: 0 0 10px;">Este viejo no te va a retener. El refugio se hizo para acompañarte en el camino difícil, no para que vivas en él. Si sientes que es hora de irte, vete con la frente en alto. Y si quieres quedarte un tiempo más, aquí hay café y trabajo.</p>
          <p style="margin: 0;">Con cariño, Don Chui.</p>
        </div>
        <div style="font-size: 0.8rem; color: var(--text-muted); margin: 14px 0 8px;">¿Qué haces?</div>
        <button id="btn-despedida-irse" class="btn-yermo-secondary" style="display: block; width: 100%; text-align: left; padding: 10px 12px; margin-bottom: 8px; line-height: 1.4;">
          <strong style="display: block; font-size: 0.88rem;">Me despido del refugio</strong>
          <span style="font-size: 0.78rem; color: var(--text-muted);">Ves tu recorrido del año y te llevas tu bitácora. La puerta queda abierta.</span>
        </button>
        <button id="btn-despedida-quedarse" class="btn-yermo-secondary" style="display: block; width: 100%; text-align: left; padding: 10px 12px; line-height: 1.4;">
          <strong style="display: block; font-size: 0.88rem;">Me quedo un tiempo más</strong>
          <span style="font-size: 0.78rem; color: var(--text-muted);">El camino sigue. Mañana, algo te espera en el monte.</span>
        </button>
      </div>`;
    c.cont.classList.remove('hidden');

    c.content.querySelector('#btn-despedida-irse').addEventListener('click', async () => {
      DespedidaEngine.elegir(estadoApp.datos, 'irse');
      await estadoApp.guardar();
      this.fiestaDespedida();
    });
    c.content.querySelector('#btn-despedida-quedarse').addEventListener('click', async () => {
      DespedidaEngine.elegir(estadoApp.datos, 'quedarse');
      await estadoApp.guardar();
      ModoFiestaEngine.activar({
        tipo: 'despedida',
        titulo: 'Un año en el Yermo',
        subtitulo: 'Y el camino sigue',
        detalle: 'Don Chui sonríe y pone otra olla de café. «Me lo imaginaba. Descansa hoy, que mañana te quiero enseñar algo allá en el monte. Algo que nadie ha visto.»'
      });
    });
    return true;
  }

  static htmlRecorrido(r) {
    const filas = [
      ['Días en el Yermo', r.dias],
      ['Nivel del refugio', r.nivel],
      ['Marcas en tus sendas', r.totalMarcas],
      r.sendaTop ? ['La que más cuidaste', `${r.sendaTop.nombre} (${r.sendaTop.veces})`] : null,
      ...r.cadenas.map(c => ['Días libres de ' + c.nombre, c.limpios]),
      r.semanasAhorro ? ['Veces que ahorraste', r.semanasAhorro] : null,
      r.obras.length ? ['Obras levantadas', r.obras.length] : null,
      r.libros.length ? ['Libros que llegaron a ti', r.libros.length] : null
    ].filter(Boolean);
    return `
      <div style="display: grid; grid-template-columns: 1fr auto; gap: 4px 10px; font-size: 0.8rem; margin-bottom: 10px;">
        ${filas.map(([k, val]) => `<span style="color: var(--text-muted);">${k}</span><strong style="color: var(--oro-torta-glow); text-align: right;">${val}</strong>`).join('')}
      </div>`;
  }

  static fiestaDespedida() {
    const datos = estadoApp.datos;
    const r = DespedidaEngine.resumen(datos);
    ModoFiestaEngine.activar({
      tipo: 'despedida',
      titulo: 'Un año en el Yermo',
      subtitulo: 'La puerta queda abierta',
      detalle: `
        ${this.htmlRecorrido(r)}
        <span style="display: block; margin-bottom: 10px;">Llegaste sin ganas y te vas con ${plural(r.dias, 'día', 'días')} de camino a cuestas. Llévate tu bitácora: es tuya. Si un día vuelves, todo sigue aquí, y nadie te va a reclamar nada.</span>
        <button id="btn-descargar-bitacora-anio" class="btn-yermo-secondary" style="width: 100%; padding: 10px; font-size: 0.82rem;">📜 Descargar mi año en el Yermo (.txt)</button>
        <span id="txt-bitacora-anio" style="display: block; font-size: 0.72rem; color: var(--text-muted); margin-top: 6px;"></span>`
    });
    const btn = document.getElementById('btn-descargar-bitacora-anio');
    btn?.addEventListener('click', () => {
      const texto = DespedidaEngine.textoBitacora(estadoApp.datos);
      const url = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = `uprota_mi_anio_${fechaLocal()}.txt`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      const t = document.getElementById('txt-bitacora-anio');
      if (t) t.textContent = 'Listo: quedó en tus descargas.';
    });
  }

  static mostrarRegreso() {
    const c = this.contenedores();
    if (!c) return false;
    DespedidaEngine.recibirDeVuelta(estadoApp.datos);
    estadoApp.guardar();
    const v = vocativo(estadoApp.datos);
    c.content.innerHTML = `
      <div class="info-modal-wrap" style="text-align: left;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
          <img src="assets/sprites/npcs/don_chui_hablando.png" alt="" class="pixel-icon" style="width: 48px; height: 48px;">
          <h3 style="color: var(--oro-torta-glow); font-size: 1.1rem; margin: 0;">Mira quién volvió</h3>
        </div>
        <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 14px; font-style: italic;">¡Ándale${v}! Dejé la puerta abierta, ¿ves? Tu refugio está tal como lo dejaste. No tienes que explicarme nada: aquí volver nunca es retroceder. Siéntate, que el café ya está.</p>
        <button id="btn-cerrar-regreso" class="btn-yermo-primary" style="width: 100%; padding: 12px;">Continuar</button>
      </div>`;
    c.cont.classList.remove('hidden');
    c.content.querySelector('#btn-cerrar-regreso').addEventListener('click', () => c.cont.classList.add('hidden'));
    return true;
  }
}
