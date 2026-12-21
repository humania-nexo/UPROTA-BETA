/**
 * Lector de libros completos (descarga opcional por libro).
 * - El libro se descarga solo si la persona lo pide y queda en su propia caché para leer sin conexión.
 * - Guarda la página donde ibas (estadoApp.datos.lecturas[idLibro] = { s, p }).
 * - Paisaje sonoro opcional mientras lees.
 * - Dos modos de página (idea de David, 21 dic): "Papel" (fondo claro y letra oscura,
 *   el modo por defecto, para leer cómodo) y "Noche" (fondo oscuro). Se guarda en _ajustes.
 * El texto siempre se inserta con textContent (nunca como HTML).
 */
import { estadoApp } from '../core/estado.js';
import { audioProcedural } from '../core/audio_procedural.js';
import { LIBROS_LECTURA, CREDITOS_LECTURA } from '../data/biblioteca_lectura.js';
import { OBJETOS_SABIDURIA } from '../data/sabiduria_textos.js';

const CACHE_LIBROS = 'uprota-libros-v1';
const CARACTERES_POR_PAGINA = 1100;

/** Colores de la página según el modo elegido. */
const MODOS_PAGINA = {
  papel: { fondo: '#f8f4ea', texto: '#231d16', icono: '🌙', etiqueta: 'Cambiar a página oscura' },
  noche: { fondo: '#14100c', texto: '#f1e7d6', icono: '☀️', etiqueta: 'Cambiar a página clara' }
};

function el(tag, estilo = '', texto = null) {
  const e = document.createElement(tag);
  if (estilo) e.style.cssText = estilo;
  if (texto !== null) e.textContent = texto;
  return e;
}

function nombreLibro(id) {
  return Object.values(OBJETOS_SABIDURIA).find(l => l.id === id)?.nombre || 'Libro';
}

export class LectorLibros {
  static tieneLectura(id) {
    return !!LIBROS_LECTURA[id];
  }

  /** Texto del botón de lectura: "Seguir leyendo" si la persona ya había empezado. */
  static textoBoton(id) {
    const prog = estadoApp.datos?.lecturas?.[id];
    return prog ? '📖 Seguir leyendo' : '📖 Leer el libro completo';
  }

  static async estaDescargado(id) {
    const info = LIBROS_LECTURA[id];
    if (!info || !('caches' in window)) return false;
    const cache = await caches.open(CACHE_LIBROS);
    return !!(await cache.match(info.archivo));
  }

  static async descargar(id) {
    const info = LIBROS_LECTURA[id];
    const res = await fetch(info.archivo, { cache: 'no-cache' });
    if (!res.ok) throw new Error('No se pudo descargar');
    if ('caches' in window) {
      const cache = await caches.open(CACHE_LIBROS);
      await cache.put(info.archivo, res.clone());
    }
    return res.json();
  }

  static async cargar(id) {
    const info = LIBROS_LECTURA[id];
    if ('caches' in window) {
      const cache = await caches.open(CACHE_LIBROS);
      const res = await cache.match(info.archivo);
      if (res) return res.json();
    }
    return null;
  }

  static async borrarDescarga(id) {
    const info = LIBROS_LECTURA[id];
    if (!info || !('caches' in window)) return;
    const cache = await caches.open(CACHE_LIBROS);
    await cache.delete(info.archivo);
  }

  /** Divide una sección en páginas de tamaño cómodo para el celular. */
  static paginar(parrafos) {
    const paginas = [];
    let actual = [];
    let largo = 0;
    for (const p of parrafos) {
      if (actual.length && largo + p.length > CARACTERES_POR_PAGINA) {
        paginas.push(actual);
        actual = [];
        largo = 0;
      }
      actual.push(p);
      largo += p.length;
    }
    if (actual.length) paginas.push(actual);
    return paginas.length ? paginas : [[]];
  }

  // ---------- Interfaz ----------

  static crearOverlay() {
    document.getElementById('lector-overlay')?.remove();
    const ov = el('div', `position: fixed; inset: 0; z-index: 9000; background: #14100c; color: var(--text-primary);
      display: flex; flex-direction: column; padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom) 0;`);
    ov.id = 'lector-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-label', 'Lector de libros');
    document.body.appendChild(ov);
    return ov;
  }

  static cerrar() {
    document.getElementById('lector-overlay')?.remove();
  }

  static tarjetaCreditos(id, contenedor) {
    const c = CREDITOS_LECTURA[id] || {};
    const caja = el('div', 'background: rgba(0,0,0,0.35); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 10px 12px; font-size: 0.8rem; line-height: 1.5; color: var(--text-secondary); margin: 10px 0;');
    const filas = [
      ['Autor', c.autor], ['Traducción', c.traductor], ['Edición', c.edicion], ['Fuente', c.fuente], ['Licencia', c.licencia]
    ];
    filas.forEach(([k, v]) => {
      if (!v) return;
      const f = el('div');
      f.appendChild(el('strong', 'color: var(--text-primary);', `${k}: `));
      f.appendChild(document.createTextNode(v));
      caja.appendChild(f);
    });
    contenedor.appendChild(caja);
  }

  /** Punto de entrada: pide permiso para descargar si hace falta y abre el libro. */
  static async abrir(id) {
    const info = LIBROS_LECTURA[id];
    if (!info) return;
    const ov = this.crearOverlay();
    const libro = await this.cargar(id);
    if (libro) return this.mostrarLibro(id, libro, ov);

    // Pantalla de descarga opcional
    const wrap = el('div', 'margin: auto; max-width: 420px; width: 100%; padding: 20px; box-sizing: border-box;');
    wrap.appendChild(el('div', 'font-size: 2rem; text-align: center;', '📖'));
    wrap.appendChild(el('h3', 'text-align: center; color: var(--oro-torta-glow); margin: 6px 0 4px; font-size: 1.1rem;', nombreLibro(id)));
    wrap.appendChild(el('p', 'text-align: center; font-size: 0.82rem; color: var(--text-muted); line-height: 1.5; margin: 0;',
      `Puedes leer el libro completo aquí. Es una descarga opcional de ${info.pesoMB} MB y después queda guardado para leer sin conexión.`));
    this.tarjetaCreditos(id, wrap);
    const estado = el('p', 'text-align: center; font-size: 0.8rem; color: #fca5a5; min-height: 1.2em; margin: 4px 0;');
    const btn = el('button', 'width: 100%; padding: 12px; font-size: 0.92rem; margin-top: 6px;', `Descargar (${info.pesoMB} MB)`);
    btn.className = 'btn-yermo-primary';
    btn.id = 'btn-lector-descargar';
    const cancelar = el('button', 'width: 100%; padding: 10px; font-size: 0.85rem; margin-top: 8px;', 'Ahora no');
    cancelar.className = 'btn-yermo-secondary';
    cancelar.addEventListener('click', () => this.cerrar());
    btn.addEventListener('click', async () => {
      btn.disabled = true;
      btn.textContent = 'Descargando…';
      estado.textContent = '';
      try {
        const datos = await this.descargar(id);
        this.mostrarLibro(id, datos, ov);
      } catch (e) {
        btn.disabled = false;
        btn.textContent = `Reintentar (${info.pesoMB} MB)`;
        estado.textContent = 'No se pudo descargar. Revisa tu conexión e inténtalo de nuevo.';
      }
    });
    wrap.append(estado, btn, cancelar);
    ov.appendChild(wrap);
  }

  static mostrarLibro(id, libro, ov) {
    ov.textContent = '';
    if (!estadoApp.datos.lecturas) estadoApp.datos.lecturas = {};
    const prog = estadoApp.datos.lecturas[id] || { s: 0, p: 0 };
    const pref = estadoApp.datos.lecturas._ajustes || { fuente: 1.0 };
    if (!MODOS_PAGINA[pref.modo]) pref.modo = 'papel';
    let s = Math.min(prog.s || 0, libro.secciones.length - 1);
    let paginas = this.paginar(libro.secciones[s].parrafos);
    let p = Math.min(prog.p || 0, paginas.length - 1);

    // Cabecera
    const cab = el('div', 'display: flex; align-items: center; gap: 6px; padding: 8px 10px; border-bottom: 1px solid var(--border-subtle); background: #1c1712;');
    const titulo = el('div', 'flex: 1; min-width: 0; font-size: 0.86rem; font-weight: 700; color: var(--oro-torta-glow); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;', libro.titulo);
    const mkBtn = (txt, label) => {
      const b = el('button', 'min-width: 36px; height: 36px; padding: 0 8px; font-size: 0.85rem;', txt);
      b.className = 'btn-yermo-secondary';
      b.setAttribute('aria-label', label);
      return b;
    };
    const bMenos = mkBtn('A−', 'Letra más pequeña');
    const bMas = mkBtn('A+', 'Letra más grande');
    const bModo = mkBtn('', '');
    const bSonido = mkBtn(audioProcedural.isAmbienteActivo() ? '🔊' : '🔈', 'Paisaje sonoro');
    const bInfo = mkBtn('ⓘ', 'Créditos');
    const bCerrar = mkBtn('✕', 'Cerrar lector');
    cab.append(titulo, bMenos, bMas, bModo, bSonido, bInfo, bCerrar);

    // Selector de sección
    const sel = el('select', 'margin: 8px 10px 0; padding: 8px; font-size: 0.85rem; background: var(--bg-surface, #1c1712); color: var(--text-primary); border: 1px solid var(--border-subtle); border-radius: 6px;');
    sel.setAttribute('aria-label', 'Ir a la sección');
    let grupo = null;
    let grupoNombre = null;
    libro.secciones.forEach((sec, i) => {
      const op = el('option', '', sec.titulo);
      op.value = String(i);
      if (sec.libro) {
        if (sec.libro !== grupoNombre) {
          grupo = document.createElement('optgroup');
          grupo.label = sec.libro;
          grupoNombre = sec.libro;
          sel.appendChild(grupo);
        }
        grupo.appendChild(op);
      } else {
        sel.appendChild(op);
      }
    });

    // Texto
    const texto = el('div', 'flex: 1; overflow-y: auto; padding: 14px 18px 20px; line-height: 1.75; font-family: Georgia, "Times New Roman", serif; max-width: 40em; width: 100%; margin: 0 auto; box-sizing: border-box;');
    texto.id = 'lector-texto';

    // Pie
    const pie = el('div', 'display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-top: 1px solid var(--border-subtle); background: #1c1712;');
    const bAnt = el('button', 'flex: 1; padding: 10px; font-size: 0.9rem;', '◀ Anterior');
    bAnt.className = 'btn-yermo-secondary';
    bAnt.id = 'btn-lector-anterior';
    const indicador = el('div', 'flex: 1.2; text-align: center; font-size: 0.72rem; color: var(--text-muted); font-family: var(--font-mono);');
    indicador.id = 'lector-indicador';
    const bSig = el('button', 'flex: 1; padding: 10px; font-size: 0.9rem;', 'Siguiente ▶');
    bSig.className = 'btn-yermo-primary';
    bSig.id = 'btn-lector-siguiente';
    pie.append(bAnt, indicador, bSig);

    ov.append(cab, sel, texto, pie);

    let guardadoPendiente = null;
    const guardar = () => {
      estadoApp.datos.lecturas[id] = { s, p, fecha: new Date().toISOString() };
      estadoApp.datos.lecturas._ajustes = pref;
      clearTimeout(guardadoPendiente);
      guardadoPendiente = setTimeout(() => estadoApp.guardar(), 400);
    };

    // Aplica el modo de página (Papel / Noche) al fondo y al texto.
    const aplicarModo = () => {
      const m = MODOS_PAGINA[pref.modo];
      ov.style.background = m.fondo;
      texto.style.color = m.texto;
      bModo.textContent = m.icono;
      bModo.setAttribute('aria-label', m.etiqueta);
      bModo.title = m.etiqueta;
    };
    aplicarModo();

    const pintar = () => {
      texto.textContent = '';
      texto.style.fontSize = `${pref.fuente}rem`;
      const sec = libro.secciones[s];
      if (p === 0) texto.appendChild(el('h4', 'font-family: inherit; color: var(--oro-torta-glow); font-size: 1.05em; margin: 0 0 10px;', sec.titulo));
      paginas[p].forEach(par => texto.appendChild(el('p', 'margin: 0 0 0.9em; white-space: pre-line;', par)));
      // Créditos al final del libro
      if (s === libro.secciones.length - 1 && p === paginas.length - 1) {
        texto.appendChild(el('p', 'text-align: center; color: var(--text-muted); margin-top: 18px;', '— Fin —'));
        this.tarjetaCreditos(id, texto);
      }
      sel.value = String(s);
      indicador.textContent = `${sec.titulo} · ${p + 1}/${paginas.length}`;
      bAnt.disabled = s === 0 && p === 0;
      bSig.disabled = s === libro.secciones.length - 1 && p === paginas.length - 1;
      texto.scrollTop = 0;
      guardar();
    };

    const irSeccion = (nueva, alFinal = false) => {
      s = nueva;
      paginas = this.paginar(libro.secciones[s].parrafos);
      p = alFinal ? paginas.length - 1 : 0;
      pintar();
    };
    const siguiente = () => {
      if (p < paginas.length - 1) { p++; pintar(); }
      else if (s < libro.secciones.length - 1) irSeccion(s + 1);
    };
    const anterior = () => {
      if (p > 0) { p--; pintar(); }
      else if (s > 0) irSeccion(s - 1, true);
    };

    bSig.addEventListener('click', siguiente);
    bAnt.addEventListener('click', anterior);
    sel.addEventListener('change', () => irSeccion(Number(sel.value)));
    bMas.addEventListener('click', () => { pref.fuente = Math.min(1.6, +(pref.fuente + 0.1).toFixed(2)); pintar(); });
    bMenos.addEventListener('click', () => { pref.fuente = Math.max(0.8, +(pref.fuente - 0.1).toFixed(2)); pintar(); });
    bModo.addEventListener('click', () => {
      pref.modo = pref.modo === 'papel' ? 'noche' : 'papel';
      aplicarModo();
      guardar();
    });
    bSonido.addEventListener('click', () => {
      if (audioProcedural.isAmbienteActivo()) audioProcedural.stopAmbienteProcedural();
      else audioProcedural.startAmbienteProcedural('fogon');
      bSonido.textContent = audioProcedural.isAmbienteActivo() ? '🔊' : '🔈';
    });
    bCerrar.addEventListener('click', () => this.cerrar());
    bInfo.addEventListener('click', () => this.mostrarInfo(id, libro, ov, () => pintar()));

    // Deslizar con el dedo para pasar página
    let x0 = null;
    texto.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    texto.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 60) (dx < 0 ? siguiente : anterior)();
    });

    pintar();
  }

  static mostrarInfo(id, libro, ov, volver) {
    const panel = el('div', 'position: absolute; inset: 0; background: rgba(10,8,6,0.96); display: flex; flex-direction: column; padding: 20px; box-sizing: border-box; overflow-y: auto;');
    panel.appendChild(el('h3', 'color: var(--oro-torta-glow); margin: 0 0 4px; font-size: 1.05rem;', libro.titulo));
    this.tarjetaCreditos(id, panel);
    if (libro.nota) panel.appendChild(el('p', 'font-size: 0.78rem; color: var(--text-muted);', libro.nota));
    if (libro.fuenteUrl) {
      const a = el('a', 'font-size: 0.78rem; color: #7dd3fc; word-break: break-all;', libro.fuenteUrl);
      a.href = libro.fuenteUrl;
      a.target = '_blank';
      a.rel = 'noopener';
      panel.appendChild(a);
    }
    const borrar = el('button', 'margin-top: 16px; padding: 10px; font-size: 0.82rem;', 'Borrar descarga de este celular');
    borrar.className = 'btn-yermo-secondary';
    borrar.addEventListener('click', async () => {
      await this.borrarDescarga(id);
      this.cerrar();
    });
    const ok = el('button', 'margin-top: 10px; padding: 12px; font-size: 0.9rem;', 'Seguir leyendo');
    ok.className = 'btn-yermo-primary';
    ok.addEventListener('click', () => { panel.remove(); volver(); });
    panel.append(borrar, ok);
    ov.appendChild(panel);
  }
}
