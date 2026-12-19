# UPROTA — Pendientes

Lista viva de trabajo pendiente acordado con el Director (David). Actualizada: 2026-12-19.

## Próximo proyecto grande
- [x] **Lector de libros (fase 1).** Lector con descarga opcional por libro, página guardada, tamaño de letra y paisaje sonoro (`js/modulos/lector_libros.js`, textos en `libros/`). Listos: Biblia Reina-Valera 1909, Oráculo manual de Gracián y Cartas a Lucilio (traducción colaborativa de Wikisource, CC BY-SA, 63 cartas).
- [x] **Epicteto listo para leer.** Enquiridión limpiado a mano (erratas del escaneo y ortografía modernizada), 78 máximas.
- [x] **Lista de libros actualizada (decisión de David).** Salen Marco Aurelio y el Hagakure; entran el Dhammapada (traducir de Max Müller, 1881) y El apoyo mutuo de Kropotkin (1902). Falta unificar `docs/archivo/diseno/UPROTA_Objetos_Sabiduria_Diaria.md` y la Cronología.
- [x] **Nietzsche:** Humano, demasiado humano publicado en el lector (La España Moderna, UANL, "créditos a quien corresponda"), con limpieza automática del OCR y aviso de erratas (decidido por David). Pendiente: ir corrigiendo erratas que se reporten.
- [ ] **Entrega por historia:** hoy solo la Biblia (día 60) y el Arte de la Guerra (día 290) tienen momento de entrega. Ver el borrador del modo historia.
- [x] **Fase 2: traducir del inglés (hecha).** El Arte de la Guerra (Lionel Giles, 1910, sin sus comentarios), Tao Te Ching (James Legge, 1891) y Dhammapada (Max Müller, 1881, 423 versos). Crédito: "Traducción de UPROTA a partir de… Traducido por Claudia (inteligencia artificial del equipo de SAPIENSIA Clan)". Licencia de nuestras traducciones: CC BY-SA 4.0 (decidido por David).
- [x] **Fase 3:** Nietzsche, Los Cinco Anillos y El apoyo mutuo listos (10 de 10). Musashi usa la traducción de Elejandría (desde la versión inglesa de Harris 1974, difundida por Feedbooks), con crédito y aviso de retiro (decidido por David). El apoyo mutuo: traducción de UPROTA desde la inglesa de 1902 (sin notas al pie ni apéndice).

## Historia y mecánicas
- [ ] **Eventos semanales.** Existe `docs/archivo/diseno/UPROTA_Eventos_Semanales_Refugio.md`, pero en el código solo está el del Día 7 (Rincón Royido). Son los que llenan los huecos de la Cronología.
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
- [ ] Unificar el día de la Biblia en `docs/archivo/diseno/UPROTA_Cronologia_Arcos_NPCs.md`: dice 180 y el código usa 60 por decisión del Director.

## Modo historia (plan: https://claude.ai/artifact/NyU2a9idsZSjb6VFZuuhWH)
- [x] Fase 1: recetas con piezas y herramientas, Mesa de trabajo, proyectos de los niveles 1 a 4, día mínimo por nivel y búsqueda de piezas en misiones.
- [ ] Fase 2: motor de eventos semanales por nivel.
- [ ] Fase 3: entrega de los libros entre misiones.
- [ ] Fase 4: niveles 5 a 7 (energía, taller, aerogenerador de tambo, primeras incursiones de los Verdes). Mejora de la Mesa de trabajo.
- [ ] Fase 5: niveles 8 a 10 y carga por misiones (mochila, bicicleta, remolque).
- [ ] Fase 6: despedida del día 365.

