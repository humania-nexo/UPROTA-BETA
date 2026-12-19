"""Módulos del diorama del refugio dibujados por Claudia (letrina+alacena, filtro, horno solar).
Uso: python3 tools/graficos/modulos_refugio.py desde la raíz del repo."""
import sys; sys.path.insert(0,__import__('os').path.dirname(__file__))
from paleta_pix import P
from PIL import Image
def g(rows):
    w=max(len(r) for r in rows); im=Image.new('RGBA',(w,len(rows)),(0,0,0,0)); px=im.load()
    for y,r in enumerate(rows):
        for x,c in enumerate(r):
            if c!='.': px[x,y]=P[c]+(255,)
    return im
OUT='assets/sprites/refugio/'
# Letrina seca (caseta con luna) + alacena (estante con frascos)
letrina=g([
'...lllllllll............',
'..llLLLLLLLll...........',
'..BBBBBBBBBBB...........',
'..BoooBooooBB...........',
'..BooBBBoooBB...........',
'..BoooBooooBB...........',
'..BooooooooBB..BBBBBBBB.',
'..BoBBBBBBoBB..BcceaaYB.',
'..BoBooooBoBB..BBBBBBBB.',
'..BoBooooBoBB..BrrGGooB.',
'..BoBooaoBoBB..BBBBBBBB.',
'..BoBooooBoBB..BuuucceB.',
'..BoBooooBoBB..BBBBBBBB.',
'..BoBooooBoBB..B......B.',
'..BoBBBBBBoBB..B......B.',
'..BBBBBBBBBBB..B......B.',
])
# Filtro: tambo azul elevado con canaleta y llave
filtro=g([
'mmmmmmmm........',
'.......mm.......',
'........m.......',
'....CCCCCCCC....',
'....CcCCCCCD....',
'....CcCCCCCD....',
'....CcCCCCCD....',
'....DDDDDDDD....',
'....CcCCCCCD....',
'....CcCCCCCDll..',
'....CcCCCCCD.l..',
'....DDDDDDDD.c..',
'.....b....b.....',
'.....b....b.....',
'....bbbbbbbb....',
'.....b....b.....',
])
# Horno solar: caja con vidrio y reflector levantado
horno=g([
'....LLLLLLLLLL......',
'...LWWWWWWWWWWL.....',
'...LWLLLLLLLLWL.....',
'..LWLLLLLLLLLLWL....',
'..LLLLLLLLLLLLLL....',
'..kkeeeeeeeeeekk....',
'..BkeckkkkkkcekB....',
'..BkekkkkkkkkekB....',
'..BBBBBBBBBBBBBB....',
'..BooooooooooooB....',
'..BBBBBBBBBBBBBB....',
])
for n,im in [('modulo_letrina_alacena',letrina),('modulo_filtro_agua',filtro),('modulo_horno_solar',horno)]: im.save(OUT+n+'.png'); print(n, im.size)
