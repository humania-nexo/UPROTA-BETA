/**
 * Libros completos que se pueden leer dentro de UPROTA.
 * Cada libro es una descarga opcional (no viene con la app) y queda guardado para leer sin conexión.
 * Los créditos completos (autor, traductor, edición, fuente y licencia) viven dentro de cada archivo JSON.
 */
export const LIBROS_LECTURA = {
  obj_biblia: { archivo: 'libros/obj_biblia.json', pesoMB: 4.1 },
  obj_enquiridion_epicteto: { archivo: 'libros/obj_enquiridion_epicteto.json', pesoMB: 0.05 },
  obj_arte_prudencia_gracian: { archivo: 'libros/obj_arte_prudencia_gracian.json', pesoMB: 0.2 },
  obj_cartas_lucilio_seneca: { archivo: 'libros/obj_cartas_lucilio_seneca.json', pesoMB: 0.3 }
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
  }
};
