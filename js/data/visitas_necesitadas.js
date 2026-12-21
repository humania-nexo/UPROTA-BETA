/**
 * Visitas necesitadas (idea del Director, 20 dic 2026).
 *
 * Cuando en la despensa sobra comida, de vez en cuando llega alguien que la necesita.
 * La persona decide LIBREMENTE si da mucho, poco o nada: no hay opción «correcta» ni
 * castigo por decir que no. Lo que pesa es otra cosa: la comida que nadie come ni se
 * comparte, y que no se sabe conservar, se echa a perder (js/mundo/excedentes.js).
 *
 * Quien recibe mucho puede volver a ayudarte (secuela). Lo que diste se oye después en
 * la radio, sin decir quién fue (eco). Ambos se listan en js/data/ecos_catalogo.js.
 *
 * Forma: id, quien (título), icono, texto (la escena), pide (lo que dicen),
 *  ecoMucho / ecoPoco: { dias, texto }, secuela (solo si das mucho): { dias, titulo, npc,
 *  icono, texto, efecto }.
 */

const EMO = 'assets/sprites/emojis/';

export const VISITAS_NECESITADAS = [
  {
    id: 'familia',
    quien: 'Una familia en el camino',
    icono: EMO + 'objetos/emoji_mochila.png',
    texto: 'Al mediodía se detiene frente a tu cerca una pareja con dos niños. Vienen del norte, donde se secó el pozo. Los niños miran tu fogón sin decir nada.',
    pide: '«No pedimos mucho. Lo que se pueda, para llegar a Los Sauces.»',
    ecoMucho: { dias: 14, texto: '«Desde Los Sauces, buenas noticias: llegó una familia del norte con los niños bien comidos y cantando. Cuentan que en la quebrada alguien les llenó el morral sin preguntar nada. Así, sin preguntar. Eso no lo enseña ningún manual.»' },
    ecoPoco: { dias: 14, texto: '«Desde Los Sauces: una familia del norte llegó cansada, pero entera. Dicen que unas raciones compartidas en el camino les alcanzaron justito. A veces justito es todo lo que hace falta.»' },
    secuela: {
      dias: 30, titulo: 'La familia vuelve', npc: 'Una familia',
      icono: EMO + 'naturaleza/emoji_rio_agua.png',
      texto: 'El papá de aquellos niños regresó con dos bidones a la espalda. «En Los Sauces hay un pozo bueno. Esto es para ti.» Antes de irse te ayudó a tapar la gotera del techo.',
      efecto: { aguaLitros: 8, moral: 1 }
    }
  },
  {
    id: 'anciana',
    quien: 'Una anciana que va con su hija',
    icono: EMO + 'objetos/emoji_mochila.png',
    texto: 'Una anciana camina sola con un bastón de mezquite. Va a buscar a su hija, que vive al otro lado del valle. Le quedan tres días de camino y la bolsa casi vacía.',
    pide: '«Con un taquito me conformo, mijo.»',
    ecoMucho: { dias: 18, texto: '«Mensaje para la red, y me lo pidieron con mucho cariño: una señora del bastón de mezquite ya llegó a casa de su hija. Manda decir que todavía hay gente buena en la quebrada. Señora, aquí lo decimos fuerte: sí la hay.»' },
    ecoPoco: { dias: 18, texto: '«Mensaje para la red: una señora mayor cruzó el valle a pie y llegó con su hija. Dice que comió poco, pero que nunca caminó sola. Y que eso le pesó menos que el hambre.»' },
    secuela: {
      dias: 35, titulo: 'Un costal desde el otro lado del valle', npc: 'La hija de la anciana',
      icono: EMO + 'naturaleza/emoji_viento_aire.png',
      texto: 'Una mujer joven llegó con un costal al hombro. «Mi mamá me contó de usted.» Le traía leña seca de su monte y un frasco de chiles en vinagre: «Así se guardan meses».',
      efecto: { lena: 6, provisiones: 2, moral: 1 }
    }
  },
  {
    id: 'jornaleros',
    quien: 'Tres jornaleros sin trabajo',
    icono: EMO + 'objetos/emoji_mochila.png',
    texto: 'Tres hombres jóvenes, con las manos curtidas, buscan trabajo en las huertas del sur. Llevan dos días sin comer caliente.',
    pide: '«Si nos da algo, le dejamos la cerca más firme antes de irnos.»',
    ecoMucho: { dias: 12, texto: '«Elena desde Sierra-Uno: en las huertas del sur ya trabajan tres jornaleros nuevos. Llegaron fuertes y con ganas. Cuentan que en el camino alguien les dio de comer como en casa. Y ahora ellos siembran lo que otros van a comer. Así da vueltas la cosa.»' },
    ecoPoco: { dias: 12, texto: '«Elena desde Sierra-Uno: tres jornaleros llegaron a las huertas del sur. Contaron que en un refugio de la quebrada les dieron lo que había. Lo que había, gente. Que nunca es poco cuando se da.»' },
    secuela: {
      dias: 28, titulo: 'Los jornaleros vuelven de la cosecha', npc: 'Tres jornaleros',
      icono: EMO + 'objetos/emoji_cable_empalme.png',
      texto: 'Volvieron los tres jornaleros, ahora con paga. Te trajeron tablas buenas de una bodega que desarmaron y, sin preguntar, reforzaron tu cerca.',
      efecto: { tablas: 4, clavos: 4, moral: 1 }
    }
  },
  {
    id: 'maestra',
    quien: 'Una maestra con un costal de libros',
    icono: EMO + 'objetos/emoji_mochila.png',
    texto: 'Una mujer carga un costal lleno de cuadernos y libros viejos. Va de pueblo en pueblo enseñando a leer a los niños a cambio de comida.',
    pide: '«Los libros no se comen, pero alimentan. ¿Me ayuda con algo para el camino?»',
    ecoMucho: { dias: 16, texto: '«[cortina] Desde Los Sauces: una maestra que andaba de pueblo en pueblo abrió una escuelita en el molino. Dice que la comida que le regalaron en la quebrada le alcanzó para quedarse. Ahora hay niños aprendiendo a leer donde antes solo había polvo.»' },
    ecoPoco: { dias: 16, texto: '«Desde Los Sauces: una maestra con un costal de libros sigue de pueblo en pueblo. Manda las gracias a los refugios que comparten lo poco. Dice que cada pan que le dan se convierte en una clase.»' },
    secuela: {
      dias: 40, titulo: 'Una carta de la escuelita', npc: 'La maestra',
      icono: EMO + 'objetos/emoji_mochila.png',
      texto: 'Con la caravana llegó una carta escrita por niños, con dibujos de tu refugio. «Gracias por el pan del camino. Ya sabemos leer tu nombre en el mapa.»',
      efecto: { moral: 3 }
    }
  }
];
