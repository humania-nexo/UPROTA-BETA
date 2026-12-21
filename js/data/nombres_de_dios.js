/**
 * Pakari Radio: cómo se presenta el locutor (idea del Director, 21 dic 2026).
 *
 * "Les habla Anigami Agadni, siervo de…" y en cada transmisión un nombre distinto
 * con el que la Biblia llama a Dios. El juego: el locutor es solo un siervo, y la
 * gloria es de Uno solo con muchos nombres, que casi no se repiten.
 * Cada nombre lleva su cita (Reina-Valera) por si alguien quiere buscarlo.
 */
export const LOCUTOR = 'Anigami Agadni';
export const ESTACION = 'Pakari Radio';

export const NOMBRES_DE_DIOS = [
  { nombre: 'el Dios que me ve', cita: 'Génesis 16:13' },
  { nombre: 'el Dios que provee', cita: 'Génesis 22:14' },
  { nombre: 'el Altísimo', cita: 'Génesis 14:18' },
  { nombre: 'el Alfa y la Omega', cita: 'Apocalipsis 1:8' },
  { nombre: 'el Yo Soy', cita: 'Éxodo 3:14' },
  { nombre: 'el Dios Todopoderoso', cita: 'Génesis 17:1' },
  { nombre: 'el Señor que sana', cita: 'Éxodo 15:26' },
  { nombre: 'el Señor que es mi estandarte', cita: 'Éxodo 17:15' },
  { nombre: 'el Señor que es paz', cita: 'Jueces 6:24' },
  { nombre: 'el Señor que es mi pastor', cita: 'Salmo 23:1' },
  { nombre: 'el Señor, justicia nuestra', cita: 'Jeremías 23:6' },
  { nombre: 'el Señor que está allí', cita: 'Ezequiel 48:35' },
  { nombre: 'el Señor de los ejércitos', cita: '1 Samuel 1:3' },
  { nombre: 'el Dios eterno', cita: 'Génesis 21:33' },
  { nombre: 'el Anciano de días', cita: 'Daniel 7:9' },
  { nombre: 'nuestro amparo y fortaleza, pronto auxilio en las tribulaciones', cita: 'Salmo 46:1' },
  { nombre: 'la Roca', cita: 'Deuteronomio 32:4' },
  { nombre: 'el Admirable Consejero', cita: 'Isaías 9:6' },
  { nombre: 'el Príncipe de Paz', cita: 'Isaías 9:6' },
  { nombre: 'el Padre Eterno', cita: 'Isaías 9:6' },
  { nombre: 'Emanuel, Dios con nosotros', cita: 'Isaías 7:14' },
  { nombre: 'el Buen Pastor', cita: 'Juan 10:11' },
  { nombre: 'la Luz del mundo', cita: 'Juan 8:12' },
  { nombre: 'el Pan de vida', cita: 'Juan 6:35' },
  { nombre: 'el Camino, la Verdad y la Vida', cita: 'Juan 14:6' },
  { nombre: 'el Dios de toda consolación', cita: '2 Corintios 1:3' },
  { nombre: 'el Dios de esperanza', cita: 'Romanos 15:13' },
  { nombre: 'el Dios de paz', cita: 'Romanos 15:33' },
  { nombre: 'el Padre de las luces', cita: 'Santiago 1:17' },
  { nombre: 'el Dios de toda gracia', cita: '1 Pedro 5:10' },
  { nombre: 'el Rey de reyes y Señor de señores', cita: 'Apocalipsis 19:16' },
  { nombre: 'el Santo de Israel', cita: 'Isaías 41:14' },
  { nombre: 'el Dios vivo', cita: 'Jeremías 10:10' },
  { nombre: 'el que era, el que es y el que ha de venir', cita: 'Apocalipsis 1:8' },
  { nombre: 'el Señor que santifica', cita: 'Levítico 20:8' },
  // Nombres en hebreo (pedido del Director): se dicen con su significado
  { nombre: 'Adonai, mi Señor', cita: 'Génesis 15:2' },
  { nombre: 'Yahvé, el que es', cita: 'Éxodo 3:15' },
  { nombre: 'Elohim, el Creador', cita: 'Génesis 1:1' },
  { nombre: 'El Roí, el Dios que me ve', cita: 'Génesis 16:13' },
  { nombre: 'Jehová Jireh, el Dios que provee', cita: 'Génesis 22:14' },
  { nombre: 'Jehová Rafa, el Señor que sana', cita: 'Éxodo 15:26' },
  { nombre: 'Jehová Nisi, el Señor es mi estandarte', cita: 'Éxodo 17:15' },
  { nombre: 'Jehová Shalom, el Señor es paz', cita: 'Jueces 6:24' },
  { nombre: 'Jehová Raah, el Señor es mi pastor', cita: 'Salmo 23:1' },
  { nombre: 'Jehová Tsidkenu, el Señor, justicia nuestra', cita: 'Jeremías 23:6' },
  { nombre: 'Jehová Sama, el Señor está allí', cita: 'Ezequiel 48:35' },
  { nombre: 'Jehová Sabaot, el Señor de los ejércitos', cita: '1 Samuel 1:3' },
  { nombre: 'Jehová Mekadesh, el Señor que santifica', cita: 'Levítico 20:8' },
  { nombre: 'El Shaddai, el Todopoderoso', cita: 'Génesis 17:1' },
  { nombre: 'El Elyón, el Altísimo', cita: 'Génesis 14:18' },
  { nombre: 'El Olam, el Dios eterno', cita: 'Génesis 21:33' }
];

/**
 * Orden de la rueda: intercala un nombre en español y uno en hebreo, para que dos
 * transmisiones seguidas no digan lo mismo en dos idiomas.
 */
const ES = NOMBRES_DE_DIOS.filter(n => n.nombre.startsWith('el ') || n.nombre.startsWith('la ') || n.nombre.startsWith('nuestro') || n.nombre.startsWith('Emanuel'));
const HE = NOMBRES_DE_DIOS.filter(n => !ES.includes(n));
export const RUEDA_NOMBRES = ES.flatMap((n, i) => (HE[i] ? [n, HE[i]] : [n]));

/**
 * Presentación del locutor con el siguiente nombre de la rueda. Guarda la posición
 * en datos.radio.nombreDios para que no se repita hasta haber dado la vuelta.
 */
export function presentacionLocutor(datos) {
  if (!datos.radio) datos.radio = {};
  const i = (datos.radio.nombreDios || 0) % RUEDA_NOMBRES.length;
  datos.radio.nombreDios = i + 1;
  const n = RUEDA_NOMBRES[i];
  // "de el" se contrae en "del" (siervo del Altísimo, siervo de la Roca)
  const de = n.nombre.startsWith('el ') ? `del ${n.nombre.slice(3)}` : `de ${n.nombre}`;
  return { texto: `Les habla ${LOCUTOR}, siervo ${de}.`, cita: n.cita };
}
