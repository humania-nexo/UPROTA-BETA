// Genera docs/GUIONES_PAKARI_RADIO.md desde los datos del juego (Claudia, 21 dic 2026).
// Uso, desde la raíz del repo: node tools/radio/generar_guiones.mjs > docs/GUIONES_PAKARI_RADIO.md
import * as P from '../../js/data/proyectos_refugio.js';
import { ECOS_CATALOGO } from '../../js/data/ecos_catalogo.js';
import { NOMBRES_DE_DIOS } from '../../js/data/nombres_de_dios.js';
import * as B from '../../js/data/boletin_pakari.js';
import { TRANSMISIONES_RADIO } from '../../js/data/radio_transmisiones.js';
const obras=[P.MESA_TRABAJO,...Object.values(P.PROYECTOS_POR_NIVEL),...P.DEFENSAS,...P.CONSERVAS];
let o=`# Pakari Radio 104.5: guiones para grabar\n\nGenerado desde el código (no editar a mano: los textos viven en \`js/data/proyectos_refugio.js\`, \`js/data/ecos_catalogo.js\`, \`js/data/visitas_necesitadas.js\` y \`js/data/dialogos_lutier.js\`). Guía de voz: https://claude.ai/artifact/Lti6JSuMAMAmDqBQrRGB5M\n\nMarcas: [cortina] música o sonido de entrada · [pausa] respiro · [estática] ruido de radio.\n\n## Presentación del locutor\n\nSe graba una vez: «Les habla Anigami Agadni, siervo…». Luego cada nombre por separado (${NOMBRES_DE_DIOS.length}):\n\n`;
NOMBRES_DE_DIOS.forEach((n,i)=>o+=`${i+1}. ${n.nombre} (${n.cita})\n`);
o+=`\n## Lecciones de taller (${obras.length})\n\n`;
obras.forEach(r=>{ const g=r.ficha?.guionRadio||r.guionRadio; if(g) o+=`### ${r.icono||''} ${r.nombre}\n\n${g}\n\n`; });
o+=`## Ecos de decisiones (${ECOS_CATALOGO.length})\n\n`;
ECOS_CATALOGO.forEach(e=>o+=`### ${e.evento} · ${e.opcion}\n\nSuena a los ${e.dias} días.\n\n${e.texto}\n\n`);
const lista=(t,a)=>{ o+=`### ${t}\n\n`; a.forEach(x=>o+=`- ${x}\n`); o+='\n'; };
o+=`## Boletín semanal (desde el día ${B.DIA_PRIMER_BOLETIN})\n\nOrden: entrada + presentación, el parte, gente ayudando a gente, anuncio, clima y cierre. {veces} = "una vez" o "N veces"; {obra} y {evento} los pone el juego.\n\n`;
lista('Entradas',B.ENTRADAS); lista('Paso al parte',[B.PASO_AL_PARTE]);
Object.entries(B.PARTE_PILAR).forEach(([k,v])=>lista(`El parte: ${k}`,v));
lista('El parte: obra terminada',B.PARTE_OBRA); lista('El parte: evento superado',B.PARTE_EVENTO); lista('El parte: semana quieta',B.PARTE_QUIETO);
lista('Gente ayudando a gente',[B.PASO_COMUNIDAD,...B.BUENAS_NOTICIAS.map(n=>n.texto)]);
lista('Anuncios',[B.PASO_ANUNCIO,...B.ANUNCIOS]); lista('Clima',B.CLIMA); lista('Cierres',B.CIERRES);
o+=`## Transmisiones del Clan (${TRANSMISIONES_RADIO.length})\n\n`;
TRANSMISIONES_RADIO.forEach(t=>o+=`### ${t.numero}. ${t.titulo}\n\nVoz: ${t.locutor} · ${t.duracionAprox}\n\n${t.transcripcion}\n\n`);
process.stdout.write(o);
