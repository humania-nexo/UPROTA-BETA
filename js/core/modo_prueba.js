/**
 * Modo de prueba (Claudia, 21 dic 2026; pedido del Director: "limpiar antes de que la use otra gente").
 * Las herramientas de prueba (botón "Probar Modo Fiesta", window.UPROTA_TEST) ya no se ven
 * en la app normal. Se encienden en este celular abriendo  uprota.com/?prueba=1
 * y se apagan con  uprota.com/?prueba=0 . En localhost siempre están encendidas.
 */
const CLAVE = 'uprota_modo_prueba';

export function modoPrueba() {
  try {
    const param = new URLSearchParams(location.search).get('prueba');
    if (param === '1') localStorage.setItem(CLAVE, '1');
    if (param === '0') localStorage.removeItem(CLAVE);
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return true;
    return localStorage.getItem(CLAVE) === '1';
  } catch (e) {
    return false;
  }
}
