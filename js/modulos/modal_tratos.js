/**
 * Ventanas de los paquetes de ayuda (Don Chui) y del vendedor del Enclave
 * (ver js/mundo/paquetes_ayuda.js). Salen en la cola de apertura. Siempre se puede decir
 * que no, sin reproche.
 */

import { estadoApp } from '../core/estado.js';
import { PaquetesAyudaEngine } from '../mundo/paquetes_ayuda.js';
import { fechaLocal } from '../core/fecha.js';
import { vocativo, escaparHtml } from '../core/nombre.js';

function pintar({ icono, quien, titulo, texto, detalle, si, no, alDecidir }) {
  const cont = document.getElementById('modal-container');
  const content = document.getElementById('modal-content');
  if (!cont || !content) return false;
  content.innerHTML = `
    <div class="info-modal-wrap" style="text-align: left;">
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
        <img src="${icono}" alt="" class="pixel-icon" style="width: 44px; height: 44px;">
        <div>
          <div style="font-size: 0.8rem; color: var(--text-muted);">${quien}</div>
          <h3 style="color: var(--oro-torta-glow); font-size: 1.08rem; margin: 0; line-height: 1.3;">${titulo}</h3>
        </div>
      </div>
      <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 10px; font-style: italic;">${texto}</p>
      <div class="card-yermo" style="background: rgba(0,0,0,0.35); padding: 8px 10px; margin-bottom: 12px; font-size: 0.82rem; color: var(--text-primary);">${detalle}</div>
      <button id="btn-trato-si" class="btn-yermo-primary" style="display: block; width: 100%; padding: 11px; margin-bottom: 8px;">${si}</button>
      <button id="btn-trato-no" class="btn-yermo-secondary" style="display: block; width: 100%; padding: 10px;">${no}</button>
    </div>`;
  cont.classList.remove('hidden');
  const cerrarCon = async (acepta) => {
    const resultado = alDecidir(acepta);
    await estadoApp.guardar();
    content.innerHTML = `
      <div class="info-modal-wrap" style="text-align: left;">
        <h3 style="color: var(--oro-torta-glow); font-size: 1.05rem; margin: 0 0 10px;">${titulo}</h3>
        <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.55; margin: 0 0 14px;">${resultado}</p>
        <button id="btn-trato-cerrar" class="btn-yermo-primary" style="width: 100%; padding: 12px;">Continuar</button>
      </div>`;
    content.querySelector('#btn-trato-cerrar').addEventListener('click', () => cont.classList.add('hidden'));
  };
  content.querySelector('#btn-trato-si').addEventListener('click', () => cerrarCon(true));
  content.querySelector('#btn-trato-no').addEventListener('click', () => cerrarCon(false));
  return true;
}

export class ModalPaqueteAyuda {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    const paquete = PaquetesAyudaEngine.paqueteDeHoy(datos, fechaLocal());
    if (!paquete) return false;
    const lista = PaquetesAyudaEngine.describir(paquete.items);
    return pintar({
      icono: 'assets/sprites/npcs/npc_don_chui_caminando.png',
      quien: 'Don Chui, antes de irse',
      titulo: 'Un paquete de ayuda',
      texto: `Oye${vocativo(datos)}, antes de que me vaya. ${(datos.comunicacion?.fase || 0) >= 1 ? 'Ya lo anunciaron en Pakari Radio: andamos juntando para la colecta. ' : ''}${paquete.pedido} ¿Me dejas llevarles un poco?`,
      detalle: `📦 Paquete: <strong>${escaparHtml(lista)}</strong><br><span style="color: var(--text-muted); font-size: 0.76rem;">Solo lo que te sobra: tu refugio guarda su reserva y lo que piden tus obras.</span>`,
      si: '🤝 Donar',
      no: 'Esta vez no',
      alDecidir: (acepta) => PaquetesAyudaEngine.decidir(estadoApp.datos, paquete, acepta)
    });
  }
}

export class ModalVendedorEnclave {
  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    const trato = PaquetesAyudaEngine.vendedorDeHoy(datos);
    if (!trato) return false;
    return pintar({
      icono: trato.icono,
      quien: trato.npc,
      titulo: 'La Caravana de la Sal',
      texto: trato.texto,
      detalle: `⚖️ Te compra <strong>${trato.cantidad} raciones</strong> y te paga con <strong>${escaparHtml(trato.pago.nombre)}</strong>, que te falta para una obra.`
        + (trato.sobraDespues > 0 ? `<br><span style="color: var(--text-muted); font-size: 0.76rem;">Aun así te sobrarán ${trato.sobraDespues} raciones que no caben en tu despensa: alguien que las necesite podría aprovecharlas.</span>` : ''),
      si: 'Hacer el trato',
      no: 'No, gracias',
      alDecidir: (acepta) => PaquetesAyudaEngine.decidirVendedor(estadoApp.datos, trato, acepta)
    });
  }
}
