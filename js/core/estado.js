/**
 * Gestor Central de Estado Reactivo (Store)
 * Desacoplado, modular y persistente en IndexedDB.
 */

import { DonesEngine } from '../mundo/dones_pilares.js';
import { MotorDB } from './db.js';
import { PilaresEngine } from './pilares_engine.js';
import { NIVELES_REFUGIO } from '../data/niveles_refugio.js';
import { MisionesEngine } from '../mundo/misiones_engine.js';
import { CronologiaEngine } from '../mundo/cronologia_npcs.js';
import { OBJETOS_SABIDURIA } from '../data/sabiduria_textos.js';
import { RELIQUIAS_BODEGA } from '../data/reliquias_bodega.js';
import { EventosSemanalesEngine } from '../mundo/eventos_semanales.js';
import { FuncionesTablonEngine } from '../mundo/funciones_tablon.js';
import { LazosEngine } from '../mundo/lazos.js';
import { DilemaLutierEngine } from '../mundo/dilema_lutier.js';
import { BoletinSemanalEngine } from '../mundo/boletin_semanal.js';
import { DespedidaEngine } from '../mundo/despedida.js';
import { EcosRadioEngine } from '../mundo/ecos_radio.js';
import { ExcedentesEngine } from '../mundo/excedentes.js';
import { ProyectosEngine } from '../mundo/proyectos_engine.js';
import { SustentoEngine } from '../mundo/sustento.js';
import { partidaSinRespaldos, aplanarRespaldos } from './respaldos.js';
import { fechaLocal, diasEntre } from './fecha.js';
import { SabiduriaDiariaEngine } from '../mundo/sabiduria_diaria.js';
import { ModulosEngine } from '../mundo/modulos_desbloqueo.js';
import { evaluarSendaTorta } from './sendas_engine.js';

// Reliquias de la Bodega del Clan en pausa (Director, dic 2026): no se desbloquean ni suman a la Torta
// hasta revisar cómo se obtienen. Cambiar a true para reactivarlas.
export const RELIQUIAS_ACTIVAS = false;

export class EstadoApp {
  static CLAVE_ESTADO = 'uprota_estado_v1';
  static CLAVE_RENACER = 'uprota_renacer_en';

  /** ¿Hubo un Tabula Rasa después de abrir esta pestaña? Si sí, no guardar y recargar. */
  renacioEnOtraPestana() {
    let marca = 0;
    try { marca = Number(localStorage.getItem(EstadoApp.CLAVE_RENACER) || 0); } catch (e) {}
    if (marca > this.cargadoEn && !this.reiniciando) {
      this.reiniciando = true;
      window.location.reload();
    }
    return marca > this.cargadoEn;
  }

  constructor() {
    this.suscriptores = [];
    // Tabula Rasa con varias pestañas abiertas (Director, dic 2026): otra pestaña viva
    // volvía a guardar la partida vieja encima de la nueva. Cada pestaña recuerda cuándo
    // se abrió; si después hubo un renacer, deja de guardar y se recarga.
    this.cargadoEn = Date.now();
    if (typeof window !== 'undefined') {
      window.addEventListener('storage', (e) => {
        if (e.key === EstadoApp.CLAVE_RENACER && e.newValue) this.renacioEnOtraPestana();
      });
    }
    this.datos = this.generarEstadoInicial();
    ProyectosEngine.normalizarEstado(this.datos);
    EventosSemanalesEngine.normalizar(this.datos);
    FuncionesTablonEngine.normalizarEstado(this.datos);
    LazosEngine.normalizar(this.datos);
  }

  generarEstadoInicial() {
    return {
      perfil: {
        nombre: 'Prota',
        ciudad: 'Yermo Central',
        fechaInicio: fechaLocal(),
        diaSupervivencia: 1,
        onboardingCompletado: false
      },
      nivelRefugio: 0,
      recursos: {
        tablas: 5,        // madera procesada (rescatada de ruinas)
        clavos: 10,
        lena: 0,          // madera natural del bosque (fogata, cercos, mangos)
        // Alcanza para los primeros días sin salir (las Misiones abren el día 3):
        // el Director pidió no matar de hambre ni de sed a quien aún no puede buscar.
        provisiones: 7,   // latas comerciales del viejo mundo (1 al día)
        aguaLitros: 12,    // litros de agua embotellada (2 al día)
        moral: 10
      },
      bolsa: {
        tipo: 'Bolsa ecológica rota',
        capacidadKg: 8.0,
        pesoActualKg: 3.5,
        espaciosMax: 6,
        items: [
          { id: 'item_099', nombre: 'Lata de comida comercial', pesoKg: 0.4, cantidad: 3 },
          { id: 'item_001', nombre: 'Clavos oxidados', pesoKg: 0.5, cantidad: 10 },
          { id: 'item_008', nombre: 'Tabla de pino suelta', pesoKg: 1.2, cantidad: 2 },
          { id: 'item_032', nombre: 'Cuchillo de cocina mellado (30%)', pesoKg: 0.2, cantidad: 1 }
        ]
      },
      bioenergia: {
        nivelCarga: 0, // En Nivel 0 no hay generador ni LEDs
        biciGeneradorConstruido: false,
        lucesLedEncendidas: false,
        radioEncendida: false
      },
      comunicacion: {
        fase: 0, // 0: Silencio, 1: Radio onda corta, 2: WAN local
        frecuenciaSintonizada: 104.5,
        estacionesDisponibles: ['104.5 Yermo Libre'],
        transmisionesEscuchadas: []
      },
      sendas: [],
      cimientos: [],
      cadenas: [],
      faros: [],
      diarioNaufrago: [],
      capsulasTiempo: [],
      respaldosAutomaticos: [], // Snapshots automáticos cada 90 días e hitos clave
      taller: null, // Piezas, herramientas y proyectos construidos (ver ProyectosEngine.normalizarEstado)
      manualesDonChui: [], // 'tomo_1', 'tomo_2', 'tomo_3'
      donChuiConocido: false,
      hogarDesbloqueado: false,
      objetosSabiduriaActivos: [], // Se desbloquea en Día 60 con la Biblia (máx. 3)
      objetosSabiduriaInventario: [], // Libros entregados por NPCs a lo largo de la historia
      sabiduriaVistaPorLibro: {}, // { objetoId: 'YYYY-MM-DD' } última lectura mostrada
      eventosPendientes: [], // Visitas de NPC por mostrar al abrir la app
      eventosSemanales: null, // Motor de eventos semanales (ver EventosSemanalesEngine.normalizar)
      lazos: null, // Saludo, cachorro y personas especiales (ver LazosEngine.normalizar)
      funcionesDesbloqueadas: null, // Torta, Cadenas y Faros surgen con la constancia (funciones_tablon.js)
      funcionesPresentadas: null,
      modulosPresentados: ['tablon'], // Pestañas ya presentadas (desbloqueo paulatino)
      audioSilenciado: false,
      avisoAguaFecha: null, // Último día en que se mostró el aviso amable de agua baja
      reliquiasBodegaDesbloqueadas: [], // En pausa: ver RELIQUIAS_ACTIVAS
      sabiduriaVistoHoy: false,
      misionDespachadaHoy: null,        // Misión enviada hoy (en curso)
      informeMisionPendiente: null,     // Informe de expedición listo para ver
      misionRealizadaHoy: false,
      bitacoraPendienteAyer: false,
      fechaUltimaBitacora: fechaLocal(),
      ultimaFechaAcceso: fechaLocal()
    };
  }

  async inicializar() {
    try {
      const guardado = await MotorDB.obtener('estado_app', EstadoApp.CLAVE_ESTADO);
      if (guardado) {
        const base = this.generarEstadoInicial();
        this.datos = { ...base, ...guardado };
        // Mezcla superficial de sub-objetos para que campos nuevos tengan valor por defecto
        ['perfil', 'recursos', 'comunicacion', 'bolsa'].forEach(k => {
          if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
            this.datos[k] = { ...base[k], ...(guardado[k] || {}) };
          }
        });
        SabiduriaDiariaEngine.normalizarEstado(this.datos);
        ModulosEngine.normalizarEstado(this.datos);
        ProyectosEngine.normalizarEstado(this.datos);
        EventosSemanalesEngine.normalizar(this.datos);
        FuncionesTablonEngine.normalizarEstado(this.datos);
        LazosEngine.normalizar(this.datos);
        // Partidas que empezaron con la reserva vieja (4 L, 3 latas): completarla una vez
        // si aún van en los primeros días (v3.18.4).
        if (!this.datos.reservaInicialAjustada) {
          this.datos.reservaInicialAjustada = true;
          if ((this.datos.perfil?.diaSupervivencia || 1) <= 3 && this.datos.recursos) {
            this.datos.recursos.aguaLitros = Math.max(this.datos.recursos.aguaLitros || 0, 10);
            this.datos.recursos.provisiones = Math.max(this.datos.recursos.provisiones || 0, 6);
          }
        }
        aplanarRespaldos(this.datos);
        // Sendas anteriores al historial diario: empiezan a medirse desde hoy (con días de gracia)
        (this.datos.sendas || []).forEach(s => {
          if (!s.historial) { s.historial = {}; s.historialDesde = fechaLocal(); }
        });
        // Íconos de cadenas que apuntaban a archivos inexistentes (versiones anteriores)
        const ICONOS_CORREGIDOS = {
          emoji_celular_alerta: 'emoji_cadena_celular', emoji_reloj_arena: 'emoji_cadena_reloj_arena',
          emoji_cigarro_apagado: 'emoji_cadena_cigarro', emoji_dulce_procesado: 'emoji_cadena_dulce',
          emoji_copa_licor: 'emoji_cadena_copa'
        };
        [...(this.datos.cadenas || []), ...(this.datos.sendas || [])].forEach(item => {
          if (typeof item.icono !== 'string') return;
          Object.entries(ICONOS_CORREGIDOS).forEach(([viejo, nuevo]) => {
            item.icono = item.icono.replace(`/${viejo}.png`, `/${nuevo}.png`);
          });
        });
      } else {
        ProyectosEngine.normalizarEstado(this.datos);
        EventosSemanalesEngine.normalizar(this.datos);
        FuncionesTablonEngine.normalizarEstado(this.datos);
        LazosEngine.normalizar(this.datos);
        await this.guardar();
      }
      this.verificarCambioDeDia();
    } catch (e) {
      console.warn('Iniciando con estado en memoria por error en DB:', e);
    }
    this.notificar();
  }

  /**
   * Revisa si cambió el día local desde el último acceso. Devuelve true si hubo cambio.
   * El Día de Supervivencia avanza por días de calendario reales (no por aperturas).
   */
  verificarCambioDeDia() {
    const hoy = fechaLocal();
    const diasPasados = diasEntre(this.datos.ultimaFechaAcceso, hoy);
    // diasPasados < 0 puede pasar una sola vez al migrar de fechas UTC a locales: se espera al día siguiente.
    if (diasPasados > 0) {
      if (this.datos.perfil.onboardingCompletado) {
        this.datos.bitacoraPendienteAyer = true;
      }
      this.datos.ultimaFechaAcceso = hoy;
      this.datos.perfil.diaSupervivencia = (this.datos.perfil.diaSupervivencia || 1) + diasPasados;
      this.datos.sabiduriaVistoHoy = false;
      // Lazos: cuántos días faltó (Don Chui lo nota en el saludo) y la compañía del cachorro
      LazosEngine.normalizar(this.datos).diasAusente = diasPasados;

      // Si había una misión enviada ayer, resolverla y crear el informe de expedición
      if (this.datos.misionDespachadaHoy) {
        const pilares = this.infoPilares;
        // La fuerza del Cuerpo (sendas) suma kilos; el hacha permite traer troncos
        const informe = MisionesEngine.resolverMision(
          this.datos.misionDespachadaHoy,
          { ...DonesEngine.opcionesMision(this.datos), ...ProyectosEngine.materialesQueFaltan(this.datos) },
          pilares.esDorado
        );
        // Modo historia: con un proyecto en mente, el Prota busca piezas y herramientas
        const busqueda = ProyectosEngine.buscarEnMision(this.datos, this.datos.misionDespachadaHoy);
        if (busqueda.lineas.length > 0) {
          informe.logNarrativo = [...(informe.logNarrativo || []), ...busqueda.lineas];
          informe.hallazgosProyecto = busqueda.hallazgos;
        }
        this.datos.informeMisionPendiente = informe;
        this.datos.misionDespachadaHoy = null;
      }
      this.datos.misionRealizadaHoy = false;

      // Agua y comida del día, ausencias racionadas y mejoras de las obras (ver sustento.js)
      this.datos.lineasSustento = SustentoEngine.pasarDias(this.datos, diasPasados);

      LazosEngine.beneficioDiario(this.datos);

      // Evaluación de triggers y eventos cronológicos (Días 1 a 90+)
      const eventos = CronologiaEngine.evaluarProgreso(this.datos) || [];
      if (eventos.length > 0) {
        this.datos.eventosPendientes = [...(this.datos.eventosPendientes || []), ...eventos];
      }

      // El Lutier (regreso con la orquesta) y los Ecos de Radio de lo que decidiste
      const ecos = [...DilemaLutierEngine.procesar(this.datos), ...EcosRadioEngine.procesar(this.datos), ...BoletinSemanalEngine.procesar(this.datos), ...DespedidaEngine.procesar(this.datos), ...EventosSemanalesEngine.procesarSecuelas(this.datos), ...ExcedentesEngine.procesar(this.datos)];
      if (ecos.length > 0) {
        this.datos.eventosPendientes = [...(this.datos.eventosPendientes || []), ...ecos];
      }

      // Eventos semanales del refugio (aviso un día antes, se resuelven al siguiente)
      const semanales = EventosSemanalesEngine.evaluar(this.datos);
      if (semanales.length > 0) {
        this.datos.eventosPendientes = [...(this.datos.eventosPendientes || []), ...semanales];
      }

      // Verificación de guardados automáticos trimestrales e hitos
      this.verificarSnapshotsTrimestrales();

      this.guardar();
      return true;
    }
    return false;
  }

  async guardar() {
    // Tabula Rasa en curso (aquí o en otra pestaña): no volver a escribir la partida vieja
    if (this.reiniciando || this.renacioEnOtraPestana()) return;
    await MotorDB.guardar('estado_app', EstadoApp.CLAVE_ESTADO, this.datos);
    this.notificar();
  }

  suscribir(fn) {
    this.suscriptores.push(fn);
    fn(this.datos);
  }

  notificar() {
    this.suscriptores.forEach(fn => fn(this.datos));
  }

  // --- MÉTODOS DE MUTACIÓN ---

  get infoPilares() {
    // Mapeo dinámico de objetos de sabiduría activos según catálogo
    const objetosActivosData = (this.datos.objetosSabiduriaActivos || []).map(id => {
      const obj = Object.values(OBJETOS_SABIDURIA).find(o => o.id === id);
      return { id, pilar: obj ? obj.pilar : 'espiritu' };
    });

    // Mapeo dinámico de reliquias de la bodega desbloqueadas (en pausa: no suman)
    const reliquiasData = (RELIQUIAS_ACTIVAS ? (this.datos.reliquiasBodegaDesbloqueadas || []) : []).map(id => {
      const rel = RELIQUIAS_BODEGA[id];
      return { id, pilar: rel ? rel.pilarBeneficio : 'espiritu' };
    });

    // Solo suman las sendas sostenidas (70% en 21 días, con 7 días de gracia al crearlas)
    const hoy = fechaLocal();
    const sendasQueSuman = (this.datos.sendas || []).filter(s => evaluarSendaTorta(s, hoy).suma);
    return PilaresEngine.calcularEquilibrio(sendasQueSuman, [...objetosActivosData, ...reliquiasData]);
  }

  get infoNivelRefugio() {
    return NIVELES_REFUGIO[this.datos.nivelRefugio] || NIVELES_REFUGIO[0];
  }

  async agregarSenda(nombre, pilar, frecuencia = 'diario', horarioObjetivo = 'cualquiera') {
    const limite = this.infoNivelRefugio.maxSendas;
    if (this.datos.sendas.length >= limite) {
      throw new Error(`Tu refugio Nivel ${this.datos.nivelRefugio} solo permite ${limite} sendas activas.`);
    }

    const nuevaSenda = {
      id: `senda_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      nombre,
      pilar, // 'cuerpo', 'mente', 'espiritu', 'taller'
      tipoFrecuencia: frecuencia,
      frecuencia,
      horarioObjetivo,
      fechaCreacion: fechaLocal(),
      diasTotales: 0,
      diasCumplidos: 0,
      diasFallados: 0,
      rachaActual: 0,
      fallosSeguidos: 0,
      cumplidaHoy: false,
      historial: {}
    };

    this.datos.sendas.push(nuevaSenda);
    await this.guardar();
    return nuevaSenda;
  }

  async agregarCadena(nombre) {
    const limite = this.infoNivelRefugio.maxCadenas;
    if (this.datos.cadenas.length >= limite) {
      throw new Error(`Tu refugio Nivel ${this.datos.nivelRefugio} solo permite ${limite} cadenas activas.`);
    }

    const nuevaCadena = {
      id: `cadena_${Date.now()}`,
      nombre,
      fechaCreacion: fechaLocal(),
      diasRegistrados: 0,
      diasLimpiosConsecutivos: 0,
      recaidasConsecutivas: 0,
      totalRecaidas: 0,
      estadoPuente: 'firme',
      reportadaHoy: false
    };

    this.datos.cadenas.push(nuevaCadena);
    await this.guardar();
    return nuevaCadena;
  }

  async agregarFaro(faroObjeto) {
    const limite = this.infoNivelRefugio.maxFaros;
    if (this.datos.faros.length >= limite) {
      throw new Error(`Tu refugio Nivel ${this.datos.nivelRefugio} solo permite ${limite} faros activos.`);
    }

    this.datos.faros.push(faroObjeto);
    await this.guardar();
  }

  async exportarRespaldoJSON() {
    // La copia descargada no lleva los puntos de restauración internos (ver respaldos.js)
    const jsonStr = partidaSinRespaldos(this.datos, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    // Solo letras sin acento, números y guion bajo: con "María" algunos navegadores descartaban el nombre del archivo
    const nombreLimpio = (this.datos.perfil?.nombre || 'refugio')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'refugio';
    const fecha = fechaLocal();
    const nombreArchivo = `uprota_refugio_${nombreLimpio}_${fecha}.json`;

    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Se libera después: en algunos celulares liberar al instante cancela la descarga
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    // Para el recordatorio mensual (modal_recordatorio_respaldo.js): ya hay copia reciente
    this.datos.respaldo = { ...(this.datos.respaldo || {}), ultimaCopia: new Date().toISOString() };
    this.guardar();
    return nombreArchivo;
  }

  async importarRespaldoJSON(contenidoTexto) {
    let datosNuevos;
    try {
      datosNuevos = JSON.parse(contenidoTexto);
    } catch (err) {
      throw new Error('El archivo seleccionado no tiene un formato JSON válido.');
    }

    if (!datosNuevos || typeof datosNuevos !== 'object' || !datosNuevos.perfil) {
      throw new Error('El archivo no es una copia de seguridad válida de UPROTA.');
    }

    // Fusión segura con el estado inicial para preservar integridad si faltaran claves nuevas
    // (Antes usaba una constante ESTADO_INICIAL que no existía: restaurar siempre fallaba.)
    const ESTADO_INICIAL = this.generarEstadoInicial();
    const estadoRestaurado = {
      ...ESTADO_INICIAL,
      ...datosNuevos,
      perfil: { ...ESTADO_INICIAL.perfil, ...datosNuevos.perfil },
      recursos: { ...ESTADO_INICIAL.recursos, ...datosNuevos.recursos },
      bolsa: { ...ESTADO_INICIAL.bolsa, ...datosNuevos.bolsa },
      bioenergia: { ...ESTADO_INICIAL.bioenergia, ...datosNuevos.bioenergia },
      comunicacion: { ...ESTADO_INICIAL.comunicacion, ...datosNuevos.comunicacion }
    };

    // Los puntos de restauración de este celular se conservan; los del archivo se aplanan.
    const puntosLocales = this.datos?.respaldosAutomaticos || [];
    estadoRestaurado.respaldosAutomaticos = puntosLocales.length ? puntosLocales : (estadoRestaurado.respaldosAutomaticos || []);
    this.datos = estadoRestaurado;
    aplanarRespaldos(this.datos);
    ProyectosEngine.normalizarEstado(this.datos);
    EventosSemanalesEngine.normalizar(this.datos);
    FuncionesTablonEngine.normalizarEstado(this.datos);
    LazosEngine.normalizar(this.datos);
    await this.guardar();
    return true;
  }

  verificarSnapshotsTrimestrales() {
    if (!this.datos.respaldosAutomaticos) this.datos.respaldosAutomaticos = [];
    const dia = this.datos.perfil?.diaSupervivencia || 1;

    // Hitos trimestrales: Día 90, 180, 270, 365 y múltiplos
    if ((dia >= 90 && dia % 90 === 0) || dia === 365) {
      const yaExiste = this.datos.respaldosAutomaticos.some(s => s.diaSupervivencia === dia && s.tipo === 'trimestral');
      if (!yaExiste) {
        const estacion = Math.floor(dia / 90) || 1;
        this.crearSnapshotAutomatico(`Snapshot Trimestral — Día ${dia} (Cierre de Estación ${estacion})`, 'trimestral');
      }
    }
  }

  crearSnapshotAutomatico(motivo = 'Respaldo Automático del Refugio', tipo = 'trimestral') {
    if (!this.datos.respaldosAutomaticos) this.datos.respaldosAutomaticos = [];
    const dia = this.datos.perfil?.diaSupervivencia || 1;
    const fecha = fechaLocal();

    const snapshot = {
      id: `snap_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      fecha,
      diaSupervivencia: dia,
      tipo,
      motivo,
      resumen: `Nivel ${this.datos.nivelRefugio} • ${this.datos.sendas?.length || 0} Sendas • ${this.datos.recursos?.tablas || 0} Tablas`,
      datosJSON: partidaSinRespaldos(this.datos) // sin los puntos anteriores (ver respaldos.js)
    };

    // Mantener hasta los últimos 8 snapshots
    this.datos.respaldosAutomaticos.unshift(snapshot);
    if (this.datos.respaldosAutomaticos.length > 8) {
      this.datos.respaldosAutomaticos = this.datos.respaldosAutomaticos.slice(0, 8);
    }
    return snapshot;
  }

  async restaurarSnapshotAutomatico(snapshotId) {
    if (!this.datos.respaldosAutomaticos) return false;
    const snap = this.datos.respaldosAutomaticos.find(s => s.id === snapshotId);
    if (!snap || !snap.datosJSON) {
      throw new Error('No se encontró el punto de restauración solicitado.');
    }
    return this.importarRespaldoJSON(snap.datosJSON);
  }

  descargarSnapshotJSON(snapshotId) {
    if (!this.datos.respaldosAutomaticos) return null;
    const snap = this.datos.respaldosAutomaticos.find(s => s.id === snapshotId);
    if (!snap || !snap.datosJSON) return null;

    const nombreArchivo = `UPROTA_Respaldo_Auto_Dia_${snap.diaSupervivencia}_${snap.fecha}.json`;
    const blob = new Blob([snap.datosJSON], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = nombreArchivo;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // Se libera después: en algunos celulares liberar al instante cancela la descarga
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    return nombreArchivo;
  }

  async guardarEntradaDiario(disparadorId, texto, pilar = 'mente') {
    if (!this.datos.diarioNaufrago) this.datos.diarioNaufrago = [];
    const fecha = fechaLocal();
    const entrada = {
      id: `diario_${Date.now()}`,
      fecha,
      diaSupervivencia: this.datos.perfil?.diaSupervivencia || 1,
      disparadorId,
      texto,
      pilar
    };
    const idx = this.datos.diarioNaufrago.findIndex(e => e.fecha === fecha);
    if (idx >= 0) {
      this.datos.diarioNaufrago[idx] = entrada;
    } else {
      this.datos.diarioNaufrago.unshift(entrada);
    }
    await this.guardar();
    return entrada;
  }

  async crearCapsulaTiempo(tipo, metaDias, texto) {
    if (!this.datos.capsulasTiempo) this.datos.capsulasTiempo = [];
    const capsula = {
      id: `capsula_${Date.now()}`,
      tipo,
      metaDias,
      fechaCreacion: fechaLocal(),
      diaCreacion: this.datos.perfil?.diaSupervivencia || 1,
      diaObjetivo: (this.datos.perfil?.diaSupervivencia || 1) + metaDias,
      texto,
      sellada: true,
      leida: false,
      fechaApertura: null
    };
    this.datos.capsulasTiempo.push(capsula);
    await this.guardar();
    return capsula;
  }

  async abrirCapsulaTiempo(capsulaId) {
    if (!this.datos.capsulasTiempo) return null;
    const capsula = this.datos.capsulasTiempo.find(c => c.id === capsulaId);
    if (capsula) {
      capsula.sellada = false;
      capsula.leida = true;
      capsula.fechaApertura = fechaLocal();
      await this.guardar();
    }
    return capsula;
  }

  async reiniciarProgresoCompleto() {
    this.reiniciando = true;
    try { localStorage.setItem(EstadoApp.CLAVE_RENACER, String(Date.now())); } catch (e) {}
    // Con tiempo límite: si el navegador no responde, igual se recarga.
    const conLimite = (promesa, ms) => Promise.race([promesa, new Promise(r => setTimeout(r, ms))]);
    try {
      // 1) Vaciar las tiendas: funciona aunque haya otra pestaña de UPROTA abierta.
      await conLimite(MotorDB.vaciarTiendas(), 3000);
    } catch (e) {
      console.warn('Error vaciando la base:', e);
    }
    try {
      // 2) Intentar además borrar la base entera, sin quedarse esperando.
      await conLimite(MotorDB.limpiarTodo(), 1500);
    } catch (e) {
      console.warn('Error purgando DB:', e);
    }
    try {
      localStorage.clear();
      sessionStorage.clear();
      // Aviso para las otras pestañas abiertas: que no guarden la partida vieja
      localStorage.setItem(EstadoApp.CLAVE_RENACER, String(Date.now()));
    } catch (e) {}
    window.location.reload();
  }
}

export const estadoApp = new EstadoApp();
