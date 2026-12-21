# 📓 Bitácora UPROTA · Jornada 11 · 20 de diciembre de 2026

### 📍 [ENTRADA 1 - EL SONIDO DE LA APERTURA (CLAUDIA)]
- El Director notó que la animación de apertura ya no sonaba.
- Revisé el historial: el código del sonido de la apertura (Hertz) no cambió. Desde la v3.16.0, antes de la radio, el botón 🔊 de la cabecera solo enciende o apaga el sonido, y el silencio se guarda. Si se toca una vez, la app queda muda al abrirla, apertura incluida.
- Arreglo: al tocar el botón sale un aviso breve («Sonido apagado. Toca 🔇 arriba para volver a encenderlo» o «Sonido encendido»), para que nadie lo apague sin darse cuenta.
- Versión 3.18.1.

### 📍 [ENTRADA 2 - TABULA RASA QUE SÍ RENACE (CLAUDIA)]
- El Director quiso empezar de cero con Tabula Rasa (Centro de Ayuda). Escribió RENACER, tocó el botón y se quedó en «Purgando refugio y renaciendo…» sin hacer nada.
- Causa: el borrado esperaba a que el navegador eliminara la base de datos entera. En el celular, si el navegador no responde (por ejemplo, con otra pestaña de UPROTA abierta), se quedaba esperando para siempre. Lo reproduje y la partida seguía intacta.
- Arreglo (`js/core/db.js`, `js/core/estado.js`): primero se vacían todas las tiendas con una escritura normal, que no se bloquea. Luego se intenta borrar la base con un tiempo límite, y siempre se recarga. Mientras renace, la app no vuelve a guardar la partida vieja. Además, las otras pestañas sueltan la base cuando se les pide.
- Probado: con el borrado trabado, la partida vuelve al día 1 y la página se recarga.
- Versión 3.18.2.

### 📍 [ENTRADA 3 - EL REPASO DE LA MAÑANA NO HABLA DE CADENAS ANTES DE TIEMPO (IDEA DEL DIRECTOR)]
- El Director, ya jugando su partida nueva, notó que el repaso de la mañana («¿Se te olvidó marcar algo ayer?») mostraba la sección de Cadenas aunque aún no se habían desbloqueado. Para quien empieza, eso confunde. Pidió que no aparezca nada de Cadenas hasta que se abran, con su explicación.
- Arreglo (`js/modulos/modal_sabiduria.js`): la sección de Cadenas solo sale si ya existe alguna Cadena. La guía inicial ya se saltaba el paso de Cadenas cuando no están en el Tablón.
- Versión 3.18.3.

### 📍 [ENTRADA 4 - RESERVAS PARA LOS PRIMEROS DÍAS Y NADA DE NOMBRAR A QUIEN NO CONOCES (IDEA DEL DIRECTOR)]
- El Director, en el día 2 de su partida: «es alarmante que en el día 2 solo hayan 2 litros de agua y todavía no tienes desbloqueada la opción de las misiones». Y sobre el aviso de agua: «no sirve que hables de Don Chuy si todavía no se ha conocido a Don Chuy».
- **Reservas iniciales:** de 4 L y 3 latas a 12 L y 7 latas, que alcanzan sin salir hasta que abren las Misiones (día 3) y unos días más. Las partidas que aún van en los primeros 3 días se completan una vez (mínimo 10 L y 6 latas). Después vuelve a pesar la decisión: agua y comida primero, o materiales.
- **Nadie nombrado antes de tiempo** (nuevo `js/core/conocidos.js`, `conoceA(datos, npc)`):
  - El aviso de agua no cita a Don Chui hasta conocerlo.
  - La obra del Refugio dice «Piensas:» en vez de «Don Chui:» antes de conocerlo.
  - Las semanas de calma solo usan personajes ya conocidos.
  - La misión de agua da el consejo de filtrar y hervir sin nombrar a nadie.
  - La ayuda de la Radio ya no adelanta nombres.
- Versión 3.18.4.
