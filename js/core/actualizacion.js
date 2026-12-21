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

/** Conecta un botón y un texto de estado (mismo comportamiento en splash y Ayuda). */
export function conectarBotonActualizacion(boton, texto) {
  if (!boton || !texto) return;
  boton.addEventListener('click', async (ev) => {
    ev.stopPropagation();
    texto.textContent = 'Buscando…';
    const res = await buscarActualizacion();
    if (res.estado === 'igual') texto.textContent = `Ya tienes la última versión (v${res.remota}).`;
    else if (res.estado === 'error') texto.textContent = 'No pude revisar ahora (¿sin conexión?). Prueba en un rato.';
    else {
      texto.textContent = `Hay versión nueva (v${res.remota}). Actualizando… tu partida no se toca.`;
      aplicarActualizacion();
    }
  });
}
