# Mapamundis de culturas (386 a.C. y 80 d.C.)

Artefacto: https://claude.ai/artifact/3jsGJWF5aghaSRhf1UXooC

Archivos:
- `gen.js` contiene los datos de las culturas (polígonos aproximados en longitud y latitud, colores, textos).
- `mapas.html` es la página. Usa d3 7.8.5 y topojson 3.0.2 de cdnjs.

Para regenerar:
1. Ejecuta `node gen.js <carpeta>`. Escribe `<carpeta>/culturas.json`.
2. Copia `land-50m.json` del paquete npm `world-atlas@2.0.2` a la misma carpeta.
3. Actualiza el artefacto con `mapas.html` y esos dos JSON como archivos.

Las fronteras son aproximadas. Si un polígono sale invertido, `feat()` lo corrige.
