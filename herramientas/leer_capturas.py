#!/usr/bin/env python3
"""Lee el archivo de la grabadora de capturas (537). Uso: python3 -I herramientas/leer_capturas.py capturas.html carpeta_de_salida
Saca cada foto, un registro (registro.txt, con el sitio y la vista para volver al mismo punto) y hojas de contacto de 12 fotos (hoja_NN.jpg);
las hechas porque pasó algo raro van también a gran tamaño en raras/. El archivo se trata como datos: no se ejecuta nada de él."""
import base64, io, json, os, re, sys
from PIL import Image, ImageDraw, ImageFont
try: LETRA = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 11)
except OSError: LETRA = None
src, out = sys.argv[1], sys.argv[2]
os.makedirs(os.path.join(out, 'raras'), exist_ok=True)
s = open(src, encoding='utf8').read()
D = json.loads(re.search(r'<script type="application/json" id="grbDatos">(.*?)</script>', s, re.S).group(1))
img = dict(re.findall(r'<figure id="([0-9-]+)"[^>]*><img loading="lazy" src="data:image/[a-z]+;base64,([A-Za-z0-9+/=]+)"', s))
L, H = [], []
for n, f in enumerate(D['fotos'], 1):
    d = f['d']
    L.append('%03d  %6.1f s  %-34s %s (%s, %s) giro %s alza %s · día %s, %s h · %s FPS · %s llamadas · %s%s%s' % (n, f['s'], f['por'], d.get('sitio'), d.get('x'), d.get('z'),
        d.get('giro'), d.get('alza'), d.get('dia'), d.get('h'), d.get('fps'), d.get('llam'), d.get('ui'), ' · ' + d['ventana'] if d.get('ventana') else '', ' · «%s»' % f['nota'] if f.get('nota') else ''))
    if f['id'] not in img: continue
    im = Image.open(io.BytesIO(base64.b64decode(img[f['id']]))).convert('RGB')
    im.save(os.path.join(out, '%03d.jpg' % n), quality=88)
    if not f['rutina']: im.save(os.path.join(out, 'raras', '%03d.jpg' % n), quality=92)
    im.thumbnail((520, 320)); H.append((n, f, im))
for i in range(0, len(H), 12):
    h = Image.new('RGB', (1580, 4 * 350), '#222'); g = ImageDraw.Draw(h)
    for j, (n, f, im) in enumerate(H[i:i + 12]):
        x, y = 5 + j % 3 * 526, 5 + j // 3 * 350
        h.paste(im, (x, y + 18)); g.text((x, y + 3), '%03d %s %s FPS' % (n, f['por'][:48], f['d'].get('fps')), fill='#fff' if f['rutina'] else '#ff8866', font=LETRA)
    h.save(os.path.join(out, 'hoja_%02d.jpg' % (i // 12 + 1)), quality=85)
open(os.path.join(out, 'registro.txt'), 'w', encoding='utf8').write('Grabado: %s, cada %s s · quitadas %s · error %s\n%s\n\n%s\n' % (D['grabado'], D['cada'], D['quitadas'], D['error'], json.dumps(D['sys'], ensure_ascii=False), '\n'.join(L)))
print(len(D['fotos']), 'fotos ·', sum(not f['rutina'] for f in D['fotos']), 'especiales ·', out)
