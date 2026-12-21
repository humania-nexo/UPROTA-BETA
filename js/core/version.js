/**
 * Versión de UPROTA — fuente única del número que ve la persona.
 *
 * Versionado semántico MAYOR.MENOR.PARCHE (acordado con el Director, 19 dic 2026):
 *  - PARCHE (3.9.0 → 3.9.1): solo se reparan fallas, nada nuevo.
 *  - MENOR  (3.9 → 3.10): algo nuevo sin romper lo anterior (módulo, función, contenido).
 *  - MAYOR  (3 → 4): cambia la forma de jugar. La 4.0.0 queda reservada para cuando
 *    el modo historia esté completo, con su continuidad.
 *
 * Ojo: CACHE_NAME en sw.js es otro contador (técnico, para que el celular baje
 * los archivos nuevos). No es la versión de la app.
 * Al subir la versión, anotarlo en la bitácora del día.
 */
export const UPROTA_VERSION = '3.26.2';
export const UPROTA_BUILD = '2026.12.19';
