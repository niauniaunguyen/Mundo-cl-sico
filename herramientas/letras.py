# Tipos de letra dentro del juego (sin pedirlos a Google al jugar) → fuente/vendor/letras/ (letras.css, *.woff2 y sus licencias OFL)
#   python3 -I herramientas/letras.py        (hace falta conexión; solo al añadir una letra, un alfabeto o un jeroglífico nuevo)
# construir.py mete letras.css en la página con cada .woff2 en base64. Alfabetos: latino, latino ampliado (ā, ē…), griego y griego politónico.
# De los jeroglíficos solo se traen los signos que aparecen en fuente/codigo y fuente/tebas; comprobar.js avisa si falta alguno.
import re, pathlib, urllib.request, urllib.parse
R = pathlib.Path(__file__).resolve().parent.parent; O = R / 'fuente' / 'vendor' / 'letras'; O.mkdir(parents=True, exist_ok=True)
UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36'}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
API = 'https://fonts.googleapis.com/css2?display=swap&family='
# se baja todo a una carpeta aparte y solo al final se cambia por la buena: si falla la conexión, las letras de antes siguen ahí
import shutil
FIN = O; O = O.parent / 'letras_nuevas'; shutil.rmtree(O, ignore_errors=True); O.mkdir()
css = ['/* Tipos de letra con licencia SIL Open Font 1.1 (https://openfontlicense.org):']
for d in ('alegreya', 'marcellus', 'atkinsonhyperlegible', 'notosansegyptianhieroglyphs'):
    t = get('https://raw.githubusercontent.com/google/fonts/main/ofl/%s/OFL.txt' % d).decode('utf-8'); (O / ('OFL_%s.txt' % d)).write_text(t, encoding='utf-8')
    css.append('   ' + t.splitlines()[0].strip())
css[-1] += ' */'
seen = {}
def add(txt, want, var=False):
    for sub, body in re.findall(r'(?:/\* ([\w-]+) \*/\s*)?@font-face \{(.*?)\}', txt, re.S):
        if want and sub not in want: continue
        p = dict(x.strip().split(': ', 1) for x in body.strip().split(';') if x.strip()); u = re.search(r'url\(([^)]+)\)', p['src'])[1]
        k = (u, p['font-style'])
        if k in seen: continue      # Alegreya es variable: el mismo archivo vale para 400 y 600
        w = '400 600' if 'Alegreya' in p['font-family'] and p['font-style'] == 'normal' else p['font-weight']
        n = '%s_%s_%s.woff2' % (p['font-family'].strip("'").lower().replace(' ', ''), ('cursiva' if p['font-style'] == 'italic' else p['font-weight']), sub or 'signos'); seen[k] = n
        b = get(u); assert b[:4] == b'wOF2', u; (O / n).write_bytes(b)
        css.append('@font-face{font-family:%s;font-style:%s;font-weight:%s;font-display:swap;src:url(%s) format("woff2")%s}' % (p['font-family'], p['font-style'], w, n, ';unicode-range:' + p['unicode-range'].replace(' ', '') if 'unicode-range' in p else ''))
        print(len(b), n)
add(get(API + 'Marcellus&family=Alegreya:ital,wght@0,400;0,600;1,400&family=Atkinson+Hyperlegible:wght@400;700').decode(), ('latin', 'latin-ext', 'greek', 'greek-ext'))
jer = ''.join(sorted({c for f in [*(R / 'fuente' / 'codigo').glob('*.js'), *(R / 'fuente' / 'tebas').glob('*.js')] for c in f.read_text(encoding='utf-8') if 0x13000 <= ord(c) <= 0x143FF}))
add(get(API + 'Noto+Sans+Egyptian+Hieroglyphs&text=' + urllib.parse.quote(jer)).decode(), None)
css.append('/* jeroglíficos incluidos: ' + jer + ' */')
(O / 'letras.css').write_text('\n'.join(css) + '\n', encoding='utf-8')
shutil.rmtree(FIN); O.rename(FIN)
