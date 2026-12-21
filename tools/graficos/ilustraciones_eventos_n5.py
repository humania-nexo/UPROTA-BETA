"""Ilustraciones 128x96 de los eventos de los niveles 5 a 10 (bici-generador, visitas
de los Verdes, defensas y la red de refugios). Misma paleta y herramientas que ilustraciones_eventos.py; dibujadas
por Claudia (IA del equipo de SAPIENSIA Clan). Los Verdes solo en silueta.

Uso, desde la raíz del repo:  python3 tools/graficos/ilustraciones_eventos_n5.py
"""
import math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ilustraciones_eventos import Lienzo, C, W, H, persona


def silueta_verde(L, x, y, alto=26, semilla=1):
    """Figura alta y flaca, hecha de sombra: tronco, brazos como ramas, sin cara."""
    rnd = random.Random(semilla)
    c = 'cielo0'
    L.rect(x, y + 6, x + 3, y + alto, c)                       # tronco/cuerpo
    L.elipse(x + 1.5, y + 3, 2.5, 3, c)                         # cabeza
    for lado in (-1, 1):                                        # brazos largos que se ramifican
        bx = x + (0 if lado < 0 else 3)
        ex = bx + lado * rnd.randint(6, 8); ey = y + alto // 2 + rnd.randint(0, 4)
        L.linea(bx, y + 8, ex, ey, c)
        L.linea(ex, ey, ex + lado * 2, ey + 3, c); L.linea(ex, ey, ex + lado * 3, ey - 1, c)
    for i in range(3):                                          # raíces en los pies
        L.linea(x + 1, y + alto, x - 3 + i * 4, y + alto + 3, c)
    L.p(x + 1, y + 2, 'verde3'); L.p(x + 2, y + 2, 'verde2')    # un destello verde, nada más


def lona_rasgada():
    """Nivel 5: la lona del tanque cortada, la luz encendida y ellos al borde de la luz."""
    L = Lienzo()
    L.degradado(0, 56, ['cielo0', 'cielo0', 'cielo1', 'cielo2'])
    L.estrellas(40, 40, semilla=51)
    for x in range(W):                                           # matorral oscuro al fondo
        h = 50 + int(3 * math.sin(x / 5) + 2 * math.sin(x * 1.3))
        for y in range(h, 58): L.p(x, y, 't0' if (x + y) % 4 else 'verde0')
    L.suelo(58, ('t1', 't0', 'gris_t'))
    # tanque de agua azul con la lona encima
    L.rect(52, 40, 86, 80, 'azul0'); L.rect(52, 40, 56, 80, 'azul1'); L.rect(80, 40, 86, 80, 'cielo1')
    for y in (48, 64): L.rect(52, y, 86, y + 1, 'cielo1')        # aros del tanque
    L.rect(48, 34, 90, 41, 'verde1'); L.rect(48, 34, 90, 35, 'verde2')  # la lona
    for x in (48, 90): L.linea(x, 41, x + (2 if x == 48 else -2), 50, 'verde1')   # lona que cuelga
    L.linea(58, 36, 82, 38, 't0'); L.linea(58, 37, 82, 39, 'cielo0'); L.linea(60, 38, 80, 40, 't0')               # el corte largo
    for i in range(0, 24, 5): L.p(59 + i, 36 + (i % 2), 'verde3')                  # hilos sueltos
    # el foco de la bici encendido, colgado de un palo
    L.linea(30, 30, 30, 84, 'mad1'); L.linea(30, 30, 40, 30, 'mad1'); L.linea(40, 30, 40, 34, 'gris1')
    L.elipse(40, 36, 2, 2, 'crema'); L.p(40, 36, 'blanco')
    L.luz(40, 52, 46, color=(253, 224, 71), fuerza=0.42)
    # huellas como raíces que llegan hasta el tanque
    for i, (hx, hy) in enumerate(((110, 90), (100, 84), (94, 88))):
        for dx in (-3, 0, 3): L.linea(hx, hy, hx + dx, hy - 4, 't3')
    # ellos: justo donde termina la luz
    silueta_verde(L, 104, 50, 28, semilla=3)
    silueta_verde(L, 116, 54, 24, semilla=8)
    L.guardar('ev_lona_rasgada')


def pinon_trabado():
    """Nivel 5: la cadena del bici-generador se atora; ceniza, grasa y un trapo."""
    L = Lienzo('t0')
    L.tablas_pared(0, 0, 127, 60, base='mad0', sombra='t1')
    L.rect(0, 0, 127, 4, 't1')
    L.suelo(61, ('t2', 't1', 't3'))
    # bicicleta montada en su base (vista de lado)
    L.rect(20, 66, 104, 70, 'gris0'); L.rect(20, 66, 104, 66, 'gris1')             # base de madera y fierro
    L.rect(34, 52, 36, 66, 'gris0'); L.rect(86, 52, 88, 66, 'gris0')               # soportes
    for cx in (35, 87):                                                             # ruedas
        L.elipse(cx, 50, 15, 15, 'gris_t'); L.elipse(cx, 50, 13, 13, 't0'); L.elipse(cx, 50, 12, 12, 'mad0')
        for a in range(0, 360, 30):
            L.linea(cx, 50, cx + round(11 * math.cos(math.radians(a))), 50 + round(11 * math.sin(math.radians(a))), 'gris1')
        L.elipse(cx, 50, 2, 2, 'gris2')
    L.linea(35, 50, 58, 34, 'rojo2'); L.linea(58, 34, 84, 34, 'rojo2'); L.linea(58, 34, 62, 54, 'rojo2')
    L.linea(62, 54, 35, 50, 'rojo2'); L.linea(62, 54, 87, 50, 'rojo'); L.linea(84, 34, 87, 50, 'rojo')
    L.rect(54, 30, 62, 31, 't1')                                                    # asiento
    L.linea(84, 34, 82, 26, 'gris1'); L.rect(78, 25, 86, 26, 'gris1')               # manubrio
    # el piñón grande y la cadena: un tramo trabado que se salta
    L.elipse(62, 54, 6, 6, 'gris2'); L.elipse(62, 54, 4, 4, 'gris1'); L.elipse(62, 54, 1, 1, 't0')
    for a in range(0, 360, 40): L.p(62 + round(7 * math.cos(math.radians(a))), 54 + round(7 * math.sin(math.radians(a))), 'gris2')
    for x in range(36, 62, 2): L.p(x, 57 + (x - 36) // 9, 'gris3' if x % 4 else 'gris0')
    for x in range(36, 62, 2): L.p(x, 47 + (x - 36) // 4, 'gris3' if x % 4 else 'gris0')
    for x, y in ((54, 58), (56, 61), (58, 60)): L.p(x, y, 'gris3')                 # eslabones colgando
    for i, (x, y) in enumerate(((66, 44), (70, 42), (68, 47), (72, 46))):           # chispazos del tronido
        L.p(x, y, 'amar'); L.p(x + 1, y - 1, 'crema')
    # motor del generador abajo de la rueda trasera, con su cable al foco
    L.rect(26, 62, 32, 66, 'gris1'); L.rect(26, 62, 32, 62, 'gris3')
    L.linea(29, 61, 12, 20, 'rojo2'); L.elipse(12, 18, 2, 2, 'amar')
    # a la derecha: lata de grasa, ceniza en un plato y un trapo
    L.rect(106, 74, 116, 84, 'gris1'); L.rect(106, 74, 116, 75, 'gris3'); L.rect(108, 72, 114, 73, 'mad0')
    L.elipse(96, 86, 7, 3, 'gris0'); L.elipse(96, 85, 5, 2, 'gris2'); L.p(95, 84, 'gris3')
    L.rect(70, 80, 84, 84, 'crema'); L.rect(72, 82, 80, 84, 'gris2'); L.p(83, 80, 'mad1')
    L.luz(12, 18, 20, fuerza=0.25)
    L.guardar('ev_pinon_trabado')


def tormenta_arena():
    """Nivel 5: el cielo se pone amarillo al poniente; agua tapada y lona amarrada."""
    L = Lienzo()
    L.degradado(0, 60, ['naranja', 'ocre', 'amar', 'mad3'])
    # el muro de polvo que avanza desde la izquierda
    rnd = random.Random(23)
    for x in range(W):
        top = 6 + int(10 * math.sin(x / 11) + 6 * math.sin(x / 4.3)) + x // 3
        for y in range(max(0, top), 62):
            d = (y - top) / 8 + math.sin(x / 6 + y / 5)               # bandas suaves, más densas abajo
            L.p(x, y, 'mad1' if d > 3 else 'mad2' if d > 1 else 'mad3' if (x + y) % 2 else 'ocre')
    for _ in range(90):                                           # remolinos de arena
        x = rnd.randrange(W); y = rnd.randrange(50, H)
        L.p(x, y, rnd.choice(['amar', 'crema', 'ocre']))
    L.suelo(62, ('mad1', 'mad0', 'mad2'))
    for i in range(6):                                            # dunitas que corren
        L.linea(i * 24, 68 + (i % 3) * 8, i * 24 + 14, 66 + (i % 3) * 8, 'ocre')
    # el refugio a la derecha, con la lona amarrada con mecate
    L.rect(84, 44, 122, 78, 'mad0'); L.tablas_pared(86, 48, 120, 78, base='mad0', sombra='t1')
    L.rect(80, 38, 126, 46, 'verde1'); L.rect(80, 38, 126, 39, 'verde2')
    for x in (84, 102, 120): L.linea(x, 46, x - 6, 80, 'crema')   # mecates a estacas
    for x in (78, 96, 114): L.rect(x, 79, x + 1, 82, 'mad1')
    L.rect(98, 62, 108, 78, 't0')                                 # puerta cerrada
    # cubeta de agua con su tapa, bien puesta
    L.rect(62, 70, 74, 82, 'azul0'); L.rect(62, 70, 64, 82, 'azul1'); L.rect(60, 68, 76, 70, 'gris1'); L.rect(66, 66, 70, 67, 'gris2')
    L.rect(58, 72, 60, 74, 'gris2')                               # piedra sobre la tapa
    # el sol, apenas un disco pálido detrás del polvo
    L.elipse(110, 14, 5, 5, 'amar2')
    for y in range(9, 20, 2): L.linea(104, y, 116, y, 'ocre')   # velado por el polvo
    L.guardar('ev_tormenta_arena')


def apagon():
    """Nivel 5: días nublados; la batería guardada y el foco apagado, listo por si acaso."""
    L = Lienzo('t0')
    L.tablas_pared(0, 0, 127, 64, base='mad0', sombra='t1')
    L.rect(0, 0, 127, 4, 't1')
    L.suelo(65, ('t1', 't0', 't2'))
    # ventana con el cielo nublado y frío
    L.rect(14, 14, 50, 42, 'mad1')
    for y in range(16, 41):
        for x in range(16, 49): L.p(x, y, 'cielo1' if (x + y) % 5 else 'cielo2')
    for cx, cy, r in ((24, 22, 6), (36, 20, 8), (44, 28, 6), (28, 32, 7)):
        L.elipse(cx, cy, r, r * 0.6, 'gris0')
    L.rect(32, 16, 32, 40, 'mad1'); L.rect(16, 28, 48, 28, 'mad1')
    # repisa con la batería y su indicador casi lleno: la guardaste
    L.rect(70, 40, 101, 42, 'mad2'); L.rect(70, 43, 101, 43, 'mad0')
    L.rect(78, 26, 100, 39, 'gris0'); L.rect(78, 26, 100, 27, 'gris1')
    L.rect(82, 23, 85, 25, 'rojo2'); L.rect(93, 23, 96, 25, 'gris2')               # bornes
    for i, c in enumerate(['verde3', 'verde3', 'verde3', 'verde2', 'cielo1']):      # barras de carga
        L.rect(82 + i * 3, 31, 83 + i * 3, 35, c)
    L.linea(100, 30, 100, 4, 'rojo2')             # cable al foco
    # foco apagado colgando del techo
    L.linea(64, 4, 64, 14, 'gris1'); L.elipse(64, 17, 3, 3, 'gris2'); L.p(63, 16, 'gris3')
    # cobija doblada y un vaso de té junto al catre
    L.rect(10, 72, 60, 84, 'azul0'); L.rect(10, 72, 60, 73, 'azul1'); L.rect(12, 84, 58, 86, 'mad0')
    L.rect(70, 74, 76, 82, 'gris2'); L.rect(71, 75, 75, 77, 'mad3')
    L.linea(73, 72, 72, 68, 'gris1'); L.linea(74, 70, 75, 66, 'gris1')               # vapor
    # viento: rayitas por la junta de la puerta
    L.rect(104, 30, 124, 64, 't1'); L.rect(106, 32, 122, 64, 'mad1'); L.p(108, 48, 'amar')   # la puerta
    for i in range(4): L.linea(96, 36 + i * 7, 103, 35 + i * 7, 'cielo2')                       # chiflón por la junta
    L.guardar('ev_apagon')


def noche_base(L, semilla, horizonte=56):
    L.degradado(0, horizonte, ['cielo0', 'cielo0', 'cielo1', 'cielo2'])
    L.estrellas(45, horizonte - 12, semilla=semilla)
    for x in range(W):
        h = horizonte - 6 + int(3 * math.sin(x / 6 + semilla) + 2 * math.sin(x * 1.1))
        for y in range(h, horizonte + 2): L.p(x, y, 't0' if (x + y) % 4 else 'verde0')
    L.suelo(horizonte + 2, ('t1', 't0', 'gris_t'))


def cerca_vieja(L, y, x0=0, x1=127, latas=True):
    for x in range(x0, x1 + 1, 14): L.rect(x, y - 16, x + 1, y, 'mad1')
    for yy in (y - 13, y - 7): L.linea(x0, yy, x1, yy + 1, 'gris1')
    if latas:
        for x in range(x0 + 7, x1, 14):
            L.linea(x, y - 12, x, y - 9, 'gris1'); L.rect(x - 1, y - 9, x + 1, y - 5, 'gris2'); L.p(x - 1, y - 9, 'gris3')


def rondas_nocturnas():
    """Nivel 6: las latas de la cerca vieja suenan del lado del arroyo, a la misma hora."""
    L = Lienzo(); noche_base(L, 61)
    for y in range(58, H):                                    # arroyo a la derecha
        x0 = 96 - (y - 58) // 2 + int(3 * math.sin(y / 6))
        for x in range(x0, W): L.p(x, y, 'azul0' if (x + y) % 6 else 'cielo1')
    cerca_vieja(L, 76, 4, 92)
    for x in (39, 53):                                        # latas moviéndose, con su ruido
        for k in range(1, 4): 
            for a in range(-60, 61, 30):
                L.p(x + round((3 + k * 3) * math.cos(math.radians(a))), 66 + round((3 + k * 3) * math.sin(math.radians(a))), 'amar' if k == 1 else 'ocre' if k == 2 else 'mad3')
    L.elipse(18, 14, 5, 5, 'gris3'); L.elipse(20, 13, 4, 4, 'cielo0')     # luna menguante
    silueta_verde(L, 72, 34, 20, semilla=12)                  # una figura entre los matorrales
    L.guardar('ev_rondas_nocturnas')


def cepo(L, x, y):
    L.elipse(x, y, 4, 2, 'gris1'); L.elipse(x, y, 2, 1, 't0')
    for i in range(-3, 4, 2): L.p(x + i, y - 2, 'gris2')


def rastreadores():
    """Nivel 6: dos de la patrulla del valle con trampas de cepo al hombro, junto al arroyo."""
    L = Lienzo()
    L.degradado(0, 48, ['cielo2', 'gris1', 'gris2'])
    for x in range(W):
        h = 38 + int(5 * math.sin(x / 13) + 2 * math.sin(x / 5))
        for y in range(h, 50): L.p(x, y, 'gris0' if (x + y) % 3 else 'niebla')
    L.suelo(50, ('t2', 't1', 't3'))
    for y in range(50, H):
        x0 = 20 + (y - 50) // 3 + int(3 * math.sin(y / 7))
        for x in range(0, x0): L.p(x, y, 'azul0' if (x + y) % 7 else 'azul1')
        L.p(x0, y, 'gris1')
    for x in range(30, 40, 3): L.linea(x, 50, x + 1, 40, 'verde1')
    for i, x in enumerate((62, 80)):                          # los dos rastreadores
        persona(L, x, 52, ropa='verde0' if i else 'mad0', ropa2='verde1' if i else 'mad1', mira=-1)
        L.rect(x - 1, 50, x + 9, 51, 'mad0')
        L.linea(x + 7, 56, x + 13, 46, 'mad1')               # palo al hombro
        cepo(L, x + 13, 47)
    for i, x in enumerate((44, 50, 104)): cepo(L, x, 86 - i * 2)   # trampas en el suelo
    L.rect(110, 62, 124, 82, 'mad0'); L.rect(108, 60, 126, 61, 'gris1')     # tu puerta, a la derecha
    L.rect(114, 72, 118, 80, 'azul1'); L.rect(115, 70, 117, 71, 'gris2')    # el agua que les ofreciste
    L.guardar('ev_rastreadores')


def mula(L, x, y, carga='mad2'):
    L.rect(x, y, x + 13, y + 6, 'gris1'); L.rect(x, y + 5, x + 13, y + 6, 'gris0')           # cuerpo
    L.rect(x + 13, y - 5, x + 15, y + 1, 'gris1'); L.rect(x + 15, y - 4, x + 18, y - 1, 'gris1')  # cuello y cabeza
    L.p(x + 13, y - 7, 'gris0'); L.p(x + 14, y - 6, 'gris0'); L.p(x + 17, y - 1, 'gris0')     # orejas largas, hocico
    L.linea(x, y + 1, x - 2, y + 5, 'gris0')                                                # cola
    for dx in (1, 4, 9, 12): L.rect(x + dx, y + 7, x + dx, y + 12, 'gris0')
    L.rect(x + 2, y - 4, x + 10, y, carga); L.rect(x + 2, y - 4, x + 10, y - 4, 'crema')


def caravana_sal():
    """Nivel 7: la Caravana de la Sal para en el refugio: mulas, carretas y gente de muchos valles."""
    L = Lienzo()
    L.degradado(0, 46, ['azul2', 'azul3', 'hielo'])
    L.elipse(100, 14, 7, 7, 'amar2')
    for x in range(W):
        h = 34 + int(6 * math.sin(x / 17) + 3 * math.sin(x / 7))
        for y in range(h, 48): L.p(x, y, 'piedra' if y > h + 2 else 'gris2')
    L.suelo(48, ('mad1', 'mad0', 'mad2'))
    for x in range(0, W, 2): L.p(x, 66 + (x // 16) % 2, 'mad3')          # el camino
    mula(L, 6, 58, 'crema'); mula(L, 28, 60, 'blanco')                   # mulas con costales de sal
    L.rect(52, 52, 82, 64, 'mad2'); L.rect(52, 52, 82, 53, 'mad3')       # carreta
    for k in range(4): L.rect(54 + k * 7, 46, 59 + k * 7, 51, ['crema', 'ocre', 'gris2', 'verde1'][k])
    L.elipse(58, 67, 4, 4, 'mad0'); L.elipse(76, 67, 4, 4, 'mad0'); L.elipse(58, 67, 1, 1, 'mad3'); L.elipse(76, 67, 1, 1, 'mad3')
    persona(L, 88, 54, ropa='rojo2', ropa2='rojo', mira=-1)               # la jefa de la caravana
    L.rect(86, 52, 98, 53, 'ocre')
    persona(L, 104, 56, ropa='azul0', ropa2='azul1', mira=-1, mochila='mad1')
    # el trato en el suelo: sal, aceite, clavos y semillas
    L.rect(70, 80, 78, 88, 'crema'); L.rect(71, 78, 77, 79, 'mad1')
    L.rect(82, 78, 85, 88, 'amar'); L.rect(83, 76, 84, 77, 'gris1')
    L.rect(90, 82, 98, 88, 'gris1'); L.p(92, 84, 'gris3'); L.p(95, 85, 'gris3')
    L.rect(102, 84, 107, 88, 'verde1'); L.p(104, 83, 'verde3')
    L.guardar('ev_caravana_sal')


def prueban_cerca():
    """Nivel 7: luna nueva; desde la torre se ven seis siluetas quietas del otro lado de la zanja."""
    L = Lienzo(); noche_base(L, 73, horizonte=44)
    # la zanja y el alambrado, vistos desde lo alto
    for y in range(66, 72):
        for x in range(W): L.p(x, y, 't0' if y < 70 else 'cielo0')
    for x in range(0, W, 12): L.rect(x, 54, x + 1, 66, 'mad1')
    for yy in (57, 61, 65): 
        for x in range(W): 
            if (x + yy) % 3: L.p(x, yy, 'gris1')
    for x in (30, 66, 100): L.linea(x - 3, 57, x + 3, 65, 'gris3'); L.linea(x + 3, 57, x - 3, 65, 'gris3')  # donde empujaron
    for i, x in enumerate((14, 34, 54, 76, 96, 114)):                    # seis siluetas, quietas
        silueta_verde(L, x, 24 + (i % 2) * 3, 20 - (i % 3) * 2, semilla=20 + i)
    # baranda de la torre en primer plano y la luz encendida
    L.rect(0, 84, 127, 87, 'mad1'); L.rect(0, 84, 127, 84, 'mad2')
    for x in range(4, W, 16): L.rect(x, 74, x + 2, 95, 'mad0')
    L.rect(0, 88, 127, 95, 't1')
    L.elipse(64, 76, 3, 3, 'crema'); L.luz(64, 66, 40, fuerza=0.35)
    L.guardar('ev_prueban_cerca')


def mata_jitomate(L, x, y, enroscada=False, rnd=None):
    L.linea(x, y, x, y - 20, 'verde1')
    for k in range(4):
        yy = y - 4 - k * 5
        for lado in (-1, 1):
            if enroscada and k % 2: L.elipse(x + lado * 3, yy, 2, 2, 'verde1'); L.p(x + lado * 3, yy, 'verde0')
            else: L.elipse(x + lado * 4, yy, 4, 2, 'verde2'); L.p(x + lado * 5, yy - 1, 'verde3')
    for k in range(2): L.elipse(x + (-3 if k else 4), y - 9 - k * 6, 2, 2, 'rojo')


def pulgon():
    """Nivel 8: bichitos verdes bajo las hojas del jitomate; agua con jabón al amanecer."""
    L = Lienzo()
    L.degradado(0, 40, ['naranja2', 'amar', 'crema'])              # amanecer, dentro del invernadero
    for x in range(0, W, 16): L.linea(x, 0, x + 8, 40, 'gris3')     # costillas del plástico
    L.suelo(40, ('t2', 't3', 't1'))
    L.rect(0, 56, 127, 60, 'mad1'); L.rect(0, 56, 127, 56, 'mad2')  # cama de cultivo
    rnd = random.Random(8)
    for i, x in enumerate(range(14, 120, 22)): mata_jitomate(L, x, 56, enroscada=i % 2 == 1)
    # hoja en primer plano, grande, con los pulgones
    L.elipse(46, 80, 26, 10, 'verde2'); L.elipse(46, 82, 24, 7, 'verde1'); L.linea(22, 80, 70, 78, 'verde3')
    for k in range(-2, 3): L.linea(46 + k * 9, 79, 50 + k * 9, 86, 'verde3')
    for _ in range(26):
        x = int(rnd.gauss(46, 12)); y = int(rnd.gauss(84, 2))
        L.p(x, y, 'verde3'); L.p(x + 1, y, 'amar2')
    L.elipse(84, 74, 3, 2, 'rojo'); L.p(83, 73, 't0'); L.p(85, 74, 't0'); L.p(84, 72, 't0')     # mariquita
    # atomizador con agua jabonosa
    L.rect(100, 70, 110, 88, 'azul1'); L.rect(100, 70, 102, 88, 'azul2'); L.rect(103, 64, 107, 69, 'gris2'); L.rect(96, 64, 103, 66, 'gris1')
    for i in range(5): L.p(92 - i * 2, 63 - (i % 2), 'hielo'); L.p(91 - i * 2, 66 + (i % 2), 'azul3')
    for i in range(4): L.elipse(104 + i % 2 * 3, 60 - i * 3, 1, 1, 'blanco')                  # burbujas
    L.guardar('ev_pulgon')


def sequia_invernadero():
    """Nivel 8: el arroyo es un hilo; el plástico del invernadero rasguñado junto al bidón."""
    L = Lienzo()
    L.degradado(0, 50, ['mad3', 'ocre', 'amar'])
    L.elipse(24, 16, 7, 7, 'crema')
    L.suelo(50, ('mad1', 'mad2', 't3'))
    for i in range(20): L.linea(rnd_x := (i * 37) % 128, 56 + (i * 13) % 36, rnd_x + 4, 58 + (i * 13) % 36, 'mad0')  # tierra agrietada
    # el invernadero: arco de plástico sobre costillas
    for y in range(26, 72):
        for x in range(54, 124):
            dy = (y - 72) / 46; dx = (x - 89) / 35
            if dx * dx + dy * dy <= 1: L.p(x, y, 'gris3' if (x // 8) % 2 else 'hielo')
    for x in range(58, 122, 8):
        for y in range(28, 72):
            if ((x - 89) / 35) ** 2 + ((y - 72) / 46) ** 2 <= 1 and (x - 89) ** 2 / 35 ** 2 + ((y - 72) / 46) ** 2 > 0.92 - 0.02: pass
        L.linea(x, 72, x, 72 - int(46 * math.sqrt(max(0, 1 - ((x - 89) / 35) ** 2))), 'gris1')
    L.rect(54, 72, 124, 73, 'mad0')
    L.rect(66, 54, 76, 71, 'azul1'); L.rect(66, 54, 68, 71, 'azul2'); L.rect(69, 51, 73, 53, 'gris1')  # bidón del goteo
    for k in range(4): L.linea(62 + k * 3, 44, 58 + k * 3, 60, 't0')                           # rasguños
    # el arroyo, apenas un hilo
    for x in range(0, 50):
        y = 84 + int(3 * math.sin(x / 6)); L.p(x, y, 'azul1'); L.p(x, y + 1, 'mad0')
    L.elipse(12, 85, 4, 1, 'azul0')
    # el brote nuevo junto a la puerta
    L.linea(120, 80, 120, 74, 'verde2'); L.p(119, 74, 'verde3'); L.p(121, 73, 'verde3'); L.p(118, 76, 'verde3')
    L.guardar('ev_sequia_invernadero')


def muro_tanque(L, x0, x1, y0, y1):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            fila = (y - y0) // 5; off = 6 if fila % 2 else 0
            junta = (y - y0) % 5 == 4 or (x - x0 + off) % 12 == 0
            L.p(x, y, 'gris0' if junta else 'piedra' if (x + y) % 7 else 'gris1')


def fuerzan_muro():
    """Nivel 9: el muro del tanque amaneció arañado de arriba abajo, con savia verde."""
    L = Lienzo()
    L.degradado(0, 30, ['cielo1', 'cielo2', 'gris1'])              # amanecer gris
    L.suelo(80, ('t2', 't1', 't3'))
    muro_tanque(L, 8, 120, 20, 80)
    L.rect(4, 16, 124, 20, 'gris1'); L.rect(4, 16, 124, 16, 'gris2')
    rnd = random.Random(91)
    for k in range(7):                                             # arañazos largos
        x = 18 + k * 15 + rnd.randint(-3, 3)
        for d in range(3): L.linea(x + d * 2, 24 + rnd.randint(0, 6), x + d * 2 - 4 + rnd.randint(-2, 2), 76, 'gris0')
    for _ in range(40):                                            # savia verde en las grietas
        x = rnd.randint(14, 114); y = rnd.randint(30, 78)
        L.p(x, y, 'verde3'); 
        if rnd.random() < 0.5: L.p(x, y + 1, 'verde2'); L.p(x, y + 2, 'verde1')
    for x in range(10, 120, 6): L.linea(x, 80, x + rnd.randint(-4, 4), 88 + rnd.randint(0, 6), 't0')   # raíces en el suelo
    persona(L, 100, 70, ropa='mad1', ropa2='mad2', mira=-1)          # Don Chui, mirando largo rato
    L.rect(98, 68, 108, 69, 'mad0')
    L.guardar('ev_fuerzan_muro')


def bebedero():
    """Nivel 9: a medianoche se acercan despacio y beben del bebedero, uno por uno."""
    L = Lienzo(); noche_base(L, 97, horizonte=72)
    L.elipse(100, 14, 6, 6, 'gris3'); L.elipse(100, 14, 5, 5, 'blanco')          # luna llena
    L.luz(100, 14, 22, color=(241, 245, 249), fuerza=0.22)
    muro_tanque(L, 0, 36, 44, 86); L.rect(0, 42, 38, 44, 'gris1')              # tu muro, en paz
    # el bebedero: una pileta de piedra con agua fuera del muro
    L.rect(52, 80, 92, 90, 'piedra'); L.rect(52, 80, 92, 81, 'gris1'); L.rect(55, 82, 89, 86, 'azul0')
    for x in range(56, 89, 4): L.p(x, 83, 'azul3')
    L.linea(36, 66, 54, 82, 'gris2')                                            # el tubo que lo llena
    # tres que beben, inclinados sobre el agua, contra el cielo de luna
    for i, x in enumerate((58, 70, 82)):
        L.linea(x, 80, x + 2, 56, 'cielo0'); L.linea(x + 1, 80, x + 3, 56, 'cielo0'); L.linea(x + 2, 80, x + 4, 57, 'cielo0')
        L.elipse(x + 7, 62 + i % 2, 3, 2.5, 'cielo0'); L.linea(x + 3, 57, x + 6, 61, 'cielo0')
        L.linea(x + 4, 60, x + 9, 79, 'cielo0'); L.p(x + 8, 62, 'verde3')
    silueta_verde(L, 102, 44, 30, semilla=41); silueta_verde(L, 116, 50, 26, semilla=42)
    for k in range(2):                                                          # canto bajito, de cuna
        for x in range(52, 124):
            y = 34 - k * 5 + 2 * math.sin(x / 5 + k)
            if (x + k) % 4 == 0: L.p(x, y, 'verde2' if k else 'verde3')
    L.guardar('ev_bebedero')


def refugio_vecino():
    """Nivel 10: por la radio de la red piden agua y semillas; una carretilla sube la loma."""
    L = Lienzo()
    L.degradado(0, 50, ['cielo2', 'naranja2', 'amar'])             # atardecer
    for x in range(W):                                             # la loma, y el otro refugio arriba
        h = 36 + int(12 * math.cos((x - 92) / 26))
        for y in range(h, 60): L.p(x, y, 'mad0' if (x + y) % 5 else 't2')
    L.rect(96, 18, 110, 26, 'mad1'); L.rect(94, 16, 112, 18, 'gris1'); L.rect(101, 21, 104, 24, 'amar')
    L.linea(108, 16, 108, 6, 'gris2'); L.p(108, 5, 'rojo')         # su antena
    for k in range(1, 4):                                          # la señal entre los dos refugios
        for a in range(200, 341, 12): L.p(108 + round(k * 5 * math.cos(math.radians(a))), 5 + round(k * 5 * math.sin(math.radians(a))) + 10, 'crema')
    L.suelo(60, ('t2', 't1', 't3'))
    # tu radio, abajo a la izquierda
    L.rect(6, 64, 34, 80, 'gris0'); L.rect(6, 64, 34, 65, 'gris1'); L.elipse(14, 72, 4, 4, 'gris1'); L.elipse(14, 72, 2, 2, 't0')
    for i in range(4): L.rect(22, 68 + i * 3, 31, 68 + i * 3, 'gris2')
    L.linea(30, 64, 36, 44, 'gris2'); L.p(36, 43, 'rojo'); L.rect(24, 75, 27, 77, 'verde3')
    # la carretilla con bidones y semillas, camino arriba
    L.rect(62, 66, 84, 74, 'gris1'); L.rect(62, 66, 84, 66, 'gris2'); L.elipse(86, 77, 3, 3, 'gris0')
    for k in range(3): L.rect(64 + k * 6, 58, 68 + k * 6, 65, 'azul1'); L.rect(65 + k * 6, 56, 67 + k * 6, 57, 'gris2')
    L.rect(82, 60, 86, 65, 'verde1'); L.p(84, 59, 'verde3')
    L.linea(62, 70, 54, 64, 'mad1')
    persona(L, 46, 54, ropa='azul0', ropa2='azul1', mira=1)        # quien vino a recogerlo
    L.guardar('ev_refugio_vecino')


if __name__ == '__main__':
    lona_rasgada(); pinon_trabado(); tormenta_arena(); apagon()
    rondas_nocturnas(); rastreadores(); caravana_sal(); prueban_cerca()
    pulgon(); sequia_invernadero(); fuerzan_muro(); bebedero(); refugio_vecino()
    print('listo')
