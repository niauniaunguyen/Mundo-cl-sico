#!/bin/bash
# Comprime con gltfpack (meshopt, posiciones en coma flotante para no cambiar las coordenadas) los modelos que el juego lee con
# GLTFLoader + MeshoptDecoder (000b): figuras en una malla, casas detalladas y criaturas. Deja las copias en modelos/cc/;
# construir.py usa la copia si existe. Uso: GLTFPACK=/ruta/gltfpack bash herramientas/comprimir_modelos.sh   (npm: gltfpack@0.21.0)
cd "$(dirname "$0")/.."; G=${GLTFPACK:-gltfpack}; mkdir -p modelos/cc
apunta() { python3 - "$1" <<'P'
import json,hashlib,sys,pathlib
p=pathlib.Path('modelos/cc/origenes.json');d=json.loads(p.read_text()) if p.exists() else {}
d[sys.argv[1]]=hashlib.sha1(pathlib.Path('modelos',sys.argv[1]).read_bytes()).hexdigest();p.write_text(json.dumps(dict(sorted(d.items())),indent=1)+'\n')
P
}
for f in modelos/personaje_*_uno.glb modelos/personaje_*_uno_baja.glb modelos/edificios.glb modelos/criaturas.glb modelos/criaturas2.glb modelos/criaturas3.glb modelos/criaturas4.glb; do
  [ -f "$f" ] || continue; o=modelos/cc/$(basename "$f")
  python3 -c "import json,hashlib,sys;sys.exit(json.load(open('modelos/cc/origenes.json')).get(sys.argv[1])!=hashlib.sha1(open('modelos/'+sys.argv[1],'rb').read()).hexdigest())" "$(basename "$f")" 2>/dev/null && [ -f "$o" ] && continue   # ya hecha con este original
  "$G" -i "$f" -o "$o" -cc -kn -km -vpf >/dev/null 2>&1 && apunta "$(basename "$f")" && echo "$(basename "$f"): $(($(stat -c%s "$f")/1024)) → $(($(stat -c%s "$o")/1024)) KB" || echo "falló $f"
done
