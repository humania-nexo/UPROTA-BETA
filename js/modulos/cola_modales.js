/**
 * Cola de ventanas de apertura.
 * Todas las ventanas comparten #modal-container; antes se abrían a la vez y la última
 * pisaba a las anteriores. Aquí se muestran una por una: cada paso abre su ventana
 * (y devuelve true) y la cola espera a que el contenedor vuelva a ocultarse.
 */

const PAUSA_ENTRE_VENTANAS_MS = 350;

function contenedorOculto() {
  const cont = document.getElementById('modal-container');
  return !cont || cont.classList.contains('hidden');
}

function esperarCierre() {
  return new Promise(resolve => {
    const cont = document.getElementById('modal-container');
    if (!cont || contenedorOculto()) return resolve();
    const obs = new MutationObserver(() => {
      if (contenedorOculto()) {
        obs.disconnect();
        resolve();
      }
    });
    obs.observe(cont, { attributes: true, attributeFilter: ['class'] });
  });
}

const pausa = (ms) => new Promise(r => setTimeout(r, ms));

export class ColaModales {
  static enCurso = false;

  /**
   * @param {Array<() => (boolean|Promise<boolean>)>} pasos  Cada paso abre su ventana si corresponde.
   */
  static async ejecutar(pasos) {
    if (this.enCurso) return;
    this.enCurso = true;
    try {
      for (const paso of pasos) {
        // Si hay otra ventana abierta (p. ej. una que abrió la persona), esperar a que la cierre
        if (!contenedorOculto()) await esperarCierre();
        let abrio = false;
        try {
          abrio = await paso();
        } catch (e) {
          console.warn('Ventana de apertura falló:', e);
        }
        if (abrio) {
          await esperarCierre();
          await pausa(PAUSA_ENTRE_VENTANAS_MS);
        }
      }
    } finally {
      this.enCurso = false;
    }
  }
}
