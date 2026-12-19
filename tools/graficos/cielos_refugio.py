"""Cielos y vida del diorama del refugio (Claudia, 19 dic 2026).
Genera, en assets/sprites/refugio/cielo/: un cielo por hora del día (bandas en pixel art
con tramado entre bandas), estrellas, luna, sol, nube y ave en dos cuadros.
Uso: python3 tools/graficos/cielos_refugio.py desde la raíz del repo."""
import os, random
from PIL import Image
OUT = 'assets/sprites/refugio/cielo/'
os.makedirs(OUT, exist_ok=True)
W, H = 320, 100   # el cielo cubre la parte alta del mundo (320x176)

CIELOS = {
    'noche':      [(6, 9, 24), (10, 16, 38), (15, 23, 52), (22, 32, 66), (30, 41, 80)],
    'amanecer':   [(49, 46, 99), (110, 66, 120), (196, 98, 105), (241, 150, 96), (253, 205, 120)],
    'mediodia':   [(37, 99, 186), (56, 133, 220), (96, 165, 236), (147, 197, 247), (191, 222, 250)],
    'crepusculo': [(30, 27, 75), (88, 40, 100), (170, 58, 85), (230, 100, 60), (250, 160, 70)],
}

def cielo(bandas):
    im = Image.new('RGBA', (W, H)); px = im.load()
    n = len(bandas); alto = H / n
    for y in range(H):
        i = min(n - 1, int(y / alto)); f = (y - i * alto) / alto
        for x in range(W):
            c = bandas[i]
            # tramado de 2x2 en el último cuarto de cada banda: transición suave sin degradado liso
            if i < n - 1 and f > 0.75 and ((x + y) % 2 == 0 or f > 0.9 and x % 2 == 0):
                c = bandas[i + 1]
            px[x, y] = c + (255,)
    return im

for k, b in CIELOS.items():
    cielo(b).save(OUT + f'cielo_{k}.png')

# Estrellas en dos capas (titilan a destiempo)
for capa in ('a', 'b'):
    random.seed(7 if capa == 'a' else 11)
    im = Image.new('RGBA', (W, H)); px = im.load()
    for _ in range(70):
        x, y = random.randrange(W), random.randrange(int(H * 0.8))
        px[x, y] = (255, 255, 255, random.choice([140, 200, 255]))
    for _ in range(6):  # unas pocas en cruz, más brillantes
        x, y = random.randrange(2, W - 2), random.randrange(2, 50)
        for dx, dy in [(0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)]:
            px[x + dx, y + dy] = (254, 249, 195, 255 if (dx, dy) == (0, 0) else 150)
    im.save(OUT + f'estrellas_{capa}.png')

def dibujo(filas, colores):
    w = max(len(f) for f in filas); im = Image.new('RGBA', (w, len(filas))); px = im.load()
    for y, f in enumerate(filas):
        for x, ch in enumerate(f):
            if ch != '.': px[x, y] = colores[ch]
    return im

dibujo(['..www...', '.wwlww..', 'wwwwwl..', 'wlwww...', 'wwww....', 'wwwww..l', '.wwwwww.', '..wwww..'],
       {'w': (241, 245, 249, 255), 'l': (203, 213, 225, 255)}).save(OUT + 'luna.png')
dibujo(['...yyyy...', '..yYYYYy..', '.yYYYYYYy.', 'yYYYYYYYYy', 'yYYYYYYYYy', 'yYYYYYYYYy', 'yYYYYYYYYy', '.yYYYYYYy.', '..yYYYYy..', '...yyyy...'],
       {'y': (253, 186, 60, 255), 'Y': (254, 240, 138, 255)}).save(OUT + 'sol.png')
dibujo(['.......wwww.............', '.....wwwwwwww...www.....', '..wwwwwwwwwwwwwwwwwww...', '.wwwwwwwwwwwwwwwwwwwwww.', 'lllwwwwwwwwwwwwwwwwwwlll', '.llllllllllllllllllllll.'],
       {'w': (248, 250, 252, 230), 'l': (203, 213, 225, 230)}).save(OUT + 'nube.png')
dibujo(['k...k', '.k.k.', '..k..'], {'k': (30, 41, 59, 255)}).save(OUT + 'ave_1.png')
dibujo(['.....', 'kk.kk', '..k..'], {'k': (30, 41, 59, 255)}).save(OUT + 'ave_2.png')
print('ok')
