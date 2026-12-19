# UPROTA — Pendientes

Lista viva de trabajo pendiente acordado con el Director (David). Actualizada: 2026-12-19.

## Próximo proyecto grande
- [ ] **Lector de los 10 libros de sabiduría.** Un apartado para leer cada libro completo, página por página, con el paisaje sonoro de fondo y guardando la página donde ibas.
  - Usar solo traducciones al español de dominio público (p. ej. Biblia Reina-Valera 1909, Wikisource, Proyecto Gutenberg) y verificarlas libro por libro. Puede que el Hagakure o Los Cinco Anillos no tengan traducción libre.
  - Descarga **opcional**: la persona elige si quiere bajar un libro para leerlo; la app base sigue ligera y no se infla su peso. Una vez bajado, se lee sin conexión.
  - Primer paso: buscar con calma qué traducciones libres existen de cada uno de los 10 libros. Si alguno no tiene, el Director propone traducirlo nosotros mismos.
  - Sacar los mensajes diarios de pasajes reales. Hoy hay de 3 a 7 frases por libro en `js/data/sabiduria_textos.js` y varias parecen paráfrasis presentadas como cita (p. ej. "Aforismo 283" de Nietzsche).

## Historia y mecánicas
- [ ] **Eventos semanales.** Existe `docs/diseno/UPROTA_Eventos_Semanales_Refugio.md`, pero en el código solo está el del Día 7 (Rincón Royido). Son los que llenan los huecos de la Cronología.
- [ ] **Reliquias de la Bodega del Clan (en pausa).** Ocultas y sin sumar a la Torta (`RELIQUIAS_ACTIVAS = false` en `js/core/estado.js`). Se relacionan con las novelas de David; falta decidir cómo y cuándo se obtienen.
- [x] **Torta de Equilibrio.** Por puntos: 1 por libro equipado y 1 por senda que se sostiene (70% de lo esperado en los últimos 21 días, según su frecuencia; las sendas nuevas suman sus primeros 7 días). Ver `evaluarSendaTorta` en `js/core/sendas_engine.js`.
- [ ] **Economía de provisiones.** Ahora la Exploración (Tipo A) trae de 2 a 3 provisiones el 85% de las veces; antes ninguna fuente daba comida. En una simulación de 21 días el refugio llega a Nivel 1 el día 4, pero el Nivel 2 (5 provisiones + 10 L a la vez) no se alcanza. Sobran tablas y faltan clavos y comida. Rebalancear, quizás con la recolección fija "Caza/Trampeo" o el huerto de la Biblia Maestra §5.2.

## Hábitos sin castigo (resto de la propuesta aprobada)
Hecho: marcar en el momento, día desde las 4 AM, bitácora "¿se te olvidó algo?", nunca fallar dos veces con recompensa de regreso, Cadenas limpias por defecto, tropiezos que no borran el total ni la mejor racha, nota opcional de qué lo detonó.
- [ ] **Modo pausa gratis** (enfermedad, viaje): los días en pausa no cuentan como falla ni en la Torta.
- [ ] **Días de descanso planeados** para sendas: Hecho / Descanso / Sin marcar.
- [ ] **"Resistí una tentación"** en las Cadenas: cuenta como victoria, con un ejercicio corto de respiración.
- [ ] **Opcionales:** compromiso del día ("solo por hoy"), dinero o tiempo ahorrado por cadena, elegir entre reducir o dejar, y ver los tropiezos anotados para reconocer patrones.

## Detalles menores
- [ ] Escapar el HTML de los nombres que escribe la persona (sendas, cadenas): un `<` rompe la vista.
- [ ] Quitar o esconder `window.UPROTA_TEST` en la versión publicada.
- [ ] Unificar el día de la Biblia en `docs/diseno/UPROTA_Cronologia_Arcos_NPCs.md`: dice 180 y el código usa 60 por decisión del Director.
