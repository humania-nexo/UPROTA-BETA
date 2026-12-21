"""Portadas 80x112 de los 10 libros de sabiduría (idea del Director, 21 dic 2026:
«que cuando lo reciba la persona pueda ver una ilustración… tipo libro antiguo con
adornos en la portada»). Dibujadas por Claudia (IA del equipo de SAPIENSIA Clan)
con la paleta de Pix.

Cada portada: piel de color propio, doble filete dorado, esquineras, un emblema al centro
y una placa vacía abajo. El libro se ve ligeramente girado (petición del Director): la
portada, el lomo con sus nervios a la izquierda y el canto de las hojas arriba. El título NO va en los píxeles: el juego
lo escribe en letra real sobre la placa (css .portada-libro), para que siempre se lea.

Uso, desde la raíz del repo:  python3 tools/graficos/portadas_libros.py
Sale en assets/sprites/libros/<id>.png
"""
import math, os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ilustraciones_eventos import C

OUT = 'assets/sprites/libros/'
W, H = 80, 112
ORO, ORO2, ORO3 = (217, 119, 6), (252, 211, 77), (254, 240, 138)
PLACA = (40, 26, 16, 0)


def mezcla(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


class Portada:
    def __init__(self, piel):
        self.piel = piel
        self.oscuro = mezcla(piel, (8, 6, 4), 0.45)
        self.claro = mezcla(piel, (255, 240, 200), 0.18)
        self.im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); self.px = self.im.load()

    def p(self, x, y, c):
        if 0 <= x < W and 0 <= y < H:
            c = C[c] if isinstance(c, str) else c
            self.px[int(x), int(y)] = c if len(c) == 4 else c + (255,)

    def rect(self, x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1): self.p(x, y, c)

    def elipse(self, cx, cy, rx, ry, c):
        for y in range(int(cy - ry), int(cy + ry) + 1):
            for x in range(int(cx - rx), int(cx + rx) + 1):
                if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1: self.p(x, y, c)

    def linea(self, x0, y0, x1, y1, c):
        n = max(abs(x1 - x0), abs(y1 - y0), 1)
        for i in range(n + 1): self.p(round(x0 + (x1 - x0) * i / n), round(y0 + (y1 - y0) * i / n), c)

    # ------------------------------------------------------------ el libro
    def tapas(self):
        # sombra del bloque de hojas (canto derecho y abajo)
        self.rect(4, 4, 79, 111, (241, 229, 200))
        for y in range(5, 111, 2): self.linea(76, y, 79, y, (205, 190, 160))
        self.rect(4, 108, 79, 111, (205, 190, 160))
        # tapa con su piel: tramado suave y desgaste en los bordes
        for y in range(0, 108):
            for x in range(0, 76):
                c = self.piel
                if (x * 7 + y * 3) % 11 == 0: c = self.claro
                if (x * 5 + y * 9) % 13 == 0: c = self.oscuro
                if x < 1 or y < 1 or x > 74 or y > 106: c = self.oscuro
                self.p(x, y, c)
        # lomo con nervios
        self.rect(0, 0, 9, 107, self.oscuro); self.rect(10, 0, 10, 107, mezcla(self.oscuro, (0, 0, 0), 0.4))
        for y in (12, 34, 72, 94):
            self.rect(0, y, 9, y + 2, self.piel); self.rect(0, y, 9, y, self.claro)
        for y in range(18, 90, 4): self.p(4, y + 2 * ((y // 4) % 2), ORO)
        # doble filete dorado
        for d, c in ((15, ORO), (18, ORO2)):
            pass
        self.marco(15, 4, 71, 103, ORO); self.marco(17, 6, 69, 101, ORO2)
        for (x, y, sx, sy) in ((17, 6, 1, 1), (69, 6, -1, 1), (17, 101, 1, -1), (69, 101, -1, -1)):
            self.esquinera(x, y, sx, sy)

    def marco(self, x0, y0, x1, y1, c):
        for x in range(x0, x1 + 1): self.p(x, y0, c); self.p(x, y1, c)
        for y in range(y0, y1 + 1): self.p(x0, y, c); self.p(x1, y, c)

    def esquinera(self, x, y, sx, sy):
        """Florón de esquina: hoja de 3 lóbulos y volutas."""
        for i in range(1, 7): self.p(x + sx * i, y + sy * i, ORO2)
        for (a, b) in ((2, 1), (3, 1), (1, 2), (1, 3), (4, 2), (2, 4), (5, 3), (3, 5)):
            self.p(x + sx * a, y + sy * b, ORO)
        self.p(x + sx * 6, y + sy * 6, ORO3); self.p(x + sx * 7, y + sy * 5, ORO); self.p(x + sx * 5, y + sy * 7, ORO)

    def placa(self):
        """Placa del título (el texto lo pone el juego encima)."""
        y0, y1 = 69, 97
        self.rect(20, y0, 66, y1, ORO); self.rect(21, y0 + 1, 65, y1 - 1, ORO2)
        self.rect(23, y0 + 3, 63, y1 - 3, mezcla(self.oscuro, (0, 0, 0), 0.25))
        for x in (20, 66):
            for y in (y0, y1): self.p(x, y, self.piel)
        for x in (43,): self.p(x, y0 - 2, ORO2); self.p(x - 1, y0 - 1, ORO); self.p(x + 1, y0 - 1, ORO)

    def guardar(self, nombre):
        os.makedirs(OUT, exist_ok=True); en_tres_cuartos(self).save(OUT + nombre + '.png')


DX, DY = 12, 7          # cuánto se ve del lomo (ancho) y del canto de arriba (alto)
FX0, FX1, FY1 = 11, 75, 107   # recorte de la tapa dibujada de frente


def en_tres_cuartos(P):
    """Gira el libro: la tapa de frente, el lomo como un paralelogramo a la izquierda
    y el canto de las hojas arriba (proyección oblicua, sin deformar los píxeles)."""
    tapa = P.im.crop((FX0, 0, FX1 + 1, FY1 + 1))
    fw, fh = tapa.size
    out = Image.new('RGBA', (fw + DX, fh + DY), (0, 0, 0, 0)); px = out.load()
    lomo, lomo2, lomo_luz = P.oscuro, mezcla(P.oscuro, (0, 0, 0), 0.35), mezcla(P.piel, (255, 240, 200), 0.1)
    hoja, hoja2 = (241, 229, 200), (205, 190, 160)
    # canto de arriba: hojas entre la tapa trasera y la delantera
    for y in range(DY):
        x0 = round(y * DX / DY)
        for x in range(x0, x0 + fw):
            c = hoja if y % 2 else hoja2
            if y == 0: c = lomo                          # borde de la tapa trasera
            if x - x0 > fw - 3: c = P.piel if y else lomo   # la tapa sobresale un poco
            px[x, y] = c + (255,)
    # lomo: un paralelogramo de la arista trasera a la delantera
    for x in range(DX):
        t = x / DX
        y0 = round(t * DY)
        for y in range(y0, y0 + fh):
            yy = y - y0
            c = lomo if x > 1 else lomo2
            if x == DX - 1: c = lomo2                    # el pliegue con la tapa
            if any(b <= yy <= b + 2 for b in (12, 34, 72, 94)):
                c = lomo_luz if yy in (12, 34, 72, 94) else P.piel   # nervios
            elif 18 <= yy <= 90 and x == DX // 2 and yy % 4 == 0:
                c = ORO
            px[x, y] = c + (255,)
    out.alpha_composite(tapa, (DX, DY))
    # luz suave sobre la tapa del lado del lomo
    for y in range(DY, DY + fh):
        r, g, b, a = px[DX, y]; px[DX, y] = (min(255, r + 25), min(255, g + 20), min(255, b + 15), a)
    return out


CX, CY = 43, 38   # centro del emblema


def medallon(P, r=17):
    P.elipse(CX, CY, r, r, ORO); P.elipse(CX, CY, r - 1, r - 1, mezcla(P.oscuro, (0, 0, 0), 0.2))
    for a in range(0, 360, 30):
        P.p(CX + round((r + 2) * math.cos(math.radians(a))), CY + round((r + 2) * math.sin(math.radians(a))), ORO2)


def biblia():
    P = Portada((92, 22, 28)); P.tapas()
    # cruz con rayos de luz
    for a in range(0, 360, 22):
        for k in range(14, 22, 2):
            P.p(CX + round(k * math.cos(math.radians(a))), CY + round(k * math.sin(math.radians(a))), ORO if k > 17 else ORO2)
    P.rect(CX - 2, CY - 15, CX + 2, CY + 16, ORO2); P.rect(CX - 10, CY - 7, CX + 10, CY - 3, ORO2)
    P.rect(CX - 1, CY - 14, CX - 1, CY + 15, ORO3); P.rect(CX - 9, CY - 6, CX + 9, CY - 6, ORO3)
    P.rect(CX + 2, CY - 15, CX + 2, CY + 16, ORO); P.rect(CX - 10, CY - 3, CX + 10, CY - 3, ORO)
    P.placa(); P.guardar('obj_biblia')


def apoyo_mutuo():
    P = Portada((30, 82, 48)); P.tapas(); medallon(P)
    # panal: siete celdas hexagonales, cada una sostiene a la otra
    def hexa(cx, cy, r, c, relleno):
        pts = [(cx + r * math.cos(math.radians(60 * i + 30)), cy + r * math.sin(math.radians(60 * i + 30))) for i in range(6)]
        for y in range(int(cy - r), int(cy + r) + 1):
            for x in range(int(cx - r), int(cx + r) + 1):
                if abs(x - cx) * 2 / math.sqrt(3) + abs(y - cy) <= r * 1.0 and abs(x - cx) <= r * 0.87: P.p(x, y, relleno)
        for i in range(6): P.linea(round(pts[i][0]), round(pts[i][1]), round(pts[(i + 1) % 6][0]), round(pts[(i + 1) % 6][1]), c)
    for (dx, dy) in ((0, 0), (0, -9), (0, 9), (-8, -4.5), (8, -4.5), (-8, 4.5), (8, 4.5)):
        hexa(CX + dx, CY + dy, 5, ORO2, ORO if (dx, dy) != (0, 0) else ORO3)
    for (x, y) in ((CX - 13, CY - 12), (CX + 12, CY + 11)):          # dos abejas
        P.rect(x, y, x + 2, y + 1, C['t0']); P.p(x + 1, y - 1, C['hielo']); P.p(x + 2, y - 1, C['hielo'])
    P.placa(); P.guardar('obj_apoyo_mutuo_kropotkin')


def epicteto():
    P = Portada((120, 72, 30)); P.tapas(); medallon(P)
    # lámpara de aceite de barro con su llama
    P.elipse(CX, CY + 6, 11, 5, C['mad2']); P.elipse(CX, CY + 5, 10, 3, C['mad3'])
    P.rect(CX + 8, CY + 2, CX + 13, CY + 5, C['mad2']); P.p(CX + 13, CY + 2, C['mad3'])   # pico
    P.elipse(CX - 10, CY + 4, 3, 3, C['mad1']); P.elipse(CX - 10, CY + 4, 1, 1, mezcla(P.oscuro, (0, 0, 0), .2))  # asa
    P.elipse(CX, CY + 3, 2, 1, C['t0'])
    P.elipse(CX + 13, CY - 3, 2, 4, C['naranja2']); P.elipse(CX + 13, CY - 2, 1, 2, C['amar2']); P.p(CX + 13, CY - 7, C['naranja'])
    P.rect(CX - 8, CY + 11, CX + 8, CY + 12, ORO)
    P.placa(); P.guardar('obj_enquiridion_epicteto')


def seneca():
    P = Portada((28, 46, 92)); P.tapas(); medallon(P)
    # carta doblada con sello de lacre
    P.rect(CX - 12, CY - 7, CX + 12, CY + 9, C['crema']); P.rect(CX - 12, CY + 8, CX + 12, CY + 9, (220, 205, 150))
    P.linea(CX - 12, CY - 7, CX, CY + 2, (200, 185, 130)); P.linea(CX + 12, CY - 7, CX, CY + 2, (200, 185, 130))
    P.elipse(CX, CY + 2, 4, 4, C['rojo2']); P.elipse(CX - 1, CY + 1, 2, 2, C['rojo']); P.p(CX, CY + 2, C['rojo2'])
    for i in range(3): P.linea(CX - 9, CY + 5 + i, CX - 5, CY + 5 + i, (200, 185, 130)) if i < 0 else None
    P.placa(); P.guardar('obj_cartas_lucilio_seneca')


def sun_tzu():
    P = Portada((140, 26, 20)); P.tapas(); medallon(P)
    # estandarte en su asta, ondeando
    P.rect(CX - 9, CY - 14, CX - 8, CY + 15, C['mad1']); P.p(CX - 9, CY - 15, ORO3); P.p(CX - 8, CY - 15, ORO3)
    for x in range(CX - 7, CX + 11):
        ond = round(2 * math.sin((x - CX) / 3))
        for y in range(CY - 12 + ond, CY + 2 + ond):
            P.p(x, y, ORO2 if (x + y) % 9 else ORO)
    for y in range(CY - 9, CY - 1): P.p(CX + 1 + round(2 * math.sin((CX + 1 - CX) / 3)), y, C['rojo2'])  # trazo del emblema
    P.linea(CX - 2, CY - 6, CX + 4, CY - 6, C['rojo2']); P.linea(CX - 1, CY - 3, CX + 5, CY - 3, C['rojo2'])
    for x in range(CX - 6, CX + 11, 3): P.p(x, CY + 3 + round(2 * math.sin((x - CX) / 3)), ORO)  # flecos
    P.placa(); P.guardar('obj_arte_guerra_sun_tzu')


def tao():
    P = Portada((22, 78, 66)); P.tapas(); medallon(P, 16)
    r = 12; claro, oscuro = C['crema'], (18, 16, 14)
    for y in range(CY - r, CY + r + 1):
        for x in range(CX - r, CX + r + 1):
            dx, dy = x - CX, y - CY
            if dx * dx + dy * dy > r * r: continue
            c = claro if dx < 0 else oscuro
            if dx * dx + (dy + r / 2) ** 2 <= (r / 2) ** 2: c = oscuro
            if dx * dx + (dy - r / 2) ** 2 <= (r / 2) ** 2: c = claro
            if dx * dx + (dy + r / 2) ** 2 <= 4: c = claro
            if dx * dx + (dy - r / 2) ** 2 <= 4: c = oscuro
            P.p(x, y, c)
    P.placa(); P.guardar('obj_tao_te_ching')


def musashi():
    P = Portada((34, 34, 78)); P.tapas(); medallon(P)
    # dos espadas cruzadas (la larga y la corta), con su guarda redonda
    for (x0, y0, x1, y1, guarda) in ((CX - 12, CY + 12, CX + 12, CY - 12, (CX - 7, CY + 7)), (CX + 10, CY + 10, CX - 8, CY - 8, (CX + 6, CY + 6))):
        P.linea(x0, y0, x1, y1, C['gris3']); P.linea(x0 + 1, y0, x1 + 1, y1, C['gris2'])
        P.elipse(guarda[0], guarda[1], 2, 2, ORO)
    P.linea(CX - 12, CY + 12, CX - 9, CY + 9, C['t0']); P.linea(CX + 10, CY + 10, CX + 8, CY + 8, C['t0'])  # mangos
    P.elipse(CX, CY - 13, 2, 2, C['rojo'])   # sol rojo
    P.placa(); P.guardar('obj_cinco_anillos_musashi')


def dhammapada():
    P = Portada((176, 96, 20)); P.tapas(); medallon(P)
    # flor de loto sobre el agua
    for (dx, h, c) in ((0, 13, ORO3), (-6, 10, ORO2), (6, 10, ORO2), (-11, 6, ORO), (11, 6, ORO)):
        for y in range(h):
            w = max(0, round(3 * math.sin(math.pi * y / h)))
            for x in range(-w, w + 1): P.p(CX + dx + x + (round(y * dx / 26)), CY + 6 - y, c)
    for x in range(CX - 13, CX + 14, 2): P.p(x, CY + 8, C['azul2']); P.p(x + 1, CY + 9, C['azul1'])
    P.placa(); P.guardar('obj_dhammapada')


def gracian():
    P = Portada((84, 36, 92)); P.tapas(); medallon(P)
    # el espejo de la Prudencia, con su mango
    P.elipse(CX, CY - 3, 9, 11, ORO); P.elipse(CX, CY - 3, 7, 9, C['azul3']); P.elipse(CX - 2, CY - 6, 2, 3, C['hielo'])
    P.rect(CX - 1, CY + 8, CX + 1, CY + 15, ORO); P.p(CX, CY + 16, ORO2)
    # serpiente que se enrosca en el mango (atributo clásico de la Prudencia)
    for i, y in enumerate(range(CY + 7, CY + 16)): P.p(CX + (2 if i % 4 < 2 else -2), y, C['verde3'])
    P.p(CX + 3, CY + 6, C['verde3']); P.p(CX + 4, CY + 6, C['rojo'])
    P.placa(); P.guardar('obj_arte_prudencia_gracian')


def nietzsche():
    P = Portada((54, 60, 70)); P.tapas(); medallon(P)
    # cumbre con el rayo encima
    for y in range(CY + 2, CY + 14):
        w = (y - CY - 2)
        for x in range(CX - w, CX + w + 1): P.p(x, y, C['gris1'] if x < CX else C['gris0'])
    P.p(CX, CY + 2, C['blanco']); P.p(CX - 1, CY + 3, C['blanco']); P.p(CX + 1, CY + 3, C['gris3'])
    for (x, y) in ((CX + 4, CY - 14), (CX + 1, CY - 9), (CX + 5, CY - 8), (CX + 1, CY - 2)):
        pass
    P.linea(CX + 5, CY - 15, CX, CY - 7, ORO3); P.linea(CX, CY - 7, CX + 5, CY - 7, ORO3); P.linea(CX + 5, CY - 7, CX - 1, CY + 1, ORO3)
    P.linea(CX + 6, CY - 15, CX + 1, CY - 7, ORO2); P.linea(CX + 6, CY - 7, CX, CY + 1, ORO2)
    P.placa(); P.guardar('obj_humano_demasiado_humano')


if __name__ == '__main__':
    biblia(); apoyo_mutuo(); epicteto(); seneca(); sun_tzu(); tao(); musashi(); dhammapada(); gracian(); nietzsche()
    print('listo')
