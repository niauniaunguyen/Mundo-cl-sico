# Barrido automático de errores visuales

Herramientas para buscar errores visuales sin mirar a ojo. Usan el Chromium y el Playwright del entorno y el objeto de depuración `window.__d` (se activa con `#debug` en la URL).

```bash
# 1. servir el juego
cd <repo> && python3 -m http.server 8386 &
# 2. barrido de una región: «ciudad» o ids de destinos separados por comas
cd herramientas/qa_visual
REG=ciudad node run.js '?modo=atenas#debug' barrido.js
REG=ciudad,samnium,etruria node run.js '?modo=roma#debug' barrido.js
# 3. capturas de los puntos sospechosos: nombre:x:z:distancia:altura[:ángulo]
LOOK="bema:-520:100:14:1.5:2.8" node run.js '?modo=atenas#debug' mirar.js
```

Qué mide `barrido.js` (las coordenadas que imprime son relativas al centro de la región):

| Prueba | Qué detecta | Ejemplo real encontrado |
|---|---|---|
| A · relieve | La malla visible no coincide con el suelo físico (montes sin colisión, agujeros) | Salidas de Roma tapadas por la malla lejana |
| B · objetos | Objetos que flotan sin nada debajo, o pequeños objetos medio enterrados | Bema de la Pnyx enterrado 5 m |
| C · vegetación | Árboles y plantas flotando o hundidos | — |
| D · personas | Paseantes y personajes por encima o por debajo del suelo | — |

Falsos positivos habituales: techos sobre muros (la Tholos), árboles sobre el túmulo del Mausoleo de Augusto, escenas subterráneas (cueva de Platón), muros de contención en laderas. Por eso cada candidato se confirma con una captura (`mirar.js`) antes de tocar nada.

La salida y las capturas van a `$SALIDA` (por defecto, el directorio temporal). El rendimiento en el navegador sin pantalla es muy bajo (~1 fps): no sirve para medir fps.

## Caminos cortados

`node run.js '?modo=atenas#debug' caminos.js` recorre cada camino de la ciudad cada 2 m y lista los tramos donde algo choca (con el edificio más cercano). Los cruces de las puertas (Dípilon) y la entrada a tu casa son normales.

## Personas en el suelo

En el juego, `sueloTick()` (módulo SUELO) se ejecuta antes de dibujar cada imagen y coloca a las personas cercanas sobre el suelo que se ve. En `#debug`: `__d.SUELO().fix` cuenta las correcciones y `__d.groundY(x,z)` da la altura correcta de un punto.

## Personas que atraviesan edificios

`SEG=60 ZONA=x,z node run.js '?modo=atenas#debug' atraviesan.js` observa durante SEG segundos a todo lo que se mueve (paseantes, personajes con horario, figuras de los sucesos) y lista a quien pisa dentro de una colisión, con su tipo y dónde. En el juego, `npcStep()` impide que ocurra: antes de cada paso comprueba que el sitio está libre, rodea el obstáculo si puede y, si no, cambia de destino.

## Partida automática con registro (`partida.js`)

Un piloto juega solo: anda (a veces corriendo), lee la estela más cercana, habla con el personaje más cercano y elige opciones, viaja a otro destino, abre el menú, prueba E con el menú abierto, salta, hace de noche y abre el mapa del saber. Antes de pulsar E espera a que el juego detecte el objetivo (el navegador sin pantalla va a 2-3 fps).

```bash
herramientas/pruebas/partida_auto.sh --modo roma --minutos 12 --semilla 4242
herramientas/pruebas/partida_auto.sh --repetir playtests/<carpeta>/acciones.json     # repetir la misma partida
```

Deja en `playtests/<fecha>_<hora>/` (no se sube a git):

| Archivo | Contenido |
|---|---|
| `capturas/c_NNNN.jpg` | 800×500, una cada 2 s de reloj y otra en cada evento o anomalía |
| `registro.jsonl` / `registro.txt` | cada muestra: tiempo, captura, acción, ui, destino, posición, suelo, hora, monedas, estelas, diálogo, ventana, misión, fps, eventos (avisos, estelas, diálogos, viajes, misiones) y errores |
| `anomalias.txt` | solo lo raro, con su captura |
| `semilla.json`, `acciones.json` | semilla de `Math.random`, modo, commit y acciones resueltas, para repetir |
| `resumen.txt` | recuento |

Detectores: `atascado` (no avanza con W ni retrocede con S), `bajo_el_suelo`, `fuera_del_mapa` (cayendo o lejos del centro del destino), `valor_imposible` (NaN, monedas negativas, hora fuera de 0-24, cámara rota), `caida_fps` (por debajo del 40 % de la mediana de la partida; los fps absolutos no valen sin pantalla), `ventana_atascada` (más de 45 s fuera del juego, o un viaje que no devuelve el control), `destino_equivocado`, `no_interactua` (delante de una estela o persona detectada, E no abre nada), `e_con_menu` y `error` (errores de la página).

Para revisar: primero `anomalias.txt` y `registro.txt`, y solo después las capturas que nombran.

## El robot de las misiones (`misiones.js`)
```
bash herramientas/pruebas/misiones_auto.sh             # las 67 misiones, los dos modos (unos 10 min)
bash herramientas/pruebas/misiones_auto.sh destinos    # ¿se llega andando desde cada puerto a todas las estelas?
node herramientas/qa_visual/misiones.js --modo roma --solo faro,arato --traza     # solo unas, con la traza
```
Acepta cada misión en el tablón, viaja, llega a cada sitio, falla una respuesta a propósito, cierra ventanas a destiempo (Esc, «Más tarde») y comprueba que la misión acaba y queda en «Repetir». Escribe `playtests/misiones_<modo>.txt/.json` y una captura de cada atasco.
**Qué no hace:** no camina a tiempo real. Busca un camino con las colisiones del juego y salta al final. Los tres oficios (groma, horno, barco) los juega su propio robot, a velocidad triple. No opina sobre si algo se entiende o divierte.
En `--destinos`, «cerrado» = no hay paso; «sin acabar» = se agotó el límite de casillas y hay que mirarlo a mano. Hay sitios que solo se alcanzan en barca (Antírrodos, el faro de Ostia, la orilla oeste de Tebas, el interior de Creta) y salen en la lista sin ser un fallo.
