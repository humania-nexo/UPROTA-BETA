/**
 * Service Worker — UPROTA v1.0
 * Caché local-first para funcionamiento 100% offline.
 */

const CACHE_NAME = 'uprota-cache-v11.5';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './favicon.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/logo_sapiensia_clan_192.png',
  './assets/icons/logo_sapiensia_clan_512.png',
  './css/main.css',
  './css/sprites.css',
  './css/torta.css',
  './css/tablon.css',
  './css/refugio.css',
  './css/popups.css',
  './assets/sprites/ui/qr_binance_donacion.png',
  './assets/sprites/avatars/avatar_anigami_44x44.png',
  './assets/sprites/avatars/avatar_nexo_44x44.png',
  './assets/sprites/avatars/avatar_pix_44x44.png',
  './assets/sprites/avatars/avatar_silas_44x44.png',
  './assets/sprites/avatars/avatar_hertz_44x44.png',
  './assets/sprites/avatars/avatar_eter_44x44.png',
  './assets/sprites/avatars/avatar_eter_32x32.png',
  './assets/sprites/avatars/avatar_lumen_44x44.png',
  './assets/sprites/avatars/avatar_claudia_44x44.png',
  './assets/sprites/avatars/avatar_anigami_anim.gif',
  './assets/sprites/avatars/avatar_nexo_anim.gif',
  './assets/sprites/avatars/avatar_pix_anim.gif',
  './assets/sprites/avatars/avatar_silas_anim.gif',
  './assets/sprites/avatars/avatar_hertz_anim.gif',
  './assets/sprites/avatars/avatar_eter_anim.gif',
  './assets/sprites/avatars/avatar_lumen_anim.gif',
  './assets/sprites/avatars/avatar_claudia_anim.gif',
  './assets/sprites/splash_cinematica/splash_frame01_cenital.png',
  './assets/sprites/splash_cinematica/splash_frame02_cenital_remando.png',
  './assets/sprites/splash_cinematica/splash_frame03_giro_orbital_45.png',
  './assets/sprites/splash_cinematica/splash_frame04_perfil_tormenta.png',
  './assets/sprites/splash_cinematica/splash_frame05_cresta_subida.png',
  './assets/sprites/splash_cinematica/splash_frame06_cresta_climax.png',
  './assets/sprites/splash_cinematica/splash_frame07_impact_flash.png',
  './assets/sprites/splash_cinematica/splash_frame08_freeze_shift.png',
  './assets/sprites/splash_cinematica/splash_frame09_isotipo_flat.png',
  './assets/sprites/splash_cinematica/uprota_clan_f01.png',
  './assets/sprites/splash_cinematica/uprota_clan_f02.png',
  './assets/sprites/splash_cinematica/uprota_clan_f03.png',
  './assets/sprites/splash_cinematica/uprota_clan_f04.png',
  './assets/sprites/splash_cinematica/uprota_clan_f05.png',
  './assets/sprites/splash_cinematica/uprota_clan_f06.png',
  './assets/sprites/splash_cinematica/uprota_clan_f07.png',
  './assets/sprites/splash_cinematica/uprota_clan_f08.png',
  './assets/sprites/splash_cinematica/uprota_clan_f09.png',
  './assets/sprites/splash_cinematica/uprota_clan_f10.png',
  './assets/sprites/items/item_bici_expedicion.png',
  './assets/sprites/items/item_trailer_remolque.png',
  './assets/sprites/items/item_cuaderno_naufrago.png',
  './assets/sprites/items/item_hojas_poeta.png',
  './assets/sprites/items/item_placa_dharma.png',
  './assets/sprites/items/item_arnes_carmen.png',
  './assets/sprites/previews/preview_reliquias_trilogia_sapiensia_4x.png',
  './assets/sprites/items/ui_capsula_tiempo_sellada.png',
  './assets/sprites/ui/ui_transporte_bici_trailer_combo.png',
  './assets/sprites/ui/ui_trofeo_festival_farol.png',
  './assets/sprites/ui/ui_emblema_cadena_rota_fiesta.png',
  './assets/sprites/ui/sprite_confeti_frame1.png',
  './assets/sprites/ui/sprite_confeti_frame2.png',
  './assets/sprites/ui/sprite_radio_onda_frame1.png',
  './assets/sprites/ui/sprite_radio_onda_frame2.png',
  './assets/sprites/npcs/npc_lutier_anciano_idle.png',
  './assets/sprites/npcs/npc_perro_cimarron.png',
  './assets/sprites/npcs/npc_el_tuerto_idle.png',
  './assets/sprites/npcs/npc_dona_concha_idle.png',
  './assets/sprites/npcs/npc_valeria_costurera_idle.png',
  './assets/sprites/npcs/npc_katia_mensajera_idle.png',
  './assets/sprites/npcs/npc_elena_radio_idle.png',
  './assets/sprites/npcs/npc_bebe_fitolantro.png',
  './assets/sprites/npcs/npc_nino_raiz_idle.png',
  './js/data/musica_chiptune.js',
  './js/app.js',
  './js/core/db.js',
  './js/core/estado.js',
  './js/core/version.js',
  './js/core/actualizacion.js',
  './js/data/luces_refugio.js',
  './js/core/audio_procedural.js',
  './js/core/emojis_engine.js',
  './js/core/pilares_engine.js',
  './js/core/sendas_engine.js',
  './js/core/cadenas_engine.js',
  './js/core/faros_engine.js',
  './js/mundo/refugio_engine.js',
  './js/mundo/misiones_engine.js',
  './js/mundo/comunicacion.js',
  './js/mundo/sabiduria_diaria.js',
  './js/mundo/cronologia_npcs.js',
  './js/mundo/proyectos_engine.js',
  './js/mundo/eventos_semanales.js',
  './js/core/nombre.js',
  './js/core/conocidos.js',
  './js/mundo/ecos_radio.js',
  './js/data/ecos_catalogo.js',
  './js/data/visitas_necesitadas.js',
  './js/mundo/excedentes.js',
  './js/modulos/modal_visita.js',
  './js/mundo/dilema_lutier.js',
  './js/modulos/modal_lutier.js',
  './js/modulos/modal_libro.js',
  './js/modulos/modal_recordatorio_respaldo.js',
  './js/core/modo_prueba.js',
  './js/core/portadas_libros.js',
  './assets/sprites/libros/obj_apoyo_mutuo_kropotkin.png',
  './assets/sprites/libros/obj_arte_guerra_sun_tzu.png',
  './assets/sprites/libros/obj_arte_prudencia_gracian.png',
  './assets/sprites/libros/obj_biblia.png',
  './assets/sprites/libros/obj_cartas_lucilio_seneca.png',
  './assets/sprites/libros/obj_cinco_anillos_musashi.png',
  './assets/sprites/libros/obj_dhammapada.png',
  './assets/sprites/libros/obj_enquiridion_epicteto.png',
  './assets/sprites/libros/obj_humano_demasiado_humano.png',
  './assets/sprites/libros/obj_tao_te_ching.png',
  './js/core/respaldos.js',
  './js/mundo/lazos.js',
  './js/mundo/cuaderno_refugio.js',
  './js/data/cuaderno_refugio.js',
  './js/data/ilustraciones_eventos.js',
  './assets/sprites/eventos/rincon_royido.png',
  './assets/sprites/eventos/ev_gotera.png',
  './assets/sprites/eventos/ev_zorro.png',
  './assets/sprites/eventos/ev_noche_fria.png',
  './assets/sprites/eventos/ev_chatarreo.png',
  './assets/sprites/eventos/ev_humedad.png',
  './assets/sprites/eventos/ev_huellas_raices.png',
  './assets/sprites/eventos/ev_lluvia_generosa.png',
  './assets/sprites/eventos/ev_caminante.png',
  './assets/sprites/eventos/ev_avispas.png',
  './assets/sprites/eventos/ev_canto_noche.png',
  './assets/sprites/eventos/ev_helada.png',
  './assets/sprites/eventos/ev_pozo_enlodado.png',
  './assets/sprites/eventos/ev_termitas.png',
  './assets/sprites/eventos/ev_biblioteca_inundada.png',
  './assets/sprites/eventos/ev_lona_rasgada.png',
  './assets/sprites/eventos/ev_pinon_trabado.png',
  './assets/sprites/eventos/ev_tormenta_arena.png',
  './assets/sprites/eventos/ev_apagon.png',
  './assets/sprites/eventos/ev_rondas_nocturnas.png',
  './assets/sprites/eventos/ev_rastreadores.png',
  './assets/sprites/eventos/ev_caravana_sal.png',
  './assets/sprites/eventos/ev_prueban_cerca.png',
  './assets/sprites/eventos/ev_pulgon.png',
  './assets/sprites/eventos/ev_sequia_invernadero.png',
  './assets/sprites/eventos/ev_fuerzan_muro.png',
  './assets/sprites/eventos/ev_bebedero.png',
  './assets/sprites/eventos/ev_refugio_vecino.png',
  './js/mundo/sustento.js',
  './js/mundo/dones_pilares.js',
  './js/data/sugerencia_pilar.js',
  './js/modulos/modal_aporte_faro.js',
  './assets/sprites/emojis/habitos/emoji_hacha.png',
  './js/mundo/funciones_tablon.js',
  './js/modulos/modal_lazos.js',
  './js/modulos/modal_funcion_nueva.js',
  './js/modulos/vista_tablon.js',
  './js/modulos/vista_refugio.js',
  './js/modulos/vista_misiones.js',
  './js/modulos/vista_comunicacion.js',
  './js/modulos/vista_hogar.js',
  './js/modulos/lector_libros.js',
  './js/data/biblioteca_lectura.js',
  './js/modulos/modal_sabiduria.js',
  './js/modulos/modal_onboarding.js',
  './js/modulos/modal_info.js',
  './js/modulos/modal_centro_ayuda.js',
  './js/modulos/modo_fiesta.js',
  './js/modulos/splash_screen.js',
  './js/data/items_botin.js',
  './js/data/reliquias_bodega.js',
  './js/data/sabiduria_textos.js',
  './js/data/radio_transmisiones.js',
  './js/data/nombres_de_dios.js',
  './js/data/boletin_pakari.js',
  './js/mundo/boletin_semanal.js',
  './js/mundo/despedida.js',
  './js/modulos/modal_despedida.js',
  './js/data/paquetes_ayuda.js',
  './js/mundo/paquetes_ayuda.js',
  './js/modulos/modal_tratos.js',
  './js/data/dialogos_lutier.js',
  './js/data/frases_estoicas.js',
  './js/data/niveles_refugio.js',
  './js/data/proyectos_refugio.js',
  './js/data/eventos_semanales.js',
  './js/data/cuaderno_naufrago_textos.js',
  './js/data/eventos_ruta_24h.js',
  './js/core/fecha.js',
  './js/modulos/cola_modales.js',
  './js/modulos/modal_modulo_nuevo.js',
  './js/modulos/modal_hidratacion.js',
  './js/mundo/hidratacion.js',
  './js/mundo/modulos_desbloqueo.js',
  './assets/sprites/emojis/emojis_manifest.json',
  './assets/sprites/fondos/bg_yermo_polvo.png',
  './assets/sprites/fondos/bg_chapa_oxidada.png',
  './assets/sprites/fondos/bg_madera_tablas.png',
  './assets/sprites/fondos/bg_noche_estrellada.png',
  './assets/sprites/refugio/cielo/cielo_noche.png',
  './assets/sprites/refugio/cielo/cielo_amanecer.png',
  './assets/sprites/refugio/cielo/cielo_mediodia.png',
  './assets/sprites/refugio/cielo/cielo_crepusculo.png',
  './assets/sprites/refugio/cielo/estrellas_a.png',
  './assets/sprites/refugio/cielo/estrellas_b.png',
  './assets/sprites/refugio/cielo/luna.png',
  './assets/sprites/refugio/cielo/sol.png',
  './assets/sprites/refugio/cielo/nube.png',
  './assets/sprites/refugio/cielo/ave_1.png',
  './assets/sprites/refugio/cielo/ave_2.png',
  './assets/sprites/refugio/mundo/mundo_lvl0.png',
  './assets/sprites/refugio/mundo/mundo_lvl1.png',
  './assets/sprites/refugio/mundo/mundo_lvl2.png',
  './assets/sprites/refugio/mundo/mundo_lvl3.png',
  './assets/sprites/refugio/mundo/mundo_lvl4.png',
  './assets/sprites/refugio/mundo/mundo_lvl5.png',
  './assets/sprites/refugio/mundo/mundo_lvl6.png',
  './assets/sprites/refugio/mundo/mundo_lvl7.png',
  './assets/sprites/refugio/mundo/mundo_lvl8.png',
  './assets/sprites/refugio/mundo/mundo_lvl9.png',
  './assets/sprites/refugio/mundo/mundo_lvl10.png',
  './assets/sprites/refugio/modulo_letrina_alacena.png',
  './assets/sprites/refugio/modulo_filtro_agua.png',
  './assets/sprites/refugio/modulo_horno_solar.png',
  './assets/sprites/refugio/refugio_lvl0_punto_cero.png',
  './assets/sprites/refugio/refugio_lvl1_cajones.png',
  './assets/sprites/refugio/refugio_lvl2_techo.png',
  './assets/sprites/refugio/refugio_lvl3_huerto.png',
  './assets/sprites/refugio/refugio_lvl4_taller.png',
  './assets/sprites/refugio/refugio_lvl5_fortaleza.png',
  './assets/sprites/refugio/refugio_lvl6_taller_restauracion.png',
  './assets/sprites/refugio/refugio_lvl7_enclave_comercial.png',
  './assets/sprites/refugio/refugio_lvl8_complejo_autosustentable.png',
  './assets/sprites/refugio/refugio_lvl9_santuario_comunitario.png',
  './assets/sprites/refugio/refugio_lvl10_ciudadela_libre.png',
  './assets/sprites/refugio/modulo_gallinero.png',
  './assets/sprites/refugio/sprite_gallina_frame1.png',
  './assets/sprites/refugio/sprite_gallina_frame2.png',
  './assets/sprites/refugio/modulo_huerto_cajones.png',
  './assets/sprites/refugio/modulo_fogon_piedras.png',
  './assets/sprites/refugio/sprite_fuego_frame1.png',
  './assets/sprites/refugio/sprite_fuego_frame2.png',
  './assets/sprites/refugio/modulo_mesa_taller.png',
  './assets/sprites/refugio/modulo_bici_generador.png',
  './assets/sprites/refugio/modulo_banco_electrolisis.png',
  './assets/sprites/refugio/modulo_aerogenerador.png',
  './assets/sprites/refugio/modulo_invernadero.png',
  './assets/sprites/refugio/modulo_cisterna.png',
  './assets/sprites/refugio/modulo_alambrado_izq.png',
  './assets/sprites/refugio/modulo_alambrado_der.png',
  './assets/sprites/refugio/modulo_torre_vigia.png',
  './assets/sprites/refugio/modulo_puerta_malla.png',
  './assets/sprites/refugio/modulo_antena_mutil.png',
  './assets/sprites/npcs/don_chui_neutral.png',
  './assets/sprites/npcs/don_chui_hablando.png',
  './assets/sprites/npcs/don_chui_orgulloso.png',
  './assets/sprites/npcs/don_chui_preocupado.png',
  './assets/sprites/ui/frame_panel_metal.png',
  './assets/sprites/ui/btn_madera_normal.png',
  './assets/sprites/ui/btn_madera_pressed.png',
  './assets/sprites/ui/btn_metal_normal.png',
  './assets/sprites/ui/btn_metal_pressed.png',
  './assets/sprites/recursos/recurso_tablas.png',
  './assets/sprites/recursos/recurso_clavos.png',
  './assets/sprites/recursos/recurso_provisiones.png',
  './assets/sprites/recursos/recurso_agua.png',
  './assets/sprites/pilares/pilar_cuerpo.png',
  './assets/sprites/pilares/pilar_mente.png',
  './assets/sprites/pilares/pilar_espiritu.png',
  './assets/sprites/pilares/pilar_taller.png',
  './assets/sprites/pilares/torta_dorada_badge.png',
  './assets/sprites/ui/tab_tablon.png',
  './assets/sprites/ui/tab_refugio.png',
  './assets/sprites/ui/tab_misiones.png',
  './assets/sprites/ui/tab_radio.png',
  './assets/sprites/ui/tab_hogar.png',
  './assets/sprites/ui/ico_info.png',
  './assets/sprites/ui/ico_check_ok.png',
  './assets/sprites/ui/ico_candado.png',
  './assets/sprites/mecanicas/mecanica_senda.png',
  './assets/sprites/mecanicas/mecanica_cimiento.png',
  './assets/sprites/mecanicas/cadena_firme.png',
  './assets/sprites/mecanicas/cadena_tiembla.png',
  './assets/sprites/mecanicas/cadena_rota.png',
  './assets/sprites/mecanicas/faro_apagado.png',
  './assets/sprites/mecanicas/faro_encendido.png',
  './assets/sprites/items/caja_expedicion.png',
  './assets/sprites/items/item_cuchillo_mellado.png',
  './assets/sprites/items/item_cafe_solubil.png',
  './assets/sprites/items/item_cables_cobre.png',
  './assets/sprites/items/item_sal_grano.png',
  './assets/sprites/items/item_yesca_natural.png',
  './assets/sprites/items/item_biblia_don_chui.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // cache: 'reload' evita guardar copias viejas de la caché HTTP del navegador
      // Set: addAll falla entero si hay una ruta repetida (eso impedía instalar el SW)
      cache.addAll([...new Set(ASSETS)].map((url) => new Request(url, { cache: 'reload' })))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          // Los libros descargados viven en su propia caché y no se borran al actualizar la app
          if (k !== CACHE_NAME && !k.startsWith('uprota-libros')) return caches.delete(k);
        })
      );
    })
  );
  self.clients.claim();
});

/**
 * Estrategia "stale-while-revalidate" para archivos propios:
 * responde al instante desde caché (funciona offline) y en segundo plano
 * descarga la versión nueva para la próxima apertura. Antes la caché nunca se
 * actualizaba hasta cambiar CACHE_NAME a mano.
 */
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Los libros completos se descargan solo si la persona quiere (los maneja el lector)
  if (url.pathname.includes('/libros/')) return;
  // "Buscar actualización" (Ayuda) pregunta sin caché: dejarla ir directo a la red
  if (req.cache === 'no-store' || url.searchParams.has('t')) return;

  e.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const enCache = await cache.match(req, { ignoreSearch: true });
      const deRed = fetch(req)
        .then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => null);

      if (enCache) {
        e.waitUntil(deRed);
        return enCache;
      }
      const res = await deRed;
      if (res) return res;
      // Sin red y sin caché: para navegación, devolver la app
      if (req.mode === 'navigate') {
        const index = await cache.match('./index.html');
        if (index) return index;
      }
      return new Response('', { status: 504, statusText: 'Sin conexión' });
    })
  );
});
