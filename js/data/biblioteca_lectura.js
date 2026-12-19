/**
 * Libros completos que se pueden leer dentro de UPROTA.
 * Cada libro es una descarga opcional (no viene con la app) y queda guardado para leer sin conexión.
 * Los créditos completos (autor, traductor, edición, fuente y licencia) viven dentro de cada archivo JSON.
 */
export const LIBROS_LECTURA = {
  obj_biblia: { archivo: 'libros/obj_biblia.json', pesoMB: 4.1 },
  obj_enquiridion_epicteto: { archivo: 'libros/obj_enquiridion_epicteto.json', pesoMB: 0.05 },
  obj_arte_prudencia_gracian: { archivo: 'libros/obj_arte_prudencia_gracian.json', pesoMB: 0.2 },
  obj_cartas_lucilio_seneca: { archivo: 'libros/obj_cartas_lucilio_seneca.json', pesoMB: 0.3 },
  obj_arte_guerra_sun_tzu: { archivo: 'libros/obj_arte_guerra_sun_tzu.json', pesoMB: 0.06 },
  obj_tao_te_ching: { archivo: 'libros/obj_tao_te_ching.json', pesoMB: 0.06 },
  obj_dhammapada: { archivo: 'libros/obj_dhammapada.json', pesoMB: 0.07 },
  obj_humano_demasiado_humano: { archivo: 'libros/obj_humano_demasiado_humano.json', pesoMB: 0.56 },
  obj_cinco_anillos_musashi: { archivo: 'libros/obj_cinco_anillos_musashi.json', pesoMB: 0.1 },
  obj_apoyo_mutuo_kropotkin: { archivo: 'libros/obj_apoyo_mutuo_kropotkin.json', pesoMB: 0.5 }
};

/** Créditos que se muestran antes de descargar (el archivo trae los mismos). */
export const CREDITOS_LECTURA = {
  obj_biblia: {
    autor: 'Textos sagrados',
    traductor: 'Casiodoro de Reina (1569) y Cipriano de Valera (1602)',
    edicion: 'Revisión de 1909 (Reina-Valera 1909)',
    fuente: 'Wikisource en español',
    licencia: 'Dominio público'
  },
  obj_enquiridion_epicteto: {
    autor: 'Epicteto',
    traductor: 'Traductor anónimo del «Theatro moral de toda la Philosophía» (siglo XVII)',
    edicion: 'Biblioteca Clásica, Madrid, 1888. Ortografía modernizada por UPROTA',
    fuente: 'Wikisource en español',
    licencia: 'Dominio público'
  },
  obj_arte_prudencia_gracian: {
    autor: 'Baltasar Gracián',
    traductor: 'Obra original en español (1647)',
    edicion: 'Huesca, 1647',
    fuente: 'Wikisource en español',
    licencia: 'Dominio público'
  },
  obj_cartas_lucilio_seneca: {
    autor: 'Lucio Anneo Séneca',
    traductor: 'Traducción colaborativa de Wikisource',
    edicion: 'Wikisource en español (traducción en curso: faltan algunas cartas)',
    fuente: 'Wikisource en español',
    licencia: 'CC BY-SA 4.0'
  },
  obj_arte_guerra_sun_tzu: {
    autor: 'Sun Tzu',
    traductor: 'Traducción de UPROTA a partir de la versión inglesa de Lionel Giles (1910). Traducido por Claudia (inteligencia artificial del equipo de SAPIENSIA Clan)',
    edicion: 'Sun Tzu on the Art of War, Londres, 1910 (sin los comentarios de Giles)',
    fuente: 'Wikisource en inglés',
    licencia: 'Obra original y versión inglesa: dominio público. Traducción al español: CC BY-SA 4.0 (puedes copiarla y compartirla citando a UPROTA)'
  },
  obj_tao_te_ching: {
    autor: 'Lao Tse',
    traductor: 'Traducción de UPROTA a partir de la versión inglesa de James Legge (1891). Traducido por Claudia (inteligencia artificial del equipo de SAPIENSIA Clan)',
    edicion: 'The Tâo Teh King, Sacred Books of the East, vol. 39, Oxford, 1891',
    fuente: 'Wikisource en inglés',
    licencia: 'Obra original y versión inglesa: dominio público. Traducción al español: CC BY-SA 4.0 (puedes copiarla y compartirla citando a UPROTA)'
  },
  obj_dhammapada: {
    autor: 'Tradición budista (atribuido al Buda)',
    traductor: 'Traducción de UPROTA a partir de la versión inglesa de Friedrich Max Müller (1881). Traducido por Claudia (inteligencia artificial del equipo de SAPIENSIA Clan)',
    edicion: 'The Dhammapada, Sacred Books of the East, vol. 10, Oxford, 1881',
    fuente: 'Wikisource en inglés',
    licencia: 'Obra original y versión inglesa: dominio público. Traducción al español: CC BY-SA 4.0 (puedes copiarla y compartirla citando a UPROTA)'
  },
  obj_humano_demasiado_humano: {
    autor: 'Federico Nietzsche',
    traductor: 'Traductor no indicado en la edición (créditos a quien corresponda)',
    edicion: 'La España Moderna, Madrid (hacia 1900). Escaneo antiguo con limpieza automática: puede tener erratas',
    fuente: 'Colección digital de la UANL',
    licencia: 'Dominio público'
  },
  obj_cinco_anillos_musashi: {
    autor: 'Miyamoto Musashi',
    traductor: 'Traducción de Elejandría (créditos a quien corresponda), a partir de la versión inglesa difundida por Feedbooks',
    edicion: 'Escrito en 1645. Edición digital de Elejandría (2022)',
    fuente: 'Elejandría',
    licencia: 'Obra original de 1645: dominio público. Traducción al español publicada por Elejandría como obra de dominio público. Si alguien con derechos sobre esta traducción lo pide, la retiramos.'
  },
  obj_apoyo_mutuo_kropotkin: {
    autor: 'Piotr Kropotkin',
    traductor: 'Traducción de UPROTA a partir de la versión inglesa original del autor (1902). Traducido por Claudia (inteligencia artificial del equipo de SAPIENSIA Clan)',
    edicion: 'Mutual Aid: A Factor of Evolution, Londres, Heinemann, 1902. Sin notas al pie ni apéndice',
    fuente: 'Wikisource en inglés',
    licencia: 'Obra original y versión inglesa: dominio público. Traducción al español: CC BY-SA 4.0 (puedes copiarla y compartirla citando a UPROTA)'
  }
};
