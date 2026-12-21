/**
 * Paquetes de ayuda y el vendedor del Enclave (idea del Director, 21 dic 2026):
 * «con lo que sobre, también podemos hacer paquetes de ayudas que el jugador pueda decidir
 * donar… y que esta actividad se promueva en radio… Don Chuy debería estar vinculado a la
 * radio, entonces cuando él visite… el juego debería tener un algoritmo que elija y habilite
 * un botón de donar alguna cosa que haya en excedente».
 *
 * Cada causa es gente del valle que la radio ya conoce (vecinos inventados de Pakari Radio).
 * - colecta: lo que anuncia la radio en el boletín, para que donar no salga de la nada.
 * - pedido: lo que dice Don Chui al pasar, con lo que sobra en el refugio (si ya hay radio,
 *   antes dice que la colecta salió al aire).
 * - eco: lo que cuenta la radio días después, sin decir quién donó.
 * Textos de Claudia (IA del equipo de SAPIENSIA Clan). El motor: js/mundo/paquetes_ayuda.js.
 */

/** Qué se puede donar y cuánto guarda siempre el refugio antes de ofrecer algo. */
export const DONABLES = {
  provisiones: { unidad: ['ración', 'raciones'], destino: 'la comida va', margen: 4, minimo: 3, maximo: 5, causa: 'sauces' },
  aguaLitros: { unidad: ['litro de agua', 'litros de agua'], destino: 'el agua va', margen: 6, minimo: 4, maximo: 6, causa: 'valle_bajo' },
  tablas: { unidad: ['tabla', 'tablas'], destino: 'las tablas van', margen: 10, minimo: 8, maximo: 15, causa: 'escuelita' },
  clavos: { unidad: ['clavo', 'clavos'], destino: 'los clavos van', margen: 15, minimo: 10, maximo: 20, causa: 'ochoa' }
};

export const CAUSAS = {
  sauces: {
    quien: 'el comedor de los niños de Los Sauces',
    colecta: 'Colecta de la semana: juntamos comida para el comedor de los niños de Los Sauces. Si en tu refugio sobra algo, Don Chui pasa por los refugios a recoger. Nada de lo que te haga falta: solo lo que sobra.',
    pedido: 'En Los Sauces hay un comedor de niños que se está quedando sin nada. Vi que tu despensa está llena, más de lo que vas a comer antes de que se eche a perder.',
    eco: '«Noticia que calienta: el comedor de Los Sauces recibió costales de comida de un refugio del valle. Esa semana ningún niño se fue a dormir con la panza vacía. Gracias, quien seas.»'
  },
  valle_bajo: {
    quien: 'las familias del Valle Bajo',
    colecta: 'Colecta de la semana: el pozo del Valle Bajo sigue sin jalar. Juntamos agua limpia para cuarenta familias. Si te sobra, Don Chui la recoge con su carretilla.',
    pedido: 'El pozo del Valle Bajo sigue seco y hay cuarenta familias cargando agua de lejos. Tú tienes agua de sobra en tus tambos.',
    eco: '«Desde el Valle Bajo nos mandan decir: llegaron garrafas de agua limpia de un refugio vecino. Alcanzó para las mamás y los abuelos mientras arreglan el pozo. Agua compartida, agua bendita.»'
  },
  escuelita: {
    quien: 'el techo de la escuelita del Sector Sur',
    colecta: 'Colecta de la semana: a la escuelita del Sector Sur se le cae el techo. Juntamos tablas. Si te sobran, Don Chui las carga, que para eso tiene la espalda de mula.',
    pedido: 'A la escuelita del Sector Sur se le cae el techo. Y tú tienes tablas arrumbadas que ninguna obra te pide.',
    eco: '«Reporte del Sector Sur: con tablas que donó un refugio, la escuelita ya tiene techo nuevo. Ahora adentro solo llueven preguntas, que es como debe ser.»'
  },
  ochoa: {
    quien: 'la reja de los abuelos Ochoa',
    colecta: 'Colecta de la semana: la reja de los abuelos Ochoa está en el suelo otra vez. Juntamos clavos. Los que te sobren, Don Chui los recoge.',
    pedido: 'Los abuelos Ochoa otra vez con la reja caída. Y a ti te sobran clavos que ninguna obra está pidiendo.',
    eco: '«Los abuelos Ochoa mandan saludos a la radio: alguien les mandó clavos y la gente del taller les levantó la reja. Don Ochoa dice que ya duerme tranquilo. Doña Ochoa dice que él siempre durmió tranquilo.»'
  }
};

/** Vendedor del Enclave (nivel 7): compra solo una parte de lo que sobra. */
export const VENDEDOR = {
  npc: 'Un comerciante de la Caravana de la Sal',
  icono: 'assets/sprites/emojis/habitos/emoji_moneda_ahorro.png',
  compraMax: 6,
  texto: 'Un comerciante de la Caravana de la Sal amarra su mula en tu cerca. Revisa tu despensa con un ojo experto. «Te compro comida, pero no toda: la mula no carga más y en el camino también se echa a perder.»'
};
