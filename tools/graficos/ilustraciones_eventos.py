"""Ilustraciones 128x96 de los eventos semanales (idea del Director, dic 2026).
Dibujadas por Claudia (IA del equipo de SAPIENSIA Clan) con la paleta de las escenas
del refugio de Pix: cielos azul pizarra, tierras café oscuro, sin contorno y con
sombra en dos tonos. Los Verdes nunca se muestran claros (solo huellas o siluetas).

Uso, desde la raíz del repo:  python3 tools/graficos/ilustraciones_eventos.py
Sale en assets/sprites/eventos/<id>.png
"""
import math, os, random
from PIL import Image

OUT = 'assets/sprites/eventos/'
W, H = 128, 96

# Paleta: la de Pix para emojis + los tonos de tierra y cielo de sus escenas
C = dict(
    cielo0=(15, 23, 42), cielo1=(30, 41, 59), cielo2=(51, 65, 85), niebla=(71, 85, 105),
    t0=(22, 14, 9), t1=(31, 21, 14), t2=(39, 27, 19), t3=(56, 37, 27), gris_t=(30, 27, 24),
    mad0=(69, 26, 3), mad1=(120, 53, 15), mad2=(146, 64, 14), mad3=(180, 83, 9), ocre=(217, 119, 6),
    amar=(252, 211, 77), amar2=(253, 224, 71), crema=(254, 240, 138), blanco=(241, 245, 249),
    gris0=(71, 85, 105), gris1=(100, 116, 139), gris2=(148, 163, 184), gris3=(203, 213, 225), piedra=(120, 113, 108),
    azul0=(7, 89, 133), azul1=(2, 132, 199), azul2=(56, 189, 248), azul3=(125, 211, 252), hielo=(224, 242, 254),
    rojo=(239, 68, 68), rojo2=(185, 28, 28), naranja=(234, 88, 12), naranja2=(249, 115, 22),
    verde0=(26, 46, 5), verde1=(63, 98, 18), verde2=(77, 124, 15), verde3=(132, 204, 22),
)


class Lienzo:
    def __init__(self, fondo='cielo0'):
        self.im = Image.new('RGB', (W, H), C[fondo]); self.px = self.im.load()

    def p(self, x, y, c):
        if 0 <= x < W and 0 <= y < H: self.px[int(x), int(y)] = C[c] if isinstance(c, str) else c

    def rect(self, x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1): self.p(x, y, c)

    def degradado(self, y0, y1, colores):
        """Bandas con tramado de 2 px entre colores (como los cielos de Pix)."""
        n = len(colores) - 1
        for y in range(y0, y1 + 1):
            t = (y - y0) / max(1, y1 - y0) * n
            i = min(int(t), n - 1); f = t - i
            for x in range(W):
                usa_sig = f > 0.5 if (x + y) % 2 == 0 else f > 0.75
                self.p(x, y, colores[i + 1] if usa_sig else colores[i])

    def elipse(self, cx, cy, rx, ry, c):
        for y in range(int(cy - ry), int(cy + ry) + 1):
            for x in range(int(cx - rx), int(cx + rx) + 1):
                if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1: self.p(x, y, c)

    def linea(self, x0, y0, x1, y1, c):
        n = max(abs(x1 - x0), abs(y1 - y0), 1)
        for i in range(n + 1): self.p(round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n), c)

    def tablas_pared(self, x0, y0, x1, y1, base='mad0', sombra='t1', ancho=6):
        """Pared de tablas verticales con juntas oscuras y vetas."""
        for x in range(x0, x1 + 1):
            junta = (x - x0) % ancho == 0
            for y in range(y0, y1 + 1):
                self.p(x, y, sombra if junta else base)
        rnd = random.Random(x0 * 7 + y0)
        for _ in range((x1 - x0) * (y1 - y0) // 40):
            x = rnd.randint(x0, x1); y = rnd.randint(y0, y1)
            if (x - x0) % ancho: self.p(x, y, 't2')

    def suelo(self, y0, tonos=('t1', 't0', 't2')):
        rnd = random.Random(y0)
        for y in range(y0, H):
            for x in range(W):
                self.p(x, y, tonos[0] if rnd.random() < 0.7 else rnd.choice(tonos[1:]))

    def estrellas(self, n, y_max, semilla=3):
        rnd = random.Random(semilla)
        for _ in range(n):
            self.p(rnd.randrange(W), rnd.randrange(y_max), rnd.choice(['gris2', 'gris3', 'blanco']))

    def luz(self, cx, cy, r, color=(253, 224, 71), fuerza=0.35):
        """Halo cálido: mezcla el color sobre lo que hay, en anillos tramados."""
        for y in range(int(cy - r), int(cy + r) + 1):
            for x in range(int(cx - r), int(cx + r) + 1):
                if not (0 <= x < W and 0 <= y < H): continue
                d = math.hypot(x - cx, y - cy) / r
                if d > 1: continue
                a = fuerza * (1 - d)
                if (x + y) % 2 and d > 0.6: continue
                o = self.px[x, y]
                self.px[x, y] = tuple(int(o[i] + (color[i] - o[i]) * a) for i in range(3))

    def guardar(self, nombre):
        os.makedirs(OUT, exist_ok=True); self.im.save(OUT + nombre + '.png')


# ---------------------------------------------------------------- escenas

def raton(L, x, y, mira=1):
    """Ratón de 7x4 visto de lado (mira=1 a la derecha)."""
    forma = ['..gg...', '.ggggg.', 'gggggGo', '.k..k..']
    for j, fila in enumerate(forma):
        for i, ch in enumerate(fila):
            xx = x + (i if mira == 1 else 6 - i)
            if ch == 'g': L.p(xx, y + j, 'gris1')
            elif ch == 'G': L.p(xx, y + j, 'gris2')
            elif ch == 'o': L.p(xx, y + j, 'rojo')
            elif ch == 'k': L.p(xx, y + j, 'gris0')
    # cola
    for i in range(5): L.p(x - 1 - i if mira == 1 else x + 7 + i, y + 2 + (i // 2), 'gris2')


def rincon_royido():
    """Día 7: los ratones se metieron al costal de provisiones."""
    L = Lienzo('t0')
    L.tablas_pared(0, 0, 127, 62, base='mad0', sombra='t1')
    # viga y sombra arriba
    L.rect(0, 0, 127, 5, 't1'); L.rect(0, 6, 127, 7, 'mad1')
    # suelo de tierra
    L.suelo(63, ('t2', 't1', 't3'))
    L.rect(0, 63, 127, 63, 't0')
    # costal roído (centro)
    # costal de yute: ancho abajo, cuello amarrado arriba, con pliegues
    for y in range(50, 85):
        t = (y - 50) / 34
        mitad = int(6 + 16 * min(1, t * 1.6) - (3 if y > 80 else 0))
        for x in range(60 - mitad, 60 + mitad + 1):
            luz = (x - (60 - mitad)) / (2 * mitad + 1)
            c = 'ocre' if luz < 0.22 and y < 76 else 'mad3' if luz < 0.6 else 'mad2' if luz < 0.85 else 'mad1'
            L.p(x, y, c)
    for y in range(52, 82, 2):  # trama del yute
        for x in range(42, 80, 4): 
            xx = x + (y // 2) % 2
            if L.px[xx, y] in (C['mad3'], C['ocre']): L.p(xx, y, 'mad2')
    L.linea(52, 64, 50, 80, 'mad2'); L.linea(66, 62, 70, 80, 'mad2')  # pliegues
    L.rect(53, 47, 67, 50, 'mad3'); L.rect(55, 44, 65, 47, 'ocre'); L.p(57, 43, 'mad3'); L.p(62, 43, 'mad3')  # boca del costal
    L.rect(52, 50, 68, 51, 'mad0')  # amarre de mecate
    L.elipse(76, 76, 5, 4, 't0'); L.p(72, 74, 'mad2'); L.p(80, 78, 'mad2')  # agujero roído
    # frijol y maíz desparramados
    rnd = random.Random(7)
    for _ in range(70):
        x = int(rnd.gauss(86, 9)); y = int(rnd.gauss(82, 4))
        if y > 70: L.p(x, y, rnd.choice(['amar', 'ocre', 'mad1', 'crema']))
    # lata volcada a la izquierda
    L.rect(18, 76, 32, 84, 'gris1'); L.rect(18, 76, 32, 77, 'gris3'); L.rect(18, 83, 32, 84, 'gris0')
    L.elipse(33, 80, 2, 4, 't0')
    # ratones
    raton(L, 88, 77, 1); raton(L, 100, 84, -1); raton(L, 40, 86, 1)
    # rayo de luz por una junta de la pared
    for y in range(8, 63):
        for dx in range(3):
            x = 96 + dx + (y - 8) // 4
            if (x + y) % 2 == 0: L.p(x, y, 'mad3')
    L.luz(108, 70, 26, fuerza=0.25)
    L.guardar('rincon_royido')


def gotera():
    """Nivel 0: una gotera cae justo sobre el saco de dormir."""
    L = Lienzo('t0')
    L.tablas_pared(0, 14, 127, 60, base='mad0', sombra='t1')
    # techo de lámina en diagonal con un hueco
    for x in range(W):
        y_techo = 14 - x // 12
        for y in range(0, y_techo + 4): L.p(x, y, 'gris0' if (x // 4) % 2 else 'gris1')
    L.rect(70, 0, 76, 11, 't0')  # hueco
    # lluvia que se ve por el hueco
    for y in range(0, 10, 3): L.p(72, y, 'azul3'); L.p(74, y + 1, 'azul2')
    L.suelo(61, ('t1', 't0', 't2'))
    # saco de dormir (verde militar) con bulto de almohada
    L.elipse(70, 72, 34, 8, 'verde1'); L.elipse(66, 70, 30, 6, 'verde2')
    L.rect(40, 70, 46, 74, 'verde0')  # cierre
    L.elipse(40, 68, 8, 5, 'gris2'); L.elipse(39, 67, 6, 3, 'gris3')  # almohada de tela
    # mancha mojada y charco
    L.elipse(73, 71, 7, 3, 'verde0'); L.elipse(73, 80, 12, 3, 'azul0'); L.elipse(72, 80, 8, 2, 'azul1')
    L.p(68, 79, 'azul3'); L.p(77, 80, 'azul3')
    # gotas cayendo en línea
    for y in (20, 34, 48, 60):
        L.p(73, y, 'azul3'); L.p(73, y + 1, 'azul2'); L.p(73, y + 2, 'azul1')
    # salpicadura
    for dx, dy in ((-3, -2), (3, -2), (-5, 0), (5, 0)): L.p(73 + dx, 69 + dy, 'azul3')
    # cubeta vacía a un lado, sin usar todavía
    L.rect(100, 70, 112, 82, 'gris1'); L.rect(100, 70, 112, 71, 'gris3'); L.rect(110, 72, 112, 82, 'gris0')
    L.linea(99, 68, 106, 63, 'gris2'); L.linea(106, 63, 113, 68, 'gris2')
    L.guardar('ev_gotera')


def zorro():
    """Nivel 1: de noche, un zorro se lleva comida y huye junto a la cerca."""
    L = Lienzo()
    L.degradado(0, 60, ['cielo0', 'cielo1', 'cielo2'])
    L.estrellas(40, 40)
    L.elipse(100, 16, 7, 7, 'gris3'); L.elipse(102, 15, 6, 6, 'cielo1')  # luna menguante
    # cerro al fondo
    for x in range(W):
        h = 52 + int(5 * math.sin(x / 13) + 3 * math.sin(x / 5))
        for y in range(h, 64): L.p(x, y, 'cielo2' if y < h + 2 else 'gris0' if y < h + 5 else 'gris_t')
    L.suelo(64, ('t1', 't0', 't2'))
    # cerca de palos
    for x in range(6, 128, 14):
        L.rect(x, 48, x + 2, 72, 'mad0'); L.rect(x, 48, x, 72, 'mad1')
    L.rect(0, 54, 127, 55, 'mad0'); L.rect(0, 64, 127, 65, 'mad0')
    # zorro corriendo, dibujado a 2x para que se lea en el celular
    cuerpo = [
        '...........o.o.....',
        '..........ooooo....',
        '...oooooooooooowk..',
        '.ooooooooooooww....',
        'oooooooooooooo.....',
        'o..oo......oo......',
        '..o..o....o..o.....',
    ]
    x0, y0 = 40, 64
    for j, fila in enumerate(cuerpo):
        for i, ch in enumerate(fila):
            col = {'o': 'naranja' if j < 2 else 'mad3' if j < 4 else 'mad2', 'w': 'crema', 'k': 't0'}.get(ch)
            if col: L.rect(x0 + 2 * i, y0 + 2 * j, x0 + 2 * i + 1, y0 + 2 * j + 1, col)
    L.elipse(33, 70, 9, 4, 'mad3'); L.elipse(26, 70, 3, 3, 'crema')  # cola esponjada
    L.rect(62, 67, 63, 68, 'amar2')  # ojo que brilla
    L.rect(72, 69, 79, 76, 'gris2'); L.rect(72, 69, 79, 70, 'gris3'); L.p(75, 72, 'rojo')  # bolsita robada
    L.luz(62, 68, 6, fuerza=0.4)
    # rastro de comida tirada
    for i, x in enumerate(range(84, 124, 6)): L.rect(x, 80 + (i % 2), x + 1, 81 + (i % 2), 'amar')
    # huellas
    for x in range(4, 24, 6): L.p(x, 82, 't3'); L.p(x + 2, 84, 't3')
    L.guardar('ev_zorro')


def noche_fria():
    """Nivel 1: la noche más fría. Escarcha, aliento y un fuego pequeño."""
    L = Lienzo()
    L.degradado(0, 58, ['cielo0', 'cielo0', 'cielo1'])
    L.estrellas(70, 50, semilla=11)
    L.elipse(24, 14, 6, 6, 'hielo'); L.elipse(24, 14, 4, 4, 'blanco')
    # suelo con escarcha
    L.suelo(58, ('gris_t', 't1', 'gris0'))
    rnd = random.Random(5)
    for _ in range(90):
        x = rnd.randrange(W); y = rnd.randrange(58, H)
        L.p(x, y, rnd.choice(['gris2', 'gris1', 'azul3']))
    for x in range(0, W, 3): L.p(x, 58, 'gris2')
    # refugio (lona sobre palos) a la derecha
    for y in range(30, 62):
        x_izq = 84 - (y - 30) // 2; x_der = 120 + (y - 30) // 4
        for x in range(x_izq, x_der): L.p(x, y, 'gris1' if x - x_izq < 4 else 'gris0' if (x - x_izq) % 9 else 'cielo2')
    L.rect(98, 46, 108, 61, 't0')  # entrada de la lona
    L.linea(84, 30, 120, 30, 'hielo')  # escarcha en la lona
    # figura sentada envuelta en manta (silueta, de espaldas)
    L.elipse(58, 62, 9, 11, 'rojo2'); L.elipse(57, 60, 7, 8, 'naranja')  # manta
    L.elipse(58, 49, 4, 4, 'mad0')  # cabeza
    L.rect(52, 66, 64, 72, 'rojo2')
    # aliento
    for i, (dx, dy) in enumerate(((5, -3), (8, -5), (11, -6), (14, -8))):
        L.p(62 + dx, 49 + dy, 'gris3' if i < 2 else 'gris2')
    # fogata pequeña y su luz
    L.elipse(40, 74, 6, 2, 't0')
    for x, y, c in ((40, 66, 'amar2'), (39, 67, 'amar'), (41, 67, 'amar'), (38, 69, 'naranja2'),
                    (40, 68, 'crema'), (42, 69, 'naranja2'), (39, 70, 'naranja'), (41, 70, 'naranja'), (40, 71, 'rojo')):
        L.p(x, y, c)
    L.linea(34, 74, 46, 72, 'mad1'); L.linea(34, 72, 46, 74, 'mad0')
    L.luz(40, 69, 30, color=(249, 115, 22), fuerza=0.45)
    L.guardar('ev_noche_fria')


def persona(L, x, y, ropa='azul0', ropa2='azul1', piel='mad2', mira=1, mochila=None):
    """Figura de pie de 9x20 (silueta sencilla, sin cara)."""
    L.elipse(x + 4, y + 2, 3, 3, piel)                      # cabeza
    L.rect(x + 1, y + 6, x + 7, y + 13, ropa)               # torso
    L.rect(x + (5 if mira == 1 else 1), y + 6, x + (7 if mira == 1 else 3), y + 13, ropa2)
    L.rect(x + 2, y + 14, x + 3, y + 20, 'gris0'); L.rect(x + 5, y + 14, x + 6, y + 20, 'gris0')  # piernas
    if mochila: L.rect(x + (-2 if mira == 1 else 8), y + 7, x + (0 if mira == 1 else 10), y + 12, mochila)


def chatarreo():
    """Nivel 2: en el cruce, un chatarrero cansado y la bobina de cobre marcada."""
    L = Lienzo()
    L.degradado(0, 50, ['cielo2', 'gris1', 'gris2'])        # tarde nublada
    L.elipse(30, 22, 9, 9, 'ocre'); L.elipse(30, 22, 7, 7, 'amar')
    for x in range(W):                                       # ruinas al fondo
        h = 40 + (8 if (x // 14) % 3 == 0 else 3 if (x // 9) % 2 else 0)
        for y in range(h, 58): L.p(x, y, 'gris0' if y > h else 'gris1')
    for x in range(10, 120, 23): L.rect(x, 44, x + 3, 48, 'cielo1')  # ventanas vacías
    L.suelo(58, ('t2', 't1', 't3'))
    for x in range(0, W, 8): L.rect(x, 74, x + 4, 74, 'gris_t')      # el cruce
    # carrito de chatarra
    L.rect(70, 62, 98, 72, 'gris0'); L.rect(70, 62, 98, 63, 'gris2')
    L.elipse(75, 75, 3, 3, 't0'); L.elipse(93, 75, 3, 3, 't0')
    L.linea(66, 56, 72, 62, 'gris1')                          # manija
    for i, c in enumerate(['gris1', 'piedra', 'gris2', 'mad1']): L.rect(73 + i * 6, 57 - (i % 2) * 2, 77 + i * 6, 62, c)
    # bobina de cobre con la cruz
    L.elipse(52, 72, 8, 6, 'naranja'); L.elipse(52, 72, 6, 4, 'mad3'); L.elipse(52, 72, 2, 2, 't0')
    for i in range(-3, 4): L.p(52 + i, 66 + i // 2, 'blanco'); L.p(52 + i, 66 - i // 2, 'blanco')
    # chatarrero sentado, cansado
    persona(L, 102, 52, ropa='mad1', ropa2='mad2', mira=-1)
    L.rect(100, 50, 110, 51, 'mad0')                          # sombrero
    # tu cantimplora ofrecida
    L.rect(38, 62, 42, 70, 'verde1'); L.rect(39, 60, 41, 61, 'gris2')
    L.guardar('ev_chatarreo')


def humedad():
    """Nivel 2: el almacén suda y aparece moho en una esquina."""
    L = Lienzo('t0')
    L.tablas_pared(0, 0, 127, 66, base='mad0', sombra='t1')
    L.suelo(67, ('t1', 't0', 't2'))
    # gotas de condensación en la pared
    rnd = random.Random(21)
    for _ in range(40):
        x = rnd.randrange(W); y = rnd.randrange(4, 60)
        L.p(x, y, 'azul0'); L.p(x, y + 1, 'gris1')
    # repisa con frascos y costal
    L.rect(14, 36, 112, 38, 'mad2'); L.rect(14, 39, 112, 39, 't1')
    for i, x in enumerate(range(20, 60, 10)):
        L.rect(x, 26, x + 6, 35, 'gris2' if i % 2 else 'gris3'); L.rect(x, 24, x + 6, 25, 'mad1')
        L.rect(x + 1, 30, x + 5, 34, ['amar', 'rojo2', 'verde2', 'ocre'][i])
    L.elipse(80, 31, 10, 6, 'mad3'); L.elipse(78, 29, 7, 4, 'ocre')
    # mancha de moho creciendo en la esquina
    for r, c in ((14, 'gris1'), (10, 'gris2'), (6, 'gris3'), (3, 'blanco')):
        for _ in range(r * 9):
            ang = rnd.random() * 6.28; d = rnd.random() * r
            L.p(114 + d * math.cos(ang), 14 + d * math.sin(ang) * 0.8, c)
    for _ in range(12): L.p(rnd.randint(100, 120), rnd.randint(28, 34), 'gris2')  # ya baja a la repisa
    # cubeta de ceniza al pie
    L.rect(30, 74, 44, 86, 'gris1'); L.rect(30, 74, 44, 75, 'gris3'); L.elipse(37, 74, 6, 2, 'gris2')
    L.guardar('ev_humedad')


def huellas_raices():
    """Nivel 2 (los Verdes, sin mostrarlos): huellas ramificadas que van al agua."""
    L = Lienzo()
    L.degradado(0, 40, ['cielo1', 'cielo2', 'niebla'])       # amanecer con neblina
    for x in range(W):
        h = 30 + int(4 * math.sin(x / 9))
        for y in range(h, 44): L.p(x, y, 'gris0' if (x + y) % 3 else 'niebla')
    L.suelo(44, ('t2', 't3', 't1'))
    # arroyo a la derecha
    for y in range(44, H):
        x0 = 92 + int(6 * math.sin(y / 8)) - (y - 44) // 3
        for x in range(x0, W): L.p(x, y, 'azul0' if (x + y) % 7 else 'azul1')
        L.p(x0, y, 'gris1')
    # carrizos
    for x in range(84, 128, 5): L.linea(x, 44, x + 1, 34 - (x % 3) * 2, 'verde1')
    # huellas: tres «dedos» largos que se ramifican, en fila hacia el agua
    def huella(cx, cy, flip):
        L.elipse(cx, cy - 3, 7, 7, 't3')                     # lodo removido alrededor
        for dx in (0, 1):
            L.linea(cx + dx, cy, cx - 3 + dx, cy - 7, 't0'); L.linea(cx + dx, cy, cx + 4 + dx, cy - 6, 't0'); L.linea(cx + dx, cy, cx + dx, cy - 8, 't0')
            L.linea(cx + dx, cy, cx - flip + dx, cy + 3, 't0')
        L.p(cx - 4, cy - 9, 't0'); L.p(cx - 2, cy - 10, 't0'); L.p(cx + 6, cy - 7, 't0'); L.p(cx + 5, cy - 9, 't0'); L.p(cx + 1, cy - 10, 't0')
    for i in range(6):
        huella(14 + i * 13, 90 - i * 6 + (3 if i % 2 else 0), 1 if i % 2 else -1)
    # pequeñas raíces / brotes donde pisaron
    for i in range(6):
        L.p(16 + i * 13, 88 - i * 6, 'verde2'); L.p(17 + i * 13, 87 - i * 6, 'verde3')
    L.guardar('ev_huellas_raices')


def lluvia_generosa():
    """Nivel 2: aguacero que llena todos los recipientes."""
    L = Lienzo()
    L.degradado(0, 52, ['gris_t', 'cielo1', 'gris0'])
    rnd = random.Random(9)
    for _ in range(14):                                       # nubes densas
        L.elipse(rnd.randrange(W), rnd.randrange(0, 18), rnd.randint(10, 22), rnd.randint(4, 8), rnd.choice(['gris0', 'cielo1', 'gris1']))
    L.suelo(58, ('t1', 't0', 'gris_t'))
    # refugio a la izquierda con canaleta
    L.tablas_pared(4, 30, 50, 66, base='mad0', sombra='t1')
    for x in range(0, 56):
        L.p(x, 28 + x // 14, 'gris1'); L.p(x, 29 + x // 14, 'gris0')
    L.rect(46, 32, 56, 34, 'gris2')                           # canaleta
    for y in range(35, 66, 2): L.p(55, y, 'azul3')           # chorro
    # recipientes llenándose
    for x, ancho, alto, col in ((52, 10, 12, 'gris1'), (70, 12, 10, 'azul0'), (88, 8, 14, 'verde1'), (104, 14, 8, 'gris2')):
        L.rect(x, 78 - alto, x + ancho, 78, col); L.rect(x + 1, 78 - alto + 2, x + ancho - 1, 78 - alto + 3, 'azul2')
    # charcos
    for cx in (30, 80, 118): L.elipse(cx, 86, 9, 2, 'azul0')
    # lluvia
    for _ in range(120):
        x = rnd.randrange(W); y = rnd.randrange(H)
        L.p(x, y, 'gris2'); L.p(x, y + 1, 'azul3')
    L.guardar('ev_lluvia_generosa')


def caminante():
    """Nivel 3: alguien descalzo viene despacio por el camino de la quebrada."""
    L = Lienzo()
    L.degradado(0, 46, ['naranja', 'ocre', 'mad3'])        # atardecer
    L.elipse(96, 40, 10, 10, 'amar2')
    for x in range(W):                                       # cerros
        h = 38 + int(6 * math.sin(x / 15) + 3 * math.cos(x / 6))
        for y in range(h, 52): L.p(x, y, 'mad1' if y < h + 3 else 'mad0')
    L.suelo(52, ('t3', 't2', 'mad0'))
    # camino que se pierde en el horizonte
    for y in range(52, H):
        mitad = 2 + (y - 52) * 0.9; cx = 64 + (y - 52) * 0.3
        for x in range(int(cx - mitad), int(cx + mitad) + 1): L.p(x, y, 'mad1' if (x + y) % 4 else 'mad2')
    # caminante a contraluz, pequeño en la distancia, con morral y bastón
    x, y = 62, 50
    L.elipse(x + 2, y, 2, 2, 't0'); L.rect(x, y + 2, x + 4, y + 9, 't0'); L.rect(x - 2, y + 3, x - 1, y + 7, 't1')
    L.p(x + 1, y + 10, 't0'); L.p(x + 3, y + 11, 't0'); L.p(x + 1, y + 11, 't0')
    L.linea(x + 6, y + 2, x + 7, y + 12, 'mad0')
    # sombra larga hacia el frente
    for i in range(14): L.p(x + 2 - i // 4, y + 12 + i, 't1')
    # arbusto seco y piedra al frente
    L.elipse(18, 84, 10, 5, 'mad0'); L.elipse(16, 82, 7, 3, 'mad1')
    L.elipse(108, 88, 8, 4, 'piedra'); L.elipse(106, 87, 6, 2, 'gris1')
    L.guardar('ev_caminante')


def avispas():
    """Nivel 3: un nido de avispas en la viga, de noche, con humo de salvia."""
    L = Lienzo('t0')
    L.tablas_pared(0, 18, 127, 74, base='mad0', sombra='t1')
    L.rect(0, 10, 127, 17, 'mad1'); L.rect(0, 10, 127, 11, 'mad2'); L.rect(0, 0, 127, 9, 't0')  # viga
    L.suelo(75, ('t1', 't0', 't2'))
    # nido de papel colgando de la viga
    for y in range(18, 40):
        r = 9 * math.sin(math.pi * (y - 16) / 26)
        for x in range(int(58 - r), int(58 + r) + 1):
            L.p(x, y, 'gris2' if (y // 3) % 2 else 'gris3' if x < 58 else 'gris1')
    L.elipse(58, 39, 2, 1, 't0')                              # entrada
    # unas avispas dormidas alrededor
    for x, y in ((50, 30), (67, 26), (63, 42)): L.p(x, y, 'amar'); L.p(x + 1, y, 't0'); L.p(x, y - 1, 'gris3')
    # manojo de salvia humeando abajo y la vara larga
    L.rect(40, 80, 48, 84, 'verde1'); L.rect(42, 78, 46, 80, 'verde2'); L.p(44, 77, 'naranja')
    rnd = random.Random(4)
    for i in range(30):
        y = 76 - i * 1.3; x = 44 + 5 * math.sin(i / 3) + (i / 3)
        L.p(x, y, 'gris2' if i % 2 else 'gris1'); L.p(x + 1, y, 'gris1')
    L.linea(84, 92, 66, 40, 'mad2'); L.linea(85, 92, 67, 40, 'mad1')
    L.luz(44, 80, 18, color=(234, 88, 12), fuerza=0.3)
    L.guardar('ev_avispas')


def canto_noche():
    """Nivel 3 (Verdes, sin verlos): de madrugada, un canto lejano que sube y baja."""
    L = Lienzo()
    L.degradado(0, 64, ['cielo0', 'cielo0', 'cielo1', 'cielo2'])
    L.estrellas(60, 46, semilla=17)
    for x in range(W):                                       # bosque oscuro en el horizonte
        h = 52 + int(4 * math.sin(x * 1.7) + 3 * math.sin(x / 7))
        for y in range(h, 66): L.p(x, y, 'verde0' if (x * 3 + y) % 5 else 't0')
    L.suelo(66, ('t1', 't0', 'gris_t'))
    # ondas del canto, ondulando sobre el bosque
    for k in range(3):
        for x in range(10, 118):
            y = 40 - k * 7 + 4 * math.sin(x / 7 + k) * (1 - abs(x - 64) / 64)
            if (x + k) % 3: L.p(x, y, ['verde3', 'verde2', 'verde1'][k])
    # la ventana del refugio encendida, abajo a la izquierda
    L.rect(6, 62, 34, 90, 'mad0'); L.rect(6, 60, 34, 61, 'gris1')
    L.rect(14, 70, 24, 78, 'amar'); L.rect(19, 70, 19, 78, 'mad0'); L.rect(14, 74, 24, 74, 'mad0')
    L.luz(19, 74, 18, fuerza=0.3)
    L.guardar('ev_canto_noche')


def helada():
    """Nivel 4: amanece blanco de escarcha y los brotes, tapados con paja, siguen vivos."""
    L = Lienzo()
    L.degradado(0, 44, ['azul3', 'hielo', 'gris3'])
    L.elipse(20, 30, 8, 8, 'blanco')
    for x in range(W):
        h = 36 + int(5 * math.sin(x / 11))
        for y in range(h, 50): L.p(x, y, 'gris2' if y < h + 2 else 'gris1')
    L.suelo(50, ('gris3', 'gris3', 'gris2', 'hielo'))
    # camas del huerto con paja dorada
    for row, y in enumerate((60, 76)):
        L.rect(8, y, 120, y + 9, 'mad0'); L.rect(8, y, 120, y, 'hielo')
        rnd = random.Random(row)
        for _ in range(90):
            x = rnd.randint(10, 118); yy = y + rnd.randint(1, 6)
            L.linea(x, yy, x + rnd.choice((-2, 2)), yy - 1, rnd.choice(['ocre', 'mad3', 'amar']))
        for x in range(14, 120, 12):                          # brotes verdes asomando
            L.p(x, y - 1, 'verde3'); L.p(x - 1, y - 2, 'verde2'); L.p(x + 1, y - 2, 'verde3')
    # veleta apuntando al norte
    L.linea(108, 20, 108, 48, 'gris0'); L.linea(100, 22, 116, 22, 'gris0'); L.p(116, 21, 'gris0'); L.p(117, 22, 'gris0'); L.p(116, 23, 'gris0')
    L.guardar('ev_helada')


def pozo_enlodado():
    """Nivel 4 (Verdes en silueta): el agua turbia y, del otro lado, algo alto mirando."""
    L = Lienzo()
    L.degradado(0, 40, ['cielo1', 'cielo2', 'niebla'])
    L.suelo(40, ('t2', 't3', 't1'))
    # arroyo turbio en diagonal
    for y in range(40, H):
        x0 = 30 + (y - 40) // 2; x1 = x0 + 46
        for x in range(x0, x1): L.p(x, y, 't3' if (x * 2 + y * 5) % 23 else 'mad1')
        L.p(x0, y, 'gris_t'); L.p(x1, y, 'gris_t')
    # ribera derrumbada (tierra caída en el agua)
    L.elipse(44, 56, 9, 5, 't3'); L.elipse(48, 60, 6, 3, 'mad0')
    # murete de piedras en el punto de agua
    for i, x in enumerate(range(52, 88, 6)): L.elipse(x, 78 + (i % 2), 3, 2, 'piedra'); L.p(x - 1, 77 + (i % 2), 'gris2')
    L.elipse(70, 86, 12, 3, 'azul0'); L.elipse(70, 86, 8, 2, 'azul1')   # agua ya asentada
    # silueta alta e inmóvil del otro lado, entre la neblina
    x = 104
    L.rect(x, 22, x + 4, 52, 'verde1'); L.elipse(x + 2, 20, 3, 4, 'verde1')
    L.linea(x, 26, x - 3, 44, 'verde0'); L.linea(x + 4, 26, x + 7, 42, 'verde0')
    L.linea(x + 1, 52, x - 1, 58, 'verde0'); L.linea(x + 3, 52, x + 6, 58, 'verde0')
    for dx in (-5, 9): L.linea(x + 2, 58, x + dx, 61, 'verde0')     # pies como raíces
    for y in range(18, 60, 2):                                       # neblina por delante
        for xx in range(96, 118):
            if (xx + y) % 4 == 0: L.p(xx, y, 'niebla')
    L.guardar('ev_pozo_enlodado')


def termitas():
    """Nivel 4: el poste principal suena hueco y suelta polvillo."""
    L = Lienzo('t0')
    L.tablas_pared(0, 0, 127, 70, base='mad0', sombra='t1')
    L.suelo(71, ('t1', 't0', 't2'))
    # poste grueso al centro, con galerías
    L.rect(54, 0, 74, 76, 'mad2'); L.rect(54, 0, 57, 76, 'mad3'); L.rect(71, 0, 74, 76, 'mad1')
    rnd = random.Random(2)
    for _ in range(9):
        x = rnd.randint(57, 70); y = rnd.randint(30, 70)
        for i in range(rnd.randint(4, 9)): L.p(x + (i % 3) - 1, y + i, 'mad0')
    for x, y in ((60, 50), (66, 62), (62, 40)): L.p(x, y, 'crema'); L.p(x + 1, y, 'crema')   # termitas
    # polvillo al pie
    for _ in range(80): L.p(int(rnd.gauss(64, 7)), int(rnd.gauss(78, 2)), rnd.choice(['ocre', 'mad3', 'crema']))
    # refuerzo de tabla y alambre ya preparado a un lado
    L.rect(88, 40, 94, 80, 'mad3'); L.rect(88, 40, 89, 80, 'ocre')
    L.elipse(106, 80, 6, 4, 'gris1'); L.elipse(106, 80, 3, 2, 'mad0')
    L.guardar('ev_termitas')


def biblioteca_inundada():
    """Nivel 4: en el sótano de una escuela, un libro envuelto en plástico se salvó."""
    L = Lienzo('t0')
    L.rect(0, 0, 127, 60, 'gris_t')
    for y in range(0, 60, 8): L.rect(0, y, 127, y, 't1')     # bloques de muro
    # ventanita alta con luz
    L.rect(84, 6, 104, 16, 'azul3'); L.rect(93, 6, 94, 16, 'gris0')
    for y in range(17, 70):
        for dx in range(14):
            x = 84 + dx - (y - 17) // 3
            if (x + y) % 2 == 0: L.p(x, y, 'gris0')
    # repisa con libros deshechos
    L.rect(12, 30, 72, 32, 'mad1'); L.rect(12, 50, 72, 52, 'mad1'); L.rect(12, 30, 13, 70, 'mad0'); L.rect(71, 30, 72, 70, 'mad0')
    rnd = random.Random(8)
    x = 16
    while x < 68:
        w = rnd.randint(2, 4); h = rnd.randint(8, 16)
        L.rect(x, 50 - h, x + w, 49, rnd.choice(['rojo2', 'azul0', 'verde1', 'mad0', 'gris0']))
        x += w + 1
    for i in range(6): L.rect(18 + i * 8, 26 - (i % 2) * 3, 24 + i * 8, 29, 'gris1')   # libros caídos arriba
    # el libro envuelto en plástico, iluminado
    L.rect(36, 18, 52, 29, 'mad2'); L.rect(36, 18, 52, 19, 'ocre'); L.rect(34, 16, 54, 30, 'azul3')
    L.rect(36, 18, 52, 29, 'mad2'); L.rect(38, 21, 50, 22, 'amar')
    for x, y in ((35, 17), (53, 29), (34, 24)): L.p(x, y, 'blanco')
    L.luz(44, 23, 14, color=(224, 242, 254), fuerza=0.3)
    # agua hasta los tobillos
    for y in range(62, H):
        for x in range(W): L.p(x, y, 'azul0' if (x // 3 + y) % 6 else 'azul1')
    for x in range(0, W, 7): L.p(x, 62, 'azul3')
    for i in range(5): L.rect(20 + i * 20, 70 + (i % 2) * 6, 26 + i * 20, 72 + (i % 2) * 6, 'gris1')  # hojas flotando
    L.guardar('ev_biblioteca_inundada')


if __name__ == '__main__':
    rincon_royido(); gotera(); zorro(); noche_fria()
    chatarreo(); humedad(); huellas_raices(); lluvia_generosa()
    caminante(); avispas(); canto_noche(); helada(); pozo_enlodado(); termitas(); biblioteca_inundada()
    print('listo')
