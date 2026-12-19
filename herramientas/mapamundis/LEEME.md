# Mapamundis de culturas (386 a.C. y 80 d.C.)

Artefacto: https://claude.ai/artifact/3jsGJWF5aghaSRhf1UXooC

Archivos:
- `gen.js` contiene los datos de las culturas (polígonos aproximados en longitud y latitud, colores, textos).
- `mapas.html` es la página. Usa d3 7.8.5 y topojson 3.0.2 de cdnjs.

Para regenerar:
1. Ejecuta `node gen.js <carpeta>`. Escribe `<carpeta>/culturas.json`.
2. Ejecuta `node prep.js <carpeta>/culturas.json land-110m.json <carpeta>/culturas.json`. Recorta cada territorio por la costa y calcula el punto más interior para su nombre. Necesita `polygon-clipping@0.15.7`, `polylabel@1.1.0` y `topojson-client@3.1.0`.
3. Copia `land-50m.json` del paquete npm `world-atlas@2.0.2` a la misma carpeta. `land-110m.json` viene del mismo paquete.
4. Actualiza el artefacto con `mapas.html` y esos dos JSON como archivos.

Las fronteras son aproximadas. Si un polígono sale invertido, `feat()` lo corrige.

Rótulos: un nombre solo se muestra si cabe dentro de su territorio recortado y no pisa otro. Prueba con tres tamaños de letra y con una, dos o tres líneas. Al terminar el zoom, busca además un sitio en la parte visible del territorio.

## Hechos destacados

`hechos.js` guarda, para cada cultura y época, 3 hechos de esa fecha; `hechos_mas386.js` y `hechos_mas80.js` añaden 7 más (antecedentes y consecuencias) hasta llegar a 10. Las culturas compartidas que no están en `hechos_mas80.js` reutilizan las de 386. `gen.js` los añade a cada región (campo `h`) y avisa si falta alguna. Al tocar una cultura, el panel los muestra bajo «Hechos destacados».
