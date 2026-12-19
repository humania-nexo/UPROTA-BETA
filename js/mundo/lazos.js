/**
 * Lazos: el saludo de Don Chui, el cachorro y las dos personas especiales.
 * Ideas del Director (19 dic 2026):
 *  - Saludar por su nombre: «hola María, ¿cómo te sientes hoy?».
 *  - Un compañero desde temprano, al que la persona le pone nombre.
 *  - Dos personas importantes de su vida real, preguntadas más adelante (no al inicio,
 *    porque «las personas tienden a tener desconfianza»), para que Don Chui las recuerde:
 *    «¿y cómo está Ana? ¿Le has escrito?». Es el espaldarazo, apuntando hacia afuera.
 * Nada de esto es obligatorio: todo se puede dejar en blanco o para después.
 */
import { nombrePersona, escaparHtml } from '../core/nombre.js';

export const DIA_SALUDO = 3;            // Don Chui llega el día 3
export const DIA_CACHORRO = 20;          // el cachorro aparece junto al riachuelo
export const DIAS_PEDIR_PERSONAS = [21, 45]; // se pregunta dos veces como mucho
export const CADA_CUANTO_RECORDAR = 10;  // días entre recuerdos de las personas especiales

export const ANIMOS = [
  { id: 'bien', emoji: '🙂', etiqueta: 'Bien' },
  { id: 'regular', emoji: '😐', etiqueta: 'Más o menos' },
  { id: 'dificil', emoji: '😔', etiqueta: 'Difícil' }
];

const RESPUESTAS = {
  bien: [
    'Me alegra mucho. Guarda ese ánimo: un día bueno también se cuida.',
    '¡Eso! Aprovecha el día, pero sin cargarte de más.',
    'Qué bueno. Se te nota en la cara, y en el refugio.'
  ],
  regular: [
    'Está bien estar así. No hace falta que hoy sea un gran día, basta con que sea un día.',
    'Entonces vamos despacio. Elige una sola senda y empieza por ahí.',
    'Así son muchos días. El fuego también arde bajito y sigue calentando.'
  ],
  dificil: [
    'Gracias por decírmelo. Hoy no tienes que poder con todo. Con una cosa pequeña basta.',
    'Lo siento mucho. Respira hondo, toma un vaso de agua y quédate un rato junto al fuego.',
    'Los días difíciles también pasan. Aquí estoy, y el refugio sigue en pie.'
  ]
};

const azar = (lista) => lista[Math.floor(Math.random() * lista.length)];

export class LazosEngine {
  static normalizar(datos) {
    const l = datos.lazos || (datos.lazos = {});
    if (!Array.isArray(l.animos)) l.animos = [];           // [{ fecha, animo }] últimos 90
    if (l.ultimoSaludo === undefined) l.ultimoSaludo = null; // fecha del último saludo
    if (!Array.isArray(l.personas)) l.personas = [];        // hasta 2 nombres
    if (typeof l.vecesPedidas !== 'number') l.vecesPedidas = 0;
    if (l.ultimoRecuerdo === undefined) l.ultimoRecuerdo = 0; // día del último "¿le escribiste?"
    if (l.companero === undefined) l.companero = null;       // { nombre, desdeDia } | { liberado: true, dia } | null
    return l;
  }

  // ───── Saludo diario ─────
  static tocaSaludo(datos, hoy) {
    const l = this.normalizar(datos);
    const dia = datos.perfil?.diaSupervivencia || 1;
    return !!datos.perfil?.onboardingCompletado && dia >= DIA_SALUDO && l.ultimoSaludo !== hoy;
  }

  /** Título del saludo, con el nombre si lo hay (escapado). */
  static textoSaludo(datos, diasAusente = 0) {
    const n = nombrePersona(datos);
    const hola = n ? `Hola, ${escaparHtml(n)}.` : 'Hola.';
    if (diasAusente >= 3) return `${hola} Te extrañé estos días. ¿Cómo te sientes hoy?`;
    return `${hola} ¿Cómo te sientes hoy?`;
  }

  /** Respuesta de Don Chui al ánimo elegido. Guarda el ánimo y la fecha. */
  static responder(datos, animo, hoy) {
    const l = this.normalizar(datos);
    l.ultimoSaludo = hoy;
    l.animos.push({ fecha: hoy, animo });
    if (l.animos.length > 90) l.animos.splice(0, l.animos.length - 90);
    let texto = azar(RESPUESTAS[animo] || RESPUESTAS.regular);
    const recuerdo = this.recuerdoDePersona(datos, animo === 'dificil');
    if (recuerdo) texto += ' ' + recuerdo;
    return texto;
  }

  // ───── Personas especiales ─────
  static tocaPedirPersonas(datos) {
    const l = this.normalizar(datos);
    const dia = datos.perfil?.diaSupervivencia || 1;
    if (l.personas.length > 0 || l.vecesPedidas >= DIAS_PEDIR_PERSONAS.length) return false;
    return dia >= DIAS_PEDIR_PERSONAS[l.vecesPedidas];
  }

  static guardarPersonas(datos, nombres) {
    const l = this.normalizar(datos);
    l.vecesPedidas++;
    l.personas = nombres.filter(Boolean).slice(0, 2);
  }

  /**
   * "¿Cómo está Ana? ¿Le has escrito?" Siempre en un día difícil o tras un tropiezo;
   * si no, como mucho cada CADA_CUANTO_RECORDAR días. Devuelve '' si no toca.
   */
  static recuerdoDePersona(datos, urgente = false) {
    const l = this.normalizar(datos);
    if (l.personas.length === 0) return '';
    const dia = datos.perfil?.diaSupervivencia || 1;
    if (!urgente && dia - l.ultimoRecuerdo < CADA_CUANTO_RECORDAR) return '';
    l.ultimoRecuerdo = dia;
    const p = escaparHtml(azar(l.personas));
    return urgente
      ? azar([`¿Y si hoy le escribes a ${p}? No tienes que contarle nada, solo saludar.`, `A veces ayuda oír una voz querida. ¿Le marcas a ${p}?`])
      : azar([`Por cierto, ¿cómo está ${p}? ¿Le has escrito?`, `Me acordé de ${p}. Deberías escribirle, aunque sea un saludo.`]);
  }

  /** Para el mensaje después de un tropiezo en una Cadena. */
  static fraseTropiezo(datos) {
    return this.recuerdoDePersona(datos, true) || 'Si puedes, habla hoy con alguien de confianza.';
  }

  // ───── El cachorro ─────
  static tocaCachorro(datos) {
    const l = this.normalizar(datos);
    return !l.companero && !!datos.perfil?.onboardingCompletado && (datos.perfil?.diaSupervivencia || 1) >= DIA_CACHORRO;
  }

  /** Elección del Director: adoptarlo no es obligatorio. */
  static adoptarCachorro(datos, nombre) {
    const l = this.normalizar(datos);
    l.companero = { nombre: nombre || 'Canelo', desdeDia: datos.perfil?.diaSupervivencia || DIA_CACHORRO };
  }

  /** Lo curó y lo dejó ir. Queda anotado (el perro cimarrón del nivel 7 puede ser él volviendo). */
  static liberarCachorro(datos) {
    const l = this.normalizar(datos);
    l.companero = { liberado: true, dia: datos.perfil?.diaSupervivencia || DIA_CACHORRO };
  }

  /** ¿Vive un compañero en el refugio? */
  static tieneCompanero(datos) {
    return !!this.normalizar(datos).companero?.nombre;
  }

  static nombreCompanero(datos) {
    return this.normalizar(datos).companero?.nombre || '';
  }

  /** Beneficio diario de tener compañero: +1 de ánimo si hay agua para los dos. */
  static beneficioDiario(datos) {
    if (!this.tieneCompanero(datos) || (datos.recursos?.aguaLitros || 0) < 2) return 0;
    datos.recursos.moral = (datos.recursos.moral || 0) + 1;
    return 1;
  }

  /** Una línea sobre el compañero para el Refugio (sin agua se le ve triste). Escapada. */
  static lineaCompanero(datos, fase) {
    const c = this.normalizar(datos).companero;
    if (!c?.nombre) return '';
    const n = escaparHtml(c.nombre);
    if ((datos.recursos?.aguaLitros || 0) < 2) return `${n} te mira con las orejas caídas: el bebedero está casi vacío.`;
    if (fase === 'noche') return `${n} duerme hecho bolita junto al fogón.`;
    return azar([`${n} mueve la cola cuando te ve.`, `${n} vigila la entrada del refugio.`, `${n} trae un palo y lo deja a tus pies.`]);
  }
}
