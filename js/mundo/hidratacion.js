/**
 * Hidratación (Director, dic 2026): avisos amables, nunca punitivos.
 * En el juego el Prota necesita agua; el mensaje también le recuerda a la persona real
 * que se hidrate. Cada día bajo de agua se muestra un solo aviso, con texto que rota.
 */

import { vocativo } from '../core/nombre.js';
import { conoceA } from '../core/conocidos.js';

export const UMBRAL_AGUA_BAJA = 2; // litros: lo que se consume en un día

const MENSAJES_BAJA = [
  'Te quedan pocos litros en el bidón. El cuerpo es casi todo agua: el del refugio y el tuyo. ¿Ya tomaste un vaso hoy?',
  'El agua se está acabando en el refugio. Antes de seguir, sírvete un vaso de agua de verdad. Tu cuerpo lo agradece.',
  'Don Chui siempre dice: "Primero el agua, luego todo lo demás." Hidrátate tú también{voc}.',
  'Quedan pocas reservas. Un sorbo ahora vale más que cualquier botín. ¿Cuánta agua llevas hoy?'
];

const MENSAJES_SIN_AGUA = [
  'El bidón está vacío. No pasa nada grave: el riachuelo sigue corriendo. Y tú, ¿has tomado agua hoy? Ve por un vaso.',
  'Sin agua limpia en el refugio. La sed avisa tarde: toma agua antes de sentirla, aquí y en tu vida real.'
];

export class HidratacionEngine {
  static nivel(estado) {
    const litros = estado?.recursos?.aguaLitros || 0;
    if (litros <= 0) return 'vacio';
    if (litros <= UMBRAL_AGUA_BAJA) return 'baja';
    return 'ok';
  }

  /** Mensaje del día (estable durante el día, rota entre días). */
  static mensaje(estado, fechaISO) {
    let lista = this.nivel(estado) === 'vacio' ? MENSAJES_SIN_AGUA : MENSAJES_BAJA;
    // Sin haber conocido a Don Chui, no se le cita
    if (!conoceA(estado, 'Don Chui')) lista = lista.filter(m => !m.includes('Don Chui'));
    const n = (fechaISO || '').split('-').reduce((a, x) => a + Number(x || 0), 0);
    return lista[n % lista.length].replace('{voc}', vocativo(estado));
  }
}
