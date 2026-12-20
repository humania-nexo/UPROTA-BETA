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
  pie_foco_led: { img: 'assets/sprites/emojis/objetos/emoji_foco_led.png', nombre: 'Foco LED de 12 V', lugares: ['casas'], desc: 'De una camioneta o una lámpara de campamento. Gasta muy poco.' }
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
    guionRadio: 'Buenos días, Yermo. ¿Saben cuál es la herramienta más importante de un taller? No es el martillo: es la mesa. Hagan una a la altura de su cadera, con patas gruesas y una tabla en diagonal entre las patas, porque el triángulo es la forma que no se dobla. Empújenla de lado; si baila, otra diagonal. Midan dos veces y corten una. Y los clavos que asomen, dóblenlos hacia la madera. Con una mesa firme, todo lo demás sale mejor. Aquí Yermo Radio, 104.5.'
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
      guionRadio: 'Buenas noches, Yermo. Hoy hablamos de fuego. Antes que nada: piedras secas, nunca de río, porque con el calor pueden reventar. Hagan un círculo y levanten más la pared del lado del viento. En el centro, un puño de yesca; encima, astillas como tiendita de campaña. Raspen el ferrocerio con firmeza y, cuando prenda, soplen suave desde abajo. De lo delgado a lo grueso, sin prisa. Y cuando terminen, agua, revolver y más agua, hasta que la ceniza esté fría en la mano. Aquí Yermo Radio, 104.5. Cuiden su fuego.'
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
      guionRadio: 'Buenas tardes, Yermo. ¿Los ratones les ganaron la comida? A muchos nos pasó. Cuelguen una caja con tapa del techo, lejos de las paredes, y en el alambre ensarten una lata boca abajo: el ratón baja por el alambre, llega a la lata, resbala y se va. Y ya que estamos de limpieza: letrina seca. Una cubeta con tapa, lejos del agua, y después de cada uso una paletada de ceniza. No huele, no junta moscas. Y siempre, siempre, manos lavadas. Aquí Yermo Radio, 104.5.'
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
      guionRadio: 'Buenos días, Yermo. Agua. Lo más importante que les voy a decir hoy: filtrar no es lo mismo que limpiar del todo. Corten un garrafón, voltéenlo y pongan capas: tela, carbón, arena fina, arena gruesa y grava. El agua sale clara, sí, pero los bichitos que no se ven pueden seguir ahí. Por eso: a hervir, un minuto de burbuja fuerte. Y cuando llueva, no guarden el primer chorro del techo: ese lava el polvo y lo que dejaron los pájaros. Tírenlo y guarden lo que sigue. Aquí Yermo Radio, 104.5. Agua clara, agua hervida.'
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
      guionRadio: 'Buenas tardes, Yermo. Hoy les quiero contar cómo cocinar sin una sola rama de leña. Busquen dos cajas, una dentro de la otra, y rellenen el hueco con papel arrugado: ese papel es una cobija para el calor. Pinten el fondo de negro, porque lo negro se come la luz, y forren las paredes con papel brillante, porque lo brillante la rebota. Arriba, un vidrio bien sellado. ¿Han visto lo que pasa con un carro cerrado al sol? Lo mismo: la luz entra y el calor ya no sale. Una solapa de lámina, inclinada, les manda más sol. Pongan la olla negra con tapa, apunten al sol y tengan paciencia: el arroz tarda un par de horas, pero no hace humo ni les pide leña. Y cuidado, que el vidrio quema. Si se nubla, terminen en el fogón. Aquí Yermo Radio, 104.5. Cuiden su fuego... y hoy, también su sol.'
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
      guionRadio: 'Buenas noches, Yermo. Hoy les cuento cómo guardar sus piernas en una batería. Una bici vieja sobre un soporte, la rueda de atrás rozando el eje de un motorcito de caminadora, un diodo que deja pasar la corriente en un solo sentido, y una batería de auto que la guarda. Media hora de pedaleo, con calma, alcanza para encender un foco LED toda una noche. Cuídense de no juntar los bornes de la batería: es un ácido y una chispa. Y piensen esto: cada vez que se mueven, iluminan algo.'
    }
  }
};
