"""Refugio de los niveles 5 a 10 y obras visibles (Claudia, 21 dic 2026).

Por qué existe: las escenas de Pix para los niveles 5 a 10 eran bloques sueltos y casi
nada de lo que la persona construye en esos niveles se veía en el dibujo. Aquí:
  1. Cada mundo de nivel 5 a 10 parte de la cabaña del nivel 4 y le suma lo que el
     nivel significa (refuerzos, cobertizo-taller, tienda, paneles, salón comunitario,
     bandera y guirnaldas). Es acumulativo: lo de un nivel sigue en los siguientes.
  2. Sprites de las obras y defensas (banco de electrólisis, aerogenerador de tambo,
     invernadero, cisterna, zanja con alambrado, torre de vigía, puerta con malla).
     Aparecen en el refugio cuando su obra está terminada (OBJETOS_DIORAMA en
     js/mundo/refugio_engine.js).
Mismo estilo de Pix: paleta de 16 tonos (paleta_pix.py), sin contorno, sombra en dos tonos.
Uso: python3 tools/graficos/refugio_niveles_altos.py desde la raíz del repo.
"""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from paleta_pix import P
from PIL import Image

RUTA = 'assets/sprites/refugio/'


def col(c):
    return P[c] + (255,) if isinstance(c, str) else c


class Lienzo:
    def __init__(self, im):
        self.im = im
        self.px = im.load()
        self.W, self.H = im.size

    def p(self, x, y, c):
        if 0 <= x < self.W and 0 <= y < self.H:
            self.px[x, y] = col(c)

    def r(self, x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                self.p(x, y, c)

    def h(self, x0, x1, y, c):
        self.r(x0, y, x1, y, c)

    def v(self, x, y0, y1, c):
        self.r(x, y0, x, y1, c)

    def linea(self, x0, y0, x1, y1, c):
        n = max(abs(x1 - x0), abs(y1 - y0), 1)
        for i in range(n + 1):
            self.p(round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n), c)


def nuevo(w, h):
    return Lienzo(Image.new('RGBA', (w, h), (0, 0, 0, 0)))


# ---------------------------------------------------------------- mundos 5 a 10
# La cabaña del nivel 4: paredes x 124-186, y 85-117; techo y 71-84.

def refuerzos(L):
    """Nivel 5, Fortaleza: zócalo de piedra, placas de lámina sobre la madera,
    contraventana de metal y sacos de arena junto a la puerta."""
    for x in range(122, 189):
        L.p(x, 114, 's' if x % 4 else 'm')
        L.p(x, 115, 'm' if x % 3 else 's')
        L.p(x, 116, 's')
        L.p(x, 117, 'k')
    L.r(127, 90, 134, 97, 'l'); L.r(127, 97, 134, 97, 'm'); L.p(128, 91, 'L'); L.p(133, 96, 'm')
    L.r(176, 100, 183, 108, 'm'); L.h(176, 183, 100, 'l'); L.p(177, 102, 's'); L.p(182, 106, 's')
    for i, (x, y) in enumerate([(110, 113), (116, 113), (113, 110), (107, 116), (113, 116), (119, 116)]):
        L.r(x, y, x + 5, y + 2, 'B' if i % 2 else 'O'); L.h(x, x + 5, y + 2, 'b')


def cobertizo(L):
    """Nivel 6, Taller de restauración: cobertizo abierto a la derecha, con herramientas."""
    L.r(222, 90, 252, 92, 'O'); [L.p(x, 91, 'B') for x in range(222, 253, 3)]
    L.h(221, 253, 93, 'b')
    L.r(224, 94, 250, 117, 'n')
    L.v(223, 94, 117, 'b'); L.v(251, 94, 117, 'b'); L.v(237, 94, 117, 't')
    L.r(226, 98, 235, 99, 'l'); L.p(226, 100, 'l'); L.p(235, 100, 'l')              # sierra
    L.r(240, 97, 241, 104, 'B'); L.r(238, 97, 243, 98, 'm')                         # martillo
    L.r(245, 100, 248, 101, 'r'); L.v(246, 102, 105, 'm')                            # llave
    L.r(225, 110, 249, 111, 'B'); L.v(226, 112, 117, 'b'); L.v(248, 112, 117, 'b')   # banco
    L.r(230, 107, 234, 109, 'C'); L.r(241, 108, 245, 109, 'Y')


def tienda(L):
    """Nivel 7, Enclave comercial: el cobertizo abre al trato, con toldo a rayas y mostrador."""
    for x in range(220, 255):
        for y in range(94, 98):
            L.p(x, y, 'r' if ((x - y) // 3) % 2 else 'U')
    for x in range(220, 255, 2):
        L.p(x, 98, 'R')
    L.r(224, 112, 250, 117, 'B'); L.h(224, 250, 112, 'O')
    for i, x in enumerate(range(227, 249, 5)):
        L.r(x, 109, x + 2, 111, ['G', 'a', 'c', 'Z', 'u'][i % 5])


def paneles(L):
    """Nivel 8, Complejo autosustentable: paneles solares en el techo y canaleta."""
    for x0 in (132, 148, 164):
        L.r(x0, 73, x0 + 13, 80, 'D')
        for x in range(x0, x0 + 14):
            for y in range(73, 81):
                if (x - x0) % 4 == 3 or (y - 73) % 4 == 3:
                    L.p(x, y, 'C')
        L.p(x0 + 1, 74, 'c'); L.p(x0 + 2, 74, 'e')
        L.h(x0 + 2, x0 + 11, 81, 'k')
    L.h(122, 189, 84, 'l')


def salon(L):
    """Nivel 9, Santuario comunitario: salón grande a la izquierda, con ventanas cálidas."""
    for i in range(10):                                   # techo a dos aguas
        L.h(36 - i * 2, 40 + i * 2, 78 + i, 'q' if i % 2 else 'R')
    L.h(14, 62, 88, 'q')
    L.r(16, 89, 60, 117, 'o'); L.r(38, 89, 60, 117, 'O')
    for y in range(91, 117, 4):
        L.h(16, 60, y, 'B')
    L.r(33, 101, 43, 117, 'b'); L.r(34, 102, 42, 117, 't'); L.v(38, 102, 117, 'b'); L.p(41, 110, 'a')
    for x in (20, 49):
        L.r(x, 95, x + 7, 101, 'a'); L.r(x, 95, x + 7, 95, 'Y'); L.v(x + 3, 95, 101, 'B')
    L.r(36, 82, 40, 86, 'a'); L.p(38, 83, 'Y')            # ventanita redonda del frontón


def ciudadela(L):
    """Nivel 10, Ciudadela libre: bandera en el salón, guirnalda de luces y huella del camino."""
    L.v(38, 60, 77, 'L')
    L.r(39, 60, 50, 66, 'a'); L.r(39, 63, 50, 66, 'Y'); L.r(43, 61, 45, 64, 'G')
    for x in range(62, 124):
        y = 88 + round(4 * (1 - ((x - 93) / 31) ** 2))
        L.p(x, y, 'k')
        if x % 5 == 0:
            L.p(x, y + 1, ['a', 'r', 'c', 'G'][x // 5 % 4])
    for x in range(188, 222):
        y = 88 + round(3 * (1 - ((x - 205) / 17) ** 2))
        L.p(x, y, 'k')
        if x % 5 == 0:
            L.p(x, y + 1, ['a', 'r', 'c', 'G'][x // 5 % 4])


AGREGADOS = [refuerzos, cobertizo, tienda, paneles, salon, ciudadela]

# Ventanas encendidas de noche (coords del mundo), para js/data/luces_refugio.js
LUCES = {5: [[171, 95]], 6: [[171, 95], [237, 105]], 7: [[171, 95], [237, 105]],
         8: [[171, 95], [237, 105]], 9: [[171, 95], [237, 105], [23, 98], [52, 98]],
         10: [[171, 95], [237, 105], [23, 98], [52, 98], [38, 84]]}


def mundos():
    base = Image.open(RUTA + 'mundo/mundo_lvl4.png').convert('RGBA')
    for n in range(5, 11):
        L = Lienzo(base.copy())
        for f in AGREGADOS[:n - 4]:
            f(L)
        L.im.save(RUTA + f'mundo/mundo_lvl{n}.png')


# ---------------------------------------------------------------- obras y defensas

def banco_electrolisis():
    L = nuevo(22, 14)
    L.r(1, 6, 20, 7, 'B'); L.h(1, 20, 6, 'O'); L.v(2, 8, 13, 'b'); L.v(19, 8, 13, 'b')
    L.r(3, 1, 8, 5, 'e'); L.r(3, 3, 8, 5, 'c'); L.p(4, 2, 'w')          # frasco con agua y sal
    L.v(5, 0, 1, 's'); L.v(7, 0, 1, 'r')                                  # electrodos
    L.r(12, 2, 18, 5, 'k'); L.r(12, 2, 18, 2, 's'); L.p(13, 3, 'r'); L.p(17, 3, 'k')  # batería
    L.linea(7, 0, 12, 2, 'r'); L.linea(5, 0, 6, -1, 's')
    L.r(4, 10, 15, 11, 'm'); [L.p(x, 9, 'l') for x in range(5, 15, 3)]   # clavos limpios
    return L.im


def aerogenerador():
    L = nuevo(20, 50)
    L.r(5, 6, 14, 15, 'C'); L.r(5, 6, 9, 15, 'c'); [L.h(5, 14, y, 'D') for y in (9, 12)]  # tambo partido
    L.v(9, 4, 17, 'l'); L.p(9, 5, 'L')
    L.r(8, 16, 11, 19, 's'); L.r(11, 17, 14, 18, 'm')                     # dínamo y cola
    L.r(15, 15, 18, 19, 'l')
    for y in range(20, 50):                                               # torre de tubos
        L.p(9 - (y - 20) // 7, y, 's'); L.p(10 + (y - 20) // 7, y, 'm')
        if y % 6 == 2:
            L.h(9 - (y - 20) // 7, 10 + (y - 20) // 7, y, 'l')
    L.linea(10, 20, 15, 49, 'k')                                          # cable a la batería
    return L.im


def invernadero():
    L = nuevo(46, 26)
    for i in range(9):                                                    # arco de plástico
        L.h(5 + i, 40 - i, 9 - i, 'e')
    L.r(3, 9, 42, 24, 'e')
    for x in range(3, 43, 6):
        L.v(x, 2 + abs(22 - x) // 4, 24, 'l')
    L.h(3, 42, 9, 'L')
    for x0 in (6, 20, 32):                                                # plantas por dentro
        L.r(x0, 17, x0 + 8, 19, 'G'); L.r(x0 + 1, 15, x0 + 7, 16, 'g'); L.p(x0 + 3, 14, 'r'); L.p(x0 + 6, 15, 'r')
        L.r(x0, 20, x0 + 8, 23, 'B')
    L.r(19, 12, 25, 24, 'W'); L.r(20, 13, 24, 24, 'e'); L.v(22, 13, 24, 'l')   # puerta
    L.h(3, 42, 25, 'b')
    L.r(36, 3, 43, 8, 'O'); L.r(37, 4, 42, 7, 'a'); L.p(38, 5, 'r')       # deshidratador al sol
    return L.im


def cisterna():
    L = nuevo(24, 28)
    L.r(2, 6, 21, 25, 'C'); L.r(2, 6, 9, 25, 'c'); L.r(16, 6, 21, 25, 'D')
    L.h(2, 21, 5, 'l'); L.h(3, 20, 4, 'L'); L.r(9, 1, 14, 3, 'm')         # tapa y boca
    for y in (11, 18):
        L.h(2, 21, y, 'D')
    L.r(17, 22, 23, 23, 'l'); L.p(23, 24, 'c')                            # llave
    L.r(0, 26, 23, 27, 's')
    L.r(6, 13, 11, 16, 'W'); L.p(7, 14, 'c')                              # etiqueta
    return L.im


def tramo_alambrado(ancho):
    """Zanja con estacas y alambre de púas (defensa del nivel 6). Sin armas: retrasa y avisa."""
    L = nuevo(ancho, 12)
    L.h(0, ancho - 1, 10, 't'); L.h(0, ancho - 1, 11, 'n')                 # zanja
    for x in range(0, ancho, 8):
        L.v(x + 2, 1, 9, 'B'); L.v(x + 3, 1, 9, 'b')
    for y in (3, 6):
        for x in range(ancho):
            L.p(x, y + (1 if x % 4 == 0 else 0), 'l')
            if x % 4 == 2:
                L.p(x, y - 1, 'm')
    for x in range(5, ancho, 16):                                         # latas que suenan
        L.r(x, 7, x + 1, 8, 'L')
    return L.im


def torre_vigia():
    L = nuevo(18, 46)
    L.r(1, 2, 16, 4, 'O'); L.h(0, 17, 5, 'B')                             # techito
    L.r(2, 6, 15, 12, 'b'); L.r(3, 7, 14, 10, 'n'); L.h(2, 15, 12, 'B')    # caseta
    L.r(7, 7, 10, 9, 'a')                                                 # farol
    for y in range(13, 46):
        L.p(3 - (y - 13) // 12, y, 'b'); L.p(14 + (y - 13) // 12, y, 'B')
        if y % 8 == 0:
            L.linea(3, y, 14, y + 6, 'O')
    L.r(8, 13, 9, 45, 't')                                                # escalera
    for y in range(15, 45, 3):
        L.h(7, 10, y, 'b')
    return L.im


def puerta_malla():
    """Puerta reforzada con malla a los lados (defensa del nivel 8), al frente del patio."""
    ancho = 304
    L = nuevo(ancho, 22)
    for x in range(ancho):
        if 136 <= x <= 167:
            continue
        for y in range(8, 20):
            if (x + y) % 4 == 0 or (x - y) % 4 == 0:
                L.p(x, y, 'm')
        L.p(x, 7, 'l'); L.p(x, 20, 's')
        if x % 24 == 0:
            L.r(x, 5, x + 1, 21, 'b')
    L.r(132, 2, 135, 21, 'b'); L.r(168, 2, 171, 21, 'b')                  # postes de la puerta
    L.r(136, 6, 151, 21, 'O'); L.r(152, 6, 167, 21, 'B')                  # dos hojas de madera
    for y in (8, 14, 19):
        L.h(136, 167, y, 'b')
    L.linea(136, 8, 151, 19, 'b'); L.linea(152, 19, 167, 8, 'b')
    L.r(150, 12, 153, 13, 'l')                                            # tranca
    return L.im


SPRITES = {
    'modulo_banco_electrolisis': banco_electrolisis,
    'modulo_aerogenerador': aerogenerador,
    'modulo_invernadero': invernadero,
    'modulo_cisterna': cisterna,
    'modulo_alambrado_izq': lambda: tramo_alambrado(72),
    'modulo_alambrado_der': lambda: tramo_alambrado(88),
    'modulo_torre_vigia': torre_vigia,
    'modulo_puerta_malla': puerta_malla,
}

if __name__ == '__main__':
    mundos()
    for nombre, f in SPRITES.items():
        im = f()
        im.save(RUTA + nombre + '.png')
        print(nombre, im.size)
    import json
    print('LUCES', json.dumps({str(k): v for k, v in LUCES.items()}))
