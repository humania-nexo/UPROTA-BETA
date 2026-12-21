/**
 * Buscar actualización a mano (pedido del Director, 21 dic 2026).
 *
 * Los servidores guardan copia de los archivos unos minutos tras cada publicación,
 * y la app instalada (ícono) casi nunca arranca de cero. Aquí se pregunta al servidor
 * qué versión hay, saltándose todas las cachés (sw.js deja pasar `?t=` y 'no-store').
 * Si hay otra, se borra solo la copia guardada de la app (cachés uprota-cache-*) y se
 * recarga. La partida vive en IndexedDB y NO se toca.
 *
 * Lo usan la pantalla de entrada (splash_screen.js) y el Centro de Ayuda.
 */
import { UPROTA_VERSION } from './version.js';

/** Devuelve { estado: 'igual' | 'nueva' | 'error', remota }. */
export async function buscarActualizacion() {
  try {
    const r = await fetch(`./js/core/version.js?t=${Date.now()}`, { cache: 'no-store' });
    const remota = ((await r.text()).match(/UPROTA_VERSION\s*=\s*['"]([^'"]+)['"]/) || [])[1];
    if (!remota) return { estado: 'error' };
    return { estado: remota === UPROTA_VERSION ? 'igual' : 'nueva', remota };
  } catch (e) {
    return { estado: 'error' };
  }
}

/** Borra la copia guardada de la app (no la partida) y recarga. */
export async function aplicarActualizacion() {
  const regs = (await navigator.serviceWorker?.getRegistrations?.()) || [];
  await Promise.all(regs.map(reg => reg.unregister()));
  const claves = await caches.keys();
  await Promise.all(claves.filter(k => k.startsWith('uprota-cache')).map(k => caches.delete(k)));
  setTimeout(() => window.location.reload(), 600);
}

/**
 * Ícono girando mientras se busca o se descarga (pedido del Director, 21 dic):
 * con internet lento, un texto quieto parece que la app se congeló.
 */
function asegurarEstiloGiro() {
  if (document.getElementById('estilo-giro-actualizacion')) return;
  const st = document.createElement('style');
  st.id = 'estilo-giro-actualizacion';
  st.textContent = '@keyframes uprota-giro { to { transform: rotate(360deg); } }'
    + ' .uprota-giro { display: inline-block; animation: uprota-giro 1.1s linear infinite; margin-right: 6px; }';
  document.head.appendChild(st);
}

function mostrar(texto, mensaje, girando) {
  texto.textContent = '';
  if (girando) {
    const icono = document.createElement('span');
    icono.className = 'uprota-giro';
    icono.textContent = '⏳';
    icono.setAttribute('aria-hidden', 'true');
    texto.appendChild(icono);
  }
  texto.appendChild(document.createTextNode(mensaje));
}

/** Conecta un botón y un texto de estado (mismo comportamiento en splash y Ayuda). */
export function conectarBotonActualizacion(boton, texto) {
  if (!boton || !texto) return;
  boton.addEventListener('click', async (ev) => {
    ev.stopPropagation();
    if (boton.disabled) return;
    asegurarEstiloGiro();
    boton.disabled = true;
    texto.setAttribute('aria-live', 'polite');
    mostrar(texto, 'Buscando…', true);
    const res = await buscarActualizacion();
    if (res.estado === 'nueva') {
      // Se queda girando hasta que la app se recarga con la versión nueva
      mostrar(texto, `Hay versión nueva (v${res.remota}). Descargando… tu partida no se toca.`, true);
      aplicarActualizacion();
      return;
    }
    boton.disabled = false;
    mostrar(texto, res.estado === 'igual'
      ? `Ya tienes la última versión (v${res.remota}).`
      : 'No pude revisar ahora (¿sin conexión?). Prueba en un rato.', false);
  });
}
