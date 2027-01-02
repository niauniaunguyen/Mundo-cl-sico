#!/usr/bin/env bash
# Todas las pruebas: las rápidas (sin navegador) y, con --navegador, las de humo y la huella del mundo en Atenas y en Roma.
# Requisitos de las del navegador: Chromium + Playwright y three@0.128 en herramientas/qa_visual (cd herramientas/qa_visual && npm install).
cd "$(dirname "$0")/../.." || exit 1
node herramientas/pruebas/comprobar.js || exit 1
[ "$1" = "--navegador" ] || { echo "(para las pruebas en el navegador: herramientas/pruebas/todo.sh --navegador)"; exit 0; }
curl -s -o /dev/null http://localhost:8386/ || { (setsid python3 -m http.server 8386 >/dev/null 2>&1 &); sleep 1; }
set -o pipefail   # que «| tail» no esconda un fallo
fallo=0
for m in atenas roma; do
  echo "== $m: huella del mundo";  node herramientas/pruebas/run.js "?modo=$m#debug" herramientas/pruebas/huella.js | grep -v "^    at" || fallo=1
  echo "== $m: prueba de humo";     node herramientas/pruebas/run.js "?modo=$m#debug" herramientas/pruebas/humo_atenas.js | grep -v "^    at" | tail -6 || fallo=1
  echo "== $m: teclado, partidas y gráfica"; node herramientas/pruebas/teclado.js $m | tail -2; for q in partidas grafica; do node herramientas/pruebas/solidez.js $q $m || fallo=1; done
done
if [ "$2" = "--rendimiento" ] || [ "$3" = "--rendimiento" ]; then   # O10: llamadas de dibujo, triángulos y memoria frente a la referencia
  for m in atenas roma; do echo "== $m: llamadas en el nivel bajo"; LIGERO=1 node herramientas/pruebas/run.js "?modo=$m#debug" herramientas/pruebas/llamadas.js | grep -v "^    at" | tail -8 || fallo=1; done
  for m in atenas roma; do echo "== $m: rendimiento"; node herramientas/pruebas/run.js "?modo=$m#debug" herramientas/pruebas/rendimiento.js | grep -v "^    at" | tail -6 || fallo=1; done
fi
if [ "$2" = "--recorridos" ]; then   # lenta (5-12 min por ciudad): ¿se llega andando a todo?
  for m in atenas roma; do echo "== $m: recorridos a pie"; node herramientas/pruebas/run.js "?modo=$m#debug" herramientas/pruebas/recorridos.js | grep -v "^    at" | tail -40 || fallo=1; done
fi
exit $fallo
