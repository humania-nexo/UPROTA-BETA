# CHANGELOG — UPROTA

Todos los cambios relevantes de la arquitectura y desarrollo de UPROTA quedan registrados en este documento.

---

## [3.9.1-apertura-paulatina] - 2026-12-19
### Cambiado (pedido del Director tras probar en su celular)
- **Módulos que se abren de a poco** (`js/core/desbloqueos.js`): Día 1 solo Tablón; Día 2 Refugio; Día 3 Misiones; Día 4 El Hogar (o antes si 3 recaídas seguidas lo encienden). Refugio y Misiones se ven con candado y, al tocarlos, avisan qué día se abren; El Hogar no aparece hasta encenderse. Cada zona nueva se presenta con una ventana corta (una por apertura) y su pestaña brilla hasta que la visitas. Las partidas que ya pasaron el Día 1 no reciben presentaciones atrasadas.
- **Guía inicial en el celular:** la tarjeta se mide y se ubica donde quepa entera (abajo, arriba o fija al pie de la pantalla); antes quedaba debajo del borde y no se veía el botón "Siguiente". Botón más grande para el pulgar. El paso de navegación explica solo las zonas abiertas. Se corrigieron dos pasos que nunca aparecían (selectores `.app-bottom-nav` y `.recursos-strip`).
- **Ventanas responsive:** alto con `dvh` y márgenes de seguridad del celular (muesca y barra de gestos); los botones para seguir del onboarding quedan fijos al pie de la ventana. La barra inferior respeta la barra de gestos y no deja huecos por pestañas ocultas.
- **Íconos de cadenas rotos:** 5 rutas apuntaban a archivos inexistentes; corregidas también en partidas guardadas.
- Caché `uprota-cache-v4.4`.

## [3.9.0-pulido-testeo-1] - 2026-12-19
### Corregido (revisión de código con Claude, pedida por el Director)
- **Service Worker:** no se instalaba nunca porque `ASSETS` tenía una ruta repetida (`cache.addAll` falla entero). Faltaban `cuaderno_naufrago_textos.js` y `eventos_ruta_24h.js`, sin los cuales la app no arranca sin internet. Ahora usa *stale-while-revalidate*: abre al instante desde caché y baja la versión nueva para la siguiente apertura. Caché `uprota-cache-v4.3`.
- **Fechas en hora local** (`js/core/fecha.js`): antes se usaba UTC y en América el día cambiaba por la tarde.
- **Día de Supervivencia por días reales:** suma los días de calendario transcurridos, no las aperturas. El cambio de día también se revisa al volver a la app o cada minuto si queda abierta.
- **Ventanas de apertura en fila** (`js/modulos/cola_modales.js`): onboarding → bitácora → informe de expedición → visitas de NPC → lecturas del día. Antes se abrían a la vez y se pisaban.
- **Visitas de NPC visibles:** los eventos de `CronologiaEngine` se guardan en `eventosPendientes` y se muestran (antes se descartaban).
- **Libros de Sabiduría:** solo aparecen los entregados en la historia; tope de 3 equipados (1 o 2 también es válido); una lectura por libro y por día, una a la vez, con su botón propio ("Amén" en la Biblia) y X para saltar. Ids corregidos (`obj_biblia`, `obj_arte_guerra_sun_tzu`); los libros equipados sin haberse entregado se desequipan al migrar.
- **Sonido:** botón de silencio general en la cabecera que se guarda; el paisaje activo se ve en el botón Calma; el audio se pausa al minimizar la app; el apagado es inmediato aunque el paisaje esté entrando.
- **Accesibilidad:** zoom con pellizco permitido (meta viewport), texto base 17px y ningún texto menor a 0.72rem; la cabecera se acomoda en dos filas si no cabe.

## [3.8.0-reliquias-bodega-clan] - 2026-09-20
### Añadido por Nexo (Ingeniero Principal) & Clan SAPIENSIA
- **La Bodega del Clan (Reliquias de la Trilogía):** Interconexión transmedia de *Los Textos del Poeta* (`reliquia_poeta`), *VELA* (`reliquia_dharma`) y *EUTHANASYS* (`reliquia_euthanasys`).
- **Sprites Pixel Art Oficiales (24×24 px / 96×96 px):** Forjados por Pix para las 3 reliquias.
- **Síntesis Sonora Procedural Web Audio API (0 KB):** Diseñada por Hertz con cascada senoidal en tríada menor, portadora cósmica a 432 Hz y click neumático armónico.
- **Frecuencia Fantasma 104.5 MHz (Transmisión #8):** Emisión DHARMA-01 a 1.2 UA tras Júpiter con Elena y VELA.
- **Modal de Inspección Interactivo en El Hogar:** Visualizador de reliquias con audio en tiempo real y enlaces a las novelas de SAPIENSIA Clan.
- **Unificación de Versión UI:** Actualizada la versión del sistema a **v3.8 (Build 2026.09.20-prod)** en Intro Splash Screen, Centro de Ayuda PWA y Service Worker (`uprota-cache-v4.2`).

## [3.5.0-sapiensia-transmedia-donaciones] - 2026-09-13
### Añadido por Nexo (Ingeniero Principal) & Clan
- **Rebranding Oficial:** Formalización del estudio indie como **SAPIENSIA Clan** (*Sapiens + IA*).
- **Canal de Soporte Oficial:** Integración del botón de reporte directo a `antropoware@gmail.com` en *Sobre UPROTA* y *FAQ*.
- **Módulo de Donaciones (Binance Pay):** Pestaña *💛 Apoyar al Clan* con QR oficial (`qr_binance_donacion.png`), titular **Anigami Agadni**, Binance ID `35863102` y botón de 1-clic con feedback visual.
- **Protocolo Transmedia PG-A / PG-B (*Universo Proiectio*):** Micro-códigos dinámicos sembrados bajo el diorama según el nivel del refugio (PG-A-084 a PG-A-094) acoplables con la terminal *Deva*.
- **Protocolo de Iniciación para Difusión:** Creación de `SYSTEM_INSTRUCTIONS_AGENTE_PROPAGANDA_ENLACE.md` e incorporación soberana de **✨ ÉTER** (*Voz de la Frecuencia Exterior*).
- **Validación de Código:** 33 módulos ES6 100% operativos con 0 errores de sintaxis y caché PWA actualizada.

## [1.8.0-sinopsis-oficial-dossier-maestro] - 2026-09-09
### Añadido por Silas (El Cronista)
- **Documento Maestro: Sinopsis Oficial y Dossier de UPROTA (`UPROTA_Sinopsis_Oficial_y_Dossier_Maestro.md`):**
  - Compilación ejecutiva de la filosofía "UP" (U PROTA), premisa narrativa del Yermo, los 4 Pilares con la Torta Dorada de Equilibrio (21 Días), los 11 niveles de refugio evolutivo con ciclo Día/Noche dinámico, la Biblioteca de Sabiduría Clásica (+1 permanente), el *Cuaderno del Náufrago*, la progresión de transporte (Bolsa a Trailer de 85 kg), la mecánica de *Tabula Rasa* (70 veces 7), el motor de audio procedural a 0 KB de Hertz con Pomodoro, la cabina de Yermo Radio con Fifine AM8/SC3, la soberanía local-first con `IndexedDB` y el manifiesto ético del Clan Creador (1 Humano + 4 IAs).








## [1.0.0-reboot] - 2026-08-23
### Añadido
- **Estructura limpia:** Reorganización del repositorio en `/docs/` (diseño y técnico), `/assets/` (audio y sprites organizados por categorías) y `/js/` (separación Núcleo A / Mundo B).
- **Etiqueta histórica:** Se creó el tag `v0.1-beta-previa` para preservar el historial de la primera prueba.
- **Documentación de diseño actualizada:** 
  - `UPROTA-NUCLEO-DOCUMENTO-A-v1.md` (sistema de 4 pilares con puntos enteros absolutos, piso 1-1-1-8, Faros por Tiempo y Faros por Monto).
  - `UPROTA-MUNDO-DOCUMENTO-B-v1.md` (bioenergía a pedal/manivela, herramientas deplorables, peso de bolsa real).
  - `UPROTA_Objetos_Sabiduria_Diaria.md` (Don Chui, Biblia y tope de 3 activos).
  - `UPROTA_Convencion_Assets.md` (estándar `snake_case` para Aseprite).
