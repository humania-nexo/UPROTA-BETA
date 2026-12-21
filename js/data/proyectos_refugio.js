/**
 * Proyectos del Refugio (Modo historia, fase 1)
 * Plan aprobado por el Director: https://claude.ai/artifact/NyU2a9idsZSjb6VFZuuhWH
 *
 * Cada nivel del refugio se sube con recursos + un proyecto de tecnología real.
 * Un proyecto pide PIEZAS (se gastan al construir) y HERRAMIENTAS (se quedan para siempre).
 * Las piezas y herramientas se buscan con intención en las misiones de siempre.
 * Cada proyecto trae su ficha de construcción (texto legible) y un guion para la Radio.
 */

/**
 * Lugares de búsqueda, uno por tipo de salida (decisión del Director, 19 dic 2026):
 * ruinas = materiales (lo que se puede rescatar), despensas = comida,
 * bosque = madera natural (leña y troncos), riachuelo = agua.
 * Las claves 'casas' y 'quebrada' se conservan para no romper partidas guardadas.
 */
export const LUGARES = {
  casas: { nombre: 'Ruinas del Sector Norte', misionTipo: 'tipo_a' },
  despensas: { nombre: 'Huertos y despensas abandonadas', misionTipo: 'tipo_comida' },
  quebrada: { nombre: 'Bosquecito tras el cerro', misionTipo: 'tipo_b_madera' },
  riachuelo: { nombre: 'Riachuelo', misionTipo: 'tipo_b_agua' }
};

export const LUGAR_POR_MISION = {
  tipo_a: 'casas',
  tipo_comida: 'despensas',
  tipo_b_madera: 'quebrada',
  tipo_b_agua: 'riachuelo'
};

/** Materiales comunes: se cuentan en el inventario del Taller, no en la barra de arriba. */
export const MATERIALES = {
  tablas: { nombre: 'Tablas', img: 'assets/sprites/recursos/recurso_tablas.png', donde: 'en ruinas', desc: 'Madera procesada y plana, rescatada de tarimas, puertas y muebles. En el Yermo no hay cómo cepillar un tronco.' },
  clavos: { nombre: 'Clavos y tornillos', img: 'assets/sprites/recursos/recurso_clavos.png', donde: 'en ruinas', desc: 'Sacados de tablas viejas y cajones. Se enderezan a martillazos.' },
  lena: { nombre: 'Leña y troncos', img: 'assets/sprites/emojis/naturaleza/emoji_madera_tronco.png', donde: 'en el bosque', desc: 'Madera natural del bosque: para el fuego, cercos, paredes rústicas y mangos.' }
};

/** Herramientas: no se gastan; se quedan en el inventario para todas las recetas. */
export const HERRAMIENTAS = {
  her_cuchillo: { img: 'assets/sprites/emojis/objetos/emoji_cuchillo.png', nombre: 'Cuchillo de cocina mellado', icono: '🔪', lugares: ['casas'], desc: 'Venía en tu bolsa desde el Punto Cero. Corta cuerda, tela y astillas.' },
  her_martillo: { img: 'assets/sprites/emojis/habitos/emoji_martillo.png', nombre: 'Martillo con mango amarrado', icono: '🔨', lugares: ['casas'], desc: 'Oxidado, pero con el mango apretado con alambre clava bien.' },
  her_alicate: { img: 'assets/sprites/emojis/objetos/emoji_alicate.png', nombre: 'Alicate', icono: '🗜️', lugares: ['casas'], desc: 'Dobla y corta alambre. Se aflojó con un poco de grasa.' },
  her_destornillador: { img: 'assets/sprites/emojis/objetos/emoji_destornillador.png', nombre: 'Destornillador de pala', icono: '🪛', lugares: ['casas'], desc: 'Gastado en la punta, pero aún saca tornillos y hace palanca.' },
  her_hacha: { img: 'assets/sprites/emojis/habitos/emoji_hacha.png', nombre: 'Hacha de mango corto', icono: '🪓', lugares: ['casas'], desc: 'Con ella el bosque ya no da solo ramas: da troncos.' },
  her_serrucho: { img: 'assets/sprites/emojis/habitos/emoji_serrucho.png', nombre: 'Serrucho', icono: '🪚', lugares: ['quebrada', 'casas'], desc: 'Tenía los dientes trabados; con la lima volvió a cortar madera.' },
  her_segueta: { img: 'assets/sprites/emojis/objetos/emoji_segueta.png', nombre: 'Segueta', icono: '🪚', lugares: ['casas'], desc: 'Arco con hoja fina de dientes chicos: corta metal, tubo y plástico.' },
  her_pala: { img: 'assets/sprites/emojis/objetos/emoji_pala_construccion.png', nombre: 'Pala de punta', icono: '⛏️', lugares: ['casas', 'despensas'], desc: 'Para zanjas, hoyos y mover tierra. Con mango nuevo de rama de mezquite.' },
  her_cautin: { img: 'assets/sprites/emojis/objetos/emoji_soldadora.png', nombre: 'Cautín y estaño', icono: '🔥', lugares: ['casas'], desc: 'Un cautín de 12 V que se calienta con la batería. Une cables para que no se suelten.' },
  her_llave_inglesa: { img: 'assets/sprites/emojis/objetos/emoji_llave_inglesa.png', nombre: 'Llave inglesa', icono: '🔧', lugares: ['casas'], desc: 'Ajusta tuercas de cualquier tamaño: ejes, soportes y bornes de batería.' }
};

/** Piezas: se gastan al construir el proyecto. */
export const PIEZAS = {
  // Fogón de piedra
  pie_piedras_secas: { img: 'assets/sprites/emojis/objetos/emoji_piedras.png', nombre: 'Piedras secas de ladera', lugares: ['quebrada'], desc: 'De la ladera, no del agua: las piedras mojadas pueden reventar con el fuego.' },
  pie_yesca: { img: 'assets/sprites/items/item_yesca_natural.png', nombre: 'Yesca seca (paja, corteza y aserrín)', lugares: ['quebrada'], desc: 'Lo que prende con una chispa.' },
  pie_ferrocerio: { img: 'assets/sprites/emojis/objetos/emoji_ferrocerio.png', nombre: 'Barra de ferrocerio', lugares: ['casas'], desc: 'Una barra que da chispas al rasparla, aunque esté mojada.' },
  // Alacena colgante y letrina seca
  pie_alambre: { img: 'assets/sprites/emojis/objetos/emoji_alambre_rollo.png', nombre: 'Alambre recocido (varios metros)', lugares: ['casas'], desc: 'Para colgar la alacena del techo.' },
  pie_caja_madera: { img: 'assets/sprites/emojis/objetos/emoji_caja_madera.png', nombre: 'Caja de madera con tapa', lugares: ['casas'], desc: 'Un cajón de fruta o de herramientas, sin agujeros.' },
  pie_latas_guarda: { img: 'assets/sprites/emojis/naturaleza/emoji_lata_conserva.png', nombre: 'Dos latas grandes vacías', lugares: ['casas', 'despensas'], desc: 'Se ensartan en el alambre como "sombrero" para que los ratones no bajen.' },
  pie_cubeta_tapa: { img: 'assets/sprites/emojis/habitos/emoji_cubeta.png', nombre: 'Cubeta con tapa', lugares: ['casas'], desc: 'Para la letrina seca.' },
  // Filtro de agua y captación de lluvia
  pie_garrafones: { img: 'assets/sprites/emojis/objetos/emoji_garrafon.png', nombre: 'Dos garrafones de plástico', lugares: ['casas'], desc: 'Uno para el filtro y otro para el agua filtrada.' },
  pie_arena_grava: { img: 'assets/sprites/emojis/objetos/emoji_arena_grava.png', nombre: 'Arena fina, arena gruesa y grava', lugares: ['riachuelo'], desc: 'Se lavan bien antes de usarlas.' },
  pie_carbon: { img: 'assets/sprites/emojis/objetos/emoji_carbon.png', nombre: 'Carbón vegetal', lugares: ['quebrada'], desc: 'Del corral viejo que se quemó. Se muele en trozos chicos.' },
  pie_tela: { img: 'assets/sprites/emojis/objetos/emoji_tela.png', nombre: 'Tela de algodón limpia', lugares: ['casas'], desc: 'Una playera vieja sirve.' },
  pie_canaleta: { img: 'assets/sprites/emojis/objetos/emoji_canaleta.png', nombre: 'Canaleta de lámina', lugares: ['casas'], desc: 'Para juntar el agua de lluvia del techo.' },
  // Horno solar de caja
  pie_cajas: { img: 'assets/sprites/emojis/objetos/emoji_carton.png', nombre: 'Dos cajas de cartón, una más chica', lugares: ['casas'], desc: 'Que entre una dentro de la otra con un hueco de 5 a 10 cm.' },
  pie_vidrio: { img: 'assets/sprites/emojis/objetos/emoji_ventana_vidrio.png', nombre: 'Vidrio de ventana', lugares: ['casas'], desc: 'Del tamaño de la boca de la caja chica.' },
  pie_aluminio: { img: 'assets/sprites/emojis/objetos/emoji_aluminio.png', nombre: 'Papel aluminio o lámina brillante', lugares: ['casas'], desc: 'Para el reflector y las paredes de adentro.' },
  pie_pintura_negra: { img: 'assets/sprites/emojis/objetos/emoji_pintura_negra.png', nombre: 'Pintura negra mate', lugares: ['casas'], desc: 'O carbón molido con engrudo.' },
  pie_olla_oscura: { img: 'assets/sprites/emojis/objetos/emoji_olla_hervir.png', nombre: 'Olla oscura con tapa', lugares: ['casas'], desc: 'Delgada mejor que gruesa.' },
  // Bici-generador (nivel 5)
  pie_bici_vieja: { img: 'assets/sprites/emojis/habitos/emoji_bicicleta.png', nombre: 'Bicicleta vieja (aunque no ruede)', lugares: ['casas'], desc: 'Con cuadro, pedales, cadena y rueda trasera. No importa si le falta la delantera.' },
  pie_motor_dc: { img: 'assets/sprites/emojis/objetos/emoji_motor_dc.png', nombre: 'Motor de corriente directa', lugares: ['casas'], desc: 'De una caminadora vieja, un limpiaparabrisas o una impresora grande. Girado a mano, da electricidad.' },
  pie_cable_cobre: { img: 'assets/sprites/emojis/objetos/emoji_cable_empalme.png', nombre: 'Cable de cobre grueso', lugares: ['casas'], desc: 'Del cobre que sobra de bobinas y aparatos (como el del chatarrero). Para unir motor, diodo y batería.' },
  pie_diodo: { img: 'assets/sprites/emojis/objetos/emoji_diodo.png', nombre: 'Diodo rectificador', lugares: ['casas'], desc: 'Una pieza chica de un cargador o un radio viejo. Deja pasar la corriente en un solo sentido.' },
  pie_bateria_auto: { img: 'assets/sprites/emojis/objetos/emoji_bateria_auto.png', nombre: 'Batería de auto de 12 V', lugares: ['casas'], desc: 'De un coche abandonado. Aunque esté baja, si no está rota se puede volver a cargar.' },
  pie_foco_led: { img: 'assets/sprites/emojis/objetos/emoji_foco_led.png', nombre: 'Foco LED de 12 V', lugares: ['casas'], desc: 'De una camioneta o una lámpara de campamento. Gasta muy poco.' },
  // Banco de taller y electrólisis (nivel 6)
  pie_cargador_bateria: { img: 'assets/sprites/emojis/objetos/emoji_cargador.png', nombre: 'Cargador de batería de 12 V', lugares: ['casas'], desc: 'De un taller mecánico o una cochera. Da la corriente para la electrólisis.' },
  pie_sosa_lavar: { img: 'assets/sprites/emojis/objetos/emoji_sosa.png', nombre: 'Sosa de lavar (carbonato de sodio)', lugares: ['casas', 'despensas'], desc: 'Polvo blanco para lavar ropa. Disuelto en agua conduce la corriente.' },
  pie_chatarra_hierro: { img: 'assets/sprites/emojis/objetos/emoji_varilla.png', nombre: 'Chatarra de hierro (varillas viejas)', lugares: ['casas'], desc: 'Hierro común que se sacrifica: el óxido se va hacia él.' },
  pie_tornillo_banco: { img: 'assets/sprites/emojis/objetos/emoji_tornillo_banco.png', nombre: 'Tornillo de banco', lugares: ['casas'], desc: 'La prensa que sujeta las piezas mientras trabajas. Pesada, pero vale la pena.' },
  pie_tina_plastica: { img: 'assets/sprites/emojis/habitos/emoji_cubeta.png', nombre: 'Tina o cubeta de plástico grande', lugares: ['casas'], desc: 'De plástico, nunca de metal: es el baño de la electrólisis.' },
  // Aerogenerador de tambo (nivel 7)
  pie_tambo: { img: 'assets/sprites/emojis/objetos/emoji_tambo.png', nombre: 'Tambo de 200 litros', lugares: ['casas'], desc: 'De una gasolinera o una bodega. Bien lavado, cortado a lo largo da las dos aspas.' },
  pie_varilla_eje: { img: 'assets/sprites/emojis/objetos/emoji_varilla.png', nombre: 'Varilla larga para el eje', lugares: ['casas'], desc: 'Recta y gruesa, del largo del tambo y un poco más.' },
  pie_rodamientos: { img: 'assets/sprites/emojis/objetos/emoji_rodamiento.png', nombre: 'Dos rodamientos', lugares: ['casas'], desc: 'De una lavadora, un ventilador o la rueda de un carrito. Que giren sin trabarse.' },
  pie_motor_aero: { img: 'assets/sprites/emojis/objetos/emoji_motor_dc.png', nombre: 'Segundo motor de corriente directa', lugares: ['casas'], desc: 'Otro motor como el del bici-generador, para que el viento cargue la batería.' },
  pie_diodo_aero: { img: 'assets/sprites/emojis/objetos/emoji_diodo.png', nombre: 'Otro diodo rectificador', lugares: ['casas'], desc: 'Para que la batería no se descargue cuando no hay viento.' },
  // Invernadero, riego por goteo y deshidratador (nivel 8)
  pie_tubos_pvc: { img: 'assets/sprites/emojis/objetos/emoji_tubo_pvc.png', nombre: 'Tubos de PVC largos', lugares: ['casas'], desc: 'Doblados en arco, son las costillas del invernadero.' },
  pie_plastico_grueso: { img: 'assets/sprites/emojis/objetos/emoji_plastico.png', nombre: 'Plástico grueso transparente', lugares: ['casas', 'despensas'], desc: 'De invernadero viejo o de una obra. Mientras más grueso, más dura.' },
  pie_manguera: { img: 'assets/sprites/emojis/objetos/emoji_manguera.png', nombre: 'Manguera vieja', lugares: ['casas'], desc: 'Con agujeritos de clavo caliente se vuelve riego por goteo.' },
  pie_malla_sombra: { img: 'assets/sprites/emojis/objetos/emoji_malla_sombra.png', nombre: 'Malla sombra', lugares: ['despensas'], desc: 'Para las horas de más sol y para las charolas del deshidratador.' },
  pie_semillas: { img: 'assets/sprites/emojis/objetos/emoji_semillas.png', nombre: 'Sobres de semillas', lugares: ['despensas'], desc: 'Jitomate, chile, calabaza, frijol. Se guardan en frasco seco.' },
  // Cisterna y biofiltro de aguas grises (nivel 9)
  pie_tinaco: { img: 'assets/sprites/emojis/objetos/emoji_tinaco.png', nombre: 'Tinaco o bidones grandes con tapa', lugares: ['casas'], desc: 'Para guardar agua de lluvia meses, a la sombra y tapada.' },
  pie_grava_lavada: { img: 'assets/sprites/emojis/objetos/emoji_arena_grava.png', nombre: 'Grava lavada (varios costales)', lugares: ['riachuelo'], desc: 'El lecho del biofiltro. Piedras del tamaño de una nuez.' },
  pie_plantas_pantano: { img: 'assets/sprites/emojis/naturaleza/emoji_hoja_verde.png', nombre: 'Plantas de pantano (tule, carrizo)', lugares: ['riachuelo'], desc: 'Sus raíces y las bacterias que viven en ellas limpian el agua.' },
  pie_tubo_desague: { img: 'assets/sprites/emojis/objetos/emoji_tubo_pvc.png', nombre: 'Tubo de desagüe', lugares: ['casas'], desc: 'Lleva el agua del lavadero al biofiltro.' },
  pie_lona_fondo: { img: 'assets/sprites/emojis/objetos/emoji_lona.png', nombre: 'Lona impermeable para el fondo', lugares: ['casas'], desc: 'Para que el agua del biofiltro no se pierda en la tierra.' },
  // Red de refugios por radio (nivel 10)
  pie_antena: { img: 'assets/sprites/emojis/objetos/emoji_antena.png', nombre: 'Antena (de tele o de radio)', lugares: ['casas'], desc: 'Del techo de una casa. Se arma como antena de dipolo.' },
  pie_cable_coaxial: { img: 'assets/sprites/emojis/objetos/emoji_cable_coaxial.png', nombre: 'Cable coaxial', lugares: ['casas'], desc: 'El cable redondo de la tele. Lleva la señal sin que se pierda.' },
  pie_radio_banda: { img: 'assets/sprites/emojis/objetos/emoji_radio_portatil.png', nombre: 'Radio de banda civil', lugares: ['casas'], desc: 'De un tráiler o una camioneta de reparto. Para hablar, no solo escuchar.' },
  pie_semillas_red: { img: 'assets/sprites/emojis/objetos/emoji_semillas.png', nombre: 'Semillas para repartir', lugares: ['despensas'], desc: 'Las mejores de tu huerto, guardadas para otros refugios.' },
  // Defensas sin armas (niveles 6 a 8)
  pie_alambre_cerca: { img: 'assets/sprites/emojis/objetos/emoji_alambre_rollo.png', nombre: 'Alambre liso para cerca (un rollo)', lugares: ['casas'], desc: 'De un rancho abandonado. Liso, sin púas: marca el límite sin lastimar.' },
  // Conservas (idea del Director, 21 dic): saber guardar la comida sin refrigerador
  pie_sal_gruesa: { img: 'assets/sprites/emojis/naturaleza/emoji_sal_salero.png', nombre: 'Costal de sal gruesa (unos 3 kg)', lugares: ['despensas'], desc: 'Sal de grano, sin yodo. Es la que sirve para salar: la fina se apelmaza.' },
  pie_cajon_salazon: { img: 'assets/sprites/emojis/objetos/emoji_caja_madera.png', nombre: 'Cajón de madera con rendijas', lugares: ['casas'], desc: 'Un cajón de fruta: por las rendijas escurre la salmuera que suelta el pescado.' },
  pie_piedra_prensa: { img: 'assets/sprites/emojis/objetos/emoji_piedras.png', nombre: 'Piedra lisa y pesada', lugares: ['riachuelo'], desc: 'Del fondo del riachuelo, bien lavada. Prensa el pescado mientras se sala.' },
  pie_frasco_1: { img: 'assets/sprites/emojis/emociones/emoji_frasco_posion.png', nombre: 'Frasco de vidrio con tapa (1 de 3)', lugares: ['casas', 'despensas'], desc: 'De boca ancha, sin despostilladuras y con su tapa de rosca.' },
  pie_frasco_2: { img: 'assets/sprites/emojis/emociones/emoji_frasco_posion.png', nombre: 'Frasco de vidrio con tapa (2 de 3)', lugares: ['casas', 'despensas'], desc: 'Otro igual. Revisa que la tapa cierre sin hueco.' },
  pie_frasco_3: { img: 'assets/sprites/emojis/emociones/emoji_frasco_posion.png', nombre: 'Frasco de vidrio con tapa (3 de 3)', lugares: ['casas', 'despensas'], desc: 'El tercero. Con tres ya tienes una tanda de encurtidos.' },
  pie_vinagre: { img: 'assets/sprites/emojis/emociones/emoji_frasco_posion.png', nombre: 'Garrafa de vinagre blanco', lugares: ['despensas'], desc: 'Que diga 5% de acidez en la etiqueta. El vinagre es el que conserva.' },
  pie_olla_honda: { img: 'assets/sprites/emojis/objetos/emoji_olla_hervir.png', nombre: 'Olla honda con tapa', lugares: ['casas'], desc: 'Que quepan los frascos parados y los cubra el agua al hervir.' },
  pie_latas_cerca: { img: 'assets/sprites/emojis/objetos/emoji_latas_alarma.png', nombre: 'Latas con piedritas', lugares: ['casas', 'despensas'], desc: 'Colgadas del alambre, suenan si alguien lo mueve.' },
  pie_focos_perimetro: { img: 'assets/sprites/emojis/objetos/emoji_foco_led.png', nombre: 'Focos LED de 12 V para el perímetro', lugares: ['casas'], desc: 'De camionetas y lámparas de campamento. Gastan poco.' },
  pie_cable_perimetro: { img: 'assets/sprites/emojis/objetos/emoji_cable_empalme.png', nombre: 'Cable largo para los focos', lugares: ['casas'], desc: 'Del tendido de una bodega. Que llegue a las cuatro esquinas.' },
  pie_puerta_vieja: { img: 'assets/sprites/emojis/objetos/emoji_puerta_madera.png', nombre: 'Puerta de madera maciza', lugares: ['casas'], desc: 'De una casa vieja del sector norte. Pesada y entera.' },
  pie_malla_gallinero: { img: 'assets/sprites/emojis/objetos/emoji_alambre_rollo.png', nombre: 'Malla de gallinero', lugares: ['casas', 'despensas'], desc: 'Para forrar el invernadero por dentro del plástico.' },
  pie_bisagras: { img: 'assets/sprites/emojis/objetos/emoji_tornillo_tuerca.png', nombre: 'Bisagras y pasador', lugares: ['casas'], desc: 'Sacadas de un ropero. Con un pasador que cierre por dentro.' }
};

/**
 * La Mesa de trabajo: la primera obra del taller. No sube de nivel por sí sola,
 * pero los proyectos desde la alacena la necesitan. Más adelante se podrá mejorar (mesa de metal).
 */
export const MESA_TRABAJO = {
  id: 'proy_mesa_trabajo',
  nombre: 'Mesa de trabajo de madera',
  icono: '🪚',
  proponeNpc: 'Don Chui',
  propuesta: 'Nadie construye bien de rodillas en la tierra. Primero una mesa firme; con ella salen muchas cosas.',
  beneficio: 'Una superficie firme para medir, cortar y armar. Las obras más grandes la necesitan.',
  recursos: { tablas: 6, clavos: 12 },
  piezas: [],
  herramientas: ['her_martillo', 'her_serrucho'],
  ficha: {
    queEs: 'Una mesa baja y pesada de tablas, a la altura de tu cadera, donde se trabaja de pie. Es la base de todo taller.',
    comoFunciona: 'Una mesa de trabajo tiene que ser firme: si se mueve cuando martillas, el golpe se pierde y los cortes salen chuecos. Por eso lleva patas gruesas, travesaños que forman triángulos (el triángulo es la forma que no se deforma) y una cubierta de tablas bien clavadas.',
    materiales: ['6 tablas: 2 para la cubierta, 4 para patas y travesaños', '12 clavos', 'Martillo y serrucho'],
    pasos: [
      'Mide la altura de tu cadera: esa será la altura de la mesa.',
      'Corta 4 patas iguales con el serrucho. Mide dos veces y corta una.',
      'Clava dos patas a un travesaño de cada lado, formando dos marcos.',
      'Une los dos marcos con la cubierta de tablas, clavando desde arriba.',
      'Clava un travesaño en diagonal entre dos patas para formar un triángulo: así la mesa ya no se tambalea.',
      'Prueba empujándola de lado. Si se mueve, agrega otra diagonal.'
    ],
    vidaReal: [
      'Revisa que no queden puntas de clavo saliendo: se doblan con el martillo hacia la madera.',
      'Lija o raspa las astillas de la cubierta antes de usarla.',
      'Al cortar, sostén la tabla firme y aleja los dedos de la línea del serrucho.'
    ],
    guionRadio: '[cortina] Aquí Pakari Radio, 104.5. Hoy, una pregunta de concurso: ¿cuál es la herramienta más importante de un taller? [pausa] ¿El martillo? No. ¿El serrucho? Tampoco. Es la mesa. Sin mesa, todo se hace de rodillas y todo sale chueco. Va la receta: a la altura de tu cadera, patas gruesas, y entre las patas una tabla en diagonal. ¿Por qué? Porque el triángulo es la única forma que no se dobla. Empújala de lado. Si baila, otra diagonal. Mide dos veces y corta una, y los clavos que asomen, dóblalos hacia la madera, que las manos no se compran en ninguna ruina. Una mesa firme. Así empieza todo lo demás.'
  }
};

/**
 * Proyectos por nivel de destino: PROYECTOS_POR_NIVEL[n] se construye estando en el nivel n-1
 * y es lo que permite subir al nivel n.
 */
export const PROYECTOS_POR_NIVEL = {
  1: {
    id: 'proy_fogon',
    nombre: 'Fogón de piedra protegido del viento',
    icono: '🔥',
    proponeNpc: 'Don Chui',
    propuesta: 'Muchacho, sin fuego no hay agua hervida ni comida caliente. Arma un fogón que el viento no apague.',
    beneficio: 'Fuego seguro para hervir agua y cocinar. Una olla de frijol rinde dos días: comes la mitad de raciones.',
    recursos: { lena: 4 }, // madera natural del bosque (decisión del Director, 19 dic 2026)
    piezas: ['pie_piedras_secas', 'pie_yesca', 'pie_ferrocerio'],
    herramientas: ['her_cuchillo'],
    ficha: {
      queEs: 'Un círculo de piedras con una pared más alta del lado de donde sopla el viento. Protege la lumbre, guarda el calor y evita que el fuego se escape.',
      comoFunciona: 'El fuego necesita tres cosas: calor, combustible y aire. Las piedras protegen la flama del viento fuerte, pero dejan pasar el aire que necesita. La yesca prende con una chispa, las astillas prenden con la yesca y la leña con las astillas: el fuego se construye de lo más delgado a lo más grueso.',
      materiales: ['Piedras secas de ladera (nunca de río o de charco)', 'Yesca: paja seca, corteza deshebrada o aserrín', 'Astillas del grosor de un lápiz y leña del grosor de una muñeca', 'Una barra de ferrocerio y el lomo del cuchillo'],
      pasos: [
        'Escoge un lugar plano, lejos de pasto seco y de la lona del techo. Limpia un círculo de unos 3 metros.',
        'Acomoda las piedras en círculo, más altas del lado de donde viene el viento.',
        'En el centro pon un puño de yesca y, encima, las astillas en forma de tienda de campaña.',
        'Raspa el ferrocerio con el lomo del cuchillo, firme y hacia la yesca, hasta que prenda.',
        'Sopla suave desde abajo y agrega leña poco a poco, de la delgada a la gruesa.'
      ],
      vidaReal: [
        'Las piedras de río o mojadas pueden reventar al calentarse y lanzar pedazos. Usa piedras secas.',
        'Ten siempre a la mano agua o tierra para apagar.',
        'Para apagar: echa agua, revuelve las brasas y vuelve a echar agua hasta que todo esté frío al tacto.',
        'Nunca prendas fuego dentro de un cuarto cerrado: el humo puede intoxicar.'
      ],
      guionRadio: '[cortina] Pakari Radio, 104.5. Hoy hablamos del mejor amigo y del peor enemigo de cualquier refugio: el fuego. [pausa] Primero, las piedras: secas, nunca de río, que con el calor revientan como palomitas, pero de las que duelen. Haz un círculo y levanta más la pared del lado del viento. En medio, un puño de yesca; encima, astillas en forma de tiendita. Raspa el ferrocerio con ganas y, cuando prenda, sopla bajito, como quien le cuenta un secreto. De lo delgado a lo grueso, sin prisa. Y al terminar: agua, revolver y más agua, hasta que la ceniza esté fría en tu mano. El fuego que se cuida, cuida.'
    }
  },
  2: {
    id: 'proy_alacena_letrina',
    nombre: 'Alacena colgante y letrina seca',
    icono: '🪝',
    proponeNpc: 'Don Chui',
    propuesta: 'Lo que pasó con los ratones no vuelve a pasar. Cuelga la comida del techo y, de paso, hagamos una letrina como Dios manda.',
    beneficio: 'La comida queda a salvo de los ratones y el refugio, limpio.',
    recursos: { tablas: 3, clavos: 10 },
    requiereMesa: true,
    piezas: ['pie_alambre', 'pie_caja_madera', 'pie_latas_guarda', 'pie_cubeta_tapa'],
    herramientas: ['her_martillo', 'her_alicate'],
    ficha: {
      queEs: 'Una caja con tapa colgada del techo con alambre, para que los roedores no lleguen a la comida, y una letrina seca con cubeta, ceniza y tapa.',
      comoFunciona: 'Los ratones trepan por paredes y cuerdas, pero no pueden pasar una lata lisa puesta boca abajo en el alambre: resbalan y caen. En la letrina seca, la ceniza o la tierra que se echa después de cada uso seca los desechos, quita el olor y aleja a las moscas.',
      materiales: ['Caja de madera con tapa', 'Alambre recocido, varios metros', 'Dos latas grandes vacías', 'Cubeta con tapa', 'Ceniza del fogón o tierra seca', 'Martillo y alicate'],
      pasos: [
        'Clava la tapa de la caja con una bisagra de alambre para que abra y cierre.',
        'Amarra la caja con alambre por las cuatro esquinas y júntalo en un solo alambre arriba.',
        'Haz un agujero en el fondo de cada lata y ensártalas boca abajo en el alambre, a medio camino entre la viga y la caja.',
        'Cuelga la caja de una viga, lejos de las paredes: al menos a un metro de cualquier apoyo para que no salten.',
        'Para la letrina: coloca la cubeta lejos del agua y de la cocina, con tapa y un bote de ceniza al lado.',
        'Después de cada uso, una paletada de ceniza o tierra y tapa cerrada. Vacíala en un hoyo profundo y tápalo.'
      ],
      vidaReal: [
        'La letrina va lejos y más abajo de cualquier pozo o arroyo, a por lo menos 30 metros.',
        'Lávate las manos después de usarla y antes de tocar comida.',
        'Revisa la alacena seguido: el alambre puede oxidarse con la humedad.'
      ],
      guionRadio: '[cortina] Aquí Pakari Radio, 104.5. Reporte de daños: los ratones se comieron otra vez la despensa de alguien. [pausa] No te sientas mal, a todos nos ha pasado. Pero hoy les ganamos. Cuelga una caja con tapa del techo, lejos de las paredes, y en el alambre ensarta una lata boca abajo. El ratón baja, llega a la lata, resbala, y se va a pensar su vida. Y ya entrados en limpieza, la letrina seca: una cubeta con tapa, lejos del agua, y después de cada uso una paletada de ceniza. No huele, no junta moscas. Y manos lavadas siempre, que aquí no hay farmacia de guardia. Casa limpia, panza tranquila.'
    }
  },
  3: {
    id: 'proy_filtro_agua',
    nombre: 'Filtro de agua por capas y captación de lluvia',
    icono: '💧',
    proponeNpc: 'Don Chui',
    propuesta: 'El agua del arroyo trae tierra y bichos. Hagamos un filtro y juntemos la lluvia del techo. Pero ojo: filtrar no basta, siempre se hierve.',
    beneficio: 'Agua más limpia y una reserva de lluvia: junta 1 L al día.',
    recursos: { clavos: 4 },
    requiereMesa: true,
    piezas: ['pie_garrafones', 'pie_arena_grava', 'pie_carbon', 'pie_tela', 'pie_canaleta'],
    herramientas: ['her_cuchillo', 'her_destornillador'],
    ficha: {
      queEs: 'Un garrafón cortado y volteado con capas de tela, carbón, arena fina, arena gruesa y grava, que limpia el agua turbia. Junto, una canaleta que lleva la lluvia del techo a un depósito, tirando primero el agua más sucia.',
      comoFunciona: 'Cada capa atrapa algo distinto: la grava y la arena gruesa detienen lo grande, la arena fina lo más chico y el carbón ayuda con olores y sabores. Pero un filtro así no quita todos los microbios: por eso el agua siempre se hierve después. En el techo, la primera lluvia lava el polvo y el excremento de los pájaros; por eso se tiran los primeros litros antes de guardar.',
      materiales: ['Dos garrafones de plástico', 'Tela de algodón limpia', 'Carbón vegetal en trozos chicos', 'Arena fina, arena gruesa y grava, bien lavadas', 'Canaleta de lámina', 'Cuchillo y destornillador'],
      pasos: [
        'Corta el fondo de un garrafón con el cuchillo y voltéalo con la boca hacia abajo.',
        'Haz algunos agujeros chicos en la tapa con la punta del destornillador, o tapa la boca con tela amarrada.',
        'Mete las capas de abajo hacia arriba: tela, carbón, arena fina, arena gruesa y grava. Cada capa de unos 5 cm.',
        'Cuelga el filtro sobre el segundo garrafón y pasa agua varias veces hasta que salga clara.',
        'Hierve el agua filtrada: que burbujee fuerte por lo menos un minuto. Déjala enfriar tapada.',
        'Para la lluvia: pon la canaleta en la orilla baja del techo y, al final, un tubo o garrafón de "primer descarte" que se llene primero y se vacíe después de cada lluvia.'
      ],
      vidaReal: [
        'Filtrar NO es lo mismo que desinfectar. Siempre hierve el agua antes de tomarla.',
        'En lugares muy altos (más de 2,000 metros), hierve tres minutos.',
        'Guarda el agua tapada y en recipientes limpios; sírvela con un cucharón limpio, sin meter las manos.',
        'Cambia la arena y el carbón cada cierto tiempo: un filtro sucio ensucia el agua.'
      ],
      guionRadio: '[cortina] Pakari Radio, 104.5. Hoy lo más importante del programa, así que pon atención aunque se te enfríe el café: el agua. [pausa] Corta un garrafón, voltéalo, y ponle capas: tela, carbón, arena fina, arena gruesa y grava. El agua sale clarita, sí. Pero clarita no quiere decir limpia: los bichitos que no se ven pueden seguir ahí. Por eso, después de filtrar, a hervir: un minuto de burbuja fuerte. Y cuando llueva, el primer chorro del techo se tira, que ese lava el polvo y lo que dejaron los pájaros. Lo que sigue, se guarda. Agua clara, agua hervida. Repítelo conmigo.'
    }
  },
  4: {
    id: 'proy_horno_solar',
    nombre: 'Horno solar de caja',
    icono: '☀️',
    proponeNpc: 'Don Chui',
    propuesta: 'La leña se acaba y el humo cansa. El sol de aquí cocina, si sabes atraparlo.',
    beneficio: 'Cocina sin leña y sin humo los días de sol, y seca fruta y frijol: +1 ración cada 2 días.',
    recursos: { tablas: 2, clavos: 6 },
    requiereMesa: true,
    piezas: ['pie_cajas', 'pie_vidrio', 'pie_aluminio', 'pie_pintura_negra', 'pie_olla_oscura'],
    herramientas: ['her_cuchillo', 'her_serrucho'],
    ficha: {
      queEs: 'Una caja que atrapa el calor del sol para cocinar sin leña: arroz, frijoles, verduras, pan. Ahorra combustible y no hace humo.',
      comoFunciona: 'La luz del sol atraviesa el vidrio y calienta el fondo y la olla negros. Ese calor ya no sale tan fácil, porque el vidrio lo detiene y las paredes están aisladas: es lo mismo que pasa dentro de un carro cerrado al sol. Un reflector de lámina manda más luz hacia adentro. Por dentro se alcanzan unos 90 a 150 °C, suficiente para cocinar despacio.',
      materiales: ['Dos cajas, una más chica (hueco de 5 a 10 cm entre ellas)', 'Papel periódico arrugado, cartón o paja seca para aislar', 'Vidrio de ventana del tamaño de la boca de la caja chica', 'Papel aluminio o lámina brillante', 'Pintura negra mate (o carbón molido con engrudo)', 'Olla oscura con tapa', 'Cuchillo y serrucho'],
      pasos: [
        'Mete la caja chica dentro de la grande y rellena el hueco con el aislante, bien apretado.',
        'Pinta de negro el fondo de la caja chica.',
        'Forra las paredes interiores con aluminio, con el lado brillante hacia adentro.',
        'Pon el vidrio encima como tapa y sella las orillas con cinta o tiras de tela.',
        'Haz una solapa grande con aluminio y apóyala con un palito, inclinada para que mande la luz hacia el vidrio.',
        'Pon la comida en la olla negra con tapa, métela y orienta el horno hacia el sol.',
        'Cada 30 a 60 minutos, gíralo un poco para seguir al sol. Las mejores horas van de las 10 de la mañana a las 2 de la tarde.'
      ],
      vidaReal: [
        'Cocina lento: arroz o verduras tardan de 1 a 3 horas, los frijoles remojados más. Empieza temprano.',
        'La olla y el vidrio queman: usa trapo o guantes.',
        'No mires el reflector de frente en pleno sol.',
        'No dejes comida tibia a medio cocer de un día para otro. Si se nubla, termínala en el fogón.',
        'Antes de usarlo, déjalo un día vacío al sol para que se vaya el olor de la pintura.'
      ],
      guionRadio: '[cortina] Aquí Pakari Radio, 104.5. ¿Quieres un truco que parece magia? Cocinar sin una sola rama de leña. [pausa] Dos cajas, una dentro de la otra, y en el hueco papel arrugado, que hace de cobija para el calor. Fondo pintado de negro, porque lo negro se traga la luz. Paredes forradas de papel brillante, porque lo brillante la rebota. Arriba, un vidrio bien sellado. ¿Te acuerdas de lo que pasaba con un carro cerrado al sol? Igualito: la luz entra y el calor ya no sale. Olla negra con tapa, apuntas al sol y paciencia: el arroz tarda un par de horas, pero no echa humo ni pide leña. Ojo, que el vidrio quema. Y si se nubla, a terminar en el fogón. El sol no cobra. Aprovéchalo.'
    }
  },
  5: {
    id: 'proy_bici_generador',
    nombre: 'Bici-generador con batería',
    icono: '⚡',
    proponeNpc: 'Don Chui',
    propuesta: 'Tú ya te mueves todos los días. ¿Y si cada pedaleo se quedara guardado como luz para la noche?',
    beneficio: 'Guarda energía en una batería. Cada senda de Cuerpo que cumples es pedalear: +35% de carga. Con ella tienes luz de noche (que también te protege) y, más adelante, energía para la radio.',
    recursos: { tablas: 4, clavos: 8 },
    requiereMesa: true,
    piezas: ['pie_bici_vieja', 'pie_motor_dc', 'pie_cable_cobre', 'pie_diodo', 'pie_bateria_auto', 'pie_foco_led'],
    herramientas: ['her_destornillador', 'her_alicate', 'her_llave_inglesa'],
    ficha: {
      queEs: 'Una bicicleta fija sobre un soporte que, al pedalear, hace girar un motor. El motor, girado al revés de como trabaja, da electricidad, y esa electricidad se guarda en una batería para usarla de noche.',
      comoFunciona: 'Un motor de corriente directa sirve también como generador: si haces girar su eje, sale corriente por sus cables. La rueda trasera de la bici roza el eje del motor y lo hace girar rápido. El diodo deja pasar la corriente solo hacia la batería, para que la batería no se descargue moviendo el motor. Una persona pedaleando con calma da más o menos lo que gasta un foco viejo, y un foco LED gasta muchísimo menos, por eso una buena pedaleada alcanza para una noche de luz.',
      materiales: ['Bicicleta vieja con pedales, cadena y rueda trasera', 'Motor de corriente directa (de caminadora, limpiaparabrisas o impresora)', 'Diodo rectificador (de un cargador o un radio viejo)', 'Batería de auto de 12 V', 'Foco LED de 12 V', 'Cable de cobre grueso', '4 tablas y 8 clavos para el soporte', 'Destornillador, alicate y llave inglesa'],
      pasos: [
        'Arma un soporte de tablas que levante la rueda trasera del suelo y deje la bici firme, sin que se ladee.',
        'Fija el motor al soporte de modo que su eje toque la llanta trasera (sin la cámara de aire, o con la llanta lisa). Debe apretar un poco.',
        'Pedalea y mide con un foco: si enciende, el motor ya genera. Si no, prueba al revés el sentido de giro.',
        'Conecta un cable del motor al diodo, y del diodo al borne positivo (+) de la batería. La raya del diodo mira hacia la batería.',
        'Conecta el otro cable del motor al borne negativo (−).',
        'Conecta el foco LED a la batería con su propio interruptor, aparte del motor.',
        'Pedalea 20 o 30 minutos al día, sin prisa. Es ejercicio y es luz.'
      ],
      vidaReal: [
        'Nunca juntes los dos bornes de la batería con un metal: la chispa quema y puede hacer explotar la batería.',
        'La batería tiene ácido: no la abras, no la voltees y úsala en un lugar con aire.',
        'Pon un fusible de auto en el cable positivo si consigues uno.',
        'Si la batería se calienta o huele raro, desconéctala.',
        'No esperes demasiado: un generador de pedal sirve para luz, radio o cargar un teléfono, no para un refrigerador.'
      ],
      guionRadio: '[cortina] Pakari Radio, 104.5. Hoy te voy a enseñar a guardar tus piernas en una batería. Literal. [pausa] Una bici vieja sobre un soporte, la rueda de atrás rozando el eje de un motorcito de caminadora, un diodo que deja pasar la corriente en un solo sentido, y una batería de carro que la guarda. Media hora de pedaleo tranquilo alcanza para un foco LED toda una noche. Eso sí: nunca juntes los dos bornes de la batería, que eso es ácido y chispa, y no queremos fuegos artificiales. Y piénsalo un momento: cada vez que te mueves, algo se ilumina. En el refugio y en ti.'
    }
  },
  6: {
    id: 'proy_electrolisis',
    nombre: 'Banco de taller y baño de electrólisis',
    icono: '🛠️',
    proponeNpc: 'Don Chui',
    propuesta: 'Esas herramientas oxidadas que juntaste no están muertas, mijo. Con la batería, sosa de lavar y agua les quitamos el óxido sin tallar.',
    beneficio: 'Un banco firme con tornillo de banco y un baño que quita el óxido. Cada semana enderezas y limpias clavos viejos: +3 clavos.',
    recursos: { tablas: 6, clavos: 10 },
    requiereMesa: true,
    piezas: ['pie_cargador_bateria', 'pie_sosa_lavar', 'pie_chatarra_hierro', 'pie_tornillo_banco', 'pie_tina_plastica'],
    herramientas: ['her_alicate', 'her_segueta'],
    ficha: {
      queEs: 'Un banco de trabajo con un tornillo de banco para sujetar piezas, y una tina con agua y sosa donde la corriente de una batería quita el óxido de las herramientas sin lijar ni tallar.',
      comoFunciona: 'El óxido es hierro que se juntó con el oxígeno. En agua con sosa de lavar, la corriente puede pasar. Si la herramienta oxidada va al polo negativo y un pedazo de chatarra al positivo, la corriente afloja el óxido de la herramienta: se vuelve un lodo negro que se quita con un cepillo. La chatarra es la que se gasta. Es lenta pero no come el metal sano.',
      materiales: ['Tina o cubeta de plástico (nunca de metal)', 'Agua y una cucharada de sosa de lavar por cada litro', 'Cargador de batería de 12 V (o la batería del bici-generador)', 'Chatarra de hierro común para el polo positivo', 'Alambre y pinzas', 'Tablas, clavos y un tornillo de banco para el banco', 'Alicate y segueta'],
      pasos: [
        'Arma el banco a la altura de tu cintura, con patas cruzadas para que no se mueva. Atornilla el tornillo de banco en una esquina.',
        'Llena la tina con agua y disuelve la sosa de lavar. Usa guantes.',
        'Cuelga la chatarra de hierro en las orillas de la tina. Que no toque la herramienta.',
        'Cuelga la herramienta oxidada en el centro con un alambre, bien sumergida.',
        'Conecta el polo negativo (−) del cargador a la herramienta y el positivo (+) a la chatarra.',
        'Enciende. Salen burbujitas: está funcionando. Déjalo de 6 a 24 horas según el óxido.',
        'Saca la herramienta, tállala con un cepillo y agua, sécala bien y úntale aceite para que no se vuelva a oxidar.'
      ],
      vidaReal: [
        'Hazlo al aire libre: las burbujas son hidrógeno, que se quema. Nada de fuego ni cigarros cerca.',
        'Nunca uses acero inoxidable como chatarra: suelta un veneno en el agua.',
        'Si cambias los polos, se oxida la herramienta en lugar de la chatarra. Revisa dos veces antes de encender.',
        'Desconecta antes de meter o sacar las manos. Usa guantes y lentes.',
        'El agua sucia va a la tierra lejos de las plantas que comes, nunca al pozo.'
      ],
      guionRadio: '[cortina] Aquí Pakari Radio, 104.5. ¿Tienes por ahí un martillo tan oxidado que da pena? No lo tires. Hoy lo resucitamos. [pausa] Una cubeta de plástico, agua con sosa de lavar, la herramienta colgada en medio y unos fierros viejos alrededor. El polo negativo de la batería, a la herramienta; el positivo, a los fierros. Empiezan a salir burbujitas, y al otro día el óxido se cae como lodo. Hazlo al aire libre, lejos del fuego, y nunca con fierro inoxidable. Lo que parecía basura vuelve a trabajar. Como nosotros, gente. Como nosotros.'
    }
  },
  7: {
    id: 'proy_aerogenerador',
    nombre: 'Aerogenerador de tambo',
    icono: '🌀',
    proponeNpc: 'Don Chui',
    propuesta: 'El viento de la loma sopla de día y de noche, y a él no le duelen las piernas. Con un tambo partido le hacemos trabajar.',
    beneficio: 'Un molino de tambo que gira con cualquier viento y carga la batería solo: +10% de carga cada día, aunque no pedalees.',
    recursos: { tablas: 6, clavos: 12, lena: 6 },
    requiereMesa: true,
    piezas: ['pie_tambo', 'pie_varilla_eje', 'pie_rodamientos', 'pie_motor_aero', 'pie_diodo_aero', 'pie_cable_cobre'],
    herramientas: ['her_segueta', 'her_llave_inglesa', 'her_destornillador'],
    ficha: {
      queEs: 'Un aerogenerador de eje vertical, tipo Savonius: un tambo cortado a lo largo en dos mitades que, puestas en forma de S, giran con el viento venga de donde venga.',
      comoFunciona: 'El viento empuja más fuerte la cara cóncava de cada mitad que la cara redonda, y esa diferencia hace girar el eje. No gira muy rápido, pero tiene mucha fuerza y arranca con poco viento. El eje mueve un motor de corriente directa, que funciona como generador, y el diodo manda la corriente a la batería.',
      materiales: ['Tambo de 200 L bien lavado', 'Varilla gruesa para el eje', 'Dos rodamientos para arriba y abajo', 'Motor de corriente directa y diodo', 'Cable de cobre', 'Troncos y tablas para la torre', 'Segueta, llave inglesa y destornillador'],
      pasos: [
        'Lava el tambo muy bien y déjalo destapado al sol un día, por los restos de combustible.',
        'Córtalo a lo largo con la segueta en dos mitades. Lima las orillas: cortan como cuchillo.',
        'Atornilla las dos mitades a dos tapas redondas de madera, desfasadas, para que vistas desde arriba formen una S con un hueco en medio.',
        'Pasa la varilla por el centro de las tapas y fíjala.',
        'Arma una torre de troncos de unos 2 metros, lejos de árboles, con un rodamiento arriba y otro abajo para el eje.',
        'Une la punta de abajo del eje al motor, directo o con una banda de llanta de bici.',
        'Conecta el motor al diodo y a la batería igual que en el bici-generador.'
      ],
      vidaReal: [
        'Las aspas giran con fuerza: nadie debe acercarse cuando hay viento. Ponle un freno (un palo que la trabe).',
        'En tormenta fuerte, trábalo y amárralo.',
        'Las orillas del metal cortado son filosas: usa guantes y límalas.',
        'Un tambo da poca electricidad: alcanza para luz, radio y cargar un teléfono.',
        'Nunca cortes un tambo que tuvo combustible sin lavarlo y ventilarlo: los vapores pueden explotar.'
      ],
      guionRadio: '[cortina] Pakari Radio, 104.5. Una pregunta: ¿quién trabaja día y noche, nunca se cansa y no cobra? [pausa] El viento, compa. Y hoy lo ponemos a chambear. Busca un tambo viejo, lávalo bien y córtalo a lo largo. Las dos mitades, en forma de S, en un eje sobre una torre de troncos, y el eje a un motorcito de caminadora. Gira lento pero con fuerza, venga el viento de donde venga, y sigue cargando la batería cuando tú ya estás dormido. Cuidado con las orillas del tambo, que cortan, y trábalo cuando venga tormenta. A veces lo que más nos mueve es lo que no se ve.'
    }
  },
  8: {
    id: 'proy_invernadero',
    nombre: 'Invernadero, riego por goteo y deshidratador solar',
    icono: '🌱',
    proponeNpc: 'Doña Concha',
    propuesta: 'La tierra de aquí da, pero el sol la quema y la helada la muerde. Hazle una casita de plástico y que el agua le llegue gota a gota.',
    beneficio: 'Siembras todo el año: +1 ración cada 2 días. El deshidratador seca lo que sobra: tu despensa guarda 12 raciones más sin que se echen a perder.',
    recursos: { tablas: 4, clavos: 8, lena: 4 },
    requiereMesa: true,
    piezas: ['pie_tubos_pvc', 'pie_plastico_grueso', 'pie_manguera', 'pie_malla_sombra', 'pie_semillas'],
    herramientas: ['her_segueta', 'her_cuchillo'],
    ficha: {
      queEs: 'Un túnel de tubos doblados forrado de plástico que guarda el calor y la humedad, con riego que gotea justo en la raíz, y una caja negra con charolas de malla para secar fruta y verdura al sol.',
      comoFunciona: 'El plástico deja entrar la luz y no deja salir tanto el calor, como el horno solar. Adentro las plantas no se hielan y pierden menos agua. El goteo pone el agua en la raíz y no en el aire, y así se gasta mucho menos. En el deshidratador, el aire calentado por el sol sube entre las charolas y se lleva el agua de la fruta: seca, dura meses.',
      materiales: ['Tubos de PVC largos y estacas', 'Plástico grueso transparente', 'Manguera vieja y un clavo', 'Malla sombra', 'Semillas', 'Tablas para el deshidratador', 'Segueta y cuchillo'],
      pasos: [
        'Clava estacas en dos filas, a un metro una de otra, y mete en ellas las puntas de los tubos doblados en arco.',
        'Amarra un tubo largo a lo largo de la punta de los arcos para que no se muevan.',
        'Cubre con el plástico y entierra sus orillas en una zanjita. Deja una puerta que se pueda abrir.',
        'Para el goteo: calienta un clavo y haz agujeritos en la manguera cada 30 cm. Tápala de un lado y conéctala del otro a un bidón alto.',
        'Siembra junto a cada agujerito.',
        'Para el deshidratador: una caja de tablas pintada de negro por dentro, con charolas de malla, una tapa de plástico y agujeros abajo y arriba para que corra el aire.',
        'Corta la fruta en rodajas delgadas y déjala uno o dos días de sol. Guárdala en frascos secos.'
      ],
      vidaReal: [
        'Abre las puertas en las horas de calor: un invernadero cerrado a mediodía cocina las plantas.',
        'Pon la malla sombra encima en pleno verano.',
        'La fruta seca debe tronar o doblarse sin soltar jugo. Si queda húmeda, se enmohece.',
        'Guarda lo seco en frascos con tapa, en lugar fresco y oscuro.',
        'Revisa que el agua del goteo esté limpia, para que no se tapen los agujeros.'
      ],
      guionRadio: '[cortina] Aquí Pakari Radio, 104.5. Hoy, bienes raíces del Yermo: una casita para tus plantas. [pausa] Unos tubos doblados en arco, un plástico encima, y la orilla bien enterrada. Adentro no hiela y la tierra no se seca. Una manguera con agujeritos, hechos con un clavo caliente, conectada a un bidón alto: el agua cae gota a gota justo en la raíz. Y lo que sobre de la cosecha no se tira: rodajas delgadas en una caja negra al sol, y en dos días tienes fruta seca que dura meses. Ah, y abre la puerta cuando pegue más fuerte el sol, que las plantas también se acaloran. Lo que siembras con paciencia, te da de comer en el invierno.'
    }
  },
  9: {
    id: 'proy_cisterna',
    nombre: 'Cisterna y biofiltro de aguas grises',
    icono: '💧',
    proponeNpc: 'Doña Concha',
    propuesta: 'El agua es lo que más vale en el Yermo, y tú la usas una sola vez. Guárdala cuando llueve y límpiala con plantas cuando la uses.',
    beneficio: 'Guardas la lluvia y reúsas el agua del lavadero para regar: +2 L de agua cada día.',
    recursos: { tablas: 6, clavos: 8, lena: 6 },
    requiereMesa: true,
    piezas: ['pie_tinaco', 'pie_grava_lavada', 'pie_plantas_pantano', 'pie_tubo_desague', 'pie_lona_fondo'],
    herramientas: ['her_pala', 'her_segueta'],
    ficha: {
      queEs: 'Un tinaco medio enterrado que guarda la lluvia del techo, y un hoyo con grava y plantas de pantano donde el agua del lavadero se limpia para regar.',
      comoFunciona: 'Bajo tierra y a la sombra, el agua se mantiene fresca y sin algas. El primer chorro de cada lluvia lava el techo y se desecha, y lo que sigue va a la cisterna. En el biofiltro, el agua jabonosa pasa despacio entre la grava y las raíces: ahí viven bacterias que se comen la suciedad y las plantas se toman lo que queda. Sale clara, buena para regar árboles.',
      materiales: ['Tinaco o bidones grandes con tapa', 'Canaleta y tubo', 'Grava lavada', 'Plantas de pantano (tule, carrizo)', 'Lona impermeable', 'Pala y segueta'],
      pasos: [
        'Cava junto a la casa un hoyo para meter el tinaco hasta la mitad. Que su tapa quede alta y bien cerrada.',
        'Lleva la canaleta del techo al tinaco con un tubo. Pon antes un tubo de descarte: un tramo cerrado abajo que se llena con el primer chorro sucio y luego deja pasar el resto.',
        'Cava aparte un hoyo de un metro por dos y de medio metro de hondo. Fórralo con la lona.',
        'Llénalo de grava lavada y siembra las plantas de pantano en ella.',
        'Lleva el agua del lavadero y de bañarte por el tubo de desagüe a un lado del biofiltro, y saca el agua limpia por el otro.',
        'Usa esa agua para regar árboles y plantas que no se comen crudas.'
      ],
      vidaReal: [
        'Nunca mandes al biofiltro agua del excusado ni con grasa o cloro.',
        'El agua del biofiltro es para riego, no para tomar.',
        'El agua de la cisterna se filtra y se hierve antes de tomarla.',
        'Tapa bien la cisterna: los zancudos ponen sus huevos en agua quieta.',
        'Lava la cisterna una vez al año.'
      ],
      guionRadio: '[cortina] Pakari Radio, 104.5. Hoy, el arte de no tirar el agua dos veces. [pausa] Cuando llueve, el primer chorro del techo se va fuera, y el resto a un tinaco medio enterrado y bien tapado. Y el agua de lavar los trastes tampoco se tira: pásala por un hoyo forrado con lona, lleno de grava y de tule. Las raíces se comen la mugre y el agua sale buena para los árboles. Para tomar, eso sí, siempre filtrada y hervida. El agua que cuidas hoy es la que vas a tener cuando venga la sequía. Y la sequía siempre viene. Pero ya no te agarra desprevenido.'
    }
  },
  10: {
    id: 'proy_red_refugios',
    nombre: 'Red de refugios por radio y huerto compartido',
    icono: '📡',
    proponeNpc: 'Elena',
    propuesta: 'Ya no eres solo alguien que sobrevive: eres un refugio. Sube una antena, habla con los demás y comparte tus semillas.',
    beneficio: 'Hablas con otros refugios cada noche y compartes semillas: +1 de ánimo cada 3 días, y la red te avisa de lo que pasa en el valle.',
    recursos: { tablas: 6, clavos: 10 },
    requiereMesa: true,
    piezas: ['pie_antena', 'pie_cable_coaxial', 'pie_radio_banda', 'pie_semillas_red'],
    herramientas: ['her_cautin', 'her_alicate', 'her_destornillador'],
    ficha: {
      queEs: 'Una antena alta y un radio de banda civil para hablar con otros refugios, no solo escuchar, y un huerto de semillas para compartir con quien llegue.',
      comoFunciona: 'Una antena de dipolo son dos varillas en línea, cada una de un cuarto del largo de la onda que quieres escuchar. El cable coaxial lleva la señal sin que se pierda: por dentro va un alambre y por fuera una malla que lo protege del ruido. Mientras más alta y despejada la antena, más lejos llega. Con la batería del refugio el radio funciona aunque no haya luz.',
      materiales: ['Antena o dos varillas de metal', 'Cable coaxial', 'Radio de banda civil', 'Un palo o tubo alto', 'Cautín, alicate y destornillador', 'Semillas guardadas'],
      pasos: [
        'Mide las dos varillas: para la banda civil, unos 2.6 metros cada una.',
        'Fíjalas en línea en la punta de un palo alto, sin que se toquen, con un aislante en medio (un trozo de tubo de plástico).',
        'Suelda el alambre del centro del coaxial a una varilla y la malla a la otra.',
        'Sube el palo lo más alto que puedas, lejos de cables de luz.',
        'Conecta el coaxial al radio y el radio a la batería.',
        'Escucha antes de hablar. Acuerda con los demás refugios una hora fija cada noche.',
        'Guarda las mejores semillas de tu cosecha en frascos y reparte con quien llegue.'
      ],
      vidaReal: [
        'Nunca subas una antena cerca de los cables de la luz: si se tocan, mata.',
        'Para transmitir en la vida real, la mayoría de las bandas pide un permiso. Escuchar casi siempre está permitido. Infórmate de las reglas de tu país.',
        'Desconecta la antena cuando haya tormenta eléctrica.',
        'Las semillas se guardan secas, en frascos, en lugar oscuro y fresco, con su nombre y su fecha.'
      ],
      guionRadio: '[cortina] Aquí Pakari Radio, 104.5, y hoy no transmito solo: está conmigo Elena, que sabe de antenas más que nadie. [pausa] Elena dice: dos varillas en línea en un palo alto, lejos de los cables de luz, y un cable de tele que baje hasta el radio. Con eso tu refugio se suma a la red. Cada semana hacemos el pase de lista: cada refugio dice su nombre y cómo está. Y otra cosa: guarda semillas. Un frasco seco, con su nombre y su fecha. Que si a alguien se le seca la milpa, otro le comparte. Nadie sale del Yermo solo. Nadie.'
    }
  }

};

/**
 * Defensas sin armas contra los Verdes (plan por nivel aprobado por el Director: «la defensa
 * no mata»: barreras, luz, ruido, zanjas y vigía). No suben de nivel: son obras opcionales que
 * aparecen en la Mesa de trabajo desde su nivel y protegen de los eventos que las nombran
 * (campo `protege` en js/data/eventos_semanales.js).
 */
export const DEFENSAS = [
  {
    id: 'proy_zanja_alambrado',
    desdeNivel: 6,
    nombre: 'Zanja con agua y alambrado con latas',
    icono: '🪤',
    proponeNpc: 'Don Chui',
    defensa: true,
    propuesta: 'Ni púas ni trampas, mijo. Una zanja con agua y un alambre con latas: que sepan dónde empieza tu casa.',
    beneficio: 'Una zanja alrededor del refugio y un alambrado que suena. Te protege de las rondas nocturnas.',
    recursos: { lena: 8 },
    piezas: ['pie_alambre_cerca', 'pie_latas_cerca'],
    herramientas: ['her_pala', 'her_alicate'],
    ficha: {
      queEs: 'Una zanja poco honda alrededor del refugio que junta agua de lluvia, y por dentro un alambre liso sobre estacas con latas colgadas que suenan si alguien lo mueve.',
      comoFunciona: 'La zanja marca un límite que se ve y se siente: obliga a detenerse. El alambre no lastima: solo avisa. Las latas con piedritas suenan con cualquier empujón, de día o de noche, y te despiertan a tiempo.',
      materiales: ['Pala de punta', 'Estacas de madera del bosque', 'Un rollo de alambre liso', 'Latas con dos o tres piedritas', 'Alicate'],
      pasos: [
        'Marca con un hilo la línea de la zanja, a unos pasos de tus muros.',
        'Cava una zanja de medio metro de ancho y de hondo. Echa la tierra hacia adentro, para formar un bordo.',
        'Clava estacas sobre el bordo, cada dos metros.',
        'Tensa el alambre liso entre las estacas, a la altura de la cintura, y amárralo con el alicate.',
        'Cuelga las latas con piedritas cada pocos metros.',
        'Deja un paso de entrada con una tabla que puedas quitar.'
      ],
      vidaReal: [
        'No uses alambre de púas donde pasan niños o animales: corta.',
        'Una zanja con agua estancada cría zancudos: ponle una capita de aceite o vacíala si no llueve.',
        'Marca bien la zanja de noche, para no caerte tú.',
        'Una cerca así es para avisar y poner un límite, no para hacer daño.'
      ],
      guionRadio: '[cortina] Pakari Radio, 104.5. ¿Quieres dormir tranquilo? Buenas noticias: no hace falta lastimar a nadie. [pausa] Una zanja alrededor de la casa, un bordo de tierra, unas estacas y un alambre liso con latas que suenan. Si alguien se acerca, clin, clan: tú ya lo sabes. Nada de púas donde pasan niños o animales. Y marca bien la zanja, no vaya a ser que el primero que se caiga seas tú, que luego no hay quien te saque. Un límite claro no ataca. Solo dice: aquí empieza mi casa.'
    }
  },
  {
    id: 'proy_torre_vigia',
    desdeNivel: 7,
    nombre: 'Torre de vigía y luces del perímetro',
    icono: '🗼',
    proponeNpc: 'Don Chui',
    defensa: true,
    propuesta: 'Con el molino ya tienes luz de sobra. Pon focos en las cuatro esquinas y una torre para ver hasta el arroyo.',
    beneficio: 'Ves todo el perímetro y sus focos encienden con la batería. Te protege cuando prueban la cerca.',
    recursos: { lena: 10, tablas: 6, clavos: 10 },
    piezas: ['pie_focos_perimetro', 'pie_cable_perimetro'],
    herramientas: ['her_serrucho', 'her_martillo'],
    ficha: {
      queEs: 'Una torre de troncos de unos tres metros con una plataforma arriba, y cuatro focos LED en las esquinas del refugio conectados a la batería.',
      comoFunciona: 'Desde lo alto se ve mucho más lejos, sobre todo al amanecer y al atardecer. La luz no ataca: solo quita la sombra donde alguien se puede esconder, y la mayoría de lo que anda de noche prefiere no ser visto.',
      materiales: ['Cuatro troncos rectos y largos', 'Tablas y clavos para la plataforma', 'Focos LED de 12 V', 'Cable largo', 'Serrucho y martillo'],
      pasos: [
        'Entierra los cuatro troncos medio metro, formando un cuadrado, un poco inclinados hacia adentro.',
        'Une los troncos con travesaños en cruz, para que no se tuerza.',
        'Arriba, clava una plataforma de tablas con barandal.',
        'Clava una escalera de travesaños en uno de los troncos.',
        'Pon un foco en cada esquina del refugio, alto y apuntando hacia afuera, y llévales cable hasta la batería con un interruptor.'
      ],
      vidaReal: [
        'Prueba la torre con peso antes de subirte de noche.',
        'Pon barandal: una caída de tres metros lastima en serio.',
        'Las luces gastan batería: enciéndelas cuando haga falta, no toda la noche.',
        'Cuida que los cables no queden donde se pisan o se mojan.'
      ],
      guionRadio: '[cortina] Aquí Pakari Radio, 104.5. Hoy te regalo lo más valioso que hay cuando oscurece: ver antes de que te vean. [pausa] Cuatro troncos enterrados en cuadro, travesaños en cruz para que no se tuerza, y arriba una plataforma con barandal. Pruébala con peso antes de subirte, que tres metros de caída no perdonan. Y si el molino ya te da luz, un foco en cada esquina apuntando hacia afuera. La luz no pelea con nadie. Solo deja sin sombra a quien no quiere ser visto.'
    }
  },
  {
    id: 'proy_puerta_malla',
    desdeNivel: 8,
    nombre: 'Puerta reforzada y malla del invernadero',
    icono: '🚪',
    proponeNpc: 'Doña Concha',
    defensa: true,
    propuesta: 'Tus plantas son lo más vivo que tienes. Ponle al invernadero una puerta de verdad y una malla por dentro del plástico.',
    beneficio: 'El invernadero aguanta empujones y rasguños. Te protege en la sequía.',
    recursos: { tablas: 4, clavos: 8 },
    piezas: ['pie_puerta_vieja', 'pie_malla_gallinero', 'pie_bisagras'],
    herramientas: ['her_destornillador', 'her_segueta'],
    ficha: {
      queEs: 'Un marco de tablas con una puerta maciza para la entrada del invernadero, y una malla de gallinero tendida por dentro del plástico.',
      comoFunciona: 'El plástico solo se rasga con facilidad; la malla detrás lo sostiene y reparte el empujón. La puerta con pasador por dentro cierra el único paso fácil.',
      materiales: ['Puerta de madera maciza', 'Bisagras y pasador', 'Malla de gallinero', 'Tablas y clavos para el marco', 'Destornillador y segueta'],
      pasos: [
        'Arma un marco de tablas en la entrada del invernadero, bien clavado a los tubos.',
        'Corta la puerta a la medida con la segueta si hace falta.',
        'Atornilla las bisagras al marco y a la puerta, y el pasador por dentro.',
        'Tiende la malla por dentro del plástico, amarrada a cada arco con alambre.'
      ],
      vidaReal: [
        'Deja una ventana con malla para que circule el aire: sin ventilación las plantas se cuecen.',
        'Las orillas de la malla cortan: usa guantes.',
        'Revisa las bisagras cada temporada y úntales aceite.'
      ],
      guionRadio: '[cortina] Pakari Radio, 104.5. Consejo rápido, de esos que salvan una cosecha. [pausa] Si ya tienes invernadero, dale una puerta de verdad y por dentro del plástico ponle malla de gallinero. El plástico solo se rasga a la primera; con la malla detrás, aguanta. Y deja ventanas con malla, que las plantas también tienen que respirar. Lo que cuidas bien, dura.'
    }
  }
];


/**
 * Conservas (idea del Director, 21 dic 2026): aprender a guardar la comida sin
 * refrigerador. Son opcionales, como las defensas: no suben el nivel, pero la
 * despensa guarda más sin que se eche a perder (js/mundo/excedentes.js).
 * Una a la vez, desde su nivel, y solo cuando ya hay Mesa de trabajo.
 */
export const CONSERVAS = [
  {
    id: 'proy_salazon',
    desdeNivel: 2,
    nombre: 'Salazón de pescado y carne',
    icono: '🧂',
    proponeNpc: 'Doña Concha',
    conserva: true,
    propuesta: 'Así lo guardaban mis abuelos en la costa, sin hielo y sin nada: sal, peso y paciencia.',
    beneficio: 'Aprendes a salar y secar. La despensa guarda 8 raciones más sin que se echen a perder.',
    recursos: { lena: 2 },
    piezas: ['pie_sal_gruesa', 'pie_cajon_salazon', 'pie_piedra_prensa'],
    herramientas: ['her_cuchillo'],
    ficha: {
      queEs: 'Una de las formas más viejas de guardar pescado y carne: la sal le saca el agua, y donde no hay agua no crecen los bichos que pudren la comida. Así se hace el bacalao, y en Sonora la carne seca de la machaca.',
      comoFunciona: 'La sal jala el agua de la carne (por eso suelta un líquido, la salmuera) y deja un ambiente donde las bacterias no pueden vivir. Luego el aire y la sombra terminan de secarla. Seca y salada, aguanta semanas sin frío.',
      materiales: ['Pescado o carne fresca (del día)', 'Sal gruesa de grano, sin yodo: más o menos 1 kilo por cada 3 kilos de pescado', 'Un cajón de madera con rendijas', 'Una tabla y una piedra pesada para prensar', 'Cuchillo bien afilado', 'Un trapo o malla fina contra las moscas'],
      pasos: [
        'Pescado: quítale tripas, agallas y cabeza, y ábrelo en mariposa por la panza para que quede plano. Carne: córtala en tiras delgadas, de un dedo de grueso, sin grasa.',
        'Lávalo y sécalo bien con un trapo limpio.',
        'Echa una capa de sal gruesa en el fondo del cajón. Acomoda el pescado con la piel hacia abajo y cúbrelo todo de sal. Repite capa sobre capa, y termina con sal.',
        'Pon la tabla encima y la piedra sobre la tabla. El peso ayuda a sacar el agua.',
        'Déjalo en un lugar fresco y a la sombra. Cada día tira la salmuera que escurre y, si hace falta, agrega sal. Un pescado delgado tarda de 3 a 5 días; uno grueso, una o dos semanas, hasta que se sienta firme.',
        'Sácalo, sacúdele la sal y cuélgalo a la sombra, donde corra el aire, tapado con la malla. Déjalo de 3 a 7 días hasta que esté tieso y seco por dentro.',
        'Guárdalo envuelto en tela o papel, en un lugar seco y fresco.',
        'Para comerlo: remójalo en agua de 24 a 48 horas, cambiándole el agua 3 o 4 veces, para quitarle la sal. Luego cocínalo bien.'
      ],
      vidaReal: [
        'Usa solo pescado o carne recién conseguidos. Si ya huele mal, no hay sal que lo salve.',
        'Si al secar aparece moho, se pone pegajoso o huele a podrido, tíralo.',
        'Que no le caigan moscas en ningún momento: siempre tapado con malla.',
        'Es mucha sal: quien tenga presión alta debe remojarlo bien y comerlo con medida.',
        'Siempre cocínalo antes de comerlo.'
      ],
      guionRadio: '[cortina] Aquí Pakari Radio, 104.5. Hoy el taller huele a mar, aunque el mar nos quede lejísimos. [pausa] Me contó Doña Concha que su abuelo pescaba en la costa y nunca tuvo hielo. Ni un cubito. ¿Y saben qué comían en tiempo de lluvias? Pescado del verano, guardado con sal, peso y paciencia. Va la receta, apunten. Al pescado le quitan tripas y cabeza, y lo abren como libro. Una cama de sal gruesa, el pescado con la piel abajo, y más sal encima hasta taparlo. Capa sobre capa, y arriba una tabla y una piedra pesada. [pausa] Cada día tiran el agüita que suelta. Cuando esté firme, a la sombra, donde corra el aire, tapado de las moscas. Seco, aguanta semanas. Y lo más importante, que aquí no se bromea: antes de comerlo, un día entero en agua, cambiándola tres o cuatro veces, y luego bien cocido. Sal, peso y paciencia. Lo que no se pudre se guarda para un día difícil. Igual que las buenas costumbres.'
    }
  },
  {
    id: 'proy_encurtidos',
    desdeNivel: 3,
    nombre: 'Encurtidos en frasco',
    icono: '🫙',
    proponeNpc: 'Doña Concha',
    conserva: true,
    propuesta: 'Junta tres frascos buenos y un poco de vinagre, y te enseño a guardar las verduras del huerto para cuando no haya.',
    beneficio: 'Aprendes a encurtir en frascos sellados. La despensa guarda 8 raciones más sin que se echen a perder.',
    recursos: { lena: 4 },
    piezas: ['pie_frasco_1', 'pie_frasco_2', 'pie_frasco_3', 'pie_vinagre', 'pie_olla_honda'],
    herramientas: ['her_cuchillo'],
    ficha: {
      queEs: 'Verduras guardadas en frascos con una mezcla caliente de vinagre, agua y sal, y luego selladas hirviendo los frascos en agua. Como los chiles en escabeche o los pepinillos.',
      comoFunciona: 'El vinagre vuelve ácida la mezcla, y en lo ácido no pueden vivir las bacterias que echan a perder la comida. Al hervir los frascos cerrados, el aire de adentro sale y, al enfriarse, la tapa queda sellada al vacío: no entra nada nuevo. Bien sellado, aguanta meses sin refrigerador.',
      materiales: ['Frascos de vidrio con tapa que cierre bien', 'Vinagre blanco de 5% de acidez', 'Agua limpia y sal (sin yodo, si se puede)', 'Verduras firmes y frescas: pepino, zanahoria, chile, cebolla, coliflor, ejotes o betabel', 'Opcional, solo para dar sabor: ajo, laurel, orégano, pimienta (no ayudan a que dure más)', 'Una olla honda con tapa y un trapo limpio'],
      pasos: [
        'Lava los frascos y sus tapas, y hiérvelos 10 minutos en la olla para dejarlos bien limpios.',
        'Lava y corta las verduras en rodajas o tiras. La zanahoria y la coliflor quedan mejor si las hierves 2 minutos antes.',
        'Prepara la mezcla: una parte de vinagre por una parte de agua, y una cucharada de sal por cada medio litro. Nunca le pongas menos vinagre que agua. Hiérvela.',
        'Si tienes, mete en cada frasco un diente de ajo, una hoja de laurel o unos granos de pimienta: es opcional, solo da sabor. Llénalo de verduras sin apretarlas demasiado.',
        'Vacía la mezcla hirviendo hasta cubrir las verduras, dejando un dedo de espacio arriba. Golpea suave el frasco para que salgan las burbujas.',
        'Limpia la boca del frasco y ciérralo firme, sin forzarlo.',
        'Pon los frascos parados dentro de la olla con agua que los cubra dos dedos. Hiérvelos 10 minutos (si vives alto en la sierra, unos minutos más).',
        'Sácalos y déjalos enfriar un día sin moverlos. Si la tapa se hundió y ya no hace clic al apretarla, quedó sellado.',
        'Guárdalos en un lugar fresco y oscuro. Espera una semana para que agarren sabor.'
      ],
      vidaReal: [
        'Sigue la proporción: nunca menos vinagre que agua. Eso es lo que los hace seguros.',
        'Si la tapa no selló (hace clic), ese frasco no aguanta: cómelo en los siguientes días.',
        'Ya abierto, sin refrigerador, cómelo en unos 3 o 4 días y saca siempre con cuchara limpia.',
        'Tíralo sin probarlo si la tapa está inflada, si al abrir chisporrotea, huele raro o tiene moho.',
        'Nunca guardes ajo ni hierbas en aceite fuera del refrigerador: así sí puede crecer un veneno muy peligroso (botulismo). En vinagre, sí es seguro.'
      ],
      guionRadio: '[cortina] Pakari Radio, 104.5. ¿Al huerto se le pasó la mano y te dio más pepinos de los que puedes comer? Bendito problema. Hoy los guardamos para cuando no haya. [pausa] Frascos hervidos diez minutos. Verdura firme: pepino, zanahoria, chile, cebolla. Si tienes, un ajo o un laurel, nomás para el sabor. Mitad vinagre, mitad agua, su sal, y todo hirviendo hasta cubrir. Tapas, y otros diez minutos los frascos en agua hirviendo. Si al enfriarse la tapa se hunde y no hace clic, quedó sellado y aguanta meses. Y la regla de oro, apréndetela como tu nombre: nunca menos vinagre que agua. Lo que hoy sobra, mañana alimenta.'
    }
  }
];
