/**
 * Vista: Refugio, Bioenergía, Almacén y 10 Niveles
 */

import { estadoApp } from '../core/estado.js';
import { RefugioMundoEngine, DioramaEngine } from '../mundo/refugio_engine.js';
import { NIVELES_REFUGIO } from '../data/niveles_refugio.js';
import { audioProcedural } from '../core/audio_procedural.js';
import { ProyectosEngine } from '../mundo/proyectos_engine.js';
import { DonesEngine } from '../mundo/dones_pilares.js';
import { LazosEngine } from '../mundo/lazos.js';
import { EventosSemanalesEngine } from '../mundo/eventos_semanales.js';
import { escaparHtml, nombrePersona } from '../core/nombre.js';
import { CuadernoEngine } from '../mundo/cuaderno_refugio.js';
import { conoceA } from '../core/conocidos.js';
import { ModulosEngine } from '../mundo/modulos_desbloqueo.js';

export class VistaRefugio {
  constructor(contenedor) {
    this.contenedor = contenedor;
  }

  obtenerIconoTransporte(tipoBolsa = '') {
    const t = (tipoBolsa || '').toLowerCase();
    if (t.includes('trailer') || t.includes('remolque')) return 'assets/sprites/ui/ui_transporte_bici_trailer_combo.png';
    if (t.includes('bici') || t.includes('bicicleta')) return 'assets/sprites/items/item_bici_expedicion.png';
    return 'assets/sprites/items/caja_expedicion.png';
  }

  render(estado) {
    const infoNivel = estadoApp.infoNivelRefugio;
    const evaluacionSubida = RefugioMundoEngine.puedeSubirNivel(estado.nivelRefugio, estado.recursos, estado);
    const iconoTransporte = this.obtenerIconoTransporte(estado.bolsa.tipo);

    this.contenedor.innerHTML = `
      <div class="refugio-hero">
        <!-- DIORAMA MODULAR POR CAPAS (PLANTILLA EVOLUTIVA) -->
        <div class="refugio-diorama-wrap">
          ${DioramaEngine.render(estado)}
        </div>

        <!-- RESIDUO DE CÓDIGO TRANSMEDIA (UNIVERSO PROIECTIO) -->
        <div class="diorama-transmedia-tag" style="font-family: var(--font-mono); font-size: 0.72rem; color: rgba(255,255,255,0.22); letter-spacing: 0.5px; text-align: center; margin-top: -2px; margin-bottom: 6px; user-select: text;" title="Inscripción de sector">
          ${DioramaEngine.obtenerCodigoTransmedia(estado.nivelRefugio)}
        </div>

        <span class="refugio-stage-tag">Nivel ${infoNivel.nivel} &bull; ${infoNivel.nombre}</span>
        <div class="refugio-titulo-row">
          <img src="assets/sprites/ui/tab_refugio.png" alt="Refugio" class="pixel-icon icon-24">
          <span>${nombrePersona(estado) ? 'Refugio de ' + escaparHtml(nombrePersona(estado)) : 'Tu refugio'}</span>
        </div>
        <p class="refugio-desc">${infoNivel.descripcion}</p>
        ${LazosEngine.tieneCompanero(estado) ? `<p class="refugio-desc" style="color: #fed7aa;">🐾 ${LazosEngine.lineaCompanero(estado, DioramaEngine.obtenerFaseHoraria().id)}</p>` : ''}

        <!-- PANEL DE ENERGÍA (Oculto hasta que se descubran fuentes y almacenamiento) -->
        ${estado.bioenergia?.biciGeneradorConstruido ? `
          <div class="bioenergia-panel">
            <div class="bioenergia-head">
              <span>⚡ Red Eléctrica del Refugio</span>
              <span>${estado.bioenergia.nivelCarga}% Almacenado</span>
            </div>
            <div class="bioenergia-barra-wrap">
              <div class="bioenergia-barra" style="width: ${estado.bioenergia.nivelCarga}%;"></div>
            </div>
            <div style="font-size: 0.72rem; color: var(--text-muted); margin-top: 2px;">
              Se carga con tu cuerpo: cada senda de Cuerpo que cumples es pedalear (+35%). Guárdala para las noches que la necesites.
            </div>
          </div>
        ` : ''}

        ${evaluacionSubida.posible ? `
          <button id="btn-subir-nivel-refugio" class="btn-yermo-primary" style="width: 100%; margin-top: 8px;">
            🔨 Mejorar Refugio a Nivel ${estado.nivelRefugio + 1} (${evaluacionSubida.siguienteInfo.nombre})
          </button>
        ` : this.renderRequisitosNivel(estado, evaluacionSubida)}
      </div>

      ${this.renderSustento(estado)}
      ${this.renderDones(estado)}
      ${this.renderAvisoPendiente(estado)}
      ${this.renderProyecto(estado)}
      ${this.renderCuadernoTaller(estado)}

      <!-- PANEL DE BOLSA / TRANSPORTE DE PESO REAL -->
      <div class="bolsa-panel">
        <div class="bolsa-head">
          <span class="bolsa-titulo" style="display: flex; align-items: center; gap: 6px;">
            <img src="${iconoTransporte}" alt="Transporte" class="pixel-icon icon-24" style="image-rendering: pixelated;">
            <span>${estado.bolsa.tipo}</span>
          </span>
          <span class="bolsa-peso-badge">${estado.bolsa.pesoActualKg} / ${estado.bolsa.capacidadKg} kg</span>
        </div>
        <div class="bolsa-items-grid">
          ${estado.bolsa.items.map(item => `
            <div class="bolsa-item-chip">
              <span>${item.nombre} (x${item.cantidad})</span>
              <span style="font-family: var(--font-mono); color: var(--text-muted);">${item.pesoKg}kg</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- ALMACÉN DE RECURSOS DEL ASENTAMIENTO -->
      <div class="card-yermo">
        <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 10px;">
          <img src="assets/sprites/items/caja_expedicion.png" alt="Almacen" class="pixel-icon icon-20">
          <h4 style="font-size: 0.9rem; color: var(--text-primary); margin: 0;">Inventario del Asentamiento</h4>
        </div>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
          <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.75rem; color: var(--text-muted); display: flex; align-items: center; gap: 4px;">
              <img src="assets/sprites/recursos/recurso_tablas.png" alt="Tablas" class="pixel-icon icon-16">
              <span>Tablas (rescatadas)</span>
            </div>
            <div style="font-size: 1.1rem; font-weight: 700; font-family: var(--font-mono); color: #fff; margin-top: 2px;">${estado.recursos.tablas} u.</div>
          </div>
          <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.75rem; color: var(--text-muted); display: flex; align-items: center; gap: 4px;">
              <img src="assets/sprites/recursos/recurso_clavos.png" alt="Clavos" class="pixel-icon icon-16">
              <span>Clavos y tornillos</span>
            </div>
            <div style="font-size: 1.1rem; font-weight: 700; font-family: var(--font-mono); color: #fff; margin-top: 2px;">${estado.recursos.clavos} u.</div>
          </div>
          <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.75rem; color: var(--text-muted); display: flex; align-items: center; gap: 4px;">
              <img src="assets/sprites/emojis/naturaleza/emoji_madera_tronco.png" alt="Leña" class="pixel-icon icon-16">
              <span>Leña y troncos</span>
            </div>
            <div style="font-size: 1.1rem; font-weight: 700; font-family: var(--font-mono); color: #fff; margin-top: 2px;">${estado.recursos.lena || 0} u.</div>
          </div>
          <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.75rem; color: var(--text-muted); display: flex; align-items: center; gap: 4px;">
              <img src="assets/sprites/recursos/recurso_provisiones.png" alt="Provisiones" class="pixel-icon icon-16">
              <span>Provisiones</span>
            </div>
            <div style="font-size: 1.1rem; font-weight: 700; font-family: var(--font-mono); color: #fff; margin-top: 2px;">${estado.recursos.provisiones} rac.</div>
          </div>
          <div style="background: var(--bg-surface); padding: 8px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
            <div style="font-size: 0.75rem; color: var(--text-muted); display: flex; align-items: center; gap: 4px;">
              <img src="assets/sprites/recursos/recurso_agua.png" alt="Agua" class="pixel-icon icon-16">
              <span>Agua Pura</span>
            </div>
            <div style="font-size: 1.1rem; font-weight: 700; font-family: var(--font-mono); color: #fff; margin-top: 2px;">${estado.recursos.aguaLitros} L</div>
          </div>
        </div>
      </div>
    `;

    this.vincularProyecto(estado);

    // Prepararse para el evento avisado (si antes tocó "Ahora no")
    this.contenedor.querySelector('#btn-preparar-aviso-refugio')?.addEventListener('click', async () => {
      const st = EventosSemanalesEngine.normalizar(estadoApp.datos);
      if (st.enCurso && EventosSemanalesEngine.preparar(estadoApp.datos, st.enCurso.id)) await estadoApp.guardar();
    });

    const btnSubir = this.contenedor.querySelector('#btn-subir-nivel-refugio');
    if (btnSubir) {
      btnSubir.addEventListener('click', async () => {
        const nuevoNivelInfo = RefugioMundoEngine.ejecutarSubidaNivel(estado);
        if (!nuevoNivelInfo) return;

        // Fanfarria 8-bits
        audioProcedural.playFanfarriaFaro();

        // Guardar estado y notificar vistas
        await estadoApp.guardar();
        estadoApp.notificar();

        // Abrir modal de celebración de ascenso
        const modalContainer = document.getElementById('modal-container');
        const modalContent = document.getElementById('modal-content');
        if (modalContainer && modalContent) {
          modalContent.innerHTML = `
            <div class="info-modal-wrap" style="text-align: center; padding: 20px 14px;">
              <div style="font-size: 2.2rem; margin-bottom: 6px;">🔨✨</div>
              <h2 style="color: var(--oro-torta-glow); font-size: 1.25rem; margin-bottom: 2px;">¡REFUGIO MEJORADO!</h2>
              <div style="font-size: 0.95rem; color: #fff; font-weight: bold; margin-bottom: 12px;">
                Nivel ${nuevoNivelInfo.nivel}: ${nuevoNivelInfo.nombre}
              </div>

              <div class="card-yermo" style="background: rgba(0,0,0,0.4); text-align: left; margin-bottom: 14px; border-left: 3px solid var(--oro-torta);">
                <div style="font-size: 0.72rem; color: var(--oro-torta); font-weight: bold; text-transform: uppercase; margin-bottom: 6px;">
                  NUEVAS CAPACIDADES DESBLOQUEADAS:
                </div>
                <div style="font-size: 0.8rem; color: #e7e5e4; line-height: 1.6;">
                  <div>🌿 <strong>Sendas Máximas:</strong> ${nuevoNivelInfo.maxSendas} hábitos simultáneos</div>
                  <div>⛓️ <strong>Cadenas a Romper:</strong> ${nuevoNivelInfo.maxCadenas} vicios a erradicar</div>
                  <div>🌟 <strong>Faros de Propósito:</strong> ${nuevoNivelInfo.maxFaros} metas a largo plazo</div>
                </div>
              </div>

              <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.4; margin-bottom: 16px;">
                "${nuevoNivelInfo.descripcion}"
              </p>

              <button id="btn-cerrar-mejora-refugio" class="btn-yermo-primary" style="width: 100%; padding: 10px; font-weight: bold; font-size: 0.9rem;">
                ¡A la Obra! Continuar Supervivencia
              </button>
            </div>
          `;
          modalContainer.classList.remove('hidden');

          modalContent.querySelector('#btn-cerrar-mejora-refugio')?.addEventListener('click', () => {
            modalContainer.classList.add('hidden');
          });
        }
      });
    }
  }

  /** Qué le falta al refugio para crecer: recursos, proyecto y día mínimo. */
  renderRequisitosNivel(estado, ev) {
    // Antes de que se abran las Misiones (día 3) no hay obras ni Mesa de trabajo
    // a la vista: solo se muestra la descripción del refugio, sin instrucciones
    // que lleven a algo que todavía no existe (pedido del Director, 21 dic).
    if (!ModulosEngine.disponible(estado, 'misiones')) return '';
    const sig = NIVELES_REFUGIO[estado.nivelRefugio + 1];
    if (!sig) return `<div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">Tu refugio llegó a la cima.</div>`;
    const lineas = [];
    lineas.push(ev.faltantes.length > 0
      ? `📦 Recursos: faltan ${ev.faltantes.join(', ')}.`
      : '📦 Recursos: listos.');
    if (ev.faltaProyecto) lineas.push(`${ev.faltaProyecto.icono} Proyecto: ${ev.faltaProyecto.nombre} (mira la Mesa de trabajo, abajo).`);
    if (ev.faltaDia) lineas.push(`📅 El refugio podrá crecer desde el día ${ev.faltaDia} (hoy es el día ${estado.perfil.diaSupervivencia || 1}). Lo bueno toma su tiempo.`);
    return `
      <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 6px; line-height: 1.5; text-align: left;">
        <div style="color: var(--text-secondary); font-weight: 600;">Para el nivel ${sig.nivel} (${sig.nombre}):</div>
        ${lineas.map(l => `<div>${l}</div>`).join('')}
      </div>`;
  }

  /** Mesa de trabajo: recetas tipo "para construir esto necesitas…" con lo que ya tienes marcado. */
  /**
   * Evento semanal avisado y aún sin resolver: si la persona tocó "Ahora no",
   * aquí puede prepararse hasta el día siguiente (eventos_semanales.js).
   */
  /** Lo que hicieron las obras hoy (lluvia del filtro, horno solar, raciones). Ver js/mundo/sustento.js */
  renderSustento(estado) {
    const lineas = estado.lineasSustento || [];
    if (lineas.length === 0) return '';
    return `<div class="card-yermo" style="padding: 8px 10px; margin-bottom: 10px; font-size: 0.8rem; color: var(--text-secondary); line-height: 1.45;">
      🌅 ${lineas.join(' ')}
    </div>`;
  }

  renderAvisoPendiente(estado) {
    const st = EventosSemanalesEngine.normalizar(estado);
    const ev = st.enCurso ? EventosSemanalesEngine.buscar(st.enCurso.id) : null;
    if (!ev || !ev.aviso) return '';
    const protegido = EventosSemanalesEngine.protegido(estado, ev);
    const listo = st.enCurso.preparado || protegido;
    const alcanza = EventosSemanalesEngine.alcanza(estado, ev.aviso.costo);
    return `
      <div class="card-yermo" style="border-color: var(--accent-rust); margin-bottom: 14px;">
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px;">
          <img src="${ev.icono}" alt="" class="pixel-icon icon-24">
          <strong style="color: var(--oro-torta-glow); font-size: 0.95rem;">Se avecina: ${ev.titulo}</strong>
        </div>
        <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.45; margin: 0 0 8px;">${ev.aviso.texto}</p>
        ${listo
          ? `<p style="font-size: 0.82rem; color: #86efac; margin: 0;">✅ ${protegido && !st.enCurso.preparado ? 'Lo que ya tienes te protege.' : 'Te preparaste. Mañana verás cómo te fue.'}</p>`
          : `<button id="btn-preparar-aviso-refugio" class="btn-yermo-primary" style="width: 100%; padding: 10px; font-size: 0.88rem;" ${alcanza ? '' : 'disabled'}>${ev.aviso.accion}</button>
             ${alcanza ? '' : '<p style="font-size: 0.76rem; color: var(--text-muted); margin: 6px 0 0;">Hoy no te alcanza. No pasa nada: mañana lo enfrentas como puedas.</p>'}`}
      </div>`;
  }

  renderProyecto(estado) {
    // Las obras aparecen cuando ya se puede salir a buscar (Misiones, día 3).
    // Antes no tendría sentido mostrar listas que todavía no se pueden llenar.
    if (!ModulosEngine.disponible(estado, 'misiones')) return '';
    const recetas = ProyectosEngine.recetasActivas(estado);
    if (recetas.length === 0) return '';
    const tieneMesa = ProyectosEngine.tieneMesa(estado);
    const fila = (i) => `
      <li style="display: flex; gap: 8px; padding: 5px 0; border-bottom: 1px dashed var(--border-subtle); align-items: flex-start;">
        <span style="font-size: 0.95rem; line-height: 1.25;" title="${i.conseguido ? 'Ya lo tienes' : 'Te falta'}">${i.conseguido ? '✅' : '🔍'}</span>
        <span style="flex: 1;">
          <span style="color: ${i.conseguido ? 'var(--text-muted)' : 'var(--text-primary)'}; display: inline-flex; align-items: center; gap: 6px;">${i.img ? `<img src="${i.img}" alt="" class="pixel-icon icon-20" style="image-rendering: pixelated;">` : ''}${i.nombre}</span>
          ${i.conseguido ? '' : `<span style="display: block; font-size: 0.74rem; color: var(--text-muted);">${i.tipo === 'pieza' || i.tipo === 'herramienta' ? 'Dónde buscar: ' : ''}${i.dondeBuscar}</span>`}
        </span>
      </li>`;
    const tarjeta = (r) => {
      const lista = ProyectosEngine.checklist(estado, r);
      const hechas = lista.filter(i => i.conseguido).length;
      const listo = ProyectosEngine.listoParaConstruir(estado, r);
      const esMesa = r.id === 'proy_mesa_trabajo';
      return `
        <div style="background: rgba(0,0,0,0.25); border-radius: var(--radius-sm); padding: 10px; margin-bottom: 10px; border-left: 3px solid ${listo ? 'var(--oro-torta-glow)' : 'var(--oro-torta)'};">
          <div style="font-size: 0.7rem; font-family: var(--font-mono); color: var(--oro-torta); text-transform: uppercase;">${esMesa ? 'Primera obra del taller' : r.defensa ? 'Defensa sin armas (opcional)' : r.conserva ? 'Saber de la despensa (opcional)' : `Proyecto para el nivel ${estado.nivelRefugio + 1}`} &bull; ${hechas} de ${lista.length}</div>
          <h4 style="font-size: 0.98rem; color: var(--text-primary); margin: 2px 0 4px 0;">${r.icono} ${r.nombre}</h4>
          <p style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.45; margin: 0 0 6px 0;">${conoceA(estado, r.proponeNpc) ? `<em>${r.proponeNpc}:</em> "${r.propuesta}"` : `<em>Piensas:</em> ${r.propuesta}`}</p>
          <div style="height: 6px; background: rgba(255,255,255,0.08); border-radius: 3px; overflow: hidden; margin: 4px 0 6px;"><div style="height: 100%; width: ${Math.round(100 * hechas / Math.max(1, lista.length))}%; background: var(--oro-torta);"></div></div>
          <div style="font-size: 0.76rem; font-weight: 700; color: var(--text-secondary);">Para construirlo necesitas <span style="font-weight: 400; color: var(--text-muted);">(se marca solo cuando lo consigues)</span>:</div>
          <ul style="list-style: none; padding: 0; margin: 0 0 8px 0; font-size: 0.84rem;">${lista.map(fila).join('')}</ul>
          <button class="btn-yermo-secondary btn-leer-ficha" data-receta-id="${r.id}" style="width: 100%; padding: 8px; margin-bottom: 6px;">📖 Leer cómo se hace</button>
          ${listo ? `<button class="btn-yermo-primary btn-construir-receta" data-receta-id="${r.id}" style="width: 100%; padding: 10px;">🔨 ¡Tienes todo! Construir</button>` : `<div style="font-size: 0.74rem; color: var(--text-muted); text-align: center; line-height: 1.4;">Faltan ${lista.length - hechas} de ${lista.length}. Sal a buscar lo que tiene 🔍: se marca solo. Cuando todo esté en ✅, aquí aparece el botón 🔨 Construir.</div>`}
        </div>`;
    };
    return `
      <div class="card-yermo" style="margin-bottom: 12px;">
        <h4 style="font-size: 0.95rem; color: var(--text-primary); margin: 0 0 4px 0;">🪚 Mesa de trabajo</h4>
        <p style="font-size: 0.76rem; color: var(--text-muted); margin: 0 0 10px 0; line-height: 1.4;">${tieneMesa ? 'Aquí ves qué necesita cada obra.' : 'Todavía trabajas en el suelo. Lo primero es una mesa firme.'} En cada salida al Yermo buscas lo que falta en ese lugar.</p>
        ${recetas.map(tarjeta).join('')}
      </div>`;
  }

  /**
   * Tus dones: lo que te dan las sendas de cada pilar (ver dones_pilares.js).
   * Sin castigo: un don apagado solo dice cuánto falta para encenderlo.
   */
  renderDones(estado) {
    if (!(estado.sendas || []).length) return '';
    const { armonia, dones } = DonesEngine.resumen(estado);
    // Fuerza en puntos: 1 punto por cada 0,5 (el máximo es 3,5 con Armonía)
    const puntos = f => '●'.repeat(Math.round(f * 2)) + '○'.repeat(Math.max(0, 7 - Math.round(f * 2)));
    return `
      <div class="card-yermo" style="margin-bottom: 12px; padding: 10px;">
        <h4 style="font-size: 0.9rem; color: var(--text-primary); margin: 0 0 6px 0;">✨ Tus dones</h4>
        <p style="font-size: 0.74rem; color: var(--text-muted); margin: 0 0 8px 0; line-height: 1.4;">Cuidarte en tu vida real te hace más fuerte aquí. Un don se enciende cuando cumples las sendas de su pilar 3 de los últimos 7 días. Su fuerza crece con el peso de ese pilar en tu Torta.</p>
        ${armonia ? `<div style="font-size: 0.76rem; color: var(--oro-torta-glow); margin: 0 0 8px 0;">🏅 Torta Dorada: Armonía. Tus cuatro dones encendidos son un poco más fuertes.</div>` : ''}
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
          ${dones.map(d => `
            <div style="border: 1px solid ${d.activo ? 'var(--accent-green, #4ade80)' : 'var(--border-subtle)'}; border-radius: 6px; padding: 6px; opacity: ${d.activo ? 1 : 0.7};">
              <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-primary);">${d.icono} ${d.nombre}</div>
              <div style="font-size: 0.7rem; color: var(--text-muted); line-height: 1.35;">${d.efecto}</div>
              <div style="font-size: 0.68rem; color: ${d.activo ? 'var(--accent-green, #4ade80)' : 'var(--text-muted)'}; margin-top: 3px;">
                ${d.activo ? `Fuerza <span style="letter-spacing: 1px;">${puntos(d.fuerza)}</span>` : `Apagado: ${d.dias}/3 días`} · ${d.peso}% de tu Torta
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  /**
   * Cuaderno del refugio (idea del Director: «como la Pokédex»). Una tarjeta con
   * el conteo; al abrirla se ve todo lo que se puede conseguir: lo tuyo con su
   * dibujo y lo que abre, lo que falta en silueta con una pista.
   * Reemplaza al antiguo «Cuaderno de Taller»: las fichas de obra se abren desde aquí.
   */
  renderCuadernoTaller(estado) {
    const r = CuadernoEngine.resumen(estado);
    if (r.conseguidas === 0) return '';
    return `
      <div class="card-yermo" style="margin-bottom: 12px; padding: 10px;">
        <button id="btn-abrir-cuaderno" class="btn-yermo-secondary" style="width: 100%; padding: 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
          <span style="display: inline-flex; align-items: center; gap: 8px;"><img src="assets/sprites/emojis/habitos/emoji_diario.png" alt="" class="pixel-icon icon-24" style="image-rendering: pixelated;"> <strong>Cuaderno del refugio</strong></span>
          <span style="font-size: 0.8rem; color: var(--oro-torta-glow);">${r.conseguidas} / ${r.total}${r.nuevas.length ? ` · <span style="color: var(--accent-green, #4ade80);">${r.nuevas.length} nuevo${r.nuevas.length > 1 ? 's' : ''}</span>` : ''}</span>
        </button>
      </div>`;
  }

  abrirCuaderno() {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return;
    const datos = estadoApp.datos;
    const r = CuadernoEngine.resumen(datos);
    const nuevas = new Set(r.nuevas);
    const dibujo = (e) => e.img
      ? `<img src="${e.img}" alt="" class="pixel-icon" style="width: 32px; height: 32px; image-rendering: pixelated; ${e.conseguido ? '' : 'filter: brightness(0); opacity: 0.35;'}">`
      : `<span style="font-size: 1.5rem; ${e.conseguido ? '' : 'filter: brightness(0); opacity: 0.35;'}">${e.icono || '❔'}</span>`;
    const entrada = (e) => `
      <div ${e.ficha && e.conseguido ? `class="cuaderno-ficha" data-receta-id="${e.id}" role="button" tabindex="0"` : ''} style="display: flex; gap: 10px; align-items: flex-start; padding: 8px; border: 1px solid ${e.conseguido ? 'var(--border-subtle)' : 'rgba(255,255,255,0.06)'}; border-radius: 6px; background: ${e.conseguido ? 'rgba(0,0,0,0.35)' : 'rgba(0,0,0,0.15)'}; ${e.ficha && e.conseguido ? 'cursor: pointer;' : ''}">
        <div style="flex: 0 0 36px; display: flex; justify-content: center;">${dibujo(e)}</div>
        <div style="min-width: 0;">
          <div style="font-size: 0.84rem; font-weight: 700; color: ${e.conseguido ? 'var(--text-primary)' : 'var(--text-muted)'};">${e.conseguido ? escaparHtml(e.nombre) : '???'}${nuevas.has(e.id) ? ' <span style="font-size: 0.68rem; color: var(--accent-green, #4ade80);">NUEVO</span>' : ''}</div>
          <div style="font-size: 0.74rem; color: var(--text-muted); line-height: 1.35;">${e.conseguido ? e.abre : e.pista}${e.ficha && e.conseguido ? ' <span style="color: var(--oro-torta);">Ver ficha ›</span>' : ''}</div>
        </div>
      </div>`;
    modalContent.innerHTML = `
      <div class="info-modal-wrap" style="padding: 14px; text-align: left;">
        <button class="modal-close-btn" id="btn-cerrar-cuaderno" style="position: absolute; top: 12px; right: 12px;">&times;</button>
        <h3 style="font-size: 1.1rem; color: var(--oro-torta-glow); margin: 0 0 4px 0;">📔 Cuaderno del refugio</h3>
        <p style="font-size: 0.78rem; color: var(--text-secondary); line-height: 1.45; margin: 0 0 6px 0;">Todo lo que has conseguido con tu esfuerzo, y lo que todavía espera en el Yermo. Cada cosa abre algo nuevo en tu camino.</p>
        <div style="font-size: 0.8rem; color: var(--oro-torta); margin-bottom: 10px;">${r.conseguidas} de ${r.total} registrados</div>
        ${CuadernoEngine.entradas(datos).map(s => `
          <div style="font-size: 0.82rem; font-weight: 700; color: var(--text-secondary); margin: 12px 0 6px 0;">${s.titulo} <span style="font-weight: 400; color: var(--text-muted);">${s.entradas.filter(e => e.conseguido).length}/${s.entradas.length}</span></div>
          <div style="display: flex; flex-direction: column; gap: 6px;">${s.entradas.map(entrada).join('')}</div>`).join('')}
        <button id="btn-cerrar-cuaderno-2" class="btn-yermo-secondary" style="width: 100%; padding: 10px; margin-top: 14px;">Cerrar</button>
      </div>`;
    modalContainer.classList.remove('hidden');
    modalContent.scrollTop = 0;
    const cerrar = () => { modalContainer.classList.add('hidden'); estadoApp.notificar(); };
    modalContent.querySelector('#btn-cerrar-cuaderno')?.addEventListener('click', cerrar);
    modalContent.querySelector('#btn-cerrar-cuaderno-2')?.addEventListener('click', cerrar);
    modalContent.querySelectorAll('.cuaderno-ficha').forEach(el => {
      const abrir = () => {
        const receta = ProyectosEngine.recetaPorId(el.getAttribute('data-receta-id'));
        if (receta) this.abrirFicha(receta, false);
      };
      el.addEventListener('click', abrir);
      el.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); abrir(); } });
    });
    CuadernoEngine.marcarVistos(datos);
    estadoApp.guardar();
  }

  vincularProyecto(estado) {
    this.contenedor.querySelector('#btn-abrir-cuaderno')?.addEventListener('click', () => {
      audioProcedural.playClick();
      this.abrirCuaderno();
    });
    this.contenedor.querySelectorAll('.btn-leer-ficha').forEach(btn => {
      btn.addEventListener('click', () => {
        const receta = ProyectosEngine.recetaPorId(btn.getAttribute('data-receta-id'));
        if (receta) this.abrirFicha(receta, false);
      });
    });
    this.contenedor.querySelectorAll('.btn-construir-receta').forEach(btn => {
      btn.addEventListener('click', () => {
        const receta = ProyectosEngine.recetaPorId(btn.getAttribute('data-receta-id'));
        if (receta) this.abrirFicha(receta, true);
      });
    });
  }

  /** Ficha de construcción: se lee como guía y, si todo está listo, se confirma la obra. */
  abrirFicha(proyecto, paraConstruir) {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    if (!modalContainer || !modalContent) return;
    const f = proyecto.ficha;
    const seccion = (titulo, cuerpo) => `
      <div style="font-size: 0.8rem; font-weight: 700; color: var(--oro-torta-glow); margin: 12px 0 4px 0;">${titulo}</div>${cuerpo}`;
    const lista = (items, ordenada) => `<${ordenada ? 'ol' : 'ul'} style="margin: 0; padding-left: 20px; font-size: 0.86rem; line-height: 1.5; color: var(--text-secondary);">${items.map(i => `<li style="margin-bottom: 4px;">${i}</li>`).join('')}</${ordenada ? 'ol' : 'ul'}>`;
    modalContent.innerHTML = `
      <div class="info-modal-wrap" style="padding: 14px; text-align: left;">
        <div style="font-size: 0.72rem; font-family: var(--font-mono); color: var(--oro-torta); text-transform: uppercase;">Ficha de construcción</div>
        <h3 style="font-size: 1.1rem; color: var(--text-primary); margin: 2px 0 8px 0;">${proyecto.icono} ${proyecto.nombre}</h3>
        ${seccion('Qué es', `<p style="font-size: 0.86rem; line-height: 1.5; color: var(--text-secondary); margin: 0;">${f.queEs}</p>`)}
        ${seccion('Cómo funciona', `<p style="font-size: 0.86rem; line-height: 1.5; color: var(--text-secondary); margin: 0;">${f.comoFunciona}</p>`)}
        ${seccion('Materiales', lista(f.materiales, false))}
        ${seccion('Pasos', lista(f.pasos, true))}
        ${seccion('⚠️ En la vida real', lista(f.vidaReal, false))}
        ${seccion('📻 Así lo contaría la Radio', `<p style="font-size: 0.84rem; line-height: 1.5; color: var(--text-muted); font-style: italic; margin: 0;">«${f.guionRadio}»</p>`)}
        <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 16px;">
          ${paraConstruir ? `<button id="btn-confirmar-obra" class="btn-yermo-primary" style="width: 100%; padding: 10px;">🔨 Construir ahora</button>` : ''}
          <button id="btn-cerrar-ficha" class="btn-yermo-secondary" style="width: 100%; padding: 10px;">Cerrar</button>
        </div>
      </div>`;
    modalContainer.classList.remove('hidden');
    modalContent.scrollTop = 0;
    modalContent.querySelector('#btn-cerrar-ficha')?.addEventListener('click', () => modalContainer.classList.add('hidden'));
    modalContent.querySelector('#btn-confirmar-obra')?.addEventListener('click', async () => {
      const hecho = ProyectosEngine.construir(estadoApp.datos, proyecto.id);
      if (!hecho) { modalContainer.classList.add('hidden'); return; }
      audioProcedural.playFanfarriaFaro();
      modalContent.innerHTML = `
        <div class="info-modal-wrap" style="text-align: center; padding: 20px 14px;">
          <div style="font-size: 2.2rem; margin-bottom: 6px;">${hecho.icono}✨</div>
          <h2 style="color: var(--oro-torta-glow); font-size: 1.2rem; margin-bottom: 6px;">¡Listo: ${hecho.nombre}!</h2>
          <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 8px;">${hecho.beneficio}</p>
          <p style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 14px;">La ficha quedó guardada en tu Cuaderno del refugio.${proyecto.id === 'proy_mesa_trabajo' ? ' Con la mesa lista, ya puedes armar obras más grandes.' : ' Cuando tengas los recursos (y llegue el día), tu refugio podrá crecer.'}</p>
          <button id="btn-cerrar-obra" class="btn-yermo-primary" style="width: 100%; padding: 10px;">Continuar</button>
        </div>`;
      modalContent.querySelector('#btn-cerrar-obra')?.addEventListener('click', () => modalContainer.classList.add('hidden'));
      await estadoApp.guardar();
      estadoApp.notificar();
    });
  }
}
