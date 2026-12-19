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
- [ ] **Reliquias de la Bodega del Clan.** Las 3 (`reliquia_poeta`, `reliquia_dharma`, `reliquia_euthanasys`) vienen desbloqueadas desde el inicio y suman +1 a Espíritu, Mente y Taller el día 1, lo que desbalancea la Torta. Falta decidir cómo y cuándo se obtienen.
- [ ] **Torta de Equilibrio.** Ya funciona por puntos: 1 por senda activa, libro equipado y reliquia, y el porcentaje sale de puntos/total. Una senda suma por estar activa aunque no se cumpla. Falta decidir si debe contar solo si se sostiene en los últimos 21 días, como dice el comentario del motor.
- [ ] **Economía de provisiones.** Ahora la Exploración (Tipo A) trae de 2 a 3 provisiones el 85% de las veces; antes ninguna fuente daba comida. En una simulación de 21 días el refugio llega a Nivel 1 el día 4, pero el Nivel 2 (5 provisiones + 10 L a la vez) no se alcanza. Sobran tablas y faltan clavos y comida. Rebalancear, quizás con la recolección fija "Caza/Trampeo" o el huerto de la Biblia Maestra §5.2.

## Detalles menores
- [ ] Escapar el HTML de los nombres que escribe la persona (sendas, cadenas): un `<` rompe la vista.
- [ ] Quitar o esconder `window.UPROTA_TEST` en la versión publicada.
- [ ] Unificar el día de la Biblia en `docs/diseno/UPROTA_Cronologia_Arcos_NPCs.md`: dice 180 y el código usa 60 por decisión del Director.
