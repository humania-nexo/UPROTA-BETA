/**
 * Sugerencia de pilar para una senda nueva (decisión del Director, 19 dic 2026).
 *
 * Mientras la persona escribe su senda, el juego le sugiere a qué pilar pertenece y
 * le explica por qué en una línea. La persona puede dejar la sugerencia o elegir otro
 * pilar, pero no puede guardar la senda sin pilar: "así, a juro, una senda va a estar
 * ligada a un pilar". Si alguien la pone en otro pilar para cuadrar su Torta, queda
 * en la persona: nosotros damos la herramienta.
 *
 * Funciona sin internet: listas de raíces de palabras por pilar (sin acentos, en
 * minúsculas). Gana el pilar con más coincidencias; en empate, el primero que aparece.
 * Para agregar palabras basta sumarlas a la lista del pilar.
 */

export const PILAR_INFO = {
  cuerpo:   { nombre: 'Cuerpo',   explica: 'lo que cuida y mueve tu cuerpo' },
  mente:    { nombre: 'Mente',    explica: 'lo que te hace aprender y pensar' },
  espiritu: { nombre: 'Espíritu', explica: 'tu calma, tu fe y tus lazos con otros' },
  taller:   { nombre: 'Taller',   explica: 'lo que haces con tus manos y tu casa' }
};

const PALABRAS = {
  cuerpo: [
    'correr', 'trot', 'camin', 'gimnas', 'gym', 'pesas', 'ejercic', 'entren', 'bici', 'nadar', 'natacion',
    'yoga', 'estir', 'flexion', 'abdomin', 'sentadill', 'futbol', 'basquet', 'deport', 'bailar', 'baile',
    'agua', 'hidrat', 'dormir', 'duerm', 'sueno', 'desayun', 'fruta', 'verdura', 'ensalada', 'dieta',
    'comer sano', 'sin azucar', 'refresco', 'banar', 'ducha', 'dientes', 'cepill', 'vitamina', 'medicina',
    'pastilla', 'caminata', 'subir escaleras', 'salud', 'bajar de peso', 'cardio', 'boxeo', 'artes marciales'
  ],
  mente: [
    'leer', 'lectur', 'libro', 'estudi', 'aprend', 'idioma', 'ingles', 'frances', 'curso', 'clase',
    'program', 'codigo', 'matemat', 'ajedrez', 'escribir', 'escritura', 'diario', 'planear', 'planific',
    'agenda', 'enfoc', 'concentr', 'investig', 'podcast', 'document', 'tarea', 'examen', 'repasar',
    'memoriz', 'vocabulario', 'noticia', 'sin redes', 'sin celular', 'pantalla', 'tocar', 'instrumento',
    'guitarra', 'piano', 'dibujar', 'pintar', 'tesis', 'universidad', 'escuela'
  ],
  espiritu: [
    'orar', 'oracion', 'rezar', 'rezo', 'biblia', 'misa', 'iglesia', 'medit', 'respir', 'agradec',
    'gratitud', 'gracias', 'silencio', 'calma', 'paz', 'perdon', 'llamar', 'visitar', 'abuel', 'mama',
    'papa', 'familia', 'hijo', 'hija', 'amig', 'pareja', 'escuchar', 'abrazo', 'voluntari', 'ayudar a',
    'donar', 'servir', 'mascota', 'perro', 'gato', 'naturaleza', 'atardecer', 'reflexion', 'terapia',
    'psicolog', 'mindfulness', 'devocional', 'salmo', 'ayuno', 'contemplar', 'sin quejarme'
  ],
  taller: [
    'cocin', 'torta', 'pastel', 'hornear', 'hacer pan', 'receta', 'platos', 'lavar', 'limpi', 'barrer',
    'trapear', 'ordenar', 'orden', 'tender la cama', 'ropa', 'planchar', 'basura', 'reparar', 'arregl',
    'constru', 'carpinter', 'soldar', 'coser', 'tejer', 'bordar', 'manualidad', 'jardin', 'huerto',
    'sembrar', 'regar', 'plantas', 'ahorr', 'presupuesto', 'gastos', 'finanzas', 'dinero', 'cuentas',
    'trabajo', 'negocio', 'vender', 'herramienta', 'mecanic', 'lavar el auto', 'carro', 'pintar la', 'mueble',
    'reciclar', 'compost', 'mandado', 'supermercado'
  ]
};

const normal = t => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/**
 * Devuelve { pilar, frase } con la sugerencia para ese texto, o null si no reconoce nada.
 */
export function sugerirPilar(texto) {
  const t = normal(texto);
  if (t.trim().length < 3) return null;
  let mejor = null, max = 0;
  Object.entries(PALABRAS).forEach(([pilar, lista]) => {
    const n = lista.filter(p => t.includes(p)).length;
    if (n > max) { max = n; mejor = pilar; }
  });
  if (!mejor) return null;
  const info = PILAR_INFO[mejor];
  return { pilar: mejor, frase: `Esto suena a ${info.nombre}: ${info.explica}.` };
}
