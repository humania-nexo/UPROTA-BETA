/**
 * Catálogo Oficial de los 10 Niveles de Refugio y Progresión Make-to-Win
 * Define: Desbloqueos de slots (Sendas, Cadenas, Faros), requisitos y día mínimo.
 * Requisitos (Director, 19 dic 2026): ya no se piden "35 tablas". Cada nivel pide su obra
 * (ver proyectos_refugio.js, con sus materiales concretos) y reservas de agua y comida
 * guardadas, que se conservan: prueban que el refugio aguanta.
 * La carga (bolsa, mochila, bicicleta) ya no la da el nivel: la da la historia (cronologia_npcs.js).
 * Además de recursos, cada nivel pide un proyecto real (js/data/proyectos_refugio.js).
 */

export const NIVELES_REFUGIO = [
  {
    nivel: 0,
    diaMinimo: 0, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Punto Cero",
    icono: "🏕️",
    descripcion: "Un rincón polvoriento bajo una chapa suelta. Solo tú y el inicio de tu camino.",
    bolsaTipo: "Bolsa ecológica rota",
    capacidadBolsaKg: 8.0,
    espaciosBolsa: 6,
    maxSendas: 4,  // Piso mínimo 1-1-1-8
    maxCadenas: 2,
    maxFaros: 0,    // Se activa con el almacén en Día 7
    requisitos: {},
    requisitoTexto: "Inicio del juego"
  },
  {
    nivel: 1,
    diaMinimo: 8, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Refugio Apuntalado",
    icono: "🛖",
    descripcion: "Palets reforzados, letrina cavada y fogón protegido del viento. Almacén seguro.",
    bolsaTipo: "Bolsa ecológica remendada",
    capacidadBolsaKg: 8.0,
    espaciosBolsa: 6,
    maxSendas: 4,
    maxCadenas: 2,
    maxFaros: 1,    // Primer Faro de Ahorro
    requisitos: { provisiones: 3, aguaLitros: 5 },
    requisitoTexto: "La obra del nivel y reservas: 5L de agua y 3 raciones"
  },
  {
    nivel: 2,
    diaMinimo: 25, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Puesto Asegurado",
    icono: "📻",
    descripcion: "La comida cuelga a salvo de los ratones y hay letrina seca. Ahora toca asegurar el agua limpia.",
    bolsaTipo: "Bolso de tela reforzado (Singer)",
    capacidadBolsaKg: 12.0,
    espaciosBolsa: 10,
    maxSendas: 6,   // +2 Sendas
    maxCadenas: 2,
    maxFaros: 1,
    requisitos: { provisiones: 5, aguaLitros: 8 },
    requisitoTexto: "La obra del nivel y reservas: 8L de agua y 5 raciones"
  },
  {
    nivel: 3,
    diaMinimo: 60, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Casilla Fortificada",
    icono: "🧱",
    descripcion: "Muros dobles aislados contra el frío. Los primeros caminantes pasan a comerciar.",
    bolsaTipo: "Mochila costal con cuerdas",
    capacidadBolsaKg: 15.0,
    espaciosBolsa: 12,
    maxSendas: 6,
    maxCadenas: 3,  // +1 Cadena
    maxFaros: 1,
    requisitos: { provisiones: 8, aguaLitros: 12 },
    requisitoTexto: "La obra del nivel y reservas: 12L de agua y 8 raciones"
  },
  {
    nivel: 4,
    diaMinimo: 100, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Bastión de Cimientos",
    icono: "🏛️",
    descripcion: "Tus hábitos forjados sostienen la estructura. Mochila táctica con varillas.",
    bolsaTipo: "Mochila táctica con estructura de varilla",
    capacidadBolsaKg: 20.0,
    espaciosBolsa: 15,
    maxSendas: 6,
    maxCadenas: 3,
    maxFaros: 2,    // +1 Faro (Monto)
    requisitos: { provisiones: 10, aguaLitros: 15 },
    requisitoTexto: "La obra del nivel y reservas: 15L de agua y 10 raciones"
  },
  {
    nivel: 5,
    diaMinimo: 150, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Estación de Bioenergía",
    icono: "⚡",
    descripcion: "Bici-generador montado y Bicicleta de Expedición restaurada. Tu esfuerzo genera luz y multiplica tu radio de viaje.",
    bolsaTipo: "Bicicleta de Expedición Restaurada (Marco de acero)",
    capacidadBolsaKg: 35.0,
    espaciosBolsa: 18,
    maxSendas: 8,   // +2 Sendas
    maxCadenas: 3,
    maxFaros: 2,
    requisitos: { provisiones: 14, aguaLitros: 20 },
    requisitoTexto: "La obra del nivel y reservas: 20L de agua y 14 raciones"
  },
  {
    nivel: 6,
    diaMinimo: 190, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Taller de Restauración",
    icono: "🛠️",
    descripcion: "Electrólisis y forja rústica. La bicicleta incorpora parrilla delantera y alforjas dobles de lona impermeable.",
    bolsaTipo: "Bicicleta con Parrilla y Alforjas Dobles de Lona",
    capacidadBolsaKg: 42.0,
    espaciosBolsa: 20,
    maxSendas: 8,
    maxCadenas: 4,  // +1 Cadena
    maxFaros: 2,
    requisitos: { provisiones: 18, aguaLitros: 25 },
    requisitoTexto: "La obra del nivel y reservas: 25L de agua y 18 raciones"
  },
  {
    nivel: 7,
    diaMinimo: 225, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Enclave Comercial",
    icono: "🐪",
    descripcion: "Parada de la Caravana de la Sal. La bicicleta se blinda con alforjas de cuero y neumáticos antipinchazos reforzados.",
    bolsaTipo: "Bicicleta con Alforjas de Cuero de Yermo",
    capacidadBolsaKg: 48.0,
    espaciosBolsa: 22,
    maxSendas: 8,
    maxCadenas: 4,
    maxFaros: 3,    // +1 Faro
    requisitos: { provisiones: 22, aguaLitros: 30 },
    requisitoTexto: "La obra del nivel y reservas: 30L de agua y 22 raciones"
  },
  {
    nivel: 8,
    diaMinimo: 255, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Complejo Autosustentable",
    icono: "🌱",
    descripcion: "Invernadero y forja avanzada. Se construye el primer Carrito Trailer Remolque de 2 ruedas acoplado al eje trasero.",
    bolsaTipo: "Bicicleta de Carga con Remolque Ligero de Dos Ruedas",
    capacidadBolsaKg: 58.0,
    espaciosBolsa: 25,
    maxSendas: 10,  // +2 Sendas
    maxCadenas: 4,
    maxFaros: 3,
    requisitos: { provisiones: 26, aguaLitros: 35 },
    requisitoTexto: "La obra del nivel y reservas: 35L de agua y 26 raciones"
  },
  {
    nivel: 9,
    diaMinimo: 290, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "Santuario Comunitario",
    icono: "🏰",
    descripcion: "Cisterna y biofiltro. El remolque trailer evoluciona con suspensión rústica para cargar vigas enteras y bidones de agua.",
    bolsaTipo: "Bicicleta Taller con Trailer de Carga Pesada",
    capacidadBolsaKg: 70.0,
    espaciosBolsa: 28,
    maxSendas: 10,
    maxCadenas: 5,  // +1 Cadena
    maxFaros: 3,
    requisitos: { provisiones: 30, aguaLitros: 40 },
    requisitoTexto: "La obra del nivel y reservas: 40L de agua y 30 raciones"
  },
  {
    nivel: 10,
    diaMinimo: 340, // Día de supervivencia desde el que se puede llegar a este nivel
    nombre: "La Ciudadela Libre",
    icono: "👑",
    descripcion: "Cúspide de la reconstrucción. Carrito Trailer Blindado de Alta Capacidad. El convoy ciclista definitivo del Yermo.",
    bolsaTipo: "Bicicleta Ciudadela con Trailer Blindado de Máxima Carga",
    capacidadBolsaKg: 85.0,
    espaciosBolsa: 32,
    maxSendas: 12,  // +2 Sendas
    maxCadenas: 5,
    maxFaros: 4,    // +1 Faro
    requisitos: { provisiones: 35, aguaLitros: 50 },
    requisitoTexto: "La obra del nivel y reservas: 50L de agua y 35 raciones"
  }
];
