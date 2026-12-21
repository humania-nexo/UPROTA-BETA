/**
 * Ficha de un libro con su portada (idea del Director, 21 dic 2026).
 * - Al recibir un libro (por cualquier camino de la historia) se abre una vez con la
 *   portada grande, el autor y la sinopsis: «no estás viendo un papel suelto».
 * - Desde el estante de El Hogar se puede volver a abrir tocando la portada.
 * datos.portadasVistas guarda qué libros ya se mostraron.
 */
import { estadoApp } from '../core/estado.js';
import { OBJETOS_SABIDURIA } from '../data/sabiduria_textos.js';
import { htmlPortada } from '../core/portadas_libros.js';
import { escaparHtml } from '../core/nombre.js';
import { LectorLibros } from './lector_libros.js';

const PILAR = { mente: '📜 Mente', espiritu: '🔥 Espíritu', cuerpo: '💪 Cuerpo', taller: '🔧 Taller' };

function libroPorId(id) {
  return Object.values(OBJETOS_SABIDURIA).find(l => l.id === id) || null;
}

export class ModalLibro {
  /** Partidas viejas: los libros que ya tenían cuentan como vistos (no se abren todos de golpe). */
  static normalizar(datos) {
    if (!Array.isArray(datos.portadasVistas)) datos.portadasVistas = [...(datos.objetosSabiduriaInventario || [])];
    return datos.portadasVistas;
  }

  static mostrarSiCorresponde() {
    const datos = estadoApp.datos;
    const vistas = this.normalizar(datos);
    const nuevo = (datos.objetosSabiduriaInventario || []).find(id => !vistas.includes(id) && libroPorId(id));
    if (!nuevo) return false;
    vistas.push(nuevo);
    estadoApp.guardar();
    return this.mostrar(nuevo, { nuevo: true });
  }

  static mostrar(id, { nuevo = false } = {}) {
    const libro = libroPorId(id);
    const cont = document.getElementById('modal-container');
    const content = document.getElementById('modal-content');
    if (!libro || !cont || !content) return false;
    content.innerHTML = `
      <div class="info-modal-wrap" style="max-height: 85vh; overflow-y: auto; text-align: center;">
        ${nuevo ? '<div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">📖 Llegó un libro a tu refugio</div>' : ''}
        <div style="display: flex; justify-content: center; margin-bottom: 14px;">${htmlPortada(libro, { ancho: 170 })}</div>
        <h3 style="color: var(--oro-torta-glow); font-size: 1.1rem; margin: 0 0 2px;">${escaparHtml(libro.nombre)}</h3>
        <div style="font-size: 0.85rem; color: var(--text-muted); font-style: italic; margin-bottom: 10px;">${escaparHtml(libro.autor)} · ${PILAR[libro.pilar] || ''}</div>
        <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.5; text-align: left; margin: 0 0 16px;">${libro.desc}</p>
        ${nuevo ? '<p style="font-size: 0.8rem; color: var(--text-muted); margin: 0 0 14px;">Ya está en tu estante de El Hogar. Puedes leerlo completo y equiparlo cuando quieras.</p>' : ''}
        ${LectorLibros.tieneLectura(id) ? `<button id="btn-leer-desde-ficha" class="btn-yermo-secondary" style="width: 100%; padding: 11px; font-size: 0.9rem; margin-bottom: 8px; border-color: #38bdf8; color: #bae6fd;">${LectorLibros.textoBoton(id)}</button>` : ''}
        <button id="btn-cerrar-libro" class="btn-yermo-primary" style="width: 100%; padding: 12px; font-size: 0.95rem; font-weight: bold;">${nuevo ? 'Lo pongo en mi estante' : 'Cerrar'}</button>
      </div>`;
    cont.classList.remove('hidden');
    content.querySelector('#btn-cerrar-libro').addEventListener('click', () => cont.classList.add('hidden'));
    // Leer ya mismo, de forma voluntaria (sin equiparlo): cierra la ficha y abre el lector.
    content.querySelector('#btn-leer-desde-ficha')?.addEventListener('click', () => {
      cont.classList.add('hidden');
      LectorLibros.abrir(id);
    });
    return true;
  }
}
