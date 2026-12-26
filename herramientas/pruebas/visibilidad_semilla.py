# Escribe fuente/codigo/391b_visibilidad_semilla.js con las tablas vseed_<modo>.json que deja visibilidad_semilla.js
import json, pathlib, sys
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
raiz = pathlib.Path(__file__).resolve().parents[2]
out = ['// Tabla de visibilidad de partida (391): generada por herramientas/pruebas/visibilidad_semilla.js. No editar a mano.']
for f in sorted(src.glob('vseed_*.json')):
    modo = f.stem.split('_', 1)[1]
    d = json.loads(f.read_text())
    out.append(f'VSEED[{json.dumps(modo)}]=' + json.dumps(d, separators=(',', ':')) + ';')
    print(modo, len(d), 'sitios de vista')
(raiz / 'fuente' / 'codigo' / '391b_visibilidad_semilla.js').write_text('\n'.join(out) + '\n')
