// Genera docs/GUIONES_PAKARI_RADIO.md desde los datos del juego (Claudia, 21 dic 2026).
// Uso, desde la raíz del repo: node tools/radio/generar_guiones.mjs > docs/GUIONES_PAKARI_RADIO.md
import * as P from '../../js/data/proyectos_refugio.js';
import { ECOS_CATALOGO } from '../../js/data/ecos_catalogo.js';
import { NOMBRES_DE_DIOS } from '../../js/data/nombres_de_dios.js';
const obras=[P.MESA_TRABAJO,...Object.values(P.PROYECTOS_POR_NIVEL),...P.DEFENSAS,...P.CONSERVAS];
let o=`# Pakari Radio 104.5: guiones para grabar\n\nGenerado desde el código (no editar a mano: los textos viven en \`js/data/proyectos_refugio.js\`, \`js/data/ecos_catalogo.js\`, \`js/data/visitas_necesitadas.js\` y \`js/data/dialogos_lutier.js\`). Guía de voz: https://claude.ai/artifact/Lti6JSuMAMAmDqBQrRGB5M\n\nMarcas: [cortina] música o sonido de entrada · [pausa] respiro · [estática] ruido de radio.\n\n## Presentación del locutor\n\nSe graba una vez: «Les habla Anigami Agadni, siervo…». Luego cada nombre por separado (${NOMBRES_DE_DIOS.length}):\n\n`;
NOMBRES_DE_DIOS.forEach((n,i)=>o+=`${i+1}. ${n.nombre} (${n.cita})\n`);
o+=`\n## Lecciones de taller (${obras.length})\n\n`;
obras.forEach(r=>{ const g=r.ficha?.guionRadio||r.guionRadio; if(g) o+=`### ${r.icono||''} ${r.nombre}\n\n${g}\n\n`; });
o+=`## Ecos de decisiones (${ECOS_CATALOGO.length})\n\n`;
ECOS_CATALOGO.forEach(e=>o+=`### ${e.evento} · ${e.opcion}\n\nSuena a los ${e.dias} días.\n\n${e.texto}\n\n`);
process.stdout.write(o);
