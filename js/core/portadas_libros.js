/**
 * Portadas ilustradas de los 10 libros (idea del Director, 21 dic 2026: «que cuando lo
 * reciba la persona pueda ver una ilustración… tipo libro antiguo con adornos»).
 * Dibujadas por Claudia (IA del equipo de SAPIENSIA Clan) con tools/graficos/portadas_libros.py.
 * El libro se ve de tres cuartos (portada, lomo y canto). El título no va en los píxeles:
 * se escribe en letra real sobre la placa dorada para que siempre se lea (css .portada-libro).
 */
import { escaparHtml } from './nombre.js';

export function rutaPortada(id) {
  return `assets/sprites/libros/${id}.png`;
}

/**
 * HTML de una portada.
 * @param {object} libro   un libro de OBJETOS_SABIDURIA
 * @param {object} op      ancho en px (alto = ancho × 115/77); titulo=false para el estante pequeño
 */
export function htmlPortada(libro, { ancho = 154, titulo = true } = {}) {
  const alto = Math.round(ancho * 115 / 77);
  const letra = Math.max(8, Math.round(ancho / 14.5));
  return `
    <div class="portada-libro" style="width:${ancho}px;height:${alto}px;background-image:url('${rutaPortada(libro.id)}');" role="img" aria-label="${escaparHtml(libro.nombre)}">
      ${titulo ? `<span style="font-size:${letra}px;">${escaparHtml(libro.nombre)}</span>` : ''}
    </div>`;
}
