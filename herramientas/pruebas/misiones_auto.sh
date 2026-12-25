#!/bin/bash
# El robot que termina las misiones (los dos modos) y el que comprueba si se llega andando a todas las estelas.
# Uso: bash herramientas/pruebas/misiones_auto.sh [destinos]      Resultados: playtests/misiones_*.txt (unos 10 min)
cd "$(dirname "$0")/../.." || exit 1
curl -s -o /dev/null http://127.0.0.1:8386/ || (setsid nohup python3 -m http.server 8386 >/dev/null 2>&1 </dev/null &)
sleep 3; X=(); [ "$1" = destinos ] && X=(--destinos)
node herramientas/qa_visual/misiones.js --modo atenas "${X[@]}" >/tmp/mis_a.log 2>&1 & 
# escalonados: si los dos navegadores cargan a la vez, se agota la memoria o Roma se queda colgada
A=playtests/misiones_atenas${1:+_destinos}.txt; sleep 10; for i in $(seq 120); do grep -q carga "$A" && break; sleep 1; done
node herramientas/qa_visual/misiones.js --modo roma "${X[@]}" >/tmp/mis_r.log 2>&1 &
wait; grep -hE "✘|FIN|FALLO|Errores" playtests/misiones_{atenas,roma}${1:+_destinos}.txt
