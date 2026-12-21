"""Genera el fondo de mundo (320x176) de cada nivel: la escena de Pix al centro,
extendida a los lados y abajo, y limpia de props que ahora se construyen.
OJO: los mundos 5 a 10 y sus luces los rehace refugio_niveles_altos.py; corre ese después de este."""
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
LUCES={}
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
    # Cielo transparente (relleno desde arriba con los 3 tonos de cielo de Pix), para que
    # el cielo animado de cada hora se vea detrás. Ver DioramaEngine.
    CIELO={(15,23,42),(30,41,59),(51,65,85)}
    pila=[(x,0) for x in range(W)]; vistos=set()
    while pila:
        x,y=pila.pop()
        if (x,y) in vistos or not(0<=x<W and 0<=y<H): continue
        vistos.add((x,y))
        if wp[x,y][:3] not in CIELO: continue
        wp[x,y]=(0,0,0,0)
        pila+= [(x+1,y),(x-1,y),(x,y+1),(x,y-1)]
    w.save(OUT+f'mundo_lvl{n}.png')
    # Luces (ventanas encendidas): grupos de píxeles amarillos de la escena, en coords del mundo.
    amarillos={(252,211,77),(253,224,71),(250,204,21),(234,179,8),(253,230,138)}
    pts={(x,y) for y in range(96) for x in range(128) if px[x,y][3] and px[x,y][:3] in amarillos}
    comps=[]
    while pts:
        pila=[pts.pop()]; c=[]
        while pila:
            q=pila.pop(); c.append(q)
            for d in [(1,0),(-1,0),(0,1),(0,-1)]:
                r=(q[0]+d[0],q[1]+d[1])
                if r in pts: pts.remove(r); pila.append(r)
        xs=[a for a,_ in c]; ys=[b for _,b in c]
        if max(xs)-min(xs)>=2 and max(ys)-min(ys)>=2 and min(ys)>=35:  # ventanas: no postes ni banderas
            comps.append([round(sum(xs)/len(xs))+OX, round(sum(ys)/len(ys))+EXT_TOP])
    LUCES[n]=comps
import json
with open('js/data/luces_refugio.js','w') as f:
    f.write('/** Generado por tools/graficos/generar_mundo_refugio.py: ventanas encendidas de cada escena\n * (coordenadas del mundo de 320x176). No editar a mano. */\n')
    f.write('export const LUCES_REFUGIO = '+json.dumps(LUCES)+';\n')
print('ok', LUCES)
