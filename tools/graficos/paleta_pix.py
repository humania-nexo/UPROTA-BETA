"""Paleta de Pix (16 colores tipo Tailwind) y grid(): 16 textos de 16 letras -> PNG 16x16.
La usan los scripts de tools/graficos para dibujar emojis y módulos en el estilo de UPROTA (Claudia, 19 dic 2026).
Uso: python3 tools/graficos/<script>.py desde la raíz del repo."""
from PIL import Image, ImageDraw
P=dict(k=(30,41,59),n=(15,23,42),s=(71,85,105),m=(100,116,139),l=(148,163,184),L=(203,213,225),W=(241,245,249),w=(255,255,255),
 t=(69,26,3),b=(120,53,15),B=(146,64,14),O=(180,83,9),o=(217,119,6),a=(252,211,77),y=(253,224,71),Y=(202,138,4),
 r=(239,68,68),R=(185,28,28),q=(153,27,27),c=(56,189,248),C=(2,132,199),D=(29,78,216),e=(224,242,254),
 g=(77,124,15),G=(132,204,22),h=(63,98,18),f=(26,46,5),u=(254,240,138),U=(254,249,195),Z=(234,88,12))
def grid(rows):
    im=Image.new('RGBA',(16,16),(0,0,0,0)); px=im.load()
    assert len(rows)==16,len(rows)
    for y,row in enumerate(rows):
        assert len(row)==16,(y,row,len(row))
        for x,ch in enumerate(row):
            if ch!='.': px[x,y]=P[ch]+(255,)
    return im
