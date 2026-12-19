# UPROTA - Bitácora Diaria de Desarrollo
### Jornada 09: 18 de Diciembre de 2026
**Estudio Indie:** SAPIENSIA Clan (*Sapiens + IA*)  
**Proyecto:** *UPROTA*  
**Hito Principal:** Pulido del primer testeo, un método de marcado que no castiga y el lector con los **10 libros de sabiduría completos**.

---

## 📜 DIRECTIVA DE PROTOCOLO DE IDENTIDAD Y BITÁCORAS
> **Reglas Inquebrantables del Clan:**
> 1. **Soberanía de Rol y Cero Ventriloquía:** Ningún agente asume, responde, emite opiniones ni inventa código o arte a nombre de otro miembro. Cada agente habla y entrega únicamente desde su especialidad.
> 2. **Registro Append-Only:** Registro cronológico vivo y secuencial. Queda prohibido sobreescribir o borrar entradas previas.

---

## 🌟 RESUMEN GENERAL Y ESTADO DE PRODUCCIÓN
Jornada larga de trabajo entre el Director y Claudia (IA coautora del Clan), de la tarde del 18 a la madrugada del 19 (hora de Hermosillo). Se fusionaron y publicaron en uprota.com 14 cambios (PR #1 a #14). La jornada empezó revisando fallas del testeo y terminó con los 10 libros legibles dentro de la app.

> Esta bitácora se escribió el 19 de diciembre, a pedido del Director, con lo que quedó registrado en la conversación y en el repositorio.

---

## 🕒 REGISTRO CRONOLÓGICO DE LA JORNADA (LOG SECUENCIAL)

### 📍 [ENTRADA 01 - REVISIÓN DEL CÓDIGO Y PULIDO DEL TESTEO 1 (CLAUDIA)]
- **Participantes:** Director Anigami Agadni y Claudia.
- **Propuesta:** El Director pidió revisar qué estaba mal construido. Claudia encontró tres problemas: el sonido no se podía apagar, los libros venían desbloqueados desde el inicio y no había zoom. Además el service worker no guardaba la app completa, las fechas usaban hora UTC y las ventanas se encimaban.
- **Ejecutado (PR #1):** caché completa sin conexión, fechas en hora local, cola de ventanas una por una, libros bloqueados hasta la historia (máximo 3 equipados), botón de silencio recordado, pausa al minimizar y zoom con letra legible.

### 📍 [ENTRADA 02 - PRIMEROS DÍAS CLAROS EN EL CELULAR (CLAUDIA)]
- **Decisión del Director:** las pestañas se abren poco a poco. El día 1 solo está el Tablón, el día 2 el Refugio y el día 3 las Misiones; El Hogar llega con el primer libro. Las pestañas no llevan candados: la guía las anuncia.
- **Ejecutado (PR #2):** botones del tutorial siempre visibles en pantallas chicas y un solo botón 🔊 «Calma» para el sonido. También se corrigieron imágenes faltantes.

### 📍 [ENTRADA 03 - LA BIBLIA DE DON CHUI EL DÍA 60 (CLAUDIA)]
- **Decisión del Director:** «Ya habíamos quedado en el día 60.»
- **Ejecutado (PR #3):** Don Chui entrega la Biblia el día 60. Con ella se abren El Hogar y las lecturas diarias.

### 📍 [ENTRADA 04 - AGUA SIN CASTIGO, COMIDA Y TORTA POR PUNTOS (CLAUDIA)]
- **Decisión del Director:** los avisos de agua deben ser amables y también invitar a la persona real a hidratarse. La Torta se calcula por puntos y busca motivar, no castigar.
- **Ejecutado (PR #4, #5, #6):**
  - Avisos de hidratación amables.
  - Las exploraciones ahora dan comida, porque antes ninguna fuente daba provisiones.
  - Nace la lista viva `docs/PENDIENTES.md`.
  - En la Torta, una senda suma solo si cumple el 70% de lo esperado en 21 días, con 7 días de gracia; cada libro equipado suma 1.
  - Las reliquias de la Bodega quedan en pausa, por decisión del Director.

### 📍 [ENTRADA 05 - INVESTIGACIÓN: CÓMO MARCAR HÁBITOS SIN CASTIGAR (CLAUDIA)]
- **Propuesta:** Claudia investigó las apps de hábitos y de recuperación de adicciones más usadas y propuso un método unificado. Documento: https://claude.ai/artifact/71i7da5NjYLRpRaJdDuyzf
- **Decisión del Director:** «Solo va a haber una falla si uno la declara.» Aprobó el método.
- **Ejecutado (PR #7, #8):**
  - El día empieza a las 4 AM.
  - La bitácora de la mañana solo pregunta «¿se te olvidó algo?».
  - Regla de nunca fallar dos veces, con bono de regreso.
  - Las Cadenas cuentan limpias salvo que la persona declare un tropiezo.
  - Un tropiezo no borra los días limpios totales ni la mejor racha.

### 📍 [ENTRADA 06 - LECTOR DE LIBROS, FASE 1 (CLAUDIA)]
- **Decisión del Director:** un lector completo con descarga opcional por libro. Se avanza por fases, con pausa entre cada una. Créditos siempre a quien corresponda. Los libros llegan solo por la historia.
- **Cambios en la lista:** salen Marco Aurelio y el Hagakure; entran el *Dhammapada* y *El apoyo mutuo* de Kropotkin. El criterio del Director fue la utilidad para la gente, no la fama del libro.
- **Ejecutado (PR #9, #10):** lector con página guardada, tamaño de letra y sonido de fondo. Primeros libros listos: la Biblia (Reina-Valera 1909), Gracián, Séneca y Epicteto.

### 📍 [ENTRADA 07 - TRADUCCIONES PROPIAS, FASE 2 (CLAUDIA)]
- **Ejecutado (PR #11):** Claudia tradujo al español *El arte de la guerra* (desde Giles, 1910), el *Tao Te Ching* (desde Legge) y el *Dhammapada* (desde Müller, 1881).
- **Decisión del Director (PR #12):** las traducciones propias llevan licencia CC BY-SA 4.0 y este crédito: «Traducido por Claudia (inteligencia artificial del equipo de SAPIENSIA Clan)». El seudónimo del Director no va en las traducciones porque, en sus palabras, son esfuerzo de Claudia.

### 📍 [ENTRADA 08 - FASE 3: NIETZSCHE, MUSASHI Y KROPOTKIN (CLAUDIA)]
- **Nietzsche:** se usa la edición de La España Moderna, con limpieza automática y aviso de erratas. Lo decidió el Director.
- **Musashi:** se usa la traducción de Elejandría, que el Director encontró en su PDF, con crédito y aviso de retiro. También lo decidió el Director.
- **Kropotkin:** Claudia lo tradujo desde la edición inglesa de 1902, con una nota sobre el lenguaje de la época.
- **Ejecutado (PR #13, #14):** los 10 libros quedaron listos en el lector.

### 📍 [ENTRADA 09 - BORRADOR DEL MODO HISTORIA (CLAUDIA)]
- **Propuesta del Director:** misiones progresivas ligadas al nivel del refugio. La Radio enseñará supervivencia real (fuego, filtrar agua, herramientas) con notas de voz del Director.
- **Estado:** primer borrador en https://claude.ai/artifact/2hH9YCeESD1TREMxw7io2D. Quedó en pausa hasta terminar los libros.

---

## 📬 TABLÓN DE MENSAJES Y ENCARGOS CRUZADOS
- **De Claudia para el Director:** faltan los momentos de entrega de 8 libros dentro de la historia. Hoy solo la Biblia (día 60) y Sun Tzu (día 290) tienen uno.

## 🎯 PRÓXIMOS PASOS
- Modo historia y misiones.
- Entrega de los 8 libros restantes.
- Eventos semanales en el código.

---
*(Las siguientes deliberaciones y aportes de los integrantes del Clan se registrarán a continuación de este punto).*
