/**
 * Motor de Misiones y Exploración Asíncrona (Resolución al día siguiente)
 * 1 misión despachada por día real. Regresas al amanecer con el informe.
 */

import { ITEMS_BOTIN, CAT_BOTIN } from '../data/items_botin.js';

export class MisionesEngine {
  /**
   * Resuelve una misión enviada el día anterior y produce el informe de bitácora.
   *
   * Salidas (decisión del Director, 19 dic 2026: "hay que decidir si la persona busca
   * tablas o busca comida"). Cada día eliges a qué sales:
   *   tipo_a        → Ruinas: MATERIALES rescatados (tablas = madera procesada, clavos y
   *                   tornillos, objetos sueltos). Poca comida.
   *   tipo_comida   → Huertos y despensas abandonadas: COMIDA.
   *   tipo_b_madera → Bosque: madera NATURAL (leña y troncos). Sin hacha solo ramas;
   *                   con hacha, troncos según lo que puedas cargar. Nunca tablas.
   *   tipo_b_agua   → Riachuelo: AGUA.
   * opciones = DonesEngine.opcionesMision(datos): { capacidadKg (con la fuerza del Cuerpo),
   *   tieneHacha, menosHeridas (0-0.8), hallazgoExtra (Cuerpo fuerte), ingenio (fuerza de Mente) }
   */
  static resolverMision(misionEnCurso, opciones = {}, esDorado = false) {
    const { tipo, destino } = misionEnCurso;
    // Compatibilidad: antes el segundo argumento era la capacidad en kg
    const op = typeof opciones === 'number' ? { capacidadKg: opciones } : (opciones || {});
    const capacidadBolsaKg = op.capacidadKg || 8;

    if (tipo === 'tipo_b_madera') {
      // Un tronco partido pesa ~2 kg; sin hacha solo juntas ramas secas del suelo
      const lena = op.tieneHacha ? Math.max(3, Math.floor(capacidadBolsaKg / 2)) : 2;
      const bayas = Math.random() < 0.5 ? 1 : 0;
      return {
        tipo: 'tipo_b',
        nombreDestino: 'Bosquecito tras el cerro',
        recursosGanados: { lena, provisiones: bayas },
        itemsRecogidos: [],
        itemsDejadosPorPeso: [],
        pesoTotalKg: lena * 2,
        estadoSalud: 'Ileso',
        logNarrativo: [
          'Saliste antes del mediodía bordeando la quebrada seca.',
          op.tieneHacha
            ? `Con el hacha partiste un árbol caído y cargaste ${lena} haces de leña y troncos: todo lo que podías llevar (${capacidadBolsaKg} kg).`
            : `Sin hacha solo pudiste juntar ramas secas del suelo: ${lena} haces de leña. Con un hacha traerías troncos.`,
          bayas ? 'De regreso juntaste un puño de bayas maduras: +1 provisión.' : 'Buscaste bayas, pero los pájaros llegaron primero.',
          'La madera del bosque sirve para el fuego, cercos y paredes rústicas. Las tablas lisas hay que rescatarlas de las ruinas.'
        ]
      };
    }

    if (tipo === 'tipo_comida') {
      const provisiones = Math.random() < 0.9 ? 3 + Math.floor(Math.random() * 2) : 2;
      const lineaComida = [
        'Entre la maleza de un huerto abandonado quedaban calabazas y chiles.',
        'En la despensa de una tienda saqueada, detrás de un estante caído, había frijol y arroz.',
        'Un árbol de mango junto a una casa vacía seguía dando fruta.'
      ][Math.floor(Math.random() * 3)];
      return {
        tipo: 'tipo_b',
        nombreDestino: 'Huertos y despensas abandonadas',
        recursosGanados: { provisiones },
        itemsRecogidos: [],
        itemsDejadosPorPeso: [],
        pesoTotalKg: provisiones * 0.8,
        estadoSalud: 'Ileso',
        logNarrativo: [
          'Saliste a buscar comida, sin distraerte con nada más.',
          lineaComida,
          `Regresaste con ${provisiones} ${provisiones === 1 ? 'ración' : 'raciones'} para la alacena.`
        ]
      };
    }

    if (tipo === 'tipo_b_agua') {
      return {
        tipo: 'tipo_b',
        nombreDestino: 'Riachuelo cercano',
        recursosGanados: { aguaLitros: 8 },
        itemsRecogidos: [],
        itemsDejadosPorPeso: [],
        pesoTotalKg: 8.0,
        estadoSalud: 'Ileso',
        logNarrativo: [
          'Caminaste hacia el cauce bajo del arroyo con tus contenedores.',
          'El agua corría turbia pero constante. Llenaste 8 litros.',
          'Recuerda: el agua del arroyo se filtra y se hierve 5 minutos antes de beber.'
        ]
      };
    }

    // Tipo A: Exploración de ruinas con riesgo y azar
    const heridaRoll = Math.random() * 100;
    // 20% de raspadura; la fuerza del Cuerpo y "Paso Firme" la reducen
    const herido = heridaRoll < 20 * (1 - (op.menosHeridas || 0));
    const estadoSalud = herido ? 'Raspadura en el brazo (-1 Moral)' : 'Ileso y alerta';

    const lootCandidatos = this.generarLootAleatorio(esDorado, op.ingenio || 0, op.hallazgoExtra ? 1 : 0);
    // Ruinas = materiales rescatados: madera ya procesada (tarimas, puertas, muebles rotos)
    // y clavos/tornillos. La comida aquí es suerte; para comer se sale a los huertos.
    // Solo se cargan si hacen falta (ProyectosEngine.materialesQueFaltan); si no, a lo mucho
    // uno que venía a la mano. Sin el dato (partidas viejas), se buscan como antes.
    const buscaTablas = op.buscaTablas !== false;
    const buscaClavos = op.buscaClavos !== false;
    const tablas = buscaTablas ? 1 + Math.floor(Math.random() * 3) : (Math.random() < 0.12 ? 1 : 0);
    const clavos = buscaClavos ? 1 + Math.floor(Math.random() * 3) : (Math.random() < 0.12 ? 1 : 0);
    const provisiones = Math.random() < 0.3 ? 1 : 0;
    const { recogidos, dejados, pesoFinalKg } = this.filtrarPorCapacidadBolsa(lootCandidatos, capacidadBolsaKg);

    const logNarrativo = [
      `Te internaste en las ruinas de ${destino || 'la zona urbana abandonada'}.`,
      herido 
        ? '⚠️ Una viga rota cedió al pasar y te raspaste el brazo, pero lograste asegurar la mochila.'
        : 'Avanzaste con cautela entre los escombros sin alertar a nadie.',
      (buscaTablas || buscaClavos)
        ? `${[tablas ? `Desclavaste ${tablas} ${tablas === 1 ? 'tabla' : 'tablas'} de una puerta y un mueble roto` : '', clavos ? `${tablas ? 'juntaste' : 'Juntaste'} ${clavos} ${clavos === 1 ? 'clavo' : 'clavos y tornillos'}` : ''].filter(Boolean).join(', y ')}.`
        : `No ibas por madera ni por clavos: ya tienes lo que piden tus obras, así que dejaste las tablas donde estaban${tablas || clavos ? ` (solo te trajiste ${[tablas ? `${tablas} tabla` : '', clavos ? `${clavos} clavo` : ''].filter(Boolean).join(' y ')} que venía a la mano)` : ''}.`,
      `Revisaste armarios y cajones. Hallaste ${lootCandidatos.length} objetos que se pueden rescatar.`,
      provisiones > 0 ? 'En una alacena quedaba una lata olvidada: +1 provisión.' : 'Las alacenas estaban vacías: para comer, mejor los huertos.',
      dejados.length > 0
        ? `⚠️ Tu bolsa ecológica llegó al límite (${pesoFinalKg.toFixed(1)}/${capacidadBolsaKg} kg). Tuviste que dejar atrás ${dejados.map(d => d.nombre).join(', ')} por exceso de peso.`
        : `Empacaste todo lo encontrado sin sobrepasar los ${capacidadBolsaKg} kg de tu bolsa.`
    ];

    return {
      tipo: 'tipo_a',
      nombreDestino: destino || 'Casas del sector norte',
      itemsRecogidos: recogidos,
      itemsDejadosPorPeso: dejados,
      pesoTotalKg: pesoFinalKg,
      estadoSalud,
      herido,
      recursosGanados: { tablas, clavos, provisiones },
      logNarrativo
    };
  }

  static generarLootAleatorio(esDorado = false, ingenio = 0, extra = 0) {
    const cantidadItems = Math.floor(Math.random() * 3) + 2 + extra; // 2 a 4 ítems (+1 con mucha fuerza)
    // El ingenio de la Mente mueve el dado hacia lo valioso (hasta 15 puntos)
    const empuje = Math.min(15, 5 * ingenio);
    const loot = [];

    for (let i = 0; i < cantidadItems; i++) {
      const roll = Math.max(0, Math.random() * 100 - empuje);
      let categoriaElegida = CAT_BOTIN.COMUN;

      if (esDorado) {
        if (roll < 30) categoriaElegida = CAT_BOTIN.MUY_RARO;
        else if (roll < 55) categoriaElegida = CAT_BOTIN.RARO;
        else if (roll < 80) categoriaElegida = CAT_BOTIN.POCO_COMUN;
      } else {
        if (roll < 5) categoriaElegida = CAT_BOTIN.MUY_RARO;
        else if (roll < 18) categoriaElegida = CAT_BOTIN.RARO;
        else if (roll < 45) categoriaElegida = CAT_BOTIN.POCO_COMUN;
      }

      const opciones = ITEMS_BOTIN.filter(item => item.categoria === categoriaElegida);
      const seleccionado = opciones[Math.floor(Math.random() * opciones.length)];
      if (seleccionado) {
        loot.push({ ...seleccionado, cantidad: 1 });
      }
    }

    return loot;
  }

  static filtrarPorCapacidadBolsa(itemsCandidatos, capacidadBolsaKg) {
    // Ordenar de mayor a menor valor de trueque
    const ordenados = [...itemsCandidatos].sort((a, b) => (b.valorTrueque || 1) - (a.valorTrueque || 1));

    const recogidos = [];
    const dejados = [];
    let pesoAcumulado = 0;

    for (const item of ordenados) {
      if (pesoAcumulado + item.pesoKg <= capacidadBolsaKg) {
        recogidos.push(item);
        pesoAcumulado += item.pesoKg;
      } else {
        dejados.push(item);
      }
    }

    return {
      recogidos,
      dejados,
      pesoFinalKg: Number(pesoAcumulado.toFixed(2))
    };
  }
}
