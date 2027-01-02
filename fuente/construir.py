# Construye atenas.html: une la plantilla fuente/atenas.src.html con los módulos de fuente/codigo/, incrusta en fuente/atenas.src.html, en base64, modelos/atenas_modelos.glb (marcador @@GLB@@)
# y la imagen de «La escuela de Atenas» de Rafael (marcador @@RAFAEL@@); i18n.py añade las traducciones al catalán y al inglés
import base64, pathlib, sys, hashlib, json, re
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import i18n
raiz = pathlib.Path(__file__).resolve().parent.parent
# la copia comprimida con gltfpack (herramientas/comprimir_modelos.sh), si se hizo con el original de ahora: modelos/cc/origenes.json guarda la
# huella de cada original. Antes se miraba la fecha del archivo, que cambia al clonar el repositorio: salían los modelos sin comprimir (+18 MB)
_cc = raiz / 'modelos' / 'cc'
CC_H = json.loads((_cc / 'origenes.json').read_text()) if (_cc / 'origenes.json').exists() else {}
CC_VIEJAS = []
def MOD(n):
    o, c = raiz / 'modelos' / n, _cc / n
    if c.exists() and (not o.exists() or CC_H.get(n) == hashlib.sha1(o.read_bytes()).hexdigest()): return c
    if c.exists(): CC_VIEJAS.append(n)   # hecha con un original anterior: se usa el original, sin comprimir
    return o
src = (raiz / 'fuente' / 'atenas.src.html').read_text(encoding='utf-8')
# el código está repartido en módulos (fuente/codigo/NNN_nombre.js); se unen en orden en el marcador @@CODIGO@@
mods = sorted((raiz / 'fuente' / 'codigo').glob('*.js'))
assert mods, 'no hay módulos en fuente/codigo'
assert src.count('@@CODIGO@@') == 1, 'falta el marcador @@CODIGO@@'
# cada módulo empieza apuntando su nombre en __MOD (376 lo usa para medir por separado cada envoltura del dibujo)
# mejora 1 del plan (22/12): tras cada módulo, __capa() mira si ha ampliado alguna de las funciones con muchas capas (uxTick, sqMount…)
# y, si es así, mide esa capa por separado (490_capas_medidas.js hace el informe). Apagado de serie; se enciende en la prueba o con ?capas=1.
CAPA_PRE = (open(raiz / 'fuente' / 'codigo_capas_pre.js', encoding='utf-8').read() if (raiz / 'fuente' / 'codigo_capas_pre.js').exists() else '')
# mejora 4 del plan (23/12): cada catch vacío apunta el fallo con __nE (codigo_capas_pre.js) en vez de tragárselo
NERR_FUERA = ('219', '220', '359', '490', '409', '410')
_nerr_re = re.compile(r'catch\s*(?:\(\s*(\w+)\s*\))?\s*\{\s*\}')
NERR_N = [0]
def _nerr(m, t):
    if '__nE' not in CAPA_PRE or m.stem.startswith('000') or m.stem[:3] in NERR_FUERA: return t
    def f(x):
        NERR_N[0] += 1
        v = x.group(1) or '__e'
        return "catch(%s){__nE('%s',%s)}" % (v, m.stem[:3], v)
    return _nerr_re.sub(f, t)
# créditos: una sola lista (fuente/creditos.json) para el juego (512_creditos.js) y para CREDITOS.md
CRED = json.loads((raiz / 'fuente' / 'creditos.json').read_text(encoding='utf-8'))
def _md(t): return re.sub(r'</?code>', '`', re.sub(r'<a href="([^"]+)"[^>]*>(.*?)</a>', r'[\2](\1)', t))
(raiz / 'CREDITOS.md').write_text('# Créditos y licencias de Nóstos\n\n<!-- Lo escribe fuente/construir.py a partir de fuente/creditos.json: los cambios se hacen allí. -->\n\n'
    + ''.join('- **%s.** %s\n' % (a, _md(b)) for a, b in CRED['licencia']) + '\nTextos de las licencias: [código](LICENSE) y [contenido](LICENCIA_CONTENIDO.md).\n'
    + ''.join('\n## %s\n\n%s' % (x['t'], ''.join('- %s\n' % _md(p) for p in x['p'])) for x in CRED['secciones']), encoding='utf-8')
LEGAL = ('LICENSE', 'LICENCIA_CONTENIDO.md', 'CREDITOS.md')   # van también en la web
def _capa_mod(m):
    t = m.read_text(encoding='utf-8')
    if '@@CREDITOS@@' in t: t = t.replace("'@@CREDITOS@@'", json.dumps(CRED, ensure_ascii=False))
    t = _nerr(m, t)
    if CAPA_PRE and m.stem == '000_inicio':   # la puerta: lee y cambia, por su nombre, una función de dentro de la función que envuelve todo el juego
        assert '"use strict";\n' in t
        t = t.replace('"use strict";\n', '"use strict";\nconst __capaG=function(k,v){return arguments.length>1?eval(k+"=v"):eval(k);};\n', 1)
    return t
_capa_in = [False]
def _capa_call(m):
    if not CAPA_PRE: return ''
    if m.stem == '000_inicio': _capa_in[0] = True
    return ("\n;__capa('%s',typeof __capaG==='function'?__capaG:null);\n" % m.stem) if _capa_in[0] else ''
def _une(ms):
    _capa_in[0] = False
    return CAPA_PRE + ''.join(("var __MOD='%s';\n" % m.stem) + _capa_mod(m) + _capa_call(m) for m in ms)
# Tebas (tercera época): su propio paquete de código. Módulos comunes (fuente/tebas/modulos.txt) + los de fuente/tebas, por orden de nombre;
# 000z_huecos.js (herramientas/tebas_huecos.js) lleva vacío lo que el motor nombra y allí no va
_tl = re.sub(r'#.*', '', (raiz / 'fuente' / 'tebas' / 'modulos.txt').read_text(encoding='utf-8')).split()
mods_t = sorted([m for m in mods if any(m.stem == p or m.stem.startswith(p + '_') for p in _tl)] + list((raiz / 'fuente' / 'tebas').glob('*.js')), key=lambda m: m.name)
src_t = src.replace('@@CODIGO@@', _une(mods_t))
src = src.replace('@@CODIGO@@', _une(mods))
print('catch vacíos que ahora apuntan el fallo:', NERR_N[0])
glb = (raiz / 'modelos' / 'atenas_modelos.glb').read_bytes()
glb2 = (raiz / 'modelos' / 'animales.glb').read_bytes()   # animales (modelos/animales.blend)
img = (raiz / 'modelos' / 'escuela_de_atenas.jpg').read_bytes()
import gzip
# personajes hechos en Blender (herramientas/blender/personajes.py), comprimidos con gzip: el juego los descomprime al cargar
PJ = ['ciudadano', 'hoplita', 'mujer', 'obrero', 'togado', 'romana', 'legionario', 'tunicado', 'anciano', 'joven', 'esclavo', 'anciana', 'senex', 'servus']
pj_tags = ''.join('<script type="application/octet-stream" id="glbpj_%s">%s</script>\n' % (k, base64.b64encode(gzip.compress((raiz / 'modelos' / ('personaje_%s_juego.glb' % k)).read_bytes(), 9, mtime=0)).decode('ascii')) for k in PJ)
# copas de detalle de los árboles cercanos (herramientas/blender/plantas.py): se traen en segundo plano
_pl = raiz / 'modelos' / 'plantas_juego.glb'
if _pl.exists(): pj_tags += '<script type="application/octet-stream" id="glbpl" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_pl.read_bytes(), 9, mtime=0)).decode('ascii')
_qa = raiz / 'modelos' / 'animales_q_juego.glb'   # animales con esqueleto de Quaternius (CC0), se traen en segundo plano
_rk = raiz / 'modelos' / 'rocas.glb'   # rocas escaneadas de Poly Haven (CC0, herramientas/blender/rocas_polyhaven.py), en segundo plano
if _rk.exists(): pj_tags += '<script type="application/octet-stream" id="glbrk" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_rk.read_bytes(), 9, mtime=0)).decode('ascii')
_hy = raiz / 'modelos' / 'hidra.glb'   # la Hidra de Lerna (herramientas/blender/hidra.py), para el portal de las leyendas; en segundo plano
_ph = raiz / 'modelos' / 'arboles_ph.glb'   # árboles de Poly Haven aligerados (herramientas/blender/arboles_polyhaven.py); en segundo plano, para los cercanos
if _ph.exists(): pj_tags += '<script type="application/octet-stream" id="glbph" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_ph.read_bytes(), 9, mtime=0)).decode('ascii')
if _hy.exists(): pj_tags += '<script type="application/octet-stream" id="glbhy" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_hy.read_bytes(), 9, mtime=0)).decode('ascii')
_ob = raiz / 'modelos' / 'objetos_ph.glb'   # objetos de Poly Haven (herramientas/blender/objetos_polyhaven.py): cerámica, cestos, madera, fruta; en segundo plano
if _ob.exists(): pj_tags += '<script type="application/octet-stream" id="glbob" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_ob.read_bytes(), 9, mtime=0)).decode('ascii')
_cr = MOD('criaturas.glb')   # criaturas de los portales de leyenda (herramientas/blender/criaturas.py), en segundo plano
if _cr.exists(): pj_tags += '<script type="application/octet-stream" id="glbcr" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_cr.read_bytes(), 9, mtime=0)).decode('ascii')
_cr2 = MOD('criaturas2.glb')   # segundo lote de criaturas de los portales, en segundo plano
if _cr2.exists(): pj_tags += '<script type="application/octet-stream" id="glbcr2" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_cr2.read_bytes(), 9, mtime=0)).decode('ascii')
_mt = raiz / 'modelos' / 'montes_altura.bin'   # forma de los montes con erosión (273, herramientas/terreno/montes_erosion.py): se espera antes de construir
_sn = raiz / 'modelos' / 'sonidos.bin'   # grabaciones de dominio público (505, herramientas/sonido/hacer_sonidos.py): se traen en segundo plano al empezar a jugar con sonido
if _sn.exists(): pj_tags += '<script type="application/octet-stream" id="sonoz" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_sn.read_bytes(), 9, mtime=0)).decode('ascii')
_mti = raiz / 'modelos' / 'montes_detalle.webp'   # su sombreado de detalle, en segundo plano
if _mt.exists(): pj_tags += '<script type="application/octet-stream" id="glbmt" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_mt.read_bytes(), 9, mtime=0)).decode('ascii')
if _mti.exists(): pj_tags += '<script type="application/octet-stream" id="imgmt" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_mti.read_bytes(), 9, mtime=0)).decode('ascii')
_cr4 = MOD('criaturas4.glb')   # gallina, cabra y cerdo (272), en segundo plano
if _cr4.exists(): pj_tags += '<script type="application/octet-stream" id="glbcr4" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_cr4.read_bytes(), 9, mtime=0)).decode('ascii')
_cr3 = MOD('criaturas3.glb')   # gato y comadreja (263), en segundo plano
if _cr3.exists(): pj_tags += '<script type="application/octet-stream" id="glbcr3" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_cr3.read_bytes(), 9, mtime=0)).decode('ascii')
_ed = MOD('edificios.glb')   # casas detalladas (264): se traen al arrancar, con los otros modelos
if _ed.exists(): pj_tags += '<script type="application/octet-stream" id="glbed">%s</script>\n' % base64.b64encode(gzip.compress(_ed.read_bytes(), 9, mtime=0)).decode('ascii')
_av = raiz / 'modelos' / 'aves.glb'   # el mochuelo y el águila del vuelo de entrada (herramientas/blender/aves.py); en segundo plano
if _av.exists(): pj_tags += '<script type="application/octet-stream" id="glbav" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_av.read_bytes(), 9, mtime=0)).decode('ascii')
_tm = raiz / 'modelos' / 'cielo_tormenta.jpg'   # cielo de pesadilla de los portales de leyenda (Poly Haven CC0, herramientas/blender/cielo_tormenta.py)
if _tm.exists(): pj_tags += '<script type="application/octet-stream" id="imgtm" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_tm.read_bytes(), 9, mtime=0)).decode('ascii')
SUELO = [k for k in ('tierra', 'roca', 'hierba', 'grava', 'grietas') if (raiz / 'modelos' / ('suelo_%s.jpg' % k)).exists()]   # suelo escaneado de Poly Haven (herramientas/texturas/suelo_polyhaven.py), en segundo plano
pj_tags += ''.join('<script type="application/octet-stream" id="imgsu_%s" data-lazy="1">%s</script>\n' % (k, base64.b64encode(gzip.compress((raiz / 'modelos' / ('suelo_%s.jpg' % k)).read_bytes(), 9, mtime=0)).decode('ascii')) for k in SUELO)
MURO = [k for k in ('marmol', 'piedra', 'estuco', 'ladrillo', 'madera') if (raiz / 'modelos' / ('muro_%s.jpg' % k)).exists()]   # muros escaneados de ambientCG (herramientas/texturas/muros_ambientcg.py), en segundo plano
pj_tags += ''.join('<script type="application/octet-stream" id="immu_%s" data-lazy="1">%s</script>\n' % (k, base64.b64encode(gzip.compress((raiz / 'modelos' / ('muro_%s.jpg' % k)).read_bytes(), 9, mtime=0)).decode('ascii')) for k in MURO)
_nb = raiz / 'modelos' / 'nubes.jpg'   # capa de nubes del cielo (Poly Haven CC0, herramientas/blender/nubes_capa.py), en segundo plano
if _nb.exists(): pj_tags += '<script type="application/octet-stream" id="imgnb" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_nb.read_bytes(), 9, mtime=0)).decode('ascii')
_ab = raiz / 'modelos' / 'arbustos_juego.glb'   # arbustos de detalle generados con EZ-Tree (herramientas/plantas_eztree), en segundo plano
if _ab.exists(): pj_tags += '<script type="application/octet-stream" id="glbab" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_ab.read_bytes(), 9, mtime=0)).decode('ascii')
_cn = raiz / 'modelos' / 'caras_nuevas.bin'   # las 20 caras nuevas (345): campo de desplazamiento
if _cn.exists(): pj_tags += '<script type="application/octet-stream" id="carasn" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_cn.read_bytes(), 9, mtime=0)).decode('ascii')
if _qa.exists(): pj_tags += '<script type="application/octet-stream" id="glbqa" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_qa.read_bytes(), 9, mtime=0)).decode('ascii')
# lectura fácil (fuente/lectura_facil.json): solo se descarga si se activa la opción
_lf = raiz / 'fuente' / 'lectura_facil.json'
if _lf.exists(): pj_tags += '<script type="application/json" id="lfdata" data-lazy="1">%s</script>\n' % _lf.read_text(encoding='utf-8').replace('</', '<\\/')
_ar = raiz / 'modelos' / 'arquitectura_juego.glb'   # columnas de detalle (herramientas/blender/arquitectura.py), también en segundo plano
if _ar.exists(): pj_tags += '<script type="application/octet-stream" id="glbar" data-lazy="1">%s</script>\n' % base64.b64encode(gzip.compress(_ar.read_bytes(), 9, mtime=0)).decode('ascii')
# versión alta (personas cercanas): se carga en segundo plano tras arrancar (data-lazy: el cargador no la espera)
pj_tags += ''.join('<script type="application/octet-stream" id="glbpj_%s_alta" data-lazy="1">%s</script>\n' % (k, base64.b64encode(gzip.compress((raiz / 'modelos' / ('personaje_%s_alta.glb' % k)).read_bytes(), 9, mtime=0)).decode('ascii')) for k in PJ if (raiz / 'modelos' / ('personaje_%s_alta.glb' % k)).exists())
pj_tags += ''.join('<script type="application/octet-stream" id="glbpj_%s_%s" data-lazy="1">%s</script>\n' % (k, v, base64.b64encode(gzip.compress(MOD('personaje_%s_%s.glb' % (k, f)).read_bytes(), 9, mtime=0)).decode('ascii')) for k in PJ for v, f in (('uno', 'uno'), ('unob', 'uno_baja')) if (raiz / 'modelos' / ('personaje_%s_%s.glb' % (k, f))).exists())   # figuras en una malla (269)
pj_tags += ''.join('<script type="text/plain" id="imip_%s" data-lazy="1">%s</script>\n' % (k, base64.b64encode((raiz / 'modelos' / ('impostor_%s.webp' % k)).read_bytes()).decode('ascii')) for k in PJ if (raiz / 'modelos' / ('impostor_%s.webp' % k)).exists())   # figuras lejanas de Blender (270)
assert src.count('@@GLB@@') == 1, 'falta el marcador @@GLB@@'
assert src.count('@@GLB2@@') == 1, 'falta el marcador @@GLB2@@'
assert src.count('@@RAFAEL@@') == 1, 'falta el marcador @@RAFAEL@@'
src, n_tr = i18n.build(src)
src_t, n_trt = i18n.build(src_t); _ta, _tb = i18n.main_script(src_t); COD_T = src_t[_ta:_tb]
lupa_p = raiz / 'modelos' / 'vesubio_noche.jpg'   # cuadro del Vesubio en erupción de noche: imagen de la presentación de Roma
lupa = lupa_p.read_bytes() if lupa_p.exists() else b''
assert src.count('@@LOBA@@') == 1, 'falta el marcador @@LOBA@@ (imagen de Roma)'
dem_p = raiz / 'modelos' / 'relieve_real.json'   # relieve real de los destinos (Copernicus GLO-30): herramientas/relieve_real/dem_todos.py
dem = dem_p.read_text(encoding='utf-8') if dem_p.exists() else '{}'
assert src.count('@@DEM@@') == 1, 'falta el marcador @@DEM@@ (relieve real)'
# un bloque por modo: cada partida solo trae el relieve de su época
_demj = json.loads(dem) if dem.strip() else {}
_dl = '<script type="application/json" id="demdata">@@DEM@@</script>'
assert src.count(_dl) == 1, 'el marcador @@DEM@@ debe ir en <script id="demdata">'
MODOS = ['atenas', 'roma', 'tebas']
src = src.replace(_dl, '\n'.join('<script type="application/json" id="demdata_%s">%s</script>' % (m, json.dumps({m: _demj.get(m, {})}, separators=(',', ':'))) for m in MODOS))
# tipos de letra dentro del juego (herramientas/letras.py): las básicas en la página; el resto, en 001_letras.js
_ld = raiz / 'fuente' / 'vendor' / 'letras'; _lc = (_ld / 'letras.css').read_text(encoding='utf-8'); LETRAS = [[_lc.split('*/')[0] + '*/'], []]
for _l in _lc.splitlines():
    if not _l.startswith('@font-face'): continue
    _n = re.search(r'url\(([^)]+)\)', _l)[1]
    LETRAS[0 if _n.startswith(('marcellus', 'alegreya')) and _n.endswith('_latin.woff2') else 1].append(_l.replace(_n, 'data:font/woff2;base64,' + base64.b64encode((_ld / _n).read_bytes()).decode('ascii')))
assert src.count('/*@@LETRAS@@*/') == 1 and src.count("'@@LETRAS2@@'") == 1, 'faltan los marcadores de los tipos de letra'
src = src.replace('/*@@LETRAS@@*/', '\n'.join(LETRAS[0])).replace("'@@LETRAS2@@'", json.dumps(''.join(LETRAS[1])))
COD_T = COD_T.replace("'@@LETRAS2@@'", json.dumps(''.join(LETRAS[1])))
out = src.replace('@@LOBA@@', base64.b64encode(lupa).decode('ascii')).replace('@@GLB@@', base64.b64encode(glb).decode('ascii')).replace('@@GLB2@@', base64.b64encode(glb2).decode('ascii')).replace('@@RAFAEL@@', base64.b64encode(img).decode('ascii')).replace('@@GLBPJ@@', pj_tags)
# firma del relieve: solo el código de los módulos que definen o modifican las funciones de altura y color del terreno.
# La caché del relieve en el navegador (161_rendimiento.js) usa esta firma: sobrevive a las versiones que no tocan el terreno.
import re as _re
_TN = ['displayH','terrainH','terrainH0','islandH','islandBase','buildTerrain','buildIslandMesh','terrainMat','fieldAt','fieldType','flatAt','padIndex',
       'defineIslandLayout','defineMainlandLayout','demH','demGet','demGrid','demSea','demData','reliefPost','reliefLimit','reliefGully','reliefMask','RELIEF','islandOf','riverWater','GRASS_C','GREEN_C','SAND_C','ROCK_C','ISLANDS']
_tre = _re.compile(r'(?:function\s+(?:%s)\s*\(|(?<![\w$.])(?:%s)\s*=(?!=)|(?:const|let|var)\s+(?:%s)\s*=)' % (('|'.join(_TN),)*3))
_tmods = [m for m in mods if _tre.search(m.read_text(encoding='utf-8'))]
def _tpart(m):   # del arranque (900) y de la propia caché (161) solo cuentan las líneas que tocan el relieve: cambian a menudo por otras cosas
    t = m.read_text(encoding='utf-8')
    return '\n'.join(l for l in t.split('\n') if _tre.search(l)) if m.name[:3] in ('900', '161') else t
tsig = hashlib.sha1((''.join(m.name + _tpart(m) for m in _tmods) + hashlib.sha1(dem.encode('utf-8')).hexdigest() + (hashlib.sha1(_mt.read_bytes()).hexdigest() if _mt.exists() else '')).encode('utf-8')).hexdigest()[:12]   # con los datos del relieve real
assert out.count('@@TSIG@@') == 1, 'falta el marcador @@TSIG@@'
out = out.replace('@@TSIG@@', tsig)
COD_T = COD_T.replace('@@TSIG@@', hashlib.sha1((tsig + ''.join(m.name + m.read_text(encoding='utf-8') for m in mods_t if m.parent.name == 'tebas' and _tre.search(m.read_text(encoding='utf-8')))).encode('utf-8')).hexdigest()[:12])
assert '@@' not in re.sub(r'@@RF@@', '', COD_T) or not re.search(r'@@[A-Z0-9]+@@', re.sub(r'@@RF@@', '', COD_T)), 'marcadores sin sustituir en el paquete de Tebas'
ver = hashlib.sha1((out + COD_T).encode('utf-8')).hexdigest()[:12]   # versión: huella del contenido (para el aviso de versión nueva en la web)
assert out.count('@@VER@@') == 1, 'falta el marcador @@VER@@'
out = out.replace('@@VER@@', ver)
# Dos salidas:
#  · Nóstos.html: todo en un archivo, para abrirlo sin conexión con doble clic (no se publica en Claude: pasa de 16 MB);
#  · atenas.html + datos/: la página ligera con un cargador que trae el código (datos/juego.js) y los datos (modelos, imágenes,
#    relieve) antes de arrancar. Así ningún archivo pasa del límite de 16 MB de una página de Claude y el relieve real cabe.
#    Necesita servirse desde una web o un servidor (con doble clic, el navegador no deja leer datos/; para eso está el otro).
# three.js (MIT, copia local en fuente/vendor/, sacada del paquete oficial de npm three@0.128.0): en el archivo único va dentro, así funciona
# sin ninguna conexión (en algunas redes de centros educativos los CDN están bloqueados)
CDN3 = ('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>', '<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>')
VEN = raiz / 'fuente' / 'vendor'
_t3 = (VEN / 'three.min.js').read_text(encoding='utf-8'); _gl = (VEN / 'GLTFLoader.js').read_text(encoding='utf-8')
if CDN3[0] in out: out = out.replace(CDN3[0], '<script>' + _t3.replace('</script', '<\\/script') + '</script>', 1)
if CDN3[1] in out: out = out.replace(CDN3[1], '<script>' + _gl.replace('</script', '<\\/script') + '</script>', 1)
# en el archivo único, el paquete de Tebas va comprimido y solo se abre con ?modo=tebas (el código principal se retira: 000_inicio.js; se espera a que lo haya hecho)
_embt = ('<script type="application/octet-stream" id="codigo_tebas">' + base64.b64encode(gzip.compress(COD_T.encode('utf-8'), 9, mtime=0)).decode('ascii') + '</script>\n'
  '<script>if(/[?&]modo=tebas(&|$)/.test(location.search)){if(!window.DecompressionStream)alert("Este navegador es antiguo: actualízalo para entrar en Tebas.");else{window.__tebas=1;var s=atob(document.getElementById("codigo_tebas").textContent),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);'
  'new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text().then(function g(t){if(window.__tebas!==2){setTimeout(g,20,t);return;}var e=document.createElement("script");e.textContent="(function(){"+t+"\\n})();";document.body.appendChild(e);});}}</script>\n')
_im = out.rindex('<script>')
(raiz / 'Nóstos.html').write_text(out[:_im] + _embt + out[_im:], encoding='utf-8')
datos = raiz / 'datos'; datos.mkdir(exist_ok=True)
for f in datos.glob('*'):
    if f.suffix in ('.txt', '.js'): f.unlink()
light = out
# Ninguno se espera para arrancar: el cargador solo espera al código (juego.js) y adelanta la descarga de los que sirven a las dos
# épocas (data-pre); el juego pide cada bloque cuando lo necesita (datoGet, 000_inicio.js): el relieve y los personajes de la época
# elegida al elegirla, las imágenes y las versiones altas cuando toca. Cada archivo lleva su propia huella (?v=): al publicar una
# versión nueva, el navegador solo vuelve a descargar los que han cambiado.
PRE = {'glb', 'glb2', 'glbed', 'rafaelimg', 'lobaimg'}
for idn in ['glb', 'glb2'] + ['glbpj_' + k for k in PJ] + ['glbpj_%s_alta' % k for k in PJ if (raiz / 'modelos' / ('personaje_%s_alta.glb' % k)).exists()] + ['glbpj_%s_%s' % (k, v) for k in PJ for v, f in (('uno', 'uno'), ('unob', 'uno_baja')) if (raiz / 'modelos' / ('personaje_%s_%s.glb' % (k, f))).exists()] + ['imip_%s' % k for k in PJ if (raiz / 'modelos' / ('impostor_%s.webp' % k)).exists()] + (['glbpl'] if _pl.exists() else []) + (['glbqa'] if _qa.exists() else []) + (['carasn'] if _cn.exists() else []) + (['glbab'] if _ab.exists() else []) + (['glbav'] if _av.exists() else []) + (['glbob'] if _ob.exists() else []) + (['glbcr'] if _cr.exists() else []) + (['glbcr2'] if _cr2.exists() else []) + (['glbcr3'] if _cr3.exists() else []) + (['glbcr4'] if _cr4.exists() else []) + (['sonoz'] if _sn.exists() else []) + (['glbmt'] if _mt.exists() else []) + (['imgmt'] if _mti.exists() else []) + (['glbed'] if _ed.exists() else []) + (['glbrk'] if _rk.exists() else []) + (['glbhy'] if _hy.exists() else []) + (['glbph'] if _ph.exists() else []) + (['imgtm'] if _tm.exists() else []) + ['imgsu_' + k for k in SUELO] + ['immu_' + k for k in MURO] + (['imgnb'] if _nb.exists() else []) + (['glbar'] if _ar.exists() else []) + (['lfdata'] if _lf.exists() else []) + ['rafaelimg', 'lobaimg'] + ['demdata_' + m for m in MODOS]:
    m = _re.search(r'(<script[^>]*\bid="%s"[^>]*>)([\s\S]*?)(</script>)' % idn, light)
    assert m, 'no encuentro el bloque ' + idn
    (datos / (idn + '.txt')).write_text(m.group(2), encoding='utf-8')
    h = hashlib.sha1(m.group(2).encode('utf-8')).hexdigest()[:10]
    light = light[:m.start()] + m.group(1)[:-1] + ' data-src="datos/%s.txt?v=%s"%s>' % (idn, h, ' data-pre="1"' if idn in PRE else '') + m.group(3) + light[m.end():]
i = light.rfind('<script>'); j = light.rfind('</script>')
assert i > 0 and j > i
# las traducciones (unos 2,4 MB: catalán e inglés) salen del código a un archivo por idioma (datos/i18n_ca.txt, i18n_en.txt):
# el cargador trae solo el del idioma elegido (en castellano, ninguno) y lo deja en window.__I18N antes de ejecutar el juego
_code = light[i + 8:j]
def _guarda(_code, base, pre):   # saca las traducciones, minifica y escribe datos/<base>.js y datos/<base>z.txt; devuelve las huellas
    _k = _code.index('const I18N=') + len('const I18N=')
    _obj, _end = json.JSONDecoder().raw_decode(_code, _k)
    _code = _code[:_k] + 'window.__I18N||{tr:{},html:{}}' + _code[_end:]
    V = {}
    for _lg in _obj['tr']:
        _t = json.dumps({'tr': {_lg: _obj['tr'][_lg]}, 'html': {_lg: _obj['html'].get(_lg, {})}}, ensure_ascii=False, separators=(',', ':'))
        (datos / ('i18n_%s%s.txt' % (pre, _lg))).write_text(_t, encoding='utf-8'); V[_lg] = hashlib.sha1(_t.encode('utf-8')).hexdigest()[:10]
    # sin comentarios ni espacios (un 8 % menos, sin cambiar nombres): solo si está instalado herramientas/minificar (npm install);
    # si no, se deja tal cual. El Nóstos.html de un solo archivo no se toca.
    _mn = raiz / 'herramientas' / 'minificar'
    import shutil as _sh
    if (_mn / 'node_modules' / 'terser').exists() and _sh.which('node'):
        import tempfile as _tf, subprocess as _sp
        with _tf.TemporaryDirectory() as _td:
            _a = pathlib.Path(_td) / 'a.js'; _b = pathlib.Path(_td) / 'b.js'; _a.write_text(_code, encoding='utf-8')
            _r = _sp.run(['node', str(_mn / 'minificar.js'), str(_a), str(_b)], capture_output=True, text=True, timeout=300)
            if _r.returncode == 0 and _b.exists():
                _code = _b.read_text(encoding='utf-8'); print(base + '.js:', _r.stdout.strip())
            else:
                print('minificar falló, ' + base + '.js sin minificar:', (_r.stderr or '').strip()[:300])
    else: print('AVISO: ' + base + '.js sin minificar: falta (cd herramientas/minificar && npm ci)')
    (datos / (base + '.js')).write_text(_code, encoding='utf-8')
    # O7 (5/12): el mismo código comprimido con gzip y en base64 (la mitad de tamaño). El cargador lo descomprime con
    # DecompressionStream; si el navegador no sabe, o algo falla, trae el .js tal cual. Si el servidor ya comprime, da igual.
    _z = base64.b64encode(gzip.compress(_code.encode('utf-8'), 9, mtime=0)).decode('ascii')
    (datos / (base + 'z.txt')).write_text(_z, encoding='utf-8')
    return V, hashlib.sha1(_code.encode('utf-8')).hexdigest()[:10], hashlib.sha1(_z.encode('ascii')).hexdigest()[:10]
from concurrent.futures import ThreadPoolExecutor
with ThreadPoolExecutor(2) as _ex:   # los dos paquetes, a la vez
    _g1, _g2 = _ex.submit(_guarda, _code, 'juego', ''), _ex.submit(_guarda, COD_T, 'tebas', 'tb_')
    (I18N_V, vj, vz), (I18N_VT, vjt, vzt) = _g1.result(), _g2.result()
# qué paquete toca: el de Tebas con ?modo=tebas; si no, el de Atenas y Roma
BOOT = ('<script>/* cargador: trae el código del juego (datos/juego.js) y arranca; los datos los pide el juego cuando le hacen falta */(function(){var m=document.createElement("div");'
        'var TB=/[?&]modo=tebas(&|$)/.test(location.search),CD="datos/"+(TB?"tebas":"juego"),VJ=TB?"@@VJT@@":"@@VJ@@",VZ=TB?"@@VZT@@":"@@VZ@@";m.id="cargador";m.style.cssText="position:fixed;left:0;right:0;bottom:14px;text-align:center;font:15px Georgia,serif;color:#e8dcc0;text-shadow:0 1px 3px #000;z-index:9999;pointer-events:none";'
        'm.textContent="Cargando Nóstos…";document.body.appendChild(m);'
        'function f(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(u+" ("+r.status+")");return r.text();});}'
        'var PW=(location.protocol=="https:"||location.hostname=="localhost")&&"serviceWorker" in navigator&&(location.hash!="#debug"||/[?&]sw=1/.test(location.search));try{if(window.top!==window)PW=false;}catch(e){PW=false;}'
        'if(PW){var ml=document.createElement("link");ml.rel="manifest";ml.href="manifest.webmanifest";document.head.appendChild(ml);navigator.serviceWorker.register("sw.js").catch(function(){});}'
        'var P=window.__pre={};[].forEach.call(document.querySelectorAll("script[data-pre]"),function(e){P[e.id]=f(e.getAttribute("data-src"));P[e.id].catch(function(){});});'
        'var LG=null;try{LG=new URLSearchParams(location.search).get("lang")||localStorage.getItem("mundo-clasico-lang");}catch(e){}var IV1=@@IV@@,IV2=@@IVT@@,IV=TB?IV2:IV1,TRP=IV[LG]?f("datos/i18n_"+(TB?"tb_":"")+LG+".txt?v="+IV[LG]).then(function(t){window.__I18N=JSON.parse(t);}).catch(function(){}):Promise.resolve();'
        'function gz(){if(!window.DecompressionStream||!window.Response||!window.Blob||!Blob.prototype.stream||!window.atob)return Promise.reject(0);return fetch(CD+"z.txt?v="+VZ).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(b){m.textContent="Cargando Nóstos… preparando";var s=atob(b),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text();}).then(function(t){if(!t||t.length<1000)throw 0;return t;});}'
        # O10 (17/12): si en una visita anterior se vio que el servidor ya comprime juego.js (o lo sirve el modo sin conexión), se carga con
        # <script src>: así Chrome guarda el código ya compilado (caché de código de V8: compilar 8,6 MB pasa de ~220 ms a ~40 ms desde la
        # tercera visita). Si falla, el camino de siempre (juegoz.txt). La primera vez se comprueba, sin prisa, si el servidor comprime.
        'var SRC=false;try{SRC=location.protocol!="file:"&&(localStorage.getItem("nostos-src")=="1"||(PW&&!!navigator.serviceWorker.controller));}catch(e){}'
        'function viaSrc(){return TRP.then(function(){return new Promise(function(ok,ko){var s=document.createElement("script");s.src=CD+".js?v="+VJ;s.onload=function(){ok(1);};s.onerror=function(){s.remove();ko(0);};document.body.appendChild(s);});});}'
        'function sondeo(){setTimeout(function(){try{fetch(CD+".js?v="+VJ).then(function(r){return r.text();}).then(function(){var e=performance.getEntriesByName(new URL(CD+".js?v="+VJ,location.href).href).pop();if(e&&e.decodedBodySize&&e.encodedBodySize&&e.encodedBodySize<0.6*e.decodedBodySize)localStorage.setItem("nostos-src","1");}).catch(function(){});}catch(e){}},45000);}'
        '(SRC?viaSrc().then(function(){m.remove();return null;}):Promise.reject(0)).catch(function(x){if(x===null)return null;return gz().catch(function(){return fetch(CD+".js?v="+VJ).then(function(r){if(!r.ok)throw new Error(CD+".js ("+r.status+")");var L=+r.headers.get("content-length")||0;if(!L||r.headers.get("content-encoding")||!r.body||!window.TextDecoder)return r.text();'
        'var rd=r.body.getReader(),d=new TextDecoder(),s="",n=0;return(function g(){return rd.read().then(function(x){if(x.done)return s+d.decode();n+=x.value.length;s+=d.decode(x.value,{stream:true});m.textContent="Cargando Nóstos… "+Math.min(99,Math.round(100*n/L))+" %";return g();});})();});})'
        '.then(function(code){return TRP.then(function(){return code;});})'
        '.then(function(code){return code;});})'
        '.then(function(code){if(code!==null){var s=document.createElement("script");s.textContent=code;document.body.appendChild(s);m.remove();if(location.protocol!="file:")sondeo();}'
        'if(PW)navigator.serviceWorker.ready.then(function(r){var L=[].map.call(document.querySelectorAll("script[data-src]"),function(e){return e.getAttribute("data-src");});L.push("datos/juego.js?v=@@VJ@@","datos/juegoz.txt?v=@@VZ@@","datos/tebas.js?v=@@VJT@@","datos/tebasz.txt?v=@@VZT@@",location.pathname);for(var lg in IV1)L.push("datos/i18n_"+lg+".txt?v="+IV1[lg]);for(lg in IV2)L.push("datos/i18n_tb_"+lg+".txt?v="+IV2[lg]);if(r.active)r.active.postMessage({datos:L});}).catch(function(){});})'
        '.catch(function(err){m.style.pointerEvents="auto";m.textContent="No se pudieron cargar los datos del juego: "+err.message+". "+(location.protocol==="file:"?"Si lo has abierto con doble clic desde una carpeta, abre Nóstos.html.":"Comprueba que junto a index.html está la carpeta «datos» (en minúsculas) con todos sus archivos. Para Netlify, sube la carpeta «web» que prepara construir.py.");});})();</script>')
for _a, _b in (('@@VJ@@', vj), ('@@VZ@@', vz), ('@@VJT@@', vjt), ('@@VZT@@', vzt), ('@@IV@@', json.dumps(I18N_V)), ('@@IVT@@', json.dumps(I18N_VT))): BOOT = BOOT.replace(_a, _b)
light = light[:i] + BOOT + light[j + 9:]
(raiz / 'atenas.html').write_text(light, encoding='utf-8')
# juego instalable y sin conexión (fuente/pwa: service worker, manifiesto e iconos): se copian junto a atenas.html para servirlos desde la
# misma carpeta (la web de GitHub Pages los copia junto a index.html); no se guardan en git
import shutil
for _f in (raiz / 'fuente' / 'pwa').glob('*'): shutil.copy(_f, raiz / _f.name)
(raiz / 'version.json').write_text(json.dumps({'v': ver}), encoding='utf-8')
# carpeta lista para subir a Netlify o Cloudflare Pages (arrastrar y soltar): web/ con index.html, datos/, version.json y lo del modo sin conexión.
# Se rehace entera en cada construcción (no se guarda en git). Hay que subir la carpeta web, no la del proyecto.
_web = raiz / 'web'
if _web.exists(): shutil.rmtree(_web)
(_web / 'datos').mkdir(parents=True)
_idx = (raiz / 'atenas.html').read_text(encoding='utf-8')
(_web / 'vendor').mkdir()
for _n in ('three.min.js', 'GLTFLoader.js', 'LICENSE_three.txt'): shutil.copy(VEN / _n, _web / 'vendor' / _n)
_idx = _idx.replace(CDN3[0], '<script src="vendor/three.min.js"></script>').replace(CDN3[1], '<script src="vendor/GLTFLoader.js"></script>')   # sin depender de los CDN
(_web / 'index.html').write_text(_idx, encoding='utf-8')
# también como paquete SCORM 1.2 (para subirlo al Moodle del centro como «Paquete SCORM»): el mismo contenido con su manifiesto
(_web / 'imsmanifest.xml').write_text('''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="nostos" version="1.0" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2">
 <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
 <organizations default="org"><organization identifier="org"><title>Nóstos</title><item identifier="i1" identifierref="r1"><title>Nóstos</title></item></organization></organizations>
 <resources><resource identifier="r1" type="webcontent" adlcp:scormtype="sco" href="index.html"><file href="index.html"/></resource></resources>
</manifest>
''', encoding='utf-8')
for _f in datos.glob('*'): shutil.copy(_f, _web / 'datos' / _f.name)
for _n in LEGAL: shutil.copy(raiz / _n, _web / _n)
for _n in ('version.json', 'sw.js', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'):
    if (raiz / _n).exists(): shutil.copy(raiz / _n, _web / _n)
try:
    import runpy; runpy.run_path(str(raiz / 'herramientas' / 'indice_modulos.py'))   # índice de módulos al día
except Exception as e:
    print('aviso: no se pudo escribir el índice de módulos:', e)
if CC_VIEJAS: print('%d modelos van sin comprimir porque su copia de modelos/cc es de una versión anterior' % len(CC_VIEJAS))
print(f'atenas.html: {len(light.encode("utf-8"))/1e3:.0f} KB + datos/ {sum(f.stat().st_size for f in datos.glob("*"))/1e6:.2f} MB (juego.js {(datos/"juego.js").stat().st_size/1e6:.2f} MB) · Nóstos.html: {len(out.encode("utf-8"))/1e6:.2f} MB (GLB {len(glb)/1e3:.0f} KB + animales {len(glb2)/1e3:.0f} KB, imagen {len(img)/1e3:.0f} KB, {n_tr} textos traducibles)')
