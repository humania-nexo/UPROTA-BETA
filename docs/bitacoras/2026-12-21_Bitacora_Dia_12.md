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
