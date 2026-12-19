"""Genera el fondo de mundo (320x176) de cada nivel: la escena de Pix al centro,
extendida a los lados y abajo, y limpia de props que ahora se construyen."""
import random
from PIL import Image
SRC='assets/sprites/refugio/'
OUT='assets/sprites/refugio/mundo/'
FS=['refugio_lvl0_punto_cero','refugio_lvl1_cajones','refugio_lvl2_techo','refugio_lvl3_huerto','refugio_lvl4_taller','refugio_lvl5_fortaleza','refugio_lvl6_taller_restauracion','refugio_lvl7_enclave_comercial','refugio_lvl8_complejo_autosustentable','refugio_lvl9_santuario_comunitario','refugio_lvl10_ciudadela_libre']
W,H,EXT_TOP=320,176,40; OX=(W-128)//2
# cajas a borrar (x0,y0,x1,y1) en coordenadas de la escena 128x96, y columnas limpias de muestra
BORRAR={0:[(93,70,108,81)],1:[(95,55,112,78)],2:[(94,57,111,78)],3:[(10,55,29,79),(88,59,125,83)],4:[(3,56,27,81),(94,59,115,78),(79,4,91,31)]}
LIMPIAS={0:list(range(110,128)),1:list(range(114,128)),2:list(range(113,128)),3:list(range(0,9))+list(range(126,128)),4:list(range(118,128))}
import os; os.makedirs(OUT,exist_ok=True)
for n,f in enumerate(FS):
    random.seed(n)
    sc=Image.open(SRC+f+'.png').convert('RGBA'); px=sc.load()
    for (x0,y0,x1,y1) in BORRAR.get(n,[]):
        cols=LIMPIAS[n]
        for y in range(y0,y1+1):
            for x in range(x0,x1+1): px[x,y]=px[random.choice(cols),y]
    w=Image.new('RGBA',(W,H)); wp=w.load()
    for y in range(H):
        sy=y-EXT_TOP
        for x in range(W):
            sx=x-OX
            if 0<=sx<128 and 0<=sy<96: wp[x,y]=px[sx,sy]; continue
            yy=min(max(sy,0),95)
            if sy>95: yy=80+(sy-96)%16   # suelo: repite las filas bajas
            if sy<0: yy=0
            cols=range(0,4) if (sx<0 or n>=5) and sy<=95 else range(124,128) if sx>=128 and sy<=95 else range(0,4)
            wp[x,y]=px[random.choice(list(cols)),yy]
    w.save(OUT+f'mundo_lvl{n}.png')
print('ok')
