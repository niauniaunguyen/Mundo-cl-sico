# Cuánto falta por traducir en cada módulo, sin contar lo que solo existe en Tebas dos veces.
#   python3 herramientas/i18n_por_archivo.py              -> resumen por módulo (solo textos de verdad)
#   python3 herramientas/i18n_por_archivo.py 319t 526 ... -> los textos pendientes de esos módulos, con su clave @
import sys, re, json, pathlib
R = pathlib.Path(__file__).resolve().parent.parent; sys.path.insert(0, str(R / 'fuente'))
import i18n
D, H = i18n.load_dicts()
SK = set(re.findall(r'^(@[0-9a-f]{8})', (R / 'fuente/i18n/no_traducir.lst').read_text(encoding='utf-8'), re.M))
def falta(k): return i18n.hkey(k) not in SK and not all(k in D[l] or i18n.hkey(k) in H[l] for l in i18n.LANGS)
def texto(k): return bool(re.search(r'[a-záéíóúñ]{3,}', k)) and not re.search(r'function|gl_|vec[234]|uniform|varying|=>|var\(--|^\s*[a-z_]+\s*$|^[a-z0-9_./#-]+$|^\s*[a-z]\w*\s*$', k) and not re.match(r'\s*[.#@a-z][^<«]*\{', k) and bool(re.search(r'[a-záéíóúñ]{3,}|[«¿¡]', re.sub(r'<[^>]*(>|$)|^[^<]*"\s*>', '', k)) or re.search(r'(?:aria-label|alt|title|placeholder)="[^"]*[a-z]{3}', k))
want = sys.argv[1:]; seen = set(); tot = 0
for f in sorted((R / 'fuente/codigo').glob('*.js')) + sorted((R / 'fuente/tebas').glob('*.js')):
    if want and not any(f.name.startswith(w) for w in want): continue
    c = f.read_text(encoding='utf-8'); L = []
    try: nodes = i18n.literals(c)
    except Exception as e: print('??', f.name, e); continue
    for nd in i18n.walk(nodes):
        if nd['key']: continue
        k = i18n.nodekey(nd)
        if k in seen or not i18n.is_text(k) or not falta(k) or not texto(k): continue
        seen.add(k); L.append(k)
    n = sum(map(len, L)); tot += n
    if want:
        for k in L: print(i18n.hkey(k), json.dumps(k, ensure_ascii=False))
    elif L: print('%8d %5d  %s' % (n, len(L), f.name))
if not want: print(tot)
