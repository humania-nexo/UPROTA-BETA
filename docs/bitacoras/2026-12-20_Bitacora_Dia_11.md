# 📓 Bitácora UPROTA · Jornada 11 · 20 de diciembre de 2026

### 📍 [ENTRADA 1 - EL SONIDO DE LA APERTURA (CLAUDIA)]
- El Director notó que la animación de apertura ya no sonaba.
- Revisé el historial: el código del sonido de la apertura (Hertz) no cambió. Desde la v3.16.0, antes de la radio, el botón 🔊 de la cabecera solo enciende o apaga el sonido, y el silencio se guarda. Si se toca una vez, la app queda muda al abrirla, apertura incluida.
- Arreglo: al tocar el botón sale un aviso breve («Sonido apagado. Toca 🔇 arriba para volver a encenderlo» o «Sonido encendido»), para que nadie lo apague sin darse cuenta.
- Versión 3.18.1.
