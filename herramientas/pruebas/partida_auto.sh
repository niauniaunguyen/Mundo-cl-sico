#!/bin/bash
# Partida automática con capturas, registro y anomalías → playtests/<fecha>_<hora>/
# uso: herramientas/pruebas/partida_auto.sh [--modo roma|atenas] [--minutos 6] [--semilla N] [--repetir playtests/X/acciones.json]
cd "$(dirname "$0")/../.."
curl -s -o /dev/null localhost:8386/atenas.html || { setsid nohup python3 -m http.server 8386 >/dev/null 2>&1 < /dev/null & sleep 2; }
cd herramientas/qa_visual && node partida.js "$@"
