/**
 * Catálogo de Transmisiones de Radio Onda Corta (104.5 MHz)
 * Locución Principal: Director Anigami Agadni (Voz Natural / Fifine AM8 + SC3)
 * Dic 2026: las del Director, Don Chui y Doña Concha se pasaron al estilo de Pakari Radio
 * (guía de voz https://claude.ai/artifact/Lti6JSuMAMAmDqBQrRGB5M) sin cambiar lo que cuentan:
 * sin hora del día, sin género en boca del locutor (los personajes hablan a su manera) y con
 * la presentación del locutor como siervo de un nombre de Dios distinto en cada una.
 * Incluye transcripción completa legible en pantalla y rutas de audio con botón de descarga.
 */

/**
 * ¿Ya puede oírse esta transmisión? Así ninguna nombra a alguien que la persona no conoce
 * ni adelanta el secreto de los Verdes (Director: no dar spoilers).
 */
export function transmisionDisponible(t, datos, { conoceA, reliquiasActivas }) {
  const r = t.requiere || {};
  if (r.npc && !conoceA(datos, r.npc)) return false;
  if (r.nivel && (datos.nivelRefugio || 0) < r.nivel) return false;
  if (r.reliquia && !(reliquiasActivas && (datos.reliquiasBodegaDesbloqueadas || []).includes(r.reliquia))) return false;
  return true;
}

export const TRANSMISIONES_RADIO = [
  {
    id: 'rad_001',
    numero: 1,
    titulo: 'Voz en la Quebrada: Primer Contacto del Director',
    locutor: 'Director (Anigami Agadni) [Voz Natural]',
    frecuencia: '104.5 MHz',
    duracionAprox: '1:45 min',
    archivoAudio: 'assets/audio/radio/transmision_01_primer_contacto.mp3',
    resumen: 'El Director emite su primer llamado general a los supervivientes del valle desde la cabina central.',
    transcripcion: `[Estática suave de onda corta... 'Click' de interruptor PTT]

«Probando, probando... ¿se oye? ¿Sí? Ah, qué bueno, porque la antena está amarrada con alambre y con fe, y no sabía cuál de las dos iba a fallar primero. [pausa]

Aquí Pakari Radio, 104.5. Les habla Anigami Agadni, siervo de Emanuel, Dios con nosotros. Y eso va en serio: si me estás oyendo junto a tu fogón, o con el auricular pegado a la oreja, aquí nadie está solo. Ni tú.

La primera ley del Yermo no es pelear, gente. Es poner orden. Cuida tu agua antes de que pegue el sol fuerte. Junta tu leña seca antes de que se meta el sol. Y si estás levantando tu refugio con cuatro tablas y una lámina vieja, mantén el fuego bajito, que no hace falta llamar miradas.

Por esta frecuencia van a oír el clima, consejos de taller y noticias de la comunidad, cada vez que esta antena aguante. Cuiden la mente, sostengan la rutina y no suelten la fe. Esto fue Pakari Radio. Aquí seguimos.»

[Click de PTT... siseo suave]`
  },
  {
    id: 'rad_002',
    requiere: { npc: 'Don Chui' },
    numero: 2,
    titulo: 'Cápsula de Taller: Bioenergía y Generador',
    locutor: 'Director & Don Chui [SC3: Anciano]',
    frecuencia: '104.5 MHz',
    duracionAprox: '2:15 min',
    archivoAudio: 'assets/audio/radio/transmision_02_bioenergia.mp3',
    resumen: 'Instrucciones para montar un bici-generador con alternador de camión sin gasolina.',
    transcripcion: `[Sintonía de radio... zumbido de dinamo de pedaleo]

—Director (Voz Natural): «Pakari Radio, 104.5. Les habla Anigami Agadni, siervo del Padre de las luces. Y hablando de luces: hoy tenemos visita en la cabina. Llegó Don Chui, se sentó en la única silla buena y ya se tomó mi café. Bienvenido, Don Chui. Cuéntenos cómo prender un foco sin una gota de gasolina.»

—Don Chui [Efecto SC3: Anciano]: «¡Ánimo, muchachos! Miren: no se quiebren la cabeza buscando gasolina vieja, que nomás les tapa los carburadores. Si rescatan una bicicleta vieja y la montan sobre un caballete de mezquite, con la rueda de atrás pegada a un motor de corriente directa, de esos de caminadora o de patín eléctrico, y le ponen un diodo para que la carga no se regrese, media hora de pedaleo parejo le da a una batería de carro luz para un foco LED chiquito toda la noche. No esperen milagros: no da para un refrigerador. Pero para alumbrar la mesa, sobra. El cuerpo humano es la única máquina en el mundo que se hace más fuerte con el uso.»

—Director (Voz Natural): «Ahí lo tienen. Quien pedalea no solo carga la batería: despeja la cabeza y le pone piernas a la próxima salida. Gracias, Don Chui. Y el café me lo debe. Cuiden sus fierros, gente. Esto fue Pakari Radio.»`
  },
  {
    id: 'rad_003',
    requiere: { npc: 'Doña Concha' },
    numero: 3,
    titulo: 'Botica de Monte: Remedios de Ribera',
    locutor: 'Director & Doña Concha [SC3: Anciana]',
    frecuencia: '104.5 MHz',
    duracionAprox: '2:00 min',
    archivoAudio: 'assets/audio/radio/transmision_03_remedios_concha.mp3',
    resumen: 'Doña Concha enseña a usar el llantén, la manzanilla y la salmuera para evitar infecciones.',
    transcripcion: `[Sonido de hojas crujiendo... tono cálido de radio]

—Director (Voz Natural): «Aquí Pakari Radio, 104.5. Les habla Anigami Agadni, siervo de Jehová Rafa, el Señor que sana. Y hoy toca botica. Doña Concha nos mandó una nota de voz desde el Valle Bajo para quienes andan raspados por el alambre de púas. Pongan atención, que esto cura.»

—Doña Concha [Efecto SC3: Mujer / Anciana]: «Habla Concha, mijos. Por favor, nunca le echen alcohol a una herida abierta; eso nomás quema la carne viva. Hiervan agua con una cucharadita de sal de grano por cada medio litro, déjenla entibiar y laven bien la herida con ella. Luego tápenla con un trapo limpio, hervido y seco, y cámbienlo cada día. Las hojas de llantén, bien lavadas y machacadas, las ponían las abuelas alrededor de los raspones para calmar el ardor. Y cuando la angustia les apriete el pecho, un té de manzanilla les devuelve el sueño. Cuiden su cuerpo, que es su única casa en esta tierra.»

—Director (Voz Natural): «Palabra sabia de la tierra. Apúntenlo y guárdenlo en el botiquín, junto a las vendas. Y si la herida se pone roja, caliente o huele mal, no esperen: busquen ayuda. Esto fue Pakari Radio. Aquí seguimos.»`
  },
  {
    id: 'rad_004',
    numero: 4,
    titulo: 'Alerta Meteorológica: Viento de Ceniza',
    locutor: 'Director (Anigami Agadni) [Voz Natural]',
    frecuencia: '104.5 MHz',
    duracionAprox: '1:30 min',
    archivoAudio: 'assets/audio/radio/transmision_05_viento_ceniza.mp3',
    resumen: 'El Director alerta sobre ráfagas secas del norte cargadas de polvo volcánico y ceniza.',
    transcripcion: `[Tono de alerta breve... ráfagas de viento contra la antena]

«[estática] Pakari Radio, 104.5. Les habla Anigami Agadni, siervo de la Roca. Y hoy nos va a hacer falta algo firme, gente, porque traemos alerta de clima para los refugios del cuadrante norte, para los próximos dos días.

El barómetro de la estación se fue de picada. Yo le di un golpecito para ver si era el aparato... y no, es el cielo. Viene un viento seco del norte cargado de ceniza.

Si tienen huerto descubierto o semilleros en cubetas, tápenlos ya con petates o costales mojados. Cierren bien la alacena y tapen los filtros de agua con plástico, que el polvo fino arruina el carbón. Y quien tenga que salir a trotar o a juntar leña en estos días, un pañuelo de algodón mojado sobre la boca y la nariz. Cuiden los pulmones, que en el Yermo no hay repuestos.

Amarren la lona. Esto fue Pakari Radio. Aquí seguimos.»

[Beep de cierre]`
  },
  {
    id: 'rad_005',
    requiere: { npc: 'Don Chui' },
    numero: 5,
    titulo: 'Cápsula de Fontanería: La Trampa First-Flush',
    locutor: 'Director & Don Chui [SC3: Anciano]',
    frecuencia: '104.5 MHz',
    duracionAprox: '2:10 min',
    archivoAudio: 'assets/audio/radio/transmision_06_colector_pluvial.mp3',
    resumen: 'Instrucciones para limpiar canaletas y verificar la válvula first-flush antes de la lluvia.',
    transcripcion: `[Zumbido de sintonía... chasquido de micrófono]

—Director (Voz Natural): «Pakari Radio, 104.5. Les habla Anigami Agadni, siervo de Jehová Jireh, el Dios que provee. Y ya viene la lluvia, gente: agua que cae del cielo, gratis y sin hacer fila. Pero Don Chui dice que no todo lo que cae del techo sirve. A ver, Don Chui, explíquenos.»

—Don Chui [Efecto SC3: Anciano]: «Muchachos, no se confíen de las primeras gotas. El techo junta tizne, polvo y caca de pájaro en semanas de sequía. Si no limpian la canaleta y no vacían el tubo de descarte —el de las primeras aguas—, toda esa porquería se les va directito al tambo de doscientos litros y les echa a perder la reserva del mes. Cinco minutos de escoba de varas en el techo les salvan cien litros de agua limpia.»

—Director (Voz Natural): «Prevención pura. Cinco minutos de escoba contra una semana de panza revuelta: la cuenta es fácil. Revisen sus canaletas antes de que caiga la primera gota. Esto fue Pakari Radio. Tomen agua, de la buena.»`
  },
  {
    id: 'rad_006',
    numero: 6,
    titulo: 'Para quien Tropezó',
    locutor: 'Director (Anigami Agadni) [Voz Natural Íntima]',
    frecuencia: '104.5 MHz',
    duracionAprox: '2:00 min',
    archivoAudio: 'assets/audio/radio/transmision_07_buenas_noches_risco.mp3',
    resumen: 'Reflexión de contención emocional, perdón sin culpa y fuerza estoica.',
    transcripcion: `[Siseo suave constante... sonido lejano de brasa crepitando]

«[pausa] Pakari Radio, 104.5. Les habla Anigami Agadni, siervo del Dios de toda consolación.

Esta transmisión es cortita, y es para ti. Para quien está mirando el techo de lámina y siente que las fuerzas no le alcanzan. Para quien dio un paso en falso, o rompió una racha y siente que todo se vino abajo.

Escúchame bien: siete veces cae el justo, y vuelve a levantarse. Setenta veces siete. Una caída no te define. Lo que te define es la dignidad con la que barres la ceniza y vuelves a prender el fogón.

Respira hondo. Toma un trago de agua fresca. Tapa bien la brasa para que guarde el calor. La próxima vez que prendas la radio, volvemos a empezar juntos. [pausa] Aquí seguimos. Descansa.»

[Fade-out suave... silencio]`
  },
  {
    id: 'rad_007',
    // Revela que los Verdes no son zombis: según el guion del año 1, desde el nivel 9
    requiere: { nivel: 9 },
    numero: 7,
    titulo: 'El Secreto de la Isla Clarión: Los Fitolantros',
    locutor: 'Director & Cría Fitolantra [SC3: Bebé]',
    frecuencia: '104.5 MHz',
    duracionAprox: '2:45 min',
    archivoAudio: 'assets/audio/radio/transmision_04_proyecto_eden.mp3',
    resumen: 'Revelación de los diarios de Clarión sobre el origen botánico y pacífico de los Fitolantros.',
    transcripcion: `[Frecuencia encriptada con tono grave y eco de montaña]

—Director (Voz Natural): «Pakari Radio, 104.5. Les habla Anigami Agadni, siervo de Elohim, el Creador. Y hoy, gente, no hay chiste. Hoy compartimos una grabación recuperada de los diarios de la Isla Clarión, del Proyecto Edén de 2035. Dejemos de llamarles monstruos a los seres de los viveros. No nacieron de un virus de pesadilla: nacieron de un intento desesperado de la ciencia por evitar que la humanidad muriera de hambre cuando se perdieron los campos. Tienen clorofila en la piel, hacen fotosíntesis y lloran cuando se queman los árboles. Escuchen.»

—Cría Fitolantra [Efecto SC3: Bebé / Susurro vegetal]: «Ah... ra-íz... sol... luz...»

—Director (Voz Natural): «[pausa] Si no los atacamos, no nos van a atacar. El futuro no es arrasar el monte: es aprender a convivir con lo que brotó de las cenizas. Ojos abiertos y corazón despierto. Esto fue Pakari Radio. Aquí seguimos.»`
  },
  {
    id: 'rad_008',
    // Reliquia de la Bodega (en pausa): solo si la reliquia está activa y desbloqueada
    requiere: { reliquia: 'reliquia_dharma' },
    numero: 8,
    titulo: 'Frecuencia Fantasma: Emisión DHARMA-01 (1.2 UA tras Júpiter)',
    locutor: 'VELA [Conciencia en Tránsito] & Elena [Operadora Sierra-1]',
    frecuencia: '104.5 MHz (Portadora Cuántica)',
    duracionAprox: '2:30 min',
    archivoAudio: 'assets/audio/radio/transmision_08_emision_dharma.mp3',
    resumen: 'Intercepción de onda corta al acoplar la Placa DHARMA-01 a la antena del refugio.',
    esReliquiaBodega: true,
    reliquiaId: 'reliquia_dharma',
    transcripcion: `[Barrido de radiofrecuencia cósmica a 432 Hz... zumbido de estática estelar profunda]

—Elena (Sierra-1): «Estación central a guardia... Hay una portadora anómala entrando por el canal de onda corta. No proviene de los repetidores del valle ni de la costa. Viene en azimut sesenta grados... del cielo abierto.»

[Tono senoidal puro... bleep de telemetría cuántica]

—Voz Sintética Serena (VELA): «Registro lógico PG-B-014. Módulo Dharma a 1.2 Unidades Astronómicas tras la órbita de Júpiter. Sensores ópticos al doce por ciento. Batería de decaimiento isotópico estable. Si esta modulación alcanza la atmósfera de la vieja Tierra: no sientan angustia por la distancia ni por el desgaste de los circuitos. La materia se agota, los transistores se apagan, pero la memoria no se pierde... solo cambia de medio. Mantengan sus luces encendidas. Aquí VELA... fin de paquete de datos.»

—Elena (Sierra-1): «...Dios mío. Qué belleza de mensaje. Si estás en tu refugio mirando al cielo: descansa. No estamos solos en este universo. Sierra-Uno, fuera.»`
  }
];

