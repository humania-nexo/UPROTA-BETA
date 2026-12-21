# Ecos de Radio: partituras

Idea del Director (dic 2026): lo que la persona decide en el Yermo se oye días después en la
Radio 104.5, sin decir nunca que fue ella. Cada evento con decisión tiene un eco por opción;
la persona solo escucha el de la opción que tomó.

- Fuente en el código: `js/data/ecos_catalogo.js` (lista única) y `js/mundo/ecos_radio.js` (motor).
- Si el eco madura antes del día 180 (sin radio), espera y suena el día en que la radio despierta.
- Los ecos ya escuchados quedan en la pestaña Radio, sección «Ecos del Yermo».
- Cuando el Director grabe un eco, su audio va en el campo `grabacion` del catálogo.
- Algunas decisiones tienen además una **secuela**: alguien vuelve días después y trae algo, haya radio o no («si ayudas, esas personas pueden volver y ayudarte»).

## El Lutier en el patio (día 150)

| Opción | Suena a los | Eco | Además |
|---|---|---|---|
| A · Entregarlo a la patrulla | 20 días | Boletín: muere de neumonía en una celda un anciano con una gubia y unas partituras. | — |
| B · Pedirle trabajo a cambio | 30 días | Un maestro lutier abrió una escuela de música en Los Sauces. | — |
| C · Perdonarlo y regalarle la madera | 15 días | Rumores de una orquesta ensayando en las ruinas del teatro. | A los 55 días vuelve con cinco músicos, toca El Lago de los Cisnes y se queda (+1 ánimo cada 3 días). |

## El chatarreo disputado (nivel 2)

| Opción | Suena a los | Eco | Además |
|---|---|---|---|
| A · Ofrecerle agua y comida primero | 12 días | Un chatarrero reparte cobre a mitad de precio a quien le ofrece agua antes de regatear. | A los 25 días vuelve con 8 clavos y un rollo de alambre (+1 ánimo). |
| B · Discutir por la bobina | 12 días | Pleitos por chatarra en el cruce: los comerciantes piden trueque, no gritos. | — |

## El caminante hambriento (nivel 3)

| Opción | Suena a los | Eco | Además |
|---|---|---|---|
| A · Dejarle listo un caldo | 20 días | Un joven que cruzó descalzo ahora enseña a leer a los niños en Los Sauces. | A los 40 días te manda semillas con la caravana (+3 raciones, +2 ánimo). |
| B · Solo agua y sombra | 20 días | Un caminante cuenta que alguien le dio agua de su propia botella. | — |

## La lona rasgada (nivel 5, primera visita de los Verdes)

| Opción | Suena a los | Eco | Además |
|---|---|---|---|
| A · Dejar la luz encendida | 10 días | Siluetas que se detienen donde empieza la luz; nadie herido. «¿Y si no vienen por nosotros?» | — |
| B · Sin luz esa noche | 10 días | Tanques abiertos en varios refugios; solo falta agua. «¿Qué buscan realmente?» | — |

## Los rastreadores (nivel 6)

| Opción | Suena a los | Eco |
|---|---|---|
| A · En tu refugio no se caza a nadie | 14 días | Varios refugios se negaron a poner trampas; el canto se oye más tranquilo. |
| B · No decir nada | 14 días | Cepos cerrados con fibras verdes en los dientes. «¿Qué quieren atrapar?» |

## La Caravana de la Sal (nivel 7)

| Opción | Suena a los | Eco |
|---|---|---|
| A · Preparar 5 raciones de trueque | 10 días | En la quebrada hay un refugio con comida para cambiar. |
| B · No tener nada listo | — | Sin eco. |

## El bebedero (nivel 9)

| Opción | Suena a los | Eco | Además |
|---|---|---|---|
| A · Dejarles agua afuera de la cerca | 7 días | Un refugio dejó de ser atacado; de noche se oye una canción de cuna junto a la cerca. | Termina el asedio y queda guardado para los finales. |
| B · No dejarla | — | Sin eco: fuerzan el muro otra vez y el evento vuelve la semana siguiente. | — |

## El refugio del otro lado (nivel 10)

| Opción | Suena a los | Eco |
|---|---|---|
| A · Mandarles agua y semillas | 5 días | El refugio de la loma ya tiene cisterna y sembró tus semillas. |
| B · No alcanzar | 5 días | Salió adelante con lo que mandaron entre todos. |

## Visitas necesitadas (excedentes de comida, desde el nivel 3)

Llegan cuando en la despensa hay 14 raciones o más, cada 14 días como mucho, una tras otra.
Dar mucho (5 raciones) trae eco y secuela; dar poco (2), solo eco; decir que no, nada.

| Visita | A · Llenarles el morral | B · Algo para el camino | Secuela (solo A) |
|---|---|---|---|
| Una familia en el camino | 14 días: llegaron a Los Sauces con los niños bien comidos. | 14 días: unas raciones compartidas les alcanzaron justo. | 30 días: el papá vuelve con 8 L de agua. |
| Una anciana que va con su hija | 18 días: la señora del bastón llegó con su hija. | 18 días: comió poco, pero nunca caminó sola. | 35 días: la hija trae leña y chiles en vinagre. |
| Tres jornaleros sin trabajo | 12 días: llegaron fuertes a las huertas del sur. | 12 días: les dieron lo que había. | 28 días: vuelven con tablas y clavos y refuerzan la cerca. |
| Una maestra con libros | 16 días: abrió una escuelita en el molino. | 16 días: sigue de pueblo en pueblo. | 40 días: llega una carta de los niños. |

Textos completos en `js/data/visitas_necesitadas.js`.

## Próximos eventos con ecos

- Los eventos de los niveles 6 a 10, cuando se escriban.
