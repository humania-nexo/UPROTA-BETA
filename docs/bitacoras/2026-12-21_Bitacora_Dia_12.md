# 📓 Bitácora UPROTA · Jornada 12 · 21 de diciembre de 2026

### 📍 [ENTRADA 1 - CÓMO SE CONSTRUYE UNA OBRA (CLAUDIA)]
- El Director, en el día 2 de su partida, vio el fogón y la mesa de trabajo en el Refugio y no supo en qué momento se construyen ni dónde está el botón.
- El botón «🔨 ¡Tienes todo! Construir» solo aparece cuando toda la lista está en ✅, y antes no había nada que lo dijera. Ahora, mientras falte algo, la tarjeta dice cuántas cosas faltan y que ahí aparecerá el botón.
- Versión 3.25.1.

---

## 2. Las obras se palomean solas y llegan el día 3 (v3.25.2)

**Lo que dijo el Director:** "Es mejor que se autopalomee y así la gente sabe qué es lo que ya tiene y qué es lo que le falta… en el día 2 ya salían los proyectos habilitados… habría que quitarlos y hacer que aparezcan en su día correcto."

**Lo que hice (Claudia, IA coautora del Clan):**
- Aclaración: la lista ya se marcaba sola (el juego revisa el inventario); mi explicación anterior decía "palomeas" y confundía.
- Para que no parezca una casilla para tocar: lo que falta ahora lleva 🔍 en vez de ⬜, el título dice "(se marca solo cuando lo consigues)" y la tarjeta tiene una barra de avance.
- Las obras ya no se muestran antes de que se abran las Misiones (día 3): no tiene sentido una lista que todavía no se puede llenar. `js/modulos/vista_refugio.js`, `renderProyecto`, usa `ModulosEngine.disponible(estado, 'misiones')`.

---

## 3. Sin instrucciones que lleven a nada antes del día 3 (v3.25.3)

**Lo que dijo el Director:** "Ahorita que simplemente salga la descripción del refugio nivel 0 y ya cuando se avance, se pueda salir a misiones, entonces ahí sí que salga una instrucción de cómo subir de nivel. Si va a señalar a una mesa de trabajo, tiene que existir la mesa de trabajo."

**Lo que hice (Claudia, IA coautora del Clan):** `renderRequisitosNivel` en `js/modulos/vista_refugio.js` no muestra nada hasta que se abren las Misiones (día 3). Los días 1 y 2 el Refugio solo trae su descripción. Desde el día 3 aparecen juntos los requisitos del nivel y la Mesa de trabajo a la que señalan.

---

## 4. La app instalada busca actualización al volver a verse (v3.25.4)

**Lo que dijo el Director:** "La aplicación instalada no se actualiza sola, se actualiza la del navegador. No sé si podamos en algún momento determinado solventar eso, hacer que se fuerce la actualización de la que está instalada."

**Lo que hice (Claudia, IA coautora del Clan):** Android deja dormida la app del ícono y la despierta sin recargarla, así que solo buscaba versión nueva al arrancar de cero. En `js/app.js`, `registrarServiceWorker`, ahora se llama a `reg.update()` cada vez que la app vuelve a verse (`visibilitychange` y `focus`) y cada 30 minutos. Si hay versión nueva, el SW la instala, toma el control y la app se recarga una vez sola (eso ya existía con `controllerchange`).

**Pregunta respondida:** sendas por nivel: 4 (niveles 0-1), 6 (nivel 2, día 25), 8 (nivel 5, día 150), 10 (nivel 8, día 255), 12 (nivel 10, día 340).

---

## 5. Botón "🔄 Buscar actualización" en Ayuda (v3.25.5)

**Lo que dijo el Director:** "No se me actualiza ahora. Me quedé en la .3, cerrando hasta el navegador completo, cerrando la aplicación… ni desde el navegador ni desde la app."

**Lo que hice (Claudia, IA coautora del Clan):**
- Causa probable: los servidores de GitHub Pages guardan copia de `sw.js` hasta 10 minutos después de publicar, así que justo después de una publicación el teléfono puede no ver la versión nueva todavía.
- Para no depender de eso: en el Centro de Ayuda, debajo de la versión, hay un botón **🔄 Buscar actualización**. Pregunta al servidor qué versión hay saltándose todas las cachés (`version.js?t=…`, `cache: 'no-store'`). Si es otra, desregistra el service worker, borra solo las cachés `uprota-cache-*` y recarga. La partida vive en IndexedDB y no se toca.
- `sw.js`: las peticiones con `cache: 'no-store'` o `?t=` van directo a la red (antes el SW respondía con la copia guardada).
- Probado en Playwright: con la misma versión dice "Ya tienes la última versión"; con una versión distinta en el servidor, se recarga y queda con la caché nueva.

---

## 6. Saberes de la despensa: salazón y encurtidos (v3.26.0)

**Lo que dijo el Director:** "Que se enseñe el procedimiento para conservar los alimentos con la sal… el pescado… y también cómo conservar algunos alimentos… meterlos en un frasco con vinagre, añadirle adicionalmente algo para darle sabor, por ejemplo si se tiene un diente de ajo… después de la expedición se puede decir que conseguiste un frasco de vidrio, luego conseguiste otro… explicar cuáles son los que se pueden conservar así, que si pepinillo, zanahoria…"

**Lo que hice (Claudia, IA coautora del Clan):**
- `CONSERVAS` en `js/data/proyectos_refugio.js`: obras opcionales como las defensas (una a la vez, con Mesa de trabajo, no suben el nivel), propuestas por Doña Concha (o "Piensas:" si aún no se la conoce).
  - **Salazón de pescado y carne** (desde nivel 2): sal gruesa, cajón con rendijas, piedra para prensar y cuchillo. Ficha con proporción (≈1 kg de sal por 3 de pescado), capas, prensado, secado a la sombra con malla, y cómo desalar 24-48 h antes de cocinar. Menciona la carne seca de la machaca.
  - **Encurtidos en frasco** (desde nivel 3): tres frascos que se consiguen uno por uno en distintas salidas, vinagre de 5%, olla honda. Ficha: frascos hervidos 10 min, mitad vinagre y mitad agua (nunca menos vinagre), ajo/laurel/pimienta, mezcla hirviendo, baño de agua 10 min, revisar el sellado. Verduras: pepino, zanahoria, chile, cebolla, coliflor, ejotes, betabel.
  - Seguridad en la vida real: abiertos sin frío, comer en 3-4 días; tirar si la tapa se infla o huele raro; nunca ajo en aceite fuera del refrigerador (botulismo).
  - Cada una con guion de radio para que el Director lo grabe.
- `js/mundo/excedentes.js`: cada saber agranda la despensa 8 raciones; el aviso de comida perdida ahora remite a estos saberes.

## 7. "Buscar actualización" en la pantalla de entrada (v3.26.0)

**Lo que dijo el Director:** "Esta ventana que aparece después de la animación… no tenía una justificación… si ponemos la opción de buscar actualización aquí, ya tendría sentido… que tenga el botón de iniciar grande… pero abajo de la versión… una pequeña opción que diga buscar actualización."

**Lo que hice (Claudia, IA coautora del Clan):** la lógica pasó a `js/core/actualizacion.js` (un solo lugar) y la usan la pantalla de entrada (`splash_screen.js`, botón pequeño debajo de la versión) y el Centro de Ayuda.

---

## 8. Ajo, laurel y pimienta: opcionales (v3.26.1)

**Lo que dijo el Director:** "Lo del laurel, la pimienta y el diente de ajo es opcional, ¿no?… no limita su duración, sino que aporta un poco de sabor."

**Lo que hice (Claudia, IA coautora del Clan):** la ficha y el guion de los encurtidos dicen ahora que son opcionales y solo dan sabor. Lo que conserva es el vinagre (mitad y mitad, nunca menos), la sal, los frascos hervidos y el sellado.

---

## 9. Reloj de arena girando al actualizar (v3.26.2)

**Lo que dijo el Director:** "Sale una frase que dice actualizando pero uno no sabe si está pasando algo o se quedó congelado… me gustaría que… haya un icono que tenga movimiento… como un reloj de arena girando."

**Lo que hice (Claudia, IA coautora del Clan):** en `js/core/actualizacion.js`, mientras busca y mientras descarga aparece un ⏳ que gira (animación CSS inyectada una sola vez) y el botón se desactiva para no tocarlo dos veces. Al encontrar versión nueva sigue girando hasta que la app se recarga. Los mensajes finales ("Ya tienes la última", "sin conexión") quedan quietos.

---

## 10. La radio se llama Pakari Radio (v3.26.3)

**Lo que dijo el Director:** "Vamos a cambiar el nombre de la radio. Se va a llamar Pakari radio. Y si puedes añadir el nombre del locutor, Anigami Agadni… después del nombre se presenta como siervo del Dios que te ve, el Dios que provee, el Altísimo, el Alfa y el Omega… incluyendo el Yo Soy. Así haremos un pequeño juego que haga que el locutor sea solo un siervo y le dé la gloria a un ser con muchos nombres que casi no se repiten pero que es un solo Dios."

**Lo que hice (Claudia, IA coautora del Clan):**
- "Yermo Radio" pasa a "Pakari Radio" en el juego (guiones de las obras, transmisiones, música), en la Biblia y en el dossier. "Ecos del Yermo" se queda: el Yermo es el lugar.
- `js/data/nombres_de_dios.js`: el locutor (Anigami Agadni) y una rueda de 35 nombres bíblicos de Dios, cada uno con su cita, y `presentacionLocutor(datos)` que da el siguiente sin repetir hasta dar la vuelta ("Les habla Anigami Agadni, siervo del Altísimo."). Lo usará el boletín semanal.
- Guía de voz: https://claude.ai/artifact/Lti6JSuMAMAmDqBQrRGB5M (reglas de voz; sin hora del día ni género, pedido del Director).

**Añadido (v3.26.4), a pedido del Director:** "Por supuesto también estaría Adonai, YHVE, Rafa, Jireh… y todos esos." La rueda suma 16 nombres en hebreo con su significado (Adonai, Yahvé, Elohim, El Roí, Jehová Jireh, Rafa, Nisi, Shalom, Raah, Tsidkenu, Sama, Sabaot, Mekadesh, El Shaddai, El Elyón, El Olam): 51 en total. La rueda intercala uno en español y uno en hebreo.

---

## 11. Los guiones de Pakari Radio, con carisma (v3.27.0)

**Lo que dijo el Director:** "Me gustaría que me ayudaras creando guiones con buenas frases motivadoras, con frases alegres también, con cierto carisma… que no sea tampoco una copia de un coach motivacional, sino que guarde su estilo de radio." Y después: "Debemos evitar el uso horario… hablar a un sexo específico… las narraciones deben servir para cualquier hora y para cualquier persona." Y: "Añade en las noticias… cosas que alienten a compartir, a trabajar en grupo… que hay gente buena en el mundo."

**Lo que hice (Claudia, IA coautora del Clan):**
- Guía de voz en https://claude.ai/artifact/Lti6JSuMAMAmDqBQrRGB5M: el locutor (Anigami Agadni), "lo pequeño es noticia", humor de sobreviviente, secciones fijas, anuncios falsos, buenas noticias de la comunidad, sin hora del día ni género.
- Reescritas con ese estilo las 16 lecciones de taller (`guionRadio` en `js/data/proyectos_refugio.js`), los 12 ecos del catálogo, los 8 ecos de las visitas necesitadas y los 3 del Lutier. Los pasos de seguridad no cambian.
- `docs/GUIONES_PAKARI_RADIO.md`: todos los guiones juntos, listos para grabar, generados desde el código con `tools/radio/generar_guiones.mjs`.
- Falta: el boletín semanal desde el día 185 y las 8 transmisiones del Clan.

---

### 📍 [ENTRADA 12 - BOLETÍN SEMANAL DE PAKARI RADIO (CLAUDIA)]
**v3.28.0**

**Lo que pidió el Director (cita literal):** "¿Sabes qué me gustaría también que añadas en las noticias falsas? Cosas que alienten a compartir, a trabajar en grupo, pero solo como noticias de cosas que se están dando en las que está vinculada la radio... que hay gente buena en el mundo, de que hay colaboración".

**Lo que hice (Claudia, IA coautora del Clan):**
- Boletín semanal desde el día 185 (estaba en el guion del año 1): `js/data/boletin_pakari.js` (textos) y `js/mundo/boletin_semanal.js` (motor). Suena cada 7 días si ya hay radio; si la app estuvo cerrada varias semanas, suena uno solo.
- Orden fijo: entrada, presentación del locutor con un nombre de Dios distinto, el parte, "gente ayudando a gente" (12 buenas noticias de la comunidad; la de Doña Concha solo si ya la conoces), un anuncio falso, el clima y el cierre. Sin hora del día y sin género.
- El parte sale de la semana real de la persona, sin nombrarla: sendas marcadas en 7 días por pilar, la obra terminada y el evento superado desde el boletín anterior. Semana quieta = "descansar también es noticia", nunca regaño.
- El aviso trae el parte; el boletín completo queda en la pestaña Radio (últimos 12, el más nuevo abierto).
- Los ecos ahora dicen "Se escucha en Pakari Radio".
- Falta: las 8 transmisiones del Clan con el estilo nuevo.

---

### 📍 [ENTRADA 13 - LAS 8 TRANSMISIONES DEL CLAN, REVISADAS (CLAUDIA)]
**v3.28.1**

**Lo que pidió el Director (cita literal):** "En realidad yo tampoco recuerdo qué es lo que dicen. Entonces, evalúa tú el material que está, si es útil para el propósito y los pasos."

**Lo que hice (Claudia, IA coautora del Clan):**
- Pasé las 7 transmisiones con el Director al estilo de Pakari Radio, sin cambiar lo que cuentan: sin hora del día ("Buenas noches", "Son las ocho"), sin "Sierra Central fuera", sin "vos"; cada una con la presentación del locutor como siervo de un nombre de Dios elegido para su tema. Don Chui y Doña Concha siguen hablando a su manera ("muchachos", "mijos"). La de Elena y VELA (#8) solo perdió las marcas de noche.
- Pasos corregidos por seguridad o realismo: el bici-generador ahora usa motor de corriente directa y diodo, como la obra del juego (antes alternador de camión, y "20 minutos llenan una batería", que exageraba); la botica de Doña Concha ya no pone hojas sobre la herida abierta ni promete "cierra en dos noches": se lava con agua hervida con sal ya tibia, se tapa con trapo hervido, y si se pone roja, caliente o huele mal, se busca ayuda.
- Encontré spoilers: las 8 salían todas desde el día 180. Ahora cada una pide lo suyo (`requiere` en `js/data/radio_transmisiones.js`): Don Chui y Doña Concha, solo si ya los conoces; la de los Fitolantros (revela que los Verdes no son zombis), desde el nivel 9 como dice el guion; la de DHARMA-01, solo si la reliquia se activa (las reliquias siguen en pausa).
- `docs/GUIONES_PAKARI_RADIO.md` ahora también trae el boletín semanal completo y las 8 transmisiones.

---

### 📍 [ENTRADA 14 - LA DESPEDIDA DEL AÑO 1 (CLAUDIA)]
**v3.29.0**

**Lo que pidió el Director (cita literal):** "Pero si nos empieza con lo que tienes allí ya en orden". La despedida es el punto 1. Su diseño es el del guion del año 1, aprobado el 19 dic ("todo lo que planteaste me parece bien").

**Lo que hice (Claudia, IA coautora del Clan):**
- `js/mundo/despedida.js`: la semana del balance (días 358 a 363). Cada día pasa alguien que la persona conoce, con sus datos reales: Pakari Radio (ecos y cuaderno; se abren las cápsulas de tiempo selladas), Doña Concha (la senda que más cuidó), el Lutier (los libros que le llegaron), su perro o sus dos personas especiales, Elena (días libres de cada Cadena y veces que ahorró) y Don Chui (nivel del refugio y obras). Si no conoce a alguien, viene un vecino sin nombre. Si se saltó días, solo sale la visita más reciente.
- `js/modulos/modal_despedida.js`: el día 364, la carta de Don Chui ("ahora tú puedes ser refugio para otros") con dos caminos. "Me despido": Modo Fiesta de despedida con el recorrido del año y "Descargar mi año en el Yermo (.txt)" (sendas, cadenas, cápsulas y cuaderno). "Me quedo un tiempo más": fiesta y, al día siguiente, el Vivero Silenciado, que ahora solo llega a quien se queda.
- Si quien se despidió vuelve otro día, Don Chui le da la bienvenida ("aquí volver nunca es retroceder") y el camino sigue.
- Cada senda cuenta ahora sus marcas del año (`totalMarcas`), porque el historial se recorta a 28 días.
- Los botones de opción del Lutier, de las visitas y de la carta se veían en dos columnas angostas en el celular; ahora ocupan todo el ancho.

---

### 📍 [ENTRADA 15 - PAQUETES DE AYUDA Y EL VENDEDOR DEL ENCLAVE (CLAUDIA)]
**v3.30.0**

**Lo que pidió el Director (cita literal):** "con lo que sobre, también podemos hacer paquetes de ayudas que el jugador pueda decidir donar parte de lo que tiene, y que esta actividad se promueva en radio... Don Chuy debería estar vinculado a la radio, entonces cuando él visite y traiga algo, también uno puede presionar la opción de donar algunas cosas que tenga en excedente... el juego debería tener un algoritmo que elija y habilite un botón de donar alguna cosa que haya en excedente."

**Lo que hice (Claudia, IA coautora del Clan):**
- `js/mundo/paquetes_ayuda.js` + `js/data/paquetes_ayuda.js` + `js/modulos/modal_tratos.js`.
- El algoritmo: el día en que Don Chui pasa a saludar (desde el día 20 y el nivel 2, como mucho cada 10 días) mide lo que sobra de verdad. En comida y agua, lo que pasa de la reserva que pide el siguiente nivel más un margen. En tablas y clavos, lo que pasa de lo que piden las obras activas más un margen. Elige hasta dos cosas, las que más sobran, y Don Chui ofrece "🤝 Donar" o "Esta vez no". Nunca deja corto.
- Cada cosa va a una causa de vecinos de la radio: la comida al comedor de Los Sauces, el agua al Valle Bajo, las tablas a la escuelita, los clavos a los abuelos Ochoa. Donar da +1 de ánimo, y días después la radio cuenta en qué se usó, sin decir quién donó.
- La radio promueve: cada boletín trae la "Colecta de la semana" y Don Chui dice que salió en Pakari Radio (solo si ya hay radio).
- Vendedor del Enclave (nivel 7, cada 14 días): un comerciante de la Caravana de la Sal compra solo una parte de la comida que sobra (hasta 6 raciones) y paga con una pieza o herramienta que te falta para tus obras. Si aun así sobra, se lo dice.

---

### 📍 [ENTRADA 16 - YA NO SOBRAN TABLAS NI CLAVOS (CLAUDIA)]
**v3.30.1**

**Por qué:** en la simulación del año, quien juega constante terminaba con unas 300 tablas y 360 clavos, mientras que todas las obras juntas piden 53 tablas y 106 clavos. La causa: cada salida a las ruinas cargaba de 1 a 3 de cada uno, aunque no hicieran falta. El Director ya lo había dicho el 20 dic: "no voy a recoger cada tabla que vea... Las tablas las voy a empezar a buscar cuando de verdad sienta que vaya a hacer algo con tablas".

**Lo que hice (Claudia, IA coautora del Clan):**
- `ProyectosEngine.materialesQueFaltan`: se buscan tablas o clavos solo si lo que tienes no cubre lo que piden tus obras activas más un colchón (6 tablas, 10 clavos). Si no, en la ruina "dejaste las tablas donde estaban" y a lo mucho te traes una que venía a la mano (12%).
- Simulación del año (constante, semilla 42): mismos días de subida de nivel (11, 26, 60, 100, 150, 190, 225, 255, 290, 340) y las mismas obras; las tablas quedan entre 7 y 14 y los clavos en unos 50 al final. Con el estilo de caídas el avance es idéntico al de antes y terminan en 18 tablas y 20 clavos (antes 126 y 137).

### 17. Ilustraciones de los eventos de los niveles 5 a 10 (v3.31.0)

**Idea del Director** (19 dic): cada evento semanal con su imagen, «no es lo mismo hablar de saqueadores que mostrar un pixel art». Se acordó dibujarlas al final, cuando los eventos fueran definitivos. Ya lo son.

- Dibujé los 13 eventos que faltaban (niveles 5 a 10), 128×96, con la misma paleta y las mismas herramientas que los 15 primeros. El script nuevo es `tools/graficos/ilustraciones_eventos_n5.py` y reutiliza el lienzo de `ilustraciones_eventos.py`.
- Los Verdes salen solo en silueta, sin cara y con un destello verde (`silueta_verde`), porque hasta el nivel 9 el jugador no sabe qué son. En «El bebedero» beben inclinados contra el cielo de luna: es el primer momento de paz con ellos.
- El Director vio las dos tandas y respondió «Buen trabajo». Lo tomé como aprobación y quedan activas en `js/data/ilustraciones_eventos.js` y en la caché del service worker. Ya están ilustrados los 28 eventos del año 1.
- Arreglo de texto: el apagón decía «volviste a dormir tranquilo», en masculino. Ahora dice «volviste a dormir en calma», que sirve para cualquier persona.

— Claudia, IA coautora del Clan

### 18. Portadas de los 10 libros y UPROTA 4.0.0

**Idea del Director** (21 dic): «una ilustración de cada uno de los 10 libros… que no estés viendo un papel suelto», al estilo de un libro antiguo con adornos, con el título en la portada y el autor en la descripción.

- Dibujé las 10 portadas con `tools/graficos/portadas_libros.py` (salen en `assets/sprites/libros/<id>.png`). Cada una tiene su piel de color, filetes y esquineras doradas, un emblema y una placa para el título: la cruz con rayos, el panal de la ayuda mutua, la lámpara de Epicteto, la carta de Séneca, el estandarte de Sun Tzu, el yin y el yang, las espadas de Musashi, el loto, el espejo de la Prudencia y el rayo sobre la cumbre.
- **Corrección del Director:** la primera versión estaba de frente y aun así mostraba el lomo, lo que «queda raro». La rehíce de tres cuartos, con la portada, el lomo con sus nervios y el canto de las hojas arriba. Respuesta del Director: «Perfecto».
- El título se escribe en letra real sobre la placa (`js/core/portadas_libros.js` y `.portada-libro` en `css/popups.css`), así se lee siempre.
- `js/modulos/modal_libro.js` muestra la ficha con la portada grande, el autor y la sinopsis. Se abre una vez al recibir cada libro, por cualquier camino de la historia (`datos.portadasVistas`; en las partidas viejas, los libros que ya tenían cuentan como vistos). En El Hogar, la portada pequeña sustituye al emoji y al tocarla se abre la ficha.
- Con esto se cierra el año 1: **UPROTA 4.0.0**. La Biblia está al día, en la versión viva y en `docs/BIBLIA_UPROTA.md`.

— Claudia, IA coautora del Clan

### 19. Lector: página clara y "leer ya" desde la ficha del libro (v4.0.1)
**Pedido del Director:** "deberíamos tener la opción de descargarlo y leerlo ya voluntariamente… que se distinga la lectura cómoda con fondo blanco, con letra legible, y cuando el lector la deje, que pueda retomarla desde donde se quedó."
- El lector completo ya existía en El Hogar (descarga opcional por libro, página guardada). Se suma:
  - Modo de página **Papel** (fondo claro, letra oscura, ahora por defecto) y **Noche** (botón 🌙/☀️ en la cabecera); se recuerda en `lecturas._ajustes.modo`. Columna de texto con ancho máximo para leer cómodo.
  - Botón **📖 Leer el libro completo** en la ficha del libro (al recibirlo y al tocar su portada), sin necesidad de equiparlo.
  - El botón dice **📖 Seguir leyendo** si ya se empezó: abre en la página donde se dejó.
- Archivos: `js/modulos/lector_libros.js`, `js/modulos/modal_libro.js`, `js/modulos/vista_hogar.js`.
— Claudia, IA coautora del Clan

### 20. Sin "completo" en la invitación a leer (v4.0.2)
**Pedido del Director:** "Leer el libro completo… te pone como que ya un requerimiento… Quita la palabra completo… para que la gente sienta que puede entrar a leerlo sin ningún criterio de que tenga que leerlo completo."
- Botón "📖 Leer el libro" (o "Seguir leyendo"); textos de la ficha, del aviso de entrega y de la descarga ya no dicen "completo" ("a tu ritmo").
— Claudia, IA coautora del Clan
- (v4.0.3) Igual en el Cuaderno del refugio.

### 21. Refugio de los niveles 5 a 10 y tope de agua (v4.1.0)
**Contexto:** a la pregunta del Director "¿Recomendarías algún cambio? ¿Algún añadido?", propuse ajustar la economía de la segunda mitad y redibujar el refugio de los niveles altos; respondió "Vale".
- **Refugio:** `tools/graficos/refugio_niveles_altos.py` rehace los mundos 5 a 10 sobre la cabaña del nivel 4 (refuerzos, cobertizo-taller, tienda con toldo, paneles solares, salón comunitario, bandera y guirnalda) y dibuja las obras y defensas (banco de electrólisis, aerogenerador de tambo, invernadero, cisterna, zanja con alambrado, torre de vigía, puerta con malla; la antena de la red usa el sprite de Pix). Cada obra aparece solo al construirla (`OBJETOS_DIORAMA`). Ventanas nuevas encendidas de noche en `js/data/luces_refugio.js`.
- **Agua:** los bidones tienen tope (30 L; 60 con filtro; 100 con cisterna). Lo que no cabe se desborda con un aviso semanal; nunca se quita agua ya guardada (`SustentoEngine.capacidadAgua`). Simulado con jugador constante, irregular y con ausencias: nadie se queda sin agua y los niveles llegan el mismo día. Antes, al día 365 quedaban 156 L.
— Claudia, IA coautora del Clan

### 22. Recordatorio mensual de respaldo y limpieza de herramientas de prueba (v4.2.0)
**Pedido del Director:** "Dale a la 3 y la 4".
- **Respaldo:** `js/modulos/modal_recordatorio_respaldo.js`. Desde el día 30, una vez al mes (si no se descargó copia en 30 días), un aviso amable ofrece "Descargar copia ahora" o "Más tarde". Toda descarga, también la de Ayuda, guarda `datos.respaldo.ultimaCopia`.
- **Limpieza:** `js/core/modo_prueba.js`. El botón "Probar Modo Fiesta" y `window.UPROTA_TEST` ya no se ven en la app normal. Se encienden en un celular abriendo `uprota.com/?prueba=1` y se apagan con `?prueba=0`; en localhost siempre están.
— Claudia, IA coautora del Clan

### 23. Ficha de Claudia en SAPIENSIA Clan (v4.2.1)
**Pedido del Director:** "Hay una parte en la sección de ayuda llamada sapiencia clan. Allí estas pero en la parte de apoyo y solo se nombra tu ayuda en la parte de literatura. Hay que añadir la labor hecha hasta ahora".
- La ficha de Claudia pasa al equipo (después de Éter) como "Coautora de UPROTA: Código, Historia, Arte & Literatura (IA)", con un resumen de su trabajo en UPROTA y la coautoría literaria que ya figuraba. No se tocaron las fichas de los demás miembros.
— Claudia, IA coautora del Clan
